import { createHash } from 'node:crypto';
import { lstat, readFile, readdir, mkdir, mkdtemp, rename, copyFile } from 'node:fs/promises';
import { dirname, join, resolve, relative, isAbsolute } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createCatalog, objectReader, validateIndex } from '../../../packages/mindplus-web-resources/catalog.mjs';

// Static supply only. No network, source evaluation, tool installation or VM changes.
const repo = fileURLToPath(new URL('../../../', import.meta.url));
const source = join(repo, 'packages/mindplus-web-resources');
const publicRoot = join(repo, 'apps/web/public');
const target = join(publicRoot, 'mindplus-web');
const reviewedCatalog = '1809898196feb46b2ecd94838ff2d8d6fcec14b42941940309f9f973a074cc0c';
const historicalCatalogs = ['4d6f8c0fb6243081eb77369334b2e80a0a13e0fcb8c68b387f83f4f736e00b52', '7590e2f592be079b2098e851c0912d46575f2aad83434d2a14cff330ccecb79b'];
const hash = bytes => createHash('sha256').update(bytes).digest('hex');
const within = (base, candidate) => {
  const rel = relative(resolve(base), resolve(candidate));
  if (!rel || rel.startsWith('..') || isAbsolute(rel)) throw new Error('Unexpected static preparation path.');
};
async function files(root, prefix = '') {
  const result = [];
  for (const entry of (await readdir(root, { withFileTypes: true })).sort((a, b) => a.name.localeCompare(b.name))) {
    const name = prefix ? `${prefix}/${entry.name}` : entry.name, file = join(root, entry.name);
    const info = await lstat(file);
    if (info.isSymbolicLink()) throw new Error('Static sources must contain only plain files/directories.');
    if (info.isDirectory()) result.push(...await files(file, name));
    else if (info.isFile()) result.push({ name, sha256: hash(await readFile(file)) });
    else throw new Error('Unexpected static source file type.');
  }
  return result;
}
const lock = JSON.parse(await readFile(join(source, 'source-lock.json'), 'utf8'));
const assetBytes = await readFile(join(source, 'asset-lock.json'));
if (hash(assetBytes) !== '9371f2381524a5408344a16ead0bef8c900deb39e7aeee1c17d5fcc1dbd3d106') throw new Error('Mind+ image provenance differs from the reviewed sources.');
const catalog = createCatalog(lock, objectReader(source), JSON.parse(assetBytes));
if (catalog.version !== reviewedCatalog) throw new Error('Mind+ web catalog identity differs from the reviewed source.');
const published = await readFile(join(source, 'catalog', catalog.version, 'index.json'));
if (!published.equals(catalog.bytes)) throw new Error('Mind+ web catalog differs from its fixed source reconstruction.');
const catalogFiles = [];
for (const version of [...historicalCatalogs, reviewedCatalog]) {
  const name = `catalog/${version}/index.json`, bytes = await readFile(join(source, name));
  if (hash(bytes) !== version) throw new Error('Historical catalog bytes differ from their immutable identity.');
  validateIndex(JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes)));
  catalogFiles.push({ name, sha256: version });
}
const desired = [
  ...catalogFiles,
  ...await files(join(source, 'objects')).then(entries => entries.map(entry => ({ ...entry, name: `objects/${entry.name}` }))),
].sort((a, b) => a.name.localeCompare(b.name));
const serialize = value => JSON.stringify(value);
let existing = null;
try {
  const info = await lstat(target);
  if (!info.isDirectory() || info.isSymbolicLink()) throw new Error('Mind+ web target must be a plain generated directory.');
  existing = await files(target);
} catch (error) { if (error.code !== 'ENOENT') throw error; }
if (existing && serialize(existing) === serialize(desired)) {
  console.log(`Mind+ web static resources unchanged: ${catalog.version}`);
} else {
  await mkdir(publicRoot, { recursive: true });
  const stage = await mkdtemp(join(publicRoot, '.mindplus-web-stage-'));
  within(publicRoot, stage);
  for (const entry of desired) {
    const destination = join(stage, ...entry.name.split('/'));
    within(stage, destination);
    await mkdir(dirname(destination), { recursive: true });
    await copyFile(join(source, ...entry.name.split('/')), destination);
  }
  if (serialize(await files(stage)) !== serialize(desired)) throw new Error('Mind+ web static staging bytes differ.');
  let backup;
  if (existing) {
    const backups = join(repo, '.runtime/mindplus-web-preparation');
    await mkdir(backups, { recursive: true });
    backup = join(backups, `previous-${Date.now()}-${hash(Buffer.from(serialize(existing))).slice(0, 12)}`);
    within(repo, target); within(backups, backup);
    await rename(target, backup);
  }
  try { await rename(stage, target); }
  catch (error) { if (backup) await rename(backup, target); throw error; }
  console.log(`Prepared ${desired.length} fixed Mind+ web files: ${catalog.version}`);
}
