/**
 * 阅读页可选：强制半隐藏快速回复栏（#qr--bar）
 *
 * 实现策略：
 *   - 将样式通过独立 <style id="st-qr-autohide-style"> 动态挂载于酒馆 #custom-style 之后，
 *     在级联顺序上等效于追加在自定义 CSS 底部，但绝不改写或污染用户保存的 power_user.custom_css；
 *   - 实时监测 #custom-style 变更（兼容 TauriTavern 上下文绑定主题与静默切主题），
 *     若当前生效的是本插件内置纸质/玻璃阅读主题（含 [btu-rev: 指纹），自动让位避免重复覆盖；
 *   - 默认关闭（readQrAutoHide: false），关闭或卸载插件时彻底移除样式节点与观察器。
 */

const STYLE_ID = 'st-qr-autohide-style';
const CUSTOM_STYLE_ID = 'custom-style';
const BUILTIN_REV_MARKER = '[btu-rev:';

const QR_AUTOHIDE_CSS = `
/* BetterTavern UI · 自动隐藏快速回复栏 */
body.st-modern.st-qr-autohide #send_form {
    position: relative;
    overflow: visible !important;
}

body.st-modern.st-qr-autohide #qr--popoutTrigger {
    flex-grow: 1;
    max-width: 100%;
    max-height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 5px;
}

body.st-modern.st-qr-autohide #qr--bar#qr--bar#qr--bar {
    position: absolute !important;
    top: auto !important;
    bottom: 100% !important;
    left: 0 !important;
    right: 0 !important;
    width: 100% !important;
    z-index: 0 !important;
    height: auto !important;
    min-height: 0 !important;
    max-height: 0 !important;
    margin-top: 0 !important;
    margin-bottom: 0 !important;
    padding-top: 0 !important;
    padding-bottom: 0 !important;
    overflow: hidden !important;
    opacity: 0 !important;
    box-sizing: border-box !important;
    transition:
        max-height 240ms ease,
        opacity 180ms ease,
        padding-top 240ms ease,
        padding-bottom 240ms ease !important;
}

body.st-modern.st-qr-autohide #qr--bar#qr--bar#qr--bar:empty {
    display: none !important;
}

body.st-modern.st-qr-autohide #form_sheld:has(#send_textarea:focus-within) #qr--bar#qr--bar#qr--bar:has(:not(.qr--buttons):not(#qr--popoutTrigger)),
body.st-modern.st-qr-autohide #send_form:has(#send_textarea:focus-within) #qr--bar#qr--bar#qr--bar:has(:not(.qr--buttons):not(#qr--popoutTrigger)),
body.st-modern.st-qr-autohide #qr--bar#qr--bar#qr--bar:has(:not(.qr--buttons):not(#qr--popoutTrigger)):focus-within,
body.st-modern.st-qr-autohide #qr--bar#qr--bar#qr--bar:has(:not(.qr--buttons):not(#qr--popoutTrigger)):active {
    max-height: 92px !important;
    padding-top: 4px !important;
    padding-bottom: 6px !important;
    z-index: 100 !important;
    overflow-x: auto !important;
    overflow-y: auto !important;
    opacity: 1 !important;
}

@media (hover: hover) and (pointer: fine) {
    body.st-modern.st-qr-autohide #qr--bar#qr--bar#qr--bar:has(:not(.qr--buttons):not(#qr--popoutTrigger)):hover {
        max-height: 92px !important;
        padding-top: 4px !important;
        padding-bottom: 6px !important;
        z-index: 100 !important;
        overflow-x: auto !important;
        overflow-y: auto !important;
        opacity: 1 !important;
    }
}

body.st-modern.st-qr-autohide #send_form:has(#send_but:active) #qr--bar#qr--bar#qr--bar,
body.st-modern.st-qr-autohide #send_form:has(#mes_stop:active) #qr--bar#qr--bar#qr--bar {
    max-height: 0 !important;
    padding-top: 0 !important;
    padding-bottom: 0 !important;
    opacity: 0 !important;
}
`.trim();

let activeEnabled = false;
let isSyncing = false;
let headObserver = null;
let customStyleObserver = null;
let observedCustomStyleEl = null;

function isBuiltinManagedCustomStyle(customStyleEl) {
    const css = customStyleEl?.textContent || '';
    return css.includes(BUILTIN_REV_MARKER);
}

function removeInjectedStyle() {
    document.getElementById(STYLE_ID)?.remove();
}

function ensureStyleOrderAndContent() {
    if (isSyncing) return;
    isSyncing = true;
    try {
        if (!activeEnabled) {
            removeInjectedStyle();
            return;
        }
        const head = document.head;
        if (!head) return;

        const customStyle = document.getElementById(CUSTOM_STYLE_ID);
        attachCustomStyleObserver(customStyle);

        // 本插件内置纸质/玻璃阅读主题已自带定制化半隐藏样式，不重复叠加
        if (isBuiltinManagedCustomStyle(customStyle)) {
            removeInjectedStyle();
            return;
        }

        let styleEl = document.getElementById(STYLE_ID);
        if (!styleEl) {
            styleEl = document.createElement('style');
            styleEl.id = STYLE_ID;
            styleEl.dataset.stModernUi = 'qr-autohide';
            styleEl.textContent = QR_AUTOHIDE_CSS;
        } else if (styleEl.textContent !== QR_AUTOHIDE_CSS) {
            styleEl.textContent = QR_AUTOHIDE_CSS;
        }

        // 始终紧跟在 #custom-style 之后（或 <head> 末尾），保证级联顺序等效于自定义 CSS 底部
        if (customStyle && customStyle.parentNode === head) {
            if (customStyle.nextElementSibling !== styleEl) {
                customStyle.insertAdjacentElement('afterend', styleEl);
            }
        } else if (styleEl.parentNode !== head || head.lastElementChild !== styleEl) {
            head.appendChild(styleEl);
        }
    } finally {
        isSyncing = false;
    }
}

function attachCustomStyleObserver(customStyle) {
    if (customStyle === observedCustomStyleEl) return;
    customStyleObserver?.disconnect();
    customStyleObserver = null;
    observedCustomStyleEl = null;

    if (!activeEnabled || !customStyle || typeof MutationObserver !== 'function') return;
    observedCustomStyleEl = customStyle;
    customStyleObserver = new MutationObserver(() => {
        if (!activeEnabled || isSyncing) return;
        ensureStyleOrderAndContent();
    });
    customStyleObserver.observe(customStyle, {
        childList: true,
        characterData: true,
        subtree: true,
    });
}

function ensureHeadObserver() {
    if (headObserver || !document.head || typeof MutationObserver !== 'function') return;
    headObserver = new MutationObserver(records => {
        if (!activeEnabled || isSyncing) return;
        let touchedRelevant = false;
        for (const rec of records) {
            for (const node of [...rec.addedNodes, ...rec.removedNodes]) {
                if (!(node instanceof Element)) continue;
                if (node.id === STYLE_ID) continue;
                if (node.id === CUSTOM_STYLE_ID || node.tagName === 'STYLE' || node.tagName === 'LINK') {
                    touchedRelevant = true;
                    break;
                }
            }
            if (touchedRelevant) break;
        }
        if (touchedRelevant) {
            ensureStyleOrderAndContent();
        }
    });
    headObserver.observe(document.head, { childList: true });
}

function disconnectObservers() {
    headObserver?.disconnect();
    headObserver = null;
    customStyleObserver?.disconnect();
    customStyleObserver = null;
    observedCustomStyleEl = null;
}

export function syncQrAutoHide(enabled) {
    const next = Boolean(enabled);
    activeEnabled = next;
    document.body?.classList.toggle('st-qr-autohide', next);
    if (!next) {
        disconnectObservers();
        removeInjectedStyle();
        return;
    }
    ensureHeadObserver();
    ensureStyleOrderAndContent();
}

export function unmountQrAutoHide() {
    activeEnabled = false;
    disconnectObservers();
    removeInjectedStyle();
    document.body?.classList.remove('st-qr-autohide');
}
