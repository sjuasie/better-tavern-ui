/**
 * 底层返回导航控制器（BackNav v1.0）
 *
 * 设计原则（零插件特判，完全基于标准 History API 与 DOM Top Layer / Modal 语义）：
 *   1. 双锚点 History 状态机（base + guard）：
 *      - 在移动/触控环境下，使用 replaceState 给宿主页原始条目打上本会话唯一的 `base` 印记
 *        （完整保留宿主与其他扩展已有的 history.state 字段，不新增历史条目，不触发 Chrome 历史干预）；
 *      - 仅在可信用户手势（捕获阶段 pointerdown/pointerup/touchend/click/keydown，且 userActivation 未禁用）
 *        且当前干净停留在 `base` 时，压入 1 条本会话 `guard` 条目；
 *      - `popstate` 仅在「本插件先前确实持有 guard，且落点精确回到本会话干净的 base 条目」时消费返回；
 *        凡落点为 guard（第三方扩展调用 history.back()/go(-n) 回收自身守卫、URL hash 回退、前进导航）
 *        或落点含第三方状态 / 非本会话条目（含桌面端未布防场景），一律 100% 静默放行，绝不误退阅读页、绝不覆写栈。
 *   2. Android TauriTavern 返回键桥协同（window.__TAURITAVERN_HANDLE_BACK__）：
 *      - 将原生模态确认窗（`dialog[open]:modal` 与旧版原生确认弹窗）与非模态第三方 `<dialog open>` 严格区分；
 *      - 当检测到当前历史栈顶存在第三方扩展压入的外部守卫条目时，优先调用 `window.history.back()` 将返回权
 *        标准委派给该扩展的 `popstate` 逻辑，实现与所有 History 栈社区工具的逐层联动，绝不绕过扩展直退书架。
 */

const NAV_STATE_KEY = '__btuNav';
const LEGACY_GUARD_KEY = '__btuBackGuard';
const EXIT_BACK_WINDOW_MS = 2000;
const PENDING_TAURI_BACK_TIMEOUT_MS = 350;
const HISTORY_CAP_FALLBACK = 50;
const INTERACTION_EVENTS = ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown'];

const LEGACY_NATIVE_DIALOG_PAIRS = [
    ['dialogue_popup', 'dialogue_popup_cancel'],
    ['dialogue_popup', 'dialogue_popup_ok'],
    ['select_chat_popup', 'select_chat_cross'],
    ['character_popup', 'character_cross'],
    ['dialogue_del_mes_cancel', 'dialogue_del_mes_cancel'],
    ['logprobsViewer', 'logprobsViewerClose'],
];

const LEGACY_NATIVE_DIALOG_IDS = [
    'dialogue_popup',
    'select_chat_popup',
    'character_popup',
    'dialogue_del_mes_cancel',
    'logprobsViewer',
];

function createSessionId() {
    const rand =
        typeof globalThis.crypto?.randomUUID === 'function'
            ? globalThis.crypto.randomUUID()
            : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
    return `btu-${rand}`;
}

function isPlainRecord(val) {
    return Boolean(val) && typeof val === 'object' && !Array.isArray(val);
}

function cloneValue(val, depth = 0) {
    if (depth > 6 || !val || typeof val !== 'object') return val;
    if (val instanceof Date) return new Date(val.getTime());
    if (Array.isArray(val)) return val.map(item => cloneValue(item, depth + 1));
    const out = {};
    for (const key of Object.keys(val)) {
        out[key] = cloneValue(val[key], depth + 1);
    }
    return out;
}

function valuesEqual(a, b, depth = 0) {
    if (Object.is(a, b)) return true;
    if (depth > 6 || !a || !b || typeof a !== 'object' || typeof b !== 'object') return false;
    if (a instanceof Date || b instanceof Date) {
        return a instanceof Date && b instanceof Date && Object.is(a.getTime(), b.getTime());
    }
    if (Array.isArray(a) !== Array.isArray(b)) return false;
    if (Array.isArray(a)) {
        if (a.length !== b.length) return false;
        for (let i = 0; i < a.length; i += 1) {
            if (!valuesEqual(a[i], b[i], depth + 1)) return false;
        }
        return true;
    }
    const keysA = Object.keys(a);
    const keysB = Object.keys(b);
    if (keysA.length !== keysB.length) return false;
    for (const key of keysA) {
        if (!Object.prototype.hasOwnProperty.call(b, key)) return false;
        if (!valuesEqual(a[key], b[key], depth + 1)) return false;
    }
    return true;
}

/** 提取除本插件内部字段外的宿主页/第三方既有字段快照（用于比对条目纯净度与无损保留） */
export function snapshotForeignProps(rawState) {
    if (!isPlainRecord(rawState)) return {};
    const snap = {};
    for (const key of Object.keys(rawState)) {
        if (key === NAV_STATE_KEY || key === LEGACY_GUARD_KEY) continue;
        snap[key] = cloneValue(rawState[key]);
    }
    return snap;
}

export function hasSameForeignProps(rawState, snapshot) {
    const snapKeys = Object.keys(snapshot);
    if (rawState == null) return snapKeys.length === 0;
    if (!isPlainRecord(rawState)) return false;
    let foreignCount = 0;
    for (const key of Object.keys(rawState)) {
        if (key === NAV_STATE_KEY || key === LEGACY_GUARD_KEY) continue;
        foreignCount += 1;
        if (!Object.prototype.hasOwnProperty.call(snapshot, key)) return false;
        if (!valuesEqual(rawState[key], snapshot[key])) return false;
    }
    return foreignCount === snapKeys.length;
}

function buildNavState(baseForeign, navMeta) {
    return {
        ...cloneValue(baseForeign),
        [NAV_STATE_KEY]: navMeta,
    };
}

function getOwnNavMeta(rawState, sid) {
    if (!isPlainRecord(rawState)) return null;
    const meta = rawState[NAV_STATE_KEY];
    if (!isPlainRecord(meta) || meta.sid !== sid) return null;
    return meta;
}

function isElementVisible(el, win = globalThis) {
    if (!el || typeof el.getClientRects !== 'function') return false;
    if (el.getClientRects().length === 0) return false;
    try {
        return win.getComputedStyle(el).visibility !== 'hidden';
    } catch {
        return true;
    }
}

export function isMobileTouchEnv(win = globalThis) {
    const innerWidth = Number(win?.innerWidth ?? 0);
    const maxTouch = Number(win?.navigator?.maxTouchPoints ?? 0);
    if (innerWidth > 0 && innerWidth <= 900) return true;
    if (maxTouch > 0) return true;
    try {
        if (win?.matchMedia?.('(pointer: coarse)')?.matches) return true;
        if (win?.matchMedia?.('(any-pointer: coarse)')?.matches) return true;
    } catch {
        /* 忽略 */
    }
    return false;
}

function canPushGuardWithoutPoisoning(win = globalThis) {
    const ua = win?.navigator?.userActivation;
    return !ua || ua.isActive !== false;
}

/**
 * 创建底层返回导航控制器实例。
 * 允许在单元测试中注入模拟的 `win` / `doc` 与宿主回调，运行时默认绑定 `window` / `document`。
 */
export function createBackNavController(deps = {}) {
    const win = deps.win ?? globalThis;
    const doc = deps.doc ?? globalThis.document;
    const isBooted = deps.isBooted ?? (() => true);
    const isTauriEnv = deps.isTauriTavern ?? (() => false);
    const isShelfOpen = deps.isShelfOpen ?? (() => false);
    const openShelf = deps.openShelf ?? (() => {});
    const handleChromeBack = deps.handleChromeBack ?? (() => false);
    const handleReaderToolsBack = deps.handleReaderToolsBack ?? (() => false);
    const handleOnboardingBack = deps.handleOnboardingBack ?? (() => false);
    const handleUpdaterModalBack = deps.handleUpdaterModalBack ?? (() => false);
    const handleNotificationCenterBack = deps.handleNotificationCenterBack ?? (() => false);
    const isImporterOpen = deps.isImporterOpen ?? (() => false);
    const closeImporter = deps.closeImporter ?? (() => {});
    const handleExtensionsManagerBack = deps.handleExtensionsManagerBack ?? (() => false);
    const handleShelfModalBack = deps.handleShelfModalBack ?? (() => false);
    const handleWorkspaceBack = deps.handleWorkspaceBack ?? (() => false);
    const closeThirdPartyNativeDrawers = deps.closeThirdPartyNativeDrawers ?? (() => false);
    const handleShelfBack = deps.handleShelfBack ?? (() => false);
    const notifyExitHint =
        deps.notifyExitHint ??
        (msg => {
            try {
                win.toastr?.info?.(msg, '', { timeOut: 1800 });
            } catch {
                /* 忽略 */
            }
        });

    const state = {
        installed: false,
        sid: '',
        initialForeignSnapshot: {},
        baseStamped: false,
        baseForeignSnapshot: {},
        baseHistoryLength: 0,
        guardArmed: false,
        guardGen: 0,
        guardHistoryLength: 0,
        origTauriBack: null,
        hasTauriBackHook: false,
        popstateHandler: null,
        interactionHandler: null,
        pendingTauriHistoryBack: false,
        pendingTauriBackTimer: 0,
        lastExitBackAt: 0,
    };

    function readHistoryState() {
        try {
            return win.history?.state ?? null;
        } catch {
            return null;
        }
    }

    function readHistoryLength() {
        try {
            return Number(win.history?.length ?? 0);
        } catch {
            return 0;
        }
    }

    function isCleanOwnEntry(rawState, role) {
        const meta = getOwnNavMeta(rawState, state.sid);
        if (!meta || meta.role !== role) return false;
        return hasSameForeignProps(rawState, state.baseForeignSnapshot);
    }

    function stampBaseEntry() {
        if (state.baseStamped) return true;
        if (typeof win.history?.replaceState !== 'function') return false;
        const current = readHistoryState();
        const foreign = snapshotForeignProps(current);
        try {
            win.history.replaceState(
                buildNavState(foreign, { sid: state.sid, role: 'base', gen: 0 }),
                '',
            );
            state.baseStamped = true;
            state.baseForeignSnapshot = foreign;
            state.baseHistoryLength = readHistoryLength();
            return true;
        } catch {
            return false;
        }
    }

    function armBackGuard() {
        if (typeof win.history?.pushState !== 'function') return false;
        if (!state.baseStamped && !stampBaseEntry()) return false;
        if (!isCleanOwnEntry(readHistoryState(), 'base')) return false;
        try {
            const nextGen = state.guardGen + 1;
            win.history.pushState(
                buildNavState(state.baseForeignSnapshot, {
                    sid: state.sid,
                    role: 'guard',
                    gen: nextGen,
                }),
                '',
            );
            state.guardGen = nextGen;
            state.guardArmed = true;
            state.guardHistoryLength = readHistoryLength();
            return true;
        } catch {
            return false;
        }
    }

    function clearPendingTauriBack() {
        if (state.pendingTauriBackTimer) {
            win.clearTimeout?.(state.pendingTauriBackTimer);
            state.pendingTauriBackTimer = 0;
        }
        state.pendingTauriHistoryBack = false;
    }

    function armPendingTauriBack() {
        clearPendingTauriBack();
        state.pendingTauriHistoryBack = true;
        if (typeof win.setTimeout === 'function') {
            state.pendingTauriBackTimer = win.setTimeout(() => {
                state.pendingTauriBackTimer = 0;
                state.pendingTauriHistoryBack = false;
            }, PENDING_TAURI_BACK_TIMEOUT_MS);
        }
    }

    function consumePendingTauriBack() {
        if (!state.pendingTauriHistoryBack) return false;
        clearPendingTauriBack();
        return true;
    }

    /**
     * 判断当前历史栈顶是否存在第三方扩展压入的外部返回守卫条目：
     * - 仅依赖通用 History API 状态不变量，不识别任何具体扩展名称或键名；
     * - 满足条件时，Android TauriTavern 返回键应优先通过 `history.back()` 交由扩展自身 `popstate` 逐层回退。
     */
    function hasForeignHistoryEntryOnTop() {
        if (typeof win.history?.back !== 'function') return false;
        const len = readHistoryLength();
        if (len <= 1) return false;

        const current = readHistoryState();
        if (state.guardArmed) {
            if (isCleanOwnEntry(current, 'guard') || isCleanOwnEntry(current, 'base')) {
                return false;
            }
            return true;
        }

        if (state.baseStamped) {
            if (isCleanOwnEntry(current, 'base') || isCleanOwnEntry(current, 'guard')) {
                return false;
            }
            if (len > state.baseHistoryLength) {
                return true;
            }
            // 浏览器历史满 50 条上限时 history.length 不再递增：若第三方扩展拷贝了我们的 base 并附加了自身字段，仍可确定为同文档压栈
            const meta = getOwnNavMeta(current, state.sid);
            if (meta?.role === 'base' && len >= HISTORY_CAP_FALLBACK) {
                return true;
            }
        }

        return false;
    }

    function queryVisibleModalDialogs() {
        if (!doc?.querySelectorAll) return [];
        let nodes = [];
        try {
            nodes = Array.from(doc.querySelectorAll('dialog[open]:modal:not([closing])'));
        } catch {
            // 兼容不支持 :modal 伪类的旧版引擎：回退匹配酒馆原生 popup 弹窗
            nodes = Array.from(doc.querySelectorAll('dialog.popup[open]:not([closing])'));
        }
        return nodes.filter(el => isElementVisible(el, win));
    }

    function queryVisibleAnyDialogs() {
        if (!doc?.querySelectorAll) return [];
        return Array.from(doc.querySelectorAll('dialog[open]:not([closing])')).filter(el =>
            isElementVisible(el, win),
        );
    }

    function closeDialogElement(dialogEl) {
        if (!dialogEl) return false;
        const closeBtn = dialogEl.querySelector?.('.popup-button-close');
        if (closeBtn && typeof closeBtn.click === 'function') {
            closeBtn.click();
            return true;
        }
        if (typeof dialogEl.close === 'function') {
            dialogEl.close();
            return true;
        }
        return false;
    }

    function hasVisibleLegacyNativeDialog() {
        if (!doc?.getElementById) return false;
        return LEGACY_NATIVE_DIALOG_IDS.some(id => isElementVisible(doc.getElementById(id), win));
    }

    function closeLegacyNativeDialog() {
        if (!doc?.getElementById) return false;
        for (const [hostId, btnId] of LEGACY_NATIVE_DIALOG_PAIRS) {
            const host = doc.getElementById(hostId);
            const btn = doc.getElementById(btnId);
            if (isElementVisible(host, win) && btn && typeof btn.click === 'function') {
                btn.click();
                return true;
            }
        }
        return false;
    }

    function hasVisibleNativeTransientMenu() {
        if (!doc?.querySelectorAll) return false;
        const closeBtns = doc.querySelectorAll('#movingDivs .floating_panel_close');
        for (const btn of closeBtns) {
            if (isElementVisible(btn, win)) return true;
        }
        const drawers = doc.querySelectorAll('.openDrawer:not(.pinnedOpen)');
        for (const d of drawers) {
            if (!d.closest?.('#st-workspace') && isElementVisible(d, win)) return true;
        }
        if (isElementVisible(doc.getElementById?.('options'), win)) return true;
        if (isElementVisible(doc.getElementById?.('extensionsMenu'), win)) return true;
        if (doc.querySelector?.('.extraMesButtons.visible')) return true;
        return Array.from(doc.querySelectorAll('.actionButtonsModal')).some(el => isElementVisible(el, win));
    }

    function closeNativeTransientFallback() {
        if (!doc) return false;
        const closeBtns = Array.from(doc.querySelectorAll?.('#movingDivs .floating_panel_close') ?? []);
        for (let i = closeBtns.length - 1; i >= 0; i -= 1) {
            if (isElementVisible(closeBtns[i], win)) {
                closeBtns[i].click();
                return true;
            }
        }
        if (doc.documentElement && typeof win.MouseEvent === 'function') {
            doc.documentElement.dispatchEvent(new win.MouseEvent('mousedown', { bubbles: true }));
            doc.documentElement.dispatchEvent(new win.MouseEvent('click', { bubbles: true }));
        }
        return true;
    }

    function handleBackNavigation({ fromTauriBridge = false, skipForeignHistory = false } = {}) {
        if (!isBooted()) return false;

        // 1. 最顶层原生模态确认框 / Top-Layer Modal <dialog> 与旧版原生确认弹窗优先关闭
        //    （严格按 :modal 区分原生模态弹窗与第三方非模态 <dialog>，避免误关社区面板或跳过其返回栈）
        const modalDialogs = queryVisibleModalDialogs();
        if (modalDialogs.length > 0) {
            const topModal = modalDialogs[modalDialogs.length - 1];
            const allDialogs = queryVisibleAnyDialogs();
            const safeForOrigTauri =
                fromTauriBridge &&
                typeof state.origTauriBack === 'function' &&
                allDialogs.length > 0 &&
                allDialogs[allDialogs.length - 1] === topModal;
            if (safeForOrigTauri) {
                return Boolean(state.origTauriBack());
            }
            return closeDialogElement(topModal);
        }
        if (hasVisibleLegacyNativeDialog()) {
            return closeLegacyNativeDialog();
        }

        // 1.5 Android TauriTavern 返回键桥协同：若当前历史栈顶由第三方扩展压入了返回守卫，
        //     通过标准 window.history.back() 将返回权交还该扩展的 popstate 逐层关闭
        if (fromTauriBridge && !skipForeignHistory && hasForeignHistoryEntryOnTop()) {
            armPendingTauriBack();
            try {
                win.history.back();
                return true;
            } catch {
                clearPendingTauriBack();
            }
        }

        // 2. 插件顶层弹窗与导航浮层（阅读笔记/划词弹窗 / 底栏菜单 / TT与社区扩展菜单 / 更新确认 / 导入中心 / 角色卡详情 / 标签与批量弹窗）
        if (handleReaderToolsBack()) {
            return true;
        }
        if (handleChromeBack()) {
            return true;
        }
        if (handleOnboardingBack()) {
            return true;
        }
        if (handleUpdaterModalBack()) {
            return true;
        }
        if (handleNotificationCenterBack()) {
            return true;
        }
        if (isImporterOpen()) {
            closeImporter();
            return true;
        }
        if (handleExtensionsManagerBack()) {
            return true;
        }
        if (handleShelfModalBack()) {
            return true;
        }

        // 3. 现代工作台（依次收起子目录抽屉 -> 世界书内层 -> 关闭工作台）
        if (handleWorkspaceBack()) {
            return true;
        }

        // 3.5 已打开的第三方顶栏原生抽屉（首页与阅读页统一支持按返回关闭）
        if (closeThirdPartyNativeDrawers()) {
            return true;
        }

        // 3.8 兜底关闭未接入 History 栈的可见非模态 <dialog open>（先于退出阅读页，避免直接退回书架）
        const remainingDialogs = queryVisibleAnyDialogs();
        if (remainingDialogs.length > 0) {
            return closeDialogElement(remainingDialogs[remainingDialogs.length - 1]);
        }

        // 4. 阅读页（聊天中）：先收起原生菜单/浮窗，再安全退回本插件书架（绝不落到酒馆原生第 0 页）
        if (!isShelfOpen()) {
            if (hasVisibleNativeTransientMenu()) {
                if (typeof state.origTauriBack === 'function') {
                    return Boolean(state.origTauriBack());
                }
                return closeNativeTransientFallback();
            }
            void openShelf();
            return true;
        }

        // 5. 书架首页：依次收起手机侧栏 -> 多选模式 -> 搜索/标签筛选
        if (handleShelfBack()) {
            return true;
        }

        // 6. 已处于干净书架首页：Android TauriTavern 采用 2 秒内双击返回退出，防止误退或落回第 0 页
        if (fromTauriBridge) {
            const now = Date.now();
            if (now - state.lastExitBackAt < EXIT_BACK_WINDOW_MS) {
                state.lastExitBackAt = 0;
                return false;
            }
            state.lastExitBackAt = now;
            notifyExitHint('再按一次返回退出应用');
            return true;
        }

        return false;
    }

    function onTrustedInteraction(event) {
        if (!state.installed || !isBooted()) return;
        if (!event?.isTrusted) return;
        if (state.guardArmed) return;
        if (!isMobileTouchEnv(win)) return;
        if (!canPushGuardWithoutPoisoning(win)) return;

        if (!state.baseStamped) {
            // 若桌面端运行中途缩窄进入移动模式，且此时已有第三方扩展在 history.state 写入了新条目，
            // 暂不在第三方条目上打 base 印记，待其回收回到初始状态后再干净布防
            if (!hasSameForeignProps(readHistoryState(), state.initialForeignSnapshot)) return;
            if (!stampBaseEntry()) return;
        }
        if (!isCleanOwnEntry(readHistoryState(), 'base')) return;

        // 用户继续在页面交互，取消先前书架首页的退出倒计时并立即在有效手势下重装守卫
        state.lastExitBackAt = 0;
        armBackGuard();
    }

    function onPopState() {
        if (!state.installed || !isBooted()) return;

        const currentState = readHistoryState();
        const fromPendingTauriBack = consumePendingTauriBack();

        // 1. 落点为本会话干净的 guard：来自第三方扩展回收栈、URL hash 返回或前进导航 -> 完全放行
        if (isCleanOwnEntry(currentState, 'guard')) {
            state.guardArmed = true;
            return;
        }

        // 2. 落点不是本会话干净的 base：来自第三方栈中间层、桌面端扩展回收或旧会话条目 -> 完全放行
        if (!isCleanOwnEntry(currentState, 'base')) {
            return;
        }

        // 3. 落点是本会话干净的 base，但本插件之前并未持有 guard（例如第三方在未布防前压栈又回收，或前进回 base）
        if (!state.guardArmed && !fromPendingTauriBack) {
            return;
        }

        state.guardArmed = false;

        // 若由 Android Tauri 返回桥探测性回退直接落回 base（说明上方是原位 replaceState 而非第三方 pushState），
        // 无缝回落到 Tauri 原生返回流，避免吞掉书架双击退出或阅读页回退
        if (fromPendingTauriBack) {
            handleBackNavigation({ fromTauriBridge: true, skipForeignHistory: true });
            return;
        }

        const consumed = handleBackNavigation({ fromTauriBridge: false });
        if (consumed) {
            if (canPushGuardWithoutPoisoning(win)) {
                armBackGuard();
            }
            return;
        }

        if (isTauriEnv()) {
            // TauriTavern 单页 WebView 无上一页 URL，条件允许时补回守卫防止右滑落空
            if (canPushGuardWithoutPoisoning(win)) {
                armBackGuard();
            }
            return;
        }

        if (isMobileTouchEnv(win)) {
            // 干净书架首页：停在 base 并提示，2 秒内再滑一次直接离开页面；若用户放弃离开并继续点击，由可信交互重装守卫
            const now = Date.now();
            if (now - state.lastExitBackAt >= EXIT_BACK_WINDOW_MS) {
                state.lastExitBackAt = now;
                notifyExitHint('再滑动一次返回离开页面');
            } else {
                state.lastExitBackAt = 0;
            }
        }
    }

    function install() {
        if (state.installed) return;
        state.installed = true;
        state.sid = createSessionId();
        state.initialForeignSnapshot = snapshotForeignProps(readHistoryState());
        state.baseStamped = false;
        state.baseForeignSnapshot = {};
        state.baseHistoryLength = 0;
        state.guardArmed = false;
        state.guardGen = 0;
        state.guardHistoryLength = 0;
        state.lastExitBackAt = 0;
        clearPendingTauriBack();

        // 1. 接管 TauriTavern 原生返回桥（Android 返回键/手势 & iOS 兼容）
        if (isTauriEnv() || typeof win.__TAURITAVERN_HANDLE_BACK__ === 'function') {
            state.origTauriBack =
                typeof win.__TAURITAVERN_HANDLE_BACK__ === 'function' ? win.__TAURITAVERN_HANDLE_BACK__ : null;
            state.hasTauriBackHook = true;
            win.__TAURITAVERN_HANDLE_BACK__ = () => handleBackNavigation({ fromTauriBridge: true });
        }

        // 2. 移动/触控环境下，启动期仅做零副作用的 replaceState 底座打标（不新增条目，不污染桌面端）；
        //    若页面已处于用户激活态则顺手布防 guard，否则等首次可信交互（捕获阶段）自动布防，彻底规避 Chrome 历史干预跳过。
        if (isMobileTouchEnv(win)) {
            stampBaseEntry();
            if (canPushGuardWithoutPoisoning(win)) {
                armBackGuard();
            }
        }

        state.interactionHandler = onTrustedInteraction;
        for (const type of INTERACTION_EVENTS) {
            win.addEventListener?.(type, state.interactionHandler, { capture: true, passive: true });
        }

        state.popstateHandler = onPopState;
        win.addEventListener?.('popstate', state.popstateHandler);
    }

    function uninstall() {
        if (!state.installed) return;
        state.installed = false;
        clearPendingTauriBack();

        if (state.hasTauriBackHook) {
            if (typeof state.origTauriBack === 'function') {
                win.__TAURITAVERN_HANDLE_BACK__ = state.origTauriBack;
            } else {
                try {
                    delete win.__TAURITAVERN_HANDLE_BACK__;
                } catch {
                    win.__TAURITAVERN_HANDLE_BACK__ = undefined;
                }
            }
            state.origTauriBack = null;
            state.hasTauriBackHook = false;
        }

        if (state.interactionHandler) {
            for (const type of INTERACTION_EVENTS) {
                win.removeEventListener?.(type, state.interactionHandler, { capture: true });
            }
            state.interactionHandler = null;
        }

        if (state.popstateHandler) {
            win.removeEventListener?.('popstate', state.popstateHandler);
            state.popstateHandler = null;
        }

        state.sid = '';
        state.initialForeignSnapshot = {};
        state.baseStamped = false;
        state.baseForeignSnapshot = {};
        state.baseHistoryLength = 0;
        state.guardArmed = false;
        state.guardGen = 0;
        state.guardHistoryLength = 0;
        state.lastExitBackAt = 0;
    }

    return {
        install,
        uninstall,
        handleBackNavigation,
        hasForeignHistoryEntryOnTop,
        getStatus: () => ({
            installed: state.installed,
            sid: state.sid,
            baseStamped: state.baseStamped,
            guardArmed: state.guardArmed,
            guardGen: state.guardGen,
            guardHistoryLength: state.guardHistoryLength,
            baseHistoryLength: state.baseHistoryLength,
            pendingTauriHistoryBack: state.pendingTauriHistoryBack,
        }),
    };
}
