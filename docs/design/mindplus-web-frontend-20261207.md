# Mind+ 网页功能与扩展接入：前端设计

2026-12-07。依用户最新恢复范围：参考 `https://ide.mindplus.top/upload/projects/editor` 与 `/realtime/projects/editor`，保留本站现有 UI，补全网页端功能、主控和模块；不新增 Python 编辑器，不扩大 CCraft Link .15 的桥接能力。本文只读产品，仅新增本提案。未恢复被隔离的三 sensor/sink 候选，也未启动浏览器、服务、构建或硬件。

## 事实基线与证据边界

本地回退报告 `.runtime/local-rollback-current.json`：活动源为认证 `073659` 的 234 文件，public/dist 对齐服务器 `081610`；旧候选保存在该报告所列备份。根独占 REA/Craft 网页取证；本分支只解析已有捕获。首份 `upload-initial-timeout.json` 为初始状态前的 provider_timeout，保留历史，不用于目录结论。现已读取根 `two-mode-evidence.json` 的两次有效主场景：上传 parent `ev_441aa67470beb4ddc63d289d68686c1ba916e952b56fcb0855a3208963198a6f`，实时 parent `ev_9d0168a7662e25eb4a4596747554b3366e1bfb87ff1e5f6118077b86f32ecbfa`。两者 8 步均 completed，step5 为主控 AS，step7 为模块 AS/DOM/screenshot，浏览器均由 provider 清理。

本轮观察了打开编辑器→扩展→主控→模块和目录网络；没有点击加载全部包、选版、运行、编译、烧录、登录或导出文件。因此这些证据可确定本次目录/可见状态，不能证明全部功能兼容。上传事件保留453/丢7条 network-content（预算），实时保留485/丢0；两场景总 completeness 仍标 incomplete/equality_eligible=false，不能把完整页面操作误写成完整网络/功能覆盖。以下四个目录正文均实际 captured 且可解析，未被上传的7条缺项吞掉。

## 网页目录的实际数量与身份

| 模式／目录 | 正文版本记录 | 精确 `author + id` 去重 | 当前页面显示总数 | 正文 SHA256 |
| --- | ---: | ---: | ---: | --- |
| upload devices/dev.json | 110 | 23 | 23，step5单页 | `add378308b848b6746d2ff6b5c4c6d404c5151767b09ddb5a239c52fd679ceae` |
| upload extensions/ext.json | 801 | 376 | 376，step7第1页／共16页 | `56baf5c2882728d189d317dde026eea4f07ee0a2330b32618df8ad8ce4858434` |
| realtime devices/dev.json | 39 | 15 | 15，step5单页 | `96a2d13621013f2c3cfac5f4a80cbb56c0d327889c30b4266fb1538ee464dc1e` |
| realtime extensions/ext.json | 109 | 50 | 32，step7第1页／共2页 | `700fd0dfce8faac2b1867cfad7a56efc50fec9d1ab0aa742c2234b3dfe00df2f` |

目录 URL 分别为 `https://resource.mindplus.top/mindplus/{upload|realtime}/{devices/dev.json|extensions/ext.json}`；上表 SHA 是 provider 捕获的 Response.body 字节摘要，不声称是压缩线缆字节。376/32 是目录页面总数，不是全部卡片都在首屏渲染或全部资源已加载。后台返回多版本；数组本身非版本升序，不能取最后一条当最新版。

根已把正文提取至 `.runtime/mindplus-web-20261207/captured-json.json` 所指文件。本分支核对当前索引24项：4个catalog +20个filter/tags，24个独立URL，所有文件大小/SHA与索引相等。目录/过滤的产品输入以后从此受审原字节生成；当前不复制入 vendor 或修改 loader。根若追加索引，以明确新摘要更新，不静默沿远端最新内容混版。

平台筛选有必须保留的差异：upload 模块801条中528条显式含 web、273条未声明 supportPlatforms；显式 web 仅272个身份，而页面总数376。不能统一 `supportPlatforms.includes('web')`，否则漏104个页面目录身份。realtime模块显式 web 34条／32身份，另有4条未声明平台；其最终32与显式web去重相符，但真实缺省/版本/舞台分类谓词仍须读网页 selector，不能仅凭数字认定规则。

当前主控身份清单（均 author=DFRobot，大小写保留，不推断站内别名）：

- 上传23：`arduinoLeonardo`、`arduinoMega2560`、`arduinoNano`、`arduinoUno`、`dfrobotKitEdu0047`、`dfrobotKitRob0116`、`dfrobotKitRob0135`、`dfrobotKitRob0147`、`dfrobotKitRob0148`、`dfrobotKitRobt0137`、`Esp32`、`Esp32C3`、`Esp32S3`、`firebeetleEsp32`、`firebeetleEsp32E`、`firebeetleEsp8266`、`handpyEsp32`、`handpyESP32S3`、`microbitV1`、`microbitV2`、`piPico`、`telloEsp32`、`unihikerK10`。
- 实时15：`arduinoLeonardo`、`arduinoNano`、`arduinoUno`、`calliopeMini`、`calliopeMini3`、`dfrobotKitEdu0047`、`dfrobotKitRob0116`、`dfrobotKitRob0135`、`dfrobotKitRob0147`、`dfrobotKitRob0148`、`firebeetleEsp32`、`firebeetleEsp32E`、`handpyEsp32`、`microbitV2`、`piPico`。

具体差距已经可定位：上传 Uno 当前展示0.0.7，而本站明确支持的2.x Uno导入板身份只有 `dev-DFRobot-arduinoUno@0.0.3`；同名不等于已支持当前网页版本。上传 FireBeetle E 展示0.0.7，实时展示0.0.3，必须分模式保留包身份和固件。目录明确 `handpyEsp32.compatibilityId='esp32'`，但通用 `Esp32` 无该legacy identity，不能混用。多个套件也有独立 id/库，即便 compatibilityId 与某基础板有关，不静默合并成基础板。

元数据已有精确 `supportDevices` 版本范围、`compatibilityId`、`boardConfig`、`libraryConfig`、`main`、`cover`、`feature`、`meta`、`firmware`（部分实时板）等字段。它们进入受审目录与版本兼容矩阵；不会直接当本机命令、FQBN授权、自由 boardsURL 下载或任意 JS import。filter/tags 分语言 JSON 也已观察：`mindplus/filter/filter_{upload|realtime}_{device|extension}_{zh-cn|en}.json` 和对应 tags；实时还有 stage_extension 过滤来源，需单列舞台库，不并入32个硬件模块。

## 本站基线与差距

| 范围 | 回退后本站事实／代码点 | 本轮需要闭合的差距 |
| --- | --- | --- |
| 主控目录 | [controller-catalog.json](../../apps/api/src/common/controller-catalog.json) 20 个允许 ID；[catalog.ts](../../apps/web/src/extensions/catalog.ts:3) 的硬件集成固定 5 ID | 已观察网页 upload23/realtime15及不同版本；逐项绑定，不用20与23简单相减。20个站内目录ID不代表完整编译/固件/实时协议 |
| 主控定义 | [prepare-device-descriptions.mjs](../../apps/web/scripts/prepare-device-descriptions.mjs:31) 提取 Uno/ESP32/ESP32-S3；[device-registration.ts](../../apps/web/src/extensions/device-registration.ts:5) 再派生 Aijite S3/FireBeetle E | 缺描述、缺菜单、缺执行接口与缺编译环境分别登记；不能借相似板名、USB 芯片或不同板 pins 补空 |
| 编译上传 | [config.ts](../../apps/api/src/hardware/config.ts:20) 5 个注册 Profile；现 `.15` 正常 `/builds → /jobs → /uploads` 仍存在 | 当前完整 Mind+ 页另走 .16 EngineHost，见下节；更多板的 IDE 侧工具链/产物交接须由根与后端依网页真实链冻结 |
| 内置模块 | [catalog.ts](../../apps/web/src/extensions/catalog.ts:26) 6 个基础模块 + mindplusCompat + mindplusCppCore，共 8；另有用户私有模块 | upload376/realtime32个当前展示身份与本站8项不是按名字直接扣除；每项版本、模式、板约束、ABI/依赖/运行语义须join。目录展示不等于执行兼容 |
| 实时模式 | [ModeController](../../apps/web/src/mode-controller.ts:27) 使用原 VM realtime；Scratch 舞台原生运行；`protocolActive` 明确只认 Uno 当前连接 | 网页实时硬件行为、固件/握手及每模块 runtime 方法待根捕获；上传生成器不能拿来充实时 primitive |
| 上传模式 | 原 Arduino 生成器与完整 C1 的纯 C3 Worker 并存；C3 来源闭合 Uno/FireBeetle E | 逐板核完整输出及依赖。保留 C3 的可编辑块/类型/诊断，解除本机 .16 宿主强依赖，不静默降回会漏块的原生 generator |
| 导入/保存 | [project-import.ts](../../apps/web/src/project-import.ts:6) `.ob,.sb3,.mp,.mpcode`；C1 [session.ts](../../apps/web/src/mindplus-document/session.ts:145) 完整 raw/多页/类型保全，当前读取已发 1.0/1.1 | 依据网页实际导出物增加结构识别和精确别名，不只改后缀；未知块/扩展/board 在提交前诊断，取消/失败保持原稿 |
| 舞台扩展 | [native-stage-catalog.ts](../../apps/web/src/compat/native-stage-catalog.ts:1) 已有 C0 精确映射、菜单/monitor 与触碰帽；并非全网页目录 | 对网页实际舞台库另核注册与行为；有定义但 primitive 为 legacy no-op 不能登记为新增运行能力 |

根网页取证每条至少提供：模式、入口/分类、源包 ID/版本/URL/摘要、注册 key 与真实 namespace、getInfo/Blockly 定义、菜单及可达条件、实时 primitive/上传 generator 的来源位置、依赖资产、项目导出样本。静态定义、点击加载、实际编辑、生成/执行、保存重开、硬件结果分列。尚未取证的项保留 pending，不凑兼容数量。

## 优先解除已上线 C3 对 .16 的误依赖

本轮第1步的可立即冻结补丁已具体列入 [Link .15 正常编译上传最小方案](mindplus-link015-compile-frontend-20261207.md)：两产品文件、精确内部接口、单INO/core-only闭包、完整捕获校验及失败/取消边界。此项先实施，不等376/32目录完成；官方库映射等Native给出精确证据，不猜DFRobot库名。

当前确切链：[openblock.ts:100](../../apps/web/src/openblock.ts:100) `cppKey()` 对完整 Mind+ Uno/FireBeetle 上传页开启纯 C3；[openblock.ts:356](../../apps/web/src/openblock.ts:356) 将成功结果注入 `HardwareSource.cppProgram`；[hardware-controller.ts:510](../../apps/web/src/hardware-controller.ts:510) 因该字段直接 `engine.target → createCppWork → engine.run`；[engine/client.ts:28](../../apps/web/src/engine/client.ts:28) 固定 `/engine/v1`，404 转为“请更新本机服务”。因此即使真实 Uno 闪灯/气体样本只生成一个 Arduino.h sketch，也会在 `.15` 提交正常构建之前失败。手动稿、普通 OB/Scratch 若没有 cppProgram，仍走原 `/builds`。`native-hardware` 本身健康/串口桥不要求 engine namespace。

建议将**纯网页代码生成**与**提交编译的通道**拆开，保持原 UI/点击入口：

1. 普通稿与已生成的单 sketch、只有 Arduino core 的 C3 稿，统一使用 `.15` 已有严格 `/builds` body `{deviceId,profileId,code,moduleIds,libraries?}`。未知字段不得混入；不再先探测或调用 `/engine/v1/v2`，也不要求升级 Link。`sourceOnly` 模块仍排除本机 moduleIds。
2. 新增小型内部捕获记录，保存原生成结果、完整文件/依赖摘要、documentId/editVersion/page/revision、board/profile、实际提交 UTF8 code SHA 和所选端口。提交前、构建完成后分别检查当前捕获；读取的真实成功 job/sourceHash/buildId 再交原 `/uploads`。不使用 `.16` EngineTarget/Work/schema 来验证 `.15`；不把 IR.board.profileId 改成其它 SDK ID。
3. 多文件或 DFString/SimpleList 等依赖不能只取 entry 文件成功提交。`.15` 的 `libraries` 是已有受控 `{name,version}` 引用，不能塞 source bundle、原 `.o`、任意 URL、命令或路径；没有已核索引供应的库不能捏造名称/版本。IDE 侧受审源码归并或 IDE 编译服务/交接方案需根另冻；在其闭合前，明确报具体依赖，保留可编辑/保存与其它已闭合项目，不漏代码冒成功。
4. 当前一键链 [hardware-controller.ts:523–558](../../apps/web/src/hardware-controller.ts:523) 的变更校验、真实 OS port 重查、只释放自己 session、等待关闭、正常上传、确认终态后恢复原端口/options 保留。明确失败与提交未知分开；未知时不恢复串口抢占任务，也不重复提交。用户手动 override 和已确认 local port 映射沿现逻辑，不猜 VID/PID。

优先正例为现有真实 `模拟气体传感器.mp/.mpext` 与真实 `community-uno-blink.mp`：已知语义分别为 MQ2/PIN36/空阈值但 CPP>=0/两次 ADC，以及 D13 pinMode+HIGH/LOW+500ms。后者是已取得的社区原件，不能称官方样本；根若新增官方 Uno 正例另登记。首轮验证导入显示、字段编辑、普通/完整保存重开、.15 假 HTTP 一次 build/upload/释放恢复；真实编译与实体烧录分开授权验收。官方 QR/K10 原件的未知设备不删块假成功。

## 保留 UI 的目录与加载设计

沿现 [library.ts](../../apps/web/src/extensions/library.ts:19) 原生 Library、分类/搜索/已加载/当前模式/主控兼容筛选及卡片尺寸；沿 [adapter.ts](../../apps/web/src/extensions/adapter.ts:278) 与 `ToolboxPresentation` 完成真实注册。顶栏、代码区、项目抽屉和连接操作位置不新增平行页面。

建议新增**内部受审网页目录**，经根冻结后再实现，投影到现 `ModuleEntry`/ControllerOption。每项记录：

- 本站稳定 ID、类型（board/module/stage/feature）、显示消息/图像与分类；原包的精确 ID/版本/内容 SHA、注册 key、namespace 及根 captureRef。
- 逐模式、逐板版本的支持条件；exact opcode/字段/输入/输出/动态菜单/mutation/hat 调度/monitor ABI；依赖项按确切身份列出，不作通用点号替换或大小写猜测。
- 采用的实现：已有原生定义+非 no-op primitive／原生成器，或本站受信外部定义+runtime/生成器；独立的资源与依赖计划 ID。来源身份和宿主编译目标为两个事实。
- 分项证据状态：目录已核、定义可加载、编辑可用、实时运行可用、代码生成可用、工具链可用、部署可用。每项带原因/证据，不压成单个 downloaded/ready 布尔。

统一数据分三层，而非为两模式各复制一套 catalog/renderer：

```ts
// 仅内部设计形状；不是新 HTTP/iframe 协议。
type Mode = 'upload' | 'realtime';
type PackageKind = 'controller' | 'module' | 'stage';
type SourceKey = {mode:Mode;kind:PackageKind;author:string;id:string};
type PackageVariant = {
  source:SourceKey & {version:string;catalogSha256:string;entrySha256:string};
  metadata: unknown; // 原字段原值保全，落地时依真实字段定义闭合类型
  evidenceRef:string;
  reviewedImplementationId:string|null;
};
type CatalogSnapshot = {
  sourceFiles:{url:string;sha256:string;evidenceRef:string}[];
  entries:{key:SourceKey;variants:PackageVariant[]}[];
  selectorProof:{id:string;sourceSha256:string}|null;
};
```

第一层保全完整多版本原件（110/801/39/109及filter/tags），不预删缺平台字段。第二层按 SourceKey 分组并引用精确受审实现；`compatibilityId`、注册namespace、本站localId、源版和宿主Profile分别存，不互当身份。第三层在当前 mode/board/sourceVersion/locale/filters 下投影为现卡片，显示实际原消息/图/版本/分类，loaded 由实际当前注册对象决定。`selectorProof` 由后端核网页默认版本、分组、平台缺省和支持范围后填；未知时不自造 latest/semverMax 或简单 web 过滤。常规浏览一组包对应一张卡，版本变体保全；原网页选版控件目前只观察到版本和down图标，交互行为待根证据，不擅自新增工具栏/配置页面。

现已加载文档按保存的精确版本解包和恢复；重新读目录不能自动升级已用包。显式换版沿 existing adapter transaction 做备份、兼容预检、加载、全图恢复确认后提交；旧选择不先改。当前 sourceOnly/C3 仅有的适配范围不能当新376项的默认实现，`reviewedImplementationId=null` 的目录内容仍必须后续补闭包，不能靠加卡片宣称完成。

目录本身不执行源码。版本和模式是身份的一部分，`supportDevices` 对源板包版本的范围与本站宿主 Profile 分开；原 compatibilityId 只是有来源的映射证据，仍需精确 ABI。优先复用原 VM/Blockly 已证等价 ABI；缺块在 `vendor/extensions/<id>/` 增站内固定 definitions/toolbox/translations/generator 或外部运行类，经现注册接缝加载。不得修改 VM/Blockly 工厂、全局换源引擎或执行项目自带 JS。只取网页合法已审资源并保留许可/出处；未知包先保留来源与 raw，待审后开放运行。

[BuiltinResources](../../apps/web/src/extensions/builtin-resources.ts:10) 已用 integration SHA 固定整页、失败可重试且禁止混代；将现手写 loader/prepare 白名单由同一受审目录生成，入口仍静态固定，不接受项目 URL import。按需加载所需模块及完整依赖，不预下载全部目录。加载事务保留现备份、预检、注册完成验证、finally 还原与失败回滚。blocks 注册存在不等于 primitive/生成器存在；重开时先准备全部已声明定义，再重建工作区，避免未知块丢失。

未知/离线/旧 catalog 不装作资源 missing；仅当前实例新鲜证据明确缺资源时显示可下载状态。模块源码资源就绪、板工具链就绪、当前项目选中是三事实；复用现卡片反馈/作业状态，不增加顶部下载框。错误需区分模块下载、依赖未供应、Link 不在线、编译诊断及端口操作，不能用“重选主控”覆盖所有失败。

## 两模式、文件与工程状态

两地址是证据入口，不直接复制两套编辑器：本站继续一个 VM/原 GUI，`ModeController` 和外部 adapter 管理 realtime/upload。模式按钮前置条件、原生拒绝回报、硬件 busy、主控/明确端口/Profile/options/session 保持，以及 new-only upload 一帽/realtime 零帽均沿已发布语义。项目加载/导入不误用交互模式守卫，不自动连接、编译、准备资源或运行项目。

新模块 realtime 闭包必须含实际外部运行方法、返回/异步/事件调度和已核硬件协议；upload 闭包必须含实际生成器、变量/列表/过程/类型和初始化、副作用求值次数、库与板菜单。两模式不能互相冒充。联网/摄像/音频扩展沿实际浏览器权限和用户手势，不因静态目录存在就标网络/外设实测通过。

沿 C1 的 source/canonical/package/media/typed 表保全、活动页切换事务及旧 1.0/1.1 读取；网页项目新格式只有根实物证明后新增 family/adapter 身份。保留原 ID/边/变量作用域/过程 mutation/资源闭包，未知项在 LOAD 前失败，不能删除未知块后加载。更新映射使用新不可变定义集，不重写已发历史身份。128MiB 包、256MiB 展开、5MiB projectJSON 与取消/回滚沿现限制。

含 Python/MicroPython 的原文件仍保全非活动 raw 页；不新增 Python 编辑/运行入口，也不转成 C++ 或伪空页。网页引用若只显示两种模式，按这两种模式核真实功能，不从桌面版自动扩回其它引擎。

## IDE 环境组织与 Link .15 的边界

IDE 侧负责已审模块/资源/库与工具链计划的目录、供应、状态和部署组织。先消费 `.15` 已有健康、端口、串口会话、正常构建/上传/取消能力；不新增 EngineHost/B2、桌面 SDK、Python 宿主或任意命令接口。缺环境的具体实现位置（IDE 服务端／前端受控工具）由根结合真实网页协议和后端方案冻结，前端仅保留 compile/prepare/transport 接缝，不先写虚构 API。

关键限制：现 `.15` `/uploads` 只接受它自己保存的成功 buildId；IDE 云构建的 HEX/BIN 不能包装成这种 ID。更多网页板的固件交接若使用原 Link 已有协议，须根证明 `.15` 的实际入口、身份和参数后适配；若缺该能力，另审浏览器/IDE 侧可用路径，不扩大 Link，也不把“工具链可下载”写成“此板已可烧录”。保留全量待办，未闭合项有明确责任和证据缺口，不以当前 5 Profile 结项。

## 实施顺序与主控冻结输入

1. 先闭合回退基线的导入与 `.15` 正常编译上传通道，保留全输入校验和一键流程；不混入旧 sensor/sink 候选。
2. 根网页捕获落盘后，分别产 upload/realtime 的功能、主控、模块/舞台全量 ledger：源身份→本站实现→缺定义/运行/生成/资源/传输哪一层。记录真实加载条件，版本/模式重复分别存变体，不用静态 opcode 数量声称兼容。
3. 逐可验证闭包补受审目录和外部实现，原生可复用项先复用；每批必须可编辑、字段/菜单真实、生成/执行与保存重开相符。其余模块继续 ledger，不批量放行未知前缀。
4. 工具链由 IDE 侧组织的契约、原 Link .15 传输接口、网页项目样本及运行依赖确定后再冻结对应提交适配；不向 Link 加回已停止的 namespace。

根已提供两模式目录场景及四目录正文；剩余需确认：真实 selector/缺省平台与版本策略、每包源码注册图/ABI、原项目保存格式、`.15` 已有桥接真实协议、IDE 编译/资源部署承载点及受控产物交接。上述是本轮待定接口，不阻碍先做现有真实导入正例和 `.15` 基础通道；本提案不自行批准新公共 API。当前只读完成，没有执行新的测试或修改产品。
