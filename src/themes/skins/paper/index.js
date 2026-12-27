/**
 * 内置皮肤 · 文库纸（日间文库纸 / 夜间暮色纸 双配色合一，支持「仅书架 / 全部界面」）
 *   - 日间文库纸：燕麦再生纸 #E4DFD5 · 软碳素墨 #2C3036 · 水洗绀蓝 #4A6984 · 落日杏木 #C68263
 *   - 夜间暮色纸：暮色黛蓝灰 #1A1E24 · 石膏白 #C9C5BE · 夜色绀蓝 #7395B3 · 落日杏木 #C68263
 */

import {
    PAPER_NATIVE_THEME_NAME,
    DUSK_NATIVE_THEME_NAME,
    BUNKO_NATIVE_THEME_REV,
    buildPaperNativeTheme,
    buildDuskNativeTheme,
} from './reader.js';

const PAPER_VARS = {
    '--sh-bg-solid': '#e4dfd5',
    '--sh-bg-rail': '#dcd6ca',
    '--sh-bg-side': '#e7e2d8',
    '--sh-bg-main': '#ece8e0',
    '--sh-bg-card': '#f5f2eb',
    '--sh-bg-card-hover': '#ebe6dc',
    '--sh-bg-input': '#e2ddd2',

    '--sh-fg': '#2c3036',
    '--sh-fg2': '#555c66',
    '--sh-fg3': '#7c828c',

    '--sh-line': 'rgba(44, 48, 54, 0.14)',
    '--sh-line-strong': 'rgba(44, 48, 54, 0.24)',
    '--sh-hover': 'rgba(74, 105, 132, 0.085)',
    '--sh-inset-hi': 'rgba(255, 253, 248, 0.85)',

    '--sh-accent': '#4a6984',
    '--sh-accent-fg': '#3b5870',
    '--sh-ring': 'rgba(74, 105, 132, 0.24)',
    '--sh-sel-bg': 'rgba(74, 105, 132, 0.12)',
    '--sh-sel-line': 'rgba(74, 105, 132, 0.44)',
    '--sh-sel-fg': '#2c3036',

    '--sh-primary': '#4a6984',
    '--sh-primary-fg': '#fffdf8',
    '--sh-primary-hover': '#3b5870',

    '--sh-danger': '#b84440',
    '--sh-danger-bg': 'rgba(184, 68, 64, 0.1)',
    '--sh-danger-line': 'rgba(184, 68, 64, 0.34)',
    '--sh-warn': '#b66c49',

    '--sh-shadow-xs': '0 1px 2px rgba(44, 48, 54, 0.07)',
    '--sh-shadow-sm': '0 2px 8px rgba(44, 48, 54, 0.09), inset 0 1px 0 rgba(255, 253, 248, 0.8)',
    '--sh-shadow-md': '0 10px 28px rgba(44, 48, 54, 0.14), inset 0 1px 0 rgba(255, 253, 248, 0.88)',
    '--sh-backdrop': 'rgba(44, 48, 54, 0.32)',
};

const PAPER_NATIVE_OVERRIDES = {
    '--SmartThemeEmColor': '#4a6984',
    '--SmartThemeUnderlineColor': '#c68263',
    '--SmartThemeQuoteColor': '#4a6984',
    '--SmartThemeBorderColor': 'rgba(44, 48, 54, 0.2)',
    '--SmartThemeBlurTintColor': '#f5f2eb',
    '--SmartThemeChatTintColor': '#ece8e0',
    '--SmartThemeUserMesBlurTintColor': '#e7e2d8',
    '--SmartThemeBotMesBlurTintColor': '#f5f2eb',
    '--black30a': 'rgba(44, 48, 54, 0.05)',
    '--black50a': 'rgba(44, 48, 54, 0.085)',
    '--black70a': 'rgba(44, 48, 54, 0.13)',
    '--black90a': 'rgba(44, 48, 54, 0.19)',
    '--grey10': '#e3ded4',
    '--grey30': '#cdc7ba',
    '--grey30a': 'rgba(44, 48, 54, 0.085)',
    '--grey50': '#9398a0',
    '--grey70': '#606770',
    '--grey7070a': 'rgba(44, 48, 54, 0.15)',
    '--white20a': 'rgba(44, 48, 54, 0.055)',
    '--white30a': 'rgba(44, 48, 54, 0.095)',
    '--white50a': 'rgba(44, 48, 54, 0.48)',
    '--white70a': 'rgba(44, 48, 54, 0.72)',
    '--italics-text-color': '#4a6984',
    '--quote-text-color': '#4a6984',
    '--chat-tint-color': '#ece8e0',
    '--blur-tint-color': '#f5f2eb',
    '--border-color': 'rgba(44, 48, 54, 0.22)',
    '--button-hover-bg': '#e2ddd2',
};

const DUSK_VARS = {
    '--sh-bg-solid': '#1a1e24',
    '--sh-bg-rail': '#14181e',
    '--sh-bg-side': '#191d23',
    '--sh-bg-main': '#1d2229',
    '--sh-bg-card': '#262c34',
    '--sh-bg-card-hover': '#2e3540',
    '--sh-bg-input': '#15191f',

    '--sh-fg': '#d4d0c8',
    '--sh-fg2': 'rgba(201, 197, 190, 0.74)',
    '--sh-fg3': 'rgba(201, 197, 190, 0.5)',

    '--sh-line': 'rgba(201, 197, 190, 0.11)',
    '--sh-line-strong': 'rgba(201, 197, 190, 0.2)',
    '--sh-hover': 'rgba(115, 149, 179, 0.11)',
    '--sh-inset-hi': 'rgba(255, 255, 255, 0.045)',

    '--sh-accent': '#7395b3',
    '--sh-accent-fg': '#8fb0ce',
    '--sh-ring': 'rgba(115, 149, 179, 0.3)',
    '--sh-sel-bg': 'rgba(115, 149, 179, 0.16)',
    '--sh-sel-line': 'rgba(115, 149, 179, 0.45)',
    '--sh-sel-fg': '#e2ded6',

    '--sh-primary': '#6387a7',
    '--sh-primary-fg': '#f6f4ef',
    '--sh-primary-hover': '#7395b3',

    '--sh-danger': '#d97875',
    '--sh-danger-bg': 'rgba(217, 120, 117, 0.14)',
    '--sh-danger-line': 'rgba(217, 120, 117, 0.36)',
    '--sh-warn': '#c68263',

    '--sh-shadow-xs': '0 1px 2px rgba(0, 0, 0, 0.36)',
    '--sh-shadow-sm': '0 2px 8px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.04)',
    '--sh-shadow-md': '0 10px 28px rgba(0, 0, 0, 0.48), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
    '--sh-backdrop': 'rgba(8, 11, 16, 0.62)',
};

const DUSK_NATIVE_OVERRIDES = {
    '--SmartThemeEmColor': '#7395b3',
    '--SmartThemeUnderlineColor': '#c68263',
    '--SmartThemeQuoteColor': '#7395b3',
    '--SmartThemeBorderColor': 'rgba(201, 197, 190, 0.18)',
    '--grey30a': 'rgba(201, 197, 190, 0.1)',
    '--grey7070a': 'rgba(201, 197, 190, 0.16)',
    '--white20a': 'rgba(201, 197, 190, 0.08)',
    '--white30a': 'rgba(201, 197, 190, 0.14)',
    '--white50a': 'rgba(201, 197, 190, 0.5)',
    '--white70a': 'rgba(201, 197, 190, 0.74)',
};

const DEFAULT_OPTIONS = {
    variant: 'paper', // paper(文库纸) | dusk(暮色纸)
};

function isDusk(options) {
    return options?.variant === 'dusk';
}

export default {
    id: 'paper',
    label: '纸质',
    icon: 'fa-solid fa-book-open',
    category: 'editorial',
    surfaceStyle: 'matte',
    iconSet: 'editorial',
    description: '温暖再生纸与深色暮色双配色，支持同步至聊天页',
    optionsTitle: '纸质配色',
    shelfLayout: {
        aspectRatio: '5 / 7',
        radiusCard: '10px',
    },
    variants: [
        {
            id: 'paper',
            label: '文库纸',
            icon: 'fa-solid fa-book-open',
            swatch: '#e4dfd5',
            preview: { bg: '#e4dfd5', card: '#f5f2eb', accent: '#4a6984', style: 'flat' },
        },
        {
            id: 'dusk',
            label: '暮色纸',
            icon: 'fa-regular fa-moon',
            swatch: '#1c2026',
            preview: { bg: '#1a1e24', card: '#262c34', accent: '#7395b3', style: 'flat' },
        },
    ],
    preview: {
        bg: '#e4dfd5',
        card: '#f5f2eb',
        accent: '#4a6984',
        style: 'flat',
    },
    capabilities: {
        shell: true,
        reader: true,
    },
    shellCss: 'themes/skins/paper/shell.css',
    defaultOptions: DEFAULT_OPTIONS,
    normalizeOptions(raw) {
        return {
            variant: raw?.variant === 'dusk' ? 'dusk' : 'paper',
        };
    },
    controls: [],
    nativeThemeName: PAPER_NATIVE_THEME_NAME,
    nativeThemeNames: [PAPER_NATIVE_THEME_NAME, DUSK_NATIVE_THEME_NAME],
    nativeThemeRev: BUNKO_NATIVE_THEME_REV,
    getLabel(options) {
        return isDusk(options) ? '暮色纸' : '文库纸';
    },
    getIcon(options) {
        return isDusk(options) ? 'fa-regular fa-moon' : 'fa-solid fa-book-open';
    },
    getPreview(options) {
        if (isDusk(options)) {
            return {
                bg: '#1a1e24',
                card: '#262c34',
                accent: '#7395b3',
                style: 'flat',
            };
        }
        return {
            bg: '#e4dfd5',
            card: '#f5f2eb',
            accent: '#4a6984',
            style: 'flat',
        };
    },
    getNativeThemeName(options) {
        return isDusk(options) ? DUSK_NATIVE_THEME_NAME : PAPER_NATIVE_THEME_NAME;
    },
    matchNativeThemeOptions(themeName) {
        if (themeName === DUSK_NATIVE_THEME_NAME) return { variant: 'dusk' };
        if (themeName === PAPER_NATIVE_THEME_NAME) return { variant: 'paper' };
        return null;
    },
    getBootBg(options) {
        return isDusk(options) ? '#1a1e24' : '#ece8e0';
    },
    resolveTokens(options) {
        if (isDusk(options)) {
            return {
                tone: 'dark',
                vars: DUSK_VARS,
                nativeOverrides: DUSK_NATIVE_OVERRIDES,
            };
        }
        return {
            tone: 'light',
            vars: PAPER_VARS,
            nativeOverrides: PAPER_NATIVE_OVERRIDES,
        };
    },
    buildNativeTheme(options) {
        return isDusk(options) ? buildDuskNativeTheme() : buildPaperNativeTheme();
    },
};
