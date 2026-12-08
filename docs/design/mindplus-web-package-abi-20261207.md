# Mind+ 网页独立包：最小通用 ABI 候选

2026-12-07，供主控冻结后实施。只读 source/AST 证据与候选类型；不改原 VM/Blockly、不执行原 factory/eval、不新增 native 宿主。固定数据包已独立冻结，本文后续修改不影响其源码清单。

## 1. 可立即实施的接缝

采用一条通用链路，避免逐 opcode 猜对应积木：

`固定 main/config SHA → 该包独立 realm 的真实导出构造器 → new C(runtimeWrapper, instanceId) → getInfo/动态菜单 → 原 provider receiver → generate(collector,block,parameter) 或 realtime(args,util,realBlockInfo)`。

先实施可信包转换/载入器、runtimeWrapper、定义投影、两类方法 dispatcher；C++ 使用**独立的当前网页 collector ABI**，不直接把旧桌面 SourceContext 填入同名参数。第一批以 Uno/FireBeetle-E 纯定义、串口/IO 生成和 DFR0027 event/HAT 验证框架，之后所有包沿同一框架逐项闭合，不以第一批作为全目录完成。

配套类型为 `mindplus-web-package-abi-20261207.d.ts`。这是外部 JS 组件接口候选，不是公共项目 DTO 或新的本机 HTTP 协议。

## 2. 来源与全目录 ledger

输入为根已采集的 `.runtime/mindplus-web-20261207/package-sources/PLAN.json + RESULT.json`。所有 928 config/main 均有实际 HTTP 200、bytes/SHA；研究数值最新版本只决定本轮审计输入，不替代产品 selector 或旧项目固定版本。

本分支 `.runtime/mindplus-web-backend-20261207/`：

- `package-abi-inventory.json`：464 个包的入口、私有模块表、方法原 span/SHA、constructor provider 绑定与声明候选。SHA `7338fc4bf3ce460f79ea95833d51655804d2bed8cef315edca2fc864d8b5bd54`。
- `package-abi-ledger.json`：464 行与产品 source-lock 的 main/config SHA 精确关联；每行保留 getInfo、provider、设备 getter、声明、未决状态。SHA `d5d42246e08338c7eb4ed73bbddb654a740bce1bab750312a53b03b379401f5e`。
- `web-contract-evidence.json`：当前网页 C++ Xc 的 58 个方法、原始 span/SHA/文本，与原 OpenBlock source map 取出的三个真实源文件。SHA `4678fc992a866c09f6cd5d8a4ddbe0e2994a5b21896f6364783c93c9b3e961e1`。
- `module-evidence.json`：网页 outer realm 模块真实 AST 位置，包括 wrapper 575、扩展管理器与序列化。upload 为 webpackJsonparduino-gui，realtime 为 webpackJsonpmind-gui；包内数字表属于各自独立 realm，不能跨包匹配同数字。

464 个 main 结构分为 450 数字数组表、14 路径对象表。后者的 factory 含字面量 eval，审计仅取字符串字面值并用 TS 再解析；`abi-decoded/` 保存解码文本，provenance 同时记录原 literal span 和 decoded SHA。**没有执行 eval。** 399 个上传入口发现 getCodePrimitives，65 个实时入口发现 getPrimitives，均能从返回成员直接追到构造 provider 的私有模块。它们是 source 绑定证据，不是功能 PASS。

ledger 的 `declaredSlotFirstParameterCalls` 仅是静态调用候选，不把辅助函数的第一个形参无条件认作 collector。所有包仍标 not-executed、资源树未锁及 native/协议未验。4 个上传设备入口的 getDevice 不在本次直接 descriptor 提取内（TelloESP32、ROB0116、EDU0047、ROBT0137），必须继续查继承/包装，不能补空 getDevice 或因此删整个设备。其它 async 包装 method slots 也不能仅凭当前 function-value descriptor 清单冒充已枚举全部可调用函数。

## 3. 独立包 bootstrap 与构造器

四个已细核样本：

| 包 | main SHA | 私有入口 → provider |
| --- | --- | --- |
| upload Uno 0.0.7 | `9a4d36443ae75d929f8d9e30dcd56a38b17a48cfbd85442887753db524f283b6` | entry 5；arduinoFuncs→14，device→18 |
| upload FireBeetle-E 0.0.7 | `c762c960e9d9ebc81c8832c1e62adb2b538a199f85f3d7a0eaec7510f176f4ae` | entry 5；arduinoFuncs→14，device→20 |
| upload DFR0027 0.0.3 | `6fbf2fa1c1a301f527aac455eb808843f685ae11a09370d4818cfa1061bfb6c8` | entry 6；arduinoFuncs→12 |
| realtime Uno 0.0.3 | `be180caa01e804213948449beee57c2dcd5f47d60a2c43d10276e2f0c06015ee` | entry 22；onlineFuncs→26，device→44 |

原包 `module.exports` 是 webpack bootstrap 立即返回的导出对象（default 为构造器）；helper、翻译、SVG、协议类及生成方法共用本包闭包。不能只截单个方法后丢掉 constructor、静态 helper、descriptor 和模块级状态。

实现建议：构建期对已锁源码产生受审 ESM factory；模块载入时只注册 factory，不隐式构造设备。每个文档/活动页 generation 独立 realm cache 与 provider 实例，不把 source 的模块级串口/缓存带到其它项目。保留原 CommonJS require 图、exports/default、descriptor、函数名与 receiver。全包依赖不等于所有全局环境依赖都已具备，DOM/AI/网络等能力按 ledger 继续闭合。

14 个字面量 eval 包采用构建期静态解码转换：仅接受已证明“factory 唯一主体是单个 eval(字符串字面值)”的受审形式；解析得到的 body 保留相同 module/exports/require 参数与作用域，明确核 strict、this、局部变量及闭包，逐 literal 原 span/解码 SHA/变换后 SHA 留证。多 eval、动态 eval/Function、外部非锁源均拒绝转换，不能在浏览器临时 eval 来填完成度。转换后执行仍是后续受控测试，不是此次静态分析已执行。

## 4. runtimeWrapper 与阶段门

upload main outer **575，offset 5315460**：真实 wrapper 枚举 on/once/off/emit/removeListener、目标/舞台/renderer/ioDevices、startHats/extensionStartHats、getDevice/getCurrentDeviceId、getBoardPinsByType、createSerial、getFS/getChildProcess、路径/平台/消息/AI 等成员。原 wrapper 另给 `deviceManager.getCurrentDeviceId`，constructor 保持原 runtime constructor。方法保留 base runtime receiver，属性用 getter/setter。

**版本门比较的是包声明的 `config.meta.runtimeVersion`（缺省 0.0.1）与该 API 的 introduced 版本**，不只是 host 版本。getBoardPinsByType/message/isSupportLink 为 0.0.2，其余多数 0.0.1；原拼写 isSurrportLink 也须按源保留，不自动把所有 typo 合并。wrapper 上能列出函数不代表本站已经有此能力。

最小端口分组：

- 定义与菜单：locale、消息、源 device ID、原 device.getPins 与网页原 getBoardPinsByType 的特征过滤。源板身份与 CCraft host profile 分开；不能拿官方 ESP32 profile 冒充掌控板 P/Y 菜单。
- VM：使用原 VM 的现有 targets/target、事件与 util；缺失方法通过外部 facade 实现或明确诊断，不新增 VM 源码/工厂补丁。
- native/实时：只有根批准的轻量文件/下载/子进程/串口桥接 ports；native 精确 wire 协议待根冻结。定义、导入、保存阶段不自动 open/下载/烧录/执行。构造 serial facade 仅可建立被动对象，真正操作须由阶段与用户动作授权。缺能力不补空函数。
- AI/音视频/网络/窗口/设备专用能力：先明确 capability 未闭合，原项目与定义记录保留，不静默降级成普通数字 IO。

原包 getInfo 不是因名字就必然纯；constructor、动态菜单可能访问宿主。因此先闭合受控样本的只读端口再执行；其它包按照 ledger 的依赖状态开放，不能一次性暴露 window/Node 或把 require 缺项改成 `{}`。

## 5. getInfo、菜单及原 OpenBlock 差异

网页扩展管理器 loadExternalExtension（upload main 约 6448212）实际 `new (exports.default || exports)(runtimeWrapper(runtime,config), fullResourceId)`；getInfo 单对象或数组都支持，网页注入完整版本化 id、categoryId，并过滤 false blocks；调用 setLocale 后注册。

原 OpenBlock 依据固定 GUI source map：extension-manager source index 1540 SHA `3c56d006d1d26a787f45c7eb433a8c27fdf9987c1528235cf31695222efa4f63`；runtime index 944 SHA `66e971ee53377a23b466450fa30bb1f1e48356fec0a0ce58a5646e7346703417`。这是真实原包源码，不是猜当前运行对象：

| 差异 | 最小外部适配 |
| --- | --- |
| OpenBlock 要 getInfo 类别数组；category.id 仅 alphanumeric，原 web 可完整 dev-/ext-版本化 ID | 包装数组，按 source mode/resourceId/mainSha/categoryIndex 生成确定性安全 category ID；保存双向 opcode 表。原 ID/版本继续在 raw/sidecar，不改源包元信息 |
| 原 OpenBlock 注册使用 EXTENSION_ID/DEVICE_ID 和既有 service 注册路径；原 web 按 injected id 注册 | 用外部 proxy extension 对象，经现有注册口登记；不追加 VM 数字模块、不改 builtin factory |
| OpenBlock 调 serviceObject[func]；不会自动使用 getPrimitives/getCodePrimitives | proxy 方法转发到原 provider，显式 `.apply(provider, ...)`；C++ generator 单独登记在外部 source registry |
| 原 web 的 group/submenuId/placeInMore/inputsInline/custom fields 与 EVENTHEADINNER 等扩展元信息 | 定义投影逐字段保留，基本 COMMAND/REPORTER/BOOLEAN/HAT 走已有类型；分组/子菜单/特殊 field/mutation 由外部 blocks/toolbox port 显式实现，未实现不丢字段后声称支持 |
| mutation/isDynamic | 原 realBlockInfo 取 mutation.blockInfo 的条件保留；不通过 schema 简化抹掉 mutation |

不要依据字符串拼接猜最终 canonical opcode；注册后返回实际 canonical↔source 表，碰撞检查包含 mode/resourceId/version/mainSha/categoryIndex/localOpcode。使用新 web adapter/definition-set 身份，**不重定义已发布 1.0/1.1 迁移规则**。源 getInfo 表内 func/codeFunc 与 menu string callback 都按原对象方法/receiver 解析；类别索引、菜单默认值及 field/argument 类型不得换成同名近似值。

AST 中有 4646 个含字面量 opcode 的对象，但 BUTTON/SUBMENU/分组等未必带 opcode，dynamic getter 也未必字面量；该数字不是块或功能分母。声明对象与原函数 span 已在 ledger，定义执行和投影测试仍需真实受控调用。

## 6. 生成方法 receiver、参数与网页 collector

原网页 `_prepareBlockInfo` 选 `codeFunc || opcode`，取 `packageObject.getCodePrimitives()[method]` 并 bind 到该 provider。上传 blockToCode（main **14487372**）调用 `(collector, block, getParameter(block))`，不是 `(args,util)`，不能 bind 到 packageObject 或丢内部 helper 状态。

原 `getParameter`（**14490292**，SHA `1aee96b7262af9f91bd190fed8d844ce572f201079809c1c4a410f961dcd0f65`）：

- input 初始化 code 空、parType/codeType undefined；单 Boolean check 的未连接值为 false/bool/number；保留 checkType=dfCheck_。
- 连接 reporter 时 parType 是**源 shadow/block type**，code 是按 ORDER_UNARY_POSTFIX 生成的值，codeType=typeof code。
- fields 是 code=原 field value、parType=menu、codeType=typeof value；同名后写覆盖行为保留。不能把所有值预先 String()、填0或使用 canonical shadow type 替代源 type。

Blockly 本体不必换：用外部 BlockLike facade 返回源 type、原字段及实际连接，或纯 graph walker 构建等价 facade。值优先级、单次求值、空文本状态、过程/变量绑定均在这层核；不能假造空 Blockly workspace 冒称真实 GUI 已通过。

### 不能直接复用旧桌面 SourceContext 的实证

当前网页 **Xc extends 原 Blockly.Generator**（main 14483364）有独立状态表/优先级和返回语义：

| 当前网页方法 | 实际语义 |
| --- | --- |
| addInclude(id,filename?) | 系统 include 或带引号 filename；原存储规则保留 |
| addObject(id,code,coverage?) | 第二参数是完整对象声明；按是否含分号补分号；与旧 `(id,type,code,coverage)` 不同 |
| addSetup(id,code,priority=0,coverage=false) | 保存 `{id,code,priority}`；coverage 可覆盖但保持槽位，不能把 priority=9 当 boolean |
| addFunction(fullDefinition,coverage=false) | 从完整 C++ 文本解析名字并去重，不是旧多参 function table API |
| addConst(name,type,value,isArray=true,coverage=false) | 清理/去重常量值并返回实际名字，不可改成旧 addConstant |
| addCode/addEvent/addConstant/addSetupMain/addSetupMainTop/addSetupTop/pushArray/getArray | 原网页明确抛 deprecated；不得用旧 collector 的可工作同名函数悄悄改变源语义 |

生成器返回代码或 `[code,order]`；原调用还有 falsy→空串、expression 括号/注释处理。main `_start` HAT 与其它 HAT 分路：`Ol`（14469421）以 `_start` 后缀识别主启动；主链到第一个 control_forever 前进 setup、其子链进 loop；非主 HAT 的返回文本作函数声明头，由 walker 收其 next 链，finish 拼事件函数。不是通过已废弃 addEvent，也不是把 HAT 当 boolean runtime 触发。

DFR0027.whenVibration（包 source 27674，SHA `16af10250842544d001c805a4e1dcf85c3fed2e4033aa9e14be3027f7219da04`）真实返回 `void shakeEvent…()` 并注册库对象/setup；其下游必须进该函数体。Uno serial_send（34032，SHA `95ba2dd8641e697be80e3f2968571094af00eded689e653f121c3da2515c8b0f`）默认 addSetup Serial.begin(9600), priority 9；set_serial（36163）用 coverage=true 写空 setup 并直接返回用户指定的 Serial.begin。pinMode 同样清理默认 setup 后返回显式 pinMode。这个覆盖顺序若套旧 API 会改变程序。

建议新建 WebCppContext（外部组件、独立版本）承接真实 Xc 的 58 方法与所需纯核心/shadow/helper；将 Blockly 基类/Intl/app runtime 依赖作为受控端口。已有旧 SourceContext 只可在逐项语义核等后作为内部实现，不能强转类型或只补同名接口。原网页基础 data/control/operator/procedures 有板 provider 覆盖后再回退 `hc` 的顺序；这些纯核心表与 shadowToCode 也须固定来源提取，不得拿旧 ASAR 63 方法默认等价。

此批最小验证先用无控制分支的真实 Uno IO/串口图，以及 DFR0027 HAT→实际函数体，覆盖 collector 顺序/return/receiver/每代隔离，再逐项补控制、变量、过程及全部特殊元信息。native 依赖仍未解析时可以有明确预览，但不能报告编译成功。

## 7. 实时 provider 与串口协议宿主

网页 getPrimitives provider 的方法收到 `(args, util, realBlockInfo)`；源码中的 helper 会把 util 向下传递并调用 yield，或返回 Promise。外部 proxy 需保持 Promise/错误与 util 的真实 VM 语义，不把未连接返回 undefined 解释成数值0。

realtime Uno provider26 的 arduino_read_analog（59437）调用内部 board.analogRead；设备经 Firmata 使用 pins 的 analogChannel，并检查 serialWriteIsAvailable，不可映射成串口终端一行文本。设备44.openSerial（128655 附近）调用 **`runtime.createSerial(path,{baudRate})`**，马上订阅 open/error；closeSerial 用 callback close；Firmata 以返回的串口对象作为字节 transport。shape 是 EventEmitter/字节流，不是 Web Serial reader，也不是任意 JSON RPC。适配层必须处理订阅时序、binary write/drain/close/error、request 丢失/断线与 owner 释放，wire API 由 Native 主控定。

真实 connect/shake 方法部分是 async 包装 descriptor，不能因简单 function-value inventory 未计入就补空实现。握手确认固件名/版本，有不匹配错误；网页 connect 失败可能烧匹配固件再连接的原分支已另留证，但本框架**不因导入/菜单/定义构造自动烧录**。固件与操作权限由主控显式流程决定。UI、Link轻量职责及原串口互斥不变。

## 8. 保存/导出 shape：当前网页，不冒桌面样本

upload main outer **265 serialize，offset 4148981**：

- 目标经当前序列化器生成 targets；monitors 单独输出。
- 收集块用到的扩展身份到 Set；选中设备即使无设备块，也补 **`getCurrentDeviceId() + '@' + getCurrentDeviceVersion()`** 到 extensions。没有单独输出顶层 device 字段；不能套旧桌面 pageInfo.isBoard/device 的字段推断。
- 有 getCustomCode 时输出 code；projectAssetManager 输出 assets `{name,assetId,md5ext,blockId}`。
- meta 为 `{semver:'3.0.0',vm:<该网页VM依赖version>,origin?:...,refactorVersion:true,agent:<UA或none>}`。
- 外层 707 saveProjectSb3（约6423k）把 project.json、config.json(appInfo.id=runtime.codeMode、version=VM构造时的version)、素材及项目资产写入 ZIP；mime 仍 application/x.scratch.sb3，当前默认后缀 mpcode。不是把原多页 MP 整体嵌套保存。

四个实际 config 样本使用 **isDevice**，不是旧桌面包 isBoard。设备/模块的目录身份是完整 `dev-/ext-author-id@version`，运行 provider 的当前源 deviceId 则不带版本；两者不能混同。C1 当前只凭 isBoard 保留包成员的条件，不能据此跳过新 web 包；应按新 adapter 的明确 config shape 保全 raw/config/main/资源表，并仍禁止执行用户归档嵌入代码。服务器可信固定 main 的执行许可与项目内 raw 字节保全是两个边界。

### 主控真实浏览器导出/打开补证

根已用原网页实际保存下载，并通过真实 filechooser 打开。原始字节与观察来源在 `.runtime/mindplus-web-20261207/browser-exports/source.json`；本分支独立核 SHA、只读 ZIP 后将字段汇总于 `.runtime/mindplus-web-backend-20261207/browser-export-shape.json`，没有运行目标。

| 原下载文件 | bytes / SHA256 | 实际根字段 |
| --- | --- | --- |
| upload-empty.mpcode | 2000 / `bfb9acc4340ff70f81410029d22e6feed8582ea8dc69a7f36c01e14514f9b370` | targets, monitors, extensions, code, assets, meta |
| realtime-empty.mpcode | 167875 / `e9d0dbfd19e8670e68c6ce047e549b9bd6e7eeb3211c67ccd61ca31a42ee24e3` | targets, monitors, extensions, assets, meta；没有 code |

两者 config.appInfo.version 实际为 **0.1.0**，id 分别 upload/realtime；meta.vm 实际 **1.5.76**、semver=3.0.0、refactorVersion=true。它们与 Link 2.0.7、扩展 runtimeVersion 0.0.1/0.0.2 是四个不同版本事实，不能通用比较。extensions/assets 均为空；因此实际样本尚不验证有控制器/模块的导出，精确版进入 extensions 的结论目前由上述 serialize 源链证明。

upload 的单 Stage 目标还带独立 strings 表（默认未引用字符串）；realtime 为 Stage+Mind+ 角色、均无块。保存 target 的 strings、variables、lists、broadcasts 各表不能相互吞并；默认未引用字符串不应成为无关项目的拒绝理由。

根观察：upload 保存后改标题，再直接打开该文件，标题复原，无模式选择或 JS dialog；realtime 打开同一 upload 文件出现模式不匹配 toast，标题/URL 保持。此真实观察与静态预检吻合，不代表有控制器工程、全部 opcode 或 native 行为已验。

本站保存仍以 C1 整文档事务保全全部原页/资源/固定版；canonical 投影另记新 adapter 身份，不改已发 1.0/1.1。导出回原网页是否完全可逆尚需逐项映射，不以保全 ZIP 就声称全逆转。静态派生 fixture 仍必须标 derived，不替代以上真实产物。

## 9. 冻结建议与第一组验收

先冻结 typed factory/handle、定义 projection/opcode registry、web collector 三接口，原生桥接协议只引用 Native 主控版本。三个 owner 独立：source realm 持有原闭包，文档 generation 持有 collector，已有串口/CLI owner 持有真正端口与作业。

必要受控验收：固定包 main/config 校验及跨包同模块ID隔离；四样本真实 constructor/getInfo/menu 与 provider receiver；两个 generation 之间的默认串口/setup/state 不共享；priority9/coverage/函数header+body；未知 metadata/缺原资源/缺 capability 完整拒绝；realtime args/util/Promise 和 fake binary transport 时序。原 GUI/VM 集成、真实代码编译及实体测试另有独立证据后才能标可用。全464 ledger 持续保留未决项，不能从“加载框架可工作”升级成全功能PASS。
