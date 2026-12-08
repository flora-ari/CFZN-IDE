# 原网页 CLI 编排 v1（主控冻结）

批准 `mindplus-web-cli-orchestration-proposal-20261207.md` 的纯浏览器 `packages/mindplus-web-toolchain` 实施，遵守以下裁定。只消费正式 `mindplus-link-client`、已锁原网页 metadata／派生索引／资源身份；无 Node、编译服务、持久 Job、B2、EngineHost 或 Python 编辑功能。现 UI、HardwareSession、VM 仍由前端接线；本包不单独枚举／打开串口，也不改 Native wire。

## 计划与明确准备

resolve 为纯数据构造，允许异步 SHA 计算，捕获 bytes／对象后立即独立复制，不在等待之后再读 caller 的可变输入。逐文件实际校 SHA／大小，路径原样保存，单个普通文件 <=16MiB／工程 <=128MiB；大小写／NFC 冲突只用于拒绝歧义，不自动改名。plan 不含自身 SHA，完整来源／文档／页／editVersion／模式／精确板模块与菜单／文件与资产／原配置／资源树／库闭包／CLI 身份纳入票据。每个 await 后复核当前源和实例，结果 unknown 不重放。

Uno 的原 `fqbn:''` 保留在 provenance；单独派生 effectiveFqbn 为其原完整 board `mindplus:avr:uno`，属于同板规范化。其它菜单按原确切选项构造，不能换成近似官方五 Profile。固定 CLI 71ae...e425 的 windows/amd64 评分与精确证据已核：64位／all 1000，兼容32位10，严格高分替换；只绑定这一实现，不从浏览器 UA 猜，不添 host RPC。

采用固定 config、两个派生 index 直接 download／读回 SHA 复核，不主动 update-index 或重复 config-add。core install、lib install 保留固定 grammar 和精确 refs。隐式默认 index／签名／其它网络仍须实际 CLI gate，不伪造空签名或跳过原校验。服务器显式 prepare 所选 core/tool/library 的完整传递闭包并轮询 ready，再让 CLI 读取热对象；不预热所有 OS／534 对象。

## 编译所用库与工程文件

### 原 libraryConfig 的顺序安装语义（覆盖提案的同名异版一律拒绝）

原 98/116 已核为设备 libraryConfig 顺序 await 安装、随后模块配置同样安装；没有把这些字符串当同时成立的版本约束。Native 对固定 71ae CLI 的只读控制流进一步核实：默认 no-overwrite=false，相同版本才跳过，不同版本经过 Replacing／卸载旧库／安装新库。因此 Uno@0.0.7 的 Libraries@1.0.0 与 fresh DFR0027@0.0.3 的 Libraries@1.0.1 是原流程可产生的正常有序请求，不能永久以冲突拒绝该组合。

计划保留全部原声明、精确资源顺序和安装事件，按原主板后模块、各配置原数组顺序组织请求；同名异版本选择不能静默发生，应在 provenance 记录 previous/requested/effective 与源资源/序号。完整归档预热集合覆盖实际需安装的每个请求版本及精确依赖，而不是只预热最终版。编译私有库按这个确定顺序的最终有效版本取原归档；每个 name 只有一个最终生效目录，不让目录枚举碰巧决定。只有精确依赖语义／循环或来源顺序无法确定时才明确阻断该具体情况并继续补核；不得使用 npm latest/范围宽配或按名称取最大版本替代。

原 CLI 实际安装／profile 行为的最终静态报告和后续真实 gate 继续留证；不能由“最后请求了”单独冒称安装实际成功。首个新版本测试应包含真实 Uno+DFR0027 metadata →明确 Libraries@1.0.0→1.0.1 顺序、预热两版本、私有有效1.0.1，而原 config 字节不变。其它原无冲突测试结果继续保留原冻结归属。

不能只凭全局 Arduino/user/libraries 上次已安装就保证本次精确库版本：其它客户端可在两次操作间安装不同版本。保留原 CLI 安装步骤用于缓存／原流程兼容，同时将本次选中的**固定库归档**从精确镜像下载到本 client 新 workspace，以原 Command.unzip 解到独占的、按归档 SHA 区分的 libraries 子目录；完整成功后将这些实际库父目录与原包附带库／TEMP_ASSETS 加入 `libraries_folders`。同名版本按上节保留原有序请求和明确最终选择；未能证明的依赖冲突给出具体诊断。编译后续只使用该次独占输入与已锁 SDK，不能依赖可变全局库碰巧选中。此处全部沿现 FS／download／unzip／CLI 接口，Native 不新增库引擎或目录服务。

root 已实际取得四个原小 ZIP，证据 `.runtime/mindplus-web-20261207/package-archives/INVENTORY.json`：四包 config/main 与原已锁源码逐 SHA 相同、完整树中无 libraries。准入以这四份完整 member path/size/SHA 的规范树作为首批 ResourceTreeDecision，输入自包含落入新包，保存 ZIP SHA／来源与 tree recipe，不能从 .runtime 取生产输入。realtime Uno 另有 firmata.hex，只保全，不能自动烧录。其它包 tree:null 为未知，不伪造成空目录；明确缺少树并继续补齐，未审 tree 不产生可编译票据。

工程源码及其它正常文件按 snapshot 原逻辑路径和原字节写入新 UUID workspace。生成的 entry 可用原 tmp_upload.ino；用户已有文件不自动改名或截取。原顶层 ZIP 资产 .cpp/.h/.c→TEMP_ASSETS 的命名规则保持并记录来源；需要的规则外内容明确诊断，不能丢弃。默认关闭 fast-compile，保留原值／理由，不凭旧 MD5 缓存判本次成功。sketch.yaml／argv 按原 116/1322 及已冻 Native grammar，两侧实际软件门槛核相同字符串／路径。

## 生命周期与范围

prepare／compile／upload 只接受当前完整 plan／输入、同 client／instance、真实 confirmed 结果。处理取消与丢响应使用原句柄 status/cancel/reconcile，禁止新 key 自动重发；有 unknown 就停止依赖步骤。取消 browser 对 server cache 的等待不销毁共享 cache 任务。上传必须消费本次成功 OUT 的原 Native 授权，不能伪 legacyBuildId；SelectedPortSnapshot 与本人串口释放／恢复由外部适配器提供且每 await 核当前选择，未知不重开。

7种有 hook 主控逐函数精确 ledger 保留：超固定 CLI 的 esptool／模型／盘符不能跳过，也不能标成全部已支持。先使无 hook 的原 Uno／FireE 完整软件路径实际工作，再逐项闭合其它板 hook；新工具／盘符权限另审原流程，不在本包开放任意 spawn/文件路径。`willCompile/didCompile` 等只接受已审 trusted factory 函数，不执行归档 JS 或用户回调。

先交可执行 resolve／准备／编译／上传编排和必要 fake CLI/资源、实际轻量 server+client 软件检查，根再安排真实小 core／库安装及同源生成字节编译。原源、config、库、资源 tree 或当前快照若缺失，报告具体身份；不能把阻断当最终全量完成。版本/打包/公开部署由 root 统一，不实体上传或覆盖用户服务。
