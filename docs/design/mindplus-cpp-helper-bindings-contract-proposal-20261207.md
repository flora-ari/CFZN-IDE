# 三组局部 helper 的最小实施合同提案

状态：只读静态设计，待主控批准。未改产品四组、未改 sink 候选 9b4e，未创建新 bindings 候选。依据 C4 的实际 167 类审计与 48 个直接绑定节点，本批可取 `tel0157.strToCode`、`bleKey.getKey`、`dfr0999.getSCI` 三个局部函数及所属三类的 15 个实例方法。三个 helper 均无外部自由依赖、无模块可变状态、无 this、无函数调用/构造调用；不需要因原生库依赖而更换纯提取目标，但不能据此启用真实板型或宣称可编译运行。

精确来源、函数/方法/descriptor 范围及 SHA、两套 registry/getInfo join、菜单、14 个本机原生文件 SHA 和其余 28 组缺口见 `mindplus-cpp-helper-bindings-20261207.json`。复核脚本 `mindplus-cpp-helper-bindings-20261207.mjs` 仅解析 AST、比较摘要并写本设计 JSON，不执行原 factory、helper、用户工程或编译器。本轮重新核 3 个源文件完整摘要和 51 个范围摘要：15 方法 × function/body/descriptor、3 helper、3 constructor。其余 28 组引用原已冻 C4 直接图，不冒称本轮重新完成递归闭包。

## 1. 纯代码范围与精确来源

全部 C++ 源位于 **app/webpackJsonp** realm，Babel 包装依赖是 app 的 2/4/5；VM getInfo 位于 **webpackJsonpVirtualMachine** realm。JSON 分别保存两端 loader/chunk/constructor 记录，不按同号模块混合。

| 类与 helper | 原 app 模块及源文件 | helper UTF-16 范围 | helper 完整声明 SHA256 |
| --- | --- | --- | --- |
| TEL0157 / strToCode | 3804，`dist/chunks/fea148ff503af9937ce8.chunk.js` | 3843–5082 | `c8a61d7b1c6af17fa54a6352e9e4e7fb9c8b7a15fc01744052dabc9b7c19b3ba` |
| BleKey / getKey | 3802，`dist/chunks/957e840646a59a02c7c6.chunk.js` | 3059–4504 | `6fcb09957bc9320afb9420706ab06ec7d2d116d6da826b3650c7d89ea7bb3323` |
| DFR0999 / getSCI | 3828，`dist/chunks/179162aee529f929de8c.chunk.js` | 3849–4090 | `7dc9db2f68e496c5a2069f1129dc501cd292ca8262de596d242a26944e706978` |

三个完整源分别锁定 SHA `387a23b8b4370579b77616cb5325253ee7c241c49660361de80f320e691b44f2`、`6edd6643ecab02bbd0d484e3939ff589ef95565c1781f51f53cf6bb829b73843`、`747300975884af653a77cec2222dbf0be0628a93181f25ddd9e7e36ec06c5cd6`。本机静态副本绝对路径：

- `D:/CFZN/CFZN-IDE/.runtime/mindplus-full-20261207/v2/units/968deb41da0abd29dadc.js`
- `D:/CFZN/CFZN-IDE/.runtime/mindplus-full-20261207/v2/units/62862564d29deb6ef817.js`
- `D:/CFZN/CFZN-IDE/.runtime/mindplus-full-20261207/v2/units/c1c9e28b476e493b4fb9.js`

三 constructor 都仅含 Babel classCallCheck，没有实例字段或初始化副作用。保留原 function expression、函数内部名称、参数、方法顺序、descriptor 属性与 helper function declaration；沿已验模块组件方法用原生 class 和 defineProperty 去包装，不能改成随意 arrow function，也不能把 helper 结果统一改成 addCode。helper 函数无可变模块单例，允许 ESM 共享其固定函数身份；生成状态全部归本代 collector。

## 2. Helper 与完整所属类 ABI

### TEL0157：4 个方法

`strToCode(string)` 只读参数、写局部 `code` 并 return 字符串。没有真正 JS String 调用：函数里的 `String(...)` 是所返回的 **C++ 文本**。YMD/HMS 返回组合日期/时间的 C++ String 表达式；year/month/date/hour/minute/second 返回成员表达式；gnss_num→starUserd；经纬度/方向/高度/速度/航向映射保留源拼写 `lonitude_degree`。unknown 返回空串，helper 本身不改成抛错；未来项目入口的菜单 ABI 应明确拒绝 unknown。

| 方法 | 读取 parameter.*.code | 真正输出与副作用 |
| --- | --- | --- |
| hsInit(block, parameter) | HS、RX、TX，均字符串菜单 | HS split 空格取最后一项；登记 GNSS include、UART 对象、4 条 setup；不 addCode |
| readData(block, parameter) | 无 | 登记 GNSS 对象与数据变量、数组形式 readGnssData 函数；addCode 字符串 `readGnssData();` |
| getDate(block, parameter) | DATE | 同一组 GNSS/数据对象登记；addCode(strToCode(DATE)) 字符串 |
| getData(block, parameter) | DATA | 同上；addCode(strToCode(DATA)) 字符串 |

VM `tel0157_getDate` / `getData` 均声明 dfOutput cpp=UINT32_T，然而 YMD/HMS 的真实生成表达式是 String，经纬度字段在原库中是 double，方向又显式转 char。保留这项源元数据与表达式类型差异，不把全部输出强转 uint32，也不把整个模块强定 C3 number。第一批只完成 source façade/collector；后续 typed binding 按具体菜单另冻结。

原 VM19→245→284 的 S3 菜单位于 renderer UTF-16 7603891：HS=`Hardware Serial1`，RX/TX 各为 P0/P1，默认分别 P0/P1。hsInit 只把 HS 变为 Serial1，不转换 RX/TX；不能无依据把 P0/P1 改为 GPIO 数。该菜单源与 native 库 config 都指向 esp32s3bit；当前 C3 board IR 和冻结 SourceContext 的 SOURCE_BOARDS 未包含该 source 身份，故本批不会拿 Uno/通用 ESP32 冒充它。

**初始化/顺序风险是原件事实**：hsInit 和 getDate/getData/readData 都写 code-ID `gnssobject`，collector 默认首写。若 reporter 先登记 `DFRobot_GNSS_UART gnss;`，之后 hsInit 的带参构造不会覆盖。原本机头文件没有零参数 UART 构造器，故这种生成物可能编译失败；不能静默排序或强制 coverage 修复。readData 还按固定顺序登记 date/utc、lat/lon、high/sog/cog、starUserd 和函数数组。readData 是运行时刷新数据的显式命令，getter 不替它自动刷新。

### BleKey：5 个方法

`getKey(key)` 纯 switch-return：NONE、Ctrl/Shift/Alt/GUI、箭头、导航、Backspace0、F1–F12 映射原 KEY_*；默认原样 return key。拼写 Backspace0 及方向 Unicode 都保留。NAME/WORD 是已生成的 C++ 参数文本，不能对用户字符串跳过合法转义后直接拼接。

| 方法 | 参数 | 真正输出与副作用 |
| --- | --- | --- |
| begin | NAME | BleKeyboard include、带名称的对象、setup begin；不 addCode |
| isConnected | 无 | 默认对象登记；addCode 原始字符串 `bleKeyboard.isConnected()`，VM dfOutput=BOOL |
| print | WORD | 默认对象登记；addCode print 语句 |
| sendCombKey | FUNCKEY1、FUNCKEY2、KEY 菜单 | 按顺序调用 getKey；有修饰键时逐条 addCode press，再普通键/特殊键、delay(100)、releaseAll |
| mediaWrite | KEYMEDIA 菜单 | 默认对象登记；addCode write 语句 |

FUNCKEY 值精确为 NONE/Ctrl/Shift/Alt/GUI；KEY 是 VM getInfo 指定的字母、数字、导航和 F1–F12；KEYMEDIA 是源 KEY_MEDIA_* 表。不能仅凭字符串包含 KEY 就允许任意用户宏进入绑定。sendCombKey 保留源行为：helper 结果不含 KEY 则对**原 key**加单引号，否则采用 helper 结果。原参数此处只来自封闭菜单，未来适配必须保留这一边界。

对象 code-ID 为 BleKeyboardObject。isConnected/print/sendCombKey/mediaWrite 先调用会以默认名称登记，后到 begin 的自定义 NAME 默认也不能覆盖；不能悄悄把 begin 提前。setup begin 仍独立登记，类输出成功不代表 BLE 服务在用户设备上运行。

### DFR0999：6 个方法

`getSCI(obj)` 纯比较-return：SCI1→["0x21","sci1"]，SCI2→["0x22","sci2"]，SCI3→["0x23","sci3"]，其他也返回第一组。每次调用都返回新数组，无共享 mutable array、无隐式默认设备保存状态。helper 保留 fallback；项目菜单 ABI 只接受 SCI1/2/3。

| 方法 | 参数 | 输出 |
| --- | --- | --- |
| init | OBJ | include、IIC 对象、`while(sciN.begin() != 0){delay(1000);}` setup，无 addCode |
| getKeyValueOrUnit | OBJ、KEY、VOU | raw string `sciN.getValue(KEY)` 或 getUnit |
| getPortKeyValue | OBJ、PORT、KEY、VOU | raw string，使用对象 eALL/ePort1/ePort2/ePort3 常量 |
| getVersion | OBJ | raw string `sciN.getVersionDescription(sciN.getVersion())` |
| getTimeStamp | OBJ | raw string `sciN.getTimeStamp()` |
| setRecord | OBJ、SWITCH | ON→enableRecord，其他→disableRecord；入口菜单仍限 ON/OFF |

六方法都会登记 `DFRobot_RP2040_SCI.h` 和按对象名区分的 IIC 对象。get* 的 VM cpp dfOutput 均为 STRING，KEY 是带 STRING dfCheck 的输入，VOU 只 Value/Unit。原生对象状态在生成的 C++ 程序中，不在 helper JS 中。init 不是各 getter 隐含执行的一步。

**共同通道规则**：15 个实例方法原 return 都为 undefined。原 addCode 的 reporter 是 string，不是 `[code, order]`。真实 586.valueToCode 对 string 直接透传；只在 tuple 分支做 precedence 括号判断。证据：锁定 `586-20773009.js` 中 valueToCode 局部 UTF-16 53264 起及 blockToCode 当前通道返回处。后续不能以 ORDER_ATOMIC 包装所有字符串冒称完全保留源语义。C3 当前 value emitter 要求 tuple，因此本批独立 façade 不冒接 typed C3；若要接入，应另冻结绑定级 `source-string-pass-through` 代码形态及具体输出类型规则，不改已冻 core。

## 3. 真正的状态 owner 和原生资源

JS helper 没有初始化或写入的外部状态，三个类 constructor 也不创建状态。所有 include/object/setup/function/array/currentCode 都通过真实 SourceContext 维护，每次 generation 创建新实例；禁止把其中任意表提到模块级。保留 builtin code-ID 域、首写/coverage、原函数数组与 addCode 拼接顺序。方法内 C++ 对象名是源码约定，不做前缀重命名；同名资源冲突要报告，不能偷换对象。

已找到本机实际资源，JSON 包含所有文件的绝对根、相对路径、大小、SHA 和 include 图：

| 本机资源根 | 文件数 / 包内容身份 SHA256 | 尚未闭合的原生边界 |
| --- | --- | --- |
| `D:/Mind+/Arduino/libraries/DFRobot_GNSS` | 3 / `057c5d0a437c3429b2e09acbb8b9c43644980a44a66f4ee3557b3e9c142aadbd` | config 仅 esp32s3bit=true；Arduino/Wire、条件 HardwareSerial/SoftwareSerial、S3 P0/P1 与构造器 ABI；未生成受控 runtime 资源 manifest/编译 |
| `D:/Mind+/Arduino/libraries/ESP32-BLE-Keyboard` | 8 / `9e4640b927fc8754d183fdd5e6c24203938e652cd2ed6401e3249ac38d1d4195` | config mpython/esp32s3bit；sdkconfig CONFIG_BT_ENABLED、BLEDevice/Server/HID/Characteristic、driver/adc、日志头；不能作为 Uno 库 |
| `D:/Mind+/Arduino/libraries/DFRobot_RP2040_SUAB` | 3 / `32f19f450fedd7bb3fdf03c94e352a5107d8fef74d2e5a46e1cedc58ee9351d1` | 文件名实际为 DFRobot_RP2040_SCI.h/.cpp；多板 config、Arduino/Wire/旧 WProgram 分支、NRF/ESP32 分支；尚未打入受控 Link runtime 并编译 |

包内容身份定义为按相对文件名排序的 `[path,sha256]` 数组 JSON 的 SHA，不是上游语义版本。两处 native config 没有版本号，本轮不猜版本。GNSS 头文件自述 V1.0/2023-03-07 仅为源注释证据，不代替已验发行版本。原 app 包 BSD-3-Clause 不覆盖所有原生依赖许可；后续提取保留来源和各文件声明。本轮未复制原生包到产品、未注册新 profile、未安装或运行它们。

## 4. 批准后独立候选的最小接缝

建议新目录 `.runtime/mindplus-cpp-bindings-candidate-20261207/`，先普通复制必要固定依赖并锁 SHA，不指向活动产品 junction，也不触现有 sink 候选。

1. `generated/tel0157.mjs`、`bleKey.mjs`、`dfr0999.mjs`：AST 惰性提取 15 个原 function expression 和三个原 function declaration。保留名称/参数/body/descriptor 的逐范围 proof，去除只负责 class 包装的 2/4/5；原 constructor 仅 classCallCheck 的移除单列证据。helper 词法绑定留在对应文件，不从全局 ctx 查找同名函数。
2. `manifest.json`：锁三个完整源与所有 helper/方法范围，VM/C++ registry provenance、context 要求、原生 headers 和资源状态；提供来源 `--check`。不得为复用类而执行原 registry/factory/webpack bootstrap。
3. 固定 `invokeBoundModule(registryId, method, sourceContext, [block,parameters])` façade：仅三个已审 ID 和其实际 15 方法；原 this 绑定真实 collector；保留原 return，不兜底 addCode。检查所需方法存在，真正错误给具体 code，不注入空函数。现有冻结 modules façade 对复杂组的诊断继续不变。
4. 自有 fixture driver 通过 façade 调用，再读取同一真实 collector 的通道和 finishSections。**不能调用冻结 SourceContext.callModule 来绕过其固定模块目录**；driver 显式用新 façade。Helper/方法调用层可用原 collector 的已支持 source 身份做不宣称板型有效的文本语义探针，但 GNSS 完整板型 fixture 必须等 esp32s3bit 来源/引脚/host 合同，不能标作 Uno 可编译程序。BLE 的 CONFIG_BT/runtime、SCI 的受控库资源按各自阶段独立验。
5. 只完成独立纯组件后提交主控。C3/sink 的新注册、raw-string value ABI、板型/语言 join、GUI palette 和 runtime resource manifest 都需后续明确合同；本批不泛改冻结产品、不自动把这三组加到用户可执行能力列表。

计划受控输出（**静态预期，尚未执行新候选**）：

- helper 覆盖所有 switch case、unknown/default、Unicode 菜单与重复调用。getSCI 连续两次 SCI2 返回内容相同但数组身份不同；strToCode 无 String JS 调用；getKey 默认原样返回。
- TEL0157：hsInit 参数 HS=`Hardware Serial1`、RX=P0、TX=P1 的对象文本应为 `DFRobot_GNSS_UART gnss(&Serial1, 9600, P0, P1);`，随后 readData 登记原函数数组；getDate(year) 通道为 `(date.year)`，getDate(YMD) 为 `(String(date.year)+'/'+String(date.month)+'/'+String(date.date))`。反转调用顺序须复现首次对象登记行为，不能修排序后当作同源。
- BleKey：begin(NAME 已合法转成 `"课堂键盘"` C++ 字面量) 后 sendCombKey(Ctrl,NONE,a)，通道依次为 press(KEY_LEFT_CTRL)、press('a')、delay(100)、releaseAll，原 `\n\t` 拼接保留；反序要保留默认对象名称。raw return 始终 undefined。
- DFR0999：init(SCI2) 登记 `DFRobot_RP2040_SCI_IIC sci2(0x22, &Wire);` 及原 begin 重试 setup；getKeyValueOrUnit(SCI2, KEY=`"Light"`, VOU=Value) 通道 `sci2.getValue("Light")`；SCI1/2/3 对象独立，不把 getSCI fallback 当用户菜单纠错。

最小验收包括 51 来源范围复核、AST 自由依赖证明、15 原方法原参数/return/body 一致、helper 全分支、正反序资源覆盖、两个 generation 状态独立、缺 context/参数/非法菜单失败、原生依赖明确 unresolved、无 factory/eval/DOM/用户脚本。只有真实组件检查通过后才提交新冻结与最小提升列表，不提前宣称 native 编译、GUI 或硬件已完成。

## 5. 其余 28 组的具体缺口

下表是已冻 C4 **直接图**所证明的后续任务；JSON 逐组保留 provider、直接 binding 节点、调用成员信息、import provider 和 native header 列表。直接 provider 已定位不表示其所有 export 已纯化，也不表示 native 库闭合。

| 组 | 最小缺口 |
| --- | --- |
| iobox | maqueen 实例/静态→1211→microbit421；delegate this、板型和库未验 |
| microIoT | font265→2946 的 Buffer/document，esp607、obloq608；逐 export 及资源适配 |
| microIoTCloud | font265、esp607；逐 export、字体环境与资源适配 |
| microNaturalScience | microIot 实例→1208，继承 font/esp/obloq 依赖，不能只提外壳 |
| pinpongBread | font265 字体函数、数据与 Buffer/document |
| xiamiboard | 同样需逐 font export 和数据闭包 |
| arduinoCosmoPlus | colorConversion/getCross 虽直接无依赖，仍须独立 AST 提取、ABI 与 native 板型验收 |
| arduinonano | Uno264 实例、receiver/源板分支与 native 验证 |
| leonardo | Uno264 实例/静态，receiver 和板型验证 |
| telloesp32 | Uno264 + iterator→unsupportedIterableToArray→arrayLikeToArray，保留迭代语义及 native 适配 |
| mega2560 | Uno264 实例/静态，receiver 与 Mega 引脚/串口资源 |
| firebeetleesp32 | Uno264；legacy 源板身份和 host profile 分开，串口/引脚 ABI |
| fireBeetleEsp32E | Uno264；大小写 source 身份/源分支与 host 绑定 |
| esp8266 | Uno264；ESP8266 headers/runtime/串口/引脚 |
| esp32s3bit | Uno264；S3 source 身份、pin 菜单与 runtime |
| maxbot | microbit421 实例→Uno264，receiver 和板型/native |
| maqueen | microbit421→Uno264 + colorConversion，各实际调用闭包 |
| romeo | Uno264 + UnoR3 1212 实例，后者还含 font/mp609/microbit421 |
| max | Uno264 及 Math 分支；逐方法/native profile 验证 |
| arduinounor3 | Uno264 实例及 mp609/microbit421/font265，多源依赖和字体环境 |
| motucamera | serial 未初始化模块变量及 7 个写点；每代 C++ UART 符号状态、读前初始化规则 |
| sen0117 | mp609 静态方法，选中方法串口 ABI、板型/库 |
| tel0094 | mp609 静态方法，选中方法串口 ABI、板型/库 |
| oled | font265 的具体 exports、Buffer/document/字体数据，禁止空 DOM 替身 |
| matrix8_8 | microbit421→Uno264 静态调用与 native 资源 |
| rgbEmotion8_16 | maxrob1213→Uno264 静态调用与 native 资源 |
| softSerialport | Uno264 静态方法、SoftwareSerial 及源 pin/串口语义 |
| mqtt | getClientId 与方法级 Math.random、每代 topic/event 状态；事件 IR 与可重放随机策略未冻 |

这 28 组继续保持未实施状态。4 个自由变量组与空槽也不通过此批间接启用；Python 留后续独立实施。
