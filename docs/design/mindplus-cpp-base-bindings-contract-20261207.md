# C++ 基础 provider 与逐方法代理契约（2026-12-07，批准实施）

主控批准下附提案首批30个实例 forwarder，在隔离普通副本候选实现。原提案 14736 B / SHA256 b94abe6cc4d88c8c4c3bff67cc57881d49a435ce012de41a06ad78a0819a6adc。

1. 复用既有固定 ArduinoUno/Mp3/Obloq ESM，不执行原 factory，不复制替换已有43个函数；保留原方法体/descriptor/receiver/static self-call。
2. 单一可信 invokeModule 目录、逐 method slot 身份与状态；30条只增加组件调用能力，不把板型、GUI、Host、库状态标 ready。不扩大 SOURCE_BOARDS、不重定向源板型、不改变当前sensorUI绑定。
3. 每代绑定与参数副本独立，原 collector 单输出owner，未知 slot、未闭合自由变量和事件保持明确拒绝。helper9528候选未来合并方向须保留，不先提升其native/GUI能力。
4. 必要验收：30原body/descriptor/SHA、真实SourceContext对比base与wrapper的返回/通道/资源/coverage/显式初始化顺序，静态callee、每代状态隔离和负例。仅生成受控字符串；不跑旧工厂/SDK/设备。
5. 当前产品冻结不改；候选通过独立验收后主控再精确提升。首批完成后继续提出余下逐slot最小增量，不以30项结束全量目标。

## 原提案全文

# 基础 provider 复用与板型代理的最小合同提案

状态：静态设计，待主控批准后实施新候选。当前产品 program/context、core/modules、sink9b4e、helper9528 均未改写。此次只检查 9 组板型/串口代理及 4 组具体消费者，未重扫 167 类或 ASAR 总包。

精确方法图、源码范围/SHA、调用链、真实 receiver、参数字段读取、context 能力与原生 include 闭包在 `mindplus-cpp-base-bindings-20261207.json`；脚本 `mindplus-cpp-base-bindings-20261207.mjs` 可复现。脚本只静态读原 source unit，受控调用**已经冻结的纯 ESM**，不执行旧 factory/bootstrap、用户项目、服务或硬件。

## 1. 已闭合的基础身份

| 原 app provider | 既有固定 ESM | 方法槽 | 处理方式 |
| --- | --- | --- | --- |
| 264 | modules/generated/arduino.mjs，ArduinoUno | 17 instance + 4 static = 21 | 直接复用原类；arduino_functions 是 owner 启动标记，不能当普通生成方法调用 |
| 609 | modules/generated/mp3.mjs，Mp3 | 4 instance + 2 static = 6 | getSerial/getMP3Mode 可直接复用，无须加载旧 lib factory |
| 608 | modules/generated/obloq.mjs，Obloq | 15 instance + 1 static = 16 | getServer 可单独复用；5 个事件或 eventHeadInner 槽继续拒绝 |

provider 均为 **app/webpackJsonp** 的 dist/lib.min.js，源文件 SHA `97fbf5fcb279871affd52ae673736627654fa8473b29c6df18983975ec659520`。原 factory 范围：264=4965489–4979203，609=6785963–6794116，608=6773527–6785943。factory SHA 与逐方法 function/body SHA 已由既有 manifest 锁定。本轮对全部 **43 个实际 ESM 函数的 toString SHA**与原 function 范围 SHA 比较通过，不重复制这 43 个方法、不运行旧 factory。

原 `_arduinouno.default` 对应 ArduinoUno 类对象，不是其实例；`_mp.default` 对应 Mp3，`_obloq.default` 对应 Obloq。两个原 realm 的同号 module 不混用。caller 的 VM registry provenance 单列在 JSON；**不从 namespace 拼接猜测项目 serialized opcode**。未来 GUI/IR 开启仍需逐 declaration/getInfo、菜单、sourceBoard 和语言的确切绑定。

## 2. 两种调用 receiver 与状态证明

Nano、Leonardo、Mega 原厂模块中有 `var arduinouno = new _arduinouno.default()`。检查到的 **30 个实例委托调用**全部严格为：

```js
arduinouno.<originalMethod>.call(this, block, parameter)
```

此处 `this` 必须是本代真实 collector。不能改成 `arduinouno.method(block,parameter)`，后者会把状态写到辅助实例；也不能 `.call(BaseClass,...)`。原 module instance 仅参与方法查找，其 binding 没有写入，30 个调用无 receiver 偏移。三个 caller constructor 仅 Babel classCallCheck，基础 ArduinoUno constructor 也仅 classCallCheck；现有原生 ESM constructor 不建立字段。本轮各源方法的 AST 还记录 imported receiver 写入与 receiver-this 写入：此聚焦图均未出现直接写入；include/object/setup 等真实状态通过 collector 方法维护。

静态调用如 `_arduinouno.default.getArduinoPrintStr(...)` 的 receiver 是原类对象，必须映射成 ArduinoUno 静态成员调用。getArduinoPrintStr 内部仍以**同一词法 ArduinoUno**调用 typeJudgment；不能把方法拆成无类绑定的全局函数。JSON 给出所有 transitive 方法键与范围 SHA。其输出只是 C++ 文本；Serial/Serial1 等是生成程序中的 UART 名，跟用户电脑 COM 端口、浏览器串口及烧录端口没有自动关联。

建议后续生成代构造 `createGenerationBindings(collector)`：固定 base ESM 类来自受控 import，caller 工厂里建立原名 `_arduinouno={default:ArduinoUno}` 和本代 `arduinouno=new ArduinoUno()`，再放置原 class/defineProperty function expression。这样保留 body/name/descriptor 与词法类绑定，同时不把辅助实例或未来模块状态放到共享全局。用户文档不能传 dependency 函数、模块 URL 或自定义 factory。即便当前辅助实例已证明无字段，也不把其共享作为未来模块的默认规则。

参数同样归本代：getArduinoPrintStr 仅改局部 argument0，getSerial/getServer 只读输入。Obloq 初始化方法却会写 `loginInfo.server`/`loginInfo.iot.ip` 等嵌套输入。它们不是静态 helper 的共享状态，但后续启用时须给本代捕获的参数副本，不能反写 canonical 文档或跨代复用可变登录配置；原方法 body 保留。本批基础依赖复用不因此开放这些初始化/事件方法。

## 3. 精确可提取子集与继续拒绝项

检查了 9 组共 **204 个源方法槽**，211 个 caller 方法（含下节 7 个消费者）的 function/body/descriptor 加 constructor 共 **646 个原范围 SHA**复核通过。9 组中 194 槽满足本次 JS 依赖与已有 collector 能力闭包，可进入组件提取；这不是 194 个 GUI 可用块或 native-ready 证明。

| 类 | 总槽 / 可进入提取 | 仍阻断 |
| --- | --- | --- |
| arduinonano | 17 / 16 | arduinoNano_functions 启动标记 |
| leonardo | 17 / 16 | leonardo_functions 启动标记 |
| mega2560 | 18 / 17 | mega2560_functions 启动标记 |
| firebeetleesp32 | 18 / 17 | firebeetle_functions 启动标记 |
| fireBeetleEsp32E | 18 / 17 | fireBeetleEsp32E_functions 启动标记 |
| esp8266 | 14 / 13 | esp8266_functions 启动标记 |
| esp32s3bit | 68 / 65 | functions 标记、canvasLocalPicture 缺 addBitmapData、whenButtonPressed 缺冻结事件 IR |
| softSerialport | 6 / 6 | 无本次 JS 依赖缺口，仍有源 pin/菜单/SoftwareSerial/native 缺口 |
| max（app1213） | 28 / 27 | maxStarts 启动标记 |

**建议第一批实际实现只取 30 个实例 forwarder**，缩小提升面：

- `arduinonano`：原名 `arduinoNano_` + read_dig、read_analog、set_pwm、set_digital、read_ultrasonic、set_turmpet、serial_send、havenumberread、readserialdata、readserialIntfloat、set_serial、read_infrared、read_pin_level、timer（14）。
- `leonardo`：原名 `leonardo_` + read_dig、read_analog、set_pwm、set_digital、read_ultrasonic、set_turmpet、read_infrared、read_pin_level、timer（9）。
- `mega2560`：mega2560_digitalRead、mega2560_analogRead、mega2560_pwmWrite、mega2560_ultrasonicRead、mega2560_buzzerSet、mega2560_readPinLevel、mega2560_readTimer（7）。

这些函数保留原一条 `.call(this,block,parameter)`，其参数 ABI **完整取自 transitive callee**，不是只看空 wrapper：PIN、PINMODE、MODULE、VALUE、LEVEL、TRIG/ECHO、TONE/BEAT、WAY/LINE/STRING 与 STRING.parType/checkType、READTYPE、BAUD 等读取均在 JSON 方法闭包中。MODULE 在原 read_dig 有显式可选判断，Line Sensor 分支输出 `!digitalRead(...)`；不能把它当必填或删除分支。getArduinoPrintStr 的 six positional args 保留，WAY 的原值为 original output/string output/HEX output，LINE 的 Wrap 分支不能按 UI 汉字猜。

后续再逐条批准 8 个新静态打印消费者：leonardo_serial_send、mega2560_serialSend、两 FireBeetle 的 firebeetle_serial_send、esp8266_serial_send、esp32s3bit_serialSend、softSerialport.printStr、max.maxPrintStr。原 arduino_serial_send 本身已在纯目录。不能因为 static import 已消除就把这些板型全部标 ready。

## 4. 609/608 与 1213 的下一层可复用闭包

| 具体 caller 方法 | 精确依赖 | 本批可确认的边界 |
| --- | --- | --- |
| sen0117.init | Mp3.getSerial | 不需整个 mp3 初始化器；自身仍需 SYN6288、可选 SoftwareSerial、getPin 和 source board |
| tel0094.GPSInit | Mp3.getSerial | 不需整个 mp3 类行为；自身仍需 DFRobot_GPS、可选 SoftwareSerial 和源 pin/serial |
| microIoT.mqttInit | Obloq.getServer | 此方法闭包不含 font/esp/整个 Obloq 事件组；自身 DFRobot_MicroIot/config 仍待验证 |
| rgbEmotion8_16.showUserDefineExpressions | Maxrob.getValueByColor、Maxrob.transToHex | 两静态 helper 的闭包不依赖 264；仍需原数组/常量与 RGBPanel 库 |
| rgbEmotion8_16.showText/controlLight/lightAll | Maxrob.getValueByColor | 不能把完整 Max 类 import 误当必须附带所有串口方法 |

app1213 Max 的 instance 串口方法才调用 264.getArduinoPrintStr；其本地静态 helper getTypeForRGB/getValueByColor/transToHex/getSound 分别按实际方法图闭合。特别是上表两个颜色 helper 只需原纯 JS 运算/Math/Number 与自身参数，不因同一 factory import 264 而硬拉进整套串口依赖。可在第一批之后单独提取这两个静态方法及四个 RGB caller，body 不改；原颜色/parType、数组 repeat/coverage 和库资源仍单独验。

同理，不能因为 microIoT 其他方法有 font265/Buffer/document 而拒绝所有兄弟方法，也不能因为 mqttInit 的 getServer 已闭合就批准整个 microIoT 类。

## 5. 源 Board、Pin、串口与现有 context/native 边界

SourceContext 当前支持 arduino/arduinonano/leonardo/mega2560 等受控 source 身份，但 C3 Board IR 及 Host profile 不是同一集合。Nano/Leonardo/Mega 不能自动套 uno-avr；legacy firebeetleesp32、esp8266、esp32s3bit、max 也不能通过修改 this.board 临时冒充已支持板。FireBeetleESP32-E 的源大小写/normalization 继续保留；Mind+ `esp32` 是掌控板来源，不能借它开放通用 ESP32 的 pin 规则。当前 source/table/Host 对应关系需主控下一合同明确，本批不扩大 SOURCE_BOARDS。

原引脚/串口行为要逐方法保留：

- 264 的 digitalRead/digitalWrite 默认登记隐式 pinMode；显式 set_pinMode 用同 code-ID coverage 空串清除，再把显式语句放入当前通道。不能把默认 pinMode 统一提前或变成 always-write。
- 264 Serial 默认 begin 使用 key `Serial.begin`；显式 set_serial 清该 key。Leonardo/Mega 以完整 `SerialN.begin(9600);` 文本作为 key；FireBeetle/ESP8266 使用 `Serial`。这些不同字符串是 source ABI，不能标准化成一个新 key。
- Leonardo 原 SERIAL 参数映射 SerialPort0→Serial、SerialPort1→Serial1；Mega 另有 2/3。非法菜单导致的原 fallback 只能在底层函数保留，面向项目入口须按 VM 实际菜单拒绝，不能猜默认端口。
- SoftwareSerial.printStr 会首次登记默认对象 `(3,4)` 和 begin(9600)；initialSerialport 用 coverage=true 更新对象的显式 RX/TX，pico 走 getPin，其余源分支剥 P。只 resolve 打印 helper 不表示该板存在相应 SoftwareSerial 实现或这些引脚有效。
- 所有 native serial 名都是 C++ 运行时符号。这里没有枚举、打开、切换或恢复物理串口的行为。

第一批 transitive context 已覆盖 addCode、addSetupMainTop、addInclude、addObject、addSetup、addFunction 及 ORDER_* 常量；SourceContext 真实可提供。S3 canvasLocalPicture 缺 addBitmapData，不能空函数填过；事件方法即便 addEvent 已存在，也因 Event IR 未冻继续拒绝。

原生依赖从 source include 记录，不按库名猜安装成功：普通 digital/analog/Serial 需真实 board core；超声为 DFRobot_URM10，蜂鸣器为 DFRobot_Libraries，红外为 DFRobot_IRremote；SoftwareSerial 取对应 board core/受控库。SYN6288、GPS、MicroIot、RGBPanel 也各有单独资源闭包。Header 出现在文本或安装盘不等于当前 Host 已登记相同版本/SHA，更不等于 native-ready。报告保留 unresolved，可预览但不可假执行。

## 6. 单一 modules façade 的合并方向

建议下一契约批准后在另一个 runtime 普通副本候选实现，先不改冻结产品：

1. 既有纯目录 130 类仍直接使用原 ESM 类；provider264/609/608 只映射到这些固定类，不重新抄写方法，不执行原 imports/factory。
2. 把目录状态细化为 **method slot**（registryId + scope + descriptor kind + original name），记录 exact source SHA、transitive dependency、context ABI、参数/菜单、source board/language 和资源状态。当前按整个 class status 拒绝复杂组的旧行为保留，直到该具体 slot 获主控明确批准；不能一次把 class 设 extracted。
3. 新代理只从同一 `invokeModule` 入口分派，通过 generation-owned binding factory 为 wrapper 提供确切词法别名；同一 collector 为唯一输出 owner。helper9528 的三个局部 helper 及 15 方法后续也归同一可信目录，不再增加第二套长期 façade，也不重复登记 include/object/setup。
4. SourceProgramSink 的三传感器硬白名单后续由同一版本化可信 slot 表提供绑定规则；扩展到新 slot 须有对应 reviewedRuleId/项目 opcode/板型/菜单契约。不能用 registryId 相同就跳过匹配，也不改 VM 工厂。
5. 真正未声明的变量仍逐 slot 拒绝：microbit.microbit_wirelessReceiveData、esp32.esp32_wirelessReceiveData、radio.radio_receivingEven 的 free name，以及 Bluetooth 七个 threadName 方法，在 JSON 保留精确身份。不能假修为 window.name/空串/默认线程；兄弟方法是否可提取由自身和 transitive 图决定，不整类误放或整类概括为永久不支持。所有事件与 eventHeadInner 槽继续受 Event IR 统一守卫。

本批建议实施对象为“30 forwarder + 已冻基础类复用 + 逐 slot 拒绝”，其他 194 中的方法按后续选择推进；9 组和其余复杂组的 native/GUI 目标均未结束。

## 7. 已完成的最小受控证明与后续验收

本轮实际执行 9 次已批准 ESM 调用，结果存入 JSON，不是静态猜测：

- Arduino read_dig(PIN=13)→`[digitalRead(13),0]` 并登记隐式 INPUT；随后 set_pinMode(INPUT_PULLUP)→显式当前通道，隐式 setup 被原 coverage 清空。
- Arduino serial_send(string output,Wrap,"Hi")→`Serial.println("Hi");` 并登记 begin(9600)；随后 set_serial(115200)→`Serial.begin(115200);`，隐式项清除。当前通道和最终语句提交分离，不冒称这一步已经输出完整程序。
- ArduinoUno.getArduinoPrintStr 的原静态调用→`Serial2.println("Hi");`；Mp3.getSerial(Hardware Serial2)→Serial2、unknown→Serial；Obloq.getServer(Global)→iot.dfrobot.com、unknown→iot.dfrobot.com.cn。仅返回字符串，无网络或设备动作。

这九次调用没有执行新的 wrapper 或旧 factory；新 wrapper 仍待合同批准。实施后最小检查应比较同一个真实 collector 上 wrapper 与 base 的通道/资源片段完全一致，检测 receiver 若误绑定会失败；证明 source function text/descriptor 保持、30 条原 `.call` 参数不改、每代实例/参数副本隔离、显式覆盖顺序、静态类 self-call、未知槽/菜单/事件拒绝。真实 SDK 和 GUI 另行验证，不能把“import resolve”当成 ready。
