# 原网页 CLI 编排组件验证

新包实际实现 resolve / prepare / compile / upload。源码冻结 `source-freeze.json`：17 文件，SHA256 `44948d159fc98ef10cc7fa526b7a95b37d01626cbb012e66c1fd8b070077aa8f`。仅修改本包及获派只读设计/补证文档，未改 apps、Native、VM、Blockly 或正式客户端460冻结。

最终完整软件检查21/21、TypeScript strict noEmit均exit0。真实460客户端+5cc9 server+原.15 ownership+实际Native CLI grammar/config/sketch/输出授权+隔离普通FS覆盖：Uno/FireE、两派生index真实字节核定、独占SHA库目录、全局库被改版、source/instance/port竞争、输出被加文件、丢ack只一次spawn、取消确认及unknown不恢复端口。

真实Uno+DFR0027 metadata按主控后补冻的原顺序工作：原直接library requests共7条，含Libraries1.0.0→1.0.1；预热14个归档包括两版Libraries、两版Servo和精确传递依赖；编译仅物化8个最终name版本的私有库，不把两版一起交给目录枚举，也不修改原config。数据来源和previous/requested/effective保留在plan。FireE不在该模块原supportDevices中仍拒绝，Uno0.0.7按原非npm caret谓词被允许。

首次最终静态输入审计捕捉上游source-lock在并行任务中由464扩为523；组件与类型检查本身已通过。现包内 `input-source-lock.json` 是本批原370881B/SHA `49d01df76c78993fb0eb3b73d6eed44dbbee7822b697ec670bb1ff3284cb8bc7` 的精确字节，自包含并与464数据逐项绑定。原16文件冻结/初静态FAIL报告保存在 `test/evidence/`；新增副本/provenance/验证工具之后，工具先逐SHA确认所有运行时、test、type字节均与21项通过时相同，再以明确 `--static-only` 复用这些结果，只重验输入/摘要。最终 [verification.json](test/evidence/verification.json) 明记复用来源与PASS，未冒称又跑一次全套。

4份完整树共13成员逐源身份保全，runtime不读.runtime。realtime firmata.hex只记来源，既不编译也不烧录。未知tree和超CLI hook保留精确缺项，未宣称全部板/历史版本已支持。

15个自建fixture均关闭client/bridge/socket/random-loopback listener，测试子进程自然结束。资源服务器、SDK/库归档body、unzip边界和CLI runner均显式fake，测试不证明真实归档SHA/GCC选库/安装/sidecar/GUI/硬件。没有真实CLI、SDK下载、COM、用户3002或实体上传；这些留主控后续真实gate。全局库替换失败可能已卸旧库，不承诺其失败保旧；原工程与私有workspace保留。

过程中的负例已如实记在JSON：caller夹具误改冻结identity、ZIP局部CRC一致性缺项修复、fake runner的code字段接缝修正，以及正式合同覆盖初版一律库冲突策略。详见各原始stdout/stderr和 [README](README.md)。
