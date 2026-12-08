# 真实模拟气体传感器项目独立验收（2026-12-07）

状态：独立转换/原VM与定向测试通过，待最终开发GUI生成C++文本核验收口。

原件：模拟气体传感器.mp SHA d1d76d65f01355401648aa2d17036819c1036a539a46e80b04f4fca3bc4e0993；独立mpext SHA302dc94af532ef49ac1e5feaf971b1f462704b66a29eef68c22466bd49c53735。默认page1，12积木，FireBeetle、9600、两次MQ2/IO36、空比较阈值。包内main.ts与独立mpext相同，libraries.zip有差异。无扩展源码执行。

独立执行：真实样本路径显式指定后mindplus-compat.test.ts 4/4无skip；首次默认路径未找到的2skip不计PASS。App import取消/失败定向1/1 PASS。可信模块菜单/引脚/逐操作数求值/源码审计拒绝与buildModuleIds过滤通过；generator局部测试使用明确facade，非真实GUI生成。

实际converter→原VM（本站deviceRegistration注册FireBeetle）→save/reload通过，12原ID、两Sensor/PIN及模块标识保留、空阈值保留。module仅公开runtime API登记身份，未执行归档扩展，也不是完整adapter/toolbox挂载。无renderer原VM将部分SVG换默认素材，VM证据仅7媒体引用闭包；转换前后原媒体逐字节保持由真实样本4测试核实。证据source-inventory.json、vm.json。

13源码freeze逐摘要一致。CLI调用链只读确认openblock通过buildModuleIds过滤sourceOnly后提交hardware-controller builds，mindplusCompat不送Link moduleIds。原GUI完整字节/API63文件/9保护文件保持由主控最终包审计提供，非本分支重复执行。

原Mind+空text生成0的依据来自主控REA/Craft静态链，引用docs/design/mindplus-sensor-import-investigation-20261207.md及mindplus-insensor-semantics-20261207.md；UI空文本不改。本例真实生成应全项目两次analogRead(36)，比较局部一次，>=0。

未操作实际服务、串口、烧录或部署；最终GUI与C++证据将注明开发来源。

## 实际C++独立断言

开发最终bundle GUI生成sensor.cpp，346B，SHA c158b107bc27b6841973fc3fdb57f81936c14aad2c79afc2039f8d3deb2d13bf，本分支文本断言PASS：Serial.begin9600、println气体指数、print analogRead36、全项目两次ADC/比较局部一次、>=0、loop存在。证据cpp.json。GUI首轮内联text误当blockID是fixture问题，产品未变；最终save/reopen报告仍待确认，不提前记GUI完整PASS。

## 最终GUI来源附记与结论

开发最终gui-sensor.json result=PASS（033354认证包），主控已复核：实际chooser→page1→原GUI生成C++→OB导出再导入；模块、两传感器菜单、12连接、空阈值与手动稿保持，pageerror0，无串口/编译/烧录，13freeze稳定。路径apps/web/evidence/mindplus-sensor-20261207/gui-sensor.json。该浏览器执行属于开发，本分支只读核结果并独立验证其C++；不冒称本人执行GUI。

最终结论：本轮候选未发现发布阻断。独立原归档/转换/原VM往返、4真实compat+1App定向与C++断言通过，最终GUI由开发提供。此前pending现已补齐；实际服务器安装及公网验证仍由主控负责。
