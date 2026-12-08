# Scratch SB2 JSON → SB3 隔离兼容探针

结论：项目 **159330855 可以通过本次实际探针转换为自包含 SB3**，无需将原 JSON 强行改扩展名或先构造 SB2 ZIP。本结论限该样本及资产完整的相同导入路径，不能据此保证所有 SB2 项目兼容。

命令：在子 PowerShell 环境设置 `NODE_USE_ENV_PROXY=1`、`HTTPS_PROXY=http://127.0.0.1:7897`，执行 `node tests/sb2-compat-20261203.mjs`。project_token 从官方 metadata 获取后只用于内存中的项目请求，没有打印或落盘。

实际使用 `apps/web/dist/openblock-vendor/openblock-gui.js` 中原 VM factory 1180、GUIStorage factory 92。仅在自有 `.runtime` loader 将顶层 bootstrap 的入口返回改为暴露 webpack require，所有模块函数保持原字节，不写产品 bundle、VM 或源码。GUIStorage 用官方 MD5 资源响应填充实际 builtin cache，不使用假媒体。原始输入为含 objName 的 SB2 JSON，无 targets；官方 31 个独立媒体下载全部 MD5 匹配。

`vm.loadProject(原始JSON字符串)` 成功，9 个原始 targets（含 1 舞台），造型/声音均有实际 asset，未触发 broken 资源回退。随后实际 `vm.saveProjectSb3()` 成功，输出 1,819,435 B 的 ZIP，project.json 是 Scratch3 targets 格式、9 targets；37 个造型/声音引用全部有包内文件，逐文件 MD5 对应 assetId，缺失 0。因此输出为真实自包含 SB3，不是 JSON 改名。

证据 `tests/evidence/sb2-compat-20261203/result.json`；输出 `.runtime/sb2-compat-independent-20261203/159330855.sb3`，原输入同目录 original-sb2.json。首次保存失败由探针跨 realm TypedArray 引起，已通过共享 Node 二进制类型修正 loader 后重跑通过，不修改 VM。

范围：未调用 vm.start/greenFlag，未执行项目脚本；未接渲染器/音频引擎，所以 VM 正常报告未创建皮肤或解码声音，不能据此声称视觉、播放或运行效果已验。媒体实际字节完整性与自包含导出已独立核对。未运行浏览器、服务、MinIO、串口或产品 build。
