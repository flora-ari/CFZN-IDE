import fs from'node:fs';import path from'node:path';import{createHash}from'node:crypto';import{fileURLToPath}from'node:url';
const root=path.resolve(import.meta.dirname,'../../..');
const common=['apps/web/vendor/mindplus/cpp-core-ui.json',...['blocks','toolbox','translations'].map(kind=>'apps/web/vendor/extensions/mindplusCppCore/'+kind+'.js')];
const definitions=[
  {file:'apps/web/vendor/mindplus/cpp-definition-set.json',adapterId:'ccraft-mindplus-cpp-canonical',adapterVersion:'1.0.0',paths:[...common,...['types','snapshot','board-emitters','graph-to-ir'].map(name=>'apps/web/src/compat/cpp/'+name+'.ts'),'packages/mindplus-codegen/core/verification.json','packages/mindplus-codegen/program/evidence/verification.json','packages/mindplus-runtime-resources/manifest.json']},
  {file:'apps/web/vendor/mindplus/import-v1.1-definition-set.json',adapterId:'ccraft-mindplus-import',adapterVersion:'1.1.0',paths:[...common,...JSON.parse(fs.readFileSync(path.join(root,'docs/design/mindplus-c0-definition-set-20261207.json'),'utf8')).files.map(file=>file.path),'apps/web/src/project-import.ts']},
];
export function cppDefinitions(write=false){
  for(const entry of definitions){const files=[...new Set(entry.paths)].sort().map(name=>({path:name,sha256:createHash('sha256').update(fs.readFileSync(path.join(root,name))).digest('hex')}));const result={schemaVersion:1,adapterId:entry.adapterId,adapterVersion:entry.adapterVersion,definitionSetSha256:createHash('sha256').update(JSON.stringify(files)).digest('hex'),recipe:'SHA256(UTF8(JSON.stringify(files))) with lexicographic ASCII path order',files};
    const file=path.join(root,entry.file);if(write)fs.writeFileSync(file,JSON.stringify(result,null,2)+'\n');else if(JSON.stringify(JSON.parse(fs.readFileSync(file,'utf8')))!==JSON.stringify(result))throw new Error('C3 definition set differs from the reviewed source candidate: '+entry.file);
  }
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){cppDefinitions(process.argv.includes('--write'));console.log('C3 definition identities '+(process.argv.includes('--write')?'written for root freeze':'verified')+'.');}
