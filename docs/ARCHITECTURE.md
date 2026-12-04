# 项目架构与维护指南（BetterTavern UI / `better-tavern-ui` v0.2）

本文档面向后续迭代与维护，说明各模块边界、DOM/CSS 约定、状态存储与已验证的工程红线。

---

## 1. 目录与模块职责

```text
better-tavern-ui/
├── manifest.json          # 酒馆扩展清单（display_name: BetterTavern UI，入口 index.js，含 activate/enable/disable/clean 钩子）
├── index.js               # 启动引导：带 cache-bust 注入 7 个 CSS、挂载全部模块、绑定 ST 事件、暴露 window.betterTavernUI
├── shelf/                 # 第一层（首页角色卡与数据层）
│   ├── prefs.js           # localStorage 偏好管理（better-tavern-ui:prefs:v6，兼容读取旧版 st-modern-ui:*），含桌面/手机双端卡宽、排序、列宽、皮肤等
│   ├── util.js            # 公共工具：转义、相对时间、isTauriTavern 环境检测、真实酒馆标签读取、applyThemePalette（--sh-* 与 --rd-* 双色板采集）
│   ├── stats.js           # 活跃游玩计时器（15s tick + 可见性/闲置门控）、聊天字数与 Char/User 占比统计、上次阅读记忆
│   ├── shelf.js           # 角色卡主页：顶栏（按 ST/TT 同步品牌名）、可拖宽分类侧栏、一键标签管理器（#st-tag-manager）、拖拽角色卡快捷打标、手机快捷芯片、13 项排序、临时聊天、无闪现退回欢迎页
│   └── detail.js          # 居中角色卡详情与全功能管理弹窗：存档分支、标签增删新建、主/附/聊天世界书绑定、Persona、原生操作与分项可选安全删除
├── ui/                    # 外壳与通用工作台模块
│   ├── chrome.js          # 双层外壳：首页导航栏（桌面左栏/手机底栏，TT 环境下附带「同步面板」「刷新前端」快捷入口）、阅读页磁吸条、PC 窄屏与手机端统一的同步贴边收起逻辑
│   ├── workspace.js       # 统一三级反手风琴工作台：拦截 #top-settings-holder 点击，拆层托管原生面板与扩展页，兼容 TauriTavern 抽屉状态机、Panel Runtime 休眠解挂与内置应用助手（#tt-assistant）
│   ├── worldinfo.js       # 现代三栏世界书工作室（支持双列拖宽、位置/深度分组、11 项排序、field-sizing: content + ResizeObserver 无限展开编辑、实时自动保存、手机三步切换）
│   ├── importer.js        # 导入中心：资源管理器多选 + 多行 URL 批量导入 + 全局拖拽（屏蔽站内角色卡拖拽）+ 可编辑卡名/世界书名 + 作者标签按需导入 + 非阻塞同名提示
│   └── settings.js        # 插件「界面设置」页（皮肤、视图、电脑/手机独立单卡宽度、单击行为等）
└── style/                 # 全部样式严格限定在内部作用域 body.st-modern 下
    ├── tokens.css         # 令牌系统（--sh-* / --rd-*）、light/paper 皮肤对 ST 变量的重映射、html transform/height 修复
    ├── chrome.css         # #st-rail（左栏/手机底栏）、#st-read-left / #st-read-right、同步贴边耳标与引导条
    ├── shelf.css          # #st-shelf 顶栏、侧栏、三视图卡片、工具栏与 960px/768px 响应式布局
    ├── detail.css         # #st-detail 居中弹窗、标签/操作 Popover、世界书绑定卡片与内嵌删除确认层
    ├── workspace.css      # #st-workspace 三级框架 + 寄宿原生控件的现代样式标准化与自定义 CSS 隔离层
    ├── worldinfo.css      # 三栏世界书编辑器 + 手机端三步切换样式
    └── importer.css       # 导入中心弹窗与全屏拖拽遮罩样式
```

---

## 2. DOM 挂载与 Z-Index 分层表

所有插件顶层容器均直接挂载在 `document.body`，不侵入 `#chat` 或 `#sheld` 内部结构：

| 节点 ID | 层级（`z-index`） | 角色说明 |
|---|---:|---|
| `#st-shelf` | `2900` | 首页角色卡书架（`body.st-shelf-open` 时显示，全屏 `100vw × 100dvh`） |
| `#st-read-left` / `#st-read-right` | `3006`（窄屏 `3008`） | 阅读次页左侧导航条 / 右侧工具圆钮列（窄屏/手机端同步收起） |
| `#st-read-hint` | `3008` | 窄屏/手机端阅读页首次进入引导浮条 |
| `#st-workspace` | `3009` | 统一三级设置与世界书工作台（首页贴合右侧主区，阅读页居中大弹窗） |
| `#st-rail` | `3015` | 首页主导航栏（桌面左固定 64px，手机底固定 58px） |
| `#st-shelf .st-col`（手机抽屉） | `3025` | 手机端分类与标签滑出抽屉（遮罩 `.st-col-veil` 在 `3020`） |
| `#st-detail` / `#st-tag-manager` | `3040` | 居中角色卡详情与管理弹窗（内嵌删除确认层在弹窗内 `z-index: 50`）/ 一键标签管理弹窗 |
| `#st-import-modal` / `#st-drop-veil` | `3050`+ | 批量导入中心弹窗与全局拖拽遮罩 |

---

## 3. 核心设计红线（维护时务必遵守）

1. **绝不写裸全局 CSS 选择器**：除 `html:has(body.st-modern)` 这一条修复规则外，所有样式必须以 `body.st-modern` 为前缀，且保证 `onDisable()` 移除 `body.st-modern` 和 `<link data-st-modern-ui>` 后页面 100% 还原原生酒馆。
2. **绝不往 `#chat` 内部插入持久 DOM**：酒馆的消息流渲染、编辑、Swipe 与第三方扩展脚本（如酒馆助手）高度依赖 `#chat > .mes` 的干净结构。
3. **托管 `#top-settings-holder` 的容器禁止设置 `opacity < 1` / `transform` / `filter`**：否则会在父节点创建新层叠上下文，影响原生弹出层定位；`#top-settings-holder` 本身通过 DOM 搬迁在 `#st-rail .st-rail-drawers`（首页）和 `#st-read-right .st-rr-drawers`（阅读页）之间复用，卸载时必须还原到 `holderHomeParent`。
4. **退出阅读页返回首页的顺序不可颠倒**（`shelf/shelf.js` `openShelf()`）：
   - 第一步：同步记录 `captureCurrentSession()`（时长、字数、上次存档）。
   - 第二步：**立即**添加 `body.st-shelf-open`、隐藏 `#sheld` / `.welcomePanel`、切换 Chrome 到 `'shelf'` 并渲染书架。
   - 第三步：在首页完全遮盖后，再 `await exitToNativeWelcome()` 调用酒馆原生 `closeCurrentChat()`。  
   *原因*：先遮罩后退欢迎页，既彻底消除原生欢迎页闪现，又保证酒馆助手（JS-Slash-Runner）等扩展自动卸载角色沙箱脚本。
5. **双令牌隔离原则（`--sh-*` vs `--rd-*`）**：
   - `--sh-*` 控制首页书架、工作台、世界书、详情与导入器，支持 `theme / light / paper` 三种皮肤。
   - `--rd-*` 专供阅读页左右控件，在 `shelf/util.js` `applyThemePalette()` 中实时采样酒馆主题与自定义 CSS（`#chat` / `#send_form`），**严禁**在 `[data-sh-skin='light' | 'paper']` 中覆盖 `--rd-*` 或 `#chat`。
6. **保留 `html:has(body.st-modern)` 修复规则**（`style/tokens.css`）：
   - 酒馆原生 `style.css` 在 `html` 上设置了 `-webkit-transform: translateZ(0)`；当窗口 ≤ 1000px 时 `#sheld` 变为 `position: fixed`，导致 `html` 高度塌陷为 `0px`，进而把所有依赖 `inset: 0` / `bottom: 0` 的 `fixed` 面板压扁或推出屏幕。不要删除 `tokens.css` 顶部的 `html:has(body.st-modern)` 重置！
7. **FontAwesome 图标字体保护**：在 `workspace.css` 重置托管面板字体时，选择器必须排除 `:not([class*='fa-'])`，否则 `<span class="fa-solid ...">` 会变成方框乱码。
8. **TauriTavern 寄宿抽屉与休眠兼容红线**（详见 `docs/TAURITAVERN_GUIDE.md`）：
   - 托管原生 `.drawer-content` 期间必须保留 `.pinnedOpen` 与 `clip-path: none !important; translate: none !important;`，防止全局 `mousedown` 把寄宿面板误关为 `.closedDrawer` 进而整块裁切或触发休眠卸载。
   - 搬迁面板时必须确保节点处于 `isConnected === true` 状态后再同步 `setTopLevelDrawerOpen` / `window.__TAURITAVERN_PANEL_RUNTIME__`。

---

## 4. 本地持久化 Key 清单

插件偏好与统计全部写入 `localStorage`，不污染酒馆的 `settings.json` / `extension_settings`（均内置对旧前缀 `st-modern-ui:*` 的首次只读迁移，升级改名不丢用户数据）：

| `localStorage` Key | 所在文件 | 用途 |
|---|---|---|
| `better-tavern-ui:prefs:v6` | `shelf/prefs.js` | 视图模式、排序方式、桌面/手机单卡宽度、各侧栏拖宽、世界书排序与分组、点击行为、皮肤等 |
| `better-tavern-ui:stats:v1` | `shelf/stats.js` | 各角色累计游玩秒数、总字数、Char/User 字数与占比、各存档字数缓存 |
| `better-tavern-ui:last-session:v1` | `shelf/stats.js` | 最近一次阅读的角色 `avatar` / `name` / `chat`，供顶栏「继续阅读」恢复 |
| `better-tavern-ui:mob-read-hint:v2` | `ui/chrome.js` | 窄屏/手机端阅读页首次引导条是否已关闭 |

---

## 5. 开发与验证流程

1. **语法检查**：修改任何 `.js` 后先执行全量检查：
   ```powershell
   Get-ChildItem -Path 'D:\111\项目\better-tavern-ui' -Recurse -Filter '*.js' | ForEach-Object { node --check $_.FullName }
   ```
2. **样式热重载**：仅修改 CSS 时可在酒馆控制台直接调用 `betterTavernUI.reloadStyles()`；修改 JS 后整页刷新 `http://127.0.0.1:8000/`。
3. **三视口实机回归**：每次涉及布局或 CSS 的改动，建议至少核查三个视口：
   - 桌面宽屏：`1280×860`（检查主页、居中详情弹窗、工作台、浅色/羊皮纸皮肤）
   - PC 窄屏：`820×860`（检查主页不截断、阅读页同步贴边收起与左右同显）
   - 手机竖屏：`390×844`（检查底部导航栏、横向芯片、3 列卡宽、世界书三步切换与阅读页贴边收起）
4. **验证安全守则**：在真实酒馆调试时可用测试角色卡（如 `主题开发`），严禁自动点击确认删除或覆盖用户的真实角色卡与世界书数据。
