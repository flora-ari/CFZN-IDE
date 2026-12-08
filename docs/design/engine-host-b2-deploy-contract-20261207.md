# 原 Mind+ B2 烧录适配契约（2026-12-07，批准实施）

主控批准原 Link 架构、开发、测试分支按下附完整提案实施。原提案为 47003 B，SHA256 4636c418d2b2ff0d32261ae018b4d912aec92df0be8939d038ab867948318736；内部评审 72837bda523690fd5f6455a2b7d79cb4be68605a981b92d737a9e5639c96743a 用于内部接缝检查，以本契约和下附定稿为准。

## 主控决定

1. 独立 /api/v1/hardware/engine/deploy/v1，沿已成功且同一活 B2 客户端所属作业授权，不改旧 v1/v2 闭合 DTO，不凭历史 UUID 认领，不将 B2 成果交给旧 uploads。
2. 固定原 Uno、FireBeetle ESP32-E 配方、原工具和完整产物身份；工具资源复用已发布不可变 units。端口来自本次实际目录观察，不按 USB 芯片猜板型。目标独占、其它端口稳定 RX 可保留；不关闭其他拥有者。
3. 三 realm 共用一个 RecoveryCoordinator、HardwareOwnership、全局容量、恢复围栏与原生私有停止。保留四字段 OperatorJob，部署使用独立目标端口租约。
4. 30 秒 observation 在授权请求首次校验端口选择时核有效性，该检查须先于昂贵的异步产物或资源核验；处理耗时不能单独令已验证 observation 过期。5 分钟 grant 仅在首次持久受理前核验。受理后源凭据过期、响应断开、复制耗时不得重放或剥夺查询取消入口；launch 仍在同一租约下刷新目录。
5. deviceMayBeModified 在可能启动写工具前持久置 true；恢复只确认/围栏，不重放。正常与取消均待整树和落盘确认再放锁，失败保持源成果信息。
6. 本次软件验收只使用假端口、假时钟和自有受控工具/guardian。不得枚举或打开实体串口、运行真实 avrdude/esptool、复位或覆盖用户固件。实际物理烧录尚未经验证，不能写作通过。
7. 保留正式 .17 安装包和 source-freeze；本轮在开发树实施，主控验收后再统一构建候选和发布。旧 QA 目录不是前置条件，使用项目 .runtime/qa/<task>，必要短路径仅 D:/CCraft-QA/<task>。
8. 网页后续接入仍遵守用户一键上传的正常流程；此内部授权不要求新增用户配置确认弹窗。网页导入/切页/保存不自动执行或准备资源。

## 冻结原提案全文

# B2 Uno / FireBeetleE 部署适配提案

2026-12-07。**仅设计输入，待 Link 主控和 IDE 主控统一冻结；0.1.7 不具备本文部署 API。** 本轮只读已有原 ASAR 模块、原 SDK 文件、PE 导入表、先前 QA 产物和现有宿主源码；未运行原工具/应用/编译器，未下载、启动服务、枚举/打开串口、复位或刷写。新增物仅本文及静态证据脚本/JSON，不更改 0.1.7 freeze、运行代码和闭合的 v1/v2 Work/Job schema。

## 1. 推荐范围与事实边界

第一版仅接收当前实例、当前有效 v2 客户端自己完成的 **B2 成功构建**，对原 Uno R3 与 FireBeetleEsp32E 提供独立部署 namespace。工具、参数、资源、偏移全部由服务器固定配方决定；网页只选择既有构建和明确 OS 端口。编译结果继续用真实 BuildRecord/ArtifactStore，不构造 legacyBuildId，不将任意文件、URL 或调用方产物字节送入烧录器。

原代码静态调用链已确认：541 Uno R3 → 53 `compileArduino` → `burnToBoard(product.choosedSerial,buildHex)`；553 FireBeetleE → 95 → `burnToBoard(product.choosedSerial,buildBin)`。B2 编译的宏、variant、core.a 与原快速缓存配方保持现状；部署不重新生成源文件、不重编译、不把标准 Uno/现代 ESP32 core 的配方替换进来。

**已观察**：下述源码字节、参数模板、工具/数据 SHA、现有宿主授权边界。**推导/提议**：受控 argv 实例化、独立授权与租约设计。**未知**：原烧录器在真实设备上的握手/复位/驱动兼容、物理板是否正确、真实刷写结果。本轮不能把静态配方或已有编译 PASS 当作部署 PASS。

证据：[有界 JSON](evidence/mindplus-b2-deploy-static-20261207.json)、[只读采集脚本](evidence/mindplus-b2-deploy-static-20261207.cjs)、[原编译调用证据](evidence/mindplus-cpp-b2-invocation-20261207.json)。控制面依据：[主控只读复核](mindplus-b2-deploy-control-review-20261207.md)、[开发内部接缝评审](mindplus-b2-deploy-internal-review-20261207.md)。后者“新realm自身client”的初步表述以本文不新增principal、仅签发scoped credential的具体容量模型为准。原 SDK 来源与许可声明沿用已发布单位的 `licenseProvenance`，不添加推测性许可审批条件。

## 2. 原件身份与精确片段

原 `D:/Mind+/resources/app.asar` SHA256：`48c783ff8b907f98728179b9abf8311b5e4d05db7a570165101147f9b0ee1f59`。成员 `dist/chunks/d499c0b3eabcd3c5bbad.chunk.js` 60021929 B，SHA `8474711b476369ea3b3ceec5e51df9f40930b88b40704f48632a22d50c2cb213`。本轮读取此前隔离原件并核对模块 SHA，没有执行 webpack factory。

|原方法|chunk UTF-16 左闭右开范围|方法原文 SHA256|
|---|---|---|
|53 burnToBoard|5195855–5197655|`68a0e3d6fad5c8a26e57f073045f651218242770425cad17b98758773f156dc5`|
|95 checkingFont|5844690–5848763|`6e0c5c113784c473b5c90fea4d991212824fb8cdf597450701822c4dce90bd0a`|
|95 burnToBoard|5856479–5864555|`f84db56abf19894ce890a82b6c44245eccab449534b72b0a88e7fd12e05aa990`|
|541 sendBurnMsg|16032729–16033230|`96e460e77d22acaa98cbb6fd8437038ca11b2c013a91d9a34e0cdeee1be70a52`|
|553 sendBurnMsg|16181805–16182306|`d7eeca678abcd7d8390aea542e386de71d39162a08b400c06ff572469cc675a7`|

模块 53 SHA `3ba61ecea3d2c90c244d9b1fbd4fafb788ac5a20766fb3db8ad66bcf4ba94817`；95 SHA `08df88348cdb474510b9cff26518b60cf47b5e3f0bda017e49258fe9dbe7dd4b`。UTF-16 范围不是 ASAR 字节偏移；JSON 同时保留模块的 ASAR 绝对字节起点。构造器的 FireBeetleE Windows baud=921600、esptoolPath 和分区生成模板保留在对应完整原模块中。

## 3. 固定部署 argv 与资源

令 `A` 为当前可信已校验视图的 `Arduino`；`H/B/P` 为部署作业自有目录内、从已验证 ArtifactStore 复制后再核 SHA 的 HEX/BIN/partition 快照；`PORT` 为用户明确选择且重新枚举验证的规范 OS 端口。以下每行/引号内值是一个 argv 元素，路径无需再嵌套 shell 引号。使用绝对实际 `.exe` 路径；原源码 Windows spawn 省略 avrdude 扩展名，显式 `.exe` 是受控定位适配。

### Uno R3

固定 EXE：`A/hardware/tools/avr/bin/avrdude.exe`。

```json
["-C<A>/hardware/tools/avr/etc/avrdude.conf", "-v", "-patmega328p", "-carduino", "-P<PORT>", "-b115200", "-D", "-Uflash:w:<H>:i"]
```

`-C...`、`-P...`、`-b...`、`-Uflash:w:...:i` 各自保持原代码单元素拼接。Nano baud 分支不适用于 module541 的 `arduinounor3`。不添加 `-F`、`-V`、`-e`，不写 EEPROM、fuse 或 bootloader；没有显式 offset，因为 HEX 自带地址。此流程要求设备已有可通信的 Arduino/STK500 bootloader；不提供修复 bootloader 功能。avrdude 原默认行为及退出码参与工具结果判定，未实测时不声称硬件读回验证已通过。

输入仅取该 BuildRecord 唯一 HEX；ELF 也必须保持完整身份并通过复核，但不作为 flash 输入。可新增只读严格 HEX 解码：必须含至少一条非空 type00 data；校验 checksum、唯一末尾EOF、type02/04扩展地址的长度与无溢出计算，每个实际data字节地址都在 `[0,0x7e00)`，拒重复/重叠、越界、格式不支持的record。type03/05若出现只可按规范校验长度并忽略其执行入口信息，不把它们当data或烧录偏移。ATmega328P总flash为32KiB，原Uno应用上限32256B、bootloader保留区 `[0x7e00,0x8000)` 不可写；EEP、fuse、lock、bootloader均不在输入角色中。不以文本文件大小代替地址检查。不符合原范围明确拒绝，不能改写 HEX。已有 ArtifactStore 的 HEX 检查仅验证行格式/checksum/EOF，尚不能代替地址范围检查。

### FireBeetleEsp32E

固定 EXE：`A/hardware/tools/mpython/esptool.exe`。原 `toolsPath=.../xtensa-esp32-elf`、`../esptool.exe`；受控解析得到此绝对路径。端口按 Windows 原分支转为规范大写 COM 名；baud 固定 921600。

```json
["--chip","esp32","--port","<PORT>","--baud","921600",
 "--before","default_reset","--after","hard_reset","write_flash","-z",
 "--flash_mode","dio","--flash_freq","80m","--flash_size","detect",
 "0xe000","<A>/hardware/dfrobot/mpython/tools/partitions/boot_app0.bin",
 "0x1000","<A>/hardware/dfrobot/mpython/tools/sdk/bin/bootloader_dio_80m.bin",
 "0x10000","<B>","0x8000","<P>"]
```

保持原四对 offset/file 顺序，不能按数值重排。仅接收原 profile `mp1-dfrobot-mpython-fireBeetleEsp32E`、FQBN `dfrobot:mpython:fireBeetleEsp32E:FlashMode=dio,FlashFreq=80,UploadSpeed=921600,DebugLevel=none`。不提供 erase_flash、SPIFFS 写入或自定义地址。原 `checkingFont` 对这个精确 name 直接令 flag=true 并返回，故 **没有 `read_flash 0x400000`、没有附加 `0x400000` 字库写入**。这不能推广到原 module95 的其他板型。

`P` 必须取同一记录的唯一 partition 产物，不用生成目录中的当前文件，也不用 Firmata 的预置分区。原 module95 用 `gen_esp32part -q .../default.csv .../dfrobot.ino.partitions.bin`；B2 既有编译实证生成的 partition 3072 B，SHA `efba4421982bd177695a2e2091828fe3b6aa42076be3844a84f0fb08085cead4`。固定配方要求该 exact SHA/size；后续允许其它布局必须发布新部署 plan，不能客户端换 CSV。静态解析内容：

|分区|offset|size|
|---|---:|---:|
|nvs|0x9000|0x5000|
|otadata|0xe000|0x2000|
|app0|0x10000|0x140000|
|app1|0x150000|0x140000|
|spiffs|0x290000|0x170000|

BIN 除当前 ESP32 image magic/segment 检查外，应在受理前确认非空且最大长度不越过 app0 的 `0x140000`；对固定partition逐项核type/subtype/offset/size/flags/无重叠，所有分区上界在4MiB `[0,0x400000)` 内，不能仅看0x50aa magic。四个写入段不得重叠：bootloader `[0x1000,0x4c00)`、partition `[0x8000,0x8c00)`、boot_app0 `[0xe000,0x10000)`、应用 `[0x10000,0x10000+BIN长度)`。资源长度/偏移全部固定。ELF 必须为该记录的 ELF32 little-endian Xtensa(machine94)，完整校验但不送入写入 argv。无需在部署阶段运行 gcc、gen_esp32part 或 elf2image。

### 精确静态资源身份

以下 10 项均与当前已发布 unit 的 path/size/SHA 完全一致；JSON 保留全长摘要和 PE 信息。

|文件（A 下相对路径）|B|SHA256|现有单位|
|---|---:|---|---|
|hardware/tools/avr/bin/avrdude.exe|562176|`f27fbb936cf932bfa7f7366243221087f33ff43604085c256ba6b15822281890`|tool-avr-shipped|
|hardware/tools/avr/etc/avrdude.conf|522923|`82d16ba34f7d857329019ae06d4466ca238208c024a8902145368d022280ed4b`|tool-avr-shipped|
|hardware/tools/avr/bin/libusb0.dll|67680|`00caca07869b19d10b370552ac7cc2f6f2ee246fc15db11650f6cd3f4ef9b666`|tool-avr-shipped|
|hardware/tools/avr/bin/libiconv-2.dll|978432|`cb016e794d3311c71f21d87803e10a0e1133995f62a485eb37b321cd9b9e1087`|tool-avr-shipped|
|hardware/tools/avr/bin/libwinpthread-1.dll|51694|`13dcd56189d81dc660d0488bc4d9eda5ee0cca7a62c08bd2147d8e2a308e2044`|tool-avr-shipped|
|hardware/tools/mpython/esptool.exe|1517023|`3b4d836c29e3988247bc7c985741daa901cf0924260a508b51bde25c90e35658`|tool-mpython-shipped|
|hardware/tools/mpython/esptool.exe.manifest|1030|`4a5b22342c9706f495434c1095492c9655df6840f0b78b3dc840cd1b8ddd79d5`|tool-mpython-shipped|
|hardware/dfrobot/mpython/tools/partitions/boot_app0.bin|8192|`f94c5d786a7a8fab06ac5d10e33bf37711a6697636dc037559ea19cc410a17f0`|platform-mpython-shipped|
|hardware/dfrobot/mpython/tools/sdk/bin/bootloader_dio_80m.bin|15360|`cd51ef341ac824ceaf25d9ce39d6a6c4822cbdcb826f279a7851d76b80bd29dd`|platform-mpython-shipped|
|hardware/dfrobot/mpython/tools/partitions/default.csv|268|`5ad5d23f815baebd84c63a0e482220f1dd2560fdb634d84a37aaf46e9f8db03d`|platform-mpython-shipped|

avrdude PE32/i386 的普通导入表包含 `libusb0.dll` 和 Windows 系统 DLL；libusb0 普通导入均为系统 DLL。libiconv/libwinpthread 记录为同目录现有辅助文件，**未被本轮导入表证明是 avrdude 必需项**。esptool 同为 PE32/i386，普通导入为 KERNEL32/ADVAPI32/WS2_32。普通导入不能证明动态加载或单文件封装运行依赖的完整闭包，语义工具版本未从本轮静态证据确定。

最小逻辑部署闭包：Uno=avrdude/config/所需运行依赖+记录HEX；FB=esptool及其运行依赖+固定两份boot资源+记录BIN/partition。**首版物理实现复用已有完整已校验 tool-avr-shipped 或 tool-mpython-shipped，加 FB platform-mpython-shipped 的原布局**，不凭导入表冒然拆工具包；不用新增下载，不需要 optional DFString/SimpleList 对象来烧录。其完整 build closure 的身份仍绑定记录并重核，不因部署不链接这些库而忽略来源身份。默认 CSV 仅是布局来源证据，不在部署时生成产物。以后若缩小资源单位，须新单位 identity 和独立假工具/真实工具启动验证，不能偷改旧单位内容。

### adapterPlan 的规范哈希输入与无环顺序

建议 `engine-deploy-recipes.json` 仅存原始固定数据：schemaVersion、两个recipeId、sourceEntry（module/method/原SHA/范围）、原argv模板及允许占位符、10项文件的unitId/logicalPath/size/SHA/角色、HEX/partition/flash边界。其内容不包含当前B2 profileIdentity、hostManifest、catalog或任何派生adapterPlanSha256。部署运行时配置不能回写此文件。

`rawRecipeFileSha256 = SHA256(该只读JSON文件的完整原始字节)`，不对文件原文重新排版；读者先验证它在可信host manifest中的该文件SHA。再从已通过当前B2 catalog/host锁的固定profile生成如下**精确**对象，无额外字段：

```ts
type AdapterPlanHashInput = {
  schemaVersion: 1;
  kind: 'ccraft-b2-deploy-adapter-plan';
  rawRecipeFileSha256: SHA256;
  recipeId: 'mp-uno-avrdude-deploy-v1' | 'mp-firebeetle-e-esptool-deploy-v1';
  runtimeId: 'mindplus-arduino-builder-win-x86-v1';
  runtimeVersion: '1.0.0';
  resourceManifestSha256: SHA256; // 当前B2 runtime公开资源/host manifest身份
  profileId: ProfileId;
  profileIdentitySha256: SHA256;
  resourcePlanSha256: SHA256; // 当前B2固定base plan
  hostRecipeId: 'mp-uno-fast-cache-v1' | 'mp-firebeetle-e-fast-cache-v1';
  units: { id: string; manifestSha256: SHA256 }[]; // 精确profile.baseUnits集合，按id的UTF8字节升序
};
```

`adapterPlanSha256 = SHA256(Buffer.from(S.canonical(input),'utf8'))`，复用当前 `engine-schema.cjs` canonical：对象key按UTF8字节排序、数组保持已规定顺序、JSON数字和字符串编码、无BOM/空白/末尾换行。units去重且必须等于该固定baseUnits；使用已锁catalog的unit manifest摘要，不hash URL文本或本机绝对路径。没有声明/准备的可选库不进入profile层adapterPlan；本次全部依赖及resolvedClosure仍单独进入授权binding/受理submission摘要，不能因此略过记录闭包校验。

构建顺序严格为：冻结raw配方/源码与资源单位 → 生成hostManifest → 生成B2 profile/basePlan身份 → 运行时验证后在内存派生adapterPlan → 返回capabilities/绑定授权。**派生input/adapterPlan值不写回被hostManifest收集的任何文件、不写入其输入catalog/profile字段**，从而没有host→profile→adapter→host哈希环。新版本若改变代码使host/profile身份变化，派生adapter也变化，旧授权/旧记录依本文策略拒绝并重编译。部署capabilities的两个profile分别计算自己的input，不以数组位置或近似板名代替recipe对应关系。

## 4. 当前记录与授权缺口

现 `ArtifactStore.commit/verify` 已提供 `issuer=engine-v2`、jobId/instanceId、runtime/profile/resource/plan/input/submission/resolvedClosure、源及依赖和产物全 SHA，`legacyBuildId=null`。文件存储以 UUID 命名、禁止路径链上链接；verify 会重读全部产物和格式。**record 没有 client owner 字段，也不是签名授权凭据**。仅 `B2Host.jobs` 中成功作业的 `record.client.hash` 与 `requireJob(client,id)` 能证明当前客户端归属。

因此第一版不支持服务重启、v2 token 失效/丢失、job 被清理后重新认领磁盘记录。返回明确 `DEPLOY_BUILD_AUTHORITY_EXPIRED`，要求在当前实例重新编译。第一版不增加本机历史记录认领功能；若将来需要，另行设计显式本机授权流程。知道 UUID、读取旧 request.json/tokenHash、获得相同 Origin 或新 token 都不能绕过归属校验。

## 5. 建议独立 wire（待主控冻结）

基址 `D=/api/v1/hardware/engine/deploy/v1`；不更改 `/engine/v1`、`/engine/v2` 任何闭合 schema，不新增 v1 runtime，不伪造旧 `/builds`/`uploads`。新 namespace 使用严格字段、拒重复 JSON key/未知字段、UUID/64hex/整数校验；控制 body 上限65536 B，`Cache-Control:no-store`，复用精确 allowed Origin + loopback Host/PNA/CORS 校验。不得用 * Origin；任何 token 禁止出现在 URL/日志/本机 operator 状态。

|路由|认证|语义|
|---|---|---|
|GET D/capabilities|与现 capabilities 相同的 Origin/Host 校验|只读发现 schema1、product/protocol/instance、两个固定 deploy profile、adapterPlanSha256、requiredArtifactKinds、state/reason、policy；不执行工具、不联网|
|GET D/ports|当前 v2 X-CCraft-Engine-Token|复用服务受控过滤设备目录；底层仍是实际 SerialPort.list，返回当前 OS port observation；不打开端口|
|POST D/authorizations|当前 v2 X-CCraft-Engine-Token|验证本客户端成功 job→record，签发绑定一请求/一端口/一记录的短期部署令牌；不启工具/不预留端口|
|POST D/jobs|X-CCraft-Deploy-Token|只接受该授权绑定请求，原子领取全局部署租约并持久受理；202 返回独立 DeployJob|
|GET D/requests/:requestId|X-CCraft-Deploy-Token|丢失受理响应后查询；不重新执行|
|GET D/jobs/:id?afterLog=N|X-CCraft-Deploy-Token|状态+原 EngineLog 有界分页，只允许这个 query|
|POST D/jobs/:id/cancel body={}|X-CCraft-Deploy-Token|取消自己部署；先返回 cancelling，实际树确认后才 cancelled|

所有受控路由均不接受 executable、args、flags、baud、offset、文件 path/URL、固件字节、legacyBuildId。这里 `port.path` 是明确 OS 串口名称，不是通用文件路径。

`GET ports` 响应严格为 `{instanceId,observationId,observedAt,expiresAt,ports}`；observationId 为服务随机 UUID、有效30秒并绑定 v2 client hash/Origin/instance。**30秒只在 POST authorizations 校验用户选择时检查**；签发grant即把所选规范path和授权metadata存入私有绑定，不要求这份用户observation在 POST jobs、复制资源或launch时仍有效。`ports` 每项 `{path,label,pnpId,serialNumber,vid,pid}`，元数据无则 null；最多512项。Windows 规范 `COM[1-9][0-9]{0,4}`（禁止前导0）；工具始终 argv 单元素传规范 `COMn`，不接受任意设备路径、UNC、NUL 或用户添加前缀。观察缓存只用于绑定用户看到的端口，部署启动前仍实际刷新。设备元数据不能证明板型，不依据 CP210x/CH340 切 profile，也不能完全识别同型号拔插替换；界面必须显示用户明确所选板型和 COM，用户点击部署才发授权请求。

授权请求闭合形状：

```json
{
  "requestId":"<未来部署请求 UUID>",
  "instanceId":"<当前 Link UUID>",
  "buildJobId":"<成功 v2 job UUID>",
  "buildRecordId":"<该 job 返回的 UUID>",
  "expected":{
    "runtimeId":"mindplus-arduino-builder-win-x86-v1",
    "runtimeVersion":"1.0.0",
    "profileId":"<原 Uno 或 FireBeetleE profile>",
    "profileIdentitySha256":"<64hex>",
    "resourceManifestSha256":"<64hex>",
    "resourcePlanSha256":"<64hex>",
    "inputSha256":"<64hex>",
    "artifacts":[{"id":"<UUID>","kind":"hex","name":"dfrobot.ino.hex","sizeBytes":1234,"sha256":"<64hex>"}]
  },
  "adapterPlanSha256":"<当前固定部署配方 identity>",
  "port":{"path":"COM3","observationId":"<刚刚看到的 UUID>"}
}
```

`expected.artifacts` 必须是成功 job 返回的 **完整集合**，不是仅传 HEX/BIN。Uno 精确要求唯一 ELF+HEX；FB 唯一 ELF+BIN+partition，拒缺失/多余/同角色歧义；按 artifact id 排序生成摘要，比较所有 id/kind/name/size/SHA。上例为字段示意，只有 HEX 一项的请求不会通过。

授权处理顺序：当前 `b2Host.client(origin,token)` → `b2Host.requireJob(client,buildJobId)` → job必须 cpp-build/succeeded、已持久提交、有 buildRecordId/全产物、无待确认树 → `ArtifactStore.verify(buildRecordId)` → record.jobId/instanceId/issuer/legacyBuildId/runtime/profile/plan/input/所有产物与内存 job及 expected 逐项一致。服务还将 record 的完整原始字节 SHA、submission/resolvedClosure、source.dependencies及当前可信资源选闭包、boardId 绑定；客户端不需要构造这些内部未知字段。

当前 build.instanceId、record.instanceId、请求 instanceId、服务 instanceId 必须完全相同。当前 runtime hostManifest/resourceManifest、profile identity、base plan、已声明依赖 plan/resolvedClosure 与记录不同即 `409 DEPLOY_BUILD_IDENTITY_CHANGED`；不做静默跨版本重绑。当前 deploy adapterPlan 不匹配也409。B2当前profile/plan包含hostManifest身份；新增部署代码若纳入host manifest会改变这些摘要，因此 **0.1.7记录升级到新服务第一版须重新编译**，不按板名/FQBN近似兼容迁移。保留旧资源文件不足以满足当前 identity；要求重新编译后重新授权。

成功返回201：`{authorizationId,deployToken,expiresAt,binding}`。binding 是无磁盘路径的 `{requestId,instanceId,buildJobId,buildRecordId,recordSha256,runtimeId,runtimeVersion,profileId,profileIdentitySha256,resourceManifestSha256,resourcePlanSha256,inputSha256,resolvedClosureSha256,artifacts,adapterPlanSha256,port:{path}}`。deployToken 为随机256bit，认证比较哈希；未受理有效5分钟，每个原 v2 client最多8份、全局最多64份待用授权，不增加新的 v2 client。授权本身不预留硬件。

同原client/requestId+同完整内容的授权重试在5分钟内返回同一授权（令牌仅在该进程内短暂保留以支持丢失响应），不同内容409。**grant的5分钟仅约束首次持久受理：新请求在受理提交边界确认grant有效，已持久accepted后不再以原expiresAt中断校验、launch或物理写入；幂等对账先查ledger也不重做此过期检查。** 受理前原 v2 client仍须有效且 job归属仍可验证；新token不能接管。受理时完成全身份验证和自有产物/资源快照，后续执行只依赖该部署绑定/ledger，不因原v2 client/job后来TTL清理或前端源文件变化而中断、重授权或重放已受理写入。受理后的读/取消由独立deployToken授权，即使原 v2 token随后超时，也不能使取消失效。令牌权限仅此作业；活动作业期间保留，确认终态后30分钟失效；无再次执行/换记录/换端口权限。服务重启后全部内存授权失效，仅本机 operatorStop 可以处理恢复记录。

`POST jobs` 严格 body `{requestId,authorizationId,instanceId}`，与绑定完全相等。令牌通过 `X-CCraft-Deploy-Token` 单独 header传递，CORS仅在此namespace增加这个header；不修改旧端点允许头/验证模式。服务生成独立 job UUID；受理摘要为规范完整 binding 的 SHA（包括原记录SHA、全产物、端口、配方身份），不能只 hash三个请求字段。先查询已受理幂等记录，再判断一次性授权是否已使用；同 request/摘要返回原202/终态快照，内容冲突409。授权只能产生一个 job，明确失败/取消也不能重新启动；用户明确再次点击须申请新requestId/授权，界面提示可能部分写入。

独立 DeployJob 的全部字段和日志响应以以下精确类型为准。deviceMayBeModified 在可能launch前持久置true，宁可保守不恢复false；取消/错误不意味恢复原固件。日志直接复用 EngineLog 的 `{items,firstLog,nextLog,truncated}`，套壳为 `{job,log}`，不再引入 logs/nextLogSequence/hasMore 转换，不能让文本输出决定job成功。

### 精确响应类型与数值边界

以下为本提案完整对象形状，不允许额外字段；所有列出的字段必须存在，没有 `?` 可选属性。`null` 必须显式传递。TS别名的字符串/数组约束由括号后的规范强制校验，不能仅用编译期类型代替运行校验。

```ts
type UUID = string; // 现 S.uuidPattern，规范小写 UUID
type SHA256 = string; // /^[a-f0-9]{64}$/
type Instant = string; // 规范 UTC ISO8601，Date.toISOString() 形式
type Token = string; // /^[a-f0-9]{64}$/，随机256bit
type UInt = number; // Number.isSafeInteger，0..9007199254740991
type ProfileId = 'mp1-arduino-avr-uno' | 'mp1-dfrobot-mpython-fireBeetleEsp32E';
type RuntimeId = 'mindplus-arduino-builder-win-x86-v1';
type DeployProblem = { code: string; message: string }; // code 1..128 ASCII [A-Z0-9_]；message 1..512 UTF8 B，无控制字符
type DeployState = 'missing' | 'ready' | 'unavailable' | 'failed';
type ArtifactKind = 'elf' | 'hex' | 'bin' | 'partition';
type ArtifactIdentity = { id: UUID; kind: ArtifactKind; name: string; sizeBytes: UInt; sha256: SHA256 };
// name 1..128 UTF8 B，现 S.pathName 单叶，无 / 或 \\；sizeBytes>=1；artifact集合上限64且id/name/role不重复
type DeployProfile = {
  id: 'mp-uno-avrdude-deploy-v1' | 'mp-firebeetle-e-esptool-deploy-v1';
  buildProfileId: ProfileId;
  buildProfileIdentitySha256: SHA256;
  adapterPlanSha256: SHA256;
  requiredArtifactKinds: ['elf','hex'] | ['elf','bin','partition'];
  baudRate: 115200 | 921600;
  flashLayoutId: 'uno-328p-app-0x7e00-v1' | 'mp-esp32e-dio80m-4mb-default-v1';
  state: DeployState;
  reason: DeployProblem | null;
};
type DeployPolicy = {
  maxGlobalClients: 64; maxGlobalAcceptedRecords: 512;
  maxAcceptedRecordsPerSourcePrincipal: 128;
  requestHistoryMs: 86400000; terminalRetentionMs: 86400000;
  maxPendingAuthorizationsGlobal: 64; maxPendingAuthorizationsPerSourcePrincipal: 8;
  authorizationTtlMs: 300000; terminalTokenTtlMs: 1800000;
  maxActiveJobs: 1; executionMs: 180000;
  cancelGraceMs: 3000; forceExitWaitMs: 10000;
  portObservationTtlMs: 30000;
  maxControlBodyBytes: 65536; maxCapabilitiesBytes: 65536;
  maxPorts: 512; maxArtifacts: 64;
  maxLogBytes: 8388608; maxLogChunkBytes: 8192; maxLogPageItemBytes: 60000;
  logBackpressureBytes: 2097152;
  operatorStop: 'native-link-ui';
};
type DeployCapabilities = {
  schemaVersion: 1; product: 'ccraft-link'; protocolVersion: 1;
  instanceId: UUID; runtimeId: RuntimeId; runtimeVersion: '1.0.0';
  profiles: [DeployProfile, DeployProfile]; // Uno先、FB后；两组字段必须按固定profile对应，不接受任意笛卡尔积
  policy: DeployPolicy;
};
type PortEntry = {
  path: string; // /^COM[1-9][0-9]{0,4}$/，UTF8最大8B
  label: string | null; pnpId: string | null; serialNumber: string | null;
  vid: string | null; pid: string | null;
};
// label<=256、pnpId<=1024、serialNumber<=256 UTF8 B；无控制字符；vid/pid非null时为4位大写hex
type PortObservation = {
  instanceId: UUID; observationId: UUID; observedAt: Instant; expiresAt: Instant;
  ports: PortEntry[]; // <=512、规范path唯一；超限报错，不截断假装全量
};
type ExpectedBuild = {
  runtimeId: RuntimeId; runtimeVersion: '1.0.0'; profileId: ProfileId;
  profileIdentitySha256: SHA256; resourceManifestSha256: SHA256;
  resourcePlanSha256: SHA256; inputSha256: SHA256;
  artifacts: ArtifactIdentity[]; // 实际Uno精确2项、FB精确3项
};
type AuthorizationRequest = {
  requestId: UUID; instanceId: UUID; buildJobId: UUID; buildRecordId: UUID;
  expected: ExpectedBuild; adapterPlanSha256: SHA256;
  port: { path: string; observationId: UUID };
};
type DeployBinding = ExpectedBuild & {
  requestId: UUID; instanceId: UUID; buildJobId: UUID; buildRecordId: UUID;
  recordSha256: SHA256; resolvedClosureSha256: SHA256;
  adapterPlanSha256: SHA256; port: { path: string };
};
type AuthorizationResponse = {
  authorizationId: UUID; deployToken: Token; expiresAt: Instant; binding: DeployBinding;
};
type DeployRequest = { requestId: UUID; authorizationId: UUID; instanceId: UUID };
type DeployJob = {
  schemaVersion: 1; id: UUID; requestId: UUID; instanceId: UUID;
  operation: 'cpp-deploy'; runtimeId: RuntimeId; runtimeVersion: '1.0.0';
  profileId: ProfileId; profileIdentitySha256: SHA256;
  buildJobId: UUID; buildRecordId: UUID; recordSha256: SHA256;
  adapterPlanSha256: SHA256; port: { path: string }; submissionSha256: SHA256;
  state: 'accepted' | 'running' | 'cancelling' | 'succeeded' | 'failed' | 'cancelled';
  phase: 'validating' | 'writing' | 'stopping' | 'complete';
  createdAt: Instant; startedAt: Instant | null; finishedAt: Instant | null;
  exitCode: number | null; // 非null为有符号32位整数，由真实完成状态归一化
  error: DeployProblem | null;
  terminationConfirmed: boolean | null; deviceMayBeModified: boolean;
};
type JobResponse = { job: DeployJob }; // POST jobs 202（幂等重试同样202）、POST cancel 200
type RequestResponse = { requestId: UUID; submissionSha256: SHA256; job: DeployJob }; // GET requests 200
type LogItem = { index: UInt; stream: 'stdout' | 'stderr' | 'system'; text: string };
type LogPage = { items: LogItem[]; firstLog: UInt; nextLog: UInt; truncated: boolean };
type JobReadResponse = { job: DeployJob; log: LogPage }; // GET jobs 200
type ErrorResponse = { error: DeployProblem }; // 无stack/path/token/details等隐式额外字段
```

capabilities中ready必须reason=null，其余state须reason非null；固定配方/资源身份无效不能生成伪SHA，可整个capabilities以503错误返回。未准备、已验证缺失资源为missing，完整资源且operator/guardian可用为ready，工具/stop能力不支持为unavailable，已发现资源损坏为failed；不调用工具或自动准备。accepted对应validating；running对应validating/writing；cancelling对应stopping；终态对应complete和非null finishedAt；succeeded须exitCode=0、error=null、terminationConfirmed=true。未启动即失败/取消可以exitCode=null，never-started确认成立后terminationConfirmed=true；未确认保持非终态。startedAt只在实际开始执行时填写。

日志项从0递增且有序，text非空、UTF8每项<=8192 B；indices不得伪造连续缺失。复用现EngineLog：每页各item的 `Buffer.byteLength(JSON.stringify(item))` 之和<=60000 B（不是整个JSON响应上限），最多1500项；text环形保留<=8388608 B，清理按原segment粒度。`afterLog`是包含式下一项cursor（初次0），必须为十进制安全UInt；大于当前tail返回400，`firstLog`是当前保留最早序号，`truncated = afterLog < firstLog`；`nextLog`为最后返回index+1，无项时为max(afterLog,firstLog)。需要续读时直接以nextLog轮询，空页不新增hasMore字段。当前EngineLog的PAGE常量实为60000，此处修正早稿“64KiB页”的不精确说法。待持久队列达到2097152 B时沿现背压等待；终态前flush，故日志尾不因成功响应而丢失。stdout/stderr按现UTF8 StringDecoder，原非UTF8输出兼容性需假工具/后续工具实测记录，不默默改变协议编码。

端口观察的超长/不合规范字段不得未经限制转发；非身份性label可安全省略成null，身份性pnpId/serialNumber超限则该端口不可授权并返回明确错误，不静默截断身份。observation仅作30秒用户选择绑定，不创建硬件会话；每source principal只保留最新一次，服务最多64份，原client失效即清理。用户observation从缓存过期/替换不会撤销已经签发的grant；grant使用其私有授权metadata，启动时的新观察由服务内部取得，不增新公共字段。

### 三类容量及原 v2 principal 的关系

`SourcePrincipalKey = {realm:'v2',instanceId,tokenHash}`，永不以Origin或record UUID替代。deployToken是其一次作业scope credential，**不是新client，也不是v2 token别名**。DeployHost不提供createClient，也不把grant/token插进自己的clients map；若沿通用Host接口，则其clients必须为空。授权记录带sourceKey及原client只读引用；request/job ledger持久保存sourceKey/Origin/tokenHash，明文token仅内存。

|计数|计入什么|释放/过期|禁止的替代|
|---|---|---|---|
|全局64个principal|v1/v2现存clients去重，加被有效pending grant、活动/未确认部署或终态仍有效deployToken引用的原principal；同key只占1|原client已失效且所有这些scope引用结束时释放计数anchor；anchor不是认证会话，不能让失效v2 token重新通过client()|不按grant数算client；不把同v2client在B2/deploy各算1，也不能漏算v2 map清理后仍控制活动部署的principal|
|待用授权全局64/每source8|pending grant，未到5分钟、未消费；同请求幂等返回不新增|过期、原v2client失效、撤销或成功转为accepted时立即移出pending计数；前置校验失败未消费仍占待用slot直到过期|这64不是clients，也不是512请求；消费后有效token按作业保存，不继续占pending限额|
|全局512条已受理请求；每source128条|v1/B2/deploy全部request ledger全局求和；每sourceKey的B2+deploy合计（v1另有自己的sourceKey）；一accepted请求/一个job计1，幂等重试0增量|终态须同时满足acceptedAt至少24h和finishedAt至少24h才可清理；所有非终态/树未确认/终态落盘未确认记录无期限保留且持续占额|不能只查单host.requests；不能token在30分钟失效就删除24h幂等/额度记录；不能将requests和jobs再重复计两次|

实现需明确修正现 `coordinator.count('clients')` 的直接sum模型：走同一coordinator的principal去重视图或registry，将v1/v2 clients及上述source scope anchors取union；deploy clients为空不会自动覆盖anchors，所以不能原样sum后声称正确。创建原v1/v2 client、签发grant及受理部署时都用这个全局视图同步检查，引用与计数变更无await窗口。anchor不保存可重获的原token，仅维持容量归属；v2 client()仍只验证活跃原map。

具体active pin：首次新部署通过同步容量/lease预留时对原source principal的 `deployActiveRefs += 1`，且将该引用和不可重复释放handle放入部署record；原 `b2Host.prune` 的空闲删除条件必须增加 `deployActiveRefs===0`（也可同步反映到原client.active，但只可选择一处作计数真源，避免双加）。这样原B2 job已终态且其active为0时，部署仍活动就不会被30分钟prune误删/漏算。成功、失败或取消均在树确认、job/log终态持久后exactly-once减1；`finish`落盘失败、stop未确认、恢复pending都不得减。若受理前失败且never-started已确认，回滚也只释放这一次预留。原v2凭证被显式撤销/服务重启时不恢复浏览器权限，但仍以ledger sourceKey的quota-only anchor占额直至恢复完成，不因删除clients map而丢计数。部署已受理的执行与取消只看自身scope/ledger，不反复检查源job TTL。

现 `assertRecordCapacity(host,client)` 每source只检查单host，必须改为以sourceKey跨所有realms requests求和（尤其B2+deploy），再检查128/全局512，仍在唯一coordinator内原子预留。必须把sourceKey持久放到deploy私有request ledger；不改旧v2 Work/Job，可从现request.json tokenHash+instance恢复额度归属。恢复缺失/损坏owner不能分配到新principal；保守占全局slot并保持恢复围栏，不以“无客户端”清空未确认记录。上述128是所有仍保留的已受理请求上限，含24h历史与任意时长活动记录，不能用滚动24h过滤丢掉活动项。

活动部署独立保留tokenHash和scope；消费后不再依赖pending grant或原B2 map。确认终态30分钟后删除token和credential anchor，但request/job绑定与一次执行幂等tombstone仍按24h保留；任意新token均不能读或重放该旧request。服务重启只读ledger/journal恢复终止确认与计数，不复活任何浏览器token。pending grant不做可执行持久化，重启全失效；读取到accepted ledger则无论原5分钟是否过期都绝不回到pending或重新launch。全局active仍最多1，容量满返回429且不删活动项、不挤掉旧幂等记录。

建议新错误：401 DEPLOY_AUTHORIZATION_INVALID；404 DEPLOY_BUILD_NOT_FOUND/DEPLOY_JOB_NOT_FOUND（不暴露他人存在）；409 DEPLOY_BUILD_AUTHORITY_EXPIRED/DEPLOY_BUILD_IDENTITY_CHANGED/DEPLOY_ARTIFACT_CHANGED/DEPLOY_RESOURCE_NOT_READY/DEPLOY_PORT_CHANGED/DEPLOY_REQUEST_CONFLICT，以及现有 HARDWARE_BUSY/SERIAL_PORT_BUSY；503 DEPLOY_GUARDIAN_UNAVAILABLE。丢失 token 的历史作业不授予新的浏览器 token。

### 0.1.7 与 IDE 回退

IDE 探测新 capabilities。0.1.7 返回404时保持既有 B2 编译/产物流程，并显示“当前 Link 仅支持编译，部署需更新”；不将404解释成 SDK损坏，不自动重下工具链，不尝试旧 uploads 或伪legacyBuildId。网络失败/超时不是确定404；显示不可用/可重试发现，不推测版本。客户端请求读/取消404同样不能自动新建部署或切端口重试。

## 6. 共享租约、异步窗口与真实文件

现 `beginEngine('cpp-build')` 允许现有串口终端，不能借它表示部署；`beginCli('upload',port)` 现有语义也不能绕过新realm的恢复围栏。建议新增 **内部** `beginEngineDeploy(port)`，与现 `cli/transactions/writes/ports` 同一个 HardwareOwnership 实例：同步拒已有cli、串口事务/写入及目标port被任何session持有；同步设置 `{kind:'engine-deploy',port:portKey(port)}` 并返回不可伪造lease。其余端口空闲终端可保留打开，但期间新open/write/事务遵循现有全局CLI阻塞；关闭已持有session仍可用 closing路径，不抢占别人session。

受理关键区必须在 **第一次异步刷新/读盘之前** 通过唯一 RecoveryCoordinator检查全局可用并取得这个租约，直到持久终态+树退出才释放。在同一同步段预留请求幂等slot，防两份相同POST通过；发生校验失败且从未launch、日志/journal已记录可确认时再释放预留。不得持有租约后再调用会拒绝自身的通用beginCli/beginEngine。

持有租约后：重新验证授权和原job、记录全部字节/格式、完整选中resource closure和固定部署plan → 调用同一受控串口provider刷新（必须真实SerialPort.list）→ 确认所选规范path仍存在且与grant私有授权metadata无可见变化 → 再确认target空闲 → 创建独立作业目录/journal，复制实际要用的工具运行视图和产物到自有无链接文件、逐个size/SHA/format复核 → 在首次受理提交边界核grant有效并持久accepted。复制/校验整unit即使超过原用户observation的30秒也不能仅因此拒绝。

**launch前仍持有同一lease，再次执行真实refresh**，使用这次新获得的目录观察，比对同一规范path、授权metadata/受控设备引用和target空闲状态，检查abort及快照身份后才启动；不要求原用户observationId尚在缓存或原expiresAt未到。若这次refresh发现目标消失/换代/身份变化/被占用，则不启动工具并明确失败；没有变化则按该新观察启动，不重新签发公共grant。grant原5分钟在accepted后不作为launch或运行截止时钟；执行总时限与cancel/guardian确认预算独立生效。刷新结束至launch之间仍由共享lease保护服务内竞争，外部拔插/同用户进程抢占仍可能造成工具失败，不能宣称物理原子锁定。

部署使用服务器解析路径和自有快照，不能把record.provenance.commands或来源中的任意path当可执行配方。复制整工具unit保持原相对布局和辅助依赖，绝不从浏览器带入DLL搜索目录；cwd/TEMP/TMP在作业owned根，环境去除CCRAFT/PYTHON等私有变量、PATH不引用工程/外部依赖。资源及产物复制后不再依赖外部可变化文件；启动前复hash，受控工具使用绝对EXE/args、无shell。普通 OS 访问控制是本地信任边界，不声称SHA能防有相同用户权限的恶意并发进程。

资源缺失/损坏只409，不在部署中联网修复；用户显式调用已有 v2 prepare（同固定依赖集合）后重新授权。每次部署只写已选记录，本次closure缺库不能按header自动下载。前端只能用自己serial client/session关闭自己终端，等待真实close确认后申请新授权；他人目标session返回SERIAL_PORT_BUSY，不代其断开。端口在枚举后物理拔除属于工具运行失败，不能自动改COM或猜板型。

## 7. Guardian、恢复、操作员与取消

新内部realm建议 `deploy-v1`，目录 `dataDir/engines/deploy/v1/jobs/<UUID>`。在 **现有唯一** RecoveryCoordinator的roots/register/全局计数中加入第三项；启动先统一扫描三根、持久恢复围栏，再开放所有入口。全局最多64个客户端、512条请求/记录容量和一个active lease；部署不另起coordinator，授权沿用已有 v2客户端计数。一个realm中任何旧树未确认，v1/B2/deploy/旧硬件CLI/串口操作都不能绕过共享所有权。

复用原 guardian runner 的真实 native JobObject、owner+guardian creation FILETIME身份、named Job每attempt、never-started→armed→launch→complete日志屏障。工具及所有子进程必须通过Host managedRun；不得直接spawn、shell/taskkill后把父PID消失当成功。父Node死亡、工具根退出但子树仍活、helper晚launch窗口都按既有恢复规则确认。未确认为cancelling/stopping、保留全局lease和本机stop可见性，不自动重放任何写入。

受理前创建guardian never-started私有journal、request.json（仅tokenHash/Origin和完整绑定，不存明文token）和deploy job.json，均atomic持久；受理响应finish/close只启动同一once任务。正常cancel给3秒grace、再最多10秒等待Job树强停确认，服务退出继续满足至少15秒总等待并保留既有兜底。avrdude/esptool不是交互脚本，不接受网页stdin；取消不能只关闭HTTP或移除监听。默认部署执行总时限提议180000ms（含启动/写入/验证/复位；终止确认另有13秒预算），超时同取消树清理；不自动降速/重试刷写。

新realm任务映射给现私有 OperatorJob **仅** `{id,runtimeId,startedAt,state}`，runtimeId使用原B2 runtime；Rust deny_unknown_fields和桌面UI无须增加operation/port/路径/token字段。operation/端口只在部署网页与受控日志显示。本机operator通过同一coordinator遍历第三realm active/pending并cancel；浏览器token失效或Node重启不影响本机恢复停止。损坏journal、unknownattempt、不能确认精确guardian退出时保留围栏，不能用“目前无该PID”释放。

成功条件是固定工具exit0 + stdout/stderr闭合 + guardian整树确认 + 终态/日志持久成功；没有独立物理行为验证。取消后即使工具恰好exit0也以cancelled落盘；deviceMayBeModified保留true。日志百分比仅展示，不能以“100%”“Hash verified”等字符串提前放租约。重启的accepted/running job只恢复清树并记录interrupted/可能已写，不执行原命令；旧授权失效。持久化失败不能报成功或释放占用。

## 8. 文件职责与冻结前门槛

建议新增独立 `engine-deploy-schema.cjs`（严格新wire）、`engine-deploy-host.cjs`（授权/幂等/生命周期）、`engine-deploy-adapters.cjs`（两套原固定argv）、`engine-deploy-resources.cjs`（已发布unit与只读快照/plan）、独立部署recipe/plan锁。现B2/ArtifactStore只通过私有方法提供 `authorizeSuccessfulBuild(v2Client,jobId,recordId)` 返回不可伪造、全身份校验后的快照，不增Work/Job字段、不创建磁盘record认领路径。

初始化/完成分支按开发内部评审落实：统一service/app/router只精确增加新namespace，三Host用同一directory/ownership/coordinator/operator。DeployHost不能直接继承原B2 run或原EngineHost finish的失败清空buildRecordId/artifacts分支；部署的buildRecordId是不可变输入来源，取消/失败也必须保留。可复用内部journal/log/managedRun机制，但source pin、ledger、独立终态落盘与释放必须有自己的收口hook；不能为复用而改变旧v2响应。所有pre-accept回滚及post-accept失败点纳入假工具计数验收。

必要内部集成改动单列给根：唯一RecoveryCoordinator增加thirdrealm扫描/计数/operator分派；HardwareOwnership新增port绑定部署lease并与旧API共享；service初始化挂新Host/路由并关机等待；IDE新capabilities发现/选择OSport/显式部署动作。native guardian与Rust OperatorJob wire保持既有实现，不能在Node端擅自加字段。包装只新增适配代码与锁定plan，复用已发布SDK单位，不塞SDK ZIP或改变.17 release。

冻结前需主控确定本文namespace/完整schema、5分钟授权/终态tokenTTL、180秒执行上限、身份变更一律重编译策略、第三realm租约与恢复根。工具静态版本未知用完整SHA固定；不能据文件名臆造版本。真实串口成功不是首轮设计/假工具验收的前提，但发布说明必须写明尚未实体刷写验证。

## 9. 有界假工具 / 假端口验收（后续实现，不在本轮执行）

1. 新QA owned根及编译时/注入的固定假工具plan，生产plan绝不允许环境变量/HTTP任意换exe；假目录返回COM9001等，不调用真实SerialPort.list或打开任何端口。用实际guardian运行假子树，记录规范argv。Uno逐元素等于8项固定模板；FB逐元素等于26项且四偏移顺序一致、没有0x400000/erase/fuse。假工具读入自有快照并记size/SHA，证明引用真实所选记录，原ArtifactStore/SDK字节不变。
2. 同Origin不同v2token、同UUID磁盘存在、新token/旧instance、伪legacyBuildId、failed/prepare job、record-job错配、少/多/替换任一artifact、profile/plan/host/closure变化全部在launch前拒绝，假工具次数0。授权/受理后再篡改artifact或tool也拒绝。篡改HEX地址超界、FBpartition/bootloader或offset不可被客户端接受。
3. 两份并发相同POST/受理响应断开后查询/同授权换请求必须仅一次执行；改变端口或摘要409。有效授权超时、原v2client在受理前失效、新token认领旧record均拒绝。受理后token仍能cancel，无需网页保持连接。工具失败不自动重放，用户新动作产生新UUID才可再部署。
   TTL定点夹具：授权时用户observation未到30秒；随后模拟复制/核验超过30秒，在grant有效受理并于launch前新refresh目标一致时应启动一次。授权时旧observation已经到期则不签grant；新请求首次受理时grant已过期则拒绝且启动0次。已持久accepted后跨过原grant五分钟，不因该时钟取消、重复launch或拒绝幂等查询；新的refresh若目标变化仍拒绝launch。以上使用假时钟/假目录，不操作真实串口。
4. target被自己/他人session持有、枚举await期间另开session、刷新换设备、写入中同时请求v1/v2/旧upload/prepare/serial全部按共享lease规则互斥；前端仅可关闭自己session。不是用cpp-build特许租约通过测试。全局64/512容量跨三realm一致。
5. 假工具先根退出子进程仍活、忽略grace、父Node突然退出、guardian仍alive/active0、armed前后各崩溃、损坏journal及重启恢复：新instance不重复执行；树未确认始终busy；本机operator四字段状态/取消实际可用。普通取消3+10秒内真实清树，确认失败明确保持cancelling。stdout伪100%/exit0且子树未退不成功；持久化失败也不释放。
6. 假工具exit0且树确认后得到succeeded，非零为failed，取消/超时deviceMayBeModified为true；日志分页/背压/上限与敏感token脱敏通过。旧0.1.7新namespace404时IDE仍能正常编译，不触发旧uploads、下载或新执行。QA报告区分控制面/固定argv PASS与“真实物理刷写未验证”。

## 10. 其余来源缺口

原module95还包含普通FireBeetle/esp32/Tello、固件恢复、字体探测/写入和MPY等分支；这里只为证明FireBeetleE条件读取相关分支，没有建立其它板型的完整boot/partition/firmware/设备状态闭包。它们不出现在首版部署能力中。MPY不能把本机Python运行或现B2 BIN当MicroPython设备部署；需要另外的固件/协议/原调用与资源证据。未进行真实端口/驱动/板型握手核对，不自动从USB芯片推断板型。
