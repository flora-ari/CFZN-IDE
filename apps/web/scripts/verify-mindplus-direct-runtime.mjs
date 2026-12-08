// A focused branch of the existing immutable-bundle GUI runner, not a server.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { resolve } from 'node:path';
import { unzipSync, zipSync, strFromU8, strToU8 } from 'fflate';
import { analyzeImportProject, normalizeImportProject } from '../src/project-import.ts';

export async function verifyMindplusDirectImport(ctx) {
  const { root, output, dist, page, frame, bridge, readyState, capturedAssets, sourceHashes, errors, requests, parentRequests, api, dialogs, dialogTypes } = ctx;
  const uno = resolve(root, '.runtime/mindplus-import-20261207/samples/community-uno-blink.mp');
  const gas = 'C:/Users/flora/Documents/WXWork/1688855910953915/Cache/File/2026-12/模拟气体传感器.mp';
  const chooserInputs = [];
  const settle = () => frame.waitForFunction(() => !document.querySelector('[data-testid="import-project"]')?.disabled && !/正在/.test(document.querySelector('[data-testid="project-status"]')?.textContent || ''));
  const closeNotice = async () => { const close = page.getByRole('button', { name: '关闭提示', exact: true }); if (await close.count()) await close.click(); };
  const snapshot = async () => ({ state: await bridge('GET_STATE'), json: (await bridge('GET_PROJECT_JSON')).json });
  const choose = async (path, nativeCallback = false) => {
    await closeNotice(); await settle();
    const [chooser] = await Promise.all([page.waitForEvent('filechooser'), nativeCallback ? frame.evaluate(() => { assertNative(); function assertNative() { if (typeof window.__probeNativeImport !== 'function') throw Error('Original GUI import callback unavailable'); window.__probeNativeImport(); } }) : frame.getByRole('button', { name: '导入', exact: true }).click()]);
    chooserInputs.push({ entry: nativeCallback ? 'original-GUI-callback' : 'toolbar-button', accept: await chooser.element().getAttribute('accept') });
    await chooser.setFiles(path);
  };
  const loaded = async previous => { await frame.waitForFunction(previous => window.__probeMessages.some(item => item.type === 'REPLACED' && item.payload?.documentId > previous), previous); await settle(); return snapshot(); };
  const exportFile = async name => {
    await closeNotice(); await settle();
    const [download] = await Promise.all([page.waitForEvent('download'), frame.getByRole('button', { name: '导出', exact: true }).click()]);
    const path = resolve(output, name); await download.saveAs(path); await settle(); return { path, files: unzipSync(fs.readFileSync(path)) };
  };
  const assertRaw = (exported, original) => {
    const manifest = JSON.parse(strFromU8(exported['cfzn/mindplus/document.json']));
    for (const binding of manifest.source.entries) assert.deepEqual(exported[manifest.files.find(file => file.id === binding.fileId).storagePath], original[binding.path], binding.path);
    return manifest;
  };
  assert.equal(JSON.parse((await bridge('GET_PROJECT_JSON')).json).programMode, 'realtime');
  const initial = await snapshot(); await choose(uno);
  await page.getByRole('alert').filter({ hasText: '该项目属于上传模式' }).waitFor(); await settle();
  assert.deepEqual(await snapshot(), initial);
  // Controlled fixture setup only: a plain reviewed upload archive sets the
  // starting mode. The imports below always use the actual App/file chooser.
  const original = fs.readFileSync(uno), bytes = original.buffer.slice(original.byteOffset, original.byteOffset + original.byteLength);
  const normalized = normalizeImportProject(analyzeImportProject('uno.mp', bytes), 'page1');
  await page.evaluate(base64 => new Promise((resolve, reject) => {
    const target = document.querySelector('iframe').contentWindow, requestId = crypto.randomUUID();
    const timer = setTimeout(() => { removeEventListener('message', response); reject(Error('fixture load timeout')); }, 15000);
    function response(event) { if (event.source !== target || event.data.requestId !== requestId) return; clearTimeout(timer); removeEventListener('message', response); event.data.payload.ok ? resolve(event.data.payload.result) : reject(Error(event.data.payload.error.message)); }
    addEventListener('message', response); target.postMessage({ protocol: 'cfzn.openblock', version: 1, type: 'LOAD_PROJECT', requestId, payload: { bytes: Uint8Array.from(atob(base64), char => char.charCodeAt(0)).buffer, title: 'Controlled upload-mode fixture', dirty: false } }, location.origin);
  }), Buffer.from(normalized).toString('base64'));
  await settle(); const uploadFixture = await snapshot();
  const webUpload = resolve(root, '.runtime/mindplus-web-20261207/browser-exports/upload-empty.mpcode');
  await choose(webUpload); const importedEmpty = await loaded(uploadFixture.state.documentId);
  const emptyProject = JSON.parse(importedEmpty.json);
  assert.equal(emptyProject.programMode, 'upload'); assert.equal(emptyProject.device.deviceId, null);
  assert.equal(emptyProject.targets.flatMap(target => Object.values(target.blocks)).length, 0);
  const emptyExport = await exportFile('web-empty-upload.ob');
  assert.equal(assertRaw(emptyExport.files, unzipSync(fs.readFileSync(webUpload))).pages[0].migration.adapterVersion, '1.2.0');
  await choose(uno); const importedUno = await loaded(importedEmpty.state.documentId);
  assert.equal(importedUno.state.document.activePageId, 'page1'); assert.equal(JSON.parse(importedUno.json).programMode, 'upload');
  const unoExport = await exportFile('uno-complete.ob'), unoManifest = assertRaw(unoExport.files, unzipSync(original));
  await page.screenshot({ path: resolve(output, 'uno-direct.png') });
  await choose(gas, true); const importedGas = await loaded(importedUno.state.documentId);
  assert.equal(JSON.parse(importedGas.json).device.deviceId, 'firebeetleEsp32E');
  const blocks = JSON.parse(importedGas.json).targets.flatMap(target => Object.values(target.blocks));
  const sensors = blocks.filter(block => block.opcode === 'mindplusCompat_GetSensorList');
  assert.equal(sensors.length, 2); for (const sensor of sensors) { assert.equal(sensor.fields.Sensor[0], 'MQ2'); assert.equal(sensor.fields.PIN[0], '36'); }
  const gasExport = await exportFile('gas-complete.ob'), gasManifest = assertRaw(gasExport.files, unzipSync(fs.readFileSync(gas)));
  await choose(gasExport.path); const reopened = await loaded(importedGas.state.documentId);
  assert.equal(reopened.state.document.activePageId, 'page1'); assert.deepEqual(JSON.parse(reopened.json), JSON.parse(importedGas.json));
  await page.screenshot({ path: resolve(output, 'gas-direct-reopened.png') });
  const stagePath = resolve(root, '.runtime/mindplus-web-20261207/browser-exports/realtime-empty.mpcode');
  // Enter realtime through the existing page action, then use the actual
  // original-web realtime export through the App's file chooser.
  const current = await bridge('GET_STATE'); await bridge('SWITCH_DOCUMENT_PAGE', { documentId: current.documentId, editVersion: current.editVersion, pageId: 'page0' }); await settle();
  const beforeStage = await snapshot(); await choose(stagePath); const importedStage = await loaded(beforeStage.state.documentId);
  assert.equal(importedStage.state.document.activePageId, 'project'); assert.equal(JSON.parse(importedStage.json).programMode, 'realtime');
  assert.ok(chooserInputs.every(item => item.accept === '.ob,.sb3,.mp,.mpcode')); assert.equal(dialogTypes.includes('prompt'), false);
  assert.equal(api.physicalOpens, 0); assert.deepEqual(errors, []); assert.ok(!requests.some(item => /\/engine\/|\/builds|\/uploads|\/prepare/.test(item.path) && item.method === 'POST'));
  fs.writeFileSync(resolve(output, 'gui-direct-import.json'), JSON.stringify({ result: 'PASS', dist, capturedAssets, sourceHashes, readyState, chooserInputs, initial, uploadFixture, importedEmpty, importedUno, unoManifest, importedGas, gasManifest, reopened, importedStage, dialogs, dialogTypes, errors, requests, parentRequests,
    boundary: 'Final bundle App in guest mode and its original GUI. Toolbar chooser and actual GUI-provided import callback; controlled plain archive only establishes initial upload mode. Real original-web upload/realtime exports, community Uno/gas sources, complete OB export/reopen. All raw entries compared; no mode prompt, project execution, build/upload or physical hardware. Cancellation and mode races are separately tested against the actual App function.' }, null, 2));
  console.log('PASS direct App imports, mode mismatch preservation, complete raw export/reopen and zero mode prompts.');
}
