import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createCatalog, objectReader, sha256, validateRef, readJson, coverUrl, imageInfo, LIMITS } from '../catalog.mjs';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..'),bytes=name=>readFileSync(resolve(root,name)),json=name=>JSON.parse(bytes(name));
const lock=json('source-lock.json'),assets=json('asset-lock.json'),read=objectReader(root),r2=createCatalog(lock,read),r3=createCatalog(lock,read,assets),clone=x=>structuredClone(x);
test('optional asset parameter preserves R1/R2 exact bytes and R2 source lock hash',()=>{
 assert.equal(sha256(bytes('source-lock.json')),'3ba0a3f57a0917f70d39f39916ee62c2fae2d663a4cadf65045491863fbeff0a');assert.deepEqual(bytes('source-lock.json'),bytes('history/r2/source-lock.json'));
 assert.equal(r2.version,'7590e2f592be079b2098e851c0912d46575f2aad83434d2a14cff330ccecb79b');assert.deepEqual(r2.bytes,bytes(`catalog/${r2.version}/index.json`));
 const r1=createCatalog(json('history/r1/source-lock.json'),read);assert.equal(r1.version,'4d6f8c0fb6243081eb77369334b2e80a0a13e0fcb8c68b387f83f4f736e00b52');assert.deepEqual(r1.bytes,bytes(`catalog/${r1.version}/index.json`));
});
test('only 523 covers change across all 1059 entries; all old code/native/raw metadata stays equal',()=>{
 const previous=new Map(r2.index.packages.map(e=>[`${e.mode}/${e.kind}/${e.resourceId}`,e]));let changed=0;
 for(const e of r3.index.packages){const old=previous.get(`${e.mode}/${e.kind}/${e.resourceId}`);assert.deepEqual({...e,cover:null},old);if(e.cover)changed++;else assert.equal(e.config,null);assert.equal(e.packageTree,null);assert.equal(e.abiReview,'unreviewed');}
 assert.equal(changed,523);for(const field of ['sources','metadata','coreIndex','libraryIndex'])assert.deepEqual(r3.index[field],r2.index[field]);
 assert.equal(r3.coverage.codeBytes,38917775);assert.equal(r3.coverage.imageBytes,70324043);assert.equal(r3.coverage.totalBytes,109241818);assert.equal(r3.coverage.imageObjects,417);
 assert(r3.coverage.codeBytes<=LIMITS.codeTotal&&r3.coverage.imageBytes<=LIMITS.imageTotal&&r3.coverage.totalBytes<=LIMITS.total&&r3.coverage.indexBytes<=LIMITS.index);
});
test('all original bodies and actual types/dimensions match; 11 MIME/name conflicts remain JPEG bytes',()=>{
 const evidence=json('provenance/r3/RESULT.json');assert.equal(evidence.records.length,523);const conflicts=evidence.records.filter(r=>r.httpMimeConflict||r.urlExtensionConflict);assert.equal(conflicts.length,11);
 const map=new Map(assets.covers.map(a=>[`${a.mode}/${a.kind}/${a.resourceId}`,a]));
 for(const record of evidence.records){assert(record.ok);const ref=record.candidateRef,b=read(ref),info=imageInfo(b);assert.equal(sha256(b),record.sha256);assert.equal(b.length,record.bytes);assert.deepEqual(info,{mediaType:record.media.mime,width:record.media.width,height:record.media.height});for(const a of record.associations)assert.deepEqual(map.get(`${a.mode}/${a.kind}/${a.resourceId}`).cover,ref);}
 for(const r of conflicts){assert.equal(r.candidateRef.mediaType,'image/jpeg');assert(r.candidateRef.path.endsWith('/asset.jpg'));assert.equal(imageInfo(read(r.candidateRef)).mediaType,'image/jpeg');}
});
test('asset identity, original value, URL, duplicate/missing versions and dimensions reject',()=>{
 for(const change of [a=>{a.covers[0].configSha256='a'.repeat(64);},a=>{a.covers[0].resourceId=a.covers[1].resourceId;},a=>{a.covers[0].originalCover='./wrong.png';},a=>{a.covers[0].cover.sourceUrl=a.covers[1].cover.sourceUrl;},a=>{a.covers[0].width++;},a=>{a.covers[1]=a.covers[0];},a=>{a.covers.pop();}]){const bad=clone(assets);change(bad);assert.throws(()=>createCatalog(lock,read,bad));}
 assert.throws(()=>createCatalog(json('history/r1/source-lock.json'),read,assets),/exact original R2/);
});
test('image bytes/SHA/type and resource-directory traversal refuse substitutions; readJson stays JSON only',()=>{
 const ref=assets.covers[0].cover;
 assert.throws(()=>createCatalog(lock,r=>r.path===ref.path?Buffer.from('corrupt'):read(r),assets),/bytes mismatch/);
 const wrong=clone(ref);wrong.mediaType=ref.mediaType==='image/png'?'image/jpeg':'image/png';assert.throws(()=>validateRef(wrong),/object path/);
 assert.throws(()=>readJson(ref,read),/Expected JSON/);
 for(const value of ['../x.png','%2e%2e/x.png','%252e%252e/x.png','//example.com/x.png','https://resource.mindplus.top/other.png','data:image/png,x','./a.png?x=1','./a.png#x','./x\\y.png'])assert.throws(()=>coverUrl(value,lock.collected[0].config.sourceUrl));
 assert.equal(coverUrl('./images/example.png',lock.collected[0].config.sourceUrl),new URL('./images/example.png',lock.collected[0].config.sourceUrl).href);
 const over=clone(ref);over.bytes=LIMITS.image+1;assert.throws(()=>validateRef(over),/budget/);
});
