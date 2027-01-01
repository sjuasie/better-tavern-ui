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
    openBatchLoreModal,
    closeShelf,
    resetToLibrary,
    ensureWelcomeStateOnHome,
    isShelfOpen,
    isEnteringRead,
    handleShelfModalBack,
    handleShelfBack,
} from './shelf/shelf.js';
import { applyThemePalette, scheduleThemePalette, resetThemePaletteCache } from './themes/palette.js';
import { isTauriTavern } from './shelf/util.js';
import { isCharacterReplaceInProgress } from './shelf/char-update.js';
import { getPrefs, setPref, onPrefsChange, hydratePrefsFromSyncStore } from './shelf/prefs.js';
import { notifySyncStoreChanged } from './shelf/sync-store.js';
import { startPlayTracker, stopPlayTracker, scheduleSnapshotActiveChat } from './shelf/stats.js';
import { applyBenchDiversifyIfEnabled } from './shelf/bench-diversify.js';
import {
    mountChrome,
    unmountChrome,
    syncReadingAnchors,
    syncReadCharacterChip,
    syncRailHighlight,
    scheduleSyncThemeChrome,
    closeThirdPartyNativeDrawers,
    handleChromeBack,
    getRailQuickTools,
    triggerRailQuickTool,
} from './ui/chrome.js';
import {
    configureLazyStyles,
    beginLazyRuntime,
    endLazyRuntime,
    injectCoreStyles,
    removeAllStyles,
    reloadCoreAndActiveStyles,
    normalizeFastBlurRadius,
    syncFastBlurLazy,
    refreshFastBlurLazy,
    isFastBlurEnabledLazy,
    getFastBlurRadiusLazy,
    getBlurredWallpaperUrlLazy,
    blurImageLazy,
    mountImporterLazy,
    openImporterLazy,
    closeImporterLazy,
    isImporterOpenLazy,
    openExtensionsManagerLazy,
    handleExtensionsManagerBackLazy,
    openDetailLazy,
    openCurrentDetailLazy,
    configureWorkspaceLazy,
    openWorkspaceLazy,
    closeWorkspaceLazy,
    handleWorkspaceBackLazy,
    mountWorldInfoLazy,
    unmountWorldInfoLazy,
    refreshWorldInfoIfLoaded,
    handleExternalWorldInfoUpdatedIfLoaded,
    mountReaderToolsLazy,
    openReaderDrawerLazy,
    handleReaderToolsBackLazy,
    notifyReaderMarksChangedLazy,
    openOnboardingLazy,
    handleOnboardingBackLazy,
    scheduleIdlePrefetch,
} from './ui/lazy-loader.js';
import { mountReaderMarks, unmountReaderMarks, hydrateMountedMarkedMessages } from './ui/reader-marks.js';
import { applySkin, refreshSkinTokens, unmountSkin, syncSkinFx, getBootVeilBg, onSkinApplied } from './themes/engine.js';
import { syncQrAutoHide, unmountQrAutoHide } from './themes/qr-autohide.js';
import {
    migrateLegacyNativeThemeIfNeeded,
    refreshBuiltinNativeThemeIfOutdated,
    installNativeThemeChangeListener,
    uninstallNativeThemeChangeListener,
} from './themes/native-bridge.js';
import { registerSkin, unregisterSkin, getAllSkins, getSkinById } from './themes/registry.js';
import {
    getLocalManifest,
    checkForUpdate,
    openUpdateModal,
    handleUpdaterModalBack,
    unmountUpdater,
} from './ui/updater.js';
import {
    mountNotifications,
    unmountNotifications,
    openNotificationCenter,
    handleNotificationCenterBack,
} from './ui/notifications.js';
import { createBackNavController } from './ui/back-nav.js';

const VERSION = '1.0101.5';
const BUILD_ID = typeof __BTU_BUILD_TAG__ !== 'undefined' ? __BTU_BUILD_TAG__ : `${VERSION}+${Date.now().toString(36)}`;
const IS_DEV_BUILD = typeof __BTU_DEV__ !== 'undefined' ? __BTU_DEV__ : false;
const MODULE_URL = import.meta.url;
const DIST_MARKER_IDX = MODULE_URL.lastIndexOf('/dist/');
const IS_DIST_RUNTIME = DIST_MARKER_IDX >= 0;
const PLUGIN_ROOT_URL = new URL(IS_DIST_RUNTIME ? MODULE_URL.slice(0, DIST_MARKER_IDX + 1) : './', MODULE_URL);
const DIST_ROOT_URL = IS_DIST_RUNTIME ? new URL('dist/', PLUGIN_ROOT_URL) : PLUGIN_ROOT_URL;

configureLazyStyles({
    distRootUrl: DIST_ROOT_URL,
    buildId: BUILD_ID,
    isDist: IS_DIST_RUNTIME,
});

const state = {
    booted: false,
    bootVeilStyle: null,
    boundEvents: [],
    welcomeObserver: null,
    backNav: null,
    updateCheckTimer: 0,
    onboardingTimer: 0,
    skinSettleTimer: 0,
    unsubSkinApplied: null,
    unsubFastBlurPrefs: null,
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
    const bg = getBootVeilBg(getPrefs());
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

async function injectStyles({ forceBust = false } = {}) {
    await injectCoreStyles({ forceBust });
}

function removeStyles({ resetLazyCss = true } = {}) {
    removeBootVeil();
    removeAllStyles({ resetLazyCss });
}

/* ------------------------------------------------------------------ */
/* 移动端系统返回键（Android TauriTavern + iOS/浏览器 popstate）与第 0 页兜底 */
/* ------------------------------------------------------------------ */

function installBackNavigation() {
    state.backNav?.uninstall();
    state.backNav = createBackNavController({
        isBooted: () => state.booted,
        isTauriTavern,
        isShelfOpen,
        openShelf,
        handleChromeBack,
        handleReaderToolsBack: handleReaderToolsBackLazy,
        handleOnboardingBack: handleOnboardingBackLazy,
        handleUpdaterModalBack,
        handleNotificationCenterBack,
        isImporterOpen: isImporterOpenLazy,
        closeImporter: closeImporterLazy,
        handleExtensionsManagerBack: handleExtensionsManagerBackLazy,
        handleShelfModalBack,
        handleWorkspaceBack: handleWorkspaceBackLazy,
        closeThirdPartyNativeDrawers,
        handleShelfBack,
    });
    state.backNav.install();
}

function uninstallBackNavigation() {
    state.backNav?.uninstall();
    state.backNav = null;
}

/** 兜底防滞留原生第 0 页：若聊天被外部关闭导致 .welcomePanel 露出，立即无缝切回本插件书架 */
function redirectStrandedWelcomePage() {
    if (!state.booted || isShelfOpen() || isEnteringRead() || isCharacterReplaceInProgress()) return;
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
        syncReadCharacterChip();
        if (!isShelfOpen()) {
            scheduleSnapshotActiveChat();
            void mountReaderToolsLazy();
            window.setTimeout(redirectStrandedWelcomePage, 160);
        }
        refreshFastBlurLazy();
        scheduleRefresh();
    };
    if (et.CHAT_CHANGED) {
        es.on(et.CHAT_CHANGED, onChatChanged);
        state.boundEvents.push([es, et.CHAT_CHANGED, onChatChanged]);
    }

    const onAppReady = () => {
        hydratePrefsFromSyncStore();
        applyBenchDiversifyIfEnabled(getCtx());
        void applySkin();
        void migrateLegacyNativeThemeIfNeeded()
            .then(migrated => (migrated ? true : refreshBuiltinNativeThemeIfOutdated()))
            .then(updated => {
                if (updated) {
                    scheduleThemePalette();
                    syncReadingAnchors();
                }
            });
        scheduleSyncThemeChrome({ refreshPalette: true });
        scheduleRefresh();
        notifySyncStoreChanged();
        void refreshWorldInfoIfLoaded();
        // TauriTavern 会在 APP_READY 异步同步上下文绑定主题，延迟补刷一次确保书架色板与边栏涂装同步到最终主题
        window.setTimeout(() => {
            scheduleSyncThemeChrome({ refreshPalette: true });
            refreshFastBlurLazy();
        }, 220);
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
        void applySkin();
        refreshFastBlurLazy();
        scheduleRefresh();
        notifySyncStoreChanged();
        void refreshWorldInfoIfLoaded();
    };
    if (et.SETTINGS_UPDATED) {
        es.on(et.SETTINGS_UPDATED, onSettingsUpdated);
        state.boundEvents.push([es, et.SETTINGS_UPDATED, onSettingsUpdated]);
    }

    const onWorldInfoSettingsUpdated = () => {
        void refreshWorldInfoIfLoaded();
    };
    if (et.WORLDINFO_SETTINGS_UPDATED) {
        es.on(et.WORLDINFO_SETTINGS_UPDATED, onWorldInfoSettingsUpdated);
        state.boundEvents.push([es, et.WORLDINFO_SETTINGS_UPDATED, onWorldInfoSettingsUpdated]);
    }

    const onWorldInfoUpdated = (name, data) => {
        handleExternalWorldInfoUpdatedIfLoaded(name, data);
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
            <p class="st-modern-card-desc">现代角色卡书架与沉浸式阅读界面，内置世界书管理与批量导入。</p>
            <div class="st-modern-card-actions">
                <div class="menu_button st-modern-open">回到书架</div>
                <div class="menu_button st-modern-import">批量导入</div>
                <div class="menu_button st-modern-reload">重载样式</div>
            </div>`;

        card.querySelector('.st-modern-open')?.addEventListener('click', () => {
            closeWorkspaceLazy();
            void openShelf();
        });
        card.querySelector('.st-modern-import')?.addEventListener('click', () => void openImporterLazy());
        card.querySelector('.st-modern-reload')?.addEventListener('click', async () => {
            removeBootVeil();
            unmountSkin();
            await reloadCoreAndActiveStyles();
            await applySkin({ forceReloadCss: true, cacheBust: Date.now().toString(36) });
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
    beginLazyRuntime();

    if (window.self !== window.top) return;

    try {
        // 同步遮罩首帧，与首屏样式表并行拉取同步进行，消除样式加载期间原生第 0 页闪露
        mountBootVeil();
        await injectStyles();
        document.documentElement.classList.add('st-modern-root');
        document.body.classList.add('st-modern', 'st-shelf-open');
        hydratePrefsFromSyncStore();
        mountNotifications();
        const applyRuntimePrefs = prefs => {
            void syncFastBlurLazy({
                enabled: Boolean(prefs?.experimentalFastBlur),
                radius: prefs?.fastBlurStrength,
            });
            syncQrAutoHide(Boolean(prefs?.readQrAutoHide));
            const fxLvl = prefs?.fxLevel || 'dynamic';
            if (document.body && document.body.dataset.fxLevel !== fxLvl) {
                refreshSkinTokens(prefs?.skin);
            }
        };
        state.unsubFastBlurPrefs?.();
        state.unsubFastBlurPrefs = onPrefsChange(applyRuntimePrefs);
        applyRuntimePrefs(getPrefs());
        state.unsubSkinApplied?.();
        state.unsubSkinApplied = onSkinApplied(detail => {
            if (detail?.phase === 'ready') {
                applyThemePalette();
                syncReadingAnchors();
                scheduleSyncThemeChrome({ refreshPalette: true });
                refreshFastBlurLazy();
                if (detail.nativeSwitched || detail.skinId === 'theme') {
                    clearTimeout(state.skinSettleTimer);
                    state.skinSettleTimer = window.setTimeout(() => {
                        state.skinSettleTimer = 0;
                        applyThemePalette();
                        syncReadingAnchors();
                        scheduleSyncThemeChrome({ refreshPalette: true });
                        refreshFastBlurLazy();
                    }, 160);
                }
                return;
            }
            scheduleThemePalette();
            syncReadingAnchors();
            scheduleSyncThemeChrome();
            refreshFastBlurLazy();
        });
        installNativeThemeChangeListener({
            onExternalThemeChange: () => {
                void applySkin({ syncNative: false });
            },
        });
        await applySkin({ cacheBust: BUILD_ID });
        void migrateLegacyNativeThemeIfNeeded()
            .then(migrated => (migrated ? true : refreshBuiltinNativeThemeIfOutdated()))
            .then(updated => {
                if (updated) {
                    scheduleThemePalette();
                    syncReadingAnchors();
                }
            });
        applyThemePalette();

        const ctx = getCtx();

        configureWorkspaceLazy({
            onStateChange: modId => syncRailHighlight(modId),
            onMountWorldInfo: (stage, opts) => {
                void mountWorldInfoLazy(stage, {
                    ...opts,
                    onOpenBatchImport: () => void openImporterLazy(),
                    onBindEmbeddedWorlds: () =>
                        void openBatchLoreModal({
                            scope: 'all',
                            onDone: () => void refreshWorldInfoIfLoaded(),
                        }),
                    onOpenCharDetail: idx => void openDetailLazy(idx, { tab: 'chats' }),
                });
            },
            onUnmountWorldInfo: () => unmountWorldInfoLazy(),
            getQuickTools: () => getRailQuickTools(),
            triggerQuickTool: (source, key, label) => triggerRailQuickTool(source, key, label),
        });

        mountChrome({
            onShelfHome: ({ closedWorkspace }) => {
                if (!closedWorkspace) resetToLibrary();
            },
            onOpenShelf: () => void openShelf(),
            onCharDetail: () => void openCurrentDetailLazy({ tab: 'chats' }),
            onOpenReaderNotes: tab => void openReaderDrawerLazy(tab),
            onOpenExtensionsManager: opts => void openExtensionsManagerLazy(opts),
        });

        mountReaderMarks({
            onChange: () => notifyReaderMarksChangedLazy(),
        });

        mountImporterLazy({
            onImported: () => {
                refreshShelf();
                void refreshWorldInfoIfLoaded();
            },
        });

        initShelf({
            onSkinCycle: () => {
                void applySkin({ syncNative: true });
            },
            onOpenWorldInfo: bookName => void openWorkspaceLazy('worldinfo', { forceOpen: true, bookName }),
            onOpenBatchImport: opts => void openImporterLazy(opts),
            onOpenNativeChars: () => void openWorkspaceLazy('rightNavHolder', { forceOpen: true }),
        });

        syncSkinFx();
        removeBootVeil();
        scheduleSyncThemeChrome({ refreshPalette: true });
        installBackNavigation();
        installWelcomeGuard();
        startPlayTracker();
        bindEvents(ctx);
        mountExtensionCard();
        waitForCharacters();
        scheduleIdlePrefetch();
        void mountReaderToolsLazy().then(() => hydrateMountedMarkedMessages());
        // TauriTavern 会在 APP_READY 之后才延迟加载第三方扩展，此处直接补跑一次首页静默清场
        window.setTimeout(() => void ensureWelcomeStateOnHome(), 450);
        // 错峰静默检测一次新版本（不阻塞首屏加载，不轮询，发现新版本仅提示，由用户点击确认才更新）
        clearTimeout(state.updateCheckTimer);
        state.updateCheckTimer = window.setTimeout(() => void checkForUpdate(), 2400);

        clearTimeout(state.onboardingTimer);
        if (!getPrefs().onboardingDone) {
            state.onboardingTimer = window.setTimeout(() => {
                state.onboardingTimer = 0;
                if (state.booted && !getPrefs().onboardingDone) {
                    void openOnboardingLazy();
                }
            }, 900);
        }

        log('已挂载 ·', BUILD_ID, '· 角色数', ctx?.characters?.length ?? 0);
    } catch (error) {
        console.error('[BetterTavern UI] 挂载失败:', error);
        try {
            endLazyRuntime();
        } catch {
            /* 忽略 */
        }
        try {
            destroyShelf();
        } catch {
            /* 忽略 */
        }
        try {
            unmountReaderMarks();
        } catch {
            /* 忽略 */
        }
        try {
            unmountChrome();
        } catch {
            /* 忽略 */
        }
        try {
            unmountNotifications();
        } catch {
            /* 忽略 */
        }
        removeStyles();
        removeBootVeil();
        clearTimeout(state.skinSettleTimer);
        state.skinSettleTimer = 0;
        state.unsubFastBlurPrefs?.();
        state.unsubFastBlurPrefs = null;
        state.unsubSkinApplied?.();
        state.unsubSkinApplied = null;
        uninstallNativeThemeChangeListener();
        unmountQrAutoHide();
        unmountSkin();
        uninstallBackNavigation();
        uninstallWelcomeGuard();
        document.documentElement.classList.remove('st-modern-root');
        document.body.classList.remove('st-modern', 'st-shelf-open', 'st-shelf-exiting', 'st-ws-open', 'st-modal-open', 'st-skin-popup', 'st-vgrid-scrolling', 'st-qr-autohide');
        state.booted = false;
    }
}

function unmount() {
    clearTimeout(state.updateCheckTimer);
    state.updateCheckTimer = 0;
    clearTimeout(state.onboardingTimer);
    state.onboardingTimer = 0;
    clearTimeout(state.skinSettleTimer);
    state.skinSettleTimer = 0;
    stopPlayTracker();
    uninstallBackNavigation();
    uninstallWelcomeGuard();
    unbindEvents();
    unmountUpdater();
    unmountNotifications();
    destroyShelf();
    unmountReaderMarks();
    endLazyRuntime();
    unmountChrome();
    document.documentElement.classList.remove('st-modern-root');
    document.body.classList.remove('st-modern', 'st-shelf-open', 'st-shelf-exiting', 'st-ws-open', 'st-read-compact', 'st-modal-open', 'st-skin-popup', 'st-fast-blur', 'st-vgrid-scrolling', 'st-qr-autohide');
    state.unsubFastBlurPrefs?.();
    state.unsubFastBlurPrefs = null;
    state.unsubSkinApplied?.();
    state.unsubSkinApplied = null;
    uninstallNativeThemeChangeListener();
    unmountQrAutoHide();
    unmountSkin();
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
    isDevBuild: IS_DEV_BUILD,
    ctx: getCtx,
    openShelf,
    openBatchLoreModal,
    closeShelf,
    openWorkspace: openWorkspaceLazy,
    closeWorkspace: closeWorkspaceLazy,
    openImporter: openImporterLazy,
    openExtensionsManager: openExtensionsManagerLazy,
    openNotificationCenter,
    openReaderNotes: openReaderDrawerLazy,
    syncReadingAnchors,
    checkForUpdate,
    openUpdateModal,
    registerSkin,
    unregisterSkin,
    themes: {
        registerSkin,
        unregisterSkin,
        getAllSkins,
        getSkinById,
        applySkin,
    },
    blur: {
        isEnabled: isFastBlurEnabledLazy,
        getRadius: () => getFastBlurRadiusLazy(getPrefs().fastBlurStrength),
        setEnabled(enabled) {
            setPref('experimentalFastBlur', Boolean(enabled));
        },
        setRadius(radius) {
            setPref('fastBlurStrength', normalizeFastBlurRadius(radius));
        },
        refresh: refreshFastBlurLazy,
        getBlurredWallpaperUrl: getBlurredWallpaperUrlLazy,
        blurImage: blurImageLazy,
    },
    async reloadStyles() {
        removeBootVeil();
        unmountSkin();
        await reloadCoreAndActiveStyles();
        await applySkin({ forceReloadCss: true, cacheBust: Date.now().toString(36) });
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
