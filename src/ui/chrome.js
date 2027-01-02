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
    getFavoritesCount,
    onFavoritesChange,
} from './workspace-outline.js';
import {
    openWorkspaceLazy as openWorkspace,
    closeWorkspaceLazy as closeWorkspace,
    getActiveWorkspaceModuleLazy as getActiveWorkspaceModule,
    isWorkspaceOpenLazy as isWorkspaceOpen,
} from './lazy-loader.js';
import { esc, getCtx, coverUrl, isTauriTavern, isDomNode, isDomElement, isHtmlElement } from '../shelf/util.js';
import { onNotificationBadgeChange, openNotificationCenter } from './notifications.js';
import { applyThemePalette, scheduleThemePalette } from '../themes/palette.js';
import { getPrefs, setPref, onPrefsChange } from '../shelf/prefs.js';
import {
    solveMobileReaderLayout,
    solveDesktopReaderLayout,
    READ_SET_ITEM_MAP,
    sanitizeReadSetOrder,
    sanitizeReadSetFolded,
} from './reader-layout.js';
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
    'st-read-jumps',
    'st-read-more',
    'st-read-hint',
    'st-read-sel-bar',
    'st-read-note-pop',
    'st-read-drawer',
    'st-import-modal',
    'st-ext-manager',
    'st-notif-stack',
    'st-notif-center',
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
    'st-settings-sheet-modal',
    'st-settings-pop',
    'st-fast-blur-layer',
    'st-glass-bg',
    'st-glass-rain-top',
    'st-paper-fx',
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
let readJumps = null;
let readRightDrawers = null;
let readCharAvatar = null;
let readCharFallback = null;
let readFavBtn = null;
let readSettingsBtn = null;
let readNotifBtn = null;
let readNotifDot = null;
let unsubReadNotifBadge = null;
let readMoreBtn = null;
let readExpandBtn = null;
let readMorePopover = null;
let readMoreOpen = false;
let readMoreItems = [];
let readHint = null;
let onOpenShelfCb = null;
let onCharDetailCb = null;
let onOpenReaderNotesCb = null;
let onOpenExtensionsManagerCb = null;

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

let singleMode = false;
let singlePos = 'top';
let singleAutoHide = true;
let singleScrollUpReveal = true;
let singleIdleHideSec = 5;
let singleCollapsed = false;
let lastSingleToggleTs = 0;
let singleIdleHideTimer = 0;
let singleBarHovering = false;
let lastActivityResetTs = 0;
let chatScrollEl = null;
let lastChatScrollTop = 0;
let chatScrollDownAcc = 0;
let chatScrollUpAcc = 0;
let singleExpandAnimTimer = 0;
let singleExpandAnimPanel = null;
let singleExpandAnimHandler = null;
const chatPullState = {
    active: false,
    startX: 0,
    startY: 0,
    startAtBottom: false,
    startAtTop: false,
};

let edgeMode = false;
let edgeCollapsed = false; // 窄屏/手机端分体双栏唯一同步收起态
let justEnteredRead = false;
let lastAnchorSnap = {
    leftX: null,
    rightX: null,
    compact: null,
    single: null,
    vw: null,
    vh: null,
    formTop: null,
    sheldL: null,
    sheldR: null,
    barL: null,
    barR: null,
    sig: '',
};
let lastMobLayout = null;
let idleFadeTimer = 0;
let hintAutoTimer = 0;
let activeHintMode = null; // 'mob' | 'pc' | 'single' | null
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

const BUILTIN_FA_GLYPHS = {
    'fa-sliders': '"\\f1de"',
    'fa-plug': '"\\f1e6"',
    'fa-plug-circle-check': '"\\e55c"',
    'fa-plug-circle-exclamation': '"\\e55d"',
    'fa-plug-circle-xmark': '"\\e560"',
    'fa-font': '"\\f031"',
    'fa-a': '"\\41"',
    'fa-book-atlas': '"\\f558"',
    'fa-user-cog': '"\\f4fe"',
    'fa-user-gear': '"\\f4fe"',
    'fa-image': '"\\f03e"',
    'fa-panorama': '"\\e209"',
    'fa-cubes': '"\\f1b3"',
    'fa-face-smile': '"\\f118"',
    'fa-smile': '"\\f118"',
    'fa-address-card': '"\\f2bb"',
    'fa-address-book': '"\\f2b9"',
    'fa-gear': '"\\f013"',
    'fa-cog': '"\\f013"',
    'fa-puzzle-piece': '"\\f12e"',
    'fa-star': '"\\f005"',
    'fa-magic-wand-sparkles': '"\\e2ca"',
    'fa-wand-magic-sparkles': '"\\e2ca"',
    'fa-bars': '"\\f0c9"',
    'fa-wrench': '"\\f0ad"',
    'fa-table': '"\\f0ce"',
    'fa-database': '"\\f1c0"',
    'fa-book': '"\\f02d"',
    'fa-paintbrush': '"\\f1fc"',
    'fa-palette': '"\\f53f"',
    'fa-robot': '"\\f544"',
    'fa-feather': '"\\f52d"',
    'fa-scroll': '"\\f70e"',
    'fa-sparkles': '"\\f890"',
};

const ICON_AUDIT_STYLE_PROPS = [
    '--btu-fallback-glyph',
    '--btu-fallback-font',
    '--btu-fallback-weight',
    '--btu-host-glyph',
    '--btu-host-font',
    '--btu-host-weight',
    '--btu-host-style',
    '--btu-host-color',
    '--btu-host-shadow',
    '--btu-host-bg-color',
    '--btu-host-bg-image',
    '--btu-host-bg-size',
    '--btu-host-bg-pos',
    '--btu-host-bg-repeat',
    '--btu-host-mask-image',
    '--btu-host-filter',
    '--btu-host-radius',
];

const faGlyphCache = new Map();
let faStylesheetGlyphMap = null;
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

function stripCssContentAltText(raw) {
    const s = String(raw ?? '').trim();
    if (!s || s === 'none' || s === 'normal') return '';
    // 兼容 CSS content 替代文本语法，如 "\"Λ\" / \"\""
    return s.replace(/\s*\/\s*(?:"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')\s*$/, '').trim();
}

function unquoteCssContent(raw) {
    const cleaned = stripCssContentAltText(raw);
    if (!cleaned) return '';
    const m = cleaned.match(/^(["'])([\s\S]*)\1$/);
    if (!m) return '';
    // 还原常见转义字符（如 \0020、\"、\\）
    return m[2].replace(/\\([0-9a-fA-F]{1,6})\s?|\\(.)/g, (_, hex, ch) => {
        if (hex) {
            const cp = Number.parseInt(hex, 16);
            return Number.isFinite(cp) ? String.fromCodePoint(cp) : '';
        }
        return ch || '';
    });
}

function extractVisibleContentText(raw) {
    const text = unquoteCssContent(raw);
    return text.trim().length > 0 ? text : '';
}

function toCssQuotedContent(raw) {
    const cleaned = stripCssContentAltText(raw);
    if (!cleaned) return '';
    if (/^(["'])[\s\S]*\1$/.test(cleaned)) return cleaned;
    return JSON.stringify(cleaned);
}

function isEmptyCssContent(val) {
    return extractVisibleContentText(val).length === 0;
}

function isElementVisibleStyle(cs) {
    if (!cs) return false;
    if (cs.display === 'none' || cs.visibility === 'hidden' || cs.visibility === 'collapse') return false;
    const op = Number.parseFloat(cs.opacity);
    if (Number.isFinite(op) && op < 0.05) return false;
    return true;
}

function isPseudoGenerated(cs) {
    if (!isElementVisibleStyle(cs)) return false;
    const raw = String(cs.content ?? '').trim();
    if (!raw || raw === 'none' || raw === 'normal') return false;
    return true;
}

function isDecorativeGradientStrip(cs) {
    if (!cs) return false;
    const bgImg = cs.backgroundImage && cs.backgroundImage !== 'none' ? cs.backgroundImage : '';
    const maskImg =
        (cs.maskImage && cs.maskImage !== 'none' ? cs.maskImage : '') ||
        (cs.webkitMaskImage && cs.webkitMaskImage !== 'none' ? cs.webkitMaskImage : '');
    if (!bgImg || maskImg || /url\(/i.test(bgImg)) return false;
    // 无 url() 的纯渐变伪元素若一边厚度 < 4px（例如 openIcon::after 1.5px 底部发光细线），属于装饰条而非图标图形
    const wStr = String(cs.width || '').trim();
    const hStr = String(cs.height || '').trim();
    const w = wStr.endsWith('px') ? Number.parseFloat(wStr) : Number.NaN;
    const h = hStr.endsWith('px') ? Number.parseFloat(hStr) : Number.NaN;
    if ((Number.isFinite(w) && w > 0 && w < 4) || (Number.isFinite(h) && h > 0 && h < 4)) return true;
    return false;
}

function hasCssGraphic(cs) {
    if (!cs) return false;
    const bgImg = cs.backgroundImage;
    if (bgImg && bgImg !== 'none') return true;
    const maskImg = cs.maskImage || cs.webkitMaskImage;
    if (maskImg && maskImg !== 'none') return true;
    return false;
}

function hasRenderedGraphic(cs, isPseudo = false) {
    if (!cs) return false;
    if (isPseudo ? !isPseudoGenerated(cs) : !isElementVisibleStyle(cs)) return false;
    if (!hasCssGraphic(cs)) return false;
    if (isPseudo && isDecorativeGradientStrip(cs)) return false;
    return true;
}

function hasRenderedGlyph(cs, isPseudo = false) {
    if (!cs) return false;
    if (isPseudo ? !isPseudoGenerated(cs) : !isElementVisibleStyle(cs)) return false;
    return extractVisibleContentText(cs.content).length > 0;
}

function hasMaskGraphic(cs) {
    if (!cs) return false;
    const maskImg = cs.maskImage || cs.webkitMaskImage;
    return Boolean(maskImg && maskImg !== 'none');
}

function needsGraphicSizeFix(cs) {
    if (!cs) return false;
    if (cs.display === 'inline') return true;
    const wStr = String(cs.width || '').trim();
    const hStr = String(cs.height || '').trim();
    if (wStr === 'auto' || hStr === 'auto') return true;
    if (wStr.endsWith('px')) {
        const w = Number.parseFloat(wStr);
        if (Number.isFinite(w) && w < 4) return true;
    }
    if (hStr.endsWith('px')) {
        const h = Number.parseFloat(hStr);
        if (Number.isFinite(h) && h < 4) return true;
    }
    return false;
}

function isFontAwesomeFamily(fontFamily) {
    return /font\s*awesome/i.test(String(fontFamily || ''));
}

function isPrivateUseGlyph(text) {
    if (!text) return false;
    const cp = text.codePointAt(0);
    return Number.isFinite(cp) && cp >= 0xe000 && cp <= 0xf8ff;
}

function hasActiveCustomStyle() {
    const el = document.getElementById('custom-style');
    return Boolean(el && String(el.textContent || '').trim().length > 0);
}

function getFontAwesomeStylesheetGlyph(classNames) {
    if (!faStylesheetGlyphMap) {
        faStylesheetGlyphMap = new Map();
        try {
            for (const sheet of document.styleSheets) {
                const owner = sheet.ownerNode;
                if (owner instanceof Element && owner.id === 'custom-style') continue;
                const href = String(sheet.href || '');
                // 跳过本插件与非 FA 的内联样式，只扫描含 FontAwesome 规则的样式表
                if (owner instanceof Element && owner.tagName === 'STYLE' && !/font\s*awesome/i.test(owner.textContent || '')) {
                    continue;
                }
                if (href && !/font-?awesome|fontawesome|all(\.min)?\.css/i.test(href)) continue;
                let rules;
                try {
                    rules = sheet.cssRules;
                } catch {
                    continue;
                }
                if (!rules) continue;
                for (const rule of rules) {
                    if (!(rule instanceof CSSStyleRule)) continue;
                    const sel = rule.selectorText || '';
                    if (!sel.includes('.fa-')) continue;
                    const faVar = rule.style.getPropertyValue('--fa').trim();
                    const contentVal = rule.style.getPropertyValue('content').trim();
                    const resolved =
                        !isEmptyCssContent(faVar) ? toCssQuotedContent(faVar) : !isEmptyCssContent(contentVal) ? toCssQuotedContent(contentVal) : '';
                    if (!resolved) continue;
                    const matches = sel.match(/\.fa-[a-z0-9-]+/gi);
                    if (!matches) continue;
                    for (const token of matches) {
                        const cls = token.slice(1);
                        if (!FA_STYLE_CLASSES.has(cls) && !FA_MODIFIER_CLASSES.has(cls) && !faStylesheetGlyphMap.has(cls)) {
                            faStylesheetGlyphMap.set(cls, resolved);
                        }
                    }
                }
            }
        } catch {
            /* 忽略跨域样式表错误 */
        }
    }
    for (const cls of classNames) {
        const hit = faStylesheetGlyphMap.get(cls);
        if (hit) return hit;
    }
    return '';
}

function resolveFontAwesomeStyleInfo(iconEl) {
    const classes = [...iconEl.classList];
    const styles = classes.filter(c => FA_STYLE_CLASSES.has(c));
    const names = classes.filter(c => c.startsWith('fa-') && !FA_STYLE_CLASSES.has(c) && !FA_MODIFIER_CLASSES.has(c));

    const isBrands = classes.includes('fa-brands') || classes.includes('fab');
    const isRegular = classes.includes('fa-regular') || classes.includes('far');
    const fontFamily = isBrands
        ? '"Font Awesome 6 Brands", "Font Awesome 5 Brands", "FontAwesome"'
        : '"Font Awesome 6 Free", "Font Awesome 5 Free", "FontAwesome"';
    const fontWeight = isRegular && !isBrands ? '400' : '900';

    if (names.length === 0) return { glyph: '"\\f12e"', fontFamily, fontWeight };

    for (const name of names) {
        if (BUILTIN_FA_GLYPHS[name]) {
            return { glyph: BUILTIN_FA_GLYPHS[name], fontFamily, fontWeight };
        }
    }

    const classStr = [...(styles.length > 0 ? styles : ['fa-solid']), ...names].join(' ');
    if (faGlyphCache.has(classStr)) {
        return { glyph: faGlyphCache.get(classStr), fontFamily, fontWeight };
    }

    const fromSheet = getFontAwesomeStylesheetGlyph(names);
    if (fromSheet) {
        faGlyphCache.set(classStr, fromSheet);
        return { glyph: fromSheet, fontFamily, fontWeight };
    }

    let glyph = '"\\f12e"';
    let resolvedReal = false;
    try {
        const probe = document.createElement('i');
        probe.className = classStr;
        probe.setAttribute('aria-hidden', 'true');
        probe.style.cssText =
            'position:fixed;left:-9999px;top:-9999px;visibility:hidden;pointer-events:none;font-size:16px;line-height:1;';
        document.body.appendChild(probe);
        const pCs = getComputedStyle(probe);
        const faVar = pCs.getPropertyValue('--fa').trim();
        const raw = !isEmptyCssContent(faVar) ? faVar : getComputedStyle(probe, '::before').content;
        probe.remove();
        if (!isEmptyCssContent(raw)) {
            glyph = toCssQuotedContent(raw) || raw;
            resolvedReal = true;
        }
    } catch {
        /* 兜底使用拼图字形 */
    }
    if (resolvedReal || !hasActiveCustomStyle()) {
        faGlyphCache.set(classStr, glyph);
    }
    return { glyph, fontFamily, fontWeight };
}

function resolveFontAwesomeGlyph(iconEl) {
    return resolveFontAwesomeStyleInfo(iconEl).glyph;
}

function clearRailThemeSurface() {
    for (const host of [rail, railPopupMenu]) {
        if (!host) continue;
        host.classList.remove('has-theme-surface');
        for (const prop of RAIL_THEME_PROPS) host.style.removeProperty(prop);
    }
}

function clearReadRightThemeSurface() {
    for (const host of [readLeft, readRight, readJumps, readMorePopover]) {
        if (!host) continue;
        host.classList.remove('has-theme-surface');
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

    const hasHolder = holder instanceof HTMLElement && holder.isConnected;
    const hasTopBar = topBar instanceof HTMLElement && topBar.isConnected;
    if (hasHolder) holder.dataset.btuSampling = '1';
    if (hasTopBar) topBar.dataset.btuSampling = '1';

    try {
        if (hasHolder) {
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
        }

        if (hasTopBar) {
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
        }
    } catch {
        /* 忽略 */
    } finally {
        if (hasHolder) delete holder.dataset.btuSampling;
        if (hasTopBar) delete topBar.dataset.btuSampling;
    }

    // 优先级：#top-settings-holder > #top-settings-holder::before > #top-bar
    return samples[0] || null;
}

function isCustomVisualLockActive() {
    const prefs = getPrefs();
    // 仅在「跟随酒馆主题」模式下，关闭「同步社区主题外观」才锁定插件默认深色视觉
    if ((prefs.skin || 'theme') === 'theme' && prefs.syncThemeChrome === false) return true;
    return false;
}

function isRailVisualLocked() {
    if (isCustomVisualLockActive()) return true;
    return Boolean(document.body.dataset.shSkin);
}

function isReadRightVisualLocked() {
    if (isCustomVisualLockActive()) return true;
    if (document.body.dataset.shSkin) return true;
    return Boolean(document.body.dataset.rdSkin);
}

function syncReadChromeThemeBinding() {
    // 统一视觉域：阅读页导航/设置条始终跟随插件当前外观（或在「跟随酒馆主题」下随 syncThemeChrome 开关）
    document.body.classList.add('st-read-theme-plugin');
    for (const el of [readLeft, readRight, readJumps, readMorePopover]) {
        if (el) el.classList.add('st-shell-root');
    }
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

    if (!railLocked && (rail || railPopupMenu)) {
        const railHosts = [rail, railPopupMenu].filter(Boolean);
        const setRailProp = (prop, val) => {
            for (const h of railHosts) {
                if (val === null || val === undefined || val === '') h.style.removeProperty(prop);
                else h.style.setProperty(prop, val);
            }
        };
        for (const h of railHosts) h.classList.add('has-theme-surface');

        if (sample.bgColorStr) {
            setRailProp('--st-theme-rail-bg', sample.bgColorStr);
        } else {
            // 若社区主题仅写了半透明渐变（如富士山下），以 --sh-bg-rail 托底，防止透出杂乱壁纸
            setRailProp('--st-theme-rail-bg', null);
        }

        if (sample.bgImage && !isHorizontalStrip) {
            setRailProp('--st-theme-rail-bg-image', sample.bgImage);
            setRailProp('--st-theme-rail-bg-size', sample.bgSize || 'cover');
            setRailProp('--st-theme-rail-bg-pos', sample.bgPos || 'center');
            setRailProp('--st-theme-rail-bg-repeat', sample.bgRepeat || 'no-repeat');
        } else {
            // 桌面竖栏不硬塞横向 repeat-x 贴图，保留主题木色/实底，手机横向底栏则 1:1 复刻贴图
            setRailProp('--st-theme-rail-bg-image', 'none');
            setRailProp('--st-theme-rail-bg-size', null);
            setRailProp('--st-theme-rail-bg-pos', null);
            setRailProp('--st-theme-rail-bg-repeat', null);
        }

        if (isHorizontalStrip && sample.bgImage) {
            setRailProp('--st-theme-rail-mob-bg-image', sample.bgImage);
            setRailProp('--st-theme-rail-mob-bg-size', sample.bgSize || 'auto 100%');
            setRailProp('--st-theme-rail-mob-bg-pos', sample.bgPos || 'left center');
            setRailProp('--st-theme-rail-mob-bg-repeat', sample.bgRepeat || 'repeat-x');
        } else {
            setRailProp('--st-theme-rail-mob-bg-image', null);
            setRailProp('--st-theme-rail-mob-bg-size', null);
            setRailProp('--st-theme-rail-mob-bg-pos', null);
            setRailProp('--st-theme-rail-mob-bg-repeat', null);
        }

        setRailProp('--st-theme-rail-blur', sample.blur || null);
        setRailProp('--st-theme-rail-border', sample.borderColor || null);

        // 根据同步出的底板亮度自动保证侧栏文字、分隔线与悬停高对比度（例如深棕木底配暖白字、浅粉蓝渐变底配深灰蓝字）
        if (isLightSurface === true) {
            setRailProp('--st-theme-rail-fg', 'rgba(28, 36, 48, 0.94)');
            setRailProp('--st-theme-rail-fg2', 'rgba(46, 56, 72, 0.78)');
            setRailProp('--st-theme-rail-hover', 'rgba(20, 32, 48, 0.08)');
            setRailProp('--st-theme-rail-active-bg', 'rgba(255, 255, 255, 0.68)');
            setRailProp('--st-theme-rail-active-fg', 'var(--sh-accent-fg)');
            setRailProp('--st-theme-rail-line', 'rgba(28, 36, 48, 0.14)');
        } else if (isLightSurface === false) {
            setRailProp('--st-theme-rail-fg', 'rgba(248, 246, 242, 0.95)');
            setRailProp('--st-theme-rail-fg2', 'rgba(242, 238, 230, 0.80)');
            setRailProp('--st-theme-rail-hover', 'rgba(255, 255, 255, 0.12)');
            setRailProp('--st-theme-rail-active-bg', 'rgba(255, 255, 255, 0.18)');
            setRailProp('--st-theme-rail-active-fg', '#ffffff');
            setRailProp('--st-theme-rail-line', 'rgba(255, 255, 255, 0.16)');
        } else {
            for (const p of [
                '--st-theme-rail-fg',
                '--st-theme-rail-fg2',
                '--st-theme-rail-hover',
                '--st-theme-rail-active-bg',
                '--st-theme-rail-active-fg',
                '--st-theme-rail-line',
            ]) {
                setRailProp(p, null);
            }
        }
    }

    if (!rrLocked && (readLeft || readRight || readJumps || readMorePopover)) {
        const readHosts = [readLeft, readRight, readJumps, readMorePopover].filter(Boolean);
        for (const h of readHosts) h.classList.add('has-theme-surface');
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
    for (const prop of ICON_AUDIT_STYLE_PROPS) {
        icon.style.removeProperty(prop);
    }
}

function extractGraphicSpecFromCs(srcCs, fallbackColorCs = null) {
    const bgImage = srcCs.backgroundImage && srcCs.backgroundImage !== 'none' ? srcCs.backgroundImage : '';
    const maskImage =
        (srcCs.maskImage && srcCs.maskImage !== 'none' ? srcCs.maskImage : '') ||
        (srcCs.webkitMaskImage && srcCs.webkitMaskImage !== 'none' ? srcCs.webkitMaskImage : '');
    const remoteUrls = [...extractRemoteImageUrls(bgImage), ...extractRemoteImageUrls(maskImage)];
    const hasLocalGraphic = /data:|gradient\(/i.test(bgImage) || /data:|gradient\(/i.test(maskImage);
    if (remoteUrls.length > 0 && !hasLocalGraphic) {
        const statuses = remoteUrls.map(u => probeRemoteImageUrl(u));
        if (statuses.every(s => s === 'error')) return null;
    }

    const rawPos = String(srcCs.backgroundPosition || '').trim();
    const isCustomSpritePos =
        Boolean(rawPos) &&
        rawPos !== '0% 0%' &&
        rawPos !== '50% 50%' &&
        rawPos !== 'center' &&
        rawPos !== 'center center' &&
        rawPos !== '0px 0px';
    const rawBgSize = String(srcCs.backgroundSize || '').trim();
    const safeBgSize = isCustomSpritePos
        ? rawBgSize || 'contain'
        : rawBgSize === 'cover' || rawBgSize === 'contain'
          ? rawBgSize
          : bgImage && !/url\(/i.test(bgImage)
            ? '100% 100%'
            : 'contain';

    let bgColor = '';
    if (maskImage) {
        const parsedBg = parseRgbaStr(srcCs.backgroundColor);
        if (parsedBg && parsedBg.a >= 0.08) {
            bgColor = srcCs.backgroundColor;
        } else {
            const colorStr = srcCs.color || fallbackColorCs?.color || '';
            const parsedFg = parseRgbaStr(colorStr);
            bgColor = parsedFg && parsedFg.a >= 0.08 ? colorStr : 'currentColor';
        }
    }

    return {
        bgImage,
        bgSize: safeBgSize,
        bgPos: isCustomSpritePos ? rawPos : 'center',
        bgRepeat: isCustomSpritePos ? srcCs.backgroundRepeat || 'no-repeat' : 'no-repeat',
        bgColor,
        maskImage,
        filter: srcCs.filter && srcCs.filter !== 'none' ? srcCs.filter : '',
        borderRadius: srcCs.borderRadius && srcCs.borderRadius !== '0px' ? srcCs.borderRadius : '',
    };
}

function readHostIconVisual(icon, surfaceInfo = null) {
    const toggle = icon.closest('.drawer-toggle');
    const drawer = toggle?.closest('.drawer');
    const ownLabels = new Set(
        [toggle?.dataset?.btuLabel, toggle?.dataset?.btuLabelFull]
            .map(v => String(v || '').trim())
            .filter(Boolean),
    );

    const candidates = [];
    if (toggle) {
        candidates.push({ el: toggle, pseudo: '::before', checkLabel: false });
        candidates.push({ el: toggle, pseudo: '::after', checkLabel: true });
    }
    if (drawer) {
        candidates.push({ el: drawer, pseudo: '::before', checkLabel: false });
        candidates.push({ el: drawer, pseudo: '::after', checkLabel: false });
    }

    for (const cand of candidates) {
        let cs;
        try {
            cs = getComputedStyle(cand.el, cand.pseudo);
        } catch {
            continue;
        }

        if (hasRenderedGraphic(cs, true)) {
            const graphic = extractGraphicSpecFromCs(cs, toggle ? getComputedStyle(toggle) : null);
            if (graphic) return { kind: 'host-graphic', graphic };
            continue;
        }

        if (hasRenderedGlyph(cs, true)) {
            const text = extractVisibleContentText(cs.content);
            if (!text) continue;
            if (cand.checkLabel && ownLabels.has(text.trim())) continue;
            const fontSize = Number.parseFloat(cs.fontSize);
            if (Number.isFinite(fontSize) && fontSize < 6) continue;
            const fgColor = parseRgbaStr(cs.color);
            let safeColor = '';
            if (fgColor && fgColor.a >= 0.25) {
                const lowContrast =
                    Boolean(surfaceInfo?.repColor) &&
                    Math.abs(relativeLuminance(fgColor) - relativeLuminance(surfaceInfo.repColor)) < 0.14;
                if (!lowContrast) safeColor = cs.color;
            }
            return {
                kind: 'host-glyph',
                glyph: {
                    content: toCssQuotedContent(cs.content),
                    text,
                    fontFamily: cs.fontFamily || '',
                    fontWeight: cs.fontWeight || '400',
                    fontStyle: cs.fontStyle || 'normal',
                    color: safeColor,
                    textShadow: cs.textShadow && cs.textShadow !== 'none' ? cs.textShadow : '',
                },
            };
        }
    }
    return null;
}

function auditDrawerIcons(surfaceInfo = null) {
    const holder = document.getElementById('top-settings-holder');
    if (!holder || !holder.isConnected) return;

    const inRail = Boolean(rail && rail.contains(holder));
    const inReadRight = Boolean(readRight && readRight.contains(holder));
    if (!inRail && !inReadRight) return;

    const visualLocked = inRail ? isRailVisualLocked() : isReadRightVisualLocked();
    const icons = [...holder.querySelectorAll(':scope > .drawer > .drawer-toggle > .drawer-icon')].filter(isHtmlElement);
    if (icons.length === 0) return;

    const entries = icons.map(icon => ({
        icon,
        hasChildVisual: icon.children.length > 0 || String(icon.textContent || '').trim().length > 0,
    }));

    // 1. 视觉锁定模式（手动关闭同步或启用内置皮肤）：先批量解析防污染 FA 字形，再一次性写回 DOM，零循环内重排
    if (visualLocked) {
        const infos = entries.map(item => (item.hasChildVisual ? null : resolveFontAwesomeStyleInfo(item.icon)));
        for (let i = 0; i < entries.length; i++) {
            const { icon, hasChildVisual } = entries[i];
            clearIconAuditAttrs(icon);
            if (hasChildVisual) {
                icon.dataset.btuIconKind = 'child';
            } else {
                const info = infos[i];
                icon.dataset.btuIconKind = 'glyph';
                icon.style.setProperty('--btu-fallback-glyph', info.glyph);
                icon.style.setProperty('--btu-fallback-font', info.fontFamily);
                icon.style.setProperty('--btu-fallback-weight', info.fontWeight);
                icon.dataset.btuIconFix = 'restore-glyph';
            }
        }
        return;
    }

    // 2. 同步社区主题样式模式：先批量清除旧修复标记以还原真实层叠，再统一读取样式，最后统一写入修复结果
    for (const { icon, hasChildVisual } of entries) {
        clearIconAuditAttrs(icon);
        if (hasChildVisual) {
            icon.dataset.btuIconKind = 'child';
        }
    }

    const plannedWrites = [];
    const hostSampleQueue = [];

    for (const { icon, hasChildVisual } of entries) {
        if (hasChildVisual) continue;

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

        const beforeHasGraphic = hasRenderedGraphic(beforeCs, true);
        const afterHasGraphic = hasRenderedGraphic(afterCs, true);
        const elHasGraphic = hasRenderedGraphic(elCs, false);

        if (beforeHasGraphic || afterHasGraphic || elHasGraphic) {
            const activeGraphicCsList = [
                beforeHasGraphic ? beforeCs : null,
                afterHasGraphic ? afterCs : null,
                elHasGraphic ? elCs : null,
            ].filter(Boolean);
            const remoteUrls = [];
            let hasLocalGraphic = false;
            for (const gCs of activeGraphicCsList) {
                const bg = gCs.backgroundImage || '';
                const mk = gCs.maskImage || gCs.webkitMaskImage || '';
                for (const u of [...extractRemoteImageUrls(bg), ...extractRemoteImageUrls(mk)]) {
                    if (!remoteUrls.includes(u)) remoteUrls.push(u);
                }
                if (/data:|gradient\(/i.test(bg) || /data:|gradient\(/i.test(mk)) {
                    hasLocalGraphic = true;
                }
            }

            if (remoteUrls.length > 0 && !hasLocalGraphic) {
                const statuses = remoteUrls.map(u => probeRemoteImageUrl(u));
                if (statuses.every(s => s === 'error')) {
                    plannedWrites.push({ icon, kind: 'glyph', fix: 'restore-glyph', needGlyph: true });
                    continue;
                }
            }

            let fixSizeTarget = '';
            let fixMaskBgTarget = '';
            if (beforeHasGraphic) {
                if (needsGraphicSizeFix(beforeCs)) fixSizeTarget = 'before';
                if (hasMaskGraphic(beforeCs)) {
                    const mBg = parseRgbaStr(beforeCs.backgroundColor);
                    if (!mBg || mBg.a < 0.08) fixMaskBgTarget = 'before';
                }
            } else if (afterHasGraphic) {
                if (needsGraphicSizeFix(afterCs)) fixSizeTarget = 'after';
                if (hasMaskGraphic(afterCs)) {
                    const mBg = parseRgbaStr(afterCs.backgroundColor);
                    if (!mBg || mBg.a < 0.08) fixMaskBgTarget = 'after';
                }
            } else if (elHasGraphic && hasMaskGraphic(elCs)) {
                const mBg = parseRgbaStr(elCs.backgroundColor);
                if (!mBg || mBg.a < 0.08) fixMaskBgTarget = 'el';
            }

            plannedWrites.push({ icon, kind: 'graphic', fixSizeTarget, fixMaskBgTarget });
            continue;
        }

        const beforeHasGlyph = hasRenderedGlyph(beforeCs, true);
        const afterHasGlyph = hasRenderedGlyph(afterCs, true);

        // 自身三面均无有效图标（如黎曼猜想用 display:none 隐藏 .drawer-icon::before 并将符号画在 .drawer-toggle::before）：进入宿主层采样队列
        if (!beforeHasGlyph && !afterHasGlyph) {
            hostSampleQueue.push(icon);
            continue;
        }

        const activeCs = beforeHasGlyph ? beforeCs : afterCs;
        const activeText = extractVisibleContentText(activeCs.content);
        // 检测全局 font-family 覆盖破坏 FontAwesome 私用区码位（变成豆腐块/空白）
        if (isPrivateUseGlyph(activeText) && !isFontAwesomeFamily(activeCs.fontFamily)) {
            plannedWrites.push({ icon, kind: 'glyph', fix: 'restore-glyph', needGlyph: true });
            continue;
        }

        const fgColor = parseRgbaStr(activeCs.color);
        const fontSize = Number.parseFloat(activeCs.fontSize);
        const isTransparentFg = !fgColor || fgColor.a < 0.08;
        const isTinyFont = Number.isFinite(fontSize) && fontSize < 6;
        let isLowContrast = false;
        if (!isTransparentFg && surfaceInfo?.repColor && fgColor) {
            const lumDiff = Math.abs(relativeLuminance(fgColor) - relativeLuminance(surfaceInfo.repColor));
            if (lumDiff < 0.14) isLowContrast = true;
        }

        plannedWrites.push({
            icon,
            kind: 'glyph',
            fix: isTransparentFg || isTinyFont || isLowContrast ? 'restore-color' : '',
            needGlyph: false,
        });
    }

    // 3. 宿主层（.drawer-toggle / .drawer 伪元素）零闪烁同步采样与归位映射
    if (hostSampleQueue.length > 0) {
        holder.dataset.btuIconSampling = '1';
        try {
            for (const icon of hostSampleQueue) {
                const hostVisual = readHostIconVisual(icon, surfaceInfo);
                if (hostVisual?.kind === 'host-glyph') {
                    plannedWrites.push({
                        icon,
                        kind: 'glyph',
                        fix: 'host-glyph',
                        hostGlyph: hostVisual.glyph,
                    });
                } else if (hostVisual?.kind === 'host-graphic') {
                    plannedWrites.push({
                        icon,
                        kind: 'graphic',
                        fix: 'host-graphic',
                        hostGraphic: hostVisual.graphic,
                    });
                } else {
                    plannedWrites.push({ icon, kind: 'glyph', fix: 'restore-glyph', needGlyph: true });
                }
            }
        } finally {
            delete holder.dataset.btuIconSampling;
        }
    }

    for (const plan of plannedWrites) {
        if (plan.needGlyph) plan.faInfo = resolveFontAwesomeStyleInfo(plan.icon);
    }

    for (const plan of plannedWrites) {
        const { icon } = plan;
        icon.dataset.btuIconKind = plan.kind;
        if (plan.needGlyph && plan.faInfo) {
            icon.style.setProperty('--btu-fallback-glyph', plan.faInfo.glyph);
            icon.style.setProperty('--btu-fallback-font', plan.faInfo.fontFamily);
            icon.style.setProperty('--btu-fallback-weight', plan.faInfo.fontWeight);
        }
        if (plan.hostGlyph) {
            icon.style.setProperty('--btu-host-glyph', plan.hostGlyph.content);
            if (plan.hostGlyph.fontFamily) icon.style.setProperty('--btu-host-font', plan.hostGlyph.fontFamily);
            if (plan.hostGlyph.fontWeight) icon.style.setProperty('--btu-host-weight', plan.hostGlyph.fontWeight);
            if (plan.hostGlyph.fontStyle) icon.style.setProperty('--btu-host-style', plan.hostGlyph.fontStyle);
            if (plan.hostGlyph.color) icon.style.setProperty('--btu-host-color', plan.hostGlyph.color);
            if (plan.hostGlyph.textShadow) icon.style.setProperty('--btu-host-shadow', plan.hostGlyph.textShadow);
        }
        if (plan.hostGraphic) {
            const g = plan.hostGraphic;
            if (g.bgImage) {
                icon.style.setProperty('--btu-host-bg-image', g.bgImage);
                icon.style.setProperty('--btu-host-bg-size', g.bgSize);
                icon.style.setProperty('--btu-host-bg-pos', g.bgPos);
                icon.style.setProperty('--btu-host-bg-repeat', g.bgRepeat);
            }
            if (g.maskImage) {
                icon.style.setProperty('--btu-host-mask-image', g.maskImage);
                icon.style.setProperty('--btu-host-bg-color', g.bgColor || 'currentColor');
            }
            if (g.filter) icon.style.setProperty('--btu-host-filter', g.filter);
            if (g.borderRadius) icon.style.setProperty('--btu-host-radius', g.borderRadius);
        }
        if (plan.fix) icon.dataset.btuIconFix = plan.fix;
        if (plan.fixSizeTarget) icon.dataset.btuIconSize = plan.fixSizeTarget;
        if (plan.fixMaskBgTarget) icon.dataset.btuIconMaskBg = plan.fixMaskBgTarget;
    }
}

function captureDrawerIconAppearance(drawerEl) {
    if (!isHtmlElement(drawerEl)) return null;
    const icon = drawerEl.querySelector(':scope > .drawer-toggle > .drawer-icon');
    if (!isHtmlElement(icon)) return null;
    if (icon.dataset.btuIconFix === 'restore-glyph') return null;

    if (icon.children.length > 0) {
        return { kind: 'child', sourceIcon: icon };
    }

    let elCs;
    let beforeCs;
    let afterCs;
    try {
        elCs = getComputedStyle(icon);
        beforeCs = getComputedStyle(icon, '::before');
        afterCs = getComputedStyle(icon, '::after');
    } catch {
        return null;
    }

    const srcCs = hasRenderedGraphic(beforeCs, true)
        ? beforeCs
        : hasRenderedGraphic(afterCs, true)
          ? afterCs
          : hasRenderedGraphic(elCs, false)
            ? elCs
            : null;

    if (srcCs) {
        const graphic = extractGraphicSpecFromCs(srcCs, elCs);
        return graphic ? { kind: 'graphic', ...graphic } : null;
    }

    const activeCs = hasRenderedGlyph(beforeCs, true)
        ? beforeCs
        : hasRenderedGlyph(afterCs, true)
          ? afterCs
          : null;
    if (activeCs) {
        const text = extractVisibleContentText(activeCs.content);
        const isHostGlyph = icon.dataset.btuIconFix === 'host-glyph';
        const isCustomGlyph = isHostGlyph || (Boolean(text) && !isPrivateUseGlyph(text) && !isFontAwesomeFamily(activeCs.fontFamily));
        if (isCustomGlyph && text) {
            const fg = parseRgbaStr(activeCs.color);
            return {
                kind: 'custom-glyph',
                text,
                fontFamily: activeCs.fontFamily || '',
                fontWeight: activeCs.fontWeight || '400',
                fontStyle: activeCs.fontStyle || 'normal',
                color: fg && fg.a >= 0.2 ? activeCs.color : '',
                textShadow: activeCs.textShadow && activeCs.textShadow !== 'none' ? activeCs.textShadow : '',
            };
        }
        if (icon.dataset.btuIconFix !== 'restore-color') {
            const fg = parseRgbaStr(activeCs.color);
            if (fg && fg.a >= 0.2) {
                return {
                    kind: 'glyph',
                    color: activeCs.color,
                    textShadow: activeCs.textShadow && activeCs.textShadow !== 'none' ? activeCs.textShadow : '',
                };
            }
        }
    }
    return null;
}

function clearSyncedThemeIcon(slotEl) {
    if (!isHtmlElement(slotEl)) return;
    slotEl.classList.remove('has-synced-graphic');
    slotEl.querySelectorAll(':scope > .st-synced-theme-ico').forEach(el => el.remove());
    const baseIcon = slotEl.querySelector(':scope > i');
    if (isHtmlElement(baseIcon)) {
        baseIcon.hidden = false;
        baseIcon.style.removeProperty('color');
        baseIcon.style.removeProperty('text-shadow');
    }
}

function applySyncedThemeIcon(slotEl, drawerEl, { syncGlyphColor = true, maskUseCurrentColor = false } = {}) {
    if (!isHtmlElement(slotEl)) return false;
    clearSyncedThemeIcon(slotEl);
    const spec = captureDrawerIconAppearance(drawerEl);
    if (!spec) return false;

    const baseIcon = slotEl.querySelector(':scope > i');
    if (spec.kind === 'child') {
        const host = document.createElement('span');
        host.className = 'st-synced-theme-ico is-child';
        host.setAttribute('aria-hidden', 'true');
        for (const child of spec.sourceIcon.children) {
            const clone = child.cloneNode(true);
            if (clone instanceof Element) {
                clone.removeAttribute('id');
                clone.querySelectorAll('[id]').forEach(el => el.removeAttribute('id'));
            }
            host.appendChild(clone);
        }
        if (isHtmlElement(baseIcon)) baseIcon.hidden = true;
        slotEl.classList.add('has-synced-graphic');
        slotEl.prepend(host);
        return true;
    }

    if (spec.kind === 'graphic') {
        const box = document.createElement('span');
        box.className = 'st-synced-theme-ico';
        box.setAttribute('aria-hidden', 'true');
        if (spec.bgImage) {
            box.style.backgroundImage = spec.bgImage;
            box.style.backgroundSize = spec.bgSize;
            box.style.backgroundPosition = spec.bgPos;
            box.style.backgroundRepeat = spec.bgRepeat;
        }
        if (spec.maskImage) {
            box.style.maskImage = spec.maskImage;
            box.style.webkitMaskImage = spec.maskImage;
            box.style.maskSize = 'contain';
            box.style.webkitMaskSize = 'contain';
            box.style.maskPosition = 'center';
            box.style.webkitMaskPosition = 'center';
            box.style.maskRepeat = 'no-repeat';
            box.style.webkitMaskRepeat = 'no-repeat';
            box.style.backgroundColor = maskUseCurrentColor ? 'currentColor' : spec.bgColor || 'currentColor';
        }
        if (spec.filter) box.style.filter = spec.filter;
        if (spec.borderRadius) box.style.borderRadius = spec.borderRadius;
        if (isHtmlElement(baseIcon)) baseIcon.hidden = true;
        slotEl.classList.add('has-synced-graphic');
        slotEl.prepend(box);
        return true;
    }

    if (spec.kind === 'custom-glyph') {
        const glyphBox = document.createElement('span');
        glyphBox.className = 'st-synced-theme-ico is-glyph';
        glyphBox.setAttribute('aria-hidden', 'true');
        glyphBox.textContent = spec.text;
        if (spec.fontFamily) glyphBox.style.fontFamily = spec.fontFamily;
        if (spec.fontWeight) glyphBox.style.fontWeight = spec.fontWeight;
        if (spec.fontStyle) glyphBox.style.fontStyle = spec.fontStyle;
        if (syncGlyphColor && spec.color) glyphBox.style.color = spec.color;
        if (spec.textShadow) glyphBox.style.textShadow = spec.textShadow;
        if (isHtmlElement(baseIcon)) baseIcon.hidden = true;
        slotEl.classList.add('has-synced-graphic');
        slotEl.prepend(glyphBox);
        return true;
    }

    if (spec.kind === 'glyph' && syncGlyphColor && isHtmlElement(baseIcon)) {
        if (spec.color) baseIcon.style.color = spec.color;
        if (spec.textShadow) baseIcon.style.textShadow = spec.textShadow;
        return true;
    }
    return false;
}

function resolveNativeDrawerByModuleId(modId) {
    if (!modId) return null;
    const holder = document.getElementById('top-settings-holder');
    if (!holder) return null;
    const targetId = modId === 'worldinfo' ? 'WI-SP-button' : modId;
    if (!BUILTIN_DRAWER_IDS.has(targetId)) return null;
    const drawer = holder.querySelector(`:scope > #${CSS.escape(targetId)}`);
    return isHtmlElement(drawer) ? drawer : null;
}

function syncReadMoreThemeIcons() {
    if (!readMoreOpen || !readMorePopover) return;
    const locked = isReadRightVisualLocked();
    for (const tile of readMorePopover.querySelectorAll('.st-rmore-tile[data-rmore-idx]')) {
        const slot = tile.querySelector('.st-rmore-ico-wrap');
        if (!isHtmlElement(slot)) continue;
        if (locked) {
            clearSyncedThemeIcon(slot);
            continue;
        }
        const item = readMoreItems[Number(tile.dataset.rmoreIdx)];
        if (!item) continue;
        const drawer = item.kind === '3p' ? item.drawer : resolveNativeDrawerByModuleId(item.id);
        if (drawer) applySyncedThemeIcon(slot, drawer);
        else clearSyncedThemeIcon(slot);
    }
}

function syncWorkspaceRailThemeIcons() {
    const mrail = document.querySelector('#st-workspace .st-ws-mrail');
    if (!isHtmlElement(mrail)) return;
    const locked = isReadRightVisualLocked();
    for (const btn of mrail.querySelectorAll('.st-ws-mbtn[data-ws-mod]')) {
        if (!isHtmlElement(btn)) continue;
        const modId = btn.dataset.wsMod;
        if (locked) {
            clearSyncedThemeIcon(btn);
            continue;
        }
        const drawer = resolveNativeDrawerByModuleId(modId);
        if (drawer) applySyncedThemeIcon(btn, drawer, { syncGlyphColor: false, maskUseCurrentColor: true });
        else clearSyncedThemeIcon(btn);
    }
}

function handleWsRailRendered() {
    syncWorkspaceRailThemeIcons();
}

export function syncThemeChromeVisuals({ refreshPalette = false } = {}) {
    if (!rail && !readRight) return;
    if (refreshPalette) applyThemePalette();
    const surfaceInfo = syncThemeChromeSurface();
    auditDrawerIcons(surfaceInfo);
    syncReadMoreThemeIcons();
    syncWorkspaceRailThemeIcons();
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
    // 扩展快捷菜单内置「管理第三方扩展 / 安装扩展」入口，按钮始终保持可见
    railExtMenuBtn.hidden = false;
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
    const hadMenu = Boolean(activeRailMenu);
    activeRailMenu = null;
    railMenuItems = [];
    if (railPopupMenu) {
        railPopupMenu.classList.remove('is-open');
        railPopupMenu.setAttribute('aria-hidden', 'true');
        railPopupMenu.innerHTML = '';
    }
    railTtBtn?.classList.remove('is-active');
    railExtMenuBtn?.classList.remove('is-active');
    if (hadMenu) syncRailHighlight();
}

const mobRailScroll = {
    hidden: false,
    lastEl: null,
    lastScrollTop: 0,
    dir: 0,
    accum: 0,
    suppressUntil: 0,
};

export function setMobileRailHidden(hidden, { suppressMs = 0 } = {}) {
    if (suppressMs > 0) {
        mobRailScroll.suppressUntil = Math.max(mobRailScroll.suppressUntil, performance.now() + suppressMs);
    }
    const canHide =
        window.innerWidth <= 768 &&
        document.body.classList.contains('st-shelf-open') &&
        !rail?.classList.contains('is-mob-hub-open') &&
        !activeRailMenu;
    const next = Boolean(hidden) && canHide;
    mobRailScroll.hidden = next;
    rail?.classList.toggle('is-mob-rail-hidden', next);
}

export function resetMobileRailScroll(scrollEl = null, { suppressMs = 180 } = {}) {
    mobRailScroll.lastEl = scrollEl;
    mobRailScroll.lastScrollTop = Math.max(0, scrollEl?.scrollTop || 0);
    mobRailScroll.dir = 0;
    mobRailScroll.accum = 0;
    setMobileRailHidden(false, { suppressMs });
}

export function notifyMobileRailScroll(scrollEl) {
    if (!scrollEl || window.innerWidth > 768 || !document.body.classList.contains('st-shelf-open')) return;
    if (rail?.classList.contains('is-mob-hub-open') || activeRailMenu) {
        if (mobRailScroll.hidden) setMobileRailHidden(false);
        return;
    }

    const st = Math.max(0, scrollEl.scrollTop || 0);
    const maxScroll = Math.max(0, (scrollEl.scrollHeight || 0) - (scrollEl.clientHeight || 0));

    if (scrollEl !== mobRailScroll.lastEl) {
        mobRailScroll.lastEl = scrollEl;
        mobRailScroll.lastScrollTop = st;
        mobRailScroll.dir = 0;
        mobRailScroll.accum = 0;
        return;
    }

    if (performance.now() < mobRailScroll.suppressUntil) {
        mobRailScroll.lastScrollTop = st;
        mobRailScroll.dir = 0;
        mobRailScroll.accum = 0;
        return;
    }

    const delta = st - mobRailScroll.lastScrollTop;
    mobRailScroll.lastScrollTop = st;
    if (Math.abs(delta) < 0.5) return;

    if (st <= 12 || (maxScroll > 60 && maxScroll - st <= 18)) {
        mobRailScroll.dir = 0;
        mobRailScroll.accum = 0;
        if (mobRailScroll.hidden) setMobileRailHidden(false);
        return;
    }

    const dir = delta > 0 ? 1 : -1;
    if (dir !== mobRailScroll.dir) {
        mobRailScroll.dir = dir;
        mobRailScroll.accum = 0;
    }
    mobRailScroll.accum += Math.abs(delta);

    if (dir > 0) {
        if (!mobRailScroll.hidden && st >= 28 && mobRailScroll.accum >= 22) {
            mobRailScroll.accum = 0;
            setMobileRailHidden(true);
        }
    } else {
        const nearBottom = maxScroll - st <= 6;
        if (!nearBottom && mobRailScroll.hidden && mobRailScroll.accum >= 14) {
            mobRailScroll.accum = 0;
            setMobileRailHidden(false);
        }
    }
}

function setMobileHubOpen(open) {
    if (!rail) return;
    const next = Boolean(open);
    const changed = rail.classList.contains('is-mob-hub-open') !== next;
    if (next) {
        closeRailPopupMenu();
        setMobileRailHidden(false);
        syncDrawerShortLabels();
    }
    rail.classList.toggle('is-mob-hub-open', next);
    if (changed) syncRailHighlight();
    if (next) scheduleSyncThemeChrome();
}

function renderRailPopupMenu(kind) {
    if (!railPopupMenu) return;
    const { tt, community } = collectInputMenuEntries();
    const items = kind === 'tt' ? tt : community;
    railMenuItems = items;

    const title = kind === 'tt' ? 'TauriTavern 工具' : '扩展快捷菜单';
    const mgrBarHtml =
        kind === 'community'
            ? `<div class="st-rm-mgr-bar">
                   <button type="button" class="st-rm-mgr-btn" data-rm-act="open-ext-manager" title="查看与管理已安装的第三方扩展">
                       <i class="fa-solid fa-cubes fa-fw" aria-hidden="true"></i>
                       <span>管理第三方扩展</span>
                   </button>
                   <button type="button" class="st-rm-mgr-install" data-rm-act="install-ext" title="安装新扩展" aria-label="安装新扩展">
                       <i class="fa-solid fa-cloud-arrow-down" aria-hidden="true"></i>
                   </button>
               </div>`
            : '';
    railPopupMenu.innerHTML = `
        <div class="st-rm-head">
            <span>${esc(title)}</span>
        </div>
        ${mgrBarHtml}
        <div class="st-rm-list">
            ${
                items.length === 0
                    ? `<div class="st-rm-empty">${kind === 'community' ? '暂无扩展快捷项' : '暂无可用项'}</div>`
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

    // 定位：在开放态读取触发按钮几何与真实菜单尺寸，再严格钳制进视口
    positionRailPopupMenu(kind);
}

function positionRailPopupMenu(kind) {
    if (!railPopupMenu) return;
    const anchorBtn = kind === 'tt' ? railTtBtn : railExtMenuBtn;
    const vw = window.innerWidth || 390;
    const vh = window.innerHeight || 780;
    const isMob = vw <= 768;
    const anchorRect = anchorBtn ? anchorBtn.getBoundingClientRect() : null;

    railPopupMenu.style.removeProperty('top');
    railPopupMenu.style.removeProperty('bottom');
    railPopupMenu.style.removeProperty('left');
    railPopupMenu.style.removeProperty('right');
    railPopupMenu.style.removeProperty('max-height');

    const maxW = Math.min(260, vw - 16);
    const mobBottomPx = isMob
        ? Math.max(74, Math.round(vh - (rail ? rail.getBoundingClientRect().top : vh - 66) + 8))
        : 14;
    const maxHCap = isMob
        ? Math.min(Math.round(vh * 0.64), 420, Math.max(140, vh - mobBottomPx - 12))
        : Math.min(Math.round(vh * 0.64), 420, Math.max(140, vh - 24));
    railPopupMenu.style.maxHeight = `${maxHCap}px`;

    const rect = railPopupMenu.getBoundingClientRect();
    const menuW = Math.max(184, Math.min(maxW, Math.ceil(rect.width || 216)));
    const menuH = Math.min(maxHCap, Math.ceil(rect.height || 220));

    if (isMob) {
        railPopupMenu.style.bottom = `${mobBottomPx}px`;
        if (anchorRect && (anchorRect.width > 0 || anchorRect.height > 0)) {
            const idealLeft = anchorRect.left + anchorRect.width / 2 - menuW / 2;
            const clampedLeft = Math.max(8, Math.min(vw - menuW - 8, Math.round(idealLeft)));
            railPopupMenu.style.left = `${clampedLeft}px`;
        } else {
            railPopupMenu.style.right = '8px';
        }
    } else {
        const railW = parseFloat(getComputedStyle(document.body).getPropertyValue('--st-rail-w')) || 64;
        const leftPx = Math.max(8, Math.min(vw - menuW - 8, Math.round(railW + 8)));
        railPopupMenu.style.left = `${leftPx}px`;
        if (anchorRect && (anchorRect.width > 0 || anchorRect.height > 0)) {
            const maxBottom = Math.max(12, vh - menuH - 12);
            const idealBottom = Math.round(vh - anchorRect.bottom);
            const clampedBottom = Math.max(12, Math.min(maxBottom, idealBottom));
            railPopupMenu.style.bottom = `${clampedBottom}px`;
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
    setMobileRailHidden(false);
    activeRailMenu = kind;
    syncRailHighlight();
    railPopupMenu?.classList.add('is-open');
    railPopupMenu?.setAttribute('aria-hidden', 'false');
    renderRailPopupMenu(kind);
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
    if (readMoreOpen) {
        if (!readMorePopover?.contains(target) && !readMoreBtn?.contains(target)) {
            closeReadMorePopover();
            suppressDoubleTapUntil = performance.now() + 360;
        }
    }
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
/* 阅读页设置项排序、折叠收纳与「更多」弹层（整合单栏 & 分体双栏共用）     */
/* ------------------------------------------------------------------ */

function extractDrawerMeta(drawer) {
    const toggle = drawer.querySelector(':scope > .drawer-toggle');
    const icon = toggle?.querySelector('.drawer-icon');
    const isCore = BUILTIN_DRAWER_IDS.has(drawer.id);
    const meta = READ_SET_ITEM_MAP.get(drawer.id);
    const label =
        meta?.shortLabel ||
        toggle?.dataset?.btuLabelFull ||
        toggle?.dataset?.btuLabel ||
        String(icon?.getAttribute('title') || toggle?.getAttribute('title') || '扩展插件').trim().slice(0, 14) ||
        '扩展插件';
    let iconClass = meta?.icon || 'fa-solid fa-puzzle-piece';
    if (!isCore && icon) {
        const clsList = [...icon.classList].filter(
            c =>
                c.startsWith('fa') &&
                c !== 'drawer-icon' &&
                c !== 'openIcon' &&
                c !== 'closedIcon' &&
                c !== 'redOverlayGlow',
        );
        if (clsList.length > 0) iconClass = clsList.join(' ');
    }
    return { isCore, label, iconClass };
}

function syncReadSetOrderAndFold(prefs = getPrefs()) {
    const orderList = sanitizeReadSetOrder(prefs.readSetOrder);
    const foldEnabled = prefs.readSetFoldEnabled !== false;
    const foldedSet = new Set(foldEnabled ? sanitizeReadSetFolded(prefs.readSetFolded) : []);
    const showFav = prefs.showWorkspaceFavorites !== false;

    const orderMap = new Map();
    orderList.forEach((id, idx) => orderMap.set(id, (idx + 1) * 10));

    let foldedCount = 0;
    const visibleOrdered = [];

    if (readFavBtn) {
        const favOrder = orderMap.get('favorites') ?? 10;
        const favFolded = showFav && foldedSet.has('favorites');
        readFavBtn.style.setProperty('--btu-read-order', String(favOrder));
        readFavBtn.classList.toggle('st-btu-folded', favFolded);
        readFavBtn.classList.remove('is-visual-last');
        if (showFav && !favFolded) visibleOrdered.push({ el: readFavBtn, order: favOrder });
        if (favFolded) foldedCount += 1;
    }

    if (readSettingsBtn) {
        const setOrder = orderMap.get('st-ui-settings') ?? 70;
        const setFolded = foldedSet.has('st-ui-settings');
        readSettingsBtn.style.setProperty('--btu-read-order', String(setOrder));
        readSettingsBtn.classList.toggle('st-btu-folded', setFolded);
        readSettingsBtn.classList.remove('is-visual-last');
        if (!setFolded) visibleOrdered.push({ el: readSettingsBtn, order: setOrder });
        if (setFolded) foldedCount += 1;
    }

    const holder = document.getElementById('top-settings-holder');
    let thirdPartyIdx = 0;
    if (holder) {
        for (const drawer of holder.querySelectorAll(':scope > .drawer')) {
            if (!isHtmlElement(drawer)) continue;
            drawer.classList.remove('is-visual-last');
            const isCore = BUILTIN_DRAWER_IDS.has(drawer.id);
            if (isCore) {
                const ord = orderMap.get(drawer.id) ?? 200;
                const isFolded = foldedSet.has(drawer.id);
                drawer.style.setProperty('--btu-read-order', String(ord));
                drawer.classList.toggle('st-btu-folded', isFolded);
                drawer.classList.remove('st-btu-3p');
                if (!isFolded) visibleOrdered.push({ el: drawer, order: ord });
                if (isFolded) foldedCount += 1;
            } else {
                thirdPartyIdx += 1;
                const ord = 500 + thirdPartyIdx * 10;
                const isFolded = foldEnabled;
                drawer.style.setProperty('--btu-read-order', String(ord));
                drawer.classList.add('st-btu-3p');
                drawer.classList.toggle('st-btu-folded', isFolded);
                if (!isFolded) visibleOrdered.push({ el: drawer, order: ord });
                if (isFolded) foldedCount += 1;
            }
        }
    }

    if (visibleOrdered.length > 0) {
        visibleOrdered.sort((a, b) => a.order - b.order);
        visibleOrdered[visibleOrdered.length - 1].el.classList.add('is-visual-last');
    }

    if (readMoreBtn) {
        const showMore = singleMode || foldedCount > 0;
        readMoreBtn.hidden = !showMore;
    }

    if (readExpandBtn) {
        readExpandBtn.hidden = !singleMode || visibleOrdered.length === 0;
    }

    syncSingleSettingsExpandedState(prefs);

    if (readMoreOpen) {
        renderReadMorePopover();
    }
}

function isSingleSettingsExpanded(prefs = getPrefs(), vw = window.innerWidth || 390) {
    return vw <= 768 ? Boolean(prefs.mobReadSettingsExpanded) : prefs.pcReadSettingsExpanded !== false;
}

function syncSingleSettingsExpandedState(prefs = getPrefs(), { scrollReveal = false } = {}) {
    if (!readRight) return;
    if (!singleMode) {
        readRight.classList.remove('is-set-collapsed');
        return;
    }
    const expanded = isSingleSettingsExpanded(prefs);
    readRight.classList.toggle('is-set-collapsed', !expanded);
    if (readExpandBtn) {
        const label = expanded ? '收起设置项' : '展开设置项';
        readExpandBtn.title = label;
        readExpandBtn.setAttribute('aria-label', label);
        readExpandBtn.setAttribute('aria-expanded', expanded ? 'true' : 'false');
    }
    if (!expanded && readRightDrawers) {
        readRightDrawers.scrollLeft = 0;
    } else if (scrollReveal && expanded && readRightDrawers && window.innerWidth <= 768) {
        requestAnimationFrame(() => {
            if (!readRightDrawers) return;
            const sep = readRightDrawers.querySelector('.st-rr-group-sep');
            if (isHtmlElement(sep) && readRightDrawers.scrollWidth > readRightDrawers.clientWidth + 4) {
                const targetLeft = Math.max(0, sep.offsetLeft - 52);
                readRightDrawers.scrollTo({ left: targetLeft, behavior: 'smooth' });
            }
        });
    }
}

function closeReadMorePopover() {
    readMoreOpen = false;
    readMoreItems = [];
    if (readMorePopover) {
        readMorePopover.classList.remove('is-open');
        readMorePopover.setAttribute('aria-hidden', 'true');
        readMorePopover.innerHTML = '';
    }
    readMoreBtn?.classList.remove('is-active');
    readRight?.classList.remove('is-more-open');
    scheduleSingleIdleHide();
}

function positionReadMorePopover() {
    if (!readMorePopover || !readMoreBtn) return;
    const vw = window.innerWidth || 390;
    const vh = window.innerHeight || 780;
    const isMob = vw <= 768;
    const btnRect = readMoreBtn.getBoundingClientRect();
    const panelRect = singleMode ? readRight?.querySelector('.st-rr-panel')?.getBoundingClientRect() : null;

    readMorePopover.style.removeProperty('top');
    readMorePopover.style.removeProperty('bottom');
    readMorePopover.style.removeProperty('left');
    readMorePopover.style.removeProperty('right');
    readMorePopover.style.removeProperty('max-height');

    const popW = isMob ? Math.min(vw - 16, 380) : Math.min(348, vw - 16);
    const baseMaxH = Math.min(Math.round(vh * 0.72), 520, Math.max(160, vh - 20));
    readMorePopover.style.width = `${popW}px`;
    readMorePopover.style.maxHeight = `${baseMaxH}px`;

    const measuredH = Math.min(baseMaxH, Math.ceil(readMorePopover.getBoundingClientRect().height || 260));

    if (singleMode) {
        const topPx = Math.max(8, Math.round((panelRect?.bottom || btnRect.bottom) + 6));
        const availBelow = Math.max(140, vh - topPx - 10);
        const finalMaxH = Math.min(baseMaxH, availBelow);
        const usedH = Math.min(measuredH, finalMaxH);
        const clampedTop = Math.max(8, Math.min(vh - usedH - 10, topPx));
        readMorePopover.style.top = `${clampedTop}px`;
        readMorePopover.style.maxHeight = `${finalMaxH}px`;
        let leftPx;
        if (isMob) {
            leftPx = Math.max(8, Math.round((vw - popW) / 2));
        } else if (btnRect.left + popW <= vw - 12) {
            leftPx = Math.max(10, Math.round(btnRect.left));
        } else {
            leftPx = Math.max(10, Math.min(vw - popW - 10, Math.round(btnRect.right - popW)));
        }
        readMorePopover.style.left = `${leftPx}px`;
        return;
    }

    // 分体双栏：就近锚定在触发按钮旁，水平与垂直双向防越界
    const preferLeft = btnRect.left > vw / 2;
    let leftPx = preferLeft ? Math.round(btnRect.left - popW - 8) : Math.round(btnRect.right + 8);
    if (leftPx < 8 || leftPx + popW > vw - 8) {
        leftPx = Math.max(8, Math.min(vw - popW - 8, Math.round(btnRect.right - popW)));
    }
    readMorePopover.style.left = `${leftPx}px`;

    const idealTop = btnRect.top > vh * 0.52 ? Math.round(btnRect.bottom - measuredH) : Math.round(btnRect.top);
    const clampedTop = Math.max(10, Math.min(vh - measuredH - 12, idealTop));
    readMorePopover.style.top = `${clampedTop}px`;
}

function renderReadMorePopover() {
    if (!readMorePopover) return;
    const prefs = getPrefs();
    const orderList = sanitizeReadSetOrder(prefs.readSetOrder);
    const foldEnabled = prefs.readSetFoldEnabled !== false;
    const foldedSet = new Set(foldEnabled ? sanitizeReadSetFolded(prefs.readSetFolded) : []);
    const showFav = prefs.showWorkspaceFavorites !== false;
    const activeMod = getActiveWorkspaceModule();

    const mainItems = [];
    const hiddenItems = [];
    for (const id of orderList) {
        if (id === 'favorites' && !showFav) continue;
        const meta = READ_SET_ITEM_MAP.get(id);
        if (!meta) continue;
        const isFolded = foldedSet.has(id);
        const isActive =
            (id === 'favorites' && activeMod === FAVORITES_MODULE_ID) ||
            (id === 'WI-SP-button' && (activeMod === 'worldinfo' || activeMod === 'WI-SP-button')) ||
            id === activeMod;
        const entry = {
            kind: 'core',
            id,
            label: meta.shortLabel,
            fullLabel: meta.label,
            icon: meta.icon,
            isActive,
            isFolded,
        };
        if (isFolded) hiddenItems.push(entry);
        else mainItems.push(entry);
    }

    const thirdPartyItems = [];
    const holder = document.getElementById('top-settings-holder');
    if (holder) {
        for (const drawer of holder.querySelectorAll(':scope > .drawer')) {
            if (!isHtmlElement(drawer) || BUILTIN_DRAWER_IDS.has(drawer.id)) continue;
            const info = extractDrawerMeta(drawer);
            thirdPartyItems.push({
                kind: '3p',
                drawer,
                label: info.label,
                fullLabel: info.label,
                icon: info.iconClass,
                isActive: Boolean(drawer.querySelector(':scope > .drawer-content.openDrawer')),
                isFolded: foldEnabled,
            });
        }
    }

    readMoreItems = [...mainItems, ...hiddenItems, ...thirdPartyItems];

    const renderTile = (item, idx) => `
        <button type="button" class="st-rmore-tile${item.isActive ? ' is-active' : ''}${item.isFolded ? ' is-folded' : ''}" data-rmore-idx="${idx}"${item.kind === 'core' ? ` data-rmore-mod="${esc(item.id)}"` : ''} title="${esc(item.fullLabel)}">
            <span class="st-rmore-ico-wrap">
                <i class="${esc(item.icon)}" aria-hidden="true"></i>
            </span>
            <span>${esc(item.label)}</span>
        </button>`;

    const mainHtml =
        mainItems.length > 0
            ? `<div class="st-rmore-sec">
                   <div class="st-rmore-sec-head">
                       <span class="st-rmore-sec-title">${hiddenItems.length > 0 ? '主栏设置' : '全部设置'}</span>
                       <span class="st-rmore-sec-cnt">${mainItems.length}</span>
                   </div>
                   <div class="st-rmore-grid">${mainItems.map((it, i) => renderTile(it, i)).join('')}</div>
               </div>`
            : '';

    const hiddenOffset = mainItems.length;
    const hiddenHtml =
        hiddenItems.length > 0
            ? `<div class="st-rmore-sec is-hidden-sec">
                   <div class="st-rmore-sec-head">
                       <span class="st-rmore-sec-title">已隐藏设置</span>
                       <span class="st-rmore-sec-cnt">${hiddenItems.length}</span>
                   </div>
                   <div class="st-rmore-grid">${hiddenItems.map((it, i) => renderTile(it, hiddenOffset + i)).join('')}</div>
               </div>`
            : '';

    const tpOffset = hiddenOffset + hiddenItems.length;
    const tpHtml =
        thirdPartyItems.length > 0
            ? `<div class="st-rmore-sec">
                   <div class="st-rmore-sec-head">
                       <span class="st-rmore-sec-title">扩展入口</span>
                       <span class="st-rmore-sec-cnt">${thirdPartyItems.length}</span>
                   </div>
                   <div class="st-rmore-grid">${thirdPartyItems.map((it, i) => renderTile(it, tpOffset + i)).join('')}</div>
               </div>`
            : '';

    readMorePopover.innerHTML = `
        <div class="st-rmore-head">
            <span class="st-rmore-title">全部设置</span>
            <button type="button" class="st-rmore-close" data-rmore-act="close-more" title="关闭" aria-label="关闭">
                <i class="fa-solid fa-xmark" aria-hidden="true"></i>
            </button>
        </div>
        <div class="st-rmore-body">
            ${mainHtml}
            ${hiddenHtml}
            ${tpHtml}
        </div>
        <div class="st-rmore-foot">
            <button type="button" class="st-rmore-config" data-rmore-act="open-layout-settings">
                <i class="fa-solid fa-sliders" aria-hidden="true"></i>
                <span>自定义顺序与显示</span>
            </button>
        </div>`;

    positionReadMorePopover();
    syncReadMoreThemeIcons();
}

function toggleReadMorePopover() {
    if (readMoreOpen) {
        closeReadMorePopover();
        return;
    }
    closeThirdPartyNativeDrawers();
    readMoreOpen = true;
    clearSingleIdleHideTimer();
    readMoreBtn?.classList.add('is-active');
    readRight?.classList.add('is-more-open');
    readMorePopover?.classList.add('is-open');
    readMorePopover?.setAttribute('aria-hidden', 'false');
    renderReadMorePopover();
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
    const hubOpen = Boolean(rail?.classList.contains('is-mob-hub-open'));
    const hasOverlay = Boolean(activeRailMenu || hubOpen);
    if (railShelfBtn) {
        railShelfBtn.classList.toggle('is-active', onShelf && !activeModule && !hasOverlay);
    }
    if (railFavBtn) {
        railFavBtn.classList.toggle('is-active', activeModule === FAVORITES_MODULE_ID && !hasOverlay);
    }
    if (readFavBtn) {
        readFavBtn.classList.toggle('is-active', activeModule === FAVORITES_MODULE_ID);
    }
    if (railSettingsBtn) {
        railSettingsBtn.classList.toggle('is-active', activeModule === 'st-ui-settings' && !hasOverlay);
    }
    if (readSettingsBtn) {
        readSettingsBtn.classList.toggle('is-active', activeModule === 'st-ui-settings');
    }
    if (railMobHubBtn) {
        const isCoreMod = Boolean(activeModule && activeModule !== 'st-ui-settings');
        railMobHubBtn.classList.toggle('has-active-mod', isCoreMod);
        railMobHubBtn.classList.toggle('is-active', hubOpen || (isCoreMod && !activeRailMenu));
    }
    railTtBtn?.classList.toggle('is-active', activeRailMenu === 'tt');
    railExtMenuBtn?.classList.toggle('is-active', activeRailMenu === 'community');
    setMobileRailHidden(false);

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

/** 供系统返回键关闭阅读页「更多」弹层、首页底栏整合弹窗或 TT / 社区扩展纵向菜单 */
export function handleChromeBack() {
    if (readMoreOpen) {
        closeReadMorePopover();
        return true;
    }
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
/* 阅读页布局与显隐控制（整合单栏 + 经典分体双栏）                         */
/* ------------------------------------------------------------------ */

function resolveReaderModeState(prefs = getPrefs(), vw = window.innerWidth || 390) {
    const isPcViewport = vw > 768;
    const mode = isPcViewport
        ? prefs.pcReadLayoutMode === 'single'
            ? 'single'
            : 'dual'
        : prefs.mobReadLayoutMode === 'dual'
          ? 'dual'
          : 'single';
    const autoHide = isPcViewport ? prefs.pcReadAutoHide !== false : prefs.mobReadAutoHide !== false;
    const scrollUpReveal = isPcViewport ? prefs.pcReadScrollUpReveal !== false : prefs.mobReadScrollUpReveal !== false;
    const rawIdle = isPcViewport ? prefs.pcReadIdleHideSec : prefs.mobReadIdleHideSec;
    const idleHideSec = Number.isFinite(Number(rawIdle)) ? Math.max(0, Math.round(Number(rawIdle))) : 5;
    return { isPcViewport, isSingle: mode === 'single', pos: 'reader', autoHide, scrollUpReveal, idleHideSec };
}

function getReaderLayoutSignature(prefs = getPrefs(), { compact = false, isPcViewport = false } = {}) {
    const modeState = resolveReaderModeState(prefs, isPcViewport ? 1024 : 390);
    const foldSig = [
        prefs.readSetFoldEnabled !== false ? '1' : '0',
        prefs.showWorkspaceFavorites !== false ? '1' : '0',
        (prefs.readSetOrder || []).join(','),
        (prefs.readSetFolded || []).join(','),
    ].join('/');
    if (modeState.isSingle) {
        return [
            isPcViewport ? 'pc-single' : 'mob-single',
            modeState.pos,
            modeState.autoHide ? '1' : '0',
            modeState.scrollUpReveal ? '1' : '0',
            String(modeState.idleHideSec),
            prefs.readBlankTapMode || 'single',
            prefs.readExitTwoStep !== false ? '1' : '0',
            isPcViewport
                ? prefs.pcReadSettingsExpanded !== false
                    ? '1'
                    : '0'
                : prefs.mobReadSettingsExpanded
                  ? '1'
                  : '0',
            foldSig,
        ].join('|');
    }
    if (!compact) {
        return [
            'pc',
            prefs.pcReadNavDir,
            prefs.pcReadNavV,
            prefs.pcReadNavH,
            prefs.pcReadSetDir,
            prefs.pcReadSetV,
            prefs.pcReadSetH,
            foldSig,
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
            foldSig,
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
        foldSig,
    ].join('|');
}

function measureReaderContentBounds(sheldRect, vw) {
    const sheldLeft = sheldRect && sheldRect.width >= 120 ? sheldRect.left : Math.round(vw * 0.2);
    const sheldRight = sheldRect && sheldRect.width >= 120 ? sheldRect.right : Math.round(vw * 0.8);
    const sheldW = Math.max(120, sheldRight - sheldLeft);

    const sendForm = document.getElementById('send_form');
    const sendRect = sendForm?.getBoundingClientRect?.();
    const useSendBounds =
        sendRect &&
        sendRect.width >= Math.max(200, sheldW * 0.6) &&
        sendRect.left >= sheldLeft - 2 &&
        sendRect.right <= sheldRight + 2;

    return {
        sheldLeft,
        sheldRight,
        barLeft: useSendBounds ? sendRect.left : sheldLeft,
        barRight: useSendBounds ? sendRect.right : sheldRight,
    };
}

function measureReaderViewport(preViewport = null) {
    let viewport;
    if (preViewport) {
        viewport = preViewport;
    } else {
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
        const { sheldLeft, sheldRight, barLeft, barRight } = measureReaderContentBounds(sheldRect, vw);
        viewport = { width: vw, height: vh, topInset, bottomInset, formTop, sheldLeft, sheldRight, barLeft, barRight };
    }

    const holder = document.getElementById('top-settings-holder');
    const visibleDrawers = holder
        ? [...holder.querySelectorAll(':scope > .drawer')].filter(d => !d.classList.contains('st-btu-folded')).length
        : 6;
    const extraCount =
        (readFavBtn && !readFavBtn.hidden && !readFavBtn.classList.contains('st-btu-folded') ? 1 : 0) +
        (readSettingsBtn && !readSettingsBtn.classList.contains('st-btu-folded') ? 1 : 0) +
        (readNotifBtn && !readNotifBtn.hidden ? 1 : 0) +
        (readMoreBtn && !readMoreBtn.hidden ? 1 : 0);
    const setCount = Math.max(3, visibleDrawers + extraCount);
    const allNavBtns = readLeft?.querySelectorAll('.st-rl-btn').length || 5;
    const navCount = edgeMode ? allNavBtns : Math.max(3, allNavBtns - 1);

    return {
        viewport,
        measures: { navCount, setCount, usePcBars: viewport.width > 768 },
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
        delete readRight.dataset.singlePos;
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

export function syncReadCharacterChip() {
    if (!readCharAvatar && !readCharFallback) return;
    const ctx = getCtx();
    let name = '角色详情';
    let avatarSrc = '';
    let fallbackIcon = 'fa-regular fa-id-card';

    if (ctx?.groupId && Array.isArray(ctx.groups)) {
        const grp = ctx.groups.find(g => String(g?.id) === String(ctx.groupId));
        name = grp?.name || '群聊';
        if (grp?.avatar_url) avatarSrc = grp.avatar_url;
        fallbackIcon = 'fa-solid fa-users';
    } else if (ctx?.characterId !== undefined && ctx?.characters?.[ctx.characterId]) {
        const ch = ctx.characters[ctx.characterId];
        name = ch?.name || '角色详情';
        avatarSrc = coverUrl(ch);
        fallbackIcon = 'fa-regular fa-id-card';
    } else {
        name = '临时聊天';
        fallbackIcon = 'fa-regular fa-comment-dots';
    }

    const chipBtn = readCharAvatar?.closest('.st-rr-char-chip') || readCharFallback?.closest('.st-rr-char-chip');
    if (chipBtn) {
        chipBtn.title = `${name} · 角色详情与存档`;
        chipBtn.setAttribute('aria-label', `${name} 详情`);
    }
    if (readCharAvatar) {
        if (avatarSrc) {
            if (readCharAvatar.dataset.src !== avatarSrc) {
                readCharAvatar.dataset.src = avatarSrc;
                readCharAvatar.src = avatarSrc;
            }
            readCharAvatar.hidden = false;
            if (readCharFallback) readCharFallback.hidden = true;
        } else {
            readCharAvatar.hidden = true;
            delete readCharAvatar.dataset.src;
            readCharAvatar.removeAttribute('src');
            if (readCharFallback) {
                readCharFallback.hidden = false;
                const ico = readCharFallback.querySelector('i');
                if (ico) ico.className = fallbackIcon;
            }
        }
    }
}

function updateSingleBarLayout(viewport) {
    if (!readLeft || !readRight) return;
    const { width: vw, height: vh, topInset, formTop, sheldLeft, sheldRight } = viewport;
    const barLeftRaw = Number.isFinite(viewport.barLeft) ? viewport.barLeft : sheldLeft;
    const barRightRaw = Number.isFinite(viewport.barRight) ? viewport.barRight : sheldRight;
    const isMob = vw <= 768;
    const safeTop = isMob ? Math.max(0, topInset) : 0;
    const formBottomOffset = Math.max(0, Math.round(vh - formTop));

    delete readLeft.dataset.dir;
    delete readLeft.dataset.edgeSide;
    delete readRight.dataset.dir;
    readRight.dataset.singlePos = 'reader';

    // #st-read-right = 顶部主栏
    // PC 端为悬浮自适应卡片：左缘与阅读主体（#send_form / #sheld）对齐、宽度随按钮自适应、上限不超阅读主体；
    // 手机端保持 100% 全宽贴顶
    let pcBarLeft = 8;
    if (isMob) {
        readRight.dataset.aligned = 'full';
        readRight.style.setProperty('--st-rr-left', '0px');
        readRight.style.setProperty('--st-rr-right', '0px');
        readRight.style.setProperty('--st-rr-top', '0px');
        readRight.style.setProperty('--st-rr-width', '100%');
        readRight.style.setProperty('--st-rr-max-w', '100vw');
        readRight.style.setProperty('--st-rr-max-h', `${48 + safeTop}px`);
    } else {
        const insetX = 8;
        pcBarLeft = Math.max(8, Math.round(barLeftRaw) + insetX);
        const maxWidthPx = Math.max(
            280,
            Math.min(vw - pcBarLeft - 8, Math.round(barRightRaw - barLeftRaw) - insetX * 2),
        );
        readRight.dataset.aligned = 'sheld';
        readRight.style.setProperty('--st-rr-left', `${pcBarLeft}px`);
        readRight.style.setProperty('--st-rr-right', 'auto');
        readRight.style.setProperty('--st-rr-top', '8px');
        readRight.style.setProperty('--st-rr-width', 'auto');
        readRight.style.setProperty('--st-rr-max-w', `${maxWidthPx}px`);
        readRight.style.setProperty('--st-rr-max-h', '58px');
    }
    readRight.style.setProperty('--st-rr-bottom', 'auto');

    // #st-read-left = 隐藏态左上角极简「>」，中心坐标与展开态「<」图标严格重合
    const microLeft = isMob ? 6 : pcBarLeft + 10;
    const microTop = isMob ? safeTop + 4 : 16;
    readLeft.style.setProperty('--st-rl-left', `${microLeft}px`);
    readLeft.style.setProperty('--st-rl-right', 'auto');
    readLeft.style.setProperty('--st-rl-top', `${microTop}px`);
    readLeft.style.setProperty('--st-rl-bottom', 'auto');

    // #st-read-jumps = 同列竖排纯箭头跳转按钮（与顶栏显隐完全同步）
    // 电脑端宽屏优先贴在聊天区（#sheld）右外沿，彻底不挡正文与滚动条；窄屏/手机端贴视口右下
    if (readJumps) {
        const outerSpace = vw - sheldRight;
        if (!isMob && outerSpace >= 54) {
            readJumps.style.setProperty('--st-rj-left', `${Math.round(sheldRight + 10)}px`);
            readJumps.style.setProperty('--st-rj-right', 'auto');
            readJumps.dataset.side = 'outer';
        } else {
            readJumps.style.setProperty('--st-rj-left', 'auto');
            readJumps.style.setProperty('--st-rj-right', '10px');
            readJumps.dataset.side = 'inner';
        }
        readJumps.style.setProperty('--st-rj-bottom', `${formBottomOffset + 10}px`);
    }
}

function updateReaderLayout(prefs = getPrefs(), preViewport = null) {
    if (!readLeft || !readRight) {
        lastMobLayout = null;
        clearReaderLayoutStyles();
        return;
    }

    const { viewport, measures } = measureReaderViewport(preViewport);

    if (singleMode) {
        lastMobLayout = null;
        updateSingleBarLayout(viewport);
        if (readMoreOpen) positionReadMorePopover();
        return;
    }

    delete readRight.dataset.singlePos;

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
        if (readMoreOpen) positionReadMorePopover();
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
    if (readMoreOpen) positionReadMorePopover();
}

function scheduleIdleFade() {
    clearTimeout(idleFadeTimer);
    readLeft?.classList.remove('is-idle');
    const shouldIdle = (singleMode && singleCollapsed) || (edgeMode && edgeCollapsed);
    if (shouldIdle) {
        idleFadeTimer = window.setTimeout(() => {
            if ((singleMode && singleCollapsed) || (edgeMode && edgeCollapsed)) {
                readLeft?.classList.add('is-idle');
            }
        }, 2400);
    }
}

function syncReadJumpsVisibility() {
    if (!readJumps) return;
    const show = singleMode && !singleCollapsed;
    readJumps.classList.toggle('is-show', show);
}

function clearSingleExpandAnim() {
    if (singleExpandAnimTimer) {
        clearTimeout(singleExpandAnimTimer);
        singleExpandAnimTimer = 0;
    }
    if (singleExpandAnimPanel && singleExpandAnimHandler) {
        singleExpandAnimPanel.removeEventListener('animationend', singleExpandAnimHandler);
    }
    singleExpandAnimPanel = null;
    singleExpandAnimHandler = null;
    if (readRight) {
        readRight.classList.remove('is-expanding');
        readRight.style.removeProperty('--st-rr-anim-w');
        readRight.style.removeProperty('--st-rr-dock-w');
    }
}

function triggerSingleExpandAnim() {
    if (!singleMode || singleCollapsed || !readRight) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches) return;
    const panel = readRight.querySelector('.st-rr-panel');
    const dockRow = readRight.querySelector('.st-rr-dock-row');
    if (!panel || !dockRow) return;
    if (readRight.querySelector('.drawer-content.openDrawer')) return;

    clearSingleExpandAnim();
    const panelW = Math.ceil(panel.getBoundingClientRect().width);
    const dockW = Math.ceil(dockRow.getBoundingClientRect().width);
    if (panelW <= 48 || dockW <= 44) return;

    readRight.style.setProperty('--st-rr-anim-w', `${panelW}px`);
    readRight.style.setProperty('--st-rr-dock-w', `${dockW}px`);
    void panel.offsetWidth;
    readRight.classList.add('is-expanding');

    singleExpandAnimPanel = panel;
    singleExpandAnimHandler = event => {
        if (event && event.target !== panel) return;
        clearSingleExpandAnim();
    };
    panel.addEventListener('animationend', singleExpandAnimHandler);
    singleExpandAnimTimer = window.setTimeout(clearSingleExpandAnim, 340);
}

function clearSingleIdleHideTimer() {
    if (singleIdleHideTimer) {
        clearTimeout(singleIdleHideTimer);
        singleIdleHideTimer = 0;
    }
}

function scheduleSingleIdleHide() {
    clearSingleIdleHideTimer();
    if (!singleMode || singleCollapsed || singleIdleHideSec <= 0) return;
    if (singleBarHovering || readMoreOpen) return;
    const cl = document.body.classList;
    if (cl.contains('st-shelf-open') || cl.contains('st-ws-open') || cl.contains('st-modal-open')) return;
    if (readRight?.querySelector('.drawer-content.openDrawer')) return;

    singleIdleHideTimer = window.setTimeout(() => {
        singleIdleHideTimer = 0;
        if (!singleMode || singleCollapsed || singleIdleHideSec <= 0) return;
        if (singleBarHovering || readMoreOpen) return;
        const curCl = document.body.classList;
        if (curCl.contains('st-shelf-open') || curCl.contains('st-ws-open') || curCl.contains('st-modal-open')) return;
        if (readRight?.querySelector('.drawer-content.openDrawer')) return;
        setSingleCollapsed(true);
    }, singleIdleHideSec * 1000);
}

function handleSinglePageActivity() {
    if (!singleMode || singleCollapsed || singleIdleHideSec <= 0) return;
    const now = performance.now();
    if (now - lastActivityResetTs < 250) return;
    lastActivityResetTs = now;
    scheduleSingleIdleHide();
}

function applyEdgeCollapseState(preViewport = null) {
    if (!readLeft || !readRight) return;
    document.body.classList.toggle('st-read-single-mode', singleMode);
    document.body.classList.toggle('st-read-edge-mode', !singleMode && edgeMode);

    if (singleMode) {
        const isTopPinned = !singleAutoHide && singleIdleHideSec <= 0 && !singleCollapsed;
        const isTopOverlay = singleAutoHide || singleIdleHideSec > 0;
        document.body.classList.remove('st-read-edge-collapsed');
        document.body.classList.toggle('st-read-single-collapsed', singleCollapsed);
        document.body.classList.toggle('st-read-top-pinned', isTopPinned);
        document.body.classList.toggle('st-read-top-overlay', isTopOverlay);
        readLeft.classList.toggle('is-collapsed', singleCollapsed);
        readLeft.classList.remove('is-guided');
        readRight.classList.toggle('is-collapsed', singleCollapsed);
        if (singleCollapsed) {
            clearSingleExpandAnim();
            closeReadMorePopover();
            clearSingleIdleHideTimer();
        } else {
            scheduleSingleIdleHide();
        }
        syncReadCharacterChip();
        updateReaderLayout(getPrefs(), preViewport);
        syncReadJumpsVisibility();
        scheduleIdleFade();
        if (!singleCollapsed) {
            refreshFloatingWidgets();
            scheduleSyncThemeChrome();
        }
        return;
    }

    clearSingleIdleHideTimer();
    clearSingleExpandAnim();
    syncReadJumpsVisibility();
    document.body.classList.remove('st-read-single-collapsed', 'st-read-top-pinned', 'st-read-top-overlay');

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
    if (edgeCollapsed) closeReadMorePopover();
    updateReaderLayout();
    scheduleIdleFade();
    if (!edgeCollapsed) {
        refreshFloatingWidgets();
        scheduleSyncThemeChrome();
    }
}

function setSingleCollapsed(collapsed) {
    if (!singleMode) return;
    const next = Boolean(collapsed);
    if (singleCollapsed === next) return;
    lastSingleToggleTs = performance.now();
    chatScrollDownAcc = 0;
    chatScrollUpAcc = 0;
    singleCollapsed = next;
    applyEdgeCollapseState();
    if (!next) {
        triggerSingleExpandAnim();
    }
}

function setEdgeCollapsed(collapsed) {
    if (singleMode) {
        setSingleCollapsed(collapsed);
        return;
    }
    if (!edgeMode) return;
    edgeCollapsed = Boolean(collapsed);
    applyEdgeCollapseState();
}

function handleChatScroll() {
    if (!chatScrollEl) return;
    const curTop = chatScrollEl.scrollTop;
    const delta = curTop - lastChatScrollTop;
    lastChatScrollTop = curTop;

    if (!singleMode || readMoreOpen) return;
    if (!singleAutoHide && !singleScrollUpReveal) return;
    const cl = document.body.classList;
    if (cl.contains('st-shelf-open') || cl.contains('st-ws-open') || cl.contains('st-modal-open')) return;
    if (performance.now() - lastSingleToggleTs < 360) {
        chatScrollDownAcc = 0;
        chatScrollUpAcc = 0;
        return;
    }

    if (delta > 0) {
        chatScrollUpAcc = 0;
        if (singleAutoHide && !singleCollapsed) {
            chatScrollDownAcc += delta;
            if (chatScrollDownAcc >= 44 && curTop > 20) {
                chatScrollDownAcc = 0;
                setSingleCollapsed(true);
            }
        }
    } else if (delta < 0) {
        chatScrollDownAcc = 0;
        if (singleScrollUpReveal && singleCollapsed) {
            chatScrollUpAcc += -delta;
            if (chatScrollUpAcc >= 48) {
                chatScrollUpAcc = 0;
                setSingleCollapsed(false);
            }
        }
    }
}

function handleChatTouchStart(event) {
    if (!chatScrollEl || !singleMode || !singleScrollUpReveal || !singleCollapsed) {
        chatPullState.active = false;
        return;
    }
    if (event.touches?.length !== 1) {
        chatPullState.active = false;
        return;
    }
    const t = event.touches[0];
    chatPullState.active = true;
    chatPullState.startX = t.clientX;
    chatPullState.startY = t.clientY;
    const maxScroll = Math.max(0, chatScrollEl.scrollHeight - chatScrollEl.clientHeight);
    chatPullState.startAtBottom = maxScroll <= 8 || chatScrollEl.scrollTop >= maxScroll - 10;
    chatPullState.startAtTop = chatScrollEl.scrollTop <= 6;
}

function handleChatTouchEnd(event) {
    if (!chatPullState.active) return;
    chatPullState.active = false;
    if (!singleMode || !singleScrollUpReveal || !singleCollapsed || readMoreOpen) return;
    if (performance.now() - lastSingleToggleTs < 360) return;
    const cl = document.body.classList;
    if (cl.contains('st-shelf-open') || cl.contains('st-ws-open') || cl.contains('st-modal-open')) return;

    const t = event.changedTouches?.[0];
    if (!t) return;
    const dx = t.clientX - chatPullState.startX;
    const dy = t.clientY - chatPullState.startY;
    if (Math.abs(dy) < 52 || Math.abs(dy) < Math.abs(dx) * 1.4) return;

    // 底部边界向上拉起底部栏，或顶部边界向下拉出顶栏
    if ((dy < -52 && chatPullState.startAtBottom) || (dy > 52 && chatPullState.startAtTop)) {
        setSingleCollapsed(false);
    }
}

function ensureChatScrollBound() {
    const chat = document.getElementById('chat');
    if (chat === chatScrollEl) return;
    chatScrollEl?.removeEventListener('scroll', handleChatScroll);
    chatScrollEl?.removeEventListener('touchstart', handleChatTouchStart);
    chatScrollEl?.removeEventListener('touchend', handleChatTouchEnd);
    chatScrollEl = chat instanceof HTMLElement ? chat : null;
    if (chatScrollEl) {
        lastChatScrollTop = chatScrollEl.scrollTop;
        chatScrollDownAcc = 0;
        chatScrollUpAcc = 0;
        chatScrollEl.addEventListener('scroll', handleChatScroll, { passive: true });
        chatScrollEl.addEventListener('touchstart', handleChatTouchStart, { passive: true });
        chatScrollEl.addEventListener('touchend', handleChatTouchEnd, { passive: true });
    }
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
    const mode = singleMode ? 'single' : edgeMode ? 'mob' : 'pc';
    let seen = false;
    try {
        seen =
            mode === 'mob' || mode === 'single'
                ? localStorage.getItem(MOB_HINT_KEY) === '1' || localStorage.getItem(LEGACY_MOB_HINT_KEY) === '1'
                : localStorage.getItem(PC_HINT_KEY) === '1';
    } catch {
        seen = false;
    }
    if (seen) return;

    const textEl = readHint.querySelector('.st-read-hint-text');
    if (textEl) {
        textEl.textContent =
            mode === 'single'
                ? '点击空白处或上下滑动，可隐藏和展开阅读栏'
                : mode === 'mob'
                  ? '点击贴边按钮展开工具栏，点击空白处或「收起」隐藏'
                  : '可在设置中调整阅读工具栏的位置与布局';
    }
    activeHintMode = mode === 'single' ? 'mob' : mode;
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
            '#form_sheld, #st-read-left, #st-read-right, #st-read-jumps, #st-read-more, #st-workspace, #st-detail, #st-timeline-modal, #st-read-hint, #st-read-sel-bar, #st-read-note-pop, #st-read-drawer, #st-import-modal, #st-update-modal, #st-tag-manager, #st-batch-tag-modal, #st-batch-del-modal, #st-batch-lore-modal, #st-wi-group-modal, #st-wi-transfer-modal, #st-wi-apply-order-modal, #st-wi-del-modal, #st-settings-confirm-modal, #st-settings-sheet-modal, #st-settings-pop, dialog[open], .popup, .actionButtonsModal, .drawer-content.openDrawer, [data-btu-float-managed="1"]',
        )
    ) {
        return false;
    }
    if (
        target.closest(
            'a, button, input, textarea, select, label, summary, [onclick], [role="button"], [contenteditable], audio, video, iframe, .mes_button, .mes_buttons, .swipe_left, .swipe_right, .extraMesButtons, .mes_edit, .mes_edit_buttons, .qr--button, .custom-swipe-arrow, .mes_reasoning_header, .mes_reasoning_arrow, .mes_reasoning_actions, .avatar, .mesAvatarWrapper, .note-btu-hl, .note-btu-badge',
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
    if (document.body.classList.contains('st-shelf-open')) {
        doubleTapState.validDown = false;
        return;
    }
    const prefs = getPrefs();
    const singleTapMode = singleMode ? prefs.readBlankTapMode || 'single' : 'off';
    const allowSingleModeTap = singleMode && singleTapMode !== 'off';
    const allowDualDoubleTap = !singleMode && edgeMode && edgeCollapsed && Boolean(prefs.mobReadDoubleTap);
    if (!allowSingleModeTap && !allowDualDoubleTap) {
        doubleTapState.validDown = false;
        return;
    }
    if (readMoreOpen || performance.now() < suppressDoubleTapUntil) {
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
    // 用户先前已有选中文本时，首次点击视为取消选区而非切换工具栏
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

    if (document.body.classList.contains('st-shelf-open') || readMoreOpen) {
        resetDoubleTapState();
        return;
    }
    if (performance.now() < suppressDoubleTapUntil) {
        resetDoubleTapState();
        return;
    }

    const prefs = getPrefs();
    const singleTapMode = singleMode ? prefs.readBlankTapMode || 'single' : 'off';
    const allowSingleModeTap = singleMode && singleTapMode !== 'off';
    const allowDualDoubleTap = !singleMode && edgeMode && edgeCollapsed && Boolean(prefs.mobReadDoubleTap);
    if (!allowSingleModeTap && !allowDualDoubleTap) {
        resetDoubleTapState();
        return;
    }

    const now = performance.now();
    const moved = Math.hypot(event.clientX - doubleTapState.downX, event.clientY - doubleTapState.downY);
    if (moved > 12 || now - doubleTapState.downTime > 340) {
        resetDoubleTapState();
        return;
    }

    const selAfter = window.getSelection?.()?.toString?.().trim() || '';
    if (selAfter.length > 0) {
        resetDoubleTapState();
        return;
    }

    if (singleMode && singleTapMode === 'single') {
        resetDoubleTapState();
        hideReadHint(true);
        setSingleCollapsed(!singleCollapsed);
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
        if (singleMode) {
            setSingleCollapsed(!singleCollapsed);
        } else {
            setEdgeCollapsed(false);
        }
        return;
    }

    doubleTapState.count = 1;
    doubleTapState.lastUpTs = now;
    doubleTapState.lastX = event.clientX;
    doubleTapState.lastY = event.clientY;
}

function handleChatAreaTap(event) {
    if (singleMode) return;
    if (!edgeMode || edgeCollapsed || document.body.classList.contains('st-shelf-open')) return;
    if (
        event.target.closest(
            '#st-read-left, #st-read-right, #st-read-more, #st-workspace, #st-detail, #st-timeline-modal, #st-read-hint, #st-read-sel-bar, #st-read-note-pop, #st-read-drawer, .drawer-content.openDrawer, [data-btu-float-managed="1"]',
        )
    ) {
        return;
    }
    suppressDoubleTapUntil = performance.now() + 420;
    resetDoubleTapState();
    setEdgeCollapsed(true);
}

/**
 * 窄屏/手机端点击被收纳的社区悬浮按钮时：在插件自身 click 回调执行前同步收起工具栏，
 * 既让开屏幕空间，又确保 #top-settings-holder 先退出布局流，防止插件弹窗误把工具栏高度算作顶栏偏移。
 */
function handleManagedFloatClick(event) {
    if (document.body.classList.contains('st-shelf-open')) return;
    if (!event.target?.closest?.('[data-btu-float-managed="1"]')) return;
    if (singleMode && !singleCollapsed) {
        setSingleCollapsed(true);
    } else if (edgeMode && !edgeCollapsed) {
        setEdgeCollapsed(true);
    }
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
    closeReadMorePopover();
    setMobileHubOpen(false);
    closeRailPopupMenu();
    event.preventDefault();
    event.stopImmediatePropagation();
    event.stopPropagation();

    const targetMod = drawer.id === 'WI-SP-button' ? 'worldinfo' : drawer.id;
    if (!document.body.classList.contains('st-shelf-open') && !singleMode && edgeMode) {
        setEdgeCollapsed(true);
    }
    openWorkspace(targetMod);
}

/* ------------------------------------------------------------------ */
/* 阅读页定位同步（整合单栏 / 分体双栏）                                 */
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

        const prefs = getPrefs();
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const gap = 12;
        const leftW = 46;
        const rightW = 46;

        let topInset = 0;
        let bottomInset = 0;
        try {
            const rlCs = getComputedStyle(readLeft);
            const t = Number.parseFloat(rlCs.scrollMarginTop);
            const b = Number.parseFloat(rlCs.scrollMarginBottom);
            if (Number.isFinite(t)) topInset = Math.max(0, t);
            if (Number.isFinite(b)) bottomInset = Math.max(0, b);
        } catch {
            /* 忽略 */
        }

        const modeState = resolveReaderModeState(prefs, vw);
        const nextSingle = modeState.isSingle;
        const compact = !nextSingle && (vw <= 768 || rect.left < leftW + gap + 6 || vw - rect.right < rightW + gap + 6);
        const leftX = Math.max(8, Math.round(rect.left - leftW - gap));
        const rightX = Math.min(vw - rightW - 8, Math.round(rect.right + gap));

        const formEl = document.getElementById('form_sheld');
        const formRect = formEl?.getBoundingClientRect();
        const formTop =
            formRect && formRect.height > 0 && formRect.top > 120 ? Math.round(formRect.top) : vh - bottomInset;
        const { sheldLeft, sheldRight, barLeft, barRight } = measureReaderContentBounds(rect, vw);
        const preViewport = {
            width: Math.max(260, vw),
            height: Math.max(320, vh),
            topInset,
            bottomInset,
            formTop,
            sheldLeft,
            sheldRight,
            barLeft,
            barRight,
        };
        const sheldL = Math.round(sheldLeft);
        const sheldR = Math.round(sheldRight);
        const barL = Math.round(barLeft);
        const barR = Math.round(barRight);
        const sig = getReaderLayoutSignature(prefs, { compact, isPcViewport: vw > 768 });

        const wasSingle = singleMode;
        const wasEdge = edgeMode;
        singleMode = nextSingle;
        singlePos = modeState.pos;
        singleAutoHide = modeState.autoHide;
        singleScrollUpReveal = modeState.scrollUpReveal;
        singleIdleHideSec = modeState.idleHideSec;
        edgeMode = compact;

        if (singleMode) {
            if (!wasSingle || justEnteredRead) {
                singleCollapsed = false;
                lastSingleToggleTs = performance.now();
                chatScrollDownAcc = 0;
                chatScrollUpAcc = 0;
            }
            ensureChatScrollBound();
        } else {
            const needCollapseInit = edgeMode && (!wasEdge || wasSingle || justEnteredRead);
            if (needCollapseInit) {
                edgeCollapsed = true;
            }
        }

        const enteredRead = justEnteredRead;
        justEnteredRead = false;

        syncReadSetOrderAndFold(prefs);

        const geometryChanged =
            lastAnchorSnap.leftX !== leftX ||
            lastAnchorSnap.rightX !== rightX ||
            lastAnchorSnap.compact !== compact ||
            lastAnchorSnap.single !== singleMode ||
            lastAnchorSnap.vw !== vw ||
            lastAnchorSnap.vh !== vh ||
            lastAnchorSnap.formTop !== formTop ||
            lastAnchorSnap.sheldL !== sheldL ||
            lastAnchorSnap.sheldR !== sheldR ||
            lastAnchorSnap.barL !== barL ||
            lastAnchorSnap.barR !== barR ||
            lastAnchorSnap.sig !== sig;
        if (!force && !geometryChanged && !enteredRead && wasSingle === singleMode && wasEdge === edgeMode) return;

        lastAnchorSnap = { leftX, rightX, compact, single: singleMode, vw, vh, formTop, sheldL, sheldR, barL, barR, sig };
        document.body.classList.toggle('st-read-compact', compact);
        readLeft.style.setProperty('--st-read-left-x', `${leftX}px`);
        readRight.style.setProperty('--st-read-right-x', `${rightX}px`);

        applyEdgeCollapseState(preViewport);
        if (singleMode ? !singleCollapsed : !edgeMode || !edgeCollapsed) refreshFloatingWidgets();
        maybeShowReadHint();
    });
}

function handleMobRailWorkspaceScroll(event) {
    if (window.innerWidth > 768) return;
    if (!document.body.classList.contains('st-shelf-open') || !document.body.classList.contains('st-ws-open')) return;
    const t = event.target;
    if (!(t instanceof HTMLElement)) return;
    if (
        !t.classList.contains('st-ws-stage') &&
        !t.classList.contains('st-wi-hub-scroll') &&
        !t.classList.contains('st-wi-entry-list') &&
        !t.classList.contains('st-wi-ed-scroll')
    ) {
        return;
    }
    notifyMobileRailScroll(t);
}

function handleWindowResize() {
    syncReadingAnchors();
    if (readMoreOpen) positionReadMorePopover();
    if (activeRailMenu) renderRailPopupMenu(activeRailMenu);
    if (window.innerWidth > 768) {
        setMobileRailHidden(false);
        if (rail?.classList.contains('is-mob-hub-open')) {
            setMobileHubOpen(false);
        }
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

export function mountChrome({ onShelfHome, onOpenShelf, onCharDetail, onOpenReaderNotes, onOpenExtensionsManager } = {}) {
    if (rail || document.getElementById('st-rail')) return;
    onOpenShelfCb = onOpenShelf || null;
    onCharDetailCb = onCharDetail || null;
    onOpenReaderNotesCb = onOpenReaderNotes || null;
    onOpenExtensionsManagerCb = onOpenExtensionsManager || null;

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
            <button type="button" class="st-rail-item is-ext-menu" data-act="community-menu" title="扩展快捷菜单" aria-label="扩展快捷菜单">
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

    /* 2. 阅读页左栏（分体双栏） + 上下阅读栏隐藏态左上角单键「☰」（与展开态「‹」同位变换） */
    readLeft = document.createElement('nav');
    readLeft.id = 'st-read-left';
    readLeft.setAttribute('aria-label', '阅读导航');
    readLeft.innerHTML = `
        <button type="button" class="st-edge-tab st-edge-tab-left" data-act="expand-all" title="展开工具栏" aria-label="展开导航与设置栏">
            <i class="fa-solid fa-chevron-right"></i>
            <span class="st-edge-bar" aria-hidden="true"></span>
        </button>
        <button type="button" class="st-read-micro-btn" data-act="micro-expand" title="展开阅读栏" aria-label="展开阅读栏">
            <i class="fa-solid fa-chevron-right" aria-hidden="true"></i>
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
            <button type="button" class="st-rl-btn" data-act="reader-notes" title="书签、笔记与全书搜索">
                <i class="fa-regular fa-bookmark"></i>
                <span>书签</span>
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

    /* 2.5 上下阅读栏右下角同列竖排纯箭头跳转按钮（与顶栏显隐完全同步） */
    readJumps = document.createElement('div');
    readJumps.id = 'st-read-jumps';
    readJumps.setAttribute('aria-label', '快速跳转');
    readJumps.innerHTML = `
        <button type="button" class="st-rbj-btn" data-act="scroll-top" title="回到本条顶部 / 上一条" aria-label="回到本条顶部 / 上一条">
            <i class="fa-solid fa-chevron-up" aria-hidden="true"></i>
        </button>
        <button type="button" class="st-rbj-btn" data-act="scroll-bottom" title="滚动到底部" aria-label="滚动到底部">
            <i class="fa-solid fa-chevron-down" aria-hidden="true"></i>
        </button>`;
    document.body.appendChild(readJumps);

    /* 3. 阅读页设置栏（分体双栏承担侧边设置栏，上下阅读栏承担顶部靠左对齐主栏） */
    readRight = document.createElement('nav');
    readRight.id = 'st-read-right';
    readRight.setAttribute('aria-label', '阅读设置与酒馆工具');
    readRight.innerHTML = `
        <div class="st-rr-panel">
            <div class="st-rr-dock-row">
                <div class="st-rr-top-nav" aria-label="返回书架">
                    <button type="button" class="st-rr-top-back" data-act="go-shelf" title="退出到角色卡书架" aria-label="退出">
                        <i class="fa-solid fa-chevron-left"></i>
                        <span class="st-rr-dock-lbl">退出</span>
                    </button>
                </div>
                <div class="st-rr-drawers">
                    <button type="button" class="st-rr-char-chip" data-act="char-detail" title="角色详情与存档" aria-label="角色详情">
                        <img class="st-rr-char-avatar" alt="" hidden>
                        <span class="st-rr-char-fallback" aria-hidden="true"><i class="fa-regular fa-id-card"></i></span>
                        <span class="st-rr-dock-lbl">详情</span>
                    </button>
                    <button type="button" class="st-rr-bookmark-btn" data-act="reader-notes" title="书签、笔记与全书搜索" aria-label="书签">
                        <i class="fa-regular fa-bookmark" aria-hidden="true"></i>
                        <span class="st-rr-dock-lbl">书签</span>
                    </button>
                    <button type="button" class="st-rr-btn st-rr-notif-btn" data-act="open-notifications" title="通知中心" aria-label="通知中心" hidden>
                        <i class="fa-regular fa-bell" aria-hidden="true"></i>
                        <span class="st-notif-dot" hidden aria-hidden="true"></span>
                        <span class="st-rr-dock-lbl">通知</span>
                    </button>
                    <button type="button" class="st-rr-btn st-rr-more-btn" data-act="toggle-more" title="更多设置与扩展" aria-label="更多设置" hidden>
                        <i class="fa-solid fa-ellipsis" aria-hidden="true"></i>
                        <span class="st-rr-dock-lbl">更多</span>
                    </button>
                    <span class="st-rr-group-sep" aria-hidden="true"></span>
                    <button type="button" class="st-rr-btn st-rr-fav-btn" data-act="favorites" title="收藏的设置" aria-label="收藏的设置">
                        <i class="fa-solid fa-star"></i>
                        <span class="st-rr-dock-lbl">收藏</span>
                    </button>
                    <button type="button" class="st-rr-btn st-rr-settings-btn" data-act="settings" title="界面设置" aria-label="界面设置">
                        <i class="fa-solid fa-gear"></i>
                        <span class="st-rr-dock-lbl">界面设置</span>
                    </button>
                </div>
                <div class="st-rr-tail">
                    <button type="button" class="st-rr-expand-btn" data-act="toggle-read-expand" title="展开设置项" aria-label="展开设置项" aria-expanded="false" hidden>
                        <i class="fa-solid fa-chevron-right" aria-hidden="true"></i>
                    </button>
                </div>
            </div>
        </div>`;
    document.body.appendChild(readRight);

    /* 3.5 阅读页「更多设置」折叠弹层 */
    readMorePopover = document.createElement('div');
    readMorePopover.id = 'st-read-more';
    readMorePopover.setAttribute('role', 'menu');
    readMorePopover.setAttribute('aria-hidden', 'true');
    document.body.appendChild(readMorePopover);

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
    readCharAvatar = readRight.querySelector('.st-rr-char-avatar');
    readCharFallback = readRight.querySelector('.st-rr-char-fallback');
    readFavBtn = readRight.querySelector('[data-act="favorites"]');
    readSettingsBtn = readRight.querySelector('[data-act="settings"]');
    readNotifBtn = readRight.querySelector('[data-act="open-notifications"]');
    readNotifDot = readNotifBtn?.querySelector('.st-notif-dot') || null;
    readMoreBtn = readRight.querySelector('[data-act="toggle-more"]');
    readExpandBtn = readRight.querySelector('[data-act="toggle-read-expand"]');

    readCharAvatar?.addEventListener('error', () => {
        if (readCharAvatar) readCharAvatar.hidden = true;
        if (readCharFallback) readCharFallback.hidden = false;
    });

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
        const mgrBtn = event.target.closest('[data-rm-act]');
        if (mgrBtn) {
            const act = mgrBtn.dataset.rmAct;
            closeRailPopupMenu();
            if (act === 'open-ext-manager') {
                closeThirdPartyNativeDrawers();
                onOpenExtensionsManagerCb?.();
            } else if (act === 'install-ext') {
                closeThirdPartyNativeDrawers();
                onOpenExtensionsManagerCb?.({ openInstall: true });
            }
            return;
        }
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
        closeReadMorePopover();
        if (!singleMode && edgeMode) setEdgeCollapsed(true);
        openWorkspace(FAVORITES_MODULE_ID);
    });

    readSettingsBtn.addEventListener('click', () => {
        closeThirdPartyNativeDrawers();
        closeReadMorePopover();
        if (!singleMode && edgeMode) setEdgeCollapsed(true);
        openWorkspace('st-ui-settings');
    });

    readNotifBtn?.addEventListener('click', () => {
        closeThirdPartyNativeDrawers();
        closeReadMorePopover();
        if (!singleMode && edgeMode) setEdgeCollapsed(true);
        openNotificationCenter();
    });

    unsubReadNotifBadge?.();
    unsubReadNotifBadge = onNotificationBadgeChange(snap => {
        if (readNotifBtn) {
            readNotifBtn.hidden = !snap.enabled;
            readNotifBtn.title = snap.showDot ? `通知中心（${snap.unreadCount} 条未读）` : '通知中心';
        }
        if (readNotifDot) {
            readNotifDot.hidden = !snap.showDot;
            readNotifDot.classList.toggle('is-error', Boolean(snap.hasError));
        }
        if (readLeft) {
            readLeft.classList.toggle('has-notif-dot', Boolean(snap.showDot));
            readLeft.classList.toggle('has-notif-err', Boolean(snap.showDot && snap.hasError));
        }
    });

    readMoreBtn?.addEventListener('click', () => {
        toggleReadMorePopover();
    });

    readExpandBtn?.addEventListener('click', () => {
        if (!singleMode) return;
        const isMob = (window.innerWidth || 390) <= 768;
        const key = isMob ? 'mobReadSettingsExpanded' : 'pcReadSettingsExpanded';
        const next = !isSingleSettingsExpanded(getPrefs());
        setPref(key, next);
        syncSingleSettingsExpandedState(getPrefs(), { scrollReveal: next });
        scheduleSingleIdleHide();
        if (readMoreOpen) positionReadMorePopover();
    });

    readRight.addEventListener('click', event => {
        const btn = event.target.closest('[data-act="go-shelf"], [data-act="char-detail"], [data-act="reader-notes"]');
        if (!btn) return;
        const act = btn.dataset.act;
        if (act === 'go-shelf') {
            closeReadMorePopover();
            closeThirdPartyNativeDrawers();
            closeWorkspace();
            onOpenShelfCb?.();
        } else if (act === 'char-detail') {
            closeReadMorePopover();
            onCharDetailCb?.();
        } else if (act === 'reader-notes') {
            closeReadMorePopover();
            closeThirdPartyNativeDrawers();
            onOpenReaderNotesCb?.('notes');
        }
    });

    readMorePopover.addEventListener('click', event => {
        const actBtn = event.target.closest('[data-rmore-act]');
        if (actBtn) {
            const act = actBtn.dataset.rmoreAct;
            closeReadMorePopover();
            if (act === 'close-more') {
                return;
            } else if (act === 'scroll-top') {
                scrollToCurrentMessageTop();
            } else if (act === 'scroll-bottom') {
                scrollChatBottom();
            } else if (act === 'open-layout-settings') {
                closeThirdPartyNativeDrawers();
                if (!singleMode && edgeMode) setEdgeCollapsed(true);
                void openWorkspace('st-ui-settings').then(() => {
                    requestAnimationFrame(() => {
                        requestAnimationFrame(() => {
                            const card = document.querySelector('#st-workspace .st-set-reader-layout-card');
                            card?.scrollIntoView?.({ behavior: 'smooth', block: 'center' });
                        });
                    });
                });
            }
            return;
        }
        const tile = event.target.closest('[data-rmore-idx]');
        if (!tile) return;
        const item = readMoreItems[Number(tile.dataset.rmoreIdx)];
        closeReadMorePopover();
        if (!item) return;
        if (item.kind === 'core') {
            closeThirdPartyNativeDrawers();
            if (!singleMode && edgeMode) setEdgeCollapsed(true);
            const targetMod =
                item.id === 'favorites'
                    ? FAVORITES_MODULE_ID
                    : item.id === 'WI-SP-button'
                      ? 'worldinfo'
                      : item.id;
            openWorkspace(targetMod);
        } else if (item.kind === '3p' && isHtmlElement(item.drawer)) {
            if (isWorkspaceOpen()) closeWorkspace();
            const icon = item.drawer.querySelector(':scope > .drawer-toggle > .drawer-icon');
            const toggle = item.drawer.querySelector(':scope > .drawer-toggle');
            const hasNativePanel = Boolean(item.drawer.querySelector(':scope > .drawer-content'));
            if (!hasNativePanel && !singleMode && edgeMode) {
                setEdgeCollapsed(true);
            }
            (icon || toggle)?.click?.();
        }
    });

    readJumps.addEventListener('click', event => {
        const act = event.target.closest('[data-act]')?.dataset.act;
        if (act === 'scroll-top') {
            scrollToCurrentMessageTop();
        } else if (act === 'scroll-bottom') {
            scrollChatBottom();
        }
    });

    readLeft.addEventListener('click', event => {
        const act = event.target.closest('[data-act]')?.dataset.act;
        if (act === 'expand-all') {
            hideReadHint(true);
            setEdgeCollapsed(false);
        } else if (act === 'collapse-all') {
            setEdgeCollapsed(true);
        } else if (act === 'collapse-single') {
            setSingleCollapsed(true);
        } else if (act === 'micro-expand') {
            hideReadHint(true);
            setSingleCollapsed(false);
        } else if (act === 'micro-back') {
            hideReadHint(true);
            if (getPrefs().readExitTwoStep !== false) {
                setSingleCollapsed(false);
            } else {
                closeReadMorePopover();
                closeThirdPartyNativeDrawers();
                closeWorkspace();
                onOpenShelfCb?.();
            }
        } else if (act === 'go-shelf') {
            closeReadMorePopover();
            closeThirdPartyNativeDrawers();
            closeWorkspace();
            onOpenShelfCb?.();
        } else if (act === 'char-detail') {
            closeReadMorePopover();
            if (edgeMode) setEdgeCollapsed(true);
            onCharDetailCb?.();
        } else if (act === 'reader-notes') {
            closeReadMorePopover();
            closeThirdPartyNativeDrawers();
            if (edgeMode) setEdgeCollapsed(true);
            onOpenReaderNotesCb?.('notes');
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
            void openWorkspace('st-ui-settings').then(() => {
                requestAnimationFrame(() => {
                    requestAnimationFrame(() => {
                        const card = document.querySelector('#st-workspace .st-set-reader-layout-card');
                        card?.scrollIntoView?.({ behavior: 'smooth', block: 'center' });
                    });
                });
            });
        }
    });

    document.addEventListener('pointerdown', handleChatAreaTap, { passive: true });
    document.addEventListener('pointerdown', handleReadDoubleTapDown, { passive: true });
    document.addEventListener('pointerup', handleReadDoubleTapUp, { passive: true });
    document.addEventListener('pointerdown', handleSinglePageActivity, { passive: true });
    document.addEventListener('keydown', handleSinglePageActivity, { passive: true });
    document.addEventListener('wheel', handleSinglePageActivity, { passive: true });
    document.addEventListener('touchstart', handleSinglePageActivity, { passive: true });
    document.addEventListener('click', handleManagedFloatClick, true);
    document.addEventListener('pointerdown', handleDocumentOutsideClick, { passive: true });

    const onBarEnter = () => {
        singleBarHovering = true;
        clearSingleIdleHideTimer();
    };
    const onBarLeave = () => {
        singleBarHovering = false;
        scheduleSingleIdleHide();
    };
    readRight.addEventListener('pointerenter', onBarEnter);
    readRight.addEventListener('pointerleave', onBarLeave);
    readJumps.addEventListener('pointerenter', onBarEnter);
    readJumps.addEventListener('pointerleave', onBarLeave);

    mountFloatingManager({
        enabled: Boolean(getPrefs().manageFloatingWidgets),
        getReadLeft: () => readLeft,
        getReadRight: () => readRight,
        isEdgeMode: () => edgeMode,
    });
    syncReadChromeThemeBinding(getPrefs());
    unsubPrefs = onPrefsChange(p => {
        setFloatingManagerEnabled(Boolean(p.manageFloatingWidgets));
        syncMobileHubLayoutPref(p);
        syncRailFavVisibility();
        syncReadChromeThemeBinding(p);
        syncReadSetOrderAndFold(p);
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
                syncReadSetOrderAndFold();
                scheduleSyncThemeChrome();
                if (!document.body.classList.contains('st-shelf-open')) {
                    syncReadingAnchors(true);
                }
            });
            holderLabelObserver.observe(holder, { childList: true });
        }
        syncReadSetOrderAndFold();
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
    const sendForm = document.getElementById('send_form');
    if ((formSheld || sendForm) && typeof ResizeObserver === 'function') {
        formResizeObserver = new ResizeObserver(() => {
            if (!document.body.classList.contains('st-shelf-open')) syncReadingAnchors();
        });
        if (formSheld) formResizeObserver.observe(formSheld);
        if (sendForm) formResizeObserver.observe(sendForm);
    }
    window.addEventListener('resize', handleWindowResize, { passive: true });
    window.addEventListener('btu:ws-rail-rendered', handleWsRailRendered);
    document.addEventListener('scroll', handleMobRailWorkspaceScroll, { passive: true, capture: true });
}

export function setChromeMode(mode) {
    setMobileHubOpen(false);
    resetMobileRailScroll(null, { suppressMs: 200 });
    closeRailPopupMenu();
    closeReadMorePopover();
    closeThirdPartyNativeDrawers();
    const holder = document.getElementById('top-settings-holder');
    const target = mode === 'shelf' ? railDrawers : readRightDrawers;
    if (holder && target && holder.parentElement !== target) {
        target.append(holder);
    }
    syncRailHighlight();
    syncReadSetOrderAndFold();
    scheduleSyncThemeChrome();
    if (mode === 'read') {
        scheduleThemePalette();
        ensureChatScrollBound();
        syncReadCharacterChip();
        justEnteredRead = true;
        lastAnchorSnap = {
            leftX: null,
            rightX: null,
            compact: null,
            single: null,
            vw: null,
            vh: null,
            formTop: null,
            sheldL: null,
            sheldR: null,
            barL: null,
            barR: null,
            sig: '',
        };
        syncReadingAnchors(true);
        refreshFloatingWidgets();
    } else {
        justEnteredRead = false;
        clearSingleIdleHideTimer();
        clearSingleExpandAnim();
        document.body.classList.remove('st-read-top-pinned', 'st-read-top-overlay');
        hideReadHint(false);
        syncCommunityMenuButtonVisibility();
    }
}

export function unmountChrome() {
    chatScrollEl?.removeEventListener('scroll', handleChatScroll);
    chatScrollEl?.removeEventListener('touchstart', handleChatTouchStart);
    chatScrollEl?.removeEventListener('touchend', handleChatTouchEnd);
    chatScrollEl = null;
    closeReadMorePopover();
    document.body.classList.remove('st-read-single-mode', 'st-read-single-collapsed', 'st-read-edge-mode', 'st-read-edge-collapsed');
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
    window.removeEventListener('btu:ws-rail-rendered', handleWsRailRendered);
    document.removeEventListener('scroll', handleMobRailWorkspaceScroll, true);
    document.removeEventListener('pointerdown', handleChatAreaTap);
    document.removeEventListener('pointerdown', handleReadDoubleTapDown);
    document.removeEventListener('pointerup', handleReadDoubleTapUp);
    document.removeEventListener('pointerdown', handleSinglePageActivity);
    document.removeEventListener('keydown', handleSinglePageActivity);
    document.removeEventListener('wheel', handleSinglePageActivity);
    document.removeEventListener('touchstart', handleSinglePageActivity);
    document.removeEventListener('click', handleManagedFloatClick, true);
    document.removeEventListener('pointerdown', handleDocumentOutsideClick);
    clearSingleIdleHideTimer();
    singleBarHovering = false;
    resetDoubleTapState();
    unsubPrefs?.();
    unsubPrefs = null;
    unsubFavs?.();
    unsubFavs = null;
    unmountFloatingManager();
    if (rafId) cancelAnimationFrame(rafId);
    clearTimeout(idleFadeTimer);
    clearTimeout(hintAutoTimer);
    clearSingleExpandAnim();
    if (ttSettingsReparkTimer) {
        clearTimeout(ttSettingsReparkTimer);
        ttSettingsReparkTimer = 0;
    }
    ttSettingsOpening = false;
    ttSettingsWokeSlotId = '';

    const holder = document.getElementById('top-settings-holder');
    if (holder) {
        delete holder.dataset.btuSampling;
        for (const drawer of holder.querySelectorAll(':scope > .drawer')) {
            if (isHtmlElement(drawer)) {
                drawer.style.removeProperty('--btu-read-order');
                drawer.classList.remove('st-btu-folded', 'st-btu-3p', 'is-visual-last');
            }
        }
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
    readJumps?.remove();
    readMorePopover?.remove();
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
    readJumps = null;
    readRightDrawers = null;
    readCharAvatar = null;
    readCharFallback = null;
    unsubReadNotifBadge?.();
    unsubReadNotifBadge = null;
    readFavBtn = null;
    readSettingsBtn = null;
    readNotifBtn = null;
    readNotifDot = null;
    readMoreBtn = null;
    readExpandBtn = null;
    readMorePopover = null;
    readMoreOpen = false;
    readMoreItems = [];
    readHint = null;
    onOpenShelfCb = null;
    onCharDetailCb = null;
    onOpenReaderNotesCb = null;
    onOpenExtensionsManagerCb = null;
    singleMode = false;
    singleCollapsed = false;
    edgeMode = false;
    edgeCollapsed = false;
    document.body.classList.remove(
        'st-read-compact',
        'st-read-single-mode',
        'st-read-single-collapsed',
        'st-read-top-pinned',
        'st-read-top-overlay',
        'st-read-theme-plugin',
        'st-read-edge-mode',
        'st-read-edge-collapsed',
        'st-chrome-lock-visual',
    );
}
