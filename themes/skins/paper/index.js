/**
 * 内置皮肤 · 文库纸（日轻风格-日间，支持「仅书架 / 全部界面」）
 *   燕麦再生纸 #E4DFD5 · 软碳素墨 #2C3036 · 水洗绀蓝 #4A6984 · 落日杏木 #C68263
 */

import { PAPER_NATIVE_THEME_NAME, buildPaperNativeTheme } from './reader.js';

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

export default {
    id: 'paper',
    label: '文库纸',
    icon: 'fa-solid fa-book-open',
    description: '温暖的日间再生纸阅读主题',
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
    nativeThemeName: PAPER_NATIVE_THEME_NAME,
    getBootBg() {
        return '#ece8e0';
    },
    resolveTokens() {
        return {
            tone: 'light',
            vars: PAPER_VARS,
            nativeOverrides: PAPER_NATIVE_OVERRIDES,
        };
    },
    buildNativeTheme() {
        return buildPaperNativeTheme();
    },
};
