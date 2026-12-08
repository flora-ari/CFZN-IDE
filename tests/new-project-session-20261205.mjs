import assert from 'node:assert/strict';
import fs from 'node:fs';
import {webpack} from '../.runtime/sb2-compat-independent-20261203/loader.mjs';
const calls=[];
class Wire{
 constructor(){this.opened=false;this.receive=()=>{};this.onClose=()=>{};this.onOpen=()=>{};}
 setOnOpen(fn){this.onOpen=fn;}setOnClose(fn){this.onClose=fn;}setOnError(fn){this.onError=fn;}setHandleMessage(fn){this.receive=fn;}isOpen(){return this.opened;}
 open(){calls.push({op:'open'});this.opened=true;queueMicrotask(()=>this.onOpen());}
 close(){calls.push({op:'close'});this.opened=false;queueMicrotask(()=>this.onClose());}
 sendMessage(m){calls.push({op:'rpc',method:m.method});queueMicrotask(()=>{if(m.id!==undefined)this.receive({jsonrpc:'2.0',id:m.id,result:null});if(m.method==='discover')this.receive({jsonrpc:'2.0',method:'didDiscoverPeripheral',params:{peripheralId:'local:COM-MOCK',name:'Mock'}});});}
}
const VM=webpack(1180),vm=new VM();vm.attachStorage(webpack(92).a);vm.configureScratchLinkSocketFactory(()=>new Wire());
const events=[];vm.on('PROGRAM_MODE_UPDATE',e=>events.push({realtime:e.isRealtimeMode,device:vm.runtime.getDevice().deviceId}));
try{
 await vm.extensionManager.loadDeviceURL({deviceId:'arduinoUno',type:'arduino',pnpIdList:[]});
 vm.scanForPeripheral('arduinoUno');await new Promise(r=>setTimeout(r,10));vm.connectPeripheral('arduinoUno','local:COM-MOCK',115200);await new Promise(r=>setTimeout(r,20));
 const storage=webpack(92).a;const asset=await storage.load(storage.AssetType.Project,'0',storage.DataFormat.JSON);
 const selected=vm.runtime.getDevice().deviceId,closeBefore=calls.filter(c=>c.op==='close').length;
 assert.equal(selected,'arduinoUno');assert.ok(calls.some(c=>c.method==='connect'));
 await vm.loadProject(asset.data);await new Promise(r=>setTimeout(r,20));
 const result={beforeDevice:selected,afterDevice:vm.runtime.getDevice().deviceId,closeBefore,closeAfter:calls.filter(c=>c.op==='close').length,calls,scope:'Actual bundled VM loadProject(default) + Arduino serial RPC; fake wire, not GUI or physical serial'};
 assert.equal(result.afterDevice,null);assert.ok(result.closeAfter>closeBefore);
 fs.mkdirSync('tests/evidence/new-project-session-20261205',{recursive:true});fs.writeFileSync('tests/evidence/new-project-session-20261205/raw-clear-chain.json',JSON.stringify(result,null,2));console.log(JSON.stringify(result));
}finally{vm.runtime.dispose();}
