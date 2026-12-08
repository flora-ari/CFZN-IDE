# C1后端独立验收（2026-12-07）

已执行范围PASS，前端C1未冻结，不代表完整C1交付。

冻结evidence SHA92956648e436b358c27bc1de28e73bc8234fa7077e17b2d811129fd1eb398aaa及其8文件摘要逐项匹配。独立运行apps/api/test/mindplus-document.test.cjs：23/23 PASS，无skip。覆盖闭合schema/文件摘要/投影/raw-only/包/变量/大小/10001绑定/旧adapter存储允许，以及实际LocalProjectStore和MinioProjects账户store的原包字节、owner/expected revision优先、同队列并发完整更新与旧单页拒绝。账户用临时SQLite+内存对象流，匿名用临时目录，非真实MinIO或HTTP认证实测。

补充tests/mindplus-document-api-20261207.cjs亲跑：真实Uno原.mp所有source entry与三页原JSON装入手工C1容器，经实际API validator成功，临时LocalProjectStore保存读取整包字节相等；去manifest单页覆盖被DOCUMENT_DOWNGRADE_BLOCKED拒绝，原包未变。canonical人为构造空舞台，不冒充前端真实转换。原source实际payload确实解析与保存，不仅mock metadata。证据tests/evidence/mindplus-full-20261207/c1/backend-real-source.json。

并发既有测试为两请求Promise.allSettled及实际store锁/队列，源码审查确认鉴权/revision和原内容读取/guard/write在同锁；未扩大到跨进程/服务器事务或真实认证API。source-only TS loader不写dist，无服务/真实网络/目标/硬件操作。前端完整文档/GUI/跨页/完整备份及联合真实归档仍待其freeze后按计划验。
