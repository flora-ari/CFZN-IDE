import { readFileSync,writeFileSync } from 'node:fs';
import { dirname,join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { registry } from '../registry.mjs';
const root=join(dirname(fileURLToPath(import.meta.url)),'..');
const verified=new Map([
  ['upload/dev-DFRobot-arduinoUno@0.0.7',['constructor','getInfo','menus','digital-source','serial-default-explicit-source','priority-coverage','provider-receiver','fresh-realm']],
  ['upload/dev-DFRobot-firebeetleEsp32E@0.0.7',['constructor','getInfo','menus','digital-source','serial-source']],
  ['upload/ext-DFRobot-DFR0027@0.0.3',['constructor','getInfo','menus','provider-receiver','event-header-body-source']],
  ['realtime/dev-DFRobot-arduinoUno@0.0.3',['constructor','getInfo','menus','fake-binary-transport','args-util-promise-yield']],
]);
const deviceEvidence=JSON.parse(readFileSync(join(root,'getdevice-evidence.json'))).rows;
const observations=JSON.parse(readFileSync(join(root,'definition-observations.json')));
const rows=registry.map(record=>({
  identity:record.identity,transformVersion:'web-package-transform-v1',
  sourceState:record.status,transforms:record.transforms,diagnostics:record.diagnostics,
  verifiedCapabilities:verified.get(`${record.identity.mode}/${record.identity.resourceId}`)??[],
  definitionObservation:observations.rows.find(row=>row.identity.mode===record.identity.mode&&row.identity.resourceId===record.identity.resourceId),
  originalGetDevice:deviceEvidence.some(x=>x.identity.resourceId===record.identity.resourceId&&x.identity.mode===record.identity.mode)?'absent-in-original-object-and-prototype-chain':'not-added-or-inferred',
  nativeState:'unverified',assetTreeState:'unpinned',physicalState:'not-tested',guiState:'not-integrated',
  pending:record.file?['Full per-package metadata/protocol/global dependency acceptance','Frontend projection and actual VM registration','Native dependencies and compilation as applicable']:['Unsupported dynamic code construction; exact expression retained in diagnostics']
}));
const value={schemaVersion:1,revision:'web-package-abi-v1-r2-resources',scope:'Exact 523 pinned versions, including 59 added R2 versions; definition/provider observations do not imply generator/protocol/native readiness',definitionEvidence:observations.sources,rows};
writeFileSync(join(root,'ledger.json'),JSON.stringify(value,null,2)+'\n');
console.log(JSON.stringify({rows:rows.length,transformed:rows.filter(x=>!x.diagnostics.length).length,blocked:rows.filter(x=>x.diagnostics.length).map(x=>({resourceId:x.identity.resourceId,diagnosticCount:x.diagnostics.length})),verifiedSamples:rows.filter(x=>x.verifiedCapabilities.length).length}));
