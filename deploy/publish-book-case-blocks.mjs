#!/usr/bin/env node
// Publish a reviewed local-book regrouping without rewriting project or cover objects.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { readFile, writeFile, mkdir, rename } from 'node:fs/promises';
import { resolve, join } from 'node:path';

const [apiPath, mappingPath, expectedSha, sourceVersion, mode = '--dry-run'] = process.argv.slice(2);
assert(apiPath && mappingPath && /^[a-f0-9]{64}$/.test(expectedSha || '') &&
  /^[a-f0-9]{64}$/.test(sourceVersion || '') && ['--dry-run', '--publish'].includes(mode),
  'Usage: node publish-book-case-blocks.mjs <api-dir> <mapping.json> <mapping-sha> <source-version> [--dry-run|--publish]');
const api = resolve(apiPath), require = createRequire(join(api, 'package.json'));
const { parseIndex, digest, MAX_INDEX_BYTES } = require(join(api, 'dist/cases/schema.js'));
const { MinioCaseObjects, readLimited, deadline } = require(join(api, 'dist/cases/objects.js'));
assert.equal(process.env.IDE_CASE_LIBRARY_VERSION, sourceVersion, 'Active catalog changed.');
const objects = new MinioCaseObjects({ minioEndpoint: process.env.IDE_MINIO_ENDPOINT,
  minioBucket: process.env.IDE_MINIO_BUCKET, minioAccessKey: process.env.IDE_MINIO_ACCESS_KEY,
  minioSecretKey: process.env.IDE_MINIO_SECRET_KEY });
async function readIndex(version) {
  const key = `cases/v1/catalogs/${version}.json`, stat = await deadline(objects.stat(key));
  assert(stat.sizeBytes > 0 && stat.sizeBytes <= MAX_INDEX_BYTES);
  const bytes = await readLimited(await deadline(objects.get(key)), MAX_INDEX_BYTES);
  assert.equal(bytes.length, stat.sizeBytes); assert.equal(digest(bytes), version);
  return { bytes, value: parseIndex(JSON.parse(bytes.toString('utf8'))) };
}
const mappingBytes = await readFile(resolve(mappingPath));
assert.equal(digest(mappingBytes), expectedSha, 'Reviewed mapping changed.');
const mapping = JSON.parse(mappingBytes.toString('utf8'));
assert.equal(mapping.schemaVersion, 1); assert.equal(mapping.sourceVersion, sourceVersion);
assert.equal(mapping.items.length, 117); assert.equal(mapping.excluded.length, 75);
const before = await readIndex(sourceVersion);
const book = item => item.id.startsWith('book-') && item.sources.some(source => source.kind === 'local');
const originals = new Map(before.value.items.filter(book).map(item => [item.id, item]));
assert.equal(originals.size, 86);
const accounted = new Set(), ids = new Set(), replacements = new Map();
function originalVariant(row) {
  const source = originals.get(row.sourceCaseId);
  assert(source, 'Mapping references a non-book case.');
  const variant = source.variants.find(entry => entry.id === row.sourceVariantId);
  assert(variant?.archive && variant.availability === 'ready', 'Missing source variant.');
  assert.equal(variant.archive.sha256, row.archiveSha256, 'Source archive differs.');
  const key = row.sourceCaseId + '/' + row.sourceVariantId;
  assert(!accounted.has(key), 'Duplicate source variant.'); accounted.add(key);
  return { source, variant };
}
for (const row of mapping.items) {
  const { source, variant } = originalVariant(row);
  assert(!ids.has(row.outputCaseId)); ids.add(row.outputCaseId);
  assert(row.outputCaseId === source.id || row.outputCaseId.startsWith(source.id + '-'));
  assert(typeof row.title === 'string' && row.title.trim() && !/普通版|答案版|版本/.test(row.title));
  const next = { ...source, id: row.outputCaseId, title: row.title,
    defaultVariantId: variant.id, variants: [variant] };
  const list = replacements.get(source.id) || []; list.push(next); replacements.set(source.id, list);
}
for (const row of mapping.excluded) originalVariant(row);
assert.equal(accounted.size, 192);
assert.equal([...originals.values()].reduce((n, item) => n + item.variants.length, 0), 192);
for (const source of originals.values()) {
  assert(replacements.get(source.id)?.some(item => item.id === source.id), 'Original card identity lost.');
}
const after = parseIndex({ ...before.value, items: before.value.items.flatMap(item =>
  book(item) ? replacements.get(item.id) : [item]) });
assert.equal(after.items.length, 223);
assert.deepEqual(after.items.filter(item => !book(item)), before.value.items.filter(item => !book(item)));
assert(after.items.filter(book).every(item => item.variants.length === 1));
const bytes = Buffer.from(JSON.stringify(after)), version = digest(bytes);
assert(bytes.length <= MAX_INDEX_BYTES);
const report = { mode: mode.slice(2), sourceVersion, version, mappingSha256: expectedSha,
  caseCount: after.items.length, bookCaseCount: 117, removedEmptyProjects: 75,
  variantCount: after.items.reduce((n, item) => n + item.variants.length, 0),
  assetsChanged: 0, catalogBytes: bytes.length, configured: false };
if (mode === '--publish') {
  const key = `cases/v1/catalogs/${version}.json`;
  let exists = false;
  try { await deadline(objects.stat(key)); exists = true; }
  catch (error) { if (!['NoSuchKey', 'NoSuchObject', 'NotFound'].includes(error?.code)) throw error; }
  if (!exists) await deadline(objects.put(key, bytes, 'application/json'), 60000);
  assert.deepEqual((await readIndex(version)).bytes, bytes);
  const file = '/etc/cfzn-ide-integration.env', original = await readFile(file, 'utf8');
  assert.equal(original.match(/^IDE_CASE_LIBRARY_VERSION=(.*)$/m)?.[1]?.trim(), sourceVersion,
    'Source configuration changed during publication.');
  const backup = `/home/wwwroot/cfzn-ide/backups/book-case-blocks-20261205/${version}`;
  await mkdir(backup, { recursive: true, mode: 0o700 });
  try { await writeFile(join(backup, 'integration.env.before'), original, { mode: 0o600, flag: 'wx' }); }
  catch (error) { if (error?.code !== 'EEXIST') throw error; }
  await writeFile(join(backup, 'catalog.before.json'), before.bytes, { mode: 0o600 });
  await writeFile(join(backup, 'catalog.after.json'), bytes, { mode: 0o600 });
  const temporary = file + '.book-blocks-' + process.pid;
  await writeFile(temporary, original.replace(/^IDE_CASE_LIBRARY_VERSION=.*$/m,
    `IDE_CASE_LIBRARY_VERSION=${version}`), { mode: 0o600 });
  await rename(temporary, file);
  report.configured = true;
  await writeFile(join(backup, 'publish.json'), JSON.stringify(report, null, 2) + '\n', { mode: 0o600 });
}
console.log(JSON.stringify(report, null, 2));
