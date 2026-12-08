import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {unzipSync} from '../apps/web/node_modules/fflate/esm/index.mjs';
import {webpack} from '../.runtime/sb2-compat-independent-20261203/loader.mjs';
const root='.runtime/sb2-compat-independent-20261203',out='tests/evidence/sb2-compat-20261203';fs.mkdirSync(out,{recursive:true});
const hash=(b,kind='sha256')=>createHash(kind).update(b).digest('hex');
const id=159330855;
const get=async url=>{const r=await fetch(url,{signal:AbortSignal.timeout(30000)});assert.equal(r.status,200,'Official request failed');return r;};
const metadata=await (await get(`https://api.scratch.mit.edu/projects/${id}`)).json();
assert.ok(metadata.project_token,'Token is required and stays only in memory');
const bytes=Buffer.from(await(await get(`https://projects.scratch.mit.edu/${id}?token=${encodeURIComponent(metadata.project_token)}`)).arrayBuffer());
const project=JSON.parse(bytes);assert.ok(project.objName);assert.ok(!project.targets);
fs.writeFileSync(root+'/original-sb2.json',bytes);
const media=new Set();
function walk(value){if(typeof value==='string'&&/^[a-f0-9]{32}\.(svg|png|jpg|jpeg|wav|mp3)$/i.test(value))media.add(value);else if(Array.isArray(value))value.forEach(walk);else if(value&&typeof value==='object')Object.values(value).forEach(walk);}
walk(project);assert.ok(media.size);
const storage=webpack(92).a;
const downloads=[];
for(const name of media){const data=Buffer.from(await(await get(`https://assets.scratch.mit.edu/internalapi/asset/${name}/get/`)).arrayBuffer());const [assetId,format]=name.split('.');assert.equal(hash(data,'md5'),assetId,name);const type=['wav','mp3'].includes(format)?storage.AssetType.Sound:format==='svg'?storage.AssetType.ImageVector:storage.AssetType.ImageBitmap;storage.builtinHelper._store(type,format,new Uint8Array(data),assetId);downloads.push({name,bytes:data.length,sha256:hash(data)});}
const VM=webpack(1180);const vm=new VM();vm.attachStorage(storage);
try{
 await vm.loadProject(bytes.toString('utf8'));
 const targets=vm.runtime.targets.filter(t=>t.isOriginal);
 assert.ok(targets.length>=1);assert.equal(targets.filter(t=>t.isStage).length,1);
 const failedAssets=[];for(const t of targets){for(const a of [...t.sprite.costumes,...t.sprite.sounds])if(a.broken||!a.asset)failedAssets.push({target:t.getName(),name:a.name,broken:!!a.broken});}assert.deepEqual(failedAssets,[]);
 const saved=await vm.saveProjectSb3();const sb3=Buffer.from(await saved.arrayBuffer());const zip=unzipSync(sb3);assert.ok(zip['project.json']);const json=JSON.parse(Buffer.from(zip['project.json']));assert.ok(Array.isArray(json.targets));
 const missing=[];let references=0;for(const t of json.targets)for(const a of [...t.costumes,...t.sounds]){references++;const file=a.md5ext||a.assetId+'.'+a.dataFormat;if(!zip[file])missing.push(file);else assert.equal(hash(zip[file],'md5'),a.assetId,file);}
 assert.deepEqual(missing,[]);assert.equal(json.targets.length,targets.length);
 fs.writeFileSync(root+'/159330855.sb3',sb3);
 fs.writeFileSync(out+'/result.json',JSON.stringify({result:'PASS',sourceProjectId:id,inputFormat:'scratch2-json objName',inputBytes:bytes.length,inputSha256:hash(bytes),media:downloads,originalTargets:targets.map(t=>({name:t.getName(),isStage:t.isStage,costumes:t.sprite.costumes.length,sounds:t.sprite.sounds.length})),outputFormat:'self-contained sb3 ZIP',outputBytes:sb3.length,outputSha256:hash(sb3),outputTargets:json.targets.length,assetReferences:references,zipEntries:Object.keys(zip).length,missingAssets:missing,greenFlag:false,engineStarted:false,scope:'Actual unmodified bundled VM and GUIStorage factories, bootstrap entry exposure only; media preloaded in GUIStorage from official MD5 endpoints; no renderer/audio engine/native/browser/service/MinIO'},null,2));
 console.log(JSON.stringify({result:'PASS',input:'scratch2-json',media:media.size,targets:targets.length,sb3Bytes:sb3.length,assetReferences:references,missing:missing.length}));
}finally{vm.runtime.dispose();}
