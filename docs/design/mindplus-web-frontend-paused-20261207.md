# 前端任务暂停记录

2026-12-07。按用户最新指令，记录后暂停；等待用户明确叫开始。此前编译、导入及全目录任务均不自动接续，不回退当前修改。

## 已完成：Link 0.1.5 编译路径修复

本轮已修改产品：

- `apps/web/src/hardware-controller.ts`，SHA256 `0f10d35e487a25738445b5b0182d6c1fccd3fd1db27b5870c50655064671c9bc`。
- 新增 `apps/web/src/legacy-cpp-submission.ts`，SHA256 `bcd02d18e087d2037886163a4ac43f440175e0856bc8b9e7e1717d99a58723aa`。
- 修改既有测试 `apps/web/test/cpp-lifecycle.test.ts`，SHA256 `3fc0f02141d75a1243543e09be5410761ab64cb97d8e704929dcd40a44609bc3`。

C3 单 INO/core-only 复用 `/builds` 的真实 buildId 与 `/uploads`，完整捕获/依赖/模块/Profile/库引用参与一致性校验；异步摘要期间同源码但完整输入变化也阻止上传。正常路径不再请求 EngineHost。额外文件及未映射依赖明确失败。保留既有取消、提交结果不确定及自己终端释放/恢复流程。

最后已完成验证：`npm run typecheck --prefix apps/web` PASS；五个相关文件共 43 项测试 PASS、0 失败、0 跳过。文件为 `cpp-lifecycle.test.ts`、`hardware.test.ts`、`upload-progress.test.ts`、`upload-service-recovery.test.ts`、`cpp-graph.test.ts`。使用真实 Uno/气体项目转换与生成源码，以及受控假 Link/串口；未执行真实编译、上传或实体操作。

冻结清单及原输出：`.runtime/link015-frontend-20261207/source-freeze.json`、`typecheck.txt`、`targeted.txt`。该冻结只覆盖上述两个编译产品文件，不覆盖下列刚修改的导入候选。尚未进行最终认证包 GUI 验证；本分支没有运行 build/prepare/deploy。

## 已落盘但尚未验证：无模式询问导入

按主控冻结的 `docs/design/mindplus-web-import-v1-contract-20261207.md`，已局部修改：

- `apps/web/src/App.tsx`：移除导入时 `window.prompt`，新的 Mind+ 原件经 `GET_PROJECT_JSON` 读取真实 `programMode`，转换和替换确认后、LOAD 前再次校验模式；普通原件路径不新增模式读取。
- `apps/web/src/project-import.ts`：`ImportAnalysis` 增加内部 `importMode`，按原模式元数据识别；`selectImportPage` 已改为接收当前模式并选择对应页面，拒绝不匹配/Python/无效索引/缺页。

**这两文件仍是未验证候选，尚未完成，也未声明可构建或可发布。** 既有 `project-import.test.ts` 仍按旧 prompt 参数测试，尚未适配新函数签名；暂停后不要把此前 typecheck PASS 当作整个当前工作区 PASS。模式优先级、旧格式边界、当前稿确认、全部 raw 保全和实际双入口 GUI 均待后续继续。`session.ts` 本次没有改动。

改动前精确副本位于 `.runtime/mindplus-web-import-frontend-20261207/before/`，包含上述两产品文件和 `apps/web/test/project-import.test.ts`。只作保留，不自动回退。

## 其余待继续任务

统一网页目录/版本投影及完整主控、模块兼容工作仍未完成。已交设计为 `docs/design/mindplus-web-frontend-20261207.md`；原目录与包捕获由主控维护于 `.runtime/mindplus-web-20261207/`。尚未消费或执行全量包，不自动恢复已回退的 sensor/sink/B2/EngineHost/Python 候选。

## 活跃任务

本分支没有尚在运行的命令会话、GUI、浏览器、测试、构建或网络任务；最后工具调用均已返回。未启动或停止用户服务/进程。此记录落盘后保持暂停，等待用户明确恢复。
