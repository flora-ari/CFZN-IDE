import { readFileSync,writeFileSync,readdirSync } from 'node:fs';
import { dirname,join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
const root=join(dirname(fileURLToPath(import.meta.url)),'..');
const files=[];
function scan(relative=''){
  for(const entry of readdirSync(join(root,relative),{withFileTypes:true})){
    const path=(relative?relative+'/':'')+entry.name;
    if(path==='source-freeze.json')continue;
    if(entry.isDirectory())scan(path);
    else if(entry.isFile()){
      const bytes=readFileSync(join(root,path));
      files.push({path,bytes:bytes.length,sha256:createHash('sha256').update(bytes).digest('hex')});
    }else throw Error('Non-regular component entry: '+path);
  }
}
scan();files.sort((a,b)=>a.path<b.path?-1:a.path>b.path?1:0);
const body=JSON.stringify({schemaVersion:1,scope:'Fixed webpage ABI component; all files except this manifest',files},null,2)+'\n';
const path=join(root,'source-freeze.json');
if(process.argv.includes('--check')){if(readFileSync(path,'utf8')!==body)throw Error('Component freeze differs');}
else writeFileSync(path,body);
console.log(JSON.stringify({files:files.length,bytes:files.reduce((n,f)=>n+f.bytes,0),sourceFreezeSha256:createHash('sha256').update(body).digest('hex')}));
