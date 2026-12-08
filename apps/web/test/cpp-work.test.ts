import test from'node:test';import assert from'node:assert/strict';import{readFileSync}from'node:fs';import{unzipSync,strFromU8}from'fflate';
import{createCppWork,matchesCppBuild,type EngineTarget,type LibraryBundle}from'../src/engine/cpp-work.ts';
import{cppSnapshot,contentSha256,stableJson,type SnapshotParts}from'../src/compat/cpp/snapshot.ts';
// @ts-expect-error Reviewed independent ESM fixtures.
import{counterIR}from'../../../packages/mindplus-codegen/program/fixtures/ir.mjs';
// @ts-expect-error Reviewed independent ESM entry with index.d.ts public types.
import{generateProgram}from'../../../packages/mindplus-codegen/program/index.mjs';

const target:EngineTarget={instanceId:'fixture-link',runtimeId:'ccraft-arduino-cli-win-x64-v1',runtimeVersion:'1.0.0',resourceManifestSha256:'a'.repeat(64),profileId:'uno-avr',profileIdentitySha256:'b'.repeat(64),deviceId:'arduinoUno'};
const parts=():SnapshotParts=>({project:{programMode:'upload',targets:[]},editor:{codeMode:'generated'},variableTypes:[],modules:[],board:{sourceId:'arduino',deviceId:'arduinoUno',profileId:'uno-avr',profileIdentitySha256:'b'.repeat(64)},generator:{id:'ccraft-mindplus-cpp-canonical',version:'1.0.0',definitionSetSha256:'1'.repeat(64)}});
const uuid='00000000-0000-4000-8000-000000000001';
test('snapshot recipe uses UTF16 object keys, exact Unicode and array order and rejects hidden nonfinite or unknown metadata',async()=>{
  const a=parts(),b=parts();a.project={z:1,'𐀀':'surrogate','\ue000':'bmp',a:[1,2]};b.project={a:[1,2],'\ue000':'bmp','𐀀':'surrogate',z:1};
  assert.equal((await cppSnapshot(a)).sha256,(await cppSnapshot(b)).sha256);assert.ok(stableJson(a.project).indexOf('𐀀')<stableJson(a.project).indexOf('\ue000'));
  (b.project as any).a.reverse();assert.notEqual((await cppSnapshot(a)).sha256,(await cppSnapshot(b)).sha256);
  await assert.rejects(cppSnapshot({...parts(),editor:{codeMode:'generated',token:'secret'}}as any),/结构无效/);await assert.rejects(cppSnapshot({...parts(),project:{bad:Infinity}}),/非有限/);
});

test('complete work preserves fixed ZIP bytes and prevents reusing a build after header-only, dependency or page changes',async()=>{
  const generated=await generateProgram(counterIR());assert.equal(generated.ok,true);
  generated.files.push({path:'detail.h',language:'header',content:'#define N 1\n',sizeBytes:12,sha256:await contentSha256(new TextEncoder().encode('#define N 1\n'))});
  const ticket=await createCppWork(generated,parts(),target,[],uuid),again=await createCppWork(generated,parts(),target,[],uuid);
  assert.deepEqual(ticket.bytes,again.bytes);assert.equal(ticket.inputSha256,again.inputSha256);assert.equal(await matchesCppBuild(ticket,generated,parts(),target,[]),true);
  const zip=unzipSync(ticket.bytes),work=JSON.parse(strFromU8(zip['work.json']!));assert.equal(work.entryFile,'sketch/sketch.ino');assert.ok(work.files.some((file:any)=>file.path==='sketch/detail.h'));
  generated.files[1].content='#define N 2\n';generated.files[1].sha256=await contentSha256(new TextEncoder().encode(generated.files[1].content));
  assert.equal(await matchesCppBuild(ticket,generated,parts(),target,[]),false,'entry remains identical while an auxiliary header changes');
  generated.source.editVersion++;assert.equal(await matchesCppBuild(ticket,generated,parts(),target,[]),false);
  await assert.rejects(createCppWork(generated,parts(),{...target,profileIdentitySha256:'c'.repeat(64)},[],uuid),/目标不一致/);
});

test('original SimpleList/DFString complete resource trees are verified and bundled without claiming prior Profile QA',async()=>{
  const manifest=JSON.parse(readFileSync(new URL('../../../packages/mindplus-runtime-resources/manifest.json',import.meta.url),'utf8'));
  const libraries:LibraryBundle[]=manifest.libraries.map((lib:any)=>({id:lib.id,version:lib.sourceVersion,treeSha256:lib.treeSha256,files:lib.files.map((file:any)=>({path:file.path,content:readFileSync(new URL('../../../packages/mindplus-runtime-resources/cpp/'+lib.id+'/'+file.path,import.meta.url),'utf8'),sizeBytes:file.sizeBytes,sha256:file.sha256}))}));
  const generated=await generateProgram(counterIR());generated.dependencies.push(...libraries.map(lib=>({id:lib.id,version:null,sourceSha256:null,resolution:'unresolved',requiredBy:['fixture']})));
  const ticket=await createCppWork(generated,parts(),target,libraries,uuid);assert.equal(ticket.work.dependencies.length,2);assert.ok(ticket.work.files.some((file:any)=>file.path==='libraries/DFString/DFString.cpp'));
  const broken=structuredClone(libraries);broken[0]!.files[0]!.content+='tampered';await assert.rejects(createCppWork(generated,parts(),target,broken,uuid),/摘要或大小/);
  generated.dependencies.push({id:'dfrobotRandomSeed',version:null,sourceSha256:null,resolution:'unresolved',requiredBy:['random']});await assert.rejects(createCppWork(generated,parts(),target,libraries,uuid),/完整资源.*dfrobotRandomSeed/);
});
