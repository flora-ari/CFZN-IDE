# 当前网页版本选择与精确源码供应缺口

只读结论：595 个 descriptor-only 不能全当作无关历史。当前 Windows x64、空 NativeFacts、固定 raw 主控上下文中，实际 selector 会优先选择 **55 个尚未采集的上传模块版本**，涉及 **7 个当前主控、226 个支持组合**。另外两份既有官方 `.mpcode` 原件明确引用 **4 个** descriptor-only 版本；与前述集合不重叠，所以当前可给主控决策的具体补采集合为 **59 个精确 mode/resourceId**。这不是下载授权。

## 输入与判据

- 固定 catalog `4d6f8c0fb6243081eb77369334b2e80a0a13e0fcb8c68b387f83f4f736e00b52`，共 1059 版本／464 code-pinned／595 descriptor-only。
- 直接调用当前 `apps/web/src/extensions/mindplus-web/selector.ts` 的纯函数 `mergeVariants/chooseCardVersion/supportsBoard/selectPageKind`；没有重写默认版本，也未执行任何原包 factory。
- 平台明确为 `{os:'windows',arch:'x64'}`，builtin/local 输入为空，NativeFacts 为空。remote device 走实际平台过滤，remote extension 不加设备平台过滤。
- 每个设备组通过 `chooseCardVersion(group,{},null)` 选当前卡片版本，得到 23 upload／15 realtime，38 个均已 code-pinned。BoardContext 使用该版本原 raw 行的 `deviceId/version/config`，与 `CatalogSource.variants()` 一致，未合并独立 config 来改变谓词。
- 模块选择严格走原顺序：pending → loaded → test → 当前支持版本（若有）→ downloaded → `compareCardVersion` 排序最后项。当前场景没有前四类动态事实；`supplied/code-pinned` 不视为 downloaded。
- 支持按原 `supportsBoard` 的 stage、runtimeVersion、upload supportArch 优先及 supportDevices 的字面 `^/~` 切片规则计算，没有改为标准 semver。

机器结果与逐 resourceId／mode／version／sourceBoard／boardVersion／codePinned／判据在同目录 [JSON](./mindplus-web-version-availability-20261207.json)。其 `selectedMissing` 是 55 个版本及所有 226 个当前板见证；记录所选版本、当前原 runtimeVersion、最新已采集版本与其被拒原因。`selectedBoards` 列全部 38 个当前板身份。

## 当前板选择实际需要的旧版本

当前板 × 全远程模块组加独立 stage/no-board 检查共 9418 次纯选择调用。226 次命中 descriptor-only，**226 次均 `supportsBoard=true`**，没有把“不支持时仍展示最新卡片”的 fallback 算成兼容请求。55 个精确版本全部在 upload；realtime 当前 15 板与舞台检查未命中 descriptor-only。

| 当前原主控／版本 | 选中 descriptor-only 模块数 |
| --- | ---: |
| `dev-DFRobot-telloEsp32@0.0.6` | 32 |
| `dev-DFRobot-dfrobotKitRob0148@0.0.6` | 38 |
| `dev-DFRobot-handpyEsp32@0.0.7` | 1 |
| `dev-DFRobot-dfrobotKitEdu0047@0.0.6` | 41 |
| `dev-DFRobot-dfrobotKitRobt0137@0.0.6` | 36 |
| `dev-DFRobot-dfrobotKitRob0147@0.0.6` | 38 |
| `dev-DFRobot-dfrobotKitRob0135@0.0.5` | 40 |

例如 telloEsp32 当前版本的 raw runtimeVersion 走默认 `0.0.1`，`ext-DFRobot-SEN0248@0.0.1` 被原支持规则选中，已采集更新版本被 runtimeVersion 门槛拒绝。其他缺口还出现最新版本被 supportDevices/version 谓词拒绝；不能为了使用已采集 main 改选最新。`DFR0486` 在不同当前板下分别选 `0.0.3` 与 `0.0.5`，须保留为两个源码身份。

这 55 个版本优先补采其精确 `config.json/main.js` 才能消除当前选择层缺口；是否定义、生成、运行闭合仍是后续 ABI 的独立判定，code-pinned 不表示功能已支持。

主控指定的补采计划已写 `.runtime/mindplus-web-20261207/version-sources/PLAN.json`：55 个当前优先版本加下述 4 个原件精确版本，去重为 59 版本／118 个固定 config/main URL。逐项带 raw source SHA／数组位置与本 JSON 证据 pointer；未获取的 body SHA／size 保持 null。计划 SHA `870e094ff40183194bee71a6d5e8c00ed43c458261abfcf5dc0a2b4f358ef997`。本分支未执行 HTTP。

## 已知真实项目的精确版本

仅静态读取既有 ZIP 的 `project.json/config.json`；未载入项目、执行归档或访问网络。

| 既有原件 | mode | 原 extensions[] 精确身份 | codePinned |
| --- | --- | --- | --- |
| `official-qr-1.mpcode`，SHA `ec9c76d3…da2a75d` | upload | `ext-DFRobot-SEN0638@0.1.8` | false |
| 同上 | upload | `dev-DFRobot-microbitV2@0.0.3` | false |
| `official-k10-compost.mpcode`，SHA `2850bff9…829159d` | upload | `dev-DFRobot-unihikerK10@0.0.1` | false |
| 同上 | upload | `ext-drobotnyx-expansion@0.0.4` | false |

它们在当前 raw catalog 均有精确记录，不能用当前设备默认卡片或新模块版本替代。来源为此前已下载官方样本，不冒称本次重新进行浏览器导出。主控实际原网页导出的 `upload-empty.mpcode`（SHA `bfb9acc4…f9b370`）及 `realtime-empty.mpcode`（SHA `e9d0dbfd…2ee24e3`）两件 extensions 均为 `[]`，本身不能证明其它旧版本已经不需要。

## 条件覆盖及不能全局推断的字段

额外只读遍历所有平台可见的历史设备版本（仍不改默认）后，发现总计 98 个模块旧版本可能在某个明确历史 BoardContext 下成为支持的首选；其中 55 已在当前板集合，另 **43 个仅条件性候选**。JSON 的 `historicalAdditionalConditionalMissing` 逐项保留一个真实 raw 板／版本见证及组合数，不能把它们直接标为当前实际选中或追加自动下载任务。

当前 API/纯模型没有全局实际浏览器的 NativeFacts（pendingDownloads、loaded、loadedGroups、test、downloaded），也没有所有用户的 exact project versions、当前选择板／版本、builtin/local 覆盖及其它 OS/arch。上述事实会改变优先级；`exactProjectVersion` 又要求精确版本、不替换最新。因此不能由这份静态输入宣称余下 descriptor-only 永远无用，也不能编造所有用户实际需要的全局数量。这里的 55／59 是上述明确场景及四份已知原件的结果，不是整个产品已完成覆盖的分母。

## 未修改与边界

本轮仅新增此文档、同目录 JSON 和 `.runtime/qa/mindplus-web-version-availability/audit.mjs` 只读探针。运行前后供应组件 15 产品冻结文件逐 SHA 保持，catalog 与 selector 摘要亦保持。没有修改 selector 默认、当前 catalog、供应包或任何产品，没有 HTTP/SDK/源码下载、服务、CLI、原 factory 或其它聊天操作。
