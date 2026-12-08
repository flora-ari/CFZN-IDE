# 网页硬件策略小冻结独立验收（2026-12-08）

结论：PASS，限hardware-source-freeze-20261208的5产品稳定策略，不含后续Host/fields生产接线。

执行前后5摘要均匹配：strategy ba36c696...2393a、controller79283bfa...75961及types/upload-progress/native-hardware原freeze。独立只运行4新strategy与4受影响旧释放/恢复/续接取消/最后port-read竞争测试，8项全部通过，0skip。不跑全前端/whole noEmit、pure21或C1 APIcross。

新fixture实际使用正式MindplusWebToolchain.resolve，原HardwareController/HardwareSession，显式选择假COM3，并有独立code与capture/raw.json字节。实际断言events已深入connect/prepare/compile/release/upload/restore，绝非缺串口提前拒绝。无旧Profile/buildId伪造，job=null且web状态保真。源码相同但实际辅助bytes改变中止；同OS路径session选择换代中止；unknown上传保持busy/close1/open1，直到原唯一operation确认failed后才restore开第2次，未造新请求。编译/上传执行为明确double，不冒真实CLI。

受影响旧用例明确选择假端口，取消/离线/上下文变化以及最后端口读取中的实例/项目变化均中止陈旧提交；释放失败不上传，恢复错误与成功作业分开，取消等真实工具终态。原源码审查确认fullsource+selectionGeneration+instance票据，自己session租约/options恢复，不关闭别人的连接。

本小冻结未覆盖新files.ts、fields/Host最终capture、UI/原生C1集成或真实SDK。无3002/COM/用户服务/CLI/网络。所有定向自然退出，无自有活跃任务。

证据：[independent.json](evidence/mindplus-web-20261208/hardware/independent.json)，记录源与实际测试文件摘要。等待最终freeze再核其后变更。
