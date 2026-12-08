import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {EventEmitter} from 'node:events';
import {projectDefinition,safeCategory,decodeCategory} from '../src/extensions/mindplus-web/definition-projection.ts';
import {ImplementationRegistry} from '../src/extensions/mindplus-web/implementation-registry.ts';
import {RuntimePorts} from '../src/extensions/mindplus-web/runtime-ports.ts';
import {bindWebPackages,withWebPackageFiles,hydrateWebPackages} from '../src/extensions/mindplus-web/project-bindings.ts';
import {NativeRegistration} from '../src/extensions/mindplus-web/native-registration.ts';
import {sourceWorkspace} from '../src/extensions/mindplus-web/web-generator.ts';
import {projectWebFields} from '../src/extensions/mindplus-web/fields.ts';
import {CatalogSource,catalogUrl,catalogSha256} from '../src/extensions/mindplus-web/catalog-source.ts';
import {WebProjectHost,type WebPreparedProject} from '../src/extensions/mindplus-web/project-host.ts';
import {MindplusDocumentSession,analyzeCompleteImport} from '../src/mindplus-document/session.ts';
import {readDocumentZip,packDocumentZip,strictJson} from '../src/mindplus-document/archive.ts';
import type {PackageHandle} from '../../../packages/mindplus-web-abi/index.d.ts';

// Metadata observer only; final GUI validates the real Blockly field classes.
function metadataBlockly(){
  class Field {static TYPE_MAP_:Record<string,any>={};static register(name:string,C:any){this.TYPE_MAP_[name]=C;}static fromJson(options:any){return this.TYPE_MAP_[options.type].fromJson(options);}}
  return {Blocks:{} as Record<string,unknown>,Field,FieldSlider:class{},FieldTextInput:class{},FieldColour:class{},Events:{},DropDownDiv:{}};
}
function observeCategory(B:ReturnType<typeof metadataBlockly>,category:any){
  for(const block of category.blocks)if(block.json?.type)B.Blocks[block.json.type]=block.json;
  for(const menu of Object.values(category.menus??{})as any[])if(menu.json?.type)B.Blocks[menu.json.type]=menu.json;
  for(const field of Object.values(category.customFieldTypes??{})as any[]){const json=field.scratchBlocksDefinition?.json;if(json?.type)B.Blocks[json.type]=json;}
}
const root=new URL('../../../',import.meta.url),resources=new URL('packages/mindplus-web-resources/',root);
const abi:typeof import('../../../packages/mindplus-web-abi/index.d.ts')=await import(new URL('packages/mindplus-web-abi/index.mjs',root).href);
const helpers=await import(new URL('packages/mindplus-web-abi/test/helpers.mjs',root).href);
const ids=helpers.ids as {uno:string;fire:string;sensor:string;realtime:string};
const source=new CatalogSource(async input=>new Response(readFileSync(new URL(String(input)===catalogUrl?`catalog/${catalogSha256}/index.json`:String(input).replace('/mindplus-web/',''),resources))));
const index=await source.load();
const owner={generation:1,isCurrent:()=>true};
async function frontendLoad(id:string,mode:'upload'|'realtime'='upload'){
  const entry=index.packages.find(entry=>entry.resourceId===id&&entry.mode===mode)!,identity={mode,resourceId:id,mainSha256:entry.main!.sha256,configSha256:entry.config!.sha256},factory=await abi.getTrustedFactory(identity);
  const runtime=new EventEmitter(),serials:unknown[]=[],messages:unknown[]=[];let sourceBoard:{resourceId:string;device:object}|null=null;
  const members:Record<string,any>={};const phases=['definition','menu','generation','run','connect','save'];
  const member=(name:string,value:unknown,introduced='0.0.1')=>{members[name]={introduced,phases,receiver:runtime,read:()=>value};};
  member('getCurrentPlatform',()=>({os:'windows',arch:'x64'}));member('getLocale',()=> 'en');
  for(const flag of['isWeb','isWin','isSupportLink','isSurrportLink'])member(flag,()=>true,flag==='isSupportLink'?'0.0.2':'0.0.1');
  for(const flag of['isMac','isLinux','isHarmony'])member(flag,()=>false);
  member('assetPath','/controlled-fixture/');member('pushOutputMessage',(message:unknown)=>messages.push(message));member('message',{error:(message:unknown)=>messages.push(message)},'0.0.2');
  members.createSerial={introduced:'0.0.1',phases:['connect'],receiver:runtime,invoke:(...args:unknown[])=>{serials.push(args);throw Error('Controlled metadata probe forbids physical serial');}};
  const ports=new RuntimePorts({owner,runtime,sourceBoard:()=>sourceBoard,boardPins:(feature,device)=>abi.boardPinsByType(mode,feature,device as any),members});
  const registry=new ImplementationRegistry([{source:entry,factory,adapter:{construct:abi.constructPackage},capabilities:{definition:true,cpp:mode==='upload',realtime:mode==='realtime'},evidence:['candidate component against exact locked source; not final publication']}]);
  const handle=registry.construct(identity,ports,owner,'en'),device=handle.object.getDevice?.();if(device)sourceBoard={resourceId:id,device};
  return{handle,ports,serials,messages,dispose:async()=>{try{await handle.dispose();}finally{ports.dispose();}}};
}

test('four real pinned candidate factories project source declarations with reversible categories and preserve ordinary values',async()=>{
  for(const [mode,id]of[['upload',ids.uno],['upload',ids.fire],['upload',ids.sensor],['realtime',ids.realtime]]as const){
    const loaded=await frontendLoad(id,mode),{handle}=loaded;
    try{
      const projection=projectDefinition(handle),raw=handle.object.getInfo();
      assert.ok(projection.blocks.length);assert.equal(projection.categories.length,Array.isArray(raw)?raw.length:1);
      for(const category of projection.categories){assert.match(category.id,/^[a-z0-9]+$/i);const decoded=decodeCategory(category.id);assert.equal(decoded.resourceId,id);assert.equal(decoded.mode,mode);assert.equal(safeCategory(handle.identity,decoded.categoryIndex),category.id);}
      for(const binding of projection.blocks){assert.ok(binding.sourceOpcode.startsWith(id+'_'));assert.ok(binding.nativeOpcode.startsWith(projection.categories[binding.categoryIndex]!.id+'_'));}
      assert.equal(loaded.serials.length,0);
    }finally{await loaded.dispose();}
  }
});

test('real config/main bind as exact inert original-ID package members and cannot be silently upgraded or modified',async()=>{
  const entry=index.packages.find(entry=>entry.resourceId===ids.sensor&&entry.mode==='upload')!,identity={mode:entry.mode,resourceId:entry.resourceId,mainSha256:entry.main!.sha256,configSha256:entry.config!.sha256};
  const factory=await abi.getTrustedFactory(identity),registry=new ImplementationRegistry([{source:entry,factory,adapter:{construct:abi.constructPackage},capabilities:{definition:true,cpp:true,realtime:false},evidence:['candidate component, exact fixed source fixture']}]);
  const files=new Map([[ids.sensor+'/config.json',await source.bytes(entry.config!)],[ids.sensor+'/main.js',await source.bytes(entry.main!)]]);
  const bound=await bindWebPackages('upload',[ids.sensor],files,registry);
  assert.equal(bound.length,1);assert.equal(bound[0]!.package.sourceId,ids.sensor);assert.equal(bound[0]!.package.version,'0.0.3');assert.equal(bound[0]!.package.kind,'extension');assert.equal(bound[0]!.package.files.length,2);assert.notEqual(bound[0]!.package.contentSha256,entry.main!.sha256);
  assert.deepEqual([...withWebPackageFiles(new Map(),bound).keys()],[...files.keys()].sort());
  const changed=new Map(files);changed.set(ids.sensor+'/main.js',new Uint8Array([0]));await assert.rejects(bindWebPackages('upload',[ids.sensor],changed,registry),/摘要/);
  await assert.rejects(bindWebPackages('upload',[ids.sensor.replace('@0.0.3','@0.0.2')],files,registry),/不存在/);
  const unknown=new Map(files);unknown.set(ids.sensor+'/opaque.txt',new Uint8Array([1]));await assert.rejects(bindWebPackages('upload',[ids.sensor],unknown,registry),/未知包成员/);
  const conflict=new Map([[ids.sensor+'/main.js',new Uint8Array([1])]]);assert.throws(()=>withWebPackageFiles(conflict,bound),/冲突/);
  const original=new Map([['project.json',new TextEncoder().encode('{"extensions":["'+ids.sensor+'"]}')]]),before=[...original].map(([path,bytes])=>[path,bytes.slice()]);
  const hydrated=await hydrateWebPackages('upload',[ids.sensor],original,registry,source);
  assert.equal(hydrated.packages[0]!.package.sourceId,ids.sensor);assert.ok(hydrated.files.has(ids.sensor+'/main.js'));assert.deepEqual([...original],before,'resource hydration does not alter source entries or original bytes');
});

test('runtime ports retain host receiver, source board and subscription ownership, phase/version gates and undefined',()=>{
  class Runtime extends EventEmitter {value=0;getEditingTarget(){assert.equal(this,runtime);return undefined;}startHats(){this.value++;}}
  const runtime=new Runtime();let current=true,board={resourceId:ids.uno,device:{getPins(){return[];}}};
  const ports=new RuntimePorts({owner:{generation:1,isCurrent:()=>current},runtime,sourceBoard:()=>board,boardPins:()=>[{value:'2',features:['DIGITAL_IN']}],members:{createSerial:{introduced:'0.0.1',phases:['connect'],receiver:runtime,invoke(){assert.equal(this,runtime);return 'real port handler fixture';}}}});
  assert.equal(ports.getCurrentDeviceId(),'dev-DFRobot-arduinoUno');assert.equal(ports.getDevice(),board.device);
  assert.throws(()=>ports.resolveMember('getBoardPinsByType','0.0.1'),/runtimeVersion/);
  assert.throws(()=>(ports.resolveMember('createSerial','0.0.1')as Function)(),/definition/);
  assert.equal((ports.resolveMember('getEditingTarget','0.0.1')as Function)(),undefined,'undefined is not converted to zero');
  let events=0;const listener=()=>events++;(ports.resolveMember('on','0.0.1')as Function)('data',listener);runtime.emit('data');assert.equal(events,1);
  ports.setPhase('connect');assert.equal((ports.resolveMember('createSerial','0.0.1')as Function)(),'real port handler fixture');
  current=false;assert.throws(()=>ports.getDevice(),/失效/);ports.dispose();runtime.emit('data');assert.equal(events,1);
});

test('original Blockly headless shadow init creates actual NUM and PIANO fields, not just registry entries',async()=>{
  const previous=process.cwd();process.chdir(fileURLToPath(root));const{webpack}=await import(new URL('.runtime/sb2-compat-independent-20261203/loader.mjs',root).href);process.chdir(previous);
  const B=webpack(1575),loaded=await frontendLoad(ids.uno),category=projectDefinition(loaded.handle).categories[0]!,fields=projectWebFields(B,category.id,category.info.blocks),workspace=new B.Workspace();
  B.Events.disable(); // Construction-only test: no UI event loop or VM listener.
  try{
    for(const shadow of fields.shadows){
      const key=shadow.nativeType.slice(category.id.length+1),info=(fields.customFieldTypes as any)[key];
      B.defineBlocksWithJsonArray([{type:shadow.nativeType,message0:'%1',inputsInline:true,args0:info.args0,output:info.output,outputShape:info.outputShape}]);
      const field=B.Field.fromJson(info.args0[0]);assert.ok(field);const block=workspace.newBlock(shadow.nativeType);
      assert.equal(block.inputList.length,1,'real interpolation must append a dummy input for the custom field');
      assert.ok(block.getField(shadow.nativeFieldName));assert.equal(String(block.getFieldValue(shadow.nativeFieldName)),String(info.args0[0].value??info.args0[0].colour));
    }
  }finally{workspace.dispose();B.Events.enable();await loaded.dispose();}
});

test('actual original VM registers candidate package categories; middle removal and stale disposal preserve other native objects',async()=>{
  // Reuse the existing immutable-bundle loader. Its outer bootstrap export is
  // test instrumentation, not a VM factory edit. This check uses actual VM
  // metadata/primitives, not a claim of real Blockly UI creation.
  const previous=process.cwd();process.chdir(fileURLToPath(root));
  const{webpack}=await import(new URL('.runtime/sb2-compat-independent-20261203/loader.mjs',root).href);process.chdir(previous);
  const vm=new(webpack(1180))(),dispatch=webpack(611),B=metadataBlockly();
  vm.runtime.on('SCRATCH_EXTENSION_ADDED',(info:any)=>{for(const category of info.categoryInfoArray){observeCategory(B,category);}});
  let failNext=false;
  const register=new NativeRegistration({vm,getBlockly:()=>B,waitUntil:async(condition,message)=>{for(let i=0;i<100&&!condition();i++)await new Promise(resolve=>setTimeout(resolve,2));assert.ok(condition(),message);if(failNext){failNext=false;throw Error('controlled post-registration failure');}}});const handles:PackageHandle[]=[],registrations:any[]=[],loadedPackages:Awaited<ReturnType<typeof frontendLoad>>[]=[];
  try{
    for(const id of[ids.uno,ids.sensor,ids.fire]){const loaded=await frontendLoad(id);loadedPackages.push(loaded);const{handle}=loaded;handles.push(handle);registrations.push(await register.register(projectDefinition(handle),owner));}
    const [a,b,c]=vm.runtime._blockInfo;assert.equal(vm.runtime._blockInfo.length,3);
    registrations[1].dispose();assert.equal(vm.runtime._blockInfo.length,2);assert.equal(vm.runtime._blockInfo[0],a);assert.equal(vm.runtime._blockInfo[1],c,'middle removal retains the exact unrelated category objects and their order');
    const inert=dispatch.services[registrations[1].categories[0].serviceName];assert.throws(()=>inert.getInfo(),/撤销/);assert.deepEqual(Object.keys(inert).sort(),['EXTENSION_ID','getInfo'],'private dispatch retains only a revoked shell, not source callback captures');
    assert.ok(!vm.runtime._loadedScratchExtensions.includes(b.id));assert.ok(vm.extensionManager._loadedExtensions.has(a.id));assert.ok(vm.extensionManager._loadedExtensions.has(c.id));
    const replacement=await register.register(projectDefinition(handles[1]!),{generation:2,isCurrent:()=>true});const newCategory=vm.runtime._blockInfo.at(-1);registrations[1].dispose();assert.equal(vm.runtime._blockInfo.at(-1),newCategory,'old disposer cannot remove a new generation');
    replacement.dispose();failNext=true;
    await assert.rejects(register.register(projectDefinition(handles[1]!),{generation:3,isCurrent:()=>true}),/controlled post-registration failure/);
    assert.equal(vm.runtime._blockInfo.length,2);assert.equal(vm.runtime._blockInfo[0],a);assert.equal(vm.runtime._blockInfo[1],c,'failed registration rolls back its own category only');
    registrations[2].dispose();registrations[0].dispose();assert.equal(vm.runtime._blockInfo.length,0);
    const realtime=await frontendLoad(ids.realtime,'realtime');loadedPackages.push(realtime);handles.push(realtime.handle);
    const rtProjection=projectDefinition(realtime.handle),rt=await register.register(rtProjection,{generation:4,isCurrent:()=>true});
    const read=rtProjection.blocks.find(block=>block.localOpcode==='arduino_read_dig')!;assert.ok(read);
    const invoke=async(callback:()=>unknown)=>{let promise=false;try{const result=callback();promise=!!result&&typeof(result as any).then==='function';return {value:await result,promise};}catch(error){return {error,promise};}};
    const args={PIN:'2'},util={yield(){}};
    realtime.ports.setPhase('run');
    assert.deepEqual(await invoke(()=>vm.runtime.getOpcodeFunction(read.nativeOpcode)(args,util)),await invoke(()=>realtime.handle.callPrimitive(read.localMethod,args,util,read.sourceInfo)),'actual VM proxy preserves original provider Promise/return/error');
    assert.equal(realtime.serials.length,0);rt.dispose();
  }finally{for(const loaded of loadedPackages)await loaded.dispose();vm.runtime.dispose();}
});

test('actual candidate web collector sees source types from derived native nodes and consumes each parameter map only once',async()=>{
  const loaded=await frontendLoad(ids.uno),{handle}=loaded,projection=projectDefinition(handle),bindings=projection.blocks.map(block=>({block,generate:(c:any,b:any,p:any)=>handle.callGenerator(block.localMethod,c,b,p)}));
  try{
    const native=(local:string)=>projection.blocks.find(block=>block.localOpcode===local)!.nativeOpcode;
    const body=new helpers.Block(native('arduino_serial_send'),{fields:{WAY:'string output',LINE:'Wrap'},inputs:{STRING:helpers.shadow('hello')}});
    const pin=new helpers.Block(native('arduino_set_digital'),{fields:{PIN:'2',LEVEL:'HIGH'},next:body});const start=new helpers.Block(native('start'),{hat:true,next:pin});
    const facade=sourceWorkspace({getTopBlocks:()=>[start],getAllBlocks:()=>[start,pin,body,body.inputs.STRING]},bindings,new Set(['text']),owner);
    const context=abi.createWebCppContext({runtime:{deviceManager:{getDeviceExtensionObj:()=>handle.object},getCodeOpcodeFunction:facade.getCodeOpcodeFunction}});
    const parameters=new Map<string,number>();const original=context.getParameter.bind(context);context.getParameter=block=>{parameters.set(block.type,(parameters.get(block.type)??0)+1);return original(block);};
    const result=abi.generateWorkspace(context,{getTopBlocks:facade.roots},'Actual web candidate / derived native facade');
    assert.equal(result.ok,true,JSON.stringify(result.diagnostics));assert.match(result.text,/Serial.begin\(9600\)/);assert.match(result.text,/digitalWrite\(2, HIGH\)/);assert.match(result.text,/Serial.println\("hello"\)/);
    assert.equal(parameters.get(ids.uno+'_arduino_serial_send'),1);assert.equal(parameters.get(ids.uno+'_arduino_set_digital'),1);
    assert.ok([...parameters.values()].every(count=>count===1),'each real statement/core-shadow parameter map is consumed once');
  }finally{await loaded.dispose();}
});

test('actual FireBeetle defaults and DFR0027 HAT bodies generate through the native-to-source facade',async()=>{
  const uno=await frontendLoad(ids.uno),fire=await frontendLoad(ids.fire),sensor=await frontendLoad(ids.sensor);
  try{
    const generate=(loaded:typeof uno,others:(typeof uno)[],roots:any[])=>{
      const handles=[loaded.handle,...others.map(item=>item.handle)],projections=handles.map(projectDefinition);
      const bindings=projections.flatMap((projection,index)=>projection.blocks.map(block=>({block,generate:(context:any,node:any,parameters:any)=>handles[index]!.callGenerator(block.localMethod,context,node,parameters)})));
      const all:any[]=[];const walk=(block:any)=>{if(!block||all.includes(block))return;all.push(block);Object.values(block.inputs??{}).forEach(walk);walk(block.next);};roots.forEach(walk);
      const facade=sourceWorkspace({getTopBlocks:()=>roots,getAllBlocks:()=>all},bindings,new Set(['text','math_number']),owner);
      const context=abi.createWebCppContext({runtime:{deviceManager:{getDeviceExtensionObj:()=>loaded.handle.object},getCodeOpcodeFunction:facade.getCodeOpcodeFunction}});
      return abi.generateWorkspace(context,{getTopBlocks:facade.roots},'Actual source / derived native facade');
    };
    const fp=projectDefinition(fire.handle),digital=fp.blocks.find(block=>block.sourceInfo.arguments?.PIN&&block.sourceInfo.arguments?.LEVEL)!;
    const fields=Object.fromEntries(Object.entries(digital.sourceInfo.arguments).map(([name,value]:[string,any])=>[name,value.defaultValue]));
    const call=new helpers.Block(digital.nativeOpcode,{fields}),start=new helpers.Block(fp.blocks.find(block=>block.localOpcode==='start')!.nativeOpcode,{hat:true,next:call});
    const fireResult=generate(fire,[],[start]);assert.equal(fireResult.ok,true,JSON.stringify(fireResult.diagnostics));assert.match(fireResult.text,/digitalWrite\(/);assert.match(fireResult.text,/pinMode\(/);
    const up=projectDefinition(uno.handle),sp=projectDefinition(sensor.handle);
    const body=new helpers.Block(up.blocks.find(block=>block.localOpcode==='arduino_set_digital')!.nativeOpcode,{fields:{PIN:'2',LEVEL:'HIGH'}});
    const event=new helpers.Block(sp.blocks.find(block=>block.localOpcode==='whenVibration')!.nativeOpcode,{id:'event-1',hat:true,fields:{PIN:'2'},next:body});
    const main=new helpers.Block(up.blocks.find(block=>block.localOpcode==='start')!.nativeOpcode,{hat:true});
    const result=generate(uno,[sensor],[main,event]);assert.equal(result.ok,true,JSON.stringify(result.diagnostics));assert.match(result.text,/DFRobot_Libraries.h/);assert.match(result.text,/shake.onShakeEvent/);assert.match(result.text,/void shakeEvent2\(\)\s*\{[^}]*digitalWrite/s);
  }finally{await uno.dispose();await fire.dispose();await sensor.dispose();}
});

test('projected slider and Hz shadows reach actual source handlers without MIDI or numeric fallback',async()=>{
  const loaded=await frontendLoad(ids.uno);
  try{
    const projection=projectDefinition(loaded.handle),B=metadataBlockly(),fields=projection.categories.flatMap(category=>projectWebFields(B,category.id,category.info.blocks).shadows);
    const binding=(local:string)=>projection.blocks.find(block=>block.localOpcode===local)!;
    const shadowFor=(local:string)=>fields.find(field=>field.nativeType.includes(Buffer.from(JSON.stringify([local,local==='arduino_set_pwm'?'VALUE':'TONE'])).toString('hex')))!;
    const slider=shadowFor('arduino_set_pwm'),piano=shadowFor('arduino_set_turmpet');assert.ok(slider);assert.ok(piano);
    const value=new helpers.Block(slider.nativeType,{fields:{NUM:'200'}}),hz=new helpers.Block(piano.nativeType,{fields:{PIANO:'131'}});
    value.toString=()=> '200'; // Real scalar Blockly shadows stringify their visible field, not their type ID.
    const tone=new helpers.Block(binding('arduino_set_turmpet').nativeOpcode,{fields:{PIN:'9',BEAT:'Half'},inputs:{TONE:hz}});
    const pwm=new helpers.Block(binding('arduino_set_pwm').nativeOpcode,{fields:{PIN:'3'},inputs:{VALUE:value},next:tone});
    const start=new helpers.Block(binding('start').nativeOpcode,{hat:false,next:pwm});
    const text=new helpers.Block('text',{fields:{TEXT:'Half'},category:null});
    delete text.inputList[0].fieldRow[0].value_;text.inputList[0].fieldRow[0].getValue=()=> 'Half';tone.inputs.BEAT=text;
    tone.fields={PIN:'9'};tone.inputList=[{name:'TONE',type:1,connection:{check_:null},fieldRow:[]},{name:'BEAT',type:1,connection:{check_:null},fieldRow:[]},{name:'',type:5,fieldRow:[{name:'PIN',value_:'9',text_:'9'}]}];
    const facade=sourceWorkspace({getTopBlocks:()=>[start],getAllBlocks:()=>[start,pwm,tone,value,hz,text]},projection.blocks.map(block=>({block,generate:(c:any,b:any,p:any)=>loaded.handle.callGenerator(block.localMethod,c,b,p)})),new Set(['text']),owner,fields);
    const context=abi.createWebCppContext({runtime:{deviceManager:{getDeviceExtensionObj:()=>loaded.handle.object},getCodeOpcodeFunction:facade.getCodeOpcodeFunction}});
    const result=abi.generateWorkspace(context,{getTopBlocks:facade.roots},'Derived actual field handlers');assert.equal(result.ok,true,JSON.stringify(result.diagnostics));
    assert.match(result.text,/analogWrite\(3,\s*200\)/);assert.match(result.text,/DFTone.play\(9,\s*131,\s*500\)/);
  }finally{await loaded.dispose();}
});

test('iframe host uses real pinned constructors and original native registration to hydrate a derived web export and retain full C1 source and exact package bytes',async()=>{
  const previous=process.cwd();process.chdir(fileURLToPath(root));
  const{webpack}=await import(new URL('.runtime/sb2-compat-independent-20261203/loader.mjs',root).href);process.chdir(previous);
  const vm=new(webpack(1180))(),B=metadataBlockly();
  vm.runtime.on('SCRATCH_EXTENSION_ADDED',(event:any)=>{for(const category of event.categoryInfoArray){observeCategory(B,category);}});
  const originalFetch=globalThis.fetch;globalThis.fetch=async input=>new Response(readFileSync(new URL(String(input)===catalogUrl?`catalog/${catalogSha256}/index.json`:String(input).replace('/mindplus-web/',''),resources)));
  const host=new WebProjectHost({vm,getBlockly:()=>B,getWorkspace:()=>null,locale:()=> 'en',changed(){},commitCode(){},linkAvailable:()=>false});
  globalThis.fetch=originalFetch;
  let candidate:Awaited<ReturnType<typeof host.prepare>>=null;
  try{
    const beforeCategories=vm.runtime._loadedScratchExtensions.slice(),beforeSerialized=JSON.parse(vm.toJSON()).extensions;
    const original=readFileSync(new URL('.runtime/mindplus-web-20261207/browser-exports/upload-empty.mpcode',root));const input=readDocumentZip(original.buffer.slice(original.byteOffset,original.byteOffset+original.byteLength) as ArrayBuffer);
    // Explicitly derived from an actual web export and actual source declarations;
    // this is a controlled native metadata integration, not original GUI proof.
    const project=strictJson(input.files.get('project.json')!,5*1024**2,'project')as any;
    project.extensions=[ids.uno];project.targets[0].blocks={start:{opcode:ids.uno+'_start',next:'out',parent:null,topLevel:true,shadow:false,fields:{},inputs:{},x:64,y:64},out:{opcode:ids.uno+'_arduino_set_digital',next:null,parent:'start',topLevel:false,shadow:false,fields:{PIN:['2',null],LEVEL:['HIGH',null]},inputs:{}}};
    project.targets[0].blocks.out.next='pwm';
    Object.assign(project.targets[0].blocks,{
      pwm:{opcode:ids.uno+'_arduino_set_pwm',parent:'out',next:'tone',topLevel:false,shadow:false,fields:{PIN:['3',null]},inputs:{VALUE:[1,'slider']}},
      slider:{opcode:'math_slider',parent:'pwm',next:null,topLevel:false,shadow:true,fields:{NUM:['200',null]},inputs:{}},
      tone:{opcode:ids.uno+'_arduino_set_turmpet',parent:'pwm',next:null,topLevel:false,shadow:false,fields:{PIN:['9',null],BEAT:['Half',null]},inputs:{TONE:[1,'hz']}},
      hz:{opcode:'piano',parent:'tone',next:null,topLevel:false,shadow:true,fields:{PIANO:['131',null]},inputs:{}}
    });
    input.files.set('project.json',new TextEncoder().encode(JSON.stringify(project)));const raw=packDocumentZip(input.files);
    assert.equal(analyzeCompleteImport('derived.mpcode',raw).requiresWebAbi,true);
    const document=await MindplusDocumentSession.create(raw,'derived.mpcode','project',async(page,mode,files)=>{
      const sourceFiles=new Map(files);sourceFiles.set('project.json',new TextEncoder().encode(JSON.stringify(page)));candidate=await host.prepare(sourceFiles,mode,true);assert.ok(candidate);
      return {project:candidate.project,metadata:{version:1,codeMode:'generated'},files:candidate.files};
    });
    assert.ok(candidate);const prepared=candidate as WebPreparedProject|null;assert.ok(prepared);
    assert.deepEqual(vm.runtime._loadedScratchExtensions,beforeCategories,'temporary preflight registration is removed before the caller snapshots the current project');
    assert.deepEqual(JSON.parse(vm.toJSON()).extensions,beforeSerialized,'old-project serialization is not polluted by candidate category IDs');
    assert.equal(prepared.project.device.deviceId,'arduinoUno');assert.notEqual(prepared.project.targets[0].blocks.start.opcode,project.targets[0].blocks.start.opcode);
    assert.equal(prepared.project.targets[0].blocks.out.parent,'start');assert.deepEqual(prepared.project.targets[0].blocks.out.fields,project.targets[0].blocks.out.fields);
    const projectedBlocks=prepared.project.targets[0].blocks;
    assert.match(projectedBlocks.slider.opcode,/^C[0-9a-f]+_F[0-9a-f]+$/);assert.equal(projectedBlocks.slider.fields.NUM[0],'200');
    assert.match(projectedBlocks.hz.opcode,/^C[0-9a-f]+_F[0-9a-f]+$/);assert.equal(projectedBlocks.hz.fields.PIANO[0],'131');
    const complete=await document.export(),manifest=document.inspect(),files=readDocumentZip(complete).files;
    const evidence=new URL('.runtime/mindplus-web-frontend-projection-20261207/c1-20261208/',root);mkdirSync(evidence,{recursive:true});writeFileSync(new URL('derived-input.mpcode',evidence),new Uint8Array(raw));writeFileSync(new URL('frontend-web-complete.ob',evidence),new Uint8Array(complete));writeFileSync(new URL('manifest.json',evidence),JSON.stringify(manifest,null,2));
    assert.equal(manifest.pages[0]!.migration.adapterId,'ccraft-mindplus-web-import');
    for(const binding of manifest.source.entries)assert.deepEqual(files.get(manifest.files.find(file=>file.id===binding.fileId)!.storagePath),input.files.get(binding.path));
    const embedded=manifest.packages.find(item=>item.sourceId===ids.uno&&item.origin==='embedded')!;assert.equal(embedded.kind,'device');assert.equal(embedded.files.length,2);
    assert.ok(prepared.files.has(ids.uno+'/main.js'));assert.ok(!input.files.has(ids.uno+'/main.js'));
    const reopened=await MindplusDocumentSession.parse(complete);assert.ok(reopened);assert.deepEqual(readDocumentZip(await reopened.projection()).files.get(ids.uno+'/main.js'),prepared.files.get(ids.uno+'/main.js'));
    const reopenedGraph=JSON.parse(new TextDecoder().decode(readDocumentZip(await reopened.projection()).files.get('project.json'))).targets[0].blocks;
    assert.deepEqual(reopenedGraph.slider,projectedBlocks.slider);assert.deepEqual(reopenedGraph.hz,projectedBlocks.hz);
    await host.beforeDeserialize(prepared);await host.committed();assert.ok(vm.runtime.getLoadedDeviceExtension().includes(ids.uno));
    host.captureProgram({documentId:77,editVersion:3,pageId:'project',mode:'upload',code:'void setup(){} void loop(){}',project:JSON.stringify(prepared.project),raw:input.files,metadata:{editor:'derived controlled'}});
    for(let n=0;n<100&&!host.program;n++)await new Promise(resolve=>setTimeout(resolve,2));assert.ok(host.program,host.hardwareError);
    assert.equal(host.program.board.resourceId,ids.uno);assert.ok(host.program.files.some(file=>file.path==='__ccraft_capture/raw/project.json'&&Buffer.from(file.bytes).equals(input.files.get('project.json')!)));
    assert.ok(host.program.files.some(file=>file.path.endsWith(ids.uno+'/main.js')));assert.equal(host.program.projectAssets.length,0);
    await host.beforeDeserialize(null);assert.equal(vm.runtime._blockInfo.length,0);
  }finally{await (candidate as WebPreparedProject|null)?.dispose();vm.runtime.dispose();globalThis.fetch=originalFetch;}
});
