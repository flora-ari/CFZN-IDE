# 三原 namespace 传感器页面接入：开发冻结

## Revision 2：卡片图片修正，待主控替代包

090509 的实际 GUI 功能链已 PASS，报告和所有旧失败保存在 `090509-pre-icon/`。实际 App/原 GUI/生产 Worker 完成三卡操作、三个 flyout 鼠标拖入、六 PIN 菜单核对和选择 A1/A2/A3、XML 复制/连接、undo/redo、三 dotted aliases 导入、完整 OB 导出重导入及 source/media 保全。最终实际程序同时包含 String、DFString.substring、SimpleList 和 String 参数 void 过程，每个传感器两个 ADC 读取；0 pageerrors / 0 physical opens / 0 jobs。此功能结果不作为图像视觉 PASS。

卡片白图已确认：三 img 均 HTTP 200、image/svg+xml、complete=true，naturalWidth 为 356/188/356，并非地址或包资源缺失；原 block.svg 两白色路径在白底不可见。只将 catalog 的三个 URL 改为已固定原 menu.svg（6109 B、SHA1072a785…0273），不编辑 SVG、CSS 或卡片尺寸。catalog 是 import 1.2 现定义配方输入，因此同步重新计算未发布的 1.2 manifest；已发 1.0/1.1 原文件不改。graph 身份/生成规则不变。

Revision 2 typecheck PASS；受影响库/模块 9 定向 PASS；definition 检查 PASS。28 文件新 freeze 与原 freeze 分开保存。主控替代构建后仍运行完整真实 GUI，核彩色卡图和同一实际程序/IR/snapshot，才交最终 .16 Uno Work 交叉；090509 不作为最终发布候选。

2026-12-07。产品已落盘、定向检查通过；主控最终包、真实 GUI 与正式 .16 Uno 完整 Work 编译待做。当前 C3 已发布包及其旧证据未修改。本批仍限 C1 完整文档的 Uno C++ 上传页。

三原卡 dfr0022 / sen0114 / dfr0076 各只有一个 reporter，PIN 下拉 A0–A5；本地 blocks/toolbox/translations 与原 SVG 图标按固定 loader 注册，没有 dummy Arduino generator。原菜单/积木图标原字节及 UINT32_T 来源记录在 `vendor/mindplus/source-sensors.json`。卡片为 sourceOnly，加载不安装 SDK；旧 flameSensor 独立存在。

固定 `sensor-bindings.ts` 复用提升后产品 `reviewedSensorEmittersV1`，导入只承认三个精确旧 dotted alias。导入及 graph 均检查模块声明、Uno 来源、PIN 字段与输入形状。Worker 只有选用这三模块之一时才传 `sourceContextSinkFactoryV1`；其它 C3 继续缺省 owner。未执行项目代码，不导入 `.runtime` 候选。

新 raw 迁移身份为 import 1.2.0；旧 1.0 和已发 1.1 manifest 保留。1.1 文件 SHA256 仍为 `48a49b4b738e4922610e3cd4172fab4ef19437e77cc912fb3e28f3dcd07d25dc`，脚本不重算历史源配方。新 graph / import 1.2 摘要包含新模块和提升后 program/context verification。

验证：typecheck PASS。8 个相关 test 文件共 48 项，46 PASS / 2 缺旧可选路径样本 SKIP / 0 FAIL。包括真实 Uno/FireBeetle 原流程、派生三模块 MP 的 C1 迁移和完整 OB 重开、每个传感器两个消费者的两次 ADC、单 setup / Serial.begin、缺声明/错板/未知方法/动态或无效 PIN 拒绝、已发布 1.1 完整文档重开不改迁移身份、生命周期/Work/库过滤/工具箱回归。新增类型检查只修正测试 ZIP ArrayBuffer 类型；既有目录断言增加三个 sensor 类型。未做全库泛测。

命令与完整输出：`.runtime/mindplus-source-sensors-20261207/{typecheck,targeted}.txt`；`node apps/web/scripts/cpp-definition-set.mjs` 和 loader `node --check` PASS。`source-freeze.json` 列 28 产品文件与后端 verification SHA。后续只编辑隔离 GUI runner，待主控包验证真实卡片/拖入/菜单/复制/移动/撤销/生产 Worker/完整 OB 重开，交实际捕获给正式 .16 Uno 编译。当前没有真实 GUI、Host 或实体硬件 PASS 声明。

GUI 运行入口已准备并通过 `node --check`，尚未执行：

```powershell
node apps/web/scripts/verify-mode-preservation-runtime.mjs --bundle=<主控最终web绝对路径> --import-mindplus-source-sensors
```

仅捕获传入 bundle 的不可变资源；实际 App 访客导入空 Uno C1 shell、原模块库三卡操作、flyout 鼠标拖入、PIN 菜单选择、原 Blockly XML 复制/连接/移动及 undo-redo，再实际导入三条 dotted aliases，完整 OB 导出重开。生产 Worker 按当前 documentId/editVersion 匹配结果，输出 `final-gui/gui-{capture,ir,program,snapshot-parts}.json` 和 `gui-generated.ino` 供 Host 交叉。无候选内存替换，不覆盖 C3 旧证据。
