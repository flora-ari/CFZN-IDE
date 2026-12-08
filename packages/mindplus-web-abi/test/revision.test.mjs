import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { registry } from '../registry.mjs';
const sha=b=>createHash('sha256').update(b).digest('hex');
test('R2 preserves all 464 R1 identities, registry records, emitted packages and shared collector/default fixtures',()=>{
 const old=JSON.parse(readFileSync(new URL('../r1-compatibility.json',import.meta.url)));
 assert.equal(old.baselineFreezeSha256,'b521efbf549ec0c1773aa120a8278e4ebccabdd06db0902ca87375068d4b549d');
 assert.equal(old.records.length,464);assert.equal(registry.length,523);
 for(const record of old.records){const current=registry.find(r=>r.identity.mode===record.identity.mode&&r.identity.resourceId===record.identity.resourceId);assert.ok(current);assert.deepEqual(current.identity,record.identity);assert.equal(sha(JSON.stringify(current)),record.recordSha256);if(record.file)assert.equal(sha(readFileSync(new URL('../'+record.file,import.meta.url))),record.emittedSha256);}
 for(const file of old.shared)assert.equal(sha(readFileSync(new URL('../'+file.path,import.meta.url))),file.sha256);
 const observations=JSON.parse(readFileSync(new URL('../definition-observations.json',import.meta.url)));
 assert.equal(observations.rows.length,523);assert.equal(observations.rows.filter(r=>r.getInfo==='observed').length,509);
 for(const row of observations.rows){const record=registry.find(r=>r.identity.mode===row.identity.mode&&r.identity.resourceId===row.identity.resourceId);assert.deepEqual(row.identity,record.identity);assert.equal(row.native,'unverified');assert.equal(row.frontendProjection,'unverified');for(const provider of Object.values(row.providerPresence))assert.equal(provider.declaredSlots,provider.functionSlots);}
});
