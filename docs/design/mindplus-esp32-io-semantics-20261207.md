# Mind+ ESP32 / FireBeetle IO 与串口证据

2026-12-07，后端静态交接。原始字段、官方 ZIP/main.js SHA、方法体位于同名 `.json`。只解析小包，不执行其代码，不改产品/接口。以下只证明列出的版本，不把其他版本自动加入白名单。

## 精确身份

全 opcode 为“下表设备 ID + `_` + 方法名”。版本属于设备扩展，不能和 compiler core 版本混为一谈。

| 已读 2.x 设备 ID | 包字节 / ZIP SHA-256 | 配置 compatibilityId / 旧启动头 |
| --- | --- | --- |
| `dev-DFRobot-Esp32@0.0.3` | 132798 / `4f24d8f232e0dfb93e0fe98061396236d260dd79f297a405d84fa31f22d76962` | 无 compatibilityId；**不是**旧 `esp32` |
| `dev-DFRobot-firebeetleEsp32E@0.0.3` | 109578 / `c52d6821afc145c755ef1232da246120a0fe2889fb7fa79423966a60cb3c5025` | `fireBeetleEsp32E`；保留网页旧迁移器明确列出 `fireBeetleEsp32E.fireBeetleEsp32E_functions` |
| `dev-DFRobot-firebeetleEsp32E@0.0.7` | 112032 / `40199b0ea557d6c7cfe333992c3f81e3fce2491b1da9cdba3ef26aab998fc938` | 同上；所列 IO/串口方法名和参数与 0.0.3 相同 |
| `dev-DFRobot-firebeetleEsp32@0.0.3` | 201189 / `85708033b7af4d8e16e1037c8a595bb95cd71463070ef962a92aa213fdeca9ff` | `firebeetleesp32`；旧迁移器明确列出 `firebeetleesp32.firebeetle_functions` |

官方下载 URL 模板是 `https://resource.mindplus.top/mindplus/upload/devices/<完整设备ID>.zip`。实际 [dev.json](https://resource.mindplus.top/mindplus/upload/devices/dev.json) 显示旧 `esp32` compatibilityId 属于 `handpyEsp32`（掌控板，board=mindplus:esp32:mpython）；通用板是大小写敏感的 `Esp32`（board=esp32:esp32:esp32）。不能将旧掌控板身份自动降格为通用 ESP32。FireBeetle 旧 compatibilityId 只证明身份对应，不证明所有旧方法名等于 2.x 名称；未经真实旧源码/样本确认的方法不得猜写。

## 常用方法及实际参数

| 功能 | 通用 Esp32 0.0.3 方法 | FireBeetle 两型所读版本的方法 | 精确参数与差异 |
| --- | --- | --- | --- |
| 开始 | `start` | `start` | 无参数 |
| 引脚模式 | `set_pinMode` | `firebeetle_set_pinMode` | `PIN, PINMODE`；mode=OUTPUT/INPUT/INPUT_PULLUP。通用 PIN 是 NUMBER input，FireBeetle PIN 是菜单 STRING |
| 数字输出 | `set_digital` | `firebeetle_set_digital` | `PIN, LEVEL`；LEVEL=HIGH/LOW，菜单值不可当自由文本；PIN 类型同上 |
| 数字读取 | `read_dig` | `firebeetle_read_dig` | `PIN`；描述为 BOOLEAN，生成 digitalRead |
| 模拟读取 | `read_analog` | `firebeetle_read_analog` | `PIN`；通用默认数字 25，FireBeetle 来自 anaMenu，不能将 GPIO 25 改成 Uno A0 |
| PWM | `set_pwm` | `firebeetle_set_pwm` | `PIN, VALUE`；通用 slider 范围 0–255，默认 200；FireBeetle 范围 0–1023，默认 666。不能照 Uno clamp 改值 |
| 串口初始化 | `set_serial` | `firebeetle_set_serial` | `BAUD`，输出 Serial.begin(BAUD)；没有 NO 参数，所列方法对应 Serial0 |
| 串口输出 | `serial_send` | `firebeetle_serial_send` | `WAY, STRING, LINE`；WAY 为 string output / original output / HEX output；LINE 为 **Wrap / No-Wrap** |
| 有数据 | `havenumberread` | `firebeetle_havenumberread` | 无参数；描述 BOOLEAN，生成 Serial.available()；不能不考虑上下文就把数值长度当严格布尔值 |
| 读字节 | `readserialdata` | `firebeetle_readserialdata` | 无参数；生成 Serial.read()；目标 opcode 必须同时存在于 Blockly 描述和编译器，不能只凭名字猜 |
| 读整数/浮点 | `readserialIntfloat` | `firebeetle_readserialIntfloat` | `READTYPE`，需单独核对；本轮不可当作读字节 |

通用板的 NUMBER PIN 可携带表达式；若目标 OpenBlock 仅支持静态 pin 菜单，只能提取经确认的字面值或明确拒绝，不能吞掉 input、随意选默认 pin。所有 fields/inputs 必须按源定义和目标定义分别校验，同名同时出现不能静默取其一。

目标 PWM 还需特别核对：固定 OpenBlock `arduinoEsp32/arduinoEsp32.js` 描述把 PWM OUT 定义为 UINT8_NUMBER（默认 255）。因此 FireBeetle 的 0–1023 输入不能不经等价方案直接落入该目标块；保守做法为明确拒绝无法保真的 PWM 分支，保留其他 IO/串口支持。

## 初始化与输出语义

四包的方法均明确：数字写入向 setup key `set_pinMode_<PIN>` 添加 `pinMode(PIN, OUTPUT)`，数字读取添加 INPUT，priority=9。显式 set_pinMode 以同 key、空 code、最后参数 true 清除默认 setup，然后在自身位置生成 pinMode。不能凭 GPIO 名称改默认模式，也不能省掉隐式设置。

串口 send/available/read 向 setup key **`Serial`** 添加 `Serial.begin(9600)`，priority=9；显式 set_serial 以该 key 空 code / true 清除默认，然后在本身位置输出 begin。Uno 0.0.3 的对应 key 是 **`Serial.begin`**，同样语义，不要把字符串 key 当可跨板直接共用的实现。

string output 根据 Wrap/No-Wrap 生成 println/print；original output 是 write，HEX 输出另有类型/进制行为。只支持 print 时应拒绝另外两种方式，不得换名成功。Uno 小包也已复核：不换行常量同样是 **No-Wrap**，不是 NoWrap。

本轮元数据可复核闭包：源 ID/版本与完整 ZIP SHA → 小包 config 身份 → getInfo 的 opcode/参数/常量 → 对应 generator 方法体 → 目标板描述和 compiler 同时支持 → 规范化后生成真实源码验证。未完成的目标 alias 或旧方法保真映射如实标未支持，不增加 API 或 VM 补丁。

Uno 原件的完整 next/parent/fields/inputs 与初始化规则已另交 `mindplus-uno-blink-semantics-20261207.json`。本分支未运行编译、服务或物理串口。
