# Mind+ 网页包 ABI b521 独立验收（2026-12-07）

结论：PASS，限固定包ABI/受控四样本组件。

source-freeze b521efbf549ec0c1773aa120a8278e4ebccabdd06db0902ca87375068d4b549d及487文件SHA保持；资源lock/freeze出处匹配。独立只读build --check、15定向、strict公开index.d.ts及freeze --check通过、0skip。未运行fixture导出或其它重写步骤。

独立源探针复核原网页Xc58方法源码跨度摘要，literal import表461个路径均是箭头函数内静态字面量import。15项中实际import全部461 ESM证明顶层不执行bootstrap/global helper；只在显式construct新realm执行固定包，无项目嵌入脚本。每代缓存/receiver独立，dispose拒绝未来调用。此是闭包而非浏览器全局安全沙箱。

字面量eval转换涉及14包/412处factory记录，不是14个factory；原strict与来源坐标保留。两种固定Function helper只对批准字面量静态降低，global getter保留boxing/null-global语义，regenerator保留原globalThis赋值。其它动态代码3包继续blocked。探针初版将包数误作factory数及把lazy-bootstrap误归helper，已校正统计，未改产品。

四样本upload Uno/FireBeetle/DFR0027和realtime Uno用真实原构造器、菜单/getInfo、provider及collector，验证完整源、优先级/coverage、事件receiver、单reporter求值/类型优先级、缺端口/版本/foreignSHA/未声明方法拒绝、generation失败无部分结果。实时样本仅假字节transport与明确Firmata状态，args/util/realBlockInfo、yield/Promise/error保留，不冒真握手。三份完整.ino fixture的字节/SHA独立匹配冻结记录。

450定义/4384provider join来自后端独立观测ledger，本分支只读引用，不重复464整批；有函数不等于语义或GUI通过。raw类别/特殊参数保留、opcodeMap空，前端投影和本机资源仍另验。14剩余包/动态依赖与菜单空值不以stub填平。

证据 tests/evidence/mindplus-web-20261207/abi/independent-b521.json；探针 tests/mindplus-web-abi-20261207.mjs。未浏览器/网络/SDK/串口/编译/硬件，当前资源R1保持未提升R2。
