import test from 'node:test';
import assert from 'node:assert/strict';
import { HardwareSession, defaultSerialOptions } from '../src/hardware-session.ts';
import { HardwareController } from '../src/hardware-controller.ts';
import { NativeSerialSocket } from '../src/native-serial-socket.ts';
import { ModeController } from '../src/mode-controller.ts';
import {WebHardwareStrategy} from '../src/web-hardware-strategy.ts';
import type { HardwareSource } from '../src/hardware-controller.ts';
import type { HardwareJob, HardwarePort } from '../src/hardware-types.ts';
import type { SerialOptions, SerialPortLike } from '../src/serial.ts';

class Port extends EventTarget {
  connectionInfo?: SerialPortLike['connectionInfo'];
  readable!: ReadableStream<Uint8Array>;
  writable!: WritableStream<Uint8Array>;
  input!: ReadableStreamDefaultController<Uint8Array>;
  writes: number[][] = [];
  opens = 0; closes = 0; failClose = false; failRestore = false;
  getInfo() { return { usbVendorId: 0x10c4, usbProductId: 0xea60 }; }
  async open(_options: SerialOptions) {
    if (this.failRestore && this.opens) throw new Error('restore failed');
    this.opens++;
    this.readable = new ReadableStream({ start: c => { this.input = c; } });
    this.writable = new WritableStream({ write: async bytes => { await Promise.resolve(); this.writes.push([...bytes]); } });
  }
  async close() {
    assert.equal(this.readable.locked, false); assert.equal(this.writable.locked, false);
    if (this.failClose) throw new Error('port still owned'); this.closes++;
  }
}
const source = (): HardwareSource => ({ deviceId: 'arduinoEsp32', moduleIds: [], code: '// edited\nvoid setup(){}\nvoid loop(){}', documentId: 3, editVersion: 7, realtime: false });

test('production web strategy supplies Window-safe fetch to the formal bridge and toolchain constructors',async()=>{
  const original=globalThis.fetch,calls:string[]=[];
  globalThis.fetch=async function(this:unknown,input){assert.equal(this,globalThis,'native Window.fetch receiver');calls.push(String(input));return Response.json({controlled:true});};
  try{
    const strategy=new WebHardwareStrategy({base:'http://127.0.0.1:3002/api/v1/hardware',session:{releaseForUpload:async()=>null,restoreAfterUpload:async()=>{}},current:()=>true,update(){},log(){},pause:async()=>{}});
    // Inspect only the actual default production constructors, without opening
    // sockets or running commands. These are their actual HTTP call members.
    const dependencies=await(strategy as any).ports();
    await dependencies.client.fetcher('http://127.0.0.1:3002/controlled');await dependencies.tool.fetcher('/api/v1/mindplus-assets/controlled');
    assert.deepEqual(calls,['http://127.0.0.1:3002/controlled','/api/v1/mindplus-assets/controlled']);
  }finally{globalThis.fetch=original;}
});
async function setup(open = true) {
  const port = new Port(); let requested = false;
  const session = new HardwareSession({ getPorts: async () => [port], requestPort: async () => { requested = true; return port; } });
  const choosing = session.choose(); assert.equal(requested, true);
  const id = (await choosing)!; if (open) await session.open(id, defaultSerialOptions);
  return { session, port, id };
}
const job = (id: string, kind: 'build' | 'upload', state: HardwareJob['state']): HardwareJob => ({ id, kind, state, stage: state === 'running' ? kind === 'build' ? 'compiling' : 'uploading' : 'complete',
  deviceId: 'arduinoEsp32', profileId: 'esp32', sourceHash: 'hash', createdAt: new Date().toISOString() });
function mock(port: Port, ports: HardwarePort[] = [{ portId: 'COM-MOCK', displayName: 'Mock OS serial' }]) {
  const calls: { path: string; body: any }[] = [];
  let uploadState: HardwareJob['state'] = 'succeeded'; let onBuild = () => {};
  const request: typeof fetch = async (url, init) => {
    const path = new URL(String(url)).pathname; const body = init?.body ? JSON.parse(String(init.body)) : undefined;
    calls.push({ path, body }); let data: any;
    if (path.endsWith('/capabilities')) data = { protocolVersion: 1, executionHost: 'local', toolchain: { cliVersion: '1', description: 'mock' }, profiles: [{ id: 'esp32', deviceId: 'arduinoEsp32', label: 'ESP32', chip: 'esp32', fqbn: 'esp32:esp32:esp32', compileAvailable: true, uploadAvailable: true, realtimeAvailable: false }] };
    else if (path.endsWith('/ports')) data = { items: ports };
    else if (path.endsWith('/builds')) { onBuild(); data = { job: job('build', 'build', 'running') }; }
    else if (path.endsWith('/uploads')) { assert.ok(port.closes > 0 || port.opens === 0, 'browser port closed before upload POST'); data = { job: job('upload', 'upload', 'running') }; }
    else if (path.endsWith('/cancel')) { uploadState = 'cancelled'; data = { job: job('upload', 'upload', 'cancelling') }; }
    else data = { job: job(path.endsWith('/build') ? 'build' : 'upload', path.endsWith('/build') ? 'build' : 'upload', path.endsWith('/build') ? 'succeeded' : uploadState), logs: [{ index: 0, stream: 'stdout', text: 'mock log\n' }], nextLog: 1 };
    return new Response(JSON.stringify(data), { headers: { 'Content-Type': 'application/json' } });
  };
  return { request, calls, setUploadState: (v: HardwareJob['state']) => { uploadState = v; }, onBuild: (fn: () => void) => { onBuild = fn; } };
}
async function finished(hardware: HardwareController) {
  await new Promise<void>((resolve, reject) => {
    const timer = setTimeout(() => { stop(); reject(new Error('job did not finish')); }, 2000);
    const stop = hardware.subscribe(() => { if (!hardware.busy) { clearTimeout(timer); stop(); resolve(); } });
  });
}
test('shared session orders writes, distributes the same RX, and retains ownership after failed close', async () => {
  const { session, port } = await setup();
  const received: number[][] = []; session.onBytes(b => received.push([...b])); session.onBytes(b => received.push([...b]));
  port.input.enqueue(Uint8Array.of(0, 255)); await new Promise(r => setTimeout(r, 0));
  assert.deepEqual(received, [[0, 255], [0, 255]]);
  await Promise.all([session.write(Uint8Array.of(1)), session.write(Uint8Array.of(2))]);
  assert.deepEqual(port.writes, [[1], [2]]);
  port.failClose = true; await assert.rejects(session.close(), /still owned/);
  assert.equal(session.status, 'error'); assert.ok(session.portId);
  port.failClose = false; await session.close(); assert.equal(session.portId, null);
});
test('cancelled chooser is a disconnected terminal state', async () => {
  const session = new HardwareSession({ requestPort: async () => { throw new DOMException('cancel', 'NotFoundError'); } });
  assert.equal(await session.choose(), null); assert.equal(session.status, 'disconnected');
});
test('RPC id zero replies, discoveries and shared raw byte IO do not require Link', async () => {
  const { session, port, id } = await setup(false); const api = mock(port);
  const controller = new HardwareController(session, source, 'http://mock/api', () => {}, api.request, async () => {});
  const socket = new NativeSerialSocket(controller); const messages: any[] = [];
  socket.discoverySource = 'browser'; // This case exercises the retained browser transport compatibility.
  socket.setHandleMessage(m => messages.push(m)); socket.setOnOpen(() => {}); socket.open();
  socket.sendMessage({ id: 0, method: 'discover' }); await new Promise(r => setTimeout(r, 10));
  assert.ok(messages.some(m => m.id === 0 && 'result' in m)); assert.ok(messages.some(m => m.method === 'didDiscoverPeripheral'));
  socket.sendMessage({ id: 1, method: 'connect', params: { peripheralId: id, peripheralConfig: { config: defaultSerialOptions } } });
  await new Promise(r => setTimeout(r, 0)); socket.sendMessage({ id: 2, method: 'read' });
  port.input.enqueue(Uint8Array.of(0, 255));
  socket.sendMessage({ id: 3, method: 'write', params: { message: 'QQA=', encoding: 'base64' } });
  await new Promise(r => setTimeout(r, 0));
  assert.deepEqual(port.writes, [[65, 0]]); assert.ok(messages.some(m => m.method === 'onMessage' && m.params.message === 'AP8='));
  await session.close(); socket.close();
});
test('upload uses current code, explicit OS selection, successful release and safe terminal restore', async () => {
  const { session, port } = await setup(); const api = mock(port);
  const controller = new HardwareController(session, source, 'http://mock/api', () => {}, api.request, async () => {});
  await controller.refresh(); assert.throws(() => controller.start(true), /串口未选择/);
  controller.configure('esp32', 'COM-MOCK'); controller.start(true); await finished(controller);
  assert.equal(api.calls.find(c => c.path.endsWith('/builds'))!.body.code, source().code);
  assert.deepEqual(api.calls.find(c => c.path.endsWith('/uploads'))!.body, { buildId: 'build', portId: 'COM-MOCK' });
  assert.equal(controller.job?.state, 'succeeded'); assert.equal(port.opens, 2); assert.equal(session.status, 'open'); await session.close();
});

test('confirmed local connections select their exact OS port whichever catalog arrives first', async () => {
  for (const connectionFirst of [true, false]) {
    const port = new Port();
    port.connectionInfo = { id: 'local-ref', name: 'Mock local device', label: 'not an OS path', source: 'local', portId: 'COM-MOCK', confirmed: true, preferenceKey: 'mock', reason: '', ownership: 'free' };
    const session = new HardwareSession({ getPorts: async () => [port], requestPort: async () => port });
    await session.refresh();
    const api = mock(port), controller = new HardwareController(session, source, 'http://mock/api', () => {}, api.request, async () => {});
    if (connectionFirst) await session.open('local-ref', defaultSerialOptions);
    await controller.refresh();
    if (!connectionFirst) {
      assert.equal(controller.portId, '', 'enumeration alone never chooses an OS port');
      await session.open('local-ref', defaultSerialOptions);
    }
    assert.equal(controller.portId, 'COM-MOCK');
    assert.equal(api.calls.some(call => call.body !== undefined), false, 'selection alone does not submit a job');
    await session.close();
  }
});

test('profile-only changes allow a late local default, while manual OS choices survive upload restoration', async () => {
  const port = new Port();
  port.connectionInfo = { id: 'local-ref', name: 'Mock local', label: 'Mock local', source: 'local', portId: 'COM-MOCK', confirmed: true, preferenceKey: 'mock', reason: '', ownership: 'free' };
  const session = new HardwareSession({ getPorts: async () => [port], requestPort: async () => port });
  await session.refresh(); await session.open('local-ref', defaultSerialOptions);
  const api = mock(port, [{ portId: 'COM-MOCK', displayName: 'Default' }, { portId: 'COM-OTHER', displayName: 'Manual' }]);
  const controller = new HardwareController(session, source, 'http://mock/api', () => {}, api.request, async () => {});
  await controller.checkLocalService();
  controller.configure('esp32'); // Profile-only must not turn an empty port into a manual override.
  await controller.refreshUploadPorts();
  assert.equal(controller.portId, 'COM-MOCK');
  controller.configure('esp32', 'COM-OTHER'); controller.configure('esp32');
  await session.refresh(); await controller.refreshUploadPorts();
  assert.equal(controller.portId, 'COM-OTHER');
  controller.start(true); await finished(controller);
  assert.equal(port.opens, 2); assert.equal(session.status, 'open');
  await controller.refreshUploadPorts();
  assert.equal(controller.portId, 'COM-OTHER', 'temporary release/restore preserves the explicit override');
  assert.deepEqual(api.calls.filter(call => call.body !== undefined).map(call => call.path), ['/api/builds', '/api/uploads']);
  assert.equal(api.calls.find(call => call.path.endsWith('/uploads'))!.body.portId, 'COM-OTHER');
  await session.close(); await session.open('local-ref', defaultSerialOptions);
  assert.equal(controller.portId, 'COM-MOCK', 'a new explicit connection may establish its own default');
  await session.close();
});

test('unconfirmed local references do not map to OS ports and become eligible only after real refresh confirmation', async () => {
  const port = new Port();
  port.connectionInfo = { id: 'local-ref', name: 'Mock local', label: 'COM-MOCK', source: 'local', portId: 'COM-MOCK', confirmed: false, preferenceKey: 'mock', reason: '', ownership: 'free' };
  const session = new HardwareSession({ getPorts: async () => [port], requestPort: async () => port });
  await session.refresh(); await session.open('local-ref', defaultSerialOptions);
  const api = mock(port), controller = new HardwareController(session, source, 'http://mock/api', () => {}, api.request);
  await controller.refresh(); assert.equal(controller.portId, '');
  port.connectionInfo.confirmed = true; await session.refresh();
  assert.equal(controller.portId, 'COM-MOCK'); await session.close();
});
test('release failure prevents upload; source changes prevent stale artifact upload', async () => {
  const { session, port } = await setup(); const api = mock(port); port.failClose = true;
  let current = source();
  const controller = new HardwareController(session, () => current, 'http://mock/api', () => {}, api.request, async () => {});
  await controller.refresh(); controller.configure('esp32', 'COM-MOCK'); controller.start(true); await finished(controller);
  assert.equal(api.calls.some(c => c.path.endsWith('/uploads')), false); assert.match(controller.error, /still owned/);
  port.failClose = false; await session.close();
  api.onBuild(() => { current = { ...current, code: '// changed later', editVersion: 8 }; });
  controller.start(true); await finished(controller); assert.match(controller.error, /已变化/);
  assert.equal(api.calls.some(c => c.path.endsWith('/uploads')), false);
});
test('restore error is separate from upload success and cancellation stays busy until tool exits', async () => {
  const { session, port } = await setup(); const api = mock(port); port.failRestore = true;
  const controller = new HardwareController(session, source, 'http://mock/api', () => {}, api.request, () => new Promise(r => setTimeout(r, 1)));
  await controller.refresh(); controller.configure('esp32', 'COM-MOCK'); controller.start(true); await finished(controller);
  assert.equal(controller.job?.state, 'succeeded'); assert.match(controller.restoreError, /restore failed/);
  api.setUploadState('running'); controller.start(true);
  while (controller.snapshot().job?.kind !== 'upload' || controller.snapshot().job?.state !== 'running') await new Promise(r => setTimeout(r, 0));
  await controller.cancel(); assert.equal(controller.busy, true); assert.equal(controller.job?.state, 'cancelling');
  await finished(controller); assert.equal(controller.job?.state, 'cancelled');
});

test('upload preflight reports missing or stale selections and preserves generation and busy failures', async () => {
  const session = new HardwareSession();
  const api = mock(new Port());
  const current = source();
  const hardware = new HardwareController(session, () => current, 'http://mock/api', () => {}, api.request);
  await hardware.refresh();
  hardware.configure('esp32', 'COM-MOCK');
  const cases: [() => void, RegExp][] = [
    [() => { current.deviceId = null; }, /主板未选择/],
    [() => { current.deviceId = 'arduinoEsp32'; hardware.profileId = ''; }, /当前主控的 Profile/],
    [() => { hardware.profileId = 'removed-profile'; }, /Profile 已失效/],
    [() => { hardware.profileId = 'esp32'; hardware.portId = ''; }, /串口未选择/],
    [() => { hardware.portId = 'removed-port'; }, /烧录端口已失效/],
    [() => { hardware.portId = 'COM-MOCK'; current.generationError = '代码生成失败：测试积木'; }, /代码生成失败：测试积木/],
    [() => { current.generationError = ''; hardware.setMutationGuard(() => '正在切换项目'); }, /正在切换项目/],
    [() => { hardware.setMutationGuard(() => ''); hardware.busy = true; }, /硬件作业仍在进行/],
    [() => { hardware.busy = false; session.portId = 'still-owned'; session.status = 'error'; }, /串口仍被持有/],
  ];
  hardware.error = 'previous job error';
  for (const [change, expected] of cases) {
    change();
    assert.throws(() => hardware.start(true), expected);
    assert.equal(hardware.error, 'previous job error');
    assert.equal(api.calls.some(call => call.body !== undefined), false);
  }
});

test('selection prompts precede Link checks and require an explicit port for compile-only with existing source', async () => {
  const current = source(), api = mock(new Port());
  const hardware = new HardwareController(new HardwareSession(), () => current, 'http://mock/api', () => {}, api.request);
  await hardware.refresh();
  const prompts: string[] = []; hardware.setSelectionPrompt(message => prompts.push(message));
  let linkChecks = 0;
  hardware.setLinkGuard({ reason: 'offline', ensureReady: async () => { linkChecks++; throw new Error('offline'); }, subscribe: () => () => {} });
  current.deviceId = null;
  assert.throws(() => hardware.start(false), /主板未选择；串口未选择/);
  assert.throws(() => hardware.start(true), /主板未选择；串口未选择/);
  current.deviceId = 'arduinoEsp32';
  assert.throws(() => hardware.start(true), /串口未选择/);
  assert.deepEqual(prompts, ['主板未选择；串口未选择', '主板未选择；串口未选择', '串口未选择']); assert.equal(linkChecks, 0);
  assert.equal(api.calls.some(call => call.body !== undefined), false);
  const compiled = new HardwareController(new HardwareSession(), () => current, 'http://mock/api', () => {}, api.request);
  await compiled.refresh(); current.programming = true;
  assert.equal(compiled.startDisabledReason(false), '串口未选择'); assert.throws(()=>compiled.start(false),/串口未选择/);compiled.configure('esp32','COM-MOCK');assert.equal(compiled.startDisabledReason(false),'');
  compiled.start(false); await finished(compiled);
  assert.deepEqual(api.calls.filter(call => call.body !== undefined).map(call => call.path), ['/api/builds']);
  assert.equal(current.programming, true); assert.equal(compiled.portId, 'COM-MOCK');
});

test('mode changes retain the exact active port, OS override and Profile without close, scan, replacement or code changes', async () => {
  const { session, port, id } = await setup(), current = source(), api = mock(port);
  const hardware = new HardwareController(session, () => current, 'http://mock/api', () => {}, api.request);
  await hardware.refresh(); hardware.configure('esp32', 'COM-MOCK');
  let stops = 0, mode = false;
  const device = { deviceId: current.deviceId }, code = { isCodeEditorLocked: false, codeEditorValue: current.code };
  const socket = new NativeSerialSocket(hardware, () => true, () => controls.transitioning);
  const vm = { stopAll() { stops++; }, loadProject() { throw new Error('mode switch must not load a project'); },
    runtime: { isRealtimeMode: () => mode, setRealtimeMode(value: boolean) { mode = value; current.programming = value; }, getDevice: () => device } };
  const controls = new ModeController(vm, () => ({ getState: () => ({ scratchGui: { code } }) }), () => '', () => {}, next => {
    if (next === 'programming') return '';
    try { hardware.requireSelection(true); return ''; } catch (error) { return String(error); }
  });
  const before = { id: session.sessionId, ports: session.ports, options: session.options, code: code.codeEditorValue, profile: hardware.profileId, os: hardware.portId, socket };
  const oldWindow = globalThis.window; (globalThis as any).window = { dispatchEvent() {} };
  try {
    await controls.chooseMode('programming'); await controls.chooseMode('upload'); await controls.chooseMode('upload');
    assert.equal(stops, 2); assert.equal(controls.error, ''); assert.equal(session.sessionId, before.id);
    assert.equal(session.portId, id); assert.equal(session.status, 'open'); assert.equal(port.opens, 1); assert.equal(port.closes, 0);
    assert.deepEqual(session.ports, before.ports); assert.equal(session.options, before.options); assert.equal(code.codeEditorValue, before.code);
    assert.equal(hardware.profileId, before.profile); assert.equal(hardware.portId, before.os); assert.equal(socket, before.socket);
  } finally { (globalThis as any).window = oldWindow; await session.close(); }
});

test('a selected profile and OS port retain their identity while unavailable tooling is diagnosed and then recovers', async () => {
  const api = mock(new Port()), current = source();
  let compileAvailable = false, uploadAvailable = true;
  const request: typeof fetch = async (url, init) => {
    const response = await api.request(url, init);
    if (!String(url).endsWith('/capabilities')) return response;
    const data = await response.json();
    Object.assign(data.profiles[0], { compileAvailable, uploadAvailable,
      ...(!compileAvailable ? { reason: 'No toolchain configured for this profile.' } : {}) });
    return Response.json(data);
  };
  const hardware = new HardwareController(new HardwareSession(), () => current, 'http://mock/api', () => {}, request, async () => {});
  await hardware.refresh();
  hardware.configure('esp32', 'COM-MOCK');
  assert.throws(() => hardware.start(true), error => error instanceof Error &&
    error.message.includes('尚未配置本机工具链') && error.message.includes('No toolchain configured for this profile.'));
  assert.equal(hardware.profileId, 'esp32'); assert.equal(hardware.portId, 'COM-MOCK');
  assert.equal(api.calls.some(call => call.body !== undefined), false);
  compileAvailable = true; uploadAvailable = false;
  await hardware.refresh();
  assert.throws(() => hardware.start(true), /上传工具不可用/);
  uploadAvailable = true;
  await hardware.refresh();
  assert.equal(hardware.profileId, 'esp32'); assert.equal(hardware.portId, 'COM-MOCK');
  assert.equal(api.calls.some(call => call.body !== undefined), false);
  hardware.start(true);
  await finished(hardware);
  assert.equal(hardware.job?.state, 'succeeded');
  assert.equal(hardware.error, '');
});

// Strategy tests use the real pure resolver, with explicit native execution doubles.
async function webFixture(open=false){
  const {MindplusWebToolchain,resourceIdentity,sha256}=await import('../../../packages/mindplus-web-toolchain/index.mjs');
  const state=await setup(open),current=source();current.deviceId='arduinoUno';
  const code=new TextEncoder().encode(current.code),data=new TextEncoder().encode('{"raw":true}');
  current.webSource={resourceId:'dev-DFRobot-arduinoUno@0.0.7'};
  current.webProgram={documentId:String(current.documentId),editVersion:current.editVersion,activePageId:'project',mode:'upload',board:resourceIdentity('upload','device',current.webSource.resourceId)!,modules:[],menus:[],entryPath:'tmp_upload.ino',files:[{path:'tmp_upload.ino',bytes:code,sha256:await sha256(code)},{path:'capture/raw.json',bytes:data,sha256:await sha256(data)}],projectAssets:[]};
  const instanceId='11111111-1111-4111-8111-111111111111',events:string[]=[],operations:any[]=[];
  const client:any={capabilities:{instanceId},clientId:'22222222-2222-4222-8222-222222222222',async connect(){events.push('connect');return this;},async reconnect(){return this;},getOperations:()=>operations};
  const resolver=new MindplusWebToolchain({bridge:client}),hooks:{prepare?:()=>Promise<void>;compile?:()=>Promise<void>;unknown?:boolean}={};
  const hardware=new HardwareController(state.session,()=>current,'http://mock/api',()=>events.push('stop'),async()=>new Response(JSON.stringify({supported:false})),()=>new Promise(resolve=>setTimeout(resolve,1)),{create:session=>({client,tool:{
    resolve:snapshot=>resolver.resolve(snapshot),prepare:async()=>{events.push('prepare');await hooks.prepare?.();return{}as any;},compile:async()=>{events.push('compile');await hooks.compile?.();return{}as any;},
    upload:async(_ticket,port)=>{events.push('release');const token=await session.releaseForUpload(port);events.push('upload');if(hooks.unknown){const op:any={confirmed:false,state:'unknown',requestKey:'original-key',events:[],subscribe:()=>()=>{},reconcile:async()=>op,cancel:async()=>op};operations.push(op);throw new Error('response unknown');}await session.restoreAfterUpload(token,port);events.push('restored');}
  }})});
  hardware.setLinkGuard({instanceId,reason:'',ensureReady:async()=>{},subscribe:()=>()=>{}});hardware.ports=[{portId:'COM3',displayName:'COM3'}];hardware.configure('','COM3');
  return {...state,current,events,operations,hooks,hardware};
}
async function webUntil(predicate:()=>boolean){const end=Date.now()+3000;while(!predicate()){if(Date.now()>end)throw Error('web state timeout');await new Promise(resolve=>setTimeout(resolve,2));}}
test('web strategy uses exact resolver and shared session without inventing legacy Profile/buildId',async()=>{
  const f=await webFixture(true);try{f.hardware.start(true);await finished(f.hardware);assert.equal(f.hardware.error,'');assert.deepEqual(f.events,['connect','prepare','compile','release','stop','upload','restored']);assert.equal(f.port.closes,1);assert.equal(f.port.opens,2);assert.equal(f.hardware.snapshot().profileId,'');assert.deepEqual(f.hardware.snapshot().profiles,[]);assert.equal(f.hardware.job,null);assert.equal(f.hardware.snapshot().web?.state,'succeeded');}finally{await f.session.close();}
});
test('web strategy invalidates equal-code actual byte changes during prepare',async()=>{
  const f=await webFixture();f.hooks.prepare=async()=>{f.current.webProgram!.files[1]!.bytes[0]^=1;};f.hardware.start(false);await finished(f.hardware);assert.match(f.hardware.error,/完整输入|实例已变化/);assert.deepEqual(f.events,['connect','prepare']);assert.equal(f.hardware.job,null);
});
test('web strategy detects same OS path with replaced session selection generation',async()=>{
  const f=await webFixture(true);try{f.hooks.compile=async()=>{await f.session.close();await f.session.open(f.id,defaultSerialOptions);};f.hardware.start(true);await finished(f.hardware);assert.match(f.hardware.error,/串口选择|实例已变化/);assert.ok(!f.events.includes('upload'));assert.equal(f.hardware.portId,'COM3');}finally{await f.session.close();}
});
test('web unknown upload keeps busy and restores only after original operation confirms terminal',async()=>{
  const f=await webFixture(true);try{f.hooks.unknown=true;f.hardware.start(true);await webUntil(()=>f.hardware.snapshot().web?.state==='unknown');assert.equal(f.hardware.busy,true);assert.equal(f.port.opens,1);assert.equal(f.port.closes,1);assert.equal(f.hardware.job,null);f.operations[0].confirmed=true;f.operations[0].state='failed';await finished(f.hardware);assert.match(f.hardware.error,/response unknown/);assert.equal(f.port.opens,2);assert.equal(f.port.closes,1);assert.equal(f.hardware.snapshot().web?.state,'failed');assert.equal(f.operations.length,1);}finally{await f.session.close();}
});
