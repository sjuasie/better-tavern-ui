/**
 * 统一现代三级设置工作台（Workspace v2.1）
 *
 * 真正消除叠加浮窗与手风琴（而非把所有手风琴粗暴全展开）：
 *   Level 1：主功能模块（首页复用最左导航栏，阅读页内置模块切换栏）
 *   Level 2：左侧可搜索、可拖拽调宽的语义分组 / 扩展列表
 *            - 用户设置：按真实功能拆分为「UI 主题与外观 / 主题配色 / 角色处理与杂项 / 聊天与消息 / 自动重roll / 自动续写 / 自动补全 / 语言与账号」
 *            - AI 回复格式化：按语义拆分为「上下文模板 / 指令模式 / 系统提示词与停止词」
 *            - AI 响应配置：拆分为「预设与核心采样」+ 各独立参数分区
 *            - 扩展程序：按单个扩展拆分为独立页面
 *   Level 3：右侧顶部的分段胶囊页签栏（自动把当前页面内部剩余的嵌套 .inline-drawer 手风琴升格为独立标签页，
 *            绝不把多组手风琴堆在一起或暴力全展开！）
 */

import { esc, getCtx, isTauriTavern, syncPopupSkinState } from '../shelf/util.js';
import { getPrefs, setPref, onPrefsChange } from '../shelf/prefs.js';
import { renderSettingsPage } from './settings.js';
import { syncNativeWorldInfoSelectUI, handleWorldInfoBack } from './worldinfo.js';

const WS_ID = 'st-workspace';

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
    'sys-settings-button': { title: 'API 连接', icon: 'fa-solid fa-plug', mode: 'flat-l3' },
    'advanced-formatting-button': { title: 'AI 回复格式化', icon: 'fa-solid fa-font', mode: 'formatting' },
    'user-settings-button': { title: '用户设置', icon: 'fa-solid fa-user-cog', mode: 'user-settings' },
    'backgrounds-button': { title: '背景图片', icon: 'fa-solid fa-panorama', mode: 'flat' },
    'extensions-settings-button': { title: '扩展程序', icon: 'fa-solid fa-cubes', mode: 'extensions' },
    'persona-management-button': { title: '用户设定', icon: 'fa-solid fa-face-smile', mode: 'flat-l3' },
    rightNavHolder: { title: '原生角色管理', icon: 'fa-solid fa-address-card', mode: 'flat' },
    'st-ui-settings': { title: '界面设置', icon: 'fa-solid fa-gear', mode: 'custom-settings' },
};

const ALL_CLEANUP_CLASSES = [
    'st-ws-hosted',
    'st-ws-mode-ext',
    'st-ws-mode-semantic',
    'st-ws-mode-split',
    'st-ws-mode-flat',
    'st-ws-mode-tt-assistant',
    'st-ws-ext-is-overview',
    'st-ws-sec-hidden',
    'st-ws-sec-active',
    'st-ws-ext-active',
    'st-ws-ext-hidden',
    'st-ws-primary-drawer',
    'st-ws-l3-hidden',
    'st-ws-l3-active',
    'st-ws-l3-path',
];

let tauriDrawersMod = null;
let tauriDrawersLoading = null;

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
    if (!mgr || !slotId) return;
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

function openInlineDrawerEl(drawerEl) {
    if (!(drawerEl instanceof HTMLElement)) return;
    if (typeof tauriDrawersMod?.setInlineDrawerOpen === 'function') {
        try {
            if (!tauriDrawersMod.isInlineDrawerOpen?.(drawerEl)) {
                tauriDrawersMod.setInlineDrawerOpen(drawerEl, true);
            }
        } catch {
            /* 回退到直接 display */
        }
    }
    const content = drawerEl.querySelector(':scope > .inline-drawer-content');
    if (content instanceof HTMLElement) content.style.display = 'block';
}

const state = {
    mounted: false,
    root: null,
    els: null,
    activeModule: null,
    hosted: null, // { drawerId, node, origParent, origNextSibling, iconEl }
    subItems: [], // Level 2 items
    activeSubId: null,
    subQuery: '',
    l3Tabs: [], // Level 3 tabs for current Level 2 scope
    activeL3Id: null,
    l3Scope: null,
    onStateChange: null,
    onMountWorldInfo: null,
    onUnmountWorldInfo: null,
    onSkinChange: null,
};

function getModuleInfo(moduleId) {
    if (PANEL_META[moduleId]) return PANEL_META[moduleId];
    const drawer = document.getElementById(moduleId);
    const icon = drawer?.querySelector(':scope > .drawer-toggle .drawer-icon');
    const title = icon?.getAttribute('title') || drawer?.querySelector(':scope > .drawer-toggle')?.getAttribute('title') || moduleId;
    const iconClass = [...(icon?.classList ?? [])].filter(c => c.startsWith('fa-')).join(' ') || 'fa-solid fa-puzzle-piece';
    return { title, icon: iconClass, mode: 'flat-l3' };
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
    const selector = ALL_CLEANUP_CLASSES.map(c => `.${c}`).join(',');
    for (const el of panel.querySelectorAll(selector)) {
        el.classList.remove(...ALL_CLEANUP_CLASSES);
    }
}

function clearL3Classes(scope) {
    if (!scope) return;
    for (const el of scope.querySelectorAll('.st-ws-l3-hidden, .st-ws-l3-active, .st-ws-l3-path')) {
        el.classList.remove('st-ws-l3-hidden', 'st-ws-l3-active', 'st-ws-l3-path');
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
        state.els.l3Bar.hidden = true;
        state.els.l3Bar.innerHTML = '';
        if (state.els.mobSubBar) {
            state.els.mobSubBar.hidden = true;
            state.els.mobSubBar.innerHTML = '';
        }
    }
    state.subItems = [];
    state.activeSubId = null;
    state.subQuery = '';
    state.l3Tabs = [];
    state.activeL3Id = null;
    state.l3Scope = null;
}

/* ------------------------------------------------------------------ */
/* Level 3：将当前页面内部残留的嵌套 .inline-drawer 升格为胶囊页签        */
/* ------------------------------------------------------------------ */

function isolateChildPath(root, targetEl) {
    // 沿 targetEl 向上到 root，保持路径节点可见，隐藏路径之外的其它兄弟节点
    let cur = targetEl;
    while (cur && cur !== root) {
        const parent = cur.parentElement;
        if (!parent) break;
        cur.classList.add('st-ws-l3-path');
        for (const sib of [...parent.children]) {
            if (sib instanceof HTMLElement && sib !== cur) {
                sib.classList.add('st-ws-l3-hidden');
            }
        }
        cur = parent;
    }
}

function buildLevel3Tabs(scopeEl) {
    state.l3Tabs = [];
    state.activeL3Id = null;
    state.l3Scope = null;

    if (!scopeEl || !state.els?.l3Bar) {
        if (state.els?.l3Bar) {
            state.els.l3Bar.hidden = true;
            state.els.l3Bar.innerHTML = '';
        }
        return;
    }

    // 若外层已标为 .st-ws-primary-drawer，则扫描其 .inline-drawer-content 内部
    const primaryDrawer = scopeEl.classList.contains('st-ws-primary-drawer')
        ? scopeEl
        : scopeEl.querySelector('.st-ws-primary-drawer');
    const contentRoot = primaryDrawer?.querySelector(':scope > .inline-drawer-content') || scopeEl;
    if (!(contentRoot instanceof HTMLElement)) {
        state.els.l3Bar.hidden = true;
        return;
    }

    // 找出 contentRoot 内所有当前真正可见的顶层嵌套 .inline-drawer
    // （用 getClientRects() 排除位于插件非激活标签页或 toggle-dependent 隐藏祖先内部的手风琴，避免升格出空白页签）
    const scopeVisible = contentRoot.getClientRects().length > 0;
    const innerDrawers = [...contentRoot.querySelectorAll('.inline-drawer')].filter(d => {
        if (d === primaryDrawer || d.classList.contains('st-ws-sec-hidden')) return false;
        if (isIgnorableNode(d)) return false;
        if (scopeVisible && d.getClientRects().length === 0) return false;
        const anc = d.parentElement?.closest('.inline-drawer');
        if (anc && anc !== primaryDrawer && contentRoot.contains(anc)) return false;
        return Boolean(d.querySelector(':scope > .inline-drawer-toggle')?.textContent?.trim());
    });

    // 只有至少存在 1 个可见嵌套手风琴时才升格 Level 3 页签
    if (innerDrawers.length === 0) {
        state.els.l3Bar.hidden = true;
        state.els.l3Bar.innerHTML = '';
        return;
    }

    // 检查是否存在除手风琴外的“常规基础控件”
    const baseChildren = [...contentRoot.children].filter(child => {
        if (!(child instanceof HTMLElement) || isIgnorableNode(child)) return false;
        if (scopeVisible && child.getClientRects().length === 0) return false;
        if (child.classList.contains('st-ws-sec-hidden')) return false;
        if (innerDrawers.includes(child)) return false;
        // 如果该子块仅包了一组 innerDrawers 且无其它文字控件，则不算基础区
        if (innerDrawers.some(d => child.contains(d))) return false;
        return true;
    });

    // 只有 1 个手风琴且没有任何外部基础控件 → 直接展平，不必多此一举显示单页签
    if (innerDrawers.length === 1 && baseChildren.length === 0) {
        const only = innerDrawers[0];
        only.classList.add('st-ws-l3-active');
        openInlineDrawerEl(only);
        state.els.l3Bar.hidden = true;
        state.els.l3Bar.innerHTML = '';
        return;
    }

    state.l3Scope = contentRoot;
    const tabs = [];
    if (baseChildren.length > 0) {
        tabs.push({ id: '__l3_base__', label: '常规设置', kind: 'base', el: null, baseChildren, innerDrawers });
    }
    innerDrawers.forEach((d, idx) => {
        const label = extractCleanTitle(d, `子项 ${idx + 1}`);
        tabs.push({ id: `l3-${idx}`, label, kind: 'drawer', el: d, baseChildren, innerDrawers });
    });

    state.l3Tabs = tabs;
    applyLevel3Tab(tabs[0].id);
}

function applyLevel3Tab(tabId) {
    const scope = state.l3Scope;
    const tab = state.l3Tabs.find(t => t.id === tabId);
    if (!scope || !tab) return;

    state.activeL3Id = tabId;
    clearL3Classes(scope);

    if (tab.kind === 'base') {
        for (const d of tab.innerDrawers) {
            d.classList.add('st-ws-l3-hidden');
        }
    } else if (tab.el) {
        isolateChildPath(scope, tab.el);
        tab.el.classList.add('st-ws-l3-active');
        openInlineDrawerEl(tab.el);
    }

    state.els.l3Bar.hidden = false;
    state.els.l3Bar.innerHTML = state.l3Tabs
        .map(
            t => `
            <button type="button" class="st-ws-l3-pill${t.id === state.activeL3Id ? ' is-active' : ''}" data-l3-id="${esc(t.id)}">
                ${esc(t.label)}
            </button>`,
        )
        .join('');
    state.els.stage.scrollTop = 0;
}

/* ------------------------------------------------------------------ */
/* Level 2 构建器（针对各酒馆面板的精准语义拆层）                         */
/* ------------------------------------------------------------------ */

function buildUserSettingsItems(panel) {
    const items = [];
    const col1 = panel.querySelector('#UI-Theme-Block');
    const col2 = panel.querySelector('#UI-Customization');
    const col3 = panel.querySelector('#power-user-options-block');
    const contentWrap = panel.querySelector('#user-settings-block-content');
    const topEls = [...panel.children].filter(c => c instanceof HTMLElement && c !== contentWrap);

    if (col1) {
        items.push({ id: 'us-theme', label: 'UI 主题与外观', kind: 'semantic-col', el: col1, hideInnerDrawers: true });
        for (const [i, d] of [...col1.querySelectorAll(':scope .inline-drawer')].entries()) {
            const label = extractCleanTitle(d, `主题色项 ${i + 1}`);
            items.push({ id: `us-c1-d${i}`, label, kind: 'semantic-drawer', el: d, hostCol: col1 });
        }
    }
    if (col2) {
        items.push({ id: 'us-char', label: '角色处理与杂项', kind: 'semantic-col', el: col2, hideInnerDrawers: true });
    }
    if (col3) {
        items.push({ id: 'us-chat', label: '聊天与消息处理', kind: 'semantic-col', el: col3, hideInnerDrawers: true });
        for (const [i, d] of [...col3.querySelectorAll(':scope .inline-drawer')].entries()) {
            const label = extractCleanTitle(d, `自动规则 ${i + 1}`);
            items.push({ id: `us-c3-d${i}`, label, kind: 'semantic-drawer', el: d, hostCol: col3 });
        }
    }
    if (topEls.length > 0) {
        const hasTauriSettings = Boolean(panel.querySelector('#tauritavern_settings_button'));
        const topItem = {
            id: 'us-lang',
            label: hasTauriSettings ? 'TauriTavern 设置与语言' : '语言、账号与搜索',
            kind: 'semantic-top',
            els: topEls,
            contentWrap,
        };
        if (hasTauriSettings && items.length > 0) {
            items.splice(1, 0, topItem);
        } else {
            items.push(topItem);
        }
    }
    return items;
}

function buildFormattingItems(panel) {
    const items = [];
    const ttAssistant = panel.querySelector(':scope > #tt-assistant');
    if (ttAssistant) {
        items.push({ id: 'af-tt-assistant', label: '应用助手 (TauriTavern)', kind: 'tt-assistant', el: ttAssistant });
    }
    const ctxCol = panel.querySelector('#ContextSettings');
    const instCol = panel.querySelector('#InstructSettingsColumn');
    const sysCol = panel.querySelector('#SystemPromptColumn');

    if (ctxCol) items.push({ id: 'af-ctx', label: '上下文模板 (Context)', kind: 'semantic-col', el: ctxCol, hideInnerDrawers: false });
    if (instCol) items.push({ id: 'af-inst', label: '指令模式 (Instruct)', kind: 'semantic-col', el: instCol, hideInnerDrawers: false });
    if (sysCol) items.push({ id: 'af-sys', label: '系统提示词与停止词', kind: 'semantic-col', el: sysCol, hideInnerDrawers: false });
    return items;
}

function buildAiConfigItems(panel) {
    const drawers = [...panel.querySelectorAll('.inline-drawer')].filter(d => {
        if (isIgnorableNode(d)) return false;
        const anc = d.parentElement?.closest('.inline-drawer');
        if (anc && panel.contains(anc)) return false;
        return Boolean(d.querySelector(':scope > .inline-drawer-toggle')?.textContent?.trim());
    });

    const items = [{ id: '__base__', label: '预设与核心采样', kind: 'split-base', el: null }];
    drawers.forEach((d, i) => {
        items.push({ id: `ai-sec-${i}`, label: extractCleanTitle(d, `高级参数 ${i + 1}`), kind: 'split-drawer', el: d });
    });
    return items;
}

function buildExtensionsItems(panel) {
    const items = [{ id: '__ext_overview__', label: '扩展管理与总览', kind: 'ext-overview', el: null }];
    const cols = [panel.querySelector('#extensions_settings'), panel.querySelector('#extensions_settings2')].filter(Boolean);
    let idx = 0;

    for (const col of cols) {
        for (const child of [...col.children]) {
            if (isIgnorableNode(child)) continue;

            const directDrawers = [...child.children].filter(
                c => !isIgnorableNode(c) && (c.classList.contains('inline-drawer') || c.querySelector(':scope > .inline-drawer')),
            );
            if (child.classList.contains('extension_container') && directDrawers.length > 1) {
                for (const sub of directDrawers) {
                    const label = extractCleanTitle(sub, '');
                    if (!label) continue;
                    items.push({ id: `ext-${++idx}`, label, kind: 'ext-item', el: sub, parentContainer: child });
                }
            } else {
                const label = extractCleanTitle(child, '');
                if (!label) continue;
                items.push({ id: `ext-${++idx}`, label, kind: 'ext-item', el: child, parentContainer: null });
            }
        }
    }
    return items;
}

/* ------------------------------------------------------------------ */
/* 切换 Level 2 选中项，并自动触发 Level 3 反手风琴升格                  */
/* ------------------------------------------------------------------ */

function applySubSelection(subId) {
    state.activeSubId = subId;
    const panel = state.hosted?.node;
    const sub = state.subItems.find(x => x.id === subId);

    if (panel && sub) {
        clearAllClasses(panel);
        panel.classList.add('st-ws-hosted');
        state.els?.stage?.classList.remove('is-tt-assistant');
        if (!panel.classList.contains('openDrawer')) {
            panel.classList.add('pinnedOpen');
            setNativePanelOpen(panel, true);
            syncTauriPanelRuntime(panel, true);
        }
        let l3Scope = null;

        if (sub.kind === 'tt-assistant') {
            panel.classList.add('st-ws-mode-tt-assistant');
            state.els?.stage?.classList.add('is-tt-assistant');
            if (panel.dataset.ttAssistant !== 'assistant') {
                const returnBtn = sub.el?.querySelector('.ttia-return');
                if (returnBtn instanceof HTMLElement) returnBtn.click();
                else panel.dataset.ttAssistant = 'assistant';
            }
        } else if (sub.kind === 'ext-overview' || sub.kind === 'ext-item') {
            panel.classList.add('st-ws-mode-ext');
            const cols = [panel.querySelector('#extensions_settings'), panel.querySelector('#extensions_settings2')].filter(Boolean);
            for (const col of cols) {
                for (const c of [...col.children]) {
                    if (c instanceof HTMLElement) c.classList.add('st-ws-ext-hidden');
                }
            }

            if (sub.kind === 'ext-overview') {
                panel.classList.add('st-ws-ext-is-overview');
            } else {
                if (sub.parentContainer) {
                    sub.parentContainer.classList.remove('st-ws-ext-hidden');
                    sub.parentContainer.classList.add('st-ws-ext-active');
                    for (const sib of [...sub.parentContainer.children]) {
                        if (sib instanceof HTMLElement && sib !== sub.el) sib.classList.add('st-ws-ext-hidden');
                    }
                }
                if (sub.el) {
                    sub.el.classList.remove('st-ws-ext-hidden');
                    sub.el.classList.add('st-ws-ext-active');
                    const primaryDrawer = sub.el.classList.contains('inline-drawer')
                        ? sub.el
                        : sub.el.querySelector('.inline-drawer');
                    if (primaryDrawer) {
                        primaryDrawer.classList.add('st-ws-primary-drawer');
                        openInlineDrawerEl(primaryDrawer);
                    }
                    l3Scope = sub.el;
                }
            }
        } else if (sub.kind === 'semantic-col' || sub.kind === 'semantic-drawer' || sub.kind === 'semantic-top') {
            if (panel.id === 'AdvancedFormatting' && panel.dataset.ttAssistant === 'assistant') {
                const advBtn = panel.querySelector('#tt-assistant .ttia-advanced');
                if (advBtn instanceof HTMLElement) advBtn.click();
                else panel.dataset.ttAssistant = 'advanced';
            }
            panel.classList.add('st-ws-mode-semantic');
            const contentWrap =
                panel.querySelector('#user-settings-block-content') ||
                panel.querySelector('#ContextSettings')?.parentElement;
            const topSiblings = [...panel.children].filter(c => c instanceof HTMLElement && c !== contentWrap);
            const allCols = contentWrap ? [...contentWrap.children].filter(c => c instanceof HTMLElement) : [];

            if (sub.kind === 'semantic-top') {
                if (contentWrap) contentWrap.classList.add('st-ws-sec-hidden');
            } else {
                // 隐藏顶部杂项（如语言/搜索行、TauriTavern 助手挂载点，聚焦于当前单列）
                for (const t of topSiblings) {
                    if (!t.classList.contains('info-block')) t.classList.add('st-ws-sec-hidden');
                }
                const targetCol = sub.kind === 'semantic-drawer' ? sub.hostCol : sub.el;
                for (const col of allCols) {
                    if (col !== targetCol) col.classList.add('st-ws-sec-hidden');
                    else col.classList.add('st-ws-sec-active');
                }

                if (sub.kind === 'semantic-col' && sub.hideInnerDrawers && targetCol) {
                    for (const d of targetCol.querySelectorAll('.inline-drawer')) {
                        d.classList.add('st-ws-sec-hidden');
                    }
                } else if (sub.kind === 'semantic-drawer' && targetCol && sub.el) {
                    // 仅展示该独立抽屉区块，隐藏列内其它杂项
                    isolateChildPath(targetCol, sub.el);
                    sub.el.classList.add('st-ws-primary-drawer', 'st-ws-sec-active');
                    openInlineDrawerEl(sub.el);
                } else if (sub.kind === 'semantic-col' && !sub.hideInnerDrawers && targetCol) {
                    l3Scope = targetCol;
                }
            }
        } else if (sub.kind === 'split-base' || sub.kind === 'split-drawer') {
            panel.classList.add('st-ws-mode-split');
            const drawers = state.subItems.filter(x => x.kind === 'split-drawer').map(x => x.el);

            if (sub.kind === 'split-base') {
                for (const d of drawers) d.classList.add('st-ws-sec-hidden');
            } else if (sub.el) {
                isolateChildPath(panel, sub.el);
                sub.el.classList.add('st-ws-primary-drawer', 'st-ws-sec-active');
                openInlineDrawerEl(sub.el);
                l3Scope = sub.el;
            }
        }

        buildLevel3Tabs(l3Scope);
    }

    renderSubSidebar();
    if (state.els?.subTitle) {
        state.els.subTitle.textContent = sub?.label || getModuleInfo(state.activeModule).title;
    }
    if (state.els?.stage) {
        state.els.stage.scrollTop = 0;
    }
}

/* ------------------------------------------------------------------ */
/* 渲染左侧栏与二级目录                                                 */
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

    const hasSub = state.subItems.length > 0;
    els.subCol.hidden = !hasSub;
    if (els.subToggle) {
        els.subToggle.hidden = !hasSub;
        if (els.subToggleCount) els.subToggleCount.textContent = String(state.subItems.length);
    }
    if (!hasSub) {
        setSubDrawerOpen(false);
        if (els.mobSubBar) {
            els.mobSubBar.hidden = true;
            els.mobSubBar.innerHTML = '';
        }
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
                  <button type="button" class="st-ws-sub-item${item.id === state.activeSubId ? ' is-active' : ''}" data-sub-id="${esc(item.id)}" title="${esc(item.label)}">
                      <span>${esc(item.label)}</span>
                  </button>`,
                  )
                  .join('');

    /* 手机端顶部常驻显性二级目录条：用户一眼看到全部子分类/扩展，横滑直达，无需猜测侧栏在哪 */
    if (els.mobSubBar) {
        const showStrip = state.subItems.length > 1;
        els.mobSubBar.hidden = !showStrip;
        if (showStrip) {
            els.mobSubBar.innerHTML = state.subItems
                .map(
                    item => `
                <button type="button" class="st-ws-mob-pill${item.id === state.activeSubId ? ' is-active' : ''}" data-sub-id="${esc(item.id)}">
                    ${esc(item.label)}
                </button>`,
                )
                .join('');
            const activePill = els.mobSubBar.querySelector('.st-ws-mob-pill.is-active');
            activePill?.scrollIntoView?.({ inline: 'center', block: 'nearest', behavior: 'smooth' });
        } else {
            els.mobSubBar.innerHTML = '';
        }
    }
}

/* ------------------------------------------------------------------ */
/* 公开 API                                                            */
/* ------------------------------------------------------------------ */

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
        setSubDrawerOpen(false);
        state.els.head.hidden = true;
        state.els.l3Bar.hidden = true;
        state.els.stage.classList.add('is-worldinfo');
        state.onMountWorldInfo?.(state.els.stage, {
            bookName: opts.bookName || '',
            onOpenLegacy: () => openLegacyWorldInfo(),
            onClose: () => closeWorkspace(),
        });
    } else if (moduleId === 'st-ui-settings') {
        state.els.subCol.hidden = true;
        if (state.els.subToggle) state.els.subToggle.hidden = true;
        setSubDrawerOpen(false);
        state.els.head.hidden = false;
        state.els.l3Bar.hidden = true;
        state.els.stage.classList.add('is-custom');
        renderSettingsPage(state.els.stage, {
            onSkinChange: () => state.onSkinChange?.(),
        });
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
    hostNativeDrawer('WI-SP-button', 'flat-l3');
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
    };

    state.els.stage.appendChild(panel);
    // 加上 pinnedOpen 防止酒馆/TauriTavern 的 $('html').on('touchstart mousedown') 在点击侧栏子项时把寄宿面板误关为 closedDrawer
    panel.classList.add('pinnedOpen', 'st-ws-hosted');
    setNativePanelOpen(panel, true);
    // 在 TauriTavern 开启 Panel Runtime（compat/aggressive）时同步解挂被休眠的子树，再构建二级/三级目录
    syncTauriPanelRuntime(panel, true);

    if (iconEl) {
        iconEl.classList.remove('closedIcon');
        iconEl.classList.add('openIcon');
    }

    if (mode === 'extensions') {
        state.subItems = buildExtensionsItems(panel);
        if (state.subItems.length) applySubSelection(state.subItems[0].id);
    } else if (mode === 'user-settings') {
        state.subItems = buildUserSettingsItems(panel);
        if (state.subItems.length) applySubSelection(state.subItems[0].id);
    } else if (mode === 'formatting') {
        state.subItems = buildFormattingItems(panel);
        if (state.subItems.length) applySubSelection(state.subItems[0].id);
    } else if (mode === 'ai-config') {
        state.subItems = buildAiConfigItems(panel);
        if (state.subItems.length) applySubSelection(state.subItems[0].id);
    } else if (mode === 'flat-l3') {
        panel.classList.add('st-ws-mode-flat');
        state.els.subCol.hidden = true;
        if (state.els.subToggle) state.els.subToggle.hidden = true;
        buildLevel3Tabs(panel);
    } else {
        panel.classList.add('st-ws-mode-flat');
        state.els.subCol.hidden = true;
        if (state.els.subToggle) state.els.subToggle.hidden = true;
    }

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
                    <input type="search" class="st-ws-sub-search" placeholder="筛选子项…" autocomplete="off" spellcheck="false">
                </div>
                <div class="st-ws-sub-list"></div>
                <div class="st-col-resizer st-ws-sub-resizer" title="拖动调整目录宽度" aria-hidden="true"><span></span></div>
            </aside>
            <section class="st-ws-main">
                <header class="st-ws-head">
                    <div class="st-ws-head-left">
                        <button type="button" class="st-ws-sub-toggle" data-act="toggle-sub" title="打开可搜索完整子项目录" hidden>
                            <i class="fa-solid fa-list-ul"></i>
                            <span>全部目录</span>
                            <span class="st-ws-sub-cnt">0</span>
                        </button>
                        <h2 class="st-ws-sub-title"></h2>
                    </div>
                    <div class="st-ws-head-acts">
                        <button type="button" class="st-btn st-btn-ghost st-ws-close-btn" data-act="close">
                            <i class="fa-solid fa-xmark"></i>
                            <span class="st-ws-close-txt">关闭</span>
                        </button>
                    </div>
                </header>
                <nav class="st-ws-mob-subbar" aria-label="子分类快捷切换" hidden></nav>
                <nav class="st-ws-l3" aria-label="子分组标签" hidden></nav>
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
        subToggleCount: root.querySelector('.st-ws-sub-cnt'),
        mobSubBar: root.querySelector('.st-ws-mob-subbar'),
        modTitle: root.querySelector('.st-ws-mod-title'),
        subSearch: root.querySelector('.st-ws-sub-search'),
        subList: root.querySelector('.st-ws-sub-list'),
        head: root.querySelector('.st-ws-head'),
        subTitle: root.querySelector('.st-ws-sub-title'),
        l3Bar: root.querySelector('.st-ws-l3'),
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
        applySubSelection(btn.dataset.subId);
        setSubDrawerOpen(false);
    });

    state.els.mobSubBar.addEventListener('click', event => {
        const btn = event.target.closest('[data-sub-id]');
        if (!btn) return;
        applySubSelection(btn.dataset.subId);
    });

    state.els.l3Bar.addEventListener('click', event => {
        const btn = event.target.closest('[data-l3-id]');
        if (!btn) return;
        applyLevel3Tab(btn.dataset.l3Id);
    });

    state.els.subSearch.addEventListener('input', () => {
        state.subQuery = state.els.subSearch.value;
        renderSubSidebar();
    });

    onPrefsChange(prefs => {
        if (state.root && Number.isFinite(prefs.wsSubWidth)) {
            state.root.style.setProperty('--st-ws-sub-w', `${prefs.wsSubWidth}px`);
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
