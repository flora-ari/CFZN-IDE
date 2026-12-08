import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {registerHooks} from 'node:module';
import ts from '../apps/web/node_modules/typescript/lib/typescript.js';
import React from '../apps/web/node_modules/react/index.js';
import {renderToStaticMarkup} from '../apps/web/node_modules/react-dom/server.node.js';
import {webpack} from '../.runtime/sb2-compat-independent-20261203/loader.mjs';
registerHooks({resolve(s,c,next){if(s.startsWith('.')&&!path.extname(s)){const u=new URL(s+'.ts',c.parentURL);if(fs.existsSync(u))return next(u.href,c);}return next(s,c);},load(u,c,next){if(u.endsWith('.css'))return{format:'module',source:'export {};',shortCircuit:true};if(u.endsWith('.ts'))return{format:'module',source:ts.transpileModule(fs.readFileSync(new URL(u),'utf8').replaceAll('import.meta.env','({})'),{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText,shortCircuit:true};return next(u,c);}});
const {nativeHardware}=await import('../apps/web/src/native-hardware.ts');
const {modeUi}=await import('../apps/web/src/mode-ui.ts');
const {ModeController}=await import('../apps/web/src/mode-controller.ts');
const {UploadProgressModel,renderUploadProgress}=await import('../apps/web/src/upload-progress.ts');
const prompts=[],events=[],network=[],dispatched=[];const oldFetch=globalThis.fetch;
globalThis.fetch=async(url,init)=>{network.push({url:String(url),method:init?.method??'GET'});throw Error('No network permitted in missing-selection UI fixture');};
globalThis.window={alert:m=>prompts.push(m),addEventListener:(name,fn)=>events.push([name,fn]),dispatchEvent(){}};
const VM=webpack(1180),vm=new VM();let deviceId=null;const code='EXISTING-CODE';
const state={scratchGui:{connectionModal:{peripheralName:null},hardwareConsole:{baudrate:'115200'},code:{isCodeEditorLocked:true,codeEditorValue:code}}};
const store={getState:()=>state,dispatch:action=>dispatched.push(action)};
const link={base:'http://forbidden.test',state:{status:'missing'},reason:'Link offline',instanceId:undefined,ensureReady:async()=>{throw Error('Link offline');},subscribe:()=>()=>{}};
const ui=nativeHardware(link,vm,()=>({deviceId,code,documentId:7,editVersion:9,moduleIds:[],realtime:false,programming:false}),()=>store);
const mode=new ModeController(vm,()=>store,()=>'',()=>{});
try{
 const collected=[];const R={...React,createElement:(...args)=>{const e=React.createElement(...args);if(e.type==='button')collected.push(e);return e;}};
 const views=modeUi(()=>mode,()=>ui);
 renderToStaticMarkup(views.renderWorkspace(R,()=>null,{isCodeEditorLocked:true,codeEditorValue:code,codeEditorOptions:{}}));
 const text=n=>Array.isArray(n)?n.map(text).join(''):typeof n==='string'?n:'';
 const upload=collected.find(b=>text(b.props.children).includes('上传到设备'));const settings=collected.find(b=>b.props['aria-label']==='编译和设备设置');
 assert.ok(upload&&settings);assert.equal(upload.props.disabled,false);assert.equal(settings.props.disabled,false);
 upload.props.onClick();await Promise.resolve();await Promise.resolve();assert.match(prompts.at(-1),/主板未选择.*串口未选择/);
 settings.props.onClick();await Promise.resolve();await Promise.resolve();assert.match(prompts.at(-1),/主板未选择/);
 const model=new UploadProgressModel(ui.hardware);const buttons=[];const RS={...React,createElement:(...args)=>{const e=React.createElement(...args);if(e.type==='button')buttons.push(e);return e;}};
 const progress=renderUploadProgress(RS,model,{start:u=>ui.start(u,false),onClose(){}});renderToStaticMarkup(progress);
 for(const label of ['编译检查','编译并上传']){const b=buttons.find(b=>text(b.props.children)===label);assert.ok(b);assert.equal(b.props.disabled,false);b.props.onClick();await Promise.resolve();await Promise.resolve();}
 assert.match(prompts.at(-2),/主板未选择/);assert.match(prompts.at(-1),/主板未选择.*串口未选择/);
 deviceId='arduinoUno';await assert.rejects(ui.start(true),/串口未选择/);assert.match(prompts.at(-1),/串口未选择/);
 assert.equal(network.length,0);assert.equal(state.scratchGui.code.codeEditorValue,code);assert.equal(ui.session.portId,null);
 let modeControls;
 if(process.argv.includes('--mode-controls')){
  deviceId=null;vm.runtime.setRealtimeMode(true);collected.length=0;renderToStaticMarkup(views.renderControls(R));
  assert.equal(collected.filter(b=>b.props.className==='cfzn-hardware-tools').length,0);
  vm.runtime.setRealtimeMode(false);collected.length=0;renderToStaticMarkup(views.renderControls(R));assert.equal(collected.filter(b=>b.props.className==='cfzn-hardware-tools').length,0);
  collected.length=0;renderToStaticMarkup(views.renderWorkspace(R,()=>null,{isCodeEditorLocked:true,codeEditorValue:code,codeEditorOptions:{}}));
  assert.ok(collected.some(b=>b.props['aria-label']==='编译和设备设置'));
  assert.ok(collected.some(b=>text(b.props.children).includes('上传到设备')));
  modeControls={programmingSettingsButtons:0,uploadModeDuplicates:0,workspaceSettingsPreserved:true,workspaceUploadPreserved:true};
 }
 fs.mkdirSync('tests/evidence/mode-preserve-20261204',{recursive:true});fs.writeFileSync('tests/evidence/mode-preserve-20261204/'+(modeControls?'mode-controls-settings-removed-20261205.json':'native-prompts.json'),JSON.stringify({result:'PASS',actual:'nativeHardware alert wiring, modeUi and renderUploadProgress callbacks',renderer:'React static render to obtain actual callbacks, not browser/native GUI mount',prompts,network,modeControls,missingButtonsClickable:true,sourceUnchanged:true},null,2));
 console.log(modeControls?'PASS neither mode has extra topbar settings; upload workspace settings/upload callbacks remain.':'PASS actual external upload/settings and compile/upload click callbacks: enabled missing-state buttons, visible alert call, zero network and unchanged source.');
}finally{for(const [name,fn]of events)if(name==='pagehide')fn({persisted:false});ui.hardware.toolchains.dispose();vm.runtime.dispose();globalThis.fetch=oldFetch;delete globalThis.window;}
