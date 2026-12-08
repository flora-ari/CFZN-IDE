import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { readFile, writeFile, mkdir, readdir, copyFile, access } from 'node:fs/promises';
import { resolve, join, basename, extname, relative } from 'node:path';

const require = createRequire(new URL('../apps/web/package.json', import.meta.url));
const { unzipSync, zipSync } = require('fflate');
const { Resvg } = require(resolve('.runtime/case-tools/node_modules/@resvg/resvg-js'));
const options = Object.fromEntries(process.argv.slice(2).reduce((rows, value, i, args) =>
  value.startsWith('--') ? [...rows, [value.slice(2), args[i + 1]]] : rows, []));
if (!options.source) throw new Error('Pass --source with the local code1-10 directory.');
const sourceRoot = resolve(options.source);
const output = resolve(options.output || '.runtime/case-import-20261203/collected');
const cache = join(output, 'upstream');
const natural = new Intl.Collator('en', { numeric: true, sensitivity: 'base' });
const hash = (data, algorithm = 'sha256') => createHash(algorithm).update(data).digest('hex');
const exists = path => access(path).then(() => true, () => false);
const json = async path => JSON.parse(await readFile(path, 'utf8'));
const saveJson = async (path, value) => { await mkdir(resolve(path, '..'), { recursive: true }); await writeFile(path, JSON.stringify(value, null, 2) + '\n'); };
const report = { collectedAt: new Date().toISOString(), local: {}, github: {}, scratch: {}, pendingScratch2: [], failures: [], classification: [] };
await mkdir(cache, { recursive: true });

let active = 0;
const queue = [];
async function limited(fn) {
  if (active >= 8) await new Promise(done => queue.push(done));
  active++;
  try { return await fn(); } finally { active--; queue.shift()?.(); }
}
async function bytes(url, label = new URL(url).pathname) {
  return limited(async () => {
    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        const response = await fetch(url, { signal: AbortSignal.timeout(45000), headers: { 'User-Agent': 'CCraft-case-import' } });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return Buffer.from(await response.arrayBuffer());
      } catch (error) {
        if (attempt === 2) throw new Error(`${label}: ${error.message}`);
        await new Promise(done => setTimeout(done, 700 * (attempt + 1)));
      }
    }
  });
}
const getJson = async url => JSON.parse((await bytes(url)).toString());
const assetRequests = new Map();
async function scratchAsset(name) {
  if (!/^[a-f0-9]{32}\.[a-z0-9]+$/i.test(name)) throw new Error('Invalid asset identity');
  name = name.toLowerCase();
  if (!assetRequests.has(name)) assetRequests.set(name, (async () => {
    const path = join(cache, 'assets', name);
    let data = await exists(path) ? await readFile(path) : null;
    if (!data || hash(data, 'md5') !== name.split('.')[0]) {
      data = await bytes(`https://assets.scratch.mit.edu/internalapi/asset/${name}/get/`);
      if (hash(data, 'md5') !== name.split('.')[0]) throw new Error('Asset checksum mismatch: ' + name);
      await mkdir(resolve(path, '..'), { recursive: true }); await writeFile(path, data);
    }
    return data;
  })().finally(() => assetRequests.delete(name)));
  return assetRequests.get(name);
}

function categoryIds(projects, title, description = '') {
  const text = (title + ' ' + description + ' ' + projects.map(p => JSON.stringify(p)).join(' ')).toLowerCase();
  const rules = [
    ['math', /数学|加法|减法|乘法|除法|算术|几何|周长|面积|计算器|九九|calculator|geometry|\bmath\b|multiplication/],
    ['language', /语文|唐诗|古诗|诗歌|汉字|成语|拼音|字典|姓氏|故事|\bstory\b|\bpoem\b|vocabulary|spelling/],
    ['science', /科学|物理|化学|重力|引力|行星|太阳系|温度|天气|电路|physics|gravity|solar system|orbit|weather|simulation/],
    ['music', /music_|音乐|钢琴|吉他|音符|节拍|节奏|\bpiano\b|\bmusic\b|\bdrum\b|rhythm|\bsong\b/],
    ['games', /游戏|得分|碰撞|躲避|迷宫|platformer|\bgame\b|\bpong\b|\bcatch\b|\bscore\b|\blives\b/],
    ['animation', /动画|\banimation\b|\banimate\b|\bdance\b/],
  ];
  const matches = rules.filter(([, pattern]) => pattern.test(text)).map(([id]) => id);
  return matches.length ? matches : ['animation'];
}
function targets(project) {
  return project.targets || [project, ...(project.children || []).filter(child => child.objName)];
}
function coverCandidates(project) {
  const list = targets(project), stage = list.find(t => t.isStage || t === project);
  const sprites = list.filter(t => t !== stage && !t.isStage && t.visible !== false);
  return [...sprites, ...(stage ? [stage] : []), ...list].flatMap(target => {
    const costumes = target.costumes || [], current = target.currentCostume ?? target.currentCostumeIndex ?? 0;
    return [costumes[current], ...costumes].filter(Boolean);
  });
}
async function coverFromArchive(archive, file) {
  const entries = unzipSync(archive), project = JSON.parse(Buffer.from(entries['project.json']).toString());
  for (const costume of coverCandidates(project)) {
    const name = costume.md5ext || (costume.assetId && `${costume.assetId}.${costume.dataFormat}`) || costume.baseLayerMD5;
    const numeric = costume.baseLayerID === undefined ? null : `${costume.baseLayerID}.${name?.split('.').at(-1)}`;
    const data = entries[name] || entries[numeric];
    if (!data) continue;
    let image = Buffer.from(data), extension;
    if (image.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))) extension = 'png';
    else if (image[0] === 255 && image[1] === 216) extension = 'jpg';
    else if (image.toString('utf8', 0, Math.min(image.length, 500)).includes('<svg')) {
      try { image = Buffer.from(new Resvg(image, { fitTo: { mode: 'width', value: 480 } }).render().asPng()); extension = 'png'; }
      catch { continue; }
    } else continue;
    const path = `${file}.${extension}`; await writeFile(join(output, path), image); return path;
  }
  throw new Error('No usable image inside project');
}
function localSource() {
  return { kind: 'local', title: '我的第一套编程书（升级版）', url: null, authors: [], license: { name: null, url: null, notice: null } };
}
const items = [];
async function collectLocal(directory = sourceRoot) {
  const entries = (await readdir(directory, { withFileTypes: true })).sort((a, b) => natural.compare(a.name, b.name));
  const folders = entries.filter(e => e.isDirectory());
  if (folders.length) { for (const folder of folders) await collectLocal(join(directory, folder.name)); return; }
  const files = entries.filter(e => e.isFile() && /\.sb3$/i.test(e.name));
  if (!files.length) return;
  const part = relative(sourceRoot, directory).split(/[\\/]/), leaf = part.at(-1);
  const id = 'book-' + part.join('-').replace(/[^a-z0-9_-]/gi, '-').toLowerCase();
  const folder = `files/${id}`; await mkdir(join(output, folder), { recursive: true });
  const projects = [], variants = [];
  for (const [index, file] of files.entries()) {
    const path = join(directory, file.name), archive = await readFile(path), entries = unzipSync(archive);
    const project = JSON.parse(Buffer.from(entries['project.json']).toString()); projects.push(project);
    for (const target of project.targets || []) for (const asset of [...(target.costumes || []), ...(target.sounds || [])]) {
      const name = asset.md5ext || `${asset.assetId}.${asset.dataFormat}`;
      if (!entries[name]) throw new Error(`Missing local project asset: ${id}/${name}`);
    }
    const ordinary = file.name === leaf + '.sb3', answer = /\(daan\)/i.test(file.name);
    const variantId = ordinary ? 'normal' : answer ? 'answer' : `exercise-${index + 1}`;
    const target = `${folder}/${file.name}`; await copyFile(path, join(output, target));
    variants.push({ id: variantId, label: ordinary ? '普通版' : answer ? '答案版' : basename(file.name, '.sb3'), file: target, format: 'sb3' });
  }
  const main = variants.find(v => v.id === 'normal') || variants[0], archive = await readFile(join(output, main.file));
  const title = /^xiti/i.test(leaf) ? `第 ${part[0]} 章习题` : `案例 ${leaf}`;
  const categories = categoryIds(projects, title);
  const coverFile = await coverFromArchive(archive, `${folder}/cover`);
  items.push({ id, title, description: '', categoryIds: categories, coverFile, defaultVariantId: main.id, variants, sources: [localSource()] });
  report.classification.push({ id, categoryIds: categories, basis: '项目代码、角色、变量和标题关键词' });
}

await collectLocal();
report.local = { cards: items.length, variants: items.reduce((n, i) => n + i.variants.length, 0) };
console.log(`LOCAL ${report.local.cards} cards / ${report.local.variants} versions`);

const repo = 'slicer69/scratch-projects', githubRoot = resolve(options.github || '.runtime/case-import-20261203/github');
const commit = execFileSync('git', ['rev-parse', 'HEAD'], { cwd: githubRoot, encoding: 'utf8' }).trim();
const paths = execFileSync('git', ['ls-tree', '-r', '--name-only', 'HEAD'], { cwd: githubRoot, encoding: 'utf8' }).trim().split('\n');
const license = await readFile(join(githubRoot, 'LICENSE'), 'utf8');
for (const entry of paths.filter(path => /\.sb3$/i.test(path)).map(path => ({ path })).sort((a, b) => natural.compare(a.path, b.path))) {
  const id = 'github-' + basename(entry.path, '.sb3').replace(/[^a-z0-9_-]/gi, '-').toLowerCase(), folder = `files/${id}`;
  await mkdir(join(output, folder), { recursive: true });
  const target = `${folder}/${basename(entry.path)}`;
  const data = await readFile(join(githubRoot, entry.path));
  await writeFile(join(output, target), data);
  const project = JSON.parse(Buffer.from(unzipSync(data)['project.json']).toString()), title = basename(entry.path, '.sb3');
  items.push({ id, title, description: '', categoryIds: categoryIds([project], title), coverFile: await coverFromArchive(data, `${folder}/cover`), defaultVariantId: 'main', variants: [{ id: 'main', label: '项目', file: target, format: 'sb3' }], sources: [{ kind: 'github', title, url: `https://github.com/${repo}/blob/${commit}/${entry.path}`, authors: [{ name: 'slicer69', url: 'https://github.com/slicer69' }], license: { name: 'BSD-3-Clause', url: `https://github.com/${repo}/blob/${commit}/LICENSE`, notice: license } }] });
}
report.github = { commit, cards: items.length - report.local.cards };
console.log(`GITHUB ${report.github.cards} cards`);

const selectionPath = join(cache, 'scratch-selection.json');
let selected;
if (await exists(selectionPath)) selected = await json(selectionPath);
else {
  const explore = await getJson('https://api.scratch.mit.edu/explore/projects?limit=40&offset=0&language=en&mode=trending&q=*');
  const ordered = new Map(explore.map(p => [p.id, { id: p.id, collections: ['explore'] }]));
  for (let offset = 0; ordered.size < 100 && offset < 1000; offset += 40) {
    const page = await getJson(`https://api.scratch.mit.edu/search/projects?limit=40&offset=${offset}&language=en&mode=popular&q=*`);
    if (!page.length) break;
    for (const p of page) {
      if (ordered.size === 100) break;
      if (!ordered.has(p.id)) ordered.set(p.id, { id: p.id, collections: ['popular'] });
    }
  }
  if (ordered.size !== 100) throw new Error(`Only ${ordered.size} Scratch collection projects found`);
  for (const id of [660581702, 159330855]) {
    if (!ordered.has(id)) ordered.set(id, { id, collections: ['specified'] });
    else ordered.get(id).collections.push('specified');
  }
  selected = { collectedAt: new Date().toISOString(), exploreCount: explore.length, collectionCount: 100, items: [...ordered.values()] };
  await saveJson(selectionPath, selected);
}
async function scratchArchive(project) {
  const files = { 'project.json': Buffer.from(JSON.stringify(project)) };
  if (project.targets) {
    const names = new Set(project.targets.flatMap(t => [...(t.costumes || []), ...(t.sounds || [])].map(a => a.md5ext || `${a.assetId}.${a.dataFormat}`)));
    await Promise.all([...names].map(async name => { files[name] = await scratchAsset(name); }));
    return { archive: Buffer.from(zipSync(files, { level: 6 })), format: 'sb3' };
  }
  if (!project.objName) throw new Error('Unknown Scratch project format');
  const legacy = structuredClone(project); let picture = 0, sound = 0;
  for (const target of targets(legacy)) {
    for (const costume of target.costumes || []) {
      for (const [md5Field, idField] of [['baseLayerMD5', 'baseLayerID'], ['textLayerMD5', 'textLayerID']]) {
        const name = costume[md5Field]; if (!name) continue;
        const id = picture++; costume[idField] = id; files[`${id}.${name.split('.').at(-1)}`] = await scratchAsset(name);
      }
    }
    for (const audio of target.sounds || []) {
      const name = audio.md5 || audio.md5ext; const id = sound++; audio.soundID = id;
      files[`${id}.${name.split('.').at(-1)}`] = await scratchAsset(name);
    }
  }
  // Scratch's SB2 importer reads costume/sound media, not its obsolete saved pen canvas.
  // Preserve the original JSON separately; canonical SB3 carries the actual runtime media.
  files['project.json'] = Buffer.from(JSON.stringify(legacy));
  return { archive: Buffer.from(zipSync(files, { level: 6 })), format: 'sb2' };
}
let cursor = 0, completed = 0;
const scratchItems = new Array(selected.items.length);
await Promise.all(Array.from({ length: 4 }, async () => {
  while (cursor < selected.items.length) {
    const index = cursor++, selection = selected.items[index], sourceId = selection.id, id = `scratch-${sourceId}`, folder = `files/${id}`;
    try {
      await mkdir(join(output, folder), { recursive: true });
      const itemCache = join(output, folder, 'case.json');
      if (await exists(itemCache)) {
        scratchItems[index] = await json(itemCache);
        scratchItems[index].sources[0].collections = selection.collections;
        if (scratchItems[index].variants[0].format === 'sb2') report.pendingScratch2.push(id);
        console.log(`SCRATCH ${++completed}/${selected.items.length} ${sourceId} cached`); continue;
      }
      const metaPath = join(cache, `scratch-${sourceId}-metadata.json`), projectPath = join(cache, `scratch-${sourceId}-project.json`);
      let meta = await exists(metaPath) ? await json(metaPath) : null;
      let project;
      if (meta && await exists(projectPath)) project = await json(projectPath);
      else {
        const fresh = await getJson(`https://api.scratch.mit.edu/projects/${sourceId}`);
        const data = await bytes(`https://projects.scratch.mit.edu/${sourceId}?token=${encodeURIComponent(fresh.project_token)}`, `Scratch project ${sourceId}`);
        project = JSON.parse(data.toString());
        meta = { ...fresh }; delete meta.project_token;
        await saveJson(metaPath, meta); await writeFile(projectPath, data);
      }
      const { archive, format } = await scratchArchive(project), file = `${folder}/project.${format}`;
      await writeFile(join(output, file), archive);
      let coverFile;
      try {
        const thumbnail = await bytes(meta.image || meta.images?.['480x360'] || `https://uploads.scratch.mit.edu/get_image/project/${sourceId}_480x360.png`);
        if (!thumbnail.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))) throw new Error('Not PNG');
        coverFile = `${folder}/cover.png`; await writeFile(join(output, coverFile), thumbnail);
      } catch { coverFile = await coverFromArchive(archive, `${folder}/cover`); }
      if (format === 'sb2') report.pendingScratch2.push(id);
      const title = (meta.title || id).slice(0, 100), description = [meta.instructions, meta.description].filter(Boolean).join('\n').slice(0, 1200);
      scratchItems[index] = { id, title, description, categoryIds: categoryIds([project], title, description), coverFile, defaultVariantId: 'main', variants: [{ id: 'main', label: '项目', file, format }], sources: [{ kind: 'scratch', sourceId: String(sourceId), collections: selection.collections, title: meta.title || id, url: `https://scratch.mit.edu/projects/${sourceId}/`, authors: [{ name: meta.author.username, url: `https://scratch.mit.edu/users/${meta.author.username}/` }], license: { name: null, url: null, notice: null } }] };
      await saveJson(itemCache, scratchItems[index]);
      console.log(`SCRATCH ${++completed}/${selected.items.length} ${sourceId} ${format} ${archive.length}B`);
    } catch (error) {
      report.failures.push({ id, error: error.message }); console.log(`FAILED ${id}: ${error.message}`);
    }
  }
}));
items.push(...scratchItems.filter(Boolean));
report.scratch = { selected: selected.items.length, collected: scratchItems.filter(Boolean).length, exploreCount: selected.exploreCount, collectionCount: selected.collectionCount };
report.totalCards = items.length; report.totalVariants = items.reduce((n, i) => n + i.variants.length, 0);
await saveJson(join(output, 'manifest.json'), { schemaVersion: 1, items });
await saveJson(join(output, 'collection-report.json'), report);
console.log(JSON.stringify({ cards: report.totalCards, versions: report.totalVariants, pendingScratch2: report.pendingScratch2.length, failures: report.failures.length, manifest: join(output, 'manifest.json') }));
if (report.failures.length) process.exitCode = 1;
