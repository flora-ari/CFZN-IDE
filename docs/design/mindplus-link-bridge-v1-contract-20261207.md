# 原版轻量 Link 桥接 v1（主控批准实施）

用户已明确允许补齐原版轻量桥接。正式 wire、方法/参数/事件/预算/时序以同目录 `mindplus-link-bridge-v1-spec-20261207.md` 原字节为规范，SHA256 `0e3a061cf62190e4fe7744da4ab145766b447fc49db2fab7b6481bf42ebcf57c`，来源为 Native 已审最终 architecture（明确 work 根含 clientId、淘汰 compile 记录同步失效成果）。该文件的“提案/待冻结”文字自本批准起仅为来源标题，全部明确决定按本文件与该固定副本实施，变更先报主控。

## 最终决定

- 3002 原服务内独立 `/api/v1/hardware/link/bridge`，HTTP capabilities/clients，**仅两个 WS：command、child-process**。真实 CCraft version/instance/bridgeProtocolVersion，首帧认证，不伪报 Mind+2.0.7。Command 的17方法与 process spawn/kill 原形状明确保留；不开放任意 shell/exec 或其它原导出通道。
- SDK/core/library/板型/FQBN/menu/草图与工作目录编排均由 IDE，Link 仅固定根文件读写、下载解压、随包唯一原 CLI 进程和现有串口所有权。无 EngineHost/B2/Python 宿主、无 SDK 入安装包、无新 Python 编辑器。用户当前 .15 安装/服务不自动启停或替换。
- 4 MiB 帧，普通文件16 MiB，write字节块最多512000；文本先完整UTF8编码再分块。readFile仅无encoding时可成对offset/length，length≤512000；fullread大于512000 B明确REQUIRES_CHUNKS。客户端stat/读取/再核输入变化，不能截断文件或切坏代理对。
- 请求客户端id为服务UUID；副作用身份为当前instance/client的正safe-integer ordinal及规范 `clientId:ordinal` key，跨两WS同一高水位。首次受理同步预留/推进，高水位不回退；已淘汰旧序号只unknown不重放。只读、对账、取消不占128/512副作用槽。可逐出已确认终态，不能逐出活动/未确认任务；精确时序与字段沿规范，不能加无界墓碑或持久任务引擎。
- 所有旧API、准备、串口与桥接共用同一 .15 HardwareOwnership。上传消费本实例/client成功compile的内存登记与真实输出size/SHA，最后校验至spawn/退出持续租约并阻止FS改写。无持久BuildRecord、不伪造旧buildId、不因路径属于自己即允许上传任意固件。
- 下载和解包等待流/写入/校验/发布真正结束；只固定来源，变更先报。CLI grammar与config路径按规范，不映射为五Profile或内置所有板型catalog。来源policy留本站固定镜像接缝，具体本站路径另冻，当前不泛开放本站或任意URL。CLI内置默认官方索引URL的静态存在不算实际网络闭包通过；真实准备时据实记录。
- 断线未知不合成exit0，取消不凭taskkill回调或父PID消失冒整树已停。正常收尾采用3秒grace+最多10秒强停确认+2秒回调预算；Node正常关机预算15秒，native等待18秒。未确认明确unknown并保留当前实例占用；不恢复 .18 guardian/RecoveryCoordinator 或跨重启任务状态。重启后旧句柄/成果不再授权，IDE不得自动重放。

## 构建来源与实施落点

### IDE 固定镜像来源补充

按已预留 policy 扩展接缝，批准本站固定 SDK 镜像来源。唯一数据源为 `D:/CFZN/CFZN-IDE/docs/evidence/mindplus-web-mirror-policy-20261207.json` 的 `allowed` 精确 URL/size/SHA 表；原 supply-map SHA 为 `d33424ba86dacc9d04a70c91e371304d662f274579515d9bacdfcfbd4ee7e5a9`。根已独立递归比较原／派生两个 index：仅 677 下载记录 URL 变化，其它字段、类型、checksum、版本和依赖深等；534 唯一归档含 aliases 加 2 index 共 539 精确 URL。数据仅为固定来源约束，不增加板型选择、catalog 服务或 SDK 入包。

derived core index 为 230595 B/SHA `93d6fdd2e03565f362b16f8a0fa258ba5b63a41127fbb181e45fed6ae8fe1236`、library 为 196202 B/SHA `5629ccded4fd82bda7938b0c7e2ce6fc9a47a9d0af7b35608904263531181e36`；各 URL 以表内实际值为准。Native 可在当前隔离候选复制该精确策略数据，既有 download/config/index validator 接纳这些表内来源、校 size/SHA，core additional_urls 可选择该固定 derived core index；库 fallback 同理。原源仍可按原冻结规则访问，但同一次计划不得混淆 raw／derived index 摘要或把旧 manager 目录当已同步。

拒绝整个本站前缀的泛授权；未知 hash/filename、query、fragment、userinfo、大小/摘要不符仍拒绝，跨来源 redirect 不自动放开。策略不能从网页请求下载新规则或动态新增 URL。镜像 HTTP 尚待 IDE API 部署和真实冷／热校验，此静态策略批准不等于资源已上线或 CLI 安装通过；无需等待上线才完成本地纯校验门槛。源 policy 增量须单独冻结与必要 tests，不重复其它已过软件套件。

批准依据 Native `docs/mind-link-light-bridge-baseline-20261207.md`（SHA `e61c4f69f64e88cbc632de0a0c55af8c0189c575ce650484fc480bdaf2790cc9`）及逐文件名单 `docs/evidence/mind-link-light-bridge-baseline-20261207.json`（SHA `7e8efc682b5953c06860fcc0847b7610cacf480a4644ac89daed2bf799259227`）在 **Link仓库独立 `.runtime/qa/light-bridge-baseline-<id>/`** 建候选：4465原payload文件/134运行依赖、原CLI/Node先逐SHA复制到空根；桥/入口/app/ownership必要差异逐文件列增量。不得从当前 .18 整树或当前vendor全量tsc覆盖 .15 dist。

main.rs、desktop UI、准备/构建脚本及未证实旧原件允许使用已保全材料作**新的最小重建**，不是 .15 精确源恢复。main起稿为已审候选 SHA `989577a6acd763dcec345d9306e76ee91b416dd7ac680d211460aaf6192142b5`，去除 engine_operator/guardian/两IPC，并按上述新正常关闭预算调整。UI保留原串口/规则/服务控制，删除新重引擎卡；构建脚本只带白名单与薄桥增量。所有新文件需明确SHA/差分，不再追凑旧main SHA。五项元数据变换已精确命中旧冻结，可用于基线后统一新版本。版本号由主控最终决定，本阶段不改用户安装、不提前打包/发布。

## 验收与接续

### 固定 CLI 的最小进程确认（内部实现补充）

Native实际接线已证实旧 taskkill/child.close 无法证明子树退出，不能据此一直将正常编译冒成功，也不能让全部真实CLI永远unknown。批准在**同一现有 Tauri EXE** 增加私有固定CLI执行模式，仅做Windows JobObject进程边界、流与取消确认；不是新增HTTP方法、独立exe、引擎、SDK、Python或持久任务服务。Node保留原共享ownership和wire，内部只把固定CLI启动/退出确认交该子模式。

生产只能启动同安装内已锁CLI，参数与路径继续已冻grammar；私有模式须在Tauri UI/单实例初始化之前分派，不弹窗口。允许标准Win32 JobObject封装，不复制旧.18整套guardian/Host。使用 `PROC_THREAD_ATTRIBUTE_JOB_LIST` 或同等**原子加入Job**机制，避免CreateProcess→Assign间遗留未受管进程；KILL_ON_JOB_CLOSE、实际退出码、activeProcesses=0及相关流收口后才确认。Node父进程退出、worker被终止、取消与正常结束分别处理；确认不足仍unknown保留占用。native监督Node正常收尾预算沿15/18秒。

先用自有假CLI/后代进程检验正常输出退出、root先退子进程仍存活、取消、worker被终止、Node父退出、创建屏障竞态和多字节输出；不实体串口/真实uploader/SDK下载。此为既定轻量桥的必要进程实现，源码SHA/增量与同一候选一并冻结，不另发版本。

Native原架构/开发/测试聊天立即按该契约并行实施：内部方法/来源/argv/结果存储和外部WS/共享所有权接线、来源白名单准备、独立自有假工具/网络/时钟/端口软件检查。覆盖字节分块/中文emoji、false/0/null保真、反复操作不锁死、双WS序号并发/淘汰旧key/冲突、原进程事件与异常断线、取消不确定不放锁、路径/ZIP/半写失败及与旧API互斥、上传成果改写拒绝。允许测试自己构造的受控进程/文件，禁止实体串口/固件/用户服务操作和SDK冷下载。

软件source-ready先交schema/源码及fixture冻结，IDE前端以同一wire做transport与原CLI编排联调。真实工具链准备与小样本实际编译待主控按同源生成字节另行安排，不将软件gate冒充实体烧录。统一一次整合候选；全网页控制器/模块的ABI、目录、生成与实时任务继续，不以桥接完成代替全部功能。
