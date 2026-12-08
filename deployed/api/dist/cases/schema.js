"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.digest = exports.CATEGORIES = exports.MAX_COVER_BYTES = exports.MAX_INDEX_BYTES = exports.SHA = exports.ID = void 0;
exports.object = object;
exports.text = text;
exports.identifier = identifier;
exports.array = array;
exports.categories = categories;
exports.sources = sources;
exports.fileName = fileName;
exports.asset = asset;
exports.parseIndex = parseIndex;
exports.publicItem = publicItem;
const node_crypto_1 = require("node:crypto");
const config_1 = require("../ide/config");
exports.ID = /^[a-z0-9][a-z0-9_-]{0,95}$/;
exports.SHA = /^[a-f0-9]{64}$/;
exports.MAX_INDEX_BYTES = 8 * 1024 ** 2;
exports.MAX_COVER_BYTES = 8 * 1024 ** 2;
exports.CATEGORIES = [
    { id: 'math', name: '数学', order: 0 }, { id: 'language', name: '语文', order: 1 },
    { id: 'science', name: '科学', order: 2 }, { id: 'music', name: '音乐', order: 3 },
    { id: 'games', name: '游戏', order: 4 }, { id: 'animation', name: '动画', order: 5 },
];
const digest = (bytes) => (0, node_crypto_1.createHash)('sha256').update(bytes).digest('hex');
exports.digest = digest;
function object(value) {
    if (!value || typeof value !== 'object' || Array.isArray(value))
        throw new Error('Expected an object.');
    return value;
}
function text(value, name, max = 1000, empty = false) {
    if (typeof value !== 'string' || (!empty && !value.trim()) || value.length > max || /[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(value)) {
        throw new Error('Invalid ' + name + '.');
    }
    return value;
}
function identifier(value) {
    const id = text(value, 'identifier', 96);
    if (!exports.ID.test(id))
        throw new Error('Invalid identifier.');
    return id;
}
function array(value, max = 10000) {
    if (!Array.isArray(value) || value.length > max)
        throw new Error('Invalid array.');
    return value;
}
function unique(values) {
    if (new Set(values).size !== values.length)
        throw new Error('Duplicate values.');
    return values;
}
function categories(value) {
    return unique(array(value, 6).map((id) => {
        if (!exports.CATEGORIES.some((c) => c.id === id))
            throw new Error('Unknown category.');
        return id;
    }));
}
function nullable(value, name, max = 1000) {
    return value === null ? null : text(value, name, max, true);
}
function url(value) {
    if (value === null)
        return null;
    const input = text(value, 'source URL', 4096);
    const parsed = URL.parse(input);
    if (!parsed || !['http:', 'https:'].includes(parsed.protocol) || parsed.username || parsed.password)
        throw new Error('Invalid source URL.');
    return input;
}
function sources(value) {
    return array(value, 256).map((input) => {
        const s = object(input), license = object(s.license);
        if (!['local', 'scratch', 'github'].includes(String(s.kind)))
            throw new Error('Invalid source kind.');
        const result = {
            kind: s.kind, title: text(s.title, 'source title'), url: url(s.url),
            authors: array(s.authors, 256).map((input) => {
                const author = object(input);
                return { name: text(author.name, 'author'), url: url(author.url) };
            }),
            license: { name: nullable(license.name, 'license'), url: url(license.url), notice: nullable(license.notice, 'license notice', 20000) },
        };
        if (s.sourceId !== undefined)
            result.sourceId = text(s.sourceId, 'source ID', 256);
        if (s.collections !== undefined)
            result.collections = unique(array(s.collections, 3).map((item) => {
                if (!['specified', 'explore', 'popular'].includes(String(item)))
                    throw new Error('Invalid source collection.');
                return item;
            }));
        return result;
    });
}
function fileName(value) {
    const name = text(value, 'file name', 255);
    if (/[/\\:\r\n\t]/.test(name) || name === '.' || name === '..')
        throw new Error('Unsafe file name.');
    return name;
}
function asset(value, type) {
    const a = object(value);
    if (typeof a.sha256 !== 'string' || !exports.SHA.test(a.sha256))
        throw new Error('Invalid asset digest.');
    const max = type === 'project' ? config_1.MAX_IDE_ARCHIVE_BYTES : exports.MAX_COVER_BYTES;
    if (!Number.isSafeInteger(a.sizeBytes) || a.sizeBytes < 1 || a.sizeBytes > max)
        throw new Error('Invalid asset size.');
    let extension;
    if (type === 'project') {
        if (a.format !== 'sb3' && a.format !== 'ob')
            throw new Error('Invalid archive format.');
        extension = a.format;
        if (a.contentType !== (extension === 'sb3' ? 'application/octet-stream' : 'application/x.openblock.ob'))
            throw new Error('Invalid archive MIME.');
    }
    else {
        const types = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp' };
        extension = types[String(a.contentType)];
        if (!extension)
            throw new Error('Invalid cover MIME.');
    }
    if (a.key !== `cases/v1/${type === 'project' ? 'projects' : 'covers'}/${a.sha256}.${extension}`)
        throw new Error('Invalid asset key.');
    const result = { key: a.key, sizeBytes: a.sizeBytes, sha256: a.sha256, contentType: a.contentType };
    return type === 'project' ? { ...result, format: extension } : result;
}
function availability(value) {
    if (value !== 'ready' && value !== 'unavailable')
        throw new Error('Invalid availability.');
    return value;
}
function parseIndex(value) {
    const index = object(value);
    if (index.schemaVersion !== 1 || !Array.isArray(index.categories) || index.categories.length !== exports.CATEGORIES.length
        || !exports.CATEGORIES.every((expected, i) => {
            const actual = object(index.categories[i]);
            return actual.id === expected.id && actual.name === expected.name && actual.order === expected.order;
        }))
        throw new Error('Invalid catalog schema or categories.');
    const ids = new Set();
    const items = array(index.items).map((input) => {
        const item = object(input), id = identifier(item.id);
        if (ids.has(id))
            throw new Error('Duplicate case ID.');
        ids.add(id);
        const variantIds = new Set();
        const variants = array(item.variants, 256).map((input) => {
            const v = object(input), id = identifier(v.id), state = availability(v.availability);
            if (variantIds.has(id))
                throw new Error('Duplicate variant ID.');
            variantIds.add(id);
            const archive = v.archive === null ? null : asset(v.archive, 'project');
            if ((state === 'ready') !== (archive !== null))
                throw new Error('Archive availability mismatch.');
            return { id, label: text(v.label, 'variant label'), fileName: fileName(v.fileName), availability: state, archive,
                ...(state === 'unavailable' ? { unavailableReason: text(v.unavailableReason, 'unavailable reason') } : {}) };
        });
        const defaultVariantId = identifier(item.defaultVariantId), selected = variants.find((v) => v.id === defaultVariantId);
        if (!selected || availability(item.availability) !== selected.availability)
            throw new Error('Invalid default variant.');
        return { id, title: text(item.title, 'case title', 100), description: text(item.description, 'description', 10000, true),
            categoryIds: categories(item.categoryIds), cover: item.cover === null ? null : asset(item.cover, 'cover'),
            availability: selected.availability, defaultVariantId, variants, sources: sources(item.sources),
            ...(selected.availability === 'unavailable' ? { unavailableReason: text(item.unavailableReason, 'unavailable reason') } : {}) };
    });
    return { schemaVersion: 1, categories: exports.CATEGORIES.map((c) => ({ ...c })), items };
}
function publicItem(item, version) {
    const base = '/api/v1/cases/' + item.id;
    const { cover, variants, ...fields } = item;
    return { ...fields, coverUrl: cover ? `${base}/cover?v=${version}` : null,
        variants: variants.map(({ archive, ...variant }) => ({ ...variant, archive: archive ? {
                url: `${base}/variants/${variant.id}/project?v=${version}`, format: archive.format,
                contentType: archive.contentType, sizeBytes: archive.sizeBytes, sha256: archive.sha256,
            } : null })) };
}
