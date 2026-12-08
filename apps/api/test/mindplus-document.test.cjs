// Source-only C1 checks: no dist writes, service, network or native serial binding.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { mkdtemp, rm } = require('node:fs/promises');
const { createHash } = require('node:crypto');
const { join, resolve, sep } = require('node:path');
const { tmpdir } = require('node:os');
const { Readable } = require('node:stream');
const { buffer } = require('node:stream/consumers');
const { test } = require('node:test');
const ts = require('typescript');
const { ZipFile } = require('yazl');
require.extensions['.ts'] = (module, filename) => module._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS, esModuleInterop: true, experimentalDecorators: true },
}).outputText, filename);
const { Logger } = require('@nestjs/common');
Logger.overrideLogger(false);
const { validateProjectArchive, assertProjectDocumentUpgrade } = require('../src/projects/project-archive.validator.ts');
const { documentJson } = require('../src/projects/mindplus-document.validator.ts');
const { LocalProjectStore } = require('../src/projects/local-project.store.ts');
const { MinioProjects } = require('../src/ide/projects.ts');
const { openIdeState } = require('../src/ide/state.ts');
const ENTRY = 'cfzn/mindplus/document.json';
const sha = value => createHash('sha256').update(value).digest('hex');
const encoded = value => Buffer.from(JSON.stringify(value));
const code = expected => error => error.getResponse?.().error.code === expected;
const mode = kind => ({ kind, sourceMode: null, sourceLanguage: null, editorKind: 'blocks' });
const migration = canonical => ({ state: canonical ? 'canonical' : 'raw-only', adapterId: canonical ? 'older-safe-adapter' : null,
  adapterVersion: canonical ? '0.5.0' : null, definitionSetSha256: canonical ? 'a'.repeat(64) : null, steps: canonical ? ['import.v1'] : [], inverse: 'unavailable' });

async function zip(files) {
  const result = new ZipFile();
  for (const [path, data] of files) result.addBuffer(data, path, { mtime: new Date(2025, 0, 1) });
  result.end(); return buffer(result.outputStream);
}

function fixture(options = {}) {
  const payloads = new Map(), records = new Map();
  const add = (data, role, alias) => {
    const bytes = Buffer.isBuffer(data) ? data : encoded(data), digest = sha(bytes), id = 'sha256:' + digest;
    let record = records.get(id);
    if (!record) { record = { id, sha256: digest, sizeBytes: bytes.length, storagePath: 'cfzn/mindplus/files/' + digest, aliases: [], roles: [] }; records.set(id, record); }
    if (!record.roles.includes(role)) record.roles.push(role);
    payloads.set(record.storagePath, bytes);
    if (alias && !record.aliases.includes(alias)) { record.aliases.push(alias); payloads.set(alias, bytes); }
    return id;
  };
  const raw = options.raw || { page0: { targets: [] }, page1: { targets: [] }, page2: { targets: [], pyList: 'opaque.zip', assets: { tree: ['main.py'] } }, pageIndex: 0 };
  const sourceId = add(raw, 'source-project');
  const projectId = add(options.project || { targets: [], programMode: 'realtime', marker: options.marker || 'initial' }, 'canonical-project', 'project.json');
  const editorId = add(options.editor || { version: 1, codeMode: 'generated' }, 'editor-metadata', 'cfzn/editor.json');
  const resourceId = add(Buffer.from('uninterpreted source bytes'), 'opaque');
  const source = { family: 'mindplus1', format: 'mp', container: 'legacy-paged', fileName: '原工程.mp', applicationVersion: null,
    versionTimestamp: null, archiveSha256: 'b'.repeat(64), archiveSizeBytes: 100, projectFileId: sourceId, configFileId: null,
    originalActivePageId: 'page0', entries: [{ path: 'project.json', fileId: sourceId }, { path: '资料/opaque.zip', fileId: resourceId }], directories: ['资料/'] };
  const pages = ['page0', 'page1', 'page2'].map((id, index) => ({ id, mode: mode(index === 0 ? 'realtime' : index === 1 ? 'cpp' : 'python'),
    raw: { projectFileId: sourceId, jsonPointer: '/' + id }, canonical: index === 0 ? { kind: 'openblock-v1', projectFileId: projectId, editorFileId: editorId, bindings: [], packageIds: [] } : null,
    variableTypes: index === 0 ? [] : null, packageIds: [], editRevision: 0, migration: migration(index === 0) }));
  const document = { schemaVersion: 1, engineId: 'mindplus-document', activePageId: 'page0', source, pages, files: [...records.values()], packages: [] };
  return { document, payloads, add, async pack(change) { if (change) change(document, payloads); return zip(new Map([...payloads, [ENTRY, encoded(document)]])); } };
}
async function ordinary(marker = 0) { return zip(new Map([['project.json', encoded({ targets: [], marker })]])); }

test('C1 complete three-page archive preserves opaque Python payload and accepts older adapter identity', async () => {
  const f = fixture(); assert.ok((await validateProjectArchive(await f.pack())).sourceFingerprint);
});

test('C1 mpcode config/root pointers and source mode are checked', async () => {
  const raw = { targets: [], assets: [], extensions: [] }, f = fixture({ raw });
  const config = f.add({ appInfo: { id: 'upload', version: '2.0.7' } }, 'source-config');
  Object.assign(f.document.source, { family: 'mindplus2', format: 'mpcode', container: 'mpcode-single', fileName: '测试.mpcode', configFileId: config, originalActivePageId: 'project' });
  f.document.files = [...new Map([...f.document.files.map(r => [r.id, r]), [config, { id: config, sha256: config.slice(7), sizeBytes: f.payloads.get('cfzn/mindplus/files/' + config.slice(7)).length, storagePath: 'cfzn/mindplus/files/' + config.slice(7), aliases: [], roles: ['source-config'] }]]).values()];
  f.document.source.entries.push({ path: 'config.json', fileId: config });
  f.document.activePageId = 'project'; f.document.pages = [f.document.pages[0]];
  Object.assign(f.document.pages[0], { id: 'project', raw: { projectFileId: f.document.source.projectFileId, jsonPointer: '' }, mode: { ...mode('realtime'), sourceMode: 'upload' } });
  await validateProjectArchive(await f.pack());
  f.document.pages[0].mode.sourceMode = 'python';
  await assert.rejects(validateProjectArchive(await f.pack()), code('INVALID_MINDPLUS_DOCUMENT'));
});

test('C1 validates root projection, digests, complete table, raw page pointers and raw-only state', async t => {
  for (const [name, mutate] of [
    ['root projection', (d, files) => files.set('project.json', encoded({ targets: [], programMode: 'realtime', wrong: true }))],
    ['digest', d => d.files[0].sha256 = 'f'.repeat(64)],
    ['unregistered payload', (d, files) => files.set('orphan.bin', Buffer.from('x'))],
    ['missing payload', (d, files) => files.delete(d.files[0].storagePath)],
    ['raw pointer', d => d.pages[1].raw.jsonPointer = '/page0'],
    ['raw page lost', d => d.pages.pop()],
    ['raw-only adapter', d => d.pages[1].migration.adapterId = 'hidden'],
    ['raw-only revision', d => d.pages[1].editRevision = 1],
    ['unknown field', d => d.unsafe = true],
    ['unsafe logical path', d => d.source.entries[1].path = '../secret'],
    ['NFC collision', d => d.source.entries.push({ path: '资\u6599/opaque.zip', fileId: d.source.entries[1].fileId })],
    ['file used as directory', d => d.source.entries.push({ path: 'project.json/child', fileId: d.source.projectFileId })],
  ]) await t.test(name, async () => { const f = fixture(); await assert.rejects(validateProjectArchive(await f.pack(mutate)), code('INVALID_MINDPLUS_DOCUMENT')); });
});

test('C1 known raw media must bind while opaque raw resource structures are preserved', async () => {
  const raw = { page0: { targets: [] }, page1: { targets: [] }, page2: { targets: [], assets: [{ md5ext: 'missing.png' }] }, pageIndex: 0 };
  await assert.rejects(validateProjectArchive(await fixture({ raw }).pack()), code('INVALID_MINDPLUS_DOCUMENT'));
});

test('C1 version, editor rules, JSON duplicate keys and byte limits fail explicitly', async () => {
  await assert.rejects(validateProjectArchive(await fixture().pack(d => d.schemaVersion = 2)), code('DOCUMENT_VERSION_UNSUPPORTED'));
  for (const editor of [{ version: 1, codeMode: 'manual' }, { version: 2, codeMode: 'generated' }])
    await assert.rejects(validateProjectArchive(await fixture({ editor }).pack()), code('INVALID_MINDPLUS_DOCUMENT'));
  await validateProjectArchive(await fixture({ editor: { version: 1, codeMode: 'generated', manualSource: 'retained', future: true } }).pack());
  await assert.rejects(validateProjectArchive(await fixture({ editor: { version: 1, codeMode: 'manual', manualSource: '汉'.repeat(350000) } }).pack()), code('PAYLOAD_TOO_LARGE'));
  assert.throws(() => documentJson(Buffer.from('{"a":1,"\\u0061":2}'), 'test'), code('INVALID_MINDPLUS_DOCUMENT'));
  assert.throws(() => documentJson(Buffer.from([0xff]), 'test'), code('INVALID_MINDPLUS_DOCUMENT'));
  assert.ok(documentJson(Buffer.from('['.repeat(1000) + '0' + ']'.repeat(1000)), 'test'));
  const archive = await ordinary(); await assert.rejects(validateProjectArchive(archive, archive.length - 1), code('PAYLOAD_TOO_LARGE'));
});

test('C1 10001 distinct logical paths may share one payload in source and canonical bindings', async () => {
  const f = fixture(), entries = Array.from({ length: 10001 }, (_, i) => ({ path: `共享资源/文件${i}.dat`, fileId: f.document.source.entries[1].fileId }));
  f.document.source.entries.push(...entries);
  const page = f.document.pages[1]; page.canonical = { ...f.document.pages[0].canonical, bindings: entries }; page.mode = mode('realtime'); page.variableTypes = []; page.migration = migration(true);
  await validateProjectArchive(await f.pack());
});

test('C1 raw/canonical variable anchors cover actual variables and preserve UTF-8 IDs above 256 bytes', async () => {
  const id = '变量'.repeat(100), raw = { page0: { targets: [{ variables: { [id]: ['数量', 1] } }] }, page1: { targets: [] }, page2: {}, pageIndex: 0 };
  const f = fixture({ raw, project: { programMode: 'realtime', targets: [{ variables: { [id]: ['数量', 2] } }] } });
  f.document.pages[0].variableTypes = [{ source: { targetIndex: 0, variableId: id, table: 'variables', declaredType: null, valueKind: 'number' }, canonical: { targetIndex: 0, variableId: id, kind: 'scalar', typeId: null } }];
  await validateProjectArchive(await f.pack());
  f.document.pages[0].variableTypes[0].source.valueKind = 'string';
  await assert.rejects(validateProjectArchive(await f.pack()), code('INVALID_MINDPLUS_DOCUMENT'));
});

test('C1 embedded package tuple digest and raw dependencies are validated', async () => {
  const raw = { page0: { targets: [], thirdExtensions: ['unknown-thirdex'] }, page1: {}, page2: {}, pageIndex: 0 }, f = fixture({ raw });
  const binding = { path: 'src/中文.cpp', fileId: f.document.source.entries[1].fileId }, record = f.document.files.find(r => r.id === binding.fileId);
  f.document.packages = [{ id: 'p', kind: 'legacy-thirdex', origin: 'embedded', sourceId: 'unknown-thirdex', version: null, language: null, files: [binding], contentSha256: sha(JSON.stringify([[binding.path, record.sha256, record.sizeBytes]])) }];
  f.document.pages[0].packageIds = ['p'];
  await validateProjectArchive(await f.pack()); f.document.packages[0].contentSha256 = '0'.repeat(64);
  await assert.rejects(validateProjectArchive(await f.pack()), code('INVALID_MINDPLUS_DOCUMENT'));
});

test('C1 source immutable guard allows canonical edit and ordinary OB, rejects downgrade/source change', async () => {
  const old = await fixture().pack(), edited = await fixture({ marker: 'edited' }).pack();
  await assertProjectDocumentUpgrade(old, edited);
  await assertProjectDocumentUpgrade(await ordinary(), await ordinary(2));
  await assert.rejects(assertProjectDocumentUpgrade(old, await ordinary()), code('DOCUMENT_DOWNGRADE_BLOCKED'));
  await assert.rejects(assertProjectDocumentUpgrade(old, await fixture().pack(d => d.source.fileName = 'another.mp')), code('DOCUMENT_DOWNGRADE_BLOCKED'));
});

async function temporary(t, beforeCleanup = () => {}) {
  const parent = resolve(tmpdir()), dir = await mkdtemp(join(parent, 'cfzn-c1-test-'));
  t.after(async () => { await beforeCleanup(); const path = resolve(dir); assert.ok(path.startsWith(parent + sep) && path !== parent); await rm(path, { recursive: true, force: true }); });
  return dir;
}

test('C1 anonymous store locks revision before guard; rejected saves retain original bytes', async t => {
  const store = new LocalProjectStore(await temporary(t)); await store.initialize();
  const old = await fixture().pack(), plain = await ordinary(), edited = await fixture({ marker: 'edited' }).pack();
  const p = await store.create('multi', old);
  await assert.rejects(store.replaceContent(p.id, 0, plain), code('REVISION_CONFLICT'));
  await assert.rejects(store.replaceContent(p.id, 1, plain), code('DOCUMENT_DOWNGRADE_BLOCKED'));
  assert.deepEqual((await store.readContent(p.id)).archive, old);
  const results = await Promise.allSettled([store.replaceContent(p.id, 1, edited), store.replaceContent(p.id, 1, plain)]);
  assert.equal(results.filter(r => r.status === 'fulfilled').length, 1); assert.equal(results[1].reason.getStatus(), 412);
  assert.deepEqual((await store.readContent(p.id)).archive, edited);
  const ordinaryProject = await store.create('ordinary', plain); await store.replaceContent(ordinaryProject.id, 1, await ordinary(2));
});

test('C1 account store enforces owner/revision before old-content reads and blocks downgrade before put', async t => {
  let db; const directory = await temporary(t, () => db?.close()); db = await openIdeState(directory);
  const values = new Map(); let reads = 0, puts = 0;
  const objects = { probe: async () => {}, get: async key => { reads++; return Readable.from([values.get(key)]); }, put: async (key, value) => { puts++; values.set(key, Buffer.from(value)); }, remove: async key => { values.delete(key); } };
  const store = new MinioProjects(db, { maxBytes: 128 * 1024 ** 2, quotaBytes: 1024 ** 3, maxCount: 200 }, objects);
  const old = await fixture().pack(), plain = await ordinary(), edited = await fixture({ marker: 'edited' }).pack();
  const p = await store.create('owner', 'multi', old);
  await assert.rejects(store.replace('stranger', p.id, 1, plain), code('NOT_FOUND'));
  await assert.rejects(store.replace('owner', p.id, 0, plain), code('REVISION_MISMATCH'));
  assert.equal(reads, 0);
  await assert.rejects(store.replace('owner', p.id, 1, plain), code('DOCUMENT_DOWNGRADE_BLOCKED'));
  assert.equal(puts, 1); assert.equal(values.size, 1); assert.equal(store.read('owner', p.id).revision, 1); assert.deepEqual([...values.values()][0], old);
  const results = await Promise.allSettled([store.replace('owner', p.id, 1, edited), store.replace('owner', p.id, 1, plain)]);
  assert.equal(results[0].status, 'fulfilled'); assert.equal(results[1].reason.getStatus(), 412);
  assert.equal(puts, 2); assert.equal(values.size, 1); assert.deepEqual([...values.values()][0], edited);
  const ordinaryProject = await store.create('owner', 'ordinary', plain); await store.replace('owner', ordinaryProject.id, 1, await ordinary(2));
});
