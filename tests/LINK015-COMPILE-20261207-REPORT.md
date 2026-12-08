# Link 0.1.5 编译路径独立验收（2026-12-07）

结论：编译修复的定向运行 PASS；整个当前工作区 typecheck 暂未通过，不能据本报告宣称最终构建可发布。

核 source-freeze.json 的两产品 hardware-controller.ts SHA0f10d35e487a25738445b5b0182d6c1fccd3fd1db27b5870c50655064671c9bc、legacy-cpp-submission.ts SHAbcd02d18e087d2037886163a4ac43f440175e0856bc8b9e7e1717d99a58723aa，以及cpp-lifecycle测试摘要，执行前后保持。

独立运行6项相关C3 .15既有测试，使用真实Uno原.mp与用户gas原.mp→当前完整文档/graph/program生成结果→实际HardwareController+HardwareSession→假旧HTTP。compile-only无需端口；upload恰一次build及一次upload，真实返回retained-build作为buildId，提交完整code，engine路径请求为0（fixture对此固定404）。端口是假COM5/Port对象，不是物理连接。

已覆盖额外文件/未知依赖/假SHA副作用前拒绝、完整source/capture与sourceHash绑定、同code但capture/type/module/library/profile的digest窗口变化、创建响应未到取消等待真实job和cancelled终态、build POST丢响应不重发并保持未知busy。正例包括现生成器core依赖；独立再验空依赖允许。

额外独立5场景复用已有真实来源/假传输fixture，仅提取helper，未执行旧EngineHost测试：空依赖compile-only；成功upload后恢复open失败保留成功job/restoreError/原稿；upload POST丢响应保持未知busy且close1/open1不自动恢复、不重复上传；同code端口变化及Link实例变化阻止upload且不关终端。另定向运行2项原hardware释放失败/源码变化及restoreError/取消守卫，均通过。

增量探针初版在busy内调用configure，触发原busy守卫并被假POST包装成未知；修正为明确状态变更注入。曾错误假设实例变化一定保持busy，实际已有build可轮询确认后安全退出，删除该无契约依据期待。上述是测试夹具修正，未改产品。

当前web tsc --noEmit报 test/project-import.test.ts:65 TS7006(message/initial隐式any)，属于并行未冻结导入测试；已报主控，未修改。未重复旧大套件。未知任务不虚构对账，真实job日志保留；票据绑定profile真实字段，缺identity为null；无额外DTO或新engine必需路径。

证据：[independent.json](evidence/mindplus-web-20261207/link015/independent.json)；增量探针：[link015-compile-20261207.mjs](link015-compile-20261207.mjs)。实际运行8既有用例+5增量场景，无GUI、服务、真实串口、SDK下载或实际编译/烧录。最终GUI/Link.15真实编译及认证包由主控另验。

补记：导入revision2后独立单次web noEmit已通过，先前并行project-import.test.ts的TS7006阻断解除；编译两产品冻结不变，未重复运行43项。
