# Mind+ 文件直接导入（主控冻结）

用户明确要求导入文件无需再选择上传模式，并按原网页过程处理。依据 `mindplus-web-import-and-resource-contract-20261207.md` 第 2 节和 `.runtime/mindplus-web-backend-20261207/import-mode-evidence.json`，批准前端实施本文件。原网页没有自动按文件切换模式：直接选文件，校验属于当前模式，再载入。本站保留这一可见行为，同时继续整文档无损保存与失败事务。

入口仍为现有导入按钮及原生加载入口，接受 .ob/.sb3/.mp/.mpcode，不增加文件前置配置、主板选择或模式选择弹窗。对新的 Mind+ 原件去掉 `window.prompt`/编号选页；.ob、标准 SB3 与已带 C1 sidecar 的完整工程沿当前原样路径，不引入新模式拦截。原工程类型/活动页已在完整文档中固定，不能把完整 OB 重新当 Mind+ 原件转换。

新 Mind+ .mpcode 以 config.appInfo.id 为文件模式；旧 .mp／Mind+ SB3 优先根数字 pageIndex（0实时、1按 page1.pageInfo.codeLanguage 是否 micropython 区分、2Python），没有数字 pageIndex 再用顶层 pageInfo.page/codeLanguage，再走已有经过审阅的旧格式识别。未知模式、无对应页或无有效索引明确失败，不能无声取第一页。超出已实现旧识别表不猜板型、不删块。

当前模式从真实编辑器 programMode 得到，优先复用已有 GET_PROJECT_JSON；不得凭选中主板、端口、文件后缀或父组件默认值猜。文件模式与当前模式不符，提示该项目属于哪个模式、切换后再导入，不再追加选择框，也不自动调用模式切换／硬件连接。MicroPython/Python 保留当前未支持诊断，不新增编辑器。新多页原件通过准入后选当前模式对应 page0/page1；其余全部原页、包和媒体继续在 C1 raw 中保全，可沿现页面切换入口使用，不恢复导入时强制询问。

模式读取、转换和当前稿确认均处于同一现有 App action 内。LOAD 前再核当前实际模式，模式变化则取消本次候选；dirty/文档变化沿现替换确认和事务处理，不能用早期状态跳过确认。校验／未知扩展／素材缺失／转换失败／用户取消均不 LOAD、不更改 title/dirty/活动保存身份/设备串口，不 detach。模式或页识别不能触发资源安装、编译、运行、烧录。

允许产品落点为 App.tsx、project-import.ts 及必要 session 适配；若现有 GET_PROJECT_JSON 不能表达真实 programMode，先报告主控再补内部只读状态字段，不自行增加硬件 API。保留所有已发迁移身份、定义集与 C1 容器语义；不改原 VM/Blockly、UI 尺寸与布局。

必要验证：真实气体 pageIndex=1 和 Uno 原件在上传模式直接导入，无 prompt；实时页直接导入；相反模式给明确失败且当前稿保持；mpcode appInfo 模式；pageIndex2/Python、缺当前页/未知索引；标准 SB3/OB/完整 C1 旧路径与全部 raw 保全；读取模式／转换期间切模式或编辑、替换取消；实际两个文件选择入口均无模式弹窗。复用相关测试和最终同包 GUI 验证，不执行用户程序或实体串口。
