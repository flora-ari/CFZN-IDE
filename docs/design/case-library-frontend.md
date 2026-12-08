# 案例库前端最小方案（2026-12-03，待主控统一契约）

## 已冻结候选与输入事实

旧教程清理候选保留：29 个教程定义归零、旧 5 类及“所有”归零；顶栏显示“案例”、页面标题“选择一个案例”，保留原图标及返回。构建期精确排除 1,470 张教程独占图片/动图及 12 组 JS/map，共 63,212,887 B，保留另 250 个静态资产和角色/造型/背景/声音目录。15 项定向、typecheck、脚本语法及 diff 检查通过；1,959 个 GUI 槽位保留，仅非 VM 模块 160/1940 变化，178 个 VM、15 个 Blockly、音频模块 520 字节不变。此分支未 build/prepare/deploy，空页不单独部署。对应 `scripts/tutorial-assets.mjs`、`scripts/openblock-hooks.mjs`、`scripts/prepare-openblock.mjs`、`src/branding.ts`（均在 `apps/web/`）。

指定“代码1-10”下是 **86 个末级目录、192 个 SB3、2 个 TXT**；不是 10 个项目。76 个目录各有普通/答案两个版本，10 个习题目录各有四个版本。主控已确认一目录一卡片、全部版本保留；默认普通版，无普通版的习题目录按自然序取首文件。192 个 ZIP 均可读 `project.json`、均包含图片且造型/声音引用无缺失；压缩项目 3,352–1,785,569 B，合计 43,792,965 B。163 项有 PNG，29 项没有 PNG，不能仅找 PNG 而遗漏项目，需兼容包内 SVG/JPEG；外部无独立封面图。封面从默认版本项目包内取当前舞台造型；默认纯白背景可改取本项目可见角色的当前造型，由后端导入器固定选择并供应真实图片，不在开库时批量下载/解压 SB3。

外部指定 Scratch 项目、`slicer69/scratch-projects` 仓库与 Scratch 固定采集清单也由主控采集、统一目录供应，前端不再另采。此次 Explore 实际返回 31 项、后续分页为空，用户已同意由热门搜索补足至 100；来源清单分别记录 `explore`/`popular`，不能宣称全部来自 Explore。重复项目合并为一个案例、保留全部来源记录，“清单覆盖 100”与“目录新增 100 个去重案例”分开统计。主控已从 GitCode README（HEAD `63ac4b13304237e38b6fd2579618c896f4944ee1`）确认六类及顺序：`math` 数学、`language` 语文、`science` 科学、`music` 音乐、`games` 游戏、`animation` 动画，显示名不带“模块”；不以章节目录推导分类，旧教程分类不复用。指定 Scratch 项目为 `660581702`（Scratch Platformer funne mode，bouncygirl123）、`159330855`（Bird Nest Game，ForeverArtist），来源信息由目录供应，不写死在组件。

## 目录 DTO 与页面挂点

建议公开只读 `GET /api/v1/cases`，名称以主控/后端冻结为准：

```ts
type CaseSummary = {
  id: string; title: string; description: string;
  categoryIds: string[];
  coverUrl: string | null;
  availability: 'ready' | 'unavailable'; unavailableReason?: string;
  defaultVariantId: string;
  variants: { id: string; label: string; fileName: string;
    archiveUrl: string; format: 'sb3' | 'ob'; sizeBytes: number; sha256: string }[];
  sources: { kind: 'local' | 'scratch' | 'github'; title: string;
    url: string | null; sourceId?: string;
    collections?: ('specified' | 'explore' | 'popular')[];
    authors: { name: string; url: string | null }[];
    license: { name: string | null; url: string | null; notice: string | null } }[];
};
type CaseCatalog = {
  schemaVersion: 1; version: string; // 对齐后端发布索引 SHA-256
  categories: { id: string; name: string; order: number }[];
  items: CaseSummary[]; // 服务端确定展示顺序
};
type CasePage = {
  schemaVersion: 1; version: string;
  items: CaseSummary[];
  nextCursor: string | null;
};
```

以上使用后端提案的 `schemaVersion/version/categoryIds/sources/availability` 命名，补齐用户已确认的多版本字段；最终以主控合并后的 CaseSummary 为准。`id` 是案例命名空间，不能冒用用户 `Project.id`；同目录各版本分别对应完整原始 SB3，`defaultVariantId` 必须属于该项 `variants`。普通/答案可显示“普通版/答案版”，习题用实际文件名区分。外部目录的去重、来源归属、排序和最终分类由后端目录确定；前端不依据封面、名称或 Scratch 作者猜归属。`ready` 才能打开，`unavailable` 保留真实原因。`coverUrl/archiveUrl` 使用同源公开只读代理、携带所见目录 version，实际字节来自 MinIO；不把 MinIO 凭据或对象写入能力交给前端。遇到 `409 CASE_CATALOG_CHANGED` 刷新目录并由用户重新选择，不静默打开另一发布版本。

新增自有后端 `GET /api/v1/explore/projects`，建议 `?limit=24&cursor=...` 返回上述 `CasePage`；cursor/limit 最终名称由主控冻结。它只查询已收录 MinIO 索引中的 Scratch 案例，复用 CaseSummary 和同一封面/版本下载接口；不在请求期间调用 Scratch Explore/热门搜索，也不暴露任意上游 URL 代理。游标属于 version，空页以 `nextCursor:null` 结束；跨发布目录失效后重新取首页，不能把旧页和新页混合。来源 `collections` 反映实际采集清单，若最终只放服务端 manifest，前端也不得把 popular 项伪标成 Explore。此接口是公共查询能力，**不新增 Explore 页面或入口**；案例页继续从统一 `/cases` 目录显示本地、仓库及 Scratch 全部案例，不能改成只显示 Explore 子集。游客与登录用户可读取同一索引，不创建任何个人项目。

在 `openblock-hooks.mjs` 的 `src/containers/tips-library.jsx` render 边界，调用外部 `CFZNOpenBlock.renderCases(R, Library, nativeProps)`；继续使用原 fullscreen Library/Modal 的标题、返回、卡片与键盘行为，数据不写入旧 tutorial/decks。参考现有外部库挂点 `src/openblock.ts:459`、`src/extensions/library.ts:20`。页面按打开时读取的目录展示；只有封面加载，不预取各版本项目。分类由 `catalog.categories` 生成原生 tags，案例 tags 使用分类 ID；目录未供应分类时不传 tags，避免空数组仍生成“所有”。有案例时可使用原生搜索，空目录不渲染搜索/分类/新增占位。角色、声音、主控等其他库继续走原 renderer。

卡片主区域点击直接打开 `defaultVariantId`，不再开设置页或普通确认页。多版本卡片另设独立“版本”入口，选择版本即发起相同打开动作；使用已有 `cfznCard.footer`/独立选择区域，按钮和键盘事件不冒泡触发默认版本。页面保持 `autoClose:false`，收到成功结果再调用原 `onRequestClose`；dirty 取消或失败则保留列表。真实打开期间单个 pending，沿现有忙态禁用重复动作及返回，不新增自定义分类编辑器。

## 下载与打开事务

建议沿现有 envelope 新增一对有 requestId 的同源事件（须主控冻结）：iframe → parent `CASE_OPEN_REQUEST {caseId, variantId}`；parent → iframe `CASE_OPEN_RESULT {outcome:'opened'|'cancelled'|'failed', message?}`。仅传稳定 ID，父页从案例目录确认版本并下载；不由 iframe 传任意下载地址或先下载大文件再往返传两次。继续使用 `EditorBridge.receive` 的 source/origin 校验（`src/editor-bridge.ts:61`），仅对该消息增加字段检查及一次结果关联，不新建通用 RPC 框架。

父页 `App.openCase` 复用 `action/confirmReplacement`（`src/App.tsx:98/118`）和导入的本地副本语义（`:187`），其结果需让案例页区分成功、取消和失败。顺序：确认替换 → 从 MinIO 供应接口下载所选完整 SB3 → 检查 `projectMaxBytes`（生产 64 MiB，`src/ide-config.ts`）→ `bridge.request('LOAD_PROJECT', {bytes,title,dirty:true})` → 成功后 `receive`、`select(null)`，不把案例加入用户项目列表。元数据已超限可在下载前反馈，实收字节仍按现有上限检查。实际 `LOAD_PROJECT` 保留现有项目/硬件互斥、元数据检查、VM 停止与备份恢复（`src/openblock.ts:325/391`）；成功只打开，不自动运行。等待期间沿既有 document busy 状态，页面不允许转为另一个项目后再应用旧下载结果。

`LOAD_PROJECT` 和 ArrayBuffer transfer 已存在（`src/editor-protocol.ts:61`、`src/editor-bridge.ts:112`），无需改 VM 或项目归档格式。失败/取消前后不清除当前 `activeRef`；仅成功后解除原用户项目关联，避免后续“保存”覆盖此前作品。登录用户显式保存才调用 `projectsApi.create`（`src/App.tsx:203`）；游客可打开、编辑、导出，不自动保存服务器。案例只读 API 另建轻量 `casesApi`，不能借用会禁止游客并绑定账号恢复的 `projectsApi.request`（`src/api.ts:23`）；会话过期不应把公共案例打开变成用户项目读写。已有 `IMPORT_REQUEST` 无完成回执（`src/editor-bridge.ts:77`），故不直接把它当作可确认成功/取消的案例事务。

验收聚焦：本地 86 卡、192 版本完整且默认选择正确；来源/上述六分类按冻结目录显示、旧教程标签不出现；默认卡片一次点击打开、版本动作只打开所选版本一次；封面确来自各项目且无 PNG 的项目不漏；dirty 取消、下载错误、损坏档案、超限均保留原项目及关联；成功导入 dirty 且无账号项目写请求，游客同样可开；随后保存新建个人项目，原作品和 MinIO 案例不被覆盖。MinIO 路由、签名/代理和跨 iframe 事件字段由后端设计与主控最终冻结后再实施。

## 开发验证补记：原生案例页错误边界修复（2026-12-03）

本节仅记录已经完成的运行输出，没有重新执行测试或构建。上文为历史设计提案；最终 DTO、请求 version 和 128 MiB 上限以 `docs/api-contract.md` 为准。

产品修复仅将 `case-library.ts` 的 description 从消息描述对象改为原始字符串，源码 SHA-256 为 `d91fc63a7799cccdc1b5c66d76b45dfa4501d5d0d04fb56ff261da0fd7d854f2`。旧版在实际 React 16.14 原生卡片 DOM 挂载中复现 `Minified React error #31`，对象键为 `{id, defaultMessage}`；异常栈经过 span → LibraryItemComponent → LibraryItem → LibraryComponent → CaseLibrary → TipsLibrary。传入的 React 与实际渲染器为同一实例，Hooks 存在。

新版已有命令输出（退出码 0）：

```text
node apps/web/scripts/verify-case-library-runtime.mjs --catalog=.runtime/case-native-independent-20261203/catalog.json
```

环境是隔离 **headless Microsoft Edge**，采用固定完整性上游压缩包中的 React/ReactDOM 16.14.0 和原 GUI，实际挂载原生 TipsLibrary、Library、LibraryItem、IntlProvider/Redux Provider；仅在内存中导出非 VM GUI 组件供验证，不修改交付的 GUI/VM 文件。输入为独立测试保存的真实完整 192 卡目录，version 为 `38835ef447056b82a013c884790c57abb4ff1a744e81fd5572535b88e985b463`。实际 DOM 断言确认 192 卡成功显示，数学分类按目录筛选、“所有”恢复 192 卡，普通/答案及外部默认版本事件各触发一次，成功关闭后可以重开。

最终输出摘录（既有工具输出）：

```json
{
  "result": "PASS",
  "version": "16.14.0",
  "sameReact": true,
  "errors": [],
  "opens": [
    { "caseId": "book-1-1-1", "variantId": "normal", "version": "38835ef447056b82a013c884790c57abb4ff1a744e81fd5572535b88e985b463" },
    { "caseId": "book-1-1-1", "variantId": "answer", "version": "38835ef447056b82a013c884790c57abb4ff1a744e81fd5572535b88e985b463" },
    { "caseId": "github-bouncing-ball", "variantId": "main", "version": "38835ef447056b82a013c884790c57abb4ff1a744e81fd5572535b88e985b463" }
  ],
  "actions": ["scratch-gui/modals/CLOSE_MODAL", "scratch-gui/modals/OPEN_MODAL"],
  "reads": 2,
  "hookCalls": 2,
  "nextOutcome": { "outcome": "opened" }
}
```

边界：目录是实际发布目录的本地快照，目录读取为受控回调；图片请求以本地单像素 PNG 替身响应，未验证真实 MinIO 图片加载/视觉质量；打开回调记录 ID/版本并返回受控 cancelled/opened 结果，未在此 DOM 验证中调用真实项目下载、父页 LOAD_PROJECT、个人项目 API 或硬件。页面 error 与 GUI 边界异常均为空，不等同于用户浏览器 CUA 已验。主控本轮 CUA 超时，未操作用户页面；主控负责上线与现场验证。
