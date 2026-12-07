# 主题架构、社区 CSS 兼容与内置阅读主题开发指南

本文档说明 `better-tavern-ui` 当前的样式架构、对社区自定义 CSS 主题的兼容边界，以及内置主题（「文库纸」「暮色纸」）复用酒馆原生主题机制的标准规范。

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
     - 社区主题对 `#top-settings-holder` / `.drawer` / `.drawer-toggle` / `.drawer-icon` 的定位、高度、显隐与图标替换——已在 [style/chrome.css](file:///D:/111/项目/better-tavern-ui/style/chrome.css) 用 **5-ID 高特异性选择器 + `!important`** 彻底锁定结构。
     - 社区主题对寄宿抽屉 `.drawer-content.st-ws-hosted::before/::after` 注入的深色磨砂层——已在 [style/workspace.css](file:///D:/111/项目/better-tavern-ui/style/workspace.css) 清除。
     - **纯配色同步原则**：在「跟随主题」模式下，[shelf/util.js](file:///D:/111/项目/better-tavern-ui/shelf/util.js) 的 `applyThemePalette()` 仅采集社区主题配色合成 `--sh-*` 与 `--rd-*`，不透传社区主题的圆角、边框方向或毛玻璃到插件外壳，保持全站统一视觉规范。

---

## 2. 本插件的样式架构

```text
Layer 1 · 外壳皮肤 + 酒馆原生弹窗覆盖
  控制对象：#st-rail / #st-shelf / #st-workspace / #st-detail / #st-import-modal / #st-update-modal
           以及挂载在 <body> 下的酒馆原生弹窗与下拉层（由单一 body.st-skin-popup 门控）
  切换方式：body[data-sh-skin="" | "light" | "paper" | "dusk"]
  令牌体系：--sh-*（同步重映射 --SmartTheme* 与 --black*/--grey*/--white*，根治原生弹窗漏黑）

Layer 2 · 阅读页两侧控件配色
  控制对象：#st-read-left / #st-read-right / #st-read-hint
  切换方式：由 applyThemePalette() 实时采样当前阅读舞台色彩写入 --rd-*；
           当切换到内置原生主题时，其 custom_css 亦附带精确的 --rd-* 令牌。

Layer 3 · 内置完整主题（文库纸 / 暮色纸，两档作用范围 + 原生主题切换）
  作用范围：prefs.skinScope = "shell"（仅书架）| "all"（全开启，默认）
           （已移除「仅阅读页」档位，历史配置自动平滑迁移至 "all"）
  全开启机制（ui/builtin-themes.js）：
           将「文库纸 / 暮色纸」10 色配置与 custom_css 打包为标准酒馆主题
           （BetterTavern - 文库纸 / BetterTavern - 暮色纸），自动通过酒馆原生主题导入/保存
           并触发 #themes 原生切换，直接替换当前酒馆主题与 custom_css，彻底告别旧主题叠盖串色；
           切离「全开启」时自动无损还原切换前记住的原酒馆主题（prefs.prevNativeTheme）。
```

> **零侵入原则**：默认 `skin: 'theme'`（跟随酒馆原生主题与自定义 CSS），未切换内置全开启主题时绝不触碰酒馆主题文件；随时切回「仅书架」或「跟随主题」即可自动还原原酒馆主题。

---

## 3. 已内置外观一览

| 偏好值 (`skin`) | 显示名称 | 配色基调 | 支持两档作用域 (`skinScope`) |
|---|---|---|---|
| `theme` | 跟随主题 | 实时采样酒馆主题与社区自定义 CSS 配色 | 否（全站跟随酒馆） |
| `light` | 阅读器浅色 | 清爽高对比浅灰白外壳 | 否（仅书架与非阅读页弹窗） |
| `paper` | 文库纸（日轻风格-日间） | 燕麦再生纸 `#E4DFD5` · 碳素墨 `#2C3036` · 水洗绀蓝 `#4A6984` · 落日杏木 `#C68263` | **是**（仅书架 / 全开启） |
| `dusk` | 暮色纸（日轻风格-深色） | 暮色黛蓝灰 `#1A1E24` · 石膏白 `#C9C5BE` · 夜色绀蓝 `#7395B3` · 落日杏木 `#C68263` | **是**（仅书架 / 全开启） |

---

## 4. 新增一套内置主题的标准接入清单

1. **外壳配色层**（[style/tokens.css](file:///D:/111/项目/better-tavern-ui/style/tokens.css)）：
   - 新增 `body.st-modern[data-sh-skin='<id>']` 与 `body.st-modern[data-popup-skin='<id>']` 的 `--sh-*` 与 `--SmartTheme*` / `--black*` / `--grey*` / `--white*` 令牌块。
2. **原生酒馆主题预设**（[ui/builtin-themes.js](file:///D:/111/项目/better-tavern-ui/ui/builtin-themes.js)）：
   - 在 `BUILTIN_THEME_NAMES` 与 `buildBuiltinThemeObject()` 注册新主题名、10 色变量及无 `@import`、无通用 `*` 选择器、无全屏 SVG 噪点层的 `custom_css`。
3. **设置与顶栏接入**：
   - 在 [ui/settings.js](file:///D:/111/项目/better-tavern-ui/ui/settings.js) 的 `BUILTIN_READ_SKINS`、`SKIN_DESCRIPTIONS` 与皮肤分段器注册新 ID；
   - 在 [shelf/shelf.js](file:///D:/111/项目/better-tavern-ui/shelf/shelf.js) 的 `SKIN_CYCLE` 与 [index.js](file:///D:/111/项目/better-tavern-ui/index.js) 的 `mountBootVeil()` 补充对应项。
