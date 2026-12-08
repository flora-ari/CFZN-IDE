# Mind+ 首批C0独立验收（2026-12-07）

当前结论：已执行范围PASS，最终GUI证据待开发交付。全量目标与未覆盖项仍保留，本批不代表全部积木兼容。

- mindplus-stage.test.ts独立单次5/5 PASS：原module346精确40映射与固定原生ABI输入逐项比对；fields→input/menu、monitor canonical、图连接、依赖推断、未知参数/menu/mutation及upload误用拒绝；原始帮助女巫例程17个video块字段保持且整项目因microbit仍明确拒绝。其他正例标为derived fixture。
- 原VM Pen/Music/touch独立探针exit0：实际注册primitive与真实target，pen大小7/down/up状态、tempo120→150、1拍0.4秒、399ms继续yield/400ms完成，真实touch predicate false→true与帽子线程创建1。音频解码/时钟/碰撞为受控stub；无画笔像素、音频播放、真实触碰或完整GUI证明。首轮缺音频引擎异步预载失败为夹具限制，补音频解码stub后单项重跑exit0，未改VM/产品。
- trusted compatibility definitions定向1/1 PASS：<=及>=共享空text→0/数字/文字规则、每输入valueToCode一次，传感器表达式不重复；该局部generator使用明确facade，不代替最终GUI生成C++。
- 7源码freeze逐摘要一致，未并发prepare/build。TTS/Translate/video仅映射/ABI与拒绝边界检查，不触发真实网络、相机、麦克风；本次未宣称它们的实际联网/摄像运行通过。

证据tests/evidence/mindplus-full-20261207/c0/{real-examples,runtime,targeted}.json。探针tests/mindplus-c0-runtime-20261207.mjs。未运行原包目标、实体/服务/编译/烧录或部署。

最终开发GUI gui-c0.json PASS已只读确认，原VM探针与开发完整GUI归属分列。本分支独立核实际less-equal.cpp：全项目2次ADC、if局部1次analogRead(36)<=0、Serial9600。证据c0/final-gui-cpp.json。主控认证包20261207T041826Z已核API63/完整GUI/9保护/7freeze保持；该包审计来源为主控。本批未发现发布阻断，不代表全量兼容完成。
