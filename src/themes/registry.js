/**
 * 皮肤唯一注册表 —— 新增内置皮肤只需在 themes/skins/<id>/ 新建模块并在此追加 1 行
 * 同时支持运行期通过 registerSkin() 注册扩展/实验皮肤包。
 */

import themeSkin from './skins/theme.js';
import lightSkin from './skins/light/index.js';
import paperSkin from './skins/paper/index.js';
import glassSkin from './skins/glass/index.js';
import catSkin from './skins/cat/index.js';
import animeSkin from './skins/anime/index.js';

const skins = new Map();
const changeListeners = new Set();

function normalizeVariantList(rawVariants) {
    if (!Array.isArray(rawVariants)) return [];
    const out = [];
    const seen = new Set();
    for (const v of rawVariants) {
        if (!v || typeof v !== 'object') continue;
        const id = String(v.id ?? '').trim();
        if (!id || !/^[a-z0-9_-]+$/i.test(id) || seen.has(id)) continue;
        seen.add(id);
        out.push({
            ...v,
            id,
            label: String(v.label ?? id).trim() || id,
        });
    }
    return out;
}

function normalizeFxPresets(rawFx) {
    if (!Array.isArray(rawFx)) return [];
    const out = [];
    const seen = new Set();
    for (const item of rawFx) {
        if (typeof item === 'string') {
            const id = item.trim();
            if (!id || seen.has(id)) continue;
            seen.add(id);
            out.push({ id, label: id });
            continue;
        }
        if (!item || typeof item !== 'object') continue;
        const id = String(item.id ?? '').trim();
        if (!id || !/^[a-z0-9_-]+$/i.test(id) || seen.has(id)) continue;
        seen.add(id);
        out.push({
            id,
            label: String(item.label ?? id).trim() || id,
            hint: item.hint ? String(item.hint) : '',
        });
    }
    return out;
}

function normalizeSkinDescriptor(raw) {
    if (!raw || typeof raw !== 'object') return null;
    const id = String(raw.id ?? '').trim();
    if (!id || !/^[a-z0-9_-]+$/i.test(id)) return null;
    const label = String(raw.label ?? id).trim() || id;
    const capabilities = {
        shell: Boolean(raw.capabilities?.shell),
        reader: Boolean(raw.capabilities?.reader),
        nativeSync: Boolean(raw.capabilities?.nativeSync ?? raw.capabilities?.reader),
    };
    const variants = normalizeVariantList(raw.variants);
    const fxPresets = normalizeFxPresets(raw.fxPresets);
    const defaultOptions =
        raw.defaultOptions && typeof raw.defaultOptions === 'object' ? { ...raw.defaultOptions } : {};
    if (variants.length > 0 && !defaultOptions.variant) {
        defaultOptions.variant = variants[0].id;
    }
    const defaultFx = typeof raw.defaultFx === 'string' && raw.defaultFx.trim() ? raw.defaultFx.trim() : 'none';
    if (fxPresets.length > 0 && defaultOptions.fx === undefined) {
        defaultOptions.fx = defaultFx;
    }
    return {
        ...raw,
        id,
        label,
        badge: String(raw.badge ?? '').trim(),
        locked: Boolean(raw.locked),
        lockedReason: String(raw.lockedReason ?? '该主题尚未完成，敬请期待').trim() || '该主题尚未完成，敬请期待',
        icon: String(raw.icon ?? 'fa-solid fa-palette'),
        description: String(raw.description ?? ''),
        category: String(raw.category ?? 'custom'),
        inTopbarCycle: !raw.locked && raw.inTopbarCycle !== false,
        surfaceStyle: String(raw.surfaceStyle ?? 'default'),
        iconSet: String(raw.iconSet ?? 'default'),
        variants,
        fxPresets,
        defaultFx,
        shelfLayout: raw.shelfLayout && typeof raw.shelfLayout === 'object' ? { ...raw.shelfLayout } : null,
        preview: raw.preview && typeof raw.preview === 'object' ? { ...raw.preview } : null,
        capabilities,
        defaultOptions,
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

export function getSkinById(id, { includeLocked = false } = {}) {
    const key = String(id ?? '');
    const hit = skins.get(key);
    if (hit && (includeLocked || !hit.locked)) return hit;
    return skins.get('theme') ?? [...skins.values()].find(s => !s.locked) ?? [...skins.values()][0] ?? null;
}

export function getNextSkinId(currentId) {
    const cycle = [...skins.values()].filter(s => s.inTopbarCycle && !s.locked);
    if (cycle.length === 0) return 'theme';
    const idx = cycle.findIndex(s => s.id === currentId);
    return cycle[(idx + 1 + cycle.length) % cycle.length].id;
}

export function getBuiltinNativeThemeNames() {
    const names = new Set(['BetterTavern UI']);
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
        return skinDesc.normalizeOptions(merged, storedOptions);
    }
    return merged;
}

// 内置皮肤注册顺序（同步决定设置页展示与顶栏循环顺序）
export function getSkinVariants(skinDesc) {
    return Array.isArray(skinDesc?.variants) ? skinDesc.variants : [];
}

export function resolveActiveVariant(skinDesc, rawOptions = {}) {
    const variants = getSkinVariants(skinDesc);
    if (!variants.length) return null;
    const vid = String(rawOptions?.variant ?? skinDesc?.defaultOptions?.variant ?? variants[0]?.id ?? '').trim();
    return variants.find(v => v.id === vid) || variants[0] || null;
}

export function resolveSkinFxPreset(skinDesc, rawOptions = {}, variant = null) {
    const presets = Array.isArray(skinDesc?.fxPresets) ? skinDesc.fxPresets : [];
    if (!presets.length) return 'none';
    const valid = new Set(presets.map(p => p.id));
    const cand = String(rawOptions?.fx ?? '').trim();
    if (cand && valid.has(cand)) return cand;
    const varFx = String(variant?.defaultFx ?? '').trim();
    if (varFx && valid.has(varFx)) return varFx;
    const defFx = String(skinDesc?.defaultFx ?? '').trim();
    if (defFx && valid.has(defFx)) return defFx;
    return 'none';
}

export function resolveSkinMeta(skinDesc, rawOptions = {}) {
    if (!skinDesc) {
        return {
            options: {},
            variant: null,
            fxPreset: 'none',
            label: '跟随主题',
            icon: 'fa-solid fa-palette',
            surfaceStyle: 'default',
            iconSet: 'default',
            shelfLayout: {},
            preview: {},
        };
    }
    const options = resolveSkinOptions(skinDesc, rawOptions);
    const variant = resolveActiveVariant(skinDesc, options);
    const fxPreset = resolveSkinFxPreset(skinDesc, options, variant);
    const label =
        typeof skinDesc.getLabel === 'function'
            ? skinDesc.getLabel(options, variant)
            : variant?.label
              ? `${skinDesc.label} · ${variant.label}`
              : skinDesc.label;
    const icon =
        typeof skinDesc.getIcon === 'function'
            ? skinDesc.getIcon(options, variant)
            : variant?.icon || skinDesc.icon || 'fa-solid fa-palette';
    const surfaceStyle = String(options.surfaceStyle || variant?.surfaceStyle || skinDesc.surfaceStyle || 'default');
    const iconSet = String(options.iconSet || variant?.iconSet || skinDesc.iconSet || 'default');
    const shelfLayout = { ...(skinDesc.shelfLayout || {}), ...(variant?.shelfLayout || {}) };
    const preview = { ...(skinDesc.preview || {}), ...(variant?.preview || {}) };
    return {
        options,
        variant,
        fxPreset,
        label,
        icon,
        surfaceStyle,
        iconSet,
        shelfLayout,
        preview,
    };
}

registerSkin(themeSkin);
registerSkin(lightSkin);
registerSkin(glassSkin);
registerSkin(paperSkin);
registerSkin(catSkin);
registerSkin(animeSkin);
