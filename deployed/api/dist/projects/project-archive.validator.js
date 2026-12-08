"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateProjectArchive = validateProjectArchive;
exports.assertProjectDocumentUpgrade = assertProjectDocumentUpgrade;
const node_crypto_1 = require("node:crypto");
const node_zlib_1 = require("node:zlib");
const yauzl_1 = require("yauzl");
const api_error_1 = require("../common/api-error");
const config_1 = require("../config");
const mindplus_document_validator_1 = require("./mindplus-document.validator");
function openZip(archive) {
    return new Promise((resolve, reject) => {
        (0, yauzl_1.fromBuffer)(archive, { lazyEntries: true, strictFileNames: true, autoClose: false }, (error, zip) => {
            if (error)
                reject(error);
            else
                resolve(zip);
        });
    });
}
function openEntry(zip, entry) {
    return new Promise((resolve, reject) => {
        zip.openReadStream(entry, (error, stream) => {
            if (error)
                reject(error);
            else
                resolve(stream);
        });
    });
}
function eachEntry(zip, visit) {
    return new Promise((resolve, reject) => {
        zip.on('error', reject);
        zip.once('end', resolve);
        zip.on('entry', (entry) => {
            void visit(entry).then(() => zip.readEntry()).catch(reject);
        });
        zip.readEntry();
    });
}
function asObject(value) {
    return value !== null && typeof value === 'object' && !Array.isArray(value)
        ? value
        : undefined;
}
function checkAssets(project, files) {
    const targets = asObject(project)?.targets;
    if (!Array.isArray(targets))
        throw (0, api_error_1.invalidProject)('project.json must contain a targets array.');
    for (const target of targets) {
        for (const type of ['costumes', 'sounds']) {
            const assets = asObject(target)?.[type];
            if (!Array.isArray(assets))
                continue;
            for (const value of assets) {
                const asset = asObject(value);
                if (!asset)
                    continue;
                const { md5ext, assetId, dataFormat } = asset;
                if (md5ext === undefined && assetId === undefined && dataFormat === undefined)
                    continue;
                const filename = typeof md5ext === 'string' && md5ext
                    ? md5ext
                    : typeof assetId === 'string' && assetId && typeof dataFormat === 'string' && dataFormat
                        ? `${assetId}.${dataFormat}`
                        : undefined;
                if (!filename || !files.has(filename)) {
                    throw (0, api_error_1.invalidProject)('A costume or sound referenced by project.json is missing from the archive.');
                }
            }
        }
    }
}
/** Inspect ZIP entries in memory and preserve the uploaded archive unchanged. */
async function validateProjectArchive(archive, maxBytes = config_1.MAX_ARCHIVE_BYTES) {
    if (archive.length > maxBytes) {
        const label = maxBytes % (1024 ** 2) === 0 ? (maxBytes / (1024 ** 2)) + ' MiB' : maxBytes + ' bytes';
        throw (0, api_error_1.tooLarge)('The project archive exceeds ' + label + '.');
    }
    let zip;
    try {
        const opened = await openZip(archive);
        zip = opened;
        const entries = new Set();
        const files = new Set();
        const members = new Map();
        const zipEntries = new Map();
        const cached = new Map();
        const projectChunks = [];
        let expandedBytes = 0;
        await eachEntry(opened, async (entry) => {
            const filename = entry.fileName;
            if (entries.has(filename))
                throw (0, api_error_1.invalidProject)('The archive contains duplicate ZIP entries.');
            entries.add(filename);
            zipEntries.set(filename, entry);
            if (!filename.endsWith('/'))
                files.add(filename);
            const isProjectJson = filename === 'project.json';
            const isManifest = filename === mindplus_document_validator_1.MINDPLUS_DOCUMENT_ENTRY;
            if (isProjectJson && entry.uncompressedSize > config_1.MAX_PROJECT_JSON_BYTES) {
                throw (0, api_error_1.tooLarge)('project.json exceeds 5 MiB.');
            }
            if (isManifest && entry.uncompressedSize > config_1.MAX_PROJECT_JSON_BYTES)
                throw (0, api_error_1.tooLarge)('Mind+ document manifest exceeds 5 MiB.');
            if (entry.uncompressedSize > config_1.MAX_EXPANDED_BYTES - expandedBytes) {
                throw (0, api_error_1.tooLarge)('The expanded project archive exceeds 256 MiB.');
            }
            const stream = await openEntry(opened, entry);
            let crc = 0;
            let entryBytes = 0;
            const sha = (0, node_crypto_1.createHash)('sha256');
            const retained = [];
            for await (const chunk of stream) {
                const bytes = chunk;
                crc = (0, node_zlib_1.crc32)(bytes, crc);
                entryBytes += bytes.length;
                expandedBytes += bytes.length;
                sha.update(bytes);
                if (expandedBytes > config_1.MAX_EXPANDED_BYTES)
                    throw (0, api_error_1.tooLarge)('The expanded project archive exceeds 256 MiB.');
                if (isProjectJson) {
                    if (entryBytes > config_1.MAX_PROJECT_JSON_BYTES)
                        throw (0, api_error_1.tooLarge)('project.json exceeds 5 MiB.');
                    projectChunks.push(bytes);
                }
                if (isProjectJson || isManifest)
                    retained.push(bytes);
            }
            if (crc !== entry.crc32)
                throw (0, api_error_1.invalidProject)('The archive contains a damaged ZIP entry.');
            if (isProjectJson || isManifest)
                cached.set(filename, Buffer.concat(retained));
            const mode = (entry.externalFileAttributes >>> 16) & 0xf000;
            members.set(filename, { path: filename, sizeBytes: entryBytes, sha256: sha.digest('hex'),
                directory: filename.endsWith('/'), link: mode !== 0 && mode !== 0x8000 && mode !== 0x4000 });
        });
        if (!files.has('project.json'))
            throw (0, api_error_1.invalidProject)('The archive must contain project.json at its root.');
        let project;
        try {
            project = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(Buffer.concat(projectChunks)));
        }
        catch {
            throw (0, api_error_1.invalidProject)('project.json is not valid UTF-8 JSON.');
        }
        checkAssets(project, files);
        return await (0, mindplus_document_validator_1.validateMindplusDocument)({ members, async read(path, limit) {
                const cache = cached.get(path);
                if (cache)
                    return cache;
                const entry = zipEntries.get(path);
                if (!entry)
                    throw (0, api_error_1.invalidProject)('A document entry is missing.');
                if (entry.uncompressedSize > limit)
                    throw (0, api_error_1.tooLarge)('Document metadata entry exceeds its size limit.');
                const chunks = [];
                let length = 0;
                for await (const chunk of await openEntry(opened, entry)) {
                    const bytes = chunk;
                    length += bytes.length;
                    if (length > limit)
                        throw (0, api_error_1.tooLarge)('Document metadata entry exceeds its size limit.');
                    chunks.push(bytes);
                }
                const bytes = Buffer.concat(chunks);
                cached.set(path, bytes);
                return bytes;
            } });
    }
    catch (error) {
        if (error instanceof api_error_1.ApiError)
            throw error;
        throw (0, api_error_1.invalidProject)('The project archive is not a readable ZIP file.');
    }
    finally {
        zip?.close();
    }
}
/** Inspect the current persisted archive only after its revision/owner lock is held. */
async function documentIdentity(archive) {
    const zip = await openZip(archive);
    let found = false;
    try {
        await eachEntry(zip, async (entry) => { if (entry.fileName === mindplus_document_validator_1.MINDPLUS_DOCUMENT_ENTRY)
            found = true; });
    }
    finally {
        zip.close();
    }
    return found ? validateProjectArchive(archive) : undefined;
}
async function assertProjectDocumentUpgrade(previous, next) {
    const prior = await documentIdentity(previous);
    if (prior)
        (0, mindplus_document_validator_1.assertDocumentSourcePreserved)(prior, await documentIdentity(next));
}
