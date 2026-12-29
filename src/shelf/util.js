/**
 * 公共工具：转义 / 时间 / 封面 / 真实酒馆标签 / 静默删卡
 */

const ESCAPE_MAP = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const HTML_NS = 'http://www.w3.org/1999/xhtml';

export function esc(value) {
    return String(value ?? '').replace(/[&<>"']/g, ch => ESCAPE_MAP[ch]);
}

/* 跨 realm（如酒馆助手 iframe 中由 Vue/React 创建再挂载到主文档的节点）安全 DOM 类型判断 */
export function isDomNode(value) {
    return value != null && typeof value === 'object' && typeof value.nodeType === 'number';
}

export function isDomElement(value) {
    return value != null && typeof value === 'object' && value.nodeType === 1;
}

export function isHtmlElement(value) {
    return isDomElement(value) && (value.namespaceURI === HTML_NS || !value.namespaceURI);
}

export function isHtmlTag(value, tagName) {
    return isHtmlElement(value) && value.tagName?.toUpperCase() === tagName;
}

export function relTime(ts) {
    const n = Number(ts);
    if (!Number.isFinite(n) || n <= 0) return '';
    const diff = Date.now() - n;
    if (diff < 0) return '';
    const min = Math.floor(diff / 60000);
    if (min < 1) return '刚刚';
    if (min < 60) return `${min} 分钟前`;
    const hour = Math.floor(min / 60);
    if (hour < 24) return `${hour} 小时前`;
    const day = Math.floor(hour / 24);
    if (day < 30) return `${day} 天前`;
    const month = Math.floor(day / 30);
    if (month < 12) return `${month} 个月前`;
    return `${Math.floor(month / 12)} 年前`;
}

export function getCtx() {
    try {
        return globalThis.SillyTavern?.getContext?.() ?? null;
    } catch {
        return null;
    }
}

export function isTauriTavern() {
    return Boolean(
        globalThis.__TAURITAVERN__ ||
            globalThis.__TAURITAVERN_MAIN_READY__ ||
            globalThis.__TAURITAVERN_PANEL_RUNTIME__ ||
            document.getElementById('tauritavern_settings_button'),
    );
}

const avatarVersions = new Map();

export function bumpAvatarVersion(avatar) {
    const key = String(avatar ?? '').trim();
    if (!key) return 0;
    const ver = Date.now();
    avatarVersions.set(key, ver);
    return ver;
}

export function getAvatarVersion(avatar) {
    const key = String(avatar ?? '').trim();
    return key ? avatarVersions.get(key) || 0 : 0;
}

export function buildMultipartHeaders(ctx = getCtx()) {
    if (typeof ctx?.getRequestHeaders === 'function') {
        const raw = ctx.getRequestHeaders({ omitContentType: true });
        if (raw && typeof raw === 'object') {
            const out = { ...raw };
            delete out['Content-Type'];
            delete out['content-type'];
            return out;
        }
    }
    return {};
}

export function coverUrl(character) {
    if (!character?.avatar) return '';
    let url = '';
    try {
        const ctx = getCtx();
        if (typeof ctx?.getThumbnailUrl === 'function') {
            url = ctx.getThumbnailUrl('avatar', character.avatar);
        }
    } catch {
        /* 落到兜底 URL */
    }
    if (!url) {
        url = `/thumbnail?type=avatar&file=${encodeURIComponent(character.avatar)}`;
    }
    const ver = getAvatarVersion(character.avatar);
    if (ver) {
        url += `${url.includes('?') ? '&' : '?'}v=${ver}`;
    }
    return url;
}

export function fullAvatarUrl(character) {
    if (!character?.avatar) return '';
    let url = `/characters/${encodeURIComponent(character.avatar)}`;
    const ver = getAvatarVersion(character.avatar);
    if (ver) {
        url += `?t=${ver}`;
    }
    return url;
}

export const zhCollator = new Intl.Collator('zh');

export function isFav(ch) {
    return ch?.fav === true || ch?.fav === 'true';
}

/* ------------------------------------------------------------------ */
/* 酒馆真实标签读取（仅读取 ctx.tagMap + ctx.tags，不再把未导入的作者标签混入） */
/* ------------------------------------------------------------------ */

export function buildTagByIdMap(ctx = getCtx()) {
    const byId = new Map();
    const allTags = Array.isArray(ctx?.tags) ? ctx.tags : [];
    for (let i = 0; i < allTags.length; i++) {
        const t = allTags[i];
        if (t?.id && t?.name) byId.set(t.id, t);
    }
    return byId;
}

export function getCharacterTags(ch, ctx = getCtx(), prebuiltById = null) {
    if (!ch?.avatar) return [];
    const byId = prebuiltById instanceof Map ? prebuiltById : buildTagByIdMap(ctx);

    const mappedIds = ctx?.tagMap?.[ch.avatar];
    if (!Array.isArray(mappedIds) || mappedIds.length === 0) return [];

    const result = [];
    const seenIds = mappedIds.length > 1 ? new Set() : null;
    for (let i = 0; i < mappedIds.length; i++) {
        const id = mappedIds[i];
        if (seenIds) {
            if (seenIds.has(id)) continue;
            seenIds.add(id);
        }
        const tag = byId.get(id);
        if (!tag?.name) continue;
        result.push({ id: tag.id, name: tag.name, color: tag.color || '' });
    }

    return result;
}

export function getEmbeddedCharacterTags(ch) {
    if (!ch) return [];
    const raw = Array.isArray(ch.data?.tags)
        ? ch.data.tags
        : Array.isArray(ch.tags)
          ? ch.tags
          : typeof ch.data?.tags === 'string'
            ? ch.data.tags.split(',')
            : typeof ch.tags === 'string'
              ? ch.tags.split(',')
              : [];
    const out = [];
    const seen = new Set();
    for (const item of raw) {
        const name = String(item ?? '').trim();
        const lower = name.toLowerCase();
        if (!name || seen.has(lower) || lower === 'root' || lower === 'tavern') continue;
        seen.add(lower);
        out.push(name);
    }
    return out;
}

function parseTagSortOrder(raw) {
    if (raw === null || raw === undefined || raw === '') return 999999;
    const n = Number(raw);
    return Number.isFinite(n) ? n : 999999;
}

export function collectShelfTags(characters, ctx = getCtx(), prebuiltById = null) {
    const byId = new Map();
    const map = new Map();
    const allTags = Array.isArray(ctx?.tags) ? ctx.tags : [];

    for (let i = 0; i < allTags.length; i++) {
        const t = allTags[i];
        if (!t?.name) continue;
        if (t.id) byId.set(t.id, t);
        if (!map.has(t.name)) {
            map.set(t.name, {
                id: t.id,
                name: t.name,
                color: t.color || '',
                count: 0,
                sortOrder: parseTagSortOrder(t.sort_order),
            });
        }
    }
    if (prebuiltById instanceof Map) {
        for (const [k, v] of prebuiltById) {
            if (!byId.has(k)) byId.set(k, v);
        }
    }

    const list = Array.isArray(characters) ? characters : [];
    const tagMap = ctx?.tagMap;
    if (tagMap && typeof tagMap === 'object') {
        for (let i = 0; i < list.length; i++) {
            const ch = list[i];
            if (!ch?.avatar) continue;
            const mappedIds = tagMap[ch.avatar];
            if (!Array.isArray(mappedIds) || mappedIds.length === 0) continue;
            const seenIds = mappedIds.length > 1 ? new Set() : null;
            for (let j = 0; j < mappedIds.length; j++) {
                const id = mappedIds[j];
                if (seenIds) {
                    if (seenIds.has(id)) continue;
                    seenIds.add(id);
                }
                const tag = byId.get(id);
                if (!tag?.name) continue;
                const cur = map.get(tag.name);
                if (cur) {
                    cur.count += 1;
                    if (!cur.color && tag.color) cur.color = tag.color;
                } else {
                    map.set(tag.name, {
                        id: tag.id,
                        name: tag.name,
                        color: tag.color || '',
                        count: 1,
                        sortOrder: 999999,
                    });
                }
            }
        }
    }

    return [...map.values()].sort(
        (a, b) =>
            a.sortOrder - b.sortOrder ||
            b.count - a.count ||
            zhCollator.compare(a.name, b.name),
    );
}

/* ------------------------------------------------------------------ */
/* 静默后端删除角色卡（绕过酒馆前端“临时聊天中”弹窗与逐卡橙色刷屏通知）  */
/* ------------------------------------------------------------------ */

export async function deleteCharactersSilently(avatars, { deleteChats = false, onProgress } = {}) {
    const uniqueAvatars = [...new Set((Array.isArray(avatars) ? avatars : []).filter(Boolean))];
    if (uniqueAvatars.length === 0) return { deleted: [], failed: [] };

    const ctx = getCtx();
    if (!ctx) throw new Error('酒馆尚未就绪，请刷新后重试');

    const list = Array.isArray(ctx.characters) ? ctx.characters : [];
    const byAvatar = new Map();
    for (let i = 0; i < list.length; i++) {
        const ch = list[i];
        if (ch?.avatar) byAvatar.set(ch.avatar, { ch, idx: i });
    }

    // 仅当被删角色恰好是当前已打开的真实角色时，先静默退出该角色对话；
    // 在首页或临时聊天状态下不调酒馆前端 deleteCharacter，彻底消除“您当前处于临时聊天中”弹窗与逐卡 toastr 刷屏
    const activeIdx = ctx.characterId !== undefined && ctx.characterId !== null ? Number(ctx.characterId) : -1;
    const activeAvatar = Number.isInteger(activeIdx) && activeIdx >= 0 ? list[activeIdx]?.avatar : null;
    if (activeAvatar && uniqueAvatars.includes(activeAvatar)) {
        try {
            const scriptMod = await import('/script.js');
            if (typeof scriptMod.closeCurrentChat === 'function') {
                await scriptMod.closeCurrentChat();
            }
        } catch (err) {
            console.warn('[BetterTavern UI] 删卡前静默关闭当前对话失败:', err);
        }
    }

    const headers = typeof ctx.getRequestHeaders === 'function' ? ctx.getRequestHeaders() : { 'Content-Type': 'application/json' };
    const deleted = [];
    const failed = [];

    for (let i = 0; i < uniqueAvatars.length; i++) {
        const av = uniqueAvatars[i];
        const info = byAvatar.get(av) ?? { ch: { avatar: av, name: av }, idx: -1 };
        onProgress?.(i, uniqueAvatars.length, info.ch);

        try {
            const res = await fetch('/api/characters/delete', {
                method: 'POST',
                headers,
                body: JSON.stringify({
                    avatar_url: av,
                    delete_chats: Boolean(deleteChats),
                }),
                cache: 'no-cache',
            });

            if (!res.ok) {
                failed.push({ avatar: av, error: `请求失败（${res.status}）` });
                continue;
            }

            deleted.push(av);

            // 同步清理前端本地残余状态与标签映射，并广播 CHARACTER_DELETED 供扩展清理附件/正则/主题绑定（不弹原生 toastr）
            if (ctx.tagMap && Object.hasOwn(ctx.tagMap, av)) {
                delete ctx.tagMap[av];
            }
            try {
                localStorage.removeItem(`AlertWI_${av}`);
                localStorage.removeItem(`AlertRegex_${av}`);
                localStorage.removeItem(`mediaWarningShown:${av}`);
            } catch {
                /* 忽略 */
            }
            if (ctx.eventSource?.emit && ctx.eventTypes?.CHARACTER_DELETED) {
                try {
                    await ctx.eventSource.emit(ctx.eventTypes.CHARACTER_DELETED, {
                        id: info.idx,
                        character: info.ch,
                    });
                } catch {
                    /* 忽略单个扩展监听异常 */
                }
            }
        } catch (err) {
            failed.push({ avatar: av, error: err?.message || String(err) });
        }
    }

    // 整批完成后只做 1 次角色列表刷新与 1 次设置落盘，避免 N 次重刷
    if (deleted.length > 0) {
        try {
            if (typeof ctx.getCharacters === 'function') {
                await ctx.getCharacters();
            } else {
                const scriptMod = await import('/script.js');
                await scriptMod.getCharacters?.();
            }
        } catch (err) {
            console.warn('[BetterTavern UI] 删卡后刷新角色列表失败:', err);
        }
        try {
            ctx.saveSettingsDebounced?.();
        } catch {
            /* 忽略 */
        }
    }

    return { deleted, failed };
}
