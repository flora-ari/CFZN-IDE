import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';

const root = path.resolve(import.meta.dirname, '../../..');
const sha = bytes => createHash('sha256').update(bytes).digest('hex');
const legacyFile = 'apps/web/vendor/mindplus/import-v1.1-definition-set.json';
const legacyBytes = fs.readFileSync(path.join(root, legacyFile));
const legacy = JSON.parse(legacyBytes);
const common = ['apps/web/vendor/mindplus/cpp-core-ui.json', ...['blocks', 'toolbox', 'translations'].map(kind => 'apps/web/vendor/extensions/mindplusCppCore/' + kind + '.js')];
const definitions = [
  { file: 'apps/web/vendor/mindplus/cpp-definition-set.json', adapterId: 'ccraft-mindplus-cpp-canonical', adapterVersion: '1.0.0', paths: [...common, ...['types', 'snapshot', 'board-emitters', 'graph-to-ir'].map(name => 'apps/web/src/compat/cpp/' + name + '.ts'), 'packages/mindplus-codegen/core/verification.json', 'packages/mindplus-codegen/program/evidence/verification.json', 'packages/mindplus-runtime-resources/manifest.json'] },
  { file: 'apps/web/vendor/mindplus/import-v1.2-definition-set.json', adapterId: 'ccraft-mindplus-import', adapterVersion: '1.2.0', paths: [...legacy.files.map(file => file.path), 'apps/web/src/mindplus-document/session.ts'] },
];
const webFile = 'apps/web/vendor/mindplus/web-import-v1.0-definition-set.json';
const webPaths = [
  'apps/web/src/editor-protocol.ts', 'apps/web/src/openblock.ts', 'apps/web/src/project-import.ts',
  'apps/web/src/extensions/adapter.ts', 'apps/web/src/extensions/library.ts', 'apps/web/src/extensions/toolbox-presentation.ts',
  ...['abi-module.d', 'catalog-source', 'definition-projection', 'fields', 'implementation-registry', 'native-registration', 'project-bindings', 'project-host', 'projection', 'runtime-ports', 'selector', 'types', 'web-generator'].map(name => 'apps/web/src/extensions/mindplus-web/' + name + '.ts'),
  ...['archive', 'schema', 'session', 'types'].map(name => 'apps/web/src/mindplus-document/' + name + '.ts'),
  'packages/mindplus-web-abi/source-freeze.json', 'packages/mindplus-web-toolchain/tree-ledger.json',
];

function historicalImport() {
  // Historical identities refer to their original sources, not today's edited files.
  // They are verified in both modes and are never rewritten by --write.
  if (sha(legacyBytes) !== '48a49b4b738e4922610e3cd4172fab4ef19437e77cc912fb3e28f3dcd07d25dc' ||
      legacy.adapterId !== 'ccraft-mindplus-import' || legacy.adapterVersion !== '1.1.0' ||
      sha(JSON.stringify(legacy.files)) !== legacy.definitionSetSha256) throw new Error('Historical import 1.1 identity changed.');
  const history = path.join(root, 'apps/web/vendor/mindplus/import-history/1.1.0');
  const provenance = JSON.parse(fs.readFileSync(path.join(history, 'provenance.json'), 'utf8'));
  if (provenance.manifestSha256 !== sha(legacyBytes) || provenance.files.length !== legacy.files.length) throw new Error('Historical import provenance differs.');
  for (const file of legacy.files) {
    const record = provenance.files.find(record => record.path === file.path);
    const storagePath = 'files/' + file.path + '.txt';
    if (!record || record.storagePath !== storagePath || record.sha256 !== file.sha256) throw new Error('Historical source mapping differs: ' + file.path);
    const bytes = fs.readFileSync(path.join(history, storagePath));
    if (bytes.length !== record.sizeBytes || sha(bytes) !== file.sha256) throw new Error('Historical source bytes differ: ' + file.path);
  }
}

export function cppDefinitions(write = false) {
  historicalImport();
  for (const entry of definitions) {
    const files = [...new Set(entry.paths)].sort().map(name => ({ path: name, sha256: sha(fs.readFileSync(path.join(root, name))) }));
    const result = { schemaVersion: 1, adapterId: entry.adapterId, adapterVersion: entry.adapterVersion,
      definitionSetSha256: sha(JSON.stringify(files)), recipe: 'SHA256(UTF8(JSON.stringify(files))) with lexicographic ASCII path order', files };
    const file = path.join(root, entry.file);
    if (write) fs.writeFileSync(file, JSON.stringify(result, null, 2) + '\n');
    else if (JSON.stringify(JSON.parse(fs.readFileSync(file, 'utf8'))) !== JSON.stringify(result)) throw new Error('Definition set differs from the reviewed current source: ' + entry.file);
  }
  const sources = [...new Set(webPaths)].sort().map(name => ({ path: name, sha256: sha(fs.readFileSync(path.join(root, name))) }));
  const web = { adapterId: 'ccraft-mindplus-web-import', adapterVersion: '1.0.0', definitionSetSha256: sha(JSON.stringify(sources)), sources };
  if (write) fs.writeFileSync(path.join(root, webFile), JSON.stringify(web, null, 2) + '\n');
  else if (JSON.stringify(JSON.parse(fs.readFileSync(path.join(root, webFile), 'utf8'))) !== JSON.stringify(web)) throw new Error('Unpublished web import identity differs from reviewed sources.');
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  cppDefinitions(process.argv.includes('--write'));
  console.log('Current definition identities ' + (process.argv.includes('--write') ? 'written for root freeze; historical import verified' : 'verified') + '.');
}
