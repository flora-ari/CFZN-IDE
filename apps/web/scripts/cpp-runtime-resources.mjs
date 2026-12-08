import fs from'node:fs';import path from'node:path';import{createHash}from'node:crypto';import{fileURLToPath}from'node:url';
const root=path.resolve(import.meta.dirname,'../../..'),source=path.join(root,'packages/mindplus-runtime-resources'),output=path.join(root,'apps/web/vendor/mindplus/cpp-runtime-resources.json');
export function cppRuntimeResources(write=false){
  const manifestBytes=fs.readFileSync(path.join(source,'manifest.json')),manifest=JSON.parse(manifestBytes);
  const libraries=manifest.libraries.map(library=>({id:library.id,version:library.sourceVersion,treeSha256:library.treeSha256,files:library.files.map(file=>{
    const bytes=fs.readFileSync(path.join(source,'cpp',library.id,file.path)),content=bytes.toString('utf8');
    if(bytes.length!==file.sizeBytes||createHash('sha256').update(bytes).digest('hex')!==file.sha256||!Buffer.from(content,'utf8').equals(bytes))throw new Error('Frozen C++ resource bytes/UTF8 differ: '+library.id+'/'+file.path);
    return{path:file.path,sizeBytes:file.sizeBytes,sha256:file.sha256,content};
  })}));
  const result={schemaVersion:1,sourceManifestSha256:createHash('sha256').update(manifestBytes).digest('hex'),libraries};
  if(write)fs.writeFileSync(output,JSON.stringify(result,null,2)+'\n');else if(JSON.stringify(JSON.parse(fs.readFileSync(output,'utf8')))!==JSON.stringify(result))throw new Error('Bundled C++ resources differ from the frozen source.');
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){cppRuntimeResources(process.argv.includes('--write'));console.log('C++ original resource closure verified.');}
