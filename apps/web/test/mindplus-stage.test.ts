import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import ts from 'typescript';
import { unzipSync, zipSync, strFromU8, strToU8 } from 'fflate';
import { nativeStageBlocks, normalizeNativeStageBlock, normalizeNativeStageMonitor } from '../src/compat/native-stage-catalog.ts';
import { analyzeImportProject, normalizeImportProject } from '../src/project-import.ts';

const json = (value: Uint8Array) => JSON.parse(strFromU8(value));
const base = () => unzipSync(readFileSync(new URL('../../../.runtime/mindplus-import-20261207/samples/community-uno-blink.mp', import.meta.url)));
const block = (opcode: string, fields = {}, inputs = {}) => ({ opcode, next: null, parent: null, inputs, fields, shadow: false, topLevel: true, x: 64, y: 64 });
const archive = (blocks: Record<string, any>, monitors: any[] = [], extensions: string[] = []) => {
  const files = base(), root = json(files['project.json']!); root.pageIndex = 0;
  root.page0.extensions = extensions; root.page0.monitors = monitors;
  root.page0.targets.forEach((target: any) => { target.blocks = {}; });
  root.page0.targets.find((target: any) => !target.isStage).blocks = blocks;
  files['project.json'] = strToU8(JSON.stringify(root)); return zipSync(files).buffer as ArrayBuffer;
};
const convert = (input: ArrayBuffer) => json(unzipSync(new Uint8Array(normalizeImportProject(analyzeImportProject('derived.mp', input), 'page0')))['project.json']!);

test('exact stage catalog agrees with the independently extracted Mind+ 346 mapping and pinned native ABI', () => {
  const source = readFileSync(new URL('../../../.runtime/mindplus-full-20261207/v2/units/101e34f7c26fb9dfb65d.js', import.meta.url), 'utf8');
  const pairs = [...source.matchAll(/"([^"\n]+)":\s*{\s*opcode:\s*"([^"\n]+)"/g)].filter(match => /^(music|pen|videoSensing|translate|text2speech)\./.test(match[2]!));
  assert.equal(pairs.length, 40);
  assert.deepEqual(nativeStageBlocks.map(spec => [spec.source, spec.opcode]).sort(), pairs.map(match => [match[2], match[1]]).sort());
  const map = JSON.parse(execFileSync('tar', ['-xOf', new URL('../../../.runtime/upstream/openblock-gui-0.1.0-prerelease.20250611102354.tgz', import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1'), 'package/dist/openblock-gui.js.map'], { maxBuffer: 160 * 1024 * 1024 }).toString());
  for (const extension of ['music', 'pen', 'videoSensing', 'translate', 'text2speech']) {
    const suffix = `/openblock-vm/src/extensions/scratch3_${extension === 'videoSensing' ? 'video_sensing' : extension}/index.js`;
    const text = map.sourcesContent[map.sources.findIndex((path: string) => path.endsWith(suffix))];
    const file = ts.createSourceFile('native.js', text, ts.ScriptTarget.Latest, true, ts.ScriptKind.JS);
    const native = new Map<string, string[]>();
    const visit = (node: ts.Node) => {
      if (ts.isObjectLiteralExpression(node)) {
        const properties = node.properties.filter(ts.isPropertyAssignment), opcode = properties.find(prop => prop.name.getText(file) === 'opcode')?.initializer;
        if (opcode && ts.isStringLiteralLike(opcode)) {
          const args = properties.find(prop => prop.name.getText(file) === 'arguments')?.initializer;
          native.set(opcode.text, args && ts.isObjectLiteralExpression(args) ? args.properties.map(prop => prop.name!.getText(file)) : []);
        }
      }
      ts.forEachChild(node, visit);
    }; visit(file);
    for (const spec of nativeStageBlocks.filter(spec => spec.extension === extension && !spec.menu)) assert.deepEqual(spec.inputs, native.get(spec.opcode.slice(extension.length + 1)), spec.opcode);
  }
});

test('derived import uses native stage dependencies, canonical monitor identity, and exact TTS/color field conversion', () => {
  const source = archive({ down: block('pen.penDown'), voice: block('text2speech.setVoice', { VOICE: ['ALTO', null] }),
    color: block('pen.setPenColorToColor', { COLOR: ['#12ab34', null] }), tempo: block('music.getTempo'),
    touching: block('event_whentouchingobject', {}, { TOUCHINGOBJECTMENU: [1, 'edge'] }),
    edge: { ...block('event_touchingobjectmenu', { TOUCHINGOBJECTMENU: ['_edge_', null] }), parent: 'touching', shadow: true, topLevel: false } },
  [{ id: 'music.getTempo', opcode: 'music.getTempo', params: {}, visible: true, x: 11, y: 22 }]);
  const before = new Uint8Array(source).slice(), result = convert(source), blocks = result.targets.find((target: any) => !target.isStage).blocks;
  assert.deepEqual(new Uint8Array(source), before); assert.deepEqual(result.extensions.sort(), ['music', 'pen', 'text2speech']);
  assert.equal(blocks.down.opcode, 'pen_penDown'); assert.equal(blocks.voice.opcode, 'text2speech_setVoice');
  const menu = blocks[blocks.voice.inputs.VOICE[1]]; assert.equal(menu.opcode, 'text2speech_menu_voices'); assert.deepEqual(menu.fields, { voices: ['ALTO', null] }); assert.equal(menu.parent, 'voice');
  const color = blocks[blocks.color.inputs.COLOR[1]]; assert.equal(color.opcode, 'colour_picker'); assert.deepEqual(color.fields.COLOUR, ['#12ab34', null]);
  assert.deepEqual(blocks.touching.inputs, { TOUCHINGOBJECTMENU: [1, 'edge'] });
  assert.deepEqual(result.monitors[0], { id: 'music_getTempo', opcode: 'music_getTempo', params: {}, visible: true, x: 11, y: 22 });
});

test('stage ABI rejects unknown methods, parameters, enum values, mutation, conflicts and upload use', () => {
  for (const value of [block('pen.unknown'), block('pen.penDown', { EXTRA: ['1', null] }), block('pen.penDown', {}, { EXTRA: [1, [10, 'x']] }),
    { ...block('pen.penDown'), mutation: { tagName: 'mutation', children: [], unknown: 'x' } },
    block('music.menu.DRUM', { DRUM: ['999', null] }), block('text2speech.setVoice', { VOICE: ['unknown', null] }),
    block('text2speech.setVoice', { VOICE: ['ALTO', null] }, { VOICE: [1, [10, 'TENOR']] }), block('pen.setPenColorToColor', { COLOR: ['red', null] })]) assert.throws(() => convert(archive({ bad: value })), /当前项目保持不变/);
  assert.throws(() => normalizeNativeStageBlock(block('pen.penDown'), {}, 'upload'), /实时舞台/);
  assert.throws(() => normalizeNativeStageMonitor({ opcode: 'pen.penDown', params: {} }, 'realtime'), /监视器/);
  assert.throws(() => normalizeNativeStageMonitor({ opcode: 'videoSensing.videoOn', params: { ATTRIBUTE: 'invalid', SUBJECT: 'Stage' } }, 'realtime'), /菜单/);
  assert.throws(() => convert(archive({ fake: block('motion_scroll_right') })), /motion_scroll_right/);
  assert.throws(() => convert(archive({ fake: block('looks_changestretchby') })), /looks_changestretchby/);
});

test('canonical entries keep graph IDs and reporter inputs; derived mode does not broaden versioned or hardware namespaces', () => {
  const result = convert(archive({ tempo: block('music_setTempo', {}, { TEMPO: [3, 'getter', [4, '60']] }), getter: { ...block('music_getTempo'), parent: 'tempo', topLevel: false } }));
  const blocks = result.targets.find((target: any) => !target.isStage).blocks;
  assert.deepEqual(blocks.tempo.inputs, { TEMPO: [3, 'getter', [4, '60']] }); assert.equal(blocks.getter.parent, 'tempo');
  for (const opcode of ['legoev3.beep', 'makeymakey.whenMakeyKeyPressed', 'ext-DFRobot-pen@0.0.1_penDown']) assert.throws(() => convert(archive({ bad: block(opcode) })), /暂不支持/);
});

test('actual bundled video example retains the supported ABI and still refuses its unrelated microbit hardware', () => {
  const path = 'D:/Mind+/examples/microbit/Scratch/09.帮助女巫.sb3', bytes = readFileSync(path), root = json(unzipSync(bytes)['project.json']!);
  let count = 0;
  for (const target of root.page0.targets) {
    const copy = structuredClone(target.blocks);
    for (const [id, old] of Object.entries(target.blocks) as [string, any][]) if (old.opcode.startsWith('videoSensing.')) {
      assert.equal(normalizeNativeStageBlock(copy[id], copy, 'realtime')?.extension, 'videoSensing');
      assert.deepEqual(copy[id].inputs, old.inputs); assert.deepEqual(copy[id].fields, old.fields); count++;
    }
  }
  assert.equal(count, 17);
  assert.throws(() => normalizeImportProject(analyzeImportProject('original.sb3', bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) as ArrayBuffer), 'page0'), /microbit/);
});
