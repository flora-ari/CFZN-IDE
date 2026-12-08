# Mind+ 完整文档C1独立验收计划（2026-12-07）

依据docs/design/mindplus-document-v1-contract-20261207.md A1–A6。当前仅计划，等schema/实现冻结后执行。C0与C1证据分开；C1不包含运行时宿主B。禁止修改产品/执行原扩展/操作真实服务或MinIO/硬件；API用现有隔离fake对象存储与随机回环端口，按后续授权实施。

## 文档与文件结构

1. 真实三页MP构成完整OB：source project原字节只存一次、三个raw JSON pointer齐全、source.entries覆盖全部原非目录entry和directories。源项目/config/资源SHA在导入、编辑一页、切页、导出、重新导入全过程不变。不要求原ZIP头/压缩字节相等。
2. 文件表按内容寻址：同字节跨页/包共享同ID；两页同logicalPath不同内容分别得到正确ID，切页更换根alias不覆盖旧payload。除manifest/directory外全部实际entry可追溯，manifest不自引用。重复ID异字节、缺引用、根投影与active canonical摘要不等均拒绝。
3. schema闭合、required与null区分、整数/SHA/enum、VariableType源/目标唯一键、两端不同时null、typed表原值保全、不猜mcvariables类型。raw-only三项adapter均null/steps空/revision0，包引用与canonical/raw依赖不混装。
4. 未知schema/kind、有manifest的OB不得按普通OB降级或再嵌套来源；普通OB/SB3与历史单页转换OB保持原路径，不伪造丢失页面。

## 激活、编辑与原子回滚

- 原活跃页不支持时明确选择可编辑页；无可编辑页不替换。Python/未知包raw保全，不调用VM、不执行或准备其依赖。成功加载才一次提交文档/active/root/module/dirty/云关联。
- 实际编辑pageDirty，恢复/渲染/health不算编辑。pageDirty=false保存时监视实际serializer调用次数应0，复用canonical/editor bytes；不以仅结果相等代替调用约束。
- pageDirty=true捕获版本后更新对应页revision一次；新编辑出现在序列化/上传/响应期间仍dirty。测试保存晚响应、切页时版本变化、文档身份变化与取消，不能确认旧响应清掉新稿。
- 成功切页atomic提交一次editVersion，恢复不套交互upload缺port守卫、不自动添加启动头或连接。目标转换/资源/加载各阶段注入一次失败，核文件表/active页/VM/手动稿/模块/原云关联全回滚；恢复再失败进入恢复锁，下载整份文档备份，不给单VM页冒充完整备份。

## 限制与恶意输入

按契约边界N-1/N/N+1代表覆盖：压缩128MiB、实际展开256MiB、source JSON5MiB、每canonical JSON5MiB/合计15MiB、manifest5MiB、editor手稿UTF8 1MiB及JSON上限、元数据合计48MiB、10000 FileRecord/20000实体、1024包、256 steps、ID字符串256B。优先声明大小/小型结构测试，必要真实边界仅一次，不制造重复巨型fixture。

拒绝重复JSON键、非法UTF8、重复ZIP entry、CRC/尺寸/摘要错、目录文件冲突、storage/alias绝对路径或反斜杠/冒号/空段/点段/控制字符、NFC重复logical path、全局实体路径冲突。大小写保持源数据，平台工作区安全另验，不静默合并。

opaque嵌套ZIP只保全，未解释不标内部已验证；实际激活解析时最大2层/累计256MiB预算，不通过无界解包。alias实际字节计入展开，不能用fileID去重绕限制。超限不自动丢源页或改为单页。

## 云API防降级与并发（匿名与账号两套均须）

| 场景 | 预期与关键证据 |
|---|---|
| 合法完整文档POST/GET/PUT/GET | 整包逐字节一致，DTO/MIME/format/owner/配额/If-Match不变 |
| 当前合法sidecar→incoming无sidecar | 同提交锁内409 DOCUMENT_DOWNGRADE_BLOCKED，不改revision/对象/索引 |
| 漏原页/替换Source或源payload | 同锁拒绝，即便新包自身schema合法也不能覆盖来源 |
| 未鉴权/外owner/陈旧If-Match与降级同时出现 | 仍先执行既有鉴权/并发规则，不泄漏文档能力或绕锁 |
| 两并发写：完整文档升级与旧单页写 | 用可控barrier在同revision提交点交错，证明检查和写在同一锁；只检查前置函数不够 |
| 账号/匿名store分别同场景 | 两者覆盖，不以单一store通过代替另一套 |
| 普通OB没有sidecar | 原合法写入和并发错误保持，不强制包装 |
| 新导入另一来源/另存单页副本 | 新项目身份成功；不得借旧ID参数强制降级 |

对所有拒绝验证旧内容/ETag/revision和存储写次数不变。若只前端sidecar完成而API无防降级，云端多页安全往返判未完成。

## 用户可见与来源边界

实际GUI覆盖真实三页选页/切页/编辑/导出重开；无浏览器能力时明确缺口，不用SSR或mock恒等冒充GUI。保存完整文档、恢复备份与游客本地导出均包含全部引用payload。可提供原来源导出时，明确不含canonical编辑；不宣称编辑可逆回Mind+。仅当前页导出必须独立明确命名，不覆盖完整云稿。

证据按原件SHA、schema版本、fixture来源、执行者、事务注入点、实际调用次数、每页/文件摘要、云revision/锁交错日志分别记录。原VM/文件层/假HTTP/开发GUI/主控部署结果分层。冻结后只跑新增有意义闭包与受影响旧格式/取消守卫，不重跑全量积木清单。
