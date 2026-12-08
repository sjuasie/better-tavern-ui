/**
 * 手机 / 窄屏阅读页（edgeMode）布局求解器（纯函数，无 DOM 依赖）
 *
 * 同时驱动：
 *   1. ui/chrome.js 中阅读页 #st-read-left / #st-read-right / 耳标 的真实坐标计算；
 *   2. ui/settings.js 中「手机样式布局模拟器」的 1:1 实时布局预览与碰撞提示。
 */

export const MOB_TAB_SIDES = new Set(['left', 'right', 'top', 'bottom']);
export const MOB_BAR_DIRS = new Set(['vertical', 'horizontal']);
export const MOB_V_ALIGNS = new Set(['top', 'middle', 'bottom']);
export const MOB_H_ALIGNS = new Set(['left', 'center', 'right']);

export const MOBILE_SIM_VIEWPORT = {
    width: 390,
    height: 780,
    topInset: 24,
    bottomInset: 0,
    formTop: 710,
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
    const tabSide = MOB_TAB_SIDES.has(prefs.mobReadTabSide) ? prefs.mobReadTabSide : 'left';
    const tabOffset = clamp(Number(prefs.mobReadTabOffset ?? 4), 0, 100);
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

    /* 2. 导航栏 & 设置栏初始理想布局 */
    const navPlace = normalizeBarPlacement(prefs.mobReadNavDir, prefs.mobReadNavV, prefs.mobReadNavH, 'left');
    const setPlace = normalizeBarPlacement(prefs.mobReadSetDir, prefs.mobReadSetV, prefs.mobReadSetH, 'right');

    const navItemCount = Math.max(3, Number(measures.navCount) || 5);
    const setItemCount = Math.max(4, Number(measures.setCount) || 10);

    const navNatW =
        navPlace.dir === 'horizontal'
            ? clamp(Math.round(Number(measures.navW) || navItemCount * 48), 140, availW)
            : 50;
    const navNatH =
        navPlace.dir === 'vertical'
            ? clamp(Math.round(Number(measures.navH) || navItemCount * 45), 110, availH)
            : 46;

    const setNatW =
        setPlace.dir === 'horizontal'
            ? clamp(Math.round(Number(measures.setW) || setItemCount * 40 + 12), 140, availW)
            : 42;
    const setNatH =
        setPlace.dir === 'vertical'
            ? clamp(Math.round(Number(measures.setH) || setItemCount * 40 + 8), 84, availH)
            : 42;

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
            conflictNote = '两栏均为横向且位于同侧，已自动错行上下排布';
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
                    const altX = vertPlace.h === 'right' ? minX : maxX - vert.w;
                    const altRect = { ...vert, x: altX };
                    if (!rectsOverlap(altRect, horiz, GAP)) {
                        vert.x = altX;
                    }
                }
            }
            conflictNote = '横向栏与纵向栏位置交叉，已自动收缩纵向安全区防重叠';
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
                conflictNote = '两栏同在单侧纵向排布，已自动上下分段防重叠';
            } else {
                // 横屏/矮屏纵向空间不够，设置栏内移一列
                const sameLeft = nav.hAlign === 'left';
                set.x = sameLeft
                    ? Math.min(maxX - set.w, nav.x + nav.w + GAP)
                    : Math.max(minX, nav.x - set.w - GAP);
                conflictNote = '可用高度有限且两栏同侧纵向，已自动并列错开';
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
