# Mind+ Link 浏览器轻量客户端

纯 ESM 包，运行时仅使用浏览器 `fetch`、`WebSocket`、`TextEncoder`、`TextDecoder` 和计时器。入口 `index.mjs`，TypeScript 声明 `index.d.mts`。消费主控冻结的 [客户端合同](../../docs/design/mindplus-link-browser-client-v1-contract-20261207.md) 和 [bridge v1](../../docs/design/mindplus-link-bridge-v1-spec-20261207.md)。本包未接入现 IDE UI。

```js
import {MindplusLinkClient} from './index.mjs';
const client = await new MindplusLinkClient().connect();
const workspace = client.workspacePath(crypto.randomUUID());
await (await client.command('mkdir', {path: workspace})).wait();
await client.writeText(workspace + '/main.ino', 'void setup(){}\nvoid loop(){}');
```

默认端点为 `http://127.0.0.1:3002/api/v1/hardware/link/bridge`。`connect()` 检查真实 CCraft 产品、版本、实例、协议和方法表，建立两个 WS，并分别以首帧认证。command 无子协议，进程使用 `child_process`。令牌只进入认证帧，客户端不写日志、存储或归档；宿主也不应序列化客户端对象或记录原始认证帧。404 抛 `BRIDGE_UNAVAILABLE`。

`command(method, params)` 对只读操作返回原结果，保留 `false`、`0`、空串和 `null`；对文件副作用返回 `BridgeOperation`。`spawn({cmd,args,options?})` 返回同一类型；它的 accepted 回执只说明受理。板型、版本、SDK、CLI argv 和来源选择由 IDE 编排，Native 继续校验。包内没有 EngineHost/B2/Python 接口。

两 WS 共用一个序号队列。只读、`status()` 和 `cancel()` 直接发送，不排在执行队列后。新副作用固定 `clientId:ordinal` 与捕获的参数；真实拒绝是否吃号由同实例 `operationStatus` 决定。超时和丢响应只查询原 key，不自动重发。`getOperations()` 返回当前内存句柄；上层可保留所需句柄进行对账。

`operation.reconcile()` 分页读取状态，按 operationId/sequence/cursor 校验并去重；`events` 保留最多 8 MiB，`truncated` 保留丢失历史标记。`subscribe()` 接收新输出，不会把 `exit` 通知直接提升为成功。`wait()` 只有在服务端终态及 `terminationConfirmed=true` 时返回；非零退出、取消或 unknown 抛错。等待超时只停止等待，任务可能仍在运行。

`reconnect()` 是显式操作。相同实例继续认证并查询原操作；它不会重新 spawn。实例变化使所有旧句柄永久 unknown，并拒绝新执行；应由用户明确开始新客户端及新任务。unknown 会阻止后续副作用，`cancel()`、只读和对账仍可用。`dispose()` 尝试取消本客户端未结束操作，返回各请求的真实可知状态，再关闭自己的两个连接；它不保证服务器操作已经停止。

`writeText()` 将完整字符串一次编码为 UTF-8，再按最多 512000 字节顺序写入（首块 `w`，后块 `a+`），每块独立确认。失败或未知后立即停止，不继续 append、不自动重写；抛出的 `BridgeError.operation` 指向该块，可显式对账。即使该块稍后成功，helper 也不会自动续写。

`readBytes()` 先 stat，再按字节范围拼接，最后复核 size/mtimeMs；短读、文件变化和超过 16 MiB 均拒绝。`readText()` 只在全部读取后严格解码一次 UTF-8，防止跨块 emoji 损坏。整帧按真实 JSON UTF-8 长度检查 4 MiB 上限。`workspacePath()` 只从服务返回的 client 私有 work 根拼接单级组件并拒绝逃逸语法；客户端检查不替代 Native 路径授权。

验证命令（仓库根）：

```powershell
node --test packages/mindplus-link-client/test/client.test.mjs
node apps/web/node_modules/typescript/bin/tsc -p packages/mindplus-link-client/tsconfig.json
node packages/mindplus-link-client/tools/freeze.mjs --check
node packages/mindplus-link-client/tools/verify.mjs
```

软件测试加载锁定 SHA 的真实隔离 server 和真实 .15 HardwareOwnership，随机 loopback listener，文件/CLI 为夹具。Node `ws` 适配器仅在测试中附加 Origin；生产默认使用浏览器原生 WebSocket。测试结束关闭 listener/socket，不访问用户 3002、SDK、CLI、串口或上传。这些结果不代表浏览器 GUI、编译或实体硬件验证。
## 浏览器 fetch 接收者修复（2026-12-08）

默认 `globalThis.fetch` 和显式传入同一全局原生 `fetch` 均绑定到当前 realm 的 `globalThis`，避免浏览器把 client 当作 Window 接收者而报 `Illegal invocation`。其它注入函数保留既有接收者约定，已绑定函数保持原绑定。跨 realm 的 fetch 应由调用方绑定到其所属 Window。原 460 冻结源码保存在仓库 `.runtime/qa/browser-fetch-fix-20261208/client-before`；历史验证不重标。跨组件回归位于工具链包 `test/fetch-receiver.test.mjs`，通过真实本地 bridge 连接及供应 prepare/status 入口验证 default、显式 raw fetch 和自定义注入函数。
