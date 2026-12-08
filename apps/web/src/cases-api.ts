import { ApiError } from './api-error.ts';

export interface CaseSource {
  kind: 'local' | 'scratch' | 'github'; title: string; url: string | null;
  sourceId?: string; collections?: ('specified' | 'explore' | 'popular')[];
  authors: { name: string; url: string | null }[];
  license: { name: string | null; url: string | null; notice: string | null };
}
export interface CaseArchive {
  url: string; format: 'sb3' | 'ob';
  contentType: 'application/octet-stream' | 'application/x.openblock.ob';
  sizeBytes: number; sha256: string;
}
export interface CaseVariant {
  id: string; label: string; fileName: string;
  availability: 'ready' | 'unavailable'; unavailableReason?: string; archive: CaseArchive | null;
}
export interface CaseItem {
  id: string; title: string; description: string; categoryIds: string[];
  coverUrl: string | null; availability: 'ready' | 'unavailable'; unavailableReason?: string;
  defaultVariantId: string; variants: CaseVariant[]; sources: CaseSource[];
}
export interface CaseCatalog {
  schemaVersion: 1; version: string;
  categories: { id: string; name: string; order: number }[]; items: CaseItem[];
}
export interface ExplorePage {
  schemaVersion: 1; version: string; total: number; limit: number; offset: number;
  nextOffset: number | null; items: CaseItem[];
}
const idPattern = /^[a-z0-9][a-z0-9_-]{0,95}$/;
const versionPattern = /^[a-f0-9]{64}$/;
const invalid = () => new ApiError('INVALID_CASE_RESPONSE', '案例服务返回的数据无效。', 502);

export function createCasesApi(request: typeof fetch = fetch) {
  const get = async (url: string, signal?: AbortSignal) => {
    const response = await request.call(globalThis, url, { method: 'GET', credentials: 'same-origin', cache: 'no-store', redirect: 'error', signal });
    if (!response.ok) throw await ApiError.fromResponse(response, '案例服务');
    return response;
  };
  return {
    async catalog(signal?: AbortSignal): Promise<CaseCatalog> {
      const value = await (await get('/api/v1/cases', signal)).json() as CaseCatalog;
      if (value?.schemaVersion !== 1 || !versionPattern.test(value.version) || !Array.isArray(value.categories) || !Array.isArray(value.items)) throw invalid();
      return value;
    },
    async explore(input: { limit?: number; offset?: number; category?: string; version?: string } = {}, signal?: AbortSignal): Promise<ExplorePage> {
      const params = new URLSearchParams();
      if (input.limit !== undefined) params.set('limit', String(input.limit));
      if (input.offset !== undefined) params.set('offset', String(input.offset));
      if (input.category) params.set('category', input.category);
      if (input.version) params.set('v', input.version);
      const value = await (await get('/api/v1/explore/projects' + (params.size ? '?' + params : ''), signal)).json() as ExplorePage;
      if (value?.schemaVersion !== 1 || !versionPattern.test(value.version) || !Array.isArray(value.items) ||
        !Number.isInteger(value.total) || !Number.isInteger(value.offset) || !Number.isInteger(value.limit) ||
        (value.nextOffset !== null && !Number.isInteger(value.nextOffset))) throw invalid();
      return value;
    },
    async archive(item: CaseItem, variant: CaseVariant, version: string, maxBytes: number, signal?: AbortSignal): Promise<ArrayBuffer> {
      if (item.availability !== 'ready' || variant.availability !== 'ready' || !variant.archive) {
        throw new ApiError('CASE_UNAVAILABLE', variant.unavailableReason || item.unavailableReason || '此案例版本暂不可用。', 422);
      }
      const archive = variant.archive;
      if (!idPattern.test(item.id) || !idPattern.test(variant.id) || !versionPattern.test(version) ||
        !Number.isSafeInteger(archive.sizeBytes) || archive.sizeBytes < 1 || !versionPattern.test(archive.sha256)) throw invalid();
      if (archive.sizeBytes > maxBytes) throw new ApiError('PAYLOAD_TOO_LARGE', `项目文件超过 ${maxBytes / 1024 / 1024} MiB。`, 413);
      const url = `/api/v1/cases/${item.id}/variants/${variant.id}/project?v=${version}`;
      if (archive.url !== url) throw invalid();
      const bytes = await (await get(url, signal)).arrayBuffer();
      signal?.throwIfAborted();
      if (bytes.byteLength > maxBytes) throw new ApiError('PAYLOAD_TOO_LARGE', `项目文件超过 ${maxBytes / 1024 / 1024} MiB。`, 413);
      if (bytes.byteLength !== archive.sizeBytes) throw new ApiError('CASE_INTEGRITY_ERROR', '案例文件大小与目录不一致。', 502);
      const digest = await crypto.subtle.digest('SHA-256', bytes);
      signal?.throwIfAborted();
      if ([...new Uint8Array(digest)].map(byte => byte.toString(16).padStart(2, '0')).join('') !== archive.sha256) {
        throw new ApiError('CASE_INTEGRITY_ERROR', '案例文件校验失败，请重新打开。', 502);
      }
      return bytes;
    },
  };
}

export const casesApi = createCasesApi();
