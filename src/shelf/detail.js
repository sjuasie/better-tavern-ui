/**
 * 角色卡详情与全功能管理居中弹窗（#st-detail v0.1）
 *
 * 与批量导入器 / 工作台统一居中弹窗视觉语言，完整覆盖酒馆原生角色管理功能：
 *   - 收藏切换、标签增删与即时新建标签（直连酒馆 ctx.tags + ctx.tagMap）
 *   - 主世界书绑定、附加世界书（charLore）绑定、当前聊天世界书（chat_metadata.world_info）绑定与直达编辑
 *   - 关联用户设定（Connected Personas）绑定与快速切换
 *   - 导出 PNG / JSON、复制、重命名、替换为新文件/URL、转为 Persona、导入内嵌标签/世界书、
 *     来源链接、设为欢迎页助理、角色设置覆盖、打开图库与原生编辑面板
 *   - 安全删除角色卡弹窗：支持勾选连带删除全部聊天记录与绑定的世界书（附跨角色共用风险提醒）
 */

import {
    esc,
    coverUrl,
    fullAvatarUrl,
    bumpAvatarVersion,
    buildMultipartHeaders,
    getCtx,
    isFav,
    isTauriTavern,
    relTime,
    getCharacterTags,
    getEmbeddedCharacterTags,
    deleteCharactersSilently,
} from './util.js';
import { syncModalOpenClass } from '../themes/palette.js';
import { deleteWorldBooksSilentlyLazy } from '../ui/lazy-loader.js';
import {
    beginCharacterReplaceGuard,
    saveNewWorldInfoSafely,
    updateExistingCharacter,
    updateExistingCharacterFromUrl,
} from './char-update.js';
import {
    getCharStats,
    formatWordCount,
    formatPlayTime,
    fetchCharacterChats,
    computeChatWordStats,
    removeChatFromStats,
    renameChatInStats,
    renameCharInStats,
} from './stats.js';

const DETAIL_ID = 'st-detail';
const TABS = [
    { id: 'chats', label: '存档与统计' },
    { id: 'world', label: '世界书' },
    { id: 'personas', label: '用户设定' },
    { id: 'overview', label: '概览' },
    { id: 'greetings', label: '开场白' },
    { id: 'example', label: '示例' },
    { id: 'notes', label: '作者注释' },
];

let root = null;
let refs = null;
let currentIdx = null;
let currentTab = 'chats';
let cachedChats = [];
let chatsLoading = false;
let statsComputing = false;
let chatFilterQuery = '';
let openPopover = null; // 'tags' | 'export' | 'more' | null
let tagSearchQuery = '';
let deleteConfirmOpen = false;
let deleteBusy = false;
let renameState = null; // { name: string, renameChats: boolean, busy: boolean, error: string }
let replaceState = null; // { mode: 'file' | 'url', file: File | null, url: string, backupOld: boolean, worldPolicy: 'keep' | 'import-new', busy: boolean }
let avatarViewerOpen = false;
let avatarUploading = false;
let deletingChatFile = null;
let renamingChatFile = null;
let hydratingAvatar = null;

// 防抖自动保存状态（#1 角色卡详情全项可编辑）
let pendingPatch = null; // { avatar, idx, top: {}, data: {}, depthPrompt: null }
let autoSaveTimer = 0;
let saveStatus = 'idle'; // 'idle' | 'pending' | 'saving' | 'saved' | 'error'
let saveStatusTimer = 0;
let saveErrorMsg = '';
let saveChain = Promise.resolve();

let wiModCache = null;
let tagsModCache = null;
let personasModCache = null;
let scriptModCache = null;

let onOpenChat = null;
let onNewChat = null;
let onOpenTimeline = null;
let onOpenWorldInfo = null;
let onOpenNativeChars = null;
let onChanged = null;

async function getWiMod() {
    if (!wiModCache) wiModCache = await import('/scripts/world-info.js');
    return wiModCache;
}
async function getTagsMod() {
    if (!tagsModCache) tagsModCache = await import('/scripts/tags.js');
    return tagsModCache;
}
async function getPersonasMod() {
    if (!personasModCache) personasModCache = await import('/scripts/personas.js');
    return personasModCache;
}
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

function notifyChanged() {
    onChanged?.();
}

function getChar() {
    if (currentIdx === null) return null;
    return getCtx()?.characters?.[currentIdx] ?? null;
}

function getCharFileBase(ch) {
    return String(ch?.avatar ?? '').replace(/\.[^.]+$/, '');
}

function isCurrentActiveChar(idx = currentIdx) {
    const raw = getCtx()?.characterId;
    if (raw === undefined || raw === null || raw === '') return false;
    return Number(raw) === Number(idx);
}

export function getField(ch, ctx = getCtx()) {
    const d = ch?.data ?? {};
    const dp = d.extensions?.depth_prompt && typeof d.extensions.depth_prompt === 'object' ? d.extensions.depth_prompt : null;
    const rawDepth = Number(dp?.depth);
    return {
        name: ch?.name ?? d.name ?? '未命名',
        creator: d.creator ?? ch?.creator ?? '',
        version: d.character_version ?? '',
        description: ch?.description ?? d.description ?? '',
        personality: ch?.personality ?? d.personality ?? '',
        scenario: ch?.scenario ?? d.scenario ?? '',
        firstMes: ch?.first_mes ?? d.first_mes ?? '',
        example: ch?.mes_example ?? d.mes_example ?? '',
        notes: d.creator_notes ?? ch?.creatorcomment ?? '',
        systemPrompt: d.system_prompt ?? '',
        postHistory: d.post_history_instructions ?? '',
        greetings: Array.isArray(d.alternate_greetings) ? d.alternate_greetings : [],
        depthPrompt: {
            prompt: String(dp?.prompt ?? ''),
            depth: Number.isFinite(rawDepth) ? rawDepth : 4,
            role: String(dp?.role || 'system'),
        },
        tags: getCharacterTags(ch, ctx),
        world: d.extensions?.world ?? '',
        characterBook: d.character_book ?? ch?.character_book ?? null,
    };
}

function getWorldNames() {
    return Array.isArray(wiModCache?.world_names) ? wiModCache.world_names : [];
}

function isWorldNamesLoaded() {
    return Array.isArray(wiModCache?.world_names);
}

async function hydrateShallowCharacter(idx, avatar) {
    const ctx = getCtx();
    const ch = ctx?.characters?.[idx];
    if (!ch || ch.avatar !== avatar || !ch.shallow) return false;

    hydratingAvatar = avatar;
    try {
        const scriptMod = await getScriptMod();
        if (typeof scriptMod?.unshallowCharacter === 'function') {
            await scriptMod.unshallowCharacter(idx);
        }
        const after = getCtx()?.characters?.[idx];
        if (after && after.avatar === avatar && after.shallow) {
            const headers =
                typeof ctx?.getRequestHeaders === 'function'
                    ? ctx.getRequestHeaders()
                    : { 'Content-Type': 'application/json' };
            const res = await fetch('/api/characters/get', {
                method: 'POST',
                headers,
                body: JSON.stringify({ avatar_url: avatar }),
            });
            if (res.ok) {
                const full = await res.json();
                if (full && typeof full === 'object' && getCtx()?.characters?.[idx]?.avatar === avatar) {
                    getCtx().characters[idx] = full;
                }
            }
        }
        return true;
    } catch (err) {
        console.warn('[BetterTavern UI] 加载完整角色卡数据失败:', err);
        return false;
    } finally {
        if (hydratingAvatar === avatar) hydratingAvatar = null;
    }
}

function getAuxWorlds(ch) {
    const base = getCharFileBase(ch);
    const list = wiModCache?.world_info?.charLore;
    if (!Array.isArray(list) || !base) return [];
    const hit = list.find(e => e?.name === base);
    return Array.isArray(hit?.extraBooks) ? [...hit.extraBooks] : [];
}

function findOtherCharsUsingWorld(bookName, excludeAvatar) {
    if (!bookName) return [];
    const chars = getCtx()?.characters ?? [];
    const charLore = Array.isArray(wiModCache?.world_info?.charLore) ? wiModCache.world_info.charLore : [];
    const auxUsers = new Set();
    for (const entry of charLore) {
        if (entry?.name && Array.isArray(entry.extraBooks) && entry.extraBooks.includes(bookName)) {
            auxUsers.add(entry.name);
        }
    }
    const shared = [];
    for (const c of chars) {
        if (!c || c.avatar === excludeAvatar) continue;
        const primary = c?.data?.extensions?.world === bookName;
        if (primary || (auxUsers.size > 0 && auxUsers.has(getCharFileBase(c)))) {
            shared.push(c.name || c.avatar);
        }
    }
    return shared;
}

/* ------------------------------------------------------------------ */
/* 酒馆原生写操作（全部兼容首页未载入聊天状态与阅读页活跃状态）            */
/* ------------------------------------------------------------------ */

async function mergeCharacterAttributes(avatar, attrs) {
    const ctx = getCtx();
    const headers = typeof ctx?.getRequestHeaders === 'function'
        ? ctx.getRequestHeaders()
        : { 'Content-Type': 'application/json' };
    const res = await fetch('/api/characters/merge-attributes', {
        method: 'POST',
        headers,
        body: JSON.stringify({ avatar, ...attrs }),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
}

function updateSaveStatusUI(status, errMsg = '') {
    saveStatus = status;
    saveErrorMsg = errMsg;
    clearTimeout(saveStatusTimer);
    saveStatusTimer = 0;

    const el = refs?.saveStatusEl;
    if (!el) return;
    el.className = `st-d-save-status is-${status}`;

    if (status === 'pending') {
        el.innerHTML = `<i class="fa-regular fa-pen-to-square"></i><span>待保存…</span>`;
    } else if (status === 'saving') {
        el.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i><span>正在保存…</span>`;
    } else if (status === 'saved') {
        el.innerHTML = `<i class="fa-solid fa-check"></i><span>已自动保存</span>`;
        saveStatusTimer = window.setTimeout(() => {
            if (saveStatus === 'saved' && refs?.saveStatusEl) {
                refs.saveStatusEl.className = 'st-d-save-status is-idle';
                refs.saveStatusEl.innerHTML = '';
                saveStatus = 'idle';
            }
        }, 2400);
    } else if (status === 'error') {
        el.innerHTML = `<i class="fa-solid fa-triangle-exclamation"></i><span>保存失败${errMsg ? `（${esc(errMsg)}）` : ''}</span>`;
    } else {
        el.innerHTML = '';
    }
}

function syncNativeActiveCharInputs(ch, payload) {
    if (!isCurrentActiveChar()) return;
    const setVal = (id, val) => {
        if (val === undefined) return;
        const el = document.getElementById(id);
        if (el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement || el instanceof HTMLSelectElement) {
            el.value = String(val);
        }
    };
    const d = payload.data ?? {};
    setVal('description_textarea', d.description);
    setVal('personality_textarea', d.personality);
    setVal('scenario_pole', d.scenario);
    setVal('firstmessage_textarea', d.first_mes);
    setVal('mes_example_textarea', d.mes_example);
    setVal('creator_notes_textarea', d.creator_notes);
    setVal('system_prompt_textarea', d.system_prompt);
    setVal('post_history_instructions_textarea', d.post_history_instructions);
    setVal('creator_textarea', d.creator);
    setVal('character_version_textarea', d.character_version);
    const dp = d.extensions?.depth_prompt;
    if (dp) {
        setVal('depth_prompt_prompt', dp.prompt);
        setVal('depth_prompt_depth', dp.depth);
        setVal('depth_prompt_role', dp.role);
    }
    try {
        const ctx = getCtx();
        if (ctx?.eventSource?.emit && ctx?.eventTypes?.CHARACTER_EDITED) {
            void ctx.eventSource.emit(ctx.eventTypes.CHARACTER_EDITED, { detail: { id: currentIdx, character: ch } });
        }
    } catch {
        /* 忽略 */
    }
}

function flushPendingSave() {
    clearTimeout(autoSaveTimer);
    autoSaveTimer = 0;
    const batch = pendingPatch;
    if (!batch) return saveChain;
    pendingPatch = null;

    const payload = { ...batch.top };
    if (Object.keys(batch.data).length > 0 || batch.depthPrompt) {
        payload.data = { ...batch.data };
        if (batch.depthPrompt) {
            payload.data.extensions = {
                ...(payload.data.extensions ?? {}),
                depth_prompt: { ...batch.depthPrompt },
            };
        }
    }

    updateSaveStatusUI('saving');

    saveChain = saveChain
        .catch(() => {})
        .then(async () => {
            try {
                await mergeCharacterAttributes(batch.avatar, payload);
                const ch = getCtx()?.characters?.find(c => c?.avatar === batch.avatar);
                if (ch) syncNativeActiveCharInputs(ch, payload);
                if (!pendingPatch) updateSaveStatusUI('saved');
                notifyChanged();
            } catch (err) {
                console.warn('[BetterTavern UI] 自动保存角色卡字段失败:', err);
                updateSaveStatusUI('error', err?.message || '网络异常');
                toast('error', `自动保存失败：${err?.message || err}`);
            }
        });

    return saveChain;
}

function queueCharacterFieldEdit(field, value, { immediate = false } = {}) {
    const ch = getChar();
    if (!ch || !ch.avatar) return;

    // 切卡保护：若未落盘的改动属于另一张卡，先立即 flush
    if (pendingPatch && pendingPatch.avatar !== ch.avatar) {
        void flushPendingSave();
    }

    ch.data = ch.data || {};
    if (!pendingPatch) {
        pendingPatch = { avatar: ch.avatar, idx: currentIdx, top: {}, data: {}, depthPrompt: null };
    }

    const dualFields = new Set(['description', 'personality', 'scenario', 'first_mes', 'mes_example']);
    if (dualFields.has(field)) {
        const str = String(value ?? '');
        ch[field] = str;
        ch.data[field] = str;
        pendingPatch.top[field] = str;
        pendingPatch.data[field] = str;
    } else if (field === 'creator_notes') {
        const str = String(value ?? '');
        ch.creatorcomment = str;
        ch.data.creator_notes = str;
        pendingPatch.top.creatorcomment = str;
        pendingPatch.data.creator_notes = str;
    } else if (field === 'creator') {
        const str = String(value ?? '');
        ch.creator = str;
        ch.data.creator = str;
        pendingPatch.data.creator = str;
        renderHead();
    } else if (field === 'character_version') {
        const str = String(value ?? '');
        ch.data.character_version = str;
        pendingPatch.data.character_version = str;
        renderHead();
    } else if (field === 'system_prompt' || field === 'post_history_instructions') {
        const str = String(value ?? '');
        ch.data[field] = str;
        pendingPatch.data[field] = str;
    } else if (field === 'alternate_greetings') {
        const arr = Array.isArray(value) ? value.map(v => String(v ?? '')) : [];
        ch.data.alternate_greetings = arr;
        pendingPatch.data.alternate_greetings = arr;
    } else if (field === 'depth_prompt') {
        ch.data.extensions = ch.data.extensions || {};
        const prev =
            ch.data.extensions.depth_prompt && typeof ch.data.extensions.depth_prompt === 'object'
                ? ch.data.extensions.depth_prompt
                : { prompt: '', depth: 4, role: 'system' };
        const next = { ...prev, ...value };
        ch.data.extensions.depth_prompt = next;
        pendingPatch.depthPrompt = { ...next };
    } else {
        return;
    }

    if (immediate) {
        void flushPendingSave();
        return;
    }

    updateSaveStatusUI('pending');
    clearTimeout(autoSaveTimer);
    autoSaveTimer = window.setTimeout(() => {
        void flushPendingSave();
    }, 650);
}

async function toggleFavorite() {
    const ch = getChar();
    if (!ch) return;
    const nextFav = !isFav(ch);
    try {
        await mergeCharacterAttributes(ch.avatar, { fav: nextFav });
        ch.fav = nextFav;
        if (isCurrentActiveChar()) {
            const favBtn = document.getElementById('favorite_button');
            favBtn?.classList.toggle('fav_on', nextFav);
            favBtn?.classList.toggle('fav_off', !nextFav);
        }
        renderHead();
        notifyChanged();
        toast('success', nextFav ? `已收藏「${ch.name}」` : `已取消收藏「${ch.name}」`);
    } catch (err) {
        toast('error', `切换收藏失败：${err.message}`);
    }
}

async function setPrimaryWorld(worldName, { silent = false } = {}) {
    const ch = getChar();
    if (!ch) return;
    try {
        await mergeCharacterAttributes(ch.avatar, {
            data: { extensions: { world: worldName || '' } },
        });
        ch.data = ch.data || {};
        ch.data.extensions = ch.data.extensions || {};
        ch.data.extensions.world = worldName || '';
        renderHead();
        renderBody();
        notifyChanged();
        if (!silent) {
            toast('success', worldName ? `已绑定主世界书「${worldName}」` : '已解除主世界书绑定');
        }
    } catch (err) {
        toast('error', `绑定主世界书失败：${err.message}`);
    }
}

async function createAndBindPrimaryWorld() {
    const ch = getChar();
    if (!ch) return;
    const ctx = getCtx();
    const defaultName = `${ch.name || '角色'} 世界书`;
    let name = '';
    if (typeof ctx?.callGenericPopup === 'function' && ctx.POPUP_TYPE) {
        const res = await ctx.callGenericPopup('输入要新建并绑定的世界书名称：', ctx.POPUP_TYPE.INPUT, defaultName, {
            okButton: '创建并绑定',
            cancelButton: '取消',
        });
        name = typeof res === 'string' ? res.trim() : '';
    } else {
        name = String(window.prompt('输入要新建并绑定的世界书名称：', defaultName) ?? '').trim();
    }
    if (!name) return;

    try {
        const wi = await getWiMod();
        if (typeof wi.createNewWorldInfo === 'function') {
            await wi.createNewWorldInfo(name, { interactive: false });
        }
        if (typeof wi.updateWorldInfoList === 'function') {
            await wi.updateWorldInfoList();
        }
        await setPrimaryWorld(name);
    } catch (err) {
        toast('error', `新建世界书失败：${err.message}`);
    }
}

async function updateAuxWorldList(nextBooks) {
    const ch = getChar();
    if (!ch) return;
    try {
        const wi = await getWiMod();
        const base = getCharFileBase(ch);
        if (typeof wi.charSetAuxWorlds === 'function') {
            wi.charSetAuxWorlds(base, nextBooks);
        }
        renderBody();
        notifyChanged();
    } catch (err) {
        toast('error', `更新附加世界书失败：${err.message}`);
    }
}

async function setChatWorld(worldName) {
    const ctx = getCtx();
    if (!ctx || !isCurrentActiveChar()) return;
    try {
        const wi = await getWiMod();
        const key = wi.METADATA_KEY || 'world_info';
        if (worldName) {
            ctx.chatMetadata[key] = worldName;
            document.querySelectorAll('.chat_lorebook_button').forEach(el => el.classList.add('world_set'));
        } else {
            delete ctx.chatMetadata[key];
            document.querySelectorAll('.chat_lorebook_button').forEach(el => el.classList.remove('world_set'));
        }
        await ctx.saveMetadata?.();
        renderHead();
        renderBody();
        toast('success', worldName ? `已绑定当前聊天世界书「${worldName}」` : '已解除当前聊天世界书绑定');
    } catch (err) {
        toast('error', `绑定聊天世界书失败：${err.message}`);
    }
}

async function toggleTagOnChar(tagObj, attached) {
    const ch = getChar();
    if (!ch || !tagObj) return;
    try {
        const tagsMod = await getTagsMod();
        if (attached) {
            tagsMod.removeTagFromEntity?.(tagObj, ch.avatar);
        } else {
            tagsMod.addTagsToEntity?.(tagObj, ch.avatar);
        }
        renderHead();
        renderTagPopover();
        notifyChanged();
    } catch (err) {
        toast('error', `更新标签失败：${err.message}`);
    }
}

async function createAndAttachTag(rawName) {
    const name = String(rawName ?? '').trim();
    const ch = getChar();
    const ctx = getCtx();
    if (!name || !ch || !ctx || !Array.isArray(ctx.tags)) return;

    let tagObj = ctx.tags.find(t => t?.name?.toLowerCase() === name.toLowerCase());
    if (!tagObj) {
        tagObj = {
            id: typeof ctx.uuidv4 === 'function' ? ctx.uuidv4() : `tag-${Date.now()}`,
            name,
            folder_type: 'NONE',
            filter_state: 'UNDEFINED',
            sort_order: Math.max(0, ...ctx.tags.map(t => Number(t?.sort_order) || 0)) + 1,
            is_hidden_on_character_card: false,
            color: '',
            color2: '',
            create_date: Date.now(),
        };
        ctx.tags.push(tagObj);
    }

    try {
        const tagsMod = await getTagsMod();
        tagsMod.addTagsToEntity?.(tagObj, ch.avatar);
        ctx.saveSettingsDebounced?.();
        tagSearchQuery = '';
        renderHead();
        renderTagPopover();
        notifyChanged();
        toast('success', `已添加标签「${tagObj.name}」`);
    } catch (err) {
        toast('error', `创建标签失败：${err.message}`);
    }
}

async function exportCharacterFile(format) {
    const ch = getChar();
    const ctx = getCtx();
    if (!ch || !ctx) return;
    setPopover(null);
    try {
        const headers = typeof ctx.getRequestHeaders === 'function'
            ? ctx.getRequestHeaders()
            : { 'Content-Type': 'application/json' };
        const res = await fetch('/api/characters/export', {
            method: 'POST',
            headers,
            body: JSON.stringify({ format, avatar_url: ch.avatar }),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const blob = await res.blob();
        const filename = ch.avatar.replace(/\.png$/i, `.${format}`);
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        URL.revokeObjectURL(a.href);
        a.remove();
        toast('success', `已导出 ${filename}`);
    } catch (err) {
        toast('error', `导出角色卡失败：${err.message}`);
    }
}

async function duplicateCurrentChar() {
    const ch = getChar();
    if (!ch) return;
    try {
        const mod = await getScriptMod();
        if (typeof mod.duplicateCharacter === 'function') {
            await mod.duplicateCharacter({ avatar: ch.avatar });
            notifyChanged();
        }
    } catch (err) {
        toast('error', `复制角色卡失败：${err.message}`);
    }
}

function renderRenameOverlay() {
    const ch = getChar();
    if (!refs?.renOverlay) return;
    if (!renameState || !ch) {
        refs.renOverlay.hidden = true;
        refs.renOverlay.innerHTML = '';
        return;
    }

    const busy = Boolean(renameState.busy);
    refs.renOverlay.hidden = false;
    refs.renOverlay.innerHTML = `
        <div class="st-del-dialog st-ren-dialog" role="dialog" aria-label="重命名角色卡">
            <header class="st-del-head">
                <i class="fa-solid fa-pen"></i>
                <h4>重命名角色卡</h4>
            </header>
            <div class="st-del-body">
                <div class="st-ren-field">
                    <label class="st-ren-label" for="st-ren-name-input">新角色名称</label>
                    <input type="text" id="st-ren-name-input" class="st-ren-input" name="ren-name" value="${esc(renameState.name)}" placeholder="输入新的角色名称" autocomplete="off" spellcheck="false"${busy ? ' disabled' : ''}>
                    ${renameState.error ? `<div class="st-ren-err">${esc(renameState.error)}</div>` : ''}
                </div>
                <label class="st-del-opt">
                    <input type="checkbox" name="ren-chats"${renameState.renameChats ? ' checked' : ''}${busy ? ' disabled' : ''}>
                    <span>
                        <strong>同步更新历史聊天中的角色名称</strong>
                        <em>仅更新历史消息里的角色署名，不改动聊天内容与世界书。</em>
                    </span>
                </label>
            </div>
            <footer class="st-del-foot">
                <button type="button" class="st-btn st-btn-ghost" data-ren-act="cancel"${busy ? ' disabled' : ''}>取消</button>
                <button type="button" class="st-btn st-btn-primary" data-ren-act="confirm"${busy ? ' disabled' : ''}>
                    ${busy ? '<i class="fa-solid fa-spinner fa-spin"></i> 重命名中…' : '<i class="fa-solid fa-check"></i> 确认重命名'}
                </button>
            </footer>
        </div>`;

    if (!busy) {
        const input = refs.renOverlay.querySelector('input[name="ren-name"]');
        if (input instanceof HTMLInputElement) {
            requestAnimationFrame(() => {
                input.focus();
                input.select();
            });
        }
    }
}

async function renamePastChatsForChar(ch, oldAvatar, newAvatar, newName) {
    const ctx = getCtx();
    if (!ctx || !ch) return { total: 0, failed: 0 };
    const chats = await fetchCharacterChats(ch);
    if (!Array.isArray(chats) || chats.length === 0) return { total: 0, failed: 0 };

    const headers = typeof ctx.getRequestHeaders === 'function'
        ? ctx.getRequestHeaders()
        : { 'Content-Type': 'application/json' };
    let failed = 0;

    for (const item of chats) {
        const fileName = String(item?.fileName ?? '').replace(/\.jsonl$/i, '').trim();
        if (!fileName) continue;
        try {
            const getRes = await fetch('/api/chats/get', {
                method: 'POST',
                headers,
                body: JSON.stringify({
                    ch_name: newName,
                    file_name: fileName,
                    avatar_url: newAvatar,
                }),
                cache: 'no-cache',
            });
            if (!getRes.ok) throw new Error(`HTTP ${getRes.status}`);
            const currentChat = await getRes.json();
            if (!Array.isArray(currentChat) || currentChat.length === 0) continue;

            for (const msg of currentChat) {
                if (!msg || typeof msg !== 'object') continue;
                if ('chat_metadata' in msg && !('mes' in msg)) continue;
                if (msg.is_user || msg.is_system || msg.extra?.type === 'narrator') continue;
                if (msg.name !== undefined) {
                    msg.name = newName;
                }
            }

            if (ctx.eventSource?.emit && ctx.eventTypes?.CHARACTER_RENAMED_IN_PAST_CHAT) {
                await ctx.eventSource.emit(ctx.eventTypes.CHARACTER_RENAMED_IN_PAST_CHAT, currentChat, oldAvatar, newAvatar);
            }

            const saveRes = await fetch('/api/chats/save', {
                method: 'POST',
                headers,
                body: JSON.stringify({
                    ch_name: newName,
                    file_name: fileName,
                    chat: currentChat,
                    avatar_url: newAvatar,
                }),
                cache: 'no-cache',
            });
            if (!saveRes.ok) throw new Error(`HTTP ${saveRes.status}`);
        } catch (err) {
            failed += 1;
            console.warn(`[BetterTavern UI] 更新历史聊天署名失败 (${fileName}):`, err);
        }
    }
    return { total: chats.length, failed };
}

function openRenameDialog() {
    const ch = getChar();
    if (!ch) return;
    setPopover(null);
    renameState = {
        name: String(ch.name ?? ''),
        renameChats: false,
        busy: false,
        error: '',
    };
    renderRenameOverlay();
}

async function executeRenameCharacter() {
    const ch = getChar();
    const ctx = getCtx();
    if (!ch || !ctx || !renameState || renameState.busy) return;

    const nextName = String(renameState.name ?? '').trim();
    if (!nextName) {
        renameState.error = '请输入新的角色名称';
        renderRenameOverlay();
        return;
    }
    if (nextName === ch.name) {
        renameState = null;
        renderRenameOverlay();
        return;
    }

    const mod = await getScriptMod();
    const wasActive = isCurrentActiveChar();
    if (wasActive && (mod?.is_send_press || ctx?.streamingProcessor)) {
        toast('warning', '当前正在生成回复，请等待完成后再重命名');
        return;
    }

    renameState.busy = true;
    renameState.error = '';
    renderRenameOverlay();

    const oldAvatar = ch.avatar;
    const oldBase = getCharFileBase(ch);
    const prevChatFile = wasActive ? String(getCtx()?.chatId || ch.chat || '').trim() : '';
    const shouldRenameChats = Boolean(renameState.renameChats);

    const endGuard = beginCharacterReplaceGuard();
    try {
        await flushPendingSave();

        const headers = typeof ctx.getRequestHeaders === 'function'
            ? ctx.getRequestHeaders()
            : { 'Content-Type': 'application/json' };
        const res = await fetch('/api/characters/rename', {
            method: 'POST',
            headers,
            body: JSON.stringify({ avatar_url: oldAvatar, new_name: nextName }),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        const newAvatar = String(data?.avatar || '').trim();
        if (!newAvatar) throw new Error('未返回新的角色文件名');

        const newBase = newAvatar.replace(/\.[^.]+$/, '');

        // 1. 迁移标签映射（对齐原生 renameTagKey）
        try {
            const tagsMod = await getTagsMod();
            if (typeof tagsMod?.renameTagKey === 'function') {
                tagsMod.renameTagKey(oldAvatar, newAvatar);
            }
        } catch {
            /* 回退下方兜底 */
        }
        if (oldAvatar !== newAvatar && ctx.tagMap && Object.prototype.hasOwnProperty.call(ctx.tagMap, oldAvatar)) {
            if (!ctx.tagMap[newAvatar]) {
                ctx.tagMap[newAvatar] = ctx.tagMap[oldAvatar];
            }
            delete ctx.tagMap[oldAvatar];
            ctx.saveSettingsDebounced?.();
        }

        // 2. 迁移附加世界书（world_info.charLore）
        try {
            const wi = await getWiMod();
            const charLore = wi?.world_info?.charLore?.find(x => x?.name === oldBase);
            if (charLore && oldBase !== newBase) {
                charLore.name = newBase;
                ctx.saveSettingsDebounced?.();
            }
        } catch {
            /* 忽略 */
        }

        // 3. 迁移角色绑定的作者注释（extensionSettings.note.chara）
        try {
            const charNote = ctx.extensionSettings?.note?.chara?.find(x => x?.name === oldBase);
            if (charNote && oldBase !== newBase) {
                charNote.name = newBase;
                ctx.saveSettingsDebounced?.();
            }
        } catch {
            /* 忽略 */
        }

        // 4. 迁移本插件游玩统计与上次阅读记忆
        renameCharInStats(oldAvatar, newAvatar, nextName);

        // 5. 通知酒馆及社区扩展角色已重命名
        if (ctx.eventSource?.emit && ctx.eventTypes?.CHARACTER_RENAMED) {
            try {
                await ctx.eventSource.emit(ctx.eventTypes.CHARACTER_RENAMED, oldAvatar, newAvatar);
            } catch {
                /* 忽略单个监听器异常 */
            }
        }

        // 6. 刷新角色列表，并在当前活跃角色被重命名时对齐原生状态与当前聊天
        if (wasActive && typeof mod.setCharacterId === 'function') {
            mod.setCharacterId(undefined);
        }
        if (typeof mod.getCharacters === 'function') {
            await mod.getCharacters();
        }

        const newIdx = (getCtx()?.characters ?? []).findIndex(c => c?.avatar === newAvatar);
        if (newIdx >= 0) currentIdx = newIdx;

        if (wasActive && newIdx >= 0 && typeof mod.selectCharacterById === 'function') {
            await mod.selectCharacterById(newIdx);
            const curChatNow = String(getCtx()?.chatId || '').trim();
            if (prevChatFile && curChatNow !== prevChatFile && typeof mod.openCharacterChat === 'function') {
                await mod.openCharacterChat(prevChatFile);
            }
        }

        // 7. 同步群聊成员引用
        try {
            const groupMod = await import('/scripts/group-chats.js');
            if (typeof groupMod?.renameGroupMember === 'function') {
                await groupMod.renameGroupMember(oldAvatar, newAvatar, nextName);
            }
        } catch {
            /* 忽略 */
        }

        // 8. 可选：同步更新历史聊天中的角色署名
        const renamedChar = getChar();
        let chatSyncResult = null;
        if (shouldRenameChats && renamedChar) {
            chatSyncResult = await renamePastChatsForChar(renamedChar, oldAvatar, newAvatar, nextName);
            if (wasActive && typeof mod.reloadCurrentChat === 'function') {
                await mod.reloadCurrentChat();
            }
        }

        bumpAvatarVersion(newAvatar);
        renameState = null;
        renderRenameOverlay();
        renderHead();
        renderBody();
        if (renamedChar) void loadChatsForCurrent(renamedChar);
        notifyChanged();

        if (chatSyncResult) {
            if (chatSyncResult.failed > 0) {
                toast('warning', `已重命名为「${nextName}」，有 ${chatSyncResult.failed} 条历史聊天署名更新失败`);
            } else {
                toast('success', `已重命名为「${nextName}」并更新历史聊天署名`);
            }
        } else {
            toast('success', `已重命名为「${nextName}」`);
        }
    } catch (err) {
        if (renameState) {
            renameState.busy = false;
            renameState.error = `重命名失败：${err?.message || err}`;
            renderRenameOverlay();
        }
        toast('error', `重命名失败：${err?.message || err}`);
    } finally {
        endGuard();
    }
}

async function renameCurrentChar() {
    openRenameDialog();
}

function refreshNativeAvatarImages(avatarKey, ver) {
    const ctx = getCtx();
    const baseThumb =
        typeof ctx?.getThumbnailUrl === 'function'
            ? ctx.getThumbnailUrl('avatar', avatarKey)
            : `/thumbnail?type=avatar&file=${encodeURIComponent(avatarKey)}`;
    const baseFull = `/characters/${encodeURIComponent(avatarKey)}`;

    void fetch(baseThumb, { method: 'GET', cache: 'reload' }).catch(() => {});
    void fetch(baseFull, { method: 'GET', cache: 'reload' }).catch(() => {});

    const encodedAvatar = encodeURIComponent(avatarKey);
    for (const img of document.querySelectorAll('img')) {
        if (!(img instanceof HTMLImageElement)) continue;
        const src = img.getAttribute('src') || '';
        if (!src) continue;
        if (src.includes(encodedAvatar) || src.includes(avatarKey)) {
            if (src.startsWith('/thumbnail') || src.startsWith('/characters/')) {
                const clean = src.replace(/([?&])(v|t)=\d+/g, '$1').replace(/[?&]$/, '');
                img.src = `${clean}${clean.includes('?') ? '&' : '?'}v=${ver}`;
            }
        }
    }
}

function renderAvatarOverlay() {
    const ch = getChar();
    if (!refs?.avatarOverlay) return;
    if (!avatarViewerOpen || !ch) {
        refs.avatarOverlay.hidden = true;
        refs.avatarOverlay.innerHTML = '';
        return;
    }

    const f = getField(ch);
    const fullSrc = fullAvatarUrl(ch);
    const fallbackSrc = coverUrl(ch);

    refs.avatarOverlay.hidden = false;
    refs.avatarOverlay.innerHTML = `
        <div class="st-av-dialog" role="dialog" aria-label="查看角色头像">
            <div class="st-av-stage">
                <img class="st-av-img" src="${esc(fullSrc)}" alt="${esc(f.name)}">
            </div>
            <div class="st-av-bar">
                <span class="st-av-title">${esc(f.name)}</span>
                <div class="st-av-acts">
                    <button type="button" class="st-btn st-btn-primary" data-av-act="replace"${avatarUploading ? ' disabled' : ''}>
                        <i class="fa-solid ${avatarUploading ? 'fa-spinner fa-spin' : 'fa-camera'}"></i>
                        <span>${avatarUploading ? '上传中…' : '更换头像'}</span>
                    </button>
                    <button type="button" class="st-btn st-btn-ghost" data-av-act="close">关闭</button>
                </div>
            </div>
        </div>`;

    const img = refs.avatarOverlay.querySelector('.st-av-img');
    if (img instanceof HTMLImageElement && fallbackSrc && fallbackSrc !== fullSrc) {
        img.addEventListener(
            'error',
            () => {
                if (img.dataset.fallbackUsed) return;
                img.dataset.fallbackUsed = '1';
                img.src = fallbackSrc;
            },
            { once: true },
        );
    }
}

function openAvatarViewer() {
    if (!getChar()) return;
    setPopover(null);
    avatarViewerOpen = true;
    renderAvatarOverlay();
}

function replaceCharAvatar() {
    const ch = getChar();
    const ctx = getCtx();
    if (!ch || !ch.avatar || !ctx || avatarUploading) return;
    setPopover(null);

    const targetAvatar = ch.avatar;
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/png,image/jpeg,image/webp,image/gif,image/avif,image/*';
    input.addEventListener('change', async () => {
        const file = input.files?.[0];
        if (!file || file.size === 0) return;

        avatarUploading = true;
        renderHead();
        renderAvatarOverlay();

        try {
            const formData = new FormData();
            formData.append('avatar', file, file.name);
            formData.append('avatar_url', targetAvatar);

            const res = await fetch('/api/characters/edit-avatar', {
                method: 'POST',
                headers: buildMultipartHeaders(ctx),
                body: formData,
                cache: 'no-cache',
            });
            if (!res.ok) throw new Error(`HTTP ${res.status}`);

            const ver = bumpAvatarVersion(targetAvatar);
            refreshNativeAvatarImages(targetAvatar, ver);

            if (isCurrentActiveChar()) {
                try {
                    if (ctx?.eventSource?.emit && ctx?.eventTypes?.CHARACTER_EDITED) {
                        void ctx.eventSource.emit(ctx.eventTypes.CHARACTER_EDITED, {
                            detail: { id: currentIdx, character: getChar() },
                        });
                    }
                } catch {
                    /* 忽略 */
                }
            }

            renderHead();
            renderAvatarOverlay();
            notifyChanged();
            toast('success', '已更换角色头像');
        } catch (err) {
            toast('error', `更换头像失败：${err?.message || err}`);
        } finally {
            avatarUploading = false;
            renderHead();
            renderAvatarOverlay();
        }
    });
    input.click();
}

function renderReplaceOverlay() {
    const ch = getChar();
    if (!refs?.repOverlay) return;
    if (!replaceState || !ch) {
        refs.repOverlay.hidden = true;
        refs.repOverlay.innerHTML = '';
        return;
    }

    const f = getField(ch);
    const isUrl = replaceState.mode === 'url';
    const busy = Boolean(replaceState.busy);
    const oldWorld = String(f.world || '').trim();

    refs.repOverlay.hidden = false;
    refs.repOverlay.innerHTML = `
        <div class="st-del-card st-rep-card" role="dialog" aria-label="确认更新角色卡">
            <div class="st-del-head">
                <span class="st-del-ico st-rep-ico"><i class="fa-solid fa-arrows-rotate"></i></span>
                <div class="st-del-head-txt">
                    <h4>更新角色卡「${esc(f.name)}」</h4>
                    <p>${
                        isUrl
                            ? '输入新版角色卡链接。聊天记录、标签、收藏与聊天世界书均会自动保留。'
                            : `将使用 <strong>${esc(replaceState.file?.name || '')}</strong> 更新此卡。聊天记录、标签、收藏与聊天世界书均会自动保留。`
                    }</p>
                </div>
            </div>

            <div class="st-del-opts">
                ${
                    isUrl
                        ? `<div class="st-del-group">
                               <div class="st-del-group-head">
                                   <span><i class="fa-solid fa-link"></i> 角色卡链接</span>
                               </div>
                               <input type="url" class="st-rep-url-input" name="rep-url" value="${esc(replaceState.url)}" placeholder="https://..." spellcheck="false"${busy ? ' disabled' : ''}>
                           </div>`
                        : ''
                }

                <div class="st-del-group">
                    <div class="st-del-group-head">
                        <span><i class="fa-solid fa-shield-halved"></i> 旧版备份</span>
                        <em>推荐开启</em>
                    </div>
                    <label class="st-del-opt${replaceState.backupOld ? ' is-checked' : ''}">
                        <input type="checkbox" name="rep-backup"${replaceState.backupOld ? ' checked' : ''}${busy ? ' disabled' : ''}>
                        <div>
                            <span class="st-del-opt-t">备份旧版到「备份」标签</span>
                            <span class="st-del-opt-s">${
                                replaceState.backupOld
                                    ? '旧卡与旧世界书会按时间改名留档至「备份」标签，下次导入不再重复检测'
                                    : '不备份旧版，点击确认后直接替换原卡'
                            }</span>
                        </div>
                    </label>
                </div>

                <div class="st-del-group">
                    <div class="st-del-group-head">
                        <span><i class="fa-solid fa-book-atlas"></i> 世界书处理</span>
                        <em>不覆盖旧书</em>
                    </div>
                    <label class="st-del-opt${replaceState.worldPolicy !== 'import-new' ? ' is-checked' : ''}">
                        <input type="radio" name="rep-world" value="keep"${replaceState.worldPolicy !== 'import-new' ? ' checked' : ''}${busy ? ' disabled' : ''}>
                        <div>
                            <span class="st-del-opt-t">保留旧卡原有世界书绑定</span>
                            <span class="st-del-opt-s">${
                                oldWorld ? `继续绑定「${esc(oldWorld)}」，不改动书内条目` : '保持当前无绑定状态'
                            }</span>
                        </div>
                    </label>
                    <label class="st-del-opt${replaceState.worldPolicy === 'import-new' ? ' is-checked' : ''}">
                        <input type="radio" name="rep-world" value="import-new"${replaceState.worldPolicy === 'import-new' ? ' checked' : ''}${busy ? ' disabled' : ''}>
                        <div>
                            <span class="st-del-opt-t">使用新版内嵌世界书</span>
                            <span class="st-del-opt-s">${
                                replaceState.backupOld && oldWorld
                                    ? `旧世界书「${esc(oldWorld)}」改名备份至「备份」分组，新版沿用原名`
                                    : '如新卡含内嵌世界书则自动另存新名并绑定，绝不覆盖已有世界书'
                            }</span>
                        </div>
                    </label>
                </div>
            </div>

            <div class="st-del-acts">
                <button type="button" class="st-btn st-btn-ghost" data-rep-act="cancel"${busy ? ' disabled' : ''}>取消</button>
                <button type="button" class="st-btn st-btn-primary" data-rep-act="confirm"${busy ? ' disabled' : ''}>
                    <i class="fa-solid ${busy ? 'fa-spinner fa-spin' : 'fa-arrows-rotate'}"></i>
                    ${busy ? '正在更新…' : replaceState.backupOld ? '备份旧版并更新' : '直接替换更新'}
                </button>
            </div>
        </div>`;

    if (isUrl && !busy) {
        const inp = refs.repOverlay.querySelector('.st-rep-url-input');
        if (inp instanceof HTMLInputElement) {
            inp.focus();
            inp.select();
        }
    }
}

async function executeReplaceCharacter() {
    const ch = getChar();
    if (!ch || !replaceState || replaceState.busy) return;

    const isUrl = replaceState.mode === 'url';
    if (isUrl) {
        const urlEl = refs.repOverlay?.querySelector('.st-rep-url-input');
        const nextUrl = String(urlEl?.value ?? replaceState.url ?? '').trim();
        if (!nextUrl) {
            toast('warning', '请输入有效的角色卡链接');
            return;
        }
        replaceState.url = nextUrl;
    }

    await flushPendingSave();

    const targetAvatar = ch.avatar;
    const oldDisplayName = ch.name || targetAvatar;
    replaceState.busy = true;
    renderReplaceOverlay();

    try {
        const outcome = isUrl
            ? await updateExistingCharacterFromUrl({
                  targetChar: ch,
                  url: replaceState.url,
                  backupOld: Boolean(replaceState.backupOld),
                  worldPolicy: replaceState.worldPolicy,
              })
            : await updateExistingCharacter({
                  targetChar: ch,
                  file: replaceState.file,
                  backupOld: Boolean(replaceState.backupOld),
                  worldPolicy: replaceState.worldPolicy,
              });

        const chars = getCtx()?.characters ?? [];
        const newIdx = chars.findIndex(c => c?.avatar === outcome.avatar);
        if (newIdx >= 0) currentIdx = newIdx;

        replaceState = null;
        renderReplaceOverlay();
        renderHead();
        renderBody();
        notifyChanged();

        const updatedName = getChar()?.name || oldDisplayName;
        const suffix = outcome.notes?.length ? `（${outcome.notes.join(' · ')}）` : '';
        toast('success', `已更新角色卡「${updatedName}」${suffix}`);
    } catch (err) {
        if (replaceState) {
            replaceState.busy = false;
            renderReplaceOverlay();
        }
        toast('error', `更新角色卡失败：${err?.message || err}`);
    }
}

async function replaceCharWithFile() {
    const ch = getChar();
    if (!ch) return;
    setPopover(null);
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.png,.json,.charx,.yaml,.yml,.byaf';
    input.addEventListener('change', () => {
        const file = input.files?.[0];
        if (!file) return;
        replaceState = {
            mode: 'file',
            file,
            url: '',
            backupOld: true,
            worldPolicy: 'import-new',
            busy: false,
        };
        renderReplaceOverlay();
    });
    input.click();
}

async function replaceCharWithUrl() {
    const ch = getChar();
    if (!ch) return;
    setPopover(null);
    replaceState = {
        mode: 'url',
        file: null,
        url: getCharSourceUrl(ch),
        backupOld: true,
        worldPolicy: 'import-new',
        busy: false,
    };
    renderReplaceOverlay();
}

function getCharSourceUrl(ch) {
    const ext = ch?.data?.extensions ?? {};
    const chubId = ext?.chub?.full_path;
    if (chubId) return `https://chub.ai/characters/${chubId}`;
    return String(ext?.source_url || ext?.url || '').trim();
}

async function importEmbeddedTags() {
    const ch = getChar();
    if (!ch) return;
    setPopover(null);
    try {
        const tagsMod = await getTagsMod();
        if (typeof tagsMod.importTags === 'function') {
            await tagsMod.importTags(ch, { importSetting: tagsMod.tag_import_setting?.ASK ?? 1 });
            renderHead();
            notifyChanged();
        }
    } catch (err) {
        toast('error', `导入标签失败：${err.message}`);
    }
}

async function importEmbeddedLore() {
    let ch = getChar();
    const ctx = getCtx();
    if (!ch) return;
    if (ch.shallow && currentIdx !== null) {
        await hydrateShallowCharacter(currentIdx, ch.avatar);
        ch = getChar();
        if (!ch) return;
    }
    const book = ch?.data?.character_book ?? ch?.character_book;
    if (!book || !book.entries || (Array.isArray(book.entries) ? book.entries.length === 0 : Object.keys(book.entries).length === 0)) {
        toast('info', '该角色卡没有内嵌世界书。');
        return;
    }
    setPopover(null);
    try {
        const wi = await getWiMod();
        const rawBookName = String(book.name || `${ch.name} 内嵌世界书`).trim();
        const normalizedBook = Array.isArray(book.entries)
            ? book
            : { ...book, entries: Object.values(book.entries) };
        const converted = typeof wi.convertCharacterBook === 'function' ? wi.convertCharacterBook(normalizedBook) : { entries: {} };
        if (typeof wi.saveWorldInfo === 'function') {
            const finalBookName = await saveNewWorldInfoSafely(rawBookName, converted, {
                wiMod: wi,
                updateList: true,
            });
            await setPrimaryWorld(finalBookName, { silent: true });
            try {
                const { accountStorage } = await import('/scripts/util/AccountStorage.js');
                accountStorage.setItem(`AlertWI_${ch.avatar}`, 'true');
            } catch {
                /* 忽略 */
            }
            const note = finalBookName !== rawBookName ? '（已自动避重另存，未覆盖旧书）' : '';
            toast('success', `已导入内嵌世界书「${finalBookName}」并绑定为主世界书${note}`);
        }
    } catch (err) {
        toast('error', `导入内嵌世界书失败：${err.message}`);
    }
}

async function toggleWelcomeAssistant() {
    const ch = getChar();
    if (!ch) return;
    setPopover(null);
    try {
        const { accountStorage } = await import('/scripts/util/AccountStorage.js');
        const cur = accountStorage.getItem('assistant');
        if (cur === ch.avatar) {
            accountStorage.removeItem('assistant');
            toast('info', `已取消「${ch.name}」的欢迎页助理`);
        } else {
            accountStorage.setItem('assistant', ch.avatar);
            toast('success', `已将「${ch.name}」设为欢迎页助理`);
        }
        renderMorePopover();
    } catch (err) {
        toast('error', `设置欢迎页助理失败：${err.message}`);
    }
}

async function convertToPersona() {
    const idx = currentIdx;
    if (idx === null) return;
    setPopover(null);
    try {
        const mod = await getPersonasMod();
        if (typeof mod.convertCharacterToPersona === 'function') {
            await mod.convertCharacterToPersona(idx);
            renderBody();
        }
    } catch (err) {
        toast('error', `转换为用户设定失败：${err.message}`);
    }
}

async function togglePersonaConnection(personaId) {
    const ch = getChar();
    const ctx = getCtx();
    if (!ch || !ctx?.powerUserSettings) return;
    const pu = ctx.powerUserSettings;
    pu.persona_descriptions = pu.persona_descriptions || {};
    pu.persona_descriptions[personaId] = pu.persona_descriptions[personaId] || {
        description: '',
        position: 0,
        depth: 2,
        role: 0,
        lorebook: '',
        title: '',
        connections: [],
    };
    const conns = Array.isArray(pu.persona_descriptions[personaId].connections)
        ? pu.persona_descriptions[personaId].connections
        : [];
    const exists = conns.some(c => c?.type === 'character' && c?.id === ch.avatar);
    if (exists) {
        pu.persona_descriptions[personaId].connections = conns.filter(
            c => !(c?.type === 'character' && c?.id === ch.avatar),
        );
    } else {
        pu.persona_descriptions[personaId].connections = [...conns, { type: 'character', id: ch.avatar }];
    }
    ctx.saveSettingsDebounced?.();
    renderBody();
}

async function applyPersonaNow(personaId) {
    try {
        const mod = await getPersonasMod();
        if (typeof mod.setUserAvatar === 'function') {
            await mod.setUserAvatar(personaId);
            renderBody();
        }
    } catch (err) {
        toast('error', `切换用户设定失败：${err.message}`);
    }
}

async function openNativeCharAction(actionId) {
    const idx = currentIdx;
    const ch = getChar();
    if (idx === null || !ch) return;
    setPopover(null);

    if (actionId === 'native-edit') {
        close();
        if (isCurrentActiveChar(idx)) {
            onOpenNativeChars?.();
        } else {
            onOpenNativeChars?.();
            toast('info', `可在角色管理中点击「${ch.name}」进行完整编辑`);
        }
        return;
    }

    if (actionId === 'overrides' || actionId === 'gallery') {
        const ctx = getCtx();
        if (!isCurrentActiveChar(idx)) {
            toast('info', `「${actionId === 'overrides' ? '角色设置覆盖' : '展示图库'}」需先进入该角色对话`);
            return;
        }
        close();
        if (actionId === 'overrides') {
            const sel = document.getElementById('char-management-dropdown');
            const opt = document.getElementById('set_chat_character_settings');
            if (sel && opt) {
                sel.value = opt.value;
                sel.dispatchEvent(new Event('change', { bubbles: true }));
            }
        } else {
            await ctx?.eventSource?.emit?.(ctx.eventTypes?.CHARACTER_MANAGEMENT_DROPDOWN, 'gallery');
        }
    }
}

/* ------------------------------------------------------------------ */
/* 安全删除角色卡（可选连带删除全部聊天记录与绑定世界书）                 */
/* ------------------------------------------------------------------ */

function updateDeleteSummaryUI() {
    if (!refs?.delOverlay) return;
    const delChats = Boolean(refs.delOverlay.querySelector('input[name="del-chats"]')?.checked);
    const delWorlds = [...refs.delOverlay.querySelectorAll('input[name="del-world"]:checked')];

    for (const opt of refs.delOverlay.querySelectorAll('.st-del-opt')) {
        const cb = opt.querySelector('input[type="checkbox"]');
        opt.classList.toggle('is-checked', Boolean(cb?.checked));
    }

    const scopeParts = ['角色卡'];
    if (delChats) scopeParts.push('全部聊天记录');
    if (delWorlds.length > 0) scopeParts.push(`${delWorlds.length} 本绑定世界书`);

    const scopeEl = refs.delOverlay.querySelector('.st-del-scope');
    if (scopeEl) {
        scopeEl.innerHTML = scopeParts
            .map(p => `<span class="st-del-scope-pill">${esc(p)}</span>`)
            .join('');
    }

    const confirmBtn = refs.delOverlay.querySelector('[data-del-act="confirm"]');
    if (confirmBtn && !deleteBusy) {
        const parts = ['角色卡'];
        if (delChats) parts.push('聊天记录');
        if (delWorlds.length > 0) parts.push(`${delWorlds.length}本世界书`);
        const suffix = parts.length === 1 ? '仅删角色卡' : parts.join(' + ');
        confirmBtn.innerHTML = `<i class="fa-solid fa-trash-can"></i> 确认删除（${esc(suffix)}）`;
    }
}

function renderDeleteOverlay() {
    const ch = getChar();
    const ctx = getCtx();
    if (!refs?.delOverlay) return;
    if (!deleteConfirmOpen || !ch) {
        refs.delOverlay.hidden = true;
        refs.delOverlay.innerHTML = '';
        return;
    }

    const f = getField(ch);
    const allWorlds = getWorldNames();
    const seenWorld = new Set();
    const worldItems = [];
    const pushWorld = (name, kind) => {
        if (!name || seenWorld.has(name) || !allWorlds.includes(name)) return;
        seenWorld.add(name);
        worldItems.push({
            name,
            kind,
            sharedWith: findOtherCharsUsingWorld(name, ch.avatar),
        });
    };

    pushWorld(f.world, '主世界书');
    for (const w of getAuxWorlds(ch)) pushWorld(w, '附加世界书');
    if (isCurrentActiveChar()) {
        const chatWorld = String(ctx?.chatMetadata?.world_info ?? '').trim();
        pushWorld(chatWorld, '当前聊天世界书');
    }

    refs.delOverlay.hidden = false;
    refs.delOverlay.innerHTML = `
        <div class="st-del-card" role="alertdialog" aria-label="确认删除角色卡">
            <div class="st-del-head">
                <span class="st-del-ico"><i class="fa-solid fa-triangle-exclamation"></i></span>
                <div class="st-del-head-txt">
                    <h4>删除角色卡「${esc(f.name)}」？</h4>
                    <p>默认仅删除角色卡。<strong>聊天记录</strong>与<strong>绑定世界书</strong>可按需分别勾选。</p>
                </div>
            </div>

            <div class="st-del-opts">
                <div class="st-del-group">
                    <div class="st-del-group-head">
                        <span><i class="fa-regular fa-comments"></i> 聊天记录</span>
                        <em>可选</em>
                    </div>
                    <label class="st-del-opt">
                        <input type="checkbox" name="del-chats">
                        <div>
                            <span class="st-del-opt-t">同步删除该角色的全部聊天记录（${cachedChats.length} 个存档）</span>
                            <span class="st-del-opt-s">不勾选则保留全部聊天记录</span>
                        </div>
                    </label>
                </div>

                <div class="st-del-group">
                    <div class="st-del-group-head">
                        <span><i class="fa-solid fa-book-atlas"></i> 绑定的世界书</span>
                        <em>可选</em>
                    </div>
                    ${
                        worldItems.length > 0
                            ? worldItems
                                  .map(
                                      w => `
                        <label class="st-del-opt">
                            <input type="checkbox" name="del-world" value="${esc(w.name)}">
                            <div>
                                <span class="st-del-opt-t">同步删除${w.kind}「${esc(w.name)}」</span>
                                ${
                                    w.sharedWith.length > 0
                                        ? `<span class="st-del-opt-warn"><i class="fa-solid fa-circle-exclamation"></i> 注意：另有 ${w.sharedWith.length} 张角色卡（${esc(w.sharedWith.slice(0, 3).join('、'))}${w.sharedWith.length > 3 ? ' 等' : ''}）也绑定了此世界书</span>`
                                        : `<span class="st-del-opt-s">仅此角色使用 · 不勾选则保留</span>`
                                }
                            </div>
                        </label>`,
                                  )
                                  .join('')
                            : `<div class="st-del-note">该角色卡未绑定独立世界书。</div>`
                    }
                </div>
            </div>

            <div class="st-del-summary">
                <span class="st-del-summary-lab">本次将删除：</span>
                <div class="st-del-scope"></div>
            </div>

            <div class="st-del-acts">
                <button type="button" class="st-btn st-btn-ghost" data-del-act="cancel"${deleteBusy ? ' disabled' : ''}>取消</button>
                <button type="button" class="st-btn st-btn-danger" data-del-act="confirm"${deleteBusy ? ' disabled' : ''}>
                    <i class="fa-solid ${deleteBusy ? 'fa-spinner fa-spin' : 'fa-trash-can'}"></i>
                    ${deleteBusy ? '正在删除…' : '确认删除（仅删角色卡）'}
                </button>
            </div>
        </div>`;

    updateDeleteSummaryUI();
}

async function executeDeleteCharacter() {
    const ch = getChar();
    if (!ch || deleteBusy) return;

    const deleteChats = Boolean(refs.delOverlay.querySelector('input[name="del-chats"]')?.checked);
    const worldsToDelete = [...refs.delOverlay.querySelectorAll('input[name="del-world"]:checked')]
        .map(el => el.value)
        .filter(Boolean);

    deleteBusy = true;
    const confirmBtn = refs.delOverlay.querySelector('[data-del-act="confirm"]');
    const cancelBtn = refs.delOverlay.querySelector('[data-del-act="cancel"]');
    if (confirmBtn) {
        confirmBtn.disabled = true;
        confirmBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> 正在删除…`;
    }
    if (cancelBtn) cancelBtn.disabled = true;

    try {
        const { deleted, failed } = await deleteCharactersSilently([ch.avatar], { deleteChats });
        if (deleted.length === 0) {
            throw new Error(failed[0]?.error || '删除失败，请稍后重试');
        }

        let deletedWorldCount = 0;
        let failedWorldCount = 0;
        if (worldsToDelete.length > 0) {
            const result = await deleteWorldBooksSilentlyLazy(worldsToDelete, {
                onProgress: (i, total) => {
                    if (confirmBtn) {
                        confirmBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> 正在清理世界书 ${i + 1} / ${total}…`;
                    }
                },
            });
            deletedWorldCount = result.deleted.length;
            failedWorldCount = result.failed.length;
            if (result.failed.length > 0) console.warn('[BetterTavern UI] 删除绑定世界书部分失败:', result.failed);
            if (result.syncError) console.warn('[BetterTavern UI] 删除绑定世界书后同步失败:', result.syncError);
        }

        const extra = [];
        extra.push(deleteChats ? '已清理聊天记录' : '已保留聊天记录');
        if (deletedWorldCount > 0) extra.push(`已删除 ${deletedWorldCount} 本绑定世界书`);
        if (failedWorldCount > 0) extra.push(`${failedWorldCount} 本绑定世界书删除失败`);
        toast(failedWorldCount > 0 ? 'warning' : 'success', `已删除角色「${ch.name}」（${extra.join('，')}）`);
        deleteBusy = false;
        deleteConfirmOpen = false;
        close();
        notifyChanged();
    } catch (err) {
        deleteBusy = false;
        renderDeleteOverlay();
        toast('error', `删除角色失败：${err.message}`);
    }
}

/* ------------------------------------------------------------------ */
/* 头部 Popover（标签选择/新建、导出、更多原生功能）                      */
/* ------------------------------------------------------------------ */

function positionHeaderPopover(popEl, anchorEl) {
    if (!(popEl instanceof HTMLElement) || !(anchorEl instanceof HTMLElement)) return;
    const rect = anchorEl.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const popRect = popEl.getBoundingClientRect();
    const popW = Math.min(Math.max(popRect.width || 184, 168), vw - 16);
    const popH = Math.min(popRect.height || 180, Math.round(vh * 0.56));
    let left = rect.left;
    if (left + popW > vw - 8) left = Math.max(8, rect.right - popW);
    left = Math.max(8, Math.min(vw - popW - 8, left));
    let top = rect.bottom + 6;
    if (top + popH > vh - 12 && rect.top - popH - 6 >= 8) {
        top = rect.top - popH - 6;
    }
    popEl.style.left = `${Math.round(left)}px`;
    popEl.style.top = `${Math.round(Math.max(8, top))}px`;
    popEl.style.right = 'auto';
    popEl.style.bottom = 'auto';
}

function setPopover(name, anchorEl = null) {
    openPopover = name;
    if (!refs) return;
    refs.tagPop.hidden = name !== 'tags';
    refs.exportPop.hidden = name !== 'export';
    refs.morePop.hidden = name !== 'more';
    if (name === 'tags') renderTagPopover();
    if (name === 'more') renderMorePopover();

    const activePop = name === 'export' ? refs.exportPop : name === 'more' ? refs.morePop : null;
    if (activePop) {
        if (window.innerWidth <= 768) {
            const trigger =
                anchorEl ||
                refs.head?.querySelector(`[data-head-act="${name}"]`);
            positionHeaderPopover(activePop, trigger);
        } else {
            activePop.style.removeProperty('left');
            activePop.style.removeProperty('top');
            activePop.style.removeProperty('right');
            activePop.style.removeProperty('bottom');
        }
    }
}

function renderTagPopover() {
    const ch = getChar();
    const ctx = getCtx();
    if (!ch || !ctx || !refs?.tagPop || refs.tagPop.hidden) return;

    const allTags = Array.isArray(ctx.tags) ? ctx.tags : [];
    const mapped = new Set(Array.isArray(ctx.tagMap?.[ch.avatar]) ? ctx.tagMap[ch.avatar] : []);
    const q = tagSearchQuery.trim().toLowerCase();
    const filtered = q ? allTags.filter(t => t?.name?.toLowerCase().includes(q)) : allTags;
    const exactMatch = q && allTags.some(t => t?.name?.toLowerCase() === q);

    refs.tagPop.innerHTML = `
        <div class="st-tpop-head">
            <input type="search" class="st-tpop-in" placeholder="搜索或输入新标签名回车创建…" value="${esc(tagSearchQuery)}" autocomplete="off" spellcheck="false">
        </div>
        ${
            q && !exactMatch
                ? `<button type="button" class="st-tpop-create" data-create-tag="${esc(tagSearchQuery.trim())}">
                       <i class="fa-solid fa-plus"></i> 新建并添加标签「${esc(tagSearchQuery.trim())}」
                   </button>`
                : ''
        }
        <div class="st-tpop-list">
            ${
                filtered.length === 0
                    ? `<div class="st-tpop-empty">暂无标签，输入名称后按回车创建</div>`
                    : filtered
                          .map(t => {
                              const on = mapped.has(t.id);
                              return `
                                <button type="button" class="st-tpop-item${on ? ' is-on' : ''}" data-toggle-tag-id="${esc(t.id)}">
                                    <span class="st-tpop-dot"${t.color ? ` style="background:${esc(t.color)}"` : ''}></span>
                                    <span class="st-tpop-name">${esc(t.name)}</span>
                                    <i class="fa-solid ${on ? 'fa-check' : 'fa-plus'} st-tpop-ico"></i>
                                </button>`;
                          })
                          .join('')
            }
        </div>`;

    const input = refs.tagPop.querySelector('.st-tpop-in');
    input?.focus();
    input?.setSelectionRange(input.value.length, input.value.length);
    input?.addEventListener('input', () => {
        tagSearchQuery = input.value;
        renderTagPopover();
    });
    input?.addEventListener('keydown', e => {
        if (e.key === 'Enter' && tagSearchQuery.trim()) {
            e.preventDefault();
            void createAndAttachTag(tagSearchQuery.trim());
        }
    });
}

function renderMorePopover() {
    const ch = getChar();
    if (!ch || !refs?.morePop || refs.morePop.hidden) return;
    const embedBook = ch?.data?.character_book ?? ch?.character_book;
    const hasEmbedLore = Boolean(
        embedBook?.entries &&
            (Array.isArray(embedBook.entries)
                ? embedBook.entries.length > 0
                : Object.keys(embedBook.entries).length > 0),
    );
    const sourceUrl = getCharSourceUrl(ch);
    const embedTagCount = getEmbeddedCharacterTags(ch).length;
    const inChat = isCurrentActiveChar();

    refs.morePop.innerHTML = `
        <button type="button" data-more-act="view-avatar"><i class="fa-regular fa-eye"></i>查看原图头像</button>
        <button type="button" data-more-act="edit-avatar"><i class="fa-solid fa-camera"></i>更换角色头像</button>
        <div class="st-pop-sep"></div>
        <button type="button" data-more-act="world-tab"><i class="fa-solid fa-globe"></i>关联世界书</button>
        <button type="button" data-more-act="personas-tab"><i class="fa-regular fa-face-smile"></i>关联用户设定</button>
        <button type="button" data-more-act="rename"><i class="fa-solid fa-pen"></i>重命名角色卡</button>
        <button type="button" data-more-act="duplicate"><i class="fa-regular fa-clone"></i>复制角色卡</button>
        <div class="st-pop-sep"></div>
        <button type="button" data-more-act="replace-file"><i class="fa-solid fa-file-arrow-up"></i>替换 / 更新（本地文件）</button>
        <button type="button" data-more-act="replace-url"><i class="fa-solid fa-link"></i>替换 / 更新（外部链接）</button>
        <button type="button" data-more-act="convert-persona"><i class="fa-solid fa-user-plus"></i>转换为用户设定</button>
        <button type="button" data-more-act="import-tags"><i class="fa-solid fa-tags"></i>导入内嵌标签${embedTagCount > 0 ? `（${embedTagCount}）` : ''}</button>
        ${hasEmbedLore ? `<button type="button" data-more-act="import-lore"><i class="fa-solid fa-book-bookmark"></i>导入内嵌世界书</button>` : ''}
        <button type="button" data-more-act="assistant"><i class="fa-solid fa-wand-magic-sparkles"></i>切换欢迎页助理</button>
        ${sourceUrl ? `<button type="button" data-more-act="source"><i class="fa-solid fa-arrow-up-right-from-square"></i>打开来源链接</button>` : ''}
        <div class="st-pop-sep"></div>
        <button type="button" data-more-act="overrides"${inChat ? '' : ' title="需先进入该角色对话"'}><i class="fa-solid fa-sliders"></i>角色设置覆盖${inChat ? '' : '（对话中可用）'}</button>
        <button type="button" data-more-act="gallery"${inChat ? '' : ' title="需先进入该角色对话"'}><i class="fa-regular fa-images"></i>展示图库${inChat ? '' : '（对话中可用）'}</button>
        <button type="button" data-more-act="native-edit"><i class="fa-solid fa-address-card"></i>打开完整编辑</button>`;
}

/* ------------------------------------------------------------------ */
/* 各标签页内容渲染                                                    */
/* ------------------------------------------------------------------ */

function section(title, body, { empty = '（未填写）' } = {}) {
    const text = String(body ?? '').trim();
    return `
        <section class="st-d-section">
            <h4 class="st-d-h">${esc(title)}</h4>
            ${text ? `<div class="st-d-text">${esc(text)}</div>` : `<div class="st-d-empty">${esc(empty)}</div>`}
        </section>`;
}

function renderStatsCard(ch) {
    const st = getCharStats(ch.avatar);
    const playText = formatPlayTime(st?.playSeconds) || '0分钟';
    const totalText = formatWordCount(st?.totalChars) || '未统计';
    const msgText = st?.msgCount ? `${st.msgCount} 条消息` : '—';
    const hasWords = (st?.totalChars ?? 0) > 0;
    const charPct = st?.charPct ?? 0;
    const userPct = st?.userPct ?? 0;

    return `
        <div class="st-stats-box">
            <div class="st-stats-head">
                <span class="st-stats-title"><i class="fa-solid fa-chart-simple"></i> 游玩与字数统计</span>
                <button type="button" class="st-d-link" data-act="recalc-stats"${statsComputing ? ' disabled' : ''}>
                    <i class="fa-solid fa-rotate${statsComputing ? ' fa-spin' : ''}"></i>
                    ${statsComputing ? '统计中…' : '扫描统计'}
                </button>
            </div>
            <div class="st-stats-kpis">
                <div class="st-kpi">
                    <span class="st-kpi-val">${esc(playText)}</span>
                    <span class="st-kpi-lab">累计游玩时长</span>
                </div>
                <div class="st-kpi">
                    <span class="st-kpi-val">${esc(totalText)}</span>
                    <span class="st-kpi-lab">聊天总字数</span>
                </div>
                <div class="st-kpi">
                    <span class="st-kpi-val">${esc(msgText)}</span>
                    <span class="st-kpi-lab">互动消息数</span>
                </div>
            </div>
            ${
                hasWords
                    ? `
            <div class="st-ratio">
                <div class="st-ratio-bar" title="角色 ${charPct}% / 用户 ${userPct}%">
                    <span class="st-ratio-char" style="width:${charPct}%"></span>
                    <span class="st-ratio-user" style="width:${userPct}%"></span>
                </div>
                <div class="st-ratio-legend">
                    <span><i class="st-r-dot is-char"></i>角色 ${charPct}%（${esc(formatWordCount(st.charChars) || '0字')}）</span>
                    <span><i class="st-r-dot is-user"></i>用户 ${userPct}%（${esc(formatWordCount(st.userChars) || '0字')}）</span>
                </div>
            </div>`
                    : `<div class="st-ratio-empty">点击右上角「扫描统计」或进入对话后，将自动汇总角色/用户消息字数与占比。</div>`
            }
        </div>`;
}

function formatChatDateLabel(raw) {
    if (raw === null || raw === undefined || raw === '') return '';
    const str = String(raw).trim();
    if (!str) return '';
    if (/^\d{10,13}$/.test(str)) {
        const ms = str.length === 10 ? Number(str) * 1000 : Number(str);
        const rel = relTime(ms);
        if (rel) return rel;
        try {
            return new Date(ms).toLocaleString();
        } catch {
            return str;
        }
    }
    return str;
}

async function renameSingleChat(fileName) {
    const ch = getChar();
    const ctx = getCtx();
    if (!ch || !fileName || deletingChatFile || renamingChatFile) return;

    const oldStem = String(fileName).replace(/\.jsonl$/i, '').trim();
    if (!oldStem) return;

    const promptHtml = `
        <h3 style="margin:0 0 8px;">输入聊天的新名称：</h3>
        <p style="margin:0 0 4px;opacity:.82;font-size:.92em;">注意：与其他聊天记录重名会导致失败。</p>
        <p style="margin:0;opacity:.72;font-size:.88em;">此举会将此聊天与标记为“检查点”的聊天解绑（无需添加 .jsonl 后缀）。</p>`;

    let rawNext = '';
    if (typeof ctx?.callGenericPopup === 'function' && ctx.POPUP_TYPE) {
        const res = await ctx.callGenericPopup(promptHtml, ctx.POPUP_TYPE.INPUT, oldStem, {
            okButton: '确定',
            cancelButton: '取消',
        });
        rawNext = typeof res === 'string' ? res : '';
    } else {
        rawNext = String(window.prompt('输入聊天的新名称（无需添加 .jsonl 后缀）：', oldStem) ?? '');
    }

    const nextStem = rawNext.trim().replace(/\.jsonl$/i, '').trim();
    if (!nextStem || nextStem === oldStem) return;

    if (oldStem.localeCompare(nextStem, undefined, { sensitivity: 'base' }) === 0) {
        toast('warning', '新名称与原名称相同（忽略大小写），未作修改');
        return;
    }

    const dup = cachedChats.some(
        c => c.fileName !== oldStem && c.fileName.localeCompare(nextStem, undefined, { sensitivity: 'base' }) === 0,
    );
    if (dup) {
        toast('warning', `已存在名为「${nextStem}」的聊天记录，请换一个名称`);
        return;
    }

    const targetAvatar = ch.avatar;
    const targetIdx = currentIdx;
    const isCharActive = isCurrentActiveChar(targetIdx);
    const activeChatId = String(ctx?.chatId ?? '').replace(/\.jsonl$/i, '').trim();
    const isCurrentlyOpenChat = isCharActive && activeChatId === oldStem;
    const isLatestChat = String(ch.chat ?? '').replace(/\.jsonl$/i, '').trim() === oldStem;

    renamingChatFile = oldStem;
    if (currentTab === 'chats') renderBody();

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
                renamingChatFile = null;
                if (currentIdx !== null && currentTab === 'chats') renderBody();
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
                await mergeCharacterAttributes(targetAvatar, { chat: committedName });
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

        renameChatInStats(targetAvatar, oldStem, committedName);
        renamingChatFile = null;
        toast('success', `已将聊天记录重命名为「${committedName}」`);

        const latestChar = getChar();
        if (latestChar && latestChar.avatar === targetAvatar) {
            await loadChatsForCurrent(latestChar);
            renderHead();
            renderBody();
        }
        notifyChanged();
    } catch (err) {
        renamingChatFile = null;
        if (currentIdx !== null && currentTab === 'chats') renderBody();
        toast('error', `重命名聊天记录失败：${err?.message || err}`);
    }
}

async function deleteSingleChat(fileName) {
    const ch = getChar();
    const ctx = getCtx();
    if (!ch || !fileName || deletingChatFile || renamingChatFile) return;

    const cleanStem = String(fileName).replace(/\.jsonl$/i, '').trim();
    if (!cleanStem) return;

    const isLatest = cleanStem === String(ch.chat ?? '').replace(/\.jsonl$/i, '').trim();
    const promptHtml = `
        <p style="margin:0 0 6px;">确定要删除聊天记录 <strong>${esc(cleanStem)}</strong> 吗？</p>
        <p style="margin:0;opacity:.72;">${isLatest ? '这是该角色当前的默认最新存档，删除后酒馆会自动切换到下一条存档或新建空白对话，此操作不可撤销。' : '删除后该聊天记录文件将被永久移除，此操作不可撤销。'}</p>`;

    let confirmed = false;
    if (typeof ctx?.callGenericPopup === 'function' && ctx.POPUP_TYPE) {
        const res = await ctx.callGenericPopup(promptHtml, ctx.POPUP_TYPE.CONFIRM, '', {
            okButton: '确认删除',
            cancelButton: '取消',
        });
        const affirmative = ctx.POPUP_RESULT?.AFFIRMATIVE ?? 1;
        confirmed = res === affirmative || res === true;
    } else {
        confirmed = window.confirm(`确定要删除聊天记录「${cleanStem}」吗？此操作不可撤销。`);
    }
    if (!confirmed) return;

    const targetAvatar = ch.avatar;
    const targetIdx = currentIdx;
    deletingChatFile = cleanStem;
    if (currentTab === 'chats') renderBody();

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

        removeChatFromStats(targetAvatar, cleanStem);
        deletingChatFile = null;
        toast('success', `已删除聊天记录「${cleanStem}」`);

        const latestChar = getChar();
        if (latestChar && latestChar.avatar === targetAvatar) {
            await loadChatsForCurrent(latestChar);
            if (cachedChats.length > 0 && !statsComputing) {
                void triggerStatsCompute(latestChar);
            }
            renderHead();
            renderBody();
        }
        notifyChanged();
    } catch (err) {
        deletingChatFile = null;
        if (currentIdx !== null && currentTab === 'chats') renderBody();
        toast('error', `删除聊天记录失败：${err?.message || err}`);
    }
}

function tabChats(ch) {
    const activeFile = String(ch.chat ?? '').replace(/\.jsonl$/i, '');
    const st = getCharStats(ch.avatar);
    const q = chatFilterQuery.trim().toLowerCase();
    const filtered = q
        ? cachedChats.filter(c => c.fileName.toLowerCase().includes(q) || c.preview.toLowerCase().includes(q))
        : cachedChats;

    let listHtml = '';
    if (chatsLoading) {
        listHtml = `<div class="st-d-empty st-chats-loading"><i class="fa-solid fa-spinner fa-spin"></i> 正在加载历史聊天与分支…</div>`;
    } else if (filtered.length === 0) {
        listHtml = `<div class="st-d-empty">${cachedChats.length === 0 ? '该角色还没有保存的聊天记录，点击下方「进入最新对话」自动新建。' : '没有匹配的聊天记录。'}</div>`;
    } else {
        listHtml = filtered
            .map(item => {
                const isLatest = item.fileName === activeFile;
                const cStat = st?.chats?.[item.fileName];
                const wordBadge = cStat?.totalChars ? `<span>${esc(formatWordCount(cStat.totalChars))}</span>` : '';
                const dateLabel = formatChatDateLabel(item.lastMes);
                const isDeleting = deletingChatFile === item.fileName;
                const isRenaming = renamingChatFile === item.fileName;
                const isRowBusy = Boolean(deletingChatFile || renamingChatFile);
                return `
                    <div class="st-chat-item${isLatest ? ' is-active' : ''}" role="button" tabindex="0" data-chat-file="${esc(item.fileName)}">
                        <div class="st-chat-top">
                            <span class="st-chat-name">
                                ${item.isBranch ? '<i class="fa-solid fa-code-branch st-branch-ico" title="分支/检查点"></i>' : '<i class="fa-regular fa-comments st-chat-ico"></i>'}
                                <span>${esc(item.fileName)}</span>
                            </span>
                            ${isLatest ? '<span class="st-chat-pill">默认最新</span>' : ''}
                            ${item.isBranch ? '<span class="st-chat-pill is-branch">分支</span>' : ''}
                            <button type="button" class="st-chat-rename-btn" data-rename-chat="${esc(item.fileName)}" title="重命名此聊天记录" aria-label="重命名聊天记录 ${esc(item.fileName)}"${isRowBusy ? ' disabled' : ''}>
                                <i class="${isRenaming ? 'fa-solid fa-spinner fa-spin' : 'fa-solid fa-pen'}"></i>
                            </button>
                            <button type="button" class="st-chat-del-btn" data-del-chat="${esc(item.fileName)}" title="删除此聊天记录" aria-label="删除聊天记录 ${esc(item.fileName)}"${isRowBusy ? ' disabled' : ''}>
                                <i class="${isDeleting ? 'fa-solid fa-spinner fa-spin' : 'fa-regular fa-trash-can'}"></i>
                            </button>
                        </div>
                        ${item.preview ? `<div class="st-chat-preview">${esc(item.preview)}</div>` : ''}
                        <div class="st-chat-meta">
                            <span>${item.messageCount} 条消息</span>
                            ${wordBadge}
                            ${item.fileSize ? `<span>${esc(item.fileSize)}</span>` : ''}
                            ${dateLabel ? `<span class="st-chat-date">${esc(dateLabel)}</span>` : ''}
                        </div>
                    </div>`;
            })
            .join('');
    }

    return `
        ${renderStatsCard(ch)}
        <section class="st-d-section st-chats-sec">
            <div class="st-chats-head">
                <h4 class="st-d-h">全部聊天记录 / 分支（${cachedChats.length}）</h4>
                <div class="st-chats-head-ops">
                    <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-act="open-timeline" title="查看分支与存档时间线"${cachedChats.length === 0 && !chatsLoading ? ' disabled' : ''}>
                        <i class="fa-solid fa-diagram-project"></i> 时间线
                    </button>
                    <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-act="new-chat">
                        <i class="fa-solid fa-plus"></i> 新开对话
                    </button>
                </div>
            </div>
            ${
                cachedChats.length > 3
                    ? `<input type="search" class="st-chat-search" placeholder="筛选存档名或消息预览…" value="${esc(chatFilterQuery)}">`
                    : ''
            }
            <div class="st-chat-list">${listHtml}</div>
        </section>`;
}

function tabWorld(ch) {
    const f = getField(ch);
    const ctx = getCtx();
    const isCurrent = isCurrentActiveChar();
    const chatWorld = isCurrent ? String(ctx?.chatMetadata?.world_info ?? '') : '';
    const allWorlds = getWorldNames();
    const wiLoaded = isWorldNamesLoaded();
    const auxWorlds = getAuxWorlds(ch);
    const availAux = allWorlds.filter(w => !auxWorlds.includes(w) && w !== f.world);
    const primaryWorldExists = Boolean(f.world && (!wiLoaded || allWorlds.includes(f.world)));
    const primaryWorldMissing = Boolean(f.world && wiLoaded && !allWorlds.includes(f.world));
    const chatWorldExists = Boolean(chatWorld && (!wiLoaded || allWorlds.includes(chatWorld)));
    const isHydratingEmbed = Boolean(ch.shallow && hydratingAvatar === ch.avatar);

    const bookEntries = Array.isArray(f.characterBook?.entries)
        ? f.characterBook.entries.length
        : f.characterBook?.entries && typeof f.characterBook.entries === 'object'
          ? Object.keys(f.characterBook.entries).length
          : 0;

    const optionsHtml = selected => {
        const missingOpt =
            selected && wiLoaded && !allWorlds.includes(selected)
                ? `<option value="${esc(selected)}" selected>${esc(selected)}（世界书已不存在）</option>`
                : '';
        return (
            `<option value="">（未绑定）</option>` +
            missingOpt +
            allWorlds
                .map(w => `<option value="${esc(w)}"${w === selected ? ' selected' : ''}>${esc(w)}</option>`)
                .join('')
        );
    };

    const embedBookName = String(f.characterBook?.name || '未命名').trim();

    return `
        <div class="st-d-world-wrap">
            <div class="st-d-card is-compact">
                <div class="st-d-card-head">
                    <div class="st-d-card-head-text">
                        <h4 class="st-d-card-t"><i class="fa-solid fa-globe"></i> 角色主世界书</h4>
                        <span class="st-d-card-s">${primaryWorldMissing ? '原绑定世界书已不存在，可重新选择或导入内嵌' : '对话时自动激活'}</span>
                    </div>
                    <div class="st-d-card-ops">
                        ${
                            bookEntries > 0
                                ? `<button type="button" class="st-btn ${!primaryWorldExists ? 'st-btn-primary' : 'st-btn-ghost'} st-btn-xs" data-act="import-embed-lore" title="内嵌世界书「${esc(embedBookName)}」（共 ${bookEntries} 条），点击导入并绑定为主世界书"><i class="fa-solid fa-download"></i> 导入内嵌</button>`
                                : ''
                        }
                        ${primaryWorldExists ? `<button type="button" class="st-btn st-btn-ghost st-btn-xs" data-open-world="${esc(f.world)}"><i class="fa-solid fa-book-open"></i> 打开编辑</button>` : ''}
                        <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-act="new-primary-world"><i class="fa-solid fa-plus"></i> 新建并绑定</button>
                    </div>
                </div>
                <select class="st-d-select" data-bind="primary-world">
                    ${optionsHtml(f.world)}
                </select>
                ${
                    bookEntries > 0
                        ? `<div class="st-d-embed-meta">
                               <i class="fa-solid fa-book-bookmark"></i>
                               <span>角色卡内嵌世界书：<strong>${esc(embedBookName)}</strong> · 共 ${bookEntries} 条</span>
                           </div>`
                        : isHydratingEmbed
                          ? `<div class="st-d-embed-meta">
                                 <i class="fa-solid fa-spinner fa-spin"></i>
                                 <span>正在检查角色卡内嵌世界书…</span>
                             </div>`
                          : ''
                }
            </div>

            <div class="st-d-card is-compact">
                <div class="st-d-card-head">
                    <div class="st-d-card-head-text">
                        <h4 class="st-d-card-t"><i class="fa-solid fa-layer-group"></i> 附加世界书</h4>
                        <span class="st-d-card-s">与主世界书同时生效，可多选</span>
                    </div>
                </div>
                ${
                    auxWorlds.length > 0
                        ? `<div class="st-d-aux-chips">
                               ${auxWorlds
                                   .map(
                                       w => `
                               <span class="st-d-aux-chip">
                                   <button type="button" class="st-d-aux-open" data-open-world="${esc(w)}" title="打开世界书">${esc(w)}</button>
                                   <button type="button" class="st-d-aux-rm" data-rm-aux="${esc(w)}" title="移除绑定"><i class="fa-solid fa-xmark"></i></button>
                               </span>`,
                                   )
                                   .join('')}
                           </div>`
                        : ''
                }
                ${
                    availAux.length > 0
                        ? `<select class="st-d-select" data-bind="add-aux-world">
                               <option value="">+ 选择并添加一本附加世界书…</option>
                               ${availAux.map(w => `<option value="${esc(w)}">${esc(w)}</option>`).join('')}
                           </select>`
                        : auxWorlds.length === 0
                          ? `<span class="st-d-empty-inline">暂未绑定附加世界书</span>`
                          : ''
                }
            </div>

            <div class="st-d-card is-compact">
                <div class="st-d-card-head">
                    <div class="st-d-card-head-text">
                        <h4 class="st-d-card-t"><i class="fa-solid fa-passport"></i> 当前聊天世界书</h4>
                        <span class="st-d-card-s">仅对当前存档生效</span>
                    </div>
                    ${
                        isCurrent && chatWorldExists
                            ? `<button type="button" class="st-btn st-btn-ghost st-btn-xs" data-open-world="${esc(chatWorld)}"><i class="fa-solid fa-book-open"></i> 打开编辑</button>`
                            : ''
                    }
                </div>
                ${
                    isCurrent
                        ? `<select class="st-d-select" data-bind="chat-world">${optionsHtml(chatWorld)}</select>`
                        : `<div class="st-d-inline-note">
                               <span>进入该角色对话后即可直接切换或解绑当前聊天世界书。</span>
                               <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-act="enter-for-chat-world">进入最新对话</button>
                           </div>`
                }
            </div>
        </div>`;
}

function tabPersonas(ch) {
    const ctx = getCtx();
    const pu = ctx?.powerUserSettings;
    const personas = pu?.personas && typeof pu.personas === 'object' ? Object.entries(pu.personas) : [];
    const descs = pu?.persona_descriptions ?? {};
    const curUserAvatar = ctx?.userAvatar || '';

    if (personas.length === 0) {
        return `<div class="st-d-empty">还没有用户设定，可在「用户设定」中添加，或点击上方「更多 → 转换为用户设定」。</div>`;
    }

    const rows = personas
        .map(([pid, name]) => {
            const meta = descs[pid] ?? {};
            const conns = Array.isArray(meta.connections) ? meta.connections : [];
            const linked = conns.some(c => c?.type === 'character' && c?.id === ch.avatar);
            const isCurrentUser = pid === curUserAvatar;
            const title = meta.title ? ` · ${meta.title}` : '';
            const desc = String(meta.description ?? '').trim();

            return `
                <div class="st-p-row${linked ? ' is-linked' : ''}">
                    <img class="st-p-avatar" src="/User Avatars/${encodeURIComponent(pid)}" alt="" loading="lazy">
                    <div class="st-p-info">
                        <div class="st-p-name">
                            <span>${esc(name)}${esc(title)}</span>
                            ${isCurrentUser ? '<span class="st-chat-pill">当前使用</span>' : ''}
                            ${linked ? '<span class="st-chat-pill is-branch">已关联此卡</span>' : ''}
                        </div>
                        ${desc ? `<div class="st-p-desc">${esc(desc)}</div>` : ''}
                    </div>
                    <div class="st-p-ops">
                        <button type="button" class="st-btn ${linked ? 'st-btn-primary' : 'st-btn-ghost'} st-btn-xs" data-toggle-persona="${esc(pid)}">
                            ${linked ? '取消关联' : '关联到此卡'}
                        </button>
                        ${
                            !isCurrentUser
                                ? `<button type="button" class="st-btn st-btn-ghost st-btn-xs" data-use-persona="${esc(pid)}">立即使用</button>`
                                : ''
                        }
                    </div>
                </div>`;
        })
        .join('');

    return `
        <section class="st-d-section">
            <div class="st-chats-head">
                <h4 class="st-d-h">关联用户设定（关联后进入该角色对话将自动切换）</h4>
                <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-act="convert-to-persona">
                    <i class="fa-solid fa-user-plus"></i> 转为新用户设定
                </button>
            </div>
            <div class="st-p-list">${rows}</div>
        </section>`;
}

function tabOverview(ch) {
    const f = getField(ch);
    return `
        <div class="st-d-edit-form">
            <div class="st-d-meta-grid">
                <label class="st-d-field">
                    <span class="st-d-h">创作者（Creator）</span>
                    <input type="text" class="st-d-input" data-edit-field="creator" value="${esc(f.creator)}" placeholder="作者名（可选）">
                </label>
                <label class="st-d-field">
                    <span class="st-d-h">版本号（Version）</span>
                    <input type="text" class="st-d-input" data-edit-field="character_version" value="${esc(f.version)}" placeholder="如 1.0.0（可选）">
                </label>
            </div>
            <label class="st-d-field">
                <span class="st-d-h">角色描述（Description）</span>
                <textarea class="st-d-textarea" rows="7" data-edit-field="description" placeholder="输入角色的外貌、背景与人设描述…">${esc(f.description)}</textarea>
            </label>
            <label class="st-d-field">
                <span class="st-d-h">性格摘要（Personality）</span>
                <textarea class="st-d-textarea" rows="3" data-edit-field="personality" placeholder="输入简短性格摘要（可选）…">${esc(f.personality)}</textarea>
            </label>
            <label class="st-d-field">
                <span class="st-d-h">情景（Scenario）</span>
                <textarea class="st-d-textarea" rows="3" data-edit-field="scenario" placeholder="输入当前对话背景情景（可选）…">${esc(f.scenario)}</textarea>
            </label>
            <label class="st-d-field">
                <span class="st-d-h">系统提示词覆盖（System Prompt）</span>
                <textarea class="st-d-textarea" rows="3" data-edit-field="system_prompt" placeholder="留空则使用全局预设系统提示词…">${esc(f.systemPrompt)}</textarea>
            </label>
            <label class="st-d-field">
                <span class="st-d-h">后置历史指令（Post-History Instructions）</span>
                <textarea class="st-d-textarea" rows="3" data-edit-field="post_history_instructions" placeholder="插入在聊天历史之后的指令（可选）…">${esc(f.postHistory)}</textarea>
            </label>
        </div>`;
}

function tabGreetings(ch) {
    const f = getField(ch);
    const altHtml =
        f.greetings.length === 0
            ? `<div class="st-d-empty">暂无备选开场白，点击右上角「新增备选开场白」添加。</div>`
            : f.greetings
                  .map(
                      (g, i) => `
                <div class="st-d-alt-card">
                    <div class="st-d-alt-head">
                        <span class="st-d-alt-idx">备选开场白 #${i + 1}</span>
                        <span class="st-d-alt-len">${String(g ?? '').length} 字</span>
                        <div class="st-d-alt-ops">
                            ${
                                i > 0
                                    ? `<button type="button" class="st-icon-btn st-d-alt-btn" data-alt-act="up" data-alt-idx="${i}" title="上移"><i class="fa-solid fa-arrow-up"></i></button>`
                                    : ''
                            }
                            ${
                                i < f.greetings.length - 1
                                    ? `<button type="button" class="st-icon-btn st-d-alt-btn" data-alt-act="down" data-alt-idx="${i}" title="下移"><i class="fa-solid fa-arrow-down"></i></button>`
                                    : ''
                            }
                            <button type="button" class="st-icon-btn st-d-alt-btn is-danger" data-alt-act="delete" data-alt-idx="${i}" title="删除此备选开场白">
                                <i class="fa-regular fa-trash-can"></i>
                            </button>
                        </div>
                    </div>
                    <textarea class="st-d-textarea" rows="4" data-alt-greeting-idx="${i}" placeholder="输入第 ${i + 1} 条备选开场白…">${esc(g)}</textarea>
                </div>`,
                  )
                  .join('');

    return `
        <div class="st-d-edit-form">
            <label class="st-d-field">
                <span class="st-d-h">默认开场白（First Message）</span>
                <textarea class="st-d-textarea" rows="6" data-edit-field="first_mes" placeholder="输入角色的默认第一条开场白…">${esc(f.firstMes)}</textarea>
            </label>
            <div class="st-d-alt-section">
                <div class="st-chats-head">
                    <h4 class="st-d-h">备选开场白（${f.greetings.length}）</h4>
                    <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-alt-act="add">
                        <i class="fa-solid fa-plus"></i> 新增备选开场白
                    </button>
                </div>
                <div class="st-d-alt-list">${altHtml}</div>
            </div>
        </div>`;
}

function tabExample(ch) {
    const f = getField(ch);
    return `
        <div class="st-d-edit-form">
            <label class="st-d-field">
                <span class="st-d-h">示例对话（Messages Example）</span>
                <textarea class="st-d-textarea is-code" rows="13" data-edit-field="mes_example" placeholder="<START>&#10;{{user}}: ...&#10;{{char}}: ...">${esc(f.example)}</textarea>
            </label>
        </div>`;
}

function tabNotes(ch) {
    const f = getField(ch);
    const dp = f.depthPrompt;
    return `
        <div class="st-d-edit-form">
            <label class="st-d-field">
                <span class="st-d-h">创作者备注（Creator Notes，不发送给模型）</span>
                <textarea class="st-d-textarea" rows="6" data-edit-field="creator_notes" placeholder="记录角色卡用法说明、推荐预设或游玩备注…">${esc(f.notes)}</textarea>
            </label>
            <div class="st-d-card is-compact">
                <div class="st-d-card-head">
                    <div class="st-d-card-head-text">
                        <h4 class="st-d-card-t"><i class="fa-solid fa-note-sticky"></i> 角色深度注释（Character's Note）</h4>
                        <span class="st-d-card-s">按指定深度注入上下文</span>
                    </div>
                </div>
                <textarea class="st-d-textarea" rows="4" data-edit-dp="prompt" placeholder="留空则不注入角色深度注释…">${esc(dp.prompt)}</textarea>
                <div class="st-d-dp-row">
                    <label class="st-d-dp-item">
                        <span>注入深度（Depth）</span>
                        <input type="number" class="st-d-input st-d-dp-num" min="0" max="999" step="1" data-edit-dp="depth" value="${esc(dp.depth)}">
                    </label>
                    <label class="st-d-dp-item">
                        <span>消息角色（Role）</span>
                        <select class="st-d-select st-d-dp-sel" data-edit-dp="role">
                            <option value="system"${dp.role === 'system' ? ' selected' : ''}>System</option>
                            <option value="user"${dp.role === 'user' ? ' selected' : ''}>User</option>
                            <option value="assistant"${dp.role === 'assistant' ? ' selected' : ''}>Assistant</option>
                        </select>
                    </label>
                </div>
            </div>
        </div>`;
}

function renderBody() {
    const ch = getChar();
    if (!ch || !refs) return;

    const map = {
        chats: tabChats,
        world: tabWorld,
        personas: tabPersonas,
        overview: tabOverview,
        greetings: tabGreetings,
        example: tabExample,
        notes: tabNotes,
    };

    refs.body.innerHTML = (map[currentTab] ?? tabChats)(ch);

    for (const btn of refs.tabs) {
        btn.classList.toggle('is-active', btn.dataset.tab === currentTab);
    }

    const searchInput = refs.body.querySelector('.st-chat-search');
    if (searchInput) {
        searchInput.addEventListener('input', () => {
            chatFilterQuery = searchInput.value;
            renderBody();
            const restored = refs.body.querySelector('.st-chat-search');
            if (restored) {
                restored.focus();
                restored.setSelectionRange(restored.value.length, restored.value.length);
            }
        });
    }
}

function renderHead() {
    const ctx = getCtx();
    const ch = getChar();
    if (!ch || !refs) return;

    const f = getField(ch, ctx);
    const fav = isFav(ch);
    const sub = [f.creator ? `作者 ${f.creator}` : '', f.version ? `v${f.version}` : '', relTime(ch.date_last_chat)]
        .filter(Boolean)
        .join(' · ');

    refs.cover.innerHTML = `
        <div class="st-d-cover-wrap${avatarUploading ? ' is-uploading' : ''}">
            <button type="button" class="st-d-cover-btn" data-avatar-act="view" title="点击查看原图头像">
                <img src="${esc(coverUrl(ch))}" alt="${esc(f.name)}">
                <span class="st-d-cover-zoom" aria-hidden="true"><i class="fa-solid fa-magnifying-glass-plus"></i></span>
            </button>
            <button type="button" class="st-d-cover-edit" data-avatar-act="replace" title="更换头像"${avatarUploading ? ' disabled' : ''}>
                <i class="fa-solid ${avatarUploading ? 'fa-spinner fa-spin' : 'fa-camera'}"></i>
            </button>
        </div>`;
    refs.title.textContent = f.name;
    refs.sub.textContent = sub || '未开始阅读';

    const mappedTagIds = new Set(Array.isArray(ctx?.tagMap?.[ch.avatar]) ? ctx.tagMap[ch.avatar] : []);
    const tagPillsHtml = f.tags
        .map(t => {
            const removable = mappedTagIds.has(t.id);
            return `<span class="st-d-tag"${t.color ? ` style="border-color:${esc(t.color)}"` : ''}>
                ${t.color ? `<i class="st-d-tag-dot" style="background:${esc(t.color)}"></i>` : ''}
                <span>${esc(t.name)}</span>
                ${
                    removable
                        ? `<button type="button" class="st-d-tag-rm" data-rm-tag-id="${esc(t.id)}" title="移除标签"><i class="fa-solid fa-xmark"></i></button>`
                        : ''
                }
            </span>`;
        })
        .join('');

    refs.tags.innerHTML = `${tagPillsHtml}<button type="button" class="st-d-tag-add" data-head-act="tags"><i class="fa-solid fa-plus"></i> 标签</button>`;

    refs.favBtn.classList.toggle('is-fav', fav);
    refs.favBtn.title = fav ? '取消收藏' : '加入收藏';
    refs.favBtn.innerHTML = `<i class="${fav ? 'fa-solid' : 'fa-regular'} fa-star"></i><span>${fav ? '已收藏' : '收藏'}</span>`;

    const allWorlds = getWorldNames();
    const wiLoaded = isWorldNamesLoaded();
    const primaryBound = Boolean(f.world && (!wiLoaded || allWorlds.includes(f.world)));
    const chatWorld = isCurrentActiveChar() ? String(ctx?.chatMetadata?.world_info ?? '') : '';
    const chatBound = Boolean(chatWorld && (!wiLoaded || allWorlds.includes(chatWorld)));
    refs.worldBtn.classList.toggle('is-bound', primaryBound || chatBound);

    const onShelf = document.body.classList.contains('st-shelf-open');
    refs.openBtn.textContent = onShelf ? '进入最新对话' : '返回阅读';
}

/* ------------------------------------------------------------------ */
/* 异步数据加载                                                        */
/* ------------------------------------------------------------------ */

async function loadChatsForCurrent(ch) {
    const targetAvatar = ch.avatar;
    chatsLoading = true;
    cachedChats = [];
    renderBody();

    try {
        const list = await fetchCharacterChats(ch);
        if (getChar()?.avatar !== targetAvatar) return;
        cachedChats = list;
    } catch {
        cachedChats = [];
    } finally {
        chatsLoading = false;
        if (currentIdx !== null && currentTab === 'chats') renderBody();
    }

    const st = getCharStats(targetAvatar);
    if ((!st || st.totalChars === 0) && cachedChats.length > 0 && !statsComputing) {
        await triggerStatsCompute(ch);
    }
}

async function triggerStatsCompute(ch) {
    if (statsComputing || !ch) return;
    statsComputing = true;
    if (currentTab === 'chats') renderBody();
    try {
        await computeChatWordStats(ch, cachedChats.length ? cachedChats : null);
    } finally {
        statsComputing = false;
        if (currentIdx !== null && currentTab === 'chats') renderBody();
    }
}

/* ------------------------------------------------------------------ */
/* 公开 API                                                            */
/* ------------------------------------------------------------------ */

export async function open(idx, { tab = 'chats' } = {}) {
    if (!refs) return;
    const n = Number(idx);
    const ch = getCtx()?.characters?.[n];
    if (!Number.isFinite(n) || !ch) return;

    await flushPendingSave();
    updateSaveStatusUI('idle');

    currentIdx = n;
    currentTab = tab;
    chatFilterQuery = '';
    tagSearchQuery = '';
    deleteConfirmOpen = false;
    deleteBusy = false;
    renameState = null;
    replaceState = null;
    avatarViewerOpen = false;
    avatarUploading = false;
    deletingChatFile = null;
    renamingChatFile = null;
    setPopover(null);
    renderDeleteOverlay();
    renderRenameOverlay();
    renderReplaceOverlay();
    renderAvatarOverlay();

    root.classList.add('is-open');
    root.setAttribute('aria-hidden', 'false');
    syncModalOpenClass();
    hydratingAvatar = ch.shallow ? ch.avatar : null;
    renderHead();
    renderBody();

    // 若角色卡为延迟加载的浅拷贝（TauriTavern / ST lazyLoadCharacters），补全完整字段（含内嵌世界书）
    if (ch.shallow) {
        const targetAvatar = ch.avatar;
        void hydrateShallowCharacter(n, targetAvatar).then(() => {
            if (currentIdx !== n || !isOpen()) return;
            renderHead();
            renderBody();
            if (openPopover === 'more') renderMorePopover();
        });
    }

    // 静默预载 world-info 模块，让世界书绑定与删除检测拥有最新书目列表
    getWiMod()
        .then(() => {
            if (currentIdx === n && isOpen()) {
                renderHead();
                if (currentTab === 'world') renderBody();
                if (deleteConfirmOpen) renderDeleteOverlay();
            }
        })
        .catch(() => {});

    void loadChatsForCurrent(ch);
}

export function openCurrent(opts = {}) {
    const idx = Number(getCtx()?.characterId);
    if (Number.isFinite(idx) && getCtx()?.characters?.[idx]) {
        void open(idx, opts);
    }
}

export function close() {
    if (!root) return;
    void flushPendingSave();
    updateSaveStatusUI('idle');
    setPopover(null);
    deleteConfirmOpen = false;
    deleteBusy = false;
    renameState = null;
    replaceState = null;
    avatarViewerOpen = false;
    avatarUploading = false;
    deletingChatFile = null;
    renamingChatFile = null;
    hydratingAvatar = null;
    renderDeleteOverlay();
    renderRenameOverlay();
    renderReplaceOverlay();
    renderAvatarOverlay();
    root.classList.remove('is-open');
    root.setAttribute('aria-hidden', 'true');
    syncModalOpenClass();
    currentIdx = null;
}

export function handleBack() {
    if (!isOpen()) return false;
    if (avatarViewerOpen) {
        avatarViewerOpen = false;
        renderAvatarOverlay();
        return true;
    }
    if (renameState && !renameState.busy) {
        renameState = null;
        renderRenameOverlay();
        return true;
    }
    if (replaceState && !replaceState.busy) {
        replaceState = null;
        renderReplaceOverlay();
        return true;
    }
    if (deleteConfirmOpen && !deleteBusy) {
        deleteConfirmOpen = false;
        renderDeleteOverlay();
        return true;
    }
    if (openPopover) {
        setPopover(null);
        return true;
    }
    close();
    return true;
}

export function isOpen() {
    return !!root?.classList.contains('is-open');
}

/* ------------------------------------------------------------------ */
/* 挂载与事件绑定                                                      */
/* ------------------------------------------------------------------ */

export function mount({
    onOpenChat: openChat,
    onNewChat: newChat,
    onOpenTimeline: openTimeline,
    onOpenWorldInfo: openWI,
    onOpenNativeChars: openNative,
    onChanged: changed,
} = {}) {
    if (root || document.getElementById(DETAIL_ID)) return;

    onOpenChat = openChat ?? null;
    onNewChat = newChat ?? null;
    onOpenTimeline = openTimeline ?? null;
    onOpenWorldInfo = openWI ?? null;
    onOpenNativeChars = openNative ?? null;
    onChanged = changed ?? null;

    root = document.createElement('div');
    root.id = DETAIL_ID;
    root.className = 'st-shell-root';
    root.setAttribute('aria-hidden', 'true');
    root.innerHTML = `
        <div class="st-d-veil"></div>
        <div class="st-d-modal" role="dialog" aria-label="角色卡详情与管理">
            <header class="st-d-head">
                <div class="st-d-head-main">
                    <div class="st-d-cover"></div>
                    <div class="st-d-id">
                        <div class="st-d-title-row">
                            <div class="st-d-title-main">
                                <h3 class="st-d-name"></h3>
                                <button type="button" class="st-icon-btn st-d-rename-btn" data-head-act="rename" title="重命名角色卡" aria-label="重命名角色卡">
                                    <i class="fa-solid fa-pen"></i>
                                </button>
                            </div>
                            <button type="button" class="st-icon-btn st-d-close" title="关闭"><i class="fa-solid fa-xmark"></i></button>
                        </div>
                        <div class="st-d-sub"></div>
                        <div class="st-d-tags-wrap">
                            <div class="st-d-tags"></div>
                            <div class="st-d-pop st-d-tag-pop" hidden></div>
                        </div>
                    </div>
                </div>

                <div class="st-d-actions">
                    <button type="button" class="st-d-act-btn st-d-fav-btn" data-head-act="fav" title="收藏角色卡">
                        <i class="fa-regular fa-star"></i><span>收藏</span>
                    </button>
                    <div class="st-d-actions-main">
                        <button type="button" class="st-d-act-btn st-d-world-btn" data-head-act="world-tab" title="管理关联世界书">
                            <i class="fa-solid fa-globe"></i><span>世界书</span>
                        </button>
                        <div class="st-d-pop-wrap">
                            <button type="button" class="st-d-act-btn" data-head-act="export" title="导出角色卡">
                                <i class="fa-solid fa-file-export"></i><span>导出</span><i class="fa-solid fa-chevron-down st-d-caret"></i>
                            </button>
                            <div class="st-d-pop st-d-export-pop" hidden>
                                <button type="button" data-export-fmt="png"><i class="fa-regular fa-image"></i>导出为 PNG 角色卡</button>
                                <button type="button" data-export-fmt="json"><i class="fa-solid fa-file-code"></i>导出为 JSON 角色卡</button>
                            </div>
                        </div>
                        <button type="button" class="st-d-act-btn" data-head-act="duplicate" title="复制角色卡">
                            <i class="fa-regular fa-clone"></i><span>复制</span>
                        </button>
                        <div class="st-d-pop-wrap">
                            <button type="button" class="st-d-act-btn" data-head-act="more" title="更多操作">
                                <i class="fa-solid fa-ellipsis"></i><span>更多</span><i class="fa-solid fa-chevron-down st-d-caret"></i>
                            </button>
                            <div class="st-d-pop st-d-more-pop" hidden></div>
                        </div>
                    </div>
                    <button type="button" class="st-d-act-btn is-danger" data-head-act="delete" title="删除角色卡">
                        <i class="fa-solid fa-trash-can"></i><span>删除</span>
                    </button>
                </div>
            </header>

            <nav class="st-d-tabs">
                ${TABS.map(t => `<button type="button" class="st-d-tab" data-tab="${t.id}">${t.label}</button>`).join('')}
            </nav>

            <div class="st-d-body"></div>

            <footer class="st-d-foot">
                <span class="st-d-save-status is-idle" aria-live="polite"></span>
                <div class="st-d-foot-acts">
                    <button type="button" class="st-btn st-btn-ghost" data-act="close">关闭</button>
                    <button type="button" class="st-btn st-btn-primary" data-act="open-chat">进入最新对话</button>
                </div>
            </footer>

            <div class="st-del-overlay" hidden></div>
            <div class="st-del-overlay st-ren-overlay" hidden></div>
            <div class="st-del-overlay st-rep-overlay" hidden></div>
        </div>
        <div class="st-d-avatar-overlay" hidden></div>`;

    document.body.appendChild(root);

    refs = {
        modal: root.querySelector('.st-d-modal'),
        head: root.querySelector('.st-d-head'),
        body: root.querySelector('.st-d-body'),
        cover: root.querySelector('.st-d-cover'),
        title: root.querySelector('.st-d-name'),
        sub: root.querySelector('.st-d-sub'),
        tags: root.querySelector('.st-d-tags'),
        favBtn: root.querySelector('.st-d-fav-btn'),
        worldBtn: root.querySelector('.st-d-world-btn'),
        tagPop: root.querySelector('.st-d-tag-pop'),
        exportPop: root.querySelector('.st-d-export-pop'),
        morePop: root.querySelector('.st-d-more-pop'),
        tabs: [...root.querySelectorAll('.st-d-tab')],
        openBtn: root.querySelector('[data-act="open-chat"]'),
        saveStatusEl: root.querySelector('.st-d-save-status'),
        delOverlay: root.querySelector('.st-del-overlay:not(.st-rep-overlay):not(.st-ren-overlay)'),
        renOverlay: root.querySelector('.st-ren-overlay'),
        repOverlay: root.querySelector('.st-rep-overlay'),
        avatarOverlay: root.querySelector('.st-d-avatar-overlay'),
    };

    root.querySelector('.st-d-veil').addEventListener('click', close);
    root.querySelector('.st-d-close').addEventListener('click', close);
    root.querySelector('[data-act="close"]').addEventListener('click', close);
    refs.openBtn.addEventListener('click', async () => {
        const idx = currentIdx;
        await flushPendingSave();
        close();
        if (idx !== null && document.body.classList.contains('st-shelf-open')) {
            onOpenChat?.(idx, null);
        }
    });

    /* 点击弹窗内非 popover 区域关闭展开的菜单 */
    refs.modal.addEventListener('click', event => {
        if (!openPopover) return;
        if (event.target.closest('.st-d-pop, [data-head-act="tags"], [data-head-act="export"], [data-head-act="more"]')) {
            return;
        }
        setPopover(null);
    });

    /* 头部快捷按钮与标签操作 */
    root.querySelector('.st-d-head').addEventListener('click', event => {
        const avatarAct = event.target.closest('[data-avatar-act]')?.dataset.avatarAct;
        if (avatarAct === 'view') {
            event.stopPropagation();
            openAvatarViewer();
            return;
        }
        if (avatarAct === 'replace') {
            event.stopPropagation();
            replaceCharAvatar();
            return;
        }

        const rmTag = event.target.closest('[data-rm-tag-id]');
        if (rmTag) {
            event.stopPropagation();
            const tagObj = (getCtx()?.tags ?? []).find(t => t?.id === rmTag.dataset.rmTagId);
            if (tagObj) void toggleTagOnChar(tagObj, true);
            return;
        }

        const headAct = event.target.closest('[data-head-act]')?.dataset.headAct;
        if (headAct === 'rename') return void renameCurrentChar();
        if (headAct === 'fav') return void toggleFavorite();
        if (headAct === 'world-tab') {
            setPopover(null);
            currentTab = 'world';
            renderBody();
            return;
        }
        if (headAct === 'duplicate') {
            setPopover(null);
            return void duplicateCurrentChar();
        }
        if (headAct === 'delete') {
            setPopover(null);
            deleteConfirmOpen = true;
            getWiMod()
                .then(() => renderDeleteOverlay())
                .catch(() => renderDeleteOverlay());
            return;
        }
        if (headAct === 'tags' || headAct === 'export' || headAct === 'more') {
            event.stopPropagation();
            const triggerBtn = event.target.closest('[data-head-act]');
            setPopover(openPopover === headAct ? null : headAct, triggerBtn);
        }
    });

    refs.head?.querySelector('.st-d-actions')?.addEventListener(
        'scroll',
        () => {
            if (openPopover === 'export' || openPopover === 'more') {
                setPopover(null);
            }
        },
        { passive: true },
    );

    /* 标签 Popover 交互 */
    refs.tagPop.addEventListener('click', event => {
        const createBtn = event.target.closest('[data-create-tag]');
        if (createBtn) {
            void createAndAttachTag(createBtn.dataset.createTag);
            return;
        }
        const item = event.target.closest('[data-toggle-tag-id]');
        if (item) {
            const ctx = getCtx();
            const ch = getChar();
            const tagObj = (ctx?.tags ?? []).find(t => t?.id === item.dataset.toggleTagId);
            const attached = Boolean(ctx?.tagMap?.[ch?.avatar]?.includes(item.dataset.toggleTagId));
            if (tagObj) void toggleTagOnChar(tagObj, attached);
        }
    });

    /* 导出 Popover */
    refs.exportPop.addEventListener('click', event => {
        const btn = event.target.closest('[data-export-fmt]');
        if (btn) void exportCharacterFile(btn.dataset.exportFmt);
    });

    /* 更多操作 Popover */
    refs.morePop.addEventListener('click', event => {
        const act = event.target.closest('[data-more-act]')?.dataset.moreAct;
        if (!act) return;
        if (act === 'view-avatar') {
            openAvatarViewer();
        } else if (act === 'edit-avatar') {
            replaceCharAvatar();
        } else if (act === 'world-tab') {
            setPopover(null);
            currentTab = 'world';
            renderBody();
        } else if (act === 'personas-tab') {
            setPopover(null);
            currentTab = 'personas';
            renderBody();
        } else if (act === 'rename') {
            void renameCurrentChar();
        } else if (act === 'duplicate') {
            setPopover(null);
            void duplicateCurrentChar();
        } else if (act === 'replace-file') {
            void replaceCharWithFile();
        } else if (act === 'replace-url') {
            void replaceCharWithUrl();
        } else if (act === 'convert-persona') {
            void convertToPersona();
        } else if (act === 'import-tags') {
            void importEmbeddedTags();
        } else if (act === 'import-lore') {
            void importEmbeddedLore();
        } else if (act === 'assistant') {
            void toggleWelcomeAssistant();
        } else if (act === 'source') {
            const url = getCharSourceUrl(getChar());
            setPopover(null);
            if (url) window.open(url, '_blank', 'noopener');
        } else if (act === 'overrides' || act === 'gallery' || act === 'native-edit') {
            void openNativeCharAction(act);
        }
    });

    /* 确认删除弹窗事件 */
    refs.delOverlay.addEventListener('change', event => {
        if (event.target.matches('input[type="checkbox"]')) {
            updateDeleteSummaryUI();
        }
    });

    refs.delOverlay.addEventListener('click', event => {
        if (event.target === refs.delOverlay && !deleteBusy) {
            deleteConfirmOpen = false;
            renderDeleteOverlay();
            return;
        }
        const act = event.target.closest('[data-del-act]')?.dataset.delAct;
        if (act === 'cancel' && !deleteBusy) {
            deleteConfirmOpen = false;
            renderDeleteOverlay();
        } else if (act === 'confirm') {
            void executeDeleteCharacter();
        }
    });

    /* 重命名角色卡弹窗事件 */
    refs.renOverlay.addEventListener('input', event => {
        if (!renameState || renameState.busy) return;
        if (event.target.matches('input[name="ren-name"]')) {
            renameState.name = event.target.value;
            if (renameState.error) {
                renameState.error = '';
                const errEl = refs.renOverlay.querySelector('.st-ren-err');
                if (errEl) errEl.remove();
            }
        }
    });

    refs.renOverlay.addEventListener('change', event => {
        if (!renameState || renameState.busy) return;
        if (event.target.matches('input[name="ren-chats"]')) {
            renameState.renameChats = Boolean(event.target.checked);
        }
    });

    refs.renOverlay.addEventListener('keydown', event => {
        if (!renameState || renameState.busy) return;
        if (event.key === 'Enter' && event.target.matches('input[name="ren-name"]')) {
            event.preventDefault();
            void executeRenameCharacter();
        }
    });

    refs.renOverlay.addEventListener('click', event => {
        if (event.target === refs.renOverlay && renameState && !renameState.busy) {
            renameState = null;
            renderRenameOverlay();
            return;
        }
        const act = event.target.closest('[data-ren-act]')?.dataset.renAct;
        if (act === 'cancel' && renameState && !renameState.busy) {
            renameState = null;
            renderRenameOverlay();
        } else if (act === 'confirm') {
            void executeRenameCharacter();
        }
    });

    /* 确认更新角色卡弹窗事件 */
    refs.repOverlay.addEventListener('change', event => {
        if (!replaceState || replaceState.busy) return;
        const target = event.target;
        if (target.matches('input[name="rep-backup"]')) {
            replaceState.backupOld = Boolean(target.checked);
            renderReplaceOverlay();
        } else if (target.matches('input[name="rep-world"]')) {
            replaceState.worldPolicy = target.value === 'import-new' ? 'import-new' : 'keep';
            renderReplaceOverlay();
        }
    });

    refs.repOverlay.addEventListener('input', event => {
        if (!replaceState || replaceState.busy) return;
        if (event.target.matches('input[name="rep-url"]')) {
            replaceState.url = event.target.value;
        }
    });

    refs.repOverlay.addEventListener('click', event => {
        if (event.target === refs.repOverlay && replaceState && !replaceState.busy) {
            replaceState = null;
            renderReplaceOverlay();
            return;
        }
        const act = event.target.closest('[data-rep-act]')?.dataset.repAct;
        if (act === 'cancel' && replaceState && !replaceState.busy) {
            replaceState = null;
            renderReplaceOverlay();
        } else if (act === 'confirm') {
            void executeReplaceCharacter();
        }
    });

    /* 原图头像灯箱交互 */
    refs.avatarOverlay.addEventListener('click', event => {
        if (event.target === refs.avatarOverlay) {
            avatarViewerOpen = false;
            renderAvatarOverlay();
            return;
        }
        const avAct = event.target.closest('[data-av-act]')?.dataset.avAct;
        if (avAct === 'close') {
            avatarViewerOpen = false;
            renderAvatarOverlay();
        } else if (avAct === 'replace') {
            replaceCharAvatar();
        }
    });

    for (const btn of refs.tabs) {
        btn.addEventListener('click', () => {
            currentTab = btn.dataset.tab;
            renderBody();
        });
    }

    /* 主体区域事件委托 */
    refs.body.addEventListener('click', event => {
        const renameChatBtn = event.target.closest('[data-rename-chat]');
        if (renameChatBtn && currentIdx !== null) {
            event.stopPropagation();
            void renameSingleChat(renameChatBtn.dataset.renameChat);
            return;
        }

        const delChatBtn = event.target.closest('[data-del-chat]');
        if (delChatBtn && currentIdx !== null) {
            event.stopPropagation();
            void deleteSingleChat(delChatBtn.dataset.delChat);
            return;
        }

        const chatBtn = event.target.closest('[data-chat-file]');
        if (chatBtn && currentIdx !== null) {
            const idx = currentIdx;
            const fileName = chatBtn.dataset.chatFile;
            close();
            onOpenChat?.(idx, fileName);
            return;
        }

        const worldBtn = event.target.closest('[data-open-world]');
        if (worldBtn) {
            const name = worldBtn.dataset.openWorld;
            close();
            onOpenWorldInfo?.(name);
            return;
        }

        const rmAux = event.target.closest('[data-rm-aux]');
        if (rmAux) {
            const ch = getChar();
            if (ch) {
                const next = getAuxWorlds(ch).filter(w => w !== rmAux.dataset.rmAux);
                void updateAuxWorldList(next);
            }
            return;
        }

        const togglePersona = event.target.closest('[data-toggle-persona]');
        if (togglePersona) {
            void togglePersonaConnection(togglePersona.dataset.togglePersona);
            return;
        }

        const usePersona = event.target.closest('[data-use-persona]');
        if (usePersona) {
            void applyPersonaNow(usePersona.dataset.usePersona);
            return;
        }

        const altBtn = event.target.closest('[data-alt-act]');
        if (altBtn) {
            const ch = getChar();
            if (!ch) return;
            const actType = altBtn.dataset.altAct;
            const cur = [...getField(ch).greetings];
            const i = Number(altBtn.dataset.altIdx);
            if (actType === 'add') {
                cur.push('');
                queueCharacterFieldEdit('alternate_greetings', cur, { immediate: true });
                renderBody();
                const areas = refs.body.querySelectorAll('[data-alt-greeting-idx]');
                areas[areas.length - 1]?.focus();
                return;
            }
            if (!Number.isInteger(i) || i < 0 || i >= cur.length) return;
            if (actType === 'delete') {
                cur.splice(i, 1);
            } else if (actType === 'up' && i > 0) {
                [cur[i - 1], cur[i]] = [cur[i], cur[i - 1]];
            } else if (actType === 'down' && i < cur.length - 1) {
                [cur[i], cur[i + 1]] = [cur[i + 1], cur[i]];
            }
            queueCharacterFieldEdit('alternate_greetings', cur, { immediate: true });
            renderBody();
            return;
        }

        const act = event.target.closest('[data-act]')?.dataset.act;
        if (act === 'recalc-stats' && currentIdx !== null) {
            const ch = getChar();
            if (ch) void triggerStatsCompute(ch);
        } else if (act === 'open-timeline' && currentIdx !== null) {
            const idx = currentIdx;
            void flushPendingSave().then(() => {
                close();
                onOpenTimeline?.(idx);
            });
        } else if (act === 'new-chat' && currentIdx !== null) {
            const idx = currentIdx;
            void flushPendingSave().then(() => {
                close();
                onNewChat?.(idx);
            });
        } else if (act === 'new-primary-world') {
            void createAndBindPrimaryWorld();
        } else if (act === 'import-embed-lore') {
            void importEmbeddedLore();
        } else if (act === 'enter-for-chat-world' && currentIdx !== null) {
            const idx = currentIdx;
            void flushPendingSave().then(() => {
                close();
                onOpenChat?.(idx, null);
            });
        } else if (act === 'convert-to-persona') {
            void convertToPersona();
        }
    });

    /* 可编辑表单输入防抖自动保存（概览 / 主与备选开场白 / 示例 / 作者注释与深度注释） */
    refs.body.addEventListener('input', event => {
        const target = event.target;
        if (!(target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement)) return;
        if (target.dataset.editField) {
            queueCharacterFieldEdit(target.dataset.editField, target.value);
            return;
        }
        if (target.dataset.altGreetingIdx !== undefined) {
            const ch = getChar();
            const i = Number(target.dataset.altGreetingIdx);
            if (!ch || !Number.isInteger(i) || i < 0) return;
            const cur = [...getField(ch).greetings];
            cur[i] = target.value;
            const lenEl = target.closest('.st-d-alt-card')?.querySelector('.st-d-alt-len');
            if (lenEl) lenEl.textContent = `${target.value.length} 字`;
            queueCharacterFieldEdit('alternate_greetings', cur);
            return;
        }
        if (target.dataset.editDp === 'prompt') {
            queueCharacterFieldEdit('depth_prompt', { prompt: target.value });
        } else if (target.dataset.editDp === 'depth') {
            const n = Number(target.value);
            if (Number.isFinite(n) && n >= 0) {
                queueCharacterFieldEdit('depth_prompt', { depth: Math.round(n) });
            }
        }
    });

    refs.body.addEventListener('keydown', event => {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        if (event.target.closest('button, input, select, textarea, a')) return;
        const chatBtn = event.target.closest('[data-chat-file]');
        if (chatBtn && currentIdx !== null) {
            event.preventDefault();
            const idx = currentIdx;
            const fileName = chatBtn.dataset.chatFile;
            close();
            onOpenChat?.(idx, fileName);
        }
    });

    /* 下拉框绑定（主世界书 / 附加世界书 / 当前聊天世界书 / 深度注释 Role） */
    refs.body.addEventListener('change', event => {
        const dpRole = event.target.closest('[data-edit-dp="role"]');
        if (dpRole instanceof HTMLSelectElement) {
            queueCharacterFieldEdit('depth_prompt', { role: dpRole.value }, { immediate: true });
            return;
        }
        const sel = event.target.closest('[data-bind]');
        if (!sel) return;
        const kind = sel.dataset.bind;
        if (kind === 'primary-world') {
            void setPrimaryWorld(sel.value);
        } else if (kind === 'add-aux-world') {
            const val = sel.value;
            const ch = getChar();
            if (val && ch) {
                const cur = getAuxWorlds(ch);
                if (!cur.includes(val)) void updateAuxWorldList([...cur, val]);
            }
        } else if (kind === 'chat-world') {
            void setChatWorld(sel.value);
        }
    });
}

export function unmount() {
    root?.remove();
    root = null;
    syncModalOpenClass();
    refs = null;
    currentIdx = null;
    deletingChatFile = null;
    renamingChatFile = null;
    cachedChats = [];
}
