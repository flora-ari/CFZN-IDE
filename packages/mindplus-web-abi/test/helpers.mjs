import { EventEmitter } from 'node:events';
import { registry } from '../registry.mjs';
import { getTrustedFactory,constructPackage,boardPinsByType,createWebCppContext } from '../index.mjs';
export const ids={uno:'dev-DFRobot-arduinoUno@0.0.7',fire:'dev-DFRobot-firebeetleEsp32E@0.0.7',sensor:'ext-DFRobot-DFR0027@0.0.3',realtime:'dev-DFRobot-arduinoUno@0.0.3'};
export async function load(id,mode='upload',extra={}){
  const row=registry.find(x=>x.identity.resourceId===id&&x.identity.mode===mode);
  const bus=new EventEmitter(),messages=[],serials=[];
  const ports={
    getCurrentDeviceId:()=>extra.sourceBoard??'dev-DFRobot-arduinoUno',getDevice:()=>null,
    getBoardPinsByType:(feature,device)=>boardPinsByType(mode,feature,device),
    resolveMember(name){
      if(extra[name]!==undefined)return extra[name];
      if(['on','once','off','emit','removeListener','removeAllListeners'].includes(name))return bus[name].bind(bus);
      if(name==='getCurrentPlatform')return()=>({os:'windows',arch:'x64'});
      if(name==='isWeb'||name==='isWin'||name==='isSupportLink'||name==='isSurrportLink')return()=>true;
      if(name==='isMac'||name==='isLinux'||name==='isHarmony')return()=>false;
      if(name==='assetPath')return'/controlled-fixture/';
      if(name==='pushOutputMessage')return message=>messages.push(message);
      if(name==='message')return{error:message=>messages.push(message)};
      if(name==='getLocale')return()=> 'en';
      if(name==='createSerial')return(...args)=>{serials.push(args);throw Error('Fixture forbids serial open unless explicitly supplied');};
      throw Error('Missing controlled port '+name);
    }
  };
  const factory=await getTrustedFactory(row.identity),handle=constructPackage(factory,ports,id,'en');
  return{handle,factory,ports,bus,messages,serials};
}
export class Block {
  constructor(type,{id=type,fields={},inputs={},next=null,hat=false,shape,category='source'}={}){
    this.type=type;this.id=id;this.fields=fields;this.inputs=inputs;this.next=next;this.startHat_=hat;this.outputShape_=shape;this.category_=category;this.disabled=false;
    this.inputList=Object.entries(inputs).map(([name])=>({name,type:1,connection:{check_:null},fieldRow:[]}));
    if(Object.keys(fields).length)this.inputList.push({name:'',type:5,fieldRow:Object.entries(fields).map(([name,value])=>({name,value_:value,text_:String(value)}))});
  }
  getInputTargetBlock(name){return this.inputs[name]??null;}
  getNextBlock(){return this.next;}
  getFieldValue(name){return this.fields[name];}
  getField(name){return this.inputList.flatMap(x=>x.fieldRow).find(x=>x.name===name);}
  getCommentText(){return null;}
  toString(){return this.id;}
}
export const shadow=(value,type='text')=>new Block(type,{category:null,fields:{[type==='text'?'TEXT':'NUM']:String(value)}});
export function context(handles){
  const main=handles[0],runtime={deviceManager:{getDeviceExtensionObj:()=>main.object},getCodeOpcodeFunction(type){
    const handle=handles.find(h=>type.startsWith(h.identity.resourceId+'_'));
    if(!handle)return undefined;
    return(ctx,block,parameters)=>handle.callGenerator(type.slice(handle.identity.resourceId.length+1),ctx,block,parameters);
  }};
  return createWebCppContext({runtime});
}
export function workspace(...blocks){return{getTopBlocks:()=>blocks};}
