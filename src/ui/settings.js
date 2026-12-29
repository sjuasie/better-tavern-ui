/**
 * 界面设置页 —— 直接渲染在统一现代多级工作台（#st-workspace）中
 *   - 外观卡片与单皮肤专属选项完全由 themes/registry.js 驱动，与具体皮肤解耦
 *   - 电脑端 / 手机端封面墙单卡宽度与阅读页工具栏布局独立设置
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
import { esc } from '../shelf/util.js';
import { clearLocalStats } from '../shelf/stats.js';
import { getUpdateState, onUpdateStateChange, checkForUpdate, openUpdateModal } from './updater.js';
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
/* 浏览器本地缓存统计与清理（仅限本插件专属命名空间，绝不触碰酒馆与其他扩展） */
/* ------------------------------------------------------------------ */

const OWN_LOCAL_STORAGE_PREFIXES = ['better-tavern-ui:', 'st-modern-ui:'];
const CONFIRM_MODAL_ID = 'st-settings-confirm-modal';
const openSkinAdvGroups = new Set();
const readerLayoutUiStateMap = new WeakMap();

function getSettingsScrollContainer(node) {
    if (!node || typeof node.closest !== 'function') return null;
    return node.closest('.st-ws-stage') || node;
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
    if (!confirmModalOpen) return false;
    closeSettingsConfirmModal();
    return true;
}

export function unmountSettingsConfirmModal() {
    closeSettingsConfirmModal();
    confirmModalEl?.remove();
    confirmModalEl = null;
}

function resolveSkinPreview(skin, opts) {
    if (typeof skin?.getPreview === 'function') {
        const dyn = skin.getPreview(opts);
        if (dyn && typeof dyn === 'object') return dyn;
    }
    return skin?.preview || { bg: '#232630', card: '#2e3240', accent: '#4e94ff', style: 'flat' };
}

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
                    <span class="st-set-row-t">款式配色</span>
                    <span class="st-set-row-s">切换此主题家族的不同配色与细节风格</span>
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
        chunks.push(`
            <div class="st-set-row">
                <div class="st-set-row-info">
                    <span class="st-set-row-t">氛围特效</span>
                    <span class="st-set-row-s">叠加于书架底层的轻量化氛围视觉特效</span>
                </div>
                <div class="st-seg">
                    ${skin.fxPresets
                        .map(
                            fx =>
                                `<button type="button" data-skin-fx-opt="${esc(fx.id)}"${curFx === fx.id ? ' class="is-active"' : ''}>${esc(fx.label)}</button>`,
                        )
                        .join('')}
                </div>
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
                        <span class="st-set-row-t">${esc(ctrl.label || '更多微调')}</span>
                        ${ctrl.desc ? `<span class="st-set-row-s">${esc(ctrl.desc)}</span>` : ''}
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
                    <span class="st-set-row-t">${esc(ctrl.label)}</span>
                    ${ctrl.desc ? `<span class="st-set-row-s">${esc(ctrl.desc)}</span>` : ''}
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
                    <span class="st-set-row-t">${esc(ctrl.label)}</span>
                    ${ctrl.desc ? `<span class="st-set-row-s">${esc(ctrl.desc)}</span>` : ''}
                </div>
                <label class="st-skin-color-wrap">
                    <input type="color" class="st-skin-color-input" data-skin-color-key="${esc(ctrl.key)}" value="${esc(hex)}">
                    <span class="st-skin-color-hex" data-skin-color-hex="${esc(ctrl.key)}">${esc(hex.toUpperCase())}</span>
                </label>
            </div>`;
    }

    if (ctrl.type === 'segment') {
        const opts = Array.isArray(ctrl.options) ? ctrl.options : [];
        return `
            <div class="st-set-row">
                <div class="st-set-row-info">
                    <span class="st-set-row-t">${esc(ctrl.label)}</span>
                    ${ctrl.desc ? `<span class="st-set-row-s">${esc(ctrl.desc)}</span>` : ''}
                </div>
                <div class="st-seg">
                    ${opts
                        .map(
                            opt =>
                                `<button type="button" data-skin-seg-key="${esc(ctrl.key)}" data-skin-seg-val="${esc(opt.value)}"${val === opt.value ? ' class="is-active"' : ''}>${esc(opt.label)}</button>`,
                        )
                        .join('')}
                </div>
            </div>`;
    }

    if (ctrl.type === 'range') {
        const num = Number(val ?? ctrl.min ?? 0);
        const unit = ctrl.unit || '';
        return `
            <div class="st-set-row">
                <div class="st-set-row-info">
                    <span class="st-set-row-t">${esc(ctrl.label)}</span>
                    ${ctrl.desc ? `<span class="st-set-row-s">${esc(ctrl.desc)}</span>` : ''}
                </div>
                <div class="st-set-range-wrap">
                    <input type="range" class="st-skin-range-input" data-skin-range-key="${esc(ctrl.key)}" data-skin-range-unit="${esc(unit)}" min="${ctrl.min ?? 0}" max="${ctrl.max ?? 100}" step="${ctrl.step ?? 1}" value="${num}">
                    <span class="st-set-range-val" data-skin-range-val="${esc(ctrl.key)}">${num}${esc(unit)}</span>
                </div>
            </div>`;
    }

    if (ctrl.type === 'toggle') {
        return `
            <label class="st-set-row st-set-check-row">
                <div class="st-set-row-info">
                    <span class="st-set-row-t">${esc(ctrl.label)}</span>
                    ${ctrl.desc ? `<span class="st-set-row-s">${esc(ctrl.desc)}</span>` : ''}
                </div>
                <input type="checkbox" class="st-skin-toggle-input" data-skin-toggle-key="${esc(ctrl.key)}"${val ? ' checked' : ''}>
            </label>`;
    }

    return '';
}

function hasSkinOptionOverrides(skin, rawStored) {
    if (!skin || !rawStored || typeof rawStored !== 'object') return false;
    const defaults = skin.defaultOptions || {};
    for (const [k, v] of Object.entries(rawStored)) {
        if (Object.hasOwn(defaults, k) && v !== defaults[k]) return true;
    }
    return false;
}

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

function buildSingleModeControlsHtml(device, p) {
    const autoHide = device === 'pc' ? p.pcReadAutoHide !== false : p.mobReadAutoHide !== false;
    const scrollUpReveal = device === 'pc' ? p.pcReadScrollUpReveal !== false : p.mobReadScrollUpReveal !== false;
    const rawIdle = device === 'pc' ? p.pcReadIdleHideSec : p.mobReadIdleHideSec;
    const idleSec = Number.isFinite(Number(rawIdle)) ? Math.round(Number(rawIdle)) : 5;
    const tapMode = p.readBlankTapMode || 'single';

    return `
        <div class="st-set-group-list st-rl-single-opts">
            <label class="st-set-row st-set-check-row">
                <div class="st-set-row-info">
                    <span class="st-set-row-t">下滑阅读时自动隐藏</span>
                    <span class="st-set-row-s">向下滑动正文时自动隐藏顶栏，并在右下角保留跳转按钮</span>
                </div>
                <input type="checkbox" class="st-set-rl-autohide" data-rl-single-dev="${device}"${autoHide ? ' checked' : ''}>
            </label>

            <label class="st-set-row st-set-check-row">
                <div class="st-set-row-info">
                    <span class="st-set-row-t">向上滚动时自动展开</span>
                    <span class="st-set-row-s">隐藏状态下向上滑动正文时自动展开顶栏与跳转按钮</span>
                </div>
                <input type="checkbox" class="st-set-rl-scrollup" data-rl-single-dev="${device}"${scrollUpReveal ? ' checked' : ''}>
            </label>

            <div class="st-set-row">
                <div class="st-set-row-info">
                    <span class="st-set-row-t">无操作自动隐藏</span>
                    <span class="st-set-row-s">页面静止无操作达到设定时长后自动隐藏顶栏与跳转按钮</span>
                </div>
                <div class="st-seg">
                    ${[
                        [0, '关闭'],
                        [3, '3秒'],
                        [5, '5秒'],
                        [10, '10秒'],
                        [15, '15秒'],
                    ]
                        .map(
                            ([sec, label]) =>
                                `<button type="button" data-rl-idle-dev="${device}" data-rl-idle-sec="${sec}"${idleSec === sec ? ' class="is-active"' : ''}>${label}</button>`,
                        )
                        .join('')}
                </div>
            </div>

            <div class="st-set-row">
                <div class="st-set-row-info">
                    <span class="st-set-row-t">点击聊天空白处显隐</span>
                    <span class="st-set-row-s">轻点阅读区空白处快速切换顶栏与跳转按钮展开与隐藏</span>
                </div>
                <div class="st-seg">
                    <button type="button" data-rl-blank-tap="single"${tapMode === 'single' ? ' class="is-active"' : ''}>单击</button>
                    <button type="button" data-rl-blank-tap="double"${tapMode === 'double' ? ' class="is-active"' : ''}>双击</button>
                    <button type="button" data-rl-blank-tap="off"${tapMode === 'off' ? ' class="is-active"' : ''}>关闭</button>
                </div>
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
                                ? `<button type="button" class="st-rl-fold-btn${isFolded ? ' is-folded' : ''}" data-order-fold="${esc(id)}" title="${isFolded ? '点击放到主栏显示' : '点击收纳到更多弹层'}">
                                       ${isFolded ? '收进更多' : '主栏显示'}
                                   </button>`
                                : ''
                        }
                    </div>
                </div>`;
        })
        .join('');
}

const TAB_SIDE_LABELS = {
    left: '左侧',
    right: '右侧',
    top: '顶部',
    bottom: '底部',
};

function pct(val, total) {
    return `${((val / total) * 100).toFixed(2)}%`;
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

function initReaderLayoutCard(card, isMobDevice, uiState = null) {
    if (!card) return;
    let activeDev = uiState?.activeDev === 'pc' || uiState?.activeDev === 'mob' ? uiState.activeDev : isMobDevice ? 'mob' : 'pc'; // pc | mob
    let simMode = uiState?.simMode === 'collapsed' || uiState?.simMode === 'expanded' ? uiState.simMode : 'expanded'; // expanded | collapsed (mobile preview)
    const syncUiState = () => {
        if (uiState) {
            uiState.activeDev = activeDev;
            uiState.simMode = simMode;
        }
    };
    syncUiState();

    const liveDrawerCount = document.querySelectorAll('#top-settings-holder > .drawer').length;
    const setCount = Math.max(8, liveDrawerCount > 0 ? liveDrawerCount + 1 : 10);

    const pcSheldLeftPct = pct(DESKTOP_SIM_VIEWPORT.sheldLeft, DESKTOP_SIM_VIEWPORT.width);
    const pcSheldWidthPct = pct(
        DESKTOP_SIM_VIEWPORT.sheldRight - DESKTOP_SIM_VIEWPORT.sheldLeft,
        DESKTOP_SIM_VIEWPORT.width,
    );

    card.innerHTML = `
        <header class="st-set-card-head">
            <div class="st-phone-card-head-row">
                <div class="st-set-card-title-row">
                    <i class="fa-solid fa-sliders" aria-hidden="true"></i>
                    <h3 class="st-set-card-h">阅读与交互</h3>
                </div>
                <button type="button" class="st-btn st-btn-ghost st-phone-reset-btn">
                    <i class="fa-solid fa-rotate-left" aria-hidden="true"></i> 恢复默认
                </button>
            </div>
            <p class="st-set-card-desc">分别调整电脑端与手机/窄屏阅读页的导航栏、设置栏位置与排布</p>
        </header>

        <div class="st-rl-dev-bar">
            <div class="st-seg st-rl-dev-tabs" role="tablist" aria-label="选择设备端">
                <button type="button" role="tab" data-rl-tab="pc">
                    <i class="fa-solid fa-desktop" aria-hidden="true"></i>
                    <span>电脑端</span>
                    ${!isMobDevice ? '<span class="st-set-badge-now">当前</span>' : ''}
                </button>
                <button type="button" role="tab" data-rl-tab="mob">
                    <i class="fa-solid fa-mobile-screen-button" aria-hidden="true"></i>
                    <span>手机 / 窄屏端</span>
                    ${isMobDevice ? '<span class="st-set-badge-now">当前</span>' : ''}
                </button>
            </div>
            <span class="st-rl-dev-hint"></span>
        </div>

        <div class="st-rl-pane st-rl-pane-pc">
            <div class="st-set-group-list st-rl-mode-bar">
                <div class="st-set-row">
                    <div class="st-set-row-info">
                        <span class="st-set-row-t">布局方式</span>
                        <span class="st-set-row-s">上下阅读栏将返回、头像详情与设置项置顶，消息顶/底小按钮置于输入框上方；侧边双栏保持经典磁吸</span>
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
                                    <div class="st-phone-bubble is-user">
                                        <span class="st-phone-line"></span>
                                        <span class="st-phone-line is-short"></span>
                                    </div>
                                    <div class="st-phone-bubble is-char">
                                        <span class="st-phone-line"></span>
                                        <span class="st-phone-line"></span>
                                        <span class="st-phone-line is-short"></span>
                                    </div>
                                    <div class="st-phone-bubble is-char">
                                        <span class="st-phone-line"></span>
                                        <span class="st-phone-line is-short"></span>
                                    </div>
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
                        <div class="st-phone-sec-head">
                            <span class="st-phone-sec-title">导航栏（返回 / 详情 / 跳转）</span>
                        </div>
                        <div class="st-phone-sec-body st-pc-nav-body"></div>
                    </div>
                    <div class="st-phone-sec" data-sec="pc-set">
                        <div class="st-phone-sec-head">
                            <span class="st-phone-sec-title">设置栏（预设 / API / 世界书等）</span>
                        </div>
                        <div class="st-phone-sec-body st-pc-set-body"></div>
                    </div>
                </div>
            </div>
        </div>

        <div class="st-rl-pane st-rl-pane-mob">
            <div class="st-set-group-list st-rl-mode-bar">
                <div class="st-set-row">
                    <div class="st-set-row-info">
                        <span class="st-set-row-t">布局方式</span>
                        <span class="st-set-row-s">上下阅读栏支持单击空白与上下滑动显隐；侧边双栏使用经典贴边按钮</span>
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
                <label class="st-set-row st-set-check-row">
                    <div class="st-set-row-info">
                        <span class="st-set-row-t">双击聊天区展开工具栏</span>
                        <span class="st-set-row-s">收起时双击聊天空白处即可快速展开</span>
                    </div>
                    <input type="checkbox" class="st-set-mob-dbltap">
                </label>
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
                                <div class="st-phone-bubble is-user">
                                    <span class="st-phone-line"></span>
                                    <span class="st-phone-line is-short"></span>
                                </div>
                                <div class="st-phone-bubble is-char">
                                    <span class="st-phone-line"></span>
                                    <span class="st-phone-line"></span>
                                    <span class="st-phone-line is-short"></span>
                                </div>
                                <div class="st-phone-bubble is-char">
                                    <span class="st-phone-line"></span>
                                    <span class="st-phone-line is-short"></span>
                                </div>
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
                        <span class="st-phone-legend-item"><span class="st-phone-legend-swatch is-nav"></span>贴边按钮 / 导航栏</span>
                        <span class="st-phone-legend-item"><span class="st-phone-legend-swatch"></span>设置栏</span>
                    </div>
                    <div class="st-phone-sim-status st-mob-sim-status"></div>
                    <div class="st-phone-sim-tip">可点击预览中的按钮或屏幕测试展开/收起</div>
                </div>

                <div class="st-phone-ctrl-col">
                    <div class="st-phone-sec" data-sec="ear">
                        <div class="st-phone-sec-head">
                            <span class="st-phone-sec-title">贴边按钮（收起时显示）</span>
                        </div>
                        <div class="st-phone-sec-body st-phone-ear-body"></div>
                    </div>
                    <div class="st-phone-sec" data-sec="mob-nav">
                        <div class="st-phone-sec-head">
                            <span class="st-phone-sec-title">导航栏（返回 / 详情 / 跳转）</span>
                        </div>
                        <div class="st-phone-sec-body st-phone-nav-body"></div>
                    </div>
                    <div class="st-phone-sec" data-sec="mob-set">
                        <div class="st-phone-sec-head">
                            <span class="st-phone-sec-title">设置栏（预设 / API / 世界书等）</span>
                        </div>
                        <div class="st-phone-sec-body st-phone-set-body"></div>
                    </div>
                </div>
            </div>
            </div>
        </div>

        <div class="st-rl-order-section">
            <div class="st-rl-order-head">
                <div class="st-rl-order-head-info">
                    <span class="st-set-row-t">设置项排序与折叠</span>
                    <span class="st-set-row-s">同时适用于上下阅读栏与侧边双栏，拖动或点击箭头即可调整顺序</span>
                </div>
                <button type="button" class="st-btn st-btn-ghost st-rl-order-reset">
                    <i class="fa-solid fa-rotate-left" aria-hidden="true"></i> 恢复默认排序
                </button>
            </div>
            <label class="st-set-row st-set-check-row st-rl-fold-toggle-row">
                <div class="st-set-row-info">
                    <span class="st-set-row-t">阅读划词工具栏</span>
                    <span class="st-set-row-s">选中正文片段时显示编辑、高亮、笔记、搜词、引用与复制浮窗</span>
                </div>
                <input type="checkbox" class="st-set-rl-sel-toolbar">
            </label>
            <label class="st-set-row st-set-check-row st-rl-fold-toggle-row">
                <div class="st-set-row-info">
                    <span class="st-set-row-t">折叠低频设置项到「更多」</span>
                    <span class="st-set-row-s">主栏仅保留常用项，其余设置与第三方顶栏入口收纳进「更多」弹层</span>
                </div>
                <input type="checkbox" class="st-set-rl-fold-enabled">
            </label>
            <div class="st-rl-order-list" role="list" aria-label="阅读页设置项顺序"></div>
        </div>`;

    const devHintEl = card.querySelector('.st-rl-dev-hint');
    const pcPane = card.querySelector('.st-rl-pane-pc');
    const mobPane = card.querySelector('.st-rl-pane-mob');
    const pcSingleWrap = card.querySelector('.st-rl-pc-single-wrap');
    const pcDualEditor = card.querySelector('.st-pc-editor');
    const mobSingleWrap = card.querySelector('.st-rl-mob-single-wrap');
    const mobDualWrap = card.querySelector('.st-rl-mob-dual-wrap');
    const selToolbarInput = card.querySelector('.st-set-rl-sel-toolbar');
    const foldEnabledInput = card.querySelector('.st-set-rl-fold-enabled');
    const orderListEl = card.querySelector('.st-rl-order-list');

    const pcNavBody = card.querySelector('.st-pc-nav-body');
    const pcSetBody = card.querySelector('.st-pc-set-body');
    const pcNavEl = card.querySelector('.st-pc-nav');
    const pcSetEl = card.querySelector('.st-pc-set');
    const pcStatusEl = card.querySelector('.st-pc-sim-status');

    const dblTapInput = card.querySelector('.st-set-mob-dbltap');
    const earBody = card.querySelector('.st-phone-ear-body');
    const mobNavBody = card.querySelector('.st-phone-nav-body');
    const mobSetBody = card.querySelector('.st-phone-set-body');
    const earEl = card.querySelector('.st-phone-ear');
    const mobNavEl = card.querySelector('.st-mob-nav');
    const mobSetEl = card.querySelector('.st-mob-set');
    const mobStatusEl = card.querySelector('.st-mob-sim-status');
    const tipEl = card.querySelector('.st-phone-sim-tip');
    const screenEl = card.querySelector('.st-phone-screen');

    const dotsHtml = Array.from({ length: setCount }, (_, i) =>
        `<span class="st-phone-set-dot${i === setCount - 1 ? ' is-gear' : ''}"></span>`,
    ).join('');
    if (pcSetEl) pcSetEl.innerHTML = dotsHtml;
    if (mobSetEl) mobSetEl.innerHTML = dotsHtml;

    const updateSimulatorsOnly = () => {
        const p = getPrefs();

        for (const tabBtn of card.querySelectorAll('[data-rl-tab]')) {
            const isActive = tabBtn.dataset.rlTab === activeDev;
            tabBtn.classList.toggle('is-active', isActive);
            tabBtn.setAttribute('aria-selected', isActive ? 'true' : 'false');
        }
        if (pcPane) pcPane.hidden = activeDev !== 'pc';
        if (mobPane) mobPane.hidden = activeDev !== 'mob';
        if (devHintEl) {
            const pcMode = p.pcReadLayoutMode === 'single' ? 'single' : 'dual';
            const mobMode = p.mobReadLayoutMode === 'dual' ? 'dual' : 'single';
            devHintEl.textContent =
                activeDev === 'pc'
                    ? pcMode === 'single'
                        ? '顶部显示头像详情与设置项，输入框上方提供消息顶/底小按钮，单击空白即可显隐'
                        : '宽屏时双栏常驻显示，窗口较窄时自动收起'
                    : mobMode === 'single'
                      ? '顶部显示头像详情与设置项，输入框上方提供消息顶/底小按钮，单击空白或上下滑动显隐'
                      : '手机或窄屏默认收起为贴边按钮，点击即可展开';
        }

        const pcIsSingle = p.pcReadLayoutMode === 'single';
        const mobIsSingle = p.mobReadLayoutMode !== 'dual';
        for (const mBtn of card.querySelectorAll('[data-rl-mode-dev]')) {
            const isPcBtn = mBtn.dataset.rlModeDev === 'pc';
            const cur = isPcBtn ? (pcIsSingle ? 'single' : 'dual') : mobIsSingle ? 'single' : 'dual';
            mBtn.classList.toggle('is-active', mBtn.dataset.rlMode === cur);
        }
        if (pcSingleWrap) pcSingleWrap.hidden = !pcIsSingle;
        if (pcDualEditor) pcDualEditor.hidden = pcIsSingle;
        if (mobSingleWrap) mobSingleWrap.hidden = !mobIsSingle;
        if (mobDualWrap) mobDualWrap.hidden = mobIsSingle;

        // 1. 电脑端模拟器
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

        // 2. 手机端模拟器
        const mobLayout = solveMobileReaderLayout(p, MOBILE_SIM_VIEWPORT, { navCount: 6, setCount });
        const { width: mvw, height: mvh } = mobLayout.viewport;
        const isCollapsed = simMode === 'collapsed';

        for (const btn of card.querySelectorAll('[data-sim-mode]')) {
            btn.classList.toggle('is-active', btn.dataset.simMode === simMode);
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
    };

    const syncControlsDom = (anchorEl = null, anchorSelector = '') => {
        preserveSettingsScroll(card, anchorEl, anchorSelector, () => {
            const p = getPrefs();
            if (selToolbarInput) selToolbarInput.checked = p.readSelectionToolbar !== false;
            if (pcSingleWrap) pcSingleWrap.innerHTML = buildSingleModeControlsHtml('pc', p);
            if (mobSingleWrap) mobSingleWrap.innerHTML = buildSingleModeControlsHtml('mob', p);
            if (foldEnabledInput) foldEnabledInput.checked = p.readSetFoldEnabled !== false;
            if (orderListEl) orderListEl.innerHTML = buildReadOrderListHtml(p);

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

            if (dblTapInput) dblTapInput.checked = Boolean(p.mobReadDoubleTap);
            if (earBody) earBody.innerHTML = buildTabOffsetSectionHtml(p);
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
            updateSimulatorsOnly();
        });
    };

    syncControlsDom();

    dblTapInput?.addEventListener('change', () => {
        setPref('mobReadDoubleTap', dblTapInput.checked);
        updateSimulatorsOnly();
    });

    selToolbarInput?.addEventListener('change', () => {
        setPref('readSelectionToolbar', selToolbarInput.checked);
    });

    foldEnabledInput?.addEventListener('change', () => {
        setPref('readSetFoldEnabled', foldEnabledInput.checked);
        syncControlsDom(foldEnabledInput, '.st-set-rl-fold-enabled');
    });

    card.addEventListener('change', event => {
        const target = event.target instanceof HTMLInputElement ? event.target : null;
        if (!target) return;
        if (target.classList.contains('st-set-rl-autohide')) {
            const dev = target.dataset.rlSingleDev === 'pc' ? 'pc' : 'mob';
            setPref(dev === 'pc' ? 'pcReadAutoHide' : 'mobReadAutoHide', target.checked);
            return;
        }
        if (target.classList.contains('st-set-rl-scrollup')) {
            const dev = target.dataset.rlSingleDev === 'pc' ? 'pc' : 'mob';
            setPref(dev === 'pc' ? 'pcReadScrollUpReveal' : 'mobReadScrollUpReveal', target.checked);
            return;
        }
        if (target.classList.contains('st-set-rl-twostep')) {
            setPref('readExitTwoStep', target.checked);
            // 同步双端面板的勾选状态
            for (const el of card.querySelectorAll('.st-set-rl-twostep')) {
                if (el !== target) el.checked = target.checked;
            }
        }
    });

    /* 拖动排序（支持鼠标与触屏按住拖柄上下排序） */
    if (orderListEl) {
        let dragState = null;
        const finishDrag = () => {
            if (!dragState) return;
            dragState.item.classList.remove('is-dragging');
            orderListEl.classList.remove('is-reordering');
            const newOrder = [...orderListEl.querySelectorAll('.st-rl-order-item')]
                .map(el => el.dataset.orderId)
                .filter(Boolean);
            dragState = null;
            if (newOrder.length > 0) {
                setPref('readSetOrder', newOrder);
                syncControlsDom();
            }
        };

        orderListEl.addEventListener('pointerdown', event => {
            const handle = event.target instanceof Element ? event.target.closest('.st-rl-order-drag') : null;
            if (!handle) return;
            const item = handle.closest('.st-rl-order-item');
            if (!(item instanceof HTMLElement)) return;
            event.preventDefault();
            dragState = { item, pointerId: event.pointerId };
            item.classList.add('is-dragging');
            orderListEl.classList.add('is-reordering');
            try {
                handle.setPointerCapture?.(event.pointerId);
            } catch {
                /* 忽略 */
            }
        });

        orderListEl.addEventListener('pointermove', event => {
            if (!dragState || event.pointerId !== dragState.pointerId) return;
            const siblings = [...orderListEl.querySelectorAll('.st-rl-order-item:not(.is-dragging)')];
            let inserted = false;
            for (const sib of siblings) {
                const rect = sib.getBoundingClientRect();
                if (event.clientY < rect.top + rect.height / 2) {
                    orderListEl.insertBefore(dragState.item, sib);
                    inserted = true;
                    break;
                }
            }
            if (!inserted) orderListEl.appendChild(dragState.item);
        });

        orderListEl.addEventListener('pointerup', event => {
            if (dragState && event.pointerId === dragState.pointerId) finishDrag();
        });
        orderListEl.addEventListener('pointercancel', event => {
            if (dragState && event.pointerId === dragState.pointerId) finishDrag();
        });
    }

    card.addEventListener('click', event => {
        const target = event.target instanceof HTMLElement ? event.target : null;
        if (!target) return;

        const modeBtn = target.closest('[data-rl-mode-dev]');
        if (modeBtn) {
            const dev = modeBtn.dataset.rlModeDev === 'pc' ? 'pc' : 'mob';
            const mode = modeBtn.dataset.rlMode === 'single' ? 'single' : 'dual';
            setPref(dev === 'pc' ? 'pcReadLayoutMode' : 'mobReadLayoutMode', mode);
            syncControlsDom(modeBtn, `[data-rl-mode-dev="${dev}"][data-rl-mode="${mode}"]`);
            return;
        }

        const singlePosBtn = target.closest('[data-rl-single-pos]');
        if (singlePosBtn) {
            const dev = singlePosBtn.dataset.rlSingleDev === 'pc' ? 'pc' : 'mob';
            const pos = singlePosBtn.dataset.rlSinglePos;
            setPref(dev === 'pc' ? 'pcReadSinglePos' : 'mobReadSinglePos', pos);
            syncControlsDom(singlePosBtn, `[data-rl-single-dev="${dev}"][data-rl-single-pos="${pos}"]`);
            return;
        }

        const blankTapBtn = target.closest('[data-rl-blank-tap]');
        if (blankTapBtn) {
            const tapVal = blankTapBtn.dataset.rlBlankTap;
            setPref('readBlankTapMode', tapVal);
            syncControlsDom(blankTapBtn, `.st-rl-pane-${activeDev} [data-rl-blank-tap="${tapVal}"]`);
            return;
        }

        const idleBtn = target.closest('[data-rl-idle-sec]');
        if (idleBtn) {
            const dev = idleBtn.dataset.rlIdleDev === 'pc' ? 'pc' : 'mob';
            const sec = Number(idleBtn.dataset.rlIdleSec);
            setPref(dev === 'pc' ? 'pcReadIdleHideSec' : 'mobReadIdleHideSec', sec);
            syncControlsDom(idleBtn, `[data-rl-idle-dev="${dev}"][data-rl-idle-sec="${sec}"]`);
            return;
        }

        if (target.closest('.st-rl-order-reset')) {
            setPref('readSetOrder', [...DEFAULT_READ_SET_ORDER]);
            setPref('readSetFolded', [...DEFAULT_READ_SET_FOLDED]);
            setPref('readSetFoldEnabled', DEFAULTS.readSetFoldEnabled);
            syncControlsDom(target.closest('.st-rl-order-reset'), '.st-rl-order-reset');
            return;
        }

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
                syncControlsDom(moveBtn, `.st-rl-order-item[data-order-id="${id}"]`);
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
            syncControlsDom(foldBtn, `[data-order-fold="${id}"]`);
            return;
        }

        const devTab = target.closest('[data-rl-tab]');
        if (devTab) {
            activeDev = devTab.dataset.rlTab === 'mob' ? 'mob' : 'pc';
            syncUiState();
            preserveSettingsScroll(card, devTab, `[data-rl-tab="${activeDev}"]`, () => updateSimulatorsOnly());
            return;
        }

        const simBtn = target.closest('[data-sim-mode]');
        if (simBtn) {
            simMode = simBtn.dataset.simMode === 'collapsed' ? 'collapsed' : 'expanded';
            syncUiState();
            preserveSettingsScroll(card, simBtn, `[data-sim-mode="${simMode}"]`, () => updateSimulatorsOnly());
            return;
        }

        if (target.closest('.st-phone-ear')) {
            simMode = 'expanded';
            syncUiState();
            updateSimulatorsOnly();
            return;
        }

        if (target.closest('.st-phone-nav-chip.is-collapse')) {
            simMode = 'collapsed';
            syncUiState();
            updateSimulatorsOnly();
            return;
        }

        if (target.closest('.st-phone-reset-btn')) {
            const keys = activeDev === 'pc' ? PC_LAYOUT_PREF_KEYS : MOB_LAYOUT_PREF_KEYS;
            for (const key of keys) {
                setPref(key, DEFAULTS[key]);
            }
            syncControlsDom(target.closest('.st-phone-reset-btn'), '.st-phone-reset-btn');
            return;
        }

        const sideBtn = target.closest('[data-mob-tab-side]');
        if (sideBtn) {
            const sideVal = sideBtn.dataset.mobTabSide;
            setPref('mobReadTabSide', sideVal);
            simMode = 'collapsed';
            syncUiState();
            syncControlsDom(sideBtn, `[data-mob-tab-side="${sideVal}"]`);
            return;
        }

        const presetBtn = target.closest('[data-mob-tab-preset]');
        if (presetBtn) {
            const val = Number(presetBtn.dataset.mobTabPreset);
            setPref('mobReadTabOffset', val);
            simMode = 'collapsed';
            syncUiState();
            syncControlsDom(presetBtn, `[data-mob-tab-preset="${val}"]`);
            return;
        }

        const barBtn = target.closest('[data-rl-bar]');
        if (barBtn) {
            const dev = barBtn.dataset.rlDev === 'pc' ? 'pc' : 'mob';
            const role = barBtn.dataset.rlBar;
            const isNav = role === 'nav';
            const prefix = dev === 'pc' ? 'pcRead' : 'mobRead';
            const part = isNav ? 'Nav' : 'Set';
            const kDir = `${prefix}${part}Dir`;
            const kV = `${prefix}${part}V`;
            const kH = `${prefix}${part}H`;
            const defH = isNav ? 'left' : 'right';

            if (barBtn.dataset.rlDir) {
                const nextDir = barBtn.dataset.rlDir;
                const p = getPrefs();
                const norm = normalizeBarPlacement(nextDir, p[kV], p[kH], defH);
                setPref(kDir, norm.dir);
                setPref(kV, norm.v);
                setPref(kH, norm.hAlign);
            } else if (barBtn.dataset.rlV) {
                setPref(kV, barBtn.dataset.rlV);
            } else if (barBtn.dataset.rlH) {
                setPref(kH, barBtn.dataset.rlH);
            }
            if (dev === 'mob') {
                simMode = 'expanded';
                syncUiState();
            }
            const secSel = `.st-phone-sec[data-sec="${dev === 'pc' ? (isNav ? 'pc-nav' : 'pc-set') : isNav ? 'mob-nav' : 'mob-set'}"]`;
            syncControlsDom(barBtn.closest('.st-phone-sec') || barBtn, secSel);
        }
    });

    card.addEventListener('input', event => {
        const range =
            event.target instanceof HTMLInputElement && event.target.classList.contains('st-mob-tab-offset')
                ? event.target
                : null;
        if (!range) return;
        const val = Number(range.value);
        setPref('mobReadTabOffset', val);
        const valEl = card.querySelector('.st-mob-tab-offset-val');
        if (valEl) valEl.textContent = `${val}%`;
        for (const pBtn of card.querySelectorAll('[data-mob-tab-preset]')) {
            pBtn.classList.toggle('is-active', Math.abs(val - Number(pBtn.dataset.mobTabPreset)) <= 2);
        }
        simMode = 'collapsed';
        updateSimulatorsOnly();
    });

    screenEl?.addEventListener('click', event => {
        if (event.target.closest('.st-phone-ear, .st-phone-nav, .st-phone-set')) return;
        if (simMode === 'expanded') {
            simMode = 'collapsed';
            updateSimulatorsOnly();
        }
    });

    screenEl?.addEventListener('dblclick', event => {
        if (event.target.closest('.st-phone-ear, .st-phone-nav, .st-phone-set')) return;
        if (getPrefs().mobReadDoubleTap && simMode === 'collapsed') {
            simMode = 'expanded';
            updateSimulatorsOnly();
        }
    });
}

export function renderSettingsPage(host, { onSkinChange, onRerender, onClearLocalCache, onOpenModule } = {}) {
    if (!host) return;
    const p = getPrefs();
    const isMob = window.innerWidth <= 768;
    const allSkins = getAllSkins();
    const activeSkin = getSkinById(p.skin);
    const activeSkinOpts = resolveSkinOptions(activeSkin, p.skinOptions?.[activeSkin.id]);
    const hasVariantControls =
        (Array.isArray(activeSkin.variants) &&
            activeSkin.variants.length > 1 &&
            !activeSkin.controls?.some(c => c.key === 'variant')) ||
        (Array.isArray(activeSkin.fxPresets) &&
            activeSkin.fxPresets.length > 0 &&
            !activeSkin.controls?.some(c => c.key === 'fx'));
    const hasSkinControls = Array.isArray(activeSkin.controls) && activeSkin.controls.length > 0;
    const hasSkinOptsBox = hasSkinControls || hasVariantControls || Boolean(activeSkin?.capabilities?.reader);
    const skinModified =
        (hasSkinControls || hasVariantControls) && hasSkinOptionOverrides(activeSkin, p.skinOptions?.[activeSkin.id]);
    const isDual = Boolean(activeSkin?.capabilities?.reader);
    const scope = p.skinScope === 'shell' ? 'shell' : 'all';
    const fxLevel = p.fxLevel === 'static' || p.fxLevel === 'off' ? p.fxLevel : 'dynamic';
    const shelfMobToolbarMode =
        p.shelfMobToolbarMode === 'button' || p.shelfMobToolbarMode === 'fixed' ? p.shelfMobToolbarMode : 'scroll';
    const skinDesc = activeSkin?.description || '跟随酒馆当前主题与自定义样式';
    const skinTitle = activeSkin?.label || '当前主题';
    const skinOptsTitle = activeSkin?.optionsTitle || `${skinTitle}选项`;

    const tempRoot = document.createElement('div');
    tempRoot.innerHTML = `
        <div class="st-set-page">
            <section class="st-set-card">
                <header class="st-set-card-head">
                    <div class="st-set-card-title-row">
                        <i class="fa-solid fa-palette" aria-hidden="true"></i>
                        <h3 class="st-set-card-h">外观与主题</h3>
                    </div>
                    <p class="st-set-card-desc">选择书架、工作台与阅读页外观，所有风格共用同一套清晰的层级与开关</p>
                </header>
                <div class="st-set-subhead">主题画廊与自定义</div>
                <div class="st-set-group-list">
                    <div class="st-set-row st-skin-ctrl-stack">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">界面主题</span>
                            <span class="st-set-row-s">${esc(skinDesc)}</span>
                        </div>
                        <div class="st-skin-grid" role="group" aria-label="选择界面主题">
                            ${buildSkinCardsHtml(allSkins, activeSkin.id, p.skinOptions)}
                        </div>
                    </div>
                    ${
                        isDual
                            ? `<div class="st-set-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">${esc(skinTitle)}生效范围</span>
                            <span class="st-set-row-s">开启「全部界面」时仅占用单个托管主题「BetterTavern UI」同步阅读页，不堆积重复主题</span>
                        </div>
                        <div class="st-seg">
                            <button type="button" data-skin-scope="shell"${scope === 'shell' ? ' class="is-active"' : ''}>仅书架</button>
                            <button type="button" data-skin-scope="all"${scope === 'all' ? ' class="is-active"' : ''}>全部界面</button>
                        </div>
                    </div>`
                            : ''
                    }
                    ${
                        hasSkinOptsBox
                            ? `<div class="st-skin-opts-box">
                        <div class="st-skin-opts-head">
                            <span class="st-skin-opts-title">${esc(skinOptsTitle)}</span>
                            <div class="st-skin-opts-acts">
                                ${
                                    isDual
                                        ? `<button type="button" class="st-btn st-btn-ghost st-skin-opts-reset st-skin-export-native" title="将当前配色与样式保存为酒馆独立主题">
                                               <i class="fa-solid fa-file-export" aria-hidden="true"></i> 导出为酒馆主题
                                           </button>`
                                        : ''
                                }
                                ${
                                    skinModified
                                        ? `<button type="button" class="st-btn st-btn-ghost st-skin-opts-reset">
                                               <i class="fa-solid fa-rotate-left" aria-hidden="true"></i> 恢复默认
                                           </button>`
                                        : ''
                                }
                            </div>
                        </div>
                        <div class="st-set-group-list">
                            ${buildSkinVariantFxControlsHtml(activeSkin, activeSkinOpts)}
                            ${activeSkin.controls.map(ctrl => buildSkinControlHtml(ctrl, activeSkinOpts, activeSkin.id)).join('')}
                        </div>
                    </div>`
                            : ''
                    }
                    ${
                        activeSkin.id === 'theme'
                            ? `<label class="st-set-row st-set-check-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">同步当前酒馆主题的边栏样式与图标</span>
                            <span class="st-set-row-s">仅在「跟随酒馆主题」下生效；关闭则恢复统一的简洁暗色边栏</span>
                        </div>
                        <input type="checkbox" class="st-set-sync-theme-chrome"${p.syncThemeChrome !== false ? ' checked' : ''}>
                    </label>`
                            : ''
                    }
                </div>

                <div class="st-set-subhead">氛围动效</div>
                <div class="st-set-group-list">
                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">书架氛围特效</span>
                            <span class="st-set-row-s">雨窗、飘雪等书架背景特效；快速滑动或离开书架时自动休眠以保持流畅</span>
                        </div>
                        <div class="st-seg">
                            <button type="button" data-fx-level="dynamic"${fxLevel === 'dynamic' ? ' class="is-active"' : ''}>动态特效</button>
                            <button type="button" data-fx-level="static"${fxLevel === 'static' ? ' class="is-active"' : ''}>静态氛围</button>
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
                    <p class="st-set-card-desc">自定义角色卡书架视图、卡片尺寸、点击行为以及世界书默认排布</p>
                </header>
                <div class="st-set-subhead">角色卡书架</div>
                <div class="st-set-group-list">
                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">默认视图</span>
                            <span class="st-set-row-s">可在书架右上角随时切换</span>
                        </div>
                        <div class="st-seg">
                            <button type="button" data-view="cover"${p.view === 'cover' ? ' class="is-active"' : ''}>封面墙</button>
                            <button type="button" data-view="grid"${p.view === 'grid' ? ' class="is-active"' : ''}>详情网格</button>
                            <button type="button" data-view="list"${p.view === 'list' ? ' class="is-active"' : ''}>列表</button>
                        </div>
                    </div>

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">
                                电脑端卡片宽度
                                ${!isMob ? '<span class="st-set-badge-now">当前设备</span>' : ''}
                            </span>
                            <span class="st-set-row-s">宽屏下封面墙每张卡片的最小宽度</span>
                        </div>
                        <div class="st-set-range-wrap">
                            <input type="range" class="st-set-width-pc" min="124" max="260" step="4" value="${p.cardWidthDesktop}">
                            <span class="st-set-range-val st-val-pc">${p.cardWidthDesktop}px</span>
                        </div>
                    </div>

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">
                                手机端卡片宽度
                                ${isMob ? '<span class="st-set-badge-now">当前设备</span>' : ''}
                            </span>
                            <span class="st-set-row-s">手机与窄屏下封面墙每张卡片的最小宽度</span>
                        </div>
                        <div class="st-set-range-wrap">
                            <input type="range" class="st-set-width-mob" min="86" max="186" step="4" value="${p.cardWidthMobile}">
                            <span class="st-set-range-val st-val-mob">${p.cardWidthMobile}px</span>
                        </div>
                    </div>
                </div>

                <div class="st-set-subhead">点击与显示</div>
                <div class="st-set-group-list">
                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">点击角色卡</span>
                            <span class="st-set-row-s">选择点击卡片时直接进入对话，或先查看存档与详情</span>
                        </div>
                        <div class="st-seg">
                            <button type="button" data-click="open"${p.clickAction === 'open' ? ' class="is-active"' : ''}>直接进入对话</button>
                            <button type="button" data-click="detail"${p.clickAction === 'detail' ? ' class="is-active"' : ''}>打开详情与存档</button>
                        </div>
                    </div>

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">手机端工具栏</span>
                            <span class="st-set-row-s">下滑找卡时自动收起操作与标签栏，留出更大视野</span>
                        </div>
                        <div class="st-seg">
                            <button type="button" data-mob-toolbar="scroll"${shelfMobToolbarMode === 'scroll' ? ' class="is-active"' : ''}>下滑隐藏</button>
                            <button type="button" data-mob-toolbar="button"${shelfMobToolbarMode === 'button' ? ' class="is-active"' : ''}>按键收起</button>
                            <button type="button" data-mob-toolbar="fixed"${shelfMobToolbarMode === 'fixed' ? ' class="is-active"' : ''}>始终显示</button>
                        </div>
                    </div>

                    <label class="st-set-row st-set-check-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">显示角色标签</span>
                            <span class="st-set-row-s">在书架卡片上显示角色绑定的标签</span>
                        </div>
                        <input type="checkbox" class="st-set-badge"${p.showBadge ? ' checked' : ''}>
                    </label>

                    <label class="st-set-row st-set-check-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">显示最近阅读时间</span>
                            <span class="st-set-row-s">在卡片底部显示上次聊天时间</span>
                        </div>
                        <input type="checkbox" class="st-set-time"${p.showTime ? ' checked' : ''}>
                    </label>
                </div>

                <div class="st-set-subhead">世界书</div>
                <div class="st-set-group-list">
                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">书库默认视图</span>
                            <span class="st-set-row-s">可在世界书顶栏随时切换</span>
                        </div>
                        <div class="st-seg">
                            <button type="button" data-wiview="grid"${p.wiBookView !== 'list' ? ' class="is-active"' : ''}>卡片网格</button>
                            <button type="button" data-wiview="list"${p.wiBookView === 'list' ? ' class="is-active"' : ''}>紧凑列表</button>
                        </div>
                    </div>

                    <label class="st-set-row st-set-check-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">默认隐藏角色绑定世界书</span>
                            <span class="st-set-row-s">打开书库时优先显示未绑定角色的独立世界书</span>
                        </div>
                        <input type="checkbox" class="st-set-wi-hide-bound"${p.wiHideBound ? ' checked' : ''}>
                    </label>

                    <label class="st-set-row st-set-check-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">按注入位置分组显示条目</span>
                            <span class="st-set-row-s">按条目在提示词中的注入位置分类显示</span>
                        </div>
                        <input type="checkbox" class="st-set-wi-group-pos"${p.wiGroupByPos ? ' checked' : ''}>
                    </label>

                    <label class="st-set-row st-set-check-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">默认展开长条目正文</span>
                            <span class="st-set-row-s">打开长条目时直接显示完整正文</span>
                        </div>
                        <input type="checkbox" class="st-set-wi-expand-default"${p.wiExpandContentByDefault ? ' checked' : ''}>
                    </label>
                </div>
            </section>

            <section class="st-set-card st-set-reader-layout-card st-set-mob-layout-card"></section>

            <section class="st-set-card">
                <header class="st-set-card-head">
                    <div class="st-set-card-title-row">
                        <i class="fa-solid fa-flask" aria-hidden="true"></i>
                        <h3 class="st-set-card-h">实验性功能</h3>
                    </div>
                    <p class="st-set-card-desc">默认关闭，按需开启进阶或兼容实验项</p>
                </header>
                <div class="st-set-group-list">
                    <label class="st-set-row st-set-check-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">
                                自动整理扩展悬浮按钮
                                <span class="st-set-badge-now">实验性</span>
                            </span>
                            <span class="st-set-row-s">将其他扩展的悬浮按钮整齐停靠在阅读页边缘，避免遮挡内容</span>
                        </div>
                        <input type="checkbox" class="st-set-manage-floats"${p.manageFloatingWidgets ? ' checked' : ''}>
                    </label>

                    <label class="st-set-row st-set-check-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">
                                极速批量导入
                                <span class="st-set-badge-now">实验性</span>
                            </span>
                            <span class="st-set-row-s">大幅加快大批量导入角色卡的速度</span>
                        </div>
                        <input type="checkbox" class="st-set-exp-batch-importer"${p.experimentalBatchImporter ? ' checked' : ''}>
                    </label>

                    <label class="st-set-row st-set-check-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">
                                更好的模糊
                                <span class="st-set-badge-now">实验性</span>
                            </span>
                            <span class="st-set-row-s">用轻量预模糊替代酒馆原生实时模糊，显著降低聊天滚动与生成时的卡顿</span>
                        </div>
                        <input type="checkbox" class="st-set-exp-fast-blur"${p.experimentalFastBlur ? ' checked' : ''}>
                    </label>
                    ${
                        p.experimentalFastBlur
                            ? `<div class="st-set-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">聊天区模糊强度</span>
                            <span class="st-set-row-s">调节聊天窗口背后的壁纸模糊柔和度，开启酒馆「禁用模糊效果」时同样生效</span>
                        </div>
                        <div class="st-set-range-wrap">
                            <input type="range" class="st-set-fast-blur-strength" min="2" max="28" step="1" value="${normalizeFastBlurRadius(p.fastBlurStrength)}">
                            <span class="st-set-range-val st-val-fast-blur">${normalizeFastBlurRadius(p.fastBlurStrength)}px</span>
                        </div>
                    </div>`
                            : ''
                    }
                </div>
            </section>

            <section class="st-set-card st-set-upd-card"></section>
        </div>`;

    let rlUiState = readerLayoutUiStateMap.get(host);
    if (!rlUiState) {
        rlUiState = { activeDev: isMob ? 'mob' : 'pc', simMode: 'expanded' };
        readerLayoutUiStateMap.set(host, rlUiState);
    }

    const layoutCard = tempRoot.querySelector('.st-set-reader-layout-card');
    initReaderLayoutCard(layoutCard, isMob, rlUiState);

    const updCard = tempRoot.querySelector('.st-set-upd-card');
    const bindUpdateCardPrefs = cardEl => {
        if (!cardEl) return;
        for (const btn of cardEl.querySelectorAll('[data-ws-layout]')) {
            btn.addEventListener('click', () => {
                setPref('wsLayoutMode', btn.dataset.wsLayout);
                setActiveSegButton(btn, '[data-ws-layout]');
            });
        }
        for (const btn of cardEl.querySelectorAll('[data-mob-hub]')) {
            btn.addEventListener('click', () => {
                setPref('mobHubLayout', btn.dataset.mobHub);
                setActiveSegButton(btn, '[data-mob-hub]');
            });
        }
        cardEl.querySelector('.st-set-ws-favorites')?.addEventListener('change', e => setPref('showWorkspaceFavorites', e.target.checked));
        cardEl.querySelector('.st-set-mob-fav-auto-sub')?.addEventListener('change', e => setPref('mobWsFavAutoOpenSub', e.target.checked));
        cardEl.querySelector('.st-set-mob-ws-auto-sub')?.addEventListener('change', e => setPref('mobWsSettingsAutoOpenSub', e.target.checked));
    };
    const renderUpdateCard = (snap, { initial = false } = {}) => {
        if (!updCard || (!initial && !updCard.isConnected)) return;
        const doRender = () => {
        const curPrefs = getPrefs();
        const curWsLayoutMode = curPrefs.wsLayoutMode === 'paged' ? 'paged' : 'scroll';
        const curMobHubLayout = curPrefs.mobHubLayout === 'list' ? 'list' : 'grid';
        const upd = snap || getUpdateState();
        const curVerLabel = `v${String(upd.localVersion || '0.5.1').replace(/^v/i, '')}`;
        const updStatusText =
            upd.status === 'checking'
                ? '正在检查更新…'
                : upd.hasUpdate
                  ? `发现新版本 ${upd.remoteVersion === '新提交' ? '（最新版）' : `v${String(upd.remoteVersion).replace(/^v/i, '')}`}`
                  : upd.status === 'latest'
                    ? '当前已是最新版本'
                    : upd.status === 'error'
                      ? upd.error || '检查更新失败，请稍后重试'
                      : '定期自动检查更新';
        const storageUsage = getPluginLocalStorageUsage();
        const storageSizeLabel = formatStorageBytes(storageUsage.bytes);
        const storageDescText =
            storageUsage.count > 0
                ? '保存游玩时长、字数统计、分组折叠记忆等本机缓存数据'
                : '当前浏览器暂无本机缓存数据';
        updCard.innerHTML = `
            <header class="st-set-card-head">
                <div class="st-set-card-title-row">
                    <i class="fa-solid fa-sliders" aria-hidden="true"></i>
                    <h3 class="st-set-card-h">通用与维护</h3>
                </div>
                <p class="st-set-card-desc">调整设置工作台浏览方式、手机端菜单、首次引导与同步维护</p>
            </header>
            <div class="st-set-subhead">导航与工作台</div>
            <div class="st-set-group-list">
                <div class="st-set-row">
                    <div class="st-set-row-info">
                        <span class="st-set-row-t">设置页浏览方式</span>
                        <span class="st-set-row-s">选择整页滚动浏览，或每次仅显示一个分组</span>
                    </div>
                    <div class="st-seg">
                        <button type="button" data-ws-layout="scroll"${curWsLayoutMode === 'scroll' ? ' class="is-active"' : ''}>平铺滚动</button>
                        <button type="button" data-ws-layout="paged"${curWsLayoutMode === 'paged' ? ' class="is-active"' : ''}>分页浏览</button>
                    </div>
                </div>

                <label class="st-set-row st-set-check-row">
                    <div class="st-set-row-info">
                        <span class="st-set-row-t">显示设置收藏栏</span>
                        <span class="st-set-row-s">在导航栏与设置页顶部显示「收藏」入口，集中访问常用设置与快捷工具</span>
                    </div>
                    <input type="checkbox" class="st-set-ws-favorites"${curPrefs.showWorkspaceFavorites !== false ? ' checked' : ''}>
                </label>

                <label class="st-set-row st-set-check-row">
                    <div class="st-set-row-info">
                        <span class="st-set-row-t">手机端打开收藏页默认展开目录</span>
                        <span class="st-set-row-s">在手机端进入设置收藏页时自动展开左侧目录栏</span>
                    </div>
                    <input type="checkbox" class="st-set-mob-fav-auto-sub"${curPrefs.mobWsFavAutoOpenSub !== false ? ' checked' : ''}>
                </label>

                <label class="st-set-row st-set-check-row">
                    <div class="st-set-row-info">
                        <span class="st-set-row-t">手机端打开设置页默认展开目录</span>
                        <span class="st-set-row-s">在手机端进入其他设置页时自动展开左侧大纲目录栏</span>
                    </div>
                    <input type="checkbox" class="st-set-mob-ws-auto-sub"${curPrefs.mobWsSettingsAutoOpenSub ? ' checked' : ''}>
                </label>

                <div class="st-set-row">
                    <div class="st-set-row-info">
                        <span class="st-set-row-t">手机端「酒馆」菜单样式</span>
                        <span class="st-set-row-s">选择底栏「酒馆」按钮展开后的排布方式</span>
                    </div>
                    <div class="st-seg">
                        <button type="button" data-mob-hub="grid"${curMobHubLayout === 'grid' ? ' class="is-active"' : ''}>网格图标</button>
                        <button type="button" data-mob-hub="list"${curMobHubLayout === 'list' ? ' class="is-active"' : ''}>纵向列表</button>
                    </div>
                </div>
            </div>

            <div class="st-set-subhead">引导、版本与缓存</div>
            <div class="st-set-group-list">
                <div class="st-set-row">
                    <div class="st-set-row-info">
                        <span class="st-set-row-t">使用向导</span>
                        <span class="st-set-row-s">重新打开 3 步快速外观与偏好设置向导</span>
                    </div>
                    <button type="button" class="st-btn st-btn-ghost st-set-rerun-guide">
                        <i class="fa-solid fa-wand-magic-sparkles" aria-hidden="true"></i> 重新运行引导
                    </button>
                </div>
                <div class="st-set-row">
                    <div class="st-set-row-info">
                        <span class="st-set-row-t">
                            BetterTavern UI · ${esc(curVerLabel)}
                            ${upd.hasUpdate ? '<span class="st-set-badge-now">有新版本</span>' : ''}
                        </span>
                        <span class="st-set-row-s">${esc(updStatusText)}</span>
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
                        </span>
                        <span class="st-set-row-s">${esc(storageDescText)}</span>
                    </div>
                    <button type="button" class="st-btn st-btn-ghost st-set-clear-cache"${storageUsage.count === 0 ? ' disabled' : ''}>清除缓存</button>
                </div>
                <div class="st-set-row">
                    <div class="st-set-row-info">
                        <span class="st-set-row-t">恢复默认设置</span>
                        <span class="st-set-row-s">将本插件的所有界面设置重置为默认值</span>
                    </div>
                    <button type="button" class="st-btn st-btn-ghost st-set-reset">恢复默认</button>
                </div>
            </div>`;
        bindUpdateCardPrefs(updCard);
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
                    '角色卡游玩时长与聊天字数统计缓存（游玩时长将归零，字数会在重新查看存档时自动统计）',
                    '设置页与书架折叠记忆、阅读提示已读记录与更新检查缓存',
                    '本机界面设置加速缓存',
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
                    '电脑端与手机端阅读页工具栏布局、贴边按钮位置与全部实验性功能开关',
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

    const rerender = (anchorEl = null, anchorSelector = '') => {
        preserveSettingsScroll(host, anchorEl, anchorSelector, () => {
            renderSettingsPage(host, { onSkinChange, onRerender, onClearLocalCache, onOpenModule });
            onRerender?.({ preserveScroll: true });
        });
    };
    if (typeof host._btuUnsubUpdater === 'function') {
        host._btuUnsubUpdater();
        host._btuUnsubUpdater = null;
    }
    host._btuUnsubUpdater = onUpdateStateChange(snap => {
        if (!host.isConnected || !updCard?.isConnected) {
            host._btuUnsubUpdater?.();
            host._btuUnsubUpdater = null;
            return;
        }
        renderUpdateCard(snap);
    });
    const commitSkin = ({ prevNativeTheme = '', anchorEl = null, anchorSelector = '' } = {}) => {
        applySkin({
            syncNative: true,
            prevNativeTheme,
            onThemeReady: () => onSkinChange?.(),
        });
        onSkinChange?.();
        rerender(anchorEl, anchorSelector);
    };

    for (const btn of host.querySelectorAll('[data-fx-level]')) {
        btn.addEventListener('click', () => {
            setPref('fxLevel', btn.dataset.fxLevel);
            refreshSkinTokens(activeSkin.id);
            onSkinChange?.();
            setActiveSegButton(btn, '[data-fx-level]');
        });
    }

    for (const btn of host.querySelectorAll('[data-skin-variant-opt]')) {
        btn.addEventListener('click', () => {
            const val = btn.dataset.skinVariantOpt;
            const sel = `[data-skin-variant-opt="${val}"]`;
            patchSkinOptions(activeSkin.id, { variant: val });
            if (activeSkin.capabilities?.reader && p.skinScope !== 'shell') {
                commitSkin({ anchorEl: btn, anchorSelector: sel });
            } else {
                refreshSkinTokens(activeSkin.id);
                onSkinChange?.();
                rerender(btn, sel);
            }
        });
    }

    for (const btn of host.querySelectorAll('[data-skin-fx-opt]')) {
        btn.addEventListener('click', () => {
            const val = btn.dataset.skinFxOpt;
            patchSkinOptions(activeSkin.id, { fx: val });
            refreshSkinTokens(activeSkin.id);
            onSkinChange?.();
            rerender(btn, `[data-skin-fx-opt="${val}"]`);
        });
    }

    host.querySelector('.st-skin-export-native')?.addEventListener('click', async () => {
        const exportRes = await exportSkinAsNativeTheme({ skinId: activeSkin.id });
        if (exportRes?.ok) {
            globalThis.toastr?.success?.(`已保存独立酒馆主题「${exportRes.name}」`);
        } else {
            globalThis.toastr?.warning?.(exportRes?.reason || '导出酒馆主题失败');
        }
    });

    for (const btn of host.querySelectorAll('[data-skin]')) {
        btn.addEventListener('click', () => {
            const skinId = btn.dataset.skin;
            const targetSkin = getSkinById(skinId, { includeLocked: true });
            if (targetSkin?.locked) {
                globalThis.toastr?.info?.(targetSkin.lockedReason || '该主题尚未完成，敬请期待');
                return;
            }
            setPref('skin', skinId);
            commitSkin({ anchorEl: btn, anchorSelector: `[data-skin="${skinId}"]` });
        });
    }
    for (const btn of host.querySelectorAll('[data-skin-scope]')) {
        btn.addEventListener('click', () => {
            const nextScope = btn.dataset.skinScope;
            setPref('skinScope', nextScope);
            commitSkin({ anchorEl: btn, anchorSelector: `[data-skin-scope="${nextScope}"]` });
        });
    }

    if (hasSkinControls) {
        const flatControls = flattenSkinControls(activeSkin.controls);
        const ctrlByKey = new Map(flatControls.map(c => [c.key, c]));

        for (const grp of host.querySelectorAll('.st-skin-adv-group[data-skin-group-id]')) {
            grp.addEventListener('toggle', () => {
                const gid = grp.dataset.skinGroupId;
                if (!gid) return;
                if (grp.open) openSkinAdvGroups.add(gid);
                else openSkinAdvGroups.delete(gid);
            });
        }

        const syncActiveCardPreview = nextOpts => {
            const pv = resolveSkinPreview(activeSkin, nextOpts);
            const pvEl = host.querySelector(`.st-skin-card[data-skin='${activeSkin.id}'] .st-skin-preview`);
            if (pvEl instanceof HTMLElement) {
                pvEl.style.setProperty('--pv-bg', pv.bg || '#232630');
                pvEl.style.setProperty('--pv-card', pv.card || '#ffffff');
                pvEl.style.setProperty('--pv-accent', pv.accent || '#4e94ff');
            }
        };

        for (const btn of host.querySelectorAll('[data-skin-swatch-key]')) {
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
                onSkinChange?.();
                rerender(btn, `[data-skin-swatch-key="${key}"][data-skin-swatch-id="${itemId}"]`);
            });
        }

        for (const btn of host.querySelectorAll('[data-skin-seg-key]')) {
            btn.addEventListener('click', () => {
                const key = btn.dataset.skinSegKey;
                const val = btn.dataset.skinSegVal;
                const sel = `[data-skin-seg-key="${key}"][data-skin-seg-val="${val}"]`;
                const ctrl = ctrlByKey.get(key);
                const opt = ctrl?.options?.find(o => o.value === val);
                const extra = typeof ctrl?.onChangePatch === 'function' ? ctrl.onChangePatch(val, activeSkinOpts) : null;
                patchSkinOptions(activeSkin.id, { [key]: val, ...(extra || null) });
                if (ctrl?.syncNative && activeSkin.capabilities?.reader) {
                    commitSkin({ anchorEl: btn, anchorSelector: sel });
                } else {
                    refreshSkinTokens(activeSkin.id);
                    onSkinChange?.();
                    if (opt?.openModule && typeof onOpenModule === 'function') {
                        onOpenModule(opt.openModule);
                        return;
                    }
                    rerender(btn, sel);
                }
            });
        }

        for (const input of host.querySelectorAll('.st-skin-color-input')) {
            const key = input.dataset.skinColorKey;
            const ctrl = ctrlByKey.get(key);
            const hexEl = host.querySelector(`[data-skin-color-hex='${key}']`);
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
                syncActiveCardPreview(previewOpts);
                for (const sw of host.querySelectorAll('.st-skin-swatch.is-active')) {
                    if (patch.preset && sw.dataset.skinSwatchId !== patch.preset) {
                        sw.classList.remove('is-active');
                        sw.setAttribute('aria-pressed', 'false');
                    }
                }
            });
            input.addEventListener('change', () => {
                const val = String(input.value || '').toLowerCase();
                patchSkinOptions(activeSkin.id, buildPatch(val));
                refreshSkinTokens(activeSkin.id);
                onSkinChange?.();
                rerender(input, `.st-skin-color-input[data-skin-color-key="${key}"]`);
            });
        }

        for (const range of host.querySelectorAll('.st-skin-range-input')) {
            const key = range.dataset.skinRangeKey;
            const unit = range.dataset.skinRangeUnit || '';
            const valEl = host.querySelector(`[data-skin-range-val='${key}']`);
            range.addEventListener('input', () => {
                const num = Number(range.value);
                if (valEl) valEl.textContent = `${num}${unit}`;
                const previewOpts = resolveSkinOptions(activeSkin, { ...getSkinOptions(activeSkin.id), [key]: num });
                refreshSkinTokens(activeSkin.id, previewOpts);
                syncActiveCardPreview(previewOpts);
            });
            range.addEventListener('change', () => {
                patchSkinOptions(activeSkin.id, { [key]: Number(range.value) });
                refreshSkinTokens(activeSkin.id);
                onSkinChange?.();
            });
        }

        for (const chk of host.querySelectorAll('.st-skin-toggle-input')) {
            chk.addEventListener('change', () => {
                const key = chk.dataset.skinToggleKey;
                patchSkinOptions(activeSkin.id, { [key]: chk.checked });
                refreshSkinTokens(activeSkin.id);
                onSkinChange?.();
            });
        }

        host.querySelector('.st-skin-opts-reset')?.addEventListener('click', ev => {
            const resetBtn = ev.currentTarget;
            resetSkinOptions(activeSkin.id);
            if (activeSkin.capabilities?.reader) {
                commitSkin({ anchorEl: resetBtn?.closest('.st-skin-opts-box') || resetBtn, anchorSelector: '.st-skin-opts-box' });
            } else {
                refreshSkinTokens(activeSkin.id);
                onSkinChange?.();
                rerender(resetBtn?.closest('.st-skin-opts-box') || resetBtn, '.st-skin-opts-box');
            }
        });
    }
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

    const pcIn = host.querySelector('.st-set-width-pc');
    const pcVal = host.querySelector('.st-val-pc');
    pcIn?.addEventListener('input', () => {
        const v = Number(pcIn.value);
        pcVal.textContent = `${v}px`;
        setPref('cardWidthDesktop', v);
    });

    const mobIn = host.querySelector('.st-set-width-mob');
    const mobVal = host.querySelector('.st-val-mob');
    mobIn?.addEventListener('input', () => {
        const v = Number(mobIn.value);
        mobVal.textContent = `${v}px`;
        setPref('cardWidthMobile', v);
    });

    host.querySelector('.st-set-sync-theme-chrome')?.addEventListener('change', e => setPref('syncThemeChrome', e.target.checked));
    host.querySelector('.st-set-badge')?.addEventListener('change', e => setPref('showBadge', e.target.checked));
    host.querySelector('.st-set-time')?.addEventListener('change', e => setPref('showTime', e.target.checked));
    host.querySelector('.st-set-wi-hide-bound')?.addEventListener('change', e => setPref('wiHideBound', e.target.checked));
    host.querySelector('.st-set-wi-group-pos')?.addEventListener('change', e => setPref('wiGroupByPos', e.target.checked));
    host.querySelector('.st-set-wi-expand-default')?.addEventListener('change', e => setPref('wiExpandContentByDefault', e.target.checked));
    host.querySelector('.st-set-manage-floats')?.addEventListener('change', e => setPref('manageFloatingWidgets', e.target.checked));
    host.querySelector('.st-set-exp-batch-importer')?.addEventListener('change', e => setPref('experimentalBatchImporter', e.target.checked));
    host.querySelector('.st-set-exp-fast-blur')?.addEventListener('change', e => {
        setPref('experimentalFastBlur', e.target.checked);
        rerender(e.currentTarget, '.st-set-exp-fast-blur');
    });

    const fbIn = host.querySelector('.st-set-fast-blur-strength');
    const fbVal = host.querySelector('.st-val-fast-blur');
    fbIn?.addEventListener('input', () => {
        const v = normalizeFastBlurRadius(fbIn.value);
        if (fbVal) fbVal.textContent = `${v}px`;
        void syncFastBlurLazy({ enabled: true, radius: v });
    });
    fbIn?.addEventListener('change', () => {
        setPref('fastBlurStrength', normalizeFastBlurRadius(fbIn.value));
    });
}
