#!/usr/bin/env node
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const require = createRequire(import.meta.url);

export async function main(args = process.argv.slice(2), env = process.env) {
  const publish = args.includes('--publish');
  const positional = args.filter((arg) => arg !== '--publish' && arg !== '--dry-run');
  if (positional.length !== 1 || positional[0].startsWith('-') || (publish && args.includes('--dry-run'))) {
    throw new Error('Usage: node apps/api/scripts/import-case-library.mjs <manifest.json> [--dry-run | --publish]');
  }
  // Compiled shared validators are the same ones used to admit the immutable API index.
  const { prepareCaseLibrary, publishCaseLibrary } = require('../dist/cases/importer.js');
  const prepared = await prepareCaseLibrary(resolve(positional[0]));
  const report = { mode: publish ? 'publish' : 'dry-run', version: prepared.version,
    caseCount: prepared.caseCount, variantCount: prepared.variantCount, uniqueAssets: prepared.objects.length };
  if (publish) {
    for (const key of ['IDE_MINIO_ENDPOINT', 'IDE_MINIO_BUCKET', 'IDE_MINIO_ACCESS_KEY', 'IDE_MINIO_SECRET_KEY']) {
      if (!env[key]?.trim()) throw new Error(`${key} is required to publish.`);
    }
    const { MinioCaseObjects } = require('../dist/cases/objects.js');
    try {
      Object.assign(report, await publishCaseLibrary(prepared, new MinioCaseObjects({
        minioEndpoint: env.IDE_MINIO_ENDPOINT, minioBucket: env.IDE_MINIO_BUCKET,
        minioAccessKey: env.IDE_MINIO_ACCESS_KEY, minioSecretKey: env.IDE_MINIO_SECRET_KEY,
      })));
    } catch { throw new Error('Case publication failed; the new version was not activated. Check storage and rerun validation.'); }
  }
  console.log(JSON.stringify(report, null, 2));
  return report;
}
if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) {
  main().catch((error) => { console.error(error instanceof Error ? error.message : 'Case import failed.'); process.exitCode = 1; });
}
