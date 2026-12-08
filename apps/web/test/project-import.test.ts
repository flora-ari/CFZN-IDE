import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import ts from 'typescript';
import { unzipSync, zipSync, strFromU8, strToU8 } from 'fflate';
import { analyzeImportProject, normalizeImportProject, selectImportPage, importFileAccept, importProjectTitle } from '../src/project-import.ts';
import { projectMaxBytes } from '../src/ide-config.ts';
import { analyzeCompleteImport, normalizeCompleteImport } from '../src/mindplus-document/session.ts';
import { MindplusDocumentSession } from '../src/mindplus-document/session.ts';
import { readDocumentZip } from '../src/mindplus-document/archive.ts';

const sample = (name: string) => {
  const bytes = readFileSync(new URL('../../../.runtime/mindplus-import-20261207/samples/' + name, import.meta.url));
  return bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) as ArrayBuffer;
};
const files = (bytes: ArrayBuffer) => unzipSync(new Uint8Array(bytes));
const project = (bytes: ArrayBuffer) => JSON.parse(strFromU8(files(bytes)['project.json']!));
const convert = (name: string, bytes: ArrayBuffer, page?: string) => { const analysis = analyzeImportProject(name, bytes); return normalizeImportProject(analysis, page ?? analysis.defaultPageId); };
const blink = () => sample('community-uno-blink.mp');
// Explicitly synthetic mutations of the real source; these are boundary tests, not additional Mind+ exports.
const mutate = (change: (root: any, entries: Record<string, Uint8Array>) => void) => {
  const entries = files(blink()), root = JSON.parse(strFromU8(entries['project.json']!));
  change(root, entries); entries['project.json'] = strToU8(JSON.stringify(root));
  return zipSync(entries).buffer as ArrayBuffer;
};

test('accepted extensions and original OB/standard SB3 keep their exact input buffer', () => {
  assert.equal(importFileAccept, '.ob,.sb3,.mp,.mpcode');
  for (const name of ['作品.OB', '作品.sb3']) {
    const bytes = zipSync({ 'project.json': strToU8(JSON.stringify({ targets: [], meta: { semver: '3.0.0' } })) }).buffer as ArrayBuffer;
    assert.equal(convert(name, bytes), bytes);
  }
  assert.equal(importProjectTitle('闪灯.MPCODE'), '闪灯');
  const standardFromMind = zipSync({ 'project.json': strToU8(JSON.stringify({ targets: [{ blocks: { pen: { opcode: 'pen_penDown', next: null, parent: null, inputs: {}, fields: {}, shadow: false, topLevel: true } } }],
    extensions: ['pen', 'music'], meta: { semver: '3.0.0', agent: 'MindPlus/1.8.1' } })) }).buffer as ArrayBuffer;
  assert.equal(convert('export.sb3', standardFromMind), standardFromMind, 'authoring agent alone must never reclassify a standard Scratch archive');
  assert.throws(() => analyzeImportProject('unknown.py', new ArrayBuffer(0)), /请选择/);
});

test('real Mind+ 1.x Uno blink preserves the graph/media and makes its implicit OUTPUT initialization explicit', () => {
  const original = blink();
  assert.equal(createHash('sha256').update(new Uint8Array(original)).digest('hex'), '394e08ba808adbb0fdd83728358391418728123ec6c2350cae656a2530d240cd');
  const analysis = analyzeImportProject('blink.mp', original);
  assert.equal(analysis.format, 'mindplus-1'); assert.equal(analysis.defaultPageId, 'page1'); assert.equal(analysis.pages.length, 3);
  const result = normalizeImportProject(analysis, 'page1'), converted = project(result), old = project(original).page1;
  assert.equal(converted.programMode, 'upload'); assert.equal(converted.device.deviceId, 'arduinoUno');
  const oldTarget = old.targets.find((t: any) => !t.isStage), target = converted.targets.find((t: any) => !t.isStage), blocks = target.blocks;
  const hatId = Object.keys(oldTarget.blocks).find(id => oldTarget.blocks[id].opcode === 'arduino.arduino_functions')!;
  assert.equal(blocks[hatId].opcode, 'event_whenarduinobegin');
  assert.equal(Object.values(blocks).filter((b: any) => b.opcode === 'event_whenarduinobegin').length, 1);
  const init = blocks[blocks[hatId].next]; assert.equal(init.opcode, 'arduino_pin_setPinMode'); assert.equal(init.fields.PIN[0], '13'); assert.equal(init.fields.MODE[0], 'OUTPUT');
  assert.equal(init.next, oldTarget.blocks[hatId].next);
  for (const id of Object.keys(oldTarget.blocks)) assert.ok(blocks[id], 'original block ID ' + id);
  assert.equal(blocks[init.next].opcode, 'control_forever');
  assert.equal(Object.values(blocks).filter((b: any) => b.opcode === 'control_wait').length, 2);
  assert.deepEqual(converted.targets[0].variables, old.targets[0].variables);
  const output = files(result), input = files(original);
  for (const t of converted.targets) for (const asset of [...t.costumes, ...t.sounds]) assert.deepEqual(output[asset.md5ext], input[asset.md5ext]);
  assert.deepEqual(JSON.parse(strFromU8(output['cfzn/editor.json']!)), { version: 1, codeMode: 'generated' });
  assert.equal(JSON.stringify(project(original)), JSON.stringify(project(blink())), 'analysis never mutates the original archive');
});

test('real official 1.x selects only the current matching mode without a page prompt', () => {
  const analysis = analyzeImportProject('QR.mp', sample('official-qr-0.mp'));
  assert.equal(selectImportPage(analysis, 'upload'), 'page1');
  assert.throws(() => selectImportPage(analysis, 'realtime'), /属于上传模式.*切换/);
  const stage = analyzeImportProject('stage.mp', mutate(root => { root.pageIndex = 0; }));
  const loaded = project(normalizeImportProject(stage, selectImportPage(stage, 'realtime')));
  assert.equal(loaded.programMode, 'realtime'); assert.equal(loaded.device.deviceId, null);
  assert.equal(loaded.targets.flatMap((t: any) => Object.values(t.blocks)).length, 0, 'import does not add a new-project Arduino hat');
  assert.throws(() => normalizeImportProject(analysis, 'page2'), /Python.*没有对应运行环境/);
  assert.throws(() => selectImportPage(analysis, undefined), /无法读取编辑器/);
});

test('mode metadata chooses exact pages and refuses invalid indices, missing pages and unsupported languages', () => {
  for (const index of [-1, 3, 0.5]) assert.throws(() => analyzeImportProject('invalid.mp', mutate(root => { root.pageIndex = index; })), /模式索引无效/);
  assert.throws(() => analyzeImportProject('missing.mp', mutate(root => { delete root.page1; })), /缺少.*page1/);
  assert.throws(() => analyzeImportProject('unknown.mp', mutate(root => { delete root.pageIndex; })), /缺少有效的模式索引/);
  assert.throws(() => selectImportPage(analyzeImportProject('python.mp', mutate(root => { root.pageIndex = 2; })), 'upload'), /Python.*没有对应运行环境/);
  assert.throws(() => selectImportPage(analyzeImportProject('micro.mp', mutate(root => { root.page1.pageInfo.codeLanguage = 'micropython'; })), 'upload'), /MicroPython/);
  const precedence = analyzeImportProject('precedence.mp', mutate(root => { root.pageInfo = { page: 0 }; root.page1.pageInfo.page = 0; }));
  assert.equal(selectImportPage(precedence, 'upload'), 'page1', 'numeric root pageIndex takes priority over stale pageInfo');
  const fallback = analyzeImportProject('fallback.mp', mutate(root => { delete root.pageIndex; root.pageInfo = { page: 0 }; }));
  assert.equal(selectImportPage(fallback, 'realtime'), 'page0');
  const legacy = mutate((root, entries) => { const page = root.page1; delete page.pageInfo; for (const key of Object.keys(root)) delete root[key]; Object.assign(root, page); });
  assert.equal(selectImportPage(analyzeImportProject('old.mp', legacy), 'upload'), 'project', 'reviewed old Arduino detection remains available');
  const newer = analyzeImportProject('QR.mpcode', sample('official-qr-1.mpcode'));
  assert.equal(selectImportPage(newer, 'upload'), 'project');
  assert.throws(() => selectImportPage(newer, 'realtime'), /属于上传模式/);
});

test('direct complete import preserves every real source entry and existing complete OB bypasses mode gating', async () => {
  const raw = blink(), analysis = analyzeCompleteImport('blink.mp', raw);
  const complete = await normalizeCompleteImport(analysis, selectImportPage(analysis, 'upload'), raw, 'blink.mp');
  const parsed = await MindplusDocumentSession.parse(complete); assert.ok(parsed);
  assert.equal(parsed.activePageId, 'page1'); assert.equal(parsed.inspect().pages.length, 3);
  const output = readDocumentZip(complete).files, source = readDocumentZip(raw).files, manifest = parsed.inspect();
  for (const binding of manifest.source.entries) assert.deepEqual(output.get(manifest.files.find(file => file.id === binding.fileId)!.storagePath), source.get(binding.path), binding.path);
  const original = analyzeCompleteImport('complete.ob', complete);
  assert.equal(selectImportPage(original, undefined), 'project');
  assert.equal(await normalizeCompleteImport(original, 'project', complete, 'complete.ob'), complete);
});

test('actual current web empty exports preserve default variables/media and migrate to 1.2 without a fake board or startup hat', async () => {
  for (const mode of ['upload', 'realtime'] as const) {
    const raw = readFileSync(new URL(`../../../.runtime/mindplus-web-20261207/browser-exports/${mode}-empty.mpcode`, import.meta.url));
    const bytes = raw.buffer.slice(raw.byteOffset, raw.byteOffset + raw.byteLength), original = project(bytes);
    const analysis = analyzeCompleteImport(mode + '.mpcode', bytes);
    assert.equal(analysis.importMode, mode);
    const out = await normalizeCompleteImport(analysis, selectImportPage(analysis, mode), bytes, mode + '.mpcode');
    const canonical = project(out), document = await MindplusDocumentSession.parse(out); assert.ok(document);
    assert.equal(document.inspect().pages[0]!.migration.adapterVersion, '1.2.0');
    assert.equal(canonical.programMode, mode); assert.equal(canonical.device.deviceId, null);
    assert.equal(canonical.targets.length, original.targets.length);
    assert.equal(canonical.targets.flatMap((target: any) => Object.values(target.blocks)).length, 0);
    for (let index = 0; index < original.targets.length; index++) {
      for (const table of ['variables', 'strings']) for (const [id, value] of Object.entries(original.targets[index][table] ?? {})) assert.deepEqual(canonical.targets[index].variables[id], value);
      assert.deepEqual(canonical.targets[index].costumes, original.targets[index].costumes);
      assert.deepEqual(canonical.targets[index].sounds, original.targets[index].sounds);
    }
    const exported = readDocumentZip(out).files, input = readDocumentZip(bytes).files, manifest = document.inspect();
    for (const binding of manifest.source.entries) assert.deepEqual(exported.get(manifest.files.find(file => file.id === binding.fileId)!.storagePath), input.get(binding.path));
    await document.projection();
    assert.throws(() => selectImportPage(analysis, mode === 'upload' ? 'realtime' : 'upload'), /切换/);
  }
});

test('derived nonempty, unknown-device or non-refactor uploads cannot use the narrow empty-web exception', async () => {
  const raw = readFileSync(new URL('../../../.runtime/mindplus-web-20261207/browser-exports/upload-empty.mpcode', import.meta.url));
  for (const change of [
    (root: any) => { root.device = { deviceId: 'unknown' }; },
    (root: any) => { root.extensions.push('unknown'); },
    (root: any) => { root.code = 'void setup(){}'; },
    (root: any) => { root.meta.refactorVersion = false; },
    (root: any) => { root.targets[0].blocks.script = { opcode: 'control_wait', next: null, parent: null, inputs: { DURATION: [1,[4,'1']] }, fields: {}, topLevel: true, shadow: false, x: 10, y: 10 }; },
  ]) {
    const entries = unzipSync(raw), root = JSON.parse(strFromU8(entries['project.json']!)); change(root); entries['project.json'] = strToU8(JSON.stringify(root));
    const bytes = zipSync(entries).buffer as ArrayBuffer, analysis = analyzeCompleteImport('derived.mpcode', bytes);
    await assert.rejects(normalizeCompleteImport(analysis, selectImportPage(analysis, 'upload'), bytes, 'derived.mpcode'), /主板|unknown/);
  }
});

test('real 1.x/2.x hardware samples report actual unsupported extensions/devices instead of dropping blocks', () => {
  for (const name of ['official-qr-0.mp', 'official-qr-1.mpcode', 'official-k10-compost.mpcode']) {
    const analysis = analyzeImportProject(name, sample(name));
    assert.throws(() => normalizeImportProject(analysis, analysis.defaultPageId), /huskylens|SEN0638|unihikerK10/);
    if (name.endsWith('.mpcode')) { assert.equal(analysis.format, 'mindplus-2'); assert.equal(analysis.pages.length, 1); }
  }
});

test('synthetic Uno serial branches retain print mode, implicit 9600 and explicit begin without silently accepting raw write', () => {
  const serial = (explicit: boolean, way = 'string output', line = 'Wrap') => mutate(root => {
    const target = root.page1.targets[1];
    target.blocks = {
      hat: { opcode: 'arduino.arduino_functions', next: explicit ? 'begin' : 'send', parent: null, inputs: {}, fields: {}, topLevel: true, shadow: false, x: 10, y: 20 },
      ...(explicit ? { begin: { opcode: 'arduino.arduino_set_serial', next: 'send', parent: 'hat', fields: { BAUD: ['115200', null] }, inputs: {}, topLevel: false, shadow: false } } : {}),
      send: { opcode: 'arduino.arduino_serial_send', next: null, parent: explicit ? 'begin' : 'hat', fields: { WAY: [way, null], LINE: [line, null] }, inputs: { STRING: [1, [10, '你好']] }, topLevel: false, shadow: false },
    };
  });
  for (const explicit of [false, true]) for (const line of ['Wrap', 'No-Wrap']) {
    const blocks = project(convert('serial.mp', serial(explicit, 'string output', line))).targets[1].blocks;
    const starts = Object.values(blocks).filter((b: any) => b.opcode === 'arduino_serial_serialBegin') as any[];
    assert.equal(starts.length, 1); assert.equal(starts[0].fields.VALUE[0], explicit ? '115200' : '9600');
    assert.equal(blocks.send.opcode, 'arduino_serial_serialPrint'); assert.equal(blocks.send.fields.EOL[0], line === 'Wrap' ? 'warp' : 'noWarp'); assert.deepEqual(blocks.send.inputs.VALUE, [1, [10, '你好']]);
  }
  assert.throws(() => convert('raw.mp', serial(false, 'original output')), /串口发送方式.*original output/);
});

test('synthetic missing media, unsupported native-looking opcode and invalid pin fail before VM loading', () => {
  assert.throws(() => convert('missing.mp', mutate((root, entries) => { delete entries[root.page1.targets[0].costumes[0].md5ext]; })), /素材缺失/);
  assert.throws(() => convert('unknown.mp', mutate(root => { (Object.values(root.page1.targets[1].blocks).find((b: any) => b.opcode === 'control_wait') as any).opcode = 'arduino_not_real'; })), /arduino_not_real/);
  assert.throws(() => convert('pin.mp', mutate(root => { const b: any = Object.values(root.page1.targets[1].blocks).find((b: any) => b.opcode === 'arduino.arduino_set_digital'); b.fields.PIN[0] = '99'; })), /PIN.*99/);
  assert.throws(() => convert('conflict.mp', mutate(root => { const b: any = Object.values(root.page1.targets[1].blocks).find((b: any) => b.opcode === 'arduino.arduino_set_digital'); b.inputs.PIN = [1, [4, '13']]; })), /PIN.*fields.*inputs/);
});

test('synthetic 2.x Esp32/FireBeetle descriptor fixtures retain Serial0, exact pin values and unused string declarations', () => {
  for (const id of ['dev-DFRobot-Esp32@0.0.3', 'dev-DFRobot-firebeetleEsp32E@0.0.3', 'dev-DFRobot-firebeetleEsp32E@0.0.7']) {
    const fire = id.includes('firebeetle'), method = fire ? 'firebeetle_' : '', page = project(blink()).page1;
    delete page.pageInfo; // Actual 2.x root samples use config.appInfo, without the legacy page header.
    page.extensions = [id]; page.code = ''; page.targets[0].strings = { unused: ['未使用字符串', '保留值'] };
    page.targets[1].blocks = {
      hat: { opcode: id + '_start', next: 'begin', parent: null, fields: {}, inputs: {}, topLevel: true, shadow: false, x: 10, y: 20 },
      begin: { opcode: id + '_' + method + 'set_serial', next: 'out', parent: 'hat', fields: { BAUD: ['115200', null] }, inputs: {}, topLevel: false, shadow: false },
      out: { opcode: id + '_' + method + 'set_digital', next: 'send', parent: 'begin', fields: { ...(fire ? { PIN: ['13', null] } : {}), LEVEL: ['HIGH', null] }, inputs: fire ? {} : { PIN: [1, [4, '13']] }, topLevel: false, shadow: false },
      send: { opcode: id + '_' + method + 'serial_send', next: null, parent: 'out', fields: { WAY: ['string output', null], LINE: ['No-Wrap', null] }, inputs: { STRING: [1, [10, 'hello']] }, topLevel: false, shadow: false },
    };
    const input = files(blink()); input['project.json'] = strToU8(JSON.stringify(page)); input['config.json'] = strToU8(JSON.stringify({ appInfo: { id: 'upload', version: '0.1.0' } }));
    const result = project(convert('io.mpcode', zipSync(input).buffer as ArrayBuffer)), blocks = result.targets[1].blocks;
    assert.equal(result.device.deviceId, fire ? 'firebeetleEsp32E' : 'arduinoEsp32');
    assert.equal(blocks.begin.opcode, 'arduino_serial_multiSerialBegin'); assert.deepEqual(blocks.begin.fields, { NO: ['0', null], VALUE: ['115200', null] });
    assert.equal(blocks.send.opcode, 'arduino_serial_multiSerialPrint'); assert.equal(blocks.send.fields.EOL[0], 'noWarp'); assert.equal(blocks.send.fields.NO[0], '0');
    assert.equal(blocks.out.fields.PIN[0], '13'); assert.deepEqual(result.targets[0].variables.unused, ['未使用字符串', '保留值']);
    if (fire) {
      page.targets[1].blocks.out.opcode = id + '_' + method + 'set_pwm'; page.targets[1].blocks.out.fields = { PIN: ['13', null] }; page.targets[1].blocks.out.inputs = { VALUE: [1, [4, '666']] };
      input['project.json'] = strToU8(JSON.stringify(page)); assert.throws(() => convert('pwm.mpcode', zipSync(input).buffer as ArrayBuffer), /10 位 PWM/);
    }
  }
});

test('synthetic 2.x conditional branches and string variables retain IDs, child ownership and independent scope', () => {
  const page = project(blink()).page0;
  page.extensions = [];
  const target = page.targets[1];
  target.strings = { greeting: ['问候', '你好'] };
  target.blocks = {
    condition: { opcode: 'control_if_else_special', next: 'set', parent: null, topLevel: true, shadow: false, fields: {}, inputs: { IF0: [2, 'test0'], DO0: [2, 'yes'], IF1: [2, 'test1'], DO1: [2, 'maybe'], ELSE: [2, 'no'] }, mutation: { tagName: 'mutation', children: [], elseif: '1', else: '1' }, x: 12, y: 34 },
    test0: { opcode: 'operator_equals', next: null, parent: 'condition', fields: {}, inputs: { OPERAND1: [1, [10, 'a']], OPERAND2: [1, [10, 'b']] }, shadow: false, topLevel: false },
    test1: { opcode: 'operator_equals', next: null, parent: 'condition', fields: {}, inputs: { OPERAND1: [1, [10, 'c']], OPERAND2: [1, [10, 'd']] }, shadow: false, topLevel: false },
    ...Object.fromEntries(['yes', 'maybe', 'no'].map(id => [id, { opcode: 'looks_say', next: null, parent: 'condition', fields: {}, inputs: { MESSAGE: [1, [10, id]] }, shadow: false, topLevel: false }])),
    set: { opcode: 'data_setStringto', next: null, parent: 'condition', fields: { STRING: ['问候', 'greeting'] }, inputs: { VALUE: [1, [10, '新内容']] }, shadow: false, topLevel: false },
  };
  const input = files(blink()); input['project.json'] = strToU8(JSON.stringify(page)); input['config.json'] = strToU8(JSON.stringify({ appInfo: { id: 'realtime', version: '0.1.0' } }));
  const analysis = analyzeImportProject('conditional.mpcode', zipSync(input).buffer as ArrayBuffer), result = project(normalizeImportProject(analysis, 'project'));
  const loaded = result.targets[1], blocks = loaded.blocks;
  assert.deepEqual(loaded.variables.greeting, ['问候', '你好']); assert.equal(loaded.strings, undefined);
  assert.equal(blocks.set.opcode, 'data_setvariableto'); assert.deepEqual(blocks.set.fields, { VARIABLE: ['问候', 'greeting'] });
  assert.equal(blocks.condition.opcode, 'control_if_else'); assert.equal(blocks.condition.next, 'set'); assert.deepEqual([blocks.condition.x, blocks.condition.y], [12, 34]);
  const branch = blocks[blocks.condition.inputs.SUBSTACK2[1]];
  assert.equal(branch.opcode, 'control_if_else'); assert.equal(branch.next, null); assert.equal(branch.parent, 'condition');
  assert.equal(blocks.test1.parent, blocks.condition.inputs.SUBSTACK2[1]); assert.equal(blocks.maybe.parent, blocks.condition.inputs.SUBSTACK2[1]); assert.equal(blocks.no.parent, blocks.condition.inputs.SUBSTACK2[1]);
  assert.deepEqual(branch.inputs.SUBSTACK2, [2, 'no']); assert.equal(blocks.condition.mutation, undefined);
});

test('actual App import reads real modes with no prompt, keeps failures/cancellation and late edits, and bypasses ordinary archives', async () => {
  const source = readFileSync(new URL('../src/App.tsx', import.meta.url), 'utf8'), ast = ts.createSourceFile('App.tsx', source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  let method = ''; const visit = (node: ts.Node) => { if (ts.isFunctionDeclaration(node) && node.name?.text === 'importProject') method = node.getText(ast); ts.forEachChild(node, visit); }; visit(ast); assert.ok(method);
  const code = ts.transpileModule(method, { compilerOptions: { target: ts.ScriptTarget.ES2022 } }).outputText;
  const events: string[] = []; let mode: unknown = 'upload', allow = true, failLoad = false, dirty = false, confirmDirty = false;
  let modeReads = 0, documentId = 1, editVersion = 1, confirmed: {documentId: number; editVersion: number} | undefined;
  let onModeRead: (() => void) | undefined;
  const env: any = { action: (_label: string, run: () => Promise<void>) => run(), File, projectMaxBytes, projectTooLarge: 'too large',
    analyzeCompleteImport, selectImportPage, normalizeCompleteImport, importProjectTitle, window: { prompt: () => { throw new Error('mode prompt must not open'); } },
    confirmReplacement: async () => { events.push('confirm'); confirmDirty = dirty; confirmed = {documentId, editVersion}; return allow; },
    bridge: { current: { request: async (type: string, input: any) => {
      events.push(type); if (type === 'GET_PROJECT_JSON') { modeReads++; onModeRead?.(); return { json: JSON.stringify({ programMode: mode }) }; }
      assert.equal(type, 'LOAD_PROJECT'); assert.equal(input.dirty, true); if (failLoad) throw new Error('native failure'); return { loaded: true };
    } } }, receive: () => events.push('receive'), select: () => events.push('detach'), setDrawer: () => {}, setNotice: () => {}, guest: false };
  const run = new Function('env', `with(env){${code};return importProject;}`)(env);
  await run({ bytes: blink(), name: 'blink.mp' }); assert.deepEqual(events, ['GET_PROJECT_JSON', 'GET_PROJECT_JSON', 'confirm', 'LOAD_PROJECT', 'receive', 'detach']);
  events.length = 0; mode = 'realtime';
  await assert.rejects(run({ bytes: blink(), name: 'blink.mp' }), /属于上传模式/); assert.deepEqual(events, ['GET_PROJECT_JSON']);
  events.length = 0; mode = undefined;
  await assert.rejects(run({ bytes: blink(), name: 'blink.mp' }), /无法读取编辑器/); assert.deepEqual(events, ['GET_PROJECT_JSON']);
  events.length = 0; mode = 'upload'; allow = false;
  await run({ bytes: blink(), name: 'blink.mp' }); assert.deepEqual(events, ['GET_PROJECT_JSON', 'GET_PROJECT_JSON', 'confirm']);
  events.length = 0; allow = true; failLoad = true;
  await assert.rejects(run({ bytes: blink(), name: 'blink.mp' }), /native failure/); assert.deepEqual(events, ['GET_PROJECT_JSON', 'GET_PROJECT_JSON', 'confirm', 'LOAD_PROJECT']);
  events.length = 0; failLoad = false;
  env.normalizeCompleteImport = async (...args: Parameters<typeof normalizeCompleteImport>) => { const result = await normalizeCompleteImport(...args); mode = 'realtime'; return result; };
  await assert.rejects(run({ bytes: blink(), name: 'blink.mp' }), /模式已变化/); assert.deepEqual(events, ['GET_PROJECT_JSON', 'GET_PROJECT_JSON']);
  events.length = 0; mode = 'upload'; allow = false;
  env.normalizeCompleteImport = async (...args: Parameters<typeof normalizeCompleteImport>) => { const result = await normalizeCompleteImport(...args); dirty = true; return result; };
  await run({ bytes: blink(), name: 'blink.mp' }); assert.equal(confirmDirty, true); assert.deepEqual(events, ['GET_PROJECT_JSON', 'GET_PROJECT_JSON', 'confirm']);
  events.length = 0; dirty = false; modeReads = 0; env.normalizeCompleteImport = normalizeCompleteImport;
  onModeRead = () => { if (modeReads === 2) { dirty = true; documentId = 2; editVersion = 2; } };
  await run({ bytes: blink(), name: 'blink.mp' }); assert.equal(confirmDirty, true); assert.deepEqual(confirmed, {documentId: 2, editVersion: 2});
  assert.deepEqual(events, ['GET_PROJECT_JSON', 'GET_PROJECT_JSON', 'confirm'], 'late same-mode edits are confirmed after the final mode await and cancellation never LOADs');
  onModeRead = undefined;
  events.length = 0; allow = true; env.normalizeCompleteImport = normalizeCompleteImport;
  const unsupported = mutate(root => { root.page1.extensions.push('unknown-device'); });
  await assert.rejects(run({ bytes: unsupported, name: 'unknown.mp' }), /unknown-device/); assert.deepEqual(events, ['GET_PROJECT_JSON']);
  events.length = 0;
  const plain = zipSync({ 'project.json': strToU8('{"targets":[]}') }).buffer as ArrayBuffer;
  await run({ bytes: plain, name: 'plain.sb3' }); assert.deepEqual(events, ['confirm', 'LOAD_PROJECT', 'receive', 'detach']);
  events.length = 0;
  const gas = readFileSync('C:/Users/flora/Documents/WXWork/1688855910953915/Cache/File/2026-12/模拟气体传感器.mp');
  await run(new File([gas], '模拟气体传感器.mp')); assert.deepEqual(events, ['GET_PROJECT_JSON', 'GET_PROJECT_JSON', 'confirm', 'LOAD_PROJECT', 'receive', 'detach']);
});

test('actual iframe load rejects edits during custom hydration or backup before VM replacement and only rolls back a started replacement', async () => {
  const source = readFileSync(new URL('../src/openblock.ts', import.meta.url), 'utf8');
  const ast = ts.createSourceFile('openblock.ts', source, ts.ScriptTarget.Latest, true);
  const method = ast.statements.find((node): node is ts.FunctionDeclaration => ts.isFunctionDeclaration(node) && node.name?.text === 'loadProject');
  assert.ok(method);
  const code = ts.transpileModule(method.getText(ast), {compilerOptions: {target: ts.ScriptTarget.ES2022}}).outputText;
  for (const window of ['hydrate', 'backup', 'load-failure', 'success'] as const) {
    const candidate = new Uint8Array([1]).buffer, backup = new Uint8Array([2]).buffer, events: string[] = [];
    const env: any = { documentId: 7, editVersion: 11, savedVersion: 11, loading: false, nativeNew: false, preparedArchives:new WeakMap(),
      projectAction: 'project/', modalAction: 'modal/', hardwareUi: {hardware: {assertDocumentIdle() {}}},
      prepareArchive: async () => ({web:null}), web: {reject:async()=>{}}, readProjectModuleReferences: () => [],
      extensions: {assertIdle() {}, async prepareCustomProject() { events.push('hydrate'); await Promise.resolve(); if (window === 'hydrate') { env.documentId = 8; env.editVersion = 12; } }, preserveRecovery() { throw new Error('unexpected recovery failure'); }},
      store: {getState: () => ({scratchGui: {projectState: {loadingState: 'SHOWING_WITHOUT_ID'}}}), dispatch: (action: {type: string}) => events.push(action.type)},
      vm: {stopAll: () => events.push('stop'), saveProjectSb3: async () => ({arrayBuffer: async () => { events.push('backup'); await Promise.resolve(); if (window === 'backup') env.editVersion = 12; return backup; }}),
        loadProject: async (bytes: ArrayBuffer) => { events.push(bytes === candidate ? 'load-candidate' : 'load-backup'); if (bytes === candidate && window === 'load-failure') throw new Error('broken candidate'); }},
      setGuiTitle: () => events.push('title'), nextFrame: async () => {}, setGuiDirty: (value: boolean) => events.push('dirty:' + value), modes: {publish() {}}, notifyChanged() {}, snapshot: () => ({documentId: env.documentId, editVersion: env.editVersion}) };
    const run = new Function('env', `with(env){${code};return loadProject;}`)(env);
    if (window === 'success') { await run(candidate, 'candidate', true); assert.equal(env.documentId, 8); assert.equal(env.editVersion, 12); assert.equal(env.savedVersion, 11); }
    else await assert.rejects(run(candidate, 'candidate', true), window === 'load-failure' ? /broken candidate/ : /项目已变化/);
    assert.equal(env.loading, false);
    if (window === 'hydrate' || window === 'backup') {
      assert.ok(!events.some(event => /START_LOADING|stop|load-|title/.test(event)), events.join(','));
      assert.ok(events.includes('dirty:true')); assert.equal(env.editVersion, 12); assert.equal(env.savedVersion, 11);
      assert.equal(env.documentId, window === 'hydrate' ? 8 : 7);
    } else {
      assert.equal(events.indexOf('backup') < events.indexOf('stop'), true);
      assert.equal(events.includes('load-backup'), window === 'load-failure');
      assert.equal(events.includes('title'), window === 'success');
      if (window === 'load-failure') { assert.equal(env.documentId, 7); assert.equal(env.editVersion, 11); assert.equal(env.savedVersion, 11); }
    }
  }
});
