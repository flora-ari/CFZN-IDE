# 网页包原 ID 与 C1 根投影的最小收口建议

2026-12-07，接线中实际定向失败，待主控冻结。产品尚未 source freeze。

真实原包路径 `dev-DFRobot-arduinoUno@0.0.7/config.json` 在 canonical.bindings 中属于合法 logicalPath。现 session.export 直接把活动 binding.path 作 FileRecord.storagePath/aliases；archive.storagePath 仅允许 `[A-Za-z0-9._/-]+`，因此拒绝 `@`。若保留此逻辑 binding、改用已有 SHA 实体路径，schema.validateDocumentArchive:183–188 又要求活动页所有 binding.path 都是实际根 alias，实际定向再次拒绝。没有改 schema/API 或放宽物理路径。

建议沿现有字段解决，不加 schema：

1. 受审网页包成员以 DocumentPackage.sourceId 原完整版本 ID、Package.files 的原包内相对路径与 FileId、完整 contentSha256 保全。FileRecord 实体仍使用安全 SHA 路径；源 source.entries 不动。
2. writePage 先从候选成员建立并校验上述 Package，再仅将这个 Package 已精确包含的成员从 canonical.bindings 提升为 canonical.packageIds 引用。媒体/其它资源继续原 bindings 根投影。未知路径、同 ID 不同摘要不能走此分支。
3. projection() 在返回 VM 的临时归档中，从活动 canonical.packageIds 找到受审网页包，按原 `<sourceId>/<relativePath>` 精确重建实际成员。原完整 C1 存档不用把这个 logicalPath 冒作物理 alias；普通 OB 仍实际携带原路径字节。
4. prepareArchive 继续核 config/main 身份与实体 SHA，不执行工程 JS。canonical.packageIds 的源版本不能换成目录最新值；package.files 的成员集合/路径/hash/size 照原配方核定。

这保持闭合 schema、现 API 的存储验证、Package.files 与原 source 身份；但改变此前“所有包成员也作为 canonical.bindings 根 alias”的具体表示，故交主控统一冻结后再接。独立检查需证明完整 C1 保存重开/原 raw 字节/Package 全成员与普通 OB 皆一致，不将此提案当通过证据。

现失败及源码快照：`.runtime/mindplus-web-frontend-projection-20261207/wiring-blockers.json`。Host 检查使用实际原 VM/原 ABI factory，Blockly 仅原生 metadata observer；尚非最终 GUI。
