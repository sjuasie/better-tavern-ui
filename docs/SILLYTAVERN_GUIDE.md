# SillyTavern 仓库速查手册（插件维护参考）

本手册汇总本机酒馆仓库（`C:\SillyTavern\SillyTavern`）与本插件强相关的前端结构、可导入模块、HTTP 接口、CSS 变量与历史坑点，避免后续迭代重复翻查海量源码。

> 注意：本机酒馆源码仅供**只读查阅**，严禁直接修改酒馆核心文件；所有定制能力必须通过第三方扩展实现。

---

## 1. 仓库关键路径

| 路径 | 说明 |
|---|---|
| `C:\SillyTavern\SillyTavern\public\index.html` | 单页应用完整 HTML 骨架（约 8200+ 行），包含顶栏抽屉、聊天舞台、所有设置面板和弹窗模板 |
| `C:\SillyTavern\SillyTavern\public\style.css` | 酒馆核心样式表（约 6400+ 行），定义 `--SmartTheme*` 与桌面/≤1000px 响应式规则 |
| `C:\SillyTavern\SillyTavern\public\script.js` | 前端总入口（约 12600 行），包含角色切换/重命名/复制/删除、聊天加载/关闭、导入导出、临时聊天等 |
| `C:\SillyTavern\SillyTavern\public\scripts\` | 模块化子系统：`world-info.js`、`tags.js`、`personas.js`、`power-user.js`、`welcome-screen.js`、`extensions.js`、`events.js` 等 |
| `C:\SillyTavern\SillyTavern\public\scripts\extensions\third-party\` | 第三方扩展挂载目录（`better-tavern-ui` 通过 Junction 挂在此处） |
| `C:\SillyTavern\SillyTavern\src\endpoints\` | Node/Express 后端 REST API（`characters.js`、`chats.js`、`worldinfo.js`、`presets.js`、`themes.js` 等） |
| `C:\SillyTavern\SillyTavern\data\default-user\` | 用户运行数据目录（`settings.json`、`themes/`、`characters/`、`chats/`、`worlds/`、`User Avatars/`） |

---

## 2. 核心 DOM 骨架

```text
body
├── #top-bar                              # 原生顶栏背景条（插件中隐藏）
│   └── #top-settings-holder              # 顶部 9 个原生功能模块容器（.drawer > .drawer-toggle + .drawer-content）
│       ├── #ai-config-button             #   -> #left-nav-panel (AI 响应配置)
│       ├── #sys-settings-button          #   -> #rm_api_block (API 连接)
│       ├── #advanced-formatting-button   #   -> #AdvancedFormatting (AI 回复格式化)
│       ├── #WI-SP-button                 #   -> #WorldInfo (世界书)
│       ├── #user-settings-button         #   -> #user-settings-block (用户设置/主题/自定义 CSS)
│       ├── #backgrounds-button           #   -> #Backgrounds (背景图片)
│       ├── #extensions-settings-button   #   -> #rm_extensions_block (扩展程序，含 #extensions_settings & #extensions_settings2)
│       ├── #persona-management-button    #   -> #PersonaManagement (用户设定)
│       └── #rightNavHolder               #   -> #right-nav-panel (原生角色管理 & 编辑表单 #rm_ch_create_block)
└── #sheld                                # 聊天主舞台（宽屏受 --sheldWidth 控制，<=1000px 切为 fixed）
    ├── #chat                             # 消息滚动列表（子项 .mes / .last_mes，欢迎态时内含 .welcomePanel）
    │   └── .mes[is_user="true|false"]    #   -> .mesAvatarWrapper + .mes_block (.ch_name + .mes_text)
    └── #form_sheld                       # 底部输入区
        └── #send_form                    #   -> #qr--bar (快速回复栏) + #leftSendForm + #send_textarea + #rightSendForm
```

### 原生面板内部常见结构
- **折叠手风琴**：`.inline-drawer` → `.inline-drawer-toggle` + `.inline-drawer-content`（常出现多层嵌套，本插件在 `ui/workspace.js` 中将其拆为二级目录 + 三级胶囊页签）。
- **角色排序下拉框**：`#character_sort_order` 使用 `data-field`（`name` / `create_date` / `fav` / `date_last_chat` / `chat_size` / `data_size`）+ `data-order`（`asc` / `desc` / `random`）。
- **原生角色操作区**：`#rm_ch_create_block` 中的 `#favorite_button`、`#advanced_div`、`#world_button`、`.chat_lorebook_button`、`#char_connections_button`、`#export_button`、`#dupe_button`、`#delete_button` 以及 `#char-management-dropdown`。

---

## 3. 常用前端 JS 接口速查

### `SillyTavern.getContext()`（全局入口，推荐优先使用）
- **状态**：`characters`、`characterId`、`groupId`、`chat`、`chatId`、`chatMetadata`、`tags`、`tagMap`、`userAvatar`、`powerUserSettings`、`extensionSettings`
- **方法**：`selectCharacterById(id, { switchMenu })`、`openCharacterChat(fileName)`、`getRequestHeaders()`、`getThumbnailUrl('avatar', file)`、`saveSettingsDebounced()`、`saveMetadata()`、`callGenericPopup(html, type, defaultVal, opts)`、`POPUP_TYPE`、`POPUP_RESULT`、`uuidv4()`
- **事件**：`eventSource`、`eventTypes`（见下节）

### 可直接动态 `import()` 的原生 ES 模块

| 模块路径 | 关键导出 | 用途 |
|---|---|---|
| `/script.js` | `closeCurrentChat()`、`doNewChat({ deleteCurrentChat })`、`newAssistantChat({ temporary })`、`deleteCharacter(avatar, { deleteChats })`、`deleteCharacterChat(avatar, fileName)`、`deleteCharacterChatByName(characterId, fileName)`、`duplicateCharacter({ avatar })`、`renameCharacter()`、`getCharacters()`、`processDroppedFiles(files, nameMap)`、`importFromExternalUrl(url, { preserveFileName })` | 退回欢迎首页（清脚本）、新开对话、临时聊天、删/复/替换角色、删单条聊天存档、URL 导入 |
| `/scripts/world-info.js` | `world_names`、`world_info`（含 `charLore`）、`selected_world_info`、`METADATA_KEY`（`'world_info'`）、`loadWorldInfo(name)`、`saveWorldInfo(name, data, immediately)`、`createNewWorldInfo(name, opts)`、`deleteWorldInfo(name)`、`updateWorldInfoList()`、`charSetAuxWorlds(fileBase, books)`、`convertCharacterBook(book)` | 世界书全套读写、全局激活、附加世界书管理、内嵌书转换 |
| `/scripts/tags.js` | `addTagsToEntity(tag, avatar)`、`removeTagFromEntity(tag, avatar)`、`importTags(ch, opts)`、`tag_import_setting` | 标签绑定/解绑与导入内嵌标签 |
| `/scripts/personas.js` | `convertCharacterToPersona(charId)`、`setUserAvatar(personaId)`、`showCharConnections()` | 角色转 Persona、切换当前 Persona；关联关系存在 `powerUserSettings.persona_descriptions[pid].connections`（`{ type: 'character', id: ch.avatar }`） |
| `/scripts/power-user.js` | `power_user`、`applyCustomCSS()`、`applyGlobalTheme(name)`、`getThemeObject(name)`（注：`themes` 数组与 `importTheme()` 为模块私有，导入新主题需经原生 `#ui_preset_import_file` 触发以同步内存 `themes[]` 与 `#themes` 下拉框） | 读取/写入酒馆主题配置与用户 `custom_css` |
| `/scripts/extensions.js` | `extensionTypes`、`extensionNames`、`findExtension(name)`（注：`getExtensionType` 未导出，可通过 `extensionTypes` 键值反查 `local` / `global`） | 扩展类型识别与更新接口参数组装 |
| `/scripts/util/AccountStorage.js` | `accountStorage` | `assistant` 键存储欢迎页面助理头像文件名 |

---

## 4. 常用后端 HTTP 接口速查

所有 `POST` 请求需带 `ctx.getRequestHeaders()`（含 CSRF Token 与 `Content-Type: application/json`）：

| 接口 | 主要参数 | 作用 |
|---|---|---|
| `POST /api/characters/merge-attributes` | `{ avatar, fav, data: { extensions: { world } }, ... }` | 局部更新任意角色卡属性（无需先进入该角色聊天！） |
| `POST /api/characters/export` | `{ format: 'png' \| 'json', avatar_url }` | 导出角色卡二进制/JSON 流 |
| `POST /api/characters/rename` | `{ avatar_url, new_name }` | 重命名角色卡 |
| `POST /api/characters/delete` | `{ avatar_url, delete_chats }` | 删除角色（建议调用前端 `deleteCharacter()` 以同步清理 `tag_map` 与事件） |
| `POST /api/chats/search` | `{ avatar_url, query: '' }` | 拉取某角色全部历史聊天文件、分支、消息数与预览 |
| `POST /api/chats/get` | `{ ch_name, file_name, avatar_url }` | 读取指定聊天记录全文（用于字数/占比统计） |
| `POST /api/chats/delete` | `{ chatfile, avatar_url }` | 删除指定聊天存档（优先调用前端 `deleteCharacterChat` / `deleteCharacterChatByName` 以同步切换当前存档与派发 `CHAT_DELETED`） |
| `POST /api/themes/save` / `GET /api/settings/get` | 主题 JSON | 主题与设置读写 |
| `POST /api/extensions/version` / `update` / `delete` / `install` | `{ extensionName, global }` / `{ url, global, branch }` | 第三方扩展状态查询、拉取更新（`git pull`）、卸载与重装（`extensionName` 传 `id.replace(/^third-party/, '')`） |

---

## 5. 关键酒馆事件（`ctx.eventTypes`）

- 角色与列表：`CHARACTER_PAGE_LOADED`、`CHARACTER_EDITED`、`CHARACTER_RENAMED`、`CHARACTER_DELETED`、`GROUP_UPDATED`
- 聊天与消息：`APP_READY`、`CHAT_CHANGED`、`CHAT_DELETED`、`MESSAGE_SENT`、`MESSAGE_RECEIVED`、`MESSAGE_EDITED`、`MESSAGE_DELETED`、`MESSAGE_SWIPED`
- 设置与下拉：`SETTINGS_UPDATED`、`CHARACTER_MANAGEMENT_DROPDOWN`

---

## 6. 已验证的酒馆历史坑点（避坑必看）

1. **`html { -webkit-transform: translateZ(0) }` 塌陷陷阱**（`public/style.css:143`）：
   - `html` 上的 `transform` 会让 `position: fixed` 以 `html` 而非视口为定位基准；当视口 ≤ 1000px 时 `#sheld` 脱离文档流，`html` 高度塌陷为 `0px`，所有 `fixed` 面板全屏崩溃。本插件已在 `style/tokens.css` 对 `html:has(body.st-modern)` 解除该规则。
2. **角色沙箱脚本残留（JS-Slash-Runner / 酒馆助手）**：
   - 酒馆助手在角色进入对话时注入沙箱脚本，仅隐藏 `#sheld` 不会卸载脚本。必须调用原生 `closeCurrentChat()` 退回欢迎态才能触发其清理逻辑。
3. **标签数据不在 `ch.tags` 上**：
   - 真实用户在酒馆里打的标签存在 `ctx.tagMap[ch.avatar]`（值为 `tag.id` 数组）并查表 `ctx.tags`；`ch.tags` / `ch.data.tags` 仅是卡内嵌的原始导入标签。
4. **`create_date` 格式非标准 ISO**：
   - 酒馆部分老角色卡的 `create_date` 是 `"2024-5-1 @12h 30m 10s 123ms"` 字符串，排序需优先读 `date_added` 并兼容解析 `@Hh Mm Ss` 格式。
5. **原生面板里的绝对定位杂件**：
   - `#left-nav-panel` 内直接放了 `#left-nav-panelheader`、`#lm_button_panel_pin_div`、`#clickSlidersTips`、`a.topRightInset`。托管到自定义容器时，宿主必须保持 `position: relative` 才能兜住这些绝对定位子节点。
6. **原生复选框的 `filter` 与隐藏开关陷阱**：
   - 酒馆默认用 `appearance: none` + `filter` 绘制复选框，在浅色背景下极易隐形或发糊；恢复 `appearance: auto; filter: none; accent-color: var(--sh-accent);` 最稳妥。
   - **严禁加 `display: inline-block !important`**：酒馆正则扩展（`input.disable_regex`、`input.enable_scoped`、`input.regex_bulk_checkbox`、`input[name="regex_expand"]`、`#regex_bulk_edit`）与其他扩展用 `display: none` 隐藏原生复选框并以图标替代开关，强制 `display` 会让隐藏开关全部显形。
7. **主题与自定义 CSS 的真实注入方式**（`public/scripts/power-user.js`）：
   - 主题颜色写在 `document.documentElement.style` 的 `--SmartTheme*` 变量上；
   - 自定义 CSS 文本存在 `power_user.custom_css`，由 `applyCustomCSS()` 注入到 `<style id="custom-style">` 标签（位于 `<head>` 末尾）。部分纯 CSS 主题（如 `嘎嘎白`、`底部栏`、`泉此方`、`仿 DS`）会直接覆写 `body` / `#top-settings-holder` / `#chat` / `.menu_button` 等选择器，本插件通过 5-ID 顶栏隔离层屏蔽结构改动并仅采集配色。
8. **FontAwesome 经典版差异（无 `--fa` 变量）**：
   - SillyTavern 使用经典 `.fa-xxx::before { content: "\f..." }` 写法，不定义 `--fa`（而 TauriTavern 使用新版 `--fa` 写法）。不可在通用 `.drawer-icon::before` 上覆写 `content: var(--fa) !important`，需要对抗主题 SVG 劫持时应带静态字形兜底（如 `content: var(--fa, '\f1de') !important`）。
9. **第三方顶栏插件结构差异与隐藏祖先判断陷阱**：
   - 向 `#top-settings-holder` 注入入口的社区插件通常分两类：纯按钮弹窗型（无 `.drawer-content`，依赖自身点击回调）与自带内部页签/手风琴的抽屉型（依赖原生点击钩子与原始 DOM 父级）。二者均不应被拦截或拆层托管，应只接管 9 个酒馆核心模块。
   - Chromium 中当祖先元素为 `display: none`（如扩展的非激活标签页）时，对子元素调用 `getComputedStyle(child).display` 仍返回 `'block'`；判断节点是否真正在布局中可见必须结合 `child.getClientRects().length > 0`。
