# 主题架构、社区 CSS 兼容与内置阅读主题开发指南

本文档说明 `better-tavern-ui` 当前的三层样式架构、对社区自定义 CSS 主题的兼容边界，以及内置阅读主题（「文库纸」「暮色纸」）与后续新增内置主题的标准规范。

---

## 1. 酒馆主题与自定义 CSS 的工作原理

在 SillyTavern / TauriTavern 中，用户外观由两层叠加构成：

1. **主题 JSON（颜色变量层）**：位于 `data/<user>/themes/*.json`，切换时 `power-user.js` 将 10 个核心变量写入 `:root`（`document.documentElement.style`）：
   - `--SmartThemeBodyColor`、`--SmartThemeEmColor`、`--SmartThemeUnderlineColor`、`--SmartThemeQuoteColor`
   - `--SmartThemeChatTintColor`、`--SmartThemeBlurTintColor`、`--SmartThemeUserMesBlurTintColor`、`--SmartThemeBotMesBlurTintColor`
   - `--SmartThemeBorderColor`、`--SmartThemeShadowColor`
2. **自定义 CSS（`<style id="custom-style">`）**：保存于 `power_user.custom_css`，由 `applyCustomCSS()` 直接插入 `<head>`。
   - **安全区（跟随主题模式下 100% 放行）**：美化 `#chat`、`.mes`、`.mes_block`、`.mes_text`、`.mesAvatarWrapper`、`#form_sheld`、`#send_form`、`#send_textarea`、`#qr--bar` 等阅读舞台排版。
   - **已屏蔽的破坏区**：
     - 社区主题对 `#top-settings-holder` / `.drawer` / `.drawer-toggle` / `.drawer-icon` 的定位、高度、显隐与图标替换（如「底部栏」强制置底与磨砂 `::before`、「泉此方」依赖 `--topBarBlockSize` 导致折叠与鼠标离场透明、「仿 DS」固定高度并隐藏中间 7 枚图标、用双 ID 覆写左右 SVG 与注入标题伪元素）——已在 [style/chrome.css](file:///D:/111/项目/better-tavern-ui/style/chrome.css) 用 **5-ID 高特异性选择器 + `!important`** 彻底锁定结构。
     - 社区主题对寄宿抽屉 `.drawer-content.st-ws-hosted::before/::after` 注入的深色磨砂层——已在 [style/workspace.css](file:///D:/111/项目/better-tavern-ui/style/workspace.css) 清除。
     - **纯配色同步原则**：在「跟随主题」模式下，[shelf/util.js](file:///D:/111/项目/better-tavern-ui/shelf/util.js) 的 `applyThemePalette()` 仅采集社区主题配色（`--SmartTheme*`、`--ui-*`、`--izumi-*`、`--ds-*` 与 `#chat`/`#send_form` 实测色）合成 `--sh-*` 与 `--rd-*`，不透传社区主题的圆角、边框方向或毛玻璃到插件外壳，保持全站统一视觉规范。

---

## 2. 本插件的三层样式架构（均已落地）

```text
Layer 1 · 非阅读页外壳皮肤 + 酒馆原生弹窗全覆盖（已实现）
  控制对象：#st-rail / #st-shelf / #st-workspace / #st-detail / #st-import-modal / #st-update-modal
           以及挂载在 <body> 下的酒馆原生弹窗与下拉层（dialog.popup / #dialogue_popup / #select_chat_popup
           / #character_popup / #completion_prompt_manager_popup / .select2-dropdown / #options / #extensionsMenu / .list-group 等）
  切换方式：body[data-sh-skin="" | "light" | "paper" | "dusk"]
  令牌体系：--sh-*（同步重映射 --SmartTheme* 与 --black*/--grey*/--white*，按页面状态精准触发，根治原生弹窗漏黑）

Layer 2 · 阅读页两侧控件配色（已实现）
  控制对象：#st-read-left / #st-read-right / #st-read-hint
  切换方式：由 applyThemePalette() 实时采样当前阅读舞台色彩写入 --rd-*；
           启用内置阅读主题时，style/themes/*.css 直接在子容器声明 --rd-* 压过内联采样值。

Layer 3 · 内置阅读页完整主题（已实现：文库纸 / 暮色纸，支持三档作用范围）
  控制对象：#sheld / #chat / .mes / .mes_block / .mes_text / #form_sheld / #send_form / #qr--bar 及阅读页内原生弹窗
  切换方式：body.st-modern[data-rd-skin="" | "paper" | "dusk"]
  作用范围：prefs.skinScope = "shell"（仅非阅读页）| "read"（仅阅读页）| "both"（全部影响，默认）
  样式文件：style/themes/paper.css（文库纸）、style/themes/dusk.css（暮色纸），按需加载至 <head> 末尾
```

> **零侵入原则**：默认 `skin: 'theme'`（跟随酒馆原生主题与自定义 CSS），未选择内置阅读主题时不会挂载任何 `style/themes/*.css`；也不会改写用户的 `power_user.custom_css`，随时切回即可无损还原。

---

## 3. 已内置外观一览

| 偏好值 (`skin`) | 显示名称 | 配色基调 | 支持三档作用域 (`skinScope`) |
|---|---|---|---|
| `theme` | 跟随主题 | 实时采样酒馆主题与社区自定义 CSS 配色 | 否（全站跟随酒馆） |
| `light` | 阅读器浅色 | 清爽高对比浅灰白外壳 | 否（仅非阅读页与首页/工作台弹窗） |
| `paper` | 文库纸（原便签纸 / 日轻风格-日间） | 燕麦再生纸 `#E4DFD5` · 碳素墨 `#2C3036` · 水洗绀蓝 `#4A6984` · 落日杏木 `#C68263` | **是**（仅非阅读页 / 仅阅读页 / 全部影响） |
| `dusk` | 暮色纸（日轻风格-深色） | 暮色黛蓝灰 `#1A1E24` · 石膏白 `#C9C5BE` · 夜色绀蓝 `#7395B3` · 落日杏木 `#C68263` | **是**（仅非阅读页 / 仅阅读页 / 全部影响） |

---

## 4. 新增一套内置阅读主题的标准接入清单

1. **外壳配色层**（[style/tokens.css](file:///D:/111/项目/better-tavern-ui/style/tokens.css)）：
   - 新增 `body.st-modern[data-sh-skin='<id>']` 的 `--sh-*` 与 `--SmartTheme*` / `--black*` / `--grey*` / `--white*` 令牌块，并同步加入 `<body>` 级原生弹窗与 `.select2-dropdown` 选择器组（按 `.st-shelf-open` / `.st-ws-open` / `:has(#st-detail.is-open, #st-import-modal.is-open)` 与 `:not(.st-shelf-open):not(.st-ws-open)[data-rd-skin='<id>']` 精确隔离）。
2. **阅读页主题样式**（`style/themes/<id>.css`）：
   - 全部规则严格以 `body.st-modern[data-rd-skin='<id>']` 开头，仅修饰 `#sheld`、`#chat`、`.mes`、`#form_sheld`、`#send_form`、`#qr--bar` 及阅读页侧边控件 `:is(#st-read-left, #st-read-right, #st-read-hint)`。
   - 在 `#sheld, #chat, #form_sheld` 上一并注入对应的 10 个 `--SmartTheme*` 变量，确保无论用户原本酒馆底色是纯黑还是纯白都能准确还原。
   - 纸纹等整页 `::after` 修饰必须附带 `:not(.st-shelf-open)`，避免在「仅阅读页」模式下串到书架首页。
   - **严禁**写裸 `body`/`html`/`*`/`.menu_button`/`textarea`/`input`/`select` 规则，**严禁**修改 `html` 的 `transform`/`height`。
3. **脚本接入**：
   - 在 [ui/settings.js](file:///D:/111/项目/better-tavern-ui/ui/settings.js) 的 `BUILTIN_READ_SKINS`、`SKIN_DESCRIPTIONS` 与皮肤分段器注册新 ID（`syncBuiltinThemeLink` 会自动将其 `<link data-st-modern-theme>` 挂载并置尾于 `<head>`，确保晚于 `#custom-style`）。
   - 在 [shelf/shelf.js](file:///D:/111/项目/better-tavern-ui/shelf/shelf.js) 的 `SKIN_CYCLE` 与 [index.js](file:///D:/111/项目/better-tavern-ui/index.js) 的 `mountBootVeil()` 补充对应项。
4. **双端回归验证**：
   - 分别切换「仅非阅读页」「仅阅读页」「全部影响」，验证书架、工作台、原生确认弹窗、Select2 下拉框、阅读正文与两侧磁吸条均无漏黑或串色，并运行 CSS 作用域检查确认 0 违规。
