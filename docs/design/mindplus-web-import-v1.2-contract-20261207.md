# 网页直接导入与空上传原件：迁移 1.2（主控冻结）

根在原网页实际保存/打开取得两份 .mpcode，来源 `.runtime/mindplus-web-20261207/browser-exports/source.json`；upload-empty 为2000 B/SHA `bfb9acc4340ff70f81410029d22e6feed8582ea8dc69a7f36c01e14514f9b370`，realtime-empty 为167875 B/SHA `e9d0dbfd19e8670e68c6ce047e549b9bd6e7eeb3211c67ccd61ca31a42ee24e3`。原上传空项目无板/扩展/积木/code，但带默认字符串、数值变量和背景。现转换器拒无板上传，已独立复现；批准本条最小补齐。

仅接受已识别新网页格式（config.appInfo.id=upload、project.meta.refactorVersion=true）、无任何实际设备引用、extensions/thirdExtensions为空、所有合法target.blocks为空、手动code缺省或空白的上传空工程。依旧校验变量/素材/结构与全部归档限制，保留默认strings/variables/媒体/原ID及C1全部raw；不添加主板、不添加启动头、不准备工具链/串口。非空硬件内容却无已支持主板仍明确失败，不以此放宽未知扩展、代码或设备。旧 .mp / 未声明新格式不借此泛化。

本轮新增无prompt/mode准入及空上传的当前转换源码产生新迁移身份 `adapterId=ccraft-mindplus-import, adapterVersion=1.2.0`。所有**当前新迁移输出**用新定义集，不只空分支；旧 canonical 1.0/1.1 保持原身份继续读写，不重标。旧完整文档 raw-only 页未来实际迁移才写新身份。存储 schema 原本允许合法来源身份，继续存储/执行能力分离，不为1.2给API加白名单。

前端落点：mindplus-project.ts 的精确空分支、session.ts 的新迁移身份与 pageArchive允许表、必要新固定 helper/definition JSON及定向。不改旧1.0/1.1 JSON或旧canonical字节。新增 `import-v1.2-definition-set.json` 按ASCII路径排序的当前规范化/导入源、现受用块定义与 session.ts 生成 recipe；不含其自身JSON，避免自引用。根核定最终SHA后才认证构建。

根负责 cpp-definition-set.mjs：旧1.1 的13个精确recipe源码已逐SHA封存 `apps/web/vendor/mindplus/import-history/1.1.0/`，原manifest SHA `48a49b4b738e4922610e3cd4172fab4ef19437e77cc912fb3e28f3dcd07d25dc`。构建校历史快照及旧文件，不再要求当前已更新的project-import.ts等于旧摘要；**禁止用--write覆盖已发1.1**。当前1.2仍严格核当前源码recipe；旧C++ canonical定义继续当前原冻结规则。

验证限必要新增：两真实网页文件均同mode直接导入、原entries/变量/素材完整保全、零假板/帽子/硬件动作；带未知扩展/实际代码/非空块/设备引用的派生反例拒绝且原稿保持；新迁移1.2及旧1.0/1.1读取、旧raw页迁移新identity；构建recipe新旧不混代。不得把空原件证明外推为所有板/模块已兼容。目录selector和原包ABI继续并行，主控最终同包GUI验证。
