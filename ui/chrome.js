/**
 * 双层页面外壳（Chrome v0.1）
 *
 * 第一层 · 首页（body.st-shelf-open）：
 *   - 桌面端：最左侧主导航栏 #st-rail（顶部「角色卡」 + 酒馆功能模块 + 底部「设置」）
 *   - 手机端（<= 768px）：底部固定导航栏（左「角色卡」+ 中间横向滑动酒馆模块 + 右「设置」）
 *
 * 第二层 · 阅读页（次页，无 st-shelf-open）：
 *   - 桌面端宽屏：#st-read-left / #st-read-right 紧贴 #sheld 左上与右下外沿，颜色严格跟随自定义 CSS (--rd-*)
 *   - PC 窄屏与手机端（<= 768px 或两侧留白不足）：统一进入贴边同步收起模式（st-read-edge-mode）——
 *       * 左右两栏完全同步展开与收起，统一并入左侧耳标与左侧「收起」按钮控制：
 *         点左侧半透明耳标同步呼出左侧导航 + 右侧酒馆设置列；
 *         点左侧「收起」或轻触正文空白区同步隐藏两侧工具栏。
 *       * 贴边耳标静置 2.5s 后自动渐隐至低透明度，不干扰正文阅读；首次进入提供清晰引导条与柔和脉冲提示。
 */

import { BUILTIN_DRAWER_IDS, openWorkspace, closeWorkspace, getActiveWorkspaceModule, isWorkspaceOpen } from './workspace.js';
import { scheduleThemePalette, isTauriTavern } from '../shelf/util.js';
import { getPrefs, onPrefsChange } from '../shelf/prefs.js';
import {
    mountFloatingManager,
    unmountFloatingManager,
    refreshFloatingWidgets,
    setFloatingManagerEnabled,
} from './floats.js';

const MOB_HINT_KEY = 'better-tavern-ui:mob-read-hint:v2';
const LEGACY_MOB_HINT_KEY = 'st-modern-ui:mob-read-hint:v2';

let rail = null;
let railDrawers = null;
let railShelfBtn = null;
let railSettingsBtn = null;
let readLeft = null;
let readRight = null;
let readRightDrawers = null;
let readSettingsBtn = null;
let readHint = null;

let holderHomeParent = null;
let holderNextSibling = null;
let sheldResizeObserver = null;
let unsubPrefs = null;
let rafId = 0;

let edgeMode = false;
let edgeCollapsed = false; // 窄屏/手机端左右两栏唯一同步收起态
let justEnteredRead = false;
let lastAnchorSnap = { leftX: null, rightX: null, compact: null };
let idleFadeTimer = 0;
let hintAutoTimer = 0;

function log(...args) {
    console.log('%c[BetterTavern UI / Chrome]', 'color:#4f8cff', ...args);
}

async function openTauriSyncPanel() {
    const nativeBtn = document.getElementById('tauritavern_shortcut_sync');
    if (nativeBtn instanceof HTMLElement) {
        nativeBtn.click();
        return;
    }
    try {
        const [{ runOrPopup }, { openSyncPopup }] = await Promise.all([
            import('/scripts/tauri/setting/setting-panel/popup-utils.js'),
            import('/scripts/tauri/setting/setting-panel/sync-popup.js'),
        ]);
        runOrPopup(() => openSyncPopup());
    } catch (err) {
        log('打开 TauriTavern 同步面板失败:', err);
        globalThis.toastr?.error?.(`打开同步面板失败：${err?.message ?? err}`);
    }
}

function reloadTauriFrontend() {
    window.location.reload();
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

/* ------------------------------------------------------------------ */
/* PC 窄屏与手机端阅读页：左右两栏同步贴边折叠 + 静置渐隐 + 首次引导      */
/* ------------------------------------------------------------------ */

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
        hideReadHint(false);
        refreshFloatingWidgets();
        return;
    }

    document.body.classList.toggle('st-read-edge-collapsed', edgeCollapsed);
    readLeft.classList.toggle('is-collapsed', edgeCollapsed);
    readRight.classList.toggle('is-collapsed', edgeCollapsed);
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

function handleChatAreaTap(event) {
    if (!edgeMode || edgeCollapsed || document.body.classList.contains('st-shelf-open')) return;
    if (
        event.target.closest(
            '#st-read-left, #st-read-right, #st-workspace, #st-detail, #st-read-hint, .drawer-content.openDrawer, [data-btu-float-managed="1"]',
        )
    ) {
        return;
    }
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
        if (directChild && !BUILTIN_DRAWER_IDS.has(directChild.id) && isWorkspaceOpen()) {
            closeWorkspace();
        }
        return;
    }
    const drawer = toggle.closest('.drawer');
    if (!drawer?.id || !BUILTIN_DRAWER_IDS.has(drawer.id)) {
        // 第三方社区插件（原生抽屉或独立弹窗按钮）：不拦截事件、不托管进工作台，完整交由酒馆与插件自身处理
        if (isWorkspaceOpen()) closeWorkspace();
        const hasNativePanel = Boolean(drawer?.querySelector(':scope > .drawer-content'));
        if (!hasNativePanel && edgeMode && !document.body.classList.contains('st-shelf-open')) {
            setEdgeCollapsed(true);
        }
        return;
    }

    closeThirdPartyNativeDrawers();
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

export function syncReadingAnchors() {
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
        const gap = 12;
        const leftW = 54;
        const rightW = 42;

        const compact = vw <= 768 || rect.left < leftW + gap + 6 || vw - rect.right < rightW + gap + 6;
        const leftX = Math.max(8, Math.round(rect.left - leftW - gap));
        const rightX = Math.min(vw - rightW - 8, Math.round(rect.right + gap));

        const wasEdge = edgeMode;
        edgeMode = compact;
        const needCollapseInit = edgeMode && (!wasEdge || justEnteredRead);
        if (needCollapseInit) {
            edgeCollapsed = true;
        }
        const enteredRead = justEnteredRead;
        justEnteredRead = false;

        // 仅当横向锚点、紧凑模式或首次进入阅读页发生实际变更时才写样式，
        // 避免输入框增高 / 消息流增长触发 ResizeObserver 时无谓重绘与全树失效
        const geometryChanged =
            lastAnchorSnap.leftX !== leftX ||
            lastAnchorSnap.rightX !== rightX ||
            lastAnchorSnap.compact !== compact;
        if (!geometryChanged && !enteredRead && !needCollapseInit) return;

        lastAnchorSnap = { leftX, rightX, compact };
        document.body.classList.toggle('st-read-compact', compact);
        // 锚点坐标下沉写入 #st-read-left / #st-read-right 自身，避免污染 document.body 导致全 DOM 样式失效
        readLeft.style.setProperty('--st-read-left-x', `${leftX}px`);
        readRight.style.setProperty('--st-read-right-x', `${rightX}px`);

        applyEdgeCollapseState();
        if (!edgeMode || !edgeCollapsed) refreshFloatingWidgets();
        if (edgeMode) maybeShowMobileReadHint();
    });
}

function handleWindowResize() {
    syncReadingAnchors();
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

    /* 1. 首页导航栏（桌面左栏 / 手机底栏） */
    const showTtTools = isTauriTavern();
    const showTtSync = showTtTools && globalThis.__TAURITAVERN__?.iosPolicy?.sync?.lan !== false;
    const ttTailBtns = showTtTools
        ? `${
              showTtSync
                  ? `
            <button type="button" class="st-rail-item is-tt-act" data-act="tt-sync" title="同步面板（TauriTavern）" aria-label="同步面板">
                <i class="fa-solid fa-rotate"></i>
                <span class="st-rail-text">同步</span>
            </button>`
                  : ''
          }
            <button type="button" class="st-rail-item is-tt-act" data-act="tt-reload" title="刷新前端（TauriTavern）" aria-label="刷新前端">
                <i class="fa-solid fa-rotate-right"></i>
                <span class="st-rail-text">刷新</span>
            </button>`
        : '';

    rail = document.createElement('nav');
    rail.id = 'st-rail';
    if (showTtTools) rail.classList.add('is-tt');
    rail.setAttribute('aria-label', '主导航');
    rail.innerHTML = `
        <div class="st-rail-head">
            <button type="button" class="st-rail-item is-active" data-act="home-shelf" title="角色卡书架" aria-label="角色卡">
                <i class="fa-solid fa-book-open"></i>
                <span class="st-rail-text">角色卡</span>
            </button>
        </div>
        <div class="st-rail-sep" aria-hidden="true"></div>
        <div class="st-rail-drawers" aria-label="酒馆功能模块"></div>
        <div class="st-rail-tail${showTtTools ? ' is-tt' : ''}">
            ${ttTailBtns}
            <button type="button" class="st-rail-item" data-act="settings" title="界面设置" aria-label="界面设置">
                <i class="fa-solid fa-gear"></i>
                <span class="st-rail-text">设置</span>
            </button>
        </div>`;
    document.body.appendChild(rail);

    /* 2. 阅读页左上紧贴工具条（窄屏/手机端统一主控耳标 + 同步收起按钮） */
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

    /* 3. 阅读页右下紧贴工具列（窄屏/手机端与左侧栏完全同步展开与隐藏） */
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
        <span>点左侧边缘半透明耳标可同步展开导航与右侧设置，点「收起」或正文空白处同步隐藏</span>
        <button type="button" class="st-read-hint-ok" data-act="dismiss-hint">知道了</button>`;
    document.body.appendChild(readHint);

    railDrawers = rail.querySelector('.st-rail-drawers');
    railShelfBtn = rail.querySelector('[data-act="home-shelf"]');
    railSettingsBtn = rail.querySelector('[data-act="settings"]');
    readRightDrawers = readRight.querySelector('.st-rr-drawers');
    readSettingsBtn = readRight.querySelector('[data-act="settings"]');

    /* 捕获阶段拦截酒馆原顶栏抽屉点击，转交统一现代工作台 */
    railDrawers.addEventListener('click', interceptDrawerClick, true);
    readRightDrawers.addEventListener('click', interceptDrawerClick, true);

    railShelfBtn.addEventListener('click', () => {
        const hadWs = !!getActiveWorkspaceModule();
        closeThirdPartyNativeDrawers();
        closeWorkspace();
        onShelfHome?.({ closedWorkspace: hadWs });
    });

    railSettingsBtn.addEventListener('click', () => {
        closeThirdPartyNativeDrawers();
        openWorkspace('st-ui-settings');
    });
    rail.querySelector('[data-act="tt-sync"]')?.addEventListener('click', () => void openTauriSyncPanel());
    rail.querySelector('[data-act="tt-reload"]')?.addEventListener('click', () => reloadTauriFrontend());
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
    document.addEventListener('click', handleManagedFloatClick, true);

    mountFloatingManager({
        enabled: getPrefs().manageFloatingWidgets !== false,
        getReadLeft: () => readLeft,
        isEdgeMode: () => edgeMode,
    });
    unsubPrefs = onPrefsChange(p => {
        setFloatingManagerEnabled(p.manageFloatingWidgets !== false);
    });

    const holder = document.getElementById('top-settings-holder');
    if (holder) {
        holderHomeParent = holder.parentElement;
        holderNextSibling = holder.nextSibling;
        railDrawers.append(holder);
    } else {
        log('未找到 #top-settings-holder');
    }

    const sheld = document.getElementById('sheld');
    if (sheld && typeof ResizeObserver === 'function') {
        sheldResizeObserver = new ResizeObserver(() => syncReadingAnchors());
        sheldResizeObserver.observe(sheld);
    }
    window.addEventListener('resize', handleWindowResize, { passive: true });
}

export function setChromeMode(mode) {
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
        lastAnchorSnap = { leftX: null, rightX: null, compact: null };
        syncReadingAnchors();
        refreshFloatingWidgets();
    } else {
        justEnteredRead = false;
        hideReadHint(false);
    }
}

export function unmountChrome() {
    sheldResizeObserver?.disconnect();
    sheldResizeObserver = null;
    window.removeEventListener('resize', handleWindowResize);
    document.removeEventListener('pointerdown', handleChatAreaTap);
    document.removeEventListener('click', handleManagedFloatClick, true);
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
    readLeft?.remove();
    readRight?.remove();
    readHint?.remove();

    rail = null;
    railDrawers = null;
    railShelfBtn = null;
    railSettingsBtn = null;
    readLeft = null;
    readRight = null;
    readRightDrawers = null;
    readSettingsBtn = null;
    readHint = null;
    document.body.classList.remove('st-read-compact', 'st-read-edge-mode', 'st-read-edge-collapsed');
}
