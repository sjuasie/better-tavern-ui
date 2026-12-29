/**
 * 内置皮肤 · 液态玻璃（纯透无色光学玻璃 + 参考 1 复刻顶层雨滴 + 磨砂/透明全局联动）
 *
 * 美术核心原则：
 *   - 彻底抛弃“染色玻璃”思维：所有面板、胶囊、边框均采用纯中性无色白玻 + 极轻暗底衬，
 *     整页的全部色彩与情绪完全由背后的背景画面透过玻璃自然呈现；
 *   - 精简直觉化配置：仅保留「玻璃质感（磨砂 / 透明）」「窗面雨滴（关闭 / 细雨 / 小雨 / 中雨 / 大雨）」
 *     「夹丝网格（开 / 关）」「背景画面（默认背景 / 酒馆壁纸）」；
 *   - 切换「磨砂 / 透明」同时改变底层玻璃窗与全部前景玻璃界面，设置页直接透出实时玻璃雨窗；
 *   - 阅读页悬浮栏、划词工具栏、笔记弹窗与全书抽屉维持高可读中性暗玻 + 磨砂，绝不透字穿帮。
 */

import { GLASS_ARTWORKS, DEFAULT_GLASS_ARTWORK, hasGlassArtwork, getGlassArtwork } from './artworks.js';
import { GLASS_NATIVE_THEME_NAME, GLASS_NATIVE_THEME_REV, buildGlassNativeTheme } from './reader.js';

const VALID_MATERIALS = new Set(['frosted', 'clear']);
const VALID_RAINS = new Set(['off', 'drizzle', 'light', 'normal', 'heavy']);

const DEFAULT_OPTIONS = {
    material: 'clear',
    rain: 'drizzle',
    wired: false,
    artwork: DEFAULT_GLASS_ARTWORK,
};

function migrateLegacyOptions(merged, rawStored) {
    if (!rawStored || typeof rawStored !== 'object') return merged;
    const out = { ...merged };

    if (!Object.hasOwn(rawStored, 'material') && Object.hasOwn(rawStored, 'frost')) {
        if (rawStored.frost === 'clear' || rawStored.frost === 'off') out.material = 'clear';
        else out.material = 'frosted';
    } else if (rawStored.material === 'fine' || rawStored.material === 'coarse') {
        out.material = 'frosted';
    }

    if (
        !Object.hasOwn(rawStored, 'rain') &&
        (Object.hasOwn(rawStored, 'weather') || Object.hasOwn(rawStored, 'fx') || Object.hasOwn(rawStored, 'fxIntensity'))
    ) {
        if (rawStored.weather === 'none' || rawStored.fx === 'none') out.rain = 'off';
        else if (rawStored.fxIntensity === 'low') out.rain = 'drizzle';
        else if (rawStored.fxIntensity === 'high') out.rain = 'heavy';
        else out.rain = 'drizzle';
    }

    if (!Object.hasOwn(rawStored, 'wired') && typeof rawStored.pattern === 'string') {
        out.wired = rawStored.pattern === 'wired';
    }

    if (!Object.hasOwn(rawStored, 'artwork') && rawStored.backdrop === 'wallpaper') {
        out.artwork = 'wallpaper';
    }

    return out;
}

function buildGlassPalette(options) {
    const isClear = options.material === 'clear';
    const artwork = getGlassArtwork(options.artwork);

    // 100% 纯中性无色光学玻璃（绝不对玻璃本体染绿/染蓝/染棕）
    const uiBlur = isClear ? '0px' : '18px';
    const uiBlurLg = isClear ? '10px' : '26px';
    const uiSat = isClear ? '118%' : '138%';

    const solidBg = '#121518';
    const railBg = isClear ? 'rgba(10, 14, 16, 0.22)' : 'rgba(14, 18, 20, 0.44)';
    const sideBg = isClear ? 'rgba(10, 14, 16, 0.20)' : 'rgba(14, 18, 20, 0.42)';
    const headBg = isClear ? 'rgba(10, 14, 16, 0.16)' : 'rgba(14, 18, 20, 0.36)';
    const wsBackdropBg = isClear ? 'rgba(10, 14, 16, 0.14)' : 'rgba(12, 16, 18, 0.18)';
    const floatGlassBg = 'linear-gradient(160deg, rgba(20, 26, 28, 0.42), rgba(12, 16, 18, 0.52))';
    const drawerGlassBg =
        'linear-gradient(158deg, rgba(22, 28, 30, 0.48), rgba(12, 16, 18, 0.60) 60%, rgba(16, 22, 24, 0.54))';
    const cardBg = isClear ? 'rgba(255, 255, 255, 0.08)' : 'rgba(255, 255, 255, 0.10)';
    const cardHoverBg = isClear ? 'rgba(255, 255, 255, 0.14)' : 'rgba(255, 255, 255, 0.16)';
    const inputBg = isClear ? 'rgba(6, 10, 12, 0.26)' : 'rgba(6, 10, 12, 0.34)';

    // 工作台与浮层表面（书架态采用参考 1 通透晶玻；阅读页压在荧光高亮之上维持高可读暗玻防透字）
    const wsShellBg = isClear
        ? 'linear-gradient(158deg, rgba(16, 20, 22, 0.34), rgba(10, 14, 16, 0.46) 59%, rgba(12, 16, 18, 0.40))'
        : 'linear-gradient(158deg, rgba(16, 20, 22, 0.46), rgba(10, 14, 16, 0.60) 59%, rgba(12, 16, 18, 0.52))';
    const wsReadBg = isClear
        ? 'linear-gradient(158deg, rgba(14, 18, 20, 0.78), rgba(10, 14, 16, 0.86) 59%, rgba(12, 16, 18, 0.82))'
        : 'linear-gradient(158deg, rgba(14, 18, 20, 0.82), rgba(10, 14, 16, 0.90) 59%, rgba(12, 16, 18, 0.86))';
    const popShelfBg = isClear
        ? 'linear-gradient(158deg, rgba(18, 22, 24, 0.36), rgba(10, 14, 16, 0.48) 59%, rgba(12, 16, 18, 0.42))'
        : 'linear-gradient(158deg, rgba(18, 22, 24, 0.46), rgba(10, 14, 16, 0.60) 59%, rgba(12, 16, 18, 0.52))';
    const modalShelfBg = isClear
        ? 'linear-gradient(158deg, rgba(16, 20, 22, 0.44), rgba(10, 14, 16, 0.58) 59%, rgba(12, 16, 18, 0.50))'
        : 'linear-gradient(158deg, rgba(16, 20, 22, 0.54), rgba(10, 14, 16, 0.68) 59%, rgba(12, 16, 18, 0.60))';
    const popReadBg = isClear ? 'rgba(14, 18, 20, 0.86)' : 'rgba(14, 18, 20, 0.90)';
    const modalReadBg = wsReadBg;

    const vars = {
        /* Tier 4 · 实心兜底 */
        '--sh-bg-solid': solidBg,
        '--sh-bg-main': solidBg,

        /* Tier 1 · 书架纯透白玻与壳层 */
        '--sh-bg-rail': railBg,
        '--sh-bg-side': sideBg,
        '--sh-bg-card': cardBg,
        '--sh-bg-card-hover': cardHoverBg,
        '--sh-bg-input': inputBg,

        /* Tier 2 · 覆盖正文的阅读悬浮条与全书抽屉（统一通透磨砂晶玻，防透字又不发黑） */
        '--sh-bg-bar-float': 'rgba(16, 22, 24, 0.50)',
        '--sh-bg-drawer': 'rgba(16, 21, 24, 0.58)',
        '--sh-bar-blur': 'blur(20px) saturate(142%)',

        /* Tier 3 · 强聚焦弹窗、划词栏、笔记气泡与酒馆原生弹窗（压在荧光高亮上 100% 清晰） */
        '--sh-bg-popover': 'rgba(14, 17, 20, 0.93)',
        '--sh-bg-modal': 'rgba(14, 17, 20, 0.94)',

        '--sh-scroll-track-main': '#121518',
        '--sh-scroll-track-side': '#14181b',
        '--sh-scroll-track-rail': '#121518',
        '--sh-scroll-track-card': '#161a1e',
        '--sh-scroll-track-input': '#101316',

        /* 纯净发光白字 + 雾白辅字（零杂色） */
        '--sh-fg': '#ffffff',
        '--sh-fg2': 'rgba(255, 255, 255, 0.80)',
        '--sh-fg3': 'rgba(255, 255, 255, 0.54)',

        '--sh-line': 'rgba(255, 255, 255, 0.16)',
        '--sh-line-strong': 'rgba(255, 255, 255, 0.28)',
        '--sh-hover': 'rgba(255, 255, 255, 0.12)',
        '--sh-inset-hi': 'rgba(255, 255, 255, 0.28)',

        /* 无色晶白强调系统（让色彩完全归属于背景图） */
        '--sh-accent': '#ffffff',
        '--sh-accent-fg': '#ffffff',
        '--sh-ring': 'rgba(255, 255, 255, 0.30)',
        '--sh-sel-bg': 'rgba(255, 255, 255, 0.20)',
        '--sh-sel-line': 'rgba(255, 255, 255, 0.46)',
        '--sh-sel-fg': '#ffffff',

        '--sh-primary': 'rgba(255, 255, 255, 0.92)',
        '--sh-primary-fg': '#121619',
        '--sh-primary-hover': '#ffffff',

        '--sh-danger': '#ff868c',
        '--sh-danger-bg': 'rgba(255, 110, 118, 0.18)',
        '--sh-danger-line': 'rgba(255, 134, 140, 0.44)',
        '--sh-warn': '#ffd089',

        '--sh-shadow-xs': 'inset 0 0 0 1px rgba(255, 255, 255, 0.16), inset 0 1px 0 rgba(255, 255, 255, 0.24), 0 2px 8px rgba(0, 0, 0, 0.16)',
        '--sh-shadow-sm': 'inset 0 0 0 1px rgba(255, 255, 255, 0.18), inset 0 1px 0 rgba(255, 255, 255, 0.26), 0 8px 24px rgba(0, 0, 0, 0.24)',
        '--sh-shadow-md': '0 18px 46px rgba(0, 0, 0, 0.34), 0 4px 12px rgba(0, 0, 0, 0.22)',
        '--sh-backdrop': 'rgba(4, 7, 9, 0.42)',

        /* 参考 1 复刻光学液态玻璃专用令牌 */
        '--gl-ui-blur': uiBlur,
        '--gl-ui-blur-lg': uiBlurLg,
        '--gl-ui-sat': uiSat,
        '--gl-spring': 'cubic-bezier(0.2, 0.94, 0.32, 1.16)',
        '--gl-settle': 'cubic-bezier(0.22, 1, 0.36, 1)',
        '--gl-text-shadow': '0 1px 3px rgba(0, 0, 0, 0.42)',

        '--gl-surface-rail': railBg,
        '--gl-surface-side': sideBg,
        '--gl-surface-head': headBg,
        '--gl-surface-ws-backdrop': wsBackdropBg,
        '--gl-surface-float-glass': floatGlassBg,
        '--gl-surface-drawer-glass': drawerGlassBg,
        '--gl-surface-ws-shell': wsShellBg,
        '--gl-surface-ws-read': wsReadBg,
        '--gl-surface-tile': 'linear-gradient(145deg, rgba(255, 255, 255, 0.14), rgba(255, 255, 255, 0.05))',
        '--gl-surface-tile-hover': 'linear-gradient(145deg, rgba(255, 255, 255, 0.22), rgba(255, 255, 255, 0.09))',
        '--gl-surface-pill': 'linear-gradient(160deg, rgba(255, 255, 255, 0.15), rgba(255, 255, 255, 0.06))',
        '--gl-surface-active': 'rgba(255, 255, 255, 0.22)',
        '--gl-surface-groove': 'rgba(4, 10, 12, 0.28)',
        '--gl-surface-pop-shelf': popShelfBg,
        '--gl-surface-modal-shelf': modalShelfBg,
        '--gl-surface-pop': popReadBg,
        '--gl-surface-modal': modalReadBg,

        '--gl-edge': 'inset 0 0 0 1px rgba(255, 255, 255, 0.17), inset 0 1px 0 rgba(255, 255, 255, 0.28)',
        '--gl-edge-strong': 'inset 0 0 0 1px rgba(255, 255, 255, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.46), inset 0 -1px 0 rgba(255, 255, 255, 0.10)',
        '--gl-rim-grad': 'linear-gradient(145deg, rgba(255, 255, 255, 0.92), rgba(255, 255, 255, 0.34) 32%, rgba(255, 255, 255, 0.12) 51%, rgba(255, 255, 255, 0.54) 91%, rgba(255, 255, 255, 0.82))',
        '--gl-bloom': 'radial-gradient(ellipse at 4% -16%, rgba(255, 255, 255, 0.20), transparent 52%)',
        '--gl-group-sep': 'rgba(255, 255, 255, 0.22)',
    };

    const tintRgb = Array.isArray(artwork.glassTint) ? artwork.glassTint.join(', ') : '14, 18, 20';
    const tintDeepRgb = Array.isArray(artwork.glassTintDeep) ? artwork.glassTintDeep.join(', ') : '10, 14, 16';
    const readerVars = {
        '--gl-rd-tint': tintRgb,
        '--gl-rd-tint-deep': tintDeepRgb,
        '--gl-rd-a1': isClear ? '0.44' : '0.50',
        '--gl-rd-a2': isClear ? '0.56' : '0.62',
        '--gl-rd-a3': isClear ? '0.50' : '0.56',
        '--gl-rd-user-base-a': isClear ? '0.34' : '0.40',
        '--gl-rd-input-a1': isClear ? '0.50' : '0.54',
        '--gl-rd-input-a2': isClear ? '0.60' : '0.64',
    };

    return {
        tone: 'dark',
        bootBg: solidBg,
        preview: {
            bg: artwork.preview?.bg || '#34522f',
            card: artwork.preview?.card || 'rgba(255, 255, 255, 0.18)',
            accent: artwork.preview?.accent || '#ffffff',
            style: 'glass',
        },
        vars,
        readerVars,
        nativeOverrides: {
            '--SmartThemeBlurTintColor': isClear ? 'rgba(10, 16, 18, 0.28)' : 'rgba(12, 18, 20, 0.36)',
            '--SmartThemeChatTintColor': isClear ? 'rgba(10, 14, 16, 0.24)' : 'rgba(12, 16, 18, 0.40)',
            '--SmartThemeUserMesBlurTintColor': isClear ? 'rgba(255, 255, 255, 0.09)' : 'rgba(255, 255, 255, 0.11)',
            '--SmartThemeBotMesBlurTintColor': isClear ? 'rgba(10, 16, 18, 0.26)' : 'rgba(12, 18, 20, 0.34)',
            '--chat-tint-color': isClear ? 'rgba(10, 14, 16, 0.24)' : 'rgba(12, 16, 18, 0.40)',
            '--blur-tint-color': isClear ? 'rgba(10, 16, 18, 0.28)' : 'rgba(12, 18, 20, 0.36)',
            '--grey10': 'rgba(255, 255, 255, 0.10)',
            '--grey30': 'rgba(255, 255, 255, 0.18)',
            '--greyCAIbg': 'rgba(10, 16, 18, 0.30)',
            '--black30a': 'rgba(8, 12, 14, 0.20)',
            '--black50a': 'rgba(8, 12, 14, 0.34)',
            '--black70a': 'rgba(8, 12, 14, 0.48)',
            '--black90a': 'rgba(8, 12, 14, 0.62)',
        },
    };
}

export default {
    id: 'glass',
    label: '玻璃',
    badge: '耗性能',
    icon: 'fa-solid fa-droplet',
    category: 'fx',
    surfaceStyle: 'glass',
    iconSet: 'rounded',
    keepFxBehindWorkspace: true,
    keepFxInReader: true,
    description: '光学玻璃与雨窗氛围，支持书架与阅读页全站联动，视觉效果较消耗性能',
    optionsTitle: '玻璃',
    preview: {
        bg: '#34522f',
        card: 'rgba(255, 255, 255, 0.18)',
        accent: '#ffffff',
        style: 'glass',
    },
    capabilities: {
        shell: true,
        reader: true,
    },
    shellCss: 'themes/skins/glass/shell.css',
    nativeThemeName: GLASS_NATIVE_THEME_NAME,
    nativeThemeNames: [GLASS_NATIVE_THEME_NAME],
    nativeThemeRev: GLASS_NATIVE_THEME_REV,
    defaultOptions: DEFAULT_OPTIONS,
    normalizeOptions(raw, rawStored = null) {
        const src = migrateLegacyOptions(raw || {}, rawStored);
        const material = VALID_MATERIALS.has(src.material) ? src.material : DEFAULT_OPTIONS.material;
        const rain = VALID_RAINS.has(src.rain) ? src.rain : DEFAULT_OPTIONS.rain;
        const wired = typeof src.wired === 'boolean' ? src.wired : DEFAULT_OPTIONS.wired;
        const artwork = hasGlassArtwork(src.artwork) ? src.artwork : DEFAULT_GLASS_ARTWORK;
        return { material, rain, wired, artwork };
    },
    controls: [
        {
            type: 'segment',
            key: 'material',
            label: '玻璃质感',
            desc: '同时切换背景玻璃与全部前景界面的磨砂与通透程度',
            options: [
                { value: 'frosted', label: '磨砂' },
                { value: 'clear', label: '透明' },
            ],
        },
        {
            type: 'segment',
            key: 'rain',
            label: '窗面雨滴',
            desc: '调节落在玻璃表层的雨滴密度与滑落速度',
            options: [
                { value: 'off', label: '关闭' },
                { value: 'drizzle', label: '细雨' },
                { value: 'light', label: '小雨' },
                { value: 'normal', label: '中雨' },
                { value: 'heavy', label: '大雨' },
            ],
        },
        {
            type: 'toggle',
            key: 'wired',
            label: '夹丝网格',
            desc: '在玻璃底板上叠加细密透明金属丝网',
        },
        {
            type: 'segment',
            key: 'artwork',
            label: '背景画面',
            desc: '选择玻璃背后的背景画面，书架与阅读页同步生效',
            options: GLASS_ARTWORKS.map(a => ({
                value: a.id,
                label: a.label,
                ...(a.openModule ? { openModule: a.openModule } : null),
            })),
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
            'data-glass-material': VALID_MATERIALS.has(options.material) ? options.material : DEFAULT_OPTIONS.material,
            'data-glass-rain': VALID_RAINS.has(options.rain) ? options.rain : DEFAULT_OPTIONS.rain,
            'data-glass-wired': options.wired ? '1' : '0',
            'data-glass-artwork': hasGlassArtwork(options.artwork) ? options.artwork : DEFAULT_GLASS_ARTWORK,
        };
    },
    resolveTokens(options) {
        const pal = buildGlassPalette(options);
        return {
            tone: pal.tone,
            vars: pal.vars,
            readerVars: pal.readerVars,
            nativeOverrides: pal.nativeOverrides,
        };
    },
    buildNativeTheme() {
        return buildGlassNativeTheme();
    },
    async mountFx(container, api) {
        const { mountGlassStage } = await import('./gl-stage.js');
        const stage = mountGlassStage(container, api.getState());
        stage.setPaused(api.isPaused());
        return stage;
    },
};
