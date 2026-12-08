# Mind+ typed C++ 程序组件 C3

本组件把捕获后的固定 ProgramIR 生成完整 Arduino C++ 文本：typed 符号及初值、void 过程、前置声明、setup/loop、控制和 reporter 遍历、附加文件、依赖要求和节点范围。IR/调用类型见 `index.d.ts`。它使用已冻结 core 的原 63 个方法体，其中 54 个实例方法是可注册的命令/reporter，9 个 static helper 不作为用户积木。

此处没有 canonical graph→IR 适配、GUI 入口、真实板型引脚发射器或本机编译调用。后续前端必须独立验证原件、板身份、特殊 forever 的 setup/loop 拆分及实际 GUI 事务。固定 IR 测试中的 ADC 发射器只叫夹具。

## 入口与结果

```js
import { generateProgram } from './index.mjs';
const result = await generateProgram(capturedIR);
if (!result.ok) {
  // diagnostics 带 code，必要时带 nodeId、symbolKey、sourceOpcode。
} else {
  // result.files / entryPoint / dependencies / nodeSpans
  // ok 只表示成功生成代码预览，不代表编译或运行通过。
}
```

入口验证 JSON 数据及预算，然后在第一次异步摘要计算前捕获独立快照并冻结；拒绝 getter、函数、循环对象和未知字段，不调用 VM/DOM/网络/文件系统。调用方之后改变原 IR 不会混进结果。`source.documentId/editVersion/pageEditRevision` 都是非负安全整数；ID/版本沿捕获值返回。`reviewedRuleId` 固定为 `c3:<sourceOpcode>:v1`，语义 SHA 只记录来源，不作为 native 资源已可用的证明。

失败结果 `ok:false/files:[]`，不会交出半份程序；未知 opcode、缺输入、类型/过程/作用域不符、图循环、多重 statement 归属和超限都明确诊断。成功输出每个文件的 UTF-8 字节数及 SHA；附加文件的逻辑 UTF-8 名字保留，实际落盘平台检查交宿主。

## IR 与真实 ABI

- `TypeRef` 只有固定 `id`，不收工程传入的 C++ 类型文本。number→float（全局为 `volatile float`），string→String，boolean→bool，list-string→SimpleList<String>。非有限或超出 float 范围的值明确拒绝。
- 非参数符号必须提供显式 `initialValue`，过程参数的该字段为 null。Unicode/转义字符、数值以及负零被保留。列表初值只收字符串，禁止用 JS.String 猜数值转换。
- **IR initializer 是 C3 明确语义。** 原586按已使用变量注册表声明，没有发现从 workspace 初值/监视器值恢复运行初值的代码。后续 graph→IR 不能把保存的编辑器显示值当作 Mind+ 启动状态；原默认0/空String/空List需有独立映射依据。
- 原定义的 `data_addtolist` 及其他 ITEM 参数收 STRING；数字须显式经过 `operator_numToString`。原 core 直接输出 push_back 等调用，组件不补隐式转换。
- scope/稳定 ID 经 `ccraft-symbol-id-naming-v1` 生成前缀与 SHA 后缀；显示名称、SourceVariableId 和保存图不改。同名目标、过程、参数不合并。首批支持 target/global 与 procedure-local 作用域；缺少声明锚点的块级局部作用域明确拒绝，不能偷偷提升生命周期。
- 过程只支持 void、String/float/bool 参数、原占位符顺序和递归调用。先完成所有原 core 过程签名登记，再生成 body/call；递归调用不形成输入图遍历环。有返回过程另行审阅。
- reporter 每条输入边独立生成，不全局缓存传感器/随机值；每次有新参数对象，原 ASCII 方法的参数修改不会污染 IR。保留 `code/parType/codeType/checkType` 和 statement/value 区别。

原输入顺序、菜单和 C++ dfCheck 取自 53 个静态定义，来源单元/descriptor SHA 见 `evidence/source-abi.json`，运行只加载整理后的 `source-abi.mjs` 元数据。`control_if_else_special` 的原3036方法体范围/SHA也在证据中；COUNT 接收1–32的数字或数字字符串及尾部e标记，按原 CONDITION、CONDITION2…/SUBSTACK、SUBSTACK2… 索引生成。procedure 的 custom_block 与动态参数绑定到显式稳定过程 IR。

首批 number 将原 UINT32_T/INT32_T/FLOAT dfCheck 抽象为同一固定类型；源集合仍完整登记。literal 规则为 math_number/math_whole_number/math_positive_number、text、组件自己的 literal_boolean，以及三个 argument reporter。其他 literal/模块没有近似名称兜底。

## 原上下文与段落规则

`getParameter/valueToCode/argumentParsing`、段落登记、变量/过程登记和板系列的原始方法范围及正文 SHA 见 `evidence/source-methods.json`、`evidence/semantics.json`。只把三项纯格式化方法提成静态 `SourceFormatter`，没有整体实例化586、LoadedDepo或Blockly。

值输入请求原 `ORDER_UNARY_POSTFIX=1`；requested≤inner 时加括号，相等0/99例外。原 multiply/divide 的加法级优先级与其他原方法行为保留。空条件/逻辑输入按原规则取false；其他必要值输入缺失明确失败，statement空体可保留，不一律补0。C++字符串字面量使用有界 UTF-8/转义编码保全控制字符。

include/setup-top 默认首项保留并返回false，显式coverage覆盖且可以清空。include仍按原代码长度稳定排序。过程登记遵循原更新约定。setup-top、IR全局列表初值和setup roots按固定次序输出；loop roots不混入setup。nodeSpans使用UTF-16范围与1起始行号；原参数规范化或格式化无法精确反查时标记 `exact:false` 的容器范围，不伪称逐字符映射。附加文件也关联产生它的可信节点。

## 源板与 host profile

固定 registry `mindplus-app585-c3-v1` 当前只接原源板ID arduino、esp32、fireBeetleEsp32E，以及各自明确的编译fixture profile。它们是两项事实：源板决定原 generator 的语义；host profile只是后续受控工具链目标，不能从USB或当前页面显示名倒推出源板。

**Mind+ 旧 sourceId `esp32` 是 mpythonSeries/掌控板语义，不等于本站通用 ESP32。** C3只复用其已核核心 yield/random 分支，没有实现它的 P/Y 等引脚菜单解释，也不能把本站 ESP32 名称直接映射到这个源ID。通用本站 ESP32 后续需要独立 reviewed registry 身份。FireBeetle E按原init转成小写，而原585系列表含混合大小写，实际getBoardSeries为null；这项原行为如实记录，不擅自修正。其他板/profile明确拒绝。

## 依赖与可信接缝

Arduino core、SimpleList、DFString、dfrobotRandomSeed等只登记实际需要，版本/源码未知时保留null，resolution为unresolved；不生成空函数、不宣称宿主已安装或native编译通过。SDK缺失不阻断代码预览。真正的 profile/runtime/依赖供应按已冻结 EngineHost 契约另验。

`options.emitters` 只接构建时导入的可信同步函数及固定 ABI，不能来自 IR、动态URL或用户源码；禁止覆盖 builtin 注册。参数字段要有固定类型/菜单，输入要有固定 kind/type/default。发射器通过上下文登记代码、依赖和附加文件，不接受异步插件。这个接缝不等于所有旧模块已经适配。

## 预算

输入JSON5 MiB；nodes20000、symbols10000、scopes1000、procedures1000；图路径256、遍历访问100000；入口源码1 MiB、累计文件文本8 MiB，中间展开文本累计32 MiB。过程参数≤256、列表初值≤100000项、条件分支≤32。`options.limits`只允许降低公开固定预算，供受控夹具验证，不能扩大上限或截断输出。

## 可重现检查与编译交接

在项目根执行：

```powershell
node packages/mindplus-codegen/program/tools/collect-source.mjs --check
node --test packages/mindplus-codegen/program/test/*.test.mjs
node apps/api/node_modules/typescript/bin/tsc --noEmit --strict --lib es2022 packages/mindplus-codegen/program/index.d.ts
node packages/mindplus-codegen/program/fixtures/export.mjs
```

来源复核只读本机已锁定 renderer/单元并解析AST，复用已有API TypeScript，不执行原模块。若需要重新生成整理数据，运行同一collect-source命令去掉`--check`，再审阅差异。原包声明/许可与notice沿 `../core/NOTICE.md` 和 `../core/notices/`；program纯格式器的新增来源记录在上述证据中，不对第三方库许可作泛化。

固定IR及完整202字节计数器程序在 `fixtures/counter/`。`input.json`、`result.json` 与 `sketch.ino` 同源可重现，只用Arduino核心；本分支没有运行编译器。独立Link QA应把 result.files 按相对路径放入宿主隔离的 sketch 工作区，或交已批准bundle入口，不能对用户工程/串口操作。直接使用ArduinoCLI时，工作区目录名须与入口sketch.ino的basename一致。编译结果由QA另记录；之后还需真实canonical→IR与GUI验收。
