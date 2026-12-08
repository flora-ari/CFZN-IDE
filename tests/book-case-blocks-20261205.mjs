import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {renderCaseLibrary,CaseLibraryModel} from '../apps/web/src/case-library.ts';
const scope={};scope.window=scope;scope.self=scope;vm.runInNewContext(fs.readFileSync('apps/web/dist/openblock-vendor/react-16.min.js','utf8'),scope);const R=scope.React;
assert.equal(R.version,'16.14.0');assert.equal(typeof R.useState,'function');
const gui=fs.readFileSync('apps/web/dist/openblock-vendor/openblock-gui.js','utf8');
const start=gui.indexOf('// CONCATENATED MODULE: ./src/components/library-item/library-item.jsx'),end=gui.indexOf('library_item_LibraryItemComponent.propTypes =',start);assert.ok(start>0&&end>start);
const cssAt=gui.indexOf('.library-item_featured-item'),localsAt=gui.indexOf('exports.locals =',cssAt)+'exports.locals ='.length;
const locals=JSON.parse(gui.slice(localsAt,gui.indexOf('\n};',localsAt)+2));
const names=['external_react_default','library_item_default','classnames_default','index_es','bluetooth_default','serialport_default','internet_connection_default','program_mode_realtime_default','program_mode_upload_default','program_language_block_default','program_language_c_default','program_language_cpp_default','program_language_python_default','program_language_microPython_default'];
const cn=(...args)=>args.flatMap(x=>typeof x==='string'?[x]:x&&typeof x==='object'?Object.keys(x).filter(k=>x[k]):[]).join(' ');
const NativeCard=new Function(...names,gui.slice(start,end)+';return library_item_LibraryItemComponent;')({a:R},{a:locals},()=>cn,{a:({defaultMessage})=>defaultMessage},...names.slice(4).map(()=>({a:'qa-icon.svg'})));

const {createHash}=await import('node:crypto');const {unzipSync}=await import('../apps/web/node_modules/fflate/esm/index.mjs');
const sha=b=>createHash('sha256').update(b).digest('hex'),root='.runtime/case-blocks-20261205/';
const mappingBytes=fs.readFileSync('docs/design/book-case-blocks-mapping-20261205.json');assert.equal(sha(mappingBytes),'50855624be81631babab5b361856dfa622b390c2070368b9c5d6cc4182cf222c');const mapping=JSON.parse(mappingBytes);
const base=JSON.parse(fs.readFileSync('.runtime/case-descriptions-20261203/index.zh.json')),candidateBytes=fs.readFileSync(root+'catalog.candidate.private.json'),candidate=JSON.parse(candidateBytes),catalog=JSON.parse(fs.readFileSync(root+'catalog.candidate.public.json'));
assert.equal(sha(candidateBytes),'f255ffb69982b1d541a1ddcdef9fbf8c5d83c269a8faed770e1ce311ea09ade0');
const manifest=JSON.parse(fs.readFileSync('.runtime/case-import-20261203/collected/manifest.json'));const included=new Map(mapping.items.map(r=>[r.sourceCaseId+'/'+r.sourceVariantId,r])),excluded=new Map(mapping.excluded.map(r=>[r.sourceCaseId+'/'+r.sourceVariantId,r]));assert.equal(included.size,117);assert.equal(excluded.size,75);let audited=0;
for(const item of manifest.items.filter(i=>i.sources.some(s=>s.kind==='local')))for(const variant of item.variants){const bytes=fs.readFileSync('.runtime/case-import-20261203/collected/'+variant.file),z=unzipSync(bytes,{filter:f=>f.name==='project.json'}),p=JSON.parse(Buffer.from(z['project.json']).toString());const has=p.targets.some(t=>Object.values(t.blocks??{}).some(b=>b&&typeof b==='object'&&!Array.isArray(b)&&!b.shadow&&b.topLevel));const key=item.id+'/'+variant.id,row=(has?included:excluded).get(key);assert.ok(row,key);assert.equal(row.archiveSha256,sha(bytes));assert.equal((has?excluded:included).has(key),false);audited++;}
assert.equal(audited,192);
// Execute the publisher's own pure construction block against local reviewed index only.
const publisher=fs.readFileSync('deploy/publish-book-case-blocks.mjs','utf8');const code=publisher.slice(publisher.indexOf('const book ='),publisher.indexOf('assert(bytes.length <= MAX_INDEX_BYTES)'));
const {createRequire}=await import('node:module');const require=createRequire(import.meta.url);const {parseIndex}=require('../apps/api/dist/cases/schema.js');const constructed=new Function('assert','mapping','before','parseIndex','digest',code+';return {bytes,after,version};')(assert,mapping,{value:base},parseIndex,sha);assert.equal(sha(constructed.bytes),sha(candidateBytes));assert.deepEqual(constructed.after,candidate);
const book=i=>i.sources.some(s=>s.kind==='local');assert.deepEqual(candidate.items.filter(i=>!book(i)),base.items.filter(i=>!book(i)));assert.equal(candidate.items.filter(i=>!book(i)).length,106);
const requests=[];const model=new CaseLibraryModel({catalog:async()=>catalog},async input=>{requests.push(input);return{outcome:'opened'};});model.catalog=catalog;
const rendered=renderCaseLibrary(R,'NativeLibrary',{intl:{formatMessage:m=>m.defaultMessage},onRequestClose(){}},model);const data=rendered.props.data;let selects=0;
function walk(n){if(n==null||typeof n==='boolean'||typeof n==='string'||typeof n==='number')return;if(Array.isArray(n)){n.forEach(walk);return;}if(R.isValidElement(n)){if(n.type==='select')selects++;if(typeof n.type==='function'&&!n.type.prototype?.render){walk(n.type(n.props));return;}R.Children.toArray(n.props.children).forEach(walk);return;}R.Children.toArray(n);}
for(const item of catalog.items.filter(book)){assert.equal(item.variants.length,1);const props=data.find(d=>d.id===item.id);assert.ok(props);walk(new NativeCard({...props,iconURL:props.rawURL}).render());await model.open(item);const req=requests.at(-1);assert.deepEqual(req,{caseId:item.id,variantId:item.variants[0].id,version:catalog.version});assert.equal(item.defaultVariantId,item.variants[0].id);assert.ok(!/普通版|答案版|版本/.test(props.name));}
assert.equal(selects,0);assert.equal(requests.length,117);
const result={result:'PASS',actualArchives:audited,valid:117,excluded:75,totalCards:candidate.items.length,totalVariants:candidate.items.reduce((n,i)=>n+i.variants.length,0),externalDeepEqual:106,publisherSha:constructed.version,react:R.version,nativeCards:117,selects,defaultOpenRequests:requests.length,requests,cssSha:sha(fs.readFileSync('apps/web/src/case-library.css')),boundary:'Offline actual SB3 project.json, publisher pure construction, shipped React16 and NativeCard children plus actual model.open; no browser DOM, API/network/archive download or publication.'};fs.writeFileSync('tests/evidence/book-case-blocks-20261205/final.json',JSON.stringify(result,null,2));console.log(JSON.stringify({...result,requests:undefined}));
