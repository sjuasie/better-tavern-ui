/**
 * 按需分包懒加载与模块样式表注入中心
 *
 * 职责：
 *   1. 将 detail / timeline / workspace（含 settings）/ worldinfo / importer / fast-blur
 *      从首屏主包拆为独立 chunk，仅在首次触发时动态加载；
 *   2. 将非首屏样式表从 core.css 拆分出来，随对应模块首次打开按需插入 <head>
 *      （始终插入在皮肤变量/材质样式之前以保持级联优先级一致），并在关闭插件时统一卸载；
 *   3. 在 importer.js 尚未加载时提供轻量级全局拖拽接管壳，仅在外部文件拖入时拉起导入器；
 *   4. 通过 runtimeEpoch 防止异步加载未完成期间用户卸载插件造成残留挂载。
 */

const CORE_CSS_DIST = ['style/core.css'];
const CORE_CSS_RAW = ['style/tokens.css', 'style/chrome.css', 'style/shelf.css'];

const INTERNAL_DRAG_BODY_CLASSES = [
    'st-dragging-card',
    'st-dragging-tag',
    'st-dragging-wi-book',
    'st-dragging-wi-group',
];

const INTERNAL_DRAG_MIME_TYPES = [
    'application/x-st-char-idx',
    'application/x-st-char-avatars',
    'application/x-st-tag-ids',
    'application/x-st-wi-books',
    'application/x-st-wi-groups',
];

const INTERNAL_DROP_ZONE_SELECTOR = [
    '[data-drop-tag]',
    '[data-drop-fav]',
    '[data-drop-create-tag]',
    '[data-drop-tag-order]',
    '[data-drop-delete-chars]',
    '[data-drop-delete-tags]',
    '[data-idx]',
    '[data-drop-wi-group]',
    '[data-drop-wi-create-group]',
    '[data-drop-wi-global]',
    '[data-drop-wi-group-order]',
    '[data-drop-delete-wi]',
].join(', ');

let distRootUrl = null;
let baseBuildId = '0';
let isDistRuntime = true;
let activeStyleBust = '';
let styleEpoch = 0;
let runtimeEpoch = 0;

const injectedLinks = new Map();
const pendingCss = new Map();
const activeLazyCss = new Set();

/* ------------------------------------------------------------------ */
/* 运行期代际与样式管理                                                 */
/* ------------------------------------------------------------------ */

export function configureLazyStyles({ distRootUrl: root, buildId, isDist } = {}) {
    if (root) distRootUrl = root instanceof URL ? root : new URL(String(root));
    if (buildId !== undefined) baseBuildId = String(buildId || '0');
    if (typeof isDist === 'boolean') isDistRuntime = isDist;
    activeStyleBust = baseBuildId;
}

export function beginLazyRuntime() {
    runtimeEpoch += 1;
    return runtimeEpoch;
}

export function isLazyRuntimeActive(epoch) {
    return epoch === runtimeEpoch;
}

function loadStylesheetLink(relPath, bust, { beforeSkin = false } = {}) {
    const existing = injectedLinks.get(relPath);
    if (existing?.isConnected) return Promise.resolve();

    const myEpoch = styleEpoch;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.dataset.stModernUi = relPath;
    const base = distRootUrl || new URL('./', String(import.meta.url));
    link.href = `${new URL(relPath, base).href}?b=${encodeURIComponent(bust || activeStyleBust || baseBuildId)}`;

    const done = new Promise(resolve => {
        link.onload = () => {
            if (myEpoch !== styleEpoch) {
                link.remove();
            }
            resolve();
        };
        link.onerror = () => {
            console.warn('[BetterTavern UI] 样式加载失败:', relPath);
            if (myEpoch !== styleEpoch) {
                link.remove();
            }
            resolve();
        };
    });

    if (beforeSkin) {
        const skinAnchor = document.head.querySelector('#st-modern-skin-vars, link[data-st-modern-skin-css]');
        if (skinAnchor) {
            document.head.insertBefore(link, skinAnchor);
        } else {
            document.head.appendChild(link);
        }
    } else {
        document.head.appendChild(link);
    }

    injectedLinks.set(relPath, link);
    return done;
}

export async function injectCoreStyles({ forceBust = false, bust = '' } = {}) {
    const nextBust = bust || (forceBust ? `${baseBuildId}+${Date.now().toString(36)}` : baseBuildId);
    activeStyleBust = nextBust;
    const files = isDistRuntime ? CORE_CSS_DIST : CORE_CSS_RAW;
    await Promise.all(files.map(file => loadStylesheetLink(file, nextBust)));
}

export function ensureStyleLoaded(relPath) {
    activeLazyCss.add(relPath);
    const cached = pendingCss.get(relPath);
    if (cached) return cached;

    const promise = loadStylesheetLink(relPath, activeStyleBust || baseBuildId, { beforeSkin: true });
    pendingCss.set(relPath, promise);
    return promise;
}

export function removeAllStyles({ resetLazyCss = true } = {}) {
    styleEpoch += 1;
    for (const link of injectedLinks.values()) {
        link.remove();
    }
    injectedLinks.clear();
    pendingCss.clear();
    if (resetLazyCss) activeLazyCss.clear();
}

export async function reloadCoreAndActiveStyles() {
    const lazyToReload = [...activeLazyCss];
    removeAllStyles({ resetLazyCss: false });
    const freshBust = `${baseBuildId}+${Date.now().toString(36)}`;
    activeStyleBust = freshBust;
    await Promise.all([
        injectCoreStyles({ bust: freshBust }),
        ...lazyToReload.map(file => loadStylesheetLink(file, freshBust, { beforeSkin: true })),
    ]);
}

/* ------------------------------------------------------------------ */
/* Fast Blur 懒加载                                                     */
/* ------------------------------------------------------------------ */

let fastBlurMod = null;
let fastBlurPromise = null;

export function normalizeFastBlurRadius(raw) {
    const n = Math.round(Number(raw));
    if (!Number.isFinite(n)) return 10;
    return Math.min(28, Math.max(2, n));
}

function loadFastBlurMod() {
    if (fastBlurMod) return Promise.resolve(fastBlurMod);
    if (!fastBlurPromise) {
        fastBlurPromise = import('../themes/fast-blur.js')
            .then(mod => {
                fastBlurMod = mod;
                return mod;
            })
            .catch(err => {
                fastBlurPromise = null;
                console.error('[BetterTavern UI] 加载快速模糊模块失败:', err);
                return null;
            });
    }
    return fastBlurPromise;
}

export function syncFastBlurLazy({ enabled, radius } = {}) {
    if (!enabled) {
        fastBlurMod?.syncFastBlur?.({ enabled: false, radius });
        return Promise.resolve();
    }
    const epoch = runtimeEpoch;
    return loadFastBlurMod().then(mod => {
        if (!mod || epoch !== runtimeEpoch) return;
        mod.syncFastBlur({ enabled: true, radius });
    });
}

export function refreshFastBlurLazy(opts) {
    fastBlurMod?.refreshFastBlur?.(opts);
}

export function unmountFastBlurLazy() {
    fastBlurMod?.unmountFastBlur?.();
}

export function isFastBlurEnabledLazy() {
    return Boolean(fastBlurMod?.isFastBlurEnabled?.());
}

export function getFastBlurRadiusLazy(fallbackRadius = 10) {
    if (fastBlurMod) return fastBlurMod.getFastBlurRadius();
    return normalizeFastBlurRadius(fallbackRadius);
}

export function getBlurredWallpaperUrlLazy() {
    return fastBlurMod?.getBlurredWallpaperUrl?.() ?? '';
}

export async function blurImageLazy(source, opts = {}) {
    const mod = await loadFastBlurMod();
    if (!mod) throw new Error('快速模糊模块加载失败');
    return mod.blurImage(source, opts);
}

/* ------------------------------------------------------------------ */
/* 批量导入器懒加载 + 首屏轻量外部文件拖拽外壳                           */
/* ------------------------------------------------------------------ */

let importerMod = null;
let importerPromise = null;
let importerMounted = false;
let importerMountOpts = null;
let earlyDragBound = false;
let earlyDragDepth = 0;

function isInternalCardDrag(event) {
    if (INTERNAL_DRAG_BODY_CLASSES.some(cls => document.body.classList.contains(cls))) return true;
    const types = event.dataTransfer?.types;
    if (!types) return false;
    const list = [...types];
    return INTERNAL_DRAG_MIME_TYPES.some(mime => list.includes(mime));
}

function hasDraggedFiles(event) {
    if (isInternalCardDrag(event)) return false;
    const types = event.dataTransfer?.types;
    if (!types) return false;
    const list = [...types];
    if (!list.includes('Files')) return false;
    const items = event.dataTransfer?.items;
    if (items && items.length > 0 && ![...items].some(it => it.kind === 'file')) {
        return false;
    }
    return true;
}

function onEarlyDragEnter(event) {
    if (isInternalCardDrag(event) || !hasDraggedFiles(event)) return;
    event.preventDefault();
    earlyDragDepth += 1;
    void ensureImporterMounted().then(mod => {
        if (mod && earlyDragDepth > 0) {
            mod.syncEarlyDragDepth?.(earlyDragDepth);
        }
    });
}

function onEarlyDragOver(event) {
    if (isInternalCardDrag(event) || !hasDraggedFiles(event)) return;
    event.preventDefault();
    if (event.dataTransfer) event.dataTransfer.dropEffect = 'copy';
}

function onEarlyDragLeave(event) {
    if (isInternalCardDrag(event) || !hasDraggedFiles(event)) return;
    earlyDragDepth = Math.max(0, earlyDragDepth - 1);
}

function onEarlyDrop(event) {
    if (isInternalCardDrag(event)) {
        const inInternalDropZone = event.target?.closest?.(INTERNAL_DROP_ZONE_SELECTOR);
        if (!inInternalDropZone) {
            event.preventDefault();
            event.stopPropagation();
            for (const cls of INTERNAL_DRAG_BODY_CLASSES) {
                document.body.classList.remove(cls);
            }
        }
        return;
    }
    if (!hasDraggedFiles(event)) return;
    event.preventDefault();
    event.stopPropagation();
    const droppedFiles = event.dataTransfer?.files ? [...event.dataTransfer.files] : [];
    earlyDragDepth = 0;
    if (droppedFiles.length > 0) {
        void ensureImporterMounted().then(mod => mod?.importDroppedFiles?.(droppedFiles));
    }
}

function installEarlyDragShell() {
    if (earlyDragBound) return;
    earlyDragBound = true;
    earlyDragDepth = 0;
    window.addEventListener('dragenter', onEarlyDragEnter, true);
    window.addEventListener('dragover', onEarlyDragOver, true);
    window.addEventListener('dragleave', onEarlyDragLeave, true);
    window.addEventListener('drop', onEarlyDrop, true);
}

function uninstallEarlyDragShell() {
    if (!earlyDragBound) return;
    earlyDragBound = false;
    earlyDragDepth = 0;
    window.removeEventListener('dragenter', onEarlyDragEnter, true);
    window.removeEventListener('dragover', onEarlyDragOver, true);
    window.removeEventListener('dragleave', onEarlyDragLeave, true);
    window.removeEventListener('drop', onEarlyDrop, true);
}

function loadImporterMod() {
    if (importerMod) return Promise.resolve(importerMod);
    if (!importerPromise) {
        importerPromise = import('./importer.js')
            .then(mod => {
                importerMod = mod;
                return mod;
            })
            .catch(err => {
                importerPromise = null;
                console.error('[BetterTavern UI] 加载导入模块失败:', err);
                return null;
            });
    }
    return importerPromise;
}

async function ensureImporterMounted() {
    const epoch = runtimeEpoch;
    const [, mod] = await Promise.all([ensureStyleLoaded('style/importer.css'), loadImporterMod()]);
    if (!mod || epoch !== runtimeEpoch) return null;
    if (!importerMounted) {
        uninstallEarlyDragShell();
        mod.mountImporter(importerMountOpts ?? {});
        importerMounted = true;
    }
    return mod;
}

export function mountImporterLazy(opts = {}) {
    importerMountOpts = opts;
    if (!importerMounted) {
        installEarlyDragShell();
    }
}

export async function openImporterLazy(opts) {
    const mod = await ensureImporterMounted();
    mod?.openImporter(opts);
}

export function closeImporterLazy() {
    if (importerMounted) importerMod?.closeImporter?.();
}

export function isImporterOpenLazy() {
    return Boolean(importerMounted && importerMod?.isImporterOpen?.());
}

export function unmountImporterLazy() {
    uninstallEarlyDragShell();
    if (importerMounted) {
        importerMod?.unmountImporter?.();
        importerMounted = false;
    }
    importerMountOpts = null;
}

/* ------------------------------------------------------------------ */
/* 角色详情弹窗懒加载                                                   */
/* ------------------------------------------------------------------ */

let detailMod = null;
let detailPromise = null;
let detailMounted = false;
let detailMountOpts = null;

function loadDetailMod() {
    if (detailMod) return Promise.resolve(detailMod);
    if (!detailPromise) {
        detailPromise = import('../shelf/detail.js')
            .then(mod => {
                detailMod = mod;
                return mod;
            })
            .catch(err => {
                detailPromise = null;
                console.error('[BetterTavern UI] 加载角色详情模块失败:', err);
                return null;
            });
    }
    return detailPromise;
}

async function ensureDetailMounted() {
    const epoch = runtimeEpoch;
    const [, mod] = await Promise.all([ensureStyleLoaded('style/detail.css'), loadDetailMod()]);
    if (!mod || epoch !== runtimeEpoch) return null;
    if (!detailMounted) {
        mod.mount(detailMountOpts ?? {});
        detailMounted = true;
    }
    return mod;
}

export function configureDetailLazy(opts = {}) {
    detailMountOpts = opts;
}

export async function openDetailLazy(idx, opts) {
    const mod = await ensureDetailMounted();
    mod?.open(idx, opts);
}

export async function openCurrentDetailLazy(opts) {
    const mod = await ensureDetailMounted();
    mod?.openCurrent(opts);
}

export function closeDetailLazy() {
    if (detailMounted) detailMod?.close?.();
}

export function handleDetailBackLazy() {
    if (!detailMounted || !detailMod) return false;
    if (typeof detailMod.handleBack === 'function') return Boolean(detailMod.handleBack());
    if (detailMod.isOpen?.()) {
        detailMod.close?.();
        return true;
    }
    return false;
}

export function isDetailOpenLazy() {
    return Boolean(detailMounted && detailMod?.isOpen?.());
}

export function unmountDetailLazy() {
    if (detailMounted) {
        detailMod?.unmount?.();
        detailMounted = false;
    }
    detailMountOpts = null;
}

/* ------------------------------------------------------------------ */
/* 聊天时间线弹窗懒加载                                                 */
/* ------------------------------------------------------------------ */

let timelineMod = null;
let timelinePromise = null;
let timelineMounted = false;
let timelineMountOpts = null;

function loadTimelineMod() {
    if (timelineMod) return Promise.resolve(timelineMod);
    if (!timelinePromise) {
        timelinePromise = import('../shelf/timeline.js')
            .then(mod => {
                timelineMod = mod;
                return mod;
            })
            .catch(err => {
                timelinePromise = null;
                console.error('[BetterTavern UI] 加载时间线模块失败:', err);
                return null;
            });
    }
    return timelinePromise;
}

async function ensureTimelineMounted() {
    const epoch = runtimeEpoch;
    const [, mod] = await Promise.all([ensureStyleLoaded('style/timeline.css'), loadTimelineMod()]);
    if (!mod || epoch !== runtimeEpoch) return null;
    if (!timelineMounted) {
        mod.mount(timelineMountOpts ?? {});
        timelineMounted = true;
    }
    return mod;
}

export function configureTimelineLazy(opts = {}) {
    timelineMountOpts = opts;
}

export async function openTimelineLazy(idx) {
    const mod = await ensureTimelineMounted();
    mod?.open(idx);
}

export function handleTimelineBackLazy() {
    return Boolean(timelineMounted && timelineMod?.handleBack?.());
}

export function unmountTimelineLazy() {
    if (timelineMounted) {
        timelineMod?.unmount?.();
        timelineMounted = false;
    }
    timelineMountOpts = null;
}

/* ------------------------------------------------------------------ */
/* 设置工作台懒加载                                                     */
/* ------------------------------------------------------------------ */

let workspaceMod = null;
let workspacePromise = null;
let workspaceMounted = false;
let workspaceMountOpts = null;

function loadWorkspaceMod() {
    if (workspaceMod) return Promise.resolve(workspaceMod);
    if (!workspacePromise) {
        workspacePromise = import('./workspace.js')
            .then(mod => {
                workspaceMod = mod;
                return mod;
            })
            .catch(err => {
                workspacePromise = null;
                console.error('[BetterTavern UI] 加载设置工作台模块失败:', err);
                return null;
            });
    }
    return workspacePromise;
}

export async function ensureWorkspaceMounted() {
    const epoch = runtimeEpoch;
    const [, mod] = await Promise.all([ensureStyleLoaded('style/workspace.css'), loadWorkspaceMod()]);
    if (!mod || epoch !== runtimeEpoch) return null;
    if (!workspaceMounted) {
        mod.mountWorkspace(workspaceMountOpts ?? {});
        workspaceMounted = true;
    }
    return mod;
}

export function configureWorkspaceLazy(opts = {}) {
    workspaceMountOpts = opts;
}

export function getLoadedWorkspaceMod() {
    return workspaceMounted ? workspaceMod : null;
}

export async function openWorkspaceLazy(moduleId, opts) {
    const mod = await ensureWorkspaceMounted();
    mod?.openWorkspace(moduleId, opts);
}

export function closeWorkspaceLazy() {
    if (workspaceMounted) workspaceMod?.closeWorkspace?.();
}

export function handleWorkspaceBackLazy() {
    return Boolean(workspaceMounted && workspaceMod?.handleWorkspaceBack?.());
}

export function isWorkspaceOpenLazy() {
    return Boolean(workspaceMounted && workspaceMod?.isWorkspaceOpen?.());
}

export function getActiveWorkspaceModuleLazy() {
    return workspaceMounted ? workspaceMod?.getActiveWorkspaceModule?.() ?? null : null;
}

export function unmountWorkspaceLazy() {
    if (workspaceMounted) {
        workspaceMod?.unmountWorkspace?.();
        workspaceMounted = false;
    }
    workspaceMountOpts = null;
}

/* ------------------------------------------------------------------ */
/* 世界书工作室懒加载                                                   */
/* ------------------------------------------------------------------ */

let worldInfoMod = null;
let worldInfoPromise = null;

function loadWorldInfoMod() {
    if (worldInfoMod) return Promise.resolve(worldInfoMod);
    if (!worldInfoPromise) {
        worldInfoPromise = import('./worldinfo.js')
            .then(mod => {
                worldInfoMod = mod;
                return mod;
            })
            .catch(err => {
                worldInfoPromise = null;
                console.error('[BetterTavern UI] 加载世界书模块失败:', err);
                return null;
            });
    }
    return worldInfoPromise;
}

export async function mountWorldInfoLazy(host, opts = {}) {
    const epoch = runtimeEpoch;
    const [, mod] = await Promise.all([ensureStyleLoaded('style/worldinfo.css'), loadWorldInfoMod()]);
    if (!mod || epoch !== runtimeEpoch || !host?.isConnected) return;
    if (getActiveWorkspaceModuleLazy() !== 'worldinfo') return;
    await mod.mountWorldInfoView(host, opts);
}

export function unmountWorldInfoLazy() {
    worldInfoMod?.unmountWorldInfoView?.();
}

export function refreshWorldInfoIfLoaded() {
    return worldInfoMod ? worldInfoMod.refreshWorldInfoView?.() : undefined;
}

export function handleExternalWorldInfoUpdatedIfLoaded(bookName, data) {
    worldInfoMod?.handleExternalWorldInfoUpdated?.(bookName, data);
}

export function handleWorldInfoBackIfLoaded() {
    return Boolean(worldInfoMod?.handleWorldInfoBack?.());
}

export async function syncNativeWorldInfoSelectUILazy() {
    const mod = await loadWorldInfoMod();
    return mod?.syncNativeWorldInfoSelectUI?.();
}

export async function deleteWorldBooksSilentlyLazy(bookNames, opts) {
    const mod = await loadWorldInfoMod();
    if (!mod) throw new Error('世界书模块加载失败');
    return mod.deleteWorldBooksSilently(bookNames, opts);
}

/* ------------------------------------------------------------------ */
/* 第三方扩展管理弹窗懒加载                                             */
/* ------------------------------------------------------------------ */

let extManagerMod = null;
let extManagerPromise = null;

function loadExtManagerMod() {
    if (extManagerMod) return Promise.resolve(extManagerMod);
    if (!extManagerPromise) {
        extManagerPromise = import('./extensions-manager.js')
            .then(mod => {
                extManagerMod = mod;
                return mod;
            })
            .catch(err => {
                extManagerPromise = null;
                console.error('[BetterTavern UI] 加载第三方扩展管理模块失败:', err);
                return null;
            });
    }
    return extManagerPromise;
}

export async function openExtensionsManagerLazy(opts = {}) {
    const epoch = runtimeEpoch;
    const [, mod] = await Promise.all([ensureStyleLoaded('style/extensions-manager.css'), loadExtManagerMod()]);
    if (!mod || epoch !== runtimeEpoch) return;
    await mod.openExtensionsManager(opts);
}

export function closeExtensionsManagerLazy() {
    extManagerMod?.closeExtensionsManager?.();
}

export function handleExtensionsManagerBackLazy() {
    return Boolean(extManagerMod?.handleExtensionsManagerBack?.());
}

export function unmountExtensionsManagerLazy() {
    extManagerMod?.unmountExtensionsManager?.();
}

/* ------------------------------------------------------------------ */
/* 阅读页划词工具与笔记抽屉懒加载                                     */
/* ------------------------------------------------------------------ */

let readerToolsMod = null;
let readerToolsPromise = null;
let readerToolsMounted = false;

let onboardingMod = null;
let onboardingPromise = null;

function loadOnboardingMod() {
    if (onboardingMod) return Promise.resolve(onboardingMod);
    if (!onboardingPromise) {
        onboardingPromise = import('./onboarding.js')
            .then(mod => {
                onboardingMod = mod;
                return mod;
            })
            .catch(err => {
                onboardingPromise = null;
                console.error('[BetterTavern UI] 加载首次引导模块失败:', err);
                return null;
            });
    }
    return onboardingPromise;
}

export async function openOnboardingLazy(opts = {}) {
    const epoch = runtimeEpoch;
    const [, mod] = await Promise.all([ensureStyleLoaded('style/workspace.css'), loadOnboardingMod()]);
    if (!mod || epoch !== runtimeEpoch) return;
    mod.openOnboardingModal(opts);
}

export function handleOnboardingBackLazy() {
    return Boolean(onboardingMod?.handleOnboardingBack?.());
}

export function unmountOnboardingLazy() {
    onboardingMod?.closeOnboardingModal?.();
}

function loadReaderToolsMod() {
    if (readerToolsMod) return Promise.resolve(readerToolsMod);
    if (!readerToolsPromise) {
        readerToolsPromise = import('./reader-tools.js')
            .then(mod => {
                readerToolsMod = mod;
                return mod;
            })
            .catch(err => {
                readerToolsPromise = null;
                console.error('[BetterTavern UI] 加载阅读划词模块失败:', err);
                return null;
            });
    }
    return readerToolsPromise;
}

export async function mountReaderToolsLazy() {
    const epoch = runtimeEpoch;
    const [, mod] = await Promise.all([ensureStyleLoaded('style/reader-tools.css'), loadReaderToolsMod()]);
    if (!mod || epoch !== runtimeEpoch) return null;
    if (!readerToolsMounted) {
        mod.mountReaderTools();
        readerToolsMounted = true;
    }
    return mod;
}

export async function openReaderDrawerLazy(tab = 'notes', opts = {}) {
    const mod = await mountReaderToolsLazy();
    mod?.openReaderDrawer?.(tab, opts);
}

export function handleReaderToolsBackLazy() {
    return Boolean(readerToolsMounted && readerToolsMod?.handleReaderToolsBack?.());
}

export function notifyReaderMarksChangedLazy() {
    if (readerToolsMounted) readerToolsMod?.notifyReaderMarksChanged?.();
}

export function unmountReaderToolsLazy() {
    if (readerToolsMounted) {
        readerToolsMod?.unmountReaderTools?.();
        readerToolsMounted = false;
    }
}

/* ------------------------------------------------------------------ */
/* 首屏稳定后的低优先级空闲预取（仅预暖 detail / workspace JS 模块）     */
/* ------------------------------------------------------------------ */

let prefetchTimerId = 0;
let prefetchIdleId = 0;

export function cancelIdlePrefetch() {
    if (prefetchTimerId) {
        clearTimeout(prefetchTimerId);
        prefetchTimerId = 0;
    }
    if (prefetchIdleId && typeof cancelIdleCallback === 'function') {
        cancelIdleCallback(prefetchIdleId);
        prefetchIdleId = 0;
    }
}

export function scheduleIdlePrefetch() {
    if (navigator.connection?.saveData) return;
    cancelIdlePrefetch();
    const epoch = runtimeEpoch;
    const run = () => {
        prefetchIdleId = 0;
        prefetchTimerId = 0;
        if (epoch !== runtimeEpoch) return;
        void loadDetailMod();
        void loadWorkspaceMod();
    };
    prefetchTimerId = window.setTimeout(() => {
        prefetchTimerId = 0;
        if (epoch !== runtimeEpoch) return;
        if (typeof requestIdleCallback === 'function') {
            prefetchIdleId = requestIdleCallback(run, { timeout: 3000 });
        } else {
            run();
        }
    }, 1800);
}

export function endLazyRuntime() {
    runtimeEpoch += 1;
    cancelIdlePrefetch();
    unmountImporterLazy();
    unmountExtensionsManagerLazy();
    unmountDetailLazy();
    unmountTimelineLazy();
    unmountWorkspaceLazy();
    unmountWorldInfoLazy();
    unmountReaderToolsLazy();
    unmountOnboardingLazy();
    unmountFastBlurLazy();
}
