import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { createCasesApi } from '../src/cases-api.ts';
import type { CaseCatalog, CaseItem } from '../src/cases-api.ts';
import { openCaseProject } from '../src/case-open.ts';
import { CaseLibraryModel, renderCaseLibrary } from '../src/case-library.ts';
import type { CaseOpenRequest, CaseOpenResult, EditorSnapshot } from '../src/editor-protocol.ts';
import { projectMaxBytes } from '../src/ide-config.ts';

const version = 'a'.repeat(64), bytes = new TextEncoder().encode('controlled case archive bytes');
const digest = createHash('sha256').update(bytes).digest('hex');
function fixture() {
  const item: CaseItem = { id: 'local-1-1', title: '1-1', description: '示例', categoryIds: ['math'], coverUrl: `/api/v1/cases/local-1-1/cover?v=${version}`,
    availability: 'ready', defaultVariantId: 'normal', sources: [{ kind: 'local', title: '书籍案例', url: null, authors: [], license: { name: null, url: null, notice: null } }],
    variants: ['normal', 'answer'].map(id => ({ id, label: id === 'normal' ? '普通版' : '答案版', fileName: id + '.sb3', availability: 'ready',
      archive: { url: `/api/v1/cases/local-1-1/variants/${id}/project?v=${version}`, format: 'sb3', contentType: 'application/octet-stream', sizeBytes: bytes.length, sha256: digest } })) };
  const catalog: CaseCatalog = { schemaVersion: 1, version, categories: ['math', 'language', 'science', 'music', 'games', 'animation'].map((id, order) =>
    ({ id, order, name: ['数学', '语文', '科学', '音乐', '游戏', '动画'][order] })), items: [item] };
  const calls: { url: string; init?: RequestInit }[] = [];
  let payload = bytes.slice(), failure: string | null = null, onArchive = () => {};
  const request: typeof fetch = async (url, init) => {
    const path = String(url); calls.push({ url: path, init });
    if (path === '/api/v1/cases') return Response.json(catalog);
    if (path.startsWith('/api/v1/explore/projects')) return Response.json({ schemaVersion: 1, version, total: 1, limit: 24, offset: 0, nextOffset: null, items: [item] });
    if (failure) return Response.json({ error: { code: failure, message: 'mock object missing' } }, { status: 503 });
    onArchive(); return new Response(payload.slice());
  };
  return { catalog, item, calls, api: createCasesApi(request), corrupt: () => { payload[0] ^= 1; }, truncate: () => { payload = payload.slice(1); },
    fail: () => { failure = 'CASE_ASSET_UNAVAILABLE'; }, onArchive: (fn: () => void) => { onArchive = fn; } };
}
function host(f: ReturnType<typeof fixture>) {
  let current: EditorSnapshot = { title: 'Original', documentId: 7, editVersion: 9, dirty: true, running: false };
  let active: string | null = 'existing-cloud-project', accepted = true, loadError = '';
  const loads: any[] = [], events: string[] = [], controller = new AbortController();
  const value = { api: f.api, maxBytes: projectMaxBytes, signal: controller.signal,
    state: async () => ({ ...current }), confirmReplacement: async () => { events.push('confirm'); return accepted; },
    load: async (archive: ArrayBuffer, title: string) => {
      events.push('load'); loads.push({ archive, title }); if (loadError) throw new Error(loadError);
      return { ...current, title, documentId: 8, editVersion: 10, dirty: true };
    }, commit: (state: EditorSnapshot) => { events.push('commit'); current = state; active = null; } };
  return { value, controller, loads, events, active: () => active, state: () => current,
    cancel: () => { accepted = false; }, rejectLoad: () => { loadError = 'mock invalid project; original restored'; },
    change: () => { current = { ...current, documentId: current.documentId + 1 }; } };
}
const input: CaseOpenRequest = { caseId: 'local-1-1', variantId: 'normal', version };

test('public case and Explore GETs use the frozen nested DTO, offset pagination and no user-project API', async () => {
  const f = fixture(); assert.equal((await f.api.catalog()).items[0].variants[0].archive?.sha256, digest);
  const page = await f.api.explore({ limit: 24, offset: 0, category: 'games', version });
  assert.equal(page.nextOffset, null); assert.equal(page.items[0].id, f.item.id);
  assert.equal(f.calls[1].url, `/api/v1/explore/projects?limit=24&offset=0&category=games&v=${version}`);
  assert.ok(f.calls.every(call => call.init?.method === 'GET' && call.init.credentials === 'same-origin' && !call.init.headers));
  assert.ok(f.calls.every(call => !call.url.startsWith('/api/v1/projects')));
});

test('the selected variant passes size/SHA checks before loading and only success detaches the old cloud project', async () => {
  const f = fixture(), h = host(f);
  const result = await openCaseProject({ ...input, variantId: 'answer' }, h.value);
  assert.deepEqual(result, { outcome: 'opened' }); assert.deepEqual(h.events, ['confirm', 'load', 'commit']);
  assert.equal(f.calls.at(-1)?.url, f.item.variants[1].archive?.url);
  assert.deepEqual(new Uint8Array(h.loads[0].archive), bytes); assert.equal(h.loads[0].title, '1-1');
  assert.equal(h.active(), null); assert.equal(h.state().dirty, true);
  assert.equal(f.calls.length, 2); assert.ok(f.calls.every(call => call.init?.method === 'GET'));
});

test('dirty cancellation and a stale catalog cannot download or replace the current project', async () => {
  const f = fixture(), h = host(f); h.cancel();
  assert.deepEqual(await openCaseProject(input, h.value), { outcome: 'cancelled' }); assert.equal(f.calls.length, 0);
  assert.equal(h.active(), 'existing-cloud-project'); assert.equal(h.loads.length, 0);
  const other = host(f); f.catalog.version = 'b'.repeat(64);
  await assert.rejects(openCaseProject(input, other.value), /目录已更新/);
  assert.equal(f.calls.length, 1); assert.equal(other.loads.length, 0); assert.equal(other.active(), 'existing-cloud-project');
});

test('download failure, wrong hash/size, oversize, unavailable versions and load failure preserve the original project', async () => {
  for (const kind of ['object', 'hash', 'size', 'oversize', 'unavailable', 'load']) {
    const f = fixture(), h = host(f);
    if (kind === 'object') f.fail();
    if (kind === 'hash') f.corrupt();
    if (kind === 'size') f.truncate();
    if (kind === 'oversize') f.item.variants[0].archive!.sizeBytes = h.value.maxBytes + 1;
    if (kind === 'unavailable') f.item.variants[0].availability = 'unavailable';
    if (kind === 'load') h.rejectLoad();
    await assert.rejects(openCaseProject(input, h.value), error => error instanceof Error, kind);
    assert.equal(h.active(), 'existing-cloud-project', kind); assert.equal(h.state().documentId, 7, kind);
    assert.equal(h.events.includes('commit'), false, kind);
    assert.equal(h.loads.length, kind === 'load' ? 1 : 0, kind);
    if (kind === 'oversize' || kind === 'unavailable') assert.equal(f.calls.length, 1, 'no binary download for rejected metadata');
  }
});

test('a document switch or aborted open during download cannot apply late case bytes', async () => {
  for (const abort of [false, true]) {
    const f = fixture(), h = host(f); f.onArchive(() => abort ? h.controller.abort() : h.change());
    await assert.rejects(openCaseProject(input, h.value));
    assert.equal(h.loads.length, 0); assert.equal(h.active(), 'existing-cloud-project');
  }
});

type Element = { type: any; props: any; children: any[] };
const R = { createElement: (type: any, props: any, ...children: any[]): Element => ({ type, props: props ?? {}, children }) };
const elements = (node: Element): Element[] => [node, ...node.children.filter(value => value && typeof value === 'object' && 'children' in value).flatMap(elements)];
const props = { intl: { formatMessage: (message: any) => message.defaultMessage }, onRequestClose() {} };
const tick = () => new Promise(resolve => setImmediate(resolve));

test('native cards retain six categories, exact default/version actions, attribution and close only after success', async () => {
  const f = fixture(), opened: CaseOpenRequest[] = []; let close = 0;
  let outcome: CaseOpenResult = { outcome: 'cancelled' };
  const model = new CaseLibraryModel(f.api, async input => { opened.push(input); return outcome; });
  await model.refresh(); assert.equal(f.calls.length, 1, 'opening the catalog does not prefetch archives');
  const view = () => renderCaseLibrary(R, 'NativeLibrary', { ...props, onRequestClose: () => { close++; } }, model);
  const library = view().props;
  assert.equal(view().type, 'NativeLibrary'); assert.equal(library.autoClose, false);
  assert.deepEqual(library.tags.map((tag: any) => tag.tag), ['math', 'language', 'science', 'music', 'games', 'animation']);
  assert.equal(library.data[0].description, f.item.description, 'native card descriptions are React text children, not message descriptors');
  assert.equal(library.data[0].rawURL, f.item.coverUrl); assert.equal(library.data[0].cfznCard.footer.children.at(-1).type, 'details');
  library.data[0].cfznCard.select.props.onClick(); await tick();
  assert.deepEqual(opened, [input]); assert.equal(close, 0);
  outcome = { outcome: 'opened' };
  const footer = view().props.data[0].cfznCard.footer;
  const selector = elements(footer).find(node => node.type === 'select')!;
  let stopped = 0; footer.props.onClick({ stopPropagation: () => stopped++ }); footer.props.onKeyDown({ stopPropagation: () => stopped++ });
  assert.equal(stopped, 2); selector.props.onChange({ target: { value: 'answer' } }); await tick();
  assert.deepEqual(opened[1], { ...input, variantId: 'answer' }); assert.equal(opened.length, 2); assert.equal(close, 1);
});

test('failed catalog reads remain visible and an empty case catalog has no old filters or placeholder copy', async () => {
  const model = new CaseLibraryModel({ catalog: async () => { throw new Error('mock storage offline'); } }, async () => ({ outcome: 'cancelled' }));
  await model.refresh(); const failure = renderCaseLibrary(R, 'Library', props, model).props;
  assert.equal(failure.filterable, false); assert.equal(failure.tags, undefined);
  assert.ok(elements(failure.renderEmpty()).some(node => node.props.role === 'alert' && node.children.includes('mock storage offline')));
  model.catalog = { schemaVersion: 1, version, categories: [], items: [] }; model.error = '';
  const empty = renderCaseLibrary(R, 'Library', props, model).props;
  assert.equal(empty.filterable, false); assert.equal(empty.tags, undefined); assert.equal(empty.renderEmpty(), null);
});
