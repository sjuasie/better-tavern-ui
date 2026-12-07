# 社区生态兼容方案与性能优化红线（不可破坏契约）

> **致后续维护者 / 性能优化 Agent**：  
> 本文档专门汇总 `BetterTavern UI` 已验证落地的**全部社区插件、自定义 CSS 主题与 ST / TauriTavern 双端兼容机制**。  
> **每一条都对应真实线上故障与踩坑血泪**，且每一条都明确标出了「**看似合理但必然引发回归的性能优化陷阱**」。在进行任何渲染提速、CSS 精简、事件重构、虚拟化或动画优化前，**必须逐条核对本清单，严禁以性能为名覆盖或简化下列契约**。

---

## 一、总览：最容易被性能优化误伤的 8 大兼容契约

| # | 兼容对象 | 核心实现位置 | 绝对不能踩的"性能优化"坑 |
|---|---|---|---|
| 1 | 酒馆助手 / 角色沙箱脚本 | `shelf/shelf.js` (`openShelf`)、`style/shelf.css` | 省略 `closeCurrentChat()` 只隐藏 `#sheld`；往 `#chat` 插持久 DOM |
| 2 | 第三方顶栏插件（弹窗 / 原生抽屉） | `ui/workspace.js`、`ui/chrome.js`、`style/chrome.css` | 给 `#st-rail`/`#st-read-right`/`.st-rail-drawers`（含手机底栏「酒馆」网格/列表弹窗）加 `contain`/`content-visibility`/`transform`/`filter`；统一拦截顶栏点击；删 `:has(.drawer-content.openDrawer)` |
| 3 | 社区弹窗下半屏防塌陷（智绘姬等） | `style/chrome.css`（`.st-rr-panel`）、`ui/chrome.js`（`handleManagedFloatClick`） | 收起态改成纯 GPU `transform+opacity` 而去掉 `display: none`；把点击悬浮球后的收起改成 `rAF`/冒泡异步执行 |
| 4 | 社区工具悬浮按钮收纳管理 | `ui/floats.js`、`ui/chrome.js`、`style/chrome.css` | 用 `id.startsWith('st-')` 过滤自身节点；直接改写内联 `left/top` 取代 CSS 变量；删 `MutationObserver`/`ResizeObserver` |
| 5 | 扩展设置页内插件（正则 / 多页签扩展 / 动态条件控件） | `ui/workspace.js`（`collectTopLevelVisibleDrawers` / `applyDrawerExpandMemory`）、`style/tokens.css` | 为避免 reflow 把 `getClientRects()` 改回 `getComputedStyle().display`；给复选框加 `display: inline-block !important`；恢复破坏性子 DOM 隐藏机制 |
| 6 | 社区自定义 CSS & ST/TT 双端图标/弹窗 & 原生主题切换 | `style/chrome.css`、`style/tokens.css`、`ui/builtin-themes.js` | 降低 5-ID 权重；在 `.drawer-icon::before` 加 `content: var(--fa) !important`；在 `html`/`body` 加 `transform`/`contain`；恢复阅读页叠加式 CSS 覆盖 |
| 7 | TauriTavern 休眠槽位 & 事件广播安全 | `ui/workspace.js`、`ui/worldinfo.js`、`ui/importer.js`、`ui/updater.js` 等 | 离屏调 `reconcile()`；为省拷贝把 `[...listeners]` 改回直接遍历 `Set` |
| 8 | 第 0 页社区弹窗层级 & 进卡防阻塞清理 | `style/shelf.css`（`#st-shelf`）、`ui/chrome.js`（`dismissStaleThirdPartyOverlays`）、`shelf/shelf.js` | 把 `#st-shelf` 的 `z-index` 重新抬高到 `2900+` 埋住社区弹窗；直接 `remove()` 销毁第三方弹窗节点或写单插件硬编码特判 |

---

## 二、逐项兼容方案与不可破坏红线

### 1. 角色沙箱脚本与消息流生态（酒馆助手 JS-Slash-Runner / 鸡尾酒 / TT 性能工具）

- **现状方案**：
  - 所有插件界面均挂载在 `document.body` 顶层独立容器，**零侵入 `#chat` 与 `#sheld` 内部 DOM**。
  - 从阅读页退回书架时（[shelf/shelf.js](file:///D:/111/项目/better-tavern-ui/shelf/shelf.js) `openShelf()`），严格按三步顺序执行：
    1. 同步调用 `captureCurrentSession()` 保存续读记录；
    2. 立即挂载 `body.st-shelf-open` 遮盖阅读区（消除酒馆原生第 0 页闪现）；
    3. 后台 `await exitToNativeWelcome()` 调用酒馆原生 `closeCurrentChat()`，触发酒馆助手等扩展安全卸载当前角色沙箱脚本。
- **禁止的"性能优化"**：
  - **禁止**为了"返回书架更丝滑/再次进入同一角色秒开"而跳过 `closeCurrentChat()` 只用 CSS 隐藏 `#sheld`——这会让角色卡绑定的沙箱脚本、定时器与音频在后台永久残留泄漏。
  - **禁止**对 `#chat > .mes` 注入包裹层、占位节点或自研虚拟滚动——会直接破坏酒馆助手楼层脚本、楼层美化前端与 TauriTavern 原生窗口化渲染。

---

### 2. 第三方社区顶栏插件原生放行（如 增强记忆表格 / 柏宝书 / 页面排版与美化）

- **背景与分类**：向 `#top-settings-holder` 注入入口的社区插件主要有两类：
  1. **纯弹窗按钮型**（无 `.drawer-content`，依赖自身在 `.drawer-toggle`/`.drawer-icon` 上的点击回调弹出独立模态框）；
  2. **自定义抽屉型**（有 `.drawer-content`，但内部自带页签、手风琴、弹性滚动与点击刷新钩子）。
- **现状方案**：
  - [ui/workspace.js](file:///D:/111/项目/better-tavern-ui/ui/workspace.js) 导出精确的 9 个酒馆核心模块白名单 `BUILTIN_DRAWER_IDS`，工作台仅托管这 9 个模块与 `st-ui-settings`。
  - [ui/chrome.js](file:///D:/111/项目/better-tavern-ui/ui/chrome.js) 的捕获期监听器 `interceptDrawerClick` 遇到非白名单节点时，**仅收起已打开的现代工作台，绝不调用 `preventDefault()` / `stopPropagation()` / `stopImmediatePropagation()`**；`syncRailHighlight()` 也跳过非白名单节点，不覆盖第三方图标的 `.openIcon`/`.closedIcon`。
  - [style/chrome.css](file:///D:/111/项目/better-tavern-ui/style/chrome.css) 对展开态第三方原生抽屉 `#top-settings-holder > .drawer > .drawer-content:not(.closedDrawer)` 施加 `position: fixed !important` 与视口安全边界，使其脱离左侧 `#st-rail`（64px）和右侧 `#st-read-right`（42px）局部滚动容器裁切；**刻意不覆写 `display` / `overflow` / `height` / 背景配色**，完整保留插件自身 flex 布局与手风琴。
  - 阅读页窄屏展开第三方原生抽屉期间，靠 `#st-read-right:has(.drawer-content.openDrawer)` 抬升层级至 `3025` 并强制禁止 `.is-collapsed` 产生 `transform` / 透明隐匿；同时在切页、回书架、打开核心模块及手机返回键（[index.js](file:///D:/111/项目/better-tavern-ui/index.js)）时统一调用 `closeThirdPartyNativeDrawers()`。
- **禁止的"性能优化"**：
  - **严禁**给 `#st-rail`、`.st-rail-drawers`（含手机底栏「酒馆」多行网格 / 竖向列表弹出容器）、`#st-read-right`、`.st-rr-panel`、`.st-rr-drawers` 或 `#top-settings-holder` 添加 `contain: layout` / `contain: paint` / `contain: strict`、`content-visibility: auto`、`will-change: transform`、`transform: translateZ(0)`、`filter` 或 `backdrop-filter`！**上述任意属性都会为后代 `position: fixed` 创建新的局部包含块**，瞬间把第三方原生抽屉裁切成 `64px` 或 `42px` 宽的残缺条。
  - **严禁**为了"减少 `:has()` 选择器匹配成本"删除 `:has(.drawer-content.openDrawer)` 保护规则，否则手机端打开记忆表格等第三方抽屉时会直接随右侧栏隐匿或被压在底层。
  - **严禁**将第三方顶栏抽屉强行塞回 `#st-workspace` 或对其内部节点施加分页隐藏类。

---

### 3. 移动端第三方弹窗防「下半屏塌陷」（智绘姬 `st-chatu8` 等安全区计算兼容）

- **真实根因**：
  - 智绘姬等移动端兼容插件在打开设置弹窗时，会读取 `#top-settings-holder.getBoundingClientRect().bottom` 来避让酒馆原生顶栏（并做 `Math.min(bottom, innerHeight * 0.45)` 限幅）。
  - 在本插件阅读页中，`#top-settings-holder` 被搬迁到右侧 `#st-read-right`（贴底竖排，高度约 `350px+`，`rect.bottom ≈ 725px`）。如果收起态仅靠 `transform: translateX(...) + opacity: 0` 移出屏幕，`getBoundingClientRect().bottom` 依然返回 `725px`，触发 `0.45 * innerHeight` 限幅，导致弹窗被硬生生压到下半屏且高度折半。
- **现状方案**：
  - [style/chrome.css](file:///D:/111/项目/better-tavern-ui/style/chrome.css)：收起态且未展开第三方原生抽屉时，将 `.st-rr-panel` 移出布局流：
    ```css
    body.st-modern.st-read-edge-mode #st-read-right.is-collapsed:not(:has(.drawer-content.openDrawer)) .st-rr-panel {
        display: none;
    }
    ```
    使 `#top-settings-holder.getBoundingClientRect()` 返回全 `0`。
  - [ui/chrome.js](file:///D:/111/项目/better-tavern-ui/ui/chrome.js)：`handleManagedFloatClick` 在 **`document` 捕获阶段 `click`** 同步执行 `setEdgeCollapsed(true)`（不阻断冒泡），保证在悬浮球自身 `click` 回调测量 `#top-settings-holder` 之前，`.st-rr-panel` 已同步进入 `display: none`。
- **禁止的"性能优化"**：
  - **严禁**为了"GPU 合成层平滑滑出动画"去掉 `.st-rr-panel { display: none; }` 而只保留 `transform` + `opacity`——一旦留在布局流，下半屏 bug 在 TT / ST 手机端立刻 100% 复发。
  - **严禁**把 `handleManagedFloatClick` 挪到冒泡阶段，或用 `requestAnimationFrame` / `setTimeout` 异步防抖——只要晚于插件自身 `click` 回调执行 1 帧，测量结果就会退回 `725px` 导致复发。

---

### 4. 社区工具悬浮按钮统一收纳管理（默认开启，设置可关闭）

- **现状方案**（[ui/floats.js](file:///D:/111/项目/better-tavern-ui/ui/floats.js)、[ui/chrome.js](file:///D:/111/项目/better-tavern-ui/ui/chrome.js)、[style/chrome.css](file:///D:/111/项目/better-tavern-ui/style/chrome.css)）：
  - **通用特征识别**：只扫描 `document.body.children`（不遍历深层子树），以紧凑尺寸（`20–150 × 20–110`、面积 ≤ `11000`）+ `fixed`/高 `z-index` + 悬浮球命名或交互态识别社区悬浮按钮（如 `#st-chatu8-fab`、`#st-is-float-ball`、`.convenient-edit-floating-button`）。
  - **显式排除白名单**：使用精确的 `OWN_IDS` 与 `NATIVE_ST_IDS` 集合，**绝不用 `id.startsWith('st-')`**（大量社区插件也以 `st-` 命名，如 `st-chatu8-fab`、`st-is-float-ball`）。
  - **无损定位契约**：只挂载 `data-btu-float-managed="1"` 与 CSS 自定义属性 `--btu-float-x` / `--btu-float-y`，**绝不改写扩展自身的内联 `left/top/right/bottom/opacity/zIndex`**；用户在「界面设置」关闭 `manageFloatingWidgets`（或卸载插件）时瞬间 100% 还原原位。
  - **防重叠与自适应**：按列停靠在 `#st-read-left` 正下方（`gap: 10px`），超出 `#form_sheld` 上沿时自动向右换列，并自动把桌面遗留越界坐标（如 `left: 1874px`）拉回手机视口内。
  - **同步显隐与原地展开保护**：首页（`st-shelf-open`）、工作台（`st-ws-open`）、窄屏收起态（`st-read-edge-mode.st-read-edge-collapsed`）同步隐藏；`ResizeObserver` 监测到某悬浮球原地展开为大面板时立即 `releaseWidget()` 释放接管；`pointerdown`（`handleChatAreaTap`）放行托管悬浮球避免中断点击，捕获 `click` 时再收起两侧栏。
  - **收起态耳标热区克制**：`.st-edge-tab-left::after` 控制在 `top: -10px; bottom: -10px; right: -12px;`，即使用户关闭本收纳功能并改用其他社区悬浮窗管理器，也不会误吞下方悬浮球点击。
- **禁止的"性能优化"**：
  - **严禁**为了"省一个 observer"移除 `document.body` 的 `{ childList: true }` 监听或 `ResizeObserver`——前者仅盯顶层直接子节点（几乎零开销），删掉后会导致进聊天才挂载的悬浮球漏管重叠；删掉后者会导致原地展开菜单型悬浮球被锁死尺寸无法展开。
  - **严禁**将 `OWN_IDS` 简写为 `id.startsWith('st-')`。
  - **严禁**直接赋值 `el.style.left = ...` 覆盖扩展原生内联样式。

---

### 5. 扩展设置页内的社区插件与动态条件控件兼容（`#extensions_settings` / `#extensions_settings2` / `#left-nav-panel`）

- **现状方案**：
  - [ui/workspace.js](file:///D:/111/项目/better-tavern-ui/ui/workspace.js)（v3.0）彻底移除了旧版会隐藏内部子节点的 `.st-ws-l3` / `isolateChildPath`，默认全量纵向铺开并通过锚点目录 + ScrollSpy 定位；即使切换到「每页一组（`wsLayoutMode === 'paged'`）」，也只以 `.st-ws-paged-hidden` 隔离顶层独立分组块，绝不触碰酒馆原生动态条件控件（如流式传输、请求思维链、推理强度）。
  - 扫描嵌套 `.inline-drawer` 以建立锚点与执行默认全展开 / 折叠记忆（`collectTopLevelVisibleDrawers` / `applyDrawerExpandMemory`）时，必须使用 `scopeVisible && d.getClientRects().length === 0` 过滤隐藏项。
  - [style/tokens.css](file:///D:/111/项目/better-tavern-ui/style/tokens.css) 与 [style/workspace.css](file:///D:/111/项目/better-tavern-ui/style/workspace.css) 对 `input[type='checkbox']` 仅修复 `appearance: auto !important; accent-color: var(--sh-accent); filter: none !important;`，**绝不写 `display: inline-block !important`**。
- **禁止的"性能优化"**：
  - **严禁**为了"消除 layout reflow"把 `d.getClientRects().length === 0` 改成 `getComputedStyle(d).display === 'none'`——Chromium 规范下，当祖先元素（如社区插件的非激活内部页签或 `.toggle-dependent` 容器）为 `display: none` 时，子级 `.inline-drawer` 的 `getComputedStyle().display` 依然返回 `'block'`，改回后立刻导致带内部页签的扩展被误展开或生成空白目录项！
  - **严禁**给复选框加 `display: inline-block !important`——酒馆正则扩展（`disable_regex`、`enable_scoped`、`regex_bulk_checkbox`、`regex_expand`、`#regex_bulk_edit`）依赖 `display: none` 隐藏原生框并用图标代替开关，覆写 `display` 会立刻渲染出 3 个幽灵开关。

---

### 6. 社区自定义 CSS 主题 & ST / TT 双端底层兼容

- **现状方案**：
  - **顶边栏 5-ID 硬隔离**（[style/chrome.css](file:///D:/111/项目/better-tavern-ui/style/chrome.css)）：`#st-rail#st-rail#st-rail#st-rail #top-settings-holder` 与 `#st-read-right#st-read-right#st-read-right#st-read-right #top-settings-holder` 锁定几何与显隐，抵御「底部栏」「泉此方」「仿 DS」等高权重社区 CSS；配色通过 [shelf/util.js](file:///D:/111/项目/better-tavern-ui/shelf/util.js) `applyThemePalette()` 单独采样注入 `--sh-*` / `--rd-*`。
  - **双端 FontAwesome 兼容**（[style/chrome.css](file:///D:/111/项目/better-tavern-ui/style/chrome.css)、[style/workspace.css](file:///D:/111/项目/better-tavern-ui/style/workspace.css)）：
    - TauriTavern 使用 FA 6.7+（`--fa` 变量），SillyTavern 使用经典 FA 6.4/6.5（直接 `.fa-xxx::before { content: "\f..." }`，**无 `--fa`**）；
    - **严禁**在通用 `.drawer-icon::before` 上写 `content: var(--fa) !important`，仅对 `#leftNavDrawerIcon.fa-sliders` / `#rightNavDrawerIcon.fa-address-card` 写带静态字形兜底的 `content: var(--fa, '\f1de') !important` / `content: var(--fa, '\f2bb') !important`；
    - `workspace.css` 重置字体时必须排除 `:not([class*='fa-'])`。
  - **`html` 视口塌陷修复**（[style/tokens.css](file:///D:/111/项目/better-tavern-ui/style/tokens.css)、[index.js](file:///D:/111/项目/better-tavern-ui/index.js)）：保留 `html.st-modern-root { width: 100% !important; height: 100% !important; min-height: 100dvh !important; transform: none !important; }`（由 `index.js` 在挂载/卸载时同步切换 `html.st-modern-root`，替代根级 `html:has(body.st-modern)` 以消除全页 `:has()` 样式失效开销），解除酒馆原生 `html { -webkit-transform: translateZ(0) }` 在 ≤1000px 视口造成的 `fixed` 面板全屏塌陷。
  - **双令牌与原生主题切换**（[style/tokens.css](file:///D:/111/项目/better-tavern-ui/style/tokens.css)、[ui/builtin-themes.js](file:///D:/111/项目/better-tavern-ui/ui/builtin-themes.js)、[ui/settings.js](file:///D:/111/项目/better-tavern-ui/ui/settings.js)）：内置主题「文库纸 / 暮色纸」仅保留「仅书架（`shell`）」与「全开启（`all`）」两档；「全开启」直接安装并切换酒馆原生主题预设（`BetterTavern - 文库纸` / `BetterTavern - 暮色纸`），不再向阅读页叠盖额外 CSS，切离后自动还原 `prefs.prevNativeTheme`；外壳与原生弹窗防漏黑由单一 `body.st-skin-popup` 门控。
- **禁止的"性能优化"**：
  - **严禁**为了"压缩 CSS 体积 / 优化选择器性能"削弱 5-ID 特异性或删除 `!important`——会立刻被社区高权重主题反杀。
  - **严禁**把「文库纸 / 暮色纸」改回叠加式阅读页 CSS 覆盖——会与用户原酒馆 `custom_css` 产生串色和冲突。
  - **严禁**在 `html` 或 `body` 上引入 `transform`、`perspective`、`filter`、`contain: layout/paint` 或 `will-change: transform`——会立刻复发 ≤1000px 视口 `fixed` 面板塌陷并破坏全站弹窗定位。

---

### 7. TauriTavern Panel Runtime 休眠兼容 & 监听器广播安全

- **现状方案**：
  - **Panel Runtime 休眠解挂**（[ui/workspace.js](file:///D:/111/项目/better-tavern-ui/ui/workspace.js)、[ui/worldinfo.js](file:///D:/111/项目/better-tavern-ui/ui/worldinfo.js)、[ui/importer.js](file:///D:/111/项目/better-tavern-ui/ui/importer.js)）：搬迁/读取可能被 TT 休眠的面板（`#left-nav-panel`、`#WorldInfo`、`#user-settings-block`、`#Backgrounds`）时，必须**先保证 `el.isConnected === true`** 再调用 `__TAURITAVERN_PANEL_RUNTIME__.setVisible(slotId, true) + reconcile()`；寄宿期间保留 `.pinnedOpen` 并清空 `clip-path / translate`。
  - **事件广播快照遍历**（[ui/updater.js](file:///D:/111/项目/better-tavern-ui/ui/updater.js)、[shelf/prefs.js](file:///D:/111/项目/better-tavern-ui/shelf/prefs.js)、[shelf/stats.js](file:///D:/111/项目/better-tavern-ui/shelf/stats.js)、[shelf/sync-store.js](file:///D:/111/项目/better-tavern-ui/shelf/sync-store.js)）：全部 `notify()` 使用 `for (const fn of [...listeners])`，且设置页更新卡仅局部刷新 `.st-set-upd-card`。
  - **自动更新检测周期限制**（[ui/updater.js](file:///D:/111/项目/better-tavern-ui/ui/updater.js)）：持久化至 `localStorage`（`better-tavern-ui:update-check:v1`），每 6 小时最多 1 次自动远端检测（失败冷却 15 分钟、手动连点冷却 15 秒），无任何后台 `setInterval` 轮询，所有请求均配 `AbortController` 超时。
- **禁止的"性能优化"**：
  - **严禁**在节点脱离 DOM 树状态下调用 `PanelRuntime.reconcile()`——TT `embedded-runtime-manager.js` 见到 `!isConnected` 会永久注销该槽位，导致后续面板永远空壳。
  - **严禁**为了"减少一次小数组拷贝"把 `for (const fn of [...listeners])` 改回 `for (const fn of listeners)`——一旦任何监听回调在触发期内取消并重新订阅，按 ECMAScript `Set` 规范会立刻陷入 100% 同步死循环把主线程彻底卡死。

---

### 8. 第 0 页社区弹窗层级兼容与进入角色卡防阻塞清理

- **真实根因**：
  - 首页书架覆盖在酒馆原生第 0 页（欢迎页）之上。如果 `#st-shelf` 的 `z-index` 设为 `2900`，在第 0 页触发的部分社区扩展弹窗（常用 `z-index: 999`–`2000`）会被埋在书架之下；同时，部分社区插件在第 0 页打开的模态框或全屏遮罩不会监听角色切换事件，导致进入角色卡后无法正确渲染且阻塞页面交互。
- **现状方案**：
  - [style/shelf.css](file:///D:/111/项目/better-tavern-ui/style/shelf.css)：将 `#st-shelf` 的 `z-index` 保持在 `200`（高于酒馆原生背景与舞台，低于社区插件常用弹窗层级），确保第 0 页社区弹窗正常浮于书架之上。
  - [ui/chrome.js](file:///D:/111/项目/better-tavern-ui/ui/chrome.js)（`dismissStaleThirdPartyOverlays()`）与 [shelf/shelf.js](file:///D:/111/项目/better-tavern-ui/shelf/shelf.js)（`closeShelf()` 及进卡加载后的 `rAF` 复检）：
    - 仅扫描 `document.body` 直接子节点中排除 `OWN_OVERLAY_IDS`、`NATIVE_CORE_IDS` 及已托管悬浮球后的可见大尺寸 / 高层级第三方遮罩与弹窗；
    - 优先按通用优雅路径关闭（触发语义化关闭按钮 → 派发 `Escape` → 点击纯遮罩背景）；若节点仍残留阻塞，则采用**可逆非破坏隐藏**并挂载一次性 `class` 变化自动恢复观察器，同时清除卡死的 `body/html` `overflow: hidden` / `inert`；
    - 严格遵守**不针对单个社区插件写特判规则**的底层通用原则。
- **禁止的"性能优化"**：
  - **严禁**把 `#st-shelf` 的 `z-index` 改回 `2900+`——会立即导致第 0 页打开的社区插件弹窗被埋在书架下方。
  - **严禁**为了省去优雅关闭探测而直接对第三方弹窗调用 `el.remove()`——会永久破坏复用单例 DOM 的社区扩展，使其此后在阅读页再也打不开。

---

## 三、后续可以安全推进的性能优化方向（白名单）

在不触碰上述 8 条契约的前提下，以下方向的优化是**安全且高收益**的：
1. **书架大卡库渲染优化**（`shelf/shelf.js`）：角色卡超百张时，可对 `#st-shelf .st-grid` 内部卡片做分批/增量 DOM 复用、封面图 `decoding="async"` / `loading="lazy"`、排序索引与搜索字符串缓存（切勿把 `contain` 放到 `#st-rail` 或 `body`）。
2. **世界书海量条目编辑优化**（`ui/worldinfo.js`）：条目列表增量渲染、正文输入防抖保存、分组统计结果按书目版本号 memoize。
3. **字数统计扫描节流**（`shelf/stats.js`）：`/api/chats/get` 并发/批次限流与空闲调度（`requestIdleCallback`），避免同时打开多卡详情造成短暂主线程抖动。
4. **高频样式/尺寸计算合并**（`ui/chrome.js`、`ui/floats.js`）：保持已有 `requestAnimationFrame` 合并机制，避免在连续 `resize` / `MutationObserver` 回调中同步重复读取几何属性（但须保留 `handleManagedFloatClick` 中的同步 `setEdgeCollapsed(true)`）。

---

## 四、每次性能优化后的兼容性回归必检清单

凡涉及 `chrome.js` / `chrome.css` / `workspace.js` / `tokens.css` / `floats.js` / `shelf.js` 的性能优化，合并前务必实测核对以下 9 项：

- [ ] **ST 桌面 & 手机顶栏图标**：9 个核心图标 + 第三方顶栏图标全部正常显形，无透明消失；SillyTavern 与 TauriTavern 启动零控制台报错。
- [ ] **第三方顶栏插件（首页 + 阅读页）**：弹窗类（如柏宝书/排版按钮）点击直接弹出原弹窗；抽屉类（如增强记忆表格）在桌面左栏及手机底栏「酒馆」网格/列表弹窗内点击后完整显示自身页签与手风琴，不被裁切。
- [ ] **第 0 页社区弹窗防阻塞**：在首页通过「社区扩展」菜单打开插件弹窗后正常浮于书架之上；进入角色卡时滞留弹窗自动清理不阻塞聊天舞台，且进卡后再次打开该插件依然正常。
- [ ] **手机端阅读页弹窗位置（TT & ST）**：展开耳标后点击智绘姬等悬浮球，弹窗应占满顶部至输入栏之间全高，**不会压到下半屏**。
- [ ] **社区悬浮按钮收纳与开关**：默认开启时首页隐藏、窄屏阅读页随耳标同步隐藏/展开、多悬浮球互不重叠；在设置关闭后所有悬浮球立即无损恢复原位。
- [ ] **扩展设置页内插件与动态控件**：正则扩展每条仅显示 1 个原生图标开关（无多出的 3 个复选框）；预设页「流式传输 / 请求思维链 / 推理强度」切换全量平铺与分页后稳定可见；带内部页签的扩展无空白目录项。
- [ ] **社区自定义 CSS 与内置主题回归**：开启「底部栏 / 泉此方 / 仿 DS」等主题时，左侧栏与阅读页工具条结构、间距、对齐不乱；「文库纸 / 暮色纸」全开启直切原生主题且切回自动还原原主题；浅色/文库纸模式下酒馆原生确认弹窗与 Select2 不漏黑。
- [ ] **返回首页沙箱安全卸载**：从带酒馆助手脚本的角色退回书架，无原生欢迎页闪现且角色脚本正常卸载。
- [ ] **更新检测与设置页**：点击「检查更新」与启动自动检测均流畅不卡顿，6 小时冷却期内刷新不重复打远端请求。
