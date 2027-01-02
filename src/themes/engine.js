/**
 * 主题生命周期引擎 —— 彻底解耦核心程序与具体皮肤
 *
 * 职责：
 *   1. 读取当前激活皮肤描述符与单皮肤配置（prefs.skinOptions[id]）；
 *   2. 统一通过单一 <style data-st-modern-skin-vars> 注入外壳与原生弹窗的 --sh-* / 皮肤扩展变量，
 *      并自动补齐 38 项酒馆原生 --SmartTheme* / --black* / --grey* / --white* 防漏黑映射；
 *   3. 按需加载/切换/卸载皮肤专属材质样式表（shellCss -> <link data-st-modern-skin-css>），零闲置开销；
 *   4. 规范管理 body[data-sh-skin] / body[data-rd-skin] / body[data-skin-*] 与 body.st-skin-popup 门控；
 *   5. 提供实时局部刷新 refreshSkinTokens()，支持取色器拖动时 <1ms 实时换色；
 *   6. 提供快照安全的 onSkinApplied() 统一订阅入口，收拢外部模块同步；
 *   7. 委托 native-bridge.js 同步具备阅读页能力的内置主题。
 */

import { getPrefs, getSkinOptions } from '../shelf/prefs.js';
import { syncPopupSkinState } from './palette.js';
import { getSkinById, resolveSkinOptions, resolveSkinMeta } from './registry.js';
import { syncNativeBuiltinTheme } from './native-bridge.js';

const MODULE_URL = import.meta.url;
const DIST_MARKER_IDX = MODULE_URL.lastIndexOf('/dist/');
const PLUGIN_ROOT_URL = new URL(DIST_MARKER_IDX >= 0 ? MODULE_URL.slice(0, DIST_MARKER_IDX + 1) : '../', MODULE_URL);
const DIST_ROOT_URL = DIST_MARKER_IDX >= 0 ? new URL('dist/', PLUGIN_ROOT_URL) : PLUGIN_ROOT_URL;
const VARS_STYLE_ID = 'st-modern-skin-vars';

const SHELL_ROOT_SELECTOR = '.st-shell-root';

const POPUP_CONTAINERS =
    ':is(dialog.popup, .popup, #dialogue_popup, #select_chat_popup, #character_popup, #world_popup, #WorldInfo, #completion_prompt_manager_popup, #movingDivs, #logprobsViewer, .select2-container--open, .select2-dropdown, #options, #extensionsMenu, #character_context_menu, #export_format_popup, .list-group, .actionButtonsModal, .autoComplete, .autoComplete-details, #toast-container)';

let cssLoadSeq = 0;
let activeCssSkinId = '';
let activeCssHref = '';
let appliedBodyAttrKeys = new Set();
const skinAppliedListeners = new Set();

const fxRuntime = {
    seq: 0,
    skinId: '',
    keepBehindWorkspace: false,
    keepInReader: false,
    container: null,
    controller: null,
    payload: null,
    paused: true,
    bodyObserver: null,
    visListener: null,
    motionMql: null,
    motionListener: null,
};

function isReducedMotion() {
    try {
        return Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches);
    } catch {
        return false;
    }
}

function isFxInReader() {
    const body = document.body;
    if (!body) return false;
    return (
        !body.classList.contains('st-shelf-open') &&
        fxRuntime.keepInReader &&
        Boolean(fxRuntime.skinId) &&
        body.dataset.rdSkin === fxRuntime.skinId
    );
}

function computeFxPaused() {
    const body = document.body;
    if (!body) return true;
    if (document.hidden) return true;
    const inShelf = body.classList.contains('st-shelf-open');
    const inReader = isFxInReader();
    if (!inShelf && !inReader) return true;
    if (body.classList.contains('st-ws-open') && (!inShelf || !fxRuntime.keepBehindWorkspace)) return true;
    if (body.classList.contains('st-modal-open')) return true;
    if (body.classList.contains('st-vgrid-scrolling')) return true;
    return false;
}

function teardownFxSleepObservers() {
    fxRuntime.bodyObserver?.disconnect();
    fxRuntime.bodyObserver = null;
    if (fxRuntime.visListener) {
        document.removeEventListener('visibilitychange', fxRuntime.visListener);
        fxRuntime.visListener = null;
    }
    if (fxRuntime.motionMql && fxRuntime.motionListener) {
        try {
            fxRuntime.motionMql.removeEventListener?.('change', fxRuntime.motionListener);
        } catch {
            /* 忽略 */
        }
    }
    fxRuntime.motionMql = null;
    fxRuntime.motionListener = null;
}

function syncFxPauseAndMotion() {
    const ctrl = fxRuntime.controller;
    const nextPaused = computeFxPaused();
    const nextReduced = isReducedMotion();
    const nextInReader = isFxInReader();
    const prevReduced = Boolean(fxRuntime.payload?.reducedMotion);
    const prevInReader = Boolean(fxRuntime.payload?.inReader);
    if (fxRuntime.payload && (nextReduced !== prevReduced || nextInReader !== prevInReader)) {
        fxRuntime.payload = { ...fxRuntime.payload, reducedMotion: nextReduced, inReader: nextInReader };
        try {
            ctrl?.update?.(fxRuntime.payload);
        } catch {
            /* 忽略 */
        }
    }
    if (nextPaused !== fxRuntime.paused) {
        fxRuntime.paused = nextPaused;
        try {
            ctrl?.setPaused?.(nextPaused);
        } catch {
            /* 忽略 */
        }
    }
}

function installFxSleepObservers() {
    teardownFxSleepObservers();
    if (document.body && typeof MutationObserver === 'function') {
        fxRuntime.bodyObserver = new MutationObserver(() => syncFxPauseAndMotion());
        fxRuntime.bodyObserver.observe(document.body, {
            attributes: true,
            attributeFilter: ['class', 'data-rd-skin'],
        });
    }
    fxRuntime.visListener = () => syncFxPauseAndMotion();
    document.addEventListener('visibilitychange', fxRuntime.visListener);
    try {
        const mql = window.matchMedia?.('(prefers-reduced-motion: reduce)') ?? null;
        if (mql) {
            fxRuntime.motionMql = mql;
            fxRuntime.motionListener = () => syncFxPauseAndMotion();
            mql.addEventListener?.('change', fxRuntime.motionListener);
        }
    } catch {
        /* 忽略 */
    }
}

export function unmountSkinFx() {
    fxRuntime.seq += 1;
    const ctrl = fxRuntime.controller;
    fxRuntime.controller = null;
    fxRuntime.skinId = '';
    fxRuntime.keepBehindWorkspace = false;
    fxRuntime.keepInReader = false;
    fxRuntime.container = null;
    fxRuntime.payload = null;
    fxRuntime.paused = true;
    teardownFxSleepObservers();
    if (ctrl && typeof ctrl.destroy === 'function') {
        try {
            ctrl.destroy();
        } catch {
            /* 忽略 */
        }
    }
    if (document.body && 'skinFxManaged' in document.body.dataset) {
        delete document.body.dataset.skinFxManaged;
    }
}

/**
 * 同步当前皮肤的声明式/自定义运行时 FX 宿主（如 WebGL2 玻璃画布）。
 * 统一托管休眠门控（离架 / 工作台 / 弹窗 / 滚动 / 隐屏 / fxLevel）。
 */
export function syncSkinFx(overrideSkinId = null, overrideOptions = null) {
    const prefs = getPrefs();
    const skinDesc = getSkinById(overrideSkinId ?? prefs.skin);
    const fxLevel = prefs.fxLevel === 'static' || prefs.fxLevel === 'off' ? prefs.fxLevel : 'dynamic';
    const container = document.querySelector('#st-shelf > .st-shelf-fx');

    if (!skinDesc || typeof skinDesc.mountFx !== 'function' || fxLevel === 'off' || !(container instanceof HTMLElement)) {
        unmountSkinFx();
        return;
    }

    const rawOpts = overrideOptions ?? getSkinOptions(skinDesc.id);
    const meta = resolveSkinMeta(skinDesc, rawOpts);
    const nextKeepWs = Boolean(skinDesc.keepFxBehindWorkspace);
    const nextKeepReader = Boolean(skinDesc.keepFxInReader);
    const body = document.body;
    const nextInReader = Boolean(
        body && !body.classList.contains('st-shelf-open') && nextKeepReader && body.dataset.rdSkin === skinDesc.id,
    );
    const payload = {
        skinId: skinDesc.id,
        options: meta.options,
        variant: meta.variant,
        fxLevel,
        reducedMotion: isReducedMotion(),
        inReader: nextInReader,
    };

    if (body && body.dataset.skinFxManaged !== '1') {
        body.dataset.skinFxManaged = '1';
    }

    if (fxRuntime.skinId === skinDesc.id && fxRuntime.container === container) {
        fxRuntime.keepBehindWorkspace = nextKeepWs;
        fxRuntime.keepInReader = nextKeepReader;
        const latestPaused = computeFxPaused();
        fxRuntime.payload = payload;
        fxRuntime.paused = latestPaused;
        if (fxRuntime.controller) {
            try {
                fxRuntime.controller.update?.(payload);
                fxRuntime.controller.setPaused?.(latestPaused);
            } catch {
                /* 忽略 */
            }
        }
        return;
    }

    unmountSkinFx();
    const seq = ++fxRuntime.seq;
    fxRuntime.skinId = skinDesc.id;
    fxRuntime.keepBehindWorkspace = nextKeepWs;
    fxRuntime.keepInReader = nextKeepReader;
    fxRuntime.container = container;
    fxRuntime.payload = payload;
    fxRuntime.paused = computeFxPaused();
    if (document.body) {
        document.body.dataset.skinFxManaged = '1';
    }
    installFxSleepObservers();

    const api = {
        getState: () => fxRuntime.payload || payload,
        isPaused: () => computeFxPaused(),
    };

    Promise.resolve()
        .then(() => skinDesc.mountFx(container, api))
        .then(ctrl => {
            if (seq !== fxRuntime.seq || !container.isConnected) {
                try {
                    ctrl?.destroy?.();
                } catch {
                    /* 忽略 */
                }
                return;
            }
            fxRuntime.controller = ctrl || null;
            const latestPaused = computeFxPaused();
            fxRuntime.paused = latestPaused;
            if (ctrl) {
                try {
                    ctrl.update?.(fxRuntime.payload || payload);
                    ctrl.setPaused?.(latestPaused);
                } catch {
                    /* 忽略 */
                }
            }
        })
        .catch(err => {
            if (seq !== fxRuntime.seq) return;
            console.warn('[BetterTavern UI] 皮肤特效挂载失败，已降级为静态外观:', err);
            if (document.body && 'skinFxManaged' in document.body.dataset) {
                delete document.body.dataset.skinFxManaged;
            }
        });
}

function notifySkinApplied(detail) {
    for (const fn of [...skinAppliedListeners]) {
        try {
            fn(detail);
        } catch {
            /* 忽略 */
        }
    }
}

/**
 * 订阅皮肤应用/令牌提交事件（采用快照遍历保证重入安全）。
 * detail: { phase: 'sync' | 'ready' | 'tokens', skinId: string, scope: 'all' | 'shell' }
 */
export function onSkinApplied(fn) {
    if (typeof fn !== 'function') return () => {};
    skinAppliedListeners.add(fn);
    return () => skinAppliedListeners.delete(fn);
}

function buildNativeCompatVars(tone, vars, overrides = {}) {
    const isLight = tone === 'light';
    const fg = vars['--sh-fg'] || (isLight ? '#181c24' : '#ececf2');
    const fg2 = vars['--sh-fg2'] || (isLight ? '#525a68' : 'rgba(236, 236, 242, 0.72)');
    const accent = vars['--sh-accent'] || (isLight ? '#0066cc' : '#4e94ff');
    const accentFg = vars['--sh-accent-fg'] || accent;
    const primaryFg = vars['--sh-primary-fg'] || '#ffffff';
    const lineStrong = vars['--sh-line-strong'] || (isLight ? '#cdd3df' : 'rgba(255, 255, 255, 0.16)');
    const bgSolid = vars['--sh-bg-solid'] || (isLight ? '#f7f8fa' : '#1f2027');
    const bgSide = vars['--sh-bg-side'] || bgSolid;
    const bgMain = vars['--sh-bg-main'] || bgSolid;
    const bgCard = vars['--sh-bg-card'] || bgSolid;
    const bgCardHover = vars['--sh-bg-card-hover'] || bgCard;
    const bgInput = vars['--sh-bg-input'] || bgSide;
    const hover = vars['--sh-hover'] || (isLight ? 'rgba(15, 23, 42, 0.05)' : 'rgba(255, 255, 255, 0.07)');

    const base = isLight
        ? {
              '--sh-scroll-thumb': '#7d7e87',
              '--sh-scroll-thumb-hover': '#676872',
              '--SmartThemeBodyColor': fg,
              '--SmartThemeEmColor': fg2,
              '--SmartThemeUnderlineColor': accent,
              '--SmartThemeQuoteColor': accentFg,
              '--SmartThemeBorderColor': lineStrong,
              '--SmartThemeBlurTintColor': bgCard,
              '--SmartThemeChatTintColor': bgSide,
              '--SmartThemeUserMesBlurTintColor': bgInput,
              '--SmartThemeBotMesBlurTintColor': bgCard,
              '--SmartThemeShadowColor': 'transparent',
              '--SmartThemeCheckboxTickColor': primaryFg,
              '--active': accent,
              '--black30a': 'rgba(15, 23, 42, 0.045)',
              '--black50a': 'rgba(15, 23, 42, 0.075)',
              '--black70a': 'rgba(15, 23, 42, 0.12)',
              '--black90a': 'rgba(15, 23, 42, 0.18)',
              '--grey10': '#e5e8ef',
              '--grey30': '#d0d5e0',
              '--grey30a': 'rgba(15, 23, 42, 0.08)',
              '--grey50': '#9aa3b2',
              '--grey70': '#6b7280',
              '--grey7070a': 'rgba(15, 23, 42, 0.14)',
              '--greyCAIbg': bgInput,
              '--white20a': 'rgba(15, 23, 42, 0.05)',
              '--white30a': 'rgba(15, 23, 42, 0.09)',
              '--white50a': 'rgba(15, 23, 42, 0.48)',
              '--white70a': 'rgba(15, 23, 42, 0.72)',
              '--white100': fg,
              '--main-text-color': fg,
              '--italics-text-color': fg2,
              '--quote-text-color': accentFg,
              '--code-bg-color': bgInput,
              '--code-text-shadow': 'transparent',
              '--chat-tint-color': bgMain,
              '--blur-tint-color': bgSide,
              '--border-color': lineStrong,
              '--button-hover-bg': hover,
              '--button-hover-border': accent,
              '--extensions_settings-box-shadow': 'transparent',
          }
        : {
              '--sh-scroll-thumb': '#7d7e87',
              '--sh-scroll-thumb-hover': '#93949f',
              '--SmartThemeBodyColor': fg,
              '--SmartThemeEmColor': accent,
              '--SmartThemeUnderlineColor': accentFg,
              '--SmartThemeQuoteColor': accent,
              '--SmartThemeBorderColor': lineStrong,
              '--SmartThemeBlurTintColor': bgCard,
              '--SmartThemeChatTintColor': bgSolid,
              '--SmartThemeUserMesBlurTintColor': bgCard,
              '--SmartThemeBotMesBlurTintColor': bgMain,
              '--SmartThemeShadowColor': 'transparent',
              '--SmartThemeCheckboxTickColor': primaryFg,
              '--active': accent,
              '--black30a': 'rgba(0, 0, 0, 0.24)',
              '--black50a': 'rgba(0, 0, 0, 0.42)',
              '--black70a': 'rgba(0, 0, 0, 0.62)',
              '--black90a': 'rgba(0, 0, 0, 0.8)',
              '--grey10': '#2b313a',
              '--grey30': '#3d4551',
              '--grey30a': 'rgba(220, 226, 238, 0.1)',
              '--grey50': '#6e7580',
              '--grey70': '#9da3ac',
              '--grey7070a': 'rgba(220, 226, 238, 0.16)',
              '--greyCAIbg': bgSide,
              '--white20a': 'rgba(220, 226, 238, 0.08)',
              '--white30a': 'rgba(220, 226, 238, 0.14)',
              '--white50a': 'rgba(220, 226, 238, 0.5)',
              '--white70a': 'rgba(220, 226, 238, 0.74)',
              '--white100': fg,
              '--main-text-color': fg,
              '--italics-text-color': accent,
              '--quote-text-color': accent,
              '--code-bg-color': bgInput,
              '--code-text-shadow': 'transparent',
              '--chat-tint-color': bgSolid,
              '--blur-tint-color': bgCard,
              '--border-color': lineStrong,
              '--button-hover-bg': bgCardHover,
              '--button-hover-border': accent,
              '--extensions_settings-box-shadow': 'transparent',
          };

    return { ...base, ...(overrides && typeof overrides === 'object' ? overrides : null) };
}

function ensureVarsStyleEl() {
    let el = document.getElementById(VARS_STYLE_ID);
    if (el instanceof HTMLStyleElement) return el;
    el = document.createElement('style');
    el.id = VARS_STYLE_ID;
    el.dataset.stModernSkinVars = '1';
    // 插入到最后一份核心样式表之后、专属皮肤材质样式表之前，确保级联顺序稳定
    const skinLink = document.head.querySelector('link[data-st-modern-skin-css]');
    if (skinLink) {
        document.head.insertBefore(el, skinLink);
    } else {
        document.head.appendChild(el);
    }
    return el;
}

function buildShelfLayoutVars(shelfLayout) {
    if (!shelfLayout || typeof shelfLayout !== 'object') return {};
    const out = {};
    if (shelfLayout.aspectRatio) out['--st-card-aspect'] = String(shelfLayout.aspectRatio);
    if (shelfLayout.radiusCard) out['--st-r-card'] = String(shelfLayout.radiusCard);
    if (shelfLayout.cardGap) out['--st-card-gap'] = String(shelfLayout.cardGap);
    if (shelfLayout.cardBorder) out['--st-card-border'] = String(shelfLayout.cardBorder);
    if (shelfLayout.cardShadow) out['--st-card-shadow'] = String(shelfLayout.cardShadow);
    return out;
}

function writeSkinVarRule(skinId, resolved, meta = null) {
    if (!skinId || !resolved?.vars) {
        document.getElementById(VARS_STYLE_ID)?.remove();
        return;
    }
    const tone = resolved.tone === 'light' ? 'light' : 'dark';
    const mergedVars = {
        ...(resolved.vars || {}),
        ...(meta?.variant?.vars || {}),
        ...buildShelfLayoutVars(meta?.shelfLayout),
    };
    const surfaceDefaults = {
        '--sh-bg-bar-float': mergedVars['--sh-bg-rail'] || mergedVars['--sh-bg-card'] || mergedVars['--sh-bg-solid'],
        '--sh-bg-drawer': mergedVars['--sh-bg-side'] || mergedVars['--sh-bg-solid'],
        '--sh-bg-popover': mergedVars['--sh-bg-card'] || mergedVars['--sh-bg-solid'],
        '--sh-bg-modal': mergedVars['--sh-bg-main'] || mergedVars['--sh-bg-solid'],
        '--sh-bar-blur': 'none',
    };
    const allVars = {
        ...surfaceDefaults,
        ...mergedVars,
        ...buildNativeCompatVars(tone, mergedVars, resolved.nativeOverrides),
    };
    const decls = [`    color-scheme: ${tone};`];
    for (const [key, val] of Object.entries(allVars)) {
        if (!key.startsWith('--') || val === undefined || val === null || val === '') continue;
        decls.push(`    ${key}: ${val};`);
    }
    const blocks = [
        [
            `body.st-modern[data-sh-skin='${skinId}'] ${SHELL_ROOT_SELECTOR},`,
            `body.st-modern[data-popup-skin='${skinId}'] ${POPUP_CONTAINERS} {`,
            ...decls,
            '}',
        ].join('\n'),
    ];

    if (resolved.readerVars && typeof resolved.readerVars === 'object') {
        const rdDecls = [];
        for (const [key, val] of Object.entries(resolved.readerVars)) {
            if (!key.startsWith('--') || val === undefined || val === null || val === '') continue;
            rdDecls.push(`    ${key}: ${val};`);
        }
        if (rdDecls.length > 0) {
            blocks.push([`body.st-modern[data-rd-skin='${skinId}'] {`, ...rdDecls, '}'].join('\n'));
        }
    }

    const css = blocks.join('\n\n');

    const el = ensureVarsStyleEl();
    if (el.textContent !== css) {
        el.textContent = css;
    }
}

function clearCustomBodyAttrs() {
    const body = document.body;
    if (!body) return;
    for (const attr of appliedBodyAttrKeys) {
        body.removeAttribute(attr);
    }
    appliedBodyAttrKeys.clear();
}

function syncCustomBodyAttrs(skinDesc, options, meta = null) {
    const body = document.body;
    if (!body) return;
    const resolvedMeta = meta || resolveSkinMeta(skinDesc, options);
    const fxLevel = getPrefs().fxLevel || 'dynamic';
    const nextAttrs = new Map();
    if (resolvedMeta.variant?.id) nextAttrs.set('data-skin-variant', resolvedMeta.variant.id);
    if (resolvedMeta.surfaceStyle && resolvedMeta.surfaceStyle !== 'default') {
        nextAttrs.set('data-skin-surface', resolvedMeta.surfaceStyle);
    }
    if (resolvedMeta.iconSet && resolvedMeta.iconSet !== 'default') {
        nextAttrs.set('data-skin-icon-set', resolvedMeta.iconSet);
    }
    nextAttrs.set('data-fx-level', fxLevel);
    if (fxLevel !== 'off' && resolvedMeta.fxPreset && resolvedMeta.fxPreset !== 'none') {
        nextAttrs.set('data-skin-fx', resolvedMeta.fxPreset);
    }

    const attrSources = [
        resolvedMeta.variant?.bodyAttrs,
        typeof skinDesc?.getBodyAttrs === 'function' ? skinDesc.getBodyAttrs(resolvedMeta.options, resolvedMeta.variant) : null,
    ];
    for (const raw of attrSources) {
        if (!raw || typeof raw !== 'object') continue;
        for (const [k, v] of Object.entries(raw)) {
            if (!k || v === undefined || v === null || v === '') continue;
            const attrName = k.startsWith('data-') ? k : `data-skin-${k}`;
            nextAttrs.set(attrName, String(v));
        }
    }
    for (const oldAttr of [...appliedBodyAttrKeys]) {
        if (!nextAttrs.has(oldAttr)) {
            body.removeAttribute(oldAttr);
            appliedBodyAttrKeys.delete(oldAttr);
        }
    }
    for (const [attr, val] of nextAttrs) {
        if (body.getAttribute(attr) !== val) {
            body.setAttribute(attr, val);
        }
        appliedBodyAttrKeys.add(attr);
    }
}

function removeSkinStylesheets(exceptLink = null) {
    for (const link of document.head.querySelectorAll('link[data-st-modern-skin-css], link[data-st-modern-theme]')) {
        if (link === exceptLink) continue;
        link.remove();
    }
}

function syncSkinStylesheet(skinDesc, { forceReload = false, cacheBust = '' } = {}) {
    const seq = ++cssLoadSeq;
    const relPath = skinDesc?.capabilities?.shell && skinDesc.shellCss ? String(skinDesc.shellCss) : '';

    if (!relPath) {
        activeCssSkinId = '';
        activeCssHref = '';
        removeSkinStylesheets();
        return Promise.resolve();
    }

    const baseHref = new URL(relPath, DIST_ROOT_URL).href;
    const existing = document.head.querySelector(`link[data-st-modern-skin-css='${skinDesc.id}']`);
    if (!forceReload && existing && activeCssSkinId === skinDesc.id && activeCssHref === baseHref) {
        removeSkinStylesheets(existing);
        return Promise.resolve();
    }

    const bust = cacheBust || Date.now().toString(36);
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.dataset.stModernSkinCss = skinDesc.id;
    link.href = `${baseHref}?b=${encodeURIComponent(bust)}`;

    return new Promise(resolve => {
        const finalize = ok => {
            if (seq !== cssLoadSeq) {
                link.remove();
                resolve();
                return;
            }
            if (ok) {
                activeCssSkinId = skinDesc.id;
                activeCssHref = baseHref;
                removeSkinStylesheets(link);
            }
            resolve();
        };
        link.onload = () => finalize(true);
        link.onerror = () => {
            console.warn('[BetterTavern UI] 皮肤样式表加载失败:', relPath);
            finalize(false);
        };
        document.head.appendChild(link);
    });
}

/**
 * 同步计算首帧遮罩底色（由 index.js mountBootVeil 调用，不再硬编码任何皮肤名）。
 */
export function getBootVeilBg(prefs = getPrefs()) {
    try {
        const skinDesc = getSkinById(prefs?.skin);
        if (skinDesc?.capabilities?.shell && typeof skinDesc.getBootBg === 'function') {
            const meta = resolveSkinMeta(skinDesc, prefs?.skinOptions?.[skinDesc.id]);
            const bg = skinDesc.getBootBg(meta.options, meta.variant);
            if (bg) return bg;
        }
        const bodyBg = getComputedStyle(document.body).backgroundColor;
        if (bodyBg && bodyBg !== 'rgba(0, 0, 0, 0)' && bodyBg !== 'transparent') return bodyBg;
    } catch {
        /* 忽略 */
    }
    return '#1e1f22';
}

/**
 * 卸载全部皮肤注入样式与状态属性（用于 onDisable / reloadStyles，确保 100% 还原原生酒馆）。
 */
export function unmountSkin() {
    unmountSkinFx();
    cssLoadSeq += 1;
    activeCssSkinId = '';
    activeCssHref = '';
    document.getElementById(VARS_STYLE_ID)?.remove();
    removeSkinStylesheets();
    clearCustomBodyAttrs();
    if (document.body) {
        delete document.body.dataset.shSkin;
        delete document.body.dataset.rdSkin;
        delete document.body.dataset.popupSkin;
        document.body.classList.remove('st-skin-popup');
    }
}

/**
 * 极速局部刷新当前皮肤动态变量与属性（拖动取色器/滑块时调用，零样式表重载、零闪屏）。
 * 当 overrideOptions 为空（已提交配置）且非静默模式时，同步通知 onSkinApplied 订阅方。
 */
export function refreshSkinTokens(skinId = getPrefs().skin, overrideOptions = null, { silent = false } = {}) {
    const skinDesc = getSkinById(skinId);
    const rawOpts = overrideOptions ?? (skinDesc ? getSkinOptions(skinDesc.id) : {});
    const meta = resolveSkinMeta(skinDesc, rawOpts);
    if (!skinDesc?.capabilities?.shell) {
        writeSkinVarRule(null, null);
        syncCustomBodyAttrs(skinDesc, meta.options, meta);
        return;
    }
    const resolved =
        typeof skinDesc.resolveTokens === 'function' ? skinDesc.resolveTokens(meta.options, meta.variant) : null;
    writeSkinVarRule(skinDesc.id, resolved, meta);
    syncCustomBodyAttrs(skinDesc, meta.options, meta);
    syncSkinFx(skinDesc.id, meta.options);
    if (!silent && overrideOptions === null) {
        const scope = getPrefs().skinScope === 'shell' ? 'shell' : 'all';
        notifySkinApplied({ phase: 'tokens', skinId: skinDesc.id, variantId: meta.variant?.id || '', scope });
    }
}

/**
 * 应用当前偏好中的皮肤（同步更新变量与属性，异步等待专属材质 CSS 与可选原生主题同步）。
 */
export function applySkin({
    onThemeReady,
    syncNative = false,
    forceReloadCss = false,
    cacheBust = '',
    prevNativeTheme = '',
} = {}) {
    const prefs = getPrefs();
    const skinDesc = getSkinById(prefs.skin);
    const scope = prefs.skinScope === 'shell' ? 'shell' : 'all';
    const hasShell = Boolean(skinDesc?.capabilities?.shell);
    const hasReader = Boolean(skinDesc?.capabilities?.reader);

    const shSkin = hasShell ? skinDesc.id : '';
    const rdSkin = hasReader && scope === 'all' ? skinDesc.id : '';

    if (document.body) {
        if (shSkin) {
            if (document.body.dataset.shSkin !== shSkin) document.body.dataset.shSkin = shSkin;
        } else if ('shSkin' in document.body.dataset) {
            delete document.body.dataset.shSkin;
        }

        if (rdSkin) {
            if (document.body.dataset.rdSkin !== rdSkin) document.body.dataset.rdSkin = rdSkin;
        } else if ('rdSkin' in document.body.dataset) {
            delete document.body.dataset.rdSkin;
        }
    }

    const meta = resolveSkinMeta(skinDesc, getSkinOptions(skinDesc.id));
    if (hasShell) {
        const resolved =
            typeof skinDesc.resolveTokens === 'function' ? skinDesc.resolveTokens(meta.options, meta.variant) : null;
        writeSkinVarRule(skinDesc.id, resolved, meta);
        syncCustomBodyAttrs(skinDesc, meta.options, meta);
    } else {
        writeSkinVarRule('', null);
        syncCustomBodyAttrs(skinDesc, meta.options, meta);
    }

    syncPopupSkinState();
    syncSkinFx(skinDesc.id, meta.options);
    notifySkinApplied({ phase: 'sync', skinId: skinDesc.id, variantId: meta.variant?.id || '', scope, nativeSwitched: false });

    const cssReady = syncSkinStylesheet(skinDesc, { forceReload: forceReloadCss, cacheBust });
    const nativeReady = syncNative
        ? syncNativeBuiltinTheme({ skin: skinDesc.id, skinScope: scope, userAction: true, prevNativeTheme }).catch(() => ({
              switched: false,
              targetName: '',
          }))
        : Promise.resolve({ switched: false, targetName: '' });

    return Promise.all([cssReady.catch(() => {}), nativeReady]).then(([, nativeRes]) => {
        const nativeSwitched = Boolean(nativeRes?.switched);
        notifySkinApplied({ phase: 'ready', skinId: skinDesc.id, scope, nativeSwitched });
        onThemeReady?.();
    });
}
