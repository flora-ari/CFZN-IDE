import test from'node:test';import assert from'node:assert/strict';
import{CppEngineClient,EngineSubmissionUnknown}from'../src/engine/client.ts';
import{CppPreviewController}from'../src/cpp-preview-controller.ts';
import{HardwareController,type HardwareSource}from'../src/hardware-controller.ts';
import{HardwareSession}from'../src/hardware-session.ts';
import{contentSha256}from'../src/compat/cpp/snapshot.ts';
import{readFileSync}from'node:fs';import ts from'typescript';
import { MindplusDocumentSession } from '../src/mindplus-document/session.ts';
import { readDocumentZip } from '../src/mindplus-document/archive.ts';
import { graphToProgram } from '../src/compat/cpp/graph-to-ir.ts';
import { boardEmitters } from '../src/compat/cpp/board-emitters.ts';
import type { GraphCapture } from '../src/compat/cpp/types.ts';
import { captureLegacyCpp, matchesLegacyCpp } from '../src/legacy-cpp-submission.ts';
import { defaultSerialOptions } from '../src/hardware-session.ts';
import{createCppWork,type EngineTarget}from'../src/engine/cpp-work.ts';
import type{SnapshotParts}from'../src/compat/cpp/snapshot.ts';
// @ts-expect-error Frozen independently tested ESM fixture.
import{counterIR}from'../../../packages/mindplus-codegen/program/fixtures/ir.mjs';
// @ts-expect-error Frozen independently tested ESM entry.
import{generateProgram}from'../../../packages/mindplus-codegen/program/index.mjs';

const target:EngineTarget={instanceId:'fixture-link',runtimeId:'ccraft-arduino-cli-win-x64-v1',runtimeVersion:'1.0.0',resourceManifestSha256:'a'.repeat(64),profileId:'uno-avr',profileIdentitySha256:'b'.repeat(64),deviceId:'arduinoUno'};
const parts:SnapshotParts={project:{targets:[]},editor:{codeMode:'generated'},variableTypes:[],modules:[],board:{sourceId:'arduino',deviceId:'arduinoUno',profileId:'uno-avr',profileIdentitySha256:'b'.repeat(64)},generator:{id:'ccraft-mindplus-cpp-canonical',version:'1.0.0',definitionSetSha256:'1'.repeat(64)}};
const ticket=async()=>createCppWork(await generateProgram(counterIR()),parts,target,[],'00000000-0000-4000-8000-000000000001');
const response=(body:unknown,status=200)=>new Response(JSON.stringify(body),{status,headers:{'Content-Type':'application/json'}});
function capabilities(){return{schemaVersion:1,product:'ccraft-link',protocolVersion:1,instanceId:target.instanceId,catalogSha256:'d'.repeat(64),policy:{maxClients:64,clientIdleTtlMs:1800000,maxActiveJobs:1,maxAcceptedRequestsPerClient:128,requestHistoryMs:86400000,terminalRetentionMs:86400000,resourcePrepareMs:21600000,resourceIdleMs:300000,cancelGraceMs:3000,forceExitWaitMs:10000,maxLogBytes:8388608,maxLogChunkBytes:8192,maxLogPageBytes:65536,maxInputBytes:65536,maxPendingInputBytes:262144,operatorStop:'native-link-ui'},runtimes:[{id:target.runtimeId,version:target.runtimeVersion,os:'win32',arch:'x64',state:'ready',reason:null,resourceManifestSha256:target.resourceManifestSha256,operations:['cpp-build'],executionModel:'fixed-toolchain',interactive:false,limits:{compressedBytes:16777216,expandedBytes:33554432,maxFiles:1024,singleFileBytes:4194304,sourceFileBytes:1048576,sourceTotalBytes:8388608,manifestBytes:262144,maxPathBytes:240,maxDependencies:64,executionMs:600000},profiles:[{id:target.profileId,deviceId:target.deviceId,fqbn:'arduino:avr:uno',coreVersion:'1.8.6',identitySha256:target.profileIdentitySha256,state:'ready',reason:null}],dependencies:[]}]};}
function job(work:any,state='running'){
  return{id:'engine-job',requestId:work.requestId,instanceId:target.instanceId,operation:'cpp-build',runtimeId:target.runtimeId,runtimeVersion:target.runtimeVersion,resourceManifestSha256:target.resourceManifestSha256,submissionSha256:work.submissionSha256,inputSha256:work.inputSha256,state,phase:state==='succeeded'?'complete':'compiling',createdAt:'2026-12-07T00:00:00.000Z',startedAt:null,finishedAt:null,deviceId:target.deviceId,profileId:target.profileId,profileIdentitySha256:target.profileIdentitySha256,buildId:state==='succeeded'?'actual-executor-build':null,exitCode:state==='succeeded'?0:null,error:null,nextInputSequence:1,progress:null,artifacts:[]};
}

test('lost EngineHost submission reconciles the same UUID without another POST and carries the real buildId',async()=>{
  const work=await ticket(),calls:{path:string;method:string;body:any}[]=[];let lookup=0;
  const client=new CppEngineClient('http://fixture/hardware/v1',()=>target.instanceId,(async(url,init)=>{
    const path=new URL(String(url)).pathname,method=init?.method??'GET';calls.push({path,method,body:init?.body});
    if(path.endsWith('/clients'))return response({clientToken:'c'.repeat(64),instanceId:target.instanceId,idleTtlMs:1800000});
    assert.equal((init?.headers as any)['X-CCraft-Engine-Token'],'c'.repeat(64));
    if(path.endsWith('/jobs')&&method==='POST'){assert.equal((init?.headers as any)['X-CCraft-Request-Id'],work.requestId);assert.deepEqual(new Uint8Array(await(init!.body as Blob).arrayBuffer()),work.bytes);throw new TypeError('response lost');}
    if(path.includes('/requests/')){if(!lookup++)return response({error:{code:'ENGINE_REQUEST_NOT_FOUND'}},404);return response({requestId:work.requestId,submissionSha256:work.submissionSha256,job:job(work)});}
    return response({job:job(work,'succeeded'),log:{items:[{index:0,stream:'stdout',text:'real fixture tool output'}],firstLog:0,nextLog:1,truncated:false}});
  })as typeof fetch,async()=>{});
  const updates:any[]=[];const result=await client.run(work,value=>updates.push(value));assert.equal(result.buildId,'actual-executor-build');assert.equal(client.active,false);
  assert.equal(calls.filter(item=>item.method==='POST'&&item.path.endsWith('/jobs')).length,1);assert.equal(lookup,2);assert.ok(updates.some(item=>item.logs?.[0].text==='real fixture tool output'));
});

test('EngineHost holds cancellation through a lost response and waits for actual terminal state',async()=>{
  const work=await ticket();let client:CppEngineClient,cancels=0,polls=0;
  client=new CppEngineClient('http://fixture/hardware/v1',()=>target.instanceId,(async(url)=>{
    const path=new URL(String(url)).pathname;
    if(path.endsWith('/clients'))return response({clientToken:'c'.repeat(64),instanceId:target.instanceId,idleTtlMs:1800000});
    if(path.endsWith('/cancel')){cancels++;return response({job:job(work,'cancelling')});}
    if(path.endsWith('/jobs')){await client.cancel();throw Error('lost');}
    if(path.includes('/requests/'))return response({requestId:work.requestId,submissionSha256:work.submissionSha256,job:job(work)});
    polls++;assert.equal(client.active,true);return response({job:job(work,polls===1?'cancelling':'cancelled'),log:{items:[],firstLog:0,nextLog:0,truncated:false}});
  })as typeof fetch,async()=>{});
  assert.equal((await client.run(work,()=>{})).state,'cancelled');assert.equal(cancels,1);assert.equal(polls,2);assert.equal(client.active,false);
});

test('EngineHost instance change never retries a submission under new credentials',async()=>{
  const work=await ticket();let instance=target.instanceId,posts=0;
  const client=new CppEngineClient('http://fixture/hardware/v1',()=>instance,(async(url)=>{
    if(String(url).endsWith('/clients'))return response({clientToken:'c'.repeat(64),instanceId:target.instanceId,idleTtlMs:1800000});
    posts++;instance='new-instance';throw Error('service restarted');
  })as typeof fetch,async()=>{});
  await assert.rejects(client.run(work,()=>{}),EngineSubmissionUnknown);assert.equal(posts,1);
});

async function realLegacySource(file:string):Promise<HardwareSource>{
  const bytes=readFileSync(file),session=await MindplusDocumentSession.create(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'real.mp','page1');
  const manifest=session.inspect(),page=manifest.pages.find(page=>page.id==='page1')!,project=JSON.parse(new TextDecoder().decode(readDocumentZip(await session.projection()).files.get('project.json')));
  const capture:GraphCapture={source:{documentId:1,editVersion:0,pageId:'page1',pageEditRevision:page.editRevision,adapterId:'ccraft-mindplus-cpp-canonical',definitionSetSha256:'1'.repeat(64)},project,variableTypes:page.variableTypes!,packages:manifest.packages,sourcePackageIds:page.packageIds,profileId:project.device.deviceId==='arduinoUno'?'uno-avr':'firebeetle-esp32e-4mb'};
  const graph=await graphToProgram(capture);assert.equal(graph.ok,true,JSON.stringify(graph));if(!graph.ok)throw Error('unreachable');
  const result=await generateProgram(graph.ir,{emitters:boardEmitters(graph.ir.board.sourceId)});assert.equal(result.ok,true,JSON.stringify(result));
  return{deviceId:project.device.deviceId,moduleIds:[],code:result.files[0].content,documentId:1,editVersion:0,realtime:false,cppProgram:{capture,result,modules:[...graph.ir.packages]}};
}
const unoSource=()=>realLegacySource(new URL('../../../.runtime/mindplus-import-20261207/samples/community-uno-blink.mp',import.meta.url).pathname.replace(/^\/(\w:)/,'$1'));
async function legacyFixture(current:HardwareSource,open=false){
  let onBuild=()=>{},onClose=()=>{},loseBuild=false,cancelled=false,wrongHash=false,keepRunning=false,buildHold:Promise<void>|null=null;const calls:{path:string;body:any}[]=[];
  class Port extends EventTarget{readable:any;writable:any;opens=0;closes=0;async open(){this.opens++;this.readable=new ReadableStream({});this.writable=new WritableStream({});}async close(){this.closes++;onClose();}}
  const port=new Port(),session=new HardwareSession({requestPort:async()=>port});if(open){const id=(await session.choose())!;await session.open(id,defaultSerialOptions);}
  let hash='';const profile={id:current.cppProgram!.result.board.profileId,deviceId:current.deviceId as any,label:'Mock real profile',chip:current.deviceId==='arduinoUno'?'avr' as const:'esp32' as const,fqbn:'existing:profile',compileAvailable:true,uploadAvailable:true,realtimeAvailable:true};
  const localJob=(id:string,kind:'build'|'upload',state:string)=>({id,kind,state,stage:state==='succeeded'||state==='cancelled'?'complete':kind==='build'?'compiling':'uploading',deviceId:current.deviceId,profileId:profile.id,sourceHash:wrongHash?'0'.repeat(64):hash,createdAt:new Date().toISOString()});
  const request:typeof fetch=async(url,init)=>{const path=new URL(String(url)).pathname,body=init?.body?JSON.parse(String(init.body)):undefined;calls.push({path,body});
    if(path.includes('/engine/'))return response({error:{code:'NOT_FOUND',message:'Link .15 has no EngineHost'}},404);
    if(path.endsWith('/builds')){hash=await contentSha256(new TextEncoder().encode(body.code));onBuild();if(loseBuild)throw Error('lost POST response');if(buildHold)await buildHold;return response({job:localJob('retained-build','build','running')});}
    if(path.endsWith('/ports'))return response({items:[{portId:'COM5',displayName:'Explicit local port'}]});
    if(path.endsWith('/uploads')){assert.ok(!open||port.closes===1);return response({job:localJob('upload','upload','succeeded')});}
    if(path.endsWith('/cancel')){cancelled=true;return response({job:localJob('retained-build','build','cancelling')});}
    if(path.endsWith('/jobs/retained-build'))return response({job:localJob('retained-build','build',cancelled?'cancelled':keepRunning?'running':'succeeded'),logs:[],nextLog:0});throw Error('unexpected .15 endpoint '+path);};
  const hardware=new HardwareController(session,()=>current,'http://fixture/api/v1/hardware',()=>{},request,async()=>{});
  hardware.setLinkGuard({instanceId:'link-015',reason:'',ensureReady:async()=>{},subscribe:()=>()=>{}}as any);
  (hardware as any).localService={status:'online',baseUrl:'http://fixture',message:''};hardware.profiles=[profile];hardware.ports=[{portId:'COM5',displayName:'Explicit local port'}];hardware.configure(profile.id,'COM5');
  return{hardware,session,port,calls,profile,onBuild:(fn:()=>void)=>{onBuild=fn;},onClose:(fn:()=>void)=>{onClose=fn;},loseBuild:()=>{loseBuild=true;},wrongHash:()=>{wrongHash=true;},holdBuild:()=>{keepRunning=true;let release!:()=>void;buildHold=new Promise<void>(resolve=>{release=resolve;});return release;}};
}
async function legacyFinished(hardware:HardwareController){const deadline=Date.now()+3000;while(hardware.busy){assert.ok(Date.now()<deadline,'known .15 job terminates');await new Promise(resolve=>setTimeout(resolve,5));}}

test('real Uno and gas C3 code use only .15 builds and retained buildId, with compile-only and own terminal restore',async()=>{
  const samples=[await unoSource(),await realLegacySource('C:/Users/flora/Documents/WXWork/1688855910953915/Cache/File/2026-12/模拟气体传感器.mp')];
  for(const original of samples)for(const upload of[false,true]){const current=structuredClone(original),f=await legacyFixture(current,upload);await f.hardware.start(upload);await legacyFinished(f.hardware);
    assert.equal(f.hardware.error,'');assert.equal(f.calls.filter(call=>call.path.endsWith('/builds')).length,1);assert.equal(f.calls.some(call=>call.path.includes('/engine/')),false);
    assert.equal(f.calls.find(call=>call.path.endsWith('/builds'))!.body.code,current.code);const uploads=f.calls.filter(call=>call.path.endsWith('/uploads'));assert.equal(uploads.length,upload?1:0);if(upload){assert.deepEqual(uploads[0].body,{buildId:'retained-build',portId:'COM5'});assert.equal(f.port.opens,2);assert.equal(f.port.closes,1);await f.session.close();}}
});
test('C3 .15 refuses extra files, unmapped bundles and false source hashes without preparing, closing or submitting',async()=>{
  for(const kind of['file','dependency','hash']){const current=await unoSource();if(kind==='file')current.cppProgram!.result.files.push({path:'detail.h',language:'header',content:'x',sizeBytes:1,sha256:'1'.repeat(64)});if(kind==='dependency')current.cppProgram!.result.dependencies.push({id:'DFString',version:null,sourceSha256:null,resolution:'unresolved',requiredBy:['node']});if(kind==='hash')current.cppProgram!.result.files[0].sha256='f'.repeat(64);
    const f=await legacyFixture(current,true);if(kind==='hash'){await f.hardware.start(true);await legacyFinished(f.hardware);assert.match(f.hardware.error,/SHA256/);}else await assert.rejects(Promise.resolve().then(()=>f.hardware.start(true)),kind==='file'?/detail.h/:/DFString/);
    assert.equal(f.calls.some(call=>call.body!==undefined),false,kind+': '+JSON.stringify(f.calls));assert.equal(f.port.closes,0,kind);await f.session.close();}
});
test('C3 .15 retains full capture identity across build and terminal release, and rejects a mismatched successful sourceHash',async()=>{
  for(const when of['build','close','hash']){const current=await unoSource(),f=await legacyFixture(current,true);const change=()=>{current.cppProgram!.capture.sourcePackageIds.push('late-package');};if(when==='build')f.onBuild(change);if(when==='close')f.onClose(change);if(when==='hash')f.wrongHash();await f.hardware.start(true);await legacyFinished(f.hardware);
    assert.equal(f.calls.some(call=>call.path.endsWith('/uploads')),false);assert.match(f.hardware.error,/完整|捕获/);assert.equal(f.port.opens,when==='close'?2:1);assert.equal(f.hardware.job?.id,'retained-build');await f.session.close();}
  const current=await unoSource(),f=await legacyFixture(current),ticket=(await captureLegacyCpp(current,f.profile,'link-015'))!;assert.equal(Object.isFrozen(ticket),true);current.cppProgram!.capture.variableTypes.push({source:null,canonical:{targetIndex:0,variableId:'late-type',kind:'scalar',typeId:'number'}});assert.equal(await matchesLegacyCpp(ticket,current,f.profile,'link-015'),false);
});
test('C3 .15 does not retry an uncertain build submission',async()=>{
  const current=await unoSource(),f=await legacyFixture(current);f.loseBuild();await f.hardware.start(true);const deadline=Date.now()+3000;while(!f.hardware.error){assert.ok(Date.now()<deadline);await new Promise(resolve=>setTimeout(resolve,5));}assert.equal(f.hardware.busy,true);assert.match(f.hardware.error,/未知/);assert.equal(f.calls.filter(call=>call.path.endsWith('/builds')).length,1);assert.equal(f.calls.some(call=>call.path.endsWith('/uploads')),false);
});
test('C3 .15 detects same-code capture, dependency, module and binding changes during the actual async digest',async()=>{
  for(const kind of['capture','dependency','module','moduleIds','libraries','profile']){
    const current=await unoSource(),f=await legacyFixture(current),subtle=crypto.subtle,descriptor=Object.getOwnPropertyDescriptor(subtle,'digest'),original=subtle.digest.bind(subtle);let armed=false,changed=false;
    f.onBuild(()=>{armed=true;});
    Object.defineProperty(subtle,'digest',{configurable:true,value:async(algorithm:any,data:any)=>{const pending=original(algorithm,data);if(!armed||changed)return pending;changed=true;const result=await pending;
      if(kind==='capture')current.cppProgram!.capture.project.marker='digest-time-edit';
      if(kind==='dependency')current.cppProgram!.result.dependencies.push({id:'DFString',version:null,sourceSha256:null,resolution:'unresolved',requiredBy:['node']});
      if(kind==='module')current.cppProgram!.modules.push({sourceId:'new-module',version:null,sourceSha256:null,reviewedRegistryId:'1'.repeat(64)});
      if(kind==='moduleIds')current.moduleIds.push('atomizer');if(kind==='libraries')current.libraries=[{name:'Reviewed existing library',version:'1.0.0'}];if(kind==='profile')f.profile.fqbn='changed:profile';return result;}});
    try{await f.hardware.start(true);await legacyFinished(f.hardware);assert.equal(changed,true,kind);assert.equal(f.calls.some(call=>call.path.endsWith('/uploads')),false,kind);assert.match(f.hardware.error,/完整输入/,kind);}
    finally{if(descriptor)Object.defineProperty(subtle,'digest',descriptor);else delete(subtle as any).digest;}
  }
});
test('C3 .15 cancellation during job creation waits for the known job and confirmed terminal state',async()=>{
  const current=await unoSource(),f=await legacyFixture(current,true),release=f.holdBuild();let submitted!:()=>void;const pending=new Promise<void>(resolve=>{submitted=resolve;});f.onBuild(submitted);
  await f.hardware.start(true);await pending;await f.hardware.cancel();assert.equal(f.hardware.busy,true);assert.equal(f.calls.some(call=>call.path.endsWith('/cancel')),false);
  release();await legacyFinished(f.hardware);assert.equal(f.hardware.job?.state,'cancelled');assert.equal(f.calls.filter(call=>call.path.endsWith('/builds')).length,1);assert.equal(f.calls.filter(call=>call.path.endsWith('/cancel')).length,1);assert.equal(f.calls.some(call=>call.path.endsWith('/uploads')),false);assert.equal(f.port.closes,0);await f.session.close();
});

test('C++ preview ignores late page results and commits an immutable snapshot only for the current revision',async()=>{
  let key:string|null='page1:1',source:any={source:counterIR().source,project:{marker:1}},port:any;
  const committed:string[]=[],sent:any[]=[];let terminated=0;
  const controller=new CppPreviewController(()=>key,()=>source,code=>committed.push(code),()=>{},()=>port={onmessage:null,onerror:null,postMessage:(value:any)=>sent.push(value),terminate:()=>{terminated++;}});
  const wait=async(count:number)=>{const deadline=Date.now()+1000;while(sent.length<count){assert.ok(Date.now()<deadline);await new Promise(resolve=>setTimeout(resolve,10));}};
  controller.request();await wait(1);source.project.marker=2;key='page1:2';controller.request();await wait(2);
  const result=await generateProgram(counterIR());
  port.onmessage({data:{requestId:sent[0].requestId,result}});assert.equal(controller.state.phase,'pending');assert.equal(committed.length,0);
  port.onmessage({data:{requestId:sent[1].requestId,result,graph:{ok:true,ir:{packages:[]},locations:{},ignored:[]}}});
  assert.equal(controller.artifact().capture.project.marker,2);assert.equal(Object.isFrozen(controller.artifact().capture.project),true);assert.equal(committed.length,1);
  source.project.marker=3;assert.equal(controller.artifact().capture.project.marker,2);
  key=null;assert.equal(controller.request(),false);assert.equal(controller.state.phase,'idle');assert.equal(terminated,1);
});

test('actual C3 key retains reviewed source ownership across unsupported board changes without taking ordinary ESP32 or manual projects',()=>{
  const text=readFileSync(new URL('../src/openblock.ts',import.meta.url),'utf8'),ast=ts.createSourceFile('openblock.ts',text,ts.ScriptTarget.Latest,true);
  const node=ast.statements.find(node=>ts.isFunctionDeclaration(node)&&node.name?.text==='cppKey')!;
  const env:any={web:undefined,ready:true,loading:false,nativeNew:false,documentId:1,editVersion:1,completeDocument:{reviewedCppSource:true,activePageId:'page1',pageEditRevision:0,revision:0},modes:{editorMode:'upload',codeMode:'generated'},device:'arduinoEsp32',hardwareUi:{hardware:{profileId:'esp32-4mb-dio'}},cppDefinition:{definitionSetSha256:'a'.repeat(64)}};
  env.extensions={currentDevice:()=>env.device};const key=new Function('env',`with(env){${ts.transpileModule(node.getText(ast),{compilerOptions:{target:ts.ScriptTarget.ES2022}}).outputText};return cppKey;}`)(env);
  assert.equal(typeof key(),'string','reviewed Uno/Fire source keeps the worker owner and receives BOARD_UNSUPPORTED, never native fallback');
  env.completeDocument.reviewedCppSource=false;assert.equal(key(),null,'ordinary existing generic ESP32 stays native');
  env.device='arduinoUno';assert.equal(typeof key(),'string');env.modes.codeMode='manual';assert.equal(key(),null);env.modes.codeMode='generated';env.completeDocument=null;assert.equal(key(),null,'plain OB stays native');
});
