# 原网页同名库版本与安装顺序（只读补证）

本轮仅解析原网页源码和已锁 raw catalog，未调用原工厂、CLI、网络或端口；调查当时的实现按初版合同拒绝同名异版。主控随后已在编排 v1 合同增补“原 libraryConfig 顺序安装语义”，当前实现依此保留有序声明、所有预热版本和明确最终生效版本；下文浏览器源码事实不因此改变。逐范围 SHA 与原目录行见 [evidence](mindplus-web-original-library-order-20261207.evidence.json)。

原 raw upload/ext.json SHA `56baf5c2882728d189d317dde026eea4f07ee0a2330b32618df8ad8ce4858434`（精确值以 evidence.rawCatalogSha256 为准）。DFR0027 存在0.0.1/0.0.2/0.0.3：0.0.1仅声明 `DFRobot_Mindplus_edgeTrigging@1.0.0`；0.0.2和0.0.3另声明 `DFRobot_Mindplus_Libraries@1.0.1`。Uno0.0.7原声明的同名库为1.0.0，冲突来自真实原记录。

原157模块 `A(config)` 不按标准 semver 解释 supportDevices：`^` 分支去掉当前版本末段再比较，因此 Uno0.0.7 对 `^0.0.1` 得允许。不能套标准 semver 的 `^0.0.1` 上界把新模块过滤掉。它还检查 meta.runtimeVersion、supportArch、stage等条件；FireE不在该DFR0027记录的supportDevices表中。

原1322模块 library card `ah` 收到按数值版本升序排列的 items，初始取最后一个。effect 的优先序为：正在下载的版本 → 已加载版本 → 测试版本 → 当前板支持的候选（如果有）→ 已下载的候选（如果有）→ 剩余最后一项。所以新环境、无本地已加载/已下载/测试状态时选DFR0027 0.0.3；若0.0.1已下载，可以优先该旧版本；已有加载版本会继续优先。原98 `getExtensionConfigDataById` 的无版本ID后备也会从已有版本键倒序取首；当前这三个补丁号下得到0.0.3，但该后备是字符串排序，不能推广为任意版本数值排序。

原98的设备下载函数W：download ZIP → unzip → config add/index update → exact core install → 按 `e.libraryConfig` 原数组顺序逐条 await `116.installLibrary(ref)` → 更新本地dev.json。模块下载V：download ZIP → unzip → 按模块libraryConfig顺序逐条await同一116 helper → 更新ext.json。K/Y两个锁只保护最后的本地JSON读改写，不是全局库版本锁；resourceOperationPromises也仅按单一资源ID去重。

因此，fresh顺序“先下载完成Uno0.0.7，再新下载DFR0027 0.0.3”会先请求Libraries1.0.0，再请求Libraries1.0.1。原网页没有从板/模块声明构造一个 effective-version plan，也没有冲突诊断、最高版本合并或所有模块统一重装步骤。反过来先装模块再装板、复用历史已下载资源、或并行下载不同资源，会有不同的全局安装请求历史。

原116 `p(ref,retry=true)` 只构造 `lib install <exact name@version>`；非零exit时可覆盖Mind+ library index再请求一次，第二次失败才拒绝。它没有在JS层给同名异版增加强制覆盖/卸载参数。原98的每条 `.catch(reject)` 也没有throw，异步executor可能在外层已经reject后继续后续循环；新编排不复制这种继续执行行为。

这里能证明的是最后一次**请求**的精确版本，不能仅凭调用顺序证明CLI必定替换已安装同名库、最终编译使用哪个版本或ABI兼容。原1322编译只写platform版本与资源libraries_folders，未把所有global library name/version写进profile；安装结果受CLI内部解析和历史全局目录影响。需另核固定71ae CLI的实际同名安装/版本选择语义，或由主控明确冻结一个可审的兼容策略，保留declared refs、顺序、effective winner及理由。当前独占SHA库快照的实现可以消费将来冻结的唯一winner，不能由本子任务静默把1.0.0改成1.0.1。

主控后续裁定：已由 Native 对固定71ae默认 no-overwrite=false、同版本跳过、异版本 Replacing→卸旧→装新静态闭合，正式合同允许原板后模块顺序。全局更换失败前旧库可能已卸，不能承诺失败保旧全局库；新编排保留源工程和独占工作区。本报告原“最终替换未由网页单独证明”边界仍成立，新增结论归属 Native/主控合同，不冒称本子任务运行CLI。
