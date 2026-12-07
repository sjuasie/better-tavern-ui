# 项目架构与维护指南（BetterTavern UI / `better-tavern-ui` v0.5.4）

本文档面向后续迭代与维护，说明各模块边界、DOM/CSS 约定、状态存储、已验证工程红线以及**发版推送版本时的必检注意事项**。

> [!IMPORTANT]
> 在开展任何**性能优化、CSS 精简或事件重构**前，请务必先阅读专项文档 **[社区生态兼容方案与性能优化红线](COMPATIBILITY_INVARIANTS.md)**，避免为了局部提速误伤社区插件、自定义 CSS 与双端兼容契约。

---

## 1. 目录与模块职责

```text
better-tavern-ui/
├── manifest.json          # 酒馆扩展清单（version 为更新检测唯一真源，auto_update: true，loading_order: 1，入口 index.js，含 activate/enable/disable/clean 钩子）
├── index.js               # 启动引导：同步首帧遮罩 + 并行 cache-bust 注入 7 个核心 CSS、挂载全部模块、错峰静默检查更新、接管 Android TauriTavern 返回桥（__TAURITAVERN_HANDLE_BACK__）与移动端 popstate 逐层回退、原生第 0 页（.welcomePanel）防滞留兜底、绑定 ST 事件、暴露 window.betterTavernUI
├── shelf/                 # 第一层（首页角色卡与数据层）
│   ├── prefs.js           # UI 偏好管理：主存写入 sync-store（ctx.extensionSettings.better_tavern_ui.prefs 跨设备同步），localStorage（better-tavern-ui:prefs:v6）仅作首帧防闪烁本地镜像，含桌面/手机双端卡宽、排序、列宽、世界书双视图/隐藏角色绑定/默认展开长条目、工作台平铺/分页模式、手机底栏弹窗布局（grid/list）、外观皮肤（theme/light/paper/dusk）、生效范围（all/shell）与 prevNativeTheme 原主题记忆
│   ├── sync-store.js      # 跨设备同步持久化存储层（Schema v2，写入 ctx.extensionSettings.better_tavern_ui，保存 prefs / wiGroups / lastSession，随 settings.json 自动同步 ST 服务端与 TT 双端 data/）
│   ├── util.js            # 公共工具：转义、相对时间、isTauriTavern 环境检测、真实酒馆标签读取、deleteCharactersSilently（直调后端静默删卡去刷屏）、applyThemePalette（--sh-* 与 --rd-* 双色板隔离采集，兼容社区主题配色令牌）
│   ├── stats.js           # 活跃游玩计时器（15s tick + 可见性/闲置门控）、聊天字数与 Char/User 占比统计、删存档统计清理（removeChatFromStats）、上次阅读记忆（lastSession 双向同步到 sync-store）
│   ├── shelf.js           # 角色卡主页：顶栏、可拖宽分类侧栏（收藏 `onlyFav` 可与多标签 `AND/OR` 自由并选）、已选筛选条、标题行更新提示胶囊、顶部高辨识多选操作条、拖拽悬浮红底垃圾桶、多选/长按批量选择与批量拖拽、一键标签管理器（#st-tag-manager）、13 项排序、临时聊天、无闪现退回欢迎页与进卡后通用清理滞留弹窗
│   └── detail.js          # 居中角色卡详情与全功能管理弹窗：概览/主及备选开场白/示例/作者注释全项防抖自动保存（/api/characters/merge-attributes）、存档分支与单条聊天记录原生删除、紧凑世界书绑定、按钮就近定位的导出/更多 Popover、标签与 Persona 管理及分项可选静默删除
├── ui/                    # 外壳与通用工作台模块
│   ├── chrome.js          # 双层外壳（v0.2）：桌面左栏/手机底栏（手机底栏整合原顶栏入口为单「酒馆」按钮，支持 grid/list 双布局弹出；首页聚合「TT 按钮」与「社区扩展按钮」纵向菜单 #st-rail-menu，阅读页原生输入框菜单零改动）、阅读页磁吸条与窄屏同步贴边收起、第三方顶栏插件原生放行与第 0 页滞留社区弹窗通用清理（dismissStaleThirdPartyOverlays）
│   ├── builtin-themes.js  # 内置完整主题管理器：将「文库纸」「暮色纸」打包为标准酒馆原生主题（BetterTavern - 文库纸 / BetterTavern - 暮色纸），选择「全开启」时通过酒馆原生主题接口写入并切换，切离时无损还原 prevNativeTheme
│   ├── floats.js          # 社区工具悬浮按钮收纳管理（默认开启，设置可关闭）：仅通过 data-btu-float-managed 与 --btu-float-x/y 无损排版，互不重叠停靠于阅读页左侧栏下方，首页/工作台及窄屏收起态同步隐藏，展开时可见
│   ├── workspace.js       # 统一现代设置工作台（v3.0）：仅托管 BUILTIN_DRAWER_IDS 9 个酒馆核心模块与界面设置；支持「全量平铺（默认，ScrollSpy 锚点联动）」与「每页一组（仅切顶层独立分组块）」一键切换；常规表单与原生角色页统一 920px 最大宽度；手机顶栏内嵌横向分组条；顶层可见 .inline-drawer 默认全展开并持久化记忆折叠态（getClientRects() 过滤隐藏祖先）；阅读页点击世界书自动直达当前角色绑定书；兼容 TauriTavern 抽屉状态机、Panel Runtime 休眠解挂与 #tt-assistant
│   ├── worldinfo.js       # 现代两层世界书工作室：第一层为书库（网格/列表双视图、手机端合并单栏预设+状态条、角色绑定标识、隐藏角色绑定过滤、跨设备同步分组、多选与拖拽删除）；第二层为条目目录 + 宽敞编辑器，支持单条/批量跨书复制与移动（#st-wi-transfer-modal，移动先写后删）、关闭态统一「未开启」、默认展开长条目开关、中英文本地估算 + 原生分词器异步校准及手机端「← 条目总览」逐层返回
│   ├── importer.js        # 导入中心：资源管理器多选 + 多行 URL 批量导入 + 全局拖拽（屏蔽站内拖拽）；自动识别角色卡 / 世界书 / 预设 / 正则 / 快速回复 / UI 主题；新增「同名自动重命名」开关与 O(N) Set 索引批量避重（同步处理内嵌世界书同名冲突）
│   ├── settings.js        # 插件「界面设置」页：图标页头卡片化分层布局（外观主题与原生主题两档作用域、工作台平铺/分页与手机底栏布局、书架布局、世界书默认项、阅读页悬浮收纳、版本与手动检查更新卡片）
│   └── updater.js         # 轻量版本检测与一键更新：启动单次静默检测（raw.githubusercontent.com -> jsDelivr -> /api/extensions/version）、更新确认弹窗（#st-update-modal）、复用酒馆原生 POST /api/extensions/update 与失败重装兜底
└── style/                 # 全部样式严格限定在 body.st-modern（及 html.st-modern-root）作用域下
    ├── tokens.css         # 令牌系统（--sh-* / --rd-*）、严格三级文字字号（15/13/11.5px）与三级控件高度（26/32/36px，顶栏 50px）、light/paper/dusk 外壳皮肤变量重映射及 body 级原生弹窗/Select2 下拉层防漏黑覆盖、html transform/height 修复
    ├── chrome.css         # #st-rail、#st-rail-menu（纵向 TT/社区扩展菜单）、手机底栏「酒馆」grid/list 弹出容器、#st-read-left / #st-read-right、5-ID 社区自定义 CSS 顶边栏硬隔离层（ST/TT FontAwesome 双端图标还原）、第三方顶栏原生抽屉防裁切 fixed 定位、半透明贴边耳标与引导条
    ├── shelf.css          # #st-shelf（z-index: 200 避免埋住第 0 页社区弹窗）顶栏、侧栏、多标签筛选条、三视图卡片、更新提示胶囊与 #st-update-modal、多选两行操作栏/悬浮删除区与窄屏响应式布局
    ├── detail.css         # #st-detail 居中弹窗、全项表单编辑样式、按钮就近 fixed Popover、紧凑世界书绑定卡片、手机压缩头部与内嵌删除确认层
    ├── workspace.css      # #st-workspace 纵向平铺/分页框架（含层叠隔离）、920px 最大宽度治理、分组卡片容器、手机顶栏内嵌横向分组条、插件设置页层级卡片 + 寄宿原生控件标准化与社区伪元素屏蔽
    ├── worldinfo.css      # 两层世界书工作室、#st-wi-group-modal / #st-wi-transfer-modal、手机端合并单栏状态条与「← 条目总览」响应式样式
    ├── importer.css       # 导入中心弹窗、手机两行顶栏、批量自动重命名工具栏与全屏拖拽遮罩样式
    └── themes/            # 历史叠盖样式目录（v3 起「文库纸 / 暮色纸」全开启已由 ui/builtin-themes.js 走酒馆原生主题切换，不再向页面注入叠盖 CSS）
        ├── paper.css      # 保留作外壳配色参考与兼容占位（未启用不加载）
        └── dusk.css       # 保留作外壳配色参考与兼容占位（未启用不加载）
```

---

## 2. DOM 挂载与 Z-Index 分层表

所有插件顶层容器均直接挂载在 `document.body`，不侵入 `#chat` 或 `#sheld` 内部结构：

| 节点 ID | 层级（`z-index`） | 角色说明 |
|---|---:|---|
| `#st-shelf` | `200` | 首页角色卡书架（`body.st-shelf-open` 时显示，全屏 `100vw × 100dvh`；刻意低于社区弹窗常用 `999+` 层级，防止埋住第 0 页社区弹窗） |
| `#st-read-left` / `#st-read-right` | `3006`（窄屏 `3008`） | 阅读次页左侧导航条 / 右侧工具圆钮列（窄屏/手机端同步收起） |
| `#st-read-hint` | `3008` | 窄屏/手机端阅读页首次进入引导浮条 |
| `#st-workspace` | `3009` | 统一设置与世界书工作台（首页贴合右侧主区，阅读页居中大弹窗） |
| `#st-rail` | `3015` | 首页主导航栏（桌面左固定 64px，手机底固定 58px，含手机端「酒馆」整合弹出层） |
| `#st-shelf .st-col`（手机抽屉） | `3025` | 手机端分类与标签滑出抽屉（遮罩 `.st-col-veil` 在 `3020`） |
| 第三方顶栏原生 `.drawer-content` | `3030` | 放行态的第三方社区顶栏原生抽屉（固定视口定位防侧栏裁切；阅读页 `#st-read-right` 展开期间自动抬升至 `3025`） |
| `#st-update-modal` | `3032` | 插件更新确认与进度弹窗 |
| `#st-rail-menu` | `3040` | 首页纵向快捷弹出菜单（TT 工具菜单 & 社区扩展菜单） |
| `#st-detail` / `#st-tag-manager` / `#st-batch-tag-modal` / `#st-batch-del-modal` / `#st-wi-group-modal` / `#st-wi-transfer-modal` | `3040`–`3055` | 居中角色卡详情弹窗 / 标签管理 / 角色卡批量打标与安全删除弹窗 / 世界书分组分配与跨书转移弹窗 |
| `#st-import-modal` / `#st-drop-veil` | `3050`+ | 批量导入中心弹窗与全局拖拽遮罩 |

---

## 3. 核心设计红线（维护时务必遵守）

1. **绝不写裸全局 CSS 选择器**：除 `html.st-modern-root` 这一条修复规则外，所有样式（含 `style/themes/*.css`）必须以 `body.st-modern` 为前缀，且保证 `onDisable()` 移除 `html.st-modern-root`、`body.st-modern`、`<link data-st-modern-ui>` 与 `<link data-st-modern-theme>` 后页面 100% 还原原生酒馆。
2. **绝不往 `#chat` 内部插入持久 DOM**：酒馆的消息流渲染、编辑、Swipe 与第三方扩展脚本（如酒馆助手）高度依赖 `#chat > .mes` 的干净结构。
3. **托管 `#top-settings-holder` 的容器禁止设置 `opacity < 1` / `transform` / `filter`**：`#top-settings-holder` 通过 DOM 搬迁在 `#st-rail .st-rail-drawers` 与 `#st-read-right .st-rr-drawers` 间复用，卸载时必须还原到 `holderHomeParent`。`style/chrome.css` 中对 `#top-settings-holder` 使用 **5-ID 选择器 + `!important`** 锁死几何与显隐，对抗「底部栏」「泉此方」「仿 DS」等高权重社区 CSS。
4. **退出阅读页返回首页的顺序不可颠倒**（`shelf/shelf.js` `openShelf()`）：
   - 先同步记录 `captureCurrentSession()` → 再立即添加 `body.st-shelf-open` 遮盖阅读区 → 最后再 `await exitToNativeWelcome()` 调用酒馆原生 `closeCurrentChat()`，避免原生欢迎页闪现并让角色沙箱脚本安全卸载。
5. **双令牌与原生主题作用域隔离（`--sh-*` vs `--rd-*`）**：
   - `data-sh-skin`（`"" | "light" | "paper" | "dusk"`）控制非阅读页外壳、工作台及由其唤起的 `<body>` 级酒馆原生弹窗 / Select2 下拉层（由单一 `body.st-skin-popup` 门控）。
   - 「文库纸 / 暮色纸」仅保留 `skinScope = "shell"`（仅书架）与 `"all"`（全开启）两档（已彻底移除「仅阅读页」）；选择「全开启」时由 `ui/builtin-themes.js` 直接安装并切换酒馆原生主题预设（`BetterTavern - 文库纸` / `BetterTavern - 暮色纸`），不再向阅读舞台叠盖额外样式表；切离「全开启」时自动还原 `prefs.prevNativeTheme`。
6. **保留 `html.st-modern-root` 修复规则**（`style/tokens.css` + `index.js`）：解除酒馆原生 `html { -webkit-transform: translateZ(0) }` 导致的 ≤1000px 视口 `fixed` 面板塌陷，同时避免根级 `html:has(...)` 触发全页样式失效。
7. **FontAwesome 双端兼容红线（ST vs TT 重要差异）**：
   - 在 `workspace.css` 重置托管面板字体时必须排除 `:not([class*='fa-'])`。
   - **TauriTavern** 内置 FA 6.7+（使用 `--fa` 变量渲染字形），而 **SillyTavern** 内置经典 FA 6.4/6.5（直接写 `.fa-xxx::before { content: "\f..." }`，**不定义 `--fa`**）。**严禁**在通用 `.drawer-icon::before` 上写 `content: var(--fa) !important`（会导致 ST 顶栏图标全部透明消失）；仅对常被仿 DS 主题劫持的 `#leftNavDrawerIcon.fa-sliders` 与 `#rightNavDrawerIcon.fa-address-card` 使用带静态兜底的 `content: var(--fa, '\f1de') !important` / `content: var(--fa, '\f2bb') !important`。
8. **`input[type='checkbox']` 严禁写 `display: inline-block !important`**：
   - 酒馆正则扩展（`disable_regex` / `enable_scoped` / `regex_bulk_checkbox` / `regex_expand` / `#regex_bulk_edit`）及许多第三方扩展依赖 `display: none` 隐藏原生复选框并用图标替代开关。保留 `appearance: auto !important; accent-color: var(--sh-accent);` 即可正常渲染可见复选框，切勿覆写 `display`。
9. **全站三级字号与控件尺寸红线**：
   - 核心 7 份样式表禁止散落硬编码文字字号，文字严格使用 `--st-fs-lg` (`15px`) / `--st-fs-md` (`13px`) / `--st-fs-sm` (`11.5px`)，图标走 `--st-ico-sm/md/lg/xl`，控件高度统一 `--st-ctl-sm` (`26px`) / `--st-ctl-md` (`32px`) / `--st-ctl-lg` (`36px`)，顶栏统一 `--st-bar-h` (`50px`)。
10. **TauriTavern 寄宿抽屉与休眠兼容红线**（详见 `docs/TAURITAVERN_GUIDE.md`）：
    - 托管原生 `.drawer-content` 期间必须保留 `.pinnedOpen` 与 `clip-path: none !important; translate: none !important; z-index: auto !important;`，并在 `.st-ws-main` / `.st-ws-stage` 保持 `isolation: isolate`。
    - 搬迁或读取可能被 Panel Runtime 休眠的面板（如 `#WorldInfo`、`#user-settings-block`）前，必须先保持 `isConnected === true` 再调用 `setVisible(slotId, true) + reconcile()`。
11. **第三方社区插件原生放行、第 0 页弹窗防阻塞、悬浮窗收纳与隐藏祖先过滤红线**（完整细则与性能优化避坑见 [COMPATIBILITY_INVARIANTS.md](COMPATIBILITY_INVARIANTS.md)）：
    - `interceptDrawerClick`、`syncRailHighlight` 与 `openWorkspace` **严禁接管** `BUILTIN_DRAWER_IDS` 9 个原生核心模块之外的顶栏节点，也严禁在 `#st-rail` / `#st-read-right` / `.st-rail-drawers`（含手机底栏「酒馆」网格/列表弹出层）上添加 `contain` / `content-visibility` / `transform` / `filter` 以免裁切第三方 `position: fixed` 原生抽屉。
    - `#st-shelf` 必须维持低层级 `z-index: 200` 以防埋住第 0 页社区弹窗；从首页进入角色卡时，由 `ui/chrome.js` 的 `dismissStaleThirdPartyOverlays()` 采用通用底层启发式（关闭控件 / `Escape` / 遮罩点击 / 可逆显隐与一次性类名恢复观察器）清理滞留弹窗与阻塞态，**严禁针对单个社区插件写特判逻辑**。
    - 窄屏收起态必须保持 `#st-read-right.is-collapsed .st-rr-panel { display: none; }` 并在点击托管悬浮球时同步收起，防止社区插件读取 `#top-settings-holder.getBoundingClientRect().bottom` 导致弹窗塌陷到下半屏。
    - `ui/floats.js` 仅用 `data-btu-float-managed` + `--btu-float-x/y` 无损排版，严禁改写插件内联坐标或用 `id.startsWith('st-')` 过滤自身节点。
    - `ui/workspace.js` 扫描扩展面板内可见顶层 `.inline-drawer`（`collectTopLevelVisibleDrawers` / `applyDrawerExpandMemory`）时必须用 `getClientRects().length === 0` 排除位于非激活标签页或条件隐藏祖先内的手风琴；分页模式（`wsLayoutMode === 'paged'`）仅以 `.st-ws-paged-hidden` 隔离顶层独立分组块，绝不触碰酒馆原生动态条件控件。
    - 启动引导（`index.js` `bootstrap()`）若在挂载链路中捕获异常，必须调用 `unmount*()` 清理半成品容器而非仅摘除 `body.st-modern`，避免向原生界面残留未修饰 HTML。

---

## 4. 持久化存储分层（跨设备同步主存 vs 本地加速缓存）

### 跨设备同步数据（主存，写入 `data/.../settings.json`）
由 [shelf/sync-store.js](file:///D:/111/项目/better-tavern-ui/shelf/sync-store.js)（Schema v2）写入酒馆原生 `ctx.extensionSettings.better_tavern_ui` 并通过 `ctx.saveSettingsDebounced()` 落盘：
- **SillyTavern（VPS / 局域网部署）**：PC 与手机共享同一服务端 `data/<user>/settings.json`，变更自动跨端一致。
- **TauriTavern（一键双端同步）**：位于核心设置存储内，随 LAN Sync / TT-Sync 双端同步 `data/` 目录自动同步。
- 当前存储项：`prefs`（皮肤、主题生效范围、视图、排序、双端卡宽、列宽、世界书默认项等）、`wiGroups`（世界书自定义分组）、`lastSession`（最近阅读存档）。
- 角色卡标签（`ctx.tags` / `ctx.tagMap`）与全局开启世界书（`selected_world_info`）亦复用酒馆原生 `settings.json` 同步机制。

### 本地缓存与高频设备数据（`localStorage`）

| `localStorage` Key | 所在文件 | 用途 |
|---|---|---|
| `better-tavern-ui:prefs:v6` | `shelf/prefs.js` | `prefs` 的首帧本地镜像缓存（避免 `extensionSettings` 尚未就绪时的皮肤/布局闪烁），主存以 `sync-store` 为准 |
| `better-tavern-ui:stats:v1` | `shelf/stats.js` | 各角色高频累计游玩秒数（15s tick）、总字数、Char/User 字数与占比缓存 |
| `better-tavern-ui:last-session:v1` | `shelf/stats.js` | `lastSession` 的本地快速镜像缓存 |
| `better-tavern-ui:mob-read-hint:v2` | `ui/chrome.js` | 窄屏/手机端阅读页首次引导条是否已关闭 |
| `better-tavern-ui:ws-drawer-collapsed:v1` | `ui/workspace.js` | 设置与扩展页内用户手动折叠的 `.inline-drawer` 记忆表（默认全展开） |
| `better-tavern-ui:update-check:v1` | `ui/updater.js` | 自动更新检测周期缓存与冷却时间戳（每 6 小时最多远端自动检测 1 次，失败后 15 分钟冷却） |

---

## 5. 开发与验证流程

1. **全量语法检查**：修改任何 `.js` 后执行：
   ```powershell
   Get-ChildItem -Path 'D:\111\项目\better-tavern-ui' -Recurse -Filter '*.js' | ForEach-Object { node --check $_.FullName }
   ```
2. **样式热重载**：仅修改 CSS 时可在酒馆控制台直接调用 `betterTavernUI.reloadStyles()`；修改 JS 后整页刷新。
3. **三视口 + 双端实机回归**：
   - 桌面宽屏（`1280×860`）、PC 窄屏（`820×860`）、手机竖屏（`390×844`）。
   - 同时核对 **SillyTavern**（经典 FA 图标是否可见、原生弹窗与正则开关正常）与 **TauriTavern**（Panel Runtime 休眠、同步/刷新入口、Android 返回键、冷启动）。
4. **社区主题回归**：至少抽测 `底部栏`（顶栏置底）、`泉此方`（顶栏塌陷与透明）、`仿 DS`（隐藏图标与 SVG 覆盖）及内置 `文库纸` / `暮色纸` 两档作用域（「仅书架」与「全开启」原生主题切换及切回还原）。

---

## 6. 推送新版本与发版注意事项（重要）

本插件已内置 UI 端更新检测与一键更新（[ui/updater.js](file:///D:/111/项目/better-tavern-ui/ui/updater.js)），推送新版本到远程仓库时务必严格核对以下 7 条，避免用户收不到提示或 `git pull` 失败：

1. **必须同步递增 `manifest.json` 的 `"version"`（更新检测唯一真源）**
   - 客户端检测只拉取远端 `manifest.json` 的 `"version"` 字段并与本地 `manifest.json` 做数值分段比较（支持 `0.4` → `0.4.1` → `0.5` → `0.10`，不按字符串字典序）。
   - **只推代码不改 `version`，在线版本检测不会提示有更新**。
   - 推荐同步修改三处版本号保持一致：
     - [manifest.json](file:///D:/111/项目/better-tavern-ui/manifest.json) 的 `"version"`（**必需**）
     - [index.js](file:///D:/111/项目/better-tavern-ui/index.js) 的 `VERSION` 常量（用于首帧日志与资源 cache-bust 标识）
     - [ui/updater.js](file:///D:/111/项目/better-tavern-ui/ui/updater.js) 的 `FALLBACK_VERSION` 常量（仅读本地 `manifest.json` 失败时的兜底）
   - 推送前务必校验 `manifest.json` 是合法 JSON（不能多逗号或少引号），否则酒馆无法加载扩展且所有老用户检测失败。

2. **必须推送到 `master` 分支，切勿随意改默认分支名或仓库路径**
   - 检测通道固定读取 `sjuasie/better-tavern-ui` 的 `master` 分支；`POST /api/extensions/update` 也默认在用户本地当前分支（安装时为 `master`）执行 `git pull`。
   - 如果未来需要更名仓库、切主分支（如 `master` → `main`）或迁移至 GitLab 镜像，必须在**迁移前的最后一个过渡版本**里先更新 `ui/updater.js` 的目标仓库/分支并等用户更新后再切换，否则旧版用户会断链。

3. **严禁对已发布的 `master` 分支执行 `git push --force` 或 rebase 改写历史**
   - 酒馆原生 `/api/extensions/update` 执行 `git pull`。一旦强推改写已发布提交历史，所有已安装用户的普通更新都会报 non-fast-forward 冲突而失败（只能走「卸载并重装」）。
   - 始终使用常规新增提交（fast-forward）向前推进。

4. **写清晰的 Commit 标题，或维护根目录 `CHANGELOG.md` 供更新弹窗展示**
   - 用户点击书架的 `有更新 vX.Y` 胶囊打开确认弹窗时，会按需拉取更新说明：
     - 若仓库根目录存在 `CHANGELOG.md`，自动截取对应版本号标题段（如 `## v0.5` 到下一个标题之间）展示；
     - 若没有 `CHANGELOG.md`，自动回退展示 GitHub `master` 最近 5 条 Commit 的第一行标题。
   - 因此**正式发版 Commit 的第一行标题建议写清晰的中文摘要**（例如 `feat: 发布 v0.5（社区 CSS 兼容、内置文库纸/暮色纸、主题导入与内建更新检测）`），方便用户在弹窗里一眼看懂改了什么。

5. **不要把临时文件、本地测试数据或大体积截图提交进仓库**
   - 本项目无构建步骤，用户端直接 `git pull` 整个仓库；请通过 `git status` 检查确认只提交代码与精简文本资料，避免塞入调试日志、演示截图或多余临时脚本拖慢手机端更新速度。
   - 仓库内也不要提交会被用户端修改的文件，避免引起本地工作树脏文件冲突。

6. **理解远端检测的缓存时差（非 Bug）**
   - 推送至 GitHub `master` 后：直连 `raw.githubusercontent.com` 的用户通常在 **1–5 分钟内**即可检测到新版本；
   - 无法直连 GitHub、自动回退到 `cdn.jsdelivr.net` 的用户可能存在数小时 CDN 缓存延迟；若两通道均不可达，会自动回退调用酒馆后端 `POST /api/extensions/version` 查 git 提交状态。

7. **推荐推送前检查流水线（1 分钟收尾）**
   - [ ] `manifest.json` JSON 合法且 `"version"` 已递增、`"auto_update": true` 保留；
   - [ ] 全量 JS `node --check` 与 ESM 导入/导出校验 0 错误；
   - [ ] 全量 CSS（含 `style/themes/*.css`）括号平衡与 `body.st-modern` 作用域校验 0 错误；
   - [ ] ST 与 TT 实测无回归（顶栏图标、正则开关、浅色/文库纸原生弹窗、UI 主题导入）；
   - [ ] `git status` 干净无垃圾文件 → 常规 `git commit` + `git push origin master`（可选顺手打标签 `git tag v0.5 && git push origin v0.5` 便于归档）。
