import { strToU8 } from 'fflate';
import definitionSet from '../../../../docs/design/mindplus-c0-definition-set-20261207.json' with { type: 'json' };
import definitionSet11 from '../../vendor/mindplus/import-v1.1-definition-set.json' with {type:'json'};
import definitionSet12 from '../../vendor/mindplus/import-v1.2-definition-set.json' with {type:'json'};
import webDefinitionSet from '../../vendor/mindplus/web-import-v1.0-definition-set.json' with {type:'json'};
import { reviewedWebIdentity, reviewedWebMember } from '../extensions/mindplus-web/implementation-registry.ts';
import { normalizeMindProject } from '../mindplus-project.ts';
import { validateEditorMetadata, type EditorMetadata } from '../editor-archive.ts';
import { analyzeImportProject, type ImportAnalysis } from '../project-import.ts';
import { readDocumentZip, packDocumentZip, packProjectProjection, strictJson, sha256, storagePath } from './archive.ts';
import { parseDocument, validateDocumentArchive, hasDocumentManifest, DocumentError, type ParsedDocument } from './schema.ts';
import { DOCUMENT_ENTRY, documentLimits, type MindplusDocumentV1, type DocumentPage, type DocumentPackage, type FileId, type FileRole, type Binding, type DocumentSummary, type PageId, type VariableType } from './types.ts';

type Json = Record<string, any>;
export interface DocumentNormalization { project: Json; metadata: EditorMetadata; files: ReadonlyMap<string, Uint8Array> }
export type DocumentNormalizer = (raw: Json, mode: 'upload'|'realtime', source: ReadonlyMap<string, Uint8Array>) => Promise<DocumentNormalization>;
const object = (value: any): value is Json => !!value && typeof value === 'object' && !Array.isArray(value);
const encode = (value: unknown) => strToU8(JSON.stringify(value));
const text = (value: unknown): string | null => typeof value === 'string' ? value : null;
const failure = (message: string): never => { throw new DocumentError('INVALID_MINDPLUS_DOCUMENT', message); };
const legacyBoards = new Set(['arduino', 'fireBeetleEsp32E', 'microbit', 'microbitV2', 'esp32']);
const versionedBoards = new Map([
  ['dev-DFRobot-arduinoUno@0.0.3', '0.0.3'], ['dev-DFRobot-Esp32@0.0.3', '0.0.3'],
  ['dev-DFRobot-firebeetleEsp32E@0.0.3', '0.0.3'], ['dev-DFRobot-firebeetleEsp32E@0.0.7', '0.0.7'],
]);
function media(project: Json) {
  const paths = new Set<string>();
  const assets = [...project.assets ?? [], ...(project.targets ?? []).flatMap((target: Json) => [...target.costumes ?? [], ...target.sounds ?? []])];
  for (const asset of assets) {
    const name = asset.md5ext || `${asset.assetId}.${asset.dataFormat}`;
    if (typeof name !== 'string' || !name) failure('素材引用无效。'); paths.add(name);
    if (asset.textLayerMD5) paths.add(asset.textLayerMD5);
  }
  return paths;
}
function modeFor(analysis: ImportAnalysis, id: string, raw: Json, config: Json | null) {
  const entry = analysis.pages.find(page => page.id === id)!;
  const kind = ({ realtime: 'realtime', upload: 'cpp', 'python-block': 'python', 'micropython-block': 'micropython' } as const)[entry.mode as 'realtime'] ?? 'unknown';
  const source = raw.pageInfo;
  const manual = raw.code ?? source?.writeCode;
  const blocks = raw.targets?.some((target: Json) => Object.keys(target.blocks ?? {}).length);
  return { kind, sourceMode: analysis.format === 'mindplus-2' ? text(config?.appInfo?.id) : source?.page === undefined ? null : String(source.page),
    sourceLanguage: text(source?.codeLanguage ?? raw.language), editorKind: typeof manual === 'string' && manual.trim() ? blocks ? 'mixed' : 'code' : Array.isArray(raw.targets) ? 'blocks' : 'unknown' } as DocumentPage['mode'];
}
function valueKind(value: unknown): VariableType['source'] extends infer S ? S extends {valueKind: infer K} ? K : never : never {
  return Array.isArray(value) ? 'list' : ['number', 'string', 'boolean'].includes(typeof value) ? typeof value as 'number'|'string'|'boolean' : 'other';
}

/** One owner in the iframe; immutable source bytes are never handed to the VM. */
export class MindplusDocumentSession {
  private data: MindplusDocumentV1;
  private payloads: Map<FileId, Uint8Array>;
  private dirty = false;
  private tick = 0;
  private targetIds: string[] = [];
  private typeOverrides = new Map<string,{targetId:string;variableId:string;kind:'scalar'|'list';typeId:string|null;revision:number}>();
  capturedTick = 0;
  private constructor(parsed: ParsedDocument) { this.data = parsed.manifest; this.payloads = parsed.payloads; }
  static async parse(bytes: ArrayBuffer) { const parsed = await parseDocument(bytes); return parsed ? new this(parsed) : null; }
  static async create(bytes: ArrayBuffer, fileName: string, selected: string, normalizer?: DocumentNormalizer) {
    const zip = readDocumentZip(bytes), projectBytes = zip.files.get('project.json');
    if (!projectBytes) failure('Mind+ 来源缺少 project.json。');
    const raw = strictJson(projectBytes!, documentLimits.sourceProject, 'source project.json') as Json;
    const analysis = analyzeImportProject(fileName, bytes);
    if (analysis.format === 'original') failure('普通项目不应包装成 Mind+ 来源。');
    const paged = ['page0', 'page1', 'page2'].some(id => Object.hasOwn(raw, id));
    const empty = { schemaVersion: 1, engineId: 'mindplus-document', activePageId: selected, source: {}, pages: [], files: [], packages: [] } as unknown as MindplusDocumentV1;
    const session = new this({ manifest: empty, payloads: new Map() });
    const entries: Binding[] = [];
    for (const [path, value] of zip.files) entries.push({ path, fileId: await session.add(value, path === 'project.json' ? 'source-project' : path === 'config.json' && analysis.format === 'mindplus-2' ? 'source-config' : 'opaque') });
    const configFileId = analysis.format === 'mindplus-2' ? entries.find(entry => entry.path === 'config.json')?.fileId ?? null : null;
    const config = configFileId ? strictJson(session.get(configFileId), documentLimits.sourceConfig, 'source config.json') as Json : null;
    empty.source = { family: analysis.format === 'mindplus-1' ? 'mindplus1' : 'mindplus2', format: analysis.format === 'mindplus-2' ? 'mpcode' : fileName.toLowerCase().endsWith('.sb3') ? 'sb3' : 'mp',
      container: paged ? 'legacy-paged' : analysis.format === 'mindplus-2' ? 'mpcode-single' : 'legacy-single', fileName: fileName.split(/[\\/]/).pop()!, applicationVersion: null,
      versionTimestamp: raw.versionTimestamp === undefined ? null : String(raw.versionTimestamp), archiveSha256: await sha256(new Uint8Array(bytes)), archiveSizeBytes: bytes.byteLength,
      projectFileId: entries.find(entry => entry.path === 'project.json')!.fileId, configFileId,
      originalActivePageId: paged ? analysis.pages.some(page => page.id === `page${raw.pageIndex}`) ? `page${raw.pageIndex}` as PageId : null : 'project', entries, directories: zip.directories };
    for (const entry of analysis.pages) {
      const rawPage = paged ? raw[entry.id] : raw;
      const page: DocumentPage = { id: entry.id as PageId, mode: modeFor(analysis, entry.id, rawPage, config), raw: { projectFileId: empty.source.projectFileId, jsonPointer: paged ? '/' + entry.id as '/page0' : '' },
        canonical: null, variableTypes: null, packageIds: [], editRevision: 0,
        migration: { state: 'raw-only', adapterId: null, adapterVersion: null, definitionSetSha256: null, steps: [], inverse: 'unavailable' } };
      for (const sourceId of rawPage.extensions ?? []) page.packageIds.push(await session.registerPackage(sourceId, undefined, normalizer ? page.mode.kind === 'cpp' ? 'cpp' : 'javascript' : page.mode.sourceLanguage));
      for (const sourceId of rawPage.thirdExtensions ?? []) page.packageIds.push(await session.registerPackage(sourceId, 'legacy-thirdex', page.mode.sourceLanguage));
      page.packageIds = [...new Set(page.packageIds)]; empty.pages.push(page);
    }
    await session.migrate(selected as PageId, normalizer); session.data.activePageId = selected as PageId;
    await session.export(); // Full candidate validation before the App can replace anything.
    return session;
  }
  private get(id: FileId) { const value = this.payloads.get(id); if (!value) return failure('完整工程缺少内容。'); return value; }
  private json(id: FileId, maximum: number) { return strictJson(this.get(id), maximum, '工程 JSON') as Json; }
  private raw(page: DocumentPage) { const root = this.json(this.data.source.projectFileId, documentLimits.sourceProject); return page.id === 'project' ? root : root[page.id]; }
  private async add(bytes: Uint8Array, role: FileRole): Promise<FileId> {
    const hash = await sha256(bytes), id = `sha256:${hash}` as FileId;
    const record = this.data.files.find(record => record.id === id);
    if (record) { if (record.sizeBytes !== bytes.length) failure('相同内容 ID 的尺寸冲突。'); if (!record.roles.includes(role)) record.roles.push(role); }
    else { this.data.files.push({ id, sha256: hash, sizeBytes: bytes.length, storagePath: `cfzn/mindplus/files/${hash.slice(0, 2)}/${hash}`, aliases: [], roles: [role] }); this.payloads.set(id, bytes); }
    return id;
  }
  private async registerPackage(sourceId: string, explicit?: DocumentPackage['kind'], language: string|null = null, canonicalBindings?: readonly Binding[]) {
    if (typeof sourceId !== 'string' || !sourceId) failure('来源依赖标识无效。');
    let members = (canonicalBindings ?? this.data.source.entries).filter(binding => binding.path.startsWith(sourceId + '/')).map(binding => ({ path: binding.path.slice(sourceId.length + 1), fileId: binding.fileId }));
    const config = members.find(binding => binding.path === 'config.json');
    let info: Json | undefined;
    if (config) { try { info = this.json(config.fileId, documentLimits.sourceConfig); } catch { /* Inert unknown package data is retained; it is never executed. */ } }
    const web = reviewedWebIdentity(language === 'cpp' ? 'upload' : 'realtime', sourceId);
    if (web && members.length) {
      const main = members.find(binding=>binding.path==='main.js');
      if (!config || !main || await sha256(this.get(config.fileId))!==web.configSha256 || await sha256(this.get(main.fileId))!==web.mainSha256 || !object(info) || info.isDevice !== (web.hostDeviceId!==null)) failure('网页包成员与受审来源不符：'+sourceId);
      for(const member of members){const expected=reviewedWebMember(web.mode,sourceId,member.path);if(!expected||member.fileId!=='sha256:'+expected.sha256||this.get(member.fileId).length!==expected.sizeBytes)failure('未知网页包成员或成员摘要不符：'+sourceId+'/'+member.path);}
    } else if (explicit !== 'legacy-thirdex' && (!object(info) || !Object.hasOwn(info, 'isBoard'))) { members = []; info = undefined; }
    const kind = web ? web.hostDeviceId ? 'device' : 'extension' : explicit ?? (versionedBoards.has(sourceId) || legacyBoards.has(sourceId) || info?.isBoard === true ? 'device' : 'extension');
    const version = text(info?.version) ?? (web ? sourceId.slice(sourceId.lastIndexOf('@')+1) : versionedBoards.get(sourceId)) ?? null;
    const sorted = [...members].sort((a, b) => {
      const left = new TextEncoder().encode(a.path), right = new TextEncoder().encode(b.path);
      for (let i = 0; i < Math.min(left.length, right.length); i++) if (left[i] !== right[i]) return left[i]! - right[i]!;
      return left.length - right.length;
    }).map(binding => { const bytes = this.get(binding.fileId); return [binding.path, binding.fileId.slice(7), bytes.length]; });
    const contentSha256 = members.length ? await sha256(encode(sorted)) : null;
    const id = 'pkg-' + await sha256(encode([kind, sourceId, version, language, contentSha256]));
    if (!this.data.packages.some(item => item.id === id)) this.data.packages.push({ id, kind, origin: members.length ? 'embedded' : 'reference', sourceId, version, language, files: members, contentSha256 });
    return id;
  }
  private variableTypes(raw: Json, canonical: Json): VariableType[] {
    const result: VariableType[] = [], mapped = new Set<string>();
    for (const [targetIndex, target] of raw.targets.entries()) for (const table of ['variables', 'strings', 'mcvariables', 'lists'] as const) for (const [id, value] of Object.entries(target[table] ?? {}) as [string, any][]) {
      const kind = table === 'lists' ? 'list' : 'scalar', key = `${targetIndex}:${kind}:${id}`;
      const present = !mapped.has(key) && Object.hasOwn(canonical.targets[targetIndex]?.[kind === 'list' ? 'lists' : 'variables'] ?? {}, id);
      result.push({ source: { targetIndex, variableId: id, table, declaredType: text(value[2]), valueKind: valueKind(value[1]) }, canonical: present ? { targetIndex, variableId: id, kind, typeId: null } : null });
      if (present) mapped.add(key);
    }
    return result;
  }
  private async writePage(page: DocumentPage, files: ReadonlyMap<string, Uint8Array>, initial = false) {
    const projectBytes = files.get('project.json'), editorBytes = files.get('cfzn/editor.json');
    if (!projectBytes || !editorBytes) failure('页面快照缺少项目或代码草稿。');
    const project = strictJson(projectBytes!, documentLimits.canonicalProject, 'canonical project.json') as Json;
    validateEditorMetadata(strictJson(editorBytes!, documentLimits.editor, 'editor metadata'));
    const old = page.canonical, previous = old && this.json(old.projectFileId, documentLimits.canonicalProject), oldMedia = previous ? media(previous) : new Set<string>();
    const bindings = new Map((old?.bindings ?? []).filter(binding => !oldMedia.has(binding.path)).map(binding => [binding.path, binding.fileId]));
    for (const [path, bytes] of files) if (path !== 'project.json' && path !== 'cfzn/editor.json') {
      if (path.startsWith('cfzn/mindplus/')) failure('页面资源覆盖完整工程保留路径。');
      bindings.set(path, await this.add(bytes, media(project).has(path) ? 'media' : 'resource'));
    }
    for (const path of media(project)) if (!bindings.has(path)) failure('页面快照素材缺失：' + path);
    const packageIds = [];
    for (const id of [...project.extensions ?? [], ...project.deviceExtensions ?? []]) packageIds.push(await this.registerPackage(id, 'extension', page.mode.kind === 'cpp' ? 'cpp' : 'javascript', [...bindings].map(([path,fileId])=>({path,fileId}))));
    if (project.device?.deviceId) packageIds.push(await this.registerPackage(project.device.deviceId, 'device', 'cpp'));
    // Exact reviewed package members are represented by Package.files, whose
    // FileIds retain safe SHA storage. Do not manufacture @version root aliases.
    for(const id of packageIds){const item=this.data.packages.find(item=>item.id===id)!;
      if(item.origin==='embedded'&&reviewedWebIdentity(page.mode.kind==='cpp'?'upload':'realtime',item.sourceId))for(const member of item.files){
        const path=item.sourceId+'/'+member.path;if(bindings.get(path)!==member.fileId)failure('网页包成员绑定冲突：'+path);bindings.delete(path);
      }
    }
    page.canonical = { kind: 'openblock-v1', projectFileId: await this.add(projectBytes!, 'canonical-project'), editorFileId: await this.add(editorBytes!, 'editor-metadata'),
      bindings: [...bindings].map(([path, fileId]) => ({ path, fileId })), packageIds: [...new Set(packageIds)] };
    if (initial) page.variableTypes = this.variableTypes(this.raw(page), project);
    if (!initial) page.editRevision++;
  }
  private async migrate(id: PageId, normalizer?: DocumentNormalizer) {
    const page = this.data.pages.find(page => page.id === id); if (!page) return failure('工程页面不存在。');
    if (page.canonical) return;
    if (page.mode.kind !== 'realtime' && page.mode.kind !== 'cpp') failure(`此页面的 ${page.mode.kind} 运行环境尚不支持，原页面保持不变。`);
    const source = Object.fromEntries(this.data.source.entries.map(binding => [binding.path, this.get(binding.fileId)]));
    const normalized = normalizer ? await normalizer(this.raw(page), page.mode.kind === 'cpp' ? 'upload' : 'realtime', new Map(Object.entries(source))) : normalizeMindProject(this.raw(page), page.mode.kind === 'cpp' ? 'upload' : 'realtime', this.data.source.family === 'mindplus2', source, true);
    const { project, metadata } = normalized;
    const files = new Map<string, Uint8Array>(normalizer ? (normalized as DocumentNormalization).files : []);
    for (const path of media(project)) {
      if (!source[path]) failure('页面素材没有精确来源绑定：' + path); files.set(path, source[path]!);
    }
    files.set('project.json', encode(project)); files.set('cfzn/editor.json', encode(metadata));
    await this.writePage(page, files, true);
    const identity = normalizer ? webDefinitionSet : definitionSet12;
    page.migration = { state: 'canonical', adapterId: identity.adapterId, adapterVersion: identity.adapterVersion, definitionSetSha256: identity.definitionSetSha256,
      steps: [this.data.source.family === 'mindplus1' ? 'mindplus1.pages.v1' : 'mindplus2.root.v1', normalizer ? 'mindplus.web-packages-reviewed.v1' : 'mindplus.blocks-reviewed.v1', 'mindplus.media.v1'], inverse: 'unavailable' };
  }
  private fork() { const next = new MindplusDocumentSession({ manifest: structuredClone(this.data), payloads: new Map(this.payloads) }); next.dirty = this.dirty; next.tick = this.tick; next.targetIds = [...this.targetIds]; next.typeOverrides = structuredClone(this.typeOverrides); return next; }
  inspect() { return structuredClone(this.data); }
  rawSourceFiles(){return new Map(this.data.source.entries.map(binding=>[binding.path,this.get(binding.fileId).slice()]));}
  summary(): DocumentSummary { return { schemaVersion: 1, activePageId: this.data.activePageId, pages: this.data.pages.map(page => ({ id: page.id, mode: page.mode.kind, editorKind: page.mode.editorKind, state: page.migration.state })) }; }
  get activePageId() { return this.data.activePageId; }
  get reviewedCppSource() {
    const ids=this.data.pages.find(page=>page.id===this.data.activePageId)!.packageIds;
    return this.data.packages.some(item=>ids.includes(item.id)&&['arduino','dev-DFRobot-arduinoUno@0.0.3','fireBeetleEsp32E','dev-DFRobot-firebeetleEsp32E@0.0.3','dev-DFRobot-firebeetleEsp32E@0.0.7'].includes(item.sourceId));
  }
  get pageEditRevision(){return this.data.pages.find(page=>page.id===this.data.activePageId)!.editRevision;}
  get revision() { return this.tick; }
  get pageDirty() { return this.dirty; }
  changed() { this.dirty = true; this.tick++; }
  bindTargets(ids: string[]) { this.targetIds = [...ids]; }
  retainNewerEdits(tick: number, owner?:MindplusDocumentSession) {
    if (tick > this.tick) { this.tick = tick; this.dirty = true; }
    if(owner)for(const[key,value]of owner.typeOverrides)if(value.revision>this.capturedTick)this.typeOverrides.set(key,structuredClone(value));
  }
  compilationView(project:Json,targetIds:string[]) {
    const page=this.data.pages.find(page=>page.id===this.data.activePageId)!;
    const variableTypes=structuredClone(page.variableTypes??[]);
    for(const item of variableTypes)if(item.canonical){
      const old=item.canonical,id=this.targetIds[old.targetIndex],index=id===undefined?old.targetIndex:targetIds.indexOf(id);
      item.canonical=index<0||!Object.hasOwn(project.targets[index]?.[old.kind==='list'?'lists':'variables']??{},old.variableId)?null:{...old,targetIndex:index};
    }
    const result=variableTypes.filter(item=>item.source||item.canonical),known=new Set(result.flatMap(item=>item.canonical?[JSON.stringify([item.canonical.targetIndex,item.canonical.kind,item.canonical.variableId])]:[]));
    for(const[targetIndex,target]of project.targets.entries())for(const[table,kind]of[['variables','scalar'],['lists','list']]as const)for(const id of Object.keys(target[table]??{}))if(!known.has(JSON.stringify([targetIndex,kind,id])))result.push({source:null,canonical:{targetIndex,variableId:id,kind,typeId:null}});
    for(const override of this.typeOverrides.values()){
      const index=targetIds.indexOf(override.targetId),item=result.find(item=>item.canonical?.targetIndex===index&&item.canonical?.kind===override.kind&&item.canonical?.variableId===override.variableId);
      if(item?.canonical)item.canonical.typeId=override.typeId;
    }
    return {variableTypes:result,page:structuredClone(page),sourcePackages:structuredClone(this.data.packages)};
  }
  setVariableType(targetId:string,variableId:string,kind:'scalar'|'list',typeId:string|null){
    if(typeId!==null&&!['number','string','boolean','list-string'].includes(typeId)||typeId!==null&&(kind==='list')!==(typeId==='list-string'))failure('变量类型不受支持。');
    this.changed();this.typeOverrides.set(JSON.stringify([targetId,kind,variableId]),{targetId,variableId,kind,typeId,revision:this.tick});
  }
  async projection(): Promise<ArrayBuffer> {
    const page = this.data.pages.find(page => page.id === this.data.activePageId)!;
    if (!page.canonical || !['realtime', 'cpp'].includes(page.mode.kind) || ![definitionSet,definitionSet11,definitionSet12,webDefinitionSet].some(identity=>page.migration.adapterId===identity.adapterId&&page.migration.adapterVersion===identity.adapterVersion&&page.migration.definitionSetSha256===identity.definitionSetSha256)) throw new DocumentError('DOCUMENT_VERSION_UNSUPPORTED', '此工程页的转换定义或运行模式尚不支持，当前页面保持不变。');
    const files = new Map(page.canonical.bindings.map(binding => [binding.path, this.get(binding.fileId)]));
    for(const id of page.canonical.packageIds){const item=this.data.packages.find(item=>item.id===id)!;
      const identity=reviewedWebIdentity(page.mode.kind==='cpp'?'upload':'realtime',item.sourceId);
      if(!identity||item.origin!=='embedded')continue;
      if(!item.files.some(file=>file.path==='config.json'&&file.fileId==='sha256:'+identity.configSha256)||!item.files.some(file=>file.path==='main.js'&&file.fileId==='sha256:'+identity.mainSha256))failure('网页包缺少精确来源成员：'+item.sourceId);
      for(const member of item.files){const expected=reviewedWebMember(identity.mode,item.sourceId,member.path),bytes=this.get(member.fileId),path=item.sourceId+'/'+member.path;
        if(!expected||member.fileId!=='sha256:'+expected.sha256||bytes.length!==expected.sizeBytes||files.has(path))failure('网页包投影成员不符或冲突：'+path);
        files.set(path,bytes);
      }
    }
    files.set('project.json', this.get(page.canonical.projectFileId)); files.set('cfzn/editor.json', this.get(page.canonical.editorFileId));
    return packProjectProjection(files);
  }
  async capture(savePage: () => Promise<Blob>, metadata: EditorMetadata, targetIds: string[]): Promise<MindplusDocumentSession> {
    const next = this.fork(); next.capturedTick = this.tick;
    if (!this.dirty) return next;
    const captured = validateEditorMetadata(metadata), bytes = await (await savePage()).arrayBuffer(), files = readDocumentZip(bytes).files;
    files.set('cfzn/editor.json', encode(captured));
    const page = next.data.pages.find(page => page.id === next.data.activePageId)!;
    const project = strictJson(files.get('project.json')!, documentLimits.canonicalProject, 'page snapshot') as Json;
    if (!['realtime', 'upload'].includes(project.programMode)) failure('页面快照的编程模式无效。');
    page.mode.kind = project.programMode === 'upload' ? 'cpp' : 'realtime';
    page.mode.editorKind = captured.codeMode === 'manual' ? project.targets.some((target: Json) => Object.keys(target.blocks ?? {}).length) ? 'mixed' : 'code' : 'blocks';
    page.variableTypes=next.compilationView(project,targetIds).variableTypes;next.typeOverrides.clear();
    await next.writePage(page, files);
    next.dirty = false; next.targetIds = [...targetIds]; return next;
  }
  async preparePage(id: PageId) { const next = this.fork(); await next.migrate(id); next.data.activePageId = id; next.dirty = false; next.targetIds = []; await next.projection(); await next.export(); return next; }
  async replaceProjection(bytes: ArrayBuffer) {
    const next = this.fork(), page = next.data.pages.find(page => page.id === next.data.activePageId)!;
    await next.writePage(page, readDocumentZip(bytes).files); next.dirty = false; await next.export(); return next;
  }
  async export(): Promise<ArrayBuffer> {
    const active = this.data.pages.find(page => page.id === this.data.activePageId)?.canonical;
    if (!active) return failure('没有可编辑的活动页。');
    const aliases = new Map<FileId, string[]>();
    for (const binding of [{ path: 'project.json', fileId: active.projectFileId }, { path: 'cfzn/editor.json', fileId: active.editorFileId }, ...active.bindings]) {
      // Logical package paths retain original @version/Unicode. Such names
      // are bindings, not aliases in the restricted physical ZIP namespace.
      try { storagePath(binding.path); } catch { continue; }
      const paths = aliases.get(binding.fileId) ?? []; if (!paths.includes(binding.path)) paths.push(binding.path); aliases.set(binding.fileId, paths);
    }
    const packageIds = new Set(this.data.pages.flatMap(page => [...page.packageIds, ...page.canonical?.packageIds ?? []]));
    this.data.packages = this.data.packages.filter(item => packageIds.has(item.id));
    const referenced = new Set<FileId>([...this.data.source.entries.map(binding => binding.fileId), ...this.data.packages.flatMap(item => item.files.map(binding => binding.fileId)),
      ...this.data.pages.flatMap(page => page.canonical ? [page.canonical.projectFileId, page.canonical.editorFileId, ...page.canonical.bindings.map(binding => binding.fileId)] : [])]);
    this.data.files = this.data.files.filter(record => referenced.has(record.id));
    for (const id of this.payloads.keys()) if (!referenced.has(id)) this.payloads.delete(id);
    const output = new Map<string, Uint8Array>();
    for (const record of this.data.files) {
      const paths = aliases.get(record.id) ?? [], hash = record.sha256;
      record.storagePath = paths[0] ?? `cfzn/mindplus/files/${hash.slice(0, 2)}/${hash}`; record.aliases = paths.slice(1);
      for (const path of [record.storagePath, ...record.aliases]) { if (output.has(path)) failure('活动页文件别名冲突。'); output.set(path, this.get(record.id)); }
    }
    output.set(DOCUMENT_ENTRY, encode(this.data));
    await validateDocumentArchive({ files: output, directories: [] });
    return packDocumentZip(output);
  }
}

export async function normalizeCompleteImport(analysis: ImportAnalysis, pageId: string, bytes: ArrayBuffer, name: string): Promise<ArrayBuffer> {
  if (analysis.format === 'original') { await parseDocument(bytes); return bytes; }
  return (await MindplusDocumentSession.create(bytes, name, pageId)).export();
}
export function analyzeCompleteImport(name: string, bytes: ArrayBuffer): ImportAnalysis {
  if (!hasDocumentManifest(bytes)) return analyzeImportProject(name, bytes);
  if (!/\.(ob|sb3|mp|mpcode)$/i.test(name)) throw new Error('请选择 .ob、.sb3、.mp 或 .mpcode 项目文件。');
  return { format: 'original', pages: [{ id: 'project', label: '完整工程', mode: 'document' }], defaultPageId: 'project', normalize: () => bytes };
}
