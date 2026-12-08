# SourceContext sink 隔离候选独立验收（2026-12-07）

结论：PASS，可按冻结的 9 文件清单提升组件；本报告不代替主控安排的 Native 编译验收。

候选位于 `.runtime/mindplus-cpp-sink-candidate-20261207/`。verification.json SHA256 为 `9b4e32b8167b277d7f7559240a8f368f83dce6a2c4a37703e403f4ea8803cabd`。独立核对 239 个候选文件摘要及 200 个产品基线文件，全部一致，产品变更数为 0。

独立运行隔离候选 sink/program/abi 测试共 46 项，全部通过，无跳过；sink-types 严格 noEmit 及 4 个入口语法检查通过。未运行 verify.mjs 最后的 export-sink 步骤，避免重写已冻结 verification.json。

默认路径的 4 份完整返回对象与基线深等，包括摘要。sink 路径使用单个私有 SourceContext；选择 sink 时 C3 Sections 为 null，没有第二套活跃段。定向覆盖 typed 全局/初始化/局部/参数、段排序、嵌套 reporter 每条边独立求值、token 所有权/LIFO/单次消费、跨 generation 隔离、预算、异常 finally 封口及 finished/failed collector 禁止重用。未开放事件/thread 根。

三项真实源绑定均独立重新生成，输入不变，完整结果与冻结结果深等，完整 sketch 字节一致：

| 绑定 | PIN | 字节 | SHA256 |
| --- | --- | --- | --- |
| dfr0022_readGrayscale | A0 | 275 | cdc1a755baa1789a6e6057e775775c211628e8ad96a94f62be1d32441214a00a |
| sen0114_readMoisture | A1 | 275 | e2d736d0b0b064a302eab25ce0db3db715d2915c75fb08e9ca91f1d2bde94384 |
| dfr0076_readFlameSensor | A2 | 275 | 19c1e0e8a51bb4513768752284e5384702053ff7e5994be17a0f979f80bec996 |

绑定只允许已审查的 Uno A0–A5。缺上下文、其他板型、未知模块、A6/A7、事件/thread、冲突名称和非法 token 明确拒绝；没有把模块返回值直接当 addCode，也没有自动缓存传感器求值。

证据：[verification.json](evidence/mindplus-full-20261207/sink/verification.json)，含 9 文件提升摘要。验证限于隔离纯组件和源审查，未提升产品、运行原 Mind+ factory、GUI、SDK 编译或硬件。

## 2026-12-07 精确提升补核

主控/后端已完成提升。本分支只读核验 9 源文件与先前隔离候选 SHA 全同；新 program verification SHA `f25ae074f09a5c937c30236ef392da7d47e737c91c52e09d4f87fe16d2374cb4`（33 文件）及 context verification SHA `8ae4daae187f6606a5c15f35791c903060ccd1b617e25b48805e0daf8cea8282`（17 文件）及其文件摘要全部匹配。原 200 文件基线仅批准的 9 源及两份 verification 变化；core/modules 与原 SourceContext 源保持。未重复 46 项测试，未由本分支提升产品。
