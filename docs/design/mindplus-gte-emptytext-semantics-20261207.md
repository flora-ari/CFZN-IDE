# 旧 Mind+ C++ 比较块：空 text 参数补证

2026-12-07，同日原安装补证，替代 `mindplus-insensor-semantics-20261207.md` 中该项待核结论。仅静态读取源码，未执行生成器、用户项目、插件或硬件。

结论：用户“模拟气体传感器.mp”的 `operator_gt_equals` 右输入 `[1,[10,""]]`，在旧 C++ 路径生成 **数字0**。本例比较为 **`analogRead(36)>=0`**，这是旧生成器的空文本转换规则，不是导入器填入报警阈值。

## 来源与 C++ 注册链

原 renderer：`.runtime/mindplus-sensor-20261207/shipped/dist__chunks__d499c0b3eabcd3c5bbad.chunk.js`，60021929 B，SHA-256 `8474711b476369ea3b3ceec5e51df9f40930b88b40704f48632a22d50c2cb213`。完整片段、0-based UTF-16 位置和原件 SHA 见 [补证 JSON](./mindplus-gte-emptytext-semantics-20261207.json)。嵌套 bundle 有重复模块 ID，以下同时固定 renderer 位置，不使用短名 stub。

主控提取的 `modules/3029-42584334.js` 中 updateGenerator 在非 MicroPython 的 Arduino/C++ 路径构造 `_index2.default('Arduino')`，其 import 指向 require(586)。本分支已只读核对该语句；renderer 中 586 起点 UTF-16 20773010，import require(3037)，并把 `_operator.default` 注册为 extensions.operator。3037 起点 42967562，因此此次比较来自 Arduino 生成器，而非另一个 Python 实现。

## 参数逐步转换

| 阶段 | 源码位置（UTF-16） | 实际行为 |
| --- | --- | --- |
| 归档 primitive | 5966972 / 5992616 附近 | TEXT_PRIMITIVE=10；反序列化为 opcode=text、fields.TEXT.value 取原始字符串 |
| getParameter | 20822723 | 取 input.type；普通 primitive 交给 argumentParsing，并把原 type 写入 parameter.parType |
| argumentParsing/text | 20864351 方法内 | 读取 text_；无论文本是否可转数值，都加首尾双引号，因此空文本成为 code=`""`；parType 仍为 text，codeType 为 string |
| operator_gt_equals | 3037 内 | 将两个 code 和两个 parType 交给 Operator.getOpParameters，随后拼接 `par[0] + ">=" + par[1]` |
| getOpParameters | 42981514 附近 | 当 type2=text 时去掉首尾引号；明确执行 `p2 = p2 === "" ? 0 : p2`，再做 Number 转换 |

所以右输入是一个**存在的空 text shadow**，不是缺少输入块。两种情形在 getParameter 的分支不同，不应把“空 text→0”扩大成所有缺失输入都补0。文本 shadow 对应的 JSON `[10,""]` 和比较块的输入结构已在真实原件中直接确认。

左输入是 GetSensorList 的 reporter，parType 不为 text，code 保持 analogRead(36)。该比较只读取一次左操作数；工程前面的 Serial.print 仍是另一次独立读取。不能用 `gt OR equals` 重写后重复读取 ADC，也不能把两处读取缓存合并一次。

本补证只覆盖已核定的旧 C++ 数值路径；舞台字符串、Python/MicroPython 和其他特殊值仍需各自语义证据。前端可据此实现该真实案例，无需新增 API、Link 包或复制未使用的传感器库。
