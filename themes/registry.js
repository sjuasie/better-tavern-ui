/**
 * 皮肤唯一注册表 —— 新增内置皮肤只需在 themes/skins/<id>/ 新建模块并在此追加 1 行
 * 同时支持运行期通过 registerSkin() 注册扩展/实验皮肤包。
 */

import themeSkin from './skins/theme.js';
import lightSkin from './skins/light/index.js';
import paperSkin from './skins/paper/index.js';
import glassSkin from './skins/glass/index.js';

const skins = new Map();
const changeListeners = new Set();

function normalizeSkinDescriptor(raw) {
    if (!raw || typeof raw !== 'object') return null;
    const id = String(raw.id ?? '').trim();
    if (!id || !/^[a-z0-9_-]+$/i.test(id)) return null;
    const label = String(raw.label ?? id).trim() || id;
    const capabilities = {
        shell: Boolean(raw.capabilities?.shell),
        reader: Boolean(raw.capabilities?.reader),
    };
    return {
        ...raw,
        id,
        label,
        icon: String(raw.icon ?? 'fa-solid fa-palette'),
        description: String(raw.description ?? ''),
        inTopbarCycle: raw.inTopbarCycle !== false,
        capabilities,
        defaultOptions:
            raw.defaultOptions && typeof raw.defaultOptions === 'object' ? { ...raw.defaultOptions } : {},
        controls: Array.isArray(raw.controls) ? raw.controls : [],
    };
}

function notifyRegistryChange() {
    for (const fn of [...changeListeners]) {
        try {
            fn();
        } catch {
            /* 忽略 */
        }
    }
}

/**
 * 注册一套皮肤描述符（可供内置模块或外部扩展主题调用）。
 */
export function registerSkin(descriptor, { replace = true } = {}) {
    const normalized = normalizeSkinDescriptor(descriptor);
    if (!normalized) {
        console.warn('[BetterTavern UI] 无效的皮肤描述符，已忽略:', descriptor);
        return false;
    }
    if (!replace && skins.has(normalized.id)) return false;
    skins.set(normalized.id, normalized);
    notifyRegistryChange();
    return true;
}

/**
 * 注销一套非默认皮肤。
 */
export function unregisterSkin(id) {
    if (!id || id === 'theme' || !skins.has(id)) return false;
    skins.delete(id);
    notifyRegistryChange();
    return true;
}

export function onRegistryChange(fn) {
    changeListeners.add(fn);
    return () => changeListeners.delete(fn);
}

export function getAllSkins() {
    return [...skins.values()];
}

export function hasSkin(id) {
    return skins.has(String(id ?? ''));
}

export function getSkinById(id) {
    const key = String(id ?? '');
    return skins.get(key) ?? skins.get('theme') ?? [...skins.values()][0] ?? null;
}

export function getNextSkinId(currentId) {
    const cycle = [...skins.values()].filter(s => s.inTopbarCycle);
    if (cycle.length === 0) return 'theme';
    const idx = cycle.findIndex(s => s.id === currentId);
    return cycle[(idx + 1 + cycle.length) % cycle.length].id;
}

export function getBuiltinNativeThemeNames() {
    const names = new Set();
    for (const skin of skins.values()) {
        if (!skin.capabilities?.reader) continue;
        if (skin.nativeThemeName) names.add(skin.nativeThemeName);
        if (Array.isArray(skin.nativeThemeNames)) {
            for (const n of skin.nativeThemeNames) {
                if (n) names.add(String(n));
            }
        }
    }
    return names;
}

export function isBuiltinNativeThemeName(name) {
    return getBuiltinNativeThemeNames().has(String(name ?? ''));
}

export function matchSkinByNativeThemeName(name) {
    const target = String(name ?? '').trim();
    if (!target) return null;
    for (const skin of skins.values()) {
        if (!skin.capabilities?.reader) continue;
        if (typeof skin.matchNativeThemeOptions === 'function') {
            const patch = skin.matchNativeThemeOptions(target);
            if (patch) return { skin, optionsPatch: patch };
        }
        if (skin.nativeThemeName === target) {
            return { skin, optionsPatch: null };
        }
        if (Array.isArray(skin.nativeThemeNames) && skin.nativeThemeNames.includes(target)) {
            return { skin, optionsPatch: null };
        }
    }
    return null;
}

export function findSkinByNativeThemeName(name) {
    return matchSkinByNativeThemeName(name)?.skin ?? null;
}

/**
 * 合并皮肤默认配置与用户已存储的覆盖项（保证返回干净副本）。
 */
export function resolveSkinOptions(skinDesc, storedOptions = null) {
    const defaults = skinDesc?.defaultOptions ?? {};
    const merged = { ...defaults };
    if (storedOptions && typeof storedOptions === 'object' && !Array.isArray(storedOptions)) {
        for (const [k, v] of Object.entries(storedOptions)) {
            if (Object.hasOwn(defaults, k)) {
                const defVal = defaults[k];
                if (typeof defVal === 'boolean') merged[k] = Boolean(v);
                else if (typeof defVal === 'number') {
                    const n = Number(v);
                    if (Number.isFinite(n)) merged[k] = n;
                } else if (typeof defVal === 'string') {
                    if (typeof v === 'string' && v.length > 0) merged[k] = v;
                }
            }
        }
    }
    if (typeof skinDesc?.normalizeOptions === 'function') {
        return skinDesc.normalizeOptions(merged);
    }
    return merged;
}

// 内置皮肤注册顺序（同步决定设置页展示与顶栏循环顺序）
registerSkin(themeSkin);
registerSkin(lightSkin);
registerSkin(paperSkin);
registerSkin(glassSkin);
