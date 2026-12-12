/**
 * 内置皮肤 · 液态玻璃（仅书架 / 设置工作台外壳，可自由换色与切换明暗通透质感）
 *
 * 光学灵感融合 greyd097/yzrt（纯CSS液态玻璃 / CSS水滴 / Gemini UI）与 Apple Liquid Glass：
 *   - 雕塑感高饱和环境光池 + 清晰建筑微网格底板，使浅色与深色模式下的折射高光同样耀眼分明；
 *   - 真正高通透玻璃体（低不透明度 + 高饱和 backdrop-filter）+ 双向对角锐利折射高光 + 次级宽幅色散光带 + 45° 斜角光泽釉层；
 *   - 全面覆盖书架、顶栏、侧栏、设置页、全部 9 个酒馆寄宿设置面板、世界书工作室、滑块、输入凹槽与原生弹窗；
 *   - 严格遵守社区兼容红线：仅作用于书架与外壳，绝不给 #st-rail / .st-rail-drawers / html / body 加 filter 或 backdrop-filter。
 */

import {
    clamp,
    normalizeHex,
    hexToRgb,
    rgbToHsl,
    hslToHex,
    mixHex,
    rgba,
    ensureContrast,
    pickOnColor,
} from '../../color-utils.js';

const GLASS_PRESETS = [
    {
        id: 'glacier',
        label: '冰晶银白',
        title: '经典冷银冰玻 · 清晰建筑网格与清冽水蓝折光',
        tone: 'light',
        color: '#5a9be6',
        secondary: '#86d2f5',
        swatch: 'linear-gradient(135deg, #e7f0fb 0%, #6ba8ec 100%)',
        accent: '#2c6ec4',
    },
    {
        id: 'celadon',
        label: '汝窑天青',
        title: '宋瓷青玉玻璃 · 清透冷釉碧青与薄荷光池',
        tone: 'light',
        color: '#349c98',
        secondary: '#7ee0c8',
        swatch: 'linear-gradient(135deg, #d8f1ee 0%, #3ca6a0 100%)',
        accent: '#1e7675',
    },
    {
        id: 'sakura',
        label: '暮樱琉璃',
        title: '雾粉樱花玻璃 · 淡绯与薰衣草紫双色折光',
        tone: 'light',
        color: '#d96c92',
        secondary: '#b394f4',
        swatch: 'linear-gradient(135deg, #f8e1eb 0%, #d97398 100%)',
        accent: '#ae3c67',
    },
    {
        id: 'amber',
        label: '琥珀晨光',
        title: '香槟蜜金玻璃 · 暖琥珀与落日杏橙流光',
        tone: 'light',
        color: '#d48a38',
        secondary: '#f2b86e',
        swatch: 'linear-gradient(135deg, #f7e9d4 0%, #d99142 100%)',
        accent: '#9c5a14',
    },
    {
        id: 'wisteria',
        label: '烟紫雾岚',
        title: '丁香棱镜玻璃 · 烟紫与晴空蓝虹彩折射',
        tone: 'light',
        color: '#7c6ee0',
        secondary: '#6bb4fa',
        swatch: 'linear-gradient(135deg, #e7e2fa 0%, #8375e3 100%)',
        accent: '#5445b5',
    },
    {
        id: 'abyss',
        label: '深海曜石',
        title: '深邃蓝黑烟熏琉璃 · 冰青极光高光边',
        tone: 'dark',
        color: '#5ca7ff',
        secondary: '#36d9cc',
        swatch: 'linear-gradient(135deg, #13223a 0%, #4b94ec 100%)',
        accent: '#74beff',
    },
    {
        id: 'nebula',
        label: '极夜紫晶',
        title: '暗夜紫水晶琉璃 · 绯雾与紫晶锐利折光',
        tone: 'dark',
        color: '#a880ff',
        secondary: '#e876b8',
        swatch: 'linear-gradient(135deg, #1c1434 0%, #9b70f5 100%)',
        accent: '#bf9eff',
    },
    {
        id: 'pine',
        label: '松烟墨翠',
        title: '深墨翡翠琉璃 · 暖金与青玉微光折射',
        tone: 'dark',
        color: '#46c9a0',
        secondary: '#d6ae68',
        swatch: 'linear-gradient(135deg, #0f2420 0%, #3eb590 100%)',
        accent: '#5fdab3',
    },
];

const PRESET_BY_ID = new Map(GLASS_PRESETS.map(p => [p.id, p]));

const FROST_PROFILES = {
    clear: { blur: '8px', blurLg: '14px', sat: '1.95', alphaShift: -0.09 },
    balanced: { blur: '14px', blurLg: '22px', sat: '1.85', alphaShift: 0 },
    frosted: { blur: '22px', blurLg: '30px', sat: '1.7', alphaShift: 0.14 },
};

function deriveSecondaryHex(baseHex, preset) {
    if (preset && preset.secondary) return preset.secondary;
    const hsl = rgbToHsl(hexToRgb(baseHex));
    const shiftedH = (hsl.h + 34) % 360;
    const s = clamp(hsl.s * 0.94 + 0.08, 0.34, 0.88);
    const l = clamp(hsl.l * 0.92 + 0.08, 0.42, 0.78);
    return hslToHex(shiftedH, s, l);
}

function buildGlassPalette(options) {
    const preset = PRESET_BY_ID.get(options.preset) || null;
    const tone = options.tone === 'dark' ? 'dark' : 'light';
    const isLight = tone === 'light';
    const baseHex = normalizeHex(options.color, preset?.color || '#5a9be6');
    const secHex = deriveSecondaryHex(baseHex, preset);
    const baseHsl = rgbToHsl(hexToRgb(baseHex));
    const secHsl = rgbToHsl(hexToRgb(secHex));
    const frost = FROST_PROFILES[options.frost] || FROST_PROFILES.balanced;

    const h = baseHsl.h;
    const sRaw = baseHsl.s;

    if (isLight) {
        /* 浅色晶透的核心光学法则：
         * 底板不能接近纯白（否则纯白折射高光隐身），需要 L≈0.855 的带色雕塑画布 + 高饱和液态光池 + 清晰建筑网格，
         * 再叠加低不透明度（0.24–0.40）玻璃体与纯白双向折射高光边，即可呈现一眼惊艳的经典液态玻璃！ */
        const satCanvas = clamp(sRaw * 0.42 + 0.08, 0.14, 0.38);
        const canvasSolid = hslToHex(h, satCanvas, 0.865);
        const canvasDeep = hslToHex((h + 10) % 360, clamp(satCanvas * 1.15, 0.16, 0.42), 0.815);
        const cardSolidFallback = hslToHex(h, clamp(satCanvas * 0.45, 0.06, 0.18), 0.955);
        const inputSolidFallback = hslToHex(h, clamp(satCanvas * 0.72, 0.1, 0.28), 0.9);

        const accentSeed = preset?.tone === 'light' && preset.accent
            ? preset.accent
            : hslToHex(h, clamp(Math.max(sRaw, 0.48), 0.42, 0.84), 0.4);
        const accent = ensureContrast(accentSeed, canvasSolid, 4.2, true);
        const accentFg = ensureContrast(accent, canvasDeep, 5.0, true);
        const primary = ensureContrast(accentSeed, '#ffffff', 3.8, true);
        const primaryHover = mixHex(primary, '#000000', 0.13);
        const primaryFg = pickOnColor(primary, '#111622', '#ffffff');

        const fg = hslToHex(h, clamp(satCanvas * 0.72, 0.1, 0.24), 0.125);
        const fg2 = hslToHex(h, clamp(satCanvas * 0.62, 0.08, 0.22), 0.29);
        const fg3 = hslToHex(h, clamp(satCanvas * 0.5, 0.06, 0.2), 0.43);

        const tintInk = hslToHex(h, clamp(sRaw * 0.55 + 0.1, 0.16, 0.46), 0.26);
        const orb1 = hslToHex(h, clamp(Math.max(sRaw * 0.95, 0.55), 0.48, 0.88), 0.66);
        const orb2 = hslToHex(secHsl.h, clamp(Math.max(secHsl.s * 0.92, 0.52), 0.44, 0.86), 0.7);
        const orb3 = hslToHex((h + 205) % 360, clamp(sRaw * 0.62 + 0.12, 0.24, 0.62), 0.75);

        const aPanel = clamp(0.32 + frost.alphaShift, 0.2, 0.56);
        const aCard = clamp(0.36 + frost.alphaShift, 0.24, 0.6);
        const aPill = clamp(0.28 + frost.alphaShift * 0.8, 0.16, 0.52);
        const aInput = clamp(0.34 + frost.alphaShift * 0.8, 0.22, 0.56);
        const aPop = clamp(0.58 + frost.alphaShift * 0.7, 0.44, 0.78);
        const aModal = clamp(0.64 + frost.alphaShift * 0.6, 0.5, 0.82);

        const vars = {
            '--sh-bg-solid': canvasSolid,
            '--sh-bg-rail': rgba('#ffffff', aPanel),
            '--sh-bg-side': rgba('#ffffff', clamp(aPanel - 0.03, 0.18, 0.52)),
            '--sh-bg-main': canvasSolid,
            '--sh-bg-card': rgba('#ffffff', aCard),
            '--sh-bg-card-hover': rgba('#ffffff', clamp(aCard + 0.18, 0.42, 0.76)),
            '--sh-bg-input': rgba('#ffffff', aInput),

            '--sh-fg': fg,
            '--sh-fg2': fg2,
            '--sh-fg3': fg3,

            '--sh-line': rgba(tintInk, 0.16),
            '--sh-line-strong': rgba(tintInk, 0.28),
            '--sh-hover': rgba('#ffffff', 0.42),
            '--sh-inset-hi': 'rgba(255, 255, 255, 0.96)',

            '--sh-accent': accent,
            '--sh-accent-fg': accentFg,
            '--sh-ring': rgba(accent, 0.34),
            '--sh-sel-bg': rgba(accent, 0.17),
            '--sh-sel-line': rgba(accent, 0.52),
            '--sh-sel-fg': fg,

            '--sh-primary': primary,
            '--sh-primary-fg': primaryFg,
            '--sh-primary-hover': primaryHover,

            '--sh-danger': '#c92a39',
            '--sh-danger-bg': 'rgba(201, 42, 57, 0.15)',
            '--sh-danger-line': 'rgba(201, 42, 57, 0.42)',
            '--sh-warn': '#a95b0f',

            '--sh-shadow-xs': `0 3px 9px ${rgba(tintInk, 0.14)}, inset 1.5px -1.5px 1px -0.5px rgba(255, 255, 255, 0.95), inset -1.5px 1.5px 1px -0.5px rgba(255, 255, 255, 0.86)`,
            '--sh-shadow-sm': `0 8px 22px ${rgba(tintInk, 0.18)}, inset 2px -2px 1.5px -0.5px rgba(255, 255, 255, 0.98), inset -2px 2px 1.5px -0.5px rgba(255, 255, 255, 0.9)`,
            '--sh-shadow-md': `0 16px 40px ${rgba(tintInk, 0.24)}, inset 2px -2px 1.5px -0.5px rgba(255, 255, 255, 1), inset -2px 2px 1.5px -0.5px rgba(255, 255, 255, 0.92)`,
            '--sh-backdrop': rgba(tintInk, 0.32),

            /* 液态玻璃专属光学令牌（浅色高通透高折光版） */
            '--gl-blur': frost.blur,
            '--gl-blur-lg': frost.blurLg,
            '--gl-sat': frost.sat,
            '--gl-bright': '1.06',
            '--gl-canvas-base': canvasSolid,
            '--gl-canvas-deep': canvasDeep,
            '--gl-canvas-wallpaper-veil': rgba(canvasSolid, 0.34),
            '--gl-orb-1': rgba(orb1, 0.64),
            '--gl-orb-2': rgba(orb2, 0.58),
            '--gl-orb-3': rgba(orb3, 0.46),
            '--gl-beam': 'rgba(255, 255, 255, 0.48)',
            '--gl-grid-line': rgba(tintInk, 0.165),
            '--gl-grid-hi': 'rgba(255, 255, 255, 0.46)',

            '--gl-surface': rgba('#ffffff', aCard),
            '--gl-surface-sub': rgba('#ffffff', clamp(aCard - 0.12, 0.14, 0.44)),
            '--gl-surface-strong': rgba('#ffffff', aPop),
            '--gl-surface-modal': rgba(cardSolidFallback, aModal),
            '--gl-surface-rail': rgba('#ffffff', clamp(aPanel + 0.04, 0.24, 0.58)),
            '--gl-surface-mob-hub': rgba(cardSolidFallback, 0.88),
            '--gl-pill-bg': rgba('#ffffff', aPill),
            '--gl-pill-hover': rgba('#ffffff', clamp(aPill + 0.24, 0.44, 0.78)),
            '--gl-pill-active': rgba('#ffffff', clamp(aPill + 0.34, 0.56, 0.86)),
            '--gl-input-bg': rgba('#ffffff', aInput),
            '--gl-input-focus': rgba('#ffffff', clamp(aInput + 0.24, 0.52, 0.82)),
            '--gl-track-bg': rgba(tintInk, 0.22),
            '--gl-thumb-core': rgba(accent, 0.26),

            '--gl-border': 'rgba(255, 255, 255, 0.88)',
            '--gl-border-outer': rgba(tintInk, 0.26),
            '--gl-sheen-hi': 'rgba(255, 255, 255, 0.86)',
            '--gl-sheen-mid': 'rgba(255, 255, 255, 0.44)',
            '--gl-sheen-soft': 'rgba(255, 255, 255, 0.36)',

            /* 经典 yzrt 纯CSS液态玻璃双向折射边缘：双角锐光 + 宽幅色散 + 内折暗线 + 有色悬浮影 */
            '--gl-refract-pill': [
                'inset 2px -2px 1.5px -0.5px rgba(255, 255, 255, 1)',
                'inset -2px 2px 1.5px -0.5px rgba(255, 255, 255, 0.96)',
                'inset 7px -7px 3px -6px rgba(255, 255, 255, 0.86)',
                'inset -7px 7px 3px -6px rgba(255, 255, 255, 0.78)',
                `inset 0 0 2px ${rgba(tintInk, 0.44)}`,
                `0 6px 16px ${rgba(tintInk, 0.2)}`,
            ].join(', '),
            '--gl-refract-pill-hover': [
                'inset 2.5px -2.5px 1.5px -0.5px rgba(255, 255, 255, 1)',
                'inset -2.5px 2.5px 1.5px -0.5px rgba(255, 255, 255, 1)',
                'inset 8px -8px 3px -6px rgba(255, 255, 255, 0.94)',
                'inset -8px 8px 3px -6px rgba(255, 255, 255, 0.86)',
                `inset 0 0 2px ${rgba(accent, 0.56)}`,
                `0 9px 22px ${rgba(tintInk, 0.24)}`,
            ].join(', '),
            '--gl-refract-panel': [
                'inset 2px -2px 1.5px -0.5px rgba(255, 255, 255, 0.98)',
                'inset -2px 2px 1.5px -0.5px rgba(255, 255, 255, 0.9)',
                'inset 8px -8px 4px -7px rgba(255, 255, 255, 0.76)',
                'inset -8px 8px 4px -7px rgba(255, 255, 255, 0.66)',
                `inset 0 0 2px ${rgba(tintInk, 0.34)}`,
                `0 12px 32px ${rgba(tintInk, 0.2)}`,
            ].join(', '),
            '--gl-refract-inset': [
                `inset 0 2px 6px ${rgba(tintInk, 0.16)}`,
                'inset 0 -1.5px 1.5px rgba(255, 255, 255, 0.92)',
                'inset 1.5px 0 1.5px rgba(255, 255, 255, 0.62)',
                `0 1px 0 rgba(255, 255, 255, 0.75)`,
            ].join(', '),
            '--gl-refract-card': [
                'inset 2px -2px 1.5px -0.5px rgba(255, 255, 255, 0.95)',
                'inset -2px 2px 1.5px -0.5px rgba(255, 255, 255, 0.86)',
                `inset 0 0 2px ${rgba(tintInk, 0.34)}`,
                `0 8px 20px ${rgba(tintInk, 0.18)}`,
            ].join(', '),
            '--gl-refract-card-hover': [
                'inset 2.5px -2.5px 1.5px -0.5px rgba(255, 255, 255, 1)',
                'inset -2.5px 2.5px 1.5px -0.5px rgba(255, 255, 255, 0.96)',
                `inset 0 0 2px ${rgba(accent, 0.56)}`,
                `0 14px 32px ${rgba(tintInk, 0.26)}`,
            ].join(', '),
            '--gl-refract-primary': [
                'inset 2px -2px 1.5px -0.5px rgba(255, 255, 255, 0.68)',
                'inset -2px 2px 1.5px -0.5px rgba(255, 255, 255, 0.46)',
                `inset 0 0 2px rgba(0, 0, 0, 0.28)`,
                `0 8px 20px ${rgba(primary, 0.4)}`,
            ].join(', '),
        };

        return {
            tone: 'light',
            bootBg: canvasSolid,
            preview: { bg: canvasSolid, card: rgba('#ffffff', 0.45), accent: primary, style: 'glass' },
            vars,
            nativeOverrides: {
                '--SmartThemeBlurTintColor': cardSolidFallback,
                '--SmartThemeChatTintColor': canvasSolid,
                '--SmartThemeUserMesBlurTintColor': inputSolidFallback,
                '--SmartThemeBotMesBlurTintColor': cardSolidFallback,
                '--chat-tint-color': canvasSolid,
                '--blur-tint-color': cardSolidFallback,
            },
        };
    }

    // 深色琉璃（Smoked Liquid Glass）
    const satBg = clamp(sRaw * 0.42 + 0.08, 0.14, 0.4);
    const canvasSolid = hslToHex(h, satBg, 0.08);
    const canvasDeep = hslToHex((h + 10) % 360, clamp(satBg * 1.1, 0.14, 0.44), 0.055);
    const railTint = hslToHex(h, clamp(satBg * 1.05, 0.12, 0.36), 0.13);
    const cardTint = hslToHex(h, clamp(satBg * 0.92, 0.1, 0.32), 0.18);
    const inputTint = hslToHex(h, clamp(satBg * 1.05, 0.12, 0.34), 0.11);

    const accentSeed = preset?.tone === 'dark' && preset.accent
        ? preset.accent
        : hslToHex(h, clamp(Math.max(sRaw, 0.56), 0.48, 0.9), 0.68);
    const accent = ensureContrast(accentSeed, canvasSolid, 4.8, false);
    const accentFg = ensureContrast(mixHex(accent, '#ffffff', 0.18), canvasSolid, 5.6, false);
    const primary = hslToHex(h, clamp(Math.max(sRaw, 0.52), 0.46, 0.86), 0.53);
    const primaryHover = mixHex(primary, '#ffffff', 0.13);
    const primaryFg = pickOnColor(primary, '#0f141f', '#ffffff');

    const fg = hslToHex(h, clamp(satBg * 0.32, 0.04, 0.16), 0.95);
    const fg2 = rgba(fg, 0.78);
    const fg3 = rgba(fg, 0.54);

    const rimTint = hslToHex(h, clamp(sRaw * 0.72 + 0.08, 0.26, 0.78), 0.88);
    const orb1 = hslToHex(h, clamp(Math.max(sRaw * 0.95, 0.54), 0.46, 0.88), 0.46);
    const orb2 = hslToHex(secHsl.h, clamp(Math.max(secHsl.s * 0.9, 0.48), 0.4, 0.86), 0.42);
    const orb3 = hslToHex((h + 188) % 360, clamp(sRaw * 0.62 + 0.1, 0.24, 0.6), 0.36);

    const aPanel = clamp(0.36 + frost.alphaShift, 0.22, 0.58);
    const aCard = clamp(0.4 + frost.alphaShift, 0.26, 0.62);
    const aPill = clamp(0.34 + frost.alphaShift * 0.8, 0.2, 0.54);
    const aInput = clamp(0.46 + frost.alphaShift * 0.7, 0.32, 0.66);
    const aPop = clamp(0.66 + frost.alphaShift * 0.6, 0.52, 0.82);
    const aModal = clamp(0.74 + frost.alphaShift * 0.5, 0.6, 0.86);

    const vars = {
        '--sh-bg-solid': canvasSolid,
        '--sh-bg-rail': rgba(railTint, aPanel),
        '--sh-bg-side': rgba(cardTint, clamp(aPanel - 0.04, 0.2, 0.54)),
        '--sh-bg-main': canvasSolid,
        '--sh-bg-card': rgba(cardTint, aCard),
        '--sh-bg-card-hover': rgba(mixHex(cardTint, '#ffffff', 0.14), clamp(aCard + 0.16, 0.42, 0.76)),
        '--sh-bg-input': rgba(inputTint, aInput),

        '--sh-fg': fg,
        '--sh-fg2': fg2,
        '--sh-fg3': fg3,

        '--sh-line': rgba(rimTint, 0.16),
        '--sh-line-strong': rgba(rimTint, 0.28),
        '--sh-hover': rgba(rimTint, 0.14),
        '--sh-inset-hi': rgba(rimTint, 0.24),

        '--sh-accent': accent,
        '--sh-accent-fg': accentFg,
        '--sh-ring': rgba(accent, 0.38),
        '--sh-sel-bg': rgba(accent, 0.24),
        '--sh-sel-line': rgba(accent, 0.56),
        '--sh-sel-fg': fg,

        '--sh-primary': primary,
        '--sh-primary-fg': primaryFg,
        '--sh-primary-hover': primaryHover,

        '--sh-danger': '#f2707a',
        '--sh-danger-bg': 'rgba(242, 112, 122, 0.18)',
        '--sh-danger-line': 'rgba(242, 112, 122, 0.46)',
        '--sh-warn': '#efb55c',

        '--sh-shadow-xs': `0 3px 9px rgba(0, 0, 0, 0.42), inset 1.5px -1.5px 1px -0.5px ${rgba(rimTint, 0.36)}, inset -1.5px 1.5px 1px -0.5px ${rgba(rimTint, 0.24)}`,
        '--sh-shadow-sm': `0 9px 24px rgba(0, 0, 0, 0.48), inset 2px -2px 1.5px -0.5px ${rgba(rimTint, 0.44)}, inset -2px 2px 1.5px -0.5px ${rgba(rimTint, 0.3)}`,
        '--sh-shadow-md': `0 18px 44px rgba(0, 0, 0, 0.6), inset 2px -2px 1.5px -0.5px ${rgba(rimTint, 0.5)}, inset -2px 2px 1.5px -0.5px ${rgba(rimTint, 0.34)}`,
        '--sh-backdrop': 'rgba(3, 6, 14, 0.6)',

        '--gl-blur': frost.blur,
        '--gl-blur-lg': frost.blurLg,
        '--gl-sat': frost.sat,
        '--gl-bright': '1.08',
        '--gl-canvas-base': canvasSolid,
        '--gl-canvas-deep': canvasDeep,
        '--gl-canvas-wallpaper-veil': rgba(canvasSolid, 0.42),
        '--gl-orb-1': rgba(orb1, 0.52),
        '--gl-orb-2': rgba(orb2, 0.46),
        '--gl-orb-3': rgba(orb3, 0.34),
        '--gl-beam': rgba(rimTint, 0.14),
        '--gl-grid-line': rgba(rimTint, 0.1),
        '--gl-grid-hi': rgba(rimTint, 0.05),

        '--gl-surface': rgba(cardTint, aCard),
        '--gl-surface-sub': rgba(inputTint, clamp(aCard - 0.06, 0.2, 0.5)),
        '--gl-surface-strong': rgba(cardTint, aPop),
        '--gl-surface-modal': rgba(railTint, aModal),
        '--gl-surface-rail': rgba(railTint, clamp(aPanel + 0.04, 0.26, 0.62)),
        '--gl-surface-mob-hub': rgba(railTint, 0.9),
        '--gl-pill-bg': rgba(cardTint, aPill),
        '--gl-pill-hover': rgba(mixHex(cardTint, '#ffffff', 0.16), clamp(aPill + 0.2, 0.44, 0.74)),
        '--gl-pill-active': rgba(mixHex(cardTint, accent, 0.24), clamp(aPill + 0.26, 0.5, 0.8)),
        '--gl-input-bg': rgba(inputTint, aInput),
        '--gl-input-focus': rgba(cardTint, clamp(aInput + 0.18, 0.52, 0.8)),
        '--gl-track-bg': 'rgba(0, 0, 0, 0.46)',
        '--gl-thumb-core': rgba(accent, 0.34),

        '--gl-border': rgba(rimTint, 0.34),
        '--gl-border-outer': rgba(rimTint, 0.22),
        '--gl-sheen-hi': rgba(rimTint, 0.38),
        '--gl-sheen-mid': rgba(rimTint, 0.18),
        '--gl-sheen-soft': rgba(rimTint, 0.14),

        '--gl-refract-pill': [
            `inset 2px -2px 1.5px -0.5px ${rgba(rimTint, 0.62)}`,
            `inset -2px 2px 1.5px -0.5px rgba(255, 255, 255, 0.42)`,
            `inset 7px -7px 3px -6px ${rgba(rimTint, 0.38)}`,
            `inset -7px 7px 3px -6px ${rgba(rimTint, 0.28)}`,
            'inset 0 0 2px rgba(0, 0, 0, 0.62)',
            '0 7px 18px rgba(0, 0, 0, 0.44)',
        ].join(', '),
        '--gl-refract-pill-hover': [
            `inset 2.5px -2.5px 1.5px -0.5px ${rgba(rimTint, 0.78)}`,
            'inset -2.5px 2.5px 1.5px -0.5px rgba(255, 255, 255, 0.56)',
            `inset 8px -8px 3px -6px ${rgba(rimTint, 0.48)}`,
            `inset 0 0 2px ${rgba(accent, 0.62)}`,
            '0 10px 24px rgba(0, 0, 0, 0.52)',
        ].join(', '),
        '--gl-refract-panel': [
            `inset 2px -2px 1.5px -0.5px ${rgba(rimTint, 0.52)}`,
            'inset -2px 2px 1.5px -0.5px rgba(255, 255, 255, 0.32)',
            `inset 8px -8px 4px -7px ${rgba(rimTint, 0.32)}`,
            'inset 0 0 2px rgba(0, 0, 0, 0.56)',
            '0 16px 38px rgba(0, 0, 0, 0.54)',
        ].join(', '),
        '--gl-refract-inset': [
            'inset 0 2px 6px rgba(0, 0, 0, 0.48)',
            `inset 0 -1.5px 1.5px ${rgba(rimTint, 0.34)}`,
            `inset 1.5px 0 1.5px ${rgba(rimTint, 0.2)}`,
            '0 1px 0 rgba(255, 255, 255, 0.08)',
        ].join(', '),
        '--gl-refract-card': [
            `inset 2px -2px 1.5px -0.5px ${rgba(rimTint, 0.48)}`,
            'inset -2px 2px 1.5px -0.5px rgba(255, 255, 255, 0.3)',
            'inset 0 0 2px rgba(0, 0, 0, 0.5)',
            '0 9px 22px rgba(0, 0, 0, 0.42)',
        ].join(', '),
        '--gl-refract-card-hover': [
            `inset 2.5px -2.5px 1.5px -0.5px ${rgba(rimTint, 0.68)}`,
            'inset -2.5px 2.5px 1.5px -0.5px rgba(255, 255, 255, 0.48)',
            `inset 0 0 2px ${rgba(accent, 0.64)}`,
            '0 15px 34px rgba(0, 0, 0, 0.56)',
        ].join(', '),
        '--gl-refract-primary': [
            'inset 2px -2px 1.5px -0.5px rgba(255, 255, 255, 0.58)',
            'inset -2px 2px 1.5px -0.5px rgba(255, 255, 255, 0.36)',
            'inset 0 0 2px rgba(0, 0, 0, 0.44)',
            `0 8px 20px ${rgba(primary, 0.46)}`,
        ].join(', '),
    };

    return {
        tone: 'dark',
        bootBg: canvasSolid,
        preview: { bg: canvasSolid, card: rgba(cardTint, 0.72), accent: accent, style: 'glass' },
        vars,
        nativeOverrides: {
            '--SmartThemeBlurTintColor': cardTint,
            '--SmartThemeChatTintColor': canvasSolid,
            '--SmartThemeUserMesBlurTintColor': cardTint,
            '--SmartThemeBotMesBlurTintColor': railTint,
            '--chat-tint-color': canvasSolid,
            '--blur-tint-color': cardTint,
        },
    };
}

const DEFAULT_OPTIONS = {
    preset: 'glacier',
    color: '#5a9be6',
    tone: 'light',
    backdrop: 'grid',
    frost: 'balanced',
};

const VALID_TONES = new Set(['light', 'dark']);
const VALID_BACKDROPS = new Set(['grid', 'aurora', 'wallpaper']);
const VALID_FROSTS = new Set(['clear', 'balanced', 'frosted']);

export default {
    id: 'glass',
    label: '液态玻璃',
    icon: 'fa-solid fa-droplet',
    description: '高通透双向折光的液态玻璃书架与设置工作台，支持自由换色，聊天页保持当前主题',
    preview: {
        bg: '#cdd9e7',
        card: 'rgba(255, 255, 255, 0.45)',
        accent: '#2c6ec4',
        style: 'glass',
    },
    capabilities: {
        shell: true,
        reader: false,
    },
    shellCss: 'themes/skins/glass/shell.css',
    defaultOptions: DEFAULT_OPTIONS,
    normalizeOptions(raw) {
        const preset = raw.preset === 'custom' || PRESET_BY_ID.has(raw.preset) ? raw.preset : DEFAULT_OPTIONS.preset;
        const matched = PRESET_BY_ID.get(preset);
        const color = normalizeHex(raw.color, matched?.color || DEFAULT_OPTIONS.color);
        const tone = VALID_TONES.has(raw.tone) ? raw.tone : matched?.tone || DEFAULT_OPTIONS.tone;
        const backdrop = VALID_BACKDROPS.has(raw.backdrop) ? raw.backdrop : DEFAULT_OPTIONS.backdrop;
        const frost = VALID_FROSTS.has(raw.frost) ? raw.frost : DEFAULT_OPTIONS.frost;
        return { preset, color, tone, backdrop, frost };
    },
    controls: [
        {
            type: 'swatches',
            key: 'preset',
            label: '精选玻璃色板',
            desc: '一键切换浅色晶透或深色琉璃配色，也可以在下方自由调色',
            items: GLASS_PRESETS.map(p => ({
                id: p.id,
                label: p.label,
                title: p.title,
                swatch: p.swatch,
                accent: p.accent,
                patch: {
                    color: p.color,
                    tone: p.tone,
                },
            })),
        },
        {
            type: 'color',
            key: 'color',
            label: '自定义玻璃主色',
            desc: '任选主色调，画布光池、折射高光与按钮强调色会自动协调匹配',
            onChangePatch: () => ({ preset: 'custom' }),
        },
        {
            type: 'segment',
            key: 'tone',
            label: '明暗质感',
            desc: '切换通透浅色晶玻或深邃暗色琉璃质感',
            options: [
                { value: 'light', label: '浅色晶透' },
                { value: 'dark', label: '深色琉璃' },
            ],
        },
        {
            type: 'segment',
            key: 'backdrop',
            label: '书架底板',
            desc: '微光网格最能凸显液态玻璃折射感，也可透出当前酒馆壁纸',
            options: [
                { value: 'grid', label: '微光网格' },
                { value: 'aurora', label: '柔和光晕' },
                { value: 'wallpaper', label: '透出壁纸' },
            ],
        },
        {
            type: 'segment',
            key: 'frost',
            label: '磨砂通透度',
            desc: '调节玻璃表面的模糊强度与透明通透感',
            options: [
                { value: 'clear', label: '晶莹高透' },
                { value: 'balanced', label: '标准液态' },
                { value: 'frosted', label: '浓霜磨砂' },
            ],
        },
    ],
    getBootBg(options) {
        return buildGlassPalette(options).bootBg;
    },
    getPreview(options) {
        return buildGlassPalette(options).preview;
    },
    getBodyAttrs(options) {
        return {
            'data-glass-tone': options.tone === 'dark' ? 'dark' : 'light',
            'data-glass-backdrop': VALID_BACKDROPS.has(options.backdrop) ? options.backdrop : 'grid',
        };
    },
    resolveTokens(options) {
        const pal = buildGlassPalette(options);
        return {
            tone: pal.tone,
            vars: pal.vars,
            nativeOverrides: pal.nativeOverrides,
        };
    },
};
