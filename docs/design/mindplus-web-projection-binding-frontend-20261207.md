# 原网页包接入现 VM、Library 与工程的最小方案

2026-12-07，供主控冻结。依据 `mindplus-web-package-v1-contract-20261207.md` 及其ABI d.ts。本提案不改产品、HTTP、VM/Blockly或已冻结导入1.2；selector三纯模块已独立冻结。后端拥有 packages/mindplus-web-abi，前端只消费其正式输出，不复制旧桌面SourceContext或导入.runtime候选。

## 1. 三个 owner 与身份

后端 TrustedModuleFactory 持有单包require表与真实constructor/provider；前端文档generation持有handle、定义投影、原↔本地opcode表和菜单请求；现 HardwareSession/获批轻量bridge持有真实端口/进程。generation更换时先停止旧执行，再释放自己handle和订阅；失败候选不替换已提交绑定。定义、导入、保存不open串口、不安装/执行进程或自动刷固件。

`construct` 的 instanceId仍传原完整 resourceId，不能为迎合本站category而改constructor参数。源identity精确为 mode/resourceId/configSHA/mainSHA，宿主board/Profile另有既有绑定；旧通用ESP32不能借掌控板源ID。realm/factory不是全局安全沙箱，只有已锁受审registry可构造，不执行项目嵌入JS。

## 2. 实际 native 接口与安全 category

已直接只读固定upstream原factory，除先前 vm-id-static.json 外，本次补核的UTF16位置如下；这是原接口证据，不是新集成运行PASS：

- VM模块1228 `_registerInternalExtension` 11591881：用 `EXTENSION_ID` 或 `DEVICE_ID` 建 `extension_<ordinal>_<id>`/`device_...` service，dispatch注册后返回serviceName。原 `getIdFromServiceName` 再按`_`拆第三段；因此直接将含下划线的任意完整resourceId当service身份也可能截断。
- 同模块 `_prepareExtensionInfo` 11594020要求category.id纯字母数字，`_prepareBlockInfo`只按原sanitize清理opcode并绑定service方法。
- 模块630 `_registerExtensionPrimitives` 9008080注册实际类别/方法；`_convertBlockForScratchBlocks` 9018866明确原生最终类型为`${categoryInfo.id}_${blockInfo.opcode}`。
- 模块1228 `unloadExtension` 11577955删除该extension加载键并调用runtime.removeScratchExtension；不通过clearExtensions清空用户全部库。设备模块另有原 `addDeviceExtension/removeDeviceExtension` Map，原完整ID可保留在这里及导出的deviceExtensions。

建议每个需要原生primitive的类别使用一个外部proxy；通过既有实例`manager._registerInternalExtension(proxy)`注册，完成实际definition/primitive/toolbox校验后再登记本proxy加载键，卸载用原unloadExtension。没有改写原方法或打VM工厂补丁。该私有实例接缝与现deviceRegistration同类，需主控明确准入。

安全类别算法为 **可逆编码，不是hash别名**：若已受审原native等价类别及opcode可直接复用，则沿原类型；否则 `C + hex(UTF8(JSON.stringify([mode,resourceId,mainSha256,categoryIndex])))`。只产生字母数字，无`_`，带完整精确版和原类别序号，注册前查冲突。该ID仅内部category/service角色，UI名称/颜色/图标仍原getInfo。source包ID、constructor参数和保存版本都不被改成它。

proxy.EXTENSION_ID等于这个类别ID，getInfo返回单类别数组，避免多category的自动extension前缀与加载键不一致。每个实际block保留原声明local opcode；仅proxy.func选择本站确定方法名并显式调用handle.callPrimitive。source opcode→actual native opcode表须在原注册完成后根据原描述和已注册Blockly/primitive核对，包含菜单shadow和monitor；不能只拼字符串便当成功。如果原web完整opcode无法经过category限制保留，必须记明这条精确双向关系。实际序列化的block.opcode虽原样保留，但自动extensionID会改@/点号，不能把二者混为“已保留全部原ID”。

标准COMMAND/REPORTER/BOOLEAN/HAT先沿原getInfo转换口；GROUP/SUBMENU/EVENTHEADINNER、custom fields、dynamic mutation等在自有blocks/toolbox投影逐项补。发现未处理元数据必须给具体诊断，不能丢字段后显示近似块。真实shadow创建/变形仍遵循原事件顺序，不能重现之前moveBlock或自动shadow缓存误判。

## 3. 新增前端文件与最小改动口

建议位于现 `src/extensions/mindplus-web/`：

| 新文件 | 职责 |
| --- | --- |
| `implementation-registry.ts` | 仅消费正式ABI组件的受审factory清单，匹配精确来源SHA和验证能力；目录本身仍unreviewed。缺实现不造函数 |
| `definition-projection.ts` | 单对象/数组getInfo→原类别副本；safe category、proxy元数据与实际opcode表；locale、菜单回调、默认字段及special metadata保持；检查与已加载类别/块冲突 |
| `runtime-ports.ts` | WebRuntimePorts分阶段与版本门；源板、原getPins特征、真实VM事件/targets/util、已冻薄桥端口；不暴露任意window/Node或空能力 |
| `native-registration.ts` | 只封装上述proxy注册/原API卸载、成功判定及当前generation归属；失败卸载候选自己的键/订阅，不清用户全部库 |
| `web-generator.ts` | 实际Blockly→源BlockLike facade→后端WebCppCollector；原参数/返回/优先级和provider receiver；整图迟到守卫，不回退跳过未知节点 |
| `project-bindings.ts` | 当前实际source版本/本地category-opcode绑定，导入/完整或普通归档预检/保存/恢复；资源只按已锁registry校验，不执行归档main |
| `projection.ts` | selector→现Library数据、当前真实已加载状态和诊断。保留现grid/卡片/footer/搜索/分类和全滚动，不新增页码或页面 |

现入口：`adapter.prepareModule/registerModule/loadDevice`按正式实现种类分派；不能删其generator守卫便放行realtime。`moduleCatalog`返回已有+受审web投影（原源ID保留）；`BuiltinResources`继续既有模块，web固定reader不混入其版本SHA。`prepareArchive`在VM stop/clear前准备所有确切web绑定；沿现事务备份/兼容预检和回滚，再在commit处替换generation。`ToolboxPresentation`登记实际类别，不替代真实runtime注册。新建按已有new-only语义清旧模块/手稿，保留所选board和有效session，不把旧web实例带入新文档。

## 4. 菜单、执行与原网页C++

菜单string回调由原object或后端已确认的provider receiver调用，不能把函数从对象拆出裸调。菜单items/acceptReporters/默认值/field/checkType、原shadow类型分别保存；返回Promise或未知custom field若原VM入口不支持，须明确补外部UI接缝或拒绝该定义，不伪成空菜单。异步菜单回填核document/generation/语言/board版本，迟到不覆盖新板。

realtime proxy转发真实args/util/realBlockInfo并保留Promise、yield和错误。动态mutation.blockInfo须映射回原source描述给provider，不随便用静态info覆盖。runtime端口getCurrentDeviceId返回原不带版本源ID；原网页getBoardPinsByType按原getDevice/getPins和特征表过滤。无源板绑定时不能从本机Profile猜管脚。

createSerial只构造被动facade并保留真实open/error/data/close时序；真正open/write/close通过现唯一串口owner和已冻薄桥，不创建第二套VM写流。定义阶段调用实际I/O明确失败。连接动作前互斥、用户断开、文件替换和generation取消均核owner，不自动重连或刷固件。更多transport实现另据薄桥合同冻结，不改当前已验hardware-controller。

upload路径将真实活动图转换成source BlockLike facade：type取原source block/shadow，getInputTargetBlock/next/fields/comment来自当前真实图；参数由后端原web getParameter取值，按原顺序和单次求值调用handle.callGenerator。`WebCppCollector.addSetup(id,code,priority,coverage)`的第三参是priority；`addObject`第二参是完整声明；deprecated addCode/addEvent等保持throw。不复用旧桌面同名API，不拼一个Arduino generator空stub。

原main启动头/setup-loop与DFR0027非main HAT→函数头+next函数体分别收集；原provider/core/shadow和变量/过程/控制闭包未支持的节点完整诊断。已有C3文档/普通OB/手动稿保持旧owner，实际web文档用新owner，不能两个生成器争写代码区。生成结果仍经完整快照/板/端口校验；单INO/core-only可交现`.15`旧build，额外文件/依赖未闭合不丢弃或冒build成功。

## 5. 不新增sidecar schema的精确版保存候选

优先复用已有C1字段与归档实体，不建立hash alias表或新增public字段：

- `DocumentPackage.sourceId`为原resourceId、version为原version；源码模式来自page.mode。actual category/opcode映射由受审implementation+源identity确定，在运行时重建，不把安全category当原包ID。
- 选中的web模块原resourceId进入现`deviceExtensions`，利用原runtime Map无损存ID；canonical.blocks保留实际原生类型，source.raw继续原类型。自动`extensions`可能含本地categoryID，loader必须由确切已声明source绑定预注册这些category；不能对任何未知本地prefix放开网络加载。
- 所需config/main/资产以原logical路径`<resourceId>/...`和真实字节进入canonical.bindings及包files，用原集合SHA配方计算contentSha256；不是把单main SHA假作整个包hash。归档main只用于保全/核来源，执行仍必须命中固定可信registry及同SHA。
- `session.registerPackage`新增显式web分支：读取当前canonical绑定的实际包成员，核新config.isDevice和精确source ID，而非现有仅source.entries+isBoard的旧分支。对旧包原逻辑不变；原C1 source.entries/raw不因用户后来加模块而被改写。
- 普通OB不伪造Mind+ source；同一web模块仍用原deviceExtensions和普通归档内上述包文件保存。恢复在load前核文件/registry，完整C1另有包关系。现普通`readProjectModuleReferences`只返回ID，需在现prepareArchive中另把实际归档files交web resolver；这个内部签名与`validateProjectExtensions`的web分派由主控冻结后实施。

以上是待冻结的持久分支，不更改现存旧文档。新实际web导入建议独立 `adapterId='ccraft-mindplus-web-import', adapterVersion='1.0.0'`及新definition-set；不再扩充刚收口的`ccraft-mindplus-import@1.2.0`。旧MP和已保存1.0/1.1/1.2仍按旧读取身份；具体新identity/root路由由主控确认。

## 6. 第一批实际验收和待决定

以正式四样本构成最小可运行链：Uno0.0.7和FireBeetle-E0.0.7定义/串口/IO，DFR0027非main HAT，realtime Uno0.0.3真实args/util和假二进制transport。逐项核实际注册类型、菜单、mutation与撤销、source BlockLike参数、默认9600 priority9/显式覆盖、pinMode覆盖、单次读取、导出原精确source包/全部raw媒体、关闭重开与换页实例隔离。最终同包GUI验证与fake native传输另外执行；不能用四个driver输出替代原GUI。376/32及全部464仍按ledger继续闭合。

请主控冻结三个内部决定后开前端实施：①可逆safe category+每类别proxy注册/卸载的实例API准入；②上述原ID/包成员/现归档字段的保存关系和新import identity；③第一批受审factory的正式产品SHA/资源与能力清单。无需新HTTP/存储schema或改VM；任一包有额外元数据/能力不能默默删掉绕过这三项。
