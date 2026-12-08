import type { CatalogIndex, ObjectRef, PackageEntry, PackageKind, RawCatalogEntry, Variant, WebMode } from './types.ts';

export const catalogSha256 = '1809898196feb46b2ecd94838ff2d8d6fcec14b42941940309f9f973a074cc0c';
export const catalogUrl = `/mindplus-web/catalog/${catalogSha256}/index.json`;
const maximum = 8 * 1024 ** 2;
const rawHashes: Record<string, string> = {
  'upload/device': 'add378308b848b6746d2ff6b5c4c6d404c5151767b09ddb5a239c52fd679ceae',
  'upload/extension': '56baf5c2882728d189d317dde026eea4f07ee0a2330b32618df8ad8ce4858434',
  'realtime/device': '96a2d13621013f2c3cfac5f4a80cbb56c0d327889c30b4266fb1538ee464dc1e',
  'realtime/extension': '700fd0dfce8faac2b1867cfad7a56efc50fec9d1ab0aa742c2234b3dfe00df2f',
};
const fail = (message: string): never => { throw new Error('Mind+ 固定目录：' + message); };
const record = (value: unknown): value is Record<string, any> => !!value && typeof value === 'object' && !Array.isArray(value);
function closed(value: unknown, fields: string[]): asserts value is Record<string, any> {
  if (!record(value) || Object.keys(value).length !== fields.length || fields.some(field => !Object.hasOwn(value, field))) fail('对象字段无效。');
}
const mode = (value: unknown): value is WebMode => value === 'upload' || value === 'realtime';
const kind = (value: unknown): value is PackageKind => value === 'device' || value === 'extension';
function ref(value: unknown): asserts value is ObjectRef {
  closed(value, ['sha256', 'bytes', 'mediaType', 'path', 'sourceUrl']);
  if (typeof value.sha256 !== 'string' || !/^[a-f0-9]{64}$/.test(value.sha256) || !Number.isSafeInteger(value.bytes) || value.bytes < 0 || value.bytes > maximum) fail('对象摘要或大小无效。');
  const filename = value.mediaType === 'application/json' ? 'source.json' : value.mediaType === 'application/javascript' ? 'bundle.js' : value.mediaType === 'image/png' ? 'asset.png' : value.mediaType === 'image/jpeg' ? 'asset.jpg' : fail('对象类型无效。');
  if (value.path !== `/mindplus-web/objects/${value.sha256}/${filename}`) fail('对象路径无效。');
  let url: URL; try { url = new URL(value.sourceUrl); } catch { return fail('来源地址无效。'); }
  if (url.origin !== 'https://resource.mindplus.top' || !url.pathname.startsWith('/mindplus/') || url.search || url.hash || url.username || url.password) fail('来源地址不在固定资源根内。');
}
function validateIndex(value: unknown): asserts value is CatalogIndex {
  closed(value, ['schemaVersion', 'sources', 'metadata', 'coreIndex', 'libraryIndex', 'packages']);
  if (value.schemaVersion !== 1 || !Array.isArray(value.sources) || value.sources.length !== 4 || !Array.isArray(value.metadata) || !Array.isArray(value.packages)) fail('索引版本或列表无效。');
  const sources = new Set<string>();
  for (const source of value.sources) {
    closed(source, ['mode', 'kind', 'raw']); ref(source.raw);
    const key = `${source.mode}/${source.kind}`;
    if (!mode(source.mode) || !kind(source.kind) || sources.has(key) || source.raw.sha256 !== rawHashes[key]) fail('来源目录身份不符。');
    const filename = source.kind === 'device' ? 'devices/dev' : 'extensions/ext';
    if (source.raw.mediaType !== 'application/json' || source.raw.sourceUrl !== `https://resource.mindplus.top/mindplus/${source.mode}/${filename}.json`) fail('来源目录地址不符。');
    sources.add(key);
  }
  const metas = new Set<string>();
  for (const metadata of value.metadata) {
    closed(metadata, ['mode', 'kind', 'locale', 'filter', 'tags']);
    const key = `${metadata.mode}/${metadata.kind}/${metadata.locale}`;
    if (!mode(metadata.mode) || ![ 'device', 'extension', 'stage_extension' ].includes(metadata.kind) || typeof metadata.locale !== 'string' || !/^[a-z][a-z0-9-]{0,31}$/.test(metadata.locale) || metas.has(key)) fail('分类元数据身份无效。');
    for (const role of ['filter', 'tags']) {
      ref(metadata[role]);
      if (metadata[role].mediaType !== 'application/json' || metadata[role].sourceUrl !== `https://resource.mindplus.top/mindplus/filter/${role}_${metadata.mode}_${metadata.kind}_${metadata.locale}.json`) fail('分类元数据来源不符。');
    }
    metas.add(key);
  }
  const entries = new Set<string>();
  for (const entry of value.packages) {
    closed(entry, ['mode','kind','resourceId','author','id','version','compatibilityId','config','main','packageTree','cover','supply','abiReview','native']);
    if (!mode(entry.mode) || !kind(entry.kind) || ['author','id','version'].some(field => typeof entry[field] !== 'string' || !entry[field])) fail('资源包身份无效。');
    if (entry.resourceId !== `${entry.kind === 'device' ? 'dev' : 'ext'}-${entry.author}-${entry.id}@${entry.version}` || !/^[a-z0-9_.+@-]+$/i.test(entry.resourceId)) fail('资源包版本标识不符。');
    const key = `${entry.mode}/${entry.kind}/${entry.resourceId}`;
    if (entries.has(key) || entry.abiReview !== 'unreviewed' || entry.packageTree !== null || (entry.compatibilityId !== null && typeof entry.compatibilityId !== 'string')) fail('资源包状态或重复身份无效。');
    if (entry.config === null) { if (entry.main !== null || entry.supply !== 'descriptor-only') fail('历史版本供应状态无效。'); }
    else {
      ref(entry.config); ref(entry.main);
      const prefix = `https://resource.mindplus.top/mindplus/${entry.mode}/${entry.kind === 'device' ? 'devices' : 'extensions'}/${entry.resourceId}/`;
      if (entry.supply !== 'code-pinned' || entry.config.mediaType !== 'application/json' || entry.main.mediaType !== 'application/javascript' || entry.config.sourceUrl !== prefix + 'config.json' || entry.main.sourceUrl !== prefix + 'main.js') fail('资源包代码来源不符。');
    }
    if(entry.cover!==null){ref(entry.cover);const prefix=`https://resource.mindplus.top/mindplus/${entry.mode}/${entry.kind==='device'?'devices':'extensions'}/${entry.resourceId}/`;if(!['image/png','image/jpeg'].includes(entry.cover.mediaType)||!new URL(entry.cover.sourceUrl).pathname.startsWith(new URL(prefix).pathname))fail('封面类型或精确包来源不符。');}
    closed(entry.native, ['coreRef', 'libraryRefs', 'firmware']);
    if ((entry.native.coreRef !== null && typeof entry.native.coreRef !== 'string') || !Array.isArray(entry.native.libraryRefs) || entry.native.libraryRefs.some((item: unknown) => typeof item !== 'string') || !record(entry.native.firmware) || Object.values(entry.native.firmware).some(item => typeof item !== 'string')) fail('原生依赖元数据无效。');
    entries.add(key);
  }
  for (const [field, hash, path] of [
    ['coreIndex', 'ee348d3625650b884cabc6bc8c90ad9e41d78235d5f2124fea8f4eb449eacd1e', 'package/package_mindplus_index.json'],
    ['libraryIndex', '23de10e08c9361b55a7fdf3725668301ed35f2dac089083edb4fa5620efdab06', 'arduino-libraries/library_index.json'],
  ]) {
    ref(value[field!]);
    if (value[field!].sha256 !== hash || value[field!].mediaType !== 'application/json' || value[field!].sourceUrl !== 'https://resource.mindplus.top/mindplus/' + path) fail('编译资源索引来源不符。');
  }
}
function freeze<T>(value: T): T { if (value && typeof value === 'object') { for (const item of Object.values(value)) freeze(item); Object.freeze(value); } return value; }
async function sha256(bytes: Uint8Array) { return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', bytes as Uint8Array<ArrayBuffer>)), value => value.toString(16).padStart(2, '0')).join(''); }
function json(bytes: Uint8Array): unknown { try { return JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes)); } catch { return fail('JSON 或 UTF8 无效。'); } }
async function bounded(response: Response, expected?: number) {
  if (!response.ok) fail(`静态资源读取失败（${response.status}）。`);
  const declared = response.headers.get('content-length');
  if (declared && /^\d+$/.test(declared) && Number(declared) > maximum) fail('静态资源超过大小限制。');
  const chunks: Uint8Array[] = []; let size = 0;
  if (response.body) {
    const reader = response.body.getReader();
    try { for (;;) { const { value, done } = await reader.read(); if (done) break; size += value.length; if (size > maximum || expected !== undefined && size > expected) fail('静态资源超过声明大小。'); chunks.push(value); } }
    catch (error) { await reader.cancel().catch(() => {}); throw error; }
    finally { reader.releaseLock(); }
  }
  if (expected !== undefined && size !== expected) fail('静态资源大小不符。');
  const bytes = new Uint8Array(size); let offset = 0; for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.length; } return bytes;
}
const refIdentity = (value: ObjectRef) => JSON.stringify([value.sha256, value.bytes, value.mediaType, value.path, value.sourceUrl]);
function references(index: CatalogIndex) { return [...index.sources.map(source => source.raw), ...index.metadata.flatMap(metadata => [metadata.filter, metadata.tags]), index.coreIndex, index.libraryIndex, ...index.packages.flatMap(entry => [entry.config,entry.main,entry.cover].filter((ref):ref is ObjectRef=>ref!==null))]; }

/** Data only: this reader never imports/evaluates a bundle or changes the VM. */
export class CatalogSource {
  private generation = 0;
  private pendingIndex?: Promise<CatalogIndex>;
  private allowed = new Set<string>();
  private objects = new Map<string, Promise<Uint8Array>>();
  private request: typeof fetch;
  constructor(request: typeof fetch = fetch) { this.request = (...args) => request.apply(globalThis,args); }
  reset() { this.generation++; this.pendingIndex = undefined; this.allowed.clear(); this.objects.clear(); }
  private current(generation: number) { if (generation !== this.generation) fail('请求所属的目录世代已失效。'); }
  load(): Promise<CatalogIndex> {
    if (!this.pendingIndex) {
      const generation = this.generation;
      const promise = (async () => {
        const bytes = await bounded(await this.request(catalogUrl, { credentials: 'omit', cache: 'force-cache', redirect: 'error' }));
        if (await sha256(bytes) !== catalogSha256) fail('索引 SHA256 不符。');
        const index = json(bytes); validateIndex(index); this.current(generation);
        this.allowed = new Set(references(index).map(refIdentity)); return freeze(index);
      })();
      this.pendingIndex = promise;
      void promise.catch(() => { if (this.pendingIndex === promise) this.pendingIndex = undefined; });
    }
    return this.pendingIndex;
  }
  async bytes(reference: ObjectRef): Promise<Uint8Array> {
    ref(reference); const owned = { ...reference }, generation = this.generation;
    await this.load(); this.current(generation);
    if (!this.allowed.has(refIdentity(owned))) fail('对象未在固定索引中声明。');
    let pending = this.objects.get(owned.sha256);
    if (!pending) {
      const promise = (async () => {
        const bytes = await bounded(await this.request(owned.path, { credentials: 'omit', cache: 'force-cache', redirect: 'error' }), owned.bytes);
        if (await sha256(bytes) !== owned.sha256) fail('对象 SHA256 不符。'); this.current(generation); return bytes;
      })();
      this.objects.set(owned.sha256, promise); pending = promise;
      void promise.catch(() => { if (this.objects.get(owned.sha256) === promise) this.objects.delete(owned.sha256); });
    }
    const result = await pending; this.current(generation); return result.slice();
  }
  async json(reference: ObjectRef): Promise<unknown> { if (reference.mediaType !== 'application/json') fail('该资源不是 JSON。'); return freeze(json(await this.bytes(reference))); }
  async variants(selectedMode: WebMode, selectedKind: PackageKind): Promise<readonly Variant[]> {
    const generation = this.generation, index = await this.load(); this.current(generation);
    const source = index.sources.find(source => source.mode === selectedMode && source.kind === selectedKind) ?? fail('目录来源不存在。');
    const rows = await this.json(source.raw); this.current(generation);
    if (!Array.isArray(rows)) return fail('原目录不是数组。');
    const packages = new Map(index.packages.filter(entry => entry.mode === selectedMode && entry.kind === selectedKind).map(entry => [entry.resourceId, entry]));
    const seen = new Set<string>();
    const variants = rows.map((raw: unknown, rawIndex: number): Variant => {
      if (!record(raw) || ['author', 'id', 'version'].some(field => typeof raw[field] !== 'string' || !raw[field])) fail('原目录身份字段无效。');
      const row = raw as RawCatalogEntry, resourceId = `${selectedKind === 'device' ? 'dev' : 'ext'}-${row.author}-${row.id}@${row.version}`;
      const entry = packages.get(resourceId) ?? fail('原记录与索引资源不匹配。');
      if (seen.has(resourceId)) fail('原目录版本重复。'); seen.add(resourceId);
      return { key: { mode: selectedMode, kind: selectedKind, resourceId }, group: { mode: selectedMode, kind: selectedKind, author: row.author, id: row.id }, version: row.version, rawIndex, raw: row, source: entry };
    });
    if (seen.size !== packages.size) fail('索引未完整覆盖原目录。');
    return freeze(variants);
  }
  async config(entry: PackageEntry) {
    if (!entry.config) return fail('该历史版本只有目录记录，尚未供应精确配置。');
    const config = await this.json(entry.config);
    if (!record(config) || config.id !== entry.id || config.author !== entry.author || config.version !== entry.version) return fail('独立配置身份与原目录不符。');
    return config;
  }
}
