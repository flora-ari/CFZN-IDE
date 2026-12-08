"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.prepareCaseLibrary = prepareCaseLibrary;
exports.publishCaseLibrary = publishCaseLibrary;
const promises_1 = require("node:fs/promises");
const node_path_1 = require("node:path");
const config_1 = require("../ide/config");
const project_archive_validator_1 = require("../projects/project-archive.validator");
const images_1 = require("./images");
const objects_1 = require("./objects");
const schema_1 = require("./schema");
async function localFile(root, value, maximum) {
    const input = (0, schema_1.text)(value, 'manifest file', 4096);
    if ((0, node_path_1.isAbsolute)(input) || /^[a-z]:|^[\\/]/i.test(input) || /[\u0000\r\n]/.test(input))
        throw new Error('Manifest files must be relative to the manifest directory.');
    const file = await (0, promises_1.realpath)((0, node_path_1.resolve)(root, input));
    const rel = (0, node_path_1.relative)(root, file);
    if (!rel || rel === '..' || rel.startsWith('..\\') || rel.startsWith('../') || (0, node_path_1.isAbsolute)(rel))
        throw new Error('Manifest file escapes its directory.');
    const handle = await (0, promises_1.open)(file, 'r');
    try {
        const stat = await handle.stat();
        if (!stat.isFile() || stat.size < 1 || stat.size > maximum)
            throw new Error('Manifest file has an invalid size or type.');
        const bytes = await (0, objects_1.readLimited)(handle.createReadStream({ autoClose: false }), maximum);
        if (bytes.length !== stat.size)
            throw new Error('Manifest file changed during reading.');
        return { file, bytes };
    }
    finally {
        await handle.close();
    }
}
async function prepareCaseLibrary(manifestPath) {
    const manifestFile = await (0, promises_1.realpath)(manifestPath), root = (0, node_path_1.dirname)(manifestFile);
    const handle = await (0, promises_1.open)(manifestFile, 'r');
    let manifest;
    try {
        const bytes = await (0, objects_1.readLimited)(handle.createReadStream({ autoClose: false }), schema_1.MAX_INDEX_BYTES);
        manifest = (0, schema_1.object)(JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes)));
    }
    finally {
        await handle.close();
    }
    if (manifest.schemaVersion !== 1)
        throw new Error('Expected manifest schemaVersion 1.');
    const objects = new Map();
    let variantCount = 0;
    const items = [];
    for (const input of (0, schema_1.array)(manifest.items)) {
        const item = (0, schema_1.object)(input), id = (0, schema_1.identifier)(item.id);
        try {
            const coverFile = await localFile(root, item.coverFile, schema_1.MAX_COVER_BYTES);
            const image = await (0, images_1.validateCover)(coverFile.bytes), sha256 = (0, schema_1.digest)(coverFile.bytes);
            const cover = (0, schema_1.asset)({ key: `cases/v1/covers/${sha256}.${image.extension}`, sha256,
                sizeBytes: coverFile.bytes.length, contentType: image.contentType }, 'cover');
            objects.set(cover.key, { asset: cover, file: coverFile.file });
            const variants = [];
            for (const input of (0, schema_1.array)(item.variants, 256)) {
                const variant = (0, schema_1.object)(input), variantId = (0, schema_1.identifier)(variant.id);
                if (variant.format !== 'sb3' && variant.format !== 'ob')
                    throw new Error('Variant format must be sb3 or ob.');
                const file = await localFile(root, variant.file, config_1.MAX_IDE_ARCHIVE_BYTES);
                await (0, project_archive_validator_1.validateProjectArchive)(file.bytes, config_1.MAX_IDE_ARCHIVE_BYTES);
                const sha256 = (0, schema_1.digest)(file.bytes), format = variant.format;
                const archive = (0, schema_1.asset)({ key: `cases/v1/projects/${sha256}.${format}`, format, sha256, sizeBytes: file.bytes.length,
                    contentType: format === 'sb3' ? 'application/octet-stream' : 'application/x.openblock.ob' }, 'project');
                objects.set(archive.key, { asset: archive, file: file.file });
                variants.push({ id: variantId, label: (0, schema_1.text)(variant.label, 'variant label'), fileName: (0, node_path_1.basename)(file.file),
                    availability: 'ready', archive });
                variantCount++;
            }
            items.push({ id, title: (0, schema_1.text)(item.title, 'case title', 100), description: (0, schema_1.text)(item.description, 'description', 10000, true),
                categoryIds: (0, schema_1.categories)(item.categoryIds), cover, defaultVariantId: (0, schema_1.identifier)(item.defaultVariantId),
                availability: 'ready', variants, sources: (0, schema_1.sources)(item.sources) });
        }
        catch (error) {
            throw new Error(`Case ${id}: ${error instanceof Error ? error.message : 'validation failed'}`);
        }
    }
    const index = (0, schema_1.parseIndex)({ schemaVersion: 1, categories: schema_1.CATEGORIES, items });
    const indexBytes = Buffer.from(JSON.stringify(index));
    if (indexBytes.length > schema_1.MAX_INDEX_BYTES)
        throw new Error('Case index exceeds size limit.');
    return { version: (0, schema_1.digest)(indexBytes), indexBytes, objects: [...objects.values()], caseCount: items.length, variantCount };
}
function missing(error) {
    return !!error && typeof error === 'object' && 'code' in error && ['NoSuchKey', 'NotFound', 'NoSuchObject'].includes(String(error.code));
}
async function readBack(objects, key, size, sha256) {
    const stat = await (0, objects_1.deadline)(objects.stat(key));
    if (stat.sizeBytes !== size)
        throw new Error('Published case object size mismatch.');
    const bytes = await (0, objects_1.readLimited)(await (0, objects_1.deadline)(objects.get(key)), size);
    if (bytes.length !== size || (0, schema_1.digest)(bytes) !== sha256)
        throw new Error('Published case object checksum mismatch.');
}
async function ensureObject(objects, key, bytes, contentType) {
    let exists = false;
    try {
        await (0, objects_1.deadline)(objects.stat(key));
        exists = true;
    }
    catch (error) {
        if (!missing(error))
            throw error;
    }
    if (!exists)
        await (0, objects_1.deadline)(objects.put(key, bytes, contentType), 60000);
    // Never overwrite an existing immutable object, including a corrupt one.
    await readBack(objects, key, bytes.length, (0, schema_1.digest)(bytes));
    return !exists;
}
async function publishCaseLibrary(prepared, objects) {
    if ((0, schema_1.digest)(prepared.indexBytes) !== prepared.version)
        throw new Error('Prepared index changed.');
    (0, schema_1.parseIndex)(JSON.parse(prepared.indexBytes.toString('utf8')));
    let uploaded = 0, reused = 0;
    for (const entry of prepared.objects) {
        const handle = await (0, promises_1.open)(entry.file, 'r');
        let bytes;
        try {
            bytes = await (0, objects_1.readLimited)(handle.createReadStream({ autoClose: false }), entry.asset.sizeBytes);
        }
        finally {
            await handle.close();
        }
        if (bytes.length !== entry.asset.sizeBytes || (0, schema_1.digest)(bytes) !== entry.asset.sha256)
            throw new Error('Local case file changed after validation.');
        if (await ensureObject(objects, entry.asset.key, bytes, entry.asset.contentType))
            uploaded++;
        else
            reused++;
    }
    // The index is the commit record and is written only after every asset read-back succeeds.
    const key = `cases/v1/catalogs/${prepared.version}.json`;
    const indexUploaded = await ensureObject(objects, key, prepared.indexBytes, 'application/json');
    return { uploaded, reused, indexUploaded };
}
