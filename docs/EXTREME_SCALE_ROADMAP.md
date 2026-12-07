# 极端规模容量评估与性能优化预案（万卡书架 / 千卡大文件批量导入）

> **文档性质**：架构评估与后续演进预案（**尚未实施**）。  
> **前置红线**：未来落地本预案中的任何一项优化前，必须先逐条核对 [COMPATIBILITY_INVARIANTS.md](./COMPATIBILITY_INVARIANTS.md) 中的 7 条社区生态兼容契约，严禁以性能为名触碰红线。

---

## 一、背景与评估前提

本文档针对两类极端压力场景，在**假设终端硬件性能足够（排除低端设备算力与显存限制）**的前提下，评估当前架构（已完成首轮 P0+P1 底层渲染优化）的理论承载上限、定位具体代码瓶颈，并规划分阶段演进路线：

1. **超大角色卡书架**：数千张至 `10,000+` 张角色卡的浏览、筛选、排序与实时搜索；
2. **超大批量导入**：单次拖入或选择数百张至 `1,000` 张大体积角色卡（单卡 `2–20 MB` 的 PNG / CHARX / JSON，含内嵌世界书与作者标签）。

---

## 二、当前架构承载力预估（架构天花板）

### 1. 书架（`shelf/shelf.js`、`shelf/util.js`）

| 规模区间 | 预期体验 | 触发瓶颈 |
|---|---|---|
| **≤ 800 ~ 1,000 张** | **流畅甜蜜区** | 已有单项 `content-visibility: auto`、脏标懒渲染与原地多选足以覆盖 |
| **1,500 ~ 2,500 张** | **可接受上限**（筛选/搜字出现明显停顿） | 全量 `innerHTML` 重建 `3–5 万` DOM 节点；搜索框无防抖 |
| **> 3,000 ~ 5,000 张** | **明显卡顿 / 准不可用**（单次渲染 `1.5–4s`） | 全量 DOM 建树 + 非缓存排序/标签遍历 + 宿主全量内存模型 |

**具体代码瓶颈定位**：
1. **无虚拟滚动的全量 DOM 挂载**（`shelf/shelf.js` `renderMain()`）：
   - `content-visibility: auto` 仅跳过屏外**布局与绘制**，无法跳过 HTML 解析与 DOM 树创建。
   - 每张封面卡约 `18–22` 个 DOM 节点，`10,000` 张卡对应约 `20 万` 节点，每次切标签或搜字重写 `els.grid.innerHTML` 会直接阻塞主线程数秒。
2. **标签查询的 $O(N \times T)$ 热点**（`shelf/util.js` `getCharacterTags()`）：
   - 每查询单张卡的标签都会重新 `new Map()` 并遍历整个 `ctx.tags`（$T$ 个标签）。
   - 单次 `render()` 在 `renderSidebar()`（`collectShelfTags()`）与 `renderMain()`（`getVisibleRows()`）各扫一遍全库，总计 $2 \times N \times T$ 次哈希写入。
3. **排序比较器内重复高开销计算**（`shelf/shelf.js` `getVisibleRows()`）：
   - 名称排序直接调用 `String.prototype.localeCompare(..., 'zh')` 而未复用 `Intl.Collator` 实例；
   - `newest` / `oldest` 排序在比较器内部调用 `parseCreateTs()`（含正则与 `new Date`），被执行 $2 N \log N$ 次而非 $N$ 次。
4. **搜索输入无防抖**（`shelf/shelf.js` `els.search` `input` 监听）：
   - 连续键入关键词时，每个字符都会同步触发一次完整的 `getVisibleRows()` + 全量 `els.grid.innerHTML` 重建。
5. **快速滚动缩略图请求雪崩**：
   - `10,000` 张卡快速拖动滚动条穿过数百屏时，虽有 `loading="lazy"`，仍会在短时间内触发海量 `/thumbnail?type=avatar` 请求，打满浏览器同域 6 并发连接池并给酒馆后端缩略图生成造成队列拥塞。
6. **酒馆宿主自身天花板（插件层无法绕过）**：
   - SillyTavern 原生 `/api/characters/all` 一次性把全部角色卡 JSON 元数据全量拉入内存 `ctx.characters[]`。若万张卡均为含长设定/内嵌世界书的重卡（单卡文本 `50–200 KB`），仅宿主自身 JS 堆即消耗 `1–3 GB` RAM，逼近 Chromium 单标签约 `4 GB` V8 堆上限。

---

### 2. 单次批量导入（`ui/importer.js`）

> **当前批量导入模块的架构上限显著低于书架，是极端场景下最早撞墙的环节。**

| 规模区间 | 预期体验 | 触发瓶颈 |
|---|---|---|
| **20 ~ 50 张**（总计 `< 300 MB`） | **流畅甜蜜区** | 内存、解析与后端刷盘均在安全水位内 |
| **80 ~ 150 张**（总计 `< 600 MB`，库内 `< 500` 卡） | **明显变慢（耗时数分钟）** | 每卡重复全库刷新与全量弹窗重绘 |
| **> 200 ~ 300 张** 或 **单次总文件 `> 1.5 ~ 2 GB`** | **必然崩溃 / 假死** | **OOM 崩页** + **$O(M(N+M))$ 后端重扫** + **$O(M^2)$ DOM 重建** |

**具体代码瓶颈定位**：
1. **💥 解析阶段无并发上限导致瞬间 OOM**（`ui/importer.js` `addFiles()` + `extractPngCardMeta()`）：
   - `await Promise.all(files.map(inspectFile))` 同时对所有文件调用 `file.arrayBuffer()`。
   - 拖入 `500` 张 `5 MB` PNG 大卡时，渲染进程会在同一时刻并发分配 `2.5 GB` 内存（`1,000` 张即 `5–10 GB`），**尚未点击「确认导入」页面即可能 OOM 白屏崩溃**。
   - 同时，JSON 角色卡的 `item.json` 与内嵌世界书对象 `item.characterBook` 会长期驻留在 `queue[]` 中直至关闭弹窗。
2. **💥 每卡 2 次全库重扫——$O(M \times (N+M))$ 灾难**（`ui/importer.js` `importOneItem()`）：
   - 每导入 1 张角色卡，先后调用 **2 次 `await ctx.getCharacters()`**（每次触发 `/api/characters/all` 重扫全盘并全量回传所有角色 JSON），若含内嵌世界书还会每卡调用 `wiMod.updateWorldInfoList()`。
   - 例：已有 `500` 张卡的库再导入 `500` 张卡，累计触发 **`1,000` 次全库拉取**（反序列化 `75 万` 次角色对象），耗时会膨胀至数十分钟甚至压垮酒馆后端进程。
3. **💥 导入过程 $O(M^2)$ 全量弹窗重绘**（`ui/importer.js` `runImportQueue()` + `renderModal()`）：
   - 每张卡状态切到 `running` 和 `ok`/`error` 时各调 1 次 `renderModal()`，每次都重跑 `evaluateConflicts()`、`syncWorldDatalist()` 并重写整份 `listEl.innerHTML`（每行含输入框、下拉框与标签胶囊约 `25–40` 个 DOM 节点）。
   - `500` 张卡 = `1,000` 次重写 `1.5 万+` DOM 节点，累计创建/销毁上千万 DOM 节点。
4. **缺少中途暂停 / 取消与细粒度失败恢复**：
   - 大批量导入耗时较长，若中途需中止或仅少数几张坏卡失败，缺少一键暂停/取消与仅筛选失败项重试的精简视图。

---

## 三、极端场景架构级优化方案

### 场景 A：支撑数千 ~ 万张角色卡的书架

#### A1. 数据层版本化预建索引（低成本高收益）
- 基于 `ctx.characters`、`ctx.tags`、`ctx.tagMap` 的版本号/引用快照，在数据变更时**单趟 $O(N)$** 构建索引缓存：
  - 全局/当趟复用单个 `tagById = new Map()`（消灭 $O(N \times T)$）；
  - 模块级复用 `const zhCollator = new Intl.Collator('zh')`；
  - 每张卡预计算 `createTs`（数字时间戳）与小写搜索串 `searchHaystack`（名称 + 作者 + 绑定世界书 + 标签名）；
  - 同一趟遍历直接产出侧栏 `favCount`、`recentCount`、`tagCounts`。
- `els.search` 输入增加 `120–180 ms` 防抖；在预建 `searchHaystack` 上跑一次万卡线性 `includes()` 仅需约 `2–4 ms`，无需引入复杂的 Web Worker 通信。

#### A2. 书架主区真正的数据虚拟滚动（Virtual Grid / List）
- 将 `#st-shelf .st-grid` 升级为固定行高（或按视图模式分档定高）的虚拟网格/虚拟列表：
  - 根据 `mainScroll.clientWidth`、`--st-card-w` 与 `gap` 计算列数 `cols` 与行高 `rowHeight`；
  - 外层使用 `height: totalRows * rowHeight` 撑开真实滚动高度，**DOM 中恒定只挂载可视区 ± 2 屏（约 `40–80` 张卡）**，并复用卡片节点或差量挂载；
  - DOM 节点总量从 $O(N)$（`20 万`）恒定压到 **$O(1)$（`< 1,500`）**，首屏与切换筛选均稳定 `< 16 ms`。
- **兼容约束**：
  - 严格保持 `data-idx`、`data-avatar`、长按多选、卡片拖拽至左侧标签/收藏/悬浮垃圾桶的现有交互契约；
  - 严禁将 `contain` / `transform` 提升到 `#st-rail`、`#st-read-right`、`html`、`body`（遵守 [COMPATIBILITY_INVARIANTS.md](./COMPATIBILITY_INVARIANTS.md) 红线 #2、#6）。

#### A3. 滚动期缩略图防洪（Scroll-Velocity Image Gating）
- 配合虚拟列表，在快速拖动滚动条期间先以底色 + 首字回退层占位，延迟赋值 `<img src>`；
- 当滚动速度降回阈值内或停顿 `60–100 ms` 后，再为当前可视区 `20–40` 张卡注入 `/thumbnail?type=avatar` 地址，避免瞬间冲垮浏览器 6 并发连接队列与后端缩略图服务。

---

### 场景 B：支撑单次导入数百 ~ 1,000 张大卡

#### B1. 有界并发解析 + PNG 跳 `IDAT` 切片读取（内存直降 ~99%）
- 将 `Promise.all(files.map(inspectFile))` 替换为**并发度 = 4 的有界解析池**（可同步显示「正在扫描第 X / M 个文件…」进度，不卡 UI）。
- **PNG 按块切片跳过图像像素数据**：
  - 一张 `10 MB` PNG 角色卡中，约 `9.9 MB` 是 `IDAT` 图像数据块，`chara`/`ccv3` 所在的 `tEXt`/`iTXt` 块通常仅几十 KB；
  - 改用 `file.slice(offset, offset + 8)` 读取每个 PNG Chunk 的 8 字节头（4 字节大端长度 `len` + 4 字节类型 `type`）：
    - 遇到 `IDAT`（及其他非文本块）直接 `offset += 12 + len` 跳过，**零内存拷贝**；
    - 仅当 `type === 'tEXt'`（或 `iTXt`）且长度合理时才对 `[offset + 8, offset + 8 + len]` 切片读取并解码 JSON。
  - **预期效果**：解析 `1,000` 张 `10 MB` 大卡的峰值内存从 `~10 GB` 骤降至 **`< 30 MB`**，总解析耗时从数十秒降至 **`~1 秒`**。
- **零常驻大对象**：解析完成后 `queue[]` 仅保留轻量元数据摘要（卡名、是否含内嵌世界书及条目数、默认世界书名、作者标签列表）；不再长期持有完整 `item.json` / `item.characterBook`，轮到该项实际上传时再按需从 `item.file` 重读并即刻释放引用供 GC 回收。

#### B2. 移出循环内全库刷新（把 $O(M(N+M))$ 压到 $O(M + N)$）
- 单卡执行函数 `importOneItem(item)` 内**彻底移除 `await ctx.getCharacters()` 与 `await wiMod.updateWorldInfoList()`**：
  - 改名、提取并保存内嵌世界书、绑定世界书、写入 `AlertWI_<avatar>`、挂载选中标签，全部仅依赖 `/api/characters/import` 返回的 `data.file_name` 与本地元数据即可闭环；
  - 标签映射写入 `ctx.tagMap` 先在内存合并，不在每卡都触发 `saveSettingsDebounced()`；
- **整批导入完成后统一执行 1 次收尾刷新**：
  1. 1 次 `ctx.saveSettingsDebounced?.()`（若有标签变更）；
  2. 1 次 `wiMod.updateWorldInfoList?.()`（若有世界书导入）；
  3. 1 次 `ctx.getCharacters?.()`；
  4. 1 次 `collectExistingNames()` + 1 次 `onImportedCb?.()` 刷新书架。

#### B3. 大队列紧凑模式 + 增量状态更新（消灭 $O(M^2)$ 弹窗重绘）
- 导入执行期间**彻底禁止在循环中调用全量 `renderModal()`**：
  - 顶部常驻独立进度条（`已完成 X / 失败 Y / 跳过 Z / 总计 M` + 进度百分比），按 `150–200 ms` 或 `rAF` 节流刷新；
  - 仅按 `[data-row-id="..."]` 原地更新单行状态徽章与失败原因。
- 当 `queue.length > 50` 时，自动切换为**大批量紧凑视图 / 队列虚拟列表**：
  - 默认单行紧凑展示（仅在点击展开或出现同名冲突/失败时展开详细世界书与标签表单），避免一次性向 DOM 塞入数万个表单控件；
  - 提供「仅看冲突 / 仅看失败 / 隐藏已完成」快捷筛选，以及导入中**「暂停 / 取消剩余」**按钮，支持仅重试失败项。

#### B4. 受控低并发上传（2–3 路）
- 文件上传与独立世界书写入可采用 **2–3 路并发池**（不建议超过 4 路，避免触发酒馆 Node 端并发文件描述符上限或 `settings.json` 写锁竞争）；
- 共享状态更新（`existingCache`、`ctx.tags`、`ctx.tagMap`）统一收口到主线程串行合并，避免竞态丢数据。

---

## 四、推荐分期实施路线（按投入产出比排序）

### Phase 1：解除崩溃红线 & 抬升日常天花板（改动集中、收益最大）
1. **导入器防崩溃三件套**（`ui/importer.js`）：
   - 移出 `importOneItem()` 中全部 `ctx.getCharacters()` 与 `updateWorldInfoList()`，改为批量收尾统一调用 1 次；
   - `addFiles()` 改为并发度 `4` 的解析队列 + PNG 跳 `IDAT` 切片读取 + 去除常驻大对象；
   - `runImportQueue()` 改为节流进度条 + 单行原地状态更新 + 支持中途取消。
   - **目标**：单次稳定导入 **`500 ~ 1,000` 张大卡**不 OOM、不卡死。
2. **书架数据索引优化**（`shelf/util.js`、`shelf/shelf.js`）：
   - `tagById` 单趟复用 + `Intl.Collator('zh')` 复用 + 预计算 `createTs` 与 `searchHaystack` + 搜索框 `150 ms` 防抖。
   - **目标**：书架流畅区间从 `~1,000` 张抬升至 **`~2,500` 张**。

### Phase 2：面向真正 `3,000 ~ 10,000+` 张极端大库
1. **书架主区虚拟网格 / 虚拟列表 + 滚动期缩略图延迟挂载**（`shelf/shelf.js`、`style/shelf.css`）；
2. **导入器大队列虚拟列表 / 紧凑视图 + 2–3 路受控并发上传 + 失败项筛选重试**（`ui/importer.js`、`style/importer.css`）。
3. **目标**：在宿主内存允许范围内，插件前端 UI 层面对 **`10,000+` 张角色卡**与 **`1,000` 张大卡单次批量导入**均可保持流畅与稳定。
