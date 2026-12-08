# 网页资源供应 v1 定向验收

本分支按冻结供应合同完成产品实现，供主控统一打包/发布。资源包位于 `packages/mindplus-web-supply/`，API 新模块位于 `apps/api/src/mindplus-assets/`；`apps/api/src/app.ts` 仅增加模块、provider、选项及该命名空间 JSON/no-store 中间件。现有 cases/blocksense 等此前工作保持。

## 固定数据检查

两份原始索引及原 map proposal 以原字节自包含保存，不依赖 `.runtime` 或已安装 Mind+。677 条原 pointer 完整且唯一关联到 534 个归档，声明合计 13,974,269,401 B。构造器独立枚举原树，逐条核 URL/SHA/size/name；仅替换 download record 的 URL，恢复 URL 后两棵原树严格深等（包括字符串/数字类型）。两次构造及 `build.cjs --check` 通过。原冻结 `mindplus-web-resources` 的 962 文件逐 SHA 保持。

| 对象 | SHA-256 | 字节 |
| --- | --- | ---: |
| supply-map.json | d33424ba86dacc9d04a70c91e371304d662f274579515d9bacdfcfbd4ee7e5a9 | 342558 |
| package_mindplus_index.json 派生 | 93d6fdd2e03565f362b16f8a0fa258ba5b63a41127fbb181e45fed6ae8fe1236 | 230595 |
| library_index.json 派生 | 5629ccded4fd82bda7938b0c7e2ce6fc9a47a9d0af7b35608904263531181e36 | 196202 |

原 raw core SHA `ee348d3625650b884cabc6bc8c90ad9e41d78235d5f2124fea8f4eb449eacd1e`，raw library SHA `23de10e08c9361b55a7fdf3725668301ed35f2dac089083edb4fa5620efdab06`。

## 缓存与 API 检查

9 个实际缓存/API 定向测试及 1 个完整目录构造测试通过，0 fail/skip。使用真实文件系统和真实 Nest 随机 loopback listener；下载 transport 注入小型 Response，未访问真实 SDK/库归档。检查包含：

- cold GET/status 零下载、未知 alias/对象先拒绝、严格空 JSON POST、静态索引无需缓存根可读。
- 同 SHA 去重、同时最多 2 下载、热命中零下载、新 manager 重新 size/SHA 验证、同实例 stat 变化失效。
- 错 SHA、截断、超 size、重定向拒绝，失败保留原正式目标；仅显式新 prepare 重试。
- 只有真实新增字节续 idle，重复空 chunk 不能续；独立总时限、原子容量预留、最小可用空间、junction 拒绝。
- 重启不重放，owned part 需记录匹配后才清理，未记录 private 字节保留并计入容量。
- 实际 HTTP HEAD、单 Range/后缀 Range、If-Range、If-None-Match、ETag、416/404/409 no-store。
- 显式生产 supply 包路径可用；缺包返回资源 503，不依赖 QA 输出路径。

首轮实际 HTTP 检查发现 Express 把空 body 归一化成 `{}`，曾错误返回 202；已补原始 JSON byte presence 校验，HTTP 定点复验及后续完整 10 测试通过，未把首轮失败计为通过。最后 receivedBytes 改为实际已收到字节（包括超限失败包），相关 2 项定点通过；私有 owner 元数据纳入容量后，容量定点 1 项通过。

`npm --prefix apps/api run typecheck` 通过。编译仅写 `.runtime/qa/mindplus-web-supply/api-dist`，未覆盖活跃 API dist。独立 node 语法及 build --check 通过。

## 冻结与部署接缝

`packages/mindplus-web-supply/source-freeze.json` 锁 15 产品文件及 2 定向测试，摘要 `534560ca76ed5da71478266db5087dc01639613405198d65cd50cd5a336d8fbe`。机器证据：`tests/evidence/mindplus-web-20261207/supply/verification.json`。完整 package（含 raw、map、indexes、provenance、构造工具及 loader）由主控纳入发布包。

生产明确配置 `IDE_MINDPLUS_SUPPLY_PACKAGE_DIR` 为该包绝对目录，`IDE_MINDPLUS_ASSET_DIR` 为独立持久、服务独占的 plain cache 根。未配置后者时索引可读、归档准备 503。生产固定 2 下载/1GiB单包/20GiB缓存/2GiB保留/6h总限/5min实际字节停滞；无自动淘汰、无服务器解包和编译。单 API 实例拥有缓存；本轮未提供跨进程并发共享缓存协调。

## 未覆盖范围

未进行实际 SDK/库冷下载、CLI 安装、签名 sidecar/默认 index 行为、Nginx/systemd/公网部署、实体板/端口/烧录。以上继续由主控按合同安排，当前通过不表示任何板型或模块可运行。未接旧 EngineHost/B2/Python 功能，未改原 VM/Blockly、现有静态资源包或任何用户服务。

## 独立分支补验（2026-12-07）

独立核freeze SHA534560ca76ed5da71478266db5087dc01639613405198d65cd50cd5a336d8fbe及15产品/2测试摘要一致；只读build --check、构造测试、独立两次construct完整输出与派生文件字节均一致。677/534固定来源对应保持。主控另有539 exactURL policy/递归url-only证据 docs/evidence/mindplus-web-mirror-policy-20261207.json，本分支未冒该次执行。

独立从当前冻结TS编译到.runtime/qa/mindplus-web-supply-independent-20261207/api-dist（不写活动dist），复用9项实际store/Nest测试，均通过；加构造为10项，0skip。Nest随机loopback、自有临时目录/fake下载体，涵盖并发去重/跨manager核验/错误摘要截断超限/空chunk停滞/容量/part所有权/Range HEAD conditional及严格空POST。测试结束监听及连接关闭，进程自然退出，无SDK外网/CLI/物理端口。既有用例已覆盖合同关键风险，未重复造同实现测试。

证据 tests/evidence/mindplus-web-20261207/supply-independent/verification.json；复用驱动 tests/mindplus-web-supply-20261207.cjs与hashes脚本。结论静态构造与假下载软件供应层PASS，不含真实冷下载、CLI签名行为、部署或运行能力。

### 主控来源：真实单归档冷/暖缓存

只读核 docs/evidence/mindplus-web-supply-real-20261207.json：同534560冻结源码、全新自有cache，DFString1.0.0实际固定HTTPS仅1请求200，1303B/SHA52585fd29cc6268ed3c340625cb363cb70d5209ab59fde0cdf6df9af62890cbd，cold528ms由missing至ready且完整字节核定；content读取后新manager warm4ms/0网络。这是主控实际执行，本独立分支未重复网络。只证明此固定源归档与本地缓存链，不证明公网Nginx部署、全部534资源可取或工具链ready；无解包/CLI安装/监听/实体。
