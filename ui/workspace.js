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

import { esc, getCtx, isTauriTavern } from '../shelf/util.js';
import { syncPopupSkinState } from '../themes/palette.js';
import { getPrefs, setPref, onPrefsChange } from '../shelf/prefs.js';
import {
    renderSettingsPage,
    handleSettingsModalBack,
    closeSettingsConfirmModal,
    unmountSettingsConfirmModal,
} from './settings.js';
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
    'st-ui-settings': '界面设置 皮肤 主题 极简 纸质 液态玻璃 文库纸 暮色纸 书架 卡片 宽度 手机端工具栏 下滑隐藏 按键收起 始终显示 平铺 分页 手机 阅读页 贴边按钮 耳标 布局 横向 纵向 双击 模糊 缓存 清除 清理 存储 恢复默认 重置',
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
    outsidePointerHandler: null,
    escHandler: null,
    unsubPrefs: null,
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
    if (!(targetEl instanceof HTMLElement)) return;
    let cur = targetEl;
    const scope = state.hosted?.node || state.els?.stage;
    while (cur && (!scope || scope.contains(cur) || cur === scope)) {
        if (cur instanceof HTMLDetailsElement && !cur.open) {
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
    if (!stage) return;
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
        const topEls = [...panel.children].filter(c => c instanceof HTMLElement && c !== contentWrap);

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
            c => c instanceof HTMLElement && c !== colsWrap && c !== col1 && c !== col2,
        );
        const focusEl = resolveVisualAnchorEl(primarySub.el);

        if (primarySub.id === '__top__') {
            if (colsWrap) colsWrap.classList.add('st-ws-paged-hidden');
            else {
                col1?.classList.add('st-ws-paged-hidden');
                col2?.classList.add('st-ws-paged-hidden');
            }
        } else if (focusEl instanceof HTMLElement && panel.contains(focusEl)) {
            for (const el of topEls) el.classList.add('st-ws-paged-hidden');
            hideSiblingsAlongPath(panel, focusEl);
            const drawer = focusEl.classList.contains('inline-drawer')
                ? focusEl
                : focusEl.querySelector(':scope > .inline-drawer');
            if (drawer instanceof HTMLElement) setInlineDrawerOpenState(drawer, true);
        }
        return;
    }

    // 5. AI 响应配置 & 通用抽屉面板：核心区域与分组切页
    const focusEl = resolveVisualAnchorEl(primarySub.el);
    const isStandaloneBlock = el =>
        el instanceof HTMLElement &&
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
    } else if (focusEl instanceof HTMLElement && panel.contains(focusEl)) {
        if (isStandaloneBlock(focusEl)) {
            hideSiblingsAlongPath(panel, focusEl);
        } else {
            // 裸标题（无独立容器包装）时不隐藏同一父级下的表单控件，仅隐藏独立的折叠抽屉并滚动聚焦
            for (const block of panel.querySelectorAll('.inline-drawer, details, .st-ws-sec-block, #completion_prompt_manager')) {
                if (block instanceof HTMLElement && !block.contains(focusEl)) {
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
    const show = state.subItems.length > 1 && state.activeModule !== 'worldinfo';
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
        if (!(d instanceof HTMLElement) || d.closest('.st-ws-paged-hidden')) return false;
        if (!isRenderedElement(d, scopeVisible)) return false;
        const parts = getInlineDrawerParts(d);
        return Boolean(parts?.toggle);
    });

    const details = [...rootScope.querySelectorAll('details')].filter(det => {
        if (!(det instanceof HTMLDetailsElement) || det.closest('.st-ws-paged-hidden')) return false;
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

/* 兼容契约 #5：保留 getClientRects() 过滤隐藏页签，同时穿透 TauriTavern 的 display:contents 扩展容器 */
function isRenderedElement(el, scopeVisible = true) {
    if (!(el instanceof HTMLElement) || isIgnorableNode(el)) return false;
    if (!scopeVisible) return true;
    if (el.getClientRects().length > 0) return true;
    if (getComputedStyle(el).display !== 'contents') return false;
    for (const child of el.children) {
        if (child instanceof HTMLElement && isRenderedElement(child, true)) return true;
    }
    return false;
}

function resolveVisualAnchorEl(el) {
    if (!(el instanceof HTMLElement)) return el;
    let cur = el;
    let depth = 0;
    while (cur instanceof HTMLElement && depth < 5 && getComputedStyle(cur).display === 'contents') {
        const directDrawer = [...cur.children].find(
            c => c instanceof HTMLElement && !isIgnorableNode(c) && c.classList.contains('inline-drawer'),
        );
        const next =
            directDrawer ||
            [...cur.children].find(c => c instanceof HTMLElement && !isIgnorableNode(c) && (c.getClientRects().length > 0 || getComputedStyle(c).display === 'contents'));
        if (!next) break;
        cur = next;
        depth += 1;
    }
    return cur;
}

function getRenderedRect(el) {
    const target = resolveVisualAnchorEl(el);
    return target instanceof HTMLElement ? target.getBoundingClientRect() : { top: 0, bottom: 0, left: 0, right: 0 };
}

function readCleanLabelText(node, maxLen = 36) {
    if (!(node instanceof HTMLElement)) return '';
    const clone = node.cloneNode(true);
    if (clone instanceof HTMLElement) {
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

function extractCleanTitle(el, fallback = '未命名分组') {
    if (!(el instanceof HTMLElement)) return fallback;
    const candidates = [
        el.querySelector(':scope > .inline-drawer-toggle b'),
        el.querySelector(':scope > .inline-drawer-toggle strong'),
        el.querySelector(':scope > .inline-drawer-toggle span:not(.inline-drawer-icon)'),
        el.querySelector(':scope > .inline-drawer-toggle'),
        el.querySelector(':scope > summary'),
        el.querySelector(':scope > .st-set-card-head .st-set-card-h'),
        el.querySelector('.st-set-card-h'),
        el.querySelector('.st-modern-card-title'),
        el.querySelector(':scope > .standoutHeader, :scope > .title_restorable'),
        el.querySelector(':scope > h3, :scope > h4'),
        el.querySelector('.inline-drawer-toggle b'),
        el.querySelector('.inline-drawer-toggle strong'),
        el.querySelector('.inline-drawer-toggle span:not(.inline-drawer-icon)'),
        el.querySelector('.inline-drawer-toggle'),
        el.querySelector('summary'),
        el.querySelector('.standoutHeader, h3, h4'),
    ];
    for (const c of candidates) {
        if (!c) continue;
        const txt = readCleanLabelText(c, 36);
        if (txt) return txt;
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
/* 顶层 & 次级大纲统一抽取（自底向上 + display:contents 穿透）            */
/* ------------------------------------------------------------------ */

function collectTopLevelVisibleDrawers(panel, scopeVisible = isRenderedElement(panel, true)) {
    if (!(panel instanceof HTMLElement)) return [];
    return [...panel.querySelectorAll('.inline-drawer')].filter(d => {
        if (!isRenderedElement(d, scopeVisible)) return false;
        const anc = d.parentElement?.closest('.inline-drawer');
        if (anc && panel.contains(anc)) return false;
        const parts = getInlineDrawerParts(d);
        return Boolean(parts?.toggle && readCleanLabelText(parts.toggle));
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

function collectSubHeadings(container, { scopeVisible = true, parentLabel = '', maxItems = 24 } = {}) {
    if (!(container instanceof HTMLElement)) return [];
    const results = [];
    const seenEl = new Set();
    const seenLabels = new Set();
    if (parentLabel) seenLabels.add(parentLabel.toLowerCase());

    const containerParts = container.classList.contains('inline-drawer') ? getInlineDrawerParts(container) : null;
    const containerToggle = containerParts?.toggle || null;

    const candidates = container.querySelectorAll('.inline-drawer, details, .standoutHeader, .title_restorable, .st-set-subhead, h3, h4');
    for (const raw of candidates) {
        if (results.length >= maxItems) break;
        if (!(raw instanceof HTMLElement)) continue;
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
        } else if (raw instanceof HTMLDetailsElement) {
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
        c => c instanceof HTMLElement && c !== contentWrap && isRenderedElement(c, scopeVisible),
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
    if (promptMgr instanceof HTMLElement && isRenderedElement(promptMgr, scopeVisible)) {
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
        if (!(h instanceof HTMLElement) || !isRenderedElement(h, scopeVisible)) continue;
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

function buildExtensionsAnchors(panel, scopeVisible = isRenderedElement(panel, true)) {
    const topItem = { id: '__top__', label: '扩展管理与总览', kind: 'anchor-top', el: panel };
    const cols = [panel.querySelector('#extensions_settings'), panel.querySelector('#extensions_settings2')].filter(Boolean);
    if (cols[0]?.parentElement && cols[0].parentElement !== panel) {
        cols[0].parentElement.classList.add('st-ws-stack-cols');
    }

    const groups = [];
    const seenLabels = new Set();
    let idx = 0;

    for (const col of cols) {
        if (!isRenderedElement(col, scopeVisible)) continue;
        for (const child of [...col.children]) {
            if (!isRenderedElement(child, scopeVisible)) continue;

            const directDrawers = [...child.children].filter(
                c =>
                    isRenderedElement(c, scopeVisible) &&
                    (c.classList.contains('inline-drawer') || Boolean(c.querySelector(':scope > .inline-drawer'))),
            );
            if (child.classList.contains('extension_container') && directDrawers.length > 1) {
                for (const sub of directDrawers) {
                    const targetEl = resolveVisualAnchorEl(sub);
                    const label = extractCleanTitle(targetEl, '') || extractCleanTitle(sub, '');
                    if (!label) continue;
                    const norm = label.toLowerCase();
                    if (seenLabels.has(norm)) continue;
                    seenLabels.add(norm);
                    appendPrimaryWithSubs(groups, { id: `ext-${++idx}`, label, el: targetEl, scopeVisible });
                }
            } else {
                const targetEl = resolveVisualAnchorEl(child);
                const label = extractCleanTitle(targetEl, '') || extractCleanTitle(child, '');
                if (!label) continue;
                const norm = label.toLowerCase();
                if (seenLabels.has(norm)) continue;
                seenLabels.add(norm);
                appendPrimaryWithSubs(groups, { id: `ext-${++idx}`, label, el: targetEl, scopeVisible });
            }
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
    if (!(parent instanceof HTMLElement) || parent === panel || !panel.contains(parent)) return headingEl;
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
        if (!(raw instanceof HTMLElement) || !isRenderedElement(raw, scopeVisible)) continue;
        if (raw.closest('.inline-drawer, button, .menu_button, .right_menu_button, .popup, .range-block-range')) continue;
        if (drawers.some(d => d.contains(raw))) continue;
        if (raw.matches('h3, h4')) {
            const outer = raw.closest('.standoutHeader, .title_restorable');
            if (outer && seenEls.has(outer)) continue;
        }
        const label = raw instanceof HTMLDetailsElement
            ? readCleanLabelText(raw.querySelector(':scope > summary'), 36)
            : readCleanLabelText(raw, 36);
        if (!label) continue;
        const norm = label.toLowerCase();
        if (seenLabels.has(norm) || norm === 'api' && baseLabel === 'API 连接') continue;

        const targetEl = raw instanceof HTMLDetailsElement ? raw : resolveDedicatedSectionContainer(raw, panel);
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
    const focusEl = resolveVisualAnchorEl(sub.el);
    revealCollapsedAncestors(focusEl);

    if (getLayoutMode() === 'paged') {
        applyPagedView(subId);
        if (focusEl instanceof HTMLElement && focusEl !== panel && (sub.kind === 'anchor-sub' || focusEl.matches('h3, h4, .standoutHeader, .title_restorable'))) {
            const stageRect = stage.getBoundingClientRect();
            const targetRect = getRenderedRect(focusEl);
            stage.scrollTop = Math.max(0, stage.scrollTop + (targetRect.top - stageRect.top) - 14);
        } else {
            stage.scrollTop = 0;
        }
        syncExpandAllButton();
        return;
    }

    if (sub.kind === 'anchor-top' || !focusEl || focusEl === panel) {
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
        if (!item.el?.isConnected || !isRenderedElement(item.el, true)) continue;
        const rect = getRenderedRect(item.el);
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

    state.subItems = buildAnchorsByMode(state.activeModule, panel, mode, true);

    if (!state.subItems.some(x => x.id === prevActive)) {
        state.activeSubId = state.subItems[0]?.id ?? null;
    }
    renderSubSidebar();
    applyPagedView(state.activeSubId);
    syncExpandAllButton();
    moduleSearchCache.delete(state.activeModule);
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
    if (open) setMobMoreMenuOpen(false);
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
    syncExpandAllButton();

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
            const desc = readCleanLabelText(node.querySelector('.st-set-row-s'), 90);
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
            });
        }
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
    if (!(panel instanceof HTMLElement)) return entries;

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
            if (!(node instanceof HTMLElement) || isIgnorableNode(node)) continue;
            if (node.closest('.popup, dialog')) continue;

            let title = '';
            let targetId = node.id || '';
            if (node instanceof HTMLSelectElement) {
                const labelId = node.getAttribute('aria-labelledby');
                const labelEl = labelId ? document.getElementById(labelId) : null;
                title = labelEl ? readCleanLabelText(labelEl, 48) : node.getAttribute('title') || '';
            } else if (node instanceof HTMLInputElement) {
                title = node.getAttribute('placeholder') || node.getAttribute('aria-label') || node.getAttribute('title') || '';
            } else {
                title = readCleanLabelText(node, 48);
                if (!targetId && node instanceof HTMLLabelElement && node.htmlFor) {
                    targetId = node.htmlFor;
                }
            }
            title = String(title || '').trim();
            if (!title || title.length < 2) continue;
            if (/^[\d\s.%+\-/*]+$/.test(title)) continue;

            const path = resolveSettingOutlinePath(node, anchors);
            const forHint = node instanceof HTMLLabelElement && node.htmlFor ? panel.querySelector(`[data-for="${CSS.escape(node.htmlFor)}"]`) : null;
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
        if (!(el instanceof HTMLElement) || isIgnorableNode(el)) continue;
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

    // 2. 精确搜索具体的设置控件或标题节点
    let el = findWorkspaceTargetElement(stage, target);
    if (!el && target.outlineText) {
        const fallbackSub = state.subItems.find(x => x.label.toLowerCase() === target.outlineText.toLowerCase());
        if (fallbackSub) {
            navigateToSubAnchor(fallbackSub.id);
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
    if (moduleId !== 'worldinfo' && moduleId !== 'st-ui-settings' && !BUILTIN_DRAWER_IDS.has(moduleId)) {
        return;
    }

    if (state.activeModule === moduleId && !opts.forceOpen && !opts.bookName && !opts.target) {
        closeWorkspace();
        return;
    }

    if (moduleId === 'WI-SP-button') {
        releaseHostedPanel();
        document.body.classList.add('st-ws-open');
        syncPopupSkinState();
        syncMobileFullscreenState();
        state.root.classList.add('is-open');
        state.root.setAttribute('aria-hidden', 'false');
        openLegacyWorldInfo();
        if (opts.target) {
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
            onClearLocalCache: clearCollapsedDrawerMemory,
        });
        refreshSettingsAnchors();
        state.els.stage.scrollTop = 0;
    } else {
        setSubDrawerOpen(false);
        state.els.head.hidden = false;
        hostNativeDrawer(moduleId, info.mode);
    }

    renderModalRail();
    syncExpandAllButton();
    if (opts.target && moduleId !== 'worldinfo') {
        window.setTimeout(() => focusWorkspaceTarget(opts.target), 30);
    }
    state.onStateChange?.(state.activeModule);
}

function openLegacyWorldInfo() {
    releaseHostedPanel();
    state.activeModule = 'WI-SP-button';
    state.els.head.hidden = false;
    state.els.modTitle.textContent = '世界书 · 全局设置';
    state.els.subTitle.textContent = '世界书 · 全局设置';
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
    syncExpandAllButton();
    state.els.stage.scrollTop = 0;
    moduleSearchCache.delete(state.activeModule);

    if (panel.id === 'right-nav-panel') {
        panel.querySelector('#rm_print_characters_block')?.dispatchEvent(new Event('scroll'));
    }
}

export function closeWorkspace() {
    if (!state.mounted || !state.activeModule) return;
    closeSettingsConfirmModal();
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
    if (handleSettingsModalBack()) {
        return true;
    }
    if (state.els?.mobMoreMenu && !state.els.mobMoreMenu.hidden) {
        setMobMoreMenuOpen(false);
        return true;
    }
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
        if (!state.els?.mobMoreMenu || state.els.mobMoreMenu.hidden) return;
        if (event.target instanceof Node && state.els.mobMoreWrap?.contains(event.target)) return;
        setMobMoreMenuOpen(false);
    };
    document.addEventListener('pointerdown', state.outsidePointerHandler, { passive: true });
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

    // 监听用户点击原生 .inline-drawer-toggle，记录手动折叠/展开偏好并同步右上角展开按钮状态
    state.els.stage.addEventListener('click', event => {
        if (state.activeModule === 'rightNavHolder' && event.target.closest('.character_select, .group_select, #rm_button_back_from_create')) {
            scheduleRefreshHostedAnchors();
        }
        const toggle = event.target.closest('.inline-drawer-toggle');
        if (!toggle || !state.hosted?.node) return;
        const drawerEl = toggle.closest('.inline-drawer');
        if (!(drawerEl instanceof HTMLElement)) return;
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
            if (event.target instanceof HTMLDetailsElement) {
                syncExpandAllButton();
            }
        },
        true,
    );

    // 当用户在 API/预设页切换下拉框（例如切换 API 源）导致酒馆动态显隐某些分组时，同步刷新锚点目录
    state.els.stage.addEventListener('change', event => {
        if (!state.hosted) return;
        if (event.target instanceof HTMLSelectElement) {
            scheduleRefreshHostedAnchors();
        }
    });

    let lastWsLayoutMode = getLayoutMode();
    state.unsubPrefs = onPrefsChange(prefs => {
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

    state.escHandler = event => {
        if (event.key === 'Escape' && isWorkspaceOpen()) {
            if (handleSettingsModalBack()) return;
            if (document.querySelector('dialog[open], .popup[open]')) return;
            if (state.els?.mobMoreMenu && !state.els.mobMoreMenu.hidden) {
                setMobMoreMenuOpen(false);
                return;
            }
            closeWorkspace();
        }
    };
    document.addEventListener('keydown', state.escHandler);
}

export function unmountWorkspace() {
    window.removeEventListener('tt-window-changed', syncMobileFullscreenState);
    window.removeEventListener('resize', syncMobileFullscreenState);
    document.removeEventListener('fullscreenchange', syncMobileFullscreenState);
    document.removeEventListener('webkitfullscreenchange', syncMobileFullscreenState);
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
    unmountSettingsConfirmModal();
    document.body.classList.remove('st-mob-fullscreen');
    closeWorkspace();
    state.root?.remove();
    state.root = null;
    state.els = null;
    state.mounted = false;
}
