import test from 'node:test';
import assert from 'node:assert/strict';
import { createRuntimeWrapper,getTrustedFactory,implementationTable,generateWorkspace } from '../index.mjs';
import { ids,load,Block,shadow,context,workspace } from './helpers.mjs';

for(const id of [ids.uno,ids.fire,ids.sensor])test(`real pinned constructor/getInfo/menus ${id}`,async()=>{
  const {handle,serials}=await load(id);
  assert.ok(handle.definition.categories.length);
  assert.ok(handle.definition.categories.flatMap(x=>x.blocks).some(x=>x.opcode));
  assert.equal(handle.definition.opcodeMap.length,0);
  assert.equal(handle.definition.categories[0].id,handle.definition.rawCategories[0].id);
  assert.ok(Object.keys(handle.definition.categories[0].menus).length);
  assert.equal(serials.length,0);
  assert.equal(typeof handle.object.getCodePrimitives(),'object');
  await handle.dispose();
});

test('original Uno IO and Serial return path produces complete source with priority/coverage',async()=>{
  const {handle}=await load(ids.uno),c=context([handle]);
  const send=new Block(ids.uno+'_arduino_serial_send',{fields:{WAY:'string output',LINE:'Wrap'},inputs:{STRING:shadow('hello')}});
  const pin=new Block(ids.uno+'_arduino_set_digital',{fields:{PIN:'2',LEVEL:'HIGH'},next:send});
  const start=new Block(ids.uno+'_start',{hat:true,next:pin});
  const result=c.workspaceToCode(workspace(start),'Uno controlled');
  assert.match(result,/void setup\(\)/);assert.match(result,/void loop\(\)/);
  assert.match(result,/Serial.begin\(9600\)/);assert.match(result,/Serial.println/);
  assert.match(result,/digitalWrite/);
  c.init('Explicit');c.addSetup('Serial.begin','Serial.begin(9600);',9);
  handle.callGenerator('arduino_set_serial',c,new Block('serial'),{BAUD:{code:'115200'}});
  assert.doesNotMatch(c.finish(),/Serial.begin\(9600\)/);
  c.init('Pin');c.addSetup('set_pinMode_2','pinMode(2, INPUT);',9);
  assert.equal(handle.callGenerator('arduino_set_pinMode',c,new Block('pin'),{PIN:{code:'2'},PINMODE:{code:'OUTPUT'}}),'pinMode(2, OUTPUT);');
  assert.doesNotMatch(c.finish(),/pinMode\(2, INPUT\)/);
});

test('DFR0027 non-main HAT keeps provider receiver and emits body inside real event function',async()=>{
  const {handle:uno}=await load(ids.uno),{handle:sensor}=await load(ids.sensor);
  const provider=sensor.object.getCodePrimitives(),board=provider.board;let receiver;
  Object.defineProperty(provider,'board',{configurable:true,get(){receiver=this;return board;}});
  const c=context([uno,sensor]);
  const body=new Block(ids.uno+'_arduino_set_digital',{fields:{PIN:'2',LEVEL:'HIGH'}});
  const hat=new Block(ids.sensor+'_whenVibration',{id:'event-1',hat:true,fields:{PIN:'2'},next:body});
  const main=new Block(ids.uno+'_start',{hat:true});
  const source=c.workspaceToCode(workspace(main,hat),'Event controlled');
  assert.equal(receiver,provider);
  assert.match(source,/DFRobot_Libraries.h/);assert.match(source,/shake.onShakeEvent/);
  assert.match(source,/void shakeEvent2\(\)\s*\{[^}]*digitalWrite/s);
});

test('collector preserves source deprecated errors, stable priority and fresh state',async()=>{
  const {handle}=await load(ids.uno),a=context([handle]),b=context([handle]);a.init('A');b.init('B');
  a.addSetup('low','LOW;',1);a.addSetup('high','HIGH;',9);a.addSetup('low','REPLACE;',10,true);
  const out=a.finish();assert.ok(out.indexOf('REPLACE;')<out.indexOf('HIGH;'));
  assert.doesNotMatch(b.finish(),/REPLACE|HIGH/);
  for(const name of ['addCode','addEvent','addConstant','addSetupMain','addSetupMainTop','addSetupTop','pushArray','getArray'])assert.throws(()=>a[name](),/废弃/);
});

test('input generation evaluates a reporter once and preserves source type plus precedence',async()=>{
  const {handle}=await load(ids.uno),c=context([handle]);c.init('Parameters');
  let calls=0;const original=c.blockToCode.bind(c);
  c.blockToCode=block=>block.type==='side_effect'?(calls++,['a + b',c.ORDER_ADDITIVE]):original(block);
  const input=new Block('side_effect',{shape:2}),parent=new Block('parent',{inputs:{VALUE:input},fields:{MODE:'raw'}});
  const parameters=c.getParameter(parent);
  assert.equal(calls,1);assert.equal(parameters.VALUE.parType,'side_effect');assert.equal(parameters.VALUE.code,'(a + b)');assert.equal(parameters.MODE.parType,'menu');
});

test('same package realm is fresh and disposed handles cannot issue calls',async()=>{
  const first=await load(ids.sensor),second=await load(ids.sensor);
  const a=first.handle.object.getCodePrimitives(),b=second.handle.object.getCodePrimitives();
  a.fixtureState='changed';assert.notEqual(b.fixtureState,'changed');
  assert.notEqual(Object.getPrototypeOf(a).constructor,Object.getPrototypeOf(b).constructor);
  await first.handle.dispose();assert.throws(()=>first.handle.callGenerator('whenVibration',{}, {},{}),/disposed/);
});

test('version gates, missing ports, foreign SHA and undeclared methods fail explicitly',async()=>{
  const ports={getCurrentDeviceId:()=> 'source',getDevice:()=>null,getBoardPinsByType:()=>[],resolveMember(){return undefined;}};
  const wrapper=createRuntimeWrapper(ports,'0.0.1');assert.throws(()=>wrapper.getBoardPinsByType,/runtimeVersion/);assert.throws(()=>wrapper.getFS,/Missing real/);
  const row=implementationTable.find(x=>x.identity.resourceId===ids.uno);
  await assert.rejects(()=>getTrustedFactory({...row.identity,mainSha256:'0'.repeat(64)}),/not in the trusted/);
  const {handle}=await load(ids.uno);assert.throws(()=>handle.callGenerator('typeJudgment',{}, {},{}),/typeJudgment/);
});

test('FireBeetle source argument defaults drive its real digital/serial generator',async()=>{
  const {handle}=await load(ids.fire),blocks=handle.definition.categories.flatMap(c=>c.blocks);
  const digital=blocks.find(b=>b.opcode&&b.arguments?.PIN&&b.arguments?.LEVEL);
  assert.ok(digital);
  const fields=Object.fromEntries(Object.entries(digital.arguments).map(([name,arg])=>[name,arg.defaultValue]));
  const serial=blocks.find(b=>b.opcode&&b.arguments?.STRING&&b.arguments?.WAY&&b.arguments?.LINE);assert.ok(serial);
  const serialFields=Object.fromEntries(Object.entries(serial.arguments).filter(([name])=>name!=='STRING').map(([name,arg])=>[name,arg.defaultValue]));
  const send=new Block(ids.fire+'_'+serial.opcode,{fields:serialFields,inputs:{STRING:shadow('Fire hello')}});
  const call=new Block(ids.fire+'_'+digital.opcode,{fields,next:send});
  const start=new Block(ids.fire+'_start',{hat:true,next:call});
  const result=generateWorkspace(context([handle]),workspace(start),'Fire controlled');
  assert.equal(result.ok,true);assert.match(result.text,/digitalWrite\(/);assert.match(result.text,/pinMode\(/);
  assert.match(result.text,/Serial.begin\(9600\)/);assert.match(result.text,/Serial.print/);
});

test('generation failure returns no partial source and pinyin helper is the original pure closure',async()=>{
  const {handle}=await load(ids.uno),c=context([handle]);
  assert.equal(c.transTextForVar('中文'),'ZhongWen');
  const body=new Block(ids.uno+'_arduino_set_digital',{fields:{PIN:'2',LEVEL:'HIGH'}});body.next=body;
  const start=new Block(ids.uno+'_start',{hat:true,next:body});
  const failure=generateWorkspace(c,workspace(start),'Cycle',{maxSteps:5});
  assert.equal(failure.ok,false);assert.equal(failure.text,'');assert.equal(failure.diagnostics[0].code,'WEB_GENERATION_BUDGET');
  const small=generateWorkspace(c,workspace(new Block(ids.uno+'_start',{hat:true})),'Size',{maxOutputBytes:2});
  assert.equal(small.ok,false);assert.equal(small.text,'');
  const unknown=generateWorkspace(c,workspace(new Block(ids.uno+'_start',{hat:true,next:new Block('control_missing')})),'Unknown');
  assert.equal(unknown.ok,false);assert.equal(unknown.text,'');assert.equal(unknown.diagnostics[0].code,'WEB_GENERATOR_METHOD_MISSING');
  const duplicate=generateWorkspace(c,workspace(new Block(ids.uno+'_start',{id:'one',hat:true}),new Block(ids.uno+'_start',{id:'two',hat:true})),'Duplicate');
  assert.equal(duplicate.ok,false);assert.equal(duplicate.text,'');assert.equal(duplicate.diagnostics[0].code,'WEB_SOURCE_ERROR_PROMPT');
});
