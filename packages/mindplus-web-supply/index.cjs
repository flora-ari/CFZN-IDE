'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { sha } = require('./construct.cjs');
function loadSupply() {
  const mapBytes = fs.readFileSync(path.join(__dirname, 'supply-map.json'));
  const provenance = JSON.parse(fs.readFileSync(path.join(__dirname, 'provenance.json')));
  if (sha(mapBytes) !== provenance.mapSha256) throw Error('Supply map identity mismatch.');
  const map = JSON.parse(mapBytes);
  const indexes = provenance.indexes.map(i => {
    const bytes = fs.readFileSync(path.join(__dirname, 'indexes', i.fileName));
    if (sha(bytes) !== i.sha256 || bytes.length !== i.sizeBytes) throw Error('Supply index identity mismatch.');
    return { ...i, bytes };
  });
  return { mapSha256: provenance.mapSha256, archives: map.objects, indexes };
}
module.exports = { loadSupply };
