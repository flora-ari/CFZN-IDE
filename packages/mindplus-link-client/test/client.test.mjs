import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {createRequire} from 'node:module';
import {createHash,randomUUID} from 'node:crypto';
import {readFile} from 'node:fs/promises';
import {MindplusLinkClient,BridgeError,BridgeOperation} from '../index.mjs';

const SERVER='D:/CFZN/CCraft Link/.runtime/qa/light-bridge-baseline-20261207/source/src-tauri/resources/runtime/light-bridge-server.cjs';
const OWNERSHIP='D:/CFZN/CCraft Link/tests/t/arch015-387002e7/runtime/hardware-service/dist/hardware/ownership.js';
const require=createRequire(SERVER),{createLightBridge}=require(SERVER),{WebSocket}=require('ws'),{HardwareOwnership}=require(OWNERSHIP);
const ORIGIN='http://127.0.0.1:4173';
const sha=x=>createHash('sha256').update(x).digest('hex');

async function fixture({requestTimeoutMs=1000,version='0.1.5',fetchTransform=x=>x}={}) {
  assert.equal(sha(await readFile(SERVER)),'5cc957318d27c6234b5f5168281341372729f1655fed312b7f788636279aee1e');
  const instanceId=randomUUID(),ownership=new HardwareOwnership(),data=new Map(),calls=[],sends=[],sockets=new Set();
  let drop=null,dropRequest=null,changeOnRead=false,mtime=1,cliCount=0,hold=null;
  const paths=c=>({root:'D:/fixture/bridge',download:'D:/fixture/bridge/download',indexes:'D:/fixture/bridge/indexes',arduino:'D:/fixture/bridge/Arduino',config:'D:/fixture/bridge/Arduino/arduino-cli.yaml',work:'D:/fixture/bridge/work/'+c.clientId,cache:'D:/fixture/bridge/cache',cli:'D:/fixture/arduino-cli.exe'});
  const files={pathsFor:paths,isMutating:m=>['writeFile','mkdir','unlink','rmdir','rename','downloadFile','unzip'].includes(m),async invoke(c,m,p){calls.push({m,p});
    if(m==='getPathInfo')return{HOMEDIR:'D:/real-home',LINKAPPROOT:'D:/fixture'};
    if(m==='exists')return false;
    if(m==='access')return 0;
    if(m==='readdir')return '';
    if(m==='stat')return{size:data.get(p.path)?.length??0,mtimeMs:mtime,mtime:new Date(mtime).toISOString(),isFile:true,isDirectory:false};
    if(m==='readFile'){const value=data.get(p.path)||new Uint8Array();if(changeOnRead)mtime++;return Array.from(value.subarray(p.offset,p.offset+p.length));}
    if(m==='writeFile'){const fresh=Uint8Array.from(p.content),old=p.flag==='a+'?(data.get(p.fileName)||new Uint8Array()):new Uint8Array(),value=new Uint8Array(old.length+fresh.length);value.set(old);value.set(fresh,old.length);data.set(p.fileName,value);mtime++;return null;}
    if(m==='mkdir'&&p.path==='fail'){throw Object.assign(Error('controlled'),{code:'FIXTURE_IO_FAILURE'});}
    return null;
  }};
  const cli={async spawn(c,p,ctx){cliCount++;const mode=p.args.at(-1);
    if(mode==='hold'||mode==='unknown') {
      ctx.setCancelHandler(()=>({terminationConfirmed:true,exitCode:null}));
      if(mode==='unknown')return{exitCode:null,cancelled:false,terminationConfirmed:false};
      return new Promise(resolve=>{hold=()=>resolve({exitCode:null,cancelled:true,terminationConfirmed:true});ctx.signal.addEventListener('abort',hold,{once:true});});
    }
    if(mode==='truncated') {
      await ctx.output('stdout','中文🙂');
      for(let left=8500000;left>0;left-=8000)await ctx.output('stdout','a'.repeat(Math.min(left,8000)));
    } else await ctx.output('stdout','中文🙂'+('a'.repeat(mode==='pages'?100000:5)));
    await ctx.output('stderr','stderr🙂');
    return{exitCode:mode==='exit7'?7:0,cancelled:false,terminationConfirmed:true};
  }};
  const bridge=createLightBridge({version,instanceId,ownership,files,cli,allowedOrigins:[ORIGIN]});
  const server=createServer((req,res)=>void bridge.handleHttp(req,res).then(handled=>{if(!handled){res.writeHead(404);res.end();}}));
  server.on('upgrade',(req,socket,head)=>{if(!bridge.handleUpgrade(req,socket,head))socket.destroy();});
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const endpoint=`http://127.0.0.1:${server.address().port}/api/v1/hardware/link/bridge`;
  // ws supplies Origin only in this Node test adapter. Production uses browser WebSocket.
  class BrowserAdapter extends EventTarget {
    constructor(url,protocols) {super();this.ws=new WebSocket(url,protocols,{origin:ORIGIN});sockets.add(this);this.methods=new Map();
      this.ws.on('open',()=>this.dispatchEvent(new Event('open')));
      this.ws.on('message',bytes=>{const text=bytes.toString(),f=JSON.parse(text),method=this.methods.get(f.id);if(drop&&f.id&&drop(method,f)){drop=null;return;}this.dispatchEvent(new MessageEvent('message',{data:text}));});
      this.ws.on('close',()=>{sockets.delete(this);this.dispatchEvent(new Event('close'));});this.ws.on('error',()=>this.dispatchEvent(new Event('error')));
    }
    get readyState(){return this.ws.readyState;}
    send(text){const frame=JSON.parse(text);sends.push(frame.method==='bridgeAuth'?{...frame,params:{...frame.params,clientToken:'[redacted]'}}:frame);this.methods.set(frame.id,frame.method);if(dropRequest&&dropRequest(frame)){dropRequest=null;return;}this.ws.send(text);}
    close(){this.ws.close();}
  }
  const fetcher=async(url,options)=>fetchTransform(await fetch(url,{...options,headers:{...options.headers,Origin:ORIGIN}}));
  const client=new MindplusLinkClient({endpoint,fetch:fetcher,webSocketFactory:(url,p)=>new BrowserAdapter(url,p),requestTimeoutMs});
  return{client,bridge,ownership,data,calls,sends,instanceId,endpoint,get cliCount(){return cliCount;},drop:fn=>{drop=fn;},dropRequest:fn=>{dropRequest=fn;},changeRead:()=>{changeOnRead=true;},
    async close(){hold?.();await client.dispose();await bridge.close();for(const socket of sockets)socket.ws.terminate();await new Promise(resolve=>server.close(resolve));},
  };
}
const spawnParams=(client,mode)=>({cmd:client.bridgeInfo.paths.cli,args:['--config-file',client.bridgeInfo.paths.config,'-v','compile','--fqbn','fixture',mode]});

test('synthetic legal end event preserves cursor and never implies completion',()=>{
  // Current real server emits no end; this checks frozen wire compatibility only.
  const client=new MindplusLinkClient();client.clientId=randomUUID();client.capabilities={instanceId:randomUUID()};
  const op=new BridgeOperation(client,'spawn',{},1),operationId=randomUUID();let observed=0;op.subscribe(()=>observed++);
  const status={requestKey:op.requestKey,requestOrdinal:1,highwater:1,operationId,state:'running',exitCode:null,cancelled:false,terminationConfirmed:null,result:null,error:null,events:[{sequence:0,method:'end'}],nextSequence:1,truncated:false};
  client._status(op,status);assert.equal(observed,1);assert.equal(op.state,'running');assert.equal(op.confirmed,false);assert.equal(op.nextSequence,1);
  client._status(op,{...status,events:[]});assert.equal(op.nextSequence,1);assert.equal(observed,1);
  op._event({sequence:0,method:'end'});assert.equal(observed,1);
  for(const params of [null,0,'',undefined])assert.throws(()=>op._event({sequence:1,method:'end',params}),{code:'INVALID_RESPONSE'});
});

test('real server identity, two authenticated WS, false/0/empty/null and service paths',async()=>{
  const f=await fixture();try{await f.client.connect();assert.equal(f.client.capabilities.product,'ccraft-link');assert.equal(f.client.bridgeInfo.version,'0.1.5');
    assert.equal(await f.client.command('exists',{path:'none'}),false);assert.equal(await f.client.command('access',{path:'zero'}),0);assert.equal(await f.client.command('readdir',{path:'empty'}),'');
    const op=await f.client.command('mkdir',{path:'fixture'});assert.equal(await op.wait(),null);assert.equal(op.terminationConfirmed,true);assert.equal(f.sends.filter(x=>x.method==='bridgeAuth').length,2);
    assert.equal(f.sends.filter(x=>x.requestOrdinal).length,1);assert.match(f.client.workspacePath('工作','x.ino'),new RegExp('/work/'+f.client.clientId+'/工作/x.ino$'));
    for(const p of ['..','a/b','C:','x\\z','a.'])assert.throws(()=>f.client.workspacePath(p),{code:'PATH_INVALID'});
  }finally{await f.close();}
});

test('shared ordinals, accepted failure consumes while synchronous busy rejection does not',async()=>{
  const f=await fixture();try{await f.client.connect();
    const [a,b]=await Promise.all([f.client.command('mkdir',{path:'one'}),f.client.spawn(spawnParams(f.client,'ok'))]);assert.equal(a.requestOrdinal,1);assert.equal(b.requestOrdinal,2);await b.wait();
    const failed=await f.client.command('mkdir',{path:'fail'});assert.equal(failed.requestOrdinal,3);assert.equal(failed.state,'failed');await assert.rejects(failed.wait(),{code:'FIXTURE_IO_FAILURE'});
    const release=f.ownership.beginCli('build');await assert.rejects(f.client.command('mkdir',{path:'busy'}),{code:'HARDWARE_BUSY'});release();
    const next=await f.client.command('mkdir',{path:'after'});assert.equal(next.requestOrdinal,4);assert.equal(f.client.highwater,4);
  }finally{await f.close();}
});

test('lost file and spawn responses reconcile original keys without duplicate execution',async()=>{
  const f=await fixture({requestTimeoutMs:100});try{await f.client.connect();f.drop(m=>m==='writeFile');
    const a=await f.client.command('writeFile',{fileName:'x',content:[1],flag:'w'});assert.equal(a.state,'succeeded');assert.equal(f.calls.filter(x=>x.m==='writeFile').length,1);
    f.drop(m=>m==='spawn');const b=await f.client.spawn(spawnParams(f.client,'ok'));await b.wait();assert.equal(f.cliCount,1);
    assert.equal(f.sends.filter(x=>x.method==='spawn').length,1);assert.equal(f.sends.filter(x=>x.method==='writeFile').length,1);
    assert.ok(f.sends.filter(x=>x.method==='operationStatus').every(x=>!Object.hasOwn(x,'requestOrdinal')));
  }finally{await f.close();}
});

test('a timed-out request with a missing record remains unknown, never silently reused',async()=>{
  const f=await fixture({requestTimeoutMs:50});try{await f.client.connect();f.dropRequest(frame=>frame.method==='mkdir');
    const op=await f.client.command('mkdir',{path:'uncertain'});assert.equal(op.state,'unknown');assert.equal(f.client.highwater,0);
    await assert.rejects(f.client.command('mkdir',{path:'must-not-send'}),{code:'OPERATION_UNKNOWN'});assert.equal(f.sends.filter(x=>x.method==='mkdir').length,1);
    await op.reconcile();assert.equal(op.state,'unknown');
  }finally{await f.close();}
});

test('accepted failure with lost status must not guess a preaccept rejection or reuse ordinal',async()=>{
  const f=await fixture({requestTimeoutMs:50});try{await f.client.connect();f.drop(method=>method==='operationStatus');
    const op=await f.client.command('mkdir',{path:'fail'});assert.equal(op.state,'unknown');assert.equal(f.client.highwater,0);
    await assert.rejects(f.client.command('mkdir',{path:'blocked'}),{code:'OPERATION_UNKNOWN'});
    await op.reconcile();assert.equal(op.state,'failed');assert.equal(f.client.highwater,1);assert.equal(f.calls.filter(x=>x.m==='mkdir').length,1);
    const next=await f.client.command('mkdir',{path:'next'});assert.equal(next.requestOrdinal,2);
  }finally{await f.close();}
});

test('preflight frame failure consumes no ordinal; queued intent is captured immutably',async()=>{
  const f=await fixture();try{await f.client.connect();await assert.rejects(f.client.command('writeFile',{fileName:'x',content:'x'.repeat(4194304)}),{code:'FRAME_TOO_LARGE'});
    assert.equal(f.client.getOperations().length,0);assert.equal(f.client.highwater,0);
    const params={path:'captured'},pending=f.client.command('mkdir',params);params.path='changed';const op=await pending;
    assert.equal(op.requestOrdinal,1);assert.equal(op.params.path,'captured');assert.equal(f.calls.find(x=>x.m==='mkdir').p.path,'captured');assert.equal(Object.isFrozen(op.params),true);
    assert.equal(f.sends.some(x=>x.method==='writeFile'),false);
  }finally{await f.close();}
});

test('paged UTF8 logs deduplicate notifications; tail cursor stays stable; nonzero fails',async()=>{
  const f=await fixture();try{await f.client.connect();const op=await f.client.spawn(spawnParams(f.client,'pages'));await op.wait();
    assert.equal(op.events.filter(e=>e.method==='stdoutData').map(e=>e.params).join(''),'中文🙂'+'a'.repeat(100000));assert.equal(new Set(op.events.map(e=>e.sequence)).size,op.events.length);
    const tail=op.nextSequence;await op.status();assert.equal(op.nextSequence,tail);assert.equal(op.events.at(-1).method,'exit');
    const failed=await f.client.spawn(spawnParams(f.client,'exit7'));await assert.rejects(failed.wait(),{code:'OPERATION_FAILED'});assert.equal(failed.exitCode,7);assert.equal(failed.state,'failed');
  }finally{await f.close();}
});

test('unknown blocks mutations, status/cancel bypass queue, confirmed cancellation releases real ownership',async()=>{
  const f=await fixture();try{await f.client.connect();const op=await f.client.spawn(spawnParams(f.client,'unknown'));assert.equal(op.state,'unknown');assert.equal(op.terminationConfirmed,false);
    await assert.rejects(f.client.command('mkdir',{path:'blocked'}),{code:'OPERATION_UNKNOWN'});assert.equal(await f.client.command('exists',{path:'read'}),false);
    await op.cancel();await op.wait().catch(e=>assert.equal(e.code,'CANCELLED'));assert.equal(op.state,'cancelled');assert.equal(op.terminationConfirmed,true);
    const next=await f.client.command('mkdir',{path:'released'});assert.equal(next.requestOrdinal,2);
  }finally{await f.close();}
});

test('byte chunks preserve an emoji split at 512000, EOF/empty/strict UTF8 and 16MiB guards',async()=>{
  const f=await fixture();try{await f.client.connect();const text='a'.repeat(511999)+'🙂中文';const ops=await f.client.writeText('large',text);assert.equal(ops.length,2);assert.equal(await f.client.readText('large'),text);
    assert.deepEqual(f.calls.filter(x=>x.m==='writeFile').map(x=>[x.p.flag,x.p.content.length]),[['w',512000],['a+',9]]);
    assert.equal(await f.client.readText('empty'),'');f.data.set('bad',Uint8Array.of(0xff));await assert.rejects(f.client.readText('bad'),{code:'INVALID_UTF8'});
    await assert.rejects(f.client.writeBytes('too-big',new Uint8Array(16777217)),{code:'FILE_TOO_LARGE'});f.data.set('too-big',new Uint8Array(16777217));await assert.rejects(f.client.readBytes('too-big'),{code:'FILE_TOO_LARGE'});
    f.changeRead();await assert.rejects(f.client.readBytes('large'),{code:'FILE_CHANGED'});
  }finally{await f.close();}
});

test('unknown write chunk stops append and reconnect only queries original identity',async()=>{
  const f=await fixture({requestTimeoutMs:2000});try{await f.client.connect();
    // Close the adapter after the actual write response, before status can run.
    const prior=f.client._rpc.bind(f.client);let interrupted=false;
    f.client._rpc=async(role,method,...args)=>{const result=await prior(role,method,...args);if(method==='writeFile'&&!interrupted){interrupted=true;f.client._closeSockets();}return result;};
    let handle;await assert.rejects(f.client.writeText('partial','x'.repeat(512001)),e=>{assert.equal(e.code,'NOT_CONNECTED');handle=e.operation;return true;});
    assert.equal(f.calls.filter(x=>x.m==='writeFile').length,1);assert.equal(f.data.get('partial').length,512000);
    await f.client.reconnect();await handle.reconcile();assert.equal(handle.state,'succeeded');assert.equal(f.calls.filter(x=>x.m==='writeFile').length,1);
    assert.equal(f.client.getOperations()[0],handle);
  }finally{await f.close();}
});

test('real server retained-log truncation remains visible and empty tail never rewinds',async()=>{
  const f=await fixture();try{await f.client.connect();const op=await f.client.spawn(spawnParams(f.client,'truncated'));await op.wait();
    assert.equal(op.truncated,true);assert.equal(op.state,'succeeded');assert.ok(op.events[0].sequence>0);const tail=op.nextSequence;await op.reconcile();assert.equal(op.nextSequence,tail);
  }finally{await f.close();}
});

test('closing this client command socket does not cancel its other process socket',async()=>{
  const f=await fixture();try{await f.client.connect();const op=await f.client.spawn(spawnParams(f.client,'hold'));assert.equal(op.state,'running');
    f.client.sockets.get('command').ws.close();await new Promise(resolve=>setTimeout(resolve,10));assert.equal(op.state,'running');
    await f.client._open('command');await op.cancel();await assert.rejects(op.wait(),{code:'CANCELLED'});assert.equal(op.terminationConfirmed,true);
  }finally{await f.close();}
});

test('malformed terminal status and conflicting event identities are never success',async()=>{
  const f=await fixture();try{await f.client.connect();const op=await f.client.command('mkdir',{path:'x'}),base={requestKey:op.requestKey,requestOrdinal:op.requestOrdinal,highwater:1,operationId:op.operationId,state:'succeeded',exitCode:null,cancelled:false,terminationConfirmed:false,result:null,error:null,events:[],nextSequence:0,truncated:false};
    assert.throws(()=>f.client._status(op,base),{code:'INVALID_RESPONSE'});
    assert.throws(()=>f.client._status(op,{...base,terminationConfirmed:true,operationId:randomUUID()}),{code:'INVALID_RESPONSE'});
    op._event({sequence:0,method:'stdoutData',params:'x'});assert.throws(()=>op._event({sequence:0,method:'stdoutData',params:'y'}),{code:'INVALID_RESPONSE'});
  }finally{await f.close();}
});

test('404 and untruthful product/version are rejected without any engine fallback',async()=>{
  const urls=[];const c=new MindplusLinkClient({fetch:async url=>{urls.push(url);return new Response('{}',{status:404});}});
  await assert.rejects(c.connect(),{code:'BRIDGE_UNAVAILABLE'});assert.equal(urls.length,1);assert.ok(urls.every(x=>!x.includes('engine')));
  const f=await fixture({fetchTransform:async response=>{const x=await response.json();if(x.product)x.product='mindplus-link';return new Response(JSON.stringify(x),{status:response.status});}});
  try{await assert.rejects(f.client.connect(),{code:'INVALID_RESPONSE'});assert.equal(f.sends.length,0);}finally{await f.close();}
});

test('instance change permanently retires old handles; no new client or spawn replay',async()=>{
  const f=await fixture();try{await f.client.connect();const op=await f.client.spawn(spawnParams(f.client,'ok'));await op.wait();
    const oldFetcher=f.client.fetcher;f.client.fetcher=async(...args)=>{const response=await oldFetcher(...args),value=await response.json();value.instanceId=randomUUID();return new Response(JSON.stringify(value),{status:response.status});};
    await assert.rejects(f.client.reconnect(),{code:'INSTANCE_CHANGED'});await op.status();assert.equal(op.state,'unknown');assert.equal(op.terminationConfirmed,null);await assert.rejects(f.client.spawn(spawnParams(f.client,'ok')),{code:'INSTANCE_CHANGED'});assert.equal(f.cliCount,1);
  }finally{await f.close();}
});
