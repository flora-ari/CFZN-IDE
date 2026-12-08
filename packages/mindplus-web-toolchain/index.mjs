import locked from './data.mjs';
import {readCodeAsset} from './zip.mjs';
const encoder=new TextEncoder(),SHA=/^[a-f0-9]{64}$/,UUID=/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/;
const MAX_FILE=16777216,MAX_PROJECT=134217728;
const bytes=x=>encoder.encode(x),clone=x=>JSON.parse(JSON.stringify(x));
const freeze=x=>{if(x&&typeof x==='object'&&!ArrayBuffer.isView(x)){for(const v of Object.values(x))freeze(v);Object.freeze(x);}return x;};
freeze(locked);
const compare=(a,b)=>{const x=bytes(a),y=bytes(b);for(let i=0;i<Math.min(x.length,y.length);i++)if(x[i]!==y[i])return x[i]-y[i];return x.length-y.length;};
const canonical=x=>Array.isArray(x)?'['+x.map(canonical).join(',')+']':x&&typeof x==='object'?'{'+Object.keys(x).sort(compare).map(k=>JSON.stringify(k)+':'+canonical(x[k])).join(',')+'}':JSON.stringify(x);
export async function sha256(data){return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',typeof data==='string'?bytes(data):data)),x=>x.toString(16).padStart(2,'0')).join('');}
export class ToolchainError extends Error{constructor(code,message,detail=null){super(message);this.name='ToolchainError';this.code=code;this.detail=detail;}}
const fail=(code,message,detail)=>{throw new ToolchainError(code,message,detail);};
const observe=(fn,value)=>{try{Promise.resolve(fn?.(value)).catch(()=>{});}catch{}};
const resourceMap=new Map(locked.resources.map(r=>[r.mode+'/'+r.kind+'/'+r.resourceId,r]));
const archives=new Map(locked.supplyMap.objects.map(a=>[a.sha256,a]));
const suppliedTrees=new Map(locked.trees.map(t=>[t.mode+'/'+t.kind+'/'+t.resourceId,t]));
export function resourceIdentity(mode,kind,resourceId){const r=resourceMap.get(mode+'/'+kind+'/'+resourceId);if(!r)return null;return freeze({mode,kind,resourceId,rawCatalogSha256:r.rawCatalogSha256,rawRowIndex:r.rawRowIndex,configSha256:r.configSha256,mainSha256:r.mainSha256});}
export function treeDecisions(){return clone(locked.trees);}
export function hookLedger(){return clone(locked.hooks);}
function pathCheck(path){
  if(typeof path!=='string'||!path||bytes(path).length>1024||/[\\:\x00-\x1f\x7f]/.test(path)||path.startsWith('/')||path.split('/').some(x=>!x||x==='.'||x==='..'||/[. ]$/.test(x)||/^(CON|PRN|AUX|NUL|COM[1-9]|LPT[1-9])(?:\.|$)/i.test(x)))fail('PROJECT_PATH_INVALID','Project logical path is invalid',{path});
  return path;
}
const collisionKey=p=>p.normalize('NFC').toUpperCase();
function capture(snapshot){
  if(!snapshot||typeof snapshot!=='object')fail('SOURCE_INVALID','Source snapshot required');
  const copy={...clone({...snapshot,files:[],projectAssets:[]}),files:[],projectAssets:[]};
  let capturedBytes=0;
  for(const key of ['files','projectAssets']){
    if(!Array.isArray(snapshot[key]||[]))fail('SOURCE_INVALID','Source files/assets must be arrays');
    for(const f of snapshot[key]||[]){if(!(f.bytes instanceof Uint8Array))fail('SOURCE_INVALID','Each source requires owned bytes');capturedBytes+=f.bytes.length;if((key==='files'&&f.bytes.length>MAX_FILE)||capturedBytes>MAX_PROJECT)fail('PROJECT_TOO_LARGE','Source/asset byte budget exceeded before capture');copy[key].push({...clone({...f,bytes:undefined}),bytes:f.bytes.slice()});}
  }
  return copy;
}
function selected(identity,kind){
  if(!identity||identity.mode!=='upload'||identity.kind!==kind)fail('RESOURCE_IDENTITY_INVALID','Exact upload resource identity required');
  const r=resourceMap.get(identity.mode+'/'+kind+'/'+identity.resourceId);if(!r)fail('RESOURCE_NOT_SUPPLIED','This exact resource config/main has not been supplied',{resourceId:identity.resourceId});
  for(const k of ['rawCatalogSha256','rawRowIndex','configSha256','mainSha256'])if(identity[k]!==r[k])fail('RESOURCE_IDENTITY_INVALID','Selected resource provenance differs',{resourceId:r.resourceId,field:k});
  return r;
}
function archive(entry,kind,ref,host){
  if(!/^SHA-256:[a-f0-9]{64}$/.test(entry.checksum||''))fail('SUPPLY_INVALID','Missing exact archive checksum');
  const sha=entry.checksum.slice(8),known=archives.get(sha),name=entry.archiveFileName,size=Number(entry.size),url=`${locked.supplyMap.origin}/runtime-assets/mindplus/web/${sha}/${encodeURIComponent(name)}`;
  if(!known||known.sizeBytes!==size||!known.fileNames.includes(name)||entry.url!==url)fail('SUPPLY_INVALID','Archive does not match fixed supply map',{ref});
  return{kind,ref,...(host?{host}:{}),sha256:sha,sizeBytes:size,fileName:name,url};
}
function fqbn(raw,menus){
  const b=raw.boardConfig;if(!b||typeof b.board!=='string'||!b.version)fail('BOARD_CONFIG_MISSING','Exact board/core configuration is missing');
  let out=b.fqbn||b.board;
  if(b.showMenu){if(!Array.isArray(menus)||!menus.length)fail('BOARD_MENU_REQUIRED','Current exact menu selections are required');const seen=new Set();out=b.board+':'+menus.map(m=>{if(!m||typeof m.id!=='string'||typeof m.value!=='string'||!/^[A-Za-z0-9._+-]+$/.test(m.id)||!/^[A-Za-z0-9._+-]+$/.test(m.value)||seen.has(m.id))fail('BOARD_MENU_INVALID','Menu values must be distinct exact identifiers');seen.add(m.id);return m.id+'='+m.value;}).join(',');}
  if(typeof out!=='string'||!/^[A-Za-z0-9._+,:=\-]+$/.test(out)||out.split(':').slice(0,3).join(':')!==b.board)fail('BOARD_MENU_INVALID','Effective FQBN changes the source board');
  return out;
}
// Original upload module157 A / module57 d; intentionally not npm caret semver.
const versionCompare=(a,b)=>{const x=a.split('.').map(Number),y=b.split('.').map(Number);for(let i=0;i<Math.max(x.length,y.length);i++){const v=x[i]||0,w=y[i]||0;if(v<w)return-1;if(v>w)return 1;}return 0;};
function supportsDevice(extension,board){const config=board.raw,raw=extension.raw,version=config.version,base=board.resourceId.replace(/@.+$/,'');if(versionCompare(config.meta?.runtimeVersion||'0.0.1',raw.meta?.runtimeVersion||'0.0.1')===-1)return false;if(raw.supportArch)return raw.supportArch.includes('all')||raw.supportArch.includes(config.boardConfig.board.slice(0,config.boardConfig.board.lastIndexOf(':')));if(raw.supportDevices&&Object.keys(raw.supportDevices).length){const rule=raw.supportDevices[base];if(!rule)return false;if(rule===version||rule==='*')return true;if(rule.startsWith('^'))return versionCompare(version.slice(0,version.lastIndexOf('.')),rule.slice(1).slice(0,version.lastIndexOf('.')))>=0;if(rule.startsWith('~'))return versionCompare(version.slice(0,version.indexOf('.')),rule.slice(1).slice(0,version.indexOf('.')))>=0;return false;}return true;}
function makeConfig(paths){const index=locked.indexes.find(i=>i.source==='core');return `board_manager:\n  additional_urls:\n    - ${JSON.stringify(index.url)}\ndirectories:\n  data: ${JSON.stringify(paths.arduino)}\n  downloads: ${JSON.stringify(join(paths.arduino,'staging'))}\n  user: ${JSON.stringify(join(paths.arduino,'user'))}\nlibrary:\n  enable_unsafe_install: false\nmetrics:\n  enabled: false\n`;}
const join=(root,...parts)=>root.replace(/[\\/]$/,'')+'/'+parts.join('/');
function makeProfile(plan,dirs){return `profiles:\n  tmp_profile:\n    fqbn: ${plan.effectiveFqbn}\n    platforms:\n      - platform: ${plan.coreRef.replace('@',' (')})\n`+(dirs.length?'    libraries_folders:\n'+dirs.map(d=>'      - dir: '+JSON.stringify(d)).join('\n')+'\n':'');}

export class MindplusWebToolchain {
  constructor({bridge,fetch:fetcher=globalThis.fetch,assetApi='/api/v1/mindplus-assets',pollMs=100,clock={now:()=>Date.now(),setTimeout:(f,n)=>setTimeout(f,n),clearTimeout:id=>clearTimeout(id)},session=null}={}){
    if(!bridge)fail('BRIDGE_REQUIRED','The formal lightweight bridge client is required');
    if(typeof assetApi!=='string'||!assetApi.startsWith('/')||assetApi.startsWith('//')||/[?#]/.test(assetApi))fail('SUPPLY_API_INVALID','Use the same-origin fixed asset API path');
    this.bridge=bridge;this.fetcher=fetcher===globalThis.fetch?fetcher.bind(globalThis):fetcher;this.assetApi=assetApi.replace(/\/$/,'');this.pollMs=pollMs;this.clock=clock;this.session=session;
    this.plans=new WeakMap();this.prepared=new WeakMap();this.tickets=new WeakMap();this.busy=false;
  }
  async resolve(caller){
    let snapshot;try{snapshot=capture(caller);}catch(e){return{ok:false,code:e.code||'SOURCE_INVALID',message:e.message,missing:e.detail?[e.detail]:[]};}
    try{
      if(snapshot.mode!=='upload')fail('MODE_UNSUPPORTED','CLI orchestration requires the actual upload mode');
      if(typeof snapshot.documentId!=='string'||!snapshot.documentId||typeof snapshot.activePageId!=='string'||!snapshot.activePageId||!Number.isSafeInteger(snapshot.editVersion)||snapshot.editVersion<0)fail('SOURCE_INVALID','Document/page/edit version identity is required');
      const board=selected(snapshot.board,'device'),modules=(snapshot.modules||[]).map(x=>selected(x,'extension'));
      if(new Set(modules.map(x=>x.resourceId)).size!==modules.length)fail('RESOURCE_IDENTITY_INVALID','Duplicate selected module');
      for(const module of modules)if(!supportsDevice(module,board))fail('RESOURCE_DEVICE_UNSUPPORTED','Original module compatibility rejects this exact board',{resourceId:module.resourceId,board:board.resourceId});
      const resources=[board,...modules],trees=[],hooks=[];
      for(const r of resources){if(await sha256(r.configText)!==r.configSha256)fail('RESOURCE_IDENTITY_INVALID','Fixed config digest differs');
        const tree=suppliedTrees.get(r.mode+'/'+r.kind+'/'+r.resourceId);
        if(!tree)fail('RESOURCE_TREE_UNKNOWN','Complete resource tree is required',{resourceId:r.resourceId,configSha256:r.configSha256,mainSha256:r.mainSha256});
        if(tree.members.find(x=>x.path==='config.json')?.sha256!==r.configSha256||tree.members.find(x=>x.path==='main.js')?.sha256!==r.mainSha256)fail('RESOURCE_TREE_INVALID','Trusted tree does not bind this config/main');
        if(tree.libraryPaths.length)fail('RESOURCE_TREE_UNSUPPORTED','This reviewed tree requires a native resource-library materializer',{resourceId:r.resourceId});
        trees.push({...clone(tree),treeSha256:await sha256(canonical(tree))});
        const ledger=locked.hooks.find(x=>x.resourceId===r.resourceId&&x.mainSha256===r.mainSha256);
        if(r.kind==='device'&&!ledger)fail('HOOK_UNREVIEWED','Lifecycle hook source ledger missing',{resourceId:r.resourceId});
        if(ledger?.hooks.length)fail('HOOK_OUTSIDE_V1','Board lifecycle requires separately reviewed non-generic behavior',{resourceId:r.resourceId,hooks:ledger.hooks});
        hooks.push({resourceId:r.resourceId,mainSha256:r.mainSha256,state:'none-declared',ledger:ledger?.hooks||[]});
      }
      let total=0;const seen=new Set(),files=[];
      for(const f of snapshot.files){pathCheck(f.path);if(['libraries','__ccraft'].includes(f.path.split('/')[0].toLowerCase())||f.path.toLowerCase()==='sketch.yaml')fail('PROJECT_PATH_RESERVED','Project path collides with generated orchestration files',{path:f.path});const key=collisionKey(f.path);if([...seen].some(old=>old===key||old.startsWith(key+'/')||key.startsWith(old+'/')))fail('PROJECT_PATH_CONFLICT','Case/NFC ambiguous project path',{path:f.path});seen.add(key);total+=f.bytes.length;if(f.bytes.length>MAX_FILE||total>MAX_PROJECT)fail('PROJECT_TOO_LARGE','Project file byte limit exceeded');const sha=await sha256(f.bytes);if(!SHA.test(f.sha256||'')||f.sha256!==sha||f.sizeBytes!==undefined&&f.sizeBytes!==f.bytes.length)fail('SOURCE_BYTES_CHANGED','Project file digest or size differs',{path:f.path});files.push({path:f.path,sizeBytes:f.bytes.length,sha256:sha});}
      pathCheck(snapshot.entryPath);if(!files.some(f=>f.path===snapshot.entryPath)||!snapshot.entryPath.endsWith('.ino'))fail('PROJECT_ENTRY_INVALID','Select an actual unchanged .ino entry');
      const entryDir=snapshot.entryPath.includes('/')?snapshot.entryPath.slice(0,snapshot.entryPath.lastIndexOf('/')):'';
      if(entryDir&&seen.has(collisionKey(entryDir+'/sketch.yaml')))fail('PROJECT_PATH_RESERVED','Entry directory already has a sketch.yaml');
      const assets=[],assetFiles=[],assetNames=new Set();
      for(const a of snapshot.projectAssets){pathCheck(a.name);if(!a.name.toLowerCase().endsWith('.zip'))fail('PROJECT_ASSET_UNSUPPORTED','Only the original explicit ZIP code-asset rule is supported',{name:a.name});total+=a.bytes.length;if(a.bytes.length>MAX_PROJECT||total>MAX_PROJECT)fail('PROJECT_TOO_LARGE','Project/asset byte limit exceeded');const sha=await sha256(a.bytes);if(a.sha256!==sha||a.sizeBytes!==undefined&&a.sizeBytes!==a.bytes.length)fail('SOURCE_BYTES_CHANGED','Asset digest/size differs',{name:a.name});const extracted=await readCodeAsset(a.bytes);for(const f of extracted){pathCheck(f.path);const key=collisionKey(f.path);if(assetNames.has(key))fail('PROJECT_PATH_CONFLICT','Code assets contain duplicate case/NFC names',{path:f.path});assetNames.add(key);total+=f.bytes.length;if(total>MAX_PROJECT)fail('PROJECT_TOO_LARGE','Project asset expansion exceeds budget');assetFiles.push({...f,assetSha256:sha,sha256:await sha256(f.bytes)});}assets.push({name:a.name,sizeBytes:a.bytes.length,sha256:sha,recipe:'original-top-level-c-cpp-h-v1',files:assetFiles.filter(f=>f.assetSha256===sha).map(f=>({path:f.path,sizeBytes:f.bytes.length,sha256:f.sha256}))});}
      const boardConfig=board.raw.boardConfig,parts=boardConfig.board.split(':'),coreIndex=JSON.parse(locked.indexes.find(i=>i.source==='core').text),libraryIndex=JSON.parse(locked.indexes.find(i=>i.source==='library').text);
      const pkg=coreIndex.packages.find(p=>p.name===parts[0]),platforms=pkg?.platforms.filter(p=>p.architecture===parts[1]&&p.version===boardConfig.version)||[];if(platforms.length!==1)fail('CORE_UNRESOLVED','Exact core is absent or ambiguous');
      const coreRef=parts.slice(0,2).join(':')+'@'+boardConfig.version,refs=[archive(platforms[0],'core',coreRef)],libraryRequests=resources.flatMap(r=>(r.raw.libraryConfig||[]).map((ref,index)=>({resourceId:r.resourceId,configSha256:r.configSha256,index,ref}))),declared=libraryRequests.map(r=>r.ref),libraries=new Map(),releases=new Map(),visiting=new Set();
      for(const dep of platforms[0].toolsDependencies||[]){const matches=coreIndex.packages.find(p=>p.name===dep.packager)?.tools.filter(t=>t.name===dep.name&&t.version===dep.version)||[];if(matches.length!==1)fail('TOOL_UNRESOLVED','Exact tool is absent/ambiguous',dep);let best=null;for(const row of matches[0].systems){const score=row.host==='all'||/(amd64|x86_64)-.*(mingw32|cygwin)/.test(row.host)?1000:/i[3456]86-.*(mingw32|cygwin)/.test(row.host)?10:0;if(score&&(!best||score>best.score))best={row,score};}if(!best)fail('TOOL_HOST_UNRESOLVED','Fixed CLI Windows host has no matching tool',dep);refs.push(archive(best.row,'tool',dep.packager+':'+dep.name+'@'+dep.version,best.row.host));}
      const add=(ref)=>{if(visiting.has(ref))fail('LIBRARY_CYCLE','Library dependency cycle',{ref});const split=ref.lastIndexOf('@'),name=ref.slice(0,split),version=ref.slice(split+1);if(split<1||!version)fail('LIBRARY_UNRESOLVED','Exact library reference required',{ref});if(libraries.has(ref))return;const found=libraryIndex.libraries.filter(l=>l.name===name&&l.version===version);if(found.length!==1)fail('LIBRARY_UNRESOLVED','Exact library is absent or ambiguous',{ref});visiting.add(ref);for(const d of found[0].dependencies||[]){if(!/^=[A-Za-z0-9._+-]+$/.test(d.version))fail('LIBRARY_RANGE_UNSUPPORTED','Dependency is not exact',{ref,dependency:d});add(d.name+'@'+d.version.slice(1));}visiting.delete(ref);releases.set(ref,found[0]);libraries.set(ref,archive(found[0],'library',ref));};
      declared.forEach(add);refs.push(...libraries.values());
      const effective=new Map(),libraryTransitions=[];
      const apply=(ref,request,dependencyOf=null)=>{const entry=releases.get(ref),prior=effective.get(entry.name)||null;if(prior===ref){libraryTransitions.push({sequence:libraryTransitions.length,request,dependencyOf,name:entry.name,previous:prior,requested:ref,effective:ref,action:'same-version'});return;}for(const d of entry.dependencies||[])apply(d.name+'@'+d.version.slice(1),request,ref);effective.set(entry.name,ref);libraryTransitions.push({sequence:libraryTransitions.length,request,dependencyOf,name:entry.name,previous:prior,requested:ref,effective:ref,action:prior?'replace':'select'});};
      libraryRequests.forEach((request,sequence)=>apply(request.ref,sequence));
      for(const ref of effective.values())for(const dependency of releases.get(ref).dependencies||[]){const required=dependency.name+'@'+dependency.version.slice(1),actual=effective.get(dependency.name);if(required!==actual)fail('LIBRARY_DEPENDENCY_CONFLICT','Final ordered selection cannot satisfy an active exact dependency',{ref,dependency,required,actual});}
      const snapshotManifest={documentId:snapshot.documentId,activePageId:snapshot.activePageId,editVersion:snapshot.editVersion,mode:snapshot.mode,entryPath:snapshot.entryPath,board:clone(snapshot.board),modules:clone(snapshot.modules||[]),menus:clone(snapshot.menus||[]),files,assets,fastCompileRequested:snapshot.fastCompileRequested??false};
      const sourceSnapshotSha256=await sha256(canonical(snapshotManifest)),value={schemaVersion:1,sourceSnapshotSha256,source:snapshotManifest,resources:resources.map(r=>({identity:resourceIdentity(r.mode,r.kind,r.resourceId),raw:clone(r.raw),config:JSON.parse(r.configText)})),resourceTrees:trees,hooks,cliSha256:locked.cliSha256,hostPolicy:'fixed-cli-71ae-windows-amd64-v1',supplyMapSha256:'d33424ba86dacc9d04a70c91e371304d662f274579515d9bacdfcfbd4ee7e5a9',indexes:locked.indexes.map(({text,...i})=>i),coreRef,boardName:boardConfig.board,originalFqbn:boardConfig.fqbn||'',effectiveFqbn:fqbn(board.raw,snapshot.menus),declaredLibraries:declared,libraryRequests,libraryTransitions,libraryDependencies:[...releases].map(([ref,entry])=>({ref,dependencies:clone(entry.dependencies||[])})),resolvedLibraries:[...libraries.keys()],effectiveLibraries:[...effective.values()],archives:refs,fastCompile:false,fastCompileReason:'Unverified fast-compile execution; original preference retained in source manifest'};
      const plan=freeze({...value,planSha256:await sha256(canonical(value))});this.plans.set(plan,{snapshot,assetFiles});return{ok:true,plan};
    }catch(e){return{ok:false,code:e.code||'PLAN_INVALID',message:e.message,missing:e.detail?[e.detail]:[]};}
  }
  _context(plan,control,port=null){if(!this.plans.has(plan))fail('PLAN_INVALID','Use a plan resolved by this toolchain instance');if(!control||typeof control.isCurrent!=='function'||!control.signal)fail('CONTROL_REQUIRED','Source guard and AbortSignal are required');return{plan,control,port,instanceId:this.bridge.capabilities?.instanceId||null,clientId:this.bridge.clientId,active:null};}
  _guard(ctx,allowAborted=false){if(!allowAborted&&ctx.control.signal.aborted)fail('CANCELLED','Orchestration was cancelled');if(ctx.control.isCurrent(ctx.plan.sourceSnapshotSha256)!==true)fail('SOURCE_CHANGED','Source/selection changed during orchestration');if(ctx.instanceId&&(this.bridge.capabilities?.instanceId!==ctx.instanceId||this.bridge.clientId!==ctx.clientId))fail('INSTANCE_CHANGED','Link instance/client changed');if(ctx.port&&(!ctx.control.isPortCurrent||ctx.control.isPortCurrent(ctx.port)!==true))fail('PORT_CHANGED','Selected port changed');if(this.bridge.getOperations?.().some(op=>op.state==='unknown'&&!op.confirmed))fail('OPERATION_UNKNOWN','Reconcile unresolved bridge operations before dependent work');}
  async _step(promise,ctx){const result=await promise;this._guard(ctx);return result;}
  async _workflow(ctx,fn){if(this.busy)fail('TOOLCHAIN_BUSY','One orchestration may run at a time');this.busy=true;const stop=()=>{if(ctx.active&&!ctx.active.confirmed)void ctx.active.cancel().catch(()=>{});};ctx.control.signal.addEventListener('abort',stop);try{this._guard(ctx);return await fn();}catch(e){if(ctx.active&&!ctx.active.confirmed)try{await ctx.active.cancel();}catch{}throw e;}finally{ctx.control.signal.removeEventListener('abort',stop);this.busy=false;}}
  async _operation(method,params,ctx){this._guard(ctx);const op=await(method==='spawn'?this.bridge.spawn(params):this.bridge.command(method,params));ctx.active=op;observe(ctx.control.onOperation,op);this._guard(ctx);await this._step(op.wait({pollMs:this.pollMs,timeoutMs:21600000}),ctx);ctx.active=null;return op;}
  async _write(path,data,ctx){for(let offset=0;offset<data.length||offset===0;offset+=512000)await this._operation('writeFile',{fileName:path,content:Array.from(data.subarray(offset,offset+512000)),flag:offset?'a+':'w'},ctx);}
  async _mkdir(path,ctx){return this._operation('mkdir',{path,options:{recursive:true}},ctx);}
  async _warm(archive,ctx){this._guard(ctx);const base=this.assetApi+'/objects/'+archive.sha256;let response=await this._step(this.fetcher(base+'/prepare',{method:'POST',headers:{'Content-Type':'application/json'},body:'{}',signal:ctx.control.signal}),ctx),status=await this._step(response.json(),ctx);if(!response.ok)fail(status?.error?.code||'ASSET_PREPARE_FAILED',status?.error?.message||'Resource prepare failed');let prior=0;const start=this.clock.now();for(;;){if(status.sha256!==archive.sha256||status.sizeBytes!==archive.sizeBytes||!Number.isSafeInteger(status.receivedBytes)||status.receivedBytes<prior||status.receivedBytes>archive.sizeBytes||!['missing','queued','downloading','ready','failed'].includes(status.state))fail('ASSET_STATUS_INVALID','Invalid fixed resource status');prior=status.receivedBytes;observe(ctx.control.onProgress,{stage:'server-warm',sha256:archive.sha256,receivedBytes:prior,sizeBytes:archive.sizeBytes});this._guard(ctx);if(status.state==='ready'){if(prior!==archive.sizeBytes)fail('ASSET_STATUS_INVALID','Ready resource has incomplete size');return;}if(status.state==='failed')fail(status.error?.code||'ASSET_PREPARE_FAILED',status.error?.message||'Resource download failed');if(this.clock.now()-start>21600000)fail('ASSET_WAIT_TIMEOUT','Resource prepare remains incomplete');await this._step(new Promise((resolve,reject)=>{const timer=this.clock.setTimeout(()=>{cleanup();resolve();},this.pollMs),abort=()=>{this.clock.clearTimeout(timer);cleanup();reject(new ToolchainError('CANCELLED','Resource wait cancelled; shared cache task is retained'));},cleanup=()=>ctx.control.signal.removeEventListener('abort',abort);ctx.control.signal.addEventListener('abort',abort,{once:true});}),ctx);response=await this._step(this.fetcher(base+'/status',{cache:'no-store',signal:ctx.control.signal}),ctx);status=await this._step(response.json(),ctx);if(!response.ok)fail('ASSET_STATUS_FAILED','Resource status read failed');}}
  async _checkConfig(ctx,sha){const actual=await this._step(this.bridge.readBytes(this.bridge.bridgeInfo.paths.config),ctx);if(await this._step(sha256(actual),ctx)!==sha)fail('PREPARED_CONFIG_CHANGED','Fixed CLI configuration changed');}
  async prepare(plan,control){const ctx=this._context(plan,control);return this._workflow(ctx,async()=>{
    if(!this.bridge.bridgeInfo){await this._step(this.bridge.connect(),ctx);ctx.instanceId=this.bridge.capabilities.instanceId;ctx.clientId=this.bridge.clientId;}
    const p=this.bridge.bridgeInfo.paths;
    const unique=[...new Map(plan.archives.map(a=>[a.sha256,a])).values()];for(const a of unique)await this._warm(a,ctx);
    const config=makeConfig(p),configSha256=await this._step(sha256(config),ctx);let same=false;
    if(await this._step(this.bridge.command('exists',{path:p.config}),ctx)){same=await this._step(sha256(await this._step(this.bridge.readBytes(p.config),ctx)),ctx)===configSha256;}
    if(!same)await this._write(p.config,bytes(config),ctx);
    for(const index of plan.indexes){const target=join(p.arduino,index.fileName);await this._operation('downloadFile',{url:index.url,targetPath:target},ctx);const read=await this._step(this.bridge.readBytes(target),ctx);if(read.length!==index.sizeBytes||await this._step(sha256(read),ctx)!==index.sha256)fail('INDEX_IDENTITY_MISMATCH','Downloaded fixed index differs',{fileName:index.fileName});}
    const coreInstall=await this._operation('spawn',{cmd:p.cli,args:['--log','--config-file',p.config,'core','install',plan.coreRef]},ctx),libraryInstalls=[];
    for(const request of plan.libraryRequests)libraryInstalls.push(await this._operation('spawn',{cmd:p.cli,args:['--config-file',p.config,'lib','install',request.ref]},ctx));
    const prepared=Object.freeze({planSha256:plan.planSha256,instanceId:ctx.instanceId,clientId:ctx.clientId,configSha256,coreInstall,libraryInstalls:Object.freeze(libraryInstalls)});this.prepared.set(prepared,{plan});return prepared;
  });}
  async _libraryParent(path,parent,ctx){const rows=await this._step(this.bridge.command('readdir',{path,options:{withFileTypes:true}}),ctx);if(!Array.isArray(rows))fail('LIBRARY_LAYOUT_UNSUPPORTED','Library root listing is invalid');const root=rows.some(r=>r.name==='library.properties'||!r.isDirectory&&/\.(h|hpp)$/.test(r.name));if(root)return parent;for(const row of rows.filter(r=>r.isDirectory)){if(typeof row.name!=='string'||/[\\/]/.test(row.name))fail('LIBRARY_LAYOUT_UNSUPPORTED','Invalid library directory');const child=await this._step(this.bridge.command('readdir',{path:join(path,row.name),options:{withFileTypes:true}}),ctx);if(child.some(r=>r.name==='library.properties'||!r.isDirectory&&/\.(h|hpp)$/.test(r.name)))return path;}fail('LIBRARY_LAYOUT_UNSUPPORTED','Archive does not expose an original library parent',{path});}
  async compile(plan,prepared,caller,control){let captured;try{captured=capture(caller);}catch(e){throw e;}const ctx=this._context(plan,control);return this._workflow(ctx,async()=>{
    if(this.prepared.get(prepared)?.plan!==plan||prepared.instanceId!==ctx.instanceId||prepared.clientId!==ctx.clientId)fail('PREPARE_REQUIRED','Prepare this exact plan in the current client/instance first');
    const current=await this._step(this.resolve(captured),ctx);if(!current.ok||current.plan.planSha256!==plan.planSha256)fail('SOURCE_CHANGED','Compile input differs from resolved immutable snapshot');
    await this._checkConfig(ctx,prepared.configSha256);
    const owned=this.plans.get(plan),p=this.bridge.bridgeInfo.paths,workspaceId=crypto.randomUUID();if(!UUID.test(workspaceId))fail('WORKSPACE_INVALID','Canonical UUID unavailable');const work=this.bridge.workspacePath(workspaceId),generated=join(work,'__ccraft'),out=join(generated,'build_'+plan.sourceSnapshotSha256.slice(0,16));
    await this._mkdir(work,ctx);await this._mkdir(generated,ctx);
    for(const file of owned.snapshot.files){const target=join(work,file.path),parent=target.slice(0,target.lastIndexOf('/'));await this._mkdir(parent,ctx);await this._write(target,file.bytes,ctx);}
    const dirs=[];for(const lib of plan.archives.filter(a=>a.kind==='library'&&plan.effectiveLibraries.includes(a.ref))){const archivePath=join(generated,'archives',lib.sha256+'.zip'),folder=join(work,'libraries',lib.sha256);await this._operation('downloadFile',{url:lib.url,targetPath:archivePath},ctx);await this._operation('unzip',{zipFile:archivePath,unzipPath:folder},ctx);dirs.push(await this._libraryParent(folder,join(work,'libraries'),ctx));}
    if(owned.assetFiles.length){const parent=join(generated,'asset-libraries'),lib=join(parent,'TEMP_ASSETS'),src=join(lib,'src');await this._mkdir(src,ctx);await this._write(join(lib,'library.properties'),bytes('name=TEMP_ASSETS\nversion=1.0.0\nauthor=DFRobot\nmaintainer=Mindplus <mindplus@dfrobot.com>\ndepends=\narchitectures=*'),ctx);for(const f of owned.assetFiles)await this._write(join(src,f.path),f.bytes,ctx);dirs.push(parent);}
    const libraryFolders=[...new Set(dirs)],profile=makeProfile(plan,libraryFolders);await this._write(join(work,'sketch.yaml'),bytes(profile),ctx);
    const ino=join(work,plan.source.entryPath),inoDir=ino.slice(0,ino.lastIndexOf('/'));if(inoDir!==work){await this._write(join(inoDir,'sketch.yaml'),bytes(profile),ctx);}
    await this._checkConfig(ctx,prepared.configSha256);
    const args=['--config-file',p.config,'-v','compile','--profile','tmp_profile','-b',plan.boardName,'--build-path',out,'--fqbn',plan.effectiveFqbn,ino],op=await this._operation('spawn',{cmd:p.cli,args,options:{cwd:work}},ctx);
    const ticket=Object.freeze({planSha256:plan.planSha256,sourceSnapshotSha256:plan.sourceSnapshotSha256,instanceId:ctx.instanceId,clientId:ctx.clientId,workspaceId,inputDir:out,boardName:plan.boardName,fqbn:plan.effectiveFqbn,compileOperation:op,libraryFolders:Object.freeze(libraryFolders),argv:Object.freeze(args),profile});this.tickets.set(ticket,{plan,prepared});return ticket;
  });}
  async upload(ticket,port,control){const binding=this.tickets.get(ticket);if(!binding)fail('COMPILE_REQUIRED','Use an exact successful local compile ticket');if(!port||!Number.isSafeInteger(port.selectionVersion)||port.selectionVersion<0)fail('PORT_SELECTION_INVALID','A current explicit port selection version is required');const ctx=this._context(binding.plan,control,freeze(clone(port)));return this._workflow(ctx,async()=>{
    if(ticket.instanceId!==ctx.instanceId||ticket.clientId!==ctx.clientId||!ticket.compileOperation.confirmed||ticket.compileOperation.state!=='succeeded'||typeof port?.portId!=='string'||!/^COM[1-9][0-9]{0,4}$/.test(port.portId)||port.instanceId!==ctx.instanceId)fail('COMPILE_REQUIRED','Ticket/port is not current');
    await this._checkConfig(ctx,binding.prepared.configSha256);let released=null,op=null,confirmed=false;
    try{
      if(this.session)released=await this._step(this.session.releaseForUpload(ctx.port),ctx);
      const p=this.bridge.bridgeInfo.paths,args=['--config-file',p.config,'-v','upload','-b',ticket.boardName,'-p',ctx.port.portId,'--input-dir',ticket.inputDir,'--fqbn',ticket.fqbn];
      try{op=await this._operation('spawn',{cmd:p.cli,args},ctx);confirmed=op.confirmed;}catch(e){op=ctx.active;confirmed=op?.confirmed===true;if(!op&&e.code&&!['OPERATION_UNKNOWN','RESPONSE_TIMEOUT','CONNECTION_LOST','NOT_CONNECTED','INSTANCE_CHANGED'].includes(e.code))confirmed=true;throw e;}
    }finally{if(released&&confirmed&&this.session){this._guard(ctx,true);await this.session.restoreAfterUpload(released,ctx.port);this._guard(ctx,true);}}
  });}
}
