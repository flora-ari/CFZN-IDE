import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
const root=path.resolve('.runtime/case-import-20261203/collected');
const data=fs.readFileSync(path.join(root,'manifest.json'));const manifest=JSON.parse(data);
const count=(items)=>({cards:items.length,variants:items.reduce((n,i)=>n+i.variants.length,0)});
assert.equal(manifest.items.length,192);assert.equal(new Set(manifest.items.map(i=>i.id)).size,192);
const groups={};for(const kind of ['local','github','scratch'])groups[kind]=manifest.items.filter(i=>i.sources.some(s=>s.kind===kind));
assert.deepEqual(count(groups.local),{cards:86,variants:192});assert.deepEqual(count(groups.github),{cards:5,variants:5});assert.deepEqual(count(groups.scratch),{cards:101,variants:101});
const validCategories=new Set(['math','language','science','music','games','animation']);const categoryCounts={};
let normal=0,exercises=0,maxBytes=0;
const fileCheck=rel=>{const resolved=path.resolve(root,rel);assert.ok(resolved.startsWith(root+path.sep));assert.ok(fs.statSync(resolved).isFile());return resolved;};
for(const item of manifest.items){
 assert.ok(item.categoryIds.length);assert.equal(new Set(item.categoryIds).size,item.categoryIds.length);for(const c of item.categoryIds){assert.ok(validCategories.has(c));categoryCounts[c]=(categoryCounts[c]||0)+1;}
 assert.equal(new Set(item.variants.map(v=>v.id)).size,item.variants.length);assert.ok(item.variants.some(v=>v.id===item.defaultVariantId));
 fileCheck(item.coverFile);
 for(const v of item.variants){assert.equal(v.format,'sb3');const size=fs.statSync(fileCheck(v.file)).size;assert.ok(size>0&&size<=128*1024**2);maxBytes=Math.max(maxBytes,size);}
 if(groups.local.includes(item)){if(item.variants.some(v=>v.id==='normal')){normal++;assert.equal(item.defaultVariantId,'normal');assert.equal(item.variants.length,2);}else{exercises++;assert.equal(item.variants.length,4);const first=[...item.variants].sort((a,b)=>a.file.localeCompare(b.file,'zh-CN',{numeric:true}))[0];assert.equal(item.defaultVariantId,first.id);}}
 for(const s of item.sources){assert.ok(Array.isArray(s.authors));assert.ok(s.license);if(s.kind==='scratch')assert.equal(s.url,`https://scratch.mit.edu/projects/${s.sourceId}/`);}
}
assert.equal(normal,76);assert.equal(exercises,10);
const ids=groups.scratch.flatMap(i=>i.sources.filter(s=>s.kind==='scratch').map(s=>s.sourceId));assert.equal(new Set(ids).size,101);
const members=collection=>groups.scratch.filter(i=>i.sources.some(s=>s.kind==='scratch'&&s.collections?.includes(collection)));
const explore=members('explore');assert.equal(explore.length,31);
const union=groups.scratch.filter(i=>i.sources.some(s=>s.kind==='scratch'&&s.collections?.some(c=>c==='explore'||c==='popular')));assert.equal(union.length,100);
const specified=members('specified');for(const id of ['159330855','660581702'])assert.ok(specified.some(i=>i.sources.some(s=>s.sourceId===id)));
const normalization=JSON.parse(fs.readFileSync(path.join(root,'normalization-report.json')));assert.equal(Object.keys(normalization).length,13);
const tower=normalization['scratch-15200040'];assert.equal(tower.penSnapshotUsedByImporter,false);assert.equal(tower.legacyPenSnapshot,'1810d7d89af5da917212430f465d2aca.png');
const digest=bytes=>createHash('sha256').update(bytes).digest('hex');
for(const [id,n] of Object.entries(normalization)){assert.equal(n.greenFlag,false);assert.equal(n.engineStarted,false);assert.equal(digest(fs.readFileSync(path.join(root,'upstream',id+'-project.json'))),n.sourceSha256);assert.equal(digest(fs.readFileSync(path.join(root,'files',id,'project.sb3'))),n.sha256);}
const result={result:'PASS',manifestSha256:digest(data),totals:count(manifest.items),groups:Object.fromEntries(Object.entries(groups).map(([k,v])=>[k,count(v)])),normalDefaults:normal,naturalExerciseDefaults:exercises,categoryCounts,scratchExplore:explore.length,scratchExplorePopularUnion:union.length,scratchSpecified:specified.map(i=>i.id),uniqueScratchIds:101,normalizedSB2:13,maxArchiveBytes:maxBytes,towerLegacySnapshotRecorded:true,scope:'read-only manifest/file/default/source/category audit; root owns full archive dry-run and MinIO publication'};
fs.writeFileSync('tests/evidence/cases-20261203/manifest-audit.json',JSON.stringify(result,null,2));console.log(JSON.stringify(result));
