# 三原传感器模块：最终 092314 GUI 验证

PASS，进程 exit 0。最终包 `build/deploy/20261207T092314Z-653a6b31/bundle/web` 的不可变内存资源；真实 App 访客模式、该包原 GUI/React/VM 和生产 Worker，无候选资源替换。

本轮最小复核实际从 App 文件选择器导入派生 MP（三个精确旧 dotted aliases，Uno C++，A1/A2/A3），检查三个原 namespace 卡片及彩色图像，再实际导出完整 OB、重新导入、捕获当前版本 Worker 结果。字符串、DFString.substring、SimpleList、String 参数 void 过程及三种传感器均进入最终程序；每种传感器两个消费者有两次 analogRead，无 ADC 缓存。完整 raw 文件/媒体逐字节保全，重开后块图和变量相等。

图片已目视检查 `module-cards.png`：三张卡均为原彩色 menu.svg，HTTP 200 / image/svg+xml / complete=true，naturalWidth=323、naturalHeight=379；尺寸和 CSS 未改。前一包的白色 block.svg 同样成功加载，属于展示资源选择错误，证据保存在 `../090509-pre-icon/card-images.json` 和截图。

前一包 090509 已通过的完整卡片加载、三个实际 flyout 鼠标拖入、六 PIN 菜单核验/选择、原 Blockly XML 复制/连接/移动与 undo-redo 记录位于 `../090509-pre-icon/gui-source-sensors.json`；此次仅 visual/catalog 与对应 import 1.2 定义身份变化，未重复扩大该操作场景。历史定位失败亦保留：分类标签定位、缺 shadow:false 的派生 shell、滚动动画坐标同步问题均属探针，未修改产品守卫或 VM。

最终实际源码 `gui-generated.ino` 为 977 B，SHA256 `d687d9ae852610e7ae3ffcdf3a14bc98cc47eb59325496402768446e868e17fb`。源码与前包一致符合纯图标更改；本目录的程序、IR、capture 和 snapshotParts 均由新 092314 包真实 Worker 再次产生。`artifact-manifest.json` 记录所有文件 SHA 与原始 source 版本，不能用前包文件代替此次元数据。

0 pageerrors、0 physical opens、0 hardware jobs，未执行用户程序、真实编译、烧录或启停服务。测试网络均由隔离运行器内存供应；没有登录账号导入、摄像头/麦克风或实体硬件验收声明。最终 Host 编译由主控/Native 分支执行；交接 `gui-{capture,ir,program,snapshot-parts}.json` 和源码，宿主须使用正式 .16 的真实当前 Uno/runtime/profile 身份补全 Work，不能伪造快照中 null 的 profileIdentity。当前记录 Host 待验。

运行命令：

```powershell
node apps/web/scripts/verify-mode-preservation-runtime.mjs --bundle=D:/CFZN/CFZN-IDE/build/deploy/20261207T092314Z-653a6b31/bundle/web --import-mindplus-source-sensors --source-sensors-final-smoke
```
