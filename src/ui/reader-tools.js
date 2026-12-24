/**
 * 阅读页划词工具栏、批注弹窗、书签与全书搜词抽屉（ReaderTools v1.0，按需懒加载）
 *
 * 特点：
 *   - 仿番茄小说胶囊式划词浮窗（#st-read-sel-bar）：默认贴选区下方，触屏/窄屏自动防手柄遮挡，
 *     并自动避让其他社区扩展的划词浮窗（如 st-iphone 的 .sttts-selection-actions）、#form_sheld 与阅读栏。
 *   - 6 项核心能力：编辑（原文映射 + 编辑框内自动选中防跳屏）、高亮（8 色）、笔记（段评气泡）、
 *     全书搜词（千楼直搜 + ST/TT 虚拟化瞬跳）、引用追问、纯净复制。
 */

import { esc, getCtx } from '../shelf/util.js';
import { getPrefs } from '../shelf/prefs.js';
import {
    HIGHLIGHT_COLORS,
    extractSelectionAnchor,
    findMarkMatchingAnchor,
    getMarkById,
    getAllMarks,
    getAllBookmarks,
    upsertMark,
    removeMarkById,
    addFloorBookmark,
    removeFloorBookmark,
    isMarkAnchorValid,
    editSelectionInMessage,
    searchChatMessages,
    searchActiveWorldInfo,
    jumpToChatMessage,
} from './reader-marks.js';

const SEL_BAR_ID = 'st-read-sel-bar';
const NOTE_POP_ID = 'st-read-note-pop';
const DRAWER_ID = 'st-read-drawer';

const EXCLUDED_SELECTION_CONTROLS = 'button, input, textarea, select, [contenteditable="true"], .note-btu-badge';

let mounted = false;
let selBarEl = null;
let notePopEl = null;
let drawerEl = null;

let activeSelCtx = null; // { mesId, anchor, rect, rects, existingMark }
let swatchOpen = false;
let touchingSelection = false;
let selDebounceTimer = 0;

let notePopCtx = null; // { markId, mesId, anchor, color, note, rect }
let drawerOpen = false;
let drawerTab = 'notes'; // 'notes' | 'search' | 'bookmarks'
let drawerFilterColor = 'all';
let drawerNotesOnly = false;
let drawerQuery = '';
let lastChatSearchHits = [];
let lastWiSearchHits = [];
let searchSeq = 0;

function toast(level, msg) {
    try {
        globalThis.toastr?.[level]?.(msg);
    } catch {
        /* 忽略 */
    }
}

function isReadingViewActive() {
    const cl = document.body.classList;
    if (cl.contains('st-shelf-open') || cl.contains('st-ws-open') || cl.contains('st-modal-open')) return false;
    if (getPrefs().readSelectionToolbar === false) return false;
    return true;
}

function isTouchDevice() {
    return (
        window.matchMedia?.('(pointer: coarse)')?.matches ||
        (navigator.maxTouchPoints || 0) > 0 ||
        window.innerWidth <= 768
    );
}

/* ------------------------------------------------------------------ */
/* 障碍物感知与自动避让位置求解（默认下方，兼容 st-iphone 等第三方浮窗）  */
/* ------------------------------------------------------------------ */

function isVisibleElementRect(el) {
    if (!(el instanceof HTMLElement)) return null;
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden' || parseFloat(cs.opacity) <= 0.02) return null;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return null;
    return rect;
}

function collectObstacleRects() {
    const obstacles = [];
    const ownSkipIds = new Set([SEL_BAR_ID, NOTE_POP_ID, DRAWER_ID, 'st-read-hint']);

    // 1. 已知阅读页容器与输入框
    for (const id of ['form_sheld', 'st-read-left', 'st-read-right', 'st-read-jumps', 'st-read-more']) {
        const el = document.getElementById(id);
        const r = isVisibleElementRect(el);
        if (r) obstacles.push({ id, rect: r, kind: id === 'form_sheld' ? 'form' : 'chrome' });
    }

    // 2. 其他插件的划词浮窗 / 紧凑悬浮按钮（如 st-iphone 的 .sttts-selection-actions）
    for (const child of document.body.children) {
        if (!(child instanceof HTMLElement)) continue;
        if (ownSkipIds.has(child.id)) continue;
        if (child.id === 'sheld' || child.id === 'top-bar' || child.id === 'top-settings-holder' || child.id === 'bg1' || child.id === 'bg2') {
            continue;
        }
        const cs = getComputedStyle(child);
        if (cs.position !== 'fixed') continue;
        const r = isVisibleElementRect(child);
        if (!r) continue;
        // 只避让紧凑悬浮条/工具栏，不避让全屏背板
        if (r.width <= 460 && r.height <= 180) {
            const isOtherSel =
                child.classList.contains('sttts-selection-actions') ||
                child.getAttribute('role') === 'group' ||
                child.dataset?.btuFloatManaged === '1';
            obstacles.push({
                id: child.id || child.className,
                rect: r,
                kind: isOtherSel ? 'plugin-bar' : 'fixed-widget',
            });
        }
    }

    return obstacles;
}

function rectsIntersect(a, b, pad = 6) {
    return !(
        a.right + pad <= b.left ||
        a.left - pad >= b.right ||
        a.bottom + pad <= b.top ||
        a.top - pad >= b.bottom
    );
}

function solveSelectionBarPosition(range, barW, barH) {
    const vv = window.visualViewport;
    const vpLeft = vv?.offsetLeft ?? 0;
    const vpTop = vv?.offsetTop ?? 0;
    const vpRight = vpLeft + (vv?.width ?? window.innerWidth);
    const vpBottom = vpTop + (vv?.height ?? window.innerHeight);

    const rawRects = Array.from(range.getClientRects?.() ?? []);
    if (rawRects.length === 0) {
        const br = range.getBoundingClientRect?.();
        if (br) rawRects.push(br);
    }
    const visibleRects = rawRects.filter(
        r => r && r.width > 0 && r.height > 0 && r.right > vpLeft && r.left < vpRight && r.bottom > vpTop && r.top < vpBottom,
    );
    if (visibleRects.length === 0) return null;

    const firstRect = visibleRects[0];
    const lastRect = visibleRects[visibleRects.length - 1];
    const minTop = Math.min(...visibleRects.map(r => r.top));
    const maxBottom = Math.max(...visibleRects.map(r => r.bottom));

    const obstacles = collectObstacleRects();
    const formObs = obstacles.find(o => o.kind === 'form');
    const safeBottom = Math.min(vpBottom - 8, formObs ? formObs.rect.top - 8 : vpBottom - 8);
    const isTouch = isTouchDevice();
    // 触屏端系统自带选择手柄在选区尾端下方约 16-22px，原生复制栏常在选区上方，默认下移留出安全隙
    const belowGap = isTouch ? 28 : 10;
    const aboveGap = isTouch ? 60 : 10;

    const centerX = (lastRect.left + lastRect.right) / 2;
    const clampedX = Math.max(vpLeft + 8, Math.min(vpRight - barW - 8, Math.round(centerX - barW / 2)));

    const candidates = [];
    const pushCand = (x, y, side, baseScore) => {
        const rx = Math.max(vpLeft + 8, Math.min(vpRight - barW - 8, Math.round(x)));
        const ry = Math.round(y);
        if (ry < vpTop + 8 || ry + barH > safeBottom) return;
        const box = { left: rx, top: ry, right: rx + barW, bottom: ry + barH };
        // 不遮挡当前选中文字行
        const overlapsText = visibleRects.some(tr => rectsIntersect(box, tr, 4));
        if (overlapsText && side !== 'dock') return;

        let penalty = 0;
        for (const obs of obstacles) {
            if (obs.kind === 'form') continue;
            if (rectsIntersect(box, obs.rect, 6)) {
                penalty += obs.kind === 'plugin-bar' ? 100 : 40;
            }
        }
        candidates.push({ x: rx, y: ry, side, score: baseScore - penalty });
    };

    // 1. 默认首选：选区下方
    const defaultBelowY = maxBottom + belowGap;
    pushCand(clampedX, defaultBelowY, 'below', 100);

    // 2. 若默认下方正好撞上第三方插件浮窗（例如 st-iphone 也在下方），自动推导紧邻其下/上方的避让位
    const pluginBars = obstacles.filter(o => o.kind === 'plugin-bar');
    for (const pb of pluginBars) {
        pushCand(clampedX, pb.rect.bottom + 8, 'below', 86);
        pushCand(clampedX, pb.rect.top - barH - 8, 'above', 82);
    }

    // 3. 次选：选区上方
    pushCand(clampedX, minTop - aboveGap - barH, 'above', 76);
    if (isTouch) {
        // 触屏紧贴上方兜底（若系统栏未弹出或上方够宽）
        pushCand(clampedX, minTop - 16 - barH, 'above', 68);
    }

    // 4. 侧边兜底（选区占满纵高时）
    const midY = Math.max(vpTop + 12, Math.min(safeBottom - barH, (firstRect.top + lastRect.bottom - barH) / 2));
    pushCand(lastRect.right + 14, midY, 'float', 50);
    pushCand(firstRect.left - barW - 14, midY, 'float', 48);

    // 5. 最终兜底：停靠在输入区上方
    pushCand(clampedX, safeBottom - barH - 4, 'dock', 20);

    if (candidates.length === 0) {
        return {
            x: clampedX,
            y: Math.max(vpTop + 8, Math.min(vpBottom - barH - 8, defaultBelowY)),
            side: 'below',
            arrowX: Math.round(centerX - clampedX),
        };
    }

    candidates.sort((a, b) => b.score - a.score);
    const best = candidates[0];
    return {
        x: best.x,
        y: best.y,
        side: best.side,
        arrowX: Math.max(16, Math.min(barW - 16, Math.round(centerX - best.x))),
    };
}

/* ------------------------------------------------------------------ */
/* 划词浮窗（#st-read-sel-bar）                                       */
/* ------------------------------------------------------------------ */

function ensureSelBar() {
    if (selBarEl?.isConnected) return selBarEl;
    selBarEl = document.createElement('div');
    selBarEl.id = SEL_BAR_ID;
    selBarEl.className = 'st-shell-root';
    selBarEl.setAttribute('role', 'toolbar');
    selBarEl.setAttribute('aria-label', '正文划词工具栏');
    selBarEl.setAttribute('aria-hidden', 'true');
    selBarEl.addEventListener('pointerdown', e => {
        // 阻止点击按钮时清掉浏览器选区
        e.preventDefault();
        e.stopPropagation();
    });
    selBarEl.addEventListener('click', e => {
        e.stopPropagation();
        const btn = e.target instanceof Element ? e.target.closest('[data-sel-act]') : null;
        if (!btn) return;
        const act = btn.getAttribute('data-sel-act');
        const color = btn.getAttribute('data-color');
        void handleSelBarAction(act, color);
    });
    document.body.appendChild(selBarEl);
    return selBarEl;
}

function hideSelBar() {
    swatchOpen = false;
    activeSelCtx = null;
    if (!selBarEl) return;
    selBarEl.classList.remove('is-open', 'is-swatches');
    selBarEl.setAttribute('aria-hidden', 'true');
}

function renderSelBar() {
    if (!activeSelCtx) return;
    const bar = ensureSelBar();
    const { mesId, existingMark } = activeSelCtx;
    const mesEl = document.querySelector(`#chat .mes[mesid="${mesId}"]`);
    const canEdit = Boolean(mesEl?.querySelector('.mes_edit'));

    const actions = [
        canEdit ? { act: 'edit', icon: 'fa-solid fa-pen-to-square', label: '编辑' } : null,
        {
            act: 'highlight',
            icon: existingMark ? 'fa-solid fa-highlighter' : 'fa-solid fa-highlighter',
            label: existingMark ? '改色' : '高亮',
            active: Boolean(existingMark),
        },
        {
            act: 'note',
            icon: 'fa-regular fa-comment-dots',
            label: existingMark?.note ? '改笔记' : '笔记',
            active: Boolean(existingMark?.note),
        },
        { act: 'search', icon: 'fa-solid fa-magnifying-glass', label: '搜索' },
        { act: 'quote', icon: 'fa-solid fa-quote-left', label: '引用' },
        { act: 'copy', icon: 'fa-regular fa-copy', label: '复制' },
    ].filter(Boolean);

    const swatchRow = swatchOpen
        ? `<div class="st-sel-swatches">
               ${HIGHLIGHT_COLORS.map(
                   c => `<button type="button" class="st-sel-swatch is-${c.id}${existingMark?.color === c.id ? ' is-cur' : ''}" data-sel-act="pick-color" data-color="${c.id}" title="${c.label}" aria-label="${c.label}"></button>`,
               ).join('')}
               ${
                   existingMark
                       ? `<button type="button" class="st-sel-swatch-del" data-sel-act="remove-hl" title="取消高亮" aria-label="取消高亮"><i class="fa-solid fa-eraser" aria-hidden="true"></i></button>`
                       : ''
               }
           </div>`
        : '';

    bar.innerHTML = `
        <div class="st-sel-main">
            ${actions
                .map(
                    a => `<button type="button" class="st-sel-btn${a.active ? ' is-active' : ''}" data-sel-act="${a.act}" title="${a.label}">
                              <i class="${a.icon}" aria-hidden="true"></i>
                              <span>${a.label}</span>
                          </button>`,
                )
                .join('')}
        </div>
        ${swatchRow}
        <span class="st-sel-arrow" aria-hidden="true"></span>`;

    bar.classList.toggle('is-swatches', swatchOpen);
    bar.style.left = '8px';
    bar.style.top = '8px';
    bar.classList.add('is-open');
    bar.setAttribute('aria-hidden', 'false');

    // 先在视口安全起点测量真实宽高，再精准避让定位
    const meas = bar.getBoundingClientRect();
    const barW = Math.max(220, Math.min(window.innerWidth - 16, Math.ceil(meas.width || 336)));
    const barH = Math.max(46, Math.ceil(meas.height || 52));
    const pos = solveSelectionBarPosition(activeSelCtx.range, barW, barH);
    if (!pos) {
        hideSelBar();
        return;
    }

    bar.dataset.side = pos.side;
    bar.style.left = `${pos.x}px`;
    bar.style.top = `${pos.y}px`;
    bar.style.setProperty('--btu-sel-arrow-x', `${pos.arrowX}px`);
}

function clearNativeSelection() {
    try {
        window.getSelection?.()?.removeAllRanges?.();
    } catch {
        /* 忽略 */
    }
}

async function copyPlainText(text) {
    try {
        if (navigator.clipboard?.writeText) {
            await navigator.clipboard.writeText(text);
            return true;
        }
    } catch {
        /* 回退 execCommand */
    }
    try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.cssText = 'position:fixed;left:-9999px;top:-9999px;opacity:0;';
        document.body.appendChild(ta);
        ta.select();
        const ok = document.execCommand('copy');
        ta.remove();
        return ok;
    } catch {
        return false;
    }
}

async function handleSelBarAction(act, color) {
    if (!activeSelCtx) return;
    const ctxSnap = { ...activeSelCtx };
    const text = ctxSnap.anchor?.exact || '';

    if (act === 'edit') {
        const rectTop = ctxSnap.range?.getBoundingClientRect?.()?.top ?? null;
        hideSelBar();
        clearNativeSelection();
        const ok = await editSelectionInMessage(ctxSnap.mesId, ctxSnap.anchor, rectTop);
        if (!ok) toast('warning', '未能打开该楼层编辑框');
        return;
    }

    if (act === 'highlight') {
        swatchOpen = !swatchOpen;
        renderSelBar();
        return;
    }

    if (act === 'pick-color' && color) {
        const mark = await upsertMark({
            id: ctxSnap.existingMark?.id || '',
            mesId: ctxSnap.mesId,
            anchor: ctxSnap.anchor,
            color,
            note: ctxSnap.existingMark?.note || '',
        });
        hideSelBar();
        clearNativeSelection();
        if (mark) toast('success', '已添加高亮标记');
        return;
    }

    if (act === 'remove-hl') {
        if (ctxSnap.existingMark?.id) {
            await removeMarkById(ctxSnap.existingMark.id);
            toast('info', '已移除高亮标记');
        }
        hideSelBar();
        clearNativeSelection();
        return;
    }

    if (act === 'note') {
        const anchorRect = ctxSnap.range?.getBoundingClientRect?.() || { left: 24, top: 180, bottom: 204, width: 120 };
        hideSelBar();
        clearNativeSelection();
        openNotePopover({
            markId: ctxSnap.existingMark?.id || '',
            mesId: ctxSnap.mesId,
            anchor: ctxSnap.anchor,
            color: ctxSnap.existingMark?.color || 'amber',
            note: ctxSnap.existingMark?.note || '',
            rect: anchorRect,
        });
        return;
    }

    if (act === 'search') {
        hideSelBar();
        clearNativeSelection();
        openReaderDrawer('search', { query: text.slice(0, 80) });
        return;
    }

    if (act === 'quote') {
        hideSelBar();
        clearNativeSelection();
        const input = document.getElementById('send_textarea');
        if (input instanceof HTMLTextAreaElement) {
            const quoted = `> 「${text}」\n`;
            const cur = input.value;
            input.value = cur && !cur.endsWith('\n') ? `${cur}\n${quoted}` : `${cur}${quoted}`;
            input.dispatchEvent(new Event('input', { bubbles: true }));
            input.focus();
            input.setSelectionRange(input.value.length, input.value.length);
            toast('info', '已引用到输入框');
        } else {
            toast('warning', '未找到聊天输入框');
        }
        return;
    }

    if (act === 'copy') {
        const ok = await copyPlainText(text);
        hideSelBar();
        clearNativeSelection();
        toast(ok ? 'success' : 'error', ok ? '已复制选中文本' : '复制失败');
    }
}

function evaluateCurrentSelection() {
    if (!mounted || !isReadingViewActive() || notePopCtx || drawerOpen) {
        hideSelBar();
        return;
    }

    const sel = window.getSelection?.();
    if (!sel || sel.rangeCount === 0 || sel.isCollapsed) {
        hideSelBar();
        return;
    }

    const range = sel.getRangeAt(0);
    const startEl = range.startContainer.nodeType === 1 ? range.startContainer : range.startContainer.parentElement;
    const endEl = range.endContainer.nodeType === 1 ? range.endContainer : range.endContainer.parentElement;
    const mesTextEl = startEl?.closest?.('#chat .mes[mesid] .mes_text');
    if (!mesTextEl || !mesTextEl.contains(endEl)) {
        hideSelBar();
        return;
    }
    if (startEl.closest(EXCLUDED_SELECTION_CONTROLS) || endEl.closest(EXCLUDED_SELECTION_CONTROLS)) {
        hideSelBar();
        return;
    }

    const mesEl = mesTextEl.closest('.mes[mesid]');
    const mesId = Number(mesEl?.getAttribute('mesid'));
    if (!Number.isInteger(mesId) || mesId < 0) {
        hideSelBar();
        return;
    }

    const selectedStr = String(sel.toString() || '').trim();
    if (!selectedStr || selectedStr.length > 8000) {
        hideSelBar();
        return;
    }

    const anchor = extractSelectionAnchor(range, mesTextEl);
    if (!anchor) {
        hideSelBar();
        return;
    }

    const existingMark = findMarkMatchingAnchor(mesId, anchor);
    const sameSelection =
        activeSelCtx &&
        activeSelCtx.mesId === mesId &&
        activeSelCtx.anchor?.exact === anchor.exact &&
        activeSelCtx.anchor?.prefix === anchor.prefix;
    if (!sameSelection) swatchOpen = false;

    activeSelCtx = { mesId, anchor, range: range.cloneRange(), existingMark };
    renderSelBar();
}

function scheduleEvaluateSelection(delayMs = 80) {
    clearTimeout(selDebounceTimer);
    selDebounceTimer = window.setTimeout(() => {
        selDebounceTimer = 0;
        evaluateCurrentSelection();
    }, delayMs);
}

/* ------------------------------------------------------------------ */
/* 笔记气泡弹窗（#st-read-note-pop）                                   */
/* ------------------------------------------------------------------ */

function ensureNotePop() {
    if (notePopEl?.isConnected) return notePopEl;
    notePopEl = document.createElement('div');
    notePopEl.id = NOTE_POP_ID;
    notePopEl.className = 'st-shell-root';
    notePopEl.setAttribute('role', 'dialog');
    notePopEl.setAttribute('aria-label', '阅读笔记');
    notePopEl.setAttribute('aria-hidden', 'true');
    notePopEl.addEventListener('pointerdown', e => e.stopPropagation());
    notePopEl.addEventListener('click', e => {
        e.stopPropagation();
        const actEl = e.target instanceof Element ? e.target.closest('[data-note-act]') : null;
        if (!actEl) return;
        const act = actEl.getAttribute('data-note-act');
        void handleNotePopAction(act, actEl);
    });
    document.body.appendChild(notePopEl);
    return notePopEl;
}

export function closeNotePopover() {
    notePopCtx = null;
    if (!notePopEl) return;
    notePopEl.classList.remove('is-open');
    notePopEl.setAttribute('aria-hidden', 'true');
    notePopEl.innerHTML = '';
}

function positionNotePop(anchorRect) {
    if (!notePopEl) return;
    const vw = window.innerWidth || 390;
    const vh = window.innerHeight || 780;
    const popW = Math.min(340, vw - 20);
    notePopEl.style.width = `${popW}px`;

    const meas = notePopEl.getBoundingClientRect();
    const popH = Math.min(vh - 24, Math.max(210, Math.ceil(meas.height || 240)));

    const centerX = (anchorRect.left + anchorRect.right) / 2;
    const left = Math.max(10, Math.min(vw - popW - 10, Math.round(centerX - popW / 2)));
    let top = Math.round(anchorRect.bottom + 10);
    if (top + popH > vh - 12) {
        const above = Math.round(anchorRect.top - popH - 10);
        top = above >= 12 ? above : Math.max(12, Math.round((vh - popH) / 2));
    }

    notePopEl.style.left = `${left}px`;
    notePopEl.style.top = `${top}px`;
}

function openNotePopover({ markId = '', mesId, anchor, color = 'amber', note = '', rect }) {
    closeNotePopover();
    notePopCtx = { markId, mesId, anchor, color, note, rect };
    const pop = ensureNotePop();

    const quotePreview = String(anchor?.exact || '').slice(0, 90);
    pop.innerHTML = `
        <div class="st-np-head">
            <span class="st-np-title">阅读笔记 · #${Number(mesId) + 1} 楼</span>
            <div class="st-np-head-acts">
                <button type="button" class="st-np-link" data-note-act="open-all" title="查看全部笔记">全部笔记</button>
                <button type="button" class="st-np-close" data-note-act="close" aria-label="关闭"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button>
            </div>
        </div>
        <div class="st-np-quote">「${esc(quotePreview)}${String(anchor?.exact || '').length > 90 ? '…' : ''}」</div>
        <div class="st-np-colors">
            ${HIGHLIGHT_COLORS.map(
                c => `<button type="button" class="st-sel-swatch is-${c.id}${color === c.id ? ' is-cur' : ''}" data-note-act="color" data-color="${c.id}" title="${c.label}" aria-label="${c.label}"></button>`,
            ).join('')}
        </div>
        <textarea class="st-np-input" rows="3" placeholder="写下想法、伏笔备忘或批注…">${esc(note)}</textarea>
        <div class="st-np-foot">
            ${
                markId
                    ? `<button type="button" class="st-btn st-btn-danger st-np-del" data-note-act="delete">删除</button>`
                    : '<span></span>'
            }
            <div class="st-np-foot-r">
                <button type="button" class="st-btn st-btn-ghost" data-note-act="close">取消</button>
                <button type="button" class="st-btn st-btn-primary" data-note-act="save">保存</button>
            </div>
        </div>`;

    pop.classList.add('is-open');
    pop.setAttribute('aria-hidden', 'false');
    positionNotePop(rect || { left: 20, right: 200, top: 180, bottom: 200 });
    const ta = pop.querySelector('.st-np-input');
    if (ta instanceof HTMLTextAreaElement) {
        ta.focus({ preventScroll: true });
        ta.setSelectionRange(ta.value.length, ta.value.length);
    }
}

async function handleNotePopAction(act, actEl) {
    if (!notePopCtx) return;
    if (act === 'close') {
        closeNotePopover();
        return;
    }
    if (act === 'open-all') {
        closeNotePopover();
        openReaderDrawer('notes');
        return;
    }
    if (act === 'color') {
        const nextColor = actEl.getAttribute('data-color') || 'amber';
        notePopCtx.color = nextColor;
        for (const sw of notePopEl?.querySelectorAll('[data-note-act="color"]') || []) {
            sw.classList.toggle('is-cur', sw.getAttribute('data-color') === nextColor);
        }
        if (notePopCtx.markId) {
            const ta = notePopEl?.querySelector('.st-np-input');
            const curNote = ta instanceof HTMLTextAreaElement ? ta.value : notePopCtx.note;
            await upsertMark({
                id: notePopCtx.markId,
                mesId: notePopCtx.mesId,
                anchor: notePopCtx.anchor,
                color: nextColor,
                note: curNote,
            });
        }
        return;
    }
    if (act === 'delete') {
        if (notePopCtx.markId) {
            await removeMarkById(notePopCtx.markId);
            toast('info', '已删除高亮与笔记');
        }
        closeNotePopover();
        return;
    }
    if (act === 'save') {
        const ta = notePopEl?.querySelector('.st-np-input');
        const noteText = ta instanceof HTMLTextAreaElement ? ta.value.trim() : '';
        await upsertMark({
            id: notePopCtx.markId,
            mesId: notePopCtx.mesId,
            anchor: notePopCtx.anchor,
            color: notePopCtx.color,
            note: noteText,
        });
        toast('success', noteText ? '笔记已保存' : '已保存高亮');
        closeNotePopover();
    }
}

/* ------------------------------------------------------------------ */
/* 笔记、书签与全书搜词抽屉（#st-read-drawer）                           */
/* ------------------------------------------------------------------ */

function ensureDrawer() {
    if (drawerEl?.isConnected) return drawerEl;
    drawerEl = document.createElement('aside');
    drawerEl.id = DRAWER_ID;
    drawerEl.className = 'st-shell-root';
    drawerEl.setAttribute('role', 'dialog');
    drawerEl.setAttribute('aria-label', '阅读笔记与全书搜索');
    drawerEl.setAttribute('aria-hidden', 'true');
    drawerEl.addEventListener('pointerdown', e => e.stopPropagation());
    drawerEl.addEventListener('click', e => {
        if (e.target === drawerEl) {
            closeReaderDrawer();
            return;
        }
        const actEl = e.target instanceof Element ? e.target.closest('[data-rd-act]') : null;
        if (!actEl) return;
        const act = actEl.getAttribute('data-rd-act');
        void handleDrawerAction(act, actEl);
    });
    drawerEl.addEventListener('input', e => {
        const input = e.target;
        if (!(input instanceof HTMLInputElement)) return;
        if (input.classList.contains('st-rd-search-input')) {
            drawerQuery = input.value;
            if (drawerTab === 'search') {
                void runDrawerSearch();
            } else {
                renderDrawerBody();
            }
        }
    });
    document.body.appendChild(drawerEl);
    return drawerEl;
}

function getVisibleAnchorMessageId() {
    const chatEl = document.getElementById('chat');
    if (!chatEl) return Math.max(0, (getCtx()?.chat?.length || 1) - 1);
    const chatRect = chatEl.getBoundingClientRect();
    for (const mes of chatEl.querySelectorAll(':scope > .mes[mesid]')) {
        const r = mes.getBoundingClientRect();
        if (r.bottom > chatRect.top + 40) {
            const id = Number(mes.getAttribute('mesid'));
            if (Number.isInteger(id) && id >= 0) return id;
        }
    }
    return Math.max(0, (getCtx()?.chat?.length || 1) - 1);
}

async function runDrawerSearch() {
    const seq = ++searchSeq;
    const q = drawerQuery.trim();
    if (!q) {
        lastChatSearchHits = [];
        lastWiSearchHits = [];
        renderDrawerBody();
        return;
    }
    lastChatSearchHits = searchChatMessages(q);
    renderDrawerBody();
    const wiHits = await searchActiveWorldInfo(q);
    if (seq !== searchSeq || !drawerOpen || drawerTab !== 'search') return;
    lastWiSearchHits = wiHits;
    renderDrawerBody();
}

function renderDrawerBody() {
    if (!drawerEl) return;
    const body = drawerEl.querySelector('.st-rd-body');
    if (!body) return;

    if (drawerTab === 'notes') {
        const allMarks = getAllMarks().sort((a, b) => (b.mesId - a.mesId) || (b.createdAt - a.createdAt));
        const q = drawerQuery.trim().toLowerCase();
        const filtered = allMarks.filter(m => {
            if (drawerFilterColor !== 'all' && m.color !== drawerFilterColor) return false;
            if (drawerNotesOnly && !String(m.note || '').trim()) return false;
            if (q) {
                const hay = `${m.exact || ''} ${m.note || ''}`.toLowerCase();
                if (!hay.includes(q)) return false;
            }
            return true;
        });

        const filterRow = `
            <div class="st-rd-filters">
                <button type="button" class="st-rd-chip${drawerFilterColor === 'all' ? ' is-active' : ''}" data-rd-act="filter-color" data-color="all">全部 (${allMarks.length})</button>
                ${HIGHLIGHT_COLORS.map(
                    c => `<button type="button" class="st-rd-chip${drawerFilterColor === c.id ? ' is-active' : ''}" data-rd-act="filter-color" data-color="${c.id}"><i class="st-rd-dot is-${c.id}"></i>${c.label}</button>`,
                ).join('')}
                <button type="button" class="st-rd-chip${drawerNotesOnly ? ' is-active' : ''}" data-rd-act="toggle-notes-only">仅看笔记</button>
                ${
                    allMarks.length > 0
                        ? `<button type="button" class="st-rd-chip st-rd-export" data-rd-act="export-notes"><i class="fa-solid fa-file-export" aria-hidden="true"></i> 导出</button>`
                        : ''
                }
            </div>`;

        if (filtered.length === 0) {
            body.innerHTML = `${filterRow}<div class="st-rd-empty">暂无匹配的高亮或笔记，选中正文即可添加</div>`;
            return;
        }

        body.innerHTML = `
            ${filterRow}
            <div class="st-rd-list">
                ${filtered
                    .map(m => {
                        const status = isMarkAnchorValid(m);
                        const warnBadge = status.swipeMismatch
                            ? `<span class="st-rd-badge is-warn">候选 #${Number(m.swipeId ?? 0) + 1}</span>`
                            : !status.valid
                              ? `<span class="st-rd-badge is-muted">原文已微调</span>`
                              : '';
                        return `
                            <div class="st-rd-item" data-mark-id="${esc(m.id)}">
                                <div class="st-rd-item-head">
                                    <span class="st-rd-floor"><i class="st-rd-dot is-${esc(m.color || 'amber')}"></i>#${m.mesId + 1} 楼</span>
                                    ${warnBadge}
                                    <div class="st-rd-item-acts">
                                        <button type="button" class="st-rd-mini-btn" data-rd-act="jump-mark" data-mark-id="${esc(m.id)}" title="${status.swipeMismatch ? '切换回复并定位' : '跳转到该楼层'}">
                                            ${status.swipeMismatch ? '切回定位' : '定位'}
                                        </button>
                                        <button type="button" class="st-rd-mini-btn" data-rd-act="edit-mark" data-mark-id="${esc(m.id)}" title="编辑笔记">编辑</button>
                                        <button type="button" class="st-rd-mini-btn is-del" data-rd-act="del-mark" data-mark-id="${esc(m.id)}" title="删除"><i class="fa-solid fa-trash-can" aria-hidden="true"></i></button>
                                    </div>
                                </div>
                                <div class="st-rd-quote">${esc(m.exact)}</div>
                                ${m.note ? `<div class="st-rd-note">${esc(m.note)}</div>` : ''}
                            </div>`;
                    })
                    .join('')}
            </div>`;
        return;
    }

    if (drawerTab === 'search') {
        const q = drawerQuery.trim();
        if (!q) {
            body.innerHTML = `<div class="st-rd-empty">输入关键词即可检索当前全部楼层（含千楼历史）与已绑定世界书</div>`;
            return;
        }
        const chatSection = `
            <div class="st-rd-sec-title">对话正文（${lastChatSearchHits.length}${lastChatSearchHits.length >= 160 ? '+' : ''} 条）</div>
            ${
                lastChatSearchHits.length === 0
                    ? `<div class="st-rd-empty-sm">正文未找到匹配内容</div>`
                    : lastChatSearchHits
                          .map(h => {
                              const before = h.snippet.slice(0, h.matchStart);
                              const hit = h.snippet.slice(h.matchStart, h.matchStart + h.matchLen);
                              const after = h.snippet.slice(h.matchStart + h.matchLen);
                              return `
                                  <button type="button" class="st-rd-search-hit" data-rd-act="jump-floor" data-mes-id="${h.mesId}">
                                      <div class="st-rd-hit-head">
                                          <span class="st-rd-floor">#${h.mesId + 1} 楼 · ${esc(h.name)}</span>
                                          <span class="st-rd-hit-go">跳转 →</span>
                                      </div>
                                      <div class="st-rd-hit-text">${esc(before)}<mark class="note-btu-search-hit">${esc(hit)}</mark>${esc(after)}</div>
                                  </button>`;
                          })
                          .join('')
            }`;

        const wiSection =
            lastWiSearchHits.length > 0
                ? `<div class="st-rd-sec-title">关联世界书（${lastWiSearchHits.length} 条）</div>
                   ${lastWiSearchHits
                       .map(
                           w => `<div class="st-rd-wi-hit">
                                     <div class="st-rd-hit-head">
                                         <span class="st-rd-floor">${esc(w.bookName)} · ${esc(w.title)}</span>
                                     </div>
                                     ${w.keys ? `<div class="st-rd-wi-keys">关键词：${esc(w.keys)}</div>` : ''}
                                     <div class="st-rd-hit-text">${esc(w.content)}</div>
                                 </div>`,
                       )
                       .join('')}`
                : '';

        body.innerHTML = `<div class="st-rd-list">${chatSection}${wiSection}</div>`;
        return;
    }

    // 阅读书签页
    const bookmarks = getAllBookmarks().sort((a, b) => b.mesId - a.mesId);
    const curFloor = getVisibleAnchorMessageId();
    body.innerHTML = `
        <div class="st-rd-bm-bar">
            <button type="button" class="st-btn st-btn-primary st-rd-add-bm" data-rd-act="add-bookmark" data-mes-id="${curFloor}">
                <i class="fa-solid fa-bookmark" aria-hidden="true"></i> 记录当前位置（#${curFloor + 1} 楼）
            </button>
        </div>
        ${
            bookmarks.length === 0
                ? `<div class="st-rd-empty">还没有阅读进度书签，随时标记当前看到哪一楼</div>`
                : `<div class="st-rd-list">
                       ${bookmarks
                           .map(
                               bm => `<div class="st-rd-item">
                                          <div class="st-rd-item-head">
                                              <span class="st-rd-floor"><i class="fa-solid fa-bookmark" aria-hidden="true"></i> ${esc(bm.label)}</span>
                                              <div class="st-rd-item-acts">
                                                  <button type="button" class="st-rd-mini-btn" data-rd-act="jump-bm" data-mes-id="${bm.mesId}" data-swipe-id="${bm.swipeId ?? 0}">跳转</button>
                                                  <button type="button" class="st-rd-mini-btn is-del" data-rd-act="del-bm" data-bm-id="${esc(bm.id)}"><i class="fa-solid fa-trash-can" aria-hidden="true"></i></button>
                                              </div>
                                          </div>
                                          ${bm.preview ? `<div class="st-rd-note">${esc(bm.preview)}…</div>` : ''}
                                      </div>`,
                           )
                           .join('')}
                   </div>`
        }`;
}

function renderDrawerShell() {
    const drawer = ensureDrawer();
    const showSearch = drawerTab !== 'bookmarks';
    const placeholder = drawerTab === 'search' ? '搜索全部楼层与关联世界书…' : '筛选高亮或笔记内容…';

    drawer.innerHTML = `
        <div class="st-rd-panel">
            <div class="st-rd-head">
                <div class="st-rd-tabs" role="tablist">
                    <button type="button" class="st-rd-tab${drawerTab === 'notes' ? ' is-active' : ''}" data-rd-act="tab" data-tab="notes">笔记高亮</button>
                    <button type="button" class="st-rd-tab${drawerTab === 'search' ? ' is-active' : ''}" data-rd-act="tab" data-tab="search">全书搜词</button>
                    <button type="button" class="st-rd-tab${drawerTab === 'bookmarks' ? ' is-active' : ''}" data-rd-act="tab" data-tab="bookmarks">进度书签</button>
                </div>
                <button type="button" class="st-rd-close" data-rd-act="close" aria-label="关闭"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button>
            </div>
            ${
                showSearch
                    ? `<div class="st-rd-search-wrap">
                           <i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
                           <input type="search" class="st-rd-search-input" value="${esc(drawerQuery)}" placeholder="${placeholder}">
                       </div>`
                    : ''
            }
            <div class="st-rd-body"></div>
        </div>`;

    renderDrawerBody();
}

export function openReaderDrawer(tab = 'notes', { query = '' } = {}) {
    if (tab === 'notes' || tab === 'search' || tab === 'bookmarks') drawerTab = tab;
    if (typeof query === 'string' && query) drawerQuery = query;
    drawerOpen = true;
    hideSelBar();
    closeNotePopover();
    renderDrawerShell();
    drawerEl?.classList.add('is-open');
    drawerEl?.setAttribute('aria-hidden', 'false');
    if (drawerTab === 'search') {
        void runDrawerSearch();
        const inp = drawerEl?.querySelector('.st-rd-search-input');
        if (inp instanceof HTMLInputElement) {
            inp.focus();
            inp.setSelectionRange(inp.value.length, inp.value.length);
        }
    }
}

export function closeReaderDrawer() {
    drawerOpen = false;
    if (!drawerEl) return;
    drawerEl.classList.remove('is-open');
    drawerEl.setAttribute('aria-hidden', 'true');
}

async function handleDrawerAction(act, actEl) {
    if (act === 'close') {
        closeReaderDrawer();
        return;
    }
    if (act === 'tab') {
        const nextTab = actEl.getAttribute('data-tab') || 'notes';
        drawerTab = nextTab;
        renderDrawerShell();
        if (drawerTab === 'search') void runDrawerSearch();
        return;
    }
    if (act === 'filter-color') {
        drawerFilterColor = actEl.getAttribute('data-color') || 'all';
        renderDrawerBody();
        return;
    }
    if (act === 'toggle-notes-only') {
        drawerNotesOnly = !drawerNotesOnly;
        renderDrawerBody();
        return;
    }
    if (act === 'export-notes') {
        const all = getAllMarks().sort((a, b) => a.mesId - b.mesId);
        if (all.length === 0) return;
        const lines = all.map(m => {
            const head = `- **#${m.mesId + 1} 楼**`;
            const quote = `  > ${m.exact}`;
            const note = m.note ? `\n  - 笔记：${m.note}` : '';
            return `${head}\n${quote}${note}`;
        });
        const ok = await copyPlainText(lines.join('\n\n'));
        toast(ok ? 'success' : 'error', ok ? `已复制 ${all.length} 条摘录与笔记（Markdown）` : '导出复制失败');
        return;
    }
    if (act === 'jump-mark') {
        const id = actEl.getAttribute('data-mark-id');
        const mark = getMarkById(id);
        if (!mark) return;
        closeReaderDrawer();
        const ok = await jumpToChatMessage(mark.mesId, { swipeId: mark.swipeId, markId: mark.id });
        if (!ok) toast('warning', '未能定位到该楼层');
        return;
    }
    if (act === 'edit-mark') {
        const id = actEl.getAttribute('data-mark-id');
        const mark = getMarkById(id);
        if (!mark) return;
        closeReaderDrawer();
        await jumpToChatMessage(mark.mesId, { swipeId: mark.swipeId, markId: mark.id });
        const el = document.querySelector(`#chat .mes[mesid="${mark.mesId}"] .note-btu-hl[data-btu-mark-id="${CSS.escape(mark.id)}"]`);
        const rect = el?.getBoundingClientRect() || { left: 24, right: 220, top: 180, bottom: 204 };
        openNotePopover({
            markId: mark.id,
            mesId: mark.mesId,
            anchor: mark,
            color: mark.color,
            note: mark.note,
            rect,
        });
        return;
    }
    if (act === 'del-mark') {
        const id = actEl.getAttribute('data-mark-id');
        if (id) {
            await removeMarkById(id);
            renderDrawerBody();
        }
        return;
    }
    if (act === 'jump-floor') {
        const mesId = Number(actEl.getAttribute('data-mes-id'));
        closeReaderDrawer();
        const ok = await jumpToChatMessage(mesId, { query: drawerQuery.trim() });
        if (!ok) toast('warning', '未能跳转到该楼层');
        return;
    }
    if (act === 'add-bookmark') {
        const mesId = Number(actEl.getAttribute('data-mes-id'));
        const bm = addFloorBookmark(mesId);
        if (bm) {
            toast('success', `已添加书签：${bm.label}`);
            renderDrawerBody();
        }
        return;
    }
    if (act === 'jump-bm') {
        const mesId = Number(actEl.getAttribute('data-mes-id'));
        const swipeId = Number(actEl.getAttribute('data-swipe-id'));
        closeReaderDrawer();
        const ok = await jumpToChatMessage(mesId, { swipeId: Number.isInteger(swipeId) ? swipeId : null });
        if (!ok) toast('warning', '未能跳转到该书签楼层');
        return;
    }
    if (act === 'del-bm') {
        const bmId = actEl.getAttribute('data-bm-id');
        if (bmId) {
            removeFloorBookmark(bmId);
            renderDrawerBody();
        }
    }
}

/* ------------------------------------------------------------------ */
/* 全局事件监听与生命周期                                                */
/* ------------------------------------------------------------------ */

let pointerTouchTimestamp = 0;

function isTouchHoldActive() {
    if (!touchingSelection) return false;
    if (performance.now() - pointerTouchTimestamp > 800) {
        touchingSelection = false;
        return false;
    }
    return true;
}

function onSelectionChange() {
    if (!mounted) return;
    // Android WebView 长按划词或拖动手柄时，selectionchange 持续触发且可能走 pointercancel 而无 pointerup；
    // 仅通过防抖平滑延后，绝不永久阻塞 evaluateCurrentSelection
    scheduleEvaluateSelection(isTouchHoldActive() ? 220 : 110);
}

function onPointerDown(e) {
    if (!mounted) return;
    const target = e.target;
    if (target instanceof Element) {
        if (target.closest(`#${SEL_BAR_ID}, #${NOTE_POP_ID}, #${DRAWER_ID}`)) return;
        if (target.closest('#chat .mes[mesid] .mes_text')) {
            touchingSelection = true;
            pointerTouchTimestamp = performance.now();
        }
    }
    if (notePopCtx) {
        closeNotePopover();
    }
}

function onPointerEndOrCancel() {
    if (!mounted) return;
    const wasTouching = touchingSelection;
    touchingSelection = false;
    scheduleEvaluateSelection(wasTouching ? 140 : 90);
}

function onDocumentContextMenu(e) {
    if (!mounted) return;
    const target = e.target;
    if (target instanceof Element && target.closest('#chat .mes[mesid] .mes_text')) {
        touchingSelection = false;
        scheduleEvaluateSelection(180);
    }
}

function onAnyScroll(e) {
    if (!activeSelCtx || !selBarEl?.classList.contains('is-open')) return;
    const t = e.target;
    if (t === document || t === window || (t instanceof Element && (t.id === 'chat' || t.id === 'sheld'))) {
        onViewportChange();
    }
}

function onDocumentClick(e) {
    if (!mounted || !isReadingViewActive()) return;
    const target = e.target;
    if (!(target instanceof Element)) return;
    if (target.closest(`#${SEL_BAR_ID}, #${NOTE_POP_ID}, #${DRAWER_ID}`)) return;

    // 仅在非选区拖拽时响应点击已有高亮 / 笔记角标
    const selStr = window.getSelection?.()?.toString?.().trim() || '';
    if (selStr.length > 0) return;

    const badge = target.closest('.note-btu-badge[data-btu-note-id]');
    const markEl = badge ? null : target.closest('.note-btu-hl[data-btu-mark-id]');
    const markId = badge?.getAttribute('data-btu-note-id') || markEl?.getAttribute('data-btu-mark-id');
    if (!markId) return;

    const mark = getMarkById(markId);
    if (!mark) return;
    e.stopPropagation();
    const rect = (badge || markEl).getBoundingClientRect();
    openNotePopover({
        markId: mark.id,
        mesId: mark.mesId,
        anchor: mark,
        color: mark.color,
        note: mark.note,
        rect,
    });
}

function onViewportChange() {
    if (activeSelCtx && selBarEl?.classList.contains('is-open')) {
        renderSelBar();
    }
}

export function isReaderToolsOverlayOpen() {
    return Boolean(drawerOpen || notePopCtx);
}

export function handleReaderToolsBack() {
    if (drawerOpen) {
        closeReaderDrawer();
        return true;
    }
    if (notePopCtx) {
        closeNotePopover();
        return true;
    }
    if (selBarEl?.classList.contains('is-open')) {
        hideSelBar();
        clearNativeSelection();
        return true;
    }
    return false;
}

export function notifyReaderMarksChanged() {
    if (drawerOpen) renderDrawerBody();
}

export function mountReaderTools() {
    if (mounted) return;
    mounted = true;

    document.addEventListener('selectionchange', onSelectionChange);
    document.addEventListener('pointerdown', onPointerDown, true);
    document.addEventListener('pointerup', onPointerEndOrCancel, { passive: true });
    document.addEventListener('pointercancel', onPointerEndOrCancel, { passive: true });
    document.addEventListener('touchend', onPointerEndOrCancel, { passive: true });
    document.addEventListener('touchcancel', onPointerEndOrCancel, { passive: true });
    document.addEventListener('contextmenu', onDocumentContextMenu, { passive: true });
    document.addEventListener('click', onDocumentClick, true);
    document.addEventListener('scroll', onAnyScroll, { capture: true, passive: true });
    window.addEventListener('resize', onViewportChange, { passive: true });
    window.visualViewport?.addEventListener('resize', onViewportChange, { passive: true });
    window.visualViewport?.addEventListener('scroll', onViewportChange, { passive: true });
}

export function unmountReaderTools() {
    mounted = false;
    clearTimeout(selDebounceTimer);
    selDebounceTimer = 0;
    touchingSelection = false;
    pointerTouchTimestamp = 0;

    document.removeEventListener('selectionchange', onSelectionChange);
    document.removeEventListener('pointerdown', onPointerDown, true);
    document.removeEventListener('pointerup', onPointerEndOrCancel);
    document.removeEventListener('pointercancel', onPointerEndOrCancel);
    document.removeEventListener('touchend', onPointerEndOrCancel);
    document.removeEventListener('touchcancel', onPointerEndOrCancel);
    document.removeEventListener('contextmenu', onDocumentContextMenu);
    document.removeEventListener('click', onDocumentClick, true);
    document.removeEventListener('scroll', onAnyScroll, true);
    window.removeEventListener('resize', onViewportChange);
    window.visualViewport?.removeEventListener('resize', onViewportChange);
    window.visualViewport?.removeEventListener('scroll', onViewportChange);

    hideSelBar();
    closeNotePopover();
    closeReaderDrawer();

    selBarEl?.remove();
    notePopEl?.remove();
    drawerEl?.remove();
    selBarEl = null;
    notePopEl = null;
    drawerEl = null;
}
