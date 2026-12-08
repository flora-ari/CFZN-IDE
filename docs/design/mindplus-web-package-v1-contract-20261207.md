# 原网页独立包 ABI v1（主控冻结）

批准 `mindplus-web-package-abi-20261207.md` 第1–9节与同名 `.d.ts` 的最小外部接缝，按下述实施边界落实。原来源/静态ledger、464包原config/main、原网页Xc/parameter/core方法的精确位置与摘要均保留；原OpenBlock/Blockly源码或工厂不改。

## 先实施可工作的通用组件

后端负责新 `packages/mindplus-web-abi/`：固定包构造转换工具、独立模块闭包 loader、真实导出constructor/provider绑定与dispatch、原网页 WebCppContext/纯核心/shadow所需闭包。前端继续现 selector reader，并负责随后 runtime ports/Blockly定义投影与现 Library/项目事务接入；不得双方同时改原 adapter.ts。纯包不依赖服务器/本机服务/原UI，不把旧桌面 SourceContext 强转成网页collector。

构建期转换只处理已锁输入：将完整CommonJS bootstrap放在显式创建函数内，保持该包自己的module表/require/cache/helper/静态成员和原receiver；ESM import本身不构建设备或执行bootstrap。14字面量eval只按已核的唯一eval-literal主体静态解码后替换，保留same parameters/strict/this/闭包，原span+decodedSHA+transformedSHA留证；动态eval/Function或未锁源明确拒绝。每个文档/generation创建新的**包模块闭包/缓存与实例**，不是宣称隔离浏览器全局的安全沙箱。跨包同数字module ID不共用表。

固定源数据全部仍abiReview=unreviewed；组件以自己的受审实现表声明精确mode/resourceId/configSHA/mainSHA/transform版本及已验证能力，不改历史资源目录来宣称功能。允许在自有受控环境调用这些已固定源码的constructor/getInfo/menu/生成器验证框架；runtime ports仅提供对应阶段真实或受控实现，定义/导入/保存阶段不允许文件写入、下载、open串口、编译或烧录。缺端口明确报诊断，禁止空getter/no-op/默认0填完成度。

WebCppContext按当前网页Xc真实语义实现或逐原方法提取：addObject完整声明、addSetup priority/coverage、addFunction完整函数、addConst去重、return表达式；原deprecated addCode/addEvent等仍throw，不能用旧同名方法替代。原58方法、基础core/shadow/参数读取及所需helper由来源图逐项闭合；先做IO/serial/DFR0027非main HAT完整链验通，不声称这代替全控制/变量/过程。已有冻结desktop/core/program/context组件不修改。

定义投影保留getInfo单对象/数组、原menu回调/参数类型/字段值/默认值/动态mutation和特殊meta；源完整ID/版与安全本地category ID映射明确关联，注册后碰撞检查。实际block opcode能保留时优先保留；若现VM自动ID处理损失@/.，双向表需显式保全，不能猜拼接。持久绑定由主控下一条精确冻结，不自行加C1字段或改旧1.0/1.1。

## 固定打包 helper 的构建期静态转换补充

根直接核 realtime Uno `be180caa01e804213948449beee57c2dcd5f47d60a2c43d10276e2f0c06015ee` 原 main：UTF16 1734 为 `Function("r","regeneratorRuntime = r")`，116684 为 `new Function("return this")`。这是 Babel/regenerator 全局 fallback 与 webpack global helper，不是工程表达式。准入构建期 AST 精确匹配这些**完整字面量参数／函数主体**并静态降低为普通函数／现代 globalThis 等价 helper；现代目标环境含 globalThis，构造器执行阶段不得再调用 Function/eval。参数、调用／new 的接续和 this 返回语义须留证；全局 fallback 仍须明确登记，不宣称包闭包就是 global sandbox。

同一固定已锁源码集合中重复的完全相同 helper 允许用同一变换规则，但每处原 mainSHA／span／表达式及变换后 SHA 均单独登记。其它 Function／eval 参数、拼接或动态函数体继续明确拒绝，不扩成通用字符串编译器。生成 lazy import 表的每个路径必须为字面量，Vite 才能纳入最终代码分块；ESM import 仍不得运行 bootstrap。

## 必要受控验证与全量接续

四固定样本为上传Uno0.0.7、FireBeetle-E0.0.7、DFR0027 0.0.3、实时Uno0.0.3。核constructor/getInfo动态menu/provider receiver、serial默认9600 priority9/显式begin覆盖、pinMode setup清理、HAT函数头与next函数体、value precedence与每输入一次、两代模块状态隔离。实时只用实际args/util/Promise与假字节事件transport，保持yield/错误，不把undefined转0。定义与生成可用、native库齐备、实际硬件分别记录。

保持全464 ledger；4个尚未提到的getDevice查真实继承/包装，不能填空。逐项将特殊block type/metadata/闭包端口/运行资源纳入真实测试，未支持项具体诊断；框架或4样本通过不能作为全部376/32功能结项。native端只引用正式轻量bridge v1；原库、toolchain供应与IDE镜像另外实施，不在本纯组件安装。

先交可执行核心组件源码冻结与必要定向，前端可据公开types实现外部投影；只要公共内部types变化先报主控。主控最后同包原GUI/存储重开和真实可编译源联调，不实体烧录。
