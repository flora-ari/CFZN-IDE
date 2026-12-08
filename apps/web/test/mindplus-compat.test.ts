import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { unzipSync, zipSync, strFromU8, strToU8 } from 'fflate';
import { analyzeImportProject, normalizeImportProject } from '../src/project-import.ts';
import { buildModuleIds, modules, validateProjectExtensions } from '../src/extensions/catalog.ts';
import { assertControllerCompatible, modulePinOpcodes } from '../src/extensions/controller-compatibility.ts';
// @ts-expect-error The existing preparation helper is plain ESM.
import { moduleSource } from '../scripts/openblock-hooks.mjs';

const originalPath = process.env.MINDPLUS_SENSOR_SAMPLE ?? fileURLToPath(new URL('../../../.runtime/mindplus-sensor-20261207/samples/sensor-project.mp', import.meta.url));
const realAvailable = existsSync(originalPath);
const source = () => { const value = readFileSync(originalPath); return value.buffer.slice(value.byteOffset, value.byteOffset + value.byteLength) as ArrayBuffer; };
const entries = (bytes: ArrayBuffer) => unzipSync(new Uint8Array(bytes));
const json = (files: Record<string, Uint8Array>) => JSON.parse(strFromU8(files['project.json']!));
const convert = (bytes: ArrayBuffer) => normalizeImportProject(analyzeImportProject('传感器.mp', bytes), 'page1');

test('real CFZN gas project retains both sensor menus, empty comparison input and all original graph IDs', { skip: !realAvailable }, () => {
  const bytes = source(), input = entries(bytes), original = json(input).page1;
  const before = createHash('sha256').update(new Uint8Array(bytes)).digest('hex');
  const output = entries(convert(bytes)), project = json(output);
  assert.equal(project.device.deviceId, 'firebeetleEsp32E'); assert.deepEqual(project.deviceExtensions, ['mindplusCompat']);
  assert.equal(Object.keys(output).some(name => /thirdex|main\.ts|libraries\.zip/.test(name)), false, 'project plugin code is not shipped into the normalized archive');
  const oldBlocks = original.targets.flatMap((target: any) => Object.entries(target.blocks)), blocks = Object.assign({}, ...project.targets.map((target: any) => target.blocks));
  for (const [id, old] of oldBlocks as [string, any][]) {
    const block = blocks[id]; assert.ok(block, 'retained ID ' + id); assert.equal(block.next, old.next); assert.equal(block.parent, old.parent);
    assert.deepEqual(block.inputs, old.opcode === 'fireBeetleEsp32E.firebeetle_serial_send' ? { VALUE: old.inputs.STRING } : old.inputs, 'preserved input binding ' + id);
    if (old.opcode === 'cfzn-insensor-thirdex.GetSensorList') { assert.equal(block.opcode, 'mindplusCompat_GetSensorList'); assert.deepEqual(block.fields, { Sensor: ['MQ2', null], PIN: ['36', null] }); }
    if (old.opcode === 'operator_gt_equals') { assert.equal(block.opcode, 'mindplusCompat_greaterEqual'); assert.deepEqual(block.inputs.OPERAND2, [1, [10, '']], 'UI threshold stays empty'); }
  }
  for (const [index, target] of project.targets.entries()) {
    for (const kind of ['variables', 'strings', 'mcvariables']) for (const [id, value] of Object.entries(original.targets[index][kind] ?? {})) assert.deepEqual(target.variables[id], value, 'preserved variable ' + id);
    for (const key of ['lists', 'broadcasts']) assert.deepEqual(target[key], original.targets[index][key]);
    for (const asset of [...target.costumes, ...target.sounds]) assert.deepEqual(output[asset.md5ext], input[asset.md5ext]);
  }
  assert.deepEqual(JSON.parse(strFromU8(output['cfzn/editor.json']!)), { version: 1, codeMode: 'generated' });
  assert.equal(createHash('sha256').update(new Uint8Array(bytes)).digest('hex'), before);
  // Explicit derived boundary: preserve the real input graph while selecting
  // the independently verified 3037 less-than-or-equal method.
  const less = entries(bytes), lessProject = json(less);
  const comparison = lessProject.page1.targets.flatMap((target: any) => Object.values(target.blocks)).find((block: any) => block.opcode === 'operator_gt_equals') as any;
  comparison.opcode = 'operator_lt_equals'; less['project.json'] = strToU8(JSON.stringify(lessProject));
  const convertedLess = json(entries(convert(zipSync(less).buffer as ArrayBuffer)));
  assert.ok(convertedLess.targets.some((target: any) => Object.values(target.blocks).some((block: any) => block.opcode === 'mindplusCompat_lessEqual')));
});

test('real extension audit rejects changed executable text but ignores its unused bundled library', { skip: !realAvailable }, () => {
  const files = entries(source());
  files['cfzn-insensor-thirdex/arduinoC/main.ts'] = strToU8(strFromU8(files['cfzn-insensor-thirdex/arduinoC/main.ts']!) + '\n// changed');
  assert.throws(() => convert(zipSync(files).buffer as ArrayBuffer), /不是已审阅的 0\.0\.1/);
  const libraryOnly = entries(source()); libraryOnly['cfzn-insensor-thirdex/arduinoC/libraries/libraries.zip'] = new Uint8Array([1, 2, 3]);
  assert.equal(json(entries(convert(zipSync(libraryOnly).buffer as ArrayBuffer))).deviceExtensions[0], 'mindplusCompat');
});

test('trusted compatibility definitions keep Sensor editable and evaluate each comparison input once with original text coercion', async () => {
  const Blockly: any = { Blocks: {}, Msg: { MINDPLUSCOMPAT_SENSOR: '读取 %1 模拟引脚 %2' }, Device: { getPinOptions: () => [['A0 / IO36', '36'], ['A1 / IO39', '39']] },
    Arduino: { ORDER_ATOMIC: 0, ORDER_RELATIONAL: 7, valueToCode: () => '' } };
  for (const kind of ['blocks', 'generator']) {
    const text = readFileSync(new URL(`../vendor/extensions/mindplusCompat/${kind}.js`, import.meta.url), 'utf8');
    const part = await import(`data:text/javascript;base64,${Buffer.from(moduleSource(text, kind)).toString('base64')}`); part.default(Blockly);
  }
  let definition: any; Blockly.Blocks.mindplusCompat_GetSensorList.init.call({ jsonInit: (value: unknown) => { definition = value; } });
  assert.deepEqual(definition.args0[0].options.map((option: string[]) => option[1]), ['LightSensor', 'rainSensor', 'MQ2']);
  assert.deepEqual(definition.args0[1].options(), [['A0 / IO36', '36'], ['A1 / IO39', '39']]);
  const getter = { getFieldValue: () => '36' }; assert.deepEqual(Blockly.Arduino.mindplusCompat_GetSensorList(getter), ['analogRead(36)', 0]);
  for (const [text, expected] of [['', '0'], ['12.5', '12.5'], ['hello', '"hello"']]) {
    const calls: string[] = [];
    Blockly.Arduino.valueToCode = (_block: unknown, name: string) => { calls.push(name); return name === 'OPERAND1' ? 'analogRead(36)' : JSON.stringify(text); };
    const code = Blockly.Arduino.mindplusCompat_greaterEqual({ getInputTargetBlock: (name: string) => ({ type: name === 'OPERAND1' ? 'mindplusCompat_GetSensorList' : 'text' }) });
    assert.deepEqual(code, [`analogRead(36) >= ${expected}`, 7]); assert.deepEqual(calls, ['OPERAND1', 'OPERAND2']);
    calls.length = 0;
    assert.deepEqual(Blockly.Arduino.mindplusCompat_lessEqual({ getInputTargetBlock: (name: string) => ({ type: name === 'OPERAND1' ? 'mindplusCompat_GetSensorList' : 'text' }) }), [`analogRead(36) <= ${expected}`, 7]);
    assert.deepEqual(calls, ['OPERAND1', 'OPERAND2']);
  }
});

test('source-only compatibility module persists as a module without changing executor module IDs and keeps board pin checks', () => {
  const ids = modules.map(module => module.extensionId);
  assert.deepEqual(buildModuleIds(ids), ['activateBuzzer', 'atomizer', 'pirSensor', 'flameSensor', 'raindropSensor', 'moreComments']);
  assert.ok(modules.find(module => module.extensionId === 'mindplusCompat')?.sourceOnly);
  assert.equal(modulePinOpcodes.mindplusCompat_GetSensorList, 'arduino_pin_readAnalogPin');
  assert.doesNotThrow(() => validateProjectExtensions({ programMode: 'upload', device: { deviceId: 'firebeetleEsp32E' }, deviceExtensions: ['mindplusCompat'] }, ['firebeetleEsp32E']));
  const target = new Map([['arduino_pin_readAnalogPin', { fields: new Map([['PIN', ['A0', 'A1']]]) }]]);
  assert.throws(() => assertControllerCompatible([{ blocks: { _blocks: { sensor: { opcode: 'mindplusCompat_GetSensorList', fields: { PIN: { value: '36' } } } } } }], 'arduino', 'arduino', target, 'Uno'), /引脚 36/);
});
