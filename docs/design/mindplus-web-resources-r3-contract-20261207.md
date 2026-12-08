# 网页固定封面资产 R3（主控冻结）

批准用 `cover-sources/PLAN.json` SHA `1bbf5947d33a0ccc2c777514d7a7d8537045c15b2db3833d3d06a52af10834bc` 的 523 个实际原 URL 及已取得原字节补卡片封面。追加输入 `cover-additions.json` SHA `f2558ce8348f5473c5d1f33d6a048bc86c2800214a2eb6b8d435228222b4069f`，RESULT SHA `d9a4d90fd443c193523a07882a030b7c1d03b1ce4283324730add712d8c09df3`。417 个 unique 原图／70,324,043 B；11 个名为 PNG 且 HTTP PNG 的 body 实为 JPEG，按实际魔数、解码尺寸和字节 SHA 供应 image/jpeg/asset.jpg，原 URL／冲突保全，不转码或改图。

此为现有卡片数据补齐，不改布局／尺寸／配色／控件。图片沿现 img 容器、完整包含显示；可加 loading=lazy／异步解码，避免原大图全部在首屏解码，不裁剪／拉伸／预重编码。实际 body 最大7,568,860 B，原尺寸最大6000×4000；仍每对象8MiB。预算明确拆为：code/JSON unique <=96MiB；image unique <=128MiB；两者合计 <=192MiB，index <=8MiB。实际当前总109,241,818B符合本次明确预算，不扩大工程文件或 Native 下载／SDK cache 限额。

先构造 `.runtime/qa/mindplus-web-resources-r3/package` 自包含候选，不改活动 R2 或正读源的 ABI。**现 source-lock.json 保持 R2 的原字节／523 code/config refs不变**；封面独立在新 asset-lock.json 中绑定 resourceId/mode/kind/configSHA/原cover值/精确来源及 ObjectRef。纯 `createCatalog(lock,reader,assetLock?)` 可选第三参数，缺省保持原R1/R2全字节算法；producer明读asset-lock生成R3。这样新增图片不改变代码来源选择，不能把图片更新当生成器代码变化。

ObjectRef 允许新增 image/png 与 image/jpeg，分别固定 `/mindplus-web/objects/<sha>/asset.png|asset.jpg`。原 JSON/JS验证与 readJson 限制保持；Source URL 仍是采集的同资源目录精确 HTTPS URL，无 query/fragment/credentials。PackageEntry.cover 为 null 或该图片 Ref；packageTree 仍 null。读取asset-lock必须核config原cover解析的URL与源mode/kind/完整ID一致、原configSHA一致、图片magic/bytes/SHA一致；不从旧版本借一张图当精确供应。

保留R1/R2两catalog及改变的producer/manifest历史，source-lock原3ba0...ff0a不动；旧1059条除523 cover字段以外全部深等，所有原对象逐字节保持。新freeze、预算／构造／历史重构／523来源关联／417body与MIME冲突检查完成后交 root 精确delta；不要重复HTTP，也不要覆盖活动包。root再协调固定reader的新增媒体类型／nullablecover及activecatalog SHA机械更新、静态准备发布三代catalog和原图，前端VM/字段功能不受本候选影响。

图库raw与代码源、ABI能力、Native SDK准备和硬件运行仍分别留证。封面有图不代表模块已运行；剩余字段／原生接入／全部provider功能继续。不要改供应API15产品、原CLI、UI架构或打开媒体/设备权限。
