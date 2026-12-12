/**
 * 内置皮肤 · 浅色（仅作用于书架、设置页与弹窗）
 */

const LIGHT_VARS = {
    '--sh-bg-solid': '#f7f8fa',
    '--sh-bg-rail': '#eff1f5',
    '--sh-bg-side': '#f5f7fa',
    '--sh-bg-main': '#ffffff',
    '--sh-bg-card': '#ffffff',
    '--sh-bg-card-hover': '#f7f9fc',
    '--sh-bg-input': '#f1f4f9',

    '--sh-fg': '#181c24',
    '--sh-fg2': '#525a68',
    '--sh-fg3': '#838c9c',

    '--sh-line': '#e3e7ef',
    '--sh-line-strong': '#cdd3df',
    '--sh-hover': '#eceff5',
    '--sh-inset-hi': 'rgba(255, 255, 255, 0.96)',

    '--sh-accent': '#0066cc',
    '--sh-accent-fg': '#005bb8',
    '--sh-ring': 'rgba(0, 102, 204, 0.2)',
    '--sh-sel-bg': '#ebf3ff',
    '--sh-sel-line': '#7ab3ef',
    '--sh-sel-fg': '#181c24',

    '--sh-primary': '#0066cc',
    '--sh-primary-fg': '#ffffff',
    '--sh-primary-hover': '#0054ad',

    '--sh-danger': '#d9383a',
    '--sh-danger-bg': 'rgba(217, 56, 58, 0.09)',
    '--sh-danger-line': 'rgba(217, 56, 58, 0.3)',
    '--sh-warn': '#b8640b',

    '--sh-shadow-xs': '0 1px 2px rgba(15, 23, 42, 0.06)',
    '--sh-shadow-sm': '0 2px 8px rgba(15, 23, 42, 0.07), inset 0 1px 0 rgba(255, 255, 255, 0.9)',
    '--sh-shadow-md': '0 10px 28px rgba(15, 23, 42, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.95)',
    '--sh-backdrop': 'rgba(15, 23, 42, 0.28)',
};

const LIGHT_NATIVE_OVERRIDES = {
    '--SmartThemeBlurTintColor': '#ffffff',
    '--SmartThemeChatTintColor': '#f5f7fa',
    '--SmartThemeUserMesBlurTintColor': '#f1f4f9',
    '--SmartThemeBotMesBlurTintColor': '#ffffff',
    '--chat-tint-color': '#ffffff',
    '--blur-tint-color': '#f5f7fa',
};

export default {
    id: 'light',
    label: '浅色',
    icon: 'fa-regular fa-sun',
    description: '书架、设置页与弹窗使用柔和浅色，聊天页保持当前主题',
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
    getBootBg() {
        return '#f3f4f7';
    },
    resolveTokens() {
        return {
            tone: 'light',
            vars: LIGHT_VARS,
            nativeOverrides: LIGHT_NATIVE_OVERRIDES,
        };
    },
};
