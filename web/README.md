# Cat Cursor · 猫咪指针

双击 **[index.html](index.html)**，用 Chrome 或 Edge 打开。动画、音效和字体都在这个文件内，可以单独复制到本机其他目录使用。开场会先出现正在加载的大猫，约 2.5 秒后缩小跟随鼠标。

## 试玩

| 入口 | 可以试的操作 |
| --- | --- |
| Play | 慢移和快移鼠标，观察走、跑、转身和摆尾。停下后会坐下、趴下、睡觉，再移动会醒来。 |
| 顶栏猫咪头像 | 换黑猫或橘猫。小屏点当前头像展开。其余五个灰色头像沿用原站的预告状态。 |
| 左上角猫标 | 进入首页。小猫跟随黑点，悬停链接时淡出，坐着的大猫会看向鼠标。点 Playground 回到试玩。 |
| Sprite sheet | 选择 16 组动画、8 个朝向和 3 档速度。可暂停、拖动进度条、前后逐帧，或点下方任意缩略帧。Show bones 显示骨架。 |
| 顶栏方框按钮 | 切到 1∶1 展示。Playground 是互动区，Sprite sheet 是动画目录，Mechanism 可以看骨架和逐帧姿势。点顶栏 Play 返回。 |

### 鼠标操作

- 左键、右键、中键分别对应左爪、右爪、双爪。滚轮上下滚动会翻滚。
- 鼠标沿直线小幅往返，猫咪会呼噜转身。快速大幅往返会原地打转、摔倒，再起身。底部两个 Shake 按钮可直接演示。
- 在黄色毛线球上按住左键拖动，松手甩出。也可以直接拍球，或点 Drag yarn 观看自动演示。
- 点 Load 或按键盘 L 开关加载动画。点 Rest 演示休息。点 Volume 演示猫叫和音量条，顶栏喇叭开关声音。系统音量键是否传给网页取决于浏览器和操作系统。
- 右键点 meow.txt 打开模拟文件菜单。拖动图标时猫会抓住它。这些操作只影响本页的虚拟文件。
- 触屏试玩页支持点按、长按、拖动、双指滑动和三指轻点。浏览器可能占用部分手势。

## 在其他本地网页使用

[embed.html](embed.html) 是精简示例，可切换毛色、大小、声音和暂停状态。复制 [cat-cursor.js](cat-cursor.js) 到目标网页同一目录，在页面末尾、关闭 body 之前放一行即可。

```html
<script src="./cat-cursor.js"></script>
```

可选示例，使用橘猫、首页圆点样式和静音。

```html
<script src="./cat-cursor.js" data-mode="home" data-coat="orange" data-scale="0.95" data-sound="false"></script>
```

每页使用一个脚本标签。默认模式为 play，尺寸 1.16，声音开启。home 模式默认尺寸 0.95，声音关闭。浏览器可能要求先点击页面再播放声音。默认保留宿主网页的右键菜单与中键行为。若需要与独立试玩页一致的按键拦截，可加 `data-native-buttons="false"`。

嵌入脚本只提供鼠标跟随、动作和音效，不添加试玩页的毛线、文件和控制面板。桌面浏览器移入页面后显示，移出或失焦时隐藏。脚本提供以下接口。

```js
CatCursor.setCoat("orange")    // black 或 orange
CatCursor.setScale(1.6)        // 0.35 到 3
CatCursor.setSound(false)
CatCursor.setLoading(true)     // 传 false 结束
CatCursor.trigger("purr360")   // 也可传 pawBoth、spinFall、meow、roll 等
CatCursor.pause()
CatCursor.resume()
CatCursor.destroy()            // 移除本次挂载
```

## 修改与验证

项目不需要安装依赖。在项目目录用 Node.js 22 运行以下命令。

```sh
node build.cjs
node tests/check.cjs
node tests/embed.cjs
```

- 修改页面用 `src/play.html`、`src/home.html` 和对应的 CSS，修改嵌入层用 `src/embed.js`。重新构建会覆盖根目录的 index.html 和 cat-cursor.js。
- 动画控制、姿势、绘制和交互逻辑在 `src/reference/`。两套网页原有的控制器有版本差异，首页和试玩页分别打包。素材与字体在 `src/assets/`。
- `tests/motion.json` 保存对应网页原始动画代码计算出的基准。测试覆盖两种毛色、8 个方向、16 组动作的全部采样帧，以及 60 Hz 和 120 Hz 的控制器轨迹。绘制对比按每段每方向抽一个时刻，核对画布调用，不做逐像素比较。
- 查看 [来源和使用范围](NOTICE.md)。
