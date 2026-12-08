# C++ 完整程序上下文 C3 契约

2026-12-07，主控批准原后端会话在 `packages/mindplus-codegen/program/` 实施独立程序生成组件。已冻结 `core/` 保持；不修改前端 C1、API 或 VM。基础结构采用 `core/TYPED-CONTEXT-PROPOSAL.md` 的 ProgramIR/BlockSurface/Sections 提案，以下决定优先。后续前端负责已审阅 canonical graph→IR 与实际 GUI 接口，此组件自身不能称 GUI/全部板型完成。

IR source.documentId 使用现网页会话的非负安全整数，其他快照版本亦同；pageId沿现四种固定ID。捕获后的 IR 不变，生成不读 VM/DOM/文件系统/网络，不操作 Link 或页面；node spans关联原 nodeId。纯组件只产出文件、依赖要求及明确诊断。不能给编译/运行成功标记。

TypeRef输入只接收固定类型ID，C++类型拼写由本组件表派生，不信任工程中的任意cpp类型字符串。首批为number→float、string→String、boolean→bool和list-string→SimpleList<String>。保留初始值的类型/Unicode/数值，不把未知类型或非有限数改为0。列表存储及数字转字符串按原已审规则实现，不能因通用JS强转改变内容；没有足够依据时报告具体节点/符号。

number的全局声明遵从原586 getVariableCode的`volatile float`，参数/局部另按其范围规则，不遗漏volatile影响中断/等待。IR显式initialValue与原项目保存的编辑器监视器值不是同一事实：原586只声明注册变量，未见把workspace的当前变量/列表值写成启动initializer；后续graph→IR必须明确原C++运行默认0/空String/空List与显式初始化积木，不能擅把编辑器值当烧录初值。IR自有显式初值仍按其类型生成，原值在完整文档保存层照常保全。首批list-string初值可只接受字符串；不猜数字列表初值的隐式格式。静态定义将data_addtolist.ITEM限为STRING，原方法直接push_back，不自动添加String(...)；数字须经已审阅operator_numToString显式转换。其他列表方法也逐个按定义与方法ABI核对，不沿用这条规则猜测。

SymbolKey、Scope和过程键必须稳定、唯一；同名不同目标/过程不合并。显示名称仍原值。生成标识符可采用明确版本的`ccraft-symbol-id-naming-v1`：安全可读前缀加稳定ID摘要后缀，避免删除中文或拼音碰撞；此为生成器命名规则，不能改保存图中的变量/过程名称。原core通过text_请求名字时，由BlockSurface/上下文把它对应回当前已验证的符号/过程，不靠显示名全局查找。初值、全局/局部声明、参数和引用必须同一身份。

节点注册先闭合63个core方法中的命令/reporter及其真实参数ABI，另提供固定literal和argument reporter规则；static helpers不当作用户积木。foreach/有返回过程/其他板或模块不凭近似名称映射。原3039为void，先实现其参数类型/顺序、前置声明、调用和递归；有返回过程另按实际源语义扩展。扩展发射器接缝仅接受构建期固定可信函数/ABI，不接受IR内的脚本、函数源码、动态URL或任意eval。

遍历之前完成图引用、scope、类型、过程签名、statement归属和cycle检查；过程递归与恶意图cycle分开。statement按next顺序，reporter按每条输入边生成且每次参数对象独立，不能全局memoize导致循环内传感器只读一次。每个输入表达式在其消费处按原语义单次使用，不能把>=改写为重复调用。参数必须保留parType/codeType/checkType和statement/value区别。缺省值、括号与相同级例外从原586的纯解析/括号方法静态核定，不单看源码字符串猜。

原core方法体维持C2逐字来源。完整上下文必须完成addCode/addVariable/addInclude/addSetupMainTop/addUserCustomFunction等真实返回值、登记和顺序。Sections的去重/coverage按已审原586方法语义，不能统一“同ID即报错”而破坏显式pinMode清除隐式初始化等合法覆盖；没有规则授权的冲突才报错。缺方法不填空函数。原boardSeries与yield、random初始化规则单独记录来源并仅用已核板ID，不以USB信息猜。

IR roots明确setup/loop/procedure/declaration阶段；生成器按给定已验证阶段组织唯一setup/loop和前置声明，不把所有启动链塞进loop。source graph→roots的特殊forever拆分由后续前端适配按原行为验证；普通嵌套control_loop保留其原方法。输出稳定、可复现，包括Arduino.h、全部声明/初值、过程和有序include；支持附加头/源码文件的结构，不先写入宿主。

依赖要求从实际调用规则收集，区分“需要库”与“资源已解析”。SimpleList/DFString/随机初始化不能空实现或默称宿主已有；可先产出精确依赖需求和代码预览，未解析的依赖不得标可执行。版本/源码SHA/库实际供应随后接已冻结EngineHost，必要静态提取库来源先报主控。SDK缺失不能阻止代码预览，也不能冒编译成功。

输入图沿项目5MiB JSON边界；过程遍历、输出各有明确可测的预算。首批入口源码最多1MiB，累计生成文本最多8MiB；超限明确诊断且不改输入，不截断。不得通过无限循环或递归撑死编辑器。诊断带code/nodeId/symbolKey/源opcode等可定位信息；所有失败在结果层明确，不给空程序success。

验收先固定IR：混合number/string/list/boolean及Unicode初值、同名多scope、void过程顺序/参数/递归、嵌套比较/算术括号、setup/loop拆分、core控制yield板族、single-evaluation及原参数副作用不污染IR、重复/未知/缺省/预算拒绝。调用可信测试ADC emitter只能叫夹具，不冒主板实现。然后同一产物提供真实可编译小程序，交独立Link QA编译（不串口），并与前端真实canonical原件的适配另验。不能到局部字符串测试就停止整个引擎任务。
