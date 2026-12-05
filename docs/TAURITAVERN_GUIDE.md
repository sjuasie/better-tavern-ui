# TauriTavern 适配说明与精简仓库索引

本手册仅记录在 `BetterTavern UI` 适配 TauriTavern 过程中实际查阅并依赖的仓库文件、运行时机制与差异坑点（非全量仓库扫描），方便后续迭代与排错速查。

> 本地只读参考仓库：与本插件同级的 `TauriTavern/` 目录（严禁直接修改 TauriTavern 核心文件，所有适配均在插件侧完成并保持对标准 SillyTavern 的 100% 兼容）。

---

## 1. 精简仓库索引（仅本次适配涉及文件）

| 路径（相对 `TauriTavern/`） | 作用与关注点 |
|---|---|
| `ExtensionDEV.md` | 第三方扩展接入说明：扩展目录、`window.__TAURITAVERN__` 检测、窗口化聊天与 Layout ABI 入口 |
| `rspack.config.js` | 构建配置：确认核心 `script.js` / `scripts/*.js` 不打包，仍以原生 ESM 形式提供动态 `import()`；仅内置 React 面板（`agent-system`、`mcp-manager`、`in-app-agent`、`tauritavern-settings`）走打包 |
| `docs/CurrentState/ThirdPartyExtensions.md` | 第三方扩展加载契约：`/scripts/extensions/third-party/<ext>/*` 静态资源端点、local/global 优先级、延迟激活与 `APP_READY` auto-fire 时序 |
| `docs/API/Layout.md` | 视口与系统栏契约（`abiVersion: 2`）、iOS 原生抽屉栏（`data-tt-drawer-bar`）说明 |
| `src/index.html` | 主页面 DOM 骨架：与 ST 保持一致的 9 个顶层抽屉，另含 `#tauritavern_settings_button`、`.tt-deprecated-extras-api`、`#WI_panel_pin_div` 与内置扩展容器 |
| `src/script.js` | 前端核心：`$ ('html').on('touchstart mousedown')` 全局抽屉自动收起逻辑（`L13974-L14004`）、`.inline-drawer-toggle` 处理及导出的 `closeCurrentChat` / `deleteCharacter` / `deleteCharacterChat` / `deleteCharacterChatByName` 等接口 |
| `src/style.css` | 核心样式：`.drawer-content.closedDrawer` 的 `clip-path` / `translate` 隐藏机制（`L5982-L6002`）与 `textarea.autoSetHeight` |
| `src/scripts/drawers.js` | TauriTavern 统一抽屉状态机：`setTopLevelDrawerOpen`、`isTopLevelDrawerOpen`、`subscribeDrawerState`、`setInlineDrawerOpen`、`isInlineDrawerOpen`（含 `tt-drawer-state-change` 与 `inline-drawer-toggle` 派发） |
| `src/scripts/tauri/perf/inline-drawer-motion.js` | 内嵌手风琴的 Web Animations 展开/收起动画与取消逻辑 |
| `src/scripts/drawer-bar.js` & `src/css/tauritavern-drawer-bar.css` | 宿主原生抽屉栏同步（`data-tt-drawer-bar` 会隐藏 `#top-settings-holder > .drawer > .drawer-toggle`） |
| `src/css/extensions-panel.css` | 扩展页样式：`.extension_container { display: contents; }`、`.tt-deprecated-extras-api { display: none; }` |
| `src/css/tauritavern-oled-background.css` | OLED 纯黑背景模式（覆写 `body` 上的 `--SmartTheme*TintColor`） |
| `src/css/mobile-styles.css` & `src/css/popup.css` | ≤1000px 抽屉/视口样式；原生 `<dialog class="popup">` 顶层弹窗样式 |
| `src/tauri/main/services/panel-runtime/install.js` / `panel-runtime-service.js` / `panel-runtime-profiles.js` / `preinstall.js` | Panel Runtime 休眠服务入口，将管理器挂载至 `globalThis.__TAURITAVERN_PANEL_RUNTIME__`（支持 `off` / `compat` / `aggressive`） |
| `src/tauri/main/services/embedded-runtime/embedded-runtime-manager.js` | 休眠槽位管理器：`register`（写入 `el.dataset.ttRuntimeSlotId`）、`setVisible`、`reconcile`（注意：目标节点必须 `isConnected === true` 否则会被注销） |
| `src/tauri/main/adapters/panel-runtime/top-settings-panel-parking.js` | 顶层抽屉子树休眠：`#left-nav-panel`（`.scrollableInner`）、`#WorldInfo`（`#world_popup_entries_list` 或 `#wi-holder`）、`#user-settings-block`（`#user-settings-block-content`）、`#Backgrounds`（`#bg_tabs`） |
| `src/tauri/main/adapters/panel-runtime/extensions-subtree-gates.js` | `#rm_extensions_block` 下各 `.extension_container` 子树的休眠/恢复门控（`regex_container` / `qr_container` 除外） |
| `src/tauri/main/adapters/panel-runtime/api-connections-subtree-gates.js` | `#rm_api_block` 按 `main_api` / `chat_completion_source` / `textgen_type` 的按需挂载门控 |
| `src/scripts/extensions/in-app-agent/` (`index.ts` / `drawer.ts` / `AssistantApp.tsx` / `style.css`) | TauriTavern 内置应用助手：挂载 `#tt-assistant` 到 `#AdvancedFormatting` 并默认设置 `data-tt-assistant="assistant"`，通过 CSS 隐藏同级格式化面板 |
| `src/scripts/extensions/agent-system/` & `mcp-manager/` & `tauritavern-version/` | TauriTavern 内置扩展面板（均通过 `.extension_container` 内的标准 `.inline-drawer` 结构渲染） |
| `src/scripts/tauri/setting/extension-menu-shortcuts.js` & `setting-panel/sync-popup.js` & `setting-panel/popup-utils.js` | 魔棒菜单快捷入口定义，包含「同步面板」（`openSyncPopup()`）与「刷新前端」（`window.location.reload()`） |
| `src/tauri/main/routes/chat-routes.js` & `character-routes.js` & `character-import-route.js` & `extensions-routes.js` | 前端 `/api/chats/*`、`/api/characters/*`、`/api/extensions/(discover\|install\|update\|delete\|version)` 路由兼容层（确认 `/api/chats/get` 返回完整聊天数组，`/api/extensions/update` 与 ST 接口字段一致） |
| `src/tauri/main/back-navigation.js` & `services/back-navigation/back-handler-stack.js` & `AndroidBackNavigationController.kt` | Android 返回键桥（同步调用 `window.__TAURITAVERN_HANDLE_BACK__()`，返回 `false` 时退出应用，否则依次关闭弹窗或调用 `#option_close_chat`） |
| `src/scripts/extensions.js` & `src/scripts/welcome-screen.js` | 第三方扩展延迟激活（`activateDeferredThirdPartyExtensions` 在 `APP_READY` 与 `startupStatus.remove()` 之后按 `loading_order` 串行加载）及欢迎页 `.welcomePanel` 渲染机制 |

---

## 2. 环境识别与已落地适配一览

### 环境判断
统一由 [shelf/util.js](file:///D:/111/项目/better-tavern-ui/shelf/util.js) 导出 `isTauriTavern()`：检测 `window.__TAURITAVERN__` / `__TAURITAVERN_MAIN_READY__` / `__TAURITAVERN_PANEL_RUNTIME__` 或 `#tauritavern_settings_button`。

### 已完成适配点
1. **顶栏品牌同步**（[shelf/shelf.js](file:///D:/111/项目/better-tavern-ui/shelf/shelf.js)）：TauriTavern 环境下左上角标题自动显示 `TauriTavern`，标准 SillyTavern 显示 `SillyTavern`。
2. **侧边栏快捷功能**（[ui/chrome.js](file:///D:/111/项目/better-tavern-ui/ui/chrome.js)、[style/chrome.css](file:///D:/111/项目/better-tavern-ui/style/chrome.css)）：仅在 TauriTavern 环境下，于首页/工作台左侧栏（及手机端底栏）的「设置」上方新增 **同步**（直接调起 `openSyncPopup()`，无需先进入角色卡）与 **刷新**（`window.location.reload()`）两个入口。
3. **防止二级/三级设置层级消失**（[ui/workspace.js](file:///D:/111/项目/better-tavern-ui/ui/workspace.js)、[style/workspace.css](file:///D:/111/项目/better-tavern-ui/style/workspace.css)）：
   - 寄宿抽屉期间临时添加 `.pinnedOpen`（释放时按原状态还原），避免点击工作台侧栏或页签时被 `script.js` 的 `$('html').on('touchstart mousedown')` 误判为点击外部并强制关为 `.closedDrawer`。
   - 对 `.drawer-content.st-ws-hosted` 重置 `clip-path / translate / transform / transition / opacity / visibility`，屏蔽 TauriTavern 的 `.closedDrawer` 裁切与位移动画。
4. **Panel Runtime 休眠兼容**（[ui/workspace.js](file:///D:/111/项目/better-tavern-ui/ui/workspace.js)、[ui/worldinfo.js](file:///D:/111/项目/better-tavern-ui/ui/worldinfo.js)）：
   - 预加载 `/scripts/drawers.js`，打开抽屉时先搬迁 DOM 保持 `isConnected === true`，再同步调用 `setTopLevelDrawerOpen` 与 `__TAURITAVERN_PANEL_RUNTIME__.setVisible + reconcile()` 立即解挂被休眠的子树，随后再扫描构建二级/三级目录；关闭时归位后再通知关闭。
   - 展开内嵌手风琴时同步调用 `setInlineDrawerOpen(drawer, true)`，取消在途动画并触发 `inline-drawer-toggle`。
   - 世界书工作室切换全局启用状态时，兼容 `aggressive` 模式下 `#wi-holder` 休眠，临时解挂写入 `#world_info` 后再恢复休眠。
   - 批量导入中心导入 UI 主题时，兼容 `#user-settings-block-content` 休眠，临时解挂读取 `#themes` 并触发原生 `#ui_preset_import_file` 后再恢复休眠。
5. **TauriTavern 独有界面整合**（[ui/workspace.js](file:///D:/111/项目/better-tavern-ui/ui/workspace.js)、[style/workspace.css](file:///D:/111/项目/better-tavern-ui/style/workspace.css)）：
   - **AI 回复格式化 (`#AdvancedFormatting`)**：识别内置 `#tt-assistant`，在二级目录首项提供「应用助手 (TauriTavern)」，并与「上下文模板 / 指令模式 / 系统提示词与停止词」自动联动切换模式，保留原生无框输入框样式。
   - **用户设置 (`#user-settings-block`)**：检测到 `#tauritavern_settings_button` 时将顶栏组命名为「TauriTavern 设置与语言」并提至二级目录第二项。
   - **原生抽屉栏防护**（[style/chrome.css](file:///D:/111/项目/better-tavern-ui/style/chrome.css)）：用 `display: flex !important` 保护插件侧栏与阅读页抽屉开关按钮不被 `tauritavern-drawer-bar.css` 隐藏。
6. **移动端返回键逐层回退与原生第 0 页防滞留**（[index.js](file:///D:/111/项目/better-tavern-ui/index.js)）：
   - 接管 `window.__TAURITAVERN_HANDLE_BACK__`（卸载时还原），同步按「原生弹窗 → 插件弹窗 → 工作台/世界书内层 → 阅读页回书架 → 书架抽屉/多选/筛选 → 首页双击退出」逐层返回，避免直接触发原生 `#option_close_chat` 跌回第 0 页；同步接入不改 URL 的移动端 `popstate` 守卫与 `#chat > .welcomePanel` 只读兜底监听。
7. **冷启动抢占与跨设备 `data/` 存储同步**（[manifest.json](file:///D:/111/项目/better-tavern-ui/manifest.json)、[index.js](file:///D:/111/项目/better-tavern-ui/index.js)、[shelf/sync-store.js](file:///D:/111/项目/better-tavern-ui/shelf/sync-store.js)）：
   - `loading_order` 设为 `1` 抢占第三方扩展串行队列首位，配合首帧遮罩与 7 份 CSS 并行加载压低启动窗口；同步监听 `EXTENSION_SETTINGS_LOADED` 并在启动后补跑首页静默清场。
   - 界面偏好、世界书分组与上次阅读记录写入 `ctx.extensionSettings.better_tavern_ui`（落盘于 `data/` 下设置文件），随 TauriTavern 双端同步 `data/` 自动一致。

---

## 3. TauriTavern 专属避坑备忘

1. **`.closedDrawer` 不只是 `display: none`**：TauriTavern 用 `clip-path: inset(0 0 100% 0)` 与 `translate` 做开关动画，一旦抽屉类被切回 `.closedDrawer`，仅靠 `display: block !important` 仍会整块不可见。
2. **严禁在节点脱树状态下调用 `PanelRuntime.reconcile()`**：`embedded-runtime-manager.js` 在 `reconcile` 中发现 `!slot.element.isConnected` 会直接永久 `unregister` 该槽位；搬迁面板时必须先 `appendChild` / `insertBefore` 再触发状态同步。
3. **`#AdvancedFormatting` 的 `[data-tt-assistant="assistant"]` 规则**：会用 `!important` 隐藏除 `#tt-assistant` 之外的所有直接子元素；切到传统格式化分区时需通过 `.ttia-advanced` 切回 `advanced` 模式并配 CSS 兜底。
4. **弹窗层级**：TauriTavern 的设置与同步弹窗基于原生 `<dialog>.showModal()` 渲染在浏览器 Top Layer，天然高于插件的 `#st-workspace` / `#st-rail`，无需抬高或压低其 `z-index`。
5. **冷启动第三方扩展延迟边界**：TauriTavern `src/script.js` 在 `APP_READY`、`startupStatus.remove()` 及 `initTokenizers()` / `initScrapers()` 之后才执行 `activateDeferredThirdPartyExtensions()`，纯第三方扩展无法在该时机之前执行 JS；因此需靠 `loading_order: 1` + 同步首帧遮罩 + 并行加载样式压到最短。
6. **FontAwesome 版本差异（TT vs ST）**：TauriTavern 内置新版 FontAwesome（通过 `--fa` 自定义属性渲染 `::before`），而 SillyTavern 内置经典版 FontAwesome（直接写 `.fa-xxx::before { content: "\f..." }`，没有 `--fa`）。在写图标 CSS 保护规则时切勿全局覆写 `content: var(--fa) !important`，否则在 TT 正常但在 ST 会导致图标全部透明消失。
7. **`/api/chats/search` 的 `last_mes` 毫秒时间戳**：TauriTavern 该接口返回的 `last_mes` 字段为数字型毫秒时间戳字符串（如 `1796476213084`），展示前需通过 `formatChatDateLabel()` 转为相对时间或本地日期字符串。
