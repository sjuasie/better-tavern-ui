/**
 * 界面设置页 —— 现代精简设置架构（零高度跳动 + 防触屏误触 + 二级小弹窗/手机半屏浮层）
 *   - 主页面仅保留紧凑单行控件与摘要入口，长设置块收进居中圆角小弹窗（手机端底部半屏浮层）
 *   - 说明文字通过轻量化 ⓘ 锚定气泡按需查看，不撑高页面
 *   - 滑块带触屏手势方向锁、开关改用右侧独立拨动开关，彻底杜绝上下滑动误触
 */

import {
    DEFAULTS,
    getPrefs,
    setPref,
    resetPrefs,
    getSkinOptions,
    patchSkinOptions,
    resetSkinOptions,
} from '../shelf/prefs.js';
import { esc, positionAnchoredPopover, resetAnchoredPopover } from '../shelf/util.js';
import { clearLocalStats } from '../shelf/stats.js';
import { getUpdateState, onUpdateStateChange, checkForUpdate, openUpdateModal } from './updater.js';
import {
    TOAST_POSITION_OPTIONS,
    NOTIF_CLICK_ACTION_OPTIONS,
    getNativeToastPosition,
    setNativeToastPosition,
    openNotificationCenter,
} from './notifications.js';
import { getAllSkins, getSkinById, resolveSkinOptions } from '../themes/registry.js';
import { applySkin, refreshSkinTokens } from '../themes/engine.js';
import { exportSkinAsNativeTheme } from '../themes/native-bridge.js';
import { openOnboardingLazy, syncFastBlurLazy, normalizeFastBlurRadius } from './lazy-loader.js';
import {
    solveMobileReaderLayout,
    solveDesktopReaderLayout,
    normalizeBarPlacement,
    MOBILE_SIM_VIEWPORT,
    DESKTOP_SIM_VIEWPORT,
    READ_SET_ITEM_MAP,
    DEFAULT_READ_SET_ORDER,
    DEFAULT_READ_SET_FOLDED,
    sanitizeReadSetOrder,
    sanitizeReadSetFolded,
} from './reader-layout.js';

/* ------------------------------------------------------------------ */
/* 常量与本地缓存工具（仅限本插件专属命名空间，绝不触碰酒馆与其他扩展） */
/* ------------------------------------------------------------------ */

const OWN_LOCAL_STORAGE_PREFIXES = ['better-tavern-ui:', 'st-modern-ui:'];
const CONFIRM_MODAL_ID = 'st-settings-confirm-modal';
const SHEET_MODAL_ID = 'st-settings-sheet-modal';
const POPOVER_ID = 'st-settings-pop';

const INFO_ICON_SVG =
    '<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8" cy="8" r="6.25"/><path d="M8 7.2v3.6"/><circle cx="8" cy="4.9" r="0.55" fill="currentColor" stroke="none"/></svg>';

const TAB_SIDE_LABELS = {
    left: '左侧',
    right: '右侧',
    top: '顶部',
    bottom: '底部',
};

const IDLE_HIDE_OPTIONS = [
    { value: '0', label: '关闭' },
    { value: '3', label: '3 秒' },
    { value: '5', label: '5 秒' },
    { value: '10', label: '10 秒' },
    { value: '15', label: '15 秒' },
];

const MOB_LAYOUT_PREF_KEYS = [
    'mobReadLayoutMode',
    'mobReadSinglePos',
    'mobReadAutoHide',
    'mobReadScrollUpReveal',
    'mobReadIdleHideSec',
    'readBlankTapMode',
    'readExitTwoStep',
    'mobReadTabSide',
    'mobReadTabOffset',
    'mobReadNavDir',
    'mobReadNavV',
    'mobReadNavH',
    'mobReadSetDir',
    'mobReadSetV',
    'mobReadSetH',
    'mobReadDoubleTap',
];

const PC_LAYOUT_PREF_KEYS = [
    'pcReadLayoutMode',
    'pcReadSinglePos',
    'pcReadAutoHide',
    'pcReadScrollUpReveal',
    'pcReadIdleHideSec',
    'readBlankTapMode',
    'readExitTwoStep',
    'pcReadNavDir',
    'pcReadNavV',
    'pcReadNavH',
    'pcReadSetDir',
    'pcReadSetV',
    'pcReadSetH',
];

const openSkinAdvGroups = new Set();
const readerSimState = { mobSimMode: 'expanded' };

let activePageSession = null;

function isHoverFineDevice() {
    try {
        return Boolean(window.matchMedia?.('(hover: hover) and (pointer: fine)')?.matches);
    } catch {
        return false;
    }
}

function getSettingsScrollContainer(node) {
    if (!node || typeof node.closest !== 'function') return null;
    return node.closest('.st-ws-stage') || node.closest('.st-sh-body') || node;
}

function preserveSettingsScroll(host, anchorEl, anchorSelector, fn) {
    const scrollEl = getSettingsScrollContainer(host);
    if (!scrollEl || !scrollEl.isConnected) {
        fn();
        return;
    }
    const prevScrollTop = scrollEl.scrollTop;
    let anchorOffset = null;
    if (anchorEl && anchorEl.isConnected && scrollEl.contains(anchorEl) && anchorEl.getClientRects().length > 0) {
        anchorOffset = anchorEl.getBoundingClientRect().top - scrollEl.getBoundingClientRect().top;
    }

    fn();

    let restoredByAnchor = false;
    if (anchorOffset !== null && anchorSelector) {
        const nextAnchor = host.querySelector(anchorSelector);
        if (nextAnchor && nextAnchor.isConnected && nextAnchor.getClientRects().length > 0) {
            const nextOffset = nextAnchor.getBoundingClientRect().top - scrollEl.getBoundingClientRect().top;
            const targetTop = scrollEl.scrollTop + (nextOffset - anchorOffset);
            const maxScroll = Math.max(0, scrollEl.scrollHeight - scrollEl.clientHeight);
            scrollEl.scrollTop = Math.max(0, Math.min(targetTop, maxScroll));
            restoredByAnchor = true;
        }
    }
    if (!restoredByAnchor) {
        const maxScroll = Math.max(0, scrollEl.scrollHeight - scrollEl.clientHeight);
        scrollEl.scrollTop = Math.max(0, Math.min(prevScrollTop, maxScroll));
    }
}

function setActiveSegButton(activeBtn, groupSelector) {
    const seg = activeBtn?.closest('.st-seg');
    const buttons = seg ? seg.querySelectorAll('button') : activeBtn?.ownerDocument?.querySelectorAll(groupSelector) || [];
    for (const btn of buttons) {
        btn.classList.toggle('is-active', btn === activeBtn);
    }
}

function flattenSkinControls(controls, out = []) {
    if (!Array.isArray(controls)) return out;
    for (const ctrl of controls) {
        if (!ctrl || typeof ctrl !== 'object') continue;
        if (ctrl.type === 'group' && Array.isArray(ctrl.items)) {
            flattenSkinControls(ctrl.items, out);
        } else if (ctrl.key) {
            out.push(ctrl);
        }
    }
    return out;
}

export function isPluginLocalStorageKey(key) {
    const str = String(key ?? '');
    return OWN_LOCAL_STORAGE_PREFIXES.some(prefix => str.startsWith(prefix));
}

export function formatStorageBytes(bytes) {
    const n = Math.max(0, Number(bytes) || 0);
    if (n < 1024) return `${Math.round(n)} B`;
    if (n < 1024 * 1024) {
        const kb = n / 1024;
        return `${kb >= 100 ? kb.toFixed(0) : kb >= 10 ? kb.toFixed(1) : kb.toFixed(2)} KB`;
    }
    const mb = n / (1024 * 1024);
    return `${mb >= 10 ? mb.toFixed(1) : mb.toFixed(2)} MB`;
}

export function getPluginLocalStorageUsage(storage = globalThis.localStorage) {
    if (!storage) return { bytes: 0, count: 0, keys: [] };
    try {
        const keys = [];
        let bytes = 0;
        for (let i = 0; i < storage.length; i += 1) {
            const key = storage.key(i);
            if (!key || !isPluginLocalStorageKey(key)) continue;
            const val = storage.getItem(key) ?? '';
            bytes += (key.length + val.length) * 2;
            keys.push(key);
        }
        return { bytes, count: keys.length, keys };
    } catch {
        return { bytes: 0, count: 0, keys: [] };
    }
}

export function clearPluginLocalStorage({ storage = globalThis.localStorage, clearMemory = true, onAfterClear } = {}) {
    const before = getPluginLocalStorageUsage(storage);
    if (storage) {
        for (const key of before.keys) {
            try {
                storage.removeItem(key);
            } catch {
                /* 忽略 */
            }
        }
    }
    if (clearMemory) {
        try {
            clearLocalStats();
        } catch {
            /* 忽略 */
        }
        try {
            globalThis.dispatchEvent?.(new CustomEvent('btu:local-cache-cleared'));
        } catch {
            /* 忽略 */
        }
    }
    try {
        onAfterClear?.();
    } catch {
        /* 忽略 */
    }
    const after = getPluginLocalStorageUsage(storage);
    return {
        clearedBytes: before.bytes,
        clearedCount: before.count,
        remainingBytes: after.bytes,
        remainingCount: after.count,
    };
}

/* ------------------------------------------------------------------ */
/* 现代控件构建器（ⓘ 图标、Switch 开关、选择按钮、导航摘要行）             */
/* ------------------------------------------------------------------ */

function infoBtnHtml(tip) {
    const text = String(tip || '').trim();
    if (!text) return '';
    return `<button type="button" class="st-set-info-btn" data-info-tip="${esc(text)}" aria-label="查看说明">${INFO_ICON_SVG}</button>`;
}

function rowTitleHtml(title, { tip = '', badge = '' } = {}) {
    return `<span class="st-set-row-t">${esc(title)}${badge ? `<span class="st-set-badge-now">${esc(badge)}</span>` : ''}${infoBtnHtml(tip)}</span>`;
}

function switchHtml({ cls = '', attrs = '', checked = false, label = '' } = {}) {
    return `
        <label class="st-switch"${label ? ` aria-label="${esc(label)}"` : ''}>
            <input type="checkbox"${cls ? ` class="${cls}"` : ''}${attrs ? ` ${attrs}` : ''}${checked ? ' checked' : ''}>
            <span class="st-switch-track" aria-hidden="true"></span>
        </label>`;
}

function selectBtnHtml({ label = '', cls = '', attrs = '', ariaLabel = '' } = {}) {
    return `
        <button type="button" class="st-set-select-btn${cls ? ` ${cls}` : ''}"${attrs ? ` ${attrs}` : ''}${ariaLabel ? ` aria-label="${esc(ariaLabel)}"` : ''}>
            <span class="st-set-select-label">${esc(label)}</span>
            <i class="fa-solid fa-chevron-down st-set-select-chev" aria-hidden="true"></i>
        </button>`;
}

function navRowHtml({ sheetId, title, summary = '', tip = '', badge = '' }) {
    return `
        <div class="st-set-row st-set-nav-row" role="button" tabindex="0" data-set-sheet="${esc(sheetId)}">
            <div class="st-set-row-info">
                ${rowTitleHtml(title, { tip, badge })}
            </div>
            <div class="st-set-nav-right">
                <span class="st-set-nav-val" data-sheet-summary="${esc(sheetId)}">${esc(summary)}</span>
                <i class="fa-solid fa-chevron-right st-set-nav-chev" aria-hidden="true"></i>
            </div>
        </div>`;
}

/* ------------------------------------------------------------------ */
/* 防触屏误触滑块（手势方向锁 + 轨道进度高亮 + 松手提交）                  */
/* ------------------------------------------------------------------ */

function syncRangeFill(input) {
    if (!(input instanceof HTMLInputElement)) return;
    const min = Number(input.min || 0);
    const max = Number(input.max || 100);
    const val = Number(input.value || 0);
    const pctNum = max > min ? ((val - min) / (max - min)) * 100 : 0;
    input.style.setProperty('--range-pct', `${Math.max(0, Math.min(100, pctNum)).toFixed(2)}%`);
}

function calcRangeValueFromClientX(input, clientX) {
    const rect = input.getBoundingClientRect();
    const min = Number(input.min || 0);
    const max = Number(input.max || 100);
    const step = Number(input.step) || 1;
    if (rect.width <= 0 || max <= min) return Number(input.value || min);
    const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const raw = min + ratio * (max - min);
    const snapped = min + Math.round((raw - min) / step) * step;
    const clamped = Math.max(min, Math.min(max, snapped));
    const dec = String(step).includes('.') ? String(step).split('.')[1].length : 0;
    return dec > 0 ? Number(clamped.toFixed(dec)) : Math.round(clamped);
}

function bindTouchSafeRange(input, { valEl = null, unit = '', format = null, onPreview = null, onCommit = null } = {}) {
    if (!(input instanceof HTMLInputElement)) return;
    const fmt = v => (typeof format === 'function' ? format(v) : `${v}${unit}`);
    const applyVisual = v => {
        input.value = String(v);
        syncRangeFill(input);
        if (valEl) valEl.textContent = fmt(v);
    };

    syncRangeFill(input);
    if (valEl) valEl.textContent = fmt(Number(input.value));

    let gesture = null;

    input.addEventListener('pointerdown', e => {
        if (e.pointerType !== 'touch') {
            gesture = null;
            return;
        }
        gesture = {
            id: e.pointerId,
            startX: e.clientX,
            startY: e.clientY,
            startVal: Number(input.value),
            tappedVal: null,
            mode: 'pending', // pending | drag | scroll
        };
    });

    input.addEventListener('pointermove', e => {
        if (!gesture || e.pointerId !== gesture.id) return;
        const dx = Math.abs(e.clientX - gesture.startX);
        const dy = Math.abs(e.clientY - gesture.startY);
        if (gesture.mode === 'pending') {
            if (dy > 8 && dy > dx * 1.05) {
                gesture.mode = 'scroll';
                applyVisual(gesture.startVal);
                onPreview?.(gesture.startVal);
                return;
            }
            if (dx > 7 && dx >= dy) {
                gesture.mode = 'drag';
                try {
                    input.setPointerCapture?.(e.pointerId);
                } catch {
                    /* 忽略 */
                }
            }
        }
        if (gesture.mode === 'drag') {
            const v = calcRangeValueFromClientX(input, e.clientX);
            if (v !== Number(input.value)) {
                applyVisual(v);
                onPreview?.(v);
            }
        }
    });

    const endTouchGesture = (e, cancelled = false) => {
        if (!gesture || e.pointerId !== gesture.id) return;
        const g = gesture;
        gesture = null;
        if (cancelled || g.mode === 'scroll') {
            applyVisual(g.startVal);
            onPreview?.(g.startVal);
            return;
        }
        if (g.mode === 'drag') {
            const v = Number(input.value);
            syncRangeFill(input);
            onCommit?.(v);
            return;
        }
        // stationary clean tap
        const tapped = g.tappedVal !== null ? g.tappedVal : calcRangeValueFromClientX(input, e.clientX);
        applyVisual(tapped);
        onPreview?.(tapped);
        if (tapped !== g.startVal) {
            onCommit?.(tapped);
        }
    };

    input.addEventListener('pointerup', e => endTouchGesture(e, false));
    input.addEventListener('pointercancel', e => endTouchGesture(e, true));

    input.addEventListener('input', () => {
        if (gesture) {
            if (gesture.mode === 'pending') {
                gesture.tappedVal = Number(input.value);
                applyVisual(gesture.startVal);
                return;
            }
            if (gesture.mode === 'scroll') {
                applyVisual(gesture.startVal);
                return;
            }
        }
        const v = Number(input.value);
        syncRangeFill(input);
        if (valEl) valEl.textContent = fmt(v);
        onPreview?.(v);
    });

    input.addEventListener('change', () => {
        if (gesture && gesture.mode !== 'drag') return;
        const v = Number(input.value);
        syncRangeFill(input);
        if (valEl) valEl.textContent = fmt(v);
        onCommit?.(v);
    });
}

/* ------------------------------------------------------------------ */
/* 统一锚定气泡（#st-settings-pop：ⓘ 说明 / 下拉多选 / 紧凑滑块）         */
/* ------------------------------------------------------------------ */

let popEl = null;
let popState = null; // { kind, anchorEl, hoverTimer, leaveTimer }
let popGlobalBound = false;

function clearPopTimers() {
    if (!popState) return;
    if (popState.hoverTimer) {
        clearTimeout(popState.hoverTimer);
        popState.hoverTimer = null;
    }
    if (popState.leaveTimer) {
        clearTimeout(popState.leaveTimer);
        popState.leaveTimer = null;
    }
}

function ensureSettingsPop() {
    if (popEl && document.body?.contains(popEl)) return popEl;
    popEl = document.createElement('div');
    popEl.id = POPOVER_ID;
    popEl.className = 'st-shell-root';
    popEl.setAttribute('aria-hidden', 'true');
    popEl.addEventListener('pointerenter', () => {
        if (popState?.kind === 'info' && popState.leaveTimer) {
            clearTimeout(popState.leaveTimer);
            popState.leaveTimer = null;
        }
    });
    popEl.addEventListener('pointerleave', () => {
        if (popState?.kind === 'info' && popState.openedByHover) {
            scheduleInfoPopClose();
        }
    });
    document.body.appendChild(popEl);

    if (!popGlobalBound) {
        popGlobalBound = true;
        document.addEventListener(
            'pointerdown',
            ev => {
                if (!popState || !popEl?.classList.contains('is-open')) return;
                const t = ev.target instanceof Element ? ev.target : null;
                if (!t) return;
                if (popEl.contains(t)) return;
                if (popState.anchorEl && popState.anchorEl.contains(t)) return;
                closeSettingsPop();
            },
            true,
        );
        document.addEventListener(
            'scroll',
            ev => {
                if (!popState || !popEl?.classList.contains('is-open')) return;
                const t = ev.target instanceof Element ? ev.target : null;
                if (t && popEl.contains(t)) return;
                closeSettingsPop();
            },
            true,
        );
        window.addEventListener('resize', () => {
            if (!popState || !popEl?.classList.contains('is-open')) return;
            if (!popState.anchorEl?.isConnected) {
                closeSettingsPop();
                return;
            }
            positionAnchoredPopover(popEl, popState.anchorEl, {
                preferBelow: popState.kind !== 'info',
                gap: 6,
                pad: 10,
                mobileBottomPad: 16,
            });
        });
    }
    return popEl;
}

function scheduleInfoPopClose() {
    if (!popState || popState.kind !== 'info') return;
    if (popState.leaveTimer) clearTimeout(popState.leaveTimer);
    popState.leaveTimer = setTimeout(() => {
        closeSettingsPop();
    }, 150);
}

export function closeSettingsPop() {
    clearPopTimers();
    if (popState?.anchorEl?.isConnected) {
        popState.anchorEl.classList.remove('is-pop-open');
        popState.anchorEl.setAttribute('aria-expanded', 'false');
    }
    popState = null;
    if (!popEl) return;
    popEl.classList.remove('is-open', 'is-kind-info', 'is-kind-select', 'is-kind-slider');
    popEl.setAttribute('aria-hidden', 'true');
    popEl.innerHTML = '';
    resetAnchoredPopover(popEl);
}

function openSettingsPopBase(kind, anchorEl, html, { openedByHover = false, preferBelow = true } = {}) {
    if (!(anchorEl instanceof HTMLElement)) return null;
    closeSettingsPop();
    const el = ensureSettingsPop();
    el.className = `st-shell-root is-kind-${kind}`;
    el.innerHTML = html;
    el.setAttribute('aria-hidden', 'false');
    el.classList.add('is-open');
    anchorEl.classList.add('is-pop-open');
    anchorEl.setAttribute('aria-expanded', 'true');
    popState = { kind, anchorEl, openedByHover, hoverTimer: null, leaveTimer: null };
    positionAnchoredPopover(el, anchorEl, {
        preferBelow,
        gap: 6,
        pad: 10,
        mobileBottomPad: 16,
    });
    return el;
}

function openInfoTipPop(anchorEl, text, { openedByHover = false } = {}) {
    const clean = String(text || '').trim();
    if (!clean) return;
    openSettingsPopBase(
        'info',
        anchorEl,
        `<div class="st-sp-info" role="tooltip">${esc(clean)}</div>`,
        { openedByHover, preferBelow: false },
    );
}

function openSelectMenuPop(anchorEl, options, currentVal, onSelect) {
    const listHtml = options
        .map(opt => {
            const active = String(opt.value) === String(currentVal);
            return `
                <button type="button" class="st-sp-opt${active ? ' is-active' : ''}" data-sp-val="${esc(opt.value)}" role="option" aria-selected="${active ? 'true' : 'false'}">
                    <span class="st-sp-opt-label">${esc(opt.label)}</span>
                    <i class="fa-solid fa-check st-sp-opt-chk" aria-hidden="true"></i>
                </button>`;
        })
        .join('');
    const el = openSettingsPopBase('select', anchorEl, `<div class="st-sp-menu" role="listbox">${listHtml}</div>`, {
        preferBelow: true,
    });
    if (!el) return;
    el.addEventListener('click', ev => {
        const btn = ev.target instanceof Element ? ev.target.closest('[data-sp-val]') : null;
        if (!btn) return;
        const val = btn.dataset.spVal;
        closeSettingsPop();
        onSelect?.(val);
    });
}

function openSliderPop(anchorEl, { title, min, max, step = 1, value, unit = '', onPreview, onCommit }) {
    const el = openSettingsPopBase(
        'slider',
        anchorEl,
        `
        <div class="st-sp-slider">
            <div class="st-sp-slider-head">
                <span class="st-sp-slider-t">${esc(title)}</span>
                <span class="st-set-range-val st-sp-slider-val">${esc(value)}${esc(unit)}</span>
            </div>
            <input type="range" class="st-sp-slider-input" min="${min}" max="${max}" step="${step}" value="${value}">
        </div>`,
        { preferBelow: true },
    );
    if (!el) return;
    const range = el.querySelector('.st-sp-slider-input');
    const valEl = el.querySelector('.st-sp-slider-val');
    bindTouchSafeRange(range, {
        valEl,
        unit,
        onPreview,
        onCommit,
    });
}

let infoHoverTimer = null;
function bindInfoButtons(root) {
    if (!root) return;
    root.addEventListener('click', ev => {
        const btn = ev.target instanceof Element ? ev.target.closest('.st-set-info-btn') : null;
        if (!btn) return;
        ev.preventDefault();
        ev.stopPropagation();
        if (infoHoverTimer) {
            clearTimeout(infoHoverTimer);
            infoHoverTimer = null;
        }
        if (popState?.kind === 'info' && popState.anchorEl === btn && !popState.openedByHover) {
            closeSettingsPop();
            return;
        }
        openInfoTipPop(btn, btn.dataset.infoTip, { openedByHover: false });
    });

    if (isHoverFineDevice()) {
        root.addEventListener(
            'pointerenter',
            ev => {
                const btn = ev.target instanceof Element ? ev.target.closest('.st-set-info-btn') : null;
                if (!btn || ev.pointerType !== 'mouse') return;
                if (infoHoverTimer) clearTimeout(infoHoverTimer);
                if (popState?.kind === 'info' && popState.anchorEl === btn) {
                    clearPopTimers();
                    return;
                }
                infoHoverTimer = setTimeout(() => {
                    infoHoverTimer = null;
                    if (!btn.isConnected) return;
                    if (popState && popState.kind !== 'info') return;
                    openInfoTipPop(btn, btn.dataset.infoTip, { openedByHover: true });
                }, 180);
            },
            true,
        );
        root.addEventListener(
            'pointerleave',
            ev => {
                const btn = ev.target instanceof Element ? ev.target.closest('.st-set-info-btn') : null;
                if (!btn || ev.pointerType !== 'mouse') return;
                if (infoHoverTimer) {
                    clearTimeout(infoHoverTimer);
                    infoHoverTimer = null;
                }
                if (popState?.kind === 'info' && popState.anchorEl === btn && popState.openedByHover) {
                    scheduleInfoPopClose();
                }
            },
            true,
        );
    }
}

/* ------------------------------------------------------------------ */
/* 设置二级小弹窗 / 手机底部半屏浮层（#st-settings-sheet-modal）           */
/* ------------------------------------------------------------------ */

let sheetModalEl = null;
let sheetOpen = false;
let sheetActiveId = '';
let sheetCloseCallback = null;

function ensureSettingsSheetModal() {
    if (sheetModalEl && document.body?.contains(sheetModalEl)) return sheetModalEl;
    sheetModalEl = document.createElement('div');
    sheetModalEl.id = SHEET_MODAL_ID;
    sheetModalEl.className = 'st-shell-root';
    sheetModalEl.setAttribute('aria-hidden', 'true');

    sheetModalEl.addEventListener('click', ev => {
        if (ev.target === sheetModalEl) {
            closeSettingsSheet();
            return;
        }
        const closeBtn = ev.target instanceof Element ? ev.target.closest('[data-sh-act="close"]') : null;
        if (closeBtn) {
            closeSettingsSheet();
        }
    });

    bindInfoButtons(sheetModalEl);
    document.body.appendChild(sheetModalEl);
    return sheetModalEl;
}

function bindSheetSwipeDismiss(card, handleZone) {
    if (!(card instanceof HTMLElement) || !(handleZone instanceof HTMLElement)) return;
    let drag = null;
    handleZone.addEventListener('pointerdown', e => {
        if (window.innerWidth > 768) return;
        if (e.target instanceof Element && e.target.closest('button, a, input')) return;
        drag = { id: e.pointerId, startY: e.clientY, dy: 0, startTime: Date.now() };
        card.style.transition = 'none';
        try {
            handleZone.setPointerCapture?.(e.pointerId);
        } catch {
            /* 忽略 */
        }
    });
    handleZone.addEventListener('pointermove', e => {
        if (!drag || e.pointerId !== drag.id) return;
        const dy = Math.max(0, e.clientY - drag.startY);
        drag.dy = dy;
        card.style.transform = `translate3d(0, ${dy}px, 0)`;
    });
    const finish = (e, cancelled = false) => {
        if (!drag || e.pointerId !== drag.id) return;
        const d = drag;
        drag = null;
        card.style.transition = '';
        const dt = Math.max(1, Date.now() - d.startTime);
        const velocity = d.dy / dt;
        if (!cancelled && (d.dy > 72 || (d.dy > 28 && velocity > 0.45))) {
            card.style.transform = '';
            closeSettingsSheet();
        } else {
            card.style.transform = '';
        }
    };
    handleZone.addEventListener('pointerup', e => finish(e, false));
    handleZone.addEventListener('pointercancel', e => finish(e, true));
}

function openSettingsSheet({ id = '', title = '', wide = false, actionsHtml = '', bodyHtml = '', onMount = null, onClose = null } = {}) {
    closeSettingsPop();
    const el = ensureSettingsSheetModal();
    sheetOpen = true;
    sheetActiveId = id;
    sheetCloseCallback = typeof onClose === 'function' ? onClose : null;

    el.innerHTML = `
        <div class="st-sh-card${wide ? ' is-wide' : ''}" role="dialog" aria-modal="true" aria-label="${esc(title)}">
            <div class="st-sh-grab-zone">
                <span class="st-sh-grabber" aria-hidden="true"></span>
                <header class="st-sh-head">
                    <h3 class="st-sh-title">${esc(title)}</h3>
                    <div class="st-sh-head-acts">
                        ${actionsHtml}
                        <button type="button" class="st-icon-btn st-sh-close-btn" data-sh-act="close" title="关闭" aria-label="关闭">
                            <i class="fa-solid fa-xmark" aria-hidden="true"></i>
                        </button>
                    </div>
                </header>
            </div>
            <div class="st-sh-body">
                ${bodyHtml}
            </div>
        </div>`;

    el.classList.add('is-open');
    el.setAttribute('aria-hidden', 'false');

    const card = el.querySelector('.st-sh-card');
    const grabZone = el.querySelector('.st-sh-grab-zone');
    const bodyEl = el.querySelector('.st-sh-body');
    bindSheetSwipeDismiss(card, grabZone);
    onMount?.({ modalEl: el, cardEl: card, bodyEl });
}

export function closeSettingsSheet() {
    closeSettingsPop();
    const cb = sheetCloseCallback;
    sheetCloseCallback = null;
    sheetOpen = false;
    sheetActiveId = '';
    if (sheetModalEl) {
        sheetModalEl.classList.remove('is-open');
        sheetModalEl.setAttribute('aria-hidden', 'true');
        sheetModalEl.innerHTML = '';
    }
    cb?.();
}

/* ------------------------------------------------------------------ */
/* 设置页二次确认警告弹窗（#st-settings-confirm-modal）                  */
/* ------------------------------------------------------------------ */

let confirmModalEl = null;
let confirmModalOpen = false;
let confirmModalCallback = null;

function ensureSettingsConfirmModal() {
    if (confirmModalEl && document.body?.contains(confirmModalEl)) return confirmModalEl;
    confirmModalEl = document.createElement('div');
    confirmModalEl.id = CONFIRM_MODAL_ID;
    confirmModalEl.className = 'st-shell-root';
    confirmModalEl.setAttribute('aria-hidden', 'true');
    confirmModalEl.addEventListener('click', event => {
        if (event.target === confirmModalEl) {
            closeSettingsConfirmModal();
            return;
        }
        const actEl = typeof event.target?.closest === 'function' ? event.target.closest('[data-sc-act]') : null;
        if (!actEl) return;
        const act = actEl.dataset.scAct;
        if (act === 'cancel') {
            closeSettingsConfirmModal();
        } else if (act === 'confirm') {
            const cb = confirmModalCallback;
            closeSettingsConfirmModal();
            cb?.();
        }
    });
    document.body.appendChild(confirmModalEl);
    return confirmModalEl;
}

function openSettingsConfirmModal({ title, lead, items = [], safeNote = '', confirmLabel = '确认', onConfirm } = {}) {
    closeSettingsPop();
    const el = ensureSettingsConfirmModal();
    confirmModalCallback = typeof onConfirm === 'function' ? onConfirm : null;
    confirmModalOpen = true;

    const listHtml = items.length
        ? `<ul class="st-sc-list">${items.map(text => `<li>${esc(text)}</li>`).join('')}</ul>`
        : '';
    const noteHtml = safeNote
        ? `<p class="st-sc-safe"><i class="fa-solid fa-shield-halved" aria-hidden="true"></i><span>${esc(safeNote)}</span></p>`
        : '';

    el.innerHTML = `
        <div class="st-sc-card" role="dialog" aria-modal="true" aria-label="${esc(title || '确认操作')}">
            <header class="st-sc-head">
                <div class="st-sc-title-wrap">
                    <span class="st-sc-ico"><i class="fa-solid fa-triangle-exclamation" aria-hidden="true"></i></span>
                    <h3>${esc(title || '确认操作')}</h3>
                </div>
                <button type="button" class="st-icon-btn" data-sc-act="cancel" title="关闭">
                    <i class="fa-solid fa-xmark" aria-hidden="true"></i>
                </button>
            </header>
            <div class="st-sc-body">
                ${lead ? `<p class="st-sc-lead">${esc(lead)}</p>` : ''}
                ${listHtml ? `<div class="st-sc-warn-box">${listHtml}</div>` : ''}
                ${noteHtml}
            </div>
            <footer class="st-sc-foot">
                <button type="button" class="st-btn st-btn-ghost" data-sc-act="cancel">取消</button>
                <button type="button" class="st-btn st-btn-danger" data-sc-act="confirm">${esc(confirmLabel)}</button>
            </footer>
        </div>`;

    el.classList.add('is-open');
    el.setAttribute('aria-hidden', 'false');
    el.querySelector('[data-sc-act="cancel"]')?.focus?.({ preventScroll: true });
}

export function closeSettingsConfirmModal() {
    confirmModalCallback = null;
    confirmModalOpen = false;
    if (!confirmModalEl) return;
    confirmModalEl.classList.remove('is-open');
    confirmModalEl.setAttribute('aria-hidden', 'true');
}

export function handleSettingsModalBack() {
    if (confirmModalOpen) {
        closeSettingsConfirmModal();
        return true;
    }
    if (popState && popEl?.classList.contains('is-open')) {
        closeSettingsPop();
        return true;
    }
    if (sheetOpen) {
        closeSettingsSheet();
        return true;
    }
    return false;
}

export function unmountSettingsConfirmModal() {
    closeSettingsConfirmModal();
    closeSettingsSheet();
    closeSettingsPop();
    confirmModalEl?.remove();
    confirmModalEl = null;
    sheetModalEl?.remove();
    sheetModalEl = null;
    popEl?.remove();
    popEl = null;
}

/* ------------------------------------------------------------------ */
/* 摘要文案生成器（实时反馈在主页面导航行右侧）                           */
/* ------------------------------------------------------------------ */

function resolveSkinPreview(skin, opts) {
    if (typeof skin?.getPreview === 'function') {
        const dyn = skin.getPreview(opts);
        if (dyn && typeof dyn === 'object') return dyn;
    }
    return skin?.preview || { bg: '#232630', card: '#2e3240', accent: '#4e94ff', style: 'flat' };
}

function hasSkinOptionOverrides(skin, rawStored) {
    if (!skin || !rawStored || typeof rawStored !== 'object') return false;
    const defaults = skin.defaultOptions || {};
    for (const [k, v] of Object.entries(rawStored)) {
        if (Object.hasOwn(defaults, k) && v !== defaults[k]) return true;
    }
    return false;
}

function buildSkinOptsSummary(skin, opts) {
    if (!skin) return '';
    const parts = [];
    if (Array.isArray(skin.variants) && skin.variants.length > 1) {
        const curV = skin.variants.find(v => v.id === opts.variant) || skin.variants[0];
        if (curV?.label) parts.push(curV.label);
    }
    const flat = flattenSkinControls(skin.controls);
    for (const ctrl of flat) {
        if (parts.length >= 2) break;
        const val = opts[ctrl.key];
        if (ctrl.type === 'swatches') {
            const matched = ctrl.items?.find(it => it.id === val);
            if (matched?.label) parts.push(matched.label);
        } else if (ctrl.type === 'segment') {
            const matched = ctrl.options?.find(o => o.value === val);
            if (matched?.label) parts.push(matched.label);
        }
    }
    return parts.join(' · ') || '自定义';
}

function buildReaderLayoutSummary(device, p) {
    const isSingle = device === 'pc' ? p.pcReadLayoutMode === 'single' : p.mobReadLayoutMode !== 'dual';
    if (isSingle) {
        const autoHide = device === 'pc' ? p.pcReadAutoHide !== false : p.mobReadAutoHide !== false;
        return autoHide ? '上下阅读栏 · 自动隐藏' : '上下阅读栏';
    }
    if (device === 'mob') {
        const sideName = TAB_SIDE_LABELS[p.mobReadTabSide || 'right'] || '右侧';
        return `侧边双栏 · ${sideName}贴边`;
    }
    return '侧边双栏';
}

function buildReadOrderSummary(p) {
    const order = sanitizeReadSetOrder(p.readSetOrder);
    if (p.readSetFoldEnabled === false) return `全部展开（${order.length} 项）`;
    const folded = sanitizeReadSetFolded(p.readSetFolded).filter(id => order.includes(id));
    const visible = Math.max(0, order.length - folded.length);
    return folded.length > 0 ? `主栏 ${visible} · 更多 ${folded.length}` : `主栏 ${order.length} 项`;
}

function buildMobNavSummary(p) {
    const hub = p.mobHubLayout === 'list' ? '列表菜单' : '网格菜单';
    const openCount = (p.mobWsFavAutoOpenSub !== false ? 1 : 0) + (p.mobWsSettingsAutoOpenSub ? 1 : 0);
    return openCount > 0 ? `${hub} · ${openCount} 项自动展开` : hub;
}

/* ------------------------------------------------------------------ */
/* 主题画廊与单皮肤自定义控件                                            */
/* ------------------------------------------------------------------ */

function buildSkinCardsHtml(skins, activeId, skinOptionsMap) {
    return skins
        .map(skin => {
            const opts = resolveSkinOptions(skin, skinOptionsMap?.[skin.id]);
            const pv = resolveSkinPreview(skin, opts);
            const locked = Boolean(skin.locked);
            const active = !locked && skin.id === activeId;
            const styleKind = pv.style || 'flat';
            const badgeText = !locked && typeof skin.badge === 'string' ? skin.badge.trim() : '';
            const lockTitle = locked ? ` title="${esc(skin.lockedReason || '该主题尚未完成，敬请期待')}" aria-disabled="true"` : '';
            return `
                <button type="button" class="st-skin-card${active ? ' is-active' : ''}${locked ? ' is-locked' : ''}" data-skin="${esc(skin.id)}" aria-pressed="${active ? 'true' : 'false'}"${lockTitle}>
                    <span class="st-skin-preview is-${esc(styleKind)}" style="--pv-bg:${esc(pv.bg || '#232630')};--pv-card:${esc(pv.card || '#ffffff')};--pv-accent:${esc(pv.accent || '#4e94ff')}" aria-hidden="true">
                        <span class="st-skin-pv-bar"></span>
                        <span class="st-skin-pv-body">
                            <span class="st-skin-pv-tile"></span>
                            <span class="st-skin-pv-tile"></span>
                        </span>
                    </span>
                    <span class="st-skin-card-meta">
                        <span class="st-skin-card-name">${esc(skin.label)}</span>
                        ${badgeText ? `<span class="st-skin-card-badges"><span class="st-skin-pill">${esc(badgeText)}</span></span>` : ''}
                        ${
                            locked
                                ? '<i class="fa-solid fa-lock st-skin-card-lock" aria-hidden="true"></i>'
                                : '<i class="fa-solid fa-check st-skin-card-chk" aria-hidden="true"></i>'
                        }
                    </span>
                </button>`;
        })
        .join('');
}

function buildSkinVariantFxControlsHtml(skin, curOpts) {
    if (!skin) return '';
    const chunks = [];
    const hasManualVariant = skin.controls?.some(c => c.key === 'variant');
    if (Array.isArray(skin.variants) && skin.variants.length > 1 && !hasManualVariant) {
        const curVariant = curOpts.variant || skin.variants[0]?.id;
        chunks.push(`
            <div class="st-set-row st-skin-ctrl-stack">
                <div class="st-set-row-info">
                    ${rowTitleHtml('款式配色', { tip: '切换该主题的不同配色风格' })}
                </div>
                <div class="st-skin-swatches">
                    ${skin.variants
                        .map(v => {
                            const isAct = curVariant === v.id;
                            const swBg = v.swatch || v.preview?.bg || '#78b4ff';
                            const swRing = v.preview?.accent || swBg;
                            return `
                                <button type="button" class="st-skin-swatch${isAct ? ' is-active' : ''}"
                                    data-skin-variant-opt="${esc(v.id)}"
                                    aria-pressed="${isAct ? 'true' : 'false'}">
                                    <span class="st-skin-swatch-dot" style="--sw-bg:${esc(swBg)};--sw-ring:${esc(swRing)}" aria-hidden="true"></span>
                                    <span class="st-skin-swatch-name">${esc(v.label)}</span>
                                </button>`;
                        })
                        .join('')}
                </div>
            </div>`);
    }

    const hasManualFx = skin.controls?.some(c => c.key === 'fx');
    if (Array.isArray(skin.fxPresets) && skin.fxPresets.length > 0 && !hasManualFx) {
        const curFx = curOpts.fx ?? skin.defaultFx ?? 'none';
        const useSelect = skin.fxPresets.length >= 4;
        const curLabel = skin.fxPresets.find(fx => fx.id === curFx)?.label || skin.fxPresets[0]?.label || '';
        chunks.push(`
            <div class="st-set-row">
                <div class="st-set-row-info">
                    ${rowTitleHtml('氛围特效', { tip: '选择书架背景的动态效果' })}
                </div>
                ${
                    useSelect
                        ? selectBtnHtml({
                              label: curLabel,
                              attrs: 'data-skin-fx-select="1"',
                              ariaLabel: '选择氛围特效',
                          })
                        : `<div class="st-seg">
                              ${skin.fxPresets
                                  .map(
                                      fx =>
                                          `<button type="button" data-skin-fx-opt="${esc(fx.id)}"${curFx === fx.id ? ' class="is-active"' : ''}>${esc(fx.label)}</button>`,
                                  )
                                  .join('')}
                          </div>`
                }
            </div>`);
    }
    return chunks.join('');
}

function buildSkinControlHtml(ctrl, curOpts, skinId = '') {
    if (ctrl.type === 'group') {
        const items = Array.isArray(ctrl.items) ? ctrl.items : [];
        if (!items.length) return '';
        const groupId = `${skinId}:${ctrl.key || ctrl.label || 'adv'}`;
        const isOpen = openSkinAdvGroups.has(groupId);
        return `
            <details class="st-skin-adv-group" data-skin-group-id="${esc(groupId)}"${isOpen ? ' open' : ''}>
                <summary class="st-skin-adv-sum">
                    <span class="st-skin-adv-sum-text">
                        ${rowTitleHtml(ctrl.label || '更多微调', { tip: ctrl.desc || '' })}
                    </span>
                    <i class="fa-solid fa-chevron-down st-skin-adv-caret" aria-hidden="true"></i>
                </summary>
                <div class="st-skin-adv-body st-set-group-list">
                    ${items.map(sub => buildSkinControlHtml(sub, curOpts, skinId)).join('')}
                </div>
            </details>`;
    }

    const val = curOpts[ctrl.key];
    if (ctrl.type === 'swatches') {
        const items = Array.isArray(ctrl.items) ? ctrl.items : [];
        return `
            <div class="st-set-row st-skin-ctrl-stack">
                <div class="st-set-row-info">
                    ${rowTitleHtml(ctrl.label, { tip: ctrl.desc || '' })}
                </div>
                <div class="st-skin-swatches" data-skin-ctrl-swatches="${esc(ctrl.key)}">
                    ${items
                        .map(item => {
                            const isAct = val === item.id;
                            const swBg = item.swatch || item.color || '#78b4ff';
                            const swRing = item.accent || item.color || swBg;
                            return `
                                <button type="button" class="st-skin-swatch${isAct ? ' is-active' : ''}"
                                    data-skin-swatch-key="${esc(ctrl.key)}"
                                    data-skin-swatch-id="${esc(item.id)}"
                                    aria-pressed="${isAct ? 'true' : 'false'}"
                                    title="${esc(item.title || item.label)}">
                                    <span class="st-skin-swatch-dot" style="--sw-bg:${esc(swBg)};--sw-ring:${esc(swRing)}" aria-hidden="true"></span>
                                    <span class="st-skin-swatch-name">${esc(item.label)}</span>
                                </button>`;
                        })
                        .join('')}
                </div>
            </div>`;
    }

    if (ctrl.type === 'color') {
        const hex = String(val || '#78b4ff');
        return `
            <div class="st-set-row">
                <div class="st-set-row-info">
                    ${rowTitleHtml(ctrl.label, { tip: ctrl.desc || '' })}
                </div>
                <label class="st-skin-color-wrap">
                    <input type="color" class="st-skin-color-input" data-skin-color-key="${esc(ctrl.key)}" value="${esc(hex)}">
                    <span class="st-skin-color-hex" data-skin-color-hex="${esc(ctrl.key)}">${esc(hex.toUpperCase())}</span>
                </label>
            </div>`;
    }

    if (ctrl.type === 'segment') {
        const opts = Array.isArray(ctrl.options) ? ctrl.options : [];
        const useSelect = opts.length >= 4;
        const curLabel = opts.find(o => o.value === val)?.label || opts[0]?.label || '';
        return `
            <div class="st-set-row">
                <div class="st-set-row-info">
                    ${rowTitleHtml(ctrl.label, { tip: ctrl.desc || '' })}
                </div>
                ${
                    useSelect
                        ? selectBtnHtml({
                              label: curLabel,
                              attrs: `data-skin-select-key="${esc(ctrl.key)}"`,
                              ariaLabel: ctrl.label,
                          })
                        : `<div class="st-seg">
                              ${opts
                                  .map(
                                      opt =>
                                          `<button type="button" data-skin-seg-key="${esc(ctrl.key)}" data-skin-seg-val="${esc(opt.value)}"${val === opt.value ? ' class="is-active"' : ''}>${esc(opt.label)}</button>`,
                                  )
                                  .join('')}
                          </div>`
                }
            </div>`;
    }

    if (ctrl.type === 'range') {
        const num = Number(val ?? ctrl.min ?? 0);
        const unit = ctrl.unit || '';
        return `
            <div class="st-set-row st-set-range-row">
                <div class="st-set-row-info">
                    ${rowTitleHtml(ctrl.label, { tip: ctrl.desc || '' })}
                </div>
                <div class="st-set-range-wrap">
                    <input type="range" class="st-skin-range-input" data-skin-range-key="${esc(ctrl.key)}" data-skin-range-unit="${esc(unit)}" min="${ctrl.min ?? 0}" max="${ctrl.max ?? 100}" step="${ctrl.step ?? 1}" value="${num}">
                    <span class="st-set-range-val" data-skin-range-val="${esc(ctrl.key)}">${num}${esc(unit)}</span>
                </div>
            </div>`;
    }

    if (ctrl.type === 'toggle') {
        return `
            <div class="st-set-row">
                <div class="st-set-row-info">
                    ${rowTitleHtml(ctrl.label, { tip: ctrl.desc || '' })}
                </div>
                ${switchHtml({
                    cls: 'st-skin-toggle-input',
                    attrs: `data-skin-toggle-key="${esc(ctrl.key)}"`,
                    checked: Boolean(val),
                    label: ctrl.label,
                })}
            </div>`;
    }

    return '';
}

/* ------------------------------------------------------------------ */
/* 阅读布局内部片段构建（渲染在二级小弹窗内）                             */
/* ------------------------------------------------------------------ */

function pct(val, total) {
    return `${((val / total) * 100).toFixed(2)}%`;
}

function buildSingleModeControlsHtml(device, p) {
    const autoHide = device === 'pc' ? p.pcReadAutoHide !== false : p.mobReadAutoHide !== false;
    const scrollUpReveal = device === 'pc' ? p.pcReadScrollUpReveal !== false : p.mobReadScrollUpReveal !== false;
    const rawIdle = device === 'pc' ? p.pcReadIdleHideSec : p.mobReadIdleHideSec;
    const idleSec = Number.isFinite(Number(rawIdle)) ? Math.round(Number(rawIdle)) : 5;
    const idleLabel = IDLE_HIDE_OPTIONS.find(o => Number(o.value) === idleSec)?.label || `${idleSec} 秒`;
    const tapMode = p.readBlankTapMode || 'single';

    return `
        <div class="st-set-group-list st-rl-single-opts">
            <div class="st-set-row">
                <div class="st-set-row-info">
                    ${rowTitleHtml('下滑阅读时自动隐藏', { tip: '向下滑动正文时自动收起阅读栏' })}
                </div>
                ${switchHtml({
                    cls: 'st-set-rl-autohide',
                    attrs: `data-rl-single-dev="${device}"`,
                    checked: autoHide,
                    label: '下滑阅读时自动隐藏',
                })}
            </div>

            <div class="st-set-row">
                <div class="st-set-row-info">
                    ${rowTitleHtml('向上滚动时自动展开', { tip: '向上滑动正文时重新显示阅读栏' })}
                </div>
                ${switchHtml({
                    cls: 'st-set-rl-scrollup',
                    attrs: `data-rl-single-dev="${device}"`,
                    checked: scrollUpReveal,
                    label: '向上滚动时自动展开',
                })}
            </div>

            <div class="st-set-row">
                <div class="st-set-row-info">
                    ${rowTitleHtml('无操作自动隐藏', { tip: '一段时间无操作后自动收起阅读栏' })}
                </div>
                ${selectBtnHtml({
                    label: idleLabel,
                    attrs: `data-rl-idle-select="${device}"`,
                    ariaLabel: '无操作自动隐藏时间',
                })}
            </div>

            <div class="st-set-row">
                <div class="st-set-row-info">
                    ${rowTitleHtml('点击聊天空白处显隐', { tip: '点击聊天空白处显示或隐藏阅读栏' })}
                </div>
                <div class="st-seg">
                    <button type="button" data-rl-blank-tap="single"${tapMode === 'single' ? ' class="is-active"' : ''}>单击</button>
                    <button type="button" data-rl-blank-tap="double"${tapMode === 'double' ? ' class="is-active"' : ''}>双击</button>
                    <button type="button" data-rl-blank-tap="off"${tapMode === 'off' ? ' class="is-active"' : ''}>关闭</button>
                </div>
            </div>
        </div>`;
}

function buildPlaceSegHtml(device, role, place) {
    const vOpts =
        place.dir === 'horizontal'
            ? [
                  ['top', '顶部'],
                  ['bottom', '底部'],
              ]
            : [
                  ['top', '偏上'],
                  ['middle', '居中'],
                  ['bottom', '靠下'],
              ];
    const hOpts =
        place.dir === 'horizontal'
            ? [
                  ['left', '靠左'],
                  ['center', '居中'],
                  ['right', '靠右'],
              ]
            : [
                  ['left', '左侧'],
                  ['right', '右侧'],
              ];

    return `
        <div class="st-phone-ctrl-row">
            <span class="st-phone-ctrl-label">排列方向</span>
            <div class="st-seg">
                <button type="button" data-rl-dev="${device}" data-rl-bar="${role}" data-rl-dir="vertical"${place.dir === 'vertical' ? ' class="is-active"' : ''}>纵向</button>
                <button type="button" data-rl-dev="${device}" data-rl-bar="${role}" data-rl-dir="horizontal"${place.dir === 'horizontal' ? ' class="is-active"' : ''}>横向</button>
            </div>
        </div>
        <div class="st-phone-ctrl-row">
            <span class="st-phone-ctrl-label">上下位置</span>
            <div class="st-seg">
                ${vOpts
                    .map(
                        ([val, label]) =>
                            `<button type="button" data-rl-dev="${device}" data-rl-bar="${role}" data-rl-v="${val}"${place.v === val ? ' class="is-active"' : ''}>${label}</button>`,
                    )
                    .join('')}
            </div>
        </div>
        <div class="st-phone-ctrl-row">
            <span class="st-phone-ctrl-label">左右位置</span>
            <div class="st-seg">
                ${hOpts
                    .map(
                        ([val, label]) =>
                            `<button type="button" data-rl-dev="${device}" data-rl-bar="${role}" data-rl-h="${val}"${place.hAlign === val ? ' class="is-active"' : ''}>${label}</button>`,
                    )
                    .join('')}
            </div>
        </div>`;
}

function buildTabOffsetSectionHtml(p) {
    const side = p.mobReadTabSide || 'right';
    const offset = Math.min(100, Math.max(0, Math.round(Number(p.mobReadTabOffset ?? 50))));
    const horizontalEdge = side === 'top' || side === 'bottom';
    const presets = horizontalEdge
        ? [
              [6, '靠左'],
              [50, '居中'],
              [94, '靠右'],
          ]
        : [
              [4, '靠上'],
              [50, '居中'],
              [92, '靠下'],
          ];

    return `
        <div class="st-phone-ctrl-row">
            <span class="st-phone-ctrl-label">停靠边</span>
            <div class="st-seg">
                ${[
                    ['left', '左侧'],
                    ['right', '右侧'],
                    ['top', '顶部'],
                    ['bottom', '底部'],
                ]
                    .map(
                        ([val, label]) =>
                            `<button type="button" data-mob-tab-side="${val}"${side === val ? ' class="is-active"' : ''}>${label}</button>`,
                    )
                    .join('')}
            </div>
        </div>
        <div class="st-phone-ctrl-row">
            <span class="st-phone-ctrl-label">沿边位置</span>
            <div class="st-phone-offset-box">
                <input type="range" class="st-mob-tab-offset" min="0" max="100" step="1" value="${offset}">
                <span class="st-set-range-val st-mob-tab-offset-val">${offset}%</span>
            </div>
        </div>
        <div class="st-phone-ctrl-row">
            <span class="st-phone-ctrl-label">快捷位置</span>
            <div class="st-phone-presets">
                ${presets
                    .map(
                        ([v, label]) =>
                            `<button type="button" class="st-phone-preset-btn${Math.abs(offset - v) <= 2 ? ' is-active' : ''}" data-mob-tab-preset="${v}">${label}</button>`,
                    )
                    .join('')}
            </div>
        </div>`;
}

function buildReadOrderListHtml(p) {
    const order = sanitizeReadSetOrder(p.readSetOrder);
    const foldEnabled = p.readSetFoldEnabled !== false;
    const foldedSet = new Set(sanitizeReadSetFolded(p.readSetFolded));
    const showFav = p.showWorkspaceFavorites !== false;

    return order
        .map((id, idx) => {
            const meta = READ_SET_ITEM_MAP.get(id);
            if (!meta) return '';
            const isFolded = foldedSet.has(id);
            const isFavOff = id === 'favorites' && !showFav;
            return `
                <div class="st-rl-order-item${isFolded && foldEnabled ? ' is-folded' : ''}${isFavOff ? ' is-muted' : ''}" data-order-id="${esc(id)}">
                    <span class="st-rl-order-drag" title="拖动调整顺序" aria-hidden="true">
                        <i class="fa-solid fa-grip-vertical"></i>
                    </span>
                    <i class="${esc(meta.icon)} st-rl-order-ico" aria-hidden="true"></i>
                    <span class="st-rl-order-name">${esc(meta.label)}</span>
                    ${isFavOff ? '<span class="st-rl-order-tag">已关闭</span>' : ''}
                    <div class="st-rl-order-acts">
                        <button type="button" class="st-rl-move-btn" data-order-move="up" data-order-id="${esc(id)}" title="上移" aria-label="上移"${idx === 0 ? ' disabled' : ''}>
                            <i class="fa-solid fa-chevron-up" aria-hidden="true"></i>
                        </button>
                        <button type="button" class="st-rl-move-btn" data-order-move="down" data-order-id="${esc(id)}" title="下移" aria-label="下移"${idx === order.length - 1 ? ' disabled' : ''}>
                            <i class="fa-solid fa-chevron-down" aria-hidden="true"></i>
                        </button>
                        ${
                            foldEnabled
                                ? `<button type="button" class="st-rl-fold-btn${isFolded ? ' is-folded' : ''}" data-order-fold="${esc(id)}" title="${isFolded ? '放到主栏显示' : '收进「更多」菜单'}">
                                       ${isFolded ? '收进更多' : '主栏显示'}
                                   </button>`
                                : ''
                        }
                    </div>
                </div>`;
        })
        .join('');
}

/* ------------------------------------------------------------------ */
/* 二级小弹窗构造器（主题自定义 / 另一设备宽度 / 阅读布局 / 排序 / 手机导航） */
/* ------------------------------------------------------------------ */

function buildSkinMiniPreviewHtml(skin, opts) {
    const pv = resolveSkinPreview(skin, opts);
    const styleKind = pv.style || 'flat';
    return `
        <span class="st-skin-preview st-skin-mini-pv is-${esc(styleKind)}" style="--pv-bg:${esc(pv.bg || '#232630')};--pv-card:${esc(pv.card || '#ffffff')};--pv-accent:${esc(pv.accent || '#4e94ff')}" aria-hidden="true">
            <span class="st-skin-pv-bar"></span>
            <span class="st-skin-pv-body">
                <span class="st-skin-pv-tile"></span>
                <span class="st-skin-pv-tile"></span>
            </span>
        </span>`;
}

function skinHasOptsSheet(skin) {
    if (!skin) return false;
    const hasVariantControls =
        (Array.isArray(skin.variants) &&
            skin.variants.length > 1 &&
            !skin.controls?.some(c => c.key === 'variant')) ||
        (Array.isArray(skin.fxPresets) &&
            skin.fxPresets.length > 0 &&
            !skin.controls?.some(c => c.key === 'fx'));
    const hasSkinControls = Array.isArray(skin.controls) && skin.controls.length > 0;
    return hasSkinControls || hasVariantControls || Boolean(skin?.capabilities?.reader);
}

function openThemeGallerySheet(session) {
    const p = getPrefs();
    const allSkins = getAllSkins();
    const activeSkin = getSkinById(p.skin);
    const hasOpts = skinHasOptsSheet(activeSkin);
    const optsLabel = activeSkin?.optionsTitle || '自定义';
    const desc = activeSkin?.description || '跟随酒馆当前主题与自定义样式';

    const actionsHtml = hasOpts
        ? `<button type="button" class="st-btn st-btn-ghost st-sh-act-btn st-skin-open-opts">
               <i class="fa-solid fa-sliders" aria-hidden="true"></i><span>${esc(optsLabel)}</span>
           </button>`
        : '';

    const bodyHtml = `
        <div class="st-skin-grid" role="group" aria-label="选择界面主题">
            ${buildSkinCardsHtml(allSkins, activeSkin.id, p.skinOptions)}
        </div>
        <p class="st-skin-gallery-desc">${esc(desc)}</p>`;

    openSettingsSheet({
        id: 'theme-gallery',
        title: '界面主题',
        actionsHtml,
        bodyHtml,
        onMount: ({ modalEl, bodyEl }) => {
            modalEl.querySelector('.st-skin-open-opts')?.addEventListener('click', () => {
                openThemeOptsSheet(activePageSession || session);
            });

            for (const btn of bodyEl.querySelectorAll('[data-skin]')) {
                btn.addEventListener('click', () => {
                    const skinId = btn.dataset.skin;
                    const targetSkin = getSkinById(skinId, { includeLocked: true });
                    if (targetSkin?.locked) {
                        globalThis.toastr?.info?.(targetSkin.lockedReason || '该主题尚未完成，敬请期待');
                        return;
                    }
                    if (skinId === getPrefs().skin) return;
                    setPref('skin', skinId);
                    session?.commitSkin?.();
                    openThemeGallerySheet(activePageSession || session);
                });
            }
        },
    });
}

function openThemeOptsSheet(session) {
    const p = getPrefs();
    const activeSkin = getSkinById(p.skin);
    const curOpts = resolveSkinOptions(activeSkin, p.skinOptions?.[activeSkin.id]);
    const isDual = Boolean(activeSkin?.capabilities?.reader);
    const hasVariantControls =
        (Array.isArray(activeSkin.variants) &&
            activeSkin.variants.length > 1 &&
            !activeSkin.controls?.some(c => c.key === 'variant')) ||
        (Array.isArray(activeSkin.fxPresets) &&
            activeSkin.fxPresets.length > 0 &&
            !activeSkin.controls?.some(c => c.key === 'fx'));
    const hasSkinControls = Array.isArray(activeSkin.controls) && activeSkin.controls.length > 0;
    const skinModified =
        (hasSkinControls || hasVariantControls) && hasSkinOptionOverrides(activeSkin, p.skinOptions?.[activeSkin.id]);

    const actionsHtml = `
        ${
            isDual
                ? `<button type="button" class="st-btn st-btn-ghost st-sh-act-btn st-skin-export-native" title="将当前配色与样式保存为酒馆独立主题">
                       <i class="fa-solid fa-file-export" aria-hidden="true"></i><span>导出主题</span>
                   </button>`
                : ''
        }
        ${
            skinModified
                ? `<button type="button" class="st-btn st-btn-ghost st-sh-act-btn st-skin-opts-reset">
                       <i class="fa-solid fa-rotate-left" aria-hidden="true"></i><span>恢复默认</span>
                   </button>`
                : ''
        }`;

    const bodyHtml = `
        <div class="st-set-group-list">
            ${buildSkinVariantFxControlsHtml(activeSkin, curOpts)}
            ${(activeSkin.controls || []).map(ctrl => buildSkinControlHtml(ctrl, curOpts, activeSkin.id)).join('')}
        </div>`;

    openSettingsSheet({
        id: 'theme-opts',
        title: activeSkin.optionsTitle || `${activeSkin.label || '主题'}自定义`,
        actionsHtml,
        bodyHtml,
        onMount: ({ modalEl, bodyEl }) => {
            const flatControls = flattenSkinControls(activeSkin.controls);
            const ctrlByKey = new Map(flatControls.map(c => [c.key, c]));

            const syncPreviewAndSummary = nextOpts => {
                session?.syncSkinPreview?.(activeSkin, nextOpts);
                session?.syncSummaries?.();
            };

            const refreshSheet = () => {
                const prevScroll = bodyEl?.scrollTop || 0;
                openThemeOptsSheet(session);
                const nextBody = sheetModalEl?.querySelector('.st-sh-body');
                if (nextBody) nextBody.scrollTop = prevScroll;
                session?.syncSummaries?.();
            };

            modalEl.querySelector('.st-skin-export-native')?.addEventListener('click', async () => {
                const exportRes = await exportSkinAsNativeTheme({ skinId: activeSkin.id });
                if (exportRes?.ok) {
                    globalThis.toastr?.success?.(`已保存独立酒馆主题「${exportRes.name}」`);
                } else {
                    globalThis.toastr?.warning?.(exportRes?.reason || '导出酒馆主题失败');
                }
            });

            modalEl.querySelector('.st-skin-opts-reset')?.addEventListener('click', () => {
                resetSkinOptions(activeSkin.id);
                if (activeSkin.capabilities?.reader) {
                    applySkin({ syncNative: true, onThemeReady: () => session?.onSkinChange?.() });
                } else {
                    refreshSkinTokens(activeSkin.id);
                }
                session?.onSkinChange?.();
                syncPreviewAndSummary(resolveSkinOptions(activeSkin, getSkinOptions(activeSkin.id)));
                refreshSheet();
            });

            for (const grp of bodyEl.querySelectorAll('.st-skin-adv-group[data-skin-group-id]')) {
                grp.addEventListener('toggle', () => {
                    const gid = grp.dataset.skinGroupId;
                    if (!gid) return;
                    if (grp.open) openSkinAdvGroups.add(gid);
                    else openSkinAdvGroups.delete(gid);
                });
            }

            for (const btn of bodyEl.querySelectorAll('[data-skin-variant-opt]')) {
                btn.addEventListener('click', () => {
                    const val = btn.dataset.skinVariantOpt;
                    patchSkinOptions(activeSkin.id, { variant: val });
                    if (activeSkin.capabilities?.reader && getPrefs().skinScope !== 'shell') {
                        applySkin({ syncNative: true, onThemeReady: () => session?.onSkinChange?.() });
                    } else {
                        refreshSkinTokens(activeSkin.id);
                    }
                    session?.onSkinChange?.();
                    syncPreviewAndSummary(resolveSkinOptions(activeSkin, getSkinOptions(activeSkin.id)));
                    refreshSheet();
                });
            }

            for (const btn of bodyEl.querySelectorAll('[data-skin-fx-opt]')) {
                btn.addEventListener('click', () => {
                    const val = btn.dataset.skinFxOpt;
                    patchSkinOptions(activeSkin.id, { fx: val });
                    refreshSkinTokens(activeSkin.id);
                    session?.onSkinChange?.();
                    setActiveSegButton(btn, '[data-skin-fx-opt]');
                    syncPreviewAndSummary(resolveSkinOptions(activeSkin, getSkinOptions(activeSkin.id)));
                });
            }

            const fxSelBtn = bodyEl.querySelector('[data-skin-fx-select]');
            fxSelBtn?.addEventListener('click', () => {
                const liveOpts = resolveSkinOptions(activeSkin, getSkinOptions(activeSkin.id));
                const curFx = liveOpts.fx ?? activeSkin.defaultFx ?? 'none';
                openSelectMenuPop(
                    fxSelBtn,
                    activeSkin.fxPresets.map(f => ({ value: f.id, label: f.label })),
                    curFx,
                    val => {
                        patchSkinOptions(activeSkin.id, { fx: val });
                        refreshSkinTokens(activeSkin.id);
                        session?.onSkinChange?.();
                        const labelEl = fxSelBtn.querySelector('.st-set-select-label');
                        const matched = activeSkin.fxPresets.find(f => f.id === val);
                        if (labelEl && matched) labelEl.textContent = matched.label;
                        syncPreviewAndSummary(resolveSkinOptions(activeSkin, getSkinOptions(activeSkin.id)));
                    },
                );
            });

            for (const btn of bodyEl.querySelectorAll('[data-skin-swatch-key]')) {
                btn.addEventListener('click', () => {
                    const key = btn.dataset.skinSwatchKey;
                    const itemId = btn.dataset.skinSwatchId;
                    const ctrl = ctrlByKey.get(key);
                    const item = ctrl?.items?.find(it => it.id === itemId);
                    if (!item) return;
                    const patch =
                        item.patch && typeof item.patch === 'object'
                            ? { [key]: item.id, ...item.patch }
                            : { [key]: item.id };
                    patchSkinOptions(activeSkin.id, patch);
                    refreshSkinTokens(activeSkin.id);
                    session?.onSkinChange?.();
                    syncPreviewAndSummary(resolveSkinOptions(activeSkin, getSkinOptions(activeSkin.id)));
                    refreshSheet();
                });
            }

            const applySkinSegValue = (key, val) => {
                const ctrl = ctrlByKey.get(key);
                const opt = ctrl?.options?.find(o => o.value === val);
                const liveOpts = resolveSkinOptions(activeSkin, getSkinOptions(activeSkin.id));
                const extra = typeof ctrl?.onChangePatch === 'function' ? ctrl.onChangePatch(val, liveOpts) : null;
                patchSkinOptions(activeSkin.id, { [key]: val, ...(extra || null) });
                if (ctrl?.syncNative && activeSkin.capabilities?.reader) {
                    applySkin({ syncNative: true, onThemeReady: () => session?.onSkinChange?.() });
                } else {
                    refreshSkinTokens(activeSkin.id);
                }
                session?.onSkinChange?.();
                syncPreviewAndSummary(resolveSkinOptions(activeSkin, getSkinOptions(activeSkin.id)));
                if (opt?.openModule && typeof session?.onOpenModule === 'function') {
                    closeSettingsSheet();
                    session.onOpenModule(opt.openModule);
                    return true;
                }
                return false;
            };

            for (const btn of bodyEl.querySelectorAll('[data-skin-seg-key]')) {
                btn.addEventListener('click', () => {
                    const key = btn.dataset.skinSegKey;
                    const val = btn.dataset.skinSegVal;
                    if (applySkinSegValue(key, val)) return;
                    setActiveSegButton(btn, `[data-skin-seg-key="${key}"]`);
                    refreshSheet();
                });
            }

            for (const selBtn of bodyEl.querySelectorAll('[data-skin-select-key]')) {
                selBtn.addEventListener('click', () => {
                    const key = selBtn.dataset.skinSelectKey;
                    const ctrl = ctrlByKey.get(key);
                    if (!ctrl) return;
                    const liveOpts = resolveSkinOptions(activeSkin, getSkinOptions(activeSkin.id));
                    openSelectMenuPop(selBtn, ctrl.options || [], liveOpts[key], val => {
                        if (applySkinSegValue(key, val)) return;
                        const labelEl = selBtn.querySelector('.st-set-select-label');
                        const matched = ctrl.options?.find(o => o.value === val);
                        if (labelEl && matched) labelEl.textContent = matched.label;
                        refreshSheet();
                    });
                });
            }

            for (const input of bodyEl.querySelectorAll('.st-skin-color-input')) {
                const key = input.dataset.skinColorKey;
                const ctrl = ctrlByKey.get(key);
                const hexEl = bodyEl.querySelector(`[data-skin-color-hex='${key}']`);
                const buildPatch = val => {
                    const extra =
                        typeof ctrl?.onChangePatch === 'function' ? ctrl.onChangePatch(val, getSkinOptions(activeSkin.id)) : null;
                    return { [key]: val, ...(extra || null) };
                };
                input.addEventListener('input', () => {
                    const val = String(input.value || '').toLowerCase();
                    if (hexEl) hexEl.textContent = val.toUpperCase();
                    const patch = buildPatch(val);
                    const previewOpts = resolveSkinOptions(activeSkin, { ...getSkinOptions(activeSkin.id), ...patch });
                    refreshSkinTokens(activeSkin.id, previewOpts);
                    syncPreviewAndSummary(previewOpts);
                });
                input.addEventListener('change', () => {
                    const val = String(input.value || '').toLowerCase();
                    patchSkinOptions(activeSkin.id, buildPatch(val));
                    refreshSkinTokens(activeSkin.id);
                    session?.onSkinChange?.();
                    syncPreviewAndSummary(resolveSkinOptions(activeSkin, getSkinOptions(activeSkin.id)));
                    refreshSheet();
                });
            }

            for (const range of bodyEl.querySelectorAll('.st-skin-range-input')) {
                const key = range.dataset.skinRangeKey;
                const unit = range.dataset.skinRangeUnit || '';
                const valEl = bodyEl.querySelector(`[data-skin-range-val='${key}']`);
                bindTouchSafeRange(range, {
                    valEl,
                    unit,
                    onPreview: num => {
                        const previewOpts = resolveSkinOptions(activeSkin, { ...getSkinOptions(activeSkin.id), [key]: num });
                        refreshSkinTokens(activeSkin.id, previewOpts);
                        syncPreviewAndSummary(previewOpts);
                    },
                    onCommit: num => {
                        patchSkinOptions(activeSkin.id, { [key]: num });
                        refreshSkinTokens(activeSkin.id);
                        session?.onSkinChange?.();
                        syncPreviewAndSummary(resolveSkinOptions(activeSkin, getSkinOptions(activeSkin.id)));
                    },
                });
            }

            for (const chk of bodyEl.querySelectorAll('.st-skin-toggle-input')) {
                chk.addEventListener('change', () => {
                    const key = chk.dataset.skinToggleKey;
                    patchSkinOptions(activeSkin.id, { [key]: chk.checked });
                    refreshSkinTokens(activeSkin.id);
                    session?.onSkinChange?.();
                    syncPreviewAndSummary(resolveSkinOptions(activeSkin, getSkinOptions(activeSkin.id)));
                    refreshSheet();
                });
            }
        },
    });
}

function openOtherWidthSheet(session) {
    const p = getPrefs();
    const isMob = window.innerWidth <= 768;
    const targetMob = !isMob;
    const title = targetMob ? '手机端卡片宽度' : '电脑端卡片宽度';
    const prefKey = targetMob ? 'cardWidthMobile' : 'cardWidthDesktop';
    const min = targetMob ? 86 : 124;
    const max = targetMob ? 186 : 260;
    const curVal = targetMob ? p.cardWidthMobile : p.cardWidthDesktop;
    const tip = targetMob ? '手机与窄屏下封面墙每张卡片的最小宽度' : '宽屏下封面墙每张卡片的最小宽度';

    openSettingsSheet({
        id: 'other-width',
        title,
        bodyHtml: `
            <div class="st-set-group-list">
                <div class="st-set-row st-set-range-row">
                    <div class="st-set-row-info">
                        ${rowTitleHtml(title, { tip })}
                    </div>
                    <div class="st-set-range-wrap">
                        <input type="range" class="st-other-width-range" min="${min}" max="${max}" step="4" value="${curVal}">
                        <span class="st-set-range-val st-other-width-val">${curVal}px</span>
                    </div>
                </div>
            </div>`,
        onMount: ({ bodyEl }) => {
            const range = bodyEl.querySelector('.st-other-width-range');
            const valEl = bodyEl.querySelector('.st-other-width-val');
            bindTouchSafeRange(range, {
                valEl,
                unit: 'px',
                onCommit: v => {
                    setPref(prefKey, v);
                    session?.syncSummaries?.();
                },
            });
        },
    });
}

function openReaderLayoutSheet(device, session) {
    const isPc = device === 'pc';
    const title = isPc ? '电脑端阅读栏布局' : '手机端阅读栏布局';
    const liveDrawerCount = document.querySelectorAll('#top-settings-holder > .drawer').length;
    const setCount = Math.max(8, liveDrawerCount > 0 ? liveDrawerCount + 1 : 10);
    const pcSheldLeftPct = pct(DESKTOP_SIM_VIEWPORT.sheldLeft, DESKTOP_SIM_VIEWPORT.width);
    const pcSheldWidthPct = pct(
        DESKTOP_SIM_VIEWPORT.sheldRight - DESKTOP_SIM_VIEWPORT.sheldLeft,
        DESKTOP_SIM_VIEWPORT.width,
    );

    const actionsHtml = `
        <button type="button" class="st-btn st-btn-ghost st-sh-act-btn st-phone-reset-btn">
            <i class="fa-solid fa-rotate-left" aria-hidden="true"></i><span>恢复默认</span>
        </button>`;

    const bodyHtml = isPc
        ? `
        <div class="st-rl-sheet">
            <div class="st-set-group-list st-rl-mode-bar">
                <div class="st-set-row">
                    <div class="st-set-row-info">
                        ${rowTitleHtml('布局方式', { tip: '上下阅读栏收纳在顶部；侧边双栏分列在页面两侧' })}
                    </div>
                    <div class="st-seg">
                        <button type="button" data-rl-mode-dev="pc" data-rl-mode="single">上下阅读栏</button>
                        <button type="button" data-rl-mode-dev="pc" data-rl-mode="dual">侧边双栏</button>
                    </div>
                </div>
            </div>
            <div class="st-rl-pc-single-wrap"></div>
            <div class="st-pc-editor">
                <div class="st-pc-sim-col">
                    <div class="st-pc-frame" aria-label="电脑端阅读页布局预览">
                        <div class="st-pc-topbar" aria-hidden="true">
                            <span class="st-pc-dot"></span>
                            <span class="st-pc-dot"></span>
                            <span class="st-pc-dot"></span>
                            <span class="st-pc-bar-title">电脑端预览</span>
                        </div>
                        <div class="st-pc-screen">
                            <div class="st-pc-sheld" style="left:${pcSheldLeftPct};width:${pcSheldWidthPct}" aria-hidden="true">
                                <div class="st-phone-chat is-desktop">
                                    <div class="st-phone-bubble is-user"><span class="st-phone-line"></span><span class="st-phone-line is-short"></span></div>
                                    <div class="st-phone-bubble is-char"><span class="st-phone-line"></span><span class="st-phone-line"></span><span class="st-phone-line is-short"></span></div>
                                    <div class="st-phone-bubble is-char"><span class="st-phone-line"></span><span class="st-phone-line is-short"></span></div>
                                </div>
                                <div class="st-phone-input is-desktop">
                                    <span class="st-phone-input-field">输入框区域</span>
                                    <span class="st-phone-input-btn"><i class="fa-solid fa-paper-plane"></i></span>
                                </div>
                            </div>
                            <div class="st-phone-nav st-pc-nav" title="导航栏">
                                <span class="st-phone-nav-chip"><i class="fa-solid fa-chevron-left"></i></span>
                                <span class="st-phone-nav-chip"><i class="fa-regular fa-id-card"></i></span>
                                <span class="st-phone-nav-chip"><i class="fa-solid fa-chevron-up"></i></span>
                                <span class="st-phone-nav-chip"><i class="fa-solid fa-chevron-down"></i></span>
                            </div>
                            <div class="st-phone-set st-pc-set" title="设置栏"></div>
                        </div>
                    </div>
                    <div class="st-phone-legend">
                        <span class="st-phone-legend-item"><span class="st-phone-legend-swatch is-nav"></span>导航栏</span>
                        <span class="st-phone-legend-item"><span class="st-phone-legend-swatch"></span>设置栏</span>
                        <span class="st-phone-legend-item"><span class="st-phone-legend-swatch is-sheld"></span>聊天区域</span>
                    </div>
                    <div class="st-phone-sim-status st-pc-sim-status"></div>
                </div>
                <div class="st-phone-ctrl-col">
                    <div class="st-phone-sec" data-sec="pc-nav">
                        <div class="st-phone-sec-head"><span class="st-phone-sec-title">导航栏</span></div>
                        <div class="st-phone-sec-body st-pc-nav-body"></div>
                    </div>
                    <div class="st-phone-sec" data-sec="pc-set">
                        <div class="st-phone-sec-head"><span class="st-phone-sec-title">设置栏</span></div>
                        <div class="st-phone-sec-body st-pc-set-body"></div>
                    </div>
                </div>
            </div>
        </div>`
        : `
        <div class="st-rl-sheet">
            <div class="st-set-group-list st-rl-mode-bar">
                <div class="st-set-row">
                    <div class="st-set-row-info">
                        ${rowTitleHtml('布局方式', { tip: '上下阅读栏可滑动或点空白处显隐；侧边双栏通过贴边按钮展开' })}
                    </div>
                    <div class="st-seg">
                        <button type="button" data-rl-mode-dev="mob" data-rl-mode="single">上下阅读栏</button>
                        <button type="button" data-rl-mode-dev="mob" data-rl-mode="dual">侧边双栏</button>
                    </div>
                </div>
            </div>
            <div class="st-rl-mob-single-wrap"></div>
            <div class="st-rl-mob-dual-wrap">
                <div class="st-set-group-list st-rl-mob-opts">
                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${rowTitleHtml('双击聊天区展开工具栏', { tip: '收起时双击聊天空白处即可快速展开' })}
                        </div>
                        ${switchHtml({ cls: 'st-set-mob-dbltap', label: '双击聊天区展开工具栏' })}
                    </div>
                </div>
                <div class="st-phone-editor">
                    <div class="st-phone-sim-col">
                        <div class="st-seg st-phone-sim-tabs">
                            <button type="button" data-sim-mode="expanded">展开态</button>
                            <button type="button" data-sim-mode="collapsed">收起态</button>
                        </div>
                        <div class="st-phone-frame" aria-label="手机阅读页布局预览">
                            <div class="st-phone-notch" aria-hidden="true"></div>
                            <div class="st-phone-screen">
                                <div class="st-phone-safe-top" aria-hidden="true"></div>
                                <div class="st-phone-chat" aria-hidden="true">
                                    <div class="st-phone-bubble is-user"><span class="st-phone-line"></span><span class="st-phone-line is-short"></span></div>
                                    <div class="st-phone-bubble is-char"><span class="st-phone-line"></span><span class="st-phone-line"></span><span class="st-phone-line is-short"></span></div>
                                    <div class="st-phone-bubble is-char"><span class="st-phone-line"></span><span class="st-phone-line is-short"></span></div>
                                </div>
                                <div class="st-phone-input" aria-hidden="true">
                                    <span class="st-phone-input-field">输入框区域</span>
                                    <span class="st-phone-input-btn"><i class="fa-solid fa-paper-plane"></i></span>
                                </div>
                                <button type="button" class="st-phone-ear" title="点击预览展开" aria-label="贴边按钮">
                                    <i class="fa-solid fa-chevron-right" aria-hidden="true"></i>
                                    <span class="st-phone-ear-bar"></span>
                                </button>
                                <div class="st-phone-nav st-mob-nav" title="导航栏">
                                    <span class="st-phone-nav-chip"><i class="fa-solid fa-chevron-left"></i></span>
                                    <span class="st-phone-nav-chip"><i class="fa-regular fa-id-card"></i></span>
                                    <span class="st-phone-nav-chip"><i class="fa-solid fa-chevron-up"></i></span>
                                    <span class="st-phone-nav-chip"><i class="fa-solid fa-chevron-down"></i></span>
                                    <span class="st-phone-nav-chip is-collapse" title="点击预览收起"><i class="fa-solid fa-angles-left"></i></span>
                                </div>
                                <div class="st-phone-set st-mob-set" title="设置栏"></div>
                            </div>
                        </div>
                        <div class="st-phone-legend">
                            <span class="st-phone-legend-item"><span class="st-phone-legend-swatch is-nav"></span>贴边 / 导航栏</span>
                            <span class="st-phone-legend-item"><span class="st-phone-legend-swatch"></span>设置栏</span>
                        </div>
                        <div class="st-phone-sim-status st-mob-sim-status"></div>
                        <div class="st-phone-sim-tip">可点击预览中的按钮或屏幕测试展开/收起</div>
                    </div>
                    <div class="st-phone-ctrl-col">
                        <div class="st-phone-sec" data-sec="ear">
                            <div class="st-phone-sec-head"><span class="st-phone-sec-title">贴边按钮</span></div>
                            <div class="st-phone-sec-body st-phone-ear-body"></div>
                        </div>
                        <div class="st-phone-sec" data-sec="mob-nav">
                            <div class="st-phone-sec-head"><span class="st-phone-sec-title">导航栏</span></div>
                            <div class="st-phone-sec-body st-phone-nav-body"></div>
                        </div>
                        <div class="st-phone-sec" data-sec="mob-set">
                            <div class="st-phone-sec-head"><span class="st-phone-sec-title">设置栏</span></div>
                            <div class="st-phone-sec-body st-phone-set-body"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>`;

    openSettingsSheet({
        id: isPc ? 'reader-pc' : 'reader-mob',
        title,
        wide: true,
        actionsHtml,
        bodyHtml,
        onMount: ({ modalEl, bodyEl }) => {
            const dotsHtml = Array.from({ length: setCount }, (_, i) =>
                `<span class="st-phone-set-dot${i === setCount - 1 ? ' is-gear' : ''}"></span>`,
            ).join('');

            const pcSingleWrap = bodyEl.querySelector('.st-rl-pc-single-wrap');
            const pcDualEditor = bodyEl.querySelector('.st-pc-editor');
            const pcNavBody = bodyEl.querySelector('.st-pc-nav-body');
            const pcSetBody = bodyEl.querySelector('.st-pc-set-body');
            const pcNavEl = bodyEl.querySelector('.st-pc-nav');
            const pcSetEl = bodyEl.querySelector('.st-pc-set');
            const pcStatusEl = bodyEl.querySelector('.st-pc-sim-status');

            const mobSingleWrap = bodyEl.querySelector('.st-rl-mob-single-wrap');
            const mobDualWrap = bodyEl.querySelector('.st-rl-mob-dual-wrap');
            const dblTapInput = bodyEl.querySelector('.st-set-mob-dbltap');
            const earBody = bodyEl.querySelector('.st-phone-ear-body');
            const mobNavBody = bodyEl.querySelector('.st-phone-nav-body');
            const mobSetBody = bodyEl.querySelector('.st-phone-set-body');
            const earEl = bodyEl.querySelector('.st-phone-ear');
            const mobNavEl = bodyEl.querySelector('.st-mob-nav');
            const mobSetEl = bodyEl.querySelector('.st-mob-set');
            const mobStatusEl = bodyEl.querySelector('.st-mob-sim-status');
            const tipEl = bodyEl.querySelector('.st-phone-sim-tip');
            const screenEl = bodyEl.querySelector('.st-phone-screen');

            if (pcSetEl) pcSetEl.innerHTML = dotsHtml;
            if (mobSetEl) mobSetEl.innerHTML = dotsHtml;

            const updateSim = () => {
                const p = getPrefs();
                const isSingle = isPc ? p.pcReadLayoutMode === 'single' : p.mobReadLayoutMode !== 'dual';
                for (const mBtn of bodyEl.querySelectorAll('[data-rl-mode-dev]')) {
                    mBtn.classList.toggle('is-active', mBtn.dataset.rlMode === (isSingle ? 'single' : 'dual'));
                }
                if (isPc) {
                    if (pcSingleWrap) pcSingleWrap.hidden = !isSingle;
                    if (pcDualEditor) pcDualEditor.hidden = isSingle;
                    const pcLayout = solveDesktopReaderLayout(p, DESKTOP_SIM_VIEWPORT, { navCount: 5, setCount });
                    const { width: pvw, height: pvh } = pcLayout.viewport;
                    if (pcNavEl) {
                        pcNavEl.dataset.dir = pcLayout.nav.dir;
                        pcNavEl.style.left = pct(pcLayout.nav.x, pvw);
                        pcNavEl.style.top = pct(pcLayout.nav.y, pvh);
                        pcNavEl.style.width = pct(pcLayout.nav.w, pvw);
                        pcNavEl.style.height = pct(pcLayout.nav.h, pvh);
                    }
                    if (pcSetEl) {
                        pcSetEl.dataset.dir = pcLayout.set.dir;
                        pcSetEl.style.left = pct(pcLayout.set.x, pvw);
                        pcSetEl.style.top = pct(pcLayout.set.y, pvh);
                        pcSetEl.style.width = pct(pcLayout.set.w, pvw);
                        pcSetEl.style.height = pct(pcLayout.set.h, pvh);
                    }
                    if (pcStatusEl) {
                        pcStatusEl.classList.toggle('is-adjusted', pcLayout.adjusted);
                        pcStatusEl.innerHTML = pcLayout.adjusted
                            ? `<i class="fa-solid fa-wand-magic-sparkles" aria-hidden="true"></i> ${esc(pcLayout.conflictNote)}`
                            : '<i class="fa-solid fa-check" aria-hidden="true"></i> 布局正常，无重叠';
                    }
                } else {
                    if (mobSingleWrap) mobSingleWrap.hidden = !isSingle;
                    if (mobDualWrap) mobDualWrap.hidden = isSingle;
                    const mobLayout = solveMobileReaderLayout(p, MOBILE_SIM_VIEWPORT, { navCount: 6, setCount });
                    const { width: mvw, height: mvh } = mobLayout.viewport;
                    const isCollapsed = readerSimState.mobSimMode === 'collapsed';
                    for (const btn of bodyEl.querySelectorAll('[data-sim-mode]')) {
                        btn.classList.toggle('is-active', btn.dataset.simMode === readerSimState.mobSimMode);
                    }
                    screenEl?.classList.toggle('is-sim-collapsed', isCollapsed);
                    if (earEl) {
                        earEl.hidden = !isCollapsed;
                        earEl.dataset.edgeSide = mobLayout.ear.side;
                        earEl.style.left = pct(mobLayout.ear.x, mvw);
                        earEl.style.top = pct(mobLayout.ear.y, mvh);
                        earEl.style.width = pct(mobLayout.ear.w, mvw);
                        earEl.style.height = pct(mobLayout.ear.h, mvh);
                    }
                    if (mobNavEl) {
                        mobNavEl.hidden = isCollapsed;
                        mobNavEl.dataset.dir = mobLayout.nav.dir;
                        mobNavEl.style.left = pct(mobLayout.nav.x, mvw);
                        mobNavEl.style.top = pct(mobLayout.nav.y, mvh);
                        mobNavEl.style.width = pct(mobLayout.nav.w, mvw);
                        mobNavEl.style.height = pct(mobLayout.nav.h, mvh);
                    }
                    if (mobSetEl) {
                        mobSetEl.hidden = isCollapsed;
                        mobSetEl.dataset.dir = mobLayout.set.dir;
                        mobSetEl.style.left = pct(mobLayout.set.x, mvw);
                        mobSetEl.style.top = pct(mobLayout.set.y, mvh);
                        mobSetEl.style.width = pct(mobLayout.set.w, mvw);
                        mobSetEl.style.height = pct(mobLayout.set.h, mvh);
                    }
                    if (mobStatusEl) {
                        if (isCollapsed) {
                            mobStatusEl.classList.remove('is-adjusted');
                            const sideName = TAB_SIDE_LABELS[mobLayout.ear.side] || '右侧';
                            mobStatusEl.innerHTML = `<i class="fa-solid fa-eye-slash" aria-hidden="true"></i> 收起态：贴边按钮位于${sideName}（${mobLayout.ear.offset}%）`;
                        } else {
                            mobStatusEl.classList.toggle('is-adjusted', mobLayout.adjusted);
                            mobStatusEl.innerHTML = mobLayout.adjusted
                                ? `<i class="fa-solid fa-wand-magic-sparkles" aria-hidden="true"></i> ${esc(mobLayout.conflictNote)}`
                                : '<i class="fa-solid fa-check" aria-hidden="true"></i> 布局正常，无重叠';
                        }
                    }
                    if (tipEl) {
                        tipEl.textContent = isCollapsed
                            ? p.mobReadDoubleTap
                                ? '点击贴边按钮或双击屏幕可预览展开'
                                : '点击贴边按钮可预览展开'
                            : '点击空白处或收起按钮可预览收起';
                    }
                }
                session?.syncSummaries?.();
            };

            const syncBodies = () => {
                const prevTop = bodyEl.scrollTop;
                const p = getPrefs();
                if (isPc) {
                    if (pcSingleWrap) pcSingleWrap.innerHTML = buildSingleModeControlsHtml('pc', p);
                    if (pcNavBody) {
                        pcNavBody.innerHTML = buildPlaceSegHtml(
                            'pc',
                            'nav',
                            normalizeBarPlacement(p.pcReadNavDir, p.pcReadNavV, p.pcReadNavH, 'right'),
                        );
                    }
                    if (pcSetBody) {
                        pcSetBody.innerHTML = buildPlaceSegHtml(
                            'pc',
                            'set',
                            normalizeBarPlacement(p.pcReadSetDir, p.pcReadSetV, p.pcReadSetH, 'right'),
                        );
                    }
                } else {
                    if (mobSingleWrap) mobSingleWrap.innerHTML = buildSingleModeControlsHtml('mob', p);
                    if (dblTapInput) dblTapInput.checked = Boolean(p.mobReadDoubleTap);
                    if (earBody) {
                        earBody.innerHTML = buildTabOffsetSectionHtml(p);
                        const offsetRange = earBody.querySelector('.st-mob-tab-offset');
                        const offsetVal = earBody.querySelector('.st-mob-tab-offset-val');
                        bindTouchSafeRange(offsetRange, {
                            valEl: offsetVal,
                            unit: '%',
                            onPreview: val => {
                                setPref('mobReadTabOffset', val);
                                for (const pBtn of earBody.querySelectorAll('[data-mob-tab-preset]')) {
                                    pBtn.classList.toggle('is-active', Math.abs(val - Number(pBtn.dataset.mobTabPreset)) <= 2);
                                }
                                readerSimState.mobSimMode = 'collapsed';
                                updateSim();
                            },
                            onCommit: val => {
                                setPref('mobReadTabOffset', val);
                                readerSimState.mobSimMode = 'collapsed';
                                updateSim();
                            },
                        });
                    }
                    if (mobNavBody) {
                        mobNavBody.innerHTML = buildPlaceSegHtml(
                            'mob',
                            'nav',
                            normalizeBarPlacement(p.mobReadNavDir, p.mobReadNavV, p.mobReadNavH, 'right'),
                        );
                    }
                    if (mobSetBody) {
                        mobSetBody.innerHTML = buildPlaceSegHtml(
                            'mob',
                            'set',
                            normalizeBarPlacement(p.mobReadSetDir, p.mobReadSetV, p.mobReadSetH, 'right'),
                        );
                    }
                }
                updateSim();
                bodyEl.scrollTop = Math.min(prevTop, Math.max(0, bodyEl.scrollHeight - bodyEl.clientHeight));
            };

            syncBodies();

            modalEl.querySelector('.st-phone-reset-btn')?.addEventListener('click', () => {
                const keys = isPc ? PC_LAYOUT_PREF_KEYS : MOB_LAYOUT_PREF_KEYS;
                for (const key of keys) setPref(key, DEFAULTS[key]);
                syncBodies();
            });

            dblTapInput?.addEventListener('change', () => {
                setPref('mobReadDoubleTap', dblTapInput.checked);
                updateSim();
            });

            bodyEl.addEventListener('change', ev => {
                const target = ev.target instanceof HTMLInputElement ? ev.target : null;
                if (!target) return;
                if (target.classList.contains('st-set-rl-autohide')) {
                    setPref(isPc ? 'pcReadAutoHide' : 'mobReadAutoHide', target.checked);
                    session?.syncSummaries?.();
                } else if (target.classList.contains('st-set-rl-scrollup')) {
                    setPref(isPc ? 'pcReadScrollUpReveal' : 'mobReadScrollUpReveal', target.checked);
                }
            });

            bodyEl.addEventListener('click', ev => {
                const target = ev.target instanceof Element ? ev.target : null;
                if (!target) return;

                const modeBtn = target.closest('[data-rl-mode-dev]');
                if (modeBtn) {
                    const mode = modeBtn.dataset.rlMode === 'single' ? 'single' : 'dual';
                    setPref(isPc ? 'pcReadLayoutMode' : 'mobReadLayoutMode', mode);
                    updateSim();
                    return;
                }

                const idleBtn = target.closest('[data-rl-idle-select]');
                if (idleBtn) {
                    const p = getPrefs();
                    const cur = Number.isFinite(Number(isPc ? p.pcReadIdleHideSec : p.mobReadIdleHideSec))
                        ? Math.round(Number(isPc ? p.pcReadIdleHideSec : p.mobReadIdleHideSec))
                        : 5;
                    openSelectMenuPop(idleBtn, IDLE_HIDE_OPTIONS, String(cur), val => {
                        const sec = Number(val);
                        setPref(isPc ? 'pcReadIdleHideSec' : 'mobReadIdleHideSec', sec);
                        const lbl = idleBtn.querySelector('.st-set-select-label');
                        const matched = IDLE_HIDE_OPTIONS.find(o => o.value === val);
                        if (lbl && matched) lbl.textContent = matched.label;
                    });
                    return;
                }

                const blankTapBtn = target.closest('[data-rl-blank-tap]');
                if (blankTapBtn) {
                    setPref('readBlankTapMode', blankTapBtn.dataset.rlBlankTap);
                    setActiveSegButton(blankTapBtn, '[data-rl-blank-tap]');
                    return;
                }

                const simBtn = target.closest('[data-sim-mode]');
                if (simBtn) {
                    readerSimState.mobSimMode = simBtn.dataset.simMode === 'collapsed' ? 'collapsed' : 'expanded';
                    updateSim();
                    return;
                }

                if (target.closest('.st-phone-ear')) {
                    readerSimState.mobSimMode = 'expanded';
                    updateSim();
                    return;
                }

                if (target.closest('.st-phone-nav-chip.is-collapse')) {
                    readerSimState.mobSimMode = 'collapsed';
                    updateSim();
                    return;
                }

                const sideBtn = target.closest('[data-mob-tab-side]');
                if (sideBtn) {
                    setPref('mobReadTabSide', sideBtn.dataset.mobTabSide);
                    readerSimState.mobSimMode = 'collapsed';
                    syncBodies();
                    return;
                }

                const presetBtn = target.closest('[data-mob-tab-preset]');
                if (presetBtn) {
                    setPref('mobReadTabOffset', Number(presetBtn.dataset.mobTabPreset));
                    readerSimState.mobSimMode = 'collapsed';
                    syncBodies();
                    return;
                }

                const barBtn = target.closest('[data-rl-bar]');
                if (barBtn) {
                    const role = barBtn.dataset.rlBar;
                    const isNav = role === 'nav';
                    const prefix = isPc ? 'pcRead' : 'mobRead';
                    const part = isNav ? 'Nav' : 'Set';
                    const kDir = `${prefix}${part}Dir`;
                    const kV = `${prefix}${part}V`;
                    const kH = `${prefix}${part}H`;
                    const defH = isNav ? 'left' : 'right';

                    if (barBtn.dataset.rlDir) {
                        const p = getPrefs();
                        const norm = normalizeBarPlacement(barBtn.dataset.rlDir, p[kV], p[kH], defH);
                        setPref(kDir, norm.dir);
                        setPref(kV, norm.v);
                        setPref(kH, norm.hAlign);
                    } else if (barBtn.dataset.rlV) {
                        setPref(kV, barBtn.dataset.rlV);
                    } else if (barBtn.dataset.rlH) {
                        setPref(kH, barBtn.dataset.rlH);
                    }
                    if (!isPc) readerSimState.mobSimMode = 'expanded';
                    syncBodies();
                }
            });

            screenEl?.addEventListener('click', ev => {
                if (ev.target.closest('.st-phone-ear, .st-phone-nav, .st-phone-set')) return;
                if (readerSimState.mobSimMode === 'expanded') {
                    readerSimState.mobSimMode = 'collapsed';
                    updateSim();
                }
            });

            screenEl?.addEventListener('dblclick', ev => {
                if (ev.target.closest('.st-phone-ear, .st-phone-nav, .st-phone-set')) return;
                if (getPrefs().mobReadDoubleTap && readerSimState.mobSimMode === 'collapsed') {
                    readerSimState.mobSimMode = 'expanded';
                    updateSim();
                }
            });
        },
    });
}

function openReadOrderSheet(session) {
    const p = getPrefs();
    const actionsHtml = `
        <button type="button" class="st-btn st-btn-ghost st-sh-act-btn st-rl-order-reset">
            <i class="fa-solid fa-rotate-left" aria-hidden="true"></i><span>恢复默认</span>
        </button>`;

    const bodyHtml = `
        <div class="st-set-group-list">
            <div class="st-set-row">
                <div class="st-set-row-info">
                    ${rowTitleHtml('折叠低频设置项到「更多」', { tip: '仅在主栏保留常用项，其余收纳进「更多」菜单' })}
                </div>
                ${switchHtml({
                    cls: 'st-set-rl-fold-enabled',
                    checked: p.readSetFoldEnabled !== false,
                    label: '折叠低频设置项到「更多」',
                })}
            </div>
        </div>
        <div class="st-rl-order-hint">按住左侧拖柄拖动或点击箭头调整顺序</div>
        <div class="st-rl-order-list" role="list" aria-label="阅读页设置项顺序">
            ${buildReadOrderListHtml(p)}
        </div>`;

    openSettingsSheet({
        id: 'reader-order',
        title: '设置项排序与折叠',
        actionsHtml,
        bodyHtml,
        onMount: ({ modalEl, bodyEl }) => {
            const foldInput = bodyEl.querySelector('.st-set-rl-fold-enabled');
            const listEl = bodyEl.querySelector('.st-rl-order-list');

            const syncList = () => {
                const cur = getPrefs();
                if (foldInput) foldInput.checked = cur.readSetFoldEnabled !== false;
                if (listEl) listEl.innerHTML = buildReadOrderListHtml(cur);
                session?.syncSummaries?.();
            };

            modalEl.querySelector('.st-rl-order-reset')?.addEventListener('click', () => {
                setPref('readSetOrder', [...DEFAULT_READ_SET_ORDER]);
                setPref('readSetFolded', [...DEFAULT_READ_SET_FOLDED]);
                setPref('readSetFoldEnabled', DEFAULTS.readSetFoldEnabled);
                syncList();
            });

            foldInput?.addEventListener('change', () => {
                setPref('readSetFoldEnabled', foldInput.checked);
                syncList();
            });

            listEl?.addEventListener('click', ev => {
                const target = ev.target instanceof Element ? ev.target : null;
                if (!target) return;
                const moveBtn = target.closest('[data-order-move]');
                if (moveBtn) {
                    const id = moveBtn.dataset.orderId;
                    const dir = moveBtn.dataset.orderMove;
                    const list = sanitizeReadSetOrder(getPrefs().readSetOrder);
                    const idx = list.indexOf(id);
                    const targetIdx = dir === 'up' ? idx - 1 : idx + 1;
                    if (idx >= 0 && targetIdx >= 0 && targetIdx < list.length) {
                        const [moved] = list.splice(idx, 1);
                        list.splice(targetIdx, 0, moved);
                        setPref('readSetOrder', list);
                        syncList();
                    }
                    return;
                }
                const foldBtn = target.closest('[data-order-fold]');
                if (foldBtn) {
                    const id = foldBtn.dataset.orderFold;
                    const folded = new Set(sanitizeReadSetFolded(getPrefs().readSetFolded));
                    if (folded.has(id)) folded.delete(id);
                    else folded.add(id);
                    setPref('readSetFolded', [...folded]);
                    syncList();
                }
            });

            if (listEl) {
                let dragState = null;
                const finishDrag = () => {
                    if (!dragState) return;
                    dragState.item.classList.remove('is-dragging');
                    listEl.classList.remove('is-reordering');
                    const newOrder = [...listEl.querySelectorAll('.st-rl-order-item')]
                        .map(el => el.dataset.orderId)
                        .filter(Boolean);
                    dragState = null;
                    if (newOrder.length > 0) {
                        setPref('readSetOrder', newOrder);
                        syncList();
                    }
                };
                listEl.addEventListener('pointerdown', ev => {
                    const handle = ev.target instanceof Element ? ev.target.closest('.st-rl-order-drag') : null;
                    if (!handle) return;
                    const item = handle.closest('.st-rl-order-item');
                    if (!(item instanceof HTMLElement)) return;
                    ev.preventDefault();
                    dragState = { item, pointerId: ev.pointerId };
                    item.classList.add('is-dragging');
                    listEl.classList.add('is-reordering');
                    try {
                        handle.setPointerCapture?.(ev.pointerId);
                    } catch {
                        /* 忽略 */
                    }
                });
                listEl.addEventListener('pointermove', ev => {
                    if (!dragState || ev.pointerId !== dragState.pointerId) return;
                    const siblings = [...listEl.querySelectorAll('.st-rl-order-item:not(.is-dragging)')];
                    let inserted = false;
                    for (const sib of siblings) {
                        const rect = sib.getBoundingClientRect();
                        if (ev.clientY < rect.top + rect.height / 2) {
                            listEl.insertBefore(dragState.item, sib);
                            inserted = true;
                            break;
                        }
                    }
                    if (!inserted) listEl.appendChild(dragState.item);
                });
                listEl.addEventListener('pointerup', ev => {
                    if (dragState && ev.pointerId === dragState.pointerId) finishDrag();
                });
                listEl.addEventListener('pointercancel', ev => {
                    if (dragState && ev.pointerId === dragState.pointerId) finishDrag();
                });
            }
        },
    });
}

function openMobNavSheet(session) {
    const p = getPrefs();
    const curMobHubLayout = p.mobHubLayout === 'list' ? 'list' : 'grid';

    openSettingsSheet({
        id: 'mob-nav',
        title: '手机端导航偏好',
        bodyHtml: `
            <div class="st-set-group-list">
                <div class="st-set-row">
                    <div class="st-set-row-info">
                        ${rowTitleHtml('进入收藏页默认展开目录', { tip: '手机端进入「收藏」时自动展开左侧目录' })}
                    </div>
                    ${switchHtml({
                        cls: 'st-set-mob-fav-auto-sub',
                        checked: p.mobWsFavAutoOpenSub !== false,
                        label: '进入收藏页默认展开目录',
                    })}
                </div>
                <div class="st-set-row">
                    <div class="st-set-row-info">
                        ${rowTitleHtml('进入设置页默认展开目录', { tip: '手机端进入设置页时自动展开左侧目录' })}
                    </div>
                    ${switchHtml({
                        cls: 'st-set-mob-ws-auto-sub',
                        checked: Boolean(p.mobWsSettingsAutoOpenSub),
                        label: '进入设置页默认展开目录',
                    })}
                </div>
                <div class="st-set-row">
                    <div class="st-set-row-info">
                        ${rowTitleHtml('底栏「酒馆」菜单样式', { tip: '选择底栏「酒馆」按钮展开后的排布方式' })}
                    </div>
                    <div class="st-seg">
                        <button type="button" data-mob-hub="grid"${curMobHubLayout === 'grid' ? ' class="is-active"' : ''}>网格图标</button>
                        <button type="button" data-mob-hub="list"${curMobHubLayout === 'list' ? ' class="is-active"' : ''}>纵向列表</button>
                    </div>
                </div>
            </div>`,
        onMount: ({ bodyEl }) => {
            bodyEl.querySelector('.st-set-mob-fav-auto-sub')?.addEventListener('change', e => {
                setPref('mobWsFavAutoOpenSub', e.target.checked);
                session?.syncSummaries?.();
            });
            bodyEl.querySelector('.st-set-mob-ws-auto-sub')?.addEventListener('change', e => {
                setPref('mobWsSettingsAutoOpenSub', e.target.checked);
                session?.syncSummaries?.();
            });
            for (const btn of bodyEl.querySelectorAll('[data-mob-hub]')) {
                btn.addEventListener('click', () => {
                    setPref('mobHubLayout', btn.dataset.mobHub);
                    setActiveSegButton(btn, '[data-mob-hub]');
                    session?.syncSummaries?.();
                });
            }
        },
    });
}

export function openSettingsSheetById(sheetId) {
    if (!sheetId || !activePageSession) return false;
    switch (sheetId) {
        case 'theme-gallery':
            openThemeGallerySheet(activePageSession);
            return true;
        case 'theme-opts':
            openThemeOptsSheet(activePageSession);
            return true;
        case 'other-width':
            openOtherWidthSheet(activePageSession);
            return true;
        case 'reader-pc':
            openReaderLayoutSheet('pc', activePageSession);
            return true;
        case 'reader-mob':
            openReaderLayoutSheet('mob', activePageSession);
            return true;
        case 'reader-order':
            openReadOrderSheet(activePageSession);
            return true;
        case 'mob-nav':
            openMobNavSheet(activePageSession);
            return true;
        default:
            return false;
    }
}

/* ------------------------------------------------------------------ */
/* 供工作台全局搜索索引浮层内的深层设置项                                */
/* ------------------------------------------------------------------ */

export function getSettingsSheetSearchEntries() {
    const p = getPrefs();
    const activeSkin = getSkinById(p.skin);
    const list = [];

    // 当前皮肤自定义项
    for (const ctrl of flattenSkinControls(activeSkin?.controls)) {
        if (!ctrl?.label) continue;
        list.push({
            cardTitle: '外观与主题',
            subOutlineTitle: '主题与外观',
            title: ctrl.label,
            desc: ctrl.desc || `${activeSkin.label || '主题'}自定义`,
            sheetId: 'theme-opts',
        });
    }

    // 另一设备卡片宽度
    const isMob = window.innerWidth <= 768;
    list.push({
        cardTitle: '书架与世界书',
        subOutlineTitle: '角色卡书架',
        title: isMob ? '电脑端卡片宽度' : '手机端卡片宽度',
        desc: isMob ? '宽屏下封面墙每张卡片的最小宽度' : '手机与窄屏下封面墙每张卡片的最小宽度',
        sheetId: 'other-width',
    });

    // 阅读页布局子项
    list.push(
        { cardTitle: '阅读与交互', subOutlineTitle: '', title: '下滑阅读时自动隐藏', desc: '向下滑动正文时自动收起阅读栏', sheetId: isMob ? 'reader-mob' : 'reader-pc' },
        { cardTitle: '阅读与交互', subOutlineTitle: '', title: '向上滚动时自动展开', desc: '向上滑动正文时重新显示阅读栏', sheetId: isMob ? 'reader-mob' : 'reader-pc' },
        { cardTitle: '阅读与交互', subOutlineTitle: '', title: '无操作自动隐藏', desc: '一段时间无操作后自动收起阅读栏', sheetId: isMob ? 'reader-mob' : 'reader-pc' },
        { cardTitle: '阅读与交互', subOutlineTitle: '', title: '点击聊天空白处显隐', desc: '点击聊天空白处显示或隐藏阅读栏', sheetId: isMob ? 'reader-mob' : 'reader-pc' },
        { cardTitle: '阅读与交互', subOutlineTitle: '', title: '双击聊天区展开工具栏', desc: '收起时双击聊天空白处即可快速展开', sheetId: 'reader-mob' },
        { cardTitle: '阅读与交互', subOutlineTitle: '', title: '贴边按钮位置', desc: '调整手机端侧边双栏收起后的贴边按钮', sheetId: 'reader-mob' },
        { cardTitle: '阅读与交互', subOutlineTitle: '', title: '折叠低频设置项到「更多」', desc: '仅在主栏保留常用项，其余收纳进「更多」菜单', sheetId: 'reader-order' },
        { cardTitle: '实验性功能', subOutlineTitle: '', title: '聊天区模糊强度', desc: '模糊强度调整', sheetId: '' },
        { cardTitle: '通用与维护', subOutlineTitle: '导航与工作台', title: '手机端打开收藏页默认展开目录', desc: '手机端进入「收藏」时自动展开左侧目录', sheetId: 'mob-nav' },
        { cardTitle: '通用与维护', subOutlineTitle: '导航与工作台', title: '手机端打开设置页默认展开目录', desc: '手机端进入设置页时自动展开左侧目录', sheetId: 'mob-nav' },
        { cardTitle: '通用与维护', subOutlineTitle: '导航与工作台', title: '手机端「酒馆」菜单样式', desc: '选择底栏「酒馆」按钮展开后的排布方式', sheetId: 'mob-nav' },
    );

    return list;
}

/* ------------------------------------------------------------------ */
/* 主设置页渲染                                                         */
/* ------------------------------------------------------------------ */

export function renderSettingsPage(host, { onSkinChange, onRerender, onClearLocalCache, onOpenModule } = {}) {
    if (!host) return;
    const isLiveMount = Boolean(host.isConnected);
    if (isLiveMount) closeSettingsPop();

    const p = getPrefs();
    const isMob = window.innerWidth <= 768;
    const activeSkin = getSkinById(p.skin);
    const activeSkinOpts = resolveSkinOptions(activeSkin, p.skinOptions?.[activeSkin.id]);
    const hasSkinOptsSheet = skinHasOptsSheet(activeSkin);
    const isDual = Boolean(activeSkin?.capabilities?.reader);
    const scope = p.skinScope === 'shell' ? 'shell' : 'all';
    const fxLevel = p.fxLevel === 'static' || p.fxLevel === 'off' ? p.fxLevel : 'dynamic';
    const shelfMobToolbarMode =
        p.shelfMobToolbarMode === 'button' || p.shelfMobToolbarMode === 'fixed' ? p.shelfMobToolbarMode : 'scroll';
    const skinDesc = activeSkin?.description || '跟随酒馆当前主题与自定义样式';
    const skinTitle = activeSkin?.label || '当前主题';
    const skinOptsTitle = activeSkin?.optionsTitle || `${skinTitle}自定义`;
    const blurRadius = normalizeFastBlurRadius(p.fastBlurStrength);

    const curWidthTitle = isMob ? '手机端卡片宽度' : '电脑端卡片宽度';
    const curWidthMin = isMob ? 86 : 124;
    const curWidthMax = isMob ? 186 : 260;
    const curWidthVal = isMob ? p.cardWidthMobile : p.cardWidthDesktop;
    const otherWidthTitle = isMob ? '电脑端卡片宽度' : '手机端卡片宽度';
    const otherWidthVal = isMob ? p.cardWidthDesktop : p.cardWidthMobile;

    const tempRoot = document.createElement('div');
    tempRoot.innerHTML = `
        <div class="st-set-page">
            <section class="st-set-card">
                <header class="st-set-card-head">
                    <div class="st-set-card-title-row">
                        <i class="fa-solid fa-palette" aria-hidden="true"></i>
                        <h3 class="st-set-card-h">外观与主题</h3>
                    </div>
                </header>
                <div class="st-set-subhead">主题与外观</div>
                <div class="st-set-group-list">
                    <div class="st-set-row st-set-nav-row st-skin-entry-row" role="button" tabindex="0" data-set-sheet="theme-gallery">
                        <div class="st-skin-entry-main">
                            ${buildSkinMiniPreviewHtml(activeSkin, activeSkinOpts)}
                            <div class="st-set-row-info">
                                ${rowTitleHtml('界面主题', { tip: skinDesc })}
                            </div>
                        </div>
                        <div class="st-set-nav-right">
                            <span class="st-set-nav-val" data-sheet-summary="theme-gallery">${esc(skinTitle)}</span>
                            <i class="fa-solid fa-chevron-right st-set-nav-chev" aria-hidden="true"></i>
                        </div>
                    </div>
                    ${
                        isDual
                            ? `<div class="st-set-row">
                        <div class="st-set-row-info">
                            ${rowTitleHtml(`${skinTitle}生效范围`, { tip: '选择仅美化书架，或同时应用到聊天阅读页' })}
                        </div>
                        <div class="st-seg">
                            <button type="button" data-skin-scope="shell"${scope === 'shell' ? ' class="is-active"' : ''}>仅书架</button>
                            <button type="button" data-skin-scope="all"${scope === 'all' ? ' class="is-active"' : ''}>全部界面</button>
                        </div>
                    </div>`
                            : ''
                    }
                    ${
                        hasSkinOptsSheet
                            ? navRowHtml({
                                  sheetId: 'theme-opts',
                                  title: skinOptsTitle,
                                  summary: buildSkinOptsSummary(activeSkin, activeSkinOpts),
                              })
                            : ''
                    }
                    ${
                        activeSkin.id === 'theme'
                            ? `<div class="st-set-row">
                        <div class="st-set-row-info">
                            ${rowTitleHtml('同步酒馆边栏外观', { tip: '关闭后保持统一的深色边栏' })}
                        </div>
                        ${switchHtml({
                            cls: 'st-set-sync-theme-chrome',
                            checked: p.syncThemeChrome !== false,
                            label: '同步酒馆边栏外观',
                        })}
                    </div>`
                            : ''
                    }
                </div>

                <div class="st-set-subhead">氛围动效</div>
                <div class="st-set-group-list">
                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${rowTitleHtml('书架氛围特效', { tip: '控制书架背景的雨滴、飘雪等动态效果' })}
                        </div>
                        <div class="st-seg">
                            <button type="button" data-fx-level="dynamic"${fxLevel === 'dynamic' ? ' class="is-active"' : ''}>动态</button>
                            <button type="button" data-fx-level="static"${fxLevel === 'static' ? ' class="is-active"' : ''}>静态</button>
                            <button type="button" data-fx-level="off"${fxLevel === 'off' ? ' class="is-active"' : ''}>关闭</button>
                        </div>
                    </div>
                </div>
            </section>

            <section class="st-set-card">
                <header class="st-set-card-head">
                    <div class="st-set-card-title-row">
                        <i class="fa-solid fa-book-open" aria-hidden="true"></i>
                        <h3 class="st-set-card-h">书架与世界书</h3>
                    </div>
                </header>
                <div class="st-set-subhead">角色卡书架</div>
                <div class="st-set-group-list">
                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${rowTitleHtml('默认视图')}
                        </div>
                        <div class="st-seg">
                            <button type="button" data-view="cover"${p.view === 'cover' ? ' class="is-active"' : ''}>封面墙</button>
                            <button type="button" data-view="grid"${p.view === 'grid' ? ' class="is-active"' : ''}>详情网格</button>
                            <button type="button" data-view="list"${p.view === 'list' ? ' class="is-active"' : ''}>列表</button>
                        </div>
                    </div>

                    <div class="st-set-row st-set-range-row">
                        <div class="st-set-row-info">
                            ${rowTitleHtml(curWidthTitle)}
                        </div>
                        <div class="st-set-range-wrap">
                            <input type="range" class="st-set-width-cur" min="${curWidthMin}" max="${curWidthMax}" step="4" value="${curWidthVal}">
                            <span class="st-set-range-val st-val-cur">${curWidthVal}px</span>
                        </div>
                    </div>

                    ${navRowHtml({
                        sheetId: 'other-width',
                        title: otherWidthTitle,
                        summary: `${otherWidthVal}px`,
                    })}

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${rowTitleHtml('点击角色卡', { tip: '选择点击卡片时直接进入对话，或先查看详情与存档' })}
                        </div>
                        <div class="st-seg">
                            <button type="button" data-click="open"${p.clickAction === 'open' ? ' class="is-active"' : ''}>直接对话</button>
                            <button type="button" data-click="detail"${p.clickAction === 'detail' ? ' class="is-active"' : ''}>查看详情</button>
                        </div>
                    </div>

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${rowTitleHtml('手机端工具栏', { tip: '下滑找卡时自动收起顶栏，留出更大视野' })}
                        </div>
                        <div class="st-seg">
                            <button type="button" data-mob-toolbar="scroll"${shelfMobToolbarMode === 'scroll' ? ' class="is-active"' : ''}>下滑隐藏</button>
                            <button type="button" data-mob-toolbar="button"${shelfMobToolbarMode === 'button' ? ' class="is-active"' : ''}>按键收起</button>
                            <button type="button" data-mob-toolbar="fixed"${shelfMobToolbarMode === 'fixed' ? ' class="is-active"' : ''}>始终显示</button>
                        </div>
                    </div>

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${rowTitleHtml('显示角色标签')}
                        </div>
                        ${switchHtml({ cls: 'st-set-badge', checked: Boolean(p.showBadge), label: '显示角色标签' })}
                    </div>

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${rowTitleHtml('显示最近阅读时间')}
                        </div>
                        ${switchHtml({ cls: 'st-set-time', checked: Boolean(p.showTime), label: '显示最近阅读时间' })}
                    </div>
                </div>

                <div class="st-set-subhead">世界书</div>
                <div class="st-set-group-list">
                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${rowTitleHtml('书库默认视图')}
                        </div>
                        <div class="st-seg">
                            <button type="button" data-wiview="grid"${p.wiBookView !== 'list' ? ' class="is-active"' : ''}>卡片网格</button>
                            <button type="button" data-wiview="list"${p.wiBookView === 'list' ? ' class="is-active"' : ''}>紧凑列表</button>
                        </div>
                    </div>

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${rowTitleHtml('默认隐藏角色绑定世界书', { tip: '打开书库时优先显示未绑定角色的独立世界书' })}
                        </div>
                        ${switchHtml({ cls: 'st-set-wi-hide-bound', checked: Boolean(p.wiHideBound), label: '默认隐藏角色绑定世界书' })}
                    </div>

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${rowTitleHtml('按注入位置分组显示条目', { tip: '按条目在提示词中的注入位置分类显示' })}
                        </div>
                        ${switchHtml({ cls: 'st-set-wi-group-pos', checked: Boolean(p.wiGroupByPos), label: '按注入位置分组显示条目' })}
                    </div>

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${rowTitleHtml('默认展开长条目正文')}
                        </div>
                        ${switchHtml({ cls: 'st-set-wi-expand-default', checked: Boolean(p.wiExpandContentByDefault), label: '默认展开长条目正文' })}
                    </div>
                </div>
            </section>

            <section class="st-set-card st-set-reader-layout-card">
                <header class="st-set-card-head">
                    <div class="st-set-card-title-row">
                        <i class="fa-solid fa-sliders" aria-hidden="true"></i>
                        <h3 class="st-set-card-h">阅读与交互</h3>
                    </div>
                </header>
                <div class="st-set-group-list">
                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${rowTitleHtml('阅读划词工具栏', { tip: '选中正文时弹出菜单，方便高亮、记笔记或引用' })}
                        </div>
                        ${switchHtml({ cls: 'st-set-rl-sel-toolbar', checked: p.readSelectionToolbar !== false, label: '阅读划词工具栏' })}
                    </div>
                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${rowTitleHtml('自动隐藏快速回复栏', { tip: '常态收起快速回复栏，点击输入框时再显示' })}
                        </div>
                        ${switchHtml({ cls: 'st-set-rl-qr-autohide', checked: Boolean(p.readQrAutoHide), label: '自动隐藏快速回复栏' })}
                    </div>
                    ${navRowHtml({
                        sheetId: 'reader-pc',
                        title: '电脑端阅读栏布局',
                        summary: buildReaderLayoutSummary('pc', p),
                        badge: !isMob ? '当前' : '',
                    })}
                    ${navRowHtml({
                        sheetId: 'reader-mob',
                        title: '手机端阅读栏布局',
                        summary: buildReaderLayoutSummary('mob', p),
                        badge: isMob ? '当前' : '',
                    })}
                    ${navRowHtml({
                        sheetId: 'reader-order',
                        title: '设置项排序与折叠',
                        summary: buildReadOrderSummary(p),
                    })}
                </div>
            </section>

            <section class="st-set-card">
                <header class="st-set-card-head">
                    <div class="st-set-card-title-row">
                        <i class="fa-regular fa-bell" aria-hidden="true"></i>
                        <h3 class="st-set-card-h">消息通知</h3>
                    </div>
                </header>
                <div class="st-set-group-list">
                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${rowTitleHtml('优化通知弹窗与通知中心', { tip: '关闭后恢复酒馆原生通知样式' })}
                        </div>
                        <div class="st-set-inline-acts">
                            <button type="button" class="st-set-pill-btn st-set-open-notif-center"${p.modernNotifications !== false ? '' : ' hidden'} title="查看历史通知">
                                <i class="fa-regular fa-bell" aria-hidden="true"></i>
                                <span>打开通知中心</span>
                            </button>
                            ${switchHtml({ cls: 'st-set-modern-notif', checked: p.modernNotifications !== false, label: '优化通知弹窗与通知中心' })}
                        </div>
                    </div>

                    <div class="st-set-row st-set-notif-sub"${p.modernNotifications !== false ? '' : ' hidden'}>
                        <div class="st-set-row-info">
                            ${rowTitleHtml('点击弹窗行为', { tip: '点击消息弹窗时清除或打开通知中心查看' })}
                        </div>
                        ${selectBtnHtml({
                            cls: 'st-set-notif-click-act',
                            label:
                                NOTIF_CLICK_ACTION_OPTIONS.find(o => o.value === (p.notifClickAction || 'dismiss'))
                                    ?.label || '点击清除',
                            ariaLabel: '点击弹窗行为',
                        })}
                    </div>

                    <div class="st-set-row st-set-notif-sub"${p.modernNotifications !== false ? '' : ' hidden'}>
                        <div class="st-set-row-info">
                            ${rowTitleHtml('电脑端弹窗位置', { tip: '与酒馆原生通知位置设置保持同步' })}
                        </div>
                        ${selectBtnHtml({
                            cls: 'st-set-notif-pos',
                            label:
                                TOAST_POSITION_OPTIONS.find(o => o.value === getNativeToastPosition())?.label ||
                                '顶部居中',
                            ariaLabel: '电脑端弹窗位置',
                        })}
                    </div>

                    <div class="st-set-row st-set-notif-sub"${p.modernNotifications !== false ? '' : ' hidden'}>
                        <div class="st-set-row-info">
                            ${rowTitleHtml('未读红点提示', { tip: '有遗漏通知时在图标上显示红点' })}
                        </div>
                        ${switchHtml({ cls: 'st-set-notif-badge', checked: p.notifShowBadge !== false, label: '未读红点提示' })}
                    </div>

                    <div class="st-set-row st-set-notif-sub"${p.modernNotifications !== false ? '' : ' hidden'}>
                        <div class="st-set-row-info">
                            ${rowTitleHtml('免打扰模式', { tip: '仅弹出错误通知，其余收入通知中心' })}
                        </div>
                        ${switchHtml({ cls: 'st-set-notif-dnd', checked: Boolean(p.notifDnd), label: '免打扰模式' })}
                    </div>
                </div>
            </section>

            <section class="st-set-card">
                <header class="st-set-card-head">
                    <div class="st-set-card-title-row">
                        <i class="fa-solid fa-flask" aria-hidden="true"></i>
                        <h3 class="st-set-card-h">实验性功能</h3>
                    </div>
                </header>
                <div class="st-set-group-list">
                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${rowTitleHtml('自动整理扩展悬浮按钮', { tip: '将其他扩展的悬浮按钮整齐停靠在阅读页边缘' })}
                        </div>
                        ${switchHtml({ cls: 'st-set-manage-floats', checked: Boolean(p.manageFloatingWidgets), label: '自动整理扩展悬浮按钮' })}
                    </div>

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${rowTitleHtml('极速批量导入', { tip: '大幅加快大批量导入角色卡的速度' })}
                        </div>
                        ${switchHtml({ cls: 'st-set-exp-batch-importer', checked: Boolean(p.experimentalBatchImporter), label: '极速批量导入' })}
                    </div>

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${rowTitleHtml('更好的模糊', { tip: '替换酒馆原生模糊效果，性能更好' })}
                        </div>
                        <div class="st-set-inline-acts">
                            <button type="button" class="st-set-pill-btn st-set-fast-blur-btn"${p.experimentalFastBlur ? '' : ' hidden'} title="模糊强度调整">
                                <i class="fa-solid fa-sliders" aria-hidden="true"></i>
                                <span class="st-val-fast-blur">${blurRadius}px</span>
                            </button>
                            ${switchHtml({ cls: 'st-set-exp-fast-blur', checked: Boolean(p.experimentalFastBlur), label: '更好的模糊' })}
                        </div>
                    </div>
                </div>
            </section>

            <section class="st-set-card st-set-upd-card"></section>
        </div>`;

    const updCard = tempRoot.querySelector('.st-set-upd-card');

    const syncSummaries = () => {
        if (!host.isConnected) return;
        const cur = getPrefs();
        const skin = getSkinById(cur.skin);
        const skinOpts = resolveSkinOptions(skin, cur.skinOptions?.[skin.id]);
        const setSum = (id, text) => {
            const el = host.querySelector(`[data-sheet-summary="${id}"]`);
            if (el) el.textContent = text;
        };
        setSum('theme-gallery', skin.label || '当前主题');
        setSum('theme-opts', buildSkinOptsSummary(skin, skinOpts));
        setSum('other-width', `${isMob ? cur.cardWidthDesktop : cur.cardWidthMobile}px`);
        setSum('reader-pc', buildReaderLayoutSummary('pc', cur));
        setSum('reader-mob', buildReaderLayoutSummary('mob', cur));
        setSum('reader-order', buildReadOrderSummary(cur));
        setSum('mob-nav', buildMobNavSummary(cur));
    };

    const syncSkinPreview = (skin, nextOpts) => {
        if (!skin) return;
        const pv = resolveSkinPreview(skin, nextOpts);
        const targets = [
            host.isConnected ? host.querySelector('.st-skin-mini-pv') : null,
            sheetModalEl?.querySelector(`.st-skin-card[data-skin='${skin.id}'] .st-skin-preview`) || null,
        ];
        for (const pvEl of targets) {
            if (pvEl instanceof HTMLElement) {
                pvEl.style.setProperty('--pv-bg', pv.bg || '#232630');
                pvEl.style.setProperty('--pv-card', pv.card || '#ffffff');
                pvEl.style.setProperty('--pv-accent', pv.accent || '#4e94ff');
            }
        }
    };

    const rerender = (anchorEl = null, anchorSelector = '') => {
        preserveSettingsScroll(host, anchorEl, anchorSelector, () => {
            renderSettingsPage(host, { onSkinChange, onRerender, onClearLocalCache, onOpenModule });
            onRerender?.({ preserveScroll: true });
        });
    };

    const commitSkin = ({ prevNativeTheme = '', anchorEl = null, anchorSelector = '' } = {}) => {
        applySkin({
            syncNative: true,
            prevNativeTheme,
            onThemeReady: () => onSkinChange?.(),
        });
        onSkinChange?.();
        rerender(anchorEl, anchorSelector);
    };

    const renderUpdateCard = (snap, { initial = false } = {}) => {
        if (!updCard || (!initial && !updCard.isConnected)) return;
        const doRender = () => {
            const curPrefs = getPrefs();
            const curWsLayoutMode = curPrefs.wsLayoutMode === 'paged' ? 'paged' : 'scroll';
            const upd = snap || getUpdateState();
            const curVerLabel = `v${String(upd.localVersion || '0.5.1').replace(/^v/i, '')}`;
            const updBadge =
                upd.status === 'checking'
                    ? '检查中'
                    : upd.hasUpdate
                      ? `新版本 ${upd.remoteVersion === '新提交' ? '' : `v${String(upd.remoteVersion).replace(/^v/i, '')}`}`.trim()
                      : upd.status === 'latest'
                        ? '已是最新'
                        : upd.status === 'error'
                          ? '检查失败'
                          : '';
            const storageUsage = getPluginLocalStorageUsage();
            const storageSizeLabel = formatStorageBytes(storageUsage.bytes);

            updCard.innerHTML = `
                <header class="st-set-card-head">
                    <div class="st-set-card-title-row">
                        <i class="fa-solid fa-gear" aria-hidden="true"></i>
                        <h3 class="st-set-card-h">通用与维护</h3>
                    </div>
                </header>
                <div class="st-set-subhead">导航与工作台</div>
                <div class="st-set-group-list">
                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${rowTitleHtml('设置页浏览方式', { tip: '选择整页滚动浏览，或每次仅显示一个分组' })}
                        </div>
                        <div class="st-seg">
                            <button type="button" data-ws-layout="scroll"${curWsLayoutMode === 'scroll' ? ' class="is-active"' : ''}>平铺滚动</button>
                            <button type="button" data-ws-layout="paged"${curWsLayoutMode === 'paged' ? ' class="is-active"' : ''}>分页浏览</button>
                        </div>
                    </div>

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${rowTitleHtml('显示设置收藏栏', { tip: '在导航栏显示「收藏」入口，快速打开常用设置' })}
                        </div>
                        ${switchHtml({
                            cls: 'st-set-ws-favorites',
                            checked: curPrefs.showWorkspaceFavorites !== false,
                            label: '显示设置收藏栏',
                        })}
                    </div>

                    ${navRowHtml({
                        sheetId: 'mob-nav',
                        title: '手机端导航偏好',
                        summary: buildMobNavSummary(curPrefs),
                    })}
                </div>

                <div class="st-set-subhead">版本与维护</div>
                <div class="st-set-group-list">
                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${rowTitleHtml('使用向导', { tip: '重新打开新手引导，快速配置外观与习惯' })}
                        </div>
                        <button type="button" class="st-btn st-btn-ghost st-set-rerun-guide">
                            <i class="fa-solid fa-wand-magic-sparkles" aria-hidden="true"></i> 打开引导
                        </button>
                    </div>

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">
                                BetterTavern UI · ${esc(curVerLabel)}
                                ${updBadge ? `<span class="st-set-badge-now${upd.hasUpdate ? ' is-accent' : ''}">${esc(updBadge)}</span>` : ''}
                            </span>
                        </div>
                        <div class="st-set-upd-acts">
                            <button type="button" class="st-btn st-btn-ghost st-set-check-upd"${upd.status === 'checking' ? ' disabled' : ''}>
                                <i class="fa-solid ${upd.status === 'checking' ? 'fa-spinner fa-spin' : 'fa-rotate'}"></i>
                                ${upd.status === 'checking' ? '检查中…' : '检查更新'}
                            </button>
                            ${
                                upd.hasUpdate
                                    ? `<button type="button" class="st-btn st-btn-primary st-set-do-upd">
                                           <i class="fa-solid fa-cloud-arrow-down"></i> 立即更新
                                       </button>`
                                    : ''
                            }
                        </div>
                    </div>

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">
                                浏览器本地缓存
                                <span class="st-set-storage-pill">${esc(storageSizeLabel)}</span>
                                ${infoBtnHtml('保存游玩时长、字数统计、分组折叠记忆等本机数据')}
                            </span>
                        </div>
                        <button type="button" class="st-btn st-btn-ghost st-set-clear-cache"${storageUsage.count === 0 ? ' disabled' : ''}>清除缓存</button>
                    </div>

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${rowTitleHtml('恢复默认设置', { tip: '将本插件的所有界面设置重置为默认值' })}
                        </div>
                        <button type="button" class="st-btn st-btn-ghost st-set-reset">恢复默认</button>
                    </div>
                </div>`;

            for (const btn of updCard.querySelectorAll('[data-ws-layout]')) {
                btn.addEventListener('click', () => {
                    setPref('wsLayoutMode', btn.dataset.wsLayout);
                    setActiveSegButton(btn, '[data-ws-layout]');
                });
            }
            updCard.querySelector('.st-set-ws-favorites')?.addEventListener('change', e => {
                setPref('showWorkspaceFavorites', e.target.checked);
            });
            updCard.querySelector('.st-set-rerun-guide')?.addEventListener('click', () => {
                void openOnboardingLazy({ step: 0, onDone: () => rerender() });
            });
            updCard.querySelector('.st-set-check-upd')?.addEventListener('click', () => {
                void checkForUpdate({ force: true }).then(res => {
                    if (res?.throttled) {
                        globalThis.toastr?.info?.('刚刚已检查过更新，请稍后再试');
                    }
                });
            });
            updCard.querySelector('.st-set-do-upd')?.addEventListener('click', () => {
                openUpdateModal();
            });
            updCard.querySelector('.st-set-clear-cache')?.addEventListener('click', () => {
                const liveUsage = getPluginLocalStorageUsage();
                if (liveUsage.count === 0) {
                    renderUpdateCard(getUpdateState());
                    return;
                }
                const liveSizeText = formatStorageBytes(liveUsage.bytes);
                openSettingsConfirmModal({
                    title: '清除浏览器本地缓存',
                    lead: `确定要清除本插件在当前浏览器中保存的本地缓存吗？当前占用约 ${liveSizeText}，清除后将清空以下内容：`,
                    items: [
                        '游玩时长与字数统计（游玩时长会清零，字数将在下次查看存档时重新计算）',
                        '分组折叠状态、引导提示记录与更新检查记录',
                        '本机界面加载缓存',
                    ],
                    safeNote: '不会删除角色卡、聊天记录、世界书、世界书分组及已同步的界面设置。',
                    confirmLabel: '确认清除',
                    onConfirm: () => {
                        clearPluginLocalStorage({ onAfterClear: onClearLocalCache });
                        renderUpdateCard(getUpdateState());
                        globalThis.toastr?.success?.('已清除浏览器本地缓存');
                    },
                });
            });
            updCard.querySelector('.st-set-reset')?.addEventListener('click', () => {
                openSettingsConfirmModal({
                    title: '恢复默认设置',
                    lead: '确定要将本插件的所有界面设置恢复为默认值吗？此操作无法撤销，将重置以下内容：',
                    items: [
                        '外观主题、自定义配色与生效范围（若启用了内置阅读页主题，将还原回原酒馆主题）',
                        '书架视图、卡片宽度、点击行为与世界书默认选项',
                        '阅读页工具栏布局及实验性功能开关',
                    ],
                    safeNote: '不会删除角色卡、聊天记录、世界书、世界书分组及游玩统计。',
                    confirmLabel: '确认恢复默认',
                    onConfirm: () => {
                        const prevNativeTheme = getPrefs().prevNativeTheme;
                        resetPrefs();
                        commitSkin({ prevNativeTheme });
                        globalThis.toastr?.success?.('已恢复默认设置');
                    },
                });
            });
        };

        if (initial) {
            doRender();
        } else {
            preserveSettingsScroll(host, null, '', doRender);
        }
    };

    renderUpdateCard(getUpdateState(), { initial: true });
    host.replaceChildren(...tempRoot.childNodes);

    const session = {
        host,
        onSkinChange,
        onOpenModule,
        commitSkin,
        syncSummaries,
        syncSkinPreview,
    };
    if (isLiveMount) {
        activePageSession = session;
    }

    const pageEl = host.querySelector('.st-set-page');
    if (isLiveMount) {
        bindInfoButtons(pageEl);
    }

    // 导航摘要行点击/回车打开二级小弹窗
    pageEl?.addEventListener('click', ev => {
        const target = ev.target instanceof Element ? ev.target : null;
        if (!target || target.closest('.st-set-info-btn')) return;
        const navRow = target.closest('[data-set-sheet]');
        if (!navRow) return;
        openSettingsSheetById(navRow.dataset.setSheet);
    });
    pageEl?.addEventListener('keydown', ev => {
        if (ev.key !== 'Enter' && ev.key !== ' ') return;
        const navRow = ev.target instanceof Element ? ev.target.closest('[data-set-sheet]') : null;
        if (!navRow || ev.target.closest('.st-set-info-btn')) return;
        ev.preventDefault();
        openSettingsSheetById(navRow.dataset.setSheet);
    });

    if (typeof host._btuUnsubUpdater === 'function') {
        host._btuUnsubUpdater();
        host._btuUnsubUpdater = null;
    }
    if (isLiveMount) {
        host._btuUnsubUpdater = onUpdateStateChange(snap => {
            if (!host.isConnected || !updCard?.isConnected) {
                host._btuUnsubUpdater?.();
                host._btuUnsubUpdater = null;
                return;
            }
            renderUpdateCard(snap);
        });
    }

    // 外观与主题
    for (const btn of host.querySelectorAll('[data-skin-scope]')) {
        btn.addEventListener('click', () => {
            const nextScope = btn.dataset.skinScope;
            setPref('skinScope', nextScope);
            commitSkin({ anchorEl: btn, anchorSelector: `[data-skin-scope="${nextScope}"]` });
        });
    }
    for (const btn of host.querySelectorAll('[data-fx-level]')) {
        btn.addEventListener('click', () => {
            setPref('fxLevel', btn.dataset.fxLevel);
            refreshSkinTokens(activeSkin.id);
            onSkinChange?.();
            setActiveSegButton(btn, '[data-fx-level]');
        });
    }
    host.querySelector('.st-set-sync-theme-chrome')?.addEventListener('change', e => {
        setPref('syncThemeChrome', e.target.checked);
    });

    // 书架与世界书
    for (const btn of host.querySelectorAll('[data-view]')) {
        btn.addEventListener('click', () => {
            setPref('view', btn.dataset.view);
            setActiveSegButton(btn, '[data-view]');
        });
    }
    for (const btn of host.querySelectorAll('[data-click]')) {
        btn.addEventListener('click', () => {
            setPref('clickAction', btn.dataset.click);
            setActiveSegButton(btn, '[data-click]');
        });
    }
    for (const btn of host.querySelectorAll('[data-mob-toolbar]')) {
        btn.addEventListener('click', () => {
            setPref('shelfMobToolbarMode', btn.dataset.mobToolbar);
            setActiveSegButton(btn, '[data-mob-toolbar]');
        });
    }
    for (const btn of host.querySelectorAll('[data-wiview]')) {
        btn.addEventListener('click', () => {
            setPref('wiBookView', btn.dataset.wiview);
            setActiveSegButton(btn, '[data-wiview]');
        });
    }

    const curWidthInput = host.querySelector('.st-set-width-cur');
    const curWidthValEl = host.querySelector('.st-val-cur');
    bindTouchSafeRange(curWidthInput, {
        valEl: curWidthValEl,
        unit: 'px',
        onCommit: v => setPref(isMob ? 'cardWidthMobile' : 'cardWidthDesktop', v),
    });

    host.querySelector('.st-set-badge')?.addEventListener('change', e => setPref('showBadge', e.target.checked));
    host.querySelector('.st-set-time')?.addEventListener('change', e => setPref('showTime', e.target.checked));
    host.querySelector('.st-set-wi-hide-bound')?.addEventListener('change', e => setPref('wiHideBound', e.target.checked));
    host.querySelector('.st-set-wi-group-pos')?.addEventListener('change', e => setPref('wiGroupByPos', e.target.checked));
    host.querySelector('.st-set-wi-expand-default')?.addEventListener('change', e => setPref('wiExpandContentByDefault', e.target.checked));

    // 阅读与交互
    host.querySelector('.st-set-rl-sel-toolbar')?.addEventListener('change', e => {
        setPref('readSelectionToolbar', e.target.checked);
    });
    host.querySelector('.st-set-rl-qr-autohide')?.addEventListener('change', e => {
        setPref('readQrAutoHide', e.target.checked);
    });

    // 消息通知
    const notifSubRows = [...host.querySelectorAll('.st-set-notif-sub')];
    const openNotifCenterBtn = host.querySelector('.st-set-open-notif-center');
    host.querySelector('.st-set-modern-notif')?.addEventListener('change', e => {
        const enabled = e.target.checked;
        setPref('modernNotifications', enabled);
        for (const row of notifSubRows) row.hidden = !enabled;
        if (openNotifCenterBtn) openNotifCenterBtn.hidden = !enabled;
    });
    openNotifCenterBtn?.addEventListener('click', () => {
        openNotificationCenter();
    });
    const notifClickActBtn = host.querySelector('.st-set-notif-click-act');
    notifClickActBtn?.addEventListener('click', () => {
        const curAct = getPrefs().notifClickAction || 'dismiss';
        openSelectMenuPop(notifClickActBtn, NOTIF_CLICK_ACTION_OPTIONS, curAct, val => {
            setPref('notifClickAction', val);
            const labelEl = notifClickActBtn.querySelector('.st-set-select-label');
            const matched = NOTIF_CLICK_ACTION_OPTIONS.find(o => o.value === val);
            if (labelEl && matched) labelEl.textContent = matched.label;
        });
    });

    const notifPosBtn = host.querySelector('.st-set-notif-pos');
    notifPosBtn?.addEventListener('click', () => {
        const curPos = getNativeToastPosition();
        openSelectMenuPop(notifPosBtn, TOAST_POSITION_OPTIONS, curPos, val => {
            setNativeToastPosition(val);
            const labelEl = notifPosBtn.querySelector('.st-set-select-label');
            const matched = TOAST_POSITION_OPTIONS.find(o => o.value === val);
            if (labelEl && matched) labelEl.textContent = matched.label;
        });
    });
    host.querySelector('.st-set-notif-badge')?.addEventListener('change', e => {
        setPref('notifShowBadge', e.target.checked);
    });
    host.querySelector('.st-set-notif-dnd')?.addEventListener('change', e => {
        setPref('notifDnd', e.target.checked);
    });

    // 实验性功能（零高度跳动）
    host.querySelector('.st-set-manage-floats')?.addEventListener('change', e => setPref('manageFloatingWidgets', e.target.checked));
    host.querySelector('.st-set-exp-batch-importer')?.addEventListener('change', e => setPref('experimentalBatchImporter', e.target.checked));

    const fastBlurToggle = host.querySelector('.st-set-exp-fast-blur');
    const fastBlurBtn = host.querySelector('.st-set-fast-blur-btn');
    const fastBlurValEl = host.querySelector('.st-val-fast-blur');

    fastBlurToggle?.addEventListener('change', e => {
        const enabled = e.target.checked;
        setPref('experimentalFastBlur', enabled);
        if (fastBlurBtn) fastBlurBtn.hidden = !enabled;
        if (!enabled && popState?.kind === 'slider') closeSettingsPop();
    });

    fastBlurBtn?.addEventListener('click', () => {
        if (popState?.kind === 'slider' && popState.anchorEl === fastBlurBtn) {
            closeSettingsPop();
            return;
        }
        const curRadius = normalizeFastBlurRadius(getPrefs().fastBlurStrength);
        openSliderPop(fastBlurBtn, {
            title: '模糊强度调整',
            min: 2,
            max: 28,
            step: 1,
            value: curRadius,
            unit: 'px',
            onPreview: v => {
                const n = normalizeFastBlurRadius(v);
                if (fastBlurValEl) fastBlurValEl.textContent = `${n}px`;
                void syncFastBlurLazy({ enabled: true, radius: n });
            },
            onCommit: v => {
                const n = normalizeFastBlurRadius(v);
                if (fastBlurValEl) fastBlurValEl.textContent = `${n}px`;
                setPref('fastBlurStrength', n);
            },
        });
    });
}
