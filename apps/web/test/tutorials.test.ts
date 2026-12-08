import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { brandMessages } from '../src/branding.ts';
// @ts-expect-error The pinned GUI preparation helpers are shared plain Node ESM.
import { patchOpenBlock } from '../scripts/openblock-hooks.mjs';
// @ts-expect-error The resource ownership helper is shared plain Node ESM.
import { tutorialAssetExclusions } from '../scripts/tutorial-assets.mjs';

const archive = fileURLToPath(new URL('../../../.runtime/upstream/openblock-gui-0.1.0-prerelease.20250611102354.tgz', import.meta.url));
const original = execFileSync('tar', ['-xOf', archive, 'package/dist/openblock-gui.js'], { maxBuffer: 100 * 1024 * 1024 }).toString();
const patched = patchOpenBlock(original);

test('the actual empty catalog/page retains its close route and title without old tags, search or URL/image loading', () => {
  const header = '/* 160 */\n/***/ (function(module, __webpack_exports__, __webpack_require__) {';
  const body = patched.slice(patched.indexOf(header) + header.length, patched.indexOf('\n/***/ }),\n/* 161 */', patched.indexOf(header)));
  const exported: Record<string, unknown> = {};
  new Function('module', '__webpack_exports__', '__webpack_require__', body)({}, exported, () => { throw new Error('Empty catalog cannot import images.'); });
  assert.deepEqual(exported.a, {});
  const hook = patched.slice(patched.indexOf('if (window.CFZNOpenBlock) return this.props.visible ? window.CFZNOpenBlock.renderCases'), patched.indexOf('var decksLibraryThumbnailData = '));
  let rendered = 0;
  const nativeProps = { visible: true };
  const hooked = new Function('window', 'external_react_default', 'library_library', hook);
  const window = { CFZNOpenBlock: { renderCases: (_react: unknown, library: unknown, props: unknown) => { rendered++; assert.equal(library, 'NativeLibrary'); assert.equal(props, nativeProps); return 'cases-view'; } } };
  assert.equal(hooked.call({ props: nativeProps }, window, { a: {} }, 'NativeLibrary'), 'cases-view');
  assert.equal(hooked.call({ props: { visible: false } }, window, { a: {} }, 'NativeLibrary'), null); assert.equal(rendered, 1);
  const start = patched.indexOf('var decksLibraryThumbnailData = ');
  const render = new Function('decks', 'external_react_default', 'library_library', 'tutorial_tags', 'tips_library_messages',
    patched.slice(start, patched.indexOf('\n    }\n  }]);\n\n  return TipsLibrary;', start)));
  let closed = false;
  const onClose = () => { closed = true; };
  const messages = brandMessages({ 'gui.menuBar.tutorialsLibrary': '教程', 'gui.tipsLibrary.tutorials': '选择一个教程' }, 'zh-cn');
  const props = render.call({ props: { visible: true, onRequestClose: onClose, intl: { formatMessage: () => messages['gui.tipsLibrary.tutorials'] } } },
    exported, { a: { createElement: (_type: unknown, value: unknown) => value } }, 'Library', [], { libraryTitle: {} });
  assert.deepEqual(props.data, []); assert.equal(props.tags, undefined); assert.equal(props.filterable, false);
  assert.equal(props.id, 'tipsLibrary'); assert.equal(props.title, '选择一个案例');
  props.onRequestClose(); assert.equal(closed, true); assert.equal(messages['gui.menuBar.tutorialsLibrary'], '案例');
  const detect = new Function(`${patched.match(/var detectTutorialId = [^\n]+/)[0]}; return detectTutorialId;`)();
  for (const tutorial of ['getStarted', 'name', 'all', ['getStarted'], undefined]) assert.equal(detect({ tutorial }), null);
  const loadImages = new Function(`${patched.match(/var loadImageData = [^\n]+/)[0]}; return loadImageData;`)();
  for (const locale of ['en', 'zh-cn', 'zh-tw', 'fr']) assert.equal(loadImages(locale), undefined);
});

test('resource exclusion follows exact source ownership, retaining shared files and non-tutorial chunks', () => {
  const image = (id: string) => `module.exports = "/static/assets/${id.repeat(32)}.png";`;
  const root = 'webpack://GUI/./src/lib/libraries/decks/';
  const main = { sources: [root + 'a.png', root + 'b.png', 'webpack://GUI/./src/lib/assets/shared.png'], sourcesContent: [image('a'), image('b'), image('b')] };
  const chunks = [
    { name: 'zh_CN-steps.js.map', map: { sources: [root + 'zh_CN-steps.js', root + 'c.png'], sourcesContent: ['', image('c')] } },
    { name: 'editor.js.map', map: { sources: ['webpack://GUI/./src/editor.js'], sourcesContent: [''] } },
  ];
  assert.deepEqual([...tutorialAssetExclusions(main, chunks)].sort(), [
    `assets/${'a'.repeat(32)}.png`, `assets/${'c'.repeat(32)}.png`, 'chunks/zh_CN-steps.js', 'chunks/zh_CN-steps.js.map',
  ]);
});
