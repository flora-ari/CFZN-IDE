'use strict';
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const { construct } = require('./construct.cjs');
const at = file => path.join(__dirname, file);
const result = construct({ core: fs.readFileSync(at('raw/package_mindplus_index.json')), library: fs.readFileSync(at('raw/library_index.json')) }, fs.readFileSync(at('raw/source-map-proposal.json')));
const outputs = [['supply-map.json', result.map], ['provenance.json', result.provenance], ...result.indexes.map(i => [`indexes/${i.fileName}`, i.bytes])];
for (const [file, bytes] of outputs) {
  if (process.argv.includes('--check')) assert.deepEqual(fs.readFileSync(at(file)), bytes, file);
  else { fs.mkdirSync(path.dirname(at(file)), { recursive: true }); fs.writeFileSync(at(file), bytes); }
}
console.log(JSON.stringify({ result: 'PASS', check: process.argv.includes('--check'), references: 677, archives: 534, indexes: result.indexes.map(({ bytes, ...x }) => x) }));
