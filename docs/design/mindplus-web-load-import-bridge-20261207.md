# 网页原件在真实 iframe 内归一化的桥接增量

2026-12-07，待主控冻结。本轮新七个外部组件尚未接App/session/Library；现import@1.2冻结继续保持。

当前App.importProject在父页调用normalizeCompleteImport，而新web定义投影/实际注册必须使用iframe当前真实VM/Blockly。不能在父页造一个空runtime/getter假对象作生产转换，也不应把全部raw先传iframe、再返回父页、再重复LOAD。

建议只扩展既有内部请求，无新HTTP或独立传输协议：

```ts
LOAD_PROJECT.input = {
  bytes: ArrayBuffer; title: string; dirty?: boolean;
  import?: { fileName: string; pageId: PageId; mode: 'upload'|'realtime' };
}
```

仅“新网页原件需要web ABI”传import及原始bytes。父页仍静态analyze/selectImportPage、读取真实mode，最终模式读取在最后confirmReplacement之前；然后一次LOAD，不再向用户问模式。

iframe加载函数先捕获现documentId/editVersion及实际mode，再在prepareArchive内按原件再次识别/校验fileName/pageId/mode，调用受审web resolver/定义投影建立候选完整C1。所有constructor/menu仍为definition阶段，不open串口、下载或编译。准备后的候选仍在现stop/clear之前校文档版本和实际mode；变化即失败原稿保持。通过后才沿原备份/加载/失败回滚提交，新C1 raw归iframe持有。

完整OB、普通SB3及已保存C1不带import，保持原parse路径。旧MP/已审历史2.x仍沿现import@1.2；真实新web非空包才使用独立ccraft-mindplus-web-import@1.0.0。初步路由需区分refactorVersion及完整源package身份，缺精确供应不得升级到其它版本；已有已审历史转换路径不得仅因版本目录main=null而失效。空web原件仍由刚冻1.2处理，不重复迁移。

新字段须按项目桥接现有同源/source/requestId规则验证，mode只允许两值、pageId必须实际analysis页、原件后缀接受表与大小限制继续统一。来自已存工程/案例的LOAD不能伪称new import绕过当前mode检查。既有transaction的prepare后版本守卫继续有效，不加一个可迟到影响新文档的独立CONVERT请求。

主控批准后，产品落点为editor-protocol.ts的可选字段、App新web分派、openblock.prepareArchive/loadProject与session显式web归一化入口。session改变会重算尚未发布的import1.2 recipe，须先更新候选SHA；历史1.0/1.1不改。没有这条协议冻结之前，不接生产假runtime或生产假的handle。
