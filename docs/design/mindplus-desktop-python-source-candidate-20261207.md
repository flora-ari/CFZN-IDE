# 桌面 Python 原方法候选

根据已独立核验的 module3415 桌面 Python 审计 `14d5a2f3cf2b0b45c1e3cc4d708066e5a25ab684a66b14cea63f6c73556e0ae6`，主控在 `.runtime/mindplus-desktop-python-modules-candidate-20261207/` 建立普通隔离源码副本。

固定目录保留 89 个注册项，提取 64 个纯类、340 个方法槽；其余 25 项保持未开放。这个数量与 MicroPython 的 64 类／506 槽不同。逐函数保留原 function expression、参数、body、descriptor、命名函数和同类静态引用；移除的构造器均只包含 Babel classCallCheck。生成脚本静态读取固定 ASAR member 并核 SHA，不执行原 factory/bootstrap/import。3 份原 notice 字节保留，候选 NOTICE 明确来自桌面 module3415。

冻结 `verification.json` SHA256 为 `764d3893853111b77d5651aac2e91a8ac3601c8fab247541fa1a5a80e87ea8e8`，77 个文件。主控已完成 source --check、4 项实际原函数调用检查和 strict 声明验证；独立测试正在补核逐 340 方法源表达式和冻结身份。

调用检查只用 recording receiver：算术的二元表达式输出、Data 的原静态符号 helper、字典／列表的语句与 reporter 区别、缺 context 前置失败、全部 89 目录的可用／拒绝状态。不执行 Python，不创建网络／文件操作，不把输出中 import 或 file 语句当作已安装或运行。

本候选尚未提升产品。后续需要单独的桌面 collector、参数和类型 ABI、完整文档语言页、原生 GUI、包资源和 CPython 宿主关联；不能沿 MicroPython collector 或 C++ sink 拼接。逐方法依赖和事件／随机／自由引用仍需明确闭合，不能凭整个 registry 名称开放兄弟方法。此前已冻结的 MicroPython 候选以及当前 C++ 产品组件保持原字节。
