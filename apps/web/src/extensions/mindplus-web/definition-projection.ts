import type { PackageIdentity, PackageHandle as WebPackageHandle } from '../../../../../packages/mindplus-web-abi/index.d.ts';
import { identityKey } from './implementation-registry.ts';

export interface NativeBlockBinding {
  readonly categoryIndex: number; readonly localOpcode: string;
  readonly sourceOpcode: string; readonly nativeOpcode: string; readonly localMethod: string;
  readonly sourceInfo: Readonly<Record<string, any>>;
}
export interface NativeCategoryProjection {
  readonly id: string; readonly categoryIndex: number;
  readonly info: Readonly<Record<string, any>>;
  readonly methods: Readonly<Record<string, (...args: any[]) => unknown>>;
  readonly blocks: readonly NativeBlockBinding[];
}
export interface NativeDefinitionProjection {
  readonly identity: PackageIdentity; readonly categories: readonly NativeCategoryProjection[];
  readonly blocks: readonly NativeBlockBinding[];
}
export class WebProjectionError extends Error {
  readonly resourceId: string; readonly member: string;
  constructor(identity: PackageIdentity, member: string, message: string) { super(`${identity.resourceId} / ${member}：${message}`); this.resourceId = identity.resourceId; this.member = member; }
}
const object = (value: unknown): value is Record<string, any> => !!value && typeof value === 'object' && !Array.isArray(value);
export function safeCategory(identity: PackageIdentity, categoryIndex: number) {
  if (!Number.isSafeInteger(categoryIndex) || categoryIndex < 0) throw new Error('原类别序号无效。');
  return 'C' + Array.from(new TextEncoder().encode(JSON.stringify([identity.mode, identity.resourceId, identity.mainSha256, categoryIndex])), value => value.toString(16).padStart(2, '0')).join('');
}
export function decodeCategory(value: string) {
  if (!/^C(?:[a-f0-9]{2})+$/.test(value)) throw new Error('不是本站的可逆网页类别ID。');
  const parts: unknown = JSON.parse(new TextDecoder('utf-8', {fatal:true}).decode(Uint8Array.from(value.slice(1).match(/../g)!, value => parseInt(value, 16))));
  if (!Array.isArray(parts) || parts.length !== 4 || !['upload','realtime'].includes(parts[0]) || typeof parts[1] !== 'string' || !/^[a-f0-9]{64}$/.test(parts[2]) || !Number.isSafeInteger(parts[3]) || parts[3] < 0) throw new Error('网页类别的身份编码无效。');
  return Object.freeze({ mode: parts[0] as PackageIdentity['mode'], resourceId: parts[1] as string, mainSha256: parts[2] as string, categoryIndex: parts[3] as number });
}
/** No registration side effects; native registration verifies the actual result. */
export function projectDefinition(handle: WebPackageHandle): NativeDefinitionProjection {
  const identity = handle.identity;
  if (identityKey(identity) !== identityKey(handle.definition.sourceIdentity)) throw new WebProjectionError(identity, 'getInfo', '定义来源身份不符');
  const allBlocks: NativeBlockBinding[] = [], seenSource = new Set<string>(), seenNative = new Set<string>();
  const rawInfo = handle.object.getInfo(), sourceCategories = Array.isArray(rawInfo) ? rawInfo : [rawInfo];
  const categories = sourceCategories.map((category, categoryIndex): NativeCategoryProjection => {
    if (!object(category) || !Array.isArray(category.blocks)) throw new WebProjectionError(identity, 'getInfo', '类别缺少真实blocks数组');
    const id = safeCategory(identity, categoryIndex), methods: Record<string, (...args: any[]) => unknown> = Object.create(null);
    const bindings: NativeBlockBinding[] = [];
    const blocks = category.blocks.map((block: unknown): unknown => {
      if (block === '---') return block;
      if (!object(block) || typeof block.opcode !== 'string' || !block.opcode) throw new WebProjectionError(identity, 'block', '原特殊定义尚未映射，不能丢弃后注册');
      const type = block.blockType;
      if (!['command','reporter','Boolean','hat','event','conditional','loop'].includes(type)) throw new WebProjectionError(identity, block.opcode, '尚未投影原blockType：' + String(type));
      for (const key of ['submenuId','placeInMore','customFieldTypes']) if (block[key] !== undefined) throw new WebProjectionError(identity, block.opcode + '.' + key, '该特殊元信息尚未有对应原生投影');
      if (block.inputsInline === false) throw new WebProjectionError(identity, block.opcode + '.inputsInline', '原生默认横排与源布局不等价');
      // The fixed webpage manager injects the full resourceId then prefixes its
      // declared local opcode. Read original declarations, never backend's
      // historical candidate category IDs. Native types are verified later.
      const mapping = {sourceOpcode:identity.resourceId+'_'+block.opcode,localMethod:block.codeFunc??block.func??block.opcode};
      if (typeof mapping.localMethod !== 'string') throw new WebProjectionError(identity,block.opcode,'原生成/执行方法名不是字符串');
      // Native _sanitizeID only changes these XML-sensitive symbols. Refuse
      // them rather than silently create a different local method/type.
      if (/[<"&]/.test(block.opcode)) throw new WebProjectionError(identity, block.opcode, '原opcode包含会被native sanitize改变的字符');
      const nativeOpcode = id + '_' + block.opcode;
      if (seenSource.has(mapping.sourceOpcode) || seenNative.has(nativeOpcode)) throw new WebProjectionError(identity, block.opcode, '原或本地opcode发生碰撞');
      seenSource.add(mapping.sourceOpcode); seenNative.add(nativeOpcode);
      const binding = Object.freeze({categoryIndex,localOpcode:block.opcode,sourceOpcode:mapping.sourceOpcode,nativeOpcode,localMethod:mapping.localMethod,sourceInfo:Object.freeze({...block})});
      bindings.push(binding); allBlocks.push(binding);
      const method = 'block' + bindings.length;
      methods[method] = (args: object, util: object, realBlockInfo: unknown) => {
        if (binding.sourceInfo.isDynamic) {
          if (!object(realBlockInfo)) throw new WebProjectionError(identity,block.opcode,'原动态blockInfo缺失');
          return handle.callPrimitive(mapping.localMethod,args,util,{...realBlockInfo,opcode:binding.localOpcode,func:binding.sourceInfo.func,codeFunc:binding.sourceInfo.codeFunc});
        }
        return handle.callPrimitive(mapping.localMethod,args,util,binding.sourceInfo);
      };
      // Upload hats describe generated entry/event functions, not a realtime
      // predicate for the native scheduler to poll on every frame.
      return { ...block, ...(identity.mode==='upload'&&(type==='hat'||type==='event')?{blockType:'event',isEdgeActivated:false}:{}), func: method, arguments: object(block.arguments) ? Object.fromEntries(Object.entries(block.arguments).map(([name, value]) => [name, object(value) ? {...value} : value])) : block.arguments };
    });
    const menus: Record<string, unknown> = {};
    for (const [name, rawMenu] of Object.entries(category.menus ?? {})) {
      const definition = Array.isArray(rawMenu) ? {items:rawMenu} : object(rawMenu) ? {...rawMenu} : {items:rawMenu};
      const items = definition.items;
      if (typeof items === 'string' || typeof items === 'function') {
        const method = 'menu' + Object.keys(methods).length;
        const callback = typeof items === 'function' ? items : (handle.object as unknown as Record<string, unknown>)[items];
        if (typeof callback !== 'function') throw new WebProjectionError(identity, name, '原动态菜单方法不存在');
        methods[method] = (...args: unknown[]) => callback.apply(handle.object, args);
        definition.items = method;
      } else if (!Array.isArray(items)) throw new WebProjectionError(identity, name, '原菜单items不是已支持的列表或回调');
      menus[name] = definition;
    }
    for (const key of ['customFieldTypes','submenu','groups']) if (category[key] !== undefined) throw new WebProjectionError(identity, key, '原特殊类别元信息尚未完成外部投影');
    return Object.freeze({id,categoryIndex,info:Object.freeze({...category,id,blocks,menus}),methods:Object.freeze(methods),blocks:Object.freeze(bindings)});
  });
  return Object.freeze({identity,categories:Object.freeze(categories),blocks:Object.freeze(allBlocks)});
}
