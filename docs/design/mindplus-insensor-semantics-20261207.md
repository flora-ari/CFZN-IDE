# Mind+ 自有 ADC 扩展与旧 FireBeetle 积木语义

2026-12-07，后端静态调查交接。只读原件和既有 shipped 缓存；未执行扩展脚本、Mind+、生成器或硬件。最终方案由主控冻结，本报告不修改 API 或产品。

## 原件身份

目录：`C:/Users/flora/Documents/WXWork/1688855910953915/Cache/File/2026-12/`。

| 文件 | 字节 | SHA-256 |
| --- | --- | --- |
| `cfzn-insensor-thirdex-V0.0.1.mpext` | 21388 | `302dc94af532ef49ac1e5feaf971b1f462704b66a29eef68c22466bd49c53735` |
| `模拟气体传感器.mp` | 191794 | `d1d76d65f01355401648aa2d17036819c1036a539a46e80b04f4fca3bc4e0993` |

两者均为普通 ZIP。工程 project.json SHA 为 `907dfcc8fbd6e212648319088761a988b59af2a0a6cfcec7aed59f77786bd0b2`。完整成员摘要、实际 12 个积木的 next/parent/inputs/fields，以及源码片段已写入 [同名 JSON](./mindplus-insensor-semantics-20261207.json)，供前端和测试直接读取。

工程含 page0/page1/page2，pageIndex=1；page1 为 1.8.1、cpp、writeCode 空，extensions=['fireBeetleEsp32E']、thirdExtensions=['cfzn-insensor-thirdex']。Stage 无代码，Mind+ 角色有 12 个非 shadow 块。另页保留 Python 入口/循环，不改变既有用户选页规则。

## GetSensorList 的确切语义

配置 name=ADC传感器模块、author=CFZN、id=INSensor、version=0.0.1、license=MIT；asset.arduinoC.board 原值为 `firebeetleesp32e/firebeetleesp32`。config.json SHA 为 `be07480a1f609051891e989ad7ffe340708cffbccda0c67a176ebfd6a5d6a8fc`。入口 `arduinoC/main.ts` 为 1478 B，SHA `3452b9710b5e235b90c113f8d925a00e0fb5ed1d9ceedc0cb673f5cae6776e87`。

唯一激活的导出函数对应 opcode **`cfzn-insensor-thirdex.GetSensorList`**，是 reporter，大小写敏感参数如下：

| 参数 | 形式与值 | 生成器用途 |
| --- | --- | --- |
| `Sensor` | 下拉；LightSensor=光敏、rainSensor=雨水、MQ2=模拟气体 | 函数不读取该参数，仅用于块显示 |
| `IO` | 下拉；34=光照引脚、36=气体引脚、39=雨水引脚 | 取 `parameter.IO.code` 生成 analogRead |

实际生成器完整函数：

```ts
export function GetSensorList(parameter: any, block: any) {
    let sensorIO = parameter.IO.code;
    Generator.addCode(`analogRead(${sensorIO})`)
}
```

它不增加 include、setup、对象、校准、范围换算、ADC 分辨率或衰减设置。返回 ADC 原值，不应描述为 ppm、百分比或校准后的气体浓度；也不能依据 Sensor 名称重写 IO。例如 MQ2+IO34 仍是 analogRead(34)，不能替用户改为36。

真实工程有两个该块，均为 fields `Sensor:['MQ2',null]`、`IO:['36',null]`，inputs 空。一处用于 Serial.print，另一处用于比较条件，应保留为两次独立 analogRead(36)，不能缓存合并一次读取。注释里的 SetControlList 不属于已激活块，不能顺带当成受支持功能。

就代码含义而言，可通过可信的显式映射落入当前板的原生 analogRead reporter（PIN=36），或以外部可信块定义保留 Sensor/IO 显示。应由前端设计决定 UI；两者都无需执行包内 TypeScript、加载插件或修改 VM。原生目标 pin 菜单仍需确认 GPIO36 可用，不能拿 Uno 模拟引脚替代。

## 包内 C++ 材料与实际依赖

libraries/libraries.zip 含四个文件：GD5800_Serial.cpp/.h（MP3 硬件串口库）和 SoftwareSerial.cpp/.h（ESP32 软串口）。GetSensorList 的生成器未 include 或引用它们。仅规范化此块为 analogRead 不需要复制这些库，也不需要新增串口对象、固件或服务。

发布扩展与工程嵌入扩展的 20 个非目录成员中，19 个逐字节一致；唯一差异是 libraries.zip 外层字节。两份内 ZIP 都为 7300 B，SHA 分别为 `2e7cb3e5d6e39d30eb34e7994ba086320a19d0721d83139dd4f15173dad4593a` 与 `510370047d35840c9bc76273bedf4c212ca8fb0525368e29dda05a38312aa9c1`，但四个 C++ 文件逐字节相同，摘要在 JSON 中。因此不能仅凭整个内 ZIP 的 SHA 差异声称扩展代码发生变化。

对已知版本的可信判断可核 config、main.ts 与明确字段/已使用 opcode；未知扩展或未知方法仍按原契约失败，不能用此次已知纯 ADC 结果推导可执行任意 thirdex。

## 实际旧 FireBeetle 字段与预期

| 原 opcode | 工程中的参数 | 对应代码语义 |
| --- | --- | --- |
| `fireBeetleEsp32E.fireBeetleEsp32E_functions` | 无 | 原 Arduino 启动脚本；映射时保留原 ID/next，不增加第二个启动头 |
| `fireBeetleEsp32E.firebeetle_set_serial` | field BAUD=9600 | Serial.begin(9600) |
| `fireBeetleEsp32E.firebeetle_serial_send` | fields WAY=string output、LINE=Wrap/No-Wrap；STRING 是 input | Wrap→Serial.println，No-Wrap→Serial.print；STRING 保留连接的 reporter 和后备 shadow |
| `control_loop` | SUBSTACK 指向等待块 | 无限循环，不是执行一次 |

这些旧 opcode/字段现在已由用户真实原件确认，不再仅从 2.x compatibilityId 推测。Serial 生成器的既有参考见 `mindplus-esp32-io-semantics-20261207.md/.json`；本分支未运行旧 Mind+ 引擎，不把 2.x 静态函数冒称为此次 1.x 执行结果。

本例启动后先 Serial.begin(9600)、把原浮点变量置0，再无限循环：等待5秒，println("气体指数")，print(analogRead(36))，随后执行比较条件及变量递增。两处传感器读取之间可能得到不同值，不能因相同字段而合并。

## 比较块与同日原 C++ 补证

原件 `operator_gt_equals` 的 OPERAND1 连接第二个 GetSensorList，OPERAND2 原样是 **`[1,[10,""]]`（空文本）**；不能擅自填入报警阈值。初次网页缓存仅查到定义/工具箱；同日新安装 renderer 已完成 C++ 参数链静态补证：586 的 argumentParsing 把空 text 变成带引号空串并保留 parType=text，3037 getOpParameters 去引号后明确转为数字0，所以本例生成 `analogRead(36)>=0`。这是原生成器规则，详见 [独立补证](./mindplus-gte-emptytext-semantics-20261207.md) 和其 JSON 源码片段。

若利用原生 not(lt(a,b)) 表达本例有限 ADC 数值比较，须保持两个操作数各评估一次。用 gt(a,b) OR equals(a,b) 会在某些路径重复读取 ADC，不能当作保真改写。舞台字符串比较不能直接套 C++ 数值比较规则；“存在的空 text”也不能扩大成所有缺失输入补0。本报告不据名称推断其他模式的字符串和 NaN 行为。

API 依然只需接收前端规范化后的现有归档；无需新增字段、上传任意扩展到服务器、加载动态代码或开放硬件代理。本次仅设计与证据交接，无产品、服务、部署或实体设备改动。
