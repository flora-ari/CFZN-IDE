import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {unzipSync} from '../apps/web/node_modules/fflate/esm/index.mjs';
import {webpack} from '../.runtime/sb2-compat-independent-20261203/loader.mjs';
const base='.runtime/case-import-20261203/collected/files/';
const paths=process.argv.length>2?process.argv.slice(2):['book-1-1-1/1-1.sb3','github-catching/catching.sb3','scratch-19340179/project.sb3'];
const rows=[];
for(const path of paths){
 const bytes=fs.readFileSync(base+path),sha=createHash('sha256').update(bytes).digest('hex');
 const zip=unzipSync(bytes),json=JSON.parse(Buffer.from(zip['project.json']));assert.ok(Array.isArray(json.targets));
 let references=0;for(const t of json.targets)for(const a of [...t.costumes,...t.sounds]){references++;assert.ok(zip[a.md5ext||a.assetId+'.'+a.dataFormat],path+': missing media');}
 const VM=webpack(1180),vm=new VM();vm.attachStorage(webpack(92).a);
 try{
  await vm.loadProject(new Uint8Array(bytes));
  const targets=vm.runtime.targets.filter(t=>t.isOriginal);assert.equal(targets.length,json.targets.length);assert.equal(targets.filter(t=>t.isStage).length,1);
  let loaded=0;for(const t of targets)for(const asset of [...t.sprite.costumes,...t.sprite.sounds]){assert.ok(asset.asset);assert.ok(!asset.broken);loaded++;}
  assert.equal(loaded,references);assert.equal(vm.runtime.threads.length,0);
  assert.equal(createHash('sha256').update(fs.readFileSync(base+path)).digest('hex'),sha);
  rows.push({path,bytes:bytes.length,sha256:sha,inputTargets:json.targets.length,loadedTargets:targets.length,stageCount:1,mediaReferences:references,loadedAssets:loaded,deviceFieldPresent:Object.hasOwn(json,'device'),cfznMetadata:Object.keys(json).filter(k=>/cfzn/i.test(k)),threads:0,sourceUnchanged:true});
 }finally{vm.runtime.dispose();}
}
fs.mkdirSync('tests/evidence/cases-20261203',{recursive:true});fs.writeFileSync('tests/evidence/cases-20261203/'+(paths.length===1?'real-vm-tower.json':'real-vm-three.json'),JSON.stringify({result:'PASS',rows,implementation:'unmodified bundled VM/GUIStorage factories; bootstrap exposure only',coverage:'actual archive loading and media assets; no renderer/audio decoding/green flag/browser/runtime execution/network/MinIO'},null,2));
console.log(JSON.stringify({result:'PASS',cases:rows}));
