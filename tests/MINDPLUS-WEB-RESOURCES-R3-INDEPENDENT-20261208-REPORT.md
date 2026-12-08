# 网页封面 R3 独立验收（2026-12-08）

结论：PASS，可供主控精确提升；本分支未覆盖活动R2。

候选source-freeze e9451b8047c68d9569dec9048d97cc9a130a82c900fbf3b55d82bb41a9277334及1531文件全SHA匹配，asset-lock9371f2381524a5408344a16ead0bef8c900deb39e7aeee1c17d5fcc1dbd3d106、index1809898196feb46b2ecd94838ff2d8d6fcec14b42941940309f9f973a074cc0c匹配。source-lock与活动R2逐字节同。

独立逐1059行diff仅523 cover变，原config/main/native/raw及其余字段深等。独立523关联/417unique body重算SHA、size、PNG magic/IHDR和JPEG SOF尺寸，70324043B；11个.png来源实际JPEG保持原bytes、真实image/jpeg，不转码。此为头部尺寸核验，不冒完整像素解码或截图。

只读build --check及16定向全部PASS/0skip，涵盖缺第三arg时R1/R2精确原字节、全部code历史、图片关联/URL/路径/尺寸/替换/重复/缺项拒绝及readJson仅JSON。预算code38917775<=96MiB、image70324043<=128MiB、total109241818<=192MiB，index932910<=8MiB，单对象<=8MiB；不扩项目/SDK限额。

原HTTP采集由主控/开发完成，本分支无GET或网络；不把封面供应计作ABI、GUI或模块运行。无SDK/实体/服务/重编码，未执行verify尾写freeze。所有自有进程已结束。

证据：[independent.json](evidence/mindplus-web-20261208/resources-r3/independent.json)；探针：[mindplus-web-resources-r3-20261208.mjs](mindplus-web-resources-r3-20261208.mjs)。
