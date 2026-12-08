import assert from 'node:assert/strict';
import { readFileSync, mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { resolve, sep } from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import ts from 'typescript';
import { patchOpenBlock } from './openblock-hooks.mjs';

const root = new URL('../../../', import.meta.url);
const read = path => readFileSync(new URL(path, root), 'utf8');
const archive = fileURLToPath(new URL('.runtime/upstream/openblock-gui-0.1.0-prerelease.20250611102354.tgz', root));
const original = execFileSync('tar', ['-xOf', archive, 'package/dist/openblock-gui.js'], { maxBuffer: 100 * 1024 * 1024 }).toString();
let gui = patchOpenBlock(original);
const marker = '// EXTERNAL MODULE: ./src/components/cards/card.css';
assert.equal(gui.split(marker).length, 2);
// Test-only exports inside the GUI module; no VM factories or shipped files are rewritten.
gui = gui.replace(marker, `window.__caseNative = { TipsLibrary: tips_library, Library: library_library, React: external_react_default.a,
  Provider: react_redux_es.a, IntlProvider: index_es.b };\n${marker}`);
const compiled = ts.transpileModule(read('apps/web/src/case-library.ts'), { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS } }).outputText;
const messagesStart = original.indexOf('var editor_msgs = (') + 'var editor_msgs = ('.length;
const branding = {};
new Function('exports', ts.transpileModule(read('apps/web/src/branding.ts'), { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS } }).outputText)(branding);
const messages = branding.brandMessages(JSON.parse(original.slice(messagesStart, original.indexOf('\n});', messagesStart) + 2))['zh-cn'], 'zh-cn');
const expectError = process.argv.includes('--expect-description-error');
const catalogArg = process.argv.find(value => value.startsWith('--catalog='));
const suppliedCatalog = catalogArg ? JSON.parse(readFileSync(catalogArg.slice(10), 'utf8')) : null;
const layoutArg = process.argv.find(value => value.startsWith('--layout-output='));
const layoutOutput = layoutArg && resolve(layoutArg.slice('--layout-output='.length));
if (layoutOutput) {
  assert.ok(layoutOutput.startsWith(fileURLToPath(new URL('apps/web/', root))));
  mkdirSync(layoutOutput, { recursive: true });
}
const manifest = suppliedCatalog && JSON.parse(read('.runtime/case-import-20261203/collected/manifest.json'));
const coverFiles = new Map((manifest?.items || []).map(item => [item.id, new URL('.runtime/case-import-20261203/collected/' + item.coverFile, root)]));
const shapeCover = index => {
  const [width, height, name, color] = [[600, 300, 'LANDSCAPE 2:1', '#dceafa'], [240, 480, 'PORTRAIT 1:2', '#fae8d6'], [360, 360, 'SQUARE 1:1', '#e1f2df']][index];
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><rect x="2" y="2" width="${width - 4}" height="${height - 4}" fill="${color}" stroke="#35516b" stroke-width="4"/><circle cx="${width / 2}" cy="${height / 2}" r="${Math.min(width, height) / 4}" fill="#fff" stroke="#35516b" stroke-width="4"/><path d="M0 0L${width} ${height}M${width} 0L0 ${height}" stroke="#35516b" stroke-width="2"/><text x="50%" y="92%" text-anchor="middle" font-family="sans-serif" font-size="${Math.min(width, height) / 12}">${name}</text></svg>`;
};
const browser = await chromium.launch({ channel: 'msedge', headless: true });
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  const pageErrors = [];
  page.on('pageerror', error => pageErrors.push(error.message));
  await page.route('**/*', route => {
    if (route.request().resourceType() === 'document') return route.fulfill({ contentType: 'text/html', body: '<!doctype html><html><body><div id="app"></div></body></html>' });
    if (route.request().resourceType() === 'image') {
      const shape = new URL(route.request().url()).pathname.match(/^\/layout-shape-(\d)\.svg$/);
      if (shape) return route.fulfill({ contentType: 'image/svg+xml', body: shapeCover(Number(shape[1])) });
      const id = new URL(route.request().url()).pathname.match(/\/cases\/([^/]+)\/cover$/)?.[1];
      const file = coverFiles.get(id);
      if (file) return route.fulfill({ contentType: file.pathname.endsWith('.jpg') ? 'image/jpeg' : 'image/png', body: readFileSync(file) });
      const asset = new URL('apps/web/public/openblock/static/assets/' + new URL(route.request().url()).pathname.split('/').at(-1), root);
      if (existsSync(asset)) return route.fulfill({ contentType: asset.pathname.endsWith('.svg') ? 'image/svg+xml' : 'image/png', body: readFileSync(asset) });
      return route.fulfill({ contentType: 'image/svg+xml', body: shapeCover(2) });
    }
    return route.abort();
  });
  await page.goto('https://case-runtime.invalid/');
  for (const name of ['react', 'react-dom']) {
    const file = fileURLToPath(new URL(`.runtime/upstream/${name}-16.14.0.tgz`, root));
    await page.addScriptTag({ content: execFileSync('tar', ['-xOf', file, `package/umd/${name}.production.min.js`]).toString() });
  }
  await page.evaluate(() => { window.react = window.React; window['react-dom'] = window.ReactDOM; });
  await page.addScriptTag({ content: gui });
  await page.addStyleTag({ content: read('apps/web/src/extensions/library.css') + read('apps/web/src/case-library.css') });
  await page.evaluate(({ compiled, messages, suppliedCatalog }) => {
    const Native = window.__caseNative, R = Native.React;
    window.__caseRuntime = { version: R.version, sameReact: R === window.React, errors: [], opens: [], actions: [], reads: 0, hookCalls: 0 };
    const result = window.__caseRuntime;
    const exports = {};
    new Function('exports', 'require', compiled)(exports, id => { throw new Error('Unexpected integration dependency: ' + id); });
    const version = 'a'.repeat(64);
    const catalog = suppliedCatalog || { schemaVersion: 1, version,
      categories: ['math', 'language', 'science', 'music', 'games', 'animation'].map((id, order) => ({ id, order, name: ['数学', '语文', '科学', '音乐', '游戏', '动画'][order] })),
      items: ['local-one', 'scratch-two'].map((id, index) => ({ id, title: index ? '单版本案例' : '普通答案案例', description: index ? '' : '实际原生卡片的非空说明', categoryIds: [index ? 'games' : 'math'],
        coverUrl: `/api/v1/cases/${id}/cover?v=${version}`, availability: 'ready', defaultVariantId: 'normal',
        variants: (index ? ['normal'] : ['normal', 'answer']).map(id => ({ id, label: id === 'normal' ? '普通版' : '答案版', fileName: id + '.sb3', availability: 'ready',
          archive: { url: '/controlled-fixture', format: 'sb3', contentType: 'application/octet-stream', sizeBytes: 1, sha256: 'b'.repeat(64) } })),
        sources: [{ kind: index ? 'scratch' : 'local', title: '实际来源署名', url: 'https://example.invalid/source', authors: [{ name: '作者', url: 'https://example.invalid/author' }],
          license: { name: 'CC BY-SA', url: 'https://example.invalid/license', notice: '原始许可说明' } }] })) };
    const model = new exports.CaseLibraryModel({ catalog: async () => { result.reads++; return catalog; } }, async input => { result.opens.push(input); return result.nextOutcome || { outcome: 'cancelled' }; });
    window.__caseModel = model;
    const render = exports.makeCaseLibraryRenderer(model, () => false);
    window.CFZNOpenBlock = { renderCases: (react, library, props) => {
      if (react !== R || library !== Native.Library) throw new Error('Native integration arguments changed.');
      result.hookCalls++; return render(react, library, props);
    } };
    let state = { locales: { isRtl: false }, scratchGui: { modals: { tipsLibrary: true }, projectState: { projectId: '0' } } };
    const listeners = new Set();
    const store = { getState: () => state, subscribe: fn => { listeners.add(fn); return () => listeners.delete(fn); }, dispatch: action => {
      result.actions.push(action.type);
      if (action.type === 'scratch-gui/modals/CLOSE_MODAL') {
        state = { ...state, scratchGui: { ...state.scratchGui, modals: { tipsLibrary: false } } };
        listeners.forEach(fn => fn());
      }
      if (action.type === 'scratch-gui/modals/OPEN_MODAL') {
        state = { ...state, scratchGui: { ...state.scratchGui, modals: { tipsLibrary: true } } }; listeners.forEach(fn => fn());
      }
      return action;
    } };
    window.__caseStore = store;
    class Boundary extends R.Component {
      state = { failed: false };
      componentDidCatch(error, info) { result.errors.push({ message: error.message, stack: info.componentStack }); this.setState({ failed: true }); }
      render() { return this.state.failed ? R.createElement('div', { id: 'case-error' }, 'GUI boundary') : this.props.children; }
    }
    window.GUI.setAppElement(document.getElementById('app'));
    window.ReactDOM.render(R.createElement(Boundary, null,
      R.createElement(Native.Provider, { store }, R.createElement(Native.IntlProvider, { locale: 'zh-cn', defaultLocale: 'zh-cn', messages }, R.createElement(Native.TipsLibrary)))), document.getElementById('app'));
  }, { compiled, messages, suppliedCatalog });
  if (expectError) {
    await page.waitForSelector('#case-error');
    const result = await page.evaluate(() => window.__caseRuntime);
    assert.match(result.errors[0]?.message ?? '', /#31|Objects are not valid as a React child/);
    console.log(JSON.stringify({ reproduced: true, ...result }, null, 2));
  } else {
    const cards = page.locator('[data-cfzn-library-card^="case-"]');
    const count = suppliedCatalog?.items.length || 2;
    const pair = suppliedCatalog?.items.find(item => item.defaultVariantId === 'normal' && item.variants.some(variant => variant.id === 'answer')) || { id: 'local-one' };
    const single = suppliedCatalog?.items.find(item => item.availability === 'ready' && item.variants.length === 1) || { id: 'scratch-two' };
    await cards.first().waitFor(); assert.equal(await cards.count(), count);
    const layouts = [];
    const measure = async (name, width, height, { shapes = false, expectedCount = count } = {}) => {
      await page.setViewportSize({ width, height });
      await page.evaluate(async () => {
        const grid = document.querySelector('[class*="library_library-scroll-grid_"]');
        if (grid) grid.scrollTop = 0;
        await Promise.all([...document.querySelectorAll('[data-cfzn-library-card^="case-"] img')].map(image => image.decode().catch(() => {})));
        await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      });
      const geometry = await page.evaluate(() => {
        const rect = element => { const r = element.getBoundingClientRect(); return { x: r.x, y: r.y, width: r.width, height: r.height, right: r.right, bottom: r.bottom }; };
        const items = [...document.querySelectorAll('[data-cfzn-library-card^="case-"]')].map(card => {
          const image = card.querySelector('img'), footer = card.querySelector('.cfzn-case-footer');
          const title = card.querySelector('[class*="library-item_library-item-name"]');
          const description = card.querySelector('[class*="library-item_featured-description"]');
          const style = getComputedStyle(card);
          return { id: card.dataset.cfznLibraryCard, card: rect(card), cover: rect(image.parentElement), image: rect(image), title: rect(title), description: rect(description), footer: rect(footer), details: rect(footer.querySelector('summary')), imageFit: getComputedStyle(image).objectFit, imagePosition: getComputedStyle(image).objectPosition, natural: [image.naturalWidth, image.naturalHeight], flexBasis: style.flexBasis, margin: style.margin, loaded: image.complete && image.naturalWidth > 1 };
        });
        return { viewport: [innerWidth, innerHeight], documentWidth: document.documentElement.scrollWidth, items };
      });
      assert.equal(geometry.items.length, expectedCount);
      for (const item of geometry.items) {
        assert.equal(item.card.width, Math.min(300, geometry.items[0].card.width));
        assert.equal(item.card.height, 336, item.id + ' card height');
        assert.equal(item.cover.height, 168); assert.equal(item.image.height, 168);
        assert.equal(item.title.height, 40); assert.equal(item.description.height, 36);
        assert.equal(item.footer.height, 64); assert.equal(item.footer.bottom, item.card.bottom - 2);
        assert.equal(item.details.y - item.card.y, 306, item.id + ' details alignment');
        assert.equal(item.imageFit, 'contain'); assert.equal(item.imagePosition, '50% 50%'); assert.ok(item.loaded, item.id + ' actual cover loaded');
        assert.equal(item.flexBasis, '300px'); assert.equal(item.margin, '8px');
        assert.ok(item.card.x >= 0 && item.card.right <= width, item.id + ' horizontal fit');
      }
      assert.ok(geometry.documentWidth <= width);
      const firstRow = geometry.items.filter(item => item.card.y === geometry.items[0].card.y);
      const compact = { name, viewport: geometry.viewport, cards: expectedCount, columns: firstRow.length, card: geometry.items[0].card, cover: geometry.items[0].cover, footer: geometry.items[0].footer, imageFixtures: shapes ? geometry.items.slice(0, 3).map(item => item.natural) : 'real collected covers', allCardsSameSize: true, noHorizontalOverflow: true };
      await page.screenshot({ path: layoutOutput + sep + name + '.png' });
      layouts.push(compact);
    };
    if (layoutOutput) {
      assert.equal(count, 192, 'layout acceptance uses the full published catalog');
      await measure('desktop-real-1280', 1280, 720);
      await measure('desktop-real-1920', 1920, 910);
      await measure('narrow-real-375', 375, 720);
      await measure('narrow-real-320', 320, 640);
      await page.setViewportSize({ width: 1280, height: 720 });
      await page.getByRole('button', { name: '数学', exact: true }).click();
      const mathCount = suppliedCatalog.items.filter(item => item.categoryIds.includes('math')).length;
      await measure('desktop-math-real-1280', 1280, 720, { expectedCount: mathCount });
      await measure('narrow-math-real-375', 375, 720, { expectedCount: mathCount });
      await measure('narrow-math-real-375-tall', 375, 910, { expectedCount: mathCount });
      await page.setViewportSize({ width: 1280, height: 720 });
      await page.getByRole('button', { name: '所有', exact: true }).click();
      // Test-only short Chinese text and deliberate long-title/unbroken-word boundaries.
      // The published catalog and product renderer are not rewritten or translated here.
      await page.evaluate(() => {
        const model = window.__caseModel;
        model.catalog = { ...model.catalog, items: model.catalog.items.map((item, i) => i < 3 ? { ...item, coverUrl: `/layout-shape-${i}.svg`, title: ['横幅封面：学习坐标和角色运动', '竖幅封面：超长标题换行边界ABCDEFGHIJKLMNOPQRSTUVWXYZABCDEFGHIJKLMNOPQRSTUVWXYZ', '方形封面：通过事件控制角色完成挑战'][i], description: ['通过改变坐标，让角色沿指定方向移动。', '使用按键控制角色，观察位置与舞台的关系。', '组合事件和循环，完成互动挑战。'][i] } : item) };
        model.changed();
      });
      await measure('desktop-shapes-chinese-1280', 1280, 720, { shapes: true });
      await measure('narrow-shapes-chinese-375', 375, 720, { shapes: true });
      await page.setViewportSize({ width: 1280, height: 720 });
      const longest = suppliedCatalog.items.reduce((previous, item) => item.description.length > previous.description.length ? item : previous);
      const longCard = page.locator(`[data-cfzn-library-card="case-${longest.id}"]`);
      await longCard.scrollIntoViewIfNeeded();
      const before = await longCard.boundingBox();
      await longCard.locator('summary').focus();
      await longCard.locator('summary').press('Enter');
      const after = await longCard.boundingBox();
      const panel = await longCard.locator('details').evaluate(element => ({ rect: element.getBoundingClientRect().toJSON(), scrollHeight: element.scrollHeight, clientHeight: element.clientHeight, overflow: getComputedStyle(element).overflowY }));
      assert.deepEqual(after, before, 'opening details cannot change card geometry');
      assert.ok(panel.rect.height <= 298); assert.ok(panel.rect.y >= after.y && panel.rect.bottom <= after.y + after.height);
      assert.equal(panel.overflow, 'auto'); assert.ok(panel.scrollHeight >= panel.clientHeight);
      if (longest.description.length > 512) assert.ok(panel.scrollHeight > panel.clientHeight, 'long details scroll internally');
      await page.screenshot({ path: layoutOutput + sep + 'desktop-expanded-details.png' });
      await longCard.locator('summary').press('Enter');
      await page.evaluate(async () => window.__caseModel.refresh());
      await cards.first().waitFor();
      await page.locator('[class*="library_library-scroll-grid_"]').evaluate(grid => { grid.scrollTop = 0; });
      writeFileSync(layoutOutput + sep + 'layout.json', JSON.stringify({ nativeBaseline: { width: 300, margin: 8, height: 'auto', imageHeight: 'intrinsic' }, catalogVersion: suppliedCatalog.version, layouts, detailPanel: panel, boundary: 'Isolated headless Edge, pinned GUI/React16.14, real 192 catalog and collected covers; three shape/Chinese fixtures are validation only; project-open callback is a substitute, no case execution.' }, null, 2));
    }
    assert.equal(await page.getByRole('button', { name: '数学', exact: true }).count(), 1);
    await page.getByRole('button', { name: '数学', exact: true }).click(); assert.equal(await cards.count(), suppliedCatalog?.items.filter(item => item.categoryIds.includes('math')).length ?? 1);
    await page.getByRole('button', { name: '所有', exact: true }).click(); assert.equal(await cards.count(), count);
    await page.locator(`[data-cfzn-library-card="case-${pair.id}"] .cfzn-card-select`).click();
    await page.waitForFunction(() => window.__caseRuntime.opens.length === 1);
    await page.locator(`[data-cfzn-library-card="case-${pair.id}"] select`).selectOption('answer');
    await page.waitForFunction(() => window.__caseRuntime.opens.length === 2);
    await page.evaluate(() => { window.__caseRuntime.nextOutcome = { outcome: 'opened' }; });
    await page.locator(`[data-cfzn-library-card="case-${single.id}"] .cfzn-card-select`).click();
    await page.waitForFunction(() => window.__caseRuntime.actions.includes('scratch-gui/modals/CLOSE_MODAL'));
    await page.evaluate(() => window.__caseStore.dispatch({ type: 'scratch-gui/modals/OPEN_MODAL', modal: 'tipsLibrary' }));
    await cards.first().waitFor(); assert.equal(await cards.count(), count);
    const result = await page.evaluate(() => window.__caseRuntime);
    assert.equal(result.version, '16.14.0'); assert.equal(result.sameReact, true); assert.equal(result.reads, layoutOutput ? 3 : 2);
    assert.deepEqual(result.errors, []); assert.deepEqual(pageErrors, []);
    assert.deepEqual(result.opens.map(input => input.variantId), ['normal', 'answer', single.defaultVariantId || 'normal']);
    assert.equal(result.opens.length, 3);
    if (layoutOutput) {
      const record = JSON.parse(readFileSync(layoutOutput + sep + 'layout.json', 'utf8'));
      writeFileSync(layoutOutput + sep + 'layout.json', JSON.stringify({ ...record, result: 'PASS', runtime: result }, null, 2));
    }
    console.log(JSON.stringify({ result: 'PASS', layoutOutput, layoutChecks: layouts.map(({ name, cards, columns }) => ({ name, cards, columns })), ...result }, null, 2));
  }
} finally { await browser.close(); }
