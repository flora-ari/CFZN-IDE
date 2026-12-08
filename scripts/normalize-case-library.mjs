import { readFile, writeFile, readdir, access } from 'node:fs/promises';
import { resolve, join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';

const require = createRequire(new URL('../apps/web/package.json', import.meta.url));
const { unzipSync } = require('fflate');
const output = resolve(process.argv[2] || '.runtime/case-import-20261203/collected');
const loader = resolve(process.argv[3] || '.runtime/sb2-compat-independent-20261203/loader.mjs');
const { webpack } = await import(pathToFileURL(loader).href);
const VM = webpack(1180), Storage = webpack(92).a.constructor;
const hash = (data, kind = 'sha256') => createHash(kind).update(data).digest('hex');
const exists = path => access(path).then(() => true, () => false);
const reportPath = join(output, 'normalization-report.json');
const results = await exists(reportPath) ? JSON.parse(await readFile(reportPath, 'utf8')) : {};
let failures = 0;
for (const directory of await readdir(join(output, 'files'), { withFileTypes: true })) {
  if (!directory.isDirectory() || !directory.name.startsWith('scratch-')) continue;
  const id = directory.name, original = join(output, 'files', id, 'project.sb2');
  if (!await exists(original)) continue;
  const projectPath = join(output, 'upstream', id + '-project.json'), input = await readFile(projectPath);
  const sourceSha256 = hash(input), destination = join(output, 'files', id, 'project.sb3');
  if (results[id]?.sourceSha256 === sourceSha256 && await exists(destination) && hash(await readFile(destination)) === results[id].sha256) continue;
  const storage = new Storage(), vm = new VM(); vm.attachStorage(storage);
  try {
    const project = JSON.parse(input), media = new Set();
    function walk(value) {
      if (typeof value === 'string' && /^[a-f0-9]{32}\.(svg|png|jpg|jpeg|wav|mp3)$/i.test(value)) media.add(value.toLowerCase());
      else if (Array.isArray(value)) value.forEach(walk);
      else if (value && typeof value === 'object') Object.values(value).forEach(walk);
    }
    for (const target of [project, ...(project.children || []).filter(child => child.objName)]) {
      walk(target.costumes); walk(target.sounds);
    }
    for (const name of media) {
      const data = await readFile(join(output, 'upstream', 'assets', name));
      const [assetId, format] = name.split('.');
      if (hash(data, 'md5') !== assetId) throw new Error('Media checksum mismatch');
      const type = ['wav', 'mp3'].includes(format) ? storage.AssetType.Sound : format === 'svg' ? storage.AssetType.ImageVector : storage.AssetType.ImageBitmap;
      storage.builtinHelper._store(type, format, new Uint8Array(data), assetId);
    }
    await vm.loadProject(input.toString('utf8'));
    const originals = vm.runtime.targets.filter(target => target.isOriginal);
    if (originals.filter(target => target.isStage).length !== 1) throw new Error('Invalid stage count');
    for (const target of originals) for (const asset of [...target.sprite.costumes, ...target.sprite.sounds]) {
      if (asset.broken || !asset.asset) throw new Error('An asset did not load');
    }
    const saved = Buffer.from(await (await vm.saveProjectSb3()).arrayBuffer()), entries = unzipSync(saved);
    const converted = JSON.parse(Buffer.from(entries['project.json']).toString()); let references = 0;
    if (!Array.isArray(converted.targets) || converted.targets.length !== originals.length) throw new Error('Target conversion mismatch');
    for (const target of converted.targets) for (const asset of [...target.costumes, ...target.sounds]) {
      const name = asset.md5ext || `${asset.assetId}.${asset.dataFormat}`, data = entries[name]; references++;
      if (!data || hash(data, 'md5') !== asset.assetId) throw new Error('Converted asset missing or changed');
    }
    await writeFile(destination, saved);
    results[id] = { sourceFormat: 'scratch2-json', sourceSha256, format: 'sb3', sha256: hash(saved), sizeBytes: saved.length,
      targets: converted.targets.length, references, media: media.size, greenFlag: false, engineStarted: false,
      legacyPenSnapshot: project.penLayerMD5 || null, penSnapshotUsedByImporter: false };
    console.log(`NORMALIZED ${id} ${converted.targets.length} targets ${saved.length}B`);
  } catch (error) { failures++; console.error(`FAILED ${id}: ${error.message}`); }
  finally { vm.runtime.dispose(); }
}
await writeFile(reportPath, JSON.stringify(results, null, 2) + '\n');
const manifestPath = join(output, 'manifest.json');
if (await exists(manifestPath)) {
  const manifest = JSON.parse(await readFile(manifestPath, 'utf8'));
  for (const item of manifest.items) for (const variant of item.variants) if (variant.format === 'sb2') {
    if (!results[item.id]) throw new Error(`Missing normalized archive ${item.id}`);
    variant.file = variant.file.replace(/\.sb2$/, '.sb3'); variant.format = 'sb3';
  }
  await writeFile(manifestPath, JSON.stringify(manifest, null, 2) + '\n');
}
console.log(JSON.stringify({ normalized: Object.keys(results).length, failures, manifestUpdated: await exists(manifestPath) }));
if (failures) process.exitCode = 1;
