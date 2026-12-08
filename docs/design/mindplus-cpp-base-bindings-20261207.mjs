// Focused static graph + already-approved pure ESM probes. No new extraction/factory/project execution.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
import { getModuleClass, invokeModule } from '../../packages/mindplus-codegen/modules/index.mjs';
import { SourceContext, SOURCE_BOARDS } from '../../packages/mindplus-codegen/context/index.mjs';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../..'),hash=b=>createHash('sha256').update(b).digest('hex');
const read=f=>JSON.parse(fs.readFileSync(path.join(root,f))),ts=createRequire(import.meta.url)(path.join(root,'apps/api/node_modules/typescript'));
const audit=read('docs/design/mindplus-cpp-generator-closure-20261207.json'),pure=read('packages/mindplus-codegen/modules/manifest.json'),units=read('.runtime/mindplus-full-20261207/v2/units.json');
const vmRegistrations=read('.runtime/mindplus-full-20261207/v2/registrations-realms.json');
const bases={264:'arduino',609:'mp3',608:'obloq'},focus=['arduinonano','leonardo','mega2560','firebeetleesp32','fireBeetleEsp32E','esp8266','esp32s3bit','softSerialport','max'];
const consumerIds=['sen0117','tel0094','microIoT','rgbEmotion8_16'];
const context=new SourceContext({snapshot:{documentId:1,editVersion:0,pageId:'page1',pageEditRevision:0},sourceBoard:'arduino'});
const nodes=new Map(),origins=[],classRecords=[]; let checkedSpans=0;
function recordSource(row) {
    const unit=units.find(u=>u.sourcePath===row.provider.sourcePath&&(u.startUtf16===0||Number(u.moduleId)===row.provider.moduleId));assert.ok(unit);
    const text=fs.readFileSync(path.join(root,'.runtime/mindplus-full-20261207/v2',unit.extractedFile),'utf8');assert.equal(hash(text),unit.sha256);
    const slice=rec=>{const s=text.slice(rec.startUtf16-unit.startUtf16,rec.endUtf16-unit.startUtf16);assert.equal(hash(s),rec.sha256);checkedSpans++;return s;};
    assert.equal(hash(text.slice(row.provider.factoryStartUtf16-unit.startUtf16,row.provider.factoryEndUtf16-unit.startUtf16)),row.provider.factorySha256);
    const constructors=row.constructors.map(c=>{slice(c);assert.equal(c.onlyBabelClassCheck,true);return c;});
    const directBindings=audit.bindingGraph.filter(b=>b.sourcePath===row.provider.sourcePath&&b.moduleId===row.provider.moduleId);
    for(const b of directBindings)assert.deepEqual(b.writes,[]);
    classRecords.push({id:row.id,className:row.className,provider:row.provider,unit:{path:unit.extractedFile,startUtf16:unit.startUtf16,sha256:unit.sha256},constructors,directBindings,vmRegistration:vmRegistrations.bindings.find(b=>b.registrationId===row.id)||null,serializedOpcodeBinding:'Not inferred from namespace; future GUI rules require explicit declaration/getInfo/menu mapping.'});
    origins.push({path:'.runtime/mindplus-full-20261207/v2/'+unit.extractedFile,sha256:unit.sha256});return {slice,directBindings};
}
function chain(n) {if(n.kind===ts.SyntaxKind.ThisKeyword)return ['this'];if(ts.isIdentifier(n))return [n.text];if(ts.isPropertyAccessExpression(n)){const a=chain(n.expression);return a&&[...a,n.name.text];}return null;}
function inspect(id,className,m,source,bindingRecords=[]) {
    const sf=ts.createSourceFile('method.js','('+source+')',ts.ScriptTarget.Latest,true,ts.ScriptKind.JS);assert.equal(sf.parseDiagnostics.length,0);
    const fn=sf.statements[0].expression.expression;assert.ok(ts.isFunctionExpression(fn));assert.equal(fn.name.text,m.name);
    const moduleBindings=new Map((m.freeBindings||[]).filter(f=>f.bindingId).map(f=>{const b=audit.bindingGraph.find(x=>x.id===f.bindingId);return [f.name,b];}));
    const calls=[],writes=[],thisWrites=[],assignments=[],unclassified=[];
    function visit(n) {
        if(ts.isCallExpression(n)){
            const c=chain(n.expression);if(c){let target=null;
                if(c.length===3&&c[2]==='call'&&moduleBindings.has(c[0])){const b=moduleBindings.get(c[0]);target={moduleId:b.requiredModuleId,scope:'instance',method:c[1],receiver:n.arguments[0]?.getText(sf),arguments:n.arguments.slice(1).map(a=>a.getText(sf)),originalCall:c.join('.'),bindingId:b.id};}
                else if(c.length===3&&c[1]==='default'&&moduleBindings.has(c[0])){const b=moduleBindings.get(c[0]);target={moduleId:b.requiredModuleId,scope:'static',method:c[2],receiver:'original-imported-class',arguments:n.arguments.map(a=>a.getText(sf)),originalCall:c.join('.'),bindingId:b.id};}
                else if(c.length===2&&c[0]===className)target={registryId:id,scope:'static',method:c[1],receiver:'same-lexical-class',arguments:n.arguments.map(a=>a.getText(sf)),originalCall:c.join('.')};
                if(target){if(target.moduleId)target.registryId=bases[target.moduleId]||(target.moduleId===1213?'max':null);target.targetKey=target.registryId?target.registryId+':'+target.scope+':'+target.method:null;calls.push(target);}
            }
        }
        if(ts.isBinaryExpression(n)&&n.operatorToken.kind>=ts.SyntaxKind.FirstAssignment&&n.operatorToken.kind<=ts.SyntaxKind.LastAssignment){const c=chain(n.left);assignments.push(n.left.getText(sf));if(c&&moduleBindings.has(c[0]))writes.push(n.getText(sf));if(c?.[0]==='this')thisWrites.push(n.getText(sf));}
        if(ts.isIdentifier(n)&&moduleBindings.has(n.text)){
            let p=n;while(ts.isPropertyAccessExpression(p.parent)&&p.parent.expression===p)p=p.parent;
            if(!(ts.isCallExpression(p.parent)&&p.parent.expression===p))unclassified.push(n.getText(sf));
        }
        ts.forEachChild(n,visit);
    }
    visit(fn);assert.deepEqual(writes,[]);
    const missingContext=(m.contextMethods||[]).filter(k=>typeof context[k]!=='function');
    const missingProperties=(m.contextProperties||[]).filter(k=>!(k in context)||k.startsWith('ORDER_')&&!Number.isFinite(context[k]));
    const blocking=[];if(m.emptyBody||m.trivialNoEmissionStub)blocking.push('OWNER_STARTUP_MARKER_NOT_INVOKED');
    if((m.contextMethods||[]).includes('addEvent')||/eventHeadInner_/.test(m.name))blocking.push('SOURCE_EVENT_IR_UNSUPPORTED');
    if(m.nonDeterministicCalls?.length)blocking.push('SOURCE_NONDETERMINISTIC');
    if(m.freeBindings?.some(f=>!['module-binding','imported-binding','standard-global'].includes(f.classification)))blocking.push('SOURCE_FREE_BINDING_UNRESOLVED');
    if(missingContext.length||missingProperties.length)blocking.push('SOURCE_CONTEXT_CAPABILITY_UNRESOLVED');
    if(unclassified.length)blocking.push('IMPORT_REFERENCE_NOT_CALL_CLASSIFIED');
    const key=id+':'+m.scope+':'+m.name;
    const fieldReads=[...new Set([...source.matchAll(/parameter\.([A-Za-z_]\w*)\.(code|parType|codeType|checkType)/g)].map(m=>m[1]+'.'+m[2]))];
    const node={key,registryId:id,name:m.name,scope:m.scope,function:m.function,body:m.body,parameters:m.parameterNames,fieldReads,freeBindings:m.freeBindings,contextMethods:m.contextMethods,contextProperties:m.contextProperties,missingContext,missingProperties,sourceStringSha256:hash(source),calls,importReceiverWrites:writes,receiverThisWrites:thisWrites,assignmentTargets:assignments,unclassifiedImportReferences:unclassified,blocking,libraries:m.libraries||[],nativeReady:false,guiReady:false};nodes.set(key,node);return node;
}
const baseRecords=[];
for(const [moduleId,id]of Object.entries(bases)){
    const c=pure.classes.find(x=>x.registryId===id);assert.equal(c.provider.moduleId,Number(moduleId));const Class=getModuleClass(id),methodRecords=[];
    for(const m of c.methods){const fn=Object.getOwnPropertyDescriptor(m.scope==='static'?Class:Class.prototype,m.name)[m.kind];assert.equal(hash(fn.toString()),m.function.sha256);methodRecords.push(inspect(id,c.className,m,fn.toString()));}
    baseRecords.push({moduleId:Number(moduleId),registryId:id,provider:c.provider,generatedPath:'packages/mindplus-codegen/modules/'+c.outputPath,generatedSha256:c.outputSha256,constructors:c.constructors,methods:methodRecords.map(m=>m.key)});
}
for(const id of [...focus,...consumerIds]){
    const r=audit.rows.find(x=>x.id===id),{slice,directBindings}=recordSource(r);
    for(const m of r.methods){if(!focus.includes(id)&&!m.freeBindings.some(f=>[609,608,1213].includes(f.moduleId)))continue;
        const source=slice(m.function);slice(m.body);slice(m.descriptor);inspect(id,r.className,m,source,directBindings);
    }
}
function closure(key,visiting=new Set()){
    const empty={methods:[],fieldReads:[],contextMethods:[],contextProperties:[],libraries:[]};
    const n=nodes.get(key);if(!n)return {...empty,blocking:['TARGET_METHOD_NOT_IN_FOCUSED_GRAPH']};
    if(visiting.has(key))return {...empty,blocking:['DEPENDENCY_CYCLE_REQUIRES_REVIEW'],methods:[key]};
    const next=new Set(visiting).add(key),deps=n.calls.map(c=>c.targetKey?closure(c.targetKey,next):{...empty,blocking:['TARGET_PROVIDER_UNRESOLVED']});
    return {blocking:[...new Set([...n.blocking,...deps.flatMap(d=>d.blocking)])],methods:[...new Set([key,...deps.flatMap(d=>d.methods)])],fieldReads:[...new Set([...n.fieldReads,...deps.flatMap(d=>d.fieldReads)])],contextMethods:[...new Set([...(n.contextMethods||[]),...deps.flatMap(d=>d.contextMethods)])],contextProperties:[...new Set([...(n.contextProperties||[]),...deps.flatMap(d=>d.contextProperties)])],libraries:[...new Set([...(n.libraries||[]).map(x=>x.literalCode||JSON.stringify(x.arguments)),...deps.flatMap(d=>d.libraries)])]};
}
const rows=[...nodes.values()].map(n=>({...n,closure:closure(n.key)}));
const delegateUses=rows.flatMap(n=>n.calls.filter(c=>c.scope==='instance').map(c=>({caller:n.key,...c})));
assert.ok(delegateUses.every(c=>c.receiver==='this'&&JSON.stringify(c.arguments)===JSON.stringify(['block','parameter'])));
// Tiny, controlled calls on the already frozen ESM component only.
const probes=[];let nodeNumber=0;
function instance(method,parameters){context.beginNode({nodeId:'base-'+ ++nodeNumber,sourceOpcode:method});const returned=invokeModule('arduino','instance',method,context,[{},parameters]);assert.equal(returned,undefined);const channel=context.readCode();probes.push({registryId:'arduino',scope:'instance',method,parameters,rawReturn:'undefined',channel,setup:context.getSetupCode()});return channel;}
const p=code=>({code,parType:'menu',codeType:'string'});
assert.deepEqual(instance('arduino_read_dig',{PIN:p('13')}),['digitalRead(13)',0]);
assert.match(context.getSetupCode(),/pinMode\(13, INPUT\)/);
assert.equal(instance('arduino_set_pinMode',{PIN:p('13'),PINMODE:p('INPUT_PULLUP')}),'pinMode(13, INPUT_PULLUP);');
assert.doesNotMatch(context.getSetupCode(),/pinMode\(13, INPUT\)/);
assert.equal(instance('arduino_serial_send',{WAY:p('string output'),LINE:p('Wrap'),STRING:{code:'"Hi"',parType:'text',codeType:'string'}}),'Serial.println("Hi");');
assert.match(context.getSetupCode(),/Serial.begin\(9600\)/);
assert.equal(instance('arduino_set_serial',{BAUD:p('115200')}),'Serial.begin(115200);');assert.doesNotMatch(context.getSetupCode(),/Serial.begin\(9600\)/);
for(const [id,method,args,expected]of [['arduino','getArduinoPrintStr',['string output','Wrap','"Hi"','Serial2','text',{parType:'text'}],'Serial2.println("Hi");'],['mp3','getSerial',['Hardware Serial2'],'Serial2'],['mp3','getSerial',['unknown'],'Serial'],['obloq','getServer',['Global'],'iot.dfrobot.com'],['obloq','getServer',['unknown'],'iot.dfrobot.com.cn']]){const actual=invokeModule(id,'static',method,null,args);assert.equal(actual,expected);probes.push({registryId:id,scope:'static',method,args,rawReturn:actual});}
const focused=rows.filter(n=>focus.includes(n.registryId));
const freeExceptions=audit.rows.filter(r=>r.group==='unresolved-free-binding').map(r=>({id:r.id,methods:r.methods.filter(m=>m.freeBindings.some(f=>f.classification==='unbound')).map(m=>({name:m.name,free:m.freeBindings.filter(f=>f.classification==='unbound')})),note:'Do not approve the whole class or reject every sibling by this method alone; a future slot graph must propagate actual transitive dependencies.'}));
const result={schemaVersion:1,status:'static-minimal-contract-proposal; no new product/candidate implementation',sourceAudit:{path:'docs/design/mindplus-cpp-generator-closure-20261207.json',sha256:hash(fs.readFileSync(path.join(root,'docs/design/mindplus-cpp-generator-closure-20261207.json')))},baseManifestSha256:hash(fs.readFileSync(path.join(root,'packages/mindplus-codegen/modules/manifest.json'))),baseProviders:baseRecords,callerClasses:classRecords,sourceUnits:origins,
counts:{baseSlots:baseRecords.reduce((n,r)=>n+r.methods.length,0),focusClasses:focus.length,focusedSlots:focused.length,closureEligibleFocusedSlots:focused.filter(n=>!n.closure.blocking.length).length,blockedFocusedSlots:focused.filter(n=>n.closure.blocking.length).length,delegateCallSites:delegateUses.length,checkedSourceSpans:checkedSpans,controlledExistingESMProbes:probes.length},sourceBoards:SOURCE_BOARDS,methods:rows,controlledExistingESMProbes:probes,freeExceptions,
boundary:{newFactoriesExecuted:false,originalMethodsChanged:false,newCandidateCreated:false,nativeReady:false,nativeCompile:false,guiReady:false,sourceBoardHostQualification:false,hardware:false}};
const out=path.join(root,'docs/design/mindplus-cpp-base-bindings-20261207.json');fs.writeFileSync(out,JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify({sha256:hash(fs.readFileSync(out)),counts:result.counts,blocked:focused.filter(n=>n.closure.blocking.length).map(n=>({key:n.key,blocking:n.closure.blocking})),directDelegates:delegateUses.map(c=>({caller:c.caller,target:c.targetKey}))},null,2));
