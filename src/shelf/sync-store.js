/**
 * 跨设备同步数据存储层（写入酒馆原生 ctx.extensionSettings.better_tavern_ui）
 *
 * 为什么不存 localStorage：
 *   - SillyTavern：用户通常在 VPS 或 PC 局域网部署，多端共享同一服务端 data/<user>/settings.json；
 *   - TauriTavern：通过内置 LAN Sync / TT-Sync 双端同步 data/ 目录中的核心设置。
 *   将「界面偏好设置、世界书分组、最近阅读会话」统一存入 ctx.extensionSettings.better_tavern_ui，
 *   调用 saveSettingsDebounced() 即可在标准 SillyTavern 与 TauriTavern 生态下零配置自动跨设备持久化同步。
 */

import { getCtx } from './util.js';

const EXT_KEY = 'better_tavern_ui';
const SCHEMA_VERSION = 2;

// 自动备份专用标签/分组名：末尾附带不可见零宽字符，避免与用户自建的「备份」冲突
export const BACKUP_TAG_NAME = '备份\u200B';
export const BACKUP_WI_GROUP_ID = 'wig_btu_backup';

export function isBackupTagName(name) {
    return name === BACKUP_TAG_NAME;
}

export function isBackupWorldInfoGroup(group) {
    if (!group || typeof group !== 'object') return false;
    return group.id === BACKUP_WI_GROUP_ID || group.name === BACKUP_TAG_NAME;
}

export const WI_GROUP_COLORS = [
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

const listeners = new Set();

function makeGroupId() {
    const ctx = getCtx();
    if (typeof ctx?.uuidv4 === 'function') {
        return `wig_${ctx.uuidv4().slice(0, 12)}`;
    }
    return `wig_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}

function normalizeBookList(raw) {
    if (!Array.isArray(raw)) return [];
    const seen = new Set();
    const out = [];
    for (const item of raw) {
        const name = String(item ?? '').trim();
        if (!name || seen.has(name)) continue;
        seen.add(name);
        out.push(name);
    }
    return out;
}

function normalizeGroup(raw, fallbackOrder = 0) {
    if (!raw || typeof raw !== 'object') return null;
    const name = String(raw.name ?? '').trim();
    if (!name) return null;
    const id = String(raw.id ?? '').trim() || makeGroupId();
    const color = String(raw.color ?? '').trim();
    const sortOrder = Number.isFinite(Number(raw.sortOrder)) ? Number(raw.sortOrder) : fallbackOrder;
    return {
        id,
        name,
        color,
        books: normalizeBookList(raw.books),
        sortOrder,
    };
}

function ensureBucket({ createIfMissing = false } = {}) {
    const ctx = getCtx();
    if (!ctx) return null;
    if (!ctx.extensionSettings || typeof ctx.extensionSettings !== 'object') {
        if (!createIfMissing) return null;
        ctx.extensionSettings = {};
    }
    let bucket = ctx.extensionSettings[EXT_KEY];
    if (!bucket || typeof bucket !== 'object') {
        if (!createIfMissing) return null;
        bucket = {
            version: SCHEMA_VERSION,
            prefs: {},
            wiGroups: [],
            lastSession: null,
            updatedAt: Date.now(),
        };
        ctx.extensionSettings[EXT_KEY] = bucket;
    }
    if (!Array.isArray(bucket.wiGroups)) {
        bucket.wiGroups = [];
    }
    return bucket;
}

function persistBucket(bucket, { notify = true } = {}) {
    if (!bucket) return;
    bucket.version = SCHEMA_VERSION;
    bucket.updatedAt = Date.now();
    try {
        getCtx()?.saveSettingsDebounced?.();
    } catch {
        /* 忽略 */
    }
    if (notify) notifySyncStoreChanged();
}

/** 酒馆原生 extensionSettings 是否已就绪 */
export function isSyncStoreReady() {
    const ctx = getCtx();
    return Boolean(ctx && ctx.extensionSettings && typeof ctx.extensionSettings === 'object');
}

function clonePlainPrefs(raw) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
    const out = {};
    for (const [k, v] of Object.entries(raw)) {
        if (k === 'skinOptions' && v && typeof v === 'object' && !Array.isArray(v)) {
            const skinMap = {};
            for (const [sid, bag] of Object.entries(v)) {
                if (bag && typeof bag === 'object' && !Array.isArray(bag)) {
                    skinMap[sid] = { ...bag };
                }
            }
            out[k] = skinMap;
        } else if (Array.isArray(v)) {
            out[k] = [...v];
        } else {
            out[k] = v;
        }
    }
    return out;
}

/** 读取跨设备同步的界面偏好覆盖项（尚未初始化时返回 null，便于首次自动迁移 localStorage） */
export function getSyncedPrefs() {
    const bucket = ensureBucket({ createIfMissing: false });
    if (!bucket || !bucket.prefs || typeof bucket.prefs !== 'object' || Array.isArray(bucket.prefs)) {
        return null;
    }
    return clonePlainPrefs(bucket.prefs);
}

/** 将界面偏好覆盖项写入酒馆原生 extensionSettings 并触发跨设备落盘 */
export function writeSyncedPrefs(overrides) {
    const bucket = ensureBucket({ createIfMissing: true });
    if (!bucket) return false;
    bucket.prefs = clonePlainPrefs(overrides);
    persistBucket(bucket, { notify: false });
    return true;
}

/** 读取跨设备同步的「继续阅读」上次会话信息 */
export function getSyncedLastSession() {
    const bucket = ensureBucket({ createIfMissing: false });
    const s = bucket?.lastSession;
    if (!s || typeof s !== 'object' || !s.avatar) return null;
    return {
        avatar: String(s.avatar),
        name: String(s.name ?? ''),
        chat: String(s.chat ?? ''),
        at: Number(s.at) || 0,
    };
}

/** 将「继续阅读」上次会话写入酒馆原生 extensionSettings */
export function writeSyncedLastSession(session) {
    if (!session?.avatar) return false;
    const bucket = ensureBucket({ createIfMissing: true });
    if (!bucket) return false;
    const prev = bucket.lastSession;
    const next = {
        avatar: String(session.avatar),
        name: String(session.name ?? ''),
        chat: String(session.chat ?? ''),
        at: Number(session.at) || Date.now(),
    };
    if (prev && prev.avatar === next.avatar && prev.chat === next.chat && prev.name === next.name) {
        return true;
    }
    bucket.lastSession = next;
    persistBucket(bucket, { notify: false });
    return true;
}

export function notifySyncStoreChanged() {
    for (const fn of [...listeners]) {
        try {
            fn();
        } catch {
            /* 忽略 */
        }
    }
}

export function onSyncStoreChange(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
}

/** 读取全部世界书分组（按 sortOrder 排序后的浅拷贝列表） */
export function getWorldInfoGroups() {
    const bucket = ensureBucket({ createIfMissing: false });
    if (!bucket || !Array.isArray(bucket.wiGroups)) return [];
    const normalized = [];
    const seenIds = new Set();
    bucket.wiGroups.forEach((raw, idx) => {
        const g = normalizeGroup(raw, idx + 1);
        if (!g || seenIds.has(g.id)) return;
        seenIds.add(g.id);
        normalized.push(g);
    });
    normalized.sort((a, b) => a.sortOrder - b.sortOrder || a.name.localeCompare(b.name, 'zh'));
    return normalized;
}

/** 按 ID 查找单个世界书分组 */
export function getWorldInfoGroupById(groupId) {
    if (!groupId) return null;
    return getWorldInfoGroups().find(g => g.id === groupId) ?? null;
}

/** 查询某本世界书所属的全部自定义分组 */
export function getGroupsForBook(bookName, groups = getWorldInfoGroups()) {
    if (!bookName) return [];
    return groups.filter(g => g.books.includes(bookName));
}

function writeGroups(groups) {
    const bucket = ensureBucket({ createIfMissing: true });
    if (!bucket) return false;
    bucket.wiGroups = groups.map((g, i) => ({
        id: g.id,
        name: g.name,
        color: g.color || '',
        books: normalizeBookList(g.books),
        sortOrder: Number.isFinite(Number(g.sortOrder)) ? Number(g.sortOrder) : i + 1,
    }));
    persistBucket(bucket);
    return true;
}

/** 创建世界书分组（同名不重复创建，可选立即附带若干世界书） */
export function createWorldInfoGroup(name, { color = '', books = [] } = {}) {
    const clean = String(name ?? '').trim();
    if (!clean) return null;
    const groups = getWorldInfoGroups();
    const existing = groups.find(g => g.name.toLowerCase() === clean.toLowerCase());
    if (existing) {
        if (books.length > 0) {
            const merged = normalizeBookList([...existing.books, ...books]);
            if (merged.length !== existing.books.length) {
                existing.books = merged;
                writeGroups(groups);
            }
        }
        return { group: existing, created: false };
    }

    const maxOrder = groups.reduce((acc, g) => Math.max(acc, Number(g.sortOrder) || 0), 0);
    const chosenColor = color || WI_GROUP_COLORS[groups.length % WI_GROUP_COLORS.length];
    const group = {
        id: makeGroupId(),
        name: clean,
        color: chosenColor,
        books: normalizeBookList(books),
        sortOrder: maxOrder + 1,
    };
    groups.push(group);
    writeGroups(groups);
    return { group, created: true };
}

/** 确保受保护的自动「备份」世界书分组存在，并可选追加世界书 */
export function ensureBackupWorldInfoGroup({ books = [] } = {}) {
    const groups = getWorldInfoGroups();
    const existing = groups.find(g => isBackupWorldInfoGroup(g));
    if (existing) {
        let dirty = false;
        if (existing.name !== BACKUP_TAG_NAME) {
            existing.name = BACKUP_TAG_NAME;
            dirty = true;
        }
        if (books.length > 0) {
            const merged = normalizeBookList([...existing.books, ...books]);
            if (merged.length !== existing.books.length) {
                existing.books = merged;
                dirty = true;
            }
        }
        if (dirty) writeGroups(groups);
        return existing;
    }

    const maxOrder = groups.reduce((acc, g) => Math.max(acc, Number(g.sortOrder) || 0), 0);
    const group = {
        id: BACKUP_WI_GROUP_ID,
        name: BACKUP_TAG_NAME,
        color: '#64748b',
        books: normalizeBookList(books),
        sortOrder: maxOrder + 1,
    };
    groups.push(group);
    writeGroups(groups);
    return group;
}

/** 重命名世界书分组 */
export function renameWorldInfoGroup(groupId, nextName) {
    const clean = String(nextName ?? '').trim();
    if (!groupId || !clean) return { ok: false, reason: 'empty' };
    const groups = getWorldInfoGroups();
    const target = groups.find(g => g.id === groupId);
    if (!target) return { ok: false, reason: 'missing' };
    if (isBackupWorldInfoGroup(target)) return { ok: false, reason: 'protected' };
    const dup = groups.find(g => g.id !== groupId && g.name.toLowerCase() === clean.toLowerCase());
    if (dup) return { ok: false, reason: 'duplicate' };
    if (target.name === clean) return { ok: true, group: target };
    target.name = clean;
    writeGroups(groups);
    return { ok: true, group: target };
}

/** 批量设置分组颜色 */
export function setWorldInfoGroupsColor(groupIds, color) {
    const idSet = new Set((groupIds ?? []).filter(Boolean));
    if (idSet.size === 0) return 0;
    const groups = getWorldInfoGroups();
    let changed = 0;
    for (const g of groups) {
        if (idSet.has(g.id)) {
            g.color = String(color ?? '').trim();
            changed += 1;
        }
    }
    if (changed > 0) writeGroups(groups);
    return changed;
}

/** 批量删除分组（仅删除分组元数据，不删除世界书文件；自动跳过受保护的备份分组） */
export function deleteWorldInfoGroups(groupIds) {
    const idSet = new Set((groupIds ?? []).filter(Boolean));
    if (idSet.size === 0) return 0;
    const groups = getWorldInfoGroups();
    const next = groups.filter(g => isBackupWorldInfoGroup(g) || !idSet.has(g.id));
    const removed = groups.length - next.length;
    if (removed > 0) writeGroups(next);
    return removed;
}

/** 将若干世界书批量添加到指定分组（返回实际新增本数） */
export function addBooksToWorldInfoGroup(groupId, bookNames) {
    if (!groupId) return 0;
    const incoming = normalizeBookList(bookNames);
    if (incoming.length === 0) return 0;
    const groups = getWorldInfoGroups();
    const target = groups.find(g => g.id === groupId);
    if (!target) return 0;
    const before = target.books.length;
    target.books = normalizeBookList([...target.books, ...incoming]);
    const added = target.books.length - before;
    if (added > 0) writeGroups(groups);
    return added;
}

/** 将若干世界书批量移出指定分组（返回实际移出本数） */
export function removeBooksFromWorldInfoGroup(groupId, bookNames) {
    if (!groupId) return 0;
    const rmSet = new Set(normalizeBookList(bookNames));
    if (rmSet.size === 0) return 0;
    const groups = getWorldInfoGroups();
    const target = groups.find(g => g.id === groupId);
    if (!target) return 0;
    const before = target.books.length;
    target.books = target.books.filter(b => !rmSet.has(b));
    const removed = before - target.books.length;
    if (removed > 0) writeGroups(groups);
    return removed;
}

/** 直接替换指定分组的世界书成员列表（供「管理分组世界书」弹窗使用） */
export function setBooksInWorldInfoGroup(groupId, bookNames) {
    if (!groupId) return false;
    const groups = getWorldInfoGroups();
    const target = groups.find(g => g.id === groupId);
    if (!target) return false;
    const next = normalizeBookList(bookNames);
    const same = next.length === target.books.length && next.every((b, i) => b === target.books[i]);
    if (same) return false;
    target.books = next;
    writeGroups(groups);
    return true;
}

/** 一次操作：批量对若干世界书执行添加分组列表与移除分组列表 */
export function batchUpdateBookGroups(bookNames, { addGroupIds = [], removeGroupIds = [] } = {}) {
    const books = normalizeBookList(bookNames);
    if (books.length === 0) return false;
    const addSet = new Set((addGroupIds ?? []).filter(Boolean));
    const rmSet = new Set((removeGroupIds ?? []).filter(Boolean));
    if (addSet.size === 0 && rmSet.size === 0) return false;

    const bookSet = new Set(books);
    const groups = getWorldInfoGroups();
    let dirty = false;

    for (const g of groups) {
        if (addSet.has(g.id)) {
            const merged = normalizeBookList([...g.books, ...books]);
            if (merged.length !== g.books.length) {
                g.books = merged;
                dirty = true;
            }
        } else if (rmSet.has(g.id)) {
            const next = g.books.filter(b => !bookSet.has(b));
            if (next.length !== g.books.length) {
                g.books = next;
                dirty = true;
            }
        }
    }

    if (dirty) writeGroups(groups);
    return dirty;
}

/** 当世界书被重命名时，同步更新所有自定义分组中的书名引用 */
export function renameBookInWorldInfoGroups(oldName, newName) {
    const from = String(oldName ?? '').trim();
    const to = String(newName ?? '').trim();
    if (!from || !to || from === to) return false;
    const groups = getWorldInfoGroups();
    let dirty = false;
    for (const g of groups) {
        if (!g.books.includes(from)) continue;
        g.books = normalizeBookList(g.books.map(b => (b === from ? to : b)));
        dirty = true;
    }
    if (dirty) writeGroups(groups);
    return dirty;
}

/** 当世界书被删除时，清理所有分组中对这些书名的引用 */
export function pruneDeletedBooksFromGroups(deletedBookNames) {
    const delSet = new Set(normalizeBookList(deletedBookNames));
    if (delSet.size === 0) return false;
    const groups = getWorldInfoGroups();
    let dirty = false;
    for (const g of groups) {
        const next = g.books.filter(b => !delSet.has(b));
        if (next.length !== g.books.length) {
            g.books = next;
            dirty = true;
        }
    }
    if (dirty) writeGroups(groups);
    return dirty;
}

/** 重排分组顺序（将 draggedIds 移动到 targetGroupId 之前或之后） */
export function reorderWorldInfoGroups(draggedIds, targetGroupId, position = 'before') {
    const dragSet = new Set((draggedIds ?? []).filter(Boolean));
    if (dragSet.size === 0 || !targetGroupId || dragSet.has(targetGroupId)) return false;
    const groups = getWorldInfoGroups();
    const moving = groups.filter(g => dragSet.has(g.id));
    if (moving.length === 0) return false;
    const rest = groups.filter(g => !dragSet.has(g.id));
    const targetIdx = rest.findIndex(g => g.id === targetGroupId);
    if (targetIdx < 0) return false;
    const insertAt = position === 'after' ? targetIdx + 1 : targetIdx;
    rest.splice(insertAt, 0, ...moving);
    rest.forEach((g, idx) => {
        g.sortOrder = idx + 1;
    });
    writeGroups(rest);
    return true;
}
