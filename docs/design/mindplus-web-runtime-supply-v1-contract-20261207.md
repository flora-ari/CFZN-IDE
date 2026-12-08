# IDE 网页工具链资源供应 v1（主控冻结）

批准 runtime-asset-supply-proposal 的固定来源镜像方案，产品落点为新 `packages/mindplus-web-supply/` 和 `apps/api/src/mindplus-assets/`。本方案只持久供应已锁 SDK／库归档与派生索引，服务器不解包 SDK、不编译、不运行用户代码，Link 继续轻量桥接。静态 catalog/resources 原冻结字节保持。

## 固定数据与公开地址

生产 origin 固定 `https://ide.xiaodaiyang.top`；归档公开地址 `/runtime-assets/mindplus/web/<sha256>/<encodeURIComponent(archiveFileName)>`。两个派生索引使用相同格式及其自身新 SHA，文件名分别 `package_mindplus_index.json`、`library_index.json`。受审对象映射以 proposal 中两个 raw index 的固定 SHA 和实际 677 引用／534 归档为源，逐项校源 pointer／url／checksum／size／filename，并保留原 raw 字节。派生索引仅替换归档记录的 url；所有其它值、类型、版本、host、依赖严格深等。build --check 确定性，不对源 JSON 回写。

新 supply 包保存自包含 raw、规范 map、派生 indexes、provenance 与纯构造工具，不从 .runtime 取生产输入。map 字节自身有 SHA；不能以自引用设计计算同一文件身份。未知 SHA／filename 组合在外网请求前拒绝；请求不接收 URL、路径、命令或任意 index。

## API 与冷／热缓存

API 全部位于 `/api/v1/mindplus-assets`：

- `GET /content/:sha256/:fileName`、`HEAD`：仅提供已锁派生索引或完整校验后的归档。归档 missing 时不自动下载，返回 409 `MINDPLUS_ASSET_NOT_READY`；调用方先显式 prepare。对 ready 内容支持单 Range、If-Range、If-None-Match、ETag、Content-Length、immutable；未知资源 404，错误一律 no-store。不能将部分 body 发布为正式对象。
- `POST /objects/:sha256/prepare`：严格空 JSON 对象，202 返回该固定对象状态。相同 SHA 合并为同一个任务；已经 ready 则 200 原状态，不再次联网。failed 后显式 POST 才重试；原错误记录可保留。只针对归档，不对静态索引发下载。
- `GET /objects/:sha256/status`：只读 200 状态，不下载、不续任务、不产生请求记录。

状态为闭合对象 `{sha256,state,sizeBytes,receivedBytes,error}`，state=`missing|queued|downloading|ready|failed`，error 为 null 或 `{code,message}`；size 来固定 map，真实 receivedBytes 单调，ready 等于声明 size。错误与状态只描述资源缓存，不宣称板／模块可运行。没有持久作业 API、进程引擎、登录或 SQL。

生产缓存根由 `IDE_MINDPLUS_ASSET_DIR` 指定，部署固定在 `$BASE/runtime-assets-cache/mindplus-web`；与 release／用户项目目录分开。未配置则资源 content/index 可读，prepare 返回明确不可用，不能把 SDK 写入项目目录。固定 map 的有限对象集合是状态上界；同时最多 2 个真实下载，其余按 SHA 排队去重，不因一个 HTTP 客户端离开而中止其它共享需求。prepare HTTP 只确认入队，浏览器轮询 status 后再让本机 CLI 获取热缓存。项目导入／菜单／普通保存不 prepare。

每任务总时限 6 小时，只有实际新增字节续 5 分钟停滞计时；HTTP 连接或重复 0 字节不得延长。归档最大 1 GiB。流式写 owned 私有 part，累计精确 size／SHA，超 size、截断、错误 SHA、超时均 failed 且正式目标保持。关闭文件并完整核定后同卷原子发布；part 和收据都不能冒充 ready。启动不恢复／自动重放旧下载。仅在自己的 plain cache 路径操作，不跟 symlink／junction；残留可重建 part 在新请求前按 owned 记录处理。

总缓存上限 20 GiB，保留至少 2 GiB 可用空间，按已缓存和活动预留字节原子核容量；满时明确 `MINDPLUS_ASSET_CAPACITY`，不自动删除已发布内容。此数值高于原完整固定集合约 13.97 GB，不要求预下载全量。缓存命中跨新 manager 必须实际核 size／SHA 后才 ready，可对同一实例已核 plain 文件及未变 stat 身份记忆；不能仅凭 receipt 宣称摘要正确。

来源 URL 只来自 map 的精确已锁 HTTPS URLs；不得接受请求 URL 或泛代理全域。重定向默认拒绝；若真实源出现固定 CDN 重定向，先提交目标证据再扩精确来源，不能静默放开。下载器可注入测试 transport，生产仍强制锁定校验。GET 热内容客户端断线只关闭自己的发送流，不改变 shared cache。

## 编排、部署与验收

IDE 根据精确板版本／host／模块依赖构造闭包，先 prepare 并等资源 ready，CLI 使用派生索引安装当前所需工具，不下载全部 534 对象。metadata 与 SDK 缓存状态分开。原 CLI 对签名 sidecar／默认 index 的真实行为仍须隔离实测；不能伪造签名或把静态索引关联当实际安装已通过。

root 单独修改 Nginx 窄 `/runtime-assets/mindplus/web/` 前缀映射到上述 content handler，并配置持久根／systemd 环境；其它 runtime-assets 路由保持。API handler 不单独 listen，不启停用户服务。先交 source 与定向：两个 raw 保全、677/534 对应及仅 url 差异、并发去重／错 SHA／截断／超 size／停滞／重建校验／Range／HEAD／conditional，使用 fake 下载且零 SDK 网络。之后 root 安排一项小真实归档和热缓存验证。不得从本地 Mind+ 目录或历史 QA 缓存假称生产冷下载。
