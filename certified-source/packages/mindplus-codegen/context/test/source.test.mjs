import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { test } from 'node:test';
import { SourceMethods } from '../source-methods.mjs';
import { createSourceContext } from '../index.mjs';
const hash = b => createHash('sha256').update(b).digest('hex');
test('38 original functions retain source text/body; init/finish provenance is recorded', async () => { const m = JSON.parse(await readFile(new URL('../source-manifest.json', import.meta.url))); assert.equal(m.methods.length, 38); for (const method of m.methods)
    assert.equal(hash(SourceMethods.prototype[method.name].toString()), method.functionSha256); assert.deepEqual(m.ownerMethods.map(m => m.name), ['init', 'finish']); });
test('builtin module calls share builtin identities even when driver namespace is third-party', () => { const c = createSourceContext({ snapshot: { documentId: 1, editVersion: 0, pageId: 'page1', pageEditRevision: 0 }, sourceBoard: 'arduino', namespace: { kind: 'third-party', author: 'a', extensionId: 'b' } }); c.callModule('microTouch', 'readKeyNormalMode', { id: 'b' }, {}, { nodeId: 'b' }); assert.equal(c.thread.main.setupInitCode['microTouch.begin'], 'microTouch.begin();'); c.addSetup('microTouch.begin', 'thirdInit();'); const key = c.getCodeId('microTouch.begin'); assert.notEqual(key, 'microTouch.begin'); assert.equal(c.thread.main.setupInitCode[key], 'thirdInit();'); });
test('original series data and FireBeetle owner normalization remain separate from labels', () => { const base = { snapshot: { documentId: 1, editVersion: 0, pageId: 'page1', pageEditRevision: 0 } }, esp = createSourceContext({ ...base, sourceBoard: 'esp32' }), fire = createSourceContext({ ...base, sourceBoard: 'fireBeetleEsp32E' }); assert.equal(esp.getBoardSeries(esp.board), 'mpythonSeries'); assert.equal(fire.board, 'firebeetleesp32e'); assert.equal(fire.getBoardSeries(fire.board), null); assert.equal(fire.getBoardSeries('fireBeetleEsp32E'), 'mpythonSeries'); });
