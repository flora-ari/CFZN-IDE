# Mind+ Link 轻量桥接：原 ABI 与最小 transport 提案

2026-12-07。架构只读审查，**本文件是待主控冻结的提案，不是新增公共契约或实现完成声明**。基线为 `tests/t/arch015-387002e7/runtime` 的真实 CCraft Link 0.1.5 payload，以及 `vendor/mind-link-upstream` 的原 Mind+ Link 2.0.7 源码；不以当前开发树中停止的 .18/B2/EngineHost/Python 模块作为旧版能力。不执行 vendor 入口、CLI、SDK、服务，不枚举/打开端口，不下载SDK、不安装/构建。本轮只新增本文。

## 结论与职责

推荐在现有 `127.0.0.1:3002` 下新增独立 bridge WS 路径，保留原方法名/参数/通知名的可适配 ABI；由 IDE 外部 transport 替换原网页 Command、child_process 和路径 helper 的连接/握手。**不占用原 6601/6602，不伪报 Mind+ Link 2.0.7，不向未适配的原网页宣称可直接替换。** Link只提供受控文件、下载解包和指定CLI进程桥；SDK不嵌包，IDE选择版本化资源、组织源码/sketch.yaml/CLI argv。主板、库、菜单及生成器不搬进Link固定五profile映射，也不恢复停止的重引擎。

当前 .15 只打包复用的 child_process/download/unzip 模块，通过内部适配运行；**没有**原 Command/WS/fs 公共桥。0.1.5 `link-service.cjs` 仍提供原HTTP/串口/过滤/按需工具链能力，桥接必须作为明确接口增量冻结，不能只在IDE改一个URL即称完成。

## 1. 证据范围

IDE已有只读报告：`D:/CFZN/CFZN-IDE/docs/design/mindplus-web-backend-20261207.md` 和 `mindplus-web-link-boundary-20261207.md`。网页源切片位于同仓库 `.runtime/mindplus-web-backend-20261207/modules/`。本轮复读 upload 外层21/115/116/153/154/17/19/98及1322，均是网页证据，不用桌面Mind+ ASAR代替网页。realtime对应24/65/142/132等，以原报告绑定为索引；未全面复核所有设备自定义hook。

原vendor身份：`UPSTREAM.json` 标记 Mind+ Link2.0.7、归档SHA `6d7d613ad32e527e4cb6e774b53737b4563783ea04361fec04974861dde61bee`、模块ISC。复用须保留NOTICE/原模块许可；原修改版CLI的GPL声明及源码来源单列，不把此CLI冒充官方1.4.1。

重点原文件：

|责任|vendor/mind-link-upstream 下原文件|
|---|---|
|RPC路由/序列化|src/server/commandHandler.ts、src/util/jsonrpc.ts|
|路径、版本、下载、unzip|src/service/command/command.ts|
|文件方法|src/service/command/fs.ts|
|进程生命周期|src/service/transmit/child_process.ts、src/server/childProcessHandler.ts|
|流式下载|src/service/transmit/downloadFile.ts、src/server/downloadFileHandler.ts|
|WS端口/子协议|src/config/config.ts、src/server/index.ts|
|原路径代换|src/util/replacePath.ts、src/util/get-app-path.ts|

原 config 默认命令6601/传输6602；vendor `main.ts` 的开发/离线启动覆盖为19302/19303，不能混成生产网页连接端口。原 `server.listen(port)` 未限定loopback；这是原源码事实，新的3002 bridge必须继承现有服务的loopback/Origin约束。

## 2. 原 JSON-RPC/WS ABI

Command WS不使用子协议；transmit根据 `ws.protocol` 路由 `child_process`、`download_file` 等。本轮只覆盖两者，其余Serialport/node-pty/ssh/UDP/MQTT不因handler导出就纳入桥。

```ts
// 原请求/通知：有id则等待response；没有id为notification
type Request = {jsonrpc:'2.0'; id:number; method:string; params?:unknown};
type Notification = {jsonrpc:'2.0'; method:string; params?:unknown};
// 原response的error并非标准JSON-RPC code/message结构
type Response = {jsonrpc:'2.0'; id:number; result:unknown} |
                {jsonrpc:'2.0'; id:number; error:unknown};
```

原 `_sendResponse` 使用 `result || null`：`false/0/''/undefined` 最终都变null，而非保留原值。`error`可能是string或Error经JSON序列化后的对象，不保证有message/code；同步throw也不总经过Promise错误响应。新受控handler应捕获全部异常，返回明确错误；IDE需把新错误归一后reject，不能仅按truthy结果判断exists成功。以下表区分函数返回与实际原wire。

### 路径/版本

|方法|params|原成功值及语义|
|---|---|---|
|getPathInfo|无|`{HOMEDIR:os.homedir(),LINKAPPROOT:mindLink.appPath}`，不是所有数据根列表|
|reportVersion|无|原package.version字符串2.0.7；新Link返回自身真实版本|
|resolve|`{path:string[]}`|Node path.resolve结果；纯路径计算，不授权访问|
|dirname|`{dirname:string}`|Node path.dirname结果|
|getHomedir|无|真实home路径；不得借改home将写操作导向别处|

网页21 `_onOpen` 在3.5秒握手窗口内先getPathInfo，再reportVersion并按原2.0.7要求判兼容。网页17据HOMEDIR拼Windows `AppData/Local/mind+`，据LINKAPPROOT拼 `tool/arduino-cli`，还拼builtin upload/realtime目录。因此仅实现getPathInfo但继续保留这个路径helper会误写原Mind+目录；**IDE必须显式使用CCraft返回的bridge根/CLI路径，不能伪造HOMEDIR或原版本绕过检查。**

### 网页实际文件目录 ABI

网页19封装以下方法；98的目录安装、116的CLI链及1322的草图生成通过这些接口组织文件。`stat/rename/writeImgFile` 在19可见不等于本轮已验证每一项业务分支实际调用；不应笼统写“全部原网页文件功能都通过”。

|方法|参数精确字段|原函数返回/原wire|
|---|---|---|
|readFile|`{path,encoding}`|encoding指定时string；未指定时Buffer转`number[]`|
|writeFile|`{fileName,content,flag?}`|content为string或byte数组，flag默认w；返回空串→wire null|
|readdir|`{path,options?}`|默认string[]；withFileTypes时`{name,path,isDirectory:boolean}[]`，path取原Node Dirent.path|
|mkdir|`{path,options?}`|默认recursive=false；空串→null|
|unlink|`{path}`|空串→null|
|rmdir|`{path,options?}`|原fs.rmdir、默认recursive=false；空串→null|
|access|`{path}`|不存在reject string，存在空串→null|
|exists|`{path}`|原boolean，但false被原RPC转null，true保留|
|stat|`{path}`|原fs.Stats序列化；没有远程isDirectory()方法，日期/字段依Node序列化|
|rename|`{oldPath,newPath}`|undefined→null；原实现未调用replacePath|
|writeImgFile|`{fileName,content}`|原标记deprecated，data URI解码后写；不列首轮必要能力|

网页writeFile大于512000个JS元素时顺序分块：首块flag=w，后块a+；Uint8Array转普通数组。不能把一次大文件截首块或把append重试盲目重放。新桥限制flag为w/a+，encoding为utf8/utf-8或未指定，options只允许确需recursive/withFileTypes；未知字段拒绝，禁止调用方传完整Node options。虚拟路径/绝对路径都必须在根策略后解析，纯resolve不扩大读写授权。

**4MiB帧与16MiB文件的分块补充（新桥扩展）**：`readFile`保持原方法，params扩展为 `{path,encoding?,offset?,length?}`。offset/length必须同时存在，且encoding缺省或null；两者为安全整数，offset>=0、1<=length<=512000，读取结果仍为实际`number[]`字节数组，最多length项。offset等于EOF返回[]，大于EOF拒绝；末块可短于length，文件总大小不得超过16MiB。无范围的fullread仅允许文件size<=512000 B（含utf8文本），更大文件统一返回 `error:{code:'REQUIRES_CHUNKS',message:...}`，不把16MiB数组塞入4MiB帧，不静默裁剪。范围与非空encoding组合拒绝，避免把字节offset误当字符索引。

IDE先stat取得size/mtimeMs，再以offset/length顺序收集字节，全部拼接后才做一次UTF8 decode；读取期间或完成后size/mtime变化则按输入变化中止，不把并发变动文件拼成一个成功结果。二进制用途直接用拼接bytes。写文本时IDE必须先将**完整字符串一次UTF8编码**，再分成<=512000 byte数组发送首块w、后块a+；不按UTF16切片后逐块编码，防emoji代理对被拆成替代字符。小字符串仍可按原ABI直接写，但大文本一律走完整编码后的byte分块。read/stat/轮询不分配执行request结果槽。

按本轮实际调用闭包分级：readFile/writeFile/mkdir/readdir/exists/stat在网页98的资源目录链有直接调用依据，列首轮必要。readFile无encoding返回数组、readdir的布尔isDirectory均必须支持。unlink/rmdir在1322可见的是背包/重置等删除分支，rename可见的是本地工程重命名，不是已证实的通用编译必需项；首轮保留unlink/rmdir/rename供自有workspace清理及文件重命名，源/目标均须限已授权根，IDE不得把用户工程全盘操作导向本桥。access在19仅wrapper可见、本轮98无直接调用，仍保留受控存在/权限探测ABI；这不等于已证明其为编译必需。writeImgFile只有wrapper且原标deprecated，不纳首轮。对native选目录/文件dialog、autoTest、writeImgFile不作能力承诺。resolve/dirname采用IDE已有Windows path等价实现，不新增native RPC；getHomedir以真实getPathInfo身份足够，也不纳首轮。

本轮stat只证实目录/requirements存在判断，以及资源资产分支读取mtime；不承诺整个Stats对象ABI跨Node相同。建议原方法名仍为stat、params={path}，新桥投影为 `{size:number,mtimeMs:number,mtime:string,isFile:boolean,isDirectory:boolean}`（mtime为UTC ISO字符串）。IDE外部适配仅映射已使用字段；额外Stats字段请求明确不支持，不能为省事透传整个系统对象。资源readFile默认utf8或显式二进制；1322可见base64预览属于别的分支，先不因此开放更多encoding。

原replacePath只替换首次 `%HOMEDIR%`/`%APPROOT%`，后者是process.cwd，不是getPathInfo.appPath；downloadFile/unzip/rename还有不同路径处理。新桥采用一个集中路径解析器，不照搬这些不一致。双端路径helper适配需要列入冻结契约，不能靠字符串replace防逃逸。

### downloadFile / unzip 有两个不同通道

**Command.downloadFile** `{url,targetPath}` 使用axios arraybuffer，等待fs.writeFile回调后返回空串→wire null，**这条路径的RPC完成代表文件写入回调成功**。网页98安装dev/ext ZIP，以及116库索引fallback实际使用这条Command路径。它不是流式下载handler的同义别名。

**transmit download_file.downloadFile** 同参数，先取消同handler旧下载，然后axios stream落盘。其RPC Promise在建立流/监听后就结束，不代表writer完成；`progress(number)`、`end`（无params）、`error(string)`是无id通知。已知Content-Length时progress最多99，writer finish后100+end；无长度时未必有中间进度。`stopDownload`无参数，断连dispose也abort；取消可能出现在RPC rejection或error通知，不能以缺end/连接close推成功。0.1.5已有 `downloadMindFile` 包装同时等end及所有流关闭，失败清理目标，是可复用的内部生命周期入口。

**Command.unzip** `{zipFile,unzipPath}`：`new AdmZip(zipFile).extractAllTo(unzipPath,true)` 同步执行，成功undefined→wire null。原模块本身未做entry路径、链接、大小和归属白名单；不能直接对网页任意zip/path调用原函数并宣称受控。需要先预检并在独立stage解压、逐文件归属验证后发布；通知成功必须在文件可读之后。大ZIP同步解包还可能阻塞Command响应，不能误触3.5秒新连接握手超时。

### child_process

原 `spawn {cmd,args,options}` 是notification，返回void；options合并进Node spawn，env=`process.env + options.env`，可包含shell等广泛选项。服务随后通知 `stdoutData(string)`、`stderrData(string)`、`error(string)`、`exit(number|null)`；child exit后延迟1ms关闭连接。**原exit事件不等于stdout/stderr close和整树确认。** UTF8逐块toString可能破坏跨chunk字符；新的外部适配应有StringDecoder。

`kill {signal}` notification仅对this.child发信号；断连dispose调用SIGINT，未给子树确认。原`exec {cmd,options}`接shell字符串并返回{stdout,stderr}，但网页116所核CLI链全部用spawn，**首轮不开放exec/shell**。网页115 `_onClose→emitExitEvent(0)`会把连接异常关闭伪造成成功，是明确不能复制的行为。

## 3. 固定数据根与来源边界

数据根由 .15 launcher实际传入的 `CCRAFT_LINK_DATA_DIR` 一次解析；不要根据Codex/Explorer各自homedir再拼AppData，不从工具会话观察的镜像推定生产路径。建议新增独占 `<dataDir>/bridge`：

```text
bridge/
  download/{upload,realtime}/{devices,extensions}/<版本化ID>/...
  indexes/                         # 原网页索引、本地dev/ext目录元数据
  Arduino/{packages,staging,user}/ # 本桥CLI安装数据；不改旧hardware.local.json及旧manager资源根
  Arduino/arduino-cli.yaml
  work/<随机workspaceId>/          # ino、sketch.yaml、project/bundle库和输出
  cache/                          # 本桥缓存
```

所有新增写/删/下载/解包限此bridge根及所属workspace；CLI EXE是随包原CLI的已校验只读路径，不可写安装根、真实HOME、D:/Mind+、原Link目录、IDE源码或旧正式release。LINKAPPROOT仍只读身份信息，不是文件授权。固定根经realpath归一，逐级lstat禁止链接/junction、大小写/UNC/设备名/ADS/..逃逸；跨workspace rename、删除根本身拒绝。同安装跨启动根规则复用已存在launcher，不在此设计另一次迁移。

IDE数据/运行状态独立，不让不同客户端并发append同草图；读全局已发布资源可共享，写workspace限所属客户端，CLI packages/config变更和cache发布用服务共享所有权。已有资源不静默覆盖；临时下载用同根.part、stage解包完整成功后rename发布；取消只删本次owned临时文件。不向网页暴露任意“选择本地目录”路径写入，project导入的文件经bridge workspace落盘。

桥显式下载来源以以下已取证索引闭包为准，不猜测新增GitHub或Espressif CDN。该闭包只描述Mind+显式元数据，不代表CLI默认网络同源；下文另列主控已定位的Arduino内置URL，不能从字面存在自动推导允许范围或实际请求。URL不得有userinfo/fragment/本机地址/私网，redirect每跳仍须满足冻结的来源与路径规则，未证实的跳转拒绝而非泛开HTTPS。索引声明size/SHA可用时必须匹配；dev/ext ZIP目前只有URL构造证据，没有取包/完整性实证，首次实际下载来源和内容需另验，不能捏造SHA或称全部原板型ready。

### 固定 index URL、落盘路径与实际资源来源闭包

只读证据根为 `D:/CFZN/CFZN-IDE/.runtime/mindplus-web-backend-20261207/`。`compile-resource-join.json` SHA256=`6db77bb6612fb44f0ad7458045120813329280a6f69720aeeff6fbf062fff115`，其 `platforms/tools/libraries` 是精确URL/size/checksum/archiveFileName全表；本轮只读计算为 **17 core、37 tool identity（258个system记录）、226 library、关联unknown=0**。这是索引元数据join成功，不是归档下载验证/所有OS可用/CLI安装成功。IDE保留这张表及版本选择，Link不打包板版本catalog、不新建manifest服务。

|用途|真实URL及原件出处|固定本地位置（R=bridge根）|
|---|---|---|
|boardsURL/package index|`https://resource.mindplus.top/mindplus/package/package_mindplus_index.json`；resources/package--package_mindplus_index.json及.http.json（200，269160B）；SHA `ee348d3625650b884cabc6bc8c90ad9e41d78235d5f2124fea8f4eb449eacd1e`|CLI数据目录 `R/Arduino/package_mindplus_index.json`；IDE可在 `R/indexes/package_mindplus_index.json` 保留同字节副本，两者不同就不得假称已同步|
|原库index/fallback|`https://resource.mindplus.top/mindplus/arduino-libraries/library_index.json`；resources/arduino-libraries--library_index.json及.http.json（200，143203B）；SHA `23de10e08c9361b55a7fdf3725668301ed35f2dac089083edb4fa5620efdab06`|`R/Arduino/library_index.json`；网页116的fallback必须定向此处，而非旧Mind+或旧.15 manager数据目录|
|网页板/扩展目录|`https://resource.mindplus.top/mindplus/{upload,realtime}/{devices/dev.json,extensions/ext.json}`；join.inputs前4行及对应.http.json|`R/indexes/{upload,realtime}/{devices/dev.json,extensions/ext.json}`；用户已下载本地目录另存 `R/download/<mode>/<kind>/{dev.json,ext.json}`，不混淆线上总表与本地已下载状态|

原四份设备/扩展总表的所有boardsURL去重只有上表的package_mindplus_index.json。17个core与258个tool-system URL的origin全部为 **`https://resource.mindplus.top`**，且pathname均落在下列七个已观察目录（允许其后子目录）：

```text
/mindplus/package/esp32/
/mindplus/package/sandeepmistry/
/mindplus/package/esp8266/
/mindplus/package/esp32s3/
/mindplus/package/rp2040/
/mindplus/package/avr/
/mindplus/package/other-platform/
```

226个library URL全部为同origin `/mindplus/arduino-libraries/*.zip`，具体文件名/版本必须由IDE从已核index选定，不仅按名字猜包URL。平台/工具同样取join的确切url/size/checksum和适用host，37不是37个Windows归档，不能把258个system记录全部安装到本机。固定路径规则仅限制来源，不把17/37/226项变成Link内置版本清单。

可核对的具体例子（完整记录均在join）：Uno core `mindplus:avr@0.0.1` → `https://resource.mindplus.top/mindplus/package/avr/avr-0.0.1.zip`（2989528B，SHA256 `f5991fb9cc59e01c1e7b30a1135dad1e3132fc4a5338b05ac81110622a885fca`）；Windows工具 `mindplus:xtensa-esp32-elf-gcc@5.2.0` 的x86_64-mingw32 → `https://resource.mindplus.top/mindplus/package/esp32/xtensa-esp32-elf-gcc-5.2.0-win64.zip`（73478484B，SHA256 `b857c524946a55116fe5c009d47f0c19d624b4c10f5b066b6a78c703afdab40b`）；DFString1.0.0 → `https://resource.mindplus.top/mindplus/arduino-libraries/DFRobot_Mindplus_DFString-1.0.0.zip`（1303B，SHA256 `52585fd29cc6268ed3c340625cb363cb70d5209ab59fde0cdf6df9af62890cbd`）。这些是索引记录，不是本轮下载。

dev/ext单包URL仅允许原网页98模板：同origin `/mindplus/{upload,realtime}/{devices,extensions}/{dev|ext}-<author>-<id>@<version>.zip`，mode/kind/版本化ID由当前IDE资源选择给出、必须匹配所读目录，组件不可含路径分隔符、转义路径或控制字符。不因此开放同域任意path。目录main.js/config.json及filter/tags为IDE静态/浏览器资源来源，不需要本机下载就不要额外走桥。

IDE负责选择index/core/lib版本并发起明确动作；Link检查来源/路径/参数。CLI自身core/lib install也会联网：只限制桥的downloadFile不等于限制CLI内部网络；须在安装前校验所用索引来源及组件URL/checksum，固定config禁止客户端添加任意boardsURL、unsafe_install/daemon/代理env。未核来源的特定板型/自定义hook明确unsupported；不偷偷换成已有五profile或省略其库。

## 4. CLI最小限定与共享生命周期

`cmd`仅匹配随包原修改版CLI的固定真实路径/别名，归一为同一已锁EXE；不接受任意exe、PowerShell/cmd/Python或网页自带脚本。原CLI包含fast-compile/profile增强；不能用官方CLI能启动代替原参数兼容证明。IDE组织argv，Link做严格语法和路径验证，不要求Link重新承担设备代码生成。

首轮按已见网页116限定：

|操作|允许形式/约束|
|---|---|
|config add|`--config-file <固定yaml> config add board_manager.additional_urls <冻结indexURL>`|
|core update-index|固定config，禁止任意子命令/附加flags|
|core install|可选原--log；`package:arch@version`来自已核网页配置和可信索引|
|lib install|`name@version`来自当前资源声明及可信库索引，不能按同名官方库替代Mind+来源|
|compile|原`-v compile --profile tmp_profile -b ... --build-path ... [--fast-compile] [--libraries ...]* [--fqbn ...] <ino>`；文件/库/build-path均限所属workspace或已验证资源库|
|upload|原`-v upload -b ... -p ... (--input-file ... 或 --input-dir ...) [--fqbn ...]`；明确OS端口、自己成功编译输出，只接受一次互斥输入形式|

### 可冻结的精确 argv grammar（不做板版本映射）

令 `C=bridgeInfo.paths.config=R/Arduino/arduino-cli.yaml`，固定EXE为bridgeInfo.paths.cli（随包原修改版CLI经既有锁校验后的唯一真实文件）。`options`仅接受 `{cwd?:<所属workspace或R/Arduino>}`，不接受网页env/shell/stdio/detached；服务固定shell=false、隐藏窗口、受控env/stdio。每个以下引号内值占一个argv元素，顺序按网页116，不能接受其它全局flags/别名/未知参数、重复单值flag或在值位置偷偷传flag：

```text
config-add := ["--config-file",C,"config","add","board_manager.additional_urls",INDEX]
update-index := ["--config-file",C,"core","update-index"]
core-install := ["--log","--config-file",C,"core","install",CORE]
lib-install := ["--config-file",C,"lib","install",LIB]
compile := ["--config-file",C,"-v","compile","--profile","tmp_profile",
            "-b",BOARD,"--build-path",OUT]
           + ["--fast-compile"]?
           + (["--libraries",LIBDIR])*
           + ["--fqbn",FQBN]?
           + [INO]
upload := ["--config-file",C,"-v","upload","-b",BOARD,"-p",PORT]
          + (["--input-file",FILE] | ["--input-dir",DIR])
          + ["--fqbn",FQBN]?
```

INDEX只能是上表唯一boardsURL；不能借config-add改其它key。CORE必须为IDE解析后的精确 `package:architecture@version`，缺版本拒绝（原helper可省版本，本桥要求IDE先完成选择）；各段非空、无空白/路径分隔符/控制符，package与architecture用ASCII字母数字下划线短横线，version用字母数字点下划线加号短横线。LIB以最后一个@分割非空name和精确version，name允许合法库名称中的空格，但禁止斜杠、反斜杠、冒号、额外@及控制字符，版本同CORE；整个name@version仍单个argv元素。不能支持`lib install --zip-path/--git-url`、config任意set、daemon、exec、额外`--config-dir/--additional-urls/--build-property`等未证实选项。

**root镜像policy扩展接缝**：上述“唯一boardsURL/INDEX”指当前固定policy的初始值，不把原URL永久硬编码成不可扩展条件。来源与config validator应共用小型、随产品冻结的精确policy表；以后root可增加 `https://ide.xiaodaiyang.top/runtime-assets/mindplus/web/` 下已明确冻结的内容SHA路径及固定index形状，由root部署侧做URL重写，并保留原index、原bytes及来源provenance。当前未冻结具体镜像path，因此不开放此前缀或整个本站；浏览器不能自带新policy/任意源。此接缝只扩精确允许URL及INDEX候选，不能改变CLI grammar、路径归属与上传校验；Native不提供镜像/catalog/manifest服务。

BOARD/FQBN按原网页选择串传递，不映射到Link旧五profile。语法限非空ASCII板/菜单标识，禁止以-起始、路径分隔符/空白/控制符；FQBN前三段为package:arch:board，第四段若有则为逗号分隔的key=value菜单项，key不重复，标识字符限字母数字点下划线加号短横线。若BOARD为完整FQBN，必须与显式FQBN的目标前三段相同。此语法检查不证明板型/版本ready，精确平台/菜单/库选择仍由IDE目录与sketch.yaml负责。

OUT必须为本client本workspace的独立build目录；INO为该workspace的实际草图入口；LIBDIR只允许同workspace项目/bundle库或当前client已下载的资源libraries目录，重复路径拒绝。PORT由服务实际目录解析规范OS端口，不能仅相信client自述operation kind或VID/PID。原始cmd/args必须解析成上表之一后再取.15共享build/upload/prepare租约，无法分类就拒绝，不能让client说“compile”却执行upload。

固定config由IDE使用受控文件API组织，Link不按板catalog代写或选版本。其directories.data/downloads/user分别固定为 `R/Arduino`、`R/Arduino/staging`、`R/Arduino/user`，additional_urls仅上述INDEX，enable_unsafe_install=false，metrics.enabled=false；路径类key不可重定向旧Mind+、旧hardware根或外部目录。每次spawn前重新校验C及sketch.yaml的路径约束，禁止另一个config文件/命令行覆盖配置路径。core/lib安装前资源来源检查来自IDE已读索引而非Link内置板catalog；CLI自身默认更新/网络redirect实际会否访问表外来源尚未执行，不能因显式URL表同源就声称CLI网络已实测闭合，也不能为此猜开放额外域名。软件验收须将这点与桥downloadFile来源校验分别记录。

主控补充的有界静态证据：原 `tool/arduino-cli.exe`（既有锁SHA256 `71ae87ece65f9448a1a5fcd5db3ee321877548699124440765eaa6258716e425`）的二进制latin1字面量中存在：

|内置URL|原EXE字节偏移（latin1一字节对应一字符）|
|---|---:|
|`https://downloads.arduino.cc/packages/package_index.tar.bz2`|13778180|
|`https://downloads.arduino.cc/libraries/library_index.tar.bz2`|13780907|

这是主控对原CLI字节的静态观察，本分支仅记录该补充，未为此重复取证或执行CLI。**未运行、无实际GET证明**；不能把字符串存在当作该命令必然联网，也不能写成“CLI无官方URL/默认网络已闭合”。上述17core/37tool/226库的同源结论仍仅限Mind+显式索引元数据。是否允许这两个精确内置URL及如何处理CLI默认更新，交主控在冻结来源规则时明确；本备注不自行扩大桥下载allowlist、不下载官方索引、不增加板型目录或manifest服务。

### 上传必须绑定本实例本客户端成功compile的owned产物

Link在当前instance内成功compile的进程及输出close完成后，才对该client该workspace/OUT实际产生的普通输出文件建立内存快照：`{compileRequestKey,instanceId,clientId,workspaceId,board,fqbn,configSha256,outputs:[{relativePath,sizeBytes,sha256}]}`。逐级plain/归属校验，无symlink/junction；记录真实size及文件SHA，不仅记目录/CLI exit0。快照只服务当前内存请求，不形成持久BuildRecord、runtime catalog或manifest服务。

上传前必须在同一全局ownership租约下：确认对应compile为succeeded而非unknown/cancelled/failed，instance/client/workspace/目标board及FQBN完全一致；FILE必须精确属于该快照，DIR必须是该成功OUT且所需输出集合未增删/替换；重读全部将用于上传的文件，逐个size/SHA比对。必要时复制到本次owned临时输入以固定这些字节。config/影响依赖的工作文件在compile后变化则由IDE重编译并使旧快照不可用；对桥内已观察的config/core/lib变更，Link直接使旧内存快照失效，不自行发起重编译。不能指定其它client产物、历史同名bin/hex、任意下载固件URL或手填旧buildId代替这项校验。服务重启、client过期或快照被清理后必须unknown/不再授权旧输出；IDE重新明确编译后才能上传，不自动重发旧upload。

上传的“校验→可选owned复制→CLI启动→退出收口”全程持有**同一个lease**，桥内FS mutation必须与之互斥：writeFile/rename/unlink/rmdir/unzip/下载发布等不能在SHA复核后改写将上传的文件或替换其父目录，也不能只挡spawn而放行Command文件修改。相同OUT开始新compile时，在第一次可能改写输出之前先使该OUT旧成功快照失效；新compile失败/取消/unknown不得恢复旧快照。只读stat/read可继续，但不形成新的上传授权；其它client也不能经共享资源路径绕过这项互斥。

网页write sketch.yaml的platform/libraries_folders必须与所选可信资源和workspace吻合；固定CLI并不阻止恶意yaml/core recipe访问外部文件，所以受控入口要核yaml目录和可引用库范围。默认env仅必要系统变量、受控TEMP/TMP/PATH及固定config；拒shell/detached/stdio/env任意覆盖。上传/固件烧入本轮仅定义边界，未枚举任何端口或执行。

直接复用 .15 `HardwareOwnership`、SerialDirectory/manager、工具链manager相同实例：config/core/lib及解包发布走prepare型共享租约，compile走现build租约，upload走upload+目标端口预留并在await刷新前同步占用；不建独立互斥世界。目标被别人session占用就busy，IDE只关闭自己终端并等close后上传，不主动断其他client。纯下载可写独立临时文件；发布/CLI安装必须受共享占用保护。

**.15已知局限**：其runMindCommand等待child close，但Windows taskkill返回码未严格转为树确认，root已退出也可能跳过stop；shutdown强制4.5秒。这不足以直接承诺“取消后整树必已退出”。需在轻量adapter内给出明确确认失败/busy语义及关机等待修正，不能照搬原kill就放锁；这是具体生命周期门槛，不是要求恢复 .18 guardian/EngineHost体系。原handler `exit` 也不能作为完整确认依据。

具体关闭建议：service先置closing拒绝新桥及旧硬件执行，取消活动下载/CLI并等待流close及终止结果；正常停机给3秒grace+最多10秒强停确认及回调收口余量，Node和native监督者正常等待预算建议至少15秒，不能继续4.5秒process.exit或更短父进程强杀。不能确认时当前instance内操作记unknown/terminationConfirmed=false并保留同一ownership的busy，停机返回明确未确认而非成功；不得用taskkill exit0、父PID不存在或WS关闭冒充确认。**不建立持久占用记录或启动恢复协议**：重启丢失的句柄明确unknown，IDE不得复用旧成功假设、重发旧命令或继续依赖该结果上传；本轮不承诺跨重启树身份确认/自动恢复，也不将 .18 guardian/Host作为前置。现实例内取消确认的具体可证范围由有界软件验收报告说明。

## 5. 可兼容 transport 最小提案（待冻结）

保留现 .15 health/串口HTTP。新增前缀建议 `B=/api/v1/hardware/link/bridge`，HTTP `GET B/capabilities`、`POST B/clients {}`，首批仅两个WS：`B/command`、`B/child-process`；child-process保留原subprotocol child_process，Command无subprotocol。**本轮不开放download WS或其它transmit类型**，原网页98/116的下载继续走Command.downloadFile并等待完成；transmit下载helper仅作内部可复用实现。

capabilities/创建客户端响应的建议形状：

```ts
type Capabilities = {
 product:'ccraft-link';version:string;protocolVersion:1;instanceId:string;
 bridgeProtocolVersion:1;
 methods:{command:string[];childProcess:['spawn','kill']};
 limits:{controlBytes:4194304;fileBytes:16777216;downloadBytes:1073741824;
 zipExpandedBytes:2147483648;zipEntries:100000;logBytes:8388608;
 eventTextBytes:8192;eventPageBytes:60000;activeCli:1;clients:64;
 requestsPerClient:128;requestsGlobal:512;retentionMs:1800000;
 downloadIdleMs:300000;installMs:21600000;compileMs:600000;uploadMs:180000};
};
type Client = {clientId:string;clientToken:string;instanceId:string;idleTtlMs:1800000;nextRequestOrdinal:1}; // clientId为服务随机规范UUID；token为256bit随机，Origin绑定；新client高水位0
```

Command允许表精确为 `getPathInfo,reportVersion,bridgeInfo,readFile,writeFile,mkdir,readdir,access,exists,stat,unlink,rmdir,rename,downloadFile,unzip,operationStatus,cancelOperation`；childProcess表为spawn/kill。禁exec/proxyRequest/SSH/PTy/networkInterfaces/startAutoTest/dialog等其余方法。16MiB是普通fs文件上限，下载与ZIP另有上表预算，任一超限明确失败、保持旧成功版本，不静默截断或伪ready。4MiB控制帧预算可容纳网页512000字节数组按JSON最大约2MiB的块，1MiB不足故不采用。**单次writeFile content最多512000个数组元素或小字符串UTF-16单位**；数组每元素为0..255整数；字符串UTF8编码及累积append后实际文件总量也受16MiB限制。大文本遵循上文“完整UTF8编码后byte分块”，不得逐段编码代理对。客户端序列化分块append并使用requestKey/requestOrdinal；中文和JSON转义同样受4MiB整帧限额，超限由IDE继续细分，不能截断。

浏览器WS无法附常规Authorization header：每条WS首帧必须是有id的 `bridgeAuth {clientToken,instanceId}`，在3秒内认证成功才接收普通RPC；token不进URL。返回`{authenticated:true,clientId,instanceId,bridgeProtocolVersion:1,highwater,nextRequestOrdinal}`（next=highwater+1）后IDE transport才向原API触发open，再进行getPathInfo/reportVersion/bridgeInfo。其后沿原JSONRPC信封；每条消息最多4MiB，二进制文件用原byte数组/分块并遵守16MiB总文件限额。非法JSON/未知方法/越权路径返回`error:{code,message}`（code为受控ASCII、message<=512 UTF8 B，不含stack/凭据），不执行任意方法遍历导出对象；IDE兼容层将其转换为拒绝Promise。全部对象未知字段拒绝。控制id为非负安全整数、clientId/operationId/instanceId为规范UUID，requestKey必须为下文clientId:ordinal规范组合，requestOrdinal/highwater为安全整数且新执行ordinal>=1，路径字符串<=1024 UTF8 B，cmd/argv单项<=4096 B、argv<=256项，总Windows命令行按实际UTF16序列化另限32767字符以内，不能只按JSON字节估计。

新增只读Command `bridgeInfo` 建议返回：

```ts
{
 product:'ccraft-link',version:string,bridgeProtocolVersion:1,instanceId:string,
 paths:{root:string,download:string,indexes:string,arduino:string,config:string,work:string,cache:string,cli:string}
}
```

这些路径是服务返回值，不是请求可改配置。IDE把原web17/99的路径管理入口指向此表；不把原getPathInfo.HOMEDIR改成合成home。reportVersion真实CCraft版本及bridgeProtocolVersion共同判能力，原2.0.7仅保留为upstream provenance，不能参与产品身份冒充。握手不触发下载/CLI安装/扫描串口。

`bridgeInfo.paths.work`精确返回当前已认证client私有的 `R/work/<clientId>`，不是全局R/work；IDE可在其下用现mkdir创建UUID workspaceId目录，路径前缀即owner绑定，不新增createWorkspace方法。bridgeInfo中其它全局根路径只是受控路径信息，不因此授予本client对其它client目录的写权。

### 有副作用请求与进程/下载对账

保留原spawn参数结构和通知名，但新建副作用操作（spawn、writeFile含append、mkdir、unlink、rmdir、rename、downloadFile、unzip）改为有id请求，并在信封增加 `requestKey:<clientId>:<ordinal十进制>,requestOrdinal:<正安全整数>`。**这是新transport扩展，不是原ABI现有字段**。clientId来自POST clients，由服务绑定token/Origin/instance，不能由请求认领。requestOrdinal保留为独立数值字段；服务要求requestKey严格等于 `client.clientId + ':' + String(requestOrdinal)`，ordinal十进制无前导0/正号/空白，1..Number.MAX_SAFE_INTEGER。错误组合在执行/分配前拒绝。无需另加请求UUID、HMAC或UUID墓碑。同client两WS共享唯一highwater，初值0，IDE统一调度ordinal，不按socket分别计数。每条保留记录绑定instance/client/ordinal/规范key及 `SHA256(canonical({method,params}))`；RPC id仅用于本次响应，不进入执行身份。原argv解析区分安装/编译/上传，但均走spawn这类新执行序号。

先校验规范key与当前client/ordinal一致，再查保留记录：同ordinal/key/digest返回或等待原结果，冲突返回REQUEST_CONFLICT。记录已淘汰且ordinal<=highwater，一律返回未知/RESULT_EVICTED，绝不重新执行。旧key不能搭配更高ordinal，因为其十进制后缀与字段不一致，结构校验即拒绝，无需保存所有旧key。新操作只接受 `ordinal===highwater+1`，跳号返回ORDINAL_GAP；完成输入/身份/容量/共享所有权同步预检后，在**首次副作用和第一次await之前**在两WS共享的同一同步临界段原子预留记录并递增highwater。预检拒绝不消耗ordinal；已受理后的IO/工具失败消耗该序号并留终态，高水位不回退。安全整数耗尽拒绝新执行，不回绕。

每个child-process WS只容纳一个操作，spawn响应为`{operationId,state:'accepted'}`，不代表退出。Command.downloadFile继续等真正写完/校验/发布后才以result:null完成；unzip/writeFile/mkdir成功也保持result:null。内部若复用流式helper，应等待end及finished后再完成Command响应。丢响应时只能用原ordinal+规范key对账，不能换新ordinal/key伪装重试。新ordinal及对应key表示用户新的明确动作，IDE不得为自动重试生成它。取消/kill只幂等控制原操作，不创建新操作记录、不推进highwater；只读调用同样不消耗ordinal。即使结果容量已满，status/cancel仍可调用；不把它们排在等待执行slot的队列里。

原通知名/params保持：stdoutData/string、stderrData/string、error/string、exit/number|null，progress/number、end/无params；新信封加`operationId`和单调`sequence`以便重连对账。Command提供 `operationStatus {requestKey,requestOrdinal,afterSequence}` 和 `cancelOperation {requestKey,requestOrdinal}`，仅当前client自己的操作可查/取消。afterSequence初次0，为包含式下一个cursor；未来cursor拒绝、历史被裁剪truncated=true。两个方法均有id、不创建新操作槽、不推进highwater；cancel响应为同一状态对象，不承诺即时退出。完整状态形状为：

```ts
{
 requestKey:string,requestOrdinal:number,highwater:number,operationId:string|null,state:'accepted'|'running'|'cancelling'|'succeeded'|'failed'|'cancelled'|'unknown',
 exitCode:number|null,cancelled:boolean,terminationConfirmed:boolean|null,
 result:unknown|null,error:{code:string,message:string}|null,
 events:{sequence:number,method:string,params?:unknown}[],nextSequence:number,truncated:boolean
}
```

result只允许对应方法表的成功类型，进程/Command下载为null；不能任意JSON对象代替成功回执。首批events.method只允许stdoutData/stderrData/error/exit四种原通知，另允许Command下载的progress作为可选状态事件；**end不作为本轮公共WS完成判据**。string文本按<=8192 UTF8 B分段，progress为0..100整数，exit为有符号32位整数或null；eventPageBytes按各事件JSON UTF8长度之和<=60000、每次最多512项。stdout/stderr必须按UTF8 decoder分块。已知活动则exitCode/result/error均null；终态只有完成确认后succeeded（进程exitCode=0，下载/文件操作exitCode=null）。kill原params.signal只允许SIGINT，映射同scope cancel；下载取消用Command.cancelOperation，不公开stopDownload。正常非进程操作terminationConfirmed用于表示相关流/写入确已收口，不暗指有进程树。

分页定值：已知记录的 `firstRetained` 为当前仍保留最早sequence（没有剩余事件时取已知tail）；`afterSequence>tail` 作为未来cursor拒绝。有事件返回时 `nextSequence=最后返回sequence+1`；空页时 `nextSequence=max(afterSequence,firstRetained)`；`truncated=(afterSequence<firstRetained)`。因此tail空页不会倒退cursor，不能将空页一律写成firstRetained。

缺失/已淘汰记录没有可证明的事件历史，固定返回 `state:'unknown',operationId:null,cancelled:false,terminationConfirmed:null,exitCode:null,result:null,error:null,events:[],nextSequence:afterSequence,truncated:false`，同时回显规范requestKey/requestOrdinal及当前highwater。无记录时不套用已知tail/firstRetained判断，也不伪造“已截断”或失败/取消原因。unknown不是“确定没运行”，IDE不得自动重试上传；对于旧ordinal的缺失结果只对账，不能重新执行。

有界日志8MiB、每页事件JSON预算60000 B。**128每client/512全局指当前保留的副作用结果+活动记录数，不是30分钟累计调用次数**；readFile/stat/exists/目录读取/握手/operationStatus等只读和取消轮询都不计入。终态结果最多保留30分钟，也可因容量压力按终态完成时间最早优先提前淘汰；只有终态且terminationConfirmed=true的记录可淘汰，活动/cancelling/unknown/未确认记录绝不逐出，相关busy不释放。淘汰记录/日志后仍保留每client一个highwater标量，旧ordinal只能unknown不能执行，避免反复compile或分块写满128后被迫锁死30分钟。若128或512已全被不可淘汰记录占满，则返回busy且不消耗新ordinal。

成功compile终态记录因TTL或容量淘汰、或其client失效时，对应内存输出授权map必须同步失效，不能另留无界成果授权；磁盘输出即使仍在，也不能凭路径/文件存在重新认领上传权限，须当前client重新明确编译。

highwater只保存在当前instance该client内存中，client失效后旧token不再有任何执行权；新client不能认领旧记录/重用旧产物。auth可返回当前highwater以便IDE对账，不意味着可把未决旧请求当新动作发nextOrdinal。close/error由IDE输出unknown并重连查询，**绝不合成exit0**。断连自动取消按socket归属而非client全体：Process WS只请求取消该socket绑定的单个operation；Command WS只请求取消由该socket发起且仍活动的下载流/FS操作，不能顺带取消同client另一条仍正常连接的Process任务或另一条Command任务。owner socket与client身份分别记录；显式cancelOperation仍按当前client授权定位指定key，不因此扩大断连scope。取消后继续保留同一个ownership租约直到子进程/流关闭确认。exit通知仅在终止确认后发送一次；取消对应非成功终态（若exit null，IDE明确reject，不能沿原`if(code)`将null当成功）。Command下载只有流闭合、校验/原子发布成功才完成RPC/result:null；cancel/error reject。

socket重连不得自动重放spawn/upload；服务instance变更使旧token失效，旧句柄/请求状态一律unknown，IDE保留未知提示并阻止依赖旧结果继续危险操作，不凭旧PID或断连判成功。本轮只用当前instance内request/process/stream/status，不建立持久Job/跨realm恢复、runtime catalog/manifest服务，也不增加EngineHost Work、BuildRecord或Python运行域。既有文件/SDK目录持久化与“任务状态持久化”是两回事，前者仍由IDE通过受控文件/CLI组织。

## 6. 可复用文件、最小改动与冻结门槛

Link已有 .15 `mind-link-adapter.cjs` 的downloadMindFile、unzipMindFile、runMindCommand可作为复用接缝；不执行原main/startListen，也不通过import command总模块拉起serialport/pty/SSH。原fs/command方法选择性导入时先经过统一路径/方法/参数验证，unzip在原函数调用前加ZIP预检/stage；未经预检不允许原AdmZip全量覆盖。保留原模块字节、许可和UPSTREAM源SHA，新增受控外壳而非改vendor原件。

最小职责：IDE外部transport+path helper+CLI组织；Link一个bridge路由/WS适配器、受控fs/path、受控来源下载/ZIP外壳、指定CLI进程和共享ownership接线。不得修改VM源码/打包VM补丁，不加入设备固定B2 profile或重引擎服务。实际.15 payload的4.5秒停机/取消确认不足须明确处理，不拿.18现成生命周期假装旧基线已经具备。

主控冻结前须定：两个WS路径/认证、bridgeInfo与版本握手、requestKey/operationStatus扩展、文件/ZIP/日志限额、实际允许URL/index清单、CLI允许argv及yaml路径限制、unknown/取消/重连语义、资源发布与旧接口共享租约。首轮软件验收用固定假CLI/假网络流/隔离文件，覆盖原wire的null/false、分块写、中文日志跨chunk、半包/失败/取消、ZIP逃逸、路径链接、进程根退出而子树仍活、丢响应不重放。**本轮未运行这些测试，也未证明任一真实编译/上传/设备结果。**

## 7. 明确未知项

1. 原stat、Dirent.path及Error对象跨Node版本的实际wire差异，只静态核过源码；所需字段和调用方使用位置须定点比对，不能全按Node对象原样暴露。
2. 当前各板dev/ext ZIP实际清单、所有boardsURL及库索引组件下载来源尚未闭合；报告47个自有库引用不能因同名就替换官方库。
3. 自定义willCompile/didCompile/willUpload/didUpload/upload可能请求本轮CLI表外方法或工具；未审定的具体hook返回明确unsupported，不能声称全原网页板型可编译。
4. .15取消/父退出后的真实进程树确认、Windows深路径、原CLI fast-compile参数在此受控workspace的运行结果待有界软件验收；不因原模块存在就认定已通过。
5. 原web115异常close误发0、原RPC false→null、stream下载早返回均是已定位兼容陷阱；新transport须显式处理，不能将这些缺陷变成成功判据。
