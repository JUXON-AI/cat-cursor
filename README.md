# Cat Cursor Windows

Cat Cursor 是一套 Windows 动态鼠标皮肤。红色激光点标出点击位置，黑猫跟着光点跑，点击时拍爪，拖动时伸爪。右键单击托盘头像，可切换黑猫、橘猫、棕狗、巴哥犬、腊肠犬、金仓鼠和灰兔七款皮肤。

[下载 Windows x64 便携版](https://github.com/JUXON-AI/cat-cursor-windows/releases/latest/download/CatCursor-Windows-x64.zip) · [下载全动作演示 MP4](https://github.com/JUXON-AI/cat-cursor-windows/releases/latest/download/cat-cursor.mp4) · [查看全部版本](https://github.com/JUXON-AI/cat-cursor-windows/releases)

[![黑猫追光，七款鼠标皮肤的动作演示](demo/cover.jpg)](demo/cat-cursor.mp4)

## 启用鼠标皮肤

1. 下载 Windows x64 便携版，解压整个文件夹。
2. 双击 **Start.cmd**，或打开 **runtime** 并运行 **CatCursor.exe**。
3. 移动鼠标即可观察追光动画。左右键分别拍左爪和右爪，中键拍双爪。滚动滚轮可翻滚，按住左键拖动文件可伸爪抓取。

运行时程序会临时替换 Windows 指针，并在本机处理鼠标按键和滚轮事件。单击托盘头像或按 **Ctrl + Alt + Shift + C** 可以暂停并恢复系统指针。右键头像选择 **退出桌面猫咪** 可完全退出。更多操作见[使用说明](使用说明.txt)。

## 观看演示

[黑猫追光](demo/cat-cursor.mp4) 是用鼠标皮肤的动画引擎渲染的 1080p 静音短片。前 12 秒由黑猫演示追光和拖动，随后展示七款皮肤的 16 组动作。画面里的文件是拖动示例。

| 时间 | 内容 |
| --- | --- |
| 00:00 | 黑猫登场，抬爪拍红点 |
| 00:04 | 黑猫追光 |
| 00:08 | 黑猫拖动文件 |
| 00:12 | 待机、走路、跑步 |
| 00:22 | 拍左爪、拍右爪、双爪扑击 |
| 00:29.5 | 伸爪抓取、翻滚 |
| 00:36 | 呼噜转圈、摇尾转圈、洗脸和开心跳跃 |
| 00:40 | 转晕摔倒、叫唤与跺脚、加载 |
| 00:51 | 坐下、趴下、睡觉、醒来 |

## 从源码运行

在 Windows x64 上安装 Node.js 22.12 或更高的 22.x 版本，确认系统有 .NET Framework 4.x 的 C# 编译器。在仓库根目录执行以下命令。

```powershell
npm ci
npm run build
npm start
```

构建命令会编译 `desktop/RedPoint.cs` 并生成 `desktop/RedPoint.exe`。首次启动需要 Electron 44.7.0。修改 C# 前先退出程序，修改后重新构建。

安装带有 libx264 编码器的 FFmpeg，并将其加入 PATH，运行 `npm run demo` 可重新生成 `demo/cat-cursor.mp4`。渲染器只加载动作引擎，不接管系统指针。

## 网页试玩和测试

用浏览器打开 [web/index.html](web/index.html) 的本地副本。网页版保留原项目的猫咪试玩、毛线球和虚拟文件。七款鼠标皮肤的切换功能在 Windows 桌面版中提供。

运行 `node web/build.cjs` 可重新生成网页文件。用 Node.js 22.24.0 执行 `npm run test:web` 可复现原项目的动作基准和嵌入测试。Node.js 24 下原有的部分绘图哈希与基准不一致。

## 来源与使用范围

原网页和脚本的来源、字体许可及使用范围见 [原项目说明](web/NOTICE.md)。仓库保留了原始来源记录。仓库公开可见，第三方代码、美术和音效仍归各自权利人所有。未找到允许整套内容公开再发布的授权声明。
