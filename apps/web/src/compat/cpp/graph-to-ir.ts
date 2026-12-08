// The program registry is fixed repository code, never an imported project's generator.
// @ts-expect-error The independent ESM component exposes its public types via index.d.ts.
import { CORE_RULES, LITERAL_RULES, BOARD_REGISTRY_VERSION } from '../../../../../packages/mindplus-codegen/program/registry.mjs';
import { boardEmitters } from './board-emitters.ts';
import { GraphError, stableId, type GraphCapture, type GraphResult, type Json, type Rule, type NodeLocation, type ProgramIR, type TypeId, type Board } from './types.ts';
import type { Node, SymbolRecord, Procedure, Input } from '../../../../../packages/mindplus-codegen/program/index.d.ts';

const numeric=new Set('math_number math_positive_number math_whole_number math_integer math_angle math_int8_number math_uint8_number math_int9_number math_uint10_number math_int11_number math_uint16_number math_int0to100_number math_0to100_number math_intn100to100_number math_n100to100_number math_half_angle'.split(' '));
const aliases:Record<string,string>={control_forever:'control_loop',mindplusCompat_greaterEqual:'operator_gt_equals',mindplusCompat_lessEqual:'operator_lt_equals',argument_reporter_string:'argument_reporter_string_number'};
const types=new Set<TypeId>(['number','string','boolean','list-string']);
const object=(value:any):value is Json=>!!value&&typeof value==='object'&&!Array.isArray(value);
const fail=(code:string,message:string,id?:string,op?:string):never=>{throw new GraphError(code,message,id,op);};
const tuple=(value:any)=>Array.isArray(value)?value[0]:undefined;
const exact=(value:Json,keys:readonly string[],id:string,op:string)=>{if(Object.keys(value).some(key=>!keys.includes(key)))fail('CANONICAL_ABI','积木字段或输入不符合已审阅规则。',id,op);};
function jsonArray(value:any,label:string):any[]{let parsed;try{parsed=typeof value==='string'?JSON.parse(value):value;}catch{fail('PROCEDURE_MUTATION',label+'不是有效数组。');}if(!Array.isArray(parsed)||parsed.length>256)fail('PROCEDURE_MUTATION',label+'超限或不是数组。');return parsed;}

/** Own the current canonical graph before the first asynchronous digest. No VM/DOM/file/Link reads. */
export async function graphToProgram(capture:GraphCapture):Promise<GraphResult>{
  const input=structuredClone(capture), locations:Record<string,NodeLocation>={},retiredDefaults:NodeLocation[]=[];
  try{
    const project=input.project;
    if(new TextEncoder().encode(JSON.stringify(project)).length>5*1024**2)fail('INPUT_BUDGET','项目 JSON 超过 5 MiB。');
    if(project.programMode!=='upload'||!Array.isArray(project.targets))fail('CANONICAL_MODE','C3 需要有效的上传模式工程页。');
    const device=project.device?.deviceId;
    const board:Board=device==='arduinoUno'?{sourceId:'arduino',profileId:'uno-avr',registryVersion:BOARD_REGISTRY_VERSION}:device==='firebeetleEsp32E'?{sourceId:'fireBeetleEsp32E',profileId:'firebeetle-esp32e-4mb',registryVersion:BOARD_REGISTRY_VERSION}:fail('BOARD_UNSUPPORTED','当前主控尚无独立已审阅的 C3 来源身份。');
    const expected=board.sourceId==='arduino'?['arduino','dev-DFRobot-arduinoUno@0.0.3']:['fireBeetleEsp32E','dev-DFRobot-firebeetleEsp32E@0.0.3','dev-DFRobot-firebeetleEsp32E@0.0.7'];
    if(!input.sourcePackageIds.some(id=>expected.includes(input.packages.find(item=>item.id===id)?.sourceId??'')))fail('BOARD_SOURCE_MISMATCH','工程来源主控与当前 C3 主控身份不符。');
    if(input.profileId&&input.profileId!==board.profileId)fail('PROFILE_MISMATCH','所选 Profile 与已审阅主控不符。');
    for(const id of project.deviceExtensions??[])if(!['mindplusCompat','mindplusCppCore'].includes(id))fail('MODULE_UNSUPPORTED','模块尚无完整 C3 发射规则：'+String(id));
    if(project.extensions?.length)fail('STAGE_EXTENSION_IN_CPP','上传程序包含尚未审阅的舞台扩展。');
    const ir={schemaVersion:1,source:input.source,board,scopes:[{id:'global',parentId:null,ownerTargetId:null}],symbols:[],nodes:{},procedures:[],roots:[],packages:[]} as unknown as ProgramIR;
    const symbols=ir.symbols as SymbolRecord[], nodes=ir.nodes as Record<string,Node>, procedures=ir.procedures as Procedure[], roots=ir.roots as any[];
    const emittedRules=new Map(boardEmitters(board.sourceId).map(item=>[item.opcode,item]));
    const keys=new Map<string,string>(), symbolsByRef=new Map<string,SymbolRecord>(), procByCode=new Map<string,Procedure>(), procByDefinition=new Map<string,Procedure>(), procedureArgIds=new Map<string,string[]>(), consumed=new Set<string>();
    const rawKey=(target:number,id:string)=>JSON.stringify([target,id]);
    const nodeKey=async(target:number,id:string)=>{const raw=rawKey(target,id);if(!keys.has(raw)){const key=await stableId('n',[target,id]);keys.set(raw,key);const b=project.targets[target].blocks?.[id];locations[key]={targetIndex:target,blockId:id,opcode:b?.opcode??'primitive'};}return keys.get(raw)!;};
    const scopes=ir.scopes as any[], targetScope=(target:number)=>'target:'+target;
    const referenced=project.targets.map((target:Json)=>{
      const ids=new Set<string>();
      const primitive=(value:any)=>{if(!Array.isArray(value))return;if([12,13].includes(value[0])&&typeof value[2]==='string')ids.add(value[2]);else value.forEach(primitive);};
      for(const block of Object.values(target.blocks??{})as any[]){primitive(block);for(const name of ['VARIABLE','STRING','LIST'])if(typeof block?.fields?.[name]?.[1]==='string')ids.add(block.fields[name][1]);for(const value of Object.values(block?.inputs??{}))primitive(value);}
      return ids;
    });
    for(const [index,target]of project.targets.entries()){
      if(!object(target)||!object(target.blocks))fail('CANONICAL_TARGET','角色积木表无效。');
      scopes.push({id:targetScope(index),parentId:'global',ownerTargetId:targetScope(index)});
      for(const [table,kind]of [['variables','scalar'],['lists','list']]as const)for(const [id,value]of Object.entries(target[table]??{})as [string,any][]){
        // Original C++ registers declarations when referenced, rather than adopting
        // every unused default variable table (including opaque mcvariables).
        if(!referenced[index].has(id)&&!(target.isStage&&referenced.some((ids:Set<string>,i:number)=>ids.has(id)&&!Object.hasOwn(project.targets[i][table]??{},id))))continue;
        if(!Array.isArray(value)||value.length<2||typeof value[0]!=='string')fail('SYMBOL_INVALID','变量表结构无效。');
        const refs=input.variableTypes.filter(item=>item.canonical?.targetIndex===index&&item.canonical?.kind===kind&&item.canonical?.variableId===id);
        if(refs.length>1)fail('SYMBOL_AMBIGUOUS','变量类型端点不唯一。');
        const ref=refs[0], declared=ref?.source?.declaredType;
        let type=ref?.canonical?.typeId as TypeId|null|undefined;
        if(!type){
          if(kind==='list')type='list-string';
          else if(ref?.source?.table==='strings')type='string';
          else if(declared)type=({float:'number',number:'number',string:'string',String:'string',bool:'boolean',boolean:'boolean'}as Record<string,TypeId>)[declared];
          else if(ref?.source?.table==='mcvariables')fail('TYPE_UNSUPPORTED','mcvariables 缺少已审阅的明确类型。');
          else type='number';
        }
        if(!type||!types.has(type)||kind==='list'&&type!=='list-string'||kind==='scalar'&&type==='list-string')fail('TYPE_UNSUPPORTED','变量类型尚不支持或与变量种类冲突：'+value[0]);
        const key=await stableId('s',[index,kind,id]),symbol:SymbolRecord={key,scopeId:target.isStage?'global':targetScope(index),sourceVariableId:id,sourceTable:ref?.source?.table??(kind==='list'?'lists':'derived'),displayName:value[0],type:{id:type as TypeId},
          initialValue:type==='list-string'?{kind:'list',items:[]}:type==='string'?{kind:'string',value:''}:type==='boolean'?{kind:'boolean',value:false}:{kind:'number',value:0}};
        symbols.push(symbol);symbolsByRef.set(JSON.stringify([index,kind,id]),symbol);
      }
    }
    const bindSymbol=(target:number,kind:string,id:string,nodeId:string)=>{
      const symbol=symbolsByRef.get(JSON.stringify([target,kind,id]))??project.targets.flatMap((t:any,i:number)=>t.isStage?[symbolsByRef.get(JSON.stringify([i,kind,id]))]:[]).find(Boolean);
      if(!symbol)fail('SYMBOL_UNKNOWN','积木引用了缺失或不可见的变量 ID。',nodeId);return symbol as SymbolRecord;
    };
    // Read declarations before bodies, allowing forward and recursive calls without name merging.
    for(const [index,target]of project.targets.entries())for(const [id,block]of Object.entries(target.blocks)as [string,any][]){
      if(block?.opcode!=='procedures_definition')continue;
      const protoId=block.inputs?.custom_block?.[1], proto=typeof protoId==='string'?target.blocks[protoId]:null, mutation=proto?.mutation;
      if(proto?.opcode!=='procedures_prototype'||!object(mutation)||typeof mutation.proccode!=='string')fail('PROCEDURE_MUTATION','过程缺少原型或 proccode。',await nodeKey(index,id));
      exact(mutation,['tagName','children','proccode','argumentids','argumentnames','argumentdefaults','warp'],await nodeKey(index,id),block.opcode);
      const ids=jsonArray(mutation.argumentids,'argumentids'), names=jsonArray(mutation.argumentnames,'argumentnames'), defaults=jsonArray(mutation.argumentdefaults,'argumentdefaults');
      const signature=[...mutation.proccode.matchAll(/%([nsb])/g)].map((m:any)=>({n:'number',s:'string',b:'boolean'}as const)[m[1]as'n']);
      if(ids.length!==names.length||ids.length!==signature.length||defaults.length!==ids.length||new Set(ids).size!==ids.length||ids.some(id=>typeof id!=='string')||names.some(name=>typeof name!=='string'))fail('PROCEDURE_MUTATION','过程参数 ID、名称、缺省或签名不一致。',await nodeKey(index,id));
      const key=await stableId('p',[index,id]),scope='procedure:'+key;scopes.push({id:scope,parentId:targetScope(index),ownerTargetId:targetScope(index)});
      const args=[];
      for(const [position,argumentId]of ids.entries()){
        const symbolKey=await stableId('a',[key,argumentId]), type=signature[position]!;
        symbols.push({key:symbolKey,scopeId:scope,sourceVariableId:argumentId,sourceTable:'derived',displayName:names[position],type:{id:type},initialValue:null});args.push({symbolKey,type:{id:type}});
      }
      const procedure:Procedure={key,scopeId:scope,displayName:mutation.proccode,sourceProcCode:mutation.proccode,arguments:args,returnType:null,bodyId:block.next?await nodeKey(index,block.next):null};
      const lookup=JSON.stringify([index,mutation.proccode]);if(procByCode.has(lookup))fail('PROCEDURE_AMBIGUOUS','同一角色包含重复过程签名。',await nodeKey(index,id));
      procedures.push(procedure);procByCode.set(lookup,procedure);procByDefinition.set(rawKey(index,id),procedure);consumed.add(rawKey(index,protoId));
      procedureArgIds.set(key,ids);exact(proto.inputs??{},ids,await nodeKey(index,id),'procedures_prototype');
      for(const value of Object.values(proto.inputs??{})as any[])if(typeof value?.[1]==='string')consumed.add(rawKey(index,value[1]));
    }
    const isKnown=(op:string)=>!!CORE_RULES[aliases[op]??op]||!!LITERAL_RULES[aliases[op]??op]||numeric.has(op)||emittedRules.has(op)||['event_whenarduinobegin','procedures_prototype','arduino_pin_menu_level'].includes(op);
    let count=0;
    for(const [targetIndex,target]of project.targets.entries())for(const [id,block]of Object.entries(target.blocks)as [string,any][]){
      if(++count>20000)fail('NODE_BUDGET','积木数量超过 C3 限制。');
      if(Array.isArray(block)&&[12,13].includes(block[0]))continue;
      if(!object(block)||!isKnown(block.opcode))fail('OPCODE_UNSUPPORTED','积木尚无完整已审阅的 C3 规则：'+String(block?.opcode),await nodeKey(targetIndex,id),block?.opcode);
      if(block.mutation&&!['procedures_definition','procedures_call','procedures_prototype','control_if_else_special'].includes(block.opcode))fail('MUTATION_UNSUPPORTED','脱离块或执行块含尚未审阅的 mutation。',await nodeKey(targetIndex,id),block.opcode);
    }
    const hats=project.targets.flatMap((target:any,index:number)=>Object.entries(target.blocks).filter(([,b]:any)=>b?.opcode==='event_whenarduinobegin').map(([id])=>({target:index,id})));
    if(hats.length!==1)fail('MAIN_HEADER_COUNT','C3 当前需要唯一的 Arduino 启动头。');
    const hat=hats[0]!, hatBlock=project.targets[hat.target].blocks[hat.id];
    await nodeKey(hat.target,hat.id);
    if(hatBlock.parent!==null||Object.keys(hatBlock.inputs??{}).length||Object.keys(hatBlock.fields??{}).length)fail('MAIN_HEADER_ABI','Arduino 启动头结构无效。',await nodeKey(hat.target,hat.id));
    consumed.add(rawKey(hat.target,hat.id));
    let boundary:string|null=null,cursor=hatBlock.next,previous:string|null=null;const chain=new Set<string>();
    while(cursor){if(chain.has(cursor))fail('GRAPH_CYCLE','启动链存在循环。',await nodeKey(hat.target,cursor));chain.add(cursor);const b=project.targets[hat.target].blocks[cursor];if(!object(b))fail('NODE_UNKNOWN','启动链引用缺失。');if(b.opcode==='control_forever'||b.opcode==='control_loop'){boundary=cursor;break;}previous=cursor;cursor=b.next;}
    const cut=previous&&boundary?rawKey(hat.target,previous):null;
    if(boundary){await nodeKey(hat.target,boundary);const b=project.targets[hat.target].blocks[boundary];if(b.next)fail('UNREACHABLE_AFTER_LOOP','顶层永久循环后还有命令，阶段尚未闭合。',await nodeKey(hat.target,boundary));consumed.add(rawKey(hat.target,boundary));}
    const selected=new Set<string>(), activeStack=new Set<string>();
    const convert=async(target:number,id:string,scope:string):Promise<string>=>{
      const key=await nodeKey(target,id), raw=project.targets[target].blocks[id];
      if(nodes[key]){if(nodes[key]!.scopeId!==scope)fail('SCOPE_CONFLICT','积木由不同作用域共享。',key);return key;}
      if(activeStack.has(key))fail('GRAPH_CYCLE','积木图存在循环。',key);activeStack.add(key);selected.add(rawKey(target,id));
      let block=raw;
      if(Array.isArray(raw)){block={opcode:raw[0]===12?'data_variable':'data_listcontents',fields:{[raw[0]===12?'VARIABLE':'LIST']:[raw[1],raw[2]]},inputs:{},next:null};}
      if(!object(block)||!isKnown(block.opcode))fail('NODE_UNKNOWN','缺少已审阅的输入节点。',key);
      let opcode=numeric.has(block.opcode)?'math_number':aliases[block.opcode]??block.opcode;
      const fields:Record<string,any>={},inputs:Record<string,Input>={};let symbolKey:string|undefined,procedureKey:string|undefined;
      if(['data_variable','data_setvariableto','data_changevariableby','data_string','data_setStringto','data_stringStartWith','data_listcontents','data_addtolist','data_deleteoflist','data_deletealloflist','data_insertatlist','data_replaceitemoflist','data_itemoflist','data_itemnumoflist','data_lengthoflist','data_listcontainsitem'].includes(opcode)){
        const rule=CORE_RULES[opcode], field=rule.symbolField, sourceField=block.fields?.[field]??(field==='STRING'?block.fields?.VARIABLE:undefined), id=sourceField?.[1];
        if(typeof id!=='string')fail('SYMBOL_UNKNOWN','变量字段缺少稳定 ID。',key,opcode);
        const symbol=bindSymbol(target,rule.symbolKind==='list-string'?'list':'scalar',id,key);symbolKey=symbol.key;
        if(symbol.type.id==='string'&&opcode==='data_variable')opcode='data_string';
        if(symbol.type.id==='string'&&opcode==='data_setvariableto')opcode='data_setStringto';
      }
      let rule:Rule=CORE_RULES[opcode]??LITERAL_RULES[opcode]??emittedRules.get(opcode);
      if(opcode==='control_if_else_special'){
        const count=tuple(block.fields?.COUNT), text=String(count);
        if(!/^(?:[1-9]|[12]\d|3[0-2])e?$/.test(text))fail('INVALID_MUTATION','条件分支数量无效。',key,opcode);
        if(block.mutation){exact(block.mutation,['tagName','children','count'],key,opcode);if(String(block.mutation.count)!==text)fail('INVALID_MUTATION','条件分支字段与形状不一致。',key,opcode);}
        const length=parseInt(text),hasElse=!text.includes('e'),dynamic:Rule['inputs']={};
        for(let i=0;i<length;i++){const suffix=i?String(i+1):'';if(!(hasElse&&i===length-1&&i>0))dynamic['CONDITION'+suffix]={kind:'value',types:['boolean','number'],default:'false'};dynamic['SUBSTACK'+suffix]={kind:'statement',types:[],default:'empty'};}
        // Native Blocks intentionally retains obscured shadow caches on DELETE.
        // A retired own condition slot may serialize as a disconnected zero
        // shadow; it is not an active branch. Preserve the captured project and
        // recognize only this exact default, or an empty retired statement slot.
        const effective={...block.inputs};
        for(const[name,value]of Object.entries(effective)as[string,any][]){
          if(Object.hasOwn(dynamic,name))continue;
          const retired=/^(CONDITION|SUBSTACK)(?:[2-9]|[12]\d|3[0-2])?$/.exec(name);
          const zero=Array.isArray(value)&&value[0]===3&&value.length===3&&value[1]===null&&Array.isArray(value[2])&&value[2].length===2&&value[2][0]===4&&[0,'0'].includes(value[2][1]);
          const empty=Array.isArray(value)&&value.length===2&&value[0]===1&&value[1]===null;
          if(retired&&(retired[1]==='CONDITION'?zero:empty)){delete effective[name];retiredDefaults.push({targetIndex:target,blockId:id,opcode,input:name});}
        }
        block={...block,inputs:effective};
        rule={...rule,fields:{COUNT:{}},inputs:dynamic};
      }else if(opcode==='procedures_definition'){
        const proc=procByDefinition.get(rawKey(target,id))!;procedureKey=proc.key;scope=proc.scopeId;rule={...rule,inputs:{},fields:{}};
      }else if(opcode==='procedures_call'){
        const m=block.mutation;if(!object(m))fail('PROCEDURE_MUTATION','过程调用缺少 mutation。',key);exact(m,['tagName','children','proccode','argumentids','warp'],key,opcode);
        const proc=procByCode.get(JSON.stringify([target,m.proccode]))??fail('PROCEDURE_UNKNOWN','过程调用找不到所属角色的签名。',key);procedureKey=proc.key;
        const ids=jsonArray(m.argumentids,'argumentids');if(JSON.stringify(ids)!==JSON.stringify(procedureArgIds.get(proc.key)))fail('PROCEDURE_SIGNATURE','过程调用参数 ID 或顺序不匹配。',key);
        exact(block.inputs??{},ids,key,opcode);
        rule={...rule,inputs:Object.fromEntries(proc.arguments.map((arg,i)=>['ARG'+i,{kind:'value',types:[arg.type.id],default:null}])),fields:{}};
        block={...block,inputs:Object.fromEntries(ids.map((id,i)=>['ARG'+i,block.inputs?.[id]]))};
      }else if(opcode.startsWith('argument_reporter_')){
        const proc=procedures.find(proc=>proc.scopeId===scope), name=tuple(block.fields?.VALUE), candidates=proc?.arguments.filter(arg=>symbols.find(symbol=>symbol.key===arg.symbolKey)?.displayName===name)??[];
        if(candidates.length!==1)fail('ARGUMENT_AMBIGUOUS','参数 reporter 无法唯一绑定当前过程。',key,opcode);symbolKey=candidates[0]!.symbolKey;
        const type=candidates[0]!.type.id;opcode=type==='number'?'argument_reporter_number':type==='boolean'?'argument_reporter_boolean':'argument_reporter_string_number';rule=LITERAL_RULES[opcode];
      }
      if(!rule)fail('OPCODE_UNSUPPORTED','此积木还没有可信发射规则。',key,opcode);
      if(block.mutation&&!['procedures_definition','procedures_call','control_if_else_special'].includes(opcode))fail('MUTATION_UNSUPPORTED','此积木 mutation 尚未审阅。',key,opcode);
      const fieldKeys=Object.keys(rule.fields??{}), sourceSymbol=CORE_RULES[opcode]?.symbolField;
      exact(block.fields??{},[...fieldKeys,...(sourceSymbol?[sourceSymbol,'VARIABLE']:[]),...(opcode.startsWith('argument_reporter_')?['VALUE']:[]),...(opcode==='math_number'?['NUM']:opcode==='text'?['TEXT']:[])],key,opcode);
      for(const name of fieldKeys){const v=tuple(block.fields?.[name]);if(!['string','number','boolean'].includes(typeof v))fail('FIELD_ABI','菜单字段无效。',key,opcode);fields[name]={value:v,sourceType:typeof v};}
      if(opcode==='math_number'||opcode==='text')fields[opcode==='text'?'TEXT':'NUM']={value:tuple(block.fields?.[opcode==='text'?'TEXT':'NUM']),sourceType:opcode==='text'?'text':block.opcode};
      exact(block.inputs??{},opcode==='procedures_definition'?['custom_block']:Object.keys(rule.inputs??{}),key,opcode);
      for(const [name,abi]of Object.entries(rule.inputs??{})){
        const input=block.inputs?.[name];if(input===undefined)continue;
        if(!Array.isArray(input)||![1,2,3].includes(input[0])||input.length!==(input[0]===3?3:2))fail('INPUT_ABI','输入连接形状无效。',key,opcode);
        const materialize=async(ref:any,branch:string):Promise<string|null>=>{
          if(ref===null)return null;
          if(typeof ref==='string'){
            const b=project.targets[target].blocks[ref];
            if(b?.opcode==='arduino_pin_menu_level'){
              exact(b.fields??{},['level'],key,b.opcode);if(Object.keys(b.inputs??{}).length||!['HIGH','LOW'].includes(tuple(b.fields?.level)))fail('MENU_ABI','数字输出菜单值无效。',key);
              const menuKey=await nodeKey(target,ref);nodes[menuKey]={id:menuKey,sourceOpcode:'literal_boolean',reviewedRuleId:'c3:literal_boolean:v1',fields:{VALUE:{value:tuple(b.fields.level)==='HIGH',sourceType:'menu'}},inputs:{},nextId:null,scopeId:scope};selected.add(rawKey(target,ref));return menuKey;
            }
            return convert(target,ref,scope);
          }
          if(!Array.isArray(ref)||![4,5,6,7,8,10,12,13].includes(ref[0]))fail('PRIMITIVE_UNSUPPORTED','输入紧凑 reporter 类型尚未审阅。',key,opcode);
          const synthetic=id+'\0input:'+name+':'+branch, syntheticKey=await nodeKey(target,synthetic);
          locations[syntheticKey]={targetIndex:target,blockId:id,opcode:block.opcode,input:name};
          if([12,13].includes(ref[0])){project.targets[target].blocks[synthetic]=ref;return convert(target,synthetic,scope);}
          const op=ref[0]===10?'text':'math_number';nodes[syntheticKey]={id:syntheticKey,sourceOpcode:op,reviewedRuleId:`c3:${op}:v1`,fields:{[op==='text'?'TEXT':'NUM']:{value:ref[1],sourceType:op}},inputs:{},nextId:null,scopeId:scope};return syntheticKey;
        };
        inputs[name]={valueId:input[0]===1?null:await materialize(input[1],'value'),shadowId:input[0]===2?null:await materialize(input[input[0]===3?2:1],'shadow'),kind:abi.kind,expectedTypeIds:[...abi.types]};
      }
      const next=opcode==='procedures_definition'||rawKey(target,id)===cut?null:block.next?await convert(target,block.next,scope):null;
      nodes[key]={id:key,sourceOpcode:opcode,reviewedRuleId:`c3:${opcode}:v1`,fields,inputs,nextId:next,scopeId:scope,...(symbolKey?{symbolKey}:{}),...(procedureKey?{procedureKey}:{})};activeStack.delete(key);return key;
    };
    if(hatBlock.next&&hatBlock.next!==boundary)roots.push({nodeId:await convert(hat.target,hatBlock.next,targetScope(hat.target)),phase:'setup',order:0});
    if(boundary){const body=project.targets[hat.target].blocks[boundary].inputs?.SUBSTACK;if(body!==undefined&&(!Array.isArray(body)||body[0]!==2||typeof body[1]!=='string'))fail('LOOP_ABI','永久循环 statement 连接无效。');if(body?.[1])roots.push({nodeId:await convert(hat.target,body[1],targetScope(hat.target)),phase:'loop',order:1});}
    let order=2;
    for(const [raw,proc]of procByDefinition){const [target,id]=JSON.parse(raw);const definition=await convert(target,id,proc.scopeId);if(proc.bodyId){const original=project.targets[target].blocks[id].next;await convert(target,original,proc.scopeId);}roots.push({nodeId:definition,phase:'procedure',order:order++});}
    const ignored:NodeLocation[]=[...retiredDefaults];
    for(const [targetIndex,target]of project.targets.entries())for(const [id,b]of Object.entries(target.blocks)as [string,any][]){if(selected.has(rawKey(targetIndex,id))||consumed.has(rawKey(targetIndex,id))||id.includes('\0input:'))continue;if(b?.topLevel||Array.isArray(b))ignored.push({targetIndex,blockId:id,opcode:b.opcode??'primitive'});else if(b?.parent&&!selected.has(rawKey(targetIndex,b.parent))&&!consumed.has(rawKey(targetIndex,b.parent)))ignored.push({targetIndex,blockId:id,opcode:b.opcode});else fail('STATEMENT_OWNERSHIP','积木未归属已审阅的执行链。',await nodeKey(targetIndex,id),b?.opcode);}
    (ir.packages as any[]).push(...input.packages.filter(item=>(project.deviceExtensions??[]).includes(item.sourceId)||input.sourcePackageIds.includes(item.id)).map(item=>({sourceId:item.sourceId,version:item.version,sourceSha256:item.contentSha256,reviewedRegistryId:input.source.definitionSetSha256})));
    return{ok:true,ir,locations,ignored};
  }catch(error){return{ok:false,diagnostics:[error instanceof GraphError?error.diagnostic:{severity:'error',code:'CANONICAL_INVALID',message:error instanceof Error?error.message:String(error)}],locations};}
}
