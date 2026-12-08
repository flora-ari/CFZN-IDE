# Mind+ 导入独立验收计划（2026-12-07）

仅只读准备，等converter/契约冻结后单次定向执行；不运行目标程序、绿旗、编译或硬件操作。

## 真实样本事实

样本目录：.runtime/mindplus-import-20261207/samples。

- official-qr-0.mp：真实ZIP；project.json为page0/page1/page2/pageIndex，多页。page0空白舞台；page1为microbit与dfrobot-huskylensv2-thirdex指令，包有thirdex脚本；page2为unihiker/pyserialPort与pythonBase_main_functions。应按用户选页分别验证，不能把整个真实文件一概当成功正例，也不能只因非选页有不支持内容就假定拒绝策略。三页costume/sound媒体引用均闭合。
- official-qr-1.mpcode：真实ZIP；根targets；config.appInfo.id=upload。扩展ext-DFRobot-SEN0638@0.1.8、dev-DFRobot-microbitV2@0.0.3，不支持扩展/板型须明确拒绝。媒体闭合。
- official-k10-compost.mpcode：真实ZIP；根targets；config upload；K10及ext-drobotnyx-expansion指令。媒体闭合，另有内嵌图片字段，不能把仅costume/sound闭合等同所有特殊资产已支持。

三样本当前可证明真实容器识别、多页和不支持场景，尚无已核实常用Arduino非空正例。后续官方Uno样本须保留原文件与SHA；派生变体明确标记fixture，不冒充官方原件。既有convertedBMP.ob不能替代原.mp。

## 冻结后必要验收

1. 原.mp多页：展示真实页选项与pageIndex默认；取消零LOAD/原稿不变；仅所选页导入；不执行包内thirdex脚本。
2. 原.mpcode：依config模式识别，明确板型映射，保留变量/字符串/列表/广播/过程与输入字段语义；由真实Uno正例验证非空积木，原VM加载、保存/重载媒体闭包，不绿旗。
3. 未知opcode、未知扩展/thirdex、Python/MicroPython、缺失媒体/坏JSON/坏ZIP在替换前拒绝，列可操作原因，不静默删除积木。静态特判不代表所有标准同名opcode都兼容。
4. 对App beforeLOAD转换链与原VM分别验证，不能仅converter结构PASS；成功一次LOAD，失败/取消保留title/dirty/手动稿/原项目，保留现硬件互斥规则。
5. 128MiB输入、256MiB展开、project.json 5MiB；路径/重复关键条目等畸形归档按冻结规则处理。原.ob/.sb3与旧Mind .sb3结构分流，SB2按现契约保留，不用扩accept代替格式适配。
6. 不改178VM/15Blockly；只核必要候选摘要与已有保护证据，不重跑无关全套。

边界：本计划仅检查真实样本JSON与媒体文件存在性，未证明转换或原VM成功。当前没有新运行测试，也未更改产品。
