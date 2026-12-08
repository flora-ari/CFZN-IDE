import{zipSync}from'fflate';
import{stableJson,contentSha256,cppSnapshot,utf8Compare,type SnapshotParts}from'../compat/cpp/snapshot.ts';
import type{ProgramSuccess,Snapshot}from'../../../../packages/mindplus-codegen/program/index.d.ts';

export interface LibraryBundle {
  id:string;version:string|null;treeSha256:string;
  files:readonly{path:string;content:string;sizeBytes:number;sha256:string}[];
}
export interface EngineTarget {
  instanceId:string;runtimeId:'ccraft-arduino-cli-win-x64-v1';runtimeVersion:'1.0.0';resourceManifestSha256:string;
  profileId:string;profileIdentitySha256:string;deviceId:string;
}
export interface CppWorkTicket {
  requestId:string;source:Snapshot;target:EngineTarget;documentSnapshotSha256:string;
  inputSha256:string;submissionSha256:string;bytes:Uint8Array;work:Record<string,any>;
}
const sha=(value:string)=>/^[a-f0-9]{64}$/.test(value);
function pathName(value:string){
  if(!value||new TextEncoder().encode(value).length>240||/[\\:\x00-\x1f\x7f<>"|?*]/.test(value)||value.startsWith('/')||value.split('/').some(part=>!part||part==='.'||part==='..'||/[. ]$/.test(part)||/^(?:con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/i.test(part)))throw new Error('C++ 工作包路径无效：'+value);
  return value;
}
/** Fixed EngineHost v1 C++ work, complete input identity and exact retry bytes. */
export async function createCppWork(result:ProgramSuccess,parts:SnapshotParts,target:EngineTarget,libraries:readonly LibraryBundle[],requestId:string=crypto.randomUUID()):Promise<CppWorkTicket>{
  result=structuredClone(result);target=structuredClone(target);parts=structuredClone(parts);
  if(!result.ok||result.entryPoint!=='sketch.ino'||result.board.profileId!==target.profileId||target.runtimeId!=='ccraft-arduino-cli-win-x64-v1'||target.runtimeVersion!=='1.0.0'||!sha(target.profileIdentitySha256)||!sha(target.resourceManifestSha256)||!/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/.test(requestId))throw new Error('C++ 工作包目标或生成结果身份无效。');
  if(parts.board.profileId!==target.profileId||parts.board.profileIdentitySha256!==target.profileIdentitySha256||parts.board.deviceId!==target.deviceId||parts.generator.definitionSetSha256!==result.source.definitionSetSha256)throw new Error('代码捕获与实际运行目标不一致。');
  const snapshot=await cppSnapshot(parts),files:any[]=[],dependencies:any[]=[],content=new Map<string,Uint8Array>(),names=new Set<string>();
  let expanded=0,sourceBytes=0;
  const add=async(path:string,text:string,size:number,hash:string)=>{
    pathName(path);const key=path.normalize('NFC').toLowerCase();if(names.has(key))throw new Error('C++ 文件路径冲突：'+path);names.add(key);
    if(!/\.(?:ino|c|cpp|h|hpp|s|json|txt|csv)$/i.test(path)&&!path.endsWith('/library.properties'))throw new Error('C++ 宿主不支持此文件：'+path);
    const bytes=new TextEncoder().encode(text);if(bytes.length!==size||!sha(hash)||await contentSha256(bytes)!==hash)throw new Error('C++ 文件摘要或大小不符：'+path);
    if(size>4*1024**2)throw new Error('C++ 单文件超过 4 MiB。');
    if(/\.(ino|c|cpp|h|hpp|s)$/i.test(path)){if(size>1024**2)throw new Error('C++ 单源码超过 1 MiB。');sourceBytes+=size;}
    expanded+=size;if(expanded>32*1024**2||sourceBytes>8*1024**2||files.length>=1024)throw new Error('C++ 工作包文件预算超限。');
    files.push({path,entry:'content/'+hash,sizeBytes:size,sha256:hash});content.set(hash,bytes);
  };
  for(const file of result.files){if(file.path.startsWith('sketch/'))throw new Error('生成器混用 sketch/ 前缀。');await add('sketch/'+file.path,file.content,file.sizeBytes,file.sha256);}
  if(!files.some(file=>file.path==='sketch/sketch.ino'))throw new Error('缺少完整程序入口。');
  for(const dependency of result.dependencies){
    if(dependency.id==='arduino-core'){if(dependency.requiredBy.some(reason=>reason==='profile:'+target.profileId))continue;throw new Error('Arduino core 需求与实际 Profile 不符。');}
    const library=libraries.find(item=>item.id===dependency.id);
    if(!library)throw new Error('依赖缺少已核对的完整资源：'+dependency.id);
    if(dependencies.some(item=>item.id===library.id)||!/^[A-Za-z][A-Za-z0-9._-]*$/.test(library.id)||dependency.version!==null&&dependency.version!==library.version||dependency.sourceSha256!==null&&dependency.sourceSha256!==library.treeSha256)throw new Error('依赖版本或来源冲突：'+dependency.id);
    const entries=[...library.files].sort((a,b)=>utf8Compare(a.path,b.path));
    const tree=await contentSha256(new TextEncoder().encode(JSON.stringify(entries.map(file=>[file.path,file.sha256,file.sizeBytes]))));
    if(tree!==library.treeSha256)throw new Error('依赖文件树摘要不符：'+library.id);
    const rootPath='libraries/'+library.id;for(const file of entries)await add(rootPath+'/'+file.path,file.content,file.sizeBytes,file.sha256);
    dependencies.push({source:'bundle',id:library.id,version:library.version,sha256:tree,kind:'library',rootPath});
  }
  if(dependencies.length>64)throw new Error('C++ 依赖数超过限制。');
  const work={schemaVersion:1,requestId,instanceId:target.instanceId,documentSnapshotSha256:snapshot.sha256,pageId:result.source.pageId,
    engine:{id:parts.generator.id,version:parts.generator.version,definitionSetSha256:parts.generator.definitionSetSha256},runtimeId:target.runtimeId,runtimeVersion:target.runtimeVersion,resourceManifestSha256:target.resourceManifestSha256,
    dependencies,files,operation:'cpp-build',deviceId:target.deviceId,profileId:target.profileId,profileIdentitySha256:target.profileIdentitySha256,entryFile:'sketch/sketch.ino'};
  const manifest=new TextEncoder().encode(stableJson(work,utf8Compare));if(manifest.length>262144)throw new Error('work.json 超过限制。');
  if(manifest.length+[...content.values()].reduce((sum,bytes)=>sum+bytes.length,0)>32*1024**2)throw new Error('C++ 工作包实际展开量超过 32 MiB。');
  const entries:Record<string,Uint8Array>={'work.json':manifest};for(const[hash,bytes]of content)entries['content/'+hash]=bytes;
  const bytes=zipSync(entries,{level:6,mtime:new Date('1980-01-01T00:00:00Z')});if(bytes.length>16*1024**2)throw new Error('C++ 工作包超过 16 MiB。');
  return{requestId,source:{...result.source},target,documentSnapshotSha256:snapshot.sha256,inputSha256:await contentSha256(manifest),submissionSha256:await contentSha256(bytes),bytes,work};
}
export async function matchesCppBuild(ticket:CppWorkTicket,current:ProgramSuccess,parts:SnapshotParts,target:EngineTarget,libraries:readonly LibraryBundle[]){
  if(stableJson(ticket.source)!==stableJson(current.source))return false;
  try{const expected=await createCppWork(current,parts,target,libraries,ticket.requestId);return expected.inputSha256===ticket.inputSha256&&expected.submissionSha256===ticket.submissionSha256;}catch{return false;}
}
