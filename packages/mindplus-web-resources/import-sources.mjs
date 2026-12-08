// Explicit, offline import from the reviewed local captures. Never evaluates main.js.
import { readFileSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve, join, relative, isAbsolute } from 'node:path';
import { fileURLToPath } from 'node:url';
import { RAW_SHA, canonical, sha256, validateRef, createCatalog, objectReader } from './catalog.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const repo = resolve(root, '../..');
const captureRoot = join(repo, '.runtime/mindplus-web-20261207');
const packageRoot = join(captureRoot, 'package-sources');
const backendRoot = join(repo, '.runtime/mindplus-web-backend-20261207');
const captures = JSON.parse(readFileSync(join(captureRoot, 'captured-json.json'), 'utf8'));
const plan = JSON.parse(readFileSync(join(packageRoot, 'PLAN.json'), 'utf8'));
const receipts = JSON.parse(readFileSync(join(packageRoot, 'RESULT.json'), 'utf8'));
if (plan.candidates.length !== 464 || receipts.results.length !== 928 || receipts.failures.length || receipts.results.some(x => x.status !== 200)) throw new Error('Incomplete fixed package capture');

function readWithin(base, name) {
  const file = resolve(base, name), rel = relative(base, file);
  if (rel.startsWith('..') || isAbsolute(rel)) throw new Error('Input path outside capture root');
  return readFileSync(file);
}
function addObject(bytes, sourceUrl, mediaType, expectedSha, expectedBytes) {
  const hash = sha256(bytes);
  if (hash !== expectedSha || bytes.length !== expectedBytes) throw new Error(`Captured bytes mismatch: ${sourceUrl}`);
  const filename = mediaType === 'application/json' ? 'source.json' : 'bundle.js';
  const ref = { sha256: hash, bytes: bytes.length, mediaType, path: `/mindplus-web/objects/${hash}/${filename}`, sourceUrl };
  validateRef(ref);
  const output = join(root, 'objects', hash, filename);
  if (existsSync(output)) { if (!readFileSync(output).equals(bytes)) throw new Error('Existing content object differs'); }
  else { mkdirSync(dirname(output), { recursive: true }); writeFileSync(output, bytes); }
  return ref;
}
const sources = [], meta = new Map();
for (const capture of captures) {
  const url = new URL(capture.url);
  const rawMatch = url.pathname.match(/^\/mindplus\/(upload|realtime)\/(devices|extensions)\/(dev|ext)\.json$/);
  const metaMatch = url.pathname.match(/^\/mindplus\/filter\/(filter|tags)_(upload|realtime)_(device|extension|stage_extension)_([a-z0-9-]+)\.json$/);
  if (!rawMatch && !metaMatch) continue;
  const bytes = readWithin(repo, capture.path);
  const ref = addObject(bytes, capture.url, 'application/json', capture.sha256, capture.bytes);
  if (rawMatch) {
    const mode = rawMatch[1], kind = rawMatch[2] === 'devices' ? 'device' : 'extension';
    if (RAW_SHA[`${mode}/${kind}`] !== ref.sha256) throw new Error('Raw catalog is not frozen source');
    sources.push({ mode, kind, raw: ref });
  } else {
    const [, role, mode, kind, locale] = metaMatch;
    const key = `${mode}/${kind}/${locale}`, item = meta.get(key) ?? { mode, kind, locale };
    if (item[role]) throw new Error('Duplicate metadata role');
    item[role] = ref; meta.set(key, item);
  }
}
const metadata = [...meta.values()];
if (metadata.some(x => !x.filter || !x.tags)) throw new Error('Unpaired captured filter/tags; do not silently omit raw metadata');
function backendIndex(filename, expectedSha) {
  const bytes = readFileSync(join(backendRoot, 'resources', filename));
  const receipt = JSON.parse(readFileSync(join(backendRoot, 'resources', `${filename}.http.json`), 'utf8'));
  if (receipt.status !== 200 || receipt.sha256 !== expectedSha) throw new Error('Compiler index source lock mismatch');
  return addObject(bytes, receipt.url, 'application/json', expectedSha, receipt.bytes);
}
const coreIndex = backendIndex('package--package_mindplus_index.json', 'ee348d3625650b884cabc6bc8c90ad9e41d78235d5f2124fea8f4eb449eacd1e');
const libraryIndex = backendIndex('arduino-libraries--library_index.json', '23de10e08c9361b55a7fdf3725668301ed35f2dac089083edb4fa5620efdab06');
const collected = [];
for (const candidate of plan.candidates) {
  const kind = candidate.kind === 'devices' ? 'device' : candidate.kind === 'extensions' ? 'extension' : null;
  if (!kind) throw new Error('Invalid candidate kind');
  const objects = {};
  for (const [role, filename, mediaType] of [['config', 'config.json', 'application/json'], ['main', 'main.js', 'application/javascript']]) {
    const file = `${candidate.mode}/${candidate.kind}/${candidate.id}/${filename}`;
    const matches = receipts.results.filter(x => x.file === file);
    if (matches.length !== 1) throw new Error(`Receipt missing or ambiguous: ${file}`);
    const receipt = matches[0];
    objects[role] = addObject(readWithin(packageRoot, file), receipt.url, mediaType, receipt.sha256, receipt.bytes);
  }
  collected.push({ mode: candidate.mode, kind, resourceId: candidate.id, ...objects });
}
const key = item => `${item.mode}/${item.kind}/${item.resourceId ?? item.locale ?? ''}`;
const ordered = array => array.sort((a, b) => key(a) < key(b) ? -1 : key(a) > key(b) ? 1 : 0);
const lock = { schemaVersion: 1, sources: ordered(sources), metadata: ordered(metadata), coreIndex, libraryIndex, collected: ordered(collected) };
// Validate every source and all relationships before replacing the package's source lock.
const result = createCatalog(lock, objectReader(root));
writeFileSync(join(root, 'source-lock.json'), canonical(lock) + '\n');
writeFileSync(join(root, 'provenance.json'), canonical({
  schemaVersion: 1,
  contract: 'docs/design/mindplus-web-resources-v1-contract-20261207.md',
  packageSelectionPurpose: plan.purpose,
  capturedJsonSha256: sha256(readFileSync(join(captureRoot, 'captured-json.json'))),
  planSha256: sha256(readFileSync(join(packageRoot, 'PLAN.json'))),
  resultSha256: sha256(readFileSync(join(packageRoot, 'RESULT.json'))),
  rawVersions: result.coverage.versions,
  collectedPairs: collected.length,
  uncollectedVersions: result.coverage.descriptorOnly,
  metadataPairs: metadata.length,
  excludedMetadata: ['upload/stage_extension/zh-cn', 'upload/stage_extension/en'],
  note: 'Excluded metadata is absent from the reviewed captured set; no request or empty replacement is generated. Config/main record differences from raw catalogs remain in separate original byte objects.'
}) + '\n');
console.log(JSON.stringify({ imported: true, version: result.version, ...result.coverage }));
