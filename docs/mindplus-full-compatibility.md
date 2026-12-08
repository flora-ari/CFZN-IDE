# Mind+ 全量兼容进度

2026-12-07；用户要求核对全部积木、补齐 IDE 模块和项目文件引擎。本任务持续推进，不能用上轮传感器个案或本次静态目录代表全量完成。

## 固定基线

本机 `D:/Mind+/resources/app.asar`（1.8.1），408465379 B，SHA256 `48c783ff8b907f98728179b9abf8311b5e4d05db7a570165101147f9b0ee1f59`。ASAR header 3518条（不含根）、3106文件；packed JS1161个。附带的 app.asar.unpacked185文件、resources/static397文件、examples263文件（含250项目）另行登记，不能算作 header 漏项。以后从官方目录下载的模块及2.x版本不自动归入这份安装包覆盖。

REA 父清单证据 `ev_c9f4cee55590a4c5f965caaf5806161701e9487d8e4a610776d229464dc1934a`；Craft 完整递归清单证据 `ev_06ef099df7f957795a0b88850377e36f03b82e97431f58b13062886d4fc329bf`（3703条/3291文件，包含185个 companions，无摘要矛盾）。两工具记录不同枚举边界，不直接比较数量作为功能结论。

## 已完成的盘点

- 根目录脚本和原始矩阵：`.runtime/mindplus-full-20261207/`。v2套惰性数组解析 webpack factory，消除了78个尾逗号伪语法错误；首版原证据保留。
- 候选3756处opcode声明，3434处生成方法，664个相关源码单元；其中多模式/菜单/迁移表有重复，不是已兼容数量。
- getInfo返回对象加同Class静态EXTENSION_ID getter确定307个namespace；2861条模块定义对应2858个键，3组Boson参数变体保留。Core Blockly声明单列，迁移/旧SB2对照表不冒充新积木。
- 随后只对Babel字面量键的defineProperty构造链做惰性展开，补齐speechRecognition：最终308个namespace，2870条扩展定义/2867键，363个Core键（367处声明），共3230个能力键/3237处定义变体。最终文件为v2的`*-resolved-object.json`，前两阶段不覆盖。语音身份原件不是缺失，而是对象分步构造。
- `v2/registrations-resolved.json`已将308个builtin加载入口全部静态关联到chunk/构造器/getInfo身份。此状态是加载注册图闭合，语言/板型过滤、菜单和运行仍待各批验证。未限定的519条其他opcode记录大多为旧版本迁移表或SB2兼容表，另存并保留审计，不当作新块或直接丢弃。
- 未解决20条动态表达式多数属于复制/monitor/构造过程，逐项追踪而非简单算成20个积木。
- 逐能力状态：`docs/design/mindplus-full-capabilities-20261207.json`。当前只有定义盘点完成，注册、模式/板型/语言、显示、生成、运行、往返与硬件验证分列待核，不能合并为一个supported标记。
- 独立统计复核见 `tests/evidence/mindplus-full-20261207/`：源片段/位置、声明全集、命名空间和18个getter绑定均已复核。全量验收计划在 `tests/MINDPLUS-FULL-20261207-PLAN.md`。
- 原module19→62确定4语言/22个板常量，module230确定specials过滤器。`v2/language-board-rules.json`保留954处specials原表达式（312 add/642 delete），按原board早返回与joint规则推导83952个固定条件结果；独立对照全等。三条oled12832的board数组在原map查询下全false，保留sourceAnomalies，不猜改成数组includes。此为过滤层，不覆盖模块入口资格/动态菜单/实际UI或编译运行。
- 应用层两生成器的lazy注册已另存`v2/generator-registrations.json`：C++586的detailGenerator167/167、Python1120的75/75逐chunk/构造器静态关联，11个预置factory由lib.min.js共享表提供。Python表含四个核心类，C++四核心在constructor.extensions另登记，不能把242条当新增功能数。与VM的`webpackJsonpVirtualMachine`注册表分开，不混同号依赖。四C++核心受控ESM提取已批准在`packages/mindplus-codegen/core/`独立实施，完整typed上下文仍后续接入。

## 实施顺序和保留范围

1. 统一注册/来源/类型/资源模型，核对完整注册图和实际模式。
2. 补齐原生已有舞台核心/扩展的精确映射与运行闭包；同时建立多页保存、类型和来源sidecar，保留未激活页。
3. 完整C++程序生成闭包：类型、列表、过程返回、控制流、板和模块依赖，先由已有真实profile验证基础，再覆盖全部板与模块。
4. Python/MicroPython分别完成文件、生成、依赖、执行/停止/错误、设备部署链；不能把Arduino编译或仅生成.py当作运行支持。
5. 全部固定目录的官方及已审阅第三方模块、剩余引擎/渲染/实时语义逐项闭合；逐批构建、验证、发布并更新矩阵，剩余项持续保留。

C0已发布041826，40映射（含9个动态菜单）对应ledger34条定义记录的GUI/往返或C++生成证据，见ledger.batches.c0；仅受控状态/计时与触碰调度通过的runtime逐项标出，网络/摄像/音频效果仍分列。C1整文档层已发布 `20261207T051911Z-653a6b31`，支持原页/来源保全、惰性快照、工程页面切换及API防降级；真实App完整OB往返与两store逐字节交叉通过，证据 `tests/MINDPLUS-DOCUMENT-C1-20261207-REPORT.md` 和 `docs/evidence/mindplus-c1-release-20261207.json`。Python等未支持页仍raw-only保全，不当作已可执行。

C2四个C++核心组件63方法已受控提取并独立验收，见 `tests/MINDPLUS-C2-CORE-20261207-REPORT.md`；C3完整typed程序上下文及前端图适配继续实现。EngineHost v1已按 `docs/design/engine-host-v1-contract-20261207.md` 实施并发布Link0.1.6官网下载，真实多文件C++构建、Python中文输入输出和进程树取消有隔离QA证据；安装包53978668B/SHA3cc1c57f…f47da7，公网完整字节证据 `docs/evidence/link-016-release-20261207.json`。当前用户安装的Link0.1.5尚未替换，网页新入口仍接入中。原Mind+ builder、全部板型与MicroPython部署链继续后续推进，不能据首批两runtime称全量完成。

C3纯程序组件已通过31项独立检查和来源复核：`program/evidence/verification.json` SHA `b41b68a6470cd64b80a6ef1453cc9b36f0c9303b70222523107b9f14a90c14f6`，54实例ABI（53静态定义及1动态条件分支）和9static helper分列；原C2 19文件保持。固定IR生成202B计数程序已交真实Host/ESP32 core2.0.17编译通过，原IR为Uno而QA明确改宿主目标，不冒称GUI或原板已测。报告 `tests/MINDPLUS-C3-PROGRAM-20261207-REPORT.md`。前端canonical图、可编辑typed块、类型事务和新宿主接入按 `docs/design/mindplus-cpp-program-frontend-contract-20261207.md` 正在实施。

固定Python三资源已部署持久 `/runtime-assets/mindplus/python/3.8.5/win-x64/` 并以公网完整字节核摘要：原ZIP124766816B/4e980…1d836fe，完整manifest1f999…2155、许可包b2b746…4c2b；证据 `docs/evidence/mindplus-python-runtime-public-20261207.json`。真实安装/启动及最终Link包另由其QA收口，资源存在不等于网页已可运行Python。SimpleList/DFString五个原库文件也已按来源和树SHA捕获到 `packages/mindplus-runtime-resources/`，待指定profile真实编译再用于前端依赖解析；随机初始化仍有板专用ADC/touch读取规则，不能填空helper。

后续C4从实际167个C++注册出口重新枚举方法，不依赖3434候选方法的addCode筛选：root发现dfr0027、sen0628、dfr1181、bluetooth四factory未被旧候选条件保留，原SHA源码已另存 `.runtime/mindplus-full-20261207/generator-closure/`。其中有真实事件方法、仅返回代码的方法及原空/注释方法，不能笼统按缺失数视为可用功能；原候选统计保留原边界，C4完整闭包审计继续。

现已观察到滚动/拉伸块有Blockly定义，但原Mind+安装包本身也将五个motion滚动/场景块及两个looks拉伸块注册为legacy no-op空函数。Craft原片段证据 `ev_4b801b060cf13b569820a5ffb2dfe02a29186d9690c576fc433ca0a2e77e9b25` / `ev_1387ddf5b101dc9014f5e9577aa0a2c32e0b50908019e3900c047a3343b9efdd`，renderer SHA847471…cb213。不能将此算成本站遗漏了原版有效行为，也不自行发明效果；仍应核精确ABI/往返并明确原遗留状态，不能显示为已实现有效滚动。碰触对象事件则有真实primitive与帽子调度，需验证其菜单和触发。

原前端负责 `docs/design/mindplus-full-compat-frontend-20261207.md` 与后续网页实现；原后端负责 `docs/design/mindplus-full-engine-backend-20261207.md` 与本机引擎/资源契约设计；独立测试负责验证。主控发布公共契约、构建、部署和矩阵结论。没有运行用户项目/实体串口/烧录，没有修改VM源或打包工厂。
