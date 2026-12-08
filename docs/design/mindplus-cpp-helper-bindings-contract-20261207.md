# 局部 helper 闭包实施契约

2026-12-07，主控批准提案 `mindplus-cpp-helper-bindings-contract-proposal-20261207.md`（SHA256 `243050cee9d7bc8be056b580238efe74cd6dc6cd7240c49073471336a8ab2c13`）的隔离组件实施。来源表 `mindplus-cpp-helper-bindings-20261207.json` 的 SHA256 为 `7c208bdf49854b3d8ca93bbc8ec58ce12d22cc99a733d46e6ac45e0e537f9223`。

范围为 TEL0157 / BleKey / DFR0999 的三个局部 helper 和所属 15 个原方法，按提案四节实现于 `.runtime/mindplus-cpp-bindings-candidate-20261207/`。复制必要固定组件并记录基线；当前产品、sink 候选、前端待发布包的所有冻结源保持。不得执行原工厂、bootstrap 或第三方项目脚本。

保留原函数声明、函数表达式、名字、参数、descriptor、返回和所有调用顺序。helper 的 fallback 保持原实现，面向项目的参数入口则按真实封闭菜单拒绝非法值，不以 helper fallback 修复用户输入。每代 collector 独立，builtin code-ID、默认首写、函数数组及原 raw-string 通道不改变。不自动把 raw string 包成原子优先级 tuple，不修改当前 C3 typed ABI。

新 façade 只作为隔离闭包的受控调用入口，不自动进入当前 SourceContext.callModule 白名单。后续与现有模块目录合并时由主控选择单一可信调用入口，不能长期叠加两套会重复登记的模块目录或输出段。不得依赖私有表、空 context 方法或模块可变单例。

GNSS 的 S3 原 source 身份和 P0/P1 参数尚未与当前 SourceContext / IR / Host 闭合，因此 helper 与输出通道检查只能证明方法语义；不得把其完整文本套上 Uno 板型后作为有效程序或编译夹具。BLE、SCI 的源码库即便已找到，也只记录实际文件身份，未打入并验证相应 runtime 前不能宣称 ready。不要为完成本组件扩大 SOURCE_BOARDS 或下载 SDK。对原首写顺序可能产生的无参构造问题留证，不擅自重新排序或覆盖。

候选交付需要来源 `--check`、51 个范围摘要、15 方法原文与调用 ABI、helper 全分支、首写正反序、状态隔离、缺 context／非法参数检查及只读资源身份。原代码产生的空／未知结果与项目边界诊断分开记录。完成后提交冻结和最小提升清单，独立验收通过再讨论 typed raw-string 规则、源板关联、真实库准备与 GUI。其余 28 组闭包和四组自由引用继续保留清单，不以这三组完成冒称全量支持。
