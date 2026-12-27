/**
 * 内置皮肤 · 极简（仅作用于书架、设置页与弹窗，保持 id: 'light' 兼容老用户配置）
 *   内置 8 套清爽克制的纯色明暗配色 + 可自定义强调色，零视觉噪点，聊天页保持当前主题。
 */

import {
    normalizeHex,
    mixHex,
    rgba,
    ensureContrast,
    pickOnColor,
} from '../../color-utils.js';

const MINIMAL_PRESETS = [
    {
        id: 'snow',
        label: '纯净雪白',
        title: '清爽高对比浅灰白，经典极简默认配色',
        tone: 'light',
        swatch: 'linear-gradient(135deg, #ffffff 0%, #e9edf4 100%)',
        accent: '#0066cc',
        bgSolid: '#f7f8fa',
        bgRail: '#eff1f5',
        bgSide: '#f5f7fa',
        bgMain: '#ffffff',
        bgCard: '#ffffff',
        bgCardHover: '#f7f9fc',
        bgInput: '#f1f4f9',
        fg: '#181c24',
        fg2: '#525a68',
        fg3: '#838c9c',
        line: '#e3e7ef',
        lineStrong: '#cdd3df',
        hover: '#eceff5',
        bootBg: '#f3f4f7',
    },
    {
        id: 'ivory',
        label: '暖米象牙',
        title: '柔和低蓝光暖象牙白，长时间浏览更护眼',
        tone: 'light',
        swatch: 'linear-gradient(135deg, #fdfcf8 0%, #ede8dc 100%)',
        accent: '#3b6998',
        bgSolid: '#f6f3ec',
        bgRail: '#ede9df',
        bgSide: '#f3f0e8',
        bgMain: '#fbf9f4',
        bgCard: '#ffffff',
        bgCardHover: '#f6f3ec',
        bgInput: '#efece3',
        fg: '#25231f',
        fg2: '#5c584f',
        fg3: '#8c867a',
        line: '#e6e1d5',
        lineStrong: '#d2cbbd',
        hover: '#ebe6db',
        bootBg: '#f5f2ea',
    },
    {
        id: 'sage',
        label: '清岚薄荷',
        title: '淡雅薄荷雾青，静谧柔和不刺眼',
        tone: 'light',
        swatch: 'linear-gradient(135deg, #f6fbf8 0%, #d8eae2 100%)',
        accent: '#237860',
        bgSolid: '#eef4f1',
        bgRail: '#e4ede8',
        bgSide: '#ebf2ee',
        bgMain: '#f6faf8',
        bgCard: '#ffffff',
        bgCardHover: '#eff6f2',
        bgInput: '#e7f0eb',
        fg: '#182420',
        fg2: '#4a6058',
        fg3: '#7a9087',
        line: '#d8e5de',
        lineStrong: '#bfd2c8',
        hover: '#e3ede8',
        bootBg: '#eef4f1',
    },
    {
        id: 'mist',
        label: '微薰雾蓝',
        title: '淡冷灰蓝极简风，通透理性',
        tone: 'light',
        swatch: 'linear-gradient(135deg, #f6f8fd 0%, #dce4f4 100%)',
        accent: '#3560c4',
        bgSolid: '#eef2f8',
        bgRail: '#e5ebf5',
        bgSide: '#ecf0f7',
        bgMain: '#f7f9fd',
        bgCard: '#ffffff',
        bgCardHover: '#f0f4fb',
        bgInput: '#e8eef7',
        fg: '#192030',
        fg2: '#4d5870',
        fg3: '#7e8aa3',
        line: '#dce3f0',
        lineStrong: '#c4cfe3',
        hover: '#e4ebf6',
        bootBg: '#eef2f8',
    },
    {
        id: 'slate',
        label: '深空石板',
        title: '现代极简中性深灰，耐看百搭',
        tone: 'dark',
        swatch: 'linear-gradient(135deg, #2b303b 0%, #171920 100%)',
        accent: '#5496ff',
        bgSolid: '#181a20',
        bgRail: '#13151a',
        bgSide: '#171920',
        bgMain: '#1c1f26',
        bgCard: '#232730',
        bgCardHover: '#2a2f3a',
        bgInput: '#14161c',
        fg: '#eceef3',
        fg2: 'rgba(236, 238, 243, 0.72)',
        fg3: 'rgba(236, 238, 243, 0.48)',
        line: 'rgba(255, 255, 255, 0.085)',
        lineStrong: 'rgba(255, 255, 255, 0.16)',
        hover: 'rgba(255, 255, 255, 0.065)',
        bootBg: '#181a20',
    },
    {
        id: 'carbon',
        label: '纯黑曜碳',
        title: '深邃高对比炭黑，适合 OLED 与夜间阅读',
        tone: 'dark',
        swatch: 'linear-gradient(135deg, #22252b 0%, #0d0e11 100%)',
        accent: '#68a4ff',
        bgSolid: '#0f1013',
        bgRail: '#0a0b0d',
        bgSide: '#101216',
        bgMain: '#131519',
        bgCard: '#1a1d23',
        bgCardHover: '#22262e',
        bgInput: '#0c0d10',
        fg: '#f0f2f6',
        fg2: 'rgba(240, 242, 246, 0.72)',
        fg3: 'rgba(240, 242, 246, 0.46)',
        line: 'rgba(255, 255, 255, 0.09)',
        lineStrong: 'rgba(255, 255, 255, 0.17)',
        hover: 'rgba(255, 255, 255, 0.07)',
        bootBg: '#0f1013',
    },
    {
        id: 'nord',
        label: '北欧极夜',
        title: '冷调黛蓝灰极简配色，温润沉静',
        tone: 'dark',
        swatch: 'linear-gradient(135deg, #3b4456 0%, #232834 100%)',
        accent: '#82bdd9',
        bgSolid: '#232834',
        bgRail: '#1d212b',
        bgSide: '#212632',
        bgMain: '#272d3a',
        bgCard: '#2f3646',
        bgCardHover: '#374052',
        bgInput: '#1d222c',
        fg: '#e6ecf5',
        fg2: 'rgba(230, 236, 245, 0.74)',
        fg3: 'rgba(230, 236, 245, 0.5)',
        line: 'rgba(216, 226, 244, 0.1)',
        lineStrong: 'rgba(216, 226, 244, 0.19)',
        hover: 'rgba(130, 189, 217, 0.1)',
        bootBg: '#232834',
    },
    {
        id: 'espresso',
        label: '暖棕咖墨',
        title: '低蓝光深褐暖墨，夜间舒适不冷冽',
        tone: 'dark',
        swatch: 'linear-gradient(135deg, #3c342d 0%, #1d1916 100%)',
        accent: '#d2935e',
        bgSolid: '#1d1a17',
        bgRail: '#161411',
        bgSide: '#1b1815',
        bgMain: '#211e1a',
        bgCard: '#2a2621',
        bgCardHover: '#332e28',
        bgInput: '#171412',
        fg: '#ebe5dc',
        fg2: 'rgba(235, 229, 220, 0.74)',
        fg3: 'rgba(235, 229, 220, 0.48)',
        line: 'rgba(235, 225, 210, 0.1)',
        lineStrong: 'rgba(235, 225, 210, 0.19)',
        hover: 'rgba(210, 147, 94, 0.1)',
        bootBg: '#1d1a17',
    },
];

const PRESET_BY_ID = new Map(MINIMAL_PRESETS.map(p => [p.id, p]));

const DEFAULT_OPTIONS = {
    preset: 'snow',
    accent: '#0066cc',
};

function resolveMinimalTokens(options) {
    const preset = PRESET_BY_ID.get(options?.preset) || MINIMAL_PRESETS[0];
    const isLight = preset.tone === 'light';
    const rawAccent = normalizeHex(options?.accent, preset.accent);
    const accent = ensureContrast(rawAccent, preset.bgMain, isLight ? 4.2 : 4.6, isLight);
    const accentFg = isLight
        ? ensureContrast(mixHex(accent, '#000000', 0.1), preset.bgSide, 4.8, true)
        : ensureContrast(mixHex(accent, '#ffffff', 0.14), preset.bgMain, 5.2, false);
    const primary = isLight ? ensureContrast(rawAccent, '#ffffff', 3.8, true) : accent;
    const primaryHover = mixHex(primary, isLight ? '#000000' : '#ffffff', 0.12);
    const primaryFg = pickOnColor(primary, '#12151c', '#ffffff');

    const vars = {
        '--sh-bg-solid': preset.bgSolid,
        '--sh-bg-rail': preset.bgRail,
        '--sh-bg-side': preset.bgSide,
        '--sh-bg-main': preset.bgMain,
        '--sh-bg-card': preset.bgCard,
        '--sh-bg-card-hover': preset.bgCardHover,
        '--sh-bg-input': preset.bgInput,

        '--sh-fg': preset.fg,
        '--sh-fg2': preset.fg2,
        '--sh-fg3': preset.fg3,

        '--sh-line': preset.line,
        '--sh-line-strong': preset.lineStrong,
        '--sh-hover': preset.hover,
        '--sh-inset-hi': isLight ? 'rgba(255, 255, 255, 0.94)' : 'rgba(255, 255, 255, 0.05)',

        '--sh-accent': accent,
        '--sh-accent-fg': accentFg,
        '--sh-ring': rgba(accent, isLight ? 0.22 : 0.3),
        '--sh-sel-bg': rgba(accent, isLight ? 0.1 : 0.16),
        '--sh-sel-line': rgba(accent, isLight ? 0.42 : 0.48),
        '--sh-sel-fg': preset.fg,

        '--sh-primary': primary,
        '--sh-primary-fg': primaryFg,
        '--sh-primary-hover': primaryHover,

        '--sh-danger': isLight ? '#d9383a' : '#ef6668',
        '--sh-danger-bg': isLight ? 'rgba(217, 56, 58, 0.09)' : 'rgba(239, 102, 104, 0.15)',
        '--sh-danger-line': isLight ? 'rgba(217, 56, 58, 0.3)' : 'rgba(239, 102, 104, 0.38)',
        '--sh-warn': isLight ? '#b8640b' : '#e5a44c',

        '--sh-shadow-xs': isLight ? '0 1px 2px rgba(15, 23, 42, 0.06)' : '0 1px 2px rgba(0, 0, 0, 0.34)',
        '--sh-shadow-sm': isLight
            ? '0 2px 8px rgba(15, 23, 42, 0.07), inset 0 1px 0 rgba(255, 255, 255, 0.9)'
            : '0 2px 8px rgba(0, 0, 0, 0.38), inset 0 1px 0 rgba(255, 255, 255, 0.04)',
        '--sh-shadow-md': isLight
            ? '0 10px 28px rgba(15, 23, 42, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.95)'
            : '0 10px 28px rgba(0, 0, 0, 0.48), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
        '--sh-backdrop': isLight ? 'rgba(15, 23, 42, 0.28)' : 'rgba(4, 6, 12, 0.6)',
    };

    const nativeOverrides = {
        '--SmartThemeBlurTintColor': preset.bgCard,
        '--SmartThemeChatTintColor': preset.bgSide,
        '--SmartThemeUserMesBlurTintColor': preset.bgInput,
        '--SmartThemeBotMesBlurTintColor': preset.bgCard,
        '--chat-tint-color': preset.bgMain,
        '--blur-tint-color': preset.bgSide,
    };

    return {
        tone: preset.tone,
        bootBg: preset.bootBg,
        preview: { bg: preset.bgRail, card: preset.bgCard, accent, style: 'flat' },
        vars,
        nativeOverrides,
        preset,
    };
}

export default {
    id: 'light',
    label: '极简',
    icon: 'fa-regular fa-sun',
    category: 'minimal',
    surfaceStyle: 'flat',
    iconSet: 'default',
    description: '清爽克制的纯色书架与设置页，内置多套明暗配色，聊天页保持当前主题',
    optionsTitle: '极简配色',
    preview: {
        bg: '#eff1f5',
        card: '#ffffff',
        accent: '#0066cc',
        style: 'flat',
    },
    capabilities: {
        shell: true,
        reader: false,
    },
    defaultOptions: DEFAULT_OPTIONS,
    normalizeOptions(raw) {
        const presetId = PRESET_BY_ID.has(raw?.preset) ? raw.preset : DEFAULT_OPTIONS.preset;
        const matched = PRESET_BY_ID.get(presetId);
        const accent = normalizeHex(raw?.accent, matched.accent);
        return { preset: presetId, accent };
    },
    controls: [
        {
            type: 'swatches',
            key: 'preset',
            label: '精选纯色',
            desc: '选择浅色或深色极简基调',
            items: MINIMAL_PRESETS.map(p => ({
                id: p.id,
                label: p.label,
                title: p.title,
                swatch: p.swatch,
                accent: p.accent,
                patch: {
                    accent: p.accent,
                },
            })),
        },
        {
            type: 'color',
            key: 'accent',
            label: '强调色',
            desc: '自定义按钮、选中态与高亮强调色，自动校准可读对比度',
        },
    ],
    getLabel(options) {
        const p = PRESET_BY_ID.get(options?.preset) || MINIMAL_PRESETS[0];
        return `极简 · ${p.label}`;
    },
    getIcon(options) {
        const p = PRESET_BY_ID.get(options?.preset) || MINIMAL_PRESETS[0];
        return p.tone === 'dark' ? 'fa-solid fa-moon' : 'fa-regular fa-sun';
    },
    getPreview(options) {
        return resolveMinimalTokens(options).preview;
    },
    getBootBg(options) {
        return resolveMinimalTokens(options).bootBg;
    },
    resolveTokens(options) {
        const r = resolveMinimalTokens(options);
        return {
            tone: r.tone,
            vars: r.vars,
            nativeOverrides: r.nativeOverrides,
        };
    },
};
