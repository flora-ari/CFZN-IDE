# 案例库后端接口与 MinIO 导入提案

2026-12-03（Asia/Shanghai）。提交主控冻结；本轮仅设计，不采集、上传或部署。

## 实现边界

新增一个独立、公开只读的案例目录模块，提供目录、封面、版本项目三个 GET，以及用户最新要求的本站 Explore GET。案例索引、封面和完整项目归档均存现有私有 MinIO 桶；浏览器只访问本站 API，服务端复用已有 MinIO 配置与凭据读取固定前缀。无需管理页面、登录新流程、案例写接口或新的存储服务。

主控最新确认：本地 86 个最末级项目目录对应 **86 张卡片、192 个 SB3 版本**，其中 76 个目录各有普通/daan 两文件，10 个习题目录各有四文件。用户确认一目录一卡片，所有文件保留为版本入口；普通版优先默认，习题按文件自然序首项默认。导入和展示均按这个粒度，不生成 192 张本地卡片。

现有用户项目使用 `projects/v1/<owner摘要>/...`，通过真实账号校验、配额及版本控制；案例不能混入这张项目表，也不调用 `MinioProjects.create`。案例 API 不经过 `/api/v1/projects` 的 principal 检查，游客与账号读取相同公开内容，不创建游客云项目，不因 Maker 会话失效失去案例读取能力。用户项目、私有模块和硬件接口保持原边界。

依据：[MinIO 配置](../../apps/api/src/ide/config.ts)、[对象适配](../../apps/api/src/ide/objects.ts)、[项目对象键与持久化](../../apps/api/src/ide/projects.ts)、[鉴权装配](../../apps/api/src/ide/integration.ts)、[应用路由](../../apps/api/src/app.ts)。现有 `ProjectObjects.put` 将 Content-Type 固定为 `application/x.openblock.ob`，不能拿它直接上传图片/JSON；建议抽取或复用同一 MinIO 客户端初始化，在案例模块/导入脚本内提供有明确 MIME 的受限对象操作，不破坏 ProjectObjects 现有行为。

## 最小公开接口与统一 DTO

案例前缀建议为 `/api/v1/cases`，Explore 使用 `/api/v1/explore/projects`，由主控与前端统一确定后实施。仅下列四个 GET，不增加详情、写入或服务器“打开案例”接口。

| 请求 | 成功响应 | 用途 |
| --- | --- | --- |
| GET `/api/v1/cases` | 200 `CaseCatalog` | 一次读取目录及分类，前端搜索/筛选 |
| GET `/api/v1/cases/:id/cover?v=:version` | 200 图片二进制 | 服务端从索引映射封面，不接受 objectKey |
| GET `/api/v1/cases/:id/variants/:variantId/project?v=:version` | 200 完整 sb3/ob 二进制 | 普通点击读取默认版本，版本入口读取明确选项；加载为未保存的新项目 |
| GET `/api/v1/explore/projects?limit=24&offset=0&category=games` | 200 `ExploreProjects` | 仅分页返回已收录 MinIO 的 scratch-explore 集合，category 可省略 |

```ts
interface CaseCatalog {
  schemaVersion: 1;
  version: string; // 已发布索引的 SHA-256，64 位小写十六进制
  categories: Array<{ id: string; name: string; order: number }>;
  items: CaseSummary[]; // 确定的展示顺序；不动态抓取上游
}
interface CaseSource {
  kind: 'local' | 'scratch' | 'github';
  title: string;
  url: string | null;
  authors: Array<{ name: string; url: string | null }>;
  license: { name: string | null; url: string | null; notice: string | null };
  selection?: 'explore' | 'popular-search' | 'explicit' | 'local-leaf' | 'repository';
  collectedAt?: string; // 本次实际采集时间，不伪装成上游项目发布时间
}
interface CaseArchive {
  url: string; // 本站 /api/v1/cases/:id/variants/:variantId/project?v=...
  format: 'sb3' | 'ob';
  contentType: 'application/octet-stream' | 'application/x.openblock.ob';
  sizeBytes: number;
  sha256: string;
}
interface CaseVariant {
  id: string; // 在该案例内稳定；不使用路径或文件名直接拼 MinIO key
  label: string; // 普通版、答案版或原文件对应的明确名称
  fileName: string; // 原文件基本名，不含本机目录
  availability: 'ready' | 'unavailable';
  unavailableReason?: string;
  archive: CaseArchive | null;
  original?: { format: 'sb3' | 'ob' | 'scratch3-json' | 'scratch2-json'; sha256: string };
}
interface CaseSummary {
  id: string; // 稳定、不透明的案例 ID，与用户项目 ID 无关
  title: string; // 可直接用于新项目标题，1–100 字符
  description: string;
  categoryIds: string[];
  collectionIds: string[]; // 如 book-local、scratch-explore、scratch-selected、github-slicer69
  coverUrl: string | null; // 本站 cover API，含同一个 version
  availability: 'ready' | 'unavailable';
  unavailableReason?: string;
  defaultVariantId: string;
  variants: CaseVariant[]; // 全部文件保留，默认项也在此数组内
  sources: CaseSource[]; // 多来源去重后仍完整保留署名与来源
}
interface ExploreProjects {
  schemaVersion: 1;
  version: string; // 与当前 CaseCatalog 同一索引版本
  items: CaseSummary[]; // 不另建 Scratch 专用项目 DTO
  total: number; // 分类过滤后的集合总数，分页前计算
  limit: number;
  offset: number;
}
```

每个 ready 版本必须有可加载的 archive；不可用版本 archive=null 并有真实原因，前端禁止打开该版本。案例 availability 反映默认版本是否 ready，defaultVariantId 必须引用自身版本；默认版不可用时不得静默切成答案版，用户仍可从版本入口明确选择另一个 ready 版本。没有任何可用版本的案例整体不能打开。项目完整但暂时封面读取失败时可用界面自身占位图，不能把封面响应当项目成功。正式采集验收仍需核对每项目封面，不能用占位图宣称满足用户要求。

分类依据主控通过 git 读取的 [指定 README](https://gitcode.com/open-source-toolkit/9647b)，HEAD 为 `63ac4b13304237e38b6fd2579618c896f4944ee1`。固定顺序及 ID：`math/数学`、`language/语文`、`science/科学`、`music/音乐`、`games/游戏`、`animation/动画`，order 为 0–5。导入 manifest 显式指定 categoryIds，不把上游标签直接当作分类。未知分类在导入校验时报错，避免前后端各自生成不同目录。

公共 DTO 不包含 bucket、endpoint、objectKey、本机绝对路径、凭据、预签名对象 URL或用户信息。来源 URL 与作者 URL 只允许明确的 http/https；本机资料无公开链接时为 null，不暴露 `C:/Users/...`。许可未知则保留 null 与采集报告，不把所有来源统称同一种许可；来源仓库声明、单项目署名及原始归档中的许可文件均保留。

### 本站 Explore 接口

`GET /api/v1/explore/projects` 与案例库共用同一已发布索引及 CaseSummary。固定筛选已入库 `scratch-explore` 集合，不能只按 `sources.kind === scratch` 筛出所有指定 Scratch 案例。limit 默认 24、合法范围 1–100；offset 默认 0、须为非负安全整数；category 可省略，提供时须为固定六类之一。非法参数返回 400 VALIDATION_ERROR；offset 超出结果返回 200 空 items 与真实 total。先按集合和分类过滤，再按冻结集合顺序分页，不能每次按下载完成顺序或远端热度重排。

主控最新采集事实为 Explore 31 项、后续页为空，用户已明确允许热门搜索去重补足 100。因此该集合是“本次 Explore + 获准热门补足的 100 个唯一项目”，不声称全为 Explore 原始前 100。source.selection/collectedAt 与离线报告保留两种采集来源；分类过滤后的 total 按实计算。159330855 已在 Explore31 中，合并指定来源后保持同一案例；660581702 若在补足集合中也合并，否则额外列入 scratch-selected，不挤掉集合内的一项。

Explorer 不接收任意 URL、Scratch token、远端查询或 MinIO key，不在访客请求时抓取/打包上游。collection 中每项继续由本案例项目 API 从 MinIO 读取；无新登录需求。未采集完成不能返回虚构 100 条，发布时间由主控按报告冻结；索引故障沿 CASE_LIBRARY_UNAVAILABLE，不伪造空 Explore。该接口可直接供前端案例筛选/Explore 使用，不新增写入或采集接口。

## 路由、版本与失败语义

案例 ID 与 variantId 建议限制为 `/^[a-z0-9][a-z0-9_-]{0,95}$/`，版本为 64 位 SHA-256。请求只使用索引里的双层映射；不接收 URL、相对文件路径、bucket、objectKey 或服务器路径。未知案例返回 404 CASE_NOT_FOUND；案例存在但无此版本返回 404 CASE_VARIANT_NOT_FOUND。项目和封面请求均携带所见目录的 version；与当前发布索引不一致返回 `409 CASE_CATALOG_CHANGED`，前端刷新目录后由用户重新打开，不静默给出另一个版本的文件。

目录可使用版本 ETag 与 `Cache-Control: no-cache`，匹配 If-None-Match 返回 304；客户端需实际持有对应目录才能复用。第一版封面与项目返回 `Cache-Control: no-store`，减少目录切换与缓存混用；后续可单独优化有不可变路由保证的公开封面，不顺带缓存用户项目。项目/图片使用各自内容 SHA-256 ETag 和 `X-Content-Type-Options: nosniff`；项目带安全的 Content-Disposition，扩展名按真实 format 为 `.sb3` 或 `.ob`。

原始 sb3 用 `application/octet-stream` 传输，ob 沿现有 `application/x.openblock.ob`。文件扩展名不决定兼容性，实际必须是完整、通过验证的 ZIP 归档；前端取 ArrayBuffer 交既有加载入口，不因 MIME 或文件名差异改 VM。第一版不要求 Range、分页或新的 If-Match 写入规则。

错误沿 `{error:{code,message}}`，不得输出 MinIO 内部键或 SDK 异常原文：

| HTTP / code | 意义与前端处理 |
| --- | --- |
| 400 VALIDATION_ERROR | ID、版本等请求格式错误 |
| 404 CASE_NOT_FOUND / CASE_VARIANT_NOT_FOUND | 索引中没有该案例或该案例无此版本 |
| 409 CASE_CATALOG_CHANGED | 目录更新，刷新后重新选择 |
| 422 CASE_UNAVAILABLE | 版本已记录但未通过完整性/兼容验证，不能打开 |
| 503 CASE_LIBRARY_UNAVAILABLE | 未配置发布版本、索引缺失/无效或对象存储不可用；目录失败不能伪装成空目录 |
| 503 CASE_ASSET_UNAVAILABLE | 已发布条目的项目或封面对象缺失/无法读取；只影响对应资源，不改写案例为成功 |

下载流继续有背压，客户端断开销毁对应 MinIO 流；项目单归档最多 64 MiB，复用现有 100 MiB 展开量、5 MiB project.json 校验。第一版不新增硬并发 429 或通用缓存层，避免每请求完整缓冲 64 MiB 即可。读取前校对已发布大小，流中累计计数并计算摘要；若响应头已发送后出现截断/摘要错误，终止响应，不追加 JSON 或假 200 成功体。前端取得全部字节并校验 size/sha256 后才调用编辑器；失败保留原文档。

案例目录加载失败仅影响案例入口，不能让已有账号、用户项目或匿名开发服务无法启动。功能未配置时明确返回案例不可用；生产配置缺失应进入发布检查，不能用在线兜底抓取外站掩盖。

## MinIO 独立前缀与索引

建议在现有桶使用固定独立前缀，和 `projects/v1/`、数据库清理队列完全分离：

```text
cases/v1/projects/<sha256>.sb3   # 或 .ob，每个版本的独立归档
cases/v1/covers/<sha256>.png    # 或 .jpg/.webp，一张卡片的实际封面
cases/v1/catalogs/<version>.json
```

catalog 对象为服务端私有索引，包含公开 DTO 所需字段及每个版本独立的对象 key、大小、SHA-256、MIME；浏览器只能收到显式投影后的 DTO。不同版本内容相同可复用相同摘要对象，版本入口及来源仍独立保留。服务端验证 key 必须匹配上述固定模板和索引摘要，不能只是信任 JSON 的任意字符串；避免将错误索引变成公开用户私有项目的读取代理。封面仅发布验证过的 PNG/JPEG/WebP，不把 HTML 或未知文件按图片转发。

增加可选发布配置 `IDE_CASE_LIBRARY_VERSION=<64位摘要>` 即可定位已发布索引，MinIO endpoint/bucket/accessKey/secretKey 复用现有 `IdeConfig` 的配置值。无需给浏览器新发存储凭据。对象只读路径注册在独立 CasesController，不套用用户项目的账号 owner 或读写配额；生产桶继续私有。开发可通过依赖注入使用隔离对象存储，不引入本机源码目录的 HTTP 文件服务。

索引按发布版本不可变：先写齐归档/封面并回读核验，再写索引，最后由主控部署切换版本。启动/请求按固定版本加载一个经过校验的元数据快照，不在每次列表请求上递归列桶。索引读取设大小上限、单个合并读取与有界重试；不得缓存失败为成功空表。旧发布索引及其对象先保留，回滚只切回旧版本，不重写用户项目或案例文件。第一版不做自动删除/垃圾回收。

## 离线导入 CLI 与来源规则

建议由根任务维护一个 Node 导入脚本，例如 `apps/api/scripts/import-case-library.mjs`，复用现有 minio 依赖与服务端环境配置；不增加 HTTP 写接口。流程为“本地采集/准备 manifest + files → dry-run 完整检查 → publish 写入独立前缀 → 校验报告 → 主控切版本”。默认 dry-run，publish 显式指定；命令参数不携带密钥，输出不打印凭据。重复导入按内容摘要复用对象，不覆盖不同内容；脚本仅可写 cases/v1 前缀，不删除其他前缀。

来源 manifest 记录稳定 source identity、项目级相对目录、全部版本文件、defaultVariantId、封面、分类、作者/来源/许可与采集时间。字节数和摘要由 CLI 根据真实文件计算。导入报告分别统计案例卡片与版本的候选/成功/失败、重复关系和失败原因；本地需核对 86 卡/192 版本，Scratch 集合需核对 Explore31 + 热门补足后的 100 个唯一 ID，不能把一个失败候选变成“成功但空白”的项目。

最小离线输入结构建议如下，`file`、`coverFile` 均相对 manifest 所在目录解析并校验最终路径仍在导入根内；sources 沿上面的 CaseSource 定义：

```json
{
  "schemaVersion": 1,
  "collections": [{"id": "book-local", "caseIds": ["book-case-001"]}],
  "items": [{
    "id": "book-case-001",
    "title": "项目标题",
    "description": "",
    "categoryIds": ["games"],
    "coverFile": "files/book-case-001/cover.png",
    "defaultVariantId": "normal",
    "variants": [
      {"id": "normal", "label": "普通版", "file": "files/book-case-001/normal.sb3", "format": "sb3"},
      {"id": "answer", "label": "答案版", "file": "files/book-case-001/daan.sb3", "format": "sb3"}
    ],
    "sources": [{
      "kind": "local", "title": "我的第一套编程书（升级版）", "url": null,
      "authors": [], "license": {"name": null, "url": null, "notice": null}
    }]
  }]
}
```

CLI 保留原文件基本名为 DTO fileName，分类从上述固定六类生成；在私有发布索引中将 file/coverFile 替换为严格限定的对象映射。collections[].caseIds 只引用存在的案例 ID，数组顺序即该集合冻结顺序，去重后推导各条目的 collectionIds；scratch-explore 在采集完成后的正式输入应恰有 100 个不同案例 ID。输入 manifest 不包含 MinIO 凭据或由浏览器指定的 key。defaultVariantId 在 dry-run 中必需且唯一引用自身版本：普通版优先；习题按自然序首文件，排序时数字按数字比较并保留确定的次序。不得以随机上传完成顺序选择默认。

- **本机书籍目录**：以用户指定根目录中的项目级最末层文件夹为一个案例单位。先生成目录树与显式叶子项目清单，禁止把父目录“1”等及所有后代合并成一个项目。素材子目录不自动成为额外案例；“叶子”指主控确认的项目目录树，不能机械地把每个无子目录的图片文件夹当项目。每条只从自己的项目范围选择实际图片作封面，不跨父目录借用另一项目素材。同目录多个 SB3 全部列入 variants，不能丢弃 daan 或习题文件；缺项目或只有散素材的候选明确报告，不生成空白 sb3。所有本机绝对路径仅留在主控离线采集材料。
- **指定 Scratch 项目**：保留 `660581702`、`159330855` 的项目页面、作者资料与采集状态。主控实测前者为 scratch3-json，后者为 scratch2-json；后者由原测试分支隔离验证原 VM 转换，不在产品下载 API 增加 SB2 格式。采集阶段统一准备含全部素材、验证过的 sb3，CaseVariant.original/导入清单保留原始 source format 与原字节 SHA，archive.sha256 则是最终完整归档 SHA。不能把 JSON 字节改名 sb3，也不能声称生成 ZIP 的摘要就是原始在线文件摘要；转换失败的版本不可发布为 ready。
- **slicer69/scratch-projects**：记录精确仓库路径与 commit、每个 sb3 相对路径、作者与许可来源。优先逐字节保存完整原始 sb3，不按文件名拼合或重新序列化后冒充原件。
- **Scratch Explore 与热门补足100**：由主控冻结排序/筛选、采集时间与实际分页结果；当前只有 31 项 Explore，依用户明确授权使用热门搜索去重补足 100 项。全部保留 selection、原项目 ID 和集合顺序，不在用户开库时动态抓取。上游不可用、非公开或素材缺失分别报告，不能把补足项目伪称原始 Explore 第32–100名。按 source identity 去重，若与两个指定项目或其他来源重合，保留其全部来源；集合覆盖数量与新增卡片数量分别统计。

现有 [归档校验](../../apps/api/src/projects/project-archive.validator.ts) 可供 dry-run 复用：ZIP、根 project.json、targets、CRC 和引用素材必须完整。原始兼容 sb3/ob 原字节落 MinIO；导入不注入 OpenBlock 私有模块或改写原作品来伪造兼容。sb2 等其他格式不按 sb3 直接发布；如主控实际转换，需保留原来源、转换说明及验证结果。

结构校验不等于 OpenBlock 中运行正确。主控/测试需用原未修改 VM 验证导入与素材加载、代表性积木行为；缺少扩展或不兼容代码的条目标为 unavailable 并保留报告，不能用静态缩略图当完成。分类和图片来源的未知项应在采集报告中清楚列出，不擅自补写作者或许可。

## 前端打开语义与交接

普通点击按 defaultVariantId 找到默认版本，版本入口按明确的 variantId 打开；都按既有忙守卫与未保存确认处理，读取所选版本 archive.url，验证完整字节，再调用既有 `LOAD_PROJECT {bytes,title,dirty:true}`。只有该版本 ready 才发起读取；不因其他版本 ready 绕过默认版本错误。仅在加载成功后解除当前云项目绑定（active=null），使后续显式“保存”创建用户自己的新项目；不 POST/PUT 共享案例，不自动创建云副本，不启动程序或烧录。下载、取消确认、校验或加载失败均保留原作品与原云绑定，迟到响应不能覆盖已切换的新文档。[现有导入路径](../../apps/web/src/App.tsx)、[既有桥接消息](../../apps/web/src/editor-protocol.ts)

游客使用独立 casesApi，只做上述公共 GET 与本地编辑/导出；不能复用会在发请求前拒绝游客的 projectsApi。已登录用户显式保存仍走当前用户项目 API、限额与 ACCOUNT_CHANGED 检查。案例来源 ID 不作为云项目 ID，资源/作者信息不自动改变用户作品持久化协议。

后端开发范围为案例 DTO/索引校验、只读控制器、受限 MinIO 读取、装配及必要校验；前端负责真实卡片分类/封面、游客打开和现有加载事务。根任务独占本机/上游采集、索引制作、MinIO 导入和部署。冻结前需两侧确认路径、字段及不可用展示；不根据本提案自行改变公共契约。

验收覆盖：86 叶子项目与封面逐项对应、192 版本完整保留与默认选择、指定项目与 Explore31/热门补足100 去重报告、Explore 同 DTO/筛选/分页及 total、原始/生成归档摘要、MinIO 回读、游客及账号打开后零项目写请求、显式保存才新建、来源署名保留、索引/对象故障不丢稿、目录版本变更拒绝错配、非法 ID/variantId/key 不读取私有前缀、原云项目与私有模块隔离。实际采集/导入数量与运行兼容性由主控报告，本设计不宣称已取得任何上游文件。

本轮仅新增本文档，未修改实现、访问 MinIO、启动服务、部署或操作 VM/物理硬件。
