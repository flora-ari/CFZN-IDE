import type { Pin, WebRuntimePorts as AbiRuntimePorts } from '../../../../../packages/mindplus-web-abi/index.d.ts';
import type { GenerationOwner } from './implementation-registry.ts';
import { compareCardVersion } from './selector.ts';

export type WebPhase = 'definition' | 'menu' | 'generation' | 'run' | 'connect' | 'save';
export interface RuntimeMemberPort {
  readonly introduced: string;
  readonly phases: readonly WebPhase[];
  readonly receiver: unknown;
  readonly invoke?: (...args: any[]) => unknown;
  readonly read?: () => unknown;
}
export interface RuntimePortContext {
  readonly owner: GenerationOwner;
  readonly runtime: any;
  readonly sourceBoard: () => { resourceId: string; device: object } | null;
  readonly boardPins: (feature: string, sourceDevice: object) => readonly Pin[];
  /** Registered real member ports; absent capabilities are errors, not stubs. */
  readonly members?: Readonly<Record<string, RuntimeMemberPort>>;
}
const readPhases: readonly WebPhase[] = ['definition', 'menu', 'generation', 'run', 'connect', 'save'];

/** No serial object or host process is created by construction of these ports. */
export class RuntimePorts implements AbiRuntimePorts {
  private context: RuntimePortContext;
  private phase: WebPhase = 'definition';
  private closed = false;
  private subscriptions: (() => void)[] = [];
  private members: Record<string, RuntimeMemberPort>;
  constructor(context: RuntimePortContext) {
    this.context = context;
    const runtime = context.runtime;
    this.members = { ...context.members };
    const define = (name: string, port: RuntimeMemberPort) => { if (Object.hasOwn(this.members, name)) throw new Error('运行端口重复定义：' + name); this.members[name] = port; };
    for (const name of ['on', 'once']) if (typeof runtime[name] === 'function' && typeof runtime.removeListener === 'function') define(name, {
      introduced: '0.0.1', phases: readPhases, receiver: runtime,
      invoke: (event: unknown, listener: unknown) => {
        if (typeof listener !== 'function') throw new Error('扩展事件监听器不是函数。');
        runtime[name](event, listener); this.subscriptions.push(() => runtime.removeListener(event, listener));
        return runtime;
      },
    });
    for (const name of ['off', 'removeListener']) if (typeof runtime[name] === 'function') define(name, { introduced: '0.0.1', phases: readPhases, receiver: runtime, invoke: runtime[name] });
    for (const name of ['emit', 'startHats', 'extensionStartHats']) if (typeof runtime[name] === 'function') define(name, { introduced: '0.0.1', phases: ['run', 'connect'], receiver: runtime, invoke: runtime[name] });
    for (const name of ['getTargetForStage', 'getEditingTarget', 'getTargetById']) if (typeof runtime[name] === 'function') define(name, { introduced: '0.0.1', phases: readPhases, receiver: runtime, invoke: runtime[name] });
    for (const name of ['targets', 'renderer', 'ioDevices']) if (name in runtime) define(name, { introduced: '0.0.1', phases: readPhases, receiver: runtime, read: () => runtime[name] });
    define('constructor', { introduced: '0.0.1', phases: readPhases, receiver: runtime, read: () => runtime.constructor });
    define('getCurrentDeviceId', { introduced: '0.0.1', phases: readPhases, receiver: this, invoke: () => this.getCurrentDeviceId() });
    define('getDevice', { introduced: '0.0.1', phases: readPhases, receiver: this, invoke: () => this.getDevice() });
    define('getBoardPinsByType', { introduced: '0.0.2', phases: readPhases, receiver: this, invoke: (feature: string, device?: object) => this.getBoardPinsByType(feature, device) });
  }
  setPhase(phase: WebPhase) { this.guard(); this.phase = phase; }
  private guard() { if (this.closed || !this.context.owner.isCurrent()) throw new Error('扩展运行端口的工程代次已失效。'); }
  getCurrentDeviceId() { this.guard(); const board = this.context.sourceBoard(); if (!board) return ''; const index = board.resourceId.lastIndexOf('@'); if (index < 1) throw new Error('原主控资源缺少精确版本身份。'); return board.resourceId.slice(0,index); }
  getDevice() { this.guard(); return this.context.sourceBoard()?.device ?? null; }
  getBoardPinsByType(feature: string, sourceDevice?: object) {
    this.guard(); const device = sourceDevice ?? this.getDevice();
    if (!device) throw new Error('原网页主控尚未绑定，无法读取引脚。');
    return this.context.boardPins(feature, device);
  }
  resolveMember(name: string, packageRuntimeVersion: string): unknown {
    this.guard(); const port = this.members[name];
    if (!port) throw new Error('尚未实现原网页运行端口：' + name);
    if (compareCardVersion(packageRuntimeVersion, port.introduced) < 0) throw new Error(`包声明的 runtimeVersion ${packageRuntimeVersion} 尚未提供 ${name}。`);
    const allowed = () => { this.guard(); if (!port.phases.includes(this.phase)) throw new Error(`扩展在 ${this.phase} 阶段不能调用 ${name}。`); };
    if (port.invoke) return (...args: unknown[]) => { allowed(); return port.invoke!.apply(port.receiver, args); };
    if (port.read) { allowed(); return port.read.call(port.receiver); }
    throw new Error('原网页运行端口未提供实际实现：' + name);
  }
  dispose() { if (this.closed) return; this.closed = true; for (const stop of this.subscriptions.splice(0).reverse()) stop(); }
}
