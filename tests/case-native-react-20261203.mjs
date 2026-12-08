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
const model=new CaseLibraryModel({catalog:async()=>model.catalog},async()=>({outcome:'cancelled'}));
model.catalog={schemaVersion:1,version:'a'.repeat(64),categories:[],items:[{id:'case',title:'Case title',description:'A real description',categoryIds:[],coverUrl:'/cover.png',availability:'ready',defaultVariantId:'normal',sources:[],variants:[{id:'normal',label:'normal',fileName:'case.sb3',availability:'ready',archive:{url:'/archive',format:'sb3',contentType:'application/octet-stream',sizeBytes:1,sha256:'b'.repeat(64)}}]}]};
const catalogArg=process.argv.find(a=>a.startsWith('--catalog='));if(catalogArg)model.catalog=JSON.parse(fs.readFileSync(catalogArg.slice(10)));
const data=renderCaseLibrary(R,'NativeLibrary',{intl:{formatMessage:m=>m.defaultMessage},onRequestClose(){}},model).props.data;
const failures=[];
function validate(node){if(node==null||typeof node==='boolean'||typeof node==='string'||typeof node==='number')return;if(Array.isArray(node)){node.forEach(validate);return;}if(R.isValidElement(node)){if(typeof node.type==='function'&&!node.type.prototype?.render){validate(node.type(node.props));return;}R.Children.toArray(node.props.children).forEach(validate);return;}R.Children.toArray(node);}
for(const props of data){try{validate(new NativeCard({...props,iconURL:props.rawURL}).render());}catch(error){failures.push({id:props.id,message:error.message});}}
const expectError=process.argv.includes('--expect-error');if(expectError)assert.match(failures[0]?.message||'',/31|Objects are not valid/);else assert.deepEqual(failures,[]);
fs.mkdirSync('tests/evidence/case-native-react-20261203',{recursive:true});fs.writeFileSync('tests/evidence/case-native-react-20261203/'+(expectError?'before.json':'after.json'),JSON.stringify({reactVersion:R.version,hooksPresent:true,actualNativeCard:true,cards:data.length,described:data.filter(i=>i.description).length,failures,expected:expectError?'reproduced original error':'valid original React children',scope:'actual shipped React children validation and original NativeCard render; CSS/icon imports stubbed, no DOM/reconciler/browser lifecycle'},null,2));
console.log(JSON.stringify({react:R.version,cards:data.length,invalidChildren:failures.length,expectError}));
