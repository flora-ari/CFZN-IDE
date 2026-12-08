import type { GenerationOwner } from './implementation-registry.ts';
import { identityKey } from './implementation-registry.ts';
import type { NativeDefinitionProjection, NativeCategoryProjection } from './definition-projection.ts';
import {projectWebFields,type WebShadowMapping} from './fields.ts';

export interface NativeRegistrationPorts {
  readonly vm: any; getBlockly(): any;
  waitUntil?(condition: () => boolean, message: string): Promise<void>;
}
export interface RegisteredCategory {
  readonly id: string; readonly serviceName: string; readonly nativeOpcodes: readonly string[];
  readonly menuTypes: Readonly<Record<string, string>>;
  readonly shadows:readonly WebShadowMapping[];
}
function mutableInfo(value: any): any {
  if (Array.isArray(value)) return value.map(mutableInfo);
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, mutableInfo(item)]));
  return value;
}
async function waitUntil(condition: () => boolean, message: string) {
  const deadline = Date.now() + 10000;
  while (Date.now() < deadline) { if (condition()) return; await new Promise(resolve => setTimeout(resolve, 20)); }
  throw new Error(message);
}

/** Calls existing instance APIs. It never replaces a VM method or factory. */
export class NativeRegistration {
  private ports: NativeRegistrationPorts;
  private active = new Map<string, { identity: string; owner: GenerationOwner; service: string; proxy: object; revoke():void; category?: any; references: {table:Record<string,unknown>;key:string;value:unknown}[] }>();
  private knownTypes = new Map<string, string>();
  constructor(ports: NativeRegistrationPorts) { this.ports = ports; }
  async register(projection: NativeDefinitionProjection, owner: GenerationOwner) {
    const { vm } = this.ports, manager = vm.extensionManager, runtime = vm.runtime, identity = identityKey(projection.identity), installed: RegisteredCategory[] = [];
    if (typeof manager._registerInternalExtension !== 'function' || typeof manager.unloadExtension !== 'function' || typeof runtime.addScratchExtension !== 'function') throw new Error('固定原VM的外部注册接口不可用。');
    const current = () => { if (!owner.isCurrent()) throw new Error('原生网页扩展注册的工程代次已变化。'); };
    current();
    for (const category of projection.categories) {
      if (this.active.has(category.id) || manager._loadedExtensions.has(category.id)) throw new Error('网页类别已被当前工程占用：' + category.id);
      for (const block of category.blocks) {
        const existing = this.ports.getBlockly()?.Blocks[block.nativeOpcode] || runtime.getOpcodeFunction(block.nativeOpcode);
        if (existing && this.knownTypes.get(block.nativeOpcode) !== identity) throw new Error('网页积木与其它定义冲突：' + block.nativeOpcode);
      }
    }
    const unregister = () => {
      const owned = [...installed].reverse().flatMap(item => {
        const own = this.active.get(item.id); if (!own || own.owner !== owner || own.service !== item.serviceName) return [];
        // Validate every member before mutating even the first category.
        if (!own.category || runtime._blockInfo.filter((value:any)=>value===own.category).length!==1 || runtime._blockInfo.filter((value:any)=>value.id===item.id).length!==1 || runtime._loadedScratchExtensions.filter((value:any)=>value===item.id).length!==1 || manager._loadedExtensions.get(item.id)!==own.service) throw new Error('原生网页类别的卸载所有权已变化：'+item.id);
        return [{item,own}];
      });
      for(const {item,own} of owned){
        // Frozen narrow workaround: move only this exact object to the tail,
        // then immediately invoke the original string API without an event or
        // await between them. All other category objects retain their order.
        const at=runtime._blockInfo.indexOf(own.category);
        runtime._blockInfo.splice(at,1); runtime._blockInfo.push(own.category);
        manager.unloadExtension(item.id);
        if(runtime._blockInfo.includes(own.category)||runtime._loadedScratchExtensions.includes(item.id)||manager._loadedExtensions.get(item.id)===own.service) throw new Error('原生网页类别未按预期卸载：'+item.id);
        for(const reference of own.references)if(reference.table[reference.key]===reference.value)delete reference.table[reference.key];
        own.revoke();own.category=undefined;own.references.length=0;
        if(this.active.get(item.id)===own)this.active.delete(item.id);
      }
    };
    try {
      for (const category of projection.categories) {
        current();
        const fields=projectWebFields(this.ports.getBlockly(),category.id,category.info.blocks);
        const nativeInfo={...category.info,blocks:fields.blocks,customFieldTypes:fields.customFieldTypes};
        // Original central dispatch is private. Its service may retain this
        // small shell after the normal unload API. It must never retain a live
        // source provider/definition after revocation.
        const slot:{category:NativeCategoryProjection|null;info:any}={category,info:nativeInfo};
        const live=()=>{if(!slot.category||!owner.isCurrent())throw new Error('原网页扩展proxy已撤销或工程代次已变化。');return slot.category;};
        const proxy=Object.assign(Object.create(null),{EXTENSION_ID:category.id,getInfo:()=>{live();return [mutableInfo(slot.info)];}});
        for(const name of Object.keys(category.methods))proxy[name]=(...args:unknown[])=>live().methods[name]!(...args);
        const revoke=()=>{slot.category=null;slot.info=null;for(const name of Object.keys(proxy))if(name!=='EXTENSION_ID'&&name!=='getInfo')delete proxy[name];};
        const expectedService=`extension_${manager.nextExtensionWorker}_${category.id}`;
        let service:string;
        try{service=manager._registerInternalExtension(proxy);}catch(error){revoke();throw error;}
        if(service!==expectedService){revoke();throw new Error('原生dispatch注册实例与预期不符。');}
        const own={identity,owner,service,proxy,revoke,category:undefined as any,references:[] as {table:Record<string,unknown>;key:string;value:unknown}[]};
        this.active.set(category.id,own); manager._loadedExtensions.set(category.id,service); runtime.addScratchExtension(category.id);
        const item: RegisteredCategory = {id:category.id,serviceName:service,nativeOpcodes:category.blocks.map(block=>block.nativeOpcode),menuTypes:{},shadows:fields.shadows};
        installed.push(item);
        await (this.ports.waitUntil ?? waitUntil)(() => {
          const info = runtime._blockInfo.find((value: any) => value.id === category.id);
          if (!info) return false;
          if(own.category&&own.category!==info)throw new Error('原生网页类别对象在注册期间被替换。');
          own.category=info;
          for(const name of['_primitives','_hats','_monitorBlockInfo','monitorBlockInfo']){
            const table=runtime[name];if(!table||typeof table!=='object'||table instanceof Map)continue;
            for(const block of category.blocks)if(Object.hasOwn(table,block.nativeOpcode)&&!own.references.some(reference=>reference.table===table&&reference.key===block.nativeOpcode))own.references.push({table,key:block.nativeOpcode,value:table[block.nativeOpcode]});
          }
          return category.blocks.every(block => this.registeredBlock(info,category,block.nativeOpcode,projection.identity.mode))&&fields.shadows.every(shadow=>!!this.ports.getBlockly()?.Blocks[shadow.nativeType]);
        }, '网页类别未完整注册定义/执行方法：' + category.id);
        current();
        const info = runtime._blockInfo.find((value: any) => value.id === category.id);
        const menus: Record<string,string> = {};
        for (const [name, menu] of Object.entries(info.menus ?? {}) as [string,any][]) {
          const type = menu.json?.type;
          if (typeof type !== 'string' || !this.ports.getBlockly()?.Blocks[type]) throw new Error('网页菜单shadow未真实注册：' + name);
          menus[name] = type;
        }
        (item as {menuTypes:Readonly<Record<string,string>>}).menuTypes = Object.freeze(menus);
        for (const block of category.blocks) this.knownTypes.set(block.nativeOpcode,identity);
      }
      return Object.freeze({identity:projection.identity,categories:Object.freeze(installed.map(item=>Object.freeze(item))),dispose:unregister});
    } catch (error) {
      try { unregister(); } catch (cleanup) { throw new AggregateError([error,cleanup],'网页扩展注册失败，候选卸载仍需恢复。'); }
      throw error;
    }
  }
  private registeredBlock(info: any, category: NativeCategoryProjection, nativeOpcode: string, mode: 'upload'|'realtime') {
    const block = category.blocks.find(block=>block.nativeOpcode===nativeOpcode)!;
    const actual = info.blocks.find((entry:any)=>entry.json?.type===nativeOpcode);
    if (!actual || actual.info?.opcode!==block.localOpcode || !this.ports.getBlockly()?.Blocks[nativeOpcode]) return false;
    const runtime = this.ports.vm.runtime, type = block.sourceInfo.blockType;
    if (type === 'hat' || type === 'event') return runtime.getIsHat(nativeOpcode);
    return mode !== 'realtime' || typeof runtime.getOpcodeFunction(nativeOpcode) === 'function';
  }
}
