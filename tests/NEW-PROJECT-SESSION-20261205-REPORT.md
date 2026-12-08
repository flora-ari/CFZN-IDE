# 新建保留设备与串口独立验收（2026-12-05）

结论：本轮 new-only 外部适配未发现阻断。其余手动场景清单保留，本轮未扩测普通打开、导入、案例兼容策略。

## 独立执行

- `node tests/new-project-session-20261205.mjs`：原 VM 默认项目加载失败基线，Arduino Uno→null，假 socket close 0→1。
- `node tests/new-project-adapter-20261205.mjs`：实际 adapter + 未改 bundled VM + Arduino RPC，upload/realtime新建分别1/0帽子；主板保持同对象，假socket open1/close0，旧block键与runtime登记module清除；受控异常后clearDevice方法与scope恢复。adapter SHA与freeze一致，未重复执行。
- 既有 editor-archive.test.ts 按 `new-project|new upload` 筛选，4/4 PASS。覆盖入口意图一次消费、普通load未进入scope、原生新建失败后归档/手动稿/dirty恢复且不触发成功替换回调。此部分为源函数抽取的受控测试，不冒充完整GUI回滚。
- freeze 7文件SHA全部匹配；editor-archive保持原帽子SHA c1c0f77be65eafb2a17ee2ab9c15b063fcfdcba96835dc3c072b69bef9d57815。当前完整GUI的178 VM/15 Blockly模块对既有原版摘要逐项相同。

## 范围审查

`withNewProjectDevice`仅由两种新建入口包裹加载与必要回滚；普通加载没有creating意图时不进入scope。scope finally恢复manager.clearDevice；scope内部仍清monitor、舞台扩展、设备模块，同板走refreshBlocks而不重建外设。没有全局所有归档overlay。

## 证据边界

原VM探针使用假wire、store/Blockly就绪facade；旧module经公开runtime API登记，未完成真实toolbox模块加载。未挂载GUI，未证明完整HardwareSession/options/Profile或手动代码UI。缺renderer/audio日志符合无渲染/无音频探针范围。GUI两入口、同session及UI源码清理须以开发最终GUI探针独立注明来源；本报告不宣称本人浏览器验证。未操作真实服务、Link、串口、烧录或部署。

证据：`tests/evidence/new-project-session-20261205/{raw-clear-chain,adapter,freeze-protected}.json`。GUI共用断言模块：`tests/new-project-gui-scenario-20261205.mjs`，强制expectedMode并以blocks键检查旧ID，前置检查旧广播变量和手动稿确实存在；模块ID仅实际提供时覆盖。

## 手动源码残留修复后补验

最终openblock 2f4c838437997e1791cbfc92d6629fcfab2d693e33a9692622655332240bd81e / adapter 51412c3259c035e51562b24201a15df54e3228455f7666e7f9a945b487da1056。独立原VM+adapter重跑PASS，4项既有new定向重跑PASS；freeze 7摘要全部匹配。新增无板scope实际加载仍无板、不自动选，成功和异常后creatingNewProject均归零。证据calls最后一次close来自探针明确调用原manager.clearDevice以进入无板场景，不来自两次new；两次new均close0。源码仅creating/new scope清旧source，备份在清理前，失败通过原稿metadata恢复；完整GUI手动稿清理仍由开发最终探针确认。保护字节沿用本轮先前178/15证据，不重跑。

## 开发最终GUI证据（主控已复核，非本分支浏览器执行）

来源：apps/web/evidence/new-project-session-20261205/gui-new-project.json，最终013036产物editor-MZ7ekixf.js，SHA256 2df665021138c098472fdb65493911e676b6c46799fcea2bf70c76f81132c970。主控已读结果并看图：ESP32两入口×upload/realtime四次new，COM11/serial-1/Profile/options保持，主动断开前open1/close0；帽子1/0，旧手动稿/积木/module清除，生成器可用，pageerror0。最后主动disconnect后再new不重连，最终close1属主动操作。本分支仅引用开发与主控提供的GUI证据，未亲自运行浏览器；结合独立原VM/adapter与定向测试，本轮未发现发布阻断。部署结果由主控另行确认。
