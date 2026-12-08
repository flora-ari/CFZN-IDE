import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync}from'node:fs';
import {createHash}from'node:crypto';
import { graphToProgram } from '../src/compat/cpp/graph-to-ir.ts';
import { boardEmitters } from '../src/compat/cpp/board-emitters.ts';
import { MindplusDocumentSession } from '../src/mindplus-document/session.ts';
import { readDocumentZip,strictJson } from '../src/mindplus-document/archive.ts';
import type {GraphCapture}from'../src/compat/cpp/types.ts';
// @ts-expect-error The reviewed ESM component keeps the public declaration next to its entry.
import {generateProgram}from'../../../packages/mindplus-codegen/program/index.mjs';

const definition=createHash('sha256').update(['types','board-emitters','graph-to-ir'].map(name=>readFileSync(new URL('../src/compat/cpp/'+name+'.ts',import.meta.url),'utf8')).join('\n')).digest('hex');
async function capture(path:string|URL):Promise<GraphCapture>{
  const input=readFileSync(path),bytes=input.buffer.slice(input.byteOffset,input.byteOffset+input.length),session=await MindplusDocumentSession.create(bytes,'sample.mp','page1');
  const manifest=session.inspect(),project=strictJson(readDocumentZip(await session.projection()).files.get('project.json')!,5*1024**2,'test')as any,page=manifest.pages[1]!;
  return{source:{documentId:1,editVersion:0,pageId:'page1',pageEditRevision:page.editRevision,adapterId:'ccraft-mindplus-cpp-canonical',definitionSetSha256:definition},project,variableTypes:page.variableTypes!,packages:manifest.packages,sourcePackageIds:page.packageIds,profileId:''};
}
const blink=()=>capture(new URL('../../../.runtime/mindplus-import-20261207/samples/community-uno-blink.mp',import.meta.url));
async function generate(input:GraphCapture){const graph=await graphToProgram(input);assert.equal(graph.ok,true,JSON.stringify(graph));if(!graph.ok)throw Error('unreachable');const result=await generateProgram(graph.ir,{emitters:boardEmitters(graph.ir.board.sourceId)});assert.equal(result.ok,true,JSON.stringify(result));return{graph,result,code:result.files[0].content as string};}

test('real Uno canonical graph generates one setup/loop, exact digital levels and half-second delays without mutating source',async()=>{
  const input=await blink(),before=structuredClone(input),{graph,code}=await generate(input);
  assert.deepEqual(input,before);assert.match(code,/pinMode\(13, OUTPUT\)/);assert.match(code,/digitalWrite\(13, HIGH\)/);assert.match(code,/digitalWrite\(13, LOW\)/);
  assert.equal((code.match(/delay\((?:500|0\.5 \* 1000)\)/g)||[]).length,2);assert.equal((code.match(/void setup\(/g)||[]).length,1);assert.equal((code.match(/void loop\(/g)||[]).length,1);
  assert.ok(code.indexOf('pinMode')<code.indexOf('void loop'));assert.equal(graph.ir.roots.filter(root=>root.phase==='loop').length,1);
  assert.ok(Object.values(graph.locations).some(location=>location.blockId==='rCg)Y7%~QSofUTaU}@m3'));
});

test('own dynamic branches recognize only native disconnected zero-shadow caches, preserving the full capture and rejecting active or unknown extras',async()=>{
  const input=await blink(),target=input.project.targets.find((target:any)=>!target.isStage);
  for(const item of input.project.targets)item.blocks={};
  target.blocks={hat:{opcode:'event_whenarduinobegin',parent:null,next:'loop',fields:{},inputs:{},topLevel:true},loop:{opcode:'control_forever',parent:'hat',next:null,fields:{},inputs:{SUBSTACK:[2,'branch']}},branch:{opcode:'control_if_else_special',parent:'loop',next:null,fields:{COUNT:['1e',null]},inputs:{CONDITION:[1,[4,'0']],CONDITION2:[3,null,[4,'0']],SUBSTACK2:[1,null]},mutation:{tagName:'mutation',children:[],count:'1e'}}};
  const before=structuredClone(input),{graph,code}=await generate(input);assert.deepEqual(input,before);assert.match(code,/if\s*\(0\)/);assert.equal(graph.ignored.filter(item=>item.blockId==='branch'&&item.input).length,2);
  target.blocks.branch.inputs.CONDITION2=[3,'user-reporter',[4,'0']];target.blocks['user-reporter']={opcode:'math_number',fields:{NUM:['5',null]},inputs:{},next:null,parent:'branch'};
  const active=await graphToProgram(input);assert.equal(active.ok,false);if(!active.ok)assert.equal(active.diagnostics[0]!.code,'CANONICAL_ABI');
  target.blocks.branch.inputs.CONDITION2=[3,null,[4,'5']];assert.equal((await graphToProgram(input)).ok,false,'a nondefault retired value is not silently ignored');
  target.blocks.branch.inputs.CONDITION2=[1,[4,'0']];assert.equal((await graphToProgram(input)).ok,false,'an active connected zero is not a retired cache');
});

const sensor=process.env.MINDPLUS_SENSOR_SAMPLE??'C:/Users/flora/Documents/WXWork/1688855910953915/Cache/File/2026-12/模拟气体传感器.mp';
test('real FireBeetle-E gas canonical graph retains one ADC per consumer and empty comparison UI text', {skip:!existsSync(sensor)},async()=>{
  const input=await capture(sensor),before=JSON.stringify(input),{code,graph}=await generate(input);
  assert.equal(JSON.stringify(input),before);assert.equal((code.match(/analogRead\(36\)/g)||[]).length,2);assert.match(code,/>=\s*0/);assert.match(code,/Serial.begin\(9600\)/);assert.match(code,/Serial.print\(analogRead\(36\)\)/);assert.match(code,/Serial.println\("气体指数"\)/);
  const empty=Object.values(graph.ir.nodes).filter(node=>node.sourceOpcode==='text'&&node.fields.TEXT?.value==='');assert.ok(empty.length>=1);
  assert.equal(graph.ir.board.sourceId,'fireBeetleEsp32E');assert.equal(graph.ir.board.profileId,'firebeetle-esp32e-4mb');
});

test('runtime defaults ignore saved scalar/list monitor values and bound type IDs distinguish same-name scopes',async()=>{
  const input=await blink();for(const target of input.project.targets)target.variables={};input.variableTypes=[];
  input.project.targets[0].variables={same:['同名',9876]};input.project.targets[1].variables={same:['同名','saved String']};input.project.targets[1].lists={items:['列表',['saved','contents']]};
  input.variableTypes=[{source:null,canonical:{targetIndex:0,variableId:'same',kind:'scalar',typeId:'number'}},{source:null,canonical:{targetIndex:1,variableId:'same',kind:'scalar',typeId:'string'}},{source:null,canonical:{targetIndex:1,variableId:'items',kind:'list',typeId:'list-string'}}];
  // Detached supported blocks still exercise explicit symbol binding; their saved values never become initializers.
  input.project.targets[0].blocks.number={opcode:'data_variable',fields:{VARIABLE:['同名','same']},inputs:{},next:null,parent:null,topLevel:true};
  input.project.targets[1].blocks.string={opcode:'data_variable',fields:{VARIABLE:['同名','same']},inputs:{},next:null,parent:null,topLevel:true};
  input.project.targets[1].blocks.list={opcode:'data_listcontents',fields:{LIST:['列表','items']},inputs:{},next:null,parent:null,topLevel:true};
  const {code,graph}=await generate(input);assert.doesNotMatch(code,/9876|saved String|push_back\("saved"/);assert.match(code,/volatile float .* = 0;/);assert.match(code,/String .* = "";/);assert.match(code,/SimpleList<String>/);assert.notEqual(graph.ir.symbols[0]!.key,graph.ir.symbols[1]!.key);
});

test('unknown detached blocks, graph cycles, extra main hats and foreign board identities fail without dropping nodes',async()=>{
  for(const [expected,mutate]of [
    ['OPCODE_UNSUPPORTED',(input:GraphCapture)=>{input.project.targets[1].blocks.unknown={opcode:'notReviewed.run',inputs:{},fields:{},next:null,parent:null,topLevel:true};}],
    ['GRAPH_CYCLE',(input:GraphCapture)=>{const hat=Object.values(input.project.targets[1].blocks).find((b:any)=>b.opcode==='event_whenarduinobegin')as any;hat.next=Object.keys(input.project.targets[1].blocks).find(id=>input.project.targets[1].blocks[id]===hat);}],
    ['MAIN_HEADER_COUNT',(input:GraphCapture)=>{input.project.targets[1].blocks.other={opcode:'event_whenarduinobegin',next:null,parent:null,inputs:{},fields:{},topLevel:true};}],
    ['BOARD_UNSUPPORTED',(input:GraphCapture)=>{input.project.device.deviceId='arduinoEsp32';}],
  ]as const){const input=await blink();mutate(input);const before=JSON.stringify(input),result=await graphToProgram(input);assert.equal(result.ok,false);if(!result.ok)assert.equal(result.diagnostics[0]!.code,expected);assert.equal(JSON.stringify(input),before);}
});

test('canonical void procedures bind mutation IDs, typed parameters and recursion without display-name merging',async()=>{
  const input=await blink(),target=input.project.targets[1];target.blocks={
    hat:{opcode:'event_whenarduinobegin',inputs:{},fields:{},next:'call',parent:null,topLevel:true},
    call:{opcode:'procedures_call',fields:{},inputs:{arg:[1,[10,'中文']]},next:null,parent:'hat',mutation:{tagName:'mutation',children:[],proccode:'显示 %s',argumentids:'["arg"]',warp:'false'}},
    def:{opcode:'procedures_definition',fields:{},inputs:{custom_block:[1,'proto']},next:'serial',parent:null,topLevel:true},
    proto:{opcode:'procedures_prototype',fields:{},inputs:{arg:[1,'parameter']},next:null,parent:'def',mutation:{tagName:'mutation',children:[],proccode:'显示 %s',argumentids:'["arg"]',argumentnames:'["内容"]',argumentdefaults:'[""]',warp:'false'}},
    parameter:{opcode:'argument_reporter_string',fields:{VALUE:['内容',null]},inputs:{},parent:'proto',next:null,shadow:true},
    serial:{opcode:'arduino_serial_serialPrint',fields:{EOL:['warp',null]},inputs:{VALUE:[2,'value']},next:'recursive',parent:'def'},
    value:{opcode:'argument_reporter_string',fields:{VALUE:['内容',null]},inputs:{},parent:'serial',next:null},
    recursive:{opcode:'procedures_call',fields:{},inputs:{arg:[2,'recvalue']},next:null,parent:'serial',mutation:{tagName:'mutation',children:[],proccode:'显示 %s',argumentids:'["arg"]',warp:'false'}},
    recvalue:{opcode:'argument_reporter_string',fields:{VALUE:['内容',null]},inputs:{},parent:'recursive',next:null},
  };
  const {graph,code}=await generate(input);assert.equal(graph.ir.procedures.length,1);assert.match(code,/void DF_.*\(String /);assert.match(code,/Serial.println\([A-Za-z_]\w*\)/);assert.match(code,/\("中文"\)/);
  target.blocks.call.mutation.argumentids='["foreign"]';target.blocks.call.inputs={foreign:[1,[10,'中文']]};const bad=await graphToProgram(input);assert.equal(bad.ok,false);if(!bad.ok)assert.equal(bad.diagnostics[0]!.code,'PROCEDURE_SIGNATURE');
});
