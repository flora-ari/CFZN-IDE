import fs from 'node:fs/promises';import path from 'node:path';import {createRequire} from 'node:module';import {createServer} from 'node:http';import {randomUUID,createHash} from 'node:crypto';
import {MindplusLinkClient} from '../../mindplus-link-client/index.mjs';import {MindplusWebToolchain} from '../index.mjs';import data from '../data.mjs';
export const runtime='D:/CFZN/CCraft Link/.runtime/qa/light-bridge-baseline-20261207/source/src-tauri/resources/runtime';
const require=createRequire(runtime+'/light-bridge-server.cjs'),{createLightBridge}=require(runtime+'/light-bridge-server.cjs'),{createFileBridge}=require(runtime+'/light-bridge-files.cjs'),{createCliBridge}=require(runtime+'/light-bridge-cli.cjs'),{HardwareOwnership}=require('D:/CFZN/CCraft Link/tests/t/arch015-387002e7/runtime/hardware-service/dist/hardware/ownership.js'),{WebSocket}=require('ws');
const sha=b=>createHash('sha256').update(b).digest('hex'),origin='http://127.0.0.1:4173';
export async function fixture({session=null,requestTimeoutMs=2000}={}){
 const qa=path.resolve('.runtime/qa/mindplus-web-toolchain-20261207');await fs.mkdir(qa,{recursive:true});const root=await fs.mkdtemp(qa+'/run-'),ownership=new HardwareOwnership(),instanceId=randomUUID(),cliPath='D:/CFZN/CCraft Link/vendor/mind-link-upstream/tool/arduino-cli.exe',calls=[],warm=[],downloads=[],unpacks=[],sockets=new Set();let statusMode='ready',sourceCurrent=true,portCurrent=true,intercept=null,drop=null,unknownAction=null,confirmUnknown=false,tamperIndex=false,exitCode=0,holdCompile=false,compileRelease=null;
 const before=[];for(const name of ['light-bridge-server.cjs','light-bridge-files.cjs','light-bridge-cli.cjs']){const b=await fs.readFile(runtime+'/'+name);before.push({name,sha256:sha(b)});}if(before[0].sha256!=='5cc957318d27c6234b5f5168281341372729f1655fed312b7f788636279aee1e')throw Error('Server freeze changed');
 const originalFiles=createFileBridge({dataRoot:root+'/data',cliPath,ownership,downloadFile:async o=>{const index=data.indexes.find(i=>i.url===o.url);if(!index)throw Error('No network in software fixture');await fs.writeFile(o.targetPath,index.text);o.onProgress?.({downloadedBytes:Buffer.byteLength(index.text),totalBytes:Buffer.byteLength(index.text)});}});
 const files={...originalFiles,resolvePort:async(c,port)=>({portId:port}),async invoke(c,m,p,ctx){
   if(intercept)await intercept({method:m,params:p,client:c});
   if(m==='downloadFile'&&!data.indexes.some(i=>i.url===p.url)){
     const declared=data.supplyMap.objects.find(a=>p.url.includes('/'+a.sha256+'/'));if(!declared)throw Error('Unknown fake resource');downloads.push({url:p.url,targetPath:p.targetPath,declaredSha256:declared.sha256,body:'synthetic, not a real SDK/archive'});
     const target=await originalFiles.validatePath(c,p.targetPath,{write:true,allowMissing:true});await fs.mkdir(path.dirname(target),{recursive:true});await fs.writeFile(target,'SYNTHETIC_ARCHIVE '+declared.sha256);return null;
   }
   if(m==='unzip'){
     const file=await originalFiles.validatePath(c,p.zipFile),folder=await originalFiles.validatePath(c,p.unzipPath,{write:true,allowMissing:true}),digest=(await fs.readFile(file,'utf8')).split(' ')[1],lib=data.supplyMap.objects.find(a=>a.sha256===digest);if(!lib)throw Error('Missing fake archive identity');unpacks.push({folder,declaredSha256:digest,synthetic:true});
     await fs.mkdir(folder,{recursive:true});await fs.writeFile(path.join(folder,'library.properties'),'name=FIXTURE_LIBRARY\nversion=0.0.0\n');await fs.writeFile(path.join(folder,'selected.h'),'// declared archive '+digest+'\n');return null;
   }
   const value=await originalFiles.invoke(c,m,p,ctx);
   if(tamperIndex&&m==='readFile'&&p.path.endsWith('package_mindplus_index.json')&&Array.isArray(value)){tamperIndex=false;value[0]^=1;}
   return value;
 }};
 const cli=createCliBridge({dataRoot:root+'/data',cliPath,ownership,files,runCommand:async o=>{
   const a=o.args;calls.push({args:[...a],executable:o.executable});
   if(a.includes('compile')){
     if(holdCompile)await new Promise(resolve=>{compileRelease=resolve;o.signal.addEventListener('abort',resolve,{once:true});});
     if(o.signal.aborted)return{code:null,cancelled:true,terminationConfirmed:true};
     const out=a[a.indexOf('--build-path')+1];await fs.mkdir(out,{recursive:true});await fs.writeFile(path.join(out,'tmp_upload.ino.hex'),'FAKE_HEX '+sha(await fs.readFile(a.at(-1))));await fs.writeFile(path.join(out,'tmp_upload.ino.elf'),'FAKE_ELF');
   }
   if(a.includes('lib')){const global=path.join(originalFiles.root,'Arduino/user/libraries/global-fixture');await fs.mkdir(global,{recursive:true});await fs.writeFile(path.join(global,'version'),a.at(-1));}
   await o.output('stdout','受控假 CLI🙂\n');return{code:exitCode,cancelled:false,terminationConfirmed:true};
 }});
 const protocolCli={...cli,async spawn(c,p,ctx){if(unknownAction&&p.args.includes(unknownAction)){calls.push({args:[...p.args],syntheticUnconfirmed:true});ctx.setCancelHandler(()=>({terminationConfirmed:confirmUnknown,exitCode:null}));return{exitCode:null,cancelled:false,terminationConfirmed:false};}return cli.spawn(c,p,ctx);}};
 const native=createLightBridge({version:'0.1.5',instanceId,ownership,files,cli:protocolCli,allowedOrigins:[origin]}),server=createServer((req,res)=>void native.handleHttp(req,res).then(done=>{if(!done){res.writeHead(404);res.end();}}));server.on('upgrade',(req,socket,head)=>{if(!native.handleUpgrade(req,socket,head))socket.destroy();});await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 class BrowserAdapter extends EventTarget{constructor(url,p){super();this.ws=new WebSocket(url,p,{origin});this.ids=new Map();sockets.add(this);this.ws.on('open',()=>this.dispatchEvent(new Event('open')));this.ws.on('message',b=>{const text=b.toString(),f=JSON.parse(text),method=this.ids.get(f.id);if(drop&&f.id&&drop(method,f)){drop=null;return;}this.dispatchEvent(new MessageEvent('message',{data:text}));});this.ws.on('close',()=>{sockets.delete(this);this.dispatchEvent(new Event('close'));});this.ws.on('error',()=>this.dispatchEvent(new Event('error')));}get readyState(){return this.ws.readyState;}send(text){const x=JSON.parse(text);this.ids.set(x.id,x.method);this.ws.send(text);}close(){this.ws.close();}}
 const bridge=new MindplusLinkClient({endpoint:`http://127.0.0.1:${server.address().port}/api/v1/hardware/link/bridge`,fetch:(url,o)=>fetch(url,{...o,headers:{...o.headers,Origin:origin}}),webSocketFactory:(u,p)=>new BrowserAdapter(u,p),requestTimeoutMs});await bridge.connect();
 const tool=new MindplusWebToolchain({bridge,session,pollMs:1,fetch:async(url,o)=>{const match=/^\/api\/v1\/mindplus-assets\/objects\/([a-f0-9]{64})\/(prepare|status)$/.exec(url);if(!match)throw Error('Unexpected resource network URL');const item=data.supplyMap.objects.find(a=>a.sha256===match[1]);if(!item)throw Error('Unknown archive');warm.push({sha256:match[1],kind:match[2],method:o.method||'GET'});const state=statusMode;return new Response(JSON.stringify({sha256:item.sha256,state,sizeBytes:item.sizeBytes,receivedBytes:state==='ready'?item.sizeBytes:0,error:state==='failed'?{code:'FIXTURE_RESOURCE_FAILED',message:'controlled'}:null}),{status:200});}});
 const controller=new AbortController(),operations=[];let expectedSha=null;
 const control={signal:controller.signal,isCurrent:sha=>sourceCurrent&&(!expectedSha||sha===expectedSha),isPortCurrent:()=>portCurrent,onOperation:op=>operations.push(op)};
 return{root,bridge,tool,control,controller,operations,instanceId,calls,warm,downloads,unpacks,files,ownership,setExpected:sha=>{expectedSha=sha;},setSourceCurrent:v=>{sourceCurrent=v;},setPortCurrent:v=>{portCurrent=v;},setStatus:v=>{statusMode=v;},setIntercept:fn=>{intercept=fn;},setDrop:fn=>{drop=fn;},setUnknown:action=>{unknownAction=action;},tamperIndex:()=>{tamperIndex=true;},setExit:v=>{exitCode=v;},holdCompile:()=>{holdCompile=true;},releaseCompile:()=>compileRelease?.(),
  async close(){compileRelease?.();confirmUnknown=true;await bridge.dispose();let closed=true;try{await native.close();}catch{closed=false;}for(const socket of sockets)socket.ws.terminate();await new Promise(resolve=>server.close(resolve));const after=[];for(const old of before){const actual=sha(await fs.readFile(runtime+'/'+old.name));if(actual!==old.sha256)throw Error('Native source changed during fixture');after.push({...old});}return{root,sourceIdentities:after,closed,network:'Only random loopback; resource HTTP/download and CLI runner are explicit fakes',realCliCalls:0,realPortCalls:0};}
 };
}
