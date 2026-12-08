# Mind+ 完整文档 v1 契约（C1，主控冻结）

2026-12-07。以下 A1–A6 已批准实施；运行时宿主和工作包 B 不属于本批冻结。完整积木/typed 生成/全部语言执行目标继续推进。本合同 supersede 旧导入仅保留所选页的规则，新版完整文档必须保全所有原页。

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
2. activePageId 必须指向一个 canonical 非 null、migration.state=canonical、当前客户端确实支持的页。v1 canonical 只冻结 OpenBlock 形态；Python/MicroPython/未知页可 raw-only 保全，不能以空舞台冒充其已打开。原活跃页不支持时必须让用户明确选可编辑页；无可编辑页则不替换当前文档，不宣称导入成功。后续原生代码工作区可增加新的 canonical 版本，不能靠任意字段绕过 v1。
3. raw-only 页 canonical=null，adapter 三项均为 null，steps=[]、editRevision=0；不注册该页模块、不求值、不准备依赖、不调用 VM。已 canonical 页也不因打开文档就自动执行或编译。迁移标记是来源记录，不是可信或可执行凭证，实际支持由固定代码/资源清单决定。
4. source.projectFileId/configFileId 必须与 source.entries 对应原路径相同；mpcode-single 必须有 configFileId。source 原 JSON/config/所有源 entry payload 在本次文档生命期不可变，原页/版本/变量类型原始信息因此始终可恢复。source.entries 是原件全集，不含后续派生文件。
5. fileId按内容寻址，相同 SHA/大小只登记一次；同 ID 发现不同字节即失败。所有 reference 必须存在。manifest 自身不进 files，避免自引用。除 manifest 和 directory entries 外，OB 内所有实体 entry 必须由一个 FileRecord 的 storagePath/aliases 登记，不接受未登记尾随内容。
6. source/包/页可以共享 fileId。原资源建议置于 `cfzn/mindplus/files/<前2位SHA>/<完整SHA>`；源 project/config 可置于 `cfzn/mindplus/source/`。当前页为原 VM/既有 validator 保留必要的根媒体路径。可把 file 的实体位置直接放在当前页逻辑路径；如需多个别名才用 aliases。aliases仅可用于当前页实际绑定，不为源文件另建一套全量镜像。
7. 当前页的 projectFileId 必须实际覆盖根 project.json，editorFileId 覆盖 cfzn/editor.json，字节及SHA一致；它们可为 storagePath 或 alias。非活跃canonical项目/草稿放在 `cfzn/mindplus/pages/<id>/` 或其他已登记的内部实体位置。切页前按 bindings 临时构造该页的虚拟 ZIP，不能假定非活跃页 logicalPath 在整个外层 ZIP 同名可见。
8. canonical.bindings 禁止包含 project.json、cfzn/editor.json、cfzn/mindplus/ 内部路径。当前页所有造型、声音、text layer 和已知项目资源均须精确绑定；不能用模糊后缀匹配找素材。切换页改变同名文件内容时，先保留旧 fileId 的 payload并更换实体位置/别名，不能覆盖其他页仍引用的字节。
9. VariableType 的非null source以 `(targetIndex,table,variableId)` 唯一，非null canonical以 `(targetIndex,variableId,kind)` 唯一，两端不可同时null。保留声明类型；没有明示类型不靠名字猜，mcvariables不一概当数字。未映射且被激活代码使用时必须停在迁移前，不能删除或偷偷合并。canonical新增变量用source=null；删除/重排/改类型时更新canonical端，raw端不改。原表和值仍在raw JSON，不依赖摘要恢复源数据。Page.packageIds保留原声明，Canonical.packageIds记录当前依赖，执行时不能把二者无条件合并并安装未使用的原包。
10. Package 的 embedded.files 必须非空；reference.files=[]且contentSha256=null。embedded的摘要为：按包内path的UTF-8字节排序，取 `[[path,fileSha256,sizeBytes],...]`，以紧凑JSON/UTF-8编码后SHA-256。这里只对已登记的包成员计算身份，不执行代码。包内目录结构通过Binding路径保留；同文件可同时被Source.entries和Package.files引用。未知引用包的版本可null，不擅自解析成最新版本。packageIds必须存在，不同包同sourceId不得静默覆盖。

未知旧namespace缺少可靠板型身份时按原sourceId登记extension reference，version仅在原件明示时填写，否则null；已核设备身份或嵌入config明确device才记device，原thirdExtensions明示自定义包按legacy-thirdex。类别用于保全描述，不授予执行或安装能力，不猜大小写归一、最新版本，也不把未知板替换成空舞台。

## A3. 路径和大小

建议冻结以下 v1 上限；均在导入、重开、切页候选、导出和云保存前校验，不等到已经清空原稿后才报错。

| 项目 | 上限/规则 |
| --- | --- |
| 整个OB压缩文件 | 128 MiB，沿既有用户项目限制 |
| 外层ZIP全部entry实际展开字节 | 256 MiB；实体alias也计入，不能按fileId去重绕过 |
| 原始source project.json | 5 MiB；三页总共一份，不是每页额外放宽 |
| 原始source config.json | 1 MiB；同计入48 MiB元数据累计 |
| 每份canonical project.json | 5 MiB；所有页合计最多15 MiB |
| document.json | 5 MiB、严格UTF-8对象、禁止重复JSON键、schema v1闭合字段 |
| 每页EditorMetadata | 沿现有规则：manualSource UTF-8最多1 MiB；序列化JSON最多 `6 MiB+4096 B` |
| 元数据累计 | manifest+唯一源JSON/config+canonical JSON+editor元数据payload合计最多48 MiB；所有实际entry仍受256 MiB限制 |
| FileRecord / 实体entry | 最多10000个内容记录、20000个实际非目录entry；所有引用表仍受manifest上限 |
| 包和迁移 | 最多1024个Package；每页steps最多256项；本文档局部ID/step/version为非空字符串且UTF-8≤256 B（允许null处除外）。原项目source/canonical变量ID另允许1024 B，避免因保全层缩短原ID；不改写其字节 |
| 归档storagePath/alias | UTF-8≤240 B；使用生成的ASCII相对路径；禁止绝对路径、反斜杠、冒号、空段、`.`/`..`、控制字符；每个实体路径全局唯一 |
| logical/source路径 | UTF-8≤1024 B、安全POSIX相对路径；原大小写保留，不做有损重命名；同一Binding表的NFC规范化路径不得重复 |

目录entry与文件同名冲突、ZIP重复entry、软/硬链接/重解析语义、CRC/尺寸不符、文件ID/摘要不符均失败。源逻辑路径只是数据；真正写入Windows/Linux工作区时另做该平台的重名/保留名/路径长度核验，不能把Linux合法的大小写区别在保全阶段静默合并。

Source.entries、Canonical.bindings及包成员等文件Binding表允许最多20000项；与10000个按内容去重FileRecord分别限制，不能因多个路径共用payload而错误套10000项。所有引用仍受5 MiB manifest与总包预算限制。raw-only的canonical=null/adapter三字段null/steps=[]/editRevision=0等关系由实际validator核验；schema扩展annotation不是自动完成关系验证的证据。

ZIP目录与文件总项最多40000，非目录文件最多20000；显式目录不扣非目录配额。实体storage/alias路径使用生成的`[A-Za-z0-9._/-]`集合并逐段拒绝空段/`.`/`..`。source/canonical逻辑Binding名保留Unicode，禁止任意冒号、反斜杠、控制字符、绝对路径及越界段，以NFC仅检查重复，不自动改写原名字。前后端必须执行同一规则，不能各自扩限或缩限。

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

主控实现常量：adapterId=`ccraft-mindplus-import`，adapterVersion=`1.0.0`。已审阅语义集身份见 `mindplus-c0-definition-set-20261207.json`；definitionSetSha256=`413531e7f390dbd97990123b01d2b914528b8d4b40894964efbf5cdc23f1e6e4`。steps仅按实际发生记录 `mindplus1.pages.v1` 或 `mindplus2.root.v1`、`mindplus.blocks-reviewed.v1`、`mindplus.media.v1`；raw-only保持null/[]。字段是来源记录，服务端不把某一当前definitionSet SHA当成执行或可保存的唯一白名单；客户端激活照实际能力校验。后续语义集变化必须有新身份。

页面选择放在“项目”抽屉的当前工程区域，仅完整多页文档显示“工程页面”；不新增常驻顶栏行。页面名称按原模式标注，raw-only不伪装已支持；激活仍经过候选转换和事务，不自动连接/运行或补新建启动头。

最小iframe桥接增加可选EditorSnapshot.document摘要：schemaVersion=1、activePageId、pages[{id,mode,editorKind,state:'raw-only'|'canonical'}]；普通文档不带。新增SWITCH_DOCUMENT_PAGE仅收{documentId,editVersion,pageId}并返回EditorSnapshot，先核当前会话documentId/editVersion，避免迟到请求作用于另一文档。文档owner仍在iframe，parent只使用摘要；完整raw资源只在既有LOAD/EXPORT归档bytes中传递，不复制进每次状态消息。新增摘要和请求须做运行时边界验证。

1. 真实三页MP只编辑一页，保存重开：原source project/config与其他源资源SHA不变；未编辑canonical页payload不变；活动页编辑仍在、activePageId正确。
2. 未支持Python/未知包只保全不执行；尝试激活失败保持当前稿/手稿/模块/云关联；没有替代空舞台或删块成功。
3. 两页引用同名但不同字节素材、两页共享同字节素材，切页往返均按fileId得到正确payload；不覆盖另一页，也不层层嵌套原ZIP。
4. pageDirty=false不调用有损重新序列化；编辑中保存、保存响应迟到后继续编辑、切页时编辑版本变更均不清掉较新dirty。
5. malformed/未知schema、重复/冲突路径、缺文件、摘要错误、每页/累计/压缩/展开超限和nested解析超限均在替换或执行前失败。
6. 完整备份及游客本地导出恢复；匿名/账号API逐字节往返、revision/并发不退化；旧客户端去sidecar/换Source提交409，普通OB提交行为不变。
7. 导出原来源明确不含canonical编辑；本批不宣称双向无损转换或全部Python/C++运行完成。

