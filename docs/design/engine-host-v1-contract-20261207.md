# EngineHost v1 实施契约（主控冻结）

2026-12-07，CCraft Link 主控交 IDE 主控审定。**协议/限额/事务已由 IDE 主控批准实施；产品验证与生产资源发布尚未完成。** 本文具体化 IDE 的 B 草案；与 C1 完整文档保存实现独立，不改原 VM。首个 runtime 改为当前真实 Arduino CLI 五 Profile 的多文件构建，替代上一份调查中“首批原 builder”建议。原 Mind+ builder、其它 MCU、MicroPython、固件与远程 SSH 均不是 v1 能力。

## 1. 固定范围、发现与鉴权

basePath 固定 `/api/v1/hardware/engine/v1`。客户端在 Link health 身份校验成功后，GET 新 `/capabilities`，不要求旧 capabilities 增加字段。404 仅表示旧 Link 未提供此 API；可以继续旧功能，不能把多文件任务偷偷降为单 code。网络失败/401/403/错误 schema 不按404处理。探测结果绑定 **Link health instanceId**，不是 SerialManager 自身不同的 instanceId。换实例清空客户端 token、能力快照与 pending 提交；旧未知任务不能自动重提。

所有新路由要求现 loopback Host、现精确允许 Origin（无 Origin 或不在名单均403），不使用通配 CORS。POST `/clients` 为 `{}`，返回32随机字节的小写64位hex token；服务只保留其SHA，绑定精确Origin和Link instanceId。token与旧串口token互不通用，仅页面内存持有，不入URL/文档/日志/用户项目。其余新路由除 capabilities 外必须有 `X-CCraft-Engine-Token`。校验方式沿现串口模式，不能直接复用/暴露串口 client 对象。

最多64客户端，token空闲30分钟到期，鉴权成功刷新计时；活跃作业持有的token不因网页隐藏而过期，终态后30分钟无请求才到期。换实例立即失效。v1不提供跨token接管/恢复密钥：刷新页面丢token后，不能猜jobId重得权限或自动重跑。**新执行能力上线前必须提供Link本机窗口的“停止当前引擎任务”入口**：不依赖网页token，通过本产品原生窗口到其拥有服务的私有IPC查询/取消，进入同一任务状态机与进程树停止流程；只显示任务ID、运行时、开始时间、状态，不回显源码/token或提供任意命令。该入口目前尚未实现，是v1实施验收前置，不能“后续再做”却先放出不可停止的python-run。不得以无鉴权HTTP取消端点代替私有IPC；网页无token后仅引导用户使用Link窗口停止，不获得另一客户端stdin/日志权限。客户端断连本身不是取消作业。

只允许下表路由；未知字段/操作拒绝。所有响应 `Cache-Control:no-store`。JSON错误沿 `{error:{code,message,details?}}`，不返回秘密环境变量或任意文件内容。

| 路由 | 请求/返回 | 语义 |
| --- | --- | --- |
| GET `/capabilities` | `Capabilities` | 只读，无安装/执行 |
| POST `/clients` | `{}` → 201 `{clientToken,instanceId,idleTtlMs:1800000}` | 仅签发本namespace token |
| POST `/runtimes/:id/prepare` | `{requestId,runtimeVersion,resourceManifestSha256}` →202 `{job}` | 用户明确准备资源；和执行共用任务/所有权；不运行用户源码 |
| POST `/jobs` | application/zip，`X-CCraft-Request-Id`、token →202 `{job}` | 明确点击运行/编译后提交；header requestId须等work.json |
| GET `/requests/:requestId` | `{requestId,submissionSha256,job}` | token内对账；未知404，不触发任务 |
| GET `/jobs/:id?afterLog=N` | `{job,log:{items,firstLog,nextLog,truncated}}` | afterLog必填非负安全整数；只读不确认RX/不运行 |
| POST `/jobs/:id/input` | `{sequence,dataBase64}` →200 `{sequence,sizeBytes}` | 仅python-run、interactive=true且running；受控stdin，不是命令执行API |
| POST `/jobs/:id/cancel` | `{}` →200 `{job}` | 重复取消幂等；真正退出前cancelling/占用 |

新 jobs 的有界流式ZIP解析仅对此精确POST注册；旧JSON parser/7MiB限制/CORS规则不放宽成泛型文件入口。ZIP请求从首字节起60秒总期限，15秒无字节期限，超限413/408，不启动用户代码。

## 2. 精确能力 schema

所有对象闭合字段，未写 `?` 必须存在；数组无重复。Sha为64位小写hex；UUID为规范小写UUID；数值为安全整数。schemaVersion未知即拒绝。URI下列id/version不是随意路径。

```ts
type RuntimeId = 'ccraft-arduino-cli-win-x64-v1' | 'mindplus-python385-win-x64-v1';
type Operation = 'cpp-build' | 'python-run' | 'runtime-prepare';
type ResourceState = 'missing' | 'preparing' | 'ready' | 'failed' | 'unavailable';
type Reason = { code: string; message: string };
type Limits = {
  compressedBytes: number; expandedBytes: number; maxFiles: number;
  singleFileBytes: number; sourceFileBytes: number; sourceTotalBytes: number;
  manifestBytes: number; maxPathBytes: number; maxDependencies: number;
  executionMs: number;
};
type Profile = {
  id: string; deviceId: string; fqbn: string; coreVersion: string | null;
  identitySha256: string | null; state: ResourceState; reason: Reason | null;
};
type Runtime = {
  id: RuntimeId; version: string; os: 'win32'; arch: 'x64';
  state: ResourceState; reason: Reason | null;
  resourceManifestSha256: string; operations: ('cpp-build' | 'python-run')[];
  executionModel: 'fixed-toolchain' | 'trusted-local-user-code';
  interactive: boolean; limits: Limits;
  profiles: Profile[]; dependencies: CatalogDependency[];
};
type CatalogDependency = {
  id: string; version: string; sha256: string;
  kind: 'library' | 'runtime-module'; runtimeId: RuntimeId;
};
type Capabilities = {
  schemaVersion: 1; product: 'ccraft-link'; protocolVersion: 1;
  instanceId: string; catalogSha256: string;
  runtimes: Runtime[];
  policy: {
    maxClients: 64; clientIdleTtlMs: 1800000; maxActiveJobs: 1;
    maxAcceptedRequestsPerClient: 128; requestHistoryMs: 86400000;
    terminalRetentionMs: 86400000; resourcePrepareMs: 21600000;
    resourceIdleMs: 300000; cancelGraceMs: 3000;
    forceExitWaitMs: 10000; maxLogBytes: 8388608;
    maxLogChunkBytes: 8192; maxLogPageBytes: 65536;
    maxInputBytes: 65536; maxPendingInputBytes: 262144;
    operatorStop: 'native-link-ui';
  };
};
```

runtime存在不等于ready：资源缺失为missing，环境/平台不支持为unavailable，实际校验失败为failed；reason=null只用于ready/preparing。Python profiles=[]；C++ profiles恰为旧五Profile（uno-avr、esp32s3-default、aijite-esp32s3-default、esp32-4mb-dio、firebeetle-esp32e-4mb），取真实配置/FQBN/工具身份，不从原 Mind+ boards表新增。C++ runtime ready表示CLI/适配资源具备，不表示五profile全部ready；具体构建必须目标profile ready。无绑定coreVersion/identity=null，不编造版本。runtimeVersion首版固定 `1.0.0`；目录/工具变化不能保持同manifest摘要冒充原版本。

capabilities返回服务内已验证状态；不因GET调用未知EXE、编译、准备资源或联网。资源验证在启动的产品自身检查流程/明确prepare中进行，执行前重新核关键文件身份。实际资源catalog的摘要必须由实现/打包阶段生成并冻结，目前不得以占位摘要部署。

## 3. 输入工作包与限制

```ts
type WorkFile = { path: string; entry: string; sizeBytes: number; sha256: string };
type Dependency =
 | { source:'catalog'; id:string; version:string; sha256:string; kind:'library'|'runtime-module' }
 | { source:'bundle'; id:string; version:string|null; sha256:string;
     kind:'library'|'runtime-module'; rootPath:string };
type WorkBase = {
 schemaVersion:1; requestId:string; instanceId:string;
 documentSnapshotSha256:string; pageId:'page0'|'page1'|'page2'|'project';
 engine:{id:string;version:string;definitionSetSha256:string};
 runtimeId:RuntimeId; runtimeVersion:'1.0.0'; resourceManifestSha256:string;
 dependencies:Dependency[]; files:WorkFile[];
};
type Work = WorkBase & (
 {operation:'cpp-build';runtimeId:'ccraft-arduino-cli-win-x64-v1';
  deviceId:string;profileId:string;profileIdentitySha256:string;entryFile:'sketch/sketch.ino'}
 | {operation:'python-run';runtimeId:'mindplus-python385-win-x64-v1';
    entryFile:string;interactive:boolean}
);
```

根work.json≤262144 B、UTF-8无BOM、拒绝重复JSON键/未知字段；工作包没有commands/argv/env/pip/URL/宿主路径。ZIP除work.json、唯一content/<sha256>实体与对应目录外不得有额外成员。每个File.entry恰为content/自身SHA，同内容可共享，实际展开总量仍计每个实体，部署工作区逻辑副本总量另计同上expandedBytes。entryFile必须存在、角色为源码。WorkFile不列work.json自身。

| 固定限制 | C++ | Python |
| --- | ---: | ---: |
| 压缩包/实际展开与工作区逻辑文件总量 | 16MiB /32MiB | 32MiB /64MiB |
| 最大逻辑文件/唯一content文件 | 1024/1024 | 2048/2048 |
| 单文件/单源码/源码合计 | 4MiB/1MiB/8MiB | 16MiB/4MiB/16MiB |
| executionMs（用户进程开始至真实退出） | 600000 | 1800000 |
| 依赖数/路径UTF-8上限 | 64/240 B | 64/240 B |

caps limits必须逐项反映上述值；prepare时限独立6小时，5分钟无真实下载/解包进展失败，不拿旧prepare结果充ready。Python执行30分钟后进入同取消流程；交互等待也计时，前端显示真实剩余期限，不默认无期限后台运行。**这是首版限时运行边界，不是Mind+长时间运行的完整等价复现**：超过30分钟的监测、常驻服务器、长训练等任务在v1不承诺支持；若用户目标需要它们，应由主控另冻结可续租/本机长期运行契约，不能在实现里静默延长或将网页活跃等同无限续期。即使30分钟会自动停止，丢token后的本机停止入口仍必须可达。

逻辑路径为严格合法UTF-8的相对POSIX路径，允许中文模块、目录和文件名，单路径仍≤240 UTF-8字节。逐段拒绝`.`/`..`/空段、绝对盘符、反斜杠、冒号、控制字符、NUL和Windows禁用字符`<>"|?*`；拒绝Windows保留设备名（包括带扩展名形式）、结尾点空格及目标平台大小写冲突。使用NFC后的路径作唯一性键，保留原合法路径字节用于文件名/入口/import及内容树摘要；不自动把NFD改名为NFC，不转拼音、不替换字符。两个原名经NFC或Windows比较等价则明确冲突，不能合并/覆盖。`entryFile`、依赖rootPath均精确指向文件表原路径；真实content/<sha256>条目仍是ASCII哈希。无软硬链接/重解析/加密ZIP/多磁盘，校验CRC/声明大小/实际展开量/每文件SHA。嵌套ZIP可作为Python数据文件，但不递归解包/执行安装器。

v1的固定C++入口`sketch/sketch.ino`是内部配方要求，辅助源码/库内文件沿同一UTF-8规则保留。某编译器/库发现器若对特定Unicode库根/包含路径有实际限制，须针对该Profile/工具返回具体错误并在兼容性表记载，不能由工作包文件层一概拒绝中文或偷偷改名。未实测这些特例，不声称原GCC/CLI对所有Unicode路径已兼容。

C++仅接收sketch/下`.ino/.c/.cpp/.h/.hpp/.S/.s/.json/.txt/.csv`，以及libraries/<dependency-id>/同类源码和library.properties；入口固定sketch/sketch.ino，CLI工作目录的basename固定sketch，保持原产物名。可有多个辅助.ino和子目录源码；板core/variant、flags、链接脚本由受控runtime选择，不接受包内platform.txt、platform.local.txt、boards.txt、预编译.a/.o或可执行脚本。生成器若需不支持输入，提交前明确不可执行，不静默删文件。

Python入口须`.py`，源码/模块为`.py`；资源允许`.txt/.json/.csv/.xml/.yaml/.yml/.png/.jpg/.jpeg/.gif/.wav/.mp3/.bin/.dat/.zip`。不接收.exe/.dll/.pyd/.so/.bat/.cmd/.ps1/.pyc/.pth等本机加载/启动文件。此文件表限制不构成OS沙箱：用户源码仍能通过已安装Python访问本机功能。运行模型明确为本机受信用户点击运行，不能把导入包的来源标签当运行授权。

catalog依赖必须精确匹配本runtime发布清单；bundle依赖rootPath必须对应同包文件子树，内容摘要为UTF-8原路径字节排序的紧凑JSON `[[relativePath,sha256,sizeBytes],...]` 的SHA，路径相对于该root，无空包/跨root别名。C++ bundle仅源码库；Python bundle仅源码模块/资源。依赖解析不执行其安装钩子，不下载未知pip包；同名catalog/bundle依赖或模块路径冲突拒绝，不靠搜索顺序偷偷覆盖。

`engine.id/version/definitionSetSha256`仅是生成来源：id/version为非空、无控制字符的UTF-8字符串，各≤256 B；definitionSetSha256按64位小写hex检查。服务记录它们与输入摘要，**不以生成器SHA白名单决定用户C++/Python源码能否执行，也不因其未知而自动下载、安装或授予权限**。手动源码可使用如`engine.id='manual-source'`，由前端提供其来源标识；Host实际编译/运行已捕获源码，不执行网页engine JS，所以补积木/更新生成语义不要求重打Link包。真正必须可信匹配的是runtime工具、目标Profile、catalog依赖和宿主适配。若未来Host确需执行代码转换插件，另设固定pluginId/version/SHA白名单，不借此来源字段隐式加载插件。

## 4. 任务、幂等、日志与输入

Job为闭合对象：

```ts
type Job = {
 id:string; requestId:string; instanceId:string; operation:Operation;
 runtimeId:RuntimeId; runtimeVersion:'1.0.0'; resourceManifestSha256:string;
 submissionSha256:string; inputSha256:string|null;
 state:'accepted'|'running'|'cancelling'|'succeeded'|'failed'|'cancelled';
 phase:'validating'|'preparing'|'compiling'|'running'|'stopping'|'complete';
 createdAt:string; startedAt:string|null; finishedAt:string|null;
 deviceId:string|null; profileId:string|null; profileIdentitySha256:string|null;
 buildId:string|null; exitCode:number|null;
 error:{code:string;message:string}|null; nextInputSequence:number;
 progress:{downloadedBytes:number;totalBytes:number|null}|null;
 artifacts:{name:string;sizeBytes:number;sha256:string}[];
};
type LogItem={index:number;stream:'stdout'|'stderr'|'system';text:string};
```

时间ISO8601 UTC毫秒；job/submission id不含路径或token。phase完整而state未终态时仍占用。buildId仅成功cpp-build可非null；失败无可上传构建；exitCode记录真实主进程退出，强杀无正常码则null，不能强填0。artifacts仅固定构建产物清单；v1不开放任意运行输出文件下载。runtime-prepare无用户inputSha/profile/buildId，progress用于真实下载，不能以100%下载等同准备成功。

`inputSha256`为规范work.json字节（递归对象键UTF-8排序、数组保留顺序、紧凑JSON/UTF-8）的SHA；它包含所有文件摘要、文档/页/引擎/依赖/profile身份，不含原ZIP时间戳。`submissionSha256`始终为实际完整请求字节SHA；prepare则为同规则JSON请求摘要。二者职责不互换。

幂等键为(Origin,instanceId,tokenHash,requestId)，24小时/客户端最多128已受理请求，最多512全局记录；满额429，不提前删去窗口内记录释放容量。同键同submission返回同job；同键不同字节409 ENGINE_REQUEST_CONFLICT。ZIP header与work.requestId不符400。前端保留同一ZIP字节，不因重打ZIP时间戳变更或丢响应生成新requestId。

先完成有界校验/幂等查重，再同步预留统一所有权；无队列，已有不同作业/冲突则409 HARDWARE_BUSY。只有任务记录、请求摘要、作业目录元数据以临时文件+原子rename持久化成功才返回202，并且任何用户代码进程只在此后启动。受理过程中响应丢失可GET requests对账；未返回202且磁盘失败不启动进程。启动前失败也须有真实job终态供对账。

终态和结果/日志24小时保留；本实例有效token可查，过期404 ENGINE_JOB_NOT_FOUND。服务重启生成新instance，旧token不可用、旧任务不重跑；保留本机诊断文件，非终态旧记录标中断待核，不当作成功。进程树存活情况未确认时禁止新执行租约，直至旧Job Object终止确认；不得靠PID重用判断。

日志逐条单调index，不重置；UTF-8每条≤8192 B，单次≤65536 B，index初始0，afterLog表示下一条。最多8MiB文本保留，输出超过后删除最旧已持久化段并推进firstLog；truncated=(afterLog<firstLog)，nextLog为本次返回下一条（空时为max(afterLog,firstLog)，不得大于服务尾部）。afterLog>尾部400；丢失部分由truncated明确说明，不能伪造完整日志。持久化覆盖job.json、request.json和分段JSONL，逐条输出先入串行写队列，最迟250ms刷盘；202/终态/取消应答前对应元数据原子持久化。磁盘失败进入stopping并停止进程，不静默继续不可对账的作业。取消/错误不回显token、完整env或SSH凭据；stdout/stderr可能含用户输出，仅该client可读。

Python采用固定解释器 `python.exe -I -B -u -X utf8 <catalog固定bootstrap.py> <校验后的entry绝对路径>`，cwd为作业workspace；`-B`避免正常运行写入pyc改变固定环境摘要；`-X utf8`保证Windows pipe中文按UTF-8输出，不依赖GBK locale。bootstrap及其SHA在资源manifest中固定，由它显式加入该工作区源码目录与受控依赖根并运行入口。此处内部生成的一个入口参数不对客户端开放自由argv；不继承PYTHONPATH/PYTHONHOME、不启shell或自由env。`interactive=true`只允许向其stdin写字节，不开启cmd/PowerShell/SSH。sequence从1严格递增，同序号同字节hash重试返回原结果，不重复写；不同字节409；future/已过保留序号409。保留本job全部≤1024次写入摘要/结果，超出429；每次≤64KiB，排队累计≤256KiB；写入10秒超时后进入取消，不以超时再自动重发字节。interactive=false直接关闭stdin，不等待输入。PTY不作为首版必需能力，原交互包依赖PTY的行为须在运行时验收，不能把pipe兼容所有交互库写成已完成。

## 5. 共享所有权、取消和真实 buildId

一个服务中的EngineHost、HardwareExecutor、SerialManager和ToolchainManager使用**同一个 HardwareOwnership 对象**。不新增独立HTTP服务或第二套串口管理。全局同一时刻最多一个原CLI/prepare/新engine任务；旧串口接收稳定open可与新C++纯编译共存，连接/写事务仍互斥。新Python run按保守策略必须所有受控串口空闲，409返回具体冲突，服务不代关别的客户端会话。用户点击运行后的网页可沿已有流程释放自己终端，结束再恢复；GET/导入/切页不关闭终端。

Python受信模型不能阻止用户代码绕过CCraft直接访问OS串口；统一租约仅保证产品端点不会同时抢占，不宣称限制外部进程/用户代码系统调用。v1不为Python自动提供板端连接/烧录桥，不替用户把pyserial当第二套设备协议。需要设备部署的页面等待后续明确适配。

Windows：产品创建带 KILL_ON_JOB_CLOSE 的 Job Object，将子进程挂入后再恢复执行，子进程不允许breakaway。C++ CLI及其编译器/工具子进程、Python与其派生进程都在同一拥有树。主进程正常退出但树内有子进程时，清理树后才终态；Python不能借启动后台子进程逃出作业生命周期。

取消在原子记录中先置cancelling/phase=stopping。先按适配器停止（关闭stdin/支持时中断），**3秒**宽限后TerminateJobObject；再等**10秒**确认进程树已退出及输出/文件句柄清理。确认失败保留cancelling与占用，error=ENGINE_TERMINATION_UNCONFIRMED，不对外报cancelled/释放端口。执行超时走同流程，确认退出后failed/ENGINE_TIMEOUT；用户明确取消确认后cancelled。并发自然退出与取消以持久化终态先到者为准，不把已成功结果改成取消。服务退出同样清理，不能只杀上层pid。上述是实施要求，尚未实测原程序。

多文件C++通过**现执行器内部新增受控 bundle-build 方法**创建真实RecordJob，复用当前ReadyProfile、runner、受控库准备、产物核验/保留、工具identity与原上传逻辑。EngineHost持有的build租约传入该内部方法并转移一次，不能再beginCli导致自锁，也不能在构建期间提前释放。该入口不公开任意磁盘路径，参数来自已验证作业文件表；将sketch文件实际写入RecordJob.sketchPath，现CLI产物命名sketch.ino.*不变。

legacy record.job.kind='build'，sourceHash仍为实际入口sketch.ino字节SHA；完整inputSha/runtime/文件集额外保存在新engine sidecar及构建内部身份中，不能改旧sourceHash含义。新包不借旧MODULE_IDS六项过滤器声明全量积木能力；legacy record.moduleIds只记录它确实认识的旧内置模块集合，其余依赖身份在sidecar记录，绝不把未知ID硬塞过旧校验。实际buildId只有原executor记录成功且完整产物/身份校验完成后才交付。

`POST /uploads {buildId,portId}` 保持原请求/响应，仍从同一个executor.requireJob获取真实保留构建，校验工具/profile/产物及端口、正常占用/释放。旧上传不能接收engine伪造的成功记录。engine job取消通过内部对象作用同一build记录，旧job的read/cancel仍具有既有语义；new cpp构建若被旧cancel取消，两边都反映同一真实终态。鉴于旧API原本无engine token，不声称其具备新客户端私有job隔离；保护级别不在此次偷偷改变。前端以inputSha判断项目快照过期，不能仅旧sourceHash相等就上传已变化的辅助文件。

## 6. 资源准备、来源与缓存

第一runtime复用 .15 当前受控 Arduino CLI 和五Profile配置：CLI SHA `71ae87ece65f9448a1a5fcd5db3ee321877548699124440765eaa6258716e425`，既有 catalog SHA `fc361a0daf44cf33c5b5fbc1c9b1e556a97aedc39f86f989082e46bc5a89b75e` 及 .15 官方分发/完整性机制保持。新适配代码/多文件规则独立manifest；未ready profile用户沿既有 toolchains prepare，不能new runtime prepare默认装全五板。runtime prepare只准备该runtime共享适配资源；capabilities各profile继续真实状态。

Python生产采用**自有静态版本资源**，不硬编码D:/Mind+：准备阶段从本地取已给原ZIP用于审定/隔离测试；发布阶段原封冻结该ZIP及根/第三方LICENSE和出处manifest，上传到用户既有域名的独立持久目录候选 `/runtime-assets/mindplus/python/3.8.5/win-x64/4e980fa41d930f793c400dbeb7577e65a28138c54c4f8c2c8329b56571d836fe.zip`。它不是某个网页release内部文件，不能随旧网页清理删除。此URL是**待发布目标，不是已存在下载**；主控确认再分发来源/许可和冻结实际manifest、资源URL后才能实施ready，不另用未经验证的公网镜像。

Link随轻量安装包携带受控engine-catalog与SHA锁、Python来源/许可清单及prepare适配，不塞入124766816B环境ZIP。catalog固定候选URL、size=124766816、完整SHA、解包后文件清单SHA、runtimeVersion与license绑定；catalog摘要在编译产物中锁定。下载HTTPS精确host名单，不跟随到任意host；最多3次有界重试1s/3s/10s，网络停滞5分钟、总6小时。临时.part在产品cache下，完整大小/SHA成功才原子晋升archive。v1不承诺HTTP断点续传，只有完整同SHA缓存可复用，不拿半包或仅同名目录冒充命中。

解包只到 `<LinkData>/engines/.staging/<jobId>`，先核ZIP条目安全/总展开上限**512MiB**/最大20000项与生产冻结文件清单；原环境内部.pyd/.pth等是catalog资产，不是用户工作包可执行许可。校验python.exe/python38.dll、stdlib、受控依赖与全部manifest文件后，同卷原子晋升 `<LinkData>/engines/mindplus-python385-win-x64-v1/1.0.0/<resourceManifestSha>`，最后原子写receipt。环境prepare取消/失败保留诊断，未提交staging绝不ready，不破坏旧ready环境。

本轮只读中央目录算定该64位ZIP的声明展开总量为 **339960264 B**、10589项，最大条目cv2.pyd为70563840 B，符合512MiB/20000项候选限额；这不是已经实际解包计数通过。实施时仍逐字节累计与CRC/SHA复核，不能信中央目录就跳过文件。重复prepare且文件/receipt/catalog一致时重验后复用，source/cache/receipt摘要一致才ready；用户改目录、pip改变包会使身份失配，失败而非默许未知升级。生产没有自有资源和文件闭包前，Python state=unavailable/ENGINE_RESOURCE_NOT_PUBLISHED，不能mock ready。

v1不允许import自动prepare、运行自动pip、任意Python版本下载、远程SSH或固件安装。准备动作本身有幂等job/进度/取消，不复用虚假buildId。所有固件/字体保持下一runtime资源，按板分别设计。

## 7. 冻结与实施验收门槛

本文可先审定协议/数值，资源摘要须在实际包清单形成后补入受控catalog，不能以字符串占位上线。实施验收至少覆盖：严格schema/路径/ZIP预算、相同request重试和断响应对账、token/Origin/实例隔离、真实多文件C++构建→原upload可消费的真实RecordJob（不开串口验证也须检查内部链）、辅助文件改变使快照过期、进程树取消与取消未确认锁、重启不重跑、真实日志截断/磁盘失败、已给Python源的隔离prepare/执行及暖缓存、缺失生产资源时明确不可用。实体上传、各板部署和不在首批的原builder/固件均需另行授权和验收，不能由静态资源数量代替。

本轮仅新增设计文档；无产品/HTTP变更，无源程序执行/下载/SDK安装/串口/固件/用户目录操作。待 IDE 主控统一冻结后，按原分支分工实施。
