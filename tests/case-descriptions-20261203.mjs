import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {createRequire} from 'node:module';
const baseBytes=fs.readFileSync('.runtime/case-descriptions-20261203/base-index.json');
const hash=b=>createHash('sha256').update(b).digest('hex');
assert.equal(hash(baseBytes),'38835ef447056b82a013c884790c57abb4ff1a744e81fd5572535b88e985b463');
const base=JSON.parse(baseBytes),mapping=JSON.parse(fs.readFileSync('docs/design/case-descriptions-zh-20261203.json'));
const nonempty=base.items.filter(i=>i.description.trim());assert.equal(nonempty.length,101);assert.equal(mapping.items.length,101);
const ids=new Set();let min=Infinity,max=0;
for(const item of mapping.items){assert.ok(!ids.has(item.id));ids.add(item.id);assert.ok(nonempty.some(i=>i.id===item.id));const d=item.description,n=[...d].length;min=Math.min(min,n);max=Math.max(max,n);assert.ok(n>=32&&n<=50,item.id);assert.ok((d.match(/\p{Script=Han}/gu)||[]).length/n>.45,item.id);assert.doesNotMatch(d,/https?:\/\/|www\.|youtube|关注|订阅|点赞|管理员|推广/i);assert.ok(!/[\r\n]/.test(d));}
for(const item of nonempty)assert.ok(ids.has(item.id));
const samples=base.items.filter(i=>/cloud.*platformer|roblox|scratcharia/i.test(i.title)).map(i=>({id:i.id,title:i.title,chinese:mapping.items.find(x=>x.id===i.id).description}));
let comparedIndex=null;
if(process.argv[2]){const next=JSON.parse(fs.readFileSync(process.argv[2]));const expected=structuredClone(base);for(const item of expected.items){const entry=mapping.items.find(m=>m.id===item.id);if(entry)item.description=entry.description;}assert.deepEqual(next,expected,'Only exact mapped descriptions may change');const version=hash(fs.readFileSync(process.argv[2]));const {publicItem}=createRequire(import.meta.url)('../apps/api/dist/cases/schema.js');const catalog=JSON.parse(fs.readFileSync('.runtime/case-descriptions-20261203/catalog.zh.json'));assert.deepEqual(catalog,{schemaVersion:1,version,categories:next.categories,items:next.items.map(i=>publicItem(i,version))});comparedIndex={path:process.argv[2],sha256:version,otherFieldsDeepEqual:true,publicDTOProjectionMatches:true};}
fs.mkdirSync('tests/evidence/case-layout-zh-20261203',{recursive:true});fs.writeFileSync('tests/evidence/case-layout-zh-20261203/descriptions.json',JSON.stringify({result:'PASS',baseVersion:hash(baseBytes),covered:101,untouchedEmpty:91,minChars:min,maxChars:max,duplicateIds:0,promotionUrls:0,samples,comparedIndex},null,2));
console.log(JSON.stringify({result:'PASS',covered:101,minChars:min,maxChars:max,samples,comparedIndex}));
