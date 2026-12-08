# Mind+ C++ 来源 modules 组件

全部167项状态目录，130个独立原生ESM class、615个原方法（按选中class实际求和）。这是来源/调用基础，不自动开放palette、GUI、板型或native执行能力。复杂31、自由未决4、无输出/无方法2项保留原目录和具体拒绝诊断。

## 可重现

项目根执行：

```powershell
node packages/mindplus-codegen/modules/tools/generate.mjs
node packages/mindplus-codegen/modules/tools/generate.mjs --check
node --test packages/mindplus-codegen/modules/test/*.test.mjs
node apps/api/node_modules/typescript/bin/tsc --noEmit --strict --lib es2022 packages/mindplus-codegen/modules/index.d.ts
```

生成器读取已批准audit及锁定ASAR成员，逐source/factory/function/descriptor/body SHA校验，只解析AST，不执行原factory、require或bootstrap。`--check`只比较。每个class独立模块保留原名称，使用原function expression及原生defineProperty；函数名绑定、class静态引用、参数、body、getter/setter与descriptor属性保持。构造器移除及每个丢弃导入的零自由引用证明在manifest中。原注释随function expression保存，许可出处见NOTICE。

## 公开入口

```js
import { moduleCatalog, invokeModule } from './index.mjs';
// context 是受信任宿主提供的真实collector，不从用户IR解析函数。
const value = invokeModule('microTouch', 'instance', 'isButtonPressed', context,
  [blockSurface, { KEY: { code: '1', parType: 'menu', codeType: 'string' } }]);
// 原函数返回值原样返回；addCode由原函数调用context记录。
```

scope固定instance/static；最后可选kind为value/get/set。static用原class作为this，实例保留调用方this；static helper的显式self参数按原位置核上下文。逐方法目录包含上下文要求及同class静态传递依赖。缺函数/字段/优先级在执行前报MODULE_CONTEXT_MISSING；不填空函数。`getModuleClass`仅供低层来源访问，调用者自行承担预检；优先使用facade。

目录与flags明确保留原空体、无输出槽位、返回通道风险和随机标记；facade拒绝原无输出槽位，不冒称其已实现。部分空体原本由owner外层处理（例如启动标记），后续IR adapter需要单独规则，不能把目录标记直接当作GUI可用性结论。31/4/2组拒绝码分别为MODULE_BINDINGS_UNRESOLVED、SOURCE_FREE_BINDING_UNRESOLVED、SOURCE_STUB_CLASS/SOURCE_NO_METHODS。原未闭合字段/方法仍可在来源目录查看。

原586忽略func.call返回值的风险不被修复或掩盖。低层组件把原返回值交给调用者，但不会自动写入addCode。使用者必须按审阅的caller ABI处理，不能因为拿到字符串就宣布整个块可运行。

这里没有IR内脚本、任意URL加载或动态plugin接口。registryId只能来自固定目录；block/context必须由已审adapter构造。原C++库要求仍未解析，测试collector只证明局部真实登记/调用，不是完整program/context、GUI或编译认证。core/program冻源保持，下一接缝见CONTEXT-PROPOSAL.md。
