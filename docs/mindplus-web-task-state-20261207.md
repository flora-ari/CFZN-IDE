# Mind+ 网页兼容任务记录

## 2026-12-08 10:32：备份后部署已完成（最新状态）

两个 GitHub `v0.1.5` 分支已备份并核远端全部 blobs。IDE 已部署 `20261208T022549Z-653a6b31`，安装 exit0/API9113；29 项公网逐字节 SHA/鉴权检查通过，health 为 maker/minio。发布包 SHA `bbc764c004c0836c0d5bb368d81e4eed165b34a1adcb4813fc951f0f71df2f1f`。证据 `docs/evidence/mindplus-web-release-20261208.json`，GitHub 证据 `docs/evidence/github-v015-backups-20261208.json`。

最终真实 GUI 已核 editor-2jm6Tt1-：原 chooser 导入、200/131 参数显示、真实滑块改201、自动代码同步、导出重开保持；用户气体原件 .mp 导入并生成 Serial9600/analogRead36>=0。实际两份 GUI 导出经 API 与两 store 精确保存/防降级通过。新目录及封面/固定代码资源已发布；四个受审 factory 已接入不等于全部523模块运行兼容，实时 SerialFacade 尚未接线，未新增 Python 编辑器。原 VM/Blockly 全 GUI 字节保持，未执行真实 SDK/CLI/串口/烧录。Link 官网下载已为轻量0.1.9，用户本机0.1.5安装未替换。所有本轮自建页面/QA监听已关闭，原分支 idle；以下未上线、待 R3、暂停或旧重宿主记录均为历史，不构成新派工。

## 2026-12-08：先备份再部署（当前）

用户要求先备份最后线上 IDE 和正式 Link 0.1.5 到 GitHub，再部署本轮。两仓库均已建立并推送 `v0.1.5` 分支，原主分支未改；IDE `fbbf061edb6937f4d068a36d4186a5d2092d4f0e`，Link `ebc975c6b1fe18f72ccd4a07de81a4d258ed6f74`（私有新仓库 flora-ari/CCraft-Link）。远端全部 1082/4485 blobs 与本地一致，独立核 837 线上文件、234 认证源、4465 原 Link payload 和正式安装包全部通过。完整证据 `docs/evidence/github-v015-backups-20261208.json`，两分支 README 明确源文件集合/原 main.rs 缺口，不冒完整可重建旧源码。

备份阶段完成，服务器仍为 `20261207T081610Z-653a6b31`。前端按 `docs/design/mindplus-web-c1-hardware-integration-contract-20261208.md` 收口实际 @版本 包成员保存与内部 webProgram 票据/原 UI 硬件接线；正式纯工具链 44948... 已独立 21 测试及 strict/freeze 通过，真实 SDK/CLI/硬件未测不能冒通过。资源 R2 与 ABI R2 已有固定源；R3 原始封面候选待独立增量与 root 提升。API 供应已源层独立通过，root 真实小 DFString 冷/热缓存通过（非 SDK 全量）。

Native 原主控仅基于 .15 精确来源加已批准薄桥的隔离源码，统一准备一个 0.1.9 交付包（避免覆盖历史重方案 .16/.17/.18）。不恢复重宿主/SDK/Python、不操作用户 .15 安装或实体串口。主控在必要源检查、最终构建/原 GUI 验证和备份完成后发布；当前没有声称新候选已经上线。旧暂停及下方早期数字均为历史，不能覆盖本节。

状态：**用户已再次明确“继续任务”，恢复本轮网页兼容范围。** 日期：2026-12-07（Asia/Shanghai）。下方保留暂停时的准确快照；按 api-contract.md 与 collaboration.md 顶部恢复派工，保留现有代码、候选和证据，不回退删除。

## 恢复后的当前进度（覆盖下方暂停快照）

- .15 单 INO 两源修复独立通过（8 既有＋5 增量），无 engine 请求，报告 `tests/LINK015-COMPILE-20261207-REPORT.md`；尚未把新候选称为真实硬件编译通过。
- 导入 revision2 的最后 await 期间编辑竞争已复现并修复。真实原网页导出的 realtime/upload 两空 .mpcode 已保全，空上传无板缺口以 import1.2 收口；独立 21 项及 noEmit／历史定义 guard 通过。报告 `tests/MINDPLUS-WEB-IMPORT-20261207-REPORT.md` 与 `MINDPLUS-WEB-SELECTOR-20261207-REPORT.md`。这些是源函数／真实归档证据，最终同包 GUI 待后续认证。
- `packages/mindplus-web-resources` 962 冻结文件独立通过，1059 版本／464 有 config-main、595 descriptor-only；现 root 准备 952 静态公开文件到 `apps/web/public/mindplus-web`，catalog `4d6f8c0fb6243081eb77369334b2e80a0a13e0fcb8c68b387f83f4f736e00b52`。这不是 SDK 已安装或全部模块已执行。新增 prepare 脚本已接 prebuild/predev，尚未执行本轮最终 dist/build／部署。
- 后端实施正式 `packages/mindplus-web-abi`：固定原包闭包、受审 factory/provider、当前网页 collector/core/shadow。前端按 `mindplus-web-projection-v1-contract-20261207.md` 实施外部 proxy／原生注册／原ID精确保存与现 Library 接入，原 VM／Blockly／UI 不改；四样本是完整框架门槛，继续全部 464 ledger。
- IDE 持久 SDK／库按需供应已按 `mindplus-web-runtime-supply-v1-contract-20261207.md` 批准实施，落点 `packages/mindplus-web-supply`／API 窄缓存；677 引用／534 SHA 归档，仅按用户当前闭包下载，不预取全量。root 已准备部署包复制、持久 cache 根／环境和窄 Nginx 子路由；还未部署或真实下载 SDK。
- 轻量 Link 已按固定 spec `0e3a...cf57c` 在 Native repo 隔离候选实施；FS 12、server 5、CLI 7 独立软件门槛通过。为真实确认退出／取消，仅在现同一 EXE 加私有固定 CLI Windows JobObject 模式，未恢复重引擎、独立 guardian、SDK 或 Python。Native 最后独立树门槛进行中；本机 .15 安装与服务保持。IDE 纯浏览器 transport 新包 `packages/mindplus-link-client` 并行实施，未知结果不得重放或冒 exit0。
- root 当前另有两个实施子智能体 `/root/web_resource_supply`、`/root/light_bridge_client`，只持有各自新供应／client 包和已定 API 接缝，不递归委派；原前端、后端、测试和 Native 聊天继续原模型档位。

本轮尚未构建最终网页／Native 安装包、发布／安装或操作实体串口。旧服务器／官网下载状态见下方历史值；不要将其当本轮重新核验。最终认证仍需原 GUI 同包操作、精确来源保存重开、轻量桥接真实受控 CLI 与必要镜像冷／热缓存，完成后统一交付。

## 本轮实际目标

参考原 Mind+ 网页上传／实时两个编辑器，完善本站项目导入、主控与模块，保留现有 UI 和原 VM/Blockly；不新增 Python 编辑器。SDK、模块资源和编译参数由 IDE 组织。用户已允许仅补原版 Link 的轻量文件／下载解压／固定 CLI 进程桥接；不恢复历史 EngineHost/B2/deploy/Python 宿主，不嵌入 SDK。保留用户当前聊天模型和推理档位，不自动调回 Ultra。

参考地址：`https://ide.mindplus.top/upload/projects/editor`、`https://ide.mindplus.top/realtime/projects/editor`。原 Link 当前路径 `D:/Mind+ Link`；已安装 CCraft Link 是 0.1.5，本轮没有安装、启动或替换它。

## 已完成的调查与数据

- REA 真实网页观察：上传主控 23、模块 376；实时主控 15、模块 32；舞台 25。目录含多个版本，原 realtime ext 原始 50 个身份不等于 32 个硬件模块。证据位于 `.runtime/mindplus-web-20261207/`，完整导出 `project-menu-evidence.json`（包含前序场景），独立 stage-observed.json 保留舞台观察。所有 REA 自有浏览器均已退出。
- 四份原目录及 filters/tags 已保存于 `captured-json/`，索引 `captured-json.json`；全部历史版本原记录继续保留。
- 根已完成 464 包的研究版本采集：23+376+15+50，每包 config/main 各一份，共 928 文件、34,721,390 B。HTTP 全 200，config 的 id/author/version 与选中原记录全部一致。路径 `.runtime/mindplus-web-20261207/package-sources/{PLAN,RESULT,identity-review}.json`。这只是按数值最新版本取得的研究源码，不代表实际网页 selector、所有版本均已供应或功能可用。未执行包 factory，也未下载 SDK/固件。
- 原网页导入无需模式选择框，也不自动切换 URL 模式：先按 appInfo/pageIndex/pageInfo 等识别文件模式，再校验当前模式，通过才载入对应页。精确证据 `.runtime/mindplus-web-backend-20261207/import-mode-evidence.json`；设计 `docs/design/mindplus-web-import-and-resource-contract-20261207.md`。原网页深失败可能清旧项目，本站继续保留完整文档事务和原稿。
- 原网页组织资源、CLI 参数和草图，原 Link 执行本机 CLI；不能称浏览器／云编译。.15 现 build 只接受单 INO 与固定五 Profile，其官方 Arduino 索引不能解析 Mind+ 自有 DFString/SimpleList 名称。对应真实边界报告与自有库索引 join 均保留。

## 当前代码与验证

**单 INO 编译修复已完成源码冻结，未构建、未发布、待独立验收。**

- `apps/web/src/hardware-controller.ts` SHA256 `0f10d35e487a25738445b5b0182d6c1fccd3fd1db27b5870c50655064671c9bc`。
- `apps/web/src/legacy-cpp-submission.ts` SHA256 `bcd02d18e087d2037886163a4ac43f440175e0856bc8b9e7e1717d99a58723aa`。
- 冻结 `.runtime/link015-frontend-20261207/source-freeze.json`；前端开发执行 43 项定向（无失败/skip）和 web typecheck 通过，包含真实 Uno/气体图生成输入、假 .15 HTTP 与假自有串口。没有真实本机编译或实体上传。修复将兼容的单 sketch/core-only 生成结果交现 `/builds → /jobs → /uploads`，保留完整输入票据与真实 buildId，不请求 `/engine/*`。额外文件、未映射依赖仍明确拒绝，不能丢掉后提交。

**无模式弹窗导入：已冻结契约，前端开始修改，尚未验收。**

- 契约 `docs/design/mindplus-web-import-v1-contract-20261207.md`。新 Mind+ 原件直接导入、按真实当前 programMode 校验并选对应页；相反模式给明确提示，无编号 prompt、无自动硬件动作。普通 OB/标准 SB3/完整 C1 路径及全部 raw 页／素材保全。
- 暂停时前端已局部修改 App.tsx 与 project-import.ts；session.ts 本次未改。导入测试仍使用旧 prompt 函数签名，尚未适配，**前述 typecheck PASS 只属于两文件编译冻结，不能当作当前整个工作区通过**。改前副本在 `.runtime/mindplus-web-import-frontend-20261207/before/`，仅保留不自动回退。详见 `docs/design/mindplus-web-frontend-paused-20261207.md`。

**全量资源供应：契约已冻结，后端实施中，尚无产品验收。**

- 契约 `docs/design/mindplus-web-resources-v1-contract-20261207.md`；计划落点 `packages/mindplus-web-resources/`，主控唯一生成 public/dist。595 个未取独立 config 的旧版本允许 config/main=null、descriptor-only；不能把重编码目录行冒充原 config。
- 原包通用 ABI 调查尚未闭合；部分静态结果在 `.runtime/mindplus-web-backend-20261207/package-abi-inventory.json`、`abi-decoded/`。暂停前已完成 450 数组表及 14 对象表／字面量 eval 源的解码与 AST 解析，全部 464 可解析（未执行 eval/factory）；399 getCodePrimitives、65 getPrimitives 的静态槽位不等于运行能力。尚未接入全部定义、运行时和生成器，不能以 928 资源采集称全量功能完成。
- 后端暂停时仅新增 3 个未验证草稿文件，未生成对象／目录或运行测试；详见 `.runtime/mindplus-web-backend-20261207/PAUSED-20261207.md`。

**轻量 Link 桥接：仅设计，尚未批准最终 wire 实施。**

- Native 报告在 `D:/CFZN/CCraft Link/docs/mind-link-light-bridge-{architecture,root-review,integration,qa}-20261207.md`。
- 建议仅 Command、child-process 两 WS，真实产品版本／路径、固定 CLI、共享 .15 所有权，当前实例内请求和输出对账；不伪报 Mind+2.0.7，不把断线当 exit0，不新增持久引擎。
- 根最后待其补 4 点：统一最终方法/数值/两 WS；上传前校同实例成功编译输出 size/SHA；明确来源及 CLI 语法而不建立板型 catalog；真正 .15 构建源组成隔离旧 .18。**暂停覆盖这些待办，不能继续补设计或实现。**设计 SHA 可能在暂停前补正，以 Native 暂停记录为准。

## 发布与运行状态

本轮没有执行 prepare/build/dist/public 生成或服务器部署。服务器最后已知版本仍 `20261207T081610Z-653a6b31`，官网下载最后已知仍 .17，本机 .15 保持；这是历史最后核实值，暂停时未再请求公网。旧未发布三 sensor/sink 候选仍隔离，不恢复。没有实体串口、复位、烧录、自动安装或用户服务启停。根资源采集进程已正常退出，无根自有活跃编译／下载任务。

## 恢复顺序（仅用户明确叫开始后）

1. 先读本记录与各聊天暂停文件，核有无半成品与冻结 SHA 漂移；不重置模型、不自动恢复旧重引擎。
2. 独立验收单 INO 两文件冻结，收口无 prompt 导入及真实最终包 GUI；不在暂停期间开测。
3. 收口静态资源供应和通用 ABI／selector，按实际源版本接入现有扩展库，验证定义、菜单、生成／实时与保存重开。全量目标保留，不能只加卡片。
4. 审完轻量桥接最终精确契约后再实施、联调；统一一次整合交付。主控最后认证构建与部署，不安装或烧录用户设备。

原聊天：前端 `01a1ec6b-55d1-7f40-be16-141be91bebf6`，后端 `01a1ec74-ea0b-7ec1-bfe6-a6522f7154c1`，独立测试 `01a1ec83-9742-7903-ad99-8be8fbbc33eb`，Native 主控 `01a20c71-f43d-7033-8286-beaf0b1eb13f`。已全部发暂停通知，迟到报告不触发自动执行。

暂停确认已收齐：前端、后端、独立测试均 idle，无自有活跃任务；Native 主控确认其原架构／开发／测试三聊天均 idle，根也无活跃任务。Native 暂停文件 `D:/CFZN/CCraft Link/docs/mind-link-light-bridge-paused-20261207.md`，SHA `1f02acafdcfd5dbdf335a8fbab92fec4cc7aad5087458d6c38739528d9357c74`。其暂停前设计增量未复审，不视为最终 wire 冻结；main.rs 的精确 .15 源恢复仍未解决，不允许从 .18 整树打包。
