# 下一批 typed C++ 程序上下文与 IR 接缝提案

本文件是 C2 之后的候选边界，不是新公共接口或已实现能力。当前只实现四类原方法、来源约束和局部调用 facade。以下输入图、GUI 入口、板型/扩展注册与错误 DTO 待主控另冻结；不实例化原586的 LoadedDepo/eval 路径。

## 一次生成事务

客户端捕获 `{documentId, editVersion, pageId, pageEditRevision}` 和该 canonical 页的完整项目、原始变量类型映射及已审阅语义身份，构造不可变 ProgramIR。生成器不读取页面全局 VM，也不自行切页或恢复物理串口。生成期间的集合器/符号表只属于本次调用；成功后提交同一捕获版本的生成结果。迟到结果不得覆盖新编辑或其他页面。

## 输入 IR 候选

```ts
type SymbolKey = string; // 稳定 ID，不以显示名合并
type TypeRef = { id: string; cpp: string; origin: 'explicit'|'reviewed-rule' };
type Value = { kind: 'number'|'string'|'boolean'; value: number|string|boolean }
  | { kind: 'list'; items: Value[] };

interface TypedProgramIR {
  schemaVersion: 1;
  source: { documentId: string; editVersion: number; pageId: string;
    pageEditRevision: number; adapterId: string; definitionSetSha256: string };
  board: { sourceId: string; profileId: string; registryVersion: string };
  scopes: { id: string; parentId: string|null; ownerTargetId: string|null }[];
  symbols: { key: SymbolKey; scopeId: string; sourceVariableId: string;
    sourceTable: 'variables'|'strings'|'mcvariables'|'lists'|'derived';
    displayName: string; type: TypeRef; initialValue: Value }[];
  nodes: Record<string, {
    id: string; sourceOpcode: string; reviewedRuleId: string;
    fields: Record<string, { value: unknown; sourceType: string|null }>;
    inputs: Record<string, { valueId: string|null; shadowId: string|null;
      kind: 'value'|'statement'; expectedTypeIds: string[] }>;
    nextId: string|null; scopeId: string;
    symbolKey?: SymbolKey; procedureKey?: string;
  }>;
  procedures: { key: string; scopeId: string; displayName: string;
    sourceProcCode: string; arguments: { symbolKey: SymbolKey; type: TypeRef }[];
    returnType: TypeRef|null; bodyId: string|null }[];
  roots: { nodeId: string; phase: 'declaration'|'setup'|'loop'|'procedure'; order: number }[];
  packages: { sourceId: string; version: string|null; sourceSha256: string|null;
    reviewedRegistryId: string }[];
}
```

ID、图节点、语义规则、原 opcode 大小写、源变量表都保留；未知类型不默认成 float/string。输入图只包含获支持并已审阅的节点，其他页继续 raw-only 保全。不能把“源码构造器有登记”视为该 opcode、输入和运行库都支持。

初值保留实际类型及精度，列表逐项验证；中文显示名与生成 C++ 标识符分离。作用域按目标/过程保留，不把相同变量名当同一变量。混用字符串/数值、过程参数与返回类型的推断需逐规则可解释，不能通过笼统强转让项目假成功。

## 无 Blockly 的 block/parameter 适配器

只实现四核心实际读取的受限 block surface：`inputList`、`getField/getFieldValue`、`getInputTargetBlock/getNextBlock`、`outputConnection.dfCheck_`、`category_`、过程 `procCode_/displayNames_`。所有内容来自已验证 IR，没有 DOM、原 VM 工厂或动态源码执行。未知访问立即报带 nodeId/opcode 的诊断，不返回空值掩盖缺失。

`getParameter/valueToCode/argumentParsing` 由审阅规则实现：区分 shadow 与连入 reporter、原 text/menu/number 类型、`codeType/checkType`、缺省条件和 statement 输入。每次生成新参数对象，保留原方法内部允许的修改；IR 始终不可变。值的内部优先级、请求优先级、原相同级例外和括号都显式处理，不只串接字符串。`next` 只在 statement 遍历，不能误把 reporter 连接当下一条执行。

遍历前检查引用存在、cycle、重复 statement 所有权、过程签名/调用、一致的 scope 与变量引用、输入类型和受控节点/输出预算；空输入是否可用及默认值按具体规则，不统一补0。单次值表达式按原方法需要生成一次，不隐式重复传感器/随机调用。需要多次读取或临时变量时另有明确语义规则。

## 生成上下文

上下文明确承载以下状态，不能用无操作函数替代：

- `SymbolTable`：按 SymbolKey/作用域/类型/初值建表；稳定、可复现的 C++ 命名及重名处理。原 `transTextForVar` 拼音/转义行为须确认是否逐字一致；若用新命名器必须记录新迁移规则，不能不告知地更名导致过程或变量断联。
- `ProcedureTable`：声明、参数顺序、类型、body 与返回值；3039本身生成 void，扩展的有返回过程需要单独审阅，不能仅改字符串 returnType。
- `Emitter`：输出值 tuple 与 statement 分离；跟踪 nodeId→输出范围、优先级和副作用；对 addCode/addVariable/addUserCustomFunction 提供原返回值及替换语义。
- `Sections`：声明、includes、setup main top、setup、loop、procedure、有序注入；以稳定 ID 去重，相同 ID 不同内容必须冲突报错。板系列与 `yield`/random 初始化由固定 registry 提供。
- `DependencySet`：每个已调用规则声明所需 header、库、板 core、资源文件；从受控清单取精确版本/摘要。`SimpleList/DFString/dfrobotRandomSeed` 目前只有源语义证据，不宣称现有宿主均已支持。

原586的纯缩进/括号函数可以依证据单独提取。整包586、原 Blockly94、LoadedDepo74、扩展 `eval`、进程/文件系统方法不进入浏览器纯组件。扩展部分需按主控新注册图逐构造器建立相同 provenance 和自由依赖验证，不能把静态登记数当运行覆盖率。

## 输出与宿主

候选输出 `{schemaVersion:1, source, board, files:[{path,language,bytesSha256,content}], dependencies, diagnostics, nodeSpans}`，其中顶层 sketch、附加头/源文件按稳定顺序构造；逻辑 UTF-8 文件名保留，真正落盘时由宿主执行平台路径和配额检查。此处不接网络，不自行上传或改固件。

后续 CCraft Link EngineHost 消费已冻结工作包：旧五 profile 仍走原能力协商；所选 runtime/profile/依赖必须在宿主受控清单内，源码语义 SHA 只记录来源。纯组件生成成功与宿主编译成功分别报告；编译失败保留完整生成文件及 nodeSpans，不能退回另一板型、另一语言或删块后成功。

## 下一批验收建议

先用固定小程序验证：typed数值/字符串/列表初值与重名作用域、过程前置声明和参数顺序、嵌套比较括号、单次 ADC/random 求值、setup/loop/多文件顺序、依赖冲突与未知规则拒绝。随后用真实 Uno/ESP32/FireBeetle 原件与原生成结果作差分，明确板型库范围，再交受控宿主离线编译。GUI 导入/切页事务和实体运行由主控另组织；局部 context 替身不能替代这些验收。
