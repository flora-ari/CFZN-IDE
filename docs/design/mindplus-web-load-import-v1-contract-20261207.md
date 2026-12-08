# 原件在真实 iframe 归一化：内部项目请求增量（主控冻结）

批准 `mindplus-web-load-import-bridge-20261207.md` 的具体 `LOAD_PROJECT` 可选字段：

```ts
import?: { fileName: string; pageId: PageId; mode: 'upload' | 'realtime' }
```

这是 App 与现 iframe 的同源内部项目请求，不是 Native Link／HTTP 新接口。仅实际新网页、非空、需要正式 web ABI 的原件使用原始 bytes 加该字段；普通 OB／SB3／已保存 C1、已审旧 MP 路径及空网页 import@1.2 保持。新文件分析确定页面和当前模式，不新增模式 prompt／自动 URL 导航。字段为闭合对象，filename 后缀／字节限制、pageId实际存在及模式重核；不能以把已有普通工程改名成 mpcode 来绕过路径。

App 先静态 analyze/select，最后真实 mode 读取在最终 confirmReplacement 之前；确认后一次 LOAD。iframe 再独立 analyze 原件/模式/页，使用真实当前 VM／Blockly 的定义期能力准备候选来源、完整 C1／精确注册映射；父页不构造假 runtime。候选全 raw／素材保全、精确版本 hydration、注册清理、canonical 内容和迁移身份验证全部在清旧 VM 前完成。准备后再次核 documentId/editVersion/当前mode，旧输入竞争即拒绝；backup await 后尚未开始替换也须核版本，不能用旧 backup 覆盖后来编辑。真正开始 vm.loadProject 后的失败才恢复原稿。

新迁移 `ccraft-mindplus-web-import@1.0.0` 与独立 definition-set，绑定实际 registry/projection/core 与规范化来源，不改已发1.0/1.1。iframe 拥有当前完整 session；成功 reply 沿现 EditorSnapshot（含 DocumentSummary），无需将 raw 再回传父页然后二次 LOAD。导出／保存从真实 iframe 完整文档捕获。session.ts 变化如影响未发布 import1.2 recipe，先保持历史小freeze证据，root最后刷新候选定义集并最小复验，禁止暗改已验证SHA。

前端现获准完成 App/editor-protocol/openblock/session 与七外部组件的真实 Library／iframe接线，不再停在未接候选。使用正式 b521 ABI（后续 R2 新版另核）与已供应 R2 catalog，先四固定包原生定义/菜单/生成/实时假字节与真实保存重开，再全量扩展 ledger；原 UI／VM／Blockly保持。可修改自己范围的必要入口，不能为实现效果删 generator 准入或跳过未知图节点。

补准入 central-dispatch 实际不可达的处理：生产不抽取／暴露 webpack require，不用测试服务表冒原 dispatch。仍经原同步注册 API、实际 loadedMap/类别/primitive 证明注册，外部 registry 持有 own proxy与serviceName。原卸载后不可达的 dispatch service 允许保留惰性壳，显式撤销自有 proxy 的方法捕获／handle／订阅并在调用时抛已释放错误；不提供空 getInfo/no-op 冒运行能力、不删除未知服务。现有可达同对象类别尾移+原 unload API 处理保持，清理仅自己的 exact references。此为原 API 限制的实际兼容，不修改原工厂或 VM 字节。

冻结后必要验证覆盖两个实际chooser的accept、无模式prompt、同模式新网页原件、未知/缺源码/模式变化保稿、候选hydrate后编辑和backup期间编辑、真实原生proxy中间项卸载、原ID/包成员/媒体与完整或普通归档保存重开。最终根同包 GUI 与存储／CLI联合验收；本条授权接线，不将受控四样本或目录数量当全部功能完成。
