# 网页目录读取与 selector v1（主控冻结）

批准 `mindplus-web-selector-frontend-20261207.md` 的纯模型与固定目录读取部分，前端可立即实施 `apps/web/src/extensions/mindplus-web/{types,catalog-source,selector}.ts` 和必要定向测试；实际注册、持久绑定及 UI 投影接入仍待原包 ABI 精确契约，不能用占位 generator/primitive 放行。

唯一目录为 `/mindplus-web/catalog/4d6f8c0fb6243081eb77369334b2e80a0a13e0fcb8c68b387f83f4f736e00b52/index.json`。根已准备 `apps/web/scripts/prepare-mindplus-web.mjs`，认证构建时只复制已冻结 catalog/objects；前端不引用 Node fs/crypto，不访问远端 latest、不拼用户 URL。类型严格沿 resources-v1 schema，config/main 历史 null 保真。reader 校 UTF8/大小/SHA/精确路径、索引版本与来源身份，固定对象失败可重试、缓存按 SHA，旧请求不能跨世代提交。

selector 的来源以 `mindplus-web-backend-20261207.md` 及其模块切片为准：两种数字比较器分别保留，不能替换 npm semver；模式／平台缺省、源码完整板 ID/原版本范围/runtimeVersion/supportArch 准入分别执行；版本合并 builtin→local覆盖→remote补齐；卡片选 pending→loaded→test→兼容板子集→downloaded→末项，遍历顺序保留。静态 supplied 与实际 local downloaded 为不同输入，不能把 source-pinned 直接当本机安装完成。

组按 test、tagConfig weight（非数默认50）、原第一项 id.localeCompare 排序；默认字符串比较沿宿主浏览器原 localeCompare，测试可注入比较函数控制环境，不引自造拼音或字母优先规则。搜索跨所有版本中英文 name/description/SKU，过滤同一版本满足全部状态，分类维度 AND/checkbox 内 OR。保留 raw 与独立 config 来源，不静默合并正文差异。新数据均不可变投影，不改用户项目和当前选择。

按原 stage/extension 规则区分 realtime 18 个资源 stage 候选与32模块，舞台总25另含7原内置；当前 host UI 保留原生全滚动、grid、卡片尺寸及控件位置，不为抄原网页页码改变布局。纯函数可以提供原24项分页计算以验证原算法，但当前投影不新增分页 UI。

项目恢复按本站已冻结规则精确原版本；不调用卡片选择器自动升级。原网页 projectLoad 另有字符串排序升级路径，只作来源记录，不在此实施。实施不得改 resource 包的 abiReview/unreviewed，不把 376 张卡片可见当全功能验收。纯模型完成后交 source freeze 供独立核；完整模块、主控、生成／运行及保存重开任务继续，不以此结项。
