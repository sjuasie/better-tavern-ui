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

import { BUILTIN_DRAWER_IDS, openWorkspace, closeWorkspace, getActiveWorkspaceModule, isWorkspaceOpen } from './workspace.js';
import { esc, scheduleThemePalette, isTauriTavern } from '../shelf/util.js';
import { getPrefs, onPrefsChange } from '../shelf/prefs.js';
import { solveMobileReaderLayout } from './reader-layout.js';
import {
    mountFloatingManager,
    unmountFloatingManager,
    refreshFloatingWidgets,
    setFloatingManagerEnabled,
} from './floats.js';

const MOB_HINT_KEY = 'better-tavern-ui:mob-read-hint:v2';
const LEGACY_MOB_HINT_KEY = 'st-modern-ui:mob-read-hint:v2';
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
    'ai-config-button': 'AI 响应配置（预设）',
    'sys-settings-button': 'API 连接设置',
    'advanced-formatting-button': 'AI 回复格式化',
    'WI-SP-button': '世界书工作室',
    'user-settings-button': '用户设置',
    'backgrounds-button': '背景图片',
    'extensions-settings-button': '扩展程序',
    'persona-management-button': '用户设定 (Persona)',
    rightNavHolder: '原生角色管理',
};

const OWN_OVERLAY_IDS = new Set([
    'st-rail',
    'st-rail-menu',
    'st-shelf',
    'st-workspace',
    'st-detail',
    'st-read-left',
    'st-read-right',
    'st-read-hint',
    'st-import-modal',
    'st-drop-veil',
    'st-update-modal',
    'st-tag-manager',
    'st-batch-tag-modal',
    'st-batch-del-modal',
    'st-wi-group-modal',
    'st-wi-transfer-modal',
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

/** 酒馆原生内置 #extensionsMenu 聊天工具项 */
const NATIVE_WAND_IDS = new Set([
    'attachFile',
    'manageAttachments',
    'send_picture',
    'gallery_wand_container',
    'show_gallery',
    'sd_gen',
    'token_counter',
    'translate_chat',
    'translate_input_message',
    'ttsExtensionMenuItem',
    'tts_media_control',
    'data_bank_wand_container',
]);

/** TauriTavern 全部内置快捷工具定义（优先代理触发原菜单 DOM 节点，若未勾选到魔棒菜单则直调对应模块） */
const TT_BUILTIN_ACTIONS = [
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
        label: '刷新前端',
        icon: 'fa-solid fa-arrows-rotate',
        fallback: async () => {
            window.location.reload();
        },
    },
];

let rail = null;
let railDrawers = null;
let railShelfBtn = null;
let railMobHubBtn = null;
let railTtBtn = null;
let railExtMenuBtn = null;
let railSettingsBtn = null;
let railPopupMenu = null;
let activeRailMenu = null; // 'tt' | 'community' | null
let railMenuItems = []; // 当前弹出纵向菜单的条目列表

let readLeft = null;
let readRight = null;
let readRightDrawers = null;
let readSettingsBtn = null;
let readHint = null;

let holderHomeParent = null;
let holderNextSibling = null;
let sheldResizeObserver = null;
let formResizeObserver = null;
let inputMenuObserver = null;
let inputMenuSyncRaf = 0;
let holderLabelObserver = null;
let unsubPrefs = null;
let rafId = 0;

let edgeMode = false;
let edgeCollapsed = false; // 窄屏/手机端左右两栏唯一同步收起态
let justEnteredRead = false;
let lastAnchorSnap = { leftX: null, rightX: null, compact: null, vw: null, vh: null, formTop: null, sig: '' };
let lastMobLayout = null;
let idleFadeTimer = 0;
let hintAutoTimer = 0;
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
/* 扫描酒馆左下角输入栏菜单（#options 与 #extensionsMenu）：             */
/*   - 拆分出 TauriTavern 全部功能项（TT 按钮）                          */
/*   - 拆分出非酒馆原生、非 TT 的社区扩展项（社区扩展按钮）                 */
/* ------------------------------------------------------------------ */

function isMenuItemHidden(el) {
    if (!(el instanceof HTMLElement)) return true;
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

function isTtMenuElement(el) {
    if (!(el instanceof HTMLElement)) return false;
    const id = String(el.id || '').toLowerCase();
    if (id.startsWith('tauritavern_') || id.startsWith('tt_shortcut_') || id.startsWith('tt-shortcut-')) return true;
    if (el.closest('#tauritavern_extensions_menu_shortcuts')) return true;
    return false;
}

function isNativeMenuElement(el, source) {
    if (!(el instanceof HTMLElement)) return true;
    const id = el.id || '';
    if (source === 'options') {
        if (NATIVE_OPTIONS_IDS.has(id)) return true;
        return false;
    }
    if (NATIVE_WAND_IDS.has(id)) return true;
    if (el.closest('#gallery_wand_container, #data_bank_wand_container')) return true;
    return false;
}

function extractMenuIconClass(el) {
    const iconEl = el.querySelector('i, .fa-solid, .fa-regular, .fa-brands, .extensionsMenuExtensionButton');
    if (iconEl instanceof HTMLElement) {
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

function extractMenuLabel(el) {
    const text = String(el.textContent ?? '')
        .replace(/\s+/g, ' ')
        .trim();
    if (text) return text;
    return String(el.getAttribute('title') || el.getAttribute('aria-label') || el.id || '').trim();
}

function collectInputMenuEntries() {
    const ttDynamic = new Map();
    const community = [];
    const seenTargets = new Set();

    const pushCandidate = (el, source) => {
        if (!(el instanceof HTMLElement) || seenTargets.has(el)) return;
        if (isMenuItemHidden(el)) return;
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
    if (extMenu instanceof HTMLElement) {
        for (const child of [...extMenu.children]) {
            if (!(child instanceof HTMLElement) || isMenuItemHidden(child)) continue;
            const nested = [...child.querySelectorAll('.list-group-item, a, button, [role="button"]')].filter(
                n => !isMenuItemHidden(n),
            );
            if (nested.length > 0) {
                for (const item of nested) pushCandidate(item, 'wand');
            } else {
                pushCandidate(child, 'wand');
            }
        }
    }

    // 2. 扫描 #options > .options-content（左下角选项菜单）
    const optContent = document.querySelector('#options > .options-content') || document.getElementById('options');
    if (optContent instanceof HTMLElement) {
        for (const child of [...optContent.children]) {
            if (!(child instanceof HTMLElement) || child.tagName === 'HR' || isMenuItemHidden(child)) continue;
            if (child.matches('a, button, .list-group-item, .interactable, [role="button"]')) {
                pushCandidate(child, 'options');
            } else {
                const nested = [...child.querySelectorAll('a, button, .list-group-item, [role="button"]')].filter(
                    n => !isMenuItemHidden(n),
                );
                if (nested.length > 0) {
                    for (const item of nested) pushCandidate(item, 'options');
                }
            }
        }
    }

    // 3. 汇总 TT 菜单：完整包含 5 项内置快捷工具 + 任何动态发现的新增 TT 菜单项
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

function bindInputMenuObserver() {
    inputMenuObserver?.disconnect();
    inputMenuObserver = null;
    if (typeof MutationObserver !== 'function') return;

    const attachTargets = () => {
        const targets = [document.getElementById('extensionsMenu'), document.getElementById('options')].filter(Boolean);
        if (targets.length === 0) return false;
        const obs = new MutationObserver(() => scheduleSyncInputMenuButtons());
        for (const t of targets) {
            obs.observe(t, { childList: true, subtree: true, attributes: true, attributeFilter: ['style', 'class', 'hidden'] });
        }
        inputMenuObserver = obs;
        syncCommunityMenuButtonVisibility();
        return true;
    };

    if (!attachTargets()) {
        // #extensionsMenu 是在 extensions.js 异步模板渲染后才追加到 body 的，延迟补挂一次
        window.setTimeout(() => {
            if (rail && !inputMenuObserver) attachTargets();
        }, 1200);
        window.setTimeout(() => {
            if (rail && !inputMenuObserver) attachTargets();
            else syncCommunityMenuButtonVisibility();
        }, 3200);
    }
}

/* ------------------------------------------------------------------ */
/* 首页纵向弹出菜单（TT 按钮 & 社区扩展按钮） + 手机底栏整合弹窗          */
/* ------------------------------------------------------------------ */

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
}

function renderRailPopupMenu(kind) {
    if (!railPopupMenu) return;
    const { tt, community } = collectInputMenuEntries();
    const items = kind === 'tt' ? tt : community;
    railMenuItems = items;

    const title = kind === 'tt' ? 'TauriTavern 工具' : '社区扩展菜单';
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
        if (!(toggle instanceof HTMLElement)) continue;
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
        toggle.dataset.btuLabelFull = raw ? raw.slice(0, 22) : '第三方插件';
    }
}

function syncMobileHubLayoutPref(prefs = getPrefs()) {
    if (!rail) return;
    rail.dataset.mobHubLayout = prefs.mobHubLayout === 'list' ? 'list' : 'grid';
}

function handleDocumentOutsideClick(event) {
    const target = event.target;
    if (!(target instanceof Node)) return;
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

export function syncRailHighlight(activeModule = getActiveWorkspaceModule()) {
    const onShelf = document.body.classList.contains('st-shelf-open');
    if (railShelfBtn) {
        railShelfBtn.classList.toggle('is-active', onShelf && !activeModule);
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
}

export function closeThirdPartyNativeDrawers() {
    const holder = document.getElementById('top-settings-holder');
    if (!holder) return false;
    let closedAny = false;
    for (const drawer of holder.querySelectorAll(':scope > .drawer')) {
        if (BUILTIN_DRAWER_IDS.has(drawer.id)) continue;
        const panel = drawer.querySelector(':scope > .drawer-content.openDrawer');
        if (panel instanceof HTMLElement) {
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
    if (!(el instanceof HTMLElement) || !el.isConnected) return false;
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
        if (btn instanceof HTMLElement && isElCurrentlyVisible(btn)) return btn;
    }
    for (const ico of root.querySelectorAll('.fa-xmark, .fa-times, .fa-close')) {
        const clickable = ico.closest('button, [role="button"], .menu_button, span, div');
        if (clickable instanceof HTMLElement && clickable !== root && isElCurrentlyVisible(clickable)) {
            const r = clickable.getBoundingClientRect();
            if (r.width <= 64 && r.height <= 64) return clickable;
        }
    }
    return null;
}

function attachAutoUnhideOnClassChange(el) {
    if (!(el instanceof HTMLElement) || typeof MutationObserver !== 'function') return;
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
    if (!(el instanceof HTMLElement)) return '';
    return `${el.id ? `${el.id}:` : ''}${String(el.textContent || '').trim().slice(0, 64)}`;
}

function findBlockingOverlayCandidates() {
    const vw = window.innerWidth || 1;
    const vh = window.innerHeight || 1;
    const roots = [document.body, document.getElementById('sheld')].filter(Boolean);
    const blockingCandidates = [];

    for (const parent of roots) {
        for (const el of [...parent.children]) {
            if (!(el instanceof HTMLElement)) continue;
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
        if (!(dlg instanceof HTMLElement) || OWN_OVERLAY_IDS.has(dlg.id)) continue;
        snap.set(dlg, getOverlayNodeSignature(dlg));
    }
    for (const id of NATIVE_POPUP_SINGLETON_IDS) {
        const el = document.getElementById(id);
        if (el instanceof HTMLElement && isElCurrentlyVisible(el)) {
            snap.set(el, getOverlayNodeSignature(el));
        }
    }
    for (const closeBtn of document.querySelectorAll('#movingDivs .floating_panel_close')) {
        if (!(closeBtn instanceof HTMLElement) || !isElCurrentlyVisible(closeBtn)) continue;
        const panel = closeBtn.closest('#movingDivs > *') || closeBtn;
        if (panel instanceof HTMLElement && !snap.has(panel)) {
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
        if (!(el instanceof HTMLElement) || !onlySnapshots.has(el)) return false;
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
            if (closeBtn instanceof HTMLElement && isElCurrentlyVisible(closeBtn)) {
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
            if (btn instanceof HTMLElement && isElCurrentlyVisible(btn)) {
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
        if (!(closeBtn instanceof HTMLElement) || !isElCurrentlyVisible(closeBtn)) continue;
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

function getMobLayoutSignature(prefs = getPrefs()) {
    return [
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

function measureMobileEdgeViewport() {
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

    const holder = document.getElementById('top-settings-holder');
    const drawerCount = holder ? holder.querySelectorAll(':scope > .drawer').length : 9;
    const setCount = Math.max(4, drawerCount + 1);
    const navBtns = readLeft?.querySelectorAll('.st-rl-btn').length || 5;

    return {
        viewport: { width: vw, height: vh, topInset, bottomInset, formTop },
        measures: { navCount: navBtns, setCount },
    };
}

function clearEdgeLayoutStyles() {
    if (readLeft) {
        delete readLeft.dataset.dir;
        delete readLeft.dataset.edgeSide;
        for (const prop of [
            '--st-mob-rl-left',
            '--st-mob-rl-right',
            '--st-mob-rl-top',
            '--st-mob-rl-bottom',
            '--st-mob-rl-max-w',
            '--st-mob-rl-max-h',
        ]) {
            readLeft.style.removeProperty(prop);
        }
    }
    if (readRight) {
        delete readRight.dataset.dir;
        for (const prop of [
            '--st-mob-rr-left',
            '--st-mob-rr-right',
            '--st-mob-rr-top',
            '--st-mob-rr-bottom',
            '--st-mob-rr-max-w',
            '--st-mob-rr-max-h',
        ]) {
            readRight.style.removeProperty(prop);
        }
    }
}

function applyEdgeBarCoords(el, prefix, rect, { isEar = false, vw = window.innerWidth, vh = window.innerHeight } = {}) {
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
    const useRight = rect.dir === 'vertical' && rect.hAlign === 'right';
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

function updateMobileEdgeLayout(prefs = getPrefs()) {
    if (!edgeMode || !readLeft || !readRight) {
        lastMobLayout = null;
        clearEdgeLayoutStyles();
        return;
    }

    const { viewport, measures } = measureMobileEdgeViewport();
    const layout = solveMobileReaderLayout(prefs, viewport, measures);
    lastMobLayout = layout;

    readLeft.dataset.edgeSide = layout.ear.side;
    if (edgeCollapsed) {
        delete readLeft.dataset.dir;
        applyEdgeBarCoords(readLeft, 'st-mob-rl', layout.ear, {
            isEar: true,
            vw: viewport.width,
            vh: viewport.height,
        });
    } else {
        readLeft.dataset.dir = layout.nav.dir;
        applyEdgeBarCoords(readLeft, 'st-mob-rl', layout.nav, {
            isEar: false,
            vw: viewport.width,
            vh: viewport.height,
        });
    }

    readRight.dataset.dir = layout.set.dir;
    applyEdgeBarCoords(readRight, 'st-mob-rr', layout.set, {
        isEar: false,
        vw: viewport.width,
        vh: viewport.height,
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
        clearEdgeLayoutStyles();
        hideReadHint(false);
        refreshFloatingWidgets();
        return;
    }

    document.body.classList.toggle('st-read-edge-collapsed', edgeCollapsed);
    readLeft.classList.toggle('is-collapsed', edgeCollapsed);
    readRight.classList.toggle('is-collapsed', edgeCollapsed);
    updateMobileEdgeLayout();
    scheduleIdleFade();
    if (!edgeCollapsed) refreshFloatingWidgets();
}

function setEdgeCollapsed(collapsed) {
    if (!edgeMode) return;
    edgeCollapsed = Boolean(collapsed);
    applyEdgeCollapseState();
}

function hideReadHint(remember = true) {
    clearTimeout(hintAutoTimer);
    if (readHint) readHint.classList.remove('is-show');
    readLeft?.classList.remove('is-guided');
    if (remember) {
        try {
            localStorage.setItem(MOB_HINT_KEY, '1');
        } catch {
            /* 忽略 */
        }
    }
}

function maybeShowMobileReadHint() {
    if (!edgeMode || !readHint || document.body.classList.contains('st-shelf-open')) return;
    let seen = false;
    try {
        seen =
            localStorage.getItem(MOB_HINT_KEY) === '1' ||
            localStorage.getItem(LEGACY_MOB_HINT_KEY) === '1';
    } catch {
        seen = false;
    }
    if (seen) return;

    readHint.classList.add('is-show');
    readLeft?.classList.add('is-guided');
    clearTimeout(hintAutoTimer);
    hintAutoTimer = window.setTimeout(() => hideReadHint(true), 7500);
}

function isDoubleTapEligibleTarget(target) {
    if (!(target instanceof Element)) return false;
    if (!target.closest('#sheld')) return false;
    if (
        target.closest(
            '#form_sheld, #st-read-left, #st-read-right, #st-workspace, #st-detail, #st-read-hint, #st-import-modal, #st-update-modal, #st-tag-manager, #st-batch-tag-modal, #st-batch-del-modal, #st-wi-group-modal, #st-wi-transfer-modal, dialog[open], .popup, .actionButtonsModal, .drawer-content.openDrawer, [data-btu-float-managed="1"]',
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
            '#st-read-left, #st-read-right, #st-workspace, #st-detail, #st-read-hint, .drawer-content.openDrawer, [data-btu-float-managed="1"]',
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
        const leftW = 54;
        const rightW = 42;

        const compact = vw <= 768 || rect.left < leftW + gap + 6 || vw - rect.right < rightW + gap + 6;
        const leftX = Math.max(8, Math.round(rect.left - leftW - gap));
        const rightX = Math.min(vw - rightW - 8, Math.round(rect.right + gap));

        const formEl = document.getElementById('form_sheld');
        const formTop = formEl ? Math.round(formEl.getBoundingClientRect().top) : vh;
        const sig = compact ? getMobLayoutSignature() : '';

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
            (compact &&
                (lastAnchorSnap.vw !== vw ||
                    lastAnchorSnap.vh !== vh ||
                    lastAnchorSnap.formTop !== formTop ||
                    lastAnchorSnap.sig !== sig));
        if (!force && !geometryChanged && !enteredRead && !needCollapseInit) return;

        lastAnchorSnap = { leftX, rightX, compact, vw, vh, formTop, sig };
        document.body.classList.toggle('st-read-compact', compact);
        readLeft.style.setProperty('--st-read-left-x', `${leftX}px`);
        readRight.style.setProperty('--st-read-right-x', `${rightX}px`);

        applyEdgeCollapseState();
        if (!edgeMode || !edgeCollapsed) refreshFloatingWidgets();
        if (edgeMode) maybeShowMobileReadHint();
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
        <button type="button" class="st-rail-item st-mob-hub-btn" data-act="toggle-mob-hub" title="展开酒馆原生设置与插件顶栏功能" aria-label="酒馆功能">
            <i class="fa-solid fa-table-cells-large"></i>
            <span class="st-rail-text">酒馆</span>
        </button>
        <div class="st-rail-drawers" aria-label="酒馆功能模块"></div>
        <div class="st-rail-tail${showTtTools ? ' is-tt' : ''}">
            ${
                showTtTools
                    ? `<button type="button" class="st-rail-item is-tt-menu" data-act="tt-menu" title="TauriTavern 快捷工具（同步、日志、请求查看器、刷新）" aria-label="TT 工具">
                           <i class="fa-solid fa-bolt"></i>
                           <span class="st-rail-text">TT</span>
                       </button>`
                    : ''
            }
            <button type="button" class="st-rail-item is-ext-menu" data-act="community-menu" title="社区扩展快捷菜单" aria-label="社区扩展" hidden>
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
    railPopupMenu.setAttribute('role', 'menu');
    railPopupMenu.setAttribute('aria-hidden', 'true');
    document.body.appendChild(railPopupMenu);

    /* 2. 阅读页左上紧贴工具条（窄屏/手机端统一主控耳标 + 同步收起按钮，完全保持不变） */
    readLeft = document.createElement('nav');
    readLeft.id = 'st-read-left';
    readLeft.setAttribute('aria-label', '阅读导航');
    readLeft.innerHTML = `
        <button type="button" class="st-edge-tab st-edge-tab-left" data-act="expand-all" title="展开左侧导航与右侧设置栏" aria-label="展开阅读导航与设置栏">
            <i class="fa-solid fa-chevron-right"></i>
            <span class="st-edge-bar" aria-hidden="true"></span>
        </button>
        <div class="st-rl-panel">
            <button type="button" class="st-rl-btn" data-act="go-shelf" title="退回角色卡首页（自动清理角色沙箱脚本）">
                <i class="fa-solid fa-chevron-left"></i>
                <span>角色卡</span>
            </button>
            <button type="button" class="st-rl-btn" data-act="char-detail" title="查看当前角色存档、统计与详情">
                <i class="fa-regular fa-id-card"></i>
                <span>详情</span>
            </button>
            <button type="button" class="st-rl-btn" data-act="scroll-top" title="跳到当前消息顶部（已在顶部时跳上一条）">
                <i class="fa-solid fa-chevron-up"></i>
                <span>消息顶</span>
            </button>
            <button type="button" class="st-rl-btn" data-act="scroll-bottom" title="滚动到最新消息底部">
                <i class="fa-solid fa-chevron-down"></i>
                <span>底部</span>
            </button>
            <button type="button" class="st-rl-btn st-rl-collapse" data-act="collapse-all" title="同步收起左右工具栏">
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
            <div class="st-rr-drawers"></div>
            <div class="st-rr-sep" aria-hidden="true"></div>
            <button type="button" class="st-rr-btn" data-act="settings" title="界面设置" aria-label="界面设置">
                <i class="fa-solid fa-gear"></i>
            </button>
        </div>`;
    document.body.appendChild(readRight);

    /* 4. 窄屏/手机端阅读页首次清晰操作引导条 */
    readHint = document.createElement('div');
    readHint.id = 'st-read-hint';
    readHint.setAttribute('role', 'status');
    readHint.innerHTML = `
        <i class="fa-solid fa-hand-pointer"></i>
        <span>点边缘半透明耳标可同步展开导航与设置栏（可在界面设置自定义位置），点「收起」或正文空白处同步隐藏</span>
        <button type="button" class="st-read-hint-ok" data-act="dismiss-hint">知道了</button>`;
    document.body.appendChild(readHint);

    railDrawers = rail.querySelector('.st-rail-drawers');
    railShelfBtn = rail.querySelector('[data-act="home-shelf"]');
    railMobHubBtn = rail.querySelector('[data-act="toggle-mob-hub"]');
    railTtBtn = rail.querySelector('[data-act="tt-menu"]');
    railExtMenuBtn = rail.querySelector('[data-act="community-menu"]');
    railSettingsBtn = rail.querySelector('[data-act="settings"]');
    readRightDrawers = readRight.querySelector('.st-rr-drawers');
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
        if (entry.targetEl instanceof HTMLElement && entry.targetEl.isConnected) {
            entry.targetEl.click();
        } else if (typeof entry.fallback === 'function') {
            void entry.fallback().catch(err => {
                log('执行快捷工具失败:', entry.label, err);
                globalThis.toastr?.error?.(`打开「${entry.label}」失败：${err?.message ?? err}`);
            });
        }
    });

    railSettingsBtn.addEventListener('click', () => {
        setMobileHubOpen(false);
        closeRailPopupMenu();
        closeThirdPartyNativeDrawers();
        openWorkspace('st-ui-settings');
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
        }
    });

    document.addEventListener('pointerdown', handleChatAreaTap, { passive: true });
    document.addEventListener('pointerdown', handleReadDoubleTapDown, { passive: true });
    document.addEventListener('pointerup', handleReadDoubleTapUp, { passive: true });
    document.addEventListener('click', handleManagedFloatClick, true);
    document.addEventListener('pointerdown', handleDocumentOutsideClick, { passive: true });

    mountFloatingManager({
        enabled: getPrefs().manageFloatingWidgets !== false,
        getReadLeft: () => readLeft,
        getReadRight: () => readRight,
        isEdgeMode: () => edgeMode,
    });
    unsubPrefs = onPrefsChange(p => {
        setFloatingManagerEnabled(p.manageFloatingWidgets !== false);
        syncMobileHubLayoutPref(p);
        if (edgeMode && !document.body.classList.contains('st-shelf-open')) {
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
                if (edgeMode && !document.body.classList.contains('st-shelf-open')) {
                    syncReadingAnchors(true);
                }
            });
            holderLabelObserver.observe(holder, { childList: true });
        }
    } else {
        log('未找到 #top-settings-holder');
    }

    bindInputMenuObserver();

    const sheld = document.getElementById('sheld');
    if (sheld && typeof ResizeObserver === 'function') {
        sheldResizeObserver = new ResizeObserver(() => syncReadingAnchors());
        sheldResizeObserver.observe(sheld);
    }
    const formSheld = document.getElementById('form_sheld');
    if (formSheld && typeof ResizeObserver === 'function') {
        formResizeObserver = new ResizeObserver(() => {
            if (edgeMode) syncReadingAnchors();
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
    if (mode === 'read') {
        scheduleThemePalette();
        justEnteredRead = true;
        lastAnchorSnap = { leftX: null, rightX: null, compact: null, vw: null, vh: null, formTop: null, sig: '' };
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
    holderLabelObserver?.disconnect();
    holderLabelObserver = null;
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
    unmountFloatingManager();
    if (rafId) cancelAnimationFrame(rafId);
    clearTimeout(idleFadeTimer);
    clearTimeout(hintAutoTimer);

    const holder = document.getElementById('top-settings-holder');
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
    readSettingsBtn = null;
    readHint = null;
    document.body.classList.remove('st-read-compact', 'st-read-edge-mode', 'st-read-edge-collapsed');
}
