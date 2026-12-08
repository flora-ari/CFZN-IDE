# 案例库集成独立验收（2026-12-03）

当前结论：前后端冻结定向、受控联合链路、最终 manifest 一致性与 Tower Defence 样本通过，未发现数据/集成发布阻断。可由主控完成全量 CLI dry-run、真实 MinIO 发布及最终发布资产核对；本报告不提前宣称已上传或已部署。

更新：主控已完成真实发布及部署；本分支原有独立验收范围保持，主控实际发布结果见文末。后续发布记录替代本文早期“待主控发布”的状态。

`node --test apps/api/test/cases.test.cjs`：17/17 通过，未运行 build 或后端 73 全量。包括公共 DTO/无账号写入、Explore 集合与分类分页、版本/参数/不可用错误、目录 SHA 与私有键隔离、失败目录重试、资源缺失与损坏/中断流、导入 dry-run/路径逃逸/封面完整解码、多版本保留、不可变对象复用及索引最后提交、签名假 MinIO 往返和限量读取。

`node tests/cases-joint-20261203.mjs`：通过。复用现有后端 fixture，在随机回环端口启动实际 Nest app，注入内存 CaseObjects 和隔离临时目录；实际 HTTP DTO 进入真实 createCasesApi、openCaseProject 和 EditorBridge。编辑 iframe 是受控 postMessage 对象，不冒充真实浏览器/VM。验证默认 normal、答案版精确路由、Explore games 先筛后分页、dirty 取消零新增请求且保留原稿/云关联、旧目录版本不加载、显式 answer 成功仅一次 LOAD_PROJECT dirty:true、成功才解绑云关联。所有前端 HTTP 为 GET、对象访问限 cases/v1、MinIO put 和账号写入/鉴权调用均为 0。证据 `tests/evidence/cases-20261203/joint.json`。fixture 与临时目录在 finally 清理。

只读实现审查：CaseLibrary 资源由不可变索引映射，不接受客户端对象键；Explore 排除 specified-only 和 GitHub/local，不因多 collection 重复条目。CaseOpen 下载前确认替换，下载后重查 documentId/editVersion，校验 size/SHA 后 LOAD_PROJECT；错误/取消不 commit。默认不可用版本不会偷偷替换为答案版。实际本地 86 卡/192 版本、5 GitHub、Scratch 最终集合与封面全量仍待 root manifest，当前 fixture 数量不能证明采集齐全。

边界：无真实 MinIO 写入、用户项目、外部项目代理、串口、Link 或服务启停；只启动自有随机端口测试 app。未 build/deploy，未重复 73/204 全量，不绕过 CUA 拒绝。SB2 样本兼容性另见 SB2-COMPAT-20261203-REPORT.md，root 全量转换为其执行证据，不冒充本分支执行。

## 128 MiB 后端增量与真实大案例

独立 `node --test apps/api/test/cases.test.cjs apps/api/test/api.test.cjs`：24/24 通过。实际 HTTP 匿名 multipart POST 与二进制 PUT 精确 128 MiB 接受，超 1 B 拒绝；展开精确 256 MiB 接受、超 1 B 拒绝，project.json 仍限 5 MiB，失败保留原档与 revision。案例 importer/index/publisher 同样精确 128 MiB 接受、超 1 B 拒绝。没有重跑完整 73 项。

另以 `--test-name-pattern='128 MiB' apps/api/test/maker-ide.test.cjs` 运行账号项目新增边界 2/2 通过：POST/PUT 精确上限接受、超 1 B 不改原档/配额；环境默认与上限为 128 MiB、显式更低配置仍有效。其余既有账号测试未重复。

真实 Scratch 912075221 项目 81,653,263 B 仅运行一次独立离线 CLI `--dry-run`，使用 collected 下 independent-large-only-20261203.json（不改主控 manifest）。结果 1 案例、1 版本、2 唯一资产，version=`acea68144928717e80310ce662cfacefb1fb5e0cf16a6fb5609305442e66ef59`。实际 ZIP/媒体闭包与封面完整解码通过，未写 MinIO。前后项目 SHA=`0814379b89cba08c26a68cf385c6f2e7185dcd3c46a6af4a9083402405efc33a`、cover SHA=`f0aebd988409c8de230267ecc04c2e607b3a1c6799e2dbde4a9f2d7e7f6069fa` 相同。此处仅离线归档兼容，不声称已在 VM 中渲染/运行该大型作品。

只读确认 deploy/install-server.sh 两处 client_max_body_size=129m，为 multipart 包装留空间；API 文件上限仍 128 MiB，不等于允许 129 MiB 文件。前端最终 128 MiB 候选待冻结后再验，联合 fixture 已按新契约改 maxBytes=128 MiB，旧小样本链路结果不等于已验前端大文件边界。

## 三个真实归档 VM 导入

`node tests/cases-vm-20261203.mjs` 通过，复用本分支原 bundled VM/GUIStorage loader，仅顶层 bootstrap 暴露 require，不改 VM factory。真实本地普通 `book-1-1-1/1-1.sb3`（94171 B）、GitHub `github-catching/catching.sb3`（377891 B）、已归一化 Scratch `scratch-19340179/project.sb3`（191817 B）各自成功 loadProject，均 3 targets/1 stage，分别 8/7/12 个媒体引用闭合且加载为真实 asset，broken=0；原文件摘要保持。前两个原生 SB3 无 device 和 CFZNmetadata 仍可打开，第三个是 root 归一化数据，不冒称原始 Scratch3。线程均为 0，未绿旗。未接 renderer/audio 的正常日志保留，不能声称渲染/声音/运行效果已验。证据 `tests/evidence/cases-20261203/real-vm-three.json`。

随后重新运行 `node tests/cases-joint-20261203.mjs`（已改 128 MiB maxBytes）通过，实际 Nest HTTP→前端 API/打开事务/真实桥接、受控编辑端答案版一次加载和游客零写入仍成立；未将这个小归档 fixture 当作前端 128 MiB 边界证明。前端卡片/版本交互定向测试仍待其正式冻结再补。

## 前端最终冻结与卡片联合补验

冻结后执行 `node --experimental-strip-types --disable-warning=ExperimentalWarning --test apps/web/test/cases.test.ts apps/web/test/editor-archive.test.ts apps/web/test/editor-startup.test.ts`：19/19 通过。覆盖真实 Case API DTO、默认/答案请求、取消/旧版本/失败/损坏/源码变化、六分类/署名/空目录，以及 82 MiB 实际下载 size/SHA、元数据载入导出、128 MiB 文件/256 MiB 展开/5 MiB JSON 边界、桥接超限先拒绝、同源/source/requestId 校验与 disposal。未重复 218 全量。

联合 fixture 已扩展到实际 CaseLibraryModel/renderCaseLibrary 的 React 回调，经真实 Nest HTTP DTO 和实际 API/事务/桥接：默认卡片点击发 normal 版本，版本 selector 发 answer，分别一次 LOAD_PROJECT，总计两次，分别成功关闭库；无额外冒泡/重复加载，全部 GET，云写入/鉴权调用/对象 put 仍 0。joint.json 已更新为这项最终结果。它是受控编辑端联合验收，不冒充真实浏览器、真实 MinIO 或 VM 运行验证。

Tower Defence 15200040 暂未执行，等待 root 判定 penLayerMD5 仅遗留快照并产出完整规范化 SB3 后单独实际 VM 加载；不把失效快照忽略推断成运行素材已验证。

## 最终数据与 Tower Defence 补验（替代上面的待验状态）

`node tests/cases-vm-20261203.mjs scratch-15200040/project.sb3` 实际 VM 加载通过：归档 2248955 B、SHA256 `7ba0dcafc8e7059feda1918721f36348300cd007dcb0109927de1db5d8ef8913`，19 targets / 1 stage，150 个造型/声音引用均有包内文件并加载为 asset，broken=0，线程=0，原档摘要不变。未绿旗、未渲染/音频解码，保留正常缺 renderer/audio 日志；不据此声称游戏画面/运行正确。证据 `real-vm-tower.json`。

`node tests/cases-manifest-20261203.mjs` 通过，manifest SHA256=`d0a74efb3021fd4efd72d43beb3a652e9ddc9d290a03f7e82eb4c8b98765bddf`（输入 manifest 摘要，不是发布 index version）。192 卡 / 298 版本：本地 86/192、GitHub 5/5、Scratch 101/101；ID/版本去重、默认版本存在，76 个 normal 默认、10 个四版本习题按自然序首项默认。图片与项目路径均在 manifest 目录内且文件存在，所有归档格式 sb3、大小 ≤128 MiB，最大 91678905 B。全部分类只用固定六项，无空分类。Scratch 唯一 sourceId=101，Explore=31，Explore/popular 并集=100，指定 159330855/660581702 来源保留，URL 与 sourceId 对应。证据 `manifest-audit.json`。

root 的 13 个规范化记录均与 upstream/<id>-project.json 原 JSON SHA、输出 SB3 SHA 对应且未绿旗/启动。Tower Defence 原 JSON SHA `7f38e6a77b5fb2068a851efc9be5ca24670cbd85c6ca4df4f851e55ac328175a` 保留，遗留画笔快照 `1810d7d89af5da917212430f465d2aca.png` 与 penSnapshotUsedByImporter=false 单列记录；它不被当作已下载运行素材。最初审计夹具误把构造后的 .sb2 ZIP 摘要与原 API JSON 摘要比较，按规范化器真实输入路径更正后通过。没有修改源 manifest/项目或写 MinIO；全量归档/封面 CLI 校验及真实发布由 root 执行。

## 主控实际 MinIO 发布

本机及服务器完整 CLI dry-run 均通过，192 个案例 / 298 个版本 / 486 个去重资源。服务器真实 publish 上传 486、复用 0，所有项目和封面经校验及对象回读，目录最后提交；最终目录版本 `38835ef447056b82a013c884790c57abb4ff1a744e81fd5572535b88e985b463`。输入 manifest SHA 为 `d0a74efb3021fd4efd72d43beb3a652e9ddc9d290a03f7e82eb4c8b98765bddf`，两者含义不同。发布工具压缩包 SHA `a25c5c73d2e59983dd9cff5d0871f7ee30ad692ae837f8dd7e33d7095230bdde` 已在服务器核验。原环境、dry-run 与 publish JSON 备份在 `/home/wwwroot/cfzn-ide/backups/ccraft-case-import-20261203T070553Z/`，目录不对外公开。

## 主控实际部署与 128 MiB 配置

认证生产构建已完成；前端全量 218/218、后端原全量 73 项和本轮 29 项定向增量通过，独立验证详见上文。生产包 `20261203T065757Z-653a6b31`，SHA `354902ce94dcf2b96b20aca368ec42c29bf2917c34e132b75ee4d94f374b08b4`。标准脚本部署退出码 0；Nginx 切换首次 health 502 后既有重试通过，主页、编辑器、登录、SSO、模块及 API health 均通过。当前 API `127.0.0.1:9113`，服务 active，使用固定 Node 24.14.0；导入工具安装时 shell Node 20 的 engine 提示未影响实际完整校验/发布，生产服务不使用该 shell Node。

服务器原环境文件已原子加入目录版本和 `IDE_PROJECT_MAX_BYTES=134217728`；Nginx 实际生成三处 `client_max_body_size 129m`，对应站点及两个账号项目路径，multipart 开销不计入 128 MiB 文件限额。已完成导入临时目录安全核对后删除，仅回收本轮 `/tmp/ccraft-case-import-20261203T070553Z`，保留 MinIO 内容、环境备份及发布报告，删除后服务器可用空间 6275383296 B。

## 主控公网最终核对

`tests/evidence/cases-20261203/publication.json` 最终结果 PASS。真实公网目录为 192 卡 / 298 版本、六分类、local 86 / GitHub 5 / Scratch 101，Explore 总数 100 及 games 分类分页均正确。HTML 引用最终产物，完整下载后的 editor JS/CSS、app、cases-api、ide-config 和 17568003 B GUI 与本地生产产物逐 SHA 相同；GUI SHA `1d0908f09172148b7a4fdb4949b871c9393ae60422ecb28c1610503edbba1fbd`，VM/Blockly 保护仍见构建清单。

实际公网下载本地 1-1 普通版/答案版、GitHub catching、Scratch 159330855、Tower Defence 15200040，以及全库最大 Scratch 942962737，六个响应的完整长度与 SHA 均和发布目录一致。最大归档 91678905 B，SHA `65ce82ccaa124d6c95f1c22e09e339f9fa3424e8b30c9d5b7d68d80cf8cc167c`；初次探针设定 90s 截止，未完成大文件而超时，随后带进度的 300s 流读取完成校验，不将前一次超时算作通过。该下载验证不等于逐作品渲染/运行验收。

本地与指定 Scratch 封面均实际返回有效 image/png；已删除的 `/static/chunks/zh_CN-steps.js` 实际 404，未登录账号项目接口仍 401，公网 health 为 ok/maker/minio。实际发布统计和服务器配置摘要另见 `minio-publication.json`。产品构建和测试完成后未改产品源码；最终只补发布记录，无重复构建或扩大运行测试。

