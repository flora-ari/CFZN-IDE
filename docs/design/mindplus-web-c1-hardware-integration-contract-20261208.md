# 网页导入保存与既有硬件入口接续（主控决定）

2026-12-08。用户要求先把线上旧 IDE 与 Link 0.1.5 分别备份到 GitHub 的 v0.1.5 分支，然后部署本轮 IDE。备份在独立目录和分支处理，不把当前候选当旧版本。以下是已提出阻断的最小实现决定，前端可直接实施，不再等待另一轮设计。

## C1 包成员

批准 `mindplus-web-c1-package-projection-20261207.md` 的四项表示：受审精确包成员保留在 DocumentPackage.files，原版本 sourceId、原包内路径、FileId/内容摘要全保留；canonical.packageIds 引用包，仅这些已精确验证的成员从 canonical.bindings 提升。物理实体继续 SHA 安全路径，媒体和普通资源继续原 bindings 根投影。

VM 临时 projection 和普通 OB 导出必须按原 sourceId/relativePath 重建原成员。完整 C1 仍通过现有 schema/API，不放宽 storagePath、不伪造 alias，不改 source.entries 或历史 adapter 身份。同 ID 异摘要、未知成员、路径穿越或缺字节必须在替换前拒绝。保存重开、换页、普通导出须覆盖真实原包 @版本 路径及完整成员 SHA，失败保持原稿。

## 内部硬件来源与票据

批准 HardwareSource 增加可选内部 `webProgram`，使用已完成 `packages/mindplus-web-toolchain` 的完整 SourceSnapshot（documentId、editVersion、activePageId、mode、精确 board/modules/config/main/raw 来源、菜单、全部源文件与资源及 SHA）。源状态必须深快照，不能只比较生成 code 字符串。此字段不进入旧 /builds DTO，不改变 HTTP 契约。

实际用户编译与上传仍使用现有工具栏、设置弹窗、UploadProgressModel 和一个 HardwareController。前端可增加私有策略/适配模块，将 webProgram 路由到正式 browser client 与纯工具链组件，其余已认证 legacy 工程继续旧 .15 流程。新路径的内部视图状态不能冒充旧服务返回的 Profile/buildId；不创建新 EngineHost、Python、独立串口拥有者或另一套 UI。如需展示网页包的编译配置，视图元数据与服务 Profile 明确区分，不把原 Mind+ core/FQBN 静默替换为旧五个官方 Profile。

两种来源都必须在用户点击后先检查所选主板及串口，再开始环境准备/编译/上传；缺项用现有提示机制。捕获串口实际 ID、Link instance、选择版本，并绑定同一份编译票据；即使代码相同，切板、切端口、换模式、换页、编辑、依赖/菜单变化或实例变化都使旧票据失效。等待任一步骤后、真正编译和上传前再次核当前快照。新建项目的全局板/串口保留及上传帽子规则不改。

串口释放和恢复复用当前 HardwareSession 的受控租约，通过纯组件 SessionAdapter 接入；只恢复本操作释放的、仍属同一实例/选择的会话。未知进程终态、丢响应或未确认取消不得重放命令、登记成功或提前恢复/释放 busy。按原 client requestKey 查询对账。进度与取消沿现有弹窗，不将 WS 关闭当成功，不把 bridge compile 结果塞入旧 uploads。

当前纯工具链冻结 `44948d159fc98ef10cc7fa526b7a95b37d01626cbb012e66c1fd8b070077aa8f` 是首批固定元数据/四个包树的已测实现，尚未宣称所有版本/资源钩子均支持。选择未覆盖组合时须列出实际缺口，不近似匹配或丢额外源文件。后续扩展按精确资源继续，不能用目录数量冒编译通过。

## 交付顺序

先收口 C1 真实 Host 检查与源 freeze，再接硬件策略并交必要测试、当前类型检查和冻结摘要。主控负责统一 recipe 刷新、生产构建、最终原 UI 验证及部署；前端不自行发布或启动真实串口/烧录。备份未在两个远端核实前不切服务器。
