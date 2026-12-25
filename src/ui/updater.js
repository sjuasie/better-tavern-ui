/**
 * BetterTavern UI · 轻量版本检测 + 复用酒馆原生更新接口执行 + 用户确认弹窗
 *
 * 设计原则（仿照 JS-Slash-Runner 架构并适配 ST / TT 双端）：
 *   1. 检测：页面加载后静默检测一次（模块级缓存，不定时轮询），优先直拉远端 manifest.json
 *      比对 version，主源失败时自动回退 jsDelivr CDN 与酒馆原生 /api/extensions/version。
 *   2. 执行：绝不自动静默拉取，必须由用户点击提示并二次确认；更新动作 100% 交由酒馆原生
 *      POST /api/extensions/update（支持 local / global 扩展类型识别），拉取失败时提供
 *      通过 /api/extensions/version + delete + install 的「卸载并重装」兜底。
 */

import { esc, getCtx } from '../shelf/util.js';

const FALLBACK_VERSION = '0.1225.1';
const REPO_OWNER = 'sjuasie';
const REPO_NAME = 'better-tavern-ui';
const DEFAULT_BRANCH = 'master';
const DEFAULT_REPO_URL = `https://github.com/${REPO_OWNER}/${REPO_NAME}`;
const MODAL_ID = 'st-update-modal';
const CHECK_CACHE_KEY = 'better-tavern-ui:update-check:v1';
const AUTO_CHECK_COOLDOWN_MS = 6 * 60 * 60 * 1000; // 自动检测周期限制：6 小时内最多远端检测一次
const ERROR_CHECK_COOLDOWN_MS = 15 * 60 * 1000; // 远端失败后的自动重试冷却：15 分钟
const MANUAL_CHECK_COOLDOWN_MS = 15 * 1000; // 手动点击「检查更新」防连点冷却：15 秒

const listeners = new Set();

let localManifestPromise = null;
let inflightCheck = null;
let lastManualCheckAt = 0;
let modalEl = null;
let modalOpen = false;
let updating = false;
let dismissedForSession = false;
let notesPromise = null;
let reloadTimer = 0;

let updateState = {
    status: 'idle', // idle | checking | latest | available | error
    localVersion: FALLBACK_VERSION,
    remoteVersion: '',
    hasUpdate: false,
    source: '', // github-raw | jsdelivr | native-git
    commitHash: '',
    branch: DEFAULT_BRANCH,
    remoteUrl: DEFAULT_REPO_URL,
    notes: '',
    notesLoaded: false,
    error: '',
    checkedAt: 0,
};

function log(...args) {
    console.log('%c[BetterTavern UI / Updater]', 'color:#4f8cff', ...args);
}

function notify() {
    const snap = getUpdateState();
    for (const fn of [...listeners]) {
        try {
            fn(snap);
        } catch {
            /* 忽略 */
        }
    }
}

function readCheckCache() {
    try {
        const raw = localStorage.getItem(CHECK_CACHE_KEY);
        if (!raw) return null;
        const data = JSON.parse(raw);
        if (!data || typeof data !== 'object') return null;
        const checkedAt = Number(data.checkedAt) || 0;
        if (checkedAt <= 0) return null;
        return {
            status: String(data.status || 'idle'),
            localVersion: String(data.localVersion || ''),
            remoteVersion: String(data.remoteVersion || ''),
            hasUpdate: Boolean(data.hasUpdate),
            source: String(data.source || ''),
            commitHash: String(data.commitHash || ''),
            branch: String(data.branch || DEFAULT_BRANCH),
            remoteUrl: String(data.remoteUrl || DEFAULT_REPO_URL),
            error: String(data.error || ''),
            checkedAt,
        };
    } catch {
        return null;
    }
}

function writeCheckCache(stateObj) {
    try {
        localStorage.setItem(
            CHECK_CACHE_KEY,
            JSON.stringify({
                status: stateObj.status,
                localVersion: stateObj.localVersion,
                remoteVersion: stateObj.remoteVersion,
                hasUpdate: stateObj.hasUpdate,
                source: stateObj.source,
                commitHash: stateObj.commitHash,
                branch: stateObj.branch,
                remoteUrl: stateObj.remoteUrl,
                error: stateObj.error,
                checkedAt: stateObj.checkedAt,
            }),
        );
    } catch {
        /* 忽略 */
    }
}

export function getUpdateState() {
    return { ...updateState, dismissed: dismissedForSession };
}

export function onUpdateStateChange(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
}

/* ------------------------------------------------------------------ */
/* 版本号解析与比较（支持 0.4 / 0.4.1 / 0.10 / v1.2.0-beta.1）          */
/* ------------------------------------------------------------------ */

function parseVersion(raw) {
    const cleaned = String(raw ?? '').trim().replace(/^v/i, '');
    if (!cleaned) return null;
    const [core, pre = ''] = cleaned.split('-', 2);
    const nums = core.split('.').map(part => {
        const n = Number.parseInt(part, 10);
        return Number.isFinite(n) ? n : 0;
    });
    if (nums.length === 0 || nums.every(n => Number.isNaN(n))) return null;
    return { nums, pre: pre.trim() };
}

export function compareVersions(a, b) {
    const pa = parseVersion(a);
    const pb = parseVersion(b);
    if (!pa || !pb) return 0;
    const len = Math.max(pa.nums.length, pb.nums.length);
    for (let i = 0; i < len; i++) {
        const na = pa.nums[i] ?? 0;
        const nb = pb.nums[i] ?? 0;
        if (na > nb) return 1;
        if (na < nb) return -1;
    }
    if (pa.pre && !pb.pre) return -1;
    if (!pa.pre && pb.pre) return 1;
    if (pa.pre !== pb.pre) return pa.pre.localeCompare(pb.pre, undefined, { numeric: true });
    return 0;
}

/* ------------------------------------------------------------------ */
/* 本地 manifest 读取 & 自识别扩展目录与安装类型（local / global）       */
/* ------------------------------------------------------------------ */

export async function getLocalManifest() {
    if (localManifestPromise) return localManifestPromise;
    localManifestPromise = (async () => {
        try {
            const moduleUrl = import.meta.url;
            const distIdx = moduleUrl.lastIndexOf('/dist/');
            const pluginRoot = new URL(distIdx >= 0 ? moduleUrl.slice(0, distIdx + 1) : '../', moduleUrl);
            const url = new URL('manifest.json', pluginRoot);
            url.searchParams.set('t', Date.now().toString(36));
            const res = await fetch(url.href, { cache: 'no-store' });
            if (res.ok) {
                const json = await res.json();
                const version = String(json?.version ?? '').trim() || FALLBACK_VERSION;
                updateState.localVersion = version;
                return {
                    version,
                    displayName: String(json?.display_name ?? 'BetterTavern UI'),
                    homePage: String(json?.homePage ?? DEFAULT_REPO_URL) || DEFAULT_REPO_URL,
                };
            }
        } catch {
            /* 忽略 */
        }
        return {
            version: FALLBACK_VERSION,
            displayName: 'BetterTavern UI',
            homePage: DEFAULT_REPO_URL,
        };
    })();
    return localManifestPromise;
}

function getFolderNameFromUrl() {
    try {
        const m = decodeURIComponent(import.meta.url).match(/\/third-party\/([^/?#]+)\//);
        if (m?.[1]) return m[1];
    } catch {
        /* 忽略 */
    }
    return 'better-tavern-ui';
}

async function resolveSelfExtension() {
    const folder = getFolderNameFromUrl();
    let matchedId = '';
    let extType = 'local';

    try {
        const extMod = await import('/scripts/extensions.js');
        const typesMap = extMod?.extensionTypes;
        if (typesMap && typeof typesMap === 'object') {
            const keys = Object.keys(typesMap);
            matchedId =
                keys.find(
                    id =>
                        id === `third-party/${folder}` ||
                        id === folder ||
                        (id.startsWith('third-party') && (id.endsWith(`/${folder}`) || id.endsWith(`\\${folder}`))),
                ) ?? '';
            if (matchedId) {
                extType = String(typesMap[matchedId] || 'local');
            }
        }
    } catch {
        /* 忽略 */
    }

    // 与 ST/TT 原生 extensions.js 一致：generateExtensionElement / autoUpdateExtensions 传入 id.replace('third-party', '')
    const externalId = matchedId ? matchedId.replace(/^third-party/, '') : folder;
    return {
        folder,
        matchedId,
        externalId,
        extType,
        isGlobal: extType === 'global',
    };
}

function isCurrentUserAdmin() {
    const ctx = getCtx();
    if (ctx?.currentUser && typeof ctx.currentUser.admin === 'boolean') {
        return ctx.currentUser.admin;
    }
    return true;
}

/* ------------------------------------------------------------------ */
/* 远端版本检测（Raw GitHub -> jsDelivr CDN -> 酒馆原生 /version 兜底） */
/* ------------------------------------------------------------------ */

async function fetchJsonWithTimeout(url, timeoutMs = 6000) {
    const ctrl = typeof AbortController === 'function' ? new AbortController() : null;
    const timer = ctrl ? window.setTimeout(() => ctrl.abort(), timeoutMs) : 0;
    try {
        const res = await fetch(url, {
            cache: 'no-store',
            signal: ctrl?.signal,
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return await res.json();
    } finally {
        clearTimeout(timer);
    }
}

async function fetchTextWithTimeout(url, timeoutMs = 4500) {
    const ctrl = typeof AbortController === 'function' ? new AbortController() : null;
    const timer = ctrl ? window.setTimeout(() => ctrl.abort(), timeoutMs) : 0;
    try {
        const res = await fetch(url, {
            cache: 'no-store',
            signal: ctrl?.signal,
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return await res.text();
    } finally {
        clearTimeout(timer);
    }
}

async function fetchNativeExtensionVersionInfo(timeoutMs = 6000) {
    const ctx = getCtx();
    if (!ctx || typeof ctx.getRequestHeaders !== 'function') return null;
    const { externalId, isGlobal } = await resolveSelfExtension();
    const ctrl = typeof AbortController === 'function' ? new AbortController() : null;
    const timer = ctrl ? window.setTimeout(() => ctrl.abort(), timeoutMs) : 0;
    try {
        const res = await fetch('/api/extensions/version', {
            method: 'POST',
            headers: ctx.getRequestHeaders(),
            body: JSON.stringify({ extensionName: externalId, global: isGlobal }),
            signal: ctrl?.signal,
        });
        if (!res.ok) return null;
        const data = await res.json();
        return {
            currentBranchName: String(data?.currentBranchName ?? '').trim(),
            currentCommitHash: String(data?.currentCommitHash ?? '').trim(),
            isUpToDate: Boolean(data?.isUpToDate),
            remoteUrl: String(data?.remoteUrl ?? '').trim(),
        };
    } finally {
        clearTimeout(timer);
    }
}

export async function checkForUpdate({ force = false } = {}) {
    if (inflightCheck) return inflightCheck;

    const now = Date.now();
    if (force && lastManualCheckAt > 0 && now - lastManualCheckAt < MANUAL_CHECK_COOLDOWN_MS) {
        return { ...getUpdateState(), throttled: true };
    }

    if (!force) {
        const manifest = await getLocalManifest();
        const localVer = manifest.version || FALLBACK_VERSION;
        const cached =
            updateState.checkedAt > 0
                ? updateState
                : readCheckCache();
        if (cached && cached.checkedAt > 0) {
            const age = now - cached.checkedAt;
            const cooldown = cached.status === 'error' ? ERROR_CHECK_COOLDOWN_MS : AUTO_CHECK_COOLDOWN_MS;
            if (age >= 0 && age < cooldown) {
                const isCommitTag = cached.remoteVersion === '新提交';
                const newer =
                    cached.status === 'error'
                        ? false
                        : isCommitTag
                          ? cached.localVersion === localVer && Boolean(cached.hasUpdate)
                          : Boolean(cached.remoteVersion) && compareVersions(cached.remoteVersion, localVer) > 0;
                const resolvedStatus =
                    cached.status === 'error' ? 'error' : newer ? 'available' : 'latest';
                updateState = {
                    ...updateState,
                    status: resolvedStatus,
                    localVersion: localVer,
                    remoteVersion: newer ? cached.remoteVersion : cached.remoteVersion || localVer,
                    hasUpdate: newer,
                    source: cached.source || updateState.source,
                    commitHash: cached.commitHash || updateState.commitHash,
                    branch: cached.branch || DEFAULT_BRANCH,
                    remoteUrl: cached.remoteUrl || DEFAULT_REPO_URL,
                    error: resolvedStatus === 'error' ? cached.error || '' : '',
                    checkedAt: cached.checkedAt,
                };
                notify();
                return getUpdateState();
            }
        }
    } else {
        lastManualCheckAt = now;
    }

    inflightCheck = (async () => {
        const manifest = await getLocalManifest();
        const localVer = manifest.version || FALLBACK_VERSION;

        updateState = {
            ...updateState,
            status: 'checking',
            localVersion: localVer,
            error: '',
        };
        notify();

        const bust = Date.now().toString(36);
        const candidates = [
            {
                source: 'github-raw',
                url: `https://raw.githubusercontent.com/${REPO_OWNER}/${REPO_NAME}/${DEFAULT_BRANCH}/manifest.json?t=${bust}`,
            },
            {
                source: 'jsdelivr',
                url: `https://cdn.jsdelivr.net/gh/${REPO_OWNER}/${REPO_NAME}@${DEFAULT_BRANCH}/manifest.json`,
            },
        ];

        for (const cand of candidates) {
            try {
                const remoteManifest = await fetchJsonWithTimeout(cand.url, 6000);
                const remoteVer = String(remoteManifest?.version ?? '').trim();
                if (!remoteVer) continue;

                const newer = compareVersions(remoteVer, localVer) > 0;
                if (force && newer) dismissedForSession = false;

                updateState = {
                    ...updateState,
                    status: newer ? 'available' : 'latest',
                    localVersion: localVer,
                    remoteVersion: remoteVer,
                    hasUpdate: newer,
                    source: cand.source,
                    error: '',
                    checkedAt: Date.now(),
                };
                writeCheckCache(updateState);
                if (newer) log(`发现新版本：v${localVer} → v${remoteVer} (${cand.source})`);
                notify();
                return getUpdateState();
            } catch {
                /* 尝试下一通道 */
            }
        }

        // 兜底：若浏览器无法直连 GitHub / CDN，回退至酒馆服务端 /api/extensions/version 检查 git 状态
        try {
            const info = await fetchNativeExtensionVersionInfo(6000);
            if (info) {
                const newer = !info.isUpToDate;
                if (force && newer) dismissedForSession = false;
                updateState = {
                    ...updateState,
                    status: newer ? 'available' : 'latest',
                    localVersion: localVer,
                    remoteVersion: newer ? '新提交' : localVer,
                    hasUpdate: newer,
                    source: 'native-git',
                    commitHash: info.currentCommitHash,
                    branch: info.currentBranchName || DEFAULT_BRANCH,
                    remoteUrl: info.remoteUrl || DEFAULT_REPO_URL,
                    error: '',
                    checkedAt: Date.now(),
                };
                writeCheckCache(updateState);
                notify();
                return getUpdateState();
            }
        } catch {
            /* 忽略 */
        }

        updateState = {
            ...updateState,
            status: 'error',
            localVersion: localVer,
            hasUpdate: false,
            error: '无法连接更新源，请检查网络或稍后再试',
            checkedAt: Date.now(),
        };
        writeCheckCache(updateState);
        notify();
        return getUpdateState();
    })().finally(() => {
        inflightCheck = null;
    });

    return inflightCheck;
}

/* ------------------------------------------------------------------ */
/* 可选更新日志拉取（仅用户点开更新弹窗时按需加载，不增加启动开销）        */
/* ------------------------------------------------------------------ */

function sliceChangelogForVersion(md, targetVer) {
    if (!md) return '';
    const lines = String(md).split(/\r?\n/);
    const cleanVer = String(targetVer ?? '').replace(/^v/i, '');
    const headingRe = /^#{1,3}\s+.*$/;
    let start = -1;
    let end = lines.length;

    for (let i = 0; i < lines.length; i++) {
        if (headingRe.test(lines[i])) {
            if (start === -1) {
                if (!cleanVer || lines[i].includes(cleanVer)) {
                    start = i;
                }
            } else {
                end = i;
                break;
            }
        }
    }
    if (start === -1) {
        // 找不到对应版本号段落时取第一个标题段
        for (let i = 0; i < lines.length; i++) {
            if (headingRe.test(lines[i])) {
                if (start === -1) start = i;
                else {
                    end = i;
                    break;
                }
            }
        }
    }
    if (start === -1) return lines.slice(0, 12).join('\n').trim();
    return lines.slice(start, end).join('\n').trim();
}

async function loadUpdateNotes() {
    if (updateState.notesLoaded) return updateState.notes;
    if (notesPromise) return notesPromise;

    notesPromise = (async () => {
        const bust = Date.now().toString(36);
        // 1. 优先尝试拉取 CHANGELOG.md
        for (const url of [
            `https://raw.githubusercontent.com/${REPO_OWNER}/${REPO_NAME}/${DEFAULT_BRANCH}/CHANGELOG.md?t=${bust}`,
            `https://cdn.jsdelivr.net/gh/${REPO_OWNER}/${REPO_NAME}@${DEFAULT_BRANCH}/CHANGELOG.md`,
        ]) {
            try {
                const text = await fetchTextWithTimeout(url, 3800);
                const sliced = sliceChangelogForVersion(text, updateState.remoteVersion);
                if (sliced) {
                    updateState.notes = sliced;
                    updateState.notesLoaded = true;
                    return sliced;
                }
            } catch {
                /* 继续回退 */
            }
        }

        // 2. 回退尝试拉取 GitHub 最近提交记录
        try {
            const commits = await fetchJsonWithTimeout(
                `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/commits?sha=${DEFAULT_BRANCH}&per_page=5`,
                4000,
            );
            if (Array.isArray(commits) && commits.length > 0) {
                const lines = commits
                    .map(c => {
                        const sha = String(c?.sha ?? '').slice(0, 7);
                        const firstLine = String(c?.commit?.message ?? '').split(/\r?\n/)[0].trim();
                        return firstLine ? `• [${sha}] ${firstLine}` : '';
                    })
                    .filter(Boolean);
                if (lines.length > 0) {
                    updateState.notes = lines.join('\n');
                    updateState.notesLoaded = true;
                    return updateState.notes;
                }
            }
        } catch {
            /* 忽略 */
        }

        updateState.notes = '';
        updateState.notesLoaded = true;
        return '';
    })().finally(() => {
        notesPromise = null;
    });

    return notesPromise;
}

/* ------------------------------------------------------------------ */
/* 执行更新：100% 复用酒馆原生 POST /api/extensions/update & 重装兜底    */
/* ------------------------------------------------------------------ */

async function readErrorMessage(response) {
    try {
        const txt = (await response.text()).trim();
        return txt || response.statusText || `HTTP ${response.status}`;
    } catch {
        return response.statusText || `HTTP ${response.status}`;
    }
}

export async function performExtensionUpdate() {
    const ctx = getCtx();
    if (!ctx || typeof ctx.getRequestHeaders !== 'function') {
        throw new Error('未能连接酒馆服务，请刷新页面后重试');
    }

    const { externalId, isGlobal } = await resolveSelfExtension();
    if (isGlobal && !isCurrentUserAdmin()) {
        throw new Error('当前账号无管理员权限，无法更新全局扩展');
    }

    const res = await fetch('/api/extensions/update', {
        method: 'POST',
        headers: ctx.getRequestHeaders(),
        body: JSON.stringify({
            extensionName: externalId,
            global: isGlobal,
        }),
    });

    if (!res.ok) {
        const errText = await readErrorMessage(res);
        throw new Error(errText);
    }

    const data = await res.json();
    if (data?.isUpToDate) {
        updateState = {
            ...updateState,
            status: 'latest',
            hasUpdate: false,
            checkedAt: Date.now(),
        };
        writeCheckCache(updateState);
        notify();
        return { isUpToDate: true, shortCommitHash: String(data?.shortCommitHash ?? '') };
    }

    updateState = {
        ...updateState,
        status: 'latest',
        hasUpdate: false,
        checkedAt: Date.now(),
    };
    writeCheckCache(updateState);
    return {
        isUpToDate: false,
        shortCommitHash: String(data?.shortCommitHash ?? ''),
    };
}

export async function reinstallExtension() {
    const ctx = getCtx();
    if (!ctx || typeof ctx.getRequestHeaders !== 'function') {
        throw new Error('未能连接酒馆服务，请刷新页面后重试');
    }

    const { externalId, isGlobal } = await resolveSelfExtension();
    if (isGlobal && !isCurrentUserAdmin()) {
        throw new Error('当前账号无管理员权限，无法重装全局扩展');
    }

    let remoteUrl = updateState.remoteUrl || DEFAULT_REPO_URL;
    let branch = updateState.branch || DEFAULT_BRANCH;
    try {
        const info = await fetchNativeExtensionVersionInfo();
        if (info?.remoteUrl) remoteUrl = info.remoteUrl;
        if (info?.currentBranchName) branch = info.currentBranchName;
    } catch {
        /* 保留默认仓库地址 */
    }

    const delRes = await fetch('/api/extensions/delete', {
        method: 'POST',
        headers: ctx.getRequestHeaders(),
        body: JSON.stringify({
            extensionName: externalId,
            global: isGlobal,
        }),
    });
    if (!delRes.ok) {
        throw new Error(`卸载旧版本失败：${await readErrorMessage(delRes)}`);
    }

    const insRes = await fetch('/api/extensions/install', {
        method: 'POST',
        headers: ctx.getRequestHeaders(),
        body: JSON.stringify({
            url: remoteUrl,
            global: isGlobal,
            branch,
        }),
    });
    if (!insRes.ok) {
        throw new Error(`重新安装失败：${await readErrorMessage(insRes)}`);
    }

    updateState = {
        ...updateState,
        status: 'latest',
        hasUpdate: false,
        checkedAt: Date.now(),
    };
    writeCheckCache(updateState);
    return { remoteUrl, branch };
}

/* ------------------------------------------------------------------ */
/* 更新确认弹窗（#st-update-modal）                                     */
/* ------------------------------------------------------------------ */

function ensureUpdateModal() {
    if (modalEl && document.body.contains(modalEl)) return modalEl;
    modalEl = document.createElement('div');
    modalEl.id = MODAL_ID;
    modalEl.className = 'st-shell-root';
    modalEl.setAttribute('aria-hidden', 'true');
    modalEl.addEventListener('click', event => {
        if (event.target === modalEl && !updating) {
            closeUpdateModal();
            return;
        }
        const actEl = event.target.closest('[data-upd-act]');
        if (!actEl) return;
        const act = actEl.dataset.updAct;
        if (act === 'close') {
            if (!updating) closeUpdateModal();
        } else if (act === 'dismiss') {
            if (!updating) {
                dismissedForSession = true;
                notify();
                closeUpdateModal();
            }
        } else if (act === 'confirm-update') {
            void runModalUpdate(false);
        } else if (act === 'reinstall') {
            void runModalUpdate(true);
        } else if (act === 'reload-now') {
            clearTimeout(reloadTimer);
            window.location.reload();
        }
    });
    document.body.appendChild(modalEl);
    return modalEl;
}

function renderUpdateModal({ phase = 'confirm', message = '', errorDetail = '', showNotesLoading = false } = {}) {
    const el = ensureUpdateModal();
    const s = updateState;
    const verFrom = s.localVersion ? `v${s.localVersion.replace(/^v/i, '')}` : `v${FALLBACK_VERSION}`;
    const verTo = s.remoteVersion
        ? s.remoteVersion === '新提交'
            ? '最新版本'
            : `v${s.remoteVersion.replace(/^v/i, '')}`
        : '最新版本';

    let bodyExtra = '';
    if (phase === 'confirm') {
        const notesBlock = showNotesLoading
            ? `<div class="st-upd-notes is-loading"><i class="fa-solid fa-spinner fa-spin"></i> 正在获取更新说明…</div>`
            : s.notes
              ? `<div class="st-upd-notes"><div class="st-upd-notes-h">最近更新内容</div><pre class="st-upd-notes-pre">${esc(s.notes)}</pre></div>`
              : '';
        bodyExtra = `
            <div class="st-upd-vers">
                <span class="st-upd-ver-pill">当前 ${esc(verFrom)}</span>
                <i class="fa-solid fa-arrow-right st-upd-arrow"></i>
                <span class="st-upd-ver-pill is-new">最新 ${esc(verTo)}</span>
            </div>
            ${notesBlock}
            <p class="st-upd-tip">更新完成后将自动刷新页面，界面设置与世界书分组均会保留。</p>
        `;
    } else if (phase === 'running') {
        bodyExtra = `
            <div class="st-upd-progress">
                <i class="fa-solid fa-spinner fa-spin"></i>
                <span>${esc(message || '正在下载并应用更新，请稍候…')}</span>
            </div>
        `;
    } else if (phase === 'done') {
        bodyExtra = `
            <div class="st-upd-result is-ok">
                <i class="fa-solid fa-circle-check"></i>
                <span>${esc(message || '更新完成，3 秒后自动刷新页面…')}</span>
            </div>
        `;
    } else if (phase === 'uptodate') {
        bodyExtra = `
            <div class="st-upd-result is-ok">
                <i class="fa-solid fa-circle-check"></i>
                <span>${esc(message || '当前已是最新版本，无需更新。')}</span>
            </div>
        `;
    } else if (phase === 'error') {
        bodyExtra = `
            <div class="st-upd-result is-err">
                <i class="fa-solid fa-triangle-exclamation"></i>
                <span>更新失败，可能是网络异常或本地文件存在冲突。</span>
            </div>
            ${errorDetail ? `<pre class="st-upd-err-log">${esc(errorDetail)}</pre>` : ''}
            <p class="st-upd-tip">可点击「卸载并重装」重新安装最新版（界面设置与世界书分组不会丢失），或稍后在扩展管理中手动更新。</p>
        `;
    }

    let footHtml = '';
    if (phase === 'confirm') {
        footHtml = `
            <button type="button" class="st-upd-link" data-upd-act="dismiss">本次不再提示</button>
            <div class="st-upd-foot-btns">
                <button type="button" class="st-btn st-btn-ghost" data-upd-act="close">暂不更新</button>
                <button type="button" class="st-btn st-btn-primary" data-upd-act="confirm-update">
                    <i class="fa-solid fa-cloud-arrow-down"></i> 确认更新
                </button>
            </div>
        `;
    } else if (phase === 'running') {
        footHtml = `
            <span></span>
            <div class="st-upd-foot-btns">
                <button type="button" class="st-btn st-btn-ghost" disabled>正在执行…</button>
            </div>
        `;
    } else if (phase === 'done') {
        footHtml = `
            <span></span>
            <div class="st-upd-foot-btns">
                <button type="button" class="st-btn st-btn-primary" data-upd-act="reload-now">立即刷新页面</button>
            </div>
        `;
    } else if (phase === 'uptodate') {
        footHtml = `
            <span></span>
            <div class="st-upd-foot-btns">
                <button type="button" class="st-btn st-btn-primary" data-upd-act="close">知道了</button>
            </div>
        `;
    } else if (phase === 'error') {
        footHtml = `
            <button type="button" class="st-btn st-btn-danger" data-upd-act="reinstall">卸载并重装</button>
            <div class="st-upd-foot-btns">
                <button type="button" class="st-btn st-btn-ghost" data-upd-act="close">关闭</button>
                <button type="button" class="st-btn st-btn-primary" data-upd-act="confirm-update">重试更新</button>
            </div>
        `;
    }

    el.innerHTML = `
        <div class="st-upd-card" role="dialog" aria-modal="true" aria-label="BetterTavern UI 更新">
            <header class="st-upd-head">
                <div class="st-upd-title-wrap">
                    <span class="st-upd-ico"><i class="fa-solid fa-cloud-arrow-down"></i></span>
                    <h3>发现 BetterTavern UI 新版本</h3>
                </div>
                <button type="button" class="st-icon-btn" data-upd-act="close" title="关闭"${updating ? ' disabled' : ''}>
                    <i class="fa-solid fa-xmark"></i>
                </button>
            </header>
            <div class="st-upd-body">${bodyExtra}</div>
            <footer class="st-upd-foot">${footHtml}</footer>
        </div>
    `;
}

async function runModalUpdate(isReinstall) {
    if (updating) return;
    updating = true;
    renderUpdateModal({
        phase: 'running',
        message: isReinstall
            ? '正在重新安装最新版本，请勿关闭页面…'
            : '正在下载并应用更新，请稍候…',
    });

    try {
        if (isReinstall) {
            await reinstallExtension();
            updating = false;
            renderUpdateModal({
                phase: 'done',
                message: '已重新安装最新版本，3 秒后自动刷新页面…',
            });
            globalThis.toastr?.success?.('BetterTavern UI 已重装完成，即将刷新页面');
            clearTimeout(reloadTimer);
            reloadTimer = window.setTimeout(() => window.location.reload(), 3000);
            return;
        }

        const result = await performExtensionUpdate();
        updating = false;
        if (result.isUpToDate) {
            renderUpdateModal({
                phase: 'uptodate',
                message: '当前已是最新版本；若版本号未刷新，重新加载页面即可。',
            });
            globalThis.toastr?.info?.('BetterTavern UI 已是最新版本');
            return;
        }

        const suffix = result.shortCommitHash ? `（${result.shortCommitHash}）` : '';
        renderUpdateModal({
            phase: 'done',
            message: `已成功更新至最新版本${suffix}，3 秒后自动刷新页面…`,
        });
        globalThis.toastr?.success?.(`BetterTavern UI 更新成功${suffix}，即将刷新页面`);
        clearTimeout(reloadTimer);
        reloadTimer = window.setTimeout(() => window.location.reload(), 3000);
    } catch (err) {
        updating = false;
        log('更新失败:', err);
        renderUpdateModal({
            phase: 'error',
            errorDetail: err?.message || String(err),
        });
    }
}

export function openUpdateModal() {
    const el = ensureUpdateModal();
    modalOpen = true;
    el.classList.add('is-open');
    el.setAttribute('aria-hidden', 'false');

    const needNotes = !updateState.notesLoaded;
    renderUpdateModal({ phase: 'confirm', showNotesLoading: needNotes });

    if (needNotes) {
        void loadUpdateNotes().then(() => {
            if (modalOpen && !updating) {
                renderUpdateModal({ phase: 'confirm', showNotesLoading: false });
            }
        });
    }
}

export function closeUpdateModal() {
    if (!modalEl || updating) return;
    modalOpen = false;
    modalEl.classList.remove('is-open');
    modalEl.setAttribute('aria-hidden', 'true');
}

export function isUpdateModalOpen() {
    return modalOpen;
}

export function handleUpdaterModalBack() {
    if (!modalOpen) return false;
    if (!updating) closeUpdateModal();
    return true;
}

export function unmountUpdater() {
    clearTimeout(reloadTimer);
    reloadTimer = 0;
    modalOpen = false;
    updating = false;
    modalEl?.remove();
    modalEl = null;
}
