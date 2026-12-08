# Mind+ 网页静态资源供应 v1（主控冻结）

本轮只复现网页 upload/realtime 功能，保留本站 UI 与原 VM/Blockly。依据 `mindplus-web-import-and-resource-contract-20261207.md` 第 3 节与真实四目录；本文件批准静态数据供应实现，不单独宣称全部包已可执行，不批准新的本机引擎。

源目录及 SHA：upload devices `add378308b848b6746d2ff6b5c4c6d404c5151767b09ddb5a239c52fd679ceae`，upload extensions `56baf5c2882728d189d317dde026eea4f07ee0a2330b32618df8ad8ce4858434`，realtime devices `96a2d13621013f2c3cfac5f4a80cbb56c0d327889c30b4266fb1538ee464dc1e`，realtime extensions `700fd0dfce8faac2b1867cfad7a56efc50fec9d1ab0aa742c2234b3dfe00df2f`。来源 `.runtime/mindplus-web-20261207/captured-json.json`；全部版本原记录保全。舞台 25 项原浏览器证据另在 stage-observed.json，不把 realtime 50 个原身份都投影为硬件模块。

后端实施 `packages/mindplus-web-resources/` 下固定来源、构造脚本、schema/验证及内容对象；不写 apps/web/public/dist、不改项目 HTTP DTO。主控在认证构建时生成 `/mindplus-web/catalog/<indexSha256>/index.json` 与 `/mindplus-web/objects/<sha256>/{source.json|bundle.js|asset.<ext>}`，发布过程同现静态资源。index 不含自身 SHA；pointer 由前端固定，不在线取 latest 或任意用户 URL。ObjectRef 及 CatalogIndex 精确字段沿候选契约第 3 节，所有 URL 均为出处或已锁静态对象，不能作为执行指令。

采集已完成的研究候选为四目录每逻辑身份一个数值最新版本：23+376+15+50=464 包、928 个 config/main，34,721,390 B；RESULT.json 的 HTTP 状态全 200，identity-review.json 的 id/author/version 全等。此选择只用于获取研究源码，不能代替原网页 selector、板兼容或项目固定版恢复。全部原版本进入 index；未取 main 的旧版保持 descriptor-only，不填造摘要、空实现或回退到其它版本。选用这些旧版前继续取得其精确字节。

生成器先只读已锁输入，无隐式网络、目标执行或资源安装。schemaVersion=1，mode/kind/resourceId 唯一；ObjectRef SHA 为实际 bytes 的 SHA256，大小精确。四 raw、filters/tags（按实得 URL，缺项明确）、core/library 原索引与 config/main 都保留原字节。包 config/main 必须与元数据身份相符；正文差异保留两份来源，不静默覆盖原目录记录。相同内容允许共享对象；mode/resourceId 关联继续分别保留。

对尚未取独立 config 的历史版本，`config` 允许 null（覆盖候选第 3 节必填形状），同时 `main=null`、`supply=descriptor-only`、`abiReview=unreviewed`。原记录仍必须由对应 sources.raw 及原数组位置精确恢复，不能把目录行重新编码冒称实际 config.json。使用前必须补精确 config/main；已有 464 包不得以 null 降级或跳过已取得字节。

index 最大 8 MiB；单 config/JSON 对象最大 8 MiB，单 main 最大 8 MiB；当前整组源预算 96 MiB。固定 packageTree 暂 null，未核全闭包不得写 tree-pinned；cover 未得原图字节则 null，后续按固定对象补齐。预算是供应产物约束，不修改项目归档 128 MiB 限额。公开目录 abiReview 只能按实际审阅登记，code-pinned 不能自动当 reviewed 或可运行。

前端继续现 Library 的尺寸、布局、搜索和分类控件。原网页版本、分组、排序、平台缺省、模式、板版本支持规则按已审网页 source selector 单独接入；不使用 npm semver 或简单取数组末项。项目包固定版不随目录更新。main 是独立 CommonJS webpack 包，后续仅受审外部适配器加载；不执行项目嵌入 JS、不合并原网页/包/本站的数字模块 ID、不更改原 VM。

必要验证：raw SHA 全等、全版本记录唯一覆盖、已采集 928 对象逐字节、对象路径/类型/预算和无自引用索引、重建确定性、未取旧版明确 descriptor-only、原 filters/core/library 字节保持、无目录记录擅自升级。这是静态供应检查；ABI、编辑、代码生成、实时与本机编译另有实际验证后才能标可用。不得以目录供应完成全量用户目标。
