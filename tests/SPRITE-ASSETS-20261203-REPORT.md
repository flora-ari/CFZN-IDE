# 角色图片与添加资源独立验收（2026-12-03）

结论：源码候选通过，无发布阻断。实际资源完整，不应删除有效角色；目录保留 340 项、删除 0 项。待主控 build 后核对实际发布资产；本分支未 build。

主控发布补记：已完成认证生产构建并发布 `20261203T055820Z-653a6b31` 至 https://ide.xiaodaiyang.top/，安装退出码 0，API `127.0.0.1:9111`；主页/编辑器/登录/SSO/模块和 maker/minio health 检查通过。公网 HTML 加载 `editor-Bs5I5LZn.js`（227,408 B，SHA256 `f78a319ac4bd4c9fea9ab13c78715333ba75ea0d295c9ec5acddf7ae7fd757a1`）及 `openblock-gui.8980cfdef95b1891.js`（17,620,122 B，`8980cfdef95b1891f2a1505751ccdffd3065522664adc215fd8c45cad9dc4150`），完整公网下载字节与该发布本地产物一致。此补记完成上段待 build 项，不冒充浏览器视觉验收。

独立执行 `node tests/sprite-assets-20261203.mjs` 通过。读取官方仓库完整且未截断的树索引，对 340 个角色的全部造型和声音去重后 1025 个文件逐项核对路径，缺失 0；不是把本地没有预置文件误判为无效。实际从新 GitHub Pages 资源来源获取 SVG、PNG、WAV 各一个，均 HTTP 200、格式签名正确、字节 MD5 与目录文件名一致，响应 MIME/CORS 头及 SHA 保存在 `tests/evidence/sprite-assets-20261203/independent.json`。未全量下载角色资源。

将实际 patchOpenBlock 应用于固定上游 GUI（仅内存），验证 locale 分支已改为统一官方预览 URL，iconRawURL 回退保留。外部 assetHost 与 VM 原有 getAssetGetConfig 的 `/assets/{assetId}.{dataFormat}` 构造对应相同来源；因此不仅替换预览 src，也为添加时的造型/声音提供同一实际可访问路径。

实际 sprite-library.jsx 模块与上游逐字节相同，目录、搜索/分类输入、渲染和选择逻辑未因本补丁改变。另抽取实际 handleItemSelect 调用受控 fake VM：Abby 的完整造型及声音 JSON 传入 addSprite，Promise 完成后激活积木标签一次。此为原回调行为验收，不冒充真实浏览器或真实 VM 添加；实际资产供应链另由上述索引和请求验证。

178 VM / 15 Blockly 模块按既有上游摘要逐模块匹配，未修改保护代码。新 hook 位于 `src/containers/library-item.jsx`，零新下载缓存、开库探测或角色过滤框架。没有真实服务、串口或部署操作；遵循既有 CUA 限制，未进行浏览器视觉测试。官方索引来源：https://github.com/openblockcc/openblock-assets ，响应实际 URL 与 commit 记录见证据。
