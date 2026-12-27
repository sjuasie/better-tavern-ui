/**
 * 液态玻璃 · 背景画面注册表（纯透玻璃绝不对界面染色，全部色彩氛围仅由背景图透出）
 *
 * 扩展方式：
 *   - 单图背景：{ id, label, type: 'image', srcUrl: new URL('./assets/xxx.webp', import.meta.url).href, ... }
 *   - 双层景深：{ id, label, type: 'dual-layer', farUrl: ..., nearUrl: ..., ... }
 *   注意：内置资源 URL 必须使用静态字面量 new URL('./assets/...', import.meta.url).href，
 *   以确保 Vite 生产构建自动打包并重写为正确路径。
 */

const WUTONG_RAIN_URL = new URL('./assets/wutong-rain.webp', import.meta.url).href;
const WUTONG_NIGHT_URL = new URL('./assets/wutong-night.webp', import.meta.url).href;

export const GLASS_ARTWORKS = [
    {
        id: 'wutong-rain',
        label: '梧桐雨',
        type: 'image',
        srcUrl: WUTONG_RAIN_URL,
        glassTint: [20, 32, 26],
        glassTintDeep: [13, 22, 18],
        highlightRoll: 0.22,
        topShade: 0.22,
        preview: {
            bg: '#6e7e7a',
            card: 'rgba(255, 255, 255, 0.20)',
            accent: '#ffffff',
        },
    },
    {
        id: 'wutong-night',
        label: '梧桐夜雨',
        type: 'image',
        srcUrl: WUTONG_NIGHT_URL,
        glassTint: [16, 22, 28],
        glassTintDeep: [10, 15, 20],
        highlightRoll: 0,
        topShade: 0,
        preview: {
            bg: '#252f3c',
            card: 'rgba(255, 255, 255, 0.16)',
            accent: '#ffffff',
        },
    },
    {
        id: 'wallpaper',
        label: '酒馆壁纸',
        type: 'wallpaper',
        openModule: 'backgrounds-button',
        glassTint: [14, 18, 20],
        glassTintDeep: [10, 14, 16],
        highlightRoll: 0,
        topShade: 0,
        preview: {
            bg: '#161a1e',
            card: 'rgba(255, 255, 255, 0.14)',
            accent: '#ffffff',
        },
    },
];

const ARTWORK_BY_ID = new Map(GLASS_ARTWORKS.map(item => [item.id, item]));

export const DEFAULT_GLASS_ARTWORK = 'wutong-rain';

export function hasGlassArtwork(id) {
    return ARTWORK_BY_ID.has(String(id ?? ''));
}

export function getGlassArtwork(id) {
    return ARTWORK_BY_ID.get(String(id ?? '')) || GLASS_ARTWORKS[0];
}
