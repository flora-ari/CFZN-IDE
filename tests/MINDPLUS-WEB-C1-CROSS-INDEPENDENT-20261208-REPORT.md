# 网页 C1 归档 API 交叉独立验收（2026-12-08）

结论：已落盘代表归档PASS，范围为一个Uno0.0.7嵌入包，不能作四包同时保全或最终GUI证据。

输入来自开发actualfactory/原VM/metadataobserver的受控派生文件 frontend-web-complete.ob，26645B；不是原站原件。独立执行实际API validateProjectArchive及匿名LocalProjectStore、账户MinioProjects（临时SQLite+fake object store），保存/读取完整字节相同；对同一原归档仅去cfzn/mindplus/document.json后两个store均DOCUMENT_DOWNGRADE_BLOCKED，失败后原内容保持。无服务/网络/真实账号或MinIO。

独立核schemaVersion仍1，7个manifest文件全部size/SHA匹配，derived-input.mpcode原archiveSHA及3个source entry逐字节保持，磁盘manifest与包内深等。实际只有1个embedded：dev-DFRobot-arduinoUno@0.0.7，config/main分别匹配当前固定资源精确版本SHA；另2个reference不冒embedded。主控已获此范围反馈，四原包可能属于开发逐项测试，不以当前文件证明同时四包。

当前目录未见普通OBprojection实际产物，等待最终前端freeze，不自行构造冒实际产物。正在变化的前端未重跑；只验冻结后已生成归档。API source loader不写dist，临时存储安全清理；原稿raw/module未执行，0SDK/端口。

证据 tests/evidence/mindplus-web-20261208/c1/api-cross.json、member-hashes.json；复用脚本 tests/mindplus-web-c1-cross-20261208.cjs与members脚本。最终GUI及硬件策略另待主控冻结。

## 第五生产 GUI 实际导出最终交叉（2026-12-08）

两文件独立PASS：用户Downloads的 derived-uno-fields-v2 (1).ob 与 模拟气体传感器.ob 均由root第五认证prod IAB实际chooser导入/编辑/导出。root记录新script editor-2jm6Tt1-，排除了旧tab缓存B46；无modeprompt仅dirty确认、最终error[]，硬件动作0。此浏览器事实归root，不冒本分支亲跑。

本分支逐文件复用实际API validator+LocalProjectStore/账户MinioProjects(fake objects/temp SQLite)精确bytes往返，仅去每份自身sidecar后两store拒绝降级，失败后原内容不变。独立核schema1、全部manifest成员size/SHA、两原archiveSHA与全部rawentry原字节。

fields canonical实际NUM201/PIANO131保留，而原source raw的slider仍200，证明编辑投影不重写原raw；Uno0.0.7嵌入config/main分别仍5a987...3390a/9a4d...283b6。gas保存后2个MQ2/PIN36、Serial9600及完整原source保留。root真实UI已核代码含201、131/500及气体analogRead36>=0；本离线检查不另冒生成或GUI实跑。

证据 c1/gui-fields-api-cross.json、gui-gas-api-cross.json、final-gui-members.json。脚本 tests/mindplus-web-final-gui-cross-20261208.mjs。等待root部署身份另行记录；本分支无浏览器/监听/真实存储/SDK或物理端口，自有任务全部结束。
