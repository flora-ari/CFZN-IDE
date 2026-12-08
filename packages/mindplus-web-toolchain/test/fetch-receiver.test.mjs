import {test} from 'node:test';
import assert from 'node:assert/strict';
import {fixture} from './fixture.mjs';
import {snapshot} from './input.mjs';
import {MindplusLinkClient} from '../../mindplus-link-client/index.mjs';
import {MindplusWebToolchain} from '../index.mjs';
import data from '../data.mjs';

test('browser default and explicitly supplied global fetch keep their Window receiver through client connect and resource prepare/status',async()=>{
  const f=await fixture(),original=globalThis.fetch,clients=[],calls=[];
  const browserFetch=function(input,init={}){
    // An object diff could print process/global state. Keep this assertion scalar.
    assert.ok(this===globalThis,'Window-like fetch requires its global receiver');
    const url=String(input);calls.push({url,method:init.method||'GET'});
    const resource=/^\/api\/v1\/mindplus-assets\/objects\/([a-f0-9]{64})\/(prepare|status)$/.exec(url);
    if(resource){const item=data.supplyMap.objects.find(x=>x.sha256===resource[1]);assert.ok(item);
      const ready=resource[2]==='status';
      return Promise.resolve(new Response(JSON.stringify({sha256:item.sha256,state:ready?'ready':'queued',sizeBytes:item.sizeBytes,receivedBytes:ready?item.sizeBytes:0,error:null}),{status:ready?200:202}));
    }
    return original.call(globalThis,input,{...init,headers:{...init.headers,Origin:'http://127.0.0.1:4173'}});
  };
  try{
    globalThis.fetch=browserFetch;
    for(const explicit of [false,true]){
      const client=new MindplusLinkClient({endpoint:f.bridge.endpoint,webSocketFactory:f.bridge.webSocketFactory,...(explicit?{fetch:globalThis.fetch}:{})});clients.push(client);
      await client.connect();assert.equal(client.capabilities.instanceId,f.instanceId);assert.ok(client.clientId);
      const tool=new MindplusWebToolchain({bridge:client,pollMs:1,...(explicit?{fetch:globalThis.fetch}:{})}),source=await snapshot(),resolved=await tool.resolve(source);
      assert.equal(resolved.ok,true,resolved.message);f.setExpected(resolved.plan.sourceSnapshotSha256);
      const prepared=await tool.prepare(resolved.plan,f.control);assert.equal(prepared.instanceId,f.instanceId);assert.equal(prepared.clientId,client.clientId);
    }
    let injectedClient;
    const injected=async function(input,init){assert.ok(this===injectedClient,'Custom DI receiver contract changed');return browserFetch.call(globalThis,input,init);};
    injectedClient=new MindplusLinkClient({endpoint:f.bridge.endpoint,webSocketFactory:f.bridge.webSocketFactory,fetch:injected});clients.push(injectedClient);
    await injectedClient.connect();assert.equal(injectedClient.capabilities.instanceId,f.instanceId);
    assert.equal(calls.filter(x=>x.url.endsWith('/capabilities')).length,3);
    assert.equal(calls.filter(x=>x.url.endsWith('/clients')&&x.method==='POST').length,3);
    assert.equal(calls.filter(x=>/\/objects\/[^/]+\/prepare$/.test(x.url)).length,22);
    assert.equal(calls.filter(x=>/\/objects\/[^/]+\/status$/.test(x.url)).length,22);
    assert.ok(f.calls.every(x=>!x.args.includes('compile')&&!x.args.includes('upload')));
  }finally{
    globalThis.fetch=original;
    for(const client of clients)await client.dispose();
    assert.equal((await f.close()).closed,true);
  }
});
