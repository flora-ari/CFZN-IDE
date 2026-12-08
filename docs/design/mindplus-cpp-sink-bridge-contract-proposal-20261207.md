# C++ 程序与原 SourceContext 的统一接缝提案

状态：待主控批准。本文件细化下一批实现，不修改当前 core/program/modules/context 冻结产品。Python 独立闭包不进入本批。配套可复制类型在 `mindplus-cpp-sink-bridge-proposal-20261207.d.ts`，三条精确绑定及逐来源 SHA 在 `mindplus-cpp-sink-first-bindings-20261207.json`。

## 1. 唯一选入 API

建议只给现有 `generateProgram(ir, options)` 增加一个可选字段：

```ts
generateProgram(ir, {
  sectionSinkFactory: sourceContextSinkFactoryV1,
  emitters: reviewedSensorEmittersV1,
  limits
})
```

`sectionSinkFactory` 是 `{owner:'source-context-v1', create(input):SourceSectionSink}` 的构建时可信对象；emitters 继续使用已有 TrustedEmitter 入口，不另加 IR 函数、动态模块名、URL 或任意 C++ 类型字段。配套 d.ts 是完整新增窄接口；现有 Options 尚不接受它。工厂不可从项目文档、扩展包脚本或网络加载。所有输入 IR 仍先验证并捕获快照，再创建本代 owner；每次调用必须返回新实例，生成结束后销毁引用。

缺省不传工厂时，走当前完整原路径，包括 include 排序、格式化、初值、诊断及额外文件；不能为了统一先把旧路径也重写。传工厂时，所有输出段归 SourceContext；不创建另一套活跃 Sections/include/setup 表，也不先拼旧 sketch 再套新 finish。两条路径可以输出不同注释和格式；只要求缺省路径原字节不变。接口版本不靠未审 source SHA 自动启用能力。

C3 继续拥有 IR 验证、命名/类型/参数 ABI、逐边 walker、过程身份、只读快照、预算、依赖身份冲突检查和文件打包/SHA。SourceContext 唯一拥有代码通道、声明/初值的输出槽、include/define/object/constant/setup/loop/custom/array 等源段、排序/coverage 及最终 sketch 组合。额外文件使用 C3 独立文件登记簿，不能在其中再维护 sketch 段。依赖元数据归 C3 合并校验，SourceContext 返回 headers 和登记来源，不能因 method 无 include 就丢失 Arduino profile 依赖。

## 2. 最小实现增量及调用约束

这是下一批需要实现的增量，不能把现有 draft 声明冒称已实现：

1. program 增加公开工厂选入及 SourceEmitterContext facade；源码核心方法的 addCode/addInclude/addSetupMainTop 等委托到唯一 sink，符号/过程查询仍走已验证 C3 身份。模块只接 `callModule`，不得读取 C3 private frame/sections，也不得借 `[key:string]:unknown` 任意穿透未知上下文。
2. context 增加 typed 声明/过程登记及根/节点栈。`enterNode` 保存父节点和父代码通道并清当前通道；`leaveNode` 在 finally 恢复，检查本代、LIFO 和单次使用。调用子 reporter 之后回到父节点，父 emitter 只看到自己的通道。`callModule` 自身现有 beginNode 重置行为须与该栈适配，不生成第二份通道。
3. typed 声明按 scope + symbolKey 唯一，重复相同记录幂等，类型/名称/初值/位置不同报错。全局 number 仍 `volatile float`，局部/参数 `float`；bool/String/SimpleList ABI 不改。显式 IR 初值由 C3 转成可信 Fragment，不能拿保存的监视器值充当运行初值。局部在已验证根作用域的前导位置输出；源变量访问只能引用已登记身份，不能再生成 legacy raw 变量声明。
4. main 的 setup、loop 分开提交，void 过程登记签名、局部声明及 body；声明根保持现有 C3 规则。sink 按原 finish 顺序输出，typed 内容投到对应原槽，不能另加第二套 final 拼接。全局初值在 main setup init 槽，局部初值随局部声明，list 字符串初始化保留当前 C3 语义和明确依赖。初始化、过程头及 body 分别携带来源。
5. 非 reporter 的字符串结果由 walker 消费并 `emitStatement(rootId, fragment)` 一次；reporter tuple 回到父表达式，不直接提交 setup/loop。原方法 return 与 addCode 通道分离，return-only 方法不得兜底。header/数组/integer-key/coverage 顺序沿冻结 context，不使用 Map 插入序替代原对象序。

IR 目前没有已冻结事件/线程根：本批 `RootIdentity.phase` 只有 setup/loop/procedure。`addEvent` 不在窄 sink 接口；事件、线程、事件根或依赖事件的模块绑定明确返回 `SOURCE_EVENT_IR_UNSUPPORTED`。不能让 caller 传任意 header 字符串绕过。现有 context 能保存事件段不等于本批 IR 能安全构造事件程序。

Fragment 范围以 UTF-16 计，sink finish 返回现有 SectionResult 的片段，C3 根据已捕获 nodeId 表补 sourceOpcode 并偏移到文件。文本重排/归一化导致无法唯一定位时标 exact=false，只给可证明容器范围；不猜 token。失败时沿现有 ProgramFailure 返回 files=[]，不把半成品当成功。sink 的 diagnostic 需转换到既有 severity/code/message 域。

## 3. 首批三条真实模块绑定

这三类是外设模块，不是主板命名空间。它们的原 C++ 方法含主板分支，故首批不宣称跨板等价，只启用 `sourceBoard=arduino`、`hostProfileId=uno-avr`、`language=cpp` 的受控子集。其他板型后续按各自菜单与 host 能力加入；尤其 Mind+ `esp32` 是掌控板身份，不能借通用 ESP32 profile 偷开。

| 真实 sourceOpcode | VM chunk / 构造器 | C++ app 构造器 / 原方法 | 参数与结果 |
| --- | --- | --- | --- |
| `dfr0022_readGrayscale` | 221 / 695 | 3716 / `readGrayscale` | PIN STRING 菜单；UINT32_T reporter |
| `sen0114_readMoisture` | 243 / 733 | 3740 / `readMoisture` | PIN STRING 菜单；UINT32_T reporter |
| `dfr0076_readFlameSensor` | 233 / 728 | 3738 / `readFlameSensor` | PIN STRING 菜单；UINT32_T reporter |

绑定证据分别闭合 VM registry loader → chunk 构造器 → getInfo.id/opcode/arguments/dfOutput，以及 app586 C++ registry loader → app 构造器 → 同名原实例方法。两个 realm 独立，以各自 registry join 连接，不靠同号 moduleID 或 namespace 猜测。JSON 保留两端注册偏移、chunk/source、factory/function/body SHA。

三条 getInfo 块都没有 specials；真实 VM230 filter 对 absent specials 返回 true，并非“只看 language 数组”。getInfo 的 cpp dfOutput=UINT32_T，加 app586 的 cpp registry，构成本批 C++ 路由依据。VM chunk 属于 `webpackJsonpVirtualMachine`；菜单调用 `_index.default(board,id,opcode)`，其 VM19 → PINDATA245 → arduino264，`ARDUINOPIN` 实际列 A0–A7。初批 host Uno 仅接 A0–A5，是明确能力交集。不得把 A6/A7 静默改到别的引脚；缺 PIN 必须失败，不能使用原模块级 `getCurrentDefault` 的跨 getInfo 可变状态补值。

三条统一 TrustedEmitter ABI：kind=value、type=number、inputs={}、fields.PIN={type:'string',values:['A0','A1','A2','A3','A4','A5']}，reviewedRuleId=`c3:<sourceOpcode>:v1`。PIN 为 onlyField，不接受连线、number 强制转换或任意表达式。C3 现有菜单参数约定生成 `{PIN:{code:'A0',parType:'menu',codeType:'string'}}`；block 至少 `{id:node.id,opcode:node.sourceOpcode}`，其余字段不从用户 JSON 猜。原方法不读取 block。

可信 adapter 验证 sectionOwner 和绑定板身份后调用：

```ts
ctx.callModule('dfr0022', 'readGrayscale', block, parameters,
  {nodeId: node.id, sourceOpcode: node.sourceOpcode});
// 不再 ctx.addCode(result.code)，原方法已向同一个 owner 写入通道。
```

其余两条只替换精确 registryId/method。raw return=undefined；当前通道为 `['analogRead(A0)',0]`，C3 类型归 number，不能据 UINT32_T 把 C3 全局变量类型改为 unsigned long。三方法无自由绑定、无额外 include/setup/object/原生库登记；运行资源仍是 Arduino.h + Uno Arduino core/profile，版本/SHA 由受控 Native runtime 解析，依赖未解时只可预览。

## 4. 受控 IR 到完整程序的实际路由建议

为三条各建独立固定 IR 夹具，三者共用相同外壳：一个 number SymbolKey（显式初值 null），loop 的 `data_setvariableto.VALUE` 接对应 reporter，reporter 的 fields.PIN=`A0`、inputs={}、nextId=null；setup 可为空。源快照及 sourceBoard/profile 必须填实，不从卡片 namespace 推断。也可把三者分别赋给三个符号放入同一 loop，walker 逐输入边调用，不全局 memoize。

完整路由：C3 捕获/验证 IR → 生成稳定 cppName → sink 登记一次 `volatile float <cppName>;` → enterRoot(loop) → enterNode(set) → enterNode(sensor) → PIN ABI → 精确 `callModule` → collector.addCode(tuple) → walker 读取 reporter 并保存 Fragment → leaveNode(sensor) 恢复 set 通道 → 原 Data 方法生成 `<cppName> = analogRead(A0);` → walker 读取 statement → leaveNode(set) → emitStatement(loop, fragment) → leaveRoot → finishSections → C3 文件预算/SHA/依赖/NodeSpans → ProgramResult。

预期主文件包含 Arduino.h、一个全局声明、空 setup 和带上述赋值的 loop，采用 source finish 的原标签/格式。此为静态可实施模板，不冒称本批已运行新 sink 或原 SDK 已编译三种传感器程序。验收时要以实际 sink 输出建立固定完整 C++ fixture，再交 Native 原 SDK 编译；同一赋值 reporter 被多次引用应重复生成表达式。

## 5. 暂未闭合的最小 source binding

本批不以 130 类可调用代替语言/板型/资源闭包。下一组每个绑定仍须提供 VM registry/getInfo/过滤/菜单和 C++ registry/method join、类型/默认值、所有 this 能力及库来源。

- 31 个复杂类：逐类保留构造器字段、模块 helper、跨类实例/静态调用的真实依赖；不得临时给缺失 ctx 方法空函数。先选只需已证明纯 helper 的小闭包，独立登记状态 owner。
- 4 个自由绑定类：Bluetooth `threadName` 与 microbit/esp32/radio 的自由 `name` 保留原件异常诊断；不猜 thread 名、不用 window.name 或空串顶替。事件 IR 尚未冻结也不能先启用。
- 字体 provider265/2946 的 Buffer、document、字体数据及逐 export 闭包，需要环境适配和静态资源许可/来源验证；不把浏览器空 document 填进 collector。
- MQTT 随机 clientId/接收方法等非确定性调用，需要显式每代随机策略、种子/重放与输出身份规则；不能固定为零或悄悄改成另一算法。模块级 serial 是生成期 C++ 符号，需独立每代状态绑定，不是物理串口句柄。
- sen0628 空/不输出槽与 dfr1181 注释槽继续给具体不可生成诊断；有状态但依赖未解析的方法不得只因“pure”自动出现在 palette。所有库仍按 native manifest 解析；未解可预览但不可执行。

## 6. 批准后验收边界

最小检查为：缺省 C3 fixture 全字节/SHA不变；sink 模式 typed 全局/局部/参数与初值唯一；嵌套 reporter 通道保存恢复；三条逐边 reporter 路由与完整主文件；不合法 PIN/板型/owner/未知 opcode/事件明确失败；coverage 清空及数字键顺序；两个并行 generation 状态隔离；失败不泄漏部分文件；片段范围真实。然后将三条实际输出交受控原 SDK 编译，另记依赖版本。无需运行 GUI、用户项目或硬件来完成这一批组件接入验证。

本提案未改冻结产品、公共 HTTP、NativeHost 或部署。下一步待主控批准这一版接缝及首批绑定，再进入独立候选产品实现。
