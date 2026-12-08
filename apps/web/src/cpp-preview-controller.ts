import type{GraphCapture,GraphResult,Diagnostic,NodeLocation}from'./compat/cpp/types.ts';
import type{ProgramSuccess}from'../../../packages/mindplus-codegen/program/index.d.ts';
export interface CppPreview {phase:'idle'|'pending'|'ready'|'error';diagnostics:Diagnostic[];result?:ProgramSuccess;graph?:Extract<GraphResult,{ok:true}>;locations?:Record<string,NodeLocation>}
interface WorkerPort {postMessage(value:unknown):void;terminate():void;onmessage:((event:MessageEvent)=>void)|null;onerror:((event:any)=>void)|null}
function freezeJson(value:any){const pending=[value];while(pending.length){const item=pending.pop();if(item&&typeof item==='object'&&!Object.isFrozen(item)){pending.push(...Object.values(item));Object.freeze(item);}}return value;}
export class CppPreviewController {
  state:CppPreview={phase:'idle',diagnostics:[]};
  private worker?:WorkerPort;private timer?:ReturnType<typeof setTimeout>;private timeout?:ReturnType<typeof setTimeout>;private sequence=0;private activeKey='';private capture?:GraphCapture;
  private getKey:()=>string|null;private take:()=>GraphCapture;private commit:(code:string)=>void;private publish:()=>void;private create:()=>WorkerPort;
  constructor(getKey:()=>string|null,take:()=>GraphCapture,commit:(code:string)=>void,publish:()=>void,create:()=>WorkerPort=()=>new Worker(new URL('./workers/cpp-program.ts',import.meta.url),{type:'module'})){
    this.getKey=getKey;this.take=take;this.commit=commit;this.publish=publish;this.create=create;
  }
  request(force=false):boolean{
    const key=this.getKey();if(key===null){if(this.state.phase!=='idle'){this.dispose();this.activeKey='';this.state={phase:'idle',diagnostics:[]};this.publish();}return false;}
    if(!force&&key===this.activeKey)return true;
    this.activeKey=key;const sequence=++this.sequence;clearTimeout(this.timer);clearTimeout(this.timeout);this.state={phase:'pending',diagnostics:[]};this.publish();
    this.timer=setTimeout(()=>{
      try{
        this.capture=structuredClone(this.take());
        if(!this.worker){this.worker=this.create();this.worker.onmessage=event=>this.receive(event.data);this.worker.onerror=()=>this.failed(this.sequence,'C++ 程序生成线程异常。');}
        this.worker.postMessage({requestId:sequence,capture:this.capture});this.timeout=setTimeout(()=>{this.worker?.terminate();this.worker=undefined;this.failed(sequence,'C++ 程序生成超过时限。');},15000);
      }catch(error){this.failed(sequence,error instanceof Error?error.message:String(error));}
    },60);return true;
  }
  private failed(sequence:number,message:string){if(sequence!==this.sequence)return;clearTimeout(this.timeout);this.state={phase:'error',diagnostics:[{severity:'error',code:'CPP_PREVIEW_ERROR',message}]};this.publish();}
  private receive(message:any){
    if(message.requestId!==this.sequence||this.activeKey!==this.getKey())return;clearTimeout(this.timeout);
    const diagnostics:Diagnostic[]=message.diagnostics??message.result?.diagnostics??[];
    if(!message.result?.ok){this.state={phase:'error',diagnostics,graph:message.graph,locations:message.locations};this.publish();return;}
    freezeJson(this.capture);freezeJson(message.result);freezeJson(message.graph);
    this.state={phase:'ready',diagnostics,result:message.result,graph:message.graph};
    const entry=this.state.result!.files.find(file=>file.path===this.state.result!.entryPoint);if(!entry){this.failed(message.requestId,'生成结果没有完整入口文件。');return;}
    this.commit(entry.content);this.publish();
  }
  get enabled(){return this.getKey()!==null;}
  get error(){return !this.enabled?'':this.state.phase==='error'?this.state.diagnostics[0]?.message||'C++ 程序生成失败。':this.state.phase!=='ready'||this.activeKey!==this.getKey()?'C++ 程序正在生成，请稍候。':'';}
  artifact(){if(this.error||!this.capture||!this.state.result)throw new Error(this.error||'C++ 程序尚未捕获。');return{capture:this.capture,result:this.state.result};}
  dispose(){clearTimeout(this.timer);clearTimeout(this.timeout);this.sequence++;this.worker?.terminate();this.worker=undefined;}
}
