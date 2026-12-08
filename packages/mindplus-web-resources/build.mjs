import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createCatalog, objectReader } from './catalog.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const lock = JSON.parse(readFileSync(join(root, 'source-lock.json'), 'utf8'));
const assetLock = JSON.parse(readFileSync(join(root, 'asset-lock.json'), 'utf8'));
const result = createCatalog(lock, objectReader(root), assetLock);
const output = join(root, 'catalog', result.version, 'index.json');
if (process.argv.includes('--check')) {
  if (!readFileSync(output).equals(result.bytes)) throw new Error('Published package catalog differs from deterministic reconstruction');
} else {
  mkdirSync(dirname(output), { recursive: true });
  writeFileSync(output, result.bytes);
}
console.log(JSON.stringify({ version: result.version, path: `catalog/${result.version}/index.json`, ...result.coverage }));
