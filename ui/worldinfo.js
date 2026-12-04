/**
 * 现代三栏世界书浏览与编辑器（World Info Studio v2.1）
 *
 * 特性：
 *   - 书目列 & 条目列均可直接拖动分隔柄调宽，宽度持久化记忆。
 *   - 支持酒馆原生全套排序（优先级 / 顺序 / 标题 A-Z / 长度 / 深度 / UID / 概率）
 *     与按「角色定义前 / 角色定义后 / 深度 N · 系统|用户|角色 / 作者注释 / 示例消息」分类分组。
 *   - 右侧编辑区：配置卡片置顶，下方为自动伸缩正文区——超长自动折叠，点击「展开全文」后无限高度自然延伸，告别小框内滚动！
 *   - 右上角提供清晰独立的「关闭」按钮（阅读页弹窗绝不误触删除），删除条目与世界书均需二次确认。
 */

import { esc, getCtx } from '../shelf/util.js';
import { getPrefs, setPref } from '../shelf/prefs.js';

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

const SORT_OPTIONS = [
    { id: 'priority', label: '按注入优先级' },
    { id: 'order_asc', label: '按顺序 ↗' },
    { id: 'order_desc', label: '按顺序 ↘' },
    { id: 'title_asc', label: '按标题 A→Z' },
    { id: 'title_desc', label: '按标题 Z→A' },
    { id: 'length_desc', label: '按长度 ↘' },
    { id: 'length_asc', label: '按长度 ↗' },
    { id: 'depth_asc', label: '按深度 ↗' },
    { id: 'depth_desc', label: '按深度 ↘' },
    { id: 'uid_asc', label: '按 UID ↗' },
    { id: 'prob_desc', label: '按概率 ↘' },
];

const POS_FILTERS = [
    { id: 'all', label: '全部分类' },
    { id: 'pos_0', label: '角色定义前' },
    { id: 'pos_1', label: '角色定义后' },
    { id: 'depth_0', label: '深度 0 (@D0)' },
    { id: 'pos_4', label: '@D 全部深度' },
    { id: 'an', label: '作者注释前/后' },
    { id: 'em', label: '示例消息前/后' },
];

const COLLAPSE_HEIGHT_PX = 360;

let wiModCache = null;

async function getWiMod() {
    if (!wiModCache) wiModCache = await import('/scripts/world-info.js');
    return wiModCache;
}

const state = {
    host: null,
    els: null,
    books: [],
    globalActive: new Set(),
    bookQuery: '',
    selectedBook: '',
    bookData: null,
    loadingBook: false,
    entryQuery: '',
    entryFilter: 'all', // all | enabled | constant | keyword | disabled
    posFilter: 'all',
    collapsedGroups: new Set(),
    selectedUid: null,
    contentExpanded: false,
    saveStatus: 'saved',
    saveTimer: 0,
    editorResizeObserver: null,
    onOpenLegacy: null,
    onClose: null,
    onOpenBatchImport: null,
    onOpenCharDetail: null,
};

function log(...args) {
    console.log('%c[BetterTavern UI / 世界书]', 'color:#4f8cff', ...args);
}

/* ------------------------------------------------------------------ */
/* 分类、分组与排序（对齐酒馆原生排序规则）                              */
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
    if (pos === 4) return `@D${Number(entry?.depth ?? 4)}·${roleShort(entry?.role)}`;
    return POSITIONS.find(p => p.value === pos)?.short ?? '定义前';
}

function entryGroupInfo(entry) {
    const pos = Number(entry?.position ?? 0);
    if (pos === 0) return { key: 'pos_0', label: '角色定义前', rank: 10 };
    if (pos === 1) return { key: 'pos_1', label: '角色定义后', rank: 20 };
    if (pos === 5) return { key: 'pos_5', label: '示例消息前', rank: 30 };
    if (pos === 6) return { key: 'pos_6', label: '示例消息后', rank: 35 };
    if (pos === 2) return { key: 'pos_2', label: '作者注释前', rank: 40 };
    if (pos === 3) return { key: 'pos_3', label: '作者注释后', rank: 45 };
    if (pos === 4) {
        const d = Number(entry?.depth ?? 4);
        const r = Number(entry?.role ?? 0);
        return {
            key: `d_${d}_r_${r}`,
            label: `深度 ${d} · ${roleShort(r)}`,
            rank: 100 + d * 10 + r,
        };
    }
    if (pos === 7) return { key: 'pos_7', label: 'Outlet 出口', rank: 900 };
    return { key: `pos_${pos}`, label: `位置 ${pos}`, rank: 950 };
}

function matchesPosFilter(entry, filterId) {
    if (!filterId || filterId === 'all') return true;
    const pos = Number(entry?.position ?? 0);
    if (filterId === 'pos_0') return pos === 0;
    if (filterId === 'pos_1') return pos === 1;
    if (filterId === 'pos_4') return pos === 4;
    if (filterId === 'depth_0') return pos === 4 && Number(entry?.depth ?? 4) === 0;
    if (filterId === 'an') return pos === 2 || pos === 3;
    if (filterId === 'em') return pos === 5 || pos === 6;
    return true;
}

function sortEntries(entries, sortId) {
    const arr = [...entries];
    const byOrderAsc = (a, b) => (Number(a.order) || 0) - (Number(b.order) || 0);
    const byTitleAsc = (a, b) => entryDisplayName(a).localeCompare(entryDisplayName(b), 'zh');
    const byUidAsc = (a, b) => (Number(a.uid) || 0) - (Number(b.uid) || 0);
    const byLen = (a, b) => String(a.content ?? '').length - String(b.content ?? '').length;
    const byDepth = (a, b) => (Number(a.depth) || 0) - (Number(b.depth) || 0);

    switch (sortId) {
        case 'order_asc':
            arr.sort((a, b) => byOrderAsc(a, b) || byUidAsc(a, b));
            break;
        case 'order_desc':
            arr.sort((a, b) => -byOrderAsc(a, b) || byUidAsc(a, b));
            break;
        case 'title_asc':
            arr.sort((a, b) => byTitleAsc(a, b) || byUidAsc(a, b));
            break;
        case 'title_desc':
            arr.sort((a, b) => -byTitleAsc(a, b) || byUidAsc(a, b));
            break;
        case 'length_desc':
            arr.sort((a, b) => -byLen(a, b) || byTitleAsc(a, b));
            break;
        case 'length_asc':
            arr.sort((a, b) => byLen(a, b) || byTitleAsc(a, b));
            break;
        case 'depth_asc':
            arr.sort((a, b) => byDepth(a, b) || byOrderAsc(a, b));
            break;
        case 'depth_desc':
            arr.sort((a, b) => -byDepth(a, b) || byOrderAsc(a, b));
            break;
        case 'uid_asc':
            arr.sort(byUidAsc);
            break;
        case 'prob_desc':
            arr.sort((a, b) => (Number(b.probability ?? 100) - Number(a.probability ?? 100)) || byOrderAsc(a, b));
            break;
        case 'priority':
        default:
            arr.sort(
                (a, b) =>
                    Number(Boolean(a.disable)) - Number(Boolean(b.disable)) ||
                    entryGroupInfo(a).rank - entryGroupInfo(b).rank ||
                    -byOrderAsc(a, b) ||
                    byUidAsc(a, b),
            );
            break;
    }
    return arr;
}

function getEntriesArray() {
    const raw = state.bookData?.entries;
    if (!raw || typeof raw !== 'object') return [];
    return Object.values(raw);
}

function getBoundCharsMap() {
    const map = new Map();
    const chars = getCtx()?.characters ?? [];
    for (let i = 0; i < chars.length; i++) {
        const w = chars[i]?.data?.extensions?.world;
        if (!w) continue;
        if (!map.has(w)) map.set(w, []);
        map.get(w).push({ idx: i, name: chars[i].name ?? '未命名' });
    }
    return map;
}

function parseKeywords(str) {
    return String(str ?? '')
        .split(/[,，\n]+/)
        .map(s => s.trim())
        .filter(Boolean);
}

function approxTokens(text) {
    const s = String(text ?? '');
    if (!s) return 0;
    let cjk = 0;
    for (const ch of s) {
        if (ch.charCodeAt(0) > 127) cjk += 1;
    }
    const ascii = s.length - cjk;
    return Math.ceil(cjk * 1.15 + ascii / 3.8);
}

/* ------------------------------------------------------------------ */
/* 数据加载与同步保存                                                   */
/* ------------------------------------------------------------------ */

async function syncBookList() {
    try {
        const mod = await getWiMod();
        state.books = Array.isArray(mod.world_names) ? [...mod.world_names] : [];
        state.globalActive = new Set(Array.isArray(mod.selected_world_info) ? mod.selected_world_info : []);
    } catch {
        state.books = [...(getCtx()?.getWorldInfoNames?.() ?? [])];
        state.globalActive = new Set();
    }
}

async function selectBook(name) {
    if (state.saveTimer) await flushSave();
    state.selectedBook = name || '';
    state.bookData = null;
    state.selectedUid = null;
    state.contentExpanded = false;
    state.entryQuery = '';
    state.entryFilter = 'all';
    state.posFilter = 'all';
    state.saveStatus = 'saved';
    if (state.els?.entrySearch) state.els.entrySearch.value = '';
    if (state.els?.posSelect) state.els.posSelect.value = 'all';

    renderBooks();
    if (!state.selectedBook) {
        renderEntries();
        renderEditor();
        return;
    }

    state.loadingBook = true;
    renderEntries();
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
        renderEntries();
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

    state.saveStatus = 'saving';
    updateSaveIndicator();
    try {
        const mod = await getWiMod();
        await mod.saveWorldInfo(state.selectedBook, structuredClone(state.bookData), true);
        state.saveStatus = 'saved';
    } catch (err) {
        log('保存世界书失败:', err);
        state.saveStatus = 'error';
    }
    updateSaveIndicator();
}

function updateSaveIndicator() {
    const el = state.els?.editor?.querySelector('.st-wi-save-status');
    if (!el) return;
    if (state.saveStatus === 'saving') el.textContent = '保存中…';
    else if (state.saveStatus === 'dirty') el.textContent = '未保存';
    else if (state.saveStatus === 'error') el.textContent = '保存失败';
    else el.textContent = '已同步';
    el.dataset.state = state.saveStatus;
}

/* ------------------------------------------------------------------ */
/* 世界书与条目 CRUD（删除一律要求二次确认，防止误删！）                  */
/* ------------------------------------------------------------------ */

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

function toggleGlobalBook(bookName) {
    let select = document.getElementById('world_info');
    let hydratedTemp = false;
    const wiPanel = document.getElementById('WorldInfo');
    const slotId = wiPanel?.dataset?.ttRuntimeSlotId;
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

    if (select instanceof HTMLSelectElement) {
        for (const opt of select.options) {
            if (opt.text === bookName || opt.value === bookName) {
                opt.selected = !opt.selected;
            }
        }
        select.dispatchEvent(new Event('change', { bubbles: true }));
        window.jQuery?.(select).trigger('change');
    }

    if (hydratedTemp && runtimeMgr && slotId && !wiPanel?.classList.contains('openDrawer')) {
        try {
            runtimeMgr.setVisible?.(slotId, false);
        } catch {
            /* 忽略 */
        }
    }

    if (state.globalActive.has(bookName)) state.globalActive.delete(bookName);
    else state.globalActive.add(bookName);
    renderBooks();
}

async function createNewBook() {
    const ctx = getCtx();
    let name = '';
    if (typeof ctx?.callGenericPopup === 'function' && ctx.POPUP_TYPE) {
        const res = await ctx.callGenericPopup('输入新世界书名称：', ctx.POPUP_TYPE.INPUT, '', {
            okButton: '创建',
            cancelButton: '取消',
        });
        name = typeof res === 'string' ? res.trim() : '';
    } else {
        name = String(window.prompt('输入新世界书名称：') ?? '').trim();
    }
    if (!name) return;

    try {
        const mod = await getWiMod();
        const ok = await mod.createNewWorldInfo(name, { interactive: false });
        if (ok !== false) {
            await mod.updateWorldInfoList?.();
            await syncBookList();
            await selectBook(name);
        }
    } catch (err) {
        log('新建世界书失败:', err);
    }
}

function exportCurrentBook() {
    if (!state.selectedBook || !state.bookData) return;
    const blob = new Blob([JSON.stringify(state.bookData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${state.selectedBook}.json`;
    a.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

async function deleteCurrentBook() {
    if (!state.selectedBook) return;
    const target = state.selectedBook;
    if (!(await askConfirm(`确定永久删除世界书「${target}」？此操作不可撤销。`, '确认删除'))) return;

    try {
        const mod = await getWiMod();
        await mod.deleteWorldInfo(target);
        await mod.updateWorldInfoList?.();
        await syncBookList();
        await selectBook(state.books[0] || '');
    } catch (err) {
        log('删除世界书失败:', err);
    }
}

async function createEntry() {
    if (!state.selectedBook || !state.bookData) return;
    const mod = await getWiMod();
    const entry = mod.createWorldInfoEntry(state.selectedBook, state.bookData);
    if (!entry) return;
    entry.comment = '新条目';
    state.selectedUid = entry.uid;
    state.contentExpanded = true;
    renderEntries();
    renderEditor();
    await flushSave();
    state.els?.editor?.querySelector('.st-wi-title-in')?.focus();
}

async function duplicateSelectedEntry() {
    if (!state.selectedBook || !state.bookData || state.selectedUid === null) return;
    const mod = await getWiMod();
    const copy = mod.duplicateWorldInfoEntry(state.bookData, state.selectedUid);
    if (copy) {
        state.selectedUid = copy.uid;
        state.contentExpanded = false;
        renderEntries();
        renderEditor();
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
    const remaining = sortEntries(getEntriesArray(), getPrefs().wiSort);
    state.selectedUid = remaining[0]?.uid ?? null;
    state.contentExpanded = false;
    renderEntries();
    renderEditor();
    await flushSave();
}

/* ------------------------------------------------------------------ */
/* 自动伸缩正文框（折叠时截断 360px，展开后无限自然高度无内滚动条！）     */
/* ------------------------------------------------------------------ */

function syncContentBoxHeight() {
    const scrollEl = state.els?.editor?.querySelector('.st-wi-ed-scroll');
    const wrap = state.els?.editor?.querySelector('.st-wi-content-wrap');
    const ta = state.els?.editor?.querySelector('.st-wi-textarea');
    const bar = state.els?.editor?.querySelector('.st-wi-expand-bar');
    const collapseBtn = state.els?.editor?.querySelector('[data-act="toggle-expand"]');
    if (!wrap || !ta) return;

    const prevScroll = scrollEl?.scrollTop ?? 0;
    const supportsFieldSizing = typeof CSS !== 'undefined' && typeof CSS.supports === 'function' && CSS.supports('field-sizing', 'content');

    // 先解除折叠态，确保测到的是完整文本真实自然高度
    wrap.classList.remove('is-collapsed');
    const cs = getComputedStyle(ta);
    const borderY = (parseFloat(cs.borderTopWidth) || 0) + (parseFloat(cs.borderBottomWidth) || 0);

    let naturalH;
    if (supportsFieldSizing) {
        // 原生 field-sizing: content 由布局引擎自动贴合换行后完整高度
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
        // 兜底二次校准：防止滚动条出现导致换行增高或特殊内核下 field-sizing 少算末尾几行
        const extraOverflow = ta.scrollHeight - ta.clientHeight;
        if (extraOverflow > 2) {
            ta.style.height = `${Math.ceil(ta.scrollHeight + borderY + 16)}px`;
        }
    } else {
        ta.style.height = `${naturalH}px`;
        // 二次校准：设为展开高度后外层滚动条出现会使 textarea 变窄、折行变多，必须再补齐高度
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
}

/* ------------------------------------------------------------------ */
/* 三栏渲染                                                            */
/* ------------------------------------------------------------------ */

function renderBooks() {
    const els = state.els;
    if (!els) return;

    const boundMap = getBoundCharsMap();
    const q = state.bookQuery.trim().toLowerCase();
    const visible = q ? state.books.filter(n => n.toLowerCase().includes(q)) : state.books;

    els.bookCount.textContent = `${state.books.length} 本`;

    if (visible.length === 0) {
        els.bookList.innerHTML = `<div class="st-wi-empty-sm">${state.books.length === 0 ? '暂无世界书，点击上方「新建」或「导入」' : '没有匹配的书名'}</div>`;
        return;
    }

    els.bookList.innerHTML = visible
        .map(name => {
            const active = name === state.selectedBook;
            const isGlobal = state.globalActive.has(name);
            const boundCount = boundMap.get(name)?.length ?? 0;
            return `
                <div class="st-wi-book${active ? ' is-active' : ''}" data-book="${esc(name)}">
                    <button type="button" class="st-wi-gdot${isGlobal ? ' is-on' : ''}" data-act="toggle-global" data-book="${esc(name)}" title="${isGlobal ? '已全局启用（点击取消）' : '未全局启用（点击全局启用）'}">
                        <span></span>
                    </button>
                    <span class="st-wi-book-name" title="${esc(name)}">${esc(name)}</span>
                    ${boundCount > 0 ? `<span class="st-wi-book-bind" title="已绑定 ${boundCount} 张角色卡"><i class="fa-solid fa-link"></i>${boundCount}</span>` : ''}
                </div>`;
        })
        .join('');
}

function entryCardHtml(entry) {
    const uid = entry.uid;
    const active = uid === state.selectedUid;
    const lampClass = entry.disable ? 'is-off' : entry.constant ? 'is-blue' : 'is-green';
    const keys = (entry.key ?? []).filter(Boolean).slice(0, 3);
    const len = String(entry.content ?? '').length;

    return `
        <div class="st-wi-eitem${active ? ' is-active' : ''}${entry.disable ? ' is-disabled' : ''}" data-uid="${uid}">
            <div class="st-wi-eitem-top">
                <span class="st-wi-lamp ${lampClass}" title="${entry.disable ? '已禁用' : entry.constant ? '蓝灯常驻' : '绿灯关键词触发'}"></span>
                <span class="st-wi-ename">${esc(entryDisplayName(entry))}</span>
                <span class="st-wi-eorder" title="顺序 #${Number(entry.order ?? 100)}">#${Number(entry.order ?? 100)}</span>
                <label class="st-wi-switch" title="${entry.disable ? '点击启用' : '点击禁用'}">
                    <input type="checkbox" data-act="toggle-entry" data-uid="${uid}"${entry.disable ? '' : ' checked'}>
                    <span></span>
                </label>
            </div>
            <div class="st-wi-eitem-sub">
                <span class="st-wi-epos">${esc(posShortLabel(entry))}</span>
                <span class="st-wi-elen">${len}字</span>
                ${keys.length > 0 ? `<span class="st-wi-ekey-inline">${esc(keys.join(' · '))}</span>` : ''}
            </div>
        </div>`;
}

function renderEntries() {
    const els = state.els;
    if (!els) return;

    const prefs = getPrefs();
    const boundChars = state.selectedBook ? getBoundCharsMap().get(state.selectedBook) ?? [] : [];
    els.curBookTitle.textContent = state.selectedBook || '未选择世界书';
    els.bookActions.hidden = !state.selectedBook;
    els.sortSelect.value = prefs.wiSort;
    els.groupToggle.classList.toggle('is-active', !!prefs.wiGroupByPos);

    if (boundChars.length > 0) {
        els.boundBar.hidden = false;
        els.boundBar.innerHTML =
            `<span class="st-wi-bound-lab">关联角色：</span>` +
            boundChars
                .map(c => `<button type="button" class="st-wi-bound-chip" data-char-idx="${c.idx}">${esc(c.name)}</button>`)
                .join('');
    } else {
        els.boundBar.hidden = true;
        els.boundBar.innerHTML = '';
    }

    for (const btn of els.filterBtns) {
        btn.classList.toggle('is-active', btn.dataset.ef === state.entryFilter);
    }

    if (!state.selectedBook) {
        els.entryCount.textContent = '';
        els.entryList.innerHTML = `<div class="st-wi-empty-sm">在左侧选择一本世界书</div>`;
        return;
    }

    if (state.loadingBook) {
        els.entryCount.textContent = '';
        els.entryList.innerHTML = `<div class="st-wi-empty-sm"><i class="fa-solid fa-spinner fa-spin"></i> 正在加载条目…</div>`;
        return;
    }

    const all = getEntriesArray();
    const q = state.entryQuery.trim().toLowerCase();

    const filtered = all.filter(e => {
        if (state.entryFilter === 'enabled' && e.disable) return false;
        if (state.entryFilter === 'disabled' && !e.disable) return false;
        if (state.entryFilter === 'constant' && (e.disable || !e.constant)) return false;
        if (state.entryFilter === 'keyword' && (e.disable || e.constant)) return false;
        if (!matchesPosFilter(e, state.posFilter)) return false;
        if (q) {
            const hay = [e.comment, ...(e.key ?? []), ...(e.keysecondary ?? []), e.content]
                .filter(Boolean)
                .join('\n')
                .toLowerCase();
            if (!hay.includes(q)) return false;
        }
        return true;
    });

    const sorted = sortEntries(filtered, prefs.wiSort);
    els.entryCount.textContent = `${sorted.length} / ${all.length} 条`;

    if (sorted.length === 0) {
        els.entryList.innerHTML = `<div class="st-wi-empty-sm">${all.length === 0 ? '这本世界书还是空的，点上方「+ 新增」创建条目' : '没有符合当前筛选条件的条目'}</div>`;
        return;
    }

    if (!prefs.wiGroupByPos) {
        els.entryList.innerHTML = sorted.map(entryCardHtml).join('');
        return;
    }

    // 按注入位置与深度+角色分类分组（角色定义前、角色定义后、深度 0 · 系统 等）
    const groupMap = new Map();
    for (const entry of sorted) {
        const g = entryGroupInfo(entry);
        if (!groupMap.has(g.key)) groupMap.set(g.key, { ...g, items: [] });
        groupMap.get(g.key).items.push(entry);
    }
    const groups = [...groupMap.values()].sort((a, b) => a.rank - b.rank);

    els.entryList.innerHTML = groups
        .map(g => {
            const collapsed = state.collapsedGroups.has(g.key);
            return `
                <div class="st-wi-group${collapsed ? ' is-collapsed' : ''}">
                    <button type="button" class="st-wi-group-head" data-group-key="${esc(g.key)}">
                        <i class="fa-solid fa-chevron-down"></i>
                        <span class="st-wi-group-name">${esc(g.label)}</span>
                        <span class="st-wi-group-cnt">${g.items.length}</span>
                    </button>
                    <div class="st-wi-group-body">
                        ${g.items.map(entryCardHtml).join('')}
                    </div>
                </div>`;
        })
        .join('');
}

function renderEditor() {
    const host = state.els?.editor;
    if (!host) return;

    const closeBtnHtml = `
        <span class="st-wi-ed-div" aria-hidden="true"></span>
        <button type="button" class="st-btn st-btn-ghost st-wi-close-btn" data-act="close-studio" title="退出世界书">
            <i class="fa-solid fa-xmark"></i><span>关闭</span>
        </button>`;

    if (!state.selectedBook) {
        host.innerHTML = `
            <div class="st-wi-ed-top st-wi-ed-top--empty">
                <span class="st-wi-empty-head">世界书编辑器</span>
                <div class="st-wi-ed-ops">${closeBtnHtml}</div>
            </div>
            <div class="st-wi-placeholder"><i class="fa-solid fa-book-atlas"></i><p>在左侧选择一本世界书即可开始浏览与编辑</p></div>`;
        return;
    }

    const entry = state.selectedUid !== null ? state.bookData?.entries?.[state.selectedUid] : null;
    if (!entry) {
        host.innerHTML = `
            <div class="st-wi-ed-top st-wi-ed-top--empty">
                <span class="st-wi-empty-head">${esc(state.selectedBook)}</span>
                <div class="st-wi-ed-ops">${closeBtnHtml}</div>
            </div>
            <div class="st-wi-placeholder"><i class="fa-regular fa-file-lines"></i><p>选择中栏条目，或点击「+ 新增」创建设定条目</p></div>`;
        return;
    }

    const mode = entry.disable ? 'disabled' : entry.constant ? 'constant' : 'keyword';
    const pos = Number(entry.position ?? 0);
    const contentText = String(entry.content ?? '');

    host.innerHTML = `
        <div class="st-wi-ed-top">
            <input type="text" class="st-wi-title-in" data-field="comment" value="${esc(entry.comment ?? '')}" placeholder="条目名称 / 备注…">
            <div class="st-seg st-wi-mode-seg">
                <button type="button" data-mode="keyword"${mode === 'keyword' ? ' class="is-active"' : ''}><i class="st-wi-lamp is-green"></i>关键词</button>
                <button type="button" data-mode="constant"${mode === 'constant' ? ' class="is-active"' : ''}><i class="st-wi-lamp is-blue"></i>常驻</button>
                <button type="button" data-mode="disabled"${mode === 'disabled' ? ' class="is-active"' : ''}><i class="st-wi-lamp is-off"></i>禁用</button>
            </div>
            <div class="st-wi-ed-ops">
                <span class="st-wi-save-status" data-state="${state.saveStatus}">自动保存</span>
                <button type="button" class="st-icon-btn" data-act="dup-entry" title="复制条目"><i class="fa-regular fa-copy"></i></button>
                <button type="button" class="st-icon-btn st-wi-del-btn" data-act="del-entry" title="删除此条目（需确认）"><i class="fa-regular fa-trash-can"></i></button>
                ${closeBtnHtml}
            </div>
        </div>

        <div class="st-wi-ed-scroll">
            <!-- 顶部：全部结构化配置卡（先配置，再写作） -->
            <div class="st-wi-card st-wi-cfg-card">
                <div class="st-wi-grid-2">
                    <label class="st-wi-field">
                        <span>主关键词（逗号分隔）</span>
                        <input type="text" data-field="key" value="${esc((entry.key ?? []).join(', '))}" placeholder="例如：克鲁克森林, 艾尔哈特, 魔法">
                    </label>
                    <div class="st-wi-field">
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
                        <span>插入位置</span>
                        <select data-field="position">
                            ${POSITIONS.map(p => `<option value="${p.value}"${pos === p.value ? ' selected' : ''}>${p.label}</option>`).join('')}
                        </select>
                    </label>
                    <label class="st-wi-field">
                        <span>顺序 (Order)</span>
                        <input type="number" data-field="order" value="${Number(entry.order ?? 100)}">
                    </label>
                    <label class="st-wi-field${pos === 4 ? '' : ' is-dim'}">
                        <span>深度 (@D)</span>
                        <input type="number" min="0" data-field="depth" value="${Number(entry.depth ?? 4)}"${pos === 4 ? '' : ' disabled'}>
                    </label>
                    <label class="st-wi-field${pos === 4 ? '' : ' is-dim'}">
                        <span>注入角色</span>
                        <select data-field="role"${pos === 4 ? '' : ' disabled'}>
                            ${ROLES.map(r => `<option value="${r.value}"${Number(entry.role ?? 0) === r.value ? ' selected' : ''}>${r.short}</option>`).join('')}
                        </select>
                    </label>
                    <label class="st-wi-field">
                        <span>概率 (%)</span>
                        <input type="number" min="0" max="100" data-field="probability" value="${Number(entry.probability ?? 100)}">
                    </label>
                </div>

                <details class="st-wi-adv">
                    <summary><i class="fa-solid fa-sliders"></i> 高级触发参数（分组 / 黏性 / 冷却 / 延迟 / 递归与匹配）</summary>
                    <div class="st-wi-adv-body">
                        <div class="st-wi-props-grid">
                            <label class="st-wi-field">
                                <span>分组 (Group)</span>
                                <input type="text" data-field="group" value="${esc(entry.group ?? '')}" placeholder="互斥分组名">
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
                            <label class="st-wi-field">
                                <span>扫描深度</span>
                                <input type="number" min="0" data-field="scanDepth" value="${entry.scanDepth ?? ''}" placeholder="跟随全局">
                            </label>
                        </div>
                        <div class="st-wi-flags">
                            <label class="st-wi-chk"><input type="checkbox" data-flag="useProbability"${entry.useProbability !== false ? ' checked' : ''}><span>启用概率</span></label>
                            <label class="st-wi-chk"><input type="checkbox" data-flag="excludeRecursion"${entry.excludeRecursion ? ' checked' : ''}><span>不可被递归触发</span></label>
                            <label class="st-wi-chk"><input type="checkbox" data-flag="preventRecursion"${entry.preventRecursion ? ' checked' : ''}><span>禁止触发递归</span></label>
                            <label class="st-wi-chk"><input type="checkbox" data-flag="caseSensitive"${entry.caseSensitive ? ' checked' : ''}><span>区分大小写</span></label>
                            <label class="st-wi-chk"><input type="checkbox" data-flag="matchWholeWords"${entry.matchWholeWords ? ' checked' : ''}><span>全词匹配</span></label>
                        </div>
                    </div>
                </details>
            </div>

            <!-- 下方：正文内容卡片（超长折叠，展开后无限自然长度！） -->
            <div class="st-wi-card st-wi-content-card">
                <div class="st-wi-content-head">
                    <span class="st-wi-content-title"><i class="fa-regular fa-file-lines"></i> 设定正文内容</span>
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

    requestAnimationFrame(() => syncContentBoxHeight());
}

/* ------------------------------------------------------------------ */
/* 侧栏拖拽调宽（书目列 & 条目列均可自由拖拽）                           */
/* ------------------------------------------------------------------ */

function bindColumnResizer(resizer, { cssVar, prefKey, min, max, getAnchorLeft }) {
    const apply = w => {
        const clamped = Math.max(min, Math.min(max, Math.round(w)));
        document.body.style.setProperty(cssVar, `${clamped}px`);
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

/* ------------------------------------------------------------------ */
/* 挂载与事件绑定                                                      */
/* ------------------------------------------------------------------ */

export async function mountWorldInfoView(host, { bookName = '', onOpenLegacy, onClose, onOpenBatchImport, onOpenCharDetail } = {}) {
    state.host = host;
    state.onOpenLegacy = onOpenLegacy ?? null;
    state.onClose = onClose ?? null;
    state.onOpenBatchImport = onOpenBatchImport ?? null;
    state.onOpenCharDetail = onOpenCharDetail ?? null;

    host.innerHTML = `
        <div class="st-wi-studio" data-mob-pane="books">
            <nav class="st-wi-mob-bar" aria-label="世界书手机视图切换">
                <button type="button" class="st-wi-mob-tab is-active" data-mob-pane="books">书目</button>
                <button type="button" class="st-wi-mob-tab" data-mob-pane="entries">条目</button>
                <button type="button" class="st-wi-mob-tab" data-mob-pane="editor">编辑</button>
                <button type="button" class="st-btn st-btn-ghost st-wi-mob-close" data-act="close-studio">
                    <i class="fa-solid fa-xmark"></i> 关闭
                </button>
            </nav>
            <aside class="st-wi-col-books">
                <div class="st-wi-col-head">
                    <div class="st-wi-col-title">
                        <span>世界书</span>
                        <span class="st-wi-count"></span>
                    </div>
                    <div class="st-wi-col-btns">
                        <button type="button" class="st-icon-btn" data-act="new-book" title="新建世界书"><i class="fa-solid fa-plus"></i></button>
                        <button type="button" class="st-icon-btn" data-act="import-book" title="导入世界书"><i class="fa-solid fa-file-arrow-up"></i></button>
                    </div>
                </div>
                <div class="st-wi-search-box">
                    <input type="search" class="st-wi-book-search" placeholder="搜索世界书名…" autocomplete="off">
                </div>
                <div class="st-wi-book-list"></div>
                <div class="st-wi-col-foot">
                    <button type="button" class="st-btn st-btn-ghost st-wi-legacy-btn" data-act="legacy-wi">
                        <i class="fa-solid fa-sliders"></i> 原生全局扫描设置
                    </button>
                </div>
                <div class="st-col-resizer st-wi-resizer-books" title="拖动调整书目列宽度" aria-hidden="true"><span></span></div>
            </aside>

            <section class="st-wi-col-entries">
                <div class="st-wi-col-head">
                    <div class="st-wi-cur-book">
                        <span class="st-wi-cur-book-title">世界书</span>
                        <span class="st-wi-entry-count"></span>
                    </div>
                    <div class="st-wi-book-actions" hidden>
                        <button type="button" class="st-btn st-btn-primary st-btn-xs" data-act="new-entry"><i class="fa-solid fa-plus"></i> 新增</button>
                        <button type="button" class="st-icon-btn" data-act="export-book" title="导出 JSON"><i class="fa-solid fa-download"></i></button>
                        <button type="button" class="st-icon-btn st-wi-del-btn" data-act="del-book" title="删除此世界书（需确认）"><i class="fa-regular fa-trash-can"></i></button>
                    </div>
                </div>
                <div class="st-wi-bound-bar" hidden></div>
                <div class="st-wi-entry-tools">
                    <input type="search" class="st-wi-entry-search" placeholder="搜索标题、关键词或正文…" autocomplete="off">
                    <div class="st-wi-sort-row">
                        <select class="st-wi-pos-sel" title="按注入位置/深度筛选">
                            ${POS_FILTERS.map(f => `<option value="${f.id}">${f.label}</option>`).join('')}
                        </select>
                        <select class="st-wi-sort-sel" title="条目排序方式">
                            ${SORT_OPTIONS.map(s => `<option value="${s.id}">${s.label}</option>`).join('')}
                        </select>
                        <button type="button" class="st-icon-btn st-wi-grp-btn" data-act="toggle-group" title="按位置与深度分类分组显示">
                            <i class="fa-solid fa-layer-group"></i>
                        </button>
                    </div>
                    <div class="st-wi-filters">
                        <button type="button" data-ef="all" class="is-active">全部</button>
                        <button type="button" data-ef="enabled">启用</button>
                        <button type="button" data-ef="constant">蓝灯</button>
                        <button type="button" data-ef="keyword">绿灯</button>
                        <button type="button" data-ef="disabled">禁用</button>
                    </div>
                </div>
                <div class="st-wi-entry-list"></div>
                <div class="st-col-resizer st-wi-resizer-entries" title="拖动调整条目列宽度" aria-hidden="true"><span></span></div>
            </section>

            <section class="st-wi-col-editor">
                <div class="st-wi-ed-wrap"></div>
            </section>
        </div>`;

    const studio = host.querySelector('.st-wi-studio');
    const booksCol = studio.querySelector('.st-wi-col-books');
    const entriesCol = studio.querySelector('.st-wi-col-entries');
    const mobTabs = [...studio.querySelectorAll('.st-wi-mob-tab')];

    const setMobPane = pane => {
        studio.dataset.mobPane = pane;
        for (const t of mobTabs) t.classList.toggle('is-active', t.dataset.mobPane === pane);
        if (pane === 'editor') {
            requestAnimationFrame(() => syncContentBoxHeight());
        }
    };

    state.els = {
        studio,
        setMobPane,
        bookCount: studio.querySelector('.st-wi-count'),
        bookSearch: studio.querySelector('.st-wi-book-search'),
        bookList: studio.querySelector('.st-wi-book-list'),
        curBookTitle: studio.querySelector('.st-wi-cur-book-title'),
        entryCount: studio.querySelector('.st-wi-entry-count'),
        bookActions: studio.querySelector('.st-wi-book-actions'),
        boundBar: studio.querySelector('.st-wi-bound-bar'),
        entrySearch: studio.querySelector('.st-wi-entry-search'),
        posSelect: studio.querySelector('.st-wi-pos-sel'),
        sortSelect: studio.querySelector('.st-wi-sort-sel'),
        groupToggle: studio.querySelector('.st-wi-grp-btn'),
        filterBtns: [...studio.querySelectorAll('[data-ef]')],
        entryList: studio.querySelector('.st-wi-entry-list'),
        editor: studio.querySelector('.st-wi-ed-wrap'),
    };

    bindColumnResizer(studio.querySelector('.st-wi-resizer-books'), {
        cssVar: '--st-wi-books-w',
        prefKey: 'wiBooksWidth',
        min: 164,
        max: 360,
        getAnchorLeft: () => booksCol.getBoundingClientRect().left,
    });

    bindColumnResizer(studio.querySelector('.st-wi-resizer-entries'), {
        cssVar: '--st-wi-entries-w',
        prefKey: 'wiEntriesWidth',
        min: 210,
        max: 460,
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

    state.els.bookSearch.addEventListener('input', () => {
        state.bookQuery = state.els.bookSearch.value;
        renderBooks();
    });

    state.els.entrySearch.addEventListener('input', () => {
        state.entryQuery = state.els.entrySearch.value;
        renderEntries();
    });

    state.els.posSelect.addEventListener('change', () => {
        state.posFilter = state.els.posSelect.value;
        renderEntries();
    });

    state.els.sortSelect.addEventListener('change', () => {
        setPref('wiSort', state.els.sortSelect.value);
        renderEntries();
    });

    studio.addEventListener('click', event => {
        const actEl = event.target.closest('[data-act]');
        if (actEl) {
            const act = actEl.dataset.act;
            if (act === 'toggle-global') {
                event.stopPropagation();
                toggleGlobalBook(actEl.dataset.book);
                return;
            }
            if (act === 'toggle-entry') return;
            if (act === 'close-studio') return void state.onClose?.();
            if (act === 'toggle-group') {
                setPref('wiGroupByPos', !getPrefs().wiGroupByPos);
                renderEntries();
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
            if (act === 'new-book') return void createNewBook();
            if (act === 'import-book') return void state.onOpenBatchImport?.();
            if (act === 'legacy-wi') return void state.onOpenLegacy?.();
            if (act === 'new-entry') return void createEntry();
            if (act === 'export-book') return exportCurrentBook();
            if (act === 'del-book') return void deleteCurrentBook();
            if (act === 'dup-entry') return void duplicateSelectedEntry();
            if (act === 'del-entry') return void deleteSelectedEntry();
        }

        const grpBtn = event.target.closest('[data-group-key]');
        if (grpBtn) {
            const k = grpBtn.dataset.groupKey;
            if (state.collapsedGroups.has(k)) state.collapsedGroups.delete(k);
            else state.collapsedGroups.add(k);
            renderEntries();
            return;
        }

        const mobTab = event.target.closest('.st-wi-mob-tab');
        if (mobTab) {
            state.els?.setMobPane?.(mobTab.dataset.mobPane);
            return;
        }

        const bookEl = event.target.closest('.st-wi-book');
        if (bookEl && !event.target.closest('[data-act="toggle-global"]')) {
            void selectBook(bookEl.dataset.book);
            state.els?.setMobPane?.('entries');
            return;
        }

        const charChip = event.target.closest('[data-char-idx]');
        if (charChip) {
            state.onOpenCharDetail?.(Number(charChip.dataset.charIdx));
            return;
        }

        const filterBtn = event.target.closest('[data-ef]');
        if (filterBtn) {
            state.entryFilter = filterBtn.dataset.ef;
            renderEntries();
            return;
        }

        const entryItem = event.target.closest('.st-wi-eitem');
        if (entryItem && !event.target.closest('.st-wi-switch')) {
            state.selectedUid = Number(entryItem.dataset.uid);
            state.contentExpanded = false;
            renderEntries();
            renderEditor();
            state.els?.setMobPane?.('editor');
            return;
        }

        const modeBtn = event.target.closest('[data-mode]');
        if (modeBtn && state.selectedUid !== null) {
            const entry = state.bookData?.entries?.[state.selectedUid];
            if (!entry) return;
            const m = modeBtn.dataset.mode;
            if (m === 'disabled') entry.disable = true;
            else if (m === 'constant') {
                entry.disable = false;
                entry.constant = true;
            } else {
                entry.disable = false;
                entry.constant = false;
            }
            renderEntries();
            renderEditor();
            scheduleSave();
        }
    });

    studio.addEventListener('change', event => {
        const target = event.target;
        if (!(target instanceof HTMLElement)) return;

        if (target.dataset.act === 'toggle-entry') {
            const uid = Number(target.dataset.uid);
            const entry = state.bookData?.entries?.[uid];
            if (!entry) return;
            entry.disable = !target.checked;
            renderEntries();
            if (uid === state.selectedUid) renderEditor();
            scheduleSave();
            return;
        }

        if (state.selectedUid === null) return;
        const entry = state.bookData?.entries?.[state.selectedUid];
        if (!entry) return;

        if (target.dataset.flag) {
            entry[target.dataset.flag] = Boolean(target.checked);
            scheduleSave();
            return;
        }

        const field = target.dataset.field;
        if (!field) return;

        if (field === 'position' || field === 'role' || field === 'selectiveLogic') {
            entry[field] = Number(target.value);
            if (field === 'position' || field === 'role') {
                renderEntries();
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

        if (field === 'comment' || field === 'content' || field === 'group') {
            entry[field] = target.value;
            if (field === 'comment') {
                const nameEl = state.els.entryList.querySelector(`.st-wi-eitem[data-uid="${state.selectedUid}"] .st-wi-ename`);
                if (nameEl) nameEl.textContent = entryDisplayName(entry);
            }
            if (field === 'content') {
                const statEl = state.els.editor.querySelector('.st-wi-content-stat');
                if (statEl) statEl.textContent = `${target.value.length} 字 · 约 ${approxTokens(target.value)} Tokens`;
                if (!state.contentExpanded) state.contentExpanded = true; // 正在打字编辑时自动保持无限展开
                syncContentBoxHeight();
            }
        } else if (field === 'key' || field === 'keysecondary') {
            entry[field] = parseKeywords(target.value);
            if (field === 'keysecondary') entry.selective = entry.keysecondary.length > 0;
        } else if (['order', 'depth', 'probability', 'sticky', 'cooldown', 'delay', 'scanDepth'].includes(field)) {
            const raw = target.value.trim();
            entry[field] = raw === '' ? null : Number(raw);
            if (field === 'order' || field === 'depth') renderEntries();
        }

        scheduleSave();
    });

    studio.addEventListener('keydown', event => {
        if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 's') {
            event.preventDefault();
            void flushSave();
        }
    });

    await syncBookList();
    const initial = bookName && state.books.includes(bookName) ? bookName : state.books[0] || '';
    await selectBook(initial);
    if (bookName && state.books.includes(bookName)) {
        state.els?.setMobPane?.('entries');
    }
}

export function unmountWorldInfoView() {
    if (state.saveTimer) {
        void flushSave();
    }
    state.editorResizeObserver?.disconnect();
    state.editorResizeObserver = null;
    state.host = null;
    state.els = null;
}
