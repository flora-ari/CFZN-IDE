import {readFile,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const root=new URL('../',import.meta.url),sha=data=>createHash('sha256').update(data).digest('hex');
const paths=['README.md','index.mjs','index.d.mts','package.json','tsconfig.json','test/client.test.mjs','test/types.ts','tools/freeze.mjs','tools/verify.mjs'];
const files=[];
for(const path of paths){const data=await readFile(new URL(path,root));files.push({path,size:data.length,sha256:sha(data)});}
const repo=new URL('../../../',import.meta.url);
const sources=[];
for(const path of ['docs/design/mindplus-link-browser-client-v1-contract-20261207.md','docs/design/mindplus-link-bridge-v1-spec-20261207.md']){const data=await readFile(new URL(path,repo));sources.push({path,sha256:sha(data)});}
const value={schemaVersion:1,package:'@ccraft/mindplus-link-client',runtime:'browser-esm',files,sources};
const target=new URL('source-freeze.json',root),text=JSON.stringify(value,null,2)+'\n';
if(process.argv.includes('--check')){
  if(await readFile(target,'utf8')!==text)throw Error('Client source freeze mismatch');
  console.log(`PASS ${files.length} files; ${sha(text)}`);
}else{await writeFile(target,text);console.log(`FROZEN ${files.length} files; ${sha(text)}`);}
