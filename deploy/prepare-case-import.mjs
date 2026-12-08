import { cp, mkdir, readFile, writeFile, copyFile, realpath, stat } from 'node:fs/promises';
import { createReadStream } from 'node:fs';
import { createHash } from 'node:crypto';
import { resolve, dirname, join, relative, isAbsolute, sep } from 'node:path';
import { execFileSync } from 'node:child_process';

const input = await realpath(process.argv[2]);
const source = dirname(input), manifest = JSON.parse(await readFile(input, 'utf8'));
const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
const output = resolve('build/case-import', stamp), stage = join(output, 'tool');
await mkdir(join(stage, 'input'), { recursive: true });
await cp('apps/api/dist', join(stage, 'dist'), { recursive: true });
for (const name of ['package.json', 'package-lock.json']) await copyFile(join('apps/api', name), join(stage, name));
await mkdir(join(stage, 'scripts'));
await copyFile('apps/api/scripts/import-case-library.mjs', join(stage, 'scripts/import-case-library.mjs'));
const files = new Set(manifest.items.flatMap(item => [item.coverFile, ...item.variants.map(variant => variant.file)]));
let totalBytes = 0;
for (const name of files) {
  if (typeof name !== 'string' || isAbsolute(name)) throw new Error('Invalid input path');
  const file = await realpath(resolve(source, name)), rel = relative(source, file);
  if (rel === '..' || rel.startsWith('../') || rel.startsWith('..\\') || isAbsolute(rel)) throw new Error('Input path escapes manifest');
  const destination = resolve(stage, 'input', name);
  if (!destination.startsWith(join(stage, 'input') + sep)) throw new Error('Invalid destination');
  await mkdir(dirname(destination), { recursive: true }); await copyFile(file, destination);
  totalBytes += (await stat(file)).size;
}
await copyFile(input, join(stage, 'input/manifest.json'));
const archive = join(output, 'case-import.tar.gz');
execFileSync('tar', ['-czf', archive, '-C', stage, '.']);
const hash = createHash('sha256'); for await (const chunk of createReadStream(archive)) hash.update(chunk);
const result = { stamp, archive, sha256: hash.digest('hex'), files: files.size, totalBytes, stage,
  cases: manifest.items.length, variants: manifest.items.reduce((n, item) => n + item.variants.length, 0) };
await writeFile(join(output, 'manifest.json'), JSON.stringify(result, null, 2) + '\n');
console.log(JSON.stringify(result));
