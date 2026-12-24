/**
 * 分支与存档可视化时间线浮动弹窗（#st-timeline-modal）
 *
 * 特性：
 *   - 非模态独立浮窗：无全屏遮罩，点击画框外不会关闭，可在书架页与阅读页自由拖动与缩放尺寸。
 *   - 屏幕空间矢量坐标渲染：平移与缩放绝不对文字层做 CSS scale 拉伸，任意缩放比下字体始终锐利清晰。
 *   - 公共前缀自动归并：把原生分支、检查点、重命名存档与同开场白新存档自动串成一棵清晰脉络树。
 *   - 长分支高效选楼层：点击折叠胶囊或侧栏「沿线楼层」即可按楼层号/关键词快速定位任意楼层并一键新建分支。
 *   - 突出标注用户自定义命名的分支与新存档（分叉口浮标 + 末端铭牌，严格几何防重叠）。
 */

import { esc, getCtx, isTauriTavern, relTime } from './util.js';
import {
    fetchCharacterChats,
    removeChatFromStats,
    renameChatInStats,
    getCharStats,
    formatWordCount,
} from './stats.js';

const MODAL_ID = 'st-timeline-modal';
const PREF_KEY = 'better-tavern-ui:timeline-prefs:v1';
const INITIAL_FETCH_LIMIT = 28;
const FETCH_CONCURRENCY = 5;

// 低饱和书签色板（兼顾浅色文库纸与深色暮色纸对比度）
const TRACK_PALETTE = [
    '#5c85d6', // 雾蓝
    '#c9785d', // 陶红
    '#4f9e82', // 青苔
    '#9a76c7', // 丁香
    '#c79346', // 琥珀
    '#529ab2', // 湖青
    '#be6e91', // 梅粉
    '#79985a', // 橄榄
];

let root = null;
let refs = null;
let isOpenState = false;
let isMaximized = false;
let currentIdx = null;
let currentAvatar = '';
let currentCharName = '';

let allChatSummaries = [];
let loadedLimit = INITIAL_FETCH_LIMIT;
let loadedChats = [];
let loadSeq = 0;
let loadingProgress = { active: false, done: 0, total: 0 };
let busyAction = false;

// 视图与交互状态
let orientation = 'horizontal'; // 'horizontal' | 'vertical'
let viewMode = 'compact'; // 'compact' | 'full'
let searchQuery = '';
let expandedChains = new Set();
let selectedNodeId = null; // 可指向 Trie 真实节点，或折叠区选中某个真实节点 ID
let selectedCapsuleId = null; // 当前点击的折叠胶囊 display id
let activeChatFile = ''; // 当前高亮追踪的存档名
let inspectorOpen = false;
let inspectorTab = 'node'; // 'node' | 'floors' | 'segment'
let floorFilterQuery = '';

// 布局缓存
let trieRoot = null;
let trieNodeById = new Map();
let displayRoot = null;
let layoutData = null; // { nodes, edges, width, height, nodeById, searchHits }

// 画布平移与缩放状态（世界坐标 -> 屏幕坐标：sx = panX + wx * zoom）
let panX = 48;
let panY = 48;
let zoom = 1;
let needsAutoFit = true;

// 浮窗几何位置记忆
let winRect = null;
let savedRectBeforeMax = null;

// 会话级聊天内容缓存
const payloadCache = new Map();

// 外部回调
let onOpenChat = null;
let onChanged = null;
let scriptModCache = null;

async function getScriptMod() {
    if (!scriptModCache) scriptModCache = await import('/script.js');
    return scriptModCache;
}

function toast(level, msg) {
    try {
        globalThis.toastr?.[level]?.(msg);
    } catch {
        /* 忽略 */
    }
}

function isMobileViewport() {
    return window.innerWidth <= 768;
}

function getChar(idx = currentIdx) {
    if (idx === null || idx === undefined) return null;
    return getCtx()?.characters?.[idx] ?? null;
}

function isCurrentActiveChar(idx = currentIdx) {
    const raw = getCtx()?.characterId;
    if (raw === undefined || raw === null || raw === '') return false;
    return Number(raw) === Number(idx);
}

function loadPrefs() {
    try {
        const raw = JSON.parse(localStorage.getItem(PREF_KEY) || '{}');
        if (raw?.orientation === 'vertical' || raw?.orientation === 'horizontal') {
            orientation = raw.orientation;
        }
        if (raw?.viewMode === 'full' || raw?.viewMode === 'compact') {
            viewMode = raw.viewMode;
        }
        if (raw?.rect && typeof raw.rect === 'object') {
            const { left, top, width, height } = raw.rect;
            if ([left, top, width, height].every(n => Number.isFinite(n))) {
                winRect = { left, top, width, height };
            }
        }
    } catch {
        /* 忽略 */
    }
}

function savePrefs() {
    try {
        localStorage.setItem(
            PREF_KEY,
            JSON.stringify({
                orientation,
                viewMode,
                rect: winRect,
            }),
        );
    } catch {
        /* 忽略 */
    }
}

function makeUuid() {
    const ctx = getCtx();
    if (typeof ctx?.uuidv4 === 'function') return ctx.uuidv4();
    if (typeof globalThis.crypto?.randomUUID === 'function') return globalThis.crypto.randomUUID();
    return `tl-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

/* ------------------------------------------------------------------ */
/* 存档命名分析（精准区分用户自定义命名 vs 酒馆默认时间戳名）               */
/* ------------------------------------------------------------------ */

function truncateLabel(str, maxLen = 18) {
    const text = String(str ?? '').trim();
    if (text.length <= maxLen) return text;
    return `${text.slice(0, maxLen - 1)}…`;
}

function normalizeNameForCompare(str) {
    return String(str ?? '')
        .replace(/[\\/:*?"<>|]+/g, '')
        .replace(/\s+/g, ' ')
        .trim()
        .toLowerCase();
}

function analyzeChatLabel(fileName, charName) {
    const clean = String(fileName ?? '').replace(/\.jsonl$/i, '').trim();

    let kind = 'chat'; // 'chat' | 'branch' | 'checkpoint'
    let suffixTag = '';
    let base = clean;

    const branchTail = base.match(/^(.*?)\s*-\s*Branch\s*#(\d+)$/i);
    const branchHead = !branchTail ? base.match(/^Branch\s*#(\d+)\s*-\s*(.*)$/i) : null;
    const cpTail = !branchTail && !branchHead ? base.match(/^(.*?)\s*-\s*Checkpoint\s*#(\d+)$/i) : null;
    const cpHead = !branchTail && !branchHead && !cpTail ? base.match(/^Checkpoint\s*#(\d+)\s*-\s*(.*)$/i) : null;

    if (branchTail) {
        kind = 'branch';
        base = branchTail[1].trim();
        suffixTag = `分支 #${branchTail[2]}`;
    } else if (branchHead) {
        kind = 'branch';
        base = branchHead[2].trim();
        suffixTag = `分支 #${branchHead[1]}`;
    } else if (cpTail) {
        kind = 'checkpoint';
        base = cpTail[1].trim();
        suffixTag = `检查点 #${cpTail[2]}`;
    } else if (cpHead) {
        kind = 'checkpoint';
        base = cpHead[2].trim();
        suffixTag = `检查点 #${cpHead[1]}`;
    }

    // 匹配酒馆所有常见默认时间戳格式：
    //   "角色名 - 2026-12-22@01h12m05s"
    //   "角色名 - 2026-12-22 @01h 12m 05s 123ms"
    //   "角色名 - 2026-12-22@01h12m05s (1)" / "2026-12-22 01-12-05"
    const tsRe =
        /(?:^|\s*-\s*)(\d{4})[-/](\d{1,2})[-/](\d{1,2})\s*[@_\s]\s*(\d{1,2})[h:]\s*(\d{1,2})[m:]?(?:\s*(\d{1,2})s?)?(?:\s*\d+\s*ms)?(?:\s*\(\d+\))?$/i;
    const tsMatch = base.match(tsRe);
    const prefixBeforeTs = tsMatch ? base.slice(0, tsMatch.index).trim() : '';

    const normPrefix = normalizeNameForCompare(prefixBeforeTs);
    const normChar = normalizeNameForCompare(charName);
    const isDefaultPrefix =
        Boolean(tsMatch) &&
        (!normPrefix ||
            normPrefix === normChar ||
            normChar.startsWith(normPrefix) ||
            normPrefix.startsWith(normChar));

    if (!isDefaultPrefix) {
        return {
            fullName: clean,
            displayName: clean,
            shortName: truncateLabel(clean, 18),
            isCustomName: true,
            kind,
            suffixTag,
        };
    }

    const mm = tsMatch[2].padStart(2, '0');
    const dd = tsMatch[3].padStart(2, '0');
    const hh = tsMatch[4].padStart(2, '0');
    const mi = tsMatch[5].padStart(2, '0');
    const shortTs = `${mm}-${dd} ${hh}:${mi}`;

    return {
        fullName: clean,
        displayName: suffixTag ? `${suffixTag} · ${shortTs}` : shortTs,
        shortName: suffixTag ? `${suffixTag} · ${shortTs}` : shortTs,
        isCustomName: false,
        kind,
        suffixTag,
    };
}

function formatDateLabel(raw) {
    if (raw === null || raw === undefined || raw === '') return '';
    const str = String(raw).trim();
    if (!str) return '';
    if (/^\d{10,13}$/.test(str)) {
        const ms = str.length === 10 ? Number(str) * 1000 : Number(str);
        return relTime(ms) || new Date(ms).toLocaleString();
    }
    return str;
}

/* ------------------------------------------------------------------ */
/* 文本清理与消息指纹                                                    */
/* ------------------------------------------------------------------ */

const RE_THINK = /<think>[\s\S]*?<\/think>/gi;
const RE_THINKING = /<thinking>[\s\S]*?<\/thinking>/gi;
const RE_HTML_TAG = /<[^>]+>/g;

function cleanMessagePreview(text, maxLen = 120) {
    const raw = String(text ?? '')
        .replace(RE_THINK, ' ')
        .replace(RE_THINKING, ' ')
        .replace(RE_HTML_TAG, ' ')
        .replace(/\s+/g, ' ')
        .trim();
    if (raw.length <= maxLen) return raw;
    return `${raw.slice(0, maxLen - 1)}…`;
}

function fnv1a(str) {
    let hash = 2166136261;
    for (let i = 0; i < str.length; i++) {
        hash ^= str.charCodeAt(i);
        hash = Math.imul(hash, 16777619);
    }
    return (hash >>> 0).toString(36);
}

function messageFingerprint(msg) {
    const role = msg.is_user ? 'U' : 'C';
    const speaker = String(msg.name ?? '').trim();
    const body = String(msg.mes ?? '').replace(/\r\n/g, '\n').trim();
    return `${role}|${speaker}|${body.length}|${fnv1a(body)}|${body.slice(0, 48)}`;
}

function parseRawChatPayload(rawPayload) {
    if (!Array.isArray(rawPayload) || rawPayload.length === 0) {
        return { header: null, hasHeader: false, mainChat: '', messages: [] };
    }
    const first = rawPayload[0];
    const hasHeader = Boolean(first && typeof first === 'object' && ('chat_metadata' in first || !('mes' in first)));
    const header = hasHeader ? first : null;
    const mainChat = String(header?.chat_metadata?.main_chat ?? '').replace(/\.jsonl$/i, '').trim();
    const offset = hasHeader ? 1 : 0;
    const messages = [];

    for (let i = offset; i < rawPayload.length; i++) {
        const m = rawPayload[i];
        if (!m || typeof m !== 'object') continue;
        if (m.is_system) continue;
        if (typeof m.mes !== 'string') continue;
        messages.push({
            mesId: i - offset,
            rawSliceEnd: i + 1,
            isUser: Boolean(m.is_user),
            speaker: String(m.name ?? (m.is_user ? '用户' : currentCharName || '角色')),
            mes: m.mes,
            preview: cleanMessagePreview(m.mes, 110),
            sendDate: m.send_date ?? '',
            bookmarkLink: String(m.extra?.bookmark_link ?? '').replace(/\.jsonl$/i, '').trim(),
            branches: Array.isArray(m.extra?.branches)
                ? m.extra.branches.map(b => String(b ?? '').replace(/\.jsonl$/i, '').trim()).filter(Boolean)
                : [],
            fingerprint: messageFingerprint(m),
        });
    }

    return { header, hasHeader, mainChat, messages };
}

/* ------------------------------------------------------------------ */
/* 公共前缀 Trie 树归并 + 长直链折叠 + 防重叠横/纵双方向布局                */
/* ------------------------------------------------------------------ */

function buildTimelineTree(chats) {
    let nextId = 1;
    const nodeIndex = new Map();

    const createNode = ({
        parent = null,
        isVirtualRoot = false,
        fingerprint = '',
        isUser = false,
        speaker = '',
        mes = '',
        preview = '',
        sendDate = '',
        mesId = -1,
    } = {}) => {
        const n = {
            id: `n${nextId++}`,
            parent,
            children: [],
            childMap: new Map(),
            depth: parent ? parent.depth + 1 : 0,
            isVirtualRoot,
            fingerprint,
            isUser,
            speaker,
            mes,
            preview,
            sendDate,
            mesId,
            chats: new Set(),
            chatSlices: new Map(),
            endingChats: [],
            checkpointLinks: new Set(),
            branchLinks: new Set(),
            branchStartChats: [],
            primaryColor: '',
            maxSubtreeLen: 0,
        };
        nodeIndex.set(n.id, n);
        return n;
    };

    const vRoot = createNode({ isVirtualRoot: true, speaker: currentCharName || '角色起点' });

    for (const chatObj of chats) {
        let cur = vRoot;
        cur.chats.add(chatObj.fileName);

        if (chatObj.messages.length === 0) {
            cur.endingChats.push(chatObj.fileName);
            continue;
        }

        for (const msg of chatObj.messages) {
            let child = cur.childMap.get(msg.fingerprint);
            if (!child) {
                child = createNode({
                    parent: cur,
                    fingerprint: msg.fingerprint,
                    isUser: msg.isUser,
                    speaker: msg.speaker,
                    mes: msg.mes,
                    preview: msg.preview,
                    sendDate: msg.sendDate,
                    mesId: msg.mesId,
                });
                cur.childMap.set(msg.fingerprint, child);
                cur.children.push(child);
            }
            child.chats.add(chatObj.fileName);
            if (!child.chatSlices.has(chatObj.fileName)) {
                child.chatSlices.set(chatObj.fileName, {
                    rawSliceEnd: msg.rawSliceEnd,
                    mesId: msg.mesId,
                });
            }
            if (msg.bookmarkLink) child.checkpointLinks.add(msg.bookmarkLink);
            for (const b of msg.branches) child.branchLinks.add(b);
            cur = child;
        }
        cur.endingChats.push(chatObj.fileName);
    }

    let rootNode = vRoot;
    if (vRoot.children.length === 1 && vRoot.endingChats.length === 0) {
        rootNode = vRoot.children[0];
        rootNode.parent = null;
        nodeIndex.delete(vRoot.id);
        const fixDepth = (n, d) => {
            n.depth = d;
            for (const c of n.children) fixDepth(c, d + 1);
        };
        fixDepth(rootNode, 0);
    }

    const chatByName = new Map(chats.map(c => [c.fileName, c]));

    const scoreNode = n => {
        let maxLen = 1;
        for (const c of n.children) {
            maxLen = Math.max(maxLen, 1 + scoreNode(c));
        }
        n.maxSubtreeLen = maxLen;
        n.children.sort((a, b) => {
            const aActive = activeChatFile && a.chats.has(activeChatFile) ? 1 : 0;
            const bActive = activeChatFile && b.chats.has(activeChatFile) ? 1 : 0;
            if (aActive !== bActive) return bActive - aActive;
            const aHasLatest = [...a.chats].some(fn => chatByName.get(fn)?.isLatest) ? 1 : 0;
            const bHasLatest = [...b.chats].some(fn => chatByName.get(fn)?.isLatest) ? 1 : 0;
            if (aHasLatest !== bHasLatest) return bHasLatest - aHasLatest;
            if (a.chats.size !== b.chats.size) return b.chats.size - a.chats.size;
            return b.maxSubtreeLen - a.maxSubtreeLen;
        });
        const firstFile = [...n.chats][0];
        n.primaryColor = chatByName.get(firstFile)?.color || TRACK_PALETTE[0];
        return maxLen;
    };
    scoreNode(rootNode);

    // 仅对“真正用户自定义命名”的支线在分叉口贴轻浮标（默认名已在末端铭牌清晰显示，避免分叉口无谓拥挤重叠）
    const markBranchStarts = n => {
        if (n.parent && n.parent.children.length > 1) {
            const branchChats = [...n.chats].filter(fn => !n.endingChats.includes(fn));
            const customOnes = branchChats.filter(fn => chatByName.get(fn)?.labelInfo?.isCustomName);
            if (customOnes.length > 0) {
                n.branchStartChats = customOnes.slice(0, 1);
            }
        }
        for (const c of n.children) markBranchStarts(c);
    };
    markBranchStarts(rootNode);

    return { rootNode, nodeIndex };
}

function buildDisplayTree(rootNode, queryLower) {
    if (!rootNode) return null;

    const searchHits = new Set();
    if (queryLower) {
        const scanSearch = n => {
            if (!n.isVirtualRoot) {
                const hay = `${n.speaker}\n${n.mes}\n${[...n.endingChats].join(' ')}`.toLowerCase();
                if (hay.includes(queryLower)) searchHits.add(n.id);
            }
            for (const c of n.children) scanSearch(c);
        };
        scanSearch(rootNode);
    }

    const isCollapsible = n => {
        if (viewMode !== 'compact') return false;
        if (!n.parent || n.isVirtualRoot) return false;
        if (n.children.length !== 1) return false;
        if (n.endingChats.length > 0) return false;
        if (n.checkpointLinks.size > 0 || n.branchLinks.size > 0) return false;
        if (n.branchStartChats.length > 0) return false;
        if (searchHits.has(n.id)) return false;
        if (n.id === selectedNodeId) return false;
        if (n.parent.children.length > 1) return false;
        return true;
    };

    const convert = (n, parentDisp) => {
        const disp = {
            id: n.id,
            isCollapsed: false,
            raw: n,
            chainNodes: null,
            parent: parentDisp,
            children: [],
            chats: n.chats,
            primaryColor: n.primaryColor,
            isSearchHit: searchHits.has(n.id),
            x: 0,
            y: 0,
        };

        for (const child of n.children) {
            if (isCollapsible(child) && !expandedChains.has(child.id)) {
                const chain = [child];
                let cursor = child.children[0];
                while (cursor && isCollapsible(cursor) && !expandedChains.has(cursor.id)) {
                    chain.push(cursor);
                    cursor = cursor.children[0];
                }
                if (chain.length >= 3 && cursor) {
                    const collapsedDisp = {
                        id: `c:${chain[0].id}`,
                        chainKey: chain[0].id,
                        isCollapsed: true,
                        raw: chain[0],
                        chainNodes: chain,
                        count: chain.length,
                        startFloor: chain[0].mesId + 1,
                        endFloor: chain[chain.length - 1].mesId + 1,
                        parent: disp,
                        children: [],
                        chats: chain[0].chats,
                        primaryColor: chain[0].primaryColor,
                        isSearchHit: false,
                        x: 0,
                        y: 0,
                    };
                    collapsedDisp.children.push(convert(cursor, collapsedDisp));
                    disp.children.push(collapsedDisp);
                    continue;
                }
            }
            disp.children.push(convert(child, disp));
        }

        // 若该节点既有后续子节点、又有在此停止的「中间存档」（如检查点/早期分支），
        // 为中间存档派生独立轨道的停靠叶节点（虚线侧挂），从几何上彻底杜绝与后续主线重叠
        if (n.endingChats.length > 0 && disp.children.length > 0) {
            const firstEnd = n.endingChats[0];
            const endChatsSet = new Set(n.endingChats);
            disp.children.push({
                id: `end:${n.id}`,
                isCollapsed: false,
                isEndStub: true,
                raw: n,
                endingChats: [...n.endingChats],
                chainNodes: null,
                parent: disp,
                children: [],
                chats: endChatsSet,
                primaryColor: getChatObj(firstEnd)?.color || n.primaryColor,
                isSearchHit: false,
                x: 0,
                y: 0,
            });
        }
        return disp;
    };

    const dispRoot = convert(rootNode, null);
    return { dispRoot, searchHits };
}

function layoutDisplayTree(dispRoot, dir) {
    if (!dispRoot) return { nodes: [], edges: [], width: 400, height: 300, nodeById: new Map() };

    const isHoriz = dir === 'horizontal';
    const PAD_X = isHoriz ? 72 : 124;
    const PAD_Y = isHoriz ? 86 : 64;
    const STEP_NORMAL = isHoriz ? 88 : 80;
    const STEP_COLLAPSED = isHoriz ? 138 : 96;
    const LANE_GAP = isHoriz ? 104 : 244;

    let nextLane = 0;

    const assignPos = (node, mainPos) => {
        if (isHoriz) node.x = mainPos;
        else node.y = mainPos;

        if (node.children.length === 0) {
            const lane = nextLane++;
            if (isHoriz) node.y = PAD_Y + lane * LANE_GAP;
            else node.x = PAD_X + lane * LANE_GAP;
            return lane;
        }

        const firstChild = node.children[0];
        const stepFirst = firstChild.isEndStub
            ? isHoriz
                ? 56
                : 52
            : firstChild.isCollapsed || node.isCollapsed
              ? STEP_COLLAPSED
              : STEP_NORMAL;
        const primaryLane = assignPos(firstChild, mainPos + stepFirst);

        for (let i = 1; i < node.children.length; i++) {
            const ch = node.children[i];
            const step = ch.isEndStub
                ? isHoriz
                    ? 56
                    : 52
                : ch.isCollapsed || node.isCollapsed
                  ? STEP_COLLAPSED
                  : STEP_NORMAL;
            assignPos(ch, mainPos + step);
        }

        if (isHoriz) node.y = PAD_Y + primaryLane * LANE_GAP;
        else node.x = PAD_X + primaryLane * LANE_GAP;
        return primaryLane;
    };

    assignPos(dispRoot, isHoriz ? PAD_X : PAD_Y);

    const nodes = [];
    const edges = [];
    const nodeById = new Map();
    let maxX = 0;
    let maxY = 0;

    const collect = node => {
        nodes.push(node);
        nodeById.set(node.id, node);
        const endCount = node.isEndStub
            ? node.endingChats.length
            : !node.isCollapsed && node.children.length === 0
              ? node.raw.endingChats.length
              : 0;
        const endExtraX = isHoriz && endCount > 0 ? 248 : 136;
        const endExtraY = !isHoriz && endCount > 0 ? 74 + endCount * 46 : 96;
        maxX = Math.max(maxX, node.x + endExtraX);
        maxY = Math.max(maxY, node.y + endExtraY);

        for (const ch of node.children) {
            edges.push({ from: node, to: ch, chats: ch.chats, color: ch.primaryColor, isStub: Boolean(ch.isEndStub) });
            collect(ch);
        }
    };
    collect(dispRoot);

    return {
        nodes,
        edges,
        width: Math.max(420, Math.ceil(maxX)),
        height: Math.max(300, Math.ceil(maxY)),
        nodeById,
    };
}

/* ------------------------------------------------------------------ */
/* 聊天数据按需并发拉取                                                  */
/* ------------------------------------------------------------------ */

async function fetchOneChatPayload(ch, summary, headers) {
    const cacheKey = `${ch.avatar}::${summary.fileName}`;
    const cached = payloadCache.get(cacheKey);
    if (
        cached &&
        cached.fileSize === summary.fileSize &&
        cached.messageCount === summary.messageCount &&
        Array.isArray(cached.rawPayload)
    ) {
        return cached.rawPayload;
    }

    const res = await fetch('/api/chats/get', {
        method: 'POST',
        headers,
        body: JSON.stringify({
            ch_name: ch.name,
            file_name: summary.fileName,
            avatar_url: ch.avatar,
        }),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const raw = await res.json();
    const arr = Array.isArray(raw) ? raw : [];
    payloadCache.set(cacheKey, {
        fileSize: summary.fileSize,
        messageCount: summary.messageCount,
        rawPayload: arr,
    });
    return arr;
}

async function loadTimelineData({ keepSelection = false } = {}) {
    const ch = getChar();
    const ctx = getCtx();
    if (!ch || !ctx) return;

    const mySeq = ++loadSeq;
    loadingProgress = { active: true, done: 0, total: 0 };
    renderToolbarAndProgress();

    try {
        const summaries = await fetchCharacterChats(ch);
        if (mySeq !== loadSeq) return;
        allChatSummaries = summaries;

        const targets = summaries.slice(0, loadedLimit);
        loadingProgress = { active: true, done: 0, total: targets.length };
        renderToolbarAndProgress();

        const headers =
            typeof ctx.getRequestHeaders === 'function'
                ? ctx.getRequestHeaders()
                : { 'Content-Type': 'application/json' };
        const latestStem = String(ch.chat ?? '').replace(/\.jsonl$/i, '').trim();
        const activeStem = isCurrentActiveChar() ? String(ctx.chatId ?? '').replace(/\.jsonl$/i, '').trim() : '';

        const results = new Array(targets.length).fill(null);
        let cursor = 0;
        const workerCount = Math.min(FETCH_CONCURRENCY, Math.max(1, targets.length));

        const workers = Array.from({ length: workerCount }, async () => {
            while (cursor < targets.length) {
                if (mySeq !== loadSeq) return;
                const idx = cursor++;
                const summary = targets[idx];
                try {
                    const rawPayload = await fetchOneChatPayload(ch, summary, headers);
                    if (mySeq !== loadSeq) return;
                    const parsed = parseRawChatPayload(rawPayload);
                    const labelInfo = analyzeChatLabel(summary.fileName, ch.name);
                    results[idx] = {
                        fileName: summary.fileName,
                        fileSize: summary.fileSize,
                        lastMes: summary.lastMes,
                        messageCount: parsed.messages.length || summary.messageCount,
                        rawPayload,
                        header: parsed.header,
                        hasHeader: parsed.hasHeader,
                        mainChat: parsed.mainChat,
                        messages: parsed.messages,
                        labelInfo,
                        color: TRACK_PALETTE[idx % TRACK_PALETTE.length],
                        isLatest: summary.fileName === latestStem,
                        isActiveChat: Boolean(activeStem && summary.fileName === activeStem),
                    };
                } catch (err) {
                    console.warn('[BetterTavern UI] 读取聊天用于时间线失败:', summary.fileName, err);
                } finally {
                    loadingProgress.done += 1;
                    if (mySeq === loadSeq) renderToolbarAndProgress();
                }
            }
        });

        await Promise.all(workers);
        if (mySeq !== loadSeq) return;

        loadedChats = results.filter(Boolean);
        loadingProgress = { active: false, done: targets.length, total: targets.length };

        if (!keepSelection || !loadedChats.some(c => c.fileName === activeChatFile)) {
            const preferred =
                loadedChats.find(c => c.isActiveChat) ||
                loadedChats.find(c => c.isLatest) ||
                loadedChats[0] ||
                null;
            activeChatFile = preferred?.fileName || '';
        }

        rebuildAndRender({ autoFit: !keepSelection });
    } catch (err) {
        if (mySeq !== loadSeq) return;
        loadingProgress = { active: false, done: 0, total: 0 };
        renderToolbarAndProgress();
        toast('error', `加载时间线失败：${err?.message || err}`);
    }
}

/* ------------------------------------------------------------------ */
/* 屏幕空间清晰渲染（无 CSS scale 模糊，任意缩放比下文字 100% 锐利）        */
/* ------------------------------------------------------------------ */

function rebuildAndRender({ autoFit = false } = {}) {
    if (loadedChats.length > 0) {
        const built = buildTimelineTree(loadedChats);
        trieRoot = built.rootNode;
        trieNodeById = built.nodeIndex;
    } else {
        trieRoot = null;
        trieNodeById = new Map();
    }

    const queryLower = searchQuery.trim().toLowerCase();
    const dispRes = buildDisplayTree(trieRoot, queryLower);
    displayRoot = dispRes?.dispRoot ?? null;
    const layout = layoutDisplayTree(displayRoot, orientation);
    layoutData = { ...layout, searchHits: dispRes?.searchHits ?? new Set() };

    if (selectedNodeId && !trieNodeById.has(selectedNodeId)) {
        selectedNodeId = null;
    }
    if (selectedCapsuleId && !layoutData.nodeById.has(selectedCapsuleId)) {
        selectedCapsuleId = null;
    }
    if (!selectedNodeId && !selectedCapsuleId && inspectorTab !== 'floors') {
        inspectorOpen = false;
    }

    needsAutoFit = autoFit;
    renderToolbarAndProgress();
    if (needsAutoFit) {
        needsAutoFit = false;
        computeFitTransform();
    }
    renderCanvas();
    renderInspector();
}

function getChatObj(fileName) {
    return loadedChats.find(c => c.fileName === fileName) ?? null;
}

/** 收集某条存档沿线全部 Trie 节点（从根到终点），供「沿线楼层」目录快速选择建分支 */
function collectChatPathNodes(fileName) {
    if (!trieRoot || !fileName) return [];
    const list = [];
    const walk = n => {
        if (!n.chats.has(fileName)) return;
        if (!n.isVirtualRoot) list.push(n);
        for (const c of n.children) {
            if (c.chats.has(fileName)) {
                walk(c);
                return;
            }
        }
    };
    walk(trieRoot);
    return list;
}

function renderToolbarAndProgress() {
    if (!refs) return;
    const total = allChatSummaries.length;
    const loaded = loadedChats.length;
    const moreCount = Math.max(0, total - loadedLimit);

    refs.titleName.textContent = currentCharName || '时间线';
    refs.titleCount.textContent = total > 0 ? `${loaded} / ${total} 个存档` : '暂无存档';

    refs.dirBtn.innerHTML =
        orientation === 'horizontal'
            ? '<i class="fa-solid fa-arrows-left-right"></i><span>横向</span>'
            : '<i class="fa-solid fa-arrows-up-down"></i><span>纵向</span>';
    refs.dirBtn.title = orientation === 'horizontal' ? '切换为纵向时间线' : '切换为横向时间线';

    refs.modeBtn.innerHTML =
        viewMode === 'compact'
            ? '<i class="fa-solid fa-compress"></i><span>精简脉络</span>'
            : '<i class="fa-solid fa-expand"></i><span>全部消息</span>';
    refs.modeBtn.classList.toggle('is-active', viewMode === 'full');
    refs.modeBtn.title = viewMode === 'compact' ? '展开显示每一条消息' : '折叠连续无分叉的长对话';

    refs.floorsBtn.disabled = loadedChats.length === 0;
    refs.floorsBtn.classList.toggle('is-active', inspectorOpen && inspectorTab === 'floors');

    const showLoadMore = moreCount > 0 && !loadingProgress.active;
    refs.loadMoreBtn.hidden = !showLoadMore;
    if (showLoadMore) {
        refs.loadMoreBtn.textContent = `加载更早 ${Math.min(moreCount, 24)} 个`;
    }

    if (loadingProgress.active) {
        const pct = loadingProgress.total > 0 ? Math.round((loadingProgress.done / loadingProgress.total) * 100) : 15;
        refs.progressWrap.hidden = false;
        refs.progressBar.style.width = `${Math.max(8, pct)}%`;
        refs.progressText.textContent =
            loadingProgress.total > 0
                ? `正在解析存档脉络 ${loadingProgress.done} / ${loadingProgress.total}…`
                : '正在获取存档列表…';
    } else {
        refs.progressWrap.hidden = true;
    }

    const hitCount = layoutData?.searchHits?.size ?? 0;
    const hasSearch = Boolean(searchQuery.trim());
    refs.searchMeta.textContent = hasSearch ? `${hitCount} 处` : '';
    refs.searchMeta.hidden = !hasSearch;

    refs.maxBtn.innerHTML = isMaximized
        ? '<i class="fa-regular fa-window-restore"></i>'
        : '<i class="fa-regular fa-window-maximize"></i>';
    refs.maxBtn.title = isMaximized ? '还原窗口大小' : '最大化窗口';

    refs.zoomText.textContent = `${Math.round(zoom * 100)}%`;
}

function buildCurvePathScaled(from, to, isHoriz, s) {
    const x1 = Math.round(from.x * s);
    const y1 = Math.round(from.y * s);
    const x2 = Math.round(to.x * s);
    const y2 = Math.round(to.y * s);
    if (isHoriz) {
        const dx = Math.max(20, Math.round((x2 - x1) * 0.52));
        return `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;
    }
    const dy = Math.max(18, Math.round((y2 - y1) * 0.52));
    return `M ${x1} ${y1} C ${x1} ${y1 + dy}, ${x2} ${y2 - dy}, ${x2} ${y2}`;
}

function renderCanvas() {
    if (!refs?.canvasInner) return;
    if (loadingProgress.active && loadedChats.length === 0) {
        refs.canvasInner.innerHTML = `<div class="st-tl-empty"><i class="fa-solid fa-spinner fa-spin"></i><span>正在构建分支时间线…</span></div>`;
        return;
    }
    if (!layoutData || layoutData.nodes.length === 0) {
        refs.canvasInner.innerHTML = `<div class="st-tl-empty"><i class="fa-regular fa-comments"></i><span>当前角色还没有可展示的聊天记录</span></div>`;
        return;
    }

    const { nodes, edges, width, height } = layoutData;
    const isHoriz = orientation === 'horizontal';
    const hasActiveTrack = Boolean(activeChatFile);
    const s = zoom;
    const stageW = Math.ceil(width * s);
    const stageH = Math.ceil(height * s);
    const showFloorNum = s >= 0.72;

    // 1. 矢量 SVG 连线层（直接按 zoom 计算精确像素，永不模糊）
    const edgePaths = edges
        .map(edge => {
            const onActive = hasActiveTrack && edge.chats.has(activeChatFile);
            const activeObj = onActive ? getChatObj(activeChatFile) : null;
            const stroke = activeObj ? activeObj.color : edge.color;
            const cls = `st-tl-edge${edge.isStub ? ' is-stub' : ''}${onActive ? ' is-active' : hasActiveTrack ? ' is-dim' : ''}`;
            return `<path class="${cls}" d="${buildCurvePathScaled(edge.from, edge.to, isHoriz, s)}" style="--tl-c:${stroke}" />`;
        })
        .join('');

    const renderEndGroup = (endingFiles, targetNodeId, ex, ey) => {
        const tags = endingFiles
            .map(fn => {
                const co = getChatObj(fn);
                if (!co) return '';
                const isCustom = co.labelInfo.isCustomName;
                const isTrackSel = fn === activeChatFile;
                const activeBadge = co.isActiveChat
                    ? '<span class="st-tl-end-pill is-reading">阅读中</span>'
                    : co.isLatest
                      ? '<span class="st-tl-end-pill">当前</span>'
                      : '';
                return `
                    <button type="button"
                        class="st-tl-end-card${isCustom ? ' is-custom' : ''}${isTrackSel ? ' is-active' : hasActiveTrack ? ' is-dim' : ''}"
                        data-end-chat="${esc(fn)}"
                        data-end-node="${esc(targetNodeId)}"
                        style="--tl-c:${co.color}"
                        title="${esc(co.fileName)}（${co.messageCount} 条消息）">
                        <span class="st-tl-end-dot"></span>
                        <span class="st-tl-end-main">
                            <span class="st-tl-end-name">${isCustom ? '<i class="fa-solid fa-bookmark st-tl-end-bm"></i>' : ''}${esc(co.labelInfo.shortName)}</span>
                            <span class="st-tl-end-sub">${co.messageCount} 条${co.lastMes ? ` · ${esc(formatDateLabel(co.lastMes))}` : ''}</span>
                        </span>
                        ${activeBadge}
                    </button>`;
            })
            .join('');
        return `<div class="st-tl-end-group${isHoriz ? ' is-h' : ' is-v'}" style="left:${ex}px;top:${ey}px">${tags}</div>`;
    };

    // 2. 屏幕像素级 HTML 节点、胶囊、分叉浮标与末端铭牌（无 CSS scale，字永远锐利）
    const nodeEls = [];
    for (const node of nodes) {
        const sx = Math.round(node.x * s);
        const sy = Math.round(node.y * s);
        const onActive = hasActiveTrack && node.chats.has(activeChatFile);
        const trackColor = onActive ? getChatObj(activeChatFile)?.color || node.primaryColor : node.primaryColor;

        if (node.isEndStub) {
            const ex = isHoriz ? sx + 4 : sx;
            const ey = isHoriz ? sy : sy + 4;
            nodeEls.push(renderEndGroup(node.endingChats, node.raw.id, ex, ey));
            continue;
        }

        if (node.isCollapsed) {
            const isCapSel = selectedCapsuleId === node.id;
            nodeEls.push(`
                <button type="button"
                    class="st-tl-capsule${onActive ? ' is-active' : hasActiveTrack ? ' is-dim' : ''}${isCapSel ? ' is-selected' : ''}"
                    data-capsule-id="${esc(node.id)}"
                    style="left:${sx}px;top:${sy}px;--tl-c:${trackColor}"
                    title="点击查看第 ${node.startFloor} ~ ${node.endFloor} 楼列表（共 ${node.count} 条），可直接选楼层建分支">
                    <span class="st-tl-cap-range">#${node.startFloor}–${node.endFloor}</span>
                    <span class="st-tl-cap-cnt">${node.count} 条</span>
                </button>`);
            continue;
        }

        const raw = node.raw;
        const isSelected = node.id === selectedNodeId;
        const isBranchPt = raw.children.length > 1;
        const isCheckpoint = raw.checkpointLinks.size > 0;
        const roleCls = raw.isVirtualRoot ? 'is-root' : raw.isUser ? 'is-user' : 'is-char';
        const stateCls = [
            roleCls,
            isBranchPt ? 'is-fork' : '',
            isCheckpoint ? 'is-cp' : '',
            node.isSearchHit ? 'is-hit' : '',
            onActive ? 'is-active' : hasActiveTrack ? ' is-dim' : '',
            isSelected ? 'is-selected' : '',
        ]
            .filter(Boolean)
            .join(' ');

        const floorTip = raw.isVirtualRoot
            ? '角色起点（多个不同开场白）'
            : `#${raw.mesId + 1} · ${raw.speaker}：${raw.preview || '（空白消息）'}`;

        nodeEls.push(`
            <button type="button"
                class="st-tl-node ${stateCls}"
                data-node-id="${esc(node.id)}"
                style="left:${sx}px;top:${sy}px;--tl-c:${trackColor}"
                title="${esc(floorTip)}">
                ${
                    raw.isVirtualRoot
                        ? '<i class="fa-solid fa-star"></i>'
                        : isCheckpoint
                          ? '<i class="fa-solid fa-flag"></i>'
                          : ''
                }
            </button>`);

        // 轻量楼层号小角标（一目了然第几楼，避免对着空圆点盲猜）
        if (showFloorNum && !raw.isVirtualRoot) {
            const lx = isHoriz ? sx : sx - 20;
            const ly = isHoriz ? sy + 20 : sy;
            nodeEls.push(
                `<span class="st-tl-floor-num${isHoriz ? ' is-h' : ' is-v'}${onActive ? ' is-active' : ''}" style="left:${lx}px;top:${ly}px">#${raw.mesId + 1}</span>`,
            );
        }

        // 自定义命名分支的分叉口浮标（严格防撞定位与限宽）
        if (raw.branchStartChats.length > 0) {
            const badges = raw.branchStartChats
                .map(fn => {
                    const co = getChatObj(fn);
                    if (!co) return '';
                    const isTrackSel = fn === activeChatFile;
                    return `
                        <button type="button"
                            class="st-tl-fork-tag is-custom${isTrackSel ? ' is-active' : ''}"
                            data-focus-chat="${esc(fn)}"
                            data-focus-node="${esc(node.id)}"
                            style="--tl-c:${co.color}"
                            title="${esc(co.fileName)}">
                            <i class="fa-solid fa-bookmark"></i>
                            <span>${esc(co.labelInfo.shortName)}</span>
                        </button>`;
                })
                .join('');
            if (badges) {
                const bx = isHoriz ? sx : sx + 18;
                const by = isHoriz ? sy - 26 : sy;
                nodeEls.push(
                    `<div class="st-tl-fork-tags${isHoriz ? ' is-h' : ' is-v'}" style="left:${bx}px;top:${by}px">${badges}</div>`,
                );
            }
        }

        // 末端存档铭牌（仅叶节点原地挂载；含后续子节点的中间存档已走独立轨道虚线停靠位，绝不遮挡主线）
        if (raw.endingChats.length > 0 && node.children.length === 0) {
            const ex = isHoriz ? sx + 22 : sx;
            const ey = isHoriz ? sy : sy + 24;
            nodeEls.push(renderEndGroup(raw.endingChats, node.id, ex, ey));
        }
    }

    const tx = Math.round(panX);
    const ty = Math.round(panY);
    refs.canvasInner.innerHTML = `
        <div class="st-tl-stage" style="width:${stageW}px;height:${stageH}px;transform:translate3d(${tx}px,${ty}px,0)">
            <svg class="st-tl-svg" width="${stageW}" height="${stageH}" viewBox="0 0 ${stageW} ${stageH}" aria-hidden="true">
                ${edgePaths}
            </svg>
            <div class="st-tl-layer">${nodeEls.join('')}</div>
        </div>`;

    if (refs.zoomText) refs.zoomText.textContent = `${Math.round(zoom * 100)}%`;
}

/** 仅更新平移位（1:1 像素移动，零重绘、零模糊） */
function applyPanOnly() {
    const stage = refs?.canvasInner?.querySelector('.st-tl-stage');
    if (stage) {
        stage.style.transform = `translate3d(${Math.round(panX)}px,${Math.round(panY)}px,0)`;
    }
}

function computeFitTransform() {
    if (!refs?.canvasWrap || !layoutData || layoutData.nodes.length === 0) return;
    const rect = refs.canvasWrap.getBoundingClientRect();
    if (rect.width <= 40 || rect.height <= 40) return;

    const pad = 24;
    const scaleX = (rect.width - pad * 2) / Math.max(1, layoutData.width);
    const scaleY = (rect.height - pad * 2) / Math.max(1, layoutData.height);
    // 默认适应画布最大不超过 1.05x，保持舒适原生比例，绝不把少量节点拉成巨无霸
    zoom = Math.max(0.5, Math.min(1.05, Math.min(scaleX, scaleY)));

    const scaledW = layoutData.width * zoom;
    const scaledH = layoutData.height * zoom;
    panX = scaledW < rect.width ? Math.round((rect.width - scaledW) / 2) : pad;
    panY = scaledH < rect.height ? Math.round((rect.height - scaledH) / 2) : pad;
}

function fitCanvasToView() {
    computeFitTransform();
    renderCanvas();
}

/* ------------------------------------------------------------------ */
/* 右侧检查栏：支持「当前节点 / 沿线楼层 / 折叠区间楼层」无缝切换           */
/* ------------------------------------------------------------------ */

function renderFloorListHtml(nodes, targetChat, { emptyText = '没有匹配的楼层' } = {}) {
    const q = floorFilterQuery.trim().toLowerCase();
    const filtered = q
        ? nodes.filter(n => {
              const floorStr = `#${n.mesId + 1} ${n.mesId + 1}`;
              return (
                  floorStr.includes(q) ||
                  n.speaker.toLowerCase().includes(q) ||
                  n.mes.toLowerCase().includes(q)
              );
          })
        : nodes;

    if (filtered.length === 0) {
        return `<div class="st-tl-fl-empty">${esc(emptyText)}</div>`;
    }

    return filtered
        .map(n => {
            const isSel = n.id === selectedNodeId;
            const canFork = Boolean(targetChat && n.chatSlices.has(targetChat.fileName));
            return `
                <div class="st-tl-fl-row${isSel ? ' is-selected' : ''}" data-pick-node="${esc(n.id)}">
                    <div class="st-tl-fl-top">
                        <span class="st-tl-fl-num">#${n.mesId + 1}</span>
                        <span class="st-tl-fl-role${n.isUser ? ' is-user' : ''}">${esc(n.isUser ? '用户' : n.speaker)}</span>
                        <span class="st-tl-fl-ops">
                            ${
                                canFork
                                    ? `<button type="button" class="st-tl-fl-btn" data-tl-act="fork-node" data-node="${esc(n.id)}" data-chat="${esc(targetChat.fileName)}" title="从第 ${n.mesId + 1} 楼新建分支"${busyAction ? ' disabled' : ''}>
                                           <i class="fa-solid fa-code-branch"></i> 分支
                                       </button>`
                                    : ''
                            }
                            ${
                                targetChat
                                    ? `<button type="button" class="st-tl-fl-btn" data-tl-act="open-chat" data-chat="${esc(targetChat.fileName)}" data-mes-id="${n.mesId}" title="打开存档并定位到第 ${n.mesId + 1} 楼"${busyAction ? ' disabled' : ''}>
                                           <i class="fa-solid fa-arrow-up-right-from-square"></i>
                                       </button>`
                                    : ''
                            }
                        </span>
                    </div>
                    <div class="st-tl-fl-preview">${esc(n.preview || '（空白消息）')}</div>
                </div>`;
        })
        .join('');
}

function renderInspector() {
    if (!refs?.inspector) return;
    if (!inspectorOpen) {
        refs.inspector.classList.remove('is-open');
        refs.inspector.innerHTML = '';
        renderToolbarAndProgress();
        return;
    }

    const rawNode = selectedNodeId ? trieNodeById.get(selectedNodeId) : null;
    const capsuleDisp = selectedCapsuleId ? layoutData?.nodeById?.get(selectedCapsuleId) : null;

    // 确定当前焦点存档
    let targetChat = getChatObj(activeChatFile);
    if (!targetChat && rawNode) {
        const firstFn = [...rawNode.chats][0];
        targetChat = getChatObj(firstFn);
    }
    if (!targetChat && capsuleDisp) {
        const firstFn = [...capsuleDisp.chats][0];
        targetChat = getChatObj(firstFn);
    }
    if (!targetChat) targetChat = loadedChats[0] || null;
    if (targetChat && !activeChatFile) activeChatFile = targetChat.fileName;

    // 自动修正当前 Tab
    if (inspectorTab === 'segment' && (!capsuleDisp || !capsuleDisp.isCollapsed)) {
        inspectorTab = rawNode ? 'node' : 'floors';
    }
    if (inspectorTab === 'node' && !rawNode) {
        inspectorTab = capsuleDisp?.isCollapsed ? 'segment' : 'floors';
    }

    const tabsHtml = `
        <div class="st-tl-insp-tabs">
            ${rawNode ? `<button type="button" class="st-tl-itab${inspectorTab === 'node' ? ' is-active' : ''}" data-insp-tab="node">节点正文</button>` : ''}
            ${capsuleDisp?.isCollapsed ? `<button type="button" class="st-tl-itab${inspectorTab === 'segment' ? ' is-active' : ''}" data-insp-tab="segment">区间 #${capsuleDisp.startFloor}–${capsuleDisp.endFloor}</button>` : ''}
            ${targetChat ? `<button type="button" class="st-tl-itab${inspectorTab === 'floors' ? ' is-active' : ''}" data-insp-tab="floors">沿线楼层</button>` : ''}
            <button type="button" class="st-icon-btn st-tl-insp-close" data-tl-act="close-insp" title="收起侧栏" aria-label="收起侧栏">
                <i class="fa-solid fa-xmark"></i>
            </button>
        </div>`;

    let contentHtml = '';

    if (inspectorTab === 'segment' && capsuleDisp?.isCollapsed) {
        const segNodes = capsuleDisp.chainNodes;
        contentHtml = `
            <div class="st-tl-seg-bar">
                <span>中间连续 ${segNodes.length} 楼 · 点任意一楼可预览或直接建分支</span>
                <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-tl-act="expand-chain" data-chain="${esc(capsuleDisp.chainKey)}">
                    <i class="fa-solid fa-expand"></i> 在画布展开
                </button>
            </div>
            <div class="st-tl-fl-search-wrap">
                <i class="fa-solid fa-magnifying-glass"></i>
                <input type="search" class="st-tl-fl-search" data-ref="floorFilter" placeholder="搜楼层号或内容…" value="${esc(floorFilterQuery)}" />
            </div>
            <div class="st-tl-fl-list">${renderFloorListHtml(segNodes, targetChat)}</div>`;
    } else if (inspectorTab === 'floors' && targetChat) {
        const pathNodes = collectChatPathNodes(targetChat.fileName);
        const chatSelectorHtml =
            loadedChats.length > 1
                ? `<select class="st-tl-chat-select" data-ref="floorChatSelect">
                       ${loadedChats
                           .map(
                               c =>
                                   `<option value="${esc(c.fileName)}"${c.fileName === targetChat.fileName ? ' selected' : ''}>${esc(c.labelInfo.displayName)}（${c.messageCount} 条）</option>`,
                           )
                           .join('')}
                   </select>`
                : `<div class="st-tl-insp-file"><span>${esc(targetChat.labelInfo.displayName)}</span><span>${pathNodes.length} 楼</span></div>`;

        contentHtml = `
            <div class="st-tl-fl-head">
                ${chatSelectorHtml}
                <div class="st-tl-fl-search-wrap">
                    <i class="fa-solid fa-magnifying-glass"></i>
                    <input type="search" class="st-tl-fl-search" data-ref="floorFilter" placeholder="输入楼层号（如 42）或关键词…" value="${esc(floorFilterQuery)}" />
                </div>
            </div>
            <div class="st-tl-fl-list">${renderFloorListHtml(pathNodes, targetChat, { emptyText: '没有找到匹配的楼层' })}</div>`;
    } else if (rawNode) {
        const chatList = [...rawNode.chats].map(fn => getChatObj(fn)).filter(Boolean);
        const nodeChat =
            chatList.find(c => c.fileName === activeChatFile) ||
            chatList.find(c => c.isActiveChat) ||
            chatList.find(c => c.isLatest) ||
            chatList[0] ||
            null;

        const st = getCharStats(currentAvatar);
        const cStat = nodeChat ? st?.chats?.[nodeChat.fileName] : null;
        const wordText = cStat?.totalChars ? formatWordCount(cStat.totalChars) : '';
        const roleLabel = rawNode.isVirtualRoot ? '角色起点' : rawNode.isUser ? '用户' : rawNode.speaker || currentCharName;
        const floorLabel = rawNode.isVirtualRoot ? `${chatList.length} 条开场支线` : `第 ${rawNode.mesId + 1} 楼`;
        const dateLabel = formatDateLabel(rawNode.sendDate);

        const chatsHtml = chatList
            .map(co => {
                const isSel = nodeChat && co.fileName === nodeChat.fileName;
                return `
                    <button type="button"
                        class="st-tl-chip${isSel ? ' is-active' : ''}${co.labelInfo.isCustomName ? ' is-custom' : ''}"
                        data-insp-chat="${esc(co.fileName)}"
                        style="--tl-c:${co.color}"
                        title="${esc(co.fileName)}">
                        <span class="st-tl-chip-dot"></span>
                        <span class="st-tl-chip-name">${esc(co.labelInfo.displayName)}</span>
                        ${co.isActiveChat ? '<span class="st-tl-chip-tag">阅读中</span>' : co.isLatest ? '<span class="st-tl-chip-tag">当前</span>' : ''}
                    </button>`;
            })
            .join('');

        const canBranch = Boolean(!rawNode.isVirtualRoot && nodeChat && rawNode.chatSlices.has(nodeChat.fileName));

        contentHtml = `
            <div class="st-tl-insp-who-bar">
                <span class="st-tl-insp-role${rawNode.isUser ? ' is-user' : ''}">${esc(roleLabel)}</span>
                <span class="st-tl-insp-floor">${esc(floorLabel)}</span>
                ${dateLabel ? `<span class="st-tl-insp-time">${esc(dateLabel)}</span>` : ''}
            </div>

            <div class="st-tl-insp-sec">
                <div class="st-tl-insp-lab">所属存档（${chatList.length}）</div>
                <div class="st-tl-chip-list">${chatsHtml}</div>
                ${
                    nodeChat
                        ? `<div class="st-tl-insp-file" title="${esc(nodeChat.fileName)}">
                               <span>${esc(nodeChat.fileName)}</span>
                               ${wordText ? `<span class="st-tl-insp-words">${esc(wordText)}</span>` : ''}
                           </div>`
                        : ''
                }
            </div>

            ${
                !rawNode.isVirtualRoot
                    ? `<div class="st-tl-insp-body">${esc(rawNode.mes || '（空白消息）')}</div>`
                    : `<div class="st-tl-insp-body is-muted">该角色存在多个不同开场白的存档，选择上方任意存档即可查看对应剧情脉络。</div>`
            }

            ${
                nodeChat
                    ? `<div class="st-tl-insp-foot">
                           <button type="button" class="st-btn st-btn-primary st-btn-sm" data-tl-act="open-chat" data-chat="${esc(nodeChat.fileName)}" data-mes-id="${rawNode.isVirtualRoot ? '' : rawNode.mesId}"${busyAction ? ' disabled' : ''}>
                               <i class="fa-solid fa-arrow-up-right-from-square"></i> 打开此存档
                           </button>
                           ${
                               canBranch
                                   ? `<button type="button" class="st-btn st-btn-ghost st-btn-sm" data-tl-act="fork-node" data-node="${esc(rawNode.id)}" data-chat="${esc(nodeChat.fileName)}"${busyAction ? ' disabled' : ''}>
                                          <i class="fa-solid fa-code-branch"></i> 从第 ${rawNode.mesId + 1} 楼新建分支
                                      </button>`
                                   : ''
                           }
                           <div class="st-tl-insp-subops">
                               <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-tl-act="rename-chat" data-chat="${esc(nodeChat.fileName)}"${busyAction ? ' disabled' : ''}>
                                   <i class="fa-solid fa-pen"></i> 重命名
                               </button>
                               <button type="button" class="st-btn st-btn-ghost st-btn-xs is-danger" data-tl-act="delete-chat" data-chat="${esc(nodeChat.fileName)}"${busyAction ? ' disabled' : ''}>
                                   <i class="fa-regular fa-trash-can"></i> 删除
                               </button>
                           </div>
                       </div>`
                    : ''
            }`;
    }

    refs.inspector.classList.add('is-open');
    refs.inspector.innerHTML = `${tabsHtml}${contentHtml}`;
    renderToolbarAndProgress();
}

/* ------------------------------------------------------------------ */
/* 存档操作：从任意楼层节点新建分支 / 重命名 / 删除                          */
/* ------------------------------------------------------------------ */

function pickSuggestedBranchName(sourceFileName) {
    const existing = new Set(allChatSummaries.map(s => s.fileName.toLowerCase()));
    const cleanBase = sourceFileName
        .replace(/\s*-\s*Branch\s*#\d+$/i, '')
        .replace(/^Branch\s*#\d+\s*-\s*/i, '')
        .trim();
    for (let i = 1; i <= 999; i++) {
        const candidate = `${cleanBase} - Branch #${i}`;
        if (!existing.has(candidate.toLowerCase())) return candidate;
    }
    return `${cleanBase} - 分支 ${Date.now().toString(36).slice(-4)}`;
}

async function createBranchFromNode(sourceFileName, targetNodeId = selectedNodeId) {
    const ch = getChar();
    const ctx = getCtx();
    const rawNode = targetNodeId ? trieNodeById.get(targetNodeId) : null;
    if (!ch || !ctx || !rawNode || rawNode.isVirtualRoot || busyAction) return;

    const sourceChat = getChatObj(sourceFileName);
    const sliceInfo = rawNode.chatSlices.get(sourceFileName);
    if (!sourceChat || !sliceInfo) {
        toast('warning', '无法定位该楼层的源消息快照');
        return;
    }

    const suggested = pickSuggestedBranchName(sourceFileName);
    const promptHtml = `
        <h3 style="margin:0 0 8px;">从第 ${sliceInfo.mesId + 1} 楼新建分支</h3>
        <p style="margin:0 0 4px;opacity:.82;font-size:.92em;">将基于「${esc(sourceFileName)}」截至第 ${sliceInfo.mesId + 1} 楼的对话创建新分支，原存档不受影响。</p>
        <p style="margin:0;opacity:.7;font-size:.86em;">可直接输入自定义的分支名称（无需 .jsonl 后缀）。</p>`;

    let rawName = '';
    if (typeof ctx.callGenericPopup === 'function' && ctx.POPUP_TYPE) {
        const res = await ctx.callGenericPopup(promptHtml, ctx.POPUP_TYPE.INPUT, suggested, {
            okButton: '创建分支',
            cancelButton: '取消',
        });
        rawName = typeof res === 'string' ? res : '';
    } else {
        rawName = String(window.prompt('输入新分支名称：', suggested) ?? '');
    }

    const nextName = rawName.trim().replace(/\.jsonl$/i, '').trim();
    if (!nextName) return;

    const dup = allChatSummaries.some(
        c => c.fileName.localeCompare(nextName, undefined, { sensitivity: 'base' }) === 0,
    );
    if (dup) {
        toast('warning', `已存在名为「${nextName}」的存档，请换一个名称`);
        return;
    }

    busyAction = true;
    renderInspector();

    try {
        const sliced = structuredClone(sourceChat.rawPayload.slice(0, sliceInfo.rawSliceEnd));
        const newIntegrity = makeUuid();
        if (sourceChat.hasHeader && sliced[0] && typeof sliced[0] === 'object') {
            sliced[0].chat_metadata = {
                ...(sliced[0].chat_metadata && typeof sliced[0].chat_metadata === 'object' ? sliced[0].chat_metadata : {}),
                main_chat: sourceFileName,
                integrity: newIntegrity,
            };
        } else {
            sliced.unshift({
                user_name: ctx.name1 || 'User',
                character_name: ch.name || 'Character',
                create_date: new Date().toISOString(),
                chat_metadata: {
                    main_chat: sourceFileName,
                    integrity: newIntegrity,
                },
            });
        }

        const headers =
            typeof ctx.getRequestHeaders === 'function'
                ? ctx.getRequestHeaders()
                : { 'Content-Type': 'application/json' };
        const res = await fetch('/api/chats/save', {
            method: 'POST',
            headers,
            body: JSON.stringify({
                ch_name: ch.name,
                file_name: nextName,
                chat: sliced,
                avatar_url: ch.avatar,
                force: true,
            }),
        });
        if (!res.ok) {
            let errDetail = `HTTP ${res.status}`;
            try {
                const j = await res.json();
                errDetail = j?.details || j?.error || errDetail;
            } catch {
                /* 忽略 */
            }
            throw new Error(errDetail);
        }

        activeChatFile = nextName;
        selectedCapsuleId = null;
        busyAction = false;
        toast('success', `已从第 ${sliceInfo.mesId + 1} 楼创建分支「${nextName}」`);
        await loadTimelineData({ keepSelection: true });

        // 自动选中新分支的终点节点，方便用户一键打开
        const newPath = collectChatPathNodes(nextName);
        if (newPath.length > 0) {
            selectedNodeId = newPath[newPath.length - 1].id;
            inspectorTab = 'node';
            inspectorOpen = true;
            renderCanvas();
            renderInspector();
        }
        onChanged?.();
    } catch (err) {
        busyAction = false;
        renderInspector();
        toast('error', `创建分支失败：${err?.message || err}`);
    }
}

async function renameChatFromTimeline(fileName) {
    const ch = getChar();
    const ctx = getCtx();
    if (!ch || !fileName || busyAction) return;

    const oldStem = String(fileName).replace(/\.jsonl$/i, '').trim();
    if (!oldStem) return;

    const promptHtml = `
        <h3 style="margin:0 0 8px;">输入存档的新名称</h3>
        <p style="margin:0 0 4px;opacity:.82;font-size:.92em;">重命名后将在时间线分叉口与末端高亮标注新名称。</p>
        <p style="margin:0;opacity:.7;font-size:.86em;">注意：请勿与其他存档重名（无需添加 .jsonl 后缀）。</p>`;

    let rawNext = '';
    if (typeof ctx?.callGenericPopup === 'function' && ctx.POPUP_TYPE) {
        const res = await ctx.callGenericPopup(promptHtml, ctx.POPUP_TYPE.INPUT, oldStem, {
            okButton: '确定',
            cancelButton: '取消',
        });
        rawNext = typeof res === 'string' ? res : '';
    } else {
        rawNext = String(window.prompt('输入存档的新名称：', oldStem) ?? '');
    }

    const nextStem = rawNext.trim().replace(/\.jsonl$/i, '').trim();
    if (!nextStem || nextStem === oldStem) return;
    if (oldStem.localeCompare(nextStem, undefined, { sensitivity: 'base' }) === 0) {
        toast('warning', '新名称与原名称相同，未作修改');
        return;
    }

    const dup = allChatSummaries.some(
        c => c.fileName !== oldStem && c.fileName.localeCompare(nextStem, undefined, { sensitivity: 'base' }) === 0,
    );
    if (dup) {
        toast('warning', `已存在名为「${nextStem}」的存档，请换一个名称`);
        return;
    }

    const targetAvatar = ch.avatar;
    const targetIdx = currentIdx;
    const isCharActive = isCurrentActiveChar(targetIdx);
    const activeChatId = String(ctx?.chatId ?? '').replace(/\.jsonl$/i, '').trim();
    const isCurrentlyOpenChat = isCharActive && activeChatId === oldStem;
    const isLatestChat = String(ch.chat ?? '').replace(/\.jsonl$/i, '').trim() === oldStem;

    busyAction = true;
    renderInspector();

    try {
        const scriptMod = await getScriptMod();
        let committedName = '';

        if (isTauriTavern() && typeof scriptMod?.renameGroupOrCharacterChat === 'function') {
            const committed = await scriptMod.renameGroupOrCharacterChat({
                characterId: targetIdx,
                groupId: null,
                oldFileName: oldStem,
                newFileName: nextStem,
                loader: false,
            });
            if (!committed) {
                busyAction = false;
                renderInspector();
                return;
            }
            committedName = String(committed).replace(/\.jsonl$/i, '').trim();
        } else {
            if (isCurrentlyOpenChat && typeof scriptMod?.saveChatConditional === 'function') {
                await scriptMod.saveChatConditional();
            }
            const headers =
                typeof ctx?.getRequestHeaders === 'function'
                    ? ctx.getRequestHeaders()
                    : { 'Content-Type': 'application/json' };
            const res = await fetch('/api/chats/rename', {
                method: 'POST',
                headers,
                body: JSON.stringify({
                    is_group: false,
                    avatar_url: targetAvatar,
                    original_file: `${oldStem}.jsonl`,
                    renamed_file: `${nextStem}.jsonl`,
                }),
            });
            let data = null;
            try {
                data = await res.json();
            } catch {
                data = null;
            }
            if (!res.ok || data?.error) {
                throw new Error(data?.details || (typeof data?.error === 'string' ? data.error : `HTTP ${res.status}`));
            }
            committedName = String(data?.sanitizedFileName || nextStem).replace(/\.jsonl$/i, '').trim();

            if (isLatestChat) {
                ch.chat = committedName;
                if (isCharActive) {
                    const pole = document.getElementById('selected_chat_pole');
                    if (pole instanceof HTMLInputElement || pole instanceof HTMLTextAreaElement) {
                        pole.value = committedName;
                    }
                }
                await fetch('/api/characters/merge-attributes', {
                    method: 'POST',
                    headers,
                    body: JSON.stringify({ avatar: targetAvatar, chat: committedName }),
                });
            }

            if (isCurrentlyOpenChat && typeof scriptMod?.reloadCurrentChat === 'function') {
                await scriptMod.reloadCurrentChat();
            }
            await ctx?.eventSource?.emit?.(ctx?.eventTypes?.CHAT_RENAMED, {
                avatarId: targetAvatar,
                groupId: null,
                oldFileName: `${oldStem}.jsonl`,
                newFileName: `${committedName}.jsonl`,
            });
        }

        const oldCacheKey = `${targetAvatar}::${oldStem}`;
        const newCacheKey = `${targetAvatar}::${committedName}`;
        if (payloadCache.has(oldCacheKey)) {
            payloadCache.set(newCacheKey, payloadCache.get(oldCacheKey));
            payloadCache.delete(oldCacheKey);
        }
        renameChatInStats(targetAvatar, oldStem, committedName);
        if (activeChatFile === oldStem) activeChatFile = committedName;

        busyAction = false;
        toast('success', `已重命名为「${committedName}」`);
        await loadTimelineData({ keepSelection: true });
        onChanged?.();
    } catch (err) {
        busyAction = false;
        renderInspector();
        toast('error', `重命名失败：${err?.message || err}`);
    }
}

async function deleteChatFromTimeline(fileName) {
    const ch = getChar();
    const ctx = getCtx();
    if (!ch || !fileName || busyAction) return;

    const cleanStem = String(fileName).replace(/\.jsonl$/i, '').trim();
    if (!cleanStem) return;

    const isLatest = cleanStem === String(ch.chat ?? '').replace(/\.jsonl$/i, '').trim();
    const promptHtml = `
        <p style="margin:0 0 6px;">确定要删除存档 <strong>${esc(cleanStem)}</strong> 吗？</p>
        <p style="margin:0;opacity:.74;">${isLatest ? '这是当前默认最新存档，删除后将自动切换到下一条存档，此操作不可撤销。' : '删除后该聊天记录文件将被永久移除，此操作不可撤销。'}</p>`;

    let confirmed = false;
    if (typeof ctx?.callGenericPopup === 'function' && ctx.POPUP_TYPE) {
        const res = await ctx.callGenericPopup(promptHtml, ctx.POPUP_TYPE.CONFIRM, '', {
            okButton: '确认删除',
            cancelButton: '取消',
        });
        const affirmative = ctx.POPUP_RESULT?.AFFIRMATIVE ?? 1;
        confirmed = res === affirmative || res === true;
    } else {
        confirmed = window.confirm(`确定要删除存档「${cleanStem}」吗？此操作不可撤销。`);
    }
    if (!confirmed) return;

    const targetAvatar = ch.avatar;
    const targetIdx = currentIdx;
    busyAction = true;
    renderInspector();

    try {
        const scriptMod = await getScriptMod();
        if (typeof scriptMod?.deleteCharacterChat === 'function') {
            await scriptMod.deleteCharacterChat(targetAvatar, cleanStem);
        } else if (typeof scriptMod?.deleteCharacterChatByName === 'function') {
            await scriptMod.deleteCharacterChatByName(targetIdx, cleanStem);
        } else {
            const headers =
                typeof ctx?.getRequestHeaders === 'function'
                    ? ctx.getRequestHeaders()
                    : { 'Content-Type': 'application/json' };
            const res = await fetch('/api/chats/delete', {
                method: 'POST',
                headers,
                body: JSON.stringify({ chatfile: `${cleanStem}.jsonl`, avatar_url: targetAvatar }),
            });
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            await ctx?.eventSource?.emit?.(ctx?.eventTypes?.CHAT_DELETED, cleanStem);
        }

        payloadCache.delete(`${targetAvatar}::${cleanStem}`);
        removeChatFromStats(targetAvatar, cleanStem);
        if (activeChatFile === cleanStem) activeChatFile = '';
        selectedNodeId = null;
        selectedCapsuleId = null;
        inspectorOpen = false;
        busyAction = false;
        toast('success', `已删除存档「${cleanStem}」`);
        await loadTimelineData({ keepSelection: false });
        onChanged?.();
    } catch (err) {
        busyAction = false;
        renderInspector();
        toast('error', `删除失败：${err?.message || err}`);
    }
}

/* ------------------------------------------------------------------ */
/* 非模态浮窗几何定位、标题栏拖拽与右下角缩放                              */
/* ------------------------------------------------------------------ */

function clampWinRect(rect) {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    if (isMobileViewport()) {
        const w = Math.max(300, vw - 16);
        const h = Math.min(Math.round(vh * 0.84), 680);
        return {
            left: Math.round((vw - w) / 2),
            top: Math.max(8, Math.round((vh - h) / 2)),
            width: w,
            height: h,
        };
    }
    const minW = Math.min(540, vw - 24);
    const minH = Math.min(380, vh - 24);
    const width = Math.max(minW, Math.min(rect.width, vw - 24));
    const height = Math.max(minH, Math.min(rect.height, vh - 24));
    const left = Math.max(12, Math.min(rect.left, vw - width - 12));
    const top = Math.max(12, Math.min(rect.top, vh - height - 12));
    return { left: Math.round(left), top: Math.round(top), width: Math.round(width), height: Math.round(height) };
}

function getDefaultWinRect() {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const width = Math.min(1040, vw - 48);
    const height = Math.min(680, vh - 64);
    return clampWinRect({
        left: Math.round((vw - width) / 2),
        top: Math.round((vh - height) / 2),
        width,
        height,
    });
}

function applyWindowGeometry() {
    if (!root) return;
    if (isMaximized) {
        root.classList.add('is-maximized');
        root.style.left = '';
        root.style.top = '';
        root.style.width = '';
        root.style.height = '';
        return;
    }
    root.classList.remove('is-maximized');
    const r = clampWinRect(winRect || getDefaultWinRect());
    winRect = r;
    root.style.left = `${r.left}px`;
    root.style.top = `${r.top}px`;
    root.style.width = `${r.width}px`;
    root.style.height = `${r.height}px`;
}

function bindWindowDragAndResize() {
    let dragging = false;
    let startX = 0;
    let startY = 0;
    let origLeft = 0;
    let origTop = 0;

    refs.head.addEventListener('pointerdown', e => {
        if (e.button !== 0 && e.pointerType === 'mouse') return;
        if (e.target.closest('button, input, select, a')) return;
        if (isMaximized) return;

        dragging = true;
        const rect = root.getBoundingClientRect();
        startX = e.clientX;
        startY = e.clientY;
        origLeft = rect.left;
        origTop = rect.top;
        root.classList.add('is-dragging');
        refs.head.setPointerCapture?.(e.pointerId);
        e.preventDefault();
    });

    refs.head.addEventListener('pointermove', e => {
        if (!dragging) return;
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const rect = root.getBoundingClientRect();
        const nextLeft = Math.max(8, Math.min(origLeft + (e.clientX - startX), vw - Math.min(rect.width, 160)));
        const nextTop = Math.max(8, Math.min(origTop + (e.clientY - startY), vh - 54));
        winRect = {
            left: Math.round(nextLeft),
            top: Math.round(nextTop),
            width: Math.round(rect.width),
            height: Math.round(rect.height),
        };
        root.style.left = `${winRect.left}px`;
        root.style.top = `${winRect.top}px`;
    });

    const endDrag = e => {
        if (!dragging) return;
        dragging = false;
        root.classList.remove('is-dragging');
        refs.head.releasePointerCapture?.(e.pointerId);
        savePrefs();
    };
    refs.head.addEventListener('pointerup', endDrag);
    refs.head.addEventListener('pointercancel', endDrag);

    refs.head.addEventListener('dblclick', e => {
        if (e.target.closest('button, input, select, a')) return;
        toggleMaximize();
    });

    let resizing = false;
    let rsX = 0;
    let rsY = 0;
    let rsW = 0;
    let rsH = 0;

    refs.resizeHandle.addEventListener('pointerdown', e => {
        if (e.button !== 0 && e.pointerType === 'mouse') return;
        if (isMaximized || isMobileViewport()) return;
        resizing = true;
        const rect = root.getBoundingClientRect();
        rsX = e.clientX;
        rsY = e.clientY;
        rsW = rect.width;
        rsH = rect.height;
        root.classList.add('is-dragging');
        refs.resizeHandle.setPointerCapture?.(e.pointerId);
        e.preventDefault();
        e.stopPropagation();
    });

    refs.resizeHandle.addEventListener('pointermove', e => {
        if (!resizing) return;
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const curLeft = winRect?.left ?? root.getBoundingClientRect().left;
        const curTop = winRect?.top ?? root.getBoundingClientRect().top;
        const nextW = Math.max(520, Math.min(rsW + (e.clientX - rsX), vw - curLeft - 10));
        const nextH = Math.max(360, Math.min(rsH + (e.clientY - rsY), vh - curTop - 10));
        winRect = {
            left: Math.round(curLeft),
            top: Math.round(curTop),
            width: Math.round(nextW),
            height: Math.round(nextH),
        };
        root.style.width = `${winRect.width}px`;
        root.style.height = `${winRect.height}px`;
    });

    const endResize = e => {
        if (!resizing) return;
        resizing = false;
        root.classList.remove('is-dragging');
        refs.resizeHandle.releasePointerCapture?.(e.pointerId);
        savePrefs();
    };
    refs.resizeHandle.addEventListener('pointerup', endResize);
    refs.resizeHandle.addEventListener('pointercancel', endResize);
}

function toggleMaximize() {
    if (!isMaximized) {
        savedRectBeforeMax = winRect ? { ...winRect } : null;
        isMaximized = true;
    } else {
        isMaximized = false;
        if (savedRectBeforeMax) winRect = savedRectBeforeMax;
    }
    applyWindowGeometry();
    renderToolbarAndProgress();
}

/* ------------------------------------------------------------------ */
/* 画布平移与缩放（矢量坐标重算，绝不模糊）                                */
/* ------------------------------------------------------------------ */

let zoomRafId = 0;

function scheduleZoomRender() {
    if (zoomRafId) return;
    zoomRafId = requestAnimationFrame(() => {
        zoomRafId = 0;
        renderCanvas();
    });
}

function bindCanvasPanZoom() {
    const wrap = refs.canvasWrap;
    let panning = false;
    let moved = false;
    let startX = 0;
    let startY = 0;
    let origPanX = 0;
    let origPanY = 0;

    const activePointers = new Map();
    let pinchStartDist = 0;
    let pinchStartZoom = 1;
    let pinchCenterX = 0;
    let pinchCenterY = 0;

    wrap.addEventListener('pointerdown', e => {
        if (e.target.closest('.st-tl-zoom-bar, .st-tl-legend')) return;
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

        if (activePointers.size === 2) {
            panning = false;
            const pts = [...activePointers.values()];
            pinchStartDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y) || 1;
            pinchStartZoom = zoom;
            const rect = wrap.getBoundingClientRect();
            pinchCenterX = (pts[0].x + pts[1].x) / 2 - rect.left;
            pinchCenterY = (pts[0].y + pts[1].y) / 2 - rect.top;
            return;
        }

        panning = true;
        moved = false;
        startX = e.clientX;
        startY = e.clientY;
        origPanX = panX;
        origPanY = panY;
    });

    wrap.addEventListener('pointermove', e => {
        if (!activePointers.has(e.pointerId)) return;
        activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

        if (activePointers.size === 2 && pinchStartDist > 0) {
            const pts = [...activePointers.values()];
            const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y) || 1;
            const nextZoom = Math.max(0.45, Math.min(2.0, pinchStartZoom * (dist / pinchStartDist)));
            const ratio = nextZoom / zoom;
            panX = pinchCenterX - (pinchCenterX - panX) * ratio;
            panY = pinchCenterY - (pinchCenterY - panY) * ratio;
            zoom = nextZoom;
            scheduleZoomRender();
            return;
        }

        if (!panning) return;
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        if (!moved && Math.hypot(dx, dy) > 5) {
            moved = true;
            wrap.classList.add('is-panning');
            wrap.setPointerCapture?.(e.pointerId);
        }
        if (moved) {
            panX = origPanX + dx;
            panY = origPanY + dy;
            applyPanOnly();
        }
    });

    const releasePointer = e => {
        activePointers.delete(e.pointerId);
        if (activePointers.size < 2) pinchStartDist = 0;
        if (panning) {
            panning = false;
            wrap.classList.remove('is-panning');
            if (moved) {
                wrap.releasePointerCapture?.(e.pointerId);
                wrap.dataset.justPanned = '1';
                window.setTimeout(() => {
                    delete wrap.dataset.justPanned;
                }, 40);
            }
        }
    };
    wrap.addEventListener('pointerup', releasePointer);
    wrap.addEventListener('pointercancel', releasePointer);

    wrap.addEventListener(
        'wheel',
        e => {
            if (!isOpenState) return;
            e.preventDefault();
            const rect = wrap.getBoundingClientRect();
            const cx = e.clientX - rect.left;
            const cy = e.clientY - rect.top;
            const factor = e.deltaY < 0 ? 1.12 : 1 / 1.12;
            const nextZoom = Math.max(0.45, Math.min(2.0, zoom * factor));
            const ratio = nextZoom / zoom;
            panX = cx - (cx - panX) * ratio;
            panY = cy - (cy - panY) * ratio;
            zoom = nextZoom;
            scheduleZoomRender();
        },
        { passive: false },
    );
}

function zoomBy(factor) {
    if (!refs?.canvasWrap) return;
    const rect = refs.canvasWrap.getBoundingClientRect();
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const nextZoom = Math.max(0.45, Math.min(2.0, zoom * factor));
    const ratio = nextZoom / zoom;
    panX = cx - (cx - panX) * ratio;
    panY = cy - (cy - panY) * ratio;
    zoom = nextZoom;
    renderCanvas();
}

/* ------------------------------------------------------------------ */
/* DOM 构建与事件绑定                                                    */
/* ------------------------------------------------------------------ */

function buildDom() {
    if (root) return;
    const el = document.createElement('section');
    el.id = MODAL_ID;
    el.className = 'st-tl-win';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'false');
    el.setAttribute('aria-label', '分支与存档时间线');

    el.innerHTML = `
        <header class="st-tl-head" data-tl-drag>
            <div class="st-tl-head-id">
                <i class="fa-solid fa-diagram-project st-tl-head-ico"></i>
                <span class="st-tl-title" data-ref="titleName">时间线</span>
                <span class="st-tl-count" data-ref="titleCount"></span>
            </div>
            <div class="st-tl-head-tools">
                <div class="st-tl-search-wrap">
                    <i class="fa-solid fa-magnifying-glass"></i>
                    <input type="search" class="st-tl-search" data-ref="search" placeholder="搜消息或存档名…" autocomplete="off" />
                    <span class="st-tl-search-meta" data-ref="searchMeta" hidden></span>
                </div>
                <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-ref="dirBtn"></button>
                <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-ref="modeBtn"></button>
                <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-ref="floorsBtn" title="浏览当前存档全部楼层并快速建立分支">
                    <i class="fa-solid fa-list-ol"></i><span>楼层目录</span>
                </button>
                <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-ref="loadMoreBtn" hidden></button>
            </div>
            <div class="st-tl-win-ops">
                <button type="button" class="st-icon-btn" data-ref="refreshBtn" title="刷新时间线" aria-label="刷新时间线">
                    <i class="fa-solid fa-rotate"></i>
                </button>
                <button type="button" class="st-icon-btn" data-ref="maxBtn" title="最大化窗口" aria-label="最大化窗口">
                    <i class="fa-regular fa-window-maximize"></i>
                </button>
                <button type="button" class="st-icon-btn" data-ref="closeBtn" title="关闭时间线" aria-label="关闭时间线">
                    <i class="fa-solid fa-xmark"></i>
                </button>
            </div>
        </header>

        <div class="st-tl-progress" data-ref="progressWrap" hidden>
            <div class="st-tl-progress-track"><div class="st-tl-progress-bar" data-ref="progressBar"></div></div>
            <span class="st-tl-progress-text" data-ref="progressText"></span>
        </div>

        <div class="st-tl-main">
            <div class="st-tl-canvas-wrap" data-ref="canvasWrap">
                <div class="st-tl-canvas-inner" data-ref="canvasInner"></div>
                <div class="st-tl-legend" aria-hidden="true">
                    <span><i class="st-tl-lg-dot is-char"></i>角色</span>
                    <span><i class="st-tl-lg-dot is-user"></i>用户</span>
                    <span><i class="st-tl-lg-dot is-fork"></i>分叉</span>
                </div>
                <div class="st-tl-zoom-bar">
                    <button type="button" class="st-tl-zbtn" data-tl-zoom="out" title="缩小" aria-label="缩小"><i class="fa-solid fa-minus"></i></button>
                    <span class="st-tl-zval" data-ref="zoomText">100%</span>
                    <button type="button" class="st-tl-zbtn" data-tl-zoom="in" title="放大" aria-label="放大"><i class="fa-solid fa-plus"></i></button>
                    <button type="button" class="st-tl-zbtn" data-tl-zoom="fit" title="适应画布" aria-label="适应画布"><i class="fa-solid fa-maximize"></i></button>
                </div>
            </div>
            <aside class="st-tl-inspector" data-ref="inspector" aria-label="节点与楼层详情"></aside>
        </div>

        <div class="st-tl-resize" data-ref="resizeHandle" aria-hidden="true"></div>
    `;

    document.body.appendChild(el);
    root = el;
    refs = {
        head: el.querySelector('.st-tl-head'),
        titleName: el.querySelector('[data-ref="titleName"]'),
        titleCount: el.querySelector('[data-ref="titleCount"]'),
        search: el.querySelector('[data-ref="search"]'),
        searchMeta: el.querySelector('[data-ref="searchMeta"]'),
        dirBtn: el.querySelector('[data-ref="dirBtn"]'),
        modeBtn: el.querySelector('[data-ref="modeBtn"]'),
        floorsBtn: el.querySelector('[data-ref="floorsBtn"]'),
        loadMoreBtn: el.querySelector('[data-ref="loadMoreBtn"]'),
        refreshBtn: el.querySelector('[data-ref="refreshBtn"]'),
        maxBtn: el.querySelector('[data-ref="maxBtn"]'),
        closeBtn: el.querySelector('[data-ref="closeBtn"]'),
        progressWrap: el.querySelector('[data-ref="progressWrap"]'),
        progressBar: el.querySelector('[data-ref="progressBar"]'),
        progressText: el.querySelector('[data-ref="progressText"]'),
        canvasWrap: el.querySelector('[data-ref="canvasWrap"]'),
        canvasInner: el.querySelector('[data-ref="canvasInner"]'),
        zoomText: el.querySelector('[data-ref="zoomText"]'),
        inspector: el.querySelector('[data-ref="inspector"]'),
        resizeHandle: el.querySelector('[data-ref="resizeHandle"]'),
    };

    bindWindowDragAndResize();
    bindCanvasPanZoom();

    /* 顶栏按钮事件 */
    refs.closeBtn.addEventListener('click', () => close());
    refs.maxBtn.addEventListener('click', () => toggleMaximize());
    refs.refreshBtn.addEventListener('click', () => {
        if (!currentAvatar) return;
        for (const key of [...payloadCache.keys()]) {
            if (key.startsWith(`${currentAvatar}::`)) payloadCache.delete(key);
        }
        void loadTimelineData({ keepSelection: true });
    });
    refs.dirBtn.addEventListener('click', () => {
        orientation = orientation === 'horizontal' ? 'vertical' : 'horizontal';
        savePrefs();
        rebuildAndRender({ autoFit: true });
    });
    refs.modeBtn.addEventListener('click', () => {
        viewMode = viewMode === 'compact' ? 'full' : 'compact';
        if (viewMode === 'compact') expandedChains.clear();
        savePrefs();
        rebuildAndRender({ autoFit: true });
    });
    refs.floorsBtn.addEventListener('click', () => {
        if (inspectorOpen && inspectorTab === 'floors') {
            inspectorOpen = false;
        } else {
            inspectorOpen = true;
            inspectorTab = 'floors';
            floorFilterQuery = '';
        }
        renderInspector();
    });
    refs.loadMoreBtn.addEventListener('click', () => {
        loadedLimit += 24;
        void loadTimelineData({ keepSelection: true });
    });

    let searchTimer = 0;
    refs.search.addEventListener('input', () => {
        searchQuery = refs.search.value;
        clearTimeout(searchTimer);
        searchTimer = window.setTimeout(() => {
            rebuildAndRender({ autoFit: false });
        }, 160);
    });

    /* 画布交互 */
    refs.canvasWrap.addEventListener('click', e => {
        if (refs.canvasWrap.dataset.justPanned === '1') return;

        const zBtn = e.target.closest('[data-tl-zoom]');
        if (zBtn) {
            const kind = zBtn.dataset.tlZoom;
            if (kind === 'in') zoomBy(1.18);
            else if (kind === 'out') zoomBy(1 / 1.18);
            else if (kind === 'fit') fitCanvasToView();
            return;
        }

        // 点击折叠胶囊 -> 直接在侧栏打开该区间楼层列表（方便快速找到中间楼层建分支）
        const capBtn = e.target.closest('[data-capsule-id]');
        if (capBtn) {
            const cid = capBtn.dataset.capsuleId;
            const capDisp = layoutData?.nodeById?.get(cid);
            if (!capDisp) return;
            selectedCapsuleId = cid;
            if (!activeChatFile || !capDisp.chats.has(activeChatFile)) {
                activeChatFile = [...capDisp.chats][0] || '';
            }
            floorFilterQuery = '';
            inspectorTab = 'segment';
            inspectorOpen = true;
            renderCanvas();
            renderInspector();
            return;
        }

        const forkTag = e.target.closest('[data-focus-chat]');
        if (forkTag) {
            activeChatFile = forkTag.dataset.focusChat;
            selectedNodeId = forkTag.dataset.focusNode || null;
            selectedCapsuleId = null;
            inspectorTab = 'node';
            inspectorOpen = Boolean(selectedNodeId);
            renderCanvas();
            renderInspector();
            return;
        }

        const endCard = e.target.closest('[data-end-chat]');
        if (endCard) {
            activeChatFile = endCard.dataset.endChat;
            selectedNodeId = endCard.dataset.endNode || null;
            selectedCapsuleId = null;
            inspectorTab = 'node';
            inspectorOpen = Boolean(selectedNodeId);
            renderCanvas();
            renderInspector();
            return;
        }

        const nodeBtn = e.target.closest('[data-node-id]');
        if (nodeBtn) {
            const nid = nodeBtn.dataset.nodeId;
            const node = layoutData?.nodeById?.get(nid);
            selectedNodeId = nid;
            selectedCapsuleId = null;
            inspectorTab = 'node';
            inspectorOpen = true;
            if (node && (!activeChatFile || !node.chats.has(activeChatFile))) {
                activeChatFile = [...node.chats][0] || '';
            }
            renderCanvas();
            renderInspector();
            return;
        }
    });

    /* 侧栏操作事件 */
    refs.inspector.addEventListener('click', e => {
        const tabBtn = e.target.closest('[data-insp-tab]');
        if (tabBtn) {
            inspectorTab = tabBtn.dataset.inspTab;
            floorFilterQuery = '';
            renderInspector();
            return;
        }

        const chip = e.target.closest('[data-insp-chat]');
        if (chip) {
            activeChatFile = chip.dataset.inspChat;
            renderCanvas();
            renderInspector();
            return;
        }

        const actBtn = e.target.closest('[data-tl-act]');
        if (actBtn) {
            e.stopPropagation();
            const act = actBtn.dataset.tlAct;
            if (act === 'close-insp') {
                inspectorOpen = false;
                renderInspector();
            } else if (act === 'expand-chain') {
                const chainKey = actBtn.dataset.chain;
                if (chainKey) {
                    expandedChains.add(chainKey);
                    selectedCapsuleId = null;
                    rebuildAndRender({ autoFit: false });
                }
            } else if (act === 'open-chat') {
                const chatFile = actBtn.dataset.chat;
                const rawMes = actBtn.dataset.mesId;
                const mesId = rawMes !== '' && rawMes !== undefined ? Number(rawMes) : null;
                if (currentIdx !== null && chatFile) {
                    const idx = currentIdx;
                    if (isMobileViewport()) close();
                    onOpenChat?.(idx, chatFile, { scrollToMesId: Number.isInteger(mesId) ? mesId : null });
                }
            } else if (act === 'fork-node') {
                void createBranchFromNode(actBtn.dataset.chat, actBtn.dataset.node || selectedNodeId);
            } else if (act === 'rename-chat') {
                void renameChatFromTimeline(actBtn.dataset.chat);
            } else if (act === 'delete-chat') {
                void deleteChatFromTimeline(actBtn.dataset.chat);
            }
            return;
        }

        const floorRow = e.target.closest('[data-pick-node]');
        if (floorRow) {
            const nid = floorRow.dataset.pickNode;
            if (nid && trieNodeById.has(nid)) {
                selectedNodeId = nid;
                inspectorTab = 'node';
                renderCanvas();
                renderInspector();
            }
        }
    });

    refs.inspector.addEventListener('input', e => {
        if (e.target?.matches?.('[data-ref="floorFilter"]')) {
            floorFilterQuery = e.target.value;
            const listEl = refs.inspector.querySelector('.st-tl-fl-list');
            if (!listEl) return;
            const targetChat = getChatObj(activeChatFile) || loadedChats[0] || null;
            if (inspectorTab === 'segment' && selectedCapsuleId) {
                const cap = layoutData?.nodeById?.get(selectedCapsuleId);
                if (cap?.isCollapsed) {
                    listEl.innerHTML = renderFloorListHtml(cap.chainNodes, targetChat);
                }
            } else if (inspectorTab === 'floors' && targetChat) {
                listEl.innerHTML = renderFloorListHtml(collectChatPathNodes(targetChat.fileName), targetChat, {
                    emptyText: '没有找到匹配的楼层',
                });
            }
        }
    });

    refs.inspector.addEventListener('change', e => {
        if (e.target?.matches?.('[data-ref="floorChatSelect"]')) {
            activeChatFile = e.target.value;
            floorFilterQuery = '';
            renderCanvas();
            renderInspector();
        }
    });
}

function onWindowResize() {
    if (!isOpenState || !root) return;
    applyWindowGeometry();
}

/* ------------------------------------------------------------------ */
/* 公共 API                                                            */
/* ------------------------------------------------------------------ */

export function mount(callbacks = {}) {
    onOpenChat = callbacks.onOpenChat ?? null;
    onChanged = callbacks.onChanged ?? null;
    loadPrefs();
    buildDom();
    window.addEventListener('resize', onWindowResize);
}

export function open(idx) {
    const ch = getChar(idx);
    if (!ch) return;
    if (!root) buildDom();

    const switchingChar = currentAvatar !== ch.avatar;
    currentIdx = idx;
    currentAvatar = ch.avatar;
    currentCharName = ch.name || '未命名';

    if (switchingChar) {
        allChatSummaries = [];
        loadedChats = [];
        loadedLimit = INITIAL_FETCH_LIMIT;
        expandedChains.clear();
        selectedNodeId = null;
        selectedCapsuleId = null;
        activeChatFile = '';
        inspectorOpen = false;
        inspectorTab = 'node';
        floorFilterQuery = '';
        searchQuery = '';
        if (refs?.search) refs.search.value = '';
    }

    isOpenState = true;
    applyWindowGeometry();
    root.classList.add('is-open');
    renderToolbarAndProgress();
    void loadTimelineData({ keepSelection: !switchingChar });
}

export function close() {
    if (!isOpenState) return;
    isOpenState = false;
    loadSeq += 1;
    if (zoomRafId) {
        cancelAnimationFrame(zoomRafId);
        zoomRafId = 0;
    }
    root?.classList.remove('is-open');
}

export function isOpen() {
    return isOpenState;
}

export function handleBack() {
    if (!isOpenState) return false;
    if (inspectorOpen && isMobileViewport()) {
        inspectorOpen = false;
        renderInspector();
        return true;
    }
    close();
    return true;
}

export function unmount() {
    window.removeEventListener('resize', onWindowResize);
    close();
    root?.remove();
    root = null;
    refs = null;
    payloadCache.clear();
    loadedChats = [];
    allChatSummaries = [];
    trieRoot = null;
    trieNodeById.clear();
    displayRoot = null;
    layoutData = null;
}
