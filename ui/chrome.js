/**
 * 双层页面外壳（Chrome v0.2）
 *
 * 第一层 · 首页（body.st-shelf-open）：
 *   - 桌面端：最左侧主导航栏 #st-rail（顶部「角色卡」 + 酒馆功能模块 + 底部「TT / 插件菜单 / 设置」）
 *   - 手机端（<= 768px）：底部固定导航栏
 *       * 原顶栏全部酒馆功能模块与第三方顶栏插件整合为单个「酒馆」按钮，
 *         点击向上弹出铺满宽度的横向列表弹窗（不施加 contain/transform/filter，完整兼容第三方原生抽屉）；
 *       * 右侧按需展示合并后的「TT 按钮」「插件菜单按钮」与「设置」，点击弹出纵向带图标与标题的菜单面板。
 *
 * 第二层 · 阅读页（次页，无 st-shelf-open）：
 *   - 完全保留酒馆原生输入框左下角 #options_button / #extensionsMenuButton 与两侧磁吸工具条，零改动。
 */

import {
    BUILTIN_DRAWER_IDS,
    FAVORITES_MODULE_ID,
    openWorkspace,
    closeWorkspace,
    getActiveWorkspaceModule,
    isWorkspaceOpen,
    getFavoritesCount,
    onFavoritesChange,
} from './workspace.js';
import { esc, isTauriTavern, isDomNode, isDomElement, isHtmlElement } from '../shelf/util.js';
import { applyThemePalette, scheduleThemePalette } from '../themes/palette.js';
import { getPrefs, onPrefsChange } from '../shelf/prefs.js';
import { solveMobileReaderLayout, solveDesktopReaderLayout } from './reader-layout.js';
import {
    mountFloatingManager,
    unmountFloatingManager,
    refreshFloatingWidgets,
    setFloatingManagerEnabled,
} from './floats.js';

const MOB_HINT_KEY = 'better-tavern-ui:mob-read-hint:v2';
const LEGACY_MOB_HINT_KEY = 'st-modern-ui:mob-read-hint:v2';
const PC_HINT_KEY = 'better-tavern-ui:pc-read-hint:v1';
const RAIL_MENU_ID = 'st-rail-menu';

const CORE_DRAWER_LABELS = {
    'ai-config-button': '预设',
    'sys-settings-button': 'API',
    'advanced-formatting-button': '格式化',
    'WI-SP-button': '世界书',
    'user-settings-button': '用户设置',
    'backgrounds-button': '背景',
    'extensions-settings-button': '扩展',
    'persona-management-button': '人设',
    rightNavHolder: '角色管理',
};

const CORE_DRAWER_FULL_LABELS = {
    'ai-config-button': 'AI 响应配置',
    'sys-settings-button': 'API 连接',
    'advanced-formatting-button': 'AI 回复格式化',
    'WI-SP-button': '世界书',
    'user-settings-button': '用户设置',
    'backgrounds-button': '背景图片',
    'extensions-settings-button': '扩展程序',
    'persona-management-button': '用户设定',
    rightNavHolder: '角色管理',
};

const OWN_OVERLAY_IDS = new Set([
    'st-rail',
    'st-rail-menu',
    'st-shelf',
    'st-workspace',
    'st-detail',
    'st-timeline-modal',
    'st-read-left',
    'st-read-right',
    'st-read-hint',
    'st-import-modal',
    'st-drop-veil',
    'st-update-modal',
    'st-tag-manager',
    'st-batch-tag-modal',
    'st-batch-del-modal',
    'st-batch-lore-modal',
    'st-wi-group-modal',
    'st-wi-transfer-modal',
    'st-wi-apply-order-modal',
    'st-wi-del-modal',
    'st-settings-confirm-modal',
    'st-fast-blur-layer',
]);

const NATIVE_CORE_IDS = new Set([
    'bg1',
    'bg2',
    'bg_custom',
    'bgtest',
    'top-bar',
    'top-settings-holder',
    'sheld',
    'chat',
    'form_sheld',
    'send_form',
    'leftSendForm',
    'rightSendForm',
    'movingDivs',
    'expression-wrapper',
    'visual-novel-wrapper',
    'toast-container',
    'preloader',
    'curtain',
    'loading_overlay',
    'drag_drop_overlay',
    'options',
    'extensionsMenu',
    'character_context_menu',
    'shadow_popup',
    'dialogue_popup',
    'shadow_select_chat_popup',
    'select_chat_popup',
    'shadow_character_popup',
    'character_popup',
    'export_format_popup',
    'rawPromptPopup',
    'logprobsViewer',
    'completion_prompt_manager_popup',
]);

const NON_VISUAL_TAGS = new Set(['SCRIPT', 'STYLE', 'LINK', 'META', 'TEMPLATE', 'AUDIO', 'VIDEO', 'NOSCRIPT', 'SVG']);
const overlayRestoreObservers = new WeakMap();

/** 酒馆原生 #options 对话控制项（仅用于聊天会话中，不收进首页「社区扩展」按钮） */
const NATIVE_OPTIONS_IDS = new Set([
    'option_close_chat',
    'option_settings',
    'option_toggle_fullscreen',
    'option_toggle_AN',
    'option_toggle_CFG',
    'option_toggle_logprobs',
    'option_back_to_main',
    'option_new_bookmark',
    'option_convert_to_group',
    'option_start_new_chat',
    'option_select_chat',
    'option_delete_mes',
    'option_regenerate',
    'option_impersonate',
    'option_continue',
]);

/** 酒馆 / TauriTavern 随包内置的 #extensionsMenu 聊天工具容器（整组屏蔽，含其内部所有原生按钮） */
const NATIVE_BUILTIN_WAND_CONTAINER_IDS = new Set([
    'data_bank_wand_container',
    'attach_file_wand_container',
    'sd_wand_container',
    'caption_wand_container',
    'gallery_wand_container',
    'tts_wand_container',
    'token_counter_wand_container',
    'translate_wand_container',
]);

/** 酒馆 / TauriTavern wandMenu.html 全部官方预留槽位容器 ID（容器自身永不作为菜单项） */
const NATIVE_WAND_SLOT_IDS = new Set([
    ...NATIVE_BUILTIN_WAND_CONTAINER_IDS,
    'screen_share_wand_container',
    'prompt_inspector_wand_container',
    'emulatorjs_wand_container',
    'notebook_wand_container',
    'chess_wand_container',
    'dice_wand_container',
    'objective_wand_container',
]);

/** 酒馆 / TauriTavern 内置 #extensionsMenu 聊天工具按钮 ID（兜底直挂 #extensionsMenu 场景） */
const NATIVE_WAND_IDS = new Set([
    ...NATIVE_WAND_SLOT_IDS,
    'attachFile',
    'manageAttachments',
    'send_picture',
    'show_gallery_wand_button',
    'show_gallery',
    'sd_gen',
    'token_counter',
    'translate_chat',
    'translate_input_message',
    'ttsExtensionMenuItem',
    'tts_media_control',
    'ttsExtensionNarrateAll',
]);

const NATIVE_BUILTIN_WAND_CONTAINER_SELECTOR = [...NATIVE_BUILTIN_WAND_CONTAINER_IDS].map(id => `#${id}`).join(', ');
const INTERACTIVE_MENU_SELECTOR = '.list-group-item, a, button, [role="button"]';
const NON_ITEM_TAGS = new Set([...NON_VISUAL_TAGS, 'HR', 'BR', 'INPUT', 'FORM']);

/** TauriTavern 全部内置快捷工具定义（优先代理触发原菜单 DOM 节点，若未勾选到魔棒菜单则直调对应模块） */
const TT_BUILTIN_ACTIONS = [
    {
        id: 'tauritavern_shortcut_settings',
        label: 'TauriTavern 设置',
        icon: 'fa-solid fa-gear',
        fallback: () => openTauriTavernSettingsFromRail(),
    },
    {
        id: 'tauritavern_shortcut_sync',
        label: '同步面板',
        icon: 'fa-solid fa-rotate',
        available: () => globalThis.__TAURITAVERN__?.iosPolicy?.sync?.lan !== false,
        fallback: async () => {
            const [{ runOrPopup }, { openSyncPopup }] = await Promise.all([
                import('/scripts/tauri/setting/setting-panel/popup-utils.js'),
                import('/scripts/tauri/setting/setting-panel/sync-popup.js'),
            ]);
            runOrPopup(() => openSyncPopup());
        },
    },
    {
        id: 'tauritavern_shortcut_frontend-logs',
        label: '前端日志',
        icon: 'fa-solid fa-terminal',
        fallback: async () => {
            const [{ runOrPopup }, { openFrontendLogsPanel }] = await Promise.all([
                import('/scripts/tauri/setting/setting-panel/popup-utils.js'),
                import('/scripts/tauri/setting/dev-logs.js'),
            ]);
            runOrPopup(() => openFrontendLogsPanel());
        },
    },
    {
        id: 'tauritavern_shortcut_backend-logs',
        label: '后端日志',
        icon: 'fa-solid fa-server',
        fallback: async () => {
            const [{ runOrPopup }, { openBackendLogsPanel }] = await Promise.all([
                import('/scripts/tauri/setting/setting-panel/popup-utils.js'),
                import('/scripts/tauri/setting/dev-logs.js'),
            ]);
            runOrPopup(() => openBackendLogsPanel());
        },
    },
    {
        id: 'tauritavern_shortcut_llm-api-logs',
        label: '请求查看器',
        icon: 'fa-solid fa-file-lines',
        fallback: async () => {
            const [{ runOrPopup }, { openRequestInspector }] = await Promise.all([
                import('/scripts/tauri/setting/setting-panel/popup-utils.js'),
                import('/scripts/tauri/setting/request-inspector.js'),
            ]);
            runOrPopup(() => openRequestInspector({ select: 'latest' }));
        },
    },
    {
        id: 'tauritavern_shortcut_reload-frontend',
        label: '刷新页面',
        icon: 'fa-solid fa-arrows-rotate',
        fallback: async () => {
            window.location.reload();
        },
    },
];

let rail = null;
let railDrawers = null;
let railFavBtn = null;
let railShelfBtn = null;
let railMobHubBtn = null;
let railTtBtn = null;
let railExtMenuBtn = null;
let railSettingsBtn = null;
let railPopupMenu = null;
let unsubFavs = null;
let activeRailMenu = null; // 'tt' | 'community' | null
let railMenuItems = []; // 当前弹出纵向菜单的条目列表
let ttSettingsOpening = false;
let ttSettingsReparkTimer = 0;
let ttSettingsWokeSlotId = '';

let readLeft = null;
let readRight = null;
let readRightDrawers = null;
let readFavBtn = null;
let readSettingsBtn = null;
let readHint = null;

let holderHomeParent = null;
let holderNextSibling = null;
let sheldResizeObserver = null;
let formResizeObserver = null;
let inputMenuObserver = null;
let observedInputMenus = new Set();
let inputMenuRetryTimers = [];
let inputMenuSyncRaf = 0;
let holderLabelObserver = null;
let themeHeadObserver = null;
let customStyleObserver = null;
let themeAttrObserver = null;
let observedCustomStyleEl = null;
let themeSyncRaf = 0;
let lastBodyThemeSig = '';
let unsubPrefs = null;
let rafId = 0;

let edgeMode = false;
let edgeCollapsed = false; // 窄屏/手机端左右两栏唯一同步收起态
let justEnteredRead = false;
let lastAnchorSnap = {
    leftX: null,
    rightX: null,
    compact: null,
    vw: null,
    vh: null,
    formTop: null,
    sheldL: null,
    sheldR: null,
    sig: '',
};
let lastMobLayout = null;
let idleFadeTimer = 0;
let hintAutoTimer = 0;
let activeHintMode = null; // 'mob' | 'pc' | null
let suppressDoubleTapUntil = 0;
const doubleTapState = {
    count: 0,
    lastUpTs: 0,
    lastX: 0,
    lastY: 0,
    downX: 0,
    downY: 0,
    downTime: 0,
    validDown: false,
};

function log(...args) {
    console.log('%c[BetterTavern UI / Chrome]', 'color:#4f8cff', ...args);
}

/* ------------------------------------------------------------------ */
/* 社区主题顶/边栏涂装同步 + 通用图标健康审计与自愈引擎（零主题特判）      */
/*   - 几何与位置始终由 5-ID 规则锁定，防止被任何社区顶/底栏主题挤塌或拽走 */
/*   - 涂装（背景/渐变/边框/磨砂）从 #top-settings-holder / ::before / #top-bar 采样，
 *     统一同步至 #st-rail::before 与阅读页控件令牌，并根据亮度自动保证文字对比度 */
/*   - 图标放行社区主题的远程图床 / SVG data URI / mask / FA 配色与动效，
 *     自动自愈：空 content 漏配图、远程图床断图、仿 DS 透明隐身、0×0 宽高塌陷 */
/* ------------------------------------------------------------------ */

const FA_STYLE_CLASSES = new Set(['fa', 'fas', 'far', 'fab', 'fal', 'fat', 'fad', 'fa-solid', 'fa-regular', 'fa-brands', 'fa-light', 'fa-thin', 'fa-duotone']);
const FA_MODIFIER_CLASSES = new Set([
    'fa-fw',
    'fa-ul',
    'fa-li',
    'fa-border',
    'fa-pull-left',
    'fa-pull-right',
    'fa-spin',
    'fa-spin-reverse',
    'fa-spin-pulse',
    'fa-pulse',
    'fa-beat',
    'fa-beat-fade',
    'fa-bounce',
    'fa-fade',
    'fa-flip',
    'fa-shake',
    'fa-inverse',
    'fa-stack',
    'fa-stack-1x',
    'fa-stack-2x',
    'fa-sr-only',
    'fa-swap-opacity',
    'fa-2xs',
    'fa-xs',
    'fa-sm',
    'fa-lg',
    'fa-xl',
    'fa-2xl',
    'fa-1x',
    'fa-2x',
    'fa-3x',
    'fa-4x',
    'fa-5x',
    'fa-6x',
    'fa-7x',
    'fa-8x',
    'fa-9x',
    'fa-10x',
    'fa-rotate-90',
    'fa-rotate-180',
    'fa-rotate-270',
    'fa-rotate-by',
    'fa-flip-horizontal',
    'fa-flip-vertical',
    'fa-flip-both',
]);

const faGlyphCache = new Map();
const remoteUrlHealthCache = new Map(); // url -> 'pending' | 'ok' | 'error'

const RAIL_THEME_PROPS = [
    '--st-theme-rail-bg',
    '--st-theme-rail-bg-image',
    '--st-theme-rail-bg-size',
    '--st-theme-rail-bg-pos',
    '--st-theme-rail-bg-repeat',
    '--st-theme-rail-mob-bg-image',
    '--st-theme-rail-mob-bg-size',
    '--st-theme-rail-mob-bg-pos',
    '--st-theme-rail-mob-bg-repeat',
    '--st-theme-rail-blur',
    '--st-theme-rail-border',
    '--st-theme-rail-fg',
    '--st-theme-rail-fg2',
    '--st-theme-rail-hover',
    '--st-theme-rail-active-bg',
    '--st-theme-rail-active-fg',
    '--st-theme-rail-line',
];

const RR_THEME_PROPS = [
    '--st-theme-rr-bg',
    '--st-theme-rr-bg-image',
    '--st-theme-rr-bg-size',
    '--st-theme-rr-bg-pos',
    '--st-theme-rr-bg-repeat',
    '--st-theme-rr-horiz-bg-image',
    '--st-theme-rr-horiz-bg-size',
    '--st-theme-rr-horiz-bg-pos',
    '--st-theme-rr-horiz-bg-repeat',
    '--st-theme-rr-blur',
    '--st-theme-rr-border',
    '--st-theme-rr-shadow',
    '--st-theme-rr-line',
    '--st-theme-rr-fg',
    '--st-theme-rr-fg-strong',
    '--st-theme-rr-hover',
    '--st-theme-rr-active-bg',
    '--st-theme-rr-active-fg',
];

function parseRgbaStr(raw) {
    const str = String(raw || '').trim();
    if (!str || str === 'transparent' || str === 'none') return null;
    if (str.startsWith('#')) {
        const hex = str.slice(1);
        if (hex.length === 3 || hex.length === 4) {
            const r = Number.parseInt(hex[0] + hex[0], 16);
            const g = Number.parseInt(hex[1] + hex[1], 16);
            const b = Number.parseInt(hex[2] + hex[2], 16);
            const a = hex.length === 4 ? Number.parseInt(hex[3] + hex[3], 16) / 255 : 1;
            return Number.isNaN(r) ? null : { r, g, b, a };
        }
        if (hex.length === 6 || hex.length === 8) {
            const r = Number.parseInt(hex.slice(0, 2), 16);
            const g = Number.parseInt(hex.slice(2, 4), 16);
            const b = Number.parseInt(hex.slice(4, 6), 16);
            const a = hex.length === 8 ? Number.parseInt(hex.slice(6, 8), 16) / 255 : 1;
            return Number.isNaN(r) ? null : { r, g, b, a };
        }
        return null;
    }
    const m = str.match(/rgba?\(\s*([^)]+)\)/i);
    if (!m) return null;
    const parts = m[1].split(/[,\s/]+/).filter(Boolean);
    if (parts.length < 3) return null;
    const toCh = p => (p.endsWith('%') ? (Number.parseFloat(p) / 100) * 255 : Number.parseFloat(p));
    const r = Math.round(toCh(parts[0]));
    const g = Math.round(toCh(parts[1]));
    const b = Math.round(toCh(parts[2]));
    if ([r, g, b].some(n => Number.isNaN(n))) return null;
    let a = 1;
    if (parts[3] !== undefined) {
        a = parts[3].endsWith('%') ? Number.parseFloat(parts[3]) / 100 : Number.parseFloat(parts[3]);
        if (!Number.isFinite(a)) a = 1;
    }
    return { r, g, b, a };
}

function relativeLuminance(c) {
    if (!c) return 0;
    const ch = [c.r, c.g, c.b].map(v => {
        const s = v / 255;
        return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
}

function extractGradientAvgColor(bgImage) {
    const str = String(bgImage || '');
    if (!/gradient\(/i.test(str)) return null;
    const matches = str.match(/rgba?\([^)]+\)|#[0-9a-f]{3,8}\b/gi);
    if (!matches || matches.length === 0) return null;
    let r = 0;
    let g = 0;
    let b = 0;
    let maxA = 0;
    let count = 0;
    for (const token of matches) {
        const c = parseRgbaStr(token);
        if (!c || c.a <= 0.04) continue;
        r += c.r;
        g += c.g;
        b += c.b;
        maxA = Math.max(maxA, c.a);
        count++;
    }
    if (count === 0) return null;
    return { r: Math.round(r / count), g: Math.round(g / count), b: Math.round(b / count), a: maxA };
}

function extractRemoteImageUrls(cssValue) {
    const str = String(cssValue || '');
    if (!str || str === 'none') return [];
    const urls = [];
    const re = /url\(\s*(['"]?)(https?:\/\/[^'")\s]+)\1\s*\)/gi;
    let m;
    while ((m = re.exec(str))) {
        if (m[2] && !urls.includes(m[2])) urls.push(m[2]);
    }
    return urls;
}

function probeRemoteImageUrl(url) {
    const existing = remoteUrlHealthCache.get(url);
    if (existing) return existing;
    remoteUrlHealthCache.set(url, 'pending');
    try {
        const img = new Image();
        let settled = false;
        const finish = status => {
            if (settled) return;
            settled = true;
            remoteUrlHealthCache.set(url, status);
            scheduleSyncThemeChrome();
        };
        const timer = window.setTimeout(() => {
            if (!settled) {
                remoteUrlHealthCache.set(url, 'error');
                scheduleSyncThemeChrome();
            }
        }, 9000);
        img.onload = () => {
            clearTimeout(timer);
            settled = false; // 即使超时后才姗姗来迟也恢复为可用
            finish('ok');
        };
        img.onerror = () => {
            clearTimeout(timer);
            finish('error');
        };
        img.src = url;
    } catch {
        remoteUrlHealthCache.set(url, 'error');
    }
    return 'pending';
}

function isEmptyCssContent(val) {
    const s = String(val ?? '').trim();
    return !s || s === 'none' || s === 'normal' || s === '""' || s === "''";
}

function hasCssGraphic(cs) {
    if (!cs) return false;
    const bgImg = cs.backgroundImage;
    if (bgImg && bgImg !== 'none') return true;
    const maskImg = cs.maskImage || cs.webkitMaskImage;
    if (maskImg && maskImg !== 'none') return true;
    return false;
}

function hasMaskGraphic(cs) {
    if (!cs) return false;
    const maskImg = cs.maskImage || cs.webkitMaskImage;
    return Boolean(maskImg && maskImg !== 'none');
}

function resolveFontAwesomeGlyph(iconEl) {
    const classes = [...iconEl.classList];
    const styles = classes.filter(c => FA_STYLE_CLASSES.has(c));
    const names = classes.filter(c => c.startsWith('fa-') && !FA_STYLE_CLASSES.has(c) && !FA_MODIFIER_CLASSES.has(c));
    if (names.length === 0) return '"\\f12e"';

    const classStr = [...(styles.length > 0 ? styles : ['fa-solid']), ...names].join(' ');
    if (faGlyphCache.has(classStr)) return faGlyphCache.get(classStr);

    let glyph = '"\\f12e"';
    try {
        const probe = document.createElement('i');
        probe.className = classStr;
        probe.setAttribute('aria-hidden', 'true');
        probe.style.cssText =
            'position:fixed;left:-9999px;top:-9999px;visibility:hidden;pointer-events:none;font-size:16px;line-height:1;';
        document.body.appendChild(probe);
        const raw = getComputedStyle(probe, '::before').content;
        probe.remove();
        if (!isEmptyCssContent(raw)) glyph = raw;
    } catch {
        /* 兜底使用拼图字形 */
    }
    faGlyphCache.set(classStr, glyph);
    return glyph;
}

function clearRailThemeSurface() {
    if (!rail) return;
    rail.classList.remove('has-theme-surface');
    for (const prop of RAIL_THEME_PROPS) rail.style.removeProperty(prop);
}

function clearReadRightThemeSurface() {
    for (const host of [readLeft, readRight]) {
        if (!host) continue;
        for (const prop of RR_THEME_PROPS) host.style.removeProperty(prop);
    }
}

function pickValidBorderColor(cs) {
    if (!cs) return null;
    for (const [wProp, sProp, cProp] of [
        ['borderBottomWidth', 'borderBottomStyle', 'borderBottomColor'],
        ['borderTopWidth', 'borderTopStyle', 'borderTopColor'],
        ['borderRightWidth', 'borderRightStyle', 'borderRightColor'],
        ['borderLeftWidth', 'borderLeftStyle', 'borderLeftColor'],
    ]) {
        const w = Number.parseFloat(cs[wProp]) || 0;
        if (w <= 0 || cs[sProp] === 'none') continue;
        const c = parseRgbaStr(cs[cProp]);
        if (c && c.a > 0.08) return cs[cProp];
    }
    return null;
}

function readTopChromeSurfaceSample() {
    const holder = document.getElementById('top-settings-holder');
    const topBar = document.getElementById('top-bar');
    const samples = [];

    const readCandidate = (cs, sourceName) => {
        if (!cs) return null;
        if (cs.display === 'none' || cs.visibility === 'hidden') return null;
        const opacity = Number.parseFloat(cs.opacity);
        if (Number.isFinite(opacity) && opacity < 0.05) return null;
        if (sourceName === 'topBar') {
            const h = Number.parseFloat(cs.height);
            if (Number.isFinite(h) && h <= 1) return null;
        }
        const bgColor = parseRgbaStr(cs.backgroundColor);
        const hasBgColor = Boolean(bgColor && bgColor.a > 0.05);
        const bgImage = cs.backgroundImage && cs.backgroundImage !== 'none' ? cs.backgroundImage : '';
        const blur =
            (cs.backdropFilter && cs.backdropFilter !== 'none' ? cs.backdropFilter : '') ||
            (cs.webkitBackdropFilter && cs.webkitBackdropFilter !== 'none' ? cs.webkitBackdropFilter : '');
        if (!hasBgColor && !bgImage && !blur) return null;
        return {
            sourceName,
            bgColorStr: hasBgColor ? cs.backgroundColor : '',
            bgColor,
            bgImage,
            bgSize: cs.backgroundSize || '',
            bgPos: cs.backgroundPosition || '',
            bgRepeat: cs.backgroundRepeat || '',
            blur,
            borderColor: pickValidBorderColor(cs),
        };
    };

    if (holder instanceof HTMLElement && holder.isConnected) {
        holder.dataset.btuSampling = '1';
        try {
            const hCs = getComputedStyle(holder);
            const hSample = readCandidate(hCs, 'holder');
            if (hSample) samples.push(hSample);

            const hbCs = getComputedStyle(holder, '::before');
            if (!isEmptyCssContent(hbCs.content) || hbCs.content === '""' || hbCs.content === "''") {
                if (hbCs.content !== 'none' && hbCs.content !== 'normal') {
                    const hbSample = readCandidate(hbCs, 'holderBefore');
                    if (hbSample) {
                        if (!hbSample.borderColor) hbSample.borderColor = pickValidBorderColor(hCs);
                        samples.push(hbSample);
                    }
                }
            }
        } catch {
            /* 忽略 */
        } finally {
            delete holder.dataset.btuSampling;
        }
    }

    if (topBar instanceof HTMLElement && topBar.isConnected) {
        topBar.dataset.btuSampling = '1';
        try {
            const tbCs = getComputedStyle(topBar);
            const tbSample = readCandidate(tbCs, 'topBar');
            if (tbSample) {
                // 排除 ST 原生默认半透明 #top-bar（无自定义背景图、无边框、仅半透明默认底色时，交由 applyThemePalette 三层色阶处理）
                const isCustomTopBar =
                    Boolean(tbSample.bgImage) ||
                    Boolean(tbSample.borderColor) ||
                    Boolean(tbSample.bgColor && tbSample.bgColor.a >= 0.88);
                if (isCustomTopBar) samples.push(tbSample);
            }
        } catch {
            /* 忽略 */
        } finally {
            delete topBar.dataset.btuSampling;
        }
    }

    // 优先级：#top-settings-holder > #top-settings-holder::before > #top-bar
    return samples[0] || null;
}

function isCustomVisualLockActive() {
    if (getPrefs().syncThemeChrome === false) return true;
    return false;
}

function isRailVisualLocked() {
    if (isCustomVisualLockActive()) return true;
    return Boolean(document.body.dataset.shSkin);
}

function isReadRightVisualLocked() {
    if (isCustomVisualLockActive()) return true;
    return Boolean(document.body.dataset.rdSkin);
}

function syncThemeChromeSurface() {
    const lockAll = isCustomVisualLockActive();
    document.body.classList.toggle('st-chrome-lock-visual', lockAll);

    const railLocked = isRailVisualLocked();
    const rrLocked = isReadRightVisualLocked();
    if (railLocked) clearRailThemeSurface();
    if (rrLocked) clearReadRightThemeSurface();
    if (railLocked && rrLocked) return null;

    const sample = readTopChromeSurfaceSample();
    if (!sample) {
        clearRailThemeSurface();
        clearReadRightThemeSurface();
        return null;
    }

    // 代表底色（用于亮度与对比度判定，以及阅读页柔和圆球底色）
    const gradColor = sample.bgImage ? extractGradientAvgColor(sample.bgImage) : null;
    const repColor = sample.bgColor && sample.bgColor.a >= 0.35 ? sample.bgColor : gradColor || sample.bgColor;
    const isLightSurface = repColor ? relativeLuminance(repColor) > 0.44 : null;

    // 区分：远程 url 横向 repeat-x 贴图（如奇伊木框） vs 渐变/封面图
    const hasUrlImg = /url\(/i.test(sample.bgImage);
    const isHorizontalStrip = hasUrlImg && /repeat-x/i.test(sample.bgRepeat);

    if (!railLocked && rail) {
        rail.classList.add('has-theme-surface');
        if (sample.bgColorStr) {
            rail.style.setProperty('--st-theme-rail-bg', sample.bgColorStr);
        } else {
            // 若社区主题仅写了半透明渐变（如富士山下），以 --sh-bg-rail 托底，防止透出杂乱壁纸
            rail.style.removeProperty('--st-theme-rail-bg');
        }

        if (sample.bgImage && !isHorizontalStrip) {
            rail.style.setProperty('--st-theme-rail-bg-image', sample.bgImage);
            rail.style.setProperty('--st-theme-rail-bg-size', sample.bgSize || 'cover');
            rail.style.setProperty('--st-theme-rail-bg-pos', sample.bgPos || 'center');
            rail.style.setProperty('--st-theme-rail-bg-repeat', sample.bgRepeat || 'no-repeat');
        } else {
            // 桌面竖栏不硬塞横向 repeat-x 贴图，保留主题木色/实底，手机横向底栏则 1:1 复刻贴图
            rail.style.setProperty('--st-theme-rail-bg-image', 'none');
            rail.style.removeProperty('--st-theme-rail-bg-size');
            rail.style.removeProperty('--st-theme-rail-bg-pos');
            rail.style.removeProperty('--st-theme-rail-bg-repeat');
        }

        if (isHorizontalStrip && sample.bgImage) {
            rail.style.setProperty('--st-theme-rail-mob-bg-image', sample.bgImage);
            rail.style.setProperty('--st-theme-rail-mob-bg-size', sample.bgSize || 'auto 100%');
            rail.style.setProperty('--st-theme-rail-mob-bg-pos', sample.bgPos || 'left center');
            rail.style.setProperty('--st-theme-rail-mob-bg-repeat', sample.bgRepeat || 'repeat-x');
        } else {
            rail.style.removeProperty('--st-theme-rail-mob-bg-image');
            rail.style.removeProperty('--st-theme-rail-mob-bg-size');
            rail.style.removeProperty('--st-theme-rail-mob-bg-pos');
            rail.style.removeProperty('--st-theme-rail-mob-bg-repeat');
        }

        if (sample.blur) rail.style.setProperty('--st-theme-rail-blur', sample.blur);
        else rail.style.removeProperty('--st-theme-rail-blur');

        if (sample.borderColor) rail.style.setProperty('--st-theme-rail-border', sample.borderColor);
        else rail.style.removeProperty('--st-theme-rail-border');

        // 根据同步出的底板亮度自动保证侧栏文字、分隔线与悬停高对比度（例如深棕木底配暖白字、浅粉蓝渐变底配深灰蓝字）
        if (isLightSurface === true) {
            rail.style.setProperty('--st-theme-rail-fg', 'rgba(28, 36, 48, 0.94)');
            rail.style.setProperty('--st-theme-rail-fg2', 'rgba(46, 56, 72, 0.78)');
            rail.style.setProperty('--st-theme-rail-hover', 'rgba(20, 32, 48, 0.08)');
            rail.style.setProperty('--st-theme-rail-active-bg', 'rgba(255, 255, 255, 0.68)');
            rail.style.setProperty('--st-theme-rail-active-fg', 'var(--sh-accent-fg)');
            rail.style.setProperty('--st-theme-rail-line', 'rgba(28, 36, 48, 0.14)');
        } else if (isLightSurface === false) {
            rail.style.setProperty('--st-theme-rail-fg', 'rgba(248, 246, 242, 0.95)');
            rail.style.setProperty('--st-theme-rail-fg2', 'rgba(242, 238, 230, 0.80)');
            rail.style.setProperty('--st-theme-rail-hover', 'rgba(255, 255, 255, 0.12)');
            rail.style.setProperty('--st-theme-rail-active-bg', 'rgba(255, 255, 255, 0.18)');
            rail.style.setProperty('--st-theme-rail-active-fg', '#ffffff');
            rail.style.setProperty('--st-theme-rail-line', 'rgba(255, 255, 255, 0.16)');
        } else {
            for (const p of [
                '--st-theme-rail-fg',
                '--st-theme-rail-fg2',
                '--st-theme-rail-hover',
                '--st-theme-rail-active-bg',
                '--st-theme-rail-active-fg',
                '--st-theme-rail-line',
            ]) {
                rail.style.removeProperty(p);
            }
        }
    }

    if (!rrLocked && (readLeft || readRight)) {
        const readHosts = [readLeft, readRight].filter(Boolean);
        const setReadProp = (prop, val) => {
            for (const h of readHosts) {
                if (val === null || val === undefined || val === '') h.style.removeProperty(prop);
                else h.style.setProperty(prop, val);
            }
        };

        // 底色不透明度保底，防止极淡半透明在花哨壁纸上吞掉按钮文字
        let safeRrBg = null;
        if (sample.bgColor) {
            const minA = sample.bgImage ? sample.bgColor.a : Math.max(0.84, sample.bgColor.a);
            safeRrBg =
                minA >= 0.995
                    ? `rgb(${sample.bgColor.r}, ${sample.bgColor.g}, ${sample.bgColor.b})`
                    : `rgba(${sample.bgColor.r}, ${sample.bgColor.g}, ${sample.bgColor.b}, ${minA.toFixed(2)})`;
        }
        setReadProp('--st-theme-rr-bg', safeRrBg);

        if (sample.bgImage && !isHorizontalStrip) {
            setReadProp('--st-theme-rr-bg-image', sample.bgImage);
            setReadProp('--st-theme-rr-bg-size', sample.bgSize || 'cover');
            setReadProp('--st-theme-rr-bg-pos', sample.bgPos || 'center');
            setReadProp('--st-theme-rr-bg-repeat', sample.bgRepeat || 'no-repeat');
        } else {
            setReadProp('--st-theme-rr-bg-image', 'none');
            setReadProp('--st-theme-rr-bg-size', null);
            setReadProp('--st-theme-rr-bg-pos', null);
            setReadProp('--st-theme-rr-bg-repeat', null);
        }

        if (isHorizontalStrip && sample.bgImage) {
            setReadProp('--st-theme-rr-horiz-bg-image', sample.bgImage);
            setReadProp('--st-theme-rr-horiz-bg-size', sample.bgSize || 'auto 100%');
            setReadProp('--st-theme-rr-horiz-bg-pos', sample.bgPos || 'left center');
            setReadProp('--st-theme-rr-horiz-bg-repeat', sample.bgRepeat || 'repeat-x');
        } else {
            setReadProp('--st-theme-rr-horiz-bg-image', null);
            setReadProp('--st-theme-rr-horiz-bg-size', null);
            setReadProp('--st-theme-rr-horiz-bg-pos', null);
            setReadProp('--st-theme-rr-horiz-bg-repeat', null);
        }

        setReadProp('--st-theme-rr-blur', sample.blur || null);

        // 明暗轮廓防隐身：若主题未给边框或边框与底色亮度差 < 0.12（例如黑底黑边/白底白边），自动补高对比描边与投影
        let finalBorder = sample.borderColor || null;
        if (finalBorder && repColor) {
            const bc = parseRgbaStr(finalBorder);
            if (!bc || bc.a < 0.18 || Math.abs(relativeLuminance(bc) - relativeLuminance(repColor)) < 0.12) {
                finalBorder = null;
            }
        }
        if (!finalBorder) {
            if (isLightSurface === true) finalBorder = 'rgba(28, 36, 48, 0.22)';
            else if (isLightSurface === false) finalBorder = 'rgba(255, 255, 255, 0.24)';
        }
        setReadProp('--st-theme-rr-border', finalBorder);

        if (isLightSurface === true) {
            setReadProp('--st-theme-rr-shadow', '0 4px 16px rgba(15, 23, 42, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.65)');
            setReadProp('--st-theme-rr-fg', 'rgba(34, 44, 60, 0.84)');
            setReadProp('--st-theme-rr-fg-strong', 'rgba(20, 28, 40, 0.96)');
            setReadProp('--st-theme-rr-hover', 'rgba(20, 32, 48, 0.09)');
            setReadProp('--st-theme-rr-active-bg', 'rgba(255, 255, 255, 0.68)');
            setReadProp('--st-theme-rr-active-fg', 'var(--rd-accent)');
            setReadProp('--st-theme-rr-line', 'rgba(28, 36, 48, 0.16)');
        } else if (isLightSurface === false) {
            setReadProp('--st-theme-rr-shadow', '0 4px 18px rgba(0, 0, 0, 0.52), inset 0 0 0 1px rgba(255, 255, 255, 0.10)');
            setReadProp('--st-theme-rr-fg', 'rgba(244, 240, 234, 0.88)');
            setReadProp('--st-theme-rr-fg-strong', 'rgba(255, 253, 250, 0.98)');
            setReadProp('--st-theme-rr-hover', 'rgba(255, 255, 255, 0.14)');
            setReadProp('--st-theme-rr-active-bg', 'rgba(255, 255, 255, 0.20)');
            setReadProp('--st-theme-rr-active-fg', '#ffffff');
            setReadProp('--st-theme-rr-line', 'rgba(255, 255, 255, 0.18)');
        } else {
            for (const p of [
                '--st-theme-rr-shadow',
                '--st-theme-rr-fg',
                '--st-theme-rr-fg-strong',
                '--st-theme-rr-hover',
                '--st-theme-rr-active-bg',
                '--st-theme-rr-active-fg',
                '--st-theme-rr-line',
            ]) {
                setReadProp(p, null);
            }
        }
    }

    return { repColor, isLightSurface };
}

function clearIconAuditAttrs(icon) {
    delete icon.dataset.btuIconKind;
    delete icon.dataset.btuIconFix;
    delete icon.dataset.btuIconSize;
    delete icon.dataset.btuIconMaskBg;
    icon.style.removeProperty('--btu-fallback-glyph');
}

function auditDrawerIcons(surfaceInfo = null) {
    const holder = document.getElementById('top-settings-holder');
    if (!holder || !holder.isConnected) return;

    const inRail = Boolean(rail && rail.contains(holder));
    const inReadRight = Boolean(readRight && readRight.contains(holder));
    if (!inRail && !inReadRight) return;

    const visualLocked = inRail ? isRailVisualLocked() : isReadRightVisualLocked();
    const icons = holder.querySelectorAll(':scope > .drawer > .drawer-toggle > .drawer-icon');

    for (const icon of icons) {
        if (!isHtmlElement(icon)) continue;

        // 1. 先清除历史修复标记，让浏览器原始层叠干净重算
        delete icon.dataset.btuIconFix;
        delete icon.dataset.btuIconSize;
        delete icon.dataset.btuIconMaskBg;

        const hasChildVisual =
            icon.children.length > 0 || String(icon.textContent || '').trim().length > 0;

        // 2. 视觉锁定模式（手动关闭同步或启用内置皮肤）：统一还原精确 FA 字形（彻底消除旧版只剩首尾 2 个图标的缺口）
        if (visualLocked) {
            if (hasChildVisual) {
                icon.dataset.btuIconKind = 'child';
                icon.style.removeProperty('--btu-fallback-glyph');
            } else {
                icon.dataset.btuIconKind = 'glyph';
                icon.style.setProperty('--btu-fallback-glyph', resolveFontAwesomeGlyph(icon));
                icon.dataset.btuIconFix = 'restore-glyph';
            }
            continue;
        }

        // 3. 同步社区主题样式模式：检查每个图标是否健康可见，按需精准自愈
        if (hasChildVisual) {
            icon.dataset.btuIconKind = 'child';
            icon.style.removeProperty('--btu-fallback-glyph');
            continue;
        }

        let elCs;
        let beforeCs;
        let afterCs;
        try {
            elCs = getComputedStyle(icon);
            beforeCs = getComputedStyle(icon, '::before');
            afterCs = getComputedStyle(icon, '::after');
        } catch {
            continue;
        }

        const beforeHasGraphic = hasCssGraphic(beforeCs);
        const afterHasGraphic = hasCssGraphic(afterCs);
        const elHasGraphic = hasCssGraphic(elCs);
        const anyGraphic = beforeHasGraphic || afterHasGraphic || elHasGraphic;

        if (anyGraphic) {
            // 检查是否依赖远程图床且全部断图（如 catbox.moe 离线/被墙）
            const remoteUrls = [
                ...extractRemoteImageUrls(beforeCs.backgroundImage),
                ...extractRemoteImageUrls(beforeCs.maskImage || beforeCs.webkitMaskImage),
                ...extractRemoteImageUrls(afterCs.backgroundImage),
                ...extractRemoteImageUrls(afterCs.maskImage || afterCs.webkitMaskImage),
                ...extractRemoteImageUrls(elCs.backgroundImage),
                ...extractRemoteImageUrls(elCs.maskImage || elCs.webkitMaskImage),
            ];
            const hasLocalGraphic =
                /data:|gradient\(/i.test(beforeCs.backgroundImage || '') ||
                /data:|gradient\(/i.test(beforeCs.maskImage || beforeCs.webkitMaskImage || '') ||
                /data:|gradient\(/i.test(afterCs.backgroundImage || '') ||
                /data:|gradient\(/i.test(elCs.backgroundImage || '');

            if (remoteUrls.length > 0 && !hasLocalGraphic) {
                const statuses = remoteUrls.map(u => probeRemoteImageUrl(u));
                if (statuses.every(s => s === 'error')) {
                    // 远程图床全部加载失败：自动优雅降级为清晰 FA 字形，防止侧栏变盲区
                    icon.dataset.btuIconKind = 'glyph';
                    icon.style.setProperty('--btu-fallback-glyph', resolveFontAwesomeGlyph(icon));
                    icon.dataset.btuIconFix = 'restore-glyph';
                    continue;
                }
            }

            icon.dataset.btuIconKind = 'graphic';
            icon.style.removeProperty('--btu-fallback-glyph');

            // 检查有图但 ::before 宽高塌成 0px 的边界情况（仅在图标当前渲染可见时测）
            if (beforeHasGraphic && icon.getClientRects().length > 0) {
                const bw = Number.parseFloat(beforeCs.width);
                const bh = Number.parseFloat(beforeCs.height);
                if (
                    beforeCs.display === 'inline' ||
                    (Number.isFinite(bw) && bw < 4) ||
                    (Number.isFinite(bh) && bh < 4)
                ) {
                    icon.dataset.btuIconSize = 'fix';
                }
                if (hasMaskGraphic(beforeCs)) {
                    const mBg = parseRgbaStr(beforeCs.backgroundColor);
                    if (!mBg || mBg.a < 0.08) {
                        icon.dataset.btuIconMaskBg = 'fix';
                    }
                }
            }
            continue;
        }

        // 4. 非图形图标（FontAwesome 或主题自定义 Unicode/Emoji 字形）
        icon.dataset.btuIconKind = 'glyph';
        const beforeEmpty = isEmptyCssContent(beforeCs.content);
        const afterEmpty = isEmptyCssContent(afterCs.content);

        if (beforeEmpty && afterEmpty) {
            // 典型命中：奇伊/P5 写了全局 .drawer-icon::before { content: "" } 却漏配某内置或第三方图标
            icon.style.setProperty('--btu-fallback-glyph', resolveFontAwesomeGlyph(icon));
            icon.dataset.btuIconFix = 'restore-glyph';
            continue;
        }

        icon.style.removeProperty('--btu-fallback-glyph');
        const activeCs = !beforeEmpty ? beforeCs : afterCs;
        const fgColor = parseRgbaStr(activeCs.color);
        const fontSize = Number.parseFloat(activeCs.fontSize);
        const isTransparentFg = !fgColor || fgColor.a < 0.08;
        const isTinyFont = Number.isFinite(fontSize) && fontSize < 6;
        let isLowContrast = false;
        if (!isTransparentFg && surfaceInfo?.repColor && fgColor) {
            const lumDiff = Math.abs(relativeLuminance(fgColor) - relativeLuminance(surfaceInfo.repColor));
            if (lumDiff < 0.14) isLowContrast = true;
        }

        if (isTransparentFg || isTinyFont || isLowContrast) {
            // 典型命中：仿 DS 把中间 7 个图标刷成 color: transparent !important，或深底黑字/浅底白字
            icon.dataset.btuIconFix = 'restore-color';
        }
    }
}

export function syncThemeChromeVisuals({ refreshPalette = false } = {}) {
    if (!rail && !readRight) return;
    if (refreshPalette) applyThemePalette();
    const surfaceInfo = syncThemeChromeSurface();
    auditDrawerIcons(surfaceInfo);
}

let themeSyncNeedsPalette = false;

export function scheduleSyncThemeChrome({ refreshPalette = false } = {}) {
    if (refreshPalette) themeSyncNeedsPalette = true;
    if (themeSyncRaf) return;
    themeSyncRaf = requestAnimationFrame(() => {
        themeSyncRaf = 0;
        const needPal = themeSyncNeedsPalette;
        themeSyncNeedsPalette = false;
        syncThemeChromeVisuals({ refreshPalette: needPal });
    });
}

function attachCustomStyleObserver() {
    const styleEl = document.getElementById('custom-style');
    if (styleEl === observedCustomStyleEl) return;
    customStyleObserver?.disconnect();
    customStyleObserver = null;
    observedCustomStyleEl = styleEl instanceof HTMLElement ? styleEl : null;
    if (observedCustomStyleEl && typeof MutationObserver === 'function') {
        customStyleObserver = new MutationObserver(() => scheduleSyncThemeChrome({ refreshPalette: true }));
        customStyleObserver.observe(observedCustomStyleEl, {
            childList: true,
            characterData: true,
            subtree: true,
        });
    }
}

function handleThemeSelectChange(event) {
    const target = event.target;
    if (!(target instanceof Element)) return;
    if (target.id === 'themes' || target.id === 'customCSS') {
        scheduleSyncThemeChrome({ refreshPalette: true });
        window.setTimeout(() => scheduleSyncThemeChrome({ refreshPalette: true }), 140);
    }
}

function bindThemeChromeObservers() {
    unbindThemeChromeObservers();
    document.addEventListener('change', handleThemeSelectChange, true);
    if (typeof MutationObserver !== 'function') return;

    attachCustomStyleObserver();

    if (document.head) {
        themeHeadObserver = new MutationObserver(records => {
            let relevant = false;
            for (const rec of records) {
                for (const node of [...rec.addedNodes, ...rec.removedNodes]) {
                    if (!isDomElement(node)) continue;
                    if (node.id === 'custom-style' || node.tagName === 'STYLE' || node.tagName === 'LINK') {
                        relevant = true;
                        break;
                    }
                }
                if (relevant) break;
            }
            if (relevant) {
                attachCustomStyleObserver();
                scheduleSyncThemeChrome({ refreshPalette: true });
            }
        });
        themeHeadObserver.observe(document.head, { childList: true });
    }

    const computeBodySig = () => {
        const b = document.body;
        return [
            b.dataset.shSkin || '',
            b.dataset.rdSkin || '',
            b.classList.contains('no-blur') ? '1' : '0',
            b.classList.contains('st-shelf-open') ? '1' : '0',
            b.classList.contains('st-chrome-lock-visual') ? '1' : '0',
        ].join('|');
    };
    lastBodyThemeSig = computeBodySig();

    themeAttrObserver = new MutationObserver(records => {
        let shouldSync = false;
        let needPal = false;
        for (const rec of records) {
            if (rec.target === document.documentElement) {
                shouldSync = true;
                needPal = true;
                break;
            }
            if (rec.target === document.body) {
                const sig = computeBodySig();
                if (sig !== lastBodyThemeSig) {
                    lastBodyThemeSig = sig;
                    shouldSync = true;
                    needPal = true;
                    break;
                }
            }
        }
        if (shouldSync) scheduleSyncThemeChrome({ refreshPalette: needPal });
    });
    themeAttrObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['style', 'class'] });
    themeAttrObserver.observe(document.body, {
        attributes: true,
        attributeFilter: ['class', 'data-sh-skin', 'data-rd-skin'],
    });
}

function unbindThemeChromeObservers() {
    document.removeEventListener('change', handleThemeSelectChange, true);
    themeHeadObserver?.disconnect();
    themeHeadObserver = null;
    customStyleObserver?.disconnect();
    customStyleObserver = null;
    observedCustomStyleEl = null;
    themeAttrObserver?.disconnect();
    themeAttrObserver = null;
    themeSyncNeedsPalette = false;
    if (themeSyncRaf) {
        cancelAnimationFrame(themeSyncRaf);
        themeSyncRaf = 0;
    }
}

/* ------------------------------------------------------------------ */
/* 扫描酒馆左下角输入栏菜单（#options 与 #extensionsMenu）：             */
/*   - 拆分出 TauriTavern 全部功能项（TT 按钮）                          */
/*   - 拆分出非酒馆原生、非 TT 的社区扩展项（社区扩展按钮）                 */
/* ------------------------------------------------------------------ */

function isOwnElementHidden(el) {
    if (!isHtmlElement(el)) return true;
    if (el.hidden || el.classList.contains('displayNone')) return true;
    if (el.style.display === 'none' || el.style.visibility === 'hidden') return true;
    try {
        const cs = getComputedStyle(el);
        if (cs.display === 'none' || cs.visibility === 'hidden') return true;
    } catch {
        /* 忽略 */
    }
    return false;
}

function isMenuItemHidden(el, stopRoot = null) {
    if (!isHtmlElement(el)) return true;
    if (!isHtmlElement(stopRoot)) return isOwnElementHidden(el);
    let cur = el;
    while (isHtmlElement(cur) && cur !== stopRoot) {
        if (isOwnElementHidden(cur)) return true;
        cur = cur.parentElement;
    }
    return false;
}

function isTtMenuElement(el) {
    if (!isHtmlElement(el)) return false;
    const id = String(el.id || '').toLowerCase();
    if (id === 'tauritavern_extensions_menu_shortcuts') return false;
    if (id.startsWith('tauritavern_') || id.startsWith('tt_shortcut_') || id.startsWith('tt-shortcut-')) return true;
    if (el.closest('#tauritavern_extensions_menu_shortcuts')) return true;
    return false;
}

function isNativeMenuElement(el, source) {
    if (!isHtmlElement(el)) return true;
    const id = el.id || '';
    if (source === 'options') {
        if (NATIVE_OPTIONS_IDS.has(id)) return true;
        return false;
    }
    if (NATIVE_WAND_IDS.has(id)) return true;
    if (el.closest(NATIVE_BUILTIN_WAND_CONTAINER_SELECTOR)) return true;
    return false;
}

function extractMenuIconClass(el) {
    const iconSelector = 'i, .fa-solid, .fa-regular, .fa-brands, .extensionsMenuExtensionButton';
    const candidates = [];
    if (el.matches(iconSelector)) candidates.push(el);
    for (const node of el.querySelectorAll(iconSelector)) {
        if (isHtmlElement(node) && !isMenuItemHidden(node, el)) {
            candidates.push(node);
        }
    }
    for (const iconEl of candidates) {
        const faClasses = [...iconEl.classList].filter(c => c.startsWith('fa-') || c === 'fa');
        if (faClasses.length > 0) {
            if (!faClasses.some(c => c === 'fa-solid' || c === 'fa-regular' || c === 'fa-brands' || c === 'fa')) {
                faClasses.unshift('fa-solid');
            }
            return faClasses.join(' ');
        }
    }
    return 'fa-solid fa-puzzle-piece';
}

function extractVisibleText(el) {
    if (!isHtmlElement(el)) return '';
    let out = '';
    for (const node of el.childNodes) {
        if (node.nodeType === Node.TEXT_NODE) {
            out += node.nodeValue || '';
        } else if (isHtmlElement(node)) {
            if (NON_VISUAL_TAGS.has(node.tagName) || isOwnElementHidden(node)) continue;
            out += extractVisibleText(node);
        }
    }
    return out.replace(/\s+/g, ' ').trim();
}

function extractMenuLabel(el) {
    const text = extractVisibleText(el);
    if (text) return text;
    return String(el.getAttribute('title') || el.getAttribute('aria-label') || '').trim();
}

function collectTopLevelInteractiveItems(root, stopRoot) {
    const all = [...root.querySelectorAll(INTERACTIVE_MENU_SELECTOR)];
    if (all.length === 0) return { hasAny: false, visible: [] };
    const matchedSet = new Set(all);
    const visible = [];
    for (const el of all) {
        if (!isHtmlElement(el)) continue;
        let parent = el.parentElement;
        let hasMatchedAncestor = false;
        while (parent && parent !== root) {
            if (matchedSet.has(parent)) {
                hasMatchedAncestor = true;
                break;
            }
            parent = parent.parentElement;
        }
        if (hasMatchedAncestor) continue;
        if (!isMenuItemHidden(el, stopRoot)) {
            visible.push(el);
        }
    }
    return { hasAny: true, visible };
}

function collectInputMenuEntries() {
    const ttDynamic = new Map();
    const community = [];
    const seenTargets = new Set();

    const pushCandidate = (el, source, stopRoot) => {
        if (!isHtmlElement(el) || seenTargets.has(el)) return;
        if (el.classList.contains('extension_container')) return;
        if (isMenuItemHidden(el, stopRoot)) return;
        const label = extractMenuLabel(el);
        if (!label) return;

        if (isTtMenuElement(el)) {
            seenTargets.add(el);
            const key = el.id || label;
            if (!ttDynamic.has(key)) {
                ttDynamic.set(key, {
                    key,
                    label,
                    icon: extractMenuIconClass(el),
                    targetEl: el,
                });
            }
            return;
        }

        if (isNativeMenuElement(el, source)) return;
        seenTargets.add(el);
        community.push({
            key: el.id || `${source}:${label}:${community.length}`,
            label,
            icon: extractMenuIconClass(el),
            targetEl: el,
        });
    };

    // 1. 扫描 #extensionsMenu（魔棒扩展菜单）
    const extMenu = document.getElementById('extensionsMenu');
    if (isHtmlElement(extMenu)) {
        for (const child of [...extMenu.children]) {
            if (!isHtmlElement(child) || NON_ITEM_TAGS.has(child.tagName)) continue;
            if (NATIVE_BUILTIN_WAND_CONTAINER_IDS.has(child.id)) continue;
            if (isOwnElementHidden(child)) continue;

            const isContainer =
                child.classList.contains('extension_container') || NATIVE_WAND_SLOT_IDS.has(child.id);

            if (isContainer) {
                const { visible } = collectTopLevelInteractiveItems(child, extMenu);
                for (const item of visible) pushCandidate(item, 'wand', extMenu);

                // 兼容社区扩展在 .extension_container 下直放普通 <div>（无 .list-group-item / a / button）
                for (const sub of [...child.children]) {
                    if (!isHtmlElement(sub) || NON_ITEM_TAGS.has(sub.tagName)) continue;
                    if (sub.classList.contains('extension_container') || NATIVE_WAND_SLOT_IDS.has(sub.id)) continue;
                    if (sub.matches(INTERACTIVE_MENU_SELECTOR) || sub.querySelector(INTERACTIVE_MENU_SELECTOR)) {
                        continue;
                    }
                    if (!isOwnElementHidden(sub)) pushCandidate(sub, 'wand', extMenu);
                }
                continue;
            }

            if (child.matches(INTERACTIVE_MENU_SELECTOR)) {
                pushCandidate(child, 'wand', extMenu);
                continue;
            }

            const { hasAny, visible } = collectTopLevelInteractiveItems(child, extMenu);
            if (hasAny) {
                for (const item of visible) pushCandidate(item, 'wand', extMenu);
            } else {
                // 兼容社区扩展直接向 #extensionsMenu 挂载的普通 <div> 行
                pushCandidate(child, 'wand', extMenu);
            }
        }
    }

    // 2. 扫描 #options > .options-content（左下角选项菜单）
    const optContent = document.querySelector('#options > .options-content') || document.getElementById('options');
    if (isHtmlElement(optContent)) {
        for (const child of [...optContent.children]) {
            if (!isHtmlElement(child) || NON_ITEM_TAGS.has(child.tagName)) continue;
            if (isOwnElementHidden(child)) continue;
            if (child.matches(`${INTERACTIVE_MENU_SELECTOR}, .interactable`)) {
                pushCandidate(child, 'options', optContent);
            } else {
                const { visible } = collectTopLevelInteractiveItems(child, optContent);
                for (const item of visible) pushCandidate(item, 'options', optContent);
            }
        }
    }

    // 3. 汇总 TT 菜单：完整包含内置快捷工具（含 TauriTavern 设置及 5 项魔棒快捷项）+ 任何动态发现的新增 TT 菜单项
    const tt = [];
    if (isTauriTavern()) {
        const usedIds = new Set();
        for (const def of TT_BUILTIN_ACTIONS) {
            if (def.available && !def.available()) continue;
            const live = ttDynamic.get(def.id);
            usedIds.add(def.id);
            tt.push({
                key: def.id,
                label: live?.label || def.label,
                icon: live?.icon || def.icon,
                targetEl: live?.targetEl || null,
                fallback: def.fallback,
            });
        }
        for (const [key, item] of ttDynamic.entries()) {
            if (!usedIds.has(key)) tt.push(item);
        }
    }

    return { tt, community };
}

function collectThirdPartyTopbarTools() {
    const holder = document.getElementById('top-settings-holder');
    if (!holder) return [];
    const list = [];
    for (const drawer of holder.querySelectorAll(':scope > .drawer')) {
        const id = drawer.id || '';
        if (id && BUILTIN_DRAWER_IDS.has(id)) continue;
        const toggle = drawer.querySelector(':scope > .drawer-toggle');
        if (!isHtmlElement(toggle)) continue;
        const icon = toggle.querySelector('.drawer-icon');
        const label = String(
            icon?.getAttribute('title') ||
                toggle.getAttribute('title') ||
                icon?.getAttribute('aria-label') ||
                id ||
                '',
        )
            .replace(/[\r\n].*$/, '')
            .trim();
        if (!label) continue;
        const iconClass =
            [...(icon?.classList ?? [])].filter(c => c.startsWith('fa-') || c === 'fa').join(' ') ||
            'fa-solid fa-puzzle-piece';
        list.push({
            key: id || label,
            label,
            icon: iconClass.includes('fa-solid') || iconClass.includes('fa-regular') || iconClass.includes('fa-brands')
                ? iconClass
                : `fa-solid ${iconClass}`,
            toggleEl: toggle,
            iconEl: icon || toggle,
        });
    }
    return list;
}

export function getRailQuickTools() {
    const { tt, community } = collectInputMenuEntries();
    const topbar = collectThirdPartyTopbarTools();
    return {
        tt: tt.map(x => ({ key: x.key, label: x.label, icon: x.icon, source: 'tt' })),
        community: community.map(x => ({ key: x.key, label: x.label, icon: x.icon, source: 'community' })),
        topbar: topbar.map(x => ({ key: x.key, label: x.label, icon: x.icon, source: 'topbar' })),
    };
}

export function triggerRailQuickTool(source, key, labelHint = '') {
    if (source === 'topbar') {
        const list = collectThirdPartyTopbarTools();
        const hit = list.find(x => x.key === key) || (labelHint ? list.find(x => x.label === labelHint) : null);
        if (!hit) return false;
        closeWorkspace();
        setMobileHubOpen(false);
        closeRailPopupMenu();
        window.setTimeout(() => {
            if (isHtmlElement(hit.iconEl) && hit.iconEl.isConnected) hit.iconEl.click();
            else if (isHtmlElement(hit.toggleEl) && hit.toggleEl.isConnected) hit.toggleEl.click();
        }, 20);
        return true;
    }

    const { tt, community } = collectInputMenuEntries();
    const pool = source === 'tt' ? tt : community;
    const hit = pool.find(x => x.key === key) || (labelHint ? pool.find(x => x.label === labelHint) : null);
    if (!hit) return false;

    closeWorkspace();
    setMobileHubOpen(false);
    closeRailPopupMenu();
    window.setTimeout(() => {
        if (isHtmlElement(hit.targetEl) && hit.targetEl.isConnected) {
            hit.targetEl.click();
        } else if (typeof hit.fallback === 'function') {
            void hit.fallback().catch(err => {
                log('执行快捷工具失败:', hit.label, err);
                globalThis.toastr?.error?.(`打开「${hit.label}」失败：${err?.message ?? err}`);
            });
        }
    }, 20);
    return true;
}

function syncCommunityMenuButtonVisibility() {
    if (!railExtMenuBtn) return;
    const { community } = collectInputMenuEntries();
    railExtMenuBtn.hidden = community.length === 0;
    if (railExtMenuBtn.hidden && activeRailMenu === 'community') {
        closeRailPopupMenu();
    }
}

function scheduleSyncInputMenuButtons() {
    if (inputMenuSyncRaf) return;
    inputMenuSyncRaf = requestAnimationFrame(() => {
        inputMenuSyncRaf = 0;
        syncCommunityMenuButtonVisibility();
        if (activeRailMenu) renderRailPopupMenu(activeRailMenu);
    });
}

function clearInputMenuRetryTimers() {
    for (const timer of inputMenuRetryTimers) clearTimeout(timer);
    inputMenuRetryTimers = [];
}

function bindInputMenuObserver() {
    inputMenuObserver?.disconnect();
    inputMenuObserver = null;
    observedInputMenus.clear();
    clearInputMenuRetryTimers();
    if (typeof MutationObserver !== 'function') return;

    const attachTargets = () => {
        const extMenu = document.getElementById('extensionsMenu');
        const optionsMenu = document.getElementById('options');
        const targets = [extMenu, optionsMenu].filter(el => el instanceof HTMLElement);
        if (targets.length > 0) {
            if (!inputMenuObserver) {
                inputMenuObserver = new MutationObserver(() => scheduleSyncInputMenuButtons());
            }
            for (const t of targets) {
                if (observedInputMenus.has(t)) continue;
                inputMenuObserver.observe(t, {
                    childList: true,
                    subtree: true,
                    attributes: true,
                    attributeFilter: ['style', 'class', 'hidden'],
                });
                observedInputMenus.add(t);
            }
            syncCommunityMenuButtonVisibility();
        }
        return Boolean(extMenu && optionsMenu);
    };

    if (!attachTargets()) {
        // #extensionsMenu 是在 extensions.js 异步模板渲染后才追加到 body 的，若先只找到 #options 仍须延迟补挂 #extensionsMenu
        for (const delay of [800, 2000, 4000]) {
            const id = window.setTimeout(() => {
                if (!rail) return;
                attachTargets();
                syncCommunityMenuButtonVisibility();
            }, delay);
            inputMenuRetryTimers.push(id);
        }
    }
}

/* ------------------------------------------------------------------ */
/* 首页纵向弹出菜单（TT 按钮 & 社区扩展按钮） + 手机底栏整合弹窗          */
/* ------------------------------------------------------------------ */

/** 首页「TT 工具」打开 TauriTavern 设置弹窗（兼容 Panel Runtime 休眠与动态主题保存异步读取 #themes） */
async function openTauriTavernSettingsFromRail() {
    if (ttSettingsOpening) return;
    if (ttSettingsReparkTimer) {
        clearTimeout(ttSettingsReparkTimer);
        ttSettingsReparkTimer = 0;
    }

    ttSettingsOpening = true;
    let fellBackToClick = false;

    try {
        // 兼容契约 #7：仅在 #themes 因休眠未挂载且 #user-settings-block 仍在文档树内时临时唤醒槽位
        if (!(document.getElementById('themes') instanceof HTMLSelectElement)) {
            const mgr = globalThis.__TAURITAVERN_PANEL_RUNTIME__;
            const panel = document.getElementById('user-settings-block');
            const slotId = panel?.dataset?.ttRuntimeSlotId;
            if (mgr && panel instanceof HTMLElement && panel.isConnected && typeof slotId === 'string' && slotId) {
                try {
                    mgr.setVisible?.(slotId, true);
                    mgr.reconcile?.();
                    ttSettingsWokeSlotId = slotId;
                } catch (err) {
                    log('唤醒用户设置槽位失败:', err);
                }
            }
        }

        let openTauriTavernSettingsPopup = null;
        let runTaskOrPopup = null;
        try {
            const [settingsMod, popupUtilsMod] = await Promise.all([
                import('/scripts/tauri/setting/setting-panel/settings-popup.js'),
                import('/scripts/tauri/setting/setting-panel/popup-utils.js').catch(() => null),
            ]);
            if (typeof settingsMod?.openTauriTavernSettingsPopup !== 'function') {
                throw new Error('未找到 TauriTavern 设置入口');
            }
            openTauriTavernSettingsPopup = settingsMod.openTauriTavernSettingsPopup;
            if (typeof popupUtilsMod?.runTaskOrPopup === 'function') {
                runTaskOrPopup = popupUtilsMod.runTaskOrPopup;
            }
        } catch (importErr) {
            const nativeBtn = document.getElementById('tauritavern_settings_button');
            if (nativeBtn instanceof HTMLElement && nativeBtn.isConnected) {
                fellBackToClick = true;
                ttSettingsWokeSlotId = '';
                nativeBtn.click();
                return;
            }
            throw importErr;
        }

        if (runTaskOrPopup) {
            await runTaskOrPopup(() => openTauriTavernSettingsPopup());
        } else {
            await openTauriTavernSettingsPopup();
        }
    } finally {
        ttSettingsOpening = false;
        if (ttSettingsWokeSlotId && !fellBackToClick) {
            ttSettingsReparkTimer = window.setTimeout(() => {
                ttSettingsReparkTimer = 0;
                const slotId = ttSettingsWokeSlotId;
                ttSettingsWokeSlotId = '';
                if (!slotId || ttSettingsOpening) return;
                const curPanel = document.getElementById('user-settings-block');
                if (!(curPanel instanceof HTMLElement) || !curPanel.isConnected) return;
                if (curPanel.classList.contains('openDrawer') || curPanel.classList.contains('st-ws-hosted')) return;
                if (document.querySelector('dialog.tt-tauritavern-panel-popup[open]')) return;
                try {
                    globalThis.__TAURITAVERN_PANEL_RUNTIME__?.setVisible?.(slotId, false);
                } catch {
                    /* 忽略未注册或已销毁的槽位 */
                }
            }, 600);
        }
    }
}

function closeRailPopupMenu() {
    activeRailMenu = null;
    railMenuItems = [];
    if (railPopupMenu) {
        railPopupMenu.classList.remove('is-open');
        railPopupMenu.setAttribute('aria-hidden', 'true');
        railPopupMenu.innerHTML = '';
    }
    railTtBtn?.classList.remove('is-active');
    railExtMenuBtn?.classList.remove('is-active');
}

function setMobileHubOpen(open) {
    if (!rail) return;
    const next = Boolean(open);
    if (next) {
        closeRailPopupMenu();
        syncDrawerShortLabels();
    }
    rail.classList.toggle('is-mob-hub-open', next);
    railMobHubBtn?.classList.toggle('is-active', next);
    if (next) scheduleSyncThemeChrome();
}

function renderRailPopupMenu(kind) {
    if (!railPopupMenu) return;
    const { tt, community } = collectInputMenuEntries();
    const items = kind === 'tt' ? tt : community;
    railMenuItems = items;

    const title = kind === 'tt' ? 'TauriTavern 工具' : '扩展快捷菜单';
    railPopupMenu.innerHTML = `
        <div class="st-rm-head">
            <span>${esc(title)}</span>
        </div>
        <div class="st-rm-list">
            ${
                items.length === 0
                    ? `<div class="st-rm-empty">暂无可用项</div>`
                    : items
                          .map(
                              (item, i) => `
                          <button type="button" class="st-rm-item" data-rm-idx="${i}" title="${esc(item.label)}">
                              <i class="${esc(item.icon)} fa-fw" aria-hidden="true"></i>
                              <span>${esc(item.label)}</span>
                          </button>`,
                          )
                          .join('')
            }
        </div>`;

    // 定位：桌面端紧贴左侧栏右沿底部，手机端贴底栏正上方对齐触发按钮
    const anchorBtn = kind === 'tt' ? railTtBtn : railExtMenuBtn;
    const isMob = window.innerWidth <= 768;
    railPopupMenu.style.removeProperty('top');
    railPopupMenu.style.removeProperty('bottom');
    railPopupMenu.style.removeProperty('left');
    railPopupMenu.style.removeProperty('right');

    if (isMob) {
        railPopupMenu.style.bottom = '66px';
        if (anchorBtn) {
            const rect = anchorBtn.getBoundingClientRect();
            const menuW = 216;
            const idealLeft = rect.left + rect.width / 2 - menuW / 2;
            const clampedLeft = Math.max(8, Math.min(window.innerWidth - menuW - 8, Math.round(idealLeft)));
            railPopupMenu.style.left = `${clampedLeft}px`;
        } else {
            railPopupMenu.style.right = '10px';
        }
    } else {
        railPopupMenu.style.left = 'calc(var(--st-rail-w, 64px) + 8px)';
        if (anchorBtn) {
            const rect = anchorBtn.getBoundingClientRect();
            const bottomDist = Math.max(12, Math.round(window.innerHeight - rect.bottom));
            railPopupMenu.style.bottom = `${bottomDist}px`;
        } else {
            railPopupMenu.style.bottom = '14px';
        }
    }
}

function toggleRailPopupMenu(kind) {
    if (activeRailMenu === kind) {
        closeRailPopupMenu();
        return;
    }
    setMobileHubOpen(false);
    activeRailMenu = kind;
    railTtBtn?.classList.toggle('is-active', kind === 'tt');
    railExtMenuBtn?.classList.toggle('is-active', kind === 'community');
    renderRailPopupMenu(kind);
    railPopupMenu?.classList.add('is-open');
    railPopupMenu?.setAttribute('aria-hidden', 'false');
}

function syncDrawerShortLabels() {
    const holder = document.getElementById('top-settings-holder');
    if (!holder) return;
    for (const drawer of holder.querySelectorAll(':scope > .drawer')) {
        const toggle = drawer.querySelector(':scope > .drawer-toggle');
        if (!isHtmlElement(toggle)) continue;
        if (CORE_DRAWER_LABELS[drawer.id]) {
            toggle.dataset.btuLabel = CORE_DRAWER_LABELS[drawer.id];
            toggle.dataset.btuLabelFull = CORE_DRAWER_FULL_LABELS[drawer.id] || CORE_DRAWER_LABELS[drawer.id];
            continue;
        }
        const icon = toggle.querySelector('.drawer-icon');
        const raw = String(
            icon?.getAttribute('title') ||
                toggle.getAttribute('title') ||
                icon?.getAttribute('aria-label') ||
                drawer.id ||
                '插件',
        )
            .replace(/[\r\n].*$/, '')
            .trim();
        toggle.dataset.btuLabel = raw ? raw.slice(0, 5) : '插件';
        toggle.dataset.btuLabelFull = raw ? raw.slice(0, 22) : '扩展插件';
    }
}

function syncMobileHubLayoutPref(prefs = getPrefs()) {
    if (!rail) return;
    rail.dataset.mobHubLayout = prefs.mobHubLayout === 'list' ? 'list' : 'grid';
}

function handleDocumentOutsideClick(event) {
    const target = event.target;
    if (!isDomNode(target)) return;
    if (activeRailMenu) {
        if (!railPopupMenu?.contains(target) && !railTtBtn?.contains(target) && !railExtMenuBtn?.contains(target)) {
            closeRailPopupMenu();
        }
    }
    if (rail?.classList.contains('is-mob-hub-open')) {
        if (!rail.contains(target)) {
            setMobileHubOpen(false);
        }
    }
}

/* ------------------------------------------------------------------ */
/* 同步左侧栏 / 右下栏激活态                                            */
/* ------------------------------------------------------------------ */

function syncRailFavVisibility(count = getFavoritesCount()) {
    const enabled = getPrefs().showWorkspaceFavorites !== false;
    if (railFavBtn) {
        railFavBtn.hidden = !enabled;
        const badge = railFavBtn.querySelector('.st-rail-fav-cnt');
        if (badge) {
            badge.textContent = count > 0 ? String(count) : '';
            badge.hidden = count <= 0;
        }
    }
    if (readFavBtn) {
        readFavBtn.hidden = !enabled;
    }
}

export function syncRailHighlight(activeModule = getActiveWorkspaceModule()) {
    const onShelf = document.body.classList.contains('st-shelf-open');
    if (railShelfBtn) {
        railShelfBtn.classList.toggle('is-active', onShelf && !activeModule);
    }
    if (railFavBtn) {
        railFavBtn.classList.toggle('is-active', activeModule === FAVORITES_MODULE_ID);
    }
    if (readFavBtn) {
        readFavBtn.classList.toggle('is-active', activeModule === FAVORITES_MODULE_ID);
    }
    if (railSettingsBtn) {
        railSettingsBtn.classList.toggle('is-active', activeModule === 'st-ui-settings');
    }
    if (readSettingsBtn) {
        readSettingsBtn.classList.toggle('is-active', activeModule === 'st-ui-settings');
    }
    if (railMobHubBtn) {
        const isCoreMod = Boolean(activeModule && activeModule !== 'st-ui-settings');
        railMobHubBtn.classList.toggle('has-active-mod', isCoreMod);
    }

    const holder = document.getElementById('top-settings-holder');
    if (!holder) return;

    for (const drawer of holder.querySelectorAll(':scope > .drawer')) {
        if (!BUILTIN_DRAWER_IDS.has(drawer.id)) continue;
        const icon = drawer.querySelector(':scope > .drawer-toggle .drawer-icon');
        if (!icon) continue;
        const isTarget =
            (drawer.id === 'WI-SP-button' && (activeModule === 'worldinfo' || activeModule === 'WI-SP-button')) ||
            drawer.id === activeModule;
        icon.classList.toggle('openIcon', isTarget);
        icon.classList.toggle('closedIcon', !isTarget);
    }
    scheduleSyncThemeChrome();
}

export function closeThirdPartyNativeDrawers() {
    const holder = document.getElementById('top-settings-holder');
    if (!holder) return false;
    let closedAny = false;
    for (const drawer of holder.querySelectorAll(':scope > .drawer')) {
        if (BUILTIN_DRAWER_IDS.has(drawer.id)) continue;
        const panel = drawer.querySelector(':scope > .drawer-content.openDrawer');
        if (isHtmlElement(panel)) {
            panel.classList.remove('openDrawer');
            panel.classList.add('closedDrawer');
            panel.style.removeProperty('display');
            closedAny = true;
        }
        const icon = drawer.querySelector(':scope > .drawer-toggle .drawer-icon.openIcon');
        if (icon) {
            icon.classList.remove('openIcon');
            icon.classList.add('closedIcon');
        }
    }
    return closedAny;
}

export function closeActiveWorkspace() {
    closeWorkspace();
}

function isElCurrentlyVisible(el) {
    if (!isHtmlElement(el) || !el.isConnected) return false;
    try {
        const cs = getComputedStyle(el);
        if (cs.display === 'none' || cs.visibility === 'hidden') return false;
        const rect = el.getBoundingClientRect();
        return rect.width > 0 && rect.height > 0;
    } catch {
        return false;
    }
}

function findOverlayCloseControl(root) {
    const closeSelectors = [
        'button[aria-label*="close" i]',
        'button[aria-label*="关闭"]',
        '[title*="关闭"]',
        '[title*="close" i]',
        '[data-action="close"]',
        '[data-dismiss="modal"]',
        '.modal-close',
        '.popup-close',
        '.dialog-close',
        '.close-btn',
        '.close-button',
        'button[class*="close" i]',
    ].join(', ');
    for (const btn of root.querySelectorAll(closeSelectors)) {
        if (isHtmlElement(btn) && isElCurrentlyVisible(btn)) return btn;
    }
    for (const ico of root.querySelectorAll('.fa-xmark, .fa-times, .fa-close')) {
        const clickable = ico.closest('button, [role="button"], .menu_button, span, div');
        if (isHtmlElement(clickable) && clickable !== root && isElCurrentlyVisible(clickable)) {
            const r = clickable.getBoundingClientRect();
            if (r.width <= 64 && r.height <= 64) return clickable;
        }
    }
    return null;
}

function attachAutoUnhideOnClassChange(el) {
    if (!isHtmlElement(el) || typeof MutationObserver !== 'function') return;
    overlayRestoreObservers.get(el)?.disconnect();
    const obs = new MutationObserver(() => {
        if (!el.isConnected) {
            obs.disconnect();
            overlayRestoreObservers.delete(el);
            return;
        }
        // 插件后续在阅读页通过切换 class 重新打开弹窗时，自动撤掉兜底隐藏，保证可正常再次打开
        if (el.style.display === 'none') {
            el.style.removeProperty('display');
        }
        obs.disconnect();
        overlayRestoreObservers.delete(el);
    });
    obs.observe(el, { attributes: true, attributeFilter: ['class'] });
    overlayRestoreObservers.set(el, obs);
}

const LEGACY_POPUP_PAIRS = [
    ['dialogue_popup', 'dialogue_popup_cancel'],
    ['select_chat_popup', 'select_chat_cross'],
    ['character_popup', 'character_cross'],
    ['logprobsViewer', 'logprobsViewerClose'],
];

const LEGACY_SHADOW_IDS = [
    'shadow_popup',
    'shadow_select_chat_popup',
    'shadow_character_popup',
    'options',
    'extensionsMenu',
    'character_context_menu',
];

const NATIVE_POPUP_SINGLETON_IDS = new Set([
    ...LEGACY_POPUP_PAIRS.map(([hostId]) => hostId),
    ...LEGACY_SHADOW_IDS,
]);

function getOverlayNodeSignature(el) {
    if (!isHtmlElement(el)) return '';
    return `${el.id ? `${el.id}:` : ''}${String(el.textContent || '').trim().slice(0, 64)}`;
}

function findBlockingOverlayCandidates() {
    const vw = window.innerWidth || 1;
    const vh = window.innerHeight || 1;
    const roots = [document.body, document.getElementById('sheld')].filter(Boolean);
    const blockingCandidates = [];

    for (const parent of roots) {
        for (const el of [...parent.children]) {
            if (!isHtmlElement(el)) continue;
            if (NON_VISUAL_TAGS.has(el.tagName)) continue;
            if (OWN_OVERLAY_IDS.has(el.id) || NATIVE_CORE_IDS.has(el.id)) continue;
            if (el.dataset.btuFloatManaged === '1') continue;

            let cs;
            try {
                cs = getComputedStyle(el);
            } catch {
                continue;
            }
            if (cs.display === 'none' || cs.visibility === 'hidden' || cs.pointerEvents === 'none') continue;

            const rect = el.getBoundingClientRect();
            if (rect.width < 20 || rect.height < 20) continue;

            const coversViewport = rect.width >= vw * 0.72 && rect.height >= vh * 0.72;
            const isFixedOrFullAbs = cs.position === 'fixed' || (cs.position === 'absolute' && coversViewport);
            if (!isFixedOrFullAbs) continue;

            const idAndClass = `${el.id || ''} ${typeof el.className === 'string' ? el.className : ''}`;
            const isSemanticModal =
                el.getAttribute('role') === 'dialog' ||
                el.getAttribute('aria-modal') === 'true' ||
                (/(modal|backdrop|overlay|popup|dialog|mask|lightbox|settings[-_]?panel|drawer)/i.test(idAndClass) &&
                    rect.width >= 200 &&
                    rect.height >= 150);

            if (coversViewport || isSemanticModal) {
                blockingCandidates.push({ el, coversViewport });
            }
        }
    }
    return blockingCandidates;
}

function collectVisibleThirdPartyOverlays() {
    const snap = new Map();
    for (const dlg of document.querySelectorAll('dialog[open]')) {
        if (!isHtmlElement(dlg) || OWN_OVERLAY_IDS.has(dlg.id)) continue;
        snap.set(dlg, getOverlayNodeSignature(dlg));
    }
    for (const id of NATIVE_POPUP_SINGLETON_IDS) {
        const el = document.getElementById(id);
        if (isHtmlElement(el) && isElCurrentlyVisible(el)) {
            snap.set(el, getOverlayNodeSignature(el));
        }
    }
    for (const closeBtn of document.querySelectorAll('#movingDivs .floating_panel_close')) {
        if (!isHtmlElement(closeBtn) || !isElCurrentlyVisible(closeBtn)) continue;
        const panel = closeBtn.closest('#movingDivs > *') || closeBtn;
        if (isHtmlElement(panel) && !snap.has(panel)) {
            snap.set(panel, getOverlayNodeSignature(panel));
        }
    }
    for (const { el } of findBlockingOverlayCandidates()) {
        if (!snap.has(el)) {
            snap.set(el, getOverlayNodeSignature(el));
        }
    }
    return snap;
}

/**
 * 通用底层清理：从第 0 页（书架）进入角色卡/临时聊天时，清理残留的酒馆原生弹窗、浮动窗口与社区插件阻塞遮罩，
 * 防止第 0 页误触发或未完全渲染的第三方弹窗/暗色遮罩残留在阅读页上方造成页面无法操作。
 * 严格遵循通用底层策略：不针对任何单个插件做特判，优先优雅触发关闭，失败才做可逆非破坏性隐藏。
 *
 * 参数 `{ onlySnapshots }`:
 *   - 第 0 页离开前直接调用无参版本，同步清场并返回清理前的第 0 页弹窗快照；
 *   - 切换角色/存档完成后的 rAF 复检必须传入该快照：仅清理切卡前已存在但尚未退场的第 0 页残留弹窗，
 *     绝不误关切卡期间由酒馆或酒馆助手（如角色卡内嵌脚本/正则导入确认框）新弹出的原生弹窗。
 */
export function dismissStaleThirdPartyOverlays({ onlySnapshots = null } = {}) {
    const hasScope = onlySnapshots instanceof Map;
    const preSnapshot = hasScope ? null : collectVisibleThirdPartyOverlays();
    const matchesStaleScope = el => {
        if (!hasScope) return true;
        if (!isHtmlElement(el) || !onlySnapshots.has(el)) return false;
        // 常驻单例弹窗若已被前一步关闭并被后续流程以新内容复用，禁止误关
        if (NATIVE_POPUP_SINGLETON_IDS.has(el.id)) {
            return onlySnapshots.get(el) === getOverlayNodeSignature(el);
        }
        return true;
    };

    setMobileHubOpen(false);
    closeRailPopupMenu();
    closeThirdPartyNativeDrawers();

    // 1. 清理打开的原生 <dialog open>（Popup v2 及所有复用 <dialog> 的社区扩展）
    for (const dlg of [...document.querySelectorAll('dialog[open]')]) {
        if (OWN_OVERLAY_IDS.has(dlg.id) || !matchesStaleScope(dlg)) continue;
        try {
            const closeBtn = dlg.querySelector('.popup-button-close, .popup-button-cancel');
            if (isHtmlElement(closeBtn) && isElCurrentlyVisible(closeBtn)) {
                closeBtn.click();
            } else if (typeof dlg.close === 'function') {
                dlg.close();
            }
        } catch {
            /* 忽略 */
        }
    }

    // 2. 清理酒馆旧版全局弹窗、菜单与 #movingDivs 浮动窗
    for (const [hostId, btnId] of LEGACY_POPUP_PAIRS) {
        const host = document.getElementById(hostId);
        if (host && isElCurrentlyVisible(host) && matchesStaleScope(host)) {
            const btn = document.getElementById(btnId);
            if (isHtmlElement(btn) && isElCurrentlyVisible(btn)) {
                try {
                    btn.click();
                } catch {
                    /* 忽略 */
                }
            }
        }
    }
    for (const shadowId of LEGACY_SHADOW_IDS) {
        const el = document.getElementById(shadowId);
        if (el && isElCurrentlyVisible(el) && matchesStaleScope(el)) {
            el.style.display = 'none';
        }
    }
    for (const closeBtn of [...document.querySelectorAll('#movingDivs .floating_panel_close')]) {
        if (!isHtmlElement(closeBtn) || !isElCurrentlyVisible(closeBtn)) continue;
        const panel = closeBtn.closest('#movingDivs > *') || closeBtn;
        if (!matchesStaleScope(panel)) continue;
        try {
            closeBtn.click();
        } catch {
            /* 忽略 */
        }
    }

    // 3. 通用扫描 document.body 与 #sheld 下滞留的社区插件阻塞遮罩/弹窗容器
    const blockingCandidates = findBlockingOverlayCandidates().filter(({ el }) => matchesStaleScope(el));

    if (blockingCandidates.length > 0) {
        try {
            document.dispatchEvent(
                new KeyboardEvent('keydown', { key: 'Escape', code: 'Escape', keyCode: 27, bubbles: true, cancelable: true }),
            );
        } catch {
            /* 忽略 */
        }
    }

    for (const { el, coversViewport } of blockingCandidates) {
        if (!isElCurrentlyVisible(el)) continue;

        // 阶段一：优先尝试插件自身关闭按钮与 Escape / 遮罩点击，保持插件内部状态一致
        const closeCtrl = findOverlayCloseControl(el);
        if (closeCtrl) {
            try {
                closeCtrl.click();
            } catch {
                /* 忽略 */
            }
        }
        if (isElCurrentlyVisible(el)) {
            try {
                el.dispatchEvent(
                    new KeyboardEvent('keydown', { key: 'Escape', code: 'Escape', keyCode: 27, bubbles: true, cancelable: true }),
                );
            } catch {
                /* 忽略 */
            }
        }
        if (isElCurrentlyVisible(el) && coversViewport) {
            try {
                el.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
            } catch {
                /* 忽略 */
            }
        }

        // 阶段二：若仍滞留阻塞视口，先尝试撤掉常见显隐类名，仍可见则可逆地设置 display:none 并挂一次性恢复监听
        if (isElCurrentlyVisible(el)) {
            el.classList.remove('open', 'is-open', 'show', 'active', 'visible', 'modal-open');
            if (isElCurrentlyVisible(el)) {
                el.style.display = 'none';
                attachAutoUnhideOnClassChange(el);
            }
        }
    }

    // 4. 解除可能被滞留弹窗锁死的页面滚动或交互屏蔽（若当前存在切卡新弹出的交互弹窗则保持模态不强解）
    const hasFreshPostLoadModal =
        hasScope &&
        ([...document.querySelectorAll('dialog[open]')].some(
            d => !OWN_OVERLAY_IDS.has(d.id) && !onlySnapshots.has(d),
        ) ||
            LEGACY_POPUP_PAIRS.some(([hostId]) => {
                const el = document.getElementById(hostId);
                return el && isElCurrentlyVisible(el) && !matchesStaleScope(el);
            }));

    if (!hasFreshPostLoadModal) {
        document.body.classList.remove('modal-open', 'no-scroll', 'overflow-hidden');
        if (document.body.style.overflow === 'hidden') document.body.style.removeProperty('overflow');
        if (document.documentElement.style.overflow === 'hidden') document.documentElement.style.removeProperty('overflow');
        const sheld = document.getElementById('sheld');
        if (sheld instanceof HTMLElement) {
            if (sheld.hasAttribute('inert')) sheld.removeAttribute('inert');
            if (sheld.style.pointerEvents === 'none') sheld.style.removeProperty('pointer-events');
        }
    }

    if (preSnapshot) {
        // 已成功关闭的原生常驻单例容器移出残留名单，确保进卡后酒馆/扩展复用时不被误判为第 0 页滞留
        for (const el of [...preSnapshot.keys()]) {
            if (NATIVE_POPUP_SINGLETON_IDS.has(el.id) && !isElCurrentlyVisible(el)) {
                preSnapshot.delete(el);
            }
        }
        return preSnapshot;
    }
    return null;
}

/** 供系统返回键关闭首页底栏整合弹窗或 TT / 社区扩展纵向菜单 */
export function handleChromeBack() {
    if (activeRailMenu) {
        closeRailPopupMenu();
        return true;
    }
    if (rail?.classList.contains('is-mob-hub-open')) {
        setMobileHubOpen(false);
        return true;
    }
    return false;
}

/* ------------------------------------------------------------------ */
/* PC 窄屏与手机端阅读页：左右两栏同步贴边折叠 + 静置渐隐 + 首次引导      */
/* ------------------------------------------------------------------ */

function getReaderLayoutSignature(prefs = getPrefs(), { compact = false, isPcViewport = false } = {}) {
    if (!compact) {
        return [
            'pc',
            prefs.pcReadNavDir,
            prefs.pcReadNavV,
            prefs.pcReadNavH,
            prefs.pcReadSetDir,
            prefs.pcReadSetV,
            prefs.pcReadSetH,
        ].join('|');
    }
    if (isPcViewport) {
        return [
            'pc-edge',
            prefs.mobReadTabSide,
            prefs.mobReadTabOffset,
            prefs.pcReadNavDir,
            prefs.pcReadNavV,
            prefs.pcReadNavH,
            prefs.pcReadSetDir,
            prefs.pcReadSetV,
            prefs.pcReadSetH,
        ].join('|');
    }
    return [
        'mob',
        prefs.mobReadTabSide,
        prefs.mobReadTabOffset,
        prefs.mobReadNavDir,
        prefs.mobReadNavV,
        prefs.mobReadNavH,
        prefs.mobReadSetDir,
        prefs.mobReadSetV,
        prefs.mobReadSetH,
    ].join('|');
}

function measureReaderViewport() {
    const vw = Math.max(260, window.innerWidth || document.documentElement.clientWidth || 390);
    const vh = Math.max(320, window.innerHeight || document.documentElement.clientHeight || 780);
    let topInset = 0;
    let bottomInset = 0;
    if (readLeft) {
        try {
            const cs = getComputedStyle(readLeft);
            const t = Number.parseFloat(cs.scrollMarginTop);
            const b = Number.parseFloat(cs.scrollMarginBottom);
            if (Number.isFinite(t)) topInset = Math.max(0, t);
            if (Number.isFinite(b)) bottomInset = Math.max(0, b);
        } catch {
            /* 忽略 */
        }
    }
    const formSheld = document.getElementById('form_sheld');
    const formRect = formSheld?.getBoundingClientRect();
    const formTop = formRect && formRect.height > 0 && formRect.top > 120 ? formRect.top : vh - bottomInset;

    const sheld = document.getElementById('sheld');
    const sheldRect = sheld?.getBoundingClientRect();
    const sheldLeft = sheldRect && sheldRect.width >= 120 ? sheldRect.left : Math.round(vw * 0.2);
    const sheldRight = sheldRect && sheldRect.width >= 120 ? sheldRect.right : Math.round(vw * 0.8);

    const holder = document.getElementById('top-settings-holder');
    const drawerCount = holder ? holder.querySelectorAll(':scope > .drawer').length : 9;
    const setCount = Math.max(4, drawerCount + 1);
    const allNavBtns = readLeft?.querySelectorAll('.st-rl-btn').length || 5;
    const navCount = edgeMode ? allNavBtns : Math.max(3, allNavBtns - 1);

    return {
        viewport: { width: vw, height: vh, topInset, bottomInset, formTop, sheldLeft, sheldRight },
        measures: { navCount, setCount, usePcBars: vw > 768 },
    };
}

function clearReaderLayoutStyles() {
    if (readLeft) {
        delete readLeft.dataset.dir;
        delete readLeft.dataset.edgeSide;
        for (const prop of [
            '--st-rl-left',
            '--st-rl-right',
            '--st-rl-top',
            '--st-rl-bottom',
            '--st-rl-max-w',
            '--st-rl-max-h',
        ]) {
            readLeft.style.removeProperty(prop);
        }
    }
    if (readRight) {
        delete readRight.dataset.dir;
        for (const prop of [
            '--st-rr-left',
            '--st-rr-right',
            '--st-rr-top',
            '--st-rr-bottom',
            '--st-rr-max-w',
            '--st-rr-max-h',
        ]) {
            readRight.style.removeProperty(prop);
        }
    }
}

function applyReaderBarCoords(
    el,
    prefix,
    rect,
    { isEar = false, vw = window.innerWidth, vh = window.innerHeight, anchorRightVertical = true } = {},
) {
    if (!el || !rect) return;
    if (isEar) {
        const isRight = rect.side === 'right';
        const isBottom = rect.side === 'bottom';
        const bottomPx = Math.max(0, Math.round(vh - (rect.y + rect.h)));
        el.style.setProperty(`--${prefix}-left`, isRight ? 'auto' : `${rect.x}px`);
        el.style.setProperty(`--${prefix}-right`, isRight ? '0px' : 'auto');
        el.style.setProperty(`--${prefix}-top`, isBottom ? 'auto' : `${rect.y}px`);
        el.style.setProperty(`--${prefix}-bottom`, isBottom ? `${bottomPx}px` : 'auto');
        return;
    }
    const useRight =
        (rect.dir === 'horizontal' && rect.hAlign === 'right') ||
        (anchorRightVertical && rect.dir === 'vertical' && rect.hAlign === 'right');
    const useBottom = rect.v === 'bottom';
    const rightPx = Math.max(8, Math.round(vw - (rect.x + rect.w)));
    const bottomPx = Math.max(10, Math.round(vh - (rect.y + rect.h)));
    el.style.setProperty(`--${prefix}-left`, useRight ? 'auto' : `${rect.x}px`);
    el.style.setProperty(`--${prefix}-right`, useRight ? `${rightPx}px` : 'auto');
    el.style.setProperty(`--${prefix}-top`, useBottom ? 'auto' : `${rect.y}px`);
    el.style.setProperty(`--${prefix}-bottom`, useBottom ? `${bottomPx}px` : 'auto');
    el.style.setProperty(`--${prefix}-max-w`, `${rect.maxW}px`);
    el.style.setProperty(`--${prefix}-max-h`, `${rect.maxH}px`);
}

function updateReaderLayout(prefs = getPrefs()) {
    if (!readLeft || !readRight) {
        lastMobLayout = null;
        clearReaderLayoutStyles();
        return;
    }

    const { viewport, measures } = measureReaderViewport();

    if (!edgeMode) {
        const layout = solveDesktopReaderLayout(prefs, viewport, measures);
        lastMobLayout = layout;
        delete readLeft.dataset.edgeSide;
        readLeft.dataset.dir = layout.nav.dir;
        readRight.dataset.dir = layout.set.dir;

        applyReaderBarCoords(readLeft, 'st-rl', layout.nav, {
            isEar: false,
            vw: viewport.width,
            vh: viewport.height,
            anchorRightVertical: false,
        });
        applyReaderBarCoords(readRight, 'st-rr', layout.set, {
            isEar: false,
            vw: viewport.width,
            vh: viewport.height,
            anchorRightVertical: false,
        });
        readLeft.style.setProperty('--st-read-left-x', `${layout.nav.x}px`);
        readRight.style.setProperty('--st-read-right-x', `${layout.set.x}px`);
        return;
    }

    const layout = solveMobileReaderLayout(prefs, viewport, measures);
    lastMobLayout = layout;

    readLeft.dataset.edgeSide = layout.ear.side;
    if (edgeCollapsed) {
        delete readLeft.dataset.dir;
        applyReaderBarCoords(readLeft, 'st-rl', layout.ear, {
            isEar: true,
            vw: viewport.width,
            vh: viewport.height,
        });
    } else {
        readLeft.dataset.dir = layout.nav.dir;
        applyReaderBarCoords(readLeft, 'st-rl', layout.nav, {
            isEar: false,
            vw: viewport.width,
            vh: viewport.height,
            anchorRightVertical: true,
        });
    }

    readRight.dataset.dir = layout.set.dir;
    applyReaderBarCoords(readRight, 'st-rr', layout.set, {
        isEar: false,
        vw: viewport.width,
        vh: viewport.height,
        anchorRightVertical: true,
    });
}

function scheduleIdleFade() {
    clearTimeout(idleFadeTimer);
    readLeft?.classList.remove('is-idle');
    if (edgeMode && edgeCollapsed) {
        idleFadeTimer = window.setTimeout(() => {
            if (edgeMode && edgeCollapsed) readLeft?.classList.add('is-idle');
        }, 2500);
    }
}

function applyEdgeCollapseState() {
    if (!readLeft || !readRight) return;
    document.body.classList.toggle('st-read-edge-mode', edgeMode);

    if (!edgeMode) {
        clearTimeout(idleFadeTimer);
        document.body.classList.remove('st-read-edge-collapsed');
        readLeft.classList.remove('is-collapsed', 'is-idle', 'is-guided');
        readRight.classList.remove('is-collapsed');
        updateReaderLayout();
        if (activeHintMode === 'mob') hideReadHint(false);
        refreshFloatingWidgets();
        return;
    }

    document.body.classList.toggle('st-read-edge-collapsed', edgeCollapsed);
    readLeft.classList.toggle('is-collapsed', edgeCollapsed);
    readRight.classList.toggle('is-collapsed', edgeCollapsed);
    updateReaderLayout();
    scheduleIdleFade();
    if (!edgeCollapsed) {
        refreshFloatingWidgets();
        scheduleSyncThemeChrome();
    }
}

function setEdgeCollapsed(collapsed) {
    if (!edgeMode) return;
    edgeCollapsed = Boolean(collapsed);
    applyEdgeCollapseState();
}

function hideReadHint(remember = true) {
    clearTimeout(hintAutoTimer);
    const modeToRemember = activeHintMode || (edgeMode ? 'mob' : 'pc');
    activeHintMode = null;
    if (readHint) readHint.classList.remove('is-show');
    readLeft?.classList.remove('is-guided');
    if (remember) {
        try {
            localStorage.setItem(modeToRemember === 'mob' ? MOB_HINT_KEY : PC_HINT_KEY, '1');
        } catch {
            /* 忽略 */
        }
    }
}

function maybeShowReadHint() {
    if (!readHint || document.body.classList.contains('st-shelf-open')) return;
    const mode = edgeMode ? 'mob' : 'pc';
    let seen = false;
    try {
        seen =
            mode === 'mob'
                ? localStorage.getItem(MOB_HINT_KEY) === '1' || localStorage.getItem(LEGACY_MOB_HINT_KEY) === '1'
                : localStorage.getItem(PC_HINT_KEY) === '1';
    } catch {
        seen = false;
    }
    if (seen) return;

    const textEl = readHint.querySelector('.st-read-hint-text');
    if (textEl) {
        textEl.textContent =
            mode === 'mob'
                ? '点击贴边按钮展开工具栏，点击空白处或「收起」隐藏'
                : '阅读导航与酒馆设置栏可自由调整位置与排布';
    }
    activeHintMode = mode;
    readHint.classList.add('is-show');
    readLeft?.classList.toggle('is-guided', mode === 'mob');
    clearTimeout(hintAutoTimer);
    hintAutoTimer = window.setTimeout(() => hideReadHint(true), 8500);
}

function isDoubleTapEligibleTarget(target) {
    if (!isDomElement(target)) return false;
    if (!target.closest('#sheld')) return false;
    if (
        target.closest(
            '#form_sheld, #st-read-left, #st-read-right, #st-workspace, #st-detail, #st-timeline-modal, #st-read-hint, #st-import-modal, #st-update-modal, #st-tag-manager, #st-batch-tag-modal, #st-batch-del-modal, #st-batch-lore-modal, #st-wi-group-modal, #st-wi-transfer-modal, #st-wi-apply-order-modal, #st-wi-del-modal, #st-settings-confirm-modal, dialog[open], .popup, .actionButtonsModal, .drawer-content.openDrawer, [data-btu-float-managed="1"]',
        )
    ) {
        return false;
    }
    if (
        target.closest(
            'a, button, input, textarea, select, label, summary, [role="button"], [contenteditable], audio, video, iframe, .mes_button, .mes_buttons, .swipe_left, .swipe_right, .extraMesButtons, .mes_edit, .mes_edit_buttons, .qr--button, .custom-swipe-arrow',
        )
    ) {
        return false;
    }
    return true;
}

function resetDoubleTapState() {
    doubleTapState.count = 0;
    doubleTapState.lastUpTs = 0;
    doubleTapState.validDown = false;
}

function handleReadDoubleTapDown(event) {
    if (!edgeMode || !edgeCollapsed || document.body.classList.contains('st-shelf-open')) {
        doubleTapState.validDown = false;
        return;
    }
    if (!getPrefs().mobReadDoubleTap) {
        resetDoubleTapState();
        return;
    }
    if (performance.now() < suppressDoubleTapUntil) {
        doubleTapState.validDown = false;
        return;
    }
    if (!event.isPrimary || (event.pointerType === 'mouse' && event.button !== 0)) {
        doubleTapState.validDown = false;
        return;
    }
    if (!isDoubleTapEligibleTarget(event.target)) {
        resetDoubleTapState();
        return;
    }
    const cl = document.body.classList;
    if (cl.contains('st-ws-open') || cl.contains('st-modal-open')) {
        resetDoubleTapState();
        return;
    }
    // 用户先前已有选中文本时，首次点击视为取消选区而非启动双击
    const selStr = window.getSelection?.()?.toString?.().trim() || '';
    if (selStr.length > 0) {
        resetDoubleTapState();
        return;
    }

    doubleTapState.downX = event.clientX;
    doubleTapState.downY = event.clientY;
    doubleTapState.downTime = performance.now();
    doubleTapState.validDown = true;
}

function handleReadDoubleTapUp(event) {
    if (!doubleTapState.validDown) return;
    doubleTapState.validDown = false;

    if (!edgeMode || !edgeCollapsed || document.body.classList.contains('st-shelf-open')) {
        resetDoubleTapState();
        return;
    }
    if (!getPrefs().mobReadDoubleTap || performance.now() < suppressDoubleTapUntil) {
        resetDoubleTapState();
        return;
    }

    const now = performance.now();
    const moved = Math.hypot(event.clientX - doubleTapState.downX, event.clientY - doubleTapState.downY);
    if (moved > 14 || now - doubleTapState.downTime > 360) {
        resetDoubleTapState();
        return;
    }

    const distFromPrev = Math.hypot(event.clientX - doubleTapState.lastX, event.clientY - doubleTapState.lastY);
    if (doubleTapState.count === 1 && now - doubleTapState.lastUpTs <= 290 && distFromPrev <= 28) {
        resetDoubleTapState();
        try {
            window.getSelection?.()?.removeAllRanges?.();
        } catch {
            /* 忽略 */
        }
        hideReadHint(true);
        setEdgeCollapsed(false);
        return;
    }

    doubleTapState.count = 1;
    doubleTapState.lastUpTs = now;
    doubleTapState.lastX = event.clientX;
    doubleTapState.lastY = event.clientY;
}

function handleChatAreaTap(event) {
    if (!edgeMode || edgeCollapsed || document.body.classList.contains('st-shelf-open')) return;
    if (
        event.target.closest(
            '#st-read-left, #st-read-right, #st-workspace, #st-detail, #st-timeline-modal, #st-read-hint, .drawer-content.openDrawer, [data-btu-float-managed="1"]',
        )
    ) {
        return;
    }
    suppressDoubleTapUntil = performance.now() + 420;
    resetDoubleTapState();
    setEdgeCollapsed(true);
}

/**
 * 窄屏/手机端点击被收纳的社区悬浮按钮时：在插件自身 click 回调执行前同步收起两侧栏，
 * 既让开屏幕空间，又确保 #top-settings-holder 先退出布局流，防止插件弹窗误把竖排高度算作顶栏偏移。
 */
function handleManagedFloatClick(event) {
    if (!edgeMode || edgeCollapsed || document.body.classList.contains('st-shelf-open')) return;
    if (!event.target?.closest?.('[data-btu-float-managed="1"]')) return;
    setEdgeCollapsed(true);
}

/* ------------------------------------------------------------------ */
/* 捕获阶段仅拦截 9 个酒馆核心模块点击；第三方顶栏插件完全原生放行        */
/* ------------------------------------------------------------------ */

function interceptDrawerClick(event) {
    const toggle = event.target.closest('#top-settings-holder > .drawer > .drawer-toggle');
    if (!toggle) {
        const directChild = event.target.closest('#top-settings-holder > *');
        if (directChild && !BUILTIN_DRAWER_IDS.has(directChild.id)) {
            if (isWorkspaceOpen()) closeWorkspace();
            setMobileHubOpen(false);
        }
        return;
    }
    const drawer = toggle.closest('.drawer');
    if (!drawer?.id || !BUILTIN_DRAWER_IDS.has(drawer.id)) {
        // 第三方社区插件（原生抽屉或独立弹窗按钮）：不拦截事件、不托管进工作台，完整交由酒馆与插件自身处理
        if (isWorkspaceOpen()) closeWorkspace();
        setMobileHubOpen(false);
        const hasNativePanel = Boolean(drawer?.querySelector(':scope > .drawer-content'));
        if (!hasNativePanel && edgeMode && !document.body.classList.contains('st-shelf-open')) {
            setEdgeCollapsed(true);
        }
        return;
    }

    closeThirdPartyNativeDrawers();
    setMobileHubOpen(false);
    closeRailPopupMenu();
    event.preventDefault();
    event.stopImmediatePropagation();
    event.stopPropagation();

    const targetMod = drawer.id === 'WI-SP-button' ? 'worldinfo' : drawer.id;
    if (edgeMode && !document.body.classList.contains('st-shelf-open')) {
        setEdgeCollapsed(true);
    }
    openWorkspace(targetMod);
}

/* ------------------------------------------------------------------ */
/* 阅读页磁吸定位（紧贴 #sheld 左上与右下外沿）                          */
/* ------------------------------------------------------------------ */

export function syncReadingAnchors(arg) {
    const force = arg === true || Boolean(arg?.force);
    if (rafId) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(() => {
        rafId = 0;
        if (!readLeft || !readRight) return;
        if (document.body.classList.contains('st-shelf-open')) return;

        const sheld = document.getElementById('sheld');
        if (!sheld) return;

        const rect = sheld.getBoundingClientRect();
        if (rect.width < 120) return;

        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const gap = 12;
        const leftW = 46;
        const rightW = 46;

        const compact = vw <= 768 || rect.left < leftW + gap + 6 || vw - rect.right < rightW + gap + 6;
        const leftX = Math.max(8, Math.round(rect.left - leftW - gap));
        const rightX = Math.min(vw - rightW - 8, Math.round(rect.right + gap));

        const formEl = document.getElementById('form_sheld');
        const formTop = formEl ? Math.round(formEl.getBoundingClientRect().top) : vh;
        const sheldL = Math.round(rect.left);
        const sheldR = Math.round(rect.right);
        const sig = getReaderLayoutSignature(getPrefs(), { compact, isPcViewport: vw > 768 });

        const wasEdge = edgeMode;
        edgeMode = compact;
        const needCollapseInit = edgeMode && (!wasEdge || justEnteredRead);
        if (needCollapseInit) {
            edgeCollapsed = true;
        }
        const enteredRead = justEnteredRead;
        justEnteredRead = false;

        const geometryChanged =
            lastAnchorSnap.leftX !== leftX ||
            lastAnchorSnap.rightX !== rightX ||
            lastAnchorSnap.compact !== compact ||
            lastAnchorSnap.vw !== vw ||
            lastAnchorSnap.vh !== vh ||
            lastAnchorSnap.formTop !== formTop ||
            lastAnchorSnap.sheldL !== sheldL ||
            lastAnchorSnap.sheldR !== sheldR ||
            lastAnchorSnap.sig !== sig;
        if (!force && !geometryChanged && !enteredRead && !needCollapseInit) return;

        lastAnchorSnap = { leftX, rightX, compact, vw, vh, formTop, sheldL, sheldR, sig };
        document.body.classList.toggle('st-read-compact', compact);
        readLeft.style.setProperty('--st-read-left-x', `${leftX}px`);
        readRight.style.setProperty('--st-read-right-x', `${rightX}px`);

        applyEdgeCollapseState();
        if (!edgeMode || !edgeCollapsed) refreshFloatingWidgets();
        maybeShowReadHint();
    });
}

function handleWindowResize() {
    syncReadingAnchors();
    if (activeRailMenu) renderRailPopupMenu(activeRailMenu);
    if (window.innerWidth > 768 && rail?.classList.contains('is-mob-hub-open')) {
        setMobileHubOpen(false);
    }
}

/**
 * 左上「消息顶」：跳到当前视口内正在阅读的这条消息的顶部；
 * 若已经位于该条消息的顶部附近，则继续上跳到上一条消息的顶部。
 */
function scrollToCurrentMessageTop() {
    const chat = document.getElementById('chat');
    if (!chat) return;

    const chatRect = chat.getBoundingClientRect();
    const messages = [...chat.querySelectorAll(':scope > .mes')].filter(el => el.offsetHeight > 0);
    if (messages.length === 0) {
        chat.scrollTo({ top: 0, behavior: 'smooth' });
        return;
    }

    let targetIdx = -1;
    for (let i = 0; i < messages.length; i++) {
        const r = messages[i].getBoundingClientRect();
        if (r.bottom > chatRect.top + 20) {
            targetIdx = i;
            break;
        }
    }
    if (targetIdx < 0) targetIdx = messages.length - 1;

    const curRect = messages[targetIdx].getBoundingClientRect();
    const delta = curRect.top - chatRect.top;

    let finalEl = messages[targetIdx];
    if (delta >= -18 && delta <= 24 && targetIdx > 0) {
        finalEl = messages[targetIdx - 1];
    }

    const finalRect = finalEl.getBoundingClientRect();
    const targetScrollTop = Math.max(0, chat.scrollTop + (finalRect.top - chatRect.top) - 8);
    chat.scrollTo({ top: targetScrollTop, behavior: 'smooth' });
}

function scrollChatBottom() {
    const chat = document.getElementById('chat');
    if (!chat) return;
    chat.scrollTo({ top: chat.scrollHeight, behavior: 'smooth' });
}

/* ------------------------------------------------------------------ */
/* 挂载 / 模式切换 / 卸载                                               */
/* ------------------------------------------------------------------ */

export function mountChrome({ onShelfHome, onOpenShelf, onCharDetail } = {}) {
    if (rail || document.getElementById('st-rail')) return;

    /* 1. 首页导航栏（桌面左栏保持核心图标 / 手机底栏整合顶栏为单按钮 + TT/社区扩展合并按钮） */
    const showTtTools = isTauriTavern();

    rail = document.createElement('nav');
    rail.id = 'st-rail';
    rail.classList.add('st-shell-root');
    if (showTtTools) rail.classList.add('is-tt');
    rail.dataset.mobHubLayout = getPrefs().mobHubLayout === 'list' ? 'list' : 'grid';
    rail.setAttribute('aria-label', '主导航');
    rail.innerHTML = `
        <div class="st-rail-head">
            <button type="button" class="st-rail-item is-active" data-act="home-shelf" title="角色卡书架" aria-label="角色卡">
                <i class="fa-solid fa-book-open"></i>
                <span class="st-rail-text">角色卡</span>
            </button>
        </div>
        <div class="st-rail-sep" aria-hidden="true"></div>
        <button type="button" class="st-rail-item st-mob-hub-btn" data-act="toggle-mob-hub" title="展开酒馆功能菜单" aria-label="酒馆功能">
            <i class="fa-solid fa-table-cells-large"></i>
            <span class="st-rail-text">酒馆</span>
        </button>
        <div class="st-rail-drawers" aria-label="酒馆功能模块">
            <button type="button" class="st-rail-fav-btn" data-act="favorites" title="收藏的设置" aria-label="收藏的设置" hidden>
                <i class="fa-solid fa-star"></i>
                <span class="st-rail-fav-label">收藏的设置</span>
                <em class="st-rail-fav-cnt"></em>
            </button>
        </div>
        <div class="st-rail-tail${showTtTools ? ' is-tt' : ''}">
            ${
                showTtTools
                    ? `<button type="button" class="st-rail-item is-tt-menu" data-act="tt-menu" title="TauriTavern 工具" aria-label="TT 工具">
                           <i class="fa-solid fa-bolt"></i>
                           <span class="st-rail-text">TT</span>
                       </button>`
                    : ''
            }
            <button type="button" class="st-rail-item is-ext-menu" data-act="community-menu" title="扩展快捷菜单" aria-label="扩展快捷菜单" hidden>
                <i class="fa-solid fa-wand-magic-sparkles"></i>
                <span class="st-rail-text">插件</span>
            </button>
            <button type="button" class="st-rail-item" data-act="settings" title="界面设置" aria-label="界面设置">
                <i class="fa-solid fa-gear"></i>
                <span class="st-rail-text">设置</span>
            </button>
        </div>`;
    document.body.appendChild(rail);

    /* 1.5 首页纵向弹出菜单（TT 按钮 & 社区扩展按钮） */
    railPopupMenu = document.createElement('div');
    railPopupMenu.id = RAIL_MENU_ID;
    railPopupMenu.className = 'st-shell-root';
    railPopupMenu.setAttribute('role', 'menu');
    railPopupMenu.setAttribute('aria-hidden', 'true');
    document.body.appendChild(railPopupMenu);

    /* 2. 阅读页左上紧贴工具条（窄屏/手机端统一主控耳标 + 同步收起按钮，完全保持不变） */
    readLeft = document.createElement('nav');
    readLeft.id = 'st-read-left';
    readLeft.setAttribute('aria-label', '阅读导航');
    readLeft.innerHTML = `
        <button type="button" class="st-edge-tab st-edge-tab-left" data-act="expand-all" title="展开工具栏" aria-label="展开导航与设置栏">
            <i class="fa-solid fa-chevron-right"></i>
            <span class="st-edge-bar" aria-hidden="true"></span>
        </button>
        <div class="st-rl-panel">
            <button type="button" class="st-rl-btn" data-act="go-shelf" title="返回角色卡书架">
                <i class="fa-solid fa-chevron-left"></i>
                <span>角色卡</span>
            </button>
            <button type="button" class="st-rl-btn" data-act="char-detail" title="角色详情与存档">
                <i class="fa-regular fa-id-card"></i>
                <span>详情</span>
            </button>
            <button type="button" class="st-rl-btn" data-act="scroll-top" title="回到本条顶部 / 上一条">
                <i class="fa-solid fa-chevron-up"></i>
                <span>顶部</span>
            </button>
            <button type="button" class="st-rl-btn" data-act="scroll-bottom" title="滚动到底部">
                <i class="fa-solid fa-chevron-down"></i>
                <span>底部</span>
            </button>
            <button type="button" class="st-rl-btn st-rl-collapse" data-act="collapse-all" title="收起工具栏">
                <i class="fa-solid fa-angles-left"></i>
                <span>收起</span>
            </button>
        </div>`;
    document.body.appendChild(readLeft);

    /* 3. 阅读页右下紧贴工具列（完全保持不变） */
    readRight = document.createElement('nav');
    readRight.id = 'st-read-right';
    readRight.setAttribute('aria-label', '阅读设置与酒馆工具');
    readRight.innerHTML = `
        <div class="st-rr-panel">
            <button type="button" class="st-rr-btn st-rr-fav-btn" data-act="favorites" title="收藏的设置" aria-label="收藏的设置">
                <i class="fa-solid fa-star"></i>
            </button>
            <div class="st-rr-drawers"></div>
            <div class="st-rr-sep" aria-hidden="true"></div>
            <button type="button" class="st-rr-btn" data-act="settings" title="界面设置" aria-label="界面设置">
                <i class="fa-solid fa-gear"></i>
            </button>
        </div>`;
    document.body.appendChild(readRight);

    /* 4. 首次进入阅读页清晰操作与布局自定义引导条 */
    readHint = document.createElement('div');
    readHint.id = 'st-read-hint';
    readHint.setAttribute('role', 'status');
    readHint.innerHTML = `
        <i class="fa-solid fa-sliders" aria-hidden="true"></i>
        <span class="st-read-hint-text">点击贴边按钮展开工具栏，点击空白处或「收起」隐藏</span>
        <div class="st-read-hint-acts">
            <button type="button" class="st-read-hint-btn" data-act="open-layout-settings">去调整</button>
            <button type="button" class="st-read-hint-btn st-read-hint-ok" data-act="dismiss-hint">知道了</button>
        </div>`;
    document.body.appendChild(readHint);

    railDrawers = rail.querySelector('.st-rail-drawers');
    railFavBtn = rail.querySelector('[data-act="favorites"]');
    railShelfBtn = rail.querySelector('[data-act="home-shelf"]');
    railMobHubBtn = rail.querySelector('[data-act="toggle-mob-hub"]');
    railTtBtn = rail.querySelector('[data-act="tt-menu"]');
    railExtMenuBtn = rail.querySelector('[data-act="community-menu"]');
    railSettingsBtn = rail.querySelector('[data-act="settings"]');
    readRightDrawers = readRight.querySelector('.st-rr-drawers');
    readFavBtn = readRight.querySelector('[data-act="favorites"]');
    readSettingsBtn = readRight.querySelector('[data-act="settings"]');

    /* 捕获阶段拦截酒馆原顶栏抽屉点击，转交统一现代工作台 */
    railDrawers.addEventListener('click', interceptDrawerClick, true);
    readRightDrawers.addEventListener('click', interceptDrawerClick, true);

    railShelfBtn.addEventListener('click', () => {
        const hadWs = !!getActiveWorkspaceModule();
        setMobileHubOpen(false);
        closeRailPopupMenu();
        closeThirdPartyNativeDrawers();
        closeWorkspace();
        onShelfHome?.({ closedWorkspace: hadWs });
    });

    railMobHubBtn?.addEventListener('click', () => {
        setMobileHubOpen(!rail.classList.contains('is-mob-hub-open'));
    });

    railTtBtn?.addEventListener('click', () => toggleRailPopupMenu('tt'));
    railExtMenuBtn?.addEventListener('click', () => toggleRailPopupMenu('community'));

    railPopupMenu.addEventListener('click', event => {
        const btn = event.target.closest('[data-rm-idx]');
        if (!btn) return;
        const idx = Number(btn.dataset.rmIdx);
        const entry = railMenuItems[idx];
        closeRailPopupMenu();
        if (!entry) return;
        if (isHtmlElement(entry.targetEl) && entry.targetEl.isConnected) {
            entry.targetEl.click();
        } else if (typeof entry.fallback === 'function') {
            void entry.fallback().catch(err => {
                log('执行快捷工具失败:', entry.label, err);
                globalThis.toastr?.error?.(`打开「${entry.label}」失败：${err?.message ?? err}`);
            });
        }
    });

    railFavBtn?.addEventListener('click', () => {
        setMobileHubOpen(false);
        closeRailPopupMenu();
        closeThirdPartyNativeDrawers();
        openWorkspace(FAVORITES_MODULE_ID);
    });
    syncRailFavVisibility();
    unsubFavs?.();
    unsubFavs = onFavoritesChange(syncRailFavVisibility);

    railSettingsBtn.addEventListener('click', () => {
        setMobileHubOpen(false);
        closeRailPopupMenu();
        closeThirdPartyNativeDrawers();
        openWorkspace('st-ui-settings');
    });

    readFavBtn?.addEventListener('click', () => {
        closeThirdPartyNativeDrawers();
        if (edgeMode) setEdgeCollapsed(true);
        openWorkspace(FAVORITES_MODULE_ID);
    });

    readSettingsBtn.addEventListener('click', () => {
        closeThirdPartyNativeDrawers();
        if (edgeMode) setEdgeCollapsed(true);
        openWorkspace('st-ui-settings');
    });

    readLeft.addEventListener('click', event => {
        const act = event.target.closest('[data-act]')?.dataset.act;
        if (act === 'expand-all') {
            hideReadHint(true);
            setEdgeCollapsed(false);
        } else if (act === 'collapse-all') {
            setEdgeCollapsed(true);
        } else if (act === 'go-shelf') {
            closeThirdPartyNativeDrawers();
            closeWorkspace();
            onOpenShelf?.();
        } else if (act === 'char-detail') {
            if (edgeMode) setEdgeCollapsed(true);
            onCharDetail?.();
        } else if (act === 'scroll-top') {
            scrollToCurrentMessageTop();
        } else if (act === 'scroll-bottom') {
            scrollChatBottom();
        }
    });

    readHint.addEventListener('click', event => {
        if (event.target.closest('[data-act="dismiss-hint"]')) {
            hideReadHint(true);
            return;
        }
        if (event.target.closest('[data-act="open-layout-settings"]')) {
            hideReadHint(true);
            closeThirdPartyNativeDrawers();
            if (edgeMode) setEdgeCollapsed(true);
            openWorkspace('st-ui-settings');
            requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                    const card = document.querySelector('#st-workspace .st-set-reader-layout-card');
                    card?.scrollIntoView?.({ behavior: 'smooth', block: 'center' });
                });
            });
        }
    });

    document.addEventListener('pointerdown', handleChatAreaTap, { passive: true });
    document.addEventListener('pointerdown', handleReadDoubleTapDown, { passive: true });
    document.addEventListener('pointerup', handleReadDoubleTapUp, { passive: true });
    document.addEventListener('click', handleManagedFloatClick, true);
    document.addEventListener('pointerdown', handleDocumentOutsideClick, { passive: true });

    mountFloatingManager({
        enabled: Boolean(getPrefs().manageFloatingWidgets),
        getReadLeft: () => readLeft,
        getReadRight: () => readRight,
        isEdgeMode: () => edgeMode,
    });
    unsubPrefs = onPrefsChange(p => {
        setFloatingManagerEnabled(Boolean(p.manageFloatingWidgets));
        syncMobileHubLayoutPref(p);
        syncRailFavVisibility();
        scheduleSyncThemeChrome();
        if (!document.body.classList.contains('st-shelf-open')) {
            syncReadingAnchors(true);
        }
    });

    const holder = document.getElementById('top-settings-holder');
    if (holder) {
        holderHomeParent = holder.parentElement;
        holderNextSibling = holder.nextSibling;
        railDrawers.append(holder);
        syncDrawerShortLabels();
        if (typeof MutationObserver === 'function') {
            holderLabelObserver = new MutationObserver(() => {
                syncDrawerShortLabels();
                scheduleSyncThemeChrome();
                if (!document.body.classList.contains('st-shelf-open')) {
                    syncReadingAnchors(true);
                }
            });
            holderLabelObserver.observe(holder, { childList: true });
        }
    } else {
        log('未找到 #top-settings-holder');
    }

    bindInputMenuObserver();
    bindThemeChromeObservers();
    syncThemeChromeVisuals();
    scheduleSyncThemeChrome();

    const sheld = document.getElementById('sheld');
    if (sheld && typeof ResizeObserver === 'function') {
        sheldResizeObserver = new ResizeObserver(() => syncReadingAnchors());
        sheldResizeObserver.observe(sheld);
    }
    const formSheld = document.getElementById('form_sheld');
    if (formSheld && typeof ResizeObserver === 'function') {
        formResizeObserver = new ResizeObserver(() => {
            if (!document.body.classList.contains('st-shelf-open')) syncReadingAnchors();
        });
        formResizeObserver.observe(formSheld);
    }
    window.addEventListener('resize', handleWindowResize, { passive: true });
}

export function setChromeMode(mode) {
    setMobileHubOpen(false);
    closeRailPopupMenu();
    closeThirdPartyNativeDrawers();
    const holder = document.getElementById('top-settings-holder');
    const target = mode === 'shelf' ? railDrawers : readRightDrawers;
    if (holder && target && holder.parentElement !== target) {
        target.append(holder);
    }
    syncRailHighlight();
    scheduleSyncThemeChrome();
    if (mode === 'read') {
        scheduleThemePalette();
        justEnteredRead = true;
        lastAnchorSnap = {
            leftX: null,
            rightX: null,
            compact: null,
            vw: null,
            vh: null,
            formTop: null,
            sheldL: null,
            sheldR: null,
            sig: '',
        };
        syncReadingAnchors(true);
        refreshFloatingWidgets();
    } else {
        justEnteredRead = false;
        hideReadHint(false);
        syncCommunityMenuButtonVisibility();
    }
}

export function unmountChrome() {
    sheldResizeObserver?.disconnect();
    sheldResizeObserver = null;
    formResizeObserver?.disconnect();
    formResizeObserver = null;
    inputMenuObserver?.disconnect();
    inputMenuObserver = null;
    observedInputMenus.clear();
    clearInputMenuRetryTimers();
    holderLabelObserver?.disconnect();
    holderLabelObserver = null;
    unbindThemeChromeObservers();
    if (inputMenuSyncRaf) {
        cancelAnimationFrame(inputMenuSyncRaf);
        inputMenuSyncRaf = 0;
    }
    window.removeEventListener('resize', handleWindowResize);
    document.removeEventListener('pointerdown', handleChatAreaTap);
    document.removeEventListener('pointerdown', handleReadDoubleTapDown);
    document.removeEventListener('pointerup', handleReadDoubleTapUp);
    document.removeEventListener('click', handleManagedFloatClick, true);
    document.removeEventListener('pointerdown', handleDocumentOutsideClick);
    resetDoubleTapState();
    unsubPrefs?.();
    unsubPrefs = null;
    unsubFavs?.();
    unsubFavs = null;
    unmountFloatingManager();
    if (rafId) cancelAnimationFrame(rafId);
    clearTimeout(idleFadeTimer);
    clearTimeout(hintAutoTimer);
    if (ttSettingsReparkTimer) {
        clearTimeout(ttSettingsReparkTimer);
        ttSettingsReparkTimer = 0;
    }
    ttSettingsOpening = false;
    ttSettingsWokeSlotId = '';

    const holder = document.getElementById('top-settings-holder');
    if (holder) {
        delete holder.dataset.btuSampling;
        for (const icon of holder.querySelectorAll(':scope > .drawer > .drawer-toggle > .drawer-icon')) {
            if (isHtmlElement(icon)) clearIconAuditAttrs(icon);
        }
    }
    const topBar = document.getElementById('top-bar');
    if (topBar instanceof HTMLElement) delete topBar.dataset.btuSampling;
    if (holder && holderHomeParent) {
        if (holderNextSibling && holderNextSibling.parentElement === holderHomeParent) {
            holderHomeParent.insertBefore(holder, holderNextSibling);
        } else {
            holderHomeParent.appendChild(holder);
        }
    }

    rail?.remove();
    railPopupMenu?.remove();
    readLeft?.remove();
    readRight?.remove();
    readHint?.remove();

    rail = null;
    railDrawers = null;
    railFavBtn = null;
    railShelfBtn = null;
    railMobHubBtn = null;
    railTtBtn = null;
    railExtMenuBtn = null;
    railSettingsBtn = null;
    railPopupMenu = null;
    activeRailMenu = null;
    railMenuItems = [];
    readLeft = null;
    readRight = null;
    readRightDrawers = null;
    readFavBtn = null;
    readSettingsBtn = null;
    readHint = null;
    document.body.classList.remove('st-read-compact', 'st-read-edge-mode', 'st-read-edge-collapsed', 'st-chrome-lock-visual');
}
