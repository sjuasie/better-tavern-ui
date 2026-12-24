/**
 * 内置皮肤 · 液态玻璃（仅书架 / 设置工作台外壳，轻量高性能 + 多层级控件质感）
 *
 * 设计与工程原则：
 *   - 严控 GPU 模糊预算：仅在少数静态壳层与活动浮层启用轻量 backdrop-filter，滚动区卡片零 blur、零 background-attachment: fixed；
 *   - 「透出壁纸」可读性保护：书架适度透出酒馆壁纸，设置工作台 / 寄宿面板 / 世界书 / 弹窗自动提升至高可读磨砂雾底；
 *   - 四级按钮视觉层级（主操作彩色胶囊 / 焦态轻盈玻璃 / 次要扁平幽灵工具钮 / 凹槽分段器），降低边框高光刺眼感并消除手机端密集单调；
 *   - 严守社区兼容契约 #2：绝不对 #st-rail / .st-rail-drawers / html / body 加 filter 或 backdrop-filter。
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
        id: 'frost',
        label: '极简霜白',
        title: '中性冰霜浅灰白 · 百搭任意角色封面',
        tone: 'light',
        color: '#6b87ad',
        secondary: '#9ab4d4',
        neutral: true,
        swatch: 'linear-gradient(135deg, #f3f6fa 0%, #c8d6e8 100%)',
        accent: '#3464a3',
    },
    {
        id: 'glacier',
        label: '晴空冰晶',
        title: '清透冰蓝玻璃 · 柔和水蓝流光',
        tone: 'light',
        color: '#4f92e0',
        secondary: '#7acbf2',
        swatch: 'linear-gradient(135deg, #e7f1fc 0%, #65a3ec 100%)',
        accent: '#2868bd',
    },
    {
        id: 'celadon',
        label: '汝窑天青',
        title: '宋瓷青玉玻璃 · 清润冷釉碧青',
        tone: 'light',
        color: '#2e9692',
        secondary: '#76d6c0',
        swatch: 'linear-gradient(135deg, #dcf1ef 0%, #3aa39e 100%)',
        accent: '#1d7472',
    },
    {
        id: 'sakura',
        label: '暮樱初雪',
        title: '低饱和柔粉樱玻 · 淡绯与微紫过渡',
        tone: 'light',
        color: '#cf698d',
        secondary: '#a98de8',
        swatch: 'linear-gradient(135deg, #f7e4ec 0%, #d47598 100%)',
        accent: '#a93c64',
    },
    {
        id: 'obsidian',
        label: '玄曜石墨',
        title: '中性暗黑石墨琉璃 · 低调百搭护眼',
        tone: 'dark',
        color: '#7c96ba',
        secondary: '#627c9e',
        neutral: true,
        swatch: 'linear-gradient(135deg, #1b2029 0%, #4b5c74 100%)',
        accent: '#8cb4ea',
    },
    {
        id: 'abyss',
        label: '深海极光',
        title: '深邃海蓝烟熏琉璃 · 极光冰青点缀',
        tone: 'dark',
        color: '#559ef5',
        secondary: '#38cfbf',
        swatch: 'linear-gradient(135deg, #122138 0%, #4992e8 100%)',
        accent: '#76beff',
    },
    {
        id: 'nebula',
        label: '星夜紫晶',
        title: '暗夜紫晶琉璃 · 柔绯与星紫微光',
        tone: 'dark',
        color: '#9d78f2',
        secondary: '#df72b0',
        swatch: 'linear-gradient(135deg, #1b1432 0%, #926ce8 100%)',
        accent: '#bc9dff',
    },
    {
        id: 'pine',
        label: '松烟墨翠',
        title: '深墨翡翠琉璃 · 静谧松翠与暖金微光',
        tone: 'dark',
        color: '#43bd97',
        secondary: '#cfa662',
        swatch: 'linear-gradient(135deg, #0f231f 0%, #3aad89 100%)',
        accent: '#60d6b0',
    },
];

const PRESET_BY_ID = new Map(GLASS_PRESETS.map(p => [p.id, p]));

const FROST_PROFILES = {
    off: { blur: '0px', blurLg: '0px', sat: '1', alphaShift: 0.06 },
    clear: { blur: '6px', blurLg: '10px', sat: '1.34', alphaShift: -0.05 },
    balanced: { blur: '10px', blurLg: '15px', sat: '1.44', alphaShift: 0 },
    frosted: { blur: '15px', blurLg: '20px', sat: '1.32', alphaShift: 0.09 },
};

function deriveSecondaryHex(baseHex, preset) {
    if (preset && preset.secondary) return preset.secondary;
    const hsl = rgbToHsl(hexToRgb(baseHex));
    const shiftedH = (hsl.h + 32) % 360;
    const s = clamp(hsl.s * 0.9 + 0.06, 0.24, 0.82);
    const l = clamp(hsl.l * 0.92 + 0.08, 0.42, 0.78);
    return hslToHex(shiftedH, s, l);
}

function buildGlassPalette(options) {
    const preset = PRESET_BY_ID.get(options.preset) || null;
    const tone = options.tone === 'dark' ? 'dark' : 'light';
    const isLight = tone === 'light';
    const isNeutral = Boolean(preset?.neutral);
    const baseHex = normalizeHex(options.color, preset?.color || '#6b87ad');
    const secHex = deriveSecondaryHex(baseHex, preset);
    const baseHsl = rgbToHsl(hexToRgb(baseHex));
    const secHsl = rgbToHsl(hexToRgb(secHex));
    const frost = FROST_PROFILES[options.frost] || FROST_PROFILES.balanced;

    const h = baseHsl.h;
    const sRaw = baseHsl.s;

    if (isLight) {
        const satCanvas = isNeutral ? 0.1 : clamp(sRaw * 0.34 + 0.06, 0.12, 0.32);
        const canvasSolid = hslToHex(h, satCanvas, isNeutral ? 0.915 : 0.885);
        const canvasDeep = hslToHex((h + 8) % 360, clamp(satCanvas * 1.12, 0.1, 0.36), isNeutral ? 0.875 : 0.842);
        const cardSolidFallback = hslToHex(h, clamp(satCanvas * 0.35, 0.04, 0.14), 0.97);
        const inputSolidFallback = hslToHex(h, clamp(satCanvas * 0.55, 0.06, 0.22), 0.93);

        const accentSeed =
            preset?.tone === 'light' && preset.accent
                ? preset.accent
                : hslToHex(h, clamp(Math.max(sRaw, 0.46), 0.4, 0.82), 0.4);
        const accent = ensureContrast(accentSeed, canvasSolid, 4.3, true);
        const accentFg = ensureContrast(accent, canvasDeep, 5.0, true);
        const primary = ensureContrast(accentSeed, '#ffffff', 4.0, true);
        const primaryHover = mixHex(primary, '#000000', 0.12);
        const primaryFg = pickOnColor(primary, '#111622', '#ffffff');

        const fg = hslToHex(h, clamp(satCanvas * 0.55, 0.08, 0.2), 0.13);
        const fg2 = hslToHex(h, clamp(satCanvas * 0.5, 0.07, 0.18), 0.31);
        const fg3 = hslToHex(h, clamp(satCanvas * 0.42, 0.05, 0.16), 0.45);

        const tintInk = hslToHex(h, clamp(sRaw * 0.45 + 0.08, 0.14, 0.38), 0.26);
        const orbSat = isNeutral ? 0.32 : clamp(Math.max(sRaw * 0.86, 0.48), 0.42, 0.82);
        const orb1 = hslToHex(h, orbSat, isNeutral ? 0.76 : 0.69);
        const orb2 = hslToHex(secHsl.h, isNeutral ? 0.28 : clamp(Math.max(secHsl.s * 0.82, 0.44), 0.38, 0.78), isNeutral ? 0.8 : 0.73);
        const orb3 = hslToHex((h + 210) % 360, isNeutral ? 0.18 : 0.34, 0.94);

        const aPanel = clamp(0.52 + frost.alphaShift, 0.42, 0.72);
        const aCard = clamp(0.54 + frost.alphaShift, 0.44, 0.74);
        const aPill = clamp(0.54 + frost.alphaShift * 0.7, 0.44, 0.72);
        const aInput = clamp(0.6 + frost.alphaShift * 0.6, 0.48, 0.78);
        const aPop = clamp(0.84 + frost.alphaShift * 0.35, 0.76, 0.93);
        const aModal = clamp(0.86 + frost.alphaShift * 0.3, 0.8, 0.94);

        const vars = {
            '--sh-bg-solid': canvasSolid,
            '--sh-bg-rail': rgba('#ffffff', aPanel),
            '--sh-bg-side': rgba('#ffffff', clamp(aPanel - 0.04, 0.4, 0.7)),
            '--sh-bg-main': canvasSolid,
            '--sh-bg-card': rgba('#ffffff', aCard),
            '--sh-bg-card-hover': rgba('#ffffff', clamp(aCard + 0.16, 0.64, 0.88)),
            '--sh-bg-input': rgba('#ffffff', aInput),
            '--sh-scroll-track-main': canvasSolid,
            '--sh-scroll-track-side': mixHex(canvasSolid, '#ffffff', aCard),
            '--sh-scroll-track-rail': mixHex(canvasSolid, '#ffffff', aPanel),
            '--sh-scroll-track-card': mixHex(canvasSolid, '#ffffff', aPop),
            '--sh-scroll-track-input': mixHex(canvasSolid, '#ffffff', aInput),

            '--sh-fg': fg,
            '--sh-fg2': fg2,
            '--sh-fg3': fg3,

            '--sh-line': rgba(tintInk, 0.11),
            '--sh-line-strong': rgba(tintInk, 0.2),
            '--sh-hover': rgba('#ffffff', 0.48),
            '--sh-inset-hi': 'rgba(255, 255, 255, 0.76)',

            '--sh-accent': accent,
            '--sh-accent-fg': accentFg,
            '--sh-ring': rgba(accent, 0.28),
            '--sh-sel-bg': rgba(accent, 0.14),
            '--sh-sel-line': rgba(accent, 0.42),
            '--sh-sel-fg': fg,

            '--sh-primary': primary,
            '--sh-primary-fg': primaryFg,
            '--sh-primary-hover': primaryHover,

            '--sh-danger': '#c92a39',
            '--sh-danger-bg': 'rgba(201, 42, 57, 0.12)',
            '--sh-danger-line': 'rgba(201, 42, 57, 0.32)',
            '--sh-warn': '#a95b0f',

            '--sh-shadow-xs': `0 1px 4px ${rgba(tintInk, 0.08)}, inset 0 1px 0 rgba(255, 255, 255, 0.62)`,
            '--sh-shadow-sm': `0 4px 14px ${rgba(tintInk, 0.1)}, inset 0 1px 0 rgba(255, 255, 255, 0.7)`,
            '--sh-shadow-md': `0 12px 30px ${rgba(tintInk, 0.16)}, inset 0 1px 0 rgba(255, 255, 255, 0.78)`,
            '--sh-backdrop': rgba(tintInk, 0.34),

            /* 轻量晶莹液态玻璃令牌（光学釉面折光 + 极细棱线 + 零额外模糊开销） */
            '--gl-blur': frost.blur,
            '--gl-blur-lg': frost.blurLg,
            '--gl-sat': frost.sat,
            '--gl-canvas-base': canvasSolid,
            '--gl-canvas-deep': canvasDeep,
            '--gl-canvas-wallpaper-veil': rgba(canvasSolid, 0.5),
            '--gl-ws-wallpaper-bg': rgba(canvasSolid, 0.9),
            '--gl-ws-card-wallpaper': rgba(cardSolidFallback, 0.87),
            '--gl-ws-sub-wallpaper': rgba(inputSolidFallback, 0.83),
            '--gl-ws-input-wallpaper': rgba('#ffffff', 0.91),
            '--gl-orb-1': rgba(orb1, isNeutral ? 0.44 : 0.54),
            '--gl-orb-2': rgba(orb2, isNeutral ? 0.36 : 0.48),
            '--gl-orb-3': rgba(orb3, 0.58),
            '--gl-grid-line': rgba(tintInk, 0.07),

            '--gl-surface': rgba('#ffffff', aCard),
            '--gl-surface-sub': rgba('#ffffff', clamp(aCard - 0.14, 0.32, 0.58)),
            '--gl-surface-ws': rgba(cardSolidFallback, clamp(aCard + 0.15, 0.68, 0.84)),
            '--gl-surface-ws-sub': rgba(inputSolidFallback, clamp(aCard + 0.04, 0.54, 0.74)),
            '--gl-surface-strong': rgba(cardSolidFallback, aPop),
            '--gl-surface-modal': rgba(cardSolidFallback, aModal),
            '--gl-surface-rail': rgba('#ffffff', clamp(aPanel + 0.04, 0.46, 0.76)),
            '--gl-surface-mob-hub': rgba(cardSolidFallback, 0.92),

            /* 四级按钮/控件表面：柔雾幽灵钮 vs 晶莹焦态玻璃胶囊 */
            '--gl-quiet-bg': rgba('#ffffff', 0.34),
            '--gl-quiet-hover': rgba('#ffffff', 0.7),
            '--gl-quiet-border': rgba(tintInk, 0.12),
            '--gl-pill-bg': rgba('#ffffff', aPill),
            '--gl-pill-hover': rgba('#ffffff', clamp(aPill + 0.22, 0.68, 0.88)),
            '--gl-pill-active': rgba('#ffffff', clamp(aPill + 0.3, 0.8, 0.95)),
            '--gl-input-bg': rgba('#ffffff', aInput),
            '--gl-input-focus': rgba('#ffffff', clamp(aInput + 0.24, 0.82, 0.96)),
            '--gl-track-bg': rgba(tintInk, 0.15),
            '--gl-thumb-core': rgba(accent, 0.24),

            '--gl-border': 'rgba(255, 255, 255, 0.78)',
            '--gl-border-outer': rgba(tintInk, 0.14),
            '--gl-border-crystal': 'rgba(255, 255, 255, 0.84)',
            '--gl-sheen-hi': 'rgba(255, 255, 255, 0.62)',
            '--gl-sheen-mid': 'rgba(255, 255, 255, 0.32)',
            '--gl-sheen-soft': 'rgba(255, 255, 255, 0.2)',

            /* 零模糊增耗的纯光学玻璃釉面：左上切面微光 + 中心清透 + 右下柔和回光 */
            '--gl-glaze-card': 'linear-gradient(152deg, rgba(255, 255, 255, 0.56) 0%, rgba(255, 255, 255, 0.14) 36%, rgba(255, 255, 255, 0.02) 66%, rgba(255, 255, 255, 0.28) 100%)',
            '--gl-glaze-panel': 'linear-gradient(160deg, rgba(255, 255, 255, 0.6) 0%, rgba(255, 255, 255, 0.14) 38%, rgba(255, 255, 255, 0.04) 72%, rgba(255, 255, 255, 0.26) 100%)',
            '--gl-glaze-pill': 'linear-gradient(180deg, rgba(255, 255, 255, 0.66) 0%, rgba(255, 255, 255, 0.14) 52%, rgba(255, 255, 255, 0.28) 100%)',

            /* 极细晶莹棱线光学影（高雅克制，绝不刺眼，同时拉出通透厚度与浮层景深） */
            '--gl-refract-pill': [
                'inset 0 1px 0 rgba(255, 255, 255, 0.94)',
                `inset 0 -1px 0 ${rgba(tintInk, 0.07)}`,
                `0 2px 10px ${rgba(tintInk, 0.11)}`,
                `0 1px 2px ${rgba(tintInk, 0.05)}`,
            ].join(', '),
            '--gl-refract-pill-hover': [
                'inset 0 1px 0 rgba(255, 255, 255, 0.98)',
                `inset 0 -1px 0 ${rgba(accent, 0.16)}`,
                `0 5px 15px ${rgba(tintInk, 0.14)}`,
            ].join(', '),
            '--gl-refract-panel': [
                'inset 0 1px 0 rgba(255, 255, 255, 0.92)',
                'inset 1px 0 0 rgba(255, 255, 255, 0.44)',
                `0 14px 34px ${rgba(tintInk, 0.15)}`,
                `0 2px 8px ${rgba(tintInk, 0.07)}`,
            ].join(', '),
            '--gl-refract-inset': [
                `inset 0 1px 3px ${rgba(tintInk, 0.09)}`,
                'inset 0 -1px 0 rgba(255, 255, 255, 0.78)',
            ].join(', '),
            '--gl-refract-card': [
                'inset 0 1px 0 rgba(255, 255, 255, 0.88)',
                `inset 0 -1px 0 ${rgba(tintInk, 0.05)}`,
                `0 4px 16px ${rgba(tintInk, 0.09)}`,
                `0 1px 3px ${rgba(tintInk, 0.05)}`,
            ].join(', '),
            '--gl-refract-card-hover': [
                'inset 0 1px 0 rgba(255, 255, 255, 0.96)',
                `inset 0 -1px 0 ${rgba(accent, 0.12)}`,
                `0 10px 26px ${rgba(tintInk, 0.15)}`,
            ].join(', '),
            '--gl-refract-primary': [
                'inset 0 1px 0 rgba(255, 255, 255, 0.48)',
                'inset 0 -1px 0 rgba(0, 0, 0, 0.14)',
                `0 5px 16px ${rgba(primary, 0.34)}`,
            ].join(', '),
        };

        return {
            tone: 'light',
            bootBg: canvasSolid,
            preview: { bg: canvasSolid, card: rgba('#ffffff', 0.64), accent: primary, style: 'glass' },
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
    const satBg = isNeutral ? 0.11 : clamp(sRaw * 0.36 + 0.06, 0.12, 0.34);
    const canvasSolid = hslToHex(h, satBg, 0.088);
    const canvasDeep = hslToHex((h + 8) % 360, clamp(satBg * 1.08, 0.1, 0.38), 0.062);
    const railTint = hslToHex(h, clamp(satBg * 0.95, 0.1, 0.3), 0.135);
    const cardTint = hslToHex(h, clamp(satBg * 0.85, 0.08, 0.28), 0.175);
    const inputTint = hslToHex(h, clamp(satBg * 0.95, 0.09, 0.3), 0.115);

    const accentSeed =
        preset?.tone === 'dark' && preset.accent
            ? preset.accent
            : hslToHex(h, clamp(Math.max(sRaw, 0.5), 0.42, 0.86), 0.68);
    const accent = ensureContrast(accentSeed, canvasSolid, 4.8, false);
    const accentFg = ensureContrast(mixHex(accent, '#ffffff', 0.16), canvasSolid, 5.6, false);
    const primary = hslToHex(h, clamp(Math.max(sRaw, 0.44), 0.38, 0.82), 0.52);
    const primaryHover = mixHex(primary, '#ffffff', 0.12);
    const primaryFg = pickOnColor(primary, '#0f141f', '#ffffff');

    const fg = hslToHex(h, clamp(satBg * 0.28, 0.04, 0.14), 0.94);
    const fg2 = rgba(fg, 0.76);
    const fg3 = rgba(fg, 0.52);

    const rimTint = hslToHex(h, isNeutral ? 0.2 : clamp(sRaw * 0.62 + 0.08, 0.22, 0.66), 0.88);
    const orb1 = hslToHex(h, isNeutral ? 0.28 : clamp(Math.max(sRaw * 0.86, 0.44), 0.4, 0.8), isNeutral ? 0.36 : 0.42);
    const orb2 = hslToHex(secHsl.h, isNeutral ? 0.24 : clamp(Math.max(secHsl.s * 0.82, 0.4), 0.36, 0.76), isNeutral ? 0.32 : 0.38);
    const orb3 = hslToHex((h + 24) % 360, isNeutral ? 0.18 : 0.44, 0.48);

    const aPanel = clamp(0.52 + frost.alphaShift, 0.42, 0.72);
    const aCard = clamp(0.56 + frost.alphaShift, 0.46, 0.76);
    const aPill = clamp(0.52 + frost.alphaShift * 0.7, 0.42, 0.7);
    const aInput = clamp(0.64 + frost.alphaShift * 0.6, 0.52, 0.8);
    const aPop = clamp(0.86 + frost.alphaShift * 0.3, 0.78, 0.93);
    const aModal = clamp(0.88 + frost.alphaShift * 0.25, 0.82, 0.95);

    const vars = {
        '--sh-bg-solid': canvasSolid,
        '--sh-bg-rail': rgba(railTint, aPanel),
        '--sh-bg-side': rgba(cardTint, clamp(aPanel - 0.04, 0.4, 0.7)),
        '--sh-bg-main': canvasSolid,
        '--sh-bg-card': rgba(cardTint, aCard),
        '--sh-bg-card-hover': rgba(mixHex(cardTint, '#ffffff', 0.12), clamp(aCard + 0.14, 0.62, 0.88)),
        '--sh-bg-input': rgba(inputTint, aInput),
        '--sh-scroll-track-main': canvasSolid,
        '--sh-scroll-track-side': mixHex(canvasSolid, cardTint, aCard),
        '--sh-scroll-track-rail': mixHex(canvasSolid, railTint, aPanel),
        '--sh-scroll-track-card': mixHex(canvasSolid, cardTint, aPop),
        '--sh-scroll-track-input': mixHex(canvasSolid, inputTint, aInput),

        '--sh-fg': fg,
        '--sh-fg2': fg2,
        '--sh-fg3': fg3,

        '--sh-line': rgba(rimTint, 0.12),
        '--sh-line-strong': rgba(rimTint, 0.21),
        '--sh-hover': rgba(rimTint, 0.11),
        '--sh-inset-hi': rgba(rimTint, 0.16),

        '--sh-accent': accent,
        '--sh-accent-fg': accentFg,
        '--sh-ring': rgba(accent, 0.32),
        '--sh-sel-bg': rgba(accent, 0.2),
        '--sh-sel-line': rgba(accent, 0.48),
        '--sh-sel-fg': fg,

        '--sh-primary': primary,
        '--sh-primary-fg': primaryFg,
        '--sh-primary-hover': primaryHover,

        '--sh-danger': '#f2707a',
        '--sh-danger-bg': 'rgba(242, 112, 122, 0.16)',
        '--sh-danger-line': 'rgba(242, 112, 122, 0.38)',
        '--sh-warn': '#efb55c',

        '--sh-shadow-xs': `0 1px 4px rgba(0, 0, 0, 0.3), inset 0 1px 0 ${rgba(rimTint, 0.18)}`,
        '--sh-shadow-sm': `0 5px 16px rgba(0, 0, 0, 0.38), inset 0 1px 0 ${rgba(rimTint, 0.2)}`,
        '--sh-shadow-md': `0 14px 34px rgba(0, 0, 0, 0.5), inset 0 1px 0 ${rgba(rimTint, 0.24)}`,
        '--sh-backdrop': 'rgba(3, 6, 14, 0.62)',

        '--gl-blur': frost.blur,
        '--gl-blur-lg': frost.blurLg,
        '--gl-sat': frost.sat,
        '--gl-canvas-base': canvasSolid,
        '--gl-canvas-deep': canvasDeep,
        '--gl-canvas-wallpaper-veil': rgba(canvasSolid, 0.56),
        '--gl-ws-wallpaper-bg': rgba(canvasSolid, 0.91),
        '--gl-ws-card-wallpaper': rgba(cardTint, 0.87),
        '--gl-ws-sub-wallpaper': rgba(inputTint, 0.85),
        '--gl-ws-input-wallpaper': rgba(inputTint, 0.91),
        '--gl-orb-1': rgba(orb1, isNeutral ? 0.34 : 0.44),
        '--gl-orb-2': rgba(orb2, isNeutral ? 0.28 : 0.4),
        '--gl-orb-3': rgba(orb3, isNeutral ? 0.14 : 0.2),
        '--gl-grid-line': rgba(rimTint, 0.06),

        '--gl-surface': rgba(cardTint, aCard),
        '--gl-surface-sub': rgba(inputTint, clamp(aCard - 0.1, 0.34, 0.62)),
        '--gl-surface-ws': rgba(cardTint, clamp(aCard + 0.15, 0.7, 0.86)),
        '--gl-surface-ws-sub': rgba(inputTint, clamp(aCard + 0.06, 0.6, 0.78)),
        '--gl-surface-strong': rgba(cardTint, aPop),
        '--gl-surface-modal': rgba(railTint, aModal),
        '--gl-surface-rail': rgba(railTint, clamp(aPanel + 0.06, 0.48, 0.76)),
        '--gl-surface-mob-hub': rgba(railTint, 0.94),

        '--gl-quiet-bg': rgba(rimTint, 0.07),
        '--gl-quiet-hover': rgba(rimTint, 0.15),
        '--gl-quiet-border': rgba(rimTint, 0.13),
        '--gl-pill-bg': rgba(cardTint, aPill),
        '--gl-pill-hover': rgba(mixHex(cardTint, '#ffffff', 0.14), clamp(aPill + 0.2, 0.66, 0.86)),
        '--gl-pill-active': rgba(mixHex(cardTint, accent, 0.22), clamp(aPill + 0.24, 0.72, 0.9)),
        '--gl-input-bg': rgba(inputTint, aInput),
        '--gl-input-focus': rgba(cardTint, clamp(aInput + 0.16, 0.74, 0.92)),
        '--gl-track-bg': 'rgba(0, 0, 0, 0.38)',
        '--gl-thumb-core': rgba(accent, 0.3),

        '--gl-border': rgba(rimTint, 0.32),
        '--gl-border-outer': rgba(rimTint, 0.18),
        '--gl-border-crystal': rgba(rimTint, 0.36),
        '--gl-sheen-hi': rgba(rimTint, 0.28),
        '--gl-sheen-mid': rgba(rimTint, 0.14),
        '--gl-sheen-soft': rgba(rimTint, 0.08),

        '--gl-glaze-card': `linear-gradient(152deg, ${rgba(rimTint, 0.15)} 0%, ${rgba(rimTint, 0.04)} 36%, transparent 66%, ${rgba(rimTint, 0.08)} 100%)`,
        '--gl-glaze-panel': `linear-gradient(160deg, ${rgba(rimTint, 0.18)} 0%, ${rgba(rimTint, 0.05)} 38%, transparent 72%, ${rgba(rimTint, 0.09)} 100%)`,
        '--gl-glaze-pill': `linear-gradient(180deg, ${rgba(rimTint, 0.2)} 0%, ${rgba(rimTint, 0.04)} 52%, ${rgba(rimTint, 0.08)} 100%)`,

        '--gl-refract-pill': [
            `inset 0 1px 0 ${rgba(rimTint, 0.44)}`,
            'inset 0 -1px 0 rgba(0, 0, 0, 0.38)',
            '0 3px 12px rgba(0, 0, 0, 0.34)',
        ].join(', '),
        '--gl-refract-pill-hover': [
            `inset 0 1px 0 ${rgba(rimTint, 0.56)}`,
            `inset 0 -1px 0 ${rgba(accent, 0.28)}`,
            '0 6px 16px rgba(0, 0, 0, 0.42)',
        ].join(', '),
        '--gl-refract-panel': [
            `inset 0 1px 0 ${rgba(rimTint, 0.38)}`,
            `inset 1px 0 0 ${rgba(rimTint, 0.16)}`,
            '0 14px 36px rgba(0, 0, 0, 0.48)',
        ].join(', '),
        '--gl-refract-inset': [
            'inset 0 1px 3px rgba(0, 0, 0, 0.38)',
            `inset 0 -1px 0 ${rgba(rimTint, 0.18)}`,
        ].join(', '),
        '--gl-refract-card': [
            `inset 0 1px 0 ${rgba(rimTint, 0.34)}`,
            'inset 0 -1px 0 rgba(0, 0, 0, 0.28)',
            '0 6px 18px rgba(0, 0, 0, 0.34)',
        ].join(', '),
        '--gl-refract-card-hover': [
            `inset 0 1px 0 ${rgba(rimTint, 0.46)}`,
            `inset 0 -1px 0 ${rgba(accent, 0.2)}`,
            '0 10px 26px rgba(0, 0, 0, 0.46)',
        ].join(', '),
        '--gl-refract-primary': [
            'inset 0 1px 0 rgba(255, 255, 255, 0.38)',
            'inset 0 -1px 0 rgba(0, 0, 0, 0.22)',
            `0 6px 18px ${rgba(primary, 0.4)}`,
        ].join(', '),
    };

    return {
        tone: 'dark',
        bootBg: canvasSolid,
        preview: { bg: canvasSolid, card: rgba(cardTint, 0.78), accent, style: 'glass' },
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
    preset: 'frost',
    color: '#6b87ad',
    tone: 'light',
    backdrop: 'aurora',
    frost: 'balanced',
};

const VALID_TONES = new Set(['light', 'dark']);
const VALID_BACKDROPS = new Set(['aurora', 'grid', 'mist', 'wallpaper']);
const VALID_FROSTS = new Set(['off', 'clear', 'balanced', 'frosted']);

export default {
    id: 'glass',
    label: '液态玻璃',
    icon: 'fa-solid fa-droplet',
    description: '轻盈通透的玻璃书架与设置工作台，支持自由换色，聊天页保持当前主题',
    optionsTitle: '液态玻璃样式',
    preview: {
        bg: '#dce4ef',
        card: 'rgba(255, 255, 255, 0.64)',
        accent: '#3464a3',
        style: 'glass',
    },
    capabilities: {
        shell: true,
        reader: false,
    },
    shellCss: 'themes/skins/glass/shell.css',
    defaultOptions: DEFAULT_OPTIONS,
    normalizeOptions(raw) {
        const hasPreset = PRESET_BY_ID.has(raw.preset);
        const preset = raw.preset === 'custom' || hasPreset ? raw.preset : raw.color ? 'custom' : DEFAULT_OPTIONS.preset;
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
            label: '精选色板',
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
            label: '自定义主色',
            desc: '任选主色调，底板光晕与按钮强调色会自动匹配对比度',
            onChangePatch: () => ({ preset: 'custom' }),
        },
        {
            type: 'segment',
            key: 'tone',
            label: '明暗质感',
            desc: '切换清透浅色或暗色琉璃质感',
            options: [
                { value: 'light', label: '浅色晶透' },
                { value: 'dark', label: '深色琉璃' },
            ],
        },
        {
            type: 'segment',
            key: 'backdrop',
            label: '背景底板',
            desc: '调整书架底板纹理；透出壁纸时设置页会自动保持高可读磨砂底色',
            options: [
                { value: 'aurora', label: '柔光流彩' },
                { value: 'grid', label: '建筑微格' },
                { value: 'mist', label: '纯净素雾' },
                { value: 'wallpaper', label: '透出壁纸' },
            ],
        },
        {
            type: 'segment',
            key: 'frost',
            label: '磨砂层次',
            desc: '调节玻璃顶栏与浮层的模糊度，选关闭可仅保留通透光泽',
            options: [
                { value: 'off', label: '关闭' },
                { value: 'clear', label: '清透' },
                { value: 'balanced', label: '标准' },
                { value: 'frosted', label: '浓霜' },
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
            'data-glass-backdrop': VALID_BACKDROPS.has(options.backdrop) ? options.backdrop : 'aurora',
            'data-glass-frost': VALID_FROSTS.has(options.frost) ? options.frost : DEFAULT_OPTIONS.frost,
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
