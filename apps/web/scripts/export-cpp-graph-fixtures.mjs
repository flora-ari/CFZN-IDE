// Pure C3 handoff: reads real source archives and the frozen codegen component;
// writes isolated IR/C++ evidence only. No GUI build, service, compiler or hardware.
import fs from 'node:fs';import path from 'node:path';import {createHash}from'node:crypto';
import {MindplusDocumentSession}from'../src/mindplus-document/session.ts';
import {readDocumentZip,strictJson}from'../src/mindplus-document/archive.ts';
import {graphToProgram}from'../src/compat/cpp/graph-to-ir.ts';
import {boardEmitters}from'../src/compat/cpp/board-emitters.ts';
import {generateProgram}from'../../../packages/mindplus-codegen/program/index.mjs';
const root=path.resolve(import.meta.dirname,'../../..'),output=path.join(root,'.runtime/mindplus-c3-frontend-20261207/pure');fs.mkdirSync(output,{recursive:true});
const sources=['apps/web/src/compat/cpp/types.ts','apps/web/src/compat/cpp/graph-to-ir.ts','apps/web/src/compat/cpp/board-emitters.ts','packages/mindplus-codegen/program/evidence/verification.json'];
const hashes=Object.fromEntries(sources.sort().map(name=>[name,createHash('sha256').update(fs.readFileSync(path.join(root,name))).digest('hex')]));
const definition=createHash('sha256').update(JSON.stringify(hashes)).digest('hex');
const examples=[['uno',path.join(root,'.runtime/mindplus-import-20261207/samples/community-uno-blink.mp')],['firebeetle',process.env.MINDPLUS_SENSOR_SAMPLE??'C:/Users/flora/Documents/WXWork/1688855910953915/Cache/File/2026-12/模拟气体传感器.mp']];
const results=[];
for(const[name,file]of examples){
  const input=fs.readFileSync(file),bytes=input.buffer.slice(input.byteOffset,input.byteOffset+input.length),session=await MindplusDocumentSession.create(bytes,'sample.mp','page1');
  const manifest=session.inspect(),page=manifest.pages[1],project=strictJson(readDocumentZip(await session.projection()).files.get('project.json'),5*1024**2,'project');
  const capture={source:{documentId:1,editVersion:0,pageId:'page1',pageEditRevision:0,adapterId:'ccraft-mindplus-cpp-canonical',definitionSetSha256:definition},project,variableTypes:page.variableTypes,packages:manifest.packages,sourcePackageIds:page.packageIds,profileId:''};
  const graph=await graphToProgram(capture);if(!graph.ok)throw Error(JSON.stringify(graph.diagnostics));
  const generated=await generateProgram(graph.ir,{emitters:boardEmitters(graph.ir.board.sourceId)});if(!generated.ok)throw Error(JSON.stringify(generated.diagnostics));
  fs.writeFileSync(path.join(output,name+'.ir.json'),JSON.stringify(graph.ir,null,2));fs.writeFileSync(path.join(output,name+'.locations.json'),JSON.stringify(graph.locations,null,2));fs.writeFileSync(path.join(output,name+'.result.json'),JSON.stringify(generated,null,2));fs.writeFileSync(path.join(output,name+'.ino'),generated.files[0].content);
  results.push({name,sourceSha256:createHash('sha256').update(input).digest('hex'),nodes:Object.keys(graph.ir.nodes).length,sourceBlocks:Object.values(project.targets).reduce((count,target)=>count+Object.keys(target.blocks).length,0),files:generated.files.map(file=>({path:file.path,sizeBytes:file.sizeBytes,sha256:file.sha256})),dependencies:generated.dependencies});
}
fs.writeFileSync(path.join(output,'report.json'),JSON.stringify({result:'PASS',hashes,fixtureDefinitionSetSha256:definition,results,boundary:'Real original MP -> current C1 canonical -> pure graph adapter -> frozen C3 program with site-owned board emitters. Fixture identity is the exact current pure-source recipe, not the final production definition set. No GUI/compile/upload/runtime PASS implied. No VM factory, user archive or package source modified.'},null,2));console.log(JSON.stringify({result:'PASS',output,results},null,2));
