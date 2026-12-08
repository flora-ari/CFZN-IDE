# C3 canonical 图、编辑与宿主接入契约

2026-12-07，主控接受 `mindplus-cpp-program-frontend-20261207.md` 的实现结构，以下四项决定优先。实施由原前端负责，原后端的 `program/` 在最终冻结后供独立验收，不修改原 VM 或 Blockly 工厂。C1已发布归档继续完整保存，以下是新增程序能力，不能据此宣布全部模块/板型完成。

## 来源身份和启用范围

首批只对有C1完整文档身份、上传模式且来源/当前图全部满足已审规则的活动页启用。普通旧OB及手动稿保留原入口；普通项目的typed持久格式另批实现，不伪造Mind+ Source。任何未知执行节点、类型、mutation或库不得删去后给成功。已知脱离执行链的积木保留但不执行；未知脱离块仍列具体诊断，不计为已兼容。

新graph适配器ID为 `ccraft-mindplus-cpp-canonical`，Work engine version为 `1.0.0`。其definitionSet用实际graph规则、类型/根规则、已冻core/program来源清单和基础emitter文件的路径+SHA配方固定，交主控冻结后发布，不填占位摘要。它与C1迁移来源身份分开。新增块迁移以adapter `ccraft-mindplus-import` 的 `1.1.0` 及新语义集记录；现 `1.0.0` / `413531e7f390dbd97990123b01d2b914528b8d4b40894964efbf5cdc23f1e6e4` 仍可读取。只预览不修改原迁移记录；旧页新增支持时按实际发生迁移记新身份，raw source原字节不变。不得把任意旧/未知摘要加入激活白名单。

## 主控与程序阶段

本批真实来源先闭合Uno/FireBeetle-E：真实Uno blink与气体传感器项目为原件验收基线。所有目标一并检查，唯一主帽子确定主程序owner，不按当前点击角色改变所编译根。多主帽子、未知跨目标入口、forever之后仍有命令等尚未闭合结构明确定位诊断，后续按原语义扩展，不能静默择一。唯一主帽子下的空程序合法；无forever仅setup，首个直接forever的SUBSTACK为loop；普通嵌套forever仍用已审循环方法。

Mind+ old sourceId `esp32` 按原件保留mpython/掌控板语义，不能与本站通用 `arduinoEsp32` 同名合并。宿主profile与源板身份分别验证。本批普通Esp32继续旧原生链；前端把实际通用板小包路径/版本/config/main摘要与原生引脚规则交主控，之后单独批准新增 `ccraft-esp32` registry身份及GPIO规则，不能先借掌控板P/Y菜单。此暂定范围不删除全量通用ESP32/其他板型任务。

## 可编辑块与类型事务

批准内部ModuleEntry可选 `codegen:'mindplus-c3'`，既有模块缺省为原native路径。新就绪判据必须核实际外部Blockly定义、固定C3方法ABI及整程序入口，禁止空Arduino generator占位。新增可信 `mindplusCppCore` 提供实际审阅的缺失定义/菜单/动态形状；15项无同名定义只是目前候选数，已有同名定义若ABI不等价也需精确转换或新增可信定义，不以15作功能上限。ABI相同的原生定义复用，颜色与原分类延续现样式。前端实际新增/修改、连接检查、复制/撤销、导出重开均需验收，不能只把导入文件变成源码。

类型控件绑定稳定变量ID并写C1 canonical.typeId；source表和保存监视器值不改。创建/改类型/删除须进入同一编辑事务及撤销/重做栈，可用外部注册Blockly事件或既有事件接缝；不能仅改内存Map或把类型塞进cloud元组。类型歧义和不支持范围明确诊断。仅只读compilationView归并当前目标映射，预览不保存/不序列化VM/不增脏版本。初值遵从C3主合同的原0/空String/空List规则；过程参数与节点用稳定ID，不按显示名跨scope合并。

## 快照、文件与编译身份

`documentSnapshotSha256` 取固定recipe `ccraft-cpp-snapshot-v1`：对纯JSON对象 `{recipe,project,editor,variableTypes,modules,board,generator}` 递归按JS UTF-16键排序后紧凑JSON的UTF-8 SHA256。数组保留顺序、Unicode字符串不归一化、有限数按JSON表示；`project`是本次实际图，`editor`只含codeMode/manualSource等影响来源的持久编辑字段，`variableTypes`为本次已归并固定类型记录，modules含实际当前包身份，board含源板/宿主profile身份，generator含新适配/核心语义身份。recipe字段和每个子对象闭合定义由前端文件固定并附夹具，不能混入token、OS端口、当前时间、标题或缓存生成文本。documentId/editVersion/pageRevision等迟到守卫另保留，任一改变就不复用旧票据，不能用immutable source archive SHA代替当前图。

ProgramResult的入口 `sketch.ino` 映为 `sketch/sketch.ino`；其它生成源相对文件统一加一次 `sketch/`，拒绝已带前缀的混合输入。库文件单列 `libraries/<固定库ID>/...`，bundle digest沿EngineHost原相对路径/UTF-8字节排序配方。严格核路径、CRC、每文件大小与SHA及总预算，nodeSpans同路径映射。入口/辅助源/依赖一并捕获，完整work的inputSha与ZIP submissionSha分别保存；对账和上传复用只用原票据requestId+同ZIP，不另造UUID重提。

Arduino核心由精确runtime/profile及其identity约束，不把program的 `arduino-core` 需求伪造成未知catalog库。SimpleList和DFString可使用主控固定的 `packages/mindplus-runtime-resources/manifest.json` 原库闭包；必须整体打入bundle并逐文件/树SHA核对。解析完成表示实际库文件及其声明身份已齐全，不等于已经编译通过；各profile的实际编译证据独立记录，不能把历史QA结果当作允许用户发起正常编译的白名单。dfrobotRandomSeed和其它尚未供应依赖继续unresolved，不能塞空实现。资源未就绪可预览，真实编译/上传仍沿必要资源准备、作业取消和唯一串口所有权。新EngineHost缺失不静默降单源码。

验收分纯图/组件、实际GUI、真实宿主编译和公网四层。覆盖两真实原件、typed字符串/列表与过程实际编辑保存、阶段/单次ADC、同名scope、类型撤销及C1 raw保全；再核换页/板/类型的迟到结果、辅助文件改变使旧build失效、同request丢响应对账、取消和旧Link。实体烧录不自动执行；普通项目/手动稿、新建帽子和会话保持的既有行为继续验证。
