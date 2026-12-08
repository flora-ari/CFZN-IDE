# C3 前端 canonical → 完整 C++ 程序设计

2026-12-07，设计交主控冻结，当前不改产品。依据 `mindplus-cpp-program-contract-20261207.md`、已实现 `packages/mindplus-codegen/program/index.d.ts` 与 C1 完整文档 A1–A6。C1 已独立发布，不能为接生成器改变其来源/归档语义。全量模块、其它板型、Python/MicroPython 仍在总 ledger，本批闭合下述 C++ 程序链，不以局部预览替代完整能力。

## 1. 实际落点与已有组件边界

| 已有位置 | 核对结果 / C3 接缝 |
| --- | --- |
| `program/index.d.ts:1–26`、`validate.mjs` | 直接复用闭合 ProgramIR/ProgramResult；documentId 为数字，4 种 pageId；类型仅 number/string/boolean/list-string，不能添加工程内任意 cpp 类型或 JS 函数。验证器检查图、scope、statement 归属与 cycle，并在异步散列前持有副本。 |
| `program/registry.mjs`、`source-abi.mjs` | 固定 54 个 instance 用户方法：Control8/Operator28/Data16/Procedures2；另 9 个 static helper，共 63 个方法。不能说成 63 种可编辑积木。registry 尚无真实板 IO emitter，基础 blink 图目前不能仅靠此组件生成。 |
| `src/openblock.ts:94,121,334` | iframe 已有 document/editVersion、VM 序列化、C1 owner、当前模块与硬件源回调；在此捕获当前图和版本，不让 Worker 读取 VM。BlockSense 现有捕获保持独立。 |
| `src/mindplus-document/session.ts:113,174` | VariableType 保存 source/canonical 双端，capture 处理目标重排/删除/新增；初始 canonical.typeId 为 null。C3 需只读复用其映射归并逻辑，不能用旧快照索引直接索引现在的目标。 |
| `src/mode-controller.ts:21–26`、`src/mode-ui.ts:71–106` | 当前展示/实际编译都从 Redux.codeEditorValue 取单入口源码；manual 由原锁语义决定。应接入完整生成结果控制器，不把异步错误消息写入 codeEditorValue 当 C++。 |
| `scripts/openblock-hooks.mjs:348` → 原 GUI `src/containers/blocks.jsx#workspaceToCode/onCodeNeedUpdate` | 现非 VM GUI hook 仅检查 generator 存在，随后仍调用原 workspaceToCode。C3 在此增加明确的外部生成分支；旧分支保留。不可改 Arduino/Blockly 压缩工厂实现此替换。 |
| `src/hardware-controller.ts#run` | 旧链提交 `/builds {code,moduleIds,libraries}`，再检查源码/版本，受控释放串口、旧 `/uploads`、恢复。不是多文件输入的身份模型；只给新输入增加明确分支，不全局改 HardwareSession 或创建第二写流。 |

本站固定上游 map 中 `openblock-blocks/blocks_compressed_vertical.js + blocks_compressed.js` 与 `arduino_compressed.js` 的只读核对：54 方法中 39 个同名 Blockly 定义候选；15 个无同名定义。此为定义存在性，不是类型/参数/运行或生成 PASS。原 native `Arduino.init` 非列表统一声明 float，列表为 SimpleList<String>，不具备 C3 完整 typed 上下文。原 prototype 对 `%n/%s/%b` 分别生成 float/String/boolean，但参数旧命名按显示名建表，会碰撞；C3 必须用稳定 ID。

## 2. 一次捕获与不可变 IR

建议新增 `src/compat/cpp/{capture,graph-to-ir,types,roots,board-rules,node-locations}.ts`。capture 在 iframe 同步读取：

```ts
type CaptureKey = {
  documentId:number; editVersion:number; pageId:PageId; pageEditRevision:number;
  codeMode:'generated'|'manual'; deviceId:string; profileId:string;
  adapterId:string; definitionSetSha256:string;
};
type CppCapture = {
  key:CaptureKey; canonicalProject:Json; editor:EditorMetadata;
  variableTypes:VariableType[]; sourcePackages:Package[]; canonicalPackageIds:string[];
  sourceIdentity:ReviewedBoardIdentity|null;
  nodeLocations:ReadonlyMap<string,CanonicalLocation>;
};
```

这是候选内部形状，非 HTTP/iframe DTO。nodeLocations 留在 iframe，Worker 只接收闭合的纯 JSON ProgramIR。深复制图数据，显式验证预算/有限数/Unicode，冻结后才发送 Worker。使用 `vm.toJSON()` 当前原始目标，不先 `saveProjectSb3()`；C1 未编辑页不能因为预览产生原生序列化或 editRevision。C1 增只读 `compilationView(currentProject,targetIds)`：在副本上复用 capture 的变量端点归并，不提交 session、不写 raw。新建/移除变量在副本上创建 source=null / canonical=null 记录；不能让陈旧 targetIndex 绑定另一角色。

ProgramIR.source 使用同一 capture 的 6 字段，adapterId/definitionSet 是**本次 graph→IR 与生成规则**的固定身份，不伪用 C0 仅积木迁移集合。C1 Page.migration 仍记录实际迁移，不因预览就改写；若新增 canonical 块/类型迁移，再由主控发布新规则与 definitionSet，保留旧 C0 文档读取能力。

图读取规则：

- 目标使用 canonical target 索引及稳定保存身份，不用运行时 clone/临时 target.id 作持久键；运行时 ID 只作本次定位映射。全局 SymbolKey/IR nodeId 用带版本的 `(targetKey,原ID,类别)` 编码，保存原 blockId，不改用户图 ID。
- `[1,shadow]`、`[2,block]`、`[3,block,shadow]` 按具体 ABI 保留 value/shadow，statement/value 分开。紧凑数字/文本/变量/列表 reporter 生成稳定的输入边派生节点，定位回所属原块和 input；不生成随机 ID。只支持明确的 primitive tag，未知 tag/mutation/同名 field-input 冲突带节点失败。
- Fields 的 `[value,id]` 中 ID 用于符号绑定；C3 fields 只放规则要求的已核菜单值与 sourceType。变量字段用 symbolKey 表达，不能额外塞 VARIABLE/STRING 绕过闭合校验。输入顺序按 registry/source ABI，不取对象偶然顺序。
- canonical 精确 opcode → 受审 C3 rule 的表逐字段列明。旧点号/版本化 source 不再直接驱动当前代码：C1 raw 只供来源/类型，实际执行图取编辑后的 canonical。`mindplusCompat_greaterEqual/lessEqual` 映回已审 core 比较规则；空 text 节点仍是空 text，由原参数处理得到比较 0，不修改编辑阈值。
- 每次调用创建新参数对象；不全图 memoize reporter。每条消费边生成一次，ADC/随机在循环中保持每次求值。未知/类型矛盾/缺参数/无 emitter 返回失败，不能丢节点继续给空程序 success。

## 3. 类型、作用域与过程

类型优先级：当前 canonical 非 null 的固定 typeId → 有精确来源声明/表 ABI 的 source 类型 → 普通旧 OB 的已核 native C++ 默认规则。后两项必须有具体规则 ID；不按名字、监视器当前值或“所有 mcvariables 都数字”推断。number/string/boolean/list-string 之外明确诊断。strings 表的已核 string 身份可恢复，但当前 canonical `data_variable` 不能仅凭 opcode 再当 number；根据绑定 SymbolKey 选 `data_variable` 或 `data_string` 的精确 C3 ABI。标量 set 同理。列表 ITEM 仍按各原方法类型检查，数字要由已审 numToString 显式转换，不统一包 String(...)。

**启动初值和编辑器值分离**：原586 `getVariableCode`（提取文件 `586-20773009.js:1471`）仅注册声明。原源表/监视器保存值完整留在 C1；graph→IR 非参数符号传 number0/string空/boolean false/list空这组已审运行默认值，已有显式赋值/添列表积木仍在 setup/loop 原位置。程序组件要求非参数有 InitialValue 对象，不能传 null 期待它猜；参数 initialValue=null。IR 夹具中的显式 Unicode 初值只是组件能力，不能据此把项目保存值当固件初值。后续真正有语法的显式初始化另加规则。

scope 采用 `global → target → procedure`；舞台变量在 global 可见，目标私有变量保持目标身份，同名不合并。过程参数仅所属 procedure 可见；不因普通变量块位于过程 body 内就把目标变量变成局部。显式局部声明需另有源 ABI；当前 C3 拒绝无声明锚点的 block-local scope，应保留诊断。

过程读取 `procedures_definition → custom_block prototype` 的原 mutation：proccode、argumentids/names/defaults/明确类型与顺序。key 由目标+定义/原过程 ID 派生，不按 proccode 文本跨目标查找。definition 的 next 转为 Procedure.bodyId，IR definition.nextId=null；prototype 是已消费的声明结构，不是忽略的普通节点。call 依据 mutation 的 argumentids 绑定同一签名并转 ARG0…，返回类型当前固定 null。`%n/%s/%b` 按已核 float/String/bool；argument_reporter_string 到 C3 string argument 需精确 alias，不能把不明 string_number 参数一概当 number。仅有显示名的 reporter 在当前签名中唯一对应时才绑定，否则报歧义。原递归按过程调用边处理，输入/next cycle 仍错误。未知返回/多线程/新 mutation 不近似成 void。

## 4. 启动头、forever 与主控基础闭包

原586 `BlockToCodeOfMain`（同提取文件:878–920）把主帽子下到**首个直接 control_loop 之前**的 next 链放 setup，control_loop.SUBSTACK 放 loop；普通嵌套 control_loop 使用原方法。本站 native `control_forever` 仅 firstLoop 且无 surround parent、root 为 event_whenarduinobegin 时切开 setup/loop，否则 while。不能全局把 control_forever 都扁平化。

前端在**IR 副本**切断 setup 链指向顶层 forever 的 next，forever 容器作为已消费 phase boundary 记入 nodeLocations；其 SUBSTACK 的第一节点作为 loop root。嵌套 forever → core control_loop，仍保留 SUBSTACK 与原 yield 规则。无 forever 只有 setup + 空 loop；空新建启动头也是真实完整程序。不得改 canonical 链、插新帽子、切模式或加载项目。无法合法归属的 next、forever 后续命令、多主程序/线程先给具体未闭合诊断，不拼接猜测的执行顺序。

首批建议唯一主程序 owner：从所有原始目标核主帽子，不能因用户点了另一角色就改变所烧录的根；目标全保全，符号身份仍独立。多个主帽子/跨目标执行入口的实际合并规则由主控按原排序与 duplicate-header 语义另冻，不以当前 Blockly 工作区可见性决定全程序。断开的已知块只按已审“非执行顶层”规则保全并列明；未知块不能借 detached 状态宣称已支持。

基础 emitter 另新增固定 `src/compat/cpp/board-emitters.ts`，Worker 内静态导入，不能通过项目 IR 传函数：

| 来源/当前板 | 首批依据与要求 |
| --- | --- |
| legacy arduino、Uno0.0.3 → arduinoUno/uno-avr | 复用真实 blink 的启动、OUTPUT 初始化、digitalWrite HIGH/LOW 与 0.5s delay；精确 pin/level/menu ABI；Serial.begin/print/println/read 的显式/隐式初始化规则保持。 |
| FireBeetle-E legacy + 0.0.3/0.0.7 → firebeetleEsp32E/firebeetle-esp32e-4mb | 已核真实 source ID 链，串口0、Sensor+PIN analogRead 及 >=空文本语义闭合；真实气体例程 ADC 总2次，每条件1次。未核旧方法不因同板放行，10位PWM仍不能截为255。 |
| 通用 dev-DFRobot-Esp32@0.0.3 → arduinoEsp32/esp32-4mb-dio | 保留大小写 Esp32 和实际小包 SHA；**不得映为 C3 old sourceId esp32**。当前 program.BOARDS.esp32 的 series 是 mpythonSeries，原586把该身份转 mpython/掌控板并映 P/Y 引脚。主控须增加独立 reviewed 通用身份/规则后才能接入；selected host Profile 与 source board 分开记录，FQBN/USB 名称不作来源证明。 |

canonical 已显式插入的 pinMode/Serial.begin 当普通节点保留；emitter 不再盲加一份。需要的原 implicit 初始化由已审规则记录到 Sections，遵从 coverage（显式设置覆盖隐式登记）；不能把“同 key 不同文本”统一报冲突，也不能与显式节点重新排到循环中。主控库 include/资源按来源版本冻结，generator ok 不等于资源解析或编译成功。

## 5. 可编辑块与原生 UI

建议新增可信外部 `mindplusCppCore` 模块及 `vendor/extensions/mindplusCppCore/{blocks,toolbox,translations}.js`，保持上传模式，走既有 defineBlocks/DEVICE_EXTENSION_ADDED 和 ToolboxPresentation；不改 VM/Blockly 工厂。原生已有且 ABI 相同的块继续用原定义；不按数量复制全部核心。

- 已有 canonical if/ifelse/forever 承载原 control_loop/有限 elseif；已有 mindplusCompat 两比较承载 >=/<=，无需重造同名块。
- 无同名定义候选还有字符串 get/set/startsWith、显式 numToString/ASCII/数值转换和两种文本处理等。逐项审阅后增外部定义，严格 input/field/menu/mutation/颜色、编辑、撤销、复制、保存重开；map/constrain 若采用已有 arduino_data_* 必须先核全部字段/输入与语义，不凭名字反向别名。
- 类型选择复用原变量/列表 ID，外部类型控件写 C1 canonical.typeId 的有效固定 ID；不能把类型字符串塞进 SB3 元组 cloud 字段，不能改 raw 值。新增/删除/重排与 C1 类型端点、脏状态、撤销一起处理。已有标准变量块根据类型绑定到 C3 规则；需要精确字符串标签/连接检查时用外部可信块，实时 primitive 未实现则不提供实时运行入口。
- 现 `extensions/adapter.ts#registerModule` 等待每块 `Blockly.Arduino[opcode]` 为函数。C3 不能填返回空文本的占位 generator。建议内部 ModuleEntry 增明确 `codegen:'mindplus-c3'`（旧模块默认 native-arduino）：就绪要求原定义+固定 C3 registry+整程序入口，不再要求假的单块 Arduino 函数。sourceOnly 只影响旧 moduleIds 过滤，**不等于无需库**。此内部字段需主控冻结。

`onCodeNeedUpdate` 的 C3 分支只发起外部快照生成，阻止旧 generator 同时覆盖结果；旧原件/手动分支仍原样。新增 `CppPreviewController` 与 module Worker，状态为 idle/pending/ready/error，成功只提交仍匹配 captureKey+request generation 的结果。生成不增加 editVersion。code panel 沿用现 CodeEditor 与 generated/manual 按钮；错误放受限诊断区，点击定位原块或 symbol，不能当源码编译。nodeSpans.exact=false 的范围只能显示近似定位。辅助文件在当前代码区提供轻量文件选择，保留用户手动稿，不能只展示入口却把辅助文件偷偷丢掉。

普通旧 OB 无 C1 来源仍沿旧 engine，手动源码始终按实际字节使用 `manual-source` 身份，不从积木重生成。首批 C3 启用条件应为已审完整文档/完整可保存的 typed 项目身份，不按扩展名或“生成器存在”自动升级全部旧 OB。**普通 OB 要新增 typed 编辑能力时需另冻可保存的类型/过程元数据位置与防丢失规则**；不能伪造 Mind+ Source 包，也不能做刷新即丢的 RAM 类型。原手动单源码可继续旧 API；一旦存在多文件/受控依赖，禁止偷偷降回单 code。

## 6. 依赖、EngineHost 与 build 身份

三份事实分开：C1 Page.packageIds 原声明、Canonical.packageIds 当前加载包、ProgramResult.dependencies 本次实际调用要求。它们不是已安装清单。仅使用的固定 emitter 贡献库；未知原包保全不执行、不自动准备。SimpleList/DFString/dfrobotRandomSeed/arduino-core 依赖未解析可以预览，不能标 executable。版本/SHA 从已发布 runtime catalog 或审阅的实际 bundle 文件闭包取得；不把未审项目 libraries.zip/JS 当已解析库，也不把 sourceOnly 模块塞旧六项 MODULE_IDS。

新增 `src/engine/{client,cpp-work}.ts` 候选，只消费已冻结 EngineHost v1：health 后按 Link instance 探测 capabilities/token；404 是旧能力缺失，不能将未知网络错误当旧版本。runtime/Profile/资源未 ready 不妨碍预览，真实点击编译才准备/提交；不自动下载。复用现硬件 busy/取消/终端释放恢复入口，C++纯编译不为新链额外断口；上传前仍经过明确 OS port 与现有受控释放/恢复，唯一 reader/writer 不变。

`ProgramSuccess.entryPoint='sketch.ino'` 映为 Work `sketch/sketch.ino`；其它组件文件按严格路径整体映到 sketch/（库文件按冻结依赖 rootPath），重定位 nodeSpans.path 同步。不能让已带 sketch/ 的 path 再套一层；明确一套映射并检查 Windows/NFC/大小写冲突。输出内容/SHA 复核后构造 `content/<sha>`。IR5MiB、entry1MiB、text8MiB及宿主16/32MiB、1024文件/64依赖均校验，不能截断。

完整构建票据保留 `{instanceId,runtimeId/version,resourceManifestSha,profileId/identitySha,documentSnapshotSha,pageId,engineIdentity,files/dependencies,inputSha,submissionSha,requestId,exactZipBytes,buildId}`。documentSnapshotSha 需主控冻结 canonical 稳定 JSON 配方，包含当前实际图/类型/手稿/规则身份，不用不可变 raw archiveSHA 代替未保存编辑。所有构建输入由同一捕获派生，不一半取旧图一半取新 Profile。

inputSha 是规范 work.json 全部字段的 SHA，submissionSha 是实际 ZIP SHA；旧 sourceHash 仍仅入口字节。响应丢失按原 token/requestId 对账，保留同一 ZIP，不自动新 UUID 重提。注意 work 包含 requestId：上传复用现 build 时，用原票据 requestId/冻结快照重核完整 inputSha 与所有 freshness 字段，不能新造 UUID 后拿另一份 work 的 hash 比较，也不能只看入口文本相同。辅助 .h、依赖、engine、page、runtime/Profile 任一改变即不复用旧 buildId。OS port 不在编译 work；端口另按用户明确选择校验，不猜 USB。

仅 succeeded cpp job 且真实 buildId、完整 inputSha/来源与当前票据匹配后，现 `/uploads {buildId,portId}` 才可调用。旧 Link 无 EngineHost 时保留旧单源码功能；新的多文件任务明确不可执行，不静默丢文件。未知提交/取消未退出仍持有 busy，继续沿既有终态/恢复语义；不将 generator ok=true 当 build/upload PASS。

## 7. 文件分工与验收闭包

| 实施位置 | 首批交付 |
| --- | --- |
| `src/compat/cpp/*` 新文件 | 只读捕获、精确 opcode/field/input/mutation 表、符号/过程/roots 与位置映射、固定三族基础 emitter；无串口操作。 |
| `src/mindplus-document/session.ts` | 只读 compile view、类型编辑/端点归并；保存/切页/recovery 仍整份文档，raw 不变。 |
| `src/cpp-preview-controller.ts` + `src/workers/cpp-program.ts` | 纯 IR Worker、预算、过期结果丢弃、完整文件/节点诊断。 |
| `src/mode-controller.ts`、`mode-ui.ts`、非 VM `openblock-hooks.mjs` | 明确 engine 分支、实际编辑定义/代码区、成功才更新生成结果；手动稿独立。 |
| `extensions/catalog/adapter/toolbox-presentation` + 外部 module | codegen 就绪判据、上传专用 typed 块/菜单及兼容范围；不是新 VM primitive。 |
| `src/engine/*`、HardwareController 小接缝 | 已捕获工作包、真实多文件构建/旧上传衔接；不改 session 模型。未发布 EngineHost 不冒 ready。 |

验收使用现真实 Uno blink 与 FireBeetle 气体原件；通用 ESP32 先冻结独立 identity 后用已审小包/明确派生图，不能把派生夹具说成真实原件。实际最终 GUI 必须新增/修改 typed 块、列表、过程 mutation，导出重开后仍可编辑，IR/源码一致；不是只调用 generateProgram 固定 IR。核 source 原字节、startup/forever阶段、同名多scope、参数ID/递归、UI空阈值/每条件1 ADC、pinMode/Serial隐式初始化、列表显式转换和 unresolved 依赖。

故障专项：换文档/切页/改类型/换板或 Profile 时迟到预览不得覆盖；节点错误能定位原块，完整文件无截断；普通 OB/手动稿/C1多页/新建upload1-realtime0均保留既有语义。假 EngineHost 测 header-only不够：辅助文件/依赖变化且入口不变必须判旧 build 失效；同 request 精确 ZIP 对账/取消/实例变化均覆盖。随后交独立受控 CLI 编译闭包，实体烧录由主控另组织，不能以预览/假 emitter 代替真实板型实现。

## 8. 主控冻结项汇总

1. C3 graph adapter/definitionSet 身份、启用条件、旧 OB typed 元数据的保存边界；C1 旧迁移身份继续可读。
2. 独立通用 Esp32 registry/source identity 与现 host Profile 的映射；保留 old esp32→mpython 来源，不借其 pin/series。唯一主程序 owner/多目标及多帽子的阶段策略。
3. ModuleEntry.codegen 与非 VM GUI 整程序异步入口；新外部 typed 块/类型控件、操作与撤销落点。
4. documentSnapshotSha 的稳定配方、ProgramResult 文件到 Work 的精确路径映射和依赖发布清单。EngineHost 输入/输出/上传协议沿现已冻合同，无新增 HTTP。

以上不阻塞继续登记全量能力；本轮仅设计，无产品编辑、构建、资源准备、服务/实体动作。
