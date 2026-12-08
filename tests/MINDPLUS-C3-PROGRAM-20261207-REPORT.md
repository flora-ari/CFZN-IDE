# C3完整程序组件独立验收（2026-12-07）

结论：冻结C3范围PASS，无本批阻断。完整任务仍需前端graph→IR/实际GUI、主板/模块及宿主依赖后续验收。

verification位于program/evidence/verification.json，SHA b41b68a6470cd64b80a6ef1453cc9b36f0c9303b70222523107b9f14a90c14f6。20候选文件摘要全部匹配，C2原19冻结文件保持。31针对测试/collect-source --check/声明strict noEmit独立通过。测试涵盖typed Unicode/显式初值/volatile/scopes/void过程与递归、输入括号及单次表达式、参数副作用不污染IR、board分支、Sections coverage清隐式初始化、可信附加文件、ABI/未知/图环/scope/类型/预算拒绝。

数量：54实例ABI=53静态定义+1动态COUNT；9static helper不当用户积木。四核心原方法体未改。IR明确显式初值与编辑器监视值分离；旧esp32源ID仅掌控板核心语义，不能当本站通用ESP32引脚实现。依赖未解析仍unresolved，不算可编译支持。

独立补验固定fixtures/counter/input.json两次generateProgram全结果相等，输入不变，入口202B与sketch.ino逐字节同，SHA8f860d6893927b79c47a7f1ee9c16cce590cb8ad7af4d7ab367320137a6e0131。没有运行写文件export脚本或改fixtures。证据tests/evidence/mindplus-full-20261207/c3/program.json。

Link提供真实Host编译来源D:/CFZN/CCraft Link/tests/c3-counter-host-compile-20261207.md：精确202B产物经Host→实际executor/CLI→ESP32 core2.0.17编译exit0及bin/elf摘要核验。原IR profile uno-avr，QA按授权使用esp32-4mb-dio编译同源码，不冒称IR曾生成ESP32目标。此编译非本分支执行，未重复编译、未upload/串口，也非GUI链路。

本分支未改C3/C2产品、API或VM，未加载原app bootstrap/VM/Blockly、未操作目标服务/网络/硬件/部署。ADC emitter为固定可信测试夹具，不称真实主板实现。source复现使用只读静态AST，不执行原工厂。
