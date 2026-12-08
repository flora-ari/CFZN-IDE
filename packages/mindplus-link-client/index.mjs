// Browser-only transport: no Node imports, SDK orchestration or process execution.
const encoder = new TextEncoder();
const UUID = /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/;
const COMMAND = ['getPathInfo','reportVersion','bridgeInfo','readFile','writeFile','mkdir','readdir','access','exists','stat','unlink','rmdir','rename','downloadFile','unzip','operationStatus','cancelOperation'];
const MUTATIONS = new Set(['writeFile','mkdir','unlink','rmdir','rename','downloadFile','unzip']);
const STATES = new Set(['accepted','running','cancelling','succeeded','failed','cancelled','unknown']);
const TERMINAL = new Set(['succeeded','failed','cancelled']);
const MAX_FRAME = 4194304, MAX_FILE = 16777216, CHUNK = 512000;
const bytes = value => encoder.encode(value).length;
const integer = (x, min = 0) => Number.isSafeInteger(x) && x >= min;
const object = x => x !== null && typeof x === 'object' && !Array.isArray(x);
const jsonClone = x => { const s = JSON.stringify(x); if (s === undefined) throw new BridgeError('INVALID_PARAMS','JSON parameters required'); return JSON.parse(s); };
const freeze = x => { if (object(x) || Array.isArray(x)) { for (const v of Object.values(x)) freeze(v); Object.freeze(x); } return x; };

export class BridgeError extends Error {
  constructor(code, message) { super(message); this.name = 'BridgeError'; this.code = code; }
}
const invalid = message => { throw new BridgeError('INVALID_RESPONSE',message); };
function problem(x) {
  if (!object(x) || !/^[A-Z][A-Z0-9_]{0,127}$/.test(x.code) || typeof x.message !== 'string' || bytes(x.message) > 512) invalid('Invalid bridge error');
  return new BridgeError(x.code,x.message);
}
function identity(c) {
  if (!object(c) || c.product !== 'ccraft-link' || typeof c.version !== 'string' || !/^\d+\.\d+\.\d+(?:[-+][\w.-]+)?$/.test(c.version) || c.bridgeProtocolVersion !== 1 || !UUID.test(c.instanceId)) invalid('Unsupported CCraft bridge identity');
}
function eventValue(e) {
  if (!object(e) || !integer(e.sequence) || !['stdoutData','stderrData','error','exit','progress','end'].includes(e.method)) invalid('Invalid bridge event');
  if (e.method==='end' && Object.hasOwn(e,'params')) invalid('Bridge end event has no parameters');
  if (['stdoutData','stderrData','error'].includes(e.method) && (typeof e.params !== 'string' || bytes(e.params)>8192)) invalid('Invalid bridge event text');
  if (e.method==='exit' && e.params!==null && (!Number.isInteger(e.params)||e.params< -2147483648||e.params>2147483647)) invalid('Invalid bridge exit');
  if (e.method==='progress' && (!integer(e.params)||e.params>100)) invalid('Invalid bridge progress');
}

export class BridgeOperation {
  constructor(client, method, params, ordinal) {
    this.client = client; this.instanceId = client.capabilities.instanceId; this.method = method;
    this.params = freeze(jsonClone(params)); this.requestOrdinal = ordinal;
    this.requestKey = client.clientId + ':' + ordinal; this.operationId = null;
    this.state = 'unknown'; this.exitCode = null; this.cancelled = false;
    this.terminationConfirmed = null; this.result = null; this.error = null;
    this.truncated = false; this.nextSequence = 0; this.events = [];
    this.listeners = new Set(); this.eventBytes = 0; this.lastError = null; this.retired = false;
  }
  get confirmed() { return TERMINAL.has(this.state) && this.terminationConfirmed === true; }
  subscribe(listener) { this.listeners.add(listener); return () => this.listeners.delete(listener); }
  status() { return this.client.status(this); }
  reconcile() { return this.client.reconcile(this); }
  cancel() { return this.client.cancel(this); }
  async wait({pollMs = 100, timeoutMs = 600000} = {}) {
    const start = this.client.clock.now();
    for (;;) {
      await this.reconcile();
      if (this.confirmed) {
        if (this.state !== 'succeeded') throw new BridgeError(this.error?.code || (this.state==='cancelled'?'CANCELLED':'OPERATION_FAILED'),this.error?.message || `Bridge operation ${this.state}; exit ${this.exitCode}`);
        return this.result;
      }
      if (this.state==='unknown') throw new BridgeError('OPERATION_UNKNOWN','Operation is unknown; reconcile the original request before continuing');
      if (this.client.clock.now()-start >= timeoutMs) throw new BridgeError('WAIT_TIMEOUT','Operation remains active; no cancellation or replay was implied');
      await new Promise(resolve=>this.client.clock.setTimeout(resolve,pollMs));
    }
  }
  _event(e) {
    eventValue(e);
    const old = this.events.find(x=>x.sequence===e.sequence);
    if (old) { if (JSON.stringify(old)!==JSON.stringify(e)) invalid('Conflicting event sequence'); return; }
    const copy = freeze(jsonClone(e)); this.events.push(copy); this.events.sort((a,b)=>a.sequence-b.sequence); this.eventBytes+=bytes(JSON.stringify(copy));
    while (this.eventBytes>8388608) { this.eventBytes-=bytes(JSON.stringify(this.events.shift())); this.truncated=true; }
    for (const fn of this.listeners) { try { fn(copy); } catch { /* Observer errors do not alter execution. */ } }
  }
}

export class MindplusLinkClient {
  constructor({endpoint='http://127.0.0.1:3002/api/v1/hardware/link/bridge',fetch:fetcher=globalThis.fetch,webSocketFactory=(url,protocols)=>new WebSocket(url,protocols),clock={now:()=>Date.now(),setTimeout:(f,n)=>setTimeout(f,n),clearTimeout:id=>clearTimeout(id)},requestTimeoutMs=15000}={}) {
    const url = new URL(endpoint);
    if (url.protocol!=='http:' || !['127.0.0.1','localhost','[::1]'].includes(url.hostname) || url.username || url.password || url.search || url.hash) throw new BridgeError('INVALID_ENDPOINT','A plain loopback HTTP bridge endpoint is required');
    this.endpoint=endpoint.replace(/\/$/,''); this.fetcher=fetcher===globalThis.fetch?fetcher.bind(globalThis):fetcher; this.webSocketFactory=webSocketFactory;
    this.clock=clock; this.requestTimeoutMs=requestTimeoutMs; this.sockets=new Map(); this.pending=new Map();
    this.operations=new Set(); this.id=0; this.highwater=0; this.queue=Promise.resolve(); this.disposed=false;
    Object.defineProperty(this,'credentials',{value:null,writable:true,enumerable:false});
    this.capabilities=null; this.bridgeInfo=null; this.clientId=null; this.instanceChanged=false;
  }
  async _http(path,method='GET') {
    const response=await this.fetcher(this.endpoint+path,{method,cache:'no-store',...(method==='POST'?{headers:{'Content-Type':'application/json'},body:'{}'}:{})});
    if (response.status===404) throw new BridgeError('BRIDGE_UNAVAILABLE','This Link does not expose the lightweight bridge');
    const value=await response.json(); if (!response.ok) throw problem(value.error); return value;
  }
  async _capabilities() {
    const c=await this._http('/capabilities'); identity(c);
    if (c.protocolVersion!==1 || !object(c.methods) || !Array.isArray(c.methods.command) || !COMMAND.every(m=>c.methods.command.includes(m)) || !Array.isArray(c.methods.childProcess) || !['spawn','kill'].every(m=>c.methods.childProcess.includes(m))) invalid('Bridge method set is incomplete');
    if (!object(c.limits) || c.limits.controlBytes!==MAX_FRAME || c.limits.fileBytes!==MAX_FILE) invalid('Unsupported bridge byte limits');
    return freeze(jsonClone(c));
  }
  async connect() {
    if (this.disposed) throw new BridgeError('DISPOSED','Client is disposed');
    if (this.credentials) return this.reconnect();
    const c=await this._capabilities(), a=await this._http('/clients','POST');
    if (!object(a)||!UUID.test(a.clientId)||!/^[a-f0-9]{64}$/.test(a.clientToken)||a.instanceId!==c.instanceId||a.nextRequestOrdinal!==1||a.idleTtlMs!==1800000) invalid('Invalid bridge client identity');
    this.capabilities=c; this.clientId=a.clientId; this.credentials={token:a.clientToken};
    try { await this._open('command'); await this._open('process'); await this._handshake(); } catch(e) { this._closeSockets(); throw e; }
    return this;
  }
  async _handshake() {
    const paths=await this._rpc('command','getPathInfo',{});
    if(!object(paths)||typeof paths.HOMEDIR!=='string'||typeof paths.LINKAPPROOT!=='string')invalid('Invalid real path identity');
    const version=await this._rpc('command','reportVersion',{}), info=await this._rpc('command','bridgeInfo',{});
    identity(info);
    if (version!==this.capabilities.version || info.version!==version || info.instanceId!==this.capabilities.instanceId || !object(info.paths) || !['root','download','indexes','arduino','config','work','cache','cli'].every(k=>typeof info.paths[k]==='string'&&info.paths[k].length>0&&bytes(info.paths[k])<=1024)) invalid('Bridge handshake identity or paths changed');
    this.bridgeInfo=freeze(jsonClone(info));
  }
  async reconnect() {
    if (this.disposed) throw new BridgeError('DISPOSED','Client is disposed');
    if (!this.credentials) return this.connect();
    const c=await this._capabilities();
    if (c.instanceId!==this.capabilities.instanceId || this.instanceChanged) {
      this.instanceChanged=true; this._closeSockets();
      for (const op of this.operations) { op.retired=true; op.state='unknown'; op.terminationConfirmed=null; }
      throw new BridgeError('INSTANCE_CHANGED','Old operations belong to a different Link instance and remain unknown');
    }
    if (c.version!==this.capabilities.version) invalid('Bridge version changed within one instance');
    this._closeSockets(); await this._open('command'); await this._open('process'); await this._handshake(); return this;
  }
  async _open(role) {
    const url=this.endpoint.replace(/^http:/,'ws:')+(role==='command'?'/command':'/child-process');
    const ws=this.webSocketFactory(url,role==='process'?['child_process']:[]), entry={ws,role,authenticated:false};
    this.sockets.set(role,entry);
    ws.addEventListener('message',event=>{ try { this._message(entry,event.data); } catch(e) { this._lost(entry,e instanceof BridgeError?e:new BridgeError('INVALID_RESPONSE','Invalid bridge JSON response')); ws.close(); } });
    ws.addEventListener('close',()=>this._lost(entry,new BridgeError('CONNECTION_LOST','Bridge socket closed; operation outcome is unknown')));
    ws.addEventListener('error',()=>this._lost(entry,new BridgeError('CONNECTION_LOST','Bridge socket failed; operation outcome is unknown')));
    await new Promise((resolve,reject)=>{
      const timer=this.clock.setTimeout(()=>{cleanup();reject(new BridgeError('CONNECT_TIMEOUT','Bridge connection timed out'));ws.close();},this.requestTimeoutMs);
      const opened=()=>{cleanup();resolve();}, failed=()=>{cleanup();reject(new BridgeError('CONNECTION_LOST','Bridge connection failed'));};
      const cleanup=()=>{this.clock.clearTimeout(timer);ws.removeEventListener('open',opened);ws.removeEventListener('error',failed);ws.removeEventListener('close',failed);};
      ws.addEventListener('open',opened);ws.addEventListener('error',failed);ws.addEventListener('close',failed);
    });
    const a=await this._rpc(role,'bridgeAuth',{clientToken:this.credentials.token,instanceId:this.capabilities.instanceId},null,true);
    if (!object(a)||a.authenticated!==true||a.clientId!==this.clientId||a.instanceId!==this.capabilities.instanceId||a.bridgeProtocolVersion!==1||!integer(a.highwater)||a.nextRequestOrdinal!==a.highwater+1||a.highwater<this.highwater) invalid('Invalid authenticated highwater');
    this.highwater=a.highwater; entry.authenticated=true;
  }
  _message(entry,data) {
    if (typeof data!=='string'||bytes(data)>MAX_FRAME) invalid('Bridge response must be bounded text JSON');
    const f=JSON.parse(data);
    if (!object(f)||f.jsonrpc!=='2.0') invalid('Invalid JSON-RPC response');
    if (Object.hasOwn(f,'id')) {
      if (!integer(f.id)) invalid('Invalid response id');
      const p=this.pending.get(f.id); if (!p||p.entry!==entry) return;
      this.pending.delete(f.id);this.clock.clearTimeout(p.timer);
      if (Object.hasOwn(f,'error')===Object.hasOwn(f,'result')) { p.reject(new BridgeError('INVALID_RESPONSE','Response must contain one result or error')); return; }
      if (Object.hasOwn(f,'error')) { try { const error=problem(f.error);error.rpcRejected=true;p.reject(error); } catch(e) { p.reject(e); } } else p.resolve(f.result);
      return;
    }
    if (!UUID.test(f.operationId)) invalid('Notification lacks operation identity');
    const e={sequence:f.sequence,method:f.method,...(Object.hasOwn(f,'params')?{params:f.params}:{})}; eventValue(e);
    const op=[...this.operations].find(x=>x.operationId===f.operationId);
    // A notification can race the spawn acknowledgement; status supplies it later.
    if (op) op._event(e);
  }
  _lost(entry,error) {
    entry.authenticated=false;
    for (const [id,p] of this.pending) if (p.entry===entry) { this.pending.delete(id);this.clock.clearTimeout(p.timer);p.reject(error); }
    for (const op of this.operations) if (op.socket===entry&&!op.confirmed) { op.state='unknown';op.lastError=error; }
  }
  _closeSockets() { for(const entry of this.sockets.values()) { this._lost(entry,new BridgeError('CONNECTION_LOST','Socket disconnected; reconcile original operations'));entry.ws.close(); } this.sockets.clear(); }
  _rpc(role,method,params,op=null,auth=false) {
    const entry=this.sockets.get(role);
    if (!entry||entry.ws.readyState!==1||(!auth&&!entry.authenticated)) return Promise.reject(new BridgeError('NOT_CONNECTED','An authenticated bridge socket is required'));
    if (this.id>=Number.MAX_SAFE_INTEGER) return Promise.reject(new BridgeError('ID_EXHAUSTED','Response id space exhausted'));
    const id=++this.id, frame={jsonrpc:'2.0',id,method,params,...(op?{requestKey:op.requestKey,requestOrdinal:op.requestOrdinal}:{})};
    const wire=JSON.stringify(frame); if(bytes(wire)>MAX_FRAME) return Promise.reject(new BridgeError('FRAME_TOO_LARGE','Request exceeds the bridge frame budget'));
    return new Promise((resolve,reject)=>{
      const timer=this.clock.setTimeout(()=>{this.pending.delete(id);reject(new BridgeError('RESPONSE_TIMEOUT','Bridge response timed out; reconcile the original request'));},this.requestTimeoutMs);
      this.pending.set(id,{entry,resolve,reject,timer}); if(op)op.socket=entry;
      try{entry.ws.send(wire);}catch(e){this.pending.delete(id);this.clock.clearTimeout(timer);reject(new BridgeError('CONNECTION_LOST','Bridge send failed; outcome is unknown'));}
    });
  }
  command(method,params={}) {
    if (!COMMAND.includes(method)||['operationStatus','cancelOperation'].includes(method)) return Promise.reject(new BridgeError('METHOD_NOT_FOUND','Use the typed status/cancel helpers'));
    return MUTATIONS.has(method)?this._mutation(method,params):this._rpc('command',method,jsonClone(params));
  }
  getOperations() {return [...this.operations];}
  spawn(params) { return this._mutation('spawn',params); }
  _mutation(method,params) {
    // Capture intent before entering the shared two-socket queue.
    const intent=freeze(jsonClone(params));
    const run=async()=>{
      if(this.instanceChanged||this.disposed)throw new BridgeError(this.disposed?'DISPOSED':'INSTANCE_CHANGED','Client cannot execute a new request');
      if([...this.operations].some(op=>op.state==='unknown'&&!op.confirmed))throw new BridgeError('OPERATION_UNKNOWN','Reconcile unresolved operations before creating a new request');
      if(!this.capabilities||this.highwater>=Number.MAX_SAFE_INTEGER)throw new BridgeError('NOT_CONNECTED','A connected client with available ordinals is required');
      const role=method==='spawn'?'process':'command';
      if(!this.sockets.get(role)?.authenticated||!this.sockets.get('command')?.authenticated)throw new BridgeError('NOT_CONNECTED','Authenticated execution and status sockets are required');
      if(method==='spawn') {
        const entry=this.sockets.get('process'), owned=[...this.operations].find(op=>op.socket===entry);
        if(owned) { if(!owned.confirmed)throw new BridgeError('PROCESS_ACTIVE','The process socket still owns an operation'); this._lost(entry,new BridgeError('SOCKET_REPLACED','Confirmed process socket replaced'));entry.ws.close();await this._open('process'); }
      }
      const op=new BridgeOperation(this,method,intent,this.highwater+1);
      if(bytes(JSON.stringify({jsonrpc:'2.0',id:this.id+1,method,params:intent,requestKey:op.requestKey,requestOrdinal:op.requestOrdinal}))>MAX_FRAME)throw new BridgeError('FRAME_TOO_LARGE','Request exceeds the bridge frame budget');
      this.operations.add(op);
      let error;
      try {
        const ack=await this._rpc(method==='spawn'?'process':'command',method,intent,op);
        if(method==='spawn') { if(!object(ack)||!UUID.test(ack.operationId)||ack.state!=='accepted')invalid('Invalid spawn acknowledgement');op.operationId=ack.operationId;op.state='accepted'; }
      } catch(e) { error=e;op.lastError=e; }
      let statusSynced=false;
      try { await this.status(op);statusSynced=true; } catch(e) {op.state='unknown';op.lastError=e;}
      // Only an actual server rejection plus authoritative status proves no acceptance.
      // A timeout with no record might still be a delayed original request.
      if(error?.rpcRejected&&statusSynced&&op.operationId===null&&this.highwater<op.requestOrdinal) {this.operations.delete(op);throw error;}
      return op;
    };
    const task=this.queue.then(run);this.queue=task.catch(()=>{});return task;
  }
  async status(op) {
    if(!(op instanceof BridgeOperation)||op.client!==this)throw new BridgeError('OPERATION_INVALID','Operation belongs to another client');
    if(op.retired||this.instanceChanged) {op.state='unknown';op.terminationConfirmed=null;return op;}
    const s=await this._rpc('command','operationStatus',{requestKey:op.requestKey,requestOrdinal:op.requestOrdinal,afterSequence:op.nextSequence});
    this._status(op,s);return op;
  }
  _status(op,s) {
    if(!object(s)||s.requestKey!==op.requestKey||s.requestOrdinal!==op.requestOrdinal||!integer(s.highwater)||s.highwater<this.highwater||!STATES.has(s.state)||!integer(s.nextSequence)||s.nextSequence<op.nextSequence||!Array.isArray(s.events)||s.events.length>512||typeof s.truncated!=='boolean'||typeof s.cancelled!=='boolean')invalid('Invalid operation status');
    if(s.operationId!==null&&!UUID.test(s.operationId)||op.operationId&&s.operationId&&s.operationId!==op.operationId)invalid('Operation identity changed');
    if(![true,false,null].includes(s.terminationConfirmed)||s.exitCode!==null&&(!Number.isInteger(s.exitCode)||s.exitCode< -2147483648||s.exitCode>2147483647))invalid('Invalid termination result');
    if(TERMINAL.has(s.state)&&s.terminationConfirmed!==true)invalid('Terminal status is unconfirmed');
    if(s.state==='succeeded'&&op.method==='spawn'&&s.exitCode!==0)invalid('Successful process requires exit zero');
    if(s.state!=='unknown'&&(s.operationId===null||s.highwater<op.requestOrdinal))invalid('Known operation is not accepted');
    if(['accepted','running','cancelling'].includes(s.state)&&(s.result!==null||s.error!==null||s.exitCode!==null))invalid('Active operation contains a final result');
    if(s.result!==null||op.method!=='spawn'&&s.exitCode!==null)invalid('Result does not match operation kind');
    if(s.state==='unknown'&&s.terminationConfirmed===true||s.state==='succeeded'&&(s.error!==null||s.cancelled)||s.state==='cancelled'&&(!s.cancelled||s.error!==null))invalid('Contradictory operation state');
    if(s.error!==null)problem(s.error);
    let total=0,previous=-1;
    for(const e of s.events){eventValue(e);total+=bytes(JSON.stringify(e));if(e.sequence<op.nextSequence||e.sequence<=previous||e.sequence>=s.nextSequence)invalid('Invalid event cursor order');previous=e.sequence;}
    if(total>60000||s.events.length&&s.nextSequence!==previous+1)invalid('Invalid event page');
    if(s.state==='unknown'&&s.operationId===null&&(s.events.length||s.nextSequence!==op.nextSequence||s.truncated||s.result!==null||s.error!==null||s.exitCode!==null||s.cancelled||s.terminationConfirmed!==null))invalid('Invalid unknown result');
    this.highwater=s.highwater;
    for(const e of s.events)op._event(e);
    Object.assign(op,{operationId:s.operationId??op.operationId,state:s.state,exitCode:s.exitCode,cancelled:s.cancelled,terminationConfirmed:s.terminationConfirmed,result:freeze(jsonClone(s.result)),error:s.error&&freeze(jsonClone(s.error)),nextSequence:s.nextSequence,truncated:op.truncated||s.truncated});
    op.lastPageLength=s.events.length;
  }
  async reconcile(op) {do{await this.status(op);}while(op.lastPageLength>0);return op;}
  async cancel(op) {
    if(!(op instanceof BridgeOperation)||op.client!==this)throw new BridgeError('OPERATION_INVALID','Operation belongs to another client');
    if(op.retired||this.instanceChanged)return this.status(op);
    const s=await this._rpc('command','cancelOperation',{requestKey:op.requestKey,requestOrdinal:op.requestOrdinal});
    // cancel responses use cursor zero, so drain with the caller's own cursor instead.
    if(!object(s)||s.requestKey!==op.requestKey||s.requestOrdinal!==op.requestOrdinal||!integer(s.highwater)||s.highwater<this.highwater)invalid('Invalid cancellation acknowledgement');
    this.highwater=s.highwater;return this.reconcile(op);
  }
  workspacePath(...parts) {
    if(!this.bridgeInfo)throw new BridgeError('NOT_CONNECTED','Bridge paths are not available');
    for(const part of parts)if(typeof part!=='string'||!part||/[\\/:\x00-\x1f]/.test(part)||part==='.'||part==='..'||/[. ]$/.test(part))throw new BridgeError('PATH_INVALID','Workspace components must not escape their owned directory');
    const root=this.bridgeInfo.paths.work,sep=root.includes('\\')?'\\':'/';const value=root.replace(/[\\/]$/,'')+(parts.length?sep+parts.join(sep):'');
    if(bytes(value)>1024)throw new BridgeError('PATH_INVALID','Bridge path exceeds its byte limit');return value;
  }
  async writeText(path,text) {if(typeof text!=='string')throw new BridgeError('INVALID_PARAMS','Text required');return this.writeBytes(path,encoder.encode(text));}
  async writeBytes(path,data) {
    if(!(data instanceof Uint8Array)||data.length>MAX_FILE)throw new BridgeError('FILE_TOO_LARGE','Byte file exceeds 16 MiB or is not Uint8Array');
    const copy=data.slice(),ops=[];
    for(let offset=0;offset<copy.length||offset===0;offset+=CHUNK){const op=await this.command('writeFile',{fileName:path,content:Array.from(copy.subarray(offset,offset+CHUNK)),flag:offset===0?'w':'a+'});ops.push(op);try{await op.wait();}catch(e){e.operation=op;throw e;}}
    return ops;
  }
  async readBytes(path) {
    const before=await this.command('stat',{path});
    const valid=s=>object(s)&&s.isFile===true&&integer(s.size)&&s.size<=MAX_FILE&&typeof s.mtimeMs==='number'&&Number.isFinite(s.mtimeMs);
    if(!valid(before))throw new BridgeError('FILE_TOO_LARGE','A regular file of at most 16 MiB is required');
    const out=new Uint8Array(before.size);
    for(let offset=0;offset<out.length;){const length=Math.min(CHUNK,out.length-offset),chunk=await this.command('readFile',{path,offset,length});
      if(!Array.isArray(chunk)||chunk.length!==length||chunk.some(x=>!integer(x)||x>255))throw new BridgeError('FILE_CHANGED','Unexpected file EOF or invalid byte range');out.set(chunk,offset);offset+=chunk.length;}
    const after=await this.command('stat',{path});
    if(!valid(after)||after.size!==before.size||after.mtimeMs!==before.mtimeMs)throw new BridgeError('FILE_CHANGED','File changed while it was being read');return out;
  }
  async readText(path) {const data=await this.readBytes(path);try{return new TextDecoder('utf-8',{fatal:true}).decode(data);}catch{throw new BridgeError('INVALID_UTF8','File is not valid UTF-8');}}
  async dispose({cancel=true}={}) {
    const outcomes=[];
    if(cancel)for(const op of this.operations)if(!op.confirmed){try{await this.cancel(op);outcomes.push({requestKey:op.requestKey,state:op.state,terminationConfirmed:op.terminationConfirmed});}catch{op.state='unknown';outcomes.push({requestKey:op.requestKey,state:'unknown',terminationConfirmed:null});}}
    this.disposed=true;this._closeSockets();this.credentials=null;return outcomes;
  }
}
