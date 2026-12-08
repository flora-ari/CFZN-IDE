# 原网页包接入现有编辑器 v1（主控冻结）

批准 `mindplus-web-projection-binding-frontend-20261207.md` 第 1–6 节按以下条件实施。前端持有 Library／外部适配／文档绑定，后端持有 `packages/mindplus-web-abi` 的受审原包转换、constructor/provider 与网页生成闭包。原 VM／Blockly 字节不改，现有 UI、旧模块和旧文档保留。先交能执行的完整链，继续全目录 ledger，不能用展示卡片代替模块。

## 原生接缝与内部身份

准入外部 proxy 调用当前原实例 `_registerInternalExtension`／原 `unloadExtension` 及已有设备扩展 Map；不得改写这些方法、替换工厂、改 packed VM 或调用全局 clear 清用户模块。按每类别 proxy 注册，源 constructor 始终收到原 resourceId。`C + hex(UTF8(JSON.stringify([mode, resourceId, mainSha256, categoryIndex])))` 作为内部纯字母数字 category/service ID；这是确定的完整可逆编码，不作为源包身份。注册后核实际 Blockly 类型和 primitive，维护精确双向 source opcode、menu/shadow、monitor 映射并检查冲突，不只猜字符串。

原 getInfo／菜单／类型／special metadata 保留。常规类型沿真实入口，GROUP、SUBMENU、EVENTHEADINNER、custom field、mutation 等逐项补外部投影；不能默默丢弃。缺能力报告具体包／block／字段，同时继续补齐，不把未实现永久包装为完成。失败只卸载本 generation 的候选，并保全已提交项目和其它库。

## 原实例卸载的窄兼容处理

根在原 GUI 文件 UTF16 8999657 直接复核 `removeScratchExtension(id)`：`_blockInfo` 保存类别对象，却调用 `.indexOf(id)`，得到 -1 时会删除队尾；manager `unloadExtension`（11508284）又传 string id。不能盲调损伤其它库，也不能把这个既有缺陷当全部新模块只能队尾卸载的永久限制。

准入外部 adapter 的同步窄处理：仅当 `_blockInfo` 中恰有一个**本 generation 实际登记且仍为同对象**的类别、`_loadedScratchExtensions` 中恰有该 own id、manager 对应 loaded key 仍由本 proxy 占有，先把这个自有类别对象从原位置移至数组队尾，立即同步调用原 `unloadExtension(ownId)`。原函数删除队尾后，其它类别的相对顺序与正常删除该类别一致；不替换／改写任何原函数、原 factory、原 VM 字节，不改其它类别对象。全过程不 await，不发中间事件；条件不成立在 mutation 前明确拒绝，不猜测 -1 目标。逐类别注销，成功后核原 loaded Map／列表和自有类别确已消失。

primitive／hat／monitor／service 的额外清理只处理 registry 记录的 own key 且 value 仍是 own exact reference；不删除已被后来 generation 替换的值，不全局 clear。发现上游事件异常或不可证占有时保留诊断并安全收尾，不回滚覆盖别人状态。必要定向以三个真实类别中间项移除、失败候选撤销和旧 generation 无权删除新对象为门槛，原 GUI 整 SHA 继续保持。

## 精确来源与文件事务

仅执行正式 ABI registry 中匹配 mode/resourceId/configSHA/mainSHA 的 factory，不执行工程内 JS。归档所带 main/config 用于保全和摘要匹配。目录的 unreviewed 记录不能自动晋升实现能力；受审 registry 单独记录每项实际定义／生成／实时能力。

沿现 C1 Package、canonical.bindings、files、deviceExtensions 记录原 resourceId/原版本与实际包成员，保留全部 raw、变量、素材。集合 contentSha256 用现路径／摘要／size 排序配方，不能以 mainSHA 替代。普通 OB 不伪造 Mind+ source，模块原字节仍包含在普通归档内。允许 prepareArchive 的内部解析参数接收实际 archive entries，供 web resolver 在 LOAD／stop 前准备完整依赖；不新增 HTTP／sidecar schema，不泛放任未知 category 前缀。

`session.registerPackage` 可新增显式 web 分支，从真实 canonical bindings 校验 config.isDevice、完整 ID／version／源摘要及类型，旧 isBoard/thirdex 路径保持。新增来源不修改 source.entries。新网页实际包转换使用独立 `ccraft-mindplus-web-import@1.0.0` 与独立 definition-set；旧 MP／已保存 import@1.0/1.1/1.2 不重标。新网页注册与原图转换在新的模块实现，不以旧 alias 转换器冒充全部 web ABI。

当前 import1.2 尚未发布；本轮 session 集成若改变其 recipe 摘要，先报主控，再由主控在最终认证前更新候选 1.2 definition/freezes，并补必要交叉验证；不得修改历史已发布 1.0/1.1。已冻结候选的测试证据保留，不暗改其 SHA 或宣称验证了后来的文件。

## 生成、实时与接入顺序

源码 BlockLike facade 从真实当前图读取 input/next/fields/comment／shadow，转回原 source type；参数和 collector 沿正式 ABI 组件，不复用桌面同名 API。默认 serial9600 priority9、显式 begin 覆盖、pinMode 清理、HAT 函数头/next 函数体、变量/过程/控制/核心/shadow 逐项闭合；未知图节点不能跳过。一次生成只有一个 owner，手稿／旧 C3 仍按其原路径，generation 变化取消迟到结果。

runtime ports 分阶段、按实际 runtimeVersion 门控，绑定真实 VM targets/events/util；被动 createSerial 只构造 facade，真正 open/write/drain/close 沿现唯一 HardwareSession 与已冻轻量桥，禁止构造/导入/菜单/保存自动 I/O。实时保留二进制协议、Promise/yield/undefined/error；不能将终端文本当 Firmata 输入，也不能提供空对象/no-op 端口冒能力。

允许新增提案的七个前端文件并按正式 types 开始实施；先可独立测试的定义投影／精确绑定／原生注册和四样本完整生成，再接实际 Library 与适配器，随后补全 464 ledger 中其余包。后端 ABI 产品 SHA 未就绪时只消费其公开 types／测试明确标记的 fixture，不造生产假的 handle。Library 沿现卡片／分类／搜索／全滚动布局，源精确版本恢复不静默升级，待实现项诊断不伪造 ready。

验收使用实际原 VM／Blockly、正式 factory、真实归档及最终同包 GUI；受控二进制 transport 与本机 CLI 软件验证分别记明。实体串口、复位／烧录不在本轮自动操作范围；四样本通过仅为完整框架门槛，不代替全部主控／模块目标。
