import { readFileSync } from 'node:fs';
import { resolve,join } from 'node:path';
import { createHash } from 'node:crypto';
export const CODE_LOCK_SHA='3ba0a3f57a0917f70d39f39916ee62c2fae2d663a4cadf65045491863fbeff0a';
export const HISTORICAL_R2_FREEZE_SHA='dc984469ef24595106753a5f6099d77aa1e12429eea0f476055a709b6bc3fea3';
const sha=bytes=>createHash('sha256').update(bytes).digest('hex');
export function loadCodeInputs(resourcesRoot,componentRoot){
  const pinned=readFileSync(join(componentRoot,'provenance/resource-code-source-lock.json'));
  if(sha(pinned)!==CODE_LOCK_SHA)throw Error('Pinned code source-lock SHA mismatch');
  const history=readFileSync(join(componentRoot,'provenance/resource-r2-source-freeze.json'));
  if(sha(history)!==HISTORICAL_R2_FREEZE_SHA)throw Error('Historical R2 resource freeze SHA mismatch');
  const files=new Map(JSON.parse(history).files.map(file=>[file.path,file]));
  if(files.get('source-lock.json')?.sha256!==CODE_LOCK_SHA||files.get('source-lock.json')?.bytes!==pinned.length)throw Error('Historical R2 freeze does not bind the fixed code lock');
  const active=readFileSync(join(resourcesRoot,'source-lock.json'));
  if(sha(active)!==CODE_LOCK_SHA||!active.equals(pinned))throw Error('Resource code source-lock differs from pinned code input');
  const lock=JSON.parse(pinned);
  function relative(object){
    if(!/^\/mindplus-web\/objects\/[0-9a-f]{64}\/(?:source\.json|bundle\.js)$/.test(object.path)||!object.path.includes('/'+object.sha256+'/'))throw Error('Invalid fixed code object path');
    return object.path.slice('/mindplus-web/'.length);
  }
  const identities=new Set();
  for(const item of lock.collected){
    const identity=item.mode+'/'+item.resourceId;if(identities.has(identity))throw Error('Duplicate code identity');identities.add(identity);
    for(const object of [item.config,item.main]){
      const old=files.get(relative(object));
      if(!old||old.sha256!==object.sha256||old.bytes!==object.bytes)throw Error('Code object does not match historical R2 provenance: '+identity);
    }
  }
  return {lock,readObject(object){
    const bytes=readFileSync(resolve(resourcesRoot,relative(object)));
    if(bytes.length!==object.bytes||sha(bytes)!==object.sha256)throw Error('Fixed code object byte/SHA mismatch: '+object.path);
    return bytes;
  }};
}
