# 案例集成独立验收准备

状态：已读冻结契约与正在实现的 controller/library/schema、cases-api/case-open/App 路径，尚未执行集成验收或写 MinIO。等待双方冻结及最终数据 manifest。

只读初查：DTO 使用 defaultVariantId（不是 defaultVersion）；项目 URL 固定 cases/:id/variants/:variantId/project?v，封面与项目版本校验走同一不可变索引。Explore 只选 scratch 来源且 collections 含 explore/popular，specified-only 不混入；默认 24、最大 100。schema 要求内容摘要型 cases/v1/projects 或 covers 精确键，公共 DTO 只投影接口 URL。openCaseProject 先确认替换，下载校验 size/SHA，重查 documentId/editVersion，再 LOAD_PROJECT dirty:true，成功 commit 才解绑原云项目。取消前不下载，错误不 commit。当前未发现明确阻断，须以冻结测试补证。

冻结后最小联合检查：假 MinIO 内容索引→真实后端 CaseLibrary/HTTP→真实 createCasesApi/openCaseProject→既有编辑桥接受控对象，验证双版本与默认/不可用版本、旧 v/坏 SHA/越前缀、Explore 分类分页和来源去重、guest GET-only、dirty 取消与损坏/下载竞态保留原稿/关联、成功成为未保存副本不自动写账号项目。只用随机回环 fixture 或注入 fetch，安全清理自身资源；不操作真实服务、串口或 MinIO。

最终数据对照主控 manifest：86 本地卡/192 版本、5 GitHub、Scratch 指定+Explore/popular 合并来源，封面实际有效且 SB3 自包含；当前采集未齐，不提前断言完整数量。复用本分支 SB2 159330855 原 VM/GUIStorage 导出实证，区别其覆盖与最终全量采集审计。保护 VM/Blockly 与共享资源；不做产品 build、不新建框架或扩大无关矩阵。
