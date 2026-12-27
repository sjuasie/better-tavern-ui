/**
 * 内置主题家族 · 猫猫系列（艾露猫暖棕日记 / 蓝色猫夜空物语，支持全站与单一托管槽位阅读页）
 */

import { buildBunkoNativeTheme } from '../../bunko-reader.js';

const PALICO_VARS = {
    '--sh-bg-solid': '#f6efe3',
    '--sh-bg-rail': '#ede2cf',
    '--sh-bg-side': '#f3eadb',
    '--sh-bg-main': '#faf4ea',
    '--sh-bg-card': '#fffbf3',
    '--sh-bg-card-hover': '#f7eedf',
    '--sh-bg-input': '#efe4d3',

    '--sh-fg': '#3b2b20',
    '--sh-fg2': '#6d5443',
    '--sh-fg3': '#967c68',

    '--sh-line': 'rgba(116, 79, 51, 0.16)',
    '--sh-line-strong': 'rgba(116, 79, 51, 0.28)',
    '--sh-hover': 'rgba(201, 109, 59, 0.09)',
    '--sh-inset-hi': 'rgba(255, 252, 245, 0.9)',

    '--sh-accent': '#c96d3b',
    '--sh-accent-fg': '#a65326',
    '--sh-ring': 'rgba(201, 109, 59, 0.26)',
    '--sh-sel-bg': 'rgba(201, 109, 59, 0.14)',
    '--sh-sel-line': 'rgba(201, 109, 59, 0.48)',
    '--sh-sel-fg': '#3b2b20',

    '--sh-primary': '#c96d3b',
    '--sh-primary-fg': '#fffaf2',
    '--sh-primary-hover': '#b45a2a',

    '--sh-danger': '#c24343',
    '--sh-danger-bg': 'rgba(194, 67, 67, 0.11)',
    '--sh-danger-line': 'rgba(194, 67, 67, 0.35)',
    '--sh-warn': '#c97b32',

    '--sh-shadow-xs': '0 1px 2px rgba(72, 46, 26, 0.08)',
    '--sh-shadow-sm': '0 3px 10px rgba(72, 46, 26, 0.09), inset 0 1px 0 rgba(255, 252, 245, 0.85)',
    '--sh-shadow-md': '0 12px 30px rgba(72, 46, 26, 0.14)',
    '--sh-backdrop': 'rgba(59, 43, 32, 0.32)',
};

const PALICO_NATIVE_OVERRIDES = {
    '--SmartThemeEmColor': '#c96d3b',
    '--SmartThemeUnderlineColor': '#d88c52',
    '--SmartThemeQuoteColor': '#b45a2a',
    '--SmartThemeBorderColor': 'rgba(116, 79, 51, 0.22)',
    '--SmartThemeBlurTintColor': '#fffbf3',
    '--SmartThemeChatTintColor': '#faf4ea',
    '--SmartThemeUserMesBlurTintColor': '#f3eadb',
    '--SmartThemeBotMesBlurTintColor': '#fffbf3',
    '--black30a': 'rgba(72, 46, 26, 0.05)',
    '--black50a': 'rgba(72, 46, 26, 0.09)',
    '--black70a': 'rgba(72, 46, 26, 0.14)',
    '--black90a': 'rgba(72, 46, 26, 0.2)',
    '--grey10': '#efe5d6',
    '--grey30': '#decbb3',
    '--grey30a': 'rgba(116, 79, 51, 0.1)',
    '--grey50': '#9c8370',
    '--grey70': '#6d5443',
    '--grey7070a': 'rgba(116, 79, 51, 0.16)',
    '--white20a': 'rgba(116, 79, 51, 0.06)',
    '--white30a': 'rgba(116, 79, 51, 0.1)',
    '--white50a': 'rgba(116, 79, 51, 0.45)',
};

const BLUECAT_VARS = {
    '--sh-bg-solid': '#192030',
    '--sh-bg-rail': '#131926',
    '--sh-bg-side': '#171d2c',
    '--sh-bg-main': '#1b2232',
    '--sh-bg-card': '#232c41',
    '--sh-bg-card-hover': '#2a354e',
    '--sh-bg-input': '#141a28',

    '--sh-fg': '#e6eefb',
    '--sh-fg2': '#a8bad8',
    '--sh-fg3': '#7689ab',

    '--sh-line': 'rgba(130, 174, 240, 0.16)',
    '--sh-line-strong': 'rgba(130, 174, 240, 0.28)',
    '--sh-hover': 'rgba(109, 182, 255, 0.11)',
    '--sh-inset-hi': 'rgba(216, 232, 255, 0.07)',

    '--sh-accent': '#6db6ff',
    '--sh-accent-fg': '#8ac7ff',
    '--sh-ring': 'rgba(109, 182, 255, 0.28)',
    '--sh-sel-bg': 'rgba(109, 182, 255, 0.16)',
    '--sh-sel-line': 'rgba(109, 182, 255, 0.48)',
    '--sh-sel-fg': '#e6eefb',

    '--sh-primary': '#58a4f2',
    '--sh-primary-fg': '#0b1422',
    '--sh-primary-hover': '#72b4f8',

    '--sh-danger': '#ec6f78',
    '--sh-danger-bg': 'rgba(236, 111, 120, 0.14)',
    '--sh-danger-line': 'rgba(236, 111, 120, 0.36)',
    '--sh-warn': '#e5aa58',

    '--sh-shadow-xs': '0 1px 3px rgba(6, 10, 18, 0.35)',
    '--sh-shadow-sm': '0 4px 14px rgba(6, 10, 18, 0.4), inset 0 1px 0 rgba(216, 232, 255, 0.06)',
    '--sh-shadow-md': '0 14px 32px rgba(6, 10, 18, 0.56)',
    '--sh-backdrop': 'rgba(6, 10, 18, 0.56)',
};

const BLUECAT_NATIVE_OVERRIDES = {
    '--SmartThemeEmColor': '#6db6ff',
    '--SmartThemeUnderlineColor': '#f0a6ca',
    '--SmartThemeQuoteColor': '#8ac7ff',
    '--SmartThemeBorderColor': 'rgba(130, 174, 240, 0.2)',
    '--SmartThemeBlurTintColor': '#232c41',
    '--SmartThemeChatTintColor': '#1b2232',
    '--SmartThemeUserMesBlurTintColor': '#28334c',
    '--SmartThemeBotMesBlurTintColor': '#20283b',
    '--black30a': 'rgba(6, 10, 18, 0.24)',
    '--black50a': 'rgba(6, 10, 18, 0.38)',
    '--black70a': 'rgba(6, 10, 18, 0.54)',
    '--black90a': 'rgba(6, 10, 18, 0.72)',
    '--grey10': '#29334a',
    '--grey30': '#3b4866',
    '--grey30a': 'rgba(130, 174, 240, 0.14)',
    '--grey50': '#697c9e',
    '--grey70': '#99add0',
    '--grey7070a': 'rgba(130, 174, 240, 0.22)',
    '--white20a': 'rgba(216, 232, 255, 0.08)',
    '--white30a': 'rgba(216, 232, 255, 0.14)',
    '--white50a': 'rgba(216, 232, 255, 0.48)',
};

function buildCatNativeTheme(variantId) {
    if (variantId === 'bluecat') {
        return buildBunkoNativeTheme({
            name: 'BetterTavern - 蓝色猫',
            commentTitle: '蓝色猫夜空物语',
            colorScheme: 'dark',
            rev: 'cat-blue-1',
            ril: {
                paper: '#1b2232',
                paperSoft: '#222b3e',
                paperDeep: '#151b28',
                ink: '#e4ecfa',
                inkSoft: '#9fb3d4',
                inkFaint: 'rgba(130, 174, 240, 0.18)',
                navy: '#6db6ff',
                navyFaint: 'rgba(109, 182, 255, 0.12)',
                apricot: '#f0a6ca',
                apricotFaint: 'rgba(240, 166, 202, 0.12)',
                rule: 'rgba(130, 174, 240, 0.12)',
                noteBg: 'rgba(35, 44, 65, 0.94)',
                noteShadow: '0 2px 6px rgba(6, 10, 18, 0.28)',
            },
            rd: {
                surface: 'rgba(23, 29, 44, 0.94)',
                hover: 'rgba(109, 182, 255, 0.14)',
                fg: '#e6eefb',
                fgMuted: '#a8bad8',
                border: 'rgba(130, 174, 240, 0.22)',
                accent: '#8ac7ff',
                accentBg: 'rgba(109, 182, 255, 0.18)',
                accentBorder: 'rgba(109, 182, 255, 0.48)',
                shadow: '0 4px 16px rgba(6, 10, 18, 0.44)',
            },
            scrollbarColor: '#5c7094',
            chatBg: 'rgba(27, 34, 50, 0.96)',
            avatarShadow: '0 0 0 2px rgba(109, 182, 255, 0.28), 0 2px 6px rgba(6, 10, 18, 0.36)',
            mesBlockShadow: '0 1px 3px rgba(6, 10, 18, 0.22)',
            dashFillHex: '#6db6ff',
            dashFillOpacity: '0.55',
            blockquoteNestedBg: 'rgba(109, 182, 255, 0.08)',
            blockquoteNestedBorder: 'rgba(109, 182, 255, 0.5)',
            linkUnderlineColor: 'rgba(109, 182, 255, 0.45)',
            codeBg: 'rgba(216, 232, 255, 0.07)',
            codeBorder: 'rgba(130, 174, 240, 0.16)',
            preBg: 'rgba(19, 25, 38, 0.9)',
            preBorder: 'rgba(130, 174, 240, 0.18)',
            hljs: {
                comment: '#7689ab',
                keyword: '#6db6ff',
                string: '#8fd9b6',
                number: '#f0b889',
                title: '#9bd0ff',
                type: '#f0a6ca',
                variable: '#e4ecfa',
                deletion: '#ec6f78',
            },
            thBg: 'rgba(109, 182, 255, 0.16)',
            selectionBg: 'rgba(109, 182, 255, 0.32)',
            reasoningHeaderBg: 'rgba(109, 182, 255, 0.16)',
            reasoningBodyBg: 'rgba(109, 182, 255, 0.08)',
            sendFormBg: 'rgba(23, 29, 44, 0.97)',
            sendFormShadow: '0 -1px 8px rgba(6, 10, 18, 0.32)',
            textareaBg: 'rgba(216, 232, 255, 0.07)',
            textareaBorder: 'rgba(130, 174, 240, 0.18)',
            textareaPlaceholder: 'rgba(168, 186, 216, 0.42)',
            qrBtnBg: 'rgba(35, 44, 65, 0.92)',
            nativeColors: {
                mainText: 'rgba(228, 236, 250, 1)',
                italicsText: 'rgba(109, 182, 255, 1)',
                underlineText: 'rgba(240, 166, 202, 1)',
                quoteText: 'rgba(138, 199, 255, 1)',
                blurTint: 'rgba(23, 29, 44, 0.96)',
                chatTint: 'rgba(27, 34, 50, 0.96)',
                userMesBlurTint: 'rgba(40, 51, 76, 0.94)',
                botMesBlurTint: 'rgba(32, 40, 59, 0.94)',
                border: 'rgba(130, 174, 240, 0.18)',
            },
        });
    }

    return buildBunkoNativeTheme({
        name: 'BetterTavern - 艾露猫',
        commentTitle: '艾露猫暖棕日记',
        colorScheme: 'light',
        rev: 'cat-palico-1',
        ril: {
            paper: '#faf4ea',
            paperSoft: '#f3eadb',
            paperDeep: '#ebe0ce',
            ink: '#3b2b20',
            inkSoft: '#6d5443',
            inkFaint: 'rgba(116, 79, 51, 0.16)',
            navy: '#c96d3b',
            navyFaint: 'rgba(201, 109, 59, 0.1)',
            apricot: '#d88c52',
            apricotFaint: 'rgba(216, 140, 82, 0.12)',
            rule: 'rgba(116, 79, 51, 0.12)',
            noteBg: 'rgba(255, 251, 243, 0.94)',
            noteShadow: '0 2px 6px rgba(72, 46, 26, 0.08)',
        },
        rd: {
            surface: 'rgba(246, 239, 227, 0.95)',
            hover: 'rgba(201, 109, 59, 0.1)',
            fg: '#3b2b20',
            fgMuted: '#6d5443',
            border: 'rgba(116, 79, 51, 0.24)',
            accent: '#a65326',
            accentBg: 'rgba(201, 109, 59, 0.14)',
            accentBorder: 'rgba(201, 109, 59, 0.44)',
            shadow: '0 4px 16px rgba(72, 46, 26, 0.12)',
        },
        scrollbarColor: '#b79e89',
        chatBg: 'rgba(250, 244, 234, 0.96)',
        avatarShadow: '0 0 0 2px rgba(201, 109, 59, 0.24), 0 2px 5px rgba(72, 46, 26, 0.12)',
        mesBlockShadow: '0 1px 3px rgba(72, 46, 26, 0.06)',
        dashFillHex: '#c96d3b',
        dashFillOpacity: '0.5',
        blockquoteNestedBg: 'rgba(201, 109, 59, 0.06)',
        blockquoteNestedBorder: 'rgba(201, 109, 59, 0.46)',
        linkUnderlineColor: 'rgba(201, 109, 59, 0.42)',
        codeBg: 'rgba(116, 79, 51, 0.06)',
        codeBorder: 'rgba(116, 79, 51, 0.15)',
        preBg: 'rgba(243, 234, 219, 0.85)',
        preBorder: 'rgba(116, 79, 51, 0.16)',
        hljs: {
            comment: '#967c68',
            keyword: '#c96d3b',
            string: '#5e8855',
            number: '#b85c2e',
            title: '#8a4c28',
            type: '#9d627d',
            variable: '#3b2b20',
            deletion: '#c24343',
        },
        thBg: 'rgba(201, 109, 59, 0.12)',
        selectionBg: 'rgba(201, 109, 59, 0.24)',
        reasoningHeaderBg: 'rgba(201, 109, 59, 0.12)',
        reasoningBodyBg: 'rgba(201, 109, 59, 0.06)',
        sendFormBg: 'rgba(246, 239, 227, 0.97)',
        sendFormShadow: '0 -1px 6px rgba(72, 46, 26, 0.08)',
        textareaBg: 'rgba(255, 251, 243, 0.9)',
        textareaBorder: 'rgba(116, 79, 51, 0.18)',
        textareaPlaceholder: 'rgba(116, 79, 51, 0.4)',
        qrBtnBg: 'rgba(255, 251, 243, 0.92)',
        nativeColors: {
            mainText: 'rgba(59, 43, 32, 1)',
            italicsText: 'rgba(201, 109, 59, 1)',
            underlineText: 'rgba(216, 140, 82, 1)',
            quoteText: 'rgba(180, 90, 42, 1)',
            blurTint: 'rgba(246, 239, 227, 0.96)',
            chatTint: 'rgba(250, 244, 234, 0.96)',
            userMesBlurTint: 'rgba(243, 234, 219, 0.94)',
            botMesBlurTint: 'rgba(255, 251, 243, 0.94)',
            border: 'rgba(116, 79, 51, 0.2)',
        },
    });
}

export default {
    id: 'cat',
    label: '猫猫物语',
    locked: true,
    lockedReason: '该主题尚未完成，敬请期待',
    inTopbarCycle: false,
    icon: 'fa-solid fa-cat',
    category: 'themed',
    surfaceStyle: 'plush',
    iconSet: 'cat',
    description: '艾露猫与蓝色猫双形态主题，含专属猫耳肉球图标与手账卡框，支持同步阅读页',
    optionsTitle: '猫猫系列定制',
    shelfLayout: {
        aspectRatio: '4 / 5',
        radiusCard: '16px',
        cardBorder: '1.5px solid var(--sh-line-strong)',
    },
    variants: [
        {
            id: 'palico',
            label: '艾露猫',
            swatch: '#f6efe3',
            defaultFx: 'sparkles',
            preview: { bg: '#f6efe3', card: '#fffbf3', accent: '#c96d3b', style: 'flat' },
        },
        {
            id: 'bluecat',
            label: '蓝色猫',
            swatch: '#1b2232',
            defaultFx: 'sparkles',
            preview: { bg: '#1b2232', card: '#232c41', accent: '#6db6ff', style: 'flat' },
        },
    ],
    fxPresets: [
        { id: 'sparkles', label: '星光' },
        { id: 'petals', label: '樱瓣' },
        { id: 'none', label: '关闭' },
    ],
    defaultFx: 'sparkles',
    preview: {
        bg: '#f6efe3',
        card: '#fffbf3',
        accent: '#c96d3b',
        style: 'flat',
    },
    capabilities: {
        shell: true,
        reader: true,
    },
    shellCss: 'themes/skins/cat/shell.css',
    defaultOptions: {
        variant: 'palico',
        fx: 'sparkles',
    },
    normalizeOptions(raw) {
        const variant = raw?.variant === 'bluecat' ? 'bluecat' : 'palico';
        const fx = raw?.fx === 'petals' || raw?.fx === 'none' ? raw.fx : 'sparkles';
        return { variant, fx };
    },
    controls: [],
    nativeThemeRev: 'cat-2',
    getLabel(options) {
        return options?.variant === 'bluecat' ? '蓝色猫' : '艾露猫';
    },
    getPreview(options) {
        if (options?.variant === 'bluecat') {
            return { bg: '#1b2232', card: '#232c41', accent: '#6db6ff', style: 'flat' };
        }
        return { bg: '#f6efe3', card: '#fffbf3', accent: '#c96d3b', style: 'flat' };
    },
    getBootBg(options) {
        return options?.variant === 'bluecat' ? '#1b2232' : '#faf4ea';
    },
    resolveTokens(options) {
        if (options?.variant === 'bluecat') {
            return {
                tone: 'dark',
                vars: BLUECAT_VARS,
                nativeOverrides: BLUECAT_NATIVE_OVERRIDES,
            };
        }
        return {
            tone: 'light',
            vars: PALICO_VARS,
            nativeOverrides: PALICO_NATIVE_OVERRIDES,
        };
    },
    buildNativeTheme(options) {
        return buildCatNativeTheme(options?.variant === 'bluecat' ? 'bluecat' : 'palico');
    },
};
