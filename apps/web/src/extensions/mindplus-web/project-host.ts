import * as abi from '../../../../../packages/mindplus-web-abi/index.mjs';
import { CatalogSource } from './catalog-source.ts';
import { ImplementationRegistry, packageIdentity, reviewedWebPackages, reviewedWebIdentity, type GenerationOwner } from './implementation-registry.ts';
import { RuntimePorts } from './runtime-ports.ts';
import { projectDefinition, type NativeDefinitionProjection } from './definition-projection.ts';
import { NativeRegistration } from './native-registration.ts';
import {projectWebFields,type WebFieldsProjection} from './fields.ts';
import { hydrateWebPackages, withWebPackageFiles } from './project-bindings.ts';
import { sourceWorkspace,reviewedScalarShadows } from './web-generator.ts';
import { projectLibrary } from './projection.ts';
import { mergeVariants, orderGroups, selectPageKind } from './selector.ts';
import { readDocumentZip, packProjectProjection, strictJson, sha256 } from '../../mindplus-document/archive.ts';
import type { SourceSnapshot,ExactResource } from '../../../../../packages/mindplus-web-toolchain/index.mjs';
import { defaultEditorMetadata, validateEditorMetadata } from '../../editor-archive.ts';
import type { PackageHandle, WebCppContext } from '../../../../../packages/mindplus-web-abi/index.d.ts';
import type { WebMode, BoardContext } from './types.ts';
import type { ModuleEntry } from '../catalog.ts';

type Json=Record<string,any>;
interface Instance {id:string;handle:PackageHandle;ports:RuntimePorts;projection:NativeDefinitionProjection;fields:Map<string,WebFieldsProjection>;registered?:Awaited<ReturnType<NativeRegistration['register']>>}
export interface WebPreparedProject { mode:WebMode; ids:readonly string[]; project:Json; files:ReadonlyMap<string,Uint8Array>; instances:Instance[]; owner:GenerationOwner; dispose():Promise<void> }
const encode=(value:unknown)=>new TextEncoder().encode(JSON.stringify(value));
const localPlatform=()=>{const platform=navigator.platform,ua=navigator.userAgent;return {os:/Win/i.test(platform)?'windows':/Mac/i.test(platform)?'darwin':/Linux/i.test(platform)?'linux':'',arch:/arm64|aarch64/i.test(ua)?'arm64':/Win64|x86_64|x64/i.test(ua)?'x64':''};};
/** The iframe owns actual source instances and native registration. No project JS
 * is evaluated and no file/native I/O is offered during metadata preparation. */
export class WebProjectHost {
  readonly source=new CatalogSource();
  private registryPromise?:Promise<ImplementationRegistry>;
  private registrar:NativeRegistration;
  private generation=0;
  private candidates=new Set<WebPreparedProject>();
  private active:WebPreparedProject|null=null;
  private listeners=new Set<()=>void>();
  error='';
  snapshotError='';
  private snapshotKey='';
  private snapshotSequence=0;
  private capturedProgram?:SourceSnapshot;
  get program(){return this.capturedProgram;}
  get hardwareError(){return this.error||this.snapshotError||(!this.capturedProgram?'网页工程完整输入尚未捕获。':'');}
  private context:{vm:any;getBlockly():any;getWorkspace():any;locale():string;changed():void;commitCode(code:string):void;linkAvailable():boolean};
  constructor(context:WebProjectHost['context']) {this.context=context;this.registrar=new NativeRegistration({vm:context.vm,getBlockly:context.getBlockly});}
  subscribe(listener:()=>void){this.listeners.add(listener);return()=>{this.listeners.delete(listener);};}
  private publish(){for(const listener of this.listeners)listener();}
  registry(){return this.registryPromise??=this.source.load().then(async catalog=>new ImplementationRegistry(await Promise.all(reviewedWebPackages.map(async identity=>{
    const source=catalog.packages.find(entry=>entry.mode===identity.mode&&entry.resourceId===identity.resourceId);
    if(!source||packageIdentity(source).configSha256!==identity.configSha256||packageIdentity(source).mainSha256!==identity.mainSha256)throw new Error('受审网页包与固定目录不符：'+identity.resourceId);
    return {source,factory:await abi.getTrustedFactory(identity),adapter:{construct:abi.constructPackage},capabilities:{definition:true as const,cpp:identity.mode==='upload',realtime:identity.mode==='realtime'},evidence:['mindplus-web-abi/verification.json controlledSamples; exact config/main identities']};
  }))));}
  get resourceIds(){return this.active?.ids??[];}
  has(id:string){return !!reviewedWebIdentity(this.active?.mode??'upload',id)||!!reviewedWebIdentity('realtime',id);}
  get board(){return this.active?.instances.find(item=>reviewedWebIdentity(this.active!.mode,item.id)?.hostDeviceId)??null;}
  get enabled(){return !!this.active&&!this.context.vm.runtime.isRealtimeMode();}
  isBoard(id:string){return !!reviewedWebIdentity(this.active?.mode??'upload',id)?.hostDeviceId;}
  get categoryIds(){return this.active?.instances.flatMap(item=>item.projection.categories.map(category=>category.id))??[];}
  private isCore(type:string,mode:WebMode,context?:WebCppContext){
    if(mode==='upload')return reviewedScalarShadows.has(type)||(context?.constructor as any)?.supportsSourceCore?.(type)===true;
    const B=this.context.getBlockly(),runtime=this.context.vm.runtime;
    return !!B?.Blocks[type]&&(reviewedScalarShadows.has(type)||typeof runtime.getOpcodeFunction(type)==='function'||runtime.getIsHat(type));
  }
  private shadows(item:Instance){return item.projection.categories.flatMap(category=>[
    ...item.fields.get(category.id)!.shadows,
    ...Object.entries(category.info.menus??{}).filter(([,menu]:[string,any])=>menu.acceptReporters===true).map(([name])=>({nativeType:category.id+'_menu_'+name,sourceType:item.id+'_menu_'+name,nativeFieldName:name,sourceFieldName:name}))
  ]);}
  async prepare(files:ReadonlyMap<string,Uint8Array>,mode:WebMode,rawSource=false):Promise<WebPreparedProject|null>{
    const original=strictJson(files.get('project.json')!,5*1024**2,'project.json') as Json;
    const ids=[...new Set((rawSource?original.extensions:original.deviceExtensions)??[])].filter((id):id is string=>typeof id==='string'&&/^(dev|ext)-[^/]+@[^/]+$/.test(id));
    if(!ids.length)return null;
    if(!rawSource&&(original.deviceExtensions??[]).some((id:unknown)=>!ids.includes(id as string)))throw new Error('现有模块尚未接入此网页生成器，不能丢弃：'+original.deviceExtensions.filter((id:string)=>!ids.includes(id)).join('、'));
    for(const id of original.extensions??[])if(!ids.includes(id)&&!/^C(?:[a-f0-9]{2})+$/.test(id)&&!['pen','music','text2speech','translate','videoSensing','makeymakey','coreExample'].includes(id))throw new Error('尚未支持此网页扩展身份：'+String(id));
    const registry=await this.registry(),hydrated=await hydrateWebPackages(mode,ids,files,registry,this.source),generation=++this.generation;
    let live=true;const owner={generation,isCurrent:()=>live};
    const instances:Instance[]=[];let sourceBoard:{resourceId:string;device:object}|null=null;
    const candidate:WebPreparedProject={mode,ids:Object.freeze(ids),project:structuredClone(original),files:hydrated.files,instances,owner,dispose:async()=>{
      if(!live)return;for(const item of [...instances].reverse()){item.registered?.dispose();item.registered=undefined;}
      live=false;for(const item of instances){try{await item.handle.dispose();}finally{item.ports.dispose();}}this.candidates.delete(candidate);
    }};
    this.candidates.add(candidate);
    try{
      // Construct the source board before modules so real dynamic pin menus see
      // its original getDevice object, independently of the host profile.
      const ordered=[...ids].sort((a,b)=>Number(!!reviewedWebIdentity(mode,b)?.hostDeviceId)-Number(!!reviewedWebIdentity(mode,a)?.hostDeviceId));
      for(const id of ordered){
        const identity=packageIdentity(registry.find(mode,id).source),runtime=this.context.vm.runtime;
        const phases=['definition','menu','generation','run','connect','save'] as const;
        const members:Record<string,any>={};const read=(name:string,value:unknown,introduced='0.0.1')=>{members[name]={introduced,phases,receiver:runtime,read:()=>value};};
        read('getCurrentPlatform',localPlatform);read('getLocale',this.context.locale);
        for(const name of ['isWeb','isWin','isMac','isLinux','isHarmony','isSupportLink','isSurrportLink'])read(name,()=>name==='isWeb'?true:name==='isWin'?localPlatform().os==='windows':name==='isMac'?localPlatform().os==='darwin':name==='isLinux'?localPlatform().os==='linux':name==='isHarmony'?false:this.context.linkAvailable(),name==='isSupportLink'?'0.0.2':'0.0.1');
        read('assetPath','/mindplus-web/');read('pushOutputMessage',(message:unknown)=>{this.error=String(message);this.publish();});read('message',{error:(message:unknown)=>{this.error=String(message);this.publish();}},'0.0.2');
        const ports=new RuntimePorts({owner,runtime,sourceBoard:()=>sourceBoard,boardPins:(feature,device)=>abi.boardPinsByType(mode,feature,device as any),members});
        let handle:PackageHandle;try{handle=registry.construct(identity,ports,owner,this.context.locale());}catch(error){ports.dispose();throw error;}
        const projection=projectDefinition(handle),fields=new Map(projection.categories.map(category=>[category.id,projectWebFields(this.context.getBlockly(),category.id,category.info.blocks)]));
        const item={id,handle,ports,projection,fields};instances.push(item);
        if(reviewedWebIdentity(mode,id)?.hostDeviceId){if(sourceBoard)throw new Error('工程包含多个主控包。');const device=handle.object.getDevice?.();if(!device)throw new Error('原主控未提供真实设备定义：'+id);sourceBoard={resourceId:id,device};}
      }
      if(!sourceBoard&&mode==='upload')throw new Error('网页上传工程缺少明确主控包。');
      const probe=mode==='upload'?abi.createWebCppContext({runtime:{deviceManager:{getDeviceExtensionObj:()=>instances.find(item=>reviewedWebIdentity(mode,item.id)?.hostDeviceId)?.handle.object??null},getCodeOpcodeFunction:()=>undefined}}):undefined;
      const mappings=new Map(instances.flatMap(item=>item.projection.blocks.map(block=>[block.sourceOpcode,block.nativeOpcode]as const))),native=new Set(mappings.values());
      const shadowBindings=instances.flatMap(item=>this.shadows(item)),shadowTypes=new Set(shadowBindings.map(shadow=>shadow.nativeType)),sourceShadows=new Map(shadowBindings.filter(shadow=>shadow.nativeType.includes('_menu_')).map(shadow=>[shadow.sourceType,shadow.nativeType]));
      for(const target of candidate.project.targets??[]){
        for(const[table,values]of Object.entries({strings:target.strings,mcvariables:target.mcvariables}))if(values&&typeof values==='object'){
          target.variables??={};for(const[id,value]of Object.entries(values)){if(Object.hasOwn(target.variables,id)&&JSON.stringify(target.variables[id])!==JSON.stringify(value))throw new Error('变量类型表冲突：'+id);target.variables[id]=value;}delete target[table];
        }
        for(const block of Object.values(target.blocks??{})as any[]){if(!block||Array.isArray(block))continue;const type=block.opcode;
          if(rawSource&&mappings.has(type))block.opcode=mappings.get(type);
          else if(rawSource&&sourceShadows.has(type))block.opcode=sourceShadows.get(type);
          else if(!rawSource&&type==='event_whenarduinobegin'){
            const start=instances.find(item=>reviewedWebIdentity(mode,item.id)?.hostDeviceId)?.projection.blocks.find(block=>block.localOpcode==='start');
            if(!start)throw new Error('此精确主控没有等价启动头。');block.opcode=start.nativeOpcode;
          }
          else if(!native.has(type)&&!shadowTypes.has(type)&&!this.isCore(type,mode,probe))throw new Error('网页原图积木尚未闭合：'+String(type));
        }
        for(const item of instances)for(const category of item.projection.categories){
          const fields=item.fields.get(category.id)!;
          for(const node of Object.values(target.blocks??{})as any[]){
            if(!node||Array.isArray(node))continue;
            const definition=fields.blocks.find(block=>typeof block==='object'&&category.id+'_'+block.opcode===node.opcode);if(!definition)continue;
            for(const[name,arg]of Object.entries(definition.arguments??{})as[string,any][]){
              const shadow=fields.shadows.find(shadow=>shadow.nativeType===category.id+'_'+arg?.type);if(!shadow)continue;
              const input=node.inputs?.[name];if(!Array.isArray(input)||input[0]===2)continue;
              const index=input[0]===3?2:1,value=input[index];
              if(Array.isArray(value)){
                const allowed=shadow.sourceType==='math_slider'?[4,5,6,7,8]:shadow.sourceType==='piano'?[4,10]:[9];
                if(!allowed.includes(value[0])||value.length!==2)throw new Error('网页字段内联值不能无损投影：'+name);
                let id=node.id??Object.entries(target.blocks).find(([,block])=>block===node)![0];id+='__'+arg.type;while(Object.hasOwn(target.blocks,id))id+='_';
                target.blocks[id]={opcode:shadow.nativeType,parent:Object.entries(target.blocks).find(([,block])=>block===node)![0],next:null,shadow:true,topLevel:false,inputs:{},fields:{[shadow.nativeFieldName]:[value[1],null]}};input[index]=id;
              }else if(typeof value==='string'){
                const child=target.blocks[value];if(!child||Array.isArray(child)||!child.shadow)throw new Error('网页字段缺少真实shadow：'+name);
                if(child.opcode!==shadow.nativeType){
                  if(child.opcode!==shadow.sourceType||Object.keys(child.fields??{}).length!==1||!Object.hasOwn(child.fields,shadow.sourceFieldName))throw new Error('网页字段shadow类型或字段不匹配：'+name);
                  child.opcode=shadow.nativeType;child.fields={[shadow.nativeFieldName]:child.fields[shadow.sourceFieldName]};
                }
              }else if(value!==null)throw new Error('网页字段连接形状无效：'+name);
            }
          }
        }
      }
      for(const monitor of candidate.project.monitors??[]){if(mappings.has(monitor.opcode))monitor.opcode=mappings.get(monitor.opcode);else if(!native.has(monitor.opcode)&&!this.isCore(monitor.opcode,mode,probe))throw new Error('网页监视器尚未闭合：'+monitor.opcode);}
      const boardId=instances.map(item=>reviewedWebIdentity(mode,item.id)?.hostDeviceId).find(Boolean);
      if(boardId)candidate.project.device={deviceId:boardId,type:'arduino',pnpIdList:[]};
      candidate.project.programMode=mode;candidate.project.deviceExtensions=ids;
      // Only exact owned categories may be removed from the ordinary stage
      // extension list; their actual source IDs persist in deviceExtensions.
      const categories=new Set(instances.flatMap(item=>item.projection.categories.map(category=>category.id)));
      candidate.project.extensions=(candidate.project.extensions??[]).filter((id:string)=>!ids.includes(id)&&!categories.has(id));
      const output=withWebPackageFiles(hydrated.files,hydrated.packages);output.set('project.json',encode(candidate.project));
      const draft=files.get('cfzn/editor.json');output.set('cfzn/editor.json',encode(draft?validateEditorMetadata(strictJson(draft,6*1024**2+4096,'editor metadata')):typeof original.code==='string'&&original.code.trim()?{version:1,codeMode:'manual',manualSource:original.code}:defaultEditorMetadata()));
      (candidate as{files:ReadonlyMap<string,Uint8Array>}).files=output;
      // Exercise real registration now, before project replacement. Already
      // active exact categories are proven by that committed registration.
      for(const item of instances)if(!this.active?.instances.some(active=>active.projection.categories.some(category=>item.projection.categories.some(other=>other.id===category.id)))){
        item.registered=await this.registrar.register(item.projection,owner);
        // Prove definitions without keeping a candidate in the current VM's
        // loaded extension list: the caller still has to save the old project.
        item.registered.dispose();item.registered=undefined;
      }
      return candidate;
    }catch(error){await candidate.dispose();throw error;}
  }
  async beforeDeserialize(candidate:WebPreparedProject|null){
    if(this.active!==candidate){this.snapshotKey='';this.capturedProgram=undefined;this.snapshotSequence++;this.snapshotError='';}
    // Unload only owned proxies through the original APIs before the VM's
    // normal clear path, retaining candidate constructors for re-registration.
    for(const project of this.candidates)for(const item of [...project.instances].reverse()){item.registered?.dispose();item.registered=undefined;}
    if(this.active&&this.active!==candidate)await this.active.dispose();this.active=candidate;
  }
  async registerModule(id:string){const project=this.active,item=project?.instances.find(item=>item.id===id);if(!project||!item)throw new Error('工程未准备网页包：'+id);
    if(!item.registered)item.registered=await this.registrar.register(item.projection,project.owner);
    const runtime=this.context.vm.runtime,categories=item.projection.categories.map(category=>{
      const matches=runtime._blockInfo.filter((info:any)=>info.id===category.id);
      if(matches.length!==1)throw new Error('当前网页类别未唯一注册：'+category.id);return matches[0];
    });
    // Original upload palettes enumerate device-extension XML, not scratch
    // categories. Generate the exact owned category XML through the original API.
    const xml=runtime.generateXMLfromBlockInfo(runtime.getEditingTarget(),categories).map((entry:any)=>entry.xml).join('');
    if(!xml)throw new Error('当前网页包没有可用的原生工具箱：'+id);
    runtime.addDeviceExtension(id,xml,undefined);
  }
  async committed(){if(this.active)for(const id of this.active.ids)await this.registerModule(id);for(const item of this.active?.instances??[])item.ports.setPhase('run');this.error='';if(this.context.vm.editingTarget)this.context.vm.emitWorkspaceUpdate();this.publish();}
  async reject(candidate:WebPreparedProject|null){if(candidate&&candidate!==this.active)await candidate.dispose();}
  moduleEntry(id:string):ModuleEntry|undefined{
    const item=this.active?.instances.find(item=>item.id===id);if(!item)return;
    const info=item.projection.categories[0]!.info,host=this.active!.instances.map(entry=>reviewedWebIdentity(this.active!.mode,entry.id)?.hostDeviceId).find(Boolean);
    return {extensionId:id,name:String(info.name??id),description:'',version:id.slice(id.lastIndexOf('@')+1),opcodes:item.projection.blocks.map(block=>block.nativeOpcode),tags:['Mind+'],iconURL:info.menuIconURI??info.blockIconURI??'/branding/ccraft-icon.svg',supportDevice:host?[host]:[],categoryId:item.projection.categories[0]!.id,type:'function',blockModes:[this.active!.mode],sourceOnly:true};
  }
  generate(){
    if(!this.enabled)return false;
    if(this.active!.mode!=='upload'){this.error='当前精确网页包属于编程模式，不能用上传生成器处理。';return true;}
    try{
      const project=this.active!,workspace=this.context.getWorkspace();if(!workspace)throw new Error('当前真实工作区尚未就绪。');
      for(const item of project.instances)item.ports.setPhase('generation');
      const bindings=project.instances.flatMap(item=>item.projection.blocks.map(block=>({block,generate:(context:WebCppContext,node:any,parameters:any)=>item.handle.callGenerator(block.localMethod,context,node,parameters)})));
      let facade:ReturnType<typeof sourceWorkspace>;const context=abi.createWebCppContext({runtime:{deviceManager:{getDeviceExtensionObj:()=>this.board?.handle.object??null},getCodeOpcodeFunction:(type:string)=>facade.getCodeOpcodeFunction(type)}});
      const core=new Set<string>(workspace.getAllBlocks(false).map((block:any)=>block.type).filter((type:string)=>this.isCore(type,'upload',context)));
      facade=sourceWorkspace(workspace,bindings,core,project.owner,project.instances.flatMap(item=>this.shadows(item)));
      const result=abi.generateWorkspace(context,{getTopBlocks:facade.roots},'CCraft');if(!result.ok)throw new Error(result.diagnostics.map(diagnostic=>diagnostic.message).join('；'));
      this.error='';this.context.commitCode(result.text);
    }catch(error){this.error=error instanceof Error?error.message:String(error);}
    return true;
  }
  async cards(mode:WebMode,kind:'device'|'extension',board:BoardContext|null){const registry=await this.registry(),rows=await this.source.variants(mode,kind),groups=orderGroups(selectPageKind(mergeVariants([],[],rows,localPlatform()),kind),{},{loaded:new Set(this.resourceIds)});
    return projectLibrary(groups,{loaded:new Set(this.resourceIds)},board,registry,this.context.locale());}
  async boardContext():Promise<BoardContext|null>{const board=this.board;if(!board||!this.active)return null;const entry=(await this.registry()).find(this.active.mode,board.id).source;return {deviceId:board.id.slice(0,board.id.lastIndexOf('@')),version:entry.version,config:await this.source.config(entry) as any};}
  async addToArchive(bytes:ArrayBuffer,id:string,mode:WebMode){
    const entry=(await this.registry()).find(mode,id),zip=readDocumentZip(bytes),project=strictJson(zip.files.get('project.json')!,5*1024**2,'project.json')as Json;
    const ids:Array<string>=project.deviceExtensions??[];
    const board=entry.source.kind==='device';
    if(board&&ids.some(existing=>existing!==id&&reviewedWebIdentity(mode,existing)?.hostDeviceId===null))throw new Error('请先移除当前网页模块再更换主控。');
    if(!board&&!ids.some(existing=>reviewedWebIdentity(mode,existing)?.hostDeviceId))throw new Error('请先选择精确网页主控。');
    project.deviceExtensions=[...new Set([...ids.filter(existing=>!board||!reviewedWebIdentity(mode,existing)?.hostDeviceId),id])];
    project.programMode=mode;const files=new Map(zip.files);files.set('project.json',encode(project));return packProjectProjection(files);
  }
  async remove(id:string){const project=this.active,item=project?.instances.find(item=>item.id===id);if(!project||!item)return;
    if(this.isBoard(id))throw new Error('请通过主控选择入口取消主控。');
    item.registered?.dispose();item.registered=undefined;await item.handle.dispose();item.ports.dispose();
    project.instances.splice(project.instances.indexOf(item),1);(project as{ids:readonly string[]}).ids=Object.freeze(project.ids.filter(value=>value!==id));
    this.context.vm.runtime.removeDeviceExtension(id);this.context.changed();this.publish();
  }
  async resourceFiles(){return this.active?.files??new Map<string,Uint8Array>();}
  captureProgram(input:{documentId:number;editVersion:number;pageId:string;mode:WebMode;code:string;project:string;raw:ReadonlyMap<string,Uint8Array>;metadata:unknown}){
    if(!this.active)return;
    const key=JSON.stringify([input.documentId,input.editVersion,input.pageId,input.mode,input.code,input.project,input.metadata]);if(key===this.snapshotKey)return;
    this.snapshotKey=key;this.capturedProgram=undefined;this.snapshotError='正在捕获网页工程完整输入。';
    const sequence=++this.snapshotSequence,owner=this.active;
    // Own every byte synchronously before any digest/metadata await.
    const raw=new Map([...input.raw].map(([path,bytes])=>[path,bytes.slice()])),resources=new Map([...owner.files].filter(([path])=>owner.ids.some(id=>path.startsWith(id+'/'))).map(([path,bytes])=>[path,bytes.slice()]));
    const captured={...input,raw:undefined,metadata:structuredClone(input.metadata)};
    void(async()=>{
      if(input.mode!=='upload'||owner.mode!=='upload')throw new Error('当前网页工程没有对应的上传模式目标。');
      const index=await this.source.load(),registry=await this.registry();
      const identity=async(id:string):Promise<ExactResource>=>{const source=registry.find('upload',id).source,rows=await this.source.variants('upload',source.kind),row=rows.find(row=>row.key.resourceId===id);if(!row)throw new Error('精确网页包不在固定原目录：'+id);
        return{...packageIdentity(source),kind:source.kind,rawCatalogSha256:index.sources.find(entry=>entry.mode==='upload'&&entry.kind===source.kind)!.raw.sha256,rawRowIndex:row.rawIndex};};
      const boardId=owner.ids.find(id=>reviewedWebIdentity('upload',id)?.hostDeviceId);if(!boardId)throw new Error('网页工程未选择精确主控。');
      const files=new Map<string,Uint8Array>([['tmp_upload.ino',encodeText(captured.code)],['__ccraft_capture/canonical/project.json',encodeText(captured.project)],['__ccraft_capture/editor.json',encode(captured.metadata)]]);
      for(const[path,bytes]of raw)files.set('__ccraft_capture/raw/'+path,bytes);
      for(const[path,bytes]of resources)files.set('__ccraft_capture/packages/'+path,bytes);
      const projectAssets:SourceSnapshot['projectAssets']=[];
      for(const asset of JSON.parse(captured.project).assets??[]){const name=asset.md5ext??(asset.assetId&&asset.dataFormat?asset.assetId+'.'+asset.dataFormat:null),bytes=name&&(raw.get(name)??owner.files.get(name));
        if(typeof name!=='string'||!name.toLowerCase().endsWith('.zip')||!bytes)throw new Error('此网页代码资产尚未有完整 ZIP 来源：'+String(name??asset.name));
        projectAssets.push({name,bytes:bytes.slice(),sha256:await sha256(bytes),sizeBytes:bytes.length});
      }
      const program:SourceSnapshot={documentId:String(captured.documentId),editVersion:captured.editVersion,activePageId:captured.pageId,mode:'upload',board:await identity(boardId),modules:await Promise.all(owner.ids.filter(id=>id!==boardId).map(identity)),menus:[],entryPath:'tmp_upload.ino',files:await Promise.all([...files].map(async([path,bytes])=>({path,bytes,sha256:await sha256(bytes),sizeBytes:bytes.length}))),projectAssets};
      if(sequence===this.snapshotSequence&&this.active===owner){this.capturedProgram=program;this.snapshotError='';this.publish();}
    })().catch(error=>{if(sequence===this.snapshotSequence&&this.active===owner){this.snapshotError=error instanceof Error?error.message:String(error);this.publish();}});
  }
  async archive(bytes:ArrayBuffer,mode?:WebMode){const zip=readDocumentZip(bytes),project=strictJson(zip.files.get('project.json')!,5*1024**2,'project.json')as Json;return this.prepare(zip.files,mode??project.programMode);}
  pack(candidate:WebPreparedProject){return packProjectProjection(candidate.files);}
}
const encodeText=(value:string)=>new TextEncoder().encode(value);
