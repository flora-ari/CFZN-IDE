# 网页精确兼容版本追加 R2（主控冻结）

真实 selector 盘点证明 55 个模块旧版本会被当前 23 上传板的原兼容规则优先选中，不只是历史元数据；官方原件另引用 4 个缺少源码的精确版本。批准按 `version-sources/PLAN.json` SHA `870e094ff40183194bee71a6d5e8c00ed43c458261abfcf5dc0a2b4f358ef997` 与追加输入 `source-lock-additions.json` SHA `9f328db1ba2b4e9007f58462a5a76b7126d80b202937a8835acd77efe0444b69` 补齐 59 对原 config/main。已取得的 118 HTTP 200 共 2,424,053 B 原字节使用本次采集，不重复网络。

原四目录／filters／core/library 及原 464 pair 逐字节保持，来源 mode/kind/resourceId/raw position 不重写，所有 1059 行保全；追加后 code-pinned=523、descriptor-only=536，abiReview 继续 unreviewed。DFR0715@0.0.2 的原 config/raw 都缺 isDevice，kind 由原 extensions 目录和精确 URL 确认，不补 false 字段；初始严格检查差异与 root archival 准入单独留证，不能当功能已通过。

先在 `.runtime/qa/mindplus-web-resources-r2/package` 构造独立自包含候选，禁止此时覆盖现 `packages/mindplus-web-resources` 或正在冻结的 `mindplus-web-abi`。候选保留旧 4d6 catalog、原 source-lock／provenance／verification／source-freeze 和改变的 producer 原字节历史；旧 objects 不变。catalog schema/对象形状继续 v1，tree/cover 保持 null（四个真实小ZIP树由 toolchain 独立受审表承载，不伪造资源引用）。只允许 createCatalog 的已审计采集数量支持 464 与 523，历史 lock 用同一纯算法仍应重建原 4d6 字节；不得用新默认选择或 latest 替换原版本来绕开这 55 项。

追加生产输入不依赖 .runtime：完整原对象以原 SHA 路径进入候选，追加 provenance 保存固定采集／review 摘要及必要原字节。纯构造、一次独立重构／全部 refs hash／旧 catalog 重构／118 原 body 对应／预算核定后交 root 新 catalog SHA 与精确增量清单。root 在 ABI 首组件冻结后协调提升、前端固定 reader 常量和静态准备脚本，届时所有已审 catalog URL 与 objects 都继续可取；不在并行读者检查期间暗改来源。

本追加只修真实可选源码供应缺口，实际定义／菜单／运行／C++ 的全量能力由 ABI／projection ledger 接续。仍不能将 523 pair 计数当全部功能完成。禁止 SDK／ZIP／编译／串口动作、全历史 43 板候选自动扩采、改原 VM／UI 或提前 public/dist/build。候选验完等 root 提升，不自动覆盖活动包。
