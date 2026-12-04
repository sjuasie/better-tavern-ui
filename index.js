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
} from './shelf/shelf.js';
import * as detail from './shelf/detail.js';
import { applyThemePalette } from './shelf/util.js';
import { startPlayTracker, stopPlayTracker, snapshotActiveChat } from './shelf/stats.js';
import { mountChrome, unmountChrome, syncReadingAnchors, syncRailHighlight } from './ui/chrome.js';
import { mountWorkspace, unmountWorkspace, openWorkspace, closeWorkspace } from './ui/workspace.js';
import { mountWorldInfoView, unmountWorldInfoView } from './ui/worldinfo.js';
import { mountImporter, unmountImporter, openImporter } from './ui/importer.js';
import { applySkin } from './ui/settings.js';

const VERSION = '0.1';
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
    boundEvents: [],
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
/* 样式注入                                                            */
/* ------------------------------------------------------------------ */

async function injectStyles() {
    const base = new URL('.', import.meta.url);
    const bust = `${VERSION}+${Date.now().toString(36)}`;

    for (const file of CSS_FILES) {
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.dataset.stModernUi = file;
        link.href = new URL(file, base).href + '?b=' + bust;

        await new Promise(resolve => {
            link.onload = resolve;
            link.onerror = () => {
                log('样式加载失败:', file);
                resolve();
            };
            document.head.appendChild(link);
        });

        state.links.push(link);
    }
}

function removeStyles() {
    for (const link of state.links) link.remove();
    state.links = [];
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
            snapshotActiveChat();
        }
        scheduleRefresh();
    };
    if (et.CHAT_CHANGED) {
        es.on(et.CHAT_CHANGED, onChatChanged);
        state.boundEvents.push([es, et.CHAT_CHANGED, onChatChanged]);
    }

    const onAppReady = () => {
        applyThemePalette();
        scheduleRefresh();
        // 若用户开启了“启动自动加载上次对话”，且此时停留在首页，自动退回欢迎首页清掉后台角色脚本
        window.setTimeout(() => void ensureWelcomeStateOnHome(), 400);
    };
    if (et.APP_READY) {
        es.on(et.APP_READY, onAppReady);
        state.boundEvents.push([es, et.APP_READY, onAppReady]);
    }

    const onStatsEvent = () => {
        if (!isShelfOpen()) snapshotActiveChat();
    };
    for (const key of STATS_EVENTS) {
        const name = et[key];
        if (!name) continue;
        es.on(name, onStatsEvent);
        state.boundEvents.push([es, name, onStatsEvent]);
    }

    const onSettingsUpdated = () => {
        applyThemePalette();
        syncReadingAnchors();
        scheduleRefresh();
    };
    if (et.SETTINGS_UPDATED) {
        es.on(et.SETTINGS_UPDATED, onSettingsUpdated);
        state.boundEvents.push([es, et.SETTINGS_UPDATED, onSettingsUpdated]);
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
        applyThemePalette();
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
            await injectStyles();
            applyThemePalette();
            syncReadingAnchors();
            log('样式已重载');
        });

        host.prepend(card);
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
        await injectStyles();
        document.body.classList.add('st-modern', 'st-shelf-open');
        applySkin();
        applyThemePalette();

        const ctx = getCtx();

        mountWorkspace({
            onStateChange: modId => syncRailHighlight(modId),
            onSkinChange: () => {
                applySkin();
                applyThemePalette();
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
            },
        });

        initShelf({
            onSkinCycle: () => {
                applySkin();
                applyThemePalette();
            },
            onOpenWorldInfo: bookName => openWorkspace('worldinfo', { forceOpen: true, bookName }),
            onOpenBatchImport: opts => openImporter(opts),
            onOpenNativeChars: () => openWorkspace('rightNavHolder', { forceOpen: true }),
        });

        startPlayTracker();
        bindEvents(ctx);
        mountExtensionCard();
        waitForCharacters();

        log('已挂载 ·', BUILD_ID, '· 角色数', ctx?.characters?.length ?? 0);
    } catch (error) {
        log('挂载失败:', error);
        document.body.classList.remove('st-modern', 'st-shelf-open', 'st-ws-open');
        state.booted = false;
    }
}

function unmount() {
    stopPlayTracker();
    unbindEvents();
    unmountImporter();
    destroyShelf();
    unmountWorkspace();
    unmountChrome();
    document.body.classList.remove('st-modern', 'st-shelf-open', 'st-ws-open', 'st-read-compact');
    delete document.body.dataset.shSkin;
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
    async reloadStyles() {
        removeStyles();
        await injectStyles();
        applyThemePalette();
        syncReadingAnchors();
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
