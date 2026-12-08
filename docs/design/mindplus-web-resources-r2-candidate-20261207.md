# 网页资源追加 R2 离线候选交付

候选已完成，位置 `.runtime/qa/mindplus-web-resources-r2/package`，尚未提升到活动资源包。新 catalog SHA 为 **`7590e2f592be079b2098e851c0912d46575f2aad83434d2a14cff330ccecb79b`**，757,509 B。全部 1059 记录保持，code-pinned=523、descriptor-only=536；ABI 状态仍全部 unreviewed，tree/cover 均为 null。

## 原字节与增量检查

已采 59 对／118 个 config/main body 精确进入候选内容寻址路径，没有新 HTTP。118 个引用新增 117 个对象文件，另 1 个与原有内容复用；当前共 1072 对象引用／1068 唯一对象，源集合合计 38,917,775 B，低于 96 MiB。新 index 757,509 B 低于 8 MiB；每对象继续执行 8 MiB 原限制。

旧 464 对、四 raw 目录、全部 filters/tags、core/library 逐对象摘要保持。全 1059 个 PackageEntry 逐项比对：只有 PLAN 指定的 59 项改变 config/main/supply，其余字段及所有其它条目深等。DFR0715@0.0.2 保留原 config/raw 的 isDevice 缺省，kind 仅按 `catalog-and-source-url` 存档，不补字段、不推导 ABI 支持。

`history/r1/` 保存原 source-lock/provenance/verification/source-freeze、改变的 producer、README 和测试原字节；旧 `catalog/4d6f8c0fb6243081eb77369334b2e80a0a13e0fcb8c68b387f83f4f736e00b52/index.json` 继续存在。producer 唯一逻辑变化为已审计数量 `464` 扩为 `[464,523]`，同一算法用历史 lock 精确重建原 4d6 原字节。

## 自包含与定向验证

候选 `append-r2.mjs` 只读包内 `history/r1`、`provenance/r2` 和 `objects`，独立重建当前 source-lock、新 catalog 及旧 4d6；不读取研究目录或网络。追加 PLAN/RESULT/IDENTITY-REVIEW/additions 及初始严格 117+1 记录保存在候选 `provenance/r2/`，原 body 保存于对象路径。证据中 localFile 研究路径仅为来源记录，生产构造不使用这些路径。

11 项定向测试全部通过，0 fail/skip；`build.mjs --check`、`verify.mjs`、`append-r2.mjs` 均通过。验证覆盖全部引用 size/SHA、无 orphan object、确定性、预算、伪身份/缺失/重复拒绝、历史精确重构及新 118 body 对应。未运行会导入研究输入的旧 `import-sources.mjs`。

初轮构造器 Windows 绝对 import 使用路径字符串触发 ESM 协议错误，在写新 lock 前改为 file URL 后仅恢复本候选；PowerShell 测试编辑引号错误未发生修改，改用 apply_patch。恢复复制时新增计数曾误按目标目录已存在来统计，最终已按不可变活动包重算为 117 新／1 复用。以上夹具修正不记为产品通过或来源异常，最终机器验证记录完整保留。

## 冻结身份与提升输入

| 文件 | SHA-256 |
| --- | --- |
| 新 source-lock.json | `3ba0a3f57a0917f70d39f39916ee62c2fae2d663a4cadf65045491863fbeff0a` |
| 候选 source-freeze.json，1096 文件 | `dc984469ef24595106753a5f6099d77aa1e12429eea0f476055a709b6bc3fea3` |
| 候选 verification.json | `c280b7d95fc8712e404d260c04124d846eea8ea6c9a388ebd615e032f20c2adb` |
| `.runtime/qa/mindplus-web-resources-r2/delta.json` | `c96878682ff5245ea5526301dc487e1676adab022e62f7c4fd8dd702afdd900e` |

delta 清单逐项列 59 版本身份/config/main SHA、117 新对象路径、5 个原路径内容变化与新增非对象文件。当前 verification/source-freeze 自身按原冻结规则排除在本级 files 列表外；历史原文件均作为原字节纳入新冻结。

活动 `packages/mindplus-web-resources` 的 962 冻结文件再次逐 SHA 保持，活动 source-lock 仍为 49d01df7…4cb8bc7、catalog 仍 4d6。未改 ABI、前端 reader、selector、public/dist、供应 API 或部署；候选等待 root 统一提升。未做 SDK/ZIP/CLI/运行/GUI/硬件操作，523 对源码供应不代表全功能兼容完成。
