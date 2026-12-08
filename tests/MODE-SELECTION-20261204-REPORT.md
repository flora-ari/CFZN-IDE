# 模式保留与缺项弹窗独立验收

结论：冻结候选在以下实际对象/原 GUI 方法检查中通过，未发现阻断。**用户所述模式切换立即清空设备/串口未独立复现，不能声称其具体根因已修复。** 本轮明确修复/验收的是交互选择守卫、缺项 alert 调用、非空工作区选板、生成器过渡诊断及手动代码保持；真实浏览器/长期 Firmata 不在本分支结论内。

## 实际执行

- `node tests/mode-native-wire-20261204.mjs`：原 bundled VM/runtime/Arduino 串口 RPC + 受控 wire，实际 discover/connect/read 后往返模式，设备仍 arduinoUno，模式期间 socket.close=0。仅窄范围未复现，未挂 GUI 或验证 Firmata 心跳，不将 wire 恒等代替 UI 状态证明。
- `node tests/mode-selection-20261204.mjs`：实际 HardwareController/HardwareSession/ModeController 与 bundled VM。全缺、仅板时提示并在 stopAll 前拒绝；有板+明确但 disconnected OS 端口允许进入 upload，编程再进入保留，3 次真实模式变更 stopAll=3；在实际 VM Blocks 创建的积木字节保持，主板/Profile/port 不变，零作业 POST。不是纯 mock 模式 getter/setter 恒等测试。
- `node tests/native-selection-prompts-20261204.mjs`：实际 nativeHardware 的 selectionPrompt→window.alert、modeUi 上传/设置按钮、renderUploadProgress 编译/上传按钮回调。用 React 静态渲染取得实际回调，缺项按钮 enabled，点击分别提示主板或主板+串口；有板缺串口 upload 提示，源代码不变，零网络（因此 Link 离线没有盖过缺项）。此为真实 alert 函数调用证据，未实际显示浏览器弹窗。
- 既有 mode-preservation.test.ts + hardware.test.ts + upload-progress.test.ts **26/26**：实际当前 patchOpenBlock 原生方法证明非空工作区可打开库、standalone 原行为保留；缺设备/未就绪 generator 返回空而真实生成错误仍保留；原模式生命周期不清手动 draft；beforeChange 在 stopAll 前、原生 setter 拒绝不误报成功；adapter restoring/internal 绕过交互守卫。另覆盖真实假串口 session 保留/默认与 override、源码变化、释放恢复、取消/未知作业及编程模式已有源码编译仅 build 不需串口。

## 根因与边界

原生“工作区非空”源于选板入口守卫；当前 GUI hook 仅在外部集成路径转既有兼容事务。原代码区直接访问缺失 generator.workspaceToCode 并把异常原文写入，当前 hook 只在尚无选板/生成器时等待，不隐藏有效生成器的真实错误。ModeController 现在核对请求模式，拒绝或失败不会被记为成功。上述是具体修复，不等同已证明原用户丢设备现象来自某条 socket close。

普通启动/导入/案例的 restoring/internal 模式恢复绕过新交互选择检查；没有加新建或 loadProject 到模式选择流程，也不调用启动帽子 helper。原 VM/rawMode、Redux 通知及 socket 生命周期本身没有被修改。保留作品/来源/端口守卫，未以 USB ID 猜测 OS 路径。未在本分支挂载完整 GUI Redux/原生模态生命周期，开发后续隔离 GUI probe 如通过应单列其来源。

## 冻结与证据

独立核对 `.runtime/mode-selection-release-20261204/source-freeze.json` 全部8项摘要与实际文件一致（含未改 mode-ui），并内存应用实际 GUI hook 后逐模块核178 VM/15 Blockly 字节不变。证据在 `tests/evidence/mode-preserve-20261204/`：raw-vm-wire.json、selection.json、native-prompts.json、freeze.json。没有产品/VM修改、build、真实 Link/串口/烧录、用户项目或浏览器驱动操作，未扩大后端或全量测试。

## 编程模式设置入口补验

后续最小增量仅 mode-ui.ts=`24bbc496188fa5ce9ff0293a3c2f32d29bd300182a6244aa92180c2fd739da95`，其余7产品文件摘要与前次独立证据完全相同，freeze.json 已刷新。`node tests/native-selection-prompts-20261204.mjs --mode-controls` 通过：实际 React 渲染 modeUi.renderControls，编程模式恰1个复用 renderTools 的设置按钮，缺板时真实按钮回调调用选择 alert；有板且未选串口时可派发既有 uploadProgress 设置模态，无缺串口弹窗。上传模式该 controls 不再重复设置按钮。相关读取均为被拦截的 fake GET，零作业 POST/真实网络。证据 programming-settings.json；属于实际组件/回调检查，仍不是浏览器模态可见性测量。无需重跑此前26项与VM验证，此增量未发现阻断。
