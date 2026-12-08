import schema from '../../vendor/mindplus/document-v1.schema.json' with { type: 'json' };
import { validateEditorMetadata } from '../editor-archive.ts';
import { DOCUMENT_ENTRY, documentLimits, type Binding, type MindplusDocumentV1, type FileId } from './types.ts';
import { logicalPath, storagePath, readDocumentZip, strictJson, sha256, type ZipFiles } from './archive.ts';

export type DocumentErrorCode = 'INVALID_MINDPLUS_DOCUMENT'|'DOCUMENT_VERSION_UNSUPPORTED'|'PAYLOAD_TOO_LARGE';
export class DocumentError extends Error {
  readonly code: DocumentErrorCode;
  constructor(code: DocumentErrorCode, message: string) { super(message); this.code = code; }
}
function invalid(message: string): never { throw new DocumentError('INVALID_MINDPLUS_DOCUMENT', `完整工程无效：${message}。当前项目保持不变。`); }
const object = (value: unknown): value is Record<string, any> => !!value && typeof value === 'object' && !Array.isArray(value);
const utf8 = new TextEncoder();

function checkMedia(project: Record<string, any>, bound: ReadonlyMap<string, unknown>, raw = false) {
  const asset = (value: any) => {
    if (raw && (!object(value) || !(typeof value.md5ext === 'string' && value.md5ext || typeof value.assetId === 'string' && value.assetId && typeof value.dataFormat === 'string' && value.dataFormat))) return;
    if (!object(value)) invalid('素材描述无效');
    const name = value.md5ext || (value.assetId && value.dataFormat && `${value.assetId}.${value.dataFormat}`);
    if (typeof name !== 'string' || !bound.has(logicalPath(name))) invalid('素材没有精确绑定');
    if (value.textLayerMD5 && (typeof value.textLayerMD5 !== 'string' || !bound.has(logicalPath(value.textLayerMD5)))) invalid('text layer 没有精确绑定');
  };
  for (const target of Array.isArray(project.targets) ? project.targets : []) {
    if (raw && !object(target)) continue;
    if (!object(target)) invalid('素材目标无效');
    for (const kind of ['costumes', 'sounds']) if (target[kind] !== undefined) {
      if (raw && !Array.isArray(target[kind])) continue;
      if (!Array.isArray(target[kind])) invalid('素材集合无效');
      target[kind].forEach(asset);
    }
  }
  if (project.assets !== undefined && (!raw || Array.isArray(project.assets))) {
    if (!Array.isArray(project.assets)) invalid('项目资源集合无效'); project.assets.forEach(asset);
  }
}

function variableAnchors(project: Record<string, any>, source: boolean) {
  if (!Array.isArray(project.targets)) invalid('变量页缺少 targets');
  const result = new Set<string>();
  project.targets.forEach((target: any, index: number) => {
    if (!object(target)) invalid('变量目标无效');
    for (const table of source ? ['variables', 'strings', 'mcvariables', 'lists'] : ['variables', 'lists']) {
      if (target[table] === undefined) continue;
      if (!object(target[table])) invalid('变量表无效');
      for (const id of Object.keys(target[table])) result.add(JSON.stringify([index, source ? table : table === 'lists' ? 'list' : 'scalar', id]));
    }
  });
  return result;
}

// Implements only the vocabulary of the fixed, reviewed schema. Never compiles/evaluates a project schema.
function shape(value: any, rule: any, path: string): string | null {
  if (rule.$ref) return shape(value, (schema.$defs as any)[rule.$ref.replace('#/$defs/', '')], path);
  if (rule.anyOf && !rule.anyOf.some((entry: any) => shape(value, entry, path) === null)) return `${path} 不满足可选结构`;
  if (rule.enum && !rule.enum.some((entry: unknown) => entry === value)) return `${path} 的值不在定义中`;
  if (rule.type && !({ object: object(value), array: Array.isArray(value), null: value === null, string: typeof value === 'string', integer: Number.isSafeInteger(value), number: typeof value === 'number' && Number.isFinite(value), boolean: typeof value === 'boolean' } as Record<string, boolean>)[rule.type]) return `${path} 类型无效`;
  if (typeof value === 'string') {
    const length = [...value].length;
    if (rule.minLength !== undefined && length < rule.minLength || rule.maxLength !== undefined && length > rule.maxLength || rule['x-maxUtf8Bytes'] !== undefined && utf8.encode(value).length > rule['x-maxUtf8Bytes'] || rule.pattern && !new RegExp(rule.pattern).test(value)) return `${path} 字符串无效或超限`;
  }
  if (typeof value === 'number' && (rule.minimum !== undefined && value < rule.minimum || rule.maximum !== undefined && value > rule.maximum)) return `${path} 数值越界`;
  if (Array.isArray(value)) {
    if (rule.minItems !== undefined && value.length < rule.minItems || rule.maxItems !== undefined && value.length > rule.maxItems || rule.uniqueItems && new Set(value.map(item => JSON.stringify(item))).size !== value.length) return `${path} 数组长度或唯一性无效`;
    if (rule.items) for (const [index, item] of value.entries()) { const error = shape(item, rule.items, `${path}[${index}]`); if (error) return error; }
  }
  if (object(value)) {
    if (rule.required?.some((key: string) => !Object.hasOwn(value, key))) return `${path} 缺少必填字段`;
    for (const [key, item] of Object.entries(value)) {
      const child = rule.properties && Object.hasOwn(rule.properties, key) ? rule.properties[key] : undefined;
      if (!child && rule.additionalProperties === false) return `${path} 含未知字段 ${key}`;
      if (child) { const error = shape(item, child, `${path}.${key}`); if (error) return error; }
    }
  }
  return null;
}
export interface ParsedDocument { manifest: MindplusDocumentV1; payloads: Map<FileId, Uint8Array> }
export function validateDocumentShape(value: unknown): asserts value is MindplusDocumentV1 {
  if (object(value) && (Object.hasOwn(value, 'schemaVersion') && value.schemaVersion !== 1 || Object.hasOwn(value, 'engineId') && value.engineId !== 'mindplus-document')) throw new DocumentError('DOCUMENT_VERSION_UNSUPPORTED', '此完整工程版本尚不支持，当前项目保持不变。');
  const error = shape(value, schema, 'document'); if (error) invalid(error);
}

export async function validateDocumentArchive(zip: ZipFiles): Promise<ParsedDocument> {
  const manifestBytes = zip.files.get(DOCUMENT_ENTRY);
  if (!manifestBytes) invalid('缺少 document.json');
  const manifest = strictJson(manifestBytes, documentLimits.manifest, DOCUMENT_ENTRY); validateDocumentShape(manifest);
  const records = new Map(manifest.files.map(record => [record.id, record]));
  if (records.size !== manifest.files.length) invalid('内容 ID 重复');
  const payloads = new Map<FileId, Uint8Array>(), physical = new Set<string>([DOCUMENT_ENTRY]);
  let metadataBytes = manifestBytes.length, canonicalBytes = 0;
  for (const record of manifest.files) {
    if (record.id !== 'sha256:' + record.sha256) invalid('内容 ID 与 SHA 不符');
    const paths = [record.storagePath, ...record.aliases];
    let bytes: Uint8Array | undefined;
    for (const path of paths) {
      storagePath(path);
      if (physical.has(path)) invalid('实体文件路径重复'); physical.add(path);
      const actual = zip.files.get(path);
      if (!actual || actual.length !== record.sizeBytes || await sha256(actual) !== record.sha256) invalid(`文件 ${path} 的内容/摘要不符`);
      bytes ??= actual;
    }
    payloads.set(record.id, bytes!);
    const roles = record.roles;
    if (roles.some(role => ['source-project', 'source-config', 'canonical-project', 'editor-metadata'].includes(role))) metadataBytes += record.sizeBytes;
    const maximum = Math.min(...[roles.includes('source-project') || roles.includes('canonical-project') ? documentLimits.canonicalProject : Infinity,
      roles.includes('source-config') ? documentLimits.sourceConfig : Infinity, roles.includes('editor-metadata') ? documentLimits.editor : Infinity]);
    if (record.sizeBytes > maximum) throw new DocumentError('PAYLOAD_TOO_LARGE', '完整工程 JSON 超过对应角色的大小上限。');
  }
  if (physical.size !== zip.files.size || [...zip.files.keys()].some(path => !physical.has(path))) invalid('存在未登记文件');
  const get = (id: FileId) => { const value = payloads.get(id); if (!value) invalid('引用缺少内容 ' + id); return value; };
  const role = (id: FileId, required: string) => { if (!records.get(id)?.roles.some(value => value === required)) invalid('引用内容的角色不符'); return get(id); };
  const bindings = (items: Binding[]) => {
    const names = new Set<string>();
    for (const item of items) { logicalPath(item.path); const name = item.path.normalize('NFC'); if (names.has(name)) invalid('逻辑路径重复'); names.add(name); get(item.fileId); }
    return new Map(items.map(item => [item.path, item.fileId]));
  };
  const source = manifest.source, sourcePaths = bindings(source.entries);
  if (sourcePaths.get('project.json') !== source.projectFileId || source.configFileId !== null && sourcePaths.get('config.json') !== source.configFileId || source.container !== 'mpcode-single' && source.configFileId !== null) invalid('来源 JSON 绑定不符');
  const sourceProject = strictJson(role(source.projectFileId, 'source-project'), documentLimits.sourceProject, 'source project.json');
  if (!object(sourceProject)) invalid('来源项目不是对象');
  const config = source.configFileId === null ? null : strictJson(role(source.configFileId, 'source-config'), documentLimits.sourceConfig, 'source config.json');
  if (config !== null && (!object(config) || !object(config.appInfo) || typeof config.appInfo.id !== 'string' || !config.appInfo.id)) invalid('来源配置不是有效 appInfo');
  if (source.archiveSizeBytes > 128 * 1024 * 1024 || /[\\/]/.test(source.fileName) || source.fileName === '.' || source.fileName === '..') invalid('来源名称或大小不符');
  const directoryNames = new Set<string>();
  for (const name of source.directories) { logicalPath(name, true); const normalized = name.normalize('NFC').replace(/\/$/, ''); if (!name.endsWith('/') || directoryNames.has(normalized) || [...sourcePaths.keys()].some(path => path.normalize('NFC') === normalized)) invalid('来源目录重复或冲突'); directoryNames.add(normalized); }
  const sourceNames = new Set([...sourcePaths.keys()].map(path => path.normalize('NFC')));
  for (const path of [...sourceNames, ...directoryNames]) {
    const parts = path.split('/'); parts.pop();
    while (parts.length) { if (sourceNames.has(parts.join('/'))) invalid('来源文件被当作目录'); parts.pop(); }
  }
  const expectedPages = source.container === 'legacy-paged' ? ['page0', 'page1', 'page2'].filter(id => Object.hasOwn(sourceProject, id)) : ['project'];
  if (JSON.stringify(manifest.pages.map(page => page.id)) !== JSON.stringify(expectedPages) || !expectedPages.length || source.originalActivePageId !== null && !expectedPages.includes(source.originalActivePageId)) invalid('来源页面列表不符');
  const originalActive = source.container === 'legacy-paged' ? expectedPages.find(id => id === `page${sourceProject.pageIndex}`) ?? null : 'project';
  if (source.originalActivePageId !== originalActive) invalid('来源原活跃页面不符');
  if (source.container === 'mpcode-single' ? source.family !== 'mindplus2' || source.format !== 'mpcode' || source.configFileId === null : source.family !== 'mindplus1' || !['mp', 'sb3'].includes(source.format) || source.configFileId !== null) invalid('来源模式/配置不符');
  const packages = new Map(manifest.packages.map(item => [item.id, item]));
  if (packages.size !== manifest.packages.length) invalid('包 ID 重复');
  for (const item of manifest.packages) {
    bindings(item.files);
    if (item.origin === 'reference') { if (item.files.length || item.contentSha256 !== null) invalid('引用包不能有内嵌内容'); }
    else {
      if (!item.files.length || item.contentSha256 === null) invalid('内嵌包缺少内容');
      const sorted = [...item.files].sort((a, b) => {
        const left = utf8.encode(a.path), right = utf8.encode(b.path);
        for (let i = 0; i < Math.min(left.length, right.length); i++) if (left[i] !== right[i]) return left[i]! - right[i]!;
        return left.length - right.length;
      }).map(binding => { const record = records.get(binding.fileId)!; return [binding.path, record.sha256, record.sizeBytes]; });
      if (await sha256(utf8.encode(JSON.stringify(sorted))) !== item.contentSha256) invalid('内嵌包摘要不符');
    }
  }
  const packageRefs = (ids: string[]) => {
    const seen = new Set<string>();
    for (const id of ids) { const item = packages.get(id); if (!item) invalid('页面缺少依赖包'); const key = JSON.stringify([item.sourceId, item.language]); if (seen.has(key)) invalid('依赖命名空间冲突'); seen.add(key); }
  };
  const activeAliases = new Set<string>(['project.json', 'cfzn/editor.json']);
  for (const page of manifest.pages) {
    const raw = page.id === 'project' ? sourceProject : sourceProject[page.id];
    if (page.raw.projectFileId !== source.projectFileId || page.raw.jsonPointer !== (page.id === 'project' ? '' : '/' + page.id) || !object(raw)) invalid('页面 raw 指针无效');
    packageRefs(page.packageIds);
    const declarations = [...Array.isArray(raw.extensions) ? raw.extensions : [], ...Array.isArray(raw.thirdExtensions) ? raw.thirdExtensions : []];
    const declared = new Set(declarations);
    if (declarations.some(id => typeof id !== 'string') || page.packageIds.some(id => !declared.has(packages.get(id)!.sourceId)) || [...declared].some(id => !page.packageIds.some(key => packages.get(key)!.sourceId === id))) invalid('来源包声明没有完整保全');
    if (config && page.mode.sourceMode !== config.appInfo.id) invalid('页面来源模式与配置不符');
    checkMedia(raw, sourcePaths, true);
    const canonical = page.canonical;
    let canonicalProject: Record<string, any> | null = null;
    if (!canonical) {
      if (page.migration.state !== 'raw-only' || page.editRevision !== 0 || page.migration.adapterId !== null || page.migration.adapterVersion !== null || page.migration.definitionSetSha256 !== null || page.migration.steps.length) invalid('raw-only 页面状态不符');
    } else {
      if (page.migration.state !== 'canonical' || !page.migration.adapterId || !page.migration.adapterVersion || !page.migration.definitionSetSha256 || page.variableTypes === null || !['realtime', 'cpp'].includes(page.mode.kind)) invalid('canonical 缺少迁移/类型身份或模式不支持');
      const project = strictJson(role(canonical.projectFileId, 'canonical-project'), documentLimits.canonicalProject, 'canonical project.json');
      const editor = strictJson(role(canonical.editorFileId, 'editor-metadata'), documentLimits.editor, 'editor metadata');
      if (!object(project) || !Array.isArray(project.targets) || !object(editor) || Object.keys(editor).some(key => !['version', 'codeMode', 'manualSource'].includes(key))) invalid('canonical 或草稿结构无效');
      validateEditorMetadata(editor);
      if (project.programMode !== (page.mode.kind === 'cpp' ? 'upload' : 'realtime')) invalid('canonical 模式与页面不符');
      canonicalProject = project;
      canonicalBytes += get(canonical.projectFileId).length;
      packageRefs(canonical.packageIds);
      const bound = bindings(canonical.bindings);
      for (const path of bound.keys()) if (path === 'project.json' || path === 'cfzn/editor.json' || path.startsWith('cfzn/mindplus/')) invalid('页资源覆盖保留路径');
      checkMedia(project, bound);
      if (page.id === manifest.activePageId) {
        const projectRecord = records.get(canonical.projectFileId)!, editorRecord = records.get(canonical.editorFileId)!;
        if (![projectRecord.storagePath, ...projectRecord.aliases].includes('project.json') || ![editorRecord.storagePath, ...editorRecord.aliases].includes('cfzn/editor.json')) invalid('活动页根投影不符');
        for (const binding of canonical.bindings) {
          activeAliases.add(binding.path);
          const record = records.get(binding.fileId)!;
          if (![record.storagePath, ...record.aliases].includes(binding.path)) invalid('活动页资源没有实际根投影');
        }
      }
    }
    if (page.variableTypes) {
      const old = new Set<string>(), current = new Set<string>();
      const expectedRaw = variableAnchors(raw, true), expectedCanonical = canonicalProject ? variableAnchors(canonicalProject, false) : new Set<string>();
      for (const variable of page.variableTypes) {
        if (!variable.source && !variable.canonical) invalid('变量类型没有来源或目标');
        if (variable.source) {
          const ref = variable.source, key = JSON.stringify([ref.targetIndex, ref.table, ref.variableId]), tuple = raw.targets?.[ref.targetIndex]?.[ref.table]?.[ref.variableId];
          if (old.has(key) || !expectedRaw.has(key) || !Array.isArray(tuple) || tuple.length < 2) invalid('原变量类型引用冲突/缺失'); old.add(key);
          const declared = typeof tuple[2] === 'string' ? tuple[2] : null, value = tuple[1];
          const kind = Array.isArray(value) ? 'list' : ['number', 'string', 'boolean'].includes(typeof value) ? typeof value : 'other';
          if (ref.declaredType !== declared || ref.valueKind !== kind) invalid('原变量类型声明与来源不符');
        }
        if (variable.canonical) {
          const ref = variable.canonical, key = JSON.stringify([ref.targetIndex, ref.kind, ref.variableId]);
          if (current.has(key) || !expectedCanonical.has(key)) invalid('canonical 变量引用冲突/缺失'); current.add(key);
        }
      }
      if (old.size !== expectedRaw.size || current.size !== expectedCanonical.size) invalid('变量类型表没有覆盖完整页面');
    }
  }
  if (!manifest.pages.find(page => page.id === manifest.activePageId)?.canonical) invalid('活动页不可编辑');
  for (const record of manifest.files) if (record.aliases.some(path => !activeAliases.has(path))) invalid('别名不是当前页实际绑定');
  if (canonicalBytes > 15 * 1024 * 1024) throw new DocumentError('PAYLOAD_TOO_LARGE', 'canonical 项目 JSON 累计超过 15 MiB。');
  if (metadataBytes > documentLimits.metadata) throw new DocumentError('PAYLOAD_TOO_LARGE', '完整工程元数据超过 48 MiB。');
  return { manifest, payloads };
}

function manifestLocation(bytes: ArrayBuffer): { found: boolean; zip64: boolean } {
  const data = new Uint8Array(bytes), view = new DataView(bytes), name = utf8.encode(DOCUMENT_ENTRY);
  // Detection only: ordinary OB/SB3 keeps its existing path. A detected manifest
  // always goes through the strict parser above, including unknown schema.
  for (let end = data.length - 22; end >= Math.max(0, data.length - 65557); end--) {
    if (view.getUint32(end, true) !== 0x06054b50 || end + 22 + view.getUint16(end + 20, true) !== data.length) continue;
    let offset = view.getUint32(end + 16, true), count = view.getUint16(end + 10, true), size = view.getUint32(end + 12, true);
    const zip64 = offset === 0xffffffff || size === 0xffffffff || count === 0xffff;
    if (zip64) {
      if (end < 20 || view.getUint32(end - 20, true) !== 0x07064b50) return { found: false, zip64 };
      const pointer = view.getBigUint64(end - 12, true);
      if (pointer > BigInt(end - 56)) return { found: false, zip64 };
      const header = Number(pointer);
      if (view.getUint32(header, true) !== 0x06064b50 || header + 12 + Number(view.getBigUint64(header + 4, true)) > end - 20) return { found: false, zip64 };
      const values = [view.getBigUint64(header + 32, true), view.getBigUint64(header + 40, true), view.getBigUint64(header + 48, true)];
      if (values.some(value => value > BigInt(data.length))) return { found: false, zip64 };
      [count, size, offset] = values.map(Number) as [number, number, number];
    }
    const directoryEnd = offset + size;
    if (offset < 0 || directoryEnd > end || count > Math.floor(size / 46)) return { found: false, zip64 };
    for (let index = 0; index < count && offset + 46 <= directoryEnd; index++) {
      if (view.getUint32(offset, true) !== 0x02014b50) return { found: false, zip64 };
      const size = view.getUint16(offset + 28, true);
      if (offset + 46 + size > directoryEnd) return { found: false, zip64 };
      if (size === name.length && name.every((byte, i) => data[offset + 46 + i] === byte)) return { found: true, zip64 };
      offset += 46 + size + view.getUint16(offset + 30, true) + view.getUint16(offset + 32, true);
    }
    return { found: false, zip64 };
  }
  return { found: false, zip64: false };
}
export function hasDocumentManifest(bytes: ArrayBuffer): boolean { return manifestLocation(bytes).found; }
export async function parseDocument(bytes: ArrayBuffer): Promise<ParsedDocument | null> {
  const location = manifestLocation(bytes);
  if (location.found && location.zip64) throw new DocumentError('DOCUMENT_VERSION_UNSUPPORTED', '暂不支持 ZIP64 完整工程，当前项目保持不变。');
  return location.found ? validateDocumentArchive(readDocumentZip(bytes)) : null;
}
