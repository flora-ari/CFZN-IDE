# 真实字段与 palette 生成独立增量（2026-12-08）

结论：小冻结源集成PASS，root第五认证包的真实GUI仍另验。

按final→fetch→adapter→real-fields(877985...)→palette顺序合并最新source/test摘要，执行前后全匹配；palette最新project-host5932fd61...9424d2/openblockbd35befb...3843f，其余fields/definition-projection/web-generator前置新摘要保持。未跑中间未冻版。

独立只运行3项：实际原VM+完整Adapter/Host有图加载/生成/失败恢复；原Blockly1575 headless shadow init；slider/Hz实际source handler。3/3、0skip。原Block.init确实产生1个dummy input和真实NUM/PIANO字段，own字段类型使用field_前缀，getValue/getText ABI有效，不只看registry有条目。

有图stage-only原VM数据经实际Host/ToolboxPresentation与原getBlocksXML提供完整sourceID/categories。实际原WorkspaceSvg.updateWorkspaceBlocksDisabledState在受控workspace view上，空flyout先复现disabled/输出遗漏；实际composed palette使start及PWM enabled，随后source输出digitalWrite2/HIGH、analogWrite3/200、DFTone.play9/131/500。start原sourceHat身份保留，不注册realtime predicate。合法BEAT inline shadow与原菜单输入保持，不把旧fixture的非法父field当产品缺陷。

该测试使用实际VM加载和source生成，但Workspace视图/DOM解析仍受控，未真实SVG GUI，未播放音频或核完整媒体恢复。测试无audio/renderer的原日志不构成此路由测试失败，也不宣称媒体通过。原VM/Blockly工厂未修改。2轮失败产物/旧freeze证据保留，不把前期facade生成当第五GUI实跑。

证据 tests/evidence/mindplus-web-20261208/palette/{merged-freeze.json,adapter.txt,independent.json}。无需重42/50/全套或整体noEmit；开发类型证据归开发。无浏览器、SDK、实体或服务，自有进程自然结束。
