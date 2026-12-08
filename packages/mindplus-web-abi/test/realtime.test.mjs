import test from 'node:test';
import assert from 'node:assert/strict';
import { EventEmitter } from 'node:events';
import { load,ids } from './helpers.mjs';

class FakeSerial extends EventEmitter {
  constructor(path,options){super();this.path=path;this.options=options;this.bytes=[];this.closed=false;queueMicrotask(()=>this.emit('open'));}
  write(bytes,callback){this.bytes.push(...bytes);callback?.();return true;}
  drain(callback){callback?.();}
  close(callback){this.closed=true;this.emit('close');callback?.();}
}
test('real realtime Uno constructor/menu and original openSerial/closeSerial use controlled binary transport',async()=>{
  const opened=[];
  const {handle}=await load(ids.realtime,'realtime',{createSerial:(path,options)=>{const serial=new FakeSerial(path,options);opened.push(serial);return serial;}});
  assert.ok(handle.definition.categories.flatMap(x=>x.blocks).length);
  const device=handle.object.getDevice();
  assert.equal(opened.length,0,'definition must not open a port');
  const transport=await device.openSerial('FAKE-ONLY',57600);
  assert.equal(transport,opened[0]);assert.equal(transport.path,'FAKE-ONLY');assert.equal(transport.options.baudRate,57600);
  let received;transport.on('data',bytes=>{received=bytes;});
  const bytes=Uint8Array.from([0xf0,0x79,0x00,0xff]);transport.emit('data',bytes);
  assert.equal(received,bytes);transport.write(bytes);assert.deepEqual(transport.bytes,[240,121,0,255]);
  await device.closeSerial(transport);assert.equal(transport.closed,true);
  await handle.dispose();
});

test('actual realtime provider preserves args/util receiver, undefined+yield and Promise rejection',async()=>{
  const {handle}=await load(ids.realtime,'realtime'),device=handle.object.getDevice();
  const provider=handle.object.getPrimitives();
  let yielded=0,canWrite=false,analogCalls=0;
  // Controlled protocol-state fixture, not a claim of a complete Firmata handshake.
  const pins=Array.from({length:80},(_,i)=>({analogChannel:i}));
  device.firmata={isReady:true,pins,pinPortConversionTab:{'0':0},serialWriteIsAvailable:()=>canWrite,analogRead:channel=>{analogCalls++;return channel+123;}};
  const original=provider.arduino_read_analog;
  let actualArgs,actualUtil,actualInfo,receiver;
  provider.arduino_read_analog=function(args,util,info){receiver=this;actualArgs=args;actualUtil=util;actualInfo=info;return original.call(this,args,util,info);};
  const args={PIN:'0'},util={yield(){yielded++;}},info={opcode:'arduino_read_analog'};
  const pending=handle.callPrimitive('arduino_read_analog',args,util,info);
  assert.equal(pending,undefined);assert.equal(yielded,1);assert.equal(receiver,provider);
  assert.equal(actualArgs,args);assert.equal(actualUtil,util);assert.equal(actualInfo,info);
  canWrite=true;const value=handle.callPrimitive('arduino_read_analog',args,util,info);
  assert.equal(typeof value,'number');assert.equal(analogCalls,1);
  device.firmata.isReady=false;
  await assert.rejects(Promise.resolve(handle.callPrimitive('arduino_read_analog',args,util,info)));
  await handle.dispose();
});
