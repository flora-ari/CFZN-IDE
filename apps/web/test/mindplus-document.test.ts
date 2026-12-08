import test from 'node:test';
import assert from 'node:assert/strict';
import { zipSync, strToU8 } from 'fflate';
import { readDocumentZip, packDocumentZip, strictJson, logicalPath, storagePath, sha256 } from '../src/mindplus-document/archive.ts';
import { MindplusDocumentSession } from '../src/mindplus-document/session.ts';
import { readFileSync } from 'node:fs';
import { DOCUMENT_ENTRY } from '../src/mindplus-document/types.ts';
import { hasDocumentManifest, parseDocument } from '../src/mindplus-document/schema.ts';
import ts from 'typescript';

const buffer = (bytes: Uint8Array) => bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) as ArrayBuffer;
test('document ZIP reads compressed/stored files and directories with actual bytes, size and CRC', async () => {
  const files = { 'project.json': strToU8('{"targets":[]}'), '资源/': new Uint8Array(), '资源/原件.txt': strToU8('原始字节\n') };
  for (const level of [0, 6] as const) {
    const result = readDocumentZip(buffer(zipSync(files, { level })));
    assert.deepEqual(result.directories, ['资源/']);
    assert.deepEqual(result.files.get('资源/原件.txt'), files['资源/原件.txt']);
  }
  const plain = new Map([['project.json', files['project.json']!], ['cfzn/mindplus/source/project.json', files['project.json']!]]);
  assert.deepEqual(readDocumentZip(packDocumentZip(plain)).files, plain);
  assert.equal(await sha256(strToU8('abc')), 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');
});

test('document ZIP rejects same-path entries, paths, links, CRC errors and lying expanded sizes', () => {
  const original = zipSync({ 'sameA': strToU8('one'), 'sameB': strToU8('two') });
  const duplicate = original.slice();
  for (let index = 0; index < duplicate.length - 5; index++) if (new TextDecoder().decode(duplicate.subarray(index, index + 5)) === 'sameB') duplicate[index + 4] = 'A'.charCodeAt(0);
  assert.throws(() => readDocumentZip(buffer(duplicate)), /重复/);
  assert.throws(() => readDocumentZip(buffer(zipSync({ '../outside': strToU8('x') }))), /越界/);
  assert.throws(() => readDocumentZip(buffer(zipSync({ 'dir': strToU8('file'), 'dir/a': strToU8('child') }))), /前缀冲突/);
  const crc = original.slice(), view = new DataView(crc.buffer);
  for (let index = 0; index < crc.length - 46; index++) {
    if (view.getUint32(index, true) === 0x04034b50) view.setUint32(index + 14, 0, true);
    if (view.getUint32(index, true) === 0x02014b50) view.setUint32(index + 16, 0, true);
  }
  assert.throws(() => readDocumentZip(buffer(crc)), /CRC/);
  const size = original.slice(), sizes = new DataView(size.buffer);
  for (let index = 0; index < size.length - 46; index++) {
    if (sizes.getUint32(index, true) === 0x04034b50) sizes.setUint32(index + 22, 0, true);
    if (sizes.getUint32(index, true) === 0x02014b50) sizes.setUint32(index + 24, 0, true);
  }
  assert.throws(() => readDocumentZip(buffer(size)), /展开量|尺寸/);
  const link = original.slice(), links = new DataView(link.buffer);
  for (let index = 0; index < link.length - 46; index++) if (links.getUint32(index, true) === 0x02014b50) links.setUint32(index + 38, 0xa1ff0000, true);
  assert.throws(() => readDocumentZip(buffer(link)), /类型/);
});

test('strict document JSON detects escaped duplicate keys, invalid UTF8 and trailing data without executing anything', () => {
  assert.deepEqual(strictJson(strToU8('{"a":[1,true,null,{"b":"value"}]}'), 1000, 'test'), { a: [1, true, null, { b: 'value' }] });
  assert.throws(() => strictJson(strToU8('{"a":1,"\\u0061":2}'), 1000, 'test'), /重复 JSON/);
  assert.throws(() => strictJson(new Uint8Array([0xff]), 1000, 'test'), /UTF-8/);
  for (const invalid of ['{"a":1,}', '[1,]', '[]{}', '{"a": undefined}', '{"a":01}']) assert.throws(() => strictJson(strToU8(invalid), 1000, 'test'));
  assert.equal(logicalPath('资源/原件.txt'), '资源/原件.txt');
  assert.throws(() => storagePath('资源/原件.txt'), /ASCII/);
});

const blink = () => buffer(readFileSync(new URL('../../../.runtime/mindplus-import-20261207/samples/community-uno-blink.mp', import.meta.url)));

test('actual prior 1.0/1.1 complete exports retain their identities; only a newly activated raw page receives 1.2', async () => {
  for (const [file, version] of [
    ['mindplus-document-c1-20261207/frontend-complete.ob','1.0.0'],
    ['mindplus-c3-20261207/revision3-final/typed-complete.ob','1.1.0'],
  ]) {
    const bytes = buffer(readFileSync(new URL('../evidence/' + file, import.meta.url)));
    const existing = await MindplusDocumentSession.parse(bytes); assert.ok(existing);
    const before = existing.inspect();
    const active = before.pages.find(page => page.id === before.activePageId)!;
    assert.equal(active.migration.adapterVersion, version); await existing.projection();
    const unchanged = await MindplusDocumentSession.parse(await existing.export()); assert.ok(unchanged);
    assert.deepEqual(unchanged.inspect().pages, before.pages);
    const next = await unchanged.preparePage('page0');
    assert.equal(next.inspect().pages.find(page => page.id === 'page0')!.migration.adapterVersion, '1.2.0');
    assert.deepEqual(next.inspect().pages.find(page => page.id === before.activePageId)!.migration, active.migration);
    assert.deepEqual(next.inspect().source, before.source);
  }
});
test('real three-page source becomes a complete document with immutable raw payloads and unsupported pages preserved', async () => {
  const bytes = blink(), source = readDocumentZip(bytes), session = await MindplusDocumentSession.create(bytes, '小灯闪烁.mp', 'page1');
  const manifest = session.inspect(); assert.equal(manifest.pages.length, 3); assert.equal(manifest.activePageId, 'page1');
  assert.equal(manifest.pages[2]!.canonical, null); assert.equal(manifest.pages[2]!.migration.state, 'raw-only');
  assert.equal(manifest.source.archiveSha256, await sha256(new Uint8Array(bytes)));
  const exported = await session.export(), files = readDocumentZip(exported).files;
  assert.ok(files.has(DOCUMENT_ENTRY));
  for (const binding of manifest.source.entries) {
    const record = session.inspect().files.find(record => record.id === binding.fileId)!;
    assert.deepEqual(files.get(record.storagePath), source.files.get(binding.path), 'raw entry ' + binding.path);
  }
  const parsed = await MindplusDocumentSession.parse(exported); assert.ok(parsed);
  assert.deepEqual(parsed.summary(), session.summary());
  let saves = 0;
  const unchanged = await parsed.capture(async () => { saves++; throw Error('must not serialize'); }, { version: 1, codeMode: 'generated' }, []);
  assert.equal(saves, 0); assert.deepEqual(unchanged.inspect().pages, parsed.inspect().pages);
  await assert.rejects(parsed.preparePage('page2'), /运行环境尚不支持/);
  assert.equal(parsed.activePageId, 'page1'); assert.deepEqual(parsed.inspect().source, manifest.source);
});

test('page edits snapshot once, keep manual draft and raw source, and switch pages without inheriting another page', async () => {
  const session = await MindplusDocumentSession.create(blink(), '原件.mp', 'page1');
  const before = session.inspect(), projection = readDocumentZip(await session.projection()).files;
  const project = strictJson(projection.get('project.json')!, 5 * 1024 * 1024, 'test') as any;
  const sprite = project.targets.find((target: any) => !target.isStage);
  sprite.blocks['new-edit'] = { opcode: 'control_wait', parent: null, next: null, inputs: { DURATION: [1, [4, '2']] }, fields: {}, topLevel: true, shadow: false, x: 100, y: 100 };
  projection.set('project.json', strToU8(JSON.stringify(project))); session.changed();
  let saves = 0;
  const edited = await session.capture(async () => { saves++; return new Blob([packDocumentZip(projection)]); }, { version: 1, codeMode: 'manual', manualSource: '// retained draft\nvoid setup(){}\nvoid loop(){}' }, []);
  assert.equal(saves, 1); assert.equal(edited.inspect().pages[1]!.editRevision, 1); assert.deepEqual(edited.inspect().source, before.source);
  const stage = await edited.preparePage('page0'); assert.equal(stage.activePageId, 'page0');
  assert.equal(stage.inspect().pages[1]!.canonical!.projectFileId, edited.inspect().pages[1]!.canonical!.projectFileId);
  const back = await stage.preparePage('page1');
  const result = readDocumentZip(await back.projection()).files;
  const metadata = strictJson(result.get('cfzn/editor.json')!, 7 * 1024 * 1024, 'test') as any;
  assert.match(metadata.manualSource, /retained draft/);
  const editedProject = strictJson(result.get('project.json')!, 5 * 1024 * 1024, 'test') as any;
  assert.ok(editedProject.targets.some((target: any) => target.blocks['new-edit']));
  const reloaded = await MindplusDocumentSession.parse(await back.export()); assert.ok(reloaded); assert.deepEqual(reloaded.inspect().source, before.source);
});

test('legacy config stays opaque; derived mpcode identity and original type declarations are retained', async () => {
  const input = readDocumentZip(blink()).files;
  input.set('config.json', new Uint8Array([0xff, 0, 1]));
  const legacy = await MindplusDocumentSession.create(buffer(zipSync(Object.fromEntries(input))), 'legacy.mp', 'page1');
  assert.equal(legacy.inspect().source.configFileId, null);
  assert.ok(legacy.inspect().source.entries.find(binding => binding.path === 'config.json'));
  const root = strictJson(input.get('project.json')!, 5 * 1024 * 1024, 'test') as any;
  const page = root.page1;
  for (const target of page.targets) for (const block of Object.values(target.blocks) as any[]) {
    if (block.opcode === 'control_loop') block.opcode = 'control_forever';
    if (block.opcode === 'arduino.arduino_functions') block.opcode = 'dev-DFRobot-arduinoUno@0.0.3_start';
    else if (block.opcode.startsWith('arduino.')) block.opcode = 'dev-DFRobot-arduinoUno@0.0.3_' + block.opcode.slice('arduino.'.length);
  }
  page.extensions = ['dev-DFRobot-arduinoUno@0.0.3']; delete page.pageInfo;
  page.targets[0].variables['unused-typed'] = ['typed unused', 1, 'float'];
  input.set('project.json', strToU8(JSON.stringify(page))); input.set('config.json', strToU8('{"appInfo":{"id":"upload","version":"0.1.0"}}'));
  const newer = await MindplusDocumentSession.create(buffer(zipSync(Object.fromEntries(input))), 'renamed.mp', 'project');
  assert.equal(newer.inspect().source.format, 'mpcode'); assert.equal(newer.inspect().source.family, 'mindplus2');
  assert.equal(newer.inspect().pages[0]!.mode.sourceMode, 'upload');
  assert.equal(newer.inspect().pages[0]!.variableTypes!.find(item => item.source?.variableId === 'unused-typed')!.source!.declaredType, 'float');
});

function forceZip64(bytes: ArrayBuffer) {
  const original = new Uint8Array(bytes), end = original.length - 22, previous = new DataView(bytes), output = new Uint8Array(original.length + 76);
  output.set(original.subarray(0, end)); const data = new DataView(output.buffer);
  data.setUint32(end, 0x06064b50, true); data.setBigUint64(end + 4, 44n, true); data.setUint16(end + 12, 45, true); data.setUint16(end + 14, 45, true);
  data.setBigUint64(end + 24, BigInt(previous.getUint16(end + 8, true)), true); data.setBigUint64(end + 32, BigInt(previous.getUint16(end + 10, true)), true);
  data.setBigUint64(end + 40, BigInt(previous.getUint32(end + 12, true)), true); data.setBigUint64(end + 48, BigInt(previous.getUint32(end + 16, true)), true);
  data.setUint32(end + 56, 0x07064b50, true); data.setBigUint64(end + 64, BigInt(end), true); data.setUint32(end + 72, 1, true);
  output.set(original.subarray(end), end + 76);
  data.setUint16(end + 76 + 8, 0xffff, true); data.setUint16(end + 76 + 10, 0xffff, true); data.setUint32(end + 76 + 12, 0xffffffff, true); data.setUint32(end + 76 + 16, 0xffffffff, true);
  return output.buffer;
}
test('ZIP64 manifest detection blocks downgrade but does not misclassify ordinary ZIP64 resource text', async () => {
  const session = await MindplusDocumentSession.create(blink(), 'blink.mp', 'page1'), bytes = forceZip64(await session.export());
  assert.equal(hasDocumentManifest(bytes), true); await assert.rejects(parseDocument(bytes), /ZIP64/);
  const ordinary = forceZip64(buffer(zipSync({ 'project.json': strToU8('{"targets":[]}'), 'text.txt': strToU8(DOCUMENT_ENTRY) })));
  assert.equal(hasDocumentManifest(ordinary), false); assert.equal(await parseDocument(ordinary), null);
});

test('complete document validation rejects broken type coverage, source declarations and mode identity before loading', async () => {
  const session = await MindplusDocumentSession.create(blink(), 'blink.mp', 'page1'), original = readDocumentZip(await session.export()).files;
  const mutate = (change: (manifest: any) => void) => {
    const files = new Map(original), manifest = strictJson(files.get(DOCUMENT_ENTRY)!, 5 * 1024 * 1024, 'test') as any;
    change(manifest); files.set(DOCUMENT_ENTRY, strToU8(JSON.stringify(manifest))); return packDocumentZip(files);
  };
  await assert.rejects(parseDocument(mutate(manifest => { manifest.pages[1].variableTypes = []; })), /变量类型表/);
  await assert.rejects(parseDocument(mutate(manifest => { manifest.pages[1].packageIds = []; })), /来源包声明/);
  await assert.rejects(parseDocument(mutate(manifest => { manifest.pages[1].mode.kind = 'realtime'; })), /模式与页面/);
  await assert.rejects(parseDocument(mutate(manifest => { manifest.source.originalActivePageId = 'page0'; })), /原活跃页面/);
  await assert.rejects(parseDocument(mutate(manifest => { manifest.files.find((file: any) => file.id === manifest.source.projectFileId).roles = ['opaque']; })), /角色不符/);
  assert.deepEqual((await MindplusDocumentSession.parse(await session.export()))!.inspect().source, session.inspect().source);
});

test('page mode snapshots retain original source identity and newer edits remain dirty after asynchronous capture', async () => {
  const session = await MindplusDocumentSession.create(blink(), 'blink.mp', 'page1'), original = session.inspect();
  const files = readDocumentZip(await session.projection()).files, project = strictJson(files.get('project.json')!, 5 * 1024 * 1024, 'test') as any;
  project.programMode = 'realtime'; files.set('project.json', strToU8(JSON.stringify(project))); session.changed();
  const snapshot = session.capture(async () => { session.changed(); return new Blob([packDocumentZip(files)]); }, { version: 1, codeMode: 'generated' }, []);
  const captured = await snapshot; captured.retainNewerEdits(session.revision);
  assert.equal(captured.pageDirty, true); assert.equal(captured.inspect().pages[1]!.mode.kind, 'realtime');
  assert.equal(captured.inspect().pages[1]!.mode.sourceMode, original.pages[1]!.mode.sourceMode);
  assert.deepEqual(captured.inspect().source, original.source);
  assert.ok(await MindplusDocumentSession.parse(await captured.export()));
});

test('C++ types follow variable IDs through rename, reorder, save and edits made while saving', async () => {
  const session=await MindplusDocumentSession.create(blink(),'typed.mp','page1');
  assert.equal(session.reviewedCppSource,true);assert.equal((await session.preparePage('page0')).reviewedCppSource,false);
  const files=readDocumentZip(await session.projection()).files,project=strictJson(files.get('project.json')!,5*1024*1024,'test')as any;
  const ids=project.targets.map((_:unknown,index:number)=>'runtime-'+index);session.bindTargets(ids);
  project.targets[0].variables['typed-id']=['before',9821];project.targets[0].lists['list-id']=['items',['saved value']];
  session.setVariableType(ids[0],'typed-id','scalar','string');session.setVariableType(ids[0],'list-id','list','list-string');
  const originalSource=session.inspect().source,sourceTypes=structuredClone(session.inspect().pages[1]!.variableTypes);
  project.targets[0].variables['typed-id'][0]='renamed';
  const reordered={...project,targets:[...project.targets].reverse()},reorderedIds=[...ids].reverse();
  const view=session.compilationView(reordered,reorderedIds),typed=view.variableTypes.find(item=>item.canonical?.variableId==='typed-id')!;
  assert.equal(typed.canonical!.targetIndex,reordered.targets.length-1);assert.equal(typed.canonical!.typeId,'string');
  assert.deepEqual(session.inspect().pages[1]!.variableTypes,sourceTypes,'preview must not mutate persisted types');
  files.set('project.json',strToU8(JSON.stringify(reordered)));
  let finish!:()=>void;const wait=new Promise<void>(resolve=>{finish=resolve;});
  const pending=session.capture(async()=>{await wait;return new Blob([packDocumentZip(files)]);},{version:1,codeMode:'generated'},reorderedIds);
  session.setVariableType(ids[0],'typed-id','scalar','boolean');finish();const captured=await pending;
  captured.retainNewerEdits(session.revision,session);
  assert.equal(captured.pageDirty,true);assert.equal(captured.compilationView(reordered,reorderedIds).variableTypes.find(item=>item.canonical?.variableId==='typed-id')!.canonical!.typeId,'boolean');
  const latest=await captured.capture(async()=>new Blob([packDocumentZip(files)]),{version:1,codeMode:'generated'},reorderedIds);
  const reopened=(await MindplusDocumentSession.parse(await latest.export()))!;
  assert.equal(reopened.inspect().pages[1]!.variableTypes!.find(item=>item.canonical?.variableId==='typed-id')!.canonical!.typeId,'boolean');
  assert.equal(reopened.inspect().pages[1]!.variableTypes!.find(item=>item.canonical?.variableId==='list-id')!.canonical!.typeId,'list-string');
  assert.deepEqual(reopened.inspect().source,originalSource);
  const saved=strictJson(readDocumentZip(await reopened.projection()).files.get('project.json')!,5*1024*1024,'test')as any;
  assert.deepEqual(saved.targets.at(-1).variables['typed-id'],['renamed',9821],'type metadata must not replace saved variable values');
});

test('unactivated raw pages require exact media bindings instead of suffix matches', async () => {
  const source = readDocumentZip(blink()).files, project = strictJson(source.get('project.json')!, 5 * 1024 * 1024, 'test') as any;
  project.page2.assets = [{ assetId: 'missing', dataFormat: 'svg', md5ext: 'missing.svg' }];
  source.set('project.json', strToU8(JSON.stringify(project))); source.set('nested/missing.svg', strToU8('<svg/>'));
  await assert.rejects(MindplusDocumentSession.create(buffer(zipSync(Object.fromEntries(source))), 'raw-media.mp', 'page1'), /素材没有精确绑定/);
  source.set('missing.svg', source.get('nested/missing.svg')!);
  const complete = await MindplusDocumentSession.create(buffer(zipSync(Object.fromEntries(source))), 'raw-media.mp', 'page1');
  assert.equal(complete.inspect().pages[2]!.migration.state, 'raw-only'); assert.ok(await MindplusDocumentSession.parse(await complete.export()));
});

test('actual iframe page-switch entry rejects stale requests and restores the complete document after a VM load failure', async () => {
  const source = readFileSync(new URL('../src/openblock.ts', import.meta.url), 'utf8'), ast = ts.createSourceFile('openblock.ts', source, ts.ScriptTarget.Latest, true);
  const names = new Set(['handle', 'loadProject', 'saveCompleteDocument']);
  const code = ast.statements.filter(node => ts.isFunctionDeclaration(node) && names.has(node.name?.text ?? '')).map(node => node.getText(ast)).join('\n');
  let owner = await MindplusDocumentSession.create(blink(), '原件.mp', 'page1'), current = await owner.projection(), loads = 0, saves = 0;
  const env: any = { documentId: 41, editVersion: 9, savedVersion: 9, loading: false, nativeNew: false, preparedArchives: new WeakMap(), web: {resourceIds:[],reject:async()=>{}},
    hardwareUi: { hardware: { assertDocumentIdle() {} } }, extensions: { assertIdle() {}, prepareCustomProject: async () => {}, preserveRecovery() { assert.fail('rollback failed'); } },
    modes: { metadata: () => ({ version: 1, codeMode: 'manual', manualSource: '// 原稿' }), publish() {} },
    store: { getState: () => ({ scratchGui: { projectState: { loadingState: 'SHOWING_WITHOUT_ID' } } }), dispatch() {} },
    targetIds: () => [], projectAction: '', modalAction: '', nextFrame: async () => {}, setGuiTitle() {}, setGuiDirty() {}, notifyChanged() {},updateWebProgram(){},
    readProjectModuleReferences: () => [], ARCHIVE_MIME: 'application/x.openblock.ob' };
  Object.defineProperty(env, 'completeDocument', { get: () => owner, set: value => { owner = value; } });
  env.snapshot = () => ({ title: '原件', documentId: env.documentId, editVersion: env.editVersion, dirty: env.editVersion !== env.savedVersion, document: owner.summary() });
  env.prepareArchive = async (bytes: ArrayBuffer) => { const session = await MindplusDocumentSession.parse(bytes); return { session, projection: await session!.projection(), web:null }; };
  const entries = new Function('env', `with(env) { ${ts.transpileModule(code, { compilerOptions: { target: ts.ScriptTarget.ES2022 } }).outputText}; return {handle, saveCompleteDocument}; }`)(env);
  env.vm = { stopAll() {}, saveProjectSb3: () => entries.saveCompleteDocument(async () => { saves++; return new Blob([current]); }),
    loadProject: async (bytes: ArrayBuffer) => {
      loads++; const prepared = await env.prepareArchive(bytes); current = prepared.projection;
      if (env.failNextLoad) { env.failNextLoad = false; throw Error('simulated VM load error'); }
      owner = prepared.session;
    } };
  const request = () => ({ documentId: env.documentId, editVersion: env.editVersion, pageId: 'page0' });
  await assert.rejects(entries.handle('SWITCH_DOCUMENT_PAGE', { ...request(), documentId: 40 }), /工程已变化/);
  assert.equal(loads, 0); assert.equal(saves, 0);
  await assert.rejects(entries.handle('SWITCH_DOCUMENT_PAGE', { ...request(), pageId: 'page2' }), /运行环境尚不支持/);
  assert.equal(loads, 0); assert.equal(owner.activePageId, 'page1');
  owner.changed(); env.failNextLoad = true;
  await assert.rejects(entries.handle('SWITCH_DOCUMENT_PAGE', request()), /simulated VM load error/);
  assert.equal(loads, 2, 'failed candidate is followed by the existing rollback load');
  assert.equal(owner.activePageId, 'page1'); assert.equal(env.documentId, 41); assert.equal(env.editVersion, 9); assert.equal(env.savedVersion, 9);
  assert.match(new TextDecoder().decode(readDocumentZip(await owner.projection()).files.get('cfzn/editor.json')), /原稿/);
  const result = await entries.handle('SWITCH_DOCUMENT_PAGE', request());
  assert.equal(result.documentId, 41); assert.equal(result.editVersion, 10); assert.equal(result.dirty, true); assert.equal(owner.activePageId, 'page0');
  assert.equal(saves, 1, 'unchanged snapshots and rollback backups never call native serialization');
});
