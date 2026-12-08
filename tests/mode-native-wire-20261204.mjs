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
 const selected=vm.runtime.getDevice().deviceId,closeBefore=calls.filter(c=>c.op==='close').length;
 assert.equal(selected,'arduinoUno');assert.ok(calls.some(c=>c.method==='connect'));
 vm.runtime.setRealtimeMode(false);await new Promise(r=>setTimeout(r,20));vm.runtime.setRealtimeMode(true);await new Promise(r=>setTimeout(r,20));
 assert.equal(vm.runtime.getDevice().deviceId,selected);assert.equal(calls.filter(c=>c.op==='close').length,closeBefore);
 fs.mkdirSync('tests/evidence/mode-preserve-20261204',{recursive:true});fs.writeFileSync('tests/evidence/mode-preserve-20261204/raw-vm-wire.json',JSON.stringify({result:'PASS narrow non-reproduction',real:'bundled VM/runtime/Arduino device and serial RPC implementation',transport:'controlled wire only, not physical serial or GUI',selected,events,calls,modeInducedCloses:0,scope:'immediate raw mode roundtrip only; no native GUI mount, no firmata readiness/long-term heartbeat, no claim user fault reproduced'},null,2));
 console.log(JSON.stringify({selected,events,modeInducedCloses:0,rpcs:calls.filter(c=>c.op==='rpc').map(c=>c.method)}));
}finally{vm.runtime.dispose();}
