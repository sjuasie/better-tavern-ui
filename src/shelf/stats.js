/**
 * 游玩时长记录、聊天字数统计（Char / User 占比）与历史存档/分支读取
 *
 * - 持久化存储于 localStorage（better-tavern-ui:stats:v1），不污染角色卡与酒馆配置。
 * - 游玩时长仅在阅读页且页面可见、用户 3 分钟内有交互时累计。
 * - 字数统计实时同步当前聊天（零额外请求），并在查看角色存档/统计时按需拉取历史聊天并缓存。
 */

import { getCtx } from './util.js';
import { getSyncedLastSession, writeSyncedLastSession } from './sync-store.js';

const STATS_KEY = 'better-tavern-ui:stats:v1';
const LEGACY_STATS_KEY = 'st-modern-ui:stats:v1';
const LAST_SESSION_KEY = 'better-tavern-ui:last-session:v1';
const LEGACY_LAST_SESSION_KEY = 'st-modern-ui:last-session:v1';

let store = null;
let tickTimer = 0;
let lastActivityAt = Date.now();
let lastTickAt = 0;
let saveDirty = false;
let saveTimer = 0;
let saveIdleId = 0;
let visibilityHandler = null;
let pageHideHandler = null;
const listeners = new Set();

function loadStore() {
    if (store) return store;
    try {
        const raw = localStorage.getItem(STATS_KEY) ?? localStorage.getItem(LEGACY_STATS_KEY);
        store = JSON.parse(raw ?? '{}') ?? {};
        if (raw && !localStorage.getItem(STATS_KEY)) {
            localStorage.setItem(STATS_KEY, raw);
        }
    } catch {
        store = {};
    }
    return store;
}

function cancelScheduledSave() {
    if (saveTimer) {
        clearTimeout(saveTimer);
        saveTimer = 0;
    }
    if (saveIdleId && typeof cancelIdleCallback === 'function') {
        cancelIdleCallback(saveIdleId);
        saveIdleId = 0;
    }
}

function flushSaveStore() {
    cancelScheduledSave();
    if (!saveDirty || !store) return;
    saveDirty = false;
    try {
        localStorage.setItem(STATS_KEY, JSON.stringify(store));
    } catch {
        /* 存储满或无痕模式下忽略 */
    }
}

function saveStore() {
    if (!store) return;
    saveDirty = true;
    if (saveTimer || saveIdleId) return;
    saveTimer = window.setTimeout(() => {
        saveTimer = 0;
        if (typeof requestIdleCallback === 'function') {
            saveIdleId = requestIdleCallback(
                () => {
                    saveIdleId = 0;
                    flushSaveStore();
                },
                { timeout: 2500 },
            );
        } else {
            flushSaveStore();
        }
    }, 1500);
}

function ensureEntry(avatar) {
    const db = loadStore();
    if (!db[avatar]) {
        db[avatar] = {
            playSeconds: 0,
            totalChars: 0,
            charChars: 0,
            userChars: 0,
            msgCount: 0,
            chatCount: 0,
            lastChatFile: '',
            chats: {}, // fileName -> { totalChars, charChars, userChars, msgCount, fileSize, updatedAt }
            updatedAt: 0,
        };
    }
    if (!db[avatar].chats) db[avatar].chats = {};
    return db[avatar];
}

function notify() {
    for (const fn of [...listeners]) {
        try {
            fn();
        } catch {
            /* 忽略 */
        }
    }
}

export function onStatsChange(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
}

/** 清除本机游玩时长、字数统计与最近阅读本地缓存，并同步清空内存镜像防止后续定时回写 */
export function clearLocalStats() {
    cancelScheduledSave();
    saveDirty = false;
    store = {};
    try {
        localStorage.removeItem(STATS_KEY);
        localStorage.removeItem(LEGACY_STATS_KEY);
        localStorage.removeItem(LAST_SESSION_KEY);
        localStorage.removeItem(LEGACY_LAST_SESSION_KEY);
    } catch {
        /* 忽略 */
    }
    notify();
}

/* ------------------------------------------------------------------ */
/* 上次会话记忆（退出到原生欢迎首页后，仍可点「继续阅读」无缝回到原存档） */
/* ------------------------------------------------------------------ */

export function saveLastSession({ avatar, name, chat }) {
    if (!avatar) return;
    const payload = { avatar, name: name ?? '', chat: chat ?? '', at: Date.now() };
    try {
        localStorage.setItem(LAST_SESSION_KEY, JSON.stringify(payload));
    } catch {
        /* 忽略 */
    }
    writeSyncedLastSession(payload);
}

export function getLastSession() {
    let local = null;
    try {
        const str = localStorage.getItem(LAST_SESSION_KEY) ?? localStorage.getItem(LEGACY_LAST_SESSION_KEY);
        const raw = JSON.parse(str ?? 'null');
        if (str && !localStorage.getItem(LAST_SESSION_KEY)) {
            localStorage.setItem(LAST_SESSION_KEY, str);
        }
        if (raw?.avatar) local = raw;
    } catch {
        local = null;
    }

    const synced = getSyncedLastSession();
    if (synced && (!local || (Number(synced.at) || 0) >= (Number(local.at) || 0))) {
        return synced;
    }
    return local;
}

/* ------------------------------------------------------------------ */
/* 文本字数计算（剔除思考块、HTML 标签与多余空白）                       */
/* ------------------------------------------------------------------ */

const RE_THINK = /<think>[\s\S]*?<\/think>/gi;
const RE_THINKING = /<thinking>[\s\S]*?<\/thinking>/gi;
const RE_STYLE = /<style[\s\S]*?<\/style>/gi;
const RE_SCRIPT = /<script[\s\S]*?<\/script>/gi;
const RE_HTML_TAG = /<[^>]+>/g;
const RE_WS = /\s+/g;

let snapshotTimer = 0;
let snapshotIdleId = 0;

export function countReadableChars(text) {
    if (!text) return 0;
    const raw = String(text);
    // 快路径：绝大多数普通对话不含 HTML/思考标签，跳过 5 个复杂正则，直接去空白计数
    if (raw.indexOf('<') === -1) {
        return raw.replace(RE_WS, '').length;
    }
    const cleaned = raw
        .replace(RE_THINK, '')
        .replace(RE_THINKING, '')
        .replace(RE_STYLE, '')
        .replace(RE_SCRIPT, '')
        .replace(RE_HTML_TAG, '')
        .replace(RE_WS, '');
    return cleaned.length;
}

export function analyzeMessages(messages) {
    if (!Array.isArray(messages)) {
        return { totalChars: 0, charChars: 0, userChars: 0, msgCount: 0 };
    }
    let charChars = 0;
    let userChars = 0;
    let msgCount = 0;

    for (const msg of messages) {
        if (!msg || typeof msg !== 'object') continue;
        if (msg.is_system) continue;
        if (typeof msg.mes !== 'string') continue;
        // 跳过 jsonl 第一行元信息头
        if ('chat_metadata' in msg && !('mes' in msg)) continue;

        const len = countReadableChars(msg.mes);
        msgCount += 1;
        if (msg.is_user) userChars += len;
        else charChars += len;
    }

    return {
        totalChars: charChars + userChars,
        charChars,
        userChars,
        msgCount,
    };
}

/* ------------------------------------------------------------------ */
/* 实时同步当前活跃聊天                                                 */
/* ------------------------------------------------------------------ */

export function scheduleSnapshotActiveChat(delayMs = 1200) {
    if (snapshotTimer) clearTimeout(snapshotTimer);
    if (snapshotIdleId && typeof cancelIdleCallback === 'function') {
        cancelIdleCallback(snapshotIdleId);
        snapshotIdleId = 0;
    }
    snapshotTimer = window.setTimeout(() => {
        snapshotTimer = 0;
        const run = () => {
            snapshotIdleId = 0;
            snapshotActiveChat();
        };
        if (typeof requestIdleCallback === 'function') {
            snapshotIdleId = requestIdleCallback(run, { timeout: 2000 });
        } else {
            run();
        }
    }, delayMs);
}

export function snapshotActiveChat() {
    if (snapshotTimer) {
        clearTimeout(snapshotTimer);
        snapshotTimer = 0;
    }
    if (snapshotIdleId && typeof cancelIdleCallback === 'function') {
        cancelIdleCallback(snapshotIdleId);
        snapshotIdleId = 0;
    }
    const ctx = getCtx();
    const idx = Number(ctx?.characterId);
    const ch = Number.isFinite(idx) ? ctx?.characters?.[idx] : null;
    if (!ch?.avatar) return null;

    const chatFile = String(ctx.chatId ?? ch.chat ?? '').replace(/\.jsonl$/i, '');
    const metrics = analyzeMessages(ctx.chat);
    const entry = ensureEntry(ch.avatar);

    if (chatFile) {
        entry.chats[chatFile] = {
            ...metrics,
            updatedAt: Date.now(),
        };
        entry.lastChatFile = chatFile;
    }

    // 汇总角色已统计的全部存档，或以当前聊天为主更新展示
    recomputeTotals(entry, metrics);
    entry.updatedAt = Date.now();
    saveStore();
    saveLastSession({ avatar: ch.avatar, name: ch.name, chat: chatFile });
    notify();
    return entry;
}

function recomputeTotals(entry, fallbackMetrics = null, { zeroWhenEmpty = false } = {}) {
    const chatStats = Object.values(entry.chats ?? {});
    if (chatStats.length === 0) {
        if (fallbackMetrics) {
            entry.totalChars = fallbackMetrics.totalChars;
            entry.charChars = fallbackMetrics.charChars;
            entry.userChars = fallbackMetrics.userChars;
            entry.msgCount = fallbackMetrics.msgCount;
        } else if (zeroWhenEmpty) {
            entry.totalChars = 0;
            entry.charChars = 0;
            entry.userChars = 0;
            entry.msgCount = 0;
            entry.chatCount = 0;
        }
        return;
    }
    let totalChars = 0;
    let charChars = 0;
    let userChars = 0;
    let msgCount = 0;
    for (const c of chatStats) {
        totalChars += Number(c.totalChars) || 0;
        charChars += Number(c.charChars) || 0;
        userChars += Number(c.userChars) || 0;
        msgCount += Number(c.msgCount) || 0;
    }
    entry.totalChars = totalChars;
    entry.charChars = charChars;
    entry.userChars = userChars;
    entry.msgCount = msgCount;
    entry.chatCount = Math.max(entry.chatCount || 0, chatStats.length);
}

/**
 * 在删除单条聊天记录后，同步清理该存档的统计缓存并重算汇总。
 */
export function removeChatFromStats(avatar, fileName) {
    if (!avatar || !fileName) return;
    const cleanStem = String(fileName).replace(/\.jsonl$/i, '').trim();
    if (!cleanStem) return;

    const db = loadStore();
    const entry = db[avatar];
    if (entry) {
        if (entry.chats && Object.prototype.hasOwnProperty.call(entry.chats, cleanStem)) {
            delete entry.chats[cleanStem];
        }
        if (entry.lastChatFile === cleanStem) {
            entry.lastChatFile = '';
        }
        entry.chatCount = Math.max(0, (Number(entry.chatCount) || 0) - 1);
        recomputeTotals(entry, null, { zeroWhenEmpty: true });
        entry.updatedAt = Date.now();
        saveStore();
    }

    const last = getLastSession();
    if (last?.avatar === avatar && String(last.chat ?? '').replace(/\.jsonl$/i, '').trim() === cleanStem) {
        saveLastSession({ avatar: last.avatar, name: last.name, chat: '' });
    }
    notify();
}

/**
 * 在重命名单条聊天记录后，同步迁移该存档的统计缓存与上次阅读记录。
 */
export function renameChatInStats(avatar, oldFileName, newFileName) {
    if (!avatar || !oldFileName || !newFileName) return;
    const oldStem = String(oldFileName).replace(/\.jsonl$/i, '').trim();
    const newStem = String(newFileName).replace(/\.jsonl$/i, '').trim();
    if (!oldStem || !newStem || oldStem === newStem) return;

    const db = loadStore();
    const entry = db[avatar];
    if (entry) {
        if (entry.chats && Object.prototype.hasOwnProperty.call(entry.chats, oldStem)) {
            entry.chats[newStem] = entry.chats[oldStem];
            delete entry.chats[oldStem];
        }
        if (entry.lastChatFile === oldStem) {
            entry.lastChatFile = newStem;
        }
        entry.updatedAt = Date.now();
        saveStore();
    }

    const last = getLastSession();
    if (last?.avatar === avatar && String(last.chat ?? '').replace(/\.jsonl$/i, '').trim() === oldStem) {
        saveLastSession({ avatar: last.avatar, name: last.name, chat: newStem });
    }
    notify();
}

/**
 * 在重命名角色卡后，同步迁移该角色的本地统计缓存与上次阅读记录。
 */
export function renameCharInStats(oldAvatar, newAvatar, newName = '') {
    if (!oldAvatar || !newAvatar) return;
    const db = loadStore();
    if (oldAvatar !== newAvatar && Object.prototype.hasOwnProperty.call(db, oldAvatar)) {
        db[newAvatar] = {
            ...db[oldAvatar],
            updatedAt: Date.now(),
        };
        delete db[oldAvatar];
        saveStore();
    }

    const last = getLastSession();
    if (last?.avatar === oldAvatar) {
        saveLastSession({
            avatar: newAvatar,
            name: newName || last.name,
            chat: last.chat || '',
        });
    }
    notify();
}

/* ------------------------------------------------------------------ */
/* 读取统计与格式化                                                     */
/* ------------------------------------------------------------------ */

export function getCharStats(avatar) {
    if (!avatar) return null;
    const db = loadStore();
    const e = db[avatar];
    if (!e) return null;

    const total = Number(e.totalChars) || 0;
    const charChars = Number(e.charChars) || 0;
    const userChars = Number(e.userChars) || 0;
    const charPct = total > 0 ? Math.round((charChars / total) * 100) : 0;
    const userPct = total > 0 ? 100 - charPct : 0;

    return {
        playSeconds: Number(e.playSeconds) || 0,
        totalChars: total,
        charChars,
        userChars,
        charPct,
        userPct,
        msgCount: Number(e.msgCount) || 0,
        chatCount: Number(e.chatCount) || 0,
        lastChatFile: e.lastChatFile || '',
        chats: e.chats || {},
    };
}

export function formatWordCount(n) {
    const v = Number(n) || 0;
    if (v <= 0) return '';
    if (v >= 10000) return `${(v / 10000).toFixed(v >= 100000 ? 0 : 1)}万字`;
    return `${v.toLocaleString('zh-CN')}字`;
}

export function formatPlayTime(sec) {
    const s = Math.floor(Number(sec) || 0);
    if (s <= 0) return '';
    if (s < 60) return '<1分钟';
    const min = Math.floor(s / 60);
    if (min < 60) return `${min}分钟`;
    const hours = Math.floor(min / 60);
    const remMin = min % 60;
    if (hours >= 10 || remMin === 0) return `${hours}小时`;
    return `${hours}时${remMin}分`;
}

/* ------------------------------------------------------------------ */
/* 拉取角色历史聊天记录 / 分支（/api/chats/search & /api/chats/get）      */
/* ------------------------------------------------------------------ */

export async function fetchCharacterChats(ch) {
    const ctx = getCtx();
    if (!ctx || !ch?.avatar) return [];

    const headers = typeof ctx.getRequestHeaders === 'function' ? ctx.getRequestHeaders() : { 'Content-Type': 'application/json' };
    const res = await fetch('/api/chats/search', {
        method: 'POST',
        headers,
        body: JSON.stringify({
            query: '',
            avatar_url: ch.avatar,
            group_id: null,
        }),
    });

    if (!res.ok) return [];
    const list = await res.json();
    if (!Array.isArray(list)) return [];

    // 更新存档数量缓存
    const entry = ensureEntry(ch.avatar);
    entry.chatCount = list.length;
    saveStore();

    return list.map(item => {
        const cleanName = String(item.file_name ?? '').replace(/\.jsonl$/i, '');
        const isBranch = /branch|checkpoint|fork/i.test(cleanName);
        return {
            fileName: cleanName,
            rawFileName: item.file_name,
            fileSize: item.file_size ?? '',
            messageCount: Number(item.message_count ?? item.chat_items) || 0,
            preview: String(item.preview_message ?? item.mes ?? '').trim(),
            lastMes: item.last_mes ?? '',
            isBranch,
        };
    });
}

/**
 * 统计指定角色某条（或全部）历史聊天的精确字数与 Char/User 占比，并缓存。
 */
export async function computeChatWordStats(ch, chatsList = null) {
    const ctx = getCtx();
    if (!ctx || !ch?.avatar) return null;

    const chats = Array.isArray(chatsList) ? chatsList : await fetchCharacterChats(ch);
    const entry = ensureEntry(ch.avatar);
    const validNames = new Set(chats.map(item => item.fileName));
    if (entry.chats && typeof entry.chats === 'object') {
        for (const key of Object.keys(entry.chats)) {
            if (!validNames.has(key)) delete entry.chats[key];
        }
    }
    entry.chatCount = chats.length;

    const headers = typeof ctx.getRequestHeaders === 'function' ? ctx.getRequestHeaders() : { 'Content-Type': 'application/json' };

    // 按需拉取尚未缓存或大小变化的聊天（一次最多扫描前 12 个近期存档避免卡顿）
    const targets = chats.slice(0, 12);
    for (const item of targets) {
        const cached = entry.chats[item.fileName];
        if (cached && cached.fileSize === item.fileSize && cached.msgCount === item.messageCount && cached.totalChars > 0) {
            continue;
        }
        try {
            const resp = await fetch('/api/chats/get', {
                method: 'POST',
                headers,
                body: JSON.stringify({
                    ch_name: ch.name,
                    file_name: item.fileName,
                    avatar_url: ch.avatar,
                }),
            });
            if (!resp.ok) continue;
            const raw = await resp.json();
            if (!Array.isArray(raw)) continue;
            const metrics = analyzeMessages(raw);
            entry.chats[item.fileName] = {
                ...metrics,
                fileSize: item.fileSize,
                updatedAt: Date.now(),
            };
        } catch {
            /* 单个聊天读取失败跳过 */
        }
    }

    recomputeTotals(entry, null, { zeroWhenEmpty: true });
    entry.chatCount = chats.length;
    entry.updatedAt = Date.now();
    saveStore();
    notify();
    return getCharStats(ch.avatar);
}

/* ------------------------------------------------------------------ */
/* 游玩时长后台计时器（只在阅读页、页面可见、有互动时记录）                 */
/* ------------------------------------------------------------------ */

function markActivity() {
    lastActivityAt = Date.now();
}

export function flushPlayTime() {
    const now = Date.now();
    if (!lastTickAt) {
        lastTickAt = now;
        return;
    }

    const elapsedSec = Math.round((now - lastTickAt) / 1000);
    lastTickAt = now;

    if (elapsedSec <= 0 || elapsedSec > 120) return;
    if (document.visibilityState !== 'visible') return;
    if (document.body.classList.contains('st-shelf-open')) return;
    if (now - lastActivityAt > 3 * 60 * 1000) return;

    const ctx = getCtx();
    const idx = Number(ctx?.characterId);
    const ch = Number.isFinite(idx) ? ctx?.characters?.[idx] : null;
    if (!ch?.avatar) return;

    const entry = ensureEntry(ch.avatar);
    entry.playSeconds = (Number(entry.playSeconds) || 0) + elapsedSec;
    entry.updatedAt = now;
    saveStore();
}

export function startPlayTracker() {
    if (tickTimer) return;
    lastTickAt = Date.now();
    lastActivityAt = Date.now();

    for (const ev of ['pointerdown', 'keydown', 'wheel']) {
        window.addEventListener(ev, markActivity, { passive: true });
    }
    visibilityHandler = () => {
        if (document.visibilityState === 'hidden') {
            flushPlayTime();
            flushSaveStore();
        } else {
            lastTickAt = Date.now();
        }
    };
    pageHideHandler = () => {
        flushPlayTime();
        flushSaveStore();
    };
    document.addEventListener('visibilitychange', visibilityHandler);
    window.addEventListener('pagehide', pageHideHandler);

    tickTimer = window.setInterval(flushPlayTime, 15000);
}

export function stopPlayTracker() {
    flushPlayTime();
    flushSaveStore();
    if (snapshotTimer) {
        clearTimeout(snapshotTimer);
        snapshotTimer = 0;
    }
    if (snapshotIdleId && typeof cancelIdleCallback === 'function') {
        cancelIdleCallback(snapshotIdleId);
        snapshotIdleId = 0;
    }
    if (tickTimer) {
        window.clearInterval(tickTimer);
        tickTimer = 0;
    }
    for (const ev of ['pointerdown', 'keydown', 'wheel']) {
        window.removeEventListener(ev, markActivity);
    }
    if (visibilityHandler) {
        document.removeEventListener('visibilitychange', visibilityHandler);
        visibilityHandler = null;
    }
    if (pageHideHandler) {
        window.removeEventListener('pagehide', pageHideHandler);
        pageHideHandler = null;
    }
}
