// Focused GUI lifecycle probe. All resources/RPCs are fulfilled in memory; no server or physical port is opened.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { resolve, extname, sep } from 'node:path';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { chromium } from 'playwright';
import { SerialApiMock } from '../test/local-serial-fixture.ts';
import { patchOpenBlock,moduleSource } from './openblock-hooks.mjs';
import { unzipSync, zipSync, strFromU8, strToU8 } from 'fflate';

const root = resolve(import.meta.dirname, '../../..');
const bundleArg = process.argv.find(value => value.startsWith('--bundle='));
const dist = bundleArg ? resolve(bundleArg.slice('--bundle='.length)) : resolve(root, 'apps/web/dist');
const files = new Map();
function capture(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const path = resolve(directory, entry.name);
    if (entry.isDirectory()) capture(path);
    else if (!entry.name.endsWith('.map')) files.set('/' + path.slice(dist.length + 1).split(sep).join('/'), fs.readFileSync(path));
  }
}
capture(dist); // Authentication build may replace dist later; this browser only sees this immutable capture.
const cppDefinitionCandidate=process.argv.includes('--cpp-definition-candidate');
if(cppDefinitionCandidate)files.set('/cfzn-extensions/extensions/mindplusCppCore/blocks.mjs',Buffer.from(moduleSource(fs.readFileSync(resolve(root,'apps/web/vendor/extensions/mindplusCppCore/blocks.js'),'utf8'),'blocks')));
const cppCandidateModuleSha=cppDefinitionCandidate?createHash('sha256').update(files.get('/cfzn-extensions/extensions/mindplusCppCore/blocks.mjs')).digest('hex'):null;
const capturedAssets = [...files].filter(([name]) => /\/assets\/(editor|app|protocol|project-import|cpp-program)-.*\.js$/.test(name)).map(([name, data]) => ({ name, sha256: createHash('sha256').update(data).digest('hex') }));
const connectBeforeMode = process.argv.includes('--connect-before-mode');
const newProjects = process.argv.includes('--new-project');
const inspectImportAccept = process.argv.includes('--inspect-import-accept');
const mindplusC0 = process.argv.includes('--import-mindplus-c0');
const mindplusDocument = process.argv.includes('--import-mindplus-document');
const mindplusCpp = process.argv.includes('--import-mindplus-c3');
const mindplusSensor = process.argv.includes('--import-mindplus-sensor');
const mindplusDirect = process.argv.includes('--import-mindplus-direct');
const mindplusImport = mindplusDirect || mindplusCpp || mindplusDocument || mindplusC0 || mindplusSensor || inspectImportAccept || process.argv.includes('--import-mindplus') || process.argv.includes('--mindplus-import');
const boardId = process.argv.find(value => value.startsWith('--board='))?.slice('--board='.length) || (mindplusSensor ? 'firebeetleEsp32E' : 'arduinoUno');
const boardLabel = { arduinoUno: 'Arduino Uno', arduinoEsp32: 'ESP32', firebeetleEsp32E: 'FireBeetle ESP32-E' }[boardId];
assert.ok(boardLabel, 'this focused fixture supports Uno, ESP32 and FireBeetle ESP32-E');
const productFiles = ['src/App.tsx', 'src/project-import.ts', 'src/mindplus-project.ts', 'src/mode-controller.ts', 'src/mode-ui.ts', 'src/extensions/adapter.ts', 'src/extensions/toolbox-presentation.ts', 'src/extensions/controller-compatibility.ts', 'src/editor-archive.ts', 'src/openblock.ts', 'src/hardware-controller.ts', 'src/native-hardware.ts', 'src/upload-progress.ts', 'scripts/openblock-hooks.mjs'];
const sourceHashes = Object.fromEntries(productFiles.map(name => [name, createHash('sha256').update(fs.readFileSync(resolve(root, 'apps/web', name))).digest('hex')]));
const output = resolve(root, mindplusDirect ? 'apps/web/evidence/mindplus-web-direct-import-20261207' : mindplusCpp ? cppDefinitionCandidate?'apps/web/evidence/mindplus-c3-20261207/revision3-component':'apps/web/evidence/mindplus-c3-20261207/revision3-final' : mindplusDocument ? 'apps/web/evidence/mindplus-document-c1-20261207' : mindplusC0 ? 'apps/web/evidence/mindplus-c0-20261207' : mindplusSensor ? 'apps/web/evidence/mindplus-sensor-20261207' : inspectImportAccept ? 'apps/web/evidence/import-accept-20261207' : mindplusImport ? 'apps/web/evidence/mindplus-import-20261207' : newProjects ? 'apps/web/evidence/new-project-session-20261205' : 'apps/web/evidence/mode-preservation-20261204'); fs.mkdirSync(output, { recursive: true });
const original = execFileSync('tar', ['-xOf', resolve(root, '.runtime/upstream/openblock-gui-0.1.0-prerelease.20250611102354.tgz'), 'package/dist/openblock-gui.js'], { maxBuffer: 100 * 1024 * 1024 }).toString();
const gui = patchOpenBlock(original), origin = 'http://127.0.0.1:51999';
const api = new SerialApiMock(); api.base = 'http://127.0.0.1:3002/api/v1/hardware';
const browser = await chromium.launch({ channel: 'msedge', headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const errors = [], requests = [], parentRequests = [], aborts = [], dialogs = [];
const dialogTypes = [];
let cancelNextPrompt = false; const promptAnswers=[];
page.on('pageerror', error => { errors.push(String(error)); if(mindplusCpp)fs.appendFileSync(resolve(output,'pageerrors.txt'),new Date().toISOString()+'\n'+error.stack+'\n'); });
page.on('dialog', async dialog => { dialogs.push(dialog.message()); dialogTypes.push(dialog.type()); if (dialog.type() === 'prompt' && mindplusImport) {
  if (cancelNextPrompt) { cancelNextPrompt = false; await dialog.dismiss(); } else await dialog.accept(promptAnswers.length?promptAnswers.shift():dialog.defaultValue());
} else if (dialog.type() === 'confirm') await dialog.accept(); else await dialog.dismiss(); });
await page.addInitScript(({ blockMedia,captureCpp }) => {
  window.__modeTrace = []; window.__modeSockets = [];
  window.__probeMessages = [];
  if(captureCpp){
    window.__cppWorkerRequests=[];window.__cppWorkerResults=[];const NativeWorker=window.Worker;
    window.Worker=class extends NativeWorker{
      constructor(...args){super(...args);this.addEventListener('message',event=>{if(event.data?.graph||event.data?.result?.source?.adapterId==='ccraft-mindplus-cpp-canonical')window.__cppWorkerResults.push(structuredClone(event.data));});}
      postMessage(message,...args){if(message?.capture?.source?.adapterId==='ccraft-mindplus-cpp-canonical')window.__cppWorkerRequests.push(structuredClone(message));return super.postMessage(message,...args);}
    };
  }
  addEventListener('message', event => {
    const value = event.data;
    if (value?.protocol !== 'cfzn.openblock' || !['CHANGED', 'REPLACED', 'READY', 'SWITCH_DOCUMENT_PAGE', 'RESPONSE'].includes(value.type)) return;
    const payload = value.type === 'RESPONSE' ? value.payload?.ok ? value.payload.result : value.payload?.error : value.payload;
    if (payload?.bytes) return;
    window.__probeMessages.push({ type: value.type, requestId: value.requestId, payload });
  });
  window.__probeMediaCalls = 0;
  if (blockMedia && navigator.mediaDevices) navigator.mediaDevices.getUserMedia = async () => {
    window.__probeMediaCalls++; throw new DOMException('Isolated probe never opens a camera or microphone', 'NotAllowedError');
  };
  let dom;
  Object.defineProperty(window, 'ReactDOM', { configurable: true, get: () => dom, set: value => {
    dom = value; let render;
    Object.defineProperty(value, 'render', { configurable: true, set: fn => { render = fn; }, get: () => function (element, ...args) {
      if (element.props?.onVmInit) {
        window.__probeNativeImport = element.props.onStartSelectingFileUpload;
        const onVmInit = element.props.onVmInit;
        element = window.React.createElement(element.type, { ...element.props, onVmInit: vm => {
          window.__modeVm = vm;
          for (const [owner, key] of [[vm, 'loadProject'], [vm, 'disconnectPeripheral'], [vm.runtime, 'clearDevice'], [vm.runtime, 'setRealtimeMode'], ...(blockMedia ? [[vm, 'saveProjectSb3']] : [])]) {
            const native = owner[key].bind(owner);
            owner[key] = (...values) => { window.__modeTrace.push({ method: key, args: values.map(value => typeof value === 'string' || typeof value === 'boolean' ? value : typeof value), stack: new Error().stack }); return native(...values); };
          }
          const factory = vm.configureScratchLinkSocketFactory.bind(vm);
          vm.configureScratchLinkSocketFactory = create => factory(type => {
            const socket = create(type), close = socket.close.bind(socket);
            socket.close = (...values) => { window.__modeTrace.push({ method: 'socket.close', type, stack: new Error().stack }); return close(...values); };
            window.__modeSockets.push(socket); return socket;
          });
          onVmInit(vm);
        } });
      }
      const result = render.call(this, element, ...args); if (result?.store) window.__modeStore = result.store;
      return result;
    } });
  } });
}, { blockMedia: mindplusDirect || mindplusCpp || mindplusC0 || mindplusDocument,captureCpp:mindplusDirect || mindplusCpp });
await page.route('**/*', async route => {
  const request = route.request(), url = new URL(request.url());
  const cors = { 'Access-Control-Allow-Origin': origin, 'Access-Control-Allow-Headers': '*', 'Access-Control-Allow-Methods': 'GET,POST,OPTIONS', 'Access-Control-Allow-Private-Network': 'true' };
  if (url.origin === 'http://127.0.0.1:3002') {
    requests.push({ method: request.method(), path: url.pathname });
    if (request.method() === 'OPTIONS') return route.fulfill({ status: 204, headers: cors });
    if (/\/(builds|uploads|prepare)(?:\/|$)/.test(url.pathname) && request.method() === 'POST') throw new Error('jobs forbidden in lifecycle probe');
    if (url.pathname.endsWith('/link/health')) return route.fulfill({ headers: cors, json: { product: 'ccraft-link', protocolVersion: 1, version: '0.15.0-mock', instanceId: api.instance, serialDetection: 'serialport.list' } });
    if (url.pathname.includes('/toolchains')) return route.fulfill({ status: 404, headers: cors, json: { error: { code: 'NOT_FOUND' } } });
    const abort = new AbortController(); aborts.push(abort);
    const work = api.request(request.url(), { method: request.method(), body: request.postData(), headers: request.headers(), cache: 'no-store', credentials: 'omit', signal: abort.signal });
    const readId = url.pathname.match(/\/sessions\/([^/]+)\/read$/)?.[1];
    if (readId) setTimeout(() => {
      const read = api.pending.get(readId);
      if (read) read.finish({ session: api.sessions.get(readId), from: read.after, next: read.after, dataBase64: '' });
    }, 25);
    let response;
    try { response = await work; } catch (error) { if (abort.signal.aborted) return; throw error; }
    const data = await response.json();
    if (url.pathname.endsWith('/capabilities')) data.profiles = [{ id: mindplusCpp ? (boardId==='arduinoUno'?'uno-avr':'firebeetle-esp32e-4mb') : `mock-${boardId}`, deviceId: boardId, label: boardLabel, chip: boardId === 'arduinoUno' ? 'avr' : 'esp32', fqbn: `mock:${boardId}`, compileAvailable: true, uploadAvailable: true, realtimeAvailable: boardId === 'arduinoUno' }];
    return route.fulfill({ status: response.status, headers: cors, json: data });
  }
  if (url.origin !== origin) return route.fulfill({ status: 404, body: '' });
  if (url.pathname === '/' && mindplusImport) return route.fulfill({ contentType: 'text/html', body: files.get('/index.html') });
  if (url.pathname === '/') return route.fulfill({ contentType: 'text/html', body: `<!doctype html><meta charset="UTF-8"><style>html,body,iframe{margin:0;width:100%;height:100%;border:0}</style><script>
    addEventListener('message', event => {
      if (event.origin !== location.origin || event.data.protocol !== 'cfzn.openblock') return;
      if (['READY','CHANGED','REPLACED'].includes(event.data.type)) event.source.postMessage({protocol:'cfzn.openblock',version:1,type:'PROJECT_TOOLBAR_STATE',payload:{statusText:event.data.payload.dirty?'未保存的更改':'未保存项目',statusKind:event.data.payload.dirty?'dirty':'unsaved',documentActionsDisabled:false,drawer:null}},location.origin);
      if (event.data.type === 'PROJECT_TOOLBAR_ACTION' && event.data.payload.action === 'new' && confirm('放弃测试稿件并新建？')) event.source.postMessage({protocol:'cfzn.openblock',version:1,type:'NEW_PROJECT',requestId:'fixture-new-'+crypto.randomUUID()},location.origin);
    });</script><iframe src="/openblock.html" onload="this.contentWindow.postMessage({protocol:'cfzn.openblock',version:1,type:'HELLO'},location.origin)"></iframe>` });
  if (url.pathname.startsWith('/api/')) { parentRequests.push({ method: request.method(), path: url.pathname }); return route.fulfill({ json: { items: [] } }); }
  if (!mindplusImport && /\/openblock-gui(?:\.[a-f0-9]+)?\.js$/.test(url.pathname)) return route.fulfill({ contentType: 'text/javascript', body: gui });
  const path = decodeURIComponent(url.pathname), content = files.get(path);
  if (!content) return route.fulfill({ status: 404, body: '' });
  return route.fulfill({ contentType: ({ '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.wav': 'audio/wav' })[extname(path)] || 'application/octet-stream', body: content });
});
async function bridge(type, payload) {
  return page.evaluate(({ type, payload }) => new Promise((resolve, reject) => {
    const target = document.querySelector('iframe').contentWindow, requestId = crypto.randomUUID();
    const timer = setTimeout(() => reject(new Error('probe bridge timeout: ' + type)), 10000);
    function listener(event) { if (event.source !== target || event.data.requestId !== requestId) return; clearTimeout(timer); removeEventListener('message', listener); event.data.payload.ok ? resolve(event.data.payload.result) : reject(new Error(event.data.payload.error.message)); }
    addEventListener('message', listener); target.postMessage({ protocol: 'cfzn.openblock', version: 1, type, payload, requestId }, location.origin);
  }), { type, payload });
}
let frame;
try {
  await page.goto(origin + (mindplusImport ? '/?mode=guest' : '')); await page.locator('iframe').waitFor({ state: 'attached' }); frame = await (await page.locator('iframe').elementHandle()).contentFrame();
  await frame.locator('#boot-message').waitFor({ state: 'hidden', timeout: 60000 });
  const readyState = await bridge('GET_STATE');
  if (!mindplusImport) await page.evaluate(dirty => document.querySelector('iframe').contentWindow.postMessage({ protocol: 'cfzn.openblock', version: 1, type: 'PROJECT_TOOLBAR_STATE', payload: {
    statusText: dirty ? '未保存的更改' : '未保存项目', statusKind: dirty ? 'dirty' : 'unsaved', documentActionsDisabled: false, drawer: null,
  } }, location.origin), readyState.dirty);
  await frame.locator('[data-testid="project-status"]').filter({ hasText: /未保存/ }).waitFor();
  console.log('GUI READY and parent toolbar handshake completed.');
  if (mindplusDirect) {
    const { verifyMindplusDirectImport } = await import('./verify-mindplus-direct-runtime.mjs');
    await verifyMindplusDirectImport({ root, output, dist, page, frame, bridge, readyState, capturedAssets, sourceHashes, errors, requests, parentRequests, api, dialogs, dialogTypes });
  } else if (inspectImportAccept) {
    const [chooser] = await Promise.all([page.waitForEvent('filechooser'), frame.getByRole('button', { name: '导入', exact: true }).click()]);
    const input = await chooser.element().evaluate(element => ({ accept: element.accept, testid: element.dataset.testid, html: element.outerHTML, url: location.href }));
    await chooser.setFiles([]);
    fs.writeFileSync(resolve(output, 'chooser.json'), JSON.stringify({ capturedAssets, sourceHashes, input, errors, boundary: 'Actual 020124 App in guest mode; actual toolbar FileChooser element read without importing or running a file.' }, null, 2));
    assert.equal(input.accept, '.ob,.sb3,.mp,.mpcode');
    assert.equal(input.testid, 'project-file-input');
    assert.deepEqual(errors, []);
    console.log(JSON.stringify({ result: 'PASS', input }));
  } else if(mindplusCpp){
    const{verifyCppFrontend}=await import('./verify-cpp-frontend-runtime.mjs');
    await verifyCppFrontend({root,output,dist,page,frame,bridge,readyState,capturedAssets,errors,requests,parentRequests,api,dialogs,promptAnswers,cppDefinitionCandidate,cppCandidateModuleSha});
  } else if (mindplusDocument) {
    const { DOCUMENT_ENTRY } = await import('../src/mindplus-document/types.ts');
    const originalPath = resolve(root, '.runtime/mindplus-import-20261207/samples/community-uno-blink.mp');
    const source = unzipSync(fs.readFileSync(originalPath)), chooserInputs = [];
    const closeNotice = async () => { const notice = page.getByRole('button', { name: '关闭提示', exact: true }); if (await notice.count()) await notice.click(); };
    const settle = async () => {
      await frame.getByRole('button', { name: '导入', exact: true }).waitFor({ state: 'visible' });
      await frame.waitForFunction(() => !document.querySelector('[data-testid="import-project"]')?.disabled && !/正在/.test(document.querySelector('[data-testid="project-status"]')?.textContent || ''));
    };
    const importFile = async path => {
      await closeNotice(); await settle();
      const [chooser] = await Promise.all([page.waitForEvent('filechooser'), frame.getByRole('button', { name: '导入', exact: true }).click()]);
      chooserInputs.push(await chooser.element().getAttribute('accept')); await chooser.setFiles(path);
    };
    const waitPage = async (id, previous) => {
      const limit = Date.now() + 30000; let value;
      do { value = await bridge('GET_STATE'); if (value.document?.activePageId === id && (previous === undefined || value.documentId > previous)) break; await new Promise(resolve => setTimeout(resolve, 25)); } while (Date.now() < limit);
      assert.equal(value.document?.activePageId, id); if (previous !== undefined) assert.ok(value.documentId > previous); await settle(); return value;
    };
    const nativeSaves = () => frame.evaluate(() => window.__modeTrace.filter(item => item.method === 'saveProjectSb3').length);
    const exportFile = async name => {
      await closeNotice(); await settle();
      const [download] = await Promise.all([page.waitForEvent('download'), frame.getByRole('button', { name: '导出', exact: true }).click()]);
      const path = resolve(output, name); await download.saveAs(path); await settle(); return unzipSync(fs.readFileSync(path));
    };
    const inspect = files => {
      assert.ok(files[DOCUMENT_ENTRY], 'full manifest is exported');
      const manifest = JSON.parse(strFromU8(files[DOCUMENT_ENTRY]));
      for (const binding of manifest.source.entries) {
        const record = manifest.files.find(item => item.id === binding.fileId); assert.deepEqual(files[record.storagePath], source[binding.path], 'immutable source ' + binding.path);
      }
      assert.equal(manifest.pages.length, 3); assert.equal(manifest.pages[2].canonical, null); return manifest;
    };
    await importFile(originalPath); const imported = await waitPage('page1', readyState.documentId);
    assert.equal(imported.document.pages[0].state, 'raw-only'); assert.equal(imported.document.pages[2].state, 'raw-only');
    const generated = await frame.evaluate(() => {
      const vm = window.__modeVm; vm.runtime.emit('DEVICE_EXTENSION_ADDED', { defineMessages: B => { window.__modeBlocks = B; return B; } });
      return { code: window.__modeBlocks.Arduino.workspaceToCode(window.__modeBlocks.getMainWorkspace()), project: JSON.parse(vm.toJSON()) };
    });
    const { verifyUnoBlinkCpp } = await import('../../../tests/mindplus-cpp-assertions-20261207.mjs'); verifyUnoBlinkCpp(generated.code);
    fs.writeFileSync(resolve(output, 'uno-blink.cpp'), generated.code);
    const initialSaves = await nativeSaves(), unchanged = inspect(await exportFile('unchanged.ob'));
    const afterUnchangedSaves = await nativeSaves();
    assert.equal(afterUnchangedSaves, initialSaves, 'pageDirty=false does not invoke the native serializer');
    const beforeEdit = await bridge('GET_STATE');
    await frame.evaluate(() => {
      const B = window.__modeBlocks, block = B.getMainWorkspace().newBlock('control_wait', 'c1-page1-wait'); block.initSvg(); block.render(); block.moveBy(400, 100);
      const store = window.__modeStore; if (store.getState().scratchGui.code.isCodeEditorLocked) store.dispatch({ type: 'scratch-gui/code/TOGGLE_LOCK' });
      store.dispatch({ type: 'scratch-gui/code/UPDATE_CODE', value: '// C1 page1 retained draft\nvoid setup(){}\nvoid loop(){}' });
    });
    await frame.waitForFunction(() => window.__modeVm.editingTarget.blocks.getBlock('c1-page1-wait'));
    assert.ok((await bridge('GET_STATE')).editVersion > beforeEdit.editVersion);
    await closeNotice(); await frame.getByRole('button', { name: '项目', exact: true }).click();
    const panel = page.locator('[data-testid="project-panel"]'); await panel.getByRole('heading', { name: '工程页面', exact: true }).waitFor();
    const syncParent = async () => {
      const current = await bridge('GET_STATE');
      await page.waitForFunction(current => window.__probeMessages.some(item => ['CHANGED', 'READY', 'REPLACED'].includes(item.type) && item.payload?.documentId === current.documentId && item.payload?.editVersion === current.editVersion), current);
    };
    const ensurePanel = async () => { if (!await panel.isVisible()) await frame.getByRole('button', { name: '项目', exact: true }).click(); await panel.getByRole('heading', { name: '工程页面', exact: true }).waitFor(); };
    const switchPage = async id => { await closeNotice(); await ensurePanel(); await syncParent(); await panel.getByRole('button', { name: new RegExp(' · ' + id) }).click(); return waitPage(id); };
    const stage = await switchPage('page0'); assert.equal(stage.documentId, imported.documentId); assert.equal(stage.dirty, true);
    assert.equal(await frame.evaluate(() => window.__modeStore.getState().scratchGui.code.isCodeEditorLocked), true, 'page0 does not inherit page1 manual draft');
    await frame.evaluate(() => { const B = window.__modeBlocks, block = B.getMainWorkspace().newBlock('motion_movesteps', 'c1-page0-move'); block.initSvg(); block.render(); block.moveBy(280, 130); });
    await frame.waitForFunction(() => window.__modeVm.editingTarget.blocks.getBlock('c1-page0-move'));
    const retained = { state: await bridge('GET_STATE'), project: await frame.evaluate(() => window.__modeVm.toJSON()) };
    await ensurePanel(); await syncParent(); await panel.getByRole('button', { name: / · page2/ }).click(); await page.getByRole('alert').filter({ hasText: '运行环境尚不支持' }).waitFor(); await settle();
    const rejected = { state: await bridge('GET_STATE'), project: await frame.evaluate(() => window.__modeVm.toJSON()) }; assert.deepEqual(rejected, retained);
    await page.screenshot({ path: resolve(output, 'pages-and-preserved-python.png') });
    const restored = await switchPage('page1');
    await frame.waitForFunction(() => window.__modeStore.getState().scratchGui.code.codeEditorValue.includes('C1 page1 retained draft'));
    assert.ok(await frame.evaluate(() => window.__modeVm.editingTarget.blocks.getBlock('c1-page1-wait')));
    if (await panel.isVisible()) await page.getByRole('button', { name: '关闭项目列表', exact: true }).click();
    const editedFiles = await exportFile('edited-complete.ob'), edited = inspect(editedFiles);
    const page0 = edited.pages[0], page1 = edited.pages[1];
    assert.ok(page0.canonical); assert.ok(page0.editRevision > 0); assert.ok(page1.editRevision > 0);
    const content = id => editedFiles[edited.files.find(record => record.id === id).storagePath];
    assert.match(strFromU8(content(page0.canonical.projectFileId)), /c1-page0-move/);
    assert.match(strFromU8(content(page1.canonical.editorFileId)), /C1 page1 retained draft/);
    assert.notEqual(page1.canonical.projectFileId, unchanged.pages[1].canonical.projectFileId);
    const oldRequest = { documentId: restored.documentId, editVersion: restored.editVersion, pageId: 'page0' };
    await importFile(resolve(output, 'edited-complete.ob')); const reopened = await waitPage('page1', restored.documentId);
    await assert.rejects(bridge('SWITCH_DOCUMENT_PAGE', oldRequest), /工程已变化/); assert.deepEqual(await bridge('GET_STATE'), reopened);
    const beforeCancel = { state: await bridge('GET_STATE'), project: await frame.evaluate(() => window.__modeVm.toJSON()) };
    cancelNextPrompt = true; const prompt = page.waitForEvent('dialog', { predicate: item => item.type() === 'prompt' }); await Promise.all([prompt, importFile(originalPath)]); await settle();
    assert.deepEqual({ state: await bridge('GET_STATE'), project: await frame.evaluate(() => window.__modeVm.toJSON()) }, beforeCancel);
    await closeNotice(); await frame.getByRole('button', { name: '项目', exact: true }).click(); await panel.getByRole('heading', { name: '工程页面', exact: true }).waitFor();
    await page.screenshot({ path: resolve(output, 'gui-document.png') }); await page.getByRole('button', { name: '关闭项目列表', exact: true }).click();
    await frame.getByRole('button', { name: '新建', exact: true }).click();
    const deadline = Date.now() + 30000; let fresh;
    do { fresh = await bridge('GET_STATE'); if (fresh.documentId > reopened.documentId) break; await new Promise(resolve => setTimeout(resolve, 25)); } while (Date.now() < deadline);
    assert.ok(fresh.documentId > reopened.documentId); assert.equal(fresh.document, undefined); await settle();
    const blank = await frame.evaluate(() => JSON.parse(window.__modeVm.toJSON()));
    assert.equal(blank.targets.flatMap(target => Object.values(target.blocks)).filter(block => block.opcode === 'event_whenarduinobegin').length, 1);
    assert.equal(api.physicalOpens, 0); assert.equal(parentRequests.some(item => item.method === 'POST'), false); assert.deepEqual(errors, []);
    const freeze = JSON.parse(fs.readFileSync(resolve(root, '.runtime/mindplus-document-c1-20261207/source-freeze.json')));
    for (const [path, hash] of Object.entries(freeze.files)) assert.equal(createHash('sha256').update(fs.readFileSync(resolve(root, path))).digest('hex'), hash);
    fs.writeFileSync(resolve(output, 'gui-document.json'), JSON.stringify({ result: 'PASS', bundle: dist, capturedAssets, freeze: freeze.files, chooserInputs, imported, initialSaves, unchangedSerialization: { before: initialSaves, after: afterUnchangedSaves, calls: afterUnchangedSaves - initialSaves }, unchanged, stage, retained, rejected, restored, edited, reopened, fresh, dialogs, errors, requests, parentRequests,
      guiOriginalCapture: [...files.keys()].filter(path => /openblock-gui(?:\.[a-f0-9]+)?\.js$/.test(path)).map(path => ({ path, sha256: createHash('sha256').update(files.get(path)).digest('hex') })),
      physicalOpens: api.physicalOpens, boundary: 'Actual final authentication-build App in guest mode, original captured GUI/React/VM. Real Uno 3-page import, native generator, lazy unchanged export, edited per-page drafts, drawer switching/rejection, complete OB reimport, stale/cancel and new-document reset. All network resources fulfilled in memory, media blocked, no camera/mic/serial or real API/compile/upload/service.' }, null, 2));
    console.log(JSON.stringify({ result: 'PASS', output, physicalOpens: api.physicalOpens, jobs: 0 }));
  } else if (mindplusC0) {
    const { nativeStageBlocks } = await import('../src/compat/native-stage-catalog.ts');
    const fixtureFiles = unzipSync(fs.readFileSync(resolve(root, '.runtime/mindplus-import-20261207/samples/community-uno-blink.mp')));
    const fixture = JSON.parse(strFromU8(fixtureFiles['project.json'])); fixture.pageIndex = 0;
    const stage = fixture.page0.targets.find(target => target.isStage), sprite = fixture.page0.targets.find(target => !target.isStage);
    fixture.page0.targets.forEach(target => { target.blocks = {}; });
    fixture.page0.extensions = []; fixture.page0.monitors = [{ id: 'music.getTempo', opcode: 'music.getTempo', params: {}, visible: true, x: 8, y: 8, mode: 'default', sliderMin: 0, sliderMax: 100, isDiscrete: true }];
    stage.variables['c0-touch-count'] = ['触碰次数', 0]; sprite.x = 0; sprite.y = 0;
    const raw = sprite.blocks, ids = new Map();
    const make = (opcode, fields = {}, inputs = {}) => ({ opcode, fields, inputs, next: null, parent: null, shadow: false, topLevel: true, x: 64, y: 64 });
    const values = { DRUM: 1, BEATS: 0.25, NOTE: 60, INSTRUMENT: 1, TEMPO: 120, COLOR: '#12ab34', COLOR_PARAM: 'color', VALUE: 30, SIZE: 5, SHADE: 50, HUE: 50,
      REFERENCE: 10, ATTRIBUTE: 'motion', SUBJECT: 'this sprite', VIDEO_STATE: 'off', TRANSPARENCY: 50, WORDS: 'C0 fixture', LANGUAGE: 'en', VOICE: 'ALTO' };
    nativeStageBlocks.forEach((spec, index) => {
      const id = `c0-native-${index}`; ids.set(spec.opcode, id);
      const inputs = Object.fromEntries(spec.inputs.map(name => [name, [1, [name === 'COLOR' ? 9 : typeof values[name] === 'number' ? 4 : 10, String(values[name])]]]));
      raw[id] = make(spec.source, spec.menu ? { [spec.menu.field]: [spec.menu.values[0], null] } : {}, inputs);
      raw[id].x = 64 + (index % 4) * 380; raw[id].y = 64 + Math.floor(index / 4) * 100;
    });
    const attach = (menu, parent, argument) => { const id = ids.get(menu), parentId = ids.get(parent); raw[parentId].inputs[argument] = [1, id]; Object.assign(raw[id], { parent: parentId, shadow: true, topLevel: false }); };
    attach('music_menu_DRUM', 'music_playDrumForBeats', 'DRUM'); attach('music_menu_INSTRUMENT', 'music_setInstrument', 'INSTRUMENT');
    attach('pen_menu_colorParam', 'pen_changePenColorParamBy', 'COLOR_PARAM');
    attach('videoSensing_menu_ATTRIBUTE', 'videoSensing_videoOn', 'ATTRIBUTE'); attach('videoSensing_menu_SUBJECT', 'videoSensing_videoOn', 'SUBJECT');
    attach('videoSensing_menu_VIDEO_STATE', 'videoSensing_videoToggle', 'VIDEO_STATE'); attach('translate_menu_languages', 'translate_getTranslate', 'LANGUAGE');
    attach('text2speech_menu_voices', 'text2speech_setVoice', 'VOICE'); attach('text2speech_menu_languages', 'text2speech_setLanguage', 'LANGUAGE');
    raw['c0-voice-field'] = make('text2speech.setVoice', { VOICE: ['TENOR', null] });
    raw['c0-language-field'] = make('text2speech.setLanguage', { LANGUAGE: ['zh-cn', null] });
    raw['c0-color-field'] = make('pen.setPenColorToColor', { COLOR: ['#12ab34', null] });
    raw['c0-flag'] = make('event_whenflagclicked'); raw['c0-move'] = make('motion_gotoxy', {}, { X: [1, [4, '100']], Y: [1, [4, '0']] });
    const run = ['c0-flag', ids.get('pen_clear'), 'c0-color-field', ids.get('pen_setPenSizeTo'), ids.get('pen_penDown'), ids.get('music_setTempo'), 'c0-move'];
    run.forEach((id, index) => { raw[id].next = run[index + 1] || null; raw[id].parent = run[index - 1] || null; raw[id].topLevel = index === 0; });
    raw['c0-touch-hat'] = { ...make('event_whentouchingobject', {}, { TOUCHINGOBJECTMENU: [1, 'c0-touch-menu'] }), next: 'c0-increment', x: 64, y: 900 };
    raw['c0-touch-menu'] = { ...make('event_touchingobjectmenu', { TOUCHINGOBJECTMENU: ['_edge_', null] }), parent: 'c0-touch-hat', shadow: true, topLevel: false };
    raw['c0-increment'] = { ...make('data_changevariableby', { VARIABLE: ['触碰次数', 'c0-touch-count'] }, { VALUE: [1, [4, '1']] }), parent: 'c0-touch-hat', topLevel: false };
    fixtureFiles['project.json'] = strToU8(JSON.stringify(fixture));
    const derived = resolve(output, 'derived-stage-catalog.mp'); fs.writeFileSync(derived, zipSync(fixtureFiles));
    const chooserInputs = [];
    const importFile = async path => {
      const notice = page.getByRole('button', { name: '关闭提示', exact: true }); if (await notice.count()) await notice.click();
      const [chooser] = await Promise.all([page.waitForEvent('filechooser'), frame.getByRole('button', { name: '导入', exact: true }).click()]);
      chooserInputs.push(await chooser.element().evaluate(element => ({ accept: element.accept, testid: element.dataset.testid })));
      const before = await bridge('GET_STATE'); await chooser.setFiles(path);
      const deadline = Date.now() + 30000; let state;
      do { state = await bridge('GET_STATE'); if (state.documentId !== before.documentId) break; await new Promise(resolve => setTimeout(resolve, 25)); } while (Date.now() < deadline);
      assert.equal(state.documentId, before.documentId + 1); return state;
    };
    const snapshot = () => frame.evaluate(() => {
      const vm = window.__modeVm;
      vm.runtime.emit('DEVICE_EXTENSION_ADDED', { defineMessages: B => { window.__modeBlocks = B; return B; } });
      const workspace = window.__modeBlocks.getMainWorkspace();
      return { project: JSON.parse(vm.toJSON()), realtime: vm.runtime.isRealtimeMode(),
        blocks: workspace.getAllBlocks(false).map(block => ({ id: block.id, type: block.type })), mediaRequestsMocked: window.__probeMediaCalls };
    });
    await importFile(derived); const imported = await snapshot();
    assert.equal(imported.realtime, true); assert.deepEqual(imported.project.extensions.sort(), ['music', 'pen', 'text2speech', 'translate', 'videoSensing']);
    for (const spec of nativeStageBlocks) assert.ok(imported.blocks.some(block => block.id === ids.get(spec.opcode) && block.type === spec.opcode), 'actual workspace retains ' + spec.opcode);
    const importedBlocks = Object.assign({}, ...imported.project.targets.map(target => target.blocks));
    for (const id of Object.keys(raw)) assert.ok(importedBlocks[id], 'original derived ID retained ' + id);
    assert.ok(imported.blocks.some(block => block.id === 'c0-touch-hat' && block.type === 'event_whentouchingobject'));
    assert.equal(imported.project.monitors.filter(monitor => monitor.id === 'music_getTempo').length, 1);
    await page.screenshot({ path: resolve(output, 'stage-import.png') });
    console.log('PASS actual App derived 40-stage ABI/menu/field import and native touching hat.');
    // Only the deliberately constructed safe pen/music/core stack runs. TTS,
    // translation and video commands are detached, and media access is denied.
    await frame.evaluate(() => window.__modeVm.greenFlag());
    await frame.waitForFunction(() => {
      const vm = window.__modeVm, target = vm.runtime.targets.find(target => !target.isStage);
      return target.x === 100 && vm.runtime._primitives.music_getTempo({}, { target }) === 120;
    });
    const execution = await frame.evaluate(() => {
      const vm = window.__modeVm, target = vm.runtime.targets.find(target => !target.isStage);
      return { x: target.x, tempo: vm.runtime._primitives.music_getTempo({}, { target }), pen: target.getCustomState('Scratch.pen') };
    });
    assert.equal(execution.pen.penDown, true);
    await frame.evaluate(() => window.__modeVm.runtime.targets.find(target => !target.isStage).setXY(240, 0));
    await frame.waitForFunction(() => window.__modeVm.runtime.getTargetForStage().variables['c0-touch-count'].value === 1);
    await page.waitForTimeout(150);
    assert.equal(await frame.evaluate(() => window.__modeVm.runtime.getTargetForStage().variables['c0-touch-count'].value), 1);
    await frame.evaluate(() => window.__modeVm.runtime.targets.find(target => !target.isStage).setXY(0, 0)); await page.waitForTimeout(100);
    await frame.evaluate(() => window.__modeVm.runtime.targets.find(target => !target.isStage).setXY(240, 0));
    await frame.waitForFunction(() => window.__modeVm.runtime.getTargetForStage().variables['c0-touch-count'].value === 2);
    await frame.evaluate(() => { window.__modeVm.runtime.targets.find(target => !target.isStage).setXY(0, 0); window.__modeVm.stopAll(); });
    await page.screenshot({ path: resolve(output, 'stage-execution.png') });
    const retained = await snapshot();
    const notice = page.getByRole('button', { name: '关闭提示', exact: true }); if (await notice.count()) await notice.click();
    const [download] = await Promise.all([page.waitForEvent('download'), frame.getByRole('button', { name: '导出', exact: true }).click()]);
    const saved = resolve(output, 'stage-roundtrip.ob'); await download.saveAs(saved); await importFile(saved);
    const reopened = await snapshot();
    assert.deepEqual(reopened.project.targets.map(target => target.blocks), retained.project.targets.map(target => target.blocks));
    assert.deepEqual(reopened.project.targets.map(target => target.variables), retained.project.targets.map(target => target.variables));
    assert.deepEqual(reopened.project.extensions.sort(), retained.project.extensions.sort());
    for (const spec of nativeStageBlocks) assert.ok(reopened.blocks.some(block => block.id === ids.get(spec.opcode) && block.type === spec.opcode));
    console.log('PASS native pen/music/core execution, edge-trigger 1 then 2, actual OB export/reimport.');
    fs.writeFileSync(resolve(output, 'stage-positive.json'), JSON.stringify({ capturedAssets, chooserInputs, imported, execution, retained, reopened, errors, requests,
      boundary: 'Actual authentication-build App in guest mode and final captured original GUI. Explicit derived descriptor fixture; native pen/music/core safe stack through VM.greenFlag, no audio note/TTS/translate execution; getUserMedia denied in isolated probe.' }, null, 2));
    const original = process.env.MINDPLUS_SENSOR_SAMPLE || resolve(root, '.runtime/mindplus-sensor-20261207/samples/sensor-project.mp');
    const sensorFiles = unzipSync(fs.readFileSync(original)), sensor = JSON.parse(strFromU8(sensorFiles['project.json']));
    for (const target of sensor.page1.targets) for (const block of Object.values(target.blocks)) if (block.opcode === 'operator_gt_equals') block.opcode = 'operator_lt_equals';
    sensorFiles['project.json'] = strToU8(JSON.stringify(sensor));
    const less = resolve(output, 'derived-sensor-less-equal.mp'); fs.writeFileSync(less, zipSync(sensorFiles)); await importFile(less);
    const cpp = await frame.evaluate(() => ({ code: window.__modeBlocks.Arduino.workspaceToCode(window.__modeBlocks.getMainWorkspace()), project: JSON.parse(window.__modeVm.toJSON()),
      empty: window.__modeBlocks.getMainWorkspace().getAllBlocks(false).find(block => block.type === 'mindplusCompat_lessEqual').getInputTargetBlock('OPERAND2').getFieldValue('TEXT') }));
    assert.equal(cpp.empty, ''); assert.match(cpp.code, /analogRead\(36\)\s*<=\s*0/); assert.equal((cpp.code.match(/analogRead\(36\)/g) || []).length, 2);
    assert.match(cpp.code, /Serial\.begin\(9600\)/); fs.writeFileSync(resolve(output, 'less-equal.cpp'), cpp.code);
    await page.screenshot({ path: resolve(output, 'less-equal.png') });
    assert.deepEqual(errors, []); assert.equal(api.physicalOpens, 0); assert.equal(requests.some(call => /\/(builds|uploads|prepare)(?:\/|$)/.test(call.path) && call.method === 'POST'), false);
    const freeze = JSON.parse(fs.readFileSync(resolve(root, '.runtime/mindplus-full-20261207/c0-source-freeze.json'), 'utf8'));
    for (const [path, sha] of Object.entries(freeze.files)) assert.equal(createHash('sha256').update(fs.readFileSync(resolve(root, path))).digest('hex'), sha);
    fs.writeFileSync(resolve(output, 'gui-c0.json'), JSON.stringify({ result: 'PASS', capturedAssets, bundle: dist, freeze: freeze.files, chooserInputs, imported, execution, retained, reopened, cpp, dialogs, errors, requests, physicalOpens: api.physicalOpens,
      boundary: 'Actual final-bundle App in guest mode, original GUI/React/VM, import chooser/page prompt/export/reimport. Stage and <= files are explicitly derived fixtures; real unsupported microbit example is tested separately. Native safe pen/music/core execution and edge-hat scheduling; media devices blocked, network services not claimed, no build/upload/hardware or service.' }, null, 2));
    console.log(JSON.stringify({ result: 'PASS', output, physicalOpens: api.physicalOpens, jobs: 0 }));
  } else if (mindplusSensor) {
    const sample = process.env.MINDPLUS_SENSOR_SAMPLE || resolve(root, '.runtime/mindplus-sensor-20261207/samples/sensor-project.mp');
    const originalFiles = unzipSync(fs.readFileSync(sample));
    const originalPage = JSON.parse(strFromU8(originalFiles['project.json'])).page1;
    const oldBlocks = Object.assign({}, ...originalPage.targets.map(target => target.blocks));
    const chooserInputs = [];
    const closeNotice = async () => { const notice = page.getByRole('button', { name: '关闭提示', exact: true }); if (await notice.count()) await notice.click(); };
    const importFile = async path => {
      await closeNotice();
      const [chooser] = await Promise.all([page.waitForEvent('filechooser'), frame.getByRole('button', { name: '导入', exact: true }).click()]);
      chooserInputs.push(await chooser.element().evaluate(element => ({ accept: element.accept, testid: element.dataset.testid, url: location.href })));
      await chooser.setFiles(path);
    };
    const waitReplacement = async before => {
      const deadline = Date.now() + 30000;
      let state;
      do { state = await bridge('GET_STATE'); if (state.documentId !== before.documentId) break; await new Promise(resolve => setTimeout(resolve, 25)); } while (Date.now() < deadline);
      assert.equal(state.documentId, before.documentId + 1);
      await frame.getByRole('button', { name: '导入', exact: true }).waitFor({ state: 'visible' });
      return state;
    };
    const snapshot = async () => ({ state: await bridge('GET_STATE'), gui: await frame.evaluate(() => {
      const vm = window.__modeVm;
      vm.runtime.emit('DEVICE_EXTENSION_ADDED', { defineMessages: B => { window.__modeBlocks = B; return B; } });
      const B = window.__modeBlocks, workspace = B.getMainWorkspace();
      return { code: B.Arduino.workspaceToCode(workspace), project: JSON.parse(vm.toJSON()), device: window.__modeStore.getState().scratchGui.device,
        codeState: window.__modeStore.getState().scratchGui.code, realtime: vm.runtime.isRealtimeMode(),
        blocks: workspace.getAllBlocks(false).map(block => ({ id: block.id, type: block.type, shadow: block.isShadow(),
          Sensor: block.getFieldValue('Sensor'), PIN: block.getFieldValue('PIN'), TEXT: block.getFieldValue('TEXT'),
          thresholdText: block.getInputTargetBlock('OPERAND2')?.getFieldValue('TEXT') })) };
    }) });
    const checkCpp = code => {
      assert.match(code, /Serial\.begin\(9600\)/);
      assert.match(code, /Serial\.print\(analogRead\(36\)\)/);
      assert.match(code, /Serial\.println\("气体指数"\)/);
      assert.match(code, /analogRead\(36\)\s*>=\s*0/);
      assert.equal((code.match(/analogRead\(36\)/g) || []).length, 2, 'one print ADC plus exactly one comparison ADC');
    };
    const checkProject = result => {
      assert.equal(result.gui.realtime, false); assert.equal(result.gui.device.deviceId, 'firebeetleEsp32E');
      assert.deepEqual(result.gui.project.deviceExtensions, ['mindplusCompat']);
      const blocks = Object.assign({}, ...result.gui.project.targets.map(target => target.blocks));
      assert.equal(result.gui.blocks.filter(block => !block.shadow).length, 12);
      for (const [id, old] of Object.entries(oldBlocks)) {
        assert.ok(blocks[id], 'original ID retained: ' + id);
        assert.equal(blocks[id].next, old.next); assert.equal(blocks[id].parent, old.parent);
        if (old.opcode === 'cfzn-insensor-thirdex.GetSensorList') {
          assert.deepEqual(blocks[id].fields, { Sensor: ['MQ2', null], PIN: ['36', null] });
          const ui = result.gui.blocks.find(block => block.id === id); assert.equal(ui.Sensor, 'MQ2'); assert.equal(ui.PIN, '36');
        }
        if (old.opcode === 'operator_gt_equals') {
          assert.deepEqual(blocks[id].inputs.OPERAND2, [1, [10, '']], 'serialized threshold stays empty');
          assert.equal(result.gui.blocks.find(block => block.id === id).thresholdText, '', 'native text shadow and displayed threshold remain empty');
        }
      }
      checkCpp(result.gui.code);
    };
    const before = await bridge('GET_STATE'); await importFile(sample); await waitReplacement(before);
    const imported = await snapshot(); checkProject(imported);
    assert.equal(imported.state.dirty, true);
    assert.ok(dialogs.some(message => /只导入/.test(message)), 'real page-selection prompt shown');
    assert.ok(dialogs.some(message => /1/.test(message)), 'page1 is the original current page');
    fs.writeFileSync(resolve(output, 'sensor.cpp'), imported.gui.code);
    fs.writeFileSync(resolve(output, 'positive-import.json'), JSON.stringify({ capturedAssets, chooserInputs, imported, dialogs,
      sourceSha256: createHash('sha256').update(fs.readFileSync(sample)).digest('hex'), boundary: 'Actual authentication-build App in guest mode; actual import/filechooser/page1 and unmodified GUI from the captured final bundle. No project execution.' }, null, 2));
    await page.screenshot({ path: resolve(output, 'sensor-import.png') });
    console.log('PASS actual sensor import/page1, 12 graph IDs, editable MQ2/PIN36, empty UI threshold, native C++ with two ADC calls.');
    await frame.getByRole('tab', { name: '手动编辑', exact: true }).click();
    const enteredManual = '// sensor compatibility roundtrip draft\n' + imported.gui.code;
    const editor = frame.locator('.cfzn-native-monaco textarea');
    await editor.focus(); await page.keyboard.press('Control+A'); await page.keyboard.insertText(enteredManual);
    await frame.waitForFunction(() => window.__modeStore.getState().scratchGui.code.codeEditorValue.includes('sensor compatibility roundtrip draft'));
    const manual = await frame.evaluate(() => window.__modeStore.getState().scratchGui.code.codeEditorValue);
    checkCpp(manual); // Monaco normalizes pasted line endings; preserve its actual edited value on roundtrip.
    await closeNotice();
    const [download] = await Promise.all([page.waitForEvent('download'), frame.getByRole('button', { name: '导出', exact: true }).click()]);
    const savedPath = resolve(output, 'sensor-roundtrip.ob'); await download.saveAs(savedPath);
    const savedFiles = unzipSync(fs.readFileSync(savedPath));
    const savedProject = JSON.parse(strFromU8(savedFiles['project.json']));
    assert.deepEqual(savedProject.deviceExtensions, ['mindplusCompat']);
    const sidecar = JSON.parse(strFromU8(savedFiles['cfzn/editor.json']));
    assert.equal(sidecar.codeMode, 'manual'); assert.equal(sidecar.manualSource, manual);
    const beforeReopen = await bridge('GET_STATE'); await importFile(savedPath); await waitReplacement(beforeReopen);
    const reopened = await snapshot(); checkProject(reopened);
    assert.equal(reopened.gui.codeState.isCodeEditorLocked, false); assert.equal(reopened.gui.codeState.codeEditorValue, manual);
    assert.deepEqual(reopened.gui.project.targets.map(target => target.blocks), imported.gui.project.targets.map(target => target.blocks));
    await frame.getByRole('tab', { name: '自动生成', exact: true }).click();
    await frame.waitForFunction(() => window.__modeStore.getState().scratchGui.code.isCodeEditorLocked);
    const generatedAgain = await snapshot(); checkProject(generatedAgain);
    console.log('PASS actual export and reimport with module, fields, graph and manual draft retained.');
    assert.equal(api.physicalOpens, 0); assert.equal(api.calls.filter(call => call.path.endsWith('/close')).length, 0);
    assert.equal(requests.some(call => /\/(builds|uploads|prepare)(?:\/|$)/.test(call.path) && call.method === 'POST'), false);
    assert.deepEqual(errors, []); assert.ok(chooserInputs.every(input => input.accept === '.ob,.sb3,.mp,.mpcode'));
    const freeze = JSON.parse(fs.readFileSync(resolve(root, '.runtime/mindplus-sensor-20261207/source-freeze.json'), 'utf8'));
    for (const [path, sha256] of Object.entries(freeze.files)) assert.equal(createHash('sha256').update(fs.readFileSync(resolve(root, path))).digest('hex'), sha256, 'frozen product: ' + path);
    fs.writeFileSync(resolve(output, 'gui-sensor.json'), JSON.stringify({ result: 'PASS', capturedAssets, sourceHashes, freeze: freeze.files, chooserInputs,
      imported, reopened, sidecar, requests, errors, dialogs, physicalOpens: api.physicalOpens,
      boundary: 'Actual authentication-build App in guest mode and unmodified GUI/React/VM captured from the final bundle; actual filechooser/import/page1/export/reimport. Site-owned compatibility module only. Mock local capabilities only; no build/upload/prepare request, real HTTP/service/project run/physical serial. Cancel/rejection and sourceOnly filtering are covered by separate targeted tests, not claimed as GUI network checks.' }, null, 2));
    console.log(JSON.stringify({ result: 'PASS', output, physicalOpens: api.physicalOpens, jobs: 0 }));
  } else if (mindplusImport) {
    const original = resolve(root, '.runtime/mindplus-import-20261207/samples/community-uno-blink.mp');
    const importFile = async path => {
      const notice = page.getByRole('button', { name: '关闭提示', exact: true });
      if (await notice.count()) await notice.click();
      const [chooser] = await Promise.all([page.waitForEvent('filechooser'), frame.getByRole('button', { name: '导入', exact: true }).click()]);
      await chooser.setFiles(path);
    };
    const before = await bridge('GET_STATE');
    await importFile(original);
    const deadline = Date.now() + 30000;
    let state;
    do { state = await bridge('GET_STATE'); if (state.documentId !== before.documentId) break; await new Promise(resolve => setTimeout(resolve, 25)); } while (Date.now() < deadline);
    assert.equal(state.documentId, before.documentId + 1); assert.equal(state.dirty, true);
    const generated = await frame.evaluate(() => {
      const vm = window.__modeVm;
      vm.runtime.emit('DEVICE_EXTENSION_ADDED', { defineMessages: B => { window.__modeBlocks = B; return B; } });
      const B = window.__modeBlocks, workspace = B.getMainWorkspace();
      return { code: B.Arduino.workspaceToCode(workspace), project: JSON.parse(vm.toJSON()),
        blocks: workspace.getAllBlocks(false).map(block => ({ id: block.id, type: block.type })), mode: vm.runtime.isRealtimeMode(), guiDevice: window.__modeStore.getState().scratchGui.device };
    });
    assert.equal(generated.mode, false); assert.equal(generated.guiDevice.deviceId, 'arduinoUno');
    const { verifyUnoBlinkCpp } = await import('../../../tests/mindplus-cpp-assertions-20261207.mjs');
    verifyUnoBlinkCpp(generated.code);
    fs.writeFileSync(resolve(output, 'uno-blink.cpp'), generated.code);
    fs.writeFileSync(resolve(output, 'positive-import.json'), JSON.stringify({ capturedAssets, sourceHashes, state, generated, dialogs,
      sourceSha256: createHash('sha256').update(fs.readFileSync(original)).digest('hex'), boundary: 'Actual authentication-build App in guest mode; real import button/page prompt and bundle GUI generator; later cancellation/rejection checks are recorded separately.' }, null, 2));
    console.log('PASS actual App import, native mode prompt and original UnoBlink C++ generator.');
    await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
    const retained = { state: await bridge('GET_STATE'), project: await frame.evaluate(() => window.__modeVm.toJSON()) };
    cancelNextPrompt = true;
    const prompt = page.waitForEvent('dialog', { predicate: dialog => dialog.type() === 'prompt' });
    await Promise.all([prompt, importFile(original)]);
    await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
    const cancelled = { state: await bridge('GET_STATE'), project: await frame.evaluate(() => window.__modeVm.toJSON()) };
    assert.deepEqual(cancelled, retained, 'cancelling the real App page-choice prompt preserves the whole document');
    await importFile(resolve(root, '.runtime/mindplus-import-20261207/samples/official-qr-1.mpcode'));
    await page.getByRole('alert').filter({ hasText: '暂不支持' }).waitFor();
    const rejected = { state: await bridge('GET_STATE'), project: await frame.evaluate(() => window.__modeVm.toJSON()) };
    assert.deepEqual(rejected, retained, 'unsupported real MPcode preserves the dirty document and code');
    assert.equal(api.physicalOpens, 0); assert.equal(api.calls.filter(call => call.path.endsWith('/close')).length, 0); assert.deepEqual(errors, []);
    fs.writeFileSync(resolve(output, 'uno-blink.cpp'), generated.code);
    fs.writeFileSync(resolve(output, 'gui-import.json'), JSON.stringify({ result: 'PASS', capturedAssets, sourceHashes, before, state, generated, retained, cancelled, rejected, dialogs, errors, requests, physicalOpens: api.physicalOpens,
      sourceSha256: createHash('sha256').update(fs.readFileSync(original)).digest('hex'),
      boundary: 'Actual authentication-build App in guest mode and iframe GUI/React/VM from immutable bundle capture; real community UnoBlink file through import button and native page-choice prompt. Fake local RPC only; no project run, compile/upload, service or physical port.' }, null, 2));
    await page.screenshot({ path: resolve(output, 'gui-import.png') });
    console.log('PASS actual App import + original GUI UnoBlink generator, zero serial opens/jobs.');
  } else {
  if (!newProjects) {
  const initial = await bridge('GET_STATE');
  await frame.getByRole('button', { name: '上传模式', exact: true }).click();
  assert.equal(dialogs.at(-1), '主板未选择；串口未选择'); assert.deepEqual(await bridge('GET_STATE'), initial);
  await assert.rejects(bridge('HARDWARE_COMPILE'), /主板未选择/); assert.equal(dialogs.at(-1), '主板未选择');
  await assert.rejects(bridge('HARDWARE_UPLOAD'), /主板未选择；串口未选择/); assert.equal(dialogs.at(-1), '主板未选择；串口未选择');
  console.log('Missing-board/port mode and compile/upload alerts PASS.');
  }
  await frame.getByText('未选择设备', { exact: true }).click();
  await frame.getByRole('button', { name: boardLabel, exact: true }).click();
  await frame.waitForFunction(id => window.__modeStore.getState().scratchGui.device.deviceId === id, boardId);
  await frame.getByText('返回', { exact: true }).click();
  await frame.getByRole('button', { name: '上传模式', exact: true }).click();
  assert.equal(dialogs.at(-1), '串口未选择'); assert.equal(await frame.evaluate(() => window.__modeVm.runtime.isRealtimeMode()), true);
  const connect = async () => {
    await bridge('OPEN_HARDWARE_CONNECT');
    await frame.locator('tr').filter({ hasText: 'COM11' }).getByRole('button', { name: '连接', exact: true }).click();
    await frame.waitForFunction(() => window.__modeStore.getState().scratchGui.connectionModal.peripheralName);
    await frame.evaluate(() => window.__modeStore.dispatch({ type: 'scratch-gui/modals/CLOSE_MODAL', modal: 'connectionModal' }));
  };
  if (connectBeforeMode) await connect();
  else {
    await frame.getByRole('button', { name: '编译 / 烧录设置', exact: true }).click();
    await frame.locator('select').filter({ has: frame.locator('option[value="COM11"]') }).selectOption('COM11');
    await frame.getByRole('button', { name: '关闭', exact: true }).click();
  }
  await frame.getByRole('button', { name: '上传模式', exact: true }).click();
  await frame.waitForFunction(() => !window.__modeVm.runtime.isRealtimeMode());
  if (!connectBeforeMode) await connect();
  console.log(`Selected ${boardId}/COM11 and opened the mock native session.`);
  const seed = async (modules = false) => {
  await frame.evaluate(async modules => {
    const vm = window.__modeVm, store = window.__modeStore;
    if (modules) { await vm.extensionManager.loadExtensionURL('music'); await vm.extensionManager.loadDeviceExtension('activateBuzzer'); }
    vm.runtime.emit('DEVICE_EXTENSION_ADDED', { defineMessages: B => { window.__modeBlocks = B; return B; } });
    const B = window.__modeBlocks;
    B.Xml.clearWorkspaceAndLoadFromXml(B.Xml.textToDom('<xml><variables><variable type="broadcast_msg" id="probe-message">消息1</variable></variables><block type="event_whenarduinobegin" id="probe-hat" x="64" y="64"><next><block type="event_broadcast" id="probe-broadcast"><value name="BROADCAST_INPUT"><shadow type="event_broadcast_menu" id="probe-menu"><field name="BROADCAST_OPTION" id="probe-message" variabletype="broadcast_msg">消息1</field></shadow></value></block></next></block></xml>'), B.getMainWorkspace());
    if (store.getState().scratchGui.code.isCodeEditorLocked) store.dispatch({ type: 'scratch-gui/code/TOGGLE_LOCK' });
    store.dispatch({ type: 'scratch-gui/code/UPDATE_CODE', value: '// preserved manual draft\nvoid setup(){}\nvoid loop(){}' });
  }, modules);
  await frame.waitForFunction(() => window.__modeVm.editingTarget.blocks.getBlock('probe-hat')?.next === 'probe-broadcast');
  };
  const snapshot = async () => ({ hardware: await bridge('GET_HARDWARE_STATE'), gui: await frame.evaluate(() => ({
    device: window.__modeStore.getState().scratchGui.device, connection: window.__modeStore.getState().scratchGui.connectionModal,
    mode: window.__modeStore.getState().scratchGui.programMode, code: window.__modeStore.getState().scratchGui.code,
    project: JSON.parse(window.__modeVm.toJSON()), trace: window.__modeTrace,
  })) });
  if (newProjects) {
    const { verifyNewProjectEntrypoint } = await import('../../../tests/new-project-gui-scenario-20261205.mjs');
    const results = [];
    const physicalCounts = () => ({ opens: api.physicalOpens, closes: api.calls.filter(call => call.path.endsWith('/close')).length });
    const trigger = async entry => {
      const before = await bridge('GET_STATE');
      if (entry === 'toolbar-bridge') await frame.getByRole('button', { name: '新建', exact: true }).click();
      else await frame.evaluate(() => window.__modeStore.dispatch({ type: 'scratch-gui/project-state/START_FETCHING_NEW' }));
      const deadline = Date.now() + 15000;
      let state;
      do { state = await bridge('GET_STATE'); if (state.documentId !== before.documentId) break; await new Promise(resolve => setTimeout(resolve, 25)); } while (Date.now() < deadline);
      assert.equal(state.documentId, before.documentId + 1, 'one new document commit per entry');
    };
    for (const expectedMode of ['upload', 'realtime']) for (const entry of ['toolbar-bridge', 'native-default']) {
      await frame.getByRole('button', { name: expectedMode === 'upload' ? '上传模式' : '编程模式', exact: true }).click();
      await frame.waitForFunction(realtime => window.__modeVm.runtime.isRealtimeMode() === realtime, expectedMode === 'realtime');
      await seed(true);
      const result = await verifyNewProjectEntrypoint({ entry, trigger, snapshot, physicalCounts, expectedMode, oldModuleIds: ['music'] });
      assert.deepEqual(result.after.gui.project.deviceExtensions, [], 'old hardware module is actually unloaded');
      const generator = await frame.evaluate(() => {
        const B = window.__modeBlocks, ws = B.getMainWorkspace();
        return { code: B.Arduino.workspaceToCode(ws), device: B.Device.getDeviceId(), hats: ws.getAllBlocks(false).filter(block => block.type === 'event_whenarduinobegin').length };
      });
      assert.equal(generator.device, boardId); assert.match(generator.code, /void setup\(\)/); assert.doesNotMatch(generator.code, /preserved manual draft|workspaceToCode|undefined/);
      result.generator = generator;
      results.push(result);
      await page.screenshot({ path: resolve(output, `${expectedMode}-${entry}.png`) });
      console.log(`PASS actual GUI ${boardId} ${expectedMode} ${entry}: same session, old modules/blocks/source removed.`);
    }
    assert.deepEqual(physicalCounts(), { opens: 1, closes: 0 });
    await bridge('DISCONNECT_HARDWARE');
    await frame.waitForFunction(() => !window.__modeStore.getState().scratchGui.connectionModal.peripheralName);
    await frame.getByRole('button', { name: '上传模式', exact: true }).click();
    await frame.waitForFunction(() => !window.__modeVm.runtime.isRealtimeMode());
    const disconnectedBefore = await snapshot(), disconnectedCounts = physicalCounts();
    assert.notEqual(disconnectedBefore.hardware.connection, 'open');
    assert.equal(disconnectedBefore.hardware.portId, 'COM11');
    await trigger('toolbar-bridge');
    const disconnectedAfter = await snapshot();
    for (const key of ['profileId', 'portId', 'browserPortId', 'connection']) assert.equal(disconnectedAfter.hardware[key], disconnectedBefore.hardware[key], 'closed selection: ' + key);
    assert.deepEqual(disconnectedAfter.hardware.options, disconnectedBefore.hardware.options);
    assert.deepEqual(disconnectedAfter.gui.device, disconnectedBefore.gui.device);
    assert.deepEqual(physicalCounts(), disconnectedCounts, 'new project must not reconnect a closed port');
    assert.deepEqual(errors, []);
    await page.screenshot({ path: resolve(output, 'upload-disconnected.png') });
    console.log('PASS actual GUI selected but disconnected port retained without reconnect.');
    fs.writeFileSync(resolve(output, 'gui-new-project.json'), JSON.stringify({ result: 'PASS', boardId, capturedAssets, sourceHashes, results, countsBeforeDisconnect: { opens: 1, closes: 0 },
      disconnected: { before: disconnectedBefore, after: disconnectedAfter, counts: disconnectedCounts }, counts: physicalCounts(), errors,
      boundary: 'Actual GUI/React/Redux/VM/native serial adapter mounted from immutable authenticated bundle; fake local RPC only. Independent scenario assertions are imported, not authored by this runner; no physical port, project run, compile/upload or service.' }, null, 2));
  } else {
  await seed();
  const before = await snapshot(); await frame.evaluate(() => { window.__modeTrace = []; });
  await frame.getByRole('button', { name: '编程模式', exact: true }).click();
  await frame.waitForFunction(() => window.__modeStore.getState().scratchGui.programMode.isRealtimeMode);
  const programming = await snapshot();
  await frame.getByRole('button', { name: '上传模式', exact: true }).click();
  await frame.waitForFunction(() => !window.__modeStore.getState().scratchGui.programMode.isRealtimeMode);
  const after = await snapshot();
  for (const state of [programming, after]) {
    assert.deepEqual(state.gui.device, before.gui.device); assert.deepEqual(state.gui.connection, before.gui.connection);
    assert.equal(state.hardware.sessionId, before.hardware.sessionId); assert.equal(state.hardware.browserPortId, before.hardware.browserPortId);
    assert.equal(state.hardware.profileId, before.hardware.profileId); assert.equal(state.hardware.portId, before.hardware.portId);
    assert.equal(state.hardware.connection, 'open'); assert.deepEqual(state.gui.code, before.gui.code);
    assert.equal(state.gui.project.targets.flatMap(target => Object.values(target.blocks)).filter(block => block.opcode === 'event_whenarduinobegin').length, 1);
    assert.equal(state.gui.project.targets.find(target => target.blocks['probe-hat']).blocks['probe-hat'].next, 'probe-broadcast');
  }
  assert.equal(after.gui.trace.some(entry => ['clearDevice', 'loadProject', 'disconnectPeripheral', 'socket.close'].includes(entry.method)), false);
  assert.equal(api.physicalOpens, 1); assert.equal(api.calls.some(call => call.path.endsWith('/close')), false);
  assert.deepEqual(errors, []);
  await page.screenshot({ path: resolve(output, 'gui-after-roundtrip.png') });
  const record = { result: 'PASS', capturedAssets, sourceHashes, connectBeforeMode, before, programming, after, mockOpens: api.physicalOpens, requests, errors, dialogs,
    boundary: 'Immutable captured dist editor + current non-VM GUI hooks, actual React/GUI/Redux/VM and NativeSerialSocket; local RPC fixture only, no HTTP server/physical serial/run/build/upload.' };
  fs.writeFileSync(resolve(output, 'gui-roundtrip.json'), JSON.stringify(record, null, 2));
  console.log(JSON.stringify({ result: record.result, output, trace: after.gui.trace.map(entry => entry.method), mockOpens: api.physicalOpens }));
  }
  }
} catch (error) {
  fs.writeFileSync(resolve(output, 'failure.json'), JSON.stringify({ error: String(error), capturedAssets, errors, requests, dialogs, messages: await page.evaluate(() => window.__probeMessages), frameMessages: await frame?.evaluate(() => window.__probeMessages), trace: await frame?.evaluate(() => window.__modeTrace), codeState: await frame?.evaluate(() => window.__modeStore?.getState().scratchGui.code), text: await frame?.locator('body').innerText() }, null, 2));
  await page.screenshot({ path: resolve(output, 'failure.png') }); throw error;
} finally { for (const abort of aborts) abort.abort(); await browser.close(); }
