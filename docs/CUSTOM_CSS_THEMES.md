# 主题架构与新增「内置自定义 CSS」开发指南

本文档说明 `better-tavern-ui` 当前的样式分层机制，以及后续为阅读页和整体界面**增加多套内置自定义 CSS 主题**时的标准设计方案、冲突规避原则与落地步骤。

---

## 1. 酒馆主题与自定义 CSS 的工作原理

在 SillyTavern 中，用户外观由两层叠加构成：

1. **主题 JSON（颜色变量层）**：位于 `data/default-user/themes/*.json`，切换时 `power-user.js` 将以下核心变量写入 `:root`（`document.documentElement.style`）：
   - `--SmartThemeBodyColor`（正文主色）
   - `--SmartThemeEmColor`（斜体/独白色）
   - `--SmartThemeUnderlineColor`（下划线色）
   - `--SmartThemeQuoteColor`（对话引用色，常被用作主题强调色）
   - `--SmartThemeChatTintColor`（聊天区底色）
   - `--SmartThemeBlurTintColor`（面板/输入区底色）
   - `--SmartThemeUserMesBlurTintColor` / `--SmartThemeBotMesBlurTintColor`（用户/角色消息气泡底色）
   - `--SmartThemeBorderColor`（边框色）
   - `--SmartThemeShadowColor`（阴影色）
2. **自定义 CSS（`<style id="custom-style">`）**：保存于 `power_user.custom_css`，由 `applyCustomCSS()` 直接插入 `<head>`。  
   根据已调研的常见社区主题（如 `简约灰`、`嘎嘎白`），社区自定义 CSS 通常会同时做两类事情：
   - **安全区（我们希望完整兼容）**：美化 `#chat`、`.mes`、`.mes_block`、`.mes_text`、`.mesAvatarWrapper`、`#form_sheld`、`#send_form`、`#send_textarea`、`#qr--bar`、对话 `<q>` / 斜体 `<em>` / 标题 / 表格等阅读排版。
   - **易污染区（我们在插件外壳中已做屏蔽）**：对裸 `textarea`、`input`、`select`、`.menu_button`、`.text_pole`、`* { scrollbar-color }`、`body` 字体或 `#top-settings-holder` 写全局样式，容易把设置工作台和书架样式带歪。

---

## 2. 本插件的三层样式架构（含后续扩展位）

```text
Layer 1 · 外壳与工作台皮肤（已实现）
  控制对象：#st-rail / #st-shelf / #st-workspace / #st-detail / #st-import-modal
  切换方式：body[data-sh-skin="" | "light" | "paper"]
  令牌体系：--sh-*（light/paper 下同步重映射 --SmartTheme* 与 --black*/--grey*/--white*）

Layer 2 · 阅读页两侧控件配色（已实现）
  控制对象：#st-read-left / #st-read-right / #st-read-hint
  切换方式：不跟主页皮肤，由 shelf/util.js applyThemePalette() 实时采集 #chat / #send_form / --SmartTheme*
  令牌体系：--rd-*

Layer 3 · 阅读页内置自定义 CSS 预设（后续新增！）
  控制对象：#sheld / #chat / .mes / .mes_block / .mes_text / #form_sheld / #send_form / #qr--bar
  建议切换方式：body.st-modern[data-rd-preset="none" | "minimal-paper" | "soft-dark" | "novel-serif" | ...]
```

> **核心原则**：Layer 3（内置阅读页自定义 CSS）**默认关闭（`none`，即“跟随酒馆自身主题与用户自定义 CSS”）**，只有当用户在插件「界面设置」中显式挑选某一套内置阅读样式时才激活，且不改写用户原本保存在酒馆里的 `power_user.custom_css`，随时切回 `none` 即可无损还原。

---

## 3. 后续新增「内置自定义 CSS」的推荐实现方案

### 3.1 文件组织建议

```text
style/
├── tokens.css
├── ...
└── presets/                     # 新增：内置阅读页自定义 CSS 目录
    ├── minimal-paper.css        # 示例：纸感阅读器（参考「嘎嘎白」排版节奏，高对比浅色书页）
    ├── slate-minimal.css        # 示例：简约暗灰阅读（参考「简约灰」卡片与圆角发送栏）
    ├── warm-parchment.css       # 示例：羊皮纸护眼长文阅读（暖米底 + 衬线正文 + 舒适行高）
    └── glass-night.css          # 示例：暗夜柔光玻璃风
```

也可建立统一注册表 `ui/presets.js`：

```js
export const READING_PRESETS = [
    { id: 'none', name: '跟随酒馆原生 / 用户自定义 CSS', desc: '不干预聊天区样式，完全使用酒馆当前主题与自定义 CSS', file: null },
    { id: 'minimal-paper', name: '素白书页', desc: '干净纸面排版、清晰对话层次与舒适段距', file: 'style/presets/minimal-paper.css', tone: 'light' },
    { id: 'slate-minimal', name: '简约暗灰', desc: '低眩光深灰卡片气泡、清爽输入栏与悬浮快捷回复', file: 'style/presets/slate-minimal.css', tone: 'dark' },
    { id: 'warm-parchment', name: '羊皮纸护眼', desc: '暖色护眼底纹、古典排版间距与柔和引用色', file: 'style/presets/warm-parchment.css', tone: 'light' },
];
```

### 3.2 按需动态加载与优先级策略

1. **按需挂载 `<link>`，避免无用 CSS 常驻**：
   - 在 `shelf/prefs.js` 新增偏好键 `readingPreset: 'none'`（以及可选微调项：阅读正文字号 `readFontSize`、行高 `readLineHeight`、最大版心宽度 `readMaxWidth`、段间距 `readParaGap`）。
   - 切换预设时，只加载目标 `style/presets/<id>.css` 到 `<head>` **最末尾**（确保晚于酒馆 `<style id="custom-style">`），并设置 `document.body.dataset.rdPreset = id`。
   - 卸载旧预设的 `<link>`，并立即重新调用 `applyThemePalette()` 与 `syncReadingAnchors()`，让阅读页两侧 `--rd-*` 磁吸控件自动同步新预设的颜色！
2. **与用户现有 `power_user.custom_css` 的共存模式**：
   - **`none`（默认）**：完全尊重用户自己的酒馆主题与自定义 CSS，零覆盖。
   - **选中内置预设时**：所有规则以 `body.st-modern[data-rd-preset='<id>']` 开头（特异性高于社区自定义 CSS 常见的裸 `.mes_block` / `#chat` / `#send_form`，无需滥用 `!important` 即可稳定生效；仅在对抗用户带 `!important` 的 `#chat` / `#send_form` 背景或字色时局部使用）。
   - **可选“仅配色跟随酒馆主题”开关**：若内置预设主要使用 `var(--SmartTheme*)` 或可派生色板，用户就能获得“内置现代排版 + 酒馆原主题配色”的组合效果。
3. **支持用户再叠加小段自定义覆盖（可选增强）**：
   - 如有需要，可在 `界面设置` 提供一个独立的“插件附加阅读 CSS”文本框（存 `localStorage`），注入在预设 `<link>` 之后，方便进阶用户微调而不污染酒馆原主题配置。

---

## 4. 编写内置阅读页自定义 CSS 的安全选择器清单

编写 `style/presets/*.css` 时，**只修改阅读舞台区域**，切勿泄漏到 `#st-shelf` / `#st-workspace` / `#st-detail`：

### 推荐作用的目标选择器
- **主舞台与背景**：
  - `body.st-modern[data-rd-preset='...']`（仅作用于无 `.st-shelf-open` 时的页面底色，或直接作用于 `#sheld` / `#chat`）
  - `body.st-modern[data-rd-preset='...'] #sheld`（控制版心宽度与居中）
  - `body.st-modern[data-rd-preset='...'] #chat`（背景、内边距、圆角、滚动条）
- **单条消息与气泡**：
  - `body.st-modern[data-rd-preset='...'] #chat .mes`（楼层间距、布局方向）
  - `body.st-modern[data-rd-preset='...'] #chat .mes[is_user='true'] .mes_block` / `.mes[is_user='false'] .mes_block`（区分用户与角色气泡视觉）
  - `body.st-modern[data-rd-preset='...'] #chat .mesAvatarWrapper`、`.mesAvatarWrapper .avatar`（头像大小、圆角、边框、元信息行）
  - `body.st-modern[data-rd-preset='...'] #chat .mes_block .ch_name .name_text`（角色名）
- **阅读正文排版（核心体验）**：
  - `body.st-modern[data-rd-preset='...'] #chat .mes_text`（字号、行高 `1.75 ~ 1.9`、字距、字体族）
  - `#chat .mes_text p`（段距 `0.8em ~ 1em`、首行缩进可选）
  - `#chat .mes_text q`（对话高亮色与字体风格）
  - `#chat .mes_text em` / `strong` / `u` / `blockquote` / `code` / `pre` / `table` / `details` / `hr`
- **底部发送栏与快速回复**：
  - `body.st-modern[data-rd-preset='...'] #form_sheld`、`#send_form`、`#send_textarea`
  - `#leftSendForm`、`#rightSendForm`、`#options_button`、`#extensionsMenuButton`、`#send_but`
  - `#qr--bar`、`#qr--bar .menu_button`（注意移动端兼容性，避免仅依赖 `:hover` 导致手机打不开 QR 栏！）

### 严格禁止在内置预设中出现的写法
- ❌ 禁止裸写 `textarea`、`input`、`select`、`button`、`.menu_button`、`.text_pole`、`p`、`h1-h6`、`*`
- ❌ 禁止修改 `html` 的 `transform` / `perspective` / `height`
- ❌ 禁止给 `#top-settings-holder` 或 `#sheld` 的父级施加 `opacity < 1`
- ❌ 禁止在手机端（`max-width: 768px`）给 `#sheld` / `#chat` 写过大的左右固定 `padding` 导致窄屏正文被压成细条

---

## 5. 新增一套内置自定义 CSS 的标准接入清单

1. 在 `style/presets/<id>.css` 编写样式，全部规则以 `body.st-modern[data-rd-preset='<id>']` 作用域前缀包裹，并兼顾 `@media (max-width: 768px)` 手机排版。
2. 在 `ui/presets.js` 注册该预设元信息，并在 `index.js` 启动与卸载（`unmount()`）生命周期中接入应用与清理。
3. 在 `shelf/prefs.js` 保存选中项，在 `ui/settings.js` 的「外观与视觉皮肤」卡片中渲染预设选择器（支持实时预览切换）。
4. 切换预设后立即调用 `applyThemePalette()` + `syncReadingAnchors()`，确保 `#st-read-left` / `#st-read-right` 的 `--rd-*` 配色与磁吸坐标同步更新。
5. 使用包含完整 Markdown 元素的测试角色卡（如 `主题开发`，涵盖标题、引用、斜体、加粗、代码块、表格、注音 `<ruby>`、`<details>` 折叠、长段落）在桌面（`1280×860`）与手机（`390×844`）分别验证视觉对比度、输入栏可用性与 QR 栏交互。
