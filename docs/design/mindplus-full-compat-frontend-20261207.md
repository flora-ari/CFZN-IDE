# Mind+ 全量积木、模块与文件引擎：前端实施提案

2026-12-07。本次只写设计；最终契约由主控冻结。全量目标包括实时舞台、Arduino C++、Python、MicroPython、主板与扩展、两代文件及保存重开，不能将上轮 CFZN 个案或 opcode 数量当作完整兼容。产品源码、VM/Blockly 工厂、服务和硬件均未改动。


> C1 文档层后续以主控接受的 [A1–A6 提案](mindplus-full-engine-contract-proposal-20261207.md) 为准确格式依据：manifest 为 `cfzn/mindplus/document.json`。下文先前 `cfzn/mindplus.json`/typed schema 是架构候选，不作为 C1 实施格式；C0 不写新 sidecar。

## 1. 调查基线与判断单位

Mind+ 原件为 `D:/Mind+/resources/app.asar`，SHA-256 `48c783ff8b907f98728179b9abf8311b5e4d05db7a570165101147f9b0ee1f59`。当前以主控只读 v2 清单为准：[summary.json](../../.runtime/mindplus-full-20261207/v2/summary.json)、[units.json](../../.runtime/mindplus-full-20261207/v2/units.json)、[declarations.json](../../.runtime/mindplus-full-20261207/v2/declarations.json)、[generators.json](../../.runtime/mindplus-full-20261207/v2/generators.json)、[getInfos-resolved.json](../../.runtime/mindplus-full-20261207/v2/getInfos-resolved.json)、[qualified-resolved.json](../../.runtime/mindplus-full-20261207/v2/qualified-resolved.json)、[unqualified-resolved.json](../../.runtime/mindplus-full-20261207/v2/unqualified-resolved.json)、[unknowns.json](../../.runtime/mindplus-full-20261207/v2/unknowns.json)。原首扫保留；前端不复写主控清单。

v2 有 1161 个 JS 源、664 个候选单元、3756 条 opcode 声明、3434 条生成器方法及 20 条动态待核记录。最新 resolved 扫描已沿 Babel `_createClass` 的同 Class static getter 单字面量 return 解析此前 18 个 Class.EXTENSION_ID：307 条 getInfo 的 namespace 均已静态限定，形成 2861 条声明/2858 个定义键，另 895 条未限定声明（含 367 条 Core Blockly）。3 条 Boson 重复参数变体保留，不能按键去重后丢掉参数语义。早期 2505/2502 与 1251 是未 resolved 阶段，不继续用作最终矩阵。静态身份已限定仍不证明活跃入口及运行注册完备。它们包含菜单、重复声明、多语言实现和未确认入口，不能当兼容积木数；20 条记录也不是 20 个未知积木。首扫的 98 条记录已有语法包装修正，不继续把尾逗号伪错误算缺口。ASAR 不覆盖以后下载的全部设备/扩展包。全量范围应登记“固定 ASAR + 安装缓存 + 官方目录及固定版本包”，下载目录的供应清单由主控/后端补齐；不能把未在 ASAR 的扩展当成不存在。

每条能力必须以 **原件 SHA + sourcePath + 单元 startUtf16 + 声明 offset + getInfo 实际 namespace/设备/扩展 ID + 注册图 + 版本 + 模式 + 目标语言** 定位。moduleId 或未限定 opcode 只能辅助检索；unit.namespaceCandidates 含 i18n 文本，不作为身份。当前核心声明候选主要落在 `dist/chunks/d499c0b3eabcd3c5bbad.chunk.js` 的 `adf63d81311c307cf68c`（start 16545932，module 578）与 `05c129626449724cf30e`（start 17403048，module 12）；过程还有 `67e27d9f47448f4699f9`（start 16494399，module 577）。这不是“两个文件就是全部核心”的结论，仍须沿注册入口、模式过滤和动态项核全。

例如同一大源内，`deca184640d8f3621194` / module 3033（start 42934097）的 control 实际生成 Python，`cc87e3c60e663b1a7fbf` / 3036（42961054）生成 C++；不能因方法同名混用。`80cb2de1fabc5075f225` / 3037（42967561）的原比较语义是上轮来源。所有候选必须补齐调用链后再归属。

## 2. 本站现状与实际差距

| 范围 | 已有事实 | 差距与拟落点 | 必须证明的行为 |
| --- | --- | --- | --- |
| 原生 Scratch 舞台九类核心 | `toolbox-presentation.ts:5` 有运动/外观/声音/事件/控制/侦测/运算/数据/过程；原 VM 执行、原 GUI 编辑 | 原 Mind+ 与本站滚动/拉伸均是 legacy no-op，保留遗留语义待核 ABI，不发明效果；触碰事件有真实 primitive/帽子，C0已验证 | 多角色/克隆/广播等待/停止/监视器/撤销和保存重开，不能只看块存在 |
| 运算、字符串、数值类型 | `mindplus-project.ts:9` 是有限显式允许集合；兼容模块目前只补 sensor 与旧 C++ `>=` | 新 `compat/core` 规则保存字面量类型、空值转换、优先级、真假、随机/舍入/Unicode 及单次求值 | 空字符串/数字字符串/非数值/边界，带副作用 reporter 不重复执行 |
| 变量/列表 | `scalarTables` 当前将 strings/mcvariables 合并普通 scalar；上传实际引用字符串明确拒绝 | 需要带 ID、作用域和源类型的符号表；数组/列表类型、索引、初始化、清空/搜索/随机项独立核对 | 同名不同作用域、全局/角色/克隆、字符串值不变；C++ 声明和列表读写真实可编译 |
| 过程/返回/控制结构 | 标准过程 ID/mutation 可保留；已有有限 elseif 链重建 | `procedures_call_round/declaration`、返回值、循环 break/continue、Python try/except 等不能套普通命令过程 | 参数按 ID/类型/顺序、递归/局部变量、提前返回、嵌套循环及错误路径；语言不适用项按原模式归属 |
| Arduino C++ 生成 | 固定 Blockly.Arduino 已含变量、列表、过程；原 `init` 对非列表统一声明 float，对列表声明 `SimpleList<String>` | 只添 reporter 的 generator 不能修复整个程序类型/作用域；需独立完整源码生成入口，见第 3 节 | 字符串不会变 float；列表依赖真实存在；setup/loop/函数/依赖和求值顺序一致 |
| 主板及菜单 | `catalog.ts:3` 的端到端硬件集合为 5 板；共享目录另有 20 可选板；FireBeetle/Aijite 使用外部派生实例 | 每个 Mind+ 板/版本分别核 pin、ADC/PWM、串口、总线、协议、固件、生成器和执行端 profile，不能仅同名合并 | 实时通信与上传分别验证；20 卡不等于 20 个 profile；菜单值/字段输入冲突不能改默认糊过去 |
| 模块库 | 当前 7 个内置模块；`registerModule` 只注册 toolbox/messages/blocks/Arduino generator；private factory 也为上传代码模板 | 新增模式和依赖能力描述；实时模块另注册真实 primitive；不能给现有 upload 模块加 realtime 标记就运行 | 列表加载/版本/菜单/移除守卫/依赖/语言切换/导入重开全部一致 |
| 实时硬件与舞台扩展 | 固定 VM 有 `loadExtensionURL` 扩展 worker 入口；现 adapter 的舞台白名单为原生几个扩展；`unsafeStageOpcode` 防止上传块被舞台执行 | 可信本站扩展注册器，使用原 VM extension primitive/调度接口；外部模块四个文件本身不具备实时 primitive | 绿旗/单击块/广播进入过程均按真实能力；异步等待、stop、连接释放和重入行为正确 |
| Python 生成 | 上游包**已存在** `python_compressed.js`，GUI 的 deviceType python/microPython/microbit 会选择 Python generator | 不能称完全没有 Python 生成器；缺的是 Mind+ 全语义转换、资源、依赖、模式 UI 和运行链 | 源码、缩进/类型/异常、资源引用、执行端选择与运行结果分别验收 |
| 桌面 Python 与 MicroPython | 当前 `EditorMode` 只有 programming/upload；导入非 realtime/upload 会在替换前拒绝；HWC 只提交 C++ code/profile | 两种后端分别设计，不把桌面 Python 改名为 MicroPython，不发送给 Arduino build | Python 内核/依赖/停止与硬件 MicroPython 文件系统/REPL/部署必须有真实执行供应；需跨分支契约 |
| 两代文件与多模式 | `project-import.ts:51` 内容识别；旧多页明确选一页，新版 config 决定模式；素材闭包和 128/256/5 MiB 限制已有 | 当前输出仅所选页，Python 资源树/自定义 assets/未选页无完整编辑保存闭包；需多页容器，不能扩成静默丢弃 | 两代原件→选页→编辑→保存→重开→切其他页，媒体/手稿/注释/监视器/版本和未编辑页保真 |
| 官方/第三方扩展 | 上轮仅 exact 审阅 CFZN 0.0.1；不执行包内脚本 | 全部官方包按固定版本注册；用户包先静态解析声明和依赖，转换成可信实现或受限数据模型，不能任意 eval | 无实现项在替换前列出实际项；受支持项必须可编辑、生成/运行、保存与移除，不仅消除错误 |

本站代码锚点：[导入事务](../../apps/web/src/App.tsx)、[格式分析/规范化](../../apps/web/src/project-import.ts:51)、[Mind+ 映射](../../apps/web/src/mindplus-project.ts:188)、[模块注册](../../apps/web/src/extensions/adapter.ts:275)、[反序列化](../../apps/web/src/extensions/adapter.ts:374)、[模块能力](../../apps/web/src/extensions/catalog.ts)、[菜单与禁用](../../apps/web/src/extensions/toolbox-presentation.ts)、[执行图守卫](../../apps/web/src/extensions/stage-execution.ts)、[模式/手稿](../../apps/web/src/mode-controller.ts)、[当前硬件 source](../../apps/web/src/openblock.ts:295)。上游只读证据为 pinned GUI TGZ 内 `dist/openblock-gui.js.map` 的 `openblock-blocks/{arduino,python}_compressed.js`、`openblock-vm/src/extension-support/extension-manager.js`、`engine/block-utility.js` 和 GUI `src/lib/code-generator.js`；不是修改这些文件的建议。

### 核心逐类静态入口差距（v2 对当前 converter）

仅取上述 577/578/12 的声明候选，按完整 opcode 去重，与当前 `scratchBlocks` 字面集合对照。下列数字只说明**静态候选及直接允许集合差异**：不代表活跃 palette、运行支持或真正缺失数量；`control_loop`、条件链、部分字符串、旧 C++ `>=` 已由单独转换规则处理，不能重复计成新增。

| 核心族 | 候选 / 位于直接集合 | 需按模式闭合的差异入口（摘例） |
| --- | --- | --- |
| motion | 26 / 21 | scroll_right/up、align_scene、xscroll/yscroll；源/本站均为 legacy no-op，后续核精确 ABI 与无作用往返，不发明滚动效果 |
| looks | 26 / 23 | hideallsprites 另核；changestretchby/setstretchto 源/本站均为 legacy no-op，后续核 ABI 与无作用往返 |
| sound | 10 / 10 | 名称直接可用仍须核阻塞播放、效果、停止与异步音频状态 |
| event | 12 / 10 | whentouchingobject 及其 menu；帽子触发/重入而非普通 Boolean |
| control | 29 / 18 | loop、breakcontinue、for/for_from_sequence、try/except/finally、truefalse/none、return、ESP32 MPY wait、if_else_special；按实时/C++/Python 分别实现 |
| sensing | 24 / 22 | loud、userid 的真实来源/默认/权限；不能凭名称当 loudness/username |
| operator | 37 / 18 | <=/>=、动态值类型、map/constrain/maxmin、各类数值/ASCII/字符串转换及模式专用变体 |
| data | 71 / 19 | strings/mcvariables、数值类型/精度/位运算/进制/编码、字符串格式/查找/切片/trim/大小写、bytes/base64/JSON 等；需类型/返回值/资源依赖 |
| procedures | 5 / 3 | call_round、declaration，以及实际 prototype/mutation/返回/参数作用域；不能只改成 procedures_call |

影子/菜单/argument reporters、变量与过程 flyout 和 mutation 编辑器要随相应核心族一起闭合，不能只登记上表九个 opcode 前缀。完整逐项来源仍以 v2 声明和实际注册图为准；未限定记录必须补身份而不是直接舍弃。

## 3. 外部兼容层的最小可持续结构

### 3.1 单一能力登记表，避免四套名单漂移

建议新增 `src/compat/registry.ts` 与纯数据 `compat/catalog/*.json`。每条记录包括上述来源身份、输入/字段/菜单/mutation、形状/分支、模式/语言、类型规则、显式与隐式初始化、副作用、依赖、原生 lowering 或可信实现、保存版本及对应证据。字段与输入同名冲突、未知 mutation 均先报告，不按优先级吞掉。表驱动导入诊断、palette/menu、runtime 注册与代码生成能力检查；网络安装/缓存就绪仍是另一事实，不写浏览器 downloaded 布尔。

状态分“声明已定位、入口已核、语义已核、实现、真实工程往返、原 GUI 编辑、运行/编译、实体设备”各列，不能折成一个 supported 布尔。完整覆盖分母由实际入口/模式/平台展开后的清单决定，菜单和 helper 不算可运行积木；动态待核记录逐项有归宿（不把复制/monitor/构造参数当新定义），不能从统计剔除。

### 3.2 纯数据文件层与内部语义图

将当前单文件转换拆成 `compat/formats/mindplus1.ts`、`mindplus2.ts`、`archive.ts`、`analyze.ts`；既有 `.ob`/标准 `.sb3` 路径保留。内部图携带 page/target/block ID、作用域符号 ID、源类型、表达式/语句/分支和 mutation、资源、手稿、设备/扩展版本及来源位置。它是转换和生成的共享数据，不是另一份 VM 源码。只对已证等价结构降低到原生 opcode；不能为贴合原生模型先抹掉字符串类型、过程返回值或模式。

建议 `.ob` 增加**待冻结的内部 sidecar**：`cfzn/mindplus.json`，保留容器 schema/各页描述与非当前页数据、类型/来源映射；媒体以现有内容 ID 共享一次。不要再套入整份原 ZIP，避免资源成倍和超限。保存钩子必须将未编辑页和额外资源合回、重新校验统一总大小；打开/导出/云存/备份恢复/案例都需要读取同一 sidecar。用户手动源码仍走原 editor metadata，不用自动生成覆盖。该保存版本和后端对附加资源的保留须主控与后端确认后实施。

原子边界仍是“分析全部待用数据及依赖→用户选页/确认→备份→登记可信定义→LOAD→原工作区/模块确认→提交”。取消/失败保持原稿与云关联；新建专用 `withNewProjectDevice` 不扩到一般导入。多页后续激活只切被明确选中的页，不合并三套控制流或自动运行。

### 3.3 图形与实时执行分离注册

原生可等价积木继续使用原 VM；Mind+ 特有外观/菜单/类型由本站固定 blocks/toolbox/translations 注册。实时值运算/命令需额外的本站可信 `getInfo` + primitive 实现，通过固定 VM 扩展 worker 入口注册，禁止仅添加 Blockly/Arduino 方法就标为可运行。原 VM `BlockUtility` 已有 `stackFrame/yield/startBranch/startProcedure/stopThisScript`，可用于已证明等价的循环/等待，但要验证 stop、线程、目标作用域和恢复，不能直接写 `_primitives` 或替换整个 sequencer。

过程 reporter 返回、异常恢复等复杂候选先核真实原引擎。原 Mind+ 和本站已确认的 legacy no-op 项（五个滚动、两个拉伸）按原遗留语义登记，不能将其误说成本站缺少原版有效效果，也不另发明效果。若原 VM 调度/renderer 接口无法表达，登记为“需外部执行组件”，实现本站固定语义执行器/渲染适配并与原 VM 舞台桥接；这属于后续主控需批准的引擎工作，不能以 command 假装 reporter 或重排控制流。保持 VM 字节不变并不自动证明所有调度语义已可由现有接口承载。本站 runtime 模块需按项目装卸、与 stopAll 联动，不泄漏至普通项目。

### 3.4 C++ 必须形成完整程序生成闭包

建议新增 `compat/codegen/cpp/{program,symbols,core,boards,modules}.ts`。从共享图显式产生 Number/String/Boolean/列表/过程签名、常量/初始化、唯一符号名、include/definitions/setup/loop/函数和依赖；保留真实来源的空输入转换和单次求值。用原模式/语言决定哪些控制结构合法；不统一把变量变 float，不将 Python 异常或桌面 API 伪装为 C++。

原生 Blockly.Arduino 的类型初始化不能靠新 block 函数完整修正。建议只在允许的 **GUI `src/containers/blocks.jsx` 生成挂点**，将带此兼容计划的工程交给外部 `generateSource`；普通工程继续原生成器。`ModeController` 统一选中源码、生成诊断和 manual/generated，代码区与 HWC 使用同一结果。不是改 Arduino 压缩工厂或全局覆盖其 init/finish。已有 `mindplusCompat` 保持兼容；逐批把本站模块 emitter 接到同一上下文，混合项目的 include/setup/符号必须合并一次，禁止拼两份完整程序。

依赖 `SimpleList.h`、第三方库、板 core 等必须分成“全部 inline”“已固定资源/库版本”“需运行服务”三类；sourceOnly 只适用于第一类。UI 出现模块不代表 Link profile/库已可用；新 native 依赖或板型由后端/Link 契约配合，不能前端放行白名单冒充实现。

### 3.5 Python 与 MicroPython 是完整后续批次

复用现有 Python 生成器的可证明部分；另建共享图到 Python 的 emitter，补字典/列表/异常/函数返回、资源和导入模块解析。图形模式不能只多加两个按钮，必须有文件树、语言/设备能力和运行状态。

桌面 Python 的 OS 文件、摄像头/串口、第三方 native 包需要真实执行端；浏览器 WASM 最多提供明确受限的纯计算内核，不能宣称承载全部 Mind+ 桌面能力。MicroPython 需要对应板固件、REPL/文件部署和库供应。推荐协同现有本机服务增加独立受控执行能力，具体进程/会话/停止/资源/输出/版本契约由主控与后端冻结；本设计不新增或实施 HTTP 接口。当前 C++ build/upload DTO 不承担此职责，也不把 Python 项目当 Arduino 上传。

## 4. 分批实施与第一批闭包

全量目标不缩小，各批作为独立可验收交付；后续清单仍全部保留，不将暂未实现项移出需求。

| 批次 | 完整边界与文件范围 | 退出条件 |
| --- | --- | --- |
| 0：全量登记和来源闭合 | 主控清单 + 前端 `compat/registry/catalog` 设计；模式/版本/调用链与全部 unknown 归属 | 每个有效菜单/积木/板/扩展/文件引擎有唯一身份；官方外部包有明确固定目录，不把候选计数当覆盖 |
| 1A：实时公共核心 + 文件保存基础 | `project-import/mindplus-project` 拆层、`compat/core/runtime`、`extensions/adapter/catalog/library/toolbox`、必要非 VM GUI hook、editor archive sidecar | 两代核心工程可导入、真实编辑/撤销/运行/停止、保存重开；九类原生核心及 Mind+ 相应实时新增项逐项有结论；多页未激活内容不丢 |
| 1B：C++ 公共核心闭包 | `compat/codegen/cpp`、typed symbol/列表/过程/控制/运算、GUI generateSource、mode-controller；先接已有端到端板和本站模块 | 字符串、列表、过程参数/返回、嵌套条件/循环、初始化、串口/IO 和混合模块生成一份一致程序；真实编译依赖闭合，不能仅快照源码 |
| 2：全部板及官方 C++/实时模块 | 每个固定源包对应 `compat/boards/modules`；版本/菜单/设备协议；library 与依赖供应；后端/profile 配套另派 | 原目录逐项完成编辑→生成/执行→保存→依赖/实体适用能力验证，不以“20 个卡片”代替完成 |
| 3：Python/MicroPython 全链 | `compat/codegen/python`、模式/资源视图、运行/部署适配；本机服务/固件契约另派 | 两类真实文件及依赖在真实执行端工作，停止/错误/资源/保存重开闭合；不是仅生成 .py |
| 4：完整扩展导入供应与剩余引擎行为 | 已审阅官方/第三方源码转本站可信实现、资源缓存/版本、复杂 runtime/renderer 组件 | 全量登记表剩余项归零或有用户明确取舍；不通过执行任意工程 JS 来消除未知项 |

**首批推荐冻结 1A + 1B 的共同基础，不先发一堆 alias。** 以 resolved 后仍保留的 367 条 Core Blockly 声明为起点，join 原 C++ 3036/3037/3038 的控制/运算/数据实现及实际注册入口；其中 3038 为 `faa51581c3d58d3bc9ad`、start 42983376。367 包含菜单/影子/模式差异，不等于 367 个已证可执行块。从核心实际注册表展开：标准九类、Mind+ 数字/字符串/列表、控制链和过程、公共事件，按实时/C++ 模式划清合法集合；Python 专属结构保留在批次 3，不伪降级。先以 Uno、通用 ESP32、FireBeetle 的既有真实 profile 承载 C++ 核心，其他板完整实施在批次 2，不能提前宣称所有板可编译。1A 与 1B 的符号/资源/版本格式共用，不各造转换器。

验收从“原件”开始：每个核心语义族至少原始样本和明确标注的边界夹具；再由**同一认证包**实际 App→文件选择/选页→原 GUI 编辑→原生/可信 runtime 或生成器→导出→重新打开验证。覆盖作用域、字符串空值/Unicode、列表边界、过程调用/返回/递归、广播等待/克隆/停止、动态参数/副作用、混合模块、源码手稿、媒体和依赖。C++ 可用隔离编译验证库和类型；有硬件差异的能力最终需各板实际验证。静态、GUI、模拟执行、真实编译、实体运行分别记证据，不能相互代替。

已发布的 UnoBlink 与 CFZN 原工程保留为回归，不够充当全量核心验收。新建 upload 恰 1 启动头/realtime 0、新建硬件保持、模式选择守卫、普通项目导入回滚、游客只本地打开、128/256/5 MiB 边界都应复用现有回归；不得在全量兼容过程中改变这些独立语义。

### 4.1 下一次可冻结的具体首发范围

**C0：已有原生舞台扩展导入闭包。** 精确来源为 v2 `units/101e34f7c26fb9dfb65d.js`，原 `dist/chunks/d499c0b3eabcd3c5bbad.chunk.js` start 7852802、module 346、SHA `803845e80780802380b6644e9be8b7fb3bac57ebfff0419e8175996bf7076a0a`。其字典方向是 Scratch underscore→Mind 点号，应反向使用；87 条由以下分组组成：

| 来源 namespace | 映射声明（含菜单） | 首批处理 |
| --- | --- | --- |
| music | 11 | 逐条 `music.method/menu.*`→原生 underscore；包括两条隐藏 MIDI 命令，不按 palette 可见性丢弃 |
| pen | 14 | 原生 pen 命令、旧 hue/shade 兼容命令及 colorParam menu |
| videoSensing | 7 | 原生运动帽子、reporter、video 状态/透明度及 3 个 menu |
| translate | 3 | 两个 reporter + languages menu；实际网络服务能力单独记证据 |
| text2speech | 5 | speakAndWait/voice/language + 两个 menu；保留用户手势/服务错误行为 |
| legoev3 / legoboost / legowedo2 | 13 / 18 / 16 | 保留到全部硬件扩展批次；不因表中有名字放行当前项目 |

前五组共 40 条是**映射候选**，不是 40 个已验收积木。本站 pinned VM 原 music/pen/translate/text2speech 非菜单 opcode 已静态对上；videoSensing 也已在原 `scratch3_video_sensing/index.js` 对上 4 个非菜单 opcode，3 个菜单仍随参数契约一并核。冻结前逐项核 `arguments/fields/inputs`、静态/动态菜单、输出形状、隐藏项、monitor params 和 mutation，只有差异明确的字段才转换。既有原生 menu shadow 与点号 menu 块也必须一起处理。`makeymakey` 虽已在本站允许 ID 中，但这张字典无对应条目：标准 underscore 可按其原生两帽子定义验证；旧点号或其他 Mind+ Makey 身份须另有实际来源，不能凭 prefix 拼出来。2.x `ext-作者-包@版本_*` 也不能套用这张旧点号表，必须有独立版本身份证据。

落点建议仅 `mindplus-project.ts` + 新 `compat/native-stage-catalog.ts`（固定精确映射与原生参数契约），必要时 `project-import.ts` 的结构识别；`adapter.ts` 的现有原生 stage 注册链原则上不需变。用同一精确表同时校验转换后积木和 monitors；未知函数/参数/不支持硬件仍在 LOAD 前失败，不能加入宽泛 `pen_*`/`music_*` 正则。若文件漏声明 extension，可仅依据已核具体块补其确定的原生 stage 依赖；不能据此推板型。普通标准 SB3 原字节路径保持。

**C1：核心比较与字符串，不止解除报错。** C++ `operator_lt_equals` 已在 3037 第 79 行起证实使用 `getOpParameters(..., parType1, parType2)`、RELATIONAL 优先级和两参数各一次，空 text 输入的归一规则可与上轮 `>=` 共用。建议同批补 `<=` 并保留 `>=` 回归；实时比较另核原 primitive/Cast 比较规则，不把 C++ 数值转换照搬给舞台，不展开成会重复求值的多次比较。

字符串明确分两层闭合：实时 `data_string/data_setStringto` 的现有别名要补监视器、变量改名/作用域/撤销/保存证明；C++ `data_string/data_setStringto/data_stringStartWith` 的真实 3038 实现使用 `addVariable(..., 'string')` 并生成 `.startsWith(VALUE)`，不能继续合成 float。C++ 三块必须连同字符串符号 ID/声明/初值、混合数字变量、比较/串口消费、手动稿和保存类型信息一起交付，落第 3.4 节 typed 生成上下文与 sidecar；不能只登记这三个 opcode。`data_stringmc/data_setStringtomc` 实参字段实际叫 `MCNUMBER`，Python 1121 和实时 `f619a7a2d84e50b22058`（原 source start 见 v2 units）分别有生成/变量读取行为，不能误当字段 `STRING` 的同义词，也不能直接推为已证 C++ 字符串。

C0 可独立先交付并验证；C1 共享核心类型基础后形成下一次完整闭包。两者不取代第 4 节剩余 Core、所有主板/模块、Python、全文件引擎的任务。开始产品前主控应给 C0 精确表与 C1 typed/context/sidecar 的最终冻结，前端不自行新增公共协议。

验收样本从主控现有 250 个 examples 归档/companions 按实际页模式和 namespace 选取，不通过重命名 SB3 制造 Mind+ 原件。C0 每个可取的原扩展都验证原件→App→原 GUI→积木与 menu/monitor→保存重开；不可获得原件的条目标为 descriptor fixture，不能用其替代真实原件证据。Pen/Music 需真实舞台状态/时序，TTS/Translate/Video 另记网络、音频、摄像头和权限边界，不自动打开硬件/摄像头。C1 包含空/数字/非数字/Unicode、带副作用输入、同名不同作用域、startsWith、混合变量声明与依赖的实际生成和隔离编译，不以 opcode 数量结案。

### 4.2 立即可实施的 1A 子批：原生 stage ABI，不加运行引擎

建议主控冻结为：**C0 五组 40 条精确字典映射（含菜单）+ 原生触碰帽子/菜单 + 已有合法公共核心原路径**。这批不新增主板、不宣称全量完成，也不把 Python/其他板移出后续 ledger。Makey Makey 可保留其现有 standard underscore 原路径，不为其虚造 Mind 点号别名；Lego 47 条仍留后续。只覆盖已证旧点号身份，2.x 版本化包单独登记，标准 SB3 不因为 agent 包含 Mind 改走受限转换。

实际 ABI 核对结果（固定上游 map，只读）：

- `scratch3_motion.js#getPrimitives` 中 `motion_scroll_right/up/align_scene/xscroll/yscroll` 均是 `() => {}`；`scratch3_looks.js` 的 `looks_changestretchby/setstretchto` 同样明确 legacy no-op。源码里有注册项、Blockly 有定义仍不构成运行支持，本子批不启用这些项。
- `scratch3_event.js` 将 `event_whentouchingobject` 绑定真实 `touchingObject(args,util)`，读取 `args.TOUCHINGOBJECTMENU` 并调用 target.isTouchingObject；getHats 指定 `restartExistingThreads:false, edgeActivated:true`。Blockly 同时定义该 input 与 `event_touchingobjectmenu` 的同名 dropdown、`_mouse_/_edge_`。首批验证菜单、sprite 名称引用、连续接触只触发一次及离开后再进入，不另造 runtime primitive。
- 五个原扩展的**全部非菜单**目标 opcode 均已在各 pinned `getInfo` 找到：Music 9、Pen 13、Video 4、Translate 2、TTS 3；这不是执行 PASS。各原方法的有效实现、参数名/shape/menu/隐藏 MIDI/monitor 与 GUI 注册仍须按记录确认；外部网络/摄像头/音频有单独可用性与用户手势约束，不能用加载成功代替实际服务验证。

实施文件建议：`src/compat/native-stage-catalog.ts`（新固定数据）、`src/mindplus-project.ts`（精确转换与未知项诊断），按需要最小调整 `project-import.ts` 的格式判别；已有原生舞台 extension 加载继续走 `extensions/adapter.ts`，原则上无 GUI hook、VM/Blockly 或 HTTP 变化。只有字段映射与 ABI 已核项进入此表；不存在的/空方法和自定义 TTS 账号块不得跟随同 namespace 放行。C++ `<=`/typed 字符串由 C1 另闭合，不能在此批添加无码实现的 palette。

### 4.3 供 1A/1B 共用的具体内部格式（待主控冻结）

以下是数据类型提案，不是本次已经新增的公共接口。1A 先消费其中 `native-stage` 子集，1B 的 typed/sidecar 用同一稳定 entry ID。所有 `ruleId` 都映射到本站固定函数，JSON 不携带可执行代码、任意脚本 URL 或远程 module loader。

```ts
type CompatMode = 'realtime' | 'upload' | 'python-block' | 'micropython-block';
type CompatLanguage = 'javascript' | 'cpp' | 'python' | 'micropython';
type ScalarType = 'number' | 'string' | 'boolean' | 'dynamic';
type ValueType = {kind:'scalar'; name:ScalarType} |
  {kind:'list'; element:ScalarType};
interface SourceIdentity {
  family:'mindplus-1'|'mindplus-2';
  appSha256:string; packageId:string|null; packageVersion:string|null;
  namespace:string; opcode:string;
  sourcePath:string; unitStartUtf16:number; declarationOffsetUtf16:number;
}
interface AbiArgument {
  name:string; placement:'field'|'value'|'statement';
  valueType:ScalarType|'color'|'variable-id'|'list-id'|'sprite-id';
  required:boolean; defaultValue?:string|number|boolean;
  menuId?:string; variableType?:'scalar'|'list'|'broadcast';
}
interface BlockAbi {
  shape:'command'|'reporter'|'boolean'|'hat'|'loop'|'conditional'|'shadow';
  branchCount:number; arguments:AbiArgument[];
  mutationRuleId:string|null; monitorRuleId:string|null;
  menus:Record<string,{ruleId:string; values?:string[]; acceptsReporter:boolean}>;
}
interface CompatEntry {
  id:string; // 稳定身份键；不使用未限定 opcode 或本次扫描数组下标
  source:SourceIdentity;
  mode:CompatMode; language:CompatLanguage; boardIds:string[]|null;
  sourceAbi:BlockAbi;
  target:{kind:'native-core'|'native-stage'|'trusted-module'|'pending';
    extensionId:string|null; opcode:string|null; abiId:string|null};
  ruleId:string; // identity 或已审阅的精确结构转换
  typeRuleId:string; initRuleId:string|null; effectRuleId:string|null;
  dependencies:{kind:'inline'|'arduino-library'|'native-module'|'runtime-service';
    id:string; version:string|null}[];
  evidence:{kind:'definition'|'primitive'|'hat'|'generator'|'project'|'license';
    path:string; startUtf16?:number; sha256?:string}[];
  verification:{editing:'pending'|'pass'; roundtrip:'pending'|'pass';
    realtime:'not-applicable'|'pending'|'pass';
    codegen:'not-applicable'|'pending'|'pass';
    compile:'not-applicable'|'pending'|'pass'; hardware:'pending'|'pass'};
}
interface CompatRegistry {
  schemaVersion:1; registryVersion:string; entries:CompatEntry[];
}
```

`registryVersion` 是发布时固定语义表的内容 SHA；不当作硬件缓存状态。pending 项留在主控全量 ledger，不因为有 entry 就启用导入/运行。`target.abiId` 对应本站固定原件的定义+参数+真实 primitive/hat/generator 证据；无 primitive/no-op 必须落 pending，不能以函数存在判 pass。菜单动态项按固定 `menuId/ruleId` 生成和校验，不把运行时 locale 文案当值。字段/value 同名冲突由统一检查拒绝，不静默优先一个。

类型和资源保存提案：

```ts
interface TypedSymbol {
  pageId:string; targetId:string; id:string;
  storage:'variable'|'list'|'argument';
  scope:{kind:'stage'|'target'|'procedure'; procedureId?:string};
  valueType:ValueType;
  // 名称与初值以对应 page/target 的 canonical 表为准，不再复制第二份。
}
interface ProcedureType {
  pageId:string; targetId:string; id:string; proccode:string;
  arguments:{id:string; valueType:ValueType; defaultValue:string|number|boolean}[];
  returns:ValueType|null; warp:boolean;
}
interface MindSidecarV1 { // 归档 cfzn/mindplus.json
  schemaVersion:1; registryVersion:string;
  origin:{family:'mindplus-1'|'mindplus-2'; appVersion:string|null;
    sourceSha256:string|null};
  activePageId:string;
  pages:{id:string; label:string; mode:CompatMode; language:CompatLanguage;
    entry:string; payload:'canonical'|'mindplus-1-source'|'mindplus-2-source';
    board:{sourceId:string|null; targetId:string|null};
    extensions:{sourceId:string; sourceVersion:string|null; targetId:string|null}[]}[];
  symbols:TypedSymbol[]; procedures:ProcedureType[];
  origins:{pageId:string; targetId:string; blockId:string;
    sourceOpcode:string; entryId:string}[];
  resources:{id:string; entry:string; role:'media'|'project-file'|'inert-extension';
    mediaType:string; sizeBytes:number; sha256:string|null}[];
}
```

活动页 entry 固定为根 `project.json`；其他页用归档内受限路径 `cfzn/mindplus/pages/<safeId>.json`。media 按现有 ID 共享；附加文件以受限资源路径记录。原始未激活页可 inert 保留，激活前仍需重新 analyze/验证并获得真正运行实现，不能因 payload 保存成功声称能运行。手动稿及 generated/manual 使用现有 `cfzn/editor.json`，不在两个 sidecar 各存一份活动源码。

sidecar 可省略以兼容现有 OB；出现时严格校验 schema、页/符号/过程 ID 唯一性和引用闭包、类型/值一致性、路径/大小及 registry 迁移能力。原始值未核 SHA 时写 null，不能编造摘要；媒体和资源仍执行原归档完整性检查。`registryVersion` 不要求运行任意旧 JS：本站明确的语义迁移或兼容版本可读，否则在清项目之前失败。128 MiB 文件/256 MiB 总展开/5 MiB 根 project.json 保持；新增其他 JSON 必须纳入总展开，并由主控冻结各 sidecar/页的限额与后端保留规则，不能绕过限额复制整份原 ZIP。

C0首批已按此边界实施，40相关回归及认证包实际GUI/原生执行/OB往返通过，见 `apps/web/evidence/mindplus-c0-20261207/gui-c0.json`；这不是全量完成。1A 原生 stage 子批可不写新 sidecar；其精确 registry ID 为后续接入预留。1B 真正引入 typed/multi-page 保存时，再同步 archiveSave/load/恢复/备份/案例与后端对附加条目的保留验证。跨 iframe 仍传现有归档字节；无需为纯转换新增 HTTP DTO。Python 执行端契约仍独立冻结。

## 5. 需主控先冻结的决定

1. 全量分母：ASAR 版本 + 安装资源 + 官方目录/版本快照；v2 动态待核记录、resolved namespace 的注册链和许可来源的归属负责人。
2. 统一 registry 的模式/语言/依赖/运行能力字段，以及诊断的逐页/逐块定位；这是内部前端结构，不默认改跨 iframe 或 HTTP。
3. 多页与 typed/source 元数据 sidecar 版本、云存/备份/案例的保留规则；当前“只导入所选页”语义若要提升为整份工程保留，必须明确变更。
4. 非 VM GUI 生成入口与可信 runtime 注册的准确允许范围；无法由原 VM 表达的过程/异常/场景语义应批准外部组件，不能暗改 VM/Blockly。
5. Python/MicroPython 执行端、所有新增板/库依赖供应的并行后端/Link契约。仅前端不能交付其本机执行能力。

许可按具体包/文件登记：现有 OpenBlock 模块与 CFZN MIT 源的出处见 [vendor/SOURCES.md](../../apps/web/vendor/SOURCES.md)。新的 Mind+ 语义可按证据独立实现；静态可读不等于许可已确认。获许可复用的部分保留原版权/许可及 hash、构建依赖，不把整份桌面应用或未知第三方脚本搬进网页运行。


## 6. C1 A1–A6 前端落点核对（只读交接，C0 产品仍冻结）

接受 A 的完整文档所有权/不可变来源/内容寻址/当前页投影与同锁防降级。前端不重定义其 schema，不实施 B 的 Link 执行草案。

| 文件/入口 | C1 必须接线 |
| --- | --- |
| `project-import.ts` + App.importProject | 原件全 entry/目录/CRC/严格 JSON 检查，异步 SHA 构造准确 A manifest；选择可迁移页后建立 canonical 候选；现有 sidecar OB 不再套 raw；失败/取消保持现稿 |
| 新 `mindplus-document/{schema,archive,session}.ts` | 独立纯 validator/内容文件表/虚拟页 ZIP/完整文档 session；A 所有引用、路径、大小、摘要和重复键；不注册未知 raw-only 页 |
| `openblock.ts` LOAD/EXPORT/nativeNew/通知保存 | iframe 内 DocumentSession 是唯一可编辑文档所有者；App 只转换/传输完整 bytes。LOAD 先验证完整候选、给 raw VM 活动虚拟 ZIP，成功再提交 session；export/备份输出全包；新建成功才清完整文档，失败仍恢复旧文档 |
| `extensions/adapter.ts` 的 archiveSave/rawSave/事务备份 | 改成惰性页保存工厂，见下方；不能为 pageDirty=false 调 nativeSave；模块/换板/回滚的备份是完整文档，不能把完整包当单页再改根投影 |
| `editor-archive.ts` / controller 移除等归档变换 | 普通 OB 保留现状；完整文档只能经 session 对活动页投影变换、更新对应 file IDs/aliases/根绑定，不能只改 project.json 后留下旧 SHA manifest |
| 项目保存/自动恢复/批量导出/guest export | 抓取全包与当前 documentId/editVersion；服务端响应只确认该捕获版本；旧源/未编辑页字节保留；恢复锁提供整份备份 |
| 页选择 UI | 复用外部原生 MenuBar/项目工具栏挂点，独立选择文档页，不冒充现有 programming/upload 模式按钮。所有实际页可见，raw-only 可请求激活但明确失败保稿；具体控件位置/文案需主控冻结 |

建议最小内部签名（无跨 iframe/HTTP DTO 变化）：

```ts
DocumentSession.parse(bytes): Promise<DocumentSession | null>;
DocumentSession.fromMindplus(bytes, name, selectedPage): Promise<DocumentSession>;
session.activeProjection(): Promise<ArrayBuffer>; // 给原 VM 的虚拟单页 ZIP
session.capturePage(savePage:()=>Promise<Blob>, metadata, capturedEditVersion): Promise<Candidate>;
session.preparePage(pageId, migrateRaw): Promise<Candidate>;
session.export(candidate?): Promise<ArrayBuffer>;
session.commit(candidate, expectedDocumentId, expectedEditVersion): void;
```

候选带捕获版本与完整页/文件表；原子提交后才更换 activePageId/root/草稿/当前模块。保存不是第二次替换项目；snapshot 的 editRevision 只记成功页快照，切页单独只加一次既有 editVersion。raw 与source payload不改。运行值变化是否属于页面编辑沿当前原生项目脏状态，不能把定时 health/页面 render 标脏。

### 已定位的具体接线风险

1. **惰性保存**：当前 adapter `rawSave()` 先调用 `nativeSave()` 再交 archiveSave，即使 pageDirty=false 也已重写。应让 archiveSave 接收 `()=>nativeSave()`；有 DocumentSession 时先检查 pageDirty，再决定是否调用。普通 OB 仍 addEditorMetadata(pageSave(),modes.metadata())。不得在 DocumentSession 内再调用被包装 vm.saveProjectSb3 而形成递归。
2. **归档变换**：当前 `archiveWithoutController(backup)` 直接改根 JSON。完整文档必须改活动虚拟页并通过统一候选更新 manifest，而不是让新 validator 拒绝后再回滚。controller/module 事务的原完整备份、new-only scope 和恢复锁仍保留。一般 load 不额外继承新建硬件保持。
3. **双重来源**：App 和 iframe 不能同时维护两个可编辑文件表；VM 的 rawLoad 只处理虚拟页，export/native 保存钩子统一汇入 iframe session。普通 LOAD、案例/云重开、备份恢复均识别 manifest，未知 schema 不降成普通 OB。
4. **dirty 与异步 hash**：原件/全文件 SHA 会引入异步步骤，App await 纯转换；内部 snapshot/version 守卫覆盖 hash/页迁移/保存响应迟到。候选还原事件不标 pageDirty；只有成功加载后才切文档/云关联。页切换失败把 VM/手稿与整个 session 同时回滚。
5. **校验一致性**：当前 JSON.parse 与 strFromU8 不足以证明无重复键/严格 UTF-8，C1 需要有界 tokenizer/严格解码及 ZIP 原始目录/CRC 检查；与后端 A validator 共享契约夹具，不仅用正常文件做 roundtrip。现有 EditorMetadata v1 字段亦需对齐 A 的闭合对象检查。
6. **资产别名**：A 的实体路径是 ASCII≤240 B，原路径可 Unicode≤1024 B；源路径只作数据保全。活动 canonical 素材/资源如需暴露根逻辑名，必须已由明确适配规则规范到可用路径并更新准确引用；不能有损重命名 raw、按后缀猜资源或直接把 source 路径写到磁盘。不具备迁移规则的页保持 raw-only，别为了通过根 validator 丢掉资源。
7. **保存错误**：API 新 `DOCUMENT_DOWNGRADE_BLOCKED` 不得走旧版本冲突的强制覆盖/自动重试；保留完整本地稿与导出能力，原 If-Match/账号失效规则不变。必须等前后端同批验证后再宣称云多页安全往返。

### 开工前还需主控收敛的具体常量

- A 已是准确 schema；明确 C1 adapterId/adapterVersion、definitionSetSha256 对应的固定规则集及 steps ID。前端建议 `ccraft-mindplus-import` + 版本化转换规则表内容 SHA，不能用扫描数量/待实现 ledger 当已实现定义集。
- 页控件使用位置与最小“当前页/保全未支持页”反馈；页面激活继续原 LOAD 守卫，不套上传模式交互必须串口的入口限制。
- source config 的独立解析限额在 A 中未单列，仍受元数据48 MiB和总256 MiB；前后端应明确是否允许接近48 MiB配置。无需扩大其他已冻结上限。

以上是后续 C1 产品落点；本次尚未修改任何 C1 业务代码；C0已冻结7文件并完成最终包GUI，之后未再改产品。C0 正式 GUI/发布收口后才按主控最终 A 合同实施。
