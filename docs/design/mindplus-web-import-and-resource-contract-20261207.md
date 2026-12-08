# 原 Mind+ 网页文件导入链与静态资源供应候选契约

2026-12-07；只读设计，待主控统一冻结。产品、公共 API 与 Link 源码未修改。证据全部来自已固定的两网页 main/vendor；不以桌面 ASAR 代替网页。相关包的 runtime/generator ABI 另记 `mindplus-web-package-abi-20261207.md`。

## 1. 关键原版行为

**原网页打开项目没有“选择上传模式”的附加对话框，也没有自动按文件切换 URL 模式。** 打开入口直接弹文件框，然后检查文件属于当前网页模式；不匹配就提示错误。这里的当前模式来自 `/upload/` 或 `/realtime/` 构建常量。

主控已观察的项目菜单只有新建/打开/保存，尚未选文件，父证据 `ev_2a5dbbb182fa6def279a65868b7470984e776e0336a5331725b8c330f30b115a`。下述导入过程是静态调用链，不冒称浏览器导入运行 PASS。

本次精确源码身份：

| 模式 | main SHA256 | vendor SHA256 | 实际 JSONP realm |
| --- | --- | --- | --- |
| upload | `5f3b17a297bd06470de266161264a5f7443806512451519e1bb37304dddc8c46` | `aee450452c813fe0672f1091a7e0b8b5507f25f9d220835f293b6d148f60bf74` | `webpackJsonparduino-gui` |
| realtime | `cf38db76a2536009779256943bfd3c4c59c68256bc12a9b74dcf4926f0907f9d` | `36bd7497ba6ea826fd1e6c09319e7cd5a1c7c7d2a5798ea77556072d7c16217c` | `webpackJsonpmind-gui` |

先前分析脚本的 realm 标签曾对两模式使用同一个文字，现已按各文件真实 header 校正；原 AST 数组定位与模块切片字节未因标签校正改变。证据目录 `.runtime/mindplus-web-backend-20261207/`，`module-evidence.json` 为新标签的权威索引。下面 offset 全为完整对应 JS 的 UTF-16 字符位置，不是字节偏移。

## 2. input → 识别 → 载入

### 浏览器文件框

upload main 外层模块 **1322**（起点 14208539）中的 `za` 打开流程：

- 动态 `document.createElement("input")`，`type=file`，单文件；`accept` 根据模式常量拼为 **`.sb3,.mpcode,.mp`**。
- `onchange` 取 files[0]，FileReader.readAsArrayBuffer，返回二进制与原文件名。
- `Va(filename)` 对扩展名转小写并检查本模式允许列表。不是只凭 MIME 判断，也没有在文件框内要求预选主控或上传模式。
- 同函数还有 Electron dialog、给定本机路径通过 Link FS 读取两分支；浏览器路径不需要通过本机 Link 读用户文件。

定位：upload main 约 **14281600–14283400**；整条 `za` 包含在已保存模块 1322。realtime 同逻辑位于外层模块 **1448**（起点 14319572），`pageIndex` 识别约 14808554；具体函数名可能与 upload 不同，不能只用同一个函数名作跨包身份。

### `.mpcode`：明确的模式标记

模式常量 `Me.u[Me.p]` 为 mpcode。该分支 JSZip 解包根 `config.json`，要求可解析且 **`config.appInfo.id === 当前网页 mode`**。缺文件、JSON 错误、没有 appInfo.id、id 不等于当前模式，均抛 `MODE_NOT_FOUND_ERROR`。

这一步没有根据 config.appInfo.id 执行导航，也没有只因 ZIP/后缀合法就继续。此处没有比较 appInfo.version 的准入条件；版本字段是保存时记录的信息，不应误写为已实施的版本白名单。主项目随后由 VM 自己读取 project.json。

### `.mp`、旧 `.sb3`：project.json 的模式推断

upload main **`ja`，约 14278800**，读取根 project.json：

1. 缺 project.json 或 JSON 解析失败 → MODE_NOT_FOUND_ERROR。
2. 数字 pageIndex：0→realtime；1→看 page1.pageInfo.codeLanguage，micropython 则 micropython-block，否则 upload；2→python-block。
3. 没有数字 pageIndex，但有 pageInfo：按 pageInfo.page 同样映射，page=1 的语言来自 pageInfo.codeLanguage。
4. 再没有这些字段，才执行 `Fa(project)` 的旧积木启发式：无 targets 或 targets 超过两个时推 realtime；stage 有积木、舞台类 opcode 前缀等可标实时；列举的硬件/串口启动及特殊比较 opcode 可标 upload；无明确结果且后缀 sb3 时默认 realtime。
5. 最终只返回“推断 mode 是否等于当前网页 mode”的 boolean；false → MODE_NOT_FOUND_ERROR。

精度边界：这不是可靠的全格式语义识别器，也不是完整 npm/设备兼容表。`Fa` 遍历中的回调 return 不会退出整个 targets.forEach，后续 target 有可能覆盖已有标记。pageIndex=1 分支先看 root language 的赋值，随后会被 page1.pageInfo.codeLanguage 分支重新赋值；不能把 root language 独立提升为最终判定优先级。模式不明的 mp 不因文件后缀自动变 upload；sb3 的默认实时也不能证明该文件只包含标准 Scratch。

### 当前页的实际选择和旧格式兼容

upload 外层模块 **707 / 起点 6417488** 为网页自定义 VM 子类；**345 / 起点 4204898** 为网页自定义 runtime：

- VM 构造时 `runtime.setCodeMode(mode)`，mode 来自当前网页构建，不由导入时改变。
- `getProjectDataJSONfromIndex(project)` 若发现 pageIndex，实际选择的是 **`project['page'+runtime.getCodeModeIndex()]`**，不是直接用文件 pageIndex 取页。缺当前模式对应页则 MODE_NOT_FOUND_ERROR。
- `checkIsOldVersionProject` 以缺 meta 或没有 meta.refactorVersion 识别旧结构。ZIP 旧项目先选上述页面，再检查兼容扩展并做旧格式反序列化。pageIndex 参与 UI 准入与实际取页是两个不同动作。
- 旧扩展检查收集点号 opcode，按旧版本变换规则及 compatibilityId 与当前目录比较；不支持的扩展会报 COMPATIBILITY_ERROR。目录中有 compatibilityId 也还不等于原 native 依赖已满足。

普通 `.sb3`、1.x `.mp`、2.x `.mpcode` 因此不能仅按 ZIP 格式认作同一结构。原网页保存函数在根写 project.json 与 `config.json:{appInfo:{id:runtime.codeMode,version:vm.version}}`，并收集角色/声音/项目资源；它没有把旧多页原 ZIP 原封不动再嵌套保存。

### 最终 load 链与错误提示

`za` 的格式/模式检查成功后，设置 loading、重置部分 UI 状态，再 `vm.loadProject(bytes)`。模块 707 的 loadProject 首先发起 deleteDevice；文件解析走同 realm 的 **vendor 模块 347 / offset 1335139**，其转发到 869、919、920 等解析/规范化步骤；还有 SB1 回退。随后 deserializeProject 会 clear，再按 projectVersion 2/3 分派（2→381，3→265），installTargets 载入主控与扩展，发 projectLoaded。

因此，这条旧链不是有保证的整文档事务：模式检查先于 load，但部分更深失败可能已删除旧设备或清工作区。本站外部导入应保留已冻结的事务/原稿保全要求，不复制这种破坏性时序当必要兼容语义。这里仅说明静态风险，未在网页复现失败。

提示条件：FILE_EXTENSION_ERROR→不支持的文件格式；MODE_NOT_FOUND_ERROR→打开项目不属于当前模式；COMPATIBILITY_ERROR→不兼容扩展名单与官方文档 FAQ 提示；其它错误→打开项目失败。没有未知块静默删掉后作为成功的授权。

原版“不再问上传模式”可以直接作为入口行为。若本站要进一步按明确文件元数据自动恢复当前工作区模式，应在主控契约中单独说明这是用户需求下的本站行为：先静态判定再事务载入、不开硬件；不要称为原网页已自动导航。对旧多页保留全部页面/资源、以文件原活动页作为默认，也须与本站既有整文档契约统一，不从原网页单模式保存链推断无损多页往返。

## 3. 可直接实施的静态供应边界

以下是候选供应契约，不增加公共项目 API route 或 DTO，不改当前 UI，不改变 Link 职责。原生桥接三组协议由主控另行冻结；本目录不能带任意进程命令或启用 native 能力。

### 内容寻址与路由

```text
/mindplus-web/catalog/<indexSha256>/index.json
/mindplus-web/objects/<sha256>/source.json
/mindplus-web/objects/<sha256>/bundle.js
/mindplus-web/objects/<sha256>/asset.<ext>
```

indexSha256 是 **index.json 原 UTF-8 字节 SHA**，payload 不包含它自身的 SHA，避免自引用。HTML/已有前端配置锁定 catalog URL；无须查询最新远端或通过用户输入拼代理 URL。对象路径仅允许其清单声明的固定 SHA/类型，404 是普通静态缺资源，不新增泛用文件下载 API。hash 对象可 immutable；发布 pointer 沿用本站现有发布流程，目录发布和产品发布仍由主控。

原四目录、已取 filters/tags、coreindex、libraryindex 都按原字节作为 source 对象留存。单独 index 是它们的公共投影/版本化关联，不改原文件。coreindex/libraryindex 只供应元数据，本批不把 SDK/固件 ZIP 放入网站或客户端重包。

### index.json 的必要字段（schemaVersion=1）

```ts
type Mode = 'upload' | 'realtime';
type ObjectRef = {
  sha256: string; bytes: number;
  mediaType: 'application/json' | 'application/javascript' | string;
  path: string;                 // 上述静态对象根内的路径
  sourceUrl: string;            // 仅出处，不是客户端任意下载指令
};
type PackageEntry = {
  mode: Mode; kind: 'device' | 'extension';
  resourceId: string;           // 完整 dev-/ext-...@version，区分大小写
  author: string; id: string; version: string;
  compatibilityId: string | null;
  config: ObjectRef;
  main: ObjectRef | null;       // 已锁字节才能非 null
  packageTree: ObjectRef | null;
  cover: ObjectRef | null;
  supply: 'descriptor-only' | 'code-pinned' | 'tree-pinned';
  abiReview: 'unreviewed' | 'reviewed';
  native: {
    coreRef: string | null; libraryRefs: string[];
    firmware: Record<string, string>; // 原逻辑相对文件名，不是烧录授权
  };
};
type CatalogIndex = {
  schemaVersion: 1;
  sources: {mode: Mode; kind: 'device'|'extension'; raw: ObjectRef}[];
  metadata: {mode: Mode; kind: 'device'|'extension'|'stage_extension';
             locale: string; filter: ObjectRef; tags: ObjectRef}[];
  coreIndex: ObjectRef; libraryIndex: ObjectRef;
  packages: PackageEntry[];
};
```

约束：相同 mode/kind/resourceId 唯一；ObjectRef 的 bytes/SHA 必须来自实际取得字节，不能按文件名猜 hash。上传和实时同 id/version 也不合并资源身份。`abiReview=reviewed` 仅表示该包接口已审，不等于执行/编译/实体可用。源码中的名称、description、supportDevices、supportArch、libraryConfig、meta、菜单声明等完整字段留在 config，不在公共投影里臆造或抹掉。

不要求现在为全部历史版本下载 main：目录可有 descriptor-only，但前端选择使用前必须获得该版本的固定 config/main。**不能把 main=null 的条目标为可载入。** 既不在运行时执行最新远端，也不以只展示目录完成整个需求。

### 按需供应与资源文件表

供应按精确包版本开展：发布工具离线确定待供包并锁定 config/main/SHA，再将包资源加入静态清单。运行时前端只请求受信任清单里的对象 URL，不发任意 origin/路径代理请求。原包独立 webpack table 不与主网页或其它包共用 module ID；缓存按 mode/resourceId/mainSha，不按短 id。

`packageTree` 非 null 时内容为 `{schemaVersion:1,mode,resourceId,mainSha256,files:[{logicalPath,object:ObjectRef}]}`。logicalPath 是包内安全 POSIX 相对路径：禁绝对路径、反斜杠、colon、空段、`.`/`..`、控制字符，保留合法 Unicode 并核 NFC 冲突；每路径唯一。先逐对象验 SHA/bytes，再发布 tree/index，不在页面静默修路径。原包 nested libraries、图片和其它资源在这个树里明确记录角色，不能靠任意本地 fs 路径供给。

本轮已取四个包 main/config 是 code-pinned 研究样本；没有取这些包 ZIP，故不能宣称其完整 tree-pinned。未来如需取小板型/扩展资源包构造文件表，应与 native core/工具 SDK 包区分；不依此下载整个 SDK。固件只可作已锁出处/版本记录，直到主控批准其原桥接路径和操作条件，不自动调用烧录。

### 浏览器使用与原 API 边界

前端消费 config/getInfo 和原包接口须通过外部 compat 组件，保留现 OpenBlock UI/VM。原 main.js 是 CommonJS 自启动 webpack 包，不是可直接 import 的 ESM；固定 SHA 供应是加载审查前提，不会自动赋予 host fs/exec 能力。ABI 组件批准前不开放任意 remote eval。缺 ABI/资源时保留原文件与明确诊断。

资源目录不向用户项目存储自动写案例，不改 .ob/MIME/HTTP，不新增登录要求。原项目归档/Sidecar/媒体预算与校验继续沿用已冻结规则；供应清单预算需由主控与部署统一，不用它绕过项目 128 MiB 限制。Link 只接其获批轻量协议，不承载目录数据库、SDK 分发宿主或 Python 编辑器。

## 4. 验收最小集（尚未执行）

目录：四 raw JSON 原 SHA、所有版本 identity 唯一、已选 config/main bytes/SHA 精确、filters/tagConfig 原字节、只已锁对象可访问；不把历史版本行数当卡片数。原浏览器 gallery 分母为 upload 主控 23/模块 376，realtime 主控 15/模块 32；stage 主控分支另有主控捕获的 25 项（18 资源候选+7 内置），不混为实时扩展 32。

导入：同模式 mpcode、另一模式 mpcode、旧 mp 的 pageIndex 0/1/2、多页缺当前页、旧 sb3 启发式未知、未知扩展；分别核清晰诊断与失败原稿保全。本站最终若按用户需求自动恢复模式，另核“无需手选模式但无静默删块”，不要仅照原网页 wrongMode toast 声称满足用户意图。

包加载：至少上传 Uno、FireBeetle-E、一个上传 event/HAT 模块、一个 realtime 主控的固定包验证真实 getInfo/菜单/执行或代码生成链。只静态卡片渲染不作为包兼容验收。全部实际运行需由主控授权的受控环境另做，本报告没有执行。
