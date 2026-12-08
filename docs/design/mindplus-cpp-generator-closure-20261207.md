# C4 C++ 实际注册 class 静态闭包审计

2026-12-07。依据主控 v2 `generator-registrations.json` 的应用层 `webpackJsonp` 注册表，逐出口定位默认导出的 class，枚举实例/static descriptor，再核自由绑定、上下文与直接库要求。没有执行原 factory、bootstrap、用户工程或编译器。

完整数据：`mindplus-cpp-generator-closure-20261207.json`。可重现脚本：`.runtime/mindplus-cpp-audit-20261207/audit.mjs`，在项目根运行 `node .runtime/mindplus-cpp-audit-20261207/audit.mjs`。脚本只读取锁定 ASAR 成员，逐 source SHA 复核，不重新 hash 400 MB 总包，不修改原 v2 清单或产品。

## 完整盘点边界

167/167 个 C++ 注册出口均已定位实际 class，无未定位导出。共有 **1463 个方法槽位：实例1421、static42**。四个 core 的63个方法另列，不混入167注册条目，也不把 static helper 当用户积木。

逐方法保存 descriptor/function/body 原始 UTF-16 范围与 SHA、参数、自由绑定首次引用、模块声明、this/self访问、include和return行为。4389个方法范围已逐一回读原 source 核 SHA；没有发现 class/prototype 上另行追加的方法赋值。167个构造器均为 Babel class-check 包装。159个实际读取 source 均按既有摘要校验。

**这些是源码盘点数，不是支持功能数。** 其中20个空体、23个空体或仅读参数的无输出槽位，仍保留在原件清单中，不能计为有效功能。旧3434候选方法清单包含其他语言且使用启发筛选，不能作为本次 C++ 完成度的分母。

|class分组|数量|下一步边界|
|---|---:|---|
|纯方法体提取候选|130|可按来源提成独立ESM；上下文、块ABI、原生资源仍须另验|
|模块/委托绑定待审|31|携带直接绑定图；不能只复制class正文后丢掉模块函数/委托|
|自由绑定未闭合|4|10处未声明引用，先保全、诊断，不擅自补默认值|
|实例方法均无输出|1|sen0628，不当作已实现|
|无有效方法|1|dfr1181，注释不是方法|

方法分组为：1235个仅需明确上下文的纯体、217个模块绑定待审、1个直接生成期随机调用、10个未闭合自由引用。候选组也可能含空槽位/只返回值的旧接口，因此不能直接一键注册为“可执行”。

## 四个旧筛选漏项

- **dfr0027**：实际1个方法，有 `addEvent/addSetup` 输出效应；没有addCode不代表无功能。
- **sen0628**：实际5个方法，2个空体，其余仅读参数；5个都没有输出效应。
- **dfr1181**：使用 `_createClass(function DFR1181(){...})` 形态，实际0方法。全部功能文字在注释里。
- **bluetooth**：实际8方法。7处引用模块内未声明的 `threadName`；没有替它猜线程名。

另有 `microbit.microbit_wirelessReceiveData`、`esp32.esp32_wirelessReceiveData`、`radio.radio_receivingEven` 各使用模块内未声明的 `name` 作为事件ID。这是未闭合环境引用；浏览器中可能受Window.name影响，不把静态发现冒称已复现ReferenceError。精确引用和片段在JSON中。

## 原调用ABI与返回值

原586 `blockToCode` 会缓存 `new extensionCode()`，随后 `func.call(this, block, getParameter(block))`，读取 `this.currentCode`；没有接收该调用的返回值。

发现9个实例方法返回值且不调用addCode：bluetooth的8项及 `interrupt.interruptExcute`。部分方法仍登记setup/event，不能笼统说全部失效；但纯return的reporter也不能未经调用可达性/ABI审阅就称可用。下一组件保留原正文和这一风险标记，不全局把return自动改成addCode。

static helper的self参数、this别名已按源码记录；其实际调用者/参数绑定仍需提取阶段验证。当前没有static方法直接使用this的情况。

## 直接依赖和未决项

直接绑定图48项：10个委托实例、27个导入绑定、10个模块函数、1个未初始化模块状态。涉及的10个应用层provider factory已定位来源/SHA；这只闭合身份及直接边，不宣称每个使用出口的传递代码都已可纯复用。

- 委托实例主要复用ArduinoUno/Microbit等已注册class；后续按实际成员引用提取，保留调用上下文，不整体运行原factory。
- `_fontToBitmap` 模块265的完整factory涉及 `Buffer/document`，还引用2946。应按实际使用出口拆分纯编码与字体/Canvas适配；本批不递归解整个字体包，也不强迫它进入Link。
- MOTUCAMERA模块级 `serial` 有7处写入。它保存生成的C++ UART符号字符串，不是系统COM句柄；需要按一次生成事务隔离状态，不能变成跨项目共享缓存。
- MQTT的 `mqtt_whenReceivedData` 与模块函数 `getClientId` 使用 `Math.random()`。这是生成期非确定性；后续seed/ID策略须明确冻结，不能悄悄替换为常量。
- 部分模块函数（颜色、转换、迭代helper等）有独立正文及直接依赖记录；原方法使用的本地函数不能随包装一起丢掉。未用导入只有在引用证明后才允许移除。

库清单记录144种字面量header名称及8处动态include参数。header名不等于独立库，也不是资源已安装/版本已知；所有native供应状态仍为unresolved。未决版本/源码SHA/profile依赖交已冻结EngineHost资源规则，不按basename自动装库。

## C3上下文接缝

以下是“引用了该能力的方法槽位数”，不是独立积木数：

|缺项|槽位数|
|---|---:|
|addObject|823|
|addSetup|447|
|getPin|114|
|addEvent|33|
|addConstant|32|
|addFunction|30|
|getArray / pushArray|各28|
|addSetupTop|20|

其余包括事件回调、setup注释、类型输入、bitmap与提示能力，完整列表在JSON。下一批应先冻结原586纯段落/事件/数组接缝的覆盖、返回值和顺序语义，不能补空函数。getPin须按真正Mind+源板核菜单和引脚规则，不能凭本站通用ESP32名字继承掌控板规则。库缺失可保留代码预览，不能标可运行。

## 建议的下一实施批次

先对130个纯体候选按C2规则生成原生ESM：逐class/方法SHA、参数与static位置保持；移除Babel包装必须有引用/构造器证明，空槽位与原异常保留明确标记。它们先作为可调用的来源组件，不自动宣称全部块或板型已兼容。

同时按明确合同补原586纯上下文能力，再接固定IR验证。31复杂组按委托、局部函数、字体、状态和随机策略分开处理；10处自由未决先诊断保全，不用近似名称或默认值掩盖。块定义/参数/类型、真实graph→IR、native依赖、编译和GUI各自验收。

本批没有改 `core/`、`program/`、API或web。脚本回读冻结清单，已确认core19文件、program20文件摘要仍同原冻结。完整数据内 `closureStatus` 明确区分“导出class盘点已完成”与“跨模块使用出口/native运行闭包尚待审阅”。
