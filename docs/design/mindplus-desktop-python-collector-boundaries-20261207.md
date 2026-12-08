# 桌面 Python 收集器的实际接缝

本轮静态核对的是原 app/webpackJsonp module3415，范围来自已经独立确认的第三引擎注册图。原 factory 字节截片保存在 `.runtime/mindplus-desktop-python-context-20261207/source-factory.js`，其原始范围／摘要在 `source-proof.json`。静态探针 `inventory.mjs` 解析包装后的合法函数，找到一个原 Python 构造器和 85 个 descriptor 方法；完整函数原文、参数、body/function SHA 和原 renderer UTF16 位置见 `collector-inventory.json`。初轮探针只匹配裸 callee，未识别 `(0, _createClass2.default)`，已修为原精确表达式；未执行原工厂。

这些方法还不是一个可运行的 IDE collector。构造器继承 module94 的 Generator，设置原 ORDER、注释位置常量和 FUNCTION_NAME_PLACEHOLDER_；绑定 11 个核心 provider 与 operatePy。异步模块加载依赖原 registry；参数解析、提示及中文变量转换还引用原加载目录、格式化消息、Blockly 变量模型和拼音函数，不能用空对象或伪全局填过。

与 MicroPython module1120 的实际差异包括：

- init 增加 defineCode、markEditorTips、inlineCodeInit、pySerialMsgList，并由 needMainProgram 决定 Python 文件标签。
- finish 的固定拼接顺序为提示、标签、远程库路径、import、declaration、define、自定义函数、事件、init、with、while；随后执行原空白规整。getImportBySSH 读取真实 operatePy 的远程连接和第三方路径，不能把它与本机包安装或本机 Python 运行混同。
- addCode 接收原字符串／数字／二元表达式数组，保留返回通道类型与 precedence。getInlineCode 会原地 splice 主体数组；getWhileCode 识别数组第二项的 while True 标记并 splice 前两项。因此将来 finish 必须单次封口并缓存结果，不能靠重复调用原 getter 获得幂等性。
- addWith、列表／元组范围 helper、自定义函数和事件的缩进／全局变量规则均需要本引擎原规则，不能套 C++ 分号、setup/loop 或 MicroPython 的哨兵位置。

后续组件合同需要分别固定：每代捕获与局部／远程执行身份、纯 helper 的确切依赖、单输出 owner、嵌套代码通道和失败封口、变量／容器／过程类型与符号表、原顺序和 coverage、UTF8 输出预算、未知块事务拒绝，以及完整文档语言页的保存重开。远程 SSH 不在现有 CPython3.8.5 本机宿主能力内；未实现的远程流程应明确保留未支持状态，不能静默跳过原页的远程依赖。

独立桌面模块源码候选为 `.runtime/mindplus-desktop-python-modules-candidate-20261207/`，64 类／340 槽，尚未提升；此前 64 类／506 槽来自 MicroPython。两套目录、collector、文件页和运行资源分别关联。本文件只记录下一步实现必须保留的原语义，不声称 GUI／Python 执行、网络服务或物理设备已经通过。
