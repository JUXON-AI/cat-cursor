# 来源和使用范围

这是 Cat cursor 的本地网页交互复现，项目保留了网页使用的猫咪造型、标志、动作、声音和部分界面。原站指向作者账号 [@bitan_builds](https://x.com/bitan_builds)。

| 来源 | 本地用途 |
| --- | --- |
| [Cat cursor 首页](https://www.catcursor.space/) 和 [首页脚本](https://www.catcursor.space/app.js) | 首页样式、标志、字体、大猫演示、精确落点和悬停行为 |
| [Playground](https://cat-cursor-xi.vercel.app/) 和 [试玩页脚本](https://cat-cursor-xi.vercel.app/app.js) | 骨骼、绘制、动作、指针控制、毛线、虚拟文件、动画表、音效和界面 |
| [Figtree](https://github.com/erikdkennedy/figtree) 和 [Inter](https://github.com/rsms/inter) | 内嵌字体。许可见 [Figtree OFL](../web/src/assets/OFL-Figtree.txt) 和 [Inter OFL](../web/src/assets/OFL-Inter.txt) |

网页运行代码经格式化、模块拆分和作用域隔离，移除了远程字体请求、购买与打赏入口、外部社交跳转。首页文案与按钮改为本地演示导航，顶栏方框用于访问原有方形视图。新增独立嵌入脚本封装、示例页、离线打包及对比测试。原网页和原脚本的 SHA-256 记录在 [sources.json](../web/src/reference/sources.json)。

在上述网页和脚本中未找到允许整套代码、美术或音效公开再发布的授权声明。字体许可仅适用于相应字体。若要对外发布或商用，建议先向权利人确认授权。本项目仅在本地创建和测试，未部署到公网，也不包含原站付费 Windows 或 macOS 客户端。
