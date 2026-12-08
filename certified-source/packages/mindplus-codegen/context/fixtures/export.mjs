import { mkdir, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { createSourceContext } from '../index.mjs';
import { invokeCore } from '../../core/index.mjs';
const c = createSourceContext({ snapshot: { documentId: 1, editVersion: 0, pageId: 'page1', pageEditRevision: 0 }, sourceBoard: 'arduino' }), h = c.enterHeader({ id: 'main', kind: 'main' });
c.addInclude('Arduino', '#include <Arduino.h>');
c.callModule('arduino', 'arduino_set_pinMode', { id: 'mode' }, { PIN: { code: '13' }, PINMODE: { code: 'OUTPUT' } }, { nodeId: 'mode' });
c.appendCurrentCode('setup');
for (const [index, level] of ['HIGH', 'LOW'].entries()) {
    c.callModule('arduino', 'arduino_set_digital', { id: 'led' + index }, { PIN: { code: '13' }, LEVEL: { code: level } }, { nodeId: 'led' + index });
    c.appendCurrentCode('loop');
    c.beginNode({ nodeId: 'wait' + index });
    invokeCore('control', 'control_wait', c, {}, { DURATION: { code: '0.5' } });
    c.appendCurrentCode('loop');
}
c.leaveHeader(h);
const result = c.finishSections();
if (!result.ok)
    throw Error(JSON.stringify(result.diagnostics));
const dir = new URL('./blink/', import.meta.url);
await mkdir(dir, { recursive: true });
await writeFile(new URL('sketch.ino', dir), result.text);
await writeFile(new URL('result.json', dir), JSON.stringify(result, null, 2) + '\n');
console.log(JSON.stringify({ entryPoint: new URL('sketch.ino', dir).pathname, sizeBytes: Buffer.byteLength(result.text), sha256: createHash('sha256').update(result.text).digest('hex'), status: 'controlled-source-driver-awaiting-independent-SDK-compile', hardwareOpened: false }));
