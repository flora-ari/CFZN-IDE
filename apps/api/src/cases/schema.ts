import { createHash } from 'node:crypto';
import { MAX_IDE_ARCHIVE_BYTES } from '../ide/config';

export const ID = /^[a-z0-9][a-z0-9_-]{0,95}$/;
export const SHA = /^[a-f0-9]{64}$/;
export const MAX_INDEX_BYTES = 8 * 1024 ** 2;
export const MAX_COVER_BYTES = 8 * 1024 ** 2;
export const CATEGORIES = [
  { id: 'math', name: '数学', order: 0 }, { id: 'language', name: '语文', order: 1 },
  { id: 'science', name: '科学', order: 2 }, { id: 'music', name: '音乐', order: 3 },
  { id: 'games', name: '游戏', order: 4 }, { id: 'animation', name: '动画', order: 5 },
];
export interface CaseSource {
  kind: 'local' | 'scratch' | 'github'; title: string; url: string | null;
  sourceId?: string; collections?: ('specified' | 'explore' | 'popular')[];
  authors: { name: string; url: string | null }[];
  license: { name: string | null; url: string | null; notice: string | null };
}
export interface Asset {
  key: string; sizeBytes: number; sha256: string; contentType: string;
}
export interface Archive extends Asset {
  format: 'sb3' | 'ob'; contentType: 'application/octet-stream' | 'application/x.openblock.ob';
}
export interface PrivateVariant {
  id: string; label: string; fileName: string; availability: 'ready' | 'unavailable';
  unavailableReason?: string; archive: Archive | null;
}
export interface PrivateItem {
  id: string; title: string; description: string; categoryIds: string[];
  cover: Asset | null; availability: 'ready' | 'unavailable'; unavailableReason?: string;
  defaultVariantId: string; variants: PrivateVariant[]; sources: CaseSource[];
}
// Version is SHA256 of the exact UTF-8 index bytes, not a self-referential field.
export interface PrivateIndex { schemaVersion: 1; categories: typeof CATEGORIES; items: PrivateItem[] }

export const digest = (bytes: Buffer) => createHash('sha256').update(bytes).digest('hex');
export function object(value: unknown): Record<string, unknown> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('Expected an object.');
  return value as Record<string, unknown>;
}
export function text(value: unknown, name: string, max = 1000, empty = false): string {
  if (typeof value !== 'string' || (!empty && !value.trim()) || value.length > max || /[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(value)) {
    throw new Error('Invalid ' + name + '.');
  }
  return value;
}
export function identifier(value: unknown): string {
  const id = text(value, 'identifier', 96);
  if (!ID.test(id)) throw new Error('Invalid identifier.');
  return id;
}
export function array(value: unknown, max = 10000): unknown[] {
  if (!Array.isArray(value) || value.length > max) throw new Error('Invalid array.');
  return value;
}
function unique<T>(values: T[]): T[] {
  if (new Set(values).size !== values.length) throw new Error('Duplicate values.');
  return values;
}
export function categories(value: unknown): string[] {
  return unique(array(value, 6).map((id) => {
    if (!CATEGORIES.some((c) => c.id === id)) throw new Error('Unknown category.');
    return id as string;
  }));
}
function nullable(value: unknown, name: string, max = 1000): string | null {
  return value === null ? null : text(value, name, max, true);
}
function url(value: unknown): string | null {
  if (value === null) return null;
  const input = text(value, 'source URL', 4096);
  const parsed = URL.parse(input);
  if (!parsed || !['http:', 'https:'].includes(parsed.protocol) || parsed.username || parsed.password) throw new Error('Invalid source URL.');
  return input;
}
export function sources(value: unknown): CaseSource[] {
  return array(value, 256).map((input) => {
    const s = object(input), license = object(s.license);
    if (!['local', 'scratch', 'github'].includes(String(s.kind))) throw new Error('Invalid source kind.');
    const result: CaseSource = {
      kind: s.kind as CaseSource['kind'], title: text(s.title, 'source title'), url: url(s.url),
      authors: array(s.authors, 256).map((input) => {
        const author = object(input);
        return { name: text(author.name, 'author'), url: url(author.url) };
      }),
      license: { name: nullable(license.name, 'license'), url: url(license.url), notice: nullable(license.notice, 'license notice', 20000) },
    };
    if (s.sourceId !== undefined) result.sourceId = text(s.sourceId, 'source ID', 256);
    if (s.collections !== undefined) result.collections = unique(array(s.collections, 3).map((item) => {
      if (!['specified', 'explore', 'popular'].includes(String(item))) throw new Error('Invalid source collection.');
      return item as 'specified' | 'explore' | 'popular';
    }));
    return result;
  });
}
export function fileName(value: unknown): string {
  const name = text(value, 'file name', 255);
  if (/[/\\:\r\n\t]/.test(name) || name === '.' || name === '..') throw new Error('Unsafe file name.');
  return name;
}
export function asset(value: unknown, type: 'cover'): Asset;
export function asset(value: unknown, type: 'project'): Archive;
export function asset(value: unknown, type: 'cover' | 'project'): Asset | Archive {
  const a = object(value);
  if (typeof a.sha256 !== 'string' || !SHA.test(a.sha256)) throw new Error('Invalid asset digest.');
  const max = type === 'project' ? MAX_IDE_ARCHIVE_BYTES : MAX_COVER_BYTES;
  if (!Number.isSafeInteger(a.sizeBytes) || (a.sizeBytes as number) < 1 || (a.sizeBytes as number) > max) throw new Error('Invalid asset size.');
  let extension: string;
  if (type === 'project') {
    if (a.format !== 'sb3' && a.format !== 'ob') throw new Error('Invalid archive format.');
    extension = a.format;
    if (a.contentType !== (extension === 'sb3' ? 'application/octet-stream' : 'application/x.openblock.ob')) throw new Error('Invalid archive MIME.');
  } else {
    const types: Record<string, string> = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp' };
    extension = types[String(a.contentType)];
    if (!extension) throw new Error('Invalid cover MIME.');
  }
  if (a.key !== `cases/v1/${type === 'project' ? 'projects' : 'covers'}/${a.sha256}.${extension}`) throw new Error('Invalid asset key.');
  const result = { key: a.key as string, sizeBytes: a.sizeBytes as number, sha256: a.sha256, contentType: a.contentType as string };
  return type === 'project' ? { ...result, format: extension } as Archive : result;
}
function availability(value: unknown): 'ready' | 'unavailable' {
  if (value !== 'ready' && value !== 'unavailable') throw new Error('Invalid availability.');
  return value;
}
export function parseIndex(value: unknown): PrivateIndex {
  const index = object(value);
  if (index.schemaVersion !== 1 || !Array.isArray(index.categories) || index.categories.length !== CATEGORIES.length
    || !CATEGORIES.every((expected, i) => {
      const actual = object((index.categories as unknown[])[i]);
      return actual.id === expected.id && actual.name === expected.name && actual.order === expected.order;
    })) throw new Error('Invalid catalog schema or categories.');
  const ids = new Set<string>();
  const items = array(index.items).map((input): PrivateItem => {
    const item = object(input), id = identifier(item.id);
    if (ids.has(id)) throw new Error('Duplicate case ID.');
    ids.add(id);
    const variantIds = new Set<string>();
    const variants = array(item.variants, 256).map((input): PrivateVariant => {
      const v = object(input), id = identifier(v.id), state = availability(v.availability);
      if (variantIds.has(id)) throw new Error('Duplicate variant ID.');
      variantIds.add(id);
      const archive = v.archive === null ? null : asset(v.archive, 'project');
      if ((state === 'ready') !== (archive !== null)) throw new Error('Archive availability mismatch.');
      return { id, label: text(v.label, 'variant label'), fileName: fileName(v.fileName), availability: state, archive,
        ...(state === 'unavailable' ? { unavailableReason: text(v.unavailableReason, 'unavailable reason') } : {}) };
    });
    const defaultVariantId = identifier(item.defaultVariantId), selected = variants.find((v) => v.id === defaultVariantId);
    if (!selected || availability(item.availability) !== selected.availability) throw new Error('Invalid default variant.');
    return { id, title: text(item.title, 'case title', 100), description: text(item.description, 'description', 10000, true),
      categoryIds: categories(item.categoryIds), cover: item.cover === null ? null : asset(item.cover, 'cover'),
      availability: selected.availability, defaultVariantId, variants, sources: sources(item.sources),
      ...(selected.availability === 'unavailable' ? { unavailableReason: text(item.unavailableReason, 'unavailable reason') } : {}) };
  });
  return { schemaVersion: 1, categories: CATEGORIES.map((c) => ({ ...c })), items };
}

export function publicItem(item: PrivateItem, version: string) {
  const base = '/api/v1/cases/' + item.id;
  const { cover, variants, ...fields } = item;
  return { ...fields, coverUrl: cover ? `${base}/cover?v=${version}` : null,
    variants: variants.map(({ archive, ...variant }) => ({ ...variant, archive: archive ? {
      url: `${base}/variants/${variant.id}/project?v=${version}`, format: archive.format,
      contentType: archive.contentType, sizeBytes: archive.sizeBytes, sha256: archive.sha256,
    } : null })) };
}
