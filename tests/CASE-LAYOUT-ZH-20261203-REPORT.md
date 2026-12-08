# 案例卡片布局与中文简介独立验收

最终结论：中文内容及目录不变量、冻结布局范围与开发提供的最终几何证据审查通过，未发现发布阻断。本分支没有亲跑浏览器 DOM，明确以下证据来源。

最终映射 SHA256 `2c6d91564ee63d870fcdf46e68e9d0191860c027e25f318984ceb591455b7678`。`node tests/case-descriptions-20261203.mjs .runtime/case-descriptions-20261203/index.zh.json` 通过：101 条原非空英文介绍全部覆盖，无重复/未知 ID，中文简述 32–50 字符，无推广 URL；91 个空介绍原样保留。抽样 CloudPlatformer 两项、Roblox 三项及 Scratcharia，对照原文操作与主题一致，删去推广外链、管理员招募等长文，未凭空承诺云多人功能。

独立深比较原 private index（SHA `38835ef447056b82a013c884790c57abb4ff1a744e81fd5572535b88e985b463`）和新 index：仅映射对应 description 改变，ID、顺序、分类、variants/defaultVariantId、sources/authors/license、cover/项目 key/size/SHA/MIME 全部深相等。仍 192 卡/298 版本；新 index SHA/version=`ecf7d0ff7410647fad1c2324e714996a7a867377e2d21bda95f97cee056d9587`。catalog.zh.json 与实际后端 publicItem 投影完全一致，版本 URL 按新摘要生成。证据 `tests/evidence/case-layout-zh-20261203/descriptions.json`。未解档、重下资源、写 MinIO或重测后端。

布局初审：case-* 专属 selector 使用 168px 封面、100px 标题说明、64px footer；封面 object-fit:contain/object-position:center。标题与短说明两行限制，完整文字在卡内 details 的受限滚动层，展开绝对定位不撑卡；版本选择和 details 的事件隔离保留，description 仍为 React 字符串。原生 300px/0.5rem 基线未改通用库；最终像素宽高/低屏与实际图片比例仍需开发 DOM 证据，本分支不借源码规则推断几何已测。

最终冻结源码已独立核 SHA：case-library.ts=`8c24b59881b9a7ce6828d618c33a25c31b24343e40bbc3f5bffc352089ce7c90`；CSS=`c402e6fd79cdfc31bc65b3e6fdf035db3d7809c14897b5e57941539e32dfc39e`。原 React16/NativeCard 对新中文 catalog 192 卡独立 children 检查再次通过，非法对象子节点 0，未复活蓝屏问题。

只读审查开发 `apps/web/evidence/case-layout-zh-20261203/layout.json` 与截图（以带 -zh 的最终目录为准，未带 -zh 的旧英文极值证据不冒充最终中文目录）。version 精确对应 ecf7d0ff…6d9587，React16.14 同实例、runtime.errors=[]；开发记录 1280/1920/375 宽视口 192 卡均 300×336，320 窄屏 288×336，全部 allCardsSameSize/noHorizontalOverflow；内部封面168、footer64，边框合计外高336与内部332相符。数学筛选10卡及高屏、横600×300/竖240×480/方360×360形状验证均保持尺寸。实际截图显示等比例居中无拉伸、标题/底部行对齐。详情为受限 overflow:auto 绝对层，未扩高卡。

开发 runtime 操作记录包括 normal/answer/main 三次准确版本请求、新目录 version、关闭/重开动作，没有错误。此为开发执行的原 GUI/React16 Edge 隔离 DOM 与替身打开回调证据，本分支仅独立审阅数据/截图和冻结摘要，不声称亲跑浏览器或真实案例执行。未新增驱动、重发项目/封面、解档或重复后端测试。主控通知新 index 已真实发布且 assetsChanged=0，仅作为其发布证据引用，不冒称本分支执行 MinIO 写入。

## 主控实际发布与公网核验

主控服务器 dry-run 与真实 publish 的版本都为 `ecf7d0ff7410647fad1c2324e714996a7a867377e2d21bda95f97cee056d9587`，101 条简介修改、目录 240827 B、assetsChanged=0。仅新建不可变目录对象并回读校验，原环境备份后原子更新版本配置。没有重传 486 个项目/封面对象，旧目录仍保留供回滚。真实报告见 minio-publication.json，不与上述独立静态/数据检查混同。

认证构建和部署 release `20261203T082511Z-653a6b31` 均成功，包 SHA `40e4f9f495373b054f57c02b23326726e139aeeb7a0a5521417d6e87192d5b05`，服务器安装退出 0、API 9113。公网新 JS `editor-DIBNw3K2.js` 为 233195 B / SHA `43c57905372e3c92d40fe7e38346a63c89bb552c7437e5cd1c5690b90964a412`；CSS `editor-DVflWqcD.css` 为 43969 B / SHA `81dacb9f40224ab7eac535f553d226ecdb3c8b3a4ad2e215728160fca060b024`，完整字节均匹配最终生产包，HTML no-cache。公网案例 DTO 与本地最终 catalog.zh.json 深相等：192 卡、298 版本、101 条中文简介，Explore 100 项均中文。新目录版本的普通项目 94171 B / SHA 与原对象相同、封面 PNG 8306 B；旧版本下载请求 409，health ok/maker/minio。实际结果 tests/evidence/case-layout-zh-20261203/publication.json。主控直接审看最终中文数学混排与窄屏截图，用户当前浏览器未自动操作。
