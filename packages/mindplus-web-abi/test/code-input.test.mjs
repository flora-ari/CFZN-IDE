import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync,writeFileSync,mkdirSync,mkdtempSync,rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join,dirname,resolve,sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadCodeInputs } from '../tools/code-input.mjs';
const component=fileURLToPath(new URL('..',import.meta.url));
test('cover inventory changes do not redefine code inputs, while changed lock/config/main bytes are rejected',()=>{
  const fixture=mkdtempSync(join(tmpdir(),'ccraft-code-input-'));
  try{
    const root=join(fixture,'resources');mkdirSync(root);
    writeFileSync(join(root,'source-lock.json'),readFileSync(join(component,'provenance/resource-code-source-lock.json')));
    writeFileSync(join(root,'source-freeze.json'),'cover-only inventory is independently owned');
    const input=loadCodeInputs(root,component),first=input.lock.collected[0];assert.equal(input.lock.collected.length,523);
    for(const object of [first.config,first.main]){
      const path=object.path.slice('/mindplus-web/'.length),target=join(root,path);
      mkdirSync(dirname(target),{recursive:true});
      const original=readFileSync(new URL('../../mindplus-web-resources/'+path,import.meta.url));
      writeFileSync(target,original);assert.deepEqual(input.readObject(object),original);
      const changed=Buffer.from(original);changed[0]^=1;writeFileSync(target,changed);
      assert.throws(()=>input.readObject(object),/byte\/SHA mismatch/);writeFileSync(target,original);
    }
    writeFileSync(join(root,'source-lock.json'),'{}');assert.throws(()=>loadCodeInputs(root,component),/code source-lock differs/);
    const badComponent=join(fixture,'bad-component');mkdirSync(join(badComponent,'provenance'),{recursive:true});
    writeFileSync(join(badComponent,'provenance/resource-code-source-lock.json'),'{}');assert.throws(()=>loadCodeInputs(root,badComponent),/Pinned code source-lock SHA mismatch/);
    writeFileSync(join(badComponent,'provenance/resource-code-source-lock.json'),readFileSync(join(component,'provenance/resource-code-source-lock.json')));
    writeFileSync(join(badComponent,'provenance/resource-r2-source-freeze.json'),'{}');assert.throws(()=>loadCodeInputs(root,badComponent),/Historical R2 resource freeze SHA mismatch/);
  }finally{assert.ok(resolve(fixture).startsWith(resolve(tmpdir())+sep));rmSync(fixture,{recursive:true,force:true});}
});
