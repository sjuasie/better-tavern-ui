/**
 * 社区工具悬浮按钮统一收纳管理（Floats v0.1）
 *
 * 目标：
 *   1. 自动识别第三方扩展挂载在 document.body 下的紧凑型悬浮球 / 悬浮快捷按钮
 *      （如智绘姬、沉浸音效、酒馆助手快捷编辑球等），排除所有酒馆原生容器、弹窗、遮罩与本插件自身节点。
 *   2. 互不重叠排列：按列整齐停靠在阅读页左侧工具栏（#st-read-left）正下方，超出输入框上方安全区时自动换列，
 *      同时挽救在 PC 端保存了超大 left 坐标导致手机端飞出屏幕的悬浮球。
 *   3. 与本插件设置栏同步显隐：
 *      - 首页书架（body.st-shelf-open）与现代工作台打开时自动隐藏；
 *      - 窄屏/手机端阅读页（body.st-read-edge-mode）随左侧耳标同步收起与展开；
 *      - 桌面宽屏阅读页紧贴左侧栏下方整齐排布，互不遮挡也不压正文。
 *   4. 完全无损可逆：仅通过 data-btu-float-managed 与 CSS 变量 --btu-float-x/y 定位，不改写插件原有内联坐标；
 *      用户可在「界面设置 -> 实验性功能」按需开启（默认关闭），关闭瞬间立即恢复各扩展原始样式与位置。
 */

import { rectsOverlap } from './reader-layout.js';
import { isHtmlElement } from '../shelf/util.js';

const OWN_IDS = new Set([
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

const NATIVE_ST_IDS = new Set([
    'bg1',
    'bg2',
    'bg_custom',
    'top-bar',
    'top-settings-holder',
    'sheld',
    'chat',
    'form_sheld',
    'movingDivs',
    'expression-wrapper',
    'visual-novel-wrapper',
    'toast-container',
    'shadow_popup',
    'dialogue_popup',
    'shadow_select_chat_popup',
    'select_chat_popup',
    'character_popup',
    'world_popup',
    'options',
    'extensionsMenu',
    'character_context_menu',
    'export_format_popup',
    'completion_prompt_manager_popup',
    'logprobsViewer',
    'preloader',
    'curtain',
    'loading_overlay',
    'drag_drop_overlay',
]);

const EXCLUDED_TAGS = new Set([
    'SCRIPT',
    'STYLE',
    'LINK',
    'META',
    'TEMPLATE',
    'DIALOG',
    'AUDIO',
    'VIDEO',
    'CANVAS',
    'SVG',
    'IFRAME',
]);

const EXCLUDED_CLASSES = [
    'popup',
    'select2-container',
    'select2-dropdown',
    'toast',
    'tooltip',
    'tippy-box',
    'ui-tooltip',
    'modal',
    'backdrop',
    'overlay',
    'drawer-content',
    'actionButtonsModal',
    'list-group',
    'context-menu',
    'st-chatu8-modal-backdrop',
];

const FAB_NAME_RE =
    /(^|[-_])(fab|float|floating|ball|orb|bubble|dock|quick[-_]?btn|widget[-_]?btn|toggle[-_]?btn)([-_]|$)|ui-draggable/i;

const managedSet = new Set();

let mounted = false;
let enabled = true;
let bodyObserver = null;
let resizeObserver = null;
let rafId = 0;
let lateTimers = [];

let getReadLeftEl = () => document.getElementById('st-read-left');
let getReadRightEl = () => document.getElementById('st-read-right');
let isEdgeModeFn = () => document.body.classList.contains('st-read-edge-mode');

function isExcludedElement(el) {
    if (!isHtmlElement(el)) return true;
    if (EXCLUDED_TAGS.has(el.tagName.toUpperCase())) return true;
    const id = el.id || '';
    if (OWN_IDS.has(id) || NATIVE_ST_IDS.has(id)) return true;
    const role = (el.getAttribute('role') || '').toLowerCase();
    if (role === 'dialog' || role === 'alertdialog' || el.getAttribute('aria-modal') === 'true') return true;
    for (const cls of EXCLUDED_CLASSES) {
        if (el.classList.contains(cls)) return true;
    }
    return false;
}

function measureWidgetSize(el) {
    const w = el.offsetWidth || Math.round(el.getBoundingClientRect().width) || 0;
    const h = el.offsetHeight || Math.round(el.getBoundingClientRect().height) || 0;
    return { w, h };
}

function isCompactWidgetSize(w, h) {
    return w >= 20 && w <= 150 && h >= 20 && h <= 110 && w * h <= 11000;
}

function isCommunityFloatingWidget(el) {
    if (isExcludedElement(el)) return false;

    const alreadyManaged = managedSet.has(el);
    if (el.hidden) return false;

    const cs = getComputedStyle(el);
    if (cs.display === 'none') return false;

    const z = Number.parseInt(cs.zIndex, 10);
    const zNum = Number.isFinite(z) ? z : 0;

    if (!alreadyManaged) {
        if (cs.position !== 'fixed' && !(cs.position === 'absolute' && zNum >= 50)) return false;
    }

    const { w, h } = measureWidgetSize(el);
    if (!isCompactWidgetSize(w, h)) return false;

    if (alreadyManaged) return true;

    const ident = `${el.id || ''} ${typeof el.className === 'string' ? el.className : ''}`;
    if (FAB_NAME_RE.test(ident)) return true;

    const tag = el.tagName.toUpperCase();
    const role = (el.getAttribute('role') || '').toLowerCase();
    const interactiveCursor = cs.cursor === 'pointer' || cs.cursor === 'grab' || cs.cursor === 'move';
    const isInteractive = interactiveCursor || tag === 'BUTTON' || role === 'button';
    if (!isInteractive || zNum < 10) return false;

    const textLen = (el.textContent || '').trim().length;
    if (textLen > 10) return false;

    return true;
}

function adoptWidget(el) {
    if (managedSet.has(el)) return;
    managedSet.add(el);
    el.dataset.btuFloatManaged = '1';
    resizeObserver?.observe(el);
}

function releaseWidget(el) {
    if (!managedSet.has(el)) return;
    managedSet.delete(el);
    resizeObserver?.unobserve(el);
    delete el.dataset.btuFloatManaged;
    el.style.removeProperty('--btu-float-x');
    el.style.removeProperty('--btu-float-y');
}

function releaseAllWidgets() {
    for (const el of [...managedSet]) {
        releaseWidget(el);
    }
}

function getEdgeObstacles() {
    const obstacles = [];
    for (const host of [getReadLeftEl?.(), getReadRightEl?.()]) {
        if (!host) continue;
        const panel = host.querySelector('.st-rl-panel, .st-rr-panel');
        if (!isHtmlElement(panel)) continue;
        const cs = getComputedStyle(panel);
        if (cs.display === 'none' || cs.visibility === 'hidden') continue;
        const r = panel.getBoundingClientRect();
        if (r.width > 0 && r.height > 0) {
            obstacles.push({ x: r.left, y: r.top, w: r.width, h: r.height });
        }
    }
    return obstacles;
}

function computeAnchorGeometry() {
    const edge = isEdgeModeFn();
    const readLeft = getReadLeftEl?.();
    const panel = readLeft?.querySelector('.st-rl-panel');
    const vw = window.innerWidth || 390;

    const formSheld = document.getElementById('form_sheld');
    const formRect = formSheld?.getBoundingClientRect();
    const formTop = formRect && formRect.height > 0 && formRect.top > 120 ? formRect.top : window.innerHeight;

    let colLeft = 8;
    let colWidth = 46;
    let startY = edge ? 256 : 214;
    let minSafeY = 14;

    const obstacles = getEdgeObstacles();

    if (!edge) {
        const sheld = document.getElementById('sheld');
        const sheldRect = sheld?.getBoundingClientRect();
        const defaultLeftCol =
            sheldRect && sheldRect.width >= 120
                ? Math.max(8, Math.round(sheldRect.left - colWidth - 12))
                : 12;

        // 若左侧导航为纵向且位于左侧偏上，延续停靠在其正下方；否则回退到 #sheld 左侧外沿并自动避让所有工具栏
        if (panel && readLeft?.dataset.dir !== 'horizontal') {
            const pRect = panel.getBoundingClientRect();
            if (pRect.height > 40 && pRect.left < vw * 0.45 && pRect.bottom + 64 < formTop) {
                colLeft = Math.round(pRect.left);
                colWidth = Math.max(36, Math.round(pRect.width));
                startY = Math.round(pRect.bottom + 12);
            } else {
                colLeft = defaultLeftCol;
                startY = minSafeY;
            }
        } else {
            colLeft = defaultLeftCol;
            startY = minSafeY;
        }
        // 若顶部存在横向工具栏且与起始列水平相交，自动退避到其下方
        for (const ob of obstacles) {
            if (ob.y <= minSafeY + 24 && ob.w > 100 && colLeft < ob.x + ob.w + 8 && colLeft + colWidth > ob.x - 8) {
                minSafeY = Math.max(minSafeY, Math.round(ob.y + ob.h + 10));
                startY = Math.max(startY, minSafeY);
            }
        }
    } else {
        const safeTopFromReadLeft = readLeft ? Number.parseFloat(getComputedStyle(readLeft).scrollMarginTop) || 0 : 0;
        minSafeY = Math.max(14, safeTopFromReadLeft + 10);

        // 若顶部存在横向工具栏，起始安全 Y 自动退避到其下沿之后
        for (const ob of obstacles) {
            if (ob.y <= minSafeY + 24 && ob.w > 100) {
                minSafeY = Math.max(minSafeY, Math.round(ob.y + ob.h + 10));
            }
        }

        // 若左侧导航为纵向且偏上，延续停靠在其下方；否则从左上安全区起始并逐项避让工具栏矩形
        if (panel && readLeft?.dataset.dir !== 'horizontal') {
            const pRect = panel.getBoundingClientRect();
            if (pRect.height > 40 && pRect.left < vw * 0.4 && pRect.bottom + 64 < formTop) {
                colLeft = Math.round(pRect.left);
                colWidth = Math.max(36, Math.round(pRect.width));
                startY = Math.round(pRect.bottom + 10);
            } else {
                startY = minSafeY;
            }
        } else {
            startY = minSafeY;
        }
    }

    const maxBottom = Math.max(startY + 60, Math.round(formTop - 14));

    return { colLeft, colWidth, startY, minSafeY, maxBottom, obstacles };
}

function layoutManagedWidgets() {
    if (!enabled || managedSet.size === 0) return;

    // 1. 批量读取锚点几何与全部候选悬浮球尺寸（读写严格分离）
    const { colLeft: initLeft, colWidth, startY, minSafeY, maxBottom, obstacles } = computeAnchorGeometry();
    const gap = 10;
    const vw = window.innerWidth;

    const toRelease = [];
    const activeEntries = [];
    for (const el of [...managedSet]) {
        if (!el.isConnected || el.parentElement !== document.body) {
            toRelease.push(el);
            continue;
        }
        if (el.hidden || el.style.display === 'none') {
            continue;
        }
        const { w, h } = measureWidgetSize(el);
        // 若悬浮球原地展开为大面板，立即释放接管让其自由展开
        if (!isCompactWidgetSize(w, h)) {
            toRelease.push(el);
            continue;
        }
        activeEntries.push({ el, w, h });
    }

    // 2. 纯内存计算目标坐标
    let colLeft = initLeft;
    let y = startY;
    let curColMaxW = colWidth;
    const writes = [];

    for (const { el, w, h } of activeEntries) {
        if (y > startY && y + h > maxBottom) {
            colLeft += Math.max(colWidth, curColMaxW) + gap;
            y = minSafeY;
            curColMaxW = w;
        } else {
            curColMaxW = Math.max(curColMaxW, w);
        }

        let x = Math.max(6, Math.round(colLeft + Math.max(0, (colWidth - w) / 2)));
        const maxX = Math.max(6, vw - w - 8);
        x = Math.min(x, maxX);

        // 手机/窄屏两栏自由排布后，若当前坐标与导航栏/设置栏面板重叠则向下或向右侧空列自动顺延
        if (obstacles.length > 0) {
            for (let guard = 0; guard < 6; guard++) {
                const hit = obstacles.find(ob => rectsOverlap({ x, y, w, h }, ob, 8));
                if (!hit) break;
                const nextY = Math.round(hit.y + hit.h + 8);
                if (nextY + h <= maxBottom) {
                    y = nextY;
                } else {
                    colLeft = Math.round(hit.x + hit.w + gap);
                    if (colLeft + w > vw - 8) {
                        colLeft = Math.max(6, Math.round(hit.x - w - gap));
                    }
                    x = Math.max(6, Math.min(maxX, colLeft));
                    y = minSafeY;
                    curColMaxW = w;
                }
            }
        }

        writes.push({ el, x, y: Math.round(y) });
        y += h + gap;
    }

    // 3. 批量写回释放与坐标属性
    for (const el of toRelease) {
        releaseWidget(el);
    }
    for (const { el, x, y: nextY } of writes) {
        el.style.setProperty('--btu-float-x', `${x}px`);
        el.style.setProperty('--btu-float-y', `${nextY}px`);
    }
}

function isFloatsHiddenByUiState() {
    const cl = document.body.classList;
    if (cl.contains('st-shelf-open') || cl.contains('st-ws-open')) return true;
    if (cl.contains('st-read-edge-mode') && cl.contains('st-read-edge-collapsed')) return true;
    return false;
}

function scanAndLayout() {
    if (!mounted) return;
    if (!enabled) {
        releaseAllWidgets();
        return;
    }

    // 1. 批量检查已有托管项与 body 新增悬浮球（先只读判定，避免遍历中修改 dataset/style 触发连续重排）
    const toRelease = [];
    for (const el of [...managedSet]) {
        if (!el.isConnected || el.parentElement !== document.body) {
            toRelease.push(el);
            continue;
        }
        if (el.hidden || el.style.display === 'none') continue;
        const { w, h } = measureWidgetSize(el);
        if (!isCompactWidgetSize(w, h)) {
            toRelease.push(el);
        }
    }

    const toAdopt = [];
    for (const child of document.body.children) {
        if (!isHtmlElement(child)) continue;
        if (managedSet.has(child)) continue;
        if (isCommunityFloatingWidget(child)) {
            toAdopt.push(child);
        }
    }

    // 2. 批量执行释放与打标
    for (const el of toRelease) {
        releaseWidget(el);
    }
    for (const el of toAdopt) {
        adoptWidget(el);
    }

    // 3. 首页 / 工作台 / 窄屏收起态下全部悬浮球均已由 CSS 隐藏，跳过坐标几何读写避免无效强制布局
    if (isFloatsHiddenByUiState()) return;
    layoutManagedWidgets();
}

export function refreshFloatingWidgets() {
    if (!mounted) return;
    if (rafId) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(() => {
        rafId = 0;
        scanAndLayout();
    });
}

export function setFloatingManagerEnabled(flag) {
    enabled = Boolean(flag);
    document.body.classList.toggle('st-manage-floats', enabled);
    if (!mounted) return;
    if (!enabled) {
        if (rafId) {
            cancelAnimationFrame(rafId);
            rafId = 0;
        }
        releaseAllWidgets();
    } else {
        refreshFloatingWidgets();
    }
}

export function mountFloatingManager({ enabled: initEnabled = false, getReadLeft, getReadRight, isEdgeMode } = {}) {
    if (mounted) return;
    mounted = true;
    if (typeof getReadLeft === 'function') getReadLeftEl = getReadLeft;
    if (typeof getReadRight === 'function') getReadRightEl = getReadRight;
    if (typeof isEdgeMode === 'function') isEdgeModeFn = isEdgeMode;

    enabled = Boolean(initEnabled);
    document.body.classList.toggle('st-manage-floats', enabled);

    if (typeof ResizeObserver === 'function') {
        resizeObserver = new ResizeObserver(() => {
            if (enabled) refreshFloatingWidgets();
        });
    }

    if (typeof MutationObserver === 'function') {
        bodyObserver = new MutationObserver(() => {
            if (enabled) refreshFloatingWidgets();
        });
        // 仅监听 document.body 直接子节点增删，零子树遍历开销
        bodyObserver.observe(document.body, { childList: true });
    }

    if (enabled) {
        refreshFloatingWidgets();
        lateTimers = [
            window.setTimeout(() => refreshFloatingWidgets(), 800),
            window.setTimeout(() => refreshFloatingWidgets(), 2400),
        ];
    }
}

export function unmountFloatingManager() {
    mounted = false;
    if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
    }
    for (const t of lateTimers) clearTimeout(t);
    lateTimers = [];
    bodyObserver?.disconnect();
    bodyObserver = null;
    resizeObserver?.disconnect();
    resizeObserver = null;
    releaseAllWidgets();
    document.body.classList.remove('st-manage-floats');
}
