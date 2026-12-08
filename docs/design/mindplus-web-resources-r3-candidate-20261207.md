# 原封面资源 R3 离线候选交付

候选位置 `.runtime/qa/mindplus-web-resources-r3/package`，未覆盖活动 R2。新 catalog 为 **`1809898196feb46b2ecd94838ff2d8d6fcec14b42941940309f9f973a074cc0c`**，932,910 B。

## 代码与历史保持

`source-lock.json` 仍为 R2 原字节，SHA `3ba0a3f57a0917f70d39f39916ee62c2fae2d663a4cadf65045491863fbeff0a`，523 code-pinned／536 descriptor-only 不变。523 封面关联独立置于 `asset-lock.json`，绑定 mode/kind/full resourceId/configSHA/原 cover/精确 ObjectRef 和原尺寸。不会把图片更新算作代码版本变化。

`createCatalog(lock,reader,assetLock?)` 缺省重建 R1 `4d6f8c0f…00b52` 与 R2 `7590e2f5…ecb79b` 原字节；R3 build/verify 显式读取第三参数。三代 catalog 都保存在候选内。R1 history 保持，`history/r2/` 另保存本次改变的 producer/schema/build/verify/README 以及原 R2 manifests/freezes 原字节。

全部 1059 个 PackageEntry 逐项比较，只有 523 个 cover 从 null 变为精确图片 Ref；其它字段、523 原 config/main、raw、filters、core/library 及 native 投影全部保持。其余 536 项仍 null cover，packageTree 始终 null，abiReview 始终 unreviewed。

## 媒体、来源与预算

417 张唯一原图／70,324,043 B，承载 523 原来源关联。全部原字节已复制到候选 `objects/<SHA>/asset.png|asset.jpg`，逐图片 size/SHA、实际 PNG/JPEG magic、PNG IHDR/JPEG SOF 尺寸均与采集证据匹配。11 个 .png／HTTP image/png 来源的实际 JPEG 保留原 body、原 URL、冲突证据，供应真实 `image/jpeg`／`asset.jpg`，不转码、压缩或改图。

asset lock 校验要求原 R2 code lock 身份、config SHA/原 cover、完整 mode/kind/resourceId、同资源目录的规范相对 URL；重复／漏项、借用另一版本封面、遍历／绝对源、错误 body SHA/type/dimensions 均拒绝。`readJson` 仍仅接受 JSON，新增图片类型不会进入源码解析通道。

| 预算 | 当前值 | 冻结上限 |
| --- | ---: | ---: |
| code/JSON unique | 38,917,775 B | 96 MiB |
| image unique | 70,324,043 B | 128 MiB |
| aggregate | 109,241,818 B | 192 MiB |
| catalog index | 932,910 B | 8 MiB |
| 单对象最大 body | 7,568,860 B | 8 MiB |

当前 1595 refs／1485 unique objects；无 orphan objects。没有扩大工程文件、Native 下载或 SDK 缓存限额。

## 定向检查

16 项测试通过，0 fail/skip；`build.mjs --check`、`verify.mjs`、`append-r2.mjs` 均通过。覆盖 R1/R2 byte-exact、R2 lock 原字节、全 1059 条仅 cover 增量、523 来源关联、417 body 与实际类型/尺寸、11 MIME 冲突、负面身份/URL/路径/type/尺寸/缺失/重复/预算与 JSON-only 读取。活动 R2 的 1096 冻结文件逐 SHA 保持。

源码及元数据构造全部自包含，不访问研究目录；`provenance/r3/` 中的历史 localFile 是采集来源记录，生产构造只读候选 objects。未进行新的 HTTP、源码执行、图片重编码、GUI/像素完整解码、SDK、实体端口或部署操作。

## 冻结与精确增量

| 文件 | SHA-256 |
| --- | --- |
| asset-lock.json | `9371f2381524a5408344a16ead0bef8c900deb39e7aeee1c17d5fcc1dbd3d106` |
| source-freeze.json，1531 文件 | `e9451b8047c68d9569dec9048d97cc9a130a82c900fbf3b55d82bb41a9277334` |
| verification.json | `cdcca64ae3d7f5ca17a8306b8f5416578ff6565420f2cfb91022e33886d48249` |
| `.runtime/qa/mindplus-web-resources-r3/delta.json` | `a6d6bb26e38b2ea190c784f9341a35cd8d11fb7d7ee75397b95a5c8abe09fc98` |

delta 逐项列 523 cover 绑定、417 新对象文件及 6 个改变的原路径；source-lock 不在改变清单中。候选 source-freeze/verification 自身按原规则排除在本级 files 外，历史原字节记录纳入新冻结。

候选等待 root 提升及固定 reader 的媒体类型/nullable cover/catalog SHA 接续；本分支未改 ABI、前端、UI、public/dist、供应 API15 或原 CLI。封面供应不表示模块定义、生成、运行或硬件支持已闭合。
