# 案例库与离线导入

接口和公开字段以 `docs/api-contract.md` 顶部“MinIO 案例库与 Explore”为准。四个 GET 路由注册在公共项目 API，游客与账号读取相同案例，不走用户项目 owner 鉴权，也不创建用户项目。硬件本机服务不提供这些路由。

## 运行配置

复用 Maker IDE 的 `IDE_MINIO_ENDPOINT`、`IDE_MINIO_BUCKET`、`IDE_MINIO_ACCESS_KEY`、`IDE_MINIO_SECRET_KEY`，私有桶无需修改策略。新增 `IDE_CASE_LIBRARY_VERSION=<64位小写SHA256>`；该值是索引原始 UTF-8 字节摘要。案例未配置或版本错误不阻止 API 启动，案例接口返回 `503 CASE_LIBRARY_UNAVAILABLE`。不在启动时探测案例桶或读取目录。

每进程第一次请求合并读取该版本的索引，成功后保留元数据快照；失败请求不会变成空目录，下一次重试最早在一秒后。索引最多 8 MiB。索引必须逐项验证固定分类、ID、默认版本、来源、MIME、大小、摘要与严格对象键模板，不能引用用户项目或任意其他对象。切换版本由主控更新配置并正常部署；旧资源请求带旧版本时返回 `409 CASE_CATALOG_CHANGED`。

目录 `Cache-Control: no-cache`、版本 ETag，支持 `If-None-Match`；项目与封面为 `no-store`，项目名使用安全 Content-Disposition。资源读取先核对对象大小，传输有背压，并计算总字节和 SHA256；只保留最后一个流块到校验完成，截断、摘要错误或客户端断开会销毁流。存储内部错误不会出现在公开错误消息中。

Explore 仅筛 `sources.kind=scratch` 且 `collections` 含 `explore` 或 `popular` 的项目；同一条目多集合不重复计数，先分类过滤再按索引顺序分页。指定 Scratch 项目仅有 `specified` 时不进入 Explore。默认 limit=24/offset=0，返回真实 total 和 nextOffset，超出范围为空页。

## 导入工具准备

开发机先执行：

```sh
npm --prefix apps/api ci --include=dev
npm --prefix apps/api run build
node apps/api/scripts/import-case-library.mjs /path/to/input/manifest.json
```

最后一条默认 dry-run，不需要 MinIO 环境、不发起网络请求。也可显式加 `--dry-run`。失败以非零退出码和案例 ID/实际验证原因报告，不发布不完整目录。

服务器可在 `/tmp` 的隔离工具目录放置以下内容，保持相对层级：

```text
package.json             # apps/api/package.json
package-lock.json        # apps/api/package-lock.json
dist/                    # apps/api/dist/ 的完整编译结果
scripts/import-case-library.mjs
input/manifest.json      # 以及 manifest 所引用的全部本地文件
```

在隔离目录执行 `npm ci --include=dev`，无需再次编译，不启动 API。`sharp` 是只供导入时完整解码 PNG/JPEG/WebP 的开发依赖；生产 `npm ci --omit=dev` 和正常 API 不加载它。封面原字节保留，当前验证上限为 8 MiB、16 Mi 像素、单帧；项目与匿名/账号上传共用归档上限：压缩 128 MiB、展开 256 MiB、project.json 5 MiB，以及 ZIP/CRC/根 JSON/targets/引用素材检查。账号 `IDE_PROJECT_MAX_BYTES` 默认及最大均为 134217728，已有更低的显式环境值仍生效，主控需同步更新部署环境；总 quota/count 与 owner 隔离不变。完整性校验不能代替原 VM 中的行为兼容验收。

服务器隔离目录的命令（替换环境文件与 manifest 实际位置）：

```sh
node scripts/import-case-library.mjs input/manifest.json --dry-run
node --env-file=/path/to/existing-integration.env scripts/import-case-library.mjs input/manifest.json --publish
```

环境文件仅在服务器读取，CLI 不把凭据放入命令参数或报告。只需上述四个 MinIO 环境变量，不需要 Maker 登录凭据或 IDE session secret；已由 shell 导出变量时可省略 `--env-file`。CLI 不设置 `IDE_CASE_LIBRARY_VERSION`，实际切换由主控完成。

## Manifest 与发布结果

输入只要求冻结契约中的字段，不要求额外 collectionIds、采集时间或 original 字段：

```json
{
  "schemaVersion": 1,
  "items": [{
    "id": "book-example", "title": "示例", "description": "", "categoryIds": ["math"],
    "coverFile": "files/cover.png", "defaultVariantId": "normal",
    "variants": [{"id":"normal","label":"普通版","file":"files/normal.sb3","format":"sb3"}],
    "sources": [{
      "kind":"local","title":"本地资料","url":null,"authors":[],
      "license":{"name":null,"url":null,"notice":null}
    }]
  }]
}
```

所有 `file`/`coverFile` 相对 manifest 目录，经过 realpath 后仍须在此目录内；绝对路径、目录逃逸和越界符号链接被拒绝。版本顺序和默认项严格使用 manifest，不自动切答案版。`sources` 可含 `sourceId` 及 `collections:["specified","explore","popular"]`；作者/来源 URL 只允许 HTTP(S) 或 null。扩展名不代替真实内容校验，JSON/SB2 不会被改名为 SB3。

stdout 为单个 JSON 报告，例如：

```json
{"mode":"dry-run","version":"<64hex>","caseCount":86,"variantCount":192,"uniqueAssets":200}
```

上面的数量仅示意报告字段，实际取自输入和字节。publish 还返回 `uploaded`、`reused`（均为唯一项目/封面对象数量，不含索引）及 `indexUploaded:boolean`。文件按摘要复用；已有内容摘要对象必须回读匹配，损坏对象报错且不覆盖。所有本地文件完成验证后才开始发布；每个写入对象回读验证，所有资源成功后才写并回读索引。发布过程中失败可留下未引用的内容对象，但不会切换版本或删除旧数据；重跑会复用已验证对象。

私有索引结构如下；不包含本机路径，**没有 version 字段**，version 为下面完整 JSON 原始字节的 SHA256：

```ts
{
  schemaVersion: 1,
  categories: [/* math/数学/0、language/语文/1、science/科学/2、music/音乐/3、games/游戏/4、animation/动画/5 */],
  items: [{
    id, title, description, categoryIds, defaultVariantId, availability: 'ready', sources,
    cover: {key:'cases/v1/covers/<sha>.png',sizeBytes,sha256,contentType:'image/png'},
    variants: [{
      id, label, fileName, availability:'ready',
      archive: {key:'cases/v1/projects/<sha>.sb3',format:'sb3',sizeBytes,sha256,contentType:'application/octet-stream'}
    }]
  }]
}
```

cover 可为 null；手工准备的合法索引也可表达 unavailable 版本（archive=null 且有 unavailableReason），案例可用性必须与其默认版本一致。CLI 对输入文件有错误时直接失败，不伪装成 ready。公开投影把 cover 与 archive.key 转为带同一 version 的本站 URL，移除全部私有对象映射。

CLI 仅写 `cases/v1/projects/<sha>.<sb3|ob>`、`cases/v1/covers/<sha>.<png|jpg|webp>`、`cases/v1/catalogs/<version>.json`，无删除、列桶或修改用户数据操作。对象存储 SDK 访问仍受服务端私有桶凭据权限约束。

## 隔离验证

```sh
npm --prefix apps/api run typecheck
npm --prefix apps/api run build
node --test --test-timeout=30000 apps/api/test/cases.test.cjs
```

测试使用临时 manifest、注入对象存储及随机回环端口的真实 HTTP/签名 S3 fixture；包括 CLI 默认离线与显式 publish、回读/索引最后提交、重复复用、恶意索引拒绝、游客/鉴权隔离、Explore、损坏字节和断流。不会访问真实 MinIO、上游项目或物理串口。
