# Adapter routing 独立增量验收（2026-12-08）

结论：PASS，限精确网页包路由和干净备份恢复；root最终GUI仍需确认。

小freeze SHA33f5305162a6eea85138e6664db9f6f8a34a3a1811ca1903b46d9adba0a265c1，adapter9128a273...0415c/project-host6eb3f4db...29ad及两测试执行前后摘要匹配。源diff仅精确Host resourceIds/moduleEntry加入既有验证及预检注册后同步dispose；不以任意C前缀绕过扩展校验。

独立仅运行2项：actual full Adapter/Host+原VM的empty graph成功载入、真实deserialize后注入失败/干净legacy backup恢复，以及Host C1/raw/精确包保全定向。2/2无skip。首项实际backup.extensions不含候选C身份，实际回滚后旧extensions恢复且原sourceId未残留；任意Caabb原生deserialize明确拒绝。原VM函数/工厂无补丁，原factory闭包按已审精确对象执行，无无界I/O。

测试的DOMParser只接受空XML并对非空断言失败，不能掩盖非空图缺失。metadata observer及无audio/renderer日志保持原样，不把它当媒体/声音/完整字段图形恢复实测。源码类型证据引用开发小freeze中的exit0，本分支未重复全前端noEmit或27旧测试。git diff --no-index返回1是存在差分的正常退出，与两测试退出0分开。

证据 tests/evidence/mindplus-web-20261208/adapter-routing/independent.json。无浏览器、服务、SDK、实体/真实串口或产品编辑；等root实际新GUI产物。
