# 端口同步与直接上传独立验收（2026-12-02）

结论：当前源码及最终认证 build 通过，未发现阻断；主控已完成部署与公网产物核对。本测试分支不 build、不部署、不操作真实服务或串口。

主控发布补记：`20261202T072744Z-653a6b31` 已部署至 https://ide.xiaodaiyang.top/，API `127.0.0.1:9111`，服务器安装退出码 0。公网 HTML 引用下述最终 JS/CSS，完整下载 SHA256 与本地最终产物一致；主页、编辑器、登录、SSO、模块 API 和 maker/minio health 检查通过。Link 下载元数据仍为 0.1.5 / 53,313,236 B / `d95f9d4a498ad032bebaab0a614d12e4a6b6029cb03aef3adc5d38f0e1ff7d5d`。此段为主控实际发布结果，不冒充测试分支的浏览器或实体烧录验收。

独立运行 `node --experimental-strip-types --disable-warning=ExperimentalWarning --test apps/web/test/hardware.test.ts apps/web/test/upload-progress.test.ts apps/web/test/upload-service-recovery.test.ts apps/web/test/toolchain-preparation.test.ts`：44/44 通过。覆盖可信 local 引用与 OS 目录两种到达顺序、未确认引用不推断、Profile-only 与显式端口选择区分、手动覆盖及上传恢复、新明确连接跟随、移除端口守卫；实际 fake session 的释放失败、终端恢复/恢复失败、源码变化、取消/未知提交和单次 build/upload，服务离线和能力恢复的既有反馈，以及工具链续接/共享计划/实例缓存回归。没有重跑 204 全量。

独立 `node tests/direct-upload-render-20261202.mjs` 通过：调用实际 UploadProgressModel/renderUploadProgress，以真实 React SSR 渲染设置及 jobOnly 两种输出。设置保留 Profile/端口/刷新/编译按钮，无 FQBN、终端说明、编译上传可用常驻块或空 pre/alert；jobOnly 无 select/刷新/第二次编译上传按钮，实际作业日志、错误、恢复错误、上传状态和取消保留。证据 `tests/evidence/direct-upload-20261202/react-render.json`。此项 hardware 为受控 fake，不等于实际浏览器视觉。

源码链路复核：OpenBlock openHardware 指向 nativeUpload，nativeUpload 调用 start(true) 默认 jobOnly，先调用 model.start 再 finally 打开作业视图，不转配置页或吞掉模型反馈。显式设置入口调用 showSettings。端口同步只认 open session 的 confirmed local portId 且存在 OS 目录，不读 VID/PID/展示名；configure(profileId) 不创建手选，显式 portId 才创建 override；忙中释放/恢复不重置手选。仍调用现有 HardwareController.start/run，未新增上传路径。RPC/browser 引用不因编号相似推断 OS 路径。

边界：本轮全部对象/网络均 mock 或受控假设备，没有 SDK、真实 compile/upload POST、实体烧录、服务启停或浏览器操作；遵循既有 CUA 拒绝。使用 stop-that-shit 技能约束仅完成本轮必要检查，无新增 manifest 或验证框架。

最终 build 只读补核通过：openblock.html 实际引用 editor-Dr0XwoNt.js（SHA256 `41093828bae230d4b70ccc208ce27a707abd03fb06d64282d22434455e14eb07`）和 editor-ku3V2vfm.css（`759ad6877ceb4317445a46e5a10c8a0688e7cec9402f690792f37b5e8ece6774`）。完整 GUI SHA256 精确等于主控本轮 HEAD 653a6b31 基线 `5ee8ab02b3bb7dfd68621ab8980f9ebb74851615c38c882adbfefe7823647e9f`，因此该文件全部模块字节未因本次修复改变，未误用 11 月 26 日旧基线。实际加载的 openblock-gui.f22d2c269281364e.js 文件存在且内容摘要前缀匹配名称。未重新执行 44/204 项或产品 build。

## 后续 jobOnly 日志扩展

主控已完成增量认证构建与部署：`20261202T074512Z-653a6b31`，API `127.0.0.1:9113`，服务器安装退出码 0，主页/编辑器/登录/SSO/模块/health 检查通过。公网 HTML 引用 `editor-nXH_uXZG.js`（SHA256 `c8260f2aaaf45001a28cb590f48ef1357b5646cb57ca898997c34bb6ace35c12`）及 `editor-DIwuSaZO.css`（`ebddc528ad330560a76f78ffa95dc8a9dc4295169a6d52ac54d94c0f8937187e`），完整字节与本地该发布产物一致。下段“还需 build”为独立验收时状态，由本条发布结果补全。

源码与复用 SSR 检查通过，无发布阻断。实际 React 输出仅直接作业根节点带 cfzn-upload-job-only，配置模式不带；原日志/错误/取消断言继续通过。新三条 CSS 仅作用于该类：body 改纵向 flex，非日志状态不收缩，pre flex:1/min-height:0/height:auto/max-height:none/margin:0，覆盖此前 230px 上限并沿用 overflow:auto。外部 modal 尺寸未动，祖先 min-height:0 与 footer flex-shrink:0 保留，低屏可收缩日志且状态过多时 body 本身可滚动；配置模式继续使用原 clamp 日志规则。未添加测试框架或重跑功能套件，未执行浏览器几何测试；此增量还需主控重新 build，上一段资产名仅代表扩展前构建。
