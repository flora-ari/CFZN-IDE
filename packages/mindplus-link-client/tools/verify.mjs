import {mkdir,readFile,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const root=new URL('../',import.meta.url),repo=new URL('../../../',import.meta.url);
const sha=data=>createHash('sha256').update(data).digest('hex');
await mkdir(new URL('test/evidence/',root),{recursive:true});
const checks=[];
for(const [name,args] of [
  ['real-server',['--test','packages/mindplus-link-client/test/client.test.mjs']],
  ['declarations',['apps/web/node_modules/typescript/bin/tsc','-p','packages/mindplus-link-client/tsconfig.json']],
  ['source-freeze',['packages/mindplus-link-client/tools/freeze.mjs','--check']],
]) {
  const result=spawnSync(process.execPath,args,{cwd:fileURLToPath(repo),encoding:'utf8',timeout:60000});
  const stdout=result.stdout||'',stderr=result.stderr||'';
  await writeFile(new URL(`test/evidence/${name}.stdout.txt`,root),stdout);
  await writeFile(new URL(`test/evidence/${name}.stderr.txt`,root),stderr);
  checks.push({name,args,exitCode:result.status,signal:result.signal,stdoutSha256:sha(stdout),stderrSha256:sha(stderr)});
}
const external=[];
for(const path of [
  'D:/CFZN/CCraft Link/.runtime/qa/light-bridge-baseline-20261207/source/src-tauri/resources/runtime/light-bridge-server.cjs',
  'D:/CFZN/CCraft Link/tests/t/arch015-387002e7/runtime/hardware-service/dist/hardware/ownership.js',
]) {const data=await readFile(path);external.push({path,size:data.length,sha256:sha(data)});}
const freeze=await readFile(new URL('source-freeze.json',root));
const report={result:checks.every(x=>x.exitCode===0)?'PASS':'FAIL',node:process.version,sourceFreezeSha256:sha(freeze),checks,external,
  provenance:'Real locked server + real 0.1.5 HardwareOwnership; fake files/CLI; Node ws Origin adapter, not browser GUI.',
  prohibitedActions:{user3002:false,sdkDownloads:false,realCli:false,serialPorts:false,uploaders:false},
  cleanup:'Each fixture closes its own client, bridge, sockets and random-loopback HTTP listener; test subprocess exits naturally.',
  developmentNotes:['Initial expanded fixture used a 100 ms limit for a 512000-byte frame and raced its own fault injection; timeout was scoped appropriately.','Initial oversized single output hit real server backpressure cancellation; truncation fixture now sends awaited bounded pieces.','ESM relative declaration resolution corrected from .d.ts to .d.mts; strict consumer then passed.','Freeze tool repository-relative path corrected before any freeze was published.']};
await writeFile(new URL('test/evidence/verification.json',root),JSON.stringify(report,null,2)+'\n');
console.log(`${report.result}: ${checks.map(x=>`${x.name}=${x.exitCode}`).join(', ')}; freeze ${report.sourceFreezeSha256}`);
if(report.result!=='PASS')process.exitCode=1;
