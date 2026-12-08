export interface SnapshotParts {
  project:unknown;editor:{codeMode:'generated'|'manual';manualSource?:string};variableTypes:unknown[];
  modules:unknown[];board:{sourceId:string;deviceId:string;profileId:string;profileIdentitySha256:string|null};
  generator:{id:'ccraft-mindplus-cpp-canonical';version:'1.0.0';definitionSetSha256:string};
}
function closed(value:any,keys:string[],required=keys){if(!value||typeof value!=='object'||Array.isArray(value)||required.some(key=>!Object.hasOwn(value,key))||Object.keys(value).some(key=>!keys.includes(key)))throw new Error('快照子对象结构无效。');}
export function stableJson(value:unknown,compare?:(a:string,b:string)=>number):string {
  if(value===null||typeof value==='string'||typeof value==='boolean')return JSON.stringify(value);
  if(typeof value==='number'){if(!Number.isFinite(value))throw new Error('快照含非有限数。');return JSON.stringify(value);}
  if(Array.isArray(value))return'['+value.map(item=>stableJson(item,compare)).join(',')+']';
  if(typeof value!=='object'||Object.getPrototypeOf(value)!==Object.prototype&&Object.getPrototypeOf(value)!==null)throw new Error('快照只接受纯 JSON。');
  const descriptors=Object.getOwnPropertyDescriptors(value);if(Object.values(descriptors).some(d=>!Object.hasOwn(d,'value')))throw new Error('快照不接受动态属性。');
  return'{'+Object.keys(value).sort(compare).map(key=>JSON.stringify(key)+':'+stableJson(descriptors[key]!.value,compare)).join(',')+'}';
}
export async function contentSha256(bytes:Uint8Array){const hash=await crypto.subtle.digest('SHA-256',bytes as Uint8Array<ArrayBuffer>);return Array.from(new Uint8Array(hash),v=>v.toString(16).padStart(2,'0')).join('');}
export async function cppSnapshot(parts:SnapshotParts){
  // Own the graph before an async hash, and intentionally exclude title, time, port and session tokens.
  const snapshot=structuredClone(parts);
  closed(snapshot,['project','editor','variableTypes','modules','board','generator']);closed(snapshot.editor,['codeMode','manualSource'],['codeMode']);closed(snapshot.board,['sourceId','deviceId','profileId','profileIdentitySha256']);closed(snapshot.generator,['id','version','definitionSetSha256']);
  if(!['generated','manual'].includes(snapshot.editor.codeMode)||snapshot.editor.manualSource!==undefined&&typeof snapshot.editor.manualSource!=='string'||snapshot.editor.codeMode==='manual'&&typeof snapshot.editor.manualSource!=='string'||snapshot.generator.id!=='ccraft-mindplus-cpp-canonical'||snapshot.generator.version!=='1.0.0'||!/^[a-f0-9]{64}$/.test(snapshot.generator.definitionSetSha256)||snapshot.board.profileIdentitySha256!==null&&!/^[a-f0-9]{64}$/.test(snapshot.board.profileIdentitySha256))throw new Error('快照来源身份无效。');
  for(const item of snapshot.modules){closed(item,['sourceId','version','sourceSha256','reviewedRegistryId']);}
  for(const item of snapshot.variableTypes as any[]){closed(item,['source','canonical']);if(item.source!==null)closed(item.source,['targetIndex','variableId','table','declaredType','valueKind']);if(item.canonical!==null)closed(item.canonical,['targetIndex','variableId','kind','typeId']);}
  const value={recipe:'ccraft-cpp-snapshot-v1',project:snapshot.project,editor:snapshot.editor,variableTypes:snapshot.variableTypes,modules:snapshot.modules,board:snapshot.board,generator:snapshot.generator};
  return{snapshot,sha256:await contentSha256(new TextEncoder().encode(stableJson(value)))};
}
export const utf8Compare=(left:string,right:string)=>{
  const a=new TextEncoder().encode(left),b=new TextEncoder().encode(right);for(let i=0;i<Math.min(a.length,b.length);i++)if(a[i]!==b[i])return a[i]!-b[i]!;return a.length-b.length;
};
