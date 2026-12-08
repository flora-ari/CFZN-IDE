# 原版本 ID 与 C1 保存接缝只读核对

2026-12-07；本轮不修改 VM、注册或持久逻辑。证据 `.runtime/mindplus-web-selector-frontend-20261207/vm-id-static.json` 来自固定 upstream tgz 内原 GUI 的 AST 模块定位和源码摘录，记录整包/各 factory SHA 与 UTF-16 位置；未执行原 VM 工厂。该静态核对不能代替实际包的注册/保存重开。

## 原 VM 并非统一“允许或禁止点号”

| 原模块与位置 | 实际行为 | 后续适配意义 |
| --- | --- | --- |
| 356，serializeBlock，精确位置见证据 | `obj.opcode = block.opcode`，不规范化 opcode | 实际工作区里原本存在的完整类型可原样进入 blocks JSON，不需为存储制造 hash 名 |
| 356，getExtensionIdForOpcode，UTF16 5996501附近 | 取第一个 `_` 之前的前缀，`/[^\w-]/g`替换成`-`；点号opcode若没有`_`则得不到prefix | 原 `ext-...@0.0.3_method` 自动推导的 extensionID 会变成另一串；原 `namespace.method` 不会凭空获得可加载扩展身份。不能据 blocks保真断言自动 extension 列表也保真 |
| 1228，_sanitizeID，UTF16 11593415 | 只替换 `<`、`"`、`&` 中首次匹配字符 | 此单方法本身不删除 `@`/点号，不应笼统声称它禁止版本 ID |
| 1228，_prepareExtensionInfo，UTF16 11594020 | category.id 必须 `/^[a-z0-9]+$/i`，随后可能按device type加前缀 | generic getInfo注册的类别身份不能直接塞整条版本resourceId；category、opcode、resourceId是不同角色 |
| 630，addDeviceExtension，UTF16 9067500；356，deviceExtensions，6008969 | id原样作Map键，序列化为`runtime.getLoadedDeviceExtension()` | 已审外部设备模块可以保留原resourceId作为所选模块列表身份；不是必须将id哈希为新别名 |

所以优先保留原 mode+resourceId/版本，并分别核实际 Blockly 定义类型与 primitive 注册后的 opcode。直接在Blockly对象定义可容纳完整字符串，但运行注册是否产生相同类型，需后端ABI给出完整路径；不靠“字符串能作object key”证明实时已可运行，不修改原sanitize或序列化函数。

## 当前 C1 实际保存路径

`session.ts:writePage` 将project/editor写成内容ID，`canonical.bindings`保存精确path→fileId。保存时只淘汰旧媒体引用，保留非媒体资源，再纳入本次实际文件；禁止覆盖`cfzn/mindplus/`保留路径。它并没有要求把源包文件名改成hash别名，storagePath与logical binding原设计即分离。

`registerPackage` 当前只从原source.entries寻找`<sourceId>/...`；对非legacy-thirdex还要求config有`isBoard`字段，否则舍弃包成员作为reference。新网页真实config使用`isDevice`，已核Uno为true、DFR0022为false，均无isBoard。因此不能把现函数直接当作新静态包嵌入器，也不能只给canonical.bindings加文件后声称package关系已经齐全。

## 给主控的最小后续方案

1. 目录/选择/恢复身份始终保留原 `mode`、完整 `dev-/ext-...@version` 和该版本；优先允许web模块 `ModuleEntry.extensionId`／`runtime.addDeviceExtension` 使用原resourceId。现接口字段本来为string，无需hash别名。主板对应本站宿主device/profile另存既有受审映射，不把原sourceID改成Uno。
2. C1 `DocumentPackage.sourceId`使用原resourceId，version使用原version；原raw继续原样保全。Canonical工作区的自动extension推导不能作为唯一来源，捕获时应以实际受审加载绑定核对列表；只有其确为原serializer生成的派生项才可精确纠正，未知extension不丢弃。
3. 如需把受审静态config/main/资产保存在文档内，传给canonical.bindings真实原logical路径与字节；扩展registerPackage读取“本页明确绑定的资源集合”，按原内容集合配方计算contentSha256。明确定义`isDevice`用于新网页已核配置的kind，不把所有dev-前缀都当device。无需新sidecar文件/新schema/新API，也不把单main SHA塞进package集合hash。
4. 若原通用注册不能无损创建完整opcode，按后端真实namespace与精确表决定：可直接复用原opcode的先保留；必须canonical转换的沿C1已有raw→canonical语义关系及新定义集合，而不是临时自建hash映射层。该转换须主控另冻，不能修改当前已发1.0/1.1或静默冒原件没变化。
5. 普通OB本身没有C1包关系，不自动伪造Mind+来源。对其如何保存新选择的网页包，需要主控先指定承载字段/实际包归档方式；纯selector本轮不自行决定。实际注册与持久接口未冻前，三纯模块不接入Library卡片，避免只可见不可用。

下一批验收必须取同一原source版本的真实工作区：原opcode／注册后类型／primitive或生成器对应、完整导出中的extensions与deviceExtensions、C1包/媒体绑定、重开同版本及未知项保稿。此报告不把静态原字符串保留或供应条目数当作该闭包已通过。
