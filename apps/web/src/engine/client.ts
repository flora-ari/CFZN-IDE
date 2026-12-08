import type{CppWorkTicket,EngineTarget}from'./cpp-work.ts';
export class EngineSubmissionUnknown extends Error{}
class EngineHttpError extends Error{status:number;constructor(status:number,message:string){super(message);this.status=status;}}
export interface EngineJob {
  id:string;requestId:string;instanceId:string;operation:string;runtimeId:string;runtimeVersion:string;resourceManifestSha256:string;
  submissionSha256:string;inputSha256:string|null;state:'accepted'|'running'|'cancelling'|'succeeded'|'failed'|'cancelled';phase:string;
  createdAt:string;startedAt:string|null;finishedAt:string|null;deviceId:string|null;profileId:string|null;profileIdentitySha256:string|null;
  buildId:string|null;exitCode:number|null;error:{code:string;message:string}|null;nextInputSequence:number;progress:unknown;artifacts:unknown[];
}
export interface EngineUpdate{job?:EngineJob;logs?:{index:number;stream:'stdout'|'stderr'|'system';text:string}[];message?:string}
const object=(value:any)=>value!==null&&typeof value==='object'&&!Array.isArray(value);
const sha=(value:any)=>typeof value==='string'&&/^[a-f0-9]{64}$/.test(value);
const closed=(value:any,keys:string[])=>object(value)&&keys.every(key=>Object.hasOwn(value,key))&&Object.keys(value).every(key=>keys.includes(key));
const ended=(job:EngineJob)=>['succeeded','failed','cancelled'].includes(job.state);
const reason=(value:any)=>value===null||closed(value,['code','message'])&&typeof value.code==='string'&&typeof value.message==='string';
const resourceState=(value:any)=>['ready','missing','preparing','unavailable','failed'].includes(value);
const integer=(value:any)=>Number.isSafeInteger(value)&&value>=0;
const policy={maxClients:64,clientIdleTtlMs:1800000,maxActiveJobs:1,maxAcceptedRequestsPerClient:128,requestHistoryMs:86400000,terminalRetentionMs:86400000,resourcePrepareMs:21600000,resourceIdleMs:300000,cancelGraceMs:3000,forceExitWaitMs:10000,maxLogBytes:8388608,maxLogChunkBytes:8192,maxLogPageBytes:65536,maxInputBytes:65536,maxPendingInputBytes:262144,operatorStop:'native-link-ui'};
const limitsKeys=['compressedBytes','expandedBytes','maxFiles','singleFileBytes','sourceFileBytes','sourceTotalBytes','manifestBytes','maxPathBytes','maxDependencies','executionMs'];
const runtimeKeys=['id','version','os','arch','state','reason','resourceManifestSha256','operations','executionModel','interactive','limits','profiles','dependencies'];
const jobKeys=['id','requestId','instanceId','operation','runtimeId','runtimeVersion','resourceManifestSha256','submissionSha256','inputSha256','state','phase','createdAt','startedAt','finishedAt','deviceId','profileId','profileIdentitySha256','buildId','exitCode','error','nextInputSequence','progress','artifacts'];

/** EngineHost client: no process/serial work, no retry POST; credentials stay in memory. */
export class CppEngineClient{
  private base:string;private request:typeof fetch;private instance:()=>string|undefined;private pause:()=>Promise<void>;
  private token='';private tokenInstance='';private usedAt=0;private job?:EngineJob;private ticket?:CppWorkTicket;private cancelling=false;
  active=false;
  constructor(base:string,instance:()=>string|undefined,request:typeof fetch=fetch,pause=()=>new Promise<void>(resolve=>setTimeout(resolve,500))){this.base=base.replace(/\/$/,'')+'/engine/v1';this.instance=instance;this.request=request.bind(globalThis);this.pause=pause;}
  private requireInstance(expected:string){if(this.instance()!==expected){this.token='';this.tokenInstance='';throw new EngineSubmissionUnknown('CCraft Link 实例已变化；原引擎作业不能自动重提，请在 Link 窗口确认停止。');}}
  private async json(path:string,init:RequestInit={},auth=false):Promise<any>{
    const response=await this.request(this.base+path,{...init,headers:{...(init.body?{'Content-Type':'application/json'}:{}),...(auth?{'X-CCraft-Engine-Token':this.token}:{}),...init.headers},cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(15000)});
    let data:any;try{data=await response.json();}catch{throw new Error('EngineHost 返回了无效 JSON。');}
    if(!response.ok)throw new EngineHttpError(response.status,`${data?.error?.code??response.status}: ${data?.error?.message??'EngineHost 请求失败'}`);
    if(auth)this.usedAt=Date.now();return data;
  }
  async target(profileId:string,deviceId:string):Promise<EngineTarget>{
    const instance=this.instance();if(!instance)throw new Error('CCraft Link 身份尚未确认。');
    let caps:any;try{caps=await this.json('/capabilities');}catch(error){if(error instanceof EngineHttpError&&error.status===404)throw new Error('当前 CCraft Link 不支持多文件 C++ 引擎，请更新本机服务。');throw error;}
    this.requireInstance(instance);
    if(!closed(caps,['schemaVersion','product','protocolVersion','instanceId','catalogSha256','runtimes','policy'])||caps.schemaVersion!==1||caps.product!=='ccraft-link'||caps.protocolVersion!==1||caps.instanceId!==instance||!sha(caps.catalogSha256)||!Array.isArray(caps.runtimes)||!closed(caps.policy,Object.keys(policy))||Object.entries(policy).some(([key,value])=>caps.policy[key]!==value))throw new Error('EngineHost 能力 schema 或实例身份无效。');
    for(const runtime of caps.runtimes)if(!closed(runtime,runtimeKeys)||typeof runtime.id!=='string'||typeof runtime.version!=='string'||runtime.os!=='win32'||runtime.arch!=='x64'||!resourceState(runtime.state)||!reason(runtime.reason)||!sha(runtime.resourceManifestSha256)||!['fixed-toolchain','trusted-local-user-code'].includes(runtime.executionModel)||typeof runtime.interactive!=='boolean'||!closed(runtime.limits,limitsKeys)||!Object.values(runtime.limits).every(value=>Number.isSafeInteger(value)&&Number(value)>0)||!Array.isArray(runtime.profiles)||!runtime.profiles.every((item:any)=>closed(item,['id','deviceId','fqbn','coreVersion','identitySha256','state','reason'])&&['id','deviceId','fqbn'].every(key=>typeof item[key]==='string')&&(item.coreVersion===null||typeof item.coreVersion==='string')&&(item.identitySha256===null||sha(item.identitySha256))&&resourceState(item.state)&&reason(item.reason))||!Array.isArray(runtime.dependencies)||!runtime.dependencies.every((item:any)=>closed(item,['id','version','sha256','kind','runtimeId'])&&['id','version','runtimeId'].every(key=>typeof item[key]==='string')&&sha(item.sha256)&&['library','runtime-module'].includes(item.kind))||!Array.isArray(runtime.operations)||!runtime.operations.every((item:any)=>['cpp-build','python-run'].includes(item)))throw new Error('EngineHost runtime schema 无效。');
    const runtime=caps.runtimes.find((item:any)=>item.id==='ccraft-arduino-cli-win-x64-v1');
    if(!runtime||runtime.version!=='1.0.0'||runtime.os!=='win32'||runtime.arch!=='x64'||!runtime.operations.includes('cpp-build')||runtime.state!=='ready')throw new Error(runtime?.reason?.message||'当前 C++ 引擎资源尚未就绪。');
    const profile=runtime.profiles.find((item:any)=>item.id===profileId&&item.deviceId===deviceId);
    if(!profile||!closed(profile,['id','deviceId','fqbn','coreVersion','identitySha256','state','reason'])||profile.state!=='ready'||!sha(profile.identitySha256))throw new Error(profile?.reason?.message||'当前 C++ Profile 尚未就绪。');
    if(this.tokenInstance!==instance||Date.now()-this.usedAt>=25*60*1000){this.token='';this.tokenInstance=instance;}
    return{instanceId:instance,runtimeId:runtime.id,runtimeVersion:runtime.version,resourceManifestSha256:runtime.resourceManifestSha256,profileId,profileIdentitySha256:profile.identitySha256,deviceId};
  }
  private async authorize(instance:string){
    this.requireInstance(instance);if(this.token&&this.tokenInstance===instance)return;
    const data=await this.json('/clients',{method:'POST',body:'{}'});this.requireInstance(instance);
    if(!closed(data,['clientToken','instanceId','idleTtlMs'])||!sha(data.clientToken)||data.instanceId!==instance||data.idleTtlMs!==1800000)throw new Error('EngineHost 客户端凭据 schema 无效。');
    this.token=data.clientToken;this.tokenInstance=instance;this.usedAt=Date.now();
  }
  private checkedJob(value:any,ticket:CppWorkTicket):EngineJob{
    if(!closed(value,jobKeys)||typeof value.id!=='string'||!value.id||value.requestId!==ticket.requestId||value.instanceId!==ticket.target.instanceId||value.operation!=='cpp-build'||value.runtimeId!==ticket.target.runtimeId||value.runtimeVersion!==ticket.target.runtimeVersion||value.resourceManifestSha256!==ticket.target.resourceManifestSha256||value.submissionSha256!==ticket.submissionSha256||value.inputSha256!==ticket.inputSha256||value.deviceId!==ticket.target.deviceId||value.profileId!==ticket.target.profileId||value.profileIdentitySha256!==ticket.target.profileIdentitySha256||!['accepted','running','cancelling','succeeded','failed','cancelled'].includes(value.state)||!['validating','preparing','compiling','running','complete','stopping'].includes(value.phase)||!Array.isArray(value.artifacts)||!value.artifacts.every((item:any)=>closed(item,['name','sizeBytes','sha256'])&&typeof item.name==='string'&&integer(item.sizeBytes)&&sha(item.sha256))||!integer(value.nextInputSequence)||typeof value.createdAt!=='string'||[value.startedAt,value.finishedAt].some(item=>item!==null&&typeof item!=='string')||value.exitCode!==null&&!Number.isSafeInteger(value.exitCode)||!reason(value.error)||value.progress!==null&&(!closed(value.progress,['downloadedBytes','totalBytes'])||!integer(value.progress.downloadedBytes)||value.progress.totalBytes!==null&&!integer(value.progress.totalBytes))||value.state==='succeeded'&&(typeof value.buildId!=='string'||!value.buildId)||value.state!=='succeeded'&&value.buildId!==null)throw new Error('EngineHost 作业或完整输入身份不符。');
    return value;
  }
  async run(ticket:CppWorkTicket,update:(value:EngineUpdate)=>void):Promise<EngineJob>{
    if(this.active)throw new Error('引擎作业尚未结束。');
    await this.authorize(ticket.target.instanceId);this.ticket=ticket;this.job=undefined;this.cancelling=false;this.active=true;
    try{
      try{const data=await this.json('/jobs',{method:'POST',headers:{'Content-Type':'application/zip','X-CCraft-Request-Id':ticket.requestId},body:new Blob([ticket.bytes as Uint8Array<ArrayBuffer>])},true);this.requireInstance(ticket.target.instanceId);this.job=this.checkedJob(data.job,ticket);}
      catch(error){if(error instanceof EngineSubmissionUnknown)throw error;if(error instanceof EngineHttpError&&error.status<500)throw error;
        // The only retry action is read-only reconciliation of the original UUID and bytes.
        while(!this.job){this.requireInstance(ticket.target.instanceId);try{const data=await this.json('/requests/'+encodeURIComponent(ticket.requestId),{},true);if(data.requestId!==ticket.requestId||data.submissionSha256!==ticket.submissionSha256)throw new Error('引擎提交对账身份不符。');this.job=this.checkedJob(data.job,ticket);}catch(error){if(error instanceof EngineHttpError&&[401,403].includes(error.status))throw new EngineSubmissionUnknown('原引擎凭据已失效，请在 Link 窗口确认停止任务。');update({message:'提交结果尚未确认，正在按原请求查询本机任务。'});await this.pause();}}
      }
      let after=0;update({job:this.job});
      while(!ended(this.job!)){
        this.requireInstance(ticket.target.instanceId);
        try{
          if(this.cancelling&&this.job!.state!=='cancelling')await this.cancel();
          const data=await this.json('/jobs/'+encodeURIComponent(this.job!.id)+'?afterLog='+after,{},true),job=this.checkedJob(data.job,ticket),log=data.log;
          if(!closed(log,['items','firstLog','nextLog','truncated'])||!Array.isArray(log.items)||!integer(log.firstLog)||!integer(log.nextLog)||log.nextLog<after||log.truncated!==(after<log.firstLog)||!log.items.every((item:any,index:number)=>closed(item,['index','stream','text'])&&integer(item.index)&&item.index>=Math.max(after,log.firstLog)&&item.index<log.nextLog&&(!index||item.index>log.items[index-1].index)&&['stdout','stderr','system'].includes(item.stream)&&typeof item.text==='string'))throw new Error('EngineHost 日志 schema 无效。');
          this.job=job;after=log.nextLog;update({job,logs:log.items,message:''});
        }catch(error){if(error instanceof EngineSubmissionUnknown)throw error;if(error instanceof EngineHttpError&&[401,403].includes(error.status))throw new EngineSubmissionUnknown('原引擎凭据已失效，请在 Link 窗口确认停止任务。');update({message:'作业状态暂不可达，仍等待工具退出：'+String(error)});}
        if(!ended(this.job!))await this.pause();
      }
      return this.job!;
    }finally{this.active=false;}
  }
  async cancel(){
    this.cancelling=true;if(!this.ticket||!this.job||ended(this.job))return;
    this.requireInstance(this.ticket.target.instanceId);const data=await this.json('/jobs/'+encodeURIComponent(this.job.id)+'/cancel',{method:'POST',body:'{}'},true);this.job=this.checkedJob(data.job,this.ticket);
  }
}
