/**
 * 内置视觉主题 · 动漫 Pop 风（青空漫 / 霓虹夜街，高对比分镜线条 + 全站阅读同步）
 */

import { buildBunkoNativeTheme } from '../../bunko-reader.js';

const CYAN_POP_VARS = {
    '--sh-bg-solid': '#f3f7fd',
    '--sh-bg-rail': '#e7eef9',
    '--sh-bg-side': '#edf3fc',
    '--sh-bg-main': '#f6f9fe',
    '--sh-bg-card': '#ffffff',
    '--sh-bg-card-hover': '#eef5ff',
    '--sh-bg-input': '#e9f0fb',

    '--sh-fg': '#141c2e',
    '--sh-fg2': '#3b4b6b',
    '--sh-fg3': '#697a9c',

    '--sh-line': 'rgba(20, 28, 46, 0.18)',
    '--sh-line-strong': 'rgba(20, 28, 46, 0.34)',
    '--sh-hover': 'rgba(0, 136, 255, 0.1)',
    '--sh-inset-hi': 'rgba(255, 255, 255, 0.95)',

    '--sh-accent': '#0088ff',
    '--sh-accent-fg': '#006bd6',
    '--sh-ring': 'rgba(0, 136, 255, 0.28)',
    '--sh-sel-bg': 'rgba(0, 136, 255, 0.14)',
    '--sh-sel-line': '#0088ff',
    '--sh-sel-fg': '#141c2e',

    '--sh-primary': '#0088ff',
    '--sh-primary-fg': '#ffffff',
    '--sh-primary-hover': '#0072db',

    '--sh-danger': '#e62e6b',
    '--sh-danger-bg': 'rgba(230, 46, 107, 0.11)',
    '--sh-danger-line': 'rgba(230, 46, 107, 0.42)',
    '--sh-warn': '#e58e00',

    '--sh-shadow-xs': '2px 2px 0 rgba(20, 28, 46, 0.14)',
    '--sh-shadow-sm': '3px 3px 0 rgba(20, 28, 46, 0.14)',
    '--sh-shadow-md': '5px 5px 0 rgba(20, 28, 46, 0.18)',
    '--sh-backdrop': 'rgba(14, 20, 34, 0.36)',
};

const CYAN_NATIVE_OVERRIDES = {
    '--SmartThemeEmColor': '#0088ff',
    '--SmartThemeUnderlineColor': '#ff3d7f',
    '--SmartThemeQuoteColor': '#006bd6',
    '--SmartThemeBorderColor': 'rgba(20, 28, 46, 0.25)',
    '--SmartThemeBlurTintColor': '#ffffff',
    '--SmartThemeChatTintColor': '#f6f9fe',
    '--SmartThemeUserMesBlurTintColor': '#edf3fc',
    '--SmartThemeBotMesBlurTintColor': '#ffffff',
    '--black30a': 'rgba(20, 28, 46, 0.05)',
    '--black50a': 'rgba(20, 28, 46, 0.09)',
    '--black70a': 'rgba(20, 28, 46, 0.15)',
    '--black90a': 'rgba(20, 28, 46, 0.22)',
    '--grey10': '#e8effa',
    '--grey30': '#cfdaf0',
    '--grey30a': 'rgba(20, 28, 46, 0.1)',
    '--grey50': '#7a8caf',
    '--grey70': '#465778',
    '--grey7070a': 'rgba(20, 28, 46, 0.18)',
    '--white20a': 'rgba(20, 28, 46, 0.06)',
    '--white30a': 'rgba(20, 28, 46, 0.1)',
    '--white50a': 'rgba(20, 28, 46, 0.5)',
};

const NEON_POP_VARS = {
    '--sh-bg-solid': '#131420',
    '--sh-bg-rail': '#0e0f18',
    '--sh-bg-side': '#161827',
    '--sh-bg-main': '#151725',
    '--sh-bg-card': '#1e2034',
    '--sh-bg-card-hover': '#262943',
    '--sh-bg-input': '#10121e',

    '--sh-fg': '#f4f6ff',
    '--sh-fg2': '#b2b8d6',
    '--sh-fg3': '#7c84ab',

    '--sh-line': 'rgba(255, 79, 154, 0.22)',
    '--sh-line-strong': 'rgba(56, 214, 255, 0.36)',
    '--sh-hover': 'rgba(255, 79, 154, 0.12)',
    '--sh-inset-hi': 'rgba(255, 255, 255, 0.08)',

    '--sh-accent': '#ff4f9a',
    '--sh-accent-fg': '#ff77b3',
    '--sh-ring': 'rgba(255, 79, 154, 0.34)',
    '--sh-sel-bg': 'rgba(255, 79, 154, 0.18)',
    '--sh-sel-line': '#ff4f9a',
    '--sh-sel-fg': '#ffffff',

    '--sh-primary': '#ff4f9a',
    '--sh-primary-fg': '#ffffff',
    '--sh-primary-hover': '#ff68a8',

    '--sh-danger': '#ff5b6e',
    '--sh-danger-bg': 'rgba(255, 91, 110, 0.16)',
    '--sh-danger-line': 'rgba(255, 91, 110, 0.42)',
    '--sh-warn': '#ffd159',

    '--sh-shadow-xs': '2px 2px 0 rgba(56, 214, 255, 0.22)',
    '--sh-shadow-sm': '3px 3px 0 rgba(255, 79, 154, 0.28)',
    '--sh-shadow-md': '5px 5px 0 rgba(255, 79, 154, 0.36)',
    '--sh-backdrop': 'rgba(6, 7, 14, 0.62)',
};

const NEON_NATIVE_OVERRIDES = {
    '--SmartThemeEmColor': '#ff4f9a',
    '--SmartThemeUnderlineColor': '#38d6ff',
    '--SmartThemeQuoteColor': '#ff77b3',
    '--SmartThemeBorderColor': 'rgba(56, 214, 255, 0.28)',
    '--SmartThemeBlurTintColor': '#1e2034',
    '--SmartThemeChatTintColor': '#151725',
    '--SmartThemeUserMesBlurTintColor': '#252742',
    '--SmartThemeBotMesBlurTintColor': '#1b1d30',
    '--black30a': 'rgba(6, 7, 14, 0.26)',
    '--black50a': 'rgba(6, 7, 14, 0.42)',
    '--black70a': 'rgba(6, 7, 14, 0.58)',
    '--black90a': 'rgba(6, 7, 14, 0.76)',
    '--grey10': '#252740',
    '--grey30': '#35395a',
    '--grey30a': 'rgba(56, 214, 255, 0.16)',
    '--grey50': '#6f77a0',
    '--grey70': '#a8b0d4',
    '--grey7070a': 'rgba(56, 214, 255, 0.22)',
    '--white20a': 'rgba(244, 246, 255, 0.08)',
    '--white30a': 'rgba(244, 246, 255, 0.14)',
    '--white50a': 'rgba(244, 246, 255, 0.5)',
};

function buildAnimeNativeTheme(variantId) {
    if (variantId === 'neon') {
        return buildBunkoNativeTheme({
            name: 'BetterTavern - 霓虹漫',
            commentTitle: '霓虹夜街分镜',
            colorScheme: 'dark',
            rev: 'anime-neon-1',
            ril: {
                paper: '#151725',
                paperSoft: '#1b1d30',
                paperDeep: '#10121d',
                ink: '#f4f6ff',
                inkSoft: '#b2b8d6',
                inkFaint: 'rgba(56, 214, 255, 0.2)',
                navy: '#ff4f9a',
                navyFaint: 'rgba(255, 79, 154, 0.12)',
                apricot: '#38d6ff',
                apricotFaint: 'rgba(56, 214, 255, 0.12)',
                rule: 'rgba(56, 214, 255, 0.16)',
                noteBg: 'rgba(30, 32, 52, 0.95)',
                noteShadow: '3px 3px 0 rgba(255, 79, 154, 0.24)',
            },
            rd: {
                surface: 'rgba(22, 24, 39, 0.95)',
                hover: 'rgba(255, 79, 154, 0.14)',
                fg: '#f4f6ff',
                fgMuted: '#b2b8d6',
                border: 'rgba(56, 214, 255, 0.3)',
                accent: '#ff77b3',
                accentBg: 'rgba(255, 79, 154, 0.2)',
                accentBorder: '#ff4f9a',
                shadow: '3px 3px 0 rgba(255, 79, 154, 0.28)',
            },
            scrollbarColor: '#6972a0',
            chatBg: 'rgba(21, 23, 37, 0.96)',
            avatarShadow: '2px 2px 0 #ff4f9a',
            mesBlockShadow: '0 1px 3px rgba(6, 7, 14, 0.24)',
            dashFillHex: '#ff4f9a',
            dashFillOpacity: '0.6',
            blockquoteNestedBg: 'rgba(56, 214, 255, 0.08)',
            blockquoteNestedBorder: '#38d6ff',
            linkUnderlineColor: 'rgba(56, 214, 255, 0.5)',
            codeBg: 'rgba(244, 246, 255, 0.07)',
            codeBorder: 'rgba(56, 214, 255, 0.2)',
            preBg: 'rgba(14, 15, 24, 0.92)',
            preBorder: 'rgba(56, 214, 255, 0.24)',
            hljs: {
                comment: '#7c84ab',
                keyword: '#ff4f9a',
                string: '#7df5b8',
                number: '#ffd159',
                title: '#38d6ff',
                type: '#b894ff',
                variable: '#f4f6ff',
                deletion: '#ff5b6e',
            },
            thBg: 'rgba(255, 79, 154, 0.16)',
            selectionBg: 'rgba(255, 79, 154, 0.34)',
            reasoningHeaderBg: 'rgba(56, 214, 255, 0.14)',
            reasoningBodyBg: 'rgba(56, 214, 255, 0.07)',
            sendFormBg: 'rgba(16, 18, 30, 0.97)',
            sendFormShadow: '0 -2px 0 rgba(56, 214, 255, 0.24)',
            textareaBg: 'rgba(244, 246, 255, 0.06)',
            textareaBorder: 'rgba(56, 214, 255, 0.26)',
            textareaPlaceholder: 'rgba(178, 184, 214, 0.42)',
            qrBtnBg: 'rgba(30, 32, 52, 0.94)',
            nativeColors: {
                mainText: 'rgba(244, 246, 255, 1)',
                italicsText: 'rgba(255, 79, 154, 1)',
                underlineText: 'rgba(56, 214, 255, 1)',
                quoteText: 'rgba(255, 119, 179, 1)',
                blurTint: 'rgba(22, 24, 39, 0.96)',
                chatTint: 'rgba(21, 23, 37, 0.96)',
                userMesBlurTint: 'rgba(37, 39, 66, 0.94)',
                botMesBlurTint: 'rgba(27, 29, 48, 0.94)',
                border: 'rgba(56, 214, 255, 0.26)',
            },
        });
    }

    return buildBunkoNativeTheme({
        name: 'BetterTavern - 青空漫',
        commentTitle: '青空少年漫分镜',
        colorScheme: 'light',
        rev: 'anime-cyan-1',
        ril: {
            paper: '#f6f9fe',
            paperSoft: '#edf3fc',
            paperDeep: '#e2ecfa',
            ink: '#141c2e',
            inkSoft: '#3b4b6b',
            inkFaint: 'rgba(20, 28, 46, 0.18)',
            navy: '#0088ff',
            navyFaint: 'rgba(0, 136, 255, 0.1)',
            apricot: '#ff3d7f',
            apricotFaint: 'rgba(255, 61, 127, 0.1)',
            rule: 'rgba(20, 28, 46, 0.14)',
            noteBg: 'rgba(255, 255, 255, 0.96)',
            noteShadow: '3px 3px 0 rgba(20, 28, 46, 0.12)',
        },
        rd: {
            surface: 'rgba(237, 243, 252, 0.96)',
            hover: 'rgba(0, 136, 255, 0.12)',
            fg: '#141c2e',
            fgMuted: '#3b4b6b',
            border: 'rgba(20, 28, 46, 0.28)',
            accent: '#006bd6',
            accentBg: 'rgba(0, 136, 255, 0.14)',
            accentBorder: '#0088ff',
            shadow: '3px 3px 0 rgba(20, 28, 46, 0.14)',
        },
        scrollbarColor: '#7a90b8',
        chatBg: 'rgba(246, 249, 254, 0.97)',
        avatarShadow: '2px 2px 0 #141c2e',
        mesBlockShadow: '0 1px 2px rgba(20, 28, 46, 0.08)',
        dashFillHex: '#0088ff',
        dashFillOpacity: '0.55',
        blockquoteNestedBg: 'rgba(0, 136, 255, 0.06)',
        blockquoteNestedBorder: '#0088ff',
        linkUnderlineColor: 'rgba(0, 136, 255, 0.45)',
        codeBg: 'rgba(20, 28, 46, 0.06)',
        codeBorder: 'rgba(20, 28, 46, 0.18)',
        preBg: 'rgba(237, 243, 252, 0.9)',
        preBorder: 'rgba(20, 28, 46, 0.2)',
        hljs: {
            comment: '#697a9c',
            keyword: '#0088ff',
            string: '#0e8f65',
            number: '#ff3d7f',
            title: '#005bb5',
            type: '#6f42c1',
            variable: '#141c2e',
            deletion: '#e62e6b',
        },
        thBg: 'rgba(0, 136, 255, 0.12)',
        selectionBg: 'rgba(0, 136, 255, 0.22)',
        reasoningHeaderBg: 'rgba(0, 136, 255, 0.11)',
        reasoningBodyBg: 'rgba(0, 136, 255, 0.05)',
        sendFormBg: 'rgba(237, 243, 252, 0.98)',
        sendFormShadow: '0 -2px 0 rgba(20, 28, 46, 0.14)',
        textareaBg: '#ffffff',
        textareaBorder: 'rgba(20, 28, 46, 0.24)',
        textareaPlaceholder: 'rgba(59, 75, 107, 0.45)',
        qrBtnBg: '#ffffff',
        nativeColors: {
            mainText: 'rgba(20, 28, 46, 1)',
            italicsText: 'rgba(0, 136, 255, 1)',
            underlineText: 'rgba(255, 61, 127, 1)',
            quoteText: 'rgba(0, 107, 214, 1)',
            blurTint: 'rgba(237, 243, 252, 0.96)',
            chatTint: 'rgba(246, 249, 254, 0.97)',
            userMesBlurTint: 'rgba(237, 243, 252, 0.95)',
            botMesBlurTint: 'rgba(255, 255, 255, 0.95)',
            border: 'rgba(20, 28, 46, 0.22)',
        },
    });
}

export default {
    id: 'anime',
    label: '动漫 Pop',
    locked: true,
    lockedReason: '该主题尚未完成，敬请期待',
    inTopbarCycle: false,
    icon: 'fa-solid fa-bolt',
    category: 'pop',
    surfaceStyle: 'comic',
    iconSet: 'pop',
    description: '高对比漫感分镜框线与硬边阴影风格（青空漫 / 霓虹漫），支持全站同步阅读页',
    optionsTitle: '动漫 Pop 定制',
    shelfLayout: {
        aspectRatio: '5 / 7',
        radiusCard: '9px',
        cardBorder: '2px solid var(--sh-line-strong)',
        cardShadow: '3px 3px 0 var(--sh-line)',
    },
    variants: [
        {
            id: 'cyan',
            label: '青空漫',
            swatch: '#f3f7fd',
            defaultFx: 'sparkles',
            preview: { bg: '#f3f7fd', card: '#ffffff', accent: '#0088ff', style: 'flat' },
        },
        {
            id: 'neon',
            label: '霓虹漫',
            swatch: '#151725',
            defaultFx: 'sparkles',
            preview: { bg: '#151725', card: '#1e2034', accent: '#ff4f9a', style: 'flat' },
        },
    ],
    fxPresets: [
        { id: 'sparkles', label: '星闪' },
        { id: 'snow', label: '流光' },
        { id: 'none', label: '关闭' },
    ],
    defaultFx: 'sparkles',
    preview: {
        bg: '#f3f7fd',
        card: '#ffffff',
        accent: '#0088ff',
        style: 'flat',
    },
    capabilities: {
        shell: true,
        reader: true,
    },
    shellCss: 'themes/skins/anime/shell.css',
    defaultOptions: {
        variant: 'cyan',
        fx: 'sparkles',
    },
    normalizeOptions(raw) {
        const variant = raw?.variant === 'neon' ? 'neon' : 'cyan';
        const fx = raw?.fx === 'snow' || raw?.fx === 'none' ? raw.fx : 'sparkles';
        return { variant, fx };
    },
    controls: [],
    nativeThemeRev: 'anime-1',
    getLabel(options) {
        return options?.variant === 'neon' ? '霓虹漫' : '青空漫';
    },
    getPreview(options) {
        if (options?.variant === 'neon') {
            return { bg: '#151725', card: '#1e2034', accent: '#ff4f9a', style: 'flat' };
        }
        return { bg: '#f3f7fd', card: '#ffffff', accent: '#0088ff', style: 'flat' };
    },
    getBootBg(options) {
        return options?.variant === 'neon' ? '#151725' : '#f6f9fe';
    },
    resolveTokens(options) {
        if (options?.variant === 'neon') {
            return {
                tone: 'dark',
                vars: NEON_POP_VARS,
                nativeOverrides: NEON_NATIVE_OVERRIDES,
            };
        }
        return {
            tone: 'light',
            vars: CYAN_POP_VARS,
            nativeOverrides: CYAN_NATIVE_OVERRIDES,
        };
    },
    buildNativeTheme(options) {
        return buildAnimeNativeTheme(options?.variant === 'neon' ? 'neon' : 'cyan');
    },
};
