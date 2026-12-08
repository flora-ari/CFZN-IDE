# C++ 纯核心组件 C2 基础契约

2026-12-07，主控批准原后端会话在独立 `packages/mindplus-codegen/core/` 实施，不触碰前端正在开发的 C1 或已冻结 API 文件。本组件为完整 typed C++ 生成引擎的基础，不能以方法可调用代替完整程序/真实编译/全部板型支持。

来源固定于 `mindplus-cpp-core-closure-20261207.json` 的应用层 webpackJsonp 3036/3037/3038/3039，不能混入内嵌 VM/Blockly 表。构建使用惰性 AST、逐 SHA 校验原件/源码单元，严格提取同一 `_createClass` 调用的原实例与 static descriptor。输出独立静态 ESM 的原 Control/Operator/Data/Procedures 原生 class 方法，保留原方法体、参数顺序与静态 helper 引用；不得动态 eval、require 整个应用或执行原 bootstrap。

生成输出不携带 Babel 类包装，使用现代浏览器原生 class 语法；因此不需复制 Babel helper 闭包。构建必须证明方法体所有自由依赖都在该 class/明确 JS 全局或适配上下文内；发现无法归属的外部变量就停在该单元并说明，不能给空函数替代。Operator/Procedures 的未使用 util191 导入随 factory 包装移除，逐 AST 引用核只有原导入，保留变换记录与出处。

接口按 family 暴露原 class 及可用方法名。调用命令保持原 `method.call(context, block, parameters)` 约定；parameters 包含原 parType/codeType/checkType/code 等，不能此时统一压成字符串。上下文所需方法/优先级/板身份明确列出，实际传入缺项应明确失败。本批不挂全局 Blockly，不改原代码生成器、VM 或 factory。

输出同时保存来源 ASAR/SHA、sourcePath、realm、factory/原提取单元 SHA、各 descriptor/method 范围与原方法体 SHA、转换脚本/输出 SHA 和许可出处。保留原源文件声明及 enclosing package 许可记录；不能把总包声明泛化到未知第三方依赖。

基础验收：四 class/全部已声明方法映射唯一且方法体/参数/static 位置逐源一致；算术/空 text/非数值/优先级/单次求值、控制 yield 板族、字符串及列表登记、过程参数类型的独立方法语义检查。测试上下文替身只证明局部字符串生成，必须如实标记，不能称真实 GUI 或整程序编译通过。无网络/串口/用户工程运行。完成后提交可复现生成命令、冻结证据与 API，不自行接前端或部署。

随后完整程序上下文必须承载 typed symbols/作用域/初值、过程声明与返回、输入/statement 遍历与优先级、setup/loop/多文件与库依赖；由主控另冻结输入图及 GUI 入口后整体验证。不得把原 586 的 LoadedDepo/eval 路径整体实例化。
