# 剩余 14 包：精确浏览器宿主接缝提案

本提案基于网页固定源码，只做 AST、私有模块表和调用参数取证；没有构造新目标、请求网络、运行工程、申请硬件或修改 b521 组件。原 14 项不是永久 unsupported 清单。以下最小适配待主控冻结后实施，不能据此放开任意 Function/eval。

## 来源与可复查位置

`.runtime/mindplus-web-remaining-20261207/evidence.json` 为 14 个精确 mode/resourceId/mainSHA/configSHA 的原模块表、require 边、源码跨度与宿主调用；`units/` 保存原 factory 或静态解码的 literal body。每份 unit 均有 SHA、外层原 main 位置和原 factory SHA。数字 moduleId 仅在所属私有表内有效。

`nested-callgraphs.json` 另外闭合 HuskyLensPro 的 PNG Browserify 私表（85 模块、入口 20），及 K10 的 JSZip 私表（54 模块、入口 10）。不把这些编号与外层 webpack 表混用。`focus.json` 给构造器、请求方法、固定 URL、路径的摘要和位置；源码位置为 UTF16，坐标空间随 unit 标注。

| 产物 | SHA-256 |
| --- | --- |
| `evidence.json` | `7fe2334f01fae4dcbac34aa87eec9cbd0e35f736473d7e28c198cf1f8f3efee3` |
| `nested-callgraphs.json` | `31571e610259987e5298842467a8c739de8deccee38ca88980569c0ee68e67ba` |
| `focus.json` | `31d6e346f6724ad8b0646e6ca57c0dbf4aa6043a646af1f6098c63594748de95` |

依赖图表示语法可达；“必经”须结合下面的原分支判断，不能把 import 图当作动态调用证明。

## 1. K10：字符串调度垫片，不是积木表达式执行器

`upload/dev-DFRobot-unihikerK10@0.0.11`，main SHA `324d5982d61209b2020230bf0e2885aec1ebd1700cc3c5112291a6e3a5fe43c5`。

外层 `9 → 23 → 25 → 26` 是设备入口、device hooks、unzip helper、JSZip；`26 → 31 → 32` 是 timers 包及另一份 setimmediate 垫片。两处未批准 `new Function(""+e)` 分别位于 JSZip 内层 54 的 setImmediate（unit26 UTF16 95987），以及外层32的 setImmediate（UTF16 1133）。外层31的 `Function.prototype.apply` 只是借用内建 apply，不生成代码。

两份 setImmediate 都只在环境没有对应实现时安装。字符串编译又仅在其第一个 callback 参数 `typeof !== 'function'` 时发生；包 import/构造会载入这些模块，但不必调用字符串分支。JSZip 接受的工程素材字节经 `loadAsync`/解压路径作为 ZIP 数据消费，不是 Function 的函数体输入。内层 utils/Promise 的排队入口通过函数 callback 执行，不把 ZIP 文本当 JS。

最小建议：只对这两个精确 factory 的非 function callback 分支改为明确类型错误，保留函数 callback、参数列表、返回 handle、clear、队列顺序和原调度路径。即仅关闭当前网页工程接口没有提供的“字符串 timer callback”通道，不重写 JSZip 或准入任意字符串编译。保留原全局安装影响的记录；不能宣称模块闭包是全局沙箱。后续用 ZIP 解压及函数调度队列受控夹具验证，不能只证明 parse 成功。

原设备构造器仅保存 runtime；原 `willCompile` 是空体，不能算已实现能力。`willUpload → getModelAssets → unzip` 读取工程 ZIP 中 `data.yaml/model.tflite`，筛 framework=k10；后续会写 model.tflite、调用 `tool/mklittlefs`、esptool read_flash/write_flash 到 `0x510000`。这是另一个实际上传 hook，依赖 assetPath/fs/child-process 与受控工具供应。定义阶段不得执行；本提案不新增 Link/Host，不声称只解 Function 就已可完整上传 K10 模型。

## 2. HuskyLensPro：PNG 内建依赖的有限降低

`realtime/ext-DFRobot-HuskyLensPro@0.0.4`，main SHA `4c56a2635663513d343b81cba514a387bd37af7fc77f2e84098723519e506766`。

外层入口 `index → onlineFunc → huskyLensPro → pngjs/browser` 是静态 import 链，PNG 私表入口为20。三个真实生成点均在此私表：

| PNG 内层模块 | 位置/来源 | 参数及阶段 |
| --- | --- | --- |
| 37 function-bind implementation | UTF16 200812 | binder 形参与由 target.length 生成的 `$0…$N` 参数名；实现 bind 的 length/constructor 行为，不读项目文本。38导出 `Function.prototype.bind || implementation`，现代原生 bind 存在时不调用该 fallback，虽然37已被 require |
| 39 get-intrinsic | UTF16 201617，调用名为 **`$Function`** | expressionSyntax 只来自内部三个分支的固定 `async function () {}`、`function* () {}`、`async function* () {}`。不是项目字符串。doEval 由请求 intrinsic 名触发，非每次包构造必经 |
| 49 is-generator-function | UTF16 225349 | 完整固定 `Function('return function*() {}')()`；只有类型探测需要且前面的 fast path 未返回才执行 |

模块39还把 eval 作为 `%eval%` 内建值放进表，其他 Function 引用多为 prototype.apply/call/toString 及绑定这些内建函数。没有证据可把整个 Function/eval 标识符无条件准入。特别是只检查裸 `Function(...)` 会漏掉 `$Function(...)`，后续 scanner 必须追这个固定别名。

最小建议：现代目标固定原生 bind，精确替换37 fallback 为原生 bind 委托并保留 bind 的 call/new/length/this 受控对照；39仅把三个固定 expressionSyntax 降为普通 async/generator 函数的原生 `.constructor` 取值，继续保留原 lazy cache/错误；49改为固定原生 generator function 字面量。`%eval%` 无实际消费者，先给闭包内 GetIntrinsic 消费者集合/有限属性路径作断言，移除该未用内建能力或在确实请求时明确拒绝；不将它暴露给工程。普通内建属性读取按原 module/span 保留。所有变换均须单独 main/span/body/输出 SHA，不能推广为通用字符串编译器。

解除上述静态拒绝后仍有真实宿主依赖：onlineFunc 读 navigator.platform，构造独立 canvas；HuskylensPro 构造只建立状态并 registerPeripheralExtension，尚不 open 串口。连接入口才 createSerial，源波特率为3,000,000，后续有协议、PNG 图像和模型部署能力。摄像头、训练 UI、ML5 和模型资源也未因纯定义成功而闭合。

## 3. machinelearning：剩余 Function 是 instanceof

`realtime/ext-DFRobot-machinelearning@0.0.6`，main SHA `8981ade5c83069fca18a104816e90ceb0646a0c6e057ee778fe4e0911a8f5ea1`。

`index → onlineFunc → tensorflow/face-api`；face-api unit UTF16 36001 为 `t.assign instanceof Function`，所在函数是 Symbol.hasInstance 的 value。它检查对象的方法类型，不构造或执行字符串；Function 的读取发生在此类型检查被调用时。最小适配是对精确 `instanceof Function` AST 与 main/span 审核准入，不必修改表达式或开放 Function 调用。

后续真正依赖在 OnlineFunc：构造 `document.createElement('canvas')`，并调用 installMl5ModelPathRewrite(platform)。后者在 web 下包装 window/global fetch，改写 `/ml5_model` 到 `/realtime/ml5_model`；不能因此全局覆盖本站其他组件 fetch。应仅在本包宿主词法 window/fetch 视图内保留重写，模型 URL 再由固定资源 resolver 供应。现已知 mobilenet/posenet/face-api 权重仍需逐实际索引及 SHA 补齐；没有下载或模型运行证明。

## 4. DOM 与浏览器字段：应接真实浏览器对象

原首轮缺 document 的七项为 AIImageIdentification、IICScan、SEN0226、SEN0497、dfr0063、dfr0486、dfr0645；全部在构造中创建 **脱离文档的 canvas**，该处不创建 dialog、不申请摄像头/麦克风权限。六个传感器/显示模块的入口只分配 forDrawResultCanvas；dfr0486 的后续图像转换才另建 canvas。AI 模块还会在实际方法中查 `videoPreview` 并处理图像。

serialPort 包初始化只读 `window.navigator.userAgent/vendor/opera` 判断 OS；定时器、scan、connect、createSerial 位于后续方法。不要为其制造完整假 window，或在定义阶段调用 scan/open。machinelearning/HuskyLensPro 也有上述真实 canvas/navigator 依赖，不能只解决各自 Function 就宣称功能完整。

建议内部宿主接口（不是 HTTP/项目 DTO 变更）：

```ts
interface WebBrowserHost {
  // 返回真实 HTMLCanvasElement，owner 持有生命周期；不自动插入页面。
  createCanvas(ownerId: string): HTMLCanvasElement;
  readNavigator(): Pick<Navigator, 'userAgent' | 'vendor' | 'platform'>;
  getVideoElement(ownerId: string): HTMLVideoElement | null;
  // 函数回调定时器；由 owner 回收，禁止字符串 callback。
  timers: FunctionTimers;
  // 真正的页面视频/音频/模型组件，按使用阶段提供，不是空 getter。
  media: WebMediaOwner;
}
```

构造转换层只为已审 main 建立受控**词法** document/window/navigator/fetch 引用，映射到真实宿主对象；不 patch VM、不覆盖浏览器全局。document.createElement(canvas) 可在定义阶段做；视频查询/弹窗/音频/权限仅实际动作执行时使用。其余未审 DOM 访问明确失败。新字节转换及公开 types 需要独立 revision。

原函数 items 菜单另有44项依赖真实 FieldDropdown 的 this.sourceBlock_/value_/setFieldValue，详见上一份定义 ledger 报告；应交前端真实字段上下文，不以包对象或空字段代替。它与这里的浏览器 DOM 是两种接缝。

## 5. BaiduTranslation：构造对象与发送请求必须分开

静态链为 `index → onlineFunc → nets → xhr/index.js`。xhr unit 模块顶层：

```js
createXHR.XMLHttpRequest = window.XMLHttpRequest || noop;
createXHR.XDomainRequest = "withCredentials" in (new createXHR.XMLHttpRequest())
  ? createXHR.XMLHttpRequest : window.XDomainRequest;
```

这是模块载入期的能力探测，没有 open/send；前轮 worker 的拒绝记录准确指向“创建对象”，不能当作已发 HTTP。源码 `_createXHR` 才有 `xhr.open`/`xhr.send`；实际翻译积木 `getTranslate → axios.get(url)` 位于用户运行阶段。

最小方案：浏览器宿主保留真实 XMLHttpRequest 能力探测；精确适配 xhr/nets/axios 发请求入口到同一 phase-aware 真实网络通道，而非拒绝构造器。只有实际翻译调用允许发送，保留 Promise、取消/错误、原结果缓存与签名参数。原源站接口/CORS在本站 Origin 下未测，不宣称可用。无需为定义阶段建服务器代理或 SDK。

## 6. Speech 与 Text2speech：token 初始化延迟，媒体操作仍真实

speechRecognition 的 web 构造链：`OnlineFunc → new SpeechAI_Online → initToken → fetch(tokenServer)`。固定 tokenServer 为 **`https://statistic.dfrobot.top/online/getServerTokenid`**，构造默认 GET，无请求 body，无自定义 key query；返回 JSON 的 access_token 写入实例。用户设置独立账户的 setConfig 才附 key1/key2。实际 recognize 向 **`https://statistic.dfrobot.top/online/speechToText`** POST PCM，Content-Type `audio/pcm;rate=16000`，URL另带 dev_pid/token/cuid。另一个服务器分支使用 `wss://speech.scratch.mit.edu`。

麦克风并非构造必经：`_startListening → _initListening → _initializeMicrophone` 才创建 AudioContext 并调用 `navigator.mediaDevices.getUserMedia({audio:true})`。不因导入、getInfo 或菜单渲染自动申请权限。其录音结束事件、yield/Promise、停止/关闭麦克风和 websocket 生命周期须保留。

Text2speech 构造无条件调用 getServerTokenid，源内带默认服务参数；随后读写 runtime.AIInterface.http 并请求 token。web token 地址同上，带 grant_type/key1/key2；原源码中的默认凭据不在报告复制。它还使用 audioEngine、target 状态及播放回调。给 `{}` 只会绕过一次访问，不能实现真实 token/语音功能。

最小方案：对这三个 AI 包（含 AIImageIdentification）的固定 constructor token 初始化建立**真实延迟任务**：定义阶段只登记；第一次实际调用相关功能时 await 同一 generation-owned ensureInitialized Promise，再执行原业务方法，失败不伪造 token/空结果。真实 AI 服务拥有 token 状态、请求取消、缓存失效和浏览器音频 owner；设置账户仍走实际参数校验。UI 方法按原 runtime.dfrobotAlert/pictureAIComponent 等真实接口提供。不自动麦克风/摄像头、不设假 AIInterface、不新建 Python 编辑器/EngineHost/云编译。

宿主阶段至少区分 definition/edit 与 activation/running。网络只放行本包实际固定服务/资源声明及其允许参数，不提供任意 URL 代理。CORS、服务可用性、模型完整资源和媒体权限错误仍需后续真实浏览器验证；本轮没有发出这些请求。

## 7. 建议下一实施顺序

1. 新 revision 先接 R2 的59个已锁源码身份，动态未知仍列明；保留旧464原字节和 b521 历史。这一步不等待全部 AI 宿主完成。
2. 先冻结三组精确 lowering/检查规则与上述真实 BrowserHost 读接口：K10 函数调度、Husky 有限内建 helper、ML instanceof。新增源码/转换/模块状态均独立登记。
3. 真实浏览器验证 canvas/navigator、命名菜单与 FieldDropdown receiver，再闭合6传感器/显示包及 serialPort 定义。协议/动作单独用受控字节验证，不把定义 PASS 算实体完成。
4. 延迟初始化、真实媒体 owner、固定 AI 请求通道及模型资源按能力组逐项接入。能用原服务的保留实际服务，缺 CORS/宿主的先给具体诊断和可实施缺口，不永久删块或以空值替代。

本提案只新增取证与设计文件；没有改组件、资源原件、API、Link、供应模块、VM 或部署。
