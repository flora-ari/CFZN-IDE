# EngineHost B2 实施契约（主控冻结）

2026-12-07。主控已批准下列原Mind+ C++宿主提案实施，原稿32659B/SHA256 5e53244047e52cfd30b2792dd369cd228d793d1c932fb814487bd93bfa161494。本文件开头的决定优先于原文中“提案/待批准/候选”的历史措辞，其余具体数值、原件调用及边界保留。原件旁证位于 D:/CFZN/CCraft Link/docs/，含invocation/resource-readonly及对应evidence；它们是静态依据，不能当实际构建通过。

## 主控决定

1. 采用独立 /api/v1/hardware/engine/v2 和B2-only runtime，v1两runtime及旧build/upload/serial/toolchains响应保持。两个namespace共用调度、缓存事务和单个RecoveryCoordinator/HardwareOwnership；不能各自恢复各持租约，也不能绕过旧API fence。token互不通用，客户端容量64、受理记录512等全局资源限额跨两namespace计算，每客户端128/24h等规则沿v1。准备/执行均属于明确操作，导入、切页和查询不启动工具。
2. 首个实际管线固定 mp-uno-fast-cache-v1：module541→53→33，真实预处理Uno与compile NANO/eightanaloginputs差异按原件保留，随后按原cache.ipaths次序追加standard。使用原AVR工具、原uno/core.a及命中头/库的固定闭包，不以标准builder重编译替代此路线。第一受控202B counter来源与IR原profile完整记录，宿主target单列，不回填IR。随后生成含原random/SimpleList/DFString的受控IR源码并验证；原builder/includes.cache非命中分支再用独立输入核，之后原FireBeetle真实SDK。不执行原GUI或任何实体部署。
3. 批准现有真实来源完整复制到独立短QA根、全文件/工具/库/许可与资源角色清单及摘要冻结，再按确定argv运行原编译工具。原SDK与用户安装目录只读，所有work/cache/job均产品自有；无多GB重新下载、网络包安装或原app启动。首次阶段先资源闭包和管线实证，再集成v2 Host/HTTP及共享恢复。可以在新QA根用已验证guardian运行自有控制夹具、固定原工具及原生成物；不得将只存在资源或exit0替代产物身份验证。
4. 采用独立持久BuildRecord/ArtifactStore，legacyBuildId恒null，旧uploads不接B2记录。物理avrdude/SWD/UF2/ESP烧录是后续显式部署adapter，需消费同一profile/完整输入/产物身份，当前不提供伪烧录成功。全部7平台/73声明保留事实；只有原入口→Burner→FQBN/menu/cache真实join才建profile，未实际可达的上游声明不扩成新主板功能。
5. 闭合Work v2的确切字段为schemaVersion、requestId、instanceId、documentSnapshotSha256、pageId、engine、runtimeId、runtimeVersion、resourceManifestSha256、resourcePlanSha256、profileId、profileIdentitySha256、boardId、operation、entryFile、dependencies、files。operation仅cpp-build、entryFile仅sketch/sketch.ino；不包含v1的deviceId/interactive，不另加capturedIrSha/sourceBoard自由字段。boardId精确等profile.boardId；生成来源/原IR摘要可记于QA与本地BuildRecord来源记录，工作包只沿已列engine和documentSnapshot身份。公共host resourceManifest及profile identity/plan仅在unavailable且实际未知时可null；missing/preparing/ready/所有已受理请求必须真实非null。Profile身份包含实际source-entry绑定与host配方，source板与host target保持两事实。
6. engine.id/version来源字符串沿v1各≤256UTF8B，不因版本未知拒用户C++，definitionSet仅64hex来源；其余内部ID≤128B、内部版本≤64B。其余大小/时间/数量/ZIP/路径/幂等/日志/错误数值按原提案第9节及v1冻结值。源码库与受控官方二进制/静态对象分开；用户库不提供官方index、recipes/flags或工具。发布资源仅在真实完整manifest/来源及固定HTTPS URL就绪后可准备，未知项不填零SHA。

7. 官方库发现、按需准备及独立状态以 engine-host-b2-dependencies-contract-20261207.md 补充为准。原件来源和许可信息如实保留已知/未知，不能以根BSD概括全部库，也不因没有单独LICENSE文件就自造技术不可用或用户审批门槛；ready依据真实文件/计划/工具与发布身份，不能把推测法律风险当技术缺包。

本次不修改正式0.1.6冻结包，新增产品版本与服务器发布由主控在真实闭包/独立验收后统一处理。全量模块、其它语言和全部实际可达目标持续推进，不以首个Uno结果结束任务。

---

## 已审定来源提案原文

# B2：原 Mind+ C++ Builder / SDK 宿主提案

2026-12-07。状态：**已合并两原分支证据的定稿候选，提交 IDE 主控冻结后才实施**。本轮只有静态读取、摘要、源调用追踪与文档，未修改 0.1.6 冻结源码/包/服务，未执行原应用、builder、编译器、Python，未下载 SDK、打开串口或部署固件。

## 1. 要交付的能力与已证事实

B2 承载原 Mind+ C++ 生成物所要求的原平台/core/variant/工具/库闭包，不把现有 `esp32:esp32@2.0.17` 或 AVR 1.8.6 当成原 SDK。原 `dfrobot:mpython@0.0.1` 的 FireBeetle、原 AVR 1.6.20 都是不同编译身份。原 core 中的 `dfrobotRandomSeed()` 及引脚/触摸采样语义属于闭包；不通过在新 core 上临时补同名空函数来声称兼容。

本轮源事实以 `docs/evidence/mindplus-native-runtime-20261207.json`、原调用分支报告和资源分支报告为准。原 ASAR SHA `48c783ff8b907f98728179b9abf8311b5e4d05db7a570165101147f9b0ee1f59`；宿主 chunk `dist/chunks/d499c0b3eabcd3c5bbad.chunk.js`，60,021,929 B，SHA `8474711b476369ea3b3ceec5e51df9f40930b88b40704f48632a22d50c2cb213`。关键模块是 33 CompileBase 及各 Burner，而不是仅复制一个 EXE。

REA target-free 静态结果：`arduino-builder.exe` 为 PE x86 / 32 位，3,291,136 B，SHA `0e36f1b89da6ab5b309a84cc591754eff8b7335a52c1efb43df9eb56436985fd`；未检出支持的 Go build-info，不据此猜其语言或具体版本。分发目录标签 `arduino-builder-v1.0` 不是二进制语义版本。资源版本可先固定为 `shipped-0e36f1b8`，另设 `reportedVersion:null`。REA evidence `ev_b2d6db954d604d52a7fb90b343e8ef54da31638995e75c67d9287c71d2d5f192`（父 `ev_dd6483bd93385344a606b007ee8421ff516491c84da142c264e407262b8e18b1`）已完整落盘。

`ctags.exe` 292,800 B / SHA `8cb61f90d2be59f580ce1f5aea94ea7cd122bf40c60da0968e9af162252d1872`。原 tools 与 DLL 身份必须按整树锁定；目前入口摘要不等于已完成全部依赖清单。

## 2. 范围：七平台全部声明，不等于全部已支持

| 平台原身份 | 声明版本 | board 声明数 | 初始工具/结果边界 |
| --- | --- | ---: | --- |
| arduino:avr | 1.6.20 | 26 | AVR GCC 5.4.0-atmel3.6.1-arduino2；ELF/HEX/EEP；avrdude 部署另立 |
| dfrobot:esp32s3 | 1.0.0 | 1 | esp32s3bit / Xtensa GCC 8.4.0；BIN、分区等按原配方核 |
| dfrobot:esp8266 | 3.0.2 | 37 | Xtensa lx106 GCC 10.3.0；helper Python 3.7.2-post1、配方脚本不可漏 |
| dfrobot:mpython | 0.0.1 | 5 | mpython、fireBeetleEsp32、telloesp32、fireBeetleMesh、fireBeetleEsp32E；Xtensa GCC 5.2.0 |
| dfrobot:nRF5 | 0.4.0 | 1 | BBCmicrobit / ARM GCC 10.2.1；HEX/SWD/磁盘部署分别验证 |
| dfrobot:nRF52 | 0.0.1 | 2 | microbitnew、CalliopeMini3；共享 ARM 工具，codal/bootloader 不能省略 |
| dfrobot:rp2040 | 2.2.0 | 1 | rpipico；ARM 工具、pqt-python3、elf2uf2、pioasm 等按原配方闭合；UF2 单独部署 |

合计 73 个上游声明，完整原 board ID 由证据 JSON 保留，不按显示名合并，也不将其全部当作原 Mind+ UI 已有能力。产品 profile 只从原实际可达主控入口与宿主配方 join 后建立；没有入口/Burner关联的上游声明保留静态表，不自动广告为可选profile。菜单组合按原入口实际选择固定，不接受客户端自由菜单值。

原 static/core 与 includes.json 覆盖 14 个缓存板键；主控全量盘点的22个Board常量也不能直接等同14缓存或73上游板。必须逐层join：原getInfo/选择入口（含模块与源板身份）→实际Burner及条件分支→boards/FQBN/menu/pins/static cache。一个缓存可能被多个入口共享，入口也可能走不同语言/固件路径；不得按名称猜一一对应。本报告已证原Uno R3及两个FireBeetle入口，其余实际可达入口的join尚待逐项完成。`declared`、`resources-ready`、`compile-verified`、`physical-deploy-verified` 四项独立。首实现实际可达的原Uno，再原FireBeetle，随后按真实入口覆盖七平台；不为补齐上游声明擅自创造新主板。

## 3. 兼容接口：推荐独立 v2，v1 保持两 runtime

0.1.6 的 v1 `RuntimeId` 与所有对象是闭合 schema。不能在 `/engine/v1/capabilities` 加第三个 runtime，也不能把新 profile 塞入现五 profile。推荐新增 `/api/v1/hardware/engine/v2`；v1 响应、鉴权及任务语义保持原样，旧 builds/uploads/toolchains/serial 也保持原契约。

v2 首版仅广告一个新 runtime：`mindplus-arduino-builder-win-x86-v1`，资源版本 `1.0.0`。x86 指实际 builder PE 位宽；平台为 win32、宿主支持 win-x64/WOW64，不能因此把每个 compiler 也标成 x86。客户端先探测 v2，404 表示此 Link 尚无 B2；继续使用现有 v1。不得把 v2 缺失映射为“全部本机环境损坏”，也不把原 FireBeetle 自动降为 v1 同名近似 profile。

v2 capabilities 采用 `schemaVersion:2`，闭合对象字段建议：

```ts
type B2Capabilities = {
  schemaVersion: 2; product: 'ccraft-link'; protocolVersion: 1;
  instanceId: string; catalogSha256: string;
  runtimes: [{
    id: 'mindplus-arduino-builder-win-x86-v1'; version: '1.0.0';
    os: 'win32'; hostArch: 'x64'; builderArch: 'x86';
    resourceManifestSha256:string;
    state: 'missing'|'preparing'|'ready'|'failed'|'unavailable';
    reason: {code:string;message:string}|null;
    profiles: B2Profile[];
    operations: ['cpp-build'];
    limits: CppLimits;
  }];
  policy: {maxActiveJobs:1; cancelGraceMs:3000; forceExitWaitMs:10000};
};
type B2Profile = {
  id:string; boardId:string; platformId:string; platformVersion:string;
  fqbn:string; identitySha256:string|null;
  resourcePlanId:string|null; resourcePlanSha256:string|null;
  state:'missing'|'preparing'|'ready'|'failed'|'unavailable';
  reason:{code:string;message:string}|null;
  verification:{compile:'not-tested'|'passed'|'failed'; deploy:'not-tested'};
  artifacts:('elf'|'hex'|'eep'|'bin'|'uf2'|'map'|'partition')[];
};
```

SHA 为小写 64hex，字符串/数组限额由实现契约完整补齐；这里只冻结推荐字段，不称当前已有路由。具体 profile 如 `mp1-arduino-avr-uno`、`mp1-dfrobot-mpython-fireBeetleEsp32E`，boardId 大小写保留。客户端只选 profileId + identitySha256，不提供 FQBN、pins、core、compiler 路径或 flags。

路由沿 v1 的受控操作形状：GET capabilities、POST clients、POST profiles/:id/prepare、POST jobs（ZIP）、GET requests/:requestId、GET jobs/:id?afterLog=N、POST jobs/:id/cancel。v2 不提供 Python stdin、部署或自由资源路径 API。prepare 请求绑定 requestId/profileIdentity/resourcePlanSha；jobs 中 work.schemaVersion=2、上述 runtimeId、profileId/profileIdentity、捕获源码与依赖清单。work.engine 元数据仍仅是来源，不是执行授权。

loopback Host、精确 Origin、no-store、请求期限/限额沿现约束。v2 token 单独 realm，绑定 namespace+Origin+健康 instanceId；v1 token 不可访问 v2，反之亦然；未知/跨 realm job 返回 404，不回显另客户端源码。两个 namespace 共用**同一个**执行调度与 HardwareOwnership，不允许各起一个 maxActiveJobs=1 实际并行。

## 4. 固定资源单元与 profile 身份

资源 catalog 是本产品固定文件，用户工作包不能新增可执行资源条目。每个资源 unit 固定版本、文件表/size/SHA、归档size/SHA、HTTPS发布URL、解包映射、平台适用范围、许可证与来源、依赖 unit。原 D:/Mind+ 仅是 QA 来源，不是生产运行依赖；原 README/setup.py 的历史 HTTP 下载地址不直接拿来当可信生产源。

推荐按需 unit：

1. `builder-common`：原 builder、ctags、`Arduino/hardware/platform.txt`（含ctags路径/模式）、配套配置/许可；固定原 CompileBase 适配代码身份。
2. `platform-<vendor>-<arch>`：完整 boards/platform、core、variants、必要 SDK 链接脚本/ld/分区/预编译库和平台内置库；保持原相对目录，不只挑 platform.txt。
3. `tool-<family>-<frozen-version>`：compiler/binutils/子进程 cc1/collect2/as/ld、DLL、libgcc/newlib/sysroot、helper 可执行与脚本，按实际 recipes 引用展开；nRF5/nRF52 共享固定 ARM unit。
4. `official-library-<id>-<treeSHA>`：全局 Arduino/libraries 与平台库按递归 include/源码和原 includes 映射解析；SimpleList、DFString、Wire 等分明来源及优先级。
5. `static-<cache-board>-<abiSHA>`：原 static/core/<board>/core.a、相关 static/hardware、static/libraries 对象及受控 includes 切片。ABI 身份包括编译器、board/menu/macros/pins、core/platform/lib tree、原缓存来源。身份未闭合前禁用复用，不能凭同名 core.a 使用。
6. 独立 `deploy-tool-*` 与固件/bootloader unit 留给下一阶段；编译不因缺 avrdude/OpenOCD/设备磁盘而失败。若某脚本同时用于生成产物，编译部分仍必须包含，不按名字把所有烧录相关工具删除。

每个 plan 声明确定 unit 的 DAG 及聚合 manifest SHA；归档缓存按内容SHA共享，安装按 unit 身份原子提交，receipt 只在全文件校验成功后生成。生产准备只下载 plan 必需 unit；资源大小与展开总额由可信固定 manifest 的真实统计给出，不能套用用户源码 32MiB 上限，也不允许网页选择任意大包。URL 未发布或许可/工具闭包未齐时明确 unavailable。

profileIdentity = 规范序列化的 sourceSDK identity、原 board 定义/选定菜单、FQBN、hostRecipeId/实际预处理与编译宏、platform/recipeSet、core/variant/pins、工具 unit、官方库解析规则和 static ABI 身份摘要。FQBN 不能覆盖原宿主硬编码宏与配方；若两者不同必须都记录。生成器 definitionSet 仍是 provenance；每改一个积木不强制升级 Link，只有真实 host 工具/配方/资源闭包变化才改对应身份。

原 Uno core WMath.cpp SHA `0efd71497bfe47ca93ebda8fca2a73bb58940674193fa0a01325381ed72e6270`，`dfrobotRandomSeed()` 调 `randomSeed(analogRead(A6)+analogRead(A7))`；原 mpython WMath.cpp SHA `52efa633966ef2a86eb476260d29802c4cf834a9da7e4558657daf16a1ccdbce`，触摸引脚 27/14/12/13/15/4。静态定义不等于已在实板执行采样。

## 5. 官方库和用户库

官方依赖用 catalog id/version/treeSHA 选择，按 profile 的原库解析及优先级冻结；原包 config.json 和头文件/CPP、必要架构子目录全部保留。原 static/includes.json 是固定 SDK 数据，不接受工作包里的替代文件。其绝对样式 `/Arduino/...` 仅映射到宿主拥有的资源根，不能当文件系统根任意读取。

用户库只能作为捕获的源码工作包，按 v1 的安全相对 UTF-8/NFC 文件规则及内容SHA解包；允许正常头文件、CPP 和受支持纯源码 library.properties，拒绝 user `ldflags`/precompiled、可执行文件、recipes、platform.local、外部链接、下载hook。用户源本身是编译输入，不承诺编译器沙箱。官方库与用户库同名/同 include 路径有歧义时返回显式依赖冲突，不能静默覆盖官方 variant/core 或偷偷换库。

每次生成 compile include/object 集，均记录选中路径相对角色、文件SHA、树SHA和归属。不得仅据客户端 `#include` 或 generator 自报列表安装任意依赖；原 includes 图缺项时进入已验证源码编译规则或明确缺依赖，不伪造缓存命中。

## 6. 执行、产物、取消与恢复

B2 适配原 CompileBase 的生成/预处理、依赖解析、compile/link/objcopy/size 阶段；把原 runtime.fs/childProcess 与全局用户 cache 路径替换为产品自有资源/workview/job。不启动 Electron、不执行原 GUI bootstrap、setup.py 或任意用户命令。固定 argv 模板由 adapter/profile 选择，用户文件内容只通过受控输入路径进入工具。

必须区分“原静态缓存加速管线”与“原 builder 对同一 SDK 完整重编译基线”。前者按原 CompileBase 算法和原 static ABI 单元复用；后者可作正确性对照/缺缓存的明示构建策略，但未逐阶段验证前不能称两者完全等价。不能用现标准 Arduino CLI 成功替代这两种原 SDK 路线。精确 argv/顺序由调用分支报告补充。

复用 .16 已验证的 Windows guardian：每个进程都在 Job Object 原子创建；armed journal 先持久化精确 guardian PID+creation FILETIME 再发 launch。普通取消 3 秒、强制确认 10 秒；未知退出保持任务 cancelling/租约，不以 HTTP断开或父PID不见释放。builder 产生的 gcc/ctags/helper Python 必须留在同一 owned tree。

新增 namespace 的任务必须纳入统一 RecoveryCoordinator：启动时先扫 v1/v2 持久作业并持有**一个**共享恢复 fence，再逐树确认；不能两个 Host 分别 beginEngine 造成启动冲突，也不能只拦 v2 而让旧 builds/uploads/prepare 绕过。私有 native operator 查询/停止覆盖全 namespace，并显示原 runtime/profile 安全摘要，不依赖网页 token。恢复不重放已接受编译。

纯编译沿已有 cpp-build 租约：允许已有稳定接收会话按原规则保留，但阻止新串口事务/发送、其它 CLI/prepare；无关闭/复位/部署动作。prepare 沿 runtime-prepare 独占规则；多 namespace 共用缓存事务锁和运行名额。日志、幂等 requestId、丢202对账、终态锁、磁盘错误处理复用 v1 内部能力，v1响应不变。

用户源限额首版沿 CPP：ZIP16MiB、展开32MiB、1024文件、单源码1MiB/总源码8MiB、240UTF8B路径、64依赖；build最长10分钟。资源准备6小时/实际进度停滞5分钟。平台如有实测需要再经主控修改，不能在实现中自行扩限。

结果保留真实作业目录中的 ELF/HEX/EEP/BIN/UF2/partition/map，按 profile 固定允许文件名/格式提取，逐文件size/SHA并绑定 inputSha/profileIdentity/resourcePlan；编译成功必须所需产物齐备，不能只看 exit0。共用内部 ArtifactStore/日志/生命周期，但 B2 不伪造旧 executor 的 CLI buildId，也不能把原 AVR1.6.20结果塞给旧AVR1.8.6 upload。

建议新结果为 `{buildRecordId,profileIdentitySha256,inputSha256,artifacts:[{id,kind,sizeBytes,sha256}],legacyBuildId:null}`。buildRecord 是持久宿主记录，源码/资源身份和产物实物均可复验；后续冻结原部署 adapter 后按该记录复用产物，无需再次编译。若主控选择扩展旧 executor 内部 RecordJob，必须新增明确 issuer/family 和不可变 profile snapshot 后逐条验证旧上传不会误用；未完成前仍保持 null。

物理部署是后续显式动作：HEX由固定avrdude/SWD/磁盘adapter，UF2验证目标卷与板型再写，ESP BIN需固定offset/bootloader/partition规则。C++编译、MicroPython文件部署、固件安装不同作业；不开放任意文件路径/偏移/串口命令，不附带在 prepare/选板/导入中。所有部署状态本轮均 not-tested。

## 7. 首个最小验证：原 Uno，之后原 FireBeetle

主控冻结本提案/具体argv/资源manifest后，允许的下一步是**独立短QA根内实际原SDK编译**，不启动原Mind+应用，不下载多GB SDK，不碰原目录/用户安装/设备。按以下实际产物完成，不仅提交概念设计：

1. 在新 QA 根复制并逐文件锁定原 builder/ctags、AVR platform/core/standard variant、原 AVR tools、此次真实官方库及许可；静态缓存若用于原管线也单独锁ABI。保持原相对布局，所有可变workview/cache/job在新根。
2. 首个验证目标固定原 Uno R3 宿主适配，绝不改成ESP32。已有 C3 counter 202 B，SHA `8f860d6893927b79c47a7f1ee9c16cce590cb8ad7af4d7ab367320137a6e0131` 可作受控候选输入；它的IR原目标为Uno，但仍须由B1/IDE主控确认实际生成组件和来源身份，不能称它是原桌面程序导出的原件。正式首样例以B1交付的原生成组件实际输出、完整字节及SHA为准。boards.txt Uno声明的standard/AVR_UNO与已证实际hostRecipe不同：module541 →53 →33使用NANO/eightanaloginputs，再由缓存追加standard，保留这个原宏/顺序和uno/core.a组合，不直接套标准Uno声明。标准builder全量编译若执行则单列基线，不当作该原宿主管线通过。
3. 在同一生成器受控 IR 中增加随机数与字符串/列表的原 Uno 源输出，冻结其完整字节与依赖，再执行原 SDK 编译；必须包含原生成 `dfrobotRandomSeed()` 依赖、原DFString/SimpleList闭包。不手写兼容shim。若生成器原 Uno 输出尚未完整，则明确停在“待生成原件”，不拿别的板源码冒充。
4. 实际记录所有固定工具 argv、全进程树、日志、原src/hash、profile/plan/ABI、真实 HEX/ELF/size；验证普通终态/取消树/重启不重放/旧API fence。取消用可控编译阶段或自有fixture，不刷板、不发串口。
5. 清除的只是新QA作业缓存，资源仍保持冻结；新宿主从receipt恢复资源，暖构建不下载；改变辅助源码时输入身份及相应产物变化。原SDK树与用户.16服务不变。
6. 原 Uno通过后，精确原 `dfrobot:mpython:fireBeetleEsp32E`（原菜单组合取Burner）与GCC5.2.0、原pins/core/static闭包做第二真实生成物测试；不能以.16已通过的 `esp32:esp32:dfrobot_firebeetle2_esp32e@2.0.17` 结果替代。再扩其余平台。

现 C3 IR.board.profileId 仍是 v1 闭合类型，本提案不修改 IDE 已冻 IR 或重填其 profileId。原 IR 文档/板身份、生成源码和 source SHA 原样捕获；B2 work 的宿主 target profile/hostRecipe 是另一事实，单独记录 sourceBoard、capturedIrSha256 与 targetProfileIdentity。若 QA 使用原源码对不同宿主目标编译，报告必须明示映射，不声称原 IR 曾输出该新 profile。后续源板与宿主目标解耦的语义 IR 变更由 IDE 主控另冻。

最终验收按profile给 compileVerified 与证据，不宣称73全板实机通过；未知工具/部署策略单列。此阶段实际执行仍待主控冻结，当前未开始上述任何编译。

## 8. 冻结前具体待决项

- 推荐独立 v2/B2-only runtime 的 namespace、schema字段和token realm是否采用；不采用向v1追加runtime。
- 首个原Uno固定采用第11节已证的原缓存命中管线；主控确认其hostRecipe及B1原生成样例身份后再执行。随后用单独真实输入验证原builder/includes.cache分支；标准builder全量基线只在需要比较时单列，不替代原流程。
- 原SDK闭包逐文件manifest/许可关联/资源unit归档身份及生产固定HTTPS URL。当前静态清单不能当生产ready。
- 新BuildRecord/ArtifactStore方案，或严格扩展旧内部RecordJob；任一方案未具备部署能力前 `legacyBuildId:null`，不启用原uploads冒用。
- 原Uno/FireBeetle具体板menu、pins、原生成样例字节冻结，然后才执行隔离编译。

.16下载/用户实例本轮均不变；后续实现版本由主控统一决定，先不预告已支持或发布。

## 9. B2 受理与结果的精确补充（候选冻结值）

runtime.state 表示公共 host 资源状态；某板可编译必须同时该 profile.state=ready，公共host就绪不能让全部入口变ready。profiles仅列已join的实际可达入口/宿主目标；没有原入口的上游声明不塞入profiles凑数。已有完整计划的 profile 在未安装时也由固定 catalog 给出 resourcePlanSha256，identitySha256 绑定完整计划与原宿主配方。真实可达但未完成资源清单的 profile 为 unavailable，未知的 identity/plan 字段为 null，并给具体 reason；missing/preparing/ready 必须三项非null且有真实固定清单，不得填全零SHA装成可准备。prepare/jobs请求不接受null身份。

`CppLimits` 的完整字段沿 v1 数值定义：`compressedBytes:16777216, expandedBytes:33554432, maxFiles:1024, singleFileBytes:4194304, sourceFileBytes:1048576, sourceTotalBytes:8388608, manifestBytes:262144, maxPathBytes:240, maxDependencies:64, executionMs:600000`。字符串ID最长128 UTF8B，版本最长64B，reason.code最长96ASCII字符/message最长2048UTF8B；UUID/sha/ISO时间规则沿v1。首次catalog最多512个枚举profile；菜单组合超出此范围需显式整理，而非接受任意组合。

所有下列对象闭合，未知字段拒绝；以下类型定义仅供v2，不修改v1：

```ts
type B2RuntimeId = 'mindplus-arduino-builder-win-x86-v1';
type B2Prepare = {
  requestId:string; runtimeVersion:'1.0.0';
  resourceManifestSha256:string; profileIdentitySha256:string;
  resourcePlanSha256:string;
};
type B2Job = {
  id:string; requestId:string; instanceId:string;
  runtimeId:B2RuntimeId; runtimeVersion:'1.0.0';
  operation:'cpp-build'|'runtime-prepare';
  resourceManifestSha256:string; resourcePlanSha256:string;
  profileId:string; profileIdentitySha256:string; boardId:string;
  submissionSha256:string; inputSha256:string|null;
  state:'accepted'|'running'|'cancelling'|'succeeded'|'failed'|'cancelled';
  phase:'validating'|'preparing'|'compiling'|'stopping'|'complete';
  createdAt:string; startedAt:string|null; finishedAt:string|null;
  buildRecordId:string|null; legacyBuildId:null; exitCode:number|null;
  error:{code:string;message:string}|null;
  progress:{downloadedBytes:number;totalBytes:number|null}|null;
  artifacts:{id:string;kind:'elf'|'hex'|'eep'|'bin'|'uf2'|'map'|'partition';
             name:string;sizeBytes:number;sha256:string}[];
};
```

requestId/header/instance/work一致性、ZIP规范、inputSha的规范JSON算法、submissionSha原始请求字节、no-store错误形状、日志流/游标和分页、24h记录/令牌TTL/受理128每客户端及512全局窗口均复用v1冻结数值，不延伸stdin语义。单次ZIP仍60秒总/15秒无字节。buildRecordId仅成功构建后为真实持久记录UUID；prepare/失败/未完成均null，legacyBuildId首版恒null。artifact最多64项、固定相对名称且不含目录分隔符，id为宿主记录中的不透明标识，不是可访问路径。

| 方法与后缀 | 输入 | 响应 |
| --- | --- | --- |
| GET capabilities | 无token，精确Origin/Host | 200 B2Capabilities |
| POST clients | `{}` | 201 `{clientToken,instanceId,idleTtlMs:1800000}` |
| POST profiles/:id/prepare | B2Prepare | 202 `{job:B2Job}` |
| POST jobs | ZIP与X-CCraft-Request-Id | 202 `{job:B2Job}` |
| GET requests/:requestId | 无body | 200 `{requestId,submissionSha256,job:B2Job}` |
| GET jobs/:id?afterLog=N | N非负安全整数 | 200 `{job,log:{items,firstLog,nextLog,truncated}}` |
| POST jobs/:id/cancel | `{}` | 200 `{job:B2Job}` |

work.json 复制v1捕获文档/page/engine来源、文件表与依赖字段；仅 `schemaVersion=2`、新runtimeId、新profile身份、boardId及resourcePlanSha256变更，不含interactive、自由FQBN、URL或本机路径。入口仍 `sketch/sketch.ino`。依赖 source=catalog/bundle 规则保持，runtimeId必须B2；原官方库资源项由B2 catalog固定，不复用v1近似库版本。

响应丢失不得取消或重跑。确认相同请求的持久记录后只运行一次；改变ZIP字节仍用同requestId必须409。全部校验与所有权预留、job/request/journal落盘成功后才202和运行；磁盘失败不启动任何工具。进程/配方失败返回真实非零码，强杀无正常码为null。外界断连不取消，只有明确cancel/期限/本机operator触发停止。

这些是可供主控选择的精确候选值，不表示已经实现或自动授权执行；若主控选其它兼容方案，先重写冻结文档再开发。

## 10. 独立资源核查后的具体 unavailable 条目

完整报告 `docs/mindplus-cpp-b2-resource-readonly-20261207.md`，机器清单 `docs/evidence/mindplus-cpp-b2-resource-readonly-20261207.json`。该分支重新核七套 boards/platform 摘要与原基线一致，49个工具/选定DLL身份、95个DLL/PYD PE导入、23条非系统导入边可定位同目录依赖，但未进行 Windows loader/动态加载/工具执行验证。

- **ESP8266**：37个上游声明使用29个不同 build.variant，只有generic目录存在，其余28个缺。这不证明原Mind+ UI有28项功能丢失；没有实际入口关联的仅保留上游缺口，不创建profile/下载补齐。只有真实可达入口确实引用缺失variant时才标对应profile unavailable并说明原资源不完整，不用generic静默代替。
- **原static闭包**：1952文件/783,406,107B；2143个去重引用有4项缺失：`static/libraries/DFRobot_WiFi_IoT_Module_I2C/uno/DFRobot_WiFi_IoT_Module_I2C.cpp.o`、同目录SCoop.cpp.o、`libraries/DFRobot_WiFi_IoT_Module_I2C`、`libraries/DFRobot_SCoop`。涉及依赖组合明确不可准备或在后续补齐受信来源后新版本发布；已有index不是ready证明。
- **nRF5/nRF52**：原GDB工具缺失，softdevice/bootloader配方仍指向不存在的旧SDK路径；只影响这些具体部署/调试能力，不能把普通compile和全部部署混成一个available。
- **ESP32S3**：Windows分区生成helper跨到mpython/gen_esp32part.exe，OTA也跨mpython/espota.exe；构建资源unit必须包含前者依赖。recipe里的RISC-V占位没有对应工具，不据此扩展新芯片。
- **RP2040**：原recipe实际使用nRF5的ARM10.2.1，必须保留共享工具依赖；pqt-python3/simplesub.py、elf2uf2、picoSDK/启动/链接模板同时闭合。独立x64 OpenOCD不可与nRF5 x86版本/DLL混替。
- **helper Python**：ESP8266/RP2040原python3.exe需完整3.7目录；mpython冻结helper需python36.dll/base_library.zip/PYD。原Host Python36另为PE3.5.0证据，不拿新EngineHost Python3.8.5替换后冒兼容。
- **原random core范围**：本轮还在nRF5/nRF52的WMath.cpp/WMath.h核到uBit随机实现；S3/ESP8266/Pico不存在已证同函数的结论，不能把AVR/mpython定义外推到全部平台。

static/includes.json 1,074,098B/SHA `71775bd0822634dcf8b8f5749053f5f84ee26e8e31b9d691e03566d8cfb17f36`，原Uno core.a 338,234B/SHA `232c132b5ab511342b88f48a8c410b43df24b9d18a191608f455edf948bd8308`。源定义、pins和index样本已另存 `docs/evidence/mindplus-cpp-b2-root-static-20261207.json`，不以单个core.a摘要替代全ABI闭包。

工具与资源来源必须逐组件保留：builder/ctags目录无并列许可；nRF52根未见完整根LICENSE，nrfx一份不能覆盖CODAL等；S3 package声明不覆盖全部SDK/AI/预编译库。当前基线116个命名许可不是全部资产的统一许可结论。缺许可绑定的发布unit不标生产可取得；可以先保留本机隔离QA来源与未知状态，不杜撰统一许可证。

## 11. 原 Uno / FireBeetle 实际调用与固定 argv 定稿

原架构分支完整定稿：`docs/mindplus-cpp-b2-invocation-readonly-20261207.md`；机器证据 `docs/evidence/mindplus-cpp-b2-invocation-20261207.json` 记录8个原模块/方法/赋值的SHA、chunk UTF16区间和ASAR字节位置。原模块未require/eval。以下为原件静态行为与下一步固定模板，并非已经执行成功。

**原 Uno R3 映射已核清**：module541 `new ArduinoBurner(runtime,'arduinounor3')` →module53→module33，boardName为uno，所查构造/调用不覆盖53的compileCmdline。534为通用arduino包装，538是Nano，不能混为Uno模块。实际原Uno profile必须保留 `hostRecipeId:'mp-uno-fast-cache-v1'`，不把NANO宏差异直接当bug。

`CompileBase` 原阶段为 generateIno → generateCpp → generateCache → compile → link → generateHexOrBin → calculateSize。generateCpp只在缺精确 `#include <Arduino.h>` 时前置该行和CRLF，**不生成函数原型**。所有内置头命中时 generateCache直接返回CPP路径/对象路径，builder和ctags均不调用。原Uno cache Arduino.h的standard include在构造器已有eightanaloginputs之后，按原次序追加；不去重/排序改变头查找优先级。

令 `R=<资源工作视图根>`，`A=R/Arduino`、`S=A/static`、`W=<产品自有短QA作业根>`。所有路径由宿主生成，原共享用户dfrobot/build/cache/extensions路径重定向到W，原SDK不允许写入。

首个缓存命中模板：

```text
A/hardware/tools/avr/bin/avr-g++.exe
  -c -g -Os -w -std=gnu++11 -fpermissive -fno-exceptions
  -ffunction-sections -fdata-sections -fno-threadsafe-statics -MMD -flto
  -mmcu=atmega328p -DF_CPU=16000000L -DARDUINO=10804
  -DARDUINO_AVR_NANO -DARDUINO_ARCH_AVR
  -I A/hardware/arduino/avr/cores/arduino
  -I A/hardware/arduino/avr/variants/eightanaloginputs
  [按cache.ipaths原首次出现次序追加每对 -I,path]
  W/cache/dfrobot.ino.cpp -o W/cache/dfrobot.ino.cpp.o

A/hardware/tools/avr/bin/avr-gcc.exe
  -w -Os -g -flto -fuse-linker-plugin -Wl,--gc-sections -mmcu=atmega328p
  -o W/build/dfrobot.ino.elf
  [cache.ofiles：主对象在前，实际命中的官方库对象依原次序]
  S/core/uno/core.a -lm

A/hardware/tools/avr/bin/avr-objcopy.exe
  -O ihex -R .eeprom W/build/dfrobot.ino.elf W/build/dfrobot.ino.hex

A/hardware/tools/avr/bin/avr-size.exe
  -A W/build/dfrobot.ino.elf
```

原g++ 762,368B/SHA `0bef636e232e02886e06829fcb06b4fcba77bf7987f9bc92dc407018cc3ac69b`，gcc 759,296B/SHA `4ca6368b0c88b5943100257ad34e60fac356174ea49e56b102413d72f74b104c`。对象/LTO库依赖完整工具树，不只这两文件。原C分支模板和原正则选择器 `/.c$/i` 已保留于调用报告；该正则点未转义。首样例固定CPP分支，不顺手修原逻辑后称逐字节复现；后续若修文件类型选择要单列适配差异与实际C测试。

Uno尺寸按真实avr-size解析，Flash上限32256/RAM2048。原objcopy/size使用exec字符串，产品适配必须转为上述固定exe/argv交guardian，保留参数顺序和含义，不向客户端暴露shell。原DFString缓存对象7944B/SHA `3cd35a34b9f0b99ef898dc1e85cf2c5ea670e412dd687ce28ef03e0ceffe3552`需真实链接；SimpleList AllObj=null但仍需头目录。

内置未命中时，原builder固定模板为：

```text
A/arduino-builder/arduino-builder.exe
  -preprocess -logger=machine
  -hardware A/hardware
  -tools A/arduino-builder
  -tools A/hardware/tools/avr
  [每个受控第三方库的 -libraries,path 插在下一项之前]
  -built-in-libraries A/libraries
  -fqbn=arduino:avr:uno -vid-pid=0X2341_0X0043 -ide-version=10804
  -build-path W/build -warnings=none -build-cache W/cache
  -prefs=build.warn_data_percentage=75
  -prefs=runtime.tools.avr-gcc.path=A/hardware/tools/avr
  -prefs=runtime.tools.arduinoOTA.path=A/hardware/tools/avr
  -prefs=runtime.tools.avrdude.path=A/hardware/tools/avr
  -verbose W/dfrobot/dfrobot.ino
```

这里avrdude.path是原预处理/ctags路径参数，**不是烧录授权**，即使编译单元不含部署器也须保留原所需路径结构并核实际ctags解析。`A/hardware/platform.txt` ctags模板：`-u --language-force=c++ -f - --c++-kinds=svpf --fields=KSTtzns --line-directives <source_file>`。原Host期望 `W/build/includes.cache` JSON 的Include/Includepath/Sourcefile；是否这份builder实际生成、ctags是否被调用，仍是首缓存路线通过后的真实门槛。

原动态扩展/库路径可能写回Arduino/static和extensions中的.o/index/timestamp。B2不在只读可信SDK原树照搬写回，而是在本产品私有派生缓存/workview保持相同相对寻址；持久派生对象键包含完整source/tool/profile/ABI身份，不能把新对象伪写成官方manifest资产。用户bundle仍不提供官方index/timestamp/路径或可执行配方。

原FireBeetle模块551/553 →95 Esp32Burner →33：

```text
dfrobot:mpython:fireBeetleEsp32:FlashMode=dio,FlashFreq=80,UploadSpeed=1500000,DebugLevel=none
dfrobot:mpython:fireBeetleEsp32E:FlashMode=dio,FlashFreq=80,UploadSpeed=921600,DebugLevel=none
```

预处理IDE10805、原Xtensa GCC5.2.0；95完整include/SDK宏/链接脚本和库组数组已按原件保留在JSON，不用省略版参数当可运行等价模板。核心分别绑定S/core/fireBeetleEsp32或fireBeetleEsp32E/core.a。离线gen_esp32part.exe生成default.csv分区、esptool elf2image固定dio/80m/4MB、xtensa-size均属于构建；write_flash仍未开放。先完整冻结对应数组及实际board条件分支再做原FireBeetle验证；不据CH340K/CP210x芯片自动选择这些目标。

综上，首批执行门槛已经具体到原Uno模块、宏/variant/core、原工具入口、实际阶段和HEX/size；剩余门槛是资源整闭包与B1原生成字节身份、主控批准的v2/记录语义以及真实隔离运行。本轮没有把静态证据写成编译/部署成功。
