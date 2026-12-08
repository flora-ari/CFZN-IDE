# Mind+ 网页 toolchain 独立验收（2026-12-08）

结论：PASS，限未接UI的纯编排组件和受控软件协议链，不代表真实SDK安装、编译或硬件可用。

source-freeze SHA `44948d159fc98ef10cc7fa526b7a95b37d01626cbb012e66c1fd8b070077aa8f`、17文件及冻结sources全部匹配。独立执行21项pure/flow测试、strict noEmit、freeze --check，全部通过、0skip。未执行export或会刷新verification尾写的verify。

独立静态核data/provenance/树ledger/两个派生index真实字节、供应map及非研究输入摘要；464 config文本摘要逐项一致，包内input-source-lock精确49d01...bc7与每份mode/resourceId/configSHA/mainSHA对应。当前active resources R2虽523，本组件只覆盖原464元数据与4完整树13成员，不冒所有主控可编译。正式client460的9源摘要保持。

21项使用实际460客户端、锁定5cc9 server、真实.15 HardwareOwnership及Native grammar/config/sketch/输出授权，随机loopback与隔离FS；CLI runner、归档body和unzip为fake，Node ws附Origin并非浏览器。测试结束关闭自有client/bridge/listener/socket，进程自然退出；没有3002/COM/SDK网络或真实CLI。

重点通过：板→模块原数组顺序的7直接library请求与previous/requested/effective转换；14个预热归档保留中间版本，最终8个name私有精确库单版本，不取最高或让多版本目录枚举碰运气。主控身份/原FQBN和effectiveFQBN分离，原非npm兼容规则保持。

完整source/页/模式/菜单/板模块/文件资产与生成依赖身份进入不可变计划；首await前拷贝字节，SHA/size/CRC/case/NFC/路径/保留目录冲突明确拒绝。变化、固定index读回不符、输出加文件、源实例变更均停止，unknown不造legacyBuildId或新ordinal重放。丢spawn ack只执行一次原请求对账；confirmed失败/取消后才恢复本人session，unknown不恢复，端口变化不恢复旧选择；不取消共享服务器缓存。

全局CLI换库失败可能已卸旧库，不承诺全局状态原样。4树不含库闭包全部实物，realtime firmata仅元数据并明确拒绝compile/烧录，未知tree及超权限hook不造空实现。真实GCC选库、安装/签名sidecar、GUI及实体由主控另验。

独立静态探针：[mindplus-web-toolchain-20261208.mjs](mindplus-web-toolchain-20261208.mjs)；证据：[independent.json](evidence/mindplus-web-20261208/toolchain/independent.json)。
