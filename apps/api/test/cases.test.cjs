const assert = require('node:assert/strict');
const { once } = require('node:events');
const { mkdtemp, writeFile, mkdir, rm, symlink } = require('node:fs/promises');
const { tmpdir } = require('node:os');
const { join } = require('node:path');
const { Readable } = require('node:stream');
const { buffer } = require('node:stream/consumers');
const { createServer } = require('node:http');
const { execFile } = require('node:child_process');
const { promisify } = require('node:util');
const { test } = require('node:test');
const { Logger } = require('@nestjs/common');
const sharp = require('sharp');
const { ZipFile } = require('yazl');
const { createApp } = require('../dist/app.js');
const { CATEGORIES, digest, parseIndex, MAX_INDEX_BYTES } = require('../dist/cases/schema.js');
const { CaseLibrary } = require('../dist/cases/library.js');
const { MinioCaseObjects, readLimited, deadline } = require('../dist/cases/objects.js');
const { prepareCaseLibrary, publishCaseLibrary } = require('../dist/cases/importer.js');
const { validateCover } = require('../dist/cases/images.js');
Logger.overrideLogger(false);
const run = promisify(execFile);

async function archive(targets = [], extra = {}) {
  const zip = new ZipFile();
  zip.addBuffer(Buffer.from(JSON.stringify({ targets })), 'project.json', { mtime: new Date(2025, 0, 1) });
  for (const [name, value] of Object.entries(extra)) zip.addBuffer(value, name);
  zip.end();
  return buffer(zip.outputStream);
}
function memory() {
  const saved = new Map(), calls = [];
  const objects = {
    async stat(key) {
      calls.push(['stat', key]);
      if (!saved.has(key)) throw Object.assign(new Error('private internal key must not escape: ' + key), { code: 'NoSuchKey' });
      return { sizeBytes: saved.get(key).length };
    },
    async get(key) {
      calls.push(['get', key]);
      if (!saved.has(key)) throw new Error('secret fixture endpoint');
      return Readable.from([saved.get(key)]);
    },
    async put(key, bytes, type) { calls.push(['put', key, type]); saved.set(key, Buffer.from(bytes)); },
  };
  return { saved, calls, objects };
}
const source = (kind, collections) => ({ kind, title: '来源', url: kind === 'local' ? null : 'https://example.org/project',
  ...(collections ? { sourceId: '159330855', collections } : {}), authors: [{ name: '作者', url: null }],
  license: { name: null, url: null, notice: '保留原署名' } });

async function fixture(t, maker = false) {
  const root = await mkdtemp(join(tmpdir(), 'cfzn-cases-'));
  const mem = memory(), png = await sharp({ create: { width: 3, height: 2, channels: 4, background: '#3266ff' } }).png().toBuffer();
  const bytes = await archive(), sha256 = digest(bytes), coverSha = digest(png);
  const asset = { key: `cases/v1/projects/${sha256}.sb3`, sha256, sizeBytes: bytes.length, format: 'sb3', contentType: 'application/octet-stream' };
  const cover = { key: `cases/v1/covers/${coverSha}.png`, sha256: coverSha, sizeBytes: png.length, contentType: 'image/png' };
  const item = (id, categoryIds, sources) => ({ id, title: id, description: '', categoryIds, cover, availability: 'ready',
    defaultVariantId: 'normal', variants: [
      { id: 'normal', label: '普通版', fileName: '普通.sb3', availability: 'ready', archive: asset },
      { id: 'answer', label: '答案版', fileName: '答案.ob', availability: 'ready', archive: { ...asset,
        format: 'ob', contentType: 'application/x.openblock.ob', key: `cases/v1/projects/${sha256}.ob` } },
      { id: 'missing', label: '缺失', fileName: 'missing.sb3', availability: 'unavailable', unavailableReason: '原素材缺失', archive: null },
    ], sources });
  const index = { schemaVersion: 1, categories: CATEGORIES, items: [
    item('local', ['math'], [source('local')]), item('specified', ['games'], [source('scratch', ['specified'])]),
    item('explore-first', ['games'], [source('scratch', ['explore', 'specified'])]),
    item('popular-second', ['games', 'science'], [source('scratch', ['popular'])]),
    item('github', ['music'], [source('github')]), item('explore-last', ['animation'], [source('scratch', ['explore'])]),
  ] };
  const indexBytes = Buffer.from(JSON.stringify(index)), version = digest(indexBytes);
  mem.saved.set(`cases/v1/catalogs/${version}.json`, indexBytes);
  mem.saved.set(asset.key, bytes); mem.saved.set(cover.key, png);
  mem.saved.set(`cases/v1/projects/${sha256}.ob`, bytes);
  let writes = 0, authCalls = 0;
  const ide = maker ? {
    config: { stateDir: join(root, 'maker'), publicOrigin: 'https://ide.example', portalOrigin: 'https://maker.example',
      makerBaseUrl: 'https://maker.example', sessionSecret: 'fixture-only-secret-that-is-longer-than-32-bytes',
      maxBytes: 128 * 1024 ** 2, maxCount: 200, quotaBytes: 1024 ** 3, ticketTtl: 90 },
    makerFetch: async () => { authCalls++; return Response.json({}, { status: 401 }); },
    objects: { async probe() {}, async get() { throw new Error('not used'); }, async put() { writes++; }, async remove() { writes++; } },
  } : undefined;
  const app = await createApp(root, { cases: { version, objects: mem.objects }, ide });
  t.after(async () => { await app.close(); await rm(root, { recursive: true, force: true }); });
  await app.listen(0, '127.0.0.1');
  const base = await app.getUrl();
  const request = (path, init) => fetch(base + '/api/v1' + path, init);
  return { ...mem, index, version, asset, cover, png, bytes, app, request,
    project: (id = 'local', variant = 'normal', v = version) => request(`/cases/${id}/variants/${variant}/project?v=${v}`),
    counts: () => ({ writes, authCalls }) };
}
async function error(response, status, code) {
  assert.equal(response.status, status);
  const data = await response.json();
  assert.equal(data.error.code, code);
  assert.doesNotMatch(JSON.stringify(data), /cases\/v1|secret|bucket|endpoint/);
}
const unavailable = (error) => error.getResponse?.().error?.code === 'CASE_LIBRARY_UNAVAILABLE';

test('public catalog projection, versioned exact bytes and account isolation', async (t) => {
  const f = await fixture(t, true);
  const response = await f.request('/cases', { headers: { Authorization: 'Bearer invalid' } });
  const catalog = await response.json();
  assert.equal(response.status, 200);
  assert.equal(response.headers.get('cache-control'), 'no-cache');
  assert.equal(response.headers.get('etag'), '"' + f.version + '"');
  assert.deepEqual(catalog.categories, CATEGORIES);
  assert.equal(catalog.items.length, 6);
  const variant = catalog.items[0].variants[0];
  assert.deepEqual(variant.archive, { url: `/api/v1/cases/local/variants/normal/project?v=${f.version}`,
    format: 'sb3', contentType: 'application/octet-stream', sizeBytes: f.bytes.length, sha256: digest(f.bytes) });
  assert.doesNotMatch(JSON.stringify(catalog), /cases\/v1|"key"|"file"|bucket|minio|stateDir/);
  assert.equal((await f.request('/cases', { headers: { 'If-None-Match': 'W/"' + f.version + '"' } })).status, 304);
  for (const [id, type, suffix] of [['normal', 'application/octet-stream', 'sb3'], ['answer', 'application/x.openblock.ob', 'ob']]) {
    const project = await f.project('local', id);
    assert.equal(project.status, 200);
    assert.equal(project.headers.get('content-type'), type);
    assert.equal(project.headers.get('cache-control'), 'no-store');
    assert.equal(project.headers.get('x-content-type-options'), 'nosniff');
    assert.match(project.headers.get('content-disposition'), new RegExp('filename="case\\.' + suffix + '"'));
    assert.deepEqual(Buffer.from(await project.arrayBuffer()), f.bytes);
  }
  const cover = await f.request('/cases/local/cover?v=' + f.version);
  assert.equal(cover.headers.get('content-type'), 'image/png');
  assert.deepEqual(Buffer.from(await cover.arrayBuffer()), f.png);
  assert.deepEqual(f.counts(), { writes: 0, authCalls: 0 });
  await error(await f.request('/projects'), 401, 'UNAUTHORIZED');
  assert.equal(f.counts().writes, 0);
});

test('Explore filters Scratch explore/popular, merges memberships and paginates in manifest order', async (t) => {
  const f = await fixture(t);
  const first = await (await f.request('/explore/projects?limit=1&category=games&v=' + f.version)).json();
  assert.deepEqual({ total: first.total, limit: first.limit, offset: first.offset, nextOffset: first.nextOffset },
    { total: 2, limit: 1, offset: 0, nextOffset: 1 });
  assert.equal(first.items[0].id, 'explore-first');
  const next = await (await f.request('/explore/projects?limit=1&offset=1&category=games')).json();
  assert.equal(next.items[0].id, 'popular-second'); assert.equal(next.nextOffset, null);
  const all = await (await f.request('/explore/projects')).json();
  assert.equal(all.total, 3); assert.deepEqual(all.items.map((i) => i.id), ['explore-first', 'popular-second', 'explore-last']);
  const beyond = await (await f.request('/explore/projects?offset=9007199254740991')).json();
  assert.equal(beyond.total, 3); assert.deepEqual(beyond.items, []); assert.equal(beyond.nextOffset, null);
  for (const query of ['limit=0', 'limit=101', 'limit=1.2', 'offset=-1', 'offset=9007199254740992', 'limit=1&limit=2',
    'category=unknown', 'category=games&category=science', 'v=wrong', 'url=https://example.org', 'offset=1e2']) {
    await error(await f.request('/explore/projects?' + query), 400, 'VALIDATION_ERROR');
  }
});

test('resource admission rejects malformed/version-changed/unknown/unavailable without object access', async (t) => {
  const f = await fixture(t);
  for (const path of ['/cases/local/cover', '/cases/local/cover?v=wrong', '/cases/Upper/cover?v=' + f.version,
    '/cases/local/variants/Upper/project?v=' + f.version, '/cases/local/cover?v=' + f.version + '&key=private',
    '/cases/local/cover?v=' + f.version + '&v=' + f.version]) {
    await error(await f.request(path), 400, 'VALIDATION_ERROR');
  }
  await error(await f.project('local', 'normal', 'a'.repeat(64)), 409, 'CASE_CATALOG_CHANGED');
  assert.equal(f.calls.length, 0);
  await error(await f.project('unknown'), 404, 'CASE_NOT_FOUND');
  await error(await f.project('local', 'unknown'), 404, 'CASE_NOT_FOUND');
  await error(await f.project('local', 'missing'), 422, 'CASE_UNAVAILABLE');
  assert.ok(f.calls.every(([, key]) => key.startsWith('cases/v1/catalogs/')));
});

test('unconfigured and failed catalogs never break health or cache an empty successful catalog', async (t) => {
  const dir = await mkdtemp(join(tmpdir(), 'cfzn-cases-unconfigured-'));
  const app = await createApp(dir, { cases: {} });
  t.after(async () => { await app.close(); await rm(dir, { recursive: true, force: true }); });
  await app.listen(0, '127.0.0.1');
  const base = await app.getUrl();
  assert.equal((await fetch(base + '/api/v1/health')).status, 200);
  await error(await fetch(base + '/api/v1/cases'), 503, 'CASE_LIBRARY_UNAVAILABLE');
  await error(await fetch(base + '/api/v1/explore/projects'), 503, 'CASE_LIBRARY_UNAVAILABLE');
  let reads = 0;
  const unavailable = new CaseLibrary({ version: 'a'.repeat(64), objects: { async stat() { reads++; throw new Error('secret'); } } });
  await Promise.all(Array.from({ length: 15 }, () => assert.rejects(unavailable.catalog(), (e) => e.getResponse?.().error?.code === 'CASE_LIBRARY_UNAVAILABLE')));
  assert.equal(reads, 1);
  await assert.rejects(unavailable.catalog()); assert.equal(reads, 1);
});

test('index SHA, size and private key/metadata validation cannot expose user projects', async (t) => {
  const f = await fixture(t);
  for (const mutate of [
    (i) => { i.items[0].variants[0].archive.key = 'projects/v1/private/project.ob'; },
    (i) => { i.items[0].cover.key = 'cases/v1/covers/' + 'a'.repeat(64) + '.png'; },
    (i) => { i.items[0].variants[0].archive.sizeBytes = 128 * 1024 ** 2 + 1; },
    (i) => { i.items[0].variants[0].archive.contentType = 'text/html'; },
    (i) => { i.items[0].defaultVariantId = 'unknown'; },
    (i) => { i.items[0].sources[0].url = 'file:///secret'; },
    (i) => { i.items[0].variants[0].fileName = '../secret.sb3'; },
    (i) => { i.items[0].categoryIds = ['unknown']; },
    (i) => { i.items[0].variants.push(i.items[0].variants[0]); },
    (i) => { i.items.push(i.items[0]); },
  ]) {
    const changed = structuredClone(f.index); mutate(changed);
    assert.throws(() => parseIndex(changed));
    const bytes = Buffer.from(JSON.stringify(changed)), version = digest(bytes), calls = [];
    const library = new CaseLibrary({ version, objects: {
      async stat(key) { calls.push(key); return { sizeBytes: bytes.length }; },
      async get(key) { calls.push(key); return Readable.from([bytes]); },
    } });
    await assert.rejects(library.catalog(), unavailable);
    assert.ok(calls.every((key) => key === `cases/v1/catalogs/${version}.json`));
  }
  const version = f.version;
  const wrongSha = new CaseLibrary({ version, objects: { async stat() { return { sizeBytes: 2 }; }, async get() { return Readable.from(['{}']); } } });
  await assert.rejects(wrongSha.catalog(), unavailable);
  const oversized = new CaseLibrary({ version, objects: { async stat() { return { sizeBytes: MAX_INDEX_BYTES + 1 }; }, async get() { assert.fail('must not get oversized index'); } } });
  await assert.rejects(oversized.catalog(), unavailable);
});

test('successful index reads coalesce and keep a single immutable metadata snapshot', async (t) => {
  const f = await fixture(t);
  const library = new CaseLibrary({ version: f.version, objects: f.objects });
  const values = await Promise.all(Array.from({ length: 30 }, () => library.catalog()));
  assert.ok(values.every((v) => v.version === f.version));
  assert.equal(f.calls.filter(([op]) => op === 'get').length, 1);
  await library.explore({});
  assert.equal(f.calls.filter(([op]) => op === 'get').length, 1);
});

test('catalog read failures recover after bounded retry and an unavailable default is never replaced by answer', async (t) => {
  const f = await fixture(t);
  const key = `cases/v1/catalogs/${f.version}.json`, original = f.saved.get(key);
  f.saved.delete(key);
  await error(await f.request('/cases'), 503, 'CASE_LIBRARY_UNAVAILABLE');
  assert.equal((await f.request('/health')).status, 200);
  f.saved.set(key, original);
  await new Promise((resolve) => setTimeout(resolve, 1050));
  assert.equal((await f.request('/cases')).status, 200);
  const index = structuredClone(f.index), item = index.items[0];
  item.availability = 'unavailable'; item.unavailableReason = '普通版未验证';
  item.variants[0].availability = 'unavailable'; item.variants[0].archive = null;
  item.variants[0].unavailableReason = '普通版未验证';
  const bytes = Buffer.from(JSON.stringify(index)), version = digest(bytes);
  f.saved.set(`cases/v1/catalogs/${version}.json`, bytes);
  const library = new CaseLibrary({ version, objects: f.objects });
  const catalog = await library.catalog();
  assert.equal(catalog.items[0].defaultVariantId, 'normal');
  assert.equal(catalog.items[0].availability, 'unavailable');
  assert.equal(catalog.items[0].variants[0].archive, null);
  await assert.rejects(library.resource('local', version, 'normal'), (e) => e.getResponse().error.code === 'CASE_UNAVAILABLE');
  assert.equal((await library.resource('local', version, 'answer')).asset.format, 'ob');
});

test('missing/size-mismatched assets return sanitized 503, corrupt streamed bytes cannot finish successfully', async (t) => {
  const f = await fixture(t);
  f.saved.delete(f.cover.key);
  await error(await f.request('/cases/local/cover?v=' + f.version), 503, 'CASE_ASSET_UNAVAILABLE');
  f.saved.set(f.asset.key, Buffer.from('short'));
  await error(await f.project(), 503, 'CASE_ASSET_UNAVAILABLE');
  const corrupted = Buffer.from(f.bytes); corrupted[0] ^= 1; f.saved.set(f.asset.key, corrupted);
  await assert.rejects(async () => { const r = await f.project(); await r.arrayBuffer(); });
});

test('client disconnect destroys the corresponding case source stream', async (t) => {
  const f = await fixture(t);
  let stream;
  const original = f.objects.get;
  f.objects.get = async (key) => {
    if (key !== f.asset.key) return original(key);
    stream = new Readable({ read() {} });
    stream.push(f.bytes.subarray(0, 10)); stream.push(f.bytes.subarray(10, 20));
    return stream;
  };
  const response = await f.project();
  await response.body.cancel();
  for (let i = 0; i < 50 && !stream.destroyed; i++) await new Promise((r) => setTimeout(r, 10));
  assert.equal(stream.destroyed, true);
});

test('midstream storage failure terminates the response instead of appending JSON or completing a truncated archive', async (t) => {
  const f = await fixture(t), original = f.objects.get;
  f.objects.get = async (key) => key !== f.asset.key ? original(key) : Readable.from((async function* () {
    yield f.bytes.subarray(0, 10); yield f.bytes.subarray(10, 20);
    await new Promise((resolve) => setTimeout(resolve, 10));
    throw new Error('private endpoint read failure');
  })());
  const response = await f.project();
  assert.equal(response.status, 200);
  assert.equal(response.headers.get('content-type'), 'application/octet-stream');
  await assert.rejects(response.arrayBuffer());
});

async function manifestFixture(t) {
  const root = await mkdtemp(join(tmpdir(), 'cfzn-case-import-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const bytes = await archive();
  const png = await sharp({ create: { width: 2, height: 2, channels: 3, background: '#ffcc00' } }).png().toBuffer();
  await mkdir(join(root, 'files'));
  await writeFile(join(root, 'files', 'normal.sb3'), bytes);
  await writeFile(join(root, 'files', 'answer.ob'), bytes);
  await writeFile(join(root, 'files', 'cover.png'), png);
  const manifest = { schemaVersion: 1, items: [{ id: 'case-one', title: '同一案例', description: '', categoryIds: ['math'],
    coverFile: 'files/cover.png', defaultVariantId: 'normal', variants: [
      { id: 'normal', label: '普通版', file: 'files/normal.sb3', format: 'sb3' },
      { id: 'answer', label: '答案版', file: 'files/answer.ob', format: 'ob' },
      { id: 'exercise', label: '习题', file: 'files/normal.sb3', format: 'sb3' },
    ], sources: [source('local')] }] };
  const file = join(root, 'manifest.json');
  const save = () => writeFile(file, JSON.stringify(manifest));
  await save();
  return { root, file, save, manifest, bytes, png };
}

test('CLI defaults to offline dry-run, computes deterministic version, preserves every variant and deduplicates assets', async (t) => {
  const f = await manifestFixture(t);
  const prepared = await prepareCaseLibrary(f.file);
  assert.equal(prepared.caseCount, 1); assert.equal(prepared.variantCount, 3); assert.equal(prepared.objects.length, 3);
  assert.equal(prepared.version, digest(prepared.indexBytes));
  assert.equal((await prepareCaseLibrary(f.file)).version, prepared.version);
  const index = JSON.parse(prepared.indexBytes);
  assert.equal(index.items[0].variants[1].fileName, 'answer.ob');
  assert.equal(index.items[0].defaultVariantId, 'normal');
  assert.doesNotMatch(prepared.indexBytes.toString(), /coverFile|"file"|[A-Z]:\\|cfzn-case-import/);
  const result = await run(process.execPath, [join(__dirname, '../scripts/import-case-library.mjs'), f.file], {
    env: { ...process.env, IDE_MINIO_ENDPOINT: 'http://127.0.0.1:1', IDE_MINIO_ACCESS_KEY: 'never-used', IDE_MINIO_SECRET_KEY: 'never-used' },
  });
  const report = JSON.parse(result.stdout);
  assert.equal(report.mode, 'dry-run'); assert.equal(report.version, prepared.version);
  await assert.rejects(run(process.execPath, [join(__dirname, '../scripts/import-case-library.mjs'), f.file, '--typo']));
});

test('import rejects path escapes, invalid archives/assets/images/defaults and unknown categories before publishing', async (t) => {
  for (const mutate of [
    (f) => { f.manifest.items[0].variants[0].file = '../outside.sb3'; },
    (f) => { f.manifest.items[0].variants[0].file = f.file; },
    (f) => { f.manifest.items[0].categoryIds = ['invalid']; },
    (f) => { f.manifest.items[0].defaultVariantId = 'not-found'; },
    (f) => { f.manifest.items[0].variants[1].id = 'normal'; },
    async (f) => { await writeFile(join(f.root, 'files/normal.sb3'), '{"targets":[]}'); },
    async (f) => { await writeFile(join(f.root, 'files/normal.sb3'), await archive([{ costumes: [{ md5ext: 'missing.svg' }] }])); },
    async (f) => { await writeFile(join(f.root, 'files/cover.png'), '<html>not a png</html>'); },
    async (f) => { await writeFile(join(f.root, 'files/cover.png'), f.png.subarray(0, 35)); },
    (f) => { f.manifest.items[0].sources[0].url = 'C:/private'; },
  ]) {
    const f = await manifestFixture(t); await mutate(f); await f.save();
    await assert.rejects(prepareCaseLibrary(f.file));
  }
  const f = await manifestFixture(t);
  const outside = await mkdtemp(join(tmpdir(), 'cfzn-case-outside-'));
  t.after(() => rm(outside, { recursive: true, force: true }));
  await writeFile(join(outside, 'project.sb3'), f.bytes);
  await symlink(outside, join(f.root, 'external'), 'junction');
  f.manifest.items[0].variants[0].file = 'external/project.sb3'; await f.save();
  await assert.rejects(prepareCaseLibrary(f.file), /escapes/);
});

test('cover validation fully decodes PNG/JPEG/WebP, rejects truncated images and preserves input bytes', async () => {
  for (const [format, extension, contentType] of [['png', 'png', 'image/png'], ['jpeg', 'jpg', 'image/jpeg'], ['webp', 'webp', 'image/webp']]) {
    const bytes = await sharp({ create: { width: 3, height: 2, channels: 3, background: '#4288cc' } })[format]().toBuffer();
    const before = digest(bytes);
    assert.deepEqual(await validateCover(bytes), { extension, contentType });
    assert.equal(digest(bytes), before);
    await assert.rejects(validateCover(bytes.subarray(0, Math.floor(bytes.length / 2))));
  }
});

test('publish writes/read-verifies all unique assets before immutable index, repeats only reuse and never deletes', async (t) => {
  const f = await manifestFixture(t), prepared = await prepareCaseLibrary(f.file), m = memory();
  const result = await publishCaseLibrary(prepared, m.objects);
  assert.deepEqual(result, { uploaded: 3, reused: 0, indexUploaded: true });
  const puts = m.calls.filter(([op]) => op === 'put');
  assert.ok(puts.at(-1)[1].startsWith('cases/v1/catalogs/'));
  assert.equal(puts.at(-1)[2], 'application/json');
  assert.equal(puts[0][2], 'image/png');
  assert.deepEqual(m.saved.get(prepared.objects[1].asset.key), f.bytes);
  const before = puts.length;
  assert.deepEqual(await publishCaseLibrary(prepared, m.objects), { uploaded: 0, reused: 3, indexUploaded: false });
  assert.equal(m.calls.filter(([op]) => op === 'put').length, before);
  const library = new CaseLibrary({ version: prepared.version, objects: m.objects });
  assert.equal((await library.catalog()).items[0].variants.length, 3);
});

test('case importer, immutable index and publisher accept exactly 128 MiB and reject one extra byte', async (t) => {
  const f = await manifestFixture(t), limit = 128 * 1024 ** 2;
  const make = async (padding) => {
    const zip = new ZipFile(), options = { compress: false, mtime: new Date(2025, 0, 1) };
    zip.addBuffer(Buffer.from('{"targets":[]}'), 'project.json', options);
    zip.addBuffer(Buffer.alloc(padding), 'padding.bin', options);
    zip.end();
    return buffer(zip.outputStream);
  };
  const overhead = (await make(0)).length;
  const exact = await make(limit - overhead);
  assert.equal(exact.length, limit);
  await writeFile(join(f.root, 'files/normal.sb3'), exact);
  const prepared = await prepareCaseLibrary(f.file);
  const m = memory();
  await publishCaseLibrary(prepared, m.objects);
  const catalog = await new CaseLibrary({ version: prepared.version, objects: m.objects }).catalog();
  assert.equal(catalog.items[0].variants[0].archive.sizeBytes, limit);
  assert.equal(catalog.items[0].variants[0].archive.sha256, digest(exact));
  assert.equal(m.saved.get(`cases/v1/projects/${digest(exact)}.sb3`).length, limit);
  await writeFile(join(f.root, 'files/normal.sb3'), Buffer.concat([exact, Buffer.from([0])]));
  await assert.rejects(prepareCaseLibrary(f.file), /invalid size/);
});

test('failed read-back, corrupt immutable objects and changed local bytes cannot commit a new index', async (t) => {
  const f = await manifestFixture(t), prepared = await prepareCaseLibrary(f.file);
  const m = memory(), originalPut = m.objects.put;
  m.objects.put = async (key, bytes, type) => { await originalPut(key, Buffer.alloc(bytes.length), type); };
  await assert.rejects(publishCaseLibrary(prepared, m.objects), /checksum mismatch/);
  assert.ok(!m.calls.some(([op, key]) => op === 'put' && key.includes('/catalogs/')));
  const corrupt = memory();
  corrupt.saved.set(prepared.objects[0].asset.key, Buffer.from('corrupt'));
  await assert.rejects(publishCaseLibrary(prepared, corrupt.objects), /size mismatch/);
  assert.equal(corrupt.calls.filter(([op]) => op === 'put').length, 0);
  await writeFile(join(f.root, 'files/normal.sb3'), 'changed');
  const changed = memory();
  await assert.rejects(publishCaseLibrary(prepared, changed.objects), /changed after validation/);
  assert.ok(!changed.calls.some(([op, key]) => op === 'put' && key.includes('/catalogs/')));
});

test('MinIO signed fixture round-trips case MIME/stat/bytes and refuses every non-case object key', async (t) => {
  const store = new Map();
  const server = createServer(async (request, response) => {
    try {
      assert.match(request.headers.authorization, /^AWS4-HMAC-SHA256 Credential=fixture-access\//);
      const url = new URL(request.url, 'http://127.0.0.1');
      if (url.searchParams.has('location')) return response.end('<LocationConstraint xmlns="http://s3.amazonaws.com/doc/2006-03-01/">us-east-1</LocationConstraint>');
      const key = url.pathname;
      if (request.method === 'PUT') {
        store.set(key, { bytes: await buffer(request), type: request.headers['content-type'] });
        return response.setHeader('ETag', '"fixture"').end();
      }
      const entry = store.get(key);
      if (!entry) return response.writeHead(404, { 'content-type': 'application/xml' }).end('<Error><Code>NoSuchKey</Code><Message>missing</Message></Error>');
      response.setHeader('Content-Length', entry.bytes.length);
      response.setHeader('Content-Type', entry.type);
      response.setHeader('Last-Modified', new Date().toUTCString());
      response.setHeader('ETag', '"fixture"');
      response.end(request.method === 'HEAD' ? undefined : entry.bytes);
    } catch (e) { response.writeHead(500).end(e.message); }
  });
  server.listen(0, '127.0.0.1'); await once(server, 'listening');
  t.after(() => { server.closeAllConnections(); server.close(); });
  const objects = new MinioCaseObjects({ minioEndpoint: 'http://127.0.0.1:' + server.address().port,
    minioBucket: 'private-fixture', minioAccessKey: 'fixture-access', minioSecretKey: 'fixture-secret' });
  for (const [suffix, contentType] of [['covers', 'image/png'], ['projects', 'application/octet-stream'], ['catalogs', 'application/json']]) {
    const bytes = Buffer.from('fixture-' + suffix), ext = suffix === 'covers' ? 'png' : suffix === 'projects' ? 'sb3' : 'json';
    const key = `cases/v1/${suffix}/${digest(bytes)}.${ext}`;
    await objects.put(key, bytes, contentType);
    assert.deepEqual(await objects.stat(key), { sizeBytes: bytes.length, contentType });
    assert.deepEqual(await buffer(await objects.get(key)), bytes);
  }
  for (const key of ['projects/v1/private/file.ob', 'cases/v1/../private', 'cases/v1/projects/wrong.sb3']) {
    await assert.rejects(objects.get(key), /Invalid case object key/);
    await assert.rejects(objects.put(key, Buffer.from('x'), 'text/plain'), /Invalid case object key/);
  }
  const f = await manifestFixture(t);
  const cli = await run(process.execPath, [join(__dirname, '../scripts/import-case-library.mjs'), f.file, '--publish'], {
    env: { ...process.env, IDE_MINIO_ENDPOINT: 'http://127.0.0.1:' + server.address().port,
      IDE_MINIO_BUCKET: 'private-fixture', IDE_MINIO_ACCESS_KEY: 'fixture-access', IDE_MINIO_SECRET_KEY: 'fixture-secret' },
  });
  const report = JSON.parse(cli.stdout);
  assert.equal(report.mode, 'publish'); assert.equal(report.uploaded, 3); assert.equal(report.indexUploaded, true);
  assert.ok([...store.keys()].at(-1).endsWith(`/catalogs/${report.version}.json`));
  assert.doesNotMatch(cli.stdout + cli.stderr, /fixture-secret|fixture-access/);
});

test('bounded reader/deadline destroy over-limit, stalled and late object streams', async () => {
  const huge = Readable.from([Buffer.alloc(11)]);
  await assert.rejects(readLimited(huge, 10), /size limit/); assert.equal(huge.destroyed, true);
  const stalled = new Readable({ read() {} });
  await assert.rejects(readLimited(stalled, 10, 20), /timed out/); assert.equal(stalled.destroyed, true);
  const late = new Readable({ read() {} });
  await assert.rejects(deadline(new Promise((resolve) => setTimeout(() => resolve(late), 30)), 10));
  await new Promise((resolve) => setTimeout(resolve, 40)); assert.equal(late.destroyed, true);
});
