/**
 * 现代两层世界书工作室（World Info Studio v3.0）
 *
 * 两层架构（与角色卡书架保持统一交互语言，彻底降低页面密度）：
 *   - 第一层（书库与分组管理）：
 *       左侧分组栏（全部 / 已全局开启 / 角色已绑定 / 未分组 / 自定义跨设备同步分组）
 *       + 每个分组一键全开/全关总开关 + 分组多选批量开关/改色/删除/拖拽排序；
 *       右侧主区常驻「正在打开的全局世界书」总览芯片条（一键跳转编辑、单项关闭、全部关闭与撤销）
 *       + 世界书卡片网格（独立全局开关、所属分组与关联角色）+ 长按/按键多选 + 多选批量拖入分组/开启/删除。
 *   - 第二层（条目选择 + 条目编辑）：
 *       顶部返回书库横幅 + 本书全局开关与分组快捷管理；
 *       左侧条目选择列（支持位置/深度分组、11 项排序、长按/按键多选批量开关/蓝绿灯/改位置深度/跨书复制移动/复制/删除）；
 *       右侧宽敞条目编辑区（配置置顶 + 自动无限伸缩长文 + 实时自动保存）。
 *   - 跨设备持久化：世界书分组写入 ctx.extensionSettings.better_tavern_ui，
 *     随酒馆原生 settings.json 落盘，自动兼容 ST 服务端多端共享与 TauriTavern 双端 data/ 同步。
 */

import { esc, getCtx, coverUrl, zhCollator, isTauriTavern } from '../shelf/util.js';
import { getPrefs, setPref, onPrefsChange } from '../shelf/prefs.js';
import { bindSwipeDrawer } from './swipe-drawer.js';
import {
    WI_GROUP_COLORS,
    isBackupWorldInfoGroup,
    getWorldInfoGroups,
    getWorldInfoGroupById,
    getGroupsForBook,
    createWorldInfoGroup,
    renameWorldInfoGroup,
    setWorldInfoGroupsColor,
    deleteWorldInfoGroups,
    addBooksToWorldInfoGroup,
    removeBooksFromWorldInfoGroup,
    setBooksInWorldInfoGroup,
    batchUpdateBookGroups,
    renameBookInWorldInfoGroups,
    pruneDeletedBooksFromGroups,
    reorderWorldInfoGroups,
    onSyncStoreChange,
} from '../shelf/sync-store.js';

const GROUP_MODAL_ID = 'st-wi-group-modal';
const TRANSFER_MODAL_ID = 'st-wi-transfer-modal';
const APPLY_ORDER_MODAL_ID = 'st-wi-apply-order-modal';
const DELETE_MODAL_ID = 'st-wi-del-modal';
const MAX_BACKFILL_COMMENT_LEN = 100;
const LONG_PRESS_MS = 420;
const LONG_PRESS_MOVE_TOL = 8;
const COLLAPSE_HEIGHT_PX = 360;
const SEARCH_DEBOUNCE_MS = 150;
const PC_TWO_COL_MIN_WIDTH = 768;
const HUB_VIRTUAL_THRESHOLD = 48;
const HUB_VIRTUAL_OVERSCAN_BEHIND = 5;
const HUB_VIRTUAL_OVERSCAN_AHEAD = 8;
const HUB_FAST_SCROLL_VELOCITY_PX = 5500;
const HUB_FAST_SCROLL_SETTLE_MS = 40;
const MODAL_LIST_BATCH = 80;
const ENTRY_BATCH_SIZE = 100;

const POSITIONS = [
    { value: 0, short: '定义前', label: '角色定义之前' },
    { value: 1, short: '定义后', label: '角色定义之后' },
    { value: 5, short: '示例前', label: '示例消息之前' },
    { value: 6, short: '示例后', label: '示例消息之后' },
    { value: 2, short: '作者前', label: '作者注释之前' },
    { value: 3, short: '作者后', label: '作者注释之后' },
    { value: 4, short: '@D', label: '@D 指定聊天深度' },
    { value: 7, short: 'Outlet', label: 'Outlet 出口' },
];

const ROLES = [
    { value: 0, short: '系统', label: 'System (系统)' },
    { value: 1, short: '用户', label: 'User (用户)' },
    { value: 2, short: '角色', label: 'Assistant (角色)' },
];

const SELECTIVE_LOGICS = [
    { value: 0, label: '与任意' },
    { value: 1, label: '不含全部' },
    { value: 2, label: '不含任意' },
    { value: 3, label: '与全部' },
];

const TRI_BOOL_OPTIONS = [
    { value: 'null', label: '跟随全局' },
    { value: 'true', label: '是' },
    { value: 'false', label: '否' },
];

const BOOK_SORT_OPTIONS = [
    { id: 'name_asc', label: '名称 A → Z' },
    { id: 'name_desc', label: '名称 Z → A' },
    { id: 'active', label: '已开启优先' },
    { id: 'bound', label: '绑定角色优先' },
];

const SORT_OPTIONS = [
    { id: 'priority', label: '按优先级' },
    { id: 'custom', label: '自定义（拖拽）' },
    { id: 'title_asc', label: '标题 A → Z' },
    { id: 'title_desc', label: '标题 Z → A' },
    { id: 'length_asc', label: 'Token ↗' },
    { id: 'length_desc', label: 'Token ↘' },
    { id: 'depth_asc', label: '深度 ↗' },
    { id: 'depth_desc', label: '深度 ↘' },
    { id: 'order_asc', label: '顺序 ↗' },
    { id: 'order_desc', label: '顺序 ↘' },
    { id: 'uid_asc', label: 'UID ↗' },
    { id: 'uid_desc', label: 'UID ↘' },
    { id: 'prob_asc', label: '触发概率 ↗' },
    { id: 'prob_desc', label: '触发概率 ↘' },
];

const POS_FILTERS = [
    { id: 'all', label: '全部分类' },
    { id: 'pos_0', label: '角色定义前' },
    { id: 'pos_1', label: '角色定义后' },
    { id: 'depth_0', label: '深度 0 (@D0)' },
    { id: 'pos_4', label: '@D 全部深度' },
    { id: 'an', label: '作者注释前/后' },
    { id: 'em', label: '示例消息前/后' },
    { id: 'pos_7', label: 'Outlet 出口' },
];

let wiModCache = null;

async function getWiMod() {
    if (!wiModCache) wiModCache = await import('/scripts/world-info.js');
    return wiModCache;
}

const state = {
    host: null,
    els: null,
    layer: 'hub', // 'hub' (第一层：书库与分组) | 'editor' (第二层：条目选择 + 编辑)
    mobEdPane: 'entries', // 手机端第二层：'entries' | 'editor'
    unbindSwipe: null,

    // 第一层状态
    books: [],
    lastVisibleBooks: [],
    globalActive: new Set(),
    selfGlobalUpdateDepth: 0,
    lastClosedGlobalBooks: [], // 一键关闭全部全局世界书后的撤销记忆
    hubFilter: 'all', // all | active | bound | ungrouped | group
    hubGroupId: null,
    hubGroupColorOpen: false,
    groupGuideDismissed: false,
    bookQuery: '',
    bookView: getPrefs().wiBookView === 'list' ? 'list' : 'grid',
    hideBound: Boolean(getPrefs().wiHideBound),
    bookSort: getPrefs().wiBookSort || 'name_asc',
    bookSelectMode: false,
    selectedBooks: new Set(),
    lastSelectedBook: null,
    draggingBooks: [],
    suppressBookClickUntil: 0,

    // 第一层左侧分组多选状态
    groupSelectMode: false,
    selectedGroupIds: new Set(),
    lastSelectedGroupId: null,
    groupBatchColorOpen: false,
    draggingGroupIds: [],
    suppressGroupClickUntil: 0,

    // 分组管理弹窗状态（双模式：assign-groups 为书设组 / pick-books 为组选书）
    groupModalEl: null,
    groupModalOpen: false,
    groupModalMode: 'assign-groups',
    groupModalBooks: [],
    groupModalTargetGroupId: null,
    groupModalPickSet: new Set(),
    groupModalPickHideBound: false,
    groupModalQuery: '',
    groupModalSearchTimer: 0,
    groupModalPickerBooks: [],
    groupModalRenderedCount: 0,
    groupModalChanges: new Map(), // groupId -> 'add' | 'remove'

    // 跨书复制/移动条目弹窗状态
    transferModalEl: null,
    transferModalOpen: false,
    transferMode: 'copy', // 'copy' | 'move'
    transferUids: [],
    transferQuery: '',
    transferSearchTimer: 0,
    transferCandidateBooks: [],
    transferRenderedCount: 0,
    transferTargetBook: '',
    transferBusy: false,

    // 应用当前排序为 Order 弹窗状态
    applyOrderModalEl: null,
    applyOrderModalOpen: false,
    applyOrderStart: 100,
    applyOrderStep: 1,
    applyOrderAsc: false,

    // 世界书删除确认与进度弹窗（复用批量删卡弹窗的布局与进度文案）
    delModalEl: null,
    delModalOpen: false,
    delModalBusy: false,
    delModalBooks: [],

    // 第二层状态
    selectedBook: '',
    bookData: null,
    loadingBook: false,
    savingSelfBook: '',
    entryQuery: '',
    entryFilter: 'all', // all | enabled | constant | keyword | vectorized | disabled
    posFilter: 'all',
    collapsedGroups: new Set(),
    selectedUid: null,
    contentExpanded: false,
    tokenCalcSeq: 0,
    tokenCalcTimer: 0,
    saveStatus: 'saved',
    saveTimer: 0,
    entrySelectMode: false,
    selectedEntryUids: new Set(),
    lastSelectedEntryUid: null,
    entryBatchPosOpen: false,
    entryDragCleanup: null,
    suppressEntryClickUntil: 0,
    entryMeasureRaf: 0,
    entryMeasuredContentH: 0,
    entryListKeyCleanup: null,

    // 悬浮操作菜单状态
    popMenu: null,
    popOutsideHandler: null,

    // 生命周期与回调
    editorResizeObserver: null,
    bookSearchTimer: 0,
    entrySearchTimer: 0,
    unsubSyncStore: null,
    unsubPrefs: null,
    escHandler: null,
    winDragEndHandler: null,
    onOpenLegacy: null,
    onClose: null,
    onOpenBatchImport: null,
    onBindEmbeddedWorlds: null,
    onOpenCharDetail: null,
};

const hubVgrid = {
    active: false,
    books: [],
    boundMap: null,
    bookGroupsMap: null,
    special: null,
    view: 'grid',
    metaLines: 2,
    cols: 1,
    totalRows: 0,
    rowStride: 108,
    layoutKey: '',
    renderSeq: 0,
    lastRenderedSeq: -1,
    lastStartIdx: 0,
    lastEndIdx: 0,
    scrollDir: 1,
    lastScrollTop: 0,
    lastScrollAt: 0,
    isFastScrolling: false,
    fastScrollIdleTimer: 0,
    strideCache: new Map(),
    tpl: null,
    resizeObs: null,
    relayoutRaf: 0,
};

const entryPager = {
    active: false,
    grouped: false,
    sortId: 'priority',
    isCustomSort: false,
    flatItems: [],
    flatRendered: 0,
    groups: [],
    groupCursor: 0,
    itemCursor: 0,
    tpl: null,
};

function log(...args) {
    console.log('%c[BetterTavern UI / 世界书]', 'color:#4f8cff', ...args);
}

function toast(type, msg) {
    try {
        globalThis.toastr?.[type]?.(msg);
    } catch {
        /* 忽略 */
    }
}

/* ------------------------------------------------------------------ */
/* 通用辅助：长按手势 / 拖拽幽灵 / 弹窗确认                             */
/* ------------------------------------------------------------------ */

function createDragGhost(text) {
    const ghost = document.createElement('div');
    ghost.className = 'st-drag-ghost';
    ghost.textContent = text;
    document.body.appendChild(ghost);
    window.setTimeout(() => ghost.remove(), 0);
    return ghost;
}

function bindLongPress(container, { selector, ignoreSelector = 'button, input, a, label, select', onTrigger }) {
    let timer = 0;
    let pointerId = null;
    let startX = 0;
    let startY = 0;
    let activeTarget = null;
    let lastTriggeredAt = 0;

    const cancel = () => {
        if (timer) {
            window.clearTimeout(timer);
            timer = 0;
        }
        pointerId = null;
        activeTarget = null;
    };

    container.addEventListener('pointerdown', event => {
        if (event.pointerType === 'mouse' && event.button !== 0) return;
        if (ignoreSelector && event.target.closest(ignoreSelector)) return;
        const item = event.target.closest(selector);
        if (!item) return;

        cancel();
        pointerId = event.pointerId;
        startX = event.clientX;
        startY = event.clientY;
        activeTarget = item;
        timer = window.setTimeout(() => {
            const target = activeTarget;
            cancel();
            if (!target || !target.isConnected) return;
            lastTriggeredAt = Date.now();
            try {
                navigator.vibrate?.(16);
            } catch {
                /* 忽略 */
            }
            onTrigger(target);
        }, LONG_PRESS_MS);
    });

    container.addEventListener(
        'pointermove',
        event => {
            if (!timer || event.pointerId !== pointerId) return;
            if (Math.hypot(event.clientX - startX, event.clientY - startY) > LONG_PRESS_MOVE_TOL) {
                cancel();
            }
        },
        { passive: true },
    );

    container.addEventListener('pointerup', cancel);
    container.addEventListener('pointercancel', cancel);
    container.addEventListener('dragstart', cancel);

    container.addEventListener('contextmenu', event => {
        if (Date.now() - lastTriggeredAt < 700) {
            event.preventDefault();
        }
    });
}

async function askConfirm(message, okLabel = '确定') {
    const ctx = getCtx();
    if (typeof ctx?.callGenericPopup === 'function' && ctx.POPUP_TYPE) {
        return Boolean(
            await ctx.callGenericPopup(esc(message), ctx.POPUP_TYPE.CONFIRM, '', {
                okButton: okLabel,
                cancelButton: '取消',
            }),
        );
    }
    return window.confirm(message);
}

async function askPrompt(message, defaultValue = '', okLabel = '确定') {
    const ctx = getCtx();
    if (typeof ctx?.callGenericPopup === 'function' && ctx.POPUP_TYPE) {
        const res = await ctx.callGenericPopup(esc(message), ctx.POPUP_TYPE.INPUT, defaultValue, {
            okButton: okLabel,
            cancelButton: '取消',
        });
        return typeof res === 'string' ? res.trim() : '';
    }
    return String(window.prompt(message, defaultValue) ?? '').trim();
}

/* ------------------------------------------------------------------ */
/* 数据查询、分类与排序                                                 */
/* ------------------------------------------------------------------ */

function entryDisplayName(entry) {
    const c = String(entry?.comment ?? '').trim();
    if (c) return c;
    const keys = Array.isArray(entry?.key) ? entry.key.filter(Boolean) : [];
    if (keys.length) return keys.join(' / ');
    return `条目 #${entry?.uid ?? 0}`;
}

function roleShort(role) {
    return ROLES.find(r => r.value === Number(role ?? 0))?.short ?? '系统';
}

function posShortLabel(entry) {
    const pos = Number(entry?.position ?? 0);
    if (pos === 4) return `@D${entryNum(entry?.depth, 4)}·${roleShort(entry?.role)}`;
    if (pos === 7) {
        const outlet = String(entry?.outletName ?? '').trim();
        return outlet ? `Outlet·${outlet.slice(0, 12)}` : 'Outlet';
    }
    return POSITIONS.find(p => p.value === pos)?.short ?? '定义前';
}

function entryNum(val, fallback) {
    if (val === null || val === undefined || val === '') return fallback;
    const n = Number(val);
    return Number.isFinite(n) ? n : fallback;
}

function entryDisplayIndex(entry) {
    return entryNum(entry?.displayIndex, entryNum(entry?.uid, 0));
}

function getMaxDisplayIndex(entriesObj) {
    let max = -1;
    for (const e of Object.values(entriesObj ?? {})) {
        if (!e || typeof e !== 'object') continue;
        const idx = entryDisplayIndex(e);
        if (idx > max) max = idx;
    }
    return max;
}

function entryStrategy(entry) {
    if (entry?.constant) return 'constant';
    if (entry?.vectorized) return 'vectorized';
    return 'normal';
}

function entryStrategyMeta(entry) {
    const st = entryStrategy(entry);
    if (st === 'constant') return { id: 'constant', lampClass: 'is-blue', label: '蓝灯 · 常驻' };
    if (st === 'vectorized') return { id: 'vectorized', lampClass: 'is-purple', label: '紫灯 · 向量化' };
    return { id: 'normal', lampClass: 'is-green', label: '绿灯 · 关键词' };
}

function syncOriginalEntryField(data, uid, field, value) {
    if (!data?.originalData || !Array.isArray(data.originalData.entries)) return;
    const setKey = (k, v) => {
        if (typeof wiModCache?.setWIOriginalDataValue === 'function') {
            wiModCache.setWIOriginalDataValue(data, uid, k, v);
            return;
        }
        const orig = data.originalData.entries.find(x => x && x.uid == uid);
        if (!orig) return;
        const parts = String(k).split('.');
        let cur = orig;
        for (let i = 0; i < parts.length - 1; i++) {
            if (!cur[parts[i]] || typeof cur[parts[i]] !== 'object') cur[parts[i]] = {};
            cur = cur[parts[i]];
        }
        cur[parts[parts.length - 1]] = v;
    };
    if (field === 'disable') {
        setKey('enabled', !Boolean(value));
        return;
    }
    if (field === 'position') {
        setKey('position', Number(value) === 0 ? 'before_char' : 'after_char');
        setKey('extensions.position', Number(value));
        return;
    }
    const map = {
        displayIndex: 'extensions.display_index',
        order: 'insertion_order',
        comment: 'comment',
        content: 'content',
        constant: 'constant',
        vectorized: 'extensions.vectorized',
        role: 'extensions.role',
        depth: 'extensions.depth',
        probability: 'extensions.probability',
        key: 'keys',
        keysecondary: 'secondary_keys',
        selective: 'selective',
        selectiveLogic: 'selectiveLogic',
        group: 'extensions.group',
        groupOverride: 'extensions.group_override',
        groupWeight: 'extensions.group_weight',
        outletName: 'extensions.outlet_name',
        sticky: 'extensions.sticky',
        cooldown: 'extensions.cooldown',
        delay: 'extensions.delay',
        scanDepth: 'extensions.scan_depth',
        caseSensitive: 'extensions.case_sensitive',
        matchWholeWords: 'extensions.match_whole_words',
        useGroupScoring: 'extensions.use_group_scoring',
        excludeRecursion: 'extensions.exclude_recursion',
        preventRecursion: 'extensions.prevent_recursion',
        delayUntilRecursion: 'extensions.delay_until_recursion',
        ignoreBudget: 'extensions.ignore_budget',
    };
    const mapped = map[field] ?? wiModCache?.originalWIDataKeyMap?.[field];
    if (mapped) setKey(mapped, value);
}

function deleteOriginalEntry(data, uid) {
    if (!data?.originalData || !Array.isArray(data.originalData.entries)) return;
    if (typeof wiModCache?.deleteWIOriginalDataValue === 'function') {
        wiModCache.deleteWIOriginalDataValue(data, uid);
        return;
    }
    const idx = data.originalData.entries.findIndex(x => x && x.uid == uid);
    if (idx >= 0) data.originalData.entries.splice(idx, 1);
}

function setEntryStrategy(data, entry, strategy) {
    if (!entry) return;
    if (strategy === 'constant') {
        entry.constant = true;
        entry.vectorized = false;
    } else if (strategy === 'vectorized') {
        entry.constant = false;
        entry.vectorized = true;
    } else {
        entry.constant = false;
        entry.vectorized = false;
    }
    syncOriginalEntryField(data, entry.uid, 'constant', entry.constant);
    syncOriginalEntryField(data, entry.uid, 'vectorized', entry.vectorized);
}

function entryGroupInfo(entry) {
    const pos = Number(entry?.position ?? 0);
    if (pos === 0) return { key: 'pos_0', label: '角色定义前', rank: 10 };
    if (pos === 1) return { key: 'pos_1', label: '角色定义后', rank: 20 };
    if (pos === 5) return { key: 'pos_5', label: '示例消息前', rank: 30 };
    if (pos === 6) return { key: 'pos_6', label: '示例消息后', rank: 35 };
    if (pos === 2) return { key: 'pos_2', label: '作者注释前', rank: 40 };
    if (pos === 3) return { key: 'pos_3', label: '作者注释后', rank: 45 };
    if (pos === 4) return { key: 'pos_4', label: '@D 指定深度', rank: 500 };
    if (pos === 7) return { key: 'pos_7', label: 'Outlet 出口', rank: 900 };
    return { key: `pos_${pos}`, label: `位置 ${pos}`, rank: 950 };
}

function matchesPosFilter(entry, filterId) {
    if (!filterId || filterId === 'all') return true;
    const pos = Number(entry?.position ?? 0);
    if (filterId === 'pos_0') return pos === 0;
    if (filterId === 'pos_1') return pos === 1;
    if (filterId === 'pos_4') return pos === 4;
    if (filterId === 'pos_7') return pos === 7;
    if (filterId === 'depth_0') return pos === 4 && entryNum(entry?.depth, 4) === 0;
    if (filterId === 'an') return pos === 2 || pos === 3;
    if (filterId === 'em') return pos === 5 || pos === 6;
    return true;
}

/**
 * 与 SillyTavern 原生 sortWorldInfoEntries 保持 1:1 语义一致：
 *   - 排序本身绝不混入位置分组 rank（分组与排序完全解耦）；
 *   - 除 UID 排序外，所有排序均以 Order 降序 → UID 升序作为次级/三级兜底；
 *   - 任何排序操作均不改写 entry.order。
 */
function sortEntries(entries, sortId = 'priority') {
    const arr = [...entries];
    const byOrderDesc = (a, b) => entryNum(b.order, 100) - entryNum(a.order, 100);
    const byOrderAsc = (a, b) => entryNum(a.order, 100) - entryNum(b.order, 100);
    const byUidAsc = (a, b) => entryNum(a.uid, 0) - entryNum(b.uid, 0);
    const tieBreak = (a, b) => byOrderDesc(a, b) || byUidAsc(a, b);
    const byTitleAsc = (a, b) => zhCollator.compare(String(a.comment ?? ''), String(b.comment ?? ''));
    const byLenAsc = (a, b) => String(a.content ?? '').length - String(b.content ?? '').length;
    const byDepthAsc = (a, b) => entryNum(a.depth, 4) - entryNum(b.depth, 4);
    const byProbAsc = (a, b) => entryNum(a.probability, 100) - entryNum(b.probability, 100);
    const byDisplayIdxAsc = (a, b) => entryDisplayIndex(a) - entryDisplayIndex(b);
    const priorityRank = e => (e.disable ? 2 : e.constant ? 0 : 1);

    switch (sortId) {
        case 'custom':
            arr.sort((a, b) => byDisplayIdxAsc(a, b) || tieBreak(a, b));
            break;
        case 'title_asc':
            arr.sort((a, b) => byTitleAsc(a, b) || tieBreak(a, b));
            break;
        case 'title_desc':
            arr.sort((a, b) => -byTitleAsc(a, b) || tieBreak(a, b));
            break;
        case 'length_asc':
            arr.sort((a, b) => byLenAsc(a, b) || tieBreak(a, b));
            break;
        case 'length_desc':
            arr.sort((a, b) => -byLenAsc(a, b) || tieBreak(a, b));
            break;
        case 'depth_asc':
            arr.sort((a, b) => byDepthAsc(a, b) || tieBreak(a, b));
            break;
        case 'depth_desc':
            arr.sort((a, b) => -byDepthAsc(a, b) || tieBreak(a, b));
            break;
        case 'order_asc':
            arr.sort((a, b) => byOrderAsc(a, b) || byUidAsc(a, b));
            break;
        case 'order_desc':
            arr.sort((a, b) => -byOrderAsc(a, b) || byUidAsc(a, b));
            break;
        case 'uid_asc':
            arr.sort(byUidAsc);
            break;
        case 'uid_desc':
            arr.sort((a, b) => -byUidAsc(a, b));
            break;
        case 'prob_asc':
            arr.sort((a, b) => byProbAsc(a, b) || tieBreak(a, b));
            break;
        case 'prob_desc':
            arr.sort((a, b) => -byProbAsc(a, b) || tieBreak(a, b));
            break;
        case 'priority':
        default:
            arr.sort((a, b) => (priorityRank(a) - priorityRank(b)) || tieBreak(a, b));
            break;
    }
    return arr;
}

function getAllEntriesInViewOrder(sortId = getPrefs().wiSort, grouped = Boolean(getPrefs().wiGroupByPos)) {
    const sorted = sortEntries(getEntriesArray(), sortId);
    if (!grouped) return sorted;
    const groupMap = new Map();
    for (const entry of sorted) {
        const g = entryGroupInfo(entry);
        if (!groupMap.has(g.key)) groupMap.set(g.key, { ...g, items: [] });
        groupMap.get(g.key).items.push(entry);
    }
    const groups = [...groupMap.values()].sort((a, b) => a.rank - b.rank);
    const out = [];
    for (const g of groups) {
        for (const item of g.items) out.push(item);
    }
    return out;
}

function getEntriesArray() {
    const raw = state.bookData?.entries;
    if (!raw || typeof raw !== 'object') return [];
    return Object.values(raw);
}

let boundCharsCache = null;

function invalidateBoundCharsCache() {
    boundCharsCache = null;
}

function getBoundCharsMap() {
    const chars = getCtx()?.characters ?? [];
    const charLore = Array.isArray(wiModCache?.world_info?.charLore) ? wiModCache.world_info.charLore : [];

    if (
        boundCharsCache &&
        boundCharsCache.charsRef === chars &&
        boundCharsCache.charsLen === chars.length &&
        boundCharsCache.charLoreRef === charLore &&
        boundCharsCache.charLoreLen === charLore.length
    ) {
        return boundCharsCache.map;
    }

    const map = new Map();
    const seenByBook = new Map();
    const charLoreByBase = new Map();
    for (let i = 0; i < charLore.length; i++) {
        const e = charLore[i];
        if (e?.name && Array.isArray(e.extraBooks) && e.extraBooks.length > 0) {
            charLoreByBase.set(e.name, e.extraBooks);
        }
    }

    const push = (bookName, info, isAux) => {
        if (!bookName) return;
        let list = map.get(bookName);
        let seen = seenByBook.get(bookName);
        if (!list) {
            list = [];
            seen = new Map();
            map.set(bookName, list);
            seenByBook.set(bookName, seen);
        }
        const prev = seen.get(info.idx);
        if (!prev) {
            const entry = { idx: info.idx, ch: info.ch, name: info.name, isAux };
            seen.set(info.idx, entry);
            list.push(entry);
        } else if (!isAux && prev.isAux) {
            prev.isAux = false;
        }
    };

    for (let i = 0; i < chars.length; i++) {
        const ch = chars[i];
        if (!ch) continue;
        const info = {
            idx: i,
            ch,
            name: ch.name ?? '未命名',
        };
        const w = ch?.data?.extensions?.world || ch?.extensions?.world;
        if (w) push(w, info, false);

        if (charLoreByBase.size > 0) {
            const rawAvatar = String(ch.avatar ?? '');
            const base = rawAvatar.replace(/\.[^.]+$/, '');
            const extra = (base && charLoreByBase.get(base)) || (rawAvatar && charLoreByBase.get(rawAvatar));
            if (extra) {
                for (let j = 0; j < extra.length; j++) {
                    push(extra[j], info, true);
                }
            }
        }
    }

    boundCharsCache = {
        charsRef: chars,
        charsLen: chars.length,
        charLoreRef: charLore,
        charLoreLen: charLore.length,
        map,
    };
    return map;
}

function buildBookToGroupsMap(groups = getWorldInfoGroups()) {
    const map = new Map();
    for (let i = 0; i < groups.length; i++) {
        const g = groups[i];
        const books = Array.isArray(g?.books) ? g.books : [];
        for (let j = 0; j < books.length; j++) {
            const b = books[j];
            let list = map.get(b);
            if (!list) {
                list = [];
                map.set(b, list);
            }
            list.push(g);
        }
    }
    return map;
}

function getSpecialBookBindings() {
    const ctx = getCtx();
    return {
        chatBook: String(ctx?.chatMetadata?.world_info ?? '').trim(),
        personaBook: String(ctx?.powerUserSettings?.persona_description_lorebook ?? '').trim(),
    };
}

function parseKeywords(str) {
    return String(str ?? '')
        .split(/[,，\n]+/)
        .map(s => s.trim())
        .filter(Boolean);
}

let tokenizerModPromise = null;

function defaultContentExpanded() {
    return Boolean(getPrefs().wiExpandContentByDefault);
}

function approxTokens(text) {
    const s = String(text ?? '');
    if (!s) return 0;
    let cjk = 0;
    let other = 0;
    for (const ch of s) {
        const code = ch.charCodeAt(0);
        if (code > 127) {
            cjk += 1;
        } else if (code > 32) {
            other += 1;
        }
    }
    if (cjk === 0 && other === 0) return 0;
    return Math.max(1, Math.round(cjk * (2 / 3) + other * 0.28));
}

async function resolveNativeTokenCounter() {
    const ctx = getCtx();
    if (typeof ctx?.getTokenCountAsync === 'function') {
        return ctx.getTokenCountAsync;
    }
    if (!tokenizerModPromise) {
        tokenizerModPromise = import('/scripts/tokenizers.js').catch(() => null);
    }
    const mod = await tokenizerModPromise;
    return typeof mod?.getTokenCountAsync === 'function' ? mod.getTokenCountAsync : null;
}

function cancelTokenCalibration() {
    if (state.tokenCalcTimer) {
        window.clearTimeout(state.tokenCalcTimer);
        state.tokenCalcTimer = 0;
    }
    state.tokenCalcSeq += 1;
}

function scheduleTokenCalibration(uid, text, { immediate = false } = {}) {
    cancelTokenCalibration();
    const s = String(text ?? '');
    if (uid === null || uid === undefined || !s.trim()) return;
    // 超大条目跳过远程/同步分词调用，避免拖慢界面
    if (s.length > 180000) return;

    const seq = state.tokenCalcSeq;
    const bookName = state.selectedBook;

    const run = async () => {
        if (seq !== state.tokenCalcSeq || state.selectedUid !== uid || state.selectedBook !== bookName) return;
        try {
            const counter = await resolveNativeTokenCounter();
            if (!counter) return;
            const exact = await Promise.race([
                Promise.resolve().then(() => counter(s)),
                new Promise(resolve => window.setTimeout(() => resolve(null), 3500)),
            ]);
            if (seq !== state.tokenCalcSeq || state.selectedUid !== uid || state.selectedBook !== bookName) return;
            const curEntry = state.bookData?.entries?.[uid];
            if (!curEntry || String(curEntry.content ?? '') !== s) return;
            if (typeof exact === 'number' && Number.isFinite(exact) && exact >= 0) {
                const count = Math.round(exact);
                const statEl = state.els?.editor?.querySelector('.st-wi-content-stat');
                if (statEl) {
                    statEl.textContent = `${s.length} 字 · ${count} Tokens`;
                }
                const expandSpan = state.els?.editor?.querySelector('.st-wi-expand-pill span');
                if (expandSpan) {
                    expandSpan.textContent = `展开全文（共 ${s.length} 字 · ${count} Tokens）`;
                }
            }
        } catch {
            /* 原生分词器不可用或异常时静默保留本地估算 */
        }
    };

    if (immediate) {
        void run();
    } else {
        state.tokenCalcTimer = window.setTimeout(() => {
            state.tokenCalcTimer = 0;
            void run();
        }, 600);
    }
}

function getExistingBooksInGroup(group, bookSet = new Set(state.books)) {
    if (!group) return [];
    return group.books.filter(b => bookSet.has(b));
}

function getGroupActiveStats(group, bookSet = new Set(state.books)) {
    const existing = getExistingBooksInGroup(group, bookSet);
    let activeCount = 0;
    for (const b of existing) {
        if (state.globalActive.has(b)) activeCount += 1;
    }
    const total = existing.length;
    const status =
        total === 0
            ? 'empty'
            : activeCount === 0
              ? 'off'
              : activeCount === total
                ? 'all'
                : 'partial';
    return { existing, activeCount, total, status };
}

function getVisibleHubBooks({ ignoreHideBound = false, boundMap = getBoundCharsMap(), groups = getWorldInfoGroups(), bookGroupsMap = null } = {}) {
    const groupedSet = new Set();
    for (const g of groups) {
        for (const b of g.books) groupedSet.add(b);
    }
    const groupsLookup = bookGroupsMap || buildBookToGroupsMap(groups);

    const activeGroup = state.hubFilter === 'group' ? getWorldInfoGroupById(state.hubGroupId) : null;
    if (state.hubFilter === 'group' && !activeGroup) {
        state.hubFilter = 'all';
        state.hubGroupId = null;
    }

    const activeGroupSet = activeGroup ? new Set(activeGroup.books) : null;
    const shouldHideBound = !ignoreHideBound && state.hideBound && state.hubFilter !== 'bound';
    const q = state.bookQuery.trim().toLowerCase();
    const list = [];
    let hiddenBoundCount = 0;

    for (let i = 0; i < state.books.length; i++) {
        const name = state.books[i];
        if (state.hubFilter === 'active' && !state.globalActive.has(name)) continue;
        const boundChars = boundMap.get(name);
        const isBound = Boolean(boundChars && boundChars.length > 0);
        if (state.hubFilter === 'bound' && !isBound) continue;
        if (state.hubFilter === 'ungrouped' && groupedSet.has(name)) continue;
        if (activeGroupSet && !activeGroupSet.has(name)) continue;
        if (q) {
            const gNames = (groupsLookup.get(name) ?? []).map(g => g.name);
            const cNames = (boundChars ?? []).map(c => c.name);
            const hay = [name, ...gNames, ...cNames].join('\n').toLowerCase();
            if (!hay.includes(q)) continue;
        }
        if (shouldHideBound && isBound) {
            hiddenBoundCount += 1;
            continue;
        }
        list.push(name);
    }

    const byNameAsc = (a, b) => zhCollator.compare(a, b);
    switch (state.bookSort) {
        case 'active':
            list.sort(
                (a, b) =>
                    Number(state.globalActive.has(b)) - Number(state.globalActive.has(a)) ||
                    byNameAsc(a, b),
            );
            break;
        case 'name_desc':
            list.sort((a, b) => zhCollator.compare(b, a));
            break;
        case 'bound':
            list.sort(
                (a, b) =>
                    (boundMap.get(b)?.length ?? 0) - (boundMap.get(a)?.length ?? 0) ||
                    Number(state.globalActive.has(b)) - Number(state.globalActive.has(a)) ||
                    byNameAsc(a, b),
            );
            break;
        case 'name_asc':
        default:
            list.sort(byNameAsc);
            break;
    }

    list.hiddenBoundCount = hiddenBoundCount;
    return list;
}

function getVisibleSortedEntries() {
    const all = getEntriesArray();
    const q = state.entryQuery.trim().toLowerCase();
    const filtered = all.filter(e => {
        if (state.entryFilter === 'enabled' && e.disable) return false;
        if (state.entryFilter === 'disabled' && !e.disable) return false;
        if (state.entryFilter === 'constant' && (e.disable || entryStrategy(e) !== 'constant')) return false;
        if (state.entryFilter === 'keyword' && (e.disable || entryStrategy(e) !== 'normal')) return false;
        if (state.entryFilter === 'vectorized' && (e.disable || entryStrategy(e) !== 'vectorized')) return false;
        if (!matchesPosFilter(e, state.posFilter)) return false;
        if (q) {
            const hay = [
                e.comment,
                ...(e.key ?? []),
                ...(e.keysecondary ?? []),
                e.content,
                e.group,
                e.outletName,
                String(e.uid ?? ''),
            ]
                .filter(Boolean)
                .join('\n')
                .toLowerCase();
            if (!hay.includes(q)) return false;
        }
        return true;
    });
    return sortEntries(filtered, getPrefs().wiSort);
}

/* ------------------------------------------------------------------ */
/* 酒馆世界书同步读写 + 批量全局开关（兼容 ST 与 TT Panel Runtime）       */
/* ------------------------------------------------------------------ */

async function syncBookList() {
    invalidateBoundCharsCache();
    try {
        const mod = await getWiMod();
        state.books = Array.isArray(mod.world_names) ? [...mod.world_names] : [];
        state.globalActive = new Set(Array.isArray(mod.selected_world_info) ? mod.selected_world_info : []);
    } catch {
        state.books = [...(getCtx()?.getWorldInfoNames?.() ?? [])];
        state.globalActive = new Set();
    }

    // 清理失效的多选书名
    const valid = new Set(state.books);
    for (const b of [...state.selectedBooks]) {
        if (!valid.has(b)) state.selectedBooks.delete(b);
    }
}

/**
 * 同步酒馆原生 #world_info（含 Select2 视图）与 selected_world_info 保持 100% 一致
 * （供打开原生「世界书全局设置」面板时调用，不改动任何已启用项，仅校准视觉显示）
 */
export async function syncNativeWorldInfoSelectUI() {
    try {
        const mod = await getWiMod();
        const select = document.getElementById('world_info');
        if (!(select instanceof HTMLSelectElement)) return;
        const worldNames = Array.isArray(mod.world_names) ? mod.world_names : [];
        const activeSet = new Set(Array.isArray(mod.selected_world_info) ? mod.selected_world_info : []);
        const selectedVals = [];
        for (const opt of select.options) {
            if (opt.value === '') continue;
            const idx = Number(opt.value);
            const nameByIdx = Number.isInteger(idx) && idx >= 0 && idx < worldNames.length ? worldNames[idx] : null;
            const resolvedName = nameByIdx ?? opt.text;
            const on = activeSet.has(resolvedName);
            opt.selected = on;
            if (on) selectedVals.push(opt.value);
        }
        if (typeof window.jQuery === 'function') {
            window.jQuery(select).val(selectedVals).trigger('change.select2');
        }
    } catch {
        /* 忽略 */
    }
}

/**
 * 批量设置若干世界书的全局启用状态（精准按 world_names 索引写入原生 #world_info，
 * 单次 jQuery change 同步 Select2 + selected_world_info + settings.json 落盘，零双源分叉）
 */
async function setGlobalBooks(bookNames, enabled, { silentToast = false } = {}) {
    const validSet = new Set(state.books);
    const targets = [...new Set((bookNames ?? []).filter(b => validSet.has(b)))];
    if (targets.length === 0) return 0;

    const toChange = targets.filter(b => state.globalActive.has(b) !== Boolean(enabled));
    if (toChange.length === 0) {
        if (!silentToast) {
            toast('info', enabled ? '所选世界书均已处于全局开启状态' : '所选世界书均已关闭');
        }
        return 0;
    }

    const nextActive = new Set(state.globalActive);
    for (const b of toChange) {
        if (enabled) nextActive.add(b);
        else nextActive.delete(b);
    }

    let mod = null;
    try {
        mod = await getWiMod();
    } catch {
        mod = null;
    }

    let select = document.getElementById('world_info');
    let hydratedTemp = false;
    const wiPanel = document.getElementById('WorldInfo');
    const slotId = wiPanel?.dataset?.ttRuntimeSlotId || 'panel:WorldInfo';
    const runtimeMgr = globalThis.__TAURITAVERN_PANEL_RUNTIME__;

    // TauriTavern aggressive Panel Runtime 下 #wi-holder 休眠时临时解挂以同步写入原生下拉框
    if (!(select instanceof HTMLSelectElement) && runtimeMgr && slotId) {
        try {
            runtimeMgr.setVisible?.(slotId, true);
            runtimeMgr.reconcile?.();
            select = document.getElementById('world_info');
            hydratedTemp = true;
        } catch {
            /* 忽略 */
        }
    }

    let selectedVals = [];
    // 优先走 jQuery .val().trigger('change')：一次事件同时刷新 Select2 胶囊 UI、
    // 触发原生 onWorldInfoChange('__notSlashCommand__') 更新 selected_world_info 并持久化保存。
    // 包裹 selfGlobalUpdateDepth，避免自己广播的 WORLDINFO_SETTINGS_UPDATED 触发重复 syncBookList + 双重全量重绘。
    state.selfGlobalUpdateDepth += 1;
    try {
        if (select instanceof HTMLSelectElement) {
            let worldNames = Array.isArray(mod?.world_names) ? mod.world_names : state.books;
            const validOptCount = [...select.options].filter(o => o.value !== '').length;
            const optNameSet = new Set(
                [...select.options]
                    .filter(o => o.value !== '')
                    .map(o => {
                        const idx = Number(o.value);
                        return Number.isInteger(idx) && idx >= 0 && idx < worldNames.length ? worldNames[idx] : o.text;
                    }),
            );
            if (validOptCount === 0 || toChange.some(b => !optNameSet.has(b))) {
                try {
                    await mod?.updateWorldInfoList?.();
                    worldNames = Array.isArray(mod?.world_names) ? mod.world_names : state.books;
                } catch {
                    /* 忽略 */
                }
            }

            selectedVals = [];
            for (const opt of select.options) {
                if (opt.value === '') continue;
                const idx = Number(opt.value);
                const nameByIdx = Number.isInteger(idx) && idx >= 0 && idx < worldNames.length ? worldNames[idx] : null;
                const resolvedName = nameByIdx ?? opt.text;
                const shouldSelect = nextActive.has(resolvedName);
                opt.selected = shouldSelect;
                if (shouldSelect) selectedVals.push(opt.value);
            }

            if (typeof window.jQuery === 'function') {
                window.jQuery(select).val(selectedVals).trigger('change');
            } else {
                select.dispatchEvent(new Event('change', { bubbles: true }));
            }
        }

        // 校验原生模块 selected_world_info 是否已同步成功；极端情况下（如节点缺失）通过原生 API 兜底写入
        try {
            const syncedArr = Array.isArray(mod?.selected_world_info) ? mod.selected_world_info : null;
            const isMatched =
                syncedArr !== null &&
                syncedArr.length === nextActive.size &&
                syncedArr.every(b => nextActive.has(b));
            if (!isMatched && typeof mod?.updateWorldInfoSettings === 'function') {
                mod.updateWorldInfoSettings({}, [...nextActive]);
                if (select instanceof HTMLSelectElement && typeof window.jQuery === 'function') {
                    window.jQuery(select).val(selectedVals).trigger('change.select2');
                }
            }
            if (Array.isArray(mod?.selected_world_info)) {
                state.globalActive = new Set(mod.selected_world_info);
            } else {
                state.globalActive = nextActive;
            }
        } catch {
            state.globalActive = nextActive;
        }
    } finally {
        state.selfGlobalUpdateDepth = Math.max(0, state.selfGlobalUpdateDepth - 1);
    }

    if (hydratedTemp && runtimeMgr && slotId && !wiPanel?.classList.contains('openDrawer')) {
        try {
            runtimeMgr.setVisible?.(slotId, false);
        } catch {
            /* 忽略 */
        }
    }

    if (enabled && state.globalActive.size > 0) {
        state.lastClosedGlobalBooks = [];
    }

    if (state.layer === 'hub') {
        if (state.hubFilter !== 'active' && state.bookSort !== 'active') {
            syncHubGlobalActiveUi(toChange);
        } else {
            renderHub({ preserveScroll: true });
        }
    } else {
        renderEditorBanner();
    }
    return toChange.length;
}

async function toggleGlobalBook(bookName) {
    const next = !state.globalActive.has(bookName);
    await setGlobalBooks([bookName], next, { silentToast: true });
}

async function toggleGroupGlobal(groupId, forceState = null) {
    const group = getWorldInfoGroupById(groupId);
    if (!group) return;
    const stats = getGroupActiveStats(group);
    if (stats.total === 0) {
        toast('info', `分组「${group.name}」里还没有世界书`);
        return;
    }
    const targetEnabled = forceState !== null ? Boolean(forceState) : stats.status !== 'all';
    const changed = await setGlobalBooks(stats.existing, targetEnabled, { silentToast: true });
    if (changed > 0) {
        toast(
            'success',
            targetEnabled
                ? `已开启分组「${group.name}」（新开启 ${changed} 本，共 ${stats.total} 本）`
                : `已关闭分组「${group.name}」（关闭 ${changed} 本）`,
        );
    } else {
        toast('info', targetEnabled ? `分组「${group.name}」已全部开启` : `分组「${group.name}」已全部关闭`);
    }
}

async function closeAllGlobalBooks() {
    const active = [...state.globalActive].filter(b => state.books.includes(b));
    if (active.length === 0) return;
    state.lastClosedGlobalBooks = [...active];
    await setGlobalBooks(active, false, { silentToast: true });
    toast('info', `已关闭全部 ${active.length} 本全局世界书（可点击「撤销关闭」恢复）`);
    renderActiveStrip();
}

async function undoCloseAllGlobalBooks() {
    const prev = [...state.lastClosedGlobalBooks];
    if (prev.length === 0) return;
    state.lastClosedGlobalBooks = [];
    const changed = await setGlobalBooks(prev, true, { silentToast: true });
    toast('success', `已恢复 ${changed} 本全局世界书`);
}

/* ------------------------------------------------------------------ */
/* 层级切换：第一层（书库） ↔ 第二层（条目选择 + 编辑）                   */
/* ------------------------------------------------------------------ */

function syncLayerDom() {
    const studio = state.els?.studio;
    if (!studio) return;
    studio.dataset.layer = state.layer;
    studio.dataset.mobEdPane = state.mobEdPane;
    renderEditorMobBar();
    if (state.layer === 'editor' && state.mobEdPane === 'editor') {
        requestAnimationFrame(() => syncContentBoxHeight());
    }
}

function setMobEdPane(pane) {
    closeWiPopMenu();
    state.mobEdPane = pane === 'editor' ? 'editor' : 'entries';
    syncLayerDom();
}

function setMobileGroupDrawerOpen(open) {
    if (open) closeWiPopMenu();
    state.els?.studio?.classList.toggle('is-gside-open', !!open);
}

async function returnToHub() {
    closeWiPopMenu();
    cancelTokenCalibration();
    cancelEntryHeightCalibration();
    closeTransferModal();
    closeApplyOrderModal();
    closeDeleteModal();
    cancelActiveEntryDrag();
    if (state.saveTimer) await flushSave();
    exitEntrySelectMode(false);
    state.layer = 'hub';
    setMobileGroupDrawerOpen(false);
    syncLayerDom();
    renderHub({ preserveScroll: true });
}

async function openBookEditor(name) {
    if (!name) return;
    closeWiPopMenu();
    cancelTokenCalibration();
    cancelEntryHeightCalibration();
    closeTransferModal();
    closeApplyOrderModal();
    closeDeleteModal();
    cancelActiveEntryDrag();
    if (state.saveTimer) await flushSave();

    state.layer = 'editor';
    state.mobEdPane = 'entries';
    setMobileGroupDrawerOpen(false);
    exitEntrySelectMode(false);

    state.selectedBook = name;
    state.bookData = null;
    state.selectedUid = null;
    state.contentExpanded = defaultContentExpanded();
    state.entryQuery = '';
    state.entryFilter = 'all';
    state.posFilter = 'all';
    state.saveStatus = 'saved';
    if (state.els?.entrySearch) state.els.entrySearch.value = '';
    if (state.els?.posSelect) state.els.posSelect.value = 'all';

    syncLayerDom();
    renderEditorBanner();
    state.loadingBook = true;
    renderEntries({ resetScroll: true });
    renderEditor();

    try {
        const mod = await getWiMod();
        const data = await mod.loadWorldInfo(state.selectedBook);
        state.bookData = data ? structuredClone(data) : { entries: {} };
        if (!state.bookData.entries || typeof state.bookData.entries !== 'object') {
            state.bookData.entries = {};
        }
        const sorted = sortEntries(getEntriesArray(), getPrefs().wiSort);
        state.selectedUid = sorted[0]?.uid ?? null;
    } catch (err) {
        log('加载世界书失败:', state.selectedBook, err);
        state.bookData = { entries: {} };
    } finally {
        state.loadingBook = false;
        renderEditorBanner();
        renderEntries({ resetScroll: true });
        renderEditor();
    }
}

function scheduleSave() {
    state.saveStatus = 'dirty';
    updateSaveIndicator();
    if (state.saveTimer) window.clearTimeout(state.saveTimer);
    state.saveTimer = window.setTimeout(() => {
        state.saveTimer = 0;
        void flushSave();
    }, 550);
}

async function flushSave() {
    if (state.saveTimer) {
        window.clearTimeout(state.saveTimer);
        state.saveTimer = 0;
    }
    if (!state.selectedBook || !state.bookData) return;

    const bookName = state.selectedBook;
    state.saveStatus = 'saving';
    state.savingSelfBook = bookName;
    updateSaveIndicator();
    try {
        const mod = await getWiMod();
        await mod.saveWorldInfo(bookName, structuredClone(state.bookData), true);
        // 最小侵入原则：仅当酒馆原生编辑器「恰好也打开着同一本」时静默刷新它以防旧缓存互相覆盖；
        // 若原生未打开或打开着另一本，reloadEditor(name, false) 为纯空操作，绝不强行切原生编辑器。
        try {
            mod.reloadEditor?.(bookName, false);
        } catch {
            /* 忽略 */
        }
        state.saveStatus = 'saved';
    } catch (err) {
        log('保存世界书失败:', err);
        state.saveStatus = 'error';
    } finally {
        if (state.savingSelfBook === bookName) state.savingSelfBook = '';
    }
    updateSaveIndicator();
}

/**
 * 接收酒馆 WORLDINFO_UPDATED 事件：若原生编辑器或外部脚本修改了当前第二层正打开的同一本世界书，
 * 无缝热更新本地内存数据，杜绝双向编辑冲突。
 */
export function handleExternalWorldInfoUpdated(bookName, data) {
    if (!state.els || state.layer !== 'editor' || !bookName || bookName !== state.selectedBook) return;
    if (state.savingSelfBook === bookName) return;
    if (state.saveTimer || state.saveStatus === 'dirty' || state.saveStatus === 'saving') return;
    if (!data || typeof data !== 'object' || !data.entries) return;

    state.bookData = structuredClone(data);
    if (state.selectedUid !== null && !state.bookData.entries[state.selectedUid]) {
        const sorted = sortEntries(getEntriesArray(), getPrefs().wiSort);
        state.selectedUid = sorted[0]?.uid ?? null;
    }
    renderEditorBanner();
    renderEntries();
    renderEditor();
    if (state.applyOrderModalOpen) renderApplyOrderModal();
}

function updateSaveIndicator() {
    const label =
        state.saveStatus === 'saving'
            ? '保存中…'
            : state.saveStatus === 'dirty'
              ? '未保存'
              : state.saveStatus === 'error'
                ? '保存失败'
                : '已保存';
    const els = [
        state.els?.editor?.querySelector('.st-wi-save-status'),
        state.els?.edMobBar?.querySelector('.st-wi-mob-save-status'),
    ];
    for (const el of els) {
        if (!el) continue;
        el.textContent = label;
        el.dataset.state = state.saveStatus;
    }
}

/* ------------------------------------------------------------------ */
/* 世界书、分组与条目 CRUD（含单选与批量操作）                           */
/* ------------------------------------------------------------------ */

async function createNewBook() {
    const name = await askPrompt('输入新世界书名称：', '', '创建');
    if (!name) return;
    try {
        const mod = await getWiMod();
        const ok = await mod.createNewWorldInfo(name, { interactive: false });
        if (ok !== false) {
            await mod.updateWorldInfoList?.();
            await syncBookList();
            if (state.hubFilter === 'group' && state.hubGroupId) {
                addBooksToWorldInfoGroup(state.hubGroupId, [name]);
            }
            toast('success', `已创建世界书「${name}」`);
            await openBookEditor(name);
        }
    } catch (err) {
        log('新建世界书失败:', err);
        toast('error', `新建世界书失败：${err.message}`);
    }
}

async function exportBooks(bookNames) {
    const list = [...new Set((bookNames ?? []).filter(Boolean))];
    if (list.length === 0) return;

    try {
        const mod = await getWiMod();
        let count = 0;
        for (const name of list) {
            const data =
                name === state.selectedBook && state.bookData
                    ? state.bookData
                    : await mod.loadWorldInfo(name);
            if (!data) continue;
            const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `${name}.json`;
            a.click();
            window.setTimeout(() => URL.revokeObjectURL(url), 1200);
            count += 1;
            if (list.length > 1) {
                await new Promise(r => window.setTimeout(r, 140));
            }
        }
        if (count > 0) {
            toast('success', count === 1 ? `已导出「${list[0]}.json」` : `已导出 ${count} 本世界书`);
        }
    } catch (err) {
        toast('error', `导出世界书失败：${err.message}`);
    }
}

/* ------------------------------------------------------------------ */
/* 世界书删除确认与进度弹窗（#st-wi-del-modal）                          */
/* ------------------------------------------------------------------ */

function deleteBooksWithConfirm(bookNames) {
    const list = [...new Set((bookNames ?? []).filter(b => state.books.includes(b)))];
    if (list.length === 0) return;
    if (state.delModalBusy) return;
    if (!state.delModalEl) buildDeleteModalDom();
    state.delModalBooks = list;
    state.delModalOpen = true;
    state.delModalEl.classList.add('is-open');
    state.delModalEl.setAttribute('aria-hidden', 'false');
    renderDeleteModal();
}

function renderDeleteModal() {
    const root = state.delModalEl;
    if (!root || !state.delModalOpen) return;

    const list = state.delModalBooks;
    const boundMap = getBoundCharsMap();
    const boundList = list.filter(b => (boundMap.get(b)?.length ?? 0) > 0);
    const previewNames = list.slice(0, 8);
    const moreCount = Math.max(0, list.length - previewNames.length);
    const heading =
        list.length === 1 ? `删除世界书「${esc(list[0])}」？` : `确认删除 ${list.length} 本世界书？`;
    const boundPreview = boundList.slice(0, 3).join('、');

    root.innerHTML = `
        <div class="st-bd-card" role="alertdialog" aria-modal="true" aria-label="确认删除世界书">
            <div class="st-del-head">
                <span class="st-del-ico"><i class="fa-solid fa-triangle-exclamation"></i></span>
                <div class="st-del-head-txt">
                    <h4>${heading}</h4>
                    <p>此操作不可撤销。</p>
                </div>
            </div>

            <div class="st-bd-preview">
                ${previewNames.map(n => `<span class="st-bd-pill">${esc(n)}</span>`).join('')}
                ${moreCount > 0 ? `<span class="st-bd-pill is-more">+ 其余 ${moreCount} 本</span>` : ''}
            </div>

            ${
                boundList.length > 0
                    ? `<div class="st-wi-del-warn"><i class="fa-solid fa-circle-exclamation"></i><span>其中 ${boundList.length} 本已绑定到角色卡（${esc(boundPreview)}${boundList.length > 3 ? ' 等' : ''}）。</span></div>`
                    : ''
            }

            <div class="st-del-acts">
                <span class="st-bd-progress" role="status" aria-live="polite"></span>
                <button type="button" class="st-btn st-btn-ghost" data-wid="cancel">取消</button>
                <button type="button" class="st-btn st-btn-danger" data-wid="confirm">
                    <i class="fa-solid fa-trash-can"></i> 确认删除 ${list.length} 本
                </button>
            </div>
        </div>`;
}

function closeDeleteModal() {
    if (!state.delModalEl || state.delModalBusy) return;
    state.delModalOpen = false;
    state.delModalBooks = [];
    state.delModalEl.classList.remove('is-open');
    state.delModalEl.setAttribute('aria-hidden', 'true');
}

function buildDeleteModalDom() {
    document.getElementById(DELETE_MODAL_ID)?.remove();
    const root = document.createElement('div');
    root.id = DELETE_MODAL_ID;
    root.className = 'st-shell-root';
    root.setAttribute('aria-hidden', 'true');
    document.body.appendChild(root);
    state.delModalEl = root;

    root.addEventListener('click', event => {
        if (event.target === root) return closeDeleteModal();
        const act = event.target.closest('[data-wid]')?.dataset.wid;
        if (act === 'cancel') return closeDeleteModal();
        if (act === 'confirm') return void executeDeleteBooks();
    });
}

let ttWorldInfoPersistencePromise = null;

function getTtWorldInfoPersistence() {
    if (!isTauriTavern()) return Promise.resolve(null);
    if (!ttWorldInfoPersistencePromise) {
        ttWorldInfoPersistencePromise = import('/scripts/world-info-persistence.js').catch(() => null);
    }
    return ttWorldInfoPersistencePromise;
}

async function deleteWorldBookDocument(name, mod) {
    // TauriTavern 有世界书写队列和内存文档态，优先走它的删除入口；ST 走同一 HTTP 接口。
    const ttPersistence = await getTtWorldInfoPersistence();
    if (typeof ttPersistence?.deleteWorldInfoDocument === 'function') {
        const ok = await ttPersistence.deleteWorldInfoDocument(name);
        if (ok) mod.worldInfoCache?.delete?.(name);
        return ok === true;
    }

    const ctx = getCtx();
    const headers =
        typeof ctx?.getRequestHeaders === 'function'
            ? ctx.getRequestHeaders()
            : { 'Content-Type': 'application/json' };
    const response = await fetch('/api/worldinfo/delete', {
        method: 'POST',
        headers,
        body: JSON.stringify({ name }),
    });
    if (!response.ok) return false;

    mod.worldInfoCache?.delete?.(name);
    return true;
}

async function syncAfterWorldBooksDeleted(mod, deleted) {
    const deletedSet = new Set(deleted);

    // 全局启用列表一次性剔除已删书名，避免逐本保存设置。
    const activeBefore = Array.isArray(mod.selected_world_info) ? [...mod.selected_world_info] : [];
    const activeAfter = activeBefore.filter(name => !deletedSet.has(name));
    if (activeAfter.length !== activeBefore.length && typeof mod.updateWorldInfoSettings === 'function') {
        mod.updateWorldInfoSettings({}, activeAfter);
    }

    // 一次刷新原生书单与插件书库，取代每删一本就 updateWorldInfoList 的做法。
    await mod.updateWorldInfoList?.();
    await syncBookList();

    const $ = globalThis.jQuery;
    if (typeof $ === 'function') {
        try {
            $('#world_editor_select').trigger('change');
        } catch (err) {
            log('刷新世界书编辑器选择失败:', err);
        }

        try {
            if (deletedSet.has(String($('#character_world').val() ?? ''))) {
                $('#character_world').val('').trigger('change');
                mod.setWorldInfoButtonClass?.(undefined, false);
                const scriptMod = await import('/script.js');
                if (scriptMod.menu_type !== 'create') scriptMod.saveCharacterDebounced?.();
            }
        } catch (err) {
            log('清理已删世界书的角色绑定失败:', err);
        }
    }

    try {
        const ctx = getCtx();
        const powerUser = ctx?.powerUserSettings;
        if (powerUser) {
            let settingsDirty = false;
            if (deletedSet.has(String(powerUser.persona_description_lorebook ?? ''))) {
                powerUser.persona_description_lorebook = '';
                settingsDirty = true;
                if (typeof $ === 'function') $('#persona_lore_button').toggleClass('world_set', false);
            }
            const descriptions = powerUser.persona_descriptions;
            if (descriptions && typeof descriptions === 'object') {
                for (const desc of Object.values(descriptions)) {
                    if (desc && deletedSet.has(String(desc.lorebook ?? ''))) {
                        desc.lorebook = '';
                        settingsDirty = true;
                    }
                }
            }
            if (settingsDirty) ctx.saveSettingsDebounced?.();
        }
    } catch (err) {
        log('清理已删世界书的 Persona 绑定失败:', err);
    }

    pruneDeletedBooksFromGroups(deleted);
}

/**
 * 批量删除世界书，并在整批结束后只同步一次世界书状态。
 * 世界书工作室、角色卡批量删除、角色卡详情单卡删除共用。
 */
export async function deleteWorldBooksSilently(bookNames, { onProgress } = {}) {
    const list = [...new Set((bookNames ?? []).filter(Boolean))];
    if (list.length === 0) return { deleted: [], failed: [], syncError: null };

    const mod = await getWiMod();
    const deleted = [];
    const failed = [];
    for (let i = 0; i < list.length; i++) {
        const name = list[i];
        onProgress?.(i, list.length, name);
        try {
            const ok = await deleteWorldBookDocument(name, mod);
            if (ok) {
                deleted.push(name);
            } else {
                failed.push(name);
                log('删除世界书失败:', name);
            }
        } catch (err) {
            failed.push(name);
            log('删除世界书失败:', name, err);
        }
    }

    let syncError = null;
    if (deleted.length > 0) {
        try {
            await syncAfterWorldBooksDeleted(mod, deleted);
        } catch (err) {
            syncError = err;
            log('批量删除世界书后同步失败:', err);
        }
    }
    return { deleted, failed, syncError };
}

async function executeDeleteBooks() {
    const root = state.delModalEl;
    if (!root || state.delModalBusy) return;

    const list = [...state.delModalBooks];
    if (list.length === 0) return closeDeleteModal();

    state.delModalBusy = true;
    const confirmBtn = root.querySelector('[data-wid="confirm"]');
    const cancelBtn = root.querySelector('[data-wid="cancel"]');
    const progressEl = root.querySelector('.st-bd-progress');
    if (confirmBtn) confirmBtn.disabled = true;
    if (cancelBtn) cancelBtn.disabled = true;

    const deleted = [];
    const failed = [];
    let fatalError = '';

    try {
        const result = await deleteWorldBooksSilently(list, {
            onProgress: (i, total) => {
                if (progressEl) progressEl.textContent = `正在删除世界书 ${i + 1} / ${total}…`;
            },
        });
        deleted.push(...result.deleted);
        failed.push(...result.failed);
        for (const name of result.deleted) state.selectedBooks.delete(name);
        if (result.syncError) fatalError = result.syncError.message || String(result.syncError);
    } catch (err) {
        fatalError = err?.message || String(err);
        log('批量删除世界书异常:', err);
    } finally {
        state.delModalBusy = false;
        closeDeleteModal();
    }

    if (fatalError) {
        toast('error', `批量删除世界书失败：${fatalError}`);
    } else if (deleted.length > 0 || failed.length > 0) {
        const summary = [];
        if (deleted.length > 0) {
            summary.push(
                deleted.length === 1 ? `已删除世界书「${deleted[0]}」` : `已批量删除 ${deleted.length} 本世界书`,
            );
        }
        if (failed.length > 0) summary.push(`${failed.length} 本删除失败`);
        toast(failed.length > 0 ? 'warning' : 'success', summary.join(' · '));
    }

    if (deleted.length > 0 && state.layer === 'editor' && deleted.includes(state.selectedBook)) {
        state.selectedBook = '';
        state.bookData = null;
        await returnToHub();
        return;
    }

    if (state.selectedBooks.size === 0) state.bookSelectMode = false;
    if (deleted.length > 0 || failed.length > 0) renderAll();
}

async function promptCreateGroup({ attachBooks = [] } = {}) {
    const books = [...new Set((attachBooks ?? []).filter(Boolean))];
    const msg =
        books.length > 1
            ? `为选中的 ${books.length} 本世界书新建分组并加入：`
            : books.length === 1
              ? `为「${books[0]}」新建分组并加入：`
              : '输入新世界书分组名称：';
    const name = await askPrompt(msg, '', books.length > 0 ? '创建并加入' : '创建分组');
    if (!name) return;

    const res = createWorldInfoGroup(name, { books });
    if (!res?.group) return;
    toast(
        'success',
        books.length > 0
            ? `已将 ${books.length} 本世界书加入分组「${res.group.name}」`
            : res.created
              ? `已创建世界书分组「${res.group.name}」`
              : `分组「${res.group.name}」已存在`,
    );
    state.hubFilter = 'group';
    state.hubGroupId = res.group.id;
    setMobileGroupDrawerOpen(false);
    renderHub();

    // 空手新建分组后立即引导挑书，手机端与桌面端一步完成世界书预设配置
    if (books.length === 0 && res.created && state.books.length > 0) {
        openGroupBooksPickerModal(res.group.id);
    }
}

async function promptRenameGroup(groupId) {
    const group = getWorldInfoGroupById(groupId);
    if (!group) return;
    if (isBackupWorldInfoGroup(group)) {
        toast('info', '自动备份分组不可重命名');
        return;
    }
    const next = await askPrompt(`重命名分组「${group.name}」：`, group.name, '保存');
    if (!next || next === group.name) return;
    const res = renameWorldInfoGroup(groupId, next);
    if (!res.ok) {
        if (res.reason === 'duplicate') toast('warning', `已存在同名分组「${next}」`);
        return;
    }
    toast('success', `分组已重命名为「${next}」`);
    renderAll();
}

async function deleteGroupsWithConfirm(groupIds) {
    const ids = [...new Set((groupIds ?? []).filter(Boolean))];
    if (ids.length === 0) return;
    const allMatched = getWorldInfoGroups().filter(g => ids.includes(g.id));
    const groups = allMatched.filter(g => !isBackupWorldInfoGroup(g));
    if (groups.length === 0) {
        if (allMatched.length > 0) toast('info', '自动备份分组不可删除');
        return;
    }

    const msg =
        groups.length === 1
            ? `确定删除分组「${groups[0].name}」吗？\n仅移除分组分类，不会删除其中的任何世界书。`
            : `确定批量删除选中的 ${groups.length} 个分组吗？\n仅移除分组分类，不会删除其中的任何世界书。`;
    if (!(await askConfirm(msg, '删除分组'))) return;

    const n = deleteWorldInfoGroups(ids);
    for (const id of ids) state.selectedGroupIds.delete(id);
    if (state.hubFilter === 'group' && ids.includes(state.hubGroupId)) {
        state.hubFilter = 'all';
        state.hubGroupId = null;
    }
    if (state.selectedGroupIds.size === 0) state.groupSelectMode = false;
    if (n > 0) toast('success', n === 1 ? `已删除分组「${groups[0].name}」` : `已批量删除 ${n} 个分组`);
    renderAll();
}

/* 书本级原生动作（重命名 / 复制整书 / 刷新重载，支持从第一层书库或第二层编辑器调用） */

async function renameBookByName(oldName) {
    if (!oldName) return;
    const isCurrent = oldName === state.selectedBook && Boolean(state.bookData);
    if (isCurrent && state.saveTimer) await flushSave();

    const newName = await askPrompt(`重命名世界书「${oldName}」：`, oldName, '重命名');
    if (!newName || newName === oldName) return;
    if (newName.toLowerCase() === oldName.toLowerCase()) {
        toast('warning', '新名称与原名称仅大小写不同，请换一个名称');
        return;
    }
    if (state.books.includes(newName)) {
        toast('warning', `已存在同名世界书「${newName}」`);
        return;
    }

    try {
        const mod = await getWiMod();
        const ctx = getCtx();
        const wasGlobal = state.globalActive.has(oldName);
        const srcData = isCurrent ? state.bookData : await mod.loadWorldInfo(oldName);
        if (!srcData) {
            toast('error', `无法读取世界书「${oldName}」`);
            return;
        }
        const clonedData = structuredClone(srcData);

        await mod.saveWorldInfo(newName, clonedData, true);
        await mod.deleteWorldInfo(oldName);
        await mod.updateWorldInfoList?.();
        await syncBookList();

        // 同步更新自定义分组引用
        renameBookInWorldInfoGroups(oldName, newName);

        // 同步更新角色附加世界书 (charLore) 与 Persona / 当前聊天绑定
        let settingsDirty = false;
        const charLore = mod.world_info?.charLore;
        if (Array.isArray(charLore)) {
            for (const item of charLore) {
                if (Array.isArray(item?.extraBooks) && item.extraBooks.includes(oldName)) {
                    item.extraBooks = [...new Set(item.extraBooks.map(b => (b === oldName ? newName : b)))];
                    settingsDirty = true;
                }
            }
        }
        if (ctx?.powerUserSettings?.persona_description_lorebook === oldName) {
            ctx.powerUserSettings.persona_description_lorebook = newName;
            settingsDirty = true;
        }
        const personaDescs = ctx?.powerUserSettings?.persona_descriptions;
        if (personaDescs && typeof personaDescs === 'object') {
            for (const desc of Object.values(personaDescs)) {
                if (desc && desc.lorebook === oldName) {
                    desc.lorebook = newName;
                    settingsDirty = true;
                }
            }
        }
        if (settingsDirty) ctx?.saveSettingsDebounced?.();
        if (ctx?.chatMetadata?.world_info === oldName) {
            ctx.chatMetadata.world_info = newName;
            await ctx.saveMetadata?.();
        }

        // 若原书已全局开启，自动切换到新书名开启
        if (wasGlobal) {
            await setGlobalBooks([newName], true, { silentToast: true });
        }

        // 检查是否有角色将其作为主绑定世界书，询问是否同步更新（对齐原生 renameWorldInfo）
        const chars = ctx?.characters ?? [];
        const linkedChars = chars.filter(ch => ch?.data?.extensions?.world === oldName && ch?.avatar);
        if (linkedChars.length > 0) {
            const okRelink = await askConfirm(
                `世界书已重命名为「${newName}」。\n有 ${linkedChars.length} 张角色卡将原书作为主世界书绑定，是否同步更新这些角色卡的主世界书绑定？`,
                '同步更新绑定',
            );
            if (okRelink) {
                const headers = typeof ctx?.getRequestHeaders === 'function' ? ctx.getRequestHeaders() : { 'Content-Type': 'application/json' };
                let updatedChars = 0;
                for (const ch of linkedChars) {
                    try {
                        const resp = await fetch('/api/characters/merge-attributes', {
                            method: 'POST',
                            headers,
                            body: JSON.stringify({
                                avatar: ch.avatar,
                                data: { extensions: { world: newName } },
                            }),
                        });
                        if (resp.ok) {
                            if (ch.data?.extensions) ch.data.extensions.world = newName;
                            updatedChars += 1;
                        }
                    } catch (e) {
                        log('更新角色主世界书绑定失败:', ch.name, e);
                    }
                }
                if (updatedChars > 0) {
                    invalidateBoundCharsCache();
                    toast('success', `已同步更新 ${updatedChars} 张角色卡的主世界书绑定`);
                }
            }
        }

        if (state.selectedBook === oldName) state.selectedBook = newName;
        invalidateBoundCharsCache();
        renderAll();
        toast('success', `已重命名为「${newName}」`);
    } catch (err) {
        log('重命名世界书失败:', err);
        toast('error', `重命名失败：${err.message}`);
    }
}

async function renameCurrentBook() {
    await renameBookByName(state.selectedBook);
}

async function duplicateBookByName(srcName, { openAfter = false } = {}) {
    if (!srcName) return;
    const isCurrent = srcName === state.selectedBook && Boolean(state.bookData);
    if (isCurrent && state.saveTimer) await flushSave();

    let defaultName = `${srcName} (副本)`;
    try {
        const mod = await getWiMod();
        if (typeof mod.getFreeWorldName === 'function') {
            defaultName = mod.getFreeWorldName(srcName);
        }
    } catch {
        /* 保留默认副本名 */
    }

    const finalName = await askPrompt(`复制世界书「${srcName}」为新文件：`, defaultName, '创建副本');
    if (!finalName) return;
    if (state.books.includes(finalName)) {
        toast('warning', `已存在同名世界书「${finalName}」`);
        return;
    }

    try {
        const mod = await getWiMod();
        const srcData = isCurrent ? state.bookData : await mod.loadWorldInfo(srcName);
        if (!srcData) {
            toast('error', `无法读取世界书「${srcName}」`);
            return;
        }
        await mod.saveWorldInfo(finalName, structuredClone(srcData), true);
        await mod.updateWorldInfoList?.();
        await syncBookList();
        toast('success', `已复制世界书「${finalName}」`);
        if (openAfter) {
            await openBookEditor(finalName);
        } else {
            renderHub();
        }
    } catch (err) {
        log('复制世界书失败:', err);
        toast('error', `复制世界书失败：${err.message}`);
    }
}

async function duplicateCurrentBook() {
    await duplicateBookByName(state.selectedBook, { openAfter: true });
}

async function refreshCurrentBook() {
    const book = state.selectedBook;
    if (!book) return;
    if (state.saveTimer) await flushSave();

    const prevUid = state.selectedUid;
    const prevScrollTop = state.els?.entryList?.scrollTop ?? 0;
    state.loadingBook = true;
    renderEntries();
    try {
        const mod = await getWiMod();
        mod.worldInfoCache?.delete?.(book);
        const fresh = await mod.loadWorldInfo(book);
        state.bookData = fresh ? structuredClone(fresh) : { entries: {} };
        if (!state.bookData.entries || typeof state.bookData.entries !== 'object') {
            state.bookData.entries = {};
        }
        if (prevUid !== null && state.bookData.entries[prevUid]) {
            state.selectedUid = prevUid;
        } else {
            const sorted = sortEntries(getEntriesArray(), getPrefs().wiSort);
            state.selectedUid = sorted[0]?.uid ?? null;
        }
        toast('info', '已重新加载当前世界书');
    } catch (err) {
        log('刷新世界书失败:', err);
        toast('error', `刷新失败：${err.message}`);
    } finally {
        state.loadingBook = false;
        renderEditorBanner();
        renderEntries();
        if (state.els?.entryList && prevScrollTop > 0) {
            const maxS = Math.max(0, state.els.entryList.scrollHeight - state.els.entryList.clientHeight);
            state.els.entryList.scrollTop = Math.min(prevScrollTop, maxS);
        }
        renderEditor();
    }
}

/* 第二层条目原生工具（补全空标题 / 拖拽重排 / 应用当前排序为 Order） */

async function backfillEmptyMemos() {
    if (!state.selectedBook || !state.bookData?.entries) return;
    let count = 0;
    for (const entry of Object.values(state.bookData.entries)) {
        if (!entry || typeof entry !== 'object') continue;
        const hasComment = String(entry.comment ?? '').trim().length > 0;
        const keys = Array.isArray(entry.key) ? entry.key.filter(Boolean) : [];
        if (!hasComment && keys.length > 0) {
            entry.comment = keys.join(', ').slice(0, MAX_BACKFILL_COMMENT_LEN);
            syncOriginalEntryField(state.bookData, entry.uid, 'comment', entry.comment);
            count += 1;
        }
    }
    if (count === 0) {
        toast('info', '所有含主关键词的条目均已有标题，无需补全');
        return;
    }
    renderEntries();
    renderEditor();
    await flushSave();
    toast('success', `已用主关键词补全 ${count} 个条目的标题`);
}

async function applyEntryDragReorder(draggedUids, targetUid, position = 'before') {
    if (!state.selectedBook || !state.bookData?.entries) return;
    const dragSet = new Set((draggedUids ?? []).map(Number).filter(u => Number.isFinite(u) && Boolean(state.bookData.entries[u])));
    const targetNum = Number(targetUid);
    if (dragSet.size === 0 || !Number.isFinite(targetNum) || dragSet.has(targetNum)) return;

    const prefs = getPrefs();
    const curSort = prefs.wiSort || 'priority';
    const grouped = Boolean(prefs.wiGroupByPos);

    // 基于当前完整视图顺序移动，既兼容非 custom 自动切换，也兼容搜索/筛选隐藏了部分条目的场景
    const baseList = getAllEntriesInViewOrder(curSort, grouped);
    const moving = baseList.filter(e => dragSet.has(Number(e.uid)));
    const rest = baseList.filter(e => !dragSet.has(Number(e.uid)));
    const targetIdx = rest.findIndex(e => Number(e.uid) === targetNum);
    if (moving.length === 0 || targetIdx < 0) return;

    const insertAt = position === 'after' ? targetIdx + 1 : targetIdx;
    rest.splice(insertAt, 0, ...moving);

    // 全量连续重编号 0..n-1，彻底规避上游仅遍历当前页 DOM 的跨页跳号缺陷；绝不触碰 order
    rest.forEach((entry, idx) => {
        entry.displayIndex = idx;
        syncOriginalEntryField(state.bookData, entry.uid, 'displayIndex', idx);
    });

    const switchedToCustom = curSort !== 'custom';
    if (switchedToCustom) {
        setPref('wiSort', 'custom');
    }

    renderEntries();
    await flushSave();

    if (switchedToCustom) {
        toast('info', '已切换为「自定义（拖拽）」排序并保存顺序');
    }
}

/* 第二层条目 CRUD（单条 & 批量） */

async function createEntry() {
    if (!state.selectedBook || !state.bookData) return;
    const mod = await getWiMod();
    const nextDisplayIdx = getMaxDisplayIndex(state.bookData.entries) + 1;
    const entry = mod.createWorldInfoEntry(state.selectedBook, state.bookData);
    if (!entry) return;
    entry.comment = '新条目';
    entry.displayIndex = nextDisplayIdx;
    syncOriginalEntryField(state.bookData, entry.uid, 'comment', entry.comment);
    syncOriginalEntryField(state.bookData, entry.uid, 'displayIndex', entry.displayIndex);
    state.selectedUid = entry.uid;
    state.contentExpanded = true;
    renderEditorBanner();
    renderEntries();
    renderEditor();
    state.mobEdPane = 'editor';
    syncLayerDom();
    revealEntryInList(entry.uid);
    await flushSave();
    state.els?.editor?.querySelector('.st-wi-title-in')?.focus();
}

async function duplicateSelectedEntry() {
    if (!state.selectedBook || !state.bookData || state.selectedUid === null) return;
    const mod = await getWiMod();
    const nextDisplayIdx = getMaxDisplayIndex(state.bookData.entries) + 1;
    const copy = mod.duplicateWorldInfoEntry(state.bookData, state.selectedUid);
    if (copy) {
        copy.displayIndex = nextDisplayIdx;
        syncOriginalEntryField(state.bookData, copy.uid, 'displayIndex', copy.displayIndex);
        state.selectedUid = copy.uid;
        state.contentExpanded = defaultContentExpanded();
        renderEditorBanner();
        renderEntries();
        renderEditor();
        revealEntryInList(copy.uid);
        await flushSave();
    }
}

async function deleteSelectedEntry() {
    if (!state.selectedBook || !state.bookData || state.selectedUid === null) return;
    const entry = state.bookData.entries?.[state.selectedUid];
    const name = entry ? entryDisplayName(entry) : `#${state.selectedUid}`;
    if (!(await askConfirm(`确定删除条目「${name}」？`, '删除条目'))) return;

    const uid = state.selectedUid;
    const mod = await getWiMod();
    await mod.deleteWorldInfoEntry(state.bookData, uid, { silent: true });
    deleteOriginalEntry(state.bookData, uid);
    state.selectedEntryUids.delete(uid);
    const remaining = sortEntries(getEntriesArray(), getPrefs().wiSort);
    state.selectedUid = remaining[0]?.uid ?? null;
    state.contentExpanded = defaultContentExpanded();
    renderEditorBanner();
    renderEntries();
    renderEditor();
    await flushSave();
}

async function batchSetEntriesMode(mode) {
    if (!state.bookData?.entries) return;
    const uids = [...state.selectedEntryUids];
    if (uids.length === 0) return;
    let changed = 0;
    for (const uid of uids) {
        const entry = state.bookData.entries[uid];
        if (!entry) continue;
        if (mode === 'enable') {
            entry.disable = false;
            syncOriginalEntryField(state.bookData, entry.uid, 'disable', false);
        } else if (mode === 'disable') {
            entry.disable = true;
            syncOriginalEntryField(state.bookData, entry.uid, 'disable', true);
        } else if (mode === 'constant') {
            entry.disable = false;
            syncOriginalEntryField(state.bookData, entry.uid, 'disable', false);
            setEntryStrategy(state.bookData, entry, 'constant');
        } else if (mode === 'keyword') {
            entry.disable = false;
            syncOriginalEntryField(state.bookData, entry.uid, 'disable', false);
            setEntryStrategy(state.bookData, entry, 'normal');
        } else if (mode === 'vectorized') {
            entry.disable = false;
            syncOriginalEntryField(state.bookData, entry.uid, 'disable', false);
            setEntryStrategy(state.bookData, entry, 'vectorized');
        }
        changed += 1;
    }
    if (changed > 0) {
        renderEntries();
        renderEditor();
        await flushSave();
        const labelMap = {
            enable: '开启',
            disable: '关闭',
            constant: '设为蓝灯常驻',
            keyword: '设为绿灯关键词',
            vectorized: '设为紫灯向量化',
        };
        toast('success', `已将 ${changed} 个条目${labelMap[mode] || '更新'}`);
    }
}

async function batchApplyEntriesPlacement({ position, depth, role, order }) {
    if (!state.bookData?.entries) return;
    const uids = [...state.selectedEntryUids];
    if (uids.length === 0) return;
    let changed = 0;
    for (const uid of uids) {
        const entry = state.bookData.entries[uid];
        if (!entry) continue;
        if (position !== null) {
            entry.position = position;
            syncOriginalEntryField(state.bookData, entry.uid, 'position', position);
            if (position !== 4) {
                entry.role = null;
                syncOriginalEntryField(state.bookData, entry.uid, 'role', null);
            }
        }
        if (entry.position === 4) {
            if (depth !== null) {
                entry.depth = depth;
                syncOriginalEntryField(state.bookData, entry.uid, 'depth', depth);
            }
            if (role !== null) {
                entry.role = role;
                syncOriginalEntryField(state.bookData, entry.uid, 'role', role);
            }
        }
        if (order !== null) {
            entry.order = order;
            syncOriginalEntryField(state.bookData, entry.uid, 'order', order);
        }
        changed += 1;
    }
    if (changed > 0) {
        state.entryBatchPosOpen = false;
        renderEntries();
        renderEditor();
        await flushSave();
        toast('success', `已更新 ${changed} 个条目的注入位置与参数`);
    }
}

async function batchDuplicateEntries() {
    if (!state.bookData?.entries) return;
    const uids = [...state.selectedEntryUids];
    if (uids.length === 0) return;
    const mod = await getWiMod();
    let nextDisplayIdx = getMaxDisplayIndex(state.bookData.entries) + 1;
    let created = 0;
    for (const uid of uids) {
        if (!state.bookData.entries[uid]) continue;
        const copy = mod.duplicateWorldInfoEntry(state.bookData, uid);
        if (copy) {
            copy.displayIndex = nextDisplayIdx++;
            syncOriginalEntryField(state.bookData, copy.uid, 'displayIndex', copy.displayIndex);
            created += 1;
        }
    }
    if (created > 0) {
        renderEditorBanner();
        renderEntries();
        await flushSave();
        toast('success', `已复制 ${created} 个条目`);
    }
}

async function batchDeleteEntries() {
    if (!state.bookData?.entries) return;
    const uids = [...state.selectedEntryUids].filter(uid => Boolean(state.bookData.entries[uid]));
    if (uids.length === 0) return;
    if (!(await askConfirm(`确定删除选中的 ${uids.length} 个条目吗？此操作不可撤销。`, `删除 ${uids.length} 条`))) {
        return;
    }
    const mod = await getWiMod();
    for (const uid of uids) {
        await mod.deleteWorldInfoEntry(state.bookData, uid, { silent: true });
        deleteOriginalEntry(state.bookData, uid);
        state.selectedEntryUids.delete(uid);
    }
    if (state.selectedUid !== null && !state.bookData.entries[state.selectedUid]) {
        const remaining = sortEntries(getEntriesArray(), getPrefs().wiSort);
        state.selectedUid = remaining[0]?.uid ?? null;
        state.contentExpanded = defaultContentExpanded();
    }
    if (state.selectedEntryUids.size === 0) state.entrySelectMode = false;
    renderEditorBanner();
    renderEntries();
    renderEditor();
    await flushSave();
    toast('success', `已删除 ${uids.length} 个条目`);
}

/* ------------------------------------------------------------------ */
/* 多选状态机（第一层书本 / 第一层分组 / 第二层条目）                      */
/* ------------------------------------------------------------------ */

function syncBookSelectUi() {
    const els = state.els;
    if (!els) return;

    els.studio.classList.toggle('is-wi-book-selecting', state.bookSelectMode);
    if (els.bookSelectBtn) {
        els.bookSelectBtn.classList.toggle('is-active', state.bookSelectMode);
        els.bookSelectBtn.innerHTML = state.bookSelectMode
            ? `<i class="fa-solid fa-check-double"></i><span>退出多选</span>`
            : `<i class="fa-regular fa-square-check"></i><span>多选</span>`;
    }

    if (els.bookGrid) {
        const cards = els.bookGrid.children;
        for (let i = 0; i < cards.length; i++) {
            const card = cards[i];
            const b = card.dataset?.book;
            if (!b) continue;
            const selected = state.bookSelectMode && state.selectedBooks.has(b);
            if (card.classList.contains('is-selected') !== selected) {
                card.classList.toggle('is-selected', selected);
                const chk = card.querySelector('.st-wi-bchk');
                if (chk) {
                    chk.classList.toggle('is-checked', selected);
                    chk.innerHTML = selected ? '<i class="fa-solid fa-check"></i>' : '';
                }
            }
        }
    }

    renderBookBatchBar(state.lastVisibleBooks);
}

function enterBookSelectMode(initialBook = null) {
    state.bookSelectMode = true;
    if (initialBook) {
        state.selectedBooks.add(initialBook);
        state.lastSelectedBook = initialBook;
    }
    syncBookSelectUi();
}

function exitBookSelectMode() {
    if (!state.bookSelectMode && state.selectedBooks.size === 0) return;
    state.bookSelectMode = false;
    state.selectedBooks.clear();
    state.lastSelectedBook = null;
    syncBookSelectUi();
}

function toggleBookSelect(bookName, { shiftKey = false } = {}) {
    if (!bookName) return;
    if (!state.bookSelectMode) state.bookSelectMode = true;

    if (shiftKey && state.lastSelectedBook && state.lastSelectedBook !== bookName) {
        const visible = state.lastVisibleBooks.length > 0 ? state.lastVisibleBooks : getVisibleHubBooks();
        const a = visible.indexOf(state.lastSelectedBook);
        const b = visible.indexOf(bookName);
        if (a >= 0 && b >= 0) {
            const [lo, hi] = a < b ? [a, b] : [b, a];
            const willSelect = !state.selectedBooks.has(bookName);
            for (let i = lo; i <= hi; i++) {
                if (willSelect) state.selectedBooks.add(visible[i]);
                else state.selectedBooks.delete(visible[i]);
            }
            state.lastSelectedBook = bookName;
            syncBookSelectUi();
            return;
        }
    }

    if (state.selectedBooks.has(bookName)) state.selectedBooks.delete(bookName);
    else state.selectedBooks.add(bookName);
    state.lastSelectedBook = bookName;
    syncBookSelectUi();
}

function enterGroupSelectMode(initialGroupId = null) {
    state.groupSelectMode = true;
    state.groupBatchColorOpen = false;
    if (initialGroupId) {
        state.selectedGroupIds.add(initialGroupId);
        state.lastSelectedGroupId = initialGroupId;
    }
    renderGroupSidebar();
}

function exitGroupSelectMode() {
    if (!state.groupSelectMode && state.selectedGroupIds.size === 0) return;
    state.groupSelectMode = false;
    state.selectedGroupIds.clear();
    state.lastSelectedGroupId = null;
    state.groupBatchColorOpen = false;
    renderGroupSidebar();
}

function toggleGroupSelect(groupId, { shiftKey = false } = {}) {
    if (!groupId) return;
    if (!state.groupSelectMode) state.groupSelectMode = true;

    if (shiftKey && state.lastSelectedGroupId && state.lastSelectedGroupId !== groupId) {
        const groups = getWorldInfoGroups();
        const a = groups.findIndex(g => g.id === state.lastSelectedGroupId);
        const b = groups.findIndex(g => g.id === groupId);
        if (a >= 0 && b >= 0) {
            const [lo, hi] = a < b ? [a, b] : [b, a];
            const willSelect = !state.selectedGroupIds.has(groupId);
            for (let i = lo; i <= hi; i++) {
                if (willSelect) state.selectedGroupIds.add(groups[i].id);
                else state.selectedGroupIds.delete(groups[i].id);
            }
            state.lastSelectedGroupId = groupId;
            renderGroupSidebar();
            return;
        }
    }

    if (state.selectedGroupIds.has(groupId)) state.selectedGroupIds.delete(groupId);
    else state.selectedGroupIds.add(groupId);
    state.lastSelectedGroupId = groupId;
    renderGroupSidebar();
}

function enterEntrySelectMode(initialUid = null) {
    state.entrySelectMode = true;
    state.entryBatchPosOpen = false;
    if (initialUid !== null && initialUid !== undefined) {
        state.selectedEntryUids.add(Number(initialUid));
        state.lastSelectedEntryUid = Number(initialUid);
    }
    syncEntrySelectUi();
}

function exitEntrySelectMode(shouldRender = true) {
    if (!state.entrySelectMode && state.selectedEntryUids.size === 0) return;
    state.entrySelectMode = false;
    state.selectedEntryUids.clear();
    state.lastSelectedEntryUid = null;
    state.entryBatchPosOpen = false;
    if (shouldRender) syncEntrySelectUi();
}

function toggleEntrySelect(uid, { shiftKey = false } = {}) {
    const numUid = Number(uid);
    if (!Number.isFinite(numUid)) return;
    if (!state.entrySelectMode) state.entrySelectMode = true;

    if (shiftKey && state.lastSelectedEntryUid !== null && state.lastSelectedEntryUid !== numUid) {
        const visible = getVisibleSortedEntries();
        const a = visible.findIndex(e => Number(e.uid) === state.lastSelectedEntryUid);
        const b = visible.findIndex(e => Number(e.uid) === numUid);
        if (a >= 0 && b >= 0) {
            const [lo, hi] = a < b ? [a, b] : [b, a];
            const willSelect = !state.selectedEntryUids.has(numUid);
            for (let i = lo; i <= hi; i++) {
                const u = Number(visible[i].uid);
                if (willSelect) state.selectedEntryUids.add(u);
                else state.selectedEntryUids.delete(u);
            }
            state.lastSelectedEntryUid = numUid;
            syncEntrySelectUi();
            return;
        }
    }

    if (state.selectedEntryUids.has(numUid)) state.selectedEntryUids.delete(numUid);
    else state.selectedEntryUids.add(numUid);
    state.lastSelectedEntryUid = numUid;
    syncEntrySelectUi();
}

/* ------------------------------------------------------------------ */
/* 双模式分组管理弹窗（#st-wi-group-modal）                              */
/*   - assign-groups：为单本/多选世界书勾选所属分组                       */
/*   - pick-books：为某个分组快速搜索/挑选世界书（内置「隐藏角色绑定」开关）  */
/* ------------------------------------------------------------------ */

function openGroupAssignModal(bookNames) {
    const books = [...new Set((bookNames ?? []).filter(b => state.books.includes(b)))];
    if (books.length === 0) return;
    if (!state.groupModalEl) buildGroupModalDom();
    state.groupModalOpen = true;
    state.groupModalMode = 'assign-groups';
    state.groupModalBooks = books;
    state.groupModalTargetGroupId = null;
    state.groupModalPickSet.clear();
    state.groupModalQuery = '';
    state.groupModalChanges.clear();
    const searchIn = state.groupModalEl.querySelector('.st-wigm-search');
    if (searchIn) searchIn.value = '';
    state.groupModalEl.classList.add('is-open');
    state.groupModalEl.setAttribute('aria-hidden', 'false');
    renderGroupAssignModal();
}

function openGroupBooksPickerModal(groupId) {
    const group = getWorldInfoGroupById(groupId);
    if (!group) return;
    if (!state.groupModalEl) buildGroupModalDom();
    state.groupModalOpen = true;
    state.groupModalMode = 'pick-books';
    state.groupModalBooks = [];
    state.groupModalTargetGroupId = group.id;
    state.groupModalPickSet = new Set(getExistingBooksInGroup(group));
    state.groupModalPickHideBound = Boolean(state.hideBound);
    state.groupModalQuery = '';
    state.groupModalChanges.clear();
    const searchIn = state.groupModalEl.querySelector('.st-wigm-search');
    if (searchIn) searchIn.value = '';
    state.groupModalEl.classList.add('is-open');
    state.groupModalEl.setAttribute('aria-hidden', 'false');
    renderGroupAssignModal();
}

function closeGroupAssignModal() {
    if (!state.groupModalEl) return;
    window.clearTimeout(state.groupModalSearchTimer);
    state.groupModalSearchTimer = 0;
    state.groupModalOpen = false;
    state.groupModalBooks = [];
    state.groupModalTargetGroupId = null;
    state.groupModalPickerBooks = [];
    state.groupModalRenderedCount = 0;
    state.groupModalPickSet.clear();
    state.groupModalChanges.clear();
    state.groupModalEl.classList.remove('is-open');
    state.groupModalEl.setAttribute('aria-hidden', 'true');
}

function computeGroupCoverage(group, books) {
    const set = new Set(group.books);
    let count = 0;
    for (const b of books) {
        if (set.has(b)) count += 1;
    }
    if (count === 0) return { state: 'none', count };
    if (count === books.length) return { state: 'all', count };
    return { state: 'partial', count };
}

function getVisiblePickerBooks() {
    const boundMap = getBoundCharsMap();
    const q = state.groupModalQuery.trim().toLowerCase();
    return state.books
        .filter(name => {
            if (state.groupModalPickHideBound && !state.groupModalPickSet.has(name) && (boundMap.get(name)?.length ?? 0) > 0) {
                return false;
            }
            if (q) {
                const cNames = (boundMap.get(name) ?? []).map(c => c.name);
                if (![name, ...cNames].join('\n').toLowerCase().includes(q)) return false;
            }
            return true;
        })
        .sort(
            (a, b) =>
                Number(state.groupModalPickSet.has(b)) - Number(state.groupModalPickSet.has(a)) ||
                Number(state.globalActive.has(b)) - Number(state.globalActive.has(a)) ||
                zhCollator.compare(a, b),
        );
}

function buildGroupPickerRowHtml(name, boundMap) {
    const checked = state.groupModalPickSet.has(name);
    const isGlobal = state.globalActive.has(name);
    const boundChars = boundMap.get(name) ?? [];
    const metaBadge =
        boundChars.length > 0
            ? `<span class="st-wigm-diff is-mix" title="绑定角色：${esc(boundChars.map(c => c.name).join('、'))}"><i class="fa-solid fa-link"></i> ${esc(boundChars[0].name)}${boundChars.length > 1 ? ` +${boundChars.length - 1}` : ''}</span>`
            : `<span class="st-wigm-diff is-done">独立世界书</span>`;
    return `
        <button type="button" class="st-wigm-row${checked ? ' is-all' : ''}" data-wigm-book="${esc(name)}">
            <span class="st-wigm-box">${checked ? '<i class="fa-solid fa-check"></i>' : ''}</span>
            <span class="st-wi-nav-lamp${isGlobal ? ' is-on' : ''}" title="${isGlobal ? '全局已开启' : '未全局开启'}"></span>
            <span class="st-wigm-name">${esc(name)}</span>
            ${metaBadge}
        </button>`;
}

function appendGroupPickerBatch(listEl, count = MODAL_LIST_BATCH) {
    if (!listEl || state.groupModalMode !== 'pick-books') return;
    const books = state.groupModalPickerBooks;
    const start = state.groupModalRenderedCount;
    if (start >= books.length) return;
    const end = Math.min(books.length, start + count);
    const boundMap = getBoundCharsMap();
    let html = '';
    for (let i = start; i < end; i++) {
        html += buildGroupPickerRowHtml(books[i], boundMap);
    }
    listEl.insertAdjacentHTML('beforeend', html);
    state.groupModalRenderedCount = end;
}

function syncGroupModalPickUi(changedRowEl = null) {
    const root = state.groupModalEl;
    if (!root || !state.groupModalOpen || state.groupModalMode !== 'pick-books') return;
    const group = getWorldInfoGroupById(state.groupModalTargetGroupId);
    const sub = root.querySelector('.st-wigm-sub');
    const applyBtn = root.querySelector('[data-wigm="apply"]');
    const toggleAllBtn = root.querySelector('[data-wigm="pick-toggle-all"]');
    const visibleBooks = state.groupModalPickerBooks;
    const allVisChecked = visibleBooks.length > 0 && visibleBooks.every(b => state.groupModalPickSet.has(b));

    if (sub && group) sub.textContent = `「${group.name}」 · 已选 ${state.groupModalPickSet.size} 本`;
    if (applyBtn) {
        applyBtn.disabled = false;
        applyBtn.textContent = `保存分组（${state.groupModalPickSet.size} 本）`;
    }
    if (toggleAllBtn) {
        toggleAllBtn.textContent = allVisChecked ? '取消全选' : `全选(${visibleBooks.length})`;
    }

    if (changedRowEl) {
        const name = changedRowEl.dataset.wigmBook;
        const checked = Boolean(name && state.groupModalPickSet.has(name));
        changedRowEl.classList.toggle('is-all', checked);
        const box = changedRowEl.querySelector('.st-wigm-box');
        if (box) box.innerHTML = checked ? '<i class="fa-solid fa-check"></i>' : '';
        return;
    }

    const listEl = root.querySelector('.st-wigm-list');
    if (!listEl) return;
    for (const row of listEl.querySelectorAll('.st-wigm-row[data-wigm-book]')) {
        const name = row.dataset.wigmBook;
        const checked = Boolean(name && state.groupModalPickSet.has(name));
        if (row.classList.contains('is-all') !== checked) {
            row.classList.toggle('is-all', checked);
            const box = row.querySelector('.st-wigm-box');
            if (box) box.innerHTML = checked ? '<i class="fa-solid fa-check"></i>' : '';
        }
    }
}

function renderGroupAssignModal() {
    const root = state.groupModalEl;
    if (!root || !state.groupModalOpen) return;

    const isPick = state.groupModalMode === 'pick-books';
    root.dataset.mode = state.groupModalMode;

    const titleEl = root.querySelector('.st-wigm-title');
    const sub = root.querySelector('.st-wigm-sub');
    const createRow = root.querySelector('.st-wigm-create-row');
    const pickBar = root.querySelector('.st-wigm-pick-bar');
    const searchIn = root.querySelector('.st-wigm-search');
    const applyBtn = root.querySelector('[data-wigm="apply"]');
    const listEl = root.querySelector('.st-wigm-list');
    if (!listEl) return;

    if (createRow) createRow.hidden = isPick;
    if (pickBar) pickBar.hidden = !isPick;

    if (isPick) {
        const group = getWorldInfoGroupById(state.groupModalTargetGroupId);
        if (!group) {
            closeGroupAssignModal();
            return;
        }
        const boundMap = getBoundCharsMap();
        const visibleBooks = getVisiblePickerBooks();
        state.groupModalPickerBooks = visibleBooks;
        state.groupModalRenderedCount = 0;
        const allVisChecked = visibleBooks.length > 0 && visibleBooks.every(b => state.groupModalPickSet.has(b));
        let boundTotal = 0;
        for (let i = 0; i < state.books.length; i++) {
            if ((boundMap.get(state.books[i])?.length ?? 0) > 0) boundTotal += 1;
        }

        if (titleEl) titleEl.textContent = '添加世界书到分组';
        if (sub) sub.textContent = `「${group.name}」 · 已选 ${state.groupModalPickSet.size} 本`;
        if (searchIn) searchIn.placeholder = '搜索世界书名称或绑定角色…';
        if (pickBar) {
            pickBar.innerHTML = `
                <button type="button" class="st-wi-filter-pill${state.groupModalPickHideBound ? ' is-active' : ''}" data-wigm="toggle-pick-hide-bound">
                    <i class="fa-solid fa-link-slash"></i>
                    <span>隐藏角色绑定${boundTotal > 0 ? ` (${boundTotal})` : ''}</span>
                </button>
                <div class="st-wigm-pick-links">
                    <button type="button" class="st-wi-link-btn" data-wigm="pick-toggle-all">${allVisChecked ? '取消全选' : `全选(${visibleBooks.length})`}</button>
                    <button type="button" class="st-wi-link-btn" data-wigm="pick-clear">清空</button>
                </div>`;
        }
        if (applyBtn) {
            applyBtn.disabled = false;
            applyBtn.textContent = `保存分组（${state.groupModalPickSet.size} 本）`;
        }

        listEl.scrollTop = 0;
        if (visibleBooks.length === 0) {
            listEl.innerHTML = `<div class="st-wi-empty-sm">${
                state.books.length === 0
                    ? '当前还没有世界书。'
                    : state.groupModalPickHideBound
                      ? '没有匹配的独立世界书，可关闭上方「隐藏角色绑定」查看全部。'
                      : '没有匹配的世界书。'
            }</div>`;
            return;
        }

        listEl.innerHTML = '';
        appendGroupPickerBatch(listEl, MODAL_LIST_BATCH);
        return;
    }

    const books = state.groupModalBooks;
    const groups = getWorldInfoGroups();
    const q = state.groupModalQuery.trim().toLowerCase();
    const filtered = q ? groups.filter(g => g.name.toLowerCase().includes(q)) : groups;

    if (titleEl) titleEl.textContent = '设置世界书分组';
    if (sub) {
        sub.textContent = books.length === 1 ? `「${books[0]}」` : `已选 ${books.length} 本世界书`;
    }
    if (searchIn) searchIn.placeholder = '搜索分组…';

    if (applyBtn) {
        const n = state.groupModalChanges.size;
        applyBtn.disabled = n === 0;
        applyBtn.textContent = n > 0 ? `应用更改（${n} 项）` : '应用更改';
    }

    if (filtered.length === 0) {
        listEl.innerHTML = `<div class="st-wi-empty-sm">${
            groups.length === 0 ? '还没有世界书分组，在上方输入名称回车即可新建并勾选。' : '没有匹配的分组。'
        }</div>`;
        return;
    }

    listEl.innerHTML = filtered
        .map(g => {
            const cov = computeGroupCoverage(g, books);
            const change = state.groupModalChanges.get(g.id) || null;
            const effective = change === 'add' ? 'all' : change === 'remove' ? 'none' : cov.state;
            const badge =
                change === 'add'
                    ? `<span class="st-wigm-diff is-add">+ 加入分组</span>`
                    : change === 'remove'
                      ? `<span class="st-wigm-diff is-rm">- 移出分组</span>`
                      : cov.state === 'partial'
                        ? `<span class="st-wigm-diff is-mix">${cov.count}/${books.length} 已在</span>`
                        : cov.state === 'all'
                          ? `<span class="st-wigm-diff is-done">已在组内</span>`
                          : '';
            return `
                <button type="button" class="st-wigm-row${effective === 'all' ? ' is-all' : effective === 'partial' ? ' is-partial' : ''}" data-wigm-gid="${esc(g.id)}">
                    <span class="st-wigm-box">
                        ${
                            effective === 'all'
                                ? '<i class="fa-solid fa-check"></i>'
                                : effective === 'partial'
                                  ? '<i class="fa-solid fa-minus"></i>'
                                  : ''
                        }
                    </span>
                    <span class="st-wi-gdot-color"${g.color ? ` style="background:${esc(g.color)}"` : ''}></span>
                    <span class="st-wigm-name">${esc(g.name)}</span>
                    ${badge}
                </button>`;
        })
        .join('');
}

function buildGroupModalDom() {
    document.getElementById(GROUP_MODAL_ID)?.remove();
    const root = document.createElement('div');
    root.id = GROUP_MODAL_ID;
    root.className = 'st-shell-root';
    root.setAttribute('aria-hidden', 'true');
    root.innerHTML = `
        <div class="st-wigm-card" role="dialog" aria-label="管理世界书分组">
            <header class="st-wigm-head">
                <div class="st-wigm-title-wrap">
                    <i class="fa-solid fa-folder-tree"></i>
                    <h3 class="st-wigm-title">设置世界书分组</h3>
                    <span class="st-wigm-sub"></span>
                </div>
                <button type="button" class="st-icon-btn" data-wigm="close" title="关闭"><i class="fa-solid fa-xmark"></i></button>
            </header>
            <div class="st-wigm-toolbar">
                <div class="st-wigm-create-row">
                    <input type="text" class="st-wigm-new-in" placeholder="输入新分组名，按回车创建…" autocomplete="off" spellcheck="false">
                    <button type="button" class="st-btn st-btn-primary st-btn-xs" data-wigm="create">
                        <i class="fa-solid fa-plus"></i> 新建
                    </button>
                </div>
                <input type="search" class="st-wigm-search" placeholder="搜索分组…" autocomplete="off" spellcheck="false">
                <div class="st-wigm-pick-bar" hidden></div>
            </div>
            <div class="st-wigm-list"></div>
            <footer class="st-wigm-foot">
                <span class="st-wigm-hint">分组设置会自动跨设备同步</span>
                <div class="st-wigm-foot-ops">
                    <button type="button" class="st-btn st-btn-ghost" data-wigm="close">取消</button>
                    <button type="button" class="st-btn st-btn-primary" data-wigm="apply" disabled>应用更改</button>
                </div>
            </footer>
        </div>`;

    document.body.appendChild(root);
    state.groupModalEl = root;

    const newIn = root.querySelector('.st-wigm-new-in');
    const createAndCheck = () => {
        const val = String(newIn?.value ?? '').trim();
        if (!val) return;
        const res = createWorldInfoGroup(val);
        if (res?.group) {
            newIn.value = '';
            state.groupModalChanges.set(res.group.id, 'add');
            renderGroupAssignModal();
        }
    };
    newIn?.addEventListener('keydown', e => {
        if (e.key === 'Enter') {
            e.preventDefault();
            createAndCheck();
        }
    });

    const searchIn = root.querySelector('.st-wigm-search');
    searchIn?.addEventListener('input', () => {
        state.groupModalQuery = searchIn.value;
        window.clearTimeout(state.groupModalSearchTimer);
        if (!state.groupModalQuery.trim()) {
            state.groupModalSearchTimer = 0;
            renderGroupAssignModal();
            return;
        }
        state.groupModalSearchTimer = window.setTimeout(() => {
            state.groupModalSearchTimer = 0;
            renderGroupAssignModal();
        }, 120);
    });

    const modalListEl = root.querySelector('.st-wigm-list');
    modalListEl?.addEventListener(
        'scroll',
        () => {
            if (state.groupModalMode !== 'pick-books') return;
            if (state.groupModalRenderedCount >= state.groupModalPickerBooks.length) return;
            if (modalListEl.scrollTop + modalListEl.clientHeight >= modalListEl.scrollHeight - 240) {
                appendGroupPickerBatch(modalListEl, MODAL_LIST_BATCH);
            }
        },
        { passive: true },
    );

    root.addEventListener('click', event => {
        if (event.target === root) return closeGroupAssignModal();
        const act = event.target.closest('[data-wigm]')?.dataset.wigm;
        if (act === 'close') return closeGroupAssignModal();
        if (act === 'create') return createAndCheck();
        if (act === 'toggle-pick-hide-bound') {
            state.groupModalPickHideBound = !state.groupModalPickHideBound;
            renderGroupAssignModal();
            return;
        }
        if (act === 'pick-toggle-all') {
            const vis = state.groupModalPickerBooks.length > 0 ? state.groupModalPickerBooks : getVisiblePickerBooks();
            const allChecked = vis.length > 0 && vis.every(b => state.groupModalPickSet.has(b));
            if (allChecked) {
                for (const b of vis) state.groupModalPickSet.delete(b);
            } else {
                for (const b of vis) state.groupModalPickSet.add(b);
            }
            syncGroupModalPickUi();
            return;
        }
        if (act === 'pick-clear') {
            state.groupModalPickSet.clear();
            syncGroupModalPickUi();
            return;
        }
        if (act === 'apply') {
            if (state.groupModalMode === 'pick-books') {
                const gid = state.groupModalTargetGroupId;
                const g = getWorldInfoGroupById(gid);
                const changed = setBooksInWorldInfoGroup(gid, [...state.groupModalPickSet]);
                closeGroupAssignModal();
                if (changed) toast('success', `已更新分组「${g?.name ?? ''}」的书目`);
                renderAll();
                return;
            }
            const addIds = [];
            const rmIds = [];
            for (const [gid, mode] of state.groupModalChanges.entries()) {
                if (mode === 'add') addIds.push(gid);
                else if (mode === 'remove') rmIds.push(gid);
            }
            const ok = batchUpdateBookGroups(state.groupModalBooks, {
                addGroupIds: addIds,
                removeGroupIds: rmIds,
            });
            closeGroupAssignModal();
            if (ok) toast('success', '世界书分组已更新');
            renderAll();
            return;
        }

        const bookRow = event.target.closest('[data-wigm-book]');
        if (bookRow && state.groupModalMode === 'pick-books') {
            const name = bookRow.dataset.wigmBook;
            if (name) {
                if (state.groupModalPickSet.has(name)) state.groupModalPickSet.delete(name);
                else state.groupModalPickSet.add(name);
                syncGroupModalPickUi(bookRow);
            }
            return;
        }

        const row = event.target.closest('[data-wigm-gid]');
        if (row) {
            const gid = row.dataset.wigmGid;
            const group = getWorldInfoGroupById(gid);
            if (!group) return;
            const cov = computeGroupCoverage(group, state.groupModalBooks);
            const cur = state.groupModalChanges.get(gid) || null;
            if (cur === 'add') {
                if (cov.state === 'none') state.groupModalChanges.delete(gid);
                else state.groupModalChanges.set(gid, 'remove');
            } else if (cur === 'remove') {
                if (cov.state === 'all') state.groupModalChanges.delete(gid);
                else state.groupModalChanges.set(gid, 'add');
            } else {
                if (cov.state === 'all') state.groupModalChanges.set(gid, 'remove');
                else state.groupModalChanges.set(gid, 'add');
            }
            renderGroupAssignModal();
        }
    });
}

/* ------------------------------------------------------------------ */
/* 条目跨书复制 / 移动弹窗（#st-wi-transfer-modal）                        */
/*   - 严格先写入目标世界书成功，移动模式再移除源条目并保存，绝不丢数据        */
/* ------------------------------------------------------------------ */

function allocateFreeEntryUid(bookData) {
    const entries = bookData?.entries || {};
    for (let uid = 0; uid < 1_000_000; uid++) {
        if (!(uid in entries)) return uid;
    }
    return Date.now();
}

function openTransferModal(mode, uids) {
    if (!state.selectedBook || !state.bookData?.entries) return;
    const validUids = [...new Set((uids ?? []).map(Number).filter(u => Number.isFinite(u) && Boolean(state.bookData.entries[u])))];
    if (validUids.length === 0) return;

    const candidates = state.books.filter(b => b !== state.selectedBook);
    if (candidates.length === 0) {
        toast('info', '当前没有其他世界书，请先新建一本再操作');
        return;
    }

    if (!state.transferModalEl) buildTransferModalDom();
    state.transferModalOpen = true;
    state.transferMode = mode === 'move' ? 'move' : 'copy';
    state.transferUids = validUids;
    state.transferQuery = '';
    state.transferTargetBook = '';
    state.transferBusy = false;

    const searchIn = state.transferModalEl.querySelector('.st-witm-search');
    if (searchIn) searchIn.value = '';
    state.transferModalEl.classList.add('is-open');
    state.transferModalEl.setAttribute('aria-hidden', 'false');
    renderTransferModal();
    searchIn?.focus();
}

function closeTransferModal() {
    if (!state.transferModalEl) return;
    window.clearTimeout(state.transferSearchTimer);
    state.transferSearchTimer = 0;
    state.transferModalOpen = false;
    state.transferUids = [];
    state.transferCandidateBooks = [];
    state.transferRenderedCount = 0;
    state.transferTargetBook = '';
    state.transferBusy = false;
    state.transferModalEl.classList.remove('is-open');
    state.transferModalEl.setAttribute('aria-hidden', 'true');
}

function getTransferCandidateBooks() {
    const boundMap = getBoundCharsMap();
    const q = state.transferQuery.trim().toLowerCase();
    return state.books
        .filter(name => {
            if (name === state.selectedBook) return false;
            if (!q) return true;
            const cNames = (boundMap.get(name) ?? []).map(c => c.name);
            return [name, ...cNames].join('\n').toLowerCase().includes(q);
        })
        .sort(
            (a, b) =>
                Number(state.globalActive.has(b)) - Number(state.globalActive.has(a)) ||
                zhCollator.compare(a, b),
        );
}

function buildTransferBookRowHtml(name, boundMap) {
    const selected = name === state.transferTargetBook;
    const isGlobal = state.globalActive.has(name);
    const boundChars = boundMap.get(name) ?? [];
    const metaBadge =
        boundChars.length > 0
            ? `<span class="st-wigm-diff is-mix" title="绑定角色：${esc(boundChars.map(c => c.name).join('、'))}"><i class="fa-solid fa-link"></i> ${esc(boundChars[0].name)}${boundChars.length > 1 ? ` +${boundChars.length - 1}` : ''}</span>`
            : `<span class="st-wigm-diff is-done">独立书</span>`;
    return `
        <button type="button" class="st-wigm-row st-witm-row${selected ? ' is-all' : ''}" data-witm-book="${esc(name)}">
            <span class="st-wigm-box st-witm-radio">${selected ? '<i class="fa-solid fa-check"></i>' : ''}</span>
            <span class="st-wi-nav-lamp${isGlobal ? ' is-on' : ''}" title="${isGlobal ? '全局已开启' : '未全局开启'}"></span>
            <span class="st-wigm-name">${esc(name)}</span>
            ${metaBadge}
        </button>`;
}

function appendTransferBookBatch(listEl, count = MODAL_LIST_BATCH) {
    if (!listEl) return;
    const books = state.transferCandidateBooks;
    const start = state.transferRenderedCount;
    if (start >= books.length) return;
    const end = Math.min(books.length, start + count);
    const boundMap = getBoundCharsMap();
    let html = '';
    for (let i = start; i < end; i++) {
        html += buildTransferBookRowHtml(books[i], boundMap);
    }
    listEl.insertAdjacentHTML('beforeend', html);
    state.transferRenderedCount = end;
}

function syncTransferSelectionUi(selectedRowEl = null) {
    const root = state.transferModalEl;
    if (!root || !state.transferModalOpen) return;
    const isMove = state.transferMode === 'move';
    const applyBtn = root.querySelector('[data-witm="apply"]');
    if (applyBtn) {
        const target = state.transferTargetBook;
        applyBtn.disabled = state.transferBusy || !target;
        applyBtn.textContent = state.transferBusy
            ? isMove
                ? '正在移动…'
                : '正在复制…'
            : target
              ? `${isMove ? '移动到' : '复制到'}「${target}」`
              : '请选择目标世界书';
    }
    const listEl = root.querySelector('.st-witm-list');
    if (!listEl) return;
    for (const prev of listEl.querySelectorAll('.st-witm-row.is-all')) {
        if (prev !== selectedRowEl) {
            prev.classList.remove('is-all');
            const box = prev.querySelector('.st-witm-radio');
            if (box) box.innerHTML = '';
        }
    }
    if (selectedRowEl) {
        selectedRowEl.classList.add('is-all');
        const box = selectedRowEl.querySelector('.st-witm-radio');
        if (box) box.innerHTML = '<i class="fa-solid fa-check"></i>';
    }
}

function renderTransferModal() {
    const root = state.transferModalEl;
    if (!root || !state.transferModalOpen) return;

    const isMove = state.transferMode === 'move';
    const uids = state.transferUids;
    const iconEl = root.querySelector('.st-witm-ico');
    const titleEl = root.querySelector('.st-witm-title');
    const subEl = root.querySelector('.st-witm-sub');
    const hintEl = root.querySelector('.st-witm-hint');
    const applyBtn = root.querySelector('[data-witm="apply"]');
    const cancelBtn = root.querySelector('[data-witm="close-btn"]');
    const listEl = root.querySelector('.st-witm-list');
    if (!listEl) return;

    if (iconEl) {
        iconEl.className = `fa-solid ${isMove ? 'fa-right-from-bracket' : 'fa-file-export'} st-witm-ico`;
    }
    if (titleEl) {
        titleEl.textContent = isMove ? '移动到其他世界书' : '复制到其他世界书';
    }
    if (subEl) {
        if (uids.length === 1) {
            const entry = state.bookData?.entries?.[uids[0]];
            subEl.textContent = entry ? `「${entryDisplayName(entry)}」` : '1 个条目';
        } else {
            subEl.textContent = `已选 ${uids.length} 个条目`;
        }
    }
    if (hintEl) {
        hintEl.textContent = isMove
            ? '移动后将从当前世界书移除原条目'
            : '复制后当前世界书中的原条目保持不变';
    }
    if (applyBtn) {
        const target = state.transferTargetBook;
        applyBtn.disabled = state.transferBusy || !target;
        applyBtn.textContent = state.transferBusy
            ? isMove
                ? '正在移动…'
                : '正在复制…'
            : target
              ? `${isMove ? '移动到' : '复制到'}「${target}」`
              : '请选择目标世界书';
    }
    if (cancelBtn) cancelBtn.disabled = state.transferBusy;

    const books = getTransferCandidateBooks();
    state.transferCandidateBooks = books;
    state.transferRenderedCount = 0;
    listEl.scrollTop = 0;

    if (books.length === 0) {
        listEl.innerHTML = `<div class="st-wi-empty-sm">${
            state.books.length <= 1 ? '没有其他可选的世界书。' : '没有匹配的目标世界书。'
        }</div>`;
        return;
    }

    listEl.innerHTML = '';
    appendTransferBookBatch(listEl, MODAL_LIST_BATCH);
}

async function executeEntryTransfer() {
    if (state.transferBusy) return;
    const targetBook = state.transferTargetBook;
    const mode = state.transferMode;
    const uids = [...state.transferUids];
    if (!targetBook || targetBook === state.selectedBook || uids.length === 0 || !state.bookData?.entries) return;

    state.transferBusy = true;
    renderTransferModal();

    try {
        // 先落盘当前书的最新未保存编辑，确保传输内容是最新的
        if (state.saveTimer) {
            await flushSave();
        }
        const sourceEntries = uids
            .map(uid => ({ uid, data: state.bookData?.entries?.[uid] }))
            .filter(item => Boolean(item.data));

        if (sourceEntries.length === 0) {
            closeTransferModal();
            return;
        }

        const mod = await getWiMod();
        const rawTarget = await mod.loadWorldInfo(targetBook);
        const targetData = rawTarget && typeof rawTarget === 'object' ? structuredClone(rawTarget) : { entries: {} };
        if (!targetData.entries || typeof targetData.entries !== 'object') {
            targetData.entries = {};
        }

        let nextTargetDisplayIdx = getMaxDisplayIndex(targetData.entries) + 1;
        let transferred = 0;
        for (const item of sourceEntries) {
            const cloned = structuredClone(item.data);
            delete cloned.uid;
            cloned.displayIndex = nextTargetDisplayIdx++;
            let destEntry = null;
            if (typeof mod.createWorldInfoEntry === 'function') {
                destEntry = mod.createWorldInfoEntry(targetBook, targetData);
            }
            if (destEntry && typeof destEntry === 'object') {
                Object.assign(destEntry, cloned);
            } else {
                const newUid = allocateFreeEntryUid(targetData);
                targetData.entries[newUid] = { ...cloned, uid: newUid };
            }
            transferred += 1;
        }

        // 1. 必须先确保目标书写入成功
        await mod.saveWorldInfo(targetBook, targetData, true);
        try {
            mod.reloadEditor?.(targetBook, false);
        } catch {
            /* 忽略 */
        }

        // 2. 仅当模式为「移动」且目标书已成功写入后，才从当前书移除源条目并保存
        if (mode === 'move') {
            for (const item of sourceEntries) {
                if (typeof mod.deleteWorldInfoEntry === 'function') {
                    await mod.deleteWorldInfoEntry(state.bookData, item.uid, { silent: true });
                } else {
                    delete state.bookData.entries[item.uid];
                }
                deleteOriginalEntry(state.bookData, item.uid);
                state.selectedEntryUids.delete(item.uid);
            }
            if (state.selectedUid !== null && !state.bookData.entries[state.selectedUid]) {
                const remaining = sortEntries(getEntriesArray(), getPrefs().wiSort);
                state.selectedUid = remaining[0]?.uid ?? null;
                state.contentExpanded = defaultContentExpanded();
            }
            if (state.selectedEntryUids.size === 0) {
                state.entrySelectMode = false;
            }
            await flushSave();
            renderEditorBanner();
            renderEntries();
            renderEditor();
        }

        closeTransferModal();
        toast(
            'success',
            `${mode === 'move' ? '已移动' : '已复制'} ${transferred} 个条目到「${targetBook}」`,
        );
    } catch (err) {
        log('跨书传输条目失败:', err);
        state.transferBusy = false;
        renderTransferModal();
        toast('error', `${mode === 'move' ? '移动' : '复制'}条目失败，源条目未被改动`);
    }
}

function buildTransferModalDom() {
    document.getElementById(TRANSFER_MODAL_ID)?.remove();
    const root = document.createElement('div');
    root.id = TRANSFER_MODAL_ID;
    root.className = 'st-shell-root';
    root.setAttribute('aria-hidden', 'true');
    root.innerHTML = `
        <div class="st-wigm-card" role="dialog" aria-label="转移世界书条目">
            <header class="st-wigm-head">
                <div class="st-wigm-title-wrap">
                    <i class="fa-solid fa-file-export st-witm-ico"></i>
                    <h3 class="st-witm-title">复制到其他世界书</h3>
                    <span class="st-wigm-sub st-witm-sub"></span>
                </div>
                <button type="button" class="st-icon-btn" data-witm="close" title="关闭"><i class="fa-solid fa-xmark"></i></button>
            </header>
            <div class="st-wigm-toolbar">
                <input type="search" class="st-wigm-search st-witm-search" placeholder="搜索目标世界书或关联角色…" autocomplete="off" spellcheck="false">
            </div>
            <div class="st-wigm-list st-witm-list"></div>
            <footer class="st-wigm-foot">
                <span class="st-wigm-hint st-witm-hint"></span>
                <div class="st-wigm-foot-ops">
                    <button type="button" class="st-btn st-btn-ghost" data-witm="close-btn">取消</button>
                    <button type="button" class="st-btn st-btn-primary" data-witm="apply" disabled>请选择目标世界书</button>
                </div>
            </footer>
        </div>`;

    document.body.appendChild(root);
    state.transferModalEl = root;

    const searchIn = root.querySelector('.st-witm-search');
    searchIn?.addEventListener('input', () => {
        state.transferQuery = searchIn.value;
        window.clearTimeout(state.transferSearchTimer);
        if (!state.transferQuery.trim()) {
            state.transferSearchTimer = 0;
            renderTransferModal();
            return;
        }
        state.transferSearchTimer = window.setTimeout(() => {
            state.transferSearchTimer = 0;
            renderTransferModal();
        }, 120);
    });

    const listEl = root.querySelector('.st-witm-list');
    listEl?.addEventListener(
        'scroll',
        () => {
            if (state.transferRenderedCount >= state.transferCandidateBooks.length) return;
            if (listEl.scrollTop + listEl.clientHeight >= listEl.scrollHeight - 240) {
                appendTransferBookBatch(listEl, MODAL_LIST_BATCH);
            }
        },
        { passive: true },
    );

    root.addEventListener('click', event => {
        if (state.transferBusy) return;
        if (event.target === root) return closeTransferModal();
        const act = event.target.closest('[data-witm]')?.dataset.witm;
        if (act === 'close' || act === 'close-btn') return closeTransferModal();
        if (act === 'apply') {
            void executeEntryTransfer();
            return;
        }
        const row = event.target.closest('[data-witm-book]');
        if (row) {
            const book = row.dataset.witmBook;
            if (book) {
                state.transferTargetBook = book;
                syncTransferSelectionUi(row);
            }
        }
    });
}

/* ------------------------------------------------------------------ */
/* 应用当前排序为 Order 弹窗（#st-wi-apply-order-modal，1:1 对齐原生）    */
/*   - 唯一允许批量写 order 的显式操作，含首尾预览与归零碰撞警告           */
/* ------------------------------------------------------------------ */

function openApplyOrderModal() {
    if (!state.selectedBook || !state.bookData?.entries) return;
    const total = getEntriesArray().length;
    if (total === 0) {
        toast('info', '当前世界书没有条目可设置顺序');
        return;
    }
    if (!state.applyOrderModalEl) buildApplyOrderModalDom();
    state.applyOrderModalOpen = true;
    state.applyOrderStart = 100;
    state.applyOrderStep = 1;
    state.applyOrderAsc = false;

    const root = state.applyOrderModalEl;
    const startIn = root.querySelector('.st-wiao-start');
    const stepIn = root.querySelector('.st-wiao-step');
    const ascIn = root.querySelector('.st-wiao-asc');
    if (startIn) startIn.value = String(state.applyOrderStart);
    if (stepIn) stepIn.value = String(state.applyOrderStep);
    if (ascIn) ascIn.checked = state.applyOrderAsc;

    root.classList.add('is-open');
    root.setAttribute('aria-hidden', 'false');
    renderApplyOrderModal();
    startIn?.focus();
    startIn?.select?.();
}

function closeApplyOrderModal() {
    if (!state.applyOrderModalEl) return;
    state.applyOrderModalOpen = false;
    state.applyOrderModalEl.classList.remove('is-open');
    state.applyOrderModalEl.setAttribute('aria-hidden', 'true');
}

function renderApplyOrderModal() {
    const root = state.applyOrderModalEl;
    if (!root || !state.applyOrderModalOpen) return;

    const prefs = getPrefs();
    const sortOpt = SORT_OPTIONS.find(o => o.id === prefs.wiSort) ?? SORT_OPTIONS[0];
    const grouped = Boolean(prefs.wiGroupByPos);
    const ordered = getAllEntriesInViewOrder(prefs.wiSort, grouped);
    const n = ordered.length;

    const start = Number(state.applyOrderStart);
    const step = Number(state.applyOrderStep);
    const asc = Boolean(state.applyOrderAsc);
    const valid = Number.isFinite(start) && start >= 0 && Number.isFinite(step) && step >= 1;

    const subEl = root.querySelector('.st-wiao-sub');
    const modeEl = root.querySelector('.st-wiao-mode');
    const warnEl = root.querySelector('.st-wiao-warn');
    const previewEl = root.querySelector('.st-wiao-preview');
    const applyBtn = root.querySelector('[data-wiao="apply"]');

    if (subEl) subEl.textContent = `共 ${n} 条`;
    if (modeEl) {
        modeEl.textContent = `当前排序：${sortOpt.label}${grouped ? '（按位置分组顺序）' : ''}`;
    }
    if (applyBtn) {
        applyBtn.disabled = !valid || n === 0;
    }

    if (!valid || n === 0) {
        if (warnEl) {
            warnEl.hidden = false;
            warnEl.textContent = '请输入有效的起始值（≥ 0）与步长（≥ 1）。';
        }
        if (previewEl) previewEl.innerHTML = '';
        return;
    }

    const rawLast = asc ? start + (n - 1) * step : start - (n - 1) * step;
    if (warnEl) {
        if (!asc && rawLast < 0) {
            const minStart = (n - 1) * step;
            warnEl.hidden = false;
            warnEl.innerHTML = `<i class="fa-solid fa-triangle-exclamation"></i><span>按当前设置，部分末尾条目的顺序值会降为 <strong>0</strong> 并产生重复。建议将起始值调至至少 <strong>${minStart}</strong>。</span>`;
        } else {
            warnEl.hidden = true;
            warnEl.innerHTML = '';
        }
    }

    if (previewEl) {
        const calcOrder = idx => (asc ? start + idx * step : Math.max(start - idx * step, 0));
        const indices = [];
        if (n <= 4) {
            for (let i = 0; i < n; i++) indices.push(i);
        } else {
            indices.push(0, 1, -1, n - 2, n - 1);
        }
        previewEl.innerHTML = indices
            .map(idx => {
                if (idx === -1) {
                    return `<div class="st-wiao-prev-ellipsis">… 中间省略 ${n - 4} 条 …</div>`;
                }
                const e = ordered[idx];
                const oldVal = entryNum(e.order, 100);
                const nextVal = calcOrder(idx);
                return `
                    <div class="st-wiao-prev-row">
                        <span class="st-wiao-prev-idx">#${idx + 1}</span>
                        <span class="st-wiao-prev-name">${esc(entryDisplayName(e))}</span>
                        <span class="st-wiao-prev-val">${oldVal} → <strong>${nextVal}</strong></span>
                    </div>`;
            })
            .join('');
    }
}

async function executeApplyCurrentOrder() {
    if (!state.selectedBook || !state.bookData?.entries) return;
    const start = Number(state.applyOrderStart);
    const step = Number(state.applyOrderStep);
    const asc = Boolean(state.applyOrderAsc);

    if (!Number.isFinite(start) || start < 0) {
        toast('error', '起始值必须是大于或等于 0 的数字');
        return;
    }
    if (!Number.isFinite(step) || step < 1) {
        toast('error', '步长必须是大于或等于 1 的数字');
        return;
    }

    const prefs = getPrefs();
    const ordered = getAllEntriesInViewOrder(prefs.wiSort, Boolean(prefs.wiGroupByPos));
    let updated = 0;

    ordered.forEach((entry, index) => {
        const nextOrder = asc ? start + index * step : Math.max(start - index * step, 0);
        if (entry.order === nextOrder) return;
        entry.order = nextOrder;
        syncOriginalEntryField(state.bookData, entry.uid, 'order', nextOrder);
        updated += 1;
    });

    closeApplyOrderModal();

    if (updated > 0) {
        renderEntries();
        renderEditor();
        await flushSave();
        toast('success', `已更新 ${updated} 个条目的顺序 (Order)`);
    } else {
        toast('info', '所有条目的顺序 (Order) 已是最新，无需修改');
    }
}

function buildApplyOrderModalDom() {
    document.getElementById(APPLY_ORDER_MODAL_ID)?.remove();
    const root = document.createElement('div');
    root.id = APPLY_ORDER_MODAL_ID;
    root.className = 'st-shell-root';
    root.setAttribute('aria-hidden', 'true');
    root.innerHTML = `
        <div class="st-wigm-card st-wiao-card" role="dialog" aria-label="应用当前排序为顺序">
            <header class="st-wigm-head">
                <div class="st-wigm-title-wrap">
                    <i class="fa-solid fa-arrow-down-9-1"></i>
                    <h3>应用当前排序为顺序 (Order)</h3>
                    <span class="st-wigm-sub st-wiao-sub"></span>
                </div>
                <button type="button" class="st-icon-btn" data-wiao="close" title="关闭"><i class="fa-solid fa-xmark"></i></button>
            </header>
            <div class="st-wiao-body">
                <div class="st-wiao-danger-note">
                    <i class="fa-solid fa-circle-info"></i>
                    <div>
                        <strong>此操作会改写全部条目的 Order 值，影响提示词注入顺序与预算优先级。</strong>
                        <span>默认降序排列，排在前面的条目将获得更大的 Order 值。</span>
                    </div>
                </div>
                <div class="st-wiao-mode"></div>
                <div class="st-wiao-fields">
                    <label class="st-wi-field">
                        <span>起始值 (Starting value)</span>
                        <input type="number" class="st-wiao-start" min="0" step="1" value="100">
                    </label>
                    <label class="st-wi-field">
                        <span>步长 (Step)</span>
                        <input type="number" class="st-wiao-step" min="1" step="1" value="1">
                    </label>
                </div>
                <label class="st-wi-chk st-wiao-asc-row">
                    <input type="checkbox" class="st-wiao-asc">
                    <span>升序排列（首条最小，依次递增）</span>
                </label>
                <div class="st-wiao-warn" hidden></div>
                <div class="st-wiao-preview-box">
                    <div class="st-wiao-preview-title">首尾顺序预览</div>
                    <div class="st-wiao-preview"></div>
                </div>
            </div>
            <footer class="st-wigm-foot">
                <span class="st-wigm-hint">确认后才会应用修改</span>
                <div class="st-wigm-foot-ops">
                    <button type="button" class="st-btn st-btn-ghost" data-wiao="close">取消</button>
                    <button type="button" class="st-btn st-btn-primary" data-wiao="apply">确认写入 Order</button>
                </div>
            </footer>
        </div>`;

    document.body.appendChild(root);
    state.applyOrderModalEl = root;

    const startIn = root.querySelector('.st-wiao-start');
    const stepIn = root.querySelector('.st-wiao-step');
    const ascIn = root.querySelector('.st-wiao-asc');

    startIn?.addEventListener('input', () => {
        state.applyOrderStart = startIn.value === '' ? NaN : Number(startIn.value);
        renderApplyOrderModal();
    });
    stepIn?.addEventListener('input', () => {
        state.applyOrderStep = stepIn.value === '' ? NaN : Number(stepIn.value);
        renderApplyOrderModal();
    });
    ascIn?.addEventListener('change', () => {
        state.applyOrderAsc = Boolean(ascIn.checked);
        renderApplyOrderModal();
    });

    root.addEventListener('click', event => {
        if (event.target === root) return closeApplyOrderModal();
        const act = event.target.closest('[data-wiao]')?.dataset.wiao;
        if (act === 'close') return closeApplyOrderModal();
        if (act === 'apply') void executeApplyCurrentOrder();
    });
}

/* ------------------------------------------------------------------ */
/* 第二层条目指针拖拽排序（桌面鼠标 + 手机触控全兼容，支持边缘自动滚动）   */
/* ------------------------------------------------------------------ */

function cancelActiveEntryDrag() {
    if (typeof state.entryDragCleanup === 'function') {
        const fn = state.entryDragCleanup;
        state.entryDragCleanup = null;
        fn();
    }
}

function bindEntryPointerDrag(listEl) {
    if (!listEl) return;

    listEl.addEventListener('pointerdown', event => {
        if (event.pointerType === 'mouse' && event.button !== 0) return;
        const handle = event.target.closest('.st-wi-edrag');
        if (!handle) return;
        const card = handle.closest('.st-wi-eitem');
        if (!card) return;
        const uid = Number(card.dataset.uid);
        if (!Number.isFinite(uid) || !state.bookData?.entries?.[uid]) return;

        event.preventDefault();
        cancelActiveEntryDrag();

        const draggedUids =
            state.entrySelectMode && state.selectedEntryUids.has(uid)
                ? [...state.selectedEntryUids].filter(u => Boolean(state.bookData?.entries?.[u]))
                : [uid];
        const draggedSet = new Set(draggedUids);
        const grouped = Boolean(getPrefs().wiGroupByPos);
        const sourceGroups = new Set(draggedUids.map(u => entryGroupInfo(state.bookData.entries[u]).key));
        if (grouped && sourceGroups.size > 1) {
            toast('info', '按位置分组时仅支持同组内拖拽排序，关闭分组后可自由排序');
            return;
        }
        const sourceGroupKey = grouped ? [...sourceGroups][0] : null;

        const pointerId = event.pointerId;
        const startX = event.clientX;
        const startY = event.clientY;
        let lastX = startX;
        let lastY = startY;
        let started = false;
        let ghost = null;
        let activeTargetEl = null;
        let activeTargetUid = null;
        let activeDropPos = null;
        let blockedCrossGroup = false;
        let scrollRaf = 0;

        const clearTargetMarks = () => {
            if (activeTargetEl) {
                activeTargetEl.classList.remove('is-drop-before', 'is-drop-after');
                activeTargetEl = null;
            }
            activeTargetUid = null;
            activeDropPos = null;
        };

        const updateHitTarget = (clientX, clientY) => {
            const hit = document.elementFromPoint(clientX, clientY);
            const item = hit?.closest?.('.st-wi-eitem');
            if (!item || !listEl.contains(item)) {
                clearTargetMarks();
                blockedCrossGroup = false;
                if (ghost) ghost.classList.remove('is-blocked');
                return;
            }
            const tUid = Number(item.dataset.uid);
            if (!Number.isFinite(tUid) || draggedSet.has(tUid)) {
                clearTargetMarks();
                blockedCrossGroup = false;
                if (ghost) ghost.classList.remove('is-blocked');
                return;
            }
            if (grouped && sourceGroupKey) {
                const tEntry = state.bookData?.entries?.[tUid];
                const tGroupKey = tEntry ? entryGroupInfo(tEntry).key : null;
                if (tGroupKey && tGroupKey !== sourceGroupKey) {
                    clearTargetMarks();
                    blockedCrossGroup = true;
                    if (ghost) ghost.classList.add('is-blocked');
                    return;
                }
            }
            blockedCrossGroup = false;
            if (ghost) ghost.classList.remove('is-blocked');

            const rect = item.getBoundingClientRect();
            const pos = clientY > rect.top + rect.height / 2 ? 'after' : 'before';
            if (activeTargetEl !== item || activeDropPos !== pos) {
                clearTargetMarks();
                activeTargetEl = item;
                activeTargetUid = tUid;
                activeDropPos = pos;
                item.classList.add(pos === 'after' ? 'is-drop-after' : 'is-drop-before');
            }
        };

        const stepAutoScroll = () => {
            scrollRaf = 0;
            if (!started || !listEl.isConnected) return;
            const rect = listEl.getBoundingClientRect();
            const edge = 44;
            let delta = 0;
            if (lastY < rect.top + edge) {
                delta = -Math.max(4, Math.round(((rect.top + edge - lastY) / edge) * 14));
            } else if (lastY > rect.bottom - edge) {
                delta = Math.max(4, Math.round(((lastY - (rect.bottom - edge)) / edge) * 14));
            }
            if (delta !== 0) {
                listEl.scrollTop += delta;
                updateHitTarget(lastX, lastY);
                scrollRaf = window.requestAnimationFrame(stepAutoScroll);
            }
        };

        const cleanup = () => {
            if (scrollRaf) {
                window.cancelAnimationFrame(scrollRaf);
                scrollRaf = 0;
            }
            window.removeEventListener('pointermove', onMove, true);
            window.removeEventListener('pointerup', onUp, true);
            window.removeEventListener('pointercancel', onCancel, true);
            clearTargetMarks();
            if (ghost) {
                ghost.remove();
                ghost = null;
            }
            document.body.classList.remove('st-dragging-wi-entry');
            listEl.querySelectorAll('.st-wi-eitem.is-dragging').forEach(el => el.classList.remove('is-dragging'));
            if (state.entryDragCleanup === cleanup) {
                state.entryDragCleanup = null;
            }
        };

        const beginDrag = () => {
            started = true;
            document.body.classList.add('st-dragging-wi-entry');
            listEl.querySelectorAll('.st-wi-eitem').forEach(el => {
                if (draggedSet.has(Number(el.dataset.uid))) el.classList.add('is-dragging');
            });
            ghost = document.createElement('div');
            ghost.className = 'st-wi-edrag-ghost';
            const label =
                draggedUids.length > 1
                    ? `拖动 ${draggedUids.length} 个条目`
                    : entryDisplayName(state.bookData.entries[uid]);
            ghost.innerHTML = `<i class="fa-solid fa-grip-vertical"></i><span>${esc(label)}</span>`;
            document.body.appendChild(ghost);
        };

        const onMove = ev => {
            if (ev.pointerId !== pointerId) return;
            lastX = ev.clientX;
            lastY = ev.clientY;
            if (!started) {
                if (Math.hypot(lastX - startX, lastY - startY) < 5) return;
                beginDrag();
            }
            ev.preventDefault();
            if (ghost) {
                ghost.style.transform = `translate3d(${Math.round(lastX + 14)}px, ${Math.round(lastY - 16)}px, 0)`;
            }
            updateHitTarget(lastX, lastY);
            if (!scrollRaf) {
                const rect = listEl.getBoundingClientRect();
                if (lastY < rect.top + 44 || lastY > rect.bottom - 44) {
                    scrollRaf = window.requestAnimationFrame(stepAutoScroll);
                }
            }
        };

        const onUp = ev => {
            if (ev.pointerId !== pointerId) return;
            const didStart = started;
            const tUid = activeTargetUid;
            const dropPos = activeDropPos;
            const wasBlocked = blockedCrossGroup;
            cleanup();
            if (!didStart) return;
            state.suppressEntryClickUntil = Date.now() + 260;
            if (wasBlocked) {
                toast('info', '按位置分组时仅支持同组内拖拽排序，关闭分组后可自由排序');
                return;
            }
            if (tUid !== null && dropPos) {
                void applyEntryDragReorder(draggedUids, tUid, dropPos);
            }
        };

        const onCancel = ev => {
            if (ev.pointerId !== pointerId) return;
            cleanup();
        };

        state.entryDragCleanup = cleanup;
        window.addEventListener('pointermove', onMove, { capture: true, passive: false });
        window.addEventListener('pointerup', onUp, true);
        window.addEventListener('pointercancel', onCancel, true);
    });
}

/* ------------------------------------------------------------------ */
/* 自动伸缩正文框（折叠时截断 360px，展开后无限自然高度无内滚动条）       */
/* ------------------------------------------------------------------ */

function syncContentBoxHeight() {
    const wrapEl = state.els?.editor;
    const scrollEl = wrapEl?.querySelector('.st-wi-ed-scroll');
    const wrap = wrapEl?.querySelector('.st-wi-content-wrap');
    const ta = wrapEl?.querySelector('.st-wi-textarea');
    const bar = wrapEl?.querySelector('.st-wi-expand-bar');
    const collapseBtn = wrapEl?.querySelector('[data-act="toggle-expand"]');
    if (!wrap || !ta) return;

    const prevScroll = scrollEl?.scrollTop ?? 0;
    const prevWrapScroll = wrapEl?.scrollTop ?? 0;
    const supportsFieldSizing =
        typeof CSS !== 'undefined' && typeof CSS.supports === 'function' && CSS.supports('field-sizing', 'content');

    wrap.classList.remove('is-collapsed');
    const cs = getComputedStyle(ta);
    const borderY = (parseFloat(cs.borderTopWidth) || 0) + (parseFloat(cs.borderBottomWidth) || 0);

    let naturalH;
    if (supportsFieldSizing) {
        ta.style.height = '';
        naturalH = Math.max(180, Math.ceil(Math.max(ta.offsetHeight, ta.scrollHeight + borderY)));
    } else {
        ta.style.height = '0px';
        naturalH = Math.max(180, Math.ceil(ta.scrollHeight + borderY + 12));
    }

    const isLong = naturalH > COLLAPSE_HEIGHT_PX + 24;
    const collapsed = isLong && !state.contentExpanded;

    wrap.classList.toggle('is-long', isLong);
    wrap.classList.toggle('is-collapsed', collapsed);
    wrap.classList.toggle('is-expanded', isLong && state.contentExpanded);

    if (collapsed) {
        ta.style.height = `${COLLAPSE_HEIGHT_PX}px`;
    } else if (supportsFieldSizing) {
        ta.style.height = '';
        const extraOverflow = ta.scrollHeight - ta.clientHeight;
        if (extraOverflow > 2) {
            ta.style.height = `${Math.ceil(ta.scrollHeight + borderY + 16)}px`;
        }
    } else {
        ta.style.height = `${naturalH}px`;
        const pass2 = Math.ceil(ta.scrollHeight + borderY + 16);
        if (pass2 > naturalH) {
            ta.style.height = `${pass2}px`;
        }
    }

    if (bar) bar.hidden = !collapsed;
    if (collapseBtn) {
        collapseBtn.hidden = !isLong;
        collapseBtn.innerHTML = state.contentExpanded
            ? '<i class="fa-solid fa-compress"></i> 收起长文'
            : '<i class="fa-solid fa-expand"></i> 展开全文';
    }

    if (scrollEl) scrollEl.scrollTop = prevScroll;
    if (wrapEl) wrapEl.scrollTop = prevWrapScroll;
}

/* ------------------------------------------------------------------ */
/* 统一悬浮菜单系统（更多选项 / 单本操作 / 关联角色列表 / 条目筛选）      */
/* ------------------------------------------------------------------ */

function closeWiPopMenu() {
    if (state.popOutsideHandler) {
        document.removeEventListener('pointerdown', state.popOutsideHandler, true);
        state.popOutsideHandler = null;
    }
    if (state.popMenu?.anchor) {
        state.popMenu.anchor.classList.remove('is-pop-open');
        state.popMenu.anchor.setAttribute('aria-expanded', 'false');
    }
    if (state.popMenu?.el) {
        state.popMenu.el.remove();
    }
    state.popMenu = null;
}

function positionWiPopMenu(pop, anchor, { align = 'end' } = {}) {
    if (!pop || !anchor) return;
    const rect = anchor.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const pad = 8;
    const gap = 6;

    pop.style.left = '0px';
    pop.style.top = '0px';
    const pw = pop.offsetWidth;
    const ph = pop.offsetHeight;

    let left = align === 'start' ? rect.left : rect.right - pw;
    left = Math.max(pad, Math.min(vw - pw - pad, left));

    let top = rect.bottom + gap;
    if (top + ph > vh - pad) {
        const above = rect.top - ph - gap;
        if (above >= pad) top = above;
        else top = Math.max(pad, vh - ph - pad);
    }

    pop.style.left = `${Math.round(left)}px`;
    pop.style.top = `${Math.round(top)}px`;
}

function buildEntriesFilterPopHtml() {
    const prefs = getPrefs();
    const sortId = SORT_OPTIONS.some(o => o.id === prefs.wiSort) ? prefs.wiSort : 'priority';
    const grouped = Boolean(prefs.wiGroupByPos);
    const groupEls = [...(state.els?.entryList?.querySelectorAll('.st-wi-group') ?? [])];
    const allCollapsed = groupEls.length > 1 && groupEls.every(g => g.classList.contains('is-collapsed'));
    const hasActiveFilter = state.entryFilter !== 'all' || state.posFilter !== 'all';

    const statusItems = [
        { id: 'all', label: '全部' },
        { id: 'enabled', label: '开启' },
        { id: 'constant', label: '蓝灯' },
        { id: 'keyword', label: '绿灯' },
        { id: 'vectorized', label: '紫灯' },
        { id: 'disabled', label: '未开' },
    ];

    return `
        <div class="st-wi-pop-head">
            <span>筛选与排序</span>
            ${hasActiveFilter ? `<button type="button" class="st-wi-link-btn" data-wipop="reset-entry-filter">重置</button>` : ''}
        </div>
        <div class="st-wi-pop-sec">
            <span class="st-wi-pop-label">条目状态</span>
            <div class="st-wi-pop-pills">
                ${statusItems
                    .map(
                        s => `<button type="button" class="st-wi-pop-pill${state.entryFilter === s.id ? ' is-active' : ''}" data-wipop="set-ef" data-val="${s.id}">${s.label}</button>`,
                    )
                    .join('')}
            </div>
        </div>
        <div class="st-wi-pop-sec">
            <span class="st-wi-pop-label">注入位置</span>
            <select class="st-wi-pop-sel" data-wipop-change="pos">
                ${POS_FILTERS.map(f => `<option value="${f.id}"${state.posFilter === f.id ? ' selected' : ''}>${f.label}</option>`).join('')}
            </select>
        </div>
        <div class="st-wi-pop-sec">
            <span class="st-wi-pop-label">排序方式</span>
            <select class="st-wi-pop-sel" data-wipop-change="sort">
                ${SORT_OPTIONS.map(s => `<option value="${s.id}"${sortId === s.id ? ' selected' : ''}>${grouped ? '组内 · ' : ''}${s.label}</option>`).join('')}
            </select>
        </div>
        <div class="st-wi-pop-sep"></div>
        <button type="button" class="st-wi-pop-item${grouped ? ' is-active' : ''}" data-wipop="toggle-group">
            <i class="fa-solid fa-layer-group"></i>
            <span>按注入位置分组</span>
            ${grouped ? '<i class="fa-solid fa-check st-wi-pop-chk"></i>' : ''}
        </button>
        ${
            grouped && groupEls.length > 1
                ? `<button type="button" class="st-wi-pop-item" data-wipop="toggle-all-groups">
                       <i class="fa-solid ${allCollapsed ? 'fa-angles-down' : 'fa-angles-up'}"></i>
                       <span>${allCollapsed ? '展开全部位置分组' : '折叠全部位置分组'}</span>
                   </button>`
                : ''
        }`;
}

function buildHubMorePopHtml() {
    const isMob = window.innerWidth <= PC_TWO_COL_MIN_WIDTH;
    const disabledByBoundView = state.hubFilter === 'bound';
    const hasBindEmbedded = typeof state.onBindEmbeddedWorlds === 'function';

    if (!isMob) {
        return `
            ${
                hasBindEmbedded
                    ? `<button type="button" class="st-wi-pop-item" data-wipop="bind-embedded-worlds">
                           <i class="fa-solid fa-book-bookmark"></i>
                           <span>绑定内嵌世界书</span>
                       </button>`
                    : ''
            }
            <button type="button" class="st-wi-pop-item" data-wipop="legacy-wi">
                <i class="fa-solid fa-sliders"></i>
                <span>全局扫描设置</span>
            </button>`;
    }

    return `
        <button type="button" class="st-wi-pop-item${state.bookSelectMode ? ' is-active' : ''}" data-wipop="toggle-book-select">
            <i class="fa-regular fa-square-check"></i>
            <span>${state.bookSelectMode ? '退出多选' : '多选世界书'}</span>
        </button>
        <button type="button" class="st-wi-pop-item" data-wipop="import-book">
            <i class="fa-solid fa-file-arrow-up"></i>
            <span>导入世界书</span>
        </button>
        ${
            hasBindEmbedded
                ? `<button type="button" class="st-wi-pop-item" data-wipop="bind-embedded-worlds">
                       <i class="fa-solid fa-book-bookmark"></i>
                       <span>绑定内嵌世界书</span>
                   </button>`
                : ''
        }
        <div class="st-wi-pop-sep"></div>
        <button type="button" class="st-wi-pop-item${state.hideBound && !disabledByBoundView ? ' is-active' : ''}" data-wipop="toggle-hide-bound"${disabledByBoundView ? ' disabled' : ''}>
            <i class="fa-solid fa-link-slash"></i>
            <span>隐藏角色绑定</span>
            ${state.hideBound && !disabledByBoundView ? '<i class="fa-solid fa-check st-wi-pop-chk"></i>' : ''}
        </button>
        <div class="st-wi-pop-sec">
            <span class="st-wi-pop-label">排序方式</span>
            <div class="st-wi-pop-pills">
                ${BOOK_SORT_OPTIONS.map(
                    o => `<button type="button" class="st-wi-pop-pill${state.bookSort === o.id ? ' is-active' : ''}" data-wipop="set-book-sort" data-val="${o.id}">${o.label}</button>`,
                ).join('')}
            </div>
        </div>
        <div class="st-wi-pop-sec">
            <span class="st-wi-pop-label">展示方式</span>
            <div class="st-wi-pop-pills is-cols-2">
                <button type="button" class="st-wi-pop-pill${state.bookView === 'grid' ? ' is-active' : ''}" data-wipop="set-book-view" data-val="grid">
                    <i class="fa-solid fa-table-cells-large"></i> 卡片
                </button>
                <button type="button" class="st-wi-pop-pill${state.bookView === 'list' ? ' is-active' : ''}" data-wipop="set-book-view" data-val="list">
                    <i class="fa-solid fa-bars-staggered"></i> 列表
                </button>
            </div>
        </div>
        <div class="st-wi-pop-sep"></div>
        <button type="button" class="st-wi-pop-item" data-wipop="legacy-wi">
            <i class="fa-solid fa-sliders"></i>
            <span>全局扫描设置</span>
        </button>`;
}

function buildBookMorePopHtml(bookName) {
    const activeGroup = state.hubFilter === 'group' ? getWorldInfoGroupById(state.hubGroupId) : null;
    const inCustomGroup = Boolean(activeGroup);
    return `
        <button type="button" class="st-wi-pop-item" data-wipop="assign-book-groups" data-book="${esc(bookName)}">
            <i class="fa-solid fa-folder-tree"></i>
            <span>管理分组</span>
        </button>
        ${
            inCustomGroup
                ? `<button type="button" class="st-wi-pop-item" data-wipop="remove-book-group" data-book="${esc(bookName)}" data-group-id="${esc(activeGroup.id)}">
                       <i class="fa-solid fa-folder-minus"></i>
                       <span>移出当前分组</span>
                   </button>`
                : ''
        }
        <div class="st-wi-pop-sep"></div>
        <button type="button" class="st-wi-pop-item" data-wipop="rename-one-book" data-book="${esc(bookName)}">
            <i class="fa-solid fa-pen"></i>
            <span>重命名</span>
        </button>
        <button type="button" class="st-wi-pop-item" data-wipop="dup-one-book" data-book="${esc(bookName)}">
            <i class="fa-regular fa-clone"></i>
            <span>复制整本</span>
        </button>
        <button type="button" class="st-wi-pop-item" data-wipop="export-one-book" data-book="${esc(bookName)}">
            <i class="fa-solid fa-download"></i>
            <span>导出 JSON</span>
        </button>
        <div class="st-wi-pop-sep"></div>
        <button type="button" class="st-wi-pop-item is-danger" data-wipop="delete-one-book" data-book="${esc(bookName)}">
            <i class="fa-regular fa-trash-can"></i>
            <span>删除世界书</span>
        </button>`;
}

function buildBookCharsPopHtml(bookName) {
    const boundChars = getBoundCharsMap().get(bookName) ?? [];
    if (boundChars.length === 0) {
        return `<div class="st-wi-pop-empty">未绑定角色卡</div>`;
    }
    return `
        <div class="st-wi-pop-head">
            <span>关联角色 (${boundChars.length})</span>
        </div>
        <div class="st-wi-pop-chars">
            ${boundChars
                .map(c => {
                    const thumb = c.thumb || (c.ch ? coverUrl(c.ch) : '');
                    const av = thumb
                        ? `<img class="st-wi-bchar-av" src="${esc(thumb)}" alt="" loading="lazy" decoding="async" draggable="false">`
                        : `<i class="fa-solid fa-user"></i>`;
                    return `<button type="button" class="st-wi-pop-item" data-wipop="open-char" data-char-idx="${c.idx}">
                                ${av}
                                <span>${esc(c.name)}</span>
                                ${c.isAux ? '<em class="st-wi-bchar-aux">辅</em>' : ''}
                            </button>`;
                })
                .join('')}
        </div>`;
}

function buildGroupMorePopHtml(groupId) {
    const group = getWorldInfoGroupById(groupId);
    if (!group) return '';
    const stats = getGroupActiveStats(group);
    const isProtected = isBackupWorldInfoGroup(group);
    return `
        <button type="button" class="st-wi-pop-item" data-wipop="pick-group-books" data-group-id="${esc(group.id)}">
            <i class="fa-solid fa-plus"></i>
            <span>添加 / 管理书目</span>
        </button>
        <button type="button" class="st-wi-pop-item" data-wipop="group-open-all" data-group-id="${esc(group.id)}"${stats.total === 0 || stats.status === 'all' ? ' disabled' : ''}>
            <i class="fa-solid fa-toggle-on"></i>
            <span>本组全开</span>
        </button>
        <button type="button" class="st-wi-pop-item" data-wipop="group-close-all" data-group-id="${esc(group.id)}"${stats.activeCount === 0 ? ' disabled' : ''}>
            <i class="fa-solid fa-toggle-off"></i>
            <span>本组全关</span>
        </button>
        <div class="st-wi-pop-sep"></div>
        ${
            isProtected
                ? ''
                : `<button type="button" class="st-wi-pop-item" data-wipop="rename-group" data-group-id="${esc(group.id)}">
                       <i class="fa-solid fa-pen"></i>
                       <span>重命名分组</span>
                   </button>`
        }
        <button type="button" class="st-wi-pop-item" data-wipop="toggle-hub-group-color">
            <i class="fa-solid fa-palette"></i>
            <span>更改颜色</span>
        </button>
        ${
            isProtected
                ? ''
                : `<div class="st-wi-pop-sep"></div>
                   <button type="button" class="st-wi-pop-item is-danger" data-wipop="delete-group" data-group-id="${esc(group.id)}">
                       <i class="fa-regular fa-trash-can"></i>
                       <span>删除分组</span>
                   </button>`
        }`;
}

function buildEntriesMorePopHtml() {
    const isMob = window.innerWidth <= PC_TWO_COL_MIN_WIDTH;
    const book = state.selectedBook;
    if (!isMob) {
        return `
            <button type="button" class="st-wi-pop-item" data-wipop="backfill-memos">
                <i class="fa-solid fa-notes-medical"></i>
                <span>补全空标题</span>
            </button>
            <button type="button" class="st-wi-pop-item" data-wipop="apply-order">
                <i class="fa-solid fa-arrow-down-9-1"></i>
                <span>应用排序为顺序</span>
            </button>`;
    }
    return `
        <button type="button" class="st-wi-pop-item${state.entrySelectMode ? ' is-active' : ''}" data-wipop="toggle-entry-select">
            <i class="fa-regular fa-square-check"></i>
            <span>${state.entrySelectMode ? '退出多选' : '多选条目'}</span>
        </button>
        <button type="button" class="st-wi-pop-item" data-wipop="backfill-memos">
            <i class="fa-solid fa-notes-medical"></i>
            <span>补全空标题</span>
        </button>
        <button type="button" class="st-wi-pop-item" data-wipop="apply-order">
            <i class="fa-solid fa-arrow-down-9-1"></i>
            <span>应用排序为顺序</span>
        </button>
        ${
            book
                ? `<div class="st-wi-pop-sep"></div>
                   <button type="button" class="st-wi-pop-item" data-wipop="assign-book-groups" data-book="${esc(book)}">
                       <i class="fa-solid fa-folder-tree"></i>
                       <span>管理分组</span>
                   </button>
                   <button type="button" class="st-wi-pop-item" data-wipop="refresh-book">
                       <i class="fa-solid fa-arrows-rotate"></i>
                       <span>重新加载</span>
                   </button>
                   <button type="button" class="st-wi-pop-item" data-wipop="rename-book">
                       <i class="fa-solid fa-pen"></i>
                       <span>重命名世界书</span>
                   </button>
                   <button type="button" class="st-wi-pop-item" data-wipop="dup-book">
                       <i class="fa-regular fa-clone"></i>
                       <span>复制整本</span>
                   </button>
                   <button type="button" class="st-wi-pop-item" data-wipop="export-book">
                       <i class="fa-solid fa-download"></i>
                       <span>导出 JSON</span>
                   </button>
                   <div class="st-wi-pop-sep"></div>
                   <button type="button" class="st-wi-pop-item is-danger" data-wipop="del-book">
                       <i class="fa-regular fa-trash-can"></i>
                       <span>删除世界书</span>
                   </button>`
                : ''
        }`;
}

function buildEditorMorePopHtml() {
    return `
        <button type="button" class="st-wi-pop-item" data-wipop="copy-entry-to-book">
            <i class="fa-solid fa-file-export"></i>
            <span>复制到其他世界书</span>
        </button>
        <button type="button" class="st-wi-pop-item" data-wipop="move-entry-to-book">
            <i class="fa-solid fa-right-from-bracket"></i>
            <span>移动到其他世界书</span>
        </button>
        <button type="button" class="st-wi-pop-item" data-wipop="dup-entry">
            <i class="fa-regular fa-copy"></i>
            <span>在本书内复制</span>
        </button>
        <div class="st-wi-pop-sep"></div>
        <button type="button" class="st-wi-pop-item is-danger" data-wipop="del-entry">
            <i class="fa-regular fa-trash-can"></i>
            <span>删除此条目</span>
        </button>`;
}

function openWiPopMenu(type, anchor, payload = null, { align = 'end', wide = false } = {}) {
    if (!state.els?.studio || !anchor) return;
    if (state.popMenu && state.popMenu.type === type && state.popMenu.anchor === anchor) {
        closeWiPopMenu();
        return;
    }
    closeWiPopMenu();

    let html = '';
    if (type === 'hub-more') html = buildHubMorePopHtml();
    else if (type === 'book-more') html = buildBookMorePopHtml(payload);
    else if (type === 'book-chars') html = buildBookCharsPopHtml(payload);
    else if (type === 'group-more') html = buildGroupMorePopHtml(payload);
    else if (type === 'entries-more') html = buildEntriesMorePopHtml();
    else if (type === 'entries-filter') html = buildEntriesFilterPopHtml();
    else if (type === 'editor-more') html = buildEditorMorePopHtml();
    if (!html) return;

    const pop = document.createElement('div');
    pop.className = `st-wi-pop-menu${wide ? ' is-wide' : ''}`;
    pop.setAttribute('role', 'menu');
    pop.dataset.popType = type;
    pop.innerHTML = html;

    state.els.studio.appendChild(pop);
    anchor.classList.add('is-pop-open');
    anchor.setAttribute('aria-expanded', 'true');
    positionWiPopMenu(pop, anchor, { align });

    const refreshCurrentPop = () => {
        if (!state.popMenu || state.popMenu.el !== pop) return;
        if (type === 'entries-filter') pop.innerHTML = buildEntriesFilterPopHtml();
        else if (type === 'hub-more') pop.innerHTML = buildHubMorePopHtml();
        positionWiPopMenu(pop, anchor, { align });
    };

    pop.addEventListener('change', event => {
        const target = event.target;
        if (!(target instanceof HTMLSelectElement)) return;
        const kind = target.dataset.wipopChange;
        if (kind === 'pos') {
            state.posFilter = target.value;
            if (state.els?.posSelect) state.els.posSelect.value = state.posFilter;
            renderEntries({ resetScroll: true });
            refreshCurrentPop();
        } else if (kind === 'sort') {
            setPref('wiSort', target.value);
            renderEntries({ resetScroll: true });
            refreshCurrentPop();
        }
    });

    pop.addEventListener('click', event => {
        event.stopPropagation();
        const btn = event.target.closest('[data-wipop]');
        if (!btn || btn.disabled) return;
        const act = btn.dataset.wipop;

        if (act === 'set-ef') {
            state.entryFilter = btn.dataset.val || 'all';
            renderEntries({ resetScroll: true });
            refreshCurrentPop();
            return;
        }
        if (act === 'reset-entry-filter') {
            state.entryFilter = 'all';
            state.posFilter = 'all';
            if (state.els?.posSelect) state.els.posSelect.value = 'all';
            renderEntries({ resetScroll: true });
            refreshCurrentPop();
            return;
        }
        if (act === 'toggle-group') {
            setPref('wiGroupByPos', !getPrefs().wiGroupByPos);
            renderEntries();
            refreshCurrentPop();
            return;
        }
        if (act === 'toggle-all-groups') {
            const groupEls = [...(state.els?.entryList?.querySelectorAll('.st-wi-group') ?? [])];
            const keys = groupEls.map(g => g.dataset.wiGroup).filter(Boolean);
            const allCollapsed = keys.length > 0 && keys.every(k => state.collapsedGroups.has(k));
            for (const g of groupEls) {
                const k = g.dataset.wiGroup;
                if (!k) continue;
                if (allCollapsed) {
                    state.collapsedGroups.delete(k);
                    g.classList.remove('is-collapsed');
                } else {
                    state.collapsedGroups.add(k);
                    g.classList.add('is-collapsed');
                }
            }
            if (allCollapsed && entryPager.active) {
                flushMoreEntries(ENTRY_BATCH_SIZE);
            }
            syncCollapseAllGroupsButton();
            refreshCurrentPop();
            return;
        }
        if (act === 'toggle-hide-bound') {
            state.hideBound = !state.hideBound;
            setPref('wiHideBound', state.hideBound);
            renderHubMain();
            refreshCurrentPop();
            return;
        }
        if (act === 'set-book-sort') {
            const next = btn.dataset.val || 'name_asc';
            state.bookSort = next;
            setPref('wiBookSort', next);
            renderHubMain();
            refreshCurrentPop();
            return;
        }
        if (act === 'set-book-view') {
            const next = btn.dataset.val === 'list' ? 'list' : 'grid';
            state.bookView = next;
            setPref('wiBookView', next);
            renderHubMain();
            refreshCurrentPop();
            return;
        }

        closeWiPopMenu();

        if (act === 'toggle-book-select') {
            if (state.bookSelectMode) exitBookSelectMode();
            else enterBookSelectMode();
        } else if (act === 'import-book') {
            void state.onOpenBatchImport?.();
        } else if (act === 'bind-embedded-worlds') {
            void state.onBindEmbeddedWorlds?.();
        } else if (act === 'legacy-wi') {
            void state.onOpenLegacy?.();
        } else if (act === 'assign-book-groups') {
            openGroupAssignModal([btn.dataset.book]);
        } else if (act === 'remove-book-group') {
            const book = btn.dataset.book;
            const gid = btn.dataset.groupId;
            if (book && gid) {
                const g = getWorldInfoGroupById(gid);
                const n = removeBooksFromWorldInfoGroup(gid, [book]);
                if (n > 0) toast('success', `已将「${book}」移出分组「${g?.name ?? ''}」`);
                renderHub();
            }
        } else if (act === 'rename-one-book') {
            void renameBookByName(btn.dataset.book);
        } else if (act === 'dup-one-book') {
            void duplicateBookByName(btn.dataset.book, { openAfter: false });
        } else if (act === 'export-one-book') {
            void exportBooks([btn.dataset.book]);
        } else if (act === 'delete-one-book') {
            deleteBooksWithConfirm([btn.dataset.book]);
        } else if (act === 'open-char') {
            state.onOpenCharDetail?.(Number(btn.dataset.charIdx));
        } else if (act === 'pick-group-books') {
            openGroupBooksPickerModal(btn.dataset.groupId);
        } else if (act === 'group-open-all') {
            void toggleGroupGlobal(btn.dataset.groupId, true);
        } else if (act === 'group-close-all') {
            void toggleGroupGlobal(btn.dataset.groupId, false);
        } else if (act === 'rename-group') {
            void promptRenameGroup(btn.dataset.groupId);
        } else if (act === 'toggle-hub-group-color') {
            state.hubGroupColorOpen = !state.hubGroupColorOpen;
            renderGroupContextBanner();
        } else if (act === 'delete-group') {
            void deleteGroupsWithConfirm([btn.dataset.groupId]);
        } else if (act === 'toggle-entry-select') {
            if (state.entrySelectMode) exitEntrySelectMode();
            else enterEntrySelectMode();
        } else if (act === 'backfill-memos') {
            void backfillEmptyMemos();
        } else if (act === 'apply-order') {
            openApplyOrderModal();
        } else if (act === 'refresh-book') {
            void refreshCurrentBook();
        } else if (act === 'rename-book') {
            void renameCurrentBook();
        } else if (act === 'dup-book') {
            void duplicateCurrentBook();
        } else if (act === 'export-book') {
            void exportBooks([state.selectedBook]);
        } else if (act === 'del-book') {
            deleteBooksWithConfirm([state.selectedBook]);
        } else if (act === 'copy-entry-to-book') {
            openTransferModal('copy', [state.selectedUid]);
        } else if (act === 'move-entry-to-book') {
            openTransferModal('move', [state.selectedUid]);
        } else if (act === 'dup-entry') {
            void duplicateSelectedEntry();
        } else if (act === 'del-entry') {
            void deleteSelectedEntry();
        }
    });

    state.popMenu = { type, el: pop, anchor, payload };
    state.popOutsideHandler = event => {
        if (pop.contains(event.target) || anchor.contains(event.target)) return;
        closeWiPopMenu();
    };
    document.addEventListener('pointerdown', state.popOutsideHandler, true);
}

/* ------------------------------------------------------------------ */
/* 第一层渲染：分组侧栏 / 全局已开启条 / 世界书网格 / 批量栏              */
/* ------------------------------------------------------------------ */

function buildHubSharedContext() {
    const groups = getWorldInfoGroups();
    const bookSet = new Set(state.books);
    const boundMap = getBoundCharsMap();
    const bookGroupsMap = buildBookToGroupsMap(groups);
    const groupStatsMap = new Map();
    for (let i = 0; i < groups.length; i++) {
        const g = groups[i];
        groupStatsMap.set(g.id, getGroupActiveStats(g, bookSet));
    }
    return { groups, bookSet, boundMap, bookGroupsMap, groupStatsMap };
}

function renderGroupSidebar(shared = null) {
    const els = state.els;
    if (!els) return;

    const boundMap = shared?.boundMap || getBoundCharsMap();
    const groups = shared?.groups || getWorldInfoGroups();
    const bookSet = shared?.bookSet || new Set(state.books);
    const groupStatsMap = shared?.groupStatsMap || null;
    const validGroupIds = new Set(groups.map(g => g.id));
    for (const id of [...state.selectedGroupIds]) {
        if (!validGroupIds.has(id)) state.selectedGroupIds.delete(id);
    }

    const groupedBooks = new Set();
    for (let i = 0; i < groups.length; i++) {
        const gb = groups[i].books;
        for (let j = 0; j < gb.length; j++) groupedBooks.add(gb[j]);
    }

    const totalCount = state.books.length;
    let activeCount = 0;
    let boundCount = 0;
    let ungroupedCount = 0;
    for (let i = 0; i < state.books.length; i++) {
        const b = state.books[i];
        if (state.globalActive.has(b)) activeCount += 1;
        if ((boundMap.get(b)?.length ?? 0) > 0) boundCount += 1;
        if (!groupedBooks.has(b)) ungroupedCount += 1;
    }

    const statsOf = g => groupStatsMap?.get(g.id) || getGroupActiveStats(g, bookSet);

    els.studio.classList.toggle('is-wi-group-selecting', state.groupSelectMode);

    const dragBookCnt = state.draggingBooks.length;
    const dropAddText = dragBookCnt > 1 ? `+ 入组 ${dragBookCnt} 本` : '+ 加入';
    const dropGlobalText = dragBookCnt > 1 ? `开启 ${dragBookCnt} 本` : '全局开启';

    let html = `
        <div class="st-wi-glist-group">
            <button type="button" class="st-wi-nav-item${state.hubFilter === 'all' ? ' is-active' : ''}" data-hub-filter="all">
                <i class="fa-solid fa-book-atlas st-wi-nav-ico"></i>
                <span class="st-wi-nav-name">全部世界书</span>
                <span class="st-wi-nav-cnt">${totalCount}</span>
            </button>
            <button type="button" class="st-wi-nav-item${state.hubFilter === 'active' ? ' is-active' : ''}" data-hub-filter="active" data-drop-wi-global="1">
                <span class="st-wi-nav-lamp${activeCount > 0 ? ' is-on' : ''}"></span>
                <span class="st-wi-nav-name">已全局开启</span>
                <span class="st-wi-drop-badge">${dropGlobalText}</span>
                <span class="st-wi-nav-cnt${activeCount > 0 ? ' is-on' : ''}">${activeCount}</span>
            </button>
            <button type="button" class="st-wi-nav-item${state.hubFilter === 'bound' ? ' is-active' : ''}" data-hub-filter="bound">
                <i class="fa-solid fa-link st-wi-nav-ico"></i>
                <span class="st-wi-nav-name">角色已绑定</span>
                <span class="st-wi-nav-cnt">${boundCount}</span>
            </button>
            <button type="button" class="st-wi-nav-item${state.hubFilter === 'ungrouped' ? ' is-active' : ''}" data-hub-filter="ungrouped">
                <i class="fa-regular fa-folder st-wi-nav-ico"></i>
                <span class="st-wi-nav-name">未分组</span>
                <span class="st-wi-nav-cnt">${ungroupedCount}</span>
            </button>
        </div>

        <div class="st-wi-groups-zone">
            <div class="st-wi-zone-head">
                <span class="st-wi-zone-label">${state.groupSelectMode ? `已选 ${state.selectedGroupIds.size} 个` : '世界书分组'}</span>
                <div class="st-wi-zone-ops">
                    <button type="button" class="st-wi-head-pill st-wi-gselect-btn${state.groupSelectMode ? ' is-active' : ''}" data-act="toggle-group-select" title="${state.groupSelectMode ? '退出分组多选' : '多选分组'}">
                        <i class="fa-regular fa-square-check"></i><span>${state.groupSelectMode ? '退出' : '多选'}</span>
                    </button>
                    <button type="button" class="st-wi-head-pill" data-act="new-group" data-drop-wi-create-group="1" title="新建分组">
                        <i class="fa-solid fa-plus"></i><span>新建</span>
                    </button>
                </div>
            </div>
            <div class="st-wi-drag-tip"><i class="fa-solid fa-folder-plus"></i> ${dragBookCnt > 1 ? `拖到下方分组加入 ${dragBookCnt} 本世界书` : '拖到下方分组或「新建」入组'}</div>`;

    if (groups.length > 0) {
        html += `<div class="st-wi-glist-group">`;
        for (const g of groups) {
            const active = state.hubFilter === 'group' && state.hubGroupId === g.id;
            const selected = state.groupSelectMode && state.selectedGroupIds.has(g.id);
            const stats = statsOf(g);
            const swTitle =
                stats.status === 'all'
                    ? `分组「${g.name}」已全部开启（${stats.activeCount}/${stats.total}），点击全部关闭`
                    : `分组「${g.name}」已开启 ${stats.activeCount}/${stats.total}，点击全部开启`;

            const rightControl =
                stats.total === 0
                    ? `<span class="st-wi-gstat is-empty" title="此分组暂未添加世界书">空</span>
                       <button type="button" class="st-wi-gadd-btn" data-act="pick-group-books" data-group-id="${esc(g.id)}" title="向分组「${esc(g.name)}」添加世界书">
                           <i class="fa-solid fa-plus"></i>
                       </button>`
                    : `<span class="st-wi-gstat${stats.activeCount > 0 ? ' is-on' : ''}" title="已开启 ${stats.activeCount} / 共 ${stats.total} 本">${stats.activeCount}/${stats.total}</span>
                       <button type="button" class="st-wi-gswitch is-${stats.status}" data-act="toggle-group-global" data-group-id="${esc(g.id)}" title="${esc(swTitle)}">
                           <span></span>
                       </button>`;

            html += `
                <div class="st-wi-gitem${active ? ' is-active' : ''}${selected ? ' is-selected' : ''}" role="button" tabindex="0" draggable="true" data-hub-group="${esc(g.id)}" data-drop-wi-group="${esc(g.id)}" data-drop-wi-group-order="${esc(g.id)}" title="${esc(g.name)}">
                    <span class="st-wi-chkbox st-wi-gchk${selected ? ' is-checked' : ''}" aria-hidden="true">${selected ? '<i class="fa-solid fa-check"></i>' : ''}</span>
                    <span class="st-wi-gdot-color"${g.color ? ` style="background:${esc(g.color)}"` : ''}></span>
                    <span class="st-wi-nav-name">${esc(g.name)}</span>
                    <span class="st-wi-drop-badge">${dropAddText}</span>
                    ${rightControl}
                </div>`;
        }
        html += `</div>`;
    } else {
        html += `
            <button type="button" class="st-wi-drop-empty" data-act="new-group" data-drop-wi-create-group="1">
                <i class="fa-solid fa-plus"></i>
                <span>还没有分组，点击新建或拖入世界书创建</span>
            </button>`;
    }

    html += `</div>`;
    els.groupScroll.innerHTML = html;

    // 同步手机端「☰」按钮激活状态点（有已开启分组时轻提示）
    if (els.mobGbtnDot) {
        const hasActiveGroup = groups.some(g => statsOf(g).activeCount > 0);
        els.mobGbtnDot.hidden = !hasActiveGroup;
    }

    // 手机端书架风格胶囊标签栏（左侧 ☰ 分组抽屉 + 系统分类与自定义分组胶囊）
    if (els.mobChips) {
        const chips = [
            `<button type="button" class="st-wi-mchip${state.hubFilter === 'all' ? ' is-active' : ''}" data-hub-filter="all">全部 (${totalCount})</button>`,
            `<button type="button" class="st-wi-mchip${state.hubFilter === 'active' ? ' is-active' : ''}" data-hub-filter="active">${activeCount > 0 ? '<span class="st-wi-nav-lamp is-on"></span>' : ''}已开启 (${activeCount})</button>`,
            `<button type="button" class="st-wi-mchip${state.hubFilter === 'ungrouped' ? ' is-active' : ''}" data-hub-filter="ungrouped">未分组 (${ungroupedCount})</button>`,
            `<button type="button" class="st-wi-mchip${state.hubFilter === 'bound' ? ' is-active' : ''}" data-hub-filter="bound">角色绑定 (${boundCount})</button>`,
        ];
        for (const g of groups) {
            const active = state.hubFilter === 'group' && state.hubGroupId === g.id;
            const cnt = statsOf(g).total;
            chips.push(
                `<button type="button" class="st-wi-mchip${active ? ' is-active' : ''}" data-hub-group="${esc(g.id)}">
                    <span class="st-wi-gdot-color"${g.color ? ` style="background:${esc(g.color)}"` : ''}></span>
                    <span>${esc(g.name)} (${cnt})</span>
                </button>`,
            );
        }
        els.mobChips.innerHTML = chips.join('');
    }

    renderPresetStrip(groups);
    renderGroupBatchBar(groups);
}

function renderPresetStrip(groups = getWorldInfoGroups()) {
    const bar = state.els?.presetBar;
    if (!bar) return;

    if (groups.length === 0) {
        if (state.groupGuideDismissed || state.books.length === 0) {
            bar.hidden = true;
            bar.className = 'st-wi-preset-bar';
            bar.innerHTML = '';
            return;
        }
        bar.hidden = false;
        bar.className = 'st-wi-preset-bar is-guide';
        bar.innerHTML = `
            <div class="st-wi-guide-info">
                <span class="st-wi-guide-ico"><i class="fa-solid fa-layer-group"></i></span>
                <div class="st-wi-guide-copy">
                    <strong>使用分组管理世界书</strong>
                    <span>将常用的世界书归入同一分组，方便一键全部开启或关闭</span>
                </div>
            </div>
            <div class="st-wi-guide-acts">
                <button type="button" class="st-btn st-btn-primary st-btn-xs" data-act="new-group">
                    <i class="fa-solid fa-plus"></i> 新建分组并选书
                </button>
                <button type="button" class="st-icon-btn st-wi-guide-close" data-act="dismiss-group-guide" title="本次暂不提示">
                    <i class="fa-solid fa-xmark"></i>
                </button>
            </div>`;
        return;
    }

    // 已有分组时不再单独占一整行重复铺设分组预设条，统一收拢到下方合并栏 + 左侧分组边栏中设置
    bar.hidden = true;
    bar.className = 'st-wi-preset-bar';
    bar.innerHTML = '';
}

function renderGroupBatchBar(groups = getWorldInfoGroups()) {
    const bar = state.els?.groupBatchBar;
    if (!bar) return;

    const show = state.groupSelectMode || state.draggingGroupIds.length > 0;
    bar.hidden = !show;
    if (!show) return;

    const selCount = state.selectedGroupIds.size;
    const allSel = groups.length > 0 && groups.every(g => state.selectedGroupIds.has(g.id));

    const paletteHtml =
        state.groupBatchColorOpen && selCount > 0
            ? `<div class="st-wi-gpalette">
                   ${WI_GROUP_COLORS.map(
                       c => `<button type="button" class="st-wi-gswatch" data-gbar-color="${c}" style="background:${c}" title="选择颜色"></button>`,
                   ).join('')}
                   <button type="button" class="st-wi-gclear-color" data-gbar-color="">清除颜色</button>
               </div>`
            : '';

    const dragTrash =
        state.draggingGroupIds.length > 0
            ? `<div class="st-wi-drop-trash" data-drop-delete-wi="groups">
                   <i class="fa-solid fa-trash-can"></i>
                   <span>拖到此处删除 ${state.draggingGroupIds.length} 个分组</span>
               </div>`
            : '';

    bar.innerHTML = `
        ${dragTrash}
        ${paletteHtml}
        ${
            state.groupSelectMode
                ? `<div class="st-wi-gbar-top">
                       <span>已选 <strong>${selCount}</strong> 个分组</span>
                       <div class="st-wi-gbar-links">
                           <button type="button" class="st-wi-link-btn" data-gbar="toggle-all">${allSel ? '取消全选' : '全选'}</button>
                           <button type="button" class="st-wi-link-btn" data-gbar="exit">完成</button>
                       </div>
                   </div>
                   <div class="st-wi-gbar-ops">
                       <button type="button" class="st-wi-mini-btn is-on" data-gbar="open-all"${selCount === 0 ? ' disabled' : ''} title="一键开启所选分组下的全部世界书">
                           <i class="fa-solid fa-toggle-on"></i><span>全开</span>
                       </button>
                       <button type="button" class="st-wi-mini-btn" data-gbar="close-all"${selCount === 0 ? ' disabled' : ''} title="一键关闭所选分组下的全部世界书">
                           <i class="fa-solid fa-toggle-off"></i><span>全关</span>
                       </button>
                       <button type="button" class="st-wi-mini-btn${state.groupBatchColorOpen ? ' is-active' : ''}" data-gbar="color"${selCount === 0 ? ' disabled' : ''}>
                           <i class="fa-solid fa-palette"></i><span>改色</span>
                       </button>
                       <button type="button" class="st-wi-mini-btn is-danger" data-gbar="delete"${selCount === 0 ? ' disabled' : ''}>
                           <i class="fa-solid fa-trash-can"></i><span>删组</span>
                       </button>
                   </div>`
                : ''
        }`;
}

function renderActiveStrip(shared = null) {
    const strip = state.els?.activeStrip;
    if (!strip) return;

    const bookSet = shared?.bookSet || new Set(state.books);
    let activeBooksCount = 0;
    for (let i = 0; i < state.books.length; i++) {
        if (state.globalActive.has(state.books[i])) activeBooksCount += 1;
    }
    const undoList = state.lastClosedGlobalBooks.filter(b => bookSet.has(b));
    const groups = shared?.groups || getWorldInfoGroups();
    const groupStatsMap = shared?.groupStatsMap || null;
    let activeGroupsCount = 0;
    for (let i = 0; i < groups.length; i++) {
        const g = groups[i];
        const st = groupStatsMap?.get(g.id) || getGroupActiveStats(g, bookSet);
        if (st.activeCount > 0) activeGroupsCount += 1;
    }
    const inActiveView = state.hubFilter === 'active' && !state.hubGroupId;

    // 无开启项且无需撤销时直接隐藏，不白占一整行
    if (activeBooksCount === 0 && undoList.length === 0) {
        strip.hidden = true;
        strip.innerHTML = '';
        return;
    }

    strip.hidden = false;
    if (activeBooksCount === 0) {
        strip.classList.add('is-empty');
        strip.innerHTML = `
            <span class="st-wi-active-note">已关闭全部全局世界书</span>
            <button type="button" class="st-btn st-btn-ghost st-btn-xs st-wi-undo-btn" data-act="undo-close-global">
                <i class="fa-solid fa-rotate-left"></i> 撤销关闭（${undoList.length} 本）
            </button>`;
        return;
    }

    strip.classList.remove('is-empty');
    strip.innerHTML = `
        <button type="button" class="st-wi-active-jump is-on${inActiveView ? ' is-current' : ''}" data-hub-filter="active" title="查看已全局开启的世界书">
            <span class="st-wi-nav-lamp is-on"></span>
            <span class="st-wi-active-label">已开启 <strong>${activeBooksCount}</strong> 本<span class="st-wi-active-sub">全局世界书</span></span>
            <span class="st-wi-active-hint">${activeGroupsCount > 0 ? `含 ${activeGroupsCount} 个开启分组 · ` : ''}点击查看</span>
            <i class="fa-solid fa-chevron-right st-wi-active-arrow" aria-hidden="true"></i>
        </button>
        <button type="button" class="st-btn st-btn-ghost st-btn-xs st-wi-clear-global-btn" data-act="close-all-global" title="关闭全部全局世界书">
            <i class="fa-solid fa-power-off"></i><span>全关</span>
        </button>`;
}

function renderGroupContextBanner(shared = null) {
    const banner = state.els?.groupBanner;
    if (!banner) return;

    if (state.hubFilter !== 'group' || !state.hubGroupId) {
        banner.hidden = true;
        banner.innerHTML = '';
        return;
    }

    const group = getWorldInfoGroupById(state.hubGroupId);
    if (!group) {
        banner.hidden = true;
        banner.innerHTML = '';
        return;
    }

    const stats = shared?.groupStatsMap?.get(group.id) || getGroupActiveStats(group, shared?.bookSet || new Set(state.books));
    const isProtected = isBackupWorldInfoGroup(group);
    const swTitle =
        stats.status === 'all'
            ? `已全部开启（${stats.activeCount}/${stats.total}），点击全部关闭`
            : `已开启 ${stats.activeCount}/${stats.total}，点击全部开启`;
    banner.hidden = false;
    banner.innerHTML = `
        <div class="st-wi-gb-main">
            <div class="st-wi-gb-info">
                <span class="st-wi-gdot-color is-lg"${group.color ? ` style="background:${esc(group.color)}"` : ''}></span>
                <span class="st-wi-gb-name">${esc(group.name)}</span>
                <span class="st-wi-gb-stat"><strong>${stats.activeCount}</strong>/${stats.total} 已开</span>
            </div>
            <div class="st-wi-gb-mob-ops">
                ${
                    stats.total > 0
                        ? `<button type="button" class="st-wi-gswitch is-${stats.status}" data-act="toggle-group-global" data-group-id="${esc(group.id)}" title="${esc(swTitle)}"><span></span></button>`
                        : ''
                }
                <button type="button" class="st-icon-btn st-wi-gb-more-btn" data-act="open-group-more" data-group-id="${esc(group.id)}" title="分组操作" aria-expanded="false">
                    <i class="fa-solid fa-ellipsis"></i>
                </button>
            </div>
            <div class="st-wi-gb-ops">
                <button type="button" class="st-btn st-btn-primary st-btn-xs" data-act="pick-group-books" data-group-id="${esc(group.id)}" title="从书库勾选世界书加入或移出此分组">
                    <i class="fa-solid fa-plus"></i> 添加 / 管理书目
                </button>
                <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-act="group-open-all" data-group-id="${esc(group.id)}"${stats.total === 0 || stats.status === 'all' ? ' disabled' : ''}>
                    <i class="fa-solid fa-toggle-on"></i> 本组全开
                </button>
                <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-act="group-close-all" data-group-id="${esc(group.id)}"${stats.activeCount === 0 ? ' disabled' : ''}>
                    <i class="fa-solid fa-toggle-off"></i> 本组全关
                </button>
                ${
                    isProtected
                        ? ''
                        : `<button type="button" class="st-icon-btn" data-act="rename-group" data-group-id="${esc(group.id)}" title="重命名此分组">
                               <i class="fa-solid fa-pen"></i>
                           </button>`
                }
                <button type="button" class="st-icon-btn${state.hubGroupColorOpen ? ' is-active' : ''}" data-act="toggle-hub-group-color" title="更改分组颜色">
                    <i class="fa-solid fa-palette"></i>
                </button>
                ${
                    isProtected
                        ? `<span class="st-icon-btn" title="自动备份分组不可删除" aria-label="自动备份分组不可删除"><i class="fa-solid fa-lock"></i></span>`
                        : `<button type="button" class="st-icon-btn st-wi-del-btn" data-act="delete-group" data-group-id="${esc(group.id)}" title="删除此分组（不删世界书）">
                               <i class="fa-regular fa-trash-can"></i>
                           </button>`
                }
            </div>
        </div>
        ${
            state.hubGroupColorOpen
                ? `<div class="st-wi-gb-palette">
                       ${WI_GROUP_COLORS.map(
                           c => `<button type="button" class="st-wi-gswatch${group.color === c ? ' is-active' : ''}" data-hub-group-color="${c}" style="background:${c}" title="选择颜色"></button>`,
                       ).join('')}
                       <button type="button" class="st-wi-gclear-color" data-hub-group-color="">清除颜色</button>
                   </div>`
                : ''
        }`;
}

function resolveBoundCharThumb(c) {
    if (!c) return '';
    if (c.thumb === undefined) {
        c.thumb = c.ch ? coverUrl(c.ch) : '';
    }
    return c.thumb;
}

function buildBookBindChipsHtml(name, boundChars, special, { deferImg = false } = {}) {
    const parts = [];
    if (boundChars.length === 1) {
        const c = boundChars[0];
        const thumb = resolveBoundCharThumb(c);
        const avatarHtml = thumb
            ? deferImg
                ? `<img class="st-wi-bchar-av" data-src="${esc(thumb)}" alt="" decoding="async" draggable="false">`
                : `<img class="st-wi-bchar-av" src="${esc(thumb)}" alt="" decoding="async" draggable="false">`
            : `<i class="fa-solid fa-link"></i>`;
        parts.push(
            `<button type="button" class="st-wi-bcard-char" data-char-idx="${c.idx}" title="${c.isAux ? '附加世界书 · ' : '角色主世界书 · '}点击查看角色「${esc(c.name)}」">
                ${avatarHtml}
                <span>${esc(c.name)}</span>
                ${c.isAux ? `<em class="st-wi-bchar-aux">辅</em>` : ''}
            </button>`,
        );
    } else if (boundChars.length > 1) {
        const c = boundChars[0];
        const thumb = resolveBoundCharThumb(c);
        const avatarHtml = thumb
            ? deferImg
                ? `<img class="st-wi-bchar-av" data-src="${esc(thumb)}" alt="" decoding="async" draggable="false">`
                : `<img class="st-wi-bchar-av" src="${esc(thumb)}" alt="" decoding="async" draggable="false">`
            : `<i class="fa-solid fa-link"></i>`;
        parts.push(
            `<button type="button" class="st-wi-bcard-char" data-act="open-book-chars" data-book="${esc(name)}" title="共绑定 ${boundChars.length} 个角色，点击查看列表" aria-expanded="false">
                ${avatarHtml}
                <span>${esc(c.name)}</span>
                <em class="st-wi-bchar-more">+${boundChars.length - 1}</em>
            </button>`,
        );
    }
    if (special.chatBook && special.chatBook === name) {
        parts.push(`<span class="st-wi-bspecial-tag" title="当前对话绑定世界书"><i class="fa-regular fa-comments"></i> 当前对话</span>`);
    }
    if (special.personaBook && special.personaBook === name) {
        parts.push(`<span class="st-wi-bspecial-tag" title="当前用户设定绑定世界书"><i class="fa-regular fa-user"></i> 用户设定</span>`);
    }
    if (parts.length === 0) {
        parts.push(`<span class="st-wi-bcard-standalone" title="未绑定角色卡的独立世界书">独立</span>`);
    }
    return parts.join('');
}

function buildBookGroupPillsHtml(groups, { max = 3 } = {}) {
    if (!groups || groups.length === 0) return '';
    const shown = groups.slice(0, max);
    const rest = groups.length - shown.length;
    const html = shown
        .map(
            g => `<button type="button" class="st-wi-bcard-grp" data-hub-group="${esc(g.id)}" title="筛选分组「${esc(g.name)}」">
                      <span class="st-wi-gdot-color"${g.color ? ` style="background:${esc(g.color)}"` : ''}></span>
                      <span>${esc(g.name)}</span>
                  </button>`,
        )
        .join('');
    return rest > 0 ? `${html}<span class="st-wi-bcard-more">+${rest}</span>` : html;
}

function buildListMobileSubHtml(name, boundChars, groups, special) {
    const segs = [];
    if (boundChars.length === 1) {
        segs.push(`<span class="st-wi-brow-sub-item"><i class="fa-solid fa-link"></i> ${esc(boundChars[0].name)}</span>`);
    } else if (boundChars.length > 1) {
        segs.push(`<span class="st-wi-brow-sub-item"><i class="fa-solid fa-link"></i> ${boundChars.length} 个角色</span>`);
    } else if (special.chatBook === name) {
        segs.push(`<span class="st-wi-brow-sub-item">当前对话</span>`);
    } else if (special.personaBook === name) {
        segs.push(`<span class="st-wi-brow-sub-item">用户设定</span>`);
    } else {
        segs.push(`<span class="st-wi-brow-sub-item">独立</span>`);
    }
    if (groups.length > 0) {
        const g = groups[0];
        segs.push(
            `<span class="st-wi-brow-sub-item"><span class="st-wi-gdot-color"${g.color ? ` style="background:${esc(g.color)}"` : ''}></span>${esc(g.name)}${groups.length > 1 ? ` +${groups.length - 1}` : ''}</span>`,
        );
    }
    return segs.join('<span class="st-wi-brow-sub-dot">·</span>');
}

function renderBookDragTrashDock() {
    const dock = state.els?.bookTrashDock;
    if (!dock) return;
    const count = state.draggingBooks.length;
    dock.hidden = count === 0;
    if (count === 0) {
        dock.classList.remove('is-drop-over');
        return;
    }
    const label =
        count === 1
            ? `松手删除世界书「${state.draggingBooks[0]}」（需确认）`
            : `松手删除已拖动的 ${count} 本世界书（需确认）`;
    dock.innerHTML = `
        <span class="st-wi-trash-dock-ico"><i class="fa-solid fa-trash-can"></i></span>
        <span class="st-wi-trash-dock-txt">${esc(label)}</span>`;
}

function clearHubVirtualStyles(grid) {
    if (!grid) return;
    grid.style.paddingTop = '';
    grid.style.paddingBottom = '';
    grid.style.gridTemplateColumns = '';
}

function parseHubFragment(html) {
    if (!hubVgrid.tpl) hubVgrid.tpl = document.createElement('template');
    hubVgrid.tpl.innerHTML = html;
    return hubVgrid.tpl.content;
}

function flushDeferredHubImages() {
    window.clearTimeout(hubVgrid.fastScrollIdleTimer);
    hubVgrid.fastScrollIdleTimer = 0;
    hubVgrid.isFastScrolling = false;
    const grid = state.els?.bookGrid;
    if (!grid) return;
    const imgs = grid.querySelectorAll('img.st-wi-bchar-av[data-src]');
    for (let i = 0; i < imgs.length; i++) {
        const img = imgs[i];
        const src = img.getAttribute('data-src');
        if (src) img.setAttribute('src', src);
        img.removeAttribute('data-src');
    }
}

function buildHubBookCardHtml(name, { boundMap, bookGroupsMap, special, isList, isMob, deferImg = false }) {
    const isGlobal = state.globalActive.has(name);
    const selected = state.bookSelectMode && state.selectedBooks.has(name);
    const groups = bookGroupsMap.get(name) ?? [];
    const boundChars = boundMap.get(name) ?? [];

    if (isList) {
        if (isMob) {
            const mobSubHtml = buildListMobileSubHtml(name, boundChars, groups, special);
            return `
                <article class="st-wi-bcard is-list-row${isGlobal ? ' is-global-on' : ''}${selected ? ' is-selected' : ''}" data-book="${esc(name)}" draggable="true">
                    <span class="st-wi-chkbox st-wi-bchk${selected ? ' is-checked' : ''}" aria-hidden="true">${selected ? '<i class="fa-solid fa-check"></i>' : ''}</span>
                    <div class="st-wi-brow-main">
                        <div class="st-wi-bcard-title" title="${esc(name)}">${esc(name)}</div>
                        <div class="st-wi-brow-mob-sub">${mobSubHtml}</div>
                    </div>
                    <div class="st-wi-brow-right">
                        <label class="st-wi-switch st-wi-bcard-sw" title="${isGlobal ? '已全局开启（点击关闭）' : '未全局开启（点击全局开启）'}">
                            <input type="checkbox" data-act="toggle-global-chk" data-book="${esc(name)}"${isGlobal ? ' checked' : ''}>
                            <span></span>
                        </label>
                        <button type="button" class="st-icon-btn st-wi-bcard-more-btn" data-act="open-book-menu" data-book="${esc(name)}" title="更多操作" aria-expanded="false">
                            <i class="fa-solid fa-ellipsis"></i>
                        </button>
                    </div>
                </article>`;
        }
        const groupPillsHtml = buildBookGroupPillsHtml(groups, { max: 2 });
        const bindChipsHtml = buildBookBindChipsHtml(name, boundChars, special, { deferImg });
        return `
            <article class="st-wi-bcard is-list-row${isGlobal ? ' is-global-on' : ''}${selected ? ' is-selected' : ''}" data-book="${esc(name)}" draggable="true">
                <span class="st-wi-chkbox st-wi-bchk${selected ? ' is-checked' : ''}" aria-hidden="true">${selected ? '<i class="fa-solid fa-check"></i>' : ''}</span>
                <div class="st-wi-brow-main">
                    <div class="st-wi-bcard-title" title="${esc(name)}">${esc(name)}</div>
                    <div class="st-wi-brow-meta">
                        ${bindChipsHtml}
                        ${groupPillsHtml}
                    </div>
                </div>
                <div class="st-wi-brow-right">
                    <label class="st-wi-switch st-wi-bcard-sw" title="${isGlobal ? '已全局开启（点击关闭）' : '未全局开启（点击全局开启）'}">
                        <input type="checkbox" data-act="toggle-global-chk" data-book="${esc(name)}"${isGlobal ? ' checked' : ''}>
                        <span></span>
                    </label>
                    <button type="button" class="st-icon-btn st-wi-bcard-more-btn" data-act="open-book-menu" data-book="${esc(name)}" title="更多操作" aria-expanded="false">
                        <i class="fa-solid fa-ellipsis"></i>
                    </button>
                </div>
            </article>`;
    }

    const groupPillsHtml = buildBookGroupPillsHtml(groups, { max: 3 });
    const bindChipsHtml = buildBookBindChipsHtml(name, boundChars, special, { deferImg });
    return `
        <article class="st-wi-bcard${isGlobal ? ' is-global-on' : ''}${selected ? ' is-selected' : ''}" data-book="${esc(name)}" draggable="true">
            <div class="st-wi-bcard-top">
                <span class="st-wi-chkbox st-wi-bchk${selected ? ' is-checked' : ''}" aria-hidden="true">${selected ? '<i class="fa-solid fa-check"></i>' : ''}</span>
                <div class="st-wi-bcard-title" title="${esc(name)}">${esc(name)}</div>
                <label class="st-wi-switch st-wi-bcard-sw" title="${isGlobal ? '已全局开启（点击关闭）' : '未全局开启（点击全局开启）'}">
                    <input type="checkbox" data-act="toggle-global-chk" data-book="${esc(name)}"${isGlobal ? ' checked' : ''}>
                    <span></span>
                </label>
                <button type="button" class="st-icon-btn st-wi-bcard-more-btn" data-act="open-book-menu" data-book="${esc(name)}" title="更多操作" aria-expanded="false">
                    <i class="fa-solid fa-ellipsis"></i>
                </button>
            </div>
            <div class="st-wi-bcard-meta">
                ${bindChipsHtml}
                ${groupPillsHtml}
            </div>
        </article>`;
}

function buildHubSliceHtml(startIdx, endIdx, { isMob, deferImg = false } = {}) {
    const books = hubVgrid.books;
    const isList = hubVgrid.view === 'list';
    const ctx = {
        boundMap: hubVgrid.boundMap,
        bookGroupsMap: hubVgrid.bookGroupsMap,
        special: hubVgrid.special,
        isList,
        isMob,
        deferImg,
    };
    let html = '';
    for (let i = startIdx; i < endIdx; i++) {
        html += buildHubBookCardHtml(books[i], ctx);
    }
    return html;
}

function computeHubVirtualGeometry() {
    const els = state.els;
    const grid = els.bookGrid;
    const scrollEl = els.hubScroll;
    const isMob = window.innerWidth <= PC_TWO_COL_MIN_WIDTH;
    const isList = hubVgrid.view === 'list';
    const metaLines = hubVgrid.metaLines;

    const gridW = grid.clientWidth || Math.max(240, (scrollEl?.clientWidth || window.innerWidth) - (isMob ? 20 : 36));
    const viewportH = Math.max(240, scrollEl?.clientHeight || window.innerHeight || 640);
    const colGap = isMob ? 8 : 12;
    const rowGap = isList ? 6 : isMob ? 8 : 12;

    const cols = isMob || isList ? 1 : Math.max(1, Math.floor((gridW + colGap) / (268 + colGap)));
    const totalRows = Math.ceil(hubVgrid.books.length / cols);
    const prefs = getPrefs();
    const layoutKey = `${hubVgrid.view}|${isMob ? 'm' : 'd'}|${cols}|${metaLines}|${prefs.skin || ''}|${prefs.uiScale || ''}`;
    const cachedStride = hubVgrid.strideCache.get(layoutKey);

    let estStride = cachedStride || 0;
    if (!estStride) {
        if (isList) estStride = (isMob ? 60 : 46) + rowGap;
        else estStride = (isMob ? (metaLines === 1 ? 78 : 102) : (metaLines === 1 ? 82 : 108)) + rowGap;
    }

    return {
        isMob,
        isList,
        cols,
        rowGap,
        viewportH,
        totalRows,
        layoutKey,
        rowStride: Math.max(40, estStride),
        hasMeasuredStride: Boolean(cachedStride),
    };
}

function measureHubDomRowStride(grid, cols, rowGap) {
    const children = grid.children;
    if (!children || children.length === 0) return 0;
    if (children.length > cols) {
        const delta = children[cols].offsetTop - children[0].offsetTop;
        if (Number.isFinite(delta) && delta > 20) return delta;
    }
    const rect = children[0].getBoundingClientRect();
    if (Number.isFinite(rect.height) && rect.height > 20) {
        return rect.height + rowGap;
    }
    return 0;
}

function renderHubVirtualWindow({ forceFull = false } = {}) {
    if (!hubVgrid.active || !state.els) return;
    const { bookGrid: grid, hubScroll: scrollEl } = state.els;
    const books = hubVgrid.books;
    if (!grid || !scrollEl || books.length === 0) return;

    const geom = computeHubVirtualGeometry();
    const prevCols = hubVgrid.cols;
    const layoutChanged = geom.layoutKey !== hubVgrid.layoutKey;

    if (layoutChanged && !forceFull && hubVgrid.lastRenderedSeq === hubVgrid.renderSeq && prevCols !== geom.cols && scrollEl.scrollTop > 0) {
        const anchorItem = Math.min(books.length - 1, hubVgrid.lastStartIdx + prevCols);
        const targetRow = Math.floor(anchorItem / geom.cols);
        scrollEl.scrollTop = Math.max(0, targetRow * geom.rowStride);
    }

    hubVgrid.cols = geom.cols;
    hubVgrid.totalRows = geom.totalRows;
    hubVgrid.rowStride = geom.rowStride;
    hubVgrid.layoutKey = geom.layoutKey;

    if (!geom.isList) {
        grid.style.gridTemplateColumns = `repeat(${geom.cols}, minmax(0, 1fr))`;
    } else {
        grid.style.gridTemplateColumns = '';
    }

    const scrollTop = scrollEl.scrollTop;
    const firstVisRow = Math.floor(Math.max(0, scrollTop) / geom.rowStride);
    const visRowCount = Math.max(1, Math.ceil(geom.viewportH / geom.rowStride));
    const visEndRow = Math.min(geom.totalRows, firstVisRow + visRowCount);

    const behindRows = hubVgrid.scrollDir < 0 ? HUB_VIRTUAL_OVERSCAN_AHEAD : HUB_VIRTUAL_OVERSCAN_BEHIND;
    const aheadRows = hubVgrid.scrollDir >= 0 ? HUB_VIRTUAL_OVERSCAN_AHEAD : HUB_VIRTUAL_OVERSCAN_BEHIND;
    const startRow = Math.max(0, Math.min(geom.totalRows - 1, firstVisRow - behindRows));
    const endRow = Math.max(startRow + 1, Math.min(geom.totalRows, visEndRow + aheadRows));

    const newStartIdx = startRow * geom.cols;
    const newEndIdx = Math.min(books.length, endRow * geom.cols);

    const canIncremental =
        !forceFull &&
        !layoutChanged &&
        hubVgrid.lastRenderedSeq === hubVgrid.renderSeq &&
        newStartIdx < hubVgrid.lastEndIdx &&
        newEndIdx > hubVgrid.lastStartIdx;

    if (canIncremental && newStartIdx === hubVgrid.lastStartIdx && newEndIdx === hubVgrid.lastEndIdx) {
        return;
    }

    const padTopPx = startRow * geom.rowStride;
    const padBotPx = Math.max(0, geom.totalRows - endRow) * geom.rowStride;

    if (canIncremental) {
        const oldStart = hubVgrid.lastStartIdx;
        const oldEnd = hubVgrid.lastEndIdx;
        const overlapStart = Math.max(oldStart, newStartIdx);
        const overlapEnd = Math.min(oldEnd, newEndIdx);

        for (let i = oldStart; i < overlapStart; i++) {
            grid.firstElementChild?.remove();
        }
        for (let i = overlapEnd; i < oldEnd; i++) {
            grid.lastElementChild?.remove();
        }
        if (newStartIdx < overlapStart) {
            const topHtml = buildHubSliceHtml(newStartIdx, overlapStart, {
                isMob: geom.isMob,
                deferImg: hubVgrid.isFastScrolling,
            });
            grid.prepend(parseHubFragment(topHtml));
        }
        if (overlapEnd < newEndIdx) {
            const botHtml = buildHubSliceHtml(overlapEnd, newEndIdx, {
                isMob: geom.isMob,
                deferImg: hubVgrid.isFastScrolling,
            });
            grid.append(parseHubFragment(botHtml));
        }
    } else {
        grid.innerHTML = buildHubSliceHtml(newStartIdx, newEndIdx, {
            isMob: geom.isMob,
            deferImg: hubVgrid.isFastScrolling,
        });
    }

    grid.style.paddingTop = `${padTopPx}px`;
    grid.style.paddingBottom = `${padBotPx}px`;
    hubVgrid.lastRenderedSeq = hubVgrid.renderSeq;
    hubVgrid.lastStartIdx = newStartIdx;
    hubVgrid.lastEndIdx = newEndIdx;

    if (!geom.hasMeasuredStride && grid.children.length > 0) {
        const measured = measureHubDomRowStride(grid, geom.cols, geom.rowGap);
        if (measured > 20) {
            hubVgrid.strideCache.set(geom.layoutKey, measured);
            hubVgrid.rowStride = measured;
            if (Math.abs(measured - geom.rowStride) >= 0.5) {
                grid.style.paddingTop = `${startRow * measured}px`;
                grid.style.paddingBottom = `${Math.max(0, geom.totalRows - endRow) * measured}px`;
            }
        }
    }
}

function handleHubScroll() {
    const scrollEl = state.els?.hubScroll;
    if (!scrollEl || !hubVgrid.active) return;
    const st = scrollEl.scrollTop;
    const now = performance.now();
    const delta = st - hubVgrid.lastScrollTop;
    const dt = Math.max(1, now - hubVgrid.lastScrollAt);
    const velocity = dt < 250 ? (Math.abs(delta) / dt) * 1000 : 0;
    if (Math.abs(delta) >= 2) {
        hubVgrid.scrollDir = delta > 0 ? 1 : -1;
    }
    hubVgrid.lastScrollTop = st;
    hubVgrid.lastScrollAt = now;

    if (velocity > HUB_FAST_SCROLL_VELOCITY_PX) {
        hubVgrid.isFastScrolling = true;
        window.clearTimeout(hubVgrid.fastScrollIdleTimer);
        hubVgrid.fastScrollIdleTimer = window.setTimeout(flushDeferredHubImages, HUB_FAST_SCROLL_SETTLE_MS);
    } else if (hubVgrid.isFastScrolling) {
        if (velocity <= 2000) {
            flushDeferredHubImages();
        } else {
            window.clearTimeout(hubVgrid.fastScrollIdleTimer);
            hubVgrid.fastScrollIdleTimer = window.setTimeout(flushDeferredHubImages, HUB_FAST_SCROLL_SETTLE_MS);
        }
    }

    renderHubVirtualWindow({ forceFull: false });
}

function scheduleHubVirtualRelayout() {
    if (!hubVgrid.active || hubVgrid.relayoutRaf) return;
    hubVgrid.relayoutRaf = window.requestAnimationFrame(() => {
        hubVgrid.relayoutRaf = 0;
        if (!hubVgrid.active || state.layer !== 'hub') return;
        renderHubVirtualWindow({ forceFull: false });
    });
}

function syncHubGlobalActiveUi(changedBooks = null) {
    const els = state.els;
    if (!els) return;
    const changedSet = Array.isArray(changedBooks) && changedBooks.length > 0 ? new Set(changedBooks) : null;

    if (els.bookGrid) {
        const cards = els.bookGrid.children;
        for (let i = 0; i < cards.length; i++) {
            const card = cards[i];
            const b = card.dataset?.book;
            if (!b || (changedSet && !changedSet.has(b))) continue;
            const isGlobal = state.globalActive.has(b);
            card.classList.toggle('is-global-on', isGlobal);
            const swInput = card.querySelector('input[data-act="toggle-global-chk"]');
            if (swInput) {
                if (swInput.checked !== isGlobal) swInput.checked = isGlobal;
                const swLabel = swInput.closest('.st-wi-switch');
                if (swLabel) {
                    swLabel.title = isGlobal ? '已全局开启（点击关闭）' : '未全局开启（点击全局开启）';
                }
            }
        }
    }

    const shared = buildHubSharedContext();
    renderGroupSidebar(shared);
    renderGroupContextBanner(shared);
    renderActiveStrip(shared);
}

function renderHubMain({ shared = null, preserveScroll = false } = {}) {
    const els = state.els;
    if (!els) return;

    const boundMap = shared?.boundMap || getBoundCharsMap();
    const special = getSpecialBookBindings();
    const allGroups = shared?.groups || getWorldInfoGroups();
    const bookGroupsMap = shared?.bookGroupsMap || buildBookToGroupsMap(allGroups);
    const visibleBooks = getVisibleHubBooks({ boundMap, groups: allGroups, bookGroupsMap });
    state.lastVisibleBooks = visibleBooks;
    const hiddenBoundCount = Number(visibleBooks.hiddenBoundCount) || 0;
    const activeGroup = state.hubFilter === 'group' ? getWorldInfoGroupById(state.hubGroupId) : null;
    const isList = state.bookView === 'list';
    const isMob = window.innerWidth <= PC_TWO_COL_MIN_WIDTH;
    const metaLines = allGroups.length > 0 ? 2 : 1;

    const titleMap = {
        all: '全部世界书',
        active: '已全局开启',
        bound: '角色已绑定',
        ungrouped: '未分组世界书',
        group: activeGroup?.name ?? '世界书分组',
    };
    els.hubTitle.textContent = titleMap[state.hubFilter] ?? '世界书';
    els.hubCount.textContent =
        hiddenBoundCount > 0 ? `${visibleBooks.length} 本（已隐藏 ${hiddenBoundCount} 本角色绑定）` : `${visibleBooks.length} 本`;
    if (els.bookSortSelect) els.bookSortSelect.value = state.bookSort;

    if (els.hideBoundBtn) {
        const disabledByBoundView = state.hubFilter === 'bound';
        els.hideBoundBtn.classList.toggle('is-active', state.hideBound && !disabledByBoundView);
        els.hideBoundBtn.disabled = disabledByBoundView;
        els.hideBoundBtn.title = disabledByBoundView
            ? '当前正在查看「角色已绑定」视图'
            : state.hideBound
              ? '已隐藏绑定角色卡的世界书，点击显示全部'
              : '隐藏已绑定角色卡的世界书，仅显示独立世界书';
        const badgeHtml =
            state.hideBound && !disabledByBoundView && hiddenBoundCount > 0
                ? `<em class="st-wi-hb-cnt">${hiddenBoundCount}</em>`
                : '';
        els.hideBoundBtn.innerHTML = `<i class="fa-solid fa-link-slash"></i><span>隐藏角色绑定</span>${badgeHtml}`;
    }

    for (const btn of els.bookViewBtns ?? []) {
        btn.classList.toggle('is-active', btn.dataset.wiView === state.bookView);
    }

    els.studio.classList.toggle('is-wi-book-selecting', state.bookSelectMode);
    els.bookGrid.dataset.bookView = state.bookView;
    els.bookGrid.dataset.metaLines = String(metaLines);
    if (els.bookSelectBtn) {
        els.bookSelectBtn.classList.toggle('is-active', state.bookSelectMode);
        els.bookSelectBtn.innerHTML = state.bookSelectMode
            ? `<i class="fa-solid fa-check-double"></i><span>退出多选</span>`
            : `<i class="fa-regular fa-square-check"></i><span>多选</span>`;
    }

    renderGroupContextBanner(shared);
    renderActiveStrip(shared);

    window.clearTimeout(hubVgrid.fastScrollIdleTimer);
    hubVgrid.fastScrollIdleTimer = 0;
    hubVgrid.isFastScrolling = false;

    if (visibleBooks.length === 0) {
        hubVgrid.active = false;
        hubVgrid.books = [];
        clearHubVirtualStyles(els.bookGrid);
        if (els.hubScroll) els.hubScroll.scrollTop = 0;

        const isGroupEmpty = state.hubFilter === 'group' && Boolean(activeGroup) && !state.bookQuery.trim();
        const isAllHiddenByBound = hiddenBoundCount > 0 && state.hideBound && state.hubFilter !== 'bound';
        const emptyTitle =
            state.books.length === 0
                ? '还没有世界书'
                : isAllHiddenByBound
                  ? `当前视图的 ${hiddenBoundCount} 本世界书均已绑定角色卡`
                  : state.hubFilter === 'active'
                    ? '当前没有全局开启的世界书'
                    : isGroupEmpty
                      ? `分组「${activeGroup.name}」还没有世界书`
                      : '没有匹配的世界书';
        const emptyDesc =
            state.books.length === 0
                ? '点击右上角「新建」或「导入」添加世界书。'
                : isAllHiddenByBound
                  ? '已开启「隐藏角色绑定」，关闭后即可查看全部世界书。'
                  : isGroupEmpty
                    ? '点击下方按钮从书库选择世界书加入此分组。'
                    : '换个搜索词，或在左侧切换其他分组查看。';
        const emptyAction = isGroupEmpty
            ? `<button type="button" class="st-btn st-btn-primary st-wi-empty-cta" data-act="pick-group-books" data-group-id="${esc(activeGroup.id)}">
                   <i class="fa-solid fa-plus"></i> 从书库选择世界书加入「${esc(activeGroup.name)}」
               </button>`
            : isAllHiddenByBound
              ? `<button type="button" class="st-btn st-btn-ghost st-wi-empty-cta" data-act="toggle-hide-bound">
                     <i class="fa-solid fa-eye"></i> 显示已绑定角色的世界书
                 </button>`
              : '';
        els.bookGrid.innerHTML = `
            <div class="st-wi-hub-empty">
                <i class="fa-solid fa-book-atlas"></i>
                <div class="st-wi-hub-empty-t">${emptyTitle}</div>
                <div class="st-wi-hub-empty-d">${emptyDesc}</div>
                ${emptyAction}
            </div>`;
    } else if (visibleBooks.length >= HUB_VIRTUAL_THRESHOLD) {
        hubVgrid.active = true;
        hubVgrid.books = visibleBooks;
        hubVgrid.boundMap = boundMap;
        hubVgrid.bookGroupsMap = bookGroupsMap;
        hubVgrid.special = special;
        hubVgrid.view = state.bookView;
        hubVgrid.metaLines = metaLines;
        hubVgrid.renderSeq += 1;
        if (!preserveScroll && els.hubScroll) {
            els.hubScroll.scrollTop = 0;
            hubVgrid.lastScrollTop = 0;
        }
        renderHubVirtualWindow({ forceFull: true });
    } else {
        hubVgrid.active = false;
        hubVgrid.books = visibleBooks;
        clearHubVirtualStyles(els.bookGrid);
        if (!preserveScroll && els.hubScroll) {
            els.hubScroll.scrollTop = 0;
        }
        const ctx = { boundMap, bookGroupsMap, special, isList, isMob, deferImg: false };
        els.bookGrid.innerHTML = visibleBooks.map(name => buildHubBookCardHtml(name, ctx)).join('');
    }

    renderBookBatchBar(visibleBooks);
}

function renderBookBatchBar(visibleBooks = state.lastVisibleBooks) {
    renderBookDragTrashDock();

    const bar = state.els?.bookBatchBar;
    const mobSelHead = state.els?.mobSelHead;
    if (!bar) return;

    const show = state.bookSelectMode;
    bar.hidden = !show;
    if (mobSelHead) mobSelHead.hidden = !show;
    if (!show) return;

    const bookSet = new Set(state.books);
    let selCount = 0;
    for (const b of state.selectedBooks) {
        if (bookSet.has(b)) selCount += 1;
    }
    const allVisSelected = visibleBooks.length > 0 && visibleBooks.every(b => state.selectedBooks.has(b));
    const inCustomGroup = state.hubFilter === 'group' && Boolean(state.hubGroupId);

    if (mobSelHead) {
        mobSelHead.innerHTML = `
            <div class="st-wi-msel-left">
                <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-bbar="exit">完成</button>
                <span class="st-wi-msel-cnt">已选 <strong>${selCount}</strong> 本</span>
            </div>
            <div class="st-wi-msel-right">
                <button type="button" class="st-wi-link-btn" data-bbar="select-all">${allVisSelected ? '取消全选' : `全选(${visibleBooks.length})`}</button>
                <button type="button" class="st-wi-link-btn" data-bbar="invert">反选</button>
            </div>`;
    }

    bar.innerHTML = `
        <div class="st-wi-bbar-left">
            <span class="st-wi-bbar-badge">
                <i class="fa-solid fa-check-double"></i>
                已选 <strong>${selCount}</strong> 本
            </span>
            <button type="button" class="st-wi-link-btn" data-bbar="select-all">${allVisSelected ? '取消全选' : `全选(${visibleBooks.length})`}</button>
            <button type="button" class="st-wi-link-btn" data-bbar="invert">反选</button>
            ${selCount > 0 ? `<button type="button" class="st-wi-link-btn" data-bbar="clear">清空</button>` : ''}
            <span class="st-wi-bbar-hint"><i class="fa-solid fa-up-down-left-right"></i> 可拖动世界书到左侧分组、已开启列表或上方删除区</span>
        </div>
        <div class="st-wi-bbar-ops">
            <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-bbar="global-on"${selCount === 0 ? ' disabled' : ''}>
                <i class="fa-solid fa-toggle-on"></i><span>开启</span>
            </button>
            <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-bbar="global-off"${selCount === 0 ? ' disabled' : ''}>
                <i class="fa-solid fa-toggle-off"></i><span>关闭</span>
            </button>
            <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-bbar="groups"${selCount === 0 ? ' disabled' : ''}>
                <i class="fa-solid fa-folder-tree"></i><span>分组</span>
            </button>
            ${
                inCustomGroup
                    ? `<button type="button" class="st-btn st-btn-ghost st-btn-xs" data-bbar="remove-cur-group"${selCount === 0 ? ' disabled' : ''}>
                           <i class="fa-solid fa-folder-minus"></i><span>移出</span>
                       </button>`
                    : ''
            }
            <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-bbar="export"${selCount === 0 ? ' disabled' : ''}>
                <i class="fa-solid fa-download"></i><span>导出</span>
            </button>
            <button type="button" class="st-btn st-btn-danger st-btn-xs" data-bbar="delete"${selCount === 0 ? ' disabled' : ''}>
                <i class="fa-solid fa-trash-can"></i><span>删除${selCount > 0 ? `(${selCount})` : ''}</span>
            </button>
            <button type="button" class="st-btn st-btn-primary st-btn-xs st-wi-bbar-done" data-bbar="exit">完成</button>
        </div>`;
}

function renderHub({ preserveScroll = false } = {}) {
    const shared = buildHubSharedContext();
    renderGroupSidebar(shared);
    renderHubMain({ shared, preserveScroll });
}

/* ------------------------------------------------------------------ */
/* 第二层渲染：返回横幅 + 左侧条目目录（含批量）+ 右侧宽敞编辑器           */
/* ------------------------------------------------------------------ */

function renderEditorMobBar() {
    const bar = state.els?.edMobBar;
    if (!bar) return;

    const book = state.selectedBook;
    const isGlobal = Boolean(book) && state.globalActive.has(book);
    const totalEntries = getEntriesArray().length;

    // 手机端第三层：条目编辑页（单行 44px：← 返回条目列表 + 标题/保存状态 + 启停 + ⋮ 更多；无 × 按钮）
    if (state.mobEdPane === 'editor') {
        const entry = state.selectedUid !== null ? state.bookData?.entries?.[state.selectedUid] : null;
        const enabled = entry ? !entry.disable : false;
        const saveLabel =
            state.saveStatus === 'saving'
                ? '保存中…'
                : state.saveStatus === 'dirty'
                  ? '未保存'
                  : state.saveStatus === 'error'
                    ? '保存失败'
                    : '已保存';
        bar.innerHTML = `
            <div class="st-wi-mob-bar-left">
                <button type="button" class="st-icon-btn st-wi-mob-nav-back" data-act="back-entries" title="返回条目列表" aria-label="返回条目列表">
                    <i class="fa-solid fa-arrow-left"></i>
                </button>
                <span class="st-wi-mob-bar-title">编辑条目</span>
                <span class="st-wi-mob-save-status" data-state="${state.saveStatus}">${saveLabel}</span>
            </div>
            <div class="st-wi-mob-bar-acts">
                ${
                    entry
                        ? `<label class="st-wi-ed-enable st-wi-mob-en-pill${enabled ? ' is-on' : ''}" title="${enabled ? '已开启，点击关闭' : '未开启，点击开启'}">
                               <input type="checkbox" data-act="toggle-entry" data-uid="${entry.uid}"${enabled ? ' checked' : ''}>
                               <span class="st-wi-ed-edot"></span>
                               <span>${enabled ? '已开' : '未开'}</span>
                           </label>
                           <button type="button" class="st-icon-btn st-wi-mob-more-btn" data-act="open-editor-more" title="更多操作" aria-expanded="false">
                               <i class="fa-solid fa-ellipsis-vertical"></i>
                           </button>`
                        : ''
                }
            </div>`;
        return;
    }

    // 手机端第二层多选态：原地切换为多选顶栏
    if (state.entrySelectMode) {
        const visible = getVisibleSortedEntries();
        const visUids = visible.map(e => Number(e.uid));
        const allVisSel = visUids.length > 0 && visUids.every(u => state.selectedEntryUids.has(u));
        bar.innerHTML = `
            <div class="st-wi-mob-bar-left">
                <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-ebar="exit">完成</button>
                <span class="st-wi-msel-cnt">已选 <strong>${state.selectedEntryUids.size}</strong> 条</span>
            </div>
            <div class="st-wi-mob-bar-acts">
                <button type="button" class="st-wi-link-btn" data-ebar="select-all">${allVisSel ? '取消全选' : `全选(${visUids.length})`}</button>
                <button type="button" class="st-wi-link-btn" data-ebar="invert">反选</button>
            </div>`;
        return;
    }

    // 手机端第二层常规态：← 返回书库 + 书名/条目数 + 全局开关 + 新增 + ⋮ 更多（无 × 按钮）
    bar.innerHTML = `
        <div class="st-wi-mob-bar-left">
            <button type="button" class="st-icon-btn st-wi-mob-nav-back" data-act="back-hub" title="返回世界书书库" aria-label="返回世界书书库">
                <i class="fa-solid fa-arrow-left"></i>
            </button>
            <span class="st-wi-mob-bar-title" title="${esc(book)}">${esc(book || '世界书')}</span>
            <span class="st-wi-mob-bar-cnt">${totalEntries}</span>
        </div>
        <div class="st-wi-mob-bar-acts">
            ${
                book
                    ? `<label class="st-wi-edb-global st-wi-mob-en-pill${isGlobal ? ' is-on' : ''}" title="${isGlobal ? '全局已开，点击关闭' : '未全局开启，点击开启'}">
                           <input type="checkbox" data-act="toggle-global-chk" data-book="${esc(book)}"${isGlobal ? ' checked' : ''}>
                           <span class="st-wi-edb-gdot"></span>
                           <span>${isGlobal ? '全局' : '未开'}</span>
                       </label>`
                    : ''
            }
            <button type="button" class="st-btn st-btn-primary st-btn-xs st-wi-mob-add-btn" data-act="new-entry" title="新增条目">
                <i class="fa-solid fa-plus"></i>
            </button>
            <button type="button" class="st-icon-btn st-wi-mob-more-btn" data-act="open-entries-more" title="更多操作" aria-expanded="false">
                <i class="fa-solid fa-ellipsis-vertical"></i>
            </button>
        </div>`;
}

function renderEditorBanner() {
    const banner = state.els?.edBanner;
    if (!banner) return;

    const book = state.selectedBook;
    const isGlobal = Boolean(book) && state.globalActive.has(book);
    const totalEntries = getEntriesArray().length;
    const groups = book ? getGroupsForBook(book) : [];
    const boundChars = book ? getBoundCharsMap().get(book) ?? [] : [];

    banner.innerHTML = `
        <div class="st-wi-edb-left">
            <button type="button" class="st-btn st-btn-ghost st-wi-back-btn" data-act="back-hub" title="返回世界书书库与分组管理">
                <i class="fa-solid fa-arrow-left"></i>
                <span>世界书书库</span>
            </button>
            <span class="st-wi-edb-sep" aria-hidden="true"></span>
            <span class="st-wi-edb-title" title="${esc(book)}">${esc(book || '未选择世界书')}</span>
            <span class="st-wi-edb-cnt">${totalEntries} 条</span>
            ${
                book
                    ? `<label class="st-wi-edb-global${isGlobal ? ' is-on' : ''}" title="${isGlobal ? '当前已全局开启，点击关闭' : '点击全局开启此世界书'}">
                           <input type="checkbox" data-act="toggle-global-chk" data-book="${esc(book)}"${isGlobal ? ' checked' : ''}>
                           <span class="st-wi-edb-gdot"></span>
                           <span>${isGlobal ? '全局已开' : '未开启'}</span>
                       </label>`
                    : ''
            }
        </div>
        <div class="st-wi-edb-mid">
            ${groups
                .map(
                    g => `<span class="st-wi-edb-grp">
                              <span class="st-wi-gdot-color"${g.color ? ` style="background:${esc(g.color)}"` : ''}></span>
                              <span>${esc(g.name)}</span>
                          </span>`,
                )
                .join('')}
            ${
                book
                    ? `<button type="button" class="st-wi-bcard-addgrp" data-act="assign-book-groups" data-book="${esc(book)}" title="管理此世界书的分组">
                           <i class="fa-solid fa-folder-plus"></i> 分组
                       </button>`
                    : ''
            }
            ${boundChars
                .slice(0, 3)
                .map(
                    c => `<button type="button" class="st-wi-bound-chip" data-char-idx="${c.idx}" title="查看关联角色">
                              <i class="fa-solid fa-link"></i> ${esc(c.name)}
                          </button>`,
                )
                .join('')}
        </div>
        <div class="st-wi-edb-ops">
            ${
                book
                    ? `<button type="button" class="st-icon-btn" data-act="refresh-book" title="重新加载当前世界书"><i class="fa-solid fa-arrows-rotate"></i></button>
                       <button type="button" class="st-icon-btn" data-act="rename-book" title="重命名此世界书"><i class="fa-solid fa-pen"></i></button>
                       <button type="button" class="st-icon-btn" data-act="dup-book" title="复制整本世界书"><i class="fa-regular fa-clone"></i></button>
                       <button type="button" class="st-icon-btn" data-act="export-book" title="导出 JSON"><i class="fa-solid fa-download"></i></button>
                       <button type="button" class="st-icon-btn st-wi-del-btn" data-act="del-book" title="删除此世界书（需确认）"><i class="fa-regular fa-trash-can"></i></button>
                       <span class="st-wi-ed-div" aria-hidden="true"></span>`
                    : ''
            }
            <button type="button" class="st-icon-btn st-wi-close-btn" data-act="close-studio" title="退出世界书" aria-label="退出世界书">
                <i class="fa-solid fa-xmark"></i>
            </button>
        </div>`;

    renderEditorMobBar();
}

/* ------------------------------------------------------------------ */
/* 第二层左侧条目目录：原地局部同步 + content-visibility 高度校准（零抽搐） */
/* ------------------------------------------------------------------ */

function isPcEntryListMode() {
    return (
        state.layer === 'editor' &&
        window.innerWidth > PC_TWO_COL_MIN_WIDTH &&
        Boolean(state.els?.entryList?.isConnected)
    );
}

function findEntryItemEl(uid, { ensureRendered = false } = {}) {
    const listEl = state.els?.entryList;
    if (!listEl || uid === null || uid === undefined) return null;
    const numUid = Number(uid);
    if (!Number.isFinite(numUid)) return null;
    let found = listEl.querySelector(`.st-wi-eitem[data-uid="${numUid}"]`);
    if (!found && ensureRendered && entryPager.active) {
        ensureEntryRendered(numUid);
        found = listEl.querySelector(`.st-wi-eitem[data-uid="${numUid}"]`);
    }
    return found;
}

function resetEntryPager() {
    entryPager.active = false;
    entryPager.grouped = false;
    entryPager.flatItems = [];
    entryPager.flatRendered = 0;
    entryPager.groups = [];
    entryPager.groupCursor = 0;
    entryPager.itemCursor = 0;
}

function appendEntryGroupBatch(groupObj, count) {
    const listEl = state.els?.entryList;
    if (!listEl || !groupObj || groupObj.rendered >= groupObj.items.length || count <= 0) return 0;
    const bodyEl = listEl.querySelector(`.st-wi-group[data-wi-group="${CSS.escape(groupObj.key)}"] > .st-wi-group-body`);
    if (!bodyEl) return 0;
    const start = groupObj.rendered;
    const end = Math.min(groupObj.items.length, start + count);
    const cardOpts = { sortId: entryPager.sortId, isCustomSort: entryPager.isCustomSort };
    let html = '';
    for (let i = start; i < end; i++) {
        html += entryCardHtml(groupObj.items[i], cardOpts);
    }
    bodyEl.insertAdjacentHTML('beforeend', html);
    groupObj.rendered = end;
    return end - start;
}

function hasPendingEntries() {
    if (!entryPager.active) return false;
    if (!entryPager.grouped) {
        return entryPager.flatRendered < entryPager.flatItems.length;
    }
    for (let i = 0; i < entryPager.groups.length; i++) {
        const g = entryPager.groups[i];
        if (!state.collapsedGroups.has(g.key) && g.rendered < g.items.length) return true;
    }
    return false;
}

function flushMoreEntries(batchSize = ENTRY_BATCH_SIZE) {
    const listEl = state.els?.entryList;
    if (!listEl || !entryPager.active || batchSize <= 0) return 0;

    if (!entryPager.grouped) {
        const start = entryPager.flatRendered;
        if (start >= entryPager.flatItems.length) {
            entryPager.active = false;
            return 0;
        }
        const end = Math.min(entryPager.flatItems.length, start + batchSize);
        const cardOpts = { sortId: entryPager.sortId, isCustomSort: entryPager.isCustomSort };
        let html = '';
        for (let i = start; i < end; i++) {
            html += entryCardHtml(entryPager.flatItems[i], cardOpts);
        }
        listEl.insertAdjacentHTML('beforeend', html);
        entryPager.flatRendered = end;
        if (end >= entryPager.flatItems.length) {
            entryPager.active = false;
        }
        return end - start;
    }

    let remaining = batchSize;
    let added = 0;
    for (let i = 0; i < entryPager.groups.length && remaining > 0; i++) {
        const g = entryPager.groups[i];
        if (state.collapsedGroups.has(g.key) || g.rendered >= g.items.length) continue;
        const n = appendEntryGroupBatch(g, remaining);
        added += n;
        remaining -= n;
    }
    if (entryPager.groups.every(g => g.rendered >= g.items.length)) {
        entryPager.active = false;
    }
    return added;
}

function hydrateEntryGroupIfNeeded(groupKey) {
    if (!entryPager.active || !entryPager.grouped) return;
    const g = entryPager.groups.find(x => x.key === groupKey);
    if (!g || g.rendered >= g.items.length) return;
    if (g.rendered === 0) {
        appendEntryGroupBatch(g, ENTRY_BATCH_SIZE);
    }
    if (entryPager.groups.every(x => x.rendered >= x.items.length)) {
        entryPager.active = false;
    }
}

function ensureEntryRendered(uid) {
    if (!entryPager.active) return;
    const numUid = Number(uid);
    if (!Number.isFinite(numUid)) return;
    if (!entryPager.grouped) {
        const idx = entryPager.flatItems.findIndex(e => Number(e.uid) === numUid);
        if (idx < 0 || idx < entryPager.flatRendered) return;
        flushMoreEntries(idx - entryPager.flatRendered + 24);
        return;
    }
    for (let i = 0; i < entryPager.groups.length; i++) {
        const g = entryPager.groups[i];
        const idx = g.items.findIndex(e => Number(e.uid) === numUid);
        if (idx >= 0) {
            if (idx >= g.rendered) {
                appendEntryGroupBatch(g, idx - g.rendered + 24);
            }
            if (entryPager.groups.every(x => x.rendered >= x.items.length)) {
                entryPager.active = false;
            }
            return;
        }
    }
}

function handleEntryListScroll() {
    const listEl = state.els?.entryList;
    if (!listEl || !entryPager.active || !hasPendingEntries()) return;
    if (listEl.scrollTop + listEl.clientHeight >= listEl.scrollHeight - 360) {
        flushMoreEntries(ENTRY_BATCH_SIZE);
    }
}

function cancelEntryHeightCalibration() {
    if (state.entryMeasureRaf) {
        window.cancelAnimationFrame(state.entryMeasureRaf);
        state.entryMeasureRaf = 0;
    }
}

function syncCollapseAllGroupsButton() {
    const els = state.els;
    if (!els?.collapseGroupsBtn || !els.entryList) return;
    if (!getPrefs().wiGroupByPos) {
        els.collapseGroupsBtn.hidden = true;
        return;
    }
    const groupEls = [...els.entryList.querySelectorAll('.st-wi-group')];
    if (groupEls.length <= 1) {
        els.collapseGroupsBtn.hidden = true;
        return;
    }
    const allCollapsed = groupEls.every(g => g.classList.contains('is-collapsed'));
    els.collapseGroupsBtn.hidden = false;
    els.collapseGroupsBtn.title = allCollapsed ? '展开全部位置分组' : '折叠全部位置分组';
    els.collapseGroupsBtn.innerHTML = allCollapsed
        ? '<i class="fa-solid fa-angles-down"></i>'
        : '<i class="fa-solid fa-angles-up"></i>';
}

function calibrateEntryItemIntrinsicHeight() {
    state.entryMeasureRaf = 0;
    const listEl = state.els?.entryList;
    if (!listEl || !listEl.isConnected || listEl.clientHeight <= 0) return;

    const listRect = listEl.getBoundingClientRect();
    if (listRect.height <= 0 || listRect.width <= 0) return;

    // 优先取可视区首个已展开 .st-wi-eitem，实测 content-box 高度并写入 --st-wi-eitem-ch（误差 < 1px）
    let sample = null;
    if (listEl.scrollTop <= 4) {
        sample = listEl.querySelector('.st-wi-group:not(.is-collapsed) .st-wi-eitem, :scope > .st-wi-eitem');
    }
    if (!sample) {
        for (const item of listEl.querySelectorAll('.st-wi-eitem')) {
            if (item.closest('.st-wi-group.is-collapsed')) continue;
            const r = item.getBoundingClientRect();
            if (r.height > 0 && r.bottom > listRect.top && r.top < listRect.bottom) {
                sample = item;
                break;
            }
        }
    }
    if (!sample) return;

    const cs = getComputedStyle(sample);
    const padY = (parseFloat(cs.paddingTop) || 0) + (parseFloat(cs.paddingBottom) || 0);
    const borderY = (parseFloat(cs.borderTopWidth) || 0) + (parseFloat(cs.borderBottomWidth) || 0);
    const rect = sample.getBoundingClientRect();
    const contentH = rect.height - padY - borderY;
    if (Number.isFinite(contentH) && contentH >= 20 && contentH <= 180) {
        const rounded = Math.round(contentH * 100) / 100;
        if (Math.abs(rounded - state.entryMeasuredContentH) >= 0.5) {
            state.entryMeasuredContentH = rounded;
            listEl.style.setProperty('--st-wi-eitem-ch', `${rounded}px`);
        }
    }
}

function scheduleEntryHeightCalibration() {
    if (state.entryMeasuredContentH > 0 || state.entryMeasureRaf) return;
    state.entryMeasureRaf = window.requestAnimationFrame(calibrateEntryItemIntrinsicHeight);
}

function syncActiveEntrySelection(nextUid) {
    const listEl = state.els?.entryList;
    if (!listEl) return null;
    const numUid = nextUid === null || nextUid === undefined ? null : Number(nextUid);
    const hasValidUid = numUid !== null && Number.isFinite(numUid);

    for (const prev of listEl.querySelectorAll('.st-wi-eitem.is-active')) {
        if (!hasValidUid || Number(prev.dataset.uid) !== numUid) {
            prev.classList.remove('is-active');
        }
    }

    if (!hasValidUid) return null;

    const target = findEntryItemEl(numUid, { ensureRendered: true });
    if (target) {
        target.classList.add('is-active');
        return target;
    }

    renderEntries();
    return findEntryItemEl(numUid, { ensureRendered: true });
}

function revealEntryInList(uid) {
    const itemEl = findEntryItemEl(uid, { ensureRendered: true });
    if (!itemEl) return;
    const collapsedGroup = itemEl.closest('.st-wi-group.is-collapsed');
    if (collapsedGroup) {
        const gKey = collapsedGroup.dataset.wiGroup;
        if (gKey) state.collapsedGroups.delete(gKey);
        collapsedGroup.classList.remove('is-collapsed');
        syncCollapseAllGroupsButton();
    }
    itemEl.scrollIntoView?.({ block: 'nearest', behavior: 'auto' });
}

function bindEntryListKeyboardNav(listEl) {
    if (!listEl) return () => {};

    const onKeyDown = event => {
        if (!isPcEntryListMode() || state.entrySelectMode || state.entryDragCleanup) return;
        if (
            state.delModalOpen ||
            state.groupModalOpen ||
            state.transferModalOpen ||
            state.applyOrderModalOpen ||
            document.querySelector('dialog[open], .popup[open]')
        ) {
            return;
        }
        const target = event.target;
        if (target instanceof HTMLElement && target.closest('input, textarea, select, [contenteditable="true"]')) {
            return;
        }
        if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
        if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;

        const items = [...listEl.querySelectorAll('.st-wi-eitem')].filter(
            el => !el.closest('.st-wi-group.is-collapsed'),
        );
        if (items.length === 0) return;

        event.preventDefault();
        const curIdx = items.findIndex(el => Number(el.dataset.uid) === state.selectedUid);
        const didFlush =
            event.key === 'ArrowDown' &&
            entryPager.active &&
            curIdx >= items.length - 3 &&
            flushMoreEntries(ENTRY_BATCH_SIZE) > 0;
        const liveItems = didFlush
            ? [...listEl.querySelectorAll('.st-wi-eitem')].filter(el => !el.closest('.st-wi-group.is-collapsed'))
            : items;
        let nextIdx;
        if (curIdx < 0) {
            nextIdx = event.key === 'ArrowDown' ? 0 : liveItems.length - 1;
        } else {
            nextIdx =
                event.key === 'ArrowDown'
                    ? Math.min(liveItems.length - 1, curIdx + 1)
                    : Math.max(0, curIdx - 1);
        }
        const nextUid = Number(liveItems[nextIdx]?.dataset.uid);
        if (!Number.isFinite(nextUid) || nextUid === state.selectedUid) return;

        state.selectedUid = nextUid;
        state.contentExpanded = defaultContentExpanded();
        syncActiveEntrySelection(nextUid);
        revealEntryInList(nextUid);
        renderEditor();
        state.mobEdPane = 'editor';
        syncLayerDom();
    };

    listEl.addEventListener('keydown', onKeyDown);
    return () => {
        listEl.removeEventListener('keydown', onKeyDown);
    };
}

function syncEntrySelectUi() {
    const els = state.els;
    if (!els) return;

    els.studio.classList.toggle('is-wi-entry-selecting', state.entrySelectMode);
    if (els.entrySelectBtn) {
        els.entrySelectBtn.classList.toggle('is-active', state.entrySelectMode);
        els.entrySelectBtn.innerHTML = state.entrySelectMode
            ? `<i class="fa-solid fa-check-double"></i><span>退出</span>`
            : `<i class="fa-regular fa-square-check"></i><span>多选</span>`;
    }

    if (els.entryList) {
        for (const item of els.entryList.querySelectorAll('.st-wi-eitem')) {
            const uid = Number(item.dataset.uid);
            const selected = state.entrySelectMode && state.selectedEntryUids.has(uid);
            const wasSelected = item.classList.contains('is-selected');
            if (selected !== wasSelected) {
                item.classList.toggle('is-selected', selected);
                const chk = item.querySelector('.st-wi-echk');
                if (chk) {
                    chk.classList.toggle('is-checked', selected);
                    chk.innerHTML = selected ? '<i class="fa-solid fa-check"></i>' : '';
                }
            }
        }
    }

    renderEntryBatchBar(state.entrySelectMode ? getVisibleSortedEntries() : []);
    renderEditorMobBar();
}

function getExpectedEntryViewUids(sorted, grouped) {
    if (!grouped) return sorted.map(e => Number(e.uid));
    const groupMap = new Map();
    for (const entry of sorted) {
        const g = entryGroupInfo(entry);
        if (!groupMap.has(g.key)) groupMap.set(g.key, { ...g, items: [] });
        groupMap.get(g.key).items.push(entry);
    }
    const groups = [...groupMap.values()].sort((a, b) => a.rank - b.rank);
    const out = [];
    for (const g of groups) {
        for (const item of g.items) out.push(Number(item.uid));
    }
    return out;
}

function entryCardSubHtml(entry, { sortId = 'priority' } = {}) {
    const uid = Number(entry.uid);
    const keys = (entry.key ?? []).filter(Boolean).slice(0, 3);
    const len = String(entry.content ?? '').length;
    const probNum = entryNum(entry.probability, 100);
    const showProb = (entry.useProbability !== false && probNum < 100) || sortId === 'prob_asc' || sortId === 'prob_desc';
    const showUid = sortId === 'uid_asc' || sortId === 'uid_desc';
    return `
                <span class="st-wi-epos">${esc(posShortLabel(entry))}</span>
                ${showProb ? `<span class="st-wi-emeta" title="触发概率">${probNum}%</span>` : ''}
                ${showUid ? `<span class="st-wi-emeta" title="条目 UID">UID ${uid}</span>` : ''}
                <span class="st-wi-elen">${len}字</span>
                ${keys.length > 0 ? `<span class="st-wi-ekey-inline">${esc(keys.join(' · '))}</span>` : ''}`;
}

function patchEntryCardInPlace(uid) {
    const els = state.els;
    if (!els?.entryList || !state.selectedBook || state.loadingBook) return false;
    const numUid = Number(uid);
    const entry = Number.isFinite(numUid) ? state.bookData?.entries?.[numUid] : null;
    if (!entry) {
        renderEntries();
        return false;
    }

    const oldEl = findEntryItemEl(numUid);
    const prefs = getPrefs();
    const sortId = SORT_OPTIONS.some(o => o.id === prefs.wiSort) ? prefs.wiSort : 'priority';
    const grouped = Boolean(prefs.wiGroupByPos);
    const isCustomSort = sortId === 'custom';

    const all = getEntriesArray();
    const sorted = getVisibleSortedEntries();
    const expectedUids = getExpectedEntryViewUids(sorted, grouped);
    const domItems = [...els.entryList.querySelectorAll('.st-wi-eitem')];

    const expectedIdx = expectedUids.indexOf(numUid);
    const partialOk = entryPager.active && domItems.length <= expectedUids.length && expectedIdx < domItems.length;
    if (!oldEl || expectedIdx < 0 || (!partialOk && domItems.length !== expectedUids.length)) {
        renderEntries();
        return false;
    }

    if (grouped) {
        const curGroupKey = oldEl.closest('.st-wi-group')?.dataset.wiGroup ?? '';
        if (curGroupKey !== entryGroupInfo(entry).key) {
            renderEntries();
            return false;
        }
    }

    const domIdx = domItems.indexOf(oldEl);
    if (domIdx !== expectedIdx) {
        renderEntries();
        return false;
    }
    const prevDomUid = domIdx > 0 ? Number(domItems[domIdx - 1].dataset.uid) : null;
    const nextDomUid = domIdx < domItems.length - 1 ? Number(domItems[domIdx + 1].dataset.uid) : null;
    const prevExpUid = expectedIdx > 0 ? expectedUids[expectedIdx - 1] : null;
    const nextExpUid = expectedIdx < expectedUids.length - 1 ? expectedUids[expectedIdx + 1] : null;
    if (prevDomUid !== prevExpUid || nextDomUid !== nextExpUid) {
        renderEntries();
        return false;
    }

    const active = numUid === state.selectedUid;
    const selected = state.entrySelectMode && state.selectedEntryUids.has(numUid);
    const strat = entryStrategyMeta(entry);
    const orderNum = entryNum(entry.order, 100);
    const lampTitle = `${strat.label}${entry.disable ? '（未开启）' : ''} · 点击切换触发方式`;
    const dragTitle = isCustomSort ? '拖动调整顺序' : '拖动调整顺序（将切换为自定义排序）';

    oldEl.classList.toggle('is-active', active);
    oldEl.classList.toggle('is-selected', selected);
    oldEl.classList.toggle('is-disabled', Boolean(entry.disable));

    const chk = oldEl.querySelector('.st-wi-echk');
    if (chk) {
        chk.classList.toggle('is-checked', selected);
        chk.innerHTML = selected ? '<i class="fa-solid fa-check"></i>' : '';
    }
    const drag = oldEl.querySelector('.st-wi-edrag');
    if (drag) {
        drag.classList.toggle('is-prominent', isCustomSort);
        drag.title = dragTitle;
    }
    const lampBtn = oldEl.querySelector('.st-wi-lamp-btn');
    if (lampBtn) {
        lampBtn.title = lampTitle;
        const lampDot = lampBtn.querySelector('.st-wi-lamp');
        if (lampDot) lampDot.className = `st-wi-lamp ${strat.lampClass}`;
    }
    const nameEl = oldEl.querySelector('.st-wi-ename');
    if (nameEl) nameEl.textContent = entryDisplayName(entry);
    const orderEl = oldEl.querySelector('.st-wi-eorder');
    if (orderEl) {
        orderEl.title = `顺序 (Order) #${orderNum}`;
        orderEl.textContent = `#${orderNum}`;
    }
    const swInput = oldEl.querySelector('input[data-act="toggle-entry"]');
    if (swInput) {
        const wantChecked = !entry.disable;
        if (swInput.checked !== wantChecked) swInput.checked = wantChecked;
        const swLabel = swInput.closest('.st-wi-switch');
        if (swLabel) swLabel.title = entry.disable ? '点击开启' : '点击关闭';
    }
    const subEl = oldEl.querySelector('.st-wi-eitem-sub');
    if (subEl) {
        subEl.innerHTML = entryCardSubHtml(entry, { sortId });
    }

    if (els.entryCount) {
        els.entryCount.textContent = `${sorted.length} / ${all.length}`;
    }
    return true;
}

function entryCardHtml(entry, { sortId = 'priority', isCustomSort = false } = {}) {
    const uid = Number(entry.uid);
    const active = uid === state.selectedUid;
    const selected = state.entrySelectMode && state.selectedEntryUids.has(uid);
    const strat = entryStrategyMeta(entry);
    const orderNum = entryNum(entry.order, 100);
    const lampTitle = `${strat.label}${entry.disable ? '（未开启）' : ''} · 点击切换触发方式`;
    const dragTitle = isCustomSort
        ? '拖动调整顺序'
        : '拖动调整顺序（将切换为自定义排序）';

    return `
        <div class="st-wi-eitem${active ? ' is-active' : ''}${selected ? ' is-selected' : ''}${entry.disable ? ' is-disabled' : ''}" data-uid="${uid}">
            <div class="st-wi-eitem-top">
                <span class="st-wi-chkbox st-wi-echk${selected ? ' is-checked' : ''}" aria-hidden="true">${selected ? '<i class="fa-solid fa-check"></i>' : ''}</span>
                <span class="st-wi-edrag${isCustomSort ? ' is-prominent' : ''}" title="${dragTitle}" aria-label="拖动排序"><i class="fa-solid fa-grip-vertical"></i></span>
                <button type="button" class="st-wi-lamp-btn" data-act="cycle-entry-strategy" data-uid="${uid}" title="${lampTitle}">
                    <span class="st-wi-lamp ${strat.lampClass}"></span>
                </button>
                <span class="st-wi-ename">${esc(entryDisplayName(entry))}</span>
                <span class="st-wi-eorder" title="顺序 (Order) #${orderNum}">#${orderNum}</span>
                <label class="st-wi-switch" title="${entry.disable ? '点击开启' : '点击关闭'}">
                    <input type="checkbox" data-act="toggle-entry" data-uid="${uid}"${entry.disable ? '' : ' checked'}>
                    <span></span>
                </label>
            </div>
            <div class="st-wi-eitem-sub">${entryCardSubHtml(entry, { sortId })}
            </div>
        </div>`;
}

function renderEntryBatchBar(visibleEntries) {
    const bar = state.els?.entryBatchBar;
    if (!bar) return;

    bar.hidden = !state.entrySelectMode;
    if (!state.entrySelectMode) return;

    const selCount = state.selectedEntryUids.size;
    const visUids = visibleEntries.map(e => Number(e.uid));
    const allVisSel = visUids.length > 0 && visUids.every(u => state.selectedEntryUids.has(u));

    const posPanelHtml =
        state.entryBatchPosOpen && selCount > 0
            ? `<div class="st-wi-ebpos-panel">
                   <div class="st-wi-ebpos-grid">
                       <label>
                           <span>注入位置</span>
                           <select class="st-wi-ebpos-pos">
                               <option value="">不修改</option>
                               ${POSITIONS.map(p => `<option value="${p.value}">${p.label}</option>`).join('')}
                           </select>
                       </label>
                       <label>
                           <span>深度 (@D)</span>
                           <input type="number" min="0" class="st-wi-ebpos-depth" placeholder="不修改">
                       </label>
                       <label>
                           <span>角色</span>
                           <select class="st-wi-ebpos-role">
                               <option value="">不修改</option>
                               ${ROLES.map(r => `<option value="${r.value}">${r.short}</option>`).join('')}
                           </select>
                       </label>
                       <label>
                           <span>顺序</span>
                           <input type="number" class="st-wi-ebpos-order" placeholder="不修改">
                       </label>
                   </div>
                   <div class="st-wi-ebpos-acts">
                       <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-ebar="close-pos">取消</button>
                       <button type="button" class="st-btn st-btn-primary st-btn-xs" data-ebar="apply-pos">应用到 ${selCount} 条</button>
                   </div>
               </div>`
            : '';

    bar.innerHTML = `
        ${posPanelHtml}
        <div class="st-wi-ebar-top">
            <span>已选 <strong>${selCount}</strong> 条</span>
            <div class="st-wi-gbar-links">
                <button type="button" class="st-wi-link-btn" data-ebar="select-all">${allVisSel ? '取消全选' : `全选(${visUids.length})`}</button>
                <button type="button" class="st-wi-link-btn" data-ebar="invert">反选</button>
                <button type="button" class="st-wi-link-btn" data-ebar="exit">完成</button>
            </div>
        </div>
        <div class="st-wi-ebar-ops">
            <button type="button" class="st-wi-mini-btn is-on" data-ebar="enable"${selCount === 0 ? ' disabled' : ''}>开启</button>
            <button type="button" class="st-wi-mini-btn" data-ebar="disable"${selCount === 0 ? ' disabled' : ''}>关闭</button>
            <button type="button" class="st-wi-mini-btn" data-ebar="constant"${selCount === 0 ? ' disabled' : ''} title="设为蓝灯常驻"><i class="st-wi-lamp is-blue"></i>蓝灯</button>
            <button type="button" class="st-wi-mini-btn" data-ebar="keyword"${selCount === 0 ? ' disabled' : ''} title="设为绿灯关键词"><i class="st-wi-lamp is-green"></i>绿灯</button>
            <button type="button" class="st-wi-mini-btn" data-ebar="vectorized"${selCount === 0 ? ' disabled' : ''} title="设为紫灯向量化"><i class="st-wi-lamp is-purple"></i>紫灯</button>
            <button type="button" class="st-wi-mini-btn${state.entryBatchPosOpen ? ' is-active' : ''}" data-ebar="pos"${selCount === 0 ? ' disabled' : ''}>位置/深度</button>
            <button type="button" class="st-wi-mini-btn" data-ebar="copy-to-book"${selCount === 0 ? ' disabled' : ''} title="复制到其他世界书">复制到…</button>
            <button type="button" class="st-wi-mini-btn" data-ebar="move-to-book"${selCount === 0 ? ' disabled' : ''} title="移动到其他世界书">移动到…</button>
            <button type="button" class="st-wi-mini-btn" data-ebar="duplicate"${selCount === 0 ? ' disabled' : ''} title="在本书内复制">复制</button>
            <button type="button" class="st-wi-mini-btn is-danger" data-ebar="delete"${selCount === 0 ? ' disabled' : ''}>删除</button>
        </div>`;
}

function syncSortSelectLabels(grouped) {
    const sel = state.els?.sortSelect;
    if (!sel) return;
    const prefix = grouped ? '组内 · ' : '';
    for (const opt of sel.options) {
        const meta = SORT_OPTIONS.find(o => o.id === opt.value);
        if (meta) {
            const want = `${prefix}${meta.label}`;
            if (opt.textContent !== want) opt.textContent = want;
        }
    }
    sel.title = grouped ? '排序仅作用于各位置分组内部' : '条目排序方式';
}

function renderEntries({ resetScroll = false } = {}) {
    const els = state.els;
    if (!els) return;

    const prevScrollTop = resetScroll ? 0 : els.entryList.scrollTop;

    const prefs = getPrefs();
    const sortId = SORT_OPTIONS.some(o => o.id === prefs.wiSort) ? prefs.wiSort : 'priority';
    const grouped = Boolean(prefs.wiGroupByPos);
    const isCustomSort = sortId === 'custom';

    syncSortSelectLabels(grouped);
    els.sortSelect.value = sortId;
    els.groupToggle.classList.toggle('is-active', grouped);
    els.groupToggle.title = grouped ? '当前按注入位置分组，点击切换为列表显示' : '按注入位置分组显示';
    els.studio.classList.toggle('is-wi-entry-selecting', state.entrySelectMode);
    els.studio.classList.toggle('is-wi-custom-sort', isCustomSort);
    if (els.entrySelectBtn) {
        els.entrySelectBtn.classList.toggle('is-active', state.entrySelectMode);
        els.entrySelectBtn.innerHTML = state.entrySelectMode
            ? `<i class="fa-solid fa-check-double"></i><span>退出</span>`
            : `<i class="fa-regular fa-square-check"></i><span>多选</span>`;
    }

    for (const btn of els.filterBtns) {
        btn.classList.toggle('is-active', btn.dataset.ef === state.entryFilter);
    }

    if (els.mobEntryFilterBtn) {
        const activeFilterCnt = (state.entryFilter !== 'all' ? 1 : 0) + (state.posFilter !== 'all' ? 1 : 0);
        els.mobEntryFilterBtn.classList.toggle('is-active', activeFilterCnt > 0);
        els.mobEntryFilterBtn.innerHTML = `<i class="fa-solid fa-filter"></i><span>筛选</span>${
            activeFilterCnt > 0 ? `<em class="st-wi-hb-cnt">${activeFilterCnt}</em>` : ''
        }`;
    }

    if (!state.selectedBook) {
        resetEntryPager();
        els.entryCount.textContent = '';
        if (els.collapseGroupsBtn) els.collapseGroupsBtn.hidden = true;
        els.entryList.innerHTML = `<div class="st-wi-empty-sm">返回书库选择一本世界书</div>`;
        els.entryList.scrollTop = 0;
        renderEntryBatchBar([]);
        return;
    }

    if (state.loadingBook) {
        resetEntryPager();
        els.entryCount.textContent = '';
        if (els.collapseGroupsBtn) els.collapseGroupsBtn.hidden = true;
        els.entryList.innerHTML = `<div class="st-wi-empty-sm"><i class="fa-solid fa-spinner fa-spin"></i> 正在加载条目…</div>`;
        els.entryList.scrollTop = 0;
        renderEntryBatchBar([]);
        return;
    }

    const all = getEntriesArray();
    const sorted = getVisibleSortedEntries();
    els.entryCount.textContent = `${sorted.length} / ${all.length}`;

    if (sorted.length === 0) {
        resetEntryPager();
        if (els.collapseGroupsBtn) els.collapseGroupsBtn.hidden = true;
        els.entryList.innerHTML = `<div class="st-wi-empty-sm">${all.length === 0 ? '这本世界书还是空的，点上方「+ 新增」创建条目' : '没有符合当前筛选条件的条目'}</div>`;
        els.entryList.scrollTop = 0;
        renderEntryBatchBar([]);
        return;
    }

    const cardOpts = { sortId, isCustomSort };
    resetEntryPager();
    if (!grouped) {
        if (els.collapseGroupsBtn) els.collapseGroupsBtn.hidden = true;
        if (sorted.length <= ENTRY_BATCH_SIZE) {
            els.entryList.innerHTML = sorted.map(e => entryCardHtml(e, cardOpts)).join('');
        } else {
            entryPager.active = true;
            entryPager.grouped = false;
            entryPager.sortId = sortId;
            entryPager.isCustomSort = isCustomSort;
            entryPager.flatItems = sorted;
            entryPager.flatRendered = 0;
            els.entryList.innerHTML = '';
            flushMoreEntries(ENTRY_BATCH_SIZE);
        }
    } else {
        const groupMap = new Map();
        for (const entry of sorted) {
            const g = entryGroupInfo(entry);
            if (!groupMap.has(g.key)) groupMap.set(g.key, { ...g, items: [], rendered: 0 });
            groupMap.get(g.key).items.push(entry);
        }
        const groups = [...groupMap.values()].sort((a, b) => a.rank - b.rank);

        if (sorted.length <= ENTRY_BATCH_SIZE) {
            els.entryList.innerHTML = groups
                .map(g => {
                    const collapsed = state.collapsedGroups.has(g.key);
                    return `
                        <div class="st-wi-group${collapsed ? ' is-collapsed' : ''}" data-wi-group="${esc(g.key)}">
                            <button type="button" class="st-wi-group-head" data-group-key="${esc(g.key)}">
                                <i class="fa-solid fa-chevron-down"></i>
                                <span class="st-wi-group-name">${esc(g.label)}</span>
                                <span class="st-wi-group-cnt">${g.items.length}</span>
                            </button>
                            <div class="st-wi-group-body">
                                ${g.items.map(e => entryCardHtml(e, cardOpts)).join('')}
                            </div>
                        </div>`;
                })
                .join('');
        } else {
            els.entryList.innerHTML = groups
                .map(g => {
                    const collapsed = state.collapsedGroups.has(g.key);
                    return `
                        <div class="st-wi-group${collapsed ? ' is-collapsed' : ''}" data-wi-group="${esc(g.key)}">
                            <button type="button" class="st-wi-group-head" data-group-key="${esc(g.key)}">
                                <i class="fa-solid fa-chevron-down"></i>
                                <span class="st-wi-group-name">${esc(g.label)}</span>
                                <span class="st-wi-group-cnt">${g.items.length}</span>
                            </button>
                            <div class="st-wi-group-body"></div>
                        </div>`;
                })
                .join('');
            entryPager.active = true;
            entryPager.grouped = true;
            entryPager.sortId = sortId;
            entryPager.isCustomSort = isCustomSort;
            entryPager.groups = groups;
            flushMoreEntries(ENTRY_BATCH_SIZE);
        }

        syncCollapseAllGroupsButton();
    }

    if (resetScroll) {
        els.entryList.scrollTop = 0;
    } else if (prevScrollTop > 0) {
        if (entryPager.active) {
            let guard = 0;
            while (
                entryPager.active &&
                hasPendingEntries() &&
                els.entryList.scrollHeight < prevScrollTop + els.entryList.clientHeight + 240 &&
                guard < 20
            ) {
                if (flushMoreEntries(ENTRY_BATCH_SIZE) === 0) break;
                guard += 1;
            }
        }
        const maxScroll = Math.max(0, els.entryList.scrollHeight - els.entryList.clientHeight);
        els.entryList.scrollTop = Math.min(prevScrollTop, maxScroll);
    }

    scheduleEntryHeightCalibration();
    renderEntryBatchBar(sorted);
    renderEditorMobBar();
}

function renderEditor() {
    const host = state.els?.editor;
    if (!host) return;

    if (!state.selectedBook) {
        host.innerHTML = `
            <div class="st-wi-placeholder"><i class="fa-solid fa-book-atlas"></i><p>请先选择一本世界书</p></div>`;
        renderEditorMobBar();
        return;
    }

    const entry = state.selectedUid !== null ? state.bookData?.entries?.[state.selectedUid] : null;
    if (!entry) {
        host.innerHTML = `
            <div class="st-wi-placeholder"><i class="fa-regular fa-file-lines"></i><p>在左侧选择一条设定，或点击「+ 新增」创建条目</p></div>`;
        renderEditorMobBar();
        return;
    }

    const strat = entryStrategy(entry);
    const enabled = !entry.disable;
    const pos = Number(entry.position ?? 0);
    const contentText = String(entry.content ?? '');
    const triVal = v => (v === null || v === undefined ? 'null' : v ? 'true' : 'false');
    const delayRecChecked = Boolean(entry.delayUntilRecursion);
    const hasKey2 = Array.isArray(entry.keysecondary) && entry.keysecondary.filter(Boolean).length > 0;
    const probNum = entryNum(entry.probability, 100);
    const mobAdvBadges = [];
    if (hasKey2) mobAdvBadges.push('次关键词');
    if (probNum !== 100) mobAdvBadges.push(`概率 ${probNum}%`);

    host.innerHTML = `
        <div class="st-wi-ed-top">
            <input type="text" class="st-wi-title-in" data-field="comment" value="${esc(entry.comment ?? '')}" placeholder="条目名称 / 备注…">
            <span class="st-wi-uid-pill" title="条目唯一编号 (UID)">UID #${entry.uid}</span>
            <label class="st-wi-ed-enable${enabled ? ' is-on' : ''}" title="${enabled ? '当前已开启，点击关闭' : '当前未开启，点击开启'}">
                <input type="checkbox" data-act="toggle-entry" data-uid="${entry.uid}"${enabled ? ' checked' : ''}>
                <span class="st-wi-ed-edot"></span>
                <span>${enabled ? '已开启' : '未开启'}</span>
            </label>
            <div class="st-seg st-wi-mode-seg" role="group" aria-label="触发策略">
                <button type="button" data-strategy="normal"${strat === 'normal' ? ' class="is-active"' : ''} title="绿灯 · 关键词触发"><i class="st-wi-lamp is-green"></i>关键词</button>
                <button type="button" data-strategy="constant"${strat === 'constant' ? ' class="is-active"' : ''} title="蓝灯 · 常驻激活"><i class="st-wi-lamp is-blue"></i>常驻</button>
                <button type="button" data-strategy="vectorized"${strat === 'vectorized' ? ' class="is-active"' : ''} title="紫灯 · 向量检索触发"><i class="st-wi-lamp is-purple"></i>向量</button>
            </div>
            <div class="st-wi-ed-ops">
                <span class="st-wi-save-status" data-state="${state.saveStatus}">已保存</span>
                <button type="button" class="st-icon-btn" data-act="open-editor-more" title="更多操作" aria-expanded="false">
                    <i class="fa-solid fa-ellipsis"></i>
                </button>
            </div>
        </div>

        <div class="st-wi-ed-scroll">
            <div class="st-wi-card st-wi-cfg-card">
                <div class="st-wi-grid-2">
                    <label class="st-wi-field">
                        <span>主关键词（逗号分隔）</span>
                        <input type="text" data-field="key" value="${esc((entry.key ?? []).join(', '))}" placeholder="例如：克鲁克森林, 艾尔哈特, 魔法">
                    </label>
                    <div class="st-wi-field st-wi-mob-foldable">
                        <span>次关键词与匹配逻辑</span>
                        <div class="st-wi-key2-row">
                            <input type="text" data-field="keysecondary" value="${esc((entry.keysecondary ?? []).join(', '))}" placeholder="可选次关键词…">
                            <select data-field="selectiveLogic">
                                ${SELECTIVE_LOGICS.map(l => `<option value="${l.value}"${Number(entry.selectiveLogic ?? 0) === l.value ? ' selected' : ''}>${l.label}</option>`).join('')}
                            </select>
                        </div>
                    </div>
                </div>

                <div class="st-wi-props-grid">
                    <label class="st-wi-field">
                        <span>注入位置</span>
                        <select data-field="position">
                            ${POSITIONS.map(p => `<option value="${p.value}"${pos === p.value ? ' selected' : ''}>${p.label}</option>`).join('')}
                        </select>
                    </label>
                    <label class="st-wi-field">
                        <span>顺序 (Order)</span>
                        <input type="number" data-field="order" value="${entryNum(entry.order, 100)}">
                    </label>
                    ${
                        pos === 7
                            ? `<label class="st-wi-field st-wi-outlet-field">
                                   <span>Outlet 出口名称（{{outlet::名称}}）</span>
                                   <input type="text" data-field="outletName" value="${esc(entry.outletName ?? '')}" placeholder="输入 Outlet 名称…">
                               </label>`
                            : `<label class="st-wi-field${pos === 4 ? '' : ' is-dim st-wi-mob-hide-dim'}">
                                   <span>深度 (@D)</span>
                                   <input type="number" min="0" data-field="depth" value="${entryNum(entry.depth, 4)}"${pos === 4 ? '' : ' disabled'}>
                               </label>
                               <label class="st-wi-field${pos === 4 ? '' : ' is-dim st-wi-mob-hide-dim'}">
                                   <span>注入角色</span>
                                   <select data-field="role"${pos === 4 ? '' : ' disabled'}>
                                       ${ROLES.map(r => `<option value="${r.value}"${Number(entry.role ?? 0) === r.value ? ' selected' : ''}>${r.short}</option>`).join('')}
                                   </select>
                               </label>`
                    }
                    <label class="st-wi-field st-wi-mob-foldable">
                        <span>概率 (%)</span>
                        <input type="number" min="0" max="100" data-field="probability" value="${probNum}">
                    </label>
                </div>

                <details class="st-wi-adv">
                    <summary>
                        <i class="fa-solid fa-sliders"></i>
                        <span>更多触发设置</span>
                        ${mobAdvBadges.length > 0 ? `<em class="st-wi-adv-badge">${esc(mobAdvBadges.join(' · '))}</em>` : ''}
                        <i class="fa-solid fa-chevron-down st-wi-adv-arrow" aria-hidden="true"></i>
                    </summary>
                    <div class="st-wi-adv-body">
                        <div class="st-wi-props-grid">
                            <label class="st-wi-field">
                                <span>互斥分组 (Group)</span>
                                <input type="text" data-field="group" value="${esc(entry.group ?? '')}" placeholder="互斥分组名">
                            </label>
                            <label class="st-wi-field">
                                <span>分组权重</span>
                                <input type="number" min="1" max="10000" data-field="groupWeight" value="${entry.groupWeight ?? ''}" placeholder="100">
                            </label>
                            <label class="st-wi-field">
                                <span>黏性 (Sticky)</span>
                                <input type="number" min="0" data-field="sticky" value="${entry.sticky ?? ''}" placeholder="0">
                            </label>
                            <label class="st-wi-field">
                                <span>冷却 (Cooldown)</span>
                                <input type="number" min="0" data-field="cooldown" value="${entry.cooldown ?? ''}" placeholder="0">
                            </label>
                            <label class="st-wi-field">
                                <span>延迟 (Delay)</span>
                                <input type="number" min="0" data-field="delay" value="${entry.delay ?? ''}" placeholder="0">
                            </label>
                        </div>
                        <div class="st-wi-props-grid st-wi-props-grid-4">
                            <label class="st-wi-field">
                                <span>扫描深度</span>
                                <input type="number" min="0" data-field="scanDepth" value="${entry.scanDepth ?? ''}" placeholder="跟随全局">
                            </label>
                            <label class="st-wi-field">
                                <span>区分大小写</span>
                                <select data-triflag="caseSensitive">
                                    ${TRI_BOOL_OPTIONS.map(o => `<option value="${o.value}"${triVal(entry.caseSensitive) === o.value ? ' selected' : ''}>${o.label}</option>`).join('')}
                                </select>
                            </label>
                            <label class="st-wi-field">
                                <span>全词匹配</span>
                                <select data-triflag="matchWholeWords">
                                    ${TRI_BOOL_OPTIONS.map(o => `<option value="${o.value}"${triVal(entry.matchWholeWords) === o.value ? ' selected' : ''}>${o.label}</option>`).join('')}
                                </select>
                            </label>
                            <label class="st-wi-field">
                                <span>分组评分</span>
                                <select data-triflag="useGroupScoring">
                                    ${TRI_BOOL_OPTIONS.map(o => `<option value="${o.value}"${triVal(entry.useGroupScoring) === o.value ? ' selected' : ''}>${o.label}</option>`).join('')}
                                </select>
                            </label>
                        </div>
                        <div class="st-wi-flags">
                            <label class="st-wi-chk"><input type="checkbox" data-flag="useProbability"${entry.useProbability !== false ? ' checked' : ''}><span>启用概率</span></label>
                            <label class="st-wi-chk"><input type="checkbox" data-flag="ignoreBudget"${entry.ignoreBudget ? ' checked' : ''}><span>忽略 Token 预算</span></label>
                            <label class="st-wi-chk"><input type="checkbox" data-flag="groupOverride"${entry.groupOverride ? ' checked' : ''}><span>分组优先</span></label>
                            <label class="st-wi-chk"><input type="checkbox" data-flag="excludeRecursion"${entry.excludeRecursion ? ' checked' : ''}><span>不可被递归触发</span></label>
                            <label class="st-wi-chk"><input type="checkbox" data-flag="preventRecursion"${entry.preventRecursion ? ' checked' : ''}><span>禁止触发递归</span></label>
                            <label class="st-wi-chk"><input type="checkbox" data-flag="delayUntilRecursion"${delayRecChecked ? ' checked' : ''}><span>延迟至递归触发</span></label>
                        </div>
                    </div>
                </details>
            </div>

            <div class="st-wi-card st-wi-content-card">
                <div class="st-wi-content-head">
                    <span class="st-wi-content-title"><i class="fa-regular fa-file-lines"></i> 正文内容</span>
                    <div class="st-wi-content-tools">
                        <span class="st-wi-content-stat">${contentText.length} 字 · 约 ${approxTokens(contentText)} Tokens</span>
                        <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-act="toggle-expand" hidden></button>
                    </div>
                </div>
                <div class="st-wi-content-wrap">
                    <textarea class="st-wi-textarea" data-field="content" placeholder="在此编写该条目的世界观、人物设定或剧情规则…">${esc(contentText)}</textarea>
                    <div class="st-wi-expand-bar" hidden>
                        <button type="button" class="st-btn st-btn-primary st-wi-expand-pill" data-act="expand-content">
                            <i class="fa-solid fa-angles-down"></i>
                            <span>展开全文（共 ${contentText.length} 字 · 约 ${approxTokens(contentText)} Tokens）</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>`;

    const advDetails = host.querySelector('.st-wi-adv');
    const cfgCard = host.querySelector('.st-wi-cfg-card');
    if (advDetails && cfgCard) {
        advDetails.addEventListener('toggle', () => {
            cfgCard.classList.toggle('is-adv-open', advDetails.open);
        });
    }

    renderEditorMobBar();
    requestAnimationFrame(() => syncContentBoxHeight());
    if (contentText.trim()) {
        scheduleTokenCalibration(entry.uid, contentText, { immediate: true });
    } else {
        cancelTokenCalibration();
    }
}

function renderAll() {
    if (!state.els) return;
    if (state.layer === 'hub') {
        renderHub();
    } else {
        renderEditorBanner();
        renderEntries();
    }
}

/* ------------------------------------------------------------------ */
/* 侧栏拖拽调宽 & 拖拽状态清理                                           */
/* ------------------------------------------------------------------ */

function bindColumnResizer(resizer, { cssVar, prefKey, min, max, getAnchorLeft }) {
    if (!resizer) return;
    const apply = w => {
        const clamped = Math.max(min, Math.min(max, Math.round(w)));
        if (state.els?.studio) state.els.studio.style.setProperty(cssVar, `${clamped}px`);
        return clamped;
    };

    apply(getPrefs()[prefKey]);

    resizer.addEventListener('pointerdown', event => {
        event.preventDefault();
        resizer.classList.add('is-dragging');
        resizer.setPointerCapture?.(event.pointerId);

        const baseLeft = getAnchorLeft();
        let lastW = getPrefs()[prefKey];

        const onMove = ev => {
            lastW = apply(ev.clientX - baseLeft);
        };
        const onUp = () => {
            resizer.classList.remove('is-dragging');
            window.removeEventListener('pointermove', onMove);
            window.removeEventListener('pointerup', onUp);
            setPref(prefKey, lastW);
        };

        window.addEventListener('pointermove', onMove);
        window.addEventListener('pointerup', onUp);
    });
}

function clearAllWiDrags() {
    const hadBook = state.draggingBooks.length > 0;
    const hadGroup = state.draggingGroupIds.length > 0;
    state.draggingBooks = [];
    state.draggingGroupIds = [];
    document.body.classList.remove('st-dragging-wi-book', 'st-dragging-wi-group');
    state.els?.studio
        ?.querySelectorAll('.is-dragging, .is-drop-over, .is-drop-before, .is-drop-after')
        .forEach(el => el.classList.remove('is-dragging', 'is-drop-over', 'is-drop-before', 'is-drop-after'));
    if (hadBook) {
        renderGroupSidebar();
        renderBookBatchBar();
    } else if (hadGroup) {
        renderGroupBatchBar();
    }
}

/* ------------------------------------------------------------------ */
/* 挂载、事件绑定与外部刷新                                              */
/* ------------------------------------------------------------------ */

export async function refreshWorldInfoView() {
    if (!state.els || state.selfGlobalUpdateDepth > 0) return;
    await syncBookList();
    renderAll();
    if (state.groupModalOpen) renderGroupAssignModal();
    if (state.transferModalOpen) renderTransferModal();
}

export async function mountWorldInfoView(
    host,
    { bookName = '', onOpenLegacy, onClose, onOpenBatchImport, onBindEmbeddedWorlds, onOpenCharDetail } = {},
) {
    unmountWorldInfoView();

    state.host = host;
    state.onOpenLegacy = onOpenLegacy ?? null;
    state.onClose = onClose ?? null;
    state.onOpenBatchImport = onOpenBatchImport ?? null;
    state.onBindEmbeddedWorlds = onBindEmbeddedWorlds ?? null;
    state.onOpenCharDetail = onOpenCharDetail ?? null;
    const prefs = getPrefs();
    state.bookSort = prefs.wiBookSort || 'name_asc';
    state.bookView = prefs.wiBookView === 'list' ? 'list' : 'grid';
    state.hideBound = Boolean(prefs.wiHideBound);
    state.layer = 'hub';
    state.mobEdPane = 'entries';

    host.innerHTML = `
        <div class="st-wi-studio" data-layer="hub" data-mob-ed-pane="entries">
            <!-- ==================== 第一层：世界书书库与分组管理 ==================== -->
            <div class="st-wi-hub">
                <div class="st-wi-gveil" aria-hidden="true"></div>
                <aside class="st-wi-gcol" aria-label="世界书分组">
                    <div class="st-wi-col-head">
                        <span class="st-wi-col-title">世界书</span>
                        <button type="button" class="st-icon-btn st-wi-gcol-close" data-act="close-gside" title="收起分组栏">
                            <i class="fa-solid fa-xmark"></i>
                        </button>
                    </div>
                    <div class="st-wi-gcol-scroll"></div>
                    <div class="st-wi-gcol-batch-bar" hidden></div>
                    <div class="st-wi-col-foot">
                        <details class="st-wi-side-tools">
                            <summary>
                                <i class="fa-solid fa-toolbox"></i>
                                <span>更多工具</span>
                                <i class="fa-solid fa-chevron-down st-wi-side-tools-arrow" aria-hidden="true"></i>
                            </summary>
                            <div class="st-wi-side-tools-body">
                                ${
                                    state.onBindEmbeddedWorlds
                                        ? `<button type="button" class="st-wi-side-tool-btn" data-act="bind-embedded-worlds" title="从角色卡导入并绑定内嵌世界书">
                                               <i class="fa-solid fa-book-bookmark"></i><span>绑定内嵌世界书</span>
                                           </button>`
                                        : ''
                                }
                                <button type="button" class="st-wi-side-tool-btn" data-act="legacy-wi" title="打开世界书全局扫描设置">
                                    <i class="fa-solid fa-sliders"></i><span>全局扫描设置</span>
                                </button>
                            </div>
                        </details>
                    </div>
                    <div class="st-col-resizer st-wi-resizer-books" title="拖动调整分组栏宽度" aria-hidden="true"><span></span></div>
                </aside>

                <section class="st-wi-hub-main">
                    <header class="st-wi-hub-head">
                        <div class="st-wi-hub-head-left">
                            <div class="st-wi-hub-heading">
                                <h2 class="st-wi-hub-title">全部世界书</h2>
                                <span class="st-wi-hub-count"></span>
                            </div>
                            <div class="st-wi-mob-search-wrap">
                                <input type="search" class="st-wi-mob-book-search" placeholder="搜索世界书、分组或角色…" autocomplete="off" spellcheck="false">
                            </div>
                        </div>

                        <div class="st-wi-hub-head-acts">
                            <div class="st-wi-hub-tools-wrap">
                                <input type="search" class="st-wi-book-search" placeholder="搜索世界书、分组或角色…" autocomplete="off" spellcheck="false">
                                <button type="button" class="st-wi-filter-pill st-wi-hidebound-btn" data-act="toggle-hide-bound" title="隐藏已绑定角色卡的世界书，仅显示独立世界书">
                                    <i class="fa-solid fa-link-slash"></i><span>隐藏角色绑定</span>
                                </button>
                                <div class="st-wi-view-seg" role="group" aria-label="世界书展示模式">
                                    <button type="button" data-wi-view="grid" title="卡片网格"><i class="fa-solid fa-table-cells-large"></i></button>
                                    <button type="button" data-wi-view="list" title="紧凑列表"><i class="fa-solid fa-bars-staggered"></i></button>
                                </div>
                                <select class="st-wi-book-sort" title="世界书排序">
                                    ${BOOK_SORT_OPTIONS.map(o => `<option value="${o.id}">${o.label}</option>`).join('')}
                                </select>
                                <button type="button" class="st-wi-select-btn" data-act="toggle-book-select" title="多选世界书">
                                    <i class="fa-regular fa-square-check"></i><span>多选</span>
                                </button>
                                <button type="button" class="st-btn st-btn-primary st-btn-xs st-wi-new-btn" data-act="new-book" title="新建世界书">
                                    <i class="fa-solid fa-plus"></i><span>新建</span>
                                </button>
                                <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-act="import-book" title="批量导入世界书">
                                    <i class="fa-solid fa-file-arrow-up"></i><span>导入</span>
                                </button>
                            </div>
                            <button type="button" class="st-icon-btn st-wi-hub-more-btn" data-act="open-hub-more" title="选项与设置" aria-label="选项与设置" aria-expanded="false">
                                <i class="fa-solid fa-sliders"></i>
                            </button>
                            <button type="button" class="st-btn st-btn-primary st-btn-xs st-wi-mob-new-btn" data-act="new-book" title="新建世界书">
                                <i class="fa-solid fa-plus"></i><span>新建</span>
                            </button>
                            <button type="button" class="st-icon-btn st-wi-close-btn" data-act="close-studio" title="退出世界书" aria-label="退出世界书">
                                <i class="fa-solid fa-xmark"></i>
                            </button>
                        </div>
                    </header>

                    <div class="st-wi-mob-sel-head" hidden></div>

                    <div class="st-wi-mob-chips-wrap">
                        <div class="st-wi-mob-chips-bar">
                            <button type="button" class="st-wi-mob-gbtn" data-act="toggle-gside" title="打开分组目录" aria-label="打开分组目录">
                                <i class="fa-solid fa-bars" aria-hidden="true"></i>
                                <span class="st-wi-mob-gdot" hidden></span>
                            </button>
                            <div class="st-wi-mob-chips" aria-label="世界书分类与分组"></div>
                        </div>
                    </div>

                    <div class="st-wi-preset-bar" hidden></div>
                    <div class="st-wi-group-banner" hidden></div>
                    <div class="st-wi-active-strip" aria-label="正在打开的全局世界书" hidden></div>
                    <div class="st-wi-book-batch-bar" hidden></div>
                    <div class="st-wi-trash-dock" data-drop-delete-wi="books" hidden></div>

                    <div class="st-wi-hub-scroll">
                        <div class="st-wi-book-grid" data-book-view="grid"></div>
                    </div>
                </section>
            </div>

            <!-- ==================== 第二层：条目选择（左）+ 条目编辑（右） ==================== -->
            <div class="st-wi-editor-layer">
                <header class="st-wi-ed-banner"></header>

                <nav class="st-wi-ed-mob-bar" aria-label="世界书导航"></nav>

                <div class="st-wi-ed-split">
                    <section class="st-wi-col-entries">
                        <div class="st-wi-col-head">
                            <div class="st-wi-cur-book">
                                <span class="st-wi-cur-book-title">条目</span>
                                <span class="st-wi-entry-count"></span>
                            </div>
                            <div class="st-wi-book-actions">
                                <button type="button" class="st-wi-head-pill st-wi-eselect-btn" data-act="toggle-entry-select" title="多选条目">
                                    <i class="fa-regular fa-square-check"></i><span>多选</span>
                                </button>
                                <button type="button" class="st-btn st-btn-primary st-btn-xs" data-act="new-entry">
                                    <i class="fa-solid fa-plus"></i> 新增
                                </button>
                                <button type="button" class="st-icon-btn st-wi-etool-btn" data-act="open-entries-more" title="更多条目工具" aria-expanded="false">
                                    <i class="fa-solid fa-ellipsis"></i>
                                </button>
                            </div>
                        </div>

                        <div class="st-wi-entry-tools">
                            <div class="st-wi-entry-search-row">
                                <input type="search" class="st-wi-entry-search" placeholder="搜索标题、关键词或正文…" autocomplete="off" spellcheck="false">
                                <button type="button" class="st-wi-filter-pill st-wi-mob-efilter-btn" data-act="open-entries-filter" title="筛选与排序" aria-expanded="false">
                                    <i class="fa-solid fa-filter"></i><span>筛选</span>
                                </button>
                            </div>
                            <div class="st-wi-sort-row">
                                <select class="st-wi-pos-sel" title="按注入位置/深度筛选">
                                    ${POS_FILTERS.map(f => `<option value="${f.id}">${f.label}</option>`).join('')}
                                </select>
                                <select class="st-wi-sort-sel" title="条目排序方式">
                                    ${SORT_OPTIONS.map(s => `<option value="${s.id}">${s.label}</option>`).join('')}
                                </select>
                                <button type="button" class="st-icon-btn st-wi-grp-btn" data-act="toggle-group" title="按注入位置分组显示">
                                    <i class="fa-solid fa-layer-group"></i>
                                </button>
                                <button type="button" class="st-icon-btn st-wi-grp-all-btn" data-act="toggle-all-groups" title="折叠全部位置分组" hidden>
                                    <i class="fa-solid fa-angles-up"></i>
                                </button>
                            </div>
                            <div class="st-wi-filters">
                                <button type="button" data-ef="all" class="is-active">全部</button>
                                <button type="button" data-ef="enabled">开启</button>
                                <button type="button" data-ef="constant">蓝灯</button>
                                <button type="button" data-ef="keyword">绿灯</button>
                                <button type="button" data-ef="vectorized">紫灯</button>
                                <button type="button" data-ef="disabled">未开</button>
                            </div>
                        </div>

                        <div class="st-wi-entry-list" tabindex="-1"></div>
                        <div class="st-wi-entry-batch-bar" hidden></div>
                        <div class="st-col-resizer st-wi-resizer-entries" title="拖动调整条目列宽度" aria-hidden="true"><span></span></div>
                    </section>

                    <section class="st-wi-col-editor">
                        <div class="st-wi-ed-wrap"></div>
                    </section>
                </div>
            </div>
        </div>`;

    const studio = host.querySelector('.st-wi-studio');
    const gcol = studio.querySelector('.st-wi-gcol');
    const entriesCol = studio.querySelector('.st-wi-col-entries');
    state.unbindSwipe?.();
    state.unbindSwipe = bindSwipeDrawer(studio, {
        maxWidth: 768,
        isOpen: () => Boolean(state.els?.studio?.classList.contains('is-gside-open')),
        canOpen: () =>
            state.layer === 'hub' &&
            !document.querySelector(
                '#st-wi-group-modal.is-open, #st-wi-transfer-modal.is-open, #st-wi-apply-order-modal.is-open, #st-wi-del-modal.is-open',
            ),
        canClose: () => state.layer === 'hub',
        onOpen: () => setMobileGroupDrawerOpen(true),
        onClose: () => setMobileGroupDrawerOpen(false),
    });

    state.els = {
        studio,
        gcol,
        gveil: studio.querySelector('.st-wi-gveil'),
        groupScroll: studio.querySelector('.st-wi-gcol-scroll'),
        groupBatchBar: studio.querySelector('.st-wi-gcol-batch-bar'),
        hubTitle: studio.querySelector('.st-wi-hub-title'),
        hubCount: studio.querySelector('.st-wi-hub-count'),
        bookSelectBtn: studio.querySelector('.st-wi-select-btn'),
        bookSearch: studio.querySelector('.st-wi-book-search'),
        mobBookSearch: studio.querySelector('.st-wi-mob-book-search'),
        hideBoundBtn: studio.querySelector('.st-wi-hidebound-btn'),
        bookViewBtns: [...studio.querySelectorAll('[data-wi-view]')],
        bookSortSelect: studio.querySelector('.st-wi-book-sort'),
        mobGbtnDot: studio.querySelector('.st-wi-mob-gdot'),
        mobChipsWrap: studio.querySelector('.st-wi-mob-chips-wrap'),
        mobChips: studio.querySelector('.st-wi-mob-chips'),
        mobSelHead: studio.querySelector('.st-wi-mob-sel-head'),
        presetBar: studio.querySelector('.st-wi-preset-bar'),
        groupBanner: studio.querySelector('.st-wi-group-banner'),
        activeStrip: studio.querySelector('.st-wi-active-strip'),
        hubScroll: studio.querySelector('.st-wi-hub-scroll'),
        bookGrid: studio.querySelector('.st-wi-book-grid'),
        bookBatchBar: studio.querySelector('.st-wi-book-batch-bar'),
        bookTrashDock: studio.querySelector('.st-wi-trash-dock'),

        edBanner: studio.querySelector('.st-wi-ed-banner'),
        edMobBar: studio.querySelector('.st-wi-ed-mob-bar'),
        entrySelectBtn: studio.querySelector('.st-wi-eselect-btn'),
        entryCount: studio.querySelector('.st-wi-entry-count'),
        entrySearch: studio.querySelector('.st-wi-entry-search'),
        mobEntryFilterBtn: studio.querySelector('.st-wi-mob-efilter-btn'),
        posSelect: studio.querySelector('.st-wi-pos-sel'),
        sortSelect: studio.querySelector('.st-wi-sort-sel'),
        groupToggle: studio.querySelector('.st-wi-grp-btn'),
        collapseGroupsBtn: studio.querySelector('.st-wi-grp-all-btn'),
        filterBtns: [...studio.querySelectorAll('[data-ef]')],
        entryList: studio.querySelector('.st-wi-entry-list'),
        entryBatchBar: studio.querySelector('.st-wi-entry-batch-bar'),
        editor: studio.querySelector('.st-wi-ed-wrap'),
    };

    bindColumnResizer(studio.querySelector('.st-wi-resizer-books'), {
        cssVar: '--st-wi-books-w',
        prefKey: 'wiBooksWidth',
        min: 184,
        max: 360,
        getAnchorLeft: () => gcol.getBoundingClientRect().left,
    });

    bindColumnResizer(studio.querySelector('.st-wi-resizer-entries'), {
        cssVar: '--st-wi-entries-w',
        prefKey: 'wiEntriesWidth',
        min: 220,
        max: 500,
        getAnchorLeft: () => entriesCol.getBoundingClientRect().left,
    });

    const editorCol = studio.querySelector('.st-wi-col-editor');
    if (editorCol && typeof ResizeObserver === 'function') {
        let lastEditorW = 0;
        state.editorResizeObserver?.disconnect();
        state.editorResizeObserver = new ResizeObserver(entries => {
            const w = Math.round(entries[0]?.contentRect?.width ?? 0);
            if (w > 0 && w !== lastEditorW) {
                lastEditorW = w;
                syncContentBoxHeight();
            }
        });
        state.editorResizeObserver.observe(editorCol);
    }

    if (state.els.hubScroll) {
        state.els.hubScroll.addEventListener('scroll', handleHubScroll, { passive: true });
        if (typeof ResizeObserver === 'function') {
            let lastHubW = 0;
            let lastHubH = 0;
            hubVgrid.resizeObs?.disconnect();
            hubVgrid.resizeObs = new ResizeObserver(entries => {
                const rect = entries[0]?.contentRect;
                const w = Math.round(rect?.width ?? 0);
                const h = Math.round(rect?.height ?? 0);
                if (w > 0 && (w !== lastHubW || Math.abs(h - lastHubH) >= 24)) {
                    lastHubW = w;
                    lastHubH = h;
                    scheduleHubVirtualRelayout();
                }
            });
            hubVgrid.resizeObs.observe(state.els.hubScroll);
        }
    }

    /* ---------- 长按手势（书本卡片 / 左侧分组 / 第二层条目） ---------- */

    bindLongPress(state.els.bookGrid, {
        selector: '.st-wi-bcard',
        ignoreSelector: 'button, input, label, a',
        onTrigger: card => {
            const b = card.dataset.book;
            if (!b) return;
            state.suppressBookClickUntil = Date.now() + 550;
            if (!state.bookSelectMode) enterBookSelectMode(b);
            else toggleBookSelect(b);
        },
    });

    bindLongPress(state.els.groupScroll, {
        selector: '.st-wi-gitem',
        ignoreSelector: 'button, input, label',
        onTrigger: item => {
            const gid = item.dataset.hubGroup;
            if (!gid) return;
            state.suppressGroupClickUntil = Date.now() + 550;
            if (!state.groupSelectMode) enterGroupSelectMode(gid);
            else toggleGroupSelect(gid);
        },
    });

    bindLongPress(state.els.entryList, {
        selector: '.st-wi-eitem',
        ignoreSelector: 'button, input, label, .st-wi-edrag',
        onTrigger: item => {
            const uid = Number(item.dataset.uid);
            if (!Number.isFinite(uid)) return;
            state.suppressEntryClickUntil = Date.now() + 550;
            if (!state.entrySelectMode) enterEntrySelectMode(uid);
            else toggleEntrySelect(uid);
        },
    });

    bindEntryPointerDrag(state.els.entryList);
    state.entryListKeyCleanup = bindEntryListKeyboardNav(state.els.entryList);
    state.els.entryList.addEventListener('scroll', handleEntryListScroll, { passive: true });

    /* ---------- 搜索与排序 ---------- */

    state.els.bookGrid.addEventListener(
        'error',
        event => {
            const img = event.target;
            if (img instanceof HTMLImageElement && img.classList.contains('st-wi-bchar-av')) {
                img.style.display = 'none';
            }
        },
        true,
    );

    const handleBookSearchInput = sourceInput => {
        state.bookQuery = sourceInput.value;
        if (state.els.bookSearch && state.els.bookSearch !== sourceInput) {
            state.els.bookSearch.value = state.bookQuery;
        }
        if (state.els.mobBookSearch && state.els.mobBookSearch !== sourceInput) {
            state.els.mobBookSearch.value = state.bookQuery;
        }
        window.clearTimeout(state.bookSearchTimer);
        if (!state.bookQuery.trim()) {
            state.bookSearchTimer = 0;
            renderHubMain();
            return;
        }
        state.bookSearchTimer = window.setTimeout(() => {
            state.bookSearchTimer = 0;
            renderHubMain();
        }, SEARCH_DEBOUNCE_MS);
    };

    state.els.bookSearch.addEventListener('input', () => handleBookSearchInput(state.els.bookSearch));
    state.els.mobBookSearch?.addEventListener('input', () => handleBookSearchInput(state.els.mobBookSearch));

    state.els.bookSortSelect.addEventListener('change', () => {
        state.bookSort = state.els.bookSortSelect.value;
        setPref('wiBookSort', state.bookSort);
        renderHubMain();
    });

    state.els.entrySearch.addEventListener('input', () => {
        state.entryQuery = state.els.entrySearch.value;
        window.clearTimeout(state.entrySearchTimer);
        if (!state.entryQuery.trim()) {
            state.entrySearchTimer = 0;
            renderEntries({ resetScroll: true });
            return;
        }
        state.entrySearchTimer = window.setTimeout(() => {
            state.entrySearchTimer = 0;
            renderEntries({ resetScroll: true });
        }, SEARCH_DEBOUNCE_MS);
    });

    state.els.posSelect.addEventListener('change', () => {
        state.posFilter = state.els.posSelect.value;
        renderEntries({ resetScroll: true });
    });

    state.els.sortSelect.addEventListener('change', () => {
        setPref('wiSort', state.els.sortSelect.value);
        renderEntries({ resetScroll: true });
    });

    state.els.gveil?.addEventListener('click', () => setMobileGroupDrawerOpen(false));

    /* ---------- 第一层拖拽（单本/多选世界书 <-> 分组/已开启/垃圾桶；分组排序/删除） ---------- */

    state.els.bookGrid.addEventListener('dragstart', event => {
        const card = event.target.closest('.st-wi-bcard');
        if (!card || event.target.closest('button, input, label')) {
            event.preventDefault();
            return;
        }
        const b = card.dataset.book;
        if (!b) {
            event.preventDefault();
            return;
        }
        const dragList =
            state.bookSelectMode && state.selectedBooks.has(b) ? [...state.selectedBooks] : [b];
        state.draggingBooks = dragList;
        if (event.dataTransfer) {
            event.dataTransfer.effectAllowed = 'copyMove';
            event.dataTransfer.setData('application/x-st-wi-books', JSON.stringify(dragList));
            if (dragList.length > 1) {
                const ghost = createDragGhost(`正在拖动 ${dragList.length} 本世界书`);
                try {
                    event.dataTransfer.setDragImage(ghost, 20, 18);
                } catch {
                    /* 忽略 */
                }
            }
        }
        const set = new Set(dragList);
        state.els.bookGrid.querySelectorAll('.st-wi-bcard').forEach(el => {
            if (set.has(el.dataset.book)) el.classList.add('is-dragging');
        });
        document.body.classList.add('st-dragging-wi-book');
        requestAnimationFrame(() => {
            if (state.draggingBooks.length === 0) return;
            renderGroupSidebar();
            renderBookBatchBar();
        });
    });

    state.els.groupScroll.addEventListener('dragstart', event => {
        const item = event.target.closest('.st-wi-gitem');
        if (!item || event.target.closest('button')) {
            event.preventDefault();
            return;
        }
        const gid = item.dataset.hubGroup;
        if (!gid) {
            event.preventDefault();
            return;
        }
        const dragIds =
            state.groupSelectMode && state.selectedGroupIds.has(gid) ? [...state.selectedGroupIds] : [gid];
        state.draggingGroupIds = dragIds;
        if (event.dataTransfer) {
            event.dataTransfer.effectAllowed = 'move';
            event.dataTransfer.setData('application/x-st-wi-groups', JSON.stringify(dragIds));
            if (dragIds.length > 1) {
                const ghost = createDragGhost(`正在拖动 ${dragIds.length} 个分组`);
                try {
                    event.dataTransfer.setDragImage(ghost, 20, 18);
                } catch {
                    /* 忽略 */
                }
            }
        }
        const set = new Set(dragIds);
        state.els.groupScroll.querySelectorAll('.st-wi-gitem').forEach(el => {
            if (set.has(el.dataset.hubGroup)) el.classList.add('is-dragging');
        });
        document.body.classList.add('st-dragging-wi-group');
        requestAnimationFrame(() => {
            if (state.draggingGroupIds.length === 0) return;
            renderGroupBatchBar();
        });
    });

    state.winDragEndHandler = () => clearAllWiDrags();
    studio.addEventListener('dragend', state.winDragEndHandler);
    window.addEventListener('dragend', state.winDragEndHandler);

    const resolveDraggedBooks = event => {
        if (state.draggingBooks.length > 0) return [...state.draggingBooks];
        try {
            const parsed = JSON.parse(event.dataTransfer?.getData('application/x-st-wi-books') || '[]');
            return Array.isArray(parsed) ? parsed.filter(Boolean) : [];
        } catch {
            return [];
        }
    };

    const resolveDraggedGroups = event => {
        if (state.draggingGroupIds.length > 0) return [...state.draggingGroupIds];
        try {
            const parsed = JSON.parse(event.dataTransfer?.getData('application/x-st-wi-groups') || '[]');
            return Array.isArray(parsed) ? parsed.filter(Boolean) : [];
        } catch {
            return [];
        }
    };

    const bookDropSelector = '[data-drop-wi-group], [data-drop-wi-create-group], [data-drop-wi-global]';
    gcol.addEventListener('dragover', event => {
        if (state.draggingBooks.length > 0 || document.body.classList.contains('st-dragging-wi-book')) {
            const target = event.target.closest(bookDropSelector);
            gcol.querySelectorAll('.is-drop-over').forEach(el => {
                if (el !== target) el.classList.remove('is-drop-over');
            });
            if (!target) return;
            event.preventDefault();
            if (event.dataTransfer) event.dataTransfer.dropEffect = 'copy';
            target.classList.add('is-drop-over');
            return;
        }
        if (state.draggingGroupIds.length > 0 || document.body.classList.contains('st-dragging-wi-group')) {
            const trash = event.target.closest('[data-drop-delete-wi="groups"]');
            const orderTarget = event.target.closest('[data-drop-wi-group-order]');
            gcol.querySelectorAll('.is-drop-over, .is-drop-before, .is-drop-after').forEach(el =>
                el.classList.remove('is-drop-over', 'is-drop-before', 'is-drop-after'),
            );
            if (trash) {
                event.preventDefault();
                if (event.dataTransfer) event.dataTransfer.dropEffect = 'move';
                trash.classList.add('is-drop-over');
                return;
            }
            if (orderTarget && !state.draggingGroupIds.includes(orderTarget.dataset.dropWiGroupOrder)) {
                event.preventDefault();
                if (event.dataTransfer) event.dataTransfer.dropEffect = 'move';
                const rect = orderTarget.getBoundingClientRect();
                const after = event.clientY > rect.top + rect.height / 2;
                orderTarget.classList.add(after ? 'is-drop-after' : 'is-drop-before');
            }
        }
    });

    gcol.addEventListener('dragleave', event => {
        const target = event.target.closest(
            `${bookDropSelector}, [data-drop-delete-wi="groups"], [data-drop-wi-group-order]`,
        );
        if (target && !target.contains(event.relatedTarget)) {
            target.classList.remove('is-drop-over', 'is-drop-before', 'is-drop-after');
        }
    });

    gcol.addEventListener('drop', event => {
        if (state.draggingGroupIds.length > 0 || document.body.classList.contains('st-dragging-wi-group')) {
            const draggedIds = resolveDraggedGroups(event);
            const trash = event.target.closest('[data-drop-delete-wi="groups"]');
            const orderTarget = event.target.closest('[data-drop-wi-group-order]');
            if (draggedIds.length === 0 || (!trash && !orderTarget)) return;
            event.preventDefault();
            event.stopPropagation();
            const after = orderTarget
                ? event.clientY > orderTarget.getBoundingClientRect().top + orderTarget.getBoundingClientRect().height / 2
                : false;
            const targetId = orderTarget?.dataset.dropWiGroupOrder;
            clearAllWiDrags();
            if (trash) {
                void deleteGroupsWithConfirm(draggedIds);
            } else if (targetId && !draggedIds.includes(targetId)) {
                reorderWorldInfoGroups(draggedIds, targetId, after ? 'after' : 'before');
                renderGroupSidebar();
            }
            return;
        }

        const target = event.target.closest(bookDropSelector);
        if (!target) return;
        const books = resolveDraggedBooks(event);
        if (books.length === 0) return;

        event.preventDefault();
        event.stopPropagation();
        clearAllWiDrags();

        if (target.dataset.dropWiGlobal) {
            void setGlobalBooks(books, true).then(n => {
                if (n > 0) toast('success', `已全局开启 ${n} 本世界书`);
            });
            return;
        }
        if (target.dataset.dropWiCreateGroup) {
            void promptCreateGroup({ attachBooks: books });
            return;
        }
        const gid = target.dataset.dropWiGroup;
        if (gid) {
            const g = getWorldInfoGroupById(gid);
            const added = addBooksToWorldInfoGroup(gid, books);
            if (added > 0) {
                toast('success', `已将 ${added} 本世界书加入分组「${g?.name ?? ''}」`);
            } else {
                toast('info', `所选世界书均已在分组「${g?.name ?? ''}」中`);
            }
            renderHub();
        }
    });

    state.els.bookTrashDock?.addEventListener('dragover', event => {
        if (state.draggingBooks.length === 0 && !document.body.classList.contains('st-dragging-wi-book')) return;
        event.preventDefault();
        if (event.dataTransfer) event.dataTransfer.dropEffect = 'move';
        state.els.bookTrashDock.classList.add('is-drop-over');
    });
    state.els.bookTrashDock?.addEventListener('dragleave', event => {
        if (!state.els.bookTrashDock.contains(event.relatedTarget)) {
            state.els.bookTrashDock.classList.remove('is-drop-over');
        }
    });
    state.els.bookTrashDock?.addEventListener('drop', event => {
        const books = resolveDraggedBooks(event);
        if (books.length === 0) return;
        event.preventDefault();
        event.stopPropagation();
        clearAllWiDrags();
        void deleteBooksWithConfirm(books);
    });

    /* ---------- 统一点击委托 ---------- */

    studio.addEventListener('click', event => {
        // 1. 分组颜色快捷面板（顶部上下文条）
        const hubGroupColor = event.target.closest('[data-hub-group-color]');
        if (hubGroupColor && state.hubGroupId) {
            setWorldInfoGroupsColor([state.hubGroupId], hubGroupColor.dataset.hubGroupColor || '');
            state.hubGroupColorOpen = false;
            toast('success', '分组颜色已更新');
            renderHub();
            return;
        }

        // 2. 左侧分组批量色板
        const gbarColor = event.target.closest('[data-gbar-color]');
        if (gbarColor) {
            const ids = [...state.selectedGroupIds];
            if (ids.length > 0) {
                const n = setWorldInfoGroupsColor(ids, gbarColor.dataset.gbarColor || '');
                state.groupBatchColorOpen = false;
                if (n > 0) toast('success', `已更新 ${n} 个分组颜色`);
                renderHub();
            }
            return;
        }

        // 3. 左侧分组批量栏按钮
        const gbarAct = event.target.closest('[data-gbar]')?.dataset.gbar;
        if (gbarAct) {
            if (gbarAct === 'exit') return exitGroupSelectMode();
            if (gbarAct === 'toggle-all') {
                const groups = getWorldInfoGroups();
                const allSel = groups.length > 0 && groups.every(g => state.selectedGroupIds.has(g.id));
                if (allSel) state.selectedGroupIds.clear();
                else for (const g of groups) state.selectedGroupIds.add(g.id);
                renderGroupSidebar();
                return;
            }
            if (gbarAct === 'color') {
                state.groupBatchColorOpen = !state.groupBatchColorOpen;
                renderGroupBatchBar();
                return;
            }
            const ids = [...state.selectedGroupIds];
            if (ids.length === 0) return;
            if (gbarAct === 'open-all' || gbarAct === 'close-all') {
                const groups = getWorldInfoGroups().filter(g => ids.includes(g.id));
                const books = groups.flatMap(g => getExistingBooksInGroup(g));
                const enable = gbarAct === 'open-all';
                void setGlobalBooks(books, enable).then(n => {
                    if (n > 0) {
                        toast('success', enable ? `已开启所选分组共 ${n} 本世界书` : `已关闭所选分组共 ${n} 本世界书`);
                    }
                });
                return;
            }
            if (gbarAct === 'delete') {
                void deleteGroupsWithConfirm(ids);
                return;
            }
        }

        // 4. 书本底部批量栏按钮
        const bbarAct = event.target.closest('[data-bbar]')?.dataset.bbar;
        if (bbarAct) {
            if (bbarAct === 'exit') return exitBookSelectMode();
            if (bbarAct === 'clear') {
                state.selectedBooks.clear();
                syncBookSelectUi();
                return;
            }
            if (bbarAct === 'select-all') {
                const vis = state.lastVisibleBooks.length > 0 ? state.lastVisibleBooks : getVisibleHubBooks();
                const allSel = vis.length > 0 && vis.every(b => state.selectedBooks.has(b));
                if (allSel) {
                    for (const b of vis) state.selectedBooks.delete(b);
                } else {
                    for (const b of vis) state.selectedBooks.add(b);
                }
                syncBookSelectUi();
                return;
            }
            if (bbarAct === 'invert') {
                const vis = state.lastVisibleBooks.length > 0 ? state.lastVisibleBooks : getVisibleHubBooks();
                for (const b of vis) {
                    if (state.selectedBooks.has(b)) state.selectedBooks.delete(b);
                    else state.selectedBooks.add(b);
                }
                syncBookSelectUi();
                return;
            }
            const bookSet = new Set(state.books);
            const sel = [...state.selectedBooks].filter(b => bookSet.has(b));
            if (sel.length === 0) return;
            if (bbarAct === 'global-on') {
                void setGlobalBooks(sel, true).then(n => {
                    if (n > 0) toast('success', `已批量开启 ${n} 本全局世界书`);
                });
                return;
            }
            if (bbarAct === 'global-off') {
                void setGlobalBooks(sel, false).then(n => {
                    if (n > 0) toast('success', `已批量关闭 ${n} 本全局世界书`);
                });
                return;
            }
            if (bbarAct === 'groups') return openGroupAssignModal(sel);
            if (bbarAct === 'remove-cur-group') {
                if (state.hubFilter === 'group' && state.hubGroupId) {
                    const g = getWorldInfoGroupById(state.hubGroupId);
                    const n = removeBooksFromWorldInfoGroup(state.hubGroupId, sel);
                    if (n > 0) toast('success', `已将 ${n} 本世界书移出分组「${g?.name ?? ''}」`);
                    renderHub();
                }
                return;
            }
            if (bbarAct === 'export') return void exportBooks(sel);
            if (bbarAct === 'delete') return void deleteBooksWithConfirm(sel);
        }

        // 5. 第二层条目批量栏按钮
        const ebarAct = event.target.closest('[data-ebar]')?.dataset.ebar;
        if (ebarAct) {
            if (ebarAct === 'exit') return exitEntrySelectMode();
            if (ebarAct === 'select-all') {
                const vis = getVisibleSortedEntries().map(e => Number(e.uid));
                const allSel = vis.length > 0 && vis.every(u => state.selectedEntryUids.has(u));
                if (allSel) {
                    for (const u of vis) state.selectedEntryUids.delete(u);
                } else {
                    for (const u of vis) state.selectedEntryUids.add(u);
                }
                syncEntrySelectUi();
                return;
            }
            if (ebarAct === 'invert') {
                for (const e of getVisibleSortedEntries()) {
                    const u = Number(e.uid);
                    if (state.selectedEntryUids.has(u)) state.selectedEntryUids.delete(u);
                    else state.selectedEntryUids.add(u);
                }
                syncEntrySelectUi();
                return;
            }
            if (ebarAct === 'pos') {
                state.entryBatchPosOpen = !state.entryBatchPosOpen;
                renderEntryBatchBar(getVisibleSortedEntries());
                return;
            }
            if (ebarAct === 'close-pos') {
                state.entryBatchPosOpen = false;
                renderEntryBatchBar(getVisibleSortedEntries());
                return;
            }
            if (ebarAct === 'apply-pos') {
                const bar = state.els.entryBatchBar;
                const posVal = bar.querySelector('.st-wi-ebpos-pos')?.value ?? '';
                const depVal = bar.querySelector('.st-wi-ebpos-depth')?.value ?? '';
                const roleVal = bar.querySelector('.st-wi-ebpos-role')?.value ?? '';
                const ordVal = bar.querySelector('.st-wi-ebpos-order')?.value ?? '';
                void batchApplyEntriesPlacement({
                    position: posVal === '' ? null : Number(posVal),
                    depth: depVal === '' ? null : Number(depVal),
                    role: roleVal === '' ? null : Number(roleVal),
                    order: ordVal === '' ? null : Number(ordVal),
                });
                return;
            }
            if (['enable', 'disable', 'constant', 'keyword', 'vectorized'].includes(ebarAct)) {
                return void batchSetEntriesMode(ebarAct);
            }
            if (ebarAct === 'copy-to-book') {
                return openTransferModal('copy', [...state.selectedEntryUids]);
            }
            if (ebarAct === 'move-to-book') {
                return openTransferModal('move', [...state.selectedEntryUids]);
            }
            if (ebarAct === 'duplicate') return void batchDuplicateEntries();
            if (ebarAct === 'delete') return void batchDeleteEntries();
        }

        // 6. 显式 data-act 动作
        const actEl = event.target.closest('[data-act]');
        if (actEl) {
            const act = actEl.dataset.act;
            if (act === 'toggle-global-chk' || act === 'toggle-entry') return;
            if (act === 'toggle-global') {
                event.stopPropagation();
                void toggleGlobalBook(actEl.dataset.book);
                return;
            }
            if (act === 'toggle-group-global') {
                event.stopPropagation();
                void toggleGroupGlobal(actEl.dataset.groupId);
                return;
            }
            if (act === 'group-open-all') {
                event.stopPropagation();
                void toggleGroupGlobal(actEl.dataset.groupId, true);
                return;
            }
            if (act === 'group-close-all') {
                event.stopPropagation();
                void toggleGroupGlobal(actEl.dataset.groupId, false);
                return;
            }
            if (act === 'close-all-global') return void closeAllGlobalBooks();
            if (act === 'undo-close-global') return void undoCloseAllGlobalBooks();
            if (act === 'open-book') return void openBookEditor(actEl.dataset.book);
            if (act === 'back-entries') return setMobEdPane('entries');
            if (act === 'back-hub') return void returnToHub();
            if (act === 'close-studio') return void state.onClose?.();
            if (act === 'toggle-gside') {
                setMobileGroupDrawerOpen(!studio.classList.contains('is-gside-open'));
                return;
            }
            if (act === 'close-gside') return setMobileGroupDrawerOpen(false);
            if (act === 'toggle-book-select') {
                if (state.bookSelectMode) exitBookSelectMode();
                else enterBookSelectMode();
                return;
            }
            if (act === 'toggle-group-select') {
                if (state.groupSelectMode) exitGroupSelectMode();
                else enterGroupSelectMode();
                return;
            }
            if (act === 'toggle-entry-select') {
                if (state.entrySelectMode) exitEntrySelectMode();
                else enterEntrySelectMode();
                return;
            }
            if (act === 'new-group') return void promptCreateGroup();
            if (act === 'dismiss-group-guide') {
                state.groupGuideDismissed = true;
                renderPresetStrip();
                return;
            }
            if (act === 'pick-group-books') {
                event.stopPropagation();
                openGroupBooksPickerModal(actEl.dataset.groupId);
                return;
            }
            if (act === 'toggle-hide-bound') {
                state.hideBound = !state.hideBound;
                setPref('wiHideBound', state.hideBound);
                renderHubMain();
                return;
            }
            if (act === 'remove-book-group') {
                event.stopPropagation();
                const book = actEl.dataset.book;
                const gid = actEl.dataset.groupId;
                if (book && gid) {
                    const g = getWorldInfoGroupById(gid);
                    const n = removeBooksFromWorldInfoGroup(gid, [book]);
                    if (n > 0) toast('success', `已将「${book}」移出分组「${g?.name ?? ''}」`);
                    renderHub();
                }
                return;
            }
            if (act === 'rename-group') return void promptRenameGroup(actEl.dataset.groupId);
            if (act === 'delete-group') return void deleteGroupsWithConfirm([actEl.dataset.groupId]);
            if (act === 'toggle-hub-group-color') {
                state.hubGroupColorOpen = !state.hubGroupColorOpen;
                renderGroupContextBanner();
                return;
            }
            if (act === 'assign-book-groups') {
                event.stopPropagation();
                openGroupAssignModal([actEl.dataset.book]);
                return;
            }
            if (act === 'export-one-book') {
                event.stopPropagation();
                return void exportBooks([actEl.dataset.book]);
            }
            if (act === 'delete-one-book') {
                event.stopPropagation();
                return void deleteBooksWithConfirm([actEl.dataset.book]);
            }
            if (act === 'toggle-group') {
                setPref('wiGroupByPos', !getPrefs().wiGroupByPos);
                renderEntries();
                return;
            }
            if (act === 'toggle-all-groups') {
                const groupEls = [...(state.els?.entryList?.querySelectorAll('.st-wi-group') ?? [])];
                if (groupEls.length === 0) return;
                const keys = groupEls.map(g => g.dataset.wiGroup).filter(Boolean);
                const allCollapsed = keys.length > 0 && keys.every(k => state.collapsedGroups.has(k));
                for (const g of groupEls) {
                    const k = g.dataset.wiGroup;
                    if (!k) continue;
                    if (allCollapsed) {
                        state.collapsedGroups.delete(k);
                        g.classList.remove('is-collapsed');
                    } else {
                        state.collapsedGroups.add(k);
                        g.classList.add('is-collapsed');
                    }
                }
                if (allCollapsed && entryPager.active) {
                    flushMoreEntries(ENTRY_BATCH_SIZE);
                }
                syncCollapseAllGroupsButton();
                return;
            }
            if (act === 'backfill-memos') return void backfillEmptyMemos();
            if (act === 'apply-order') return openApplyOrderModal();
            if (act === 'refresh-book') return void refreshCurrentBook();
            if (act === 'rename-book') return void renameCurrentBook();
            if (act === 'dup-book') return void duplicateCurrentBook();
            if (act === 'cycle-entry-strategy') {
                event.stopPropagation();
                const uid = Number(actEl.dataset.uid);
                const entry = state.bookData?.entries?.[uid];
                if (!entry) return;
                const order = ['normal', 'constant', 'vectorized'];
                const cur = entryStrategy(entry);
                const next = order[(order.indexOf(cur) + 1) % order.length];
                setEntryStrategy(state.bookData, entry, next);
                patchEntryCardInPlace(uid);
                if (uid === state.selectedUid) renderEditor();
                scheduleSave();
                return;
            }
            if (act === 'expand-content') {
                state.contentExpanded = true;
                syncContentBoxHeight();
                return;
            }
            if (act === 'toggle-expand') {
                state.contentExpanded = !state.contentExpanded;
                syncContentBoxHeight();
                return;
            }
            if (act === 'open-hub-more') {
                event.stopPropagation();
                openWiPopMenu('hub-more', actEl, null, { align: 'end', wide: window.innerWidth <= PC_TWO_COL_MIN_WIDTH });
                return;
            }
            if (act === 'open-book-menu') {
                event.stopPropagation();
                openWiPopMenu('book-more', actEl, actEl.dataset.book, { align: 'end' });
                return;
            }
            if (act === 'open-book-chars') {
                event.stopPropagation();
                if (!state.bookSelectMode) {
                    openWiPopMenu('book-chars', actEl, actEl.dataset.book, { align: 'start', wide: true });
                }
                return;
            }
            if (act === 'open-group-more') {
                event.stopPropagation();
                openWiPopMenu('group-more', actEl, actEl.dataset.groupId, { align: 'end' });
                return;
            }
            if (act === 'open-entries-more') {
                event.stopPropagation();
                openWiPopMenu('entries-more', actEl, null, { align: 'end' });
                return;
            }
            if (act === 'open-entries-filter') {
                event.stopPropagation();
                openWiPopMenu('entries-filter', actEl, null, { align: 'end', wide: true });
                return;
            }
            if (act === 'open-editor-more') {
                event.stopPropagation();
                openWiPopMenu('editor-more', actEl, null, { align: 'end' });
                return;
            }
            if (act === 'new-book') return void createNewBook();
            if (act === 'import-book') return void state.onOpenBatchImport?.();
            if (act === 'bind-embedded-worlds') {
                setMobileGroupDrawerOpen(false);
                return void state.onBindEmbeddedWorlds?.();
            }
            if (act === 'legacy-wi') {
                setMobileGroupDrawerOpen(false);
                return void state.onOpenLegacy?.();
            }
            if (act === 'new-entry') return void createEntry();
            if (act === 'export-book') return void exportBooks([state.selectedBook]);
            if (act === 'del-book') return void deleteBooksWithConfirm([state.selectedBook]);
            if (act === 'copy-entry-to-book') return openTransferModal('copy', [state.selectedUid]);
            if (act === 'move-entry-to-book') return openTransferModal('move', [state.selectedUid]);
            if (act === 'dup-entry') return void duplicateSelectedEntry();
            if (act === 'del-entry') return void deleteSelectedEntry();
        }

        // 6.5 第一层展示模式切换（平铺卡片 / 紧凑列表）
        const wiViewBtn = event.target.closest('[data-wi-view]');
        if (wiViewBtn) {
            const nextView = wiViewBtn.dataset.wiView === 'list' ? 'list' : 'grid';
            if (state.bookView !== nextView) {
                state.bookView = nextView;
                setPref('wiBookView', nextView);
                renderHubMain();
            }
            return;
        }

        // 7. 角色关联跳转
        const charChip = event.target.closest('[data-char-idx]');
        if (charChip) {
            event.stopPropagation();
            if (!state.bookSelectMode) {
                state.onOpenCharDetail?.(Number(charChip.dataset.charIdx));
            }
            return;
        }

        // 8. 第一层系统筛选 & 自定义分组筛选
        const hubFilterBtn = event.target.closest('[data-hub-filter]');
        if (hubFilterBtn) {
            state.hubFilter = hubFilterBtn.dataset.hubFilter;
            state.hubGroupId = null;
            state.hubGroupColorOpen = false;
            setMobileGroupDrawerOpen(false);
            renderHub();
            return;
        }

        const hubGroupEl = event.target.closest('[data-hub-group]');
        if (hubGroupEl) {
            const gid = hubGroupEl.dataset.hubGroup;
            if (hubGroupEl.classList.contains('st-wi-gitem')) {
                if (Date.now() < state.suppressGroupClickUntil) return;
                if (state.groupSelectMode) {
                    toggleGroupSelect(gid, { shiftKey: event.shiftKey });
                    return;
                }
            }
            event.stopPropagation();
            state.hubFilter = 'group';
            state.hubGroupId = gid;
            state.hubGroupColorOpen = false;
            setMobileGroupDrawerOpen(false);
            renderHub();
            return;
        }

        // 9. 第一层世界书卡片点击（多选切换勾选 / 常规进入第二层编辑）
        const bcard = event.target.closest('.st-wi-bcard');
        if (bcard && !event.target.closest('.st-wi-bcard-sw, button')) {
            if (Date.now() < state.suppressBookClickUntil) {
                event.preventDefault();
                return;
            }
            const b = bcard.dataset.book;
            if (!b) return;
            if (state.bookSelectMode) {
                toggleBookSelect(b, { shiftKey: event.shiftKey });
                return;
            }
            void openBookEditor(b);
            return;
        }

        // 10. 第二层手机端页签
        const edMobTab = event.target.closest('[data-ed-mob-pane]');
        if (edMobTab) {
            state.mobEdPane = edMobTab.dataset.edMobPane;
            syncLayerDom();
            return;
        }

        // 11. 第二层条目分组折叠 / 状态过滤 / 条目点击 / 编辑区模式切换
        const grpBtn = event.target.closest('[data-group-key]');
        if (grpBtn) {
            const k = grpBtn.dataset.groupKey;
            const willCollapse = !state.collapsedGroups.has(k);
            if (willCollapse) state.collapsedGroups.add(k);
            else state.collapsedGroups.delete(k);
            const groupEl = grpBtn.closest('.st-wi-group');
            if (groupEl) {
                groupEl.classList.toggle('is-collapsed', willCollapse);
                if (!willCollapse) hydrateEntryGroupIfNeeded(k);
                syncCollapseAllGroupsButton();
            } else {
                renderEntries();
            }
            return;
        }

        const filterBtn = event.target.closest('[data-ef]');
        if (filterBtn) {
            state.entryFilter = filterBtn.dataset.ef;
            renderEntries({ resetScroll: true });
            return;
        }

        const entryItem = event.target.closest('.st-wi-eitem');
        if (entryItem && !event.target.closest('.st-wi-switch, .st-wi-edrag, .st-wi-lamp-btn')) {
            if (Date.now() < state.suppressEntryClickUntil) {
                event.preventDefault();
                return;
            }
            const uid = Number(entryItem.dataset.uid);
            if (!Number.isFinite(uid)) return;
            if (state.entrySelectMode) {
                toggleEntrySelect(uid, { shiftKey: event.shiftKey });
                return;
            }
            const isPc = window.innerWidth > PC_TWO_COL_MIN_WIDTH;
            if (isPc) {
                state.els.entryList?.focus?.({ preventScroll: true });
            }
            if (uid === state.selectedUid && isPc) {
                syncActiveEntrySelection(uid);
                return;
            }
            state.selectedUid = uid;
            state.contentExpanded = defaultContentExpanded();
            syncActiveEntrySelection(uid);
            renderEditor();
            state.mobEdPane = 'editor';
            syncLayerDom();
            return;
        }

        const strategyBtn = event.target.closest('[data-strategy]');
        if (strategyBtn && state.selectedUid !== null) {
            const entry = state.bookData?.entries?.[state.selectedUid];
            if (!entry) return;
            setEntryStrategy(state.bookData, entry, strategyBtn.dataset.strategy);
            patchEntryCardInPlace(entry.uid);
            renderEditor();
            scheduleSave();
        }
    });

    /* ---------- change 与 input ---------- */

    studio.addEventListener('change', event => {
        const target = event.target;
        if (!(target instanceof HTMLElement)) return;

        if (target.dataset.act === 'toggle-global-chk') {
            event.stopPropagation();
            const book = target.dataset.book;
            if (book) void setGlobalBooks([book], Boolean(target.checked), { silentToast: true });
            return;
        }

        if (target.dataset.act === 'toggle-entry') {
            const uid = Number(target.dataset.uid);
            const entry = state.bookData?.entries?.[uid];
            if (!entry) return;
            entry.disable = !target.checked;
            syncOriginalEntryField(state.bookData, entry.uid, 'disable', entry.disable);
            patchEntryCardInPlace(uid);
            if (uid === state.selectedUid) renderEditor();
            scheduleSave();
            return;
        }

        if (state.selectedUid === null) return;
        const entry = state.bookData?.entries?.[state.selectedUid];
        if (!entry) return;

        if (target.dataset.triflag) {
            const key = target.dataset.triflag;
            const raw = target.value;
            const val = raw === 'null' ? null : raw === 'true';
            entry[key] = val;
            syncOriginalEntryField(state.bookData, entry.uid, key, val);
            scheduleSave();
            return;
        }

        if (target.dataset.flag) {
            const key = target.dataset.flag;
            if (key === 'delayUntilRecursion') {
                const val = target.checked ? entry.delayUntilRecursion || true : false;
                entry.delayUntilRecursion = val;
                syncOriginalEntryField(state.bookData, entry.uid, key, val);
            } else {
                const val = Boolean(target.checked);
                entry[key] = val;
                syncOriginalEntryField(state.bookData, entry.uid, key, val);
                if (key === 'useProbability') patchEntryCardInPlace(entry.uid);
            }
            scheduleSave();
            return;
        }

        const field = target.dataset.field;
        if (!field) return;

        if (field === 'position' || field === 'role' || field === 'selectiveLogic') {
            const val = Number(target.value);
            entry[field] = val;
            syncOriginalEntryField(state.bookData, entry.uid, field, val);
            if (field === 'position') {
                if (val === 4 && (entry.role === null || entry.role === undefined)) {
                    entry.role = 0;
                    syncOriginalEntryField(state.bookData, entry.uid, 'role', 0);
                } else if (val !== 4) {
                    entry.role = null;
                    syncOriginalEntryField(state.bookData, entry.uid, 'role', null);
                }
            }
            if (field === 'position' || field === 'role') {
                patchEntryCardInPlace(entry.uid);
                renderEditor();
            }
            scheduleSave();
        }
    });

    studio.addEventListener('input', event => {
        const target = event.target;
        if (!(target instanceof HTMLElement) || state.selectedUid === null) return;
        const field = target.dataset.field;
        if (!field) return;

        const entry = state.bookData?.entries?.[state.selectedUid];
        if (!entry) return;

        if (field === 'comment' || field === 'content' || field === 'group' || field === 'outletName') {
            entry[field] = target.value;
            syncOriginalEntryField(state.bookData, entry.uid, field, entry[field]);
            if (field === 'comment') {
                const nameEl = state.els.entryList.querySelector(
                    `.st-wi-eitem[data-uid="${state.selectedUid}"] .st-wi-ename`,
                );
                if (nameEl) nameEl.textContent = entryDisplayName(entry);
            }
            if (field === 'outletName') {
                const posEl = state.els.entryList.querySelector(
                    `.st-wi-eitem[data-uid="${state.selectedUid}"] .st-wi-epos`,
                );
                if (posEl) posEl.textContent = posShortLabel(entry);
            }
            if (field === 'content') {
                const statEl = state.els.editor.querySelector('.st-wi-content-stat');
                if (statEl) {
                    statEl.textContent = `${target.value.length} 字 · 约 ${approxTokens(target.value)} Tokens`;
                }
                scheduleTokenCalibration(state.selectedUid, target.value, { immediate: false });
                if (!state.contentExpanded) state.contentExpanded = true;
                syncContentBoxHeight();
            }
        } else if (field === 'key' || field === 'keysecondary') {
            entry[field] = parseKeywords(target.value);
            syncOriginalEntryField(state.bookData, entry.uid, field, entry[field]);
            if (field === 'keysecondary') {
                entry.selective = entry.keysecondary.length > 0;
                syncOriginalEntryField(state.bookData, entry.uid, 'selective', entry.selective);
            }
        } else if (['order', 'depth', 'probability', 'groupWeight', 'sticky', 'cooldown', 'delay', 'scanDepth'].includes(field)) {
            const raw = target.value.trim();
            let val = raw === '' ? null : Number(raw);
            if (field === 'probability' && val !== null && Number.isFinite(val)) {
                val = Math.min(100, Math.max(0, val));
            }
            entry[field] = val;
            syncOriginalEntryField(state.bookData, entry.uid, field, val);
            if (field === 'order' || field === 'depth' || field === 'probability') {
                patchEntryCardInPlace(entry.uid);
            }
        }

        scheduleSave();
    });

    studio.addEventListener('keydown', event => {
        if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 's') {
            event.preventDefault();
            void flushSave();
        }
    });

    state.escHandler = event => {
        if (event.key !== 'Escape') return;
        if (state.popMenu) {
            event.stopPropagation();
            closeWiPopMenu();
            return;
        }
        if (state.entryDragCleanup) {
            event.stopPropagation();
            cancelActiveEntryDrag();
            return;
        }
        if (state.delModalOpen) {
            event.stopPropagation();
            if (!state.delModalBusy) closeDeleteModal();
            return;
        }
        if (state.applyOrderModalOpen) {
            event.stopPropagation();
            closeApplyOrderModal();
            return;
        }
        if (state.transferModalOpen) {
            event.stopPropagation();
            if (!state.transferBusy) closeTransferModal();
            return;
        }
        if (state.groupModalOpen) {
            event.stopPropagation();
            closeGroupAssignModal();
            return;
        }
        if (state.layer === 'editor') {
            if (state.entrySelectMode) {
                event.stopPropagation();
                exitEntrySelectMode();
                return;
            }
            if (window.innerWidth <= 768 && state.mobEdPane === 'editor') {
                event.stopPropagation();
                setMobEdPane('entries');
                return;
            }
            event.stopPropagation();
            void returnToHub();
            return;
        }
        if (state.bookSelectMode) {
            event.stopPropagation();
            exitBookSelectMode();
            return;
        }
        if (state.groupSelectMode) {
            event.stopPropagation();
            exitGroupSelectMode();
        }
    };
    document.addEventListener('keydown', state.escHandler, true);

    state.unsubSyncStore = onSyncStoreChange(() => {
        if (!state.els) return;
        renderAll();
        if (state.groupModalOpen) renderGroupAssignModal();
    });

    let lastWiSort = prefs.wiSort;
    let lastWiGroupByPos = Boolean(prefs.wiGroupByPos);
    let lastWiExpandDefault = Boolean(prefs.wiExpandContentByDefault);
    state.unsubPrefs = onPrefsChange(p => {
        if (!state.els) return;
        const nextBookView = p.wiBookView === 'list' ? 'list' : 'grid';
        const nextHideBound = Boolean(p.wiHideBound);
        const nextBookSort = p.wiBookSort || 'name_asc';
        const nextWiSort = p.wiSort;
        const nextWiGroupByPos = Boolean(p.wiGroupByPos);
        const nextWiExpandDefault = Boolean(p.wiExpandContentByDefault);

        if (Number.isFinite(p.wiBooksWidth)) {
            state.els.studio.style.setProperty('--st-wi-books-w', `${p.wiBooksWidth}px`);
        }
        if (Number.isFinite(p.wiEntriesWidth)) {
            state.els.studio.style.setProperty('--st-wi-entries-w', `${p.wiEntriesWidth}px`);
        }

        const needRender =
            nextBookView !== state.bookView ||
            nextHideBound !== state.hideBound ||
            nextBookSort !== state.bookSort ||
            nextWiSort !== lastWiSort ||
            nextWiGroupByPos !== lastWiGroupByPos;

        const expandChanged = nextWiExpandDefault !== lastWiExpandDefault;

        state.bookView = nextBookView;
        state.hideBound = nextHideBound;
        state.bookSort = nextBookSort;
        lastWiSort = nextWiSort;
        lastWiGroupByPos = nextWiGroupByPos;
        lastWiExpandDefault = nextWiExpandDefault;

        if (needRender) renderAll();
        if (expandChanged && state.layer === 'editor' && state.selectedUid !== null) {
            state.contentExpanded = nextWiExpandDefault;
            syncContentBoxHeight();
        }
    });

    await syncBookList();
    if (bookName && state.books.includes(bookName)) {
        await openBookEditor(bookName);
    } else {
        state.layer = 'hub';
        syncLayerDom();
        renderHub();
    }
}

export function handleWorldInfoBack() {
    if (!state.els) return false;
    if (state.popMenu) {
        closeWiPopMenu();
        return true;
    }
    if (state.delModalOpen) {
        if (!state.delModalBusy) closeDeleteModal();
        return true;
    }
    if (state.applyOrderModalOpen) {
        closeApplyOrderModal();
        return true;
    }
    if (state.transferModalOpen) {
        if (!state.transferBusy) closeTransferModal();
        return true;
    }
    if (state.groupModalOpen) {
        closeGroupAssignModal();
        return true;
    }
    if (state.layer === 'editor') {
        if (state.entrySelectMode) {
            exitEntrySelectMode();
            return true;
        }
        if (window.innerWidth <= 768 && state.mobEdPane === 'editor') {
            setMobEdPane('entries');
            return true;
        }
        void returnToHub();
        return true;
    }
    if (state.els.studio?.classList.contains('is-gside-open')) {
        setMobileGroupDrawerOpen(false);
        return true;
    }
    if (state.bookSelectMode) {
        exitBookSelectMode();
        return true;
    }
    if (state.groupSelectMode) {
        exitGroupSelectMode();
        return true;
    }
    if (state.hubFilter !== 'all') {
        state.hubFilter = 'all';
        state.hubGroupId = null;
        state.hubGroupColorOpen = false;
        renderHub();
        return true;
    }
    return false;
}

export function unmountWorldInfoView() {
    closeWiPopMenu();
    window.clearTimeout(state.bookSearchTimer);
    state.bookSearchTimer = 0;
    window.clearTimeout(state.entrySearchTimer);
    state.entrySearchTimer = 0;
    window.clearTimeout(state.groupModalSearchTimer);
    state.groupModalSearchTimer = 0;
    window.clearTimeout(state.transferSearchTimer);
    state.transferSearchTimer = 0;
    window.clearTimeout(hubVgrid.fastScrollIdleTimer);
    hubVgrid.fastScrollIdleTimer = 0;
    if (hubVgrid.relayoutRaf) {
        window.cancelAnimationFrame(hubVgrid.relayoutRaf);
        hubVgrid.relayoutRaf = 0;
    }
    hubVgrid.resizeObs?.disconnect();
    hubVgrid.resizeObs = null;
    hubVgrid.active = false;
    hubVgrid.books = [];
    hubVgrid.boundMap = null;
    hubVgrid.bookGroupsMap = null;
    hubVgrid.special = null;
    hubVgrid.lastRenderedSeq = -1;
    hubVgrid.isFastScrolling = false;
    entryPager.active = false;
    entryPager.flatItems = [];
    entryPager.flatRendered = 0;
    entryPager.groups = [];
    state.lastVisibleBooks = [];
    state.selfGlobalUpdateDepth = 0;
    invalidateBoundCharsCache();
    cancelTokenCalibration();
    cancelEntryHeightCalibration();
    state.entryListKeyCleanup?.();
    state.entryListKeyCleanup = null;
    state.entryMeasuredContentH = 0;
    cancelActiveEntryDrag();
    if (state.saveTimer) {
        void flushSave();
    }
    if (state.escHandler) {
        document.removeEventListener('keydown', state.escHandler, true);
        state.escHandler = null;
    }
    if (state.winDragEndHandler) {
        window.removeEventListener('dragend', state.winDragEndHandler);
        state.winDragEndHandler = null;
    }
    state.unsubSyncStore?.();
    state.unsubSyncStore = null;
    state.unsubPrefs?.();
    state.unsubPrefs = null;
    state.editorResizeObserver?.disconnect();
    state.editorResizeObserver = null;
    state.unbindSwipe?.();
    state.unbindSwipe = null;
    closeApplyOrderModal();
    state.applyOrderModalEl?.remove();
    state.applyOrderModalEl = null;
    closeTransferModal();
    state.transferModalEl?.remove();
    state.transferModalEl = null;
    closeGroupAssignModal();
    state.groupModalEl?.remove();
    state.groupModalEl = null;
    closeDeleteModal();
    state.delModalEl?.remove();
    state.delModalEl = null;
    state.delModalOpen = false;
    state.delModalBusy = false;
    state.delModalBooks = [];
    clearAllWiDrags();
    state.bookSelectMode = false;
    state.selectedBooks.clear();
    state.groupSelectMode = false;
    state.selectedGroupIds.clear();
    state.entrySelectMode = false;
    state.selectedEntryUids.clear();
    state.host = null;
    state.els = null;
}
