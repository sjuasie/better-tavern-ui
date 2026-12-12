/**
 * 内置皮肤 · 暮色纸（日轻风格-深色，支持「仅书架 / 全部界面」）
 *   暮色黛蓝灰 #1A1E24 · 石膏白 #C9C5BE · 夜色绀蓝 #7395B3 · 落日杏木 #C68263
 */

import { DUSK_NATIVE_THEME_NAME, buildDuskNativeTheme } from './reader.js';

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

export default {
    id: 'dusk',
    label: '暮色纸',
    icon: 'fa-regular fa-moon',
    description: '柔和的夜间深色纸面阅读主题',
    preview: {
        bg: '#1a1e24',
        card: '#262c34',
        accent: '#7395b3',
        style: 'flat',
    },
    capabilities: {
        shell: true,
        reader: true,
    },
    nativeThemeName: DUSK_NATIVE_THEME_NAME,
    getBootBg() {
        return '#1a1e24';
    },
    resolveTokens() {
        return {
            tone: 'dark',
            vars: DUSK_VARS,
            nativeOverrides: DUSK_NATIVE_OVERRIDES,
        };
    },
    buildNativeTheme() {
        return buildDuskNativeTheme();
    },
};
