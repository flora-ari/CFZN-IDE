# Mind+ 两个网页的资源与本机编译流程调查

日期：2026-12-07。本分支只读公开 HTTP 与本地源码；产物限本报告和 `.runtime/mindplus-web-backend-20261207/`。未操作根会话的浏览器/REA/Craft，未执行网页 factory、用户项目、CLI、SDK、串口或服务，未修改产品与 Link。本文为设计证据，不是兼容实现或运行验收。

## 结论

两个网页是独立的 `webpackJsonparduino-gui` 构建。资源目录、板型/扩展配置、JavaScript 和编译包索引可通过公开 HTTPS 获得。**本次确认的上传路径由网页组装 Arduino CLI 参数，再经本机 Mind+ Link 的 WebSocket `child_process` 通道启动本机进程；不能称为云编译。** 这只覆盖已追出的路径，不排除尚未调查的设备自定义钩子另有行为。

CCraft Link 0.1.5 与原 Mind+ Link 2.0.7 不是可直接交换的协议。可保持 Link 0.1.5 既有 HTTP/串口接口，将资源目录、积木定义与生成逻辑放在 IDE 静态兼容层；不能将原网页的任意 `spawn/exec/readFile/writeFile/downloadFile/unzip` RPC 原样指向它。现有五个编译 profile 也不能因名字相近就自动覆盖原网页全部板型和 native 库。

这轮无需先增加公共项目 API，也不需要 B2、EngineHost 或 Python 编辑器。后端最小工作是供部署使用的固定版本静态资源目录/清单；编译仍只能使用现有已注册 profile 及确有依据的库映射。原网页新 core、自定义资源库、固件烧入的未闭合部分应报告为具体能力缺口，不能通过“已展示全部卡片”冒充已编译兼容。

## 一、当前网页身份与证据定位

实际 HTTP GET 的入口：

- [上传模式](https://ide.mindplus.top/upload/projects/editor)：HTML 2,280 B，SHA256 `321c39d89d6cb4e8131c6b32adeebf9c787d96a4f4e6f7f29f62487440f237b4`。
- [实时模式](https://ide.mindplus.top/realtime/projects/editor)：HTML 2,290 B，SHA256 `086b0ee9e67db66ea0cc2d353873337f5c7e4aca436ccf96db55cae85e73b467`。

| 模式 | HTML 引用的脚本 | 解压后字节 | SHA256 |
| --- | --- | ---: | --- |
| upload | `2.1623d441.chunk.js` | 6,677,249 | `aee450452c813fe0672f1091a7e0b8b5507f25f9d220835f293b6d148f60bf74` |
| upload | `main.412a2633.chunk.js` | 14,821,121 | `5f3b17a297bd06470de266161264a5f7443806512451519e1bb37304dddc8c46` |
| realtime | `2.760b324a.chunk.js` | 7,736,457 | `36bd7497ba6ea826fd1e6c09319e7cd5a1c7c7d2a5798ea77556072d7c16217c` |
| realtime | `main.d8c89955.chunk.js` | 15,096,826 | `cf38db76a2536009779256943bfd3c4c59c68256bc12a9b74dcf4926f0907f9d` |

路径分别为入口同源的 `/upload/static/js/`、`/realtime/static/js/`。实时主包与 2026-11-26 历史网页缓存 SHA 相同，本结论使用本次重新 GET 的字节；**没有以桌面 ASAR 代替网页**。HTML 的 CSS 引用为 `main.cb53604b.chunk.css` 和 `main.6dd40880.chunk.css`。HTML CSP 允许 HTTPS 和 loopback WebSocket，允许本身不等于浏览器已成功连接。

所有 HTTP 元数据、源码摘录、UTF-16 字符偏移和本地比较源 SHA 在：

- `.runtime/mindplus-web-backend-20261207/evidence.json`：36 个 HTTP 记录、19 个定点摘录、15 个本地源引用。含失败候选 URL，不能把非 200 记录算成成功资源。
- 同目录 `module-evidence.json`：**外层实际 AST 数组位置**的模块切片，记录 source/mode/realm/id/start/end/SHA，不将别处相同数字的 webpack ID 混用。
- 同目录 `catalog-summary.json`：全部索引版本分组及选定板型配置；其研究用数字排序不替代原网页版本兼容算法。

重要模块均为各自网页外层 `webpackJsonparduino-gui` 的真实数组成员：

| 责任 | upload 模块 / 起点 | realtime 模块 / 起点 |
| --- | --- | --- |
| 运行模式、资源根和 Link URL | 3 / 195 | 4 / 190 |
| Command 连接、路径/版本握手 | 21 / 119149 | 24 / 119136 |
| 资源目录、下载、版本、元数据 | 98 / 205586 | 140 / 227940 |
| 远程 child_process 客户端 | 115 / 257182 | 65 / 185559 |
| CLI 参数组装 | 116 / 258883 | 142 / 274871 |
| WebSocket 类型与子协议路由 | 154 / 4057086 | 132 / 225055 |

偏移是完整下载 JS 的 JavaScript 字符偏移，不是 UTF-8 字节偏移。每个切片本体与 SHA 已落盘，可独立核对。

## 二、资源索引、模式、板型、版本与语言

生产资源根来自两主包常量：`https://resource.mindplus.top/mindplus`。URL 的 `TestMode=true` 分支指向 `mindplus-test`；本文只取生产根。`REACT_APP_REQUIRE_LINK_VERSION`/常量要求原 Mind+ Link `2.0.7`，不是网页产品版本或 CCraft Link 版本。

| 生产索引（相对于资源根） | HTTP | 版本行数 | 去重 author/id | SHA256 |
| --- | --- | ---: | ---: | --- |
| `upload/devices/dev.json` | 200 | 110 | 23 | `add378308b848b6746d2ff6b5c4c6d404c5151767b09ddb5a239c52fd679ceae` |
| `upload/extensions/ext.json` | 200 | 801 | 376 | `56baf5c2882728d189d317dde026eea4f07ee0a2330b32618df8ad8ce4858434` |
| `realtime/devices/dev.json` | 200 | 39 | 15 | `96a2d13621013f2c3cfac5f4a80cbb56c0d327889c30b4266fb1538ee464dc1e` |
| `realtime/extensions/ext.json` | 200 | 109 | 50 | `700fd0dfce8faac2b1867cfad7a56efc50fec9d1ab0aa742c2234b3dfe00df2f` |

110/801 等是包含历史版本的行数，不是不同产品数量；也不是已验证可用数量。upload 的记录同时存在旧 `mode:Arduino` 与新 `mode:upload`，realtime 有 `Scratch` 与 `realtime`。不能只按一个字符串丢弃旧记录，也不能将这些模式全部转为 C++。

板型/扩展共同字段包含 `id,author,version,name,description,cover,main,mode,compatibilityId,meta`；板型有 `boardConfig,firmware,libraryConfig,supportPlatforms`，扩展有 `supportDevices`（版本范围）、`libraryConfig`。`name/description` 的语言键和编程语言/运行模式是不同事实；当前小样本原 `main.js` 的接口，上传为 `getCodePrimitives()`，实时为 `getPrimitives()`。

身份构造来自网页：`dev-{author}-{id}@{version}` / `ext-{author}-{id}@{version}`。原生旧 `compatibilityId` 要单独保留，不等于版本化资源 ID，也不能只凭它证明某个 opcode 可用。原网页对本地内置、本地下载、线上目录合并，并标记更新；平台过滤还读取运行时的 OS/arch。`supportPlatforms` 含 web 不等于已具备任意本地操作系统工具链。

### 已实际 GET 的小资源正例

| 网页资源 | 配置 SHA256 | main.js SHA256 |
| --- | --- | --- |
| upload `dev-DFRobot-arduinoUno@0.0.7` | `5a987a6e2e4ffdc90e03682806b651d71fd50b2127ea537b64fa68b6aa13390a` | `9a4d36443ae75d929f8d9e30dcd56a38b17a48cfbd85442887753db524f283b6` |
| upload `dev-DFRobot-firebeetleEsp32E@0.0.7` | `5d6ba55db646d689b68c9dbdf47f410c89034266b5db0bad414e98c85f9f1f93` | `c762c960e9d9ebc81c8832c1e62adb2b538a199f85f3d7a0eaec7510f176f4ae` |
| upload `ext-DFRobot-DFR0027@0.0.3` | `c9b6cb6b53c40268679abd5b7d5d194d49206a8f0d82d803b8a0d867e8270992` | `6fbf2fa1c1a301f527aac455eb808843f685ae11a09370d4818cfa1061bfb6c8` |
| realtime `dev-DFRobot-arduinoUno@0.0.3` | `84d64af06f5a7ebae8a44a4f93eb67f5856131762413898e45e9fa68c3140137` | `be180caa01e804213948449beee57c2dcd5f47d60a2c43d10276e2f0c06015ee` |

URL 格式均为 `{root}/{mode}/{devices|extensions}/{versionedId}/{config.json|main.js}`。文件在证据目录 `resources/`，每个均有 HTTP sidecar。四份主控/扩展 `main.js` 都是自带 webpack 包装的独立模块包，不能将其中同号模块等同主网页模块。本次只静态读取，没有加载执行。

### 扩展库入口、分类和标签

上传主包字符偏移约 `14595867`：`addExtension.8d83f945.svg`、容器 `AT.a.container` 内 `<button>`，容器点击 dispatch `kt.h()`。实际 CSS 类为 `ExtensionButton_container__3KpV3` / `ExtensionButton_btnContainer__KATXq`（外层模块 406）。可供根的 DOM/accessible 检查定位左下角扩展入口；本分支没有观察到点击成功。

资源管理器 `refreshExtensionLibraryMeta(type,locale,...)` 还读：

`{root}/filter/{filter|tags}_{mode}_{device|extension|stage_extension}_{locale}.json`

它将 type=stage 转为 stage_extension，并提供英文回退路径。实际 GET：upload device/extension、realtime device/extension/stage_extension 的 `zh-cn` filter/tags 共 10 份均 200；upload stage_extension 两份 404。后者不能当作上传模式目录漏取。英文回退的 URL 由源码确认，本次未另取其响应。

### 分组、卡片默认版本、排序及可用过滤的精确区别

以下依据 upload 外层 98/57/72/157/1322 的实际绑定；realtime 同功能管理器见 140，其实际页面条数还由根的捕获交叉验证。不能把这几条不同规则笼统称为“最新版本优先”。

1. **目录合并与分组**：设备以 `deviceId -> version` 合并内置、本地下载、线上配置。内置先写、本地相同版本可替换；线上只有该版本尚无本地记录才补入。扩展合并还包括内置 Scratch 扩展与测试项。`isDownloaded/isBuiltin` 是来源状态，不从线上目录版本数字推导。板型线上条目先按实际平台过滤，故 23 个 raw identity 也不自动等于页面 23 张卡片。
2. **组内排序**：模块 157 的扩展 hook 先用模块 72 的三段 `parseInt` 比较器升序；模块 1322 的 `gh` 随后又按模块 57.a 的逐段 Number 比较器升序。这个比较器不是完整 npm semver（没有完整 prerelease/build 语义），不能直接替换为第三方 semver 后宣称字节等价。
3. **卡片默认版本**：`ah` 初始取组内最后一项。effect 的实际优先序为：正在下载的项；遍历到的已载入项；找到的测试项；若是扩展且存在支持当前主板的版本，则先缩小到这些版本；再优先已下载的版本；最后取剩余数组末项。因此“最高线上版本”可能不是当前显示版本，也不应为了页面刷新强制升级工程版本。
4. **默认卡片顺序**：`gh` 将含测试项的组排前；其余按 tagConfig 对 identity 记录的 `weights` 降序（非 number 默认 50），相同权重按第一项 `id.localeCompare`。界面的热度/发布时间状态名不能当作已实现的远端排序接口；本次确认的是 default 分支。
5. **stage 与 extension 页**：stage 保留“至少一个版本 isSupportStage，或没有/空 supportDevices”的组；extension 保留“至少一个版本不是 isSupportStage”的组（特定模式另有分支）。用本次 raw realtime JSON 按这个条件作受控数据计算：50 组拆为 stage 候选 18、extension 候选 32；upload extension 为 376。**这些是目录筛选候选，不是功能验证。** 根真实浏览器观察 upload 主控 23/模块 376，realtime 主控 15/模块 32，与此一致；根证据位于 `.runtime/mindplus-web-20261207/{gallery-observed.json,captured-json.json,observed-fetches.json,two-mode-evidence.json}`，不重复采集其网络。四个 raw JSON 的本分支 GET SHA 与根捕获正文 SHA 逐项相同，来源身份仍分别保留，不能冒称本分支 GET 就是根事务。
6. **是否支持当前主控**：模块 157.A 先处理模式/舞台例外；无当前设备为 false；设备 `meta.runtimeVersion` 低于模块所需版本（默认都 0.0.1）为 false。upload 如有 `supportArch`，比较 board FQBN 去掉最后板名段的 package:architecture 或 all；否则用当前完整 deviceId 查 `supportDevices`。其 `*`、精确、`^`、`~` 分支是原自写截段规则，不能冒称 npm semver，源切片完整保存。没有 declared supportDevices 限制时保留默认 true，但这只代表原元数据准入，并不证明 native 库已安装。
7. **状态、标签与搜索**：官方/收藏/已载入/已下载/支持当前主板等状态在组中寻找满足全部所选状态的版本。分类按逻辑 identity 的 tagConfig：组间 AND，同 checkbox 维度选项 OR，单选维度要求一个值；最多选择 5 个标签。搜索逐版本对中英文名称/简介和 SKU 做大写包含比较；随后每页切 24 组。不能只按卡片当前标题搜索或先把版本数组缩成一条而保持同等结果。

工程载入的 `getExtensionIdWithVersionOnProjectLoad` 是**另一条路径**：有版本才参与；版本 key 用字符串降序，找首个已下载版本，如模块 72.b 判它不低于请求版本则使用；否则尝试该排序首项，不低于请求才替换，最后保留请求版本。它不是上面的 UI 数字升序加下载优先算法，也不是严格相等加载。原逻辑的这个区别需要在移植契约中明确；本轮记录证据，不自行将它修正或静默改成 latest。

## 三、下载、安装与编译的责任链

### 1. 网页解析目录，原 Mind+ Link 落盘资源

upload 模块 98 的 `W`（完整主包字符约 231759 起）、`V`：

1. 根据固定版本化 ID 构造 `{root}/{mode}/devices/{id}.zip` 或 `extensions/{id}.zip`。
2. Command RPC `downloadFile {url,targetPath}` → `unzip {zipFile,unzipPath}`。
3. 板型 `boardConfig.boardsURL` → 网页 CLI 包装器 `config add board_manager.additional_urls`、`core update-index`。
4. `boardConfig.board` 前两段与 `boardConfig.version` → `core install package:architecture@version`。
5. `libraryConfig` 每个精确库引用 → `lib install name@version`。
6. 读解压出的 config.json，写本地 dev.json/ext.json 并刷新目录状态。

本次确认了 URL 构造与函数调用，**没有下载这些设备 ZIP 或 SDK，没有验证其 ZIP 内容**。`main.js/config.json` 独立 HTTP GET 已另有成功证据。目录不是需要 Python/SQL/MinIO 查询的动态 API。

### 2. 网页建立草图和 profile，网页组装 CLI 参数

upload 主包外层 1322 内的设备上传类：

- `compile(code)`（完整主包约 14299577）先创建临时目录，`generateIno` 通过远程 writeFile 写 `tmp_upload.ino`。
- 根据当前主板和已载入模块，收集各资源包实际存在的 `libraries/`；projectAssetManager 的 ZIP 资源还可能变为临时资源库。不能仅收集顶部 `#include` 就声称完整处理原工程资源。
- `writeProfile` 写 `sketch.yaml`，包含 `tmp_profile/fqbn/platform(version)/libraries_folders`。
- 设备可提供 willCompile/didCompile、willUpload/didUpload，甚至自定义 upload；这些钩子是下一步逐设备适配边界，不能在通用链路结论中省掉。
- `getFQBN` 对 showMenu 主板将当前菜单值拼成 FQBN；否则读 config.fqbn。工具链/菜单选择并不由公共项目 API 决定。

upload 外层模块 116 构造的通用命令参数：

| 操作 | 参数结构 |
| --- | --- |
| 编译 | `--config-file <yaml> -v compile --profile tmp_profile -b <board> --build-path <dir> [--fast-compile] [--libraries <dir>] [--fqbn <fqbn>] <ino>` |
| 上传 | `--config-file <yaml> -v upload -b <board> -p <port> (--input-file <file> 或 --input-dir <dir>) [--fqbn <fqbn>]` |
| 安装 core | `--log --config-file <yaml> core install <package:architecture@version>` |
| 安装 library | `--config-file <yaml> lib install <name@version>` |

库安装失败还存在从 `{root}/arduino-libraries/library_index.json` 下载覆盖本地 index 后重试的分支。原 webpage 的 fast build 目录按 board/version/fqbn 的 MD5 隔离；这不是全部编译输入的内容寻址证明。

### 3. WebSocket 转发，本机 Node 启动 CLI

upload 模块 115：`spawn` 创建 `child_process` 类型连接，open 后发送通知 `spawn {cmd,args,options}`；`exec` 对应请求 `exec {cmd,options}`。模块 154 将此类型连接到 `ws://127.0.0.1:6602`，子协议为 `child_process`。普通 Command 连接为 6601。Command open 先 getPathInfo 再 reportVersion；网页路径辅助函数据返回的 HOMEDIR/LINKAPPROOT 构造用户缓存和 `tool/arduino-cli` 路径。

原 Mind+ Link 2.0.7 的可核源位于：

`D:/CFZN/CCraft Link/vendor/mind-link-upstream/`

- `src/service/transmit/child_process.ts`：Node `ChildProcess.spawn(cmd,args,options)`；流式转发 stdout/stderr/exit，kill 走原 child。
- `src/service/command/command.ts`：getPathInfo 返回 HOMEDIR/LINKAPPROOT；downloadFile 执行 HTTP 下载与文件写入；unzip 用 AdmZip。
- `UPSTREAM.json` 记录来源安装与 ASAR SHA；本报告 evidence.json 同时记录实际 TS 文件 SHA。

该原模块说明本机执行端的实现，与本次网页 `spawn` RPC 形状一致。它不是 CCraft Link 0.1.5 开放通用 RPC 的证据，更不是本轮实际运行了 CLI 的证据。

### 4. 编译器、缓存与配置文件的精确路径链

网页 upload 外层 17/99 与 Command 模块 21 的关系是：`getPathInfo` 响应 → 更新 `{HOMEDIR,LINKAPPROOT,LINKAPPISPACKED}` → 路径 helper → FS/child_process RPC。未连接 Link 时这里仍可能是占位值，不能把构造表达式当当前机器真实进程路径。

| 用途 | 网页路径表达式 |
| --- | --- |
| Windows 数据根 | `<HOMEDIR>/AppData/Local/mind+` |
| macOS / Linux 数据根 | `<HOMEDIR>/Library/mind+` / `<HOMEDIR>/.mind+` |
| CLI | 通常 `<LINKAPPROOT>/tool/arduino-cli`；packed Mac 分支 `<LINKAPPROOT>/../tool/arduino-cli` |
| YAML | `<DataRoot>/Arduino/arduino-cli.yaml` |
| 下载设备/模块及本地索引 | `<DataRoot>/download/<mode>/{devices|extensions}/<versionedId>`，同父目录 `dev.json/ext.json` |
| 内置设备/模块 | `<LINKAPPROOT>/<mode>/{devices|extensions}/...` |
| 编译草图/输出 | `<DataRoot>/cache/tmp_upload/tmp_upload.ino`、`sketch.yaml`、`build` 或 `fast_build_<MD5>` |

原 Link `src/config/config.ts:initPath` 创建目录后调用 `initArduinoCli`；后者仅在 YAML 不存在时写初始化配置。其 directories 指向 `data=<DataRoot>/Arduino`、`downloads=<Arduino>/staging`、`user=<Arduino>/user`，`enable_unsafe_install=false`。`initDeviceAndExtJsonFile` 初始化各模式本地索引。已读初始化函数没有自行执行 `core install` 或安装整套 SDK；本轮上传链的安装触发在网页模块 98→116。

原 native `CLI_EXE_PATH` 常量另写为 `process.cwd()/tool/arduino-cli.exe`，但该通用 spawn 服务使用网页请求的 cmd；不能用这个未传入的常量覆盖网页实际构造链，也不能据此证明任意运行实例的 cwd。`src/config/arduino-cli.ts` 和 YAML 声明 50055 daemon 端口，**端口常量不是已启动 daemon/gRPC 的证据**；本次闭合的编译路径是直接子进程 CLI。

## 四、编译索引和原 native 依赖

本次只读获取的两个小索引均 HTTP 200：

- [package_mindplus_index.json](https://resource.mindplus.top/mindplus/package/package_mindplus_index.json)，269,160 B，SHA256 `ee348d3625650b884cabc6bc8c90ad9e41d78235d5f2124fea8f4eb449eacd1e`。
- [library_index.json](https://resource.mindplus.top/mindplus/arduino-libraries/library_index.json)，143,203 B，SHA256 `23de10e08c9361b55a7fdf3725668301ed35f2dac089083edb4fa5620efdab06`。

package 索引包含 mindplus（17 platforms/30 tools）、esp32（8/17）、mpython（1/5）、builtin（0/5）；这里 platforms 是版本记录，tools 是工具记录，不是板型数。library 索引 245 个版本记录，具 name/version/url/checksum/size；不能忽略 SHA 或把网页 JS 的可加载状态当 native 库齐全。

进一步纯数据关联已落盘 `.runtime/mindplus-web-backend-20261207/compile-resource-join.json`（复现脚本 `join-compile-resources.cjs`）：

- 输入是本次四 raw catalog + 两个编译索引，各输入 SHA 固定。
- 四目录中带 core/库/固件声明的 **580 条版本记录**保留 mode 和完整版本化 ID。
- 按 `boardConfig.board` 的 package/architecture 与 `boardConfig.version` 精确关联到 **17 个被引用 core 版本**；这些 core 的 toolsDependencies 精确关联到 **37 个工具版本**，保留各 host 的 URL/size/checksum。
- `libraryConfig` 按最后一个 `@` 拆出 name/version，关联 **226 个被引用库版本**；当前精确关联的缺失/多重匹配均为 **0**。
- 以上是**索引元数据闭包**，不含未在 config 声明的动态依赖、资源包内 nested libraries、归档字节检验、许可证逐文件审查、ABI 或运行闭包；不提升任何 native ready 状态。工具 host 对当前 OS 的适用性仍需单独选择，不能因同一工具存在某个平台包就称当前平台齐全。

主控若使用这份关联表，可直接按已锁 SHA 的 sourceId/version 查 native URL，而无需再次下载目录或先下载整个 SDK。它也提供与 Link 0.1.5 固定五 profile 比较的具体依赖输入，不能绕过其受控 catalog。

已确定的几个当前网页绑定：

| 资源 | 原板/core | 与已有 Link profile 的差距 |
| --- | --- | --- |
| Uno upload 0.0.7 | `mindplus:avr:uno`，core 0.0.1 | 不是官方 `arduino:avr` 1.8.6；还列 URM10、Libraries、SimpleList、DFString、IRremote 等库 |
| FireBeetle-E upload 0.0.7 | `mindplus:esp32:fireBeetleEsp32E`，core 0.0.4 | 不是官方 esp32 2.0.17；还列 MPython 等兼容库，MPython 库名本身不证明使用 Python 编辑器 |
| Esp32 / C3 / S3 upload 0.0.3 | 分别 `esp32:esp32` / `esp32:esp32c3` / `esp32:esp32s3`，3.3.7-df | 不是现有 esp32 2.0.17；名称/菜单/ABI 均须单独验证 |
| Uno realtime 0.0.3 | `mindplus:avr:uno`，core 0.0.1；`firmware.online=./firmware/firmata.hex` | 实时协议需要原设备实现和匹配固件，不是普通串口终端 |

索引给出的 mindplus AVR core 0.0.1 是约 2.99 MB 的 core ZIP，另依赖 avr-gcc 5.4.0、arduinoOTA 0.0.1、avrdude 0.0.1。mindplus ESP32 core 0.0.4 是约 35.01 MB 的 core ZIP，另依赖 xtensa-esp32-elf-gcc 5.2.0、esptool_py 2.8、gen_esp32part_py 0.0.1。**core ZIP 体积不含所有工具依赖，不能当完整 SDK 大小。** 本轮没有取这些 ZIP 或工具。

DFR0027 0.0.3 的 main.js 有 getCodePrimitives 与 whenVibration HAT；config 列 edgeTrigging 1.0.0、Libraries 1.0.1，并有 supportDevices 版本范围。它具体证明“导入成功/菜单可见/方法可调用/事件可执行/本机编译”是不同层级，不应合并成一个 ready 状态。

## 五、实时连接不能简化为串口 open

realtime 主包约 14511123 的设备目标对象：`burnFirmware(port,type)` 解析该版本设备 firmware 路径，再交 `_burner.upload`。**realtime 的 Scratch 连接类 Xl** 从 `14509670` 起，其 `_connect` 在设备 connect 返回假时调用 `deviceTarget.burnFirmware(port,"default")`，等待 2 秒后再调用设备 connect。目标对象明确 `new Xl(this)`、`connectScratch -> _connectScratch.connect`；路径辅助函数对 realtime 的 online 有回退规则。证据摘录采用 `this.deviceTarget.burnFirmware` 的第二次出现，对应这个 Scratch 类；第一次出现约 14501976 在同包的其它模式连接类，不应拿那段 Python 写文件分支当本轮 realtime 的执行路径。

此次已 GET 的 Uno config 指向其版本目录下 `firmware/firmata.hex`。没有 GET 固件字节、没有烧录、没有验证所有设备都使用 Firmata。其它板型可能有设备自定义实现，需逐个记录协议与固件。CCraft 的 `{buildId,portId}` 上传接口不是任意 URL 固件上传接口；不得静默借它实现原网页的固件自动写入。

## 六、Link 0.1.5 的真实兼容边界

本地 Link 工作目录 package.json 已是 0.1.8，因此本报告用 `release/0.1.5/{source-freeze.json,DELIVERY.json}` 与既有契约作为 0.1.5 的身份依据，不拿后加的 EngineHost/B2 文件证明旧版能力。

实际复核：现 `runtime/toolchain-manager.cjs` SHA `1cbc4b0764b26217aea3dabd490024332ed5c314ed54cb4cd31196e30ed51e5b`、`.runtime/toolchain-catalog/catalog.json` SHA `fc361a0daf44cf33c5b5fbc1c9b1e556a97aedc39f86f989082e46bc5a89b75e` 与 0.1.5 source-freeze 一致。现 link-service/mind-link-adapter 的 SHA 已与冻结记录不同，本轮**没有**将它们当 0.1.5 逐字实现依据。`DELIVERY.json` 记录 0.1.5 on-demand 安装与固定 catalog 的交付身份。

0.1.5 契约和上述固定 catalog 可确认的边界：

- loopback HTTP 基址 `http://127.0.0.1:3002/api/v1/hardware`，健康/能力/串口/作业接口和 Origin 限制。
- `GET /toolchains`、`POST /toolchains/prepare {profileId}`、查询/取消工具链 job；不由网页提供任意下载 URL、CLI 路径、命令或 FQBN。
- catalog 的 profile：`uno-avr`（AVR 1.8.6）；`esp32s3-default`、`aijite-esp32s3-default`、`esp32-4mb-dio`、`firebeetle-esp32e-4mb`（ESP32 2.0.17）。这五条不是原网页全部 source board 的等价表。
- 编译/上传/串口的现有互斥与作业处理继续使用既有 API；不新造 native 宿主。

当前 IDE 后端还可见 `{deviceId,profileId,code,moduleIds,libraries}` 的受限 build 输入，libraries 是精确 name/version，而不是浏览器路径或 ZIP/URL。现 `ArduinoLibraryIndex` 限定 downloads.arduino.cc 官方索引与 ZIP origin；不能把 Mind+ 的资源库 URL 直接塞入而假定可解析。本段是**当前恢复后 IDE 源码**的观察，不冒称它逐字等于已安装 Link 0.1.5；独立 Link 能否接受具体 library 引用，仍应以根冻结的其现有 API 契约/实际能力为准。

## 七、最小静态资源/目录方案（待主控冻结）

推荐 IDE 部署资源与运行能力分开记录，保持当前 UI，只扩展原板型/模块目录的数据来源。公共项目 API 和 Link 0.1.5 请求 schema 均无需为目录显示而变化。

建议目录（仅方案，本轮没有创建产品资源或部署配置）：

```text
/mindplus-compat/<catalogSha>/catalog.json
/mindplus-compat/<catalogSha>/filters/{mode}/{locale}/{type}.json
/mindplus-compat/objects/<sha256>/config.json
/mindplus-compat/objects/<sha256>/main.js
/mindplus-compat/objects/<sha256>/<cover-or-approved-browser-resource>
```

catalog 的条目记录 mode、author/id/version、compatibilityId、原 URL/字节/SHA、config/main/封面的内容引用、supportDevices 范围，以及**分别记录**的 import/definition/generator/realtimeProtocol/nativeBuild/firmware 能力。词义为不同事实，不要求添加复杂状态系统或新的公共 DTO。页面库可由本地固定目录直接读取，hash 资源可 immutable；可变 pointer/HTML 保持现有更新策略。

实施最小顺序建议：

1. 固定本次四目录及所选版本，不从远端 latest 自动执行新代码；保留版本及 mode，不按旧 ASAR 模块清单覆盖网页目录。
2. 页面通过外部兼容层读取已审 config/getInfo/参数/菜单/生成逻辑，接既有 OpenBlock 扩展接口；不改 VM，不原样移植浏览器侧任意 native RPC。
3. 生成代码只绑定已核等价的现有 Link profile，source board 身份和目标 profile 分开保存。能导入/显示但 native 未闭合的条目保留具体说明，不能自动退化成 Uno 或通用 ESP32。
4. 可由现有库 API 解析且已验证的依赖，继续传其既有精确库引用。只有网页资源存在、库索引不接受的依赖先记缺口；不能为其建立新的 Host 或让网页传任意工具命令。
5. realtime 的协议收发可适配 Link 既有串口会话；固件内容/版本/烧录入口仍须另有原流程证据与主控决定，不以“已打开串口”掩盖缺失固件/协议。

只靠静态镜像可完成资源发现与浏览器兼容层的输入准备；**不能证明全部 23/15 source board 已通过当前 Link 0.1.5 编译与运行**。如果要求原网页所有 core/native 库一字节不变也都可本机编译，则现有固定 catalog 的范围明显不足，此项必须由主控另定范围；本报告不自行扩大 Link、接口或宿主职责。

## 八、当前未决与复核方式

已闭合的是：当前公开网页字节身份；四索引和语言元数据 URL；版本化 config/main 小样本；原通用 compile/install 参数的网页发起链；原 Link Node 执行实现；当前核心资源索引及与 Link 0.1.5 固定 profile 的差距。

尚未闭合：全部版本资源包及其 nested 库/固件完整性；各设备钩子与全部菜单/序列化 opcode join；所有 resource native 依赖对现有 profile 的 ABI 等价；realtime 具体硬件握手/固件行为；网页按钮实际可达与场景运行。根的导航超时不是运行 PASS，本报告不将静态分析替代浏览器或实体验收。

本地复现（只静态解析/整理已有文件）：

```powershell
node .runtime/mindplus-web-backend-20261207/analyze-web.cjs
node .runtime/mindplus-web-backend-20261207/catalog-inspect.cjs
node .runtime/mindplus-web-backend-20261207/join-compile-resources.cjs
node .runtime/mindplus-web-backend-20261207/finalize-evidence.cjs
```

解析器使用已有 `D:/CFZN/CCraft Link/node_modules/typescript/lib/typescript.js`，只调用 createSourceFile，不执行目标代码。`fetch-small-resources.cjs` 是明确列举 HTTPS 小资源的可选采集脚本（`--filters` 只采集过滤元数据），不会下载 SDK；无须为本次交付再跑网络采集。
