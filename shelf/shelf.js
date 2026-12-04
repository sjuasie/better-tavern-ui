/**
 * 首页 · 角色卡书架
 *
 * 关键逻辑：
 *   1. 返回首页时调用酒馆原生 closeCurrentChat() 退回默认欢迎首页，
 *      从而让酒馆助手（JS-Slash-Runner）自动安全销毁角色沙箱脚本，杜绝后台残留。
 *   2. 支持角色卡多聊天记录/分支选择（悬停分支按钮或打开详情抽屉即选即进）。
 *   3. 卡面信息清晰分层：封面显示标题 + 真实标签；底部信息条显示最近时间 + 字数/游玩时长 + 可点击世界书直达。
 */

import { getPrefs, onPrefsChange, setPref } from './prefs.js';
import { esc, coverUrl, getCtx, isFav, isTauriTavern, relTime, getCharacterTags, collectShelfTags } from './util.js';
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
import * as detail from './detail.js';
import { setChromeMode, closeActiveWorkspace } from '../ui/chrome.js';

const SHELF_ID = 'st-shelf';
const TAG_MGR_ID = 'st-tag-manager';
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
    { id: 'play', label: '按游玩时长' },
    { id: 'words', label: '按聊天字数' },
];

const SKIN_CYCLE = [
    { id: 'theme', label: '跟随主题', icon: 'fa-solid fa-circle-half-stroke' },
    { id: 'light', label: '阅读器浅色', icon: 'fa-regular fa-sun' },
    { id: 'paper', label: '羊皮纸', icon: 'fa-solid fa-scroll' },
];

const state = {
    mounted: false,
    els: null,
    tagMgrEl: null,
    filter: 'all', // all | fav | recent | tag
    tag: null,
    query: '',
    sort: getPrefs().shelfSort || 'recent',
    randomRanks: new Map(),
    openMenu: null, // 'sort' | 'import' | 'width' | null
    enteringRead: false,
    draggingCharIdx: null,
    tagMgrOpen: false,
    tagMgrQuery: '',
    tagMgrSelected: new Set(),
    tagMgrColorId: null,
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

/** 退出当前角色对话，退回酒馆原生欢迎首页以销毁酒馆助手等角色沙箱脚本 */
async function exitToNativeWelcome({ alreadyCaptured = false } = {}) {
    const ctx = getCtx();
    if (!ctx) return;

    if (!alreadyCaptured) captureCurrentSession();

    const idx = currentCharIdx();
    const hasTempOrChat = Array.isArray(ctx.chat) && ctx.chat.length > 0;
    if (idx < 0 && !ctx.groupId && !hasTempOrChat) return;

    try {
        const mod = await import('/script.js');
        if (typeof mod.closeCurrentChat === 'function') {
            await mod.closeCurrentChat();
            return;
        }
    } catch (err) {
        log('调用 closeCurrentChat 失败，尝试兜底按钮:', err);
    }

    const fallbackBtn = document.getElementById('option_close_chat');
    if (fallbackBtn instanceof HTMLElement) fallbackBtn.click();
}

function getEffectiveCardWidth(prefs) {
    return window.innerWidth <= 768 ? prefs.cardWidthMobile : prefs.cardWidthDesktop;
}

function setMobileSideOpen(open) {
    state.els?.shelf?.classList.toggle('is-side-open', !!open);
}

/* ------------------------------------------------------------------ */
/* 过滤与排序                                                          */
/* ------------------------------------------------------------------ */

function matchesQuery(ch, q, tags) {
    if (!q) return true;
    const world = ch?.data?.extensions?.world ?? '';
    const creator = ch?.data?.creator ?? ch?.creator ?? '';
    const hay = [ch?.name, creator, world, ...tags.map(t => t.name)].filter(Boolean).join('\n').toLowerCase();
    return hay.includes(q);
}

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

function getRandomRank(avatar) {
    const key = String(avatar ?? '');
    if (!state.randomRanks.has(key)) {
        state.randomRanks.set(key, Math.random());
    }
    return state.randomRanks.get(key);
}

function getVisibleRows() {
    const ctx = getCtx();
    const list = getCharacters();
    const q = state.query.trim().toLowerCase();
    const rows = [];

    for (let idx = 0; idx < list.length; idx++) {
        const ch = list[idx];
        if (!ch) continue;
        const tags = getCharacterTags(ch, ctx);

        if (state.filter === 'fav' && !isFav(ch)) continue;
        if (state.filter === 'recent' && !(Number(ch.date_last_chat) > 0)) continue;
        if (state.filter === 'tag' && !tags.some(t => t.name === state.tag)) continue;
        if (!matchesQuery(ch, q, tags)) continue;

        rows.push({ ch, idx, tags, stats: getCharStats(ch.avatar) });
    }

    const byNameAsc = (a, b) => String(a.ch.name ?? '').localeCompare(String(b.ch.name ?? ''), 'zh');
    const byNameDesc = (a, b) => byNameAsc(b, a);
    const byRecent = (a, b) => (Number(b.ch.date_last_chat) || 0) - (Number(a.ch.date_last_chat) || 0);
    const byNewest = (a, b) => parseCreateTs(b.ch) - parseCreateTs(a.ch);
    const byOldest = (a, b) => parseCreateTs(a.ch) - parseCreateTs(b.ch);
    const byMostChats = (a, b) => (Number(b.ch.chat_size) || 0) - (Number(a.ch.chat_size) || 0);
    const byLeastChats = (a, b) => (Number(a.ch.chat_size) || 0) - (Number(b.ch.chat_size) || 0);
    const byMostTokens = (a, b) => (Number(b.ch.data_size) || 0) - (Number(a.ch.data_size) || 0);
    const byLeastTokens = (a, b) => (Number(a.ch.data_size) || 0) - (Number(b.ch.data_size) || 0);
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
            rows.sort((a, b) => Number(isFav(b.ch)) - Number(isFav(a.ch)) || byRecent(a, b) || byNameAsc(a, b));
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
            rows.sort((a, b) => getRandomRank(a.ch.avatar) - getRandomRank(b.ch.avatar));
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

    const skinId = getPrefs().skin;
    const meta = SKIN_CYCLE.find(s => s.id === skinId) ?? SKIN_CYCLE[0];
    els.skinBtn.title = `当前外观：${meta.label}（点击切换）`;
    els.skinBtn.innerHTML = `<i class="${meta.icon}"></i>`;
    els.searchClear.hidden = !state.query;
}

/* ------------------------------------------------------------------ */
/* 左侧书架分组列                                                      */
/* ------------------------------------------------------------------ */

function renderSidebar() {
    const els = state.els;
    if (!els) return;

    const ctx = getCtx();
    const list = getCharacters();
    const favCount = list.filter(isFav).length;
    const recentCount = list.filter(ch => Number(ch?.date_last_chat) > 0).length;
    const tagList = collectShelfTags(list, ctx);

    let html = `
        <div class="st-col-group">
            <button type="button" class="st-shelf-item${state.filter === 'all' ? ' is-active' : ''}" data-filter="all">
                <span class="st-shelf-item-name">角色卡</span>
                <span class="st-shelf-item-count">${list.length}</span>
            </button>
            <button type="button" class="st-shelf-item${state.filter === 'fav' ? ' is-active' : ''}" data-filter="fav" data-drop-fav="1">
                <i class="fa-solid fa-star st-shelf-item-ico is-star"></i>
                <span class="st-shelf-item-name">我的收藏</span>
                <span class="st-shelf-drop-badge">+ 收藏</span>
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
                <span class="st-col-label">标签分类</span>
                <span class="st-drag-tag-tip"><i class="fa-solid fa-tags"></i> 拖到此处打标</span>
            </div>`;

    if (tagList.length > 0) {
        html += `<div class="st-col-group">`;
        for (const tag of tagList) {
            const active = state.filter === 'tag' && state.tag === tag.name;
            html += `
                <div class="st-shelf-item st-shelf-tag-item${active ? ' is-active' : ''}" role="button" tabindex="0" data-tag="${esc(tag.name)}" data-tag-id="${esc(tag.id)}" data-drop-tag="${esc(tag.name)}" title="${esc(tag.name)}（可拖入角色卡快捷打标）">
                    <span class="st-tag-dot"${tag.color ? ` style="background:${esc(tag.color)}"` : ''}></span>
                    <span class="st-shelf-item-name">${esc(tag.name)}</span>
                    <span class="st-shelf-drop-badge">+ 添加</span>
                    <span class="st-shelf-item-count">${tag.count}</span>
                    <button type="button" class="st-tag-quick-del" data-quick-del-tag="${esc(tag.id)}" title="删除标签「${esc(tag.name)}」">
                        <i class="fa-solid fa-trash-can"></i>
                    </button>
                </div>`;
        }
        html += `</div>`;
    } else {
        html += `
            <button type="button" class="st-col-drop-empty" data-act="create-tag" data-drop-create-tag="1">
                <i class="fa-solid fa-plus"></i>
                <span>还没有标签，点击创建或把角色卡拖到这里新建标签</span>
            </button>`;
    }

    html += `</div>`;
    els.sideScroll.innerHTML = html;

    if (els.mobChips) {
        const chips = [
            `<button type="button" class="st-mchip${state.filter === 'all' ? ' is-active' : ''}" data-filter="all">全部 (${list.length})</button>`,
            `<button type="button" class="st-mchip${state.filter === 'fav' ? ' is-active' : ''}" data-filter="fav"><i class="fa-solid fa-star"></i> 收藏 (${favCount})</button>`,
            `<button type="button" class="st-mchip${state.filter === 'recent' ? ' is-active' : ''}" data-filter="recent">最近 (${recentCount})</button>`,
            ...tagList.slice(0, 12).map(
                tag =>
                    `<button type="button" class="st-mchip${state.filter === 'tag' && state.tag === tag.name ? ' is-active' : ''}" data-tag="${esc(tag.name)}">${
                        tag.color ? `<span class="st-tag-dot" style="background:${esc(tag.color)}"></span>` : ''
                    }${esc(tag.name)}</button>`,
            ),
        ];
        els.mobChips.innerHTML = chips.join('');
    }
}

/* ------------------------------------------------------------------ */
/* 主区渲染：重做后的封面墙 / 详情网格 / 列表                            */
/* ------------------------------------------------------------------ */

function coverCardHtml({ ch, idx, tags, stats }, lastAvatar, prefs) {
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

    return `
        <article class="st-book-card${isLast ? ' is-last' : ''}" data-idx="${idx}" draggable="true">
            <div class="st-book" role="button" tabindex="0" data-act="card" title="${esc(name)}">
                <span class="st-book-fallback">${esc(String(name).slice(0, 1))}</span>
                <img class="st-book-img" src="${esc(coverUrl(ch))}" alt="" loading="lazy" decoding="async" draggable="false">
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
                        : ''
                }
            </div>
        </article>`;
}

function detailCardHtml({ ch, idx, tags, stats }, lastAvatar) {
    const name = ch.name ?? '未命名';
    const creator = ch?.data?.creator ?? ch?.creator ?? '';
    const world = ch?.data?.extensions?.world ?? '';
    const recent = relTime(ch.date_last_chat) || '未开始阅读';
    const wordText = formatWordCount(stats?.totalChars);
    const playText = formatPlayTime(stats?.playSeconds);
    const statLine = [recent, wordText, playText].filter(Boolean).join(' · ');

    const tagChips = tags
        .slice(0, 3)
        .map(t => `<span class="st-chip">${esc(t.name)}</span>`)
        .join('');

    return `
        <div class="st-gcard${ch.avatar === lastAvatar ? ' is-current' : ''}" role="button" tabindex="0" data-idx="${idx}" data-act="card" draggable="true">
            <span class="st-gcard-thumb">
                <img class="st-book-img" src="${esc(coverUrl(ch))}" alt="" loading="lazy" decoding="async" draggable="false">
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

function listRowHtml({ ch, idx, tags, stats }, lastAvatar) {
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

    return `
        <div class="st-row${ch.avatar === lastAvatar ? ' is-current' : ''}" data-idx="${idx}" data-act="card" draggable="true">
            <span class="st-row-cover">
                <img class="st-book-img" src="${esc(coverUrl(ch))}" alt="" loading="lazy" decoding="async" draggable="false">
            </span>
            <span class="st-row-main">
                <span class="st-row-title">
                    <span class="st-row-name">${esc(name)}</span>
                    ${isFav(ch) ? '<i class="fa-solid fa-star st-inline-star"></i>' : ''}
                    ${tagChips}
                    ${
                        world
                            ? `<button type="button" class="st-row-world" data-act="open-world" data-world="${esc(world)}" title="打开世界书">
                                   <i class="fa-solid fa-book-atlas"></i> ${esc(world)}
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

function renderMain() {
    const els = state.els;
    if (!els) return;

    const prefs = getPrefs();
    const rows = getVisibleRows();
    const total = getCharacters().length;
    const lastAvatar = findResumeTarget()?.ch?.avatar ?? '';

    const titleMap = {
        all: '角色卡',
        fav: '我的收藏',
        recent: '最近阅读',
        tag: state.tag ?? '标签',
    };
    els.title.textContent = titleMap[state.filter] ?? '角色卡';
    els.count.textContent = `${rows.length} 张`;

    els.grid.dataset.view = prefs.view;
    els.grid.style.setProperty('--st-card-w', `${getEffectiveCardWidth(prefs)}px`);
    syncWidthPopoverUI();

    if (rows.length === 0) {
        const emptyTitle = total === 0 ? '还没有角色卡' : '没有找到匹配的角色卡';
        const emptyDesc =
            total === 0
                ? '角色卡尚未加载完成，也可点右上角「导入文件」或直接将文件拖入页面导入。'
                : '换个关键词试试，或点击左侧「角色卡」查看全部角色卡。';
        els.grid.innerHTML = `
            <div class="st-empty">
                <i class="fa-regular fa-folder-open st-empty-ico"></i>
                <div class="st-empty-title">${emptyTitle}</div>
                <div class="st-empty-desc">${emptyDesc}</div>
            </div>`;
    } else if (prefs.view === 'list') {
        els.grid.innerHTML = rows.map(row => listRowHtml(row, lastAvatar)).join('');
    } else if (prefs.view === 'grid') {
        els.grid.innerHTML = rows.map(row => detailCardHtml(row, lastAvatar)).join('');
    } else {
        els.grid.innerHTML = rows.map(row => coverCardHtml(row, lastAvatar, prefs)).join('');
    }

    for (const btn of els.viewBtns) {
        btn.classList.toggle('is-active', btn.dataset.view === prefs.view);
    }

    const curSort = SORTS.find(s => s.id === state.sort) ?? SORTS[0];
    els.sortLabel.textContent = curSort.label;
    for (const btn of els.sortMenu.querySelectorAll('[data-sort]')) {
        btn.classList.toggle('is-active', btn.dataset.sort === state.sort);
    }
}

function render() {
    if (!state.els) return;
    const scrollTop = state.els.mainScroll.scrollTop;
    renderTopbar();
    renderSidebar();
    renderMain();
    state.els.mainScroll.scrollTop = scrollTop;
}

/* ------------------------------------------------------------------ */
/* 核心交互：进入阅读页（支持指定存档/分支与新建对话）                    */
/* ------------------------------------------------------------------ */

export async function openCharacter(idx, chatFile = null) {
    const ctx = getCtx();
    const list = getCharacters();
    const ch = list[idx];
    if (!ctx || !ch) return;

    state.enteringRead = true;
    closeShelf();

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
    closeShelf();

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
    } catch (error) {
        log('新建对话失败:', error);
    } finally {
        state.enteringRead = false;
    }
}

/** 启动酒馆原生临时聊天（不生成角色卡、关闭后不留记录） */
export async function startTemporaryChat() {
    state.enteringRead = true;
    closeShelf();

    try {
        const mod = await import('/script.js');
        if (typeof mod.newAssistantChat === 'function') {
            await mod.newAssistantChat({ temporary: true });
        } else {
            document.getElementById('temporary_chat_button')?.click();
        }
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
    if (act === 'chats' || act === 'detail') return detail.open(idx, { tab: 'chats' });
    if (act === 'open') return void openCharacter(idx, null);
    if (getPrefs().clickAction === 'detail') return detail.open(idx, { tab: 'chats' });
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

async function promptCreateTag({ attachToChar = null } = {}) {
    const ctx = getCtx();
    if (!ctx) return;

    const promptMsg = attachToChar
        ? `为「${attachToChar.name}」新建并添加标签：`
        : '输入新标签（书架分组）名称：';

    let name = '';
    if (typeof ctx.callGenericPopup === 'function' && ctx.POPUP_TYPE) {
        const res = await ctx.callGenericPopup(promptMsg, ctx.POPUP_TYPE.INPUT, '', {
            okButton: attachToChar ? '创建并添加' : '创建',
            cancelButton: '取消',
        });
        name = typeof res === 'string' ? res.trim() : '';
    } else {
        name = String(window.prompt(promptMsg) ?? '').trim();
    }

    if (!name) return;
    const res = createTagObject(name, ctx);
    if (!res?.tag) return;

    if (attachToChar) {
        await attachTagToCharacter(res.tag, attachToChar);
        return;
    }

    state.filter = 'tag';
    state.tag = res.tag.name;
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
    const idSet = new Set((ids ?? []).filter(Boolean));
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
        if (state.tagMgrColorId === id) state.tagMgrColorId = null;
        try {
            document.querySelectorAll(`.tag[id="${CSS.escape(id)}"]`).forEach(el => el.remove());
        } catch {
            /* 忽略 */
        }
    }

    if (state.filter === 'tag' && state.tag && deletedNames.has(state.tag)) {
        state.filter = 'all';
        state.tag = null;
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
    const ok = await confirmDialog(`确定删除标签「${tag.name}」吗？\n仅移除此标签及角色卡上的标记，不会删除任何角色卡。`, '删除标签');
    if (!ok) return;
    if (deleteTagsByIds([tagId]) > 0) {
        toast('success', `已删除标签「${tag.name}」`);
    }
}

/* ------------------------------------------------------------------ */
/* 拖拽角色卡到左侧标签 / 收藏 / 新建标签快捷打标                        */
/* ------------------------------------------------------------------ */

async function attachTagToCharacter(tagObj, ch) {
    const ctx = getCtx();
    if (!ctx || !tagObj || !ch?.avatar) return;

    const cur = Array.isArray(ctx.tagMap?.[ch.avatar]) ? ctx.tagMap[ch.avatar] : [];
    if (cur.includes(tagObj.id)) {
        toast('info', `「${ch.name}」已有标签「${tagObj.name}」`);
        return;
    }

    try {
        const tagsMod = await import('/scripts/tags.js');
        if (typeof tagsMod.addTagsToEntity === 'function') {
            tagsMod.addTagsToEntity(tagObj, ch.avatar);
        } else {
            ctx.tagMap = ctx.tagMap || {};
            ctx.tagMap[ch.avatar] = [...cur, tagObj.id];
        }
    } catch {
        ctx.tagMap = ctx.tagMap || {};
        ctx.tagMap[ch.avatar] = [...cur, tagObj.id];
    }

    ctx.saveSettingsDebounced?.();
    toast('success', `已为「${ch.name}」添加标签「${tagObj.name}」`);
    render();
    if (state.tagMgrOpen) renderTagManager();
}

async function addFavoriteToCharacter(ch) {
    const ctx = getCtx();
    if (!ctx || !ch?.avatar) return;
    if (isFav(ch)) {
        toast('info', `「${ch.name}」已在收藏夹中`);
        return;
    }
    try {
        const res = await fetch('/api/characters/merge-attributes', {
            method: 'POST',
            headers: ctx.getRequestHeaders(),
            body: JSON.stringify({
                avatar: ch.avatar,
                fav: true,
                data: { extensions: { fav: true } },
            }),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        ch.fav = true;
        if (ch.data?.extensions) ch.data.extensions.fav = true;
        toast('success', `已将「${ch.name}」加入收藏`);
        render();
    } catch (err) {
        toast('error', `加入收藏失败：${err.message}`);
    }
}

function clearCardDragState() {
    state.draggingCharIdx = null;
    document.body.classList.remove('st-dragging-card');
    state.els?.shelf?.querySelectorAll('.is-dragging').forEach(el => el.classList.remove('is-dragging'));
    state.els?.shelf?.querySelectorAll('.is-drop-over').forEach(el => el.classList.remove('is-drop-over'));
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
    const unusedTags = allTags.filter(t => t.count === 0);
    const allVisibleSelected =
        filtered.length > 0 && filtered.every(t => state.tagMgrSelected.has(t.id));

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
                ? '还没有任何标签，在上方输入框键入名称即可创建。'
                : '没有匹配的标签。'
        }</div>`;
        return;
    }

    listEl.innerHTML = filtered
        .map(tag => {
            const checked = state.tagMgrSelected.has(tag.id);
            const colorOpen = state.tagMgrColorId === tag.id;
            const paletteHtml = colorOpen
                ? `<div class="st-tm-palette">
                       ${TAG_COLORS.map(
                           c => `<button type="button" class="st-tm-swatch${tag.color === c ? ' is-active' : ''}" data-tm-set-color="${esc(tag.id)}" data-color="${c}" style="background:${c}" title="${c}"></button>`,
                       ).join('')}
                       <label class="st-tm-custom-color" title="自定义颜色">
                           <i class="fa-solid fa-eye-dropper"></i>
                           <input type="color" data-tm-color-pick="${esc(tag.id)}" value="${esc(tag.color || '#4f8cff')}">
                       </label>
                       <button type="button" class="st-tm-clear-color" data-tm-set-color="${esc(tag.id)}" data-color="">清除颜色</button>
                   </div>`
                : '';

            return `
                <div class="st-tm-item${checked ? ' is-selected' : ''}" data-tm-id="${esc(tag.id)}">
                    <div class="st-tm-row">
                        <input type="checkbox" class="st-tm-chk" data-tm-chk="${esc(tag.id)}"${checked ? ' checked' : ''}>
                        <button type="button" class="st-tm-color-btn" data-tm-color-toggle="${esc(tag.id)}" title="点击修改标签颜色" style="${tag.color ? `background:${esc(tag.color)}` : ''}"></button>
                        <input type="text" class="st-tm-name-in" data-tm-rename="${esc(tag.id)}" value="${esc(tag.name)}" aria-label="标签名称">
                        <button type="button" class="st-tm-count${tag.count === 0 ? ' is-zero' : ''}" data-tm-jump="${esc(tag.name)}" title="在书架中筛选此标签">
                            ${tag.count} 张卡
                        </button>
                        ${
                            tag.count > 0
                                ? `<button type="button" class="st-icon-btn st-tm-op" data-tm-unbind="${esc(tag.id)}" title="清空此标签下的角色绑定（保留标签）">
                                       <i class="fa-solid fa-link-slash"></i>
                                   </button>`
                                : `<span class="st-tm-op-ph"></span>`
                        }
                        <button type="button" class="st-icon-btn st-tm-op is-danger" data-tm-del="${esc(tag.id)}" title="删除标签「${esc(tag.name)}」">
                            <i class="fa-solid fa-trash-can"></i>
                        </button>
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
    root.setAttribute('aria-hidden', 'true');
    root.innerHTML = `
        <div class="st-tm-card" role="dialog" aria-label="标签一键管理">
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
                <span class="st-tm-foot-hint">可直接修改名称与颜色，也可将书架卡片拖到左侧标签上快捷打标</span>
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
            const unused = collectShelfTags(getCharacters(), getCtx()).filter(t => t.count === 0);
            if (unused.length === 0) return;
            const ok = await confirmDialog(`确定一键删除全部 ${unused.length} 个未使用的空标签吗？`, `删除 ${unused.length} 个空标签`);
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

        const jumpBtn = event.target.closest('[data-tm-jump]');
        if (jumpBtn) {
            state.filter = 'tag';
            state.tag = jumpBtn.dataset.tmJump;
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
                for (const t of filtered) state.tagMgrSelected.add(t.id);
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
            if (state.filter === 'tag' && state.tag === oldName) {
                state.tag = nextName;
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
    if (kind === 'native-manage') {
        state.onOpenNativeChars?.();
    }
}

function setOpenMenu(name) {
    state.openMenu = name;
    if (!state.els) return;
    state.els.sortMenu.classList.toggle('is-open', name === 'sort');
    state.els.importMenu.classList.toggle('is-open', name === 'import');
    state.els.widthMenu?.classList.toggle('is-open', name === 'width');
    if (name === 'width') syncWidthPopoverUI();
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
    detail.close();
    setMobileSideOpen(false);

    if (resetFilter) {
        state.filter = 'all';
        state.tag = null;
        state.query = '';
        if (state.els) state.els.search.value = '';
    }

    // 1. 先同步快照当前会话统计，然后立刻用不透明首页遮盖并隐藏 #sheld / 原生欢迎页，彻底杜绝闪现！
    if (!skipCloseChat) {
        captureCurrentSession();
    }

    document.body.classList.add('st-shelf-open');
    setChatHidden(true);
    setChromeMode('shelf');
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
    render();

    // 2. 在首页已经完全遮罩后，再于后台静默调用酒馆原生 closeCurrentChat() 退回欢迎状态，自动销毁角色沙箱脚本
    if (!skipCloseChat) {
        await exitToNativeWelcome({ alreadyCaptured: true });
        renderTopbar();
    }
}

export function closeShelf() {
    if (!state.mounted) return;
    closeActiveWorkspace();
    detail.close();
    closeTagManager();
    clearCardDragState();
    setOpenMenu(null);
    document.body.classList.remove('st-shelf-open');
    setChatHidden(false);
    setChromeMode('read');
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
    render();
}

export function resetToLibrary() {
    state.filter = 'all';
    state.tag = null;
    if (state.els) state.els.mainScroll.scrollTop = 0;
    render();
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
        document.body.style.setProperty('--st-col-w', `${clamped}px`);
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
    shelf.setAttribute('role', 'main');
    shelf.setAttribute('aria-label', '角色卡书架');
    const brandName = isTauriTavern() ? 'TauriTavern' : 'SillyTavern';
    shelf.innerHTML = `
        <header class="st-topbar">
            <div class="st-brand">
                <span class="st-brand-mark" aria-hidden="true"><i class="fa-solid fa-book-open"></i></span>
                <span class="st-brand-name">${brandName}</span>
            </div>

            <label class="st-top-search">
                <input type="search" placeholder="查询本地角色卡、标签、作者..." autocomplete="off" spellcheck="false">
                <button type="button" class="st-search-clear" title="清空搜索" hidden><i class="fa-solid fa-xmark"></i></button>
                <i class="fa-solid fa-magnifying-glass st-search-ico" aria-hidden="true"></i>
            </label>

            <div class="st-top-actions">
                <button type="button" class="st-resume-btn" title="继续上次阅读的角色对话" hidden>
                    <img class="st-resume-img" alt="" draggable="false">
                    <span class="st-resume-label">继续阅读</span>
                    <span class="st-resume-name"></span>
                    <i class="fa-solid fa-arrow-right"></i>
                </button>
                <button type="button" class="st-top-icon-btn st-skin-cycle" title="切换外观"></button>
            </div>
        </header>

        <div class="st-body">
            <div class="st-col-veil" aria-hidden="true"></div>
            <aside class="st-col" aria-label="角色卡分类">
                <div class="st-col-head">
                    <span class="st-col-title">分类与标签</span>
                    <div class="st-col-head-ops">
                        <button type="button" class="st-col-add" data-act="create-tag" data-drop-create-tag="1" title="新建标签分组（也可把角色卡拖到这里新建并打标）">
                            <i class="fa-solid fa-plus"></i><span>新建</span>
                        </button>
                        <button type="button" class="st-col-add st-col-manage" data-act="manage-tags" title="一键管理、改名、改色或删除标签">
                            <i class="fa-solid fa-sliders"></i><span>管理</span>
                        </button>
                        <button type="button" class="st-icon-btn st-col-close" data-act="close-side" title="收起侧栏">
                            <i class="fa-solid fa-xmark"></i>
                        </button>
                    </div>
                </div>
                <div class="st-col-scroll"></div>
                <div class="st-col-resizer" title="拖动调整侧栏宽度" aria-hidden="true"><span></span></div>
            </aside>

            <section class="st-main">
                <header class="st-main-head">
                    <div class="st-main-heading">
                        <button type="button" class="st-icon-btn st-mob-menu-btn" data-act="toggle-side" title="展开分类与标签">
                            <i class="fa-solid fa-bars"></i>
                        </button>
                        <h1 class="st-main-title">角色卡</h1>
                        <span class="st-main-count"></span>
                    </div>

                    <div class="st-tools">
                        <button type="button" class="st-temp-chat-btn" data-act="temp-chat" title="开始酒馆原生临时聊天（不创建角色卡、不保存记录）">
                            <i class="fa-regular fa-comment-dots"></i>
                            <span>临时聊天</span>
                        </button>

                        <div class="st-view-seg" role="group" aria-label="视图模式">
                            <button type="button" data-view="cover" title="封面墙"><i class="fa-regular fa-image"></i></button>
                            <button type="button" data-view="grid" title="详情网格"><i class="fa-solid fa-table-cells-large"></i></button>
                            <button type="button" data-view="list" title="列表视图"><i class="fa-solid fa-bars-staggered"></i></button>
                        </div>

                        <div class="st-pop-wrap">
                            <button type="button" class="st-width-btn" title="调节电脑端 / 手机端封面墙单卡宽度">
                                <i class="fa-solid fa-sliders"></i>
                                <span class="st-width-btn-val">156px</span>
                            </button>
                            <div class="st-pop-menu st-width-menu">
                                <div class="st-wpop-head">
                                    <span>封面墙单卡宽度</span>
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
                            <button type="button" class="st-sort-btn">
                                <span class="st-sort-label">按最近阅读排序</span>
                                <i class="fa-solid fa-chevron-down"></i>
                            </button>
                            <div class="st-pop-menu st-sort-menu">
                                ${SORTS.map(s => `<button type="button" data-sort="${s.id}">${s.label}</button>`).join('')}
                            </div>
                        </div>

                        <div class="st-pop-wrap">
                            <div class="st-split-btn">
                                <button type="button" class="st-split-main" data-import="batch">导入文件</button>
                                <button type="button" class="st-split-caret" title="更多导入方式" aria-label="更多导入选项">
                                    <i class="fa-solid fa-chevron-down"></i>
                                </button>
                            </div>
                            <div class="st-pop-menu st-import-menu">
                                <button type="button" data-import="batch"><i class="fa-solid fa-file-arrow-up"></i>批量导入（卡/世界书/预设/正则/QR）</button>
                                <button type="button" data-import="file"><i class="fa-solid fa-file-import"></i>酒馆原生导入角色卡</button>
                                <button type="button" data-import="url"><i class="fa-solid fa-link"></i>从外部链接导入</button>
                                <div class="st-pop-sep"></div>
                                <button type="button" data-import="native-manage"><i class="fa-solid fa-address-card"></i>打开原生角色管理</button>
                            </div>
                        </div>
                    </div>
                </header>

                <div class="st-mob-chips" aria-label="快捷筛选"></div>

                <div class="st-main-scroll">
                    <div class="st-grid" data-view="cover"></div>
                </div>
            </section>
        </div>`;

    document.body.appendChild(shelf);

    const els = {
        shelf,
        search: shelf.querySelector('.st-top-search input'),
        searchClear: shelf.querySelector('.st-search-clear'),
        resumeBtn: shelf.querySelector('.st-resume-btn'),
        resumeImg: shelf.querySelector('.st-resume-img'),
        resumeName: shelf.querySelector('.st-resume-name'),
        skinBtn: shelf.querySelector('.st-skin-cycle'),
        col: shelf.querySelector('.st-col'),
        sideScroll: shelf.querySelector('.st-col-scroll'),
        sideVeil: shelf.querySelector('.st-col-veil'),
        mobChips: shelf.querySelector('.st-mob-chips'),
        resizer: shelf.querySelector('.st-col-resizer'),
        title: shelf.querySelector('.st-main-title'),
        count: shelf.querySelector('.st-main-count'),
        viewBtns: [...shelf.querySelectorAll('.st-view-seg [data-view]')],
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

    /* 顶栏交互 */
    els.search.addEventListener('focus', () => closeActiveWorkspace());
    els.search.addEventListener('input', () => {
        closeActiveWorkspace();
        state.query = els.search.value;
        els.searchClear.hidden = !state.query;
        renderMain();
    });
    els.searchClear.addEventListener('click', () => {
        state.query = '';
        els.search.value = '';
        els.searchClear.hidden = true;
        els.search.focus();
        renderMain();
    });

    els.resumeBtn.addEventListener('click', () => {
        const idx = Number(els.resumeBtn.dataset.resumeIdx);
        const chat = els.resumeBtn.dataset.resumeChat || null;
        if (Number.isFinite(idx) && idx >= 0) void openCharacter(idx, chat);
    });

    els.skinBtn.addEventListener('click', () => {
        const cur = getPrefs().skin;
        const idx = SKIN_CYCLE.findIndex(s => s.id === cur);
        const next = SKIN_CYCLE[(idx + 1) % SKIN_CYCLE.length].id;
        setPref('skin', next);
        state.onSkinCycle?.();
        renderTopbar();
    });

    /* 侧栏分组 + 手机快捷芯片 + 临时聊天 + 标签管理交互 */
    shelf.querySelector('[data-act="create-tag"]').addEventListener('click', () => void promptCreateTag());
    shelf.querySelector('[data-act="manage-tags"]')?.addEventListener('click', () => openTagManager());
    shelf.querySelector('[data-act="toggle-side"]')?.addEventListener('click', () => {
        setMobileSideOpen(!shelf.classList.contains('is-side-open'));
    });
    shelf.querySelector('[data-act="close-side"]')?.addEventListener('click', () => setMobileSideOpen(false));
    els.sideVeil?.addEventListener('click', () => setMobileSideOpen(false));
    shelf.querySelector('[data-act="temp-chat"]')?.addEventListener('click', () => void startTemporaryChat());

    const handleFilterClick = event => {
        const quickDel = event.target.closest('[data-quick-del-tag]');
        if (quickDel) {
            event.stopPropagation();
            void confirmQuickDeleteTag(quickDel.dataset.quickDelTag);
            return;
        }
        const createEmpty = event.target.closest('[data-act="create-tag"]');
        if (createEmpty) {
            void promptCreateTag();
            return;
        }
        const tagBtn = event.target.closest('[data-tag]');
        if (tagBtn) {
            state.filter = 'tag';
            state.tag = tagBtn.dataset.tag;
            setMobileSideOpen(false);
            renderSidebar();
            renderMain();
            return;
        }
        const filterBtn = event.target.closest('[data-filter]');
        if (filterBtn) {
            state.filter = filterBtn.dataset.filter;
            state.tag = null;
            setMobileSideOpen(false);
            renderSidebar();
            renderMain();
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

    /* 拖拽已有角色卡到左侧标签/收藏区快捷打标（绝不触发外部文件导入器） */
    els.grid.addEventListener('dragstart', event => {
        const card = event.target.closest('[data-idx]');
        if (!card || event.target.closest('button')) {
            event.preventDefault();
            return;
        }
        const idx = Number(card.dataset.idx);
        const ch = getCharacters()[idx];
        if (!Number.isFinite(idx) || !ch) {
            event.preventDefault();
            return;
        }
        state.draggingCharIdx = idx;
        if (event.dataTransfer) {
            event.dataTransfer.effectAllowed = 'copy';
            event.dataTransfer.setData('application/x-st-char-idx', String(idx));
        }
        card.classList.add('is-dragging');
        document.body.classList.add('st-dragging-card');
    });

    els.grid.addEventListener('dragend', () => clearCardDragState());
    window.addEventListener('dragend', () => clearCardDragState());
    window.addEventListener('blur', () => clearCardDragState());

    const dropSelector = '[data-drop-tag], [data-drop-fav], [data-drop-create-tag]';
    els.col.addEventListener('dragover', event => {
        if (state.draggingCharIdx === null && !document.body.classList.contains('st-dragging-card')) return;
        const target = event.target.closest(dropSelector);
        els.col.querySelectorAll('.is-drop-over').forEach(el => {
            if (el !== target) el.classList.remove('is-drop-over');
        });
        if (!target) return;
        event.preventDefault();
        if (event.dataTransfer) event.dataTransfer.dropEffect = 'copy';
        target.classList.add('is-drop-over');
    });

    els.col.addEventListener('dragleave', event => {
        const target = event.target.closest(dropSelector);
        if (target && !target.contains(event.relatedTarget)) {
            target.classList.remove('is-drop-over');
        }
    });

    els.col.addEventListener('drop', event => {
        const target = event.target.closest(dropSelector);
        if (!target) return;
        const rawIdx =
            state.draggingCharIdx !== null
                ? state.draggingCharIdx
                : Number(event.dataTransfer?.getData('application/x-st-char-idx'));
        if (!Number.isFinite(rawIdx)) return;

        event.preventDefault();
        event.stopPropagation();
        clearCardDragState();

        const ch = getCharacters()[rawIdx];
        if (!ch) return;

        if (target.dataset.dropFav) {
            void addFavoriteToCharacter(ch);
            return;
        }
        if (target.dataset.dropCreateTag) {
            void promptCreateTag({ attachToChar: ch });
            return;
        }
        const tagId = target.dataset.tagId;
        const tagName = target.dataset.dropTag;
        const ctx = getCtx();
        const tagObj =
            (ctx?.tags ?? []).find(t => t?.id === tagId) ??
            (ctx?.tags ?? []).find(t => t?.name === tagName);
        if (tagObj) {
            void attachTagToCharacter(tagObj, ch);
        }
    });

    /* 视口尺寸变化时自动在桌面/手机端单卡宽度之间切换 */
    window.addEventListener(
        'resize',
        () => {
            if (!state.els) return;
            state.els.grid.style.setProperty('--st-card-w', `${getEffectiveCardWidth(getPrefs())}px`);
            syncWidthPopoverUI();
        },
        { passive: true },
    );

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
        if (nextSort === 'random') state.randomRanks.clear();
        state.sort = nextSort;
        setPref('shelfSort', nextSort);
        setOpenMenu(null);
        renderMain();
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

    /* 角色卡交互（精准区分世界书按钮 / 存档按钮 / 详情按钮 / 整卡点击） */
    els.grid.addEventListener('click', event => {
        const card = event.target.closest('[data-idx]');
        if (!card) return;
        const idx = Number(card.dataset.idx);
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
        const card = event.target.closest('[data-idx]');
        if (!card || event.target.closest('button')) return;
        event.preventDefault();
        handleCardAct(Number(card.dataset.idx), null, null);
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

    /* Esc 关闭菜单、标签管理或详情 */
    document.addEventListener('keydown', event => {
        if (event.key !== 'Escape') return;
        if (state.openMenu) {
            setOpenMenu(null);
            return;
        }
        if (state.tagMgrOpen) {
            closeTagManager();
            return;
        }
        if (detail.isOpen()) {
            detail.close();
        }
    });

    onPrefsChange(() => {
        renderTopbar();
        renderMain();
    });

    onStatsChange(() => {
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

    detail.mount({
        onOpenChat: (idx, fileName) => void openCharacter(idx, fileName),
        onNewChat: idx => void startNewCharacterChat(idx),
        onOpenWorldInfo: name => state.onOpenWorldInfo?.(name),
        onOpenNativeChars: () => state.onOpenNativeChars?.(),
        onChanged: () => render(),
    });

    void openShelf({ skipCloseChat: true });
}

export function destroyShelf() {
    if (!state.mounted) return;
    detail.unmount();
    state.tagMgrEl?.remove();
    state.tagMgrEl = null;
    state.tagMgrOpen = false;
    clearCardDragState();
    state.els?.shelf.remove();
    state.els = null;
    state.mounted = false;
    document.body.classList.remove('st-shelf-open');
    setChatHidden(false);
    setChromeMode('read');
}
