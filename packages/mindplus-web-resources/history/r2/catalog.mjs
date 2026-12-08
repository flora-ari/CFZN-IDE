import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve, relative, isAbsolute } from 'node:path';

export const LIMITS = Object.freeze({ index: 8 * 1024 ** 2, json: 8 * 1024 ** 2, main: 8 * 1024 ** 2, total: 96 * 1024 ** 2 });
export const RAW_SHA = Object.freeze({
  'upload/device': 'add378308b848b6746d2ff6b5c4c6d404c5151767b09ddb5a239c52fd679ceae',
  'upload/extension': '56baf5c2882728d189d317dde026eea4f07ee0a2330b32618df8ad8ce4858434',
  'realtime/device': '96a2d13621013f2c3cfac5f4a80cbb56c0d327889c30b4266fb1538ee464dc1e',
  'realtime/extension': '700fd0dfce8faac2b1867cfad7a56efc50fec9d1ab0aa742c2234b3dfe00df2f',
});
export const COMPILER_SHA = Object.freeze({
  core: 'ee348d3625650b884cabc6bc8c90ad9e41d78235d5f2124fea8f4eb449eacd1e',
  library: '23de10e08c9361b55a7fdf3725668301ed35f2dac089083edb4fa5620efdab06',
});
const prefix = '/mindplus-web/';
const modes = new Set(['upload', 'realtime']);
const kinds = new Set(['device', 'extension']);
const metadataKinds = new Set(['device', 'extension', 'stage_extension']);
export const sha256 = value => createHash('sha256').update(value).digest('hex');
export const canonical = value => JSON.stringify(sort(value));
function sort(value) {
  if (Array.isArray(value)) return value.map(sort);
  if (value && typeof value === 'object') return Object.fromEntries(Object.keys(value).sort().map(key => [key, sort(value[key])]));
  return value;
}
const fail = message => { throw new Error(message); };
function object(value, keys, context) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) fail(`${context}: expected object`);
  if (Object.keys(value).length !== keys.length || keys.some(k => !Object.hasOwn(value, k))) fail(`${context}: unexpected or missing field`);
}
function text(value, context) { if (typeof value !== 'string' || !value) fail(`${context}: expected nonempty string`); }
export function validateRef(ref) {
  object(ref, ['sha256', 'bytes', 'mediaType', 'path', 'sourceUrl'], 'ObjectRef');
  if (!/^[0-9a-f]{64}$/.test(ref.sha256)) fail('ObjectRef: invalid SHA256');
  if (!Number.isSafeInteger(ref.bytes) || ref.bytes < 0) fail('ObjectRef: invalid bytes');
  if (!['application/json', 'application/javascript'].includes(ref.mediaType)) fail('ObjectRef: unsupported supplied mediaType');
  const filename = ref.mediaType === 'application/json' ? 'source.json' : 'bundle.js';
  if (ref.path !== `${prefix}objects/${ref.sha256}/${filename}`) fail('ObjectRef: invalid object path');
  const url = URL.parse(ref.sourceUrl);
  if (!url || url.origin !== 'https://resource.mindplus.top' || !url.pathname.startsWith('/mindplus/') || url.search || url.hash || url.username || url.password) fail('ObjectRef: invalid fixed source URL');
  if (ref.bytes > (ref.mediaType === 'application/json' ? LIMITS.json : LIMITS.main)) fail('ObjectRef: object budget exceeded');
}
export function objectReader(root) {
  const base = resolve(root);
  return ref => {
    validateRef(ref);
    const file = resolve(base, ref.path.slice(prefix.length)), rel = relative(base, file);
    if (rel.startsWith('..') || isAbsolute(rel)) fail('ObjectRef: local path outside package');
    return readFileSync(file);
  };
}
export function checkedBytes(ref, readObject) {
  validateRef(ref);
  const bytes = Buffer.from(readObject(ref));
  if (bytes.length !== ref.bytes || sha256(bytes) !== ref.sha256) fail(`Object bytes mismatch: ${ref.path}`);
  return bytes;
}
export function readJson(ref, readObject) {
  validateRef(ref);
  if (ref.mediaType !== 'application/json') fail('Expected JSON object reference');
  return JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(checkedBytes(ref, readObject)));
}
export function resourceId(kind, row) {
  for (const field of ['author', 'id', 'version']) text(row[field], `Raw ${field}`);
  const id = `${kind === 'device' ? 'dev' : 'ext'}-${row.author}-${row.id}@${row.version}`;
  if (!/^[a-z0-9_.+@-]+$/i.test(id)) fail(`Invalid resource identity: ${id}`);
  return id;
}
const entryKey = entry => `${entry.mode}/${entry.kind}/${entry.resourceId}`;
function validateSource(source) {
  object(source, ['mode', 'kind', 'raw'], 'Source');
  if (!modes.has(source.mode) || !kinds.has(source.kind)) fail('Invalid source mode/kind');
  validateRef(source.raw);
  const plural = source.kind === 'device' ? 'devices/dev' : 'extensions/ext';
  if (source.raw.mediaType !== 'application/json' || source.raw.sourceUrl !== `https://resource.mindplus.top/mindplus/${source.mode}/${plural}.json`) fail('Invalid raw source provenance');
}
export function validateIndex(index) {
  object(index, ['schemaVersion', 'sources', 'metadata', 'coreIndex', 'libraryIndex', 'packages'], 'CatalogIndex');
  if (index.schemaVersion !== 1) fail('Unsupported schemaVersion');
  if (!Array.isArray(index.sources) || index.sources.length !== 4 || !Array.isArray(index.metadata) || !Array.isArray(index.packages)) fail('Invalid catalog arrays');
  const sources = new Set();
  for (const source of index.sources) { validateSource(source); const key = `${source.mode}/${source.kind}`; if (sources.has(key)) fail('Duplicate source'); sources.add(key); }
  if (sources.size !== 4) fail('Missing source');
  const metaKeys = new Set();
  for (const meta of index.metadata) {
    object(meta, ['mode', 'kind', 'locale', 'filter', 'tags'], 'Metadata');
    if (!modes.has(meta.mode) || !metadataKinds.has(meta.kind) || !/^[a-z][a-z0-9-]{0,31}$/.test(meta.locale)) fail('Invalid metadata identity');
    const key = `${meta.mode}/${meta.kind}/${meta.locale}`; if (metaKeys.has(key)) fail('Duplicate metadata'); metaKeys.add(key);
    validateRef(meta.filter); validateRef(meta.tags);
    for (const role of ['filter', 'tags']) if (meta[role].mediaType !== 'application/json' || meta[role].sourceUrl !== `https://resource.mindplus.top/mindplus/filter/${role}_${meta.mode}_${meta.kind}_${meta.locale}.json`) fail('Invalid filter/tags provenance');
  }
  validateRef(index.coreIndex); validateRef(index.libraryIndex);
  for (const [key, hash, source] of [
    ['coreIndex', COMPILER_SHA.core, 'package/package_mindplus_index.json'],
    ['libraryIndex', COMPILER_SHA.library, 'arduino-libraries/library_index.json'],
  ]) if (index[key].mediaType !== 'application/json' || index[key].sha256 !== hash || index[key].sourceUrl !== `https://resource.mindplus.top/mindplus/${source}`) fail('Compiler index lock mismatch');
  const entries = new Set();
  for (const entry of index.packages) {
    object(entry, ['mode', 'kind', 'resourceId', 'author', 'id', 'version', 'compatibilityId', 'config', 'main', 'packageTree', 'cover', 'supply', 'abiReview', 'native'], 'PackageEntry');
    if (!modes.has(entry.mode) || !kinds.has(entry.kind) || resourceId(entry.kind, entry) !== entry.resourceId) fail('Invalid package identity');
    const key = entryKey(entry); if (entries.has(key)) fail('Duplicate package'); entries.add(key);
    if (entry.compatibilityId !== null && typeof entry.compatibilityId !== 'string') fail('Invalid compatibilityId');
    if (entry.packageTree !== null || entry.cover !== null) fail('Unpinned tree/cover must remain null');
    if (entry.abiReview !== 'unreviewed') fail('No approved ABI review registry is supplied by this fixed set');
    if (entry.config === null) {
      if (entry.main !== null || entry.supply !== 'descriptor-only') fail('Uncollected version cannot claim supplied code');
    } else {
      validateRef(entry.config); validateRef(entry.main);
      if (entry.config.mediaType !== 'application/json' || entry.main.mediaType !== 'application/javascript' || entry.supply !== 'code-pinned') fail('Invalid pinned package pair');
    }
    object(entry.native, ['coreRef', 'libraryRefs', 'firmware'], 'Native');
    if (entry.native.coreRef !== null && typeof entry.native.coreRef !== 'string') fail('Invalid coreRef');
    if (!Array.isArray(entry.native.libraryRefs) || entry.native.libraryRefs.some(x => typeof x !== 'string')) fail('Invalid libraryRefs');
    if (!entry.native.firmware || typeof entry.native.firmware !== 'object' || Array.isArray(entry.native.firmware) || Object.values(entry.native.firmware).some(x => typeof x !== 'string')) fail('Invalid firmware metadata');
  }
  return index;
}
export function rawRecords(index, readObject) {
  const records = new Map();
  for (const source of index.sources) {
    validateSource(source);
    const key = `${source.mode}/${source.kind}`;
    if (source.raw.sha256 !== RAW_SHA[key]) fail(`Raw source lock mismatch: ${key}`);
    const rows = readJson(source.raw, readObject);
    if (!Array.isArray(rows)) fail('Raw catalog must be an array');
    rows.forEach((row, position) => {
      const resource = resourceId(source.kind, row), key = entryKey({ ...source, resourceId: resource });
      if (records.has(key)) fail('Duplicate raw version identity');
      records.set(key, { row, position, source });
    });
  }
  return records;
}
export function resolveRawRecord(index, entry, readObject) {
  const result = rawRecords(index, readObject).get(entryKey(entry));
  if (!result) fail('Package has no exact raw record');
  return result; // Includes original raw array position; never a re-encoded fake config.
}
export function createCatalog(lock, readObject) {
  object(lock, ['schemaVersion', 'sources', 'metadata', 'coreIndex', 'libraryIndex', 'collected'], 'Source lock');
  if (lock.schemaVersion !== 1 || !Array.isArray(lock.collected) || ![464, 523].includes(lock.collected.length)) fail('Expected fixed 464 or 523 collected package pairs');
  const base = { schemaVersion: 1, sources: lock.sources, metadata: lock.metadata, coreIndex: lock.coreIndex, libraryIndex: lock.libraryIndex, packages: [] };
  const records = rawRecords(base, readObject), collected = new Map();
  if (records.size !== 1059) fail('Expected all 1059 original version records');
  for (const selected of lock.collected) {
    object(selected, ['mode', 'kind', 'resourceId', 'config', 'main'], 'Collected');
    const key = entryKey(selected), original = records.get(key);
    if (!original || collected.has(key)) fail('Collected identity missing or duplicated in raw catalogs');
    const config = readJson(selected.config, readObject);
    for (const field of ['id', 'author', 'version']) if (config[field] !== original.row[field]) fail(`Config identity mismatch: ${key}/${field}`);
    const plural = selected.kind === 'device' ? 'devices' : 'extensions';
    for (const [name, ref] of [['config.json', selected.config], ['main.js', selected.main]]) {
      if (ref.sourceUrl !== `https://resource.mindplus.top/mindplus/${selected.mode}/${plural}/${selected.resourceId}/${name}`) fail('Package object provenance mismatch');
    }
    checkedBytes(selected.main, readObject); // Bytes only; never evaluate package code.
    collected.set(key, selected);
  }
  for (const [key, { row, source }] of records) {
    const selected = collected.get(key), board = row.boardConfig;
    base.packages.push({
      mode: source.mode, kind: source.kind, resourceId: resourceId(source.kind, row),
      author: row.author, id: row.id, version: row.version, compatibilityId: row.compatibilityId ?? null,
      config: selected?.config ?? null, main: selected?.main ?? null,
      packageTree: null, cover: null, supply: selected ? 'code-pinned' : 'descriptor-only', abiReview: 'unreviewed',
      native: { coreRef: board?.board ? `${board.board.split(':').slice(0, 2).join(':')}@${board.version}` : null,
        libraryRefs: row.libraryConfig ?? [], firmware: row.firmware ?? {} },
    });
  }
  base.packages.sort((a, b) => entryKey(a) < entryKey(b) ? -1 : entryKey(a) > entryKey(b) ? 1 : 0);
  validateIndex(base);
  const unique = new Map();
  const refs = [...base.sources.map(x => x.raw), ...base.metadata.flatMap(x => [x.filter, x.tags]), base.coreIndex, base.libraryIndex, ...base.packages.flatMap(x => x.config ? [x.config, x.main] : [])];
  for (const ref of refs) {
    checkedBytes(ref, readObject);
    if (ref.mediaType === 'application/json') readJson(ref, readObject);
    unique.set(ref.path, ref.bytes);
  }
  const totalBytes = [...unique.values()].reduce((a, b) => a + b, 0);
  if (totalBytes > LIMITS.total) fail('Source set budget exceeded');
  const bytes = Buffer.from(canonical(base) + '\n');
  if (bytes.length > LIMITS.index) fail('Catalog index budget exceeded');
  return { index: base, bytes, version: sha256(bytes), coverage: { versions: records.size, codePinned: collected.size, descriptorOnly: records.size - collected.size, objectReferences: refs.length, uniqueObjects: unique.size, totalBytes, indexBytes: bytes.length } };
}
