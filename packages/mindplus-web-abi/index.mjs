import { registry } from './registry.mjs';
import { createSourceClass } from './generated/web-cpp-source.mjs';
import { packageImports } from './package-imports.mjs';

export class WebAbiError extends Error { constructor(code,message){super(message);this.code=code;} }
const error=(code,message)=>{throw new WebAbiError(code,message);};
function deepFreeze(value){if(value&&typeof value==='object'&&!Object.isFrozen(value)){for(const child of Object.values(value))deepFreeze(child);Object.freeze(value);}return value;}
for(const record of registry)deepFreeze(record);
const runtimeVersions={on:1,once:1,off:1,emit:1,removeAllListeners:1,removeListener:1,audioEngine:1,registerPeripheralExtension:1,getEditingTarget:1,getTargetForStage:1,renderer:1,requestRedraw:1,emitMicListening:1,ioDevices:1,targets:1,canAddCloudVariable:1,startHats:1,getScratchLinkSocket:1,createMqtt:1,extensionStartHats:1,platform:1,stopRecordSpeechRecognition:1,startRecordSpeechRecognition:1,monitorBlocks:1,createDgram:1,getPathWithHomedir:1,getLocale:1,modelInference:1,AIInterface:1,pictureAIComponent:1,ml5TrainComponent:1,ML5:1,uploadProjectAsset:1,getProjectAssets:1,getChildProcess:1,getFS:1,fs:1,os:1,getCurrentDeviceId:1,createSerial:1,getPlatform:1,isWeb:1,isWin:1,isMac:1,isLinux:1,isHarmony:1,isSurrportLink:1,isSupportLink:2,getCurrentPlatform:1,getDevice:1,getSerialNumberByPort:1,pushOutputMessage:1,assetPath:1,dfrobotAlert:1,activateDeck:1,path:1,currentMSecs:1,getBoardPinsByType:2,message:2};
function compareVersion(a,b){const x=a.split('.').map(Number),y=b.split('.').map(Number);for(let i=0;i<3;i++){if(x[i]>y[i])return 1;if(x[i]<y[i])return-1;}return 0;}
export function createRuntimeWrapper(ports,version='0.0.1'){
  const wrapper=Object.create(null),functions=new Map();
  for(const [name,introduced] of Object.entries(runtimeVersions))Object.defineProperty(wrapper,name,{enumerable:true,get(){
    if(compareVersion(version,`0.0.${introduced}`)<0)error('WEB_RUNTIME_VERSION',`${name} requires declared runtimeVersion 0.0.${introduced}`);
    let value;
    if(['getCurrentDeviceId','getBoardPinsByType','getDevice'].includes(name))value=ports[name]?.bind(ports);
    else value=ports.resolveMember(name,version);
    if(value===undefined)error('WEB_RUNTIME_PORT_MISSING',`Missing real runtime port: ${name}`);
    if(typeof value!=='function')return value;
    if(!functions.has(name))functions.set(name,(...args)=>{
      const current=['getCurrentDeviceId','getBoardPinsByType','getDevice'].includes(name)?ports[name]?.bind(ports):ports.resolveMember(name,version);
      if(typeof current!=='function')error('WEB_RUNTIME_PORT_MISSING',name);
      return current.apply(ports,args);
    });
    return functions.get(name);
  },set(value){if(compareVersion(version,`0.0.${introduced}`)<0)error('WEB_RUNTIME_VERSION',name);if(!ports.setMember)error('WEB_RUNTIME_PORT_WRITE_UNAVAILABLE',name);ports.setMember(name,value,version);}});
  wrapper.deviceManager={getCurrentDeviceId:ports.getCurrentDeviceId.bind(ports)};
  Object.defineProperty(wrapper,'constructor',{get(){const ctor=ports.resolveMember('constructor',version);if(!ctor)error('WEB_RUNTIME_PORT_MISSING','constructor');return ctor;}});
  return wrapper;
}
export function boardPinsByType(mode,feature,device){
  if(mode!=='upload')error('WEB_PIN_MODE',`'${mode}' mode does not support getBoardPinsByType`);
  if(!device||typeof device.getPins!=='function')return[];
  const pins=device.getPins();if(feature==='ALL')return pins;
  const type={DIGITAL_READ:'DIGITAL_IN',DIGITAL_WRITE:'DIGITAL_OUT',ANALOG_READ:'ADC'}[feature];
  if(type)return pins.filter(p=>p.features.includes(type)&&!p.features.includes('RESERVED'));
  if(feature==='ANALOG_WRITE')return pins.filter(p=>(p.features.includes('PWM')||p.features.includes('DAC'))&&!p.features.includes('RESERVED'));
  return pins.filter(p=>p.features.includes(feature));
}
const key=id=>`${id.mode}/${id.resourceId}/${id.mainSha256}/${id.configSha256}`;
export const implementationTable=Object.freeze(registry.map(r=>Object.freeze({identity:Object.freeze({...r.identity}),transformVersion:'web-package-transform-v1',status:r.status,diagnostics:Object.freeze(r.diagnostics)})));
export async function getTrustedFactory(identity){
  const record=registry.find(r=>key(r.identity)===key(identity));
  if(!record)error('WEB_PACKAGE_NOT_PINNED','Exact mode/id/config/main identity is not in the trusted source registry');
  if(!record.file)error('WEB_PACKAGE_TRANSFORM_BLOCKED',JSON.stringify(record.diagnostics));
  const load=packageImports[key(identity)];if(!load)error('WEB_PACKAGE_IMPORT_MISSING','Missing fixed literal importer');
  const module=await load();
  return Object.freeze({identity:Object.freeze({...record.identity}),config:record.config,createFreshRealm:module.createFreshRealm});
}
function projectInfo(object,identity){
  const info=object.getInfo(),array=Array.isArray(info)?info:[info],diagnostics=[];
  const categories=array.map((category,index)=>{
    if(!category||typeof category!=='object')error('WEB_DEFINITION_INVALID','getInfo must return object or array of objects');
    const blocks=(category.blocks??[]).filter(Boolean).map(block=>{
      if(typeof block==='string')return block;
      if(!block||typeof block!=='object')error('WEB_BLOCK_INVALID','Invalid descriptor');
      return {...block,arguments:block.arguments?Object.fromEntries(Object.entries(block.arguments).map(([k,v])=>[k,{...v}])):block.arguments};
    });
    return {...category,blocks,menus:{...(category.menus??{})}};
  });
  diagnostics.push({code:'SOURCE_DEFINITION_UNPROJECTED',message:'Categories retain original getInfo IDs and metadata. Frontend alone projects and verifies actual VM category/opcode identities.'});
  return Object.freeze({sourceIdentity:identity,rawCategories:array,categories,opcodeMap:Object.freeze([]),diagnostics:Object.freeze(diagnostics)});
}
export function constructPackage(factory,ports,instanceId=factory.identity.resourceId,locale='en'){
  const realm=factory.createFreshRealm(),wrapper=createRuntimeWrapper(ports,factory.config.meta?.runtimeVersion??'0.0.1');
  let object,disposed=false;
  try{object=realm.construct(wrapper,instanceId);if(typeof object.getInfo!=='function')error('WEB_GETINFO_MISSING','No getInfo');object.setLocale?.(locale);}catch(e){realm.dispose();throw e;}
  let definition;
  try{definition=projectInfo(object,factory.identity);}catch(e){realm.dispose();throw e;}
  const declared=new Set(definition.categories.flatMap(c=>(c.blocks??[]).filter(b=>b&&typeof b==='object').flatMap(b=>[b.opcode,b.func,b.codeFunc].filter(x=>typeof x==='string'))));
  function provider(role,name){
    if(disposed)error('WEB_PACKAGE_DISPOSED','Package generation has been disposed');
    if(!declared.has(name))error('WEB_METHOD_UNDECLARED',name);
    const receiver=object[role]?.();if(!receiver||typeof receiver[name]!=='function')error('WEB_PROVIDER_METHOD_MISSING',`${role}.${name}`);
    return {receiver,method:receiver[name]};
  }
  return {identity:factory.identity,object,definition,
    callGenerator(name,collector,block,parameters){const {receiver,method}=provider('getCodePrimitives',name);return method.call(receiver,collector,block,parameters);},
    callPrimitive(name,args,util,realBlockInfo){const {receiver,method}=provider('getPrimitives',name);return method.call(receiver,args,util,realBlockInfo);},
    async dispose(){if(disposed)return;disposed=true;try{await object.dispose?.();}finally{realm.dispose();object=undefined;}}
  };
}
// The only inherited source-generator operations used by the copied Xc methods.
// These are a narrow pure base port, not an assertion that all Blockly is present.
export class GeneratorBase {
  constructor(name){this.name_=name;this.RESERVED_WORDS_='';}
  addReservedWords(words){this.RESERVED_WORDS_+=words+',';}
}
export function defaultFormatMessage(descriptor,values={}){
  const source=typeof descriptor==='string'?descriptor:descriptor.defaultMessage??descriptor.default??descriptor.id;
  if(typeof source!=='string')error('WEB_MESSAGE_DESCRIPTOR','Message has no source text');
  return source.replace(/\{(\w+)\}/g,(all,name)=>Object.hasOwn(values,name)?String(values[name]):all);
}
export function createWebCppContext({runtime,Blockly={Generator:GeneratorBase,INPUT_VALUE:1},formatMessage=defaultFormatMessage,defineMessages=messages=>messages,name='Arduino'}){
  if(typeof runtime?.getCodeOpcodeFunction!=='function'||typeof runtime?.deviceManager?.getDeviceExtensionObj!=='function')error('WEB_GENERATOR_PORT_MISSING','Real opcode/device lookup ports are required');
  const view=Object.create(runtime);
  view.getCodeOpcodeFunction=type=>{const method=runtime.getCodeOpcodeFunction(type);if(typeof method!=='function')error('WEB_GENERATOR_METHOD_MISSING',type);return method;};
  const Class=createSourceClass({Blockly,runtime:view,formatMessage,defineMessages}),context=new Class(name),sourceBlockToCode=context.blockToCode;
  context.blockToCode=function(block){
    if(block&&!block.disabled&&/^(data|control|operator|procedures)_/.test(block.type)){
      const owner=runtime.deviceManager.getDeviceExtensionObj(),provider=owner?.getCodePrimitives?.();
      if(typeof provider?.[block.type]!=='function'&&!Class.supportsSourceCore(block.type))error('WEB_GENERATOR_METHOD_MISSING',block.type);
    }
    return sourceBlockToCode.call(this,block);
  };
  return context;
}
export function generateWorkspace(context,workspace,label,{maxSteps=100000,maxOutputBytes=8*1024**2}={}){
  if(!Number.isSafeInteger(maxSteps)||maxSteps<1||maxSteps>100000||!Number.isSafeInteger(maxOutputBytes)||maxOutputBytes<1||maxOutputBytes>8*1024**2)error('WEB_GENERATION_LIMITS','Invalid generation budget');
  const original=context.blockToCode,originalFinish=context.finish;let steps=0;
  context.blockToCode=function(...args){if(++steps>maxSteps)error('WEB_GENERATION_BUDGET','Graph generation step limit exceeded');return original.apply(this,args);};
  context.finish=function(){const text=originalFinish.call(this);const prompts=Object.values(this.errPrompts??{});if(prompts.length)error('WEB_SOURCE_ERROR_PROMPT',prompts.join('\n'));return text;};
  try{
    const text=context.workspaceToCode(workspace,label);
    if(new TextEncoder().encode(text).length>maxOutputBytes)error('WEB_GENERATION_BUDGET','Generated source exceeds byte budget');
    return {ok:true,text,diagnostics:[],steps};
  }catch(cause){
    return {ok:false,text:'',diagnostics:[{code:cause.code??'WEB_SOURCE_GENERATION_FAILED',message:String(cause.message??cause)}],steps};
  }finally{context.blockToCode=original;context.finish=originalFinish;context.deInit();}
}
