# 原网页包核心冻结与 464 包定义/provider 实测交接

## 可独立验收的组件

`packages/mindplus-web-abi/` 已冻结，`source-freeze.json` 列出 487 个文件（不含清单自身），总计 34,546,036 字节。

| 文件 | SHA-256 |
| --- | --- |
| `packages/mindplus-web-abi/source-freeze.json` | `b521efbf549ec0c1773aa120a8278e4ebccabdd06db0902ca87375068d4b549d` |
| `packages/mindplus-web-abi/index.d.ts` | `4aff17bd2ebe231b693d331612f463b7ea890fd193614a8a15dc800dd6870bbb` |
| `packages/mindplus-web-abi/verification.json` | `aa2eed2406f4f19b1bda1961cb85d1eb00f3ec0d228f0a2fe7e5a0cbe3e4b36c` |

15 项定向测试、严格声明类型检查、构造 `--check`、fixture 导出及逐文件 freeze 核对全部通过。当前 Xc 的 58 个方法体摘要保持原字节，86 项词法定义与原 pinyin 闭包已提取。14 个字面量 eval 包的主体已静态解码；两种批准的固定 Function helper 已静态降低，逐处记录原 mainSHA、阶段坐标、跨度和替换 SHA。产品没有动态 eval/Function 调用。所有 461 个成功转换模块实际 import 后未执行 bootstrap/global helper。

每个固定包的 literal import 都进入 `package-imports.mjs`，供 Vite 识别分块。原类别 ID、`rawCategories`、菜单与特殊 metadata 保留；`opcodeMap` 为空，前端注册后生成唯一权威投影。`index.d.ts` 是本次公开类型。四样本的真实原构造器/provider/collector 使用受控图与假字节 transport 验过；不含原 GUI、真实 Firmata 握手、SDK 编译或实体证据。

复现命令见包内 README。完整生成的 `uno-serial.ino` / `firebeetle-serial.ino` / `dfr0027-event.ino` 分别为 178/184/325 字节，SHA 和精确原包身份记录于 `fixtures/results.json`。

## 后续独立证据，不改上述冻结产品

实际执行入口与结果位于 `.runtime/mindplus-web-definition-ledger-20261207/`。`worker.mjs` 每包独立进程/模块闭包，`run.mjs` 最多 4 并发、8 秒单包预算，及时结束自有进程。无 SDK、文件下载、串口、原 UI 或服务。定义阶段使用真实 EventEmitter、真实内存 peripheral 注册表、空工作区与明确无 Link 状态；缺端口抛具体错误，不补空对象。网络入口在子进程直接拒绝。原始首轮保留为 `ledger-initial.json`。

第一轮 433 个包成功构造并返回原 getInfo。17 个上传扩展在无主板时已构造，但 getInfo 取首个引脚的 `.value` 失败；使用实际已审 Uno 包构造出的 getDevice/getPins 后全部返回定义。另 25 个包的原 getInfo 在无主板时含 undefined 菜单，使用同一实际 Uno 源设备重新观察；两种上下文均保留。没有根据普通主板名伪造引脚，也没有证明这些扩展对 Uno 的运行兼容。

| 独立观测层 | 数量/结果 |
| --- | --- |
| 固定 research 包 | 464，保持每 mode/resourceId/configSHA/mainSHA |
| 完整静态变换 | 461；另 3 个明确拒绝 |
| 构造并返回原定义 | 450（上传 398、实时 52） |
| C++ provider | 398 个对象，3752 个声明槽位均有函数 |
| realtime provider | 52 个对象，632 个声明槽位均有函数 |
| 实际函数与固定源绑定 | 4384 个槽位全部按完整 function body SHA 找到生成文件 UTF16 跨度；同体多处保留所有候选位置 |
| 菜单数组 | 2081 个原数组、24 个源命名回调返回数组 |
| 依赖字段的 items 函数 | 44 个，未拿假字段执行 |
| 未形成定义 | 14 个，见下表 |

“有函数”只证明原 provider/声明的真实 join，不证明各函数的生成或运行语义。450 项也不等于已在原 Blockly 投影通过。research 版本集合包含原库筛选隐藏的条目；不能替代前端实际目录 selector 或 UI 分母。

## 前端必须保留的真实定义行为

完整 getInfo snapshots 和每块参数、默认值、group、submenu、boards、输出类型及特殊字段存于逐项 ledger，未把特殊参数自动降成字符串。已观察 `command/reporter/Boolean/hat/submenu`。参数还含 `slider/piano/matrix_icons/colour_palette/specialBlock_eventHead_origin/infraredBtn/text_preview/img_preview/mqtt_setting_parameter/cameralist_menu/dir_setting/block_asset/form_settings/textarea/obloq_initial_parameter/settings/note/color`。另有 9 项类型缺失/特殊非参数属性，保持原始 shape，须投影层逐项诊断，不能填 0 或猜类型。

44 个 items 函数的实际例子为 `dev-DFRobot-piPico@0.0.6` 的 `serialTypeMenu`：函数读取 `this.sourceBlock_.id`、`this.value_` 并调用真实 `sourceBlock_.setFieldValue` 切换 RX/TX 引脚。命名菜单回调的原 VM ABI 则是 `service[method].call(service, targetId)`，空工作区 targetId 为 null，已按此实测 24 项。两类 receiver 不可混同；函数 items 需前端真实 FieldDropdown 上下文验证。

现有上下文仍有 23 个空菜单数组（10 个包），不是自动有效的下拉框；逐项已有 count=0。例如 Actuator/asr/kubitMaker 等应按实际当前板型复核。`ext-DFRobot-GamepadExpansion@0.0.1` 的 `getJoystickMenu` 在 Uno 下为 undefined，原函数只对源 ESP32/MICROBIT 分支返回数组，不补任意 Uno 菜单。这里的源 ESP32 身份仍遵从原 Mind+ 板型，不偷换为本站普通 ESP32。

## 剩余 14 包的具体依赖

| mode / resourceId | 当前证据/下一接缝 |
| --- | --- |
| realtime / `ext-DFRobot-HuskyLensPro@0.0.4` | 未批准的动态 Function 构造/引用；精确表达式已记录，仍拒绝 |
| realtime / `ext-DFRobot-machinelearning@0.0.6` | 未审 Function 引用；仍拒绝 |
| upload / `dev-DFRobot-unihikerK10@0.0.11` | `new Function(""+e)` 等动态路径；仍拒绝 |
| realtime / `ext-DFRobot-AIImageIdentification@0.0.5` | 构造期需要 document/custom dialog；未提供假 DOM |
| realtime / `ext-DFRobot-IICScan@0.0.3` | 构造期需要 document |
| realtime / `ext-DFRobot-SEN0226@0.0.3` | 构造期需要 document |
| realtime / `ext-DFRobot-SEN0497@0.0.3` | 构造期需要 document |
| realtime / `ext-DFRobot-dfr0063@0.0.3` | 构造期需要 document |
| realtime / `ext-DFRobot-dfr0486@0.0.3` | 构造期需要 document |
| realtime / `ext-DFRobot-dfr0645@0.0.3` | 构造期需要 document |
| realtime / `ext-DFRobot-serialPort@0.0.2` | 包初始化读取 window.navigator.userAgent/vendor/opera；实际串口操作另走 runtime.createSerial，无原生串口模块执行证据 |
| realtime / `ext-DFRobot-BaiduTranslation@0.0.2` | 构造时创建 XMLHttpRequest，被受控环境拒绝；创建对象不等于已经发出网络请求 |
| realtime / `ext-DFRobot-Text2speech@0.0.2` | 缺真实 AIInterface；原源码还含平台判断、HTTP 接口写入与 token 请求，不能补 `{}` 使其假通过 |
| realtime / `ext-DFRobot-speechRecognition@0.0.3` | 明确 platform='web' 后，构造期调用 fetch，被受控环境拒绝 |

DOM、网络及 AIInterface 是待审真实宿主能力，不是 Link/toolchain 问题。当前定义/import/save 阶段不能因包转换成功就自动获得上述行为；前端后续需把源 hook 与阶段/用户操作准入结合。此处只提供原源码候选跨度，不擅自修改构造器、发请求或扩 API。

## 证据位置与摘要

- `.runtime/mindplus-web-definition-ledger-20261207/definition-provider-ledger.json`：逐包、两种环境、原定义、参数和 provider 状态；SHA `a93ec404a66b8cbde09de530763c72e05b38520de62e6c6db3545ad23de3665f`。
- 同目录 `provider-provenance.json`：4384 个声明槽位到原函数体 SHA/固定生成文件跨度；SHA `501cedb8e1dad17720d40da2ce495a84495e45cbb41051232064fd20d8b715aa`。
- 同目录 `remaining-hook-evidence.json`：剩余包的静态 hook 候选、mainSHA、生成 SHA/UTF16 坐标；SHA `46222289464b0f4444a1f61f26b121acf7b7a6495808e34c47ae536780ff2c51`。存在某调用不代表定义阶段实际调用，实际拒绝事件另在 ledger。
- 同目录 `verification.json`：脚本、输入冻结 SHA、输出 SHA、必要命令；SHA `d6f0b665879e3ee7584ffa86be5b5bc6820e45b10d586f56fd2a7992fb550041`。

后三份是冻结后独立观测结果；产品表内四样本能力不会被暗改为 450 项 PASS。下一产品 revision 应在主控接受本证据后，明确加入定义/provider 能力及受限 hook，再交前端实际投影/运行验收。旧 desktop 包、资源包、API、Link 均未因本次盘点变更。
