/**
 * 工作台目录自定义（排序 / 隐藏沉底 / 跨模块收藏）持久化与无损同步引擎
 *
 * 原则：
 *   - 绝不物理搬动酒馆原生 DOM 节点，右侧同步仅通过纯 CSS flex order 与可逆折叠类完成；
 *   - 持久化采用稳定键（模块 ID + 元素 ID / script_id / 归一化标题），增删扩展不错位；
 *   - 事件广播严格快照遍历 [...listeners]（兼容契约 #7）。
 */

import { isHtmlElement } from '../shelf/util.js';

export const FAVORITES_MODULE_ID = 'st-ws-favorites';

export const BUILTIN_DRAWER_IDS = new Set([
    'ai-config-button',
    'sys-settings-button',
    'advanced-formatting-button',
    'WI-SP-button',
    'user-settings-button',
    'backgrounds-button',
    'extensions-settings-button',
    'persona-management-button',
    'rightNavHolder',
]);

const OUTLINE_STORAGE_KEY = 'better-tavern-ui:ws-outline-prefs:v1';

const GENERIC_CONTAINER_IDS = new Set([
    'extensions_settings',
    'extensions_settings2',
    'user-settings-block-content',
    'rm_extensions_block',
    'left-nav-panel',
    'user-settings-block',
    'AdvancedFormatting',
]);

let cache = null;
const favListeners = new Set();

function createEmptyStore() {
    return {
        modules: {},
        favorites: [],
    };
}

function loadStore() {
    if (cache) return cache;
    try {
        const raw = localStorage.getItem(OUTLINE_STORAGE_KEY);
        const parsed = raw ? JSON.parse(raw) : null;
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
            const modules =
                parsed.modules && typeof parsed.modules === 'object' && !Array.isArray(parsed.modules)
                    ? parsed.modules
                    : {};
            const favorites = Array.isArray(parsed.favorites)
                ? parsed.favorites.filter(
                      f => f && typeof f.key === 'string' && typeof f.moduleId === 'string' && typeof f.itemKey === 'string',
                  )
                : [];
            cache = { modules, favorites };
            return cache;
        }
    } catch {
        /* 忽略损坏存储 */
    }
    cache = createEmptyStore();
    return cache;
}

function saveStore() {
    if (!cache) return;
    try {
        localStorage.setItem(OUTLINE_STORAGE_KEY, JSON.stringify(cache));
    } catch {
        /* 忽略存储配额异常 */
    }
}

function notifyFavoritesChange() {
    const count = getFavorites().length;
    for (const fn of [...favListeners]) {
        try {
            fn(count);
        } catch {
            /* 隔离单监听器异常 */
        }
    }
}

export function onFavoritesChange(fn) {
    if (typeof fn !== 'function') return () => {};
    favListeners.add(fn);
    return () => favListeners.delete(fn);
}

export function getFavorites() {
    return loadStore().favorites;
}

export function getFavoritesCount() {
    return loadStore().favorites.length;
}

export function makeFavoriteGlobalKey(moduleId, itemKey) {
    return `${moduleId}::${itemKey}`;
}

export function isItemFavorited(moduleId, itemKey) {
    const gKey = makeFavoriteGlobalKey(moduleId, itemKey);
    return loadStore().favorites.some(f => f.key === gKey);
}

export function toggleFavoriteItem({
    moduleId,
    itemKey,
    label,
    kind = 'anchor',
    parentKey = '',
    icon = '',
    toolSource = '',
}) {
    if (!moduleId || !itemKey) return false;
    const store = loadStore();
    const gKey = makeFavoriteGlobalKey(moduleId, itemKey);
    const idx = store.favorites.findIndex(f => f.key === gKey);
    let added = false;
    if (idx >= 0) {
        store.favorites.splice(idx, 1);
    } else {
        store.favorites.push({
            key: gKey,
            moduleId,
            itemKey,
            label: String(label || '').trim() || itemKey,
            kind,
            parentKey: parentKey || '',
            icon: icon || '',
            toolSource: toolSource || '',
        });
        added = true;
    }
    saveStore();
    notifyFavoritesChange();
    return added;
}

export function removeFavoriteByKey(globalKey) {
    const store = loadStore();
    const idx = store.favorites.findIndex(f => f.key === globalKey);
    if (idx < 0) return false;
    store.favorites.splice(idx, 1);
    saveStore();
    notifyFavoritesChange();
    return true;
}

export function syncFavoriteLabel(moduleId, itemKey, label) {
    if (!moduleId || !itemKey || !label) return;
    const store = loadStore();
    const gKey = makeFavoriteGlobalKey(moduleId, itemKey);
    const entry = store.favorites.find(f => f.key === gKey);
    if (entry && entry.label !== label) {
        entry.label = label;
        saveStore();
    }
}

export function reorderFavorites(orderedGlobalKeys) {
    if (!Array.isArray(orderedGlobalKeys) || orderedGlobalKeys.length === 0) return;
    const store = loadStore();
    const byKey = new Map(store.favorites.map(f => [f.key, f]));
    const next = [];
    const seen = new Set();
    for (const k of orderedGlobalKeys) {
        const item = byKey.get(k);
        if (item && !seen.has(k)) {
            seen.add(k);
            next.push(item);
        }
    }
    for (const item of store.favorites) {
        if (!seen.has(item.key)) next.push(item);
    }
    store.favorites = next;
    saveStore();
    notifyFavoritesChange();
}

function ensureModulePrefs(moduleId) {
    const store = loadStore();
    if (!store.modules[moduleId] || typeof store.modules[moduleId] !== 'object') {
        store.modules[moduleId] = { order: [], hidden: [] };
    }
    const mod = store.modules[moduleId];
    if (!Array.isArray(mod.order)) mod.order = [];
    if (!Array.isArray(mod.hidden)) mod.hidden = [];
    return mod;
}

export function getModuleOutlinePrefs(moduleId) {
    const store = loadStore();
    const mod = store.modules[moduleId];
    if (!mod || typeof mod !== 'object') return { order: [], hidden: [] };
    return {
        order: Array.isArray(mod.order) ? mod.order : [],
        hidden: Array.isArray(mod.hidden) ? mod.hidden : [],
    };
}

export function hasModuleCustomization(moduleId) {
    const p = getModuleOutlinePrefs(moduleId);
    return p.order.length > 0 || p.hidden.length > 0;
}

export function setModuleItemOrder(moduleId, orderedKeys) {
    if (!moduleId || !Array.isArray(orderedKeys)) return;
    const mod = ensureModulePrefs(moduleId);
    const merged = [];
    const seen = new Set();
    for (const k of orderedKeys) {
        if (typeof k === 'string' && k && !seen.has(k)) {
            seen.add(k);
            merged.push(k);
        }
    }
    // 保留历史上存在但当前暂时未渲染的键，避免临时卸载扩展后丢失顺序
    for (const k of mod.order) {
        if (typeof k === 'string' && k && !seen.has(k)) {
            seen.add(k);
            merged.push(k);
        }
    }
    mod.order = merged;
    saveStore();
}

export function setModuleItemHidden(moduleId, itemKey, hidden) {
    if (!moduleId || !itemKey) return;
    const mod = ensureModulePrefs(moduleId);
    const idx = mod.hidden.indexOf(itemKey);
    if (hidden) {
        if (idx < 0) mod.hidden.push(itemKey);
    } else if (idx >= 0) {
        mod.hidden.splice(idx, 1);
    }
    saveStore();
}

export function isModuleItemHidden(moduleId, itemKey) {
    if (!moduleId || !itemKey) return false;
    return getModuleOutlinePrefs(moduleId).hidden.includes(itemKey);
}

export function resetModuleOutlinePrefs(moduleId) {
    if (!moduleId) return;
    const store = loadStore();
    if (Object.hasOwn(store.modules, moduleId)) {
        delete store.modules[moduleId];
        saveStore();
    }
}

/* ------------------------------------------------------------------ */
/* 稳定键计算 + 分组树排序（保持父子归属关系 + 隐藏项统一沉底）          */
/* ------------------------------------------------------------------ */

function computeRawStableKey(item, parentKey = '') {
    if (item.id === '__top__' || item.id === 'us-top' || item.kind === 'tt-assistant') {
        return `id:${item.id}`;
    }
    const el = item.el;
    const normLabel = String(item.label || '')
        .trim()
        .toLowerCase();

    if (isHtmlElement(el)) {
        const ownId = el.id || '';
        if (ownId && !GENERIC_CONTAINER_IDS.has(ownId)) {
            return `el:${ownId}`;
        }
        const scriptHost = el.hasAttribute('script_id') ? el : el.closest?.('[script_id]');
        const scriptId = scriptHost?.getAttribute?.('script_id') || '';
        if (scriptId) {
            return `script:${scriptId}:${normLabel || item.kind}`;
        }
    }
    const prefix = item.kind === 'anchor-sub' && parentKey ? `sub:${parentKey}:` : `lbl:${item.kind}:`;
    return `${prefix}${normLabel || item.id}`;
}

export function isPinnedTopItem(item) {
    return Boolean(item && (item.id === '__top__' || item.id === 'us-top' || item.kind === 'tt-assistant'));
}

/**
 * 为原始目录条目附加稳定 key / parentKey / hidden 状态，并按用户偏好排序：
 *   - 顶置项（__top__ / us-top / tt-assistant）固定在最前，不参与隐藏/拖拽；
 *   - 一级分组按用户 order 排序，未藏项在前，已隐藏项保持相对顺序沉至最底；
 *   - 每个一级分组下的二级子项同样按用户 order 排序（仅在所属一级分组内移动）。
 */
export function applyOutlineCustomization(moduleId, rawItems) {
    if (!Array.isArray(rawItems) || rawItems.length === 0) return [];

    // 1. 拆分为顶置项 + 一级分组块（含各自直属子项）
    const pinned = [];
    const blocks = [];
    let currentBlock = null;
    const usedKeys = new Map();

    const assignUniqueKey = base => {
        const count = (usedKeys.get(base) || 0) + 1;
        usedKeys.set(base, count);
        return count === 1 ? base : `${base}#${count}`;
    };

    for (const raw of rawItems) {
        if (isPinnedTopItem(raw)) {
            const key = assignUniqueKey(computeRawStableKey(raw));
            pinned.push({ ...raw, key, parentKey: '', hidden: false, pinnedTop: true });
            currentBlock = null;
            continue;
        }
        if (raw.kind === 'anchor-sub' && currentBlock) {
            const key = assignUniqueKey(computeRawStableKey(raw, currentBlock.primary.key));
            currentBlock.subs.push({
                ...raw,
                key,
                parentKey: currentBlock.primary.key,
                hidden: false,
                pinnedTop: false,
            });
        } else {
            const key = assignUniqueKey(computeRawStableKey(raw));
            const primary = { ...raw, key, parentKey: '', hidden: false, pinnedTop: false };
            currentBlock = { primary, subs: [] };
            blocks.push(currentBlock);
        }
    }

    const prefs = getModuleOutlinePrefs(moduleId);
    const orderMap = new Map();
    prefs.order.forEach((k, i) => orderMap.set(k, i));
    const hiddenSet = new Set(prefs.hidden);

    const sortByPref = list => {
        const indexed = list.map((entry, idx) => ({
            entry,
            idx,
            pos: orderMap.has(entry.key) ? orderMap.get(entry.key) : Number.MAX_SAFE_INTEGER,
        }));
        indexed.sort((a, b) => a.pos - b.pos || a.idx - b.idx);
        return indexed.map(x => x.entry);
    };

    // 2. 一级分组排序 & 区分可见/隐藏
    const primaryIndexed = blocks.map((b, idx) => {
        b.primary.hidden = hiddenSet.has(b.primary.key);
        // 同步各子项的隐藏状态与同组内排序
        for (const s of b.subs) {
            s.hidden = hiddenSet.has(s.key);
        }
        const visibleSubs = sortByPref(b.subs.filter(s => !s.hidden));
        const hiddenSubs = sortByPref(b.subs.filter(s => s.hidden));
        b.subs = [...visibleSubs, ...hiddenSubs];
        return {
            block: b,
            idx,
            hidden: b.primary.hidden,
            pos: orderMap.has(b.primary.key) ? orderMap.get(b.primary.key) : Number.MAX_SAFE_INTEGER,
        };
    });

    primaryIndexed.sort((a, b) => {
        if (a.hidden !== b.hidden) return a.hidden ? 1 : -1;
        return a.pos - b.pos || a.idx - b.idx;
    });

    // 3. 扁平输出（若整组被隐藏，其子项也标记为 groupHidden 跟随沉底）
    const out = [...pinned];
    for (const { block } of primaryIndexed) {
        out.push(block.primary);
        for (const sub of block.subs) {
            out.push({
                ...sub,
                groupHidden: block.primary.hidden,
            });
        }
    }
    return out;
}

/* ------------------------------------------------------------------ */
/* 右侧设置块纯 CSS 无损同步（flex order + 沉底折叠，绝不搬动原生 DOM）  */
/* ------------------------------------------------------------------ */

function isBareHeadingOnly(el) {
    if (!isHtmlElement(el)) return true;
    if (el.classList.contains('inline-drawer') || el.classList.contains('st-ws-sec-block') || el.classList.contains('st-set-card')) {
        return false;
    }
    if (el.id === 'completion_prompt_manager') return false;
    return el.matches('h1, h2, h3, h4, h5, .standoutHeader, .title_restorable, .st-set-subhead');
}

function canUseFlexColumnOrder(parent) {
    if (!isHtmlElement(parent)) return false;
    if (parent.classList.contains('st-ws-ext-flat-cols') || parent.classList.contains('st-ws-stack-cols') || parent.classList.contains('st-set-page')) {
        return true;
    }
    const cs = getComputedStyle(parent);
    if (cs.display === 'block') return true;
    if (cs.display === 'flex' && cs.flexDirection === 'column') return true;
    return false;
}

/**
 * 找到某个目录项对应的实际 flex 排序目标与所属 flex 父容器：
 *   - 扩展程序页：通过将 #extensions_settings / #extensions_settings2 设为 display:contents，
 *     使其内部所有扩展卡片都成为 .st-ws-ext-flat-cols 的直系 flex 子项，支持跨双列无损排序！
 *   - 常规页面：对独立块级节点（卡片 / .st-ws-sec-block / .inline-drawer / <details>）向上跳过
 *     单一包裹层找到同级公共容器，并仅在安全纵向流容器上启用 flex-column order。
 */
function resolveOrderItemAndHost(el, panel, mode, extColsWrap) {
    if (!isHtmlElement(el) || isBareHeadingOnly(el)) return null;

    if (mode === 'extensions' && isHtmlElement(extColsWrap) && extColsWrap.contains(el)) {
        // 仅当 el 到 extColsWrap 之间全部是 #extensions_settings/#extensions_settings2 或 display:contents 包装层时，
        // el 才是 extColsWrap 的直接 flex 子项；嵌套在扩展内部的二级子块交给下方的常规父容器逻辑处理。
        let anc = el.parentElement;
        while (anc && anc !== extColsWrap) {
            const isCol = anc.id === 'extensions_settings' || anc.id === 'extensions_settings2';
            if (!isCol && getComputedStyle(anc).display !== 'contents') break;
            anc = anc.parentElement;
        }
        if (anc === extColsWrap) {
            return { host: extColsWrap, itemEl: el };
        }
    }

    const parent = el.parentElement;
    if (!isHtmlElement(parent) || (panel && !panel.contains(parent) && parent !== panel)) return null;
    if (!canUseFlexColumnOrder(parent)) return null;
    return { host: parent, itemEl: el };
}

export function clearStageOrderAndHidden(scope) {
    if (!isHtmlElement(scope)) return;
    scope.classList.remove('st-ws-ext-flat-cols', 'st-ws-order-parent', 'st-ws-order-item', 'st-ws-block-hidden', 'st-ws-sec-collapsed');
    scope.style.removeProperty('--btu-ws-order');
    for (const el of scope.querySelectorAll('.st-ws-ext-flat-cols, .st-ws-order-parent, .st-ws-order-item, .st-ws-block-hidden, .st-ws-sec-collapsed')) {
        el.classList.remove('st-ws-ext-flat-cols', 'st-ws-order-parent', 'st-ws-order-item', 'st-ws-block-hidden', 'st-ws-sec-collapsed');
        el.style.removeProperty('--btu-ws-order');
    }
}

/**
 * 将目录排序与隐藏状态同步到右侧舞台（仅使用 CSS order + 自动折叠，零 DOM 搬动）。
 *
 * @param {object} opts
 * @param {HTMLElement} opts.scope - 寄宿面板或自定义设置容器
 * @param {string} opts.mode - 'extensions' | 'user-settings' | 'formatting' | 'ai-config' | 'generic' | 'custom-settings'
 * @param {Array} opts.items - 已经过 applyOutlineCustomization 排序后的目录条目
 * @param {(drawerEl: HTMLElement, open: boolean) => void} opts.setDrawerOpen
 */
export function syncStageOrderAndHidden({ scope, mode, items, setDrawerOpen }) {
    if (!isHtmlElement(scope) || !Array.isArray(items)) return;

    clearStageOrderAndHidden(scope);

    // 仅在存在自定义排序或隐藏项时才对原生容器施加 flex order，默认零侵入
    const hasCustomOrderOrHidden = items.some(it => it.hidden);
    const moduleOrdered = items.length > 1;
    if (!moduleOrdered && !hasCustomOrderOrHidden) return;

    let extColsWrap = null;
    if (mode === 'extensions') {
        const col1 = scope.querySelector('#extensions_settings');
        const col2 = scope.querySelector('#extensions_settings2');
        const parent = col1?.parentElement || col2?.parentElement;
        if (isHtmlElement(parent) && parent !== scope) {
            extColsWrap = parent;
        }
    }

    // 按实际父容器分组，记录每个容器内各条目期望顺序
    const hostGroups = new Map(); // hostEl -> Array<{ itemEl, item, seq }>
    let seq = 0;

    for (const item of items) {
        if (item.pinnedTop || !isHtmlElement(item.el)) continue;
        const resolved = resolveOrderItemAndHost(item.el, scope, mode, extColsWrap);
        if (!resolved) continue;
        const { host, itemEl } = resolved;
        if (!hostGroups.has(host)) hostGroups.set(host, []);
        const arr = hostGroups.get(host);
        if (!arr.some(x => x.itemEl === itemEl)) {
            arr.push({ itemEl, item, seq: ++seq });
        }
    }

    // 仅当某容器内确实发生重排或隐藏时才激活 flex order，最大限度保留原生布局
    for (const [host, entries] of hostGroups) {
        const needsSync =
            entries.some(e => e.item.hidden) ||
            isOrderDifferentFromDom(entries.map(e => e.itemEl));
        if (!needsSync) continue;

        if (host === extColsWrap) {
            host.classList.add('st-ws-ext-flat-cols');
        } else {
            host.classList.add('st-ws-order-parent');
        }

        // 先给容器中未被目录纳管的普通兄弟保持自然基准 order（0），再给目录项赋明确正序 / 隐藏沉底序
        // 为了让未纳管的顶部提示/控件留在最前，所有可见目录项从 100 起步，隐藏项从 90000 起步
        let visOrder = 100;
        let hidOrder = 90000;
        const managedEls = new Set();
        for (const { itemEl, item } of entries) {
            const ord = item.hidden ? ++hidOrder : ++visOrder;
            managedEls.add(itemEl);
            itemEl.classList.add('st-ws-order-item');
            itemEl.style.setProperty('--btu-ws-order', String(ord));
            if (item.hidden) {
                itemEl.classList.add('st-ws-block-hidden');
                collapseHiddenBlock(itemEl, setDrawerOpen);
            }
        }

        // 扩展程序页内每个可见 flex 子项都是独立扩展，绝不应因无标题（如纯图/封闭 Shadow DOM）留在 order:0 而飘到页顶；
        // 统一赋予中立序（50000+），自然落在可见扩展（101+）之后、隐藏扩展（90001+）之前
        if (host === extColsWrap) {
            let neutralOrder = 50000;
            for (const flexItem of collectDirectFlexItems(host)) {
                if (managedEls.has(flexItem)) continue;
                const cs = getComputedStyle(flexItem);
                if (cs.visibility === 'hidden') continue;
                const rect = flexItem.getBoundingClientRect();
                if (rect.width < 16 || rect.height < 12) continue;
                flexItem.classList.add('st-ws-order-item');
                flexItem.style.setProperty('--btu-ws-order', String(++neutralOrder));
            }
        }
    }
}

function collectDirectFlexItems(container, out = [], depth = 0) {
    if (!isHtmlElement(container) || depth > 5) return out;
    for (const child of container.children) {
        if (!isHtmlElement(child)) continue;
        const cs = getComputedStyle(child);
        if (cs.display === 'none') continue;
        if (cs.display === 'contents') {
            collectDirectFlexItems(child, out, depth + 1);
        } else {
            out.push(child);
        }
    }
    return out;
}

function isOrderDifferentFromDom(elements) {
    if (elements.length < 2) return false;
    for (let i = 1; i < elements.length; i++) {
        const rel = elements[i - 1].compareDocumentPosition(elements[i]);
        // 如果后一项在 DOM 中实际位于前一项之前，说明发生了重排
        if (rel & Node.DOCUMENT_POSITION_PRECEDING) return true;
    }
    return false;
}

function collapseHiddenBlock(itemEl, setDrawerOpen) {
    if (!isHtmlElement(itemEl)) return;
    if (itemEl.classList.contains('inline-drawer')) {
        setDrawerOpen?.(itemEl, false);
        return;
    }
    if (itemEl.tagName?.toUpperCase() === 'DETAILS') {
        itemEl.open = false;
        return;
    }
    const innerDrawer = itemEl.querySelector(':scope > .inline-drawer') || itemEl.querySelector('.inline-drawer');
    if (isHtmlElement(innerDrawer) && !itemEl.classList.contains('st-ws-sec-block')) {
        setDrawerOpen?.(innerDrawer, false);
        return;
    }
    // 对 .st-ws-sec-block（用户设置/格式化大块）和 .st-set-card（界面设置卡片）：收起内容区仅保留标题行，点击标题可展开查看
    if (itemEl.classList.contains('st-ws-sec-block') || itemEl.classList.contains('st-set-card')) {
        itemEl.classList.add('st-ws-sec-collapsed');
    }
}
