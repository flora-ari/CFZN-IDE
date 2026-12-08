# Mind+ 完整文档与 Link 工作包契约提案

2026-12-07，后端设计交接。A 为下一批可冻结的完整文档 v1；B 为后续 Link 执行契约草案。二者均未成为公共契约，尚未改 API、Link 或前端产品。本稿补充既有全量引擎报告，不替代其范围/证据，不把 C0 舞台兼容当成全部引擎完成。

## A1. 容器与身份

完整文档仍使用 `.ob` ZIP、`format:'openblock'`、现 MIME 和项目 CRUD/If-Match。新增独立入口 **`cfzn/mindplus/document.json`**，不向 `cfzn/editor.json` 增字段。根 `project.json` 和 `cfzn/editor.json` 是当前可编辑页的 canonical 投影；完整文档的所有者是文档归档层，不能再由单次 vm.saveProjectSb3() 的结果代替整份文档。

原始 Mind+ ZIP 不重复嵌套。原始 project.json 保存一次，各 raw 页用 JSON pointer 指向它；源 ZIP 其他文件通过文件表保留实际字节。原始 ZIP 压缩方法、时间戳与条目头不保留，记录其 SHA 仅作来源；不承诺再压缩后与原 ZIP 字节相同。

没有该 manifest 的普通 OB/标准 SB3 沿原路径，不自动包装、不伪造 Mind+ 来源。上轮已转换且已丢弃非选页的 OB 也不能靠升级软件恢复原页面；仍作为普通 OB，除非用户重新导入原 Mind+ 文件。已有 manifest 的 OB 重开/再导入时直接校验和恢复，禁止把整份 OB 再包成一层新 raw 来源。

## A2. 精确 schema v1

以下为规范类型；所有对象拒绝未列字段，所有整数为非负安全整数，所有 SHA 为64位小写十六进制。null 与缺字段不同，以下未标 `?` 的字段必须存在。文件内容都是 ZIP entry 解压后的原始字节。

```ts
type Sha256 = string;
type FileId = `sha256:${string}`; // 冒号只用于 ID，不是路径
type PageId = 'page0' | 'page1' | 'page2' | 'project';
type Binding = { path: string; fileId: FileId };
type FileRole = 'source-project' | 'source-config' | 'canonical-project'
  | 'editor-metadata' | 'media' | 'extension' | 'resource' | 'opaque';

interface FileRecord {
  id: FileId;             // 必须等于 'sha256:' + sha256
  sha256: Sha256;
  sizeBytes: number;
  storagePath: string;     // 唯一实体 entry
  aliases: string[];       // 必要的当前页兼容 entry，内容必须同 SHA
  roles: FileRole[];       // 非空、无重复；分类不授予执行权限
}
interface Source {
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
interface Mode {
  kind: 'realtime' | 'cpp' | 'python' | 'micropython' | 'unknown';
  sourceMode: string | null;       // 原 appInfo.id / 页模式，不猜值
  sourceLanguage: string | null;   // 原 codeLanguage
  editorKind: 'blocks' | 'code' | 'mixed' | 'unknown';
}
interface VariableType {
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
interface Canonical {
  kind: 'openblock-v1';
  projectFileId: FileId;
  editorFileId: FileId;            // 沿用 EditorMetadata v1
  bindings: Binding[];             // 该页虚拟 ZIP 的媒体/资源名 -> 文件
  packageIds: string[];            // 当前canonical页的依赖/加载包
}
interface Migration {
  state: 'raw-only' | 'canonical';
  adapterId: string | null;
  adapterVersion: string | null;
  definitionSetSha256: Sha256 | null;
  steps: string[];                 // 有版本的迁移规则 ID，无重复
  inverse: 'unavailable';          // v1 不宣称把编辑自动反写 Mind+
}
interface Page {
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
interface Package {
  id: string;                     // 本文档稳定、唯一的局部 ID
  kind: 'legacy-thirdex' | 'device' | 'extension';
  origin: 'embedded' | 'reference';
  sourceId: string;                // 保留原大小写/版本化ID
  version: string | null;
  language: string | null;
  files: Binding[];               // 包内相对名，不再存一份 payload
  contentSha256: Sha256 | null;
}
interface MindplusDocumentV1 {
  schemaVersion: 1;
  engineId: 'mindplus-document';
  activePageId: PageId;
  source: Source;
  pages: Page[];
  files: FileRecord[];
  packages: Package[];
}
```

### 必须同时满足的关系

1. legacy-paged 必须登记原 project.json 中实际存在的 page0/1/2，按0/1/2顺序；不得漏页。每页 raw pointer 指向对应原对象。legacy-single/mpcode-single 恰有一页 project、pointer为空字符串。原 JSON 的其他未知键仍在 source 原字节中，不升级为可执行新页面。当前已知格式最多三页，未来其他容器须升 schema/能力，不伪造 page0。
2. activePageId 必须指向一个 canonical 非 null、migration.state=canonical、当前客户端确实支持的页。v1 canonical 只冻结 OpenBlock 形态；其mode.kind只能为realtime/cpp，分别对应根project.programMode的realtime/upload。Python/MicroPython/未知页可 raw-only 保全，不能以空舞台冒充其已打开。原活跃页不支持时必须让用户明确选可编辑页；无可编辑页则不替换当前文档，不宣称导入成功。后续原生代码工作区可增加新的 canonical 版本，不能靠任意字段绕过 v1。
3. raw-only 页 canonical=null，adapter 三项均为 null，steps=[]、editRevision=0；不注册该页模块、不求值、不准备依赖、不调用 VM。canonical页adapter三项均非null、variableTypes必须非null；raw-only页variableTypes可为null。已 canonical 页也不因打开文档就自动执行或编译。迁移标记是来源记录，不是可信或可执行凭证，实际支持由固定代码/资源清单决定。
4. source.projectFileId/configFileId 必须与 source.entries 对应原路径相同；mindplus1只能是mp/sb3及legacy容器，mindplus2只能是mpcode/mpcode-single。mpcode-single 必须有configFileId，核其appInfo对象与原模式；其它容器该字段为null，原件如有普通config.json仍在entries保留。source 原 JSON/config/所有源 entry payload 在本次文档生命期不可变，原页/版本/变量类型原始信息因此始终可恢复。source.entries 是原件全集，不含后续派生文件。
5. fileId按内容寻址，相同 SHA/大小只登记一次；同 ID 发现不同字节即失败。所有 reference 必须存在。manifest 自身不进 files，避免自引用。除 manifest 和 directory entries 外，OB 内所有实体 entry 必须由一个 FileRecord 的 storagePath/aliases 登记，不接受未登记尾随内容。
6. source/包/页可以共享 fileId。原资源建议置于 `cfzn/mindplus/files/<前2位SHA>/<完整SHA>`；源 project/config 可置于 `cfzn/mindplus/source/`。当前页为原 VM/既有 validator 保留必要的根媒体路径。可把 file 的实体位置直接放在当前页逻辑路径；如需多个别名才用 aliases。aliases仅可用于当前页实际绑定，不为源文件另建一套全量镜像。
7. 当前页的 projectFileId 必须实际覆盖根 project.json，editorFileId 覆盖 cfzn/editor.json，字节及SHA一致；它们可为 storagePath 或 alias。非活跃canonical项目/草稿放在 `cfzn/mindplus/pages/<id>/` 或其他已登记的内部实体位置。切页前按 bindings 临时构造该页的虚拟 ZIP，不能假定非活跃页 logicalPath 在整个外层 ZIP 同名可见。
8. canonical.bindings 禁止包含 project.json、cfzn/editor.json、cfzn/mindplus/ 内部路径。当前页所有造型、声音、text layer 和已知项目资源均须精确绑定；不能用模糊后缀匹配找素材。切换页改变同名文件内容时，先保留旧 fileId 的 payload并更换实体位置/别名，不能覆盖其他页仍引用的字节。
9. VariableType 的非null source以 `(targetIndex,table,variableId)` 唯一，非null canonical以 `(targetIndex,variableId,kind)` 唯一，两端不可同时null。保留声明类型；没有明示类型不靠名字猜，mcvariables不一概当数字。未映射且被激活代码使用时必须停在迁移前，不能删除或偷偷合并。canonical新增变量用source=null；删除/重排/改类型时更新canonical端，raw端不改。原表和值仍在raw JSON，不依赖摘要恢复源数据。Page.packageIds保留原声明，Canonical.packageIds记录当前依赖，执行时不能把二者无条件合并并安装未使用的原包。
10. Package 的 embedded.files 必须非空；reference.files=[]且contentSha256=null。embedded的摘要为：按包内path的UTF-8字节排序，取 `[[path,fileSha256,sizeBytes],...]`，以紧凑JSON/UTF-8编码后SHA-256。这里只对已登记的包成员计算身份，不执行代码。包内目录结构通过Binding路径保留；同文件可同时被Source.entries和Package.files引用。未知引用包的版本可null，不擅自解析成最新版本。packageIds必须存在，不同包同sourceId不得静默覆盖。

## A3. 路径和大小

建议冻结以下 v1 上限；均在导入、重开、切页候选、导出和云保存前校验，不等到已经清空原稿后才报错。

| 项目 | 上限/规则 |
| --- | --- |
| 整个OB压缩文件 | 128 MiB，沿既有用户项目限制 |
| 外层ZIP全部entry实际展开字节 | 256 MiB；实体alias也计入，不能按fileId去重绕过 |
| 原始source project.json | 5 MiB；三页总共一份，不是每页额外放宽 |
| source config.json | mpcode配置最多1 MiB；UTF-8 JSON对象，appInfo结构核定 |
| 每份canonical project.json | 5 MiB；所有页合计最多15 MiB |
| document.json | 5 MiB、严格UTF-8对象、禁止重复JSON键、schema v1闭合字段 |
| 每页EditorMetadata | 沿现有规则：manualSource UTF-8最多1 MiB；序列化JSON最多 `6 MiB+4096 B` |
| 元数据累计 | manifest+唯一源JSON/config+canonical JSON+editor元数据payload合计最多48 MiB；所有实际entry仍受256 MiB限制 |
| FileRecord / 实体entry | 最多10000个内容记录、20000个实际非目录entry；所有引用表仍受manifest上限 |
| 包和迁移 | 最多1024个Package；每页steps最多256项；所有ID/step/version为非空字符串且UTF-8≤256 B（允许null处除外） |
| 归档storagePath/alias | UTF-8≤240 B；使用生成的ASCII相对路径；禁止绝对路径、反斜杠、冒号、空段、`.`/`..`、控制字符；每个实体路径全局唯一 |
| logical/source路径 | UTF-8≤1024 B、安全POSIX相对路径；原大小写保留，不做有损重命名；同一Binding表的NFC规范化路径不得重复 |

fileName仅允许basename且UTF-8≤255 B；variableId≤1024 B、targetIndex必须对应所在raw/canonical targets，所有字符串禁止NUL。Source/raw JSON按原字节保留；这些结构性限制不是将未知变量或扩展内容自动改写为默认值的授权。

目录entry与文件同名冲突、ZIP重复entry、软/硬链接/重解析语义、CRC/尺寸不符、文件ID/摘要不符均失败。源逻辑路径只是数据；真正写入Windows/Linux工作区时另做该平台的重名/保留名/路径长度核验，不能把Linux合法的大小写区别在保全阶段静默合并。

未知页内 opaque ZIP（如未加载的库包）只按原payload保存，不为检查而执行或无限递归解包。任何后续迁移/运行若要解释嵌套ZIP，必须在同一有界解析预算内检查，建议最大嵌套2层、所解析展开累计256 MiB，并在激活前完成；未解释的容器不标记为“内部已验证”。

原始来源资产与编辑后的新资产都计入配额；超限应保全当前内存文档并报实际限制，不自动删 raw 页、旧源资源或拆出一份未说明的单页文件。v1不提供隐式“重置来源基线”来绕过这个约束。

## A4. 状态转换、保存和切页

文档层持有不可变文件表、页快照、活动页和修改计数。桥接会话的documentId/editVersion继续用于并发保护，不写入归档；云项目ID、revision/ETag、账号、clientToken、端口句柄/deviceRef、PID和SDK ready状态也不进入manifest。板型/源码中的设备声明属于页数据，实际串口归属仍是会话状态。

### 导入与激活

1. 完整读取/校验原归档，构造Source.entries和FileRecord；保存一次原project/config字节。只静态识别所有页，不执行任何未知页或包。
2. 用户明确选择可支持的页，适配器在内存生成canonical候选、变量类型/迁移记录与必要bindings；未知页保持raw-only。成功转换前不更改当前文档或清云关联。
3. 按既有忙守卫、确认替换、模块准备与加载事务提交该页；成功后才发布新的完整文档，成为本地dirty作品。失败/取消仍是原文档；不得把新manifest和旧VM拼成混合状态。

### 页内编辑与快照

- 当前页VM/草稿的实际内容变化置pageDirty；页面渲染、导入还原阶段事件和硬件健康状态不冒充编辑。
- **pageDirty=false时不得为保存而重新序列化该页**，直接复用已登记canonical项目/元数据字节，避免未编辑页被音频规范化/agent变化重写。
- pageDirty=true时捕获当前编辑版本，生成该页新canonical ZIP，验证并更新file IDs/bindings；成功回写快照后该页editRevision+1。之后发生的新编辑仍dirty，不能被较早快照确认清除。
- raw/source不改；未编辑页canonical payload和所有仍被引用的资源payload逐字节保留。仅可回收既不在Source.entries，也不被任何页/包引用的旧派生payload。

### 切页事务

1. 在准备新页前捕获整个文档状态、当前页VM/草稿和会话版本；先完成当前页必要快照。目标raw-only则先静态迁移，未知/不支持直接拒绝激活，保留当前活动页。
2. 在独立候选文件表中构造目标虚拟ZIP，做资源/模块/模式校验。页面恢复不套“用户点击切换上传模式必须已选串口”的交互守卫；不自动连接或恢复物理会话，不新增Arduino启动头。
3. 目标VM加载成功后才原子提交activePageId、根投影/草稿、页快照和当前模块状态。根投影不是额外一份权威文档。activePageId是持久字段，成功切页使文档dirty/editVersion递增一次。
4. 失败回滚包括完整文件表/页状态、VM、手稿、activePageId和原云关联。原有新建专用硬件保留域不自动扩大到切页；实际串口操作仍执行既有所有权/互斥政策。回滚也失败才进入现有恢复锁并提供**整份文档**备份。

### 导出和备份

普通“保存/导出OB”输出完整manifest+全部仍引用payload，不能只输出活动VM。自动恢复快照、失败备份、浏览器暂存也保存整份文档；VM单页备份仅用于事务内恢复，不能作为用户的完整项目备份。

v1保证可恢复来源文件和可编辑canonical快照，**不保证把canonical编辑逆变换为Mind+**。可提供“导出原始来源文件”时，必须说明不包含后续canonical编辑，按Source.entries重建源格式；ZIP字节不必与原包相同。将来只有明确可逆规则和逐页检查通过后才能提供“带编辑导出Mind+”。若另有“仅导出当前页OB”，必须独立命名/用户明确选择，不能替代完整保存或覆盖原完整云文档。

## A5. 云 API 与旧客户端

项目DTO、format、MIME、POST/PUT/GET、用户配额/所有权、If-Match不变。服务器仍原样存取上传的整包；调用方必须提交捕获版本的完整文档。保存成功只确认同一会话documentId的已捕获editVersion，后续页内编辑仍dirty。

manifest存在时增加内部v1校验分支，核结构、所有文件/摘要、根投影及raw/source关系；没有manifest的普通OB沿原校验。无执行/依赖安装行为。服务器校验来源与文件完整性，不把adapterVersion或definitionSetSha256当成“所有积木语义已受支持”的证明。前端实际激活仍验证自身能力。

**必须防旧客户端降级覆盖**：在同一项目revision/内容提交锁内，若当前云文档已有合法sidecar，incoming缺少sidecar、漏原页、或替换其不可变Source/源payload，则拒绝提交，建议HTTP409 `DOCUMENT_DOWNGRADE_BLOCKED`。所有鉴权与If-Match校验仍先按原规则处理；不能在锁外检查后写入造成竞态。匿名和账号项目都覆盖，不能仅改一套store。

需要重新导入另一原件或保存单页副本时，用新文档/另存新项目；v1不增加可由旧客户端误触的“强制降级”参数。旧客户端可以继续读写普通OB；它可能只理解新文档的当前根投影，因此不能认证其本地导出是完整文档，云写入由上述保护拒绝。新客户端发现未知schema/canonical kind时也不得降成普通OB继续保存。

这不需要新增项目路由/DTO，但新增了校验和错误行为，须主控明确冻结并与C1前端同时交付。只上前端sidecar、仍允许任意客户端把它抹掉，不满足完整文档保全要求。部署尚未具备此保护时不能宣称云端多页安全往返已验收。

## A6. C1 验收闭包

1. 真实三页MP只编辑一页，保存重开：原source project/config与其他源资源SHA不变；未编辑canonical页payload不变；活动页编辑仍在、activePageId正确。
2. 未支持Python/未知包只保全不执行；尝试激活失败保持当前稿/手稿/模块/云关联；没有替代空舞台或删块成功。
3. 两页引用同名但不同字节素材、两页共享同字节素材，切页往返均按fileId得到正确payload；不覆盖另一页，也不层层嵌套原ZIP。
4. pageDirty=false不调用有损重新序列化；编辑中保存、保存响应迟到后继续编辑、切页时编辑版本变更均不清掉较新dirty。
5. malformed/未知schema、重复/冲突路径、缺文件、摘要错误、每页/累计/压缩/展开超限和nested解析超限均在替换或执行前失败。
6. 完整备份及游客本地导出恢复；匿名/账号API逐字节往返、revision/并发不退化；旧客户端去sidecar/换Source提交409，普通OB提交行为不变。
7. 导出原来源明确不含canonical编辑；本批不宣称双向无损转换或全部Python/C++运行完成。

## B. 后续 CCraft Link 执行草案

本节不是C1文档落地的前置产品实现，也不是已发布接口。宿主固定为现有CCraft Link的loopback服务，继续使用现有Origin/Host约束、instanceId和统一硬件所有权，不另开公共服务器执行入口或第二个串口拥有者。

### B1. 命名空间与旧接口

建议新增 `/api/v1/hardware/engine/v1`，旧capabilities/builds/uploads/jobs/serial路由与payload保持。新客户端只在现capabilities出现可选 `engineApi:{version:1,basePath:'/api/v1/hardware/engine/v1'}` 后调用；缺字段或version不识别时说明该执行能力需升级，仍可编辑、保存和使用已支持旧功能，不能把工作包降为单code偷偷执行。

| 方法/相对路径 | 请求 | 结果 |
| --- | --- | --- |
| GET `/capabilities` | 无 | instanceId、schemaVersion=1、runtimes及明确operations、输入限制/平台约束、受控board/依赖/firmware目录身份 |
| POST `/clients` | 空JSON | Origin+实例绑定的clientToken；仅页面内存保存 |
| POST `/jobs` | `application/zip`，根work.json和content文件；`X-CCraft-Engine-Token` | 202 `{job}`；requestId幂等，不因丢响应重复运行 |
| GET `/jobs/:id?afterLog=0` | token | `{job,log:{items,nextLog,truncated}}`，非负游标，单调序号；可查询真实终态 |
| POST `/jobs/:id/input` | `{sequence,dataBase64}` | 仅声明interactive的运行时；序号去重、同序号不同字节拒绝，最多64 KiB/次 |
| POST `/jobs/:id/cancel` | 空JSON | 幂等；实际进程/设备操作停止前保持cancelling和占用 |

新token只用于新命名空间，不能误用成现串口token；服务端可复用内部客户端/Origin校验机制。新客户端CORS头在新入口精确允许，旧接口不因此增加任意跨域权限。现app全局POST/JSON守卫会拒绝application/zip，实施时只能对新jobs入口注册有界流式ZIP解析例外，不能取消旧接口的JSON约束或把其7 MiB parser放宽成通用文件入口。新runtime的长任务租约/日志容量/终态保留应由能力响应给定且客户端严格遵循；在尚未冻结这些数值前，不声称该runtime已可运行。

### B2. work.json v1

```ts
type Dependency =
  { id:string; version:string; sha256:Sha256; source:'catalog';
    kind:'core' | 'library' | 'runtime-module' | 'firmware' }
  | { id:string; version:string | null; sha256:Sha256; source:'bundle';
      kind:'library' | 'runtime-module'; rootPath:string };
type WorkFile = { path: string; entry: string; sizeBytes: number; sha256: Sha256 };
interface WorkBase {
  schemaVersion: 1;
  requestId: string;               // UUID，绑定clientToken和整个工作包摘要
  documentSnapshotSha256: Sha256; // 对应本次捕获的完整文档，不是云ETag
  pageId: PageId;
  engine: { id: string; version: string; definitionSetSha256: Sha256 };
  runtimeId: string;               // 必须来自本实例capabilities
  dependencies: Dependency[];     // 受控目录或本包文件；无URL/本机路径
  files: WorkFile[];
}
type Work = WorkBase & (
  { operation:'cpp-build'; deviceId:string; profileId:string; entryFile:string }
  | { operation:'python-run'; entryFile:string; interactive:boolean }
  | { operation:'micropython-deploy'; entryFile:string; deviceRef:string;
      runAfterDeploy:boolean }
  | { operation:'firmware-install'; firmwareId:string; deviceRef:string }
);
```

工作包只描述当前页和它的执行依赖，不发送整份文档中的未知未激活页，也不信任document manifest直接授予的执行能力。WorkFile.path为目标工作区逻辑相对路径，entry为本ZIP内 `content/<sha256>`，同内容可共享entry；文件表、entry大小和摘要全部校验。work.json不列自身，firmware-install的files必须空，镜像只能来自受控firmwareId+依赖SHA；禁止浏览器提供任意镜像/可执行路径、CLI flags、shell命令或pip源。

catalog依赖须与本机冻结目录一致；bundle依赖仅引用WorkFile表内rootPath子树，按A的成员元组算法核目录内容SHA。它可承载项目自带C++库或Python源码模块，但不携带core、固件或安装钩子；C++库目录只由宿主内部转为受控--library参数，不能从manifest取任意flag。运行时不支持该bundle依赖类型则在创建执行作业前明确拒绝，而非忽略库。原包未使用的native库不进入工作包依赖。

每种runtime在capabilities明确最大压缩/展开、文件数、单文件/文本总量、路径规则、运行时限和支持的文件类型；未声明即不接受。工作包绝不自动继承用户项目128 MiB就视为可执行输入；旧code接口仍保持1 MiB限制。新入口可选择128/256 MiB作为包的绝对外层天花板，具体runtime只可收紧；冻结具体runtime时给定数值并写测试。

幂等键为 `(Origin,instanceId,clientToken,requestId)`，载荷摘要覆盖整个ZIP；同键同字节返回当前同一job，同键不同字节409 `ENGINE_REQUEST_CONFLICT`。客户端须保留捕获的同一ZIP字节，丢响应以同键/同包核对，不能重打包出不同时间戳或生成新requestId重跑未知提交。job记录operation、runtime/profile和依赖身份、输入摘要、state、stage、实际错误；终态或副作用未确认时保持占用，不能把HTTP超时当成已停止。

cpp-build成功后返回可供现 `POST /uploads {buildId,portId}` 消费的真实buildId，必须由同一执行器保存完整产物/profile/输入身份；不是随意伪造旧job。新客户端以完整输入摘要判断过期，旧sourceHash语义不暗改。Python或MicroPython不冒充buildId；stdin、部署和停止经各自runtime适配。所有权与现CLI/串口共用，新的deviceRef必须新鲜枚举验证；旧uploads继续使用原明确portId，不强制改请求字段。

服务只在本产品作业目录准备文件/依赖和启动其拥有的进程，真正退出/取消后释放锁。未知/损坏/不匹配的runtime、依赖、固件或设备在执行前明确失败；导入、打开、切页和保存不调用这些执行端点。此草案只定义工作包边界，具体Python环境、各板REPL/固件协议仍在全量计划中逐项实现和验证。

## 本稿交接

建议先冻结A的manifest/限额/事务/云防降级规则，作为C1实施合同；B待runtime生命周期、幂等保留窗口与每种输入限制具体化后再冻结。以下C补充引擎复用方法，不扩大A已承诺的可执行范围。没有重写上轮语义报告，没有执行原引擎或操作产品/硬件。

## C. 原纯引擎复用可行性

可行，且应优先于为307个namespace逐块手写上千alias。原包桌面宿主不能直接移入网页，不等于所有纯生成器/类型逻辑都必须重写。目标是独立、可审阅、固定版本的compat组件，通过外部接口接入当前编辑器和CCraft Link，**不改OpenBlock VM源码、打包工厂或原受保护模块**。

### 可直接抽取复用的类别

| 原逻辑 | 复用方式 | 必须保持 |
| --- | --- | --- |
| 运算/控制/数据/过程生成器，例如renderer模块3037/3036/3038/3039 | 抽取实际源码及递归纯依赖，静态导出到独立ESM/worker组件；以兼容GeneratorContext绑定原函数 | 参数解析、parType/codeType、优先级、mutation、变量类型、作用域、setup/include去重和顺序；不能只搬最终拼接一行 |
| 类型和标量/列表/primitive迁移 | 保留纯函数和原枚举、映射数据，通过受控输入对象调用 | 字符串转义、空text转0等原规则、变量ID与类型；区分各模式/版本 |
| 页结构、资源描述、JSON读写中不触及宿主的部分 | 抽成ArchiveCodec/页模型，对接A的文件表与内存BlobStore | 三页组合、pageInfo/pyList、assets、扩展文件引用；不把原VM对象当文档唯一权威 |
| getInfo/静态菜单/字段和来源目录 | 从固定片段生成注册表和类型描述，保留命名空间/分包/模式/语言/依赖图 | 不同版本参数差异、菜单shadow、返回类型和板约束；不按名字相似推测 |
| 媒体/ZIP的纯处理及已固定的辅助库 | 使用带出处的同版本库或经验证的适配，不执行原应用bootstrap | Entry payload、资源路径映射、失败条件及大小预算 |

GeneratorContext至少覆盖原引擎实际调用的addCode、优先级常量、addInclude/addObject/addSetup及排序/覆盖行为、变量与过程表、字段/输入解析、转义和board/语言查询；接口不能把原函数调用悄悄变成no-op。构建依赖闭包时仍按全量清单逐项标注pure/adapted/native/unknown及实际模式，保留unknown，不以“函数已抽取”标记运行通过。

例如3037的operator_gt_equals和getOpParameters可以复用原实现，输入由原参数解析规则兼容提供；不用重新手写每种空串、类型和优先级alias。板型纯生成函数也可同样绑定上下文，但其include/库/variant仍须由工作包和受控profile提供，复用函数本身不证明可编译。

### 必须适配或重新实现的边界

- Node/Electron的fs/path到用户目录、LoadedDepo写安装目录、缓存/临时文件和原项目安装逻辑：改为BlobStore/ArchiveStore/PackageResolver，原导入不写用户Mind+目录。
- child_process/原编译缓存、Python/pip、固件/远端文件操作：改为Link RuntimeHost与受控工作包。原代码中的exe/cmd/path不能直接透传。
- 串口、网络设备和实时固件协议：通过HardwareTransport和既有所有权接入，保留实际异步语义；不让抽出的模块再独立开串口。
- 原VM调度、舞台render/audio/IO和Blockly实例：由前端外部compat适配实际接口。纯primitive可以复用，但会读写原Runtime内部状态的类不能无审查整体实例化；需要逐项绑定或等价重实现。
- 原第三方动态eval/require及初始化：不搬进页面顶层。固定可信的包可静态预编译/绑定受限上下文；依赖fs/electron/native的包须适配或交本机宿主。未审包继续按未知状态保全，不借此次复用自动执行。

### 构建身份与出处

每个复用单元记录：原ASAR SHA、sourcePath、模块ID及offset、原片段SHA、依赖单元列表、模式/语言、宿主能力、转换脚本版本、输出SHA和许可来源；构建时校验输入，产物使用静态imports，不启动原webpack应用或通过全局eval拼接整包。分包依赖和资源身份仍保留，避免将所有模块压成无出处的手写注册表。

主控已核原app.asar/package.json声明 MindPlus 1.8.1-202506121900、license BSD-3-Clause。该声明只描述该包，不泛化为所有嵌入第三方库/工具都同许可；复用时保留对应源文件声明、NOTICE/许可证和工具链各自出处。此设计不搬整包产品、UI、安装器或二进制工具，也不据总包声明省略逐来源记录。

验证分三层：静态闭包/身份可重复；纯组件以原语义夹具核参数、生成文本和归档往返；再由当前GUI/VM/Link完成实际集成、编译和运行。新增组件的测试不替代原VM保持检查，不把纯Generator通过当作实体能力完成。这样可以复用已存在的大部分纯引擎逻辑，同时把必须重写的部分限定在可追踪的宿主边界。
