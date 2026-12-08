import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createCatalog, objectReader, rawRecords, resolveRawRecord, canonical, sha256, validateIndex, validateRef, checkedBytes, LIMITS } from '../catalog.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const lock = JSON.parse(readFileSync(resolve(root, 'source-lock.json'), 'utf8'));
const read = objectReader(root);
const baseline = createCatalog(lock, read);
const clone = value => structuredClone(value);

test('complete fixed source set: all original records and 1046 acquired payloads survive exactly', () => {
  const records = rawRecords(baseline.index, read);
  assert.equal(records.size, 1059);
  assert.equal(baseline.index.packages.filter(x => x.supply === 'code-pinned').length, 523);
  assert.equal(baseline.index.packages.filter(x => x.supply === 'descriptor-only').length, 536);
  for (const entry of baseline.index.packages) {
    const raw = records.get(`${entry.mode}/${entry.kind}/${entry.resourceId}`);
    assert.ok(raw);
    assert.equal(raw.row.id, entry.id); assert.equal(raw.row.author, entry.author); assert.equal(raw.row.version, entry.version);
    assert.deepEqual(raw.row.libraryConfig ?? [], entry.native.libraryRefs);
    const originalArray = JSON.parse(read(raw.source.raw));
    assert.deepEqual(originalArray[raw.position], raw.row);
    if (entry.config) {
      checkedBytes(entry.config, read); checkedBytes(entry.main, read);
      const config = JSON.parse(read(entry.config));
      assert.equal(config.id, raw.row.id); assert.equal(config.author, raw.row.author); assert.equal(config.version, raw.row.version);
    } else assert.deepEqual([entry.main, entry.supply, entry.abiReview], [null, 'descriptor-only', 'unreviewed']);
    assert.equal(entry.packageTree, null); assert.equal(entry.cover, null);
  }
  const historical = baseline.index.packages.find(x => !x.config);
  assert.ok(resolveRawRecord(baseline.index, historical, read).position >= 0);
});

test('rebuild is byte deterministic, bounded, and has no self hash in its payload', () => {
  const again = createCatalog(clone(lock), read);
  assert.deepEqual(again.bytes, baseline.bytes);
  assert.equal(again.version, sha256(again.bytes));
  assert.ok(again.bytes.length < LIMITS.index);
  assert.ok(again.coverage.totalBytes < LIMITS.total);
  assert.equal(again.bytes.includes(Buffer.from(again.version)), false);
  assert.equal(canonical(again.index) + '\n', again.bytes.toString());
});

test('changing a source byte or substituting a different frozen raw hash fails', () => {
  const target = lock.collected[0].main;
  assert.throws(() => createCatalog(lock, ref => ref.path === target.path ? Buffer.from('changed') : read(ref)), /bytes mismatch/);
  const altered = clone(lock); altered.sources[0].raw.sha256 = 'a'.repeat(64); altered.sources[0].raw.path = altered.sources[0].raw.path.replace(/[0-9a-f]{64}/, 'a'.repeat(64));
  assert.throws(() => createCatalog(altered, read), /Raw source lock mismatch/);
});

test('a plausible config at the same version cannot impersonate another author/id', () => {
  const altered = clone(lock), target = altered.collected[0].config;
  const config = JSON.parse(read(target)); config.author = 'Impersonator';
  const bytes = Buffer.from(JSON.stringify(config));
  const originalPath = target.path;
  target.sha256 = sha256(bytes); target.bytes = bytes.length; target.path = `/mindplus-web/objects/${target.sha256}/source.json`;
  assert.throws(() => createCatalog(altered, ref => ref.path === target.path ? bytes : read(ref)), /Config identity mismatch/);
  assert.notEqual(target.path, originalPath);
});

test('missing, duplicate, or downgraded acquired versions are rejected', () => {
  const missing = clone(lock); missing.collected.pop();
  assert.throws(() => createCatalog(missing, read), /fixed 464 or 523/);
  const duplicate = clone(lock); duplicate.collected[1] = duplicate.collected[0];
  assert.throws(() => createCatalog(duplicate, read), /missing or duplicated/);
  const downgraded = clone(lock); downgraded.collected[0].config = null;
  assert.throws(() => createCatalog(downgraded, read), /ObjectRef/);
});

test('history cannot claim code, trees, reviewed ABI, or foreign source provenance', () => {
  const altered = clone(baseline.index), historical = altered.packages.find(x => !x.config);
  historical.main = altered.packages.find(x => x.main).main;
  assert.throws(() => validateIndex(altered), /Uncollected/);
  for (const mutation of [entry => { entry.packageTree = {}; }, entry => { entry.abiReview = 'reviewed'; }]) {
    const index = clone(baseline.index); mutation(index.packages[0]); assert.throws(() => validateIndex(index));
  }
  const foreign = clone(lock), selected = foreign.collected[0];
  selected.config.sourceUrl = selected.config.sourceUrl.replace(`/mindplus/${selected.mode}/`, `/mindplus/${selected.mode === 'upload' ? 'realtime' : 'upload'}/`);
  assert.throws(() => createCatalog(foreign, read), /provenance mismatch/);
});

test('object paths, byte budgets, metadata roles and compiler index locks are enforced', () => {
  const ref = clone(lock.collected[0].main);
  ref.path = '/mindplus-web/objects/../../outside.js'; assert.throws(() => validateRef(ref), /object path/);
  ref.path = lock.collected[0].main.path; ref.bytes = LIMITS.main + 1; assert.throws(() => validateRef(ref), /budget/);
  ref.bytes = 0; ref.sourceUrl = 'https://example.com/main.js'; assert.throws(() => validateRef(ref), /fixed source/);
  const index = clone(baseline.index); [index.metadata[0].filter, index.metadata[0].tags] = [index.metadata[0].tags, index.metadata[0].filter];
  assert.throws(() => validateIndex(index), /filter\/tags provenance/);
  const compiler = clone(baseline.index); compiler.coreIndex = compiler.libraryIndex;
  assert.throws(() => validateIndex(compiler), /Compiler index lock/);
});

test('raw catalogs, filters/tags and native indexes remain original bytes, not rewritten JSON', () => {
  for (const ref of [...lock.sources.map(x => x.raw), ...lock.metadata.flatMap(x => [x.filter, x.tags]), lock.coreIndex, lock.libraryIndex]) {
    assert.equal(sha256(read(ref)), ref.sha256); assert.equal(read(ref).length, ref.bytes);
  }
  const schema = JSON.parse(readFileSync(resolve(root, 'catalog.schema.json')));
  assert.equal(schema.$defs.Package.properties.config.oneOf[0].type, 'null');
  assert.equal(schema.additionalProperties, false);
});
