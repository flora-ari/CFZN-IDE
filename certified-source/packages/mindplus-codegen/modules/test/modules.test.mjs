import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {test} from 'node:test';
import {moduleCatalog,getModuleClass,invokeModule} from '../index.mjs';
const hash=b=>createHash('sha256').update(b).digest('hex'),manifest=JSON.parse(await readFile(new URL('../manifest.json',import.meta.url)));
test('all 615 original functions and descriptors retain source identity and static location',async()=>{
  let count=0;assert.equal(Object.keys(moduleCatalog).length,167);assert.equal(manifest.classes.length,130);
  for(const c of manifest.classes){const cls=getModuleClass(c.registryId);assert.equal(hash(await readFile(new URL('../'+c.outputPath,import.meta.url))),c.outputSha256);
    for(const m of c.methods){const owner=m.scope==='static'?cls:cls.prototype,d=Object.getOwnPropertyDescriptor(owner,m.name),fn=d[m.kind];assert.equal(typeof fn,'function');assert.equal(hash(fn.toString()),m.function.sha256);assert.equal(d.enumerable,false);assert.equal(d.configurable,true);if(m.kind==='value')assert.equal(d.writable,true);count++;}
    assert.ok(c.removedImports.every(i=>i.retainedFreeReferenceCount===0));
  }assert.equal(count,615);
});
function collector(){const includes=new Map(),objects=new Map(),setup=new Map(),events=new Map(),codes=[];const ctx={board:'arduino',ORDER_UNARY_POSTFIX:1,
  getPin(pin){return Number(pin);},addInclude(id,code,coverage=false){if(coverage||!includes.has(id)){includes.set(id,code);return true;}return false;},
  addObject(id,type,code,coverage=false){if(!code.includes(';'))code+=';';if(coverage||!objects.has(id)){objects.set(id,{type,code});return true;}return false;},
  addSetup(id,code,coverage=false){if(coverage||!setup.has(id)){setup.set(id,code);return true;}return false;},
  addEvent(id,type,name,args,coverage=false){if(coverage||!events.has(id)){events.set(id,{type,name,args});return true;}return false;},addCode(code){codes.push(code);}};return {ctx,includes,objects,setup,events,codes};}
test('event source method registers real declarations and initialization without fabricating addCode',()=>{
  const c=collector(),result=invokeModule('dfr0027','instance','whenVibration',c.ctx,[{id:'block1'},{PIN:{code:'2'}}]);assert.equal(result,undefined);assert.equal(c.objects.get('shake').code,'shake;');assert.equal(c.events.get('shakeEvent2').type,'void');assert.equal(c.setup.get('block1'),'shake.onShakeEvent(2, shakeEvent2);');assert.equal(c.codes.length,0);
});
test('static local references preserve class binding and reporter code tuple',()=>{
  assert.equal(invokeModule('microTouch','static','keyId',null,['ANY']),'keyany');const c=collector();invokeModule('microTouch','instance','isButtonPressed',c.ctx,[{id:'b'},{KEY:{code:'1'}}]);assert.deepEqual(c.codes,[['microTouch.keyPressed(microTouch.key1)',1]]);assert.equal(c.setup.get('microTouch.begin'),'microTouch.begin();');
});
test('return and addCode remain independent channels',()=>{
  const c=collector();assert.equal(invokeModule('interrupt','instance','interruptExcute',c.ctx,[{}, {PIN:{code:'2'},MODE:{code:'up'}}]),'');assert.equal(c.codes.length,0);assert.ok(c.setup.size);invokeModule('interrupt','instance','cancleInterrupt',c.ctx,[{}, {PIN:{code:'2'}}]);assert.deepEqual(c.codes,['edge.releaseEvent(2);']);
});
test('missing context fails before collector state changes',()=>{
  const c=collector();delete c.ctx.addEvent;assert.throws(()=>invokeModule('dfr0027','instance','whenVibration',c.ctx,[{}, {PIN:{code:2}}]),e=>e.code==='MODULE_CONTEXT_MISSING'&&e.details.missing.includes('addEvent()'));assert.equal(c.includes.size,0);assert.equal(c.setup.size,0);
});
test('all unresolved/empty groups and unknown slots reject with concrete statuses',()=>{
  for(const [id,code] of [['motucamera','MODULE_BINDINGS_UNRESOLVED'],['bluetooth','SOURCE_FREE_BINDING_UNRESOLVED'],['sen0628','SOURCE_STUB_CLASS'],['dfr1181','SOURCE_NO_METHODS'],['https://example.test/plugin.js','MODULE_UNKNOWN']])assert.throws(()=>getModuleClass(id),e=>e.code===code);
  assert.throws(()=>invokeModule('arduino','instance','arduino_functions',{},[]),e=>e.code==='SOURCE_METHOD_STUB');assert.throws(()=>invokeModule('microTouch','instance','constructor',{},[]),e=>e.code==='MODULE_METHOD_UNKNOWN');assert.ok(Object.isFrozen(moduleCatalog.microTouch.methods));
});
