# 第1步：Mind+ C3 使用 Link .15 正常编译上传

2026-12-07。供主控立即冻结的小补丁设计，仅 apps/web 外部适配；不等待全量模块目录，不改 Link／HTTP／VM／UI，不调用 EngineHost/B2。产品尚未修改。

## 已确认断点

[openblock.ts:356](../../apps/web/src/openblock.ts:356) 对完整 Mind+ Uno/FireBeetle 上传页提供成功的 `HardwareSource.cppProgram`；[hardware-controller.ts:510](../../apps/web/src/hardware-controller.ts:510) 因此固定进入 `.engine.target/run`，[engine/client.ts:28](../../apps/web/src/engine/client.ts:28) 请求 `/engine/v1`，.15的404被转成升级要求。代码生成和归档不需要该本机宿主，真实 Uno／气体正例的生成结果本来就是仅含 Arduino.h 的单 INO。

现正常 API 已有 `/builds {deviceId,profileId,code,moduleIds?,libraries?}` → `/jobs/:id` → `/uploads {buildId,portId}`。执行器 [executor.ts:86](../../apps/api/src/hardware/executor.ts:86) 对原 code UTF8计算 sourceHash，保留成功构建与工具链/产物身份；上传只接受其真实 retained buildId。沿此路径，不构造新工作包、命名空间或伪 buildId。

## 最小产品落点与内部接口

只需两个产品文件，及受影响既有测试：

1. **新增 `apps/web/src/legacy-cpp-submission.ts`**：纯数据检查和不可变捕获，复用现 `cppSnapshot`/SHA实现；无网络、VM、DOM或串口调用。
2. **修改 `apps/web/src/hardware-controller.ts`**：从正常路径移除 CppEngineClient、createCppWork/matchesCppBuild、enginePending 与 EngineHost cancel 分支；保留 cppProgram 作为完整生成来源，用同一 `/builds` 支路提交。`openblock.ts`、native-hardware、模式/工具栏/弹窗不需改。

建议内部签名（不是新公共协议）：

```ts
validateLegacyCpp(source: HardwareSource, profile: HardwareProfile): void;
captureLegacyCpp(source: HardwareSource, profile: HardwareProfile,
  linkInstanceId: string | undefined): Promise<LegacyCppTicket | null>;
matchesLegacyCpp(ticket: LegacyCppTicket, source: HardwareSource,
  profile: HardwareProfile, linkInstanceId: string | undefined): Promise<boolean>;
```

无 cppProgram 返回 null，普通 OB／原生生成／手动稿继续已有行为。`LegacyCppTicket` 仅内部持有 deep clone 的 source/ProgramResult/capture、完整 documentSnapshotSha256、实际提交 code UTF8 SHA、device/profile binding、原 moduleIds/libraries 集合与 Link instance。不可把它发入 .15 DTO，也不使用 `.16 EngineTarget` 类型。已有 capability 没有 profileIdentitySha256，快照显式用 null，另绑定真实 `{id,deviceId,chip,fqbn}`，不补零或伪造 identity。

### C3 首批可提交的精确形状

- `result.ok=true`；恰1个文件，entryPoint/file.path均为 `sketch.ino`、language为cpp；content/UTF8 size/SHA真实相符，且 content 与当前选中 code 完全相等，不 trim/改换行/改稿。
- `source.documentId/editVersion` 与 result.source/capture.source同代；完整项目、活动页/页revision、类型、模块/包、生成定义集仍进入原快照。生成结果的源板、deviceId、profile匹配当前真实选择，不换板或重填IR。
- 依赖为 `[]`，或只有已审 `arduino-core`（允许实际生成器的requiredBy profile证据），其要求必须与结果/所选 profile 相符。Arduino core由 .15 当前板环境提供，不当作外部库发送。不得因 dependencies 数组非空就误拒 core。
- 其它文件、DFString/SimpleList或任何其它 bundle/未知依赖均在开始准备、关闭串口或POST之前明确失败，列出具体项；不丢掉文件/依赖仅编译entry，不尝试旧EngineHost，不自行内联/造shim。本补丁不扫描include猜库。
- 原 `source.libraries` 已有合法name/version引用保持原传递及快照校验；不能用它绕过尚未映射的C3 dependency。Native交付精确 `DFRobot_Mindplus_*` 库名/版本/解析证据后另审逻辑依赖映射，本批不猜名称，不把 bundle bytes 塞进 libraries。

`validateLegacyCpp` 放在现 validateStart 的 generationError 检查后、`needsPrepare` 实际执行前，替换当前允许所有 cppResources bundle 的检查。`captureLegacyCpp` 在 run 的 try 内、任何 prepare/release/POST之前创建；每个 await 后尊重 cancelled，取消后不提交作业。

## 一次点击的运行顺序

1. 沿原入口校主板、上传所需明确OS port、模式、busy、.15健康与五Profile。编译检查仍只要求板；上传要求板和端口；不弹新配置确认。
2. 捕获上述ticket。现已有板环境准备流程保持；如发生prepare，原有项目/模式/板/源码/端口/实例校验继续，再重验ticket。
3. 提交前以当前 source/profile/instance重建比较完整捕获；使用原 `submit('/builds',body,'build')`，body只有现字段。对同一次POST不自动重发；`poll` 继续保存真实job与日志。
4. 构建终态成功才考虑上传；核kind/profile/device及实际job.sourceHash等于ticket提交码SHA。失败、取消、哈希不符均不进入uploads。记录中已有真实job不丢失、不替换成预览UUID。
5. 上传前重验当前文档/页/代码/全部文件与依赖、生成身份、板/Profile/instance及所选port；沿原目录刷新确认明确OS port仍存在。仅通过本页的session关闭自己的终端，等待真正close。关闭等异步之后、POST uploads之前再确认未取消、ticket/选择未变化。
6. 沿原 `/uploads {buildId:build.id,portId}`；不造新的编译结果、不二次编译。poll确认真实终态；finally沿原恢复原session端口及options。原来未连接的不自动连接，恢复失败保留真实作业结果及restoreError，不冒充已连接。

端口身份来自用户明确选择或已确认 local port引用，不用浏览器授权ID猜COM，不按VID/PID换板/换端口。新建session保持、upload一帽/realtime零帽及模式守卫不在此次修改范围。

## 失败和取消边界

| 情况 | 处理 |
| --- | --- |
| 额外文件／未知bundle／错板／生成码与编辑区不同 | validate/capture失败，0 prepare／0 build／0 close；原稿、参数、保存身份保持 |
| .15缺环境 | 沿现profile及准备状态反馈；不误报缺EngineHost、不要求升级 |
| 构建4xx或明确失败 | 保留真实错误/日志，不上传，不换通道重试 |
| POST响应丢失 | 原 `SubmissionUnknown` 仍保留busy/不确定态，不重发、不自动恢复端口抢占未知任务。`.15`没有新requests对账路由，不能借此新增接口或装作查到终态 |
| 已知job状态暂不可达 | 沿原poll继续等真实终态，断HTTP不是取消成功 |
| 点击取消 | 只调当前旧jobs/:id/cancel；prepare沿已有取消。创建响应未到保留pending，收到实际job再取消；没有job时不虚造取消完成 |
| 构建后编辑／切页／辅助输入变化 | 不发upload，保留构建记录。源码Hash相同但完整snapshot变了也不能复用旧票据 |
| 端口消失／选择变化／别人占用 | 明确失败，不关别人会话、不改COM。自己已释放的终端按原安全finally恢复；不确定任务仍不恢复 |

## 必要定向验收（实施后）

复用现 `cpp-lifecycle.test.ts` / `hardware.test.ts` 的实际controller+假HTTP：.15仅有正常端点，所有 `/engine/*` 返回404，并断言代码从未请求它们。真实Uno与气体生成结果分别正常build一次、取得真实buildId、上传一次；compile-only不需要port、不上传。

检查单INO的空/core-only依赖；多文件、未知bundle、假SHA、错source/profile、编辑区不同均在任何副作用前失败；构建前后/关闭后迟到变更阻止上传；模拟POST丢响应不重发、取消等待终态、自己终端close一次/open恢复一次、他人端口不关闭。普通OB和手动稿保留旧测试。导入显示/两个MQ2/PIN36/空阈值、Uno启动/500ms、完整OB保存重开沿真实样本原GUI证据验证，不执行用户程序或实体烧录。

本步不删除历史engine文件/证据或改已发1.0/1.1迁移身份；只是移除正常编译路径的必需本机宿主绑定。376/32模块的目录/定义/加载工作继续独立推进。
