# Web ABI R2 冻结交接

R2 仅接入主控批准的59个新增 upload 固定版本并记录真实定义/provider 观测。剩余14项宿主/lowering 仍是独立提案，未混入此候选。没有改前端、VM、Link、API、供应模块或部署，没有运行编译/串口/真实项目。

## 冻结身份

`packages/mindplus-web-abi/source-freeze.json` 列出549个文件（清单自身另计），38,919,337字节。SHA：

`116b3bf704c11dc9e5bb208aa5688c80cae03412861dbd9cd9bdd3731ffc5e63`

| 输入/证明 | SHA-256 |
| --- | --- |
| 当前资源 R2 source-lock | `3ba0a3f57a0917f70d39f39916ee62c2fae2d663a4cadf65045491863fbeff0a` |
| 本组件 source-lock.json | `c807313647dd3c823ba9263b2c212cd6e679946c3a05dfa11ccabe31aedfd005` |
| verification.json | `394fa494969c78590e1b6d30255b2a20de442b99081d5e00d84a471fd9229c69` |
| index.d.ts（与 R1 同字节） | `4aff17bd2ebe231b693d331612f463b7ea890fd193614a8a15dc800dd6870bbb` |
| r1-compatibility.json | `9f94e79950308c4194ca6cfbc061f2932181cc044dfb61fb23c4b9eabc321882` |
| definition-observations.json | `619421bc99b348a2e7b6c87fa2fd45cdb373c9ea00b1213c732040237e9a2453` |

R1 b521 的完整源由主控保存于 `.runtime/mindplus-web-abi-history/b521efbf549ec0c1773aa120a8278e4ebccabdd06db0902ca87375068d4b549d/package`；未修改该历史。R1 的 `build --check` 应使用其原资源输入，不能把活动 R2 source-lock 增长视为旧产品回归。

## 实际结果

- 523个精确身份，520个成功变换引用；仍为原3个动态路径静态拒绝，无新动态规则准入。
- 原464条完整 registry record/config/变换记录均同摘要；原461个成功包引用的生成字节保持。额外9个共享文件（入口、types、collector、方法来源证明、原getDevice证据、三份完整C++结果及结果表）同原字节。
- 58个 Xc 原方法、86项闭包保持；literal import 表包含所有成功变换包供 Vite 收集。没有运行包 bootstrap 作为 import 工作。
- 全部59个新增版本实际构造并返回原 getInfo；459个声明 C++ provider 槽位全部有函数并按函数体 SHA 定位到生成文件跨度。没有以默认0/随意参数执行这些生成器；其直接 collector 调用未见已知 deprecated 方法，不能据此宣称完整生成语义或运行已验收。
- R1独立450项定义观测与新增59项按完整源身份关联到产品 `definition-observations.json`/ledger，总计509项。14项定义/宿主未闭合保持具体诊断；函数存在、四样本语义、前端投影、native/实体分别记录。

`verifiedCapabilities` 仍仅给四个已有受控语义样本；新定义观测字段不是额外 runtime 权限或产品 selector。目录历史版、实例版、原 menu/fields/mutation/原ID 保留，实际安全类别与 opcode 投影仍由前端注册后建立。

## 必要检查

```powershell
node packages/mindplus-web-abi/tools/build.mjs --check
node --test packages/mindplus-web-abi/test/*.test.mjs
node apps/web/node_modules/typescript/bin/tsc --noEmit --strict --lib es2022 packages/mindplus-web-abi/index.d.ts
node packages/mindplus-web-abi/tools/freeze.mjs --check
```

全部通过；测试16项（原15项+R1不可变记录/生成物/默认结果保全）。`revision.mjs` 验原历史并显式构造兼容及观测数据，`ledger.mjs` 构造本代ledger。它们只读固定源/证据，不运行源 factory。独立生成证据命令与作用域也已记在 verification。

新增59项受控观测位于 `.runtime/mindplus-web-definition-ledger-r2-20261207/`：

| 文件 | SHA-256 |
| --- | --- |
| ledger.json | `e5e38cd7a28cde9cfe9a81a33067f9a984c7769d1f07feb171ae9700f4947dc4` |
| provider-provenance.json | `5c78837b345674a0b971c5f4e1367ab06a6fb36b9b0a4cf415847ea88d98520f` |
| verification.json | `148f6ecb3bf943fa24ba7ae840e0cf410c5ae10f94ac99c64f9ae99a9443c915` |

所有自有临时 worker 已退出，无常驻任务。

## 下一批准点

`docs/design/mindplus-web-remaining-host-proposal-20261207.md` 已交14项精确静态提案，SHA `c8eecb04088365063ba5d07a2a465b4595fbb63d8e2deff374ff5529e9817b96`。K10字符串timer、Husky私有PNG内建helper、ML instanceof、真实canvas/navigator、XHR能力探测与请求发送、Speech token初始化与媒体权限均分开有来源。后续按新合同逐组实施，不暗改本 R2 验收身份；真实 Vite/GUI、字段菜单、AI CORS及媒体能力仍由对应前端/主控联调闭合。
