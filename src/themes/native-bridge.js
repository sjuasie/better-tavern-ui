/**
 * 酒馆原生主题同步桥（纯机制层，不含任何具体主题配色与 CSS）
 *
 * 职责：
 *   - 当激活的皮肤声明 capabilities.reader === true 且提供 buildNativeTheme(options) 时，
 *     在「全部界面（skinScope === 'all'）」模式下将主题对象写入酒馆原生主题列表并触发 #themes 切换；
 *   - 通过版本指纹（better-tavern-ui:native-theme-revs:v1）在插件升级后自动无损刷新已安装的内置原生主题；
 *   - 监听用户在酒馆原生设置中手动切换 #themes：若手动切离内置阅读主题，自动降级 skinScope 为 'shell'
 *     并记录新原主题（若切至另一内置阅读主题则平滑联动），避免阅读页与外壳状态分裂；
 *   - 切换前记忆原酒馆主题名（prefs.prevNativeTheme），切离「全部界面」或切至仅书架皮肤时自动无损还原；
 *   - 遵守 TauriTavern Panel Runtime 休眠兼容红线：仅在 #user-settings-block 已连接 DOM 时唤醒并 reconcile。
 */

import { getPrefs, setPref, getSkinOptions, patchSkinOptions } from '../shelf/prefs.js';
import { getCtx } from '../shelf/util.js';
import {
    getSkinById,
    isBuiltinNativeThemeName,
    matchSkinByNativeThemeName,
    resolveSkinOptions,
} from './registry.js';

export const MANAGED_NATIVE_THEME_NAME = 'BetterTavern UI';

const MIGRATION_FLAG_KEY = 'better-tavern-ui:native-theme-migrated:v2';
const NATIVE_THEME_REV_KEY = 'better-tavern-ui:native-theme-revs:v1';
const BUILTIN_CSS_HEADER_PREFIX = '/* BetterTavern Built-in Theme:';

let internalNativeSwitchDepth = 0;
let externalThemeChangeCb = null;
let nativeThemeListenerBound = false;
const upgradedInSession = new Map();

function hashText(str) {
    let h = 2166136261;
    const text = String(str ?? '');
    for (let i = 0; i < text.length; i += 1) {
        h ^= text.charCodeAt(i);
        h = Math.imul(h, 16777619);
    }
    return (h >>> 0).toString(36);
}

function getExpectedThemeRev(skinDesc, themeObj = null) {
    if (skinDesc?.nativeThemeRev !== undefined && skinDesc?.nativeThemeRev !== null) {
        return String(skinDesc.nativeThemeRev);
    }
    return hashText(themeObj?.custom_css ?? '');
}

function getCompositeRev(skinDesc, options, themeObj = null) {
    const baseRev = getExpectedThemeRev(skinDesc, themeObj);
    const variantId = String(options?.variant ?? skinDesc?.defaultOptions?.variant ?? '').trim();
    return `${skinDesc?.id || 'skin'}:${variantId || 'default'}:${baseRev}`;
}

function buildManagedThemePayload(skinDesc, options, { overrideName = '' } = {}) {
    if (typeof skinDesc?.buildNativeTheme !== 'function') return null;
    const raw = skinDesc.buildNativeTheme(options);
    if (!raw || typeof raw !== 'object') return null;
    const themeObj = { ...raw };
    const defaultExportName = String(raw.name || `BetterTavern - ${skinDesc.label}`);
    themeObj.name = overrideName ? String(overrideName).trim() : MANAGED_NATIVE_THEME_NAME;
    const expectedRev = getCompositeRev(skinDesc, options, themeObj);
    let css = String(themeObj.custom_css ?? '');
    if (css.includes('[btu-rev:')) {
        css = css.replace(/\[btu-rev:[^\]]*\]/g, `[btu-rev:${expectedRev}]`);
    } else {
        css = `${BUILTIN_CSS_HEADER_PREFIX} ${themeObj.name} [btu-rev:${expectedRev}] */\n${css}`;
    }
    themeObj.custom_css = css;
    return { themeObj, expectedRev, defaultExportName };
}

function resolveSkinNativeThemeName(skinDesc, options, { managed = true } = {}) {
    if (managed && typeof skinDesc?.buildNativeTheme === 'function') {
        return MANAGED_NATIVE_THEME_NAME;
    }
    if (typeof skinDesc?.getNativeThemeName === 'function') {
        const dynamicName = skinDesc.getNativeThemeName(options);
        if (dynamicName) return String(dynamicName);
    }
    if (skinDesc?.nativeThemeName) return String(skinDesc.nativeThemeName);
    if (typeof skinDesc?.buildNativeTheme === 'function') {
        return String(skinDesc.buildNativeTheme(options)?.name || '');
    }
    return '';
}

function isManagedOrLegacyTheme(name) {
    const val = String(name ?? '').trim();
    if (!val) return false;
    return val === MANAGED_NATIVE_THEME_NAME || isBuiltinNativeThemeName(val);
}

function readInstalledRevMap() {
    try {
        const raw = localStorage.getItem(NATIVE_THEME_REV_KEY);
        if (!raw) return {};
        const parsed = JSON.parse(raw);
        return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
    } catch {
        return {};
    }
}

function writeInstalledRev(themeName, rev) {
    if (!themeName || !rev) return;
    try {
        const map = readInstalledRevMap();
        if (map[themeName] === String(rev)) return;
        map[themeName] = String(rev);
        localStorage.setItem(NATIVE_THEME_REV_KEY, JSON.stringify(map));
    } catch {
        /* 忽略 */
    }
}

/** 唤醒 TauriTavern 休眠中的用户设置面板（兼容契约 #7：仅在 isConnected 为 true 时 reconcile） */
async function withHydratedUserSettings(fn) {
    const rt = globalThis.__TAURITAVERN_PANEL_RUNTIME__;
    const host = document.getElementById('user-settings-block');
    const slotId = host?.dataset?.ttRuntimeSlotId || 'panel:user-settings-block';
    const canWake = Boolean(rt && host?.isConnected && slotId && typeof rt.setVisible === 'function');
    let woke = false;

    if (canWake && (!document.getElementById('themes') || !document.getElementById('customCSS'))) {
        try {
            rt.setVisible(slotId, true);
            rt.reconcile?.();
            woke = true;
            const deadline = Date.now() + 480;
            while (!document.getElementById('themes') && Date.now() < deadline) {
                await new Promise(resolve => window.setTimeout(resolve, 30));
            }
        } catch {
            /* 忽略 */
        }
    }

    try {
        return await fn();
    } finally {
        if (
            woke &&
            host?.isConnected &&
            !host.classList.contains('openDrawer') &&
            !host.classList.contains('st-ws-hosted')
        ) {
            try {
                rt.setVisible(slotId, false);
                rt.reconcile?.();
            } catch {
                /* 忽略 */
            }
        }
    }
}

function getThemeSelectOptions() {
    const sel = document.getElementById('themes');
    if (!(sel instanceof HTMLSelectElement)) return [];
    return [...sel.options].map(o => String(o.value ?? '')).filter(Boolean);
}

function readCurrentNativeTheme(puMod, sel = document.getElementById('themes')) {
    return String(
        puMod?.power_user?.theme ||
            getCtx()?.powerUserSettings?.theme ||
            (sel instanceof HTMLSelectElement ? sel.value : '') ||
            '',
    ).trim();
}

async function getPowerUserMod() {
    try {
        return await import('/scripts/power-user.js');
    } catch {
        return null;
    }
}

function buildSavePayload(targetName, themeObj, puMod) {
    if (typeof puMod?.getThemeObject !== 'function') return themeObj;
    const base = puMod.getThemeObject(targetName);
    for (const k of Object.keys(themeObj)) {
        if (Object.hasOwn(base, k)) base[k] = themeObj[k];
    }
    base.name = targetName;
    return base;
}

async function saveThemeToServer(targetName, themeObj, puMod) {
    try {
        const ctx = getCtx();
        const payload = buildSavePayload(targetName, themeObj, puMod);
        const res = await fetch('/api/themes/save', {
            method: 'POST',
            headers: ctx?.getRequestHeaders ? ctx.getRequestHeaders() : { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
        });
        return Boolean(res.ok);
    } catch (err) {
        console.warn('[BetterTavern UI] 保存内置主题失败:', err);
        return false;
    }
}

const COLOR_THEME_VAR_MAP = [
    ['main_text_color', '--SmartThemeBodyColor'],
    ['italics_text_color', '--SmartThemeEmColor'],
    ['underline_text_color', '--SmartThemeUnderlineColor'],
    ['quote_text_color', '--SmartThemeQuoteColor'],
    ['blur_tint_color', '--SmartThemeBlurTintColor'],
    ['chat_tint_color', '--SmartThemeChatTintColor'],
    ['user_mes_blur_tint_color', '--SmartThemeUserMesBlurTintColor'],
    ['bot_mes_blur_tint_color', '--SmartThemeBotMesBlurTintColor'],
    ['shadow_color', '--SmartThemeShadowColor'],
    ['border_color', '--SmartThemeBorderColor'],
];

/**
 * 若当前激活的正是托管主题且未被用户彻底替换为其他自定义 CSS，实时同步配色变量与 custom_css，
 * 使单槽位「BetterTavern UI」在切换皮肤或深浅变体时无需刷新整页即刻生效。
 */
function applyLiveCustomCssIfBuiltIn(themeObj, puMod) {
    if (!themeObj?.name || typeof themeObj.custom_css !== 'string') return false;
    const pu = puMod?.power_user;
    if (pu && pu.theme !== themeObj.name) return false;
    const curCss = String(pu?.custom_css ?? '').trim();
    if (curCss && !curCss.startsWith(BUILTIN_CSS_HEADER_PREFIX)) return false;

    let changed = false;
    const rootStyle = document.documentElement?.style;
    for (const [propKey, cssVar] of COLOR_THEME_VAR_MAP) {
        const val = themeObj[propKey];
        if (typeof val !== 'string' || !val) continue;
        if (pu && pu[propKey] !== val) {
            pu[propKey] = val;
            changed = true;
        }
        if (rootStyle) {
            rootStyle.setProperty(cssVar, val);
            if (propKey === 'main_text_color') {
                const m = val.match(/\(([^)]+)\)/);
                const parts = m?.[1]?.split(',').map(s => s.trim()) || [];
                if (parts.length >= 3) {
                    rootStyle.setProperty('--SmartThemeCheckboxBgColorR', parts[0]);
                    rootStyle.setProperty('--SmartThemeCheckboxBgColorG', parts[1]);
                    rootStyle.setProperty('--SmartThemeCheckboxBgColorB', parts[2]);
                    if (parts[3] !== undefined) rootStyle.setProperty('--SmartThemeCheckboxBgColorA', parts[3]);
                }
            } else if (propKey === 'blur_tint_color') {
                document.querySelector('meta[name=theme-color]')?.setAttribute('content', val);
            }
        }
    }

    if (curCss === themeObj.custom_css.trim()) return changed;

    const textarea = document.getElementById('customCSS');
    if (textarea instanceof HTMLTextAreaElement) {
        textarea.value = themeObj.custom_css;
        textarea.dispatchEvent(new Event('input', { bubbles: true }));
    }

    if (pu && pu.custom_css !== themeObj.custom_css) {
        pu.custom_css = themeObj.custom_css;
    }
    const styleEl = document.getElementById('custom-style');
    if (styleEl && styleEl.textContent !== themeObj.custom_css) {
        styleEl.textContent = themeObj.custom_css;
    }
    return true;
}

async function ensureBuiltinThemeInstalled(skinDesc, options, { currentNativeTheme = '', puMod = null, overrideName = '' } = {}) {
    const built = buildManagedThemePayload(skinDesc, options, { overrideName });
    if (!built?.themeObj?.name) return { ok: false, themeObj: null, expectedRev: '' };
    const { themeObj, expectedRev } = built;
    const targetName = themeObj.name;
    const mod = puMod || (await getPowerUserMod());

    if (getThemeSelectOptions().includes(targetName)) {
        const recordedRev = readInstalledRevMap()[targetName];
        const activeCss = currentNativeTheme === targetName ? String(mod?.power_user?.custom_css ?? '') : '';
        const activeCssNeedsRev =
            currentNativeTheme === targetName &&
            activeCss.trimStart().startsWith(BUILTIN_CSS_HEADER_PREFIX) &&
            !activeCss.includes(`[btu-rev:${expectedRev}]`);

        if (recordedRev !== expectedRev || activeCssNeedsRev) {
            const saved = await saveThemeToServer(targetName, themeObj, mod);
            if (saved) {
                writeInstalledRev(targetName, expectedRev);
                upgradedInSession.set(targetName, { themeObj, expectedRev });
                if (currentNativeTheme === targetName) {
                    applyLiveCustomCssIfBuiltIn(themeObj, mod);
                }
            }
        }
        return { ok: true, themeObj, expectedRev };
    }

    // 1. 优先走酒馆原生 #ui_preset_import_file 管道：同步更新 power-user.js 私有 themes 数组 + 写盘 + 追加 #themes 选项
    const nativeInput = document.getElementById('ui_preset_import_file');
    if (nativeInput instanceof HTMLInputElement && typeof DataTransfer === 'function') {
        try {
            const themeFile = new File([JSON.stringify(themeObj, null, 2)], `${targetName}.json`, {
                type: 'application/json',
            });
            const dt = new DataTransfer();
            dt.items.add(themeFile);
            nativeInput.files = dt.files;
            internalNativeSwitchDepth += 1;
            try {
                nativeInput.dispatchEvent(new Event('change', { bubbles: true }));
            } finally {
                internalNativeSwitchDepth = Math.max(0, internalNativeSwitchDepth - 1);
            }

            const deadline = Date.now() + 4000;
            while (Date.now() < deadline) {
                if (getThemeSelectOptions().includes(targetName)) {
                    writeInstalledRev(targetName, expectedRev);
                    return { ok: true, themeObj, expectedRev };
                }
                await new Promise(resolve => window.setTimeout(resolve, 60));
            }
        } catch (err) {
            console.warn('[BetterTavern UI] 通过原生导入管道安装内置主题失败，尝试直接保存:', err);
        }
    }

    // 2. 兜底：直接调用 /api/themes/save
    const saved = await saveThemeToServer(targetName, themeObj, mod);
    if (!saved) return { ok: false, themeObj, expectedRev };

    const sel = document.getElementById('themes');
    if (sel instanceof HTMLSelectElement && ![...sel.options].some(o => o.value === targetName)) {
        const opt = document.createElement('option');
        opt.value = targetName;
        opt.textContent = targetName;
        sel.appendChild(opt);
    }
    writeInstalledRev(targetName, expectedRev);
    upgradedInSession.set(targetName, { themeObj, expectedRev });
    return { ok: true, themeObj, expectedRev };
}

async function switchNativeThemeTo(themeName) {
    if (!themeName) return false;
    const sel = document.getElementById('themes');
    const puMod = await getPowerUserMod();

    internalNativeSwitchDepth += 1;
    try {
        if (sel instanceof HTMLSelectElement && [...sel.options].some(o => o.value === themeName)) {
            try {
                const jq = globalThis.jQuery || globalThis.$;
                if (typeof jq === 'function') {
                    jq(sel).val(themeName).trigger('change');
                } else {
                    sel.value = themeName;
                    sel.dispatchEvent(new Event('change', { bubbles: true }));
                }
                const liveTheme = readCurrentNativeTheme(puMod, sel);
                if (!liveTheme || liveTheme === themeName) {
                    return true;
                }
            } catch (err) {
                console.warn('[BetterTavern UI] 触发 #themes 切换异常:', err);
            }
        }

        if (typeof puMod?.applyGlobalTheme === 'function') {
            try {
                puMod.applyGlobalTheme(themeName);
                return true;
            } catch (err) {
                console.warn('[BetterTavern UI] applyGlobalTheme 失败:', err);
            }
        }

        return false;
    } finally {
        internalNativeSwitchDepth = Math.max(0, internalNativeSwitchDepth - 1);
    }
}

let syncChain = Promise.resolve();

/**
 * 同步切换酒馆原生主题（完全由注册表驱动，不硬编码任何具体皮肤名）。
 */
export function syncNativeBuiltinTheme({ skin, skinScope, userAction = false, prevNativeTheme = '' } = {}) {
    let result = { switched: false, targetName: '' };
    syncChain = syncChain
        .catch(() => {})
        .then(async () => {
            const prefs = getPrefs();
            const curSkinId = skin ?? prefs.skin;
            const skinDesc = getSkinById(curSkinId);
            const curScope = (skinScope ?? prefs.skinScope) === 'shell' ? 'shell' : 'all';
            const wantsFullBuiltin = Boolean(
                skinDesc?.capabilities?.reader &&
                    typeof skinDesc.buildNativeTheme === 'function' &&
                    curScope === 'all',
            );

            await withHydratedUserSettings(async () => {
                const puMod = await getPowerUserMod();
                const sel = document.getElementById('themes');
                const currentNativeTheme = readCurrentNativeTheme(puMod, sel);

                if (wantsFullBuiltin) {
                    const options = resolveSkinOptions(skinDesc, getSkinOptions(skinDesc.id));
                    const targetName = resolveSkinNativeThemeName(skinDesc, options);
                    if (!targetName) return;

                    if (currentNativeTheme && !isManagedOrLegacyTheme(currentNativeTheme)) {
                        if (prefs.prevNativeTheme !== currentNativeTheme) {
                            setPref('prevNativeTheme', currentNativeTheme);
                        }
                    }

                    const { ok, themeObj, expectedRev } = await ensureBuiltinThemeInstalled(skinDesc, options, {
                        currentNativeTheme,
                        puMod,
                    });
                    if (ok && currentNativeTheme !== targetName) {
                        const switched = await switchNativeThemeTo(targetName);
                        if (switched) result = { switched: true, targetName };
                    }
                    // 若本会话更新过托管槽位主题，切换后再补同步实时配色与 CSS
                    if (ok && themeObj) {
                        const liveCss = String(puMod?.power_user?.custom_css ?? '');
                        if (
                            upgradedInSession.has(targetName) ||
                            (liveCss.trimStart().startsWith(BUILTIN_CSS_HEADER_PREFIX) &&
                                !liveCss.includes(`[btu-rev:${expectedRev}]`))
                        ) {
                            applyLiveCustomCssIfBuiltIn(themeObj, puMod);
                        }
                    }
                    return;
                }

                // 仅在用户主动切离「全部界面」且当前仍处于本插件内置主题时还原原主题
                if (userAction && isManagedOrLegacyTheme(currentNativeTheme)) {
                    const options = getThemeSelectOptions();
                    const saved = String(prevNativeTheme || getPrefs().prevNativeTheme || '').trim();
                    const restoreTarget =
                        (saved &&
                            !isManagedOrLegacyTheme(saved) &&
                            (options.length === 0 || options.includes(saved)) &&
                            saved) ||
                        options.find(n => /^Default\b/i.test(n) && !isManagedOrLegacyTheme(n)) ||
                        options.find(n => !isManagedOrLegacyTheme(n)) ||
                        '';
                    if (restoreTarget && restoreTarget !== currentNativeTheme) {
                        const switched = await switchNativeThemeTo(restoreTarget);
                        if (switched) result = { switched: true, targetName: restoreTarget };
                    }
                }
            });
            return result;
        });

    return syncChain;
}

/**
 * 启动期按版本指纹静默检查：仅当当前正启用支持阅读页的内置皮肤「全部界面」且版本指纹过期时
 * 才唤醒并无损刷新已安装的内置原生主题（正常启动零网络/零 DOM 唤醒）。
 */
export async function refreshBuiltinNativeThemeIfOutdated() {
    const prefs = getPrefs();
    const skinDesc = getSkinById(prefs.skin);
    if (
        !skinDesc?.capabilities?.reader ||
        prefs.skinScope === 'shell' ||
        typeof skinDesc.buildNativeTheme !== 'function'
    ) {
        return false;
    }

    const options = resolveSkinOptions(skinDesc, getSkinOptions(skinDesc.id));
    const targetName = MANAGED_NATIVE_THEME_NAME;
    const fastExpectedRev = getCompositeRev(skinDesc, options);
    if (fastExpectedRev && readInstalledRevMap()[targetName] === fastExpectedRev) {
        return false;
    }

    let updated = false;
    syncChain = syncChain
        .catch(() => {})
        .then(async () => {
            await withHydratedUserSettings(async () => {
                if (getThemeSelectOptions().length === 0) return;
                const puMod = await getPowerUserMod();
                const sel = document.getElementById('themes');
                const currentNativeTheme = String(
                    puMod?.power_user?.theme || (sel instanceof HTMLSelectElement ? sel.value : '') || '',
                ).trim();
                if (currentNativeTheme !== targetName) return;
                const { ok } = await ensureBuiltinThemeInstalled(skinDesc, options, {
                    currentNativeTheme,
                    puMod,
                });
                updated = ok;
            });
        });
    await syncChain;
    return updated;
}

function handleExternalNativeThemeChange(event) {
    if (internalNativeSwitchDepth > 0) return;
    const target = event.target;
    if (!(target instanceof HTMLSelectElement) || target.id !== 'themes') return;
    const selectedName = String(target.value || '').trim();
    if (!selectedName) return;

    const prefs = getPrefs();
    const curSkin = getSkinById(prefs.skin);
    if (!curSkin?.capabilities?.reader || prefs.skinScope === 'shell') return;
    const curOpts = resolveSkinOptions(curSkin, getSkinOptions(curSkin.id));
    if (resolveSkinNativeThemeName(curSkin, curOpts) === selectedName) return;

    const matched = matchSkinByNativeThemeName(selectedName);
    if (matched) {
        setPref('skin', matched.skin.id);
        if (matched.optionsPatch) {
            patchSkinOptions(matched.skin.id, matched.optionsPatch);
        }
    } else {
        setPref('prevNativeTheme', selectedName);
        setPref('skinScope', 'shell');
    }
    externalThemeChangeCb?.({ selectedName, matchedSkinId: matched?.skin?.id || '' });
}

/**
 * 监听用户在酒馆原生「用户设置」中手动更改 #themes：
 * 若从插件内置阅读主题切离，自动释放 body[data-rd-skin] 并同步 skinScope，消除阅读页状态分裂。
 */
export function installNativeThemeChangeListener({ onExternalThemeChange } = {}) {
    externalThemeChangeCb = typeof onExternalThemeChange === 'function' ? onExternalThemeChange : null;
    if (nativeThemeListenerBound) return;
    nativeThemeListenerBound = true;
    document.addEventListener('change', handleExternalNativeThemeChange, false);
}

export function uninstallNativeThemeChangeListener() {
    if (nativeThemeListenerBound) {
        document.removeEventListener('change', handleExternalNativeThemeChange, false);
        nativeThemeListenerBound = false;
    }
    externalThemeChangeCb = null;
}

export async function exportSkinAsNativeTheme({ skinId = getPrefs().skin, customName = '' } = {}) {
    const skinDesc = getSkinById(skinId);
    if (!skinDesc?.capabilities?.reader || typeof skinDesc.buildNativeTheme !== 'function') {
        return { ok: false, name: '', reason: '当前主题不包含酒馆阅读页独立包' };
    }
    const options = resolveSkinOptions(skinDesc, getSkinOptions(skinDesc.id));
    const previewBuild = buildManagedThemePayload(skinDesc, options);
    const targetName = String(customName || previewBuild?.defaultExportName || `BetterTavern - ${skinDesc.label}`).trim();
    let result = { ok: false, name: targetName };
    syncChain = syncChain
        .catch(() => {})
        .then(async () => {
            await withHydratedUserSettings(async () => {
                const puMod = await getPowerUserMod();
                const { ok } = await ensureBuiltinThemeInstalled(skinDesc, options, {
                    currentNativeTheme: readCurrentNativeTheme(puMod),
                    puMod,
                    overrideName: targetName,
                });
                if (ok) result = { ok: true, name: targetName };
            });
        });
    await syncChain;
    return result;
}

/** 老版本升级一次性迁移：若之前使用旧版「BetterTavern - *」主题名，统一收敛至单槽位「BetterTavern UI」 */
export async function migrateLegacyNativeThemeIfNeeded() {
    try {
        if (localStorage.getItem(MIGRATION_FLAG_KEY) === '1') return false;
    } catch {
        /* 忽略 */
    }

    const prefs = getPrefs();
    const skinDesc = getSkinById(prefs.skin);
    const isFullBuiltin = Boolean(skinDesc?.capabilities?.reader && prefs.skinScope !== 'shell');

    if (!isFullBuiltin) {
        try {
            localStorage.setItem(MIGRATION_FLAG_KEY, '1');
        } catch {
            /* 忽略 */
        }
        return false;
    }

    let migrated = false;
    await withHydratedUserSettings(async () => {
        if (getThemeSelectOptions().length === 0) return;
        await syncNativeBuiltinTheme({
            skin: skinDesc.id,
            skinScope: 'all',
            userAction: false,
        });
        migrated = true;
        try {
            localStorage.setItem(MIGRATION_FLAG_KEY, '1');
        } catch {
            /* 忽略 */
        }
    });

    return migrated;
}
