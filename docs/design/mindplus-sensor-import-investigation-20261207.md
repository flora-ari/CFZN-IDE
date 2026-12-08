# Mind+ 传感器项目导入调查

2026-12-07；本轮用户提供真实项目与自有扩展，要求使用 REA 和 Craft Anything 核对加载机制并修复兼容。

## 目标与证据

- 用户更正安装目录为 `D:/Mind +`，当时正在重新安装，初次读取该目录不存在；用户确认安装完成后，实际安装目录为 `D:/Mind+`。没有启动安装器或应用，也没有读取/修改用户串口。
- 工程：`模拟气体传感器.mp`，191794 B，SHA256 `d1d76d65f01355401648aa2d17036819c1036a539a46e80b04f4fca3bc4e0993`。
- 扩展：`cfzn-insensor-thirdex-V0.0.1.mpext`，21388 B，SHA256 `302dc94af532ef49ac1e5feaf971b1f462704b66a29eef68c22466bd49c53735`。
- 原件目录为用户给出的本机 WXWork 缓存；完整路径和逐页/逐块静态盘点在 `tests/evidence/mindplus-sensor-20261207/source-inventory.json`。工程第三方目录与独立扩展的 `main.ts` 相同，嵌套 `libraries.zip` 存在差异，不能宣称所有文件相同。

## 工具实证

REA 对此前桌面 Mind+ 提取文件 `1009.js/1011.js/main.js` 建立静态应用图，父 Evidence `ev_e4bbbcd5ad638f8b25a5ff97e97f296c7952958c12aaf8fc7c802f5d1497ffbb`，摘要 `ev_7c45e41a5f577d4c1f9969449cf67fc03c3567814b1eadcfa29e0321d1abbbf6`。目录摘要 `a874afee64b2e19deccf51e937d763da75048e3303f652537a7845eaffbe6284`。3 个文件完成语法静态分析，32 个未选文件不在调用关系覆盖范围；不将缓存提取片段冒充新安装目录或运行时证据。

Craft Anything `core_text_read` Evidence `ev_658dbb8bd8f572e9a7998f9c91f64442e3eb00ab92266875a4e1d2455789419c`：桌面模块恢复按语言/板型选取第三方模块，已有块信息可经 `loadExtensionByBlockInfo` 恢复，否则 `loadThirdModule`；另一个界面分支可调用 `evalAndLoadExtensionURL`。这说明完整兼容包含块定义/菜单/翻译/生成器的注册，不只是解 ZIP。

Craft Anything `core_archive_show` Evidence `ev_6bdc0b356401efc43f494a95242d66f1e9bc6636db3d37aaa4b66f49ffdc559b`：用户 mpext 为 ZIP，24 个文件、29 项含嵌套库，完整有界清单无 CRC 矛盾。`arduinoC/main.ts` SHA256 `3452b9710b5e235b90c113f8d925a00e0fb5ed1d9ceedc0cb673f5cae6776e87`。未执行任何包内 TS/JS。

## 已核事实与实施约束

真实选中 page1 为 C++、主板旧 ID `fireBeetleEsp32E`，12 个块，未见 mutation。两个 `GetSensorList` 为 Sensor=MQ2、IO=36；该扩展生成 `analogRead(IO)`，传感器菜单用于显示，没有需要实际调用的额外 C++ 库。旧串口为 `BAUD=9600`、`WAY=string output`、`LINE=Wrap/No-Wrap`。`operator_gt_equals` 右输入为空字符串，不能擅自填入用户没有设置的阈值。

兼容实现应从本站可信代码注册已核对的块、菜单与生成器，保留 Sensor/IO、连接关系和原始阈值的编辑状态。新安装原件继续补核启动头、串口和比较生成语义；源码/工厂 VM 禁令仍适用。未知块在替换前提示且保持原稿，不能用删除块或不生成代码来宣称导入成功。公共接口与编译清单的最终选择由主控发布后实施。

## 新安装原包补证

用户确认安装完成后，REA `open_binary/inspect_artifact` 与 Craft `core_target_open` 共同识别 `D:/Mind+/resources/app.asar`：408465379 B，SHA256 `48c783ff8b907f98728179b9abf8311b5e4d05db7a570165101147f9b0ee1f59`。REA 父清单 `ev_c9f4cee55590a4c5f965caaf5806161701e9487d8e4a610776d229464dc1934a`，完整容器清单无 integrity 矛盾。对原包 FireBeetle 定义/生成器两精确 chunk 的静态图父证据 `ev_a5f4e3370e77e8295610afbd1845fa15e55e0b777f508b77d11aa1289113dfb7`，仅该两文件语法静态覆盖，不声称整个应用行为已分析。

原包 renderer `dist/chunks/d499c0b3eabcd3c5bbad.chunk.js` SHA256 `8474711b476369ea3b3ceec5e51df9f40930b88b40704f48632a22d50c2cb213`。提取时不执行 bootstrap；包中含重复编号的嵌套 webpack，故后续使用 `模块ID-UTF16偏移.js`，来源表 `.runtime/mindplus-sensor-20261207/modules/provenance.json`，不能只凭数字 ID 把不同作用域拼接。

Craft 新原件证据：

- `ev_5764dddde26d6b7bf874f0dc427ed8f95b40c00e77069d394d5f466087439a11`：101-20019605 的项目加载包装器按界面参数调用 `vm.loadProject(blob,num,isLoadProject)`，并在成功/失败路径恢复 flyout/加载状态。
- `ev_4431128014c412b50f534f0f95478a0bad7a5761168e768c87cbf9a18ea91968`：358-8532014 的 `loadExtensionByBlockInfo` 先合并 menus/locales、登记 blocks，再刷新或加载扩展；`parseToBlockinfo` 对 FireBeetle 的驼峰旧 ID 转小写以选菜单。属于原 Mind+ 内部实现观察，不向 CFZN VM 打补丁。
- `ev_cdbded74ee84ae48343f6ff3605d9d69d33a057e1102247659041fc4bf08d9a1`：3037-42967561 的 `getOpParameters` 对 `parType=text` 去引号，空文本按 0 生成，数字文本做数值归一化；非数值保留原分支。该模块的 `operator_gt_equals` 取两个参数后拼接单个 `>=`。3029 的 C++ 分支选择 Arduino generator（586-20773009），后者明确引用3037。此样本显示空文本、生成数值比较0有源依据，不应在工作区替用户填入阈值。

以上均为静态原包证据；真实 CFZN GUI 生成结果另由最终构建验收，不把静态分析说成原 Mind+ 实际运行或实体传感器结果。
