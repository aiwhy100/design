# AI为什么100 · 全套设计

「AI为什么100」是一个儿童科普 App：孩子问一个「为什么」，AI 把它做成一集约 100 秒的科普动画。

这个仓库是它的全部设计，包括 App 界面、Logo、官网、App Store 截图、海报和传单。做这些设计的开发者不会设计，设计稿由 Claude Design 完成。开发者负责定方向、提意见、拍板。

## 3 天的经过（北京时间）

| 时间 | 发生了什么 |
|---|---|
| 2026-10-13 23:54 | 开发者在 Claude Code 里用一段话描述想做的 App |
| 2026-10-14 00:15 | Claude Code 做出第一版 App：白底、能用、很朴素，见 [`before/`](before/) |
| 2026-10-14 | 让 Claude Design 读代码仓库，重新设计整套界面，同时写出交接文档 |
| 2026-10-15 02:10 | 第一次把设计同步回仓库，由 Claude Code 照着交接文档实现 |
| 2026-10-15 19:01 | 官网、App Store 截图、小红书和朋友圈海报、A5 传单全部出齐 |
| 2026-10-16 – 10-20 | 按开发者的意见改文案和细节，每一次改动都记在 [`handoff/CHANGELOG.md`](handoff/CHANGELOG.md) 里 |

开发者提的意见主要在产品和文案上，比如年龄统一写「5–12 岁」、时长统一写「约 100 秒」、价格写成什么样。颜色、版式和插画都是 Claude Design 定的。

## 怎么看

**在线看**：<https://aiwhy100.github.io/design/>，可以直接点原型。

也可以下载或 clone 本仓库，用浏览器打开下面这些 `.html` 文件（需要联网，页面会从 unpkg 加载 React）：

| 文件 | 内容 |
|---|---|
| `handoff/App 原型.html` | 可点击的 App 原型：孩子端提问、制作、观看，家长端购买和设置 |
| `handoff/App 画板.html` | 所有界面平铺在一张画板上 |
| `handoff/Logo 方案.html` | Logo 和 App 图标的方案 |
| `handoff/官网落地页.html` | 官网 aiwhy100.com 的设计（中英文） |
| `handoff/宣传物料.html` | 海报、封面、传单 |
| `handoff/15秒宣传动画.html` | 15 秒宣传动画 |

可以直接用的图片：

- `handoff/exports/`：App Store 截图、海报、封面、传单的 PNG
- `before/`：重新设计前的第一版截图，可以和上面的成品对照看

`handoff/README.md` 是 Claude Design 写给 Claude Code 的交接文档（282 行），里面有设计规范（颜色、字体、间距、圆角）、每一屏的说明，以及设计稿和工程文件的对应关系。

## 说明

- 这是 2026 年 10 月的设计稿，App 和官网后来又有改动，以线上版本为准：
  - 吉祥物在设计稿里叫「小问」，后来改名为「小奇」。
  - 设计稿里的「上线特惠」价格已经不再使用。
- `handoff/sync-design.sh` 是主仓库用来同步设计的脚本，只在原项目的目录结构里有用，留在这里是为了保持交接包原样。

## 许可

- **设计稿和图片**：[CC BY-NC 4.0](LICENSE)。可以转载、改编，需要署名「AI为什么100（aiwhy100.com）」，不能商用。
- **商标**：「AI为什么100」的名称、Logo、App 图标和吉祥物形象保留所有权利，不在上述许可范围内，包括 `handoff/brand/` 下的文件，以及其他文件里出现的这些元素。基于本仓库做的项目，请换用自己的名称和形象。

---

## English

The complete design of **AI为什么100** (AI Why 100), a kids' app that turns a child's "why" question into a ~100-second science animation: app screens, logo, website, App Store screenshots, posters and flyers. The developer can't design; the designs were made by Claude Design, and the developer set the direction and gave feedback.

- `handoff/`: the design handoff package (clickable prototype, artboard, website, marketing materials, design spec in `handoff/README.md`). Open the `.html` files in a browser (React is loaded from unpkg).
- `before/`: screenshots of the first version, before the redesign.

License: CC BY-NC 4.0. The name "AI为什么100", its logo, app icon and mascot artwork (including `handoff/brand/`) are reserved and not licensed.
