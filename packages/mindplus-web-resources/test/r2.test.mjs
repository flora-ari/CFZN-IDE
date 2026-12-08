import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createCatalog, objectReader, sha256, rawRecords } from '../catalog.mjs';
import { reconstructR2 } from '../append-r2.mjs';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..'),bytes=name=>readFileSync(resolve(root,name)),json=name=>JSON.parse(bytes(name));
const lock=json('source-lock.json'),old=json('history/r1/source-lock.json'),additions=json('provenance/r2/source-lock-additions.json'),read=objectReader(root),current=createCatalog(lock,read);
test('same pure producer rebuilds historical 464 and current 523 exactly with no research inputs',()=>{
 const both=reconstructR2(root);assert.deepEqual(both.sourceLockBytes,bytes('source-lock.json'));assert.deepEqual(both.result.bytes,current.bytes);
 assert.equal(both.historical.version,'4d6f8c0fb6243081eb77369334b2e80a0a13e0fcb8c68b387f83f4f736e00b52');
 assert.deepEqual(both.historical.bytes,bytes(`catalog/${both.historical.version}/index.json`));
});
test('original 464 pairs, four catalogs, metadata and native indexes remain deep equal and exact bytes',()=>{
 const map=new Map(lock.collected.map(x=>[`${x.mode}/${x.kind}/${x.resourceId}`,x]));
 for(const entry of old.collected)assert.deepEqual(map.get(`${entry.mode}/${entry.kind}/${entry.resourceId}`),entry);
 for(const name of ['sources','metadata','coreIndex','libraryIndex'])assert.deepEqual(lock[name],old[name]);
 const previous=createCatalog(old,read),oldEntries=new Map(previous.index.packages.filter(x=>x.main).map(x=>[`${x.mode}/${x.kind}/${x.resourceId}`,x]));
 for(const entry of current.index.packages){const original=oldEntries.get(`${entry.mode}/${entry.kind}/${entry.resourceId}`);if(original)assert.deepEqual(entry,original);}
});
test('59 new pairs and 118 source bodies correspond exactly; DFR0715 missing isDevice remains absent',()=>{
 assert.equal(additions.collected.length,59);assert.equal(additions.localObjects.length,118);
 const records=rawRecords(current.index,read);
 for(const entry of additions.collected){
  const config=JSON.parse(read(entry.config)),raw=records.get(`${entry.mode}/${entry.kind}/${entry.resourceId}`).row;
  assert.deepEqual(config,raw);for(const ref of [entry.config,entry.main]){assert.equal(sha256(read(ref)),ref.sha256);assert.equal(read(ref).length,ref.bytes);}
 }
 const unusual=additions.collected.find(x=>x.resourceId==='ext-DFRobot-DFR0715@0.0.2');assert.equal(Object.hasOwn(JSON.parse(read(unusual.config)),'isDevice'),false);
 assert.equal(additions.rootAdmissionDecision.kindEvidence,'catalog-and-source-url');
 assert(current.index.packages.every(x=>x.packageTree===null&&x.cover===null&&x.abiReview==='unreviewed'));
});
