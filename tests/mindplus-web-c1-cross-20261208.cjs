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


(async()=>{const file=process.argv[2]||'apps/web/evidence/mindplus-document-c1-20261207/frontend-complete.ob',archive=fs.readFileSync(file),result=await validateProjectArchive(archive);assert.ok(result.sourceFingerprint);const directory=await mkdtemp(join(tmpdir(),'cfzn-c1-cross-'));let state;try{const store=new LocalProjectStore(directory);await store.initialize();const p=await store.create('frontend C1',archive);assert.deepEqual((await store.readContent(p.id)).archive,archive);state=await openIdeState(directory+'/account');const objects=new Map();const fake={probe:async()=>{},get:async k=>Readable.from([objects.get(k)]),put:async(k,v)=>objects.set(k,Buffer.from(v)),remove:async k=>objects.delete(k)};const account=new MinioProjects(state,{maxBytes:128*1024**2,quotaBytes:1024**3,maxCount:200},fake);const q=await account.create('fixed-test-owner','frontend C1',archive);assert.deepEqual([...objects.values()][0],archive);const z=new ZipFile();const entries=require('../apps/web/node_modules/fflate').unzipSync(archive);for(const [name,body]of Object.entries(entries))if(name!=='cfzn/mindplus/document.json')z.addBuffer(Buffer.from(body),name);z.end();const plain=await buffer(z.outputStream);for(const run of [()=>store.replaceContent(p.id,1,plain),()=>account.replace('fixed-test-owner',q.id,1,plain)])await assert.rejects(run,e=>e.getResponse().error.code==='DOCUMENT_DOWNGRADE_BLOCKED');assert.deepEqual((await store.readContent(p.id)).archive,archive);assert.deepEqual([...objects.values()][0],archive);fs.mkdirSync('tests/evidence/mindplus-web-20261208/c1',{recursive:true});fs.writeFileSync('tests/evidence/mindplus-web-20261208/c1/api-cross.json',JSON.stringify({result:'PASS',file,sha256:createHash('sha256').update(archive).digest('hex'),bytes:archive.length,actualValidator:true,anonymousBytesExact:true,accountFakeObjectBytesExact:true,downgradeBlockedBoth:true,boundary:'Actual frontend session-produced archive, actual API validator/localstore/account store with temporary SQLite and fake objects; not HTTP/browser authentication or real MinIO.'},null,2));console.log('PASS selected frontend archive actual API validator/both stores/downgrade');}finally{state?.close();assert.ok(resolve(directory).startsWith(resolve(tmpdir())+sep));await rm(directory,{recursive:true,force:true});}})().catch(e=>{console.error(e);process.exitCode=1});

