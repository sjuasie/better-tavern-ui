/**
 * 现代消息通知与通知中心（Notifications v1.2）
 *
 * 设计要点：
 *   1. 原位代理 window.toastr 方法（不替换 window.toastr 引用，完整兼容酒馆助手沙箱、
 *      action-loader / vectors 进度 DOM 句柄、options.onclick、动态 $toast.on('click')、
 *      escapeHtml 与原生 <dialog> Top Layer）；关闭设置项或停用插件时 100% 还原原生 toastr。
 *   2. 含可执行点击回调（options.onclick / 动态绑定 click / 内含交互按钮或链接）的通知默认持久显示，
 *      不自动超时、不被普通通知顶掉、不被免打扰吞掉；点击时严格先执行目标程序，再关闭通知。
 *   3. 纯内存环形队列（上限 150 条，不碰 localStorage / settings.json，退出或刷新页面自动清空），
 *      每条记录实时标记产生位置（首页 / 角色卡 / 群聊 / 临时对话）。
 *   4. 电脑端普通通知最多同屏展示 2 条，复用酒馆原生 6 方位位置设置，横向滑入 + 平滑推挤；
 *      手机端模仿安卓顶部横幅（单条 + 叠卡折叠），左右滑动清除，上滑/下拉进入通知中心；
 *      点击普通消息弹窗默认清除（可在设置中切换为「进入通知中心并展开」），桌面划选文字时不触发关闭。
 *   5. 接管酒馆斜杠命令报错冗余详情弹窗，改为通知中心内完整等宽排版展开与一键复制。
 */

import { esc as escapeHtml, isHtmlElement } from '../shelf/util.js';
import { getPrefs, setPref, onPrefsChange } from '../shelf/prefs.js';
import { syncModalOpenClass } from '../themes/palette.js';

const MAX_HISTORY = 150;
const DESKTOP_MAX_VISIBLE = 2;
const MOBILE_BREAKPOINT = 768;
const DEDUP_WINDOW_MS = 12000;

export const TOAST_POSITION_OPTIONS = [
    { value: 'toast-top-left', label: '左上' },
    { value: 'toast-top-center', label: '顶部居中' },
    { value: 'toast-top-right', label: '右上' },
    { value: 'toast-bottom-left', label: '左下' },
    { value: 'toast-bottom-center', label: '底部居中' },
    { value: 'toast-bottom-right', label: '右下' },
];

export const NOTIF_CLICK_ACTION_OPTIONS = [
    { value: 'dismiss', label: '点击清除' },
    { value: 'open', label: '打开通知中心并展开' },
];

const VALID_POSITIONS = new Set(TOAST_POSITION_OPTIONS.map(o => o.value));

const LEVEL_META = {
    error: { label: '错误', icon: 'fa-solid fa-circle-xmark', defaultTimeout: 8000 },
    warning: { label: '警告', icon: 'fa-solid fa-triangle-exclamation', defaultTimeout: 6000 },
    success: { label: '成功', icon: 'fa-solid fa-circle-check', defaultTimeout: 4000 },
    info: { label: '提示', icon: 'fa-solid fa-circle-info', defaultTimeout: 4000 },
};

const SLASH_ERROR_TITLES = new Set([
    'SlashCommandParserError',
    'SlashCommandExecutionError',
    'Slash Command Execution Error',
]);

/* ------------------------------------------------------------------ */
/* 运行期状态（纯内存，退出/刷新自动归零）                                */
/* ------------------------------------------------------------------ */

let mounted = false;
let proxyInstalled = false;
let origToastr = null;
let origOptionsRef = null;
let seqId = 0;

/** @type {Array<object>} 历史通知环形队列（新在前） */
const history = [];
/** @type {Array<object>} 桌面端当前展示的普通通知（最多 2 条） */
const desktopActive = [];
/** @type {Array<object>} 常驻进度通知（timeOut === 0，独立展示） */
const stickyActive = [];
/** @type {object | null} 手机端当前顶部横幅通知 */
let mobileCurrent = null;
/** @type {number} 手机端本轮连续被折叠覆盖的未处理条数 */
let mobileFoldedCount = 0;
/** @type {number} 桌面端本轮被挤出未处理的溢出现场计数 */
let desktopOverflowCount = 0;

const handleToRecord = new WeakMap();
const externalSubscribers = new Set();
const badgeListeners = new Set();

let stackEl = null;
let stickyListEl = null;
let normalListEl = null;
let overflowPillEl = null;
let mobileHostEl = null;

let centerEl = null;
let centerOpen = false;
let centerSearchOpen = false;
let centerFilterLevel = 'all';
let centerFilterOrigin = 'all';
let centerQuery = '';
let centerHighlightId = 0;
let centerFreshIds = new Set();
let centerTimeTicker = 0;

let unsubPrefs = null;
let boundPosEl = null;
let boundPosHandler = null;
let boundResizeHandler = null;
let boundKeydownHandler = null;
let lastMobileViewport = false;
let currentPositionClass = 'toast-top-center';

/* ------------------------------------------------------------------ */
/* 工具函数                                                            */
/* ------------------------------------------------------------------ */

function getCtx() {
    try {
        return globalThis.SillyTavern?.getContext?.() ?? null;
    } catch {
        return null;
    }
}

function isMobileViewport() {
    return (window.innerWidth || 1024) <= MOBILE_BREAKPOINT;
}

function normalizePositionClass(raw) {
    const val = String(raw || '').trim();
    return VALID_POSITIONS.has(val) ? val : 'toast-top-center';
}

export function getNativeToastPosition() {
    try {
        const selectVal = document.getElementById('toastr_position')?.value;
        if (selectVal && VALID_POSITIONS.has(selectVal)) return selectVal;
    } catch {
        /* 忽略 */
    }
    try {
        const optPos = globalThis.toastr?.options?.positionClass;
        if (optPos && VALID_POSITIONS.has(optPos)) return optPos;
    } catch {
        /* 忽略 */
    }
    return currentPositionClass || 'toast-top-center';
}

export function setNativeToastPosition(posClass) {
    const next = normalizePositionClass(posClass);
    currentPositionClass = next;
    try {
        if (globalThis.toastr?.options) {
            globalThis.toastr.options.positionClass = next;
        }
    } catch {
        /* 忽略 */
    }
    try {
        const sel = document.getElementById('toastr_position');
        if (sel && sel.value !== next) {
            if (typeof globalThis.jQuery === 'function') {
                globalThis.jQuery(sel).val(next).trigger('change');
            } else {
                sel.value = next;
                sel.dispatchEvent(new Event('change', { bubbles: true }));
            }
        }
    } catch {
        /* 忽略 */
    }
    syncStackPositionAttr();
}

function captureOriginContext() {
    const body = document.body;
    if (body?.classList.contains('st-shelf-open')) {
        if (document.getElementById('st-ext-manager')?.classList.contains('is-open')) {
            return { kind: 'shelf', key: 'shelf', label: '首页 · 扩展管理', shortLabel: '首页' };
        }
        if (body.classList.contains('st-ws-open')) {
            return { kind: 'shelf', key: 'shelf', label: '首页 · 设置', shortLabel: '首页' };
        }
        return { kind: 'shelf', key: 'shelf', label: '首页', shortLabel: '首页' };
    }

    const ctx = getCtx();
    if (ctx?.groupId && Array.isArray(ctx.groups)) {
        const grp = ctx.groups.find(g => String(g?.id) === String(ctx.groupId));
        const name = String(grp?.name || '群聊').trim();
        return {
            kind: 'group',
            key: `group:${ctx.groupId}`,
            label: `群聊 · ${name}`,
            shortLabel: name,
        };
    }

    const chid = ctx?.characterId;
    if (chid !== undefined && chid !== null && ctx?.characters?.[chid]) {
        const ch = ctx.characters[chid];
        const name = String(ch?.name || '角色卡').trim();
        const key = ch?.avatar ? `char:${ch.avatar}` : `char:${chid}`;
        return {
            kind: 'char',
            key,
            label: name,
            shortLabel: name,
        };
    }

    return { kind: 'temp', key: 'temp', label: '临时对话', shortLabel: '临时对话' };
}

/** 清理酒馆斜杠命令报错 HTML 末尾的「点击查看详情」提示段落，并保持内部结构干净 */
function sanitizeSlashErrorHtml(htmlStr) {
    if (!htmlStr || typeof htmlStr !== 'string') return '';
    return htmlStr
        .replace(/<p>\s*(?:Click to see details|点击查看详情|单击查看详情)\s*<\/p>/gi, '')
        .trim();
}

/**
 * 从 HTML / 文本 / DOM 中提取干净可读文本：
 * 保留 <pre> 内的空格缩进（如报错代码指示符 ^^^^^），去除普通 HTML 源码模板换行缩进。
 */
function extractStructuredMessage(input, { isHtml = false } = {}) {
    if (input == null) return { plainText: '', hasPre: false, codeBlock: '', summaryLines: [] };
    if (typeof input === 'string' && (!isHtml || !/[<&]/.test(input))) {
        const clean = input.replace(/\r\n/g, '\n').trim();
        return { plainText: clean, hasPre: false, codeBlock: '', summaryLines: clean ? [clean] : [] };
    }

    const box = document.createElement('div');
    if (typeof input === 'string') {
        box.innerHTML = input;
    } else if (isHtmlElement(input)) {
        box.appendChild(input.cloneNode(true));
    } else if (typeof input === 'object' && input.jquery && input[0]) {
        box.appendChild(input[0].cloneNode(true));
    } else {
        const clean = String(input).trim();
        return { plainText: clean, hasPre: false, codeBlock: '', summaryLines: clean ? [clean] : [] };
    }

    const preNodes = [...box.querySelectorAll('pre')];
    const codeBlocks = preNodes.map(pre => (pre.textContent || '').replace(/\r\n/g, '\n').replace(/^\n+|\n+$/g, '')).filter(Boolean);
    for (const pre of preNodes) pre.remove();

    // 将 <br> 与块级元素转换为单一换行，消除模板源码缩进空白
    for (const br of box.querySelectorAll('br')) {
        br.replaceWith('\n');
    }
    for (const blk of box.querySelectorAll('div, p, li, h1, h2, h3, h4')) {
        blk.append('\n');
    }
    const summaryText = (box.textContent || '')
        .replace(/\r\n/g, '\n')
        .split('\n')
        .map(line => line.replace(/[ \t]+/g, ' ').trim())
        .filter(Boolean)
        .join('\n');

    const codeBlock = codeBlocks.join('\n\n');
    const plainText = [summaryText, codeBlock].filter(Boolean).join('\n');
    return {
        plainText,
        hasPre: codeBlocks.length > 0,
        codeBlock,
        summaryLines: summaryText ? summaryText.split('\n') : [],
    };
}

function extractPlainText(input, isHtml = false) {
    return extractStructuredMessage(input, { isHtml }).plainText;
}

function extractSourceTag(titleText, bodyText) {
    const src = titleText || bodyText || '';
    const m = src.match(/^\s*(?:\[([^\]]{1,24})\]|【([^】]{1,24})】)/);
    return m ? (m[1] || m[2] || '').trim() : '';
}

function formatRelTime(ts) {
    const diff = Math.max(0, Math.floor((Date.now() - ts) / 1000));
    if (diff < 10) return '刚刚';
    if (diff < 60) return `${diff}秒前`;
    const mins = Math.floor(diff / 60);
    if (mins < 60) return `${mins}分钟前`;
    const hours = Math.floor(mins / 60);
    if (hours < 24) return `${hours}小时前`;
    return `${Math.floor(hours / 24)}天前`;
}

function formatExactTime(ts) {
    const d = new Date(ts);
    const pad = n => String(n).padStart(2, '0');
    return `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}

async function copyTextSilent(text) {
    const str = String(text || '');
    if (!str) return false;
    try {
        if (navigator.clipboard?.writeText) {
            await navigator.clipboard.writeText(str);
            return true;
        }
    } catch {
        /* 回退 execCommand */
    }
    try {
        const ta = document.createElement('textarea');
        ta.value = str;
        ta.setAttribute('readonly', '');
        ta.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0;';
        document.body.appendChild(ta);
        ta.select();
        const ok = document.execCommand('copy');
        ta.remove();
        return ok;
    } catch {
        return false;
    }
}

function formatRecordCopyText(rec) {
    const parts = [];
    if (rec.titleText) parts.push(rec.titleText);
    const liveText = rec.domMessageNode ? extractPlainText(rec.domMessageNode, true) : rec.plainText;
    if (liveText) parts.push(liveText);
    return parts.join('\n');
}

function formatErrorReportLine(rec) {
    const time = formatExactTime(rec.timestamp);
    const origin = rec.origin?.label || '首页';
    const countTag = rec.count > 1 ? ` (×${rec.count})` : '';
    const head = `[${time}] [${origin}]${countTag}${rec.titleText ? ` ${rec.titleText}` : ''}`;
    const body = rec.domMessageNode ? extractPlainText(rec.domMessageNode, true) : rec.plainText;
    return body ? `${head}\n${body}` : head;
}

function wrapAsJQueryHandle(node) {
    if (typeof globalThis.jQuery === 'function') {
        return globalThis.jQuery(node);
    }
    return node;
}

function unwrapDomNode(handle) {
    if (!handle) return null;
    if (isHtmlElement(handle)) return handle;
    if (typeof handle === 'object' && handle[0] && isHtmlElement(handle[0])) return handle[0];
    return null;
}

function hasTextSelectionInside(container) {
    try {
        const sel = window.getSelection?.();
        if (!sel || sel.isCollapsed || !sel.toString().trim()) return false;
        const anchor = sel.anchorNode;
        const focus = sel.focusNode;
        return Boolean((anchor && container.contains(anchor)) || (focus && container.contains(focus)));
    } catch {
        return false;
    }
}

function hasJQueryClickHandler(el) {
    if (!el) return false;
    try {
        const jq = globalThis.jQuery;
        if (typeof jq?._data !== 'function') return false;
        const events = jq._data(el, 'events');
        return Boolean(events?.click?.length);
    } catch {
        return false;
    }
}

function hasInteractiveElement(rootEl) {
    if (!rootEl || !isHtmlElement(rootEl)) return false;
    if (typeof rootEl.onclick === 'function' || rootEl.hasAttribute('onclick') || hasJQueryClickHandler(rootEl)) {
        return true;
    }
    if (rootEl.querySelector('a[href], button, [onclick], [role="button"]')) {
        return true;
    }
    const nodes = rootEl.querySelectorAll('*');
    const limit = Math.min(nodes.length, 64);
    for (let i = 0; i < limit; i += 1) {
        const node = nodes[i];
        if (typeof node.onclick === 'function' || hasJQueryClickHandler(node)) {
            return true;
        }
    }
    return false;
}

function hasInteractiveRawHtml(rawHtml, escapeFlag) {
    if (escapeFlag || !rawHtml || typeof rawHtml !== 'string') return false;
    if (!/<(?:a\b|button\b)|on(?:click|pointerup|mouseup)\s*=|role\s*=\s*['"]button['"]/i.test(rawHtml)) {
        return false;
    }
    const box = document.createElement('div');
    box.innerHTML = rawHtml;
    return hasInteractiveElement(box);
}

function isFormInputTarget(target) {
    return Boolean(target?.closest?.('input:not([type="button"]):not([type="submit"]), textarea, select'));
}

function invokeExternalOnClick(rec, card, event) {
    if (!rec?.hasExternalOnClick || typeof rec.options?.onclick !== 'function') return;
    try {
        rec.options.onclick.call(card || rec.toastEl || null, event);
    } catch (err) {
        console.error('[BetterTavern UI] toast onclick error:', err);
    }
}

function flashCopySuccess(btn) {
    if (!btn) return;
    const ico = btn.querySelector('i');
    if (ico) {
        const prev = ico.className;
        ico.className = 'fa-solid fa-check';
        btn.classList.add('is-copied');
        clearTimeout(btn._copyTimer);
        btn._copyTimer = window.setTimeout(() => {
            ico.className = prev;
            btn.classList.remove('is-copied');
        }, 1200);
    }
}

function getClickAction() {
    return getPrefs().notifClickAction === 'open' ? 'open' : 'dismiss';
}

/* ------------------------------------------------------------------ */
/* 未读红点状态广播                                                    */
/* ------------------------------------------------------------------ */

export function getNotificationBadgeState() {
    const prefs = getPrefs();
    const enabled = prefs.modernNotifications !== false;
    const allowDot = enabled && prefs.notifShowBadge !== false;
    let unreadCount = 0;
    let unreadErrorCount = 0;
    for (const item of history) {
        if (item.missed && !item.read) {
            unreadCount += 1;
            if (item.level === 'error') unreadErrorCount += 1;
        }
    }
    return {
        enabled,
        allowDot,
        unreadCount,
        unreadErrorCount,
        showDot: allowDot && unreadCount > 0,
        hasError: unreadErrorCount > 0,
        totalCount: history.length,
    };
}

export function onNotificationBadgeChange(fn) {
    if (typeof fn !== 'function') return () => {};
    badgeListeners.add(fn);
    try {
        fn(getNotificationBadgeState());
    } catch {
        /* 忽略 */
    }
    return () => {
        badgeListeners.delete(fn);
    };
}

function notifyBadgeState() {
    const snap = getNotificationBadgeState();
    for (const fn of [...badgeListeners]) {
        try {
            fn(snap);
        } catch {
            /* 忽略 */
        }
    }
}

function markRecordRead(rec) {
    if (!rec) return;
    const changed = !rec.read || rec.missed;
    rec.read = true;
    rec.missed = false;
    if (changed) notifyBadgeState();
}

function markRecordMissed(rec) {
    if (!rec || rec.isPersistent || rec.read) return;
    if (!rec.missed) {
        rec.missed = true;
        notifyBadgeState();
    }
}

function markAllRead() {
    let changed = false;
    for (const item of history) {
        if (!item.read || item.missed) {
            item.read = true;
            item.missed = false;
            changed = true;
        }
    }
    desktopOverflowCount = 0;
    mobileFoldedCount = 0;
    syncOverflowPill();
    if (changed) notifyBadgeState();
}

/* ------------------------------------------------------------------ */
/* 纯内存环形队列管理                                                  */
/* ------------------------------------------------------------------ */

function pushToHistory(rec) {
    history.unshift(rec);
    while (history.length > MAX_HISTORY) {
        let dropIdx = -1;
        for (let i = history.length - 1; i >= 0; i -= 1) {
            if (history[i].level !== 'error') {
                dropIdx = i;
                break;
            }
        }
        if (dropIdx < 0) dropIdx = history.length - 1;
        history.splice(dropIdx, 1);
    }
    if (centerOpen) renderCenterList();
}

function findRecentDuplicate(level, titleText, plainText) {
    const now = Date.now();
    const activeCandidates = [...desktopActive];
    if (mobileCurrent) activeCandidates.push(mobileCurrent);
    for (const item of activeCandidates) {
        if (
            !item.isPersistent &&
            !item.isActionable &&
            item.level === level &&
            item.titleText === titleText &&
            item.plainText === plainText
        ) {
            return { record: item, isVisible: true };
        }
    }
    const latest = history[0];
    if (
        latest &&
        !latest.isPersistent &&
        !latest.isActionable &&
        latest.level === level &&
        latest.titleText === titleText &&
        latest.plainText === plainText &&
        now - latest.timestamp <= DEDUP_WINDOW_MS
    ) {
        return { record: latest, isVisible: false };
    }
    return null;
}

function findActiveActionableDuplicate(level, titleText, plainText) {
    for (const item of stickyActive) {
        if (
            item.isActionable &&
            item.hasExternalOnClick &&
            !item.domMessageNode &&
            !item.dismissed &&
            item.toastEl?.isConnected &&
            item.level === level &&
            item.titleText === titleText &&
            item.plainText === plainText
        ) {
            return item;
        }
    }
    return null;
}

/* ------------------------------------------------------------------ */
/* Top Layer / Popover 管理（避免被原生 <dialog> 压住）                */
/* ------------------------------------------------------------------ */

function pruneDetachedToasts() {
    for (const list of [stickyActive, desktopActive]) {
        for (let i = list.length - 1; i >= 0; i -= 1) {
            const item = list[i];
            if (item.toastEl && !item.toastEl.isConnected) {
                clearToastTimer(item);
                item.dismissed = true;
                item.slotEl?.remove();
                item.slotEl = null;
                item.toastEl = null;
                list.splice(i, 1);
            }
        }
    }
    if (mobileCurrent && mobileCurrent.toastEl && !mobileCurrent.toastEl.isConnected) {
        clearToastTimer(mobileCurrent);
        mobileCurrent.dismissed = true;
        mobileCurrent.toastEl = null;
        mobileCurrent = null;
    }
}

function hasAnyVisibleToast() {
    pruneDetachedToasts();
    return (
        desktopActive.length > 0 ||
        stickyActive.length > 0 ||
        mobileCurrent !== null ||
        desktopOverflowCount > 0
    );
}

function syncStackPopoverLayer({ promote = false } = {}) {
    if (!stackEl || !stackEl.isConnected) return;
    const active = hasAnyVisibleToast();
    stackEl.classList.toggle('is-empty', !active);

    const supportsPopover = typeof stackEl.showPopover === 'function';
    if (!supportsPopover) return;

    try {
        if (active) {
            const isShown = stackEl.matches(':popover-open');
            if (isShown && promote) {
                stackEl.hidePopover();
                stackEl.showPopover();
            } else if (!isShown) {
                stackEl.showPopover();
            }
        } else if (stackEl.matches(':popover-open')) {
            stackEl.hidePopover();
        }
    } catch {
        /* 忽略 */
    }
}

function syncStackPositionAttr() {
    if (!stackEl) return;
    const mobile = isMobileViewport();
    const pos = normalizePositionClass(currentPositionClass);
    stackEl.dataset.mode = mobile ? 'mobile' : 'desktop';
    stackEl.dataset.pos = pos;
    const isBottom = pos.includes('bottom');
    const isLeft = pos.includes('left');
    const isRight = pos.includes('right');
    stackEl.dataset.vEdge = isBottom ? 'bottom' : 'top';
    stackEl.dataset.hEdge = isLeft ? 'left' : isRight ? 'right' : 'center';
}

/* ------------------------------------------------------------------ */
/* 倒计时控制（悬停 / 选字 / 展开时自动暂停）                           */
/* ------------------------------------------------------------------ */

function clearToastTimer(rec) {
    if (rec?.timerId) {
        clearTimeout(rec.timerId);
        rec.timerId = 0;
    }
}

function startToastTimer(rec, onExpire, durationOverride) {
    if (!rec || rec.isPersistent) return;
    clearToastTimer(rec);
    const ms = durationOverride ?? rec.remainingMs ?? rec.durationMs;
    if (!Number.isFinite(ms) || ms <= 0) return;
    rec.remainingMs = ms;
    rec.timerStartedAt = performance.now();
    rec.timerId = window.setTimeout(() => {
        rec.timerId = 0;
        rec.remainingMs = 0;
        if (rec.toastEl && hasTextSelectionInside(rec.toastEl)) {
            return;
        }
        onExpire();
    }, ms);
}

function pauseToastTimer(rec) {
    if (!rec || rec.isPersistent || !rec.timerId) return;
    const elapsed = performance.now() - (rec.timerStartedAt || performance.now());
    rec.remainingMs = Math.max(800, (rec.remainingMs || rec.durationMs) - elapsed);
    clearToastTimer(rec);
}

function resumeToastTimer(rec, onExpire) {
    if (!rec || rec.isPersistent || rec.dismissed) return;
    if (rec.expanded) return;
    if (rec.toastEl && hasTextSelectionInside(rec.toastEl)) return;
    const nextMs = Math.max(1200, rec.remainingMs || rec.extendedMs || 1800);
    startToastTimer(rec, onExpire, nextMs);
}

/* ------------------------------------------------------------------ */
/* 渲染消息内容（兼容纯文本 / HTML / 等宽代码块 / DOM 句柄）             */
/* ------------------------------------------------------------------ */

function renderMessageInto(targetEl, rec, { allowLiveNode = false } = {}) {
    targetEl.textContent = '';
    targetEl.classList.remove('is-html');
    if (allowLiveNode && rec.domMessageNode) {
        targetEl.classList.add('is-html');
        targetEl.appendChild(rec.domMessageNode);
        return;
    }
    if (rec.hasPre) {
        targetEl.classList.add('is-html');
        if (rec.summaryLines?.length) {
            const p = document.createElement('div');
            p.className = 'st-nt-summary';
            p.textContent = rec.summaryLines.join('\n');
            targetEl.appendChild(p);
        }
        if (rec.codeBlock) {
            const pre = document.createElement('pre');
            pre.className = 'st-nt-pre';
            pre.textContent = rec.codeBlock;
            targetEl.appendChild(pre);
        }
        return;
    }
    if (rec.rawHtml && !rec.escapeHtml) {
        targetEl.classList.add('is-html');
        targetEl.innerHTML = rec.rawHtml;
        return;
    }
    targetEl.textContent = rec.plainText || '';
}

function emitExternalSubscribe(rec, state) {
    if (externalSubscribers.size === 0) return;
    const payload = {
        toastId: rec.id,
        state,
        startTime: new Date(rec.timestamp),
        endTime: state === 'hidden' ? new Date() : undefined,
        options: rec.options || {},
        map: {
            type: rec.level,
            title: rec.titleText,
            message: rec.rawMessage,
            optionsOverride: rec.options,
        },
    };
    for (const fn of [...externalSubscribers]) {
        try {
            fn(payload);
        } catch {
            /* 忽略 */
        }
    }
}

/* ------------------------------------------------------------------ */
/* 桌面端弹窗渲染（最多 2 条，横向滑入 + Grid 行高平滑推挤）             */
/* ------------------------------------------------------------------ */

function syncOverflowPill() {
    if (!overflowPillEl) return;
    const mobile = isMobileViewport();
    if (mobile || desktopOverflowCount <= 0) {
        overflowPillEl.hidden = true;
        overflowPillEl.classList.remove('is-open');
    } else {
        overflowPillEl.hidden = false;
        const txt = overflowPillEl.querySelector('.st-nt-ovf-txt');
        if (txt) txt.textContent = `还有 ${desktopOverflowCount} 条通知`;
        requestAnimationFrame(() => overflowPillEl?.classList.add('is-open'));
    }
    syncStackPopoverLayer();
}

function dismissDesktopToast(rec, { reason = 'manual', markRead = true } = {}) {
    if (!rec || rec.dismissed) return;
    clearToastTimer(rec);
    rec.dismissed = true;

    const sIdx = stickyActive.indexOf(rec);
    if (sIdx >= 0) stickyActive.splice(sIdx, 1);
    const dIdx = desktopActive.indexOf(rec);
    if (dIdx >= 0) desktopActive.splice(dIdx, 1);

    if (reason === 'timeout' || reason === 'evict') {
        markRecordMissed(rec);
    } else if (markRead) {
        markRecordRead(rec);
    }

    const slot = rec.slotEl;
    rec.slotEl = null;
    rec.toastEl = null;
    if (slot && slot.isConnected) {
        slot.classList.remove('is-in');
        slot.classList.add('is-out');
        window.setTimeout(() => {
            slot.remove();
            if (desktopActive.length === 0) {
                desktopOverflowCount = 0;
                syncOverflowPill();
            } else {
                syncStackPopoverLayer();
            }
        }, 230);
    } else {
        if (desktopActive.length === 0) desktopOverflowCount = 0;
        syncOverflowPill();
    }

    try {
        rec.options?.onHidden?.();
    } catch {
        /* 忽略 */
    }
    emitExternalSubscribe(rec, 'hidden');
}

function updateDesktopToastCountBadge(rec) {
    if (!rec.toastEl) return;
    let badge = rec.toastEl.querySelector('.st-nt-dup');
    if (rec.count > 1) {
        if (!badge) {
            badge = document.createElement('span');
            badge.className = 'st-nt-dup';
            rec.toastEl.querySelector('.st-nt-head-meta')?.appendChild(badge);
        }
        badge.textContent = `×${rec.count}`;
        badge.classList.remove('is-pulse');
        void badge.offsetWidth;
        badge.classList.add('is-pulse');
    }
}

/**
 * 处理 slot 捕获到的冒泡点击事件：
 * 因监听器挂在父级 slot 上，目标子元素与 card 本体上的第三方 click 回调会严格先于此处执行，
 * 随后由本函数统一执行 options.onclick（若有）并按语义关闭通知。
 */
function bindSlotClickDismiss(slot, card, rec) {
    slot.addEventListener('click', e => {
        if (rec.suppressNextClick) {
            rec.suppressNextClick = false;
            return;
        }
        if (rec.dismissed) return;
        if (e.target.closest('.st-nt-acts, .st-nt-more-btn, [data-act="close"]')) return;
        if (hasTextSelectionInside(card)) return;
        if (isFormInputTarget(e.target)) return;

        // 1. 显式 options.onclick：先执行程序，再关闭通知（内部 <a>/<button>/<u> 同样放行触发）
        if (rec.hasExternalOnClick) {
            markRecordRead(rec);
            invokeExternalOnClick(rec, card, e);
            if (!rec.dismissed) {
                dismissDesktopToast(rec, { reason: 'manual', markRead: true });
            }
            return;
        }

        // 2. 动态绑定到 $toast 或消息内交互元素的回调：外部回调已于冒泡前执行完毕，此处再关闭
        if (rec.hasDynamicExternalClick) {
            markRecordRead(rec);
            if (rec.options?.tapToDismiss !== false && !rec.dismissed) {
                dismissDesktopToast(rec, { reason: 'manual', markRead: true });
            }
            return;
        }

        // 3. 纯常驻进度通知（timeOut <= 0 且无外部点击程序）：不因误点关闭，由关闭按钮或 toastr.clear 控制
        if (rec.isTimeOutSticky) {
            return;
        }

        // 4. 普通定时通知：内部链接/按钮放行，其余按用户偏好清除或进入通知中心
        if (e.target.closest('a, button, input')) return;
        if (getClickAction() === 'open') {
            const targetId = rec.id;
            dismissDesktopToast(rec, { reason: 'manual', markRead: true });
            openNotificationCenter({ highlightId: targetId });
        } else {
            dismissDesktopToast(rec, { reason: 'manual', markRead: true });
        }
    });
}

/**
 * 第三方脚本在 toastr.info() 返回后再调用 $toast.on('click', fn) / card.addEventListener('click', fn)
 * 时，将其无损升级为持久交互通知（保留原 DOM 节点身份与全部事件监听）。
 */
function promoteToActionableToast(rec) {
    if (!rec || rec.dismissed || rec.isActionable) return;
    clearToastTimer(rec);
    rec.isActionable = true;
    rec.hasDynamicExternalClick = true;
    rec.isPersistent = true;
    rec.isSticky = true;
    rec.read = false;

    const card = rec.toastEl;
    if (!card || !card.isConnected) return;

    card.classList.add('is-sticky', 'is-actionable', 'is-clickable');
    card.classList.remove('has-fold');

    if (mobileCurrent === rec) {
        mobileCurrent = null;
        if (!stickyActive.includes(rec)) stickyActive.push(rec);
        ensureContainers();
        const slot = document.createElement('div');
        slot.className = 'st-nt-slot is-in';
        const inner = document.createElement('div');
        inner.className = 'st-nt-slot-inner';
        inner.appendChild(card);
        slot.appendChild(inner);
        rec.slotEl = slot;
        bindSlotClickDismiss(slot, card, rec);
        stickyListEl.appendChild(slot);
        card.classList.add('is-in');
        syncStackPopoverLayer({ promote: true });
        return;
    }

    const dIdx = desktopActive.indexOf(rec);
    if (dIdx >= 0) desktopActive.splice(dIdx, 1);
    if (!stickyActive.includes(rec)) stickyActive.push(rec);

    if (rec.slotEl && stickyListEl && rec.slotEl.parentElement !== stickyListEl) {
        stickyListEl.appendChild(rec.slotEl);
    }
    syncOverflowPill();
    syncStackPopoverLayer({ promote: true });
}

function attachDynamicClickWatcher(card, msgEl, rec) {
    if (!card || rec.isActionable) return;
    const origAdd = card.addEventListener.bind(card);
    card.addEventListener = function (type, listener, options) {
        if (type === 'click' && typeof listener === 'function' && !rec.dismissed && !rec.isActionable) {
            promoteToActionableToast(rec);
        }
        return origAdd(type, listener, options);
    };

    queueMicrotask(() => {
        if (rec.dismissed || rec.isActionable || !card.isConnected) return;
        if (
            typeof card.onclick === 'function' ||
            hasJQueryClickHandler(card) ||
            (msgEl && hasInteractiveElement(msgEl))
        ) {
            promoteToActionableToast(rec);
        }
    });
}

function buildDesktopToastSlot(rec) {
    const meta = LEVEL_META[rec.level] || LEVEL_META.info;
    const slot = document.createElement('div');
    slot.className = 'st-nt-slot';

    const inner = document.createElement('div');
    inner.className = 'st-nt-slot-inner';

    const isPureSticky = rec.isTimeOutSticky && !rec.isActionable;
    const isClickable = rec.isActionable || !isPureSticky;

    const card = document.createElement('div');
    card.className = `st-nt-card st-shell-root is-${rec.level}${rec.isPersistent ? ' is-sticky' : ''}${rec.isActionable ? ' is-actionable' : ''}${isClickable ? ' is-clickable' : ''}`;
    card.setAttribute('role', rec.level === 'error' || rec.level === 'warning' ? 'alert' : 'status');
    card.setAttribute('aria-live', rec.level === 'error' ? 'assertive' : 'polite');

    const showCopy = !isPureSticky;
    const showClose = rec.isActionable || !rec.isTimeOutSticky || rec.options?.closeButton !== false;

    card.innerHTML = `
        <span class="st-nt-bar" aria-hidden="true"></span>
        <span class="st-nt-ico" aria-hidden="true"><i class="${meta.icon}"></i></span>
        <div class="st-nt-body">
            <div class="st-nt-head">
                <span class="st-nt-title"></span>
                <span class="st-nt-head-meta"></span>
            </div>
            <div class="st-nt-msg"></div>
            <button type="button" class="st-nt-more-btn" hidden>展开</button>
        </div>
        <div class="st-nt-acts">
            ${
                showCopy
                    ? `<button type="button" class="st-nt-act" data-act="copy" title="复制内容" aria-label="复制内容">
                           <i class="fa-regular fa-copy"></i>
                       </button>`
                    : ''
            }
            ${
                showClose
                    ? `<button type="button" class="st-nt-act" data-act="close" title="关闭" aria-label="关闭">
                           <i class="fa-solid fa-xmark"></i>
                       </button>`
                    : ''
            }
        </div>`;

    const titleEl = card.querySelector('.st-nt-title');
    const headEl = card.querySelector('.st-nt-head');
    const msgEl = card.querySelector('.st-nt-msg');
    const moreBtn = card.querySelector('.st-nt-more-btn');

    if (rec.titleText) {
        if (!rec.escapeHtml && rec.rawTitle) {
            titleEl.innerHTML = rec.rawTitle;
        } else {
            titleEl.textContent = rec.titleText;
        }
    } else {
        headEl.classList.add('is-empty-title');
    }

    renderMessageInto(msgEl, rec, { allowLiveNode: true });

    if (!rec.isActionable && hasInteractiveElement(msgEl)) {
        rec.hasDynamicExternalClick = true;
        rec.isActionable = true;
        rec.isPersistent = true;
        rec.isSticky = true;
        card.classList.add('is-sticky', 'is-actionable', 'is-clickable');
    }

    if (rec.count > 1) {
        const dup = document.createElement('span');
        dup.className = 'st-nt-dup';
        dup.textContent = `×${rec.count}`;
        card.querySelector('.st-nt-head-meta')?.appendChild(dup);
    }

    const copyBtn = card.querySelector('[data-act="copy"]');
    copyBtn?.addEventListener('click', async e => {
        e.stopPropagation();
        const ok = await copyTextSilent(formatRecordCopyText(rec));
        if (ok) flashCopySuccess(copyBtn);
        markRecordRead(rec);
    });

    card.querySelector('[data-act="close"]')?.addEventListener('click', e => {
        e.stopPropagation();
        try {
            rec.options?.onCloseClick?.(e);
        } catch {
            /* 忽略 */
        }
        dismissDesktopToast(rec, { reason: 'manual', markRead: true });
    });

    moreBtn?.addEventListener('click', e => {
        e.stopPropagation();
        rec.expanded = !rec.expanded;
        msgEl.classList.toggle('is-expanded', rec.expanded);
        moreBtn.textContent = rec.expanded ? '收起' : '展开';
        if (rec.expanded) {
            pauseToastTimer(rec);
        } else {
            resumeToastTimer(rec, () => dismissDesktopToast(rec, { reason: 'timeout', markRead: false }));
        }
    });

    // 在父级 slot 绑定冒泡点击处理，保证外部监听先执行再关闭
    bindSlotClickDismiss(slot, card, rec);

    if (!isPureSticky) {
        card.addEventListener('mouseenter', () => pauseToastTimer(rec));
        card.addEventListener('mouseleave', () =>
            resumeToastTimer(rec, () => dismissDesktopToast(rec, { reason: 'timeout', markRead: false })),
        );

        let startX = 0;
        let startY = 0;
        let dragging = false;
        let lastDx = 0;
        card.addEventListener('pointerdown', e => {
            if (e.pointerType === 'mouse') return;
            if (e.target.closest('button, a, input, textarea, select')) return;
            startX = e.clientX;
            startY = e.clientY;
            dragging = true;
            lastDx = 0;
            pauseToastTimer(rec);
        });
        card.addEventListener('pointermove', e => {
            if (!dragging) return;
            const dx = e.clientX - startX;
            const dy = e.clientY - startY;
            if (Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy)) {
                lastDx = dx;
                card.style.transition = 'none';
                card.style.transform = `translate3d(${dx}px, 0, 0)`;
                card.style.opacity = String(Math.max(0.25, 1 - Math.abs(dx) / 220));
            }
        });
        const finishDrag = () => {
            if (!dragging) return;
            dragging = false;
            if (Math.abs(lastDx) > 72) {
                rec.suppressNextClick = true;
                dismissDesktopToast(rec, { reason: 'manual', markRead: true });
            } else {
                if (Math.abs(lastDx) > 12) rec.suppressNextClick = true;
                card.style.transition = '';
                card.style.transform = '';
                card.style.opacity = '';
                resumeToastTimer(rec, () => dismissDesktopToast(rec, { reason: 'timeout', markRead: false }));
            }
        };
        card.addEventListener('pointerup', finishDrag);
        card.addEventListener('pointercancel', finishDrag);
    }

    inner.appendChild(card);
    slot.appendChild(inner);
    rec.slotEl = slot;
    rec.toastEl = card;
    handleToRecord.set(card, rec);

    attachDynamicClickWatcher(card, msgEl, rec);

    requestAnimationFrame(() => {
        if (!msgEl.isConnected) return;
        if (!rec.isPersistent && msgEl.scrollHeight > msgEl.clientHeight + 4) {
            moreBtn.hidden = false;
        }
    });

    return slot;
}

function showDesktopToast(rec) {
    ensureContainers();
    pruneDetachedToasts();
    syncStackPositionAttr();

    if (rec.isPersistent) {
        stickyActive.push(rec);
        const slot = buildDesktopToastSlot(rec);
        stickyListEl.appendChild(slot);
        syncStackPopoverLayer({ promote: true });
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                slot.classList.add('is-in');
            });
        });
        try {
            rec.options?.onShown?.();
        } catch {
            /* 忽略 */
        }
        emitExternalSubscribe(rec, 'visible');
        return rec.toastEl;
    }

    while (desktopActive.length >= DESKTOP_MAX_VISIBLE) {
        const oldest = desktopActive[0];
        desktopOverflowCount += 1;
        dismissDesktopToast(oldest, { reason: 'evict', markRead: false });
    }

    desktopActive.push(rec);
    const slot = buildDesktopToastSlot(rec);
    const isBottom = stackEl.dataset.vEdge === 'bottom';
    if (isBottom) {
        normalListEl.appendChild(slot);
    } else {
        normalListEl.prepend(slot);
    }

    syncOverflowPill();
    syncStackPopoverLayer({ promote: true });
    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            slot.classList.add('is-in');
        });
    });

    startToastTimer(rec, () => dismissDesktopToast(rec, { reason: 'timeout', markRead: false }));
    try {
        rec.options?.onShown?.();
    } catch {
        /* 忽略 */
    }
    emitExternalSubscribe(rec, 'visible');
    return rec.toastEl;
}

/* ------------------------------------------------------------------ */
/* 手机端安卓风格顶部横幅（单条 + 折叠叠卡，上滑进入、左右滑动清除）     */
/* ------------------------------------------------------------------ */

function dismissMobileBanner({ reason = 'manual', markRead = true, swipeDir = 0 } = {}) {
    const rec = mobileCurrent;
    if (!rec) return;
    clearToastTimer(rec);
    rec.dismissed = true;
    mobileCurrent = null;

    if (reason === 'timeout') {
        markRecordMissed(rec);
    } else if (markRead) {
        markRecordRead(rec);
        mobileFoldedCount = 0;
    }

    const bannerEl = rec.toastEl;
    rec.toastEl = null;
    if (bannerEl && bannerEl.isConnected) {
        if (swipeDir !== 0) {
            bannerEl.style.transition = 'transform 180ms cubic-bezier(0.22, 1, 0.36, 1), opacity 160ms ease';
            bannerEl.style.transform = `translate3d(${swipeDir > 0 ? '110%' : '-110%'}, 0, 0)`;
            bannerEl.style.opacity = '0';
        } else {
            bannerEl.classList.remove('is-in');
            bannerEl.classList.add('is-out');
        }
        window.setTimeout(() => {
            bannerEl.remove();
            syncStackPopoverLayer();
        }, 200);
    } else {
        syncStackPopoverLayer();
    }

    try {
        rec.options?.onHidden?.();
    } catch {
        /* 忽略 */
    }
    emitExternalSubscribe(rec, 'hidden');
}

function handleMobileBannerTap(rec, event) {
    if (!rec || rec.dismissed) return;
    if (rec.suppressNextClick) {
        rec.suppressNextClick = false;
        return;
    }
    if (event?.target?.closest?.('[data-act="close"]')) return;
    if (isFormInputTarget(event?.target)) return;

    if (rec.hasExternalOnClick) {
        markRecordRead(rec);
        invokeExternalOnClick(rec, rec.toastEl, event);
        if (!rec.dismissed) {
            dismissMobileBanner({ reason: 'manual', markRead: true });
        }
        return;
    }
    if (rec.hasDynamicExternalClick) {
        markRecordRead(rec);
        if (rec.options?.tapToDismiss !== false && !rec.dismissed) {
            dismissMobileBanner({ reason: 'manual', markRead: true });
        }
        return;
    }
    if (event?.target?.closest?.('a, button, input')) return;
    if (getClickAction() === 'open') {
        const targetId = rec.id;
        dismissMobileBanner({ reason: 'manual', markRead: true });
        openNotificationCenter({ highlightId: targetId });
    } else {
        dismissMobileBanner({ reason: 'manual', markRead: true });
    }
}

function buildMobileBanner(rec) {
    const meta = LEVEL_META[rec.level] || LEVEL_META.info;
    const card = document.createElement('div');
    card.className = `st-nt-mob-card st-shell-root is-${rec.level}${mobileFoldedCount > 0 ? ' has-fold' : ''}`;
    card.setAttribute('role', rec.level === 'error' || rec.level === 'warning' ? 'alert' : 'status');
    card.setAttribute('aria-live', rec.level === 'error' ? 'assertive' : 'polite');

    const sourceLabel = rec.sourceTag || rec.origin?.shortLabel || meta.label;
    const foldBadgeHtml =
        mobileFoldedCount > 0
            ? `<span class="st-nt-mob-fold-badge">+${mobileFoldedCount}</span>`
            : rec.count > 1
              ? `<span class="st-nt-mob-fold-badge">×${rec.count}</span>`
              : '';

    card.innerHTML = `
        <div class="st-nt-mob-top">
            <span class="st-nt-mob-ico" aria-hidden="true"><i class="${meta.icon}"></i></span>
            <span class="st-nt-mob-meta">${escapeHtml(sourceLabel)} · 刚刚</span>
            <span class="st-nt-mob-right">
                ${foldBadgeHtml}
                <button type="button" class="st-nt-mob-close" data-act="close" aria-label="清除通知">
                    <i class="fa-solid fa-xmark"></i>
                </button>
            </span>
        </div>
        <div class="st-nt-mob-content">
            <div class="st-nt-mob-title"></div>
            <div class="st-nt-mob-msg"></div>
        </div>
        <div class="st-nt-mob-handle" aria-hidden="true"><span></span></div>`;

    const titleEl = card.querySelector('.st-nt-mob-title');
    const msgEl = card.querySelector('.st-nt-mob-msg');

    if (rec.titleText) {
        if (!rec.escapeHtml && rec.rawTitle) {
            titleEl.innerHTML = rec.rawTitle;
        } else {
            titleEl.textContent = rec.titleText;
        }
    } else {
        titleEl.hidden = true;
    }
    renderMessageInto(msgEl, rec, { allowLiveNode: true });

    card.querySelector('[data-act="close"]')?.addEventListener('click', e => {
        e.stopPropagation();
        try {
            rec.options?.onCloseClick?.(e);
        } catch {
            /* 忽略 */
        }
        if (mobileCurrent === rec) {
            dismissMobileBanner({ reason: 'manual', markRead: true });
        } else {
            dismissDesktopToast(rec, { reason: 'manual', markRead: true });
        }
    });

    // 触控手势：左右滑动清除；上滑/下拉进入通知中心并展开；点击交由标准 click 冒泡执行（确保外部回调先运行）
    let sx = 0;
    let sy = 0;
    let tracking = false;
    let axis = '';
    let lastDx = 0;
    let lastDy = 0;
    let moved = false;

    const onStart = (x, y, target) => {
        if (target?.closest('[data-act="close"]')) return;
        sx = x;
        sy = y;
        lastDx = 0;
        lastDy = 0;
        axis = '';
        moved = false;
        rec.suppressNextClick = false;
        tracking = true;
        pauseToastTimer(rec);
    };

    const onMove = (x, y, e) => {
        if (!tracking) return;
        const dx = x - sx;
        const dy = y - sy;
        if (!axis && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) {
            axis = Math.abs(dx) >= Math.abs(dy) ? 'x' : 'y';
            moved = true;
        }
        if (axis === 'x') {
            if (e.cancelable) e.preventDefault();
            lastDx = dx;
            card.style.transition = 'none';
            card.style.transform = `translate3d(${dx}px, 0, 0)`;
            card.style.opacity = String(Math.max(0.22, 1 - Math.abs(dx) / 220));
        } else if (axis === 'y') {
            if (e.cancelable) e.preventDefault();
            lastDy = dy;
            const damped = dy < 0 ? Math.max(-36, dy * 0.45) : Math.min(36, dy * 0.45);
            card.style.transition = 'none';
            card.style.transform = `translate3d(0, ${damped}px, 0)`;
        }
    };

    const onEnd = () => {
        if (!tracking) return;
        tracking = false;

        if (axis === 'x') {
            rec.suppressNextClick = true;
            if (Math.abs(lastDx) >= 56) {
                if (mobileCurrent === rec) {
                    dismissMobileBanner({ reason: 'manual', markRead: true, swipeDir: lastDx > 0 ? 1 : -1 });
                } else {
                    dismissDesktopToast(rec, { reason: 'manual', markRead: true });
                }
                return;
            }
            card.style.transition = '';
            card.style.transform = '';
            card.style.opacity = '';
            resumeToastTimer(rec, () => dismissMobileBanner({ reason: 'timeout', markRead: false }));
            return;
        }

        if (axis === 'y') {
            rec.suppressNextClick = true;
            card.style.transition = '';
            card.style.transform = '';
            if (lastDy <= -28 || lastDy >= 32) {
                const targetId = rec.id;
                if (mobileCurrent === rec) {
                    dismissMobileBanner({ reason: 'manual', markRead: true });
                } else {
                    dismissDesktopToast(rec, { reason: 'manual', markRead: true });
                }
                openNotificationCenter({ highlightId: targetId });
                return;
            }
            resumeToastTimer(rec, () => dismissMobileBanner({ reason: 'timeout', markRead: false }));
            return;
        }

        if (moved) {
            rec.suppressNextClick = true;
        }
    };

    card.addEventListener(
        'touchstart',
        e => {
            const t = e.touches?.[0];
            if (t) onStart(t.clientX, t.clientY, e.target);
        },
        { passive: true },
    );
    card.addEventListener(
        'touchmove',
        e => {
            const t = e.touches?.[0];
            if (t) onMove(t.clientX, t.clientY, e);
        },
        { passive: false },
    );
    card.addEventListener('touchend', onEnd, { passive: true });
    card.addEventListener('touchcancel', () => {
        tracking = false;
        card.style.transition = '';
        card.style.transform = '';
        card.style.opacity = '';
        resumeToastTimer(rec, () => dismissMobileBanner({ reason: 'timeout', markRead: false }));
    });

    rec.toastEl = card;
    handleToRecord.set(card, rec);
    attachDynamicClickWatcher(card, msgEl, rec);
    return card;
}

function showMobileBanner(rec) {
    ensureContainers();
    pruneDetachedToasts();
    syncStackPositionAttr();

    if (rec.isPersistent) {
        stickyActive.push(rec);
        const slot = buildDesktopToastSlot(rec);
        stickyListEl.appendChild(slot);
        syncStackPopoverLayer({ promote: true });
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                slot.classList.add('is-in');
            });
        });
        try {
            rec.options?.onShown?.();
        } catch {
            /* 忽略 */
        }
        emitExternalSubscribe(rec, 'visible');
        return rec.toastEl;
    }

    if (mobileCurrent && mobileCurrent !== rec) {
        const prev = mobileCurrent;
        clearToastTimer(prev);
        prev.dismissed = true;
        markRecordMissed(prev);
        mobileFoldedCount += 1;
        prev.toastEl?.remove();
        prev.toastEl = null;
        mobileCurrent = null;
    }

    mobileCurrent = rec;
    mobileHostEl.textContent = '';
    const card = buildMobileBanner(rec);
    mobileHostEl.appendChild(card);

    syncStackPopoverLayer({ promote: true });
    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            card.classList.add('is-in');
        });
    });

    startToastTimer(rec, () => dismissMobileBanner({ reason: 'timeout', markRead: false }));
    try {
        rec.options?.onShown?.();
    } catch {
        /* 忽略 */
    }
    emitExternalSubscribe(rec, 'visible');
    return card;
}

/* ------------------------------------------------------------------ */
/* 统一发通知入口（代理 toastr.info / success / warning / error）       */
/* ------------------------------------------------------------------ */

function dispatchToast(level, message, title, optionsOverride) {
    let rawTitle = title;
    let optsOver = optionsOverride;
    if (rawTitle && typeof rawTitle === 'object' && !optsOver && !isHtmlElement(rawTitle) && !rawTitle.jquery) {
        optsOver = rawTitle;
        rawTitle = '';
    }

    const baseOpts = (globalThis.toastr && globalThis.toastr.options) || origOptionsRef || {};
    const opts = { ...baseOpts, ...(optsOver || {}) };
    const meta = LEVEL_META[level] || LEVEL_META.info;

    const escapeFlag = opts.escapeHtml !== undefined ? Boolean(opts.escapeHtml) : true;
    const isDomMessage = Boolean(
        isHtmlElement(message) || (message && typeof message === 'object' && message.jquery && message[0]),
    );
    const domMessageNode = isDomMessage ? unwrapDomNode(message) : null;
    const titleText = extractPlainText(rawTitle, !escapeFlag);
    const rawTitleStr = typeof rawTitle === 'string' ? rawTitle : '';

    // 识别酒馆斜杠命令报错（其原 onclick 仅打开简陋原生详情弹窗，直接收归通知中心展开查看）
    const isSlashError = SLASH_ERROR_TITLES.has(titleText);

    let rawHtml = !isDomMessage && typeof message === 'string' ? message : '';
    if (isSlashError && rawHtml) {
        rawHtml = sanitizeSlashErrorHtml(rawHtml);
    }

    const parsed = extractStructuredMessage(isDomMessage ? domMessageNode : rawHtml, { isHtml: !escapeFlag || isDomMessage });
    const plainText = parsed.plainText;

    const rawTimeOut = optsOver && optsOver.timeOut !== undefined ? optsOver.timeOut : opts.timeOut;
    const isTimeOutSticky =
        rawTimeOut === false ||
        rawTimeOut === null ||
        (rawTimeOut !== undefined && Number.isFinite(Number(rawTimeOut)) && Number(rawTimeOut) <= 0);

    // 仅非斜杠命令报错的外部交互回调走原 onclick，同时识别内含交互控件/绑定事件的通知
    const hasExternalOnClick = typeof opts.onclick === 'function' && !isSlashError;
    const hasDynamicExternalClick =
        !isSlashError &&
        (isDomMessage ? hasInteractiveElement(domMessageNode) : hasInteractiveRawHtml(rawHtml, escapeFlag));
    const isActionable = hasExternalOnClick || hasDynamicExternalClick;
    // 带可执行动作的通知与显式 timeOut <= 0 通知一律持久显示，不自动超时、不被挤出或免打扰吞掉
    const isPersistent = isTimeOutSticky || isActionable;

    let durationMs = meta.defaultTimeout;
    if (!isPersistent && optsOver && Number.isFinite(Number(optsOver.timeOut)) && Number(optsOver.timeOut) > 0) {
        durationMs = Math.max(Number(optsOver.timeOut), level === 'error' ? 7000 : 2000);
    }
    const extendedMs =
        Number.isFinite(Number(opts.extendedTimeOut)) && Number(opts.extendedTimeOut) > 0
            ? Math.min(Number(opts.extendedTimeOut), 4000)
            : 1800;

    const origin = captureOriginContext();
    const sourceTag = extractSourceTag(titleText, plainText);

    if (opts.positionClass && VALID_POSITIONS.has(opts.positionClass)) {
        currentPositionClass = opts.positionClass;
    }

    // 相同内容的可执行持久通知原地刷新回调与计数，避免切换预设等操作反复堆叠重复卡片
    if (isActionable && hasExternalOnClick && !isDomMessage && (titleText || plainText)) {
        pruneDetachedToasts();
        const existingActionable = findActiveActionableDuplicate(level, titleText, plainText);
        if (existingActionable) {
            existingActionable.options = opts;
            existingActionable.hasExternalOnClick = hasExternalOnClick;
            existingActionable.count += 1;
            existingActionable.timestamp = Date.now();
            existingActionable.origin = origin;
            updateDesktopToastCountBadge(existingActionable);
            const hIdx = history.indexOf(existingActionable);
            if (hIdx > 0) {
                history.splice(hIdx, 1);
                history.unshift(existingActionable);
            }
            syncStackPopoverLayer({ promote: true });
            if (centerOpen) renderCenterList();
            return wrapAsJQueryHandle(existingActionable.toastEl);
        }
    }

    if (!isPersistent && !isActionable && (titleText || plainText)) {
        const dup = findRecentDuplicate(level, titleText, plainText);
        if (dup) {
            const existing = dup.record;
            existing.count += 1;
            existing.timestamp = Date.now();
            existing.origin = origin;
            const hIdx = history.indexOf(existing);
            if (hIdx > 0) {
                history.splice(hIdx, 1);
                history.unshift(existing);
            }
            if (dup.isVisible && existing.toastEl) {
                if (isMobileViewport()) {
                    const badge = existing.toastEl.querySelector('.st-nt-mob-fold-badge');
                    if (badge && mobileFoldedCount === 0) {
                        badge.textContent = `×${existing.count}`;
                    } else if (!badge) {
                        const span = document.createElement('span');
                        span.className = 'st-nt-mob-fold-badge';
                        span.textContent = `×${existing.count}`;
                        existing.toastEl.querySelector('.st-nt-mob-right')?.prepend(span);
                    }
                    startToastTimer(existing, () => dismissMobileBanner({ reason: 'timeout', markRead: false }), durationMs);
                } else {
                    updateDesktopToastCountBadge(existing);
                    startToastTimer(
                        existing,
                        () => dismissDesktopToast(existing, { reason: 'timeout', markRead: false }),
                        durationMs,
                    );
                }
                if (centerOpen) renderCenterList();
                return wrapAsJQueryHandle(existing.toastEl);
            }
        }
    }

    seqId += 1;
    const rec = {
        id: seqId,
        level,
        titleText,
        rawTitle: rawTitleStr,
        plainText,
        hasPre: parsed.hasPre,
        codeBlock: parsed.codeBlock,
        summaryLines: parsed.summaryLines,
        rawHtml,
        rawMessage: message,
        domMessageNode,
        escapeHtml: escapeFlag,
        isTimeOutSticky,
        isActionable,
        isPersistent,
        isSticky: isPersistent,
        hasExternalOnClick,
        hasDynamicExternalClick,
        options: opts,
        durationMs,
        remainingMs: durationMs,
        extendedMs,
        timestamp: Date.now(),
        origin,
        sourceTag,
        count: 1,
        read: isTimeOutSticky && !isActionable,
        missed: false,
        dismissed: false,
        expanded: false,
        suppressNextClick: false,
        timerId: 0,
        timerStartedAt: 0,
        slotEl: null,
        toastEl: null,
    };

    if (!isTimeOutSticky || isActionable) {
        pushToHistory(rec);
    }

    const prefs = getPrefs();
    if (prefs.notifDnd && !isPersistent && level !== 'error') {
        markRecordMissed(rec);
        const dummy = document.createElement('div');
        handleToRecord.set(dummy, rec);
        return wrapAsJQueryHandle(dummy);
    }

    const node = isMobileViewport() ? showMobileBanner(rec) : showDesktopToast(rec);
    return wrapAsJQueryHandle(node);
}

function clearToasts(toastHandle) {
    if (toastHandle) {
        const node = unwrapDomNode(toastHandle);
        const rec = node ? handleToRecord.get(node) : null;
        if (rec) {
            if (mobileCurrent === rec) {
                dismissMobileBanner({ reason: 'api', markRead: true });
            } else {
                dismissDesktopToast(rec, { reason: 'api', markRead: true });
            }
            return;
        }
    }
    for (const item of [...desktopActive]) {
        dismissDesktopToast(item, { reason: 'api', markRead: true });
    }
    for (const item of [...stickyActive]) {
        dismissDesktopToast(item, { reason: 'api', markRead: true });
    }
    if (mobileCurrent) {
        dismissMobileBanner({ reason: 'api', markRead: true });
    }
    desktopOverflowCount = 0;
    mobileFoldedCount = 0;
    syncOverflowPill();
}

/* ------------------------------------------------------------------ */
/* 通知中心（精简清爽布局：桌面右侧抽屉 / 手机底部抽屉）                 */
/* ------------------------------------------------------------------ */

function ensureContainers() {
    if (!stackEl || !stackEl.isConnected) {
        stackEl = document.createElement('div');
        stackEl.id = 'st-notif-stack';
        stackEl.className = 'is-empty';
        if (typeof stackEl.showPopover === 'function') {
            stackEl.setAttribute('popover', 'manual');
        }
        stackEl.innerHTML = `
            <div class="st-nt-sticky-list"></div>
            <div class="st-nt-normal-list"></div>
            <button type="button" class="st-nt-overflow-pill st-shell-root" hidden>
                <i class="fa-regular fa-bell" aria-hidden="true"></i>
                <span class="st-nt-ovf-txt"></span>
            </button>
            <div class="st-nt-mob-host"></div>`;
        document.body.appendChild(stackEl);
        stickyListEl = stackEl.querySelector('.st-nt-sticky-list');
        normalListEl = stackEl.querySelector('.st-nt-normal-list');
        overflowPillEl = stackEl.querySelector('.st-nt-overflow-pill');
        mobileHostEl = stackEl.querySelector('.st-nt-mob-host');

        overflowPillEl.addEventListener('click', () => {
            openNotificationCenter();
        });
        // 手机横幅点击统一在父级 mobileHostEl 冒泡阶段处理，确保外部绑定在卡片上的 click 先执行再关闭
        mobileHostEl.addEventListener('click', e => {
            if (!mobileCurrent || mobileCurrent.dismissed) return;
            handleMobileBannerTap(mobileCurrent, e);
        });
        syncStackPositionAttr();
    }

    if (!centerEl || !centerEl.isConnected) {
        centerEl = document.createElement('div');
        centerEl.id = 'st-notif-center';
        centerEl.className = 'st-shell-root';
        centerEl.setAttribute('role', 'dialog');
        centerEl.setAttribute('aria-modal', 'true');
        centerEl.setAttribute('aria-label', '通知中心');
        centerEl.setAttribute('aria-hidden', 'true');
        centerEl.innerHTML = `
            <div class="st-nc-veil" data-act="close"></div>
            <aside class="st-nc-panel">
                <div class="st-nc-grab" aria-hidden="true"><span></span></div>
                <header class="st-nc-head">
                    <div class="st-nc-head-left">
                        <h2 class="st-nc-title">通知</h2>
                        <span class="st-nc-total" hidden>0</span>
                    </div>
                    <div class="st-nc-head-acts">
                        <button type="button" class="st-nc-ico-btn" data-act="toggle-search" title="搜索通知" aria-label="搜索通知">
                            <i class="fa-solid fa-magnifying-glass"></i>
                        </button>
                        <button type="button" class="st-nc-ico-btn" data-act="toggle-badge" title="未读红点提示" aria-label="未读红点提示">
                            <i class="fa-solid fa-bell"></i>
                        </button>
                        <button type="button" class="st-nc-ico-btn" data-act="clear-all" title="清空全部" aria-label="清空全部">
                            <i class="fa-regular fa-trash-can"></i>
                        </button>
                        <button type="button" class="st-nc-ico-btn" data-act="close" title="关闭" aria-label="关闭">
                            <i class="fa-solid fa-xmark"></i>
                        </button>
                    </div>
                </header>

                <div class="st-nc-bar">
                    <div class="st-nc-tabs" role="tablist" aria-label="按类型筛选">
                        <button type="button" class="st-nc-tab is-active" data-level="all">全部</button>
                        <button type="button" class="st-nc-tab is-err" data-level="error">错误<em hidden>0</em></button>
                        <button type="button" class="st-nc-tab is-warn" data-level="warning">警告<em hidden>0</em></button>
                        <button type="button" class="st-nc-tab" data-level="info">提示<em hidden>0</em></button>
                        <button type="button" class="st-nc-tab" data-level="success">成功<em hidden>0</em></button>
                    </div>
                    <div class="st-nc-bar-right">
                        <button type="button" class="st-nc-err-copy" data-act="copy-errors" title="复制全部报错" hidden>
                            <i class="fa-regular fa-copy" aria-hidden="true"></i>
                            <span>复制报错</span>
                        </button>
                        <select class="st-nc-origin-select" aria-label="按来源筛选" hidden></select>
                    </div>
                </div>

                <div class="st-nc-search-row" hidden>
                    <label class="st-nc-search">
                        <i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
                        <input type="search" class="st-nc-search-input" placeholder="搜索通知…" autocomplete="off" spellcheck="false">
                        <button type="button" class="st-nc-search-clear" hidden aria-label="清空搜索"><i class="fa-solid fa-xmark"></i></button>
                    </label>
                </div>

                <div class="st-nc-list" role="log" aria-live="polite"></div>
            </aside>`;
        document.body.appendChild(centerEl);
        bindCenterEvents();
    }
}

function syncCenterToolbarButtons() {
    if (!centerEl) return;
    const p = getPrefs();
    const searchBtn = centerEl.querySelector('[data-act="toggle-search"]');
    const searchRow = centerEl.querySelector('.st-nc-search-row');
    const badgeBtn = centerEl.querySelector('[data-act="toggle-badge"]');

    if (searchBtn) searchBtn.classList.toggle('is-active', centerSearchOpen);
    if (searchRow) searchRow.hidden = !centerSearchOpen;

    if (badgeBtn) {
        const on = p.notifShowBadge !== false;
        badgeBtn.classList.toggle('is-active', on);
        badgeBtn.title = on ? '未读红点已开启' : '未读红点已关闭';
        badgeBtn.setAttribute('aria-pressed', String(on));
        const ico = badgeBtn.querySelector('i');
        if (ico) ico.className = on ? 'fa-solid fa-bell' : 'fa-regular fa-bell-slash';
    }
}

function bindCenterEvents() {
    if (!centerEl) return;

    centerEl.addEventListener('click', async e => {
        const actEl = e.target.closest('[data-act]');
        if (actEl) {
            const act = actEl.dataset.act;
            if (act === 'close') {
                closeNotificationCenter();
                return;
            }
            if (act === 'toggle-search') {
                centerSearchOpen = !centerSearchOpen;
                syncCenterToolbarButtons();
                const input = centerEl.querySelector('.st-nc-search-input');
                if (centerSearchOpen) {
                    requestAnimationFrame(() => input?.focus());
                } else if (centerQuery) {
                    centerQuery = '';
                    if (input) input.value = '';
                    const clr = centerEl.querySelector('.st-nc-search-clear');
                    if (clr) clr.hidden = true;
                    renderCenterList();
                }
                return;
            }
            if (act === 'toggle-badge') {
                const cur = getPrefs().notifShowBadge !== false;
                setPref('notifShowBadge', !cur);
                syncCenterToolbarButtons();
                notifyBadgeState();
                return;
            }
            if (act === 'clear-all') {
                history.length = 0;
                desktopOverflowCount = 0;
                mobileFoldedCount = 0;
                centerFreshIds.clear();
                centerHighlightId = 0;
                syncOverflowPill();
                notifyBadgeState();
                renderCenterList();
                return;
            }
            if (act === 'copy-errors') {
                const errs = history.filter(item => item.level === 'error');
                if (errs.length === 0) return;
                const payload = errs.map(formatErrorReportLine).join('\n\n');
                const ok = await copyTextSilent(payload);
                if (ok) flashCopySuccess(actEl);
                return;
            }
            if (act === 'run-item') {
                const id = Number(actEl.dataset.id);
                const rec = history.find(item => item.id === id);
                if (!rec || !rec.hasExternalOnClick) return;
                markRecordRead(rec);
                invokeExternalOnClick(rec, rec.toastEl, e);
                if (!rec.dismissed && rec.toastEl) {
                    if (mobileCurrent === rec) {
                        dismissMobileBanner({ reason: 'manual', markRead: true });
                    } else {
                        dismissDesktopToast(rec, { reason: 'manual', markRead: true });
                    }
                }
                closeNotificationCenter();
                return;
            }
            if (act === 'copy-item') {
                const id = Number(actEl.dataset.id);
                const rec = history.find(item => item.id === id);
                if (!rec) return;
                const ok = await copyTextSilent(formatRecordCopyText(rec));
                if (ok) flashCopySuccess(actEl);
                return;
            }
            if (act === 'del-item') {
                const id = Number(actEl.dataset.id);
                const idx = history.findIndex(item => item.id === id);
                if (idx >= 0) {
                    history.splice(idx, 1);
                    if (centerHighlightId === id) centerHighlightId = 0;
                    notifyBadgeState();
                    renderCenterList();
                }
                return;
            }
            if (act === 'toggle-expand') {
                const card = actEl.closest('.st-nc-item');
                const msg = card?.querySelector('.st-nc-item-msg');
                if (!msg) return;
                const expanded = !msg.classList.contains('is-expanded');
                msg.classList.toggle('is-expanded', expanded);
                actEl.textContent = expanded ? '收起' : '展开';
                return;
            }
        }

        const tabEl = e.target.closest('.st-nc-tab[data-level]');
        if (tabEl) {
            centerFilterLevel = tabEl.dataset.level || 'all';
            renderCenterList();
        }
    });

    const searchInput = centerEl.querySelector('.st-nc-search-input');
    const searchClear = centerEl.querySelector('.st-nc-search-clear');
    searchInput?.addEventListener('input', () => {
        centerQuery = searchInput.value.trim();
        if (searchClear) searchClear.hidden = !centerQuery;
        renderCenterList();
    });
    searchClear?.addEventListener('click', () => {
        centerQuery = '';
        if (searchInput) searchInput.value = '';
        searchClear.hidden = true;
        renderCenterList();
        searchInput?.focus();
    });

    const originSelect = centerEl.querySelector('.st-nc-origin-select');
    originSelect?.addEventListener('change', () => {
        centerFilterOrigin = originSelect.value || 'all';
        renderCenterList();
    });

    // 手机底部抽屉顶部抓手向下滑关闭
    const grabEl = centerEl.querySelector('.st-nc-grab');
    const panelEl = centerEl.querySelector('.st-nc-panel');
    if (grabEl && panelEl) {
        let sy = 0;
        let dy = 0;
        let dragging = false;
        grabEl.addEventListener(
            'touchstart',
            e => {
                const t = e.touches?.[0];
                if (!t || !isMobileViewport()) return;
                sy = t.clientY;
                dy = 0;
                dragging = true;
                panelEl.style.transition = 'none';
            },
            { passive: true },
        );
        grabEl.addEventListener(
            'touchmove',
            e => {
                if (!dragging) return;
                const t = e.touches?.[0];
                if (!t) return;
                dy = Math.max(0, t.clientY - sy);
                if (dy > 0 && e.cancelable) e.preventDefault();
                panelEl.style.transform = `translate3d(0, ${dy}px, 0)`;
            },
            { passive: false },
        );
        const endGrab = () => {
            if (!dragging) return;
            dragging = false;
            panelEl.style.transition = '';
            panelEl.style.transform = '';
            if (dy >= 72) {
                closeNotificationCenter();
            }
        };
        grabEl.addEventListener('touchend', endGrab, { passive: true });
        grabEl.addEventListener('touchcancel', endGrab, { passive: true });
    }
}

function syncOriginFilterOptions() {
    const sel = centerEl?.querySelector('.st-nc-origin-select');
    if (!sel) return;
    const originsMap = new Map();
    for (const item of history) {
        const key = item.origin?.key || 'shelf';
        if (!originsMap.has(key)) {
            originsMap.set(key, item.origin?.shortLabel || item.origin?.label || '首页');
        }
    }

    // 仅在存在多个来源时显示来源筛选，避免单来源时占空间
    if (originsMap.size < 2) {
        centerFilterOrigin = 'all';
        sel.hidden = true;
        return;
    }

    const opts = [{ value: 'all', label: '全部来源' }];
    for (const [key, label] of originsMap.entries()) {
        opts.push({ value: key, label });
    }

    if (centerFilterOrigin !== 'all' && !originsMap.has(centerFilterOrigin)) {
        centerFilterOrigin = 'all';
    }

    sel.innerHTML = opts
        .map(o => `<option value="${escapeHtml(o.value)}">${escapeHtml(o.label)}</option>`)
        .join('');
    sel.value = centerFilterOrigin;
    sel.hidden = false;
}

function renderCenterList() {
    if (!centerEl) return;

    const totalEl = centerEl.querySelector('.st-nc-total');
    if (totalEl) {
        totalEl.hidden = history.length === 0;
        totalEl.textContent = String(history.length);
    }

    const counts = { all: history.length, error: 0, warning: 0, info: 0, success: 0 };
    for (const item of history) {
        if (Object.hasOwn(counts, item.level)) counts[item.level] += 1;
    }
    for (const tab of centerEl.querySelectorAll('.st-nc-tab[data-level]')) {
        const lvl = tab.dataset.level;
        tab.classList.toggle('is-active', lvl === centerFilterLevel);
        const em = tab.querySelector('em');
        if (em) {
            const cnt = counts[lvl] || 0;
            em.hidden = cnt === 0;
            em.textContent = String(cnt);
        }
    }

    const copyErrBtn = centerEl.querySelector('[data-act="copy-errors"]');
    if (copyErrBtn) copyErrBtn.hidden = counts.error === 0;

    syncOriginFilterOptions();

    const q = centerQuery.toLowerCase();
    const filtered = history.filter(item => {
        if (centerFilterLevel !== 'all' && item.level !== centerFilterLevel) return false;
        if (centerFilterOrigin !== 'all' && item.origin?.key !== centerFilterOrigin) return false;
        if (q) {
            const hay = `${item.titleText}\n${item.plainText}\n${item.origin?.label || ''}\n${item.sourceTag || ''}`.toLowerCase();
            if (!hay.includes(q)) return false;
        }
        return true;
    });

    const listEl = centerEl.querySelector('.st-nc-list');
    if (!listEl) return;

    if (filtered.length === 0) {
        listEl.innerHTML = `
            <div class="st-nc-empty">
                <i class="fa-regular fa-bell-slash" aria-hidden="true"></i>
                <p>${history.length === 0 ? '暂无通知' : '无匹配通知'}</p>
            </div>`;
        return;
    }

    const frag = document.createDocumentFragment();
    for (const item of filtered) {
        const meta = LEVEL_META[item.level] || LEVEL_META.info;
        const card = document.createElement('article');
        const isFresh = centerFreshIds.has(item.id);
        const isHighlight = centerHighlightId === item.id;
        card.className = `st-nc-item is-${item.level}${isFresh ? ' is-fresh' : ''}${isHighlight ? ' is-highlight' : ''}`;
        card.dataset.id = String(item.id);

        const heading = item.titleText || meta.label;
        const dupHtml = item.count > 1 ? `<span class="st-nc-dup">×${item.count}</span>` : '';
        const originLabel = item.origin?.shortLabel || item.origin?.label || '首页';

        card.innerHTML = `
            <span class="st-nc-item-bar" aria-hidden="true"></span>
            <div class="st-nc-item-main">
                <div class="st-nc-item-head">
                    <span class="st-nc-item-ico" aria-hidden="true"><i class="${meta.icon}"></i></span>
                    <span class="st-nc-item-title">${escapeHtml(heading)}</span>
                    ${dupHtml}
                    <span class="st-nc-item-meta">${escapeHtml(originLabel)} · <time title="${escapeHtml(formatExactTime(item.timestamp))}">${escapeHtml(formatRelTime(item.timestamp))}</time></span>
                    <div class="st-nc-item-acts">
                        ${
                            item.hasExternalOnClick
                                ? `<button type="button" class="st-nc-act is-run" data-act="run-item" data-id="${item.id}" title="执行操作" aria-label="执行操作">
                                       <i class="fa-solid fa-play"></i>
                                   </button>`
                                : ''
                        }
                        <button type="button" class="st-nc-act" data-act="copy-item" data-id="${item.id}" title="复制" aria-label="复制">
                            <i class="fa-regular fa-copy"></i>
                        </button>
                        <button type="button" class="st-nc-act" data-act="del-item" data-id="${item.id}" title="删除" aria-label="删除">
                            <i class="fa-solid fa-xmark"></i>
                        </button>
                    </div>
                </div>
                <div class="st-nc-item-msg${isHighlight ? ' is-expanded' : ''}"></div>
                <button type="button" class="st-nc-expand-btn" data-act="toggle-expand" hidden>${isHighlight ? '收起' : '展开'}</button>
            </div>`;

        const msgEl = card.querySelector('.st-nc-item-msg');
        if (item.hasPre) {
            msgEl.classList.add('is-rich');
            if (item.summaryLines?.length) {
                const s = document.createElement('div');
                s.className = 'st-nc-summary';
                s.textContent = item.summaryLines.join('\n');
                msgEl.appendChild(s);
            }
            if (item.codeBlock) {
                const pre = document.createElement('pre');
                pre.className = 'st-nc-pre';
                pre.textContent = item.codeBlock;
                msgEl.appendChild(pre);
            }
        } else {
            const bodyText = item.domMessageNode ? extractPlainText(item.domMessageNode, true) : item.plainText;
            if (bodyText) {
                msgEl.textContent = bodyText;
            } else {
                msgEl.hidden = true;
            }
        }

        frag.appendChild(card);
    }

    listEl.textContent = '';
    listEl.appendChild(frag);

    requestAnimationFrame(() => {
        if (!listEl.isConnected) return;
        for (const card of listEl.querySelectorAll('.st-nc-item')) {
            const msg = card.querySelector('.st-nc-item-msg');
            const btn = card.querySelector('.st-nc-expand-btn');
            if (!msg || !btn || msg.hidden) continue;
            if (!msg.classList.contains('is-expanded') && msg.scrollHeight > msg.clientHeight + 4) {
                btn.hidden = false;
            }
        }
        if (centerHighlightId) {
            const hl = listEl.querySelector(`.st-nc-item[data-id="${centerHighlightId}"]`);
            hl?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        }
    });
}

export function openNotificationCenter({ highlightId = 0 } = {}) {
    if (!mounted || getPrefs().modernNotifications === false) return;
    ensureContainers();

    centerFreshIds = new Set(history.filter(item => item.missed && !item.read).map(item => item.id));
    centerHighlightId = highlightId || 0;
    if (highlightId) {
        centerFilterLevel = 'all';
        centerFilterOrigin = 'all';
        centerQuery = '';
        centerSearchOpen = false;
        const input = centerEl.querySelector('.st-nc-search-input');
        const clr = centerEl.querySelector('.st-nc-search-clear');
        if (input) input.value = '';
        if (clr) clr.hidden = true;
    }

    markAllRead();
    syncCenterToolbarButtons();
    renderCenterList();

    centerOpen = true;
    centerEl.classList.add('is-open');
    centerEl.setAttribute('aria-hidden', 'false');
    syncModalOpenClass();

    clearInterval(centerTimeTicker);
    centerTimeTicker = window.setInterval(() => {
        if (!centerOpen || !centerEl) return;
        for (const itemEl of centerEl.querySelectorAll('.st-nc-item[data-id]')) {
            const id = Number(itemEl.dataset.id);
            const rec = history.find(r => r.id === id);
            const timeEl = itemEl.querySelector('.st-nc-item-meta time');
            if (rec && timeEl) timeEl.textContent = formatRelTime(rec.timestamp);
        }
    }, 30000);
}

export function closeNotificationCenter() {
    if (!centerOpen) return;
    centerOpen = false;
    centerHighlightId = 0;
    centerFreshIds.clear();
    clearInterval(centerTimeTicker);
    centerTimeTicker = 0;
    centerEl?.classList.remove('is-open');
    centerEl?.setAttribute('aria-hidden', 'true');
    syncModalOpenClass();
}

export function isNotificationCenterOpen() {
    return centerOpen;
}

export function handleNotificationCenterBack() {
    if (!centerOpen) return false;
    closeNotificationCenter();
    return true;
}

/* ------------------------------------------------------------------ */
/* 原位安装 / 卸载 window.toastr 代理                                  */
/* ------------------------------------------------------------------ */

function installToastrProxy() {
    if (proxyInstalled) return;
    const t = globalThis.toastr;
    if (!t || typeof t !== 'object') return;

    origToastr = {
        info: t.info,
        success: t.success,
        warning: t.warning,
        error: t.error,
        clear: t.clear,
        remove: t.remove,
        subscribe: t.subscribe,
        getContainer: t.getContainer,
    };
    origOptionsRef = t.options || {};
    currentPositionClass = getNativeToastPosition();

    t.info = (msg, title, opts) => dispatchToast('info', msg, title, opts);
    t.success = (msg, title, opts) => dispatchToast('success', msg, title, opts);
    t.warning = (msg, title, opts) => dispatchToast('warning', msg, title, opts);
    t.error = (msg, title, opts) => dispatchToast('error', msg, title, opts);
    t.clear = (toast, opts) => clearToasts(toast, opts);
    t.remove = toast => clearToasts(toast);
    t.subscribe = fn => {
        if (typeof fn === 'function') externalSubscribers.add(fn);
    };
    t.getContainer = (opts, create) => {
        if (stackEl && stackEl.isConnected) return wrapAsJQueryHandle(stackEl);
        return typeof origToastr?.getContainer === 'function'
            ? origToastr.getContainer.call(t, opts, create)
            : wrapAsJQueryHandle(document.body);
    };

    proxyInstalled = true;
}

function uninstallToastrProxy() {
    if (!proxyInstalled || !origToastr) return;
    const t = globalThis.toastr;
    if (t && typeof t === 'object') {
        t.info = origToastr.info;
        t.success = origToastr.success;
        t.warning = origToastr.warning;
        t.error = origToastr.error;
        t.clear = origToastr.clear;
        t.remove = origToastr.remove;
        t.subscribe = origToastr.subscribe;
        t.getContainer = origToastr.getContainer;
    }
    origToastr = null;
    origOptionsRef = null;
    proxyInstalled = false;
}

function bindNativePositionListener() {
    unbindNativePositionListener();
    const sel = document.getElementById('toastr_position');
    if (!sel) return;
    boundPosEl = sel;
    boundPosHandler = () => {
        currentPositionClass = normalizePositionClass(sel.value);
        syncStackPositionAttr();
    };
    sel.addEventListener('change', boundPosHandler);
}

function unbindNativePositionListener() {
    if (boundPosEl && boundPosHandler) {
        boundPosEl.removeEventListener('change', boundPosHandler);
    }
    boundPosEl = null;
    boundPosHandler = null;
}

function activateModernNotifications() {
    document.body?.classList.add('st-notif-on');
    ensureContainers();
    installToastrProxy();
    bindNativePositionListener();
    currentPositionClass = getNativeToastPosition();
    syncStackPositionAttr();
    notifyBadgeState();
}

function deactivateModernNotifications() {
    closeNotificationCenter();
    clearToasts();
    uninstallToastrProxy();
    unbindNativePositionListener();
    document.body?.classList.remove('st-notif-on');
    if (stackEl) {
        try {
            if (typeof stackEl.hidePopover === 'function' && stackEl.matches(':popover-open')) {
                stackEl.hidePopover();
            }
        } catch {
            /* 忽略 */
        }
        stackEl.remove();
        stackEl = null;
        stickyListEl = null;
        normalListEl = null;
        overflowPillEl = null;
        mobileHostEl = null;
    }
    if (centerEl) {
        centerEl.remove();
        centerEl = null;
    }
    notifyBadgeState();
}

/* ------------------------------------------------------------------ */
/* 生命周期挂载 / 卸载                                                 */
/* ------------------------------------------------------------------ */

export function mountNotifications() {
    if (mounted) return;
    mounted = true;
    lastMobileViewport = isMobileViewport();

    if (getPrefs().modernNotifications !== false) {
        activateModernNotifications();
    } else {
        document.body?.classList.remove('st-notif-on');
        notifyBadgeState();
    }

    unsubPrefs?.();
    unsubPrefs = onPrefsChange(prefs => {
        if (!mounted) return;
        const enabled = prefs?.modernNotifications !== false;
        if (enabled && !proxyInstalled) {
            activateModernNotifications();
        } else if (!enabled && proxyInstalled) {
            deactivateModernNotifications();
        } else {
            syncCenterToolbarButtons();
            notifyBadgeState();
        }
    });

    boundResizeHandler = () => {
        const nowMob = isMobileViewport();
        syncStackPositionAttr();
        if (nowMob !== lastMobileViewport) {
            lastMobileViewport = nowMob;
            for (const item of [...desktopActive]) {
                dismissDesktopToast(item, { reason: 'api', markRead: false });
            }
            if (mobileCurrent) {
                dismissMobileBanner({ reason: 'api', markRead: false });
            }
        }
    };
    window.addEventListener('resize', boundResizeHandler, { passive: true });

    boundKeydownHandler = e => {
        if (e.key === 'Escape' && centerOpen) {
            e.preventDefault();
            e.stopPropagation();
            closeNotificationCenter();
        }
    };
    document.addEventListener('keydown', boundKeydownHandler, true);
}

export function unmountNotifications() {
    if (!mounted) return;
    mounted = false;
    unsubPrefs?.();
    unsubPrefs = null;
    if (boundResizeHandler) {
        window.removeEventListener('resize', boundResizeHandler);
        boundResizeHandler = null;
    }
    if (boundKeydownHandler) {
        document.removeEventListener('keydown', boundKeydownHandler, true);
        boundKeydownHandler = null;
    }
    deactivateModernNotifications();
    history.length = 0;
    desktopActive.length = 0;
    stickyActive.length = 0;
    mobileCurrent = null;
    desktopOverflowCount = 0;
    mobileFoldedCount = 0;
    externalSubscribers.clear();
}
