/**
 * 酒馆原生主题同步桥（纯机制层，不含任何具体主题配色与 CSS）
 *
 * 职责：
 *   - 当激活的皮肤声明 capabilities.reader === true 且提供 buildNativeTheme(options) 时，
 *     在「全部界面（skinScope === 'all'）」模式下将主题对象写入酒馆原生主题列表并触发 #themes 切换；
 *   - 切换前记忆原酒馆主题名（prefs.prevNativeTheme），切离「全部界面」或切至仅书架皮肤时自动无损还原；
 *   - 遵守 TauriTavern Panel Runtime 休眠兼容红线：仅在 #user-settings-block 已连接 DOM 时唤醒并 reconcile。
 */

import { getPrefs, setPref, getSkinOptions } from '../shelf/prefs.js';
import { getCtx } from '../shelf/util.js';
import { getSkinById, isBuiltinNativeThemeName, resolveSkinOptions } from './registry.js';

const MIGRATION_FLAG_KEY = 'better-tavern-ui:native-theme-migrated:v1';

/** 唤醒 TauriTavern 休眠中的用户设置面板（兼容契约 #7：仅在 isConnected 为 true 时 reconcile） */
async function withHydratedUserSettings(fn) {
    const rt = globalThis.__TAURITAVERN_PANEL_RUNTIME__;
    const host = document.getElementById('user-settings-block');
    const canWake = Boolean(rt && host?.isConnected && typeof rt.setVisible === 'function');
    let woke = false;

    if (canWake && !document.getElementById('themes')) {
        try {
            rt.setVisible('user-settings-block', true);
            rt.reconcile?.();
            woke = true;
            await new Promise(resolve => window.setTimeout(resolve, 40));
        } catch {
            /* 忽略 */
        }
    }

    try {
        return await fn();
    } finally {
        if (woke && host?.isConnected && !host.classList.contains('openDrawer')) {
            try {
                rt.setVisible('user-settings-block', false);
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

async function getPowerUserMod() {
    try {
        return await import('/scripts/power-user.js');
    } catch {
        return null;
    }
}

async function ensureBuiltinThemeInstalled(skinDesc, options) {
    if (typeof skinDesc?.buildNativeTheme !== 'function') return false;
    const themeObj = skinDesc.buildNativeTheme(options);
    if (!themeObj?.name) return false;
    const targetName = themeObj.name;

    if (getThemeSelectOptions().includes(targetName)) {
        return true;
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
            nativeInput.dispatchEvent(new Event('change', { bubbles: true }));

            const deadline = Date.now() + 4000;
            while (Date.now() < deadline) {
                if (getThemeSelectOptions().includes(targetName)) {
                    return true;
                }
                await new Promise(resolve => window.setTimeout(resolve, 60));
            }
        } catch (err) {
            console.warn('[BetterTavern UI] 通过原生导入管道安装内置主题失败，尝试直接保存:', err);
        }
    }

    // 2. 兜底：直接调用 /api/themes/save
    try {
        const ctx = getCtx();
        const puMod = await getPowerUserMod();
        const payload =
            typeof puMod?.getThemeObject === 'function'
                ? (() => {
                      const base = puMod.getThemeObject(targetName);
                      for (const k of Object.keys(themeObj)) {
                          if (Object.hasOwn(base, k)) base[k] = themeObj[k];
                      }
                      base.name = targetName;
                      return base;
                  })()
                : themeObj;

        const res = await fetch('/api/themes/save', {
            method: 'POST',
            headers: ctx?.getRequestHeaders ? ctx.getRequestHeaders() : { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
        });
        if (!res.ok) return false;

        const sel = document.getElementById('themes');
        if (sel instanceof HTMLSelectElement && ![...sel.options].some(o => o.value === targetName)) {
            const opt = document.createElement('option');
            opt.value = targetName;
            opt.textContent = targetName;
            sel.appendChild(opt);
        }
        return true;
    } catch (err) {
        console.warn('[BetterTavern UI] 兜底保存内置主题失败:', err);
        return false;
    }
}

async function switchNativeThemeTo(themeName) {
    if (!themeName) return false;
    const sel = document.getElementById('themes');
    const puMod = await getPowerUserMod();

    if (sel instanceof HTMLSelectElement && [...sel.options].some(o => o.value === themeName)) {
        try {
            const jq = globalThis.jQuery || globalThis.$;
            if (typeof jq === 'function') {
                jq(sel).val(themeName).trigger('change');
            } else {
                sel.value = themeName;
                sel.dispatchEvent(new Event('change', { bubbles: true }));
            }
            if (!puMod?.power_user || puMod.power_user.theme === themeName) {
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
}

let syncChain = Promise.resolve();

/**
 * 同步切换酒馆原生主题（完全由注册表驱动，不硬编码任何具体皮肤名）。
 */
export function syncNativeBuiltinTheme({ skin, skinScope, userAction = false } = {}) {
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
                const currentNativeTheme = String(
                    puMod?.power_user?.theme || (sel instanceof HTMLSelectElement ? sel.value : '') || '',
                ).trim();

                if (wantsFullBuiltin) {
                    const options = resolveSkinOptions(skinDesc, getSkinOptions(skinDesc.id));
                    const targetName = skinDesc.nativeThemeName || skinDesc.buildNativeTheme(options)?.name || '';
                    if (!targetName) return;

                    if (currentNativeTheme && !isBuiltinNativeThemeName(currentNativeTheme)) {
                        if (prefs.prevNativeTheme !== currentNativeTheme) {
                            setPref('prevNativeTheme', currentNativeTheme);
                        }
                    }

                    const installed = await ensureBuiltinThemeInstalled(skinDesc, options);
                    if (installed && currentNativeTheme !== targetName) {
                        await switchNativeThemeTo(targetName);
                    }
                    return;
                }

                // 仅在用户主动切离「全部界面」且当前仍处于本插件内置主题时还原原主题
                if (userAction && isBuiltinNativeThemeName(currentNativeTheme)) {
                    const options = getThemeSelectOptions();
                    const saved = String(getPrefs().prevNativeTheme || '').trim();
                    const restoreTarget =
                        (saved && !isBuiltinNativeThemeName(saved) && options.includes(saved) && saved) ||
                        (options.includes('Default') && 'Default') ||
                        options.find(n => !isBuiltinNativeThemeName(n)) ||
                        '';
                    if (restoreTarget && restoreTarget !== currentNativeTheme) {
                        await switchNativeThemeTo(restoreTarget);
                    }
                }
            });
        });

    return syncChain;
}

/** 老版本升级一次性迁移：若之前已开启带阅读页能力的内置主题全开启模式，自动迁移为原生主题 */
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
