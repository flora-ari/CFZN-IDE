# SourceContext：真实原段收集器

每代独立工厂 `createSourceContext({snapshot,sourceBoard,namespace,hostProfileId,limits})`，提供受控header栈、逐节点代码通道和finishSections。原586的38个collector/收尾辅助函数保留为原function expression，原init/finish另记范围和SHA；来源见source-manifest.json。未执行原factory/bootstrap。

使用例见fixtures/export.mjs：已冻结Arduino module发射pinMode/digitalWrite，core发射delay，经真实collector输出完整C++。这是固定受控driver，不是GUI或canonical→IR已经接通。复杂模块/字体/自由未决仍拒绝，native SDK编译由独立QA记录。

## 命令

```powershell
node packages/mindplus-codegen/context/tools/source.mjs --check
node --test packages/mindplus-codegen/context/test/*.test.mjs
node apps/api/node_modules/typescript/bin/tsc --noEmit --strict --lib es2022 packages/mindplus-codegen/context/index.d.ts packages/mindplus-codegen/context/C3-SINK-DRAFT.d.ts
node packages/mindplus-codegen/context/fixtures/export.mjs
```

重新整理来源时运行source.mjs去掉--check，再审阅差异。原ASAR总包不重hash，原renderer摘要/方法范围固定校验。原许可及notice沿../core/NOTICE.md和../core/notices；源码来源不泛化为所有native库许可。

## 调用

先enterHeader({id:'main',kind:'main'})，逐节点callModule或beginNode后调用已审发射器，显式appendCurrentCode('setup'/'loop')，最后leaveHeader(handle)。event/custom的body只能进对应已进入容器；thread仅由driver明确建立。finish要求句柄全部按序关闭。缺header、foreign/stale句柄、错误phase、reporter当statement都明确失败；错误锁存，finish返回ok:false与空text，不能发布半份程序。

callModule保留原returnValue和当前code两通道，不自动将return变addCode。内置来源调用始终切到共享builtin域，结束恢复外namespace。第三方key版本ccraft-code-key-v1用[版本,author,extensionId,原ID] tuple编码身份，排序仍按原拼接排序键；builtin为原ID。字典的ownKeys按Object规则处理array-index键，coverage不改首插位置。原用作关联表的数组采用字典存储，避免稀疏length副作用；不把记录表当真实JS列表。实际array.item保持原数组引用。

addObject检查任意分号，返回boolean；addFunction保留原对象/数组及boolean，不强转字符串（最终不能join的原对象会得到完整输出失败）；addEvent声明id与header容器分开；event的addSetup仍进main，threadNames命中才进thread；getArray缺项返回{code:'',name:'',item:[],length:0}，运行中item引用可见。最终sections/fragments/dependencies是复制冻结结果。

init核定ChartWidgetID=1，MQTT Topic_0至Topic_4为0，其他表/数组按原含义初始化。moduleState每代新建，不恢复上一工程serial或随机状态。默认语言仅用原default标签生成注释，不载入应用Intl包。未知方法不补空函数。

sourceBoard是原来源身份，hostProfileId只是独立provenance，绝不驱动getPin。固定来源表见SOURCE_BOARDS。getPin/getBoardSeries用原代码及原585表，getBoardName只是标签，不伪装getRealBoard；原FireBeetle E owner小写规则保留。原pin helper对非菜单表达式的透传不表示其native宏/引脚已经有效，前端/IR规则和SDK仍需分别验证。本站通用ESP32不能凭名字复用掌控板P/Y菜单。

收尾按原提示/标签/include/define/变量/声明/线程声明/constant/object/setup/loop/thread/custom/event/constant函数顺序，setup为top/init/body。include按长度稳定排序。entry最多1MiB，全部文本8MiB，中间累计32MiB；limits只可降低，超限完整失败。dependencies仅说明所需header，resolution仍unresolved；没有编译/执行成功字段。fragments为UTF16范围，无法唯一对应时exact=false的容器范围。

本包未接C3私有状态；C3-SINK-PROPOSAL.md与C3-SINK-DRAFT.d.ts只是下一接缝草案，选择唯一SourceContext owner，等待主控统一bridge/event IR。core/program/modules冻结保持。
