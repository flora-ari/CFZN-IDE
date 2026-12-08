'use strict';
// Run after an isolated tsc --outDir; never replaces the active API dist.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const fs = require('node:fs/promises');
const path = require('node:path');
process.env.NODE_PATH = path.resolve(__dirname, '../node_modules'); require('node:module').Module._initPaths();
const dist = path.resolve(__dirname, '../../../.runtime/qa/mindplus-web-supply/api-dist');
const { MindplusAssets } = require(path.join(dist, 'mindplus-assets/store.js'));
const { createApp } = require(path.join(dist, 'app.js'));
const qa = path.resolve(__dirname, '../../../.runtime/qa/mindplus-web-supply');
const sha = b => createHash('sha256').update(b).digest('hex');
const bytes = Buffer.from('resource 中文 bytes');
function supplyFor(bodies = [bytes]) {
  return { archives: bodies.map((b, i) => ({ sha256: sha(b), sizeBytes: b.length, sourceUrls: [`https://resource.mindplus.top/fixed/${i}.zip`], fileNames: [`a${i}.zip`] })), indexes: [{ sha256: sha(Buffer.from('{}\n')), sizeBytes: 3, fileName: 'library_index.json', bytes: Buffer.from('{}\n') }] };
}
async function fresh(prefix) { await fs.mkdir(qa, { recursive: true }); return fs.mkdtemp(path.join(qa, prefix + '-')); }
const pause = ms => new Promise(resolve => setTimeout(resolve, ms));
async function terminal(manager, key) {
  for (let i = 0; i < 300; i++) {
    const status = await manager.status(key);
    if (status.state === 'ready' || status.state === 'failed') return status;
    await pause(10);
  }
  throw Error('Fixture resource did not terminate');
}
function manager(directory, supply, extra = {}) { return new MindplusAssets({ directory, supply, freeBytes: async () => 1024 ** 4, ...extra }); }
test('cold content/status are network-free; simultaneous prepare deduplicates, caps concurrency at two, and survives a new manager', async () => {
  const directory = await fresh('dedup'), bodies = [bytes, Buffer.from('second body'), Buffer.from('third body')], supply = supplyFor(bodies);
  let calls = 0, live = 0, maximum = 0;
  const releases = [];
  const store = manager(directory, supply, { transport: async (url, init) => {
    assert.equal(init.redirect, 'error'); assert.equal(init.headers['Accept-Encoding'], 'identity');
    const i = Number(new URL(url).pathname.match(/(\d+)\.zip$/)[1]); calls++; live++; maximum = Math.max(maximum, live);
    return new Response(new ReadableStream({ start(controller) { releases.push(() => { controller.enqueue(bodies[i]); controller.close(); live--; }); } }));
  } });
  const key = supply.archives[0].sha256;
  assert.equal((await store.status(key)).state, 'missing');
  await assert.rejects(store.content(key, 'a0.zip'), e => e.getStatus() === 409);
  await assert.rejects(store.content(key, 'wrong.zip'), e => e.getStatus() === 404);
  assert.equal(calls, 0);
  await Promise.all([store.prepare(key), store.prepare(key), ...supply.archives.slice(1).map(a => store.prepare(a.sha256))]);
  for (let i = 0; i < 100 && calls < 2; i++) await pause(5);
  assert.equal(calls, 2); assert.equal(maximum, 2);
  releases.splice(0).forEach(f => f());
  for (let i = 0; i < 100 && calls < 3; i++) await pause(5);
  releases.splice(0).forEach(f => f());
  for (const archive of supply.archives) assert.equal((await terminal(store, archive.sha256)).state, 'ready');
  assert.equal(calls, 3);
  assert.equal((await store.prepare(key)).ready, true); assert.equal(calls, 3);
  const restored = manager(directory, supply, { transport: async () => { throw Error('Must be warm'); } });
  assert.equal((await restored.status(key)).state, 'ready');
  const content = await restored.content(key, 'a0.zip'), chunks = [];
  for await (const c of await content.open(1, 4)) chunks.push(c);
  assert.deepEqual(Buffer.concat(chunks), bytes.subarray(1, 5));
  await fs.writeFile(path.join(directory, 'objects', key), Buffer.alloc(bytes.length));
  assert.equal((await restored.status(key)).state, 'missing');
});
test('wrong digest, truncated and oversized bodies fail without publishing or replacing an old target', async () => {
  for (const [name, body, code] of [['hash', Buffer.alloc(bytes.length), 'MINDPLUS_ASSET_SHA256'], ['short', bytes.subarray(1), 'MINDPLUS_ASSET_SIZE'], ['large', Buffer.concat([bytes, bytes]), 'MINDPLUS_ASSET_SIZE']]) {
    const directory = await fresh(name), supply = supplyFor(), key = supply.archives[0].sha256;
    const store = manager(directory, supply, { transport: async () => new Response(body) });
    await fs.mkdir(path.join(directory, 'objects')); await fs.mkdir(path.join(directory, 'parts'));
    const old = Buffer.from('old invalid formal target'); await fs.writeFile(path.join(directory, 'objects', key), old);
    await store.prepare(key); const end = await terminal(store, key);
    assert.equal(end.state, 'failed'); assert.equal(end.error.code, code);
    assert.deepEqual(await fs.readFile(path.join(directory, 'objects', key)), old);
    await pause(20); assert.deepEqual(await fs.readdir(path.join(directory, 'parts')), []);
  }
});
test('only positive byte progress renews idle; queue-inclusive total deadline is separate', async () => {
  for (const [label, limits, produce, expected] of [
    ['idle', { idleMs: 40, totalMs: 1000 }, c => c.enqueue(new Uint8Array()), 'MINDPLUS_ASSET_STALLED'],
    ['total', { idleMs: 100, totalMs: 40 }, c => c.enqueue(Uint8Array.of(65)), 'MINDPLUS_ASSET_TIMEOUT'],
  ]) {
    const directory = await fresh(label), supply = supplyFor([Buffer.alloc(1000, 65)]), key = supply.archives[0].sha256;
    const store = manager(directory, supply, { limits, transport: async () => {
      let timer;
      return new Response(new ReadableStream({ start(c) { timer = setInterval(() => produce(c), 5); }, cancel() { clearInterval(timer); } }));
    } });
    await store.prepare(key); const end = await terminal(store, key);
    assert.equal(end.state, 'failed'); assert.equal(end.error.code, expected);
  }
});
test('capacity and minimum free space reject before fetching; path aliases are rejected', async () => {
  const supply = supplyFor(), key = supply.archives[0].sha256;
  for (const [label, extra] of [['cap', { limits: { capacity: 1 } }], ['free', { freeBytes: async () => 1 }]]) {
    let calls = 0;
    const store = manager(await fresh(label), supply, { ...extra, transport: async () => { calls++; return new Response(bytes); } });
    await store.prepare(key); assert.equal((await terminal(store, key)).error.code, 'MINDPLUS_ASSET_CAPACITY'); assert.equal(calls, 0);
  }
  const parent = await fresh('alias'), real = path.join(parent, 'real'), alias = path.join(parent, 'alias');
  await fs.mkdir(real); await fs.symlink(real, alias, process.platform === 'win32' ? 'junction' : 'dir');
  const store = manager(alias, supply);
  await assert.rejects(store.prepare(key), e => e.getResponse().error.code === 'MINDPLUS_ASSET_PATH');
  assert.deepEqual(await fs.readdir(real), []);
});
test('missing configuration is read-only; unknown objects/index preparation cannot invoke transport', async () => {
  const supply = supplyFor(), store = new MindplusAssets({ supply });
  assert.equal((await store.status(supply.archives[0].sha256)).state, 'missing');
  await assert.rejects(store.prepare(supply.archives[0].sha256), e => e.getResponse().error.code === 'MINDPLUS_ASSET_UNAVAILABLE');
  await assert.rejects(store.prepare(supply.indexes[0].sha256), e => e.getStatus() === 404);
  assert.deepEqual((await store.content(supply.indexes[0].sha256, 'library_index.json')).bytes, supply.indexes[0].bytes);
});
test('failed/redirected downloads are not retried by reads, and require an explicit new prepare', async () => {
  const supply = supplyFor(), key = supply.archives[0].sha256;
  let calls = 0;
  const store = manager(await fresh('retry'), supply, { transport: async () => {
    calls++;
    return calls === 1 ? new Response(null, { status: 302, headers: { Location: 'https://example.com/other' } }) : new Response(bytes);
  } });
  await store.prepare(key); assert.equal((await terminal(store, key)).error.code, 'MINDPLUS_ASSET_SOURCE');
  assert.equal((await store.status(key)).state, 'failed');
  await assert.rejects(store.content(key, 'a0.zip'), e => e.getStatus() === 409); assert.equal(calls, 1);
  await store.prepare(key); assert.equal((await terminal(store, key)).state, 'ready'); assert.equal(calls, 2);
});
test('atomic reservations include concurrent tasks; orphan parts count and only recorded owned parts are cleaned', async () => {
  const supply = supplyFor([bytes, Buffer.from('second')]), directory = await fresh('reservations');
  let calls = 0, release;
  const store = manager(directory, supply, { limits: { capacity: bytes.length + 1 }, transport: async () => {
    calls++; return new Response(new ReadableStream({ start(c) { release = () => { c.enqueue(bytes); c.close(); }; } }));
  } });
  await store.prepare(supply.archives[0].sha256);
  for (let i = 0; i < 100 && !release; i++) await pause(5);
  await store.prepare(supply.archives[1].sha256);
  assert.equal((await terminal(store, supply.archives[1].sha256)).error.code, 'MINDPLUS_ASSET_CAPACITY'); assert.equal(calls, 1);
  release(); assert.equal((await terminal(store, supply.archives[0].sha256)).state, 'ready');
  const other = await fresh('orphan'), key = supply.archives[0].sha256, partDirectory = path.join(other, 'parts');
  await fs.mkdir(partDirectory); await fs.mkdir(path.join(other, 'objects'));
  const ownedName = `${key}.00000000-0000-0000-0000-000000000001.part`, unknownName = `${key}.00000000-0000-0000-0000-000000000002.part`;
  await fs.writeFile(path.join(partDirectory, ownedName), 'orphan');
  await fs.writeFile(path.join(partDirectory, ownedName + '.owner.json'), JSON.stringify({ schemaVersion: 1, part: ownedName, sha256: key }));
  await fs.writeFile(path.join(partDirectory, unknownName), 'unowned');
  const restarted = manager(other, supply, { transport: async () => new Response(bytes) });
  assert.equal((await restarted.status(key)).state, 'missing'); assert.equal((await fs.readdir(partDirectory)).length, 3);
  await restarted.prepare(key); assert.equal((await terminal(restarted, key)).state, 'ready');
  await pause(20); assert.deepEqual(await fs.readdir(partDirectory), [unknownName]);
});
test('explicit production package path works independently of QA output location; a missing package isolates its routes', async () => {
  const previous = process.env.IDE_MINDPLUS_SUPPLY_PACKAGE_DIR;
  try {
    process.env.IDE_MINDPLUS_SUPPLY_PACKAGE_DIR = path.resolve(__dirname, '../../../packages/mindplus-web-supply');
    const store = new MindplusAssets(); assert.equal(store.supply.archives.length, 534);
    assert.equal((await store.content(store.supply.indexes[0].sha256, store.supply.indexes[0].fileName)).sizeBytes, store.supply.indexes[0].sizeBytes);
    process.env.IDE_MINDPLUS_SUPPLY_PACKAGE_DIR = path.join(qa, 'intentionally-missing-package');
    const unavailable = new MindplusAssets();
    await assert.rejects(unavailable.status('a'.repeat(64)), e => e.getResponse().error.code === 'MINDPLUS_ASSET_UNAVAILABLE');
  } finally { if (previous === undefined) delete process.env.IDE_MINDPLUS_SUPPLY_PACKAGE_DIR; else process.env.IDE_MINDPLUS_SUPPLY_PACKAGE_DIR = previous; }
});
test('actual Nest HTTP: strict empty prepare, miss, HEAD, single Range, ETag, If-Range and no-store errors', async () => {
  const directory = await fresh('http'), supply = supplyFor(), key = supply.archives[0].sha256;
  let calls = 0;
  const app = await createApp(path.join(directory, 'projects'), { mindplusAssets: { directory: path.join(directory, 'cache'), supply, freeBytes: async () => 1024 ** 4, transport: async () => { calls++; return new Response(bytes); } } });
  await app.listen(0, '127.0.0.1');
  const url = await app.getUrl(), base = `${url}/api/v1/mindplus-assets`, object = `${base}/objects/${key}`, content = `${base}/content/${key}/a0.zip`;
  try {
    let r = await fetch(content); assert.equal(r.status, 409); assert.equal(r.headers.get('cache-control'), 'no-store'); assert.equal(calls, 0);
    for (const body of ['[]', '{"url":"https://example.com"}', 'null', 'false', '', '{']) {
      r = await fetch(object + '/prepare', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body }); assert.equal(r.status, 400); assert.equal(r.headers.get('cache-control'), 'no-store');
    }
    r = await fetch(object + '/prepare', { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: '{}' }); assert.equal(r.status, 415);
    r = await fetch(object + '/prepare?url=x', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}' }); assert.equal(r.status, 400);
    r = await fetch(object + '/prepare', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}' }); assert.equal(r.status, 202);
    for (let i = 0; i < 100; i++) { const state = await (await fetch(object + '/status')).json(); if (state.state === 'ready') break; await pause(10); }
    r = await fetch(object + '/prepare', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}' }); assert.equal(r.status, 200); assert.equal(calls, 1);
    r = await fetch(content, { method: 'HEAD' }); assert.equal(r.status, 200); assert.equal(r.headers.get('content-length'), String(bytes.length)); assert.equal((await r.arrayBuffer()).byteLength, 0);
    r = await fetch(content, { headers: { Range: 'bytes=1-5' } }); assert.equal(r.status, 206); assert.deepEqual(Buffer.from(await r.arrayBuffer()), bytes.subarray(1, 6));
    assert.equal(r.headers.get('content-range'), `bytes 1-5/${bytes.length}`);
    r = await fetch(content, { headers: { Range: 'bytes=-4' } }); assert.equal(r.status, 206); assert.deepEqual(Buffer.from(await r.arrayBuffer()), bytes.subarray(-4));
    r = await fetch(content, { headers: { Range: 'bytes=1-3', 'If-Range': '"wrong"' } }); assert.equal(r.status, 200); assert.deepEqual(Buffer.from(await r.arrayBuffer()), bytes);
    r = await fetch(content, { headers: { 'If-None-Match': `W/"${key}"` } }); assert.equal(r.status, 304);
    for (const Range of ['bytes=1-2,5-6', 'bytes=999-', 'bytes=-0', 'items=1-2']) { r = await fetch(content, { headers: { Range } }); assert.equal(r.status, 416); assert.equal(r.headers.get('cache-control'), 'no-store'); }
    r = await fetch(`${base}/content/${key}/bad.zip`); assert.equal(r.status, 404); assert.equal(r.headers.get('cache-control'), 'no-store');
    r = await fetch(`${base}/content/${supply.indexes[0].sha256}/library_index.json`); assert.equal(r.status, 200); assert.equal(await r.text(), '{}\n');
  } finally { await app.close(); }
});
