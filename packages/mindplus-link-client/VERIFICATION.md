# 浏览器轻量桥接客户端 v1 验证

2026-12-07 补充：当前冻结已更新为 `460bae9840e228732044182bb6094e9ff7876e496312943aa90030e28450913a`，仍 9 源码文件。仅补合法无 params 的 `end` 通知及公开类型；它不触发成功。新增明确 synthetic 定向 1/1、strict noEmit、freeze --check 通过，未重跑以下历史 15 项。证据 [end-compat.json](test/evidence/end-compat.json)；下列 c19f 冻结、原报告和 15 项输出另完整保存在 `history/c19f202208fa61c6f52bf130bd16ef04481e12c75a692181911f388248e0c36e/`。当前真实 server 未发 end，本次是 wire 兼容补齐，不是已观察 GUI 故障。

独立包已完成，可供 IDE 外部编排接入。仅新增 `packages/mindplus-link-client/`，没有修改 apps/web、apps/api、VM、Blockly、Native 或根脚本。

源码冻结 9 文件，`source-freeze.json` SHA256：`c19f202208fa61c6f52bf130bd16ef04481e12c75a692181911f388248e0c36e`。运行入口 `index.mjs` SHA256：`0977da62b0015bca2cb6a976784b40e7fd37d41a3e0f5e03351f364f7a234def`。客户端合同 `6e5a7c...f2bf6c`、bridge v1 spec `0e3a061c...ebcf57c` 均记录于冻结文件。

`tools/verify.mjs` 最终三项 exit0：真实服务 15/15 测试、strict noEmit 声明与消费类型检查、9 文件摘要及合同摘要核对。原始输出及完整证据为 [test/evidence/verification.json](test/evidence/verification.json)。

测试直接加载锁定 `5cc957...9aee1e` 的真实轻量 server 和原 .15 HardwareOwnership `8c330a...43f8c0`，挂自有随机 loopback listener。覆盖真实握手/两 WS/false0空串null、共享 ordinal、预检拒绝不吃号与受理失败吃号、mutation/spawn 丢响应不重发、状态丢失不猜高水位、unknown 阻断和确认取消、UTF8 输出与分页/8MiB 截断/空页 cursor、实例变化、512000 字节边界 emoji、16MiB 超限、严格 UTF8、读取变化、未知写块停止以及重连只对账。

Node 测试使用现有 `ws` 适配器附 Origin，生产默认浏览器原生 fetch/WebSocket。文件与 CLI 为夹具；并未生成或运行真实 SDK/CLI，也未访问用户 3002、COM、烧录器、用户服务。每个 fixture 关闭自建 client/bridge/socket/listener，测试子进程自然结束。结果属于软件协议层，不是最终 GUI、编译或实体硬件验收。

开发过程中修正了测试大帧的过短超时、超大单次输出触发服务 backpressure 的夹具、ESM 声明扩展名及 freeze 工具相对路径；最终证据保留这些边界。最后补验的已受理失败+status 丢响应窗口也已通过：在实际权威 status 到达前保持 unknown，不把旧 highwater 当作未受理证明。
