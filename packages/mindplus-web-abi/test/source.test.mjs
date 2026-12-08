import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
import { registry } from '../registry.mjs';
import { packageImports } from '../package-imports.mjs';
const require=createRequire(new URL('../../../apps/web/package.json',import.meta.url)),ts=require('typescript');
const sha=text=>createHash('sha256').update(text).digest('hex');
test('all transformed ESM imports define factories without evaluating package bootstraps or global helpers',async()=>{
  const before=Object.getOwnPropertyNames(globalThis).sort(),regenerator=globalThis.regeneratorRuntime;
  let count=0;
  for(const record of registry){
    const key=`${record.identity.mode}/${record.identity.resourceId}/${record.identity.mainSha256}/${record.identity.configSha256}`;
    if(record.file){const module=await packageImports[key]();assert.equal(typeof module.createFreshRealm,'function');count++;}
    else{assert.equal(packageImports[key],undefined);assert.ok(record.diagnostics.length);}
  }
  assert.equal(count,registry.filter(x=>x.file).length);assert.ok(count>=450);assert.equal(globalThis.regeneratorRuntime,regenerator);assert.deepEqual(Object.getOwnPropertyNames(globalThis).sort(),before);
});
test('58 actual source methods keep exact bodies and all generated modules reject runtime code construction',()=>{
  const manifest=JSON.parse(readFileSync(new URL('../source-manifest.json',import.meta.url)));
  const text=readFileSync(new URL('../generated/web-cpp-source.mjs',import.meta.url),'utf8'),sf=ts.createSourceFile('source.mjs',text,ts.ScriptTarget.Latest,true,ts.ScriptKind.JS);
  let cls;const walk=(n,fn)=>{fn(n);ts.forEachChild(n,c=>walk(c,fn));};
  walk(sf,n=>{if(ts.isClassDeclaration(n)&&n.name?.text==='Xc')cls=n;});
  const methods=cls.members.filter(ts.isMethodDeclaration);assert.equal(methods.length,58);
  for(const method of methods){const source=manifest.methods.find(x=>x.name===method.name.getText(sf));assert.equal(sha(method.getText(sf)),source.sha256);}
  let literalPackages=0,lowerings=0;
  for(const record of registry){
    if(record.transforms.some(x=>x.kind==='literal-eval-body'))literalPackages++;
    lowerings+=record.transforms.filter(x=>x.kind.startsWith('fixed-')).length;
    if(!record.file)continue;
    const emitted=readFileSync(new URL('../'+record.file,import.meta.url),'utf8');
    assert.equal(sha(emitted),record.transforms.find(x=>x.kind==='lazy-commonjs-bootstrap').transformedSha256);
    const ast=ts.createSourceFile('package.mjs',emitted,ts.ScriptTarget.Latest,true,ts.ScriptKind.JS);assert.equal(ast.parseDiagnostics.length,0);
    walk(ast,n=>{if((ts.isCallExpression(n)||ts.isNewExpression(n))&&['eval','Function'].includes(n.expression.getText(ast)))assert.fail('Runtime code construction in '+record.identity.resourceId);});
  }
  assert.equal(literalPackages,14);assert.ok(lowerings>2);
});
