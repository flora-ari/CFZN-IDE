# 三原生传感器模块接入 SourceContext sink：前端提案

2026-12-07。只读设计；当前 C3 revision 3 的 33 产品文件、定义集、组件及 `073659` 认证包保持冻结。本文不把三条 driver 的生成或编译结果当作页面功能完成。依据主控 [sink 契约](mindplus-cpp-sink-bridge-contract-20261207.md)、[三条绑定](mindplus-cpp-sink-first-bindings-20261207.json)；组件候选位于 `.runtime/mindplus-cpp-sink-candidate-20261207/`，只有主控接收并提升其 9 文件、产生新 verification 后才消费产品包，网页不直接导入该候选目录。

## 原件与当前差距

原 ASAR SHA `48c783ff8b907f98728179b9abf8311b5e4d05db7a570165101147f9b0ee1f59`；renderer SHA `8474711b476369ea3b3ceec5e51df9f40930b88b40704f48632a22d50c2cb213`。三条 `getInfo`、loader/constructor、原 C++ 方法及板/语言菜单的 join 见绑定 JSON，不能用同名 analogRead 推导整库兼容。

| 原 namespace / 本站卡片 ID | 唯一开放 canonical opcode | 原定义与文案来源 | 本批 ABI |
| --- | --- | --- | --- |
| `dfr0022` | `dfr0022_readGrayscale` | VM chunk `2c2db2a91749ed26981d`，unit `145507996385bcb55dc8`，getInfo UTF16 14473；原 zh-CN 名称“模拟灰度传感器” | Uno / C++；PIN 字段 A0–A5；reporter |
| `sen0114` | `sen0114_readMoisture` | VM chunk `ea2dbd36a6b2048ef43b`，unit `cba0342339c72c6c1381`，getInfo 15061；“土壤湿度传感器” | 同上 |
| `dfr0076` | `dfr0076_readFlameSensor` | VM chunk `aa94661e32e213e457dd`，unit `d7649ba1093d26288185`，getInfo 14473；“火焰传感器” | 同上 |

原 `ArgumentType.STRING + onlyField:true`，不是可插表达式的引脚输入；原 Uno 菜单模块 19→245→264 含 A0–A7，本批绑定只授权宿主 `uno-avr` 的 A0–A5。原 `specials=null` 经 module230 规则可见，不等于已验证所有板和语言。原 reporter 的 `dfOutput` 为 C++ `UINT32_T`；C3 carrier 为 `number`，保留此来源区别，不伪称原类型为 float，不人为给输出包一层 cast。原方法通过 `addCode([analogRead(PIN),0])` 发出，无额外库，仅 Arduino.h/core。

原 renderer 的 `_convertForScratchBlocks` 在 UTF16 **6934264** 附近以 `categoryInfo.id + '.' + blockInfo.opcode` 形成旧格式积木名，故三条精确 legacy 名是 `dfr0022.readGrayscale`、`sen0114.readMoisture`、`dfr0076.readFlameSensor`。它们不是任意点号替换规则。现 250 例程索引 `examples.json.opcodePages` **没有这三条**；后续测试必须把组合 MP 标为 derived，不冒充原始例程。未知 2.x 版本化扩展 ID 不据 namespace 猜版本或自动放行。

图像已证来源是以上 unit 内静态 `menuIconURI` / `blockIconURI`，不执行构造器：三者共有 6109 B menu SVG，SHA `1072a785387051c0db31185a799f959a980d73429f5115b3fa564460329b0273`；灰度/火焰 block SVG 均为 3185 B / `3977a16bcdf27b3e4c4b6027b44ea1c98e05cd6cc05ccdf1ac007abb18e9c450`，土壤为 3626 B / `e61beaba9035dab66d5082675caac87ffd6847c3a4bc407ff79d487963123cad`。它们是原图标，不是独立卡片照片；未定位照片时不宣称已有。`dist/static/blockIcon/**/python/DFR0022.svg` 等属 Python 资产，不混作本批 C++ 身份。名称/简介原 zh-CN 消息在 renderer UTF16 27333740/27339265/27338837 附近，使用原消息语义并加 SKU 区分既有 `flameSensor`。提升时将已知图标原字节固定为本地资产并写 SOURCES/摘要，许可和来源沿已审原件如实保留，不套用本站旧扩展 MIT 声明。

## 最小页面与加载方案

沿现 C3 已冻范围，**先支持完整 C1 工程的 Uno 上传页**：导入有效 Uno 工程→模块库选择三原 namespace 卡→拖入 reporter→选择 A0–A5→接入串口/运算/变量→生产 Worker 生成→现 v1.16 Uno 编译。当前普通 OB/新建工程及手动稿保留原入口；不为本批伪造 Mind+ Source 或扩大普通 typed 文档格式。若主控要求普通新建也直接使用，需要另冻其持久格式/来源身份，本提案不暗中放开。

- 复用 [catalog.ts](../../apps/web/src/extensions/catalog.ts:19) 的 `ModuleEntry`：三独立 ID，`type:'sensor'`、`sourceOnly:true`、`codegen:'mindplus-c3'`、`supportDevice:['arduinoUno']`、`blockModes:['upload']`，每卡仅对应一条 opcode。原生卡片宽高、过滤、搜索、已加载状态和操作保持。保留既有 `flameSensor`，不把不同 SKU 归档改成同一个 ID。
- 沿 [adapter.registerModule](../../apps/web/src/extensions/adapter.ts:278)、[BuiltinResources.prepare](../../apps/web/src/extensions/builtin-resources.ts:36)、`public/cfzn-extensions/module-loader.js`：增加三个静态 ID；像 `mindplusCppCore` 一样只有 blocks/toolbox/translations 和 assets，没有伪 Arduino generator。`prepare-openblock.mjs` 的固定 ID/输出种类同步，目录可用及整程序入口就绪才报告加载成功。代码不来自 MP/MPEXT，不根据项目 URL import。
- `vendor/extensions/{dfr0022,sen0114,dfr0076}/` 各一个小 reporter 定义及原 namespace 类别，使用固定 `field_dropdown PIN` 和 `output_number`，A0 为新拖入时明确写入的默认；导入缺 PIN、字段/输入冲突、任意表达式、A6/A7、错板/错模式仍失败。新增/复制/撤销及 C1 保存重开须用真实 GUI 验证。
- 沿 `moduleCatalog` 的现 C3 document guard，不让模块在普通旧项目里先“加载成功”再无生成入口。C1 手动稿仍由用户选择“自动生成”才进入 Worker；添加积木不改写手稿。
- “模块已加载”只表示本站定义/工具箱可用。模块点击不新增 SDK prepare/编译/串口操作；原先已获授权的当前板自动准备规则不撤销。SDK 状态仍在既有硬件/主控流程判断，不能把 `sourceOnly` 卡片显示成 SDK 已下载。

## 导入、图与唯一输出 owner

1. **导入**：在 [normalizeMindProject](../../apps/web/src/mindplus-project.ts:190) 现 board/extension/逐块预检中增加三条固定映射表。只在已识别 Uno C++ 来源、精确声明模块和 PIN ABI 全部通过时保留 ID/边/坐标，转换上述三个点号名为 canonical 下划线名，加入对应 `deviceExtensions`；不删未知块，不将别的 sensor 或 namespace 所有方法放行。标准 SB3/OB 原路径和媒体/大小/回滚保留。2.x 版本化包需额外实证别名，未有证据继续给具体未支持项。
2. **C1 保全**：原 package.sourceId/版本及 raw entries 原样保留；canonical 新添本站模块按现包登记记录其本站定义版本，不替原未声明版本填 `latest`。实际选择模块会改变编辑版本/快照；预览不保存、不增脏。模块移除仍检查真实引用，带块不能隐式卸载。
3. **同一受信规则表**：在现 `compat/cpp/` 增一小型三项绑定接缝，复用提升后的 `program/sensor-bindings.mjs` 的 `reviewedSensorEmittersV1`，供 `graph-to-ir.ts` 和 Worker 同用。图预检要求已声明对应模块、来源/宿主均 Uno、无 mutation/输入/额外字段且 PIN 精确合法；沿当前 `NodeLocation` 和 `c3:<opcode>:v1` 绑定。`MODULE_UNSUPPORTED` 白名单只加入三项，其他模块照实失败；同一 reporter 被两个消费者使用要逐边求值，不缓存 ADC。
4. **Worker 唯一 owner**：[cpp-program.ts](../../apps/web/src/workers/cpp-program.ts:10) 静态 import 提升后的 `context/program-sink.mjs` 和三条固定 emitter。当实际工程选用了这三种源模块之一时，唯一调用 `generateProgram(ir,{emitters:[已审boardEmitters,已选三条],sectionSinkFactory:sourceContextSinkFactoryV1})`；同次生成不再登记另一套 Sections、typed 变量或过程。无这三模块的现 C3 路径继续省略工厂，保持原默认行为/输出；传感器 emitter 无正确 owner 必须 `SOURCE_OWNER_REQUIRED`。工厂函数不跨桥、不反序列化、不由项目决定实现；每次生成新代，失败/过期结果沿当前序号与文档/页守卫丢弃。
5. **资源和 v1.16 Work**：三方法不需要新 native library/module ID。沿 `buildModuleIds` 排除 sourceOnly，沿现 [HardwareController](../../apps/web/src/hardware-controller.ts:508) / `createCppWork` 捕获完整文件、实际声明依赖、来源/类型/模块/SDK/profile 身份。仍用精确 `uno-avr`、`ccraft-arduino-cli-win-x64-v1` 和真实 `.16` buildId 接既有上传释放恢复；模块加载不提交任务。SourceContext 新增真正未供应 header 时明确 unresolved，不以这三例成功授权任意库。

## 身份、文件与验收冻结点

本批需主控先冻：①沿 C1 Uno 页范围；②只在三源模块选用时选入 sink；③三卡/三旧 dotted alias/六 PIN；④新的导入语义身份。尤其不能覆盖已发身份：保留原 import **1.0.0** 和即将发布的 **1.1.0 / `95c7a19da5ad845b5818980aa292e7432fed405d5901f724715193aa93a944a3`**。建议新增 import **1.2.0** 及新精确定义集；旧 canonical 可直接读取，raw-only 页实际新迁移才记新版本。`cpp-definition-set.mjs` 将历史 import manifest 作固定历史配方/摘要校验，不再拿旧 paths 对比当前实现后重写旧 SHA。graph ID/版本可维持现值，但定义集必须覆盖新绑定、三个 UI 模块及已提升 program/context/modules verification；`SnapshotParts` 的现固定 recipe 不加 wire 字段。

最小产品落点：`catalog.ts`、`adapter.ts`（复用现 codegen 分支，必要处才改）、`module-loader.js`、`prepare-openblock.mjs`、三组 vendor 资产、`mindplus-project.ts`、C1 migration identity、`compat/cpp` 三项接缝、`graph-to-ir.ts`、`workers/cpp-program.ts`、定义集脚本/新 manifest/SOURCES。不需要新 GUI factory hook、VM、HTTP 或 Link 变更。后端提升 program/context 的 9 文件由其原分支完成，前端不复制整个候选覆盖产品。

验收闭包：真实 App/C1 Uno 页选三原卡→各可编辑字段→串口内嵌/条件嵌套及两消费者读取→新增/移动/复制/撤销→完整 OB 重开，原 raw/变量/过程保全；实际 Worker 原方法 addCode 通道、唯一声明/setup、无重复 ADC，失败无半份文件。覆盖缺/错 PIN、A6/A7、错 namespace/board/mode、未加载模块、未知扩展、旧 1.0/1.1 读取和失效结果。最终把**实际 GUI 的 IR/程序/捕获/完整 Work**交 `.16` 精确 Uno Host 编译；源码组件、GUI、Host、实体烧录分开记。原件暂无三模块例程，derived MP 如实标记；原始 source method/ABI/图标来源保持可追溯。

## B2 v2：只列后续接缝

### 依赖映射必须可审阅，不能从头文件名推安装项

前端以后增加小型**受审映射数据**，不是新 wire schema：键至少区分 `logicalDependencyId + sourceABI/board + targetRuntimeId + targetProfileId`，记录受审的目标 resourceManifest/profileIdentity/resourcePlan 及供应方式。真实 ID/version/SHA/plan 必须来自 Native.17 最终固定 catalog 和 capabilities，经主控核对后写入映射；目前契约中的示例 ID 不是生产 ID。caps 有同名库也不能替代此 join。

| C3 逻辑需求 | 现 v1.16 路线 | B2 固定映射及 Work 处理 |
| --- | --- | --- |
| `DFString` | 已冻结五原文件中的 DFString source bundle，按现 Work 树摘要打包 | 找到**该 runtime、精确 profile/identity**对应的已审官方库 entry，逐项匹配其 `id/version/sha256/resourcePlanId/resourcePlanSha256`，只把已冻 v2 允许的 catalog dependency 字段发入 Work |
| `SimpleList` | 同上，SimpleList 的两文件 source bundle | 同一受审 join；不能因名称或 `#include <SimpleList.h>` 存在就推断任意 profile 的静态对象/库已就绪。跨 core/工具/宏的计划不可互换 |
| `dfrobotRandomSeed` | 现通用 CLI/core 缺少已审供应，保持 unresolved；无空 helper | 只在**固定 B2 profile/core 真实提供且源板语义匹配**时，映射为内部 `provided-by-profile-core` 证据，绑定 WMath/core/sourceSDK/配方身份。Work 不发伪 catalog 库或新增 source 类型；其供应身份由既有 profileIdentity/resourcePlan 和输入摘要覆盖。如果 Native 最终将它作为独立固定 catalog 计划交付，则另审精确 entry；不能自行二选一猜测 |

前端逻辑需求来自实际 `ProgramResult.dependencies`，不是扫描 `.ino` 的 include、代码出现 `dfstring`、大小写归一或 `name.contains`。每项必须有且只有一个匹配供应规则；缺映射、冲突、错 profile 或尚未供应均保留 unresolved。其它 `header:*`/未知库也不能去掉前缀后猜 ID。`DFString` 的类/库 ID 与代码实例名 `dfstring` 不混淆。

命中 catalog 供应规则后，还须在**当前实例/epoch**的 caps 中核 entry 的 runtime/profile/identity、三元组和计划身份；库 state 与 runtime/profile state 分别判断。显式 prepare 发送原契约的 `dependencies:[{id,version,sha256}]`，不传自由 URL/路径，不自行遍历 header 触发下载。Work 仍只使用已冻 `dependencies` 形状，库计划通过固定 catalog/identity 解析，不把上述内部映射属性塞进 v2 JSON。输入/提交与复用身份须覆盖实际库集合；无匹配不能复用旧 build。

### 生成来源与宿主选择分开

现普通 OpenBlock/手稿默认仍是 v1 五 Profile；原 Mind+ Uno/FireBeetle 的 B2 host 是另外一组经 Native 实测绑定的目标，不能把 `mp1-*` ID 填回现闭合 `IR.board.profileId` 或 `HardwareController.profileId` 冒充 v1 Profile。以后 UI target 状态应独立持有 namespace/runtime/profile/identity/plan，再由精确受审矩阵匹配捕获的源板/引脚 ABI；原 IR、C1 source/packages、sourceSnapshot 和迁移版本不因 host 选择被改板。标准/手写 C++ 选择 B2 也必须是显式动作，不根据代码中的 random/include 自动改引擎。

在 Native.17 完成生产冻结之前，本提案不固定 target selector、不填写假依赖 ID 或新 SHA、不修改现 `EngineTarget`/snapshot/Work schema。下列差异与依赖映射不阻挡前三模块的 v1.16 Uno 路线。

| 现前端 v1.16 | B2 v2 差异／以后需要改的接缝 |
| --- | --- |
| `engine/client.ts` 闭合两个 runtime / 五 Profile | 独立 `/engine/v2`、独立 token realm、B2-only runtime `mindplus-arduino-builder-win-x86-v1`；不能给 v1 塞第三 runtime/profile，也不能 v2 失败退 v1 |
| `EngineTarget` 以 v1 device/profile 身份提交 | 未来单列 host target，精确 profile/identity/boardId/resourcePlan；C3 source board/原 IR profile 不回填为 B2 target，不能拿普通 ESP32 冒 old esp32/掌控板 |
| Work schema1，deviceId / interactive | schema2 使用已冻字段，新增 resourcePlanSha256/boardId、去 deviceId/interactive；保留完整文件/input/submission 身份，不擅加 capturedIrSha/sourceBoard wire 字段 |
| toolchains 准备现五 Profile | B2 公共 host、基板、官方库三状态独立；prepare 显式 dependencies 身份数组，按确切 profile/catalog/plan，查询或导入不隐式拉库。库缺失在受理前失败，不把卡片加载当 ready |
| C++ success 的真实 legacy buildId 可交旧 `/uploads` | B2 只返回真实 buildRecord/artifacts，`legacyBuildId:null`；旧上传不得接此记录，前端不能显示可烧录。部署 adapter 另冻 |
| Link 健康 epoch、busy/release/cancel 现模型 | v1/v2 同一实例和唯一所有权/恢复协调；namespace 令牌/任务不混用。缺资源/未发布计划准确 unavailable，不能补零 SHA |

路线依据 [B2 契约](engine-host-b2-contract-20261207.md) 及 [官方库补充](engine-host-b2-dependencies-contract-20261207.md)。真正 target 选择与 v2 UI 等 Native.17 生产冻结后另做，不抢接候选，也不因原 Uno cache 的 NANO/eightanaloginputs 宏自动放开本批 A6/A7。
