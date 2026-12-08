'use strict';
const { createHash } = require('node:crypto');
const assert = require('node:assert/strict');
const sha = bytes => createHash('sha256').update(bytes).digest('hex');
const encode = value => Buffer.from(JSON.stringify(value, null, 2) + '\n');
const ORIGIN = 'https://ide.xiaodaiyang.top';
const publicUrl = (hash, name) => `${ORIGIN}/runtime-assets/mindplus/web/${hash}/${encodeURIComponent(name)}`;
function construct(raw, proposalBytes) {
  const proposal = JSON.parse(proposalBytes);
  assert.equal(sha(proposalBytes), '7c23529287a40b639512a5c6f9c59cce81a879a0aab2bb4a92404efe89df3e12');
  assert.equal(proposal.objects.length, 534);
  const documents = {};
  for (const source of ['core', 'library']) {
    assert.equal(sha(raw[source]), proposal.inputIndexes[source].sha256);
    documents[source] = JSON.parse(raw[source]);
  }
  const seen = new Set();
  const objects = proposal.objects.map(item => {
    assert.match(item.sha256, /^[a-f0-9]{64}$/);
    assert(Number.isSafeInteger(item.size) && item.size > 0 && item.size <= 1024 ** 3);
    for (const source of item.sources) {
      const u = new URL(source);
      assert.equal(u.origin, 'https://resource.mindplus.top');
      assert(!u.username && !u.password && !u.hash);
    }
    for (const name of item.archiveFileNames) assert(name && !/[\\/\p{Cc}]/u.test(name) && name !== '.' && name !== '..');
    for (const reference of item.references) {
      const key = `${reference.sourceIndex}:${reference.pointer}`;
      assert(!seen.has(key)); seen.add(key);
      const record = reference.pointer.split('/').slice(1).reduce((x, part) => x[part], documents[reference.sourceIndex]);
      assert.equal(record.checksum.toLowerCase(), `sha-256:${item.sha256}`);
      assert.equal(Number(record.size), item.size);
      assert(item.sources.includes(record.url));
      assert(item.archiveFileNames.includes(record.archiveFileName));
      record.url = publicUrl(item.sha256, record.archiveFileName);
    }
    return { sha256: item.sha256, sizeBytes: item.size, sourceUrls: item.sources, fileNames: item.archiveFileNames, references: item.references };
  });
  assert.equal(seen.size, 677);
  // Independently enumerate every source download record so a missing pointer cannot silently disappear.
  const expected = [];
  const core = JSON.parse(raw.core), library = JSON.parse(raw.library);
  core.packages.forEach((p, pi) => {
    (p.platforms || []).forEach((_, i) => expected.push(`core:/packages/${pi}/platforms/${i}`));
    (p.tools || []).forEach((t, ti) => (t.systems || []).forEach((_, i) => expected.push(`core:/packages/${pi}/tools/${ti}/systems/${i}`)));
  });
  library.libraries.forEach((_, i) => expected.push(`library:/libraries/${i}`));
  assert.deepEqual([...seen].sort(), expected.sort());
  // Restoring only the rewritten URLs must reproduce the source trees exactly, including value types.
  for (const source of ['core', 'library']) {
    const restored = structuredClone(documents[source]);
    const original = JSON.parse(raw[source]);
    for (const item of objects) for (const ref of item.references.filter(r => r.sourceIndex === source)) {
      const parts = ref.pointer.split('/').slice(1);
      const get = tree => parts.reduce((x, p) => x[p], tree);
      get(restored).url = get(original).url;
    }
    assert.deepEqual(restored, original);
  }
  const map = encode({ schemaVersion: 1, origin: ORIGIN, inputIndexes: Object.fromEntries(['core', 'library'].map(k => [k, { sha256: sha(raw[k]) }])), objects });
  const indexes = ['core', 'library'].map(source => {
    const bytes = encode(documents[source]);
    return { source, fileName: source === 'core' ? 'package_mindplus_index.json' : 'library_index.json', sha256: sha(bytes), sizeBytes: bytes.length, bytes };
  });
  const provenance = encode({ schemaVersion: 1, proposalSha256: sha(proposalBytes), mapSha256: sha(map), references: seen.size, archives: objects.length, declaredArchiveBytes: objects.reduce((n, o) => n + o.sizeBytes, 0), indexes: indexes.map(({ bytes, ...i }) => ({ ...i, url: publicUrl(i.sha256, i.fileName), rawSha256: sha(raw[i.source]) })) });
  return { map, indexes, provenance };
}
module.exports = { construct, sha, encode, publicUrl };
