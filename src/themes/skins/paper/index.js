/**
 * 内置皮肤 · 纸质（晴日窗边风铃 × 日轻青春线圈笔记本，支持「仅书架 / 全部界面」）
 *
 * 美术核心：
 *   - 日轻、明亮、青春感：奶白手账纸 #FAF6EC · 暖牛皮硬壳 #CAA67E · 松烟墨 #2A2F37 · 晴空蓝 #4A80A8 · 暖樱珊瑚 #E68B78；
 *   - 桌面端呈现晴日窗边课桌、矢量玻璃风铃与轻飘樱瓣、居中双线圈横线学生笔记本与莫兰迪彩色索引贴签；
 *   - 手机端自动卸下外围硬壳与线圈，AI 气泡 100% 铺满屏幕宽度，头像嵌入顶部眉栏绝不挤占阅读宽度；
 *   - 完整防漏黑令牌（含 --black* / --grey* / --white* 与原生编辑框、世界书全面覆盖）。
 */

import {
    PAPER_NATIVE_THEME_NAME,
    DUSK_NATIVE_THEME_NAME,
    PAPER_NATIVE_THEME_REV,
    PAPER_FONT_STACKS,
    buildPaperNativeTheme,
} from './reader.js';

const DESK_BASE_URL = new URL('./assets/desk-base.webp', import.meta.url).href;
const DESK_PROPS_URL = new URL('./assets/desk-props.webp', import.meta.url).href;
const DESK_CURTAIN_URL = new URL('./assets/desk-curtain.webp', import.meta.url).href;
const DESK_CHIMES_URL = new URL('./assets/desk-chimes.webp', import.meta.url).href;

const VALID_BACKDROPS = new Set(['desk', 'wallpaper', 'plain']);
const VALID_FONTS = new Set(['modern', 'serif', 'tavern']);

const DEFAULT_OPTIONS = {
    backdrop: 'desk', // desk(窗边课桌) | wallpaper(酒馆壁纸) | plain(纯净纸面)
    font: 'modern',   // modern(清晰现代) | serif(温润书卷) | tavern(跟随酒馆)
    breeze: true,     // 窗帘与风铃的轻柔微动
};

const PAPER_VARS = {
    '--sh-bg-solid': '#f6f1e6',
    '--sh-bg-rail': '#f3ece0',
    '--sh-bg-side': '#f7f2e7',
    '--sh-bg-main': '#faf6ec',
    '--sh-bg-card': '#fffdf8',
    '--sh-bg-card-hover': '#f5efe3',
    '--sh-bg-input': '#f2ece0',

    '--sh-bg-bar-float': 'rgba(252, 248, 240, 0.96)',
    '--sh-bg-drawer': '#f8f3e8',
    '--sh-bg-popover': '#fffdf8',
    '--sh-bg-modal': '#faf6ec',
    '--sh-bar-blur': 'none',

    '--sh-scroll-track-main': '#faf6ec',
    '--sh-scroll-track-side': '#f7f2e7',
    '--sh-scroll-track-rail': '#f3ece0',
    '--sh-scroll-track-card': '#fffdf8',
    '--sh-scroll-track-input': '#f2ece0',

    '--sh-fg': '#2a2f37',
    '--sh-fg2': '#5b6470',
    '--sh-fg3': '#828b97',

    '--sh-line': 'rgba(154, 138, 116, 0.22)',
    '--sh-line-strong': 'rgba(154, 138, 116, 0.36)',
    '--sh-hover': 'rgba(74, 128, 168, 0.085)',
    '--sh-inset-hi': 'rgba(255, 255, 255, 0.92)',

    '--sh-accent': '#4a80a8',
    '--sh-accent-fg': '#386a90',
    '--sh-ring': 'rgba(74, 128, 168, 0.24)',
    '--sh-sel-bg': 'rgba(74, 128, 168, 0.12)',
    '--sh-sel-line': 'rgba(74, 128, 168, 0.44)',
    '--sh-sel-fg': '#243a4d',

    '--sh-primary': '#4a80a8',
    '--sh-primary-fg': '#ffffff',
    '--sh-primary-hover': '#3c6f95',

    '--sh-danger': '#c24a46',
    '--sh-danger-bg': 'rgba(194, 74, 70, 0.10)',
    '--sh-danger-line': 'rgba(194, 74, 70, 0.34)',
    '--sh-warn': '#c97b4b',

    '--sh-shadow-xs': '0 1px 2px rgba(78, 62, 42, 0.06)',
    '--sh-shadow-sm': '0 2px 8px rgba(78, 62, 42, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.90)',
    '--sh-shadow-md': '0 10px 28px rgba(72, 58, 40, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.92)',
    '--sh-backdrop': 'rgba(54, 46, 36, 0.28)',

    /* 纸质手账扩展令牌 */
    '--pp-cover': '#caa67e',
    '--pp-cover-edge': '#b38e66',
    '--pp-coral': '#e68b78',
    '--pp-coral-soft': 'rgba(230, 139, 120, 0.16)',
    '--pp-mint': '#5aa884',
    '--pp-mint-soft': 'rgba(90, 168, 132, 0.15)',
    '--pp-lemon': '#e6c25a',
    '--pp-sky-soft': 'rgba(167, 210, 236, 0.28)',
    '--pp-page-line': 'rgba(148, 132, 110, 0.14)',
    '--pp-scene-url': `url("${DESK_BASE_URL}")`,
    '--pp-props-url': `url("${DESK_PROPS_URL}")`,
    '--pp-curtain-url': `url("${DESK_CURTAIN_URL}")`,
    '--pp-chimes-url': `url("${DESK_CHIMES_URL}")`,
};

const PAPER_NATIVE_OVERRIDES = {
    '--SmartThemeBodyColor': '#2a2f37',
    '--SmartThemeEmColor': '#5b6470',
    '--SmartThemeUnderlineColor': '#e68b78',
    '--SmartThemeQuoteColor': '#366990',
    '--SmartThemeBorderColor': 'rgba(154, 138, 116, 0.34)',
    '--SmartThemeBlurTintColor': '#fffdf8',
    '--SmartThemeChatTintColor': '#faf6ec',
    '--SmartThemeUserMesBlurTintColor': '#faf6ec',
    '--SmartThemeBotMesBlurTintColor': '#faf6ec',
    '--black30a': 'rgba(124, 108, 86, 0.065)',
    '--black50a': 'rgba(124, 108, 86, 0.11)',
    '--black70a': 'rgba(124, 108, 86, 0.16)',
    '--black90a': 'rgba(124, 108, 86, 0.24)',
    '--grey10': '#ece5d8',
    '--grey30': '#dfd6c6',
    '--grey30a': 'rgba(124, 108, 86, 0.09)',
    '--grey50': '#99a1ac',
    '--grey70': '#626b77',
    '--grey7070a': 'rgba(124, 108, 86, 0.18)',
    '--greyCAIbg': '#f2ece0',
    '--white20a': 'rgba(74, 128, 168, 0.065)',
    '--white30a': 'rgba(74, 128, 168, 0.11)',
    '--white50a': 'rgba(42, 47, 55, 0.48)',
    '--white70a': 'rgba(42, 47, 55, 0.74)',
    '--italics-text-color': '#5b6470',
    '--quote-text-color': '#366990',
    '--chat-tint-color': '#faf6ec',
    '--blur-tint-color': '#fffdf8',
    '--border-color': 'rgba(154, 138, 116, 0.34)',
    '--button-hover-bg': '#f0e9db',
};

export default {
    id: 'paper',
    label: '纸质',
    icon: 'fa-solid fa-book-open',
    category: 'editorial',
    surfaceStyle: 'matte',
    iconSet: 'editorial',
    keepFxBehindWorkspace: true,
    keepFxInReader: true,
    description: '晴日窗边风铃与横线线圈笔记本，支持同步到聊天页',
    optionsTitle: '纸质',
    shelfLayout: {
        aspectRatio: '5 / 7',
        radiusCard: '10px',
    },
    preview: {
        bg: '#f2eadb',
        card: '#fffdf8',
        accent: '#4a80a8',
        style: 'flat',
    },
    capabilities: {
        shell: true,
        reader: true,
    },
    shellCss: 'themes/skins/paper/shell.css',
    defaultOptions: DEFAULT_OPTIONS,
    normalizeOptions(raw) {
        const backdrop = VALID_BACKDROPS.has(raw?.backdrop) ? raw.backdrop : DEFAULT_OPTIONS.backdrop;
        const font = VALID_FONTS.has(raw?.font) ? raw.font : DEFAULT_OPTIONS.font;
        const breeze = typeof raw?.breeze === 'boolean' ? raw.breeze : DEFAULT_OPTIONS.breeze;
        return { backdrop, font, breeze };
    },
    controls: [
        {
            type: 'segment',
            key: 'backdrop',
            label: '背景画面',
            desc: '选择笔记本外围的背景画面',
            options: [
                { value: 'desk', label: '窗边课桌' },
                { value: 'wallpaper', label: '酒馆壁纸', openModule: 'backgrounds-button' },
                { value: 'plain', label: '纯净纸面' },
            ],
        },
        {
            type: 'segment',
            key: 'font',
            label: '阅读字体',
            desc: '切换聊天正文的字体风格',
            options: [
                { value: 'modern', label: '清晰现代' },
                { value: 'serif', label: '温润书卷' },
                { value: 'tavern', label: '跟随酒馆' },
            ],
        },
        {
            type: 'toggle',
            key: 'breeze',
            label: '窗边微风',
            desc: '开启窗帘与风铃的轻柔微动',
        },
    ],
    nativeThemeName: PAPER_NATIVE_THEME_NAME,
    nativeThemeNames: [PAPER_NATIVE_THEME_NAME, DUSK_NATIVE_THEME_NAME],
    nativeThemeRev: PAPER_NATIVE_THEME_REV,
    getNativeThemeName() {
        return PAPER_NATIVE_THEME_NAME;
    },
    matchNativeThemeOptions(themeName) {
        if (themeName === PAPER_NATIVE_THEME_NAME || themeName === DUSK_NATIVE_THEME_NAME) {
            return {};
        }
        return null;
    },
    getBootBg() {
        return '#faf6ec';
    },
    getBodyAttrs(options) {
        const backdrop = VALID_BACKDROPS.has(options?.backdrop) ? options.backdrop : DEFAULT_OPTIONS.backdrop;
        const font = VALID_FONTS.has(options?.font) ? options.font : DEFAULT_OPTIONS.font;
        return {
            'data-paper-backdrop': backdrop,
            'data-paper-font': font,
            'data-paper-breeze': options?.breeze === false ? '0' : '1',
        };
    },
    resolveTokens(options) {
        const fontKey = VALID_FONTS.has(options?.font) ? options.font : DEFAULT_OPTIONS.font;
        const fontStack = PAPER_FONT_STACKS[fontKey] || PAPER_FONT_STACKS.modern;
        return {
            tone: 'light',
            vars: PAPER_VARS,
            readerVars: {
                '--pp-scene-url': `url("${DESK_BASE_URL}")`,
                '--pp-props-url': `url("${DESK_PROPS_URL}")`,
                '--pp-curtain-url': `url("${DESK_CURTAIN_URL}")`,
                '--pp-chimes-url': `url("${DESK_CHIMES_URL}")`,
                '--pp-rd-font': fontStack,
            },
            nativeOverrides: PAPER_NATIVE_OVERRIDES,
        };
    },
    buildNativeTheme() {
        return buildPaperNativeTheme();
    },
    async mountFx(container, api) {
        const { mountPaperFx } = await import('./fx.js');
        const ctrl = mountPaperFx(container, api.getState());
        ctrl.setPaused(api.isPaused());
        return ctrl;
    },
};
