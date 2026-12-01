# Handoff：AI为什么100 · 全部设计（App / 官网 / 上架与宣传物料 / Logo）

## 包里有什么、各放到哪里
分两类：**成品**（同步后可以直接用，不需要实现）和**设计稿**（需要 Claude Code 写代码实现）。

| 内容 | 类型 | 包内位置 | 仓库位置 / 用法 |
|---|---|---|---|
| App Store 截图 ×6（1290×2796） | 成品 | `exports/appstore/` | 由 sync 脚本复制到 `ios/docs/appstore/screenshots/`，再运行 `node scripts/asc-appstore-listing.mjs --screenshots` 上传 |
| 小红书 / 朋友圈海报、视频封面、A5 传单 | 成品 | `exports/social|covers|print/` | 由 sync 脚本复制到 `marketing/` |
| Logo、App 图标、头像 | 成品 | `brand/` | 由 sync 脚本复制到 `brand/`；App 图标需要手动导入 `Assets.xcassets/AppIcon`（见下文「素材」） |
| iOS App 界面 | 设计稿 | `App 原型.html`、`App 画板.html`、`kit.jsx`、`screens-*.jsx` | 在 `ios/Kepu90` 中实现，详见下文 |
| 官网 aiwhy100.com | 设计稿 | `官网落地页.html`（使用 `marketing.jsx`、`screens-*.jsx` 中的组件） | 在 `admin/site/` 做成纯静态页，由现有容器在站点域名的 `/` 提供，详见「官网」 |
| 15 秒宣传动画 | 设计稿 | `15秒宣传动画.html` | 浏览器打开预览；成片导出 MP4 由设计侧负责，仓库不用实现 |
| 宣传物料源文件 | 参考 | `宣传物料.html`、`导出.html` | 只在需要改字或重新出图时用 |

---

# 一、iOS App

## 概览
儿童科普 App（5–12 岁）：孩子按住说一个「为什么」，AI 在约 10–15 分钟内生成一段约 100 秒的动画视频。家长注册账号、购买「好奇卡」（1 张 = 1 个问题）。本次重设计涵盖孩子端全流程与家长端。

- App 名：**AI为什么100**（旧工程名 Kepu90，可保留 target 名，改 Display Name）
- 吉祥物：**小问**（AI 机器人），5 个表情：idle / listen / think / paint / happy
- 额度单位：**好奇卡**（替代原「次数/额度」措辞，全 App 统一）

## 关于设计文件
本包内 HTML/JSX 是**设计参考**（React 写的可点击原型），用于展示外观与交互，**不是要直接搬运的生产代码**。任务是在现有工程 `science-video-factory/ios/Kepu90`（SwiftUI）中，按已有的代码模式重建这些界面。

## 保真度
**高保真（hi-fi）**：颜色、字体、间距、圆角、文案均为最终版本，需像素级还原。唯一例外：小问目前用几何图形拼出来的**占位形象**，最终会替换为插画资源（见「素材」）。

## 建议实现顺序
1. `UI/Theme.swift`：落地设计 tokens（颜色、字体、圆角、按钮样式）
2. 通用组件：`KButton`（primary/ghost/dark）、`CardPill`、`ParentPill`、`NavBack`、浮动 `TabBar`、`Sheet`、`BotView`（小问，带 mood 参数）、`Cover`/`FauxCover`
3. 按下方屏幕清单逐屏实现，每完成一屏对照 `App 画板.html` 自查

## 文件映射（设计 → 工程）
| 设计（screens-*.jsx） | SwiftUI 文件 |
|---|---|
| WelcomeScreen, RegisterScreen | Features/Auth/AuthView.swift |
| HomeScreen, MicButton, ConfirmSheet, TypeSheet, OutOfCardsSheet | Features/Ask/AskView.swift |
| MakingScreen | Features/Ask/VideoProgressView.swift |
| VideosScreen | Features/Videos/VideosView.swift |
| PlayerScreen | Features/Videos/PlayerView.swift |
| ParentGate | UI/ParentalGate.swift |
| ParentCenter, PackRow, BoughtSheet | Features/Parent/ParentCenterView.swift |
| Ic / Bot / TopBar / TabBar 等 | UI/（新建组件文件） |

---

## 设计 Tokens

### 颜色
| Token | 值 | 用途 |
|---|---|---|
| sun | #FFB300 | 主色：主按钮、麦克风、好奇卡图标底 |
| sun-deep | #E39A00 | 主按钮底部「厚度」阴影、进度条、强调文字 |
| sun-soft | #FFE9A8 | 欢迎页背景椭圆、封面高亮下划线 |
| sun-wash | #FFF5D6 | 浅黄底：录音中背景、确认问题卡、提示条 |
| ink | #1F2933 | 主文字、深色按钮、描边 |
| ink-2 | #52606D | 次要文字 |
| ink-3 | #8A94A0 | 辅助说明、禁用 |
| paper | #FFFCF5 | 页面默认背景 |
| card | #FFFFFF | 卡片 |
| line | #EFE8D8 | 1.5px 描边、分隔线 |
| line-2 | #E2D9C4 | 输入框边框、ghost 按钮描边 |
| sky / sky-ink | oklch(0.94 0.04 235) ≈ #DDEFFB / oklch(0.45 0.13 245) ≈ #1F5C9E | 话题「天空」 |
| leaf / leaf-ink | oklch(0.94 0.05 150) ≈ #DDF3E2 / oklch(0.45 0.11 155) ≈ #23693F | 话题「动物」、等待小知识 |
| coral / coral-ink | oklch(0.93 0.045 35) ≈ #FBE2D9 / oklch(0.52 0.15 32) ≈ #B33F25 | 话题「身体」、小实验卡、错误 |
| grape / grape-ink | oklch(0.93 0.04 300) ≈ #EDE3F7 / oklch(0.45 0.13 300) ≈ #6A3E9A | 话题「宇宙」 |
| 遮罩 | rgba(31,41,51,.38) | 底部弹层背景 |
| 腮红 | oklch(0.72 0.12 30) @80% | 小问脸颊 |

（oklch 近似 hex 仅供参考，建议在 Xcode 里用 Display P3 颜色或直接用 hex 近似值，按截图校对。）

### 字体
- 中文：**Noto Sans SC**（400/500/700/900），系统回退 PingFang SC。iOS 上可直接用 PingFang SC（.regular/.medium/.semibold/.heavy）代替，或内嵌 Noto Sans SC。
- 数字/品牌字：**Baloo 2**（600/700/800），用于好奇卡数量、价格、倒计时、「AI为什么100」字标、算式。需内嵌字体文件（Google Fonts，OFL 许可）。

| 角色 | 字号/字重/行高 |
|---|---|
| H1 页面标题 | 30 / 900 / 1.2，字距 -0.6 |
| 播放页/制作页问题标题 | 25–26 / 900 |
| 气泡标题「今天，你想问…」 | 24 / 900 / 1.25 |
| 录音实时字幕 | 30 / 900 / 1.3 |
| 确认问题 | 26 / 900 / 1.3 |
| 正文 | 16–18 / 400 / 1.6 |
| 按钮 | 18 / 700（primary/dark），16 / 700（ghost） |
| 卡片标签 | 12–14 / 700 |
| 辅助 | 13–14 / 400–500 |

### 圆角
r-s 12 · r-m 20 · r-l 28；按钮与胶囊 999；底部弹层顶部圆角 32；首页示例卡 20；封面 18；播放器 30；制作页插画区 32。

### 按钮（「实体厚度」风格，所有按钮都这样处理）
- **primary**：底色 sun，阴影 `0 4px 0 sun-deep`（不模糊，用来做厚度），最小高度 56，字号 18；按下时下移 3px，阴影变为 `0 1px 0`。
- **ghost**：白底，内描边 1.5px line-2，外加 `0 3px 0 line` 厚度，最小高度 52；按下时下移 2px。
- **dark**：底色 ink，白字，阴影 `0 4px 0 #0d1318`，最小高度 56。
- 胶囊按钮（CardPill/ParentPill）：高 40，白底，内描边 1.5px line。
- 所有可点区域 ≥ 44pt。

### 动效
| 名称 | 规格 |
|---|---|
| blink 眨眼 | 4s 循环，92–95% 时 scaleY 降到 0.1 |
| bob 漂浮 | 3.2s 慢速 ease-in-out，上下 4%；paint 状态改为 1.1s |
| glow | listen 时天线 1s 循环，黄色光晕 0→6px |
| ring 声波圈 | 录音时 2 圈，1.2s ease-out，scale 1→1.55，透明度 .55→0，两圈错开 0.6s |
| wave 声波条 | 5 根竖条，0.7s，scaleY .35↔1，错峰 |
| stripe 进度条 | 当前步骤用斜纹黄条，0.8s 线性向右流动 |
| shake 摇晃 | 家长验证答错时 0.4s，左右 ±8px |
| tilt 画笔 | paint 状态画笔 0.9s，-8°↔10° |
| 按钮按下 | 0.08s |

---

## 屏幕说明
画布尺寸 402×874（iPhone 16 Pro）。顶部安全区按 56–58pt 处理。

### 1. 欢迎页 WelcomeScreen
- 背景 sun-wash，在 top 120 处放一个比屏幕更宽的 sun-soft 椭圆（左右各超出 60，高 420）。
- 居中：小问 170（happy）→ 间距 26 →「AI为什么100」Baloo 2 800 20px sun-deep，字距 1 → H1 32「你好，我是小问」→ 正文 18 ink-2「你问我一个「为什么」/ 我画一段 100 秒的动画讲给你听」。
- 底部（距底 52，左右 24）：三步说明「① 按住说话 ② AI 画画配音 ③ 100 秒讲明白」（数字为 22px 黑底白字圆圈）→ dark 按钮「请爸爸妈妈来注册」→ 透明文字按钮「已有账号，登录」。

### 2. 家长注册 RegisterScreen
- 白底，NavBack「家长注册」。
- 小问 64 + 标题 24「家长注册，孩子来问」/ 副标题「孩子不需要单独账号」。
- 表单字段：家长邮箱、密码（提示「至少 8 位」）、邀请码（内测期）。输入框高 54，圆角 16，边框 1.5 line-2，字 17/500。
- 提示条（sun-wash，圆角 18）：卡片图标 +「注册送 1 张好奇卡 / 1 张卡 = 问 1 个为什么」。
- 勾选「我是家长，已阅读并同意 用户协议 和 隐私政策」。
- 底部 primary「注册，开始提问」。

### 3. 提问首页 HomeScreen（核心）
- 顶栏：左 CardPill「N 张好奇卡」（数量用 Baloo 2 800 18），右 ParentPill（锁图标 +「家长」）。两者都进入家长验证。
- 小问 78 + 白色对话气泡（圆角 22，带左侧小三角）「今天，你想问 / 什么为什么？」。
- **麦克风按钮**：直径 172，sun 底，4px ink 描边，下方阴影 `0 8px 0 ink`；图标 mic 64。下方「按住说话」20/900；再下方「打字提问」文字按钮（键盘图标）。
- 「不知道问什么？点一个试试」+ 2×2 示例卡（话题色底，圆角 20，最小高 86；上方话题名 12/700，用话题深色；下方问题 15/700）：
  - 天空「为什么会打雷？」· 动物「为什么猫咪的眼睛晚上会发光？」· 身体「为什么吃饱了会想睡觉？」· 宇宙「为什么月亮会跟着我走？」
- 底部浮动 TabBar：左右各缩进 50，距底 30，高 62，白 92% 透明 + 阴影 `0 8px 24px rgba(31,41,51,.12)`；选中项为 ink 底白字胶囊。两项：「提问」「我的视频」。
- **录音状态**（按住）：背景变 sun-wash（0.2s），顶栏淡出，TabBar 和示例卡隐藏；小问 104（listen）+「小问在听…」sun-deep 15/700 + 实时识别字幕 30/900，后面跟闪烁光标；按钮下移 6px 并缩到 0.97，图标换成 5 根声波条，外面加 2 圈 ring；文案「说完就松开」。
- **松开** → 弹出 ConfirmSheet。

### 4. 确认问题 ConfirmSheet（底部弹层）
- 小问 52（happy）+「你想问的是：」→ sun-wash 卡片里显示问题 26/900 →「用掉 1 张好奇卡，还剩 N 张」→ primary「就问这个！」→ ghost「重新说」（redo 图标）。

### 5. 打字提问 TypeSheet
- 小问 48（listen）+「写下你的为什么」；textarea 3 行，2px ink 边框，sun-wash 底，字 22/900；primary「好了，问小问」→ 进入 ConfirmSheet。

### 6. 好奇卡用完 OutOfCardsSheet
- 卡片为 0 时，按麦克风、点示例或打字都会触发。小问 96（think）+「好奇卡用完啦」+「把你的问题记在心里 / 请爸爸妈妈帮你添加好奇卡」；dark「请爸爸妈妈来」（→ 家长验证）；ghost「先看看我的视频」。

### 7. 制作等待 MakingScreen
- NavBack「正在制作 / 做好啦」。
- 插画区高 270，圆角 32，sun-wash 底：小问 150。排队时 think，并显示「前面还有 2 个小朋友的问题」；制作中 paint，状态文案每 ~2s 轮换：小问在想怎么讲… / 正在核对书里的说法… / 正在一笔一笔画画面… / 正在配声音…
- 问题标题 26/900。
- 三段进度：排队 / 画画配音 / 做好啦。已完成 = ink，当前 = 流动黄色斜纹，未到 = line；高 10。
- 「大约还要 **12** 分钟」（数字 Baloo 2 30）。
- 小知识卡（leaf 底）：「等一等的时候：章鱼有三颗心脏哦。」（建议后端下发小知识列表）
- 「可以先去玩一会儿，做好了会出现在「我的视频」里。」
- 取消链接：「不问这个了（好奇卡会退回）」→ 退卡、删除任务、回首页。
- **完成态**：插画区换成 sky 底 + 封面 + 中间黄色播放按钮；文案「小问画好了 1 分 41 秒的动画，最后还有一个你可以在家试试的小实验。」；primary「看视频」。

### 8. 我的视频 VideosScreen
- TopBar + H1「我的视频」+「已经问了 **12** 个为什么」。
- 2 列网格（行距 18，列距 14），封面 3:4，圆角 18，1.5px line 描边；下方标题 15/700，再下方「1:41 · 今天」13 ink-3。
- 制作中的条目：封面上盖一层 rgba(255,245,214,.82)，中间小问 64（paint）+ 黄色胶囊「小问在画…」；副文案「大约 12 分钟」；点击进入制作页。
- 没有封面图时用 FauxCover：#FAF6EE 底，左上黑色小标签「AI为什么100」，标题两行，「为什么」一行，后半句加 sun-soft 半高下划线，下方是话题色的「关键画面」区域。

### 9. 播放页 PlayerScreen
- 播放器高 420，圆角 30，#FAF6EE 底；暂停时中间放 76px 黄色播放按钮（3px ink 描边，阴影 `0 5px 0 ink`）。底部控制条：播放/暂停图标 + 进度条（高 8，已播放部分 sun-deep，拖拽圆点 18 白底 3px ink 描边）+「0:42 / 1:41」。
- 问题标题 25/900 + 一句话总结（16 ink-2）。
- 小实验卡（coral 底，烧瓶图标）：「你可以试试」+ 实验内容。
- 追问卡（sky 底）：小问 54（think）+「小问想问你」+ 追问问题 18/900 + primary「我也想知道，问这个」→ 回首页并直接弹出 ConfirmSheet。
- 并排两个 ghost：「再看一遍」/「问别的」。
- 总结、小实验、追问这三段文字需要后端随视频一起返回（新增字段，见下）。

### 10. 家长验证 ParentGate
- 白底，56px ink 圆角方块里放锁图标；「请爸爸妈妈来回答」24/900；「家长中心可以购买好奇卡和管理账号」。
- 算式 Baloo 2 800 44「6 × 7 = ?」（实现时随机出两位数乘法，答案两位数）。
- 2 个答案格 64×72，圆角 18；有输入时 ink 描边 + sun-wash 底。答错时边框变 coral-ink，整行 shake，提示「不对哦，再想想」，0.65s 后清空。
- 3×4 数字键盘（高 60，圆角 18，paper 底），最后一格为删除键。

### 11. 家长中心 ParentCenter
- 余额卡：ink 底，圆角 28；「还剩好奇卡」+ 数量 Baloo 2 800 52（sun 色）+「张」；「1 张 = 1 个为什么 · 永久有效」；右侧小问 84（happy）。
- 「添加好奇卡」/「不订阅 · 不自动续费」。
- 卡包列表（PackRow：左侧 52px 黄色数字块，中间标题和单价，右侧「划线原价 + 价格胶囊」）：
  | id | 张数 | 原价 | 上线特惠价 | 标签 | 说明 |
  |---|---|---|---|---|---|
  | first | 1 | ¥2 | –（不参与） | 新用户专享（coral-ink） | 仅限首次，购买后隐藏此行；sun-wash 底 |
  | one | 1 | ¥8 | ¥6 | – | 临时想问一个 |
  | p10 | 10 | ¥69 | ¥49 | – | 每张 ¥4.9（原价时 ¥6.9） |
  | p30 | 30 | ¥139 | ¥119 | 最多家长选（ink），2.5px ink 描边 | 每张 ¥3.97（原价时 ¥4.63） |
  | p50 | 50 | ¥189 | ¥169 | 最划算（leaf-ink） | 每张 ¥3.38（原价时 ¥3.78） |
- **价格配置（后台下发，改完不用发版）**：设计稿中的对应对象是 screens-parent.jsx 里的 `PRICING`。
  ```json
  { "launchPromo": true, "promoBadge": "上线特惠", "promoEndsAt": "2027-01-15T00:00:00+08:00" }
  ```
  - `launchPromo` 为 true 时显示特惠价，原价以价格胶囊下方的小字「特惠结束后 ¥X」呈现（ink-2，11px/500，**不用划线价**）；为 false 时只显示原价。每张单价按当前价格计算。
  - `promoBadge`：「添加好奇卡」标题旁的胶囊文案（coral-ink 底、白字 12/900），可以改成「双 11 特惠」等。留空或 `launchPromo` 为 false 时不显示。
  - `promoEndsAt`（可选）：到时间后客户端自动按 false 处理。
  - App 启动和进入家长中心时拉取 `/config`，并缓存最近一次的结果；拉取失败时按 `launchPromo: false` 处理（只显示原价，避免虚标特惠）。**实际扣款价格以 App Store Connect 为准**：特惠期在 ASC 里把商品价格设为特惠价（或者为原价和特惠价各建一套商品 ID，由开关决定展示哪一套），结束时同时改 ASC 价格和开关。界面上的价格文字用 StoreKit 返回的 `displayPrice`，原价从配置读取。
  - 注意审核：「特惠结束后 ¥X」必须是之后真实会恢复的价格。
- 价格必须对应 App Store Connect 中国区价格档。商品均为**消耗型 IAP**；`Kepu90.storekit` 需要同步更新这 5 个商品。
- 保障说明（盾牌图标）：「视频没做出来，好奇卡自动退回。好奇卡跟随账号，换手机登录即可继续使用。购买由 Apple 账户支付。」
- 「孩子最近问了」列表：42px 封面 + 问题 +「今天 · 看了 3 遍」。
- 设置组：账号与安全（mama@…）/ 用户协议与隐私政策；最下方「退出登录」。
  - **不做「恢复购买」**：好奇卡是消耗型 IAP，StoreKit 无法恢复；余额存服务端、随账号同步。
- **购买流程（点行即买，没有选中态）**：
  1. 点任一套餐行 → 立即调用 `Product.purchase()`。不存在"先选中、再点底部购买按钮"的步骤。
  2. 等待中：被点的行价格胶囊换成 18px 转圈（2.5px ink 描边、顶部透明、0.8s 匀速旋转）；其它行 `opacity .45` 并禁用，防止重复下单。
  3. 系统弹出 Apple 支付面板（系统 UI，不用自绘）。
  4. `.success(.verified)` → 把交易 JWS 发给服务端验单并入账 → 刷新 `cards` → `transaction.finish()` → 出 BoughtSheet。
  5. `.userCancelled` → 静默还原，不提示。
  6. `.pending`（家长审批 / Ask to Buy）→ toast「等待家长批准，批准后自动到账」；之后由 `Transaction.updates` 补发入账。
  7. 失败 / 验单失败 → toast「没有完成购买，未扣款」，还原。
  - App 启动时监听 `Transaction.updates`，处理未 finish 的交易（防止付款成功但入账前 App 被杀）。
- 购买成功 → BoughtSheet：小问 100（happy）+ 倾斜的「+N」标签；「已添加 N 张好奇卡」/「可以把手机交给孩子了」；primary「好的」→ 回首页。

---

## 交互与状态
- 路由：welcome → register → home ⇄ videos（Tab）；home → making → player；任意位置点 CardPill/ParentPill → gate → parent。
- 状态：`cards: Int`，`firstPackUsed: Bool`，`launchPromo` / `promoBadge`（远程配置），`isRecording`，`transcript`（流式语音识别），`confirmQuestion?`，`activeSheet: out|type|bought|nil`，`jobs`（每个任务：id、问题、阶段 queued/making/done、activity 序号、eta）、`videos`，播放器的 `playing` 和 `position`。
- 扣卡时机：在 ConfirmSheet 点「就问这个！」时扣 1 张（建议服务端预扣）；取消或生成失败时退回。
- 制作进度：轮询或推送任务状态；视频完成后发本地通知「小问画好啦：<问题>」。
- 录音：按下开始（需要麦克风 + 语音识别权限，zh-CN），手指移出按钮或松开都算结束；识别结果不足 3 个字时让孩子重说。
- 所有购买入口都必须经过家长验证（儿童类 App 审核要求）。

## 后端字段建议（视频对象）
`question, topic(sky|leaf|coral|grape), coverURL, duration, createdAt, status, summary, experiment, followUpQuestion, playCount`

## 语音（与 pipeline 相关）
小问用 zh-CN-YunxiaNeural，讲解旁白用 zh-CN-XiaoyiNeural，语速 -8%。上线前把 Edge TTS 换成 Azure Speech 商用服务。

## 素材
- `assets/cover-thunder.jpg` / `cover-ice.jpg` / `cover-dino.jpg` / `cover-fingers.jpg`：本频道真实成片封面（#8 / #2 / #6 / #7，标签「AI为什么100」）。设计稿里的「我的视频」、播放页、官网、小红书拼图只用这 4 个；「制作中」示例无封面，用 FauxCover。`cover-star/sky/onion/sea.jpg` 是旧频道封面（标签「一分钟科普」），只留给 Logo 方案对比，不要再用。
- 价格展示：特惠期间大字写特惠价，下方灰色小字「特惠结束后 ¥原价」（`screens-parent.jsx` 的 `Was`），**不用划线价**。英文为「¥8 after the launch offer」。
- 视频时长统一写「约 100 秒」（实际 83–105 秒）；列表里显示每条的真实时长。
- **Logo（方案 A：小问的头 = 问号的点）**，文件在 `brand/` 里：
  - `app-icon-1024.png` / `.svg`：App 图标，sun 底、直角满版，圆角交给 iOS 处理。放进 `Assets.xcassets/AppIcon`。
  - `logo-mark.svg`：标准色标志（墨色描边、白色头部、墨色屏幕、黄色眼睛）；`logo-mark-on-dark.svg` 用在深色底上。
  - `logo-mark-mono-ink.svg` / `logo-mark-mono-white.svg`：单色线稿版，用于 ≤32px 的场景、水印和视频角标。
  - `avatar.svg` / `avatar-dark.svg` / `avatar-512.png`：社交头像。
  - 字标「AI为什么100」：「AI」「100」用 Baloo 2 800，「为什么」用 Noto Sans SC 900；英文 AIWHY100 用 Baloo 2 800，字距 0.28em。
  - 标志 + 字标横排组合：标志高 = 字号 × 2，间距 = 字号 × 0.47；**字标垂直居中对齐小问的头部，不是对齐整个标志外框**（头部中心比外框中心低 18.5% 标志高度，见 marketing.jsx `Mark`）。官网导航、页脚、海报都按这条规则。
  - App 内使用：kit.jsx 的 `LogoMark`，可直接转成 SwiftUI `Shape` 或作为 PDF 矢量资源导入。
  - 旧的 `ref/AppIcon.png`（黄底问号）已作废。
- 小问：目前是代码绘制的占位形象（kit.jsx `Bot`）。正式版要换成插画师提供的 5 个表情（PDF 矢量或 Lottie），实现时把 `BotView(mood:)` 的接口留好，到时直接替换。
- 图标：24×24 线性图标，描边 2，圆角端点，路径数据在 kit.jsx `KI` 里。可以改用对应的 SF Symbols（mic.fill、lock.fill、play.fill、square.grid.2x2、questionmark.bubble、keyboard、arrow.counterclockwise、checkmark、chevron.right/left、xmark、star.square、flask、sparkles、gearshape、checkmark.shield、doc.text）。

## 二、官网（aiwhy100.com）
设计稿：`官网落地页.html`（响应式，桌面/手机两档）。

### 放在哪、怎么上线（按仓库现状）
- 现状：`admin/api/src/app.ts` 按 Host 分流，站点域名访问 `/` 时 302 到 `/app/`（PWA）。注意 `admin/web` 是**后台**，不要和官网混用。
- 新建 `admin/site/`：纯静态 `index.html` + `styles.css` + `site.js`（只负责拉价格）+ `img/` + `fonts/`。不用 React、不需要构建，首屏不依赖 JS。
- 改 `app.ts`：站点 Host 的 `/` 改为返回 `admin/site/index.html`（不再 302 到 `/app/`）；静态资源挂在 `/site/` 前缀下，并把它加进站点 Host 的允许路径。`/app/`、`/legal/*`、`/support`、`/api/app/v1/*` 保持不变。
- `admin/Dockerfile` 把 `admin/site/` 复制进镜像；`config.ts` 加 `SITE_DIST`（默认 `site`），同 `WEB_DIST` / `APP_DIST` 的写法。
- 部署走现有 `deploy-server` 流程，不需要新的托管。`.cn` 和 `www` 的 301 已在 Cloudflare 配好（见 `docs/DOMAINS.md`）。
- 补测试：站点 Host 访问 `/` 返回 200 HTML；API Host 访问 `/` 仍然 302；`/app/` 不受影响。

### 内容
- 颜色、字体、按钮直接沿用 `brand.css`（复制需要的部分到 `styles.css`）。
- **字体自托管**：Google Fonts 在大陆访问不了。Baloo 2（600/700/800）直接下载 woff2；Noto Sans SC 只按页面实际用到的字做子集（pyftsubset 或 fonttools），控制在 200KB 以内。回退 PingFang SC。
- 手机截图区：不要在网页里重新搭 App 界面，直接用 `exports/appstore/01–06.png`（转成 webp，宽 600 左右）。
- Logo / favicon：`brand/logo-mark.svg`、`brand/app-icon-1024.png`（生成 180px apple-touch-icon 和 32px favicon）。
- 价格区：HTML 里先写**原价**（无 JS 也正确），`site.js` 再请求 `/api/app/v1/plans` 和 `/api/app/v1/config`（已存在，同源）：`launchPromo` 为 true 时显示划线原价和特惠价，`promoBadge` 有值时显示标签；请求失败就保留原价。
- 下载按钮 → App Store 链接（`SITE_APPSTORE_URL`，上架前先指向 TestFlight 公开链接或隐藏按钮）。二维码由这个链接生成 SVG，不要用设计稿里的占位图。
- 页脚：用户协议 `/legal/terms`、隐私政策 `/legal/privacy`、技术支持 `/support`、客服邮箱 support@aiwhy100.com、ICP 备案号（备案下来之前先留空，不显示这一行）。
- SEO：`<title>AI为什么100 · 孩子问一个为什么，AI 画 100 秒动画讲给他听</title>`、description、og:image（用 `exports/social/xhs-hook-1080x1440.png` 或单独裁一张 1200×630）。
- 验收：Lighthouse 移动端性能 ≥ 90；375 / 768 / 1280 三个宽度对照 `官网落地页.html` 截图自查。

## 包内文件
- `CHANGELOG.md`：每次设计更新的内容，最新的在最上面。**同步后先读这里，只实现有变化的部分。**
- `sync-design.sh`：同步脚本，首次使用时复制到仓库的 `scripts/`。
- `App 原型.html`：可点击原型（可以按住说话、走完购买流程；家长验证答案是 42）
- `App 画板.html`：所有屏幕和状态的静态画板
- `kit.jsx` / `screens-kid.jsx` / `screens-parent.jsx`：各屏幕的精确数值都在这里
- `brand.css`：tokens 与按钮样式、动画关键帧
- `ios-frame.jsx`、`design-canvas.jsx`：仅用于展示，不需要实现
- `assets/`、`ref/`：素材
