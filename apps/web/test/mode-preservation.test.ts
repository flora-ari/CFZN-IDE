import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import ts from 'typescript';
import { ModeController } from '../src/mode-controller.ts';
// @ts-expect-error The existing GUI hook helper is plain ESM.
import { patchOpenBlock } from '../scripts/openblock-hooks.mjs';

const archive = fileURLToPath(new URL('../../../.runtime/upstream/openblock-gui-0.1.0-prerelease.20250611102354.tgz', import.meta.url));
const original = execFileSync('tar', ['-xOf', archive, 'package/dist/openblock-gui.js'], { maxBuffer: 100 * 1024 * 1024 }).toString();
const patched = patchOpenBlock(original);
test('mode controls keep only the two mode buttons without a programming hardware settings entry', () => {
  const source = readFileSync(new URL('../src/mode-ui.ts', import.meta.url), 'utf8');
  const code = ts.transpileModule(source, { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS } }).outputText;
  const exported: any = {};
  new Function('exports', 'require', code)(exported, () => ({}));
  for (const editorMode of ['programming', 'upload']) {
    const views = exported.modeUi(() => ({ editorMode, disabledReason: '' }), () => ({ renderTools: () => { throw new Error('topbar must not render hardware settings'); } }));
    const html = renderToStaticMarkup(views.renderControls(React));
    assert.equal((html.match(/<button\b/g) || []).length, 2);
    assert.match(html, /编程模式/); assert.match(html, /上传模式/); assert.doesNotMatch(html, /编译|烧录|设置/);
  }
});
function nativeMethod(source: string, name: string, component?: string) {
  if (component) source = source.slice(source.indexOf('// CONCATENATED MODULE: ./src/' + component));
  const match = source.match(new RegExp(`value: (function ${name}\\([^]*?\\n    \\})`));
  assert.ok(match, name);
  return (integrated = true, document: unknown = {}) => new Function('window', 'document', 'code_generator_getGeneratorNameFromDeviceType', `return ${match[1]};`)(
    { CFZNOpenBlock: integrated ? {} : undefined, dispatchEvent() {} }, document, (type: string) => type === 'arduino' ? 'Arduino' : undefined);
}

test('the actual native header can open the existing controller library with a populated workspace', () => {
  const document = { querySelector: () => ({ childNodes: [{}, {}] }) };
  let opened = 0, rejected = 0;
  const receiver = { props: { onOpenDeviceLibrary: () => opened++, onWorkspaceIsNotEmpty: () => rejected++ } };
  nativeMethod(original, 'handleSelectDeviceMouseUp')(true, document).call(receiver);
  assert.equal(opened, 0); assert.equal(rejected, 1);
  nativeMethod(patched, 'handleSelectDeviceMouseUp')(true, document).call(receiver);
  assert.equal(opened, 1); assert.equal(rejected, 1);
  nativeMethod(patched, 'handleSelectDeviceMouseUp')(false, document).call(receiver);
  assert.equal(rejected, 2, 'the upstream standalone path keeps its own rules');
});

test('the actual native code view waits for a selected-device generator without hiding genuine generation failures', () => {
  const receiver: any = { props: { deviceId: null, deviceType: null }, ScratchBlocks: {}, workspace: {} };
  assert.match(nativeMethod(original, 'workspaceToCode')().call(receiver), /workspaceToCode/);
  const generate = nativeMethod(patched, 'workspaceToCode')();
  assert.equal(generate.call(receiver), '');
  receiver.props = { deviceId: 'arduinoUno', deviceType: 'arduino' }; assert.equal(generate.call(receiver), '');
  receiver.ScratchBlocks.Arduino = { workspaceToCode: (workspace: unknown) => { assert.equal(workspace, receiver.workspace); return 'native code'; } };
  assert.equal(generate.call(receiver), 'native code');
  receiver.ScratchBlocks.Arduino.workspaceToCode = () => { throw new Error('unsupported opcode'); };
  assert.equal(generate.call(receiver), 'unsupported opcode');
});

test('the actual native mode lifecycle preserves manual text and still clears obsolete generated errors', () => {
  for (const locked of [false, true]) {
    let value = '// existing manual source', updates = 0;
    const receiver = { _programMode: false, _renderedToolboxXML: '', props: { isRealtimeMode: true, isVisible: false, stageSize: 'large',
      isCodeEditorLocked: locked, onSetCodeEditorValue: (text: string) => { value = text; } }, onProgramModeUpdate: () => { updates++; } };
    nativeMethod(patched, 'componentDidUpdate', 'containers/blocks.jsx')().call(receiver,
      { isVisible: false, stageSize: 'large', isCodeEditorLocked: locked });
    assert.equal(value, locked ? '' : '// existing manual source'); assert.equal(updates, 1);
  }
});

test('interactive mode guards run before stopping scripts and a rejected native setter is reported as failure', async () => {
  let mode = true, stopped = 0, changed = 0, issue = '主板未选择；串口未选择';
  const vm = { stopAll: () => stopped++, runtime: { isRealtimeMode: () => mode, setRealtimeMode: () => {} } };
  const controls = new ModeController(vm, () => ({}), () => '', () => changed++, () => issue);
  await controls.chooseMode('upload'); assert.equal(stopped, 0); assert.equal(mode, true); assert.equal(controls.error, issue);
  issue = ''; const previous = globalThis.window; (globalThis as any).window = { dispatchEvent() {} };
  try { await controls.chooseMode('upload'); assert.equal(stopped, 1); assert.match(controls.error, /模式切换未完成。/); assert.equal(changed, 0); }
  finally { (globalThis as any).window = previous; }
});

test('the actual external runtime mode wrapper guards native interactions while restoration and internal registration bypass it', () => {
  const source = readFileSync(new URL('../src/extensions/adapter.ts', import.meta.url), 'utf8');
  const start = source.indexOf('  runtime.setRealtimeMode = (realtime: boolean) => {');
  const end = source.indexOf('\n  vm.saveProjectSb3', start);
  const statement = source.slice(start, end).replace('(realtime: boolean)', '(realtime)');
  let calls = 0, checks = 0;
  const env: any = { restoring: 0, internal: 0, status: { busy: false }, publish() {}, changed() {},
    runtime: { isRealtimeMode: () => true }, rawMode: () => { calls++; }, options: { modeChangeIssue: () => { checks++; return '串口未选择'; } } };
  new Function('env', `with(env) { ${statement} }`)(env);
  env.runtime.setRealtimeMode(false); assert.equal(calls, 0); assert.equal(checks, 1);
  env.restoring = 1; env.runtime.setRealtimeMode(false); assert.equal(calls, 1); assert.equal(checks, 1);
  env.restoring = 0; env.internal = 1; env.runtime.setRealtimeMode(false); assert.equal(calls, 2); assert.equal(checks, 1);
});
