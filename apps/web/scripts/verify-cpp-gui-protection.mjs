// Read-only C3 audit: reuse the production AST module locator and immutable byte manifest.
// No prepare/build, minification, GUI execution or shared output writes.
import fs from'node:fs';import path from'node:path';import assert from'node:assert/strict';import{createHash}from'node:crypto';import{execFileSync}from'node:child_process';
import{topLevelGuiModules,guiProtection}from'./optimize-gui.mjs';import{patchOpenBlock}from'./openblock-hooks.mjs';
const root=path.resolve(import.meta.dirname,'../../..'),arg=process.argv.find(value=>value.startsWith('--bundle=')),bundle=arg?path.resolve(arg.slice(9)):null;
const original=execFileSync('tar',['-xOf',path.join(root,'.runtime/upstream/openblock-gui-0.1.0-prerelease.20250611102354.tgz'),'package/dist/openblock-gui.js'],{maxBuffer:100*1024**2}).toString('utf8');
const hash=value=>createHash('sha256').update(value).digest('hex'),sources=[{name:'immutable-upstream',text:original}];
if(bundle){
  const manifest=JSON.parse(fs.readFileSync(path.join(bundle,'openblock-vendor/manifest.json'),'utf8'));
  sources.push({name:'final-bundle-legacy',text:fs.readFileSync(path.join(bundle,'openblock-vendor/openblock-gui.js'),'utf8')});
  const fast=fs.readFileSync(path.join(bundle,manifest.fastGui.url.slice(1)),'utf8');assert.equal(hash(fast),manifest.fastGui.sha256);
  sources.push({name:'final-bundle-fast',text:fast});
}else sources.push({name:'frozen-source-hook-candidate-in-memory',text:patchOpenBlock(original)});
const originalModules=topLevelGuiModules(original),records=[];
for(const source of sources){
  const modules=topLevelGuiModules(source.text),groups={};
  for(const[group,count]of[['vm',178],['blockly',15]]){
    assert.equal(guiProtection[group].length,count);groups[group]=guiProtection[group].map(reference=>{
      const id=Number(reference.id),base=originalModules[id],current=modules[id];assert.ok(base.factory&&current.factory);
      const chunk=source.text.slice(current.start,current.chunkEnd),body=source.text.slice(current.factory.getStart(current.file),current.factory.end),originalBody=original.slice(base.factory.getStart(base.file),base.factory.end);
      assert.equal(hash(chunk),reference.sha256,source.name+' protected chunk '+id);assert.equal(body,originalBody,source.name+' factory body '+id);
      return{id,chunkSha256:hash(chunk),chunkBytes:Buffer.byteLength(chunk),factorySha256:hash(body),factoryBytes:Buffer.byteLength(body)};
    });
  }
  records.push({name:source.name,sha256:hash(source.text),...groups});
}
const guard='if (window.CFZNOpenBlock && window.CFZNOpenBlock.requestCppProgram && window.CFZNOpenBlock.requestCppProgram()) return;\n          ',tail='this.props.onSetCodeEditorValue(this.workspaceToCode());';
const candidate=sources[1].text;assert.equal(candidate.split(guard+tail).length,2);
const module=topLevelGuiModules(candidate).find(entry=>entry.start<=candidate.indexOf(guard)&&candidate.indexOf(guard)<entry.chunkEnd);assert.ok(module);assert.equal([...guiProtection.vm,...guiProtection.blockly].some(item=>Number(item.id)===module.id),false);
const baseline=fs.readFileSync(path.join(root,'build/deploy/20261207T051911Z-653a6b31/bundle/web/openblock-vendor/openblock-gui.js'),'utf8');
assert.equal(candidate.replace(guard+tail,tail),baseline,'C3 legacy GUI differs from certified C1 by the single external generation guard only');
const output=path.resolve(process.argv.find(value=>value.startsWith('--out='))?.slice(6)??path.join(root,'.runtime/mindplus-c3-frontend-20261207',bundle?'gui-protection-final.json':'gui-protection-source.json'));
fs.mkdirSync(path.dirname(output),{recursive:true});fs.writeFileSync(output,JSON.stringify({result:'PASS',bundle,records,c3Hook:{source:'src/containers/blocks.jsx',outerModuleId:module.id,uniqueMatches:1,onlyChangeFromC1:true},boundary:bundle?'Read-only final bundle legacy/fast vs immutable original, full protected chunks and exact factory expressions; no execution/build.':'Frozen hook candidate computed in memory; final-bundle protection remains to be separately checked.'},null,2)+'\n');
console.log(JSON.stringify({result:'PASS',output,variants:records.length,vm:178,blockly:15,c3HookOuterModule:module.id}));
