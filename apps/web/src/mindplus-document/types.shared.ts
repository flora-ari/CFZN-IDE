// Generated from the root-frozen C1 contract; runtime validation uses mindplus-document-v1.schema.json.
export type Sha256 = string;
export type FileId = `sha256:${string}`; // 冒号只用于 ID，不是路径
export type PageId = 'page0' | 'page1' | 'page2' | 'project';
export type Binding = { path: string; fileId: FileId };
export type FileRole = 'source-project' | 'source-config' | 'canonical-project'
  | 'editor-metadata' | 'media' | 'extension' | 'resource' | 'opaque';

export interface FileRecord {
  id: FileId;             // 必须等于 'sha256:' + sha256
  sha256: Sha256;
  sizeBytes: number;
  storagePath: string;     // 唯一实体 entry
  aliases: string[];       // 必要的当前页兼容 entry，内容必须同 SHA
  roles: FileRole[];       // 非空、无重复；分类不授予执行权限
}
export interface Source {
  family: 'mindplus1' | 'mindplus2';
  format: 'mp' | 'sb3' | 'mpcode';
  container: 'legacy-paged' | 'legacy-single' | 'mpcode-single';
  fileName: string;        // 仅 basename，不存用户绝对路径
  applicationVersion: string | null;
  versionTimestamp: string | null;
  archiveSha256: Sha256;
  archiveSizeBytes: number;
  projectFileId: FileId;   // 原 project.json，始终完整保留
  configFileId: FileId | null;
  originalActivePageId: PageId | null;
  entries: Binding[];     // 原 ZIP 所有非目录 entry，含 project/config
  directories: string[];   // 原目录 entry，以 / 结尾，可为空
}
export interface Mode {
  kind: 'realtime' | 'cpp' | 'python' | 'micropython' | 'unknown';
  sourceMode: string | null;       // 原 appInfo.id / 页模式，不猜值
  sourceLanguage: string | null;   // 原 codeLanguage
  editorKind: 'blocks' | 'code' | 'mixed' | 'unknown';
}
export interface VariableType {
  source: {
    targetIndex: number;          // 原 raw targets 的索引
    variableId: string;
    table: 'variables' | 'strings' | 'mcvariables' | 'lists';
    declaredType: string | null;  // 原明示类型，没有则 null
    valueKind: 'number' | 'string' | 'boolean' | 'list' | 'other';
  } | null;                     // null=canonical里新建的变量
  canonical: {
    targetIndex: number;          // 当前canonical targets的索引
    variableId: string;
    kind: 'scalar' | 'list';
    typeId: string | null;        // 固定引擎类型表中的ID；未知不猜
  } | null;                     // null=未映射/已从canonical删除
}
export interface Canonical {
  kind: 'openblock-v1';
  projectFileId: FileId;
  editorFileId: FileId;            // 沿用 EditorMetadata v1
  bindings: Binding[];             // 该页虚拟 ZIP 的媒体/资源名 -> 文件
  packageIds: string[];            // 当前canonical页的依赖/加载包
}
export interface Migration {
  state: 'raw-only' | 'canonical';
  adapterId: string | null;
  adapterVersion: string | null;
  definitionSetSha256: Sha256 | null;
  steps: string[];                 // 有版本的迁移规则 ID，无重复
  inverse: 'unavailable';          // v1 不宣称把编辑自动反写 Mind+
}
export interface Page {
  id: PageId;
  mode: Mode;
  raw: {
    projectFileId: FileId;         // 必须等于 Source.projectFileId
    jsonPointer: '' | '/page0' | '/page1' | '/page2';
  };
  canonical: Canonical | null;
  variableTypes: VariableType[] | null; // null=未分析，[]才是已分析为空
  packageIds: string[];            // 原raw页声明的依赖，保留来源
  editRevision: number;            // 初始0；成功回写该页快照才+1
  migration: Migration;
}
export interface Package {
  id: string;                     // 本文档稳定、唯一的局部 ID
  kind: 'legacy-thirdex' | 'device' | 'extension';
  origin: 'embedded' | 'reference';
  sourceId: string;                // 保留原大小写/版本化ID
  version: string | null;
  language: string | null;
  files: Binding[];               // 包内相对名，不再存一份 payload
  contentSha256: Sha256 | null;
}
export interface MindplusDocumentV1 {
  schemaVersion: 1;
  engineId: 'mindplus-document';
  activePageId: PageId;
  source: Source;
  pages: Page[];
  files: FileRecord[];
  packages: Package[];
}
