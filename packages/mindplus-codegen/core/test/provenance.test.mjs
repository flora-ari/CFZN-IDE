import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import { test } from 'node:test';
import { families, methodCatalog } from '../index.mjs';
const directory = resolve(dirname(fileURLToPath(import.meta.url)), '..'), root = resolve(directory, '../../..');
const ts = createRequire(import.meta.url)(resolve(root, 'apps/api/node_modules/typescript'));
const hash = data => createHash('sha256').update(data).digest('hex');
const manifest = JSON.parse(await readFile(resolve(directory, 'manifest.json')));

test('all 63 source descriptors retain verbatim body, parameters, static position and unique mapping', async () => {
  const source = await readFile(resolve(root, '.runtime/mindplus-sensor-20261207/shipped/dist__chunks__d499c0b3eabcd3c5bbad.chunk.js'), 'utf8');
  assert.equal(hash(Buffer.from(source)), manifest.provenance.renderer.sha256);
  let count = 0;
  for (const family of manifest.classes) {
    const bytes = await readFile(resolve(directory, family.outputPath)), output = bytes.toString('utf8');
    assert.equal(hash(bytes), family.outputSha256);
    const sf = ts.createSourceFile(family.outputPath, output, ts.ScriptTarget.Latest, true, ts.ScriptKind.JS);
    assert.equal(sf.parseDiagnostics.length, 0);
    const declaration = sf.statements.find(ts.isClassDeclaration);
    assert.equal(declaration.name.text, family.className); assert.equal(declaration.members.length, family.methods.length);
    const seen = new Set();
    for (const method of declaration.members) {
      const scope = method.modifiers?.some(m => m.kind === ts.SyntaxKind.StaticKeyword) ? 'static' : 'instance';
      const name = method.name.text, key = scope + ':' + name;
      assert.ok(!seen.has(key)); seen.add(key);
      const record = family.methods.find(item => item.name === name && item.scope === scope); assert.ok(record);
      const originalBody = source.slice(record.body.startUtf16, record.body.endUtf16);
      assert.equal(method.body.getText(sf), originalBody);
      assert.equal(hash(originalBody), record.body.sha256);
      assert.equal(hash(output.slice(method.parameters.pos, method.parameters.end)), record.parametersSha256);
      assert.equal(hash(source.slice(record.descriptor.startUtf16, record.descriptor.endUtf16)), record.descriptor.sha256);
      assert.ok(record.allowedFreeIdentifiers.every(id => id === family.className || manifest.allowedGlobals.includes(id)));
      assert.equal(typeof (scope === 'static' ? families[family.family][name] : families[family.family].prototype[name]), 'function');
      assert.ok(Object.hasOwn(methodCatalog[family.family][scope], name)); count++;
    }
    assert.deepEqual(Object.getOwnPropertyNames(families[family.family].prototype).filter(name => name !== 'constructor').sort(), Object.keys(methodCatalog[family.family].instance).sort());
  }
  assert.equal(count, 63);
});

test('all generated outputs and unmodified source notices match manifest checksums', async () => {
  for (const output of manifest.outputs) {
    const bytes = await readFile(resolve(directory, output.path));
    assert.equal(bytes.length, output.sizeBytes); assert.equal(hash(bytes), output.sha256);
  }
  assert.equal(manifest.provenance.realm, 'app/webpackJsonp');
  assert.equal(manifest.provenance.package.license, 'BSD-3-Clause');
  for (const item of manifest.classes) {
    const expected = item.moduleId === 3037 || item.moduleId === 3039;
    assert.equal(item.transformations.some(text => text.includes('util191')), expected);
  }
});
