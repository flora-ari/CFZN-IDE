import { open, realpath } from 'node:fs/promises';
import { basename, dirname, isAbsolute, relative, resolve } from 'node:path';
import { MAX_IDE_ARCHIVE_BYTES } from '../ide/config';
import { validateProjectArchive } from '../projects/project-archive.validator';
import { validateCover } from './images';
import { deadline, readLimited, type WritableCaseObjects } from './objects';
import { array, asset, categories, CATEGORIES, digest, identifier, MAX_COVER_BYTES, MAX_INDEX_BYTES,
  object, parseIndex, sources, text, type Asset, type PrivateItem } from './schema';

interface PreparedObject { asset: Asset; file: string }
export interface PreparedLibrary {
  version: string; indexBytes: Buffer; objects: PreparedObject[]; caseCount: number; variantCount: number;
}
async function localFile(root: string, value: unknown, maximum: number): Promise<{ file: string; bytes: Buffer }> {
  const input = text(value, 'manifest file', 4096);
  if (isAbsolute(input) || /^[a-z]:|^[\\/]/i.test(input) || /[\u0000\r\n]/.test(input)) throw new Error('Manifest files must be relative to the manifest directory.');
  const file = await realpath(resolve(root, input));
  const rel = relative(root, file);
  if (!rel || rel === '..' || rel.startsWith('..\\') || rel.startsWith('../') || isAbsolute(rel)) throw new Error('Manifest file escapes its directory.');
  const handle = await open(file, 'r');
  try {
    const stat = await handle.stat();
    if (!stat.isFile() || stat.size < 1 || stat.size > maximum) throw new Error('Manifest file has an invalid size or type.');
    const bytes = await readLimited(handle.createReadStream({ autoClose: false }), maximum);
    if (bytes.length !== stat.size) throw new Error('Manifest file changed during reading.');
    return { file, bytes };
  } finally { await handle.close(); }
}
export async function prepareCaseLibrary(manifestPath: string): Promise<PreparedLibrary> {
  const manifestFile = await realpath(manifestPath), root = dirname(manifestFile);
  const handle = await open(manifestFile, 'r');
  let manifest;
  try {
    const bytes = await readLimited(handle.createReadStream({ autoClose: false }), MAX_INDEX_BYTES);
    manifest = object(JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes)));
  } finally { await handle.close(); }
  if (manifest.schemaVersion !== 1) throw new Error('Expected manifest schemaVersion 1.');
  const objects = new Map<string, PreparedObject>();
  let variantCount = 0;
  const items: PrivateItem[] = [];
  for (const input of array(manifest.items)) {
    const item = object(input), id = identifier(item.id);
    try {
      const coverFile = await localFile(root, item.coverFile, MAX_COVER_BYTES);
      const image = await validateCover(coverFile.bytes), sha256 = digest(coverFile.bytes);
      const cover = asset({ key: `cases/v1/covers/${sha256}.${image.extension}`, sha256,
        sizeBytes: coverFile.bytes.length, contentType: image.contentType }, 'cover');
      objects.set(cover.key, { asset: cover, file: coverFile.file });
      const variants: PrivateItem['variants'] = [];
      for (const input of array(item.variants, 256)) {
        const variant = object(input), variantId = identifier(variant.id);
        if (variant.format !== 'sb3' && variant.format !== 'ob') throw new Error('Variant format must be sb3 or ob.');
        const file = await localFile(root, variant.file, MAX_IDE_ARCHIVE_BYTES);
        await validateProjectArchive(file.bytes, MAX_IDE_ARCHIVE_BYTES);
        const sha256 = digest(file.bytes), format = variant.format;
        const archive = asset({ key: `cases/v1/projects/${sha256}.${format}`, format, sha256, sizeBytes: file.bytes.length,
          contentType: format === 'sb3' ? 'application/octet-stream' : 'application/x.openblock.ob' }, 'project');
        objects.set(archive.key, { asset: archive, file: file.file });
        variants.push({ id: variantId, label: text(variant.label, 'variant label'), fileName: basename(file.file),
          availability: 'ready', archive });
        variantCount++;
      }
      items.push({ id, title: text(item.title, 'case title', 100), description: text(item.description, 'description', 10000, true),
        categoryIds: categories(item.categoryIds), cover, defaultVariantId: identifier(item.defaultVariantId),
        availability: 'ready', variants, sources: sources(item.sources) });
    } catch (error) {
      throw new Error(`Case ${id}: ${error instanceof Error ? error.message : 'validation failed'}`);
    }
  }
  const index = parseIndex({ schemaVersion: 1, categories: CATEGORIES, items });
  const indexBytes = Buffer.from(JSON.stringify(index));
  if (indexBytes.length > MAX_INDEX_BYTES) throw new Error('Case index exceeds size limit.');
  return { version: digest(indexBytes), indexBytes, objects: [...objects.values()], caseCount: items.length, variantCount };
}

function missing(error: unknown): boolean {
  return !!error && typeof error === 'object' && 'code' in error && ['NoSuchKey', 'NotFound', 'NoSuchObject'].includes(String(error.code));
}
async function readBack(objects: WritableCaseObjects, key: string, size: number, sha256: string): Promise<void> {
  const stat = await deadline(objects.stat(key));
  if (stat.sizeBytes !== size) throw new Error('Published case object size mismatch.');
  const bytes = await readLimited(await deadline(objects.get(key)), size);
  if (bytes.length !== size || digest(bytes) !== sha256) throw new Error('Published case object checksum mismatch.');
}
async function ensureObject(objects: WritableCaseObjects, key: string, bytes: Buffer, contentType: string): Promise<boolean> {
  let exists = false;
  try { await deadline(objects.stat(key)); exists = true; }
  catch (error) { if (!missing(error)) throw error; }
  if (!exists) await deadline(objects.put(key, bytes, contentType), 60000);
  // Never overwrite an existing immutable object, including a corrupt one.
  await readBack(objects, key, bytes.length, digest(bytes));
  return !exists;
}
export async function publishCaseLibrary(prepared: PreparedLibrary, objects: WritableCaseObjects) {
  if (digest(prepared.indexBytes) !== prepared.version) throw new Error('Prepared index changed.');
  parseIndex(JSON.parse(prepared.indexBytes.toString('utf8')));
  let uploaded = 0, reused = 0;
  for (const entry of prepared.objects) {
    const handle = await open(entry.file, 'r');
    let bytes;
    try { bytes = await readLimited(handle.createReadStream({ autoClose: false }), entry.asset.sizeBytes); }
    finally { await handle.close(); }
    if (bytes.length !== entry.asset.sizeBytes || digest(bytes) !== entry.asset.sha256) throw new Error('Local case file changed after validation.');
    if (await ensureObject(objects, entry.asset.key, bytes, entry.asset.contentType)) uploaded++;
    else reused++;
  }
  // The index is the commit record and is written only after every asset read-back succeeds.
  const key = `cases/v1/catalogs/${prepared.version}.json`;
  const indexUploaded = await ensureObject(objects, key, prepared.indexBytes, 'application/json');
  return { uploaded, reused, indexUploaded };
}
