#!/usr/bin/env node
// Publish a reviewed description-only revision; project and cover objects remain immutable.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { readFile, writeFile, mkdir, rename } from 'node:fs/promises';
import { resolve, join } from 'node:path';

const [apiPath, inputPath, expectedInputSha, sourceVersion, mode = '--dry-run'] = process.argv.slice(2);
if (!apiPath || !inputPath || !/^[a-f0-9]{64}$/.test(expectedInputSha || '') ||
    !/^[a-f0-9]{64}$/.test(sourceVersion || '') || !['--dry-run', '--publish'].includes(mode)) {
  throw new Error('Usage: node publish-case-descriptions.mjs <api-dir> <mapping.json> <mapping-sha> <source-version> [--dry-run|--publish]');
}
const api = resolve(apiPath), require = createRequire(join(api, 'package.json'));
const { parseIndex, digest, MAX_INDEX_BYTES } = require(join(api, 'dist/cases/schema.js'));
const { MinioCaseObjects, readLimited, deadline } = require(join(api, 'dist/cases/objects.js'));
for (const key of ['IDE_MINIO_ENDPOINT', 'IDE_MINIO_BUCKET', 'IDE_MINIO_ACCESS_KEY', 'IDE_MINIO_SECRET_KEY']) {
  if (!process.env[key]) throw new Error('Missing case storage configuration.');
}
assert.equal(process.env.IDE_CASE_LIBRARY_VERSION, sourceVersion, 'Active source catalog differs from the reviewed version.');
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
const inputBytes = await readFile(resolve(inputPath));
assert.equal(digest(inputBytes), expectedInputSha, 'Reviewed mapping checksum differs.');
const mapping = JSON.parse(inputBytes.toString('utf8'));
assert.equal(mapping.schemaVersion, 1); assert(Array.isArray(mapping.items));
const translated = new Map();
for (const item of mapping.items) {
  assert(typeof item.id === 'string' && !translated.has(item.id), 'Duplicate translation ID.');
  assert(typeof item.description === 'string' && item.description.trim() === item.description);
  assert(item.description.length >= 8 && item.description.length <= 80 && /[\u3400-\u9fff]/.test(item.description), 'Expected a short Chinese introduction.');
  assert(!/https?:\/\/|www\.|youtube|subscribe|follow me/i.test(item.description), 'Promotional links are not an introduction.');
  translated.set(item.id, item.description);
}
const before = await readIndex(sourceVersion);
const expectedIds = before.value.items.filter(item => item.description).map(item => item.id).sort();
assert.deepEqual([...translated.keys()].sort(), expectedIds, 'Translations must cover every nonempty introduction exactly.');
const after = parseIndex({ ...before.value, items: before.value.items.map(item =>
  translated.has(item.id) ? { ...item, description: translated.get(item.id) } : item) });
const withoutDescriptions = index => ({ ...index, items: index.items.map(({ description, ...item }) => item) });
assert.deepEqual(withoutDescriptions(after), withoutDescriptions(before.value), 'Only introductions may change.');
const bytes = Buffer.from(JSON.stringify(after)), version = digest(bytes);
assert(bytes.length <= MAX_INDEX_BYTES);
const report = { mode: mode.slice(2), sourceVersion, version, mappingSha256: expectedInputSha,
  caseCount: after.items.length, updatedDescriptions: translated.size,
  variantCount: after.items.reduce((count, item) => count + item.variants.length, 0),
  assetsChanged: 0, catalogBytes: bytes.length, configured: false };
if (mode === '--publish') {
  const key = `cases/v1/catalogs/${version}.json`;
  let exists = false;
  try { await deadline(objects.stat(key)); exists = true; }
  catch (error) { if (!['NoSuchKey', 'NoSuchObject', 'NotFound'].includes(error?.code)) throw error; }
  if (!exists) await deadline(objects.put(key, bytes, 'application/json'), 60000);
  const check = await readIndex(version); assert.deepEqual(check.bytes, bytes);
  const file = '/etc/cfzn-ide-integration.env', original = await readFile(file, 'utf8');
  assert.equal(original.match(/^IDE_CASE_LIBRARY_VERSION=(.*)$/m)?.[1]?.trim(), sourceVersion,
    'Source configuration changed during publication.');
  const backup = `/home/wwwroot/cfzn-ide/backups/case-descriptions-20261203/${version}`;
  await mkdir(backup, { recursive: true, mode: 0o700 });
  try { await writeFile(join(backup, 'integration.env.before'), original, { mode: 0o600, flag: 'wx' }); }
  catch (error) { if (error?.code !== 'EEXIST') throw error; }
  await writeFile(join(backup, 'catalog.before.json'), before.bytes, { mode: 0o600 });
  await writeFile(join(backup, 'catalog.after.json'), bytes, { mode: 0o600 });
  const next = original.replace(/^IDE_CASE_LIBRARY_VERSION=.*$/m, `IDE_CASE_LIBRARY_VERSION=${version}`);
  const temporary = file + '.descriptions-' + process.pid;
  await writeFile(temporary, next, { mode: 0o600 }); await rename(temporary, file);
  report.configured = true;
  await writeFile(join(backup, 'publish.json'), JSON.stringify(report, null, 2) + '\n', { mode: 0o600 });
}
console.log(JSON.stringify(report, null, 2));
