/**
 * 统一现代设置工作台（Workspace v3.0 · 整页纵向铺开 + 锚点滚动联动）
 *
 * 核心设计：
 *   1. 彻底取消破坏性的「切分隐藏二级/三级子块」（移除 .st-ws-l3 / .st-ws-mob-subbar / isolateChildPath），
 *      杜绝动态条件控件（如流式传输、请求思维链、推理强度等）因残留隐藏类而偶发消失。
 *   2. 主模块下所有设置分组一次性纵向铺开在同一滚动容器（.st-ws-stage）中，PC 左侧目录栏与手机端
 *      「☰」滑出目录抽屉均作为页面锚点目录（点击平滑定位 + 滚动自动 ScrollSpy 高亮 + 搜索过滤）。
 *   3. 所有可见顶层 .inline-drawer 默认全部展开，完整保留酒馆原生折叠按钮并持久化记忆用户的手动折叠状态；
 *      扫描时严格使用 getClientRects().length === 0 过滤隐藏祖先中的非激活页签（兼容契约 #5）。
 *   4. 所有常规设置表单与原生角色页统一限制内容最大宽度（920px），世界书双层工作室与 TT 助手保持宽屏自适应。
 */

import { esc, getCtx, isTauriTavern, syncPopupSkinState } from '../shelf/util.js';
import { getPrefs, setPref, onPrefsChange } from '../shelf/prefs.js';
import { renderSettingsPage } from './settings.js';
import { syncNativeWorldInfoSelectUI, handleWorldInfoBack } from './worldinfo.js';

const WS_ID = 'st-workspace';
const COLLAPSE_STORAGE_KEY = 'better-tavern-ui:ws-drawer-collapsed:v1';

export const BUILTIN_DRAWER_IDS = new Set([
    'ai-config-button',
    'sys-settings-button',
    'advanced-formatting-button',
    'WI-SP-button',
    'user-settings-button',
    'backgrounds-button',
    'extensions-settings-button',
    'persona-management-button',
    'rightNavHolder',
]);

const PANEL_META = {
    worldinfo: { title: '世界书', icon: 'fa-solid fa-book-atlas', mode: 'custom-wi' },
    'ai-config-button': { title: 'AI 响应配置', icon: 'fa-solid fa-sliders', mode: 'ai-config' },
    'sys-settings-button': { title: 'API 连接', icon: 'fa-solid fa-plug', mode: 'generic' },
    'advanced-formatting-button': { title: 'AI 回复格式化', icon: 'fa-solid fa-font', mode: 'formatting' },
    'user-settings-button': { title: '用户设置', icon: 'fa-solid fa-user-cog', mode: 'user-settings' },
    'backgrounds-button': { title: '背景图片', icon: 'fa-solid fa-panorama', mode: 'flat' },
    'extensions-settings-button': { title: '扩展程序', icon: 'fa-solid fa-cubes', mode: 'extensions' },
    'persona-management-button': { title: '用户设定', icon: 'fa-solid fa-face-smile', mode: 'generic' },
    rightNavHolder: { title: '原生角色管理', icon: 'fa-solid fa-address-card', mode: 'flat' },
    'st-ui-settings': { title: '界面设置', icon: 'fa-solid fa-gear', mode: 'custom-settings' },
};

const ALL_CLEANUP_CLASSES = [
    'st-ws-hosted',
    'st-ws-mode-ext',
    'st-ws-mode-user-settings',
    'st-ws-mode-formatting',
    'st-ws-mode-ai-config',
    'st-ws-mode-flat',
    'st-ws-mode-tt-assistant',
    'st-ws-sec-block',
    'st-ws-stack-cols',
    'st-ws-anchor-flash',
    'st-ws-paged-hidden',
];

let tauriDrawersMod = null;
let tauriDrawersLoading = null;
let collapsedDrawerMap = null;

/* ------------------------------------------------------------------ */
/* 折叠状态持久化记忆（默认全部展开，仅持久化用户主动折叠的抽屉）         */
/* ------------------------------------------------------------------ */

function loadCollapsedDrawerMap() {
    if (collapsedDrawerMap) return collapsedDrawerMap;
    try {
        const raw = localStorage.getItem(COLLAPSE_STORAGE_KEY);
        const parsed = raw ? JSON.parse(raw) : null;
        collapsedDrawerMap = parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
    } catch {
        collapsedDrawerMap = {};
    }
    return collapsedDrawerMap;
}

function saveCollapsedDrawerMap() {
    if (!collapsedDrawerMap) return;
    try {
        localStorage.setItem(COLLAPSE_STORAGE_KEY, JSON.stringify(collapsedDrawerMap));
    } catch {
        /* 忽略 */
    }
}

function getDrawerMemoryKey(moduleId, drawerEl, fallbackIndex = 0) {
    const selfId = drawerEl.id || '';
    const parentId =
        drawerEl.parentElement &&
        drawerEl.parentElement.id &&
        drawerEl.parentElement.id !== 'extensions_settings' &&
        drawerEl.parentElement.id !== 'extensions_settings2'
            ? drawerEl.parentElement.id
            : '';
    const title = extractCleanTitle(drawerEl, `drawer-${fallbackIndex}`);
    return `${moduleId || 'ws'}::${selfId || parentId || title}`;
}

function getInlineDrawerParts(drawerEl) {
    if (!(drawerEl instanceof HTMLElement)) return null;
    const content = drawerEl.querySelector(':scope > .inline-drawer-content');
    const toggle = [...drawerEl.querySelectorAll('.inline-drawer-toggle')].find(
        el => el.closest('.inline-drawer') === drawerEl,
    );
    const icon = toggle?.matches('.inline-drawer-icon') ? toggle : toggle?.querySelector('.inline-drawer-icon');
    return { content, toggle, icon };
}

function isInlineDrawerCurrentlyOpen(drawerEl) {
    if (!(drawerEl instanceof HTMLElement)) return false;
    if (typeof tauriDrawersMod?.isInlineDrawerOpen === 'function') {
        try {
            return Boolean(tauriDrawersMod.isInlineDrawerOpen(drawerEl));
        } catch {
            /* 回退 */
        }
    }
    const parts = getInlineDrawerParts(drawerEl);
    if (!parts) return false;
    if (parts.icon?.classList.contains('up')) return true;
    if (parts.icon?.classList.contains('down')) return false;
    if (parts.content instanceof HTMLElement) {
        return getComputedStyle(parts.content).display !== 'none';
    }
    return false;
}

function setInlineDrawerOpenState(drawerEl, open) {
    if (!(drawerEl instanceof HTMLElement)) return;
    const targetOpen = Boolean(open);
    if (typeof tauriDrawersMod?.setInlineDrawerOpen === 'function') {
        try {
            if (Boolean(tauriDrawersMod.isInlineDrawerOpen?.(drawerEl)) !== targetOpen) {
                tauriDrawersMod.setInlineDrawerOpen(drawerEl, targetOpen);
            }
            return;
        } catch {
            /* 回退到标准酒馆 DOM 同步 */
        }
    }
    const parts = getInlineDrawerParts(drawerEl);
    if (!parts) return;
    if (parts.icon instanceof HTMLElement) {
        parts.icon.classList.toggle('up', targetOpen);
        parts.icon.classList.toggle('down', !targetOpen);
        if (
            parts.icon.classList.contains('fa-circle-chevron-down') ||
            parts.icon.classList.contains('fa-circle-chevron-up')
        ) {
            parts.icon.classList.toggle('fa-circle-chevron-up', targetOpen);
            parts.icon.classList.toggle('fa-circle-chevron-down', !targetOpen);
        }
    }
    if (parts.content instanceof HTMLElement) {
        parts.content.style.display = targetOpen ? 'block' : 'none';
    }
}

/* ------------------------------------------------------------------ */
/* TauriTavern 兼容 & 全屏安全区检测                                    */
/* ------------------------------------------------------------------ */

function isMobileFullscreen() {
    try {
        const bridge = window.TauriTavernAndroidSystemUiBridge;
        if (typeof bridge?.isImmersiveFullscreenEnabled === 'function') {
            return Boolean(bridge.isImmersiveFullscreenEnabled());
        }
    } catch {
        /* 忽略 */
    }
    if (document.fullscreenElement || document.webkitFullscreenElement) return true;
    if (window.matchMedia?.('(display-mode: fullscreen)')?.matches) return true;
    if (isTauriTavern() && getCtx()?.powerUserSettings?.mobile_immersive_fullscreen) return true;
    return false;
}

function syncMobileFullscreenState() {
    document.body.classList.toggle('st-mob-fullscreen', isMobileFullscreen());
}

function preloadTauriDrawers() {
    if (!isTauriTavern() || tauriDrawersMod || tauriDrawersLoading) return;
    tauriDrawersLoading = import('/scripts/drawers.js')
        .then(mod => {
            tauriDrawersMod = mod;
        })
        .catch(() => {
            /* 非 TauriTavern 或模块不可用时静默回退 */
        });
}

function syncTauriPanelRuntime(panel, visible) {
    const mgr = globalThis.__TAURITAVERN_PANEL_RUNTIME__;
    const slotId = panel?.dataset?.ttRuntimeSlotId;
    // 兼容契约 #7：仅在节点仍挂载于文档树（isConnected === true）时调 reconcile()
    if (!mgr || !slotId || !panel?.isConnected) return;
    try {
        mgr.setVisible?.(slotId, Boolean(visible));
        if (visible) mgr.reconcile?.();
    } catch {
        /* 忽略未注册或已销毁的 slot */
    }
}

function setNativePanelOpen(panel, open) {
    if (!panel) return;
    if (typeof tauriDrawersMod?.setTopLevelDrawerOpen === 'function') {
        try {
            tauriDrawersMod.setTopLevelDrawerOpen(panel, Boolean(open));
            return;
        } catch {
            /* 回退到直接 classList 切换 */
        }
    }
    panel.classList.toggle('openDrawer', Boolean(open));
    panel.classList.toggle('closedDrawer', !open);
    if (open && panel.style.display === 'none') panel.style.removeProperty('display');
}

/* ------------------------------------------------------------------ */
/* 工作台状态                                                          */
/* ------------------------------------------------------------------ */

const state = {
    mounted: false,
    root: null,
    els: null,
    activeModule: null,
    hosted: null, // { drawerId, node, origParent, origNextSibling, iconEl, wasPinned, mode }
    subItems: [], // 纵向锚点列表 { id, label, kind, el }
    activeSubId: null,
    subQuery: '',
    scrollSpyRaf: 0,
    scrollSpyLockUntil: 0,
    refreshAnchorsTimer: 0,
    onStateChange: null,
    onMountWorldInfo: null,
    onUnmountWorldInfo: null,
    onSkinChange: null,
};

function getModuleInfo(moduleId) {
    if (PANEL_META[moduleId]) return PANEL_META[moduleId];
    const drawer = document.getElementById(moduleId);
    const icon = drawer?.querySelector(':scope > .drawer-toggle .drawer-icon');
    const title =
        icon?.getAttribute('title') ||
        drawer?.querySelector(':scope > .drawer-toggle')?.getAttribute('title') ||
        moduleId;
    const iconClass = [...(icon?.classList ?? [])].filter(c => c.startsWith('fa-')).join(' ') || 'fa-solid fa-puzzle-piece';
    return { title, icon: iconClass, mode: 'generic' };
}

function getAllRailModules() {
    const holder = document.getElementById('top-settings-holder');
    const list = [];
    if (holder) {
        for (const drawer of holder.querySelectorAll(':scope > .drawer')) {
            const id = drawer.id;
            if (!id || !BUILTIN_DRAWER_IDS.has(id)) continue;
            if (id === 'WI-SP-button') {
                list.push({ id: 'worldinfo', ...PANEL_META.worldinfo });
            } else {
                list.push({ id, ...getModuleInfo(id) });
            }
        }
    }
    list.push({ id: 'st-ui-settings', ...PANEL_META['st-ui-settings'] });
    return list;
}

/* ------------------------------------------------------------------ */
/* 通用辅助：DOM 清理 / 标题抽取 / 忽略隐藏与模板节点                    */
/* ------------------------------------------------------------------ */

function clearAllClasses(panel) {
    if (!panel) return;
    panel.classList.remove(...ALL_CLEANUP_CLASSES);
    delete panel.dataset.btuSecTitle;
    const selector = ALL_CLEANUP_CLASSES.map(c => `.${c}`).join(',');
    for (const el of panel.querySelectorAll(selector)) {
        el.classList.remove(...ALL_CLEANUP_CLASSES);
    }
    for (const el of panel.querySelectorAll('[data-btu-drawer-key]')) {
        delete el.dataset.btuDrawerKey;
    }
    for (const el of panel.querySelectorAll('[data-btu-sec-title]')) {
        delete el.dataset.btuSecTitle;
    }
}

function getLayoutMode() {
    return getPrefs().wsLayoutMode === 'paged' ? 'paged' : 'scroll';
}

function clearPagedView() {
    const stage = state.els?.stage;
    if (!stage) return;
    stage.classList.remove('is-paged-mode');
    for (const el of stage.querySelectorAll('.st-ws-paged-hidden')) {
        el.classList.remove('st-ws-paged-hidden');
    }
}

function hideSiblingsAlongPath(root, target) {
    let cur = target;
    while (cur && cur !== root && cur.parentElement) {
        const parent = cur.parentElement;
        for (const sib of [...parent.children]) {
            if (sib !== cur && sib instanceof HTMLElement) {
                sib.classList.add('st-ws-paged-hidden');
            }
        }
        cur = parent;
    }
}

function applyPagedView(subId = state.activeSubId) {
    const stage = state.els?.stage;
    if (!stage) return;
    clearPagedView();

    const paged = getLayoutMode() === 'paged' && state.subItems.length > 1;
    if (!paged) return;

    const activeSub = state.subItems.find(x => x.id === subId) || state.subItems[0];
    if (!activeSub) return;

    // 1. 插件自定义「界面设置」页
    if (state.activeModule === 'st-ui-settings') {
        stage.classList.add('is-paged-mode');
        for (const card of stage.querySelectorAll('.st-set-card')) {
            if (card !== activeSub.el) card.classList.add('st-ws-paged-hidden');
        }
        return;
    }

    const panel = state.hosted?.node;
    if (!panel || panel.classList.contains('st-ws-mode-tt-assistant')) return;
    stage.classList.add('is-paged-mode');

    const mode = state.hosted.mode;

    // 2. 用户设置：按 4 个独立顶层块切换（子抽屉定位到其所属大块并展开）
    if (mode === 'user-settings') {
        const contentWrap = panel.querySelector('#user-settings-block-content');
        const cols = [
            panel.querySelector('#UI-Theme-Block'),
            panel.querySelector('#UI-Customization'),
            panel.querySelector('#power-user-options-block'),
        ].filter(Boolean);
        const topEls = [...panel.children].filter(c => c instanceof HTMLElement && c !== contentWrap);

        if (activeSub.id === 'us-top') {
            if (contentWrap) contentWrap.classList.add('st-ws-paged-hidden');
        } else {
            for (const el of topEls) el.classList.add('st-ws-paged-hidden');
            const targetCol =
                cols.find(col => col === activeSub.el || col.contains(activeSub.el)) || cols[0];
            for (const col of cols) {
                if (col !== targetCol) col.classList.add('st-ws-paged-hidden');
            }
            if (activeSub.el?.classList?.contains('inline-drawer')) {
                setInlineDrawerOpenState(activeSub.el, true);
            }
        }
        return;
    }

    // 3. 高级格式化：按 3 个独立列切换
    if (mode === 'formatting') {
        const cols = [
            panel.querySelector('#ContextSettings'),
            panel.querySelector('#InstructSettingsColumn'),
            panel.querySelector('#SystemPromptColumn'),
        ].filter(Boolean);
        if (activeSub.kind !== 'tt-assistant') {
            for (const col of cols) {
                if (col !== activeSub.el) col.classList.add('st-ws-paged-hidden');
            }
        }
        return;
    }

    // 4. 扩展程序：总览与单扩展清晰切页，不破坏扩展内部任何 DOM
    if (mode === 'extensions') {
        const col1 = panel.querySelector('#extensions_settings');
        const col2 = panel.querySelector('#extensions_settings2');
        const colsWrap =
            col1?.parentElement && col1.parentElement !== panel ? col1.parentElement : null;
        const topEls = [...panel.children].filter(
            c => c instanceof HTMLElement && c !== colsWrap && c !== col1 && c !== col2,
        );

        if (activeSub.id === '__top__') {
            if (colsWrap) colsWrap.classList.add('st-ws-paged-hidden');
            else {
                col1?.classList.add('st-ws-paged-hidden');
                col2?.classList.add('st-ws-paged-hidden');
            }
        } else if (activeSub.el instanceof HTMLElement && panel.contains(activeSub.el)) {
            for (const el of topEls) el.classList.add('st-ws-paged-hidden');
            hideSiblingsAlongPath(panel, activeSub.el);
            const drawer = activeSub.el.classList.contains('inline-drawer')
                ? activeSub.el
                : activeSub.el.querySelector(':scope > .inline-drawer');
            if (drawer instanceof HTMLElement) setInlineDrawerOpenState(drawer, true);
        }
        return;
    }

    // 5. AI 响应配置 & 通用抽屉面板：核心采样区完全完整保留，只切顶层抽屉与提示词区（绝不误藏内部条件控件）
    if (activeSub.id === '__top__' || activeSub.kind === 'anchor-top') {
        for (const item of state.subItems) {
            if (item.id === activeSub.id || !item.el || item.el === panel) continue;
            item.el.classList.add('st-ws-paged-hidden');
        }
    } else if (activeSub.el instanceof HTMLElement && panel.contains(activeSub.el)) {
        hideSiblingsAlongPath(panel, activeSub.el);
        if (activeSub.el.classList.contains('inline-drawer')) {
            setInlineDrawerOpenState(activeSub.el, true);
        }
    }
}

function syncLayoutModeButton() {
    const btn = state.els?.layoutToggle;
    if (!btn) return;
    const show = state.subItems.length > 1 && state.activeModule !== 'worldinfo';
    btn.hidden = !show;
    if (!show) return;
    const paged = getLayoutMode() === 'paged';
    btn.classList.toggle('is-active', paged);
    btn.title = paged
        ? '当前为每页一组模式，点击切回全量平铺滚动'
        : '当前为全量平铺滚动模式，点击切换为每页一组';
    btn.innerHTML = paged
        ? '<i class="fa-solid fa-bars-staggered"></i><span>平铺</span>'
        : '<i class="fa-regular fa-clone"></i><span>分页</span>';
}

function isIgnorableNode(el) {
    if (!(el instanceof HTMLElement)) return true;
    const tag = el.tagName.toUpperCase();
    if (['TEMPLATE', 'SCRIPT', 'STYLE', 'LINK', 'META', 'BR', 'HR'].includes(tag)) return true;
    if (el.hidden || /_template$/i.test(el.id || '')) return true;
    if (el.style.display === 'none') return true;
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden') return true;
    if (el.children.length === 0 && el.textContent.trim().length === 0) return true;
    return false;
}

function extractCleanTitle(el, fallback = '未命名分组') {
    const candidates = [
        el.querySelector(':scope > .inline-drawer-toggle b'),
        el.querySelector(':scope > .inline-drawer-toggle strong'),
        el.querySelector(':scope > .inline-drawer-toggle span:not(.inline-drawer-icon)'),
        el.querySelector(':scope > .inline-drawer-toggle'),
        el.querySelector('.inline-drawer-toggle b'),
        el.querySelector('.inline-drawer-toggle strong'),
        el.querySelector('.inline-drawer-toggle span:not(.inline-drawer-icon)'),
        el.querySelector('.inline-drawer-toggle'),
        el.querySelector('.st-set-card-h'),
        el.querySelector('.st-modern-card-title'),
        el.querySelector('h3, h4'),
    ];
    for (const c of candidates) {
        if (!c) continue;
        const txt = String(c.textContent ?? '')
            .replace(/\s+/g, ' ')
            .trim();
        if (txt) return txt.slice(0, 34);
    }
    return fallback;
}

function releaseHostedPanel() {
    clearTimeout(state.refreshAnchorsTimer);
    state.refreshAnchorsTimer = 0;
    if (state.scrollSpyRaf) {
        cancelAnimationFrame(state.scrollSpyRaf);
        state.scrollSpyRaf = 0;
    }

    if (state.activeModule === 'worldinfo') {
        state.onUnmountWorldInfo?.();
    }

    if (state.hosted) {
        const { node, origParent, origNextSibling, iconEl, wasPinned } = state.hosted;
        clearAllClasses(node);
        if (!wasPinned) node.classList.remove('pinnedOpen');
        if (origParent) {
            if (origNextSibling && origNextSibling.parentElement === origParent) {
                origParent.insertBefore(node, origNextSibling);
            } else {
                origParent.appendChild(node);
            }
        }
        setNativePanelOpen(node, false);
        syncTauriPanelRuntime(node, false);
        if (iconEl) {
            iconEl.classList.remove('openIcon');
            iconEl.classList.add('closedIcon');
        }
        state.hosted = null;
    }

    if (state.els) {
        state.els.stage.innerHTML = '';
        state.els.stage.classList.remove('is-worldinfo', 'is-custom', 'is-tt-assistant');
    }
    state.subItems = [];
    state.activeSubId = null;
    state.subQuery = '';
}

/* ------------------------------------------------------------------ */
/* 顶层可见 .inline-drawer 自动展开 + 持久化折叠记忆                     */
/* ------------------------------------------------------------------ */

function collectTopLevelVisibleDrawers(panel) {
    if (!(panel instanceof HTMLElement)) return [];
    const scopeVisible = panel.getClientRects().length > 0;
    return [...panel.querySelectorAll('.inline-drawer')].filter(d => {
        if (isIgnorableNode(d)) return false;
        // 兼容契约 #5：严禁用 getComputedStyle 替代 getClientRects()，确保排除隐藏祖先（如多页签扩展的非激活标签页）
        if (scopeVisible && d.getClientRects().length === 0) return false;
        const anc = d.parentElement?.closest('.inline-drawer');
        if (anc && panel.contains(anc)) return false;
        return Boolean(d.querySelector(':scope > .inline-drawer-toggle')?.textContent?.trim());
    });
}

function applyDrawerExpandMemory(panel, moduleId) {
    const drawers = collectTopLevelVisibleDrawers(panel);
    const map = loadCollapsedDrawerMap();
    drawers.forEach((d, idx) => {
        const key = getDrawerMemoryKey(moduleId, d, idx);
        d.dataset.btuDrawerKey = key;
        const shouldCollapse = map[key] === true;
        setInlineDrawerOpenState(d, !shouldCollapse);
    });
}

/* ------------------------------------------------------------------ */
/* 锚点目录构建器（严格按页面从上到下 DOM 顺序，绝不隐藏任何兄弟控件）    */
/* ------------------------------------------------------------------ */

function buildUserSettingsAnchors(panel) {
    const items = [];
    const col1 = panel.querySelector('#UI-Theme-Block');
    const col2 = panel.querySelector('#UI-Customization');
    const col3 = panel.querySelector('#power-user-options-block');
    const contentWrap = panel.querySelector('#user-settings-block-content');
    const topEls = [...panel.children].filter(c => c instanceof HTMLElement && c !== contentWrap && !isIgnorableNode(c));
    const scopeVisible = panel.getClientRects().length > 0;

    if (topEls.length > 0) {
        const hasTauriSettings = Boolean(panel.querySelector('#tauritavern_settings_button'));
        items.push({
            id: 'us-top',
            label: hasTauriSettings ? 'TauriTavern 设置与语言' : '语言、账号与搜索',
            kind: 'anchor-top',
            el: topEls[0],
        });
    }
    if (col1) {
        col1.classList.add('st-ws-sec-block');
        col1.dataset.btuSecTitle = 'UI 主题与外观';
        items.push({ id: 'us-theme', label: 'UI 主题与外观', kind: 'anchor', el: col1 });
        for (const [i, d] of [...col1.querySelectorAll('.inline-drawer')].entries()) {
            if (isIgnorableNode(d) || (scopeVisible && d.getClientRects().length === 0)) continue;
            const anc = d.parentElement?.closest('.inline-drawer');
            if (anc && col1.contains(anc)) continue;
            items.push({ id: `us-c1-d${i}`, label: extractCleanTitle(d, `主题色项 ${i + 1}`), kind: 'anchor-sub', el: d });
        }
    }
    if (col2) {
        col2.classList.add('st-ws-sec-block');
        col2.dataset.btuSecTitle = '角色处理与杂项';
        items.push({ id: 'us-char', label: '角色处理与杂项', kind: 'anchor', el: col2 });
    }
    if (col3) {
        col3.classList.add('st-ws-sec-block');
        col3.dataset.btuSecTitle = '聊天与消息处理';
        items.push({ id: 'us-chat', label: '聊天与消息处理', kind: 'anchor', el: col3 });
        for (const [i, d] of [...col3.querySelectorAll('.inline-drawer')].entries()) {
            if (isIgnorableNode(d) || (scopeVisible && d.getClientRects().length === 0)) continue;
            const anc = d.parentElement?.closest('.inline-drawer');
            if (anc && col3.contains(anc)) continue;
            items.push({ id: `us-c3-d${i}`, label: extractCleanTitle(d, `自动规则 ${i + 1}`), kind: 'anchor-sub', el: d });
        }
    }
    return items;
}

function buildFormattingAnchors(panel) {
    const items = [];
    const ttAssistant = panel.querySelector(':scope > #tt-assistant');
    if (ttAssistant) {
        items.push({ id: 'af-tt-assistant', label: '应用助手 (TauriTavern)', kind: 'tt-assistant', el: ttAssistant });
    }
    const ctxCol = panel.querySelector('#ContextSettings');
    const instCol = panel.querySelector('#InstructSettingsColumn');
    const sysCol = panel.querySelector('#SystemPromptColumn');

    if (ctxCol) {
        ctxCol.parentElement?.classList.add('st-ws-stack-cols');
        ctxCol.classList.add('st-ws-sec-block');
        ctxCol.dataset.btuSecTitle = '上下文模板 (Context)';
        items.push({ id: 'af-ctx', label: '上下文模板 (Context)', kind: 'anchor', el: ctxCol });
    }
    if (instCol) {
        instCol.classList.add('st-ws-sec-block');
        instCol.dataset.btuSecTitle = '指令模式 (Instruct)';
        items.push({ id: 'af-inst', label: '指令模式 (Instruct)', kind: 'anchor', el: instCol });
    }
    if (sysCol) {
        sysCol.classList.add('st-ws-sec-block');
        sysCol.dataset.btuSecTitle = '系统提示词与停止词';
        items.push({ id: 'af-sys', label: '系统提示词与停止词', kind: 'anchor', el: sysCol });
    }
    return items;
}

function buildAiConfigAnchors(panel) {
    const items = [{ id: '__top__', label: '预设与核心采样', kind: 'anchor-top', el: panel }];
    const drawers = collectTopLevelVisibleDrawers(panel);
    drawers.forEach((d, i) => {
        items.push({
            id: `ai-sec-${i}`,
            label: extractCleanTitle(d, `高级参数 ${i + 1}`),
            kind: 'anchor',
            el: d,
        });
    });

    const promptMgr = panel.querySelector('#completion_prompt_manager');
    if (promptMgr instanceof HTMLElement && !isIgnorableNode(promptMgr) && promptMgr.getClientRects().length > 0) {
        promptMgr.classList.add('st-ws-sec-block');
        promptMgr.dataset.btuSecTitle = '提示词条目列表';
        items.push({
            id: 'ai-prompts',
            label: '提示词条目列表',
            kind: 'anchor',
            el: promptMgr,
        });
    }

    // 严格按页面视觉自上而下排序，保证 ScrollSpy 高亮顺滑一致
    const baseTop = panel.getBoundingClientRect().top;
    return [
        items[0],
        ...items
            .slice(1)
            .sort((a, b) => (a.el.getBoundingClientRect().top - baseTop) - (b.el.getBoundingClientRect().top - baseTop)),
    ];
}

function buildExtensionsAnchors(panel) {
    const items = [{ id: '__top__', label: '扩展管理与总览', kind: 'anchor-top', el: panel }];
    const cols = [panel.querySelector('#extensions_settings'), panel.querySelector('#extensions_settings2')].filter(Boolean);
    if (cols[0]?.parentElement && cols[0].parentElement !== panel) {
        cols[0].parentElement.classList.add('st-ws-stack-cols');
    }
    const scopeVisible = panel.getClientRects().length > 0;
    let idx = 0;

    for (const col of cols) {
        for (const child of [...col.children]) {
            if (isIgnorableNode(child) || (scopeVisible && child.getClientRects().length === 0)) continue;

            const directDrawers = [...child.children].filter(
                c =>
                    !isIgnorableNode(c) &&
                    (!scopeVisible || c.getClientRects().length > 0) &&
                    (c.classList.contains('inline-drawer') || c.querySelector(':scope > .inline-drawer')),
            );
            if (child.classList.contains('extension_container') && directDrawers.length > 1) {
                for (const sub of directDrawers) {
                    const label = extractCleanTitle(sub, '');
                    if (!label) continue;
                    items.push({ id: `ext-${++idx}`, label, kind: 'anchor', el: sub });
                }
            } else {
                const label = extractCleanTitle(child, '');
                if (!label) continue;
                items.push({ id: `ext-${++idx}`, label, kind: 'anchor', el: child });
            }
        }
    }
    return items;
}

function buildGenericDrawerAnchors(panel, baseLabel) {
    const drawers = collectTopLevelVisibleDrawers(panel);
    if (drawers.length < 2) return [];
    const items = [{ id: '__top__', label: baseLabel, kind: 'anchor-top', el: panel }];
    drawers.forEach((d, i) => {
        items.push({
            id: `gen-sec-${i}`,
            label: extractCleanTitle(d, `分组 ${i + 1}`),
            kind: 'anchor',
            el: d,
        });
    });
    return items;
}

function buildCustomSettingsAnchors(stage) {
    const cards = [...stage.querySelectorAll('.st-set-card')];
    return cards.map((card, i) => ({
        id: `set-sec-${i}`,
        label: extractCleanTitle(card, `设置分组 ${i + 1}`),
        kind: i === 0 ? 'anchor-top' : 'anchor',
        el: card,
    }));
}

/* ------------------------------------------------------------------ */
/* 锚点定位 + ScrollSpy 高亮联动                                        */
/* ------------------------------------------------------------------ */

function syncActiveSubHighlight(subId, { scrollSidebar = false, scrollMobTabs = false } = {}) {
    if (!subId) return;
    const changed = state.activeSubId !== subId;
    state.activeSubId = subId;

    const list = state.els?.subList;
    if (list) {
        let activeBtn = null;
        for (const btn of list.querySelectorAll('.st-ws-sub-item')) {
            const on = btn.dataset.subId === subId;
            btn.classList.toggle('is-active', on);
            if (on) activeBtn = btn;
        }
        if (scrollSidebar && changed && activeBtn) {
            activeBtn.scrollIntoView?.({ block: 'nearest', behavior: 'auto' });
        }
    }

    const mobTabs = state.els?.mobTabs;
    if (mobTabs && !mobTabs.hidden) {
        let activeTab = null;
        for (const tab of mobTabs.querySelectorAll('.st-ws-mob-tab')) {
            const on = tab.dataset.subId === subId;
            tab.classList.toggle('is-active', on);
            if (on) activeTab = tab;
        }
        if (scrollMobTabs && activeTab) {
            const targetLeft = activeTab.offsetLeft - (mobTabs.clientWidth - activeTab.offsetWidth) / 2;
            mobTabs.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
        }
    }
}

function setFormattingAssistantMode(panel, assistantOn) {
    if (!panel || panel.id !== 'AdvancedFormatting') return;
    panel.classList.toggle('st-ws-mode-tt-assistant', assistantOn);
    panel.classList.toggle('st-ws-mode-formatting', !assistantOn);
    state.els?.stage?.classList.toggle('is-tt-assistant', assistantOn);

    if (assistantOn) {
        if (panel.dataset.ttAssistant !== 'assistant') {
            const returnBtn = panel.querySelector('#tt-assistant .ttia-return');
            if (returnBtn instanceof HTMLElement) returnBtn.click();
            else panel.dataset.ttAssistant = 'assistant';
        }
    } else if (panel.dataset.ttAssistant === 'assistant') {
        const advBtn = panel.querySelector('#tt-assistant .ttia-advanced');
        if (advBtn instanceof HTMLElement) advBtn.click();
        else panel.dataset.ttAssistant = 'advanced';
    }
}

function navigateToSubAnchor(subId) {
    const sub = state.subItems.find(x => x.id === subId);
    if (!sub || !state.els?.stage) return;

    const panel = state.hosted?.node;
    if (sub.kind === 'tt-assistant') {
        clearPagedView();
        setFormattingAssistantMode(panel, true);
        syncActiveSubHighlight(subId, { scrollSidebar: true, scrollMobTabs: true });
        return;
    }

    if (panel?.id === 'AdvancedFormatting' && panel.classList.contains('st-ws-mode-tt-assistant')) {
        setFormattingAssistantMode(panel, false);
        applyDrawerExpandMemory(panel, state.activeModule);
    }

    syncActiveSubHighlight(subId, { scrollSidebar: true, scrollMobTabs: true });
    state.scrollSpyLockUntil = Date.now() + 480;

    const stage = state.els.stage;
    if (getLayoutMode() === 'paged') {
        applyPagedView(subId);
        if (sub.kind === 'anchor-sub' && sub.el instanceof HTMLElement) {
            const stageRect = stage.getBoundingClientRect();
            const targetRect = sub.el.getBoundingClientRect();
            stage.scrollTop = Math.max(0, stage.scrollTop + (targetRect.top - stageRect.top) - 14);
        } else {
            stage.scrollTop = 0;
        }
        return;
    }

    if (sub.kind === 'anchor-top' || !sub.el || sub.el === panel) {
        stage.scrollTo({ top: 0, behavior: 'smooth' });
        return;
    }

    const stageRect = stage.getBoundingClientRect();
    const targetRect = sub.el.getBoundingClientRect();
    const targetTop = Math.max(0, stage.scrollTop + (targetRect.top - stageRect.top) - 14);
    stage.scrollTo({ top: targetTop, behavior: 'smooth' });

    // 轻柔高亮目标分组边框，方便视觉落焦
    sub.el.classList.remove('st-ws-anchor-flash');
    void sub.el.offsetWidth;
    sub.el.classList.add('st-ws-anchor-flash');
    window.setTimeout(() => sub.el?.classList?.remove('st-ws-anchor-flash'), 900);
}

function updateScrollSpy() {
    state.scrollSpyRaf = 0;
    if (!state.mounted || !state.els?.stage || state.subItems.length < 2) return;
    if (getLayoutMode() === 'paged') return;
    if (Date.now() < state.scrollSpyLockUntil) return;
    if (state.hosted?.node?.classList.contains('st-ws-mode-tt-assistant')) return;

    const stage = state.els.stage;
    const anchors = state.subItems.filter(x => x.kind !== 'tt-assistant');
    if (anchors.length === 0) return;

    if (stage.scrollTop <= 20) {
        syncActiveSubHighlight(anchors[0].id, { scrollSidebar: true, scrollMobTabs: true });
        return;
    }

    if (stage.scrollTop + stage.clientHeight >= stage.scrollHeight - 24) {
        syncActiveSubHighlight(anchors[anchors.length - 1].id, { scrollSidebar: true, scrollMobTabs: true });
        return;
    }

    const stageTop = stage.getBoundingClientRect().top;
    const threshold = stageTop + 96;
    let bestId = anchors[0].id;

    for (const item of anchors) {
        if (!item.el?.isConnected || item.el.getClientRects().length === 0) continue;
        const rect = item.el.getBoundingClientRect();
        if (rect.top <= threshold) {
            bestId = item.id;
        } else {
            break;
        }
    }

    syncActiveSubHighlight(bestId, { scrollSidebar: true, scrollMobTabs: true });
}

function scheduleScrollSpy() {
    if (state.scrollSpyRaf) return;
    state.scrollSpyRaf = requestAnimationFrame(updateScrollSpy);
}

function refreshHostedAnchors() {
    const hosted = state.hosted;
    if (!hosted?.node || !hosted.node.isConnected) return;
    const panel = hosted.node;
    const mode = hosted.mode;
    const prevActive = state.activeSubId;

    // 重扫前先临时解除分页隐藏类，确保 getClientRects() 精准识别全部原生可见块
    clearPagedView();

    if (mode === 'extensions') {
        state.subItems = buildExtensionsAnchors(panel);
    } else if (mode === 'user-settings') {
        state.subItems = buildUserSettingsAnchors(panel);
    } else if (mode === 'formatting') {
        state.subItems = buildFormattingAnchors(panel);
    } else if (mode === 'ai-config') {
        state.subItems = buildAiConfigAnchors(panel);
    } else if (mode === 'generic') {
        state.subItems = buildGenericDrawerAnchors(panel, getModuleInfo(state.activeModule).title);
    } else {
        state.subItems = [];
    }

    if (!state.subItems.some(x => x.id === prevActive)) {
        state.activeSubId = state.subItems[0]?.id ?? null;
    }
    renderSubSidebar();
    applyPagedView(state.activeSubId);
}

function scheduleRefreshHostedAnchors() {
    clearTimeout(state.refreshAnchorsTimer);
    state.refreshAnchorsTimer = window.setTimeout(() => {
        state.refreshAnchorsTimer = 0;
        refreshHostedAnchors();
    }, 140);
}

/* ------------------------------------------------------------------ */
/* 渲染左侧模块栏与锚点目录                                             */
/* ------------------------------------------------------------------ */

function renderModalRail() {
    const rail = state.els?.modalRail;
    if (!rail) return;

    const modules = getAllRailModules();
    rail.innerHTML = modules
        .map(
            m => `
            <button type="button" class="st-ws-mbtn${m.id === state.activeModule ? ' is-active' : ''}" data-ws-mod="${esc(m.id)}" title="${esc(m.title)}">
                <i class="${esc(m.icon)}"></i>
                <span>${esc(m.title)}</span>
            </button>`,
        )
        .join('');
}

function setSubDrawerOpen(open) {
    state.root?.classList.toggle('is-sub-drawer-open', !!open);
}

function renderSubSidebar() {
    const els = state.els;
    if (!els) return;

    const hasSub = state.subItems.length > 1;
    els.subCol.hidden = !hasSub;
    if (els.subToggle) {
        els.subToggle.hidden = !hasSub;
    }
    els.head?.classList.toggle('has-mob-tabs', hasSub);
    syncLayoutModeButton();

    if (els.mobTabsWrap && els.mobTabs) {
        els.mobTabsWrap.hidden = !hasSub;
        if (hasSub) {
            els.mobTabs.innerHTML = state.subItems
                .map(
                    item => `
                <button type="button" class="st-ws-mob-tab${item.kind === 'anchor-sub' ? ' is-sub' : ''}${item.id === state.activeSubId ? ' is-active' : ''}" data-sub-id="${esc(item.id)}" role="tab" title="${esc(item.label)}">
                    <span>${esc(item.label)}</span>
                </button>`,
                )
                .join('');
            const activeTab = els.mobTabs.querySelector('.st-ws-mob-tab.is-active');
            if (activeTab instanceof HTMLElement) {
                const targetLeft = activeTab.offsetLeft - (els.mobTabs.clientWidth - activeTab.offsetWidth) / 2;
                els.mobTabs.scrollLeft = Math.max(0, targetLeft);
            }
        } else {
            els.mobTabs.innerHTML = '';
        }
    }

    if (!hasSub) {
        setSubDrawerOpen(false);
        return;
    }

    const q = state.subQuery.trim().toLowerCase();
    const visible = q ? state.subItems.filter(x => x.label.toLowerCase().includes(q)) : state.subItems;

    els.subList.innerHTML =
        visible.length === 0
            ? `<div class="st-ws-sub-empty">没有匹配项</div>`
            : visible
                  .map(
                      item => `
                  <button type="button" class="st-ws-sub-item${item.kind === 'anchor-sub' ? ' is-sub' : ''}${item.id === state.activeSubId ? ' is-active' : ''}" data-sub-id="${esc(item.id)}" title="${esc(item.label)}">
                      <span>${esc(item.label)}</span>
                  </button>`,
                  )
                  .join('');
}

/* ------------------------------------------------------------------ */
/* 公开 API                                                            */
/* ------------------------------------------------------------------ */

function resolveActiveReadingWorldBook() {
    if (document.body.classList.contains('st-shelf-open')) return '';
    const ctx = getCtx();
    if (!ctx) return '';
    const idx = Number(ctx.characterId);
    const ch = Number.isInteger(idx) && idx >= 0 ? ctx.characters?.[idx] : null;
    const primary = String(ch?.data?.extensions?.world ?? '').trim();
    if (primary) return primary;
    const chatBook = String(ctx.chatMetadata?.world_info ?? '').trim();
    if (chatBook) return chatBook;
    const avatarKey = ch?.avatar ? String(ch.avatar).replace(/\.[^.]+$/, '') : '';
    const charLore = ctx.worldInfo?.charLore;
    if (avatarKey && Array.isArray(charLore)) {
        const entry = charLore.find(x => x?.name === avatarKey);
        const firstExtra = Array.isArray(entry?.extraBooks) ? String(entry.extraBooks[0] ?? '').trim() : '';
        if (firstExtra) return firstExtra;
    }
    return '';
}

export function openWorkspace(moduleId, opts = {}) {
    if (!state.mounted) return;
    if (moduleId !== 'worldinfo' && moduleId !== 'st-ui-settings' && !BUILTIN_DRAWER_IDS.has(moduleId)) {
        return;
    }

    if (state.activeModule === moduleId && !opts.forceOpen && !opts.bookName) {
        closeWorkspace();
        return;
    }

    releaseHostedPanel();
    state.activeModule = moduleId;

    const info = getModuleInfo(moduleId);
    state.els.modTitle.textContent = info.title;
    state.els.subTitle.textContent = info.title;
    state.els.subSearch.value = '';
    state.subQuery = '';

    document.body.classList.add('st-ws-open');
    syncPopupSkinState();
    syncMobileFullscreenState();
    state.root.classList.add('is-open');
    state.root.setAttribute('aria-hidden', 'false');

    if (moduleId === 'worldinfo') {
        state.els.subCol.hidden = true;
        if (state.els.subToggle) state.els.subToggle.hidden = true;
        if (state.els.mobTabsWrap) state.els.mobTabsWrap.hidden = true;
        if (state.els.layoutToggle) state.els.layoutToggle.hidden = true;
        state.els.head.classList.remove('has-mob-tabs');
        setSubDrawerOpen(false);
        state.els.head.hidden = true;
        state.els.stage.classList.add('is-worldinfo');
        const targetBook = opts.bookName || resolveActiveReadingWorldBook();
        state.onMountWorldInfo?.(state.els.stage, {
            bookName: targetBook,
            onOpenLegacy: () => openLegacyWorldInfo(),
            onClose: () => closeWorkspace(),
        });
    } else if (moduleId === 'st-ui-settings') {
        setSubDrawerOpen(false);
        state.els.head.hidden = false;
        state.els.stage.classList.add('is-custom');
        const refreshSettingsAnchors = () => {
            const prevId = state.activeSubId;
            state.subItems = buildCustomSettingsAnchors(state.els.stage);
            state.activeSubId = state.subItems.some(x => x.id === prevId) ? prevId : (state.subItems[0]?.id ?? null);
            renderSubSidebar();
            applyPagedView(state.activeSubId);
        };
        renderSettingsPage(state.els.stage, {
            onSkinChange: () => state.onSkinChange?.(),
            onRerender: refreshSettingsAnchors,
        });
        refreshSettingsAnchors();
        state.els.stage.scrollTop = 0;
    } else {
        setSubDrawerOpen(false);
        state.els.head.hidden = false;
        hostNativeDrawer(moduleId, info.mode);
    }

    renderModalRail();
    state.onStateChange?.(state.activeModule);
}

function openLegacyWorldInfo() {
    releaseHostedPanel();
    state.activeModule = 'WI-SP-button';
    state.els.head.hidden = false;
    state.els.modTitle.textContent = '世界书 · 酒馆原生全局设置';
    state.els.subTitle.textContent = '世界书 · 酒馆原生全局设置';
    hostNativeDrawer('WI-SP-button', 'generic');
    void syncNativeWorldInfoSelectUI();
    renderModalRail();
    state.onStateChange?.('worldinfo');
}

function hostNativeDrawer(drawerId, mode) {
    const drawer = document.getElementById(drawerId);
    const panel = drawer?.querySelector(':scope > .drawer-content');
    const iconEl = drawer?.querySelector(':scope > .drawer-toggle .drawer-icon');
    if (!panel) return;

    const wasPinned = panel.classList.contains('pinnedOpen');
    state.hosted = {
        drawerId,
        node: panel,
        origParent: panel.parentElement,
        origNextSibling: panel.nextSibling,
        iconEl,
        wasPinned,
        mode,
    };

    state.els.stage.appendChild(panel);
    // 加上 pinnedOpen 防止酒馆/TauriTavern 的 $('html').on('touchstart mousedown') 在点击目录时误关寄宿面板
    panel.classList.add('pinnedOpen', 'st-ws-hosted');
    setNativePanelOpen(panel, true);
    // 在 TauriTavern 开启 Panel Runtime 时先确保已挂载再同步解挂休眠子树
    syncTauriPanelRuntime(panel, true);

    if (iconEl) {
        iconEl.classList.remove('closedIcon');
        iconEl.classList.add('openIcon');
    }

    if (mode === 'extensions') {
        panel.classList.add('st-ws-mode-ext');
        applyDrawerExpandMemory(panel, state.activeModule);
        state.subItems = buildExtensionsAnchors(panel);
    } else if (mode === 'user-settings') {
        panel.classList.add('st-ws-mode-user-settings');
        applyDrawerExpandMemory(panel, state.activeModule);
        state.subItems = buildUserSettingsAnchors(panel);
    } else if (mode === 'formatting') {
        const hasTtAssistant = Boolean(panel.querySelector(':scope > #tt-assistant'));
        if (hasTtAssistant) {
            setFormattingAssistantMode(panel, true);
        } else {
            panel.classList.add('st-ws-mode-formatting');
            applyDrawerExpandMemory(panel, state.activeModule);
        }
        state.subItems = buildFormattingAnchors(panel);
    } else if (mode === 'ai-config') {
        panel.classList.add('st-ws-mode-ai-config');
        applyDrawerExpandMemory(panel, state.activeModule);
        state.subItems = buildAiConfigAnchors(panel);
    } else if (mode === 'generic') {
        panel.classList.add('st-ws-mode-flat');
        applyDrawerExpandMemory(panel, state.activeModule);
        state.subItems = buildGenericDrawerAnchors(panel, getModuleInfo(state.activeModule).title);
    } else {
        panel.classList.add('st-ws-mode-flat');
        state.subItems = [];
    }

    state.activeSubId = state.subItems[0]?.id ?? null;
    renderSubSidebar();
    applyPagedView(state.activeSubId);
    state.els.stage.scrollTop = 0;

    if (panel.id === 'right-nav-panel') {
        panel.querySelector('#rm_print_characters_block')?.dispatchEvent(new Event('scroll'));
    }
}

export function closeWorkspace() {
    if (!state.mounted || !state.activeModule) return;
    releaseHostedPanel();
    state.activeModule = null;
    document.body.classList.remove('st-ws-open');
    syncPopupSkinState();
    state.root.classList.remove('is-open');
    state.root.setAttribute('aria-hidden', 'true');
    state.onStateChange?.(null);
}

export function getActiveWorkspaceModule() {
    return state.activeModule;
}

export function isWorkspaceOpen() {
    return !!state.activeModule;
}

export function handleWorkspaceBack() {
    if (!state.mounted || !state.activeModule) return false;
    if (state.root?.classList.contains('is-sub-drawer-open')) {
        setSubDrawerOpen(false);
        return true;
    }
    if (state.activeModule === 'worldinfo' && handleWorldInfoBack()) {
        return true;
    }
    closeWorkspace();
    return true;
}

/* ------------------------------------------------------------------ */
/* 挂载 / 侧栏拖宽 / 卸载                                               */
/* ------------------------------------------------------------------ */

function bindSubResizer(resizer, subCol) {
    const apply = w => {
        const clamped = Math.max(176, Math.min(380, Math.round(w)));
        if (state.root) state.root.style.setProperty('--st-ws-sub-w', `${clamped}px`);
        return clamped;
    };
    apply(getPrefs().wsSubWidth);

    resizer.addEventListener('pointerdown', event => {
        event.preventDefault();
        resizer.classList.add('is-dragging');
        resizer.setPointerCapture?.(event.pointerId);
        const left = subCol.getBoundingClientRect().left;
        let lastW = getPrefs().wsSubWidth;

        const onMove = ev => {
            lastW = apply(ev.clientX - left);
        };
        const onUp = () => {
            resizer.classList.remove('is-dragging');
            window.removeEventListener('pointermove', onMove);
            window.removeEventListener('pointerup', onUp);
            setPref('wsSubWidth', lastW);
        };

        window.addEventListener('pointermove', onMove);
        window.addEventListener('pointerup', onUp);
    });
}

export function mountWorkspace({ onStateChange, onMountWorldInfo, onUnmountWorldInfo, onSkinChange } = {}) {
    if (state.mounted || document.getElementById(WS_ID)) return;
    state.mounted = true;
    preloadTauriDrawers();
    syncMobileFullscreenState();
    window.addEventListener('tt-window-changed', syncMobileFullscreenState);
    window.addEventListener('resize', syncMobileFullscreenState, { passive: true });
    document.addEventListener('fullscreenchange', syncMobileFullscreenState);
    document.addEventListener('webkitfullscreenchange', syncMobileFullscreenState);
    state.onStateChange = onStateChange ?? null;
    state.onMountWorldInfo = onMountWorldInfo ?? null;
    state.onUnmountWorldInfo = onUnmountWorldInfo ?? null;
    state.onSkinChange = onSkinChange ?? null;

    const root = document.createElement('div');
    root.id = WS_ID;
    root.setAttribute('aria-hidden', 'true');
    root.innerHTML = `
        <div class="st-ws-backdrop"></div>
        <div class="st-ws-shell" role="dialog" aria-label="设置与工具工作台">
            <aside class="st-ws-mrail" aria-label="功能模块切换"></aside>
            <div class="st-ws-sub-veil"></div>
            <aside class="st-ws-sub" hidden>
                <div class="st-ws-sub-head">
                    <div class="st-ws-sub-head-row">
                        <span class="st-ws-mod-title"></span>
                        <button type="button" class="st-icon-btn st-ws-sub-close" data-act="close-sub" title="收起目录">
                            <i class="fa-solid fa-xmark"></i>
                        </button>
                    </div>
                    <input type="search" class="st-ws-sub-search" placeholder="筛选分组…" autocomplete="off" spellcheck="false">
                </div>
                <div class="st-ws-sub-list"></div>
                <div class="st-col-resizer st-ws-sub-resizer" title="拖动调整目录宽度" aria-hidden="true"><span></span></div>
            </aside>
            <section class="st-ws-main">
                <header class="st-ws-head">
                    <div class="st-ws-head-left">
                        <button type="button" class="st-icon-btn st-ws-sub-toggle" data-act="toggle-sub" title="打开分组目录" hidden>
                            <i class="fa-solid fa-bars"></i>
                        </button>
                        <h2 class="st-ws-sub-title"></h2>
                        <div class="st-ws-mob-tabs-wrap" hidden>
                            <div class="st-ws-mob-tabs" role="tablist" aria-label="设置分组切换"></div>
                        </div>
                    </div>
                    <div class="st-ws-head-acts">
                        <button type="button" class="st-btn st-btn-ghost st-ws-layout-btn" data-act="toggle-layout" hidden>
                            <i class="fa-regular fa-clone"></i>
                            <span>分页</span>
                        </button>
                        <button type="button" class="st-btn st-btn-ghost st-ws-close-btn" data-act="close">
                            <i class="fa-solid fa-xmark"></i>
                            <span class="st-ws-close-txt">关闭</span>
                        </button>
                    </div>
                </header>
                <div class="st-ws-stage"></div>
            </section>
        </div>`;
    document.body.appendChild(root);

    state.root = root;
    state.els = {
        modalRail: root.querySelector('.st-ws-mrail'),
        subCol: root.querySelector('.st-ws-sub'),
        subVeil: root.querySelector('.st-ws-sub-veil'),
        subToggle: root.querySelector('.st-ws-sub-toggle'),
        modTitle: root.querySelector('.st-ws-mod-title'),
        subSearch: root.querySelector('.st-ws-sub-search'),
        subList: root.querySelector('.st-ws-sub-list'),
        head: root.querySelector('.st-ws-head'),
        subTitle: root.querySelector('.st-ws-sub-title'),
        mobTabsWrap: root.querySelector('.st-ws-mob-tabs-wrap'),
        mobTabs: root.querySelector('.st-ws-mob-tabs'),
        layoutToggle: root.querySelector('.st-ws-layout-btn'),
        stage: root.querySelector('.st-ws-stage'),
    };

    bindSubResizer(root.querySelector('.st-ws-sub-resizer'), state.els.subCol);

    root.querySelector('.st-ws-backdrop').addEventListener('click', () => closeWorkspace());
    root.querySelector('[data-act="close"]').addEventListener('click', () => closeWorkspace());
    state.els.subToggle.addEventListener('click', () => {
        setSubDrawerOpen(!state.root.classList.contains('is-sub-drawer-open'));
    });
    root.querySelector('[data-act="close-sub"]')?.addEventListener('click', () => setSubDrawerOpen(false));
    state.els.subVeil.addEventListener('click', () => setSubDrawerOpen(false));

    state.els.modalRail.addEventListener('click', event => {
        const btn = event.target.closest('[data-ws-mod]');
        if (!btn) return;
        openWorkspace(btn.dataset.wsMod, { forceOpen: true });
    });

    state.els.subList.addEventListener('click', event => {
        const btn = event.target.closest('[data-sub-id]');
        if (!btn) return;
        navigateToSubAnchor(btn.dataset.subId);
        setSubDrawerOpen(false);
    });

    state.els.mobTabs?.addEventListener('click', event => {
        const btn = event.target.closest('[data-sub-id]');
        if (!btn) return;
        navigateToSubAnchor(btn.dataset.subId);
    });

    state.els.layoutToggle?.addEventListener('click', () => {
        const nextMode = getLayoutMode() === 'paged' ? 'scroll' : 'paged';
        setPref('wsLayoutMode', nextMode);
    });

    state.els.subSearch.addEventListener('input', () => {
        state.subQuery = state.els.subSearch.value;
        renderSubSidebar();
    });

    state.els.stage.addEventListener('scroll', scheduleScrollSpy, { passive: true });

    // 监听用户点击原生 .inline-drawer-toggle，记录手动折叠/展开偏好
    state.els.stage.addEventListener('click', event => {
        const toggle = event.target.closest('.inline-drawer-toggle');
        if (!toggle || !state.hosted?.node) return;
        const drawerEl = toggle.closest('.inline-drawer');
        if (!(drawerEl instanceof HTMLElement)) return;
        const key = drawerEl.dataset.btuDrawerKey;
        if (!key) return;
        // 等待酒馆/TT 原生点击回调完成切换后再读取最新状态
        window.setTimeout(() => {
            if (!drawerEl.isConnected) return;
            const open = isInlineDrawerCurrentlyOpen(drawerEl);
            const map = loadCollapsedDrawerMap();
            if (open) {
                if (Object.hasOwn(map, key)) {
                    delete map[key];
                    saveCollapsedDrawerMap();
                }
            } else {
                map[key] = true;
                saveCollapsedDrawerMap();
            }
        }, 40);
    });

    // 当用户在 API/预设页切换下拉框（例如切换 API 源）导致酒馆动态显隐某些分组时，同步刷新锚点目录
    state.els.stage.addEventListener('change', event => {
        if (!state.hosted) return;
        if (event.target instanceof HTMLSelectElement) {
            scheduleRefreshHostedAnchors();
        }
    });

    let lastWsLayoutMode = getLayoutMode();
    onPrefsChange(prefs => {
        if (state.root && Number.isFinite(prefs.wsSubWidth)) {
            state.root.style.setProperty('--st-ws-sub-w', `${prefs.wsSubWidth}px`);
        }
        const nextLayoutMode = prefs.wsLayoutMode === 'paged' ? 'paged' : 'scroll';
        if (nextLayoutMode !== lastWsLayoutMode) {
            lastWsLayoutMode = nextLayoutMode;
            if (isWorkspaceOpen() && state.activeModule !== 'worldinfo') {
                syncLayoutModeButton();
                applyPagedView(state.activeSubId);
                if (nextLayoutMode === 'scroll' && state.activeSubId) {
                    const activeSub = state.subItems.find(x => x.id === state.activeSubId);
                    if (activeSub?.el instanceof HTMLElement && activeSub.el !== state.hosted?.node) {
                        const stage = state.els.stage;
                        const targetTop = Math.max(
                            0,
                            stage.scrollTop + (activeSub.el.getBoundingClientRect().top - stage.getBoundingClientRect().top) - 14,
                        );
                        stage.scrollTop = targetTop;
                    }
                } else if (nextLayoutMode === 'paged') {
                    state.els.stage.scrollTop = 0;
                }
            }
        }
    });

    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && isWorkspaceOpen()) {
            if (document.querySelector('dialog[open], .popup[open]')) return;
            closeWorkspace();
        }
    });
}

export function unmountWorkspace() {
    window.removeEventListener('tt-window-changed', syncMobileFullscreenState);
    window.removeEventListener('resize', syncMobileFullscreenState);
    document.removeEventListener('fullscreenchange', syncMobileFullscreenState);
    document.removeEventListener('webkitfullscreenchange', syncMobileFullscreenState);
    document.body.classList.remove('st-mob-fullscreen');
    closeWorkspace();
    state.root?.remove();
    state.root = null;
    state.els = null;
    state.mounted = false;
}
