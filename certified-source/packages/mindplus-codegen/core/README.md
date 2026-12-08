# Mind+ C++ core component

固定原包的四类核心方法：Control、Operator、Data、Procedures，共 63 个实例/static 方法。运行时只有静态原生 ESM class、方法清单和上下文检查，不加载原应用、Blockly、VM、Node 或原第三方扩展。此组件提供局部方法生成能力；整程序遍历、typed 符号、编译和 GUI 入口尚未接入。

## 可重现命令

从项目根执行（复用已有 `apps/api/node_modules/typescript`，不安装依赖）：

```powershell
node packages/mindplus-codegen/core/build/generate.mjs
node packages/mindplus-codegen/core/build/generate.mjs --check
node --test packages/mindplus-codegen/core/test/*.test.mjs
node apps/api/node_modules/typescript/bin/tsc --noEmit --strict --lib es2022 packages/mindplus-codegen/core/index.d.ts
```

生成/来源复核使用 `source-lock.json` 中固定的本机原 ASAR、四个既有提取单元和原 renderer；ASAR 移位或来源变化时明确失败，需要审阅后新建来源身份。生成器只解析四个小单元的 AST，完整 renderer 只用于摘要和精确片段核对。`--check` 只比较生成候选，不写输出。

运行及局部语义测试不依赖安装包；逐源 provenance 测试仍读取锁定的 renderer。完整原件、factory、descriptor、参数、方法体及输出摘要见 `manifest.json`。许可来源见 `NOTICE.md` 和未改动的 `notices/`。

## API

```js
import { Operator, invokeCore, assertCoreContext, methodCatalog } from './index.mjs';

const parameters = {
  OPERAND1: { code: 'analogRead(36)', parType: 'sensor', codeType: 'string', checkType: [] },
  OPERAND2: { code: '""', parType: 'text', codeType: 'string', checkType: [] }
};
const context = { ORDER_RELATIONAL: 6, addCode: value => console.log(value) };
invokeCore('operator', 'operator_gt_equals', context, {}, parameters);
// ['analogRead(36)>=0', 6]

// 原调用约定也保留；直接用 class 时先显式核上下文。
assertCoreContext('operator', 'operator_gt_equals', context);
Operator.prototype.operator_gt_equals.call(context, {}, parameters);
```

family 为 `control | operator | data | procedures`，`methodCatalog[family].instance/static` 列出方法和上下文要求。`invokeCore` 仅调用实例方法；static helper 按原 class 直接调用。`assertCoreContext` 包含经同 class static helper 传递的要求，缺项报 `MINDPLUS_CORE_CONTEXT_MISSING`，未知 family/实例方法报 `MINDPLUS_CORE_METHOD_UNKNOWN`。原始 class 方法不插入检查代码，以保持参数与方法体原样。

参数仍包含 `code/parType/codeType/checkType`，不统一转为字符串。部分原方法会修改参数，如 `operator_stringToASCII`；完整遍历器应按原 getParameter 约定为每次调用创建新参数记录，不能把长期 IR 节点作为可变参数传入。

## 验证范围

provenance 检查覆盖全部 63 个方法的来源、正文、参数、static 位置和唯一映射。局部语义检查覆盖算术、空 text、非数值文本、优先级、单次传感器表达式、控制 yield 板族、字符串/列表库登记、过程参数类型及缺失上下文。测试替身只收集方法输出，不代表完整程序上下文、GUI 或真实编译通过。

提取保留原实现，包括 multiply/divide 的 `ORDER_ADDITIVE`、repeat-until 直接前缀 `!` 和 ASCII 方法对参数的修改；本次不静默改写这些行为。完整 value 遍历器须按原优先级语义对输入加括号，再另行评估原行为的兼容边界。

完整 typed context/IR 接缝提案见 `TYPED-CONTEXT-PROPOSAL.md`，该提案等待主控冻结，尚未实施。
