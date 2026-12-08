import fs from 'node:fs';import path from 'node:path';import assert from 'node:assert/strict';import {registerHooks} from 'node:module';import {createHash} from 'node:crypto';import ts from '../apps/web/node_modules/typescript/lib/typescript.js';import {webpack} from '../.runtime/sb2-compat-independent-20261203/loader.mjs';
registerHooks({resolve(s,c,next){if(s.startsWith('.')&&!path.extname(s)){const u=new URL(s+'.ts',c.parentURL);if(fs.existsSync(u))return next(u.href,c);}return next(s,c);},load(u,c,next){if(u.endsWith('.css'))return{format:'module',source:'export {};',shortCircuit:true};if(u.endsWith('.ts'))return{format:'module',source:ts.transpileModule(fs.readFileSync(new URL(u),'utf8').replaceAll('import.meta.env','({})'),{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText,shortCircuit:true};return next(u,c);}});

const {installExtensionAdapter}=await import('../apps/web/src/extensions/adapter.ts');
const {capabilitiesFromInfo}=await import('../apps/web/src/extensions/controller-compatibility.ts');
const {newProjectArchive}=await import('../apps/web/src/editor-archive.ts');
const calls=[];class Wire{
 constructor(){this.opened=false;this.receive=()=>{};this.onClose=()=>{};this.onOpen=()=>{};}
 setOnOpen(fn){this.onOpen=fn;}setOnClose(fn){this.onClose=fn;}setOnError(fn){this.onError=fn;}setHandleMessage(fn){this.receive=fn;}isOpen(){return this.opened;}
 open(){calls.push({op:'open'});this.opened=true;queueMicrotask(()=>this.onOpen());}
 close(){calls.push({op:'close'});this.opened=false;queueMicrotask(()=>this.onClose());}
 sendMessage(m){calls.push({op:'rpc',method:m.method});queueMicrotask(()=>{if(m.id!==undefined)this.receive({jsonrpc:'2.0',id:m.id,result:null});if(m.method==='discover')this.receive({jsonrpc:'2.0',method:'didDiscoverPeripheral',params:{peripheralId:'local:COM-MOCK',name:'Mock'}});});}
}

const oldFetch=globalThis.fetch;globalThis.fetch=async u=>{assert.equal(String(u),'/openblock-vendor/device-descriptions.json');return Response.json(JSON.parse(fs.readFileSync('apps/web/dist/openblock-vendor/device-descriptions.json')));};
const VM=webpack(1180),vm=new VM(),storage=webpack(92).a;vm.attachStorage(storage);vm.configureScratchLinkSocketFactory(()=>new Wire());
try{
 const asset=await storage.load(storage.AssetType.Project,'0',storage.DataFormat.JSON);await vm.loadProject(asset.data);const blank=await(await vm.saveProjectSb3()).arrayBuffer();
 await vm.extensionManager.loadDeviceURL({deviceId:'arduinoUno',type:'arduino',pnpIdList:[]});
 vm.scanForPeripheral('arduinoUno');await new Promise(r=>setTimeout(r,10));vm.connectPeripheral('arduinoUno','local:COM-MOCK',115200);await new Promise(r=>setTimeout(r,20));
 const desc=JSON.parse(fs.readFileSync('apps/web/dist/openblock-vendor/device-descriptions.json')).descriptions.arduinoUno;const caps=capabilitiesFromInfo(desc,'arduino','arduinoUno');
 const B={Device:{getDeviceId:()=>vm.runtime.getDevice().deviceId,getPinOptions:op=>(caps.get(op)?.fields.get('PIN')??[]).map(v=>[v,v])}};
 vm.runtime.on('DEVICE_EXTENSION_ADDED',e=>{if(e.defineMessages)e.defineMessages(B);});
 const adapter=installExtensionAdapter(vm,[{deviceId:'arduinoUno'}],{getStore:()=>({getState:()=>({scratchGui:{device:{deviceId:vm.runtime.getDevice().deviceId}}})}),getBlockly:()=>B,onChanged(){},isProjectLoading:()=>true,presentation:{reset(){}}});
 const manager=vm.extensionManager,clear=manager.clearDevice,records=[];
 for(const upload of [true,false]){
  vm.editingTarget.blocks.createBlock({id:'old-block',opcode:'event_whenflagclicked',next:null,parent:null,inputs:{},fields:{},shadow:false,topLevel:true,x:1,y:2});
  vm.runtime.addDeviceExtension('old-module','<xml/>',undefined);assert.ok(vm.runtime.getLoadedDeviceExtension().includes('old-module'));
  const count=calls.filter(c=>c.op==='close').length,device=vm.runtime.getDevice();
  await adapter.withNewProjectDevice(()=>vm.loadProject(newProjectArchive(blank,upload)));
  assert.equal(vm.runtime.getDevice().deviceId,'arduinoUno');assert.equal(vm.runtime.getDevice(),device);
  assert.equal(calls.filter(c=>c.op==='close').length,count);assert.equal(manager.clearDevice,clear);assert.equal(adapter.preservingNewProject,false);assert.equal(adapter.creatingNewProject,false);
  const project=JSON.parse(vm.toJSON()),blocks=project.targets.flatMap(t=>Object.values(t.blocks));assert.equal(project.targets.some(t=>Object.hasOwn(t.blocks,'old-block')),false);assert.equal(vm.runtime.getLoadedDeviceExtension().length,0);assert.equal(blocks.filter(b=>b.opcode==='event_whenarduinobegin').length,upload?1:0);records.push({upload,hatCount:upload?1:0,deviceSameInstance:true,closeCount:count,oldModuleCleared:true});
 }
 await assert.rejects(adapter.withNewProjectDevice(async()=>{throw Error('controlled failure');}),/controlled failure/);assert.equal(manager.clearDevice,clear);assert.equal(adapter.preservingNewProject,false);assert.equal(adapter.creatingNewProject,false);
 manager.clearDevice();assert.equal(vm.runtime.getDevice().deviceId,null);
 await adapter.withNewProjectDevice(async()=>{assert.equal(adapter.creatingNewProject,true);assert.equal(adapter.preservingNewProject,false);await vm.loadProject(blank);});
 assert.equal(vm.runtime.getDevice().deviceId,null);assert.equal(adapter.creatingNewProject,false);assert.equal(manager.clearDevice,clear);
 await assert.rejects(adapter.withNewProjectDevice(async()=>{assert.equal(adapter.creatingNewProject,true);throw Error('no-board failure');}),/no-board failure/);assert.equal(adapter.creatingNewProject,false);
 const result={noBoardDoesNotAutoSelect:true,scopeClearedOnNoBoardFailure:true,result:'PASS',records,calls,boundary:'Actual adapter and bundled VM loading default archives; fake RPC wire, store/Blockly readiness facade; no GUI mount, hardware session, manual-source UI or browser claim. old-module registered via public runtime API, not full module toolbox loading.',adapterSha:createHash('sha256').update(fs.readFileSync('apps/web/src/extensions/adapter.ts')).digest('hex')};fs.writeFileSync('tests/evidence/new-project-session-20261205/adapter.json',JSON.stringify(result,null,2));console.log(JSON.stringify(result));
}finally{vm.runtime.dispose();globalThis.fetch=oldFetch;}

