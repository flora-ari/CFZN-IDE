// Self-contained deterministic R2 lock reconstruction. Never reads research directories or executes main.js.
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
import { canonical, sha256, createCatalog, objectReader } from './catalog.mjs';
export function reconstructR2(root) {
  const bytes = name => readFileSync(join(root, name));
  const oldBytes = bytes('history/r1/source-lock.json'), old = JSON.parse(oldBytes);
  const additionsBytes = bytes('provenance/r2/source-lock-additions.json'), additions = JSON.parse(additionsBytes);
  assert.equal(sha256(additionsBytes), '9f328db1ba2b4e9007f58462a5a76b7126d80b202937a8835acd77efe0444b69');
  assert.equal(sha256(oldBytes), additions.previousSourceLockSha256);
  assert.equal(old.collected.length, 464); assert.equal(additions.collected.length, 59);
  const key = row => `${row.mode}/${row.kind}/${row.resourceId}`;
  const all = [...old.collected, ...additions.collected].sort((a,b) => key(a) < key(b) ? -1 : key(a) > key(b) ? 1 : 0);
  assert.equal(new Set(all.map(key)).size, 523);
  const next = { ...old, collected: all }, read = objectReader(root);
  for (const entry of additions.collected) for (const ref of [entry.config, entry.main]) {
    const body = read(ref); assert.equal(body.length, ref.bytes); assert.equal(sha256(body), ref.sha256);
  }
  const historical = createCatalog(old, read);
  assert.equal(historical.version, '4d6f8c0fb6243081eb77369334b2e80a0a13e0fcb8c68b387f83f4f736e00b52');
  assert.deepEqual(historical.bytes, bytes(`catalog/${historical.version}/index.json`));
  const result = createCatalog(next, read);
  return { sourceLockBytes: Buffer.from(canonical(next) + '\n'), result, historical };
}
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const root = dirname(fileURLToPath(import.meta.url)), rebuilt = reconstructR2(root);
  assert.deepEqual(rebuilt.sourceLockBytes, readFileSync(join(root,'source-lock.json')));
  assert.deepEqual(rebuilt.result.bytes, readFileSync(join(root,`catalog/${rebuilt.result.version}/index.json`)));
  console.log(JSON.stringify({ result:'PASS', version:rebuilt.result.version, historical:rebuilt.historical.version, ...rebuilt.result.coverage }));
}
