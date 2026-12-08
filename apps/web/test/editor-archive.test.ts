import test from 'node:test';
import assert from 'node:assert/strict';
import { unzipSync, zipSync, strToU8 } from 'fflate';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import ts from 'typescript';
import { addEditorMetadata, readEditorMetadata, defaultEditorMetadata, assertProjectArchive, readProjectModuleReferences, newProjectArchive } from '../src/editor-archive.ts';
import { assertProjectSize, projectMaxBytes, projectMaxMiB, projectExpandedMaxBytes, projectJsonMaxBytes } from '../src/ide-config.ts';
import { createCasesApi } from '../src/cases-api.ts';
import type { CaseItem } from '../src/cases-api.ts';
import { MindplusDocumentSession } from '../src/mindplus-document/session.ts';

const archive = () => new Blob([zipSync({ 'project.json': strToU8('{"targets":[]}'), 'asset.svg': strToU8('<svg>fixture</svg>'), 'sound.wav': Uint8Array.of(0, 1, 255) }).buffer as ArrayBuffer]);

const blankProject = () => ({ programMode: 'realtime', device: { deviceId: null, type: null, pnpIdList: [] },
  deviceExtensions: [], targets: [{ isStage: true, blocks: {} }, { isStage: false, blocks: {} }] });
const newTemplate = () => zipSync({ 'project.json': strToU8(JSON.stringify(blankProject())),
  'cfzn/editor.json': strToU8(JSON.stringify(defaultEditorMetadata())), 'asset.svg': strToU8('<svg>default asset</svg>') }).buffer as ArrayBuffer;
const readProject = (bytes: ArrayBuffer) => JSON.parse(new TextDecoder().decode(unzipSync(new Uint8Array(bytes))['project.json']));

test('new upload templates contain one native Arduino start hat and preserve default resources and selection semantics', () => {
  const original = newTemplate(), before = new Uint8Array(original).slice();
  assert.equal(newProjectArchive(original, false), original);
  const candidate = newProjectArchive(original, true), project = readProject(candidate);
  assert.equal(project.programMode, 'upload');
  assert.deepEqual(project.device, blankProject().device); assert.deepEqual(project.deviceExtensions, []);
  assert.deepEqual(project.targets[0].blocks, {});
  const hats = Object.values(project.targets[1].blocks) as any[];
  assert.deepEqual(hats, [{ opcode: 'event_whenarduinobegin', next: null, parent: null, inputs: {}, fields: {}, shadow: false, topLevel: true, x: 64, y: 64 }]);
  assert.equal(Object.keys(readProject(newProjectArchive(candidate, true)).targets[1].blocks).length, 1);
  const files = unzipSync(new Uint8Array(original)), copied = unzipSync(new Uint8Array(candidate));
  for (const key of Object.keys(files).filter(key => key !== 'project.json')) assert.deepEqual(copied[key], files[key], key);
  assert.deepEqual(new Uint8Array(original), before);
});

// Execute the actual adapter entry points with isolated VM/store boundaries. No GUI/VM factory is rewritten.
function newProjectEntries() {
  const source = readFileSync(new URL('../src/openblock.ts', import.meta.url), 'utf8');
  const ast = ts.createSourceFile('openblock.ts', source, ts.ScriptTarget.Latest, true);
  const names = new Set(['handle', 'watchStore', 'projectLoaded']);
  const functions = ast.statements.filter(node => ts.isFunctionDeclaration(node) && names.has(node.name?.text ?? '')).map(node => node.getText(ast)).join('\n');
  const start = source.indexOf('  const rawLoad = vm.loadProject.bind(vm);');
  const end = source.indexOf('  // The build service expects', start);
  assert.ok(start >= 0 && end > start);
  const code = ts.transpileModule(`${source.slice(start, end)}\n${functions}`, { compilerOptions: { target: ts.ScriptTarget.ES2022 } }).outputText;
  const env: any = { loading: false, ready: true, nativeNew: false, nativeNewContext: undefined, defaultArchive: newTemplate(),
    documentId: 4, editVersion: 9, savedVersion: 8, updatingPersistedTitle: false, lastTitle: '原稿', lastRunning: false, lastToolbarHidden: false,
    completeDocument: null, cppLoading:false, preparedArchives: new WeakMap(), targetIds: () => [],
    projectAction: 'scratch-gui/project-state/', modalAction: 'scratch-gui/modals/', ArrayBuffer, Uint8Array,
    readEditorMetadata, defaultEditorMetadata, newProjectArchive, defaultTitle: () => '新项目',
    nextFrame: async () => {}, notifyChanged() {}, bootMessage: {}, toolbox: { reset() {} },
    projectTools: { refresh() {}, state: { drawer: null } }, paletteSearch: { syncContext() {} }, completion: { sync() {} },
    extensions: { preservingNewProject: false, withNewProjectDevice: async (run: () => Promise<unknown>) => { env.newScopes++; return run(); },
      preserveRecovery() { throw new Error('unexpected recovery failure'); } }, newScopes: 0,
    hardwareUi: { hardware: { changed() {} } }, events: [], loads: [], restored: [],
  };
  env.prepareArchive = async (bytes: ArrayBuffer) => {
    const session = await MindplusDocumentSession.parse(bytes), prepared = { session, projection: session ? await session.projection() : bytes };
    readEditorMetadata(prepared.projection); env.preparedArchives.set(bytes, prepared); return prepared;
  };
  const gui = { projectTitle: '原稿', projectChanged: true, projectState: { loadingState: 'SHOWING_WITHOUT_ID' }, vmStatus: { running: false }, code: { codeEditorValue: '// old manual source' } };
  let current = newTemplate();
  env.store = { getState: () => ({ scratchGui: gui }), dispatch: (action: any) => { if (action.type === 'scratch-gui/code/UPDATE_CODE') gui.code.codeEditorValue = action.value; } };
  env.setGuiTitle = (title: string) => { gui.projectTitle = title; };
  env.setGuiDirty = (dirty: boolean) => { gui.projectChanged = dirty; };
  env.send = (type: string) => env.events.push(type);
  env.snapshot = () => ({ documentId: env.documentId, editVersion: env.editVersion, dirty: env.editVersion !== env.savedVersion });
  env.vm = { saveProjectSb3: async () => new Blob([current]), loadProject: async (bytes: ArrayBuffer) => {
    current = bytes; env.loads.push(bytes);
    if (env.failNextLoad) { env.failNextLoad = false; throw new Error('simulated native read failure'); }
    if (env.duringLoad) await env.duringLoad();
  } };
  env.modes = { editorMode: 'upload', nativeUpdated() {}, publish() {}, restore: async (metadata: unknown) => { env.restored.push(metadata); } };
  env.loadProject = async (bytes: ArrayBuffer, ...args: unknown[]) => { env.selectedBytes = bytes; env.selectedArgs = args; return bytes; };
  const entries = new Function('env', `with (env) { ${code}; return {handle, watchStore, projectLoaded}; }`)(env);
  return { env, gui, entries, current: () => current };
}

test('new-project entry points capture upload before the default load, commit once and leave ordinary loads untouched', async () => {
  const { env, gui, entries, current } = newProjectEntries();
  await entries.handle('NEW_PROJECT'); assert.equal(readProject(env.selectedBytes).programMode, 'upload');
  assert.deepEqual(env.selectedArgs, ['新项目', false, true], 'only the NEW_PROJECT caller enables the new-document scope');
  env.modes.editorMode = 'programming';
  await entries.handle('NEW_PROJECT'); assert.equal(env.selectedBytes, env.defaultArchive);
  const existing = newTemplate();
  await entries.handle('LOAD_PROJECT', { bytes: existing, title: '案例' }); assert.equal(env.selectedBytes, existing);
  env.modes.editorMode = 'upload'; gui.projectState.loadingState = 'FETCHING_NEW_DEFAULT';
  entries.watchStore(); assert.equal(env.nativeNewContext.upload, true);
  env.modes.editorMode = 'programming'; // Native deserialization may reset the current mode.
  await env.vm.loadProject(existing);
  assert.equal(readProject(current()).programMode, 'upload'); assert.equal(env.nativeNewContext, undefined);
  assert.equal(gui.code.codeEditorValue, '', 'new-document initialization clears the previous manual source before generation');
  assert.equal(env.newScopes, 1);
  await entries.projectLoaded(); await entries.projectLoaded();
  assert.equal(env.documentId, 5); assert.equal(env.editVersion, 10); assert.equal(env.savedVersion, 10);
  assert.deepEqual(env.events, ['REPLACED']); assert.equal(gui.projectChanged, false);
  await env.vm.loadProject(existing); assert.equal(current(), existing); assert.deepEqual(readProject(current()).targets[1].blocks, {});
  assert.equal(env.newScopes, 1, 'ordinary loading never enables the scope');
  // Programming-mode native creation keeps the incoming native template unchanged.
  gui.projectState.loadingState = 'FETCHING_NEW_DEFAULT'; entries.watchStore();
  await env.vm.loadProject(existing); assert.equal(current(), existing);
  await entries.projectLoaded(); assert.equal(env.documentId, 6);
});

test('new-project device scope preserves the instance, clears old extensions and always restores the original clear method', async () => {
  const text = readFileSync(new URL('../src/extensions/adapter.ts', import.meta.url), 'utf8');
  const ast = ts.createSourceFile('adapter.ts', text, ts.ScriptTarget.Latest, true);
  let method = '';
  const visit = (node: ts.Node) => { if (ts.isFunctionDeclaration(node) && node.name?.text === 'withNewProjectDevice') method = node.getText(ast); ts.forEachChild(node, visit); };
  visit(ast); assert.ok(method);
  const device = { deviceId: 'arduinoEsp32', type: 'arduino' };
  let current: typeof device | null = device, closes = 0, monitorClears = 0;
  let stage = ['music'], modules = ['activateBuzzer'];
  const clear = () => { if (current) closes++; current = null; stage = []; modules = []; };
  const env: any = { newProjectDevice: undefined, newProjectDepth: 0, currentDevice: () => current?.deviceId ?? null,
    runtime: { getDevice: () => current, clearMonitor: () => monitorClears++ },
    manager: { clearDevice: clear, clearExtensions: () => { stage = []; }, clearDeviceExtension: () => { modules = []; } } };
  const compiled = ts.transpileModule(method, { compilerOptions: { target: ts.ScriptTarget.ES2022 } }).outputText;
  const within = new Function('env', `with(env) { ${compiled}; return withNewProjectDevice; }`)(env);
  await assert.rejects(within(async () => {
    env.manager.clearDevice(); assert.equal(current, device); assert.equal(closes, 0);
    assert.deepEqual(stage, []); assert.deepEqual(modules, []); assert.equal(monitorClears, 1);
    const scopedClear = env.manager.clearDevice;
    await within(async () => { assert.equal(env.manager.clearDevice, scopedClear); });
    throw new Error('simulated new load failure');
  }), /simulated new load failure/);
  assert.equal(env.newProjectDevice, undefined); assert.equal(env.manager.clearDevice, clear);
  assert.equal(env.newProjectDepth, 0);
  env.manager.clearDevice(); assert.equal(current, null); assert.equal(closes, 1, 'ordinary loading keeps its previous clearing semantics');
  await within(async () => { assert.equal(env.newProjectDevice, undefined); assert.equal(env.newProjectDepth, 1); assert.equal(current, null); });
  assert.equal(env.newProjectDepth, 0);
});

test('native new-project failure restores the original archive, manual draft and dirty document without a replacement callback', async () => {
  const { env, gui, entries, current } = newProjectEntries();
  const original = await (await addEditorMetadata(Promise.resolve(new Blob([newTemplate()])), { version: 1, codeMode: 'manual', manualSource: '// 原稿\n' })).arrayBuffer();
  await env.vm.loadProject(original);
  gui.projectState.loadingState = 'FETCHING_NEW_DEFAULT'; entries.watchStore();
  env.failNextLoad = true;
  env.duringLoad = () => entries.projectLoaded(); // A rollback load callback must not become a new document.
  await assert.rejects(env.vm.loadProject(newTemplate()), /simulated native read failure/);
  assert.deepEqual(new Uint8Array(current()), new Uint8Array(original));
  assert.deepEqual(env.restored.at(-1), { version: 1, codeMode: 'manual', manualSource: '// 原稿\n' });
  assert.equal(env.documentId, 4); assert.equal(env.editVersion, 9); assert.equal(env.savedVersion, 8);
  assert.equal(gui.projectChanged, true); assert.equal(gui.projectTitle, '原稿');
  assert.equal(env.nativeNew, false); assert.equal(env.loading, false); assert.deepEqual(env.events, []);
});
test('editor draft round trip preserves native entries and JSON escaping at the exact source limit', async () => {
  const source = '\u0000\n"\\'.repeat(262144); // 1 MiB source, considerably larger when JSON encoded.
  assert.equal(new TextEncoder().encode(source).length, 1024 * 1024);
  const original = archive(); const saved = await addEditorMetadata(Promise.resolve(original), { version: 1, codeMode: 'manual', manualSource: source });
  const bytes = await saved.arrayBuffer();
  assert.equal(readEditorMetadata(bytes).manualSource, source);
  const before = unzipSync(new Uint8Array(await original.arrayBuffer())), after = unzipSync(new Uint8Array(bytes));
  for (const name of Object.keys(before)) assert.deepEqual(after[name], before[name]);
  assert.throws(() => readEditorMetadata(zipSync({ 'cfzn/editor.json': strToU8('{"version":2,"codeMode":"manual"}') }).buffer as ArrayBuffer), /无效|不受支持/);
});
test('historical archive clears inherited draft; invalid metadata is rejected before loading', async () => {
  assert.deepEqual(readEditorMetadata(await archive().arrayBuffer()), { version: 1, codeMode: 'generated' });
  for (const entry of ['{', '{"version":1,"codeMode":"manual"}', '{"version":1,"codeMode":"unknown"}']) {
    assert.throws(() => readEditorMetadata(zipSync({ 'cfzn/editor.json': strToU8(entry) }).buffer as ArrayBuffer), /草稿/);
  }
  await assert.rejects(addEditorMetadata(Promise.resolve(archive()), { version: 1, codeMode: 'manual', manualSource: 'a'.repeat(1024 * 1024 + 1) }), /无效|版本/);
});

test('single-project and ZIP expansion boundaries are 128/256 MiB while project.json remains 5 MiB', () => {
  assert.equal(projectMaxMiB, 128); assert.equal(projectMaxBytes, 134217728);
  assert.doesNotThrow(() => assertProjectSize(projectMaxBytes)); assert.throws(() => assertProjectSize(projectMaxBytes + 1), /128 MiB/);
  const project = strToU8('{"targets":[]}');
  const declareSize = (name: string, size: number) => {
    const bytes = zipSync({ 'project.json': project, 'asset.bin': Uint8Array.of(0) }, { level: 0 });
    const view = new DataView(bytes.buffer);
    for (let offset = 0; offset + 46 <= bytes.length; offset++) {
      if (view.getUint32(offset, true) !== 0x02014b50) continue;
      const length = view.getUint16(offset + 28, true);
      if (new TextDecoder().decode(bytes.subarray(offset + 46, offset + 46 + length)) === name) view.setUint32(offset + 24, size, true);
    }
    return bytes.buffer as ArrayBuffer;
  };
  assert.doesNotThrow(() => assertProjectArchive(declareSize('asset.bin', projectExpandedMaxBytes - project.length)));
  assert.throws(() => assertProjectArchive(declareSize('asset.bin', projectExpandedMaxBytes - project.length + 1)), /256 MiB/);
  assert.throws(() => readProjectModuleReferences(declareSize('project.json', projectJsonMaxBytes + 1)), /5 MiB/);
});

test('an 82 MiB case passes real size/SHA download, metadata loading and export without a leftover 64 MiB gate', async () => {
  const asset = new Uint8Array(82 * 1024 * 1024); asset[0] = 42; asset[asset.length - 1] = 255;
  const original = zipSync({ 'project.json': strToU8('{"targets":[]}'), 'asset.bin': asset }, { level: 0 });
  const version = 'a'.repeat(64), hash = createHash('sha256').update(original).digest('hex');
  const item: CaseItem = { id: 'large-case', title: 'Large case', description: '', categoryIds: [], coverUrl: null, availability: 'ready', defaultVariantId: 'normal', sources: [],
    variants: [{ id: 'normal', label: '普通版', fileName: 'large.sb3', availability: 'ready', archive: { format: 'sb3', contentType: 'application/octet-stream',
      url: `/api/v1/cases/large-case/variants/normal/project?v=${version}`, sizeBytes: original.length, sha256: hash } }] };
  let gets = 0;
  const api = createCasesApi(async (_url, init) => { assert.equal(init?.method, 'GET'); gets++; return new Response(original as Uint8Array<ArrayBuffer>); });
  const downloaded = await api.archive(item, item.variants[0], version, projectMaxBytes);
  assert.ok(downloaded.byteLength > 64 * 1024 * 1024); assert.equal(gets, 1);
  assert.deepEqual(readEditorMetadata(downloaded), { version: 1, codeMode: 'generated' });
  assert.equal(readProjectModuleReferences(downloaded), undefined);
  const saved = await addEditorMetadata(Promise.resolve(new Blob([downloaded])), { version: 1, codeMode: 'generated' });
  const exported = await saved.arrayBuffer(); assertProjectArchive(exported);
  const restored = unzipSync(new Uint8Array(exported), { filter: file => file.name === 'asset.bin' })['asset.bin'];
  assert.equal(restored.length, asset.length); assert.equal(restored[0], 42); assert.equal(restored.at(-1), 255);
  item.variants[0].archive!.sizeBytes = projectMaxBytes + 1;
  await assert.rejects(api.archive(item, item.variants[0], version, projectMaxBytes), /128 MiB/); assert.equal(gets, 1);
});
