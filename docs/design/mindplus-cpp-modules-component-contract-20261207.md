# C4 C++ 模块来源组件契约

2026-12-07，主控接受 `mindplus-cpp-generator-closure-20261207.md/json` 的实际注册class审计，批准原后端在 `packages/mindplus-codegen/modules/` 实施独立来源组件。JSON SHA `441e8577c08e37c8a8f2443afcdd083c5301e3a076b55ea90d83b7b2bc728e12`。现core/program冻结不改，前端C3仍依其已审接口开发；此组件本身不等于全部模块GUI/生成/编译已接通。

## 本批实现

先保留全部167个来源入口与1463个方法槽位的状态目录，并对130个pure-body-extraction-candidate class建立可重现ESM输出。31复杂绑定组、4自由绑定未决组、sen0628无输出类及dfr1181无方法类保留明确来源和诊断，不填空实现或吞掉。具体导出方法数从这130个class的实际descriptor求和，不沿用1235等跨组计数作本批数量。

每个已提取class保留实例/static位置、原function参数、函数名自引用、body字节与descriptor语义。可以用原function expression加原生Object.defineProperty替代Babel包装，以保存named-function内部绑定和get/value之别；不得只把所有方法串成ESM method导致作用域变化。构造器仅Babel检查的证明、原class本地静态引用和所有未使用导入的移除证据均写manifest。导出class名相同但来源不同的项分别放独立模块，不以显示名合并。

脚本从锁定ASAR成员按source SHA及原范围读取，运行只解析AST/生成文件，不执行原factory/bootstrap、任意require/eval或整个应用依赖包。`--check`只比较，不写产品；源码/manifest/输出按稳定顺序，重复生成字节一致。原注释/来源/许可notice保留，不能将应用声明概括为全部native库的许可。

## 调用与能力状态

公开独立method catalog和受限调用入口：按固定registryId、scope、method定位已提取函数，调用原方法时保留this与参数及原返回值，不能全局将return自动改为addCode。静态helper维持实际静态调用语义，不当用户积木。原owner586只读取currentCode而忽略返回的调用风险保留在目录，后续adapter按明确源调用规则处理。

上下文需求逐方法显式列出。缺少函数/字段/已审static传递依赖时，在执行前给可定位诊断，不用无操作函数。模块级可变状态、未声明自由绑定、字体/Buffer/document、跨class委托和生成期随机项仍需单独实现规则；不能因某class有部分纯方法便整体载入原factory。若低层原文函数包含原空体或随机行为，保留标记，不能让UI误报已实现或确定性生成。输入IR不得携带JS函数、源码、任意URL或模块名来启用插件。

本批调用facade提供来源证明和真实参数/上下文边界；不自动给130个模块打开palette或执行许可。原块定义/参数、模式/板过滤、库版本/实际文件、完整ProgramIR与GUI保存往返逐层接入，原不可用条目继续保全并说明实际未闭合项。不得把源method数当opcode或硬件支持数。

## 上下文后续接缝

实现来源组件同时交 `modules/CONTEXT-PROPOSAL.md`：按原586逐一确定addObject/addSetup/getPin/addEvent/addConstant/addFunction/getArray/pushArray/addSetupTop等返回值、coverage、全局/事件/函数段顺序、每次生成状态初始化及绑定方式。缺方法不空置；getPin按真实源板，事件/Chart/MQTT状态按一代IR隔离，C++符号字符串不是系统串口句柄。

提案须说明如何接C3公开的纯context或需要哪些最小新增接口，不能为方便直接依赖未批准private字段、重写C3源码或与前端并行改变其接口。主控审定后继续实现context及复杂组，不能把本批来源复制作为全量任务结尾。

## 验收

逐导出函数验证descriptor/function/body/参数与原件位置SHA，校静态本地引用和自由绑定；`--check`、声明检查与有意义的定向调用测试通过。实际collector需记录并验证声明/初始化/代码输出，缺context必须失败；不构造空函数骗过调用。覆盖有代表性的参数、静态helper、状态写入、return与addCode两通道、原空槽位及未知组拒绝。全部class的纯调用闭包与真正C++库供应/编译/GUI另记，测试不执行原app、用户项目或物理设备。
