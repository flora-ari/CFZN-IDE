# 三个传感器模块的页面接入契约

2026-12-07，主控批准 `mindplus-cpp-sink-frontend-20261207.md`（SHA256 `a28a26cce0a48de04c2e55cd13a86ac285c7ddcc1658a40825ba6b53083ea498`）的前三模块页面实施。当前已发布包为 073659；新改动另建冻结，不覆盖旧快照、定义集或测试证据。

第一批页面使用完整 C1 文档的 Uno C++ 上传页。模块为 dfr0022、sen0114、dfr0076，分别只开放提案中已核的一条 reporter 和 A0–A5 字段菜单。保留三个原 namespace、三个精确旧 dotted alias、原名称／图标来源和 UINT32_T 来源元数据。只沿既有库卡片、静态 loader、toolbox、保存流程实现；不新造 VM／GUI 引擎，不执行 MP/MPEXT 的脚本，不把 sourceOnly 当作 SDK 下载成功。

Worker 只在实际声明了这些源模块时选入已提升的 `sourceContextSinkFactoryV1` 和已审 emitter；同一生成只由一个 SourceContext 持有输出段。没有三模块的既有 C3 路径保持缺省行为。graph/import/Worker 使用同一小型固定绑定；缺 PIN、活动输入冒充字段、错 board/mode、A6/A7、未声明模块或其它未知块均明确失败，失败保留当前项目。多处使用 reporter 按输入边求值，不能缓存 ADC 值。

后端须先交产品提升后的 program/context verification；前端只消费产品，不导入 `.runtime` 候选。core、现有 modules 和原 38 个 collector 源方法保持原文。已完成的原 Uno 工具链三个 275 B 受控生成物编译只是组件证据；新最终 GUI 的实际程序仍须经正式 .16 Uno 完整 Work 编译，不互相替代。

新增导入版本 1.2.0，按真实新文件与映射计算新定义摘要。1.0.0 和已发布 1.1.0 的历史 manifest 原字节及摘要保留，不能拿当前文件重写历史配方。旧 canonical 可读，只有实际 raw→canonical 新迁移才记新身份；不伪造原源版本，也不把静态资源的本站版本填成上游版本。SnapshotParts / HTTP 不新增字段。

沿提案做真实 App 卡片加载、拖入、字段修改、连接／复制／移动／撤销、完整 OB 重开、raw／媒体／变量／过程保持，以及生产 Worker 输出验证。普通 OB／手稿继续原入口；这仅是首批 C1 兼容范围，普通新建项目的通用 typed 持久格式需要后续独立契约，不能以伪造 Mind+ raw source 绕过，也不能把本批说成所有项目已可用。

B2 v2 部分暂作设计资料；本批仍用 .16 v1 精确 Uno 目标和真实 legacy buildId 复用既有上传流程。原 B2 target、依赖精确供应映射和部署另审，不把 mp1 profile 填回闭合 IR 或 v1 DTO，不按 include／名称猜安装项，不把 legacyBuildId:null 交旧上传接口。

前端可更新自己负责的实现和新定义元数据，主控负责 prepare／构建／部署。完成源码、定向检查和新 SHA 后交主控最终构建；禁止修改原 VM 和 Blockly 工厂。工作持续到真实页面和编译交叉通过，不止于展示卡片或生成固定 driver。
