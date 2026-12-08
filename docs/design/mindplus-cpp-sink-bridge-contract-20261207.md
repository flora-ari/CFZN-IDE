# C3 与原 SourceContext 接缝实施契约

2026-12-07，主控批准下一批组件实施。采用下列已审提案和首批绑定，不改变当前线上前端或 EngineHost HTTP：

- `mindplus-cpp-sink-bridge-contract-proposal-20261207.md`：SHA256 `27538f2e5550284559e42da25d316df298d6a929c0e82ae1fe8fa4fa0b650b28`。
- `mindplus-cpp-sink-bridge-proposal-20261207.d.ts`：`33b9c7ad2a2fea2aecec2297f702e28fbce8760655232d543e030f05c4c4a360`。
- `mindplus-cpp-sink-first-bindings-20261207.json`：`9434a07c5e3cf222f0341501d55c839b9745962b4bcc24ef3965c61e3c472e1c`。

唯一新增选入为可信构建参数 `sectionSinkFactory`。缺省路径完整行为和输出字节保持；新模式只由 SourceContext 持有活动输出段，C3 持有验证、稳定符号／过程、walker、依赖冲突和文件预算。禁止双重登记、私有表穿透、return 当 addCode、从项目反序列化函数或任意启用模块。工厂必须创建新代；完成或失败后的实例不得再使用，跨代／乱序／重复 token 明确失败。

typed 声明、显式初值和过程仅按已验证身份登记。原 source collector 的 key 排序、首写／覆盖、数组引用和 setup 顺序继续有效。全局 number 为 volatile float，局部／参数 float；监视器值不成为初值。父子 reporter 通道按栈恢复，逐边求值，不对传感器做全程序缓存。任何失败返回空文件，不发布半份程序。片段范围使用可证明的 UTF-16 位置，无法精确映射则标 exact=false。

首批只有 Uno 来源的 `dfr0022_readGrayscale`、`sen0114_readMoisture`、`dfr0076_readFlameSensor` 三条精确绑定；PIN 为 A0–A5 的真实菜单字段。保留原 UINT32_T reporter 含义与 C3 number ABI 的区别。缺参数、任意表达式、不符板型／语言／owner 均诊断。它们不授予其他板或同命名空间所有方法的能力。

事件与线程 IR 本批不开放，沿提案明确 `SOURCE_EVENT_IR_UNSUPPORTED`。复杂模块、字体、自由变量、随机策略及 Python 是后续工作，不填空上下文使其通过。

为与正在验收的 C3 最终 GUI 包隔离，先在 `.runtime/mindplus-cpp-sink-candidate-20261207/` 建立必要组件源码候选和隔离探针。可以复制 program/context 及其必要固定依赖，逐摘要注明基线；不使用系统 junction 指向待改产品后误称隔离。当前 `packages/mindplus-codegen/{core,program,modules,context}` 和前端冻结输入先保持原字节。候选通过、最终 GUI 包捕获并经主控确认接收后，才将最小修改提升回对应产品路径、生成新 verification；不能让本批中间源码进入当前 GUI 重构。

检查依提案第 6 节定向执行：缺省固定输出不变、typed 全局／局部／参数和初值唯一、父子通道、三个完整实际输出、无效调用、跨代、预算和片段。三种传感器均使用原方法实际调用产生程序；再交原 Uno SDK 隔离编译。独立检查的来源、组件运行、编译、GUI 和硬件边界分开记录。完成组件接缝后仍需将真实模块连接到页面，不能以受控 driver 作为用户功能完成。
