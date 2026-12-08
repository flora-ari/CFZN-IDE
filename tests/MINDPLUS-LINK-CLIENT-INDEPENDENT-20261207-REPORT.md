# Mind+ 轻量客户端独立验收（2026-12-07）

结论：PASS，限软件协议纯客户端，不代表IDE接入、浏览器GUI或真实CLI/硬件。

独立核 source-freeze SHA c19f202208fa61c6f52bf130bd16ef04481e12c75a692181911f388248e0c36e及9源码摘要，入口0977da62b0015bca2cb6a976784b40e7fd37d41a3e0f5e03351f364f7a234def保持。执行verify三项exit0，包含15项真实隔离server协议测试、strict noEmit与freeze --check；无跳过。verify刷新包内test/evidence日志，未更改源码/freeze，本分支另复制记录到独立tests证据。

锁定实际Native server5cc957...9aee1e与真实.15 HardwareOwnership，随机loopback、fake files/CLI，Node ws附Origin适配。覆盖双WS共享ordinal，false/0/空/null，受理前/后吃号区别，spawn/write丢响应只对原key对账不新ordinal重放，权威status未知时不猜highwater；unknown阻断依赖动作，cancel等真实terminationConfirmed，实例变化旧句柄永久unknown。

文件测试覆盖先整体UTF8编码再512000B块、跨界emoji、未知写块停止不append、严格UTF8读取、size/mtime变化拒绝、16MiB及真实JSON frame上限；日志分页去重/8MiB截断/空页cursor不倒退。只读/status/cancel不堵副作用队列。dispose不宣称任务已停止，测试只关闭本fixture listener/socket，进程自然结束。

未访问用户3002、SDK网络、真实CLI/COM/烧录器或其它服务；不扩Link引擎。证据 tests/evidence/mindplus-web-20261207/link-client/verification.json及real-server.txt。未为已有充分关键用例再写镜像测试。

## 合法 end 补丁独立补核

新freeze460bae9840e228732044182bb6094e9ff7876e496312943aa90030e28450913a独立匹配，9文件guard通过。对历史c19f清单仅index.mjs、index.d.mts、test/client.test.mjs三项变；history/c19f的原freeze摘要及原15项输出/verification与本分支先前证据相同。

本次只运行synthetic legal end单项（1/1、0skip）及strict noEmit/freeze --check，全部通过。合法无params end保留cursor，不提升为成功；仍需服务端终态及terminationConfirmed。当前锁定server未发送end，此为spec兼容补齐的synthetic测试，不是实际生产失败复现。原15项归c19f，本次没有声称460全15重跑。
