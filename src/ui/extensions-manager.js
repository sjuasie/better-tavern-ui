/**
 * 第三方扩展管理面板（#st-ext-manager）
 *
 * 按需懒加载，完整对齐并现代化升级酒馆原生「管理扩展 / 安装扩展」功能：
 *   - 列表展示已安装的第三方扩展（启用状态、版本、分支、提交号、来源范围、作者、可更新标识）
 *   - 搜索、按状态筛选（全部 / 已启用 / 已禁用 / 有更新）、按名称或加载顺序排序
 *   - 单项启用禁用、单独检查更新、单项更新、更新全部、仅更新已启用
 *   - 安装新扩展（Git 地址 + 可选分支 + 为所有用户安装 / 仅为我安装）
 *   - 切换 Git 分支、移动安装范围（本地 ↔ 全局）、清除扩展数据、删除扩展（可选同步清除数据）
 *   - 打开 GitHub / 仓库主页、打开本地目录（TauriTavern 桌面直达资源管理器，浏览器端复制目录路径）
 *   - 同步「更新时通知」开关（与酒馆原生 extension_settings.notifyUpdates 实时双向一致）
 */

import { esc, getCtx, isTauriTavern } from '../shelf/util.js';
import { syncModalOpenClass } from '../themes/palette.js';

const MODAL_ID = 'st-ext-manager';
const SORT_STORAGE_KEY = 'extensions_sortByName';
const VERSION_CONCURRENCY = 5;
const HOOK_TIMEOUT_MS = 5000;

let modalEl = null;
let isOpen = false;
let items = [];
let searchQuery = '';
let filterMode = 'all'; // all | enabled | disabled | updatable
let sortByName = false;
let needsReload = false;
let checkingCount = 0;
let checkedTotal = 0;
let checkTotal = 0;
let batchUpdating = false;
let batchProgress = '';
let versionAbortCtrl = null;
let activeSub = null; // null | { kind: 'install' | 'branch' | 'confirm', ... }
let runtimePathsPromise = null;
let cachedRuntimeDataRoot = '';
let extModCache = null;

function log(...args) {
    console.log('%c[BetterTavern UI / Extensions]', 'color:#4f8cff', ...args);
}

/* ------------------------------------------------------------------ */
/* 宿主模块与环境辅助                                                   */
/* ------------------------------------------------------------------ */

async function loadHostExtensionsMod() {
    if (extModCache) return extModCache;
    try {
        extModCache = await import('/scripts/extensions.js');
    } catch (err) {
        log('加载酒馆扩展模块失败:', err);
        extModCache = null;
    }
    return extModCache;
}

async function saveHostSettings() {
    try {
        const scriptMod = await import('/script.js');
        if (typeof scriptMod?.saveSettings === 'function') {
            await scriptMod.saveSettings();
            return;
        }
    } catch {
        /* 忽略 */
    }
    try {
        const ctx = getCtx();
        if (typeof ctx?.saveSettingsDebounced === 'function') {
            ctx.saveSettingsDebounced();
        }
    } catch {
        /* 忽略 */
    }
}

function getRequestHeaders() {
    const ctx = getCtx();
    if (typeof ctx?.getRequestHeaders === 'function') {
        return ctx.getRequestHeaders();
    }
    return { 'Content-Type': 'application/json' };
}

function isUserAdmin() {
    const ctx = getCtx();
    if (ctx?.currentUser && typeof ctx.currentUser.admin === 'boolean') {
        return ctx.currentUser.admin;
    }
    return true;
}

function getCurrentUserHandle() {
    const ctx = getCtx();
    const handle = String(ctx?.currentUser?.handle ?? '').trim();
    return handle || 'default-user';
}

function getTauriInvoke() {
    const fn = globalThis.window?.__TAURI__?.core?.invoke;
    return typeof fn === 'function' ? fn : null;
}

async function resolveTauriDataRoot() {
    if (cachedRuntimeDataRoot) return cachedRuntimeDataRoot;
    if (!isTauriTavern()) return '';
    const invoke = getTauriInvoke();
    if (!invoke) return '';
    if (!runtimePathsPromise) {
        runtimePathsPromise = invoke('get_runtime_paths')
            .then(res => {
                const root = String(res?.data_root ?? res?.dataRoot ?? '').trim();
                cachedRuntimeDataRoot = root;
                return root;
            })
            .catch(() => '');
    }
    return runtimePathsPromise;
}

function joinFsPath(base, segments) {
    const sep = base.includes('\\') ? '\\' : '/';
    const cleanedBase = base.replace(/[\\/]+$/, '');
    const cleanedSegs = segments.map(s => String(s || '').replace(/^[\\/]+|[\\/]+$/g, '')).filter(Boolean);
    return [cleanedBase, ...cleanedSegs].join(sep);
}

async function resolveExtensionDirPath(item) {
    if (item.extensionPath) return item.extensionPath;
    const dataRoot = await resolveTauriDataRoot();
    if (dataRoot) {
        if (item.type === 'global') {
            return joinFsPath(dataRoot, ['extensions', 'third-party', item.folderName]);
        }
        return joinFsPath(dataRoot, ['default-user', 'extensions', item.folderName]);
    }
    if (item.type === 'global') {
        return `public/scripts/extensions/third-party/${item.folderName}`;
    }
    return `data/${getCurrentUserHandle()}/extensions/${item.folderName}`;
}

async function copyText(text) {
    try {
        if (navigator.clipboard?.writeText) {
            await navigator.clipboard.writeText(text);
            return true;
        }
    } catch {
        /* 尝试降级方案 */
    }
    try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        ta.style.pointerEvents = 'none';
        document.body.appendChild(ta);
        ta.select();
        const ok = document.execCommand('copy');
        ta.remove();
        return ok;
    } catch {
        return false;
    }
}

async function openExternalUrl(url) {
    const safe = normalizeWebUrl(url);
    if (!safe) return;
    const invoke = isTauriTavern() ? getTauriInvoke() : null;
    if (invoke) {
        try {
            await invoke('plugin:opener|open_url', { url: safe });
            return;
        } catch {
            /* 回退至浏览器新标签打开 */
        }
    }
    window.open(safe, '_blank', 'noopener,noreferrer');
}

async function openLocalDirectory(item) {
    const dirPath = await resolveExtensionDirPath(item);
    const invoke = isTauriTavern() ? getTauriInvoke() : null;
    if (invoke && cachedRuntimeDataRoot) {
        try {
            await invoke('plugin:opener|open_path', { path: dirPath });
            return;
        } catch {
            /* open_path 受权限范围限制时尝试在资源管理器中定位文件夹 */
        }
        try {
            await invoke('plugin:opener|reveal_item_in_dir', { paths: [dirPath] });
            return;
        } catch {
            /* 移动端或无桌面文件管理器时复制路径 */
        }
    }
    const copied = await copyText(dirPath);
    if (copied) {
        globalThis.toastr?.info?.(dirPath, '已复制目录路径');
    } else {
        globalThis.toastr?.info?.(dirPath, '扩展目录路径');
    }
}

function normalizeWebUrl(raw) {
    const text = String(raw || '').trim();
    if (!text) return '';

    // git@github.com:user/repo.git -> https://github.com/user/repo
    const sshMatch = text.match(/^git@([^:]+):(.+?)(?:\.git)?$/i);
    if (sshMatch) {
        return `https://${sshMatch[1]}/${sshMatch[2].replace(/^\/+/, '')}`;
    }

    // ssh://git@host/user/repo.git -> https://host/user/repo
    const sshProtoMatch = text.match(/^ssh:\/\/(?:[^@]+@)?([^/]+)\/(.+?)(?:\.git)?$/i);
    if (sshProtoMatch) {
        return `https://${sshProtoMatch[1]}/${sshProtoMatch[2].replace(/^\/+/, '')}`;
    }

    try {
        const parsed = new URL(text);
        if (!['http:', 'https:'].includes(parsed.protocol)) return '';
        if (parsed.pathname.endsWith('.git')) {
            parsed.pathname = parsed.pathname.slice(0, -4);
        }
        return parsed.href;
    } catch {
        return '';
    }
}

function isGithubUrl(url) {
    try {
        const host = new URL(url).hostname.toLowerCase();
        return host === 'github.com' || host.endsWith('.github.com');
    } catch {
        return false;
    }
}

function extractAuthorFromUrl(url, extMod) {
    if (!url) return '';
    try {
        const fromHost = extMod?.getAuthorFromUrl?.(url);
        if (fromHost?.name) return String(fromHost.name);
    } catch {
        /* 忽略 */
    }
    try {
        const parsed = new URL(url);
        const segs = parsed.pathname.split('/').filter(Boolean);
        if (segs.length >= 2) return segs[0];
    } catch {
        /* 忽略 */
    }
    return '';
}

function isSelfExtension(item) {
    const folder = String(item?.folderName || '').toLowerCase();
    return folder === 'better-tavern-ui';
}

function readSortPref() {
    try {
        return localStorage.getItem(SORT_STORAGE_KEY) === 'true';
    } catch {
        return false;
    }
}

function writeSortPref(val) {
    try {
        localStorage.setItem(SORT_STORAGE_KEY, val ? 'true' : 'false');
    } catch {
        /* 忽略 */
    }
}

function getNotifyUpdates() {
    const cb = document.getElementById('extensions_notify_updates');
    if (cb instanceof HTMLInputElement) return cb.checked;
    return Boolean(extModCache?.extension_settings?.notifyUpdates);
}

async function setNotifyUpdates(checked) {
    const next = Boolean(checked);
    const cb = document.getElementById('extensions_notify_updates');
    if (cb instanceof HTMLInputElement) {
        cb.checked = next;
        cb.dispatchEvent(new Event('input', { bubbles: true }));
        return;
    }
    const extMod = await loadHostExtensionsMod();
    if (extMod?.extension_settings) {
        extMod.extension_settings.notifyUpdates = next;
        await saveHostSettings();
    }
}

async function runExtensionHook(item, hookName) {
    const hookFn = item?.manifest?.hooks?.[hookName];
    const jsEntry = item?.manifest?.js;
    if (typeof hookFn !== 'string' || !hookFn || typeof jsEntry !== 'string' || !jsEntry) return;
    const url = `/scripts/extensions/${item.fullName}/${jsEntry}`;
    try {
        const mod = await import(/* @vite-ignore */ url);
        if (typeof mod?.[hookFn] !== 'function') return;
        const result = mod[hookFn]();
        await Promise.race([
            result instanceof Promise ? result : Promise.resolve(result),
            new Promise(resolve => window.setTimeout(resolve, HOOK_TIMEOUT_MS)),
        ]);
    } catch (err) {
        log(`执行扩展钩子 ${hookName} 失败 (${item.fullName}):`, err);
    }
}

/* ------------------------------------------------------------------ */
/* 数据加载与并发版本检测                                               */
/* ------------------------------------------------------------------ */

async function fetchManifestDirect(fullName) {
    try {
        const res = await fetch(`/scripts/extensions/${fullName}/manifest.json`, { cache: 'no-store' });
        if (!res.ok) return null;
        const data = await res.json();
        return data && typeof data === 'object' ? data : null;
    } catch {
        return null;
    }
}

async function loadInstalledExtensions() {
    const extMod = await loadHostExtensionsMod();
    const disabledList = Array.isArray(extMod?.extension_settings?.disabledExtensions)
        ? extMod.extension_settings.disabledExtensions
        : [];
    const disabledSet = new Set(disabledList);

    let discovered = [];
    try {
        const res = await fetch('/api/extensions/discover', { cache: 'no-store' });
        if (res.ok) {
            const json = await res.json();
            if (Array.isArray(json)) discovered = json;
        }
    } catch {
        /* 使用内存列表 */
    }

    if (discovered.length === 0 && Array.isArray(extMod?.extensionNames)) {
        const typesMap = extMod?.extensionTypes || {};
        discovered = extMod.extensionNames.map(name => ({
            name,
            type: String(typesMap[name] || (name.startsWith('third-party') ? 'local' : 'system')),
        }));
    }

    const thirdParty = discovered.filter(
        entry =>
            entry &&
            typeof entry.name === 'string' &&
            (entry.name.startsWith('third-party') || entry.type === 'local' || entry.type === 'global'),
    );

    const prevMap = new Map(items.map(it => [it.fullName, it]));

    const nextItems = await Promise.all(
        thirdParty.map(async entry => {
            const fullName = entry.name;
            const externalId = fullName.replace(/^third-party/, '');
            const folderName = fullName.replace(/^third-party[\\/]+/, '');
            const type = entry.type === 'global' ? 'global' : 'local';

            let manifest = extMod?.getExtensionManifest?.(fullName) || null;
            if (!manifest) {
                manifest = await fetchManifestDirect(fullName);
            }
            const safeManifest = manifest && typeof manifest === 'object' ? manifest : {};
            const prev = prevMap.get(fullName);

            const homePage = normalizeWebUrl(safeManifest.homePage || '');
            const remoteUrl = prev?.remoteUrl || '';
            const repoUrl = normalizeWebUrl(remoteUrl) || homePage;
            const parsedOrder = Number.parseInt(safeManifest.loading_order, 10);

            return {
                fullName,
                externalId,
                folderName,
                type,
                manifest: safeManifest,
                displayName: String(safeManifest.display_name || folderName).trim() || folderName,
                version: String(safeManifest.version || '').trim(),
                author: String(safeManifest.author || '').trim(),
                homePage,
                loadingOrder: Number.isFinite(parsedOrder) ? parsedOrder : 999,
                autoUpdate: Boolean(safeManifest.auto_update),
                hasCleanHook: typeof safeManifest?.hooks?.clean === 'string' && safeManifest.hooks.clean.length > 0,
                disabled: disabledSet.has(fullName),
                busy: false,
                updating: false,
                versionStatus: prev?.versionStatus === 'done' ? 'done' : 'pending',
                isGitRepo: prev?.isGitRepo ?? false,
                branch: prev?.branch || '',
                commit: prev?.commit || '',
                isUpToDate: prev?.isUpToDate ?? true,
                remoteUrl,
                repoUrl,
                repoAuthor: prev?.repoAuthor || extractAuthorFromUrl(repoUrl, extMod) || String(safeManifest.author || '').trim(),
                extensionPath: prev?.extensionPath || '',
            };
        }),
    );

    items = nextItems;
    sortItemsInPlace();
}

function sortItemsInPlace() {
    items.sort((a, b) => {
        if (sortByName) {
            return a.displayName.localeCompare(b.displayName, 'zh-CN') || a.loadingOrder - b.loadingOrder;
        }
        return a.loadingOrder - b.loadingOrder || a.displayName.localeCompare(b.displayName, 'zh-CN');
    });
}

function abortVersionChecks() {
    if (versionAbortCtrl) {
        versionAbortCtrl.abort();
        versionAbortCtrl = null;
    }
    checkingCount = 0;
}

async function fetchSingleVersionData(item, extMod, signal) {
    const res = await fetch('/api/extensions/version', {
        method: 'POST',
        headers: getRequestHeaders(),
        body: JSON.stringify({
            extensionName: item.externalId,
            global: item.type === 'global',
        }),
        signal,
    });
    if (!res.ok) {
        item.versionStatus = 'error';
        return false;
    }
    const data = await res.json();
    const branch = String(data?.currentBranchName ?? '').trim();
    const commit = String(data?.currentCommitHash ?? '').trim();
    const remoteUrl = String(data?.remoteUrl ?? '').trim();
    const isGitRepo = Boolean(commit || branch);
    item.branch = branch;
    item.commit = commit ? commit.slice(0, 7) : '';
    item.isGitRepo = isGitRepo;
    item.isUpToDate = isGitRepo ? Boolean(data?.isUpToDate) : true;
    item.remoteUrl = remoteUrl;
    item.repoUrl = normalizeWebUrl(remoteUrl) || item.homePage;
    item.repoAuthor = extractAuthorFromUrl(item.repoUrl, extMod) || item.author;
    item.versionStatus = 'done';
    return true;
}

async function checkSingleExtensionVersion(item) {
    if (!item || item.versionStatus === 'checking' || item.updating) return;
    const extMod = await loadHostExtensionsMod();
    item.versionStatus = 'checking';
    patchSingleRow(item);

    try {
        const ok = await fetchSingleVersionData(item, extMod);
        if (!ok) {
            globalThis.toastr?.error?.(`检查「${item.displayName}」更新失败`);
            return;
        }
        if (!item.isGitRepo) {
            globalThis.toastr?.info?.(`「${item.displayName}」不是 Git 仓库`);
        } else if (!item.isUpToDate) {
            globalThis.toastr?.info?.(`「${item.displayName}」有新版本，可点击「更新」升级`);
        } else {
            globalThis.toastr?.success?.(`「${item.displayName}」已是最新版本`);
        }
    } catch (err) {
        log('单独检查扩展更新失败:', item.fullName, err);
        item.versionStatus = 'error';
        globalThis.toastr?.error?.(`检查「${item.displayName}」更新失败`);
    } finally {
        patchSingleRow(item);
        renderHeaderStatus();
        renderFilterCounts();
        if (filterMode === 'updatable') renderList();
    }
}

async function checkAllVersions({ force = false } = {}) {
    abortVersionChecks();
    const targets = force ? [...items] : items.filter(it => it.versionStatus !== 'done');
    if (targets.length === 0) {
        renderHeaderStatus();
        return;
    }

    const ctrl = new AbortController();
    versionAbortCtrl = ctrl;
    const extMod = await loadHostExtensionsMod();

    checkTotal = targets.length;
    checkedTotal = 0;
    checkingCount = targets.length;
    for (const it of targets) {
        it.versionStatus = 'checking';
    }
    renderHeaderStatus();
    renderList();

    let cursor = 0;
    const runWorker = async () => {
        while (cursor < targets.length) {
            if (ctrl.signal.aborted) return;
            const item = targets[cursor++];
            try {
                await fetchSingleVersionData(item, extMod, ctrl.signal);
            } catch (err) {
                if (err?.name === 'AbortError') return;
                item.versionStatus = 'error';
            } finally {
                if (!ctrl.signal.aborted) {
                    checkedTotal += 1;
                    checkingCount = Math.max(0, checkingCount - 1);
                    patchSingleRow(item);
                    renderHeaderStatus();
                    renderFilterCounts();
                }
            }
        }
    };

    const workers = Array.from({ length: Math.min(VERSION_CONCURRENCY, targets.length) }, () => runWorker());
    await Promise.allSettled(workers);

    if (versionAbortCtrl === ctrl) {
        versionAbortCtrl = null;
        checkingCount = 0;
        renderHeaderStatus();
        renderFilterCounts();
        if (filterMode === 'updatable') renderList();
    }
}

/* ------------------------------------------------------------------ */
/* 核心扩展操作（启用/禁用、更新、清除数据、切换分支、移动、删除、安装）  */
/* ------------------------------------------------------------------ */

async function toggleSingleExtension(item, enable) {
    if (!item || item.busy) return;
    const extMod = await loadHostExtensionsMod();
    if (!extMod) {
        globalThis.toastr?.error?.('无法读取扩展状态');
        return;
    }

    item.busy = true;
    patchSingleRow(item);

    try {
        if (isSelfExtension(item) && !enable) {
            // 停用 BTUI 本身时不立刻销毁当前弹窗，落盘后提示刷新生效，避免误操作打断批量管理
            const list = extMod.extension_settings?.disabledExtensions;
            if (Array.isArray(list) && !list.includes(item.fullName)) {
                list.push(item.fullName);
            }
            await saveHostSettings();
            item.disabled = true;
            needsReload = true;
            globalThis.toastr?.info?.('已标记停用 BetterTavern UI，刷新页面后生效');
        } else if (enable) {
            if (typeof extMod.enableExtension === 'function') {
                await extMod.enableExtension(item.fullName, false);
            } else {
                const list = extMod.extension_settings?.disabledExtensions;
                if (Array.isArray(list)) {
                    extMod.extension_settings.disabledExtensions = list.filter(x => x !== item.fullName);
                }
                await saveHostSettings();
            }
            item.disabled = false;
            needsReload = true;
        } else {
            if (typeof extMod.disableExtension === 'function') {
                const list = extMod.extension_settings?.disabledExtensions;
                if (!Array.isArray(list) || !list.includes(item.fullName)) {
                    await extMod.disableExtension(item.fullName, false);
                }
            } else {
                const list = extMod.extension_settings?.disabledExtensions;
                if (Array.isArray(list) && !list.includes(item.fullName)) {
                    list.push(item.fullName);
                }
                await saveHostSettings();
            }
            item.disabled = true;
            needsReload = true;
        }
    } catch (err) {
        log('切换扩展状态失败:', item.fullName, err);
        globalThis.toastr?.error?.(`切换「${item.displayName}」失败`);
    } finally {
        item.busy = false;
        patchSingleRow(item);
        renderFilterCounts();
        renderToolbarActions();
        renderFooter();
    }
}

async function updateSingleExtension(item, { quiet = false } = {}) {
    if (!item || item.updating) return { updated: false, ok: false };
    if (item.type === 'global' && !isUserAdmin()) {
        if (!quiet) globalThis.toastr?.error?.('没有权限更新全局扩展');
        return { updated: false, ok: false };
    }

    item.updating = true;
    patchSingleRow(item);

    try {
        const res = await fetch('/api/extensions/update', {
            method: 'POST',
            headers: getRequestHeaders(),
            body: JSON.stringify({
                extensionName: item.externalId,
                global: item.type === 'global',
            }),
        });

        if (!res.ok) {
            const text = await res.text().catch(() => '');
            if (!quiet) globalThis.toastr?.error?.(text || res.statusText || '更新失败', `更新「${item.displayName}」失败`);
            return { updated: false, ok: false };
        }

        const data = await res.json();
        if (data?.extensionPath) item.extensionPath = String(data.extensionPath);
        if (data?.shortCommitHash) item.commit = String(data.shortCommitHash).slice(0, 7);
        if (data?.remoteUrl) {
            item.remoteUrl = String(data.remoteUrl);
            item.repoUrl = normalizeWebUrl(item.remoteUrl) || item.homePage;
        }
        item.isUpToDate = true;
        item.isGitRepo = true;
        item.versionStatus = 'done';

        // 刷新本地 manifest 版本号
        const freshManifest = await fetchManifestDirect(item.fullName);
        if (freshManifest) {
            item.manifest = freshManifest;
            if (freshManifest.version) item.version = String(freshManifest.version).trim();
            if (freshManifest.display_name) item.displayName = String(freshManifest.display_name).trim();
        }

        if (data?.isUpToDate) {
            if (!quiet) globalThis.toastr?.success?.(`「${item.displayName}」已是最新版本`);
            return { updated: false, ok: true };
        }

        await runExtensionHook(item, 'update');
        needsReload = true;
        if (!quiet) {
            const hash = item.commit ? ` (${item.commit})` : '';
            globalThis.toastr?.success?.(`「${item.displayName}」已更新${hash}，刷新后生效`);
        }
        return { updated: true, ok: true };
    } catch (err) {
        log('更新扩展失败:', item.fullName, err);
        if (!quiet) globalThis.toastr?.error?.(`更新「${item.displayName}」失败`);
        return { updated: false, ok: false };
    } finally {
        item.updating = false;
        patchSingleRow(item);
        renderHeaderStatus();
        renderFilterCounts();
        renderFooter();
    }
}

async function batchUpdateExtensions(onlyEnabled) {
    if (batchUpdating) return;
    const admin = isUserAdmin();
    const candidates = items.filter(it => {
        if (onlyEnabled && it.disabled) return false;
        if (it.type === 'global' && !admin) return false;
        if (it.versionStatus === 'done' && !it.isGitRepo) return false;
        return true;
    });

    if (candidates.length === 0) {
        globalThis.toastr?.info?.('没有可更新的扩展');
        return;
    }

    batchUpdating = true;
    let done = 0;
    let updatedCnt = 0;
    let failCnt = 0;
    batchProgress = `正在更新 0/${candidates.length}…`;
    renderToolbarActions();
    renderHeaderStatus();

    let cursor = 0;
    const worker = async () => {
        while (cursor < candidates.length) {
            const it = candidates[cursor++];
            const res = await updateSingleExtension(it, { quiet: true });
            done += 1;
            if (res.updated) updatedCnt += 1;
            if (!res.ok) failCnt += 1;
            batchProgress = `正在更新 ${done}/${candidates.length}…`;
            renderHeaderStatus();
        }
    };

    await Promise.allSettled(Array.from({ length: Math.min(3, candidates.length) }, () => worker()));

    batchUpdating = false;
    batchProgress = '';
    renderToolbarActions();
    renderHeaderStatus();
    renderFilterCounts();
    renderFooter();

    if (updatedCnt > 0) {
        needsReload = true;
        renderFooter();
        globalThis.toastr?.success?.(
            failCnt > 0
                ? `已更新 ${updatedCnt} 个扩展，${failCnt} 个失败，刷新页面后生效`
                : `已更新 ${updatedCnt} 个扩展，刷新页面后生效`,
        );
    } else if (failCnt > 0) {
        globalThis.toastr?.warning?.(`检查完成，有 ${failCnt} 个扩展更新失败`);
    } else {
        globalThis.toastr?.success?.('所有扩展均已是最新版本');
    }
}

async function executeCleanExtension(item) {
    await runExtensionHook(item, 'clean');
    await saveHostSettings();
    globalThis.toastr?.success?.(`已清除「${item.displayName}」的数据，即将刷新页面`);
    window.setTimeout(() => location.reload(), 900);
}

async function executeDeleteExtension(item, shouldClean) {
    if (shouldClean && item.hasCleanHook) {
        await runExtensionHook(item, 'clean');
    }
    await runExtensionHook(item, 'delete');

    const res = await fetch('/api/extensions/delete', {
        method: 'POST',
        headers: getRequestHeaders(),
        body: JSON.stringify({
            extensionName: item.externalId,
            global: item.type === 'global',
        }),
    });

    if (!res.ok) {
        const text = await res.text().catch(() => '');
        throw new Error(text || res.statusText || '删除失败');
    }

    const extMod = await loadHostExtensionsMod();
    if (Array.isArray(extMod?.extension_settings?.disabledExtensions)) {
        extMod.extension_settings.disabledExtensions = extMod.extension_settings.disabledExtensions.filter(
            x => x !== item.fullName,
        );
    }
    await saveHostSettings();

    items = items.filter(x => x.fullName !== item.fullName);
    needsReload = true;
    globalThis.toastr?.success?.(`已删除「${item.displayName}」`);
    closeSubModal();
    renderAll();
}

async function executeMoveExtension(item) {
    const source = item.type;
    const destination = source === 'global' ? 'local' : 'global';

    const res = await fetch('/api/extensions/move', {
        method: 'POST',
        headers: getRequestHeaders(),
        body: JSON.stringify({
            extensionName: item.externalId,
            source,
            destination,
        }),
    });

    if (!res.ok) {
        const text = await res.text().catch(() => '');
        throw new Error(text || res.statusText || '移动失败');
    }

    item.type = destination;
    item.extensionPath = '';
    needsReload = true;

    const extMod = await loadHostExtensionsMod();
    if (extMod?.extensionTypes && Object.prototype.hasOwnProperty.call(extMod.extensionTypes, item.fullName)) {
        extMod.extensionTypes[item.fullName] = destination;
    }

    globalThis.toastr?.success?.(`已将「${item.displayName}」移至${destination === 'global' ? '全局' : '本地'}目录`);
    closeSubModal();
    patchSingleRow(item);
    renderFooter();
}

async function executeInstallExtension({ url, branch, global }) {
    const parsedUrl = normalizeWebUrl(url);
    if (!parsedUrl) {
        throw new Error('请输入有效的 HTTP 或 HTTPS 仓库地址');
    }

    const res = await fetch('/api/extensions/install', {
        method: 'POST',
        headers: getRequestHeaders(),
        body: JSON.stringify({
            url: parsedUrl,
            global: Boolean(global),
            branch: String(branch || '').trim(),
        }),
    });

    if (!res.ok) {
        const text = await res.text().catch(() => '');
        throw new Error(text || res.statusText || '安装失败');
    }

    const data = await res.json();
    const displayName = String(data?.display_name || data?.folderName || parsedUrl);

    const extMod = await loadHostExtensionsMod();
    try {
        await extMod?.loadExtensionSettings?.({}, false, false);
    } catch {
        /* 忽略 */
    }
    try {
        const ctx = getCtx();
        if (ctx?.eventSource && ctx?.eventTypes?.EXTENSION_SETTINGS_LOADED) {
            await ctx.eventSource.emit(ctx.eventTypes.EXTENSION_SETTINGS_LOADED, data);
        }
    } catch {
        /* 忽略 */
    }

    needsReload = true;
    globalThis.toastr?.success?.(`已安装「${displayName}」`);
    closeSubModal();
    await loadInstalledExtensions();
    renderAll();
    void checkAllVersions({ force: false });
}

/* ------------------------------------------------------------------ */
/* 二级子弹窗（安装扩展 / 切换分支 / 删除·清除·移动确认）                */
/* ------------------------------------------------------------------ */

function openInstallSubModal() {
    activeSub = {
        kind: 'install',
        url: '',
        branch: '',
        installingScope: '',
        busy: false,
        error: '',
    };
    renderSubModal();
    window.setTimeout(() => {
        modalEl?.querySelector('.st-em-sub-url')?.focus();
    }, 30);
}

function submitInstallExtension(installGlobal) {
    if (!activeSub || activeSub.kind !== 'install' || activeSub.busy) return;
    const isGlobal = Boolean(installGlobal) && isUserAdmin();
    const urlText = String(activeSub.url || '').trim();
    if (!urlText) {
        activeSub.error = '请输入 Git 仓库地址';
        renderSubModal();
        modalEl?.querySelector('.st-em-sub-url')?.focus();
        return;
    }
    activeSub.busy = true;
    activeSub.installingScope = isGlobal ? 'global' : 'local';
    activeSub.error = '';
    renderSubModal();
    void executeInstallExtension({
        url: urlText,
        branch: activeSub.branch,
        global: isGlobal,
    }).catch(err => {
        if (activeSub && activeSub.kind === 'install') {
            activeSub.busy = false;
            activeSub.installingScope = '';
            activeSub.error = err?.message || '安装失败';
            renderSubModal();
        }
    });
}

async function openBranchSubModal(item) {
    if (item.type === 'global' && !isUserAdmin()) {
        globalThis.toastr?.error?.('没有权限切换全局扩展的分支');
        return;
    }

    activeSub = {
        kind: 'branch',
        item,
        loading: true,
        switching: false,
        branches: [],
        selected: item.branch || '',
        query: '',
        error: '',
    };
    renderSubModal();

    try {
        const res = await fetch('/api/extensions/branches', {
            method: 'POST',
            headers: getRequestHeaders(),
            body: JSON.stringify({
                extensionName: item.externalId,
                global: item.type === 'global',
            }),
        });
        if (!res.ok) {
            const text = await res.text().catch(() => '');
            throw new Error(text || res.statusText || '获取分支列表失败');
        }
        const list = await res.json();
        if (!activeSub || activeSub.kind !== 'branch' || activeSub.item !== item) return;
        const branches = Array.isArray(list) ? list : [];
        activeSub.branches = branches;
        const cur = branches.find(b => b.current);
        activeSub.selected = cur?.name || branches[0]?.name || '';
        activeSub.loading = false;
        renderSubModal();
    } catch (err) {
        if (!activeSub || activeSub.kind !== 'branch' || activeSub.item !== item) return;
        activeSub.loading = false;
        activeSub.error = err?.message || '获取分支列表失败';
        renderSubModal();
    }
}

async function confirmSwitchBranch() {
    if (!activeSub || activeSub.kind !== 'branch' || activeSub.switching) return;
    const { item, selected } = activeSub;
    if (!selected) return;

    activeSub.switching = true;
    activeSub.error = '';
    renderSubModal();

    try {
        const res = await fetch('/api/extensions/switch', {
            method: 'POST',
            headers: getRequestHeaders(),
            body: JSON.stringify({
                extensionName: item.externalId,
                branch: selected,
                global: item.type === 'global',
            }),
        });
        if (!res.ok) {
            const text = await res.text().catch(() => '');
            throw new Error(text || res.statusText || '切换分支失败');
        }

        item.branch = selected.replace(/^origin\//, '');
        item.versionStatus = 'pending';
        needsReload = true;
        globalThis.toastr?.success?.(`「${item.displayName}」已切换至 ${item.branch}，刷新后生效`);
        closeSubModal();
        patchSingleRow(item);
        renderFooter();
        void checkAllVersions({ force: false });
    } catch (err) {
        if (activeSub && activeSub.kind === 'branch') {
            activeSub.switching = false;
            activeSub.error = err?.message || '切换分支失败';
            renderSubModal();
        }
    }
}

function openConfirmSubModal({ mode, item }) {
    if (mode === 'delete' && item.type === 'global' && !isUserAdmin()) {
        globalThis.toastr?.error?.('没有权限删除全局扩展');
        return;
    }
    if (mode === 'move' && !isUserAdmin()) {
        globalThis.toastr?.error?.('没有权限移动扩展范围');
        return;
    }

    activeSub = {
        kind: 'confirm',
        mode, // 'delete' | 'clean' | 'move'
        item,
        alsoClean: false,
        busy: false,
        error: '',
    };
    renderSubModal();
}

function closeSubModal() {
    if (!activeSub) return;
    activeSub = null;
    renderSubModal();
}

/* ------------------------------------------------------------------ */
/* 视图过滤与渲染                                                      */
/* ------------------------------------------------------------------ */

function getFilteredItems() {
    const q = searchQuery.trim().toLowerCase();
    return items.filter(it => {
        if (filterMode === 'enabled' && it.disabled) return false;
        if (filterMode === 'disabled' && !it.disabled) return false;
        if (filterMode === 'updatable' && (it.isUpToDate || !it.isGitRepo)) return false;
        if (!q) return true;
        return (
            it.displayName.toLowerCase().includes(q) ||
            it.folderName.toLowerCase().includes(q) ||
            it.repoAuthor.toLowerCase().includes(q) ||
            it.author.toLowerCase().includes(q) ||
            it.branch.toLowerCase().includes(q)
        );
    });
}

function renderItemHtml(item) {
    const admin = isUserAdmin();
    const isGlobal = item.type === 'global';
    const hasUpdate = item.isGitRepo && item.isUpToDate === false;
    const isChecking = item.versionStatus === 'checking';
    const canGitAction = item.isGitRepo || item.versionStatus !== 'done';
    const localBtnTitle = isTauriTavern() && cachedRuntimeDataRoot ? '打开本地目录' : '复制目录路径';

    const metaParts = [];
    if (item.repoAuthor) {
        metaParts.push(`<span class="st-em-meta-chip"><i class="fa-solid fa-at" aria-hidden="true"></i>${esc(item.repoAuthor)}</span>`);
    }
    if (isChecking) {
        metaParts.push(`<span class="st-em-meta-chip is-muted"><i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i>检查版本中…</span>`);
    } else if (item.isGitRepo) {
        const refText = item.branch && item.commit ? `${item.branch} · ${item.commit}` : item.branch || item.commit;
        metaParts.push(`<span class="st-em-meta-chip"><i class="fa-solid fa-code-branch" aria-hidden="true"></i>${esc(refText)}</span>`);
    } else if (item.versionStatus === 'done') {
        metaParts.push(`<span class="st-em-meta-chip is-muted">本地扩展</span>`);
    }
    if (item.folderName && item.folderName !== item.displayName) {
        metaParts.push(`<span class="st-em-meta-chip is-folder" title="${esc(item.folderName)}">${esc(item.folderName)}</span>`);
    }

    const repoIcon = item.repoUrl && isGithubUrl(item.repoUrl) ? 'fa-brands fa-github' : 'fa-solid fa-arrow-up-right-from-square';
    const repoTitle = item.repoUrl && isGithubUrl(item.repoUrl) ? '打开 GitHub 仓库' : '打开项目主页';

    return `
        <div class="st-em-item${item.disabled ? ' is-disabled' : ''}${hasUpdate ? ' has-update' : ''}" data-ext-id="${esc(item.fullName)}">
            <label class="st-em-switch" title="${item.disabled ? '点击启用' : '点击禁用'}">
                <input type="checkbox" class="st-em-toggle-in" ${item.disabled ? '' : 'checked'} ${item.busy ? 'disabled' : ''}>
                <span class="st-em-slider" aria-hidden="true"></span>
            </label>
            <div class="st-em-info">
                <div class="st-em-title-row">
                    <span class="st-em-name" title="${esc(item.displayName)}">${esc(item.displayName)}</span>
                    ${item.version ? `<span class="st-em-ver">v${esc(item.version.replace(/^v/i, ''))}</span>` : ''}
                    ${hasUpdate ? `<span class="st-em-badge-upd">可更新</span>` : ''}
                    <span class="st-em-scope${isGlobal ? ' is-global' : ''}" title="${isGlobal ? '所有用户可用' : '仅当前用户可用'}">
                        <i class="fa-solid ${isGlobal ? 'fa-server' : 'fa-user'}" aria-hidden="true"></i>${isGlobal ? '全局' : '本地'}
                    </span>
                </div>
                <div class="st-em-meta-row">${metaParts.join('')}</div>
            </div>
            <div class="st-em-acts">
                ${
                    hasUpdate && (!isGlobal || admin)
                        ? `<button type="button" class="st-em-act-btn is-primary" data-em-act="update" title="更新此扩展" ${item.updating ? 'disabled' : ''}>
                               <i class="fa-solid ${item.updating ? 'fa-spinner fa-spin' : 'fa-download'}" aria-hidden="true"></i>
                               <span>${item.updating ? '更新中' : '更新'}</span>
                           </button>`
                        : canGitAction
                          ? `<button type="button" class="st-em-act-btn" data-em-act="check-version" title="检查此扩展更新" ${isChecking || item.updating ? 'disabled' : ''}>
                                 <i class="fa-solid fa-arrows-rotate${isChecking ? ' fa-spin' : ''}" aria-hidden="true"></i>
                             </button>`
                          : ''
                }
                ${
                    item.repoUrl
                        ? `<button type="button" class="st-em-act-btn" data-em-act="open-repo" title="${esc(repoTitle)}">
                               <i class="${repoIcon}" aria-hidden="true"></i>
                           </button>`
                        : ''
                }
                <button type="button" class="st-em-act-btn" data-em-act="open-dir" title="${esc(localBtnTitle)}">
                    <i class="fa-solid fa-folder-open" aria-hidden="true"></i>
                </button>
                ${
                    admin && canGitAction
                        ? `<button type="button" class="st-em-act-btn" data-em-act="branch" title="切换分支">
                               <i class="fa-solid fa-code-branch" aria-hidden="true"></i>
                           </button>`
                        : ''
                }
                ${
                    item.hasCleanHook
                        ? `<button type="button" class="st-em-act-btn" data-em-act="clean" title="清除扩展数据">
                               <i class="fa-solid fa-broom" aria-hidden="true"></i>
                           </button>`
                        : ''
                }
                ${
                    admin
                        ? `<button type="button" class="st-em-act-btn" data-em-act="move" title="${isGlobal ? '移至本地目录' : '移至全局目录'}">
                               <i class="fa-solid fa-folder-tree" aria-hidden="true"></i>
                           </button>`
                        : ''
                }
                ${
                    !isGlobal || admin
                        ? `<button type="button" class="st-em-act-btn is-danger" data-em-act="delete" title="删除扩展">
                               <i class="fa-solid fa-trash-can" aria-hidden="true"></i>
                           </button>`
                        : ''
                }
            </div>
        </div>`;
}

function patchSingleRow(item) {
    if (!modalEl || !isOpen) return;
    const listEl = modalEl.querySelector('.st-em-list');
    if (!listEl) return;
    const existing = listEl.querySelector(`[data-ext-id="${CSS.escape(item.fullName)}"]`);
    if (!existing) return;
    const tpl = document.createElement('template');
    tpl.innerHTML = renderItemHtml(item).trim();
    const fresh = tpl.content.firstElementChild;
    if (fresh) existing.replaceWith(fresh);
}

function renderHeaderStatus() {
    if (!modalEl) return;
    const countEl = modalEl.querySelector('.st-em-count');
    if (countEl) countEl.textContent = String(items.length);

    const statusEl = modalEl.querySelector('.st-em-status-pill');
    if (statusEl) {
        if (batchUpdating && batchProgress) {
            statusEl.hidden = false;
            statusEl.className = 'st-em-status-pill is-checking';
            statusEl.innerHTML = `<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i><span>${esc(batchProgress)}</span>`;
        } else if (checkingCount > 0) {
            statusEl.hidden = false;
            statusEl.className = 'st-em-status-pill is-checking';
            statusEl.innerHTML = `<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i><span>检查更新 ${checkedTotal}/${checkTotal}</span>`;
        } else {
            const updCount = items.filter(it => it.isGitRepo && it.isUpToDate === false).length;
            if (updCount > 0) {
                statusEl.hidden = false;
                statusEl.className = 'st-em-status-pill is-updatable';
                statusEl.innerHTML = `<i class="fa-solid fa-circle-arrow-up" aria-hidden="true"></i><span>${updCount} 个可更新</span>`;
            } else {
                statusEl.hidden = true;
                statusEl.className = 'st-em-status-pill';
                statusEl.innerHTML = '';
            }
        }
    }

    const refreshBtn = modalEl.querySelector('[data-em-head="refresh"] i');
    if (refreshBtn) {
        refreshBtn.classList.toggle('fa-spin', checkingCount > 0);
    }
}

function renderFilterCounts() {
    if (!modalEl) return;
    const enabledCnt = items.filter(it => !it.disabled).length;
    const disabledCnt = items.length - enabledCnt;
    const updatableCnt = items.filter(it => it.isGitRepo && it.isUpToDate === false).length;
    const counts = {
        all: items.length,
        enabled: enabledCnt,
        disabled: disabledCnt,
        updatable: updatableCnt,
    };
    for (const btn of modalEl.querySelectorAll('.st-em-filter-btn')) {
        const mode = btn.dataset.emFilter;
        btn.classList.toggle('is-active', mode === filterMode);
        const badge = btn.querySelector('em');
        if (badge && mode in counts) badge.textContent = String(counts[mode]);
    }
}

function renderToolbarActions() {
    if (!modalEl) return;
    const sortBtn = modalEl.querySelector('[data-em-tool="sort"] span');
    if (sortBtn) sortBtn.textContent = sortByName ? '按名称排序' : '按加载顺序';

    const notifyCb = modalEl.querySelector('.st-em-notify-in');
    if (notifyCb instanceof HTMLInputElement) {
        notifyCb.checked = getNotifyUpdates();
    }

    for (const btn of modalEl.querySelectorAll('[data-em-tool="update-all"], [data-em-tool="update-enabled"]')) {
        btn.disabled = batchUpdating;
    }
}

function renderList() {
    if (!modalEl) return;
    const listEl = modalEl.querySelector('.st-em-list');
    if (!listEl) return;
    const visible = getFilteredItems();

    if (items.length === 0) {
        listEl.innerHTML = `
            <div class="st-em-empty">
                <i class="fa-solid fa-cubes" aria-hidden="true"></i>
                <p>尚未安装第三方扩展</p>
                <button type="button" class="st-em-btn is-primary" data-em-head="install">
                    <i class="fa-solid fa-cloud-arrow-down" aria-hidden="true"></i>
                    <span>安装扩展</span>
                </button>
            </div>`;
        return;
    }

    if (visible.length === 0) {
        listEl.innerHTML = `
            <div class="st-em-empty">
                <i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
                <p>没有找到匹配的扩展</p>
            </div>`;
        return;
    }

    listEl.innerHTML = visible.map(renderItemHtml).join('');
}

function renderFooter() {
    if (!modalEl) return;
    const foot = modalEl.querySelector('.st-em-foot');
    if (!foot) return;
    if (!needsReload) {
        foot.hidden = true;
        foot.innerHTML = '';
        return;
    }
    foot.hidden = false;
    foot.innerHTML = `
        <div class="st-em-reload-hint">
            <i class="fa-solid fa-circle-info" aria-hidden="true"></i>
            <span>扩展更改将在刷新页面后生效</span>
        </div>
        <div class="st-em-foot-acts">
            <button type="button" class="st-em-btn is-primary" data-em-foot="reload">
                <i class="fa-solid fa-rotate-right" aria-hidden="true"></i>
                <span>立即刷新</span>
            </button>
        </div>`;
}

function renderSubModal() {
    if (!modalEl) return;
    const host = modalEl.querySelector('.st-em-sub-layer');
    if (!host) return;

    if (!activeSub) {
        host.hidden = true;
        host.innerHTML = '';
        return;
    }

    host.hidden = false;

    if (activeSub.kind === 'install') {
        const admin = isUserAdmin();
        const busyGlobal = activeSub.busy && activeSub.installingScope === 'global';
        const busyLocal = activeSub.busy && activeSub.installingScope === 'local';
        host.innerHTML = `
            <div class="st-em-sub-card" role="dialog" aria-modal="true" aria-label="安装第三方扩展">
                <div class="st-em-sub-head">
                    <h4><i class="fa-solid fa-cloud-arrow-down" aria-hidden="true"></i>安装第三方扩展</h4>
                    <button type="button" class="st-em-icon-btn" data-em-sub="close" title="关闭" ${activeSub.busy ? 'disabled' : ''}>
                        <i class="fa-solid fa-xmark" aria-hidden="true"></i>
                    </button>
                </div>
                <form class="st-em-sub-body st-em-install-form">
                    <label class="st-em-field">
                        <span>Git 仓库地址</span>
                        <input type="url" class="st-em-input st-em-sub-url" placeholder="https://github.com/用户名/仓库名" value="${esc(activeSub.url)}" required ${activeSub.busy ? 'disabled' : ''}>
                    </label>
                    <label class="st-em-field">
                        <span>分支或标签（可选）</span>
                        <input type="text" class="st-em-input st-em-sub-branch" placeholder="留空使用默认分支，如 main / dev" value="${esc(activeSub.branch)}" ${activeSub.busy ? 'disabled' : ''}>
                    </label>
                    ${activeSub.error ? `<div class="st-em-sub-err">${esc(activeSub.error)}</div>` : ''}
                    <div class="st-em-sub-foot is-install">
                        ${
                            admin
                                ? `<button type="submit" class="st-em-btn is-primary" ${activeSub.busy ? 'disabled' : ''}>
                                       ${busyGlobal ? '<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i><span>安装中…</span>' : '<span>为所有用户安装</span>'}
                                   </button>
                                   <button type="button" class="st-em-btn" data-em-sub="install-local" ${activeSub.busy ? 'disabled' : ''}>
                                       ${busyLocal ? '<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i><span>安装中…</span>' : '<span>仅为我安装</span>'}
                                   </button>`
                                : `<button type="submit" class="st-em-btn is-primary" ${activeSub.busy ? 'disabled' : ''}>
                                       ${busyLocal ? '<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i><span>安装中…</span>' : '<span>仅为我安装</span>'}
                                   </button>`
                        }
                        <button type="button" class="st-em-btn" data-em-sub="close" ${activeSub.busy ? 'disabled' : ''}>取消</button>
                    </div>
                </form>
            </div>`;
        return;
    }

    if (activeSub.kind === 'branch') {
        const q = activeSub.query.trim().toLowerCase();
        const filtered = activeSub.branches.filter(
            b => !q || String(b.name || '').toLowerCase().includes(q) || String(b.label || '').toLowerCase().includes(q),
        );
        host.innerHTML = `
            <div class="st-em-sub-card is-wide" role="dialog" aria-modal="true" aria-label="切换分支">
                <div class="st-em-sub-head">
                    <h4><i class="fa-solid fa-code-branch" aria-hidden="true"></i>切换分支 · ${esc(activeSub.item.displayName)}</h4>
                    <button type="button" class="st-em-icon-btn" data-em-sub="close" title="关闭" ${activeSub.switching ? 'disabled' : ''}>
                        <i class="fa-solid fa-xmark" aria-hidden="true"></i>
                    </button>
                </div>
                <div class="st-em-sub-body">
                    ${
                        activeSub.loading
                            ? `<div class="st-em-sub-loading"><i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i><span>正在读取远程分支列表…</span></div>`
                            : activeSub.error
                              ? `<div class="st-em-sub-err">${esc(activeSub.error)}</div>`
                              : `
                                  ${
                                      activeSub.branches.length > 6
                                          ? `<input type="search" class="st-em-input st-em-branch-search" placeholder="搜索分支名称…" value="${esc(activeSub.query)}">`
                                          : ''
                                  }
                                  <div class="st-em-branch-list">
                                      ${
                                          filtered.length === 0
                                              ? `<div class="st-em-sub-empty">没有匹配的分支</div>`
                                              : filtered
                                                    .map(b => {
                                                        const isSel = b.name === activeSub.selected;
                                                        const commitShort = String(b.commit || '').slice(0, 7);
                                                        return `
                                                            <button type="button" class="st-em-branch-opt${isSel ? ' is-selected' : ''}" data-em-branch="${esc(b.name)}">
                                                                <div class="st-em-branch-top">
                                                                    <span class="st-em-branch-name">${esc(b.name)}</span>
                                                                    ${b.current ? '<span class="st-em-branch-cur">当前</span>' : ''}
                                                                    ${commitShort ? `<span class="st-em-branch-hash">${esc(commitShort)}</span>` : ''}
                                                                </div>
                                                                ${b.label ? `<div class="st-em-branch-lbl">${esc(b.label)}</div>` : ''}
                                                            </button>`;
                                                    })
                                                    .join('')
                                      }
                                  </div>`
                    }
                    <div class="st-em-sub-foot">
                        <button type="button" class="st-em-btn" data-em-sub="close" ${activeSub.switching ? 'disabled' : ''}>取消</button>
                        <button type="button" class="st-em-btn is-primary" data-em-sub="confirm-branch" ${activeSub.loading || activeSub.switching || !activeSub.selected ? 'disabled' : ''}>
                            ${activeSub.switching ? '<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i><span>切换中…</span>' : '<span>确认切换</span>'}
                        </button>
                    </div>
                </div>
            </div>`;
        return;
    }

    if (activeSub.kind === 'confirm') {
        const { mode, item, alsoClean, busy, error } = activeSub;
        let title = '';
        let desc = '';
        let icon = 'fa-triangle-exclamation';
        let okText = '确认';
        let isDanger = false;

        if (mode === 'delete') {
            title = `删除「${item.displayName}」？`;
            desc = '删除后将移除该扩展的本地文件，操作不可撤销。';
            icon = 'fa-trash-can';
            okText = '确认删除';
            isDanger = true;
        } else if (mode === 'clean') {
            title = `清除「${item.displayName}」的数据？`;
            desc = '将清除该扩展保存的配置与本地数据并刷新页面，操作不可撤销。';
            icon = 'fa-broom';
            okText = '确认清除';
            isDanger = true;
        } else if (mode === 'move') {
            const toGlobal = item.type !== 'global';
            title = toGlobal ? `移至全局扩展？` : `移至本地扩展？`;
            desc = toGlobal
                ? `将「${item.displayName}」移至全局目录后，所有用户均可使用。`
                : `将「${item.displayName}」移至本地目录后，仅当前用户可用。`;
            icon = 'fa-folder-tree';
            okText = '确认移动';
        }

        host.innerHTML = `
            <div class="st-em-sub-card" role="dialog" aria-modal="true" aria-label="${esc(title)}">
                <div class="st-em-sub-head">
                    <h4 class="${isDanger ? 'is-danger' : ''}"><i class="fa-solid ${icon}" aria-hidden="true"></i>${esc(title)}</h4>
                    <button type="button" class="st-em-icon-btn" data-em-sub="close" title="关闭" ${busy ? 'disabled' : ''}>
                        <i class="fa-solid fa-xmark" aria-hidden="true"></i>
                    </button>
                </div>
                <div class="st-em-sub-body">
                    <p class="st-em-sub-desc">${esc(desc)}</p>
                    ${
                        mode === 'delete' && item.hasCleanHook
                            ? `<label class="st-em-sub-chk">
                                   <input type="checkbox" class="st-em-also-clean" ${alsoClean ? 'checked' : ''} ${busy ? 'disabled' : ''}>
                                   <span>同时清除扩展数据</span>
                               </label>`
                            : ''
                    }
                    ${error ? `<div class="st-em-sub-err">${esc(error)}</div>` : ''}
                    <div class="st-em-sub-foot">
                        <button type="button" class="st-em-btn" data-em-sub="close" ${busy ? 'disabled' : ''}>取消</button>
                        <button type="button" class="st-em-btn ${isDanger ? 'is-danger' : 'is-primary'}" data-em-sub="confirm-action" ${busy ? 'disabled' : ''}>
                            ${busy ? '<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i><span>处理中…</span>' : `<span>${esc(okText)}</span>`}
                        </button>
                    </div>
                </div>
            </div>`;
    }
}

function renderAll() {
    renderHeaderStatus();
    renderFilterCounts();
    renderToolbarActions();
    renderList();
    renderFooter();
    renderSubModal();
}

/* ------------------------------------------------------------------ */
/* 弹窗构建与事件绑定                                                   */
/* ------------------------------------------------------------------ */

function ensureModalMounted() {
    if (modalEl && modalEl.isConnected) return;

    modalEl = document.createElement('div');
    modalEl.id = MODAL_ID;
    modalEl.className = 'st-shell-root';
    modalEl.setAttribute('role', 'dialog');
    modalEl.setAttribute('aria-modal', 'true');
    modalEl.setAttribute('aria-label', '第三方扩展管理');
    modalEl.setAttribute('aria-hidden', 'true');

    modalEl.innerHTML = `
        <div class="st-em-card">
            <div class="st-em-head">
                <div class="st-em-title-wrap">
                    <i class="fa-solid fa-cubes" aria-hidden="true"></i>
                    <h3>第三方扩展</h3>
                    <span class="st-em-count">0</span>
                    <span class="st-em-status-pill" hidden></span>
                </div>
                <div class="st-em-head-acts">
                    <button type="button" class="st-em-btn is-primary" data-em-head="install" title="从 Git 仓库安装新扩展">
                        <i class="fa-solid fa-cloud-arrow-down" aria-hidden="true"></i>
                        <span>安装<em class="st-em-btn-ext">扩展</em></span>
                    </button>
                    <button type="button" class="st-em-icon-btn" data-em-head="refresh" title="重新检查扩展更新">
                        <i class="fa-solid fa-arrows-rotate" aria-hidden="true"></i>
                    </button>
                    <button type="button" class="st-em-icon-btn" data-em-head="close" title="关闭">
                        <i class="fa-solid fa-xmark" aria-hidden="true"></i>
                    </button>
                </div>
            </div>
            <div class="st-em-toolbar">
                <div class="st-em-search-row">
                    <div class="st-em-search-box">
                        <i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
                        <input type="search" class="st-em-search-in" placeholder="搜索扩展名称、作者或目录…">
                        <button type="button" class="st-em-search-clear" data-em-tool="clear-search" title="清空搜索" hidden>
                            <i class="fa-solid fa-xmark" aria-hidden="true"></i>
                        </button>
                    </div>
                    <button type="button" class="st-em-btn st-em-sort-btn" data-em-tool="sort" title="切换排序方式">
                        <i class="fa-solid fa-arrow-down-short-wide" aria-hidden="true"></i><span>按加载顺序</span>
                    </button>
                    <div class="st-em-filters" role="tablist" aria-label="扩展状态筛选">
                        <button type="button" class="st-em-filter-btn is-active" data-em-filter="all">全部<em>0</em></button>
                        <button type="button" class="st-em-filter-btn" data-em-filter="enabled">已启用<em>0</em></button>
                        <button type="button" class="st-em-filter-btn" data-em-filter="disabled">已禁用<em>0</em></button>
                        <button type="button" class="st-em-filter-btn" data-em-filter="updatable">可更新<em>0</em></button>
                    </div>
                </div>
                <div class="st-em-ops-row">
                    <div class="st-em-ops-left">
                        <button type="button" class="st-em-btn is-sm" data-em-tool="update-all" title="更新所有第三方扩展">
                            <i class="fa-solid fa-download" aria-hidden="true"></i><span>全部更新</span>
                        </button>
                        <button type="button" class="st-em-btn is-sm" data-em-tool="update-enabled" title="仅更新已启用的扩展">
                            <i class="fa-solid fa-bolt" aria-hidden="true"></i><span>更新已启用</span>
                        </button>
                    </div>
                    <div class="st-em-ops-right">
                        <label class="st-em-notify-lbl" title="有扩展更新时提醒我">
                            <input type="checkbox" class="st-em-notify-in">
                            <span>更新提醒</span>
                        </label>
                    </div>
                </div>
            </div>
            <div class="st-em-list"></div>
            <div class="st-em-foot" hidden></div>
            <div class="st-em-sub-layer" hidden></div>
        </div>`;

    document.body.appendChild(modalEl);

    // 遮罩点击关闭
    modalEl.addEventListener('click', event => {
        if (event.target === modalEl) {
            if (activeSub) closeSubModal();
            else closeExtensionsManager();
        }
    });

    // 搜索框输入
    const searchIn = modalEl.querySelector('.st-em-search-in');
    const clearBtn = modalEl.querySelector('.st-em-search-clear');
    searchIn?.addEventListener('input', () => {
        searchQuery = searchIn.value || '';
        if (clearBtn) clearBtn.hidden = !searchQuery;
        renderList();
    });

    // 更新提醒勾选
    modalEl.querySelector('.st-em-notify-in')?.addEventListener('change', event => {
        const checked = event.target instanceof HTMLInputElement ? event.target.checked : false;
        void setNotifyUpdates(checked);
    });

    // 扩展开关切换
    modalEl.addEventListener('change', event => {
        const target = event.target;
        if (!(target instanceof HTMLInputElement)) return;
        if (target.classList.contains('st-em-toggle-in')) {
            const row = target.closest('.st-em-item');
            const id = row?.dataset?.extId;
            const item = items.find(x => x.fullName === id);
            if (item) void toggleSingleExtension(item, target.checked);
        } else if (target.classList.contains('st-em-also-clean') && activeSub?.kind === 'confirm') {
            activeSub.alsoClean = target.checked;
        }
    });

    // 子弹窗内搜索与输入状态同步
    modalEl.addEventListener('input', event => {
        const target = event.target;
        if (!(target instanceof HTMLInputElement)) return;
        if (target.classList.contains('st-em-sub-url') && activeSub?.kind === 'install') {
            activeSub.url = target.value;
        } else if (target.classList.contains('st-em-sub-branch') && activeSub?.kind === 'install') {
            activeSub.branch = target.value;
        } else if (target.classList.contains('st-em-branch-search') && activeSub?.kind === 'branch') {
            activeSub.query = target.value;
            const listHost = modalEl.querySelector('.st-em-branch-list');
            if (listHost) {
                const q = activeSub.query.trim().toLowerCase();
                const filtered = activeSub.branches.filter(
                    b => !q || String(b.name || '').toLowerCase().includes(q) || String(b.label || '').toLowerCase().includes(q),
                );
                listHost.innerHTML =
                    filtered.length === 0
                        ? `<div class="st-em-sub-empty">没有匹配的分支</div>`
                        : filtered
                              .map(b => {
                                  const isSel = b.name === activeSub.selected;
                                  const commitShort = String(b.commit || '').slice(0, 7);
                                  return `
                                      <button type="button" class="st-em-branch-opt${isSel ? ' is-selected' : ''}" data-em-branch="${esc(b.name)}">
                                          <div class="st-em-branch-top">
                                              <span class="st-em-branch-name">${esc(b.name)}</span>
                                              ${b.current ? '<span class="st-em-branch-cur">当前</span>' : ''}
                                              ${commitShort ? `<span class="st-em-branch-hash">${esc(commitShort)}</span>` : ''}
                                          </div>
                                          ${b.label ? `<div class="st-em-branch-lbl">${esc(b.label)}</div>` : ''}
                                      </button>`;
                              })
                              .join('');
            }
        }
    });

    // 安装表单提交（管理员默认「为所有用户安装」，非管理员默认「仅为我安装」）
    modalEl.addEventListener('submit', event => {
        const form = event.target;
        if (!(form instanceof HTMLFormElement) || !form.classList.contains('st-em-install-form')) return;
        event.preventDefault();
        submitInstallExtension(isUserAdmin());
    });

    // 统一按钮事件委托
    modalEl.addEventListener('click', event => {
        const target = event.target;
        if (!(target instanceof Element)) return;

        // 子弹窗遮罩点击关闭
        if (target.classList.contains('st-em-sub-layer')) {
            if (activeSub && !activeSub.busy && !activeSub.switching) closeSubModal();
            return;
        }

        // 子弹窗操作
        const subBtn = target.closest('[data-em-sub]');
        if (subBtn) {
            const act = subBtn.dataset.emSub;
            if (act === 'close') {
                closeSubModal();
            } else if (act === 'install-local') {
                submitInstallExtension(false);
            } else if (act === 'confirm-branch') {
                void confirmSwitchBranch();
            } else if (act === 'confirm-action' && activeSub?.kind === 'confirm' && !activeSub.busy) {
                activeSub.busy = true;
                activeSub.error = '';
                renderSubModal();
                const { mode, item, alsoClean } = activeSub;
                const task =
                    mode === 'delete'
                        ? executeDeleteExtension(item, alsoClean)
                        : mode === 'clean'
                          ? executeCleanExtension(item)
                          : executeMoveExtension(item);
                void task.catch(err => {
                    if (activeSub && activeSub.kind === 'confirm') {
                        activeSub.busy = false;
                        activeSub.error = err?.message || '操作失败';
                        renderSubModal();
                    }
                });
            }
            return;
        }

        // 分支选择
        const branchOpt = target.closest('[data-em-branch]');
        if (branchOpt && activeSub?.kind === 'branch' && !activeSub.switching) {
            activeSub.selected = branchOpt.dataset.emBranch || '';
            for (const btn of modalEl.querySelectorAll('.st-em-branch-opt')) {
                btn.classList.toggle('is-selected', btn.dataset.emBranch === activeSub.selected);
            }
            const okBtn = modalEl.querySelector('[data-em-sub="confirm-branch"]');
            if (okBtn instanceof HTMLButtonElement) okBtn.disabled = !activeSub.selected;
            return;
        }

        // 顶栏按钮
        const headBtn = target.closest('[data-em-head]');
        if (headBtn) {
            const act = headBtn.dataset.emHead;
            if (act === 'close') {
                closeExtensionsManager();
            } else if (act === 'install') {
                openInstallSubModal();
            } else if (act === 'refresh') {
                void loadInstalledExtensions().then(() => {
                    renderAll();
                    void checkAllVersions({ force: true });
                });
            }
            return;
        }

        // 筛选按钮
        const filterBtn = target.closest('[data-em-filter]');
        if (filterBtn) {
            filterMode = filterBtn.dataset.emFilter || 'all';
            renderFilterCounts();
            renderList();
            return;
        }

        // 工具栏操作
        const toolBtn = target.closest('[data-em-tool]');
        if (toolBtn) {
            const act = toolBtn.dataset.emTool;
            if (act === 'clear-search') {
                searchQuery = '';
                if (searchIn) searchIn.value = '';
                if (clearBtn) clearBtn.hidden = true;
                renderList();
            } else if (act === 'update-all') {
                void batchUpdateExtensions(false);
            } else if (act === 'update-enabled') {
                void batchUpdateExtensions(true);
            } else if (act === 'sort') {
                sortByName = !sortByName;
                writeSortPref(sortByName);
                sortItemsInPlace();
                renderToolbarActions();
                renderList();
            }
            return;
        }

        // 底栏按钮
        const footBtn = target.closest('[data-em-foot]');
        if (footBtn?.dataset.emFoot === 'reload') {
            location.reload();
            return;
        }

        // 单项操作按钮
        const actBtn = target.closest('[data-em-act]');
        if (actBtn) {
            const row = actBtn.closest('.st-em-item');
            const id = row?.dataset?.extId;
            const item = items.find(x => x.fullName === id);
            if (!item) return;
            const act = actBtn.dataset.emAct;
            if (act === 'update') {
                void updateSingleExtension(item, { quiet: false });
            } else if (act === 'check-version') {
                void checkSingleExtensionVersion(item);
            } else if (act === 'open-repo') {
                void openExternalUrl(item.repoUrl);
            } else if (act === 'open-dir') {
                void openLocalDirectory(item);
            } else if (act === 'branch') {
                void openBranchSubModal(item);
            } else if (act === 'clean') {
                openConfirmSubModal({ mode: 'clean', item });
            } else if (act === 'move') {
                openConfirmSubModal({ mode: 'move', item });
            } else if (act === 'delete') {
                openConfirmSubModal({ mode: 'delete', item });
            }
        }
    });
}

function onKeyDown(event) {
    if (!isOpen || event.key !== 'Escape') return;
    event.preventDefault();
    event.stopPropagation();
    if (activeSub) {
        if (!activeSub.busy && !activeSub.switching) closeSubModal();
    } else {
        closeExtensionsManager();
    }
}

/* ------------------------------------------------------------------ */
/* 公共生命周期接口                                                     */
/* ------------------------------------------------------------------ */

export async function openExtensionsManager({ openInstall = false } = {}) {
    ensureModalMounted();
    sortByName = readSortPref();
    searchQuery = '';
    filterMode = 'all';
    activeSub = null;

    const searchIn = modalEl.querySelector('.st-em-search-in');
    const clearBtn = modalEl.querySelector('.st-em-search-clear');
    if (searchIn) searchIn.value = '';
    if (clearBtn) clearBtn.hidden = true;

    isOpen = true;
    modalEl.classList.add('is-open');
    modalEl.setAttribute('aria-hidden', 'false');
    syncModalOpenClass();
    document.addEventListener('keydown', onKeyDown, true);

    await Promise.all([resolveTauriDataRoot(), loadInstalledExtensions()]);
    if (!isOpen) return;
    renderAll();

    if (openInstall) {
        openInstallSubModal();
    }

    void checkAllVersions({ force: false });
}

export function closeExtensionsManager() {
    if (!isOpen) return;
    isOpen = false;
    activeSub = null;
    abortVersionChecks();
    document.removeEventListener('keydown', onKeyDown, true);
    if (modalEl) {
        modalEl.classList.remove('is-open');
        modalEl.setAttribute('aria-hidden', 'true');
        const subHost = modalEl.querySelector('.st-em-sub-layer');
        if (subHost) {
            subHost.hidden = true;
            subHost.innerHTML = '';
        }
    }
    syncModalOpenClass();
    if (needsReload) {
        globalThis.toastr?.info?.('扩展更改将在刷新页面后生效');
    }
}

export function isExtensionsManagerOpen() {
    return isOpen;
}

export function handleExtensionsManagerBack() {
    if (!isOpen) return false;
    if (activeSub) {
        if (!activeSub.busy && !activeSub.switching) closeSubModal();
        return true;
    }
    closeExtensionsManager();
    return true;
}

export function unmountExtensionsManager() {
    closeExtensionsManager();
    modalEl?.remove();
    modalEl = null;
    items = [];
    needsReload = false;
}
