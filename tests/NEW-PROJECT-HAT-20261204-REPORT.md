# 上传模式新建启动帽子独立验收

最终结论：冻结源码与实际 VM 往返通过，未发现阻断。没有真实 Blockly/浏览器布局通过结论；准确部署结果由主控补充。

独立运行既有 editor-archive.test.ts：7/7 通过，含新增归档唯一帽子、两个新建入口捕获/一次提交/普通加载隔离、原生失败回滚及手动草稿/dirty 保留，以及既有归档和128MiB边界。未运行无关后端或全量套件。

`node tests/new-project-hat-20261204.mjs` 直接复用原 bundled VM factory 1180 / GUIStorage 92，仅 bootstrap 暴露模块、不改工厂。读取 GUIStorage 实际默认项目、加载并保存为 defaultArchive；该默认角色可编辑、blocks 为实际空结构，初始帽子 0。调用实际 newProjectArchive(upload=true)，默认非舞台角色得到唯一 event_whenarduinobegin，topLevel=true、parent/next=null、坐标64/64；再处理已生成归档不重复。upload=false 返回原归档，defaultArchive 源摘要与 device 清空状态不变。

按真实调用前提（当前 runtime 为上传模式）将生成归档 loadProject、saveProjectSb3、再次 loadProject：帽子始终恰1，坐标保留，runtime.isRealtimeMode=false，线程0。没有运行绿旗；未接 renderer/audio 的正常日志保留，不冒充编辑区积木截图。无板项目原 VM 仅在有 deviceId 时按归档 programMode 切模式，因此不把“从 realtime 裸加载无板归档不会切模式”误报成新建缺陷；本轮新建捕获当前 upload 模式，实际使用前提已明确验证。

源码核对：NEW_PROJECT 只在默认归档副本应用 helper；LOAD_PROJECT、案例原加载及初始启动无意图时不调用。原生 FETCHING_NEW_DEFAULT 仅在 !nativeNew 时捕获当前模式，load 包装在任何 await 前清空 nativeNewContext，rawLoad 之后不递归调用包装；成功 projectLoaded 在递增 documentId/editVersion 后清 nativeNew，使后续回调不再重复提交。失败回滚关闭 nativeNew 并沿现有原稿恢复，不作为成功新项目。ModeController.chooseMode 没有 helper；单纯刷新/模式切换不插块。这部分为真实源码路径审查，不是亲跑 GUI 生命周期。

证据 `tests/evidence/new-project-hat-20261204/vm-roundtrip.json`，含实际默认 targets、帽子结构及测试前后产品摘要；源码摘要前后一致。测试只写 tests/与已有自有 loader，不操作服务、串口、用户项目或 build/deploy。

最终只读摘要核对：openblock.ts=`0bf49f2831a62b9f2bc721f213ebe818087887354460216449363b85047c1fc6`，editor-archive.ts=`c1c0f77be65eafb2a17ee2ab9c15b063fcfdcba96835dc3c072b69bef9d57815`，均精确匹配既有真实 VM 测试前后记录及主控冻结值，无需重跑。主控通知并行较新 082722 发布包含此候选；本分支未自行核服务器，不把旧 082319 作为最终线上证据。
