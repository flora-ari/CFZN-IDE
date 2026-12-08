# 案例库蓝屏最小修复独立验收

结论：已独立复现根因，当前 description 字符串修复消除此项阻断。完整浏览器挂载/关闭重开尚未由本分支验证，不把组件检查写成浏览器通过。

实际发布 `react-16.min.js` 为 React 16.14.0，useState/useEffect 存在，排除“缺 hooks”。原 GUI Library/LibraryItem 将 description 原样传入 span 子节点；旧案例 renderer 提供 `{id,defaultMessage}` 普通对象，触发 React error #31。不是角色/图片/MinIO 数据缺失。

使用已读取的实际完整公共目录 192 卡（101 张含说明 Scratch 卡），同一 `node tests/case-native-react-20261203.mjs --catalog=.runtime/case-native-independent-20261203/catalog.json` 探针：旧版加 `--expect-error` 时 101 张触发真实 React 16 children 校验 #31；修复版 192 张均为 0 异常。真实原 NativeCard render 源码与实际 React UMD 加载，CSS/icon 导入为受控替身，不改产品 bundle/VM；没有 DOM/reconciler 或浏览器生命周期，不能覆盖真实图片布局。证据 `tests/evidence/case-native-react-20261203/before.json` / `after.json`。

测试前后 apps/web/src/case-library.ts SHA256 均为 `d91fc63a7799cccdc1b5c66d76b45dfa4501d5d0d04fb56ff261da0fd7d854f2`。补跑 cases.test.ts 7/7 通过，覆盖筛选/六分类、默认与版本动作、取消/失败保留、成功才关闭、空目录及传输完整性；它们是行为模型回归，不是原 GUI 挂载证据。

遵循本轮 CUA 超时/原拒绝边界，不更换驱动。开发 `verify-case-library-runtime.mjs` 当前直接 import Playwright 并 launch msedge，本分支未执行，不引用为本分支真实浏览器通过证据。未重测后端/数据、未运行案例脚本、未 build/deploy、未触碰用户项目或实体硬件。

## 主控发布及开发补验记录

以下为主控汇总，不冒充本测试分支执行：原开发最终交付以真实 React/ReactDOM 16.14、原 TipsLibrary/Library/LibraryItem 在隔离 headless Edge 挂载完整 192 卡通过，分类、普通/答案/单版本请求、成功关闭及重开通过；图片和实际打开项目回调为受控替身。旧版相同路径出现 React #31，新版无异常。开发记录附于 docs/design/case-library-frontend.md，未在用户当前 Chrome 中做自动操作或绿旗执行。

主控认证生产构建和标准部署均退出 0；release `20261203T080014Z-653a6b31`，包 SHA `dcc88c4a0becafdb33d359f76039cebc43f203cbbe8081e154e3b309ca245479`，API 9111。公网 HTML 引用新 `editor-C-zGmi8x.js` 且为 no-cache，新 JS 233046 B / SHA `6e87367fdb33a26f1b7c33aa9b088b03fed577b6f0e902095ee8b024ccc35f7d` 与最终产物一致，CSS 同样一致。GUI 摘要保持 `1d0908f09172148b7a4fdb4949b871c9393ae60422ecb28c1610503edbba1fbd`，没有 VM/Blockly 修改。公网案例目录原版本及 192 卡 / 298 版本、Explore 100、health ok/maker/minio 均通过，实际记录 tests/evidence/case-native-react-20261203/publication-fix.json；未重新上传 MinIO 或重复大文件下载。
