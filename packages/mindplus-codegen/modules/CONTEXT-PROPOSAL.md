# 原586纯上下文接缝提案（待主控冻结）

本批只实施来源组件；不改core/program，不依赖C3私有字段。以下语义静态核于 `.runtime/mindplus-sensor-20261207/modules/586-20773009.js`，对应应用层586，原factory SHA `2c5468e4c94fd1f5e0bb7a242dc621512fd82316bc4fc0a9a558fd9beae798fe`。20项函数范围/正文SHA见context-source.json，不执行其factory。

## 登记返回及覆盖

|原方法|精确登记/返回约定|
|---|---|
|addObject(id,type,code,coverage)|code无任何分号时追加`;`；按getCodeId登记type/code；默认已有则false，不存在true；coverage替换并true。不是返回对象名。|
|addSetup(id,code,coverage)|当前header在threadNames内则用该thread，否则main；写setupInitCode；按undefined判断首写，coverage可替换空串；返回是否写入boolean。额外第四实参不被这个方法使用。|
|addSetupTop|相同header选择，写setupTopCode，首写/coverage与返回boolean同上。|
|addSetupMain/addSetupMainTop|明确main的setupInitCode/setupTopCode；不能随当前事件漂移。|
|addConstant(id,code,coverage)|写constant；已有项默认不替换，coverage替换含空串；返回boolean。|
|addFunction(id,type,name,args,code,coverage)|typeof code必须object，否则false；原code数组/对象存constantFunction，声明存funcDeclaration；coverage或不存在才替换并true，否则false。不能按String(code)替代。|
|addEvent(id,type,name,args,coverage)|依赖function[currentHeader]已初始化；coverage或该header.func为空时写函数头、前置声明并把type设event，返回true；否则false。id决定声明键，currentHeader决定函数体容器，两者不是一回事。|
|pushArray(id,name,item,length,repeat,coverage)|无显式返回值。首建/coverage复用记录并重设name/item；string→单项数组；object按repeat决定是否removeRepeatArray；其他输入置单个空串。已有且无coverage则concat，repeat=false去重；始终更新length。|
|getArray(id,lineFeeds)|返回对象`{code,name,item,length}`；按flag选单行或换行initializer。不是只返回code，不要丢item引用/长度语义。缺项返回code/name为空串、item为空数组、length为0。|

getCodeId原为thirdexAuthor+thirdexId+id；当前内置来源没有第三方前缀。新context建议显式包身份域与每个生成事务的Map，不依赖拼接碰撞；如改变键编码必须冻结映射规则，保留相同来源ID的首写/coverage语义。Map插入顺序与覆盖不重排应明确测试。

## 段落与生命周期

原init重置include/constant/newTask/constantFunction/userCustomFunction/variableList、thread/function/array等状态，main下建立setupTopCode、setupInitCode、setupCode、loopCode；currentHeader随当前顶层启动/事件/过程变化。一次新生成必须新建所有这些表，不能在来源ESM模块放可变跨工程单例。

原finish顺序：提示→标签→include→define→变量→函数声明→线程声明→constant→object→setup→loop→子线程→custom函数→event函数→constant函数。include按代码长度稳定排序。setup中严格为setupTopCode→setupInitCode→setupCode；loop按loopCode顺序。事件/过程不是塞进loop的字符串，它们各有header、body、声明和输出段。

建议新增一个受控ProgramContext工厂（接口需另批批准）：`createSourceContext({snapshot,sourceBoard,namespace,limits})`，公开明确登记能力和`enterHeader/leaveHeader`作用域句柄；每次生成单独状态。收尾`finishSections()`返回不可变sections/fragments、依赖与诊断，不直接写文件或执行native。不得让组件访问C3私有headers/frame/model/sections。

## 板型和特殊状态

getPin不是Number(pin)：原esp32按掌控板P/Y/T/H/O/N映射27/14/12/13/15/4；telloesp32、pico另有枚举规则。本586实际有getBoardName，把arduino标签映uno、arduinonano映nano、esp32映mpython；它不是getRealBoard，本factory没有后者，不用标签函数冒充硬件能力解析。getRealBoard若来自其他provider须另核来源。必须固定真实source board registry和源菜单ABI，host profile仅是独立编译目标。未知菜单/源板先诊断；不能把本站通用ESP32名字解释为掌控板。

事件/Chart/MQTT缓存、数组、bitmap与模块级serial均按一次IR生成事务隔离。serial保存C++UART符号字符串，不是系统COM句柄。随机client ID需明确输入seed/ID策略；未批准前保留不确定性标记而不全局Math.random。字体模块265的Buffer/document出口、模块委托、自由未决留后续，不能为本批context整体载入原依赖。

## 怎样接C3

C3现仅公开generateProgram及可信同步emitter；没有context工厂或事件/数组/对象段导出能力。不能用其EmitterContext的索引签名作为访问内部状态的许可。建议主控批准以下最小新增接缝后再开发：

1. 在新独立context包实现上述表和方法，保持实际返回值/coverage；先固定IR验证对象/事件/数组状态及输出顺序。
2. C3将受审context工厂作为明确可注入能力，或导出窄的section接收接口；两个方案由主控统一，只选一条，不复制两套独立setup/声明表。
3. walker在已有明确root phase和procedure作用域外，新增经验证的event/header IR元数据；调用前打开header容器，确保addEvent不会访问不存在的function项。事件顶层与substack的ABI先明确，不能将任意参数名字当事件体。
4. symbol/procedure命名仍由C3稳定scope/ID策略负责；source context的对象/常量/数组命名与第三方前缀要有独立版本规则和冲突诊断。
5. 库声明、对象声明和初始化的依赖要求随调用返回；没有native资源不阻断预览，但不标可执行。原空体和return-only方法按owner规则单独审核，不统一捕获return。

最小验收应覆盖：重复id首写/显式清空/覆盖不重排；事件id与currentHeader不同；main与事件setup路由；array重复/去重/coverage/缺项返回；C3保存快照迟到不混状态；两次生成全隔离；source-board菜单与host profile分离；所有缺能力在执行前失败。提案批准前不修改任何现有C3接口。
