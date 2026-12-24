/**
 * 移动端横向滑动开关左侧抽屉（纯被动触控监听，零阻塞原生滚动）
 *
 * 交互约定：
 *   - 仅在窄屏/手机视口（<= maxWidth，默认 768px）生效；
 *   - 关闭态：从左向右滑动触发 onOpen()；
 *   - 展开态：从右向左滑动触发 onClose()；
 *   - 自动避让输入框、滑块、水平可滚动条（标签栏、页签栏、横向工具栏、代码块、宽表格等）与纵向滚动。
 */

import { isDomElement } from '../shelf/util.js';

const INTERACTIVE_EXCLUDE_SELECTOR = [
    'input',
    'textarea',
    'select',
    '[contenteditable="true"]',
    '.neo-range-slider',
    '.st-col-resizer',
    '.st-pc-frame',
    '.st-phone-frame',
    '.st-mob-chips',
    '.st-ws-mob-tabs',
    '.st-ws-mrail',
    '.st-wi-mob-chips',
    '.st-wi-hub-tools',
    '.st-cbar-left',
    '.st-d-tabs',
    '.st-wi-ed-banner',
].join(', ');

const OPEN_INPUT_EXCLUDE_SELECTOR = 'input, textarea, select, [contenteditable="true"], .neo-range-slider';

function hasHorizontalScrollableAncestor(target, stopRoot) {
    let cur = isDomElement(target) ? target : null;
    while (cur && cur !== stopRoot && cur !== document.body) {
        if (cur.scrollWidth > cur.clientWidth + 2) {
            const ox = getComputedStyle(cur).overflowX;
            if (ox === 'auto' || ox === 'scroll') return true;
        }
        cur = cur.parentElement;
    }
    return false;
}

function isTouchSimMouseEnabled() {
    if (document.documentElement?.classList.contains('__tt-touch-active')) return true;
    if ((navigator.maxTouchPoints || 0) > 1) return true;
    return Boolean(window.matchMedia?.('(pointer: coarse)')?.matches);
}

export function bindSwipeDrawer(
    container,
    {
        maxWidth = 768,
        isOpen,
        canOpen = () => true,
        canClose = () => true,
        onOpen,
        onClose,
        extraExcludeSelector = '',
    } = {},
) {
    if (!container || typeof isOpen !== 'function') return () => {};

    let active = false;
    let source = ''; // 'touch' | 'mouse'
    let openAtStart = false;
    let lockedHorizontal = false;
    let startX = 0;
    let startY = 0;
    let lastX = 0;
    let lastY = 0;
    let startTime = 0;
    let lastTouchAt = 0;

    const openExclude = extraExcludeSelector
        ? `${INTERACTIVE_EXCLUDE_SELECTOR}, ${extraExcludeSelector}`
        : INTERACTIVE_EXCLUDE_SELECTOR;

    const reset = () => {
        active = false;
        source = '';
        lockedHorizontal = false;
    };

    const tryStart = (src, target, clientX, clientY) => {
        reset();
        if (window.innerWidth > maxWidth) return false;

        const opened = Boolean(isOpen());
        if (opened ? !canClose() : !canOpen()) return false;

        const el = isDomElement(target) ? target : null;
        if (el) {
            if (opened) {
                if (el.closest(OPEN_INPUT_EXCLUDE_SELECTOR)) return false;
            } else {
                if (el.closest(openExclude)) return false;
                if (hasHorizontalScrollableAncestor(el, container)) return false;
            }
        }

        active = true;
        source = src;
        openAtStart = opened;
        startX = clientX;
        startY = clientY;
        lastX = clientX;
        lastY = clientY;
        startTime = performance.now();
        return true;
    };

    const trackMove = (clientX, clientY) => {
        lastX = clientX;
        lastY = clientY;
        const dx = lastX - startX;
        const dy = lastY - startY;

        if (!lockedHorizontal) {
            const absX = Math.abs(dx);
            const absY = Math.abs(dy);
            if (absX < 14 && absY < 14) return;
            // 纵向滚动占优，立即放弃本次手势跟踪，避免干扰正常上下滑动
            if (absY * 1.35 >= absX) {
                reset();
                return;
            }
            // 方向与当前状态不符时直接放弃（关闭态仅认右滑，展开态仅认左滑）
            if (!openAtStart && dx < 0) {
                reset();
                return;
            }
            if (openAtStart && dx > 0) {
                reset();
                return;
            }
            lockedHorizontal = true;
        }
    };

    const finishTrack = () => {
        if (!active || !lockedHorizontal) {
            reset();
            return;
        }
        const dx = lastX - startX;
        const dy = lastY - startY;
        const dt = Math.max(1, performance.now() - startTime);
        const absX = Math.abs(dx);
        const absY = Math.abs(dy);
        const velocity = absX / dt;
        const wasOpen = openAtStart;
        reset();

        if (window.innerWidth > maxWidth || dt > 700) return;

        if (!wasOpen) {
            const passedDist = absX >= 56 || (absX >= 36 && velocity >= 0.36);
            if (dx > 0 && passedDist && absX >= absY * 1.5 && absY <= 64 && !isOpen() && canOpen()) {
                onOpen?.();
            }
        } else {
            const passedDist = absX >= 48 || (absX >= 32 && velocity >= 0.32);
            if (dx < 0 && passedDist && absX >= absY * 1.35 && absY <= 72 && isOpen() && canClose()) {
                onClose?.();
            }
        }
    };

    const onTouchStart = event => {
        lastTouchAt = performance.now();
        if (!event.touches || event.touches.length !== 1) {
            reset();
            return;
        }
        const t = event.touches[0];
        tryStart('touch', event.target, t.clientX, t.clientY);
    };

    const onTouchMove = event => {
        if (!active || source !== 'touch') return;
        if (!event.touches || event.touches.length !== 1) {
            reset();
            return;
        }
        const t = event.touches[0];
        trackMove(t.clientX, t.clientY);
    };

    const onTouchEnd = () => {
        if (source !== 'touch') return;
        finishTrack();
    };

    /* 兼容桌面端触控模拟器（如 WebView2 CDP 关闭 setEmitTouchEventsForMouse 后仅派发 mouse 事件） */
    const onMouseDown = event => {
        if (event.button !== 0) return;
        if (performance.now() - lastTouchAt < 700) return;
        if (!isTouchSimMouseEnabled()) return;
        tryStart('mouse', event.target, event.clientX, event.clientY);
    };

    const onMouseMove = event => {
        if (!active || source !== 'mouse') return;
        if ((event.buttons & 1) === 0) {
            finishTrack();
            return;
        }
        trackMove(event.clientX, event.clientY);
    };

    const onMouseUp = () => {
        if (source !== 'mouse') return;
        finishTrack();
    };

    container.addEventListener('touchstart', onTouchStart, { passive: true });
    container.addEventListener('touchmove', onTouchMove, { passive: true });
    container.addEventListener('touchend', onTouchEnd, { passive: true });
    container.addEventListener('touchcancel', reset, { passive: true });
    container.addEventListener('mousedown', onMouseDown, { passive: true });
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mouseup', onMouseUp, { passive: true });
    window.addEventListener('blur', reset);

    return () => {
        reset();
        container.removeEventListener('touchstart', onTouchStart);
        container.removeEventListener('touchmove', onTouchMove);
        container.removeEventListener('touchend', onTouchEnd);
        container.removeEventListener('touchcancel', reset);
        container.removeEventListener('mousedown', onMouseDown);
        window.removeEventListener('mousemove', onMouseMove);
        window.removeEventListener('mouseup', onMouseUp);
        window.removeEventListener('blur', reset);
    };
}
