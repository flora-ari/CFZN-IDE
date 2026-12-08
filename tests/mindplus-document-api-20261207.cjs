// Source-only C1 checks: no dist writes, service, network or native serial binding.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { mkdtemp, rm } = require('node:fs/promises');
const { createHash } = require('node:crypto');
const { join, resolve, sep } = require('node:path');
const { tmpdir } = require('node:os');
const { Readable } = require('node:stream');
const { buffer } = require('node:stream/consumers');
const { test } = require('node:test');
const ts = require('../apps/api/node_modules/typescript');
const { ZipFile } = require('../apps/api/node_modules/yazl');
require.extensions['.ts'] = (module, filename) => module._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS, esModuleInterop: true, experimentalDecorators: true },
}).outputText, filename);
const { Logger } = require('../apps/api/node_modules/@nestjs/common');
Logger.overrideLogger(false);
const { validateProjectArchive, assertProjectDocumentUpgrade } = require('../apps/api/src/projects/project-archive.validator.ts');
const { documentJson } = require('../apps/api/src/projects/mindplus-document.validator.ts');
const { LocalProjectStore } = require('../apps/api/src/projects/local-project.store.ts');
const { MinioProjects } = require('../apps/api/src/ide/projects.ts');
const { openIdeState } = require('../apps/api/src/ide/state.ts');

const {unzipSync}=require('../apps/web/node_modules/fflate');
(async()=>{
const sourcePath='.runtime/mindplus-import-20261207/samples/community-uno-blink.mp',sourceZip=fs.readFileSync(sourcePath),entries=unzipSync(sourceZip),raw=JSON.parse(Buffer.from(entries['project.json']).toString()),files=[],payloads=new Map(),sourceEntries=[],dirs=[];
const sha=x=>createHash('sha256').update(x).digest('hex');function add(b,role,alias){b=Buffer.from(b);const h=sha(b),id='sha256:'+h;let r=files.find(x=>x.id===id);if(!r){r={id,sha256:h,sizeBytes:b.length,storagePath:'cfzn/mindplus/files/'+h,aliases:[],roles:[]};files.push(r);payloads.set(r.storagePath,b);}if(!r.roles.includes(role))r.roles.push(role);if(alias&&!r.aliases.includes(alias)){r.aliases.push(alias);payloads.set(alias,b);}return id;}
for(const[name,data]of Object.entries(entries)){if(name.endsWith('/')){dirs.push(name);continue;}sourceEntries.push({path:name,fileId:add(data,name==='project.json'?'source-project':'resource')});}
const sourceId=sourceEntries.find(x=>x.path==='project.json').fileId,canonical=Buffer.from(JSON.stringify({targets:[],programMode:'realtime'})),projectId=add(canonical,'canonical-project','project.json'),editorId=add(Buffer.from('{"version":1,"codeMode":"generated"}'),'editor-metadata','cfzn/editor.json');
const packages=[],bySource=new Map();for(const p of Object.values(raw).filter(x=>x&&Array.isArray(x.targets)))for(const id of [...(p.extensions??[]),...(p.thirdExtensions??[])]){assert.equal(typeof id,'string');if(!bySource.has(id)){const key='package-'+packages.length;bySource.set(id,key);packages.push({id:key,kind:'extension',origin:'reference',sourceId:id,version:null,language:null,files:[],contentSha256:null});}}
const pages=['page0','page1','page2'].filter(k=>raw[k]).map((id,index)=>{const canonicalPage=id==='page0',variableTypes=[];if(canonicalPage)raw[id].targets.forEach((t,targetIndex)=>{for(const table of ['variables','strings','mcvariables','lists'])for(const[variableId,v]of Object.entries(t[table]??{}))variableTypes.push({source:{targetIndex,variableId,table,declaredType:null,valueKind:table==='lists'?'list':typeof v[1]==='number'?'number':typeof v[1]==='string'?'string':'other'},canonical:null});});return{id,mode:{kind:index===0?'realtime':index===1?'cpp':'python',sourceMode:null,sourceLanguage:raw[id].pageInfo?.codeLanguage??null,editorKind:'blocks'},raw:{projectFileId:sourceId,jsonPointer:'/'+id},canonical:canonicalPage?{kind:'openblock-v1',projectFileId:projectId,editorFileId:editorId,bindings:[],packageIds:[]}:null,variableTypes:canonicalPage?variableTypes:null,packageIds:[...(raw[id].extensions??[]),...(raw[id].thirdExtensions??[])].map(x=>bySource.get(x)),editRevision:0,migration:{state:canonicalPage?'canonical':'raw-only',adapterId:canonicalPage?'older-independent-adapter':null,adapterVersion:canonicalPage?'0.1':null,definitionSetSha256:canonicalPage?'a'.repeat(64):null,steps:canonicalPage?['test-fixture.v1']:[],inverse:'unavailable'}}});
const document={schemaVersion:1,engineId:'mindplus-document',activePageId:'page0',source:{family:'mindplus1',format:'mp',container:'legacy-paged',fileName:'community-uno-blink.mp',applicationVersion:null,versionTimestamp:null,archiveSha256:sha(sourceZip),archiveSizeBytes:sourceZip.length,projectFileId:sourceId,configFileId:null,originalActivePageId:'page'+raw.pageIndex,entries:sourceEntries,directories:dirs},pages,files,packages};
async function pack(){const z=new ZipFile();for(const[p,b]of payloads)z.addBuffer(b,p);z.addBuffer(Buffer.from(JSON.stringify(document)),'cfzn/mindplus/document.json');z.end();return buffer(z.outputStream);}
const archive=await pack();const valid=await validateProjectArchive(archive);assert.ok(valid.sourceFingerprint);const localDir=await mkdtemp(join(tmpdir(),'cfzn-c1-independent-'));try{const store=new LocalProjectStore(localDir);await store.initialize();const p=await store.create('real source preserved',archive);assert.deepEqual((await store.readContent(p.id)).archive,archive);const z=new ZipFile();z.addBuffer(canonical,'project.json');z.end();const ordinary=await buffer(z.outputStream);await assert.rejects(store.replaceContent(p.id,1,ordinary),e=>e.getResponse().error.code==='DOCUMENT_DOWNGRADE_BLOCKED');assert.deepEqual((await store.readContent(p.id)).archive,archive);}finally{assert.ok(resolve(localDir).startsWith(resolve(tmpdir())+sep));await rm(localDir,{recursive:true,force:true});}
fs.mkdirSync('tests/evidence/mindplus-full-20261207/c1',{recursive:true});fs.writeFileSync('tests/evidence/mindplus-full-20261207/c1/backend-real-source.json',JSON.stringify({result:'PASS',sourceSha:sha(sourceZip),sourceEntries:sourceEntries.length,rawPages:pages.length,archiveBytes:archive.length,validSourceFingerprint:true,localStoreBytesExact:true,downgradeBlocked:true,boundary:'Actual original source entries in hand-built canonical-empty C1 fixture, actual API validator/localstore; not frontend conversion, GUI, HTTP, real account or MinIO. Existing23 tests separately cover account fake-object store and revision order.'},null,2));console.log('PASS actual real-source full container validator/localstore/no-downgrade');
})().catch(e=>{console.error(e);process.exitCode=1});
