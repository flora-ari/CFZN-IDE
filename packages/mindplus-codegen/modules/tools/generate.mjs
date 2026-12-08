// Static source extraction only; original factories and their imports are never executed.
import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {createRequire} from 'node:module';
const root=path.resolve(import.meta.dirname,'../../../..'),base=path.resolve(import.meta.dirname,'..');
const ts=createRequire(import.meta.url)(path.join(root,'apps/api/node_modules/typescript'));
const hash=b=>createHash('sha256').update(b).digest('hex'),check=process.argv.includes('--check');
const auditPath='docs/design/mindplus-cpp-generator-closure-20261207.json',auditBytes=fs.readFileSync(path.join(root,auditPath));
if(hash(auditBytes)!=='441e8577c08e37c8a8f2443afcdd083c5301e3a076b55ea90d83b7b2bc728e12')throw Error('Approved audit changed');
const audit=JSON.parse(auditBytes),entries=JSON.parse(fs.readFileSync(path.join(root,'.runtime/mindplus-full-20261207/v2/entries.json')));
const fd=fs.openSync('D:/Mind+/resources/app.asar','r'),head=Buffer.alloc(16);fs.readSync(fd,head,0,16,0);const offset=8+head.readUInt32LE(4),cache=new Map(),outputs=new Map(),classes=[],catalog={};
const source=(name,expected)=>{if(cache.has(name))return cache.get(name);const e=entries.find(e=>e.path===name),b=Buffer.alloc(e.size);fs.readSync(fd,b,0,b.length,offset+Number(e.offset));if(hash(b)!==expected)throw Error('Source changed '+name);const text=b.toString('utf8');cache.set(name,text);return text;};
const walk=(n,f)=>{f(n);ts.forEachChild(n,c=>walk(c,f));};
const globals=new Set(['Object','Number','String','Boolean','Array','Math','JSON','RegExp','isNaN','parseInt','parseFloat','undefined','NaN','Infinity','Set','Map','WeakMap','Symbol','Error','TypeError']);
const ref=n=>{const p=n.parent;return !(ts.isPropertyAccessExpression(p)&&p.name===n)&&!((ts.isPropertyAssignment(p)||ts.isMethodDeclaration(p))&&p.name===n)&&!((ts.isParameter(p)||ts.isVariableDeclaration(p)||ts.isFunctionExpression(p)||ts.isFunctionDeclaration(p))&&p.name===n);};
try{for(const row of audit.rows){
  const enabled=row.group==='pure-body-extraction-candidate';
  catalog[row.id]={registryId:row.id,status:enabled?'extracted':row.group,provider:row.provider,methods:row.methods.map(m=>({name:m.name,scope:m.scope,kind:m.kind,context:{methods:m.contextMethods,properties:m.contextProperties},flags:{empty:m.emptyBody,noEmission:m.trivialNoEmissionStub,returnRisk:!!m.dispatcherReturnRisk,nonDeterministic:m.nonDeterministicCalls.length>0},parameters:m.parameterNames}))};
  if(!enabled)continue;
  if(row.constructors.some(c=>!c.onlyBabelClassCheck))throw Error('Constructor is not removable');
  const s=source(row.provider.sourcePath,row.provider.sourceSha256),members=[],records=[];
  for(const m of row.methods){
    const text=s.slice(m.function.startUtf16,m.function.endUtf16);if(hash(text)!==m.function.sha256)throw Error('Function source changed');
    const virtual=path.join(base,'tools/virtual.js').replaceAll('\\','/'),unit='('+text+');',sf=ts.createSourceFile(virtual,unit,ts.ScriptTarget.Latest,true,ts.ScriptKind.JS);
    if(sf.parseDiagnostics.length)throw Error('Function syntax');const fn=sf.statements[0].expression.expression;
    const host=ts.createCompilerHost({allowJs:true,noLib:true,noResolve:true});host.getSourceFile=p=>p===virtual?sf:undefined;host.fileExists=p=>p===virtual;host.readFile=p=>p===virtual?unit:undefined;
    const checker=ts.createProgram([virtual],{allowJs:true,noLib:true,noResolve:true},host).getTypeChecker(),free=new Set(),staticCalls=[];
    walk(fn.body,n=>{
      if(ts.isIdentifier(n)&&ref(n)){const declarations=checker.getSymbolAtLocation(n)?.declarations||[];if(!declarations.some(d=>d.pos>=fn.pos&&d.end<=fn.end)){if(n.text!==row.className&&!globals.has(n.text))throw Error('Unclosed binding '+row.id+'.'+m.name+': '+n.text);free.add(n.text);}}
      if(ts.isCallExpression(n)&&ts.isPropertyAccessExpression(n.expression)&&n.expression.expression.getText(sf)===row.className){const target=n.expression.name.text;staticCalls.push({target,contextArguments:n.arguments.map((a,i)=>a.kind===ts.SyntaxKind.ThisKeyword||a.getText(sf)==='self'?i:-1).filter(i=>i>=0)});}
    });
    if(hash(fn.body.getText(sf))!==m.body.sha256)throw Error('Body mismatch');
    const parameters=unit.slice(fn.parameters.pos,fn.parameters.end),originalDescriptor=s.slice(m.descriptor.startUtf16,m.descriptor.endUtf16);
    if(hash(originalDescriptor)!==m.descriptor.sha256)throw Error('Descriptor mismatch');
    const descriptorSf=ts.createSourceFile('descriptor.js','('+originalDescriptor+')',ts.ScriptTarget.Latest,true,ts.ScriptKind.JS),descriptorNode=descriptorSf.statements[0].expression.expression;
    if(!ts.isObjectLiteralExpression(descriptorNode)||descriptorNode.properties.length!==2||descriptorNode.properties.some(p=>!['key',m.kind].includes(p.name.getText(descriptorSf).replace(/^['"]|['"]$/g,''))))throw Error('Unreviewed descriptor flags');
    const target=m.scope==='static'?row.className:row.className+'.prototype',value=m.kind==='value'?`value: ${text}, writable: true`:`${m.kind}: ${text}`;
    members.push(`Object.defineProperty(${target}, ${JSON.stringify(m.name)}, {${value}, enumerable: false, configurable: true});`);
    records.push({...m,parametersSha256:hash(parameters),allowedFreeIdentifiers:[...free].sort(),staticCalls,staticContextArgument:fn.parameters.findIndex(p=>p.name.getText(sf)==='self')});
  }
  for(const m of records){const slot=catalog[row.id].methods.find(x=>x.name===m.name&&x.scope===m.scope&&x.kind===m.kind);slot.staticContextArgument=m.staticContextArgument;slot.staticCalls=m.staticCalls;}
  const file='generated/'+row.id+'.mjs',text=`// Pinned MindPlus ${row.provider.moduleId}; original function expressions retained. See manifest.json and NOTICE.md.\nclass ${row.className} {}\n${members.join('\n\n')}\nexport default ${row.className};\n`;
  const outputSf=ts.createSourceFile(file,text,ts.ScriptTarget.Latest,true,ts.ScriptKind.JS);if(outputSf.parseDiagnostics.length)throw Error('Output syntax');
  const factoryText=s.slice(row.provider.factoryStartUtf16,row.provider.factoryEndUtf16);if(hash(factoryText)!==row.provider.factorySha256)throw Error('Factory mismatch');
  const factorySf=ts.createSourceFile('factory.js','('+factoryText+')',ts.ScriptTarget.Latest,true,ts.ScriptKind.JS),removedImports=[];
  walk(factorySf,n=>{if(ts.isVariableDeclaration(n)&&n.initializer){const ids=[];walk(n.initializer,x=>{if(ts.isCallExpression(x)&&x.expression.getText(factorySf)==='__webpack_require__'&&x.arguments[0]&&ts.isNumericLiteral(x.arguments[0]))ids.push(Number(x.arguments[0].text));});if(ids.length===1){const binding=n.name.getText(factorySf),refs=records.filter(m=>m.allowedFreeIdentifiers.includes(binding)).length;if(refs)throw Error('Used import cannot be removed');removedImports.push({binding,moduleId:ids[0],declarationSha256:hash(n.getText(factorySf)),retainedFreeReferenceCount:refs});}}});
  outputs.set(file,text);classes.push({registryId:row.id,className:row.className,provider:row.provider,constructors:row.constructors,removedImports,outputPath:file,outputSha256:hash(text),methods:records,
    removalProof:{constructor:'All original constructors only Babel classCallCheck; native class supplies the check.',factoryImports:'Only method function expressions are retained; independent binder proof admits local function bindings, same class and explicit JS globals only.',namedFunctions:'Original function expressions preserve their own name binding; no method-header rewrite.',staticBinding:'Same original class name is a lexical module binding; static calls keep original class receiver.'}});
}}finally{fs.closeSync(fd);}
// Resolve context requirements through same-class static calls that pass generator this/self.
for(const entry of Object.values(catalog))if(entry.status==='extracted')for(const method of entry.methods){const methods=new Set(method.context.methods),properties=new Set(method.context.properties),seen=new Set();
  const include=m=>{const key=m.scope+':'+m.name;if(seen.has(key))return;seen.add(key);for(const edge of m.staticCalls||[]){const target=entry.methods.find(x=>x.scope==='static'&&x.name===edge.target);if(!target)throw Error('Missing static helper');if(target.staticContextArgument>=0&&edge.contextArguments.includes(target.staticContextArgument)){target.context.methods.forEach(x=>methods.add(x));target.context.properties.forEach(x=>properties.add(x));include(target);}}};include(method);method.context={methods:[...methods].sort(),properties:[...properties].sort()};}
outputs.set('catalog.mjs','// Generated source capability directory; extraction is not GUI/native enablement.\nexport const catalog = '+JSON.stringify(catalog,null,2)+';\n');
outputs.set('classes.mjs',classes.map((c,i)=>`import C${i} from './${c.outputPath}';`).join('\n')+'\nexport const classes = Object.freeze({'+classes.map((c,i)=>JSON.stringify(c.registryId)+':C'+i).join(',')+'});\n');
const manifest={schemaVersion:1,sourceAudit:{path:auditPath,sha256:hash(auditBytes)},generatorSha256:hash(fs.readFileSync(import.meta.filename)),registryEntries:167,extractedClasses:classes.length,extractedMethods:classes.reduce((n,c)=>n+c.methods.length,0),classes,outputs:[...outputs].map(([file,text])=>({path:file,sha256:hash(text)})),license:'Original source notices in ../core/NOTICE.md and ../core/notices; not a license assertion for native dependencies.'};
outputs.set('manifest.json',JSON.stringify(manifest,null,2)+'\n');
for(const [file,text]of outputs){const dest=path.join(base,file);if(check){if(hash(fs.readFileSync(dest))!==hash(text))throw Error('Non-reproducible '+file);}else fs.writeFileSync(dest,text);}
console.log(JSON.stringify({mode:check?'check':'generate',classes:classes.length,methods:manifest.extractedMethods,entries:167,manifestSha256:hash(outputs.get('manifest.json')),sourceExecution:false}));
