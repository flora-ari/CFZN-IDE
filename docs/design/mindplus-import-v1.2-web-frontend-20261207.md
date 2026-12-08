# 新网页导入迁移身份与空上传工程补充

2026-12-07；前端最小方案，供主控冻结。此前无 prompt 导入两文件修复已经独立冻结；本补充尚未修改 normalizer 或历史定义集。

新身份统一为 `adapterId='ccraft-mindplus-import'`、`adapterVersion='1.2.0'`。所有新 Mind+ 原件迁移和已存在 raw-only 页面首次迁移均写1.2；已存在的1.0/1.1 canonical 不重新迁移、不改身份。不能只给空上传页写1.2：本轮 project-import 的原网页模式识别也已改变当前语义来源。

必要前端产品范围：

- 新 `src/compat/empty-web-upload.ts`：只读窄判据，要求已按真实 config.appInfo 识别的2.x upload、`meta.refactorVersion === true`、无实际设备、extensions/thirdExtensions 空、所有 targets.blocks 空且无非空手动稿。变量/strings/lists/素材不是“空”的判据，完整保留。原始实际网页样本只有 stage；不造角色或启动帽。未知硬件、任意块、手动C++缺板仍拒绝。
- `src/mindplus-project.ts`：仅以该谓词放开当前“upload且无board”拒绝；其余参数、变量表合并和资源验证原样。该谓词须在规范化前判断原件，避免转换删字段后误称空白。
- `src/mindplus-document/session.ts`：导入新定义JSON，migrate成功统一用1.2；pageArchive现有运行身份集合增加1.2，1.0/1.1保留。parse/export旧canonical不变，storage schema本身不需要白名单或改API。
- 新 `vendor/mindplus/import-v1.2-definition-set.json`：使用现1.1相同ASCII排序/逐文件SHA配方，保留全部现1.1语义路径，额外包括新的空上传谓词。现 `project-import.ts` 与改后 `mindplus-project.ts` 的实际SHA自然进入新集合。由主控根据最终实现生成并冻结精确 definitionSetSha256，不复用旧摘要。
- 对应既有 project-import/document 测试：根新真实 upload/realtime mpcode、原始变量和媒体、空设备/零帽子、反例含块或手稿、1.0/1.1旧canonical仍可读、raw-only迁移写1.2。

构建接缝由主控处理 `scripts/cpp-definition-set.mjs`：已发1.1 JSON/源快照为历史输入核验；current recipe改对1.2验证，不能拿当前新增源码重算旧1.1后要求覆盖历史JSON。C3代码生成自身的 `cpp-definition-set.json` 若对应graph/程序生成器未改，保持原身份。本分支不运行prepare，不写旧1.1文件或API白名单。

实际新样本初查：`browser-exports/upload-empty.mpcode` SHA `bfb9acc4340ff70f81410029d22e6feed8582ea8dc69a7f36c01e14514f9b370` 当前在无板守卫失败；realtime样本 SHA `e9d0dbfd19e8670e68c6ce047e549b9bd6e7eeb3211c67ccd61ca31a42ee24e3` 已通过完整文档转换。此为静态适配调用，不冒称本站最终包浏览器通过。根原网页保存/重开证据在同目录source.json。
