# Mind+ 网页工具链资源：IDE 持久按需镜像提案

2026-12-07。此为主控要求的后续设计，**未实施 API、路由、缓存、索引 URL 改写或部署**；未下载 SDK/固件/库归档，不改已冻结 mindplus-web-resources 包。ABI 最小接缝已另交 `mindplus-web-package-abi-20261207.md`，本提案不阻塞其实施。

## 1. 可行性和已核原索引

原目录/脚本/config/main 的供应与 SDK/库归档供应分开：前者固定 36.66 MB 已冻结；后者应由 IDE 平台持久缓存按需拉取，Link 保持轻量执行桥接。可以对原 Arduino package/library 索引做**仅 url 字段重写**的派生版本，保留原版字节与所有原 checksum/版本/依赖/host/归档名，从而让本机 CLI 通过本站获取确切归档，而非永久直连 Mind+ 源站。

分析输入仍为已锁原文件，不做新 HTTP：

- core index SHA `ee348d3625650b884cabc6bc8c90ad9e41d78235d5f2124fea8f4eb449eacd1e`。
- library index SHA `23de10e08c9361b55a7fdf3725668301ed35f2dac089083edb4fa5620efdab06`。
- 明确复现脚本 `.runtime/mindplus-web-backend-20261207/inspect-native-index.cjs`。
- 固定映射候选 `.runtime/mindplus-web-backend-20261207/native-resource-map-proposal.json`，SHA `7c23529287a40b639512a5c6f9c59cce81a879a0aab2bb4a92404efe89df3e12`。每项带 source index、原 JSON pointer、package/architecture 或 tool/host 或 library 身份；不是 SDK 已缓存清单。

| 原记录 | 数量 | checksum / size 字段 | 归档类型 |
| --- | ---: | --- | --- |
| package.platforms | 26 | 全为 `SHA-256:<64hex>`；size 是正整数字符串 | zip |
| package.tools.systems | 406 | 同上；size 混有正整数字符串/number | zip、tar.gz、tar.xz、tar.bz2 |
| libraries | 245 | 同上；size 为正整数 number | zip |

677 条记录全部有非空安全 basename 的 archiveFileName，url 为 HTTPS、origin 均 `https://resource.mindplus.top`，没有凭据或 fragment；本次未发现同一 URL 声明不同 SHA、同 SHA 声明不同 size 的冲突。**这不证明远端现在每个归档仍可取得或其 body 正确**，实际首次下载还须逐字节核定。

去重为 **534 个 SHA 归档，声明总量 13,974,269,401 B**。最大已声明 tool 是 697,522,467 B（Windows x86_64 的 esp-rv32 2511-df），最大 core 是 175,118,874 B。不能套现 Arduino library 下载器 32 MiB/96 MiB 的内存/ZIP预算，也不应因此改用户项目 128 MiB 上限；这些是不同输入和存储域。

## 2. 固定 map 与派生索引

建议生成独立受审 `supply-map`：

```text
schemaVersion
rawCoreIndexSha256 / rawLibraryIndexSha256
objects[sha256] = { size, fixedSourceUrls[], archiveFileNames[], references[] }
references[] = { sourceIndex, jsonPointer, package-or-library identity, host? }
```

map key 为 SHA，不接受请求中的 URL、目标路径、工具命令或任意 index。相同 body 允许共享缓存，多出处和 archiveFileName 保留 aliases。不存在的 SHA/filename 组合先拒绝，不发外网请求；不能只凭 URL host 正确就允许任意路径下载。

候选 immutable 路径：

`/runtime-assets/mindplus/web/<sha256>/<encodedArchiveFileName>`

此为路由建议，最终由主控冻结。实际文件由已验证 SHA 定位，filename 仅作已声明 alias，不参与任意路径拼接。首次 valid body 成功入库后，网站 release 切换不删除此路径；同一 URL 不会因为以后源站变化而返回不同版本。

派生索引的构造原则：

1. 读取已锁 raw core/library JSON；raw 原对象继续保全，不覆写当前资源包。
2. 按 map 的原 pointer 确认 url/checksum/size/archiveFileName 全匹配，再只替换这些记录的 url 为本站绝对 HTTPS URL。
3. 其它字段 deepEqual；size 原字符串/number 类型、checksum 原文本、host、versions、toolsDependencies、library architectures 都不改。
4. 派生 JSON 重新确定性编码，计算自身新 SHA，并记录 raw SHA、map SHA、public origin 和逐字段 URL diff。域名变更导致派生 SHA 变化是正常新版本，不重用旧不可变 URL。
5. IDE 的工具链计划显式把原 boardsURL/库索引来源绑定到这个派生版本；不改原 config/main 字节，也不把项目里带的任意 boardsURL 升级为受信任计划。

本机仍按原 core/library 索引格式 `core install` / `lib install` 消费；name/version/checksum 不变。下载/安装实际发生在原本机 CLI，服务器不执行编译器、解包 SDK 或运行用户代码。原索引若涉及 CLI 的签名 sidecar/默认 index URL，还需用获批的真实 CLI 隔离验证请求行为；不能假造源签名或把未核 sidecar 当已支持。本轮没有下载 sidecar 或运行 CLI。

## 3. 首次拉取、完整校验与热缓存

最小持久层是固定 map 驱动的只读 object cache：

- 已缓存：按锁定 SHA/size 核状态，交 Nginx 文件发送；支持 GET/HEAD、Content-Length、ETag、Range/If-Range，由缓存完整文件提供，二进制归档关闭额外内容压缩。
- 未缓存：按 SHA 合并同时到达的请求，只拉该对象；source URL 从 map 取得。流式写同一持久卷的私有临时文件，同时累计 size/sha，超声明 size 立即失败。不能整包 Buffer 化，也不能将客户端 Range 直接变成不完整的正式缓存。
- 校验成功：精确 size/SHA 后关闭文件并原子 rename 成正式对象，记录来源；之后才提供 immutable 内容。失败/取消/重启残留始终不算 ready；清理仅属于此 cache 的临时文件，不删除其它 release、项目或用户目录。
- 用户取消一个请求，不误取消其它等待者的共享下载；没有等待者时是否继续缓存、磁盘配额、并发数和回收策略由 root 统一定，不能引入简单“满了就429”的全站限流或全局硬件锁。

首次 GET 在 complete-before-serve 策略下可能较久。现 `/api/` 模板有 120s read timeout，不能只拉长超时就当准备成功：应在 IDE 既有“准备工具链”用户动作中闭合需要的对象状态与错误反馈，或明确 cold GET 等待机制。状态/预准备路由若需要由主控单独冻结；不将软件资源下载挂到设备导入、菜单打开或普通项目保存上。

原归档可能因源站覆写/失效而取不到历史 SHA；应报告这个精确对象不可用，保留计划和原索引，不回退最新 core/库。校验前的部分 body 不向客户端伪装成已验证的 immutable SDK；客户端 CLI 本身也继续按原 checksum 校验。

## 4. 只准备用户当前选择及当前 host 闭包

源索引包含所有 host 的 URL 不意味着全部下载。IDE 先按已选 source board 的 boardConfig.board/version 定位唯一 platform，再按 toolsDependencies 的 packager/name/version 与本机实际 host 定位需要的 tool systems；库按 libraryConfig 和实际已选模块的精确库版本定位。host 名原样保留，不把 x86/x64/ARM 或不同 ESP32 tool ABI 合并。

也可让现本机 CLI 依据派生完整索引自己解析当前 host，服务器仅响应实际请求的已知 SHA，仍是自然按需。IDE 必须保留确切源板、版本、host、map/index SHA 的计划 provenance，不能因服务器有某个 ZIP 就将其它板/固件标 ready。全534对象预下载不是本方案的前置步骤。

工具包内如有 esptool 所需解释器，也只是该已选择 C++ toolchain 的原依赖；不据此恢复 Python 编辑器、EngineHost/B2 或其它暂停产品。

## 5. 现代码可用接缝与实际缺口

**已有持久静态接缝**：`deploy/install-server.sh` 约 469 行的 `location ^~ /runtime-assets/`，alias 指向 `$BASE/runtime-assets/`，限制 GET/HEAD，设置 immutable 缓存；其注释明确跨网站 release 保留。可仅新增 `mindplus/web/` 子域的固定供应，原其它 runtime-assets 不重写。这里是本地部署模板观察，本轮没有 SSH 证明线上目录已存在/可写。

**API 当前无冷缓存服务**：`apps/api/src/app.ts` 为 Nest/Express，globalPrefix api/v1；现项目、自定义模块、案例与 Arduino library 路由中没有上述 SDK miss→fetch→持久 hash object handler。是否在窄 Nginx location 做 miss fallback 到只读 API，或显式准备后仅走现 alias，须主控选定并冻结具体 URI；此提案不擅自加 endpoint。

可复用的实现经验而非直接搬用：

- `arduino-libraries/library-index.ts` 有 size/SHA 元信息解析与有界读取，但当前只接受 downloads.arduino.cc；不能直接塞 Mind+ 镜像 URL，也不能简单取消全域限制。
- `prepare-libraries.ts` 面向每个编译 job 的临时 ZIP 解包与官方库校验，不是共享持久 SDK cache，且其32 MiB单包上限与ZIP逻辑不能用于上述大 tar/tool归档。
- `cases/controller.ts` 有只读二进制 streaming、Content-Length/ETag/摘要检查经验，但源是已有 MinIO 对象；不能用它证明有冷缓存或将私有桶变泛代理。
- PROJECT_DATA_DIR 是项目存储，不应将新下载缓存混入用户项目 quota/revision；沿既有 release 独立 runtime-assets 持久根部署，无需 SQL、登录新接口或服务器编译。

## 6. 主控冻结前仍需决定的最小项

最终 public origin、immutable URI 与 map版本；冷缓存如何触发/查询及超时与取消反馈；独立持久目录权限/容量/并发与临时文件回收；原 CLI 对派生 core/library index 与 host 选择的实际隔离验证。上述均不修改现资源冻结包，也不阻塞浏览器 ABI 定义/生成框架。

验收建议仅限必要证据：raw原字节保持、派生仅url变化、全部677引用均唯一连到534固定对象；fake下载的截断/错SHA/超size/并发/重启/Range负例；一个获批的小库与当前host依赖真实首次缓存+二次本机命中。未经用户另行指令不操作实体串口/固件，不以SDK缓存完成冒充控制器已运行。
