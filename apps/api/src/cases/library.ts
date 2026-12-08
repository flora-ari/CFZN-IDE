import { ApiError, invalid } from '../common/api-error';
import { deadline, readLimited, type CaseObjects } from './objects';
import { CATEGORIES, ID, SHA, MAX_INDEX_BYTES, digest, parseIndex, publicItem, type PrivateIndex } from './schema';

export const CASE_LIBRARY = Symbol('CASE_LIBRARY');
export interface CaseLibraryOptions { version?: string; objects?: CaseObjects }
export const libraryUnavailable = () => new ApiError(503, 'CASE_LIBRARY_UNAVAILABLE', 'The case library is unavailable.');
export const assetUnavailable = () => new ApiError(503, 'CASE_ASSET_UNAVAILABLE', 'The case asset is unavailable.');
const notFound = () => new ApiError(404, 'CASE_NOT_FOUND', 'Case or variant not found.');

export function caseId(value: string): void {
  if (!ID.test(value)) throw invalid('Invalid case or variant ID.');
}
export function versionInput(value: unknown, required = true): string | undefined {
  if (value === undefined && !required) return undefined;
  if (typeof value !== 'string' || !SHA.test(value)) throw invalid('A valid catalog version is required.');
  return value;
}
export class CaseLibrary {
  private snapshot?: PrivateIndex;
  private loading?: Promise<PrivateIndex>;
  private retryAt = 0;
  constructor(private readonly options: CaseLibraryOptions = {}) {}

  async index(version?: string): Promise<PrivateIndex> {
    if (!this.options.version || !SHA.test(this.options.version) || !this.options.objects) throw libraryUnavailable();
    if (version !== undefined && version !== this.options.version) {
      throw new ApiError(409, 'CASE_CATALOG_CHANGED', 'The case catalog changed. Refresh the catalog and select again.');
    }
    if (this.snapshot) return this.snapshot;
    if (!this.loading) {
      if (Date.now() < this.retryAt) throw libraryUnavailable();
      this.loading = this.load().then((index) => (this.snapshot = index)).catch(() => {
        this.retryAt = Date.now() + 1000;
        throw libraryUnavailable();
      }).finally(() => { this.loading = undefined; });
    }
    return this.loading;
  }
  private async load(): Promise<PrivateIndex> {
    const key = `cases/v1/catalogs/${this.options.version}.json`, objects = this.options.objects!;
    const stat = await deadline(objects.stat(key));
    if (!Number.isSafeInteger(stat.sizeBytes) || stat.sizeBytes < 1 || stat.sizeBytes > MAX_INDEX_BYTES) throw libraryUnavailable();
    const bytes = await readLimited(await deadline(objects.get(key)), MAX_INDEX_BYTES);
    if (bytes.length !== stat.sizeBytes || digest(bytes) !== this.options.version) throw libraryUnavailable();
    return parseIndex(JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes)));
  }
  async catalog() {
    const index = await this.index(), version = this.options.version!;
    return { schemaVersion: 1 as const, version, categories: index.categories,
      items: index.items.map((item) => publicItem(item, version)) };
  }
  async explore(query: Record<string, unknown>) {
    const version = versionInput(query.v, false);
    const integer = (value: unknown, fallback: number, minimum: number, maximum = Number.MAX_SAFE_INTEGER) => {
      if (value === undefined) return fallback;
      if (typeof value !== 'string' || !/^(?:0|[1-9][0-9]*)$/.test(value)) throw invalid('Invalid pagination parameter.');
      const result = Number(value);
      if (!Number.isSafeInteger(result) || result < minimum || result > maximum) throw invalid('Invalid pagination parameter.');
      return result;
    };
    const limit = integer(query.limit, 24, 1, 100), offset = integer(query.offset, 0, 0);
    if (query.category !== undefined && !CATEGORIES.some((c) => c.id === query.category)) throw invalid('Unknown case category.');
    const index = await this.index(version);
    const items = index.items.filter((item) => item.sources.some((s) => s.kind === 'scratch'
      && s.collections?.some((c) => c === 'explore' || c === 'popular'))
      && (query.category === undefined || item.categoryIds.includes(query.category as string)));
    return { schemaVersion: 1 as const, version: this.options.version!, total: items.length, limit, offset,
      nextOffset: offset < items.length && limit < items.length - offset ? offset + limit : null,
      items: items.slice(offset, offset + limit).map((item) => publicItem(item, this.options.version!)) };
  }
  async resource(id: string, version: string, variantId?: string) {
    caseId(id);
    if (variantId !== undefined) caseId(variantId);
    const index = await this.index(version), item = index.items.find((item) => item.id === id);
    if (!item) throw notFound();
    if (variantId === undefined) {
      if (!item.cover) throw assetUnavailable();
      return { asset: item.cover, fileName: undefined };
    }
    const variant = item.variants.find((v) => v.id === variantId);
    if (!variant) throw notFound();
    if (!variant.archive || variant.availability !== 'ready') {
      throw new ApiError(422, 'CASE_UNAVAILABLE', variant.unavailableReason ?? 'This case variant is unavailable.');
    }
    return { asset: variant.archive, fileName: variant.fileName };
  }
  get objects(): CaseObjects { return this.options.objects!; }
}
