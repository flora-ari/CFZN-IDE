# Python 与 MicroPython 生成器来源盘点

2026-12-07。读取既有应用层注册图中的 `python-or-micropython` 注册表，逐项解析真实默认导出和类方法。没有执行原应用、工厂、用户项目、Python 或设备命令。可重现脚本：`.runtime/mindplus-python-audit-20261207/audit.mjs`；完整范围、摘要和直接绑定图见同名 JSON。

75 个注册出口全部定位到实际类，包含 844 个方法槽位：824 个实例方法、20 个静态方法。71 个实际来源文件均与已有 ASAR 成员摘要一致，2532 个 descriptor/function/body 范围重新核对通过。未发现另行赋给这些类或 prototype 的方法。8 个空方法槽位保留，不能算作有效功能。

按当前词法扫描，64 个类可进入纯方法提取审查，7 个类需要模块绑定审查，3 个类涉及环境适配，1 个类有未闭合自由引用。这些是来源分组，不是可导入、可生成、可执行或已支持的积木数量。桌面 Python 与各板 MicroPython 仍需按原语言／主板注册和实际执行器分别建立关联。

`operator` 的四处未闭合引用为：`operator_join` 的 `code`，以及 `operator_letter_of`、`operator_contains`、`operator_round` 的 `parameter`。先记录原参数表、引用和范围，不擅自补变量使其看似成功。`control`、`esp32`、`radio` 的环境引用也需要明确适配；模块绑定组包括 maxbot、maqueen、mpyMqtt、mpyTimer、telloesp32、obloq、obloqMp。

原 Python 调度器同样有 `func.call(this, block, parameter)` 和独立 `currentCode` 通道；这次未把 return 自动当输出，也未运行第三方扩展。JSON 中 `contextMethodsOutsideCppReference` 只是与既有 C++ 上下文接口的比较，不能当作 Python 上下文已闭合。`addInclude` 的字面头文件观察不覆盖 Python import、pip 包、板载库或固件依赖。

下一步需要独立核对本清单，再提取 Python 自身的初始化、参数、优先级、代码段收尾与媒体／文件需求，按桌面 Python 和逐板 MicroPython 分开接入。不能把已验证的 Python 3.8.5 宿主或 C++ 生成器当作这 75 组功能已经可运行的证明。
