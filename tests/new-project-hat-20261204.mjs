import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {unzipSync} from '../apps/web/node_modules/fflate/esm/index.mjs';
import {newProjectArchive} from '../apps/web/src/editor-archive.ts';
import {webpack} from '../.runtime/sb2-compat-independent-20261203/loader.mjs';
const sha=b=>createHash('sha256').update(b).digest('hex');
const productFiles=['apps/web/src/editor-archive.ts','apps/web/src/openblock.ts'];const before=Object.fromEntries(productFiles.map(p=>[p,sha(fs.readFileSync(p))]));
const VM=webpack(1180),storage=webpack(92).a,vm=new VM();vm.attachStorage(storage);
const parse=bytes=>JSON.parse(Buffer.from(unzipSync(new Uint8Array(bytes))['project.json']));
const hats=json=>json.targets.flatMap(t=>Object.values(t.blocks).filter(b=>b.opcode==='event_whenarduinobegin').map(b=>({target:t.name,isStage:t.isStage,...b})));
try{
 const asset=await storage.load(storage.AssetType.Project,'0',storage.DataFormat.JSON);assert.ok(asset?.data);
 await vm.loadProject(asset.data);
 const original=await(await vm.saveProjectSb3()).arrayBuffer(),originalHash=sha(Buffer.from(original)),base=parse(original);
 assert.equal(hats(base).length,0);assert.ok(base.targets.some(t=>!t.isStage));
 assert.equal(newProjectArchive(original,false),original);
 const prepared=newProjectArchive(original,true),json=parse(prepared);assert.equal(json.programMode,'upload');assert.equal(hats(json).length,1);
 const hat=hats(json)[0];assert.equal(hat.isStage,false);assert.equal(hat.x,64);assert.equal(hat.y,64);assert.equal(hat.topLevel,true);assert.equal(hat.parent,null);assert.equal(hat.next,null);
 assert.deepEqual(json.device,base.device);assert.equal(hats(parse(newProjectArchive(prepared,true))).length,1);
 assert.equal(sha(Buffer.from(original)),originalHash,'default archive bytes must remain unchanged');
 // The real NEW_PROJECT caller captures upload only when the current runtime is upload.
 vm.runtime.setRealtimeMode(false);
 await vm.loadProject(new Uint8Array(prepared));assert.equal(vm.runtime.isRealtimeMode(),false);
 const loaded=JSON.parse(vm.toJSON());assert.equal(hats(loaded).length,1);assert.equal(hats(loaded)[0].x,64);assert.equal(hats(loaded)[0].y,64);
 const saved=await(await vm.saveProjectSb3()).arrayBuffer();await vm.loadProject(new Uint8Array(saved));
 const roundTrip=JSON.parse(vm.toJSON());assert.equal(vm.runtime.isRealtimeMode(),false);assert.equal(hats(roundTrip).length,1);assert.equal(hats(roundTrip)[0].x,64);assert.equal(hats(roundTrip)[0].y,64);assert.equal(vm.runtime.threads.length,0);
 const after=Object.fromEntries(productFiles.map(p=>[p,sha(fs.readFileSync(p))]));assert.deepEqual(after,before);
 fs.mkdirSync('tests/evidence/new-project-hat-20261204',{recursive:true});fs.writeFileSync('tests/evidence/new-project-hat-20261204/vm-roundtrip.json',JSON.stringify({result:'PASS',defaultTargets:base.targets.map(t=>({name:t.name,isStage:t.isStage,blocks:Object.keys(t.blocks).length})),defaultHatCount:0,uploadHat:hat,hatAfterLoad:1,hatAfterSaveReload:1,uploadModeRestored:true,defaultArchiveUnchanged:true,realtimeNewArchiveUnchanged:true,controllerUnchanged:true,productHashesBefore:before,productHashesAfter:after,scope:'real bundled VM + GUIStorage default, actual helper; no renderer/Blockly visual/green flag/native service/browser'},null,2));
 console.log('PASS actual default project → upload hat at 64,64 → VM save/reload: exactly one hat, upload mode, unchanged default/controller.');
}finally{vm.runtime.dispose();}
