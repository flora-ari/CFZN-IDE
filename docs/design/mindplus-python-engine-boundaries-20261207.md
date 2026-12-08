# Python 引擎范围更正与补齐

2026-12-07。继续核对实际 GUI 的构造器调用后，确认桌面 Python 与主板 MicroPython 使用不同生成器。此前 v2 的两个 registry 盘点只覆盖 C++ 与 module1120；其中 `python-or-micropython` 是未完成语言归属的临时名称，不能据其 75 条推定桌面 Python 覆盖。旧证据原字节保留，不改写已冻结的源码组件。

锁定 renderer 的 SHA256 为 `8474711b476369ea3b3ceec5e51df9f40930b88b40704f48632a22d50c2cb213`。实际调用链：

- 应用层 module3029 的 arduinoBlocks：`_index` 导入1120，`_index2` 导入586；`updateGenerator` 按 `LanguageMicropython` 选择 `new _index.default('Micropython')`，C++ 则选择586。
- 应用层 module3397 的 PythonBlocks：`_index2` 导入3415，`updateGenerator` 使用 `new _index2.default('python', true, this.operatePy)`。3415 的独立 `detailGenerator` 含89项，而非1120的75项。

新补充注册图为 `.runtime/mindplus-full-20261207/v2/generator-registrations-expanded.json`，SHA256 `30790af36be8e7a5b39278cac58b57f3363b7326204661b08079c563ef5ff6d2`。来源脚本为相邻上级的 `generator-registrations-expanded.mjs`。三表实际记录分别为 C++167、MicroPython75、桌面Python89，全部构造器 delivery 已静态关联。它们跨语言可能共享名字，331条不能当作331种可用功能或唯一 namespace 数。

桌面 Python 的完整类盘点在 `mindplus-desktop-python-generator-closure-20261207.json`，SHA256 `14d5a2f3cf2b0b45c1e3cc4d708066e5a25ab684a66b14cea63f6c73556e0ae6`：89类、799方法槽（795实例／4静态），64纯提取候选、23模块依赖组、1无方法类、1自由引用组。四个百度／讯飞模块采用 `module.exports = Class`；首轮只识别 default export 的结果保存在 `.runtime/mindplus-desktop-python-audit-20261207/first-pass-default-only.json`，已修正静态解析，不把解析遗漏说成原模块无功能。尚未执行原工厂或这些生成函数，也未执行 Python 或联网服务。

已独立核验的 `.runtime/mindplus-python-modules-candidate-20261207/` 的64类506槽，来源确实是1120表。因此它仍是有效的**MicroPython 原 JS 方法提取证据**，其77文件冻结不变；但不能作为桌面 Python 模块、完整生成器或运行能力。此前文档泛称 Python／MicroPython 时应连同本更正阅读。桌面原型需根据3415另行提取，不能复用1120的collector拼接规则冒充同源。

后续分别核初始化、声明、函数／事件、参数、import与收尾；桌面运行器才对应已发布的 CPython3.8.5 宿主。MicroPython 需要逐板固件、传输和库绑定。两者的文件页、变量／容器类型和保存格式也分别关联。生成器／方法数量、代码提取、GUI、解释器运行、联网服务与实体板验证继续分层记录。
