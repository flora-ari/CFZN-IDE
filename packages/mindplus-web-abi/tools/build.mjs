import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { createHash } from 'node:crypto';
import { loadCodeInputs,CODE_LOCK_SHA,HISTORICAL_R2_FREEZE_SHA } from './code-input.mjs';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..'),repo=resolve(root,'../..');
const require=createRequire(join(repo,'apps/web/package.json')),ts=require('typescript');
const sha=b=>createHash('sha256').update(b).digest('hex');
const resourcesOption=process.argv.indexOf('--resources-root');
if(resourcesOption!==-1&&(!process.argv[resourcesOption+1]||process.argv[resourcesOption+1].startsWith('--')))throw Error('--resources-root requires an explicit directory');
const resources=resourcesOption===-1?join(repo,'packages/mindplus-web-resources'):resolve(repo,process.argv[resourcesOption+1]);
const {lock,readObject}=loadCodeInputs(resources,root);
const check=process.argv.includes('--check');
function output(name,body){const p=join(root,name);if(check){if(readFileSync(p,'utf8')!==body)throw Error('Generated source mismatch '+name);}else{mkdirSync(dirname(p),{recursive:true});writeFileSync(p,body);}}
const literal=n=>n&&ts.isStringLiteralLike(n)?n.text:null;
const walk=(n,fn)=>{fn(n);ts.forEachChild(n,c=>walk(c,fn));};
const records=[];
for(const item of lock.collected){
 const bytes=readObject(item.main);
 let source=bytes.toString('utf8'),replacements=[],transforms=[],diagnostics=[];
 // Decode only a factory whose sole statement is eval(one literal). No eval is run.
 const sf=ts.createSourceFile(item.resourceId,source,ts.ScriptTarget.Latest,true,ts.ScriptKind.JS);
 walk(sf,n=>{
  if(!ts.isFunctionExpression(n))return;
  const statements=[...n.body.statements];
  while(statements.length&&ts.isExpressionStatement(statements[0])&&ts.isStringLiteral(statements[0].expression)&&statements[0].expression.text==='use strict')statements.shift();
  if(statements.length!==1)return;
  const st=statements[0];if(!ts.isExpressionStatement(st)||!ts.isCallExpression(st.expression))return;
  const call=st.expression;if(call.expression.getText(sf)!=='eval'||call.arguments.length!==1||literal(call.arguments[0])===null)return;
  const text=call.arguments[0].text,parsed=ts.createSourceFile('decoded.js',text,ts.ScriptTarget.Latest,true,ts.ScriptKind.JS);
  if(parsed.parseDiagnostics.length)throw Error('Decoded syntax error');
  replacements.push({start:st.getStart(sf),end:st.end,text:text+'\n'});
  transforms.push({kind:'literal-eval-body',strictPrologue:n.body.statements.length!==statements.length,start:st.getStart(sf),end:st.end,originalSha256:sha(source.slice(st.getStart(sf),st.end)),decodedSha256:sha(text)});
 });
 for(const r of replacements.sort((a,b)=>b.start-a.start))source=source.slice(0,r.start)+r.text+source.slice(r.end);
 let decoded=ts.createSourceFile('decoded-main.js',source,ts.ScriptTarget.Latest,true,ts.ScriptKind.JS);
 const helperReplacements=[],helperSourceSha=sha(source),coordinateSpace=transforms.length?'after-literal-eval-decoding':'original-main';
 walk(decoded,n=>{
  if(!(ts.isCallExpression(n)||ts.isNewExpression(n))||n.expression.getText(decoded)!=='Function')return;
  const args=n.arguments??[],values=args.map(literal);let text,kind;
  if(ts.isCallExpression(n)&&values.length===2&&values[0]==='r'&&values[1]==='regeneratorRuntime = r'){
   text='(function anonymous(r){globalThis.regeneratorRuntime=r;})';kind='fixed-regenerator-global-fallback';
  }else if(ts.isNewExpression(n)&&values.length===1&&values[0]==='return this'){
   text='(function anonymous(){return this==null?globalThis:Object(this);})';kind='fixed-webpack-global-getter';
  }else return;
  helperReplacements.push({start:n.getStart(decoded),end:n.end,text});
  transforms.push({kind,coordinateSpace,stageSourceSha256:helperSourceSha,start:n.getStart(decoded),end:n.end,originalSha256:sha(n.getText(decoded)),replacementSha256:sha(text)});
 });
 for(const r of helperReplacements.sort((a,b)=>b.start-a.start))source=source.slice(0,r.start)+r.text+source.slice(r.end);
 decoded=ts.createSourceFile('lowered-main.js',source,ts.ScriptTarget.Latest,true,ts.ScriptKind.JS);
 walk(decoded,n=>{
  if((ts.isCallExpression(n)||ts.isNewExpression(n))&&['eval','Function'].includes(n.expression.getText(decoded)))diagnostics.push({code:'DYNAMIC_CODE_CONSTRUCTION',start:n.getStart(decoded),end:n.end,expression:n.getText(decoded).slice(0,180)});
  if(ts.isIdentifier(n)&&['eval','Function'].includes(n.text)&&!(ts.isPropertyAccessExpression(n.parent)&&n.parent.name===n)&&!(ts.isPropertyAssignment(n.parent)&&n.parent.name===n))diagnostics.push({code:'UNREVIEWED_DYNAMIC_CODE_REFERENCE',start:n.getStart(decoded),end:n.end,expression:n.text});
 });
 const configBytes=readObject(item.config);
 const identity={mode:item.mode,resourceId:item.resourceId,mainSha256:item.main.sha256,configSha256:item.config.sha256};
 const file=`generated/packages/${item.main.sha256}.mjs`;
 if(!diagnostics.length){
  const emitted=`// Fixed source ${item.main.sha256}; bootstrap is explicit, never module-import work.\nexport function createFreshRealm(){\nlet loaded=false,disposed=false,Ctor;\nreturn {construct(runtime,instanceId){\nif(disposed)throw new Error('WEB_PACKAGE_REALM_DISPOSED');\nif(!loaded){const module={exports:{}};const exports=module.exports;\n${source}\nconst value=module.exports;Ctor=value.default||value;if(typeof Ctor!=='function')throw new Error('WEB_PACKAGE_EXPORT_NOT_CONSTRUCTOR');loaded=true;}\nreturn new Ctor(runtime,instanceId);},dispose(){disposed=true;Ctor=undefined;}};}\n`;
  output(file,emitted);transforms.push({kind:'lazy-commonjs-bootstrap',transformedSha256:sha(emitted)});
 }
 records.push({identity,kind:item.kind,config:JSON.parse(configBytes),file:diagnostics.length?null:file,transforms,diagnostics,status:diagnostics.length?'transform-blocked':'source-transformed-not-executed'});
}
// Current webpage collector and its pure lexical closure, never the app bootstrap.
const webFile=join(repo,'.runtime/mindplus-web-backend-20261207/upload-main.412a2633.chunk.js').replaceAll('\\','/');
const web=readFileSync(webFile,'utf8');if(sha(Buffer.from(web))!=='5f3b17a297bd06470de266161264a5f7443806512451519e1bb37304dddc8c46')throw Error('Web collector source mismatch');
const sf=ts.createSourceFile(webFile,web,ts.ScriptTarget.Latest,true,ts.ScriptKind.JS);
const host=ts.createCompilerHost({allowJs:true,noLib:true});host.getSourceFile=f=>f===webFile?sf:undefined;host.fileExists=f=>f===webFile;host.readFile=f=>f===webFile?web:undefined;
const program=ts.createProgram([webFile],{allowJs:true,noLib:true,noEmit:true},host),checker=program.getTypeChecker();
let cls;walk(sf,n=>{if(ts.isClassDeclaration(n)&&n.getStart(sf)===14483364)cls=n;});if(!cls)throw Error('Missing Xc');
const module=cls.parent.parent,body=module.body;
const declarations=new Map(),ported=new Set(['Xi','ye','xe','mc','Se']),maps=new Map(),unknown=new Set();
const mapNames=new Set(['o','a','i','r','s']);
for(const st of body.statements)walk(st,n=>{
 if(!ts.isCallExpression(n)||n.arguments.length!==3||!ts.isPropertyAccessExpression(n.expression)||n.expression.name.text!=='d')return;
 const [obj,key,wrappedGetter]=n.arguments;let getter=wrappedGetter;while(ts.isParenthesizedExpression(getter))getter=getter.expression;
 if(!ts.isIdentifier(obj)||!mapNames.has(obj.text)||literal(key)===null||!ts.isFunctionExpression(getter))return;
 const declaration=checker.getSymbolAtLocation(obj)?.declarations?.[0];
 if(!declaration||declaration.parent.parent.parent!==body)return;
 const returnStatement=getter.body.statements.find(ts.isReturnStatement);if(!returnStatement?.expression)return;
 const list=maps.get(obj.text)??[];list.push({key:key.text,expression:returnStatement.expression});maps.set(obj.text,list);
});
function reference(n){
 const p=n.parent;
 if((ts.isPropertyAccessExpression(p)&&p.name===n)||(ts.isPropertyAssignment(p)&&p.name===n)||(ts.isMethodDeclaration(p)&&p.name===n))return false;
 if((ts.isVariableDeclaration(p)||ts.isParameter(p)||ts.isFunctionDeclaration(p)||ts.isClassDeclaration(p))&&p.name===n)return false;
 return true;
}
function collect(node){
 walk(node,n=>{
  if(!ts.isIdentifier(n)||!reference(n)||ported.has(n.text)||n.text==='Xc')return;
  const symbol=checker.getSymbolAtLocation(n),decl=symbol?.declarations?.[0];
  if(!decl)return;
  if(decl.getStart(sf)>=node.getStart(sf)&&decl.end<=node.end)return;
  if(maps.has(n.text)&&ts.isVariableDeclaration(decl)&&decl.parent.parent.parent===body){
   const key='map:'+n.text;if(declarations.has(key))return;declarations.set(key,{map:n.text,start:decl.getStart(sf)});
   for(const x of maps.get(n.text))collect(x.expression);
  }else if((ts.isFunctionDeclaration(decl)||ts.isVariableDeclaration(decl))&&decl.getStart(sf)>=module.getStart(sf)&&decl.end<=module.end){
   const key=decl.getStart(sf);if(declarations.has(key))return;declarations.set(key,{node:decl,start:key});collect(decl);
  }else if(decl.getSourceFile()===sf&&decl.getStart(sf)<module.getStart(sf))unknown.add(n.text);
 });
}
collect(cls);
// hc and shadow table can reference getter expressions: seed their actual symbols.
const closure=[];
for(const d of [...declarations.values()].sort((a,b)=>a.start-b.start)){
 if(d.map){closure.push(`const ${d.map}={};`);for(const x of maps.get(d.map))closure.push(`Object.defineProperty(${d.map},${JSON.stringify(x.key)},{enumerable:true,get:()=>${x.expression.getText(sf)}});`);}
 else if(ts.isVariableDeclaration(d.node)){
  if(d.node.name.getText(sf)==='n'){unknown.add('webpack require');continue;}
  const flags=d.node.parent.flags;closure.push(`${flags&ts.NodeFlags.Const?'const':flags&ts.NodeFlags.Let?'let':'var'} ${d.node.getText(sf)};`);
 }else closure.push(d.node.getText(sf));
}
const dependencies=[];for(const d of declarations.values())if(d.node)dependencies.push({name:d.node.name?.getText(sf),start:d.node.getStart(sf),end:d.node.end,sha256:sha(d.node.getText(sf))});
// Pure original pinyin module, needed by original variable-name conversion.
const call=sf.statements.find(s=>ts.isExpressionStatement(s)&&ts.isCallExpression(s.expression)).expression;
const helper=call.arguments[0].elements[1].elements[246];
const helperText=helper.getText(sf);if(/\bn\(/.test(helperText))throw Error('Unexpected pinyin dependency');
const emitted=`// Source webpage Xc and its fixed pure closure. No original GUI/bootstrap.\nexport function createSourceClass({Blockly,runtime,formatMessage,defineMessages}){\nconst Xi={b:Blockly},xe={a:{runtime}},ye={b:{formatMessage}},Se={defineMessages};\nconst pinyinModule={exports:{}};(${helperText})(pinyinModule,pinyinModule.exports);const mc=()=>pinyinModule.exports;\n${closure.join('\n')}\n${cls.getText(sf)}\nObject.defineProperty(Xc,'supportsSourceCore',{value:type=>typeof hc[type]==='function'});return Xc;\n}\n`;
output('generated/web-cpp-source.mjs',emitted);
const sourceManifest={sourceSha256:sha(Buffer.from(web)),classStart:cls.getStart(sf),classEnd:cls.end,methods:cls.members.filter(ts.isMethodDeclaration).map(m=>({name:m.name.getText(sf),start:m.getStart(sf),end:m.end,sha256:sha(m.getText(sf))})),dependencies,pinyin:{start:helper.getStart(sf),end:helper.end,sha256:sha(helperText)},unknown:[...unknown],emittedSha256:sha(emitted)};
output('source-manifest.json',JSON.stringify(sourceManifest,null,2)+'\n');
output('source-lock.json',JSON.stringify({schemaVersion:1,transformVersion:'web-package-transform-v1',typescriptVersion:ts.version,resourceSourceLock:{path:'packages/mindplus-web-resources/source-lock.json',sha256:CODE_LOCK_SHA,pinnedCopy:'provenance/resource-code-source-lock.json'},resourceSourceFreeze:{path:'provenance/resource-r2-source-freeze.json',sha256:HISTORICAL_R2_FREEZE_SHA,role:'historical-r2-code-source-provenance',originalPath:'packages/mindplus-web-resources/source-freeze.json'},collectorSource:{path:'.runtime/mindplus-web-backend-20261207/upload-main.412a2633.chunk.js',bytes:Buffer.byteLength(web),sha256:sourceManifest.sourceSha256},packages:records.map(r=>r.identity)},null,2)+'\n');
output('registry.mjs','// Fixed source registry. Importing this does not initialize packages.\nexport const registry='+JSON.stringify(records)+';\n');
output('package-imports.mjs','// Literal imports are required for Vite chunk discovery. No bootstrap runs at import.\nexport const packageImports={\n'+records.filter(r=>r.file).map(r=>`${JSON.stringify(`${r.identity.mode}/${r.identity.resourceId}/${r.identity.mainSha256}/${r.identity.configSha256}`)}:()=>import(${JSON.stringify('./'+r.file)})`).join(',\n')+'\n};\n');
output('transforms.json',JSON.stringify({schemaVersion:1,records},null,2)+'\n');
console.log(JSON.stringify({packages:records.length,transformed:records.filter(x=>x.file).length,blocked:records.filter(x=>!x.file).length,cppMethods:sourceManifest.methods.length,closureDefinitions:dependencies.length,unknown:sourceManifest.unknown}));
