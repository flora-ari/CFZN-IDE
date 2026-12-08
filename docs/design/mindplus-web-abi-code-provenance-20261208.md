# ABI 发布收口：代码输入与封面资源分离

本次只调整 producer 的来源身份和校验。完整 ABI R2 已先备份到：

`.runtime/mindplus-web-abi-history/116b3bf704c11dc9e5bb208aa5688c80cae03412861dbd9cd9bdd3731ffc5e63/package`

550 个物理文件与原 `source-freeze.json` 逐项 SHA 核对通过，无覆盖旧 R2。新组件 freeze 为：

`e146d1b1d1d75c1265b3a88292e1018e16a0adbfefe3d374e2e812df2dc870ad`

清单含553个文件、39,581,709字节（清单自身另计）。

## 输入校验

新增 `tools/code-input.mjs`。它固定核验两份来源原件：

| 包内历史输入 | SHA-256 |
| --- | --- |
| `provenance/resource-code-source-lock.json` | `3ba0a3f57a0917f70d39f39916ee62c2fae2d663a4cadf65045491863fbeff0a` |
| `provenance/resource-r2-source-freeze.json` | `dc984469ef24595106753a5f6099d77aa1e12429eea0f476055a709b6bc3fea3` |

旧 R2 资源 freeze 作为带 SHA 的历史出处保留，并核其 code lock 条目。实际输入 source-lock 必须与包内固定副本逐字节一致；每个 mode/resourceId 的 config/main 均须匹配历史清单的路径、大小、SHA，读取实际对象时再次核大小与 SHA。原 collector capture 的固定 SHA 仍照原工具核验。原转换算法未改。

producer 不读取最新整个资源包的 freeze 来生成 ABI 来源身份；封面由独立 asset-lock 管理。`source-lock.json` 的 resourceSourceFreeze 改指包内历史原件，并明确 `historical-r2-code-source-provenance`。新增 CLI 参数 `--resources-root` 仅用于选择本地构造输入，不影响输出记录，因此活动 R2 与独立 R3 的 code 输入产生同一套 ABI 字节。

## 精确差异

对照原 R2 清单，545个原文件 SHA 完全相同。registry、transforms、literal imports、全部生成代码、collector、runtime、types、ledger、定义观测和默认完整 C++ 结果均未变。

修改4个原文件：`tools/build.mjs`、`source-lock.json`、`README.md`、`verification.json`。新增4个文件：上述两份 provenance 原件、`tools/code-input.mjs`、`test/code-input.test.mjs`。本次没有修改资源包/public/前端/API/Link，也没有混入14项宿主提案。

## 检查结果

以下均 PASS：

```powershell
node packages/mindplus-web-abi/tools/build.mjs --check
node packages/mindplus-web-abi/tools/build.mjs --check --resources-root .runtime/qa/mindplus-web-resources-r3/package
node --test packages/mindplus-web-abi/test/code-input.test.mjs packages/mindplus-web-abi/test/revision.test.mjs
node apps/web/node_modules/typescript/bin/tsc --noEmit --strict --lib es2022 packages/mindplus-web-abi/index.d.ts
node packages/mindplus-web-abi/tools/freeze.mjs --check
```

两套完整构造核对均为523包/520成功变换/3原拒绝/58方法/86闭包；定向测试2项。新测试证明 cover inventory 改动不影响代码输入，且篡改 code lock、config、main、固定 code lock 副本或历史 freeze 都拒绝。原 R2 的16项检查单独作为已冻结历史结果保留，本轮没有冒称重跑它们。无自有运行任务。

## 证据

- `.runtime/qa/mindplus-web-abi-code-provenance-20261208/comparison.json`，SHA `fd5688a4b2b1a210cb240fd5d08d335abec4821727bb73d817b5a0a8a64aa457`，列出每个原文件的保全及精确差异。
- 同目录 `verification.json`，SHA `3d10e6063b66d5cf6f7c4c3a44f5ebd9ca43409f854c8fbb0385c55f2d70e968`，记录输入、备份、检查及产物摘要。
- 当前组件 `verification.json` SHA `ac83457e1217475bd7b54d225f08a0b183345b2561e0fa071eb44ef660859b45`；`source-lock.json` SHA `ebd4e4cd8d691d5c98f2ec13d105374f7571574f60c0a6e2afdf23456e95abf4`。

资源 R3 可由主控按原计划提升。只有 code source-lock 或 code 对象发生真实变更时，ABI 才需新一轮明确的代码输入 revision；封面变化不会绕过任何代码摘要校验。
