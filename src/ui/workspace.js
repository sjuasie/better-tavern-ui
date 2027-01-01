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

import {
    esc,
    getCtx,
    isTauriTavern,
    isDomNode,
    isHtmlElement,
    isHtmlTag,
    positionAnchoredPopover,
    resetAnchoredPopover,
} from '../shelf/util.js';
import { syncPopupSkinState } from '../themes/palette.js';
import { getPrefs, setPref, onPrefsChange } from '../shelf/prefs.js';
import {
    renderSettingsPage,
    handleSettingsModalBack,
    closeSettingsConfirmModal,
    closeSettingsSheet,
    closeSettingsPop,
    unmountSettingsConfirmModal,
    openSettingsSheetById,
    getSettingsSheetSearchEntries,
} from './settings.js';
import { syncNativeWorldInfoSelectUILazy, handleWorldInfoBackIfLoaded } from './lazy-loader.js';
import { bindSwipeDrawer } from './swipe-drawer.js';
import {
    FAVORITES_MODULE_ID,
    BUILTIN_DRAWER_IDS,
    onFavoritesChange,
    getFavorites,
    getFavoritesCount,
    isItemFavorited,
    toggleFavoriteItem,
    removeFavoriteByKey,
    syncFavoriteLabel,
    reorderFavorites,
    hasModuleCustomization,
    setModuleItemOrder,
    setModuleItemHidden,
    resetModuleOutlinePrefs,
    applyOutlineCustomization,
    clearStageOrderAndHidden,
    syncStageOrderAndHidden,
} from './workspace-outline.js';

export { FAVORITES_MODULE_ID, BUILTIN_DRAWER_IDS, onFavoritesChange, getFavoritesCount };

const WS_ID = 'st-workspace';
const COLLAPSE_STORAGE_KEY = 'better-tavern-ui:ws-drawer-collapsed:v1';

const PANEL_META = {
    'st-ws-favorites': { title: '收藏', icon: 'fa-solid fa-star', mode: 'favorites' },
    worldinfo: { title: '世界书', icon: 'fa-solid fa-book-atlas', mode: 'custom-wi' },
    'ai-config-button': { title: 'AI 响应配置', icon: 'fa-solid fa-sliders', mode: 'ai-config' },
    'sys-settings-button': { title: 'API 连接', icon: 'fa-solid fa-plug', mode: 'generic' },
    'advanced-formatting-button': { title: 'AI 回复格式化', icon: 'fa-solid fa-font', mode: 'formatting' },
    'user-settings-button': { title: '用户设置', icon: 'fa-solid fa-user-cog', mode: 'user-settings' },
    'backgrounds-button': { title: '背景图片', icon: 'fa-solid fa-panorama', mode: 'generic' },
    'extensions-settings-button': { title: '扩展程序', icon: 'fa-solid fa-cubes', mode: 'extensions' },
    'persona-management-button': { title: '用户设定', icon: 'fa-solid fa-face-smile', mode: 'generic' },
    rightNavHolder: { title: '角色管理', icon: 'fa-solid fa-address-card', mode: 'generic' },
    'st-ui-settings': { title: '界面设置', icon: 'fa-solid fa-gear', mode: 'custom-settings' },
};

const MODULE_SEARCH_ALIASES = {
    worldinfo: '世界书 Lorebook 词条 全局激活 扫描 递归 绑定',
    'WI-SP-button': '世界书 全局设置 扫描深度 预算 token 递归',
    'ai-config-button': 'AI 响应配置 预设 温度 Temperature 采样 提示词 Prompt Manager Logit Bias 流式',
    'sys-settings-button': 'API 连接 OpenAI Claude Gemini DeepSeek NovelAI Text Completion 密钥 模型 Endpoint',
    'advanced-formatting-button': 'AI 回复格式化 上下文 Context Instruct 指令 系统提示词 推理 Tokenizer 停止词',
    'user-settings-button': '用户设置 UI 主题 美化 自定义 CSS 快捷键 表情包 字体',
    'backgrounds-button': '背景图片 壁纸 上传 背景适配',
    'extensions-settings-button': '扩展程序 插件 图像描述 Caption 总结 Summarize Agent Regex 正则 Quick Reply 快速回复 TTS',
    'persona-management-button': '用户设定 Persona 人设 头像 简介 绑定',
    rightNavHolder: '角色管理 角色卡 编辑 描述 开场白 群聊',
    'st-ui-settings': '界面设置 皮肤 主题 极简 玻璃 液态玻璃 纸质 文库纸 暮色纸 书架 卡片 宽度 手机端工具栏 下滑隐藏 按键收起 始终显示 平铺 分页 收藏 目录 大纲 边栏 自动展开 手机 阅读页 顶栏 单栏 双栏 整合 折叠 排序 贴边按钮 耳标 布局 横向 纵向 双击 单击 防误触 快速回复 QR 自动隐藏 半隐藏 实验性 悬浮按钮 批量导入 更好的模糊 模糊 缓存 清除 清理 存储 恢复默认 重置',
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
    'st-ws-ext-flat-cols',
    'st-ws-order-parent',
    'st-ws-order-item',
    'st-ws-block-hidden',
    'st-ws-sec-collapsed',
];

let tauriDrawersMod = null;
let tauriDrawersLoading = null;
let collapsedDrawerMap = null;
const moduleSearchCache = new Map(); // moduleId -> Array<WorkspaceSearchItem>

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

function clearCollapsedDrawerMemory() {
    collapsedDrawerMap = {};
    try {
        localStorage.removeItem(COLLAPSE_STORAGE_KEY);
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
    if (!isHtmlElement(drawerEl)) return null;
    const content = drawerEl.querySelector(':scope > .inline-drawer-content');
    const toggle = [...drawerEl.querySelectorAll('.inline-drawer-toggle')].find(
        el => el.closest('.inline-drawer') === drawerEl,
    );
    const icon = toggle?.matches('.inline-drawer-icon') ? toggle : toggle?.querySelector('.inline-drawer-icon');
    return { content, toggle, icon };
}

function isInlineDrawerCurrentlyOpen(drawerEl) {
    if (!isHtmlElement(drawerEl)) return false;
    const parts = getInlineDrawerParts(drawerEl);
    if (!parts) return false;
    if (isHtmlElement(parts.icon) && typeof tauriDrawersMod?.isInlineDrawerOpen === 'function') {
        try {
            return Boolean(tauriDrawersMod.isInlineDrawerOpen(drawerEl));
        } catch {
            /* 回退 */
        }
    }
    if (parts.icon?.classList.contains('up')) return true;
    if (parts.icon?.classList.contains('down')) return false;
    if (isHtmlElement(parts.content)) {
        return getComputedStyle(parts.content).display !== 'none';
    }
    return false;
}

function setInlineDrawerOpenState(drawerEl, open) {
    if (!isHtmlElement(drawerEl)) return;
    const targetOpen = Boolean(open);
    const parts = getInlineDrawerParts(drawerEl);
    if (!parts) return;
    if (isHtmlElement(parts.icon) && typeof tauriDrawersMod?.setInlineDrawerOpen === 'function') {
        try {
            if (Boolean(tauriDrawersMod.isInlineDrawerOpen?.(drawerEl)) !== targetOpen) {
                tauriDrawersMod.setInlineDrawerOpen(drawerEl, targetOpen);
            }
            return;
        } catch {
            /* 回退到标准酒馆 DOM 同步 */
        }
    }
    if (isHtmlElement(parts.icon)) {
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
    if (isHtmlElement(parts.content)) {
        parts.content.style.display = targetOpen ? 'block' : 'none';
    }
}

/* ------------------------------------------------------------------ */
/* TauriTavern 兼容 & 安卓沉浸全屏顶部避让检测                           */
/* ------------------------------------------------------------------ */

function isMobileFullscreen() {
    // 仅认 TauriTavern 安卓原生桥报告的沉浸式全屏态：
    // - 标准 SillyTavern 手机浏览器（含全屏）与 TT 非沉浸模式、iOS TT 均由浏览器/宿主托管状态栏，顶部无需占位
    // - 桌面端 TT 无此原生桥，避免跨端同步的 mobile_immersive_fullscreen 在手机视图模拟时误触发空白带
    try {
        const bridge = window.TauriTavernAndroidSystemUiBridge;
        if (typeof bridge?.isImmersiveFullscreenEnabled === 'function') {
            return Boolean(bridge.isImmersiveFullscreenEnabled());
        }
    } catch {
        /* 忽略 */
    }
    return false;
}

function syncMobileFullscreenState() {
    document.body.classList.toggle('st-mob-fullscreen', isMobileFullscreen());
    if (state.els?.mobMoreMenu && !state.els.mobMoreMenu.hidden && state.els.mobMoreBtn) {
        positionAnchoredPopover(state.els.mobMoreMenu, state.els.mobMoreBtn, {
            align: 'end',
            preferSide: 'bottom',
            gap: 6,
            margin: 8,
            safeBottom: 66,
            maxHeight: 360,
        });
    }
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
    activeFavKey: null,
    subQuery: '',
    organizing: false,
    hiddenSecOpen: false,
    favPickerOpen: false,
    favPickerTab: 'quick',
    favPickerQuery: '',
    suppressSubClickUntil: 0,
    ctxMenuEl: null,
    scrollSpyRaf: 0,
    scrollSpyLockUntil: 0,
    refreshAnchorsTimer: 0,
    hostedObserver: null,
    onStateChange: null,
    onMountWorldInfo: null,
    onUnmountWorldInfo: null,
    onSkinChange: null,
    getQuickTools: null,
    triggerQuickTool: null,
    outsidePointerHandler: null,
    escHandler: null,
    unsubPrefs: null,
    unsubFavs: null,
    unbindSwipe: null,
};

const QUICK_TOOL_META = {
    'st-quick-tt': { title: 'TT 工具', icon: 'fa-solid fa-bolt', mode: 'quick-tool' },
    'st-quick-community': { title: '插件菜单', icon: 'fa-solid fa-wand-magic-sparkles', mode: 'quick-tool' },
    'st-quick-topbar': { title: '顶栏插件', icon: 'fa-solid fa-puzzle-piece', mode: 'quick-tool' },
};

function getModuleInfo(moduleId) {
    if (PANEL_META[moduleId]) return PANEL_META[moduleId];
    if (QUICK_TOOL_META[moduleId]) return QUICK_TOOL_META[moduleId];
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
    if (getPrefs().showWorkspaceFavorites !== false) {
        list.push({ id: FAVORITES_MODULE_ID, ...PANEL_META[FAVORITES_MODULE_ID] });
    }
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
    clearStageOrderAndHidden(panel);
    panel.classList.remove(...ALL_CLEANUP_CLASSES);
    delete panel.dataset.btuSecTitle;
    const selector = ALL_CLEANUP_CLASSES.map(c => `.${c}`).join(',');
    for (const el of panel.querySelectorAll(selector)) {
        el.classList.remove(...ALL_CLEANUP_CLASSES);
        el.style.removeProperty('--btu-ws-order');
    }
    for (const el of panel.querySelectorAll('[data-btu-drawer-key]')) {
        delete el.dataset.btuDrawerKey;
    }
    for (const el of panel.querySelectorAll('[data-btu-sec-title]')) {
        delete el.dataset.btuSecTitle;
    }
    for (const el of panel.querySelectorAll('[data-btu-ext-item]')) {
        delete el.dataset.btuExtItem;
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
            if (sib !== cur && isHtmlElement(sib)) {
                sib.classList.add('st-ws-paged-hidden');
            }
        }
        cur = parent;
    }
}

function resolvePrimaryAnchorItem(subId) {
    const idx = state.subItems.findIndex(x => x.id === subId);
    if (idx < 0) return state.subItems[0] || null;
    if (state.subItems[idx].kind !== 'anchor-sub') return state.subItems[idx];
    for (let i = idx - 1; i >= 0; i--) {
        if (state.subItems[i].kind !== 'anchor-sub') return state.subItems[i];
    }
    return state.subItems[idx];
}

function revealCollapsedAncestors(targetEl) {
    if (!isHtmlElement(targetEl)) return;
    let cur = targetEl;
    const scope = state.hosted?.node || state.els?.stage;
    while (cur && (!scope || scope.contains(cur) || cur === scope)) {
        if (isHtmlTag(cur, 'DETAILS') && !cur.open) {
            cur.open = true;
        }
        if (cur.classList?.contains('inline-drawer')) {
            setInlineDrawerOpenState(cur, true);
        }
        if (cur === scope) break;
        cur = cur.parentElement;
    }
}

function applyPagedView(subId = state.activeSubId) {
    const stage = state.els?.stage;
    if (!stage || state.activeModule === FAVORITES_MODULE_ID) return;
    clearPagedView();

    const paged = getLayoutMode() === 'paged' && state.subItems.length > 1;
    if (!paged) return;

    const activeSub = state.subItems.find(x => x.id === subId) || state.subItems[0];
    if (!activeSub) return;
    const primarySub = resolvePrimaryAnchorItem(activeSub.id) || activeSub;

    // 1. 插件自定义「界面设置」页
    if (state.activeModule === 'st-ui-settings') {
        stage.classList.add('is-paged-mode');
        const keepCard = activeSub.el?.closest?.('.st-set-card') || primarySub.el || activeSub.el;
        for (const card of stage.querySelectorAll('.st-set-card')) {
            if (card !== keepCard) card.classList.add('st-ws-paged-hidden');
        }
        return;
    }

    const panel = state.hosted?.node;
    if (!panel || panel.classList.contains('st-ws-mode-tt-assistant')) return;
    stage.classList.add('is-paged-mode');

    const mode = state.hosted.mode;
    revealCollapsedAncestors(activeSub.el);

    // 2. 用户设置：按 4 个独立顶层块切换（子项定位到其所属大块并展开）
    if (mode === 'user-settings') {
        const contentWrap = panel.querySelector('#user-settings-block-content');
        const cols = [
            panel.querySelector('#UI-Theme-Block'),
            panel.querySelector('#UI-Customization'),
            panel.querySelector('#power-user-options-block'),
        ].filter(Boolean);
        const topEls = [...panel.children].filter(c => isHtmlElement(c) && c !== contentWrap);

        if (primarySub.id === 'us-top') {
            if (contentWrap) contentWrap.classList.add('st-ws-paged-hidden');
        } else {
            for (const el of topEls) el.classList.add('st-ws-paged-hidden');
            const targetCol =
                cols.find(col => col === activeSub.el || col.contains(activeSub.el) || col === primarySub.el) || cols[0];
            for (const col of cols) {
                if (col !== targetCol) col.classList.add('st-ws-paged-hidden');
            }
        }
        return;
    }

    // 3. 高级格式化：按 3 个独立列切换（次级大纲同样保活所属列）
    if (mode === 'formatting') {
        const cols = [
            panel.querySelector('#ContextSettings'),
            panel.querySelector('#InstructSettingsColumn'),
            panel.querySelector('#SystemPromptColumn'),
        ].filter(Boolean);
        if (activeSub.kind !== 'tt-assistant') {
            const targetCol =
                cols.find(col => col === activeSub.el || col.contains(activeSub.el) || col === primarySub.el) || cols[0];
            for (const col of cols) {
                if (col !== targetCol) col.classList.add('st-ws-paged-hidden');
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
            c => isHtmlElement(c) && c !== colsWrap && c !== col1 && c !== col2,
        );
        const focusEl = resolveVisualAnchorEl(primarySub.el);

        if (primarySub.id === '__top__') {
            if (colsWrap) colsWrap.classList.add('st-ws-paged-hidden');
            else {
                col1?.classList.add('st-ws-paged-hidden');
                col2?.classList.add('st-ws-paged-hidden');
            }
        } else if (isHtmlElement(focusEl) && panel.contains(focusEl)) {
            for (const el of topEls) el.classList.add('st-ws-paged-hidden');
            hideSiblingsAlongPath(panel, focusEl);
            const drawer = focusEl.classList.contains('inline-drawer')
                ? focusEl
                : focusEl.querySelector(':scope > .inline-drawer') || focusEl.querySelector('.inline-drawer');
            if (isHtmlElement(drawer)) setInlineDrawerOpenState(drawer, true);
        }
        return;
    }

    // 5. AI 响应配置 & 通用抽屉面板：核心区域与分组切页
    const focusEl = resolveVisualAnchorEl(primarySub.el);
    const isStandaloneBlock = el =>
        isHtmlElement(el) &&
        (el.matches('.inline-drawer, details, .st-ws-sec-block, .st-set-card') ||
            el.id === 'completion_prompt_manager' ||
            !el.matches('h3, h4, .standoutHeader, .title_restorable'));

    if (primarySub.id === '__top__' || primarySub.kind === 'anchor-top') {
        for (const item of state.subItems) {
            if (item.kind === 'anchor-sub' || item.id === primarySub.id || !item.el || item.el === panel) continue;
            if (!isStandaloneBlock(item.el)) continue;
            if (!item.el.contains(focusEl || panel)) {
                item.el.classList.add('st-ws-paged-hidden');
            }
        }
    } else if (isHtmlElement(focusEl) && panel.contains(focusEl)) {
        if (isStandaloneBlock(focusEl)) {
            hideSiblingsAlongPath(panel, focusEl);
        } else {
            // 裸标题（无独立容器包装）时不隐藏同一父级下的表单控件，仅隐藏独立的折叠抽屉并滚动聚焦
            for (const block of panel.querySelectorAll('.inline-drawer, details, .st-ws-sec-block, #completion_prompt_manager')) {
                if (isHtmlElement(block) && !block.contains(focusEl)) {
                    block.classList.add('st-ws-paged-hidden');
                }
            }
        }
        if (focusEl.classList.contains('inline-drawer')) {
            setInlineDrawerOpenState(focusEl, true);
        }
    }
}

function setMobMoreMenuOpen(open) {
    const els = state.els;
    if (!els?.mobMoreMenu || !els?.mobMoreBtn) return;
    const next = Boolean(open) && !els.mobMoreWrap?.hidden;
    els.mobMoreMenu.hidden = !next;
    els.mobMoreBtn.classList.toggle('is-open', next);
    els.mobMoreBtn.setAttribute('aria-expanded', next ? 'true' : 'false');
    if (next) {
        positionAnchoredPopover(els.mobMoreMenu, els.mobMoreBtn, {
            align: 'end',
            preferSide: 'bottom',
            gap: 6,
            margin: 8,
            safeBottom: 66,
            maxHeight: 360,
        });
    } else {
        resetAnchoredPopover(els.mobMoreMenu);
    }
}

function syncMobMoreWrapState() {
    const els = state.els;
    if (!els?.mobMoreWrap) return;
    const show = Boolean((els.layoutToggle && !els.layoutToggle.hidden) || (els.expandToggle && !els.expandToggle.hidden));
    els.mobMoreWrap.hidden = !show;
    if (!show) setMobMoreMenuOpen(false);
}

function syncLayoutModeButton() {
    const btn = state.els?.layoutToggle;
    if (!btn) return;
    const show =
        state.subItems.length > 1 &&
        state.activeModule !== 'worldinfo' &&
        state.activeModule !== FAVORITES_MODULE_ID;
    btn.hidden = !show;
    const paged = getLayoutMode() === 'paged';
    if (show) {
        btn.classList.toggle('is-active', paged);
        btn.title = paged ? '切换为平铺滚动' : '切换为分页浏览';
        btn.innerHTML = paged
            ? '<i class="fa-solid fa-bars-staggered"></i><span>平铺</span>'
            : '<i class="fa-regular fa-clone"></i><span>分页</span>';
    }
    const mobItem = state.els?.mobMoreLayout;
    if (mobItem) {
        mobItem.hidden = !show;
        if (show) {
            mobItem.classList.toggle('is-active', paged);
            mobItem.innerHTML = paged
                ? '<i class="fa-solid fa-bars-staggered"></i><span>切换为平铺滚动</span>'
                : '<i class="fa-regular fa-clone"></i><span>切换为分页浏览</span>';
        }
    }
    state.els?.mobMoreBtn?.classList.toggle('has-active', show && paged);
    syncMobMoreWrapState();
}

function collectWorkspaceCollapsibles() {
    const stage = state.els?.stage;
    if (!stage || state.activeModule === 'worldinfo') {
        return { drawers: [], details: [] };
    }
    const rootScope = state.hosted?.node || stage;
    const scopeVisible = isRenderedElement(rootScope, true);

    const drawers = [...rootScope.querySelectorAll('.inline-drawer')].filter(d => {
        if (!isHtmlElement(d) || d.closest('.st-ws-paged-hidden')) return false;
        if (!isRenderedElement(d, scopeVisible)) return false;
        const parts = getInlineDrawerParts(d);
        return Boolean(parts?.toggle);
    });

    const details = [...rootScope.querySelectorAll('details')].filter(det => {
        if (!isHtmlTag(det, 'DETAILS') || det.closest('.st-ws-paged-hidden')) return false;
        if (!isRenderedElement(det, scopeVisible)) return false;
        return Boolean(det.querySelector(':scope > summary'));
    });

    return { drawers, details };
}

function syncExpandAllButton() {
    const btn = state.els?.expandToggle;
    if (!btn) return;
    const mobItem = state.els?.mobMoreExpand;
    if (state.activeModule === 'worldinfo') {
        btn.hidden = true;
        if (mobItem) mobItem.hidden = true;
        syncMobMoreWrapState();
        return;
    }
    const { drawers, details } = collectWorkspaceCollapsibles();
    const total = drawers.length + details.length;
    btn.hidden = total === 0;
    if (mobItem) mobItem.hidden = total === 0;
    if (total === 0) {
        syncMobMoreWrapState();
        return;
    }

    let closedCount = 0;
    for (const d of drawers) {
        if (!isInlineDrawerCurrentlyOpen(d)) closedCount += 1;
    }
    for (const det of details) {
        if (!det.open) closedCount += 1;
    }

    const allExpanded = closedCount === 0;
    btn.classList.toggle('is-active', allExpanded);
    btn.title = allExpanded ? '全部折叠' : '全部展开';
    btn.innerHTML = allExpanded
        ? '<i class="fa-solid fa-angles-up"></i><span>折叠</span>'
        : '<i class="fa-solid fa-angles-down"></i><span>展开</span>';
    if (mobItem) {
        mobItem.classList.toggle('is-active', allExpanded);
        mobItem.innerHTML = allExpanded
            ? '<i class="fa-solid fa-angles-up"></i><span>全部折叠</span>'
            : '<i class="fa-solid fa-angles-down"></i><span>全部展开</span>';
    }
    syncMobMoreWrapState();
}

function toggleAllWorkspaceCollapsibles() {
    const { drawers, details } = collectWorkspaceCollapsibles();
    if (drawers.length + details.length === 0) return;

    const hasClosed = drawers.some(d => !isInlineDrawerCurrentlyOpen(d)) || details.some(det => !det.open);
    const targetOpen = hasClosed;
    const map = loadCollapsedDrawerMap();
    let mapChanged = false;

    for (const d of drawers) {
        setInlineDrawerOpenState(d, targetOpen);
        const key = d.dataset.btuDrawerKey;
        if (key) {
            if (targetOpen) {
                if (Object.hasOwn(map, key)) {
                    delete map[key];
                    mapChanged = true;
                }
            } else {
                map[key] = true;
                mapChanged = true;
            }
        }
    }
    for (const det of details) {
        det.open = targetOpen;
    }
    if (mapChanged) saveCollapsedDrawerMap();

    syncExpandAllButton();
    if (state.hosted?.node) {
        scheduleRefreshHostedAnchors();
    } else {
        scheduleScrollSpy();
    }
}

function isIgnorableNode(el) {
    if (!isHtmlElement(el)) return true;
    const tag = el.tagName.toUpperCase();
    if (['TEMPLATE', 'SCRIPT', 'STYLE', 'LINK', 'META', 'BR', 'HR'].includes(tag)) return true;
    if (el.hidden || /_template$/i.test(el.id || '')) return true;
    if (el.style.display === 'none') return true;
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden') return true;
    if (el.children.length === 0 && el.textContent.trim().length === 0) return true;
    return false;
}

/* 兼容契约 #5：保留 getClientRects() 过滤隐藏页签，同时穿透 TauriTavern 的 display:contents 扩展容器 */
function isRenderedElement(el, scopeVisible = true) {
    if (!isHtmlElement(el) || isIgnorableNode(el)) return false;
    if (!scopeVisible) return true;
    if (el.getClientRects().length > 0) return true;
    if (getComputedStyle(el).display !== 'contents') return false;
    for (const child of el.children) {
        if (isHtmlElement(child) && isRenderedElement(child, true)) return true;
    }
    return false;
}

function resolveVisualAnchorEl(el) {
    if (!isHtmlElement(el)) return el;
    let cur = el;
    let depth = 0;
    while (isHtmlElement(cur) && depth < 5 && getComputedStyle(cur).display === 'contents') {
        const directDrawer = [...cur.children].find(
            c => isHtmlElement(c) && !isIgnorableNode(c) && c.classList.contains('inline-drawer'),
        );
        const next =
            directDrawer ||
            [...cur.children].find(c => isHtmlElement(c) && !isIgnorableNode(c) && (c.getClientRects().length > 0 || getComputedStyle(c).display === 'contents'));
        if (!next) break;
        cur = next;
        depth += 1;
    }
    return cur;
}

function getRenderedRect(el) {
    const target = resolveVisualAnchorEl(el);
    return isHtmlElement(target) ? target.getBoundingClientRect() : { top: 0, bottom: 0, left: 0, right: 0 };
}

function readCleanLabelText(node, maxLen = 36) {
    if (!isHtmlElement(node)) return '';
    const clone = node.cloneNode(true);
    if (isHtmlElement(clone)) {
        for (const junk of clone.querySelectorAll(
            '.inline-drawer-content, .inline-drawer-icon, button, .menu_button, .right_menu_button, .notes-link, .fa, i, svg, select, input, textarea',
        )) {
            junk.remove();
        }
    }
    let txt = String(clone.textContent ?? '')
        .replace(/\s+/g, ' ')
        .replace(/[:：]\s*$/, '')
        .trim();
    if (!txt) {
        txt = String(node.textContent ?? '')
            .replace(/\s+/g, ' ')
            .replace(/[:：]\s*$/, '')
            .trim();
    }
    return txt ? txt.slice(0, maxLen) : '';
}

function readToggleTitle(toggle, maxLen = 36) {
    if (!isHtmlElement(toggle)) return '';
    const toggleCandidates = [
        toggle.querySelector('b'),
        toggle.querySelector('strong'),
        toggle.querySelector('h3, h4'),
        toggle.querySelector('span:not(.inline-drawer-icon)'),
        toggle,
    ];
    for (const c of toggleCandidates) {
        if (!c) continue;
        const txt = readCleanLabelText(c, maxLen);
        if (txt) return txt;
    }
    return '';
}

function extractCleanTitle(el, fallback = '未命名分组') {
    if (!isHtmlElement(el)) return fallback;
    const directToggle = el.querySelector(':scope > .inline-drawer-toggle');
    if (directToggle) {
        const txt = readToggleTitle(directToggle, 36);
        if (txt) return txt;
    }
    const directCandidates = [
        el.querySelector(':scope > summary'),
        el.querySelector(':scope > .st-set-card-head .st-set-card-h'),
        el.querySelector('.st-set-card-h'),
        el.querySelector('.st-modern-card-title'),
        el.querySelector(':scope > .standoutHeader, :scope > .title_restorable'),
        el.querySelector(':scope > h3, :scope > h4'),
    ];
    for (const c of directCandidates) {
        if (!c) continue;
        const txt = readCleanLabelText(c, 36);
        if (txt) return txt;
    }
    const firstToggle = el.querySelector('.inline-drawer-toggle');
    if (firstToggle && firstToggle !== directToggle) {
        const txt = readToggleTitle(firstToggle, 36);
        if (txt) return txt;
    }
    const fallbackCandidates = [
        el.querySelector('summary'),
        el.querySelector('.standoutHeader, h3, h4'),
    ];
    for (const c of fallbackCandidates) {
        if (!c) continue;
        const txt = readCleanLabelText(c, 36);
        if (txt) return txt;
    }
    return fallback;
}

const READABLE_ALNUM_RE = /[\p{L}\p{N}]/u;
const EXT_TITLE_SKIP_ANCESTOR_SEL =
    'button, .menu_button, .right_menu_button, .inline-drawer-content, .popup, dialog, input, select, textarea, script, style, noscript, template, svg, i, .fa';

function cleanExtensionTitleText(raw, maxLen = 36) {
    const txt = String(raw ?? '')
        .replace(/\s+/g, ' ')
        .replace(/[:：]\s*$/, '')
        .trim();
    return txt ? txt.slice(0, maxLen) : '';
}

function isNodeVisibleWithin(node, stopRoot, scopeVisible) {
    let cur = node;
    while (cur && cur !== stopRoot) {
        if (isHtmlElement(cur)) {
            if (isIgnorableNode(cur)) return false;
            if (scopeVisible && cur.getClientRects().length === 0 && getComputedStyle(cur).display !== 'contents') {
                return false;
            }
        }
        cur = cur.parentElement;
    }
    return true;
}

function hasVisibleBlockChildren(el) {
    if (!isHtmlElement(el) || el.children.length < 2) return false;
    let blockCount = 0;
    for (const c of el.children) {
        if (!isHtmlElement(c) || isIgnorableNode(c)) continue;
        const d = getComputedStyle(c).display;
        if (d === 'block' || d === 'flex' || d === 'grid' || d === 'list-item' || d === 'table') {
            blockCount += 1;
            if (blockCount >= 2) return true;
        }
    }
    return false;
}

function extractTitleFromShadowOrSubtree(root, hostEl, scopeVisible) {
    if (!root) return '';
    const isShadow = root !== hostEl;

    // Tier 1 扩展：标准标题（含 Shadow DOM 内抽屉/标题，及 h1/h2/h5/h6/legend）
    if (isShadow) {
        const shToggle = root.querySelector('.inline-drawer-toggle');
        if (shToggle && isNodeVisibleWithin(shToggle, root, scopeVisible)) {
            const txt = readToggleTitle(shToggle, 36);
            if (txt) return txt;
        }
        for (const c of root.querySelectorAll('summary, .standoutHeader, .title_restorable, h1, h2, h3, h4, h5, h6, legend')) {
            if (!isHtmlElement(c) || c.closest(EXT_TITLE_SKIP_ANCESTOR_SEL)) continue;
            if (!isNodeVisibleWithin(c, root, scopeVisible)) continue;
            const txt = readCleanLabelText(c, 36);
            if (txt && READABLE_ALNUM_RE.test(txt)) return txt;
        }
    } else {
        for (const c of root.querySelectorAll('h1, h2, h5, h6, legend')) {
            if (!isHtmlElement(c) || c.closest(EXT_TITLE_SKIP_ANCESTOR_SEL)) continue;
            if (!isNodeVisibleWithin(c, root, scopeVisible)) continue;
            const txt = readCleanLabelText(c, 36);
            if (txt && READABLE_ALNUM_RE.test(txt)) return txt;
        }
    }

    // Tier 2：自定义卡片中的语义标题节点（排除 subtitle 等副标题类与按钮/抽屉内容）
    const semanticNodes = root.querySelectorAll(
        '[class*="title" i], [class*="heading" i], [class*="name" i], header, b, strong',
    );
    for (const node of semanticNodes) {
        if (!isHtmlElement(node) || node === hostEl) continue;
        if (node.closest(EXT_TITLE_SKIP_ANCESTOR_SEL)) continue;
        if (!isNodeVisibleWithin(node, root, scopeVisible)) continue;
        const cls = typeof node.className === 'string' ? node.className : '';
        if (/\bsub[-_]?title\b|subtitle/i.test(cls)) continue;
        if (hasVisibleBlockChildren(node)) continue;
        const txt = readCleanLabelText(node, 36);
        if (txt && READABLE_ALNUM_RE.test(txt)) return txt;
    }

    // Tier 3：无语义类的框架/内联样式卡片，按文档序取首个可见非交互首行标题文本（不串副标题/按钮）
    const doc = hostEl.ownerDocument || document;
    if (typeof doc.createTreeWalker === 'function') {
        const walker = doc.createTreeWalker(root, NodeFilter.SHOW_TEXT);
        let textNode = walker.nextNode();
        while (textNode) {
            const raw = cleanExtensionTitleText(textNode.nodeValue, 60);
            if (raw && READABLE_ALNUM_RE.test(raw)) {
                const parent = textNode.parentElement;
                if (
                    isHtmlElement(parent) &&
                    !parent.closest(EXT_TITLE_SKIP_ANCESTOR_SEL) &&
                    isNodeVisibleWithin(parent, root, scopeVisible)
                ) {
                    if (parent !== hostEl && !hasVisibleBlockChildren(parent)) {
                        const parentTxt = readCleanLabelText(parent, 36);
                        if (parentTxt && READABLE_ALNUM_RE.test(parentTxt)) return parentTxt;
                    }
                    return raw.slice(0, 36);
                }
            }
            textNode = walker.nextNode();
        }
    }

    return '';
}

function extractExtensionBlockTitle(el, scopeVisible = true) {
    if (!isHtmlElement(el)) return '';

    // Tier 1（优先沿用原 extractCleanTitle，保证既有扩展标题与持久化键 100% 不变）
    const std = extractCleanTitle(el, '');
    if (std) return std;

    const fromLight = extractTitleFromShadowOrSubtree(el, el, scopeVisible);
    if (fromLight) return fromLight;

    if (el.shadowRoot) {
        const fromShadow = extractTitleFromShadowOrSubtree(el.shadowRoot, el, scopeVisible);
        if (fromShadow) return fromShadow;
    }

    // Tier 4：纯按钮 / 图片 / 可访问性属性兜底（绝不回退裸 el.id）
    const attrLabel = cleanExtensionTitleText(el.getAttribute('aria-label') || el.getAttribute('title'), 36);
    if (attrLabel && READABLE_ALNUM_RE.test(attrLabel)) return attrLabel;

    const roots = el.shadowRoot ? [el, el.shadowRoot] : [el];
    for (const root of roots) {
        const img = root.querySelector?.('img[alt]');
        if (isHtmlElement(img) && isNodeVisibleWithin(img, root, scopeVisible)) {
            const alt = cleanExtensionTitleText(img.getAttribute('alt'), 36);
            if (alt && READABLE_ALNUM_RE.test(alt)) return alt;
        }
        const actionEl =
            root === el && el.matches('button, .menu_button, a')
                ? el
                : root.querySelector?.('button, .menu_button, a');
        if (isHtmlElement(actionEl) && isNodeVisibleWithin(actionEl, root, scopeVisible)) {
            const btnClone = actionEl.cloneNode(true);
            if (isHtmlElement(btnClone)) {
                for (const junk of btnClone.querySelectorAll('i, .fa, svg')) junk.remove();
            }
            const btnTxt = cleanExtensionTitleText(btnClone.textContent || actionEl.getAttribute('aria-label') || actionEl.getAttribute('title'), 36);
            if (btnTxt && READABLE_ALNUM_RE.test(btnTxt)) return btnTxt;
        }
    }

    return '';
}

function releaseHostedPanel() {
    clearTimeout(state.refreshAnchorsTimer);
    state.refreshAnchorsTimer = 0;
    if (state.hostedObserver) {
        state.hostedObserver.disconnect();
        state.hostedObserver = null;
    }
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
        if (state.els.mobTabs) delete state.els.mobTabs.dataset.btuTabSig;
    }
    state.subItems = [];
    state.activeSubId = null;
    state.subQuery = '';
}

/* ------------------------------------------------------------------ */
/* 顶层 & 次级大纲统一抽取（自底向上 + display:contents 穿透）            */
/* ------------------------------------------------------------------ */

function collectTopLevelVisibleDrawers(panel, scopeVisible = isRenderedElement(panel, true)) {
    if (!isHtmlElement(panel)) return [];
    return [...panel.querySelectorAll('.inline-drawer')].filter(d => {
        if (!isRenderedElement(d, scopeVisible)) return false;
        const anc = d.parentElement?.closest('.inline-drawer');
        if (anc && panel.contains(anc)) return false;
        const parts = getInlineDrawerParts(d);
        return Boolean(parts?.toggle && readCleanLabelText(parts.toggle));
    });
}

function applyDrawerExpandMemory(panel, moduleId, { onlyNew = false } = {}) {
    const drawers = collectTopLevelVisibleDrawers(panel);
    const map = loadCollapsedDrawerMap();
    drawers.forEach((d, idx) => {
        if (onlyNew && d.dataset.btuDrawerKey) return;
        const key = getDrawerMemoryKey(moduleId, d, idx);
        d.dataset.btuDrawerKey = key;
        const shouldCollapse = map[key] === true;
        setInlineDrawerOpenState(d, !shouldCollapse);
    });
}

function collectSubHeadings(container, { scopeVisible = true, parentLabel = '', maxItems = 24 } = {}) {
    if (!isHtmlElement(container)) return [];
    const results = [];
    const seenEl = new Set();
    const seenLabels = new Set();
    if (parentLabel) seenLabels.add(parentLabel.toLowerCase());

    const containerParts = container.classList.contains('inline-drawer') ? getInlineDrawerParts(container) : null;
    const containerToggle = containerParts?.toggle || null;

    const candidates = container.querySelectorAll('.inline-drawer, details, .standoutHeader, .title_restorable, .st-set-subhead, h3, h4');
    for (const raw of candidates) {
        if (results.length >= maxItems) break;
        if (!isHtmlElement(raw)) continue;
        if (raw === container || seenEl.has(raw)) continue;
        if (!isRenderedElement(raw, scopeVisible)) continue;
        if (containerToggle && containerToggle.contains(raw)) continue;

        // 若某次级抽屉已是容器的子抽屉，则不越级透出该子抽屉更深层的子标题，保持清晰的两级大纲树
        const nearestDrawer = raw.closest('.inline-drawer');
        if (nearestDrawer && nearestDrawer !== container && container.contains(nearestDrawer)) {
            if (raw !== nearestDrawer) continue;
            const upperDrawer = nearestDrawer.parentElement?.closest('.inline-drawer');
            if (upperDrawer && upperDrawer !== container && container.contains(upperDrawer)) continue;
        }

        // 跳过按钮/弹窗/卡牌头部装饰，避免噪音进入大纲
        if (raw.closest('button, .menu_button, .right_menu_button, .popup, .st-set-card-head')) continue;
        if (raw.classList.contains('inline-drawer-toggle')) continue;
        if (!raw.classList.contains('inline-drawer')) {
            const parentDrawerToggle = raw.closest('.inline-drawer-toggle');
            if (parentDrawerToggle && parentDrawerToggle !== containerToggle) continue;
        }

        // 若同一块同时有 .standoutHeader/.title_restorable 与 h3/h4 嵌套，合并为一个节点
        const outerWrap = raw.matches('h3, h4')
            ? raw.closest('.standoutHeader, .title_restorable')
            : null;
        if (outerWrap && container.contains(outerWrap) && seenEl.has(outerWrap)) continue;

        // 避免采集嵌套在普通 range-block 单项滑块中的非标题文本
        if (!raw.matches('.inline-drawer, details, .standoutHeader, .st-set-subhead') && raw.closest('.range-block-range')) {
            continue;
        }

        const anchorEl = resolveVisualAnchorEl(raw);
        let label = '';
        if (raw.classList.contains('inline-drawer')) {
            const parts = getInlineDrawerParts(raw);
            if (!parts?.toggle) continue;
            label = readCleanLabelText(parts.toggle, 36);
        } else if (isHtmlTag(raw, 'DETAILS')) {
            const sum = raw.querySelector(':scope > summary');
            if (!sum || !isRenderedElement(sum, scopeVisible)) continue;
            label = readCleanLabelText(sum, 36);
        } else {
            label = readCleanLabelText(raw, 36);
        }

        if (!label) continue;
        const norm = label.toLowerCase();
        if (seenLabels.has(norm)) continue;

        seenEl.add(raw);
        if (outerWrap) seenEl.add(outerWrap);
        seenLabels.add(norm);
        results.push({ label, el: anchorEl });
    }
    return results;
}

function appendPrimaryWithSubs(groups, { id, label, kind = 'anchor', el, scopeVisible = true, withSubs = true }) {
    const visualEl = resolveVisualAnchorEl(el);
    groups.push({
        primary: { id, label, kind, el: visualEl },
        subs: withSubs
            ? collectSubHeadings(visualEl, { scopeVisible, parentLabel: label }).map((s, idx) => ({
                  id: `${id}-sub-${idx}`,
                  label: s.label,
                  kind: 'anchor-sub',
                  el: s.el,
              }))
            : [],
    });
}

function flattenSortedGroups(topItem, groups, scopeVisible = true) {
    if (groups.length > 1 && scopeVisible) {
        groups.sort((a, b) => getRenderedRect(a.primary.el).top - getRenderedRect(b.primary.el).top);
    }
    const items = topItem ? [topItem] : [];
    for (const g of groups) {
        items.push(g.primary, ...g.subs);
    }
    return items;
}

/* ------------------------------------------------------------------ */
/* 锚点目录构建器（覆盖全量一级与次级大纲，按从上到下顺序输出）          */
/* ------------------------------------------------------------------ */

function buildUserSettingsAnchors(panel, scopeVisible = isRenderedElement(panel, true)) {
    const items = [];
    const col1 = panel.querySelector('#UI-Theme-Block');
    const col2 = panel.querySelector('#UI-Customization');
    const col3 = panel.querySelector('#power-user-options-block');
    const contentWrap = panel.querySelector('#user-settings-block-content');
    const topEls = [...panel.children].filter(
        c => isHtmlElement(c) && c !== contentWrap && isRenderedElement(c, scopeVisible),
    );

    if (topEls.length > 0) {
        const hasTauriSettings = Boolean(panel.querySelector('#tauritavern_settings_button'));
        items.push({
            id: 'us-top',
            label: hasTauriSettings ? 'TauriTavern 设置与语言' : '语言、账号与搜索',
            kind: 'anchor-top',
            el: topEls[0],
        });
    }

    const colSpecs = [
        { el: col1, id: 'us-theme', label: 'UI 主题与外观' },
        { el: col2, id: 'us-char', label: '角色与其他设置' },
        { el: col3, id: 'us-chat', label: '聊天与消息处理' },
    ];
    for (const spec of colSpecs) {
        if (!spec.el || !isRenderedElement(spec.el, scopeVisible)) continue;
        spec.el.classList.add('st-ws-sec-block');
        spec.el.dataset.btuSecTitle = spec.label;
        items.push({ id: spec.id, label: spec.label, kind: 'anchor', el: spec.el });
        const subs = collectSubHeadings(spec.el, { scopeVisible, parentLabel: spec.label });
        subs.forEach((s, i) => {
            items.push({ id: `${spec.id}-d${i}`, label: s.label, kind: 'anchor-sub', el: s.el });
        });
    }
    return items;
}

function buildFormattingAnchors(panel, scopeVisible = isRenderedElement(panel, true)) {
    const items = [];
    const ttAssistant = panel.querySelector(':scope > #tt-assistant');
    if (ttAssistant) {
        items.push({ id: 'af-tt-assistant', label: '应用助手 (TauriTavern)', kind: 'tt-assistant', el: ttAssistant });
    }
    const colSpecs = [
        { el: panel.querySelector('#ContextSettings'), id: 'af-ctx', label: '上下文模板' },
        { el: panel.querySelector('#InstructSettingsColumn'), id: 'af-inst', label: '指令模式' },
        { el: panel.querySelector('#SystemPromptColumn'), id: 'af-sys', label: '系统提示词与停止词' },
    ];

    if (colSpecs[0].el) {
        colSpecs[0].el.parentElement?.classList.add('st-ws-stack-cols');
    }
    for (const spec of colSpecs) {
        if (!spec.el || !isRenderedElement(spec.el, scopeVisible)) continue;
        spec.el.classList.add('st-ws-sec-block');
        spec.el.dataset.btuSecTitle = spec.label;
        items.push({ id: spec.id, label: spec.label, kind: 'anchor', el: spec.el });
        const subs = collectSubHeadings(spec.el, { scopeVisible, parentLabel: spec.label });
        subs.forEach((s, i) => {
            items.push({ id: `${spec.id}-sub${i}`, label: s.label, kind: 'anchor-sub', el: s.el });
        });
    }
    return items;
}

function buildAiConfigAnchors(panel, scopeVisible = isRenderedElement(panel, true)) {
    const topItem = { id: '__top__', label: '预设与采样参数', kind: 'anchor-top', el: panel };
    const groups = [];
    const seenPrimaryEls = new Set();
    const seenLabels = new Set(['预设与采样参数']);

    // 1. 顶层可见 .inline-drawer 及其内部次级分组
    const drawers = collectTopLevelVisibleDrawers(panel, scopeVisible);
    drawers.forEach((d, i) => {
        const label = extractCleanTitle(d, `高级参数 ${i + 1}`);
        seenPrimaryEls.add(d);
        seenLabels.add(label.toLowerCase());
        appendPrimaryWithSubs(groups, { id: `ai-sec-${i}`, label, el: d, scopeVisible });
    });

    // 2. OpenAI 提示词条目列表
    const promptMgr = panel.querySelector('#completion_prompt_manager');
    if (isHtmlElement(promptMgr) && isRenderedElement(promptMgr, scopeVisible)) {
        promptMgr.classList.add('st-ws-sec-block');
        promptMgr.dataset.btuSecTitle = '提示词列表';
        seenPrimaryEls.add(promptMgr);
        seenLabels.add('提示词列表');
        appendPrimaryWithSubs(groups, {
            id: 'ai-prompts',
            label: '提示词列表',
            el: promptMgr,
            scopeVisible,
            withSubs: false,
        });
    }

    // 3. Text Completion / Kobold / NovelAI 等模式下，采样区直接平铺的 <h4> / .standoutHeader 小节
    const samplerHeads = panel.querySelectorAll('h4, .standoutHeader');
    let extraIdx = 0;
    for (const h of samplerHeads) {
        if (!isHtmlElement(h) || !isRenderedElement(h, scopeVisible)) continue;
        if (h.closest('.inline-drawer, #respective-presets-block, #completion_prompt_manager, #range_block_openai, button, .menu_button, .range-block-range')) {
            continue;
        }
        const label = readCleanLabelText(h, 36);
        if (!label || seenLabels.has(label.toLowerCase())) continue;
        if (seenPrimaryEls.has(h)) continue;
        seenPrimaryEls.add(h);
        seenLabels.add(label.toLowerCase());
        appendPrimaryWithSubs(groups, {
            id: `ai-blk-${++extraIdx}`,
            label,
            el: h,
            scopeVisible,
            withSubs: false,
        });
    }

    return flattenSortedGroups(topItem, groups, scopeVisible);
}

function collectTopLevelExtensionBlocks(col, scopeVisible = true) {
    const blocks = [];
    const pushUnwrapped = (node, depth = 0) => {
        if (!isRenderedElement(node, scopeVisible)) return;

        // 严格依据真实计算样式 display:contents 穿透透明预留槽，不再按 .extension_container 类名盲猜
        if (depth < 4 && getComputedStyle(node).display === 'contents') {
            const visibleKids = [...node.children].filter(c => isRenderedElement(c, scopeVisible));
            if (visibleKids.length === 0) return;
            if (visibleKids.length === 1) {
                pushUnwrapped(visibleKids[0], depth + 1);
                return;
            }
            const directDrawers = visibleKids.filter(
                c => c.classList.contains('inline-drawer') || Boolean(c.querySelector(':scope > .inline-drawer')),
            );
            const hasBareHeading = visibleKids.some(c => c.matches('h1, h2, h3, h4, h5, h6'));
            if (directDrawers.length > 1 || !hasBareHeading) {
                for (const kid of visibleKids) {
                    pushUnwrapped(kid, depth + 1);
                }
                return;
            }
            blocks.push(resolveVisualAnchorEl(node));
            return;
        }

        // 兼容酒馆助手等按 [script_id] 包裹多个同级 .inline-drawer 的容器
        if (node.hasAttribute('script_id')) {
            const directDrawers = [...node.children].filter(
                c =>
                    isRenderedElement(c, scopeVisible) &&
                    (c.classList.contains('inline-drawer') || Boolean(c.querySelector(':scope > .inline-drawer'))),
            );
            if (directDrawers.length > 1) {
                for (const sub of directDrawers) {
                    blocks.push(resolveVisualAnchorEl(sub));
                }
                return;
            }
        }

        blocks.push(node);
    };

    for (const child of [...col.children]) {
        pushUnwrapped(child, 0);
    }
    return blocks;
}

function buildExtensionsAnchors(panel, scopeVisible = isRenderedElement(panel, true)) {
    const topItem = { id: '__top__', label: '扩展管理与总览', kind: 'anchor-top', el: panel };
    const cols = [panel.querySelector('#extensions_settings'), panel.querySelector('#extensions_settings2')].filter(Boolean);
    if (cols[0]?.parentElement && cols[0].parentElement !== panel) {
        cols[0].parentElement.classList.add('st-ws-stack-cols');
    }

    const shouldTagExtItems = panel.classList.contains('st-ws-mode-ext');
    if (shouldTagExtItems) {
        for (const old of panel.querySelectorAll('[data-btu-ext-item]')) {
            delete old.dataset.btuExtItem;
        }
    }

    const groups = [];
    const seenEls = new Set();
    let idx = 0;

    for (const col of cols) {
        if (!isRenderedElement(col, scopeVisible)) continue;
        const blocks = collectTopLevelExtensionBlocks(col, scopeVisible);
        for (const block of blocks) {
            const targetEl = resolveVisualAnchorEl(block);
            if (!isHtmlElement(targetEl) || seenEls.has(targetEl)) continue;
            seenEls.add(targetEl);
            if (shouldTagExtItems) {
                targetEl.dataset.btuExtItem = '1';
            }
            const label =
                extractExtensionBlockTitle(targetEl, scopeVisible) ||
                (block !== targetEl ? extractExtensionBlockTitle(block, scopeVisible) : '');
            if (!label) continue;
            appendPrimaryWithSubs(groups, { id: `ext-${++idx}`, label, el: targetEl, scopeVisible });
        }
    }

    const items = [topItem];
    for (const g of groups) {
        items.push(g.primary, ...g.subs);
    }
    return items;
}

function resolveDedicatedSectionContainer(headingEl, panel) {
    const parent = headingEl?.parentElement;
    if (!isHtmlElement(parent) || parent === panel || !panel.contains(parent)) return headingEl;
    if (parent.matches('form, .drawer-content, .flexFlowColumn.drawer-content')) return headingEl;
    if (parent.classList.contains('inline-drawer') || parent.classList.contains('st-set-card')) return parent;
    const siblingHeadings = parent.querySelectorAll(':scope > h3, :scope > h4, :scope > .standoutHeader, :scope > .inline-drawer');
    if (siblingHeadings.length === 1 && parent.children.length <= 6) {
        return parent;
    }
    return headingEl;
}

function buildGenericDrawerAnchors(panel, baseLabel, scopeVisible = isRenderedElement(panel, true)) {
    const topItem = { id: '__top__', label: baseLabel, kind: 'anchor-top', el: panel };
    const groups = [];
    const drawers = collectTopLevelVisibleDrawers(panel, scopeVisible);
    const seenLabels = new Set([String(baseLabel || '').toLowerCase()]);
    const seenEls = new Set();

    drawers.forEach((d, i) => {
        const label = extractCleanTitle(d, `分组 ${i + 1}`);
        seenEls.add(d);
        seenLabels.add(label.toLowerCase());
        appendPrimaryWithSubs(groups, { id: `gen-sec-${i}`, label, el: d, scopeVisible });
    });

    // 同时抽取独立可见的 <details> 与结构化标题（覆盖 API 连接 / 用户设定 / 原生角色管理 / 背景等无抽屉页面）
    let extraIdx = 0;
    const structuralNodes = panel.querySelectorAll('details, .standoutHeader, .title_restorable, h3, h4');
    for (const raw of structuralNodes) {
        if (!isHtmlElement(raw) || !isRenderedElement(raw, scopeVisible)) continue;
        if (raw.closest('.inline-drawer, button, .menu_button, .right_menu_button, .popup, .range-block-range')) continue;
        if (drawers.some(d => d.contains(raw))) continue;
        if (raw.matches('h3, h4')) {
            const outer = raw.closest('.standoutHeader, .title_restorable');
            if (outer && seenEls.has(outer)) continue;
        }
        const label = isHtmlTag(raw, 'DETAILS')
            ? readCleanLabelText(raw.querySelector(':scope > summary'), 36)
            : readCleanLabelText(raw, 36);
        if (!label) continue;
        const norm = label.toLowerCase();
        if (seenLabels.has(norm) || norm === 'api' && baseLabel === 'API 连接') continue;

        const targetEl = isHtmlTag(raw, 'DETAILS') ? raw : resolveDedicatedSectionContainer(raw, panel);
        if (seenEls.has(targetEl)) continue;
        seenEls.add(raw);
        seenEls.add(targetEl);
        seenLabels.add(norm);
        appendPrimaryWithSubs(groups, {
            id: `gen-blk-${++extraIdx}`,
            label,
            el: targetEl,
            scopeVisible,
            withSubs: targetEl !== raw && !targetEl.matches('h3, h4'),
        });
    }

    if (groups.length === 0) return [];
    return flattenSortedGroups(topItem, groups, scopeVisible);
}

function buildCustomSettingsAnchors(stage) {
    const cards = [...stage.querySelectorAll('.st-set-card')];
    const items = [];
    cards.forEach((card, i) => {
        const cardTitle = extractCleanTitle(card, `设置分组 ${i + 1}`);
        const cardId = `set-sec-${i}`;
        items.push({
            id: cardId,
            label: cardTitle,
            kind: i === 0 ? 'anchor-top' : 'anchor',
            el: card,
        });
        const subs = collectSubHeadings(card, { scopeVisible: true, parentLabel: cardTitle });
        subs.forEach((s, j) => {
            items.push({ id: `${cardId}-sub-${j}`, label: s.label, kind: 'anchor-sub', el: s.el });
        });
    });
    return items;
}

function buildAnchorsByMode(moduleId, panel, mode, scopeVisible = true) {
    if (mode === 'extensions') return buildExtensionsAnchors(panel, scopeVisible);
    if (mode === 'user-settings') return buildUserSettingsAnchors(panel, scopeVisible);
    if (mode === 'formatting') return buildFormattingAnchors(panel, scopeVisible);
    if (mode === 'ai-config') return buildAiConfigAnchors(panel, scopeVisible);
    if (mode === 'generic') return buildGenericDrawerAnchors(panel, getModuleInfo(moduleId).title, scopeVisible);
    return [];
}

/* ------------------------------------------------------------------ */
/* 锚点定位 + ScrollSpy 高亮联动                                        */
/* ------------------------------------------------------------------ */

function scrollListItemIntoViewLocal(list, itemEl) {
    if (!isHtmlElement(list) || !isHtmlElement(itemEl)) return;
    if (isMobileWorkspaceViewport() && !state.root?.classList.contains('is-sub-drawer-open')) return;
    const listRect = list.getBoundingClientRect();
    const itemRect = itemEl.getBoundingClientRect();
    if (listRect.height <= 0 || itemRect.height <= 0) return;
    if (itemRect.top < listRect.top) {
        list.scrollTop = Math.max(0, list.scrollTop - (listRect.top - itemRect.top) - 6);
    } else if (itemRect.bottom > listRect.bottom) {
        list.scrollTop += itemRect.bottom - listRect.bottom + 6;
    }
}

function syncActiveSubHighlight(subId, { scrollSidebar = false, scrollMobTabs = false } = {}) {
    if (!subId) return;
    const changed = state.activeSubId !== subId;
    state.activeSubId = subId;

    const list = state.els?.subList;
    if (list) {
        let activeRow = null;
        for (const row of list.querySelectorAll('.st-ws-sub-row[data-sub-id]')) {
            const on = row.dataset.subId === subId;
            row.classList.toggle('is-active', on);
            row.querySelector('.st-ws-sub-item')?.classList.toggle('is-active', on);
            if (on) activeRow = row;
        }
        if (scrollSidebar && changed && activeRow) {
            scrollListItemIntoViewLocal(list, activeRow);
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
            if (isHtmlElement(returnBtn)) returnBtn.click();
            else panel.dataset.ttAssistant = 'assistant';
        }
    } else if (panel.dataset.ttAssistant === 'assistant') {
        const advBtn = panel.querySelector('#tt-assistant .ttia-advanced');
        if (isHtmlElement(advBtn)) advBtn.click();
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
    const focusEl = resolveVisualAnchorEl(sub.el);
    if (isHtmlElement(focusEl)) {
        focusEl.classList.remove('st-ws-sec-collapsed');
        focusEl.closest?.('.st-ws-sec-collapsed')?.classList.remove('st-ws-sec-collapsed');
    }
    revealCollapsedAncestors(focusEl);
    if (isHtmlElement(focusEl)) {
        const innerDrawer = focusEl.classList.contains('inline-drawer')
            ? focusEl
            : focusEl.querySelector(':scope > .inline-drawer') || focusEl.querySelector('.inline-drawer');
        if (isHtmlElement(innerDrawer) && (sub.hidden || sub.groupHidden)) {
            setInlineDrawerOpenState(innerDrawer, true);
        }
    }

    if (getLayoutMode() === 'paged') {
        applyPagedView(subId);
        if (isHtmlElement(focusEl) && focusEl !== panel && (sub.kind === 'anchor-sub' || focusEl.matches('h3, h4, .standoutHeader, .title_restorable'))) {
            const stageRect = stage.getBoundingClientRect();
            const targetRect = getRenderedRect(focusEl);
            stage.scrollTop = Math.max(0, stage.scrollTop + (targetRect.top - stageRect.top) - 14);
        } else {
            stage.scrollTop = 0;
        }
        syncExpandAllButton();
        return;
    }

    if (sub.pinnedTop || !focusEl || focusEl === panel) {
        stage.scrollTo({ top: 0, behavior: 'smooth' });
        syncExpandAllButton();
        return;
    }

    const stageRect = stage.getBoundingClientRect();
    const targetRect = getRenderedRect(focusEl);
    const targetTop = Math.max(0, stage.scrollTop + (targetRect.top - stageRect.top) - 14);
    stage.scrollTo({ top: targetTop, behavior: 'smooth' });

    // 轻柔高亮目标分组边框，方便视觉落焦
    focusEl.classList.remove('st-ws-anchor-flash');
    void focusEl.offsetWidth;
    focusEl.classList.add('st-ws-anchor-flash');
    window.setTimeout(() => focusEl?.classList?.remove('st-ws-anchor-flash'), 900);
    syncExpandAllButton();
}

function updateScrollSpy() {
    state.scrollSpyRaf = 0;
    if (!state.mounted || !state.els?.stage || state.subItems.length < 2) return;
    if (state.activeModule === FAVORITES_MODULE_ID) return;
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
    let bestTop = -Infinity;

    for (const item of anchors) {
        if (!item.el?.isConnected || !isRenderedElement(item.el, true)) continue;
        const rect = getRenderedRect(item.el);
        if (rect.top <= threshold && rect.top >= bestTop) {
            bestTop = rect.top;
            bestId = item.id;
        }
    }

    syncActiveSubHighlight(bestId, { scrollSidebar: true, scrollMobTabs: true });
}

function scheduleScrollSpy() {
    if (state.scrollSpyRaf) return;
    state.scrollSpyRaf = requestAnimationFrame(updateScrollSpy);
}

function areAnchorsEqual(a, b) {
    if (a.length !== b.length) return false;
    for (let i = 0; i < a.length; i++) {
        if (
            a[i].id !== b[i].id ||
            a[i].key !== b[i].key ||
            a[i].label !== b[i].label ||
            a[i].kind !== b[i].kind ||
            a[i].hidden !== b[i].hidden ||
            a[i].el !== b[i].el
        ) {
            return false;
        }
    }
    return true;
}

function syncCurrentStageLayout() {
    if (!state.els?.stage || state.activeModule === FAVORITES_MODULE_ID || state.activeModule === 'worldinfo') {
        return;
    }
    if (state.activeModule === 'st-ui-settings') {
        const page = state.els.stage.querySelector('.st-set-page');
        if (isHtmlElement(page)) {
            syncStageOrderAndHidden({
                scope: page,
                mode: 'custom-settings',
                items: state.subItems,
                setDrawerOpen: setInlineDrawerOpenState,
            });
        }
        return;
    }
    if (state.hosted?.node) {
        syncStageOrderAndHidden({
            scope: state.hosted.node,
            mode: state.hosted.mode,
            items: state.subItems,
            setDrawerOpen: setInlineDrawerOpenState,
        });
    }
}

function restoreBlockExpandOnUnhide(item) {
    const el = resolveVisualAnchorEl(item?.el);
    if (!isHtmlElement(el)) return;
    el.classList.remove('st-ws-sec-collapsed');
    if (isHtmlTag(el, 'DETAILS')) {
        el.open = true;
        return;
    }
    const drawer = el.classList.contains('inline-drawer')
        ? el
        : el.querySelector(':scope > .inline-drawer') || el.querySelector('.inline-drawer');
    if (isHtmlElement(drawer) && !el.classList.contains('st-ws-sec-block')) {
        const key = drawer.dataset.btuDrawerKey;
        const map = loadCollapsedDrawerMap();
        if (!key || map[key] !== true) {
            setInlineDrawerOpenState(drawer, true);
        }
    }
}

function reapplyCurrentModuleOutline({ preserveScroll = true } = {}) {
    if (state.activeModule === FAVORITES_MODULE_ID) {
        renderSubSidebar();
        renderModalRail();
        return;
    }
    const stage = state.els?.stage;
    const prevScrollTop = stage ? stage.scrollTop : 0;
    const prevActiveEl = state.subItems.find(x => x.id === state.activeSubId)?.el ?? null;

    if (state.activeModule === 'st-ui-settings') {
        const page = stage?.querySelector('.st-set-page') || stage;
        clearStageOrderAndHidden(page);
        const wasPaged = Boolean(stage?.classList.contains('is-paged-mode'));
        if (wasPaged) clearPagedView();
        state.subItems = applyOutlineCustomization('st-ui-settings', buildCustomSettingsAnchors(stage));
        syncCurrentStageLayout();
        if (prevActiveEl) {
            const byEl = state.subItems.find(x => x.el === prevActiveEl);
            if (byEl) state.activeSubId = byEl.id;
        }
        if (!state.subItems.some(x => x.id === state.activeSubId)) {
            state.activeSubId = state.subItems.find(x => !x.hidden && !x.groupHidden)?.id ?? state.subItems[0]?.id ?? null;
        }
        renderSubSidebar();
        applyPagedView(state.activeSubId);
        syncExpandAllButton();
        if (preserveScroll && stage) {
            const maxScroll = Math.max(0, stage.scrollHeight - stage.clientHeight);
            stage.scrollTop = Math.max(0, Math.min(prevScrollTop, maxScroll));
        }
        return;
    }

    if (state.hosted?.node) {
        const panel = state.hosted.node;
        const mode = state.hosted.mode;
        const wasPaged = Boolean(stage?.classList.contains('is-paged-mode'));
        if (wasPaged) clearPagedView();
        clearStageOrderAndHidden(panel);
        state.subItems = applyOutlineCustomization(state.activeModule, buildAnchorsByMode(state.activeModule, panel, mode, true));
        syncCurrentStageLayout();
        if (prevActiveEl) {
            const byEl = state.subItems.find(x => x.el === prevActiveEl);
            if (byEl) state.activeSubId = byEl.id;
        }
        if (!state.subItems.some(x => x.id === state.activeSubId)) {
            state.activeSubId = state.subItems.find(x => !x.hidden && !x.groupHidden)?.id ?? state.subItems[0]?.id ?? null;
        }
        renderSubSidebar();
        applyPagedView(state.activeSubId);
        syncExpandAllButton();
        if (preserveScroll && stage) {
            const maxScroll = Math.max(0, stage.scrollHeight - stage.clientHeight);
            stage.scrollTop = Math.max(0, Math.min(prevScrollTop, maxScroll));
        }
    }
}

function refreshHostedAnchors() {
    const hosted = state.hosted;
    if (!hosted?.node || !hosted.node.isConnected) return;

    if (state.activeModule === FAVORITES_MODULE_ID) {
        if (state.activeFavKey) {
            activateFavoriteItem(state.activeFavKey, { preserveHosted: true, preserveScroll: true });
        }
        return;
    }

    const stage = state.els?.stage;
    const prevScrollTop = stage ? stage.scrollTop : 0;
    const panel = hosted.node;
    const mode = hosted.mode;
    const prevActiveId = state.activeSubId;
    const prevActiveEl = state.subItems.find(x => x.id === prevActiveId)?.el ?? null;

    // 重扫前先临时解除分页隐藏类，确保 getClientRects() 精准识别全部原生可见块
    const wasPaged = Boolean(stage?.classList.contains('is-paged-mode'));
    if (wasPaged) clearPagedView();

    if (mode === 'extensions') {
        applyDrawerExpandMemory(panel, state.activeModule, { onlyNew: true });
    }

    const nextItems = applyOutlineCustomization(state.activeModule, buildAnchorsByMode(state.activeModule, panel, mode, true));
    const changed = !areAnchorsEqual(state.subItems, nextItems);
    state.subItems = nextItems;

    if (prevActiveEl) {
        const byEl = state.subItems.find(x => x.el === prevActiveEl);
        if (byEl) state.activeSubId = byEl.id;
    }
    if (!state.subItems.some(x => x.id === state.activeSubId)) {
        state.activeSubId = state.subItems.find(x => !x.hidden && !x.groupHidden)?.id ?? state.subItems[0]?.id ?? null;
    }

    if (changed || wasPaged) {
        syncCurrentStageLayout();
    }
    if (changed) {
        renderSubSidebar();
    }
    if (wasPaged || changed) {
        applyPagedView(state.activeSubId);
    }
    if (stage && (wasPaged || changed)) {
        state.scrollSpyLockUntil = Math.max(state.scrollSpyLockUntil, Date.now() + 200);
        const maxScroll = Math.max(0, stage.scrollHeight - stage.clientHeight);
        stage.scrollTop = Math.max(0, Math.min(prevScrollTop, maxScroll));
    }
    syncExpandAllButton();
    if (changed) {
        moduleSearchCache.delete(state.activeModule);
    }
}

function bindHostedExtensionsObserver(panel) {
    if (state.hostedObserver) {
        state.hostedObserver.disconnect();
        state.hostedObserver = null;
    }
    if (typeof MutationObserver !== 'function') return;
    const cols = [panel.querySelector('#extensions_settings'), panel.querySelector('#extensions_settings2')].filter(isHtmlElement);
    if (cols.length === 0) return;

    const isStructuralMutation = mut => {
        if (cols.includes(mut.target)) return true;
        if (
            isHtmlElement(mut.target) &&
            (mut.target.hasAttribute('script_id') ||
                mut.target.classList.contains('extension_container') ||
                cols.includes(mut.target.parentElement))
        ) {
            return true;
        }
        for (const nodes of [mut.addedNodes, mut.removedNodes]) {
            for (const n of nodes) {
                if (!isHtmlElement(n)) continue;
                if (
                    n.matches('.inline-drawer, .inline-drawer-toggle, details, summary, h3, h4, .standoutHeader, [script_id]') ||
                    n.querySelector?.('.inline-drawer, details, h3, h4, .standoutHeader')
                ) {
                    return true;
                }
            }
        }
        return false;
    };

    const obs = new MutationObserver(mutations => {
        if (state.hosted?.node !== panel || state.hosted.mode !== 'extensions') return;
        if (mutations.some(isStructuralMutation)) {
            scheduleRefreshHostedAnchors();
        }
    });
    for (const col of cols) {
        obs.observe(col, { childList: true, subtree: true });
    }
    state.hostedObserver = obs;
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

    const favCount = getFavoritesCount();
    const modules = getAllRailModules();
    rail.innerHTML = modules
        .map(m => {
            const isFav = m.id === FAVORITES_MODULE_ID;
            const badge = isFav && favCount > 0 ? `<em class="st-ws-mbtn-cnt">${favCount}</em>` : '';
            return `
            <button type="button" class="st-ws-mbtn${isFav ? ' is-fav-mod' : ''}${m.id === state.activeModule ? ' is-active' : ''}" data-ws-mod="${esc(m.id)}" title="${esc(m.title)}">
                <i class="${esc(m.icon)}"></i>
                <span>${esc(m.title)}</span>
                ${badge}
            </button>`;
        })
        .join('');
    try {
        window.dispatchEvent(new CustomEvent('btu:ws-rail-rendered'));
    } catch {
        /* 忽略 */
    }
}

function setSubDrawerOpen(open) {
    if (open) setMobMoreMenuOpen(false);
    state.root?.classList.toggle('is-sub-drawer-open', !!open);
}

function isMobileWorkspaceViewport() {
    return window.innerWidth <= 768;
}

function shouldAutoOpenSubDrawer(moduleId, opts = {}) {
    if (!isMobileWorkspaceViewport()) return false;
    if (opts.target || opts.focusKey || opts.favKey || opts.openPicker) return false;
    const prefs = getPrefs();
    if (moduleId === FAVORITES_MODULE_ID) {
        return prefs.mobWsFavAutoOpenSub !== false && getFavoritesCount() > 0 && !state.favPickerOpen;
    }
    if (moduleId === 'worldinfo') return false;
    return Boolean(prefs.mobWsSettingsAutoOpenSub) && state.subItems.length > 1;
}

function closeContextMenu() {
    if (state.ctxMenuEl) {
        state.ctxMenuEl.remove();
        state.ctxMenuEl = null;
    }
}

function setOrganizing(on) {
    const next = Boolean(on);
    if (state.organizing === next) return;
    state.organizing = next;
    if (next) state.hiddenSecOpen = true;
    closeContextMenu();
    renderSubSidebar();
}

function syncOrganizeControls() {
    const els = state.els;
    if (!els) return;
    const isFavMod = state.activeModule === FAVORITES_MODULE_ID;
    const canOrganize = isFavMod
        ? getFavoritesCount() > 0
        : state.subItems.some(x => !x.pinnedTop);

    if (!canOrganize && state.organizing) {
        state.organizing = false;
    }

    els.subCol?.classList.toggle('is-organizing', state.organizing);
    if (els.favAddBtn) {
        els.favAddBtn.hidden = !isFavMod;
        els.favAddBtn.classList.toggle('is-active', isFavMod && state.favPickerOpen);
        els.favAddBtn.title = state.favPickerOpen ? '返回收藏项' : '添加更多收藏';
        els.favAddBtn.innerHTML = state.favPickerOpen
            ? '<i class="fa-solid fa-check"></i><span>完成</span>'
            : '<i class="fa-solid fa-plus"></i><span>添加</span>';
    }
    if (els.orgBtn) {
        els.orgBtn.hidden = !canOrganize;
        els.orgBtn.classList.toggle('is-active', state.organizing);
        els.orgBtn.title = state.organizing ? '完成整理和排序' : '整理和排序目录';
        els.orgBtn.innerHTML = state.organizing
            ? '<i class="fa-solid fa-check"></i><span>完成</span>'
            : '<i class="fa-solid fa-sort"></i><span>整理和排序</span>';
    }
    if (els.orgBar) {
        els.orgBar.hidden = !state.organizing;
    }
    if (els.orgReset) {
        const showReset = !isFavMod && hasModuleCustomization(state.activeModule);
        els.orgReset.hidden = !showReset;
    }
    if (els.orgHint) {
        els.orgHint.textContent = state.subQuery.trim()
            ? '清空搜索后可拖动排序'
            : isFavMod
              ? '按住拖动排序，点击减号移出收藏'
              : '按住拖动可调整顺序';
    }
}

function renderNormalSubItemRow(item, { canDrag, isHiddenSection = false }) {
    const fav = isItemFavorited(state.activeModule, item.key);
    const isSub = item.kind === 'anchor-sub';
    const isActive = item.id === state.activeSubId;
    const isPinned = Boolean(item.pinnedTop);
    const dragScope = isSub ? `sub:${item.parentKey}` : 'primary';
    const draggable = state.organizing && canDrag && !isPinned && !isHiddenSection;
    const showStar = !isPinned;
    const showHide = state.organizing && !isPinned && !isHiddenSection && !item.groupHidden;
    const showRestore = isHiddenSection && !item.groupHidden;

    return `
        <div class="st-ws-sub-row${isSub ? ' is-sub' : ''}${isActive ? ' is-active' : ''}${isPinned ? ' is-pinned' : ''}${isHiddenSection ? ' is-hidden-item' : ''}${fav ? ' is-favorited' : ''}${draggable ? ' is-draggable' : ''}"
             data-sub-id="${esc(item.id)}"
             data-item-key="${esc(item.key)}"
             data-drag-scope="${esc(dragScope)}"${isSub && draggable ? ' data-drag-item="1"' : ''}>
            <button type="button" class="st-ws-sub-item${isSub ? ' is-sub' : ''}${isActive ? ' is-active' : ''}" data-sub-id="${esc(item.id)}" title="${esc(item.label)}">
                <span class="st-ws-sub-label">${esc(item.label)}</span>
            </button>
            <div class="st-ws-sub-acts">
                ${
                    showStar
                        ? `<button type="button" class="st-ws-row-act st-ws-act-star${fav ? ' is-on' : ''}" data-act="toggle-fav" data-sub-id="${esc(item.id)}" title="${fav ? '取消收藏' : '收藏此分组'}" aria-label="${fav ? '取消收藏' : '收藏此分组'}">
                               <i class="${fav ? 'fa-solid' : 'fa-regular'} fa-star"></i>
                           </button>`
                        : ''
                }
                ${
                    showHide
                        ? `<button type="button" class="st-ws-row-act st-ws-act-hide" data-act="toggle-hide" data-sub-id="${esc(item.id)}" title="隐藏并移至底部" aria-label="隐藏并移至底部">
                               <i class="fa-regular fa-eye-slash"></i>
                           </button>`
                        : ''
                }
                ${
                    showRestore
                        ? `<button type="button" class="st-ws-row-act st-ws-act-restore" data-act="toggle-hide" data-sub-id="${esc(item.id)}" title="恢复显示" aria-label="恢复显示">
                               <i class="fa-regular fa-eye"></i>
                           </button>`
                        : ''
                }
            </div>
        </div>`;
}

function renderFavoritesSidebar() {
    const els = state.els;
    if (!els) return;
    const favs = getFavorites();
    const hasFavs = favs.length > 0;

    // 收藏页始终展示侧栏（空态时也方便随时点击「+ 添加」）
    els.subCol.hidden = false;
    if (els.subToggle) els.subToggle.hidden = !hasFavs;
    els.head?.classList.toggle('has-mob-tabs', hasFavs);
    syncLayoutModeButton();
    syncExpandAllButton();
    syncOrganizeControls();

    if (els.mobTabsWrap && els.mobTabs) {
        delete els.mobTabs.dataset.btuTabSig;
        els.mobTabsWrap.hidden = !hasFavs;
        if (hasFavs) {
            els.mobTabs.innerHTML = favs
                .map(
                    fav => `
                <button type="button" class="st-ws-mob-tab${!state.favPickerOpen && fav.key === state.activeFavKey ? ' is-active' : ''}" data-fav-key="${esc(fav.key)}" role="tab" title="${esc(fav.label)}">
                    <span>${esc(fav.label)}</span>
                </button>`,
                )
                .join('');
            const activeTab = els.mobTabs.querySelector('.st-ws-mob-tab.is-active');
            if (isHtmlElement(activeTab)) {
                const targetLeft = activeTab.offsetLeft - (els.mobTabs.clientWidth - activeTab.offsetWidth) / 2;
                els.mobTabs.scrollLeft = Math.max(0, targetLeft);
            }
        } else {
            els.mobTabs.innerHTML = '';
        }
    }

    if (!hasFavs) {
        els.subList.innerHTML = `<div class="st-ws-sub-empty">暂无收藏项<br>可在右侧直接勾选添加</div>`;
        return;
    }

    const q = state.subQuery.trim().toLowerCase();
    const visible = q
        ? favs.filter(f => {
              const modTitle = getModuleInfo(f.moduleId).title.toLowerCase();
              return f.label.toLowerCase().includes(q) || modTitle.includes(q);
          })
        : favs;
    const canDrag = state.organizing && !q;

    els.subList.innerHTML =
        visible.length === 0
            ? `<div class="st-ws-sub-empty">没有匹配的收藏</div>`
            : visible
                  .map(fav => {
                      const modTitle = getModuleInfo(fav.moduleId).title;
                      const isActive = !state.favPickerOpen && fav.key === state.activeFavKey;
                      const removeActHtml = state.organizing
                          ? `<div class="st-ws-sub-acts">
                                 <button type="button" class="st-ws-row-act st-ws-act-unfav" data-act="remove-fav" data-fav-key="${esc(fav.key)}" title="移出收藏" aria-label="移出收藏">
                                     <i class="fa-solid fa-minus"></i>
                                 </button>
                             </div>`
                          : '';
                      return `
                      <div class="st-ws-sub-row is-fav-row is-favorited${isActive ? ' is-active' : ''}${canDrag ? ' is-draggable' : ''}"
                           data-fav-key="${esc(fav.key)}"
                           data-item-key="${esc(fav.key)}"
                           data-drag-scope="fav"${canDrag ? ' data-drag-item="1"' : ''}>
                          <button type="button" class="st-ws-sub-item is-fav-item${isActive ? ' is-active' : ''}" data-fav-key="${esc(fav.key)}" title="${esc(fav.label)} · ${esc(modTitle)}">
                              <span class="st-ws-sub-label">${esc(fav.label)}</span>
                              <span class="st-ws-sub-mod-tag">${esc(modTitle)}</span>
                          </button>
                          ${removeActHtml}
                      </div>`;
                  })
                  .join('');
}

function renderSubSidebar() {
    const els = state.els;
    if (!els) return;

    if (state.activeModule === FAVORITES_MODULE_ID) {
        renderFavoritesSidebar();
        return;
    }

    const hasSub = state.subItems.length > 1;
    els.subCol.hidden = !hasSub;
    if (els.subToggle) {
        els.subToggle.hidden = !hasSub;
    }
    els.head?.classList.toggle('has-mob-tabs', hasSub);
    syncLayoutModeButton();
    syncExpandAllButton();
    syncOrganizeControls();

    const visibleItems = state.subItems.filter(x => !x.hidden && !x.groupHidden);
    const hiddenItems = state.subItems.filter(x => x.hidden || x.groupHidden);

    if (els.mobTabsWrap && els.mobTabs) {
        const mobItems = visibleItems.length > 0 ? visibleItems : state.subItems;
        els.mobTabsWrap.hidden = !hasSub;
        if (hasSub) {
            const nextSig = mobItems.map(item => `${item.id}\u0001${item.kind}\u0001${item.label}`).join('\u0002');
            if (els.mobTabs.dataset.btuTabSig === nextSig) {
                for (const tab of els.mobTabs.querySelectorAll('.st-ws-mob-tab')) {
                    tab.classList.toggle('is-active', tab.dataset.subId === state.activeSubId);
                }
            } else {
                const prevMobScrollLeft = els.mobTabs.scrollLeft;
                els.mobTabs.dataset.btuTabSig = nextSig;
                els.mobTabs.innerHTML = mobItems
                    .map(
                        item => `
                <button type="button" class="st-ws-mob-tab${item.kind === 'anchor-sub' ? ' is-sub' : ''}${item.id === state.activeSubId ? ' is-active' : ''}" data-sub-id="${esc(item.id)}" role="tab" title="${esc(item.label)}">
                    <span>${esc(item.label)}</span>
                </button>`,
                    )
                    .join('');
                const activeTab = els.mobTabs.querySelector('.st-ws-mob-tab.is-active');
                if (isHtmlElement(activeTab)) {
                    const targetLeft = activeTab.offsetLeft - (els.mobTabs.clientWidth - activeTab.offsetWidth) / 2;
                    els.mobTabs.scrollLeft = prevMobScrollLeft > 0 ? prevMobScrollLeft : Math.max(0, targetLeft);
                }
            }
        } else {
            delete els.mobTabs.dataset.btuTabSig;
            els.mobTabs.innerHTML = '';
        }
    }

    if (!hasSub) {
        setSubDrawerOpen(false);
        return;
    }

    const q = state.subQuery.trim().toLowerCase();
    const canDrag = !q;

    if (q) {
        const matched = state.subItems.filter(x => x.label.toLowerCase().includes(q));
        els.subList.innerHTML =
            matched.length === 0
                ? `<div class="st-ws-sub-empty">没有匹配项</div>`
                : matched
                      .map(item =>
                          renderNormalSubItemRow(item, {
                              canDrag: false,
                              isHiddenSection: Boolean(item.hidden || item.groupHidden),
                          }),
                      )
                      .join('');
        return;
    }

    // 按「顶置项 + 一级分组块（含所属二级子项）」结构渲染，多级拖拽时整组随行、层级边界清晰可见
    const blocks = [];
    let curGroup = null;
    for (const item of visibleItems) {
        if (item.pinnedTop) {
            blocks.push({ type: 'pinned', item });
            curGroup = null;
        } else if (item.kind === 'anchor-sub' && curGroup) {
            curGroup.subs.push(item);
        } else {
            curGroup = { type: 'group', primary: item, subs: [] };
            blocks.push(curGroup);
        }
    }

    let html = blocks
        .map(b => {
            if (b.type === 'pinned') {
                return renderNormalSubItemRow(b.item, { canDrag: false, isHiddenSection: false });
            }
            const draggableGroup = state.organizing && canDrag;
            const childrenHtml =
                b.subs.length > 0
                    ? `<div class="st-ws-sub-children" data-parent-key="${esc(b.primary.key)}">
                           ${b.subs.map(sub => renderNormalSubItemRow(sub, { canDrag, isHiddenSection: false })).join('')}
                       </div>`
                    : '';
            return `
                <div class="st-ws-sub-group${b.subs.length > 0 ? ' has-subs' : ''}"
                     data-group-key="${esc(b.primary.key)}"
                     data-item-key="${esc(b.primary.key)}"
                     data-drag-scope="primary"${draggableGroup ? ' data-drag-item="1"' : ''}>
                    ${renderNormalSubItemRow(b.primary, { canDrag, isHiddenSection: false })}
                    ${childrenHtml}
                </div>`;
        })
        .join('');

    if (hiddenItems.length > 0) {
        const primaryHiddenCount = hiddenItems.filter(x => !x.groupHidden).length;
        const expanded = state.hiddenSecOpen || state.organizing;
        html += `
            <div class="st-ws-hidden-sec${expanded ? ' is-open' : ''}">
                <button type="button" class="st-ws-hidden-head" data-act="toggle-hidden-sec" aria-expanded="${expanded ? 'true' : 'false'}">
                    <i class="fa-solid fa-chevron-right st-ws-hidden-arrow"></i>
                    <span>已隐藏</span>
                    <em class="st-ws-hidden-cnt">${primaryHiddenCount}</em>
                </button>
                <div class="st-ws-hidden-body"${expanded ? '' : ' hidden'}>
                    ${hiddenItems.map(item => renderNormalSubItemRow(item, { canDrag: false, isHiddenSection: true })).join('')}
                </div>
            </div>`;
    }

    els.subList.innerHTML = html || `<div class="st-ws-sub-empty">暂无目录项</div>`;
}

/* ------------------------------------------------------------------ */
/* 目录操作：收藏 / 隐藏沉底 / 拖拽与微调排序 / 右键菜单                  */
/* ------------------------------------------------------------------ */

function toggleSubItemFavorite(subId) {
    const item = state.subItems.find(x => x.id === subId);
    if (!item || item.pinnedTop) return;
    toggleFavoriteItem({
        moduleId: state.activeModule,
        itemKey: item.key,
        label: item.label,
        kind: item.kind,
        parentKey: item.parentKey || '',
    });
    renderModalRail();
    renderSubSidebar();
}

function toggleSubItemHidden(subId) {
    const item = state.subItems.find(x => x.id === subId);
    if (!item || item.pinnedTop || item.groupHidden) return;
    const nextHidden = !item.hidden;
    setModuleItemHidden(state.activeModule, item.key, nextHidden);
    if (!nextHidden) {
        restoreBlockExpandOnUnhide(item);
    }
    reapplyCurrentModuleOutline({ preserveScroll: true });
}

function getOrderedKeysInScope(scope) {
    if (scope === 'fav') {
        return getFavorites().map(f => f.key);
    }
    if (scope === 'primary') {
        return state.subItems
            .filter(x => !x.pinnedTop && !x.hidden && !x.groupHidden && x.kind !== 'anchor-sub')
            .map(x => x.key);
    }
    if (scope.startsWith('sub:')) {
        const parentKey = scope.slice(4);
        return state.subItems
            .filter(x => !x.hidden && !x.groupHidden && x.kind === 'anchor-sub' && x.parentKey === parentKey)
            .map(x => x.key);
    }
    return [];
}

function commitScopeOrder(scope, nextKeys) {
    if (scope === 'fav') {
        reorderFavorites(nextKeys);
        renderFavoritesSidebar();
        return;
    }
    // 合并所有未隐藏的一级项与各组子项的完整顺序，避免只保存当前作用域覆盖其他作用域顺序
    const fullKeys = [];
    const subGroups = new Map();
    const primaryKeys = [];
    for (const item of state.subItems) {
        if (item.pinnedTop || item.hidden || item.groupHidden) continue;
        if (item.kind === 'anchor-sub') {
            if (!subGroups.has(item.parentKey)) subGroups.set(item.parentKey, []);
            subGroups.get(item.parentKey).push(item.key);
        } else {
            primaryKeys.push(item.key);
        }
    }
    const finalPrimary = scope === 'primary' ? nextKeys : primaryKeys;
    for (const pk of finalPrimary) {
        fullKeys.push(pk);
        const subScope = `sub:${pk}`;
        const subs = scope === subScope ? nextKeys : (subGroups.get(pk) || []);
        for (const sk of subs) fullKeys.push(sk);
    }
    setModuleItemOrder(state.activeModule, fullKeys);
    reapplyCurrentModuleOutline({ preserveScroll: true });
}

function moveItemByDelta(scope, itemKey, delta) {
    const keys = getOrderedKeysInScope(scope);
    const idx = keys.indexOf(itemKey);
    const targetIdx = idx + delta;
    if (idx < 0 || targetIdx < 0 || targetIdx >= keys.length) return;
    const next = [...keys];
    const [moved] = next.splice(idx, 1);
    next.splice(targetIdx, 0, moved);
    commitScopeOrder(scope, next);
}

function openItemContextMenu(rowEl, clientX, clientY) {
    closeContextMenu();
    const isFavMod = state.activeModule === FAVORITES_MODULE_ID;
    const favKey = rowEl.dataset.favKey || '';
    const subId = rowEl.dataset.subId || '';
    const scope = rowEl.dataset.dragScope || '';
    const itemKey = rowEl.dataset.itemKey || '';

    let item = null;
    if (!isFavMod) {
        item = state.subItems.find(x => x.id === subId);
        if (!item || item.pinnedTop) return;
    }

    const keysInScope = !state.subQuery.trim() && !(item?.hidden || item?.groupHidden) ? getOrderedKeysInScope(scope) : [];
    const idx = keysInScope.indexOf(itemKey);
    const canUp = idx > 0;
    const canDown = idx >= 0 && idx < keysInScope.length - 1;

    const actions = [];
    if (isFavMod) {
        actions.push({ act: 'ctx-unfav', icon: 'fa-solid fa-minus', label: '移出收藏' });
        if (canUp) actions.push({ act: 'ctx-up', icon: 'fa-solid fa-arrow-up', label: '上移' });
        if (canDown) actions.push({ act: 'ctx-down', icon: 'fa-solid fa-arrow-down', label: '下移' });
        actions.push({
            act: 'ctx-org',
            icon: state.organizing ? 'fa-solid fa-check' : 'fa-solid fa-sort',
            label: state.organizing ? '完成整理' : '整理和排序',
        });
    } else {
        const fav = isItemFavorited(state.activeModule, item.key);
        actions.push({
            act: 'ctx-fav',
            icon: fav ? 'fa-solid fa-star' : 'fa-regular fa-star',
            label: fav ? '取消收藏' : '添加到收藏',
        });
        if (canUp) actions.push({ act: 'ctx-up', icon: 'fa-solid fa-arrow-up', label: '上移' });
        if (canDown) actions.push({ act: 'ctx-down', icon: 'fa-solid fa-arrow-down', label: '下移' });
        if (!item.groupHidden) {
            actions.push({
                act: 'ctx-hide',
                icon: item.hidden ? 'fa-regular fa-eye' : 'fa-regular fa-eye-slash',
                label: item.hidden ? '恢复显示' : '隐藏并移至底部',
            });
        }
        actions.push({
            act: 'ctx-org',
            icon: state.organizing ? 'fa-solid fa-check' : 'fa-solid fa-sort',
            label: state.organizing ? '完成整理' : '整理和排序',
        });
    }

    const menu = document.createElement('div');
    menu.className = 'st-ws-ctx-menu st-shell-root';
    menu.setAttribute('role', 'menu');
    menu.innerHTML = actions
        .map(
            a => `
            <button type="button" class="st-ws-ctx-item" data-ctx-act="${a.act}" role="menuitem">
                <i class="${a.icon}"></i>
                <span>${esc(a.label)}</span>
            </button>`,
        )
        .join('');
    state.root.appendChild(menu);
    state.ctxMenuEl = menu;

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const rect = menu.getBoundingClientRect();
    const left = Math.max(8, Math.min(clientX, vw - rect.width - 8));
    const top = Math.max(8, Math.min(clientY, vh - rect.height - 8));
    menu.style.left = `${left}px`;
    menu.style.top = `${top}px`;

    menu.addEventListener('click', ev => {
        const btn = ev.target.closest('[data-ctx-act]');
        if (!btn) return;
        const act = btn.dataset.ctxAct;
        closeContextMenu();
        if (act === 'ctx-fav') toggleSubItemFavorite(subId);
        else if (act === 'ctx-unfav') handleRemoveFavoriteInFavMode(favKey);
        else if (act === 'ctx-hide') toggleSubItemHidden(subId);
        else if (act === 'ctx-up') moveItemByDelta(scope, itemKey, -1);
        else if (act === 'ctx-down') moveItemByDelta(scope, itemKey, 1);
        else if (act === 'ctx-org') setOrganizing(!state.organizing);
    });
}

function bindSubListDragSort(subList) {
    subList.addEventListener('pointerdown', event => {
        if (!state.organizing || state.subQuery.trim()) return;
        if (event.pointerType === 'mouse' && event.button !== 0) return;
        if (event.target.closest?.('.st-ws-row-act, .st-ws-hidden-sec')) return;

        const row = event.target.closest?.('.st-ws-sub-row');
        if (!row || row.classList.contains('is-pinned') || row.classList.contains('is-hidden-item')) return;

        const scope = row.dataset.dragScope || '';
        if (!scope) return;

        let dragUnit = null;
        let listContainer = null;
        if (scope === 'fav') {
            dragUnit = row;
            listContainer = subList;
        } else if (scope === 'primary') {
            dragUnit = row.closest('.st-ws-sub-group');
            listContainer = subList;
        } else if (scope.startsWith('sub:')) {
            dragUnit = row;
            listContainer = row.closest('.st-ws-sub-children');
        }
        if (!isHtmlElement(dragUnit) || !isHtmlElement(listContainer)) return;

        const dragKey = dragUnit.dataset.itemKey || '';
        if (!dragKey) return;
        const initialSiblings = [...listContainer.children].filter(
            c => isHtmlElement(c) && c.dataset.dragItem === '1' && c.dataset.dragScope === scope,
        );
        if (initialSiblings.length < 2) return;

        const startX = event.clientX;
        const startY = event.clientY;
        const isTouch = event.pointerType !== 'mouse';
        const parentGroup = scope.startsWith('sub:') ? listContainer.closest('.st-ws-sub-group') : null;

        let started = false;
        let finished = false;
        let holdTimer = 0;
        let autoScrollRaf = 0;
        let lastClientY = startY;
        let grabOffsetY = 0;
        let ghostStartTop = 0;
        let ghostHeight = 0;
        let ghostEl = null;
        let placeholderEl = null;

        const blockTouchMove = ev => {
            if (started) ev.preventDefault();
        };

        const repositionPlaceholder = clientY => {
            if (!placeholderEl) return;
            const ghostMidY = clientY - grabOffsetY + ghostHeight / 2;
            const siblings = [...listContainer.children].filter(
                c =>
                    isHtmlElement(c) &&
                    c !== dragUnit &&
                    c !== placeholderEl &&
                    c.dataset.dragItem === '1' &&
                    c.dataset.dragScope === scope,
            );
            if (siblings.length === 0) return;

            for (const sib of siblings) {
                const r = sib.getBoundingClientRect();
                if (ghostMidY < r.top + r.height / 2) {
                    if (placeholderEl.nextElementSibling !== sib) {
                        listContainer.insertBefore(placeholderEl, sib);
                    }
                    return;
                }
            }
            const lastSib = siblings[siblings.length - 1];
            if (lastSib.nextElementSibling !== placeholderEl) {
                listContainer.insertBefore(placeholderEl, lastSib.nextElementSibling);
            }
        };

        const tickAutoScroll = () => {
            autoScrollRaf = 0;
            if (!started || finished) return;
            const listRect = subList.getBoundingClientRect();
            const edge = 36;
            let delta = 0;
            if (lastClientY < listRect.top + edge) {
                delta = -Math.ceil(((listRect.top + edge - lastClientY) / edge) * 9);
            } else if (lastClientY > listRect.bottom - edge) {
                delta = Math.ceil(((lastClientY - (listRect.bottom - edge)) / edge) * 9);
            }
            if (delta !== 0) {
                const prev = subList.scrollTop;
                subList.scrollTop += delta;
                if (subList.scrollTop !== prev) {
                    repositionPlaceholder(lastClientY);
                }
            }
            autoScrollRaf = requestAnimationFrame(tickAutoScroll);
        };

        const beginDrag = curY => {
            if (started || finished) return;
            started = true;
            closeContextMenu();

            const rect = dragUnit.getBoundingClientRect();
            grabOffsetY = curY - rect.top;
            ghostStartTop = rect.top;
            ghostHeight = rect.height;

            placeholderEl = document.createElement('div');
            placeholderEl.className = `st-ws-drag-placeholder${scope.startsWith('sub:') ? ' is-sub' : ''}`;
            placeholderEl.style.height = `${Math.max(30, Math.round(rect.height))}px`;

            ghostEl = dragUnit.cloneNode(true);
            ghostEl.classList.add('st-ws-drag-ghost');
            ghostEl.style.left = `${Math.round(rect.left)}px`;
            ghostEl.style.top = `${Math.round(rect.top)}px`;
            ghostEl.style.width = `${Math.round(rect.width)}px`;
            ghostEl.style.height = `${Math.round(rect.height)}px`;
            state.root.appendChild(ghostEl);

            listContainer.insertBefore(placeholderEl, dragUnit);
            dragUnit.classList.add('is-drag-source-hidden');
            subList.classList.add('is-drag-sorting');
            parentGroup?.classList.add('is-sub-sorting');

            try {
                window.getSelection?.()?.removeAllRanges?.();
            } catch {
                /* 忽略 */
            }
            autoScrollRaf = requestAnimationFrame(tickAutoScroll);
        };

        const cleanup = commit => {
            if (finished) return;
            finished = true;
            clearTimeout(holdTimer);
            if (autoScrollRaf) {
                cancelAnimationFrame(autoScrollRaf);
                autoScrollRaf = 0;
            }
            window.removeEventListener('pointermove', onMove);
            window.removeEventListener('pointerup', onUp);
            window.removeEventListener('pointercancel', onCancel);
            window.removeEventListener('touchmove', blockTouchMove, { passive: false });

            if (!started) return;
            state.suppressSubClickUntil = Date.now() + 260;

            ghostEl?.remove();
            ghostEl = null;
            subList.classList.remove('is-drag-sorting');
            parentGroup?.classList.remove('is-sub-sorting');
            dragUnit.classList.remove('is-drag-source-hidden');

            if (placeholderEl?.parentElement === listContainer) {
                if (commit) {
                    listContainer.insertBefore(dragUnit, placeholderEl);
                }
                placeholderEl.remove();
            }
            placeholderEl = null;

            if (!commit) return;
            const nextKeys = [...listContainer.children]
                .filter(c => isHtmlElement(c) && c.dataset.dragItem === '1' && c.dataset.dragScope === scope)
                .map(c => c.dataset.itemKey)
                .filter(Boolean);
            const prevKeys = initialSiblings.map(c => c.dataset.itemKey).filter(Boolean);
            if (nextKeys.length === prevKeys.length && nextKeys.some((k, i) => k !== prevKeys[i])) {
                commitScopeOrder(scope, nextKeys);
            }
        };

        const onMove = ev => {
            lastClientY = ev.clientY;
            if (!started) {
                const dist = Math.hypot(ev.clientX - startX, ev.clientY - startY);
                if (isTouch) {
                    // 触屏未达到长按阈值前发生滑动：视为正常滚动列表，立即取消拖拽
                    if (dist > 10) cleanup(false);
                    return;
                }
                if (dist >= 5) {
                    beginDrag(ev.clientY);
                } else {
                    return;
                }
            }
            if (ghostEl) {
                const dy = ev.clientY - grabOffsetY - ghostStartTop;
                ghostEl.style.transform = `translate3d(0, ${Math.round(dy)}px, 0)`;
            }
            repositionPlaceholder(ev.clientY);
        };

        const onUp = () => cleanup(true);
        const onCancel = () => cleanup(false);

        if (isTouch) {
            holdTimer = window.setTimeout(() => beginDrag(lastClientY), 160);
            window.addEventListener('touchmove', blockTouchMove, { passive: false });
        }
        window.addEventListener('pointermove', onMove);
        window.addEventListener('pointerup', onUp);
        window.addEventListener('pointercancel', onCancel);
    });
}

/* ------------------------------------------------------------------ */
/* 「⭐ 收藏」跨模块聚合工作台 + 内置「添加收藏」选择器                     */
/* ------------------------------------------------------------------ */

function collectNativeModuleOutlineForPicker(moduleId) {
    const info = getModuleInfo(moduleId);
    const drawer = document.getElementById(moduleId);
    const panel = drawer?.querySelector(':scope > .drawer-content');
    if (!isHtmlElement(panel)) return [];

    const mgr = globalThis.__TAURITAVERN_PANEL_RUNTIME__;
    const slotId = panel.dataset?.ttRuntimeSlotId;
    const shouldTempHydrate = Boolean(
        panel.isConnected &&
            slotId &&
            mgr &&
            state.hosted?.drawerId !== moduleId &&
            !panel.classList.contains('openDrawer'),
    );
    if (shouldTempHydrate) {
        try {
            mgr.setVisible?.(slotId, true);
            mgr.reconcile?.();
        } catch {
            /* 忽略 */
        }
    }
    try {
        const raw = buildAnchorsByMode(moduleId, panel, info.mode, false);
        return applyOutlineCustomization(moduleId, raw).filter(x => !x.pinnedTop);
    } finally {
        if (shouldTempHydrate) {
            try {
                mgr.setVisible?.(slotId, false);
                mgr.reconcile?.();
            } catch {
                /* 忽略 */
            }
        }
    }
}

function collectCustomSettingsOutlineForPicker() {
    const tmp = document.createElement('div');
    renderSettingsPage(tmp, {});
    return applyOutlineCustomization('st-ui-settings', buildCustomSettingsAnchors(tmp)).filter(x => !x.pinnedTop);
}

function buildFavPickerCatalog() {
    const quick = state.getQuickTools?.() || { tt: [], community: [], topbar: [] };
    const quickGroups = [];

    if (quick.tt.length > 0) {
        quickGroups.push({
            title: 'TT 快捷工具',
            items: quick.tt.map(t => ({
                moduleId: 'st-quick-tt',
                itemKey: `qt:tt:${t.key}`,
                label: t.label,
                subLabel: 'TauriTavern 工具',
                icon: t.icon || 'fa-solid fa-bolt',
                kind: 'quick-tool',
                toolSource: 'tt',
                rawToolKey: t.key,
            })),
        });
    }
    if (quick.community.length > 0) {
        quickGroups.push({
            title: '插件快捷菜单',
            items: quick.community.map(t => ({
                moduleId: 'st-quick-community',
                itemKey: `qt:community:${t.key}`,
                label: t.label,
                subLabel: '扩展快捷菜单',
                icon: t.icon || 'fa-solid fa-wand-magic-sparkles',
                kind: 'quick-tool',
                toolSource: 'community',
                rawToolKey: t.key,
            })),
        });
    }
    if (quick.topbar.length > 0) {
        quickGroups.push({
            title: '顶栏插件',
            items: quick.topbar.map(t => ({
                moduleId: 'st-quick-topbar',
                itemKey: `qt:topbar:${t.key}`,
                label: t.label,
                subLabel: '顶栏插件',
                icon: t.icon || 'fa-solid fa-puzzle-piece',
                kind: 'quick-tool',
                toolSource: 'topbar',
                rawToolKey: t.key,
            })),
        });
    }
    quickGroups.push({
        title: '快捷入口',
        items: [
            {
                moduleId: 'st-ui-settings',
                itemKey: 'mod:st-ui-settings',
                label: '界面设置',
                subLabel: '主题、书架与阅读布局',
                icon: 'fa-solid fa-gear',
                kind: 'module',
            },
            {
                moduleId: 'worldinfo',
                itemKey: 'mod:worldinfo',
                label: '世界书工作室',
                subLabel: '管理世界书与条目',
                icon: 'fa-solid fa-book-atlas',
                kind: 'module',
            },
        ],
    });

    const tabs = [
        { id: 'quick', label: 'TT / 插件 / 快捷', icon: 'fa-solid fa-bolt', groups: quickGroups },
        {
            id: 'st-ui-settings',
            label: '界面设置',
            icon: 'fa-solid fa-gear',
            groups: [
                {
                    title: '界面设置分组',
                    items: collectCustomSettingsOutlineForPicker().map(it => ({
                        moduleId: 'st-ui-settings',
                        itemKey: it.key,
                        label: it.label,
                        subLabel: it.kind === 'anchor-sub' ? '子分组' : '界面设置',
                        icon: 'fa-solid fa-gear',
                        kind: it.kind,
                        parentKey: it.parentKey || '',
                    })),
                },
            ],
        },
    ];

    const nativeMods = [
        { id: 'extensions-settings-button', label: '扩展程序' },
        { id: 'user-settings-button', label: '用户设置' },
        { id: 'ai-config-button', label: 'AI 响应配置' },
        { id: 'sys-settings-button', label: 'API 连接' },
        { id: 'advanced-formatting-button', label: 'AI 回复格式化' },
    ];
    for (const m of nativeMods) {
        const items = collectNativeModuleOutlineForPicker(m.id);
        if (items.length === 0) continue;
        const info = getModuleInfo(m.id);
        tabs.push({
            id: m.id,
            label: m.label,
            icon: info.icon,
            groups: [
                {
                    title: `${m.label}分组`,
                    items: items.map(it => ({
                        moduleId: m.id,
                        itemKey: it.key,
                        label: it.label,
                        subLabel: it.kind === 'anchor-sub' ? `${m.label} · 子分组` : m.label,
                        icon: info.icon,
                        kind: it.kind,
                        parentKey: it.parentKey || '',
                    })),
                },
            ],
        });
    }

    const otherModIds = ['backgrounds-button', 'persona-management-button', 'rightNavHolder', 'WI-SP-button'];
    const otherGroups = [];
    for (const id of otherModIds) {
        const items = collectNativeModuleOutlineForPicker(id);
        if (items.length === 0) continue;
        const info = getModuleInfo(id);
        otherGroups.push({
            title: info.title,
            items: items.map(it => ({
                moduleId: id,
                itemKey: it.key,
                label: it.label,
                subLabel: it.kind === 'anchor-sub' ? `${info.title} · 子项` : info.title,
                icon: info.icon,
                kind: it.kind,
                parentKey: it.parentKey || '',
            })),
        });
    }
    if (otherGroups.length > 0) {
        tabs.push({ id: 'others', label: '其他设置', icon: 'fa-solid fa-ellipsis', groups: otherGroups });
    }

    return tabs;
}

function renderFavoritesPickerStage() {
    releaseHostedPanel();
    const stage = state.els?.stage;
    if (!stage) return;
    state.favPickerOpen = true;
    state.els.subTitle.textContent = getFavoritesCount() > 0 ? '添加收藏项' : '收藏';
    stage.classList.remove('is-worldinfo', 'is-custom', 'is-tt-assistant', 'is-paged-mode');

    const tabs = buildFavPickerCatalog();
    if (!tabs.some(t => t.id === state.favPickerTab)) {
        state.favPickerTab = tabs[0]?.id || 'quick';
    }

    const q = state.favPickerQuery.trim().toLowerCase();
    const activeTab = tabs.find(t => t.id === state.favPickerTab) || tabs[0];

    const renderGroupHtml = group => {
        const filtered = q
            ? group.items.filter(
                  it => it.label.toLowerCase().includes(q) || String(it.subLabel || '').toLowerCase().includes(q),
              )
            : group.items;
        if (filtered.length === 0) return '';
        return `
            <div class="st-ws-fp-group">
                <div class="st-ws-fp-group-title">${esc(group.title)}</div>
                <div class="st-ws-fp-grid">
                    ${filtered
                        .map(it => {
                            const faved = isItemFavorited(it.moduleId, it.itemKey);
                            const payload = esc(
                                JSON.stringify({
                                    moduleId: it.moduleId,
                                    itemKey: it.itemKey,
                                    label: it.label,
                                    kind: it.kind,
                                    parentKey: it.parentKey || '',
                                    icon: it.icon || '',
                                    toolSource: it.toolSource || '',
                                }),
                            );
                            return `
                            <button type="button" class="st-ws-fp-card${faved ? ' is-faved' : ''}${it.kind === 'anchor-sub' ? ' is-sub' : ''}" data-fp-toggle="${payload}">
                                <i class="${esc(it.icon)} st-ws-fp-ico" aria-hidden="true"></i>
                                <span class="st-ws-fp-info">
                                    <span class="st-ws-fp-name">${esc(it.label)}</span>
                                    <span class="st-ws-fp-sub">${esc(it.subLabel || '')}</span>
                                </span>
                                <span class="st-ws-fp-star"><i class="${faved ? 'fa-solid' : 'fa-regular'} fa-star"></i></span>
                            </button>`;
                        })
                        .join('')}
                </div>
            </div>`;
    };

    const groupsHtml = q
        ? tabs.flatMap(t => t.groups.map(renderGroupHtml)).filter(Boolean).join('')
        : (activeTab?.groups || []).map(renderGroupHtml).filter(Boolean).join('');

    stage.innerHTML = `
        <div class="st-ws-fp-wrap">
            <div class="st-ws-fp-head">
                <div class="st-ws-fp-head-text">
                    <h3>选择要收藏的设置项与工具</h3>
                    <p>勾选常用项加入收藏列表，方便快速打开。</p>
                </div>
                <input type="search" class="st-ws-fp-search" placeholder="搜索可收藏的设置、扩展或工具…" value="${esc(state.favPickerQuery)}" autocomplete="off" spellcheck="false">
            </div>
            <div class="st-ws-fp-tabs" role="tablist">
                ${tabs
                    .map(
                        t => `
                    <button type="button" class="st-ws-fp-tab${!q && t.id === state.favPickerTab ? ' is-active' : ''}" data-fp-tab="${esc(t.id)}" role="tab">
                        <i class="${esc(t.icon)}" aria-hidden="true"></i>
                        <span>${esc(t.label)}</span>
                    </button>`,
                    )
                    .join('')}
            </div>
            <div class="st-ws-fp-body">
                ${groupsHtml || '<div class="st-ws-sub-empty">没有找到匹配的可收藏项</div>'}
            </div>
        </div>`;

    const searchInput = stage.querySelector('.st-ws-fp-search');
    if (searchInput) {
        searchInput.addEventListener('input', () => {
            state.favPickerQuery = searchInput.value;
            const caret = searchInput.selectionStart ?? searchInput.value.length;
            renderFavoritesPickerStage();
            const nextIn = state.els?.stage?.querySelector('.st-ws-fp-search');
            if (nextIn) {
                nextIn.focus();
                try {
                    nextIn.setSelectionRange(caret, caret);
                } catch {
                    /* 忽略 */
                }
            }
        });
    }

    renderFavoritesSidebar();
    syncExpandAllButton();
}

function renderFavoritesQuickToolStage(fav) {
    releaseHostedPanel();
    const stage = state.els?.stage;
    if (!stage) return;
    stage.classList.remove('is-worldinfo', 'is-custom', 'is-tt-assistant', 'is-paged-mode');
    const modInfo = getModuleInfo(fav.moduleId);
    const icon = fav.icon || modInfo.icon || 'fa-solid fa-bolt';
    const rawKey = fav.itemKey.replace(/^qt:(tt|community|topbar):/, '');
    const isWorldInfoMod = fav.kind === 'module' && fav.moduleId === 'worldinfo';

    stage.innerHTML = `
        <div class="st-ws-fav-tool-card">
            <div class="st-ws-fav-tool-ico"><i class="${esc(icon)}"></i></div>
            <h3>${esc(fav.label)}</h3>
            <p>${isWorldInfoMod ? '点击下方按钮直接打开世界书工作室' : `来自 ${esc(modInfo.title)}，点击立即打开对应面板或执行操作`}</p>
            <div class="st-ws-fav-empty-acts">
                ${
                    isWorldInfoMod
                        ? `<button type="button" class="st-btn st-btn-primary" data-fav-jump="worldinfo">
                               <i class="fa-solid fa-book-atlas"></i><span>打开世界书</span>
                           </button>`
                        : `<button type="button" class="st-btn st-btn-primary" data-act="fav-run-tool" data-tool-src="${esc(fav.toolSource || '')}" data-tool-key="${esc(rawKey)}" data-tool-label="${esc(fav.label)}">
                               <i class="fa-solid fa-arrow-up-right-from-square"></i><span>立即打开</span>
                           </button>`
                }
                <button type="button" class="st-btn st-btn-ghost" data-act="remove-fav" data-fav-key="${esc(fav.key)}">
                    <i class="fa-solid fa-minus"></i><span>移出收藏</span>
                </button>
            </div>
        </div>`;
    syncExpandAllButton();
}

function ensureFavBanner(fav) {
    const stage = state.els?.stage;
    if (!stage) return null;
    const modInfo = getModuleInfo(fav.moduleId);
    let banner = stage.querySelector(':scope > .st-ws-fav-banner');
    if (!banner) {
        banner = document.createElement('div');
        banner.className = 'st-ws-fav-banner';
        stage.prepend(banner);
    }
    banner.innerHTML = `
        <span class="st-ws-fav-origin">
            <i class="${esc(modInfo.icon)}" aria-hidden="true"></i>
            <span>来自 ${esc(modInfo.title)}</span>
        </span>
        <button type="button" class="st-btn st-btn-ghost st-ws-fav-goto" data-act="fav-goto-mod" data-mod-id="${esc(fav.moduleId)}" data-item-key="${esc(fav.itemKey)}">
            <span>查看完整页面</span>
            <i class="fa-solid fa-arrow-right"></i>
        </button>`;
    return banner;
}

function showFavMissingCard(fav) {
    const stage = state.els?.stage;
    if (!stage) return;
    const modInfo = getModuleInfo(fav.moduleId);
    let box = stage.querySelector(':scope > .st-ws-fav-missing');
    if (!box) {
        box = document.createElement('div');
        box.className = 'st-ws-fav-missing';
        stage.appendChild(box);
    }
    box.innerHTML = `
        <p>暂未找到「${esc(fav.label)}」，对应功能可能未开启。</p>
        <div class="st-ws-fav-empty-acts">
            <button type="button" class="st-btn st-btn-ghost" data-act="fav-goto-mod" data-mod-id="${esc(fav.moduleId)}" data-item-key="${esc(fav.itemKey)}">
                <i class="${esc(modInfo.icon)}"></i><span>前往${esc(modInfo.title)}</span>
            </button>
            <button type="button" class="st-btn st-btn-ghost" data-act="remove-fav" data-fav-key="${esc(fav.key)}">
                <i class="fa-solid fa-minus"></i><span>移出收藏</span>
            </button>
        </div>`;
}

function clearFavMissingCard() {
    state.els?.stage?.querySelector(':scope > .st-ws-fav-missing')?.remove();
}

function mountNativePanelForFavorite(drawerId) {
    const info = getModuleInfo(drawerId);
    const mode = info.mode;
    const drawer = document.getElementById(drawerId);
    const panel = drawer?.querySelector(':scope > .drawer-content');
    const iconEl = drawer?.querySelector(':scope > .drawer-toggle .drawer-icon');
    if (!panel) return null;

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
    panel.classList.add('pinnedOpen', 'st-ws-hosted');
    setNativePanelOpen(panel, true);
    syncTauriPanelRuntime(panel, true);

    if (mode === 'extensions') {
        panel.classList.add('st-ws-mode-ext');
        applyDrawerExpandMemory(panel, drawerId);
        bindHostedExtensionsObserver(panel);
    } else if (mode === 'user-settings') {
        panel.classList.add('st-ws-mode-user-settings');
        applyDrawerExpandMemory(panel, drawerId);
    } else if (mode === 'formatting') {
        panel.classList.add('st-ws-mode-formatting');
        if (panel.dataset.ttAssistant === 'assistant') {
            setFormattingAssistantMode(panel, false);
        }
        applyDrawerExpandMemory(panel, drawerId);
    } else if (mode === 'ai-config') {
        panel.classList.add('st-ws-mode-ai-config');
        applyDrawerExpandMemory(panel, drawerId);
    } else {
        panel.classList.add('st-ws-mode-flat');
        applyDrawerExpandMemory(panel, drawerId);
    }
    return panel;
}

function isolateSingleFavoriteBlock(panel, mode, match, anchors, { preserveScroll = false } = {}) {
    const stage = state.els?.stage;
    if (!stage || !panel || !match) return;
    const prevScrollTop = stage.scrollTop;
    clearPagedView();
    stage.classList.add('is-paged-mode');

    const focusEl = resolveVisualAnchorEl(match.el);
    revealCollapsedAncestors(focusEl);

    const isStandaloneBlock = el =>
        isHtmlElement(el) &&
        (el.matches('.inline-drawer, details, .st-ws-sec-block, .st-set-card') ||
            el.id === 'completion_prompt_manager' ||
            !el.matches('h3, h4, .standoutHeader, .title_restorable'));

    // 二级子项若本身是独立抽屉/折叠块（如 用户设置 -> 自定义 CSS），直接只聚焦该子块；若是裸标题则隔离其所属一级大块并滚到标题
    let isolateEl = focusEl;
    let scrollToSub = false;
    if (match.kind === 'anchor-sub' && !isStandaloneBlock(focusEl)) {
        const idx = anchors.indexOf(match);
        for (let i = idx - 1; i >= 0; i--) {
            if (anchors[i].kind !== 'anchor-sub') {
                isolateEl = resolveVisualAnchorEl(anchors[i].el);
                scrollToSub = true;
                break;
            }
        }
    }

    if (isHtmlElement(isolateEl) && isolateEl !== panel && panel.contains(isolateEl)) {
        if (isStandaloneBlock(isolateEl)) {
            hideSiblingsAlongPath(panel, isolateEl);
        } else {
            for (const block of panel.querySelectorAll('.inline-drawer, details, .st-ws-sec-block, #completion_prompt_manager')) {
                if (isHtmlElement(block) && !block.contains(isolateEl)) {
                    block.classList.add('st-ws-paged-hidden');
                }
            }
        }
        const drawer = isolateEl.classList.contains('inline-drawer')
            ? isolateEl
            : isolateEl.querySelector(':scope > .inline-drawer') || isolateEl.querySelector('.inline-drawer');
        if (isHtmlElement(drawer) && !isolateEl.classList.contains('st-ws-sec-block')) {
            setInlineDrawerOpenState(drawer, true);
        }
    }

    if (preserveScroll) {
        const maxScroll = Math.max(0, stage.scrollHeight - stage.clientHeight);
        stage.scrollTop = Math.max(0, Math.min(prevScrollTop, maxScroll));
    } else if (scrollToSub && isHtmlElement(focusEl) && focusEl !== panel) {
        const stageRect = stage.getBoundingClientRect();
        const targetRect = getRenderedRect(focusEl);
        stage.scrollTop = Math.max(0, stage.scrollTop + (targetRect.top - stageRect.top) - 18);
    } else {
        stage.scrollTop = 0;
    }
}

function activateFavoriteItem(favKey, { preserveHosted = false, preserveScroll = false } = {}) {
    const favs = getFavorites();
    if (favs.length === 0) {
        state.activeFavKey = null;
        renderFavoritesPickerStage();
        return;
    }
    state.favPickerOpen = false;
    const fav = favs.find(f => f.key === favKey) || favs[0];
    state.activeFavKey = fav.key;
    state.els.subTitle.textContent = fav.label;
    syncOrganizeControls();

    // 同步侧栏与手机横向条高亮
    if (state.els.subList) {
        for (const row of state.els.subList.querySelectorAll('.st-ws-sub-row[data-fav-key]')) {
            const on = row.dataset.favKey === fav.key;
            row.classList.toggle('is-active', on);
            row.querySelector('.st-ws-sub-item')?.classList.toggle('is-active', on);
        }
    }
    if (state.els.mobTabs) {
        for (const tab of state.els.mobTabs.querySelectorAll('.st-ws-mob-tab[data-fav-key]')) {
            tab.classList.toggle('is-active', tab.dataset.favKey === fav.key);
        }
    }

    const stage = state.els.stage;
    clearFavMissingCard();

    // 0. 快捷工具（TT / 插件菜单 / 顶栏插件）或独立模块入口（世界书）
    if (fav.kind === 'quick-tool' || (fav.kind === 'module' && fav.moduleId === 'worldinfo')) {
        renderFavoritesQuickToolStage(fav);
        return;
    }

    // 1. 收藏项来自插件自定义「界面设置」（完整页或单个设置卡）
    if (fav.moduleId === 'st-ui-settings') {
        releaseHostedPanel();
        stage.classList.add('is-custom');
        ensureFavBanner(fav);
        const host = document.createElement('div');
        host.className = 'st-ws-fav-custom-host';
        stage.appendChild(host);
        const isWholeCustomPage = fav.kind === 'module';
        const isolateCustom = ({ preserveScroll: keepScroll = false } = {}) => {
            if (isWholeCustomPage) {
                if (!keepScroll) stage.scrollTop = 0;
                return;
            }
            const anchors = applyOutlineCustomization('st-ui-settings', buildCustomSettingsAnchors(host));
            const match =
                anchors.find(x => x.key === fav.itemKey) ||
                anchors.find(x => x.label.toLowerCase() === fav.label.toLowerCase());
            if (!match) {
                host.classList.add('st-ws-paged-hidden');
                showFavMissingCard(fav);
                return;
            }
            syncFavoriteLabel(fav.moduleId, fav.itemKey, match.label);
            const keepCard = match.el?.closest?.('.st-set-card') || match.el;
            for (const card of host.querySelectorAll('.st-set-card')) {
                card.classList.toggle('st-ws-paged-hidden', card !== keepCard);
            }
            if (!keepScroll) {
                if (match.kind === 'anchor-sub' && isHtmlElement(match.el)) {
                    const sRect = stage.getBoundingClientRect();
                    const tRect = getRenderedRect(match.el);
                    stage.scrollTop = Math.max(0, stage.scrollTop + (tRect.top - sRect.top) - 18);
                } else {
                    stage.scrollTop = 0;
                }
            }
        };
        renderSettingsPage(host, {
            onSkinChange: () => state.onSkinChange?.(),
            onRerender: isolateCustom,
            onClearLocalCache: clearCollapsedDrawerMemory,
            onOpenModule: modId => openWorkspace(modId, { forceOpen: true }),
        });
        isolateCustom();
        syncExpandAllButton();
        return;
    }

    // 2. 收藏项来自原生酒馆模块
    stage.classList.remove('is-custom', 'is-worldinfo', 'is-tt-assistant');
    const reuseSamePanel = preserveHosted && state.hosted?.drawerId === fav.moduleId && state.hosted.node?.isConnected;
    if (!reuseSamePanel) {
        releaseHostedPanel();
        ensureFavBanner(fav);
        const panel = mountNativePanelForFavorite(fav.moduleId);
        if (!panel) {
            showFavMissingCard(fav);
            syncExpandAllButton();
            return;
        }
        if (fav.moduleId === 'WI-SP-button') {
            void syncNativeWorldInfoSelectUILazy();
        }
    } else {
        ensureFavBanner(fav);
        clearPagedView();
        if (state.hosted.mode === 'extensions') {
            applyDrawerExpandMemory(state.hosted.node, fav.moduleId, { onlyNew: true });
        }
    }

    const panel = state.hosted.node;
    const mode = state.hosted.mode;
    const anchors = applyOutlineCustomization(fav.moduleId, buildAnchorsByMode(fav.moduleId, panel, mode, true));
    const match =
        anchors.find(x => x.key === fav.itemKey) ||
        anchors.find(x => x.label.toLowerCase() === fav.label.toLowerCase());

    if (!match) {
        panel.classList.add('st-ws-paged-hidden');
        showFavMissingCard(fav);
        syncExpandAllButton();
        return;
    }

    syncFavoriteLabel(fav.moduleId, fav.itemKey, match.label);
    isolateSingleFavoriteBlock(panel, mode, match, anchors, { preserveScroll });
    syncExpandAllButton();
}

function handleRemoveFavoriteInFavMode(favKey) {
    if (!favKey) return;
    const prevList = getFavorites();
    const idx = prevList.findIndex(f => f.key === favKey);
    removeFavoriteByKey(favKey);
    renderModalRail();
    const nextList = getFavorites();
    if (nextList.length === 0) {
        state.activeFavKey = null;
        state.organizing = false;
        renderFavoritesPickerStage();
        return;
    }
    if (state.favPickerOpen) {
        renderFavoritesPickerStage();
    } else if (state.activeFavKey === favKey) {
        const nextFav = nextList[Math.min(idx, nextList.length - 1)] || nextList[0];
        state.activeFavKey = nextFav.key;
        renderFavoritesSidebar();
        activateFavoriteItem(state.activeFavKey);
    } else {
        renderFavoritesSidebar();
    }
}

function openFavoritesWorkspace(opts = {}) {
    setSubDrawerOpen(false);
    state.els.head.hidden = false;
    state.favPickerQuery = '';
    const favs = getFavorites();
    if (favs.length === 0 || opts.openPicker) {
        state.activeFavKey = favs[0]?.key ?? null;
        renderFavoritesPickerStage();
        return;
    }
    state.favPickerOpen = false;
    const targetKey =
        (opts.favKey && favs.some(f => f.key === opts.favKey) ? opts.favKey : null) ||
        (state.activeFavKey && favs.some(f => f.key === state.activeFavKey) ? state.activeFavKey : null) ||
        favs[0].key;
    state.activeFavKey = targetKey;
    renderFavoritesSidebar();
    activateFavoriteItem(targetKey);
}

/* ------------------------------------------------------------------ */
/* 设置项与大纲全局搜索索引 + 精准跳转定位                              */
/* ------------------------------------------------------------------ */

function resolveSettingOutlinePath(el, anchorRanges) {
    for (let i = anchorRanges.length - 1; i >= 0; i--) {
        const a = anchorRanges[i];
        if (!a.el) continue;
        if (a.el === el || a.el.contains(el)) {
            if (a.kind === 'anchor-sub') {
                const parentPrimary = anchorRanges.slice(0, i).reverse().find(x => x.kind !== 'anchor-sub');
                return { outline: parentPrimary?.label || a.label, subOutline: a.label };
            }
            return { outline: a.label, subOutline: '' };
        }
    }
    // 根据 DOM 前后位置匹配最近大纲标题
    for (let i = anchorRanges.length - 1; i >= 0; i--) {
        const a = anchorRanges[i];
        if (!a.el || a.kind === 'anchor-top') continue;
        const rel = a.el.compareDocumentPosition(el);
        if (rel & Node.DOCUMENT_POSITION_FOLLOWING) {
            if (a.kind === 'anchor-sub') {
                const parentPrimary = anchorRanges.slice(0, i).reverse().find(x => x.kind !== 'anchor-sub');
                return { outline: parentPrimary?.label || a.label, subOutline: a.label };
            }
            return { outline: a.label, subOutline: '' };
        }
    }
    return { outline: anchorRanges[0]?.label || '', subOutline: '' };
}

function indexCustomSettingsForSearch() {
    const info = getModuleInfo('st-ui-settings');
    const tmp = document.createElement('div');
    renderSettingsPage(tmp, {});
    const entries = [
        {
            moduleId: 'st-ui-settings',
            moduleTitle: info.title,
            moduleIcon: info.icon,
            outlineTitle: info.title,
            subOutlineTitle: '',
            title: info.title,
            desc: MODULE_SEARCH_ALIASES['st-ui-settings'] || '',
            level: 'module',
            targetId: '',
            targetText: info.title,
            outlineText: '',
        },
    ];
    for (const card of tmp.querySelectorAll('.st-set-card')) {
        const cardTitle = extractCleanTitle(card, '');
        if (cardTitle) {
            entries.push({
                moduleId: 'st-ui-settings',
                moduleTitle: info.title,
                moduleIcon: info.icon,
                outlineTitle: cardTitle,
                subOutlineTitle: '',
                title: cardTitle,
                desc: readCleanLabelText(card.querySelector('.st-set-card-desc'), 80),
                level: 'outline',
                targetId: '',
                targetText: cardTitle,
                outlineText: cardTitle,
            });
        }
        let activeSubHead = '';
        for (const node of card.querySelectorAll('.st-set-subhead, .st-set-row')) {
            if (node.classList.contains('st-set-subhead')) {
                activeSubHead = readCleanLabelText(node, 40);
                if (activeSubHead) {
                    entries.push({
                        moduleId: 'st-ui-settings',
                        moduleTitle: info.title,
                        moduleIcon: info.icon,
                        outlineTitle: cardTitle,
                        subOutlineTitle: activeSubHead,
                        title: activeSubHead,
                        desc: `${info.title} · ${cardTitle}`,
                        level: 'sub-outline',
                        targetId: '',
                        targetText: activeSubHead,
                        outlineText: activeSubHead,
                    });
                }
                continue;
            }
            const title = readCleanLabelText(node.querySelector('.st-set-row-t'), 48);
            const desc =
                readCleanLabelText(node.querySelector('.st-set-row-s'), 90) ||
                String(node.querySelector('.st-set-info-btn')?.dataset?.infoTip || '').trim();
            if (!title) continue;
            entries.push({
                moduleId: 'st-ui-settings',
                moduleTitle: info.title,
                moduleIcon: info.icon,
                outlineTitle: cardTitle,
                subOutlineTitle: activeSubHead,
                title,
                desc,
                level: 'setting',
                targetId: '',
                targetText: title,
                outlineText: activeSubHead || cardTitle,
                sheetId: node.dataset?.setSheet || '',
            });
        }
    }
    for (const item of getSettingsSheetSearchEntries()) {
        entries.push({
            moduleId: 'st-ui-settings',
            moduleTitle: info.title,
            moduleIcon: info.icon,
            outlineTitle: item.cardTitle || '',
            subOutlineTitle: item.subOutlineTitle || '',
            title: item.title,
            desc: item.desc || '',
            level: 'setting',
            targetId: '',
            targetText: item.title,
            outlineText: item.subOutlineTitle || item.cardTitle || '',
            sheetId: item.sheetId || '',
        });
    }
    return entries;
}

function indexNativeModuleForSearch(moduleId) {
    const info = getModuleInfo(moduleId);
    const entries = [
        {
            moduleId,
            moduleTitle: info.title,
            moduleIcon: info.icon,
            outlineTitle: info.title,
            subOutlineTitle: '',
            title: info.title,
            desc: MODULE_SEARCH_ALIASES[moduleId] || '',
            level: 'module',
            targetId: '',
            targetText: info.title,
            outlineText: '',
        },
    ];

    const drawer = document.getElementById(moduleId);
    const panel = drawer?.querySelector(':scope > .drawer-content');
    if (!isHtmlElement(panel)) return entries;

    const mgr = globalThis.__TAURITAVERN_PANEL_RUNTIME__;
    const slotId = panel.dataset?.ttRuntimeSlotId;
    const shouldTempHydrate = Boolean(
        panel.isConnected &&
            slotId &&
            mgr &&
            state.hosted?.drawerId !== moduleId &&
            !panel.classList.contains('openDrawer'),
    );

    // 兼容契约 #7：仅在节点仍在文档树（panel.isConnected）时临时调度 reconcile 读取并立即复原
    if (shouldTempHydrate) {
        try {
            mgr.setVisible?.(slotId, true);
            mgr.reconcile?.();
        } catch {
            /* 忽略 */
        }
    }

    try {
        const anchors = buildAnchorsByMode(moduleId, panel, info.mode, false);
        const seenKey = new Set();
        const pushUnique = item => {
            const k = `${item.level}::${item.title.toLowerCase()}::${item.outlineTitle.toLowerCase()}`;
            if (seenKey.has(k)) return;
            seenKey.add(k);
            entries.push(item);
        };

        for (const a of anchors) {
            if (!a.label || a.id === '__top__') continue;
            const path = resolveSettingOutlinePath(a.el, anchors);
            const isSub = a.kind === 'anchor-sub';
            pushUnique({
                moduleId,
                moduleTitle: info.title,
                moduleIcon: info.icon,
                outlineTitle: isSub ? path.outline || info.title : a.label,
                subOutlineTitle: isSub ? a.label : '',
                title: a.label,
                desc: isSub ? `${info.title} · ${path.outline}` : info.title,
                level: isSub ? 'sub-outline' : 'outline',
                targetId: a.el?.id || '',
                targetText: a.label,
                outlineText: a.label,
            });
        }

        const settingNodes = panel.querySelectorAll(
            'label.checkbox_label, label[for], .range-block-title, .inline-drawer-toggle, h3, h4, summary, select[id], .menu_button[id], button[id], input[placeholder]',
        );
        for (const node of settingNodes) {
            if (!isHtmlElement(node) || isIgnorableNode(node)) continue;
            if (node.closest('.popup, dialog')) continue;

            let title = '';
            let targetId = node.id || '';
            if (isHtmlTag(node, 'SELECT')) {
                const labelId = node.getAttribute('aria-labelledby');
                const labelEl = labelId ? document.getElementById(labelId) : null;
                title = labelEl ? readCleanLabelText(labelEl, 48) : node.getAttribute('title') || '';
            } else if (isHtmlTag(node, 'INPUT')) {
                title = node.getAttribute('placeholder') || node.getAttribute('aria-label') || node.getAttribute('title') || '';
            } else {
                title = readCleanLabelText(node, 48);
                if (!targetId && isHtmlTag(node, 'LABEL') && node.htmlFor) {
                    targetId = node.htmlFor;
                }
            }
            title = String(title || '').trim();
            if (!title || title.length < 2) continue;
            if (/^[\d\s.%+\-/*]+$/.test(title)) continue;

            const path = resolveSettingOutlinePath(node, anchors);
            const forHint = isHtmlTag(node, 'LABEL') && node.htmlFor ? panel.querySelector(`[data-for="${CSS.escape(node.htmlFor)}"]`) : null;
            const desc = forHint ? readCleanLabelText(forHint, 90) : '';

            pushUnique({
                moduleId,
                moduleTitle: info.title,
                moduleIcon: info.icon,
                outlineTitle: path.outline || info.title,
                subOutlineTitle: path.subOutline || '',
                title,
                desc,
                level: 'setting',
                targetId,
                targetText: title,
                outlineText: path.subOutline || path.outline || '',
            });
        }
    } finally {
        if (shouldTempHydrate) {
            try {
                mgr.setVisible?.(slotId, false);
                mgr.reconcile?.();
            } catch {
                /* 忽略 */
            }
        }
    }
    return entries;
}

function buildAllWorkspaceSearchEntries() {
    const all = [];
    const mods = getAllRailModules();
    for (const m of mods) {
        if (m.id === FAVORITES_MODULE_ID) continue;
        if (moduleSearchCache.has(m.id)) {
            all.push(...moduleSearchCache.get(m.id));
            continue;
        }
        let entries;
        if (m.id === 'worldinfo') {
            entries = [
                {
                    moduleId: 'worldinfo',
                    moduleTitle: m.title,
                    moduleIcon: m.icon,
                    outlineTitle: m.title,
                    subOutlineTitle: '',
                    title: m.title,
                    desc: MODULE_SEARCH_ALIASES.worldinfo,
                    level: 'module',
                    targetId: '',
                    targetText: m.title,
                    outlineText: '',
                },
            ];
            if (document.getElementById('WI-SP-button')) {
                entries.push(...indexNativeModuleForSearch('WI-SP-button'));
            }
        } else if (m.id === 'st-ui-settings') {
            entries = indexCustomSettingsForSearch();
        } else {
            entries = indexNativeModuleForSearch(m.id);
        }
        moduleSearchCache.set(m.id, entries);
        all.push(...entries);
    }
    return all;
}

export function searchWorkspaceEntries(query, limit = 12) {
    const q = String(query ?? '')
        .trim()
        .toLowerCase();
    if (!q) return [];
    const tokens = q.split(/\s+/).filter(Boolean);
    if (tokens.length === 0) return [];

    const all = buildAllWorkspaceSearchEntries();
    const scored = [];
    const dedup = new Set();

    for (const item of all) {
        const tLow = item.title.toLowerCase();
        const outLow = `${item.outlineTitle} ${item.subOutlineTitle}`.toLowerCase();
        const modLow = item.moduleTitle.toLowerCase();
        const descLow = (item.desc || '').toLowerCase();
        const hay = `${tLow} ${outLow} ${modLow} ${descLow}`;

        if (!tokens.every(tok => hay.includes(tok))) continue;

        const dKey = `${item.moduleId}::${tLow}::${item.outlineTitle.toLowerCase()}`;
        if (dedup.has(dKey)) continue;
        dedup.add(dKey);

        let score = 0;
        if (tLow === q) score += 160;
        else if (tLow.startsWith(q)) score += 110;
        else if (tLow.includes(q)) score += 80;
        else if (tokens.every(tok => tLow.includes(tok))) score += 55;
        else if (outLow.includes(q) || modLow.includes(q)) score += 35;
        else score += 15;

        if (item.level === 'module') score += 28;
        else if (item.level === 'outline') score += 20;
        else if (item.level === 'sub-outline') score += 14;

        scored.push({ item, score });
    }

    scored.sort((a, b) => b.score - a.score || a.item.title.length - b.item.title.length);
    return scored.slice(0, limit).map(x => x.item);
}

function findWorkspaceTargetElement(stage, target) {
    if (!target || !stage) return null;
    if (target.targetId) {
        const byId = document.getElementById(target.targetId);
        if (byId && stage.contains(byId)) return byId;
    }
    const want = String(target.targetText || '').trim().toLowerCase();
    if (!want) return null;

    const candidates = stage.querySelectorAll(
        '.st-set-row, .st-set-card-h, .st-set-subhead, .inline-drawer-toggle, .standoutHeader, .title_restorable, h3, h4, summary, label.checkbox_label, label[for], .range-block-title, .menu_button, button, select[aria-labelledby]',
    );
    let bestFuzzy = null;
    for (const el of candidates) {
        if (!isHtmlElement(el) || isIgnorableNode(el)) continue;
        const textSource = el.classList.contains('st-set-row')
            ? readCleanLabelText(el.querySelector('.st-set-row-t'), 60)
            : readCleanLabelText(el, 60);
        const low = textSource.toLowerCase();
        if (!low) continue;
        if (low === want) return el;
        if (!bestFuzzy && low.includes(want)) bestFuzzy = el;
    }
    return bestFuzzy;
}

export function focusWorkspaceTarget(target) {
    if (!state.mounted || !state.els?.stage || !target) return false;
    const stage = state.els.stage;
    const panel = state.hosted?.node;

    if (panel?.id === 'AdvancedFormatting' && panel.classList.contains('st-ws-mode-tt-assistant')) {
        if (!String(target.outlineText || target.targetText).includes('应用助手')) {
            setFormattingAssistantMode(panel, false);
            applyDrawerExpandMemory(panel, state.activeModule);
            refreshHostedAnchors();
        }
    }

    // 1. 优先命中已有大纲条目
    if (target.level === 'outline' || target.level === 'sub-outline') {
        const want = String(target.targetText || target.outlineText || '').toLowerCase();
        const matchSub = state.subItems.find(x => x.label.toLowerCase() === want) ||
            state.subItems.find(x => x.label.toLowerCase().includes(want));
        if (matchSub) {
            navigateToSubAnchor(matchSub.id);
            return true;
        }
    }

    // 2. 精确搜索具体的设置控件或标题节点（含二级小弹窗入口直达）
    let el = target.sheetId ? stage.querySelector(`[data-set-sheet="${CSS.escape(target.sheetId)}"]`) : null;
    if (!el) el = findWorkspaceTargetElement(stage, target);
    if (!el && target.outlineText) {
        const fallbackSub = state.subItems.find(x => x.label.toLowerCase() === target.outlineText.toLowerCase());
        if (fallbackSub) {
            navigateToSubAnchor(fallbackSub.id);
            if (target.sheetId) openSettingsSheetById(target.sheetId);
            return true;
        }
    }
    if (!el) return false;

    revealCollapsedAncestors(el);

    const visualTarget = resolveVisualAnchorEl(
        el.closest('.st-set-row, .range-block, .inline-drawer-toggle, .title_restorable, .standoutHeader') || el,
    );

    // 如果当前处于分页模式，切换到目标所属大纲分块
    const ownerSub =
        state.subItems.find(x => x.el && (x.el === visualTarget || x.el.contains(visualTarget))) ||
        state.subItems.find(x => target.outlineText && x.label.toLowerCase() === target.outlineText.toLowerCase()) ||
        state.subItems[0];

    if (getLayoutMode() === 'paged' && ownerSub) {
        applyPagedView(ownerSub.id);
    }
    if (ownerSub) {
        syncActiveSubHighlight(ownerSub.id, { scrollSidebar: true, scrollMobTabs: true });
    }
    syncExpandAllButton();

    state.scrollSpyLockUntil = Date.now() + 650;
    const stageRect = stage.getBoundingClientRect();
    const targetRect = getRenderedRect(visualTarget);
    const targetTop = Math.max(0, stage.scrollTop + (targetRect.top - stageRect.top) - 24);
    stage.scrollTo({ top: targetTop, behavior: 'smooth' });

    visualTarget.classList.remove('st-ws-anchor-flash');
    void visualTarget.offsetWidth;
    visualTarget.classList.add('st-ws-anchor-flash');
    window.setTimeout(() => visualTarget?.classList?.remove('st-ws-anchor-flash'), 1100);
    if (target.sheetId) {
        window.setTimeout(() => openSettingsSheetById(target.sheetId), 120);
    }
    return true;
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
    if (
        moduleId !== FAVORITES_MODULE_ID &&
        moduleId !== 'worldinfo' &&
        moduleId !== 'st-ui-settings' &&
        !BUILTIN_DRAWER_IDS.has(moduleId)
    ) {
        return;
    }

    if (
        state.activeModule === moduleId &&
        !opts.forceOpen &&
        !opts.bookName &&
        !opts.target &&
        !opts.favKey &&
        !opts.focusKey
    ) {
        closeWorkspace();
        return;
    }

    closeContextMenu();
    closeSettingsSheet();
    closeSettingsPop();
    state.organizing = false;
    state.hiddenSecOpen = false;
    state.favPickerOpen = false;

    if (moduleId === 'WI-SP-button') {
        releaseHostedPanel();
        document.body.classList.add('st-ws-open');
        syncPopupSkinState();
        syncMobileFullscreenState();
        state.root.classList.add('is-open');
        state.root.setAttribute('aria-hidden', 'false');
        openLegacyWorldInfo(opts);
        if (opts.focusKey) {
            const match = state.subItems.find(x => x.key === opts.focusKey);
            if (match) navigateToSubAnchor(match.id);
        } else if (opts.target) {
            window.setTimeout(() => focusWorkspaceTarget(opts.target), 40);
        }
        return;
    }

    releaseHostedPanel();
    state.activeModule = moduleId;

    const info = getModuleInfo(moduleId);
    state.els.modTitle.textContent = info.title;
    state.els.subTitle.textContent = info.title;
    state.els.subSearch.value = '';
    state.subQuery = '';
    setMobMoreMenuOpen(false);

    document.body.classList.add('st-ws-open');
    syncPopupSkinState();
    syncMobileFullscreenState();
    state.root.classList.add('is-open');
    state.root.setAttribute('aria-hidden', 'false');

    if (moduleId === FAVORITES_MODULE_ID) {
        openFavoritesWorkspace(opts);
        setSubDrawerOpen(shouldAutoOpenSubDrawer(FAVORITES_MODULE_ID, opts));
    } else if (moduleId === 'worldinfo') {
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
        const refreshSettingsAnchors = ({ preserveScroll = false } = {}) => {
            if (preserveScroll) {
                state.scrollSpyLockUntil = Math.max(state.scrollSpyLockUntil, Date.now() + 200);
            }
            const prevId = state.activeSubId;
            state.subItems = applyOutlineCustomization('st-ui-settings', buildCustomSettingsAnchors(state.els.stage));
            syncCurrentStageLayout();
            state.activeSubId = state.subItems.some(x => x.id === prevId)
                ? prevId
                : (state.subItems.find(x => !x.hidden && !x.groupHidden)?.id ?? state.subItems[0]?.id ?? null);
            renderSubSidebar();
            applyPagedView(state.activeSubId);
        };
        renderSettingsPage(state.els.stage, {
            onSkinChange: () => state.onSkinChange?.(),
            onRerender: refreshSettingsAnchors,
            onClearLocalCache: clearCollapsedDrawerMemory,
            onOpenModule: modId => openWorkspace(modId, { forceOpen: true }),
        });
        refreshSettingsAnchors();
        state.els.stage.scrollTop = 0;
        setSubDrawerOpen(shouldAutoOpenSubDrawer('st-ui-settings', opts));
    } else {
        setSubDrawerOpen(false);
        state.els.head.hidden = false;
        hostNativeDrawer(moduleId, info.mode);
        setSubDrawerOpen(shouldAutoOpenSubDrawer(moduleId, opts));
    }

    renderModalRail();
    syncExpandAllButton();
    if (opts.focusKey && moduleId !== 'worldinfo' && moduleId !== FAVORITES_MODULE_ID) {
        const match = state.subItems.find(x => x.key === opts.focusKey);
        if (match) {
            window.setTimeout(() => navigateToSubAnchor(match.id), 20);
        }
    } else if (opts.target && moduleId !== 'worldinfo' && moduleId !== FAVORITES_MODULE_ID) {
        window.setTimeout(() => focusWorkspaceTarget(opts.target), 30);
    }
    state.onStateChange?.(state.activeModule);
}

function openLegacyWorldInfo(opts = {}) {
    releaseHostedPanel();
    state.activeModule = 'WI-SP-button';
    state.els.head.hidden = false;
    state.els.modTitle.textContent = '世界书 · 全局设置';
    state.els.subTitle.textContent = '世界书 · 全局设置';
    hostNativeDrawer('WI-SP-button', 'generic');
    setSubDrawerOpen(shouldAutoOpenSubDrawer('WI-SP-button', opts));
    void syncNativeWorldInfoSelectUILazy();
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

    let rawItems = [];
    if (mode === 'extensions') {
        panel.classList.add('st-ws-mode-ext');
        applyDrawerExpandMemory(panel, state.activeModule);
        rawItems = buildExtensionsAnchors(panel);
        bindHostedExtensionsObserver(panel);
    } else if (mode === 'user-settings') {
        panel.classList.add('st-ws-mode-user-settings');
        applyDrawerExpandMemory(panel, state.activeModule);
        rawItems = buildUserSettingsAnchors(panel);
    } else if (mode === 'formatting') {
        const hasTtAssistant = Boolean(panel.querySelector(':scope > #tt-assistant'));
        if (hasTtAssistant) {
            setFormattingAssistantMode(panel, true);
        } else {
            panel.classList.add('st-ws-mode-formatting');
            applyDrawerExpandMemory(panel, state.activeModule);
        }
        rawItems = buildFormattingAnchors(panel);
    } else if (mode === 'ai-config') {
        panel.classList.add('st-ws-mode-ai-config');
        applyDrawerExpandMemory(panel, state.activeModule);
        rawItems = buildAiConfigAnchors(panel);
    } else if (mode === 'generic') {
        panel.classList.add('st-ws-mode-flat');
        applyDrawerExpandMemory(panel, state.activeModule);
        rawItems = buildGenericDrawerAnchors(panel, getModuleInfo(state.activeModule).title);
    } else {
        panel.classList.add('st-ws-mode-flat');
        rawItems = [];
    }

    state.subItems = applyOutlineCustomization(state.activeModule, rawItems);
    syncCurrentStageLayout();
    state.activeSubId = state.subItems.find(x => !x.hidden && !x.groupHidden)?.id ?? state.subItems[0]?.id ?? null;
    renderSubSidebar();
    applyPagedView(state.activeSubId);
    syncExpandAllButton();
    state.els.stage.scrollTop = 0;
    moduleSearchCache.delete(state.activeModule);

    if (panel.id === 'right-nav-panel') {
        panel.querySelector('#rm_print_characters_block')?.dispatchEvent(new Event('scroll'));
    }
}

export function closeWorkspace() {
    if (!state.mounted || !state.activeModule) return;
    closeContextMenu();
    state.organizing = false;
    setSubDrawerOpen(false);
    closeSettingsConfirmModal();
    closeSettingsSheet();
    closeSettingsPop();
    setMobMoreMenuOpen(false);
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
    if (state.ctxMenuEl) {
        closeContextMenu();
        return true;
    }
    if (handleSettingsModalBack()) {
        return true;
    }
    if (state.els?.mobMoreMenu && !state.els.mobMoreMenu.hidden) {
        setMobMoreMenuOpen(false);
        return true;
    }
    if (state.root?.classList.contains('is-sub-drawer-open')) {
        if (state.organizing) {
            setOrganizing(false);
            return true;
        }
        setSubDrawerOpen(false);
        return true;
    }
    if (state.activeModule === 'worldinfo' && handleWorldInfoBackIfLoaded()) {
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

export function mountWorkspace({
    onStateChange,
    onMountWorldInfo,
    onUnmountWorldInfo,
    onSkinChange,
    getQuickTools,
    triggerQuickTool,
} = {}) {
    if (state.mounted || document.getElementById(WS_ID)) return;
    state.mounted = true;
    preloadTauriDrawers();
    syncMobileFullscreenState();
    window.addEventListener('tt-window-changed', syncMobileFullscreenState);
    window.addEventListener('resize', syncMobileFullscreenState, { passive: true });
    state.onStateChange = onStateChange ?? null;
    state.onMountWorldInfo = onMountWorldInfo ?? null;
    state.onUnmountWorldInfo = onUnmountWorldInfo ?? null;
    state.onSkinChange = onSkinChange ?? null;
    state.getQuickTools = getQuickTools ?? null;
    state.triggerQuickTool = triggerQuickTool ?? null;

    const root = document.createElement('div');
    root.id = WS_ID;
    root.className = 'st-shell-root';
    root.setAttribute('aria-hidden', 'true');
    root.innerHTML = `
        <div class="st-ws-backdrop"></div>
        <div class="st-ws-shell" role="dialog" aria-label="设置">
            <aside class="st-ws-mrail" aria-label="功能模块切换"></aside>
            <div class="st-ws-sub-veil"></div>
            <aside class="st-ws-sub" hidden>
                <div class="st-ws-sub-head">
                    <div class="st-ws-sub-head-row">
                        <span class="st-ws-mod-title"></span>
                        <div class="st-ws-sub-head-acts">
                            <button type="button" class="st-ws-org-btn st-ws-fav-add-btn" data-act="toggle-fav-picker" title="添加更多收藏" hidden>
                                <i class="fa-solid fa-plus"></i>
                                <span>添加</span>
                            </button>
                            <button type="button" class="st-ws-org-btn" data-act="toggle-org" title="整理和排序目录" hidden>
                                <i class="fa-solid fa-sort"></i>
                                <span>整理和排序</span>
                            </button>
                            <button type="button" class="st-icon-btn st-ws-sub-close" data-act="close-sub" title="收起目录">
                                <i class="fa-solid fa-xmark"></i>
                            </button>
                        </div>
                    </div>
                    <input type="search" class="st-ws-sub-search" placeholder="筛选分组…" autocomplete="off" spellcheck="false">
                    <div class="st-ws-org-bar" hidden>
                        <span class="st-ws-org-hint">拖动排序、收藏或隐藏</span>
                        <button type="button" class="st-ws-org-reset" data-act="reset-org" title="恢复当前页面默认顺序与显示" hidden>重置</button>
                    </div>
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
                        <button type="button" class="st-btn st-btn-ghost st-ws-expand-btn" data-act="toggle-expand" hidden>
                            <i class="fa-solid fa-angles-down"></i>
                            <span class="st-ws-expand-txt">展开</span>
                        </button>
                        <div class="st-ws-mob-more-wrap" hidden>
                            <button type="button" class="st-icon-btn st-ws-mob-more-btn" data-act="toggle-mob-more" title="更多选项" aria-label="更多选项" aria-expanded="false">
                                <i class="fa-solid fa-ellipsis-vertical"></i>
                            </button>
                            <div class="st-ws-mob-more-menu" role="menu" hidden>
                                <button type="button" class="st-ws-mob-more-item st-ws-mob-layout-item" data-act="toggle-layout" role="menuitem" hidden>
                                    <i class="fa-regular fa-clone"></i>
                                    <span>切换为分页浏览</span>
                                </button>
                                <button type="button" class="st-ws-mob-more-item st-ws-mob-expand-item" data-act="toggle-expand" role="menuitem" hidden>
                                    <i class="fa-solid fa-angles-down"></i>
                                    <span>全部展开</span>
                                </button>
                            </div>
                        </div>
                        <button type="button" class="st-icon-btn st-ws-close-btn" data-act="close" title="关闭设置" aria-label="关闭设置">
                            <i class="fa-solid fa-xmark"></i>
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
        favAddBtn: root.querySelector('.st-ws-fav-add-btn'),
        orgBtn: root.querySelector('.st-ws-org-btn:not(.st-ws-fav-add-btn)'),
        orgBar: root.querySelector('.st-ws-org-bar'),
        orgHint: root.querySelector('.st-ws-org-hint'),
        orgReset: root.querySelector('.st-ws-org-reset'),
        subSearch: root.querySelector('.st-ws-sub-search'),
        subList: root.querySelector('.st-ws-sub-list'),
        head: root.querySelector('.st-ws-head'),
        subTitle: root.querySelector('.st-ws-sub-title'),
        mobTabsWrap: root.querySelector('.st-ws-mob-tabs-wrap'),
        mobTabs: root.querySelector('.st-ws-mob-tabs'),
        layoutToggle: root.querySelector('.st-ws-layout-btn'),
        expandToggle: root.querySelector('.st-ws-expand-btn'),
        mobMoreWrap: root.querySelector('.st-ws-mob-more-wrap'),
        mobMoreBtn: root.querySelector('.st-ws-mob-more-btn'),
        mobMoreMenu: root.querySelector('.st-ws-mob-more-menu'),
        mobMoreLayout: root.querySelector('.st-ws-mob-layout-item'),
        mobMoreExpand: root.querySelector('.st-ws-mob-expand-item'),
        closeBtn: root.querySelector('.st-ws-close-btn'),
        stage: root.querySelector('.st-ws-stage'),
    };

    bindSubResizer(root.querySelector('.st-ws-sub-resizer'), state.els.subCol);

    root.querySelector('.st-ws-backdrop').addEventListener('click', () => closeWorkspace());
    state.els.closeBtn?.addEventListener('click', () => closeWorkspace());
    state.els.expandToggle?.addEventListener('click', () => toggleAllWorkspaceCollapsibles());
    state.els.mobMoreBtn?.addEventListener('click', event => {
        event.stopPropagation();
        setMobMoreMenuOpen(Boolean(state.els.mobMoreMenu?.hidden));
    });
    state.els.mobMoreLayout?.addEventListener('click', () => {
        const nextMode = getLayoutMode() === 'paged' ? 'scroll' : 'paged';
        setMobMoreMenuOpen(false);
        setPref('wsLayoutMode', nextMode);
    });
    state.els.mobMoreExpand?.addEventListener('click', () => {
        setMobMoreMenuOpen(false);
        toggleAllWorkspaceCollapsibles();
    });
    state.outsidePointerHandler = event => {
        if (state.ctxMenuEl && (!isDomNode(event.target) || !state.ctxMenuEl.contains(event.target))) {
            closeContextMenu();
        }
        if (!state.els?.mobMoreMenu || state.els.mobMoreMenu.hidden) return;
        if (isDomNode(event.target) && state.els.mobMoreWrap?.contains(event.target)) return;
        setMobMoreMenuOpen(false);
    };
    document.addEventListener('pointerdown', state.outsidePointerHandler, { passive: true });
    state.els.subToggle.addEventListener('click', () => {
        setSubDrawerOpen(!state.root.classList.contains('is-sub-drawer-open'));
    });
    state.els.favAddBtn?.addEventListener('click', () => {
        if (state.activeModule !== FAVORITES_MODULE_ID) return;
        if (state.favPickerOpen && getFavoritesCount() > 0) {
            activateFavoriteItem(state.activeFavKey || getFavorites()[0]?.key);
            renderFavoritesSidebar();
        } else {
            state.favPickerQuery = '';
            renderFavoritesPickerStage();
            if (isMobileWorkspaceViewport()) setSubDrawerOpen(false);
        }
    });
    state.els.orgBtn?.addEventListener('click', () => {
        setOrganizing(!state.organizing);
    });
    state.els.orgReset?.addEventListener('click', () => {
        if (!state.activeModule || state.activeModule === FAVORITES_MODULE_ID) return;
        // 恢复隐藏项展开态并清除本模块排序与隐藏记录
        for (const item of state.subItems) {
            if (item.hidden) restoreBlockExpandOnUnhide(item);
        }
        resetModuleOutlinePrefs(state.activeModule);
        state.hiddenSecOpen = false;
        reapplyCurrentModuleOutline({ preserveScroll: false });
    });
    root.querySelector('[data-act="close-sub"]')?.addEventListener('click', () => setSubDrawerOpen(false));
    state.els.subVeil.addEventListener('click', () => setSubDrawerOpen(false));
    state.unbindSwipe?.();
    state.unbindSwipe = bindSwipeDrawer(root.querySelector('.st-ws-shell'), {
        maxWidth: 768,
        extraExcludeSelector: '.st-ws-sub.is-organizing .st-ws-sub-list',
        isOpen: () => Boolean(state.root?.classList.contains('is-sub-drawer-open')),
        canOpen: () =>
            isWorkspaceOpen() &&
            Boolean(state.els?.subCol && !state.els.subCol.hidden) &&
            !document.querySelector('#st-settings-confirm-modal.is-open, #st-settings-sheet-modal.is-open'),
        canClose: () => isWorkspaceOpen(),
        onOpen: () => setSubDrawerOpen(true),
        onClose: () => setSubDrawerOpen(false),
    });

    state.els.modalRail.addEventListener('click', event => {
        const btn = event.target.closest('[data-ws-mod]');
        if (!btn) return;
        openWorkspace(btn.dataset.wsMod, { forceOpen: true });
    });

    state.els.subList.addEventListener('click', event => {
        if (Date.now() < state.suppressSubClickUntil) return;
        closeContextMenu();
        const actBtn = event.target.closest('[data-act]');
        if (actBtn) {
            const act = actBtn.dataset.act;
            if (act === 'toggle-fav') {
                toggleSubItemFavorite(actBtn.dataset.subId);
                return;
            }
            if (act === 'toggle-hide') {
                toggleSubItemHidden(actBtn.dataset.subId);
                return;
            }
            if (act === 'remove-fav') {
                handleRemoveFavoriteInFavMode(actBtn.dataset.favKey);
                return;
            }
            if (act === 'toggle-hidden-sec') {
                state.hiddenSecOpen = !state.hiddenSecOpen;
                renderSubSidebar();
                return;
            }
        }
        const favBtn = event.target.closest('.st-ws-sub-item[data-fav-key]');
        if (favBtn) {
            activateFavoriteItem(favBtn.dataset.favKey);
            setSubDrawerOpen(false);
            return;
        }
        const btn = event.target.closest('.st-ws-sub-item[data-sub-id]');
        if (!btn) return;
        navigateToSubAnchor(btn.dataset.subId);
        setSubDrawerOpen(false);
    });

    state.els.subList.addEventListener('contextmenu', event => {
        const row = event.target.closest('.st-ws-sub-row');
        if (!row || row.classList.contains('is-pinned')) return;
        event.preventDefault();
        openItemContextMenu(row, event.clientX, event.clientY);
    });

    state.els.subList.addEventListener('scroll', closeContextMenu, { passive: true });
    bindSubListDragSort(state.els.subList);

    state.els.mobTabs?.addEventListener('click', event => {
        const favTab = event.target.closest('[data-fav-key]');
        if (favTab) {
            activateFavoriteItem(favTab.dataset.favKey);
            return;
        }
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

    // 监听舞台内「收藏选择器 / 快捷工具运行 / 沉底折叠块点击展开 / 原生 .inline-drawer-toggle 折叠记忆」
    state.els.stage.addEventListener('click', event => {
        const fpTab = event.target.closest('[data-fp-tab]');
        if (fpTab) {
            state.favPickerTab = fpTab.dataset.fpTab;
            state.favPickerQuery = '';
            renderFavoritesPickerStage();
            return;
        }
        const fpToggle = event.target.closest('[data-fp-toggle]');
        if (fpToggle) {
            try {
                const payload = JSON.parse(fpToggle.dataset.fpToggle || '{}');
                const added = toggleFavoriteItem(payload);
                fpToggle.classList.toggle('is-faved', added);
                const starIcon = fpToggle.querySelector('.st-ws-fp-star i');
                if (starIcon) starIcon.className = `${added ? 'fa-solid' : 'fa-regular'} fa-star`;
                renderModalRail();
                renderFavoritesSidebar();
            } catch {
                /* 忽略 */
            }
            return;
        }
        const runTool = event.target.closest('[data-act="fav-run-tool"]');
        if (runTool) {
            const ok = state.triggerQuickTool?.(
                runTool.dataset.toolSrc || '',
                runTool.dataset.toolKey || '',
                runTool.dataset.toolLabel || '',
            );
            if (!ok) {
                globalThis.toastr?.info?.('当前未找到该快捷工具，请确认对应扩展已启用');
            }
            return;
        }
        const favJump = event.target.closest('[data-fav-jump]');
        if (favJump) {
            openWorkspace(favJump.dataset.favJump, { forceOpen: true });
            return;
        }
        const favGoto = event.target.closest('[data-act="fav-goto-mod"]');
        if (favGoto) {
            openWorkspace(favGoto.dataset.modId, {
                forceOpen: true,
                focusKey: favGoto.dataset.itemKey || '',
            });
            return;
        }
        const favRem = event.target.closest('[data-act="remove-fav"]');
        if (favRem) {
            handleRemoveFavoriteInFavMode(favRem.dataset.favKey);
            return;
        }
        const collapsedSec = event.target.closest('.st-ws-sec-collapsed');
        if (collapsedSec) {
            collapsedSec.classList.remove('st-ws-sec-collapsed');
            return;
        }
        if (state.activeModule === 'rightNavHolder' && event.target.closest('.character_select, .group_select, #rm_button_back_from_create')) {
            scheduleRefreshHostedAnchors();
        }
        const toggle = event.target.closest('.inline-drawer-toggle');
        if (!toggle || !state.hosted?.node) return;
        const drawerEl = toggle.closest('.inline-drawer');
        if (!isHtmlElement(drawerEl)) return;
        const key = drawerEl.dataset.btuDrawerKey;
        // 等待酒馆/TT 原生点击回调完成切换后再读取最新状态
        window.setTimeout(() => {
            if (!drawerEl.isConnected) return;
            syncExpandAllButton();
            if (!key) return;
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
        }, 45);
    });

    state.els.stage.addEventListener(
        'toggle',
        event => {
            if (isHtmlTag(event.target, 'DETAILS')) {
                syncExpandAllButton();
            }
        },
        true,
    );

    // 当用户在 API/预设页切换下拉框（例如切换 API 源）导致酒馆动态显隐某些分组时，同步刷新锚点目录
    state.els.stage.addEventListener('change', event => {
        if (!state.hosted) return;
        if (isHtmlTag(event.target, 'SELECT')) {
            scheduleRefreshHostedAnchors();
        }
    });

    let lastWsLayoutMode = getLayoutMode();
    let lastShowFavs = getPrefs().showWorkspaceFavorites !== false;
    state.unsubPrefs = onPrefsChange(prefs => {
        if (state.root && Number.isFinite(prefs.wsSubWidth)) {
            state.root.style.setProperty('--st-ws-sub-w', `${prefs.wsSubWidth}px`);
        }
        const nextShowFavs = prefs.showWorkspaceFavorites !== false;
        if (nextShowFavs !== lastShowFavs) {
            lastShowFavs = nextShowFavs;
            if (isWorkspaceOpen()) {
                renderModalRail();
                if (!nextShowFavs && state.activeModule === FAVORITES_MODULE_ID) {
                    openWorkspace('st-ui-settings', { forceOpen: true });
                }
            }
        }
        const nextLayoutMode = prefs.wsLayoutMode === 'paged' ? 'paged' : 'scroll';
        if (nextLayoutMode !== lastWsLayoutMode) {
            lastWsLayoutMode = nextLayoutMode;
            if (isWorkspaceOpen() && state.activeModule !== 'worldinfo') {
                syncLayoutModeButton();
                applyPagedView(state.activeSubId);
                if (nextLayoutMode === 'scroll' && state.activeSubId) {
                    const activeSub = state.subItems.find(x => x.id === state.activeSubId);
                    if (isHtmlElement(activeSub?.el) && activeSub.el !== state.hosted?.node) {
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

    state.escHandler = event => {
        if (event.key === 'Escape' && isWorkspaceOpen()) {
            if (state.ctxMenuEl) {
                closeContextMenu();
                return;
            }
            if (handleSettingsModalBack()) return;
            if (document.querySelector('dialog[open], .popup[open]')) return;
            if (state.els?.mobMoreMenu && !state.els.mobMoreMenu.hidden) {
                setMobMoreMenuOpen(false);
                return;
            }
            if (state.organizing) {
                setOrganizing(false);
                return;
            }
            closeWorkspace();
        }
    };
    document.addEventListener('keydown', state.escHandler);
}

export function unmountWorkspace() {
    closeContextMenu();
    window.removeEventListener('tt-window-changed', syncMobileFullscreenState);
    window.removeEventListener('resize', syncMobileFullscreenState);
    if (state.outsidePointerHandler) {
        document.removeEventListener('pointerdown', state.outsidePointerHandler);
        state.outsidePointerHandler = null;
    }
    if (state.escHandler) {
        document.removeEventListener('keydown', state.escHandler);
        state.escHandler = null;
    }
    state.unsubPrefs?.();
    state.unsubPrefs = null;
    state.unbindSwipe?.();
    state.unbindSwipe = null;
    unmountSettingsConfirmModal();
    document.body.classList.remove('st-mob-fullscreen');
    closeWorkspace();
    state.root?.remove();
    state.root = null;
    state.els = null;
    state.mounted = false;
}
