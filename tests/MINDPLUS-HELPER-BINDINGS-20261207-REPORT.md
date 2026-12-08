# Helper bindings 隔离组件独立验收（2026-12-07）

结论：PASS，可作为后续单一可信目录集成的输入；尚未提升，不能宣称 typed C3、GUI 或 native ready。

候选 verification SHA256 `9528f79167b52dd61ebfde51972e32a33e64f30cb0c4f265b551df3b524a4954`；208 个候选文件摘要全部一致。独立运行 source.mjs --check（3 class / 15 原方法 / 3 helper / 51 source spans）、12 项定向测试和 strict noEmit，全部通过，无跳过。14 个本机 native 资源身份逐 SHA 匹配。未运行会重写冻结文件的 verify/export。

来源检查核原函数名字、参数、body、descriptor 与 helper 自由绑定。真实 SourceContext 调用覆盖 15 方法，原返回均为 undefined；返回值与 readCode 通道分开，原 raw-string 没有包装成 tuple。helper fallback 保留，项目参数入口对非法菜单、缺 context/节点/能力/参数、未知目录在写入前拒绝，参数 getter 不执行。

正反调用顺序保留原首写规则：GNSS getter 先写无参对象后 init 不覆盖，不能将该输出视为有效 native 程序；BLE 默认名先写仍保持；SCI 对象身份、函数数组顺序及代间隔离通过。trusted generated-expression 参数仅接已生成文本，不是用户 JSON 到任意表达式的开放入口。

当前产品 200 文件基线仅有获批 sink 9 源和两份 verification 变化；本候选没有改 SourceContext.callModule 目录。其 fixed 副本只用于隔离证明。后续须合并到单一可信目录，不应复制双目录或重复登记。

GNSS S3/P0/P1 与 Host 尚未闭合，通道 carrier 不代表 Uno/S3 板资格。BLE/SCI 库仅身份检查，未编译、未运行。其余 28 复杂组及 4 自由绑定组仍未解决。本分支未运行原 factory、SDK、GUI、用户脚本或物理硬件。

证据：[verification.json](evidence/mindplus-full-20261207/helper-bindings/verification.json)。
