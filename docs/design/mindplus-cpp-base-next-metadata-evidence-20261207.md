# 静态打印与 FireBeetleESP32-E 元数据盘点收口

2026-12-07。本文件仅归档只读证据。用户最新澄清 Link 职责后，停止新增 Link/Host 职责设计、集成和相关实施；下面的本地编译配置只是已有文件事实，不表示建议把工具链并入 Link。等待主控明确架构。没有修改产品、首30候选、前端或设备，没有执行本批新方法、SDK、服务或硬件。

证据 JSON：`mindplus-cpp-base-next-bindings-20261207.json`；只读复现脚本：同名 `.mjs`。它保留每个 slot 的原函数 SHA/闭包、VM registry、getInfo、完整 declaration 范围/SHA、字段/输入/菜单/dfCheck/inputParams、实际序列化 opcode、context 和源码 include。没有改公共 DTO 或 ProgramIR。

首30候选 verification=`ec2fc5303bea7af733304a75f61f085ba2891d1cf1b16a268e19d8c84fdc6643`，39 检查与93来源范围通过；其余盘点不回写该候选。原194个可提取槽中已实现30，因此还剩164。按此前优先级盘点8个静态打印消费者和FireE其余16槽，去重共24槽；若未来批准这24槽，原清单仍有140槽，其精确键仍在 JSON，不以本次收口代表全量完成。

## 1. 序列化 opcode 是真实源码 join

不是按名字猜前缀：VM registry loader 已绑定实际 class/getInfo namespace；真实 VM `_convertForScratchBlocks` 生成 `categoryInfo.id + '.' + blockInfo.opcode`，只有 isSpecialData/specialDataName 明确指定时采用其覆盖值。原非 primitive `serializeBlock` 又直接保存 `obj.opcode=block.opcode`。JSON 锁了两个真实函数的 renderer UTF-16范围与 SHA，分别属于 VM realm；本批23个有声明项均无特殊覆盖。

24槽中23个找到唯一活动 getInfo declaration；唯一未闭合者是 `firebeetle_set_pinMode`，在原 getInfo 里整段注释，没有活动声明。不能因 C++ 方法存在就自动补页面入口，也不能随意把它与其他设备的同名块合并。原注释可作为历史线索，但历史兼容块政策尚待明确。

## 2. 8个静态打印消费者的实际接口

共同 WAY 字段的真实值为 string output / original output / HEX output；LINE 字段为 Wrap / No-Wrap。STRING（SoftwareSerial 名为 TEXT）是 value-input，原 cpp dfCheck 是 NUMBER.concat([STRING])，inputParams.isQuote 的 cpp 值为 false；不能把所有输入当 menu 字段，或丢弃 parType/checkType 后调用静态 helper。

| slot（instance/value） | 原 serialized opcode | 额外字段 |
| --- | --- | --- |
| leonardo_serial_send | leonardo.leonardo_serial_send | SERIAL=SerialPort0/SerialPort1 |
| mega2560_serialSend | mega2560.mega2560_serialSend | SERIAL=SerialPort0/1/2/3 |
| legacy Fire firebeetle_serial_send | firebeetleesp32.firebeetle_serial_send | 无额外串口选择字段 |
| FireE firebeetle_serial_send | fireBeetleEsp32E.firebeetle_serial_send | 无额外串口选择字段 |
| esp8266_serial_send | esp8266.esp8266_serial_send | 无额外串口选择字段 |
| esp32s3bit_serialSend | esp32s3bit.esp32s3bit_serialSend | SERIAL=SerialPort0/SerialPort1 |
| SoftSerial printStr | softSerialport.printStr | SERIALPORT=softwareSerial1/2/3/4；输入名 TEXT |
| maxPrintStr | max.maxPrintStr | 无额外串口选择字段 |

这些方法依赖原 ArduinoUno.getArduinoPrintStr/typeJudgment 静态闭包，使用 addCode/addSetupMainTop；SoftSerial 另有 addInclude/addObject/addSetup 与 SoftwareSerial.h。源码中的 Serial/Serial1/softwareSerialN 是生成的 C++ 名称，不能映射为系统 COM 选择，也不自动赋予任何板型或运行能力。非FireE项的 sourceBoard、实际菜单与本机工具配置对应关系继续未定。

## 3. FireE其余16槽：字段与页面状态

下表有声明项的完整 opcode 均为 `fireBeetleEsp32E.` 加表中原方法名。每项 declaration 的 blockType、dfOutput、cpp special过滤和全部参数原数据均在 JSON，未凭简化类型覆盖原元信息。

| 原方法 | 字段 / value-input | 证据状态 |
| --- | --- | --- |
| firebeetle_set_pinMode | 源方法读 PIN/PINMODE | 活动 getInfo 无声明，页面 join 未决 |
| firebeetle_read_dig | PIN字段=D2–D13 | 声明、字段与菜单已 join |
| firebeetle_read_analog | PIN字段=A0–A4 | 已 join |
| firebeetle_set_digital | PIN字段=D2–D13，LEVEL字段=HIGH/LOW | 已 join |
| firebeetle_set_pwm | PIN字段=0/2/5/13/15/25/26/27；VALUE为RANGE输入0–1023 | 已 join；不擅改成0–255 |
| firebeetle_read_ultrasonic | TRIG/ECHO字段各D2–D13 | 已 join；依赖DFRobot_URM10.h |
| firebeetle_set_turmpet | PIN字段D2–D13；TONE为PIANO输入；BEAT为允许输入的menu | 已 join；依赖MPython.h，资源未闭合 |
| firebeetle_read_infrared | PIN字段D2/D3 | 已 join；依赖DFRobot_IRremote.h |
| firebeetle_read_pin_level | PIN字段D2–D13；LEVEL字段；TIMEOUT为NUMBER输入，默认20000 | 已 join |
| firebeetle_havenumberread | 无参数 | 已 join |
| firebeetle_readserialdata | 无参数 | 已 join |
| firebeetle_set_serial | BAUD字段：1200/2400/4800/9600/19200/38400/57600/76800/115200 | 已 join，默认9600 |
| firebeetle_readserialIntfloat | READTYPE字段=int/float/string | 已 join |
| firebeetleesp_getNumOfFloat | TARGET为NUMBER输入；NNUMS为RANGE输入0–8 | 已 join；原方法对parType及code字符串形态有分支，typed转换仍需验证 |
| firebeetle_timer | 无参数 | 已 join |
| firebeetle_macAddr | 无参数 | 已 join；源码依赖WiFi.h |

BEAT 的 onlyField 没有设true，因此按原声明是 value-input 而非纯字段。其菜单通过 getInfo.menus.beatMenu→this._initBeat 解析，真实值为 1、1/2、1/4、2、4；脚本不执行 formatter 或 getInfo，只解析返回数组和常量。其他有限菜单同样从原常量或 `_init*` 返回值取值，没有用显示文本替代保存值。

## 4. 已有 pin 文件的静态对照

读取的是现有 `.runtime/hardware/hardware.local.json` 所指2.0.17目录中的 `variants/dfrobot_firebeetle2_esp32e/pins_arduino.h`，没有调用本机服务或编译器。原菜单标签的87次逐slot观察覆盖17个不同D/A标签，均与这个文件一致：

- D2–D13 对应 GPIO：25、26、27、0、14、13、5、2、17、16、4、12。
- A0–A4 对应 GPIO：36、39、34、35、15。
- 数字/模拟菜单保存D/A宏名；PWM菜单保存GPIO数字字符串。不能把它们不加区分地改成同一组字符串。

原 profile 文件记录 source对应候选板标识为 FireBeetleESP32-E、FQBN `esp32:esp32:dfrobot_firebeetle2_esp32e:...`、coreVersion=2.0.17。这只能证明已有配置及variant文件的身份；sourceId=`fireBeetleEsp32E`与原owner normalization=`firebeetleesp32e`也分别保留。编译工具应由什么组件承担、如何连接，受用户最新架构澄清约束，本文件不作新设计。

## 5. 仍未闭合的页面与资源边界

23项 declaration/opcode/参数 join 不表示已接入页面。实际 frontend registry、typed literal/输入转换、generation class绑定、sink目录、源码板身份仍需主控后续明确；所有 nativeReady/guiReady 均为 false。本轮没有为这24项创建新实现候选。

原 getNumOfFloat 对 `TARGET.parType=math_number` 与 `NNUMS.parType=math_range` 有专门字符串处理，不能无依据把 code 全变成JS number或通过改原body补强制转换。原串口打印也依赖 STRING/TEXT 的 parType/checkType。元数据已完整留存，但还不是对 C3 类型桥接的验收。

MPython.h、DFRobot_URM10.h、DFRobot_IRremote.h 仍需明确的原生资源身份和相容性；不能因为芯片同为ESP32就把掌控板资源当FireE已就绪。WiFi.h 来自已有ESP32 core依赖，单槽实际生成/编译仍未在本轮执行。这里只记依赖，不决定新 Link/Host 职责，也没有进行部署。

首30 source组件、其余140方法键及原复杂/自由引用缺口均保留，等待主控根据用户最新要求给下一步方向。
