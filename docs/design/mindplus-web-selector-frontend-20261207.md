# 网页目录 selector 与现 UI 接入方案

2026-12-07；供主控冻结，尚未改目录产品。编译及无 prompt 导入分别已冻结于 `.runtime/link015-frontend-20261207/source-freeze.json`、`.runtime/mindplus-web-import-frontend-20261207/source-freeze.json`，目录接入不混入这两个候选。

## 已供应与未证明的事实

已读 `packages/mindplus-web-resources/verification.json`：固定 catalogVersion 为 `4d6f8c0fb6243081eb77369334b2e80a0a13e0fcb8c68b387f83f4f736e00b52`，1059 个版本、464 个 config/main 对、595 个 descriptor-only、951 个唯一对象、36,656,041 B，index 718,257 B。此处引用后端验证结果，未另行构建或执行资源。全部条目的 `abiReview` 仍为 `unreviewed`，cover/tree 为 null；不能把这些值变成可运行或已下载状态。

后端静态 `package-abi-inventory.json` 摘要为 464 个独立 bootstrap/getInfo、399 个含 getCodePrimitives、65 个含 getPrimitives、36 个含设备类、4646 个字面量声明。数字是 AST 候选；动态菜单、参数解析、执行与生成依赖、板版本尚须逐项形成受审实现，不以该统计放开注册。

selector 依据 `mindplus-web-backend-20261207.md` 的“分组、卡片默认版本、排序及可用过滤”及 `module-evidence.json` 中对应 upload 外层 98/57/72/157/1322、realtime 140 切片，坐标绑定完整 main SHA。两种数字比较器、项目加载字符串降序和 UI 排序是不同函数，不能共用一个 semver 实现。

## 纯模型：先保留多版本，再投影

建议新增 `apps/web/src/extensions/mindplus-web/`，以下均为内部类型，不增加 HTTP/iframe DTO：

```ts
type Mode = 'upload' | 'realtime';
type Kind = 'device' | 'extension';
type VersionKey = { mode: Mode; kind: Kind; resourceId: string };
type GroupKey = { mode: Mode; kind: Kind; author: string; id: string };
type Variant = {
  key: VersionKey; group: GroupKey; version: string;
  rawIndex: number; raw: Readonly<Record<string, unknown>>;
  // 原 raw 与独立下载 config 不合并；原始位置可复核。
  source: Readonly<PackageEntry>;
};
type NativeFacts = {
  builtin: ReadonlySet<string>; supplied: ReadonlySet<string>;
  loaded: readonly VersionKey[]; pending: readonly VersionKey[];
  test: ReadonlySet<string>;
};
type Selection = {
  group: GroupKey; orderedVersions: readonly Variant[];
  display: Variant; matchingVersions: readonly Variant[];
};
```

`PackageEntry`/ObjectRef 精确沿已冻 resources-v1 schema；`resourceId` 已含 author/id/version，仍以 mode/kind 联合作身份。`supplied` 只表示本站已验 config/main 等静态字节，不自动等于原本地 Link 的 isDownloaded 或 SDK ready；原算法需要的下载事实必须由明确的来源策略提供。没有实际本地安装事实时不用浏览器布尔伪造。

纯函数分工与顺序：

1. `mergeVariants(builtin, local, remote)`：输入带来源，不修改原数组；内置先写、local 同版本覆盖、remote 只补不存在版本。本站默认固定 raw 和独立实现，不能将另一版本 code-pinned 代替 descriptor-only。合并键的原 deviceId/extensionId 与 author/id 要用后端已核构造器，保留大小写。
2. `compareHookVersion` 对应模块72的三段 parseInt；`compareCardVersion` 对应模块57的逐段 Number。各自按原切片处理缺段、非数字及等值稳定顺序，输入反例覆盖这些分支；不引第三方 semver。
3. `isBoardSupported(variant, board, mode)`：按原157.A 的真实模式/舞台特例、runtimeVersion 默认0.0.1、upload supportArch、完整源 boardID+原版本范围规则逐层判断。board 参数含源包 identity/config，而非本站 deviceId 字符串或 Profile 的近似名。
4. `chooseCardVersion(group, facts, board)`：保留全部升序版本，依原优先级选 pending→实际 loaded→test→兼容当前板子集→已下载子集→末项；不因渲染或目录更新自动迁移工程。pending/loaded 多项的遍历顺序也以原数组为准。
5. `selectPageKind`：stage 组有至少一项 stage 或空 supportDevices；extension 有至少一项非 stage，保留原特殊模式分支。原四 raw 推导的 upload376/realtime32 与 capture 交叉，realtime18个 stage 资源候选另加7内置，不能将原50都显示为模块。
6. `filterAndOrder`：test 组前置、tagConfig weights 降序（非数50）、第一项id.localeCompare；状态在组内找同一版本满足全部选项，不能跨版本拼接满足；分类维度 AND、checkbox 同维 OR、单选、最多5标签。关键词逐版本查中英文名称/简介/SKU，最后分页。原网页分页24组；本站是否保留当前原生全滚动列数由主控冻结，不为复制页码改卡尺寸。

项目恢复不调用 `chooseCardVersion`。原网页 projectLoad 自身有允许升级的字符串排序规则，但本站已冻完整文档要求固定源版本；继续精确恢复已保存版本，缺字节则明确失败。若主控未来批准原版的升级规则，必须另有显式迁移及新定义身份，不能塞入这次 selector。

## 新文件和现有入口

| 文件 | 最小职责与消费位置 |
| --- | --- |
| `mindplus-web/types.ts` | 从冻结 schema 对齐 ObjectRef/PackageEntry 与上述纯选择类型，禁止 Node fs/crypto 依赖进入浏览器 |
| `mindplus-web/catalog-source.ts` | 固定 index SHA/URL，按需 GET 固定对象，核大小/SHA/JSON/路径及 mode+resourceId；同 SHA 去重，失败可重试，世代替换不提交旧请求 |
| `mindplus-web/selector.ts` | 以上无 I/O 纯函数；独立给原 raw、fixed facts 和源 board，不读 window/Link/VM |
| `mindplus-web/implementations.ts` | 受审 adapterId→源 main/config SHA→实际 native/外部实现的精确表，默认无匹配；不把 abiReview 或 main 存在当实现 |
| `mindplus-web/projection.ts` | selection+实际能力+locale→现 Library 数据；不执行 main，不发 prepare，不变当前选择 |
| `mindplus-web/resources.ts` | 取得受审实现需要的全部资源闭包，返回真实 Blockly/toolbox/运行/生成注册函数；未知资源拒绝，不返回空 generator |
| `mindplus-web/project-bindings.ts` | 统一工程保存的源板/模块精确版本与本站注册 ID 映射、raw 包/媒体保全；仅待主控批准的当前文档路径调用 |

现有落点：`extensions/library.ts` 的 controllerRows、`adapter.moduleCatalog()`、stageEntries 改读上述投影；继续同一个原生 Library、data/footer/search/categoryControls，不另造页。`adapter.ts:prepareModule/registerModule` 继续负责既有备份/预检/事务，但必须按模式和受审实现种类分派：

- 已有 native module：沿 `BuiltinResources.prepare → DEVICE_EXTENSION_ADDED → addDeviceExtension`；确认定义和真实 generator，不拿普通 realtime 函数充 Arduino generator。
- 已有 native stage：沿 `extensionManager.loadExtensionURL` 的固定内置 ID 与已经核过的 ABI，不能把 raw 远端 URL交给它。
- 新 reviewed upload adapter：完整参数解析/初始化/代码或 IR 生成闭包核过后返回实函数，走当前源代码提交链，native库未闭合仍准确诊断。
- 新 reviewed realtime adapter：先与原 getPrimitives/帽子/异步语义、设备协议核实，再用现外部扩展注册接口；旧 registerModule 强制 Arduino generator 的守卫不能直接删去以伪放开所有包。
- 新 board：`rawDevice/deviceReady` 的明确设备描述与源板身份绑定，在 VM 实例外准备；不是只把110条数据加到选板数组。当前20本机允许ID、5Profile不能偷换成23种源板支持。

源 main 是独立 CommonJS webpack 包。原包 module ID 仅在该包内有效；不与本站/网页原包共用 ID。静态供应不等于任意 import/eval 授权。后端需冻结各导出、注册身份、依赖及真实菜单/代码 ABI；受审外部组件可静态复用有许可的源码及必要闭包。无闭包时保持具体未支持项，不用 getter stub/空函数让卡片“加载成功”。

## 保存、显示与实际状态

投影不能把 `resourceId` 塞成普通 local extensionId 后丢版本。建议独立 `ProjectBinding = {source:VersionKey,configSha256,mainSha256,localRegistrationId,implementationId}`，文档层使用现 C1 的精确来源/包/定义集合保全这些事实。**这条持久表示需主控冻结**：现 DocumentPackage 的 contentSha256 是 package文件集合摘要，不能冒作单main SHA；reference 包又没有嵌入成员，不能自行编造哈希或给schema加字段。优先将受审外部包所需实际 config/main/资产按现嵌入文件集进入包并计算原规定摘要；是否允许本站静态来源包用此 origin 及 alias 形式交主控统一。普通 OB 不暗加一个伪 Mind+ 来源，也不把旧1.0/1.1定义集合重写。

卡片尺寸/grid、原icon容器、footer及按钮位置沿现有样式。图片必须固定真实 cover 字节后才引用；当前cover=null 不拿白色工具箱图标当卡片图。原name/description消息先解析字符串再传GUI，避免对象children蓝屏重现。版本来源可用现卡片footer/原控件受限区域；不扩高卡片，不改caseCSS。模块资源已就绪、SDK准备、当前工程选中三事实分开；原board-toolchain-card状态不因 source 静态数据存在变 ready，也不把 Link离线当全部模块缺资源。

## 需主控冻结的最小决定与验证

需要三个具体决定即可开后续产品：① selector原切片及参数/默认行为身份（尤其平台缺省、两个比较器及localeCompare环境）；②每批可执行 adapter 的精确来源/ABI/资源闭包与本地ID；③源版本在C1及普通OB的持久表示。固定资源manifest目前已足够给reader，不需新HTTP；这三点不阻塞已冻结编译/导入构建。

纯模型先用四raw+原filters/tags核UI分母和实际次序/选择的具体条目，再测多版本loaded/pending/板范围/非法版本/搜索不在当前显示版等反例。运行验证按真实单包闭包：定义/菜单/编辑/撤销→原生运行或完整代码→保存重开→实际源版本一致；缺依赖及不支持明确保稿。最后用同一个认证包核原UI几何、逐VM/Blockly字节保护、一键上传原链。不得用464个constructor能调用或376张卡片可见作为兼容验收。
