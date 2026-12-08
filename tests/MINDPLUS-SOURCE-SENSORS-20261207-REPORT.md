# 三 sensor 前端独立验收（2026-12-07）

源码层 PASS。28 冻结文件、4 产品依赖 verification 及历史1.1 manifest摘要一致；当前定义配方只读校验通过，web noEmit通过。

按名称只运行 cpp-graph.test.ts 的3项相关测试：三模块derived导入/完整C1往返与每sensor两次ADC、非法导入/graph不变拒绝、已发布1.1文档身份保留；3/3，无跳过。另用实际旧frontend-complete.ob执行当前session parse/export/reparse，1.0页面/原source深等。未重复旧套件。

映射仅dfr0022/readGrayscale、sen0114/readMoisture、dfr0076/readFlameSensor及3精确dotted alias；Uno C++ A0–A5，UINT32_T元数据保持。PIN缺失/额外/活动input/A6/A7、错板、未声明模块和未知alias明确失败。Worker只为实际声明的sensor选入产品emitter和单SourceContext sink；无sensor仍走原默认路径，不导入.runtime候选。

1.2身份从当前配方生成，1.0/1.1保留历史身份且旧canonical可读。derived三模块样本不是找到的原Mind+例程；测试不证明真实GUI操作或Native编译。最终认证bundle GUI由开发运行，实际C++后交主控/Native交叉，本报告待其证据补记。

证据：[verification.json](evidence/mindplus-full-20261207/source-sensors/verification.json)。本分支未build/prepare、改产品、操作服务或硬件。

## 图标修正冻结补核

新 freeze SHA `1a9ff721ddeb3b0fbd9bb716d99b4407c3ac6df0ac50bb0df9fa7c04068ba2c3` 独立匹配，28 文件中仅 catalog.ts 与未发布 import-v1.2-definition-set.json 两项摘要变化。cpp-definition-set.json 未变；4组件 verification 与旧1.1 manifest摘要均保持。卡片 iconURL 当前使用同源 assets/menu.svg。未重复逻辑测试。090509-pre-icon 是开发修正前完整GUI证据，不作为最终图标或最终Worker身份验证；等待新认证包证据。核验记录见 evidence/mindplus-full-20261207/source-sensors/icon-freeze.json。
