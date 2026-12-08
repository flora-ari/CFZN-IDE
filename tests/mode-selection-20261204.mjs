// Run only after the controller/native selection candidate is frozen.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {HardwareSession} from '../apps/web/src/hardware-session.ts';
import {HardwareController} from '../apps/web/src/hardware-controller.ts';
import {ModeController} from '../apps/web/src/mode-controller.ts';
import {webpack} from '../.runtime/sb2-compat-independent-20261203/loader.mjs';
const calls=[],prompts=[];let stops=0;
globalThis.window={dispatchEvent(){},alert:text=>prompts.push(text)};
const VM=webpack(1180),vm=new VM();vm.attachStorage(webpack(92).a);
const rawStop=vm.stopAll.bind(vm);vm.stopAll=()=>{stops++;rawStop();};
const code='void setup(){} void loop(){}';
const source=()=>({deviceId:vm.runtime.getDevice().deviceId,code,documentId:1,editVersion:1,moduleIds:[],realtime:vm.runtime.isRealtimeMode()});
const session=new HardwareSession({getPorts:async()=>[],requestPort:async()=>{throw Error('No hardware authorization');}});
const request=async(url,init)=>{const p=new URL(url).pathname;calls.push({path:p,method:init?.method??'GET'});if((init?.method??'GET')!=='GET')throw Error('Unexpected job POST');if(p==='/capabilities')return Response.json({protocolVersion:1,executionHost:'local',toolchain:{cliVersion:'fake',description:'fixture'},profiles:[{id:'uno',deviceId:'arduinoUno',label:'Uno',chip:'avr',fqbn:'arduino:avr:uno',compileAvailable:true,uploadAvailable:true,realtimeAvailable:true}]});if(p==='/ports')return Response.json({items:[{portId:'COM-MOCK-5',displayName:'Mock OS port'}]});return new Response('',{status:404});};
const hardware=new HardwareController(session,source,'http://selection.test',()=>{},request,async()=>{});
assert.equal(typeof hardware.selectionIssue,'function','Await frozen selection API');assert.equal(typeof hardware.requireSelection,'function');
const store={getState:()=>({scratchGui:{code:{isCodeEditorLocked:true,codeEditorValue:code}}})};
const mode=new ModeController(vm,()=>store,()=>'',()=>{},next=>{const issue=next==='upload'?hardware.selectionIssue(true):'';if(issue)window.alert(issue);return issue;});
try{
 const asset=await webpack(92).a.load(webpack(92).a.AssetType.Project,'0',webpack(92).a.DataFormat.JSON);await vm.loadProject(asset.data);await hardware.refresh();stops=0;
 const missingBefore=vm.toJSON();await mode.chooseMode('upload');assert.equal(stops,0);assert.equal(mode.editorMode,'programming');assert.equal(vm.toJSON(),missingBefore);assert.equal(prompts.length,1);assert.ok(hardware.selectionIssue(false));
 await vm.extensionManager.loadDeviceURL({deviceId:'arduinoUno',type:'arduino',pnpIdList:[]});hardware.changed();stops=0;
 assert.equal(hardware.selectionIssue(false),'','compile requires no serial selection');assert.ok(hardware.selectionIssue(true));
 const boardBefore=vm.toJSON();await mode.chooseMode('upload');assert.equal(stops,0);assert.equal(vm.toJSON(),boardBefore);assert.equal(prompts.length,2);
 hardware.configure('uno','COM-MOCK-5');assert.equal(session.status,'disconnected');assert.equal(hardware.selectionIssue(true),'');
 const target=vm.editingTarget;target.blocks.createBlock({id:'keep-block',opcode:'event_whenflagclicked',next:null,parent:null,inputs:{},fields:{},shadow:false,topLevel:true,x:90,y:110});
 const preserved=JSON.stringify(target.blocks._blocks);await mode.chooseMode('upload');assert.equal(mode.editorMode,'upload');await mode.chooseMode('programming');await mode.chooseMode('upload');
 assert.equal(stops,3);assert.equal(hardware.portId,'COM-MOCK-5');assert.equal(hardware.profileId,'uno');assert.equal(vm.runtime.getDevice().deviceId,'arduinoUno');assert.equal(JSON.stringify(vm.editingTarget.blocks._blocks),preserved);assert.equal(calls.filter(c=>c.method==='POST').length,0);
 fs.mkdirSync('tests/evidence/mode-preserve-20261204',{recursive:true});fs.writeFileSync('tests/evidence/mode-preserve-20261204/selection.json',JSON.stringify({result:'PASS',real:'bundled VM/blocks + actual HardwareController/HardwareSession/ModeController',network:'injected fake GET only',missingPrompts:prompts,stopCalls:stops,preservedBlockDigest:createHash('sha256').update(preserved).digest('hex'),closedExplicitOSPortAccepted:true,calls,scope:'controller and raw VM, not mounted original GUI or native alert integration'},null,2));
 console.log('PASS real controller/raw VM selection guards before stop; board+closed explicit OS port permits switch; blocks/profile/port retained.');
}finally{hardware.toolchains.dispose();vm.runtime.dispose();delete globalThis.window;}
