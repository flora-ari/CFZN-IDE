# B2 官方库按需准备（主控冻结补充）

2026-12-07。主控批准下列条款实施，作为engine-host-b2-contract-20261207.md的必要补充；原文“候选/待确认”措辞不再阻止实施。来源SHA256 ed41495de23ed16b57fee3784525dfd3c4eebaad605ec81554bae38514233768。

Runtime.dependencies采用原文闭合B2CatalogDependency，最多4096项，完整capabilities JSON最多8MiB。只列真实已知计划，不截断、补零或从头文件名猜下载安装。B2Prepare新增必传dependencies身份数组0–64；JSON请求体上限固定65536字节（只此v2 prepare，v1不改），含重复/未知字段或重复依赖拒绝。

基板、公共host、官方库状态独立；准备任务仅下载本次固定传递闭包，编译缺库在受理前409且不隐式准备。prepare全局独占、6h总期限/5min实际无进度，资源树和文件事务确认退出后才放租约。Work/Job resourcePlanSha256仍为基板，库列表进入input/submission身份，私有resolvedClosureSha包含实际所有计划，不另加公共Job字段。HTTP错误details沿既有可选结构，仅列最多64个固定依赖身份，不回显任意源码或token。

此补充不阻塞原Uno缓存命中管线的隔离资源实证，B2业务HTTP按补齐后的完整契约实现。

---

# B2 官方库按需准备：最小协议补充候选

2026-12-07。提交IDE主控冻结，当前不自行改变已冻v2 wire；原Uno闭包/纯管线QA继续。

## 1. 发现与身份

B2允许Work.dependencies.source=catalog，但Runtime没有可发现依赖表，profiles.prepare也不能指明库。仅准备基板不等于准备全部官方库；不能用任意#include触发下载或拉全libraries/static。

建议只扩现有capabilities与prepare对象，不新增路由。Runtime增加闭合 `dependencies:B2CatalogDependency[]`；沿v1固定CatalogDependency字段，增加精确profile与plan身份及资源状态：

```ts
type B2CatalogDependency = {
  id:string; version:string; sha256:string;
  kind:'library'; runtimeId:'mindplus-arduino-builder-win-x86-v1';
  profileId:string; profileIdentitySha256:string;
  resourcePlanId:string; resourcePlanSha256:string;
  state:'missing'|'preparing'|'ready'|'failed'|'unavailable';
  reason:{code:string;message:string}|null;
};
```

该表只列已知完整固定计划，未知/未闭合库不放伪零SHA条目；有身份但生产来源未发布可unavailable。id/version/sha三元组跨profile不得复用为不同内容；建议id含受控ABI族，例如lib-dfstring-mp-avr-cache-v1，具体字节身份由manifest确定，不硬编码此样例名。为同源码不同板对象计划建立独立条目。profile匹配不仅检查板名，还须profileIdentity精确相等。

sha256是规范库定义摘要，覆盖库源码/头树、依赖unit DAG、工具/core/static ABI与对应profile绑定；不是随意挑一个头文件SHA。官方预编译.o/.a单元固定其ABI/工具/core/宏/variant，源码bundle继续禁用户静态对象/官方index/recipes。共享字节只按实际文件或归档SHA内容缓存，跨profile不复用未经匹配的派生.o。

先建议caps.dependencies最多4096项、caps完整JSON最多8MiB；实际已支持入口范围若不足可不填满，超过时报catalog构建错误不截断广告。依赖ID≤128B/version≤64B，摘要/状态/理由边界沿B2合同。此数量/字节上限请主控与字段一起冻结；它不是64个一次作业依赖上限。

## 2. 显式准备

现 `POST profiles/:id/prepare` 的B2Prepare增加必须字段：

```ts
dependencies: {id:string;version:string;sha256:string}[] // 0..64，去重
```

空数组表示只准备基板；客户端不发自由URL/plan/path。各选中条目必须在当前固定catalog、runtime和精确profile/identity下命中。宿主用固定resourcePlanId/SHA解析官方库闭包，不接受客户端另选plan。旧的同v2候选请求缺字段返回400，v1接口完全不变。

选中库的固定传递依赖由库plan闭包给出，不要求客户端递归猜64项；64限制是显式顶层库数，总DAG数量/字节由固定manifest有界。重复顶层库拒绝，不默默改序；下载任务按规范JSON计算submissionSha，dependencies数组参与请求幂等，不能在同requestId下变更库集。

profile.state仅描述基板/core/tool闭包。Runtime.state只描述公共host资源。各dependencies[i].state单独描述对应库闭包，profile.ready绝不推导所有库ready。本次prepare成功要求基板及全部显式库计划真实校验/receipt完成；若某库失败，任务failed并标具体库状态，已完成的其它不可变资源可暖复用，不把整体伪作succeeded。

## 3. 编译与所有权

`POST jobs` 的Work catalog依赖字段保持现有 `{source:'catalog',id,version,sha256,kind:'library'}`，不增加自由plan/ABI字段；由work.profileIdentity+固定表精确匹配。受理前复核所有选中库已准备、完整性及传递闭包。缺少任何项返回409 `ENGINE_DEPENDENCIES_NOT_READY`，details仅列需要准备的固定依赖身份；不受理作业、不下载、不编译。完全未知身份仍409 `ENGINE_DEPENDENCY_UNAVAILABLE`。不从源码#include推导网络安装。

本补充选择明确的最小语义：只有用户明确prepare才下载；compile只编译已准备闭包。网页可把用户明确的一次“准备所需资源”操作提交已显示的精确库集合，或在编译报缺库后提供该动作；导入/切页/查询/一般include扫描均不准备。以后若要一次compile内自动准备，须另冻明确的UI/任务阶段，不在后端偷偷添加。

prepare在校验固定身份与受理幂等后，原子取得一个全局runtime-prepare租约，覆盖基板及全部本次库的下载/CRC/文件hash/原子commit。它与v1准备/构建/Python、v2构建及旧API共用所有权；打开串口时沿现runtime-prepare冲突规则返回409。下载不运行用户源码，不关闭串口、不复位。确认任务及journal/request持久化后202；丢响应正常对账，不重复prepare。

同一个prepare总期限6h、真实无进度5min，从任务开始计入下载/验证/解包/commit，重试不重置总期限；日志和progress沿现schema。仅实际下载/磁盘验证进展续闲置计时，不靠轮询/重复消息；缓存命中真实校验后复用，不伪造已下载字节。取消确认所有owned helper树退出及文件事务停止后才释放lease，失败半包保留证据/校验后才能继续，不把zip存在当ready。

## 4. 计划摘要与BuildRecord

Work.resourcePlanSha256与Job.resourcePlanSha256继续指**基板计划**，不改现有字段含义。选中库由Work.dependencies参与inputSha；prepare库集合参与submissionSha。私有BuildRecord/receipt另存 `resolvedClosureSha256`，按基板plan及实际全部库plan/unit身份的规范列表计算，附实际依赖/对象/工具摘要与产物SHA。此字段只存内部，不自行加public Job字段。

基板receipt与每个库unit/plan receipt独立、内容SHA缓存共享；编译只挂载本次选中闭包。一个库缺失不能导致所有profile误报missing；warm恢复分别验证基板与所需库。既有.16 v1bundle两库流程不改。

## 5. 首阶段落地

原202B counter只需原Arduino.h/core/tool基本闭包；DFString和SimpleList作为后续精确Uno生成样例的显式官方依赖，资源清单从首阶段就分角色/逻辑单元保存。QA一次复制若含额外库也不当成生产板准备应下载这些库的证明。原host静态includes切片按本次依赖解析，不因此传输783MB整static树。

以上候选条款由root确认后才同步开发schema/HTTP；不阻塞首个原Uno管线实证。
