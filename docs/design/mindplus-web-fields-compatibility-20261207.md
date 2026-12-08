# Mind+ Web 参数与本站 Blockly 兼容审阅

本报告只提出外部适配接缝，交主控裁定，不冻结新的公共接口。结论是：原 VM 的 `customFieldTypes` 和本站实际 Blockly 可以承载大部分值编辑，但不存在“所有特殊类型直接改为 string/dropdown”这一完整路径。需要补参数化 shadow、真实控件、事件图与 mutation、资源与用户操作端口四部分。不能因此永久排除对应模块。

本轮只读解析固定源码与 ledger，未执行原 factory、constructor、getInfo 或 provider；未实例化 VM/Blockly、打开浏览器、注册/patch VM、调用网络/媒体/串口/CLI。只写本报告、同名 JSON 和自有 `.runtime/qa/web-fields-compat-20261207/audit.cjs`。

## 来源与计数

详细范围、切片 SHA、参数原例、原 provider 方法位置见 [同名 JSON](./mindplus-web-fields-compatibility-20261207.json)。坐标统一为 UTF16 半开区间；`opcodeOccurrence` 是定位锚点，不冒称整个 getInfo 方法范围；`webFieldMethods` 的 53 项则由 TypeScript AST 确定完整赋值表达式范围，parse diagnostics 为 0。AST/data 核查可用 `node .runtime/qa/web-fields-compat-20261207/audit.cjs` 复现，只写同名 JSON，不执行被审源。

| 固定输入 | SHA-256 |
| --- | --- |
| definition-provider-ledger.json | a93ec404a66b8cbde09de530763c72e05b38520de62e6c6db3545ad23de3665f |
| provider-provenance.json | 501cedb8e1dad17720d40da2ce495a84495e45cbb41051232064fd20d8b715aa |
| remaining-hook-evidence.json | 46222289464b0f4444a1f61f26b121acf7b7a6495808e34c47ae536780ff2c51 |
| 完整本站 openblock-gui.js | 6be72b7a8ed247fcc33eb144a3ee265249a17c08be3fa0e93cea127ea3e875b1 |
| 原 Web upload-main.412a2633.chunk.js | 5f3b17a297bd06470de266161264a5f7443806512451519e1bb37304dddc8c46 |
| 原 Web realtime-main.d8c89955.chunk.js | cf38db76a2536009779256943bfd3c4c59c68256bc12a9b74dcf4926f0907f9d |

独立重计仍是 450 个返回定义的包、4384 个 provider 槽。23 种 argumentTypes 的出现次数并非功能/模块分母，也并非所有字段都在 block 文案中被引用。菜单计数为 2081 literal-array、24 callback-array、44 function-items-uninvoked、1 unrecognized-shape。此处没有执行 44 个 items。

常规参数为 string 3687、number 1003、angle 27、Boolean 1；其余如下表。`undefined` 的 9 项实际是 7 个具备 menu 的槽及 2 个误放在 arguments 内的 inputTypes 数组：`dev-DFRobot-arduinoUno@0.0.7/arduino_set_pwm` 和 `ext-DFRobot-SEN0305@0.0.3/setIDname`。后两者不是 `[inputTypes]` 文案槽，不能生成一个值为 0 的假字段。

## 本站真正已有的接缝

原 GUI 中 `ArgumentTypeMap` 位于 8909059 起，常规 string/number/Boolean/angle/color/note/matrix 路径存在。`_convertPlaceholders` 位于 8958930 起：未知 type 仅得到空类型信息，通常仍产生没有 shadow 的 input_value；不是完整特殊控件支持。它不转发 Mind+ 的 inputParams/inputTypes，block 转换也不使用 outputTypes、isSpecialData/specialDataName、submenuId/group。这些 token 在本站 VM 对应实现内缺失，不能因为 getInfo 返回成功就记投影成功。

`_buildCustomFieldInfo` 位于 8946590 起，将一个外部 customFieldType 变成 namespaced shadow，字段名来自 `fieldInfo.args0[0].name`；`_buildCustomFieldTypeForScratchBlocks` 转发 args0、output、outputShape。GUI 在 18742829 附近确实把 customFieldTypes 的 shadow 定义交给实际 `ScratchBlocks.defineBlocksWithJsonArray`。

但 `SCRATCH_EXTENSION_FIELD_ADDED` 在完整 GUI 只有 5 次出现：8927242/8927293 是 Runtime getter/string，8939973 是 emit，10476547/10476646 是 VM 转发；没有 GUI 的字段事件订阅与 `Field.register` 消费者。**仅提供 metadata.implementation 并等待该事件，不足以注册控件。**

生产可达对象是现 `apps/web/src/openblock.ts` 的 `attachPaletteSearch(B, workspace, …)` 收到的真实 B；当前该 hook 把它放进 `factoryWorkspace.Blockly`。原 GUI 在 18719387 调用该 hook。B 上实际存在 `Field.register/fromJson`、`FieldSlider`、`FieldNote`、`FieldMatrix`、`FieldColour`、`FieldColourSlider`、`FieldDropdown`。这里不是声称顶层 `GUI.FieldSlider` 或 `window.Blockly` 已导出，也不建议生产用测试 webpack require。

`B.Field.register(type, implementation)` 明确要求 implementation.fromJson（16451879 起）。因此外部 adapter 可以在自有 shadow 实例化前，显式注册有唯一 own name 的字段，或复用现有 field_* 注册；不改原 VM/Blockly 字节。按 block/argument 分配参数化 shadow 类型，避免同一 slider 的不同范围互相覆盖。`customFieldTypes` 保留这一注册途径，但不能把其事件当作已接好的生产监听器。

原执行器 9028466 附近另有一条可用路径：无 primitive、恰好一个 field、没有 inputs 的 shadow，直接读取该 field.value。普通 scalar/JSON 字符串控件可以保持单字段 shadow；含多个 field/子输入、事件 reporter 或需要动态执行的块不应套用这条规则冒运行完成。

## 特殊参数矩阵

每行 JSON 均保留真实 mode/resourceId/configSHA/mainSHA、categoryIndex、opcode、参数名、原 argument 对象、ledger JSON pointer、provider bodySHA/生成文件跨度。下表的“可接”是源码接缝证明，尚未做真实控件 UI/保存/运行验收。

| 原类型 / 次数 | 本站能力与最小补项 | 原值、序列化与端口要求 |
| --- | --- | --- |
| slider / 940 | 已有 B.FieldSlider/field_slider，但没有该 ArgumentType 的 VM shadow 映射。补每槽独立 shadow，映射 rangeMin/rangeMax/step/defaultValue 到 min/max/precision/value。 | 真实例 leonardo_set_pwm.VALUE 为 0..255、200。原 Web FieldSlider.fromJson 用 defaultValue/min/max/step；本站用 value/min/max/precision。原 validator 对越界返回 null，本站 FieldNumber 会夹到边界，需自有 validator 保持源行为。小数步长不能变整数。 |
| piano / 40 | 本站无 FieldPiano，需真实频率钢琴控件；可以基于现 FieldTextInput/DropDownDiv 实现，不能映成 FieldNote。 | 原 FieldPiano 构造默认 131，PIANOARGS 是 131/139…Hz，getValue 返回原值，任意数值显示 Hz。leonardo_set_turmpet.TONE=131。原 shadow 字段是 PIANO。 |
| matrix_icons / 32 | B.FieldMatrix 只有普通位阵；需扩成图标/尺寸/RGB 控件。 | 保留 row/column、builtinMatrixs（包括符号 value）、isSplit/isRGB/disabledChannel/isSwitch/rgbColor。原 setValue 接位串、二维阵、内置标识及 RGB `{matrix,color}` JSON；不能统一压成 25 位 0/1。JSON 中同时保留普通 5×5 和真实 Tello RGB 8×8 例。 |
| colour_palette / 95 | B.FieldColour 支持 setColours/setColumns，可作真实调色板基类；原 VM 没有该类型映射。 | 传 inputParams.colour/color、colours、columns，字段 COLOUR；保留 #hex，不改成数值 0。原 Web 该 shadow 与普通 color 的 HSV picker 是不同控件。 |
| specialBlock_eventHead_origin / 32 | 不是静态 field。需外部 own block/mutation 与 inner reporter 投影；原 VM 没有该分支。 | 原 converter 写 generateShadows/proccode/argumentids/argumentnames/warp mutation，并嵌 source inner reporter，重写 parent/block 指向精确内部类型。保留参数名称/类型/ID、帽子作用域及事件 payload；不得用全局变量或 string 默认代替。 |
| infraredBtn / 4 | 本站无 FieldInfraredBtns，需真实遥控按钮控件。 | 原 shadow text_infrared_btns/TEXT，原按钮 Power、VOL+、FUNC/STOP 等 exact token；图标/译文与值分开，不能把显示文字存成新 token。 |
| text_preview / 2 | 无 FieldTextPreview。需用户点击的图预览控件及读取相邻输入的端口。 | 原控件是眼睛预览动作，非一个 TEXT 数据框；不能凭类型猜一个持久字符串字段。定义/导入/保存不能触发摄像或串口。 |
| img_preview / 6 | 无 FieldImgPreview。需真实图像编辑/预览与原 codec。 | 原 ESP32_IMG 保存 JSON，含 imgSrc/imgAddr/imgWidth/imgHeight；传 gray/formatConverter/最大宽高，生成所需转换与资源闭包另验。原 setValue 会 JSON.parse 并启动像素转换，不应在导入适配阶段偷偷做解码/I/O。 |
| mqtt_setting_parameter / 3 | 无 FieldMqttSettings。需真实设置表单。 | 原 MQTT field 保存 JSON platform/params，包含多 topic/凭据；第三方明确提供 easyiot JSON 默认。编辑/读取字段不连接 MQTT，实际运行才需要网络端口。 |
| cameralist_menu / 1 | FieldDropdown 可用；本站原 GUI 没有 getCameraList。需要真实 video device 枚举/选择接缝。 | 原运行时重定义 cameralist_menu，调用 runtime.ioDevices.video.getCameraList；持久值为设备选择 ID。不能以固定 origin 或虚构摄像头标 ready。应在明确用户操作/权限阶段刷新，保留旧 ID 直至真实重选。 |
| dir_setting / 1 | 无 FieldDirSetting；需真实目录选择与运行端口。 | 原 pictureai_dir 保存路径，默认来自 getPathWithHomedir。浏览器 handle、本站文件服务和原 host 路径不是同一种值，需主控裁定可用能力，不把其 JSON 化成伪原路径。 |
| block_asset / 14 | 无 FieldBlockAsset；需项目资源选择器。 | 原 BLOCK_ASSET 字段保留资源引用，预览 blob URL 只临时使用。媒体/模型原字节随项目归档，保存重开后重新关联；不能只存一次性的 object URL 或剥离外部文件。 |
| form_settings / 15 | 无 FieldFormSettings；补数据驱动真实表单。 | 原 FORM_SETTINGS getValue 返回 JSON 字符串。formItems 含 inputText/inputPassword/select、name/defaultValue/options/child/valueSplit/disabled/validate。保留 child 层与不同数据值类型，不把表单合成一个普通 dropdown。输入和撤销需要产生真实 field change。 |
| textarea / 3 | 现 FieldTextInput 不是多行编辑器。需多行 widget。 | 原 textarea/CODE 保留完整换行、空字符串、Unicode；inputValue 和 defaultValue 区别不能丢。字段值变化走原 Blockly Events，使 undo/redo 与归档一致。 |
| obloq_initial_parameter / 3 | 无 FieldObloqSettings；需真实设置表单及受审 validate 回调。 | OBLOQ 保存 wifi/iot/server JSON。MBT0012 的 inputParams.validate 有固定函数摘要；不能执行归档 JS，也不能丢 validation 后当完成。表单编辑不做联网/设备连接。 |
| settings / 2 | 两个实际槽都带 menu，原 converter 优先走 menu，所以可接原 FieldDropdown 路径。 | SEN0638 的 ALGORITHMSETNAME/ALGORITHMSET exact 值保留。原源还有 settings shadow 引用 field_settings，但未证其注册实现；不能据这两槽反推一个万能 settings 对话框已有。 |
| note / 2 | ArgumentType.NOTE→note/NOTE 与 B.FieldNote 已存在。 | 本站与原 Web FieldNote 都 cap 130；两个第三方定义却默认 247。这是上游定义矛盾，raw 247 应保留并逐项诊断。原生编辑行为复现与有意修源要分开裁定，不能宣称 247Hz 可无损通过 MIDI 控件。 |
| color / 13 | 原生 COLOR→colour_picker/COLOUR 存在。 | 原 Web colour_picker 使用 inputParams.colour/color/showPicker；本站默认实现不消费这些参数。补自有参数化 shadow，避免 #FF0000 被随机颜色替代；保留 #hex 与报数语义。 |
| undefined / 9 | 7 个可沿其有效菜单投影；2 个误放的 inputTypes 数组只保留原 shape，不造字段。 | 需逐文案占位符/descriptor 对应。无类型不等于 number、也不等于 9 个未实现控件。 |

原字段的 constructor/fromJson/getValue/setValue/validator 的完整 AST 范围与切片 SHA 在 JSON.webFieldMethods。特别是原 FieldMatrixIcons.setValue 位于 13790927..13791655，FieldPiano.setValue 13779567..13779943，FieldFormSettings.setValue 13560283..13560532，可以直接据这些范围实现独立外部 wrapper，而不需要执行整个原 Blockly module。

## 菜单 receiver、结构元数据与回调

本站 `_prepareMenuInfo`（11526303 起）将字符串 items 名称转成 `_getExtensionMenuItems`；后者在 11527926 起取 editingTarget/stage ID，以 `menuFunc.call(extensionObject, targetID)` 调用再转换 text/value。这个调用必须保留原 provider receiver 与实际 target，不能改为 proxy 的空 this。

函数 items 则由 Runtime `_convertMenuItems` 原样返回，真实 `B.FieldDropdown.getOptions()`（16792619）执行 `menuGenerator_.call(this)`。真实 piPico serialTypeMenu 的 items 使用 `this.sourceBlock_.id`、`this.value_`，并调用 sourceBlock_.setFieldValue 切换 PINR/PINT；闭包另持原 provider 状态。完整绑定例在 JSON.webEvidence.fieldItemsReceiver（generated 文件 d2ca52…）中。不能对这类函数统一 `.bind(provider)`，也不能预先在无 Field 时执行、缓存成静态数组。首次构造时 sourceBlock_ 尚未设置的行为需按原函数自身分支处理。

23 个空数组、GamepadExpansion 在错误板型返回 undefined、1 个未识别菜单 shape 要继续逐实际板型核，不补一个“0”选项。程序上保留 raw metadata 的函数引用，snapshot 中的 `$function/sha256` 只作证据，不可拿它代替可调用 callback。

236 个 submenu 声明是目录结构，provider 槽数不包含它们。原 Web `convertSubMenuForScratchBlocks` 生成 `<submenu id text>`，并给 blocks 写 group/submenuId；本站 VM 无该分支，本站 Blockly 本体 15900000..17000000 内也没有 submenu token。其它 Monaco/context menu 的 submenu 命中不能证明 toolbox 支持。最小外部投影应维护精确父子/排序，输出本编辑器真正支持的 toolbox 结构，或补自有交互层，不能把 submenu 声明造为 executable block。

原 Web converter 还缓存每个 exact block/argument 的 inputParams，透传 inputTypes；本站没有同等缓存。应有外部 metadata side table，以完整 own block type + argument 键存可信原描述，供 shadow init/图读取/生成器查询。不能挂在全局 type='slider' 上共享。源 outputTypes 的 675 次记录不能直接等同本站所有 reporter output='String'；应保留编译器类型信息并在 graph adapter 做原类型检查。

isSpecialData/specialDataName 的帽子与 inner reporter 还需要真实 runtime/target/thread payload 绑定。普通原 VM hat 的 isEdgeActivated/shouldRestartExistingThreads 已有原生处理，但这不等于 Mind+ specialData ABI 已实现。原 Web event mutation 示例不是需要执行 JS 的自定义 procedure body；应由外部 own block 生成和解析确定的 XML，并维护参数 identity、复制/删除/撤销、存档重开和 provider 读取。

## 序列化与最小实施顺序

本站 `Blockly.Xml.fieldToDom_`（16398630 起）只序列化有 name 且 SERIALIZABLE 的字段，写 getValue()；变更事件携字段名和值。真实 widget 必须确定一个持久字段名及可逆 codec，使用原 `<field>` 值和必要 mutation/资产归档。复杂设置保持原 JSON 字符串，不能因解析为对象就让 VM 默认 `.toString()` 写成 `[object Object]`。预览图、blob URL、DOM 节点不能充当持久数据。

建议前端在其现有七层内部加以下最小职责，不新增 HTTP、C1 sidecar 或 ABI 公共字段。具体命名由拥有者决定：

1. **真实 Blockly 接入与自有 registry**：接 attachPaletteSearch 已拿到的 B/workspace；按 generation/own type 显式 register Field，实现 fromJson/getValue/setValue/变更事件，记录 exact reference。注册先于原 VM/GUI 构造相应 shadow。先交 slider、colour_palette、color 和常规菜单；保留每槽参数，做真实边界/小数/撤销/归档验证。
2. **参数 codec 与真实 widget**：补 piano、matrix_icons、infraredBtn、textarea、form/MQTT/Obloq。codec 持有 source type/field name/raw 值，原 provider 接回相同值域。不得以默认 0 完成全量类型。两项 note 上游矛盾和 settings 未证实现单列给主控。
3. **metadata/graph 投影**：保留 group/submenu/onlyField/inputTypes/outputTypes/monitor/隐藏条件，绑定菜单 receiver；special event 的 mutation/inner reporter 用独立 own block 定义。仅处理已占有类型，不改原 factories/原 VM/Blockly。先做无 I/O 的真实图→save/reload→provider 再接线程 payload。
4. **能力端口**：图像/模型资产、预览、摄像列表、目录、网络设置按用户动作接实际资源/媒体/runtime 端口。source constructor/getInfo/import/menu/save 不自动获得 I/O。44 个 Field-context callbacks 要真实工作区测试，不用空 sourceBlock_ 证明通过。

这里的最小“接口”是职责界面：字段 adapter 接真实 B + 可信 slotMetadata + 显式 ports，返回 own field/shadow 定义与可逆 codec；菜单 adapter 区分 providerTarget 与 fieldThis 两种 receiver；事件 adapter 返回可逆 own mutation/inner-reporter 绑定。它们应消费当前 ABI 的正式对象/函数，现 ABI 若尚未暴露所需可信 callback 入口，先报后端/root 补明确公开接缝，不自行探内部 webpack 实例。

验收不能只看注册无异常。优先验证 200 与小数 slider、131Hz piano 不被截成 130、RGB/内置名称 matrix、跨字段 piPico 菜单副作用、空值/多行/JSON 表单、事件参数复制与 undo/save/reload、资源 hash 闭包，再分别验证运行端口。未完成某控件时报告到精确 package/block/argument 并继续补齐；当前静态审阅不把它记作模块永久不支持，也不替代正式同包 GUI 和真实 runtime 证据。
