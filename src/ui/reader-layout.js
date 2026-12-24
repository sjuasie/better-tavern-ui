/**
 * 电脑端 + 手机/窄屏阅读页布局求解器（纯函数，无 DOM 依赖）
 *
 * 同时驱动：
 *   1. ui/chrome.js 中阅读页 #st-read-left / #st-read-right / 耳标 的真实坐标计算（桌面宽屏 + 手机/窄屏）；
 *   2. ui/settings.js 中「阅读页工具栏布局模拟器」的 1:1 实时布局预览与碰撞提示。
 */

export const MOB_TAB_SIDES = new Set(['left', 'right', 'top', 'bottom']);
export const MOB_BAR_DIRS = new Set(['vertical', 'horizontal']);
export const MOB_V_ALIGNS = new Set(['top', 'middle', 'bottom']);
export const MOB_H_ALIGNS = new Set(['left', 'center', 'right']);

export const READ_LAYOUT_MODES = new Set(['single', 'dual']);
export const READ_SINGLE_POSITIONS = new Set(['top', 'bottom', 'left', 'right']);
export const READ_BLANK_TAP_MODES = new Set(['double', 'single', 'off']);

/** 阅读页设置栏可排序与折叠的内置项清单（按推荐高频优先排序） */
export const READ_SET_ITEMS = [
    { id: 'favorites', label: '收藏的设置', shortLabel: '收藏', icon: 'fa-solid fa-star' },
    { id: 'ai-config-button', label: 'AI 响应配置', shortLabel: '预设', icon: 'fa-solid fa-sliders' },
    { id: 'sys-settings-button', label: 'API 连接', shortLabel: 'API', icon: 'fa-solid fa-plug' },
    { id: 'extensions-settings-button', label: '扩展程序', shortLabel: '扩展', icon: 'fa-solid fa-cubes' },
    { id: 'user-settings-button', label: '用户设置', shortLabel: '用户设置', icon: 'fa-solid fa-user-cog' },
    { id: 'WI-SP-button', label: '世界书', shortLabel: '世界书', icon: 'fa-solid fa-book-atlas' },
    { id: 'st-ui-settings', label: '界面设置', shortLabel: '界面设置', icon: 'fa-solid fa-gear' },
    { id: 'advanced-formatting-button', label: 'AI 回复格式化', shortLabel: '格式化', icon: 'fa-solid fa-font' },
    { id: 'backgrounds-button', label: '背景图片', shortLabel: '背景', icon: 'fa-solid fa-panorama' },
    { id: 'persona-management-button', label: '用户设定', shortLabel: '人设', icon: 'fa-solid fa-face-smile' },
    { id: 'rightNavHolder', label: '角色管理', shortLabel: '角色管理', icon: 'fa-solid fa-address-card' },
];

export const READ_SET_ITEM_MAP = new Map(READ_SET_ITEMS.map(item => [item.id, item]));
export const DEFAULT_READ_SET_ORDER = READ_SET_ITEMS.map(item => item.id);
export const DEFAULT_READ_SET_FOLDED = [
    'advanced-formatting-button',
    'backgrounds-button',
    'persona-management-button',
    'rightNavHolder',
];

export function sanitizeReadSetOrder(raw) {
    const out = [];
    const seen = new Set();
    if (Array.isArray(raw)) {
        for (const id of raw) {
            if (typeof id === 'string' && READ_SET_ITEM_MAP.has(id) && !seen.has(id)) {
                seen.add(id);
                out.push(id);
            }
        }
    }
    for (const id of DEFAULT_READ_SET_ORDER) {
        if (!seen.has(id)) {
            seen.add(id);
            out.push(id);
        }
    }
    return out;
}

export function sanitizeReadSetFolded(raw) {
    if (!Array.isArray(raw)) return [...DEFAULT_READ_SET_FOLDED];
    const out = [];
    const seen = new Set();
    for (const id of raw) {
        if (typeof id === 'string' && READ_SET_ITEM_MAP.has(id) && !seen.has(id)) {
            seen.add(id);
            out.push(id);
        }
    }
    return out;
}

export const MOBILE_SIM_VIEWPORT = {
    width: 390,
    height: 780,
    topInset: 24,
    bottomInset: 0,
    formTop: 710,
};

export const DESKTOP_SIM_VIEWPORT = {
    width: 960,
    height: 600,
    topInset: 0,
    bottomInset: 0,
    sheldLeft: 180,
    sheldRight: 780,
    formTop: 536,
};

function clamp(num, min, max) {
    if (!Number.isFinite(num)) return min;
    return Math.min(max, Math.max(min, num));
}

export function normalizeBarPlacement(dir, v, h, fallbackH = 'left') {
    const cleanDir = dir === 'horizontal' ? 'horizontal' : 'vertical';
    let cleanV = MOB_V_ALIGNS.has(v) ? v : cleanDir === 'horizontal' ? 'bottom' : 'top';
    let cleanH = MOB_H_ALIGNS.has(h) ? h : fallbackH;

    if (cleanDir === 'vertical') {
        if (cleanH === 'center') cleanH = fallbackH === 'right' ? 'right' : 'left';
    } else if (cleanV === 'middle') {
        cleanV = 'bottom';
    }

    return { dir: cleanDir, v: cleanV, hAlign: cleanH };
}

export function rectsOverlap(a, b, gap = 8) {
    if (!a || !b) return false;
    return (
        a.x < b.x + b.w + gap &&
        a.x + a.w + gap > b.x &&
        a.y < b.y + b.h + gap &&
        a.y + a.h + gap > b.y
    );
}

function placeInBox({ w, h, dir, v, hAlign, box }) {
    const availW = Math.max(0, box.maxX - box.minX - w);
    const availH = Math.max(0, box.maxY - box.minY - h);

    let x = box.minX;
    if (dir === 'vertical') {
        x = hAlign === 'right' ? box.maxX - w : box.minX;
    } else if (hAlign === 'right') {
        x = box.maxX - w;
    } else if (hAlign === 'center') {
        x = Math.round(box.minX + availW / 2);
    } else {
        x = box.minX;
    }
    x = clamp(Math.round(x), box.minX, Math.max(box.minX, box.maxX - w));

    let y = box.minY;
    if (dir === 'horizontal') {
        y = v === 'top' ? box.minY : box.maxY - h;
    } else if (v === 'bottom') {
        y = box.maxY - h;
    } else if (v === 'middle') {
        y = Math.round(box.minY + availH / 2);
    } else {
        y = box.minY;
    }
    y = clamp(Math.round(y), box.minY, Math.max(box.minY, box.maxY - h));

    return {
        x,
        y,
        w,
        h,
        maxW: Math.max(40, box.maxX - box.minX),
        maxH: Math.max(60, box.maxY - box.minY),
    };
}

function verticalRank(v) {
    if (v === 'top') return 0;
    if (v === 'middle') return 1;
    return 2;
}

/**
 * 计算窄屏/手机阅读页的耳标、导航栏与设置栏最终无重叠布局。
 */
export function solveMobileReaderLayout(prefs = {}, viewport = {}, measures = {}) {
    const vw = Math.max(260, Math.round(Number(viewport.width) || MOBILE_SIM_VIEWPORT.width));
    const vh = Math.max(320, Math.round(Number(viewport.height) || MOBILE_SIM_VIEWPORT.height));
    const topInset = clamp(Math.round(Number(viewport.topInset) || 0), 0, 80);
    const bottomInset = clamp(Math.round(Number(viewport.bottomInset) || 0), 0, 64);
    const rawFormTop = Number(viewport.formTop);
    const safeBottomMax = vh - bottomInset - 12;
    const formTop =
        Number.isFinite(rawFormTop) && rawFormTop > 120 && rawFormTop < vh
            ? Math.round(rawFormTop)
            : vh - bottomInset;

    const M = 8;
    const GAP = 8;
    const minX = M;
    const maxX = vw - M;
    const minY = Math.max(12, topInset + 10);
    const maxY = Math.max(minY + 120, Math.min(safeBottomMax, formTop - 10));
    const availW = Math.max(160, maxX - minX);
    const availH = Math.max(120, maxY - minY);
    const baseBox = { minX, maxX, minY, maxY };

    /* 1. 耳标（收起态单独展示，不与展开栏竞争空间） */
    const tabSide = MOB_TAB_SIDES.has(prefs.mobReadTabSide) ? prefs.mobReadTabSide : 'right';
    const tabOffset = clamp(Number(prefs.mobReadTabOffset ?? 50), 0, 100);
    const tabPct = tabOffset / 100;
    let ear;
    if (tabSide === 'left' || tabSide === 'right') {
        const w = 28;
        const h = 74;
        const y = Math.round(minY + Math.max(0, availH - h) * tabPct);
        const x = tabSide === 'left' ? 0 : vw - w;
        ear = { side: tabSide, x, y, w, h, offset: tabOffset };
    } else {
        const w = 74;
        const h = 26;
        const x = Math.round(minX + Math.max(0, availW - w) * tabPct);
        const y = tabSide === 'top' ? topInset : clamp(Math.round(formTop - h), minY, Math.max(minY, vh - h));
        ear = { side: tabSide, x, y, w, h, offset: tabOffset };
    }

    /* 2. 导航栏 & 设置栏初始理想布局（支持宽屏超宽聊天 PC 走 pcRead* 键位） */
    const usePcBars = Boolean(measures.usePcBars);
    const navPlace = normalizeBarPlacement(
        usePcBars ? prefs.pcReadNavDir : prefs.mobReadNavDir,
        usePcBars ? (prefs.pcReadNavV ?? 'bottom') : (prefs.mobReadNavV ?? 'bottom'),
        usePcBars ? prefs.pcReadNavH : prefs.mobReadNavH,
        'right',
    );
    const setPlace = normalizeBarPlacement(
        usePcBars ? prefs.pcReadSetDir : prefs.mobReadSetDir,
        usePcBars ? (prefs.pcReadSetV ?? 'middle') : (prefs.mobReadSetV ?? 'middle'),
        usePcBars ? prefs.pcReadSetH : prefs.mobReadSetH,
        'right',
    );

    const navItemCount = Math.max(3, Number(measures.navCount) || 5);
    const setItemCount = Math.max(4, Number(measures.setCount) || 10);

    const navNatW =
        navPlace.dir === 'horizontal'
            ? clamp(Math.round(Number(measures.navW) || navItemCount * 46 + 2), 140, availW)
            : 46;
    const navNatH =
        navPlace.dir === 'vertical'
            ? clamp(Math.round(Number(measures.navH) || navItemCount * 44), 110, availH)
            : 46;

    const setNatW =
        setPlace.dir === 'horizontal'
            ? clamp(Math.round(Number(measures.setW) || setItemCount * 38 + 2), 140, availW)
            : 46;
    const setNatH =
        setPlace.dir === 'vertical'
            ? clamp(Math.round(Number(measures.setH) || setItemCount * 38 + 2), 84, availH)
            : 46;

    let nav = {
        ...navPlace,
        ...placeInBox({ w: navNatW, h: navNatH, dir: navPlace.dir, v: navPlace.v, hAlign: navPlace.hAlign, box: baseBox }),
        natW: navNatW,
        natH: navNatH,
    };
    let set = {
        ...setPlace,
        ...placeInBox({ w: setNatW, h: setNatH, dir: setPlace.dir, v: setPlace.v, hAlign: setPlace.hAlign, box: baseBox }),
        natW: setNatW,
        natH: setNatH,
    };

    /* 3. 重叠检测与自动错位消解 */
    let adjusted = false;
    let conflictNote = '';

    if (rectsOverlap(nav, set, GAP)) {
        adjusted = true;
        if (nav.dir === 'horizontal' && set.dir === 'horizontal') {
            if (nav.v === 'top') {
                set.y = Math.min(maxY - set.h, nav.y + nav.h + GAP);
            } else {
                set.y = Math.max(minY, maxY - set.h);
                nav.y = Math.max(minY, set.y - nav.h - GAP);
            }
            conflictNote = '两栏位置重叠，已自动上下错开';
        } else if (nav.dir !== set.dir) {
            const horiz = nav.dir === 'horizontal' ? nav : set;
            const vertIsNav = nav.dir === 'vertical';
            const vert = vertIsNav ? nav : set;
            const vertPlace = vertIsNav ? navPlace : setPlace;
            const vBox =
                horiz.v === 'top'
                    ? { minX, maxX, minY: Math.min(maxY - 60, horiz.y + horiz.h + GAP), maxY }
                    : { minX, maxX, minY, maxY: Math.max(minY + 60, horiz.y - GAP) };

            const maxVertH = Math.max(64, vBox.maxY - vBox.minY);
            const nextH = Math.min(vert.natH, maxVertH);
            const nextPos = placeInBox({
                w: vert.w,
                h: nextH,
                dir: 'vertical',
                v: vertPlace.v,
                hAlign: vertPlace.hAlign,
                box: vBox,
            });
            Object.assign(vert, nextPos, { h: nextH, maxH: maxVertH });

            // 极端扁屏兜底：若纵向仍轻微相交，再水平让开或切换内侧
            if (rectsOverlap(nav, set, GAP)) {
                if (vert.x + vert.w + GAP <= horiz.x) {
                    /* 已让开 */
                } else {
                    const altX = vertPlace.hAlign === 'right' ? minX : maxX - vert.w;
                    const altRect = { ...vert, x: altX };
                    if (!rectsOverlap(altRect, horiz, GAP)) {
                        vert.x = altX;
                    }
                }
            }
            conflictNote = '两栏区域交叉，已自动调整高度避免重叠';
        } else {
            // 两栏均为纵向且位于同一侧（左/右）
            const minSetKeepH = Math.min(set.natH, 136);
            if (availH >= nav.natH + GAP + minSetKeepH) {
                const navFirst = verticalRank(nav.v) <= verticalRank(set.v);
                if (navFirst) {
                    const topNavH = Math.min(nav.natH, Math.max(100, availH - minSetKeepH - GAP));
                    const setAvail = Math.max(90, availH - topNavH - GAP);
                    const nextSetH = Math.min(set.natH, setAvail);
                    nav.h = topNavH;
                    nav.maxH = topNavH;
                    set.h = nextSetH;
                    set.maxH = setAvail;

                    if (nav.v === 'bottom' && set.v === 'bottom') {
                        set.y = maxY - nextSetH;
                        nav.y = Math.max(minY, set.y - topNavH - GAP);
                    } else if (nav.v === 'middle' && set.v === 'middle') {
                        const groupH = topNavH + GAP + nextSetH;
                        const groupY = clamp(Math.round(minY + (availH - groupH) / 2), minY, maxY - groupH);
                        nav.y = groupY;
                        set.y = groupY + topNavH + GAP;
                    } else if (nav.v === 'middle' && set.v === 'bottom') {
                        set.y = maxY - nextSetH;
                        const idealMid = Math.round(minY + (availH - topNavH) / 2);
                        nav.y = clamp(idealMid, minY, Math.max(minY, set.y - topNavH - GAP));
                    } else {
                        nav.y = minY;
                        if (set.v === 'bottom') {
                            set.y = maxY - nextSetH;
                        } else {
                            const idealMid = Math.round(minY + (availH - nextSetH) / 2);
                            set.y = clamp(idealMid, Math.min(maxY - nextSetH, minY + topNavH + GAP), maxY - nextSetH);
                        }
                    }
                } else {
                    const topSetH = Math.min(set.natH, Math.max(110, availH - nav.natH - GAP));
                    const navAvail = Math.max(96, availH - topSetH - GAP);
                    const nextNavH = Math.min(nav.natH, navAvail);

                    set.h = topSetH;
                    set.maxH = topSetH;
                    set.y = minY;
                    nav.h = nextNavH;
                    nav.maxH = navAvail;
                    if (nav.v === 'bottom') {
                        nav.y = maxY - nextNavH;
                    } else {
                        const idealMid = Math.round(minY + (availH - nextNavH) / 2);
                        nav.y = clamp(idealMid, Math.min(maxY - nextNavH, minY + topSetH + GAP), maxY - nextNavH);
                    }
                }
                conflictNote = '两栏位于同侧，已自动上下分段排布';
            } else {
                // 横屏/矮屏纵向空间不够，设置栏内移一列
                const sameLeft = nav.hAlign === 'left';
                set.x = sameLeft
                    ? Math.min(maxX - set.w, nav.x + nav.w + GAP)
                    : Math.max(minX, nav.x - set.w - GAP);
                conflictNote = '屏幕高度有限，已自动并列错开';
            }
        }
    }

    return {
        viewport: { width: vw, height: vh, topInset, bottomInset, formTop },
        safeArea: baseBox,
        ear,
        nav,
        set,
        adjusted,
        conflictNote,
    };
}

/**
 * 计算电脑端宽屏阅读页（非 edgeMode）导航栏与设置栏最终无重叠布局。
 *   - 纵向栏默认磁吸紧贴 #sheld 外沿，占据完整视口高度区间（不遮挡聊天输入区）；
 *   - 横向栏支持顶部/底部 + 左/中/右排布，底部若水平覆盖 #sheld 自动避让 #form_sheld 输入框；
 *   - 两栏发生重叠时自动错行、收缩或并列退避，保证始终清晰可点。
 */
export function solveDesktopReaderLayout(prefs = {}, viewport = {}, measures = {}) {
    const vw = Math.max(640, Math.round(Number(viewport.width) || DESKTOP_SIM_VIEWPORT.width));
    const vh = Math.max(400, Math.round(Number(viewport.height) || DESKTOP_SIM_VIEWPORT.height));
    const topInset = clamp(Math.round(Number(viewport.topInset) || 0), 0, 80);
    const bottomInset = clamp(Math.round(Number(viewport.bottomInset) || 0), 0, 64);

    const defaultSheldW = Math.round(vw * 0.6);
    const rawSheldLeft = Number(viewport.sheldLeft);
    const rawSheldRight = Number(viewport.sheldRight);
    const sheldLeft = Number.isFinite(rawSheldLeft)
        ? clamp(Math.round(rawSheldLeft), 0, vw)
        : Math.round((vw - defaultSheldW) / 2);
    const sheldRight = Number.isFinite(rawSheldRight)
        ? clamp(Math.round(rawSheldRight), sheldLeft + 120, vw)
        : Math.min(vw, sheldLeft + defaultSheldW);

    const rawFormTop = Number(viewport.formTop);
    const formTop =
        Number.isFinite(rawFormTop) && rawFormTop > 140 && rawFormTop < vh
            ? Math.round(rawFormTop)
            : vh - bottomInset - 72;

    const M = 12;
    const GAP = 12;
    const minX = M;
    const maxX = vw - M;
    const minY = Math.max(12, topInset + 12);
    const maxY = Math.max(minY + 140, vh - bottomInset - 14);
    const formSafeMaxY = Math.max(minY + 140, Math.min(maxY, formTop - 10));
    const availW = Math.max(240, maxX - minX);
    const availH = Math.max(140, maxY - minY);

    const navPlace = normalizeBarPlacement(prefs.pcReadNavDir, prefs.pcReadNavV ?? 'bottom', prefs.pcReadNavH, 'right');
    const setPlace = normalizeBarPlacement(prefs.pcReadSetDir, prefs.pcReadSetV ?? 'middle', prefs.pcReadSetH, 'right');

    const navItemCount = Math.max(3, Number(measures.navCount) || 4);
    const setItemCount = Math.max(4, Number(measures.setCount) || 10);

    const navNatW =
        navPlace.dir === 'horizontal'
            ? clamp(Math.round(Number(measures.navW) || navItemCount * 46 + 2), 140, availW)
            : 46;
    const navNatH =
        navPlace.dir === 'vertical'
            ? clamp(Math.round(Number(measures.navH) || navItemCount * 46 + 2), 110, availH)
            : 46;

    const setNatW =
        setPlace.dir === 'horizontal'
            ? clamp(Math.round(Number(measures.setW) || setItemCount * 38 + 2), 140, availW)
            : 46;
    const setNatH =
        setPlace.dir === 'vertical'
            ? clamp(Math.round(Number(measures.setH) || setItemCount * 38 + 2), 96, availH)
            : 46;

    const placeDesktopBar = (place, natW, natH) => {
        if (place.dir === 'vertical') {
            const x =
                place.hAlign === 'right'
                    ? clamp(Math.round(sheldRight + GAP), minX, Math.max(minX, maxX - natW))
                    : clamp(Math.round(sheldLeft - natW - GAP), minX, Math.max(minX, maxX - natW));
            const h = Math.min(natH, availH);
            let y = minY;
            if (place.v === 'bottom') y = maxY - h;
            else if (place.v === 'middle') y = Math.round(minY + (availH - h) / 2);
            y = clamp(y, minY, Math.max(minY, maxY - h));
            return {
                ...place,
                x,
                y,
                w: natW,
                h,
                maxW: availW,
                maxH: availH,
                natW,
                natH,
            };
        }

        // 横向栏：水平按视口左/中/右排布，底部若水平覆盖 #sheld 则自动退避至输入区上方
        const w = Math.min(natW, availW);
        let x = minX;
        if (place.hAlign === 'right') x = maxX - w;
        else if (place.hAlign === 'center') x = Math.round(minX + (availW - w) / 2);
        x = clamp(x, minX, Math.max(minX, maxX - w));

        const hitsSheldX = x < sheldRight + 6 && x + w > sheldLeft - 6;
        const barMaxY = place.v === 'bottom' && hitsSheldX ? formSafeMaxY : maxY;
        const y = place.v === 'top' ? minY : clamp(barMaxY - natH, minY, Math.max(minY, barMaxY - natH));

        return {
            ...place,
            x,
            y,
            w,
            h: natH,
            maxW: availW,
            maxH: Math.max(60, barMaxY - minY),
            natW,
            natH,
        };
    };

    const nav = placeDesktopBar(navPlace, navNatW, navNatH);
    const set = placeDesktopBar(setPlace, setNatW, setNatH);

    let adjusted = false;
    let conflictNote = '';

    if (rectsOverlap(nav, set, GAP)) {
        adjusted = true;
        if (nav.dir === 'horizontal' && set.dir === 'horizontal') {
            if (nav.v === 'top') {
                set.y = Math.min(maxY - set.h, nav.y + nav.h + GAP);
            } else {
                const baseBottom = Math.min(nav.y + nav.h, set.y + set.h);
                set.y = Math.max(minY, baseBottom - set.h);
                nav.y = Math.max(minY, set.y - nav.h - GAP);
            }
            conflictNote = '两栏位置重叠，已自动上下错开';
        } else if (nav.dir !== set.dir) {
            const horiz = nav.dir === 'horizontal' ? nav : set;
            const vertIsNav = nav.dir === 'vertical';
            const vert = vertIsNav ? nav : set;
            const vertPlace = vertIsNav ? navPlace : setPlace;
            const vBox =
                horiz.v === 'top'
                    ? { minX, maxX, minY: Math.min(maxY - 80, horiz.y + horiz.h + GAP), maxY }
                    : { minX, maxX, minY, maxY: Math.max(minY + 80, horiz.y - GAP) };
            const maxVertH = Math.max(80, vBox.maxY - vBox.minY);
            const nextH = Math.min(vert.natH, maxVertH);
            let nextY = vBox.minY;
            if (vertPlace.v === 'bottom') nextY = vBox.maxY - nextH;
            else if (vertPlace.v === 'middle') nextY = Math.round(vBox.minY + (maxVertH - nextH) / 2);
            vert.y = clamp(nextY, vBox.minY, Math.max(vBox.minY, vBox.maxY - nextH));
            vert.h = nextH;
            vert.maxH = maxVertH;
            conflictNote = '两栏区域交叉，已自动调整高度避免重叠';
        } else {
            // 两栏均为纵向且同侧：优先上下分段，高度紧张时并列错开
            const minSetKeepH = Math.min(set.natH, 160);
            if (availH >= nav.natH + GAP + minSetKeepH) {
                const navFirst = verticalRank(nav.v) <= verticalRank(set.v);
                if (navFirst) {
                    const topNavH = Math.min(nav.natH, Math.max(110, availH - minSetKeepH - GAP));
                    const setAvail = Math.max(100, availH - topNavH - GAP);
                    const nextSetH = Math.min(set.natH, setAvail);
                    nav.h = topNavH;
                    nav.maxH = topNavH;
                    set.h = nextSetH;
                    set.maxH = setAvail;

                    if (nav.v === 'bottom' && set.v === 'bottom') {
                        set.y = maxY - nextSetH;
                        nav.y = Math.max(minY, set.y - topNavH - GAP);
                    } else if (nav.v === 'middle' && set.v === 'middle') {
                        const groupH = topNavH + GAP + nextSetH;
                        const groupY = clamp(Math.round(minY + (availH - groupH) / 2), minY, maxY - groupH);
                        nav.y = groupY;
                        set.y = groupY + topNavH + GAP;
                    } else if (nav.v === 'middle' && set.v === 'bottom') {
                        set.y = maxY - nextSetH;
                        const idealMid = Math.round(minY + (availH - topNavH) / 2);
                        nav.y = clamp(idealMid, minY, Math.max(minY, set.y - topNavH - GAP));
                    } else {
                        nav.y = minY;
                        if (set.v === 'bottom') {
                            set.y = maxY - nextSetH;
                        } else {
                            const idealMid = Math.round(minY + (availH - nextSetH) / 2);
                            set.y = clamp(idealMid, Math.min(maxY - nextSetH, minY + topNavH + GAP), maxY - nextSetH);
                        }
                    }
                } else {
                    const topSetH = Math.min(set.natH, Math.max(120, availH - nav.natH - GAP));
                    const navAvail = Math.max(100, availH - topSetH - GAP);
                    const nextNavH = Math.min(nav.natH, navAvail);
                    set.h = topSetH;
                    set.maxH = topSetH;
                    set.y = minY;
                    nav.h = nextNavH;
                    nav.maxH = navAvail;
                    if (nav.v === 'bottom') {
                        nav.y = maxY - nextNavH;
                    } else {
                        const idealMid = Math.round(minY + (availH - nextNavH) / 2);
                        nav.y = clamp(idealMid, Math.min(maxY - nextNavH, minY + topSetH + GAP), maxY - nextNavH);
                    }
                }
                conflictNote = '两栏位于同侧，已自动上下分段排布';
            } else {
                const sameLeft = nav.hAlign === 'left';
                const outerX = sameLeft ? nav.x - set.w - GAP : nav.x + nav.w + GAP;
                if (outerX >= minX && outerX + set.w <= maxX) {
                    set.x = outerX;
                } else {
                    set.x = sameLeft
                        ? Math.min(maxX - set.w, nav.x + nav.w + GAP)
                        : Math.max(minX, nav.x - set.w - GAP);
                }
                conflictNote = '窗口高度有限，已自动并列错开';
            }
        }
    }

    return {
        viewport: { width: vw, height: vh, topInset, bottomInset, sheldLeft, sheldRight, formTop },
        safeArea: { minX, maxX, minY, maxY },
        nav,
        set,
        adjusted,
        conflictNote,
    };
}
