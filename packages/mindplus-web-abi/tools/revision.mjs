// Build-time evidence only. Imports registry data, never a source package factory.
import { readFileSync,writeFileSync } from 'node:fs';
import { dirname,join } from 'node:path';
import { fileURLToPath,pathToFileURL } from 'node:url';
import { createHash } from 'node:crypto';
import { registry } from '../registry.mjs';
const root=join(dirname(fileURLToPath(import.meta.url)),'..'),repo=join(root,'../..'),sha=b=>createHash('sha256').update(b).digest('hex');
const baselineSha='b521efbf549ec0c1773aa120a8278e4ebccabdd06db0902ca87375068d4b549d',baseline=join(repo,'.runtime/mindplus-web-abi-history',baselineSha,'package');
if(sha(readFileSync(join(baseline,'source-freeze.json')))!==baselineSha)throw Error('Wrong R1 source freeze');
const old=await import(pathToFileURL(join(baseline,'registry.mjs')).href);
const records=old.registry.map(record=>{
 const current=registry.find(r=>r.identity.mode===record.identity.mode&&r.identity.resourceId===record.identity.resourceId),digest=sha(JSON.stringify(record));
 if(!current||sha(JSON.stringify(current))!==digest)throw Error('R1 registry changed: '+record.identity.resourceId);
 if(record.file&&sha(readFileSync(join(baseline,record.file)))!==sha(readFileSync(join(root,record.file))))throw Error('R1 emitted package changed');
 return {identity:record.identity,recordSha256:digest,file:record.file,emittedSha256:record.file?sha(readFileSync(join(baseline,record.file))):null};
});
const shared=['generated/web-cpp-source.mjs','source-manifest.json','index.mjs','index.d.ts','getdevice-evidence.json','fixtures/uno-serial.ino','fixtures/firebeetle-serial.ino','fixtures/dfr0027-event.ino','fixtures/results.json'].map(path=>{
 const digest=sha(readFileSync(join(baseline,path)));if(digest!==sha(readFileSync(join(root,path))))throw Error('Shared R1 bytes changed: '+path);return{path,sha256:digest};
});
writeFileSync(join(root,'r1-compatibility.json'),JSON.stringify({schemaVersion:1,baselineFreezeSha256:baselineSha,records,shared},null,2)+'\n');
const inputs=['.runtime/mindplus-web-definition-ledger-20261207/definition-provider-ledger.json','.runtime/mindplus-web-definition-ledger-r2-20261207/ledger.json'];
const evidence=inputs.map(path=>({path,sha256:sha(readFileSync(join(repo,path))),value:JSON.parse(readFileSync(join(repo,path)))}));
const observations=new Map();
for(const row of evidence[0].value.rows){const value=row.selectedUnoEvidence?.definition?row.selectedUnoEvidence:row.baseEvidence;observations.set(row.identity.mode+'/'+row.identity.resourceId,{identity:row.identity,value,source:evidence[0].path});}
for(const row of evidence[1].value.rows)observations.set(row.identity.mode+'/'+row.identity.resourceId,{identity:row.identity,value:row.observed,source:evidence[1].path});
const rows=registry.map(record=>{
 const found=observations.get(record.identity.mode+'/'+record.identity.resourceId);
 if(!found||JSON.stringify(found.identity)!==JSON.stringify(record.identity))throw Error('Definition evidence identity mismatch');
 const value=found.value;
 return {identity:record.identity,evidence:found.source,constructor:value.constructor?'observed':'not-observed',getInfo:value.definition?'observed':'not-observed',scope:value.scope??'Static transform rejection; no target construction',selectedSourceBoard:value.selectedSourceBoard??null,providerPresence:Object.fromEntries(Object.entries(value.providers??{}).map(([role,p])=>[role,{state:p.state,declaredSlots:p.slots?.length??0,functionSlots:p.slots?.filter(s=>s.state==='function-present').length??0}])),menuStates:(value.menus??[]).reduce((o,m)=>(o[m.state]=(o[m.state]??0)+1,o),{}),emptyMenuArrays:(value.menus??[]).filter(m=>(m.state==='literal-array'||m.state==='callback-array')&&m.count===0).length,issues:(value.issues??[]).map(i=>({code:i.code,phase:i.phase??null,message:i.message??null})),frontendProjection:'unverified',generatorSemantics:'Only separately listed controlled sample capabilities are verified',runtimeSemantics:'Only separately listed controlled sample capabilities are verified',native:'unverified',physical:'not-tested'};
});
writeFileSync(join(root,'definition-observations.json'),JSON.stringify({schemaVersion:1,scope:'Definition/provider observations only, not runtime permission or all-feature readiness',sources:evidence.map(({path,sha256})=>({path,sha256})),rows},null,2)+'\n');
console.log(JSON.stringify({r1RecordsUnchanged:records.length,r1GeneratedUnchanged:records.filter(r=>r.file).length,sharedUnchanged:shared.length,observations:rows.length,definitions:rows.filter(r=>r.getInfo==='observed').length}));
