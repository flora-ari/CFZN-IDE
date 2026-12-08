# Mind+ 网页直接导入独立验收（2026-12-07）

当前结论：阻断完整PASS，等待late-edit最小修复新freeze。

App7b9523480084a3338ab9bba4d87f8c51c3594734bcd256f9170998a99401daa7/project-import909cd801ec1b9c09f416ec10c5304561c297e0d3b873d00b30927140603233c9候选，5相关定向与当前web noEmit通过，旧TS7006已消除。覆盖无prompt/真实mode、原件与derived非法索引/缺页、OB/SB3/C1原样及raw保全、实际App函数假bridge失败/取消/转换期间模式改变/晚编辑确认。没有真实浏览器结果。

独立具体复现：confirmReplacement时dirty=false/editVersion1；最后GET_PROJECT_JSON await期间同mode编辑使dirty=true/editVersion2；现函数继续LOAD_PROJECT/receive/detach，无再次确认。符合主控同一疑点，已报告且不修改产品。原稿实际GUI的事务未由该fakebridge验证，不冒实体编辑证明。

复现：[mindplus-web-import-late-edit-20261207.mjs](mindplus-web-import-late-edit-20261207.mjs)；证据：[late-edit.json](evidence/mindplus-web-20261207/import/late-edit.json)。待新freeze后只补相关窗口/必要受影响测试，不重复编译43或旧套件。

## Revision 2 精准补验：阻断已闭环

当前结论更新为源码/函数事务层 PASS，最终浏览器仍待统一认证包。新App SHA `2d2f005d224ecae049bd6019eb91b7137a23f9d14cc7e4d00ff50b66e36ff1a4`、project-import旧909cd保持、测试6202e1摘要均匹配freeze。

独立同一真实Uno+实际App函数/fakebridge重演晚编辑：最后GET_PROJECT_JSON期间dirty变true/editVersion2，最终confirm看到该状态，用户拒绝后事件仅GET_PROJECT_JSON两次及confirm；0LOAD/receive/detach，原稿保持。原晚编辑复现证据保留，新证据 late-edit-fixed.json；修复只调整读mode与最终确认顺序，无新协议。

独立单次运行11项project-import测试，全部通过、0skip；当前web noEmit通过。先前TS7006已消除，编译报告中的类型阻断据此解除（未重跑编译43）。本次首个freeze读取命令因工作目录apps/web使用了根相对路径未找到，随后从根成功核对，不是产品缺文件。

真实gas与Uno测试、raw保全及取消/失败fakebridge已覆盖；仍不把函数提取当原生GUI或实际编辑器事务实跑。最终两个文件入口/同包GUI由指定运行器另验。

## 新真实原网页导出：空上传页缺口

主控原站CUA取得的两.mpcode不是synthetic或桌面样本。独立核SHA后，同模式realtime-empty成功进入C1，9个原entry逐字节保持并export重开source不变；两者相反模式均明确拒绝。upload-empty（2000B，stage-only、extensions[]、无device）当前转换拒绝“上传项目尚未识别到受支持的主板”，这是新增真实格式缺口，已报主控，未自行改产品。因此完整网页格式支持不能宣称PASS；revision2的late-edit修复结论仍有效。

证据 real-web-exports.json及tests/mindplus-web-real-exports-20261207.mjs。原网页同模式/相反模式观察归主控CUA，本分支仅执行当前converter/C1纯函数检查。

## 迁移 1.2：真实空上传缺口闭环

独立核source-freeze-v12全部5产品/2测试摘要，当前1.2 definitionSet `9fdd854ee08ea9e371f8760a1b8888d76b5913f63d75c91895f3cda699b78c1c`。只读cpp-definition-set guard通过，历史1.1原manifest及13源归档保持；无--write。

独立重跑两真实web导出：upload-empty/realtime-empty均PASS，同模式导入与C1往返3/9原entries逐字节保全。13项导入测试通过（含默认变量/媒体、零假板帽子、非空未知设备/代码/块/旧格式不滥用空分支），旧1.0/1.1真实完整归档往返+raw页实际新迁移1.2的单项测试通过。web noEmit通过，0skip。旧canonical不重标，当前新迁移统一1.2。此前空上传缺口据此关闭，但不外推其他板型/模块支持。

证据 v12-freeze.json/real-web-exports.json，边界仍为源函数、实际归档与fakebridge；最终浏览器待主控统一包。

## iframe hydration A/B 小冻结闭环

源码69b73abc17d3201345200effc75866dd946b2c52af4de51dd45f0014bf97979f及小冻结测试fd83a72摘要匹配；先复制该精确源码到自有.runtime/qa以免并行接线漂移。独立实际loadProject函数/受控lexical façade 5场景通过：A准备等待中editVersion或document变化、B备份arrayBuffer等待中编辑均0load/stop/title，不用已获取旧backup回滚新编辑；真正candidate load失败仍load backup一次，正常成功仅load candidate一次；finally loading=false。证据 hydration-fixed.json，脚本tests/mindplus-web-hydration-fixed-20261207.mjs。仅函数+stub VM，非真实GUI/VM，不重复旧套件。
