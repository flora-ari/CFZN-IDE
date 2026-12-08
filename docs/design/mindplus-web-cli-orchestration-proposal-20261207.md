# IDE 原网页 CLI 编排包提案

2026-12-07，供主控冻结。建议新增纯浏览器 ESM/TypeScript 包 `packages/mindplus-web-toolchain/`，只负责精确计划、资源预热、受控文件及原 CLI 参数编排，调用已交付的 `mindplus-link-client`。本轮仅静态读取原网页、产品固定索引和 Native 的只读 host 证据，并写本文及同名 `evidence` JSON；未实现产品、执行原 JS 工厂/CLI/SDK、下载、监听或访问端口。客户端当前 9 文件冻结 `460bae9840e228732044182bb6094e9ff7876e496312943aa90030e28450913a` 保持。

不能使用旧 `{deviceId,profileId,code,moduleIds,libraries}` build DTO 代替这条链。这里没有 EngineHost、B2、Python、服务器编译、后台持久作业或新的 Native catalog。板型/FQBN/菜单/core/库及工程文件仍由 IDE 按原网页来源选择，Link 仅运行现固定 CLI grammar 并维护真实输出授权。

## 1. 已核来源与原调用次序

本轮机器可读证据：[mindplus-web-cli-orchestration-evidence-20261207.json](mindplus-web-cli-orchestration-evidence-20261207.json)。它保存所有输入 SHA、14 个原源码精确范围、23 个上传主控的原 config/main 身份及逐 hook 原文/范围/SHA，以及两个完整计划的归档 URL/原 URL/size/SHA。源码位置均为 UTF-16 字符偏移，不冒充字节行号。

| 原件 | SHA256 | 关键原位置 |
| --- | --- | --- |
| upload module116，切片 `upload-116-258883.js` | `08ed0a8b442ef062b19ab504f71bcbf959e275b6b6fbdf3ac7b66e64082f5f97` | 全局模块起点 258883；S/A/E/O/T/p 为 addIndex/installCore/updateIndex/compile/upload/installLibrary，精确函数范围见 evidence.sourceSpans |
| upload module1322，切片 `upload-1322-14208539.js` | `309e2d2bc71304591b6d7e8fbfa4178c0ee06d3abef02dd8a3182be211c05cd5` | 全局模块起点14208539；局部 getFQBN `[89769,90069)`、upload `[90069,91044)`、compile `[91044,92399)`、writeProfile `[92765,93266)` |
| 同1322草图/资源 | 同上 | generateIno `[94277,94411)`；prepareTempAssetsLibrary `[94511,95381)`；extractZipAssetToDir `[95529,96063)` |
| upload module98 `upload-98-205586.js` | `5b1475a76185e6ed3f5f32069001ad301dba048f96ca070a63d95b837c39ac05` | 版本化设备/模块下载、core 和 library 安装调用链；原调查报告第三节对应说明 |
| 原调查 `mindplus-web-backend-20261207.md` | `28a0f468ef2d991f4a9930b8e3a74c541adc67270e215ea7e7115bda84d70fcd` | 第三/四节区分网页编排、远程执行与 SDK 资源 |
| bridge v1 spec | `0e3a061cf62190e4fe7744da4ab145766b447fc49db2fab7b6481bf42ebcf57c` | 第4节精确 argv、config/sketch、成果授权；第5节 instance/requestKey/status/unknown |

原1322编译实际次序是：检查 upload 和主板配置 → 创建草图目录 → 写完整 INO → 收集已加载模块及当前主板实际 `libraries/` → 将工程 ZIP 资产转换为临时资源库 → 写 sketch.yaml → willCompile(code) → module116 compile → didCompile(code) → 返回 buildPath。module116 支持 `--libraries`，但1322这个调用点没有传该数组，资源路径通过 sketch.yaml 的 `libraries_folders` 进入编译。

原上传先 willUpload(port)，有自定义 device.upload 时调用自定义方法；否则 module116 upload，默认 `--input-dir buildPath`，显式给固件文件时走 `--input-file`；成功后 didUpload(port)。不能仅复制 module116、忽略外层资源和 hook 就宣称原链完整。

## 2. 最小公开接口

以下是包内 TypeScript 接口建议，不是新增 HTTP/WS。实现只导入产品固定数据和浏览器客户端，不在浏览器导入供应包的 `index.cjs`（其内部使用 Node fs）。主控可在构建时将供应 JSON 作为固定输入导入，或按下列固定 SHA 的索引 URL 获取后校验；工程归档不得注入新的 supply/map/下载 URL。

```ts
type Sha256 = string;
type ExactResource = {
  mode:'upload'; kind:'device'|'extension'; resourceId:string;
  rawCatalogSha256:Sha256; rawRowIndex:number;
  configSha256:Sha256; mainSha256:Sha256;
};
type SourceSnapshot = {
  documentId:string; editVersion:number; activePageId:string;
  mode:'upload'; board:ExactResource; modules:ExactResource[];
  menus:{id:string;value:string}[];
  files:{path:string;bytes:Uint8Array;sha256:Sha256}[];
  projectAssets:{name:string;sha256:Sha256;bytes:Uint8Array}[];
};
type ArchiveRef = {
  kind:'core'|'tool'|'library'; ref:string; host?:string;
  sha256:Sha256;sizeBytes:number;fileName:string;url:string;
};
type ToolchainPlan = {
  schemaVersion:1;planSha256:Sha256;sourceSnapshotSha256:Sha256;
  board:ExactResource;coreRef:string;boardName:string;
  originalFqbn:string;effectiveFqbn:string;
  cliSha256:Sha256;hostPolicy:'fixed-cli-71ae-windows-amd64-v1';
  supplyMapSha256:Sha256;coreIndexSha256:Sha256;libraryIndexSha256:Sha256;
  declaredLibraries:string[];resolvedLibraries:string[];
  archives:ArchiveRef[];
  resourceLibraries:ResourceTreeDecision[];
  hooks:HookDecision[];fastCompile:false;
};
type Resolution = {ok:true;plan:ToolchainPlan} |
  {ok:false;code:string;message:string;missing:unknown[]};
type Prepared = {
  planSha256:Sha256;instanceId:string;clientId:string;
  configSha256:Sha256;coreInstall:BridgeOperation;
  libraryInstalls:BridgeOperation[];
};
type CompileTicket = {
  planSha256:Sha256;sourceSnapshotSha256:Sha256;
  instanceId:string;clientId:string;workspaceId:string;
  compileOperation:BridgeOperation;boardName:string;fqbn:string;
  inputDir:string; // 本次成功 OUT；Native 内存成果快照才是上传授权
};
interface Toolchain {
  resolve(snapshot:SourceSnapshot):Resolution; // 纯数据，无下载/执行
  prepare(plan:ToolchainPlan,control:RunControl):Promise<Prepared>;
  compile(plan:ToolchainPlan,prepared:Prepared,
          snapshot:SourceSnapshot,control:RunControl):Promise<CompileTicket>;
  upload(ticket:CompileTicket,port:SelectedPortSnapshot,
         control:RunControl):Promise<void>;
}
type RunControl = {
  signal:AbortSignal;
  isCurrent(snapshotSha256:Sha256):boolean;
  onOperation(op:BridgeOperation):void;
  onProgress(event:{stage:string;sha256?:string;receivedBytes?:number;
                    sizeBytes?:number}):void;
};
```

`ResourceTreeDecision` 为 `{resourceId,treeSha256,libraryDirs:[{relativePath,treeSha256}]}` 或明确的 `unknown`/`not-needed-with-evidence`；`HookDecision` 为来源 main SHA+函数范围绑定的 `none|reviewed-ui-only|outside-cli-v1|unreviewed`，不能接受用户提供的任意 JS 回调。`SelectedPortSnapshot` 由现 IDE 的真实端口目录/本人 session 适配器提供，包含 portId、instanceId 和当前选择版本；浏览器包不另枚举或擅自断别人串口。

planSha256 对不含自身的规范 JSON 计算；sourceSnapshotSha256 覆盖全部文件/资产身份、文档版本、当前页、模式、精确板/模块/菜单。字节按来源原样保存，Windows 大小写冲突单独拒绝，不通过改名/NFC 重写改变源码。`resolve` 输入先深拷贝并冻结，后续每个 await 边界复查 `isCurrent`。相同 INO 文本但板型、依赖、页面或端口改变也会使票据失效。

不另造浏览器 Job API。`RunControl.onOperation` 暴露真实 bridge 句柄，取消/断线后直接用其 status/cancel/reconcile；任何 unknown 立即停止后续阶段。compile/upload 只接受 succeeded + terminationConfirmed=true；accepted、end、socket close、exit 通知都不产生票据。失去响应不换序号重发；不同 instance 旧票据永久失效。prepare 的已确认失败可以由用户再次明确发起，不把原网页库 fallback 的盲目再调用照搬到 unknown 情况。

## 3. 索引与当前 host 的精确绑定

供应固定 map SHA 为 `d33424ba86dacc9d04a70c91e371304d662f274579515d9bacdfcfbd4ee7e5a9`。派生索引仅替换归档 URL，其余原值/类型/依赖/host 不变：

| 索引 | raw SHA | 实际派生 SHA（固定 URL 的目录） |
| --- | --- | --- |
| package_mindplus_index.json | `ee348d3625650b884cabc6bc8c90ad9e41d78235d5f2124fea8f4eb449eacd1e` | `93d6fdd2e03565f362b16f8a0fa258ba5b63a41127fbb181e45fed6ae8fe1236` |
| library_index.json | `23de10e08c9361b55a7fdf3725668301ed35f2dac089083edb4fa5620efdab06` | `5629ccded4fd82bda7938b0c7e2ce6fc9a47a9d0af7b35608904263531181e36` |

索引和归档统一 URL 模板：`https://ide.xiaodaiyang.top/runtime-assets/mindplus/web/<sha256>/<encodeURIComponent(fileName)>`。以上两个精确索引 URL 需要主控加入 Native 原 source/config policy 的扩展表；不修改 bridge grammar，也不泛开放整个本站前缀。当前 spec 初始原 boardsURL 本身不能证明这些镜像 URL 已被 Native 允许。

host 仅绑定当前产品固定 CLI：SHA `71ae87ece65f9448a1a5fcd5db3ee321877548699124440765eaa6258716e425`。Native 提供的只读报告 [mind-link-cli-host-static-20261207.md](</D:/CFZN/CCraft Link/docs/mind-link-cli-host-static-20261207.md>) SHA `fd9f99baf8c07793e936eef89b57917e1bf093f05cf69d39b09e08b50269e91b`，证据 JSON SHA `ca26929fcf7b2600ef5eb21c51f4ab622dfbe44b826634c7a736fc7fcd4ccf03`，证明实际 GetCompatibleFlavour 传 windows/amd64：

- `host=all` 或 `(amd64|x86_64)-.*(mingw32|cygwin)` 匹配得1000分；`i[3456]86-.*(mingw32|cygwin)` 的32位兼容项得10分，只在严格更高分时替换。
- 当前37工具在258个system行中选出34个x64、3个i686回退，最高分并列和缺失均0；i686回退为 mindplus:dfu-util@0.11.0-arduino5、esp32:mkspiffs@0.2.3-df、mpython:mkspiffs@0.2.3-df。
- 不是按浏览器 UA、PE 位数、索引第一条 Windows 行或所有 Windows 行猜 host。不新增 host RPC；本版只对该固定 CLI/Windows 发行身份采用这份静态策略。未来 OS/CLI SHA 改变须重新证明策略，不能沿用。

resolver 先选当前精确 core，再解析 toolsDependencies；每个工具只选该策略的一个 system。同 SHA 下载去重，但保留全部引用。库按 board+选中模块的精确 name@version 解析，并递归处理索引 dependencies；当前固定索引的依赖约束全为 `=1.0.x`。重复 name 同 version 合并，存在不同版本冲突/未知范围/循环/缺失或歧义时返回具体错误，不选 latest、不借同名官方库替代。

534 对象/677 引用是供应全集，不是一次 prepare 的下载列表。还不能把所有版本历史与当前23板的可执行性混为一谈。

## 4. prepare、配置与缓存

使用 `R=bridgeInfo.paths.root`、`A=paths.arduino`、`C=paths.config`、`E=paths.cli`。所有值来自当前认证 client 的 bridgeInfo；不从 HOME/原17模块推导旧 mind+ 目录。客户端 workspace 根已为 `R/work/<clientId>`，每次编译使用该根下新 UUID 目录 W。

prepare 的明确阶段：

1. 核当前 source snapshot/固定 plan/来源/全部 host 和库闭包；先列出需要的唯一归档及字节量，不触发下载。
2. 用户发起 prepare 后，只对该集合显式 `POST /api/v1/mindplus-assets/objects/<sha>/prepare {}`，再 GET status 直到 ready。控制浏览器并发最多2，底层同SHA全局合并。按服务真实 receivedBytes 展示，ready 必须 size 完全匹配；失败停止，不能让 CLI 直接 GET 冷归档（其 GET 明确409且不下载）。
3. 所有计划归档 ready 后，写固定 config；如果已是相同字节就不重写。将两个已核派生索引通过 Command.downloadFile 放到 `A/package_mindplus_index.json`、`A/library_index.json`，确认完成后 readBytes/SHA 复核；两者均小于16MiB，现客户端可读。可在 R/indexes 保存相同字节作 provenance，但 CLI 消费的是 A 内的文件。
4. 通过固定 `E` 执行精确 core install，再按依赖先于使用者的顺序安装精确库版本；仅当每步 confirmed succeeded 才完成 Prepared。所有参数是当前计划生成，不接收任意 URL/cmd/flags。

最小固定配置建议如下。路径/URL 用 JSON 风格双引号编码为 YAML scalar，避免 Windows 路径、中文或冒号被错误拆解；真实文件路径必须按 bridgeInfo 替入：

```yaml
board_manager:
  additional_urls:
    - "https://ide.xiaodaiyang.top/runtime-assets/mindplus/web/93d6fdd2e03565f362b16f8a0fa258ba5b63a41127fbb181e45fed6ae8fe1236/package_mindplus_index.json"
directories:
  data: "<A>"
  downloads: "<A>/staging"
  user: "<A>/user"
library:
  enable_unsafe_install: false
metrics:
  enabled: false
```

不用原 config 的 daemon port 常量冒充启动 daemon；不加入新环境变量/代理/unsafe_install/shell。若实现保留其它原默认字段，必须继续落在 Native 白名单内，特别禁止 logging.file 和隐式导出路径。

原116的 config-add/update-index ABI 可按原顺序构造：

```text
["--config-file",C,"config","add","board_manager.additional_urls",INDEX]
["--config-file",C,"core","update-index"]
["--log","--config-file",C,"core","install",CORE]
["--config-file",C,"lib","install",LIB]
```

建议首版 prepare 使用**固定索引直接下载/核定后安装**，不主动运行 update-index；这是一项需主控冻结的最小网页编排行为调整，目的是避免每次更新替换固定索引或引入默认网络。也不对已经含唯一 INDEX 的 config 再运行 config-add 追加重复项。上述两条命令只作为用户明确同步索引的后续已知动作保留。即使跳过 update-index，也不能据此宣称 CLI 安装时不会自动取默认索引，须经下节真实 gate 验证。

服务器 cache ready、本机归档/SDK 已安装、当前 client 可上传为三种状态。Prepared 只绑定当前实例/client/config/plan 及 confirmed 安装句柄；R/indexes 的轻量 receipt 可作下次 prepare 提示，不能凭目录存在、mtime或旧 receipt 宣称整个工具链字节已核。未执行 CLI list（不在grammar）或发明 manifest 服务。跨 client/实例要明确重新确认 prepare，CLI/服务器可复用已有缓存，但不伪称“零网络”直到有真实计数。每次 prepare/config/core/lib 变更都使旧 CompileTicket 失效，Native 也维护其实际内存输出授权失效。

## 5. 默认索引、签名 sidecar 和隐式依赖边界

已知：固定 CLI 二进制内有 `https://downloads.arduino.cc/packages/package_index.tar.bz2`（文件字节偏移13778180）、`https://downloads.arduino.cc/libraries/library_index.tar.bz2`（13780907）两个默认 URL 字面量。这是已有主控静态证据，不是本轮网络观测。原116 library 安装失败会下载 Mind+ 的 library_index.json 覆盖后再调用一次，证明原链也不能仅凭官方默认索引找到这些库。

未知：在本例精确 config/local index/core/lib install 的当前 CLI 实际执行中，是否以及何时请求默认 `.tar.bz2`、`.sig` 或其它 sidecar、是否校验派生索引签名、是否隐式装载 discovery/monitor 工具、是否覆盖预置 library index，以及实际重定向行为。当前 map 的677记录不含默认索引与签名 sidecar，不能将这些请求伪装成已缓存对象、给派生字节附原签名、返回空文件/假签名或泛放域名。37工具 host 选择静态证明也没有覆盖这些隐式运行分支。

真实 gate 应在获批独立目录、当前固定CLI、唯一小库及一个 core 的明确安装中记录实际请求/索引变化/退出结果，验证以下最小路径：预热所选闭包 → 落盘两个派生索引 → 不主动 update-index → exact install → 二次命中。若仍必须某个默认索引或 sidecar，提交精确 URL/字节身份/验证语义给主控扩来源；签名不兼容则如实阻断该安装路径。不能为了回避这个真实缺口重建重型宿主，也不以当前静态提案冒称安装成功。

## 6. 工程文件、sketch 与 compile/upload

W 下使用 `tmp_upload.ino`、`sketch.yaml`、独立 `build_<snapshotSha前16位>` 和 `libraries/`，全部通过 bytechunk helper 落盘；源码与项目附加文件完整列入 snapshot，不能截取首文件或只哈希 INO。新 UUID workspace 避免覆盖上次成功草图。16MiB普通单文件限制、4MiB frame、原桥 ZIP预算分别处理，超过时明确报错而非截断。

原板/模块包可能自带 libraries/；目前资源 catalog 的 tree:null 不证明该目录不存在。所选资源必须有经过实际包树检查的 `ResourceTreeDecision`。未知时列具体缺失树，不偷偷省略库。原 dev/ext ZIP模板可定位来源，但当前 supply-map 不包含这些包，完整 tree/SHA仍未知；这与本节已闭合的 SDK/library-index 元数据是不同缺口。项目 ZIP 资产原规则只提取顶层 `.cpp/.h/.c` 到 TEMP_ASSETS/src，写 library.properties，并把 TEMP_ASSETS 的父目录加入 libraries_folders；不能把它描述为任意嵌套库已支持。首版保持明确命名的原规则，遇到编译所需但规则外内容先拒绝，不静默丢弃。将来扩大规则需单独冻结。

精确生成的 profile 例子：

```yaml
profiles:
  tmp_profile:
    fqbn: mindplus:avr:uno
    platforms:
      - platform: mindplus:avr (0.0.1)
    libraries_folders:
      - dir: "<W>/libraries"
```

没有经过核定的资源目录时省略整个 libraries_folders，不写空列表；存在时目录均为所属 workspace 或 Native 允许的已核资源 libraries 路径。原 Uno config.fqbn 为空，原 getFQBN 原样会返回空串；本计划明确另存 `originalFqbn:''`，用其已存在的完整 board `mindplus:avr:uno` 作为 `effectiveFqbn` 生成非空 profile。这是需主控批准的兼容规范化，未改原 config/main，也没有换板。showMenu 板使用当前明确选项生成完整 FQBN；未知菜单值不补默认猜测。

实际顶层 compile 不重复传 `--libraries`，原资源走 profile。精确 argv：

```text
["--config-file",C,"-v","compile","--profile","tmp_profile",
 "-b",BOARD,"--build-path",OUT,"--fqbn",EFFECTIVE_FQBN,INO]
```

固定 grammar 允许 `--fast-compile` 及 `--libraries DIR`，首个实现默认关闭 fastCompile，除非后续隔离证据覆盖。原快编译 MD5 只由 board/version/fqbn 组成，不是源码/库/资产缓存身份；本包不能凭旧 fast_build 目录认为本次编译已成功。需要性能缓存时仍由相同 CLI 管理，浏览器自己的票据以完整 snapshot 为准。

compile 前后分别运行已核在范围内的 willCompile/didCompile；它们不得任意改变已冻结输入而不重新计算计划。主控/ABI 对原钩子的执行接缝应限制为明确审阅函数，不能直接 eval 工程携带 main。generic/no-hook 的 Uno/FireE 先构造同源实际程序，等待真实 CLI 成功并由 Native 建立全部输出 size/SHA 快照，才生成 CompileTicket。浏览器 ticket 不冒称自己已取得 Native 私有输出摘要。

常规上传只使用同 ticket 的 OUT：

```text
["--config-file",C,"-v","upload","-b",BOARD,"-p",PORT,
 "--input-dir",OUT,"--fqbn",EFFECTIVE_FQBN]
```

`--input-file` 仅在明确选定且属于该同实例成功编译快照的具体文件时使用，不开放历史/下载固件路径。源代码、资源、菜单、core/lib/config、模式、页面或 port snapshot 变化，先使票据失效，不能沿用“相同 code”。Native 会在同一 lease 下复核真实输出集合/输入/目标/端口；客户端不能用 UUID 或本地成功标志替代。

串口协调由现 IDE session 适配器包裹 upload：只释放自己持有的同端口并等 confirmed close；不触其他 client。confirmed 终态后才按原选择恢复本人 session，失败也保留原草图；unknown/失联/未确认取消不重新打开端口或自动重发。每个 await 后检查源/选择/实例竞争。包不修改 hardware-controller，不接新 Engine 路由。

## 7. 逐板 hook 边界

分母为产品 source-lock 已有实际 main 的23个 upload 主控。它们对应原 upload/dev.json 的110个历史版本记录中的23个精确版本，另87个版本没有本批 main，hook 为未核；不能用下表代表这些历史版本。下表的“通用候选”只指未发现五种生命周期 hook 声明，仍须资源树/ABI/真实安装编译及物理上传分层验证。

| 精确 resourceId（dev-DFRobot- 前缀） | 原 board / core版本 | hook 静态结果及本版边界 |
| --- | --- | --- |
| Esp32@0.0.3 | esp32:esp32:esp32 / 3.3.7-df | 五种hook均无声明，通用候选 |
| Esp32C3@0.0.3 | esp32:esp32c3:esp32c3 / 3.3.7-df | 同上，不能换成stock esp32架构 |
| Esp32S3@0.0.3 | esp32:esp32s3:esp32s3 / 3.3.7-df | 同上 |
| arduinoLeonardo@0.0.7 | mindplus:avr:leonardo / 0.0.1 | 同上 |
| arduinoMega2560@0.0.7 | mindplus:avr:mega / 0.0.1 | 同上 |
| arduinoNano@0.0.7 | mindplus:avr:nano / 0.0.1 | 同上 |
| arduinoUno@0.0.7 | mindplus:avr:uno / 0.0.1 | 同上；本提案精确计划之一 |
| dfrobotKitEdu0047@0.0.6 | mindplus:avr:uno / 0.0.1 | 同上；库集合与Uno不同，不能合并 |
| dfrobotKitRob0116@0.0.5 | mindplus:avr:uno / 0.0.1 | 同上；库集合独立 |
| dfrobotKitRob0135@0.0.5 | mindplus:avr:uno / 0.0.1 | 同上；库集合独立 |
| dfrobotKitRob0147@0.0.6 | mindplus:nRF52:microbitnew / 0.0.1 | willCompile检测Sensors.calibrate；didUpload弹校准UI；upload→microbitBurn；后者越固定根访问盘符，不能走通用upload替代 |
| dfrobotKitRob0148@0.0.6 | mindplus:nRF52:microbitnew / 0.0.1 | 同上，精确各自主源码范围保留 |
| dfrobotKitRobt0137@0.0.6 | mindplus:avr:uno / 0.0.1 | 五种hook均无声明，通用候选 |
| firebeetleEsp32@0.0.7 | mindplus:esp32:fireBeetleEsp32 / 0.0.4 | 五种hook均无声明，通用候选 |
| firebeetleEsp32E@0.0.7 | mindplus:esp32:fireBeetleEsp32E / 0.0.4 | 同上；本提案精确计划之一；不复制掌控板字体烧录 |
| firebeetleEsp8266@0.0.6 | mindplus:esp8266:generic / 3.0.2 | 五种hook均无声明，通用候选 |
| handpyESP32S3@0.0.3 | mpython:esp32:labplus_mpython_v3 / 3.0.0-df | willUpload直接esptool read_flash 0x3E0008，再可能write_flash 0x0固件；固定CLI外，本版上传不支持 |
| handpyEsp32@0.0.7 | mindplus:esp32:mpython / 0.0.4 | willUpload直接esptool读0x400000的GUIX标记，再可能写Noto字库；固定CLI外，本版上传不支持 |
| microbitV1@0.0.1 | mindplus:nRF5:BBCmicrobit / 0.0.1 | willCompile/didUpload为校准状态/UI，custom upload盘符烧录在范围外 |
| microbitV2@0.0.7 | mindplus:nRF52:microbitnew / 0.0.1 | 同上 |
| piPico@0.0.6 | mindplus:rp2040:rpipico / 3.9.3 | 五种hook均无声明，通用候选；不据此证明硬件模式切换 |
| telloEsp32@0.0.6 | mindplus:esp32:telloesp32 / 0.0.4 | 五种hook均无声明，通用候选 |
| unihikerK10@0.0.11 | mindplus:esp32s3:k10 / 1.0.3 | willCompile空函数；willUpload对模型调用mklittlefs、hash patch、esptool写0x510000；这些均在固定CLI外，不能跳过必要模型流程冒成功 |

本批没有 didCompile 声明。microbitBurn 具体示例在 microbitV2 main SHA `fd1b2b689ccf02c07051e4c4adf353ca3f5ece3b84d6a9c2c1e667b3f8196d6d`，局部128477起的 helper 会按串号读 A:..Z:/DETAILS.TXT，再写设备盘；既超桥根策略，也不是原串口CLI upload。该原 helper 末尾catch仅console.log，不能照搬成成功。四个校准 UI hook 可以设计为未来明确 UI adapter，但不因此补齐其盘符烧录。

7个hook板可保留独立的编译计划与源码生成范围；上传状态逐板说明为 `outside-cli-v1`/`unreviewed`，不让一个拒绝结果算全量完成。K10 无模型时原willUpload会早返回；仍须以明确资产集合和经审阅的分支证明选择，而非全面删hook。后续扩固定工具/盘符授权必须主控另定，当前包不开放任意进程/文件系统来迁就。

## 8. 两个精确计划

两个计划均为 `runtimeStatus:'metadata-resolved-only'`，`sourceBoard` 与原config一致，`hostPolicy` 为上文固定原CLI/Windows。下表hash对应的 URL 一律用第3节统一模板，fileName 原样保留。完整 ref/host/原来源/index pointer可在 evidence.plans 复核；不含用户程序，项目 snapshot 的 SHA 在用户实际生成时填入。

```json
{
  "uno": {
    "resourceId":"dev-DFRobot-arduinoUno@0.0.7",
    "configSha256":"5a987a6e2e4ffdc90e03682806b651d71fd50b2127ea537b64fa68b6aa13390a",
    "mainSha256":"9a4d36443ae75d929f8d9e30dcd56a38b17a48cfbd85442887753db524f283b6",
    "coreRef":"mindplus:avr@0.0.1",
    "boardName":"mindplus:avr:uno","originalFqbn":"","effectiveFqbn":"mindplus:avr:uno",
    "tools":["mindplus:avr-gcc@5.4.0","mindplus:arduinoOTA@0.0.1","mindplus:avrdude@0.0.1"],
    "host":"x86_64-mingw32","uniqueArchives":11,"declaredArchiveBytes":45646801,
    "hooks":"none-declared","resourceTree":"unknown; must inspect selected package tree"
  },
  "fireE": {
    "resourceId":"dev-DFRobot-firebeetleEsp32E@0.0.7",
    "configSha256":"5d6ba55db646d689b68c9dbdf47f410c89034266b5db0bad414e98c85f9f1f93",
    "mainSha256":"c762c960e9d9ebc81c8832c1e62adb2b538a199f85f3d7a0eaec7510f176f4ae",
    "coreRef":"mindplus:esp32@0.0.4","boardName":"mindplus:esp32:fireBeetleEsp32E",
    "originalFqbn":"mindplus:esp32:fireBeetleEsp32E:FlashFreq=80,UploadSpeed=921600,DebugLevel=none",
    "effectiveFqbn":"mindplus:esp32:fireBeetleEsp32E:FlashFreq=80,UploadSpeed=921600,DebugLevel=none",
    "tools":["mindplus:xtensa-esp32-elf-gcc@5.2.0","mindplus:esptool_py@2.8","mindplus:gen_esp32part_py@0.0.1"],
    "host":"x86_64-mingw32","uniqueArchives":14,"declaredArchiveBytes":120144745,
    "hooks":"none-declared","resourceTree":"unknown; must inspect selected package tree"
  }
}
```

两计划各自 core+三工具的精确归档：

| ref | archiveFileName | size B | SHA256 |
| --- | --- | ---: | --- |
| mindplus:avr@0.0.1 | avr-0.0.1.zip | 2989528 | f5991fb9cc59e01c1e7b30a1135dad1e3132fc4a5338b05ac81110622a885fca |
| mindplus:avr-gcc@5.4.0 | avr-gcc-5.4.0-windows.zip | 40134936 | 5f00b03399b551dce93c6f38140dbac0d92e46675b89f473beec1cd2935531f0 |
| mindplus:arduinoOTA@0.0.1 | arduinoOTA-0.0.1-windows.zip | 2168211 | c20146a765f4996b5142c2cc8b58f506663938c5e141cd237c4db7a427b1f979 |
| mindplus:avrdude@0.0.1 | avrdude-0.0.1-windows.zip | 320870 | dcb259a6f63927a910e59c66a185ca7abfe94a6ff738676ecaa3806576e1eeb2 |
| mindplus:esp32@0.0.4 | esp32-0.0.4.zip | 35011009 | cad5d13f96270082bcfcfbcb4411143291b50c653fd41e089991f0e48e5c78fc |
| mindplus:xtensa-esp32-elf-gcc@5.2.0 | xtensa-esp32-elf-gcc-5.2.0-win64.zip | 73478484 | b857c524946a55116fe5c009d47f0c19d624b4c10f5b066b6a78c703afdab40b |
| mindplus:esptool_py@2.8 | esptool-2.8-windows.zip | 6037164 | d32d52676d8fb010e4b6cc5dbf1a9124e783392c3d94845f430bf6394d4ae645 |
| mindplus:gen_esp32part_py@0.0.1 | gen_esp32part-0.0.1-windows.zip | 5458028 | a1291f3eec8fb25f4016db3eb0e74ff5163a0328c962fcc437b7fcf3bc35ceef |

Uno 五个直接库为 URM10、Libraries、SimpleList、DFString、IRremote；完整闭包另有 `Libraries→Servo@1.0.0→Microbit_Pwm@1.0.0`，不能因库名含Microbit就从Uno计划剔除。FireE五个直接库为 URM10、MPython、SimpleList、DFString、IRremote；`MPython→NeoPixel@1.0.1+SSD1306@1.0.2→MPython_Font+ASCIIfont+CHfont`。两计划的完整库集合如下（archiveFileName 为 `<name>-<version>.zip`）：

| exact name@version | 计划 | size B | SHA256 |
| --- | --- | ---: | --- |
| DFRobot_Mindplus_URM10@1.0.1 | 两者 | 1596 | de2dc05cf71101562fcc478dd412ca2bb0777f4e08322935d85dfd333499395b |
| DFRobot_Mindplus_Libraries@1.0.0 | Uno | 3615 | dd3cd36ba69872483cac79a219e2661a0b3586c24bde22ad04287996d85c0239 |
| DFRobot_Mindplus_Servo@1.0.0 | Uno | 10199 | 18376c452c6356471738486942c5a1f8f7d05cae6ee443cf6d6bb340c25ffd0c |
| DFRobot_Microbit_Pwm@1.0.0 | Uno | 3412 | 6de8d362d93095146f43bcd88a8e3bf34f22724ad0771a68670a029b849676fc |
| DFRobot_Mindplus_SimpleList@1.0.0 | 两者 | 3983 | 50a9e793548676ee72398a331327d08b6955e09bab0b20b8bd08d9e1c2c7b3a7 |
| DFRobot_Mindplus_DFString@1.0.0 | 两者 | 1303 | 52585fd29cc6268ed3c340625cb363cb70d5209ab59fde0cdf6df9af62890cbd |
| DFRobot_Mindplus_IRremote@1.0.0 | 两者 | 9148 | 688632da8c366a26efc91465dfdc26df5e541de1d35a838a378696366c794ede |
| DFRobot_Mindplus_MPython@1.0.1 | FireE | 11644 | 8c720197312957b1bb651ff3de56dac79183a09e11984927b4241f03c1f76e7b |
| DFRobot_Mindplus_NeoPixel@1.0.1 | FireE | 21277 | 3b5dfaddba33d6463690a2257716f6e1a6d040114d190385522b37711f1dc6e4 |
| DFRobot_Mindplus_SSD1306@1.0.2 | FireE | 12914 | 355c5edf4270e8cb891a6fb377464a00e3802fb5bf59104afa754a5503669227 |
| DFRobot_MPython_Font@1.0.0 | FireE | 94821 | b786b07a5de519adcd9fd5ab2e023ea5ed5a5b4bccd21abf914eb7e80f3b225e |
| DFRobot_Mindplus_ASCIIfont@1.0.0 | FireE | 1913 | e3ed2df06ca624d9772cd05fafeff840f3bd716d89b4f4c6c87be33e0c347b0f |
| DFRobot_Mindplus_CHfont@1.0.0 | FireE | 1461 | 67a2ee1b32d9f04ea99deb5eeb05895a43089fe507c9dadb55316000cdbf3fb1 |

这些是当前**网页**索引中的工具版本/字节身份，不是桌面SDK中的AVR1.6.20缓存，也不是旧.15官方AVR1.8.6或ESP32@2.0.17；不能借那些历史成功编译覆盖本计划验收。FireE的host目标不换成近似ESP32，精确保留原mindplus:esp32:fireBeetleEsp32E与菜单。

## 9. 冻结与必要验收建议

建议主控冻结上面纯包边界、固定host策略、完整库依赖闭包、Uno空fqbn规范化、固定索引直接落盘及不主动update-index、snapshot/unknown/票据规则。mirror精确policy由root按已部署的两个索引和本批归档补入 Native，不将该包变成新来源服务。

实施后必要软件 gate 用真实客户端/真实桥、假CLI/供应状态和隔离文件验证：精确argv/sketch/config；只warm当前host和传递依赖；重复库版本冲突；资源树未知不省略；late-edit/板菜单/实例/端口改变；lost response原key对账；unknown不后续compile/upload；取消只收口本次操作；缓存/旧输出不伪ready。不得先跑所有534下载来掩盖计划遗漏。

随后由主控授权真实供应/CLI隔离 gate：Uno、FireE两个不同core闭包各自先warm，再精确 install/同源生成程序compile，记录默认index/sidecar/真实网络及热复用，确认已选择host和原版本；实体upload另需用户硬件条件。本轮未执行这些 gate，暂不标工具链ready、全部23板支持或全量目标完成。
