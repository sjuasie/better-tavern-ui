/**
 * BetterTavern UI (better-tavern-ui) v0.1 · 阅读器化双层交互工作台
 *
 * 完整模块：
 *   1. 双层架构 + 沙箱安全退出：返回首页调用酒馆原生 closeCurrentChat()，自动销毁酒馆助手等角色沙箱脚本。
 *   2. 角色卡书架 + 多存档/分支选择 + 游玩时长与字数（Char/User 占比）统计。
 *   3. 全局拖拽多文件导入器：自动识别角色卡/世界书/预设/正则/快速回复，二次确认 + 同名冲突就地改名。
 *   4. 统一现代多级设置工作台：首页与阅读页共用，彻底告别大小不一的叠加浮窗与手风琴。
 *   5. 现代三栏世界书浏览与编辑器：书目列 + 条目目录列 + 平铺编辑区，同步读写酒馆原生数据。
 */

import {
    initShelf,
    destroyShelf,
    refreshShelf,
    openShelf,
    closeShelf,
    resetToLibrary,
    ensureWelcomeStateOnHome,
    isShelfOpen,
    isEnteringRead,
    handleShelfModalBack,
    handleShelfBack,
} from './shelf/shelf.js';
import * as detail from './shelf/detail.js';
import { applyThemePalette, scheduleThemePalette, resetThemePaletteCache, isTauriTavern } from './shelf/util.js';
import { getPrefs, hydratePrefsFromSyncStore } from './shelf/prefs.js';
import { notifySyncStoreChanged } from './shelf/sync-store.js';
import { startPlayTracker, stopPlayTracker, scheduleSnapshotActiveChat } from './shelf/stats.js';
import { applyBenchDiversifyIfEnabled } from './shelf/bench-diversify.js';
import {
    mountChrome,
    unmountChrome,
    syncReadingAnchors,
    syncRailHighlight,
    scheduleSyncThemeChrome,
    closeThirdPartyNativeDrawers,
    handleChromeBack,
} from './ui/chrome.js';
import {
    mountWorkspace,
    unmountWorkspace,
    openWorkspace,
    closeWorkspace,
    handleWorkspaceBack,
} from './ui/workspace.js';
import {
    mountWorldInfoView,
    unmountWorldInfoView,
    refreshWorldInfoView,
    handleExternalWorldInfoUpdated,
} from './ui/worldinfo.js';
import { mountImporter, unmountImporter, openImporter, closeImporter, isImporterOpen } from './ui/importer.js';
import { applySkin, removeBuiltinThemeStyles } from './ui/settings.js';
import { migrateLegacyNativeThemeIfNeeded } from './ui/builtin-themes.js';
import {
    getLocalManifest,
    checkForUpdate,
    openUpdateModal,
    handleUpdaterModalBack,
    unmountUpdater,
} from './ui/updater.js';

const VERSION = '0.5.8';
const BUILD_ID = `${VERSION}+${Date.now().toString(36)}`;

const CSS_FILES = [
    'style/tokens.css',
    'style/chrome.css',
    'style/shelf.css',
    'style/detail.css',
    'style/workspace.css',
    'style/worldinfo.css',
    'style/importer.css',
];

const state = {
    booted: false,
    links: [],
    bootVeilStyle: null,
    boundEvents: [],
    welcomeObserver: null,
    origTauriBack: null,
    hasTauriBackHook: false,
    popstateHandler: null,
    lastExitBackAt: 0,
    updateCheckTimer: 0,
};

function log(...args) {
    console.log('%c[BetterTavern UI]', 'color:#4f8cff;font-weight:600', ...args);
}

function getCtx() {
    try {
        return globalThis.SillyTavern?.getContext?.() ?? null;
    } catch {
        return null;
    }
}

/* ------------------------------------------------------------------ */
/* 首帧防闪现遮罩 & 并行样式注入                                         */
/* ------------------------------------------------------------------ */

function mountBootVeil() {
    if (state.bootVeilStyle) return;
    let bg = '#1e1f22';
    try {
        const { skin } = getPrefs();
        if (skin === 'light') bg = '#f3f4f7';
        else if (skin === 'paper') bg = '#ece8e0';
        else if (skin === 'dusk') bg = '#1a1e24';
        else {
            const bodyBg = getComputedStyle(document.body).backgroundColor;
            if (bodyBg && bodyBg !== 'rgba(0, 0, 0, 0)' && bodyBg !== 'transparent') bg = bodyBg;
        }
    } catch {
        /* 忽略 */
    }
    const style = document.createElement('style');
    style.dataset.stModernUi = 'boot-veil';
    style.textContent = `
        html, body { background-color: ${bg} !important; }
        #sheld, #top-settings-holder, #top-bar { visibility: hidden !important; opacity: 0 !important; }
    `;
    document.head.appendChild(style);
    state.bootVeilStyle = style;
}

function removeBootVeil() {
    state.bootVeilStyle?.remove();
    state.bootVeilStyle = null;
}

async function injectStyles() {
    const base = new URL('.', import.meta.url);
    const bust = `${VERSION}+${Date.now().toString(36)}`;

    // 按固定顺序同步插入 <link> 保持级联优先级一致，同时并行拉取全部 7 份样式表以缩短启动耗时
    const loaders = CSS_FILES.map(file => {
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.dataset.stModernUi = file;
        link.href = new URL(file, base).href + '?b=' + bust;

        const done = new Promise(resolve => {
            link.onload = resolve;
            link.onerror = () => {
                log('样式加载失败:', file);
                resolve();
            };
        });

        document.head.appendChild(link);
        state.links.push(link);
        return done;
    });

    await Promise.all(loaders);
}

function removeStyles() {
    removeBootVeil();
    for (const link of state.links) link.remove();
    state.links = [];
}

/* ------------------------------------------------------------------ */
/* 移动端系统返回键（Android TauriTavern + iOS/浏览器 popstate）与第 0 页兜底 */
/* ------------------------------------------------------------------ */

function isElementVisible(el) {
    if (!(el instanceof HTMLElement)) return false;
    if (el.getClientRects().length === 0) return false;
    return getComputedStyle(el).visibility !== 'hidden';
}

function hasVisibleNativeDialog() {
    if (document.querySelector('dialog[open]:not([closing])')) return true;
    const ids = ['dialogue_popup', 'select_chat_popup', 'character_popup', 'dialogue_del_mes_cancel', 'logprobsViewer'];
    return ids.some(id => isElementVisible(document.getElementById(id)));
}

function closeNativeDialogFallback() {
    const dialogs = Array.from(document.querySelectorAll('dialog[open]:not([closing])'));
    if (dialogs.length > 0) {
        const top = dialogs[dialogs.length - 1];
        const closeBtn = top.querySelector('.popup-button-close');
        if (closeBtn instanceof HTMLElement) closeBtn.click();
        else if (typeof top.close === 'function') top.close();
        return true;
    }
    const cancelPairs = [
        ['dialogue_popup', 'dialogue_popup_cancel'],
        ['dialogue_popup', 'dialogue_popup_ok'],
        ['select_chat_popup', 'select_chat_cross'],
        ['character_popup', 'character_cross'],
        ['dialogue_del_mes_cancel', 'dialogue_del_mes_cancel'],
        ['logprobsViewer', 'logprobsViewerClose'],
    ];
    for (const [hostId, btnId] of cancelPairs) {
        const host = document.getElementById(hostId);
        const btn = document.getElementById(btnId);
        if (isElementVisible(host) && btn instanceof HTMLElement) {
            btn.click();
            return true;
        }
    }
    return false;
}

function hasVisibleNativeTransientMenu() {
    const closeBtns = document.querySelectorAll('#movingDivs .floating_panel_close');
    for (const btn of closeBtns) {
        if (isElementVisible(btn)) return true;
    }
    const drawers = document.querySelectorAll('.openDrawer:not(.pinnedOpen)');
    for (const d of drawers) {
        if (!d.closest('#st-workspace') && isElementVisible(d)) return true;
    }
    if (isElementVisible(document.getElementById('options'))) return true;
    if (isElementVisible(document.getElementById('extensionsMenu'))) return true;
    if (document.querySelector('.extraMesButtons.visible')) return true;
    return Array.from(document.querySelectorAll('.actionButtonsModal')).some(isElementVisible);
}

function closeNativeTransientFallback() {
    const closeBtns = Array.from(document.querySelectorAll('#movingDivs .floating_panel_close'));
    for (let i = closeBtns.length - 1; i >= 0; i -= 1) {
        if (isElementVisible(closeBtns[i])) {
            closeBtns[i].click();
            return true;
        }
    }
    document.documentElement.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }));
    document.documentElement.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    return true;
}

function handleBackNavigation({ fromTauriBridge = false } = {}) {
    if (!state.booted) return false;

    // 1. 最顶层原生确认框/弹窗优先关闭（不会落到 closeChatIfOpen）
    if (hasVisibleNativeDialog()) {
        if (typeof state.origTauriBack === 'function') {
            return Boolean(state.origTauriBack());
        }
        return closeNativeDialogFallback();
    }

    // 2. 插件顶层弹窗与导航浮层（更新确认 / 导入中心 / 角色卡详情 / 标签管理 / 批量弹窗 / 底栏整合弹窗 / TT与扩展菜单）
    if (handleChromeBack()) {
        return true;
    }
    if (handleUpdaterModalBack()) {
        return true;
    }
    if (isImporterOpen()) {
        closeImporter();
        return true;
    }
    if (handleShelfModalBack()) {
        return true;
    }

    // 3. 现代工作台（依次收起子目录抽屉 -> 世界书内层 -> 关闭工作台）
    if (handleWorkspaceBack()) {
        return true;
    }

    // 3.5 已打开的第三方顶栏原生抽屉（首页与阅读页统一支持按返回关闭）
    if (closeThirdPartyNativeDrawers()) {
        return true;
    }

    // 4. 阅读页（聊天中）：先收起原生菜单/浮窗，再安全退回本插件书架（绝不落到酒馆原生第 0 页）
    if (!isShelfOpen()) {
        if (hasVisibleNativeTransientMenu()) {
            if (typeof state.origTauriBack === 'function') {
                return Boolean(state.origTauriBack());
            }
            return closeNativeTransientFallback();
        }
        void openShelf();
        return true;
    }

    // 5. 书架首页：依次收起手机侧栏 -> 多选模式 -> 搜索/标签筛选
    if (handleShelfBack()) {
        return true;
    }

    // 6. 已处于干净书架首页：Android / 移动浏览器采用 2 秒内双击返回退出，防止误退或落回第 0 页
    if (fromTauriBridge) {
        const now = Date.now();
        if (now - state.lastExitBackAt < 2000) {
            state.lastExitBackAt = 0;
            return false;
        }
        state.lastExitBackAt = now;
        try {
            globalThis.toastr?.info?.('再按一次返回退出应用', '', { timeOut: 1800 });
        } catch {
            /* 忽略 */
        }
        return true;
    }

    return false;
}

function isMobileTouchEnv() {
    return window.innerWidth <= 900 || (navigator.maxTouchPoints ?? 0) > 0;
}

function pushBackGuardEntry() {
    try {
        if (window.history?.pushState) {
            window.history.pushState({ __btuBackGuard: true }, '', window.location.href);
        }
    } catch {
        /* 忽略 */
    }
}

function installBackNavigation() {
    // 1. 接管 TauriTavern 原生返回桥（Android 返回键/手势 & iOS 兼容）
    if (isTauriTavern() || typeof window.__TAURITAVERN_HANDLE_BACK__ === 'function') {
        state.origTauriBack =
            typeof window.__TAURITAVERN_HANDLE_BACK__ === 'function' ? window.__TAURITAVERN_HANDLE_BACK__ : null;
        state.hasTauriBackHook = true;
        window.__TAURITAVERN_HANDLE_BACK__ = () => handleBackNavigation({ fromTauriBridge: true });
    }

    // 2. 接管移动端浏览器 / iOS 边缘右滑返回（URL 不变，不影响 jQuery UI Tabs 与 Tauri 路由）
    if (!state.popstateHandler) {
        if (isMobileTouchEnv() && !window.history?.state?.__btuBackGuard) {
            pushBackGuardEntry();
        }
        state.popstateHandler = () => {
            if (!state.booted) return;
            const consumed = handleBackNavigation({ fromTauriBridge: false });
            if (consumed) {
                pushBackGuardEntry();
                return;
            }
            if (isTauriTavern()) {
                // TauriTavern 单页 WebView 没有上一页 URL，防止右滑落空
                pushBackGuardEntry();
                return;
            }
            if (isMobileTouchEnv()) {
                const now = Date.now();
                if (now - state.lastExitBackAt >= 2000) {
                    state.lastExitBackAt = now;
                    try {
                        globalThis.toastr?.info?.('再滑动一次返回离开页面', '', { timeOut: 1800 });
                    } catch {
                        /* 忽略 */
                    }
                    pushBackGuardEntry();
                } else {
                    state.lastExitBackAt = 0;
                }
            }
        };
        window.addEventListener('popstate', state.popstateHandler);
    }
}

function uninstallBackNavigation() {
    if (state.hasTauriBackHook) {
        if (typeof state.origTauriBack === 'function') {
            window.__TAURITAVERN_HANDLE_BACK__ = state.origTauriBack;
        } else {
            try {
                delete window.__TAURITAVERN_HANDLE_BACK__;
            } catch {
                window.__TAURITAVERN_HANDLE_BACK__ = undefined;
            }
        }
        state.origTauriBack = null;
        state.hasTauriBackHook = false;
    }
    if (state.popstateHandler) {
        window.removeEventListener('popstate', state.popstateHandler);
        state.popstateHandler = null;
    }
    state.lastExitBackAt = 0;
}

/** 兜底防滞留原生第 0 页：若聊天被外部关闭导致 .welcomePanel 露出，立即无缝切回本插件书架 */
function redirectStrandedWelcomePage() {
    if (!state.booted || isShelfOpen() || isEnteringRead()) return;
    const chatEl = document.getElementById('chat');
    if (!chatEl || !chatEl.querySelector(':scope > .welcomePanel')) return;
    const ctx = getCtx();
    // openWelcomeScreen 会向 ctx.chat 推入欢迎系统消息，因此以无角色/群组 + 存在 .welcomePanel 为准确判据（临时聊天会清除 .welcomePanel）
    const noActiveChat = ctx && ctx.characterId === undefined && !ctx.groupId;
    if (noActiveChat) {
        void openShelf({ skipCloseChat: true });
    }
}

function installWelcomeGuard() {
    state.welcomeObserver?.disconnect();
    state.welcomeObserver = null;
    const chatEl = document.getElementById('chat');
    if (!chatEl || typeof MutationObserver !== 'function') return;
    const obs = new MutationObserver(() => {
        redirectStrandedWelcomePage();
    });
    // 仅监听 #chat 直接子节点（不修改 DOM、不遍历子树，极低开销）
    obs.observe(chatEl, { childList: true });
    state.welcomeObserver = obs;
}

function uninstallWelcomeGuard() {
    state.welcomeObserver?.disconnect();
    state.welcomeObserver = null;
}

/* ------------------------------------------------------------------ */
/* 酒馆事件同步（角色刷新 / 聊天字数实时快照 / 启动期清理自动加载脚本）   */
/* ------------------------------------------------------------------ */

const REFRESH_EVENTS = [
    'CHARACTER_PAGE_LOADED',
    'CHARACTER_EDITED',
    'CHARACTER_RENAMED',
    'CHARACTER_DELETED',
    'GROUP_UPDATED',
];

const STATS_EVENTS = ['MESSAGE_SENT', 'MESSAGE_RECEIVED', 'MESSAGE_EDITED', 'MESSAGE_DELETED', 'MESSAGE_SWIPED'];

function bindEvents(ctx) {
    const es = ctx?.eventSource;
    const et = ctx?.eventTypes;
    if (!es || !et) return;

    let scheduled = false;
    const scheduleRefresh = () => {
        if (scheduled) return;
        scheduled = true;
        queueMicrotask(() => {
            scheduled = false;
            refreshShelf();
        });
    };

    for (const key of REFRESH_EVENTS) {
        const name = et[key];
        if (!name) continue;
        es.on(name, scheduleRefresh);
        state.boundEvents.push([es, name, scheduleRefresh]);
    }

    const onChatChanged = () => {
        if (!isShelfOpen()) {
            scheduleSnapshotActiveChat();
            window.setTimeout(redirectStrandedWelcomePage, 160);
        }
        scheduleRefresh();
    };
    if (et.CHAT_CHANGED) {
        es.on(et.CHAT_CHANGED, onChatChanged);
        state.boundEvents.push([es, et.CHAT_CHANGED, onChatChanged]);
    }

    const onAppReady = () => {
        hydratePrefsFromSyncStore();
        applyBenchDiversifyIfEnabled(getCtx());
        applySkin({
            onThemeReady: () => {
                scheduleThemePalette();
                syncReadingAnchors();
            },
        });
        void migrateLegacyNativeThemeIfNeeded().then(migrated => {
            if (migrated) {
                scheduleThemePalette();
                syncReadingAnchors();
            }
        });
        scheduleThemePalette();
        scheduleSyncThemeChrome({ refreshPalette: true });
        scheduleRefresh();
        notifySyncStoreChanged();
        void refreshWorldInfoView();
        // TauriTavern 会在 APP_READY 异步同步上下文绑定主题，延迟补刷一次确保书架色板与边栏涂装同步到最终主题
        window.setTimeout(() => scheduleSyncThemeChrome({ refreshPalette: true }), 220);
        // 若用户开启了“启动自动加载上次对话”，且此时停留在首页，自动退回欢迎首页清掉后台角色脚本
        window.setTimeout(() => void ensureWelcomeStateOnHome(), 400);
    };
    if (et.APP_READY) {
        es.on(et.APP_READY, onAppReady);
        state.boundEvents.push([es, et.APP_READY, onAppReady]);
    }
    if (et.EXTENSION_SETTINGS_LOADED) {
        es.on(et.EXTENSION_SETTINGS_LOADED, onAppReady);
        state.boundEvents.push([es, et.EXTENSION_SETTINGS_LOADED, onAppReady]);
    }

    const onStatsEvent = () => {
        if (!isShelfOpen()) scheduleSnapshotActiveChat();
    };
    for (const key of STATS_EVENTS) {
        const name = et[key];
        if (!name) continue;
        es.on(name, onStatsEvent);
        state.boundEvents.push([es, name, onStatsEvent]);
    }

    const onSettingsUpdated = () => {
        hydratePrefsFromSyncStore();
        applyBenchDiversifyIfEnabled(getCtx());
        applySkin({
            onThemeReady: () => {
                scheduleThemePalette();
                syncReadingAnchors();
                scheduleSyncThemeChrome();
            },
        });
        scheduleThemePalette();
        syncReadingAnchors();
        scheduleSyncThemeChrome();
        scheduleRefresh();
        notifySyncStoreChanged();
        void refreshWorldInfoView();
    };
    if (et.SETTINGS_UPDATED) {
        es.on(et.SETTINGS_UPDATED, onSettingsUpdated);
        state.boundEvents.push([es, et.SETTINGS_UPDATED, onSettingsUpdated]);
    }

    const onWorldInfoSettingsUpdated = () => {
        void refreshWorldInfoView();
    };
    if (et.WORLDINFO_SETTINGS_UPDATED) {
        es.on(et.WORLDINFO_SETTINGS_UPDATED, onWorldInfoSettingsUpdated);
        state.boundEvents.push([es, et.WORLDINFO_SETTINGS_UPDATED, onWorldInfoSettingsUpdated]);
    }

    const onWorldInfoUpdated = (name, data) => {
        handleExternalWorldInfoUpdated(name, data);
    };
    if (et.WORLDINFO_UPDATED) {
        es.on(et.WORLDINFO_UPDATED, onWorldInfoUpdated);
        state.boundEvents.push([es, et.WORLDINFO_UPDATED, onWorldInfoUpdated]);
    }
}

function unbindEvents() {
    for (const [es, name, fn] of state.boundEvents) {
        try {
            es.removeListener?.(name, fn);
        } catch {
            /* 忽略 */
        }
    }
    state.boundEvents = [];
}

function waitForCharacters(tries = 28) {
    const ctx = getCtx();
    if (ctx?.characters?.length) {
        applyBenchDiversifyIfEnabled(ctx);
        scheduleThemePalette();
        refreshShelf();
        return;
    }
    if (tries <= 0) {
        refreshShelf();
        return;
    }
    window.setTimeout(() => waitForCharacters(tries - 1), 250);
}

/* ------------------------------------------------------------------ */
/* 扩展面板卡片                                                        */
/* ------------------------------------------------------------------ */

function mountExtensionCard() {
    const attempt = (tries = 20) => {
        const host = document.getElementById('extensions_settings');
        if (!host) {
            if (tries > 0) window.setTimeout(() => attempt(tries - 1), 250);
            return;
        }
        if (host.querySelector('.st-modern-card')) return;

        const card = document.createElement('div');
        card.className = 'st-modern-card';
        card.innerHTML = `
            <div class="st-modern-card-head">
                <span class="st-modern-card-title">BetterTavern UI</span>
                <span class="st-modern-card-ver">v${VERSION}</span>
            </div>
            <p class="st-modern-card-desc">阅读器化双层交互工作台：角色卡书架与存档分支选择、游玩与字数统计、全局拖拽批量导入、无手风琴现代设置工作台与三栏世界书编辑器。</p>
            <div class="st-modern-card-actions">
                <div class="menu_button st-modern-open">回到书架</div>
                <div class="menu_button st-modern-import">批量导入</div>
                <div class="menu_button st-modern-reload">重载样式</div>
            </div>`;

        card.querySelector('.st-modern-open')?.addEventListener('click', () => {
            closeWorkspace();
            void openShelf();
        });
        card.querySelector('.st-modern-import')?.addEventListener('click', () => openImporter());
        card.querySelector('.st-modern-reload')?.addEventListener('click', async () => {
            removeStyles();
            removeBuiltinThemeStyles();
            await injectStyles();
            applySkin({
                onThemeReady: () => {
                    scheduleThemePalette();
                    syncReadingAnchors();
                    scheduleSyncThemeChrome();
                },
            });
            scheduleThemePalette();
            syncReadingAnchors();
            scheduleSyncThemeChrome();
            log('样式已重载');
        });

        host.prepend(card);
        void getLocalManifest().then(m => {
            const verEl = card.querySelector('.st-modern-card-ver');
            if (verEl && m?.version) verEl.textContent = `v${m.version}`;
        });
    };
    attempt();
}

/* ------------------------------------------------------------------ */
/* 挂载 / 卸载                                                         */
/* ------------------------------------------------------------------ */

async function bootstrap() {
    if (state.booted) return;
    state.booted = true;

    if (window.self !== window.top) return;

    try {
        // 同步遮罩首帧，与 7 份样式表并行拉取同步进行，消除样式加载期间原生第 0 页闪露
        mountBootVeil();
        await injectStyles();
        document.documentElement.classList.add('st-modern-root');
        document.body.classList.add('st-modern', 'st-shelf-open');
        hydratePrefsFromSyncStore();
        applySkin({
            onThemeReady: () => {
                scheduleThemePalette();
                syncReadingAnchors();
            },
        });
        void migrateLegacyNativeThemeIfNeeded().then(migrated => {
            if (migrated) {
                scheduleThemePalette();
                syncReadingAnchors();
            }
        });
        applyThemePalette();

        const ctx = getCtx();

        mountWorkspace({
            onStateChange: modId => syncRailHighlight(modId),
            onSkinChange: () => {
                scheduleThemePalette();
                syncReadingAnchors();
                scheduleSyncThemeChrome();
                refreshShelf();
            },
            onMountWorldInfo: (stage, opts) => {
                void mountWorldInfoView(stage, {
                    ...opts,
                    onOpenBatchImport: () => openImporter(),
                    onOpenCharDetail: idx => detail.open(idx, { tab: 'chats' }),
                });
            },
            onUnmountWorldInfo: () => unmountWorldInfoView(),
        });

        mountChrome({
            onShelfHome: ({ closedWorkspace }) => {
                if (!closedWorkspace) resetToLibrary();
            },
            onOpenShelf: () => void openShelf(),
            onCharDetail: () => detail.openCurrent({ tab: 'chats' }),
        });

        mountImporter({
            onImported: () => {
                refreshShelf();
                void refreshWorldInfoView();
            },
        });

        initShelf({
            onSkinCycle: () => {
                applySkin({
                    syncNative: true,
                    onThemeReady: () => {
                        scheduleThemePalette();
                        syncReadingAnchors();
                    },
                });
                scheduleThemePalette();
                syncReadingAnchors();
            },
            onOpenWorldInfo: bookName => openWorkspace('worldinfo', { forceOpen: true, bookName }),
            onOpenBatchImport: opts => openImporter(opts),
            onOpenNativeChars: () => openWorkspace('rightNavHolder', { forceOpen: true }),
        });

        removeBootVeil();
        scheduleSyncThemeChrome({ refreshPalette: true });
        installBackNavigation();
        installWelcomeGuard();
        startPlayTracker();
        bindEvents(ctx);
        mountExtensionCard();
        waitForCharacters();
        // TauriTavern 会在 APP_READY 之后才延迟加载第三方扩展，此处直接补跑一次首页静默清场
        window.setTimeout(() => void ensureWelcomeStateOnHome(), 450);
        // 错峰静默检测一次新版本（不阻塞首屏加载，不轮询，发现新版本仅提示，由用户点击确认才更新）
        clearTimeout(state.updateCheckTimer);
        state.updateCheckTimer = window.setTimeout(() => void checkForUpdate(), 2400);

        log('已挂载 ·', BUILD_ID, '· 角色数', ctx?.characters?.length ?? 0);
    } catch (error) {
        console.error('[BetterTavern UI] 挂载失败:', error);
        try {
            destroyShelf();
        } catch {
            /* 忽略 */
        }
        try {
            unmountImporter();
        } catch {
            /* 忽略 */
        }
        try {
            unmountWorkspace();
        } catch {
            /* 忽略 */
        }
        try {
            unmountChrome();
        } catch {
            /* 忽略 */
        }
        removeStyles();
        removeBootVeil();
        uninstallBackNavigation();
        uninstallWelcomeGuard();
        document.documentElement.classList.remove('st-modern-root');
        document.body.classList.remove('st-modern', 'st-shelf-open', 'st-ws-open', 'st-modal-open', 'st-skin-popup');
        state.booted = false;
    }
}

function unmount() {
    clearTimeout(state.updateCheckTimer);
    state.updateCheckTimer = 0;
    stopPlayTracker();
    uninstallBackNavigation();
    uninstallWelcomeGuard();
    unbindEvents();
    unmountUpdater();
    unmountImporter();
    destroyShelf();
    unmountWorkspace();
    unmountChrome();
    document.documentElement.classList.remove('st-modern-root');
    document.body.classList.remove('st-modern', 'st-shelf-open', 'st-ws-open', 'st-read-compact', 'st-modal-open', 'st-skin-popup');
    removeBuiltinThemeStyles();
    resetThemePaletteCache();
    delete document.body.dataset.stThemeTone;
    document.querySelector('.st-modern-card')?.remove();
    removeStyles();
    state.booted = false;
    log('已卸载');
}

export async function activate() {
    await bootstrap();
}

export async function onEnable() {
    await bootstrap();
}

export async function onDisable() {
    unmount();
}

export async function onClean() {
    unmount();
}

const api = {
    version: BUILD_ID,
    ctx: getCtx,
    openShelf,
    closeShelf,
    openWorkspace,
    closeWorkspace,
    openImporter,
    syncReadingAnchors,
    checkForUpdate,
    openUpdateModal,
    async reloadStyles() {
        removeStyles();
        removeBuiltinThemeStyles();
        await injectStyles();
        applySkin({
            onThemeReady: () => {
                scheduleThemePalette();
                syncReadingAnchors();
                scheduleSyncThemeChrome();
            },
        });
        scheduleThemePalette();
        syncReadingAnchors();
        scheduleSyncThemeChrome();
        log('样式已重载');
    },
};

window.betterTavernUI = api;
window.stModernUI = api;

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => bootstrap(), { once: true });
} else {
    bootstrap();
}
