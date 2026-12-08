# Mind+ C++ 核心生成器静态依赖交接（2026-12-07）

本次只读取原包、已有提取文件并解析 JavaScript AST，没有执行原 factory、用户工程或生成的 C++。可复核数据在 `mindplus-cpp-core-closure-20261207.json`，采集脚本在 `.runtime/mindplus-core-closure-20261207/collect.cjs`。这份证据确认四个核心模块的来源及有条件的纯 JS 依赖闭包，运行等价性、原生编译库完备性仍交独立组件验证。

## webpack 上下文

`D:/Mind+/resources/app.asar` SHA-256 为 `48c783ff8b907f98728179b9abf8311b5e4d05db7a570165101147f9b0ee1f59`。原 `dist/index.html` 按顺序加载 `vendor.js`、`lib.min.js`、`chunks/d499c0b3eabcd3c5bbad.chunk.js`。最后两者的完整文件 SHA、表边界、factory 字节 SHA 见 JSON。

应用层 renderer 顶层注册到 `window["webpackJsonp"]`，注册表为 `Array(25).concat([...])`。C++ 3036、3037、3038、3039 都是这张外层表的直接 factory，不在内嵌 VM 或 Blockly 表内。`lib.min.js` 的 bootstrap 接管同名 JSONP 数组，将 `moreModules[moduleId]` 写入其闭包内 `modules`，调用 factory 时传入该闭包内的 `__webpack_require__`。因此它们的 require(2/4/5) 确实解析到 lib 中的 Babel helper；不是按相同数字猜测。

AST 同时确认 renderer 对 27、612、1231 的外层槽位均为空，故这些间接 helper 也来自 lib。纯 helper 图为：`2`、`4` 无依赖；`5 → 612 → {27,1231}`，`1231 → 27`。这里的 27 是应用层 typeof helper。

舞台 VM 是应用层模块 32 中另一套 bootstrap：其私有表从 renderer UTF-16 偏移 **4777793** 开始，基表 637 项，接管 `window["webpackJsonpVirtualMachine"]`。steppermotor 原 chunk `0019baa0a7db94b5e331.chunk.js` 同样注册该全局（chunk146，模块778），因而它的 require(19) 解析到 VM 私表 common19，再到 VM62；不是应用层 lib19。VM230、19、62 的准确 factory 起止及 SHA 已记录。JSON 内的所有 offset 都是完整已解码 renderer 的 UTF-16 索引，不能当作 UTF-8 字节偏移。

此处仅以 steppermotor 示范外部 chunk 的上下文绑定。**954 是 specials 的条数，不是本轮待查的模块 ID。** 全部 specials 的外部源绑定由主控 `registrations-realms` 证据另行覆盖；主控已报告其 v2 清单中 308/308 个 chunk 属于同一 VM JSONP，且 language-rules 已断言所有 specials 来源都在该集合内。本报告不重复认证该全量结论。

## 四个核心模块与可复用边界

| 应用层模块 | 用途 | 现有提取文件 SHA-256 |
| --- | --- | --- |
|3036|Control|`84f541e982cf7a1f42b84beac2ddeaa51f4368563a0c5cd977baf7cba82e0805`|
|3037|Operator|`1b9b0761394d37ca3df6e44d91a4e0ca2f909d17c19b4bc1fffa3495dc173482`|
|3038|Data|`426dc5d0d2c83f098d3562bc4f71963ba5333b76538360ff279e8cf9fa93a4bf`|
|3039|Procedures|`99f8e671330dc54a33a2a43529a4ef1c490efbf8b0c3b845f09f896794379f57`|

提取文件包含原清单包装，因此该 SHA 与 JSON 中只取 factory AST 文本的 `factorySha256` 不同，两种身份分别记录。原清单保持不变。

四模块本体生成字符串并调用生成器上下文，可独立复用。3037 和 3039 仍各有一条 `require(191)` 的 `_util` 导入，但 AST 文本中的 `_util` 标识符仅出现一次，即导入声明本身。**只有显式记录并移除这两条未使用导入后**，四模块的模块初始化依赖才收敛为六个 helper。若直接执行未改原 factory，仍会加载应用层191，不能宣称已避免其更大依赖图。应使用限定的 AST 转换并记录原/变换后摘要，不做任意源码替换。

应用层3029语言选择器依赖586；586导入四模块并提供 Arduino 生成器。586整体归为 **adapted**：它还依赖原 Blockly94、LoadedDepo74、拼音217等，并在原第三方扩展路径使用 `eval(jsCode)(this)`。独立组件只能提取审阅的纯函数和上下文实现，不整包载入586，也不接收工程内任意 JS。

必要上下文包括操作符优先级、输出/头文件/变量/函数/初始化登记、括号与缩进、板系列、变量重名处理。JSON 已列出四模块 `this`/`self` 所访问的属性。特别注意：

- 参数不只是 `code`，还包括 `parType`、`codeType`、`checkType`；默认输入、shadow、字段文字与输入连线都影响原语义。原3037的空 text→0仍按已有实证处理。
- Data 读取 `block.getField(type).text_` 并经 `transTextForVar`；原函数还处理中文拼音与变量重名，不能替成简单去非 ASCII。
- Procedures 读取 `procCode_`、`displayNames_` 和 `custom_block`；不能只用 SB3 JSON 的表面 opcode 而遗漏 mutation/参数类型。
- Control 的静态 `getYieldCode(self)` 读取 `board/getBoardSeries`；microbitSeries、mega2560Series、mpythonSeries 注入 `yield();`。空实现会改变生成结果。

## 编译与许可边界

纯 JS 模块闭包不等于 C++ 可编译闭包。原代码显式请求 `SimpleList.h`、`DFString.h`，部分 random 路径登记 `dfrobotRandomSeed()`，板型还决定 `yield()` 等运行时函数。其受控库、Arduino core、profile 与宿主编译应按主控已冻结 EngineHost 契约另验；本次没有宣称这些库已安装、可用于任意板型或实物通过。

MindPlus package.json 的 BSD-3-Clause 身份不自动覆盖所有第三方依赖。独立组件保留源码来源、原始 SHA、变换规则和许可/notice；Babel helper 等依赖按实际包来源分别记录。本文不改 OpenBlock VM 工厂，不扩大 C1 API 产品冻结范围。
