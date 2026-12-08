# C4 原上下文与程序段收集契约

2026-12-07，主控批准原后端在 `packages/mindplus-codegen/context/` 实施。采用modules/CONTEXT-PROPOSAL.md的已核20项原586函数语义及范围证据；modules/core/program已冻结源不改。本批完成真实可调用的SourceContext及独立程序段收尾，不以空方法或仅类型声明交付。

公开工厂 `createSourceContext({snapshot,sourceBoard,namespace,limits})` 每次新建全量状态；公开受控header进入/退出、当前代码通道与 `finishSections()`。sourceBoard只允许固定已审来源表，host profile另记录，不以USB/名称猜。getBoardName仅为原标签函数，不命名为getRealBoard能力接口。getPin及series/owner大小写规则按原实际来源与菜单，不把原esp32套给本站通用板。

addObject/addSetup/addSetupTop/addSetupMain/addSetupMainTop/addConstant/addFunction/addEvent/pushArray/getArray必须实现原登记、返回、首写/coverage及空串覆盖，source参数/静态范围逐项记录。特别保留：addObject是检测任意分号而非仅末尾；addFunction接原code对象/数组而非强转字符串；addEvent的声明id与当前header不同；addSetup路由是threadNames匹配才进线程、否则main；getArray返回完整对象与原item引用。无能力或非法调用给节点诊断，不能补默认值掩盖。

内置模块共享原builtin ID域，不能按每个模块分域使原共享Wire/对象声明重复。第三方前缀用显式来源tuple隔离并发布 `ccraft-code-key-v1` 规则，保存的原ID/源码名称不变。内部Map或记录实现不得改变原有效输出顺序：原Object键中的array-index型键先数值序、其它键按首次插入，coverage覆盖不重排。编码identity键与原排序键分别保存，避免把所有键编码后误改顺序。

每代状态含include、constant、object、function/procedure/event/thread、array、module变量及特殊字段；从原init核各字段初值，不臆造Chart/MQTT默认值。生成期随机ID先保持明确未决，模块级serial是C++符号字符串的每代状态。缺header不自动创建任意事件；只由验证后的driver提前进入对应容器，退出句柄必须属于同一context且正确嵌套。core符号/过程ID仍由C3负责，不绕过其稳定命名。

当前code通道保留原return与addCode区别：逐节点调用前清空通道，原函数return原样单列，不全局自动写addCode。主setup/loop及事件body须由受控driver按已审root归属接入，不因一个header名字就把所有代码塞进loop。收尾按原顺序：标签/include/define/变量/声明/constant/object/setup/loop/thread/custom/event/constant函数，setup内部top/init/body；include按原代码长度稳定排序。finish返回不可变sections/fragments、依赖和诊断，保留source节点位置，不能执行文件系统/native或联网。

运行中array item引用按原语义可见；最终输出复制/冻结，与后续生成隔离。预算沿现程序：生成文本8MiB、入口1MiB、中间累计32MiB；超限完整失败不截断，limits只能降低。原有效调用语义必须有真实collector输出验证，invalid边界明确报错，不宣称原件本身所有异常输入都有效。

本批同时提供 **C3窄section-sink接入提案和类型草案**，选择单个SourceContext工厂/section owner方向，不复制两套活跃setup/声明表。C3仍持有符号/过程身份及walker；后续公开sink负责所有实际输出登记，trusted module facade可通过明确bridge调用C3代码通道。提案需列完整方法/数据类型、core声明与module声明的冲突和排序、root/header事件元数据、NodeSpans映射及默认C3行为如何保持。现在不读C3 private fields、不改其签名或实现；主控在前端当前C3接缝稳定后统一批准bridge及事件IR扩展。

独立验收包含原20函数来源、重复/清空/覆盖/键顺序、事件id/header差异、thread/main初始化路由、数组去重/引用/缺项、代码两通道与每代隔离、source pin菜单、预算失败。再经已冻modules真实调用选有代表性的模块产出完整C++并交隔离原SDK编译，明确它是受控driver来源而非GUI。复杂31组/字体/原自由未决及全部实际GUI、依赖、板型继续后续闭合，本批不作为全量完成。
