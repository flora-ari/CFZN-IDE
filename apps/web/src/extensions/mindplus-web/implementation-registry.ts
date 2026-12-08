import type { PackageIdentity, TrustedFactory as TrustedModuleFactory, PackageHandle as WebPackageHandle, WebRuntimePorts, constructPackage } from '../../../../../packages/mindplus-web-abi/index.d.ts';
import type { PackageEntry } from './types.ts';
import webTrees from '../../../../../packages/mindplus-web-toolchain/tree-ledger.json' with {type:'json'};

export interface ReviewedWebImplementation {
  readonly source: PackageEntry;
  readonly factory: TrustedModuleFactory;
  readonly adapter: { construct: typeof constructPackage };
  readonly capabilities: { readonly definition: true; readonly cpp: boolean; readonly realtime: boolean };
  readonly evidence: readonly string[];
}
export interface GenerationOwner { readonly generation: number; isCurrent(): boolean }
export const identityKey = (identity: PackageIdentity) => JSON.stringify([identity.mode, identity.resourceId, identity.configSha256, identity.mainSha256]);
export function packageIdentity(source: PackageEntry): PackageIdentity {
  if (!source.config || !source.main) throw new Error('该精确版本尚未供应代码：' + source.resourceId);
  return Object.freeze({ mode: source.mode, resourceId: source.resourceId, mainSha256: source.main.sha256, configSha256: source.config.sha256 });
}
function assertOwner(owner: GenerationOwner) { if (!owner.isCurrent()) throw new Error('网页扩展所属的工程代次已失效。'); }

/** Only controller-approved real factories are inserted. No fallback constructor. */
export class ImplementationRegistry {
  private entries = new Map<string, ReviewedWebImplementation>();
  constructor(entries: readonly ReviewedWebImplementation[]) {
    for (const entry of entries) {
      const identity = packageIdentity(entry.source), key = identityKey(identity);
      if (key !== identityKey(entry.factory.identity) || !entry.capabilities.definition || !entry.evidence.length || this.entries.has(key)) throw new Error('网页受审实现身份或证据不符：' + entry.source.resourceId);
      this.entries.set(key, Object.freeze({ ...entry, capabilities: Object.freeze({ ...entry.capabilities }), evidence: Object.freeze([...entry.evidence]) }));
    }
  }
  resolve(identity: PackageIdentity): ReviewedWebImplementation {
    const entry = this.entries.get(identityKey(identity));
    if (!entry) throw new Error('尚无匹配原始版本及摘要的受审实现：' + identity.resourceId);
    return entry;
  }
  find(mode: PackageIdentity['mode'], resourceId: string): ReviewedWebImplementation {
    const entries = [...this.entries.values()].filter(entry => entry.source.mode === mode && entry.source.resourceId === resourceId);
    if (entries.length !== 1) throw new Error('原资源版本不存在或存在不同来源，不能静默选择：' + resourceId);
    return entries[0]!;
  }
  list() { return Object.freeze([...this.entries.values()]); }
  construct(identity: PackageIdentity, ports: WebRuntimePorts, owner: GenerationOwner, locale: string): WebPackageHandle {
    assertOwner(owner); const entry = this.resolve(identity);
    const handle = entry.adapter.construct(entry.factory, ports, identity.resourceId, locale);
    if (identityKey(handle.identity) !== identityKey(identity) || identityKey(handle.definition.sourceIdentity) !== identityKey(identity)) {
      void handle.dispose(); throw new Error('实际包实例身份与受审来源不符。');
    }
    if (!owner.isCurrent()) { void handle.dispose(); assertOwner(owner); }
    return handle;
  }
}

/** Four independently exercised exact identities. Supply of other source bytes
 * is deliberately not interpreted as permission/capability to execute them. */
export const reviewedWebPackages = Object.freeze([
  {mode:'upload',resourceId:'dev-DFRobot-arduinoUno@0.0.7',hostDeviceId:'arduinoUno',configSha256:'5a987a6e2e4ffdc90e03682806b651d71fd50b2127ea537b64fa68b6aa13390a',mainSha256:'9a4d36443ae75d929f8d9e30dcd56a38b17a48cfbd85442887753db524f283b6'},
  {mode:'upload',resourceId:'dev-DFRobot-firebeetleEsp32E@0.0.7',hostDeviceId:'firebeetleEsp32E',configSha256:'5d6ba55db646d689b68c9dbdf47f410c89034266b5db0bad414e98c85f9f1f93',mainSha256:'c762c960e9d9ebc81c8832c1e62adb2b538a199f85f3d7a0eaec7510f176f4ae'},
  {mode:'upload',resourceId:'ext-DFRobot-DFR0027@0.0.3',hostDeviceId:null,configSha256:'c9b6cb6b53c40268679abd5b7d5d194d49206a8f0d82d803b8a0d867e8270992',mainSha256:'6fbf2fa1c1a301f527aac455eb808843f685ae11a09370d4818cfa1061bfb6c8'},
  {mode:'realtime',resourceId:'dev-DFRobot-arduinoUno@0.0.3',hostDeviceId:'arduinoUno',configSha256:'84d64af06f5a7ebae8a44a4f93eb67f5856131762413898e45e9fa68c3140137',mainSha256:'be180caa01e804213948449beee57c2dcd5f47d60a2c43d10276e2f0c06015ee'},
] as const);
export function reviewedWebIdentity(mode: PackageIdentity['mode'], resourceId: string) { return reviewedWebPackages.find(entry=>entry.mode===mode&&entry.resourceId===resourceId); }
export function reviewedWebMember(mode:PackageIdentity['mode'],resourceId:string,path:string) {
  if(!reviewedWebIdentity(mode,resourceId))return undefined;
  return webTrees.trees.find(tree=>tree.mode===mode&&tree.resourceId===resourceId)?.members.find(member=>member.path===path);
}
