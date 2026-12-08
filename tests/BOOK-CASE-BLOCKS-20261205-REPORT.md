# 有积木书籍案例独立验收（2026-12-05）

结论：PASS，未发现本地候选发布阻断。

执行：node --experimental-strip-types --disable-warning=ExperimentalWarning tests/book-case-blocks-20261205.mjs。

独立读取192个实际SB3的project.json，stage/sprite非shadow顶层积木判定117有代码、75无代码；每个mapping与excluded条目均对应实际文件SHA，全集唯一覆盖。候选223卡/223版本，书籍117卡各单variant，其他106卡逐字段深等原中文基线。直接执行publisher源码纯构造段（注入本地index，无MinIO对象访问），生成SHA与候选完全相同：f255ffb69982b1d541a1ddcdef9fbf8c5d83c269a8faed770e1ce311ea09ade0。mapping SHA：50855624be81631babab5b361856dfa622b390c2070368b9c5d6cc4182cf222c。

实际发布React16.14与原NativeCard渲染117卡children有效、select数量0；真实CaseLibraryModel.open逐卡产生对应caseId/唯一variantId/新catalog.version共117次，不请求网络。标题无普通版/答案版/版本字样。CSS SHA仍c402e6fd79cdfc31bc65b3e6fdf035db3d7809c14897b5e57941539e32dfc39e，与既有冻结一致。来源、中文描述、分类、封面及项目对象除规定id/title/default/variant拆分外沿用publisher构造原值；未写任何对象。

证据：tests/evidence/book-case-blocks-20261205/final.json（含117打开参数）、inventory.json。边界：原React children/原NativeCard与模型调用，不是DOM/浏览器几何、实际HTTP下载或发布实证；未运行项目、网络、服务、串口、MinIO或部署。
