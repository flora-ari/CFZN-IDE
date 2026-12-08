export type CommandMethod = 'getPathInfo'|'reportVersion'|'bridgeInfo'|'readFile'|'writeFile'|'mkdir'|'readdir'|'access'|'exists'|'stat'|'unlink'|'rmdir'|'rename'|'downloadFile'|'unzip';
export type MutationMethod = 'writeFile'|'mkdir'|'unlink'|'rmdir'|'rename'|'downloadFile'|'unzip';
export type OperationState = 'accepted'|'running'|'cancelling'|'succeeded'|'failed'|'cancelled'|'unknown';
export interface BridgeProblem { code:string; message:string }
export interface BridgePaths { root:string;download:string;indexes:string;arduino:string;config:string;work:string;cache:string;cli:string }
export interface BridgeInfo { product:'ccraft-link';version:string;bridgeProtocolVersion:1;instanceId:string;paths:BridgePaths }
export interface Capabilities extends Omit<BridgeInfo,'paths'> {protocolVersion:1;methods:{command:string[];childProcess:string[]};limits:Record<string,number>}
export type BridgeEvent = {sequence:number}&({method:'stdoutData'|'stderrData'|'error';params:string}|{method:'exit';params:number|null}|{method:'progress';params:number}|{method:'end';params?:never});
export interface SpawnParams {cmd:string;args:string[];options?:{cwd?:string}}
export interface FileStat {size:number;mtimeMs:number;mtime:string;isFile:boolean;isDirectory:boolean}
export interface CommandParams {
  getPathInfo:Record<string,never>;reportVersion:Record<string,never>;bridgeInfo:Record<string,never>;
  readFile:{path:string;encoding?:'utf8'|'utf-8'|null;offset?:number;length?:number};
  writeFile:{fileName:string;content:string|number[];flag?:'w'|'a+'};
  mkdir:{path:string;options?:{recursive?:boolean}};readdir:{path:string;options?:{withFileTypes?:boolean}};
  access:{path:string};exists:{path:string};stat:{path:string};unlink:{path:string};
  rmdir:{path:string;options?:{recursive?:boolean}};rename:{oldPath:string;newPath:string};
  downloadFile:{url:string;targetPath:string};unzip:{zipFile:string;unzipPath:string};
}
export interface CommandResults {
  getPathInfo:{HOMEDIR:string;LINKAPPROOT:string};reportVersion:string;bridgeInfo:BridgeInfo;
  readFile:string|number[];readdir:string[]|{name:string;path:string;isDirectory:boolean}[];
  access:null;exists:boolean;stat:FileStat;
}
export interface BrowserSocket {
  readonly readyState:number;
  send(data:string):void;close(code?:number,reason?:string):void;
  addEventListener(type:string,listener:(event:any)=>void):void;
  removeEventListener(type:string,listener:(event:any)=>void):void;
}
export interface ClientOptions {
  endpoint?:string;fetch?:typeof globalThis.fetch;
  webSocketFactory?:(url:string,protocols:string[])=>BrowserSocket;
  clock?:{now():number;setTimeout(callback:()=>void,delay:number):unknown;clearTimeout(id:unknown):void};
  requestTimeoutMs?:number;
}
export class BridgeError extends Error {readonly code:string;readonly operation?:BridgeOperation;constructor(code:string,message:string)}
export class BridgeOperation {
  readonly instanceId:string;readonly method:MutationMethod|'spawn';readonly params:Readonly<Record<string,unknown>>;
  readonly requestKey:string;readonly requestOrdinal:number;readonly operationId:string|null;
  readonly state:OperationState;readonly exitCode:number|null;readonly cancelled:boolean;
  readonly terminationConfirmed:boolean|null;readonly result:unknown;readonly error:BridgeProblem|null;
  readonly lastError:Error|null;readonly confirmed:boolean;readonly truncated:boolean;readonly nextSequence:number;
  readonly events:ReadonlyArray<BridgeEvent>;
  subscribe(listener:(event:BridgeEvent)=>void):()=>void;
  status():Promise<BridgeOperation>;reconcile():Promise<BridgeOperation>;cancel():Promise<BridgeOperation>;
  wait(options?:{pollMs?:number;timeoutMs?:number}):Promise<unknown>;
}
export class MindplusLinkClient {
  constructor(options?:ClientOptions);
  readonly capabilities:Capabilities|null;readonly bridgeInfo:BridgeInfo|null;readonly clientId:string|null;
  readonly highwater:number;
  connect():Promise<this>;reconnect():Promise<this>;
  command<M extends MutationMethod>(method:M,params:CommandParams[M]):Promise<BridgeOperation>;
  command<M extends keyof CommandResults>(method:M,params?:CommandParams[M]):Promise<CommandResults[M]>;
  spawn(params:SpawnParams):Promise<BridgeOperation>;
  getOperations():ReadonlyArray<BridgeOperation>;
  status(operation:BridgeOperation):Promise<BridgeOperation>;
  reconcile(operation:BridgeOperation):Promise<BridgeOperation>;
  cancel(operation:BridgeOperation):Promise<BridgeOperation>;
  workspacePath(...components:string[]):string;
  writeText(path:string,text:string):Promise<BridgeOperation[]>;
  writeBytes(path:string,bytes:Uint8Array):Promise<BridgeOperation[]>;
  readText(path:string):Promise<string>;readBytes(path:string):Promise<Uint8Array>;
  dispose(options?:{cancel?:boolean}):Promise<{requestKey:string;state:OperationState;terminationConfirmed:boolean|null}[]>;
}
