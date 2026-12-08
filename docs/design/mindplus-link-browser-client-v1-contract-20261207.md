# IDE 轻量桥接浏览器客户端 v1（主控冻结）

实现新纯包 `packages/mindplus-link-client/`，消费已冻结 `mindplus-link-bridge-v1-spec-20261207.md`（0e3a SHA），供现 IDE 后续编排和原包 runtime ports 使用。只实现 transport／分块文件／操作对账，不复制原网页 UI，不执行任意代码、不组织板型或 SDK 引擎，也不修改现 hardware-controller、VM、Blockly、apps/web、Native。

默认端点 `http://127.0.0.1:3002/api/v1/hardware/link/bridge`，测试可注入自有 loopback 端点、fetch／标准 WebSocket 工厂和时钟。GET capabilities／POST clients 验真实 product/version/instance/protocol/methods；404 返回明确 bridge 不可用，不能尝试 engine 路径或伪装原 Mind+2.0.7。两 WS 共享同 client/token/instance 与一个 ordinal 队列，command 无子协议，child-process 使用 child_process。token 只在各连接首帧 bridgeAuth，绝不放 URL／日志／归档。认证成功并核 identity/highwater 后才允许普通请求。

原 JSON-RPC result 的 false／0／空串／null 保真；有 error 则归一受控 code/message。响应 id 单独递增；副作用只分配规范 clientId:ordinal，并以完全相同 params 及序号记录当前意图。只读／status／cancel 不占副作用序号或等待执行队列。新 mutation 按服务器实际高水位推进：受理前失败不吃号，受理后失败吃号；任何丢响应／断线／超时不自动新序号重发，先 operationStatus 核原请求，未知保留 unknown 并阻止后续依赖动作。避免两个 WS 对相同 ordinal 竞争；拒绝后的高水位只从同实例认证／status 的实际权威值同步，不猜递增。

提供 command／spawn／status／cancel 和订阅输出、显式重新连接／reconcile；spawn ack 仅 accepted。完整状态和事件按 spec 校验 operationId／sequence／cursor，分页去重并保留 truncated；空页不能倒退 cursor。正常成功必须服务器确认终态与 terminationConfirmed，非 0 exit 原样失败；错误 close／wrapper exit／未知绝不变 exit0。不同实例旧句柄永久 unknown，不能把旧工作续到新服务。各 socket 生命周期仅属于自己；不为取消一个请求误关其它 WS／其它 client。dispose 的取消结果也如实记录，不能保证重连会恢复原服务操作。

文件 helper 以完整 UTF8 文本先编码，再 <=512000 byte 数组按 w/a+ 顺序写，每块单独真实 mutation；未知块不续写、不整文件自动重放。read 先 stat，范围 byte 读取再拼接／一次严格 UTF8 decode，末尾复核 size/mtimeMs，变更拒绝；16MiB 限额／EOF／4MiB frame 对中文与 JSON 数组编码均实际检查。仅实现已有方法，不新增网络 bridge 或路径授权。路径 helper 以服务 bridgeInfo.paths 为准，不从 HOME 猜 Mind+目录，拒绝 workspace 子路径中的逃逸语法，不声称客户端检查代替 Native。

公开 types／README 写清接口和未知语义。必要验证先用真实轻量 server 模块（Native 隔离候选 export createLightBridge，不自行 listen）挂自有随机 loopback、fake files／CLI 和实际 ownership；严禁3002用户服务、真实 SDK／CLI／COM／上传。覆盖握手/version／false0、双 WS 序号、丢 mutation/spawn 响应对账不重复、confirmed/unknown/cancel、分页日志／实例变化、跨 chunk emoji／16MiB／read 变化。若 Node WebSocket 的 Origin 行为与浏览器不同，明确夹具来源，不降低生产服务器 Origin 约束或伪造“浏览器实跑”。定向结束关闭自己 listener/socket，交精确 source-freeze 与真实软件证据，不冒最终 GUI 或实体通过。
