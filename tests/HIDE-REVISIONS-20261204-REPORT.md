# 隐藏版本号独立验收

结论：通过，未发现阻断；本分支未 build、部署或操作数据。

- 既有 project-toolbar.test.ts 2/2 通过：有确认 revision 的干净项目显示“已保存”，启动/忙/未保存更改优先级保留。
- 实际 ProjectDrawer 导出组件经 TypeScript 内存转译和 React 静态渲染，用 revision=15/1 两行验证不出现 v15/v1，当前标记恰 1 个、日期恰 2 行，项目名称和打开/重命名/删除操作保留。不是浏览器视觉测试。
- 只读调用链：Project 仍有 revision，App 仍将 active.revision 传给保存状态并保留 REVISION_CONFLICT/412 与 baseRevision；api.ts 的读取/替换/重命名/删除仍使用 revisionHeader 的 If-Match。改动未删除内部版本语义。

两产品文件测试前后摘要相同：editor-protocol.ts=`11dda3cef17b791b2289fb89b67b86ef299bad0d6707f4df5d954ae2120e5058`，ProjectDrawer.tsx=`108dbf5d56d023bb3bd80b8ba67755c6f890b112dc67c2e8f4161dfb0a0de023`。证据 `tests/evidence/hide-revisions-20261204/react.json`。没有新增验证框架或全量套件。

## 主控实际部署

认证生产构建、标准部署 `20261204T073434Z-653a6b31` 完成，包 SHA `d2c5ddb2d53dfb38038b384bf425bb2ebc14bd82bccf696c9c1791616f3b857d`，服务器退出 0、API 9113。与已上线当日基线 `20261204T055204Z-653a6b31` 比较，API dist 全部 SHA 一致、GUI 摘要相同，editor 只更新共享协议 chunk 引用。没有将前一日旧版本覆盖回服务器。

公网主页实际引用 app-B3zBdj-Z.js，编辑页引用 editor-BL9_7YKC.js，两者共享 protocol-B29mtE-x.js；三个响应完整 SHA 均与生产包相同，共享 chunk 不再含“已保存 · v”旧显示，HTML no-cache，health ok/maker/minio。产品源 SHA 与测试冻结相同。主控结果 tests/evidence/hide-revisions-20261204/publication.json，不冒充独立测试分支执行部署或登录查看用户私有项目。
