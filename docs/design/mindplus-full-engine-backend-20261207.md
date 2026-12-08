# Mind+ 全量文件引擎与本机运行依赖：后端设计

2026-12-07，主控派工的设计交接，尚未冻结为公共契约。只读原包、原安装目录、已有网页缓存及两份后端源码树；未运行用户项目、扩展、编译器、Python、服务或实体设备。未改 API、Link、前端产品及既有调查清单。

## 结论

现有项目存储可继续承担**完整、不执行代码的归档存取**，但不能直接接收无根 targets 的原生多页 MP；需先由主控冻结文件容器方案。现有硬件 API/CCraft Link 可消费已登记板型、依赖已满足的单文件 Arduino C++，不能以此宣称全量 Mind+ 引擎已具备。

“所有积木和文件引擎”至少包含：两代读写器、多页与资源树、全部第一方块的定义/运行/生成器、按版本装载的扩展、完整 C++ 工程与板包/库、实时固件及通信协议、Python/MicroPython 的进程或远端文件运行。它们有不同执行宿主。仅把 opcode 加进导入白名单、保留文件但不能重开编辑、或生成 C++ 却没有对应 SDK，均不算完成。

建议保留现有项目 HTTP 和单源编译/上传路径，为完整文档增加明确的引擎归档边界；本机端按能力协商增加完整源文件包与运行时作业。所有新增字段/路由只是本报告提案，须主控统一冻结后开发。

## 证据身份与覆盖范围

1. 原 Mind+ 1.8.1-202506121900：`D:/Mind+/resources/app.asar`，主控已核 SHA-256 `48c783ff8b907f98728179b9abf8311b5e4d05db7a570165101147f9b0ee1f59`。本分支直接只读其目录和选定成员，没有启动程序。
2. 原 renderer：`.runtime/mindplus-sensor-20261207/shipped/dist__chunks__d499c0b3eabcd3c5bbad.chunk.js`，60021929 B，SHA `8474711b476369ea3b3ceec5e51df9f40930b88b40704f48632a22d50c2cb213`。重复 webpack ID 必须结合完整源路径与 UTF-16 offset，不能用短名 stub。
3. 主控全量静态清单：`.runtime/mindplus-full-20261207/`。清单报告 packed JS 1161、candidate units 685、opcode 声明3756、generator 方法3434、unknown98。**这些是扫描/候选数量，不是独立积木数量或兼容成功数量**；candidate units 也不是整个文件引擎的全部代码。本分支只读复用，没有覆盖。
4. 保留的 2.x 网页 bundle：`.runtime/mindplus-board-selection-20261126/main.d8c89955.chunk.js`，15096826 B，SHA `cf38db76a2536009779256943bfd3c4c59c68256bc12a9b74dcf4926f0907f9d`。它与原 1.x ASAR 是两个目标，不能合并计数。2.x 真样本已有 2.0.4/2.1.0 agent，见本轮既有格式报告。
5. 当前后端读取 `CFZN-IDE/apps/api/src`，并单独读取 `D:/CFZN/CCraft Link/vendor/hardware-service/src` 与 Link runtime 源码。它们是可复核源码快照，不代表本次探测过现场3002版本。

可复核来源、18段文件/装载/编译片段、13份当前源码 SHA 及三个原生 ASAR 成员摘要见 [证据索引](./mindplus-full-engine-backend-20261207.evidence.json)。位置均为0-based UTF-16；原始片段和当前源文件各有 SHA。

## 两代文件读写链

### 1.x：多页不是三个独立 SB3 的简单选择框

原 VM 的入口链为 `loadProject → validate → deserializeProject`。`deserializeProject` 清理当前运行时，读取 pageIndex/语言，按 `analysisProjectJSON` 选活跃页，再处理 Python 文件、非活跃页扩展缓存及 targets 安装。`analysisProjectJSON` 仅在当前运行时取某页，**不表示另两页应从文档删除**。

完整保存入口是 `saveProjectSb3FromJson`（UTF-16 7123175），不能只复用名字相近的单页 `saveProjectSb3`：

- `toJSONForAll`（7117713）先 `cacheProject(false,isAutoSave)`，然后取 page0、page1、page2，保存 `{page0,page1,page2,pageIndex}`。
- `cacheProject`（7137705）保存当前页 pageInfo；Python 页调用 modelsManager.cachePy，把文件清单加入 pyList；页面切换还缓存该页的 thirdex ZIP。
- `saveProjectSb3FromJson` 序列化三页、验证 JSON，保存跨页素材，并分别 `saveOnePageThirdExt(...,0/1/2)`，最后生成 ZIP。
- `getAllAssets` 同时遍历各页 costumes/sounds 和 pyList。`deserializeFilesToStorage`（17083792）恢复各页资源与 JSON、Python文件；`cacheZipForUserEx`（7148943）保存非活跃页的扩展 ZIP 以供以后切换和保存。
- `saveProjectSb3`（7135565）只保存当前运行时和当前语言的 thirdex，是另一个使用场景；将它误认为全量保存器会丢失其他页。

因此需要独立的文档级 file table 和 page snapshots：保存未访问页面、未知但合法的资源、块 ID/连接、各页变量与类型、手写代码、Python tab/pyList、pageInfo、原版本及扩展文件。当前“选页后规范化为单页 OB”只符合上轮已冻结的有限导入语义，不满足此次全量文档要求。

旧 `.sb3` 可能是上述 Mind+ 专有结构，也可能是标准 Scratch。原 `saveProjectSb3FromJson(type='.mp')` 在某些 `.sb3` 导出条件转入 `saveProjectScratchFromJson`；后者属于标准 Scratch 导出路径，不可拿它做硬件/Python 内容的完整往返。对外必须区分“完整 Mind+ 文档保存”和用户明确要求的格式转换。

### 2.x：按模式保存，扩展和设备也按版本标识

保留 bundle 的 `saveProjectSb3`（6541260）写入根 project.json、config.json 和媒体/自定义项目资源。config 形态为 `{appInfo:{id:runtime.codeMode,version:this.version}}`；project 含 targets、monitors、extensions、code、assets、meta.refactorVersion。设备/扩展身份为 `dev-作者-ID@版本`、`ext-作者-ID@版本`，不是1.x无版本 ID。

加载链先检查文件后缀，再核 config.appInfo.id 与当前模式；旧 `.mp/.sb3` 走 pageIndex/pageInfo 和 compatibility ID 迁移。旧 Python pyList 还可能指向一个嵌套 ZIP，加载时将内部文件恢复到 projectAssetManager。保存时 assets 保存 name/assetId/md5ext/blockId，资源文件写入 ZIP；只收集 costumes/sounds 会漏掉这些文件。

配置可见 realtime、upload、python-block、micropython-block、python-code、micropython-code 六种模式标识，但本缓存的 `.mp/.mpcode/.sb3` 后缀表只列四个积木模式。**Python/MicroPython 代码模式的完整读写路径不能由这个表或1.x清单代替证明**；需取得对应入口/代码项目数据并补全其文件树、入口文件、运行配置和资源导出证据。当前真实 `.mpcode` 样本足以证明确有新版容器，不能证明全量模式和动态扩展均已覆盖。

## thirdex 装载、保存与运行依赖

原1.x加载不是读取一个声明表后直接完成：

1. `parseProjectZip`（20166238）核 config/asset，构造 depository。
2. `installProjectZipModule`（20175275）取归档中的完整扩展文件，写入原生扩展目录，再装载模块。
3. LoadedDepo 按语言保存包、jsCode、blockInfo、菜单、locales、files、版本和 libPath；对应模块为 `74-17257427.js`，不可混同同ID的 MicroPython 外设模块。
4. 真实 extension manager（`358-8532014.js`）含 `evalAndParseToBlockinfo` / `evalAndLoadExtensionURL`，会执行内容并实例化扩展。原 Arduino 生成器还会从 LoadedDepo 获取第三方 JS 执行 Generator 回调。
5. VMListener 将 save/load thirdex 回调注入运行时；`saveThirdExtensions`（17319421）读取扩展文件，包括本机 libraries 目录，写入工程包。因此一个 extension ID 对应定义、代码、资源和本机库的组合。

全量实现不能把文件保全、块注册、生成器执行和硬件运行混为一项能力。建议文档保存包的完整性与版本；在本站固定清单中注册原第一方/已审扩展。包标识至少含 engine、language/mode、author/id/version、内容摘要，不能仅依赖全局同名 ID 或“本机已安装”。项目内包与已缓存包冲突时必须有明确取用规则，不能静默升级后改变程序。

对原生任意第三方代码的完整兼容，必须由主控另行冻结执行宿主与能力边界：原包存在 eval/Node/fs 依赖，原样放到当前页面会绕过本站现有“归档TS/JS不执行”的契约；仅静态提取声明也不足以还原任意 JS/Generator。可采用固定可信包、受约束的生成器宿主及按需外设能力，但不能声称一个通用 JSON 转换器已替代原执行引擎。此处是实际源码差距，不是要求用户再确认已授权的设计工作。

原加载的一些错误分支会记 promiseError 后 resolve；原单页保存也有 thirdex 保存失败后继续生成 ZIP 的路径。移植时仍需遵守本站失败保全、事务回滚和明确错误规则，不能照搬成“部分加载后显示成功”。

## 编译、固件与解释运行的依赖矩阵

| 能力 | 原包已见依赖 | 当前 API/Link 可复用部分 | 仍需补齐 |
| --- | --- | --- | --- |
| 纯舞台 Scratch 类块 | 原 VM 运行原语、renderer、媒体、调度、扩展服务 | 归档存取；当前 OpenBlock 已有等价部分 | 所有新增原语/类型/事件语义、资源生命周期与原引擎间等价验证；不是后端编译问题 |
| C++ 仅核心函数 | 原 Arduino 生成器、板描述、核心/variant | 已登记 profile 的 code→build→upload 作业 | 精确板型/引脚/核心兼容；生成文本成功不表示板包可编译 |
| C++ 外部库 | addInclude/addObject/addSetup，LoadedDepo libPath、libraries ZIP | profile预装库路径；官方 Arduino 索引 name/version | 自有/原厂未收录库、库文件及依赖图、冲突、版本与摘要；不能猜相似名称替代 |
| C++ 多文件/项目资产 | 原编译缓存、头/源文件、资源或模型文件 | 当前只能写 sketch.ino | 完整文件输入、入口、受控资源路径、文件摘要、编译所需生成步骤 |
| 不同主板/上传器 | 原 CompileBase + 特定板 recipe、工具及镜像 | AVR/ESP32/ESP32-S3 现有 CLI 配置 | 原包其他架构、产物类型和 uploader/verification；不能都当ESP32 bin |
| 实时硬件块 | 板载实时固件、握手、命令协议、异步事件 | 原始串口会话的字节传输和所有权 | 每板/固件版本的协议、事件分发、时序/错误恢复和明确 firmware 准备能力 |
| 本机 Python 积木/代码 | Python解释器、pip/requirements、原生wheel、文件树、模型/资源、子进程/终端 | 项目 ZIP 存储；现有 job取消/日志设计可参考 | 专用Python运行环境、文件准备、运行/输入/停止/输出、依赖准备与隔离的生命周期 |
| MicroPython | 各板固件、REPL/文件传输、设备模块、部分专用HEX/BIN | 原始串口传输 | 对应固件版本/文件系统/协议、文件上传运行/停止、所有权；不等于Arduino C++ |
| 远程 Python/网络设备 | SSH/文件传送、目标Python库、网络发现或SDK（依具体板） | 没有现成的通用执行契约 | 逐目标运行适配及能力身份；不能把本机串口API当成远端shell |

原 CompileBase（renderer 4954118附近）指向安装目录 `Arduino/arduino-builder/arduino-builder.exe`，arduinoBuiler（4978807）把额外 libs 作为 `-libraries` 加入参数，再由 runtime.childProcess.spawn 启动。后续还有编译、链接、生成 HEX/BIN 与尺寸计算；不是“输出一段 ino 就完成原引擎”。原安装的 `Arduino/hardware` 实有 arduino/dfrobot/tools，`fw` 有13个板类目录，micropython 有板目录与多份设备模块。这里只核目录/源调用，未宣称完整 SDK 字节或功能已验证。

2.x配置把 boardConfig（boardsURL、board、version、fqbn）与 libraryConfig 分开处理；所读源码会通过 Link ArduinoCLI 适配更新索引、安装对应核心并逐项安装库。不能把2.x设备ZIP下载完成等同于 SDK、库和实时固件已就绪。

原 ASAR 的 Python worker `dist/static/child_worker/python-env/python-env.js`（12878 B，SHA `36c524876ae1741b025a2221a97d08ec8dd91eeda65c0e94386ce27864510bd7`）明确使用 Documents/mindplus-py 的环境、user目录、python/pip路径和 child_process.exec。`src-main/cacheSb3.js`、`childprocess.js` 也是原生模块。移植必须用本产品自己的运行目录与明确进程归属；文件可打开不代表 Python 环境和依赖已存在。此处未读取用户环境内容或执行安装。

## 现有项目 API 和 Link 的精确消费边界

### 项目 API

匿名/账号项目均调用现 `validateProjectArchive`：根 project.json 必须有 targets 数组，引用造型/声音必须存在；ZIP CRC、重名/路径和大小仍校验。上限128 MiB压缩、256 MiB展开、project.json 5 MiB。校验通过后存取完整归档，额外文件可以保留，但不会替文件引擎装载或执行代码。

因此：根为 page0/1/2 的原 `.mp` 不能直接投当前接口；标准 `.mpcode` 的根 targets 可能满足结构要求，但 API 不验证其 opcode、运行时或扩展兼容。不能因 API 保存成功就声称引擎可运行。

### 本机硬件 API 与独立 Link

两份源码快照仍有下列边界：

- build payload 严格仅 `{deviceId,profileId,code,moduleIds?,libraries?}`。code最多1 MiB，executor只写一个 sketch.ino。通用 JSON parser虽为7 MiB，不会改变这个源码限制，也不接受新增 files 字段。
- DeviceId/PROFILES固定五项：Uno、ESP32-S3、Aijite S3、普通ESP32、FireBeetle ESP32-E。chip仅avr/esp32/esp32s3；产物检查为hex+elf或bin+partitions.bin+elf。其他主板不能只修改标签后复用。
- moduleIds白名单六个原模块。sourceOnly兼容块可不发送native模块ID，前提是生成结果确实无需native资产；不能据此省略其他扩展实际使用的库。
- libraries只接受至多64个 `{name,version}`，由官方 Arduino library_index.json 精确解析、校验和准备；另可由本机配置预置绝对库目录。它不接收归档内任意 libraries.zip、任意下载URL或任意本机路径。
- upload仍仅 `{buildId,portId}`，关联本实例保留的成功构建；不接受任意固件文件。现有job只有build/upload，日志、取消、产物验证、端口互斥可继续复用。
- Link已具备受控SDK catalog/准备与缓存，但 `runtime/toolchain-catalog.cjs` 当前要求 profiles.length===5，且固定CLI身份。全量板型需要扩充受控catalog与runner，不是网页传入任意FQBN/命令。主工程与Link为独立源码快照，需分别更新、验证和发版，不能只改apps/api就假定用户Link已升级。

## 最小公共契约建议（待主控冻结）

### A. 文档归档先于 API 改动

优先继续使用现有 OB 存储容器和项目 DTO，增加**独立、版本化的引擎文档 manifest**，不占用只负责 generated/manual 稿件的 cfzn/editor.json。建议位置/字段由主控统一，例如 `cfzn/mindplus/document.json`：engineId、engineVersion、activeMode/page、各页入口、文件表、包身份与内容摘要、原始格式/版本。项目根仍满足当前 canonical project.json 结构，真正的多页、代码树和包由对应文件引擎管理；若这一策略不能表示所需编辑状态，应先改设计，不能伪造一个空场景就声称原项目已载入。

此方案不新增项目 HTTP/鉴权/MinIO 业务接口，但前后端须共同核定 manifest、跨页/资源引用、嵌套ZIP计入展开上限与保存重开的规则。根targets的既有检查不能替代对整份引擎文档的结构检查。原包文件表保留每项字节与摘要，避免“原包ZIP再加一套完整展开文件”造成双份体积；导出重新压缩可改变ZIP字节，项目语义与未改素材字节应一致。

若产品要求服务器直接保存裸 `.mp`/其他无根targets格式，应显式增加 format/对应validator，保留旧openblock分支，而不是在旧validator偷偷跳过targets。该方案会影响DTO、下载类型和案例校验，需主控另冻；本报告不擅自实施。

### B. 完整 C++ 输入需要有界源文件包

现 `{code,...}` 对单源可继续不变。为完整工程建议增加一个能力协商后的本机入口，例如 `POST /builds/bundle`，以multipart提交一份有界源文件ZIP和manifest，返回现有 `{job}`；不引入上传到公共项目服务器执行代码的路径。

manifest最少表达：schemaVersion、engine身份/版本、mode=cpp、明确device/profile绑定、entry、文件path/size/SHA、依赖包id/version/SHA/kind。服务器只按受控profile/依赖目录解析，不接收来自浏览器的可执行路径、FQBN、CLI参数或shell命令。归档只解到该作业目录，路径/重名/解压与文件数量上限必须先冻结。编译输入上限应按实际多文件/模型场景单独定义，不能把用户项目128 MiB配置直接解释成允许1 MiB源码限制失效。

对固定可信库包可扩展受控资源catalog，不必为每个sourceOnly模块改DTO；项目自带native库则需明确的完整包输入/依赖解析，不能把名字伪装成Arduino官方库。成功构建记录完整文件/依赖/runner身份，upload继续通过原buildId消费产物；现有端口锁、取消等待退出与验证诊断保持。

### C. 解释器与固件能力独立协商

建议在能力响应中增可选的版本化引擎/运行时能力，分别标识文档读写、C++ bundle、Python、MicroPython、实时协议与受控固件；absence表示旧服务缺少该能力。不能把 compileAvailable=true 作为所有模式可用。

Python/远端运行需独立本机runtime作业命名空间，payload只含受支持runtimeId、入口、文件包及已解析依赖；支持真实stdout/stderr、输入、停止/取消、终态及进程所有权。不要把Python塞进当前 `code` 字段再调用Arduino CLI，也不要把现job.kind枚举在旧客户端不知情时悄悄改义。

预编译实时/MicroPython固件需受控firmwareId+版本/SHA/目标身份的显式操作，不能复用upload传任意bin路径。它与串口会话/CLI/runtime共用所有权；本机运行环境与依赖准备也应有独立状态和真实结果。导入/打开/切页只准备编辑文档，不自动运行脚本、刷固件或连接设备。新增执行入口仅在用户电脑的loopback宿主；公共项目API始终处理作品。

上述路由名称和能力字段为讨论草案，不是本轮私自发布的新接口。先冻结文档manifest、完整输入模型和运行宿主，再分别落实API与Link，避免扩成任意系统命令代理。

## 完整验收应覆盖的闭包

| 验收面 | 必须证明的结果 |
| --- | --- |
| 两代文件 | 标准SB3、旧专有SB3、三页MP、MPcode各模式和代码工程的真实输入；新建/打开/另存/导出/重开保持内容 |
| 多页与资源 | 非活跃页、typed变量、手写源码、Python文件树、assets/媒体、注释、监视器、扩展资源和引用均保留；只改一页不改其他页 |
| 定义与运行 | 清单逐项对应真实已注册块、参数/mutation、解释原语或生成器、模式和依赖；unknown98逐项消解或保持明确待完成，不能按数量判通过 |
| 扩展包 | 按语言/版本/摘要解析，离线重开、全新环境、包冲突与缺失、移除/更新和失败回滚；未知内容不会删块成功 |
| C++ | 每一板架构与实际库/核心/variant闭包生成、真实编译；多源/头文件/资源/自定义库有代表例，失败报告真实缺项 |
| 上传和固件 | 各类产物、uploader、身份校验、取消与验证；实体另由主控协调，不能由静态生成文本替代 |
| 实时协议 | 握手、固件版本、持续事件、读写顺序、拔出/占用/恢复与模式切换；raw串口连通不等于协议运行通过 |
| Python/MicroPython | 真实解释器/设备运行、所需依赖和文件传输，输入输出/停止、失败与环境变更；不依赖开发机偶然装好的库 |
| 项目与安全边界 | API按原归档保存下载字节、配额/revision/所有权不退化；浏览器/本机/远端任务无跨会话误取消或串口争用 |
| 发布身份 | 前端引擎、定义/生成器包、API/Link、工具链catalog分别固定版本/SHA；旧客户端能力协商真实；许可证/来源保留 |

## 当前未完成项与交接

本报告闭合的是已读文件引擎和消费边界的静态设计，没有把1161个JS/685候选或上轮有限兼容当作全量完成。仍须由主控整合：2.x代码模式与动态包的完整目标、98个unknown的分类、原安装目录外部SDK/固件/库的全量内容身份、每类板型/协议/解释器的运行验证，以及前端完整引擎文档所有者方案。

原1.x源码包含Node原生依赖（package列出serialport9/node-pty0.10/@electron/remote等），不是可直接搬进浏览器的环境。跨宿主适配必须逐项落到上述能力，不启动现有Mind+、读写用户缓存或改用户运行环境来掩盖缺口。root的全量清单、此前传感器/比较块证据及产品冻结均保留。

建议主控下一步只冻结三个公共决定：完整文档容器、受控C++工程输入、各运行时/固件宿主与能力协商。之后前端引擎与API/Link才能并行实施，并以闭包验收对齐“全量”目标。
