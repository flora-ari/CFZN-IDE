import { readFileSync, readdirSync, lstatSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createCatalog, objectReader, sha256 } from './catalog.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const lock = JSON.parse(readFileSync(join(root, 'source-lock.json'), 'utf8'));
const assetLock = JSON.parse(readFileSync(join(root, 'asset-lock.json'), 'utf8'));
const result = createCatalog(lock, objectReader(root), assetLock);
const expected = new Set();
for (const ref of [...lock.sources.map(x => x.raw), ...lock.metadata.flatMap(x => [x.filter, x.tags]), lock.coreIndex, lock.libraryIndex, ...lock.collected.flatMap(x => [x.config, x.main])]) expected.add(ref.path.slice('/mindplus-web/'.length));
for (const asset of assetLock.covers) expected.add(asset.cover.path.slice('/mindplus-web/'.length));
const actual = [];
function walk(dir) {
  for (const name of readdirSync(dir).sort()) {
    const file = join(dir, name), info = lstatSync(file);
    if (info.isSymbolicLink()) throw new Error('Source objects cannot be filesystem links');
    if (info.isDirectory()) walk(file);
    else if (info.isFile()) actual.push(relative(root, file).replaceAll('\\', '/'));
    else throw new Error('Non-regular source object');
  }
}
walk(join(root, 'objects'));
if (JSON.stringify(actual.sort()) !== JSON.stringify([...expected].sort())) throw new Error('Unexpected or missing object files');
const catalogPath = `catalog/${result.version}/index.json`, bytes = readFileSync(join(root, catalogPath));
if (!bytes.equals(result.bytes)) throw new Error('Constructed catalog differs');
const groups = Object.fromEntries(lock.sources.map(source => {
  const entries = result.index.packages.filter(x => x.mode === source.mode && x.kind === source.kind);
  return [`${source.mode}/${source.kind}`, { versions: entries.length, codePinned: entries.filter(x => x.main).length, descriptorOnly: entries.filter(x => !x.main).length }];
}));
console.log(JSON.stringify({ scope: 'Offline static bytes and relationship verification; no package execution or readiness assertion', version: result.version, catalogPath, sourceLockSha256: sha256(readFileSync(join(root, 'source-lock.json'))), ...result.coverage, groups, orphanObjects: 0 }));
