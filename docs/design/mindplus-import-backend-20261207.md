# Mind+ 导入：容器、语义与后端边界

2026-12-07，后端只读调查及前端适配建议。此文是设计证据，最终行为以主控 `docs/api-contract.md` 为准；不声明已实现或已完成硬件验证。

## 可立即实施的边界

两代 Mind+ 均在浏览器纯适配器中解析、检查并规范化成当前 OpenBlock 归档，再进入既有 `LOAD_PROJECT`。支持标准舞台和逐项核对的 Arduino C++ 积木；未知设备、扩展、积木、输入或模式必须在替换当前项目之前给出具体原因，不能删块成功。1.x 多页由 App 明确让用户选择要导入的页，不把另外的页暗中合并、删掉后声称完整导入。

API 无需改路由、DTO、MIME、`format:'openblock'`、归档校验或保存流程。现有 validator 要求根级 `project.json.targets` 数组和完整造型/声音文件；因此原始多页 `.mp` 不能直接上传冒充规范化项目。2.x 原件结构可能通过 API 的素材校验，但不证明它的 opcode 可由本 IDE 执行。

## 实物文件格式对照

| 项目 | 1.x `.mp` / 旧 Mind+ `.sb3` | 2.x `.mpcode` |
| --- | --- | --- |
| 外层 | ZIP；后缀不能代表标准 Scratch | ZIP；不能仅改后缀 |
| 根 JSON | 真实样本为 `{page0,page1,page2,pageIndex}`；也需处理旧单页 `targets/pageInfo` 形态 | 根级 `{targets,monitors,extensions,code,assets?,meta}` |
| 模式 | `pageIndex`、所选页 `pageInfo.page/codeLanguage`；0/javascript 实时，1/cpp 上传，1/micropython 非 C++，2/python 非 C++ | 根 `config.json = {appInfo:{id:'upload',version:'0.1.0'}}`；源码支持 realtime/upload/python-block/micropython-block |
| 元数据 | 页内 `version/versionTimestamp/meta/pageInfo`，其中 `writeCode` 可能保存手写 C++，`pyList` 可能引用 Python 资源树 | `meta.refactorVersion:true`、`meta.semver`、`meta.vm`、`meta.agent`；`code` 是自定义源码；appInfo.version 不是桌面软件版本 |
| 主板 | 所选页 `extensions` 里有旧设备 compatibility ID；实际 start opcode 进一步佐证 | `extensions` 内 `dev-作者-设备ID@版本`；start opcode 为 `dev-…@版本_start` |
| 扩展 | `thirdExtensions`，ZIP 可内嵌 `<id>/config.json`、`arduinoC/main.ts`、libraries ZIP 等可执行扩展内容 | `extensions` 内 `ext-作者-扩展ID@版本`，不等同于本 IDE 模块 ID |
| 图形和声音 | 根目录通常为 `<assetId>.<dataFormat>`，由 target 的 costumes/sounds 中 md5ext 引用 | 同左；额外项目资源由 `assets` 描述并以 md5ext 保存 |
| target | Stage 与普通 sprite 均含 blocks、variables、lists、broadcasts、comments、造型和声音；另有 `strings` 和 `mcvariables` | 普通 target 结构同 Scratch3，仍可能有 `strings`；素材、自定义资源和新积木并非全部 Scratch3 标准 |
| block | 常见 Scratch3 compact inputs/fields；旧硬件 opcode 使用 `设备.方法`，例如 `arduino.arduino_set_serial` | 标准积木与 `dev-…@版本_方法` / `ext-…@版本_方法` 并存 |

来源：保留的 shipped 网页 JS `.runtime/mindplus-board-selection-20261126/main.d8c89955.chunk.js`，15,096,826 B，SHA-256 `cf38db76a2536009779256943bfd3c4c59c68256bc12a9b74dcf4926f0907f9d`。其中 saveProjectSb3 写 project.json、config.json 和资源；旧文件加载器选页并迁移 opcode。它是保留源码证据，不是今日运行观察。旧桌面提取临时目录只剩骨架，不依赖已不存在的安装目录。

官方说明：[1.x 文件格式](https://mindplus.dfrobot.com.cn/sb3tomp) 确认 1.7.3 起默认 `.mp`，标准 SB3 导出会删掉不支持的积木，不能用该有损导出作为完整兼容承诺。

## 真实样本，可供前端立即复用

所有路径均位于 `D:/CFZN/CFZN-IDE/`，本次只读原文件，未重新保存样本。

| 路径 | 字节 | SHA-256 / 内容证据 |
| --- | --- | --- |
| `.runtime/mindplus-import-20261207/samples/official-qr-0.mp` | 2,103,429 | `b83f4796660155f9203849e1b3bceacd586dc3d764b30a435814bbddc64a8e32`；pageIndex=1、page1 cpp/microbit/thirdex HuskyLens；page2 仍有 Python 入口块，因此必须选页 |
| `.runtime/mindplus-import-20261207/samples/official-qr-1.mpcode` | 168,856 | `ec9c76d3b61e9e3c6d277ca5b607aa3996fba24c93b2083b3f79ca04eda2a75d`；config upload、meta agent Mind+2.1.0、dev-DFRobot-microbitV2@0.0.3、ext-DFRobot-SEN0638@0.1.8 |
| `.runtime/mindplus-import-20261207/samples/official-k10-compost.mpcode` | 185,041 | `2850bff9c82f3f8e657862be420a08127ff1f393ab1c0ec34efca55ad829159d`；config upload、meta agent Mind+2.0.4、K10 和未知扩展；用于验证真实结构与明确拒绝 |
| `.runtime/mindplus-import-20261207/samples/community-uno-blink.mp` | 173,676 | `394e08ba808adbb0fdd83728358391418728123ec6c2350cae656a2530d240cd`；1.x 真实 Uno 基础正例，pageIndex=1、page1 extensions=['arduino']、无 thirdex；六个有效块、D13 高低各等待 0.5 秒 |
| `examples/mindplus-BMP388-hello.ob` | 168,206 | `c2a3685b395fe1822795762a26016809815e7565ad06f545b161f60a5fe6079f`；历史转换后的 FireBeetle ESP32-E、五个积木、七个素材；**不是原始 .mp**，不能当作原格式正例 |

前两份配对工程由主控从 [DFRobot QR 教程](https://community.dfrobot.com/makelog-318300.html) 的 [工程附件](https://dfimg.dfrobot.com/652ce179aa9508d63a4326b8/community/d86823db2cc0e51dc7727bad87955623.zip) 取得。K10 文件来自主控已定位的 [官方教程](https://wiki.dfrobot.com/edu0241/docs/23822) / [原 mpcode](https://dfimg.dfrobot.com/74f3d336b20c4fed925547cd9c29b277/wikien/adda437938f1b8460dba020f2dc79594.mpcode)。原 BMP388.mp 当前未找到，历史记录见 `docs/control.md:155`、`tests/BMP388-HELLO-REPORT.md`，不冒称重新验证过原件。

Uno 原件从 [DFRobot 社区文章](https://mc.dfrobot.com.cn/article-384273.html) 的 [小灯闪烁附件](https://imagemc.dfrobot.com.cn/download/file/%E5%B0%8F%E7%81%AF%E9%97%AA%E7%83%81-mind_%E7%A8%8B%E5%BA%8F%E5%8C%85_8082cf7240.zip) 下载；这是社区用户真实工程，不声称官方作者。原 ZIP 保存为同目录 `community-uno-blink.zip`，173,620 B，SHA-256 `a80a810291ce5a327f7aa4cac40c3154386fdef5d5e2704c9d416f091380d64f`。只读内部单一 .mp 后按原字节另存隔离夹具，未运行或重新保存。实际 start 是 `arduino.arduino_functions`，输出块 `arduino.arduino_set_digital` 的 PIN/LEVEL 都是 fields；另两页依旧存在，page2 有 Python 入口/循环，按用户选页规则处理，不暗中导入。2.x Uno 基础原件与纯舞台原件目前仍未取得，不能用合成工程冒充。

## Arduino C++ 常用映射依据

官方小包 `https://resource.mindplus.top/mindplus/upload/devices/dev-DFRobot-arduinoUno@0.0.3.zip`：142,484 B，SHA-256 `576d669edb383410c5b6e0e550341aff6d475d5c92df8c1f2dbf96861b5d4898`。已只读检查 main.js 的描述与代码生成方法，未运行；ZIP 只有 config/main/图标，**没有工程正例**。2.x source 全 opcode 前缀 `dev-DFRobot-arduinoUno@0.0.3_`，下表省略此前缀。1.x Uno 对应 `arduino.` 前缀需依据真实工程和旧迁移源码逐项确认；不要把所有设备同名方法自动当作相同。

| source opcode / 参数 | OpenBlock 目标 | 必要条件 |
| --- | --- | --- |
| `start` | `event_whenarduinobegin` | 只能在已确认设备的 C++ 上传模式；保留 next/坐标/脚本拓扑 |
| `arduino_set_pinMode(PIN,PINMODE)` | `arduino_pin_setPinMode(PIN,MODE)` | PINMODE→MODE；菜单值及 pin 必须由目标设备能力校验 |
| `arduino_set_digital(PIN,LEVEL)` | `arduino_pin_setDigitalOutput(PIN,LEVEL)` | source LEVEL 常是 field，目标是 value input/menu shadow；**原生成器自动在 setup 加 OUTPUT pinMode，目标块不自动加，必须保留初始化** |
| `arduino_set_pwm(PIN,VALUE)` | `arduino_pin_setPwmOutput(PIN,OUT)` | VALUE→OUT，保留数值/表达式及该板 PWM pin 合法性 |
| `arduino_read_dig(PIN)` | `arduino_pin_readDigitalPin(PIN)` | 原生成器自动 setup INPUT；若 MODULE=Line Sensor 则是反相读取，不能当普通 digitalRead |
| `arduino_read_analog(PIN)` | `arduino_pin_readAnalogPin(PIN)` | 保留模拟 pin 与数值含义 |
| `arduino_set_serial(BAUD)` | `arduino_serial_serialBegin(VALUE)` 或该板 multiSerialBegin(NO=0,VALUE) | BAUD→VALUE；目标板 baud 菜单校验，不能把不支持值改为默认 |
| `arduino_serial_send(WAY,STRING,LINE)` | serialPrint/multiSerialPrint | 仅已核 `WAY='string output'`；STRING→VALUE，Wrap→warp / No-Wrap→noWarp；original output 使用 write，HEX 另有语义，不能改成 print |
| `arduino_havenumberread()` | available > 0 的布尔表达式 | source 描述为 BOOLEAN；目标 serialAvailable 是数值长度，不能直接映射后改变比较/赋值语义 |
| `arduino_readserialdata()` | 目标板 serialReadAByte / multiSerialReadAByte | 以实际目标描述及生成器为准，不从名字臆造 opcode |

串口发送、available、read 的 Mind+ 生成器可自动 setup `Serial.begin(9600)`，显式 begin 又会覆盖默认 setup；应保留这些规则。若本轮不能保真生成初始化，则应明确拒绝该组合，不能只显示积木就宣称支持。

目标描述和生成器已从当前固定 OpenBlock source map 只读核对：`.runtime/web-openblock-build-5Qm8Dm/openblock-gui/package/dist/openblock-gui.js.map` 中 `openblock-vm/src/devices/arduinoUno/arduinoUno.js` 和 `openblock-blocks/arduino_compressed.js`。未修改 VM 或 blocks 产物。

真实配对工程还证明：1.x `control_loop`→2.x `control_forever`；2.x `control_if_else_special` 使用 `IF0/DO0/ELSE` 与 mutation `elseif/else`，不是标准 CONDITION/SUBSTACK。应重建等价条件链或明确拒绝畸形/未知 mutation。`strings/mcvariables` 不应直接丢弃；保留变量 ID、名称、值及引用，只有语义可表示且无冲突时才转普通变量，不能只合并表就承诺 C++ 类型完全兼容。

## 规范化前的检查闭包

1. 沿用 128 MiB 压缩、256 MiB 展开、project.json 5 MiB 上限；检查 ZIP 重名、路径、CRC、JSON、资源缺失和冲突。config.json 也需小尺寸/结构检查，不仅信任后缀和 MIME。
2. 先得到页列表/模式和明确设备，再检查所有 stage/sprite 的非 shadow、shadow、断开的块、输入引用、mutation 和扩展。未连接的积木同样不能默默丢失。用户取消选页或任何错误均不替换当前稿。
3. 标准舞台保留角色、积木图、变量/列表/广播、注释、监视器、背景、造型、声音和顺序/坐标。额外资源只有能够由规范化项目引用并完整保存才可接受；不执行嵌入 main.ts、libraries 或远程插件。
4. C++ 手写源码（1.x writeCode、2.x code）若非空，须按主控冻结规则进入既有 manual sidecar，或明确拒绝；不能默认用积木覆盖手写稿。Python/MicroPython、Python 嵌套资源树不得当 C++ 或实时舞台导入成功。
5. 通过全部检查后才构造 canonical project + 当前 CFZN editor sidecar，进入原有备份/加载/失败回滚链。导入后仍是本地 dirty 文档，不自动创建用户云项目，不恢复串口或启动编译。

API 依据：`apps/api/src/projects/project-archive.validator.ts:42` 检查 targets 和造型/声音，`:69` 及 `apps/api/src/config.ts:5` 规定现有大小与 ZIP 边界。适配器并不需要 API 接受旧多页结构或执行任何 Mind+ 扩展。

本分支仅写此设计并按授权下载隔离官方域名工程样本，未改 apps/api/web 产品、公共契约、配置或服务，未操作硬件。2.x Uno/纯舞台原始工程正例尚缺；不能用未知扩展或合成样本代替真实正例验收。
