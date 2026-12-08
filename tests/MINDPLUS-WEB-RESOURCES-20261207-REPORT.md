# Mind+ 网页静态资源独立验收（2026-12-07）

结论：PASS，仅静态供应，不代表ABI、编辑/生成、实时或编译运行可用。

source-freeze SHA `0518be2b897a02bf622c5655493b40673d328033f8427b5da48fb38fa78c684d`及962文件摘要全匹配。catalog `4d6f8c0fb6243081eb77369334b2e80a0a13e0fcb8c68b387f83f4f736e00b52`，718257B，独立两次createCatalog与已生成index一致；build --check及8项既有测试通过。

独立逐928 config/main对象对照原RESULT及实际原采集文件：HTTP记录200、SHA/size/字节一致，共34721390B。4 raw及filters/tags/core/library共26引用逐字节对照原件；core/library来源是backend resources目录，不是captured-json列表，初版探针该来源假设已纠正，产品未改。

1059全部版本保留，464 code-pinned、595 descriptor-only；旧版config/main均null，不造空实现、不替换最新版本。951唯一对象/954引用共36656041B，内容去重不合并模式身份。packageTree/cover全null、abiReview全unreviewed。测试明确校身份冒用、版本缺失/重复/降级、路径/媒体类型/预算、raw与config不同源、未审ABI及原索引锁。

没有运行会覆写freeze的verify尾写；无网络、源包执行、安装、public/dist写入或Link操作。研究最新版本不是网页selector；资源完成不是全量功能完成。

独立探针：[mindplus-web-resources-20261207.mjs](mindplus-web-resources-20261207.mjs)；证据：[independent.json](evidence/mindplus-web-20261207/resources/independent.json)。

## R2 独立增量补核

活动freeze dc984469ef24595106753a5f6099d77aa1e12429eea0f476055a709b6bc3fea3匹配。独立逐1059行比较旧4d6与新759，仅59行config/main/supply改变，余字段严格深等；原descriptor-only变code-pinned，新增118引用实际对象SHA匹配。当前为523精确包/536 descriptor-only，研究获取不等于selector或ABI可用。

独立单次11定向PASS、0skip，包括历史464/当前523同producer重建、原464/raw/metadata/index保持、新59对118原采集对应及DFR0715@0.0.2确实缺isDevice不补字段。该条类型来源为原catalog和固定URL，不推为ABI证明。

旧4d6 index与R1完整备份逐字节同；独立核历史b521 package的487文件及freeze自身（共488）保持，未重跑旧ABI。主控1096文件全SHA与全量root核验另见 docs/evidence/mindplus-web-resources-r2-root-20261207.json，本分支不冒其执行。证据 independent-r2.json；独立探针tests/mindplus-web-resources-r2-20261207.mjs。无网络、包执行、build/GUI/SDK或硬件。
