# Mind+ 网页范围独立验收计划（2026-12-07）

本轮先制定计划，待主控发布新的 web 契约和实现冻结后执行。参考入口为 https://ide.mindplus.top/upload/projects/editor 与 https://ide.mindplus.top/realtime/projects/editor。本轮未访问参考网站、启动浏览器/服务、运行旧套件、准备SDK或操作实体。

## 基线与范围

只读 `.runtime/local-rollback-current.json` 记载部署081610、源073659、234源文件恢复及33未发布文件隔离。该历史记录下载仍为0.1.7，不能当本轮0.1.5身份证明；由主控冻结最终恢复版本/摘要和网页实际旧接口能力。docs/api-contract.md头部当前仍为暂停记录，新的用户恢复仅授权本计划，不据下方旧EngineHost/B2批准恢复实现。

以当前网页实际主控目录、模块目录、两模式及板型关联为分母。历史桌面167 C++/75 MicroPython/89 Python注册表和pure组件数量不替代网页分母，不恢复桌面全引擎验收，不新增Python代码编辑。现有IDE界面保持，VM/Blockly不可修改。

历史网页证据可追溯至 docs/design/mindplus-link-web-boundary.md、.runtime/mindplus-board-selection-20261126/{mapping.md,focused-excerpts.txt}。其11月原站bundle身份与静态逻辑只作线索；新网页bundle/manifest须独立锁日期、URL、SHA、工具EvidenceID及源码范围，不能将旧证据冒当前目录。

## 网页目录与两模式矩阵

主控取证后建立逐项账本，最小键为网页版本/模式/主控ID/模块ID/语言或编译目标/版本条件；显示名称、别名与namespace另存，不按同名合并。每条关联注册入口、显隐/禁用规则、菜单和字段、加载资源、生成器及依赖身份。重复/动态/未解项单列，所有实际目录项都有去向，统计分母不静默删未支持项。

分别记录“存在、可见、可选、可加载、可编辑、可生成、可准备、可编译、可运行、可往返”；未知与不适用分开，不以资源200/下载完成或方法可调用标运行成功。首次以精确目录对比排遗漏，再按共享实现分组定向验证；每板型差异、独立loader/协议/菜单仍独立覆盖。最终报告给完成/拒绝/未决数量与具体ID，不以首批代表样本称全部通过。

## 真实导入与原稿事务

使用有来源SHA的真实网页可获得项目（保留原件），核主控/模块声明、opcode、fields、inputs、mutation、变量/过程/类型及媒体闭包；derived样本明确标注。两模式和板型条件不能由改后缀、删未知块或假源码满足。无对应真实例程项保留未覆盖状态。

目标覆盖普通OB/SB2/SB3、既有MP/MPcode及C1完整文档原路径。导入成功后经实际原VM/GUI编辑、保存/重开核内容；未知opcode/参数/菜单/扩展/板型明确诊断，替换前拒绝，不丢块、不猜默认、不执行原MP/MPEXT脚本。128MiB压缩/256MiB展开/projectJSON5MiB及现有资源限额保持。

取消选文件/选页、dirty取消、解包/媒体/加载失败都保持原稿、完整文档、活动页、dirty、手动源码与硬件上下文。页切换/晚响应/新建后旧结果不得覆盖新稿；首次无选择不自动猜板或端口。已有新建保留与模式缺项提示只做受影响回归，不扩修旧场景清单。

## 资源加载与 Link 0.1.5 边界

按真实网页加载依赖图核JS/定义/翻译/图标/媒体/编译资源的URL、版本、SHA、许可、缓存和缺文件行为；loader重复、并发、取消、失败重试及实例切换不串板/版本。同依赖共享准备不重复POST；目标A准备不改当前B；未知总量不造百分比。准备完成不自动等同选板、运行或原生库可用，选择/完成时机以新web契约为准。

Link固定0.1.5既有职责及已冻结旧DTO；不引入EngineHost/B2/新引擎路由，不靠0.1.6/.17编译证据证明.15兼容。先用假HTTP/假设备核实际网页请求路径、参数、状态/错误包、capability旧版本fallback、取消、游标与互斥，无真实准备或下载。编译需真实板目标/源码/已支持资源；上传额外要求确切端口和原所有权交接；实时连接/固件握手与服务就绪分离。资源不支持时明确反馈，不新增Link职责强行闭合。实际编译或实体运行如另获授权，由指定主控执行并单独列证据。

## 假设备竞争与界面保护

用真实controller/session/loader及隔离fake网络覆盖：重复点击仅一次动作；准备/生成/编译中切板、改源码、取消或新建；A晚成功/失败不覆盖B；Link掉线/换instance清过期能力；无端口、端口消失、占用、释放/恢复失败；取消后重试与dispose迟到结果。端口/参数/有效session按现契约保持，绝不自动物理连接或重连。

当前UI作为基线：主控/模块库尺寸/排列/图文/帮助/按钮与两模式入口不扩改；新增资源状态若需要展示须主控明确批准。检查真实组件事件可达、焦点/取消/错误，不用SSR冒浏览器几何。保护原VM178及Blockly15工厂字节，并核legacy/fast完整对应范围与许可/品牌资产；外部适配不得补丁工厂。冻结后仅跑受影响测试/必要类型检查，主控统一build；实际最终GUI由授权运行器验证并记录其来源。

## 执行门槛与交付

开始实现验收前须获得：新web契约、当前网页目录及依赖证据、Link.15身份/旧接口表、源freeze与认证产物、已知未支持项。未冻结前仅只读准备，不测半成品。所有自有QA放 `.runtime/qa/mindplus-web-20261207/`，独立报告/小证据放tests，不依赖旧D:/CCL目录。

交付分开列本人执行的源/模型/假网络测试、开发最终GUI、主控发布/编译与硬件证据；每个阶段标精确版本/SHA、样本真假、未覆盖项。阻断条件包括目录漏项、静默丢内容、未知参数被猜值、旧接口被新引擎替代、状态竞争改稿或原VM/Blockly变化。未验证的真实运行不以模拟PASS代替。

## 首个最小修复：单 INO 复用 Link 0.1.5

待主控冻结前端patch后优先验收，当前不运行候选。目标是移除新EngineHost作为必需条件，使已验证的真实gas/Uno typed源码，在单INO、无额外文件、无未知库的条件下复用.15旧build/upload。不能为fallback丢弃文件、include或依赖，也不能把其他板型宣称为.15可编译。

必要正例使用真实gas/Uno导入产生的当前typed源码，断言旧接口实际收到完整源码，sourcehash与生成结果一致；实际选板/profile/确切端口沿原逻辑传递，build返回的真实buildId仅用于对应upload，不伪造新票据，不调用新EngineHost路由。默认分流不改稿、不触发自动连接或实际作业；取消和失败提示仍可达。

必要负例为多文件、额外资源、未知库/未闭合依赖、目标不支持、过期源码hash或buildId：明确拒绝或要求既有合法路径，不截取首文件后继续，不猜工具链/库/板型。用受控fake旧HTTP核一次点击只一次build/对应一次upload；源码或板/端口变化使旧结果失效；取消前后、占用释放/恢复失败及迟到响应不改新稿、不泄漏所有权。

网页目录新实证口径（来自主控，待读取其锁定文件定位/摘要）：两模式主控23/15、模块376/32；raw含版本110/39/801/109。captured-json.json与gallery-observed.json为来源入口。展示去重数与raw版本数分别作为覆盖统计，不相互混加；这些目录数量不是Link.15编译能力。主控冻结后核其精确文件/模式对应、版本与哈希，不凭此预先宣布全目录支持。

## 两文件 .15 patch 冻结后的精确独立验收

依据 docs/design/mindplus-link015-compile-frontend-20261207.md，预计仅legacy-cpp-submission.ts与hardware-controller.ts产品变化。收到source freeze后先逐SHA核对，再复用cpp-lifecycle/hardware既有入口；不新增服务端口，不测旧候选。所有/engine/*假HTTP固定404，同时请求记录必须为0，不能以处理404成功掩盖仍请求新引擎。

| 验证组 | 必要证据 |
| --- | --- |
| 真实生成正例 | 用原Uno和气体canonical真实生成的完整result/capture输入，actual controller→fake旧HTTP；一次build，真实返回buildId/sourceHash后恰一次upload；compile-only无port且0upload |
| 单文件/依赖 | 空依赖与合法arduino-core均允许；entry/path/sketch.ino、cpp、UTF8 bytes/SHA及当前code逐项一致；未知依赖/额外文件即使entry正确也0prepare/0close/0POST；不靠include猜库 |
| 完整票据 | 文档/页revision、类型、包/模块、所有输入、定义身份、device/profile真实{id,deviceId,chip,fqbn}、Link instance均捕获；无profileIdentity时null，不伪SHA；相同code但其余snapshot改变也阻止upload |
| 异步窗口 | capture/prepare后、build终态、刷新端口后、真实close await后每个窗口注入改稿/切页/选板/端口/实例变化或取消，均不提交过期upload，已知build记录保留 |
| 创建未知 | build/upload POST丢响应不重发、不切engine、不造UUID/buildId，不虚构终态/对账路由；busy和未知状态保持，不自动恢复端口抢任务 |
| 已知取消 | 当前旧jobs/:id/cancel实际ID；响应未到先pending，收到job才取消；轮询不可达不等于已取消，真实终态前不释放未知占用 |
| 所有权恢复 | 仅本页实际已连session关闭一次并按原options恢复一次；原未连接不自动open；他人会话不关闭；restore失败保留真实job/log+restoreError；端口消失不猜USB替代 |
| 未受影响 | 普通OB/原生/手动稿仍旧分支；现模式/缺项提示、new-only硬件保留沿原契约，不借修compile改变导入模式 |

所有负例同时检查原稿、dirty/保存身份、source对象与端口参数未被转换函数修改。真实原GUI导入显示/保存重开和编译交叉属于指定运行器/主控证据，不能由fakeHTTP或text匹配替代。

用户最新要求导入无需预先选择上传模式：当前只记录为待主控统一原网页精确流程的验收项；不先用旧“必须upload”期待约束开发，不自行猜导入后自动切模式或取消语义。新批准轻量桥接由Native另行设计，不恢复旧engine；本补丁不扩展其协议。

## 静态资源供应 v1：待冻结后的独立检查

依据 docs/design/mindplus-web-resources-v1-contract-20261207.md，仅准备，不运行正在实现的packages/mindplus-web-resources。分母为4 raw全部版本，不能用研究最新464包代替网页selector：upload23设备/376模块，realtime15设备/50原模块身份；32硬件模块与25舞台观测需另按来源分类，不能直接相加或把全部50都投影硬件。

冻结后先核4 raw SHA与captured-json原字节、全版本唯一键(mode/kind/resourceId)及版本记录覆盖；核filters/tags按实际URL及缺项状态、core/library原索引字节。独立重建两次比较完整index与对象清单，必须无隐式网络、目标代码执行或安装，不写public/dist。

采集摘要由主控提供：464研究最新包、928 config/main、34,721,390B，HTTP200且id/author/version一致。验收时对928已取对象实际bytes/SHA/size/身份逐项核对；相同字节可共享对象，但模式/身份关系不可合并。未取main旧版仅descriptor-only，无伪main、空实现、假SHA或自动升级到最新。research版本与网页selector/项目固定版分别校验。

校静态对象路径、类型、SHA链与固定前端pointer：index不含自身SHA、不接受用户URL/latest；实际字节hash，不用源URL字符串hash。index/config/JSON/main各8MiB、源总96MiB，预算与项目128MiB分离。packageTree为null，未取得原图cover为null；无闭包证据不得tree-pinned，code-pinned不等于abiReview或运行ready。

交付只证明静态供应，不证明CommonJS包ABI加载、编辑/生成/实时/本机编译。后续loader须审realm隔离和数字模块ID不混用，项目嵌入JS不执行，VM/Blockly保护不变。Native薄桥由指定主控设计/验收，本分支不跨repo重复新host测试。

## 直接导入 v1：覆盖旧prompt用例的最新准则

以 docs/design/mindplus-web-import-v1-contract-20261207.md 为准，等单独freeze后执行。本条替代此前计划中“导入询问选页/取消prompt”的旧期待：新Mind+原件不prompt、不增加模式选择或前置配置、不auto导航；真实programMode优先由GET_PROJECT_JSON读取，不能猜当前板/端口/后缀。

真实gas(pageIndex=1)/Uno在upload直接导入，真实实时页在realtime直接导入；相反模式明确提示归属且0LOAD/prepare/detach，原稿/title/dirty/保存身份/设备串口不变。mpcode按config.appInfo.id；旧mp/Mind+SB3数字pageIndex优先，再按合同旧识别表，不按首个非空页猜；invalid/未知/缺当前页/Python2/MicroPython均保持当前稿明确拒绝。

通过准入后使用当前模式页，全部其他raw页/包/媒体保全；标准OB/SB3和完整C1沿既有原样路径，不重新转换或添加模式拦截。已发布迁移身份/定义不重写。两实际文件选择入口都需无prompt/无模式弹窗的证据。

在读取模式、转换、dirty确认和LOAD前窗口注入真实模式或文档变化：最后模式变化取消候选；文档变脏仍需替换确认，取消0LOAD且原稿保持。未知扩展、素材缺失、转换失败均0准备/编译/运行/上传。仅本批准入语义变化，不恢复Python编辑或旧EngineHost。独立源/模型先验，最终同包GUI由指定运行器验证并清楚归属；不执行用户程序/实体。
