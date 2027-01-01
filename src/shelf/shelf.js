/**
 * 首页 · 角色卡书架
 *
 * 关键逻辑：
 *   1. 返回首页时调用酒馆原生 closeCurrentChat() 退回默认欢迎首页，
 *      从而让酒馆助手（JS-Slash-Runner）自动安全销毁角色沙箱脚本，杜绝后台残留。
 *   2. 支持角色卡多聊天记录/分支选择（悬停分支按钮或打开详情抽屉即选即进）。
 *   3. 卡面信息清晰分层：封面显示标题 + 真实标签；底部信息条显示最近时间 + 字数/游玩时长 + 可点击世界书直达。
 */

import { getPref, getPrefs, onPrefsChange, setPref, SHELF_MOB_TOOLBAR_MODES } from './prefs.js';
import {
    esc,
    coverUrl,
    buildMultipartHeaders,
    getCtx,
    isFav,
    isTauriTavern,
    relTime,
    zhCollator,
    buildTagByIdMap,
    getCharacterTags,
    collectShelfTags,
    deleteCharactersSilently,
    positionAnchoredPopover,
    resetAnchoredPopover,
} from './util.js';
import { syncPopupSkinState } from '../themes/palette.js';
import {
    getCharStats,
    formatWordCount,
    formatPlayTime,
    getLastSession,
    saveLastSession,
    snapshotActiveChat,
    flushPlayTime,
    onStatsChange,
} from './stats.js';
import { applyBenchDiversifyIfEnabled } from './bench-diversify.js';
import { saveNewWorldInfoSafely } from './char-update.js';
import { isBackupTagName } from './sync-store.js';
import {
    setChromeMode,
    closeActiveWorkspace,
    dismissStaleThirdPartyOverlays,
    notifyMobileRailScroll,
    resetMobileRailScroll,
    setMobileRailHidden,
} from '../ui/chrome.js';
import { getUpdateState, onUpdateStateChange, openUpdateModal } from '../ui/updater.js';
import { onNotificationBadgeChange, openNotificationCenter } from '../ui/notifications.js';
import { getSkinById, getNextSkinId, resolveSkinOptions } from '../themes/registry.js';
import { bindSwipeDrawer } from '../ui/swipe-drawer.js';
import {
    configureDetailLazy,
    openDetailLazy,
    closeDetailLazy,
    handleDetailBackLazy,
    isDetailOpenLazy,
    unmountDetailLazy,
    configureTimelineLazy,
    openTimelineLazy,
    handleTimelineBackLazy,
    unmountTimelineLazy,
    ensureWorkspaceMounted,
    getLoadedWorkspaceMod,
    openWorkspaceLazy,
    deleteWorldBooksSilentlyLazy,
} from '../ui/lazy-loader.js';

const SHELF_ID = 'st-shelf';
const TAG_MGR_ID = 'st-tag-manager';
const BATCH_TAG_ID = 'st-batch-tag-modal';
const BATCH_DEL_ID = 'st-batch-del-modal';
const BATCH_LORE_ID = 'st-batch-lore-modal';
const SEARCH_DEBOUNCE_MS = 150;
const VIRTUAL_THRESHOLD = 48;
const VIRTUAL_OVERSCAN_BEHIND = 5;
const VIRTUAL_OVERSCAN_AHEAD = 8;
const FAST_SCROLL_VELOCITY_PX = 6500;
const FAST_SCROLL_SETTLE_MS = 32;
const COVER_WARMUP_LOOKAHEAD = 36;
const COVER_WARMUP_BEHIND = 12;
const COVER_WARMUP_CONCURRENCY = 4;
const COVER_WARMUP_CACHE_MAX = 600;
const LONG_PRESS_MS = 420;
const LONG_PRESS_MOVE_TOL = 8;
const MOB_BP_PX = 768;
const MOB_TRAY_FOLD_STORAGE_KEY = 'better-tavern-ui:mob-shelf-folded:v1';
const MOB_CHIPS_FOLD_STORAGE_KEY = 'better-tavern-ui:mob-chips-collapsed:v1';
const MOB_SCROLL_HIDE_DELTA_PX = 20;
const MOB_SCROLL_SHOW_DELTA_PX = 24;
const MOB_TRAY_BTN_ANIM_MS = 220;
const TAG_COLORS = [
    '#4f8cff',
    '#34c38f',
    '#f5a623',
    '#ef6461',
    '#a855f7',
    '#ec4899',
    '#06b6d4',
    '#84cc16',
    '#f97316',
    '#64748b',
];

const SORTS = [
    { id: 'recent', label: '最近聊天' },
    { id: 'name_asc', label: 'A - Z' },
    { id: 'name_desc', label: 'Z - A' },
    { id: 'newest', label: '最新创建' },
    { id: 'oldest', label: '最旧创建' },
    { id: 'fav', label: '收藏夹优先' },
    { id: 'most_chats', label: '最多聊天' },
    { id: 'least_chats', label: '最少聊天' },
    { id: 'most_tokens', label: '最多词符' },
    { id: 'least_tokens', label: '最少词符' },
    { id: 'random', label: '随机排序' },
    { id: 'play', label: '游玩时长' },
    { id: 'words', label: '聊天字数' },
];

const state = {
    mounted: false,
    els: null,
    tagMgrEl: null,
    batchTagEl: null,
    batchDelEl: null,
    batchLoreEl: null,
    filter: 'all', // all | recent
    onlyFav: false, // 仅收藏开关，可与多标签自由并选
    selectedFilterTags: new Set(), // 支持同时多选标签筛选（#7）
    tagFilterMode: 'and', // 'and'（同时满足）| 'or'（任一满足）
    query: '',
    sort: getPrefs().shelfSort || 'recent',
    randomRanks: new Map(),
    openMenu: null, // 'sort' | 'import' | 'width' | null
    enteringRead: false,
    cachedSnap: null,
    lastVisibleRows: [],
    lastVisibleAvatars: [],
    hasVisibleWorldSlot: false,
    hiddenSummary: { count: 0, tags: [], hasQuery: false },
    hiddenJumpTimer: 0,
    searchFilterTimer: 0,
    resizeRafId: 0,
    unsubUpdater: null,
    onWindowResizeHandler: null,
    onCacheClearedHandler: null,
    unbindSwipe: null,
    draggingCharAvatars: [],
    draggingTagIds: [],
    charSelectMode: false,
    selectedCharAvatars: new Set(),
    lastSelectedCharAvatar: null,
    suppressCardClickUntil: 0,
    tagSelectMode: false,
    selectedTagIds: new Set(),
    lastSelectedTagId: null,
    tagBatchColorOpen: false,
    suppressTagClickUntil: 0,
    tagMgrOpen: false,
    tagMgrQuery: '',
    tagMgrSelected: new Set(),
    tagMgrColorId: null,
    batchTagOpen: false,
    batchTagQuery: '',
    batchTagChanges: new Map(), // tagId -> 'add' | 'remove'
    batchDelOpen: false,
    batchDelBusy: false,
    batchDelAvatars: [],
    batchDelWorlds: [],
    batchLoreOpen: false,
    batchLoreBusy: false,
    batchLoreScanning: false,
    batchLoreScanSeq: 0,
    batchLoreCancel: false,
    batchLoreScope: 'all', // 'all' | 'visible' | 'selected'
    batchLoreQuery: '',
    batchLoreRenderLimit: 120,
    batchLoreIncludeDangling: true,
    batchLoreItems: [], // { avatar, name, entryCount, rawName, targetName, renamed, danglingWorld }
    batchLoreBookCache: new Map(), // avatar -> character_book (仅小批量临时缓存，关闭即清空)
    batchLoreSelected: new Set(),
    batchLoreSkippedBound: 0,
    batchLoreDanglingCount: 0,
    batchLoreTotalScanned: 0,
    batchLoreSourceAvatars: null, // Set<string> | null when opened from multi-select
    onSkinCycle: null,
    onOpenWorldInfo: null,
    onOpenBatchImport: null,
    onOpenNativeChars: null,
};

function toast(type, msg) {
    try {
        globalThis.toastr?.[type]?.(msg);
    } catch {
        /* 忽略 */
    }
}

function log(...args) {
    console.log('%c[BetterTavern UI / 书架]', 'color:#4f8cff', ...args);
}

function getCharacters() {
    const list = getCtx()?.characters;
    return Array.isArray(list) ? list : [];
}

function currentCharIdx() {
    const raw = getCtx()?.characterId;
    if (raw === undefined || raw === null || raw === '') return -1;
    const n = Number(raw);
    return Number.isFinite(n) ? n : -1;
}

/** 同步记录当前会话时长、字数与上次阅读位置（在遮蔽舞台前调用） */
function captureCurrentSession() {
    const ctx = getCtx();
    if (!ctx) return;
    const idx = currentCharIdx();
    const ch = idx >= 0 ? ctx.characters?.[idx] : null;
    if (ch?.avatar) {
        flushPlayTime();
        snapshotActiveChat();
        saveLastSession({
            avatar: ch.avatar,
            name: ch.name,
            chat: String(ctx.chatId ?? ch.chat ?? '').replace(/\.jsonl$/i, ''),
        });
    }
}

let exitWelcomePromise = null;

function isBoundedChatSurfaceMounted() {
    return document.getElementById('chat')?.getAttribute('data-tt-chat-surface') === 'bounded';
}

function hasActiveChatToClose(ctx = getCtx()) {
    if (!ctx) return false;
    if (currentCharIdx() >= 0 || ctx.groupId || isBoundedChatSurfaceMounted()) return true;
    const onNativeWelcome = Boolean(document.querySelector('#chat > .welcomePanel'));
    if (onNativeWelcome) return false;
    return Array.isArray(ctx.chat) && ctx.chat.length > 0;
}

/** 退出当前角色对话，退回酒馆原生欢迎首页以销毁酒馆助手等角色沙箱脚本 */
async function exitToNativeWelcome({ alreadyCaptured = false } = {}) {
    if (exitWelcomePromise) return exitWelcomePromise;

    const ctx = getCtx();
    if (!ctx) return true;

    if (!alreadyCaptured) captureCurrentSession();

    if (!hasActiveChatToClose(ctx)) return true;

    const run = (async () => {
        // 退出过渡期维持 #sheld 布局流，避免原生 closeCurrentChat() 尚未 resetEpoch 前 #chat 塌陷为 0×0
        document.body.classList.add('st-shelf-exiting');
        try {
            try {
                const mod = await import('/script.js');
                if (typeof mod.closeCurrentChat === 'function') {
                    const closed = await mod.closeCurrentChat();
                    return closed !== false;
                }
            } catch (err) {
                log('调用 closeCurrentChat 失败，尝试兜底按钮:', err);
            }

            const fallbackBtn = document.getElementById('option_close_chat');
            if (fallbackBtn instanceof HTMLElement) fallbackBtn.click();
            return true;
        } finally {
            document.body.classList.remove('st-shelf-exiting');
        }
    })();

    exitWelcomePromise = run;
    try {
        return await run;
    } finally {
        if (exitWelcomePromise === run) exitWelcomePromise = null;
    }
}

function getEffectiveCardWidth(prefs) {
    return window.innerWidth <= 768 ? prefs.cardWidthMobile : prefs.cardWidthDesktop;
}

function setMobileSideOpen(open) {
    const next = Boolean(open);
    state.els?.shelf?.classList.toggle('is-side-open', next);
    if (next) setMobileRailHidden(false);
}

/* ------------------------------------------------------------------ */
/* 版本化单趟索引缓存 + 过滤与排序                                      */
/* ------------------------------------------------------------------ */

const charDerivedCache = new WeakMap();

function parseCreateTs(ch) {
    const added = Number(ch?.date_added);
    if (Number.isFinite(added) && added > 0) return added;
    const raw = ch?.create_date;
    if (typeof raw === 'number' && Number.isFinite(raw)) return raw;
    if (typeof raw === 'string' && raw.trim()) {
        // 兼容酒馆 create_date 格式如 "2024-5-1 @12h 30m 10s 123ms" 或标准 ISO
        const stMatch = raw.match(/(\d{4})-(\d{1,2})-(\d{1,2})\s*@(\d{1,2})h\s*(\d{1,2})m\s*(\d{1,2})s/);
        if (stMatch) {
            return new Date(
                Number(stMatch[1]),
                Number(stMatch[2]) - 1,
                Number(stMatch[3]),
                Number(stMatch[4]),
                Number(stMatch[5]),
                Number(stMatch[6]),
            ).getTime();
        }
        const parsed = Date.parse(raw);
        if (Number.isFinite(parsed)) return parsed;
    }
    return 0;
}

function getCharDerived(ch) {
    const nameStr = String(ch.name ?? '');
    const creator = String(ch?.data?.creator ?? ch?.creator ?? '');
    const world = String(ch?.data?.extensions?.world ?? '');
    const dateAdded = ch?.date_added;
    const createDate = ch?.create_date;

    const cached = charDerivedCache.get(ch);
    if (
        cached &&
        cached.nameStr === nameStr &&
        cached.creator === creator &&
        cached.world === world &&
        cached.dateAdded === dateAdded &&
        cached.createDate === createDate
    ) {
        return cached;
    }

    const createTs = parseCreateTs(ch);
    const baseHay = [nameStr, creator, world].filter(Boolean).join('\n').toLowerCase();
    const entry = { nameStr, creator, world, dateAdded, createDate, createTs, baseHay };
    charDerivedCache.set(ch, entry);
    return entry;
}

function invalidateShelfSnap() {
    state.cachedSnap = null;
}

function buildShelfSnapshot(ctx = getCtx()) {
    const list = Array.isArray(ctx?.characters) ? ctx.characters : [];
    const allTags = Array.isArray(ctx?.tags) ? ctx.tags : [];
    const tagMap = ctx?.tagMap && typeof ctx.tagMap === 'object' ? ctx.tagMap : null;

    const tagById = buildTagByIdMap(ctx);
    const tagCountMap = new Map();
    for (let i = 0; i < allTags.length; i++) {
        const t = allTags[i];
        if (!t?.name || tagCountMap.has(t.name)) continue;
        const rawOrder = t.sort_order;
        const sortOrder =
            rawOrder === null || rawOrder === undefined || rawOrder === ''
                ? 999999
                : Number.isFinite(Number(rawOrder))
                  ? Number(rawOrder)
                  : 999999;
        tagCountMap.set(t.name, {
            id: t.id,
            name: t.name,
            color: t.color || '',
            count: 0,
            sortOrder,
        });
    }

    const items = [];
    const byAvatar = new Map();
    let favCount = 0;
    let recentCount = 0;

    for (let idx = 0; idx < list.length; idx++) {
        const ch = list[idx];
        if (!ch) continue;
        const avatar = String(ch.avatar ?? '');
        const fav = isFav(ch);
        const lastChatTs = Number(ch.date_last_chat) || 0;
        if (fav) favCount += 1;
        if (lastChatTs > 0) recentCount += 1;

        const derived = getCharDerived(ch);
        const tags = [];
        const mappedIds = avatar && tagMap ? tagMap[avatar] : null;
        let tagHay = '';

        if (Array.isArray(mappedIds) && mappedIds.length > 0) {
            const seenIds = mappedIds.length > 1 ? new Set() : null;
            for (let j = 0; j < mappedIds.length; j++) {
                const tid = mappedIds[j];
                if (seenIds) {
                    if (seenIds.has(tid)) continue;
                    seenIds.add(tid);
                }
                const t = tagById.get(tid);
                if (!t?.name) continue;
                const tagObj = { id: t.id, name: t.name, color: t.color || '' };
                tags.push(tagObj);
                tagHay += tagHay ? `\n${t.name}` : t.name;

                const meta = tagCountMap.get(t.name);
                if (meta) {
                    meta.count += 1;
                    if (!meta.color && t.color) meta.color = t.color;
                } else {
                    tagCountMap.set(t.name, {
                        id: t.id,
                        name: t.name,
                        color: t.color || '',
                        count: 1,
                        sortOrder: 999999,
                    });
                }
            }
        }

        const searchHaystack = tagHay
            ? derived.baseHay
                ? `${derived.baseHay}\n${tagHay.toLowerCase()}`
                : tagHay.toLowerCase()
            : derived.baseHay;

        const row = {
            ch,
            idx,
            avatar,
            nameStr: derived.nameStr,
            creator: derived.creator,
            world: derived.world,
            hasWorld: Boolean(derived.world),
            fav,
            lastChatTs,
            createTs: derived.createTs,
            chatSize: Number(ch.chat_size) || 0,
            dataSize: Number(ch.data_size) || 0,
            tags,
            stats: getCharStats(avatar),
            searchHaystack,
        };
        items.push(row);
        if (avatar) byAvatar.set(avatar, row);
    }

    const tagList = [...tagCountMap.values()].sort(
        (a, b) => a.sortOrder - b.sortOrder || b.count - a.count || zhCollator.compare(a.name, b.name),
    );

    const snap = {
        charsRef: list,
        charsLen: list.length,
        tagsRef: allTags,
        tagsLen: allTags.length,
        totalCount: list.length,
        favCount,
        recentCount,
        items,
        byAvatar,
        tagById,
        tagList,
    };
    state.cachedSnap = snap;
    return snap;
}

function getShelfSnap() {
    const ctx = getCtx();
    const list = ctx?.characters;
    const tags = ctx?.tags;
    if (
        state.cachedSnap &&
        state.cachedSnap.charsRef === list &&
        state.cachedSnap.charsLen === (Array.isArray(list) ? list.length : 0) &&
        state.cachedSnap.tagsRef === tags &&
        state.cachedSnap.tagsLen === (Array.isArray(tags) ? tags.length : 0)
    ) {
        return state.cachedSnap;
    }
    return buildShelfSnapshot(ctx);
}

function getRandomRank(avatar) {
    const key = String(avatar ?? '');
    if (!state.randomRanks.has(key)) {
        state.randomRanks.set(key, Math.random());
    }
    return state.randomRanks.get(key);
}

function rowHasAllTags(rowTags, selectedNames) {
    if (rowTags.length < selectedNames.length) return false;
    for (let i = 0; i < selectedNames.length; i++) {
        const target = selectedNames[i];
        let found = false;
        for (let j = 0; j < rowTags.length; j++) {
            if (rowTags[j].name === target) {
                found = true;
                break;
            }
        }
        if (!found) return false;
    }
    return true;
}

function rowHasAnyTag(rowTags, selectedNames) {
    for (let i = 0; i < selectedNames.length; i++) {
        const target = selectedNames[i];
        for (let j = 0; j < rowTags.length; j++) {
            if (rowTags[j].name === target) return true;
        }
    }
    return false;
}

function getHiddenTagSet(prefs = getPrefs()) {
    return new Set(Array.isArray(prefs?.hiddenTags) ? prefs.hiddenTags : []);
}

function isRowHiddenByTags(row, hiddenTagSet, selectedTags = state.selectedFilterTags) {
    if (!hiddenTagSet || hiddenTagSet.size === 0 || !row?.tags?.length) return false;
    let hitHidden = false;
    for (let i = 0; i < row.tags.length; i++) {
        const name = row.tags[i].name;
        if (!hiddenTagSet.has(name)) continue;
        if (selectedTags && selectedTags.has(name)) return false;
        hitHidden = true;
    }
    return hitHidden;
}

function toggleHiddenTag(tagName, forceHidden = null) {
    if (!tagName) return;
    const cur = getPref('hiddenTags');
    const exists = cur.includes(tagName);
    const nextHidden = forceHidden === null ? !exists : Boolean(forceHidden);
    if (nextHidden === exists) return;
    const next = nextHidden ? [...cur, tagName] : cur.filter(n => n !== tagName);
    setPref('hiddenTags', next);
    const label = tagName.replace(/\u200B/g, '');
    toast('info', nextHidden ? `已在首页隐藏标签「${label}」` : `已取消隐藏标签「${label}」`);
    if (state.tagMgrOpen) renderTagManager();
}

function formatHiddenTagSummary(hiddenTags) {
    if (!Array.isArray(hiddenTags) || hiddenTags.length === 0) return '';
    const clean = hiddenTags.map(t => t.name.replace(/\u200B/g, ''));
    if (clean.length === 1) return `「${clean[0]}」`;
    if (clean.length === 2) return `「${clean[0]}」「${clean[1]}」`;
    return `「${clean[0]}」「${clean[1]}」等 ${clean.length} 个标签`;
}

function jumpToHiddenTagsInSidebar() {
    const els = state.els;
    if (!els) return;
    const isMob = window.innerWidth <= MOB_BP_PX;
    if (isMob) {
        setMobileSideOpen(true);
    }
    const focusTarget = () => {
        const target =
            els.sideScroll?.querySelector('.st-col-hidden-tags') ||
            els.sideScroll?.querySelector('.st-col-tags-zone');
        if (!target) return;
        target.scrollIntoView?.({ behavior: 'smooth', block: 'nearest' });
        target.classList.remove('is-jump-highlight');
        void target.offsetWidth;
        target.classList.add('is-jump-highlight');
        window.clearTimeout(state.hiddenJumpTimer);
        state.hiddenJumpTimer = window.setTimeout(() => {
            target.classList.remove('is-jump-highlight');
        }, 1600);
    };
    if (isMob) {
        window.setTimeout(focusTarget, 120);
    } else {
        requestAnimationFrame(focusTarget);
    }
}

function getVisibleRows(snap = getShelfSnap()) {
    const q = state.query.trim().toLowerCase();
    const hasTagFilter = state.selectedFilterTags.size > 0;
    const selectedTagNames = hasTagFilter ? [...state.selectedFilterTags] : null;
    const isOrMode = state.tagFilterMode === 'or';
    const onlyFav = state.onlyFav;
    const onlyRecent = state.filter === 'recent';
    const hiddenTagSet = getHiddenTagSet();

    const items = snap.items;
    const rows = [];
    let hiddenCount = 0;
    const hiddenTagCounts = new Map();

    for (let i = 0; i < items.length; i++) {
        const row = items[i];
        if (onlyFav && !row.fav) continue;
        if (onlyRecent && !(row.lastChatTs > 0)) continue;
        if (selectedTagNames) {
            if (row.tags.length === 0) continue;
            const matched = isOrMode
                ? rowHasAnyTag(row.tags, selectedTagNames)
                : rowHasAllTags(row.tags, selectedTagNames);
            if (!matched) continue;
        }
        if (q && !row.searchHaystack.includes(q)) continue;
        if (hiddenTagSet.size > 0 && isRowHiddenByTags(row, hiddenTagSet, state.selectedFilterTags)) {
            hiddenCount += 1;
            for (let j = 0; j < row.tags.length; j++) {
                const t = row.tags[j];
                if (!hiddenTagSet.has(t.name)) continue;
                const entry = hiddenTagCounts.get(t.name);
                if (entry) {
                    entry.count += 1;
                } else {
                    hiddenTagCounts.set(t.name, { count: 1, color: t.color || '' });
                }
            }
            continue;
        }
        rows.push(row);
    }

    const hiddenTags = [...hiddenTagCounts.entries()]
        .map(([name, info]) => ({ name, count: info.count, color: info.color }))
        .sort((a, b) => b.count - a.count || zhCollator.compare(a.name, b.name));
    state.hiddenSummary = { count: hiddenCount, tags: hiddenTags, hasQuery: Boolean(q) };

    const byNameAsc = (a, b) => zhCollator.compare(a.nameStr, b.nameStr);
    const byNameDesc = (a, b) => zhCollator.compare(b.nameStr, a.nameStr);
    const byRecent = (a, b) => b.lastChatTs - a.lastChatTs;
    const byNewest = (a, b) => b.createTs - a.createTs;
    const byOldest = (a, b) => a.createTs - b.createTs;
    const byMostChats = (a, b) => b.chatSize - a.chatSize;
    const byLeastChats = (a, b) => a.chatSize - b.chatSize;
    const byMostTokens = (a, b) => b.dataSize - a.dataSize;
    const byLeastTokens = (a, b) => a.dataSize - b.dataSize;
    const byPlay = (a, b) => (b.stats?.playSeconds || 0) - (a.stats?.playSeconds || 0);
    const byWords = (a, b) => (b.stats?.totalChars || 0) - (a.stats?.totalChars || 0);

    switch (state.sort) {
        case 'name_asc':
        case 'name':
            rows.sort(byNameAsc);
            break;
        case 'name_desc':
            rows.sort(byNameDesc);
            break;
        case 'newest':
        case 'added':
            rows.sort((a, b) => byNewest(a, b) || byNameAsc(a, b));
            break;
        case 'oldest':
            rows.sort((a, b) => byOldest(a, b) || byNameAsc(a, b));
            break;
        case 'fav':
            rows.sort((a, b) => Number(b.fav) - Number(a.fav) || byRecent(a, b) || byNameAsc(a, b));
            break;
        case 'most_chats':
            rows.sort((a, b) => byMostChats(a, b) || byNameAsc(a, b));
            break;
        case 'least_chats':
            rows.sort((a, b) => byLeastChats(a, b) || byNameAsc(a, b));
            break;
        case 'most_tokens':
            rows.sort((a, b) => byMostTokens(a, b) || byNameAsc(a, b));
            break;
        case 'least_tokens':
            rows.sort((a, b) => byLeastTokens(a, b) || byNameAsc(a, b));
            break;
        case 'random':
            rows.sort((a, b) => getRandomRank(a.avatar) - getRandomRank(b.avatar));
            break;
        case 'play':
            rows.sort((a, b) => byPlay(a, b) || byRecent(a, b) || byNameAsc(a, b));
            break;
        case 'words':
            rows.sort((a, b) => byWords(a, b) || byRecent(a, b) || byNameAsc(a, b));
            break;
        default:
            rows.sort((a, b) => byRecent(a, b) || byNameAsc(a, b));
            break;
    }

    return rows;
}

/* ------------------------------------------------------------------ */
/* 顶栏渲染                                                            */
/* ------------------------------------------------------------------ */

function findResumeTarget() {
    const list = getCharacters();
    const activeIdx = currentCharIdx();
    if (activeIdx >= 0 && list[activeIdx]) {
        return { idx: activeIdx, ch: list[activeIdx], chat: null };
    }
    const last = getLastSession();
    if (!last?.avatar) return null;
    const idx = list.findIndex(c => c?.avatar === last.avatar);
    if (idx < 0) return null;
    return { idx, ch: list[idx], chat: last.chat || null };
}

function renderTopbar() {
    const els = state.els;
    if (!els) return;

    const resume = findResumeTarget();
    if (resume) {
        els.resumeBtn.hidden = false;
        els.resumeBtn.dataset.resumeIdx = String(resume.idx);
        els.resumeBtn.dataset.resumeChat = resume.chat ?? '';
        els.resumeImg.src = coverUrl(resume.ch);
        els.resumeName.textContent = resume.ch.name ?? '上次阅读';
    } else {
        els.resumeBtn.hidden = true;
    }

    const { skin: skinId, skinScope, skinOptions } = getPrefs();
    const meta = getSkinById(skinId);
    const metaOpts = resolveSkinOptions(meta, skinOptions?.[meta?.id]);
    const skinLabel = typeof meta?.getLabel === 'function' ? meta.getLabel(metaOpts) : meta?.label || '跟随主题';
    const skinIcon = typeof meta?.getIcon === 'function' ? meta.getIcon(metaOpts) : meta?.icon || 'fa-solid fa-palette';
    const scopeLabel = meta?.capabilities?.reader
        ? skinScope === 'shell'
            ? ' · 仅书架'
            : ' · 全部界面'
        : '';
    els.skinBtn.title = `当前外观：${skinLabel}${scopeLabel}（点击切换）`;
    els.skinBtn.innerHTML = `<i class="${skinIcon}"></i>`;
    els.searchClear.hidden = !state.query;
}

/* ------------------------------------------------------------------ */
/* 左侧书架分组列                                                      */
/* ------------------------------------------------------------------ */

function getSelectedCharacters(snap = getShelfSnap()) {
    const out = [];
    for (const av of [...state.selectedCharAvatars]) {
        const row = snap.byAvatar.get(av);
        if (row?.ch) out.push(row.ch);
        else state.selectedCharAvatars.delete(av);
    }
    return out;
}

function getSelectedTagObjects() {
    const tags = Array.isArray(getCtx()?.tags) ? getCtx().tags : [];
    const validIds = new Set();
    const out = [];
    for (const t of tags) {
        if (!t?.id) continue;
        validIds.add(t.id);
        if (state.selectedTagIds.has(t.id)) out.push(t);
    }
    for (const id of [...state.selectedTagIds]) {
        if (!validIds.has(id)) state.selectedTagIds.delete(id);
    }
    return out;
}

function renderSidebar(snap = getShelfSnap()) {
    const els = state.els;
    if (!els) return;

    const hiddenTagSet = getHiddenTagSet();
    let totalCount = snap.totalCount;
    let favCount = snap.favCount;
    let recentCount = snap.recentCount;
    if (hiddenTagSet.size > 0) {
        totalCount = 0;
        favCount = 0;
        recentCount = 0;
        for (let i = 0; i < snap.items.length; i++) {
            const row = snap.items[i];
            if (isRowHiddenByTags(row, hiddenTagSet, null)) continue;
            totalCount += 1;
            if (row.fav) favCount += 1;
            if (row.lastChatTs > 0) recentCount += 1;
        }
    }

    const tagList = snap.tagList;
    const visibleTagList = [];
    const hiddenTagList = [];
    for (const tag of tagList) {
        if (hiddenTagSet.has(tag.name)) hiddenTagList.push(tag);
        else visibleTagList.push(tag);
    }
    getSelectedTagObjects(); // 清理已失效标签 ID

    els.shelf.classList.toggle('is-tag-selecting', state.tagSelectMode);

    const dragCharCount = state.draggingCharAvatars.length;
    const favDropText = dragCharCount > 1 ? `+ 收藏 ${dragCharCount} 张` : '+ 收藏';
    const tagDropText = dragCharCount > 1 ? `+ 添加 ${dragCharCount} 张` : '+ 添加';

    const isAllActive = state.filter === 'all' && !state.onlyFav && state.selectedFilterTags.size === 0;

    let html = `
        <div class="st-col-group">
            <button type="button" class="st-shelf-item${isAllActive ? ' is-active' : ''}" data-filter="all">
                <span class="st-shelf-item-name">角色卡</span>
                <span class="st-shelf-item-count">${totalCount}</span>
            </button>
            <button type="button" class="st-shelf-item${state.onlyFav ? ' is-active' : ''}" data-filter="fav" data-drop-fav="1" title="仅看收藏">
                <i class="fa-solid fa-star st-shelf-item-ico is-star"></i>
                <span class="st-shelf-item-name">我的收藏</span>
                <span class="st-shelf-drop-badge">${favDropText}</span>
                <span class="st-shelf-item-count">${favCount}</span>
            </button>
            <button type="button" class="st-shelf-item${state.filter === 'recent' ? ' is-active' : ''}" data-filter="recent">
                <i class="fa-regular fa-clock st-shelf-item-ico"></i>
                <span class="st-shelf-item-name">最近阅读</span>
                <span class="st-shelf-item-count">${recentCount}</span>
            </button>
        </div>`;

    html += `
        <div class="st-col-tags-zone">
            <div class="st-col-label-row">
                <span class="st-col-label">${state.tagSelectMode ? `已选 ${state.selectedTagIds.size}` : '标签'}</span>
                <div class="st-col-tag-ops">
                    <button type="button" class="st-col-add st-col-select-btn${state.tagSelectMode ? ' is-active' : ''}" data-act="toggle-tag-select" title="${state.tagSelectMode ? '退出标签多选' : '多选标签'}">
                        <i class="fa-regular fa-square-check"></i><span>${state.tagSelectMode ? '退出' : '多选'}</span>
                    </button>
                    <button type="button" class="st-col-add" data-act="create-tag" data-drop-create-tag="1" title="新建标签">
                        <i class="fa-solid fa-plus"></i><span>新建</span>
                    </button>
                    <button type="button" class="st-col-add st-col-manage" data-act="manage-tags" title="管理标签">
                        <i class="fa-solid fa-sliders"></i><span>管理</span>
                    </button>
                </div>
            </div>
            <div class="st-drag-tag-tip"><i class="fa-solid fa-tags"></i> ${dragCharCount > 1 ? `拖到下方标签，为 ${dragCharCount} 张角色卡添加标签` : '拖到下方标签或「新建」添加标签'}</div>`;

    const renderTagRow = (tag, isHidden) => {
        const active = state.selectedFilterTags.has(tag.name);
        const isProtected = isBackupTagName(tag.name);
        const selected = state.tagSelectMode && state.selectedTagIds.has(tag.id);
        const cleanName = tag.name.replace(/\u200B/g, '');
        const rowTitle = isHidden
            ? `点击单独显示「${cleanName}」（已在首页隐藏）`
            : isProtected
              ? '自动备份标签（不可删除）'
              : cleanName;
        return `
            <div class="st-shelf-item st-shelf-tag-item${active ? ' is-active' : ''}${selected ? ' is-tag-selected' : ''}${isProtected ? ' is-protected' : ''}${isHidden ? ' is-hidden-tag' : ''}" role="button" tabindex="0" draggable="true" data-tag="${esc(tag.name)}" data-tag-id="${esc(tag.id)}" data-drop-tag="${esc(tag.name)}" data-drop-tag-order="${esc(tag.id)}" title="${esc(rowTitle)}">
                <span class="st-sel-chk st-tag-sel-chk${selected ? ' is-checked' : ''}" aria-hidden="true">${selected ? '<i class="fa-solid fa-check"></i>' : ''}</span>
                <span class="st-tag-dot"${tag.color ? ` style="background:${esc(tag.color)}"` : ''}></span>
                <span class="st-shelf-item-name">${esc(tag.name)}</span>
                <span class="st-shelf-drop-badge">${tagDropText}</span>
                <span class="st-shelf-item-count">${tag.count}</span>
            </div>`;
    };

    if (visibleTagList.length > 0) {
        html += `<div class="st-col-group">${visibleTagList.map(t => renderTagRow(t, false)).join('')}</div>`;
    } else if (hiddenTagList.length === 0) {
        html += `
            <button type="button" class="st-col-drop-empty" data-act="create-tag" data-drop-create-tag="1">
                <i class="fa-solid fa-plus"></i>
                <span>还没有标签，点击新建或拖入角色卡创建</span>
            </button>`;
    }

    if (hiddenTagList.length > 0) {
        html += `
            <div class="st-col-hidden-tags">
                <div class="st-col-hidden-head">
                    <span class="st-col-hidden-lab">
                        <i class="fa-regular fa-eye-slash" aria-hidden="true"></i>
                        <span>已隐藏（${hiddenTagList.length}）</span>
                    </span>
                    <button type="button" class="st-col-hidden-all" data-act="manage-tags" title="在标签管理中取消隐藏">取消隐藏</button>
                </div>
                <div class="st-col-group">${hiddenTagList.map(t => renderTagRow(t, true)).join('')}</div>
            </div>`;
    }

    html += `</div>`;
    els.sideScroll.innerHTML = html;

    if (els.mobChips) {
        const mobTagList = tagList.filter(t => !hiddenTagSet.has(t.name) || state.selectedFilterTags.has(t.name));
        const chips = [
            `<button type="button" class="st-mchip${isAllActive ? ' is-active' : ''}" data-filter="all">全部 (${totalCount})</button>`,
            `<button type="button" class="st-mchip${state.onlyFav ? ' is-active' : ''}" data-filter="fav"><i class="fa-solid fa-star"></i> 收藏 (${favCount})</button>`,
            `<button type="button" class="st-mchip${state.filter === 'recent' ? ' is-active' : ''}" data-filter="recent">最近 (${recentCount})</button>`,
            ...mobTagList.slice(0, 12).map(
                tag =>
                    `<button type="button" class="st-mchip${state.selectedFilterTags.has(tag.name) ? ' is-active' : ''}" data-tag="${esc(tag.name)}">${
                        tag.color ? `<span class="st-tag-dot" style="background:${esc(tag.color)}"></span>` : ''
                    }${esc(tag.name)}</button>`,
            ),
        ];
        els.mobChips.innerHTML = chips.join('');
    }

    renderTagBatchBar(tagList);
    measureMobTrayMetrics({ relayoutVirtual: true });
}

function renderTagBatchBar(tagList = getShelfSnap().tagList) {
    const bar = state.els?.tagBatchBar;
    if (!bar) return;

    const showBar = state.tagSelectMode || state.draggingTagIds.length > 0;
    bar.hidden = !showBar;
    if (!showBar) return;

    const selCount = state.selectedTagIds.size;
    const allSelected = tagList.length > 0 && tagList.every(t => state.selectedTagIds.has(t.id));
    const charSelCount = state.charSelectMode ? state.selectedCharAvatars.size : 0;
    const hiddenTagSet = getHiddenTagSet();
    const selTags = selCount > 0 ? getSelectedTagObjects() : [];
    const allSelHidden = selTags.length > 0 && selTags.every(t => hiddenTagSet.has(t.name));

    const paletteHtml = state.tagBatchColorOpen && selCount > 0
        ? `<div class="st-tbar-palette">
               ${TAG_COLORS.map(
                   c => `<button type="button" class="st-tbar-swatch" data-tbar-color="${c}" style="background:${c}" title="选择颜色"></button>`,
               ).join('')}
               <button type="button" class="st-tbar-clear-color" data-tbar-color="">清除颜色</button>
           </div>`
        : '';

    const dragDelZone = state.draggingTagIds.length > 0
        ? `<div class="st-drop-trash is-tag-trash" data-drop-delete-tags="1">
               <i class="fa-solid fa-trash-can"></i>
               <span>拖到此处删除 ${state.draggingTagIds.length} 个标签</span>
           </div>`
        : '';

    bar.innerHTML = `
        ${dragDelZone}
        ${paletteHtml}
        ${
            state.tagSelectMode
                ? `<div class="st-tbar-top">
                       <span class="st-tbar-count">已选 <strong>${selCount}</strong> 个</span>
                       <div class="st-tbar-top-ops">
                           <button type="button" class="st-tbar-link" data-tbar="toggle-all">${allSelected ? '取消全选' : '全选'}</button>
                           <button type="button" class="st-tbar-link" data-tbar="exit">完成</button>
                       </div>
                   </div>
                   <div class="st-tbar-actions">
                       ${
                           charSelCount > 0
                               ? `<button type="button" class="st-tbar-btn is-accent" data-tbar="apply-to-chars"${selCount === 0 ? ' disabled' : ''} title="为已选的 ${charSelCount} 张角色卡添加所选标签">
                                      <i class="fa-solid fa-tags"></i><span>应用到已选(${charSelCount})</span>
                                  </button>`
                               : ''
                       }
                       <button type="button" class="st-tbar-btn${state.tagBatchColorOpen ? ' is-active' : ''}" data-tbar="color"${selCount === 0 ? ' disabled' : ''} title="批量设置颜色">
                           <i class="fa-solid fa-palette"></i><span>改色</span>
                       </button>
                       <button type="button" class="st-tbar-btn" data-tbar="toggle-hide"${selCount === 0 ? ' disabled' : ''} title="${allSelHidden ? '在首页取消隐藏所选标签' : '在首页隐藏所选标签'}">
                           <i class="fa-regular ${allSelHidden ? 'fa-eye' : 'fa-eye-slash'}"></i><span>${allSelHidden ? '取消隐藏' : '隐藏'}</span>
                       </button>
                       <button type="button" class="st-tbar-btn" data-tbar="merge"${selCount < 2 ? ' disabled' : ''} title="合并选中的多个标签">
                           <i class="fa-solid fa-code-merge"></i><span>合并</span>
                       </button>
                       <button type="button" class="st-tbar-btn" data-tbar="unbind"${selCount === 0 ? ' disabled' : ''} title="移除选中标签上的全部角色关联">
                           <i class="fa-solid fa-link-slash"></i><span>解绑</span>
                       </button>
                       <button type="button" class="st-tbar-btn is-danger" data-tbar="delete"${selCount === 0 ? ' disabled' : ''} title="批量删除选中的标签">
                           <i class="fa-solid fa-trash-can"></i><span>删除</span>
                       </button>
                   </div>`
                : ''
        }`;
}

/* ------------------------------------------------------------------ */
/* 主区渲染：重做后的封面墙 / 详情网格 / 列表                            */
/* ------------------------------------------------------------------ */

const vgrid = {
    active: false,
    renderSeq: 0,
    lastRenderedSeq: -1,
    lastStartIdx: 0,
    lastEndIdx: 0,
    lastFocusIdx: 0,
    visStartIdx: 0,
    visEndIdx: 0,
    scrollDir: 1,
    rows: [],
    totalRows: 0,
    cols: 1,
    rowStride: 0,
    basePadTop: 0,
    basePadBot: 0,
    view: 'cover',
    lastAvatar: '',
    hasWorldSlot: false,
    prefsSnap: null,
    layoutKey: '',
    strideCache: new Map(),
    baseStyleCache: new Map(),
    fastScrollIdleTimer: 0,
    scrollRafId: 0,
    lastScrollTop: 0,
    lastScrollAt: 0,
    isFastScrolling: false,
    resizeObs: null,
    tpl: null,
    warmedUrls: new Set(),
    warmupQueue: [],
    warmupActive: 0,
    warmupIdleId: 0,
    warmupUseRic: false,
};

const mobFold = {
    mode: 'scroll', // scroll | button | fixed
    isMobile: false,
    trayHeight: 0,
    pinnedExtra: 0,
    scrollCollapsed: false,
    scrollFloating: false,
    scrollVisualRaf: 0,
    lastScrollTop: 0,
    scrollDir: 0,
    scrollAccum: 0,
    suppressScrollUntil: 0,
    chipsCollapsed: false,
    buttonFolded: false,
    buttonAnimTimer: 0,
    buttonAnimRaf: 0,
    trayResizeObs: null,
    pinnedResizeObs: null,
};

function normalizeMobToolbarMode(raw) {
    return SHELF_MOB_TOOLBAR_MODES.has(raw) ? raw : 'scroll';
}

function isReducedMotion() {
    return Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches);
}

function readMobButtonFolded() {
    try {
        return localStorage.getItem(MOB_TRAY_FOLD_STORAGE_KEY) === '1';
    } catch {
        return false;
    }
}

function writeMobButtonFolded(folded) {
    try {
        localStorage.setItem(MOB_TRAY_FOLD_STORAGE_KEY, folded ? '1' : '0');
    } catch {
        /* 忽略 */
    }
}

function readMobChipsCollapsed() {
    try {
        return localStorage.getItem(MOB_CHIPS_FOLD_STORAGE_KEY) === '1';
    } catch {
        return false;
    }
}

function writeMobChipsCollapsed(collapsed) {
    try {
        localStorage.setItem(MOB_CHIPS_FOLD_STORAGE_KEY, collapsed ? '1' : '0');
    } catch {
        /* 忽略 */
    }
}

function scheduleVirtualRelayout() {
    if (!vgrid.active || state.resizeRafId) return;
    state.resizeRafId = requestAnimationFrame(() => {
        state.resizeRafId = 0;
        if (!state.els || !isShelfOpen() || !vgrid.active) return;
        vgrid.prefsSnap = { ...getPrefs() };
        renderVirtualWindow({ forceFull: false });
    });
}

function cancelMobScrollVisualRaf() {
    if (mobFold.scrollVisualRaf) {
        cancelAnimationFrame(mobFold.scrollVisualRaf);
        mobFold.scrollVisualRaf = 0;
    }
}

function cancelMobButtonAnim() {
    window.clearTimeout(mobFold.buttonAnimTimer);
    mobFold.buttonAnimTimer = 0;
    if (mobFold.buttonAnimRaf) {
        cancelAnimationFrame(mobFold.buttonAnimRaf);
        mobFold.buttonAnimRaf = 0;
    }
    state.els?.mobTray?.classList.remove('is-mob-tray-animating');
}

function syncMobFoldBtnUi() {
    const btn = state.els?.mobFoldBtn;
    if (!btn) return;
    const folded = mobFold.mode === 'button' && mobFold.buttonFolded;
    btn.classList.toggle('is-folded', folded);
    btn.setAttribute('aria-expanded', folded ? 'false' : 'true');
    btn.title = folded ? '展开工具栏' : '收起工具栏';
}

function syncMobChipsToggleUi() {
    const els = state.els;
    if (!els?.mobChipsBar) return;
    const collapsed = Boolean(mobFold.chipsCollapsed);
    els.mobChipsBar.classList.toggle('is-chips-collapsed', collapsed);
    if (els.mobChipsToggle) {
        els.mobChipsToggle.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
        els.mobChipsToggle.title = '收起标签栏';
    }
    if (els.mobChipsTab) {
        els.mobChipsTab.hidden = !collapsed;
        els.mobChipsTab.setAttribute('aria-expanded', 'false');
    }
}

function setMobChipsCollapsed(collapsed, { persist = true, relayoutVirtual = true } = {}) {
    const next = Boolean(collapsed);
    mobFold.chipsCollapsed = next;
    if (persist) writeMobChipsCollapsed(next);
    syncMobChipsToggleUi();
    if (mobFold.isMobile && mobFold.mode === 'scroll') {
        mobFold.suppressScrollUntil = performance.now() + 260;
        mobFold.scrollDir = 0;
        mobFold.scrollAccum = 0;
        if (!next) mobFold.scrollCollapsed = false;
        mobFold.lastScrollTop = Math.max(0, state.els?.mainScroll?.scrollTop || 0);
        measureMobTrayMetrics({ relayoutVirtual });
        applyMobTrayFoldVisuals();
    } else if (relayoutVirtual && vgrid.active) {
        scheduleVirtualRelayout();
    }
}

function applyMobTrayFoldVisuals() {
    const els = state.els;
    if (!els?.mobTray || !els?.shelf) return;

    if (!mobFold.isMobile || mobFold.mode !== 'scroll') {
        els.mobTray.classList.remove('is-mob-tray-collapsed', 'is-mob-tray-floating');
        els.mainHeading?.classList.remove('has-mob-tray-floating');
        if (!(mobFold.isMobile && mobFold.mode === 'button' && mobFold.buttonFolded)) {
            els.mainHeading?.classList.remove('has-mob-tray-scrolled');
        }
        return;
    }

    const collapsed = mobFold.scrollCollapsed;
    const floating = !collapsed && mobFold.scrollFloating;
    els.mobTray.classList.toggle('is-mob-tray-collapsed', collapsed);
    els.mobTray.classList.toggle('is-mob-tray-floating', floating);
    els.mainHeading?.classList.toggle('has-mob-tray-scrolled', collapsed);
    els.mainHeading?.classList.toggle('has-mob-tray-floating', floating);
}

function scheduleMobTrayFoldVisuals() {
    if (mobFold.scrollVisualRaf) return;
    mobFold.scrollVisualRaf = requestAnimationFrame(() => {
        mobFold.scrollVisualRaf = 0;
        applyMobTrayFoldVisuals();
    });
}

function measureMobTrayMetrics({ relayoutVirtual = true } = {}) {
    const els = state.els;
    if (!els?.shelf || !els?.mobTray || !isShelfOpen()) return;
    if (!mobFold.isMobile || mobFold.mode !== 'scroll') return;

    const nextTrayH = Math.round(els.mobTrayInner?.offsetHeight || els.mobTray.offsetHeight || 0);
    const headBottom = (els.mainHead?.offsetTop || 0) + (els.mainHead?.offsetHeight || 0);
    const nextPinnedExtra = els.mainScroll ? Math.max(0, Math.round(els.mainScroll.offsetTop - headBottom)) : 0;

    let trayChanged = false;
    if (nextTrayH > 0 && Math.abs(nextTrayH - mobFold.trayHeight) >= 1) {
        mobFold.trayHeight = nextTrayH;
        els.shelf.style.setProperty('--st-mob-tray-h', `${nextTrayH}px`);
        trayChanged = true;
    }
    if (Math.abs(nextPinnedExtra - mobFold.pinnedExtra) >= 1) {
        mobFold.pinnedExtra = nextPinnedExtra;
        els.shelf.style.setProperty('--st-mob-pinned-extra', `${nextPinnedExtra}px`);
    }

    if (trayChanged) {
        const st = Math.max(0, els.mainScroll?.scrollTop || 0);
        // 占位高度变化会触发浏览器滚动锚定自动调整 scrollTop 并派发合成 scroll 事件，需短暂静默避免误折叠顶栏
        mobFold.suppressScrollUntil = Math.max(mobFold.suppressScrollUntil, performance.now() + 260);
        mobFold.lastScrollTop = st;
        mobFold.scrollDir = 0;
        mobFold.scrollAccum = 0;
        if (st <= 8) {
            mobFold.scrollCollapsed = false;
            mobFold.scrollFloating = false;
        }
        applyMobTrayFoldVisuals();
        if (relayoutVirtual && vgrid.active) {
            scheduleVirtualRelayout();
        }
    }
}

function resetMobTrayFold() {
    cancelMobScrollVisualRaf();
    mobFold.scrollCollapsed = false;
    mobFold.scrollFloating = false;
    mobFold.scrollDir = 0;
    mobFold.scrollAccum = 0;
    mobFold.lastScrollTop = Math.max(0, state.els?.mainScroll?.scrollTop || 0);
    if (mobFold.isMobile && mobFold.mode === 'scroll') {
        applyMobTrayFoldVisuals();
    }
    resetMobileRailScroll(state.els?.mainScroll);
}

function syncMobTrayScrollAnchor() {
    if (!mobFold.isMobile || mobFold.mode !== 'scroll') return;
    const st = Math.max(0, state.els?.mainScroll?.scrollTop || 0);
    mobFold.lastScrollTop = st;
    mobFold.scrollAccum = 0;
    if (st <= 8) {
        mobFold.scrollCollapsed = false;
        mobFold.scrollFloating = false;
        applyMobTrayFoldVisuals();
        resetMobileRailScroll(state.els?.mainScroll);
    }
}

function setMobButtonFolded(folded, { animate = true, persist = true } = {}) {
    const els = state.els;
    const next = Boolean(folded);
    if (next && state.openMenu !== null) {
        setOpenMenu(null);
    }
    mobFold.buttonFolded = next;
    if (persist) writeMobButtonFolded(next);
    syncMobFoldBtnUi();

    if (!els?.mobTray) return;
    if (!mobFold.isMobile || mobFold.mode !== 'button') {
        cancelMobButtonAnim();
        els.mobTray.classList.remove('is-mob-tray-folded');
        return;
    }

    if (!animate || isReducedMotion() || !isShelfOpen()) {
        cancelMobButtonAnim();
        els.mobTray.classList.toggle('is-mob-tray-folded', next);
        els.mainHeading?.classList.toggle('has-mob-tray-scrolled', next);
        if (vgrid.active) scheduleVirtualRelayout();
        return;
    }

    cancelMobButtonAnim();
    els.mobTray.classList.add('is-mob-tray-animating');
    // 强制读取一次布局高度，确保 overflow: hidden 起始状态生效后再过渡 grid-template-rows
    void els.mobTray.offsetHeight;
    mobFold.buttonAnimRaf = requestAnimationFrame(() => {
        mobFold.buttonAnimRaf = 0;
        if (!state.els?.mobTray) return;
        state.els.mobTray.classList.toggle('is-mob-tray-folded', next);
        state.els.mainHeading?.classList.toggle('has-mob-tray-scrolled', next);
    });
    mobFold.buttonAnimTimer = window.setTimeout(() => {
        mobFold.buttonAnimTimer = 0;
        state.els?.mobTray?.classList.remove('is-mob-tray-animating');
        if (vgrid.active) scheduleVirtualRelayout();
    }, MOB_TRAY_BTN_ANIM_MS);
}

function syncMobToolbarMode({ resetFold = false, relayoutVirtual = true } = {}) {
    const els = state.els;
    if (!els?.shelf || !els?.mobTray) return;

    const isMob = window.innerWidth <= MOB_BP_PX;
    const mode = normalizeMobToolbarMode(getPrefs().shelfMobToolbarMode);
    const modeChanged = mobFold.mode !== mode || mobFold.isMobile !== isMob;
    mobFold.isMobile = isMob;
    mobFold.mode = mode;
    els.shelf.dataset.mobToolbarMode = mode;
    syncMobChipsToggleUi();

    if (modeChanged || resetFold) {
        cancelMobScrollVisualRaf();
        cancelMobButtonAnim();
    }

    if (!isMob || mode === 'fixed') {
        mobFold.scrollCollapsed = false;
        mobFold.scrollFloating = false;
        mobFold.trayHeight = 0;
        mobFold.pinnedExtra = 0;
        mobFold.scrollDir = 0;
        mobFold.scrollAccum = 0;
        mobFold.lastScrollTop = Math.max(0, els.mainScroll?.scrollTop || 0);
        els.mobTray.classList.remove(
            'is-mob-tray-collapsed',
            'is-mob-tray-floating',
            'is-mob-tray-folded',
            'is-mob-tray-animating',
        );
        els.mainHeading?.classList.remove('has-mob-tray-scrolled', 'has-mob-tray-floating');
        els.shelf.style.removeProperty('--st-mob-tray-h');
        els.shelf.style.removeProperty('--st-mob-pinned-extra');
        syncMobFoldBtnUi();
        if (relayoutVirtual && modeChanged && vgrid.active) scheduleVirtualRelayout();
        return;
    }

    if (mode === 'button') {
        mobFold.scrollCollapsed = false;
        mobFold.scrollFloating = false;
        mobFold.trayHeight = 0;
        mobFold.pinnedExtra = 0;
        mobFold.scrollDir = 0;
        mobFold.scrollAccum = 0;
        els.mobTray.classList.remove('is-mob-tray-collapsed', 'is-mob-tray-floating');
        els.shelf.style.removeProperty('--st-mob-tray-h');
        els.shelf.style.removeProperty('--st-mob-pinned-extra');
        setMobButtonFolded(mobFold.buttonFolded, { animate: false, persist: false });
        if (relayoutVirtual && modeChanged && vgrid.active) scheduleVirtualRelayout();
        return;
    }

    // mode === 'scroll' 且手机端
    els.mobTray.classList.remove('is-mob-tray-folded', 'is-mob-tray-animating');
    syncMobFoldBtnUi();
    if (resetFold || modeChanged) {
        mobFold.scrollCollapsed = false;
        mobFold.scrollFloating = false;
        mobFold.scrollDir = 0;
        mobFold.scrollAccum = 0;
    }
    mobFold.lastScrollTop = Math.max(0, els.mainScroll?.scrollTop || 0);
    measureMobTrayMetrics({ relayoutVirtual });
    applyMobTrayFoldVisuals();
    if (isShelfOpen() && mobFold.trayHeight <= 0) {
        requestAnimationFrame(() => {
            if (!state.mounted || !isShelfOpen()) return;
            measureMobTrayMetrics({ relayoutVirtual: true });
            applyMobTrayFoldVisuals();
        });
    }
}

function onMobTrayScroll(rawScrollTop) {
    const scrollEl = state.els?.mainScroll;
    if (!scrollEl || !mobFold.isMobile || mobFold.mode !== 'scroll') return;

    const st = Math.max(0, rawScrollTop);
    if (performance.now() < mobFold.suppressScrollUntil) {
        mobFold.lastScrollTop = st;
        mobFold.scrollDir = 0;
        mobFold.scrollAccum = 0;
        return;
    }
    const delta = st - mobFold.lastScrollTop;
    mobFold.lastScrollTop = st;
    if (Math.abs(delta) < 0.5) return;

    const trayH = mobFold.trayHeight;
    if (trayH <= 0) {
        measureMobTrayMetrics({ relayoutVirtual: false });
        if (mobFold.trayHeight <= 0) return;
    }

    let nextCollapsed = mobFold.scrollCollapsed;
    let nextFloating = mobFold.scrollFloating;

    if (st <= 8) {
        mobFold.scrollDir = 0;
        mobFold.scrollAccum = 0;
        nextCollapsed = false;
        nextFloating = false;
    } else {
        const dir = delta > 0 ? 1 : -1;
        if (dir !== mobFold.scrollDir) {
            mobFold.scrollDir = dir;
            mobFold.scrollAccum = 0;
        }
        mobFold.scrollAccum += Math.abs(delta);

        if (dir > 0) {
            if (state.openMenu !== null) setOpenMenu(null);
            const hideStart = Math.max(24, mobFold.trayHeight * 0.45);
            if (!nextCollapsed && st >= hideStart && mobFold.scrollAccum >= MOB_SCROLL_HIDE_DELTA_PX) {
                nextCollapsed = true;
                nextFloating = false;
                mobFold.scrollAccum = 0;
            }
        } else {
            // 忽略触底回弹产生的微小反向滚动
            const nearBottom = scrollEl.scrollHeight - scrollEl.clientHeight - st <= 6;
            if (!nearBottom && nextCollapsed && mobFold.scrollAccum >= MOB_SCROLL_SHOW_DELTA_PX) {
                nextCollapsed = false;
                nextFloating = st > 12;
                mobFold.scrollAccum = 0;
            }
        }
        if (!nextCollapsed) {
            nextFloating = st > 12;
        }
    }

    if (nextCollapsed !== mobFold.scrollCollapsed || nextFloating !== mobFold.scrollFloating) {
        mobFold.scrollCollapsed = nextCollapsed;
        mobFold.scrollFloating = nextFloating;
        scheduleMobTrayFoldVisuals();
    }
}

function clearVirtualGridInlineStyles() {
    const grid = state.els?.grid;
    if (!grid) return;
    grid.style.paddingTop = '';
    grid.style.paddingBottom = '';
}

function cancelCoverWarmup() {
    vgrid.warmupQueue.length = 0;
    if (vgrid.warmupIdleId) {
        if (vgrid.warmupUseRic && typeof window.cancelIdleCallback === 'function') {
            window.cancelIdleCallback(vgrid.warmupIdleId);
        } else {
            window.clearTimeout(vgrid.warmupIdleId);
        }
        vgrid.warmupIdleId = 0;
    }
}

function rememberWarmedUrl(url) {
    if (!url) return false;
    if (vgrid.warmedUrls.has(url)) return false;
    if (vgrid.warmedUrls.size >= COVER_WARMUP_CACHE_MAX) {
        const first = vgrid.warmedUrls.values().next().value;
        if (first !== undefined) vgrid.warmedUrls.delete(first);
    }
    vgrid.warmedUrls.add(url);
    return true;
}

function pumpCoverWarmup() {
    if (!state.mounted || !isShelfOpen() || !vgrid.active || vgrid.isFastScrolling) return;
    while (vgrid.warmupActive < COVER_WARMUP_CONCURRENCY && vgrid.warmupQueue.length > 0) {
        const job = vgrid.warmupQueue.shift();
        if (!job || job.seq !== vgrid.renderSeq) continue;
        if (Math.abs(job.idx - vgrid.lastFocusIdx) > 160) continue;
        if (!rememberWarmedUrl(job.url)) continue;

        vgrid.warmupActive += 1;
        const img = new Image();
        img.decoding = 'async';
        let settled = false;
        const done = () => {
            if (settled) return;
            settled = true;
            window.clearTimeout(timer);
            vgrid.warmupActive = Math.max(0, vgrid.warmupActive - 1);
            if (vgrid.warmupQueue.length > 0 && state.mounted && isShelfOpen() && !vgrid.isFastScrolling) {
                pumpCoverWarmup();
            }
        };
        const timer = window.setTimeout(done, 8000);
        img.onload = () => {
            if (typeof img.decode === 'function') {
                img.decode().catch(() => {}).finally(done);
            } else {
                done();
            }
        };
        img.onerror = done;
        img.src = job.url;
    }
}

function scheduleCoverWarmup(rows, startIdx, endIdx) {
    cancelCoverWarmup();
    if (!vgrid.active || vgrid.isFastScrolling || !isShelfOpen() || rows.length <= endIdx - startIdx) return;

    const dir = vgrid.scrollDir >= 0 ? 1 : -1;
    const seq = vgrid.renderSeq;
    const aheadCount = COVER_WARMUP_LOOKAHEAD;
    const behindCount = COVER_WARMUP_BEHIND;
    const nextQueue = [];

    const pushCandidate = idx => {
        const row = rows[idx];
        const url = row?.ch ? coverUrl(row.ch) : '';
        if (url && !vgrid.warmedUrls.has(url)) {
            nextQueue.push({ url, idx, seq });
        }
    };

    if (dir >= 0) {
        const fwdEnd = Math.min(rows.length, endIdx + aheadCount);
        for (let i = endIdx; i < fwdEnd; i++) pushCandidate(i);
        const backStart = Math.max(0, startIdx - behindCount);
        for (let i = startIdx - 1; i >= backStart; i--) pushCandidate(i);
    } else {
        const backStart = Math.max(0, startIdx - aheadCount);
        for (let i = startIdx - 1; i >= backStart; i--) pushCandidate(i);
        const fwdEnd = Math.min(rows.length, endIdx + behindCount);
        for (let i = endIdx; i < fwdEnd; i++) pushCandidate(i);
    }

    if (nextQueue.length === 0) return;
    vgrid.warmupQueue = nextQueue;

    if (typeof window.requestIdleCallback === 'function') {
        vgrid.warmupUseRic = true;
        vgrid.warmupIdleId = window.requestIdleCallback(
            () => {
                vgrid.warmupIdleId = 0;
                pumpCoverWarmup();
            },
            { timeout: 60 },
        );
    } else {
        vgrid.warmupUseRic = false;
        vgrid.warmupIdleId = window.setTimeout(() => {
            vgrid.warmupIdleId = 0;
            pumpCoverWarmup();
        }, 12);
    }
}

function restoreImgSrc(img, highPrio = false) {
    const src = img.dataset.src;
    if (!src) return;
    if (highPrio && 'fetchPriority' in img) {
        img.fetchPriority = 'high';
    }
    img.src = src;
    img.removeAttribute('data-src');
    img.removeAttribute('data-prio');
    rememberWarmedUrl(src);
}

function flushDeferredShelfImages() {
    window.clearTimeout(vgrid.fastScrollIdleTimer);
    vgrid.fastScrollIdleTimer = 0;
    vgrid.isFastScrolling = false;
    document.body?.classList.remove('st-vgrid-scrolling');
    const grid = state.els?.grid;
    if (!grid) return;
    const prioImgs = grid.querySelectorAll('img.st-book-img[data-src][data-prio="high"]');
    for (let i = 0; i < prioImgs.length; i++) {
        restoreImgSrc(prioImgs[i], true);
    }
    const imgs = grid.querySelectorAll('img.st-book-img[data-src]');
    for (let i = 0; i < imgs.length; i++) {
        restoreImgSrc(imgs[i], false);
    }
    if (vgrid.active && vgrid.rows.length > 0) {
        scheduleCoverWarmup(vgrid.rows, vgrid.lastStartIdx, vgrid.lastEndIdx);
    }
}

function renderCardImageTag(src, { deferImg = false, highPriority = false } = {}) {
    const safeSrc = esc(src);
    if (deferImg) {
        return `<img class="st-book-img" data-src="${safeSrc}"${highPriority ? ' data-prio="high"' : ''} alt="" decoding="async" draggable="false">`;
    }
    if (src) rememberWarmedUrl(src);
    return `<img class="st-book-img" src="${safeSrc}"${highPriority ? ' fetchpriority="high"' : ''} alt="" decoding="async" draggable="false">`;
}

function buildSliceHtml(
    rows,
    startIdx,
    endIdx,
    lastAvatar,
    prefs,
    { deferImg = false, hasWorldSlot = false, highStart = -1, highEnd = -1 } = {},
) {
    let html = '';
    if (prefs.view === 'list') {
        for (let i = startIdx; i < endIdx; i++) {
            const item = rows[i];
            if (item?.isHiddenTail) {
                html += hiddenTailCardHtml(item.hiddenSummary, 'list', { hasWorldSlot });
                continue;
            }
            const highPriority = i >= highStart && i < highEnd;
            html += listRowHtml(item, lastAvatar, { deferImg, highPriority });
        }
    } else if (prefs.view === 'grid') {
        for (let i = startIdx; i < endIdx; i++) {
            const item = rows[i];
            if (item?.isHiddenTail) {
                html += hiddenTailCardHtml(item.hiddenSummary, 'grid', { hasWorldSlot });
                continue;
            }
            const highPriority = i >= highStart && i < highEnd;
            html += detailCardHtml(item, lastAvatar, { deferImg, highPriority });
        }
    } else {
        for (let i = startIdx; i < endIdx; i++) {
            const item = rows[i];
            if (item?.isHiddenTail) {
                html += hiddenTailCardHtml(item.hiddenSummary, 'cover', { hasWorldSlot });
                continue;
            }
            const highPriority = i >= highStart && i < highEnd;
            html += coverCardHtml(item, lastAvatar, prefs, { deferImg, hasWorldSlot, highPriority });
        }
    }
    return html;
}

function parseFragmentFromHtml(html) {
    if (!vgrid.tpl) vgrid.tpl = document.createElement('template');
    vgrid.tpl.innerHTML = html;
    return vgrid.tpl.content;
}

function readGridBaseStyles(grid, view) {
    const isMob = window.innerWidth <= 768 ? 1 : 0;
    const styleKey = `${view}|${isMob}`;
    if (vgrid.baseStyleCache.has(styleKey)) {
        return vgrid.baseStyleCache.get(styleKey);
    }
    const prevTop = grid.style.paddingTop;
    const prevBot = grid.style.paddingBottom;
    grid.style.paddingTop = '';
    grid.style.paddingBottom = '';
    const cs = getComputedStyle(grid);
    const metrics = {
        basePadTop: Number.parseFloat(cs.paddingTop) || 0,
        basePadBot: Number.parseFloat(cs.paddingBottom) || 0,
        padLeft: Number.parseFloat(cs.paddingLeft) || 0,
        padRight: Number.parseFloat(cs.paddingRight) || 0,
        rowGap: Number.parseFloat(cs.rowGap) || 0,
        colGap: Number.parseFloat(cs.columnGap) || 0,
    };
    grid.style.paddingTop = prevTop;
    grid.style.paddingBottom = prevBot;
    vgrid.baseStyleCache.set(styleKey, metrics);
    return metrics;
}

function computeVirtualGeometry(view, prefs, rows, hasWorldSlot) {
    const els = state.els;
    const grid = els.grid;
    const scrollEl = els.mainScroll;
    const style = readGridBaseStyles(grid, view);
    const isMob = window.innerWidth <= 768;

    const rawGridW = grid.clientWidth || scrollEl.clientWidth || Math.max(320, window.innerWidth - (isMob ? 0 : 280));
    const innerW = Math.max(160, rawGridW - style.padLeft - style.padRight);
    const viewportH = Math.max(240, scrollEl.clientHeight || window.innerHeight || 640);

    let cols = 1;
    let colW = innerW;
    if (view === 'grid') {
        cols = isMob ? 1 : Math.max(1, Math.floor((innerW + style.colGap) / (300 + style.colGap)));
        colW = (innerW - style.colGap * (cols - 1)) / cols;
    } else if (view === 'cover') {
        const minCardW = Math.max(64, getEffectiveCardWidth(prefs));
        cols = Math.max(1, Math.floor((innerW + style.colGap) / (minCardW + style.colGap)));
        colW = (innerW - style.colGap * (cols - 1)) / cols;
    } else {
        colW = Math.min(1020, innerW);
    }

    const totalRows = Math.ceil(rows.length / cols);
    const activeVariant = String(prefs.skinOptions?.[prefs.skin]?.variant || '');
    const layoutKey = `${view}|${isMob ? 'm' : 'd'}|${cols}|${Math.round(colW * 2)}|${hasWorldSlot ? 1 : 0}|${prefs.showTime ? 1 : 0}|${prefs.showBadge ? 1 : 0}|${prefs.skin}|${activeVariant}|${prefs.skinScope}`;
    const cachedStride = vgrid.strideCache.get(layoutKey);

    let estStride = cachedStride || 0;
    if (!estStride) {
        if (view === 'list') estStride = 78 + style.rowGap;
        else if (view === 'grid') estStride = 118 + style.rowGap;
        else estStride = Math.round((colW * 7) / 5) + 7 + 20 + (hasWorldSlot ? 26 : 0) + style.rowGap;
    }

    return {
        ...style,
        viewportH,
        cols,
        colW,
        totalRows,
        layoutKey,
        rowStride: Math.max(40, estStride),
        hasMeasuredStride: Boolean(cachedStride),
    };
}

function measureDomRowStride(grid, cols, rowGap) {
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

function renderVirtualWindow({ forceFull = false } = {}) {
    if (!vgrid.active || !state.els) return;
    const { grid, mainScroll } = state.els;
    const rows = vgrid.rows;
    if (rows.length === 0) return;

    const prefs = vgrid.prefsSnap || getPrefs();
    const geom = computeVirtualGeometry(prefs.view, prefs, rows, vgrid.hasWorldSlot);

    const prevCols = vgrid.cols;
    const gridOffsetTop = grid.offsetTop || 0;
    const layoutChanged = geom.layoutKey !== vgrid.layoutKey;
    let adjustedScrollTop = false;
    if (layoutChanged && !forceFull && vgrid.lastRenderedSeq === vgrid.renderSeq && prevCols !== geom.cols && mainScroll.scrollTop > 0) {
        const anchorItem = Math.min(rows.length - 1, vgrid.lastStartIdx + prevCols);
        const targetRow = Math.floor(anchorItem / geom.cols);
        mainScroll.scrollTop = Math.max(0, gridOffsetTop + geom.basePadTop + targetRow * geom.rowStride);
        mobFold.lastScrollTop = Math.max(0, mainScroll.scrollTop);
        adjustedScrollTop = true;
    }

    vgrid.cols = geom.cols;
    vgrid.totalRows = geom.totalRows;
    vgrid.basePadTop = geom.basePadTop;
    vgrid.basePadBot = geom.basePadBot;
    vgrid.rowStride = geom.rowStride;
    vgrid.layoutKey = geom.layoutKey;

    const scrollTop = mainScroll.scrollTop;
    const relTop = Math.max(0, scrollTop - gridOffsetTop - geom.basePadTop);
    const firstVisRow = Math.floor(relTop / geom.rowStride);
    const visRowCount = Math.max(1, Math.ceil(geom.viewportH / geom.rowStride));
    const visEndRow = Math.min(geom.totalRows, firstVisRow + visRowCount);

    const behindRows = vgrid.scrollDir < 0 ? VIRTUAL_OVERSCAN_AHEAD : VIRTUAL_OVERSCAN_BEHIND;
    const aheadRows = vgrid.scrollDir >= 0 ? VIRTUAL_OVERSCAN_AHEAD : VIRTUAL_OVERSCAN_BEHIND;
    const startRow = Math.max(0, Math.min(geom.totalRows - 1, firstVisRow - behindRows));
    const endRow = Math.max(startRow + 1, Math.min(geom.totalRows, visEndRow + aheadRows));

    const newStartIdx = startRow * geom.cols;
    const newEndIdx = Math.min(rows.length, endRow * geom.cols);
    const visStartIdx = Math.min(rows.length, firstVisRow * geom.cols);
    const visEndIdx = Math.min(rows.length, visEndRow * geom.cols);
    vgrid.visStartIdx = visStartIdx;
    vgrid.visEndIdx = visEndIdx;
    vgrid.lastFocusIdx = Math.floor((visStartIdx + visEndIdx) / 2);

    const canIncremental =
        !forceFull &&
        !layoutChanged &&
        vgrid.lastRenderedSeq === vgrid.renderSeq &&
        newStartIdx < vgrid.lastEndIdx &&
        newEndIdx > vgrid.lastStartIdx;

    if (canIncremental && newStartIdx === vgrid.lastStartIdx && newEndIdx === vgrid.lastEndIdx) {
        return;
    }

    const padTopPx = geom.basePadTop + startRow * geom.rowStride;
    const padBotPx = geom.basePadBot + Math.max(0, geom.totalRows - endRow) * geom.rowStride;

    if (canIncremental) {
        const oldStart = vgrid.lastStartIdx;
        const oldEnd = vgrid.lastEndIdx;
        const overlapStart = Math.max(oldStart, newStartIdx);
        const overlapEnd = Math.min(oldEnd, newEndIdx);

        for (let i = oldStart; i < overlapStart; i++) {
            grid.firstElementChild?.remove();
        }
        for (let i = overlapEnd; i < oldEnd; i++) {
            grid.lastElementChild?.remove();
        }
        if (newStartIdx < overlapStart) {
            const topHtml = buildSliceHtml(rows, newStartIdx, overlapStart, vgrid.lastAvatar, prefs, {
                deferImg: vgrid.isFastScrolling,
                hasWorldSlot: vgrid.hasWorldSlot,
                highStart: visStartIdx,
                highEnd: visEndIdx,
            });
            grid.prepend(parseFragmentFromHtml(topHtml));
        }
        if (overlapEnd < newEndIdx) {
            const botHtml = buildSliceHtml(rows, overlapEnd, newEndIdx, vgrid.lastAvatar, prefs, {
                deferImg: vgrid.isFastScrolling,
                hasWorldSlot: vgrid.hasWorldSlot,
                highStart: visStartIdx,
                highEnd: visEndIdx,
            });
            grid.append(parseFragmentFromHtml(botHtml));
        }
    } else {
        grid.innerHTML = buildSliceHtml(rows, newStartIdx, newEndIdx, vgrid.lastAvatar, prefs, {
            deferImg: vgrid.isFastScrolling,
            hasWorldSlot: vgrid.hasWorldSlot,
            highStart: visStartIdx,
            highEnd: visEndIdx,
        });
    }

    grid.style.paddingTop = `${padTopPx}px`;
    grid.style.paddingBottom = `${padBotPx}px`;
    vgrid.lastRenderedSeq = vgrid.renderSeq;
    vgrid.lastStartIdx = newStartIdx;
    vgrid.lastEndIdx = newEndIdx;

    // 首次渲染该视口/列宽布局时，立即用真实 DOM 校准行高与底部补偿
    if (!geom.hasMeasuredStride && grid.children.length > 0) {
        const measured = measureDomRowStride(grid, geom.cols, geom.rowGap);
        if (measured > 20) {
            vgrid.strideCache.set(geom.layoutKey, measured);
            vgrid.rowStride = measured;
            if (Math.abs(measured - geom.rowStride) >= 0.5) {
                grid.style.paddingTop = `${geom.basePadTop + startRow * measured}px`;
                grid.style.paddingBottom = `${geom.basePadBot + Math.max(0, geom.totalRows - endRow) * measured}px`;
            }
        }
    }

    if (adjustedScrollTop) {
        syncMobTrayScrollAnchor();
    }

    scheduleCoverWarmup(rows, newStartIdx, newEndIdx);
}

function handleMainScroll() {
    const scrollEl = state.els?.mainScroll;
    if (!scrollEl) return;
    const st = scrollEl.scrollTop;
    onMobTrayScroll(st);
    notifyMobileRailScroll(scrollEl);
    if (!vgrid.active) return;
    const now = performance.now();
    const delta = st - vgrid.lastScrollTop;
    const dt = Math.max(1, now - vgrid.lastScrollAt);
    const velocity = dt < 250 ? (Math.abs(delta) / dt) * 1000 : 0;
    if (Math.abs(delta) >= 2) {
        vgrid.scrollDir = delta > 0 ? 1 : -1;
    }
    vgrid.lastScrollTop = st;
    vgrid.lastScrollAt = now;

    if (velocity > FAST_SCROLL_VELOCITY_PX) {
        vgrid.isFastScrolling = true;
        if (getPrefs().fxLevel === 'dynamic') {
            document.body?.classList.add('st-vgrid-scrolling');
        }
        cancelCoverWarmup();
        window.clearTimeout(vgrid.fastScrollIdleTimer);
        vgrid.fastScrollIdleTimer = window.setTimeout(flushDeferredShelfImages, FAST_SCROLL_SETTLE_MS);
    } else if (vgrid.isFastScrolling) {
        // 速度一回落至正常阅读滑动区间即刻同步补全图像，不空等定时器
        if (velocity <= 2400) {
            flushDeferredShelfImages();
        } else {
            window.clearTimeout(vgrid.fastScrollIdleTimer);
            vgrid.fastScrollIdleTimer = window.setTimeout(flushDeferredShelfImages, FAST_SCROLL_SETTLE_MS);
        }
    }

    renderVirtualWindow({ forceFull: false });
}

function coverCardHtml({ ch, idx, tags, stats }, lastAvatar, prefs, { deferImg = false, hasWorldSlot = false, highPriority = false } = {}) {
    const name = ch.name ?? '未命名';
    const fav = isFav(ch);
    const recent = relTime(ch.date_last_chat) || '未开始';
    const world = ch?.data?.extensions?.world ?? '';
    const isLast = ch.avatar && ch.avatar === lastAvatar;

    // 封面上只放标题 + 专属标签胶囊（绝不再被最近时间顶掉！）
    const tagPills =
        prefs.showBadge && tags.length > 0
            ? `<span class="st-book-tags">${tags
                  .slice(0, 2)
                  .map(
                      t =>
                          `<span class="st-book-tag">${
                              t.color ? `<i class="st-book-tag-dot" style="background:${esc(t.color)}"></i>` : ''
                          }${esc(t.name)}</span>`,
                  )
                  .join('')}</span>`
            : '';

    // 封面下方独立元数据区：最近时间 + 游玩时长/字数 + 可点击的世界书与存档按钮
    const wordText = formatWordCount(stats?.totalChars);
    const playText = formatPlayTime(stats?.playSeconds);
    const statMetric = wordText || playText;
    const ratioHint =
        stats?.totalChars > 0 ? ` · 角色 ${stats.charPct}% / 用户 ${stats.userPct}%` : '';

    const selected = state.charSelectMode && Boolean(ch.avatar) && state.selectedCharAvatars.has(ch.avatar);

    return `
        <article class="st-book-card${isLast ? ' is-last' : ''}${selected ? ' is-selected' : ''}" data-idx="${idx}" data-avatar="${esc(ch.avatar ?? '')}" draggable="true">
            <div class="st-book" role="button" tabindex="0" data-act="card" title="${esc(name)}">
                <span class="st-sel-chk st-card-sel-chk${selected ? ' is-checked' : ''}" aria-hidden="true">${selected ? '<i class="fa-solid fa-check"></i>' : ''}</span>
                <span class="st-book-fallback">${esc(String(name).slice(0, 1))}</span>
                ${renderCardImageTag(coverUrl(ch), { deferImg, highPriority })}
                <span class="st-book-scrim" aria-hidden="true"></span>
                ${fav ? '<span class="st-book-fav" title="已收藏"><i class="fa-solid fa-star"></i></span>' : ''}
                <div class="st-book-quick">
                    <button type="button" class="st-qbtn" data-act="detail" title="查看角色详情、存档与统计">
                        <i class="fa-solid fa-circle-info"></i>
                    </button>
                </div>
                <div class="st-book-overlay">
                    <div class="st-book-title">${esc(name)}</div>
                    ${tagPills}
                </div>
            </div>
            <div class="st-book-foot">
                <div class="st-book-foot-row">
                    ${prefs.showTime ? `<span class="st-bf-time" title="最近聊天时间">${esc(recent)}</span>` : '<span></span>'}
                    ${
                        statMetric
                            ? `<button type="button" class="st-bf-stat" data-act="chats" title="查看统计与存档${esc(ratioHint)}">${esc(statMetric)}</button>`
                            : `<button type="button" class="st-bf-stat is-muted" data-act="chats" title="查看历史存档与分支">存档</button>`
                    }
                </div>
                ${
                    world
                        ? `<button type="button" class="st-bf-world" data-act="open-world" data-world="${esc(world)}" title="点击打开绑定世界书：${esc(world)}">
                               <i class="fa-solid fa-book-atlas"></i>
                               <span>${esc(world)}</span>
                           </button>`
                        : hasWorldSlot
                          ? `<span class="st-bf-world is-placeholder" aria-hidden="true"><i class="fa-solid fa-book-atlas"></i><span>&nbsp;</span></span>`
                          : ''
                }
            </div>
        </article>`;
}

function detailCardHtml({ ch, idx, tags, stats }, lastAvatar, { deferImg = false, highPriority = false } = {}) {
    const name = ch.name ?? '未命名';
    const creator = ch?.data?.creator ?? ch?.creator ?? '';
    const world = ch?.data?.extensions?.world ?? '';
    const recent = relTime(ch.date_last_chat) || '未开始';
    const wordText = formatWordCount(stats?.totalChars);
    const playText = formatPlayTime(stats?.playSeconds);
    const statLine = [recent, wordText, playText].filter(Boolean).join(' · ');

    const tagChips = tags
        .slice(0, 3)
        .map(t => `<span class="st-chip">${esc(t.name)}</span>`)
        .join('');

    const selected = state.charSelectMode && Boolean(ch.avatar) && state.selectedCharAvatars.has(ch.avatar);

    return `
        <div class="st-gcard${ch.avatar === lastAvatar ? ' is-current' : ''}${selected ? ' is-selected' : ''}" role="button" tabindex="0" data-idx="${idx}" data-avatar="${esc(ch.avatar ?? '')}" data-act="card" draggable="true">
            <span class="st-sel-chk st-gcard-sel-chk${selected ? ' is-checked' : ''}" aria-hidden="true">${selected ? '<i class="fa-solid fa-check"></i>' : ''}</span>
            <span class="st-gcard-thumb">
                <span class="st-book-fallback is-mini">${esc(String(name).slice(0, 1))}</span>
                ${renderCardImageTag(coverUrl(ch), { deferImg, highPriority })}
            </span>
            <span class="st-gcard-body">
                <span class="st-gcard-head">
                    <span class="st-gcard-name">${esc(name)}</span>
                    ${isFav(ch) ? '<i class="fa-solid fa-star st-inline-star" title="已收藏"></i>' : ''}
                </span>
                <span class="st-gcard-sub">${esc([creator, statLine].filter(Boolean).join(' · '))}</span>
                ${
                    world
                        ? `<button type="button" class="st-gcard-world" data-act="open-world" data-world="${esc(world)}" title="打开绑定世界书">
                               <i class="fa-solid fa-book-atlas"></i> ${esc(world)}
                           </button>`
                        : ''
                }
                ${tagChips ? `<span class="st-gcard-tags">${tagChips}</span>` : ''}
            </span>
            <span class="st-gcard-ops">
                <button type="button" class="st-icon-btn" data-act="detail" title="角色详情、存档与统计"><i class="fa-solid fa-circle-info"></i></button>
            </span>
        </div>`;
}

function listRowHtml({ ch, idx, tags, stats }, lastAvatar, { deferImg = false, highPriority = false } = {}) {
    const name = ch.name ?? '未命名';
    const creator = ch?.data?.creator ?? ch?.creator ?? '';
    const world = ch?.data?.extensions?.world ?? '';
    const recent = relTime(ch.date_last_chat) || '未开始';
    const wordText = formatWordCount(stats?.totalChars);
    const playText = formatPlayTime(stats?.playSeconds);
    const tagChips = tags
        .slice(0, 3)
        .map(t => `<span class="st-chip">${esc(t.name)}</span>`)
        .join('');
    const meta = [creator, recent, wordText, playText].filter(Boolean).join(' · ');

    const selected = state.charSelectMode && Boolean(ch.avatar) && state.selectedCharAvatars.has(ch.avatar);

    return `
        <div class="st-row${ch.avatar === lastAvatar ? ' is-current' : ''}${selected ? ' is-selected' : ''}" data-idx="${idx}" data-avatar="${esc(ch.avatar ?? '')}" data-act="card" draggable="true">
            <span class="st-sel-chk st-row-sel-chk${selected ? ' is-checked' : ''}" aria-hidden="true">${selected ? '<i class="fa-solid fa-check"></i>' : ''}</span>
            <span class="st-row-cover">
                <span class="st-book-fallback is-mini">${esc(String(name).slice(0, 1))}</span>
                ${renderCardImageTag(coverUrl(ch), { deferImg, highPriority })}
            </span>
            <span class="st-row-main">
                <span class="st-row-title">
                    <span class="st-row-name">${esc(name)}</span>
                    ${isFav(ch) ? '<i class="fa-solid fa-star st-inline-star"></i>' : ''}
                    ${tagChips}
                    ${
                        world
                            ? `<button type="button" class="st-row-world" data-act="open-world" data-world="${esc(world)}" title="打开绑定世界书：${esc(world)}">
                                   <i class="fa-solid fa-book-atlas"></i>
                                   <span>${esc(world)}</span>
                               </button>`
                            : ''
                    }
                </span>
                <span class="st-row-meta">${esc(meta)}</span>
            </span>
            <span class="st-row-actions">
                <button type="button" class="st-btn st-btn-ghost" data-act="chats">存档/统计</button>
                <button type="button" class="st-btn st-btn-primary" data-act="open">阅读</button>
            </span>
        </div>`;
}

function hiddenTailCardHtml(summary, view, { hasWorldSlot = false } = {}) {
    const count = Number(summary?.count) || 0;
    const tags = Array.isArray(summary?.tags) ? summary.tags : [];
    const tagSummary = formatHiddenTagSummary(tags);
    const titleText = summary?.hasQuery ? `已隐藏 ${count} 张匹配角色卡` : `已隐藏 ${count} 张角色卡`;
    const subText = tagSummary ? `来自 ${tagSummary}` : '来自已隐藏标签';
    const tagChips = tags
        .slice(0, 2)
        .map(t => `<span class="st-chip">${esc(t.name)}</span>`)
        .join('');
    const extraTags = tags.length > 2 ? `<span class="st-chip">+${tags.length - 2}</span>` : '';

    if (view === 'list') {
        return `
            <div class="st-row st-hidden-tail-card st-htail-row" role="button" tabindex="0" data-act="jump-hidden-sidebar" draggable="false" title="${esc(titleText)}，点击前往侧边栏查看或取消隐藏">
                <span class="st-row-cover st-htail-rcover" aria-hidden="true">
                    <i class="fa-regular fa-eye-slash"></i>
                </span>
                <span class="st-row-main">
                    <span class="st-row-title">
                        <span class="st-row-name">${esc(titleText)}</span>
                        ${tagChips}${extraTags}
                    </span>
                    <span class="st-row-meta">${esc(subText)} · 可在侧边栏单独显示或取消隐藏</span>
                </span>
                <span class="st-row-actions">
                    <span class="st-btn st-btn-ghost st-htail-list-btn">前往侧栏 <i class="fa-solid fa-arrow-right"></i></span>
                </span>
            </div>`;
    }

    if (view === 'grid') {
        return `
            <div class="st-gcard st-hidden-tail-card st-htail-gcard" role="button" tabindex="0" data-act="jump-hidden-sidebar" draggable="false" title="${esc(titleText)}，点击前往侧边栏查看或取消隐藏">
                <span class="st-gcard-thumb st-htail-thumb" aria-hidden="true">
                    <i class="fa-regular fa-eye-slash"></i>
                </span>
                <span class="st-gcard-body st-htail-gbody">
                    <span class="st-gcard-head">
                        <span class="st-gcard-name">${esc(titleText)}</span>
                    </span>
                    <span class="st-gcard-sub">${esc(subText)} · 在侧边栏查看或恢复</span>
                    <span class="st-gcard-tags">
                        ${tagChips}${extraTags}
                        <span class="st-htail-inline-cta">前往侧栏 <i class="fa-solid fa-arrow-right"></i></span>
                    </span>
                </span>
            </div>`;
    }

    return `
        <article class="st-book-card st-hidden-tail-card st-htail-cover" data-act="jump-hidden-sidebar" draggable="false">
            <div class="st-book st-hidden-tail-book" role="button" tabindex="0" title="${esc(titleText)}，点击前往侧边栏查看或取消隐藏">
                <div class="st-htail-cover-body">
                    <span class="st-htail-ico" aria-hidden="true"><i class="fa-regular fa-eye-slash"></i></span>
                    <div class="st-htail-title">${esc(titleText)}</div>
                    <div class="st-htail-sub">${esc(subText)}</div>
                    <span class="st-htail-cta">前往侧栏 <i class="fa-solid fa-arrow-right"></i></span>
                </div>
            </div>
            <div class="st-book-foot">
                <div class="st-book-foot-row">
                    <span class="st-bf-time">可在侧栏单独查看</span>
                </div>
                ${
                    hasWorldSlot
                        ? `<span class="st-bf-world is-placeholder" aria-hidden="true"><i class="fa-solid fa-book-atlas"></i><span>&nbsp;</span></span>`
                        : ''
                }
            </div>
        </article>`;
}

function renderActiveTagsBar() {
    const bar = state.els?.activeTagsBar;
    if (!bar) return;
    const names = [...state.selectedFilterTags];
    const showBar = names.length > 0;
    bar.hidden = !showBar;
    if (!showBar) {
        bar.innerHTML = '';
        measureMobTrayMetrics({ relayoutVirtual: false });
        return;
    }

    const ctx = getCtx();
    const hiddenTagSet = getHiddenTagSet();
    const colorByName = new Map();
    for (const t of ctx?.tags ?? []) {
        if (t?.name && t.color) colorByName.set(t.name, t.color);
    }

    const favPillHtml = state.onlyFav
        ? `<span class="st-atag-pill is-fav">
               <i class="fa-solid fa-star" style="color:#f5b73b"></i>
               <span>仅收藏</span>
               <button type="button" class="st-atag-rm" data-atag-rm-fav="1" title="取消仅看收藏" aria-label="取消仅看收藏">
                   <i class="fa-solid fa-xmark"></i>
               </button>
           </span>`
        : '';

    const pillsHtml =
        favPillHtml +
        names
            .map(name => {
                const color = colorByName.get(name) || '';
                const isHidden = hiddenTagSet.has(name);
                const cleanName = name.replace(/\u200B/g, '');
                return `
                <span class="st-atag-pill${isHidden ? ' is-hidden-tag' : ''}">
                    ${isHidden ? `<i class="fa-regular fa-eye-slash st-atag-hico" title="已在首页隐藏"></i>` : ''}
                    ${color ? `<span class="st-tag-dot" style="background:${esc(color)}"></span>` : ''}
                    <span>${esc(name)}</span>
                    ${
                        isHidden
                            ? `<button type="button" class="st-atag-unhide" data-atag-unhide="${esc(name)}" title="在首页取消隐藏「${esc(cleanName)}」">取消隐藏</button>`
                            : ''
                    }
                    <button type="button" class="st-atag-rm" data-atag-rm="${esc(name)}" title="移除标签筛选「${esc(cleanName)}」" aria-label="移除 ${esc(cleanName)}">
                        <i class="fa-solid fa-xmark"></i>
                    </button>
                </span>`;
            })
            .join('');

    const modeSwitchHtml =
        names.length >= 2
            ? `<div class="st-atag-mode" role="group" aria-label="多标签匹配模式">
                   <button type="button" class="st-atag-mbtn${state.tagFilterMode !== 'or' ? ' is-active' : ''}" data-atag-mode="and" title="须同时包含所有已选标签">全部匹配</button>
                   <button type="button" class="st-atag-mbtn${state.tagFilterMode === 'or' ? ' is-active' : ''}" data-atag-mode="or" title="包含任意一个已选标签即可">任一匹配</button>
               </div>`
            : '';

    bar.innerHTML = `
        <span class="st-atag-lab"><i class="fa-solid fa-filter"></i> ${state.onlyFav ? '组合筛选' : '已选标签'}</span>
        <div class="st-atag-pills">${pillsHtml}</div>
        ${modeSwitchHtml}
        <button type="button" class="st-atag-clear" data-atag-clear="1">清空筛选</button>`;
    measureMobTrayMetrics({ relayoutVirtual: false });
}

function syncCharSelectBtns() {
    const btns = state.els?.charSelectBtns;
    if (!Array.isArray(btns) || btns.length === 0) return;
    const active = state.charSelectMode;
    const html = active
        ? `<i class="fa-solid fa-check-double"></i><span class="st-csel-txt">退出多选</span>`
        : `<i class="fa-regular fa-square-check"></i><span class="st-csel-txt">多选</span>`;
    for (const btn of btns) {
        btn.classList.toggle('is-active', active);
        btn.innerHTML = html;
        btn.title = active ? '退出多选模式' : '多选角色卡';
    }
}

function renderMain(snap = getShelfSnap(), { resetScroll = false } = {}) {
    const els = state.els;
    if (!els) return;

    const prefs = getPrefs();
    const rows = getVisibleRows(snap);
    state.lastVisibleRows = rows;
    state.lastVisibleAvatars = rows.map(r => r.avatar).filter(Boolean);
    state.hasVisibleWorldSlot = rows.some(r => r.hasWorld);
    const total = snap.totalCount;
    const lastAvatar = findResumeTarget()?.ch?.avatar ?? '';

    const activeTagNames = [...state.selectedFilterTags];
    const tagTitle =
        activeTagNames.length === 0
            ? ''
            : activeTagNames.length === 1
              ? activeTagNames[0]
              : `多标签筛选 (${activeTagNames.length})`;
    if (state.onlyFav && tagTitle) {
        els.title.textContent = `收藏 · ${tagTitle}`;
    } else if (state.onlyFav) {
        els.title.textContent = state.filter === 'recent' ? '收藏 · 最近阅读' : '我的收藏';
    } else if (tagTitle) {
        els.title.textContent = state.filter === 'recent' ? `最近 · ${tagTitle}` : tagTitle;
    } else if (state.filter === 'recent') {
        els.title.textContent = '最近阅读';
    } else {
        els.title.textContent = '角色卡';
    }
    els.count.textContent = `${rows.length} 张`;
    renderActiveTagsBar();

    els.grid.dataset.view = prefs.view;
    els.grid.classList.toggle('has-world-slot', state.hasVisibleWorldSlot);
    els.grid.style.setProperty('--st-card-w', `${getEffectiveCardWidth(prefs)}px`);
    syncWidthPopoverUI();

    if (resetScroll && els.mainScroll) {
        els.mainScroll.scrollTop = 0;
        resetMobTrayFold();
    }

    const hiddenSummary = state.hiddenSummary;
    const renderItems =
        hiddenSummary?.count > 0 ? [...rows, { isHiddenTail: true, hiddenSummary }] : rows;

    if (renderItems.length === 0) {
        vgrid.active = false;
        vgrid.rows = [];
        vgrid.renderSeq += 1;
        cancelCoverWarmup();
        clearVirtualGridInlineStyles();
        const emptyTitle = total === 0 ? '还没有角色卡' : '没有找到匹配的角色卡';
        const emptyDesc =
            total === 0
                ? '点击右上角「导入文件」或直接将文件拖入页面即可导入角色卡。'
                : '换个关键词试试，或点击左侧「角色卡」查看全部。';
        els.grid.innerHTML = `
            <div class="st-empty">
                <i class="fa-regular fa-folder-open st-empty-ico"></i>
                <div class="st-empty-title">${emptyTitle}</div>
                <div class="st-empty-desc">${emptyDesc}</div>
            </div>`;
    } else if (renderItems.length <= VIRTUAL_THRESHOLD) {
        vgrid.active = false;
        vgrid.rows = renderItems;
        vgrid.renderSeq += 1;
        cancelCoverWarmup();
        clearVirtualGridInlineStyles();
        els.grid.innerHTML = buildSliceHtml(renderItems, 0, renderItems.length, lastAvatar, prefs, {
            deferImg: false,
            hasWorldSlot: state.hasVisibleWorldSlot,
            highStart: 0,
            highEnd: Math.min(renderItems.length, 18),
        });
    } else {
        vgrid.active = true;
        vgrid.rows = renderItems;
        vgrid.view = prefs.view;
        vgrid.lastAvatar = lastAvatar;
        vgrid.hasWorldSlot = state.hasVisibleWorldSlot;
        vgrid.prefsSnap = { ...prefs };
        vgrid.renderSeq += 1;
        if (resetScroll) vgrid.scrollDir = 1;
        vgrid.isFastScrolling = false;
        document.body?.classList.remove('st-vgrid-scrolling');
        window.clearTimeout(vgrid.fastScrollIdleTimer);
        vgrid.fastScrollIdleTimer = 0;
        renderVirtualWindow({ forceFull: true });
    }

    for (const btn of els.viewBtns) {
        btn.classList.toggle('is-active', btn.dataset.view === prefs.view);
    }

    const curSort = SORTS.find(s => s.id === state.sort) ?? SORTS[0];
    els.sortLabel.textContent = curSort.label;
    for (const btn of els.sortMenu.querySelectorAll('[data-sort]')) {
        btn.classList.toggle('is-active', btn.dataset.sort === state.sort);
    }

    els.shelf.classList.toggle('is-char-selecting', state.charSelectMode);
    syncCharSelectBtns();

    renderCharBatchBar(rows, snap);
    if (!resetScroll) {
        syncMobTrayScrollAnchor();
    }
}

function renderCharDragTrashDock(snap = getShelfSnap()) {
    const dock = state.els?.dragTrashDock;
    if (!dock) return;
    const count = state.draggingCharAvatars.length;
    dock.hidden = count === 0;
    if (count === 0) {
        dock.classList.remove('is-drop-over');
        return;
    }
    let label = `松手删除已拖动的 ${count} 张角色卡（需确认）`;
    if (count === 1) {
        const ch = snap.byAvatar.get(state.draggingCharAvatars[0])?.ch;
        label = ch?.name ? `松手删除「${ch.name}」（需确认）` : '松手删除此角色卡（需确认）';
    }
    dock.innerHTML = `
        <span class="st-trash-dock-ico"><i class="fa-solid fa-trash-can"></i></span>
        <span class="st-trash-dock-txt">${esc(label)}</span>`;
}

function renderCharBatchBar(visibleRows = state.lastVisibleRows, snap = getShelfSnap()) {
    renderCharDragTrashDock(snap);

    const bar = state.els?.charBatchBar;
    if (!bar) return;

    const show = state.charSelectMode;
    bar.hidden = !show;
    if (!show) {
        measureMobTrayMetrics({ relayoutVirtual: false });
        return;
    }

    const selectedChars = getSelectedCharacters(snap);
    const selCount = selectedChars.length;
    const visibleAvatars =
        visibleRows === state.lastVisibleRows && state.lastVisibleAvatars.length === visibleRows.length
            ? state.lastVisibleAvatars
            : visibleRows.map(r => r.ch?.avatar).filter(Boolean);
    const allVisibleSelected =
        visibleAvatars.length > 0 && visibleAvatars.every(av => state.selectedCharAvatars.has(av));
    const allFav = selCount > 0 && selectedChars.every(isFav);
    const singleFilterTag = state.selectedFilterTags.size === 1 ? [...state.selectedFilterTags][0] : '';
    const inTagFilter = Boolean(singleFilterTag);

    bar.innerHTML = `
        <div class="st-cbar-left">
            <span class="st-cbar-badge">
                <i class="fa-solid fa-check-double"></i>
                已选 <strong>${selCount}</strong> 张
            </span>
            <button type="button" class="st-cbar-link" data-cbar="select-all">${allVisibleSelected ? '取消全选' : `全选(${visibleAvatars.length})`}</button>
            <button type="button" class="st-cbar-link" data-cbar="invert">反选</button>
            ${selCount > 0 ? `<button type="button" class="st-cbar-link" data-cbar="clear">清空</button>` : ''}
            <span class="st-cbar-drag-hint"><i class="fa-solid fa-up-down-left-right"></i> 可拖动卡片到左侧标签、收藏或上方删除区</span>
        </div>
        <div class="st-cbar-ops">
            <div class="st-tool-group" data-group="batch-ops">
                <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-cbar="tags"${selCount === 0 ? ' disabled' : ''}>
                    <i class="fa-solid fa-tags"></i><span>添加标签</span>
                </button>
                <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-cbar="bind-embedded-worlds"${selCount === 0 ? ' disabled' : ''} title="为未绑定世界书的选中角色导入内嵌世界书">
                    <i class="fa-solid fa-book-bookmark"></i><span>绑定内嵌世界书</span>
                </button>
                ${
                    inTagFilter
                        ? `<button type="button" class="st-btn st-btn-ghost st-btn-xs" data-cbar="remove-cur-tag"${selCount === 0 ? ' disabled' : ''} title="将已选角色卡移出当前标签「${esc(singleFilterTag)}」">
                               <i class="fa-solid fa-tag"></i><span>移出此标签</span>
                           </button>`
                        : ''
                }
                <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-cbar="fav"${selCount === 0 ? ' disabled' : ''}>
                    <i class="fa-${allFav ? 'regular' : 'solid'} fa-star"></i><span>${allFav ? '取消收藏' : '收藏'}</span>
                </button>
            </div>
            <button type="button" class="st-btn st-btn-danger st-btn-xs" data-cbar="delete"${selCount === 0 ? ' disabled' : ''}>
                <i class="fa-solid fa-trash-can"></i><span>删除${selCount > 0 ? `(${selCount})` : ''}</span>
            </button>
            <button type="button" class="st-btn st-btn-primary st-btn-xs" data-cbar="exit">完成</button>
        </div>`;
    measureMobTrayMetrics({ relayoutVirtual: false });
}

function render() {
    if (!state.els) return;
    applyBenchDiversifyIfEnabled(getCtx());
    invalidateShelfSnap();
    const snap = getShelfSnap();
    const scrollTop = state.els.mainScroll.scrollTop;
    renderTopbar();
    renderSidebar(snap);
    renderMain(snap);
    state.els.mainScroll.scrollTop = scrollTop;
    syncMobTrayScrollAnchor();
    if (vgrid.active) renderVirtualWindow({ forceFull: false });
}

/* ------------------------------------------------------------------ */
/* 核心交互：进入阅读页（支持指定存档/分支与新建对话）                    */
/* ------------------------------------------------------------------ */

export async function openCharacter(idx, chatFile = null, { scrollToMesId = null } = {}) {
    const ctx = getCtx();
    const list = getCharacters();
    const ch = list[idx];
    if (!ctx || !ch) return;

    state.enteringRead = true;
    const stalePageZeroOverlays = closeShelf();

    try {
        const cleanChat = chatFile ? String(chatFile).replace(/\.jsonl$/i, '') : null;

        if (currentCharIdx() !== idx) {
            await ctx.selectCharacterById(idx, { switchMenu: false });
        }

        if (cleanChat) {
            const curChat = String(getCtx()?.chatId ?? '').replace(/\.jsonl$/i, '');
            if (curChat !== cleanChat && typeof ctx.openCharacterChat === 'function') {
                await ctx.openCharacterChat(cleanChat);
            }
        }

        snapshotActiveChat();
        requestAnimationFrame(() => {
            dismissStaleThirdPartyOverlays({ onlySnapshots: stalePageZeroOverlays });
            if (Number.isInteger(scrollToMesId) && scrollToMesId >= 0) {
                window.setTimeout(() => {
                    const targetMes = document.querySelector(`#chat .mes[mesid="${scrollToMesId}"]`);
                    if (targetMes instanceof HTMLElement) {
                        targetMes.scrollIntoView({ behavior: 'smooth', block: 'center' });
                        targetMes.classList.add('st-tl-jump-flash');
                        window.setTimeout(() => targetMes.classList.remove('st-tl-jump-flash'), 1600);
                    }
                }, 140);
            }
        });
    } catch (error) {
        log('切换角色/存档失败:', error);
        await openShelf({ skipCloseChat: true });
    } finally {
        state.enteringRead = false;
    }
}

async function startNewCharacterChat(idx) {
    const ctx = getCtx();
    const ch = getCharacters()[idx];
    if (!ctx || !ch) return;

    state.enteringRead = true;
    const stalePageZeroOverlays = closeShelf();

    try {
        if (currentCharIdx() !== idx) {
            await ctx.selectCharacterById(idx, { switchMenu: false });
        }
        const mod = await import('/script.js');
        if (typeof mod.doNewChat === 'function') {
            await mod.doNewChat({ deleteCurrentChat: false });
        } else {
            document.getElementById('option_start_new_chat')?.click();
        }
        snapshotActiveChat();
        requestAnimationFrame(() => dismissStaleThirdPartyOverlays({ onlySnapshots: stalePageZeroOverlays }));
    } catch (error) {
        log('新建对话失败:', error);
    } finally {
        state.enteringRead = false;
    }
}

/** 新建空白角色卡（兼容 SillyTavern 与 TauriTavern 原生接口），创建后直接打开详情页编辑 */
async function createEmptyCharacter() {
    const ctx = getCtx();
    if (!ctx) return;

    let rawName;
    if (typeof ctx.callGenericPopup === 'function' && ctx.POPUP_TYPE) {
        rawName = await ctx.callGenericPopup('输入新角色卡名称：', ctx.POPUP_TYPE.INPUT, '', {
            okButton: '创建',
            cancelButton: '取消',
        });
    } else {
        rawName = window.prompt('输入新角色卡名称：', '');
    }

    if (rawName === false || rawName === null || rawName === undefined) return;
    const name = String(rawName).trim();
    if (!name) {
        try {
            globalThis.toastr?.warning?.('请输入角色名称');
        } catch {
            /* 忽略 */
        }
        return;
    }

    try {
        const formData = new FormData();
        formData.append('ch_name', name);
        formData.append('description', '');
        formData.append('personality', '');
        formData.append('scenario', '');
        formData.append('first_mes', '');
        formData.append('mes_example', '');
        formData.append('creator_notes', '');
        formData.append('system_prompt', '');
        formData.append('post_history_instructions', '');
        formData.append('creator', '');
        formData.append('character_version', '');
        formData.append('tags', '');
        formData.append('talkativeness', '0.5');
        formData.append('extensions', '{}');

        const res = await fetch('/api/characters/create', {
            method: 'POST',
            headers: buildMultipartHeaders(ctx),
            body: formData,
            cache: 'no-cache',
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        const createdAvatar = (await res.text()).trim();
        const scriptMod = await import('/script.js');
        if (typeof scriptMod.getCharacters === 'function') {
            await scriptMod.getCharacters();
        } else if (typeof ctx.getCharacters === 'function') {
            await ctx.getCharacters();
        }

        render();
        try {
            globalThis.toastr?.success?.(`已新建角色卡「${name}」`);
        } catch {
            /* 忽略 */
        }

        const chars = getCharacters();
        let idx = createdAvatar ? chars.findIndex(c => c?.avatar === createdAvatar) : -1;
        if (idx < 0) idx = chars.findIndex(c => c?.name === name);
        if (idx >= 0) {
            void openDetailLazy(idx, { tab: 'overview' });
        }
    } catch (error) {
        log('新建空角色卡失败:', error);
        try {
            globalThis.toastr?.error?.(`新建角色卡失败：${error?.message || error}`);
        } catch {
            /* 忽略 */
        }
    }
}

/** 启动酒馆原生临时聊天（不生成角色卡、关闭后不留记录） */
export async function startTemporaryChat() {
    state.enteringRead = true;
    const stalePageZeroOverlays = closeShelf();

    try {
        const mod = await import('/script.js');
        if (typeof mod.newAssistantChat === 'function') {
            await mod.newAssistantChat({ temporary: true });
        } else {
            document.getElementById('temporary_chat_button')?.click();
        }
        requestAnimationFrame(() => dismissStaleThirdPartyOverlays({ onlySnapshots: stalePageZeroOverlays }));
        if (window.innerWidth > 768) {
            document.getElementById('send_textarea')?.focus();
        }
    } catch (error) {
        log('启动临时聊天失败:', error);
        await openShelf({ skipCloseChat: true });
    } finally {
        state.enteringRead = false;
    }
}

function handleCardAct(idx, act, targetEl = null) {
    if (act === 'open-world') {
        const worldName = targetEl?.dataset.world || '';
        state.onOpenWorldInfo?.(worldName);
        return;
    }
    if (act === 'chats' || act === 'detail') return void openDetailLazy(idx, { tab: 'chats' });
    if (act === 'open') return void openCharacter(idx, null);
    if (getPrefs().clickAction === 'detail') return void openDetailLazy(idx, { tab: 'chats' });
    void openCharacter(idx, null);
}

function createTagObject(name, ctx = getCtx()) {
    const clean = String(name ?? '').trim();
    if (!clean || !ctx || !Array.isArray(ctx.tags)) return null;
    const exists = ctx.tags.find(t => t?.name?.toLowerCase() === clean.toLowerCase());
    if (exists) return { tag: exists, created: false };

    const newTagObj = {
        id: typeof ctx.uuidv4 === 'function' ? ctx.uuidv4() : `tag-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        name: clean,
        folder_type: 'NONE',
        filter_state: 'UNDEFINED',
        sort_order: Math.max(0, ...ctx.tags.map(t => Number(t?.sort_order) || 0)) + 1,
        is_hidden_on_character_card: false,
        color: '',
        color2: '',
        create_date: Date.now(),
    };
    ctx.tags.push(newTagObj);
    ctx.saveSettingsDebounced?.();
    return { tag: newTagObj, created: true };
}

async function promptCreateTag({ attachToChar = null, attachToChars = null } = {}) {
    const ctx = getCtx();
    if (!ctx) return;

    const targets = Array.isArray(attachToChars)
        ? attachToChars.filter(Boolean)
        : attachToChar
          ? [attachToChar]
          : [];

    const promptMsg =
        targets.length > 1
            ? `为选中的 ${targets.length} 张角色卡新建并添加标签：`
            : targets.length === 1
              ? `为「${targets[0].name}」新建并添加标签：`
              : '输入新标签名称：';

    let name = '';
    if (typeof ctx.callGenericPopup === 'function' && ctx.POPUP_TYPE) {
        const res = await ctx.callGenericPopup(promptMsg, ctx.POPUP_TYPE.INPUT, '', {
            okButton: targets.length > 0 ? '创建并添加' : '创建',
            cancelButton: '取消',
        });
        name = typeof res === 'string' ? res.trim() : '';
    } else {
        name = String(window.prompt(promptMsg) ?? '').trim();
    }

    if (!name) return;
    const res = createTagObject(name, ctx);
    if (!res?.tag) return;

    if (targets.length > 0) {
        await batchAttachTagsToCharacters([res.tag], targets);
        return;
    }

    state.filter = 'all';
    state.selectedFilterTags.clear();
    state.selectedFilterTags.add(res.tag.name);
    render();
}

async function confirmDialog(message, okText = '确认删除') {
    const ctx = getCtx();
    if (typeof ctx?.callGenericPopup === 'function' && ctx.POPUP_TYPE) {
        const res = await ctx.callGenericPopup(message, ctx.POPUP_TYPE.CONFIRM, '', {
            okButton: okText,
            cancelButton: '取消',
        });
        return Boolean(res);
    }
    return window.confirm(message);
}

function deleteTagsByIds(ids) {
    const ctx = getCtx();
    if (!ctx || !Array.isArray(ctx.tags)) return 0;
    const protectedIds = new Set();
    for (const t of ctx.tags) {
        if (t?.id && isBackupTagName(t.name)) protectedIds.add(t.id);
    }
    const idSet = new Set((ids ?? []).filter(id => id && !protectedIds.has(id)));
    if (idSet.size === 0) return 0;

    const deletedNames = new Set();
    for (const t of ctx.tags) {
        if (t?.id && idSet.has(t.id) && t.name) deletedNames.add(t.name);
    }

    for (const key of Object.keys(ctx.tagMap ?? {})) {
        if (Array.isArray(ctx.tagMap[key])) {
            ctx.tagMap[key] = ctx.tagMap[key].filter(tid => !idSet.has(tid));
        }
    }

    let removed = 0;
    for (let i = ctx.tags.length - 1; i >= 0; i--) {
        if (idSet.has(ctx.tags[i]?.id)) {
            ctx.tags.splice(i, 1);
            removed += 1;
        }
    }

    for (const id of idSet) {
        state.tagMgrSelected.delete(id);
        state.selectedTagIds.delete(id);
        if (state.tagMgrColorId === id) state.tagMgrColorId = null;
        try {
            document.querySelectorAll(`.tag[id="${CSS.escape(id)}"]`).forEach(el => el.remove());
        } catch {
            /* 忽略 */
        }
    }

    if (state.selectedFilterTags.size > 0) {
        for (const name of deletedNames) {
            state.selectedFilterTags.delete(name);
        }
    }

    const curHidden = getPref('hiddenTags');
    const nextHidden = curHidden.filter(name => !deletedNames.has(name));
    if (nextHidden.length !== curHidden.length) {
        setPref('hiddenTags', nextHidden);
    }

    ctx.saveSettingsDebounced?.();
    render();
    if (state.tagMgrOpen) renderTagManager();
    return removed;
}

function unbindTagFromAllChars(tagId) {
    const ctx = getCtx();
    if (!ctx?.tagMap || !tagId) return 0;
    let affected = 0;
    for (const key of Object.keys(ctx.tagMap)) {
        const arr = ctx.tagMap[key];
        if (Array.isArray(arr) && arr.includes(tagId)) {
            ctx.tagMap[key] = arr.filter(id => id !== tagId);
            affected += 1;
        }
    }
    ctx.saveSettingsDebounced?.();
    render();
    if (state.tagMgrOpen) renderTagManager();
    return affected;
}

async function confirmQuickDeleteTag(tagId) {
    const ctx = getCtx();
    const tag = (ctx?.tags ?? []).find(t => t?.id === tagId);
    if (!tag) return;
    if (isBackupTagName(tag.name)) {
        toast('info', '自动备份标签不可删除');
        return;
    }
    const ok = await confirmDialog(`确定删除标签「${tag.name}」吗？\n仅移除此标签及角色卡上的标记，不会删除任何角色卡。`, '删除标签');
    if (!ok) return;
    if (deleteTagsByIds([tagId]) > 0) {
        toast('success', `已删除标签「${tag.name}」`);
    }
}

/* ------------------------------------------------------------------ */
/* 多选模式控制（角色卡主区 & 左侧标签栏）与通用长按手势                  */
/* ------------------------------------------------------------------ */

function syncCharSelectionDom() {
    const els = state.els;
    if (!els) return;

    els.shelf.classList.toggle('is-char-selecting', state.charSelectMode);
    syncCharSelectBtns();

    const cards = els.grid.querySelectorAll('[data-idx]');
    for (const card of cards) {
        const av = card.dataset.avatar || '';
        const selected = state.charSelectMode && Boolean(av) && state.selectedCharAvatars.has(av);
        card.classList.toggle('is-selected', selected);
        const chk = card.querySelector('.st-sel-chk');
        if (chk) {
            const wasChecked = chk.classList.contains('is-checked');
            if (wasChecked !== selected) {
                chk.classList.toggle('is-checked', selected);
                chk.innerHTML = selected ? '<i class="fa-solid fa-check"></i>' : '';
            }
        }
    }

    renderCharBatchBar();
    renderTagBatchBar();
}

function enterCharSelectMode(initialAvatar = null) {
    state.charSelectMode = true;
    if (initialAvatar) {
        state.selectedCharAvatars.add(initialAvatar);
        state.lastSelectedCharAvatar = initialAvatar;
    }
    syncCharSelectionDom();
}

function exitCharSelectMode() {
    if (!state.charSelectMode && state.selectedCharAvatars.size === 0) return;
    state.charSelectMode = false;
    state.selectedCharAvatars.clear();
    state.lastSelectedCharAvatar = null;
    closeBatchTagModal();
    closeBatchDeleteModal();
    closeBatchLoreModal();
    syncCharSelectionDom();
}

function toggleCharSelect(avatar, { shiftKey = false } = {}) {
    if (!avatar) return;
    if (!state.charSelectMode) state.charSelectMode = true;

    if (shiftKey && state.lastSelectedCharAvatar && state.lastSelectedCharAvatar !== avatar) {
        const rows = state.lastVisibleRows.length > 0 ? state.lastVisibleRows : getVisibleRows();
        const a = rows.findIndex(r => r.ch?.avatar === state.lastSelectedCharAvatar);
        const b = rows.findIndex(r => r.ch?.avatar === avatar);
        if (a >= 0 && b >= 0) {
            const [lo, hi] = a < b ? [a, b] : [b, a];
            const willSelect = !state.selectedCharAvatars.has(avatar);
            for (let i = lo; i <= hi; i++) {
                const av = rows[i]?.ch?.avatar;
                if (!av) continue;
                if (willSelect) state.selectedCharAvatars.add(av);
                else state.selectedCharAvatars.delete(av);
            }
            state.lastSelectedCharAvatar = avatar;
            syncCharSelectionDom();
            return;
        }
    }

    if (state.selectedCharAvatars.has(avatar)) {
        state.selectedCharAvatars.delete(avatar);
    } else {
        state.selectedCharAvatars.add(avatar);
    }
    state.lastSelectedCharAvatar = avatar;
    syncCharSelectionDom();
}

function enterTagSelectMode(initialTagId = null) {
    state.tagSelectMode = true;
    state.tagBatchColorOpen = false;
    if (initialTagId) {
        state.selectedTagIds.add(initialTagId);
        state.lastSelectedTagId = initialTagId;
    }
    renderSidebar();
}

function exitTagSelectMode() {
    if (!state.tagSelectMode && state.selectedTagIds.size === 0) return;
    state.tagSelectMode = false;
    state.selectedTagIds.clear();
    state.lastSelectedTagId = null;
    state.tagBatchColorOpen = false;
    renderSidebar();
}

function toggleTagSelect(tagId, { shiftKey = false } = {}) {
    if (!tagId) return;
    if (!state.tagSelectMode) state.tagSelectMode = true;

    if (shiftKey && state.lastSelectedTagId && state.lastSelectedTagId !== tagId) {
        const tagList = getShelfSnap().tagList;
        const a = tagList.findIndex(t => t.id === state.lastSelectedTagId);
        const b = tagList.findIndex(t => t.id === tagId);
        if (a >= 0 && b >= 0) {
            const [lo, hi] = a < b ? [a, b] : [b, a];
            const willSelect = !state.selectedTagIds.has(tagId);
            for (let i = lo; i <= hi; i++) {
                if (willSelect) state.selectedTagIds.add(tagList[i].id);
                else state.selectedTagIds.delete(tagList[i].id);
            }
            state.lastSelectedTagId = tagId;
            renderSidebar();
            return;
        }
    }

    if (state.selectedTagIds.has(tagId)) {
        state.selectedTagIds.delete(tagId);
    } else {
        state.selectedTagIds.add(tagId);
    }
    state.lastSelectedTagId = tagId;
    renderSidebar();
}

function bindLongPress(container, { selector, ignoreSelector = 'button, input, a, label', onTrigger }) {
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

/* ------------------------------------------------------------------ */
/* 拖拽角色卡 / 标签（支持单选与多选批量拖动：打标 / 收藏 / 排序 / 删除）  */
/* ------------------------------------------------------------------ */

function createDragGhost(text) {
    const ghost = document.createElement('div');
    ghost.className = 'st-drag-ghost';
    ghost.textContent = text;
    document.body.appendChild(ghost);
    window.setTimeout(() => ghost.remove(), 0);
    return ghost;
}

async function batchAttachTagsToCharacters(tagObjs, chars) {
    const ctx = getCtx();
    const validTags = (tagObjs ?? []).filter(t => t?.id);
    const validChars = (chars ?? []).filter(c => c?.avatar);
    if (!ctx || validTags.length === 0 || validChars.length === 0) return;

    ctx.tagMap = ctx.tagMap || {};
    let addedPairs = 0;
    let touchedChars = 0;

    for (let i = 0; i < validChars.length; i++) {
        const av = validChars[i].avatar;
        let cur = Array.isArray(ctx.tagMap[av]) ? ctx.tagMap[av] : [];
        let next = null;
        for (let j = 0; j < validTags.length; j++) {
            const tid = validTags[j].id;
            const target = next ?? cur;
            if (target.includes(tid)) continue;
            if (!next) next = [...cur];
            next.push(tid);
            addedPairs += 1;
        }
        if (next) {
            ctx.tagMap[av] = next;
            touchedChars += 1;
        }
    }

    if (addedPairs === 0) {
        toast(
            'info',
            validChars.length === 1 && validTags.length === 1
                ? `「${validChars[0].name}」已有标签「${validTags[0].name}」`
                : '选中的角色卡均已拥有这些标签',
        );
        return;
    }

    ctx.saveSettingsDebounced?.();
    if (validChars.length === 1 && validTags.length === 1) {
        toast('success', `已为「${validChars[0].name}」添加标签「${validTags[0].name}」`);
    } else if (validTags.length === 1) {
        toast('success', `已为 ${touchedChars} 张角色卡添加标签「${validTags[0].name}」`);
    } else {
        toast('success', `已为 ${touchedChars} 张角色卡批量添加 ${validTags.length} 个标签`);
    }
    render();
    if (state.tagMgrOpen) renderTagManager();
}

function batchRemoveTagFromCharacters(tagObj, chars) {
    const ctx = getCtx();
    if (!ctx?.tagMap || !tagObj?.id) return 0;
    const validChars = (chars ?? []).filter(c => c?.avatar);
    let removed = 0;
    for (const ch of validChars) {
        const cur = ctx.tagMap[ch.avatar];
        if (Array.isArray(cur) && cur.includes(tagObj.id)) {
            ctx.tagMap[ch.avatar] = cur.filter(id => id !== tagObj.id);
            removed += 1;
        }
    }
    if (removed > 0) {
        ctx.saveSettingsDebounced?.();
        toast('success', `已将 ${removed} 张角色卡移出标签「${tagObj.name}」`);
        render();
        if (state.tagMgrOpen) renderTagManager();
    } else {
        toast('info', '选中的角色卡均不在此标签中');
    }
    return removed;
}

async function batchSetFavoriteCharacters(chars, favValue = true) {
    const ctx = getCtx();
    const validChars = (chars ?? []).filter(c => c?.avatar);
    if (!ctx || validChars.length === 0) return;

    const todo = validChars.filter(ch => isFav(ch) !== Boolean(favValue));
    if (todo.length === 0) {
        toast('info', favValue ? '选中的角色卡均已在收藏夹中' : '选中的角色卡均未收藏');
        return;
    }

    let okCount = 0;
    const headers = typeof ctx.getRequestHeaders === 'function'
        ? ctx.getRequestHeaders()
        : { 'Content-Type': 'application/json' };

    let cursor = 0;
    const workers = Math.min(4, todo.length);
    await Promise.all(
        Array.from({ length: workers }, async () => {
            while (cursor < todo.length) {
                const ch = todo[cursor++];
                try {
                    const res = await fetch('/api/characters/merge-attributes', {
                        method: 'POST',
                        headers,
                        body: JSON.stringify({
                            avatar: ch.avatar,
                            fav: Boolean(favValue),
                            data: { extensions: { fav: Boolean(favValue) } },
                        }),
                    });
                    if (!res.ok) continue;
                    ch.fav = Boolean(favValue);
                    if (ch.data?.extensions) ch.data.extensions.fav = Boolean(favValue);
                    okCount += 1;
                } catch {
                    /* 忽略单项失败 */
                }
            }
        }),
    );

    if (okCount > 0) {
        toast(
            'success',
            okCount === 1 && validChars.length === 1
                ? favValue
                    ? `已将「${todo[0].name}」加入收藏`
                    : `已取消收藏「${todo[0].name}」`
                : favValue
                  ? `已将 ${okCount} 张角色卡加入收藏`
                  : `已取消收藏 ${okCount} 张角色卡`,
        );
        render();
    } else {
        toast('error', favValue ? '批量加入收藏失败' : '批量取消收藏失败');
    }
}

function batchSetTagsColor(tagIds, color) {
    const ctx = getCtx();
    if (!ctx || !Array.isArray(ctx.tags)) return 0;
    const idSet = new Set((tagIds ?? []).filter(Boolean));
    let changed = 0;
    for (const t of ctx.tags) {
        if (t?.id && idSet.has(t.id)) {
            t.color = String(color ?? '').trim();
            changed += 1;
        }
    }
    if (changed > 0) {
        ctx.saveSettingsDebounced?.();
        render();
        if (state.tagMgrOpen) renderTagManager();
    }
    return changed;
}

function batchUnbindTagsFromAllChars(tagIds) {
    const ctx = getCtx();
    if (!ctx?.tagMap) return 0;
    const idSet = new Set((tagIds ?? []).filter(Boolean));
    if (idSet.size === 0) return 0;
    let affected = 0;
    for (const key of Object.keys(ctx.tagMap)) {
        const arr = ctx.tagMap[key];
        if (!Array.isArray(arr)) continue;
        const next = arr.filter(id => !idSet.has(id));
        if (next.length !== arr.length) {
            ctx.tagMap[key] = next;
            affected += 1;
        }
    }
    ctx.saveSettingsDebounced?.();
    render();
    if (state.tagMgrOpen) renderTagManager();
    return affected;
}

async function batchMergeTags(tagIds) {
    const ctx = getCtx();
    if (!ctx || !Array.isArray(ctx.tags)) return;
    const tags = ctx.tags.filter(t => t?.id && tagIds.includes(t.id));
    if (tags.length < 2) return;

    const defaultName = tags[0].name;
    let targetName = '';
    const promptMsg = `将选中的 ${tags.length} 个标签合并为一个标签，请输入合并后的名称：`;
    if (typeof ctx.callGenericPopup === 'function' && ctx.POPUP_TYPE) {
        const res = await ctx.callGenericPopup(promptMsg, ctx.POPUP_TYPE.INPUT, defaultName, {
            okButton: '确认合并',
            cancelButton: '取消',
        });
        targetName = typeof res === 'string' ? res.trim() : '';
    } else {
        targetName = String(window.prompt(promptMsg, defaultName) ?? '').trim();
    }
    if (!targetName) return;

    let targetTag = ctx.tags.find(t => t?.name?.toLowerCase() === targetName.toLowerCase());
    if (!targetTag) {
        targetTag = tags[0];
        targetTag.name = targetName;
    }

    const sourceIds = new Set(tags.map(t => t.id).filter(id => id !== targetTag.id));
    ctx.tagMap = ctx.tagMap || {};
    for (const key of Object.keys(ctx.tagMap)) {
        const arr = ctx.tagMap[key];
        if (!Array.isArray(arr)) continue;
        const hadSource = arr.some(id => sourceIds.has(id));
        if (!hadSource) continue;
        const next = arr.filter(id => !sourceIds.has(id));
        if (!next.includes(targetTag.id)) next.push(targetTag.id);
        ctx.tagMap[key] = next;
    }

    for (let i = ctx.tags.length - 1; i >= 0; i--) {
        if (sourceIds.has(ctx.tags[i]?.id)) ctx.tags.splice(i, 1);
    }

    state.selectedTagIds.clear();
    state.selectedTagIds.add(targetTag.id);
    if (state.selectedFilterTags.size > 0) {
        let hit = false;
        for (const t of tags) {
            if (state.selectedFilterTags.delete(t.name)) hit = true;
        }
        if (hit) state.selectedFilterTags.add(targetTag.name);
    }

    const curHidden = getPref('hiddenTags');
    const mergedNames = new Set(tags.map(t => t.name));
    if (curHidden.some(n => mergedNames.has(n))) {
        const nextHidden = curHidden.filter(n => !mergedNames.has(n));
        if (curHidden.includes(targetTag.name) && !nextHidden.includes(targetTag.name)) {
            nextHidden.push(targetTag.name);
        }
        setPref('hiddenTags', nextHidden);
    }

    ctx.saveSettingsDebounced?.();
    toast('success', `已将 ${tags.length} 个标签合并为「${targetTag.name}」`);
    render();
    if (state.tagMgrOpen) renderTagManager();
}

function reorderShelfTags(draggedIds, targetTagId, position = 'before') {
    const ctx = getCtx();
    if (!ctx || !Array.isArray(ctx.tags)) return false;
    const dragSet = new Set((draggedIds ?? []).filter(Boolean));
    if (dragSet.size === 0 || !targetTagId || dragSet.has(targetTagId)) return false;

    const ordered = collectShelfTags(getCharacters(), ctx).map(t => t.id);
    const moving = ordered.filter(id => dragSet.has(id));
    if (moving.length === 0) return false;
    const rest = ordered.filter(id => !dragSet.has(id));
    const idx = rest.indexOf(targetTagId);
    if (idx < 0) return false;
    rest.splice(position === 'after' ? idx + 1 : idx, 0, ...moving);

    const rankMap = new Map(rest.map((id, i) => [id, i + 1]));
    for (const t of ctx.tags) {
        if (t?.id && rankMap.has(t.id)) {
            t.sort_order = rankMap.get(t.id);
        }
    }
    ctx.saveSettingsDebounced?.();
    renderSidebar();
    return true;
}

function clearCardDragState() {
    const had = state.draggingCharAvatars.length > 0;
    state.draggingCharAvatars = [];
    document.body.classList.remove('st-dragging-card');
    state.els?.shelf?.querySelectorAll('.is-dragging').forEach(el => el.classList.remove('is-dragging'));
    state.els?.shelf?.querySelectorAll('.is-drop-over').forEach(el => el.classList.remove('is-drop-over'));
    if (had) {
        renderSidebar();
        renderCharBatchBar();
    }
}

function clearTagDragState() {
    const had = state.draggingTagIds.length > 0;
    state.draggingTagIds = [];
    document.body.classList.remove('st-dragging-tag');
    state.els?.shelf
        ?.querySelectorAll('.is-dragging, .is-drop-over, .is-drop-before, .is-drop-after, .is-tag-drop-target')
        .forEach(el =>
            el.classList.remove('is-dragging', 'is-drop-over', 'is-drop-before', 'is-drop-after', 'is-tag-drop-target'),
        );
    if (had) renderTagBatchBar();
}

/* ------------------------------------------------------------------ */
/* 角色卡批量打标签 / 移标签居中弹窗（#st-batch-tag-modal）               */
/* ------------------------------------------------------------------ */

function openBatchTagModal() {
    const chars = getSelectedCharacters();
    if (chars.length === 0) return;
    if (!state.batchTagEl) buildBatchTagModalDom();
    state.batchTagOpen = true;
    state.batchTagQuery = '';
    state.batchTagChanges.clear();
    const searchIn = state.batchTagEl.querySelector('.st-bt-search');
    if (searchIn) searchIn.value = '';
    state.batchTagEl.classList.add('is-open');
    state.batchTagEl.setAttribute('aria-hidden', 'false');
    renderBatchTagModal();
}

function closeBatchTagModal() {
    if (!state.batchTagEl) return;
    state.batchTagOpen = false;
    state.batchTagChanges.clear();
    state.batchTagEl.classList.remove('is-open');
    state.batchTagEl.setAttribute('aria-hidden', 'true');
}

function computeTagCoverage(tagId, chars, ctx) {
    let count = 0;
    for (const ch of chars) {
        const mapped = ctx?.tagMap?.[ch.avatar];
        if (Array.isArray(mapped) && mapped.includes(tagId)) count += 1;
    }
    if (count === 0) return { state: 'none', count };
    if (count === chars.length) return { state: 'all', count };
    return { state: 'partial', count };
}

function renderBatchTagModal() {
    const root = state.batchTagEl;
    if (!root || !state.batchTagOpen) return;

    const ctx = getCtx();
    const snap = getShelfSnap();
    const chars = getSelectedCharacters(snap);
    const allTags = snap.tagList;
    const q = state.batchTagQuery.trim().toLowerCase();
    const filtered = q ? allTags.filter(t => t.name.toLowerCase().includes(q)) : allTags;

    const tagHitCounts = new Map();
    const tagMap = ctx?.tagMap;
    if (tagMap && typeof tagMap === 'object') {
        for (let i = 0; i < chars.length; i++) {
            const mapped = tagMap[chars[i].avatar];
            if (!Array.isArray(mapped)) continue;
            for (let j = 0; j < mapped.length; j++) {
                const tid = mapped[j];
                tagHitCounts.set(tid, (tagHitCounts.get(tid) ?? 0) + 1);
            }
        }
    }

    const sub = root.querySelector('.st-bt-sub');
    if (sub) sub.textContent = `已选 ${chars.length} 张角色卡`;

    const applyBtn = root.querySelector('[data-bt="apply"]');
    if (applyBtn) {
        const n = state.batchTagChanges.size;
        applyBtn.disabled = n === 0;
        applyBtn.textContent = n > 0 ? `应用更改（${n} 项）` : '应用更改';
    }

    const listEl = root.querySelector('.st-bt-list');
    if (!listEl) return;

    if (filtered.length === 0) {
        listEl.innerHTML = `<div class="st-tm-empty">${
            allTags.length === 0 ? '还没有标签，在上方新建并自动勾选。' : '没有匹配的标签。'
        }</div>`;
        return;
    }

    listEl.innerHTML = filtered
        .map(tag => {
            const cnt = tagHitCounts.get(tag.id) ?? 0;
            const covState = cnt === 0 ? 'none' : cnt === chars.length ? 'all' : 'partial';
            const change = state.batchTagChanges.get(tag.id) || null;
            const effective = change === 'add' ? 'all' : change === 'remove' ? 'none' : covState;
            const badge =
                change === 'add'
                    ? `<span class="st-bt-diff is-add">+ 批量添加</span>`
                    : change === 'remove'
                      ? `<span class="st-bt-diff is-rm">- 批量移除</span>`
                      : covState === 'partial'
                        ? `<span class="st-bt-diff is-mix">${cnt}/${chars.length} 已有</span>`
                        : covState === 'all'
                          ? `<span class="st-bt-diff is-done">全部已有</span>`
                          : '';

            return `
                <button type="button" class="st-bt-row${effective === 'all' ? ' is-all' : effective === 'partial' ? ' is-partial' : ''}" data-bt-tag="${esc(tag.id)}">
                    <span class="st-bt-box">
                        ${
                            effective === 'all'
                                ? '<i class="fa-solid fa-check"></i>'
                                : effective === 'partial'
                                  ? '<i class="fa-solid fa-minus"></i>'
                                  : ''
                        }
                    </span>
                    <span class="st-tag-dot"${tag.color ? ` style="background:${esc(tag.color)}"` : ''}></span>
                    <span class="st-bt-name">${esc(tag.name)}</span>
                    ${badge}
                </button>`;
        })
        .join('');
}

function buildBatchTagModalDom() {
    document.getElementById(BATCH_TAG_ID)?.remove();
    const root = document.createElement('div');
    root.id = BATCH_TAG_ID;
    root.className = 'st-shell-root';
    root.setAttribute('aria-hidden', 'true');
    root.innerHTML = `
        <div class="st-bt-card" role="dialog" aria-label="批量管理角色卡标签">
            <header class="st-tm-head">
                <div class="st-tm-title-wrap">
                    <i class="fa-solid fa-tags"></i>
                    <h3>批量设置标签</h3>
                    <span class="st-tm-total st-bt-sub">已选 0 张</span>
                </div>
                <button type="button" class="st-icon-btn" data-bt="close" title="关闭"><i class="fa-solid fa-xmark"></i></button>
            </header>
            <div class="st-tm-toolbar">
                <div class="st-tm-create-row">
                    <input type="text" class="st-tm-new-in st-bt-new-in" placeholder="输入新标签名，按回车创建…" autocomplete="off" spellcheck="false">
                    <button type="button" class="st-btn st-btn-primary st-btn-xs" data-bt="create">
                        <i class="fa-solid fa-plus"></i> 新建
                    </button>
                </div>
                <input type="search" class="st-tm-search st-bt-search" placeholder="筛选已有标签…" autocomplete="off" spellcheck="false">
            </div>
            <div class="st-bt-list"></div>
            <footer class="st-tm-foot">
                <span class="st-tm-foot-hint">点击标签切换添加或移除</span>
                <div class="st-bt-foot-ops">
                    <button type="button" class="st-btn st-btn-ghost" data-bt="close">取消</button>
                    <button type="button" class="st-btn st-btn-primary" data-bt="apply" disabled>应用更改</button>
                </div>
            </footer>
        </div>`;

    document.body.appendChild(root);
    state.batchTagEl = root;

    const newIn = root.querySelector('.st-bt-new-in');
    const createAndCheck = () => {
        const val = String(newIn?.value ?? '').trim();
        if (!val) return;
        const res = createTagObject(val);
        if (res?.tag) {
            newIn.value = '';
            state.batchTagChanges.set(res.tag.id, 'add');
            renderSidebar();
            renderBatchTagModal();
        }
    };
    newIn?.addEventListener('keydown', e => {
        if (e.key === 'Enter') {
            e.preventDefault();
            createAndCheck();
        }
    });

    const searchIn = root.querySelector('.st-bt-search');
    searchIn?.addEventListener('input', () => {
        state.batchTagQuery = searchIn.value;
        renderBatchTagModal();
    });

    root.addEventListener('click', async event => {
        if (event.target === root) return closeBatchTagModal();
        const act = event.target.closest('[data-bt]')?.dataset.bt;
        if (act === 'close') return closeBatchTagModal();
        if (act === 'create') return createAndCheck();
        if (act === 'apply') {
            const ctx = getCtx();
            const chars = getSelectedCharacters();
            if (!ctx || chars.length === 0) return closeBatchTagModal();
            ctx.tagMap = ctx.tagMap || {};
            let addOps = 0;
            let rmOps = 0;
            for (const [tagId, mode] of state.batchTagChanges.entries()) {
                for (const ch of chars) {
                    const cur = Array.isArray(ctx.tagMap[ch.avatar]) ? ctx.tagMap[ch.avatar] : [];
                    if (mode === 'add') {
                        if (!cur.includes(tagId)) {
                            ctx.tagMap[ch.avatar] = [...cur, tagId];
                            addOps += 1;
                        }
                    } else if (mode === 'remove') {
                        if (cur.includes(tagId)) {
                            ctx.tagMap[ch.avatar] = cur.filter(id => id !== tagId);
                            rmOps += 1;
                        }
                    }
                }
            }
            ctx.saveSettingsDebounced?.();
            closeBatchTagModal();
            const parts = [];
            if (addOps > 0) parts.push(`添加 ${addOps} 项`);
            if (rmOps > 0) parts.push(`移除 ${rmOps} 项`);
            toast('success', parts.length > 0 ? `标签已更新（${parts.join('，')}）` : '标签无变更');
            render();
            if (state.tagMgrOpen) renderTagManager();
            return;
        }

        const tagRow = event.target.closest('[data-bt-tag]');
        if (tagRow) {
            const tid = tagRow.dataset.btTag;
            const chars = getSelectedCharacters();
            const cov = computeTagCoverage(tid, chars, getCtx());
            const cur = state.batchTagChanges.get(tid) || null;
            if (cur === 'add') {
                if (cov.state === 'none') state.batchTagChanges.delete(tid);
                else state.batchTagChanges.set(tid, 'remove');
            } else if (cur === 'remove') {
                if (cov.state === 'all') state.batchTagChanges.delete(tid);
                else state.batchTagChanges.set(tid, 'add');
            } else {
                if (cov.state === 'all') state.batchTagChanges.set(tid, 'remove');
                else state.batchTagChanges.set(tid, 'add');
            }
            renderBatchTagModal();
        }
    });
}

/* ------------------------------------------------------------------ */
/* 角色卡批量安全删除确认弹窗（#st-batch-del-modal）                      */
/* ------------------------------------------------------------------ */

function getCharFileBase(ch) {
    return String(ch?.avatar ?? '').replace(/\.[^.]+$/, '');
}

async function openBatchDeleteModal(avatars) {
    const uniqueAvatars = [...new Set((avatars ?? []).filter(Boolean))];
    if (uniqueAvatars.length === 0) return;
    if (!state.batchDelEl) buildBatchDeleteModalDom();

    state.batchDelAvatars = uniqueAvatars;
    state.batchDelOpen = true;
    state.batchDelBusy = false;
    state.batchDelWorlds = [];

    const allChars = getCharacters();
    const delSet = new Set(uniqueAvatars);
    const targetChars = allChars.filter(c => c?.avatar && delSet.has(c.avatar));
    if (targetChars.length === 0) return;

    let wiMod = null;
    try {
        wiMod = await import('/scripts/world-info.js');
    } catch {
        wiMod = null;
    }

    const allWorldNames = Array.isArray(wiMod?.world_names) ? wiMod.world_names : [];
    const validWorldSet = allWorldNames.length > 0 ? new Set(allWorldNames) : null;
    const charLore = Array.isArray(wiMod?.world_info?.charLore) ? wiMod.world_info.charLore : [];
    const charLoreByBase = new Map();
    for (const entry of charLore) {
        if (entry?.name && Array.isArray(entry.extraBooks) && entry.extraBooks.length > 0) {
            charLoreByBase.set(entry.name, entry.extraBooks);
        }
    }

    const seenW = new Set();
    const targetWorlds = [];

    for (const ch of targetChars) {
        const primary = String(ch?.data?.extensions?.world ?? '').trim();
        if (primary && !seenW.has(primary) && (!validWorldSet || validWorldSet.has(primary))) {
            seenW.add(primary);
            targetWorlds.push(primary);
        }
        const base = getCharFileBase(ch);
        const aux = charLoreByBase.get(base);
        if (aux) {
            for (const rawW of aux) {
                const w = String(rawW ?? '').trim();
                if (w && !seenW.has(w) && (!validWorldSet || validWorldSet.has(w))) {
                    seenW.add(w);
                    targetWorlds.push(w);
                }
            }
        }
    }

    const sharedMap = new Map();
    if (seenW.size > 0) {
        for (let i = 0; i < allChars.length; i++) {
            const other = allChars[i];
            if (!other?.avatar || delSet.has(other.avatar)) continue;
            const otherLabel = other.name || other.avatar;
            const primary = String(other?.data?.extensions?.world ?? '').trim();
            if (primary && seenW.has(primary)) {
                if (!sharedMap.has(primary)) sharedMap.set(primary, []);
                sharedMap.get(primary).push(otherLabel);
            }
            const ob = getCharFileBase(other);
            const aux = charLoreByBase.get(ob);
            if (aux) {
                for (let j = 0; j < aux.length; j++) {
                    const aw = String(aux[j] ?? '').trim();
                    if (!aw || aw === primary || !seenW.has(aw)) continue;
                    if (!sharedMap.has(aw)) sharedMap.set(aw, []);
                    sharedMap.get(aw).push(otherLabel);
                }
            }
        }
    }

    const worldItems = targetWorlds.map(w => ({ name: w, sharedWith: sharedMap.get(w) ?? [] }));

    state.batchDelWorlds = worldItems;
    state.batchDelEl.classList.add('is-open');
    state.batchDelEl.setAttribute('aria-hidden', 'false');
    renderBatchDeleteModal();
}

function closeBatchDeleteModal() {
    if (!state.batchDelEl || state.batchDelBusy) return;
    state.batchDelOpen = false;
    state.batchDelAvatars = [];
    state.batchDelWorlds = [];
    state.batchDelEl.classList.remove('is-open');
    state.batchDelEl.setAttribute('aria-hidden', 'true');
}

function renderBatchDeleteModal() {
    const root = state.batchDelEl;
    if (!root || !state.batchDelOpen) return;

    const delSet = new Set(state.batchDelAvatars);
    const targets = getCharacters().filter(c => c?.avatar && delSet.has(c.avatar));
    const previewNames = targets.slice(0, 8).map(c => c.name || c.avatar);
    const moreCount = Math.max(0, targets.length - previewNames.length);
    const exclusiveWorlds = state.batchDelWorlds.filter(w => w.sharedWith.length === 0);

    root.innerHTML = `
        <div class="st-bd-card" role="alertdialog" aria-label="批量删除角色卡">
            <div class="st-del-head">
                <span class="st-del-ico"><i class="fa-solid fa-triangle-exclamation"></i></span>
                <div class="st-del-head-txt">
                    <h4>确认批量删除 ${targets.length} 张角色卡？</h4>
                    <p>此操作不可撤销。默认仅删除角色卡，<strong>聊天记录</strong>与<strong>关联世界书</strong>可按需勾选。</p>
                </div>
            </div>

            <div class="st-bd-preview">
                ${previewNames.map(n => `<span class="st-bd-pill">${esc(n)}</span>`).join('')}
                ${moreCount > 0 ? `<span class="st-bd-pill is-more">+ 其余 ${moreCount} 张</span>` : ''}
            </div>

            <div class="st-del-opts">
                <div class="st-del-group">
                    <div class="st-del-group-head">
                        <span><i class="fa-regular fa-comments"></i> 聊天记录</span>
                        <em>可选</em>
                    </div>
                    <label class="st-del-opt">
                        <input type="checkbox" name="bdel-chats">
                        <div>
                            <span class="st-del-opt-t">同步删除这 ${targets.length} 个角色的全部聊天记录</span>
                            <span class="st-del-opt-s">不勾选则保留聊天记录</span>
                        </div>
                    </label>
                </div>

                <div class="st-del-group">
                    <div class="st-del-group-head">
                        <span><i class="fa-solid fa-book-atlas"></i> 关联世界书（${state.batchDelWorlds.length} 本）</span>
                        ${
                            exclusiveWorlds.length > 0
                                ? `<button type="button" class="st-bd-sel-exc" data-bd="select-exclusive">全选未共用 (${exclusiveWorlds.length})</button>`
                                : state.batchDelWorlds.length > 0
                                  ? `<em>均与其他角色共用</em>`
                                  : `<em>无关联世界书</em>`
                        }
                    </div>
                    ${
                        state.batchDelWorlds.length > 0
                            ? `<div class="st-bd-world-list">
                                   ${state.batchDelWorlds
                                       .map(
                                           w => `
                                       <label class="st-del-opt">
                                           <input type="checkbox" name="bdel-world" value="${esc(w.name)}" data-exclusive="${w.sharedWith.length === 0 ? '1' : '0'}">
                                           <div>
                                               <span class="st-del-opt-t">同步删除世界书「${esc(w.name)}」</span>
                                               ${
                                                   w.sharedWith.length > 0
                                                       ? `<span class="st-del-opt-warn"><i class="fa-solid fa-circle-exclamation"></i> 另有 ${w.sharedWith.length} 张角色卡（${esc(w.sharedWith.slice(0, 2).join('、'))}${w.sharedWith.length > 2 ? ' 等' : ''}）也在使用</span>`
                                                       : `<span class="st-del-opt-s">仅所选角色使用 · 不勾选则保留</span>`
                                               }
                                           </div>
                                       </label>`,
                                       )
                                       .join('')}
                               </div>`
                            : `<div class="st-del-note">所选角色卡未绑定独立世界书。</div>`
                    }
                </div>
            </div>

            <div class="st-del-acts">
                <span class="st-bd-progress"></span>
                <button type="button" class="st-btn st-btn-ghost" data-bd="cancel">取消</button>
                <button type="button" class="st-btn st-btn-danger" data-bd="confirm">
                    <i class="fa-solid fa-trash-can"></i> 确认删除 ${targets.length} 张角色卡
                </button>
            </div>
        </div>`;
}

async function executeBatchDeleteCharacters() {
    const root = state.batchDelEl;
    if (!root || state.batchDelBusy) return;

    const avatars = [...state.batchDelAvatars];
    if (avatars.length === 0) return closeBatchDeleteModal();

    const deleteChats = Boolean(root.querySelector('input[name="bdel-chats"]')?.checked);
    const worldsToDelete = [...root.querySelectorAll('input[name="bdel-world"]:checked')]
        .map(el => el.value)
        .filter(Boolean);

    state.batchDelBusy = true;
    const confirmBtn = root.querySelector('[data-bd="confirm"]');
    const cancelBtn = root.querySelector('[data-bd="cancel"]');
    const progressEl = root.querySelector('.st-bd-progress');
    if (confirmBtn) confirmBtn.disabled = true;
    if (cancelBtn) cancelBtn.disabled = true;

    let deletedCount = 0;
    let failedCount = 0;
    const deletedWorlds = [];

    try {
        const { deleted, failed } = await deleteCharactersSilently(avatars, {
            deleteChats,
            onProgress: (i, total) => {
                if (progressEl) progressEl.textContent = `正在删除角色 ${i + 1} / ${total}…`;
            },
        });
        deletedCount = deleted.length;
        failedCount = failed.length;
        for (const av of deleted) {
            state.selectedCharAvatars.delete(av);
        }
        if (failed.length > 0) {
            log('批量删除部分失败:', failed);
        }

        if (worldsToDelete.length > 0) {
            try {
                const result = await deleteWorldBooksSilentlyLazy(worldsToDelete, {
                    onProgress: (i, total) => {
                        if (progressEl) progressEl.textContent = `正在清理世界书 ${i + 1} / ${total}…`;
                    },
                });
                deletedWorlds.push(...result.deleted);
                if (result.failed.length > 0) log('删除世界书部分失败:', result.failed);
                if (result.syncError) log('删除世界书后同步失败:', result.syncError);
            } catch (err) {
                log('删除世界书异常:', err);
            }
        }

        const msgParts = [`已删除 ${deletedCount} 张角色卡`];
        if (deleteChats) msgParts.push('已删聊天记录');
        if (deletedWorlds.length > 0) msgParts.push(`已删 ${deletedWorlds.length} 本世界书`);
        if (failedCount > 0) msgParts.push(`${failedCount} 张失败`);
        toast(failedCount > 0 ? 'warning' : 'success', msgParts.join(' · '));
    } catch (err) {
        toast('error', `批量删除失败：${err.message}`);
    } finally {
        state.batchDelBusy = false;
        closeBatchDeleteModal();
        if (state.selectedCharAvatars.size === 0) state.charSelectMode = false;
        render();
    }
}

function buildBatchDeleteModalDom() {
    document.getElementById(BATCH_DEL_ID)?.remove();
    const root = document.createElement('div');
    root.id = BATCH_DEL_ID;
    root.className = 'st-shell-root';
    root.setAttribute('aria-hidden', 'true');
    document.body.appendChild(root);
    state.batchDelEl = root;

    root.addEventListener('click', event => {
        if (event.target === root) return closeBatchDeleteModal();
        const act = event.target.closest('[data-bd]')?.dataset.bd;
        if (act === 'cancel') return closeBatchDeleteModal();
        if (act === 'confirm') return void executeBatchDeleteCharacters();
        if (act === 'select-exclusive') {
            const boxes = [...root.querySelectorAll('input[name="bdel-world"][data-exclusive="1"]')];
            const allChecked = boxes.length > 0 && boxes.every(b => b.checked);
            for (const b of boxes) b.checked = !allChecked;
        }
    });
}

/* ------------------------------------------------------------------ */
/* 一键绑定内嵌世界书（仅处理未绑定世界书的角色卡，不校验不覆盖原绑定）   */
/* ------------------------------------------------------------------ */

function getEmbeddedBookInfo(ch) {
    const book = ch?.data?.character_book ?? ch?.character_book;
    if (!book || typeof book !== 'object' || !book.entries) return null;
    const entryCount = Array.isArray(book.entries)
        ? book.entries.length
        : typeof book.entries === 'object'
          ? Object.keys(book.entries).length
          : 0;
    if (entryCount <= 0) return null;
    const rawName = String(book.name ?? '').trim();
    return { book, entryCount, rawName };
}

function getAuxBoundCharBases(wiMod, existingWorldSet = null) {
    const set = new Set();
    const list = wiMod?.world_info?.charLore;
    if (!Array.isArray(list)) return set;
    for (const entry of list) {
        if (!entry?.name || !Array.isArray(entry.extraBooks)) continue;
        const hasValidAux = entry.extraBooks.some(b => {
            const name = String(b ?? '').trim();
            if (!name) return false;
            return existingWorldSet ? existingWorldSet.has(name) : true;
        });
        if (hasValidAux) set.add(String(entry.name));
    }
    return set;
}

/**
 * 判定角色卡当前世界书绑定状态：
 * - 'bound'：已绑定真实存在的世界书（或书库未加载时任意非空绑定）——严格跳过，绝不校验内容、绝不覆盖
 * - 'dangling'：原绑定名称对应的世界书已从书库删除（界面已显示为未绑定）
 * - 'unbound'：完全未绑定
 */
function classifyCharWorldBinding(ch, auxBoundBases, existingWorldSet) {
    const primary = String(ch?.data?.extensions?.world ?? '').trim();
    if (primary !== '') {
        if (!existingWorldSet || existingWorldSet.has(primary)) {
            return { status: 'bound', primary };
        }
        return { status: 'dangling', primary };
    }
    const base = String(ch?.avatar ?? '').replace(/\.[^.]+$/, '');
    if (base && auxBoundBases.has(base)) {
        return { status: 'bound', primary: '' };
    }
    return { status: 'unbound', primary: '' };
}

async function fetchFullCharacterData(avatar, headers) {
    try {
        const res = await fetch('/api/characters/get', {
            method: 'POST',
            headers,
            body: JSON.stringify({ avatar_url: avatar }),
        });
        if (!res.ok) return null;
        return await res.json();
    } catch {
        return null;
    }
}

function pickFreeEmbeddedBookName(baseName, usedLowerSet) {
    const clean = String(baseName ?? '').trim() || '内嵌世界书';
    if (!usedLowerSet.has(clean.toLowerCase())) {
        usedLowerSet.add(clean.toLowerCase());
        return { targetName: clean, renamed: false };
    }
    const stripped = clean.replace(/\s*\(\d+\)$/, '') || clean;
    for (let i = 1; i < 100000; i++) {
        const candidate = `${stripped} (${i})`;
        if (!usedLowerSet.has(candidate.toLowerCase())) {
            usedLowerSet.add(candidate.toLowerCase());
            return { targetName: candidate, renamed: true };
        }
    }
    const fallback = `${stripped} (${Date.now()})`;
    usedLowerSet.add(fallback.toLowerCase());
    return { targetName: fallback, renamed: true };
}

function hasActiveShelfFilter() {
    return (
        state.filter !== 'all' ||
        state.onlyFav ||
        state.selectedFilterTags.size > 0 ||
        Boolean(state.query.trim())
    );
}

function renderBatchLoreScanningView(done, total) {
    const root = state.batchLoreEl;
    if (!root || !state.batchLoreOpen) return;
    const pct = total > 0 ? Math.min(100, Math.round((done / total) * 100)) : 0;
    const existingProg = root.querySelector('.st-bl-scan-num');
    const existingFill = root.querySelector('.st-bl-prog-fill');
    if (existingProg && existingFill) {
        existingProg.textContent = `${done} / ${total}`;
        existingFill.style.width = `${pct}%`;
        return;
    }
    root.innerHTML = `
        <div class="st-bl-card" role="dialog" aria-label="绑定内嵌世界书">
            <header class="st-tm-head">
                <div class="st-tm-title-wrap">
                    <i class="fa-solid fa-book-bookmark"></i>
                    <h3>绑定内嵌世界书</h3>
                </div>
                <button type="button" class="st-icon-btn" data-bl="cancel" title="取消">
                    <i class="fa-solid fa-xmark"></i>
                </button>
            </header>
            <div class="st-bl-loading is-scanning">
                <div class="st-bl-prog-row">
                    <span><i class="fa-solid fa-spinner fa-spin"></i> 正在扫描内嵌世界书…</span>
                    <span class="st-bl-scan-num">${done} / ${total}</span>
                </div>
                <div class="st-bl-prog-track"><span class="st-bl-prog-fill" style="width:${pct}%"></span></div>
            </div>
            <footer class="st-tm-foot">
                <button type="button" class="st-btn st-btn-ghost" data-bl="cancel">取消</button>
            </footer>
        </div>`;
}

async function scanBatchLoreCandidates(scope) {
    const seq = ++state.batchLoreScanSeq;
    state.batchLoreScanning = true;
    state.batchLoreBookCache.clear();

    let wiMod = null;
    let existingWorldSet = null;
    try {
        wiMod = await import('/scripts/world-info.js');
        await wiMod.updateWorldInfoList?.();
        if (Array.isArray(wiMod.world_names)) {
            existingWorldSet = new Set(wiMod.world_names.map(n => String(n ?? '')));
        }
    } catch {
        wiMod = null;
        existingWorldSet = null;
    }
    if (seq !== state.batchLoreScanSeq || !state.batchLoreOpen) return;

    const usedLowerSet = new Set(
        (Array.isArray(wiMod?.world_names) ? wiMod.world_names : [])
            .map(n => String(n ?? '').trim().toLowerCase())
            .filter(Boolean),
    );
    const auxBoundBases = getAuxBoundCharBases(wiMod, existingWorldSet);

    const allChars = getCharacters();
    let pool = allChars;
    if (scope === 'selected' && state.batchLoreSourceAvatars instanceof Set) {
        pool = allChars.filter(c => c?.avatar && state.batchLoreSourceAvatars.has(c.avatar));
    } else if (scope === 'visible') {
        const visSet = new Set(state.lastVisibleAvatars);
        pool = allChars.filter(c => c?.avatar && visSet.has(c.avatar));
    }

    const candidates = [];
    let skippedBound = 0;

    for (let i = 0; i < pool.length; i++) {
        const ch = pool[i];
        if (!ch?.avatar) continue;
        const bindState = classifyCharWorldBinding(ch, auxBoundBases, existingWorldSet);
        if (bindState.status === 'bound') {
            skippedBound += 1;
            continue;
        }
        candidates.push({
            ch,
            danglingWorld: bindState.status === 'dangling' ? bindState.primary : '',
        });
    }

    // 筛选出仍为浅拷贝（TauriTavern / ST 延迟加载）的候选卡，按并发池拉取完整数据以读取 character_book
    const needHydrate = candidates.filter(c => Boolean(c.ch.shallow));
    const hydratedBooks = new Map(); // avatar -> { book, entryCount, rawName } | null

    if (needHydrate.length > 0) {
        const ctx = getCtx();
        const headers =
            typeof ctx?.getRequestHeaders === 'function'
                ? ctx.getRequestHeaders()
                : { 'Content-Type': 'application/json' };
        let done = 0;
        let cursor = 0;
        let lastDraw = 0;
        renderBatchLoreScanningView(0, needHydrate.length);

        const CONCURRENCY = 6;
        const worker = async () => {
            while (cursor < needHydrate.length) {
                if (seq !== state.batchLoreScanSeq || !state.batchLoreOpen) return;
                const entry = needHydrate[cursor++];
                const full = await fetchFullCharacterData(entry.ch.avatar, headers);
                if (seq !== state.batchLoreScanSeq || !state.batchLoreOpen) return;
                const info = full ? getEmbeddedBookInfo(full) : null;
                hydratedBooks.set(entry.ch.avatar, info);
                done += 1;
                const now = performance.now();
                if (done === needHydrate.length || now - lastDraw >= 80) {
                    lastDraw = now;
                    renderBatchLoreScanningView(done, needHydrate.length);
                }
            }
        };

        await Promise.all(Array.from({ length: Math.min(CONCURRENCY, needHydrate.length) }, worker));
        if (seq !== state.batchLoreScanSeq || !state.batchLoreOpen) return;
    }

    const items = [];
    let danglingCount = 0;

    for (let i = 0; i < candidates.length; i++) {
        const { ch, danglingWorld } = candidates[i];
        const info = ch.shallow ? hydratedBooks.get(ch.avatar) : getEmbeddedBookInfo(ch);
        if (!info) continue;

        const defaultName = info.rawName || `${ch.name || '角色'} 内嵌世界书`;
        const { targetName, renamed } = pickFreeEmbeddedBookName(defaultName, usedLowerSet);
        if (danglingWorld) danglingCount += 1;
        items.push({
            avatar: ch.avatar,
            name: String(ch.name || ch.avatar),
            entryCount: info.entryCount,
            rawName: info.rawName,
            targetName,
            renamed,
            danglingWorld,
        });
        if (items.length <= 80 && info.book) {
            state.batchLoreBookCache.set(ch.avatar, info.book);
        }
    }

    state.batchLoreScanning = false;
    state.batchLoreScope = scope;
    state.batchLoreIncludeDangling = true;
    state.batchLoreItems = items;
    state.batchLoreSelected = new Set(items.map(it => it.avatar));
    state.batchLoreSkippedBound = skippedBound;
    state.batchLoreDanglingCount = danglingCount;
    state.batchLoreTotalScanned = pool.length;
    state.batchLoreRenderLimit = 120;
}

export async function openBatchLoreModal({ scope = 'all', avatars = null, onDone = null } = {}) {
    if (state.batchLoreBusy) return;
    if (!state.batchLoreEl) buildBatchLoreModalDom();

    state.batchLoreSourceAvatars = Array.isArray(avatars) && avatars.length > 0 ? new Set(avatars) : null;
    state.batchLoreOnDone = typeof onDone === 'function' ? onDone : null;
    const effectiveScope = state.batchLoreSourceAvatars ? 'selected' : scope;
    state.batchLoreQuery = '';
    state.batchLoreCancel = false;
    state.batchLoreOpen = true;

    state.batchLoreEl.classList.add('is-open');
    state.batchLoreEl.setAttribute('aria-hidden', 'false');
    state.batchLoreEl.innerHTML = `
        <div class="st-bl-card" role="dialog" aria-label="绑定内嵌世界书">
            <div class="st-bl-loading"><i class="fa-solid fa-spinner fa-spin"></i> 正在扫描角色卡内嵌世界书…</div>
        </div>`;

    await scanBatchLoreCandidates(effectiveScope);
    if (state.batchLoreOpen && !state.batchLoreScanning) renderBatchLoreModal();
}

function closeBatchLoreModal() {
    if (!state.batchLoreEl || state.batchLoreBusy) return;
    state.batchLoreScanSeq += 1;
    state.batchLoreScanning = false;
    state.batchLoreOpen = false;
    state.batchLoreCancel = false;
    state.batchLoreItems = [];
    state.batchLoreBookCache.clear();
    state.batchLoreSelected.clear();
    state.batchLoreSourceAvatars = null;
    state.batchLoreOnDone = null;
    state.batchLoreQuery = '';
    state.batchLoreEl.classList.remove('is-open');
    state.batchLoreEl.setAttribute('aria-hidden', 'true');
}

function getVisibleBatchLorePool() {
    if (state.batchLoreIncludeDangling) return state.batchLoreItems;
    return state.batchLoreItems.filter(it => !it.danglingWorld);
}

function getFilteredBatchLoreItems() {
    const pool = getVisibleBatchLorePool();
    const q = state.batchLoreQuery.trim().toLowerCase();
    if (!q) return pool;
    return pool.filter(
        it => it.name.toLowerCase().includes(q) || it.targetName.toLowerCase().includes(q),
    );
}

function updateBatchLoreActionBar() {
    const root = state.batchLoreEl;
    if (!root || !state.batchLoreOpen) return;
    const pool = getVisibleBatchLorePool();
    const filtered = getFilteredBatchLoreItems();
    const selCount = pool.filter(it => state.batchLoreSelected.has(it.avatar)).length;
    const allFilteredChecked =
        filtered.length > 0 && filtered.every(it => state.batchLoreSelected.has(it.avatar));

    const allChk = root.querySelector('[data-bl="toggle-all"]');
    if (allChk instanceof HTMLInputElement) {
        allChk.checked = allFilteredChecked;
        allChk.disabled = filtered.length === 0 || state.batchLoreBusy;
    }

    const selStat = root.querySelector('.st-bl-sel-stat');
    if (selStat) {
        selStat.textContent = `已选 ${selCount} / ${pool.length}`;
    }

    const confirmBtn = root.querySelector('[data-bl="confirm"]');
    if (confirmBtn instanceof HTMLButtonElement && !state.batchLoreBusy) {
        confirmBtn.disabled = selCount === 0;
        confirmBtn.innerHTML = `<i class="fa-solid fa-link"></i> ${selCount > 0 ? `绑定选中（${selCount}）` : '开始绑定'}`;
    }
}

function renderBatchLoreListOnly() {
    const root = state.batchLoreEl;
    const listEl = root?.querySelector('.st-bl-list');
    if (!listEl) return;

    const pool = getVisibleBatchLorePool();
    const filtered = getFilteredBatchLoreItems();
    if (filtered.length === 0) {
        const emptyText =
            pool.length === 0
                ? state.batchLoreSkippedBound > 0
                    ? '所有携带内嵌世界书的角色卡均已绑定，无需处理。'
                    : state.batchLoreDanglingCount > 0 && !state.batchLoreIncludeDangling
                      ? '暂无未绑定的角色卡；勾选「含失效绑定」可修复已丢失的世界书绑定。'
                      : '没有需要绑定内嵌世界书的角色卡。'
                : '没有匹配的角色卡或世界书。';
        listEl.innerHTML = `<div class="st-bl-empty">${esc(emptyText)}</div>`;
        updateBatchLoreActionBar();
        return;
    }

    const limit = state.batchLoreRenderLimit;
    const visible = filtered.slice(0, limit);
    const remain = filtered.length - visible.length;

    let html = visible
        .map(it => {
            const checked = state.batchLoreSelected.has(it.avatar);
            const metaText = it.danglingWorld
                ? `绑定已失效 · ${it.entryCount} 条`
                : `${it.entryCount} 条`;
            const targetTitle = it.renamed
                ? `已有同名世界书，将保存为「${it.targetName}」`
                : `将导入并绑定「${it.targetName}」`;
            return `
                <label class="st-bl-row${checked ? ' is-checked' : ''}">
                    <input type="checkbox" class="st-bl-chk" data-bl-avatar="${esc(it.avatar)}"${checked ? ' checked' : ''}${state.batchLoreBusy ? ' disabled' : ''}>
                    <div class="st-bl-row-info">
                        <div class="st-bl-row-top">
                            <span class="st-bl-char">${esc(it.name)}</span>
                            <span class="st-bl-meta">${esc(metaText)}</span>
                        </div>
                        <div class="st-bl-target" title="${esc(targetTitle)}">
                            <i class="fa-solid fa-book-open"></i>
                            <span>${esc(it.targetName)}</span>
                        </div>
                    </div>
                </label>`;
        })
        .join('');

    if (remain > 0) {
        html += `<button type="button" class="st-btn st-btn-ghost st-btn-xs st-bl-more-btn" data-bl="show-more">展开更多（还有 ${remain} 张）</button>`;
    }

    listEl.innerHTML = html;
    updateBatchLoreActionBar();
}

function renderBatchLoreModal() {
    const root = state.batchLoreEl;
    if (!root || !state.batchLoreOpen) return;

    const pool = getVisibleBatchLorePool();
    const total = state.batchLoreItems.length;
    const selCount = pool.filter(it => state.batchLoreSelected.has(it.avatar)).length;
    const showScopeTabs = !state.batchLoreSourceAvatars && hasActiveShelfFilter();

    const hintParts = ['为未绑定的角色卡导入内置世界书，已有绑定保持不变'];
    if (state.batchLoreSkippedBound > 0) {
        hintParts.push(`已跳过 ${state.batchLoreSkippedBound} 张`);
    }

    root.innerHTML = `
        <div class="st-bl-card" role="dialog" aria-label="绑定内嵌世界书">
            <header class="st-tm-head">
                <div class="st-tm-title-wrap">
                    <i class="fa-solid fa-book-bookmark"></i>
                    <h3>绑定内嵌世界书</h3>
                    <span class="st-tm-total">${pool.length} 张</span>
                </div>
                <button type="button" class="st-icon-btn" data-bl="cancel" title="关闭"${state.batchLoreBusy ? ' disabled' : ''}>
                    <i class="fa-solid fa-xmark"></i>
                </button>
            </header>

            <div class="st-bl-top">
                <div class="st-bl-meta-row">
                    <p class="st-bl-desc">${esc(hintParts.join(' · '))}</p>
                    ${
                        showScopeTabs
                            ? `<div class="st-bl-scope-seg">
                                   <button type="button" class="${state.batchLoreScope === 'all' ? 'is-active' : ''}" data-bl-scope="all"${state.batchLoreBusy ? ' disabled' : ''}>全部</button>
                                   <button type="button" class="${state.batchLoreScope === 'visible' ? 'is-active' : ''}" data-bl-scope="visible"${state.batchLoreBusy ? ' disabled' : ''}>当前筛选</button>
                               </div>`
                            : ''
                    }
                </div>
                ${
                    total > 8
                        ? `<input type="search" class="st-bl-search" placeholder="搜索角色卡或世界书…" value="${esc(state.batchLoreQuery)}" autocomplete="off" spellcheck="false"${state.batchLoreBusy ? ' disabled' : ''}>`
                        : ''
                }
                ${
                    total > 0
                        ? `<div class="st-bl-bar">
                               <div class="st-bl-bar-left">
                                   <label class="st-bl-all-chk">
                                       <input type="checkbox" class="st-bl-chk" data-bl="toggle-all">
                                       <span>全选</span>
                                   </label>
                                   <span class="st-bl-sel-stat">已选 ${selCount} / ${pool.length}</span>
                               </div>
                               ${
                                   state.batchLoreDanglingCount > 0
                                       ? `<label class="st-bl-all-chk st-bl-dangling-chk" title="原绑定世界书已被删除的角色卡">
                                              <input type="checkbox" class="st-bl-chk" data-bl="toggle-dangling"${state.batchLoreIncludeDangling ? ' checked' : ''}${state.batchLoreBusy ? ' disabled' : ''}>
                                              <span>含失效绑定 (${state.batchLoreDanglingCount})</span>
                                          </label>`
                                       : ''
                               }
                           </div>`
                        : ''
                }
            </div>

            <div class="st-bl-list"></div>

            <div class="st-bl-progress" hidden></div>

            <footer class="st-tm-foot">
                <button type="button" class="st-btn st-btn-ghost" data-bl="cancel">${state.batchLoreBusy ? '停止剩余' : '取消'}</button>
                <button type="button" class="st-btn st-btn-primary" data-bl="confirm"${selCount === 0 || state.batchLoreBusy ? ' disabled' : ''}>
                    <i class="fa-solid fa-link"></i> ${selCount > 0 ? `绑定选中（${selCount}）` : '开始绑定'}
                </button>
            </footer>
        </div>`;

    const searchIn = root.querySelector('.st-bl-search');
    searchIn?.addEventListener('input', () => {
        state.batchLoreQuery = searchIn.value;
        state.batchLoreRenderLimit = 120;
        renderBatchLoreListOnly();
    });

    renderBatchLoreListOnly();
}

async function executeBatchBindEmbeddedWorlds() {
    if (state.batchLoreBusy || !state.batchLoreOpen) return;
    const pool = getVisibleBatchLorePool();
    const targets = pool.filter(it => state.batchLoreSelected.has(it.avatar));
    if (targets.length === 0) return;

    const ctx = getCtx();
    if (!ctx) return;

    state.batchLoreBusy = true;
    state.batchLoreCancel = false;

    const root = state.batchLoreEl;
    const progEl = root?.querySelector('.st-bl-progress');
    const confirmBtn = root?.querySelector('[data-bl="confirm"]');
    const cancelBtns = [...(root?.querySelectorAll('[data-bl="cancel"]') ?? [])];
    const headerCloseBtn = root?.querySelector('.st-tm-head [data-bl="cancel"]');
    const footerCancelBtn = root?.querySelector('.st-tm-foot [data-bl="cancel"]');
    if (headerCloseBtn instanceof HTMLButtonElement) headerCloseBtn.disabled = true;
    if (footerCancelBtn instanceof HTMLButtonElement) footerCancelBtn.textContent = '停止剩余';
    if (confirmBtn instanceof HTMLButtonElement) {
        confirmBtn.disabled = true;
        confirmBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> 正在绑定…`;
    }
    for (const el of root?.querySelectorAll('.st-bl-list input, .st-bl-bar input, [data-bl-scope]') ?? []) {
        if (el instanceof HTMLInputElement || el instanceof HTMLButtonElement) el.disabled = true;
    }

    const setProgress = (done, total, text) => {
        if (!progEl) return;
        const pct = total > 0 ? Math.min(100, Math.round((done / total) * 100)) : 0;
        progEl.hidden = false;
        progEl.innerHTML = `
            <div class="st-bl-prog-row">
                <span class="st-bl-prog-txt"><i class="fa-solid fa-spinner fa-spin"></i> ${esc(text)}</span>
                <span class="st-bl-prog-num">${done} / ${total}</span>
            </div>
            <div class="st-bl-prog-track"><span class="st-bl-prog-fill" style="width:${pct}%"></span></div>`;
    };

    let boundCount = 0;
    let skippedRuntimeCount = 0;
    const failedList = [];

    try {
        const wiMod = await import('/scripts/world-info.js');
        let accountStorage = null;
        try {
            const mod = await import('/scripts/util/AccountStorage.js');
            accountStorage = mod?.accountStorage ?? null;
        } catch {
            accountStorage = null;
        }

        const existingWorldSet = Array.isArray(wiMod.world_names)
            ? new Set(wiMod.world_names.map(n => String(n ?? '')))
            : null;
        const auxBoundBases = getAuxBoundCharBases(wiMod, existingWorldSet);
        const charByAvatar = new Map();
        for (const c of getCharacters()) {
            if (c?.avatar) charByAvatar.set(c.avatar, c);
        }
        const headers =
            typeof ctx.getRequestHeaders === 'function'
                ? ctx.getRequestHeaders()
                : { 'Content-Type': 'application/json' };

        for (let i = 0; i < targets.length; i++) {
            if (state.batchLoreCancel) break;
            const item = targets[i];
            setProgress(i, targets.length, `正在绑定「${item.name}」…`);

            const ch = charByAvatar.get(item.avatar);
            if (!ch) {
                failedList.push({ name: item.name, error: '角色卡不存在' });
                continue;
            }
            // 写入前再次确认没有绑定真实存在的世界书，绝不覆盖有效绑定
            const bindState = classifyCharWorldBinding(ch, auxBoundBases, existingWorldSet);
            if (bindState.status === 'bound' || (bindState.status === 'dangling' && !state.batchLoreIncludeDangling)) {
                skippedRuntimeCount += 1;
                continue;
            }

            let book = state.batchLoreBookCache.get(ch.avatar) ?? getEmbeddedBookInfo(ch)?.book ?? null;
            state.batchLoreBookCache.delete(ch.avatar);
            if (!book && ch.shallow) {
                const full = await fetchFullCharacterData(ch.avatar, headers);
                book = full ? getEmbeddedBookInfo(full)?.book ?? null : null;
            }
            if (!book) {
                skippedRuntimeCount += 1;
                continue;
            }

            try {
                const normalizedBook = Array.isArray(book.entries)
                    ? book
                    : { ...book, entries: Object.values(book.entries) };
                const converted =
                    typeof wiMod.convertCharacterBook === 'function'
                        ? wiMod.convertCharacterBook(normalizedBook)
                        : { entries: {} };
                if (typeof wiMod.saveWorldInfo !== 'function') {
                    throw new Error('当前酒馆版本暂不支持保存世界书');
                }
                const safeWorldName = await saveNewWorldInfoSafely(item.targetName, converted, {
                    wiMod,
                    updateList: false,
                });

                const res = await fetch('/api/characters/merge-attributes', {
                    method: 'POST',
                    headers,
                    body: JSON.stringify({
                        avatar: ch.avatar,
                        data: { extensions: { world: safeWorldName } },
                    }),
                });
                if (!res.ok) throw new Error(`HTTP ${res.status}`);

                ch.data = ch.data || {};
                ch.data.extensions = ch.data.extensions || {};
                ch.data.extensions.world = safeWorldName;
                existingWorldSet?.add(safeWorldName);
                try {
                    accountStorage?.setItem?.(`AlertWI_${ch.avatar}`, 'true');
                } catch {
                    /* 忽略 */
                }
                boundCount += 1;
            } catch (err) {
                console.warn('[BetterTavern UI] 批量绑定内嵌世界书失败:', item.name, err);
                failedList.push({ name: item.name, error: err?.message || String(err) });
            }
        }

        setProgress(targets.length, targets.length, '正在刷新世界书列表…');
        try {
            await wiMod.updateWorldInfoList?.();
        } catch (err) {
            console.warn('[BetterTavern UI] 批量绑定后刷新世界书列表失败:', err);
        }

        const parts = [];
        if (boundCount > 0) parts.push(`已绑定 ${boundCount} 张`);
        if (skippedRuntimeCount > 0) parts.push(`跳过 ${skippedRuntimeCount} 张`);
        if (state.batchLoreCancel) parts.push('已停止剩余任务');
        if (failedList.length > 0) parts.push(`失败 ${failedList.length} 张`);

        if (failedList.length > 0) {
            toast('warning', `内嵌世界书绑定完成：${parts.join('，')}`);
        } else if (boundCount > 0) {
            toast('success', `已为 ${boundCount} 张角色卡导入并绑定内嵌世界书${state.batchLoreCancel ? '（已停止剩余）' : ''}`);
        } else {
            toast('info', parts.join('，') || '没有需要更新的绑定');
        }
    } catch (err) {
        toast('error', `批量绑定内嵌世界书失败：${err?.message || err}`);
    } finally {
        state.batchLoreBusy = false;
        state.batchLoreCancel = false;
        for (const btn of cancelBtns) {
            if (btn instanceof HTMLButtonElement) btn.disabled = false;
        }
        const onDone = state.batchLoreOnDone;
        closeBatchLoreModal();
        invalidateShelfSnap();
        render();
        try {
            onDone?.();
        } catch {
            /* 忽略 */
        }
    }
}

function buildBatchLoreModalDom() {
    document.getElementById(BATCH_LORE_ID)?.remove();
    const root = document.createElement('div');
    root.id = BATCH_LORE_ID;
    root.className = 'st-shell-root';
    root.setAttribute('aria-hidden', 'true');
    document.body.appendChild(root);
    state.batchLoreEl = root;

    root.addEventListener('change', event => {
        if (state.batchLoreBusy) return;
        const target = event.target;
        if (!(target instanceof HTMLInputElement)) return;

        if (target.dataset.bl === 'toggle-dangling') {
            state.batchLoreIncludeDangling = target.checked;
            state.batchLoreRenderLimit = 120;
            renderBatchLoreModal();
            return;
        }

        if (target.dataset.bl === 'toggle-all') {
            const filtered = getFilteredBatchLoreItems();
            if (target.checked) {
                for (const it of filtered) state.batchLoreSelected.add(it.avatar);
            } else {
                for (const it of filtered) state.batchLoreSelected.delete(it.avatar);
            }
            renderBatchLoreListOnly();
            return;
        }

        const av = target.dataset.blAvatar;
        if (av) {
            if (target.checked) state.batchLoreSelected.add(av);
            else state.batchLoreSelected.delete(av);
            target.closest('.st-bl-row')?.classList.toggle('is-checked', target.checked);
            updateBatchLoreActionBar();
        }
    });

    root.addEventListener('click', async event => {
        if (event.target === root) {
            if (!state.batchLoreBusy) closeBatchLoreModal();
            return;
        }
        const scopeBtn = event.target.closest('[data-bl-scope]');
        if (scopeBtn && !state.batchLoreBusy) {
            const nextScope = scopeBtn.dataset.blScope;
            if (nextScope && nextScope !== state.batchLoreScope) {
                await scanBatchLoreCandidates(nextScope);
                if (state.batchLoreOpen && !state.batchLoreScanning) renderBatchLoreModal();
            }
            return;
        }
        const act = event.target.closest('[data-bl]')?.dataset.bl;
        if (act === 'cancel') {
            if (state.batchLoreBusy) {
                state.batchLoreCancel = true;
                const btn = root.querySelector('.st-tm-foot [data-bl="cancel"]');
                if (btn instanceof HTMLButtonElement) {
                    btn.disabled = true;
                    btn.textContent = '正在停止…';
                }
            } else {
                closeBatchLoreModal();
            }
            return;
        }
        if (act === 'confirm') return void executeBatchBindEmbeddedWorlds();
        if (act === 'show-more') {
            state.batchLoreRenderLimit += 120;
            renderBatchLoreListOnly();
        }
    });
}

/* ------------------------------------------------------------------ */
/* 标签一键管理居中弹窗（新建 / 改名 / 改色 / 清理空标签 / 单删与批删）   */
/* ------------------------------------------------------------------ */

function openTagManager() {
    if (!state.tagMgrEl) buildTagManagerDom();
    state.tagMgrOpen = true;
    state.tagMgrQuery = '';
    state.tagMgrSelected.clear();
    state.tagMgrColorId = null;
    state.tagMgrEl.classList.add('is-open');
    state.tagMgrEl.setAttribute('aria-hidden', 'false');
    renderTagManager();
}

function closeTagManager() {
    if (!state.tagMgrEl) return;
    state.tagMgrOpen = false;
    state.tagMgrColorId = null;
    state.tagMgrSelected.clear();
    state.tagMgrEl.classList.remove('is-open');
    state.tagMgrEl.setAttribute('aria-hidden', 'true');
}

function renderTagManager() {
    const root = state.tagMgrEl;
    if (!root || !state.tagMgrOpen) return;

    const ctx = getCtx();
    const list = getCharacters();
    const allTags = collectShelfTags(list, ctx);
    const q = state.tagMgrQuery.trim().toLowerCase();
    const filtered = q ? allTags.filter(t => t.name.toLowerCase().includes(q)) : allTags;
    const unusedTags = allTags.filter(t => t.count === 0 && !isBackupTagName(t.name));
    const selectableFiltered = filtered.filter(t => !isBackupTagName(t.name));
    const allVisibleSelected =
        selectableFiltered.length > 0 && selectableFiltered.every(t => state.tagMgrSelected.has(t.id));

    const countEl = root.querySelector('.st-tm-total');
    if (countEl) countEl.textContent = `${allTags.length} 个`;

    const searchWrap = root.querySelector('.st-tm-search-wrap');
    if (searchWrap) searchWrap.hidden = allTags.length < 6;

    const allChk = root.querySelector('[data-tm="toggle-all"]');
    if (allChk) {
        allChk.checked = allVisibleSelected;
        allChk.disabled = filtered.length === 0;
    }

    const cleanBtn = root.querySelector('[data-tm="clean-unused"]');
    if (cleanBtn) {
        cleanBtn.disabled = unusedTags.length === 0;
        cleanBtn.innerHTML = `<i class="fa-solid fa-broom"></i> 清理空标签（${unusedTags.length}）`;
    }

    const delSelBtn = root.querySelector('[data-tm="delete-selected"]');
    if (delSelBtn) {
        delSelBtn.disabled = state.tagMgrSelected.size === 0;
        delSelBtn.innerHTML = `<i class="fa-solid fa-trash-can"></i> 批量删除（${state.tagMgrSelected.size}）`;
    }

    const listEl = root.querySelector('.st-tm-list');
    if (!listEl) return;

    if (filtered.length === 0) {
        listEl.innerHTML = `<div class="st-tm-empty">${
            allTags.length === 0
                ? '还没有标签，在上方输入名称即可创建。'
                : '没有匹配的标签。'
        }</div>`;
        return;
    }

    const hiddenTagSet = getHiddenTagSet();

    listEl.innerHTML = filtered
        .map(tag => {
            const isProtected = isBackupTagName(tag.name);
            const isHidden = hiddenTagSet.has(tag.name);
            const cleanName = tag.name.replace(/\u200B/g, '');
            const checked = !isProtected && state.tagMgrSelected.has(tag.id);
            const colorOpen = state.tagMgrColorId === tag.id;
            const paletteHtml = colorOpen
                ? `<div class="st-tm-palette">
                       ${TAG_COLORS.map(
                           c => `<button type="button" class="st-tm-swatch${tag.color === c ? ' is-active' : ''}" data-tm-set-color="${esc(tag.id)}" data-color="${c}" style="background:${c}" title="选择颜色"></button>`,
                       ).join('')}
                       <label class="st-tm-custom-color" title="自定义颜色">
                           <i class="fa-solid fa-eye-dropper"></i>
                           <input type="color" data-tm-color-pick="${esc(tag.id)}" value="${esc(tag.color || '#4f8cff')}">
                       </label>
                       <button type="button" class="st-tm-clear-color" data-tm-set-color="${esc(tag.id)}" data-color="">清除颜色</button>
                   </div>`
                : '';

            return `
                <div class="st-tm-item${checked ? ' is-selected' : ''}${isProtected ? ' is-protected' : ''}${isHidden ? ' is-hidden-tag' : ''}" data-tm-id="${esc(tag.id)}">
                    <div class="st-tm-row">
                        <input type="checkbox" class="st-tm-chk" data-tm-chk="${esc(tag.id)}"${checked ? ' checked' : ''}${isProtected ? ' disabled title="系统备份标签不可批量删除"' : ''}>
                        <button type="button" class="st-tm-color-btn" data-tm-color-toggle="${esc(tag.id)}" title="点击修改标签颜色" style="${tag.color ? `background:${esc(tag.color)}` : ''}"></button>
                        <input type="text" class="st-tm-name-in" data-tm-rename="${esc(tag.id)}" value="${esc(tag.name)}" aria-label="标签名称"${isProtected ? ' readonly title="自动备份标签不可改名"' : ''}>
                        <button type="button" class="st-tm-count${tag.count === 0 ? ' is-zero' : ''}" data-tm-jump="${esc(tag.name)}" title="在书架中筛选此标签">
                            ${tag.count} 张卡
                        </button>
                        <button type="button" class="st-icon-btn st-tm-op st-tm-hide-btn${isHidden ? ' is-hidden' : ''}" data-tm-hide="${esc(tag.name)}" title="${isHidden ? `取消首页隐藏「${esc(cleanName)}」` : `在首页隐藏「${esc(cleanName)}」`}">
                            <i class="fa-regular ${isHidden ? 'fa-eye' : 'fa-eye-slash'}"></i>
                        </button>
                        ${
                            tag.count > 0 && !isProtected
                                ? `<button type="button" class="st-icon-btn st-tm-op" data-tm-unbind="${esc(tag.id)}" title="清空此标签下的角色绑定（保留标签）">
                                       <i class="fa-solid fa-link-slash"></i>
                                   </button>`
                                : `<span class="st-tm-op-ph"></span>`
                        }
                        ${
                            isProtected
                                ? `<span class="st-icon-btn st-tm-op" title="自动备份标签不可删除" aria-label="自动备份标签不可删除"><i class="fa-solid fa-lock"></i></span>`
                                : `<button type="button" class="st-icon-btn st-tm-op is-danger" data-tm-del="${esc(tag.id)}" title="删除标签「${esc(cleanName)}」">
                                       <i class="fa-solid fa-trash-can"></i>
                                   </button>`
                        }
                    </div>
                    ${paletteHtml}
                </div>`;
        })
        .join('');
}

function buildTagManagerDom() {
    document.getElementById(TAG_MGR_ID)?.remove();
    const root = document.createElement('div');
    root.id = TAG_MGR_ID;
    root.className = 'st-shell-root';
    root.setAttribute('aria-hidden', 'true');
    root.innerHTML = `
        <div class="st-tm-card" role="dialog" aria-label="标签管理">
            <header class="st-tm-head">
                <div class="st-tm-title-wrap">
                    <i class="fa-solid fa-tags"></i>
                    <h3>标签管理</h3>
                    <span class="st-tm-total">0 个</span>
                </div>
                <button type="button" class="st-icon-btn" data-tm="close" title="关闭"><i class="fa-solid fa-xmark"></i></button>
            </header>

            <div class="st-tm-toolbar">
                <div class="st-tm-create-row">
                    <input type="text" class="st-tm-new-in" placeholder="输入新标签名，回车或点击创建…" autocomplete="off" spellcheck="false">
                    <button type="button" class="st-btn st-btn-primary st-btn-xs" data-tm="create">
                        <i class="fa-solid fa-plus"></i> 新建标签
                    </button>
                </div>
                <div class="st-tm-batch-row">
                    <label class="st-tm-all-chk">
                        <input type="checkbox" data-tm="toggle-all">
                        <span>全选</span>
                    </label>
                    <div class="st-tm-search-wrap" hidden>
                        <input type="search" class="st-tm-search" placeholder="搜索标签…" autocomplete="off" spellcheck="false">
                    </div>
                    <div class="st-tm-batch-ops">
                        <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-tm="clean-unused" disabled>
                            <i class="fa-solid fa-broom"></i> 清理空标签（0）
                        </button>
                        <button type="button" class="st-btn st-btn-danger st-btn-xs" data-tm="delete-selected" disabled>
                            <i class="fa-solid fa-trash-can"></i> 批量删除（0）
                        </button>
                    </div>
                </div>
            </div>

            <div class="st-tm-list"></div>

            <footer class="st-tm-foot">
                <span class="st-tm-foot-hint">可直接修改名称与颜色，也可将角色卡拖到左侧标签快速分类</span>
                <button type="button" class="st-btn st-btn-primary" data-tm="close">完成</button>
            </footer>
        </div>`;

    document.body.appendChild(root);
    state.tagMgrEl = root;

    const newInput = root.querySelector('.st-tm-new-in');
    const createFromInput = () => {
        const val = String(newInput?.value ?? '').trim();
        if (!val) return;
        const res = createTagObject(val);
        if (res?.tag) {
            newInput.value = '';
            toast(res.created ? 'success' : 'info', res.created ? `已创建标签「${res.tag.name}」` : `标签「${res.tag.name}」已存在`);
            render();
            renderTagManager();
        }
    };

    newInput?.addEventListener('keydown', e => {
        if (e.key === 'Enter') {
            e.preventDefault();
            createFromInput();
        }
    });

    const searchIn = root.querySelector('.st-tm-search');
    searchIn?.addEventListener('input', () => {
        state.tagMgrQuery = searchIn.value;
        renderTagManager();
    });

    root.addEventListener('click', async event => {
        if (event.target === root) {
            closeTagManager();
            return;
        }
        const act = event.target.closest('[data-tm]')?.dataset.tm;
        if (act === 'close') return closeTagManager();
        if (act === 'create') return createFromInput();

        if (act === 'clean-unused') {
            const unused = collectShelfTags(getCharacters(), getCtx()).filter(t => t.count === 0 && !isBackupTagName(t.name));
            if (unused.length === 0) return;
            const ok = await confirmDialog(`确定清理全部 ${unused.length} 个空标签吗？`, `清理 ${unused.length} 个空标签`);
            if (!ok) return;
            const n = deleteTagsByIds(unused.map(t => t.id));
            if (n > 0) toast('success', `已清理 ${n} 个空标签`);
            return;
        }

        if (act === 'delete-selected') {
            const ids = [...state.tagMgrSelected];
            if (ids.length === 0) return;
            const ok = await confirmDialog(`确定批量删除选中的 ${ids.length} 个标签吗？\n不会删除任何角色卡。`, `删除 ${ids.length} 个标签`);
            if (!ok) return;
            const n = deleteTagsByIds(ids);
            if (n > 0) toast('success', `已批量删除 ${n} 个标签`);
            return;
        }

        const colorToggle = event.target.closest('[data-tm-color-toggle]');
        if (colorToggle) {
            const tid = colorToggle.dataset.tmColorToggle;
            state.tagMgrColorId = state.tagMgrColorId === tid ? null : tid;
            renderTagManager();
            return;
        }

        const setColorBtn = event.target.closest('[data-tm-set-color]');
        if (setColorBtn) {
            const tid = setColorBtn.dataset.tmSetColor;
            const color = setColorBtn.dataset.color || '';
            const ctx = getCtx();
            const tag = (ctx?.tags ?? []).find(t => t?.id === tid);
            if (tag) {
                tag.color = color;
                ctx.saveSettingsDebounced?.();
                render();
                renderTagManager();
            }
            return;
        }

        const hideBtn = event.target.closest('[data-tm-hide]');
        if (hideBtn) {
            toggleHiddenTag(hideBtn.dataset.tmHide);
            return;
        }

        const jumpBtn = event.target.closest('[data-tm-jump]');
        if (jumpBtn) {
            state.filter = 'all';
            state.selectedFilterTags.clear();
            state.selectedFilterTags.add(jumpBtn.dataset.tmJump);
            closeTagManager();
            setMobileSideOpen(false);
            render();
            return;
        }

        const unbindBtn = event.target.closest('[data-tm-unbind]');
        if (unbindBtn) {
            const tid = unbindBtn.dataset.tmUnbind;
            const tag = (getCtx()?.tags ?? []).find(t => t?.id === tid);
            if (!tag) return;
            if (isBackupTagName(tag.name)) {
                toast('info', '自动备份标签不可批量清空');
                return;
            }
            const ok = await confirmDialog(`确定移除所有角色卡上的「${tag.name}」标签吗？（标签本身会保留）`, '清空关联');
            if (!ok) return;
            const affected = unbindTagFromAllChars(tid);
            toast('success', `已从 ${affected} 张角色卡移除标签「${tag.name}」`);
            return;
        }

        const delBtn = event.target.closest('[data-tm-del]');
        if (delBtn) {
            await confirmQuickDeleteTag(delBtn.dataset.tmDel);
        }
    });

    root.addEventListener('change', event => {
        if (event.target.matches('[data-tm="toggle-all"]')) {
            const allTags = collectShelfTags(getCharacters(), getCtx());
            const q = state.tagMgrQuery.trim().toLowerCase();
            const filtered = q ? allTags.filter(t => t.name.toLowerCase().includes(q)) : allTags;
            if (event.target.checked) {
                for (const t of filtered) {
                    if (!isBackupTagName(t.name)) state.tagMgrSelected.add(t.id);
                }
            } else {
                for (const t of filtered) state.tagMgrSelected.delete(t.id);
            }
            renderTagManager();
            return;
        }

        const chk = event.target.closest('[data-tm-chk]');
        if (chk) {
            const tid = chk.dataset.tmChk;
            if (chk.checked) state.tagMgrSelected.add(tid);
            else state.tagMgrSelected.delete(tid);
            renderTagManager();
            return;
        }

        const colorPick = event.target.closest('[data-tm-color-pick]');
        if (colorPick) {
            const tid = colorPick.dataset.tmColorPick;
            const ctx = getCtx();
            const tag = (ctx?.tags ?? []).find(t => t?.id === tid);
            if (tag) {
                tag.color = colorPick.value;
                ctx.saveSettingsDebounced?.();
                render();
                renderTagManager();
            }
            return;
        }

        const renameIn = event.target.closest('[data-tm-rename]');
        if (renameIn) {
            const tid = renameIn.dataset.tmRename;
            const nextName = renameIn.value.trim();
            const ctx = getCtx();
            const tag = (ctx?.tags ?? []).find(t => t?.id === tid);
            if (!tag) return;
            if (isBackupTagName(tag.name)) {
                renameIn.value = tag.name;
                toast('info', '自动备份标签不可重命名');
                return;
            }
            if (!nextName) {
                renameIn.value = tag.name;
                return;
            }
            if (nextName === tag.name) return;
            const dup = (ctx.tags ?? []).find(t => t?.id !== tid && t?.name?.toLowerCase() === nextName.toLowerCase());
            if (dup) {
                toast('warning', `已存在同名标签「${nextName}」`);
                renameIn.value = tag.name;
                return;
            }
            const oldName = tag.name;
            tag.name = nextName;
            if (state.selectedFilterTags.has(oldName)) {
                state.selectedFilterTags.delete(oldName);
                state.selectedFilterTags.add(nextName);
            }
            const curHidden = getPref('hiddenTags');
            if (curHidden.includes(oldName)) {
                setPref(
                    'hiddenTags',
                    curHidden.map(n => (n === oldName ? nextName : n)),
                );
            }
            ctx.saveSettingsDebounced?.();
            toast('success', `标签已重命名为「${nextName}」`);
            render();
            renderTagManager();
        }
    });
}

function triggerImportAction(kind) {
    setOpenMenu(null);
    if (kind === 'batch') {
        state.onOpenBatchImport?.({ tab: 'local' });
        return;
    }
    if (kind === 'url') {
        state.onOpenBatchImport?.({ tab: 'url' });
        return;
    }
    if (kind === 'file') {
        const input = document.getElementById('character_import_file');
        if (input instanceof HTMLElement) input.click();
        return;
    }
    if (kind === 'create-empty') {
        void createEmptyCharacter();
        return;
    }
    if (kind === 'temp-chat') {
        void startTemporaryChat();
        return;
    }
    if (kind === 'bind-embedded-worlds') {
        void openBatchLoreModal({ scope: 'all' });
        return;
    }
    if (kind === 'native-manage') {
        state.onOpenNativeChars?.();
    }
}

function positionOpenMenu() {
    const els = state.els;
    const name = state.openMenu;
    if (!els || !name) return;
    const isMob = window.innerWidth <= MOB_BP_PX;
    let menu = null;
    let anchor = null;
    let align = isMob ? 'start' : 'end';
    if (name === 'width') {
        menu = els.widthMenu;
        anchor = els.widthBtn;
    } else if (name === 'sort') {
        menu = els.sortMenu;
        anchor = els.sortBtn;
    } else if (name === 'import') {
        menu = els.importMenu;
        anchor = els.importCaret?.closest('.st-split-btn') || els.importCaret;
        align = isMob ? 'center' : 'end';
    }
    if (!menu || !anchor) return;
    positionAnchoredPopover(menu, anchor, {
        align,
        preferSide: 'bottom',
        gap: 6,
        margin: 8,
        safeBottom: isMob ? 66 : 12,
        maxHeight: 420,
    });
}

function setOpenMenu(name) {
    state.openMenu = name;
    if (!state.els) return;
    state.els.sortMenu.classList.toggle('is-open', name === 'sort');
    state.els.importMenu.classList.toggle('is-open', name === 'import');
    state.els.widthMenu?.classList.toggle('is-open', name === 'width');
    state.els.mobTray?.classList.toggle('has-open-menu', Boolean(name));
    if (!name) {
        resetAnchoredPopover(state.els.sortMenu);
        resetAnchoredPopover(state.els.importMenu);
        resetAnchoredPopover(state.els.widthMenu);
        return;
    }
    setMobileRailHidden(false);
    let unfolding = false;
    if (mobFold.isMobile) {
        if (mobFold.mode === 'scroll') {
            unfolding = Boolean(mobFold.scrollCollapsed);
            cancelMobScrollVisualRaf();
            mobFold.scrollCollapsed = false;
            mobFold.scrollAccum = 0;
            applyMobTrayFoldVisuals();
        } else if (mobFold.mode === 'button' && !mobFold.buttonFolded) {
            unfolding = Boolean(state.els.mobTray?.classList.contains('is-mob-tray-folded'));
            cancelMobButtonAnim();
            state.els.mobTray?.classList.remove('is-mob-tray-folded');
            state.els.mainHeading?.classList.remove('has-mob-tray-scrolled');
        }
    }
    if (name === 'width') syncWidthPopoverUI();
    positionOpenMenu();
    if (unfolding) {
        requestAnimationFrame(() => {
            if (state.openMenu === name) positionOpenMenu();
        });
    }
}

function syncWidthPopoverUI() {
    const els = state.els;
    if (!els?.widthMenu) return;
    const prefs = getPrefs();
    const isMob = window.innerWidth <= 768;
    const eff = isMob ? prefs.cardWidthMobile : prefs.cardWidthDesktop;

    if (els.widthBtnVal) els.widthBtnVal.textContent = `${eff}px`;
    if (els.widthPcIn) els.widthPcIn.value = String(prefs.cardWidthDesktop);
    if (els.widthPcVal) els.widthPcVal.textContent = `${prefs.cardWidthDesktop}px`;
    if (els.widthMobIn) els.widthMobIn.value = String(prefs.cardWidthMobile);
    if (els.widthMobVal) els.widthMobVal.textContent = `${prefs.cardWidthMobile}px`;
    if (els.widthPcNow) els.widthPcNow.hidden = isMob;
    if (els.widthMobNow) els.widthMobNow.hidden = !isMob;
}

/* ------------------------------------------------------------------ */
/* 公开 API                                                            */
/* ------------------------------------------------------------------ */

export async function openShelf({ resetFilter = false, skipCloseChat = false } = {}) {
    if (!state.mounted) return;
    closeActiveWorkspace();
    closeDetailLazy();
    setMobileSideOpen(false);

    if (resetFilter) {
        window.clearTimeout(state.searchFilterTimer);
        state.searchFilterTimer = 0;
        state.filter = 'all';
        state.onlyFav = false;
        state.selectedFilterTags.clear();
        state.query = '';
        if (state.els) state.els.search.value = '';
    }

    // 1. 先同步快照当前会话统计，然后立刻用不透明首页遮盖并隐藏 #sheld / 原生欢迎页，彻底杜绝闪现！
    const shouldCloseChat = !skipCloseChat && hasActiveChatToClose();
    if (shouldCloseChat) {
        captureCurrentSession();
        // 先于 st-shelf-open 标记退出过渡态，避免原生 closeCurrentChat() 完成 resetEpoch 前 #sheld 切入 display:none
        document.body.classList.add('st-shelf-exiting');
    }

    try {
        document.body.classList.add('st-shelf-open');
        syncPopupSkinState();
        setChatHidden(true);
        setChromeMode('shelf');
        if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
        state.dirty = false;
        render();
        syncMobToolbarMode({ resetFold: true, relayoutVirtual: true });

        // 2. 在首页已经完全遮罩后，再于后台静默调用酒馆原生 closeCurrentChat() 退回欢迎状态，自动销毁角色沙箱脚本
        if (shouldCloseChat) {
            await exitToNativeWelcome({ alreadyCaptured: true });
            renderTopbar();
        }
    } finally {
        if (shouldCloseChat && !exitWelcomePromise) {
            document.body.classList.remove('st-shelf-exiting');
        }
    }
}

export function closeShelf() {
    if (!state.mounted) return new Map();
    closeActiveWorkspace();
    closeDetailLazy();
    closeTagManager();
    closeBatchTagModal();
    closeBatchDeleteModal();
    closeBatchLoreModal();
    exitCharSelectMode();
    exitTagSelectMode();
    clearCardDragState();
    clearTagDragState();
    setOpenMenu(null);
    cancelMobScrollVisualRaf();
    cancelMobButtonAnim();
    cancelCoverWarmup();
    const residualPageZeroOverlays = dismissStaleThirdPartyOverlays() ?? new Map();
    document.body.classList.remove('st-shelf-open');
    syncPopupSkinState();
    setChatHidden(false);
    setChromeMode('read');
    return residualPageZeroOverlays;
}

export function isShelfOpen() {
    return document.body.classList.contains('st-shelf-open');
}

export function isEnteringRead() {
    return state.enteringRead;
}

/** 启动时若酒馆自动加载了上次对话而用户仍停留在首页，自动退回欢迎首页清掉后台脚本 */
export async function ensureWelcomeStateOnHome() {
    if (!isShelfOpen() || state.enteringRead) return;
    if (currentCharIdx() >= 0 || getCtx()?.groupId) {
        await exitToNativeWelcome();
        renderTopbar();
    }
}

export function refreshShelf() {
    if (!state.mounted) return;
    // 阅读页期间书架处于隐藏态：仅标脏，不在后台同步重建全部角色卡 DOM
    if (!isShelfOpen()) {
        state.dirty = true;
        return;
    }
    state.dirty = false;
    render();
}

export function resetToLibrary() {
    state.filter = 'all';
    state.onlyFav = false;
    state.selectedFilterTags.clear();
    if (state.els) state.els.mainScroll.scrollTop = 0;
    resetMobTrayFold();
    render();
}

/** 供系统返回键优先关闭书架弹窗与菜单（可在首页或阅读页顶部触发） */
export function handleShelfModalBack() {
    if (!state.mounted) return false;
    if (state.openMenu) {
        setOpenMenu(null);
        return true;
    }
    if (state.batchLoreOpen) {
        closeBatchLoreModal();
        return true;
    }
    if (state.batchDelOpen) {
        closeBatchDeleteModal();
        return true;
    }
    if (state.batchTagOpen) {
        closeBatchTagModal();
        return true;
    }
    if (state.tagMgrOpen) {
        closeTagManager();
        return true;
    }
    if (handleTimelineBackLazy()) {
        return true;
    }
    if (isDetailOpenLazy()) {
        handleDetailBackLazy();
        return true;
    }
    return false;
}

/** 供系统返回键逐层收起首页抽屉 / 多选 / 筛选状态 */
export function handleShelfBack() {
    if (!state.mounted || !isShelfOpen()) return false;
    if (state.els?.shelf?.classList.contains('is-side-open')) {
        setMobileSideOpen(false);
        return true;
    }
    if (state.charSelectMode) {
        exitCharSelectMode();
        return true;
    }
    if (state.tagSelectMode) {
        exitTagSelectMode();
        return true;
    }
    if (state.query.trim()) {
        window.clearTimeout(state.searchFilterTimer);
        state.searchFilterTimer = 0;
        state.query = '';
        if (state.els?.search) state.els.search.value = '';
        if (state.els?.searchClear) state.els.searchClear.hidden = true;
        renderMain(getShelfSnap(), { resetScroll: true });
        return true;
    }
    if (state.filter !== 'all' || state.onlyFav || state.selectedFilterTags.size > 0) {
        resetToLibrary();
        return true;
    }
    return false;
}

function setChatHidden(hidden) {
    const sheld = document.getElementById('sheld');
    if (!sheld) return;
    sheld.inert = hidden;
    sheld.style.visibility = hidden ? 'hidden' : '';
}

/* ------------------------------------------------------------------ */
/* 侧栏拖拽调宽                                                        */
/* ------------------------------------------------------------------ */

function bindSidebarResizer(resizer) {
    const applyWidth = w => {
        const clamped = Math.max(180, Math.min(360, Math.round(w)));
        if (state.els?.shelf) state.els.shelf.style.setProperty('--st-col-w', `${clamped}px`);
        return clamped;
    };

    applyWidth(getPrefs().sidebarWidth);

    resizer.addEventListener('pointerdown', event => {
        event.preventDefault();
        resizer.classList.add('is-dragging');
        resizer.setPointerCapture?.(event.pointerId);

        const railW = parseInt(getComputedStyle(document.body).getPropertyValue('--st-rail-w'), 10) || 64;
        let lastWidth = getPrefs().sidebarWidth;

        const onMove = ev => {
            lastWidth = applyWidth(ev.clientX - railW);
        };
        const onUp = () => {
            resizer.classList.remove('is-dragging');
            window.removeEventListener('pointermove', onMove);
            window.removeEventListener('pointerup', onUp);
            setPref('sidebarWidth', lastWidth);
        };

        window.addEventListener('pointermove', onMove);
        window.addEventListener('pointerup', onUp);
    });
}

/* ------------------------------------------------------------------ */
/* DOM 构建                                                            */
/* ------------------------------------------------------------------ */

function buildDom() {
    const shelf = document.createElement('div');
    shelf.id = SHELF_ID;
    shelf.className = 'st-shell-root';
    shelf.setAttribute('role', 'main');
    shelf.setAttribute('aria-label', '角色卡书架');
    const brandName = isTauriTavern() ? 'TauriTavern' : 'SillyTavern';
    shelf.innerHTML = `
        <div class="st-shelf-fx" aria-hidden="true"></div>
        <header class="st-topbar">
            <div class="st-brand">
                <span class="st-brand-mark" aria-hidden="true"><i class="fa-solid fa-book-open"></i></span>
                <span class="st-brand-name">${brandName}</span>
            </div>

            <div class="st-top-search-wrap">
                <label class="st-top-search">
                    <input type="search" placeholder="搜索角色卡、标签或设置…" autocomplete="off" spellcheck="false">
                    <button type="button" class="st-search-clear" title="清空搜索" hidden><i class="fa-solid fa-xmark"></i></button>
                    <i class="fa-solid fa-magnifying-glass st-search-ico" aria-hidden="true"></i>
                </label>
                <div class="st-search-pop" hidden role="listbox" aria-label="匹配的设置"></div>
            </div>

            <div class="st-top-actions">
                <button type="button" class="st-resume-btn" title="继续上次阅读的角色对话" hidden>
                    <img class="st-resume-img" alt="" draggable="false">
                    <span class="st-resume-label">继续阅读</span>
                    <span class="st-resume-name"></span>
                    <i class="fa-solid fa-arrow-right"></i>
                </button>
                <button type="button" class="st-top-icon-btn st-notif-btn" title="通知中心" aria-label="通知中心">
                    <i class="fa-regular fa-bell" aria-hidden="true"></i>
                    <span class="st-notif-dot" hidden aria-hidden="true"></span>
                </button>
                <button type="button" class="st-top-icon-btn st-skin-cycle" title="切换外观"></button>
            </div>
        </header>

        <div class="st-body">
            <div class="st-col-veil" aria-hidden="true"></div>
            <aside class="st-col" aria-label="角色卡分类">
                <div class="st-col-head">
                    <span class="st-col-title">书架分类</span>
                    <button type="button" class="st-icon-btn st-col-close" data-act="close-side" title="收起侧栏">
                        <i class="fa-solid fa-xmark"></i>
                    </button>
                </div>
                <div class="st-col-scroll"></div>
                <div class="st-col-batch-bar" hidden></div>
                <div class="st-col-resizer" title="拖动调整侧栏宽度" aria-hidden="true"><span></span></div>
            </aside>

            <section class="st-main">
                <header class="st-main-head">
                    <div class="st-main-heading">
                        <h1 class="st-main-title">角色卡</h1>
                        <span class="st-main-count"></span>
                        <button type="button" class="st-update-pill" data-act="open-update" title="发现新版本，点击查看更新" hidden>
                            <span class="st-upd-dot" aria-hidden="true"></span>
                            <i class="fa-solid fa-cloud-arrow-down" aria-hidden="true"></i>
                            <span class="st-upd-pill-txt">发现新版本</span>
                        </button>
                        <button type="button" class="st-char-select-btn" data-act="toggle-char-select" title="多选角色卡">
                            <i class="fa-regular fa-square-check"></i>
                            <span class="st-csel-txt">多选</span>
                        </button>
                    </div>

                    <div class="st-mob-tray">
                        <div class="st-mob-tray-inner">
                            <div class="st-tools">
                        <button type="button" class="st-icon-btn st-mob-menu-btn" data-act="toggle-side" title="展开分类与标签">
                            <i class="fa-solid fa-bars"></i>
                        </button>
                        <button type="button" class="st-mob-fold-btn" data-act="toggle-mob-tray" aria-expanded="true" title="收起工具栏">
                            <i class="fa-solid fa-chevron-up" aria-hidden="true"></i>
                        </button>
                        <div class="st-tool-group" data-group="shelf-view">
                        <div class="st-view-seg" role="group" aria-label="视图模式">
                            <button type="button" data-view="cover" title="封面墙"><i class="fa-regular fa-image"></i></button>
                            <button type="button" data-view="grid" title="详情网格"><i class="fa-solid fa-table-cells-large"></i></button>
                            <button type="button" data-view="list" title="列表视图"><i class="fa-solid fa-bars-staggered"></i></button>
                        </div>

                        <div class="st-pop-wrap">
                            <button type="button" class="st-width-btn" title="调整视图与卡片宽度">
                                <i class="fa-solid fa-sliders"></i>
                                <span class="st-width-btn-val">156px</span>
                            </button>
                            <div class="st-pop-menu st-width-menu">
                                <div class="st-wpop-view-section">
                                    <div class="st-wpop-head">
                                        <span>展示方式</span>
                                    </div>
                                    <div class="st-wpop-view-seg" role="group" aria-label="视图模式">
                                        <button type="button" data-view="cover"><i class="fa-regular fa-image"></i><span>封面墙</span></button>
                                        <button type="button" data-view="grid"><i class="fa-solid fa-table-cells-large"></i><span>网格</span></button>
                                        <button type="button" data-view="list"><i class="fa-solid fa-bars-staggered"></i><span>列表</span></button>
                                    </div>
                                </div>
                                <div class="st-wpop-head">
                                    <span>卡片宽度</span>
                                    <button type="button" class="st-wpop-reset" data-wpop-reset="1">恢复默认</button>
                                </div>
                                <div class="st-wpop-row">
                                    <div class="st-wpop-meta">
                                        <span class="st-wpop-lab">电脑端 <em class="st-wpop-now st-wpop-pc-now">当前</em></span>
                                        <span class="st-wpop-val st-wpop-pc-val">156px</span>
                                    </div>
                                    <input type="range" class="st-wpop-range st-wpop-pc-in" min="124" max="260" step="4" value="156">
                                </div>
                                <div class="st-wpop-row">
                                    <div class="st-wpop-meta">
                                        <span class="st-wpop-lab">手机端 <em class="st-wpop-now st-wpop-mob-now" hidden>当前</em></span>
                                        <span class="st-wpop-val st-wpop-mob-val">108px</span>
                                    </div>
                                    <input type="range" class="st-wpop-range st-wpop-mob-in" min="86" max="186" step="4" value="108">
                                </div>
                                <div class="st-wpop-presets">
                                    <button type="button" data-wpreset="compact">紧凑</button>
                                    <button type="button" data-wpreset="normal">标准</button>
                                    <button type="button" data-wpreset="large">大封面</button>
                                </div>
                            </div>
                        </div>

                        <div class="st-pop-wrap">
                            <button type="button" class="st-sort-btn" title="切换排序方式">
                                <span class="st-sort-label">最近聊天</span>
                            </button>
                            <div class="st-pop-menu st-sort-menu">
                                ${SORTS.map(s => `<button type="button" data-sort="${s.id}">${s.label}</button>`).join('')}
                            </div>
                        </div>
                        </div>

                        <div class="st-pop-wrap st-tools-import-wrap">
                            <div class="st-split-btn">
                                <button type="button" class="st-split-main" data-import="batch">导入文件</button>
                                <button type="button" class="st-split-caret" title="更多操作" aria-label="更多导入与新建选项">
                                    <i class="fa-solid fa-chevron-down"></i>
                                </button>
                            </div>
                            <div class="st-pop-menu st-import-menu">
                                <button type="button" data-import="batch"><i class="fa-solid fa-file-arrow-up"></i>批量导入文件</button>
                                <button type="button" data-import="file"><i class="fa-solid fa-file-import"></i>直接导入角色卡</button>
                                <button type="button" data-import="url"><i class="fa-solid fa-link"></i>从外部链接导入</button>
                                <div class="st-pop-sep"></div>
                                <button type="button" data-import="create-empty"><i class="fa-solid fa-user-plus"></i>新建角色卡</button>
                                <button type="button" data-import="temp-chat"><i class="fa-regular fa-comment-dots"></i>临时聊天</button>
                                <div class="st-pop-sep"></div>
                                <button type="button" data-import="bind-embedded-worlds"><i class="fa-solid fa-book-bookmark"></i>绑定内嵌世界书</button>
                                <button type="button" data-import="native-manage"><i class="fa-solid fa-address-card"></i>打开角色管理</button>
                            </div>
                        </div>
                        <button type="button" class="st-mob-update-btn" data-act="open-update" title="发现新版本，点击查看更新" hidden>
                            <span class="st-upd-dot" aria-hidden="true"></span>
                            <i class="fa-solid fa-cloud-arrow-down" aria-hidden="true"></i>
                        </button>
                        <button type="button" class="st-char-select-btn st-mob-char-select-btn" data-act="toggle-char-select" title="多选角色卡">
                            <i class="fa-regular fa-square-check"></i>
                            <span class="st-csel-txt">多选</span>
                        </button>
                            </div>
                            <div class="st-mob-chips-bar">
                                <button type="button" class="st-mob-chips-toggle" data-act="toggle-mob-chips" aria-expanded="true" title="收起标签栏">
                                    <i class="fa-solid fa-chevron-up" aria-hidden="true"></i>
                                </button>
                                <div class="st-mob-chips" aria-label="快捷筛选"></div>
                            </div>
                            <button type="button" class="st-mob-chips-tab" data-act="expand-mob-chips" aria-expanded="false" title="展开标签栏" hidden>
                                <i class="fa-solid fa-chevron-down" aria-hidden="true"></i>
                            </button>
                        </div>
                    </div>
                </header>

                <div class="st-active-tags-bar" hidden></div>
                <div class="st-char-batch-bar" hidden></div>
                <div class="st-drag-trash-dock" data-drop-delete-chars="1" hidden></div>

                <div class="st-main-scroll">
                    <div class="st-mob-head-spacer" aria-hidden="true"></div>
                    <div class="st-grid" data-view="cover"></div>
                </div>
            </section>
        </div>`;

    document.body.appendChild(shelf);

    const els = {
        shelf,
        searchWrap: shelf.querySelector('.st-top-search-wrap'),
        search: shelf.querySelector('.st-top-search input'),
        searchClear: shelf.querySelector('.st-search-clear'),
        searchPop: shelf.querySelector('.st-search-pop'),
        resumeBtn: shelf.querySelector('.st-resume-btn'),
        resumeImg: shelf.querySelector('.st-resume-img'),
        resumeName: shelf.querySelector('.st-resume-name'),
        notifBtn: shelf.querySelector('.st-notif-btn'),
        notifDot: shelf.querySelector('.st-notif-btn .st-notif-dot'),
        skinBtn: shelf.querySelector('.st-skin-cycle'),
        col: shelf.querySelector('.st-col'),
        sideScroll: shelf.querySelector('.st-col-scroll'),
        sideVeil: shelf.querySelector('.st-col-veil'),
        tagBatchBar: shelf.querySelector('.st-col-batch-bar'),
        updatePill: shelf.querySelector('.st-update-pill'),
        updatePillTxt: shelf.querySelector('.st-upd-pill-txt'),
        mobUpdateBtn: shelf.querySelector('.st-mob-update-btn'),
        mainHead: shelf.querySelector('.st-main-head'),
        mainHeading: shelf.querySelector('.st-main-heading'),
        mobFoldBtn: shelf.querySelector('.st-mob-fold-btn'),
        mobTray: shelf.querySelector('.st-mob-tray'),
        mobTrayInner: shelf.querySelector('.st-mob-tray-inner'),
        mobHeadSpacer: shelf.querySelector('.st-mob-head-spacer'),
        charSelectBtns: [...shelf.querySelectorAll('.st-char-select-btn')],
        charBatchBar: shelf.querySelector('.st-char-batch-bar'),
        dragTrashDock: shelf.querySelector('.st-drag-trash-dock'),
        mobChipsBar: shelf.querySelector('.st-mob-chips-bar'),
        mobChipsToggle: shelf.querySelector('.st-mob-chips-toggle'),
        mobChipsTab: shelf.querySelector('.st-mob-chips-tab'),
        mobChips: shelf.querySelector('.st-mob-chips'),
        activeTagsBar: shelf.querySelector('.st-active-tags-bar'),
        resizer: shelf.querySelector('.st-col-resizer'),
        title: shelf.querySelector('.st-main-title'),
        count: shelf.querySelector('.st-main-count'),
        viewBtns: [...shelf.querySelectorAll('.st-view-seg [data-view], .st-wpop-view-seg [data-view]')],
        widthBtn: shelf.querySelector('.st-width-btn'),
        widthBtnVal: shelf.querySelector('.st-width-btn-val'),
        widthMenu: shelf.querySelector('.st-width-menu'),
        widthPcIn: shelf.querySelector('.st-wpop-pc-in'),
        widthPcVal: shelf.querySelector('.st-wpop-pc-val'),
        widthPcNow: shelf.querySelector('.st-wpop-pc-now'),
        widthMobIn: shelf.querySelector('.st-wpop-mob-in'),
        widthMobVal: shelf.querySelector('.st-wpop-mob-val'),
        widthMobNow: shelf.querySelector('.st-wpop-mob-now'),
        sortBtn: shelf.querySelector('.st-sort-btn'),
        sortLabel: shelf.querySelector('.st-sort-label'),
        sortMenu: shelf.querySelector('.st-sort-menu'),
        importCaret: shelf.querySelector('.st-split-caret'),
        importMenu: shelf.querySelector('.st-import-menu'),
        mainScroll: shelf.querySelector('.st-main-scroll'),
        grid: shelf.querySelector('.st-grid'),
    };
    state.els = els;

    bindSidebarResizer(els.resizer);

    /* 顶栏交互（角色卡过滤 + 设置项与上层大纲实时检索直达） */
    let searchPopHits = [];
    let searchPopIdx = -1;
    let searchPopTimer = 0;

    const LEVEL_LABELS = {
        module: '模块',
        outline: '分组',
        'sub-outline': '子分组',
        setting: '设置项',
    };

    const highlightSearchMatch = (text, q) => {
        const raw = String(text ?? '');
        const cleanQ = String(q ?? '').trim();
        if (!cleanQ) return esc(raw);
        const tokens = cleanQ.split(/\s+/).filter(Boolean).sort((a, b) => b.length - a.length);
        if (tokens.length === 0) return esc(raw);
        const pattern = new RegExp(`(${tokens.map(t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'ig');
        let out = '';
        let last = 0;
        for (const m of raw.matchAll(pattern)) {
            const idx = m.index ?? 0;
            if (idx > last) out += esc(raw.slice(last, idx));
            out += `<mark>${esc(m[0])}</mark>`;
            last = idx + m[0].length;
        }
        if (last < raw.length) out += esc(raw.slice(last));
        return out;
    };

    const formatHitBreadcrumb = hit => {
        const parts = [];
        if (hit.moduleTitle) parts.push(hit.moduleTitle);
        if (hit.outlineTitle && hit.outlineTitle !== hit.moduleTitle && hit.outlineTitle !== hit.title) {
            parts.push(hit.outlineTitle);
        }
        if (hit.subOutlineTitle && hit.subOutlineTitle !== hit.outlineTitle && hit.subOutlineTitle !== hit.title) {
            parts.push(hit.subOutlineTitle);
        }
        const crumb = parts.join(' › ');
        if (hit.level === 'setting' && hit.desc && hit.desc !== crumb) {
            return crumb ? `${crumb} · ${hit.desc}` : hit.desc;
        }
        return crumb || hit.desc || hit.moduleTitle;
    };

    const positionSettingsSearchPop = () => {
        if (!els.searchPop || els.searchPop.hidden || !els.searchWrap) return;
        const isMob = window.innerWidth <= MOB_BP_PX;
        if (isMob) {
            resetAnchoredPopover(els.searchPop);
            const wrapRect = els.searchWrap.getBoundingClientRect();
            const vh = window.innerHeight || 780;
            const topPx = Math.max(8, Math.round(wrapRect.bottom + 6));
            const maxH = Math.max(120, Math.min(420, vh - topPx - 66));
            els.searchPop.style.top = `${topPx}px`;
            els.searchPop.style.maxHeight = `${maxH}px`;
            return;
        }
        positionAnchoredPopover(els.searchPop, els.searchWrap, {
            align: 'center',
            preferSide: 'bottom',
            gap: 6,
            margin: 10,
            safeBottom: 12,
            maxHeight: 460,
        });
    };

    const closeSettingsSearchPop = () => {
        clearTimeout(searchPopTimer);
        searchPopTimer = 0;
        searchPopHits = [];
        searchPopIdx = -1;
        if (els.searchPop) {
            els.searchPop.hidden = true;
            els.searchPop.innerHTML = '';
            resetAnchoredPopover(els.searchPop);
        }
    };

    const syncSearchPopActive = () => {
        if (!els.searchPop) return;
        const rows = els.searchPop.querySelectorAll('.st-search-hit');
        rows.forEach((row, i) => {
            const on = i === searchPopIdx;
            row.classList.toggle('is-active', on);
            if (on) row.scrollIntoView?.({ block: 'nearest' });
        });
    };

    const renderSettingsSearchPop = () => {
        const q = state.query.trim();
        if (!q || !els.searchPop || document.activeElement !== els.search) {
            if (!q) closeSettingsSearchPop();
            return;
        }
        const wsMod = getLoadedWorkspaceMod();
        if (!wsMod) {
            void ensureWorkspaceMounted().then(mod => {
                if (!mod || !state.mounted || document.activeElement !== els.search) return;
                if (state.query.trim() === q) renderSettingsSearchPop();
            });
            return;
        }
        searchPopHits = wsMod.searchWorkspaceEntries(q, 12);
        searchPopIdx = -1;
        if (searchPopHits.length === 0) {
            closeSettingsSearchPop();
            return;
        }
        els.searchPop.innerHTML = `
            <div class="st-search-pop-head">
                <span><i class="fa-solid fa-sliders"></i> 相关设置</span>
                <span class="st-search-pop-tip">点击直达 (${searchPopHits.length})</span>
            </div>
            <div class="st-search-pop-list">
                ${searchPopHits
                    .map(
                        (hit, idx) => `
                    <button type="button" class="st-search-hit" data-hit-idx="${idx}" role="option">
                        <span class="st-search-hit-ico"><i class="${esc(hit.moduleIcon || 'fa-solid fa-gear')}" aria-hidden="true"></i></span>
                        <span class="st-search-hit-main">
                            <span class="st-search-hit-title">${highlightSearchMatch(hit.title, q)}</span>
                            <span class="st-search-hit-path">${highlightSearchMatch(formatHitBreadcrumb(hit), q)}</span>
                        </span>
                        <span class="st-search-hit-kind is-${esc(hit.level)}">${esc(LEVEL_LABELS[hit.level] || '设置')}</span>
                    </button>`,
                    )
                    .join('')}
            </div>`;
        els.searchPop.hidden = false;
        positionSettingsSearchPop();
    };

    const jumpToSearchHit = idx => {
        const hit = searchPopHits[idx];
        if (!hit) return;
        closeSettingsSearchPop();
        els.search.blur();
        void openWorkspaceLazy(hit.moduleId, { forceOpen: true, target: hit });
    };

    const scheduleSettingsSearchPop = () => {
        clearTimeout(searchPopTimer);
        if (!state.query.trim()) {
            closeSettingsSearchPop();
            return;
        }
        searchPopTimer = window.setTimeout(() => {
            searchPopTimer = 0;
            renderSettingsSearchPop();
        }, SEARCH_DEBOUNCE_MS);
    };

    const scheduleShelfSearchFilter = () => {
        window.clearTimeout(state.searchFilterTimer);
        if (!state.query.trim()) {
            state.searchFilterTimer = 0;
            renderMain(getShelfSnap(), { resetScroll: true });
            return;
        }
        state.searchFilterTimer = window.setTimeout(() => {
            state.searchFilterTimer = 0;
            renderMain(getShelfSnap(), { resetScroll: true });
        }, SEARCH_DEBOUNCE_MS);
    };

    els.searchPop?.addEventListener('mousedown', event => {
        // 阻止点击下拉项时输入框先行失焦关闭列表
        event.preventDefault();
    });

    els.searchPop?.addEventListener('click', event => {
        const btn = event.target.closest('.st-search-hit');
        if (!btn) return;
        jumpToSearchHit(Number(btn.dataset.hitIdx));
    });

    els.search.addEventListener('focus', () => {
        closeActiveWorkspace();
        void ensureWorkspaceMounted();
        if (state.query.trim()) renderSettingsSearchPop();
    });
    els.search.addEventListener('input', () => {
        closeActiveWorkspace();
        state.query = els.search.value;
        els.searchClear.hidden = !state.query;
        scheduleShelfSearchFilter();
        scheduleSettingsSearchPop();
    });
    els.search.addEventListener('keydown', event => {
        if (!els.searchPop || els.searchPop.hidden || searchPopHits.length === 0) return;
        if (event.key === 'ArrowDown') {
            event.preventDefault();
            searchPopIdx = (searchPopIdx + 1) % searchPopHits.length;
            syncSearchPopActive();
        } else if (event.key === 'ArrowUp') {
            event.preventDefault();
            searchPopIdx = searchPopIdx <= 0 ? searchPopHits.length - 1 : searchPopIdx - 1;
            syncSearchPopActive();
        } else if (event.key === 'Enter' && searchPopIdx >= 0) {
            event.preventDefault();
            jumpToSearchHit(searchPopIdx);
        } else if (event.key === 'Escape') {
            event.stopPropagation();
            closeSettingsSearchPop();
        }
    });
    els.searchClear.addEventListener('click', () => {
        window.clearTimeout(state.searchFilterTimer);
        state.searchFilterTimer = 0;
        state.query = '';
        els.search.value = '';
        els.searchClear.hidden = true;
        closeSettingsSearchPop();
        els.search.focus();
        renderMain(getShelfSnap(), { resetScroll: true });
    });
    document.addEventListener('pointerdown', event => {
        if (!els.searchPop || els.searchPop.hidden) return;
        if (els.searchWrap?.contains(event.target)) return;
        closeSettingsSearchPop();
    });

    els.resumeBtn.addEventListener('click', () => {
        const idx = Number(els.resumeBtn.dataset.resumeIdx);
        const chat = els.resumeBtn.dataset.resumeChat || null;
        if (Number.isFinite(idx) && idx >= 0) void openCharacter(idx, chat);
    });

    els.notifBtn?.addEventListener('click', () => {
        openNotificationCenter();
    });
    state.unsubNotifBadge?.();
    state.unsubNotifBadge = onNotificationBadgeChange(snap => {
        if (els.notifBtn) {
            els.notifBtn.hidden = !snap.enabled;
            els.notifBtn.title = snap.showDot ? `通知中心（${snap.unreadCount} 条未读）` : '通知中心';
        }
        if (els.notifDot) {
            els.notifDot.hidden = !snap.showDot;
            els.notifDot.classList.toggle('is-error', Boolean(snap.hasError));
        }
    });

    els.skinBtn.addEventListener('click', () => {
        const cur = getPrefs().skin;
        const next = getNextSkinId(cur);
        setPref('skin', next);
        state.onSkinCycle?.();
        renderTopbar();
    });

    /* 侧栏分组 + 手机快捷芯片 + 临时聊天 + 多选 + 更新提示 + 标签管理交互 */
    const syncUpdatePill = snap => {
        const show = Boolean(snap?.hasUpdate && !snap?.dismissed);
        if (els.updatePill) els.updatePill.hidden = !show;
        if (els.mobUpdateBtn) els.mobUpdateBtn.hidden = !show;
        if (!show) return;
        const ver = snap.remoteVersion && snap.remoteVersion !== '新提交' ? `v${snap.remoteVersion.replace(/^v/i, '')}` : '新版本';
        const tip = `发现 BetterTavern UI ${ver}（当前 v${snap.localVersion}），点击查看更新`;
        if (els.updatePillTxt) {
            els.updatePillTxt.textContent = `有更新 ${ver}`;
        }
        if (els.updatePill) els.updatePill.title = tip;
        if (els.mobUpdateBtn) els.mobUpdateBtn.title = tip;
    };
    syncUpdatePill(getUpdateState());
    state.unsubUpdater?.();
    state.unsubUpdater = onUpdateStateChange(syncUpdatePill);

    els.updatePill?.addEventListener('click', () => openUpdateModal());
    els.mobUpdateBtn?.addEventListener('click', () => openUpdateModal());
    els.mobFoldBtn?.addEventListener('click', () => {
        if (!mobFold.isMobile || mobFold.mode !== 'button') return;
        setMobButtonFolded(!mobFold.buttonFolded, { animate: true, persist: true });
    });
    els.mobChipsToggle?.addEventListener('click', () => {
        setMobChipsCollapsed(true, { persist: true, relayoutVirtual: true });
    });
    els.mobChipsTab?.addEventListener('click', () => {
        setMobChipsCollapsed(false, { persist: true, relayoutVirtual: true });
    });
    for (const btn of els.charSelectBtns) {
        btn.addEventListener('click', () => {
            if (state.charSelectMode) exitCharSelectMode();
            else enterCharSelectMode();
        });
    }
    shelf.querySelector('[data-act="toggle-side"]')?.addEventListener('click', () => {
        setMobileSideOpen(!shelf.classList.contains('is-side-open'));
    });
    shelf.querySelector('[data-act="close-side"]')?.addEventListener('click', () => setMobileSideOpen(false));
    els.sideVeil?.addEventListener('click', () => setMobileSideOpen(false));
    state.unbindSwipe?.();
    state.unbindSwipe = bindSwipeDrawer(shelf, {
        maxWidth: MOB_BP_PX,
        isOpen: () => Boolean(state.els?.shelf?.classList.contains('is-side-open')),
        canOpen: () =>
            isShelfOpen() &&
            !document.body.classList.contains('st-ws-open') &&
            !document.body.classList.contains('st-modal-open') &&
            !state.tagMgrOpen &&
            !state.batchTagOpen &&
            !state.batchDelOpen &&
            !state.batchLoreOpen &&
            state.draggingCharAvatars.length === 0 &&
            state.draggingTagIds.length === 0 &&
            state.openMenu === null,
        canClose: () => isShelfOpen() && !state.tagMgrOpen && !state.batchTagOpen && !state.batchDelOpen && !state.batchLoreOpen,
        onOpen: () => setMobileSideOpen(true),
        onClose: () => setMobileSideOpen(false),
    });

    /* 长按角色卡进入多选（桌面 & 手机通用） */
    bindLongPress(els.grid, {
        selector: '[data-idx]',
        ignoreSelector: 'button, input, a, label',
        onTrigger: card => {
            const avatar = card.dataset.avatar || getCharacters()[Number(card.dataset.idx)]?.avatar;
            if (!avatar) return;
            state.suppressCardClickUntil = Date.now() + 550;
            if (!state.charSelectMode) enterCharSelectMode(avatar);
            else toggleCharSelect(avatar);
        },
    });

    /* 长按左侧标签进入标签多选（桌面 & 手机抽屉通用） */
    bindLongPress(els.sideScroll, {
        selector: '.st-shelf-tag-item',
        ignoreSelector: 'button, input',
        onTrigger: item => {
            const tid = item.dataset.tagId;
            if (!tid) return;
            state.suppressTagClickUntil = Date.now() + 550;
            if (!state.tagSelectMode) enterTagSelectMode(tid);
            else toggleTagSelect(tid);
        },
    });

    const handleFilterClick = event => {
        const actEl = event.target.closest('[data-act]');
        if (actEl) {
            const act = actEl.dataset.act;
            if (act === 'toggle-tag-select') {
                if (state.tagSelectMode) exitTagSelectMode();
                else enterTagSelectMode();
                return;
            }
            if (act === 'create-tag') {
                void promptCreateTag();
                return;
            }
            if (act === 'manage-tags') {
                openTagManager();
                return;
            }
        }
        const tagBtn = event.target.closest('[data-tag]');
        if (tagBtn) {
            if (event.currentTarget === els.sideScroll) {
                if (Date.now() < state.suppressTagClickUntil) return;
                if (state.tagSelectMode) {
                    const tid = tagBtn.dataset.tagId;
                    if (tid) toggleTagSelect(tid, { shiftKey: event.shiftKey });
                    return;
                }
            }
            const tagName = tagBtn.dataset.tag;
            if (!tagName) return;
            const isHiddenTag = getHiddenTagSet().has(tagName);
            if (state.selectedFilterTags.has(tagName)) {
                state.selectedFilterTags.delete(tagName);
            } else {
                state.selectedFilterTags.add(tagName);
                if (isHiddenTag && event.currentTarget === els.sideScroll) {
                    setMobileSideOpen(false);
                }
            }
            const snap = getShelfSnap();
            renderSidebar(snap);
            renderMain(snap, { resetScroll: true });
            return;
        }
        const filterBtn = event.target.closest('[data-filter]');
        if (filterBtn) {
            const f = filterBtn.dataset.filter;
            if (f === 'fav') {
                state.onlyFav = !state.onlyFav;
            } else if (f === 'recent') {
                state.filter = state.filter === 'recent' ? 'all' : 'recent';
            } else {
                state.filter = 'all';
                state.onlyFav = false;
                state.selectedFilterTags.clear();
            }
            setMobileSideOpen(false);
            const snap = getShelfSnap();
            renderSidebar(snap);
            renderMain(snap, { resetScroll: true });
        }
    };
    els.sideScroll.addEventListener('click', handleFilterClick);
    els.sideScroll.addEventListener('keydown', event => {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        const tagItem = event.target.closest('.st-shelf-tag-item');
        if (!tagItem || event.target.closest('button')) return;
        event.preventDefault();
        tagItem.click();
    });
    els.mobChips?.addEventListener('click', handleFilterClick);

    /* 已选多标签胶囊栏：单项移除 / 取消收藏 / AND-OR 切换 / 清空筛选 */
    els.activeTagsBar?.addEventListener('click', event => {
        if (event.target.closest('[data-atag-rm-fav]')) {
            state.onlyFav = false;
            const snap = getShelfSnap();
            renderSidebar(snap);
            renderMain(snap, { resetScroll: true });
            return;
        }
        const unhideBtn = event.target.closest('[data-atag-unhide]');
        if (unhideBtn) {
            toggleHiddenTag(unhideBtn.dataset.atagUnhide, false);
            return;
        }
        const rmBtn = event.target.closest('[data-atag-rm]');
        if (rmBtn) {
            state.selectedFilterTags.delete(rmBtn.dataset.atagRm);
            const snap = getShelfSnap();
            renderSidebar(snap);
            renderMain(snap, { resetScroll: true });
            return;
        }
        const modeBtn = event.target.closest('[data-atag-mode]');
        if (modeBtn) {
            state.tagFilterMode = modeBtn.dataset.atagMode === 'or' ? 'or' : 'and';
            renderMain(getShelfSnap(), { resetScroll: true });
            return;
        }
        if (event.target.closest('[data-atag-clear]')) {
            state.selectedFilterTags.clear();
            state.onlyFav = false;
            state.filter = 'all';
            const snap = getShelfSnap();
            renderSidebar(snap);
            renderMain(snap, { resetScroll: true });
        }
    });

    /* 左侧标签批量操作栏点击 */
    els.tagBatchBar?.addEventListener('click', async event => {
        const colorBtn = event.target.closest('[data-tbar-color]');
        if (colorBtn) {
            const ids = [...state.selectedTagIds];
            if (ids.length === 0) return;
            const n = batchSetTagsColor(ids, colorBtn.dataset.tbarColor || '');
            state.tagBatchColorOpen = false;
            if (n > 0) toast('success', `已更新 ${n} 个标签颜色`);
            renderSidebar();
            return;
        }
        const act = event.target.closest('[data-tbar]')?.dataset.tbar;
        if (!act) return;
        if (act === 'exit') return exitTagSelectMode();
        if (act === 'toggle-all') {
            const all = getShelfSnap().tagList;
            const allSel = all.length > 0 && all.every(t => state.selectedTagIds.has(t.id));
            if (allSel) state.selectedTagIds.clear();
            else for (const t of all) state.selectedTagIds.add(t.id);
            renderSidebar();
            return;
        }
        if (act === 'color') {
            state.tagBatchColorOpen = !state.tagBatchColorOpen;
            renderTagBatchBar();
            return;
        }
        const ids = [...state.selectedTagIds];
        if (ids.length === 0) return;
        if (act === 'apply-to-chars') {
            const tags = getSelectedTagObjects();
            const chars = getSelectedCharacters();
            await batchAttachTagsToCharacters(tags, chars);
            return;
        }
        if (act === 'toggle-hide') {
            const tags = getSelectedTagObjects();
            if (tags.length === 0) return;
            const cur = getPref('hiddenTags');
            const curSet = new Set(cur);
            const allHidden = tags.every(t => curSet.has(t.name));
            const next = allHidden
                ? cur.filter(name => !tags.some(t => t.name === name))
                : [...cur, ...tags.map(t => t.name).filter(name => !curSet.has(name))];
            setPref('hiddenTags', next);
            toast('info', allHidden ? `已取消隐藏 ${tags.length} 个标签` : `已在首页隐藏 ${tags.length} 个标签`);
            if (state.tagMgrOpen) renderTagManager();
            return;
        }
        if (act === 'merge') {
            await batchMergeTags(ids);
            return;
        }
        if (act === 'unbind') {
            const ok = await confirmDialog(
                `确定清空选中的 ${ids.length} 个标签下的全部角色关联吗？（标签本身会保留）`,
                '清空关联',
            );
            if (!ok) return;
            const affected = batchUnbindTagsFromAllChars(ids);
            toast('success', `已移除 ${affected} 张角色卡的所选标签`);
            return;
        }
        if (act === 'delete') {
            const ok = await confirmDialog(
                `确定批量删除选中的 ${ids.length} 个标签吗？\n不会删除任何角色卡。`,
                `删除 ${ids.length} 个标签`,
            );
            if (!ok) return;
            const n = deleteTagsByIds(ids);
            if (n > 0) toast('success', `已批量删除 ${n} 个标签`);
            if (state.selectedTagIds.size === 0) exitTagSelectMode();
        }
    });

    /* 主区角色卡批量操作栏点击 */
    els.charBatchBar?.addEventListener('click', async event => {
        const act = event.target.closest('[data-cbar]')?.dataset.cbar;
        if (!act) return;
        if (act === 'exit') return exitCharSelectMode();
        if (act === 'clear') {
            state.selectedCharAvatars.clear();
            syncCharSelectionDom();
            return;
        }
        if (act === 'select-all') {
            const vis = state.lastVisibleAvatars;
            const allSel = vis.length > 0 && vis.every(av => state.selectedCharAvatars.has(av));
            if (allSel) {
                for (const av of vis) state.selectedCharAvatars.delete(av);
            } else {
                for (const av of vis) state.selectedCharAvatars.add(av);
            }
            syncCharSelectionDom();
            return;
        }
        if (act === 'invert') {
            const vis = state.lastVisibleAvatars;
            for (const av of vis) {
                if (state.selectedCharAvatars.has(av)) state.selectedCharAvatars.delete(av);
                else state.selectedCharAvatars.add(av);
            }
            syncCharSelectionDom();
            return;
        }
        const chars = getSelectedCharacters();
        if (chars.length === 0) return;
        if (act === 'tags') return openBatchTagModal();
        if (act === 'bind-embedded-worlds') {
            return void openBatchLoreModal({
                scope: 'selected',
                avatars: chars.map(c => c.avatar).filter(Boolean),
            });
        }
        if (act === 'remove-cur-tag') {
            if (state.selectedFilterTags.size !== 1) return;
            const singleTagName = [...state.selectedFilterTags][0];
            const tagObj = (getCtx()?.tags ?? []).find(t => t?.name === singleTagName);
            if (tagObj) batchRemoveTagFromCharacters(tagObj, chars);
            return;
        }
        if (act === 'fav') {
            const allFav = chars.every(isFav);
            await batchSetFavoriteCharacters(chars, !allFav);
            return;
        }
        if (act === 'delete') {
            await openBatchDeleteModal(chars.map(c => c.avatar));
        }
    });

    /* 拖拽角色卡（单选与多选批量拖动 -> 左侧标签/收藏/新建/删除） */
    els.grid.addEventListener('dragstart', event => {
        const card = event.target.closest('[data-idx]');
        if (!card || event.target.closest('button')) {
            event.preventDefault();
            return;
        }
        const idx = Number(card.dataset.idx);
        const ch = getCharacters()[idx];
        if (!Number.isFinite(idx) || !ch?.avatar) {
            event.preventDefault();
            return;
        }

        const dragAvatars =
            state.charSelectMode && state.selectedCharAvatars.has(ch.avatar)
                ? [...state.selectedCharAvatars]
                : [ch.avatar];

        state.draggingCharAvatars = dragAvatars;
        if (event.dataTransfer) {
            event.dataTransfer.effectAllowed = 'copyMove';
            event.dataTransfer.setData('application/x-st-char-idx', String(idx));
            event.dataTransfer.setData('application/x-st-char-avatars', JSON.stringify(dragAvatars));
            if (dragAvatars.length > 1) {
                const ghost = createDragGhost(`正在拖动 ${dragAvatars.length} 张角色卡`);
                try {
                    event.dataTransfer.setDragImage(ghost, 20, 18);
                } catch {
                    /* 忽略 */
                }
            }
        }

        const avSet = new Set(dragAvatars);
        els.grid.querySelectorAll('[data-avatar]').forEach(el => {
            if (avSet.has(el.dataset.avatar)) el.classList.add('is-dragging');
        });
        document.body.classList.add('st-dragging-card');
        requestAnimationFrame(() => {
            if (state.draggingCharAvatars.length === 0) return;
            renderSidebar();
            renderCharBatchBar();
        });
    });

    /* 拖拽左侧标签（单选与多选批量拖动 -> 左侧排序 / 删除区 / 拖到角色卡批量打标） */
    els.sideScroll.addEventListener('dragstart', event => {
        const item = event.target.closest('.st-shelf-tag-item');
        if (!item || event.target.closest('button')) {
            event.preventDefault();
            return;
        }
        const tid = item.dataset.tagId;
        if (!tid) {
            event.preventDefault();
            return;
        }

        const dragIds =
            state.tagSelectMode && state.selectedTagIds.has(tid)
                ? [...state.selectedTagIds]
                : [tid];

        state.draggingTagIds = dragIds;
        if (event.dataTransfer) {
            event.dataTransfer.effectAllowed = 'copyMove';
            event.dataTransfer.setData('application/x-st-tag-ids', JSON.stringify(dragIds));
            if (dragIds.length > 1) {
                const ghost = createDragGhost(`正在拖动 ${dragIds.length} 个标签`);
                try {
                    event.dataTransfer.setDragImage(ghost, 20, 18);
                } catch {
                    /* 忽略 */
                }
            }
        }

        const idSet = new Set(dragIds);
        els.sideScroll.querySelectorAll('.st-shelf-tag-item').forEach(el => {
            if (idSet.has(el.dataset.tagId)) el.classList.add('is-dragging');
        });
        document.body.classList.add('st-dragging-tag');
        requestAnimationFrame(() => {
            if (state.draggingTagIds.length === 0) return;
            renderTagBatchBar();
        });
    });

    const cleanupAllDrags = () => {
        clearCardDragState();
        clearTagDragState();
    };
    els.grid.addEventListener('dragend', cleanupAllDrags);
    els.sideScroll.addEventListener('dragend', cleanupAllDrags);
    window.addEventListener('dragend', cleanupAllDrags);
    window.addEventListener('blur', cleanupAllDrags);

    const resolveDraggedChars = event => {
        let avatars = [...state.draggingCharAvatars];
        if (avatars.length === 0) {
            try {
                const parsed = JSON.parse(event.dataTransfer?.getData('application/x-st-char-avatars') || '[]');
                if (Array.isArray(parsed)) avatars = parsed.filter(Boolean);
            } catch {
                /* 忽略 */
            }
        }
        if (avatars.length === 0) {
            const rawIdx = Number(event.dataTransfer?.getData('application/x-st-char-idx'));
            const fallback = Number.isFinite(rawIdx) ? getCharacters()[rawIdx] : null;
            if (fallback?.avatar) avatars = [fallback.avatar];
        }
        const avSet = new Set(avatars);
        return getCharacters().filter(c => c?.avatar && avSet.has(c.avatar));
    };

    const resolveDraggedTagIds = event => {
        if (state.draggingTagIds.length > 0) return [...state.draggingTagIds];
        try {
            const parsed = JSON.parse(event.dataTransfer?.getData('application/x-st-tag-ids') || '[]');
            return Array.isArray(parsed) ? parsed.filter(Boolean) : [];
        } catch {
            return [];
        }
    };

    /* 左侧栏投放：接收角色卡（打标/收藏/新建）或接收标签（拖拽排序/删除） */
    const charDropSelector = '[data-drop-tag], [data-drop-fav], [data-drop-create-tag]';
    els.col.addEventListener('dragover', event => {
        if (state.draggingCharAvatars.length > 0 || document.body.classList.contains('st-dragging-card')) {
            const target = event.target.closest(charDropSelector);
            els.col.querySelectorAll('.is-drop-over').forEach(el => {
                if (el !== target) el.classList.remove('is-drop-over');
            });
            if (!target) return;
            event.preventDefault();
            if (event.dataTransfer) event.dataTransfer.dropEffect = 'copy';
            target.classList.add('is-drop-over');
            return;
        }

        if (state.draggingTagIds.length > 0 || document.body.classList.contains('st-dragging-tag')) {
            const trash = event.target.closest('[data-drop-delete-tags]');
            const tagTarget = event.target.closest('[data-drop-tag-order]');
            els.col
                .querySelectorAll('.is-drop-over, .is-drop-before, .is-drop-after')
                .forEach(el => el.classList.remove('is-drop-over', 'is-drop-before', 'is-drop-after'));
            if (trash) {
                event.preventDefault();
                if (event.dataTransfer) event.dataTransfer.dropEffect = 'move';
                trash.classList.add('is-drop-over');
                return;
            }
            if (tagTarget && !state.draggingTagIds.includes(tagTarget.dataset.tagId)) {
                event.preventDefault();
                if (event.dataTransfer) event.dataTransfer.dropEffect = 'move';
                const rect = tagTarget.getBoundingClientRect();
                const after = event.clientY > rect.top + rect.height / 2;
                tagTarget.classList.add(after ? 'is-drop-after' : 'is-drop-before');
            }
        }
    });

    els.col.addEventListener('dragleave', event => {
        const target = event.target.closest(`${charDropSelector}, [data-drop-delete-tags], [data-drop-tag-order]`);
        if (target && !target.contains(event.relatedTarget)) {
            target.classList.remove('is-drop-over', 'is-drop-before', 'is-drop-after');
        }
    });

    els.col.addEventListener('drop', async event => {
        if (state.draggingTagIds.length > 0 || document.body.classList.contains('st-dragging-tag')) {
            const draggedIds = resolveDraggedTagIds(event);
            const trash = event.target.closest('[data-drop-delete-tags]');
            const tagTarget = event.target.closest('[data-drop-tag-order]');
            if (draggedIds.length === 0 || (!trash && !tagTarget)) return;
            event.preventDefault();
            event.stopPropagation();
            const dropAfter = tagTarget
                ? event.clientY > tagTarget.getBoundingClientRect().top + tagTarget.getBoundingClientRect().height / 2
                : false;
            const targetId = tagTarget?.dataset.tagId;
            clearTagDragState();

            if (trash) {
                const ok = await confirmDialog(
                    `确定删除拖入的 ${draggedIds.length} 个标签吗？\n不会删除任何角色卡。`,
                    `删除 ${draggedIds.length} 个标签`,
                );
                if (ok) {
                    const n = deleteTagsByIds(draggedIds);
                    if (n > 0) toast('success', `已删除 ${n} 个标签`);
                }
                return;
            }
            if (targetId && !draggedIds.includes(targetId)) {
                reorderShelfTags(draggedIds, targetId, dropAfter ? 'after' : 'before');
            }
            return;
        }

        const target = event.target.closest(charDropSelector);
        if (!target) return;
        const chars = resolveDraggedChars(event);
        if (chars.length === 0) return;

        event.preventDefault();
        event.stopPropagation();
        clearCardDragState();

        if (target.dataset.dropFav) {
            void batchSetFavoriteCharacters(chars, true);
            return;
        }
        if (target.dataset.dropCreateTag) {
            void promptCreateTag({ attachToChars: chars });
            return;
        }
        const tagId = target.dataset.tagId;
        const tagName = target.dataset.dropTag;
        const ctx = getCtx();
        const tagObj =
            (ctx?.tags ?? []).find(t => t?.id === tagId) ??
            (ctx?.tags ?? []).find(t => t?.name === tagName);
        if (tagObj) {
            void batchAttachTagsToCharacters([tagObj], chars);
        }
    });

    /* 悬浮拖拽删除投放区：拖动单张或多选角色卡到此弹出安全删除确认 */
    els.dragTrashDock?.addEventListener('dragover', event => {
        if (state.draggingCharAvatars.length === 0 && !document.body.classList.contains('st-dragging-card')) return;
        event.preventDefault();
        if (event.dataTransfer) event.dataTransfer.dropEffect = 'move';
        els.dragTrashDock.classList.add('is-drop-over');
    });
    els.dragTrashDock?.addEventListener('dragleave', event => {
        if (!els.dragTrashDock.contains(event.relatedTarget)) {
            els.dragTrashDock.classList.remove('is-drop-over');
        }
    });
    els.dragTrashDock?.addEventListener('drop', event => {
        const chars = resolveDraggedChars(event);
        if (chars.length === 0) return;
        event.preventDefault();
        event.stopPropagation();
        clearCardDragState();
        void openBatchDeleteModal(chars.map(c => c.avatar));
    });

    /* 主区卡片投放：接收从左侧拖来的单个或多个标签直接给卡片批量打标 */
    els.grid.addEventListener('dragover', event => {
        if (state.draggingTagIds.length === 0 && !document.body.classList.contains('st-dragging-tag')) return;
        const card = event.target.closest('[data-idx]');
        els.grid.querySelectorAll('.is-tag-drop-target').forEach(el => {
            if (el !== card) el.classList.remove('is-tag-drop-target');
        });
        if (!card) return;
        event.preventDefault();
        if (event.dataTransfer) event.dataTransfer.dropEffect = 'copy';
        card.classList.add('is-tag-drop-target');
    });
    els.grid.addEventListener('dragleave', event => {
        const card = event.target.closest('[data-idx]');
        if (card && !card.contains(event.relatedTarget)) card.classList.remove('is-tag-drop-target');
    });
    els.grid.addEventListener('drop', event => {
        if (state.draggingTagIds.length === 0 && !document.body.classList.contains('st-dragging-tag')) return;
        const card = event.target.closest('[data-idx]');
        if (!card) return;
        const tagIds = resolveDraggedTagIds(event);
        if (tagIds.length === 0) return;
        event.preventDefault();
        event.stopPropagation();
        clearTagDragState();

        const idx = Number(card.dataset.idx);
        const ch = getCharacters()[idx];
        if (!ch?.avatar) return;
        const ctx = getCtx();
        const tagObjs = (ctx?.tags ?? []).filter(t => t?.id && tagIds.includes(t.id));
        if (tagObjs.length === 0) return;

        // 若目标卡已在多选集合中，批量给所有已选角色卡打上这些标签
        const targets =
            state.charSelectMode && state.selectedCharAvatars.has(ch.avatar)
                ? getSelectedCharacters()
                : [ch];
        void batchAttachTagsToCharacters(tagObjs, targets);
    });

    /* 虚拟滚动主区监听 + 视口尺寸/侧栏宽度变化自适应重排 + 手机端工具栏折叠控制 */
    els.mainScroll.addEventListener('scroll', handleMainScroll, { passive: true });

    mobFold.buttonFolded = readMobButtonFolded();
    mobFold.chipsCollapsed = readMobChipsCollapsed();
    syncMobToolbarMode({ resetFold: true, relayoutVirtual: false });

    if (typeof ResizeObserver === 'function') {
        vgrid.resizeObs?.disconnect();
        vgrid.resizeObs = new ResizeObserver(() => {
            if (!state.els || !isShelfOpen()) return;
            scheduleVirtualRelayout();
        });
        vgrid.resizeObs.observe(els.mainScroll);

        mobFold.trayResizeObs?.disconnect();
        mobFold.trayResizeObs = new ResizeObserver(() => {
            if (!state.els || !isShelfOpen()) return;
            measureMobTrayMetrics({ relayoutVirtual: true });
        });
        if (els.mobTrayInner) mobFold.trayResizeObs.observe(els.mobTrayInner);

        mobFold.pinnedResizeObs?.disconnect();
        mobFold.pinnedResizeObs = new ResizeObserver(() => {
            if (!state.els || !isShelfOpen()) return;
            measureMobTrayMetrics({ relayoutVirtual: false });
        });
        if (els.mainHead) mobFold.pinnedResizeObs.observe(els.mainHead);
        if (els.activeTagsBar) mobFold.pinnedResizeObs.observe(els.activeTagsBar);
        if (els.charBatchBar) mobFold.pinnedResizeObs.observe(els.charBatchBar);
    }

    /* 视口尺寸变化时自动在桌面/手机端单卡宽度与工具栏模式之间切换 */
    state.onWindowResizeHandler = () => {
        if (!state.els || !isShelfOpen()) return;
        state.els.grid.style.setProperty('--st-card-w', `${getEffectiveCardWidth(getPrefs())}px`);
        syncWidthPopoverUI();
        syncMobToolbarMode({ resetFold: window.innerWidth > MOB_BP_PX, relayoutVirtual: true });
        if (state.openMenu) positionOpenMenu();
        if (state.els.searchPop && !state.els.searchPop.hidden) positionSettingsSearchPop();
        scheduleVirtualRelayout();
    };
    window.addEventListener('resize', state.onWindowResizeHandler, { passive: true });

    state.onCacheClearedHandler = () => {
        mobFold.buttonFolded = false;
        setMobButtonFolded(false, { animate: false, persist: false });
        setMobChipsCollapsed(false, { persist: false, relayoutVirtual: true });
    };
    window.addEventListener('btu:local-cache-cleared', state.onCacheClearedHandler);

    /* 工具栏 */
    for (const btn of els.viewBtns) {
        btn.addEventListener('click', () => setPref('view', btn.dataset.view));
    }

    /* 封面墙单卡宽度弹出面板（电脑端 / 手机端独立设置，实时预览） */
    els.widthBtn?.addEventListener('click', event => {
        event.stopPropagation();
        setOpenMenu(state.openMenu === 'width' ? null : 'width');
    });
    els.widthMenu?.addEventListener('click', event => {
        event.stopPropagation();
        const resetBtn = event.target.closest('[data-wpop-reset]');
        if (resetBtn) {
            setPref('cardWidthDesktop', 156);
            setPref('cardWidthMobile', 108);
            syncWidthPopoverUI();
            return;
        }
        const presetBtn = event.target.closest('[data-wpreset]');
        if (presetBtn) {
            const p = presetBtn.dataset.wpreset;
            const isMob = window.innerWidth <= 768;
            if (isMob) {
                setPref('cardWidthMobile', p === 'compact' ? 92 : p === 'large' ? 148 : 108);
            } else {
                setPref('cardWidthDesktop', p === 'compact' ? 132 : p === 'large' ? 204 : 156);
            }
            syncWidthPopoverUI();
        }
    });
    els.widthPcIn?.addEventListener('input', () => {
        const v = Number(els.widthPcIn.value);
        setPref('cardWidthDesktop', v);
        syncWidthPopoverUI();
    });
    els.widthMobIn?.addEventListener('input', () => {
        const v = Number(els.widthMobIn.value);
        setPref('cardWidthMobile', v);
        syncWidthPopoverUI();
    });

    els.sortBtn.addEventListener('click', event => {
        event.stopPropagation();
        setOpenMenu(state.openMenu === 'sort' ? null : 'sort');
    });
    els.sortMenu.addEventListener('click', event => {
        const btn = event.target.closest('[data-sort]');
        if (!btn) return;
        const nextSort = btn.dataset.sort;
        const sameSort = nextSort === state.sort;
        if (nextSort === 'random') state.randomRanks.clear();
        state.sort = nextSort;
        setPref('shelfSort', nextSort);
        setOpenMenu(null);
        if (sameSort) renderMain(getShelfSnap(), { resetScroll: true });
    });

    shelf.querySelector('.st-split-main').addEventListener('click', () => triggerImportAction('batch'));
    els.importCaret.addEventListener('click', event => {
        event.stopPropagation();
        setOpenMenu(state.openMenu === 'import' ? null : 'import');
    });
    els.importMenu.addEventListener('click', event => {
        const btn = event.target.closest('[data-import]');
        if (!btn) return;
        triggerImportAction(btn.dataset.import);
    });

    document.addEventListener('click', () => {
        if (state.openMenu) setOpenMenu(null);
    });

    /* 角色卡交互（多选模式点击切换勾选；常规模式精准区分世界书/存档/详情/整卡点击） */
    els.grid.addEventListener('click', event => {
        if (Date.now() < state.suppressCardClickUntil) {
            event.preventDefault();
            return;
        }
        if (event.target.closest('[data-act="jump-hidden-sidebar"]')) {
            event.preventDefault();
            event.stopPropagation();
            jumpToHiddenTagsInSidebar();
            return;
        }
        const card = event.target.closest('[data-idx]');
        if (!card) return;
        const idx = Number(card.dataset.idx);
        const avatar = card.dataset.avatar || getCharacters()[idx]?.avatar;
        if (state.charSelectMode) {
            event.preventDefault();
            event.stopPropagation();
            if (avatar) toggleCharSelect(avatar, { shiftKey: event.shiftKey });
            return;
        }
        const actTarget = event.target.closest('[data-act]');
        const act = actTarget?.dataset.act;
        if (act && act !== 'card') {
            event.stopPropagation();
            handleCardAct(idx, act, actTarget);
            return;
        }
        handleCardAct(idx, null, null);
    });

    els.grid.addEventListener('keydown', event => {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        if (event.target.closest('[data-act="jump-hidden-sidebar"]')) {
            event.preventDefault();
            jumpToHiddenTagsInSidebar();
            return;
        }
        const card = event.target.closest('[data-idx]');
        if (!card || event.target.closest('button')) return;
        event.preventDefault();
        const idx = Number(card.dataset.idx);
        if (state.charSelectMode) {
            const avatar = card.dataset.avatar || getCharacters()[idx]?.avatar;
            if (avatar) toggleCharSelect(avatar, { shiftKey: event.shiftKey });
            return;
        }
        handleCardAct(idx, null, null);
    });

    els.grid.addEventListener(
        'error',
        event => {
            const img = event.target;
            if (img instanceof HTMLImageElement && img.classList.contains('st-book-img')) {
                img.classList.add('is-broken');
            }
        },
        true,
    );

    /* Esc 关闭菜单、批量弹窗、多选模式、标签管理或详情 */
    document.addEventListener('keydown', event => {
        if (event.key !== 'Escape') return;
        if (state.openMenu) {
            setOpenMenu(null);
            return;
        }
        if (state.batchLoreOpen) {
            closeBatchLoreModal();
            return;
        }
        if (state.batchDelOpen) {
            closeBatchDeleteModal();
            return;
        }
        if (state.batchTagOpen) {
            closeBatchTagModal();
            return;
        }
        if (state.tagMgrOpen) {
            closeTagManager();
            return;
        }
        if (isDetailOpenLazy()) {
            handleDetailBackLazy();
            return;
        }
        if (state.charSelectMode) {
            exitCharSelectMode();
            return;
        }
        if (state.tagSelectMode) {
            exitTagSelectMode();
        }
    });

    let lastPrefsSnap = { ...getPrefs() };
    onPrefsChange(prefs => {
        const prev = lastPrefsSnap;
        lastPrefsSnap = { ...prefs };

        state.sort = prefs.shelfSort || 'recent';
        if (Number.isFinite(prefs.sidebarWidth) && state.els?.shelf && prefs.sidebarWidth !== prev.sidebarWidth) {
            state.els.shelf.style.setProperty('--st-col-w', `${prefs.sidebarWidth}px`);
        }

        const cardWChanged =
            prefs.cardWidthDesktop !== prev.cardWidthDesktop || prefs.cardWidthMobile !== prev.cardWidthMobile;
        if (cardWChanged && state.els?.grid) {
            state.els.grid.style.setProperty('--st-card-w', `${getEffectiveCardWidth(prefs)}px`);
            syncWidthPopoverUI();
            if (isShelfOpen() && vgrid.active && !state.resizeRafId) {
                state.resizeRafId = requestAnimationFrame(() => {
                    state.resizeRafId = 0;
                    if (!state.els || !isShelfOpen() || !vgrid.active) return;
                    vgrid.prefsSnap = { ...getPrefs() };
                    renderVirtualWindow({ forceFull: false });
                });
            }
        }

        const mobToolbarModeChanged = prefs.shelfMobToolbarMode !== prev.shelfMobToolbarMode;
        if (mobToolbarModeChanged) {
            syncMobToolbarMode({ resetFold: true, relayoutVirtual: isShelfOpen() });
        }

        const skinChanged =
            prefs.skin !== prev.skin ||
            prefs.skinScope !== prev.skinScope ||
            JSON.stringify(prefs.skinOptions?.[prefs.skin] || null) !==
                JSON.stringify(prev.skinOptions?.[prev.skin] || null);
        const hiddenTagsChanged =
            (prefs.hiddenTags || []).join('\u0001') !== (prev.hiddenTags || []).join('\u0001');
        const resetOrderChanged = prefs.view !== prev.view || prefs.shelfSort !== prev.shelfSort;
        const mainChanged =
            resetOrderChanged ||
            hiddenTagsChanged ||
            prefs.showBadge !== prev.showBadge ||
            prefs.showTime !== prev.showTime;

        if (!isShelfOpen()) {
            if (mainChanged || skinChanged || mobToolbarModeChanged) state.dirty = true;
            return;
        }
        if (skinChanged) {
            vgrid.strideCache.clear();
            renderTopbar();
            if (vgrid.active) {
                vgrid.prefsSnap = { ...getPrefs() };
                renderVirtualWindow({ forceFull: false });
            }
        }
        if (hiddenTagsChanged) {
            const snap = getShelfSnap();
            renderSidebar(snap);
            renderMain(snap, { resetScroll: false });
            return;
        }
        if (mainChanged) renderMain(getShelfSnap(), { resetScroll: resetOrderChanged });
    });

    onStatsChange(() => {
        if (state.cachedSnap) {
            for (const row of state.cachedSnap.items) {
                row.stats = getCharStats(row.avatar);
            }
        }
        if (isShelfOpen()) renderMain();
    });
}

export function initShelf({ onSkinCycle, onOpenWorldInfo, onOpenBatchImport, onOpenNativeChars } = {}) {
    if (state.mounted) return;
    state.mounted = true;
    state.onSkinCycle = onSkinCycle ?? null;
    state.onOpenWorldInfo = onOpenWorldInfo ?? null;
    state.onOpenBatchImport = onOpenBatchImport ?? null;
    state.onOpenNativeChars = onOpenNativeChars ?? null;

    document.getElementById(SHELF_ID)?.remove();
    buildDom();

    configureDetailLazy({
        onOpenChat: (idx, fileName) => void openCharacter(idx, fileName),
        onNewChat: idx => void startNewCharacterChat(idx),
        onOpenTimeline: idx => void openTimelineLazy(idx),
        onOpenWorldInfo: name => state.onOpenWorldInfo?.(name),
        onOpenNativeChars: () => state.onOpenNativeChars?.(),
        onChanged: () => render(),
    });

    configureTimelineLazy({
        onOpenChat: (idx, fileName, opts) => void openCharacter(idx, fileName, opts),
        onChanged: () => render(),
    });

    void openShelf({ skipCloseChat: true });
}

export function destroyShelf() {
    if (!state.mounted) return;
    window.clearTimeout(state.searchFilterTimer);
    state.searchFilterTimer = 0;
    window.clearTimeout(vgrid.fastScrollIdleTimer);
    vgrid.fastScrollIdleTimer = 0;
    cancelCoverWarmup();
    vgrid.warmedUrls.clear();
    if (state.resizeRafId) {
        cancelAnimationFrame(state.resizeRafId);
        state.resizeRafId = 0;
    }
    vgrid.resizeObs?.disconnect();
    vgrid.resizeObs = null;
    cancelMobScrollVisualRaf();
    cancelMobButtonAnim();
    mobFold.trayResizeObs?.disconnect();
    mobFold.trayResizeObs = null;
    mobFold.pinnedResizeObs?.disconnect();
    mobFold.pinnedResizeObs = null;
    mobFold.trayHeight = 0;
    mobFold.pinnedExtra = 0;
    mobFold.scrollCollapsed = false;
    mobFold.scrollFloating = false;
    mobFold.lastScrollTop = 0;
    mobFold.scrollDir = 0;
    mobFold.scrollAccum = 0;
    mobFold.suppressScrollUntil = 0;
    if (state.onWindowResizeHandler) {
        window.removeEventListener('resize', state.onWindowResizeHandler);
        state.onWindowResizeHandler = null;
    }
    if (state.onCacheClearedHandler) {
        window.removeEventListener('btu:local-cache-cleared', state.onCacheClearedHandler);
        state.onCacheClearedHandler = null;
    }
    state.unbindSwipe?.();
    state.unbindSwipe = null;
    if (state.els?.shelf) {
        state.els.shelf.style.removeProperty('--st-mob-tray-h');
        state.els.shelf.style.removeProperty('--st-mob-pinned-extra');
        delete state.els.shelf.dataset.mobToolbarMode;
    }
    state.els?.mobTray?.classList.remove(
        'is-mob-tray-collapsed',
        'is-mob-tray-floating',
        'is-mob-tray-folded',
        'is-mob-tray-animating',
        'has-open-menu',
    );
    state.els?.mobChipsBar?.classList.remove('is-chips-collapsed');
    state.els?.mainHeading?.classList.remove('has-mob-tray-scrolled', 'has-mob-tray-floating');
    vgrid.active = false;
    vgrid.rows = [];
    vgrid.strideCache.clear();
    vgrid.baseStyleCache.clear();
    state.cachedSnap = null;
    state.lastVisibleRows = [];
    state.lastVisibleAvatars = [];
    unmountDetailLazy();
    unmountTimelineLazy();
    state.tagMgrEl?.remove();
    state.tagMgrEl = null;
    state.tagMgrOpen = false;
    state.batchTagEl?.remove();
    state.batchTagEl = null;
    state.batchTagOpen = false;
    state.batchDelEl?.remove();
    state.batchDelEl = null;
    state.batchDelOpen = false;
    state.batchLoreEl?.remove();
    state.batchLoreEl = null;
    state.batchLoreOpen = false;
    state.batchLoreBusy = false;
    state.batchLoreScanning = false;
    state.batchLoreScanSeq += 1;
    state.batchLoreItems = [];
    state.batchLoreBookCache.clear();
    state.batchLoreSelected.clear();
    state.charSelectMode = false;
    state.selectedCharAvatars.clear();
    state.tagSelectMode = false;
    state.selectedTagIds.clear();
    clearCardDragState();
    clearTagDragState();
    state.unsubUpdater?.();
    state.unsubUpdater = null;
    state.unsubNotifBadge?.();
    state.unsubNotifBadge = null;
    state.els?.shelf.remove();
    state.els = null;
    state.mounted = false;
    document.body.classList.remove('st-shelf-open', 'st-shelf-exiting');
    syncPopupSkinState();
    setChatHidden(false);
    setChromeMode('read');
}
