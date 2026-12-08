# C3窄section-sink接入草案（尚未批准/实现）

选择**单个SourceContext作为输出段owner**。C3仍拥有不可变IR验证、typed symbols/procedures身份、source snapshot与walker。不能一边让C3原Sections写setup，另一边让SourceContext再写另一份。只在主控批准后改C3公开接缝；本包没有读取其任何private字段。

完整类型草案见C3-SINK-DRAFT.d.ts。声明里的draft方法是后续接入目标，不冒称当前实现已提供。当前可用collector接口见index.d.ts。

## 最小新增接口

建议C3增加可选、构建时可信的 `sectionSinkFactory`，缺省继续现有行为和原输出字节。选入`source-context-v1`后，所有include/define/typed变量/声明/object/setup/loop/event/function登记只走sink；C3不再维护另一套活跃段表。文件打包、预算终审、文件SHA、额外文件列表继续由C3公开封装层负责，不归sink做文件IO。

factory只接捕获snapshot、真实sourceBoard、独立hostProfileId与下调预算。事件IR尚未冻结，不能通过任意header字符串偷开event能力。RootHeader必须来自已审root映射，含phase、scopeId、nodeId和可选procedureKey；driver按栈进入/退出，句柄不得跨context复用。普通main setup/loop、thread、custom与event分开；addSetup只有threadNames匹配才进入thread，event下仍进main。

## typed身份与声明

C3通过registerTypedDeclaration/Procedure交稳定scope/ID、实际cppName、固定typeId与已审initializer fragment。不能重新用显示名查找，也不能把原source.addVariable的前缀策略叠加在C3名称上。SourceContext的typed模式将原变量登记视作对现有identity的引用；一条symbol只输出一次声明。同scope+symbolKey不同type/name/initializer必须诊断，不首写吞掉。全局number仍volatile float，局部/参数float。

原source默认声明没有运行initializer；C3 initializer是明确IR语义。bridge只能接C3已验证值，不能从监视器或raw保存值臆造启动状态。legacy raw变量与typed声明不可在同一slot重复输出；typed模式的getVariableCode必须从唯一声明表收尾，不再输出另一份raw variable表。原对象/常量/数组继续共享builtin code-ID域；与typed cppName碰撞应明确失败，不自动改写用户保存名称。

## 源调用、命名与状态

walker逐输入边生成、保留原优先级和参数对象；beginNode只清当前代码通道，module原return单独返回。readNodeChannel不接收return兜底。值tuple由walker消费，statement由显式phase写入sink，不能把reporter当statement或仅按header名字推loop归属。

namespace由已审driver给出，IR不能传函数/URL启用插件。builtin源调用临时进入共享builtin域并恢复外域，第三方identity用ccraft-code-key-v1；原排序键与编码key分离。对象、事件、array与MQTT/Chart/模块变量都属于本代context。循环内生成不得把传感器值全局memoize。serial状态是生成C++符号，不是物理COM。

## 排序、冲突与NodeSpans

沿原Object规则，array-index型原排序键先按数值，其余首插入顺序；coverage不重排。第三方编码不能把原numeric排序变成编码文本插入序。finish保持提示/标签/include/define/变量/声明/线程声明/constant/object/setup/loop/thread/custom/event/constant函数；setup里top/init/body。

同code-ID的登记行为按具体原方法：include/constant/setup默认首写、coverage可清空；addEvent使用当前header容器，声明id另存；addFunction保留对象/数组和原boolean；数组保留repeat/去重/引用。不能用统一冲突策略替代所有source方法。typed身份冲突是另外的错误域。

TrustedFragment携带原nodeId，sink返回每段来源范围，再由C3拼文件并偏移。能精确对应则exact=true；原文本规范化/重复片段无法唯一对应时只给容器范围exact=false。不能猜精确token。声明、初始化、事件头/体分别保留node/symbol身份；额外文件也由公开打包接口关联来源。

## 保持旧行为及验收

这次没有改C3签名、实现或前端。后续默认路径继续原固定IR输出；新owner显式选入。测试先比较缺省行为不变，再比较source-owner的初始化/声明唯一性、整数键序、覆盖清空、main/event/thread路由、异步快照隔离和source pin菜单。三板fixture与原SDK编译另记；native资源未解析时保留预览及依赖要求，不给执行成功标记。复杂31、自由4、字体、随机策略和实际GUI继续后续闭合。
