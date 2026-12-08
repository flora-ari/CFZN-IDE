# 原网页 CLI 浏览器编排 v1

纯浏览器 ESM 包，消费正式 `mindplus-link-client` 和本包自包含的固定 metadata、供应映射/派生索引、4份完整资源树 ledger。生产入口没有 Node、研究目录读取、原 main.js 执行、任意命令、EngineHost/B2/Python 或独立串口访问。契约为 [CLI orchestration v1](../../docs/design/mindplus-web-cli-orchestration-v1-contract-20261207.md)。尚未接 UI。

本批固定464份metadata及原source-lock完整字节快照 `input-source-lock.json`（SHA49d01…bc7）；上游后续新增到523份不会静默改变本包来源。新metadata仍需明确版本更新及相应资源树审阅。

```js
import {MindplusWebToolchain,resourceIdentity,sha256} from './index.mjs';
// bridge 是已认证的正式 MindplusLinkClient。
const tool = new MindplusWebToolchain({bridge});
const bytes = new TextEncoder().encode('void setup(){}\nvoid loop(){}\n');
const source = {
  documentId:'doc',editVersion:1,activePageId:'page',mode:'upload',
  board:resourceIdentity('upload','device','dev-DFRobot-arduinoUno@0.0.7'),
  modules:[],menus:[],entryPath:'tmp_upload.ino',
  files:[{path:'tmp_upload.ino',bytes,sha256:await sha256(bytes)}],projectAssets:[]
};
const resolved = await tool.resolve(source);
if (!resolved.ok) throw new Error(resolved.message);
const {plan} = resolved;
const control = {
  signal:new AbortController().signal,
  isCurrent:sha => currentApplicationSnapshotSha === sha,
  onOperation:op => showOperation(op)
};
const prepared = await tool.prepare(plan,control);
const ticket = await tool.compile(plan,prepared,source,control);
// upload(ticket, selectedPort, {...control,isPortCurrent}) 是外部明确用户动作。
```

`resolve` 在首个 await 前复制 caller 对象/bytes，再实际校文件SHA/size、路径冲突、16MiB普通单文件与128MiB工程预算，保留原逻辑路径和字节。重复 case/NFC 路径只拒绝，不改名。plan 深冻结；hash输入不含自身 planSha256。文档/页/editVersion/模式/精确板模块/菜单/文件/资产/raw config/资源树/core/lib/CLI/供应身份全部进入来源或计划票据。其它async方法只认本tool实例产生的plan/Prepared/ticket。

固定原 CLI `71ae…e425` 对 Windows/amd64 的 host 规则为 all/64位1000分、兼容32位10分，严格高分替换；不按浏览器UA猜，不下载全OS包。Uno原空FQBN留在originalFqbn，独立effectiveFqbn使用原完整board；FireE保留原mindplus目标与菜单，不映射旧五profile。

库按原主板→模块、各原数组顺序保留 `libraryRequests`。`libraryTransitions` 记录previous/requested/effective与源请求序号；`libraryDependencies`保留原精确约束。`resolvedLibraries`是所有需要预热的版本及传递闭包；`effectiveLibraries`是这条确定顺序最后每name唯一版本。不是取最高版本。最终仍活跃库的精确依赖不满足时明确诊断。原157的模块兼容规则与 npm caret 不同，本包按已核原谓词处理当前upload版本。

`prepare` 显式POST同源资源API的精确归档集合并轮询ready，取消只停止等待，不取消共享缓存。所有对象ready后，固定config和两个派生index下载落盘/读回SHA核定；不主动update-index或重复config-add。core install和各原直接library请求通过固定CLI grammar执行。源码变化/实例变化/unknown立即停止依赖步骤。每次await后复核guard，observer错误不改变执行。

`compile` 用新UUID workspace写入完整源文件。每个最终库的固定归档经现download/unzip放到 `libraries/<archiveSHA>`，按实际解包布局取得库父目录，再写原 `libraries_folders` profile；全局安装库不会被当作本次私有精确版本证明。保留全局CLI lib install流程，但本次不会把同name两版本都丢进私有枚举。ZIP代码资产只支持原顶层.cpp/.h/.c→TEMP_ASSETS规则，校CRC/大小；必需规则外内容明确拒绝。普通附加文件保留原路径；sketch.yaml和内部目录冲突不会被覆盖。

`upload`只消费当前client/instance同一成功OUT的Native内存成果授权。票据不伪造legacyBuildId，不写持久任务。外部必须提供真实端口选择版本和isPortCurrent；可注入本人session release/restore适配器。confirmed成功/失败/取消后才恢复本人session；unknown不重开。端口/来源/实例变化停止流程。取消、失联和丢响应使用原BridgeOperation对账，不新key重放。暴露的accepted/end/通知不是成功判据。

首批树包括upload Uno、FireE、DFR0027和realtime Uno，共13成员；完整原路径/size/SHA、ZIP身份/来源在 `tree-ledger.json`，`treeDecisions()`返回副本。四树均无libraries；realtime Uno的firmata.hex仅保留元数据，resolve realtime明确拒绝，不会自动烧录。其它树未知仍具体报缺失。7种含生命周期hook的主控完整源ledger可由 `hookLedger()`读取，盘符/esptool/模型行为未扩权限。

验证（仓库根）：

```powershell
node --test packages/mindplus-web-toolchain/test/pure.test.mjs packages/mindplus-web-toolchain/test/flow.test.mjs
node apps/web/node_modules/typescript/bin/tsc -p packages/mindplus-web-toolchain/tsconfig.json
node packages/mindplus-web-toolchain/tools/verify.mjs
```

软件flow加载实际460客户端、锁定5cc9 server、原.15 HardwareOwnership和实际Native CLI grammar/config/sketch/成果授权，使用随机loopback与隔离普通FS。CLI runner、SDK/库归档body及unzip边界明确fake；两个派生索引使用真实固定字节并经过Native下载身份及客户端读回校验。Node ws仅作测试Origin适配。测试关闭全部自建listener/socket，不启动用户3002、真实CLI、SDK下载、COM或烧录。它不证明实际GCC选库/默认index sidecar/真实安装/GUI/硬件；这些保留root的后续真实gate。

全局CLI异版更换失败前旧库可能已卸载，不能承诺原全局库保持。本包保留源工程、私有workspace及实际句柄，不把失败全局状态伪装成ready。
## 浏览器 fetch 接收者修复（2026-12-08）

默认或显式传入当前 `globalThis.fetch` 时，固定绑定到当前全局对象；其它注入函数保持原接收者语义。`test/fetch-receiver.test.mjs` 使用要求 `this === globalThis` 的 Window 样式替身，通过实际客户端 connect 和工具链 prepare/status 路径验证，执行端仍是明确假 CLI/归档边界。原 449 冻结源码物理保存在 `.runtime/qa/browser-fetch-fix-20261208/toolchain-before`，原 21 项历史结果不冒称为本次重跑。
