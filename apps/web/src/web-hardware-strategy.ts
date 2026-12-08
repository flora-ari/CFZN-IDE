import {MindplusLinkClient,type BridgeOperation} from '../../../packages/mindplus-link-client/index.mjs';
import type {MindplusWebToolchain,SourceSnapshot,SelectedPortSnapshot,SessionAdapter,ToolchainPlan} from '../../../packages/mindplus-web-toolchain/index.mjs';
import type {HardwareLog,HardwareSnapshot} from './hardware-types.ts';
export type WebHardwareView={resourceId:string;phase:'preparing'|'build'|'releasing'|'upload'|'restoring'|'complete';state:'idle'|'running'|'cancelling'|'succeeded'|'failed'|'cancelled'|'unknown';requestKey?:string;operationState?:string;coreRef?:string;fqbn?:string};
export interface WebHardwareDependencies {client:MindplusLinkClient;tool:Pick<MindplusWebToolchain,'resolve'|'prepare'|'compile'|'upload'>}
/** Exact structural comparison includes actual byte values, not just code or
 * caller-supplied digests. It never serializes large byte buffers to JSON. */
export function sameWebInput(a:unknown,b:unknown):boolean{
  if(a===b)return true;
  if(a instanceof Uint8Array||b instanceof Uint8Array){if(!(a instanceof Uint8Array)||!(b instanceof Uint8Array)||a.length!==b.length)return false;for(let i=0;i<a.length;i++)if(a[i]!==b[i])return false;return true;}
  if(!a||!b||typeof a!=='object'||typeof b!=='object'||Array.isArray(a)!==Array.isArray(b))return false;
  const ak=Object.keys(a),bk=Object.keys(b);if(ak.length!==bk.length)return false;
  return ak.every(key=>Object.hasOwn(b,key)&&sameWebInput((a as Record<string,unknown>)[key],(b as Record<string,unknown>)[key]));
}
export class WebHardwareStrategy {
  private dependencies?:WebHardwareDependencies;
  private abort?:AbortController;
  private currentOperation?:BridgeOperation;
  private view?:WebHardwareView;
  private subscriptions:(()=>void)[]=[];
  private released?:{token:unknown;port:SelectedPortSnapshot};
  constructor(privateContext:{base:string;session:SessionAdapter;current(source:SourceSnapshot,port:SelectedPortSnapshot):boolean;update(view:WebHardwareView):void;log(stream:HardwareLog['stream'],text:string):void;pause():Promise<void>;create?(session:SessionAdapter):WebHardwareDependencies}) {this.context=privateContext;}
  private context:{base:string;session:SessionAdapter;current(source:SourceSnapshot,port:SelectedPortSnapshot):boolean;update(view:WebHardwareView):void;log(stream:HardwareLog['stream'],text:string):void;pause():Promise<void>;create?(session:SessionAdapter):WebHardwareDependencies};
  private async ports(){if(!this.dependencies){
    const session:SessionAdapter={releaseForUpload:async port=>{const token=await this.context.session.releaseForUpload(port);if(token)this.released={token,port:{...port}};return token;},restoreAfterUpload:async(token,port)=>{await this.context.session.restoreAfterUpload(token,port);if(this.released?.token===token)this.released=undefined;}};
    if(this.context.create)this.dependencies=this.context.create(session);else{const {MindplusWebToolchain}=await import('../../../packages/mindplus-web-toolchain/index.mjs');const request:typeof fetch=(...args)=>globalThis.fetch(...args);const client=new MindplusLinkClient({endpoint:this.context.base.replace(/\/$/,'')+'/link/bridge',fetch:request});this.dependencies={client,tool:new MindplusWebToolchain({bridge:client,session,fetch:request})};}}return this.dependencies;}
  private publish(change:Partial<WebHardwareView>){this.view={...this.view!,...change};this.context.update({...this.view});}
  private observe(operation:BridgeOperation){
    this.currentOperation=operation;this.publish({requestKey:operation.requestKey,operationState:operation.state});
    let next=-1;const receive=(event:BridgeOperation['events'][number])=>{if(event.sequence<=next)return;next=event.sequence;
      if(event.method==='stdoutData'||event.method==='stderrData'||event.method==='error')this.context.log(event.method==='stdoutData'?'stdout':'stderr',event.params+'\n');
      this.publish({operationState:operation.state,state:operation.state==='unknown'?'unknown':this.abort?.signal.aborted?'cancelling':'running'});
    };
    operation.events.forEach(receive);this.subscriptions.push(operation.subscribe(receive));
  }
  async run(input:SourceSnapshot,upload:boolean,selected:SelectedPortSnapshot){
    const source=structuredClone(input),port=Object.freeze({...selected}),abort=this.abort=new AbortController();
    this.view={resourceId:source.board.resourceId,phase:'preparing',state:'running'};this.context.update({...this.view});
    const{client,tool}=await this.ports();let failure:unknown;
    const current=()=>this.context.current(source,port);
    const requireCurrent=()=>{if(!current())throw new Error('工程完整输入、串口选择或 CCraft Link 实例已变化，请重新发起操作。');abort.signal.throwIfAborted();};
    try{
      requireCurrent();
      const resolution=await tool.resolve(source);requireCurrent();
      if(!resolution.ok)throw new Error(resolution.code+'：'+resolution.message+' '+JSON.stringify(resolution.missing));
      const plan:ToolchainPlan=resolution.plan;
      this.publish({coreRef:plan.coreRef,fqbn:plan.effectiveFqbn});
      if(client.capabilities&&client.capabilities.instanceId!==port.instanceId)await client.reconnect();else await client.connect();requireCurrent();
      if(client.capabilities?.instanceId!==port.instanceId)throw new Error('轻量桥接与所选串口的 Link 实例不一致。');
      const control={signal:abort.signal,isCurrent:(sha:string)=>sha===plan.sourceSnapshotSha256&&current(),isPortCurrent:(value:SelectedPortSnapshot)=>sameWebInput(value,port)&&current(),
        onOperation:(operation:BridgeOperation)=>this.observe(operation),onProgress:(event:{stage:string;sha256:string;receivedBytes:number;sizeBytes:number})=>{this.context.log('system',`${event.stage} ${event.receivedBytes}/${event.sizeBytes}\n`);}};
      const prepared=await tool.prepare(plan,control);requireCurrent();
      this.publish({phase:'build'});const ticket=await tool.compile(plan,prepared,source,control);requireCurrent();
      if(upload){this.publish({phase:'upload'});await tool.upload(ticket,port,control);requireCurrent();}
      this.publish({phase:'complete',state:'succeeded',operationState:this.currentOperation?.state});
    }catch(error){failure=error;this.context.log('system',(error instanceof Error?error.message:String(error))+'\n');}
    finally{
      // No new command key is issued here. A lost response or unconfirmed stop
      // keeps the controller busy until the original operations reconcile.
      let message='';
      for(;;){const pending=client.getOperations().filter(operation=>!operation.confirmed);if(!pending.length)break;
        this.publish({state:pending.some(operation=>operation.state==='unknown')?'unknown':'cancelling'});
        for(const operation of pending)try{await operation.reconcile();}catch(error){const text=error instanceof Error?error.message:String(error);if(message!==text){message=text;this.context.log('system','等待原操作对账：'+text+'\n');}}
        if(client.getOperations().some(operation=>!operation.confirmed))await this.context.pause();
      }
      if(this.released&&current()){
        this.publish({phase:'restoring'});try{await this.context.session.restoreAfterUpload(this.released.token,this.released.port);}catch(error){failure??=error;}finally{this.released=undefined;}
      }
      this.subscriptions.splice(0).forEach(stop=>stop());this.abort=undefined;
      if(failure)this.publish({phase:'complete',state:abort.signal.aborted?'cancelled':'failed',operationState:this.currentOperation?.state});
    }
    if(failure)throw failure;
  }
  async cancel(){this.abort?.abort(new DOMException('用户取消作业','AbortError'));this.publish({state:'cancelling'});const pending=this.dependencies?.client.getOperations().filter(operation=>!operation.confirmed)??[];
    await Promise.all(pending.map(async operation=>{try{await operation.cancel();}catch(error){this.context.log('system','取消尚未确认：'+(error instanceof Error?error.message:String(error))+'\n');}}));}
}
