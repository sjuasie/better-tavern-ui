/**
 * 插件偏好设置（存 localStorage，不污染 ST 的 extension_settings）
 */

const STORAGE_KEY = 'better-tavern-ui:prefs:v6';
const LEGACY_STORAGE_KEY = 'st-modern-ui:prefs:v6';

export const DEFAULTS = {
    view: 'cover', // cover | grid | list
    shelfSort: 'recent', // recent | name_asc | name_desc | newest | oldest | fav | most_chats | least_chats | most_tokens | least_tokens | random | play | words
    cardWidthDesktop: 156, // 电脑端封面墙单卡宽度（px）
    cardWidthMobile: 108, // 手机端封面墙单卡宽度（px）
    sidebarWidth: 236, // 首页书架分组列宽
    wiBooksWidth: 224, // 世界书书目列宽
    wiEntriesWidth: 284, // 世界书条目目录列宽
    wsSubWidth: 236, // 设置工作台二级目录列宽
    wiSort: 'priority', // priority | order_asc | order_desc | title_asc | title_desc | length_desc | length_asc | depth_asc | depth_desc | uid_asc | prob_desc
    wiGroupByPos: true, // 世界书目录是否按注入位置/深度+角色分组
    clickAction: 'open', // open | detail
    skin: 'theme', // theme | light | paper（仅作用于首页/工作台，阅读页控件始终跟随酒馆自定义 CSS 配色）
    showBadge: true,
    showTime: true,
};

let cache = null;
const listeners = new Set();

function read() {
    if (cache) return cache;
    let saved = {};
    try {
        const raw = localStorage.getItem(STORAGE_KEY) ?? localStorage.getItem(LEGACY_STORAGE_KEY);
        saved = JSON.parse(raw ?? '{}') ?? {};
        if (raw && !localStorage.getItem(STORAGE_KEY)) {
            localStorage.setItem(STORAGE_KEY, raw);
        }
    } catch {
        saved = {};
    }
    // 兼容旧版单一 cardWidth 迁移到电脑端卡宽
    if (saved && typeof saved.cardWidth === 'number' && saved.cardWidthDesktop === undefined) {
        saved.cardWidthDesktop = saved.cardWidth;
    }
    delete saved.cardWidth;
    cache = { ...DEFAULTS, ...saved };
    return cache;
}

export function getPrefs() {
    return { ...read() };
}

export function getPref(key) {
    return read()[key];
}

export function setPref(key, value) {
    const prefs = read();
    if (prefs[key] === value) return;
    prefs[key] = value;

    const overrides = {};
    for (const [k, v] of Object.entries(prefs)) {
        if (v !== DEFAULTS[k]) overrides[k] = v;
    }
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(overrides));
    } catch {
        /* 忽略 */
    }

    const snapshot = { ...prefs };
    for (const fn of listeners) fn(snapshot);
}

export function resetPrefs() {
    for (const [k, v] of Object.entries(DEFAULTS)) {
        setPref(k, v);
    }
}

export function onPrefsChange(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
}
