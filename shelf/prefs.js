/**
 * 插件偏好设置（双层持久化：主存酒馆原生 extensionSettings 支持跨设备同步，localStorage 仅作首屏零闪屏缓存）
 *
 * 同步机制：
 *   - 写入时同步落盘至 ctx.extensionSettings.better_tavern_ui.prefs（随 ST settings.json / TT data/ 同步）
 *     并镜像写入 localStorage 供刷新瞬间零闪屏读取；
 *   - 启动 / APP_READY / SETTINGS_UPDATED 时调用 hydratePrefsFromSyncStore()：
 *     · 若服务端/同步目录已有 prefs，以同步数据为准并刷新各界面模块；
 *     · 若为老版本首次升级且同步桶尚无 prefs，自动将本地 localStorage 中的旧设定无感迁移至同步桶。
 */

import { isSyncStoreReady, getSyncedPrefs, writeSyncedPrefs } from './sync-store.js';
import { MOB_TAB_SIDES, MOB_BAR_DIRS, MOB_V_ALIGNS, MOB_H_ALIGNS } from '../ui/reader-layout.js';

const STORAGE_KEY = 'better-tavern-ui:prefs:v6';
const LEGACY_STORAGE_KEY = 'st-modern-ui:prefs:v6';

export const DEFAULTS = {
    view: 'cover', // cover | grid | list
    shelfSort: 'recent', // recent | name_asc | name_desc | newest | oldest | fav | most_chats | least_chats | most_tokens | least_tokens | random | play | words
    cardWidthDesktop: 156, // 电脑端封面墙单卡宽度（px）
    cardWidthMobile: 108, // 手机端封面墙单卡宽度（px）
    sidebarWidth: 236, // 首页书架分组列宽
    wiBooksWidth: 236, // 世界书分组侧栏宽度
    wiEntriesWidth: 316, // 世界书条目目录列宽
    wsSubWidth: 236, // 设置工作台二级目录列宽
    wiBookView: 'grid', // grid (平铺卡片) | list (紧凑列表)
    wiHideBound: false, // 是否在世界书书库中隐藏已绑定角色卡的世界书
    wiBookSort: 'name_asc', // name_asc | active | name_desc | bound
    wiSort: 'priority', // priority | custom | title_asc | title_desc | length_asc | length_desc | depth_asc | depth_desc | order_asc | order_desc | uid_asc | uid_desc | prob_asc | prob_desc
    wiGroupByPos: false, // 世界书条目总览是否按注入位置分组（默认关闭，与酒馆原版顺序 1:1 对齐）
    wiExpandContentByDefault: false, // 打开长条目时默认全部展开，不折叠截断
    wsLayoutMode: 'scroll', // scroll (全量平铺) | paged (每页一组)
    mobHubLayout: 'grid', // grid (多行网格) | list (竖向列表) —— 手机端底栏「酒馆」弹出样式
    clickAction: 'open', // open | detail
    skin: 'theme', // theme | light | paper(文库纸) | dusk(暮色纸)
    skinScope: 'all', // all(全开启) | shell(仅书架) —— 仅 paper / dusk 生效
    prevNativeTheme: '', // 切至内置全开启主题前记住的原酒馆主题名，便于切回时自动还原
    syncThemeChrome: true, // 跟随主题时同步社区主题的顶/边栏样式与自定义图标（仅锁定位置与盒模型，关闭则退回统一原生图标）
    showBadge: true,
    showTime: true,
    manageFloatingWidgets: true, // 是否自动收纳管理社区工具悬浮按钮（互不重叠，随阅读页侧栏同步显隐）
    experimentalBatchImporter: false, // 实验性：千卡级极速大批量导入引擎（IDAT 跳过切片 + 并发导入 + 可选紧凑虚拟列表）
    mobReadTabSide: 'left', // 手机/窄屏阅读页耳标停靠边：left | right | top | bottom
    mobReadTabOffset: 4, // 手机/窄屏阅读页耳标沿边偏移百分比（0–100）
    mobReadNavDir: 'vertical', // 手机/窄屏阅读页导航栏方向：vertical | horizontal
    mobReadNavV: 'top', // 手机/窄屏阅读页导航栏垂直位置：top | middle | bottom
    mobReadNavH: 'left', // 手机/窄屏阅读页导航栏水平位置：left | center | right
    mobReadSetDir: 'vertical', // 手机/窄屏阅读页设置栏方向：vertical | horizontal
    mobReadSetV: 'bottom', // 手机/窄屏阅读页设置栏垂直位置：top | middle | bottom
    mobReadSetH: 'right', // 手机/窄屏阅读页设置栏水平位置：left | center | right
    mobReadDoubleTap: false, // 手机/窄屏阅读页双击聊天阅读区展开设置栏
    pcReadNavDir: 'vertical', // 电脑端阅读页导航栏方向：vertical | horizontal
    pcReadNavV: 'top', // 电脑端阅读页导航栏垂直位置：top | middle | bottom
    pcReadNavH: 'left', // 电脑端阅读页导航栏水平位置：left | center | right
    pcReadSetDir: 'vertical', // 电脑端阅读页设置栏方向：vertical | horizontal
    pcReadSetV: 'bottom', // 电脑端阅读页设置栏垂直位置：top | middle | bottom
    pcReadSetH: 'right', // 电脑端阅读页设置栏水平位置：left | center | right
};

let cache = null;
const listeners = new Set();

function sanitizeOverrides(raw) {
    if (!raw || typeof raw !== 'object') return {};
    const out = {};
    // 兼容旧版单一 cardWidth 迁移到电脑端卡宽
    if (typeof raw.cardWidth === 'number' && raw.cardWidthDesktop === undefined) {
        out.cardWidthDesktop = raw.cardWidth;
    }
    for (const key of Object.keys(DEFAULTS)) {
        if (!Object.hasOwn(raw, key)) continue;
        const val = raw[key];
        const def = DEFAULTS[key];
        if (typeof def === 'boolean') {
            out[key] = Boolean(val);
        } else if (typeof def === 'number') {
            const n = Number(val);
            if (Number.isFinite(n)) out[key] = n;
        } else if (typeof def === 'string') {
            if (typeof val === 'string' && (val.length > 0 || key === 'prevNativeTheme')) {
                out[key] = val;
            }
        }
    }
    // 兼容老版本 skinScope（both / read 均平滑迁移为 all，已彻底移除「仅阅读页」）
    if (out.skinScope && out.skinScope !== 'shell') {
        out.skinScope = 'all';
    }
    if (out.mobReadTabSide && !MOB_TAB_SIDES.has(out.mobReadTabSide)) delete out.mobReadTabSide;
    if (out.mobReadTabOffset !== undefined) {
        out.mobReadTabOffset = Math.min(100, Math.max(0, Math.round(out.mobReadTabOffset)));
    }
    if (out.mobReadNavDir && !MOB_BAR_DIRS.has(out.mobReadNavDir)) delete out.mobReadNavDir;
    if (out.mobReadNavV && !MOB_V_ALIGNS.has(out.mobReadNavV)) delete out.mobReadNavV;
    if (out.mobReadNavH && !MOB_H_ALIGNS.has(out.mobReadNavH)) delete out.mobReadNavH;
    if (out.mobReadSetDir && !MOB_BAR_DIRS.has(out.mobReadSetDir)) delete out.mobReadSetDir;
    if (out.mobReadSetV && !MOB_V_ALIGNS.has(out.mobReadSetV)) delete out.mobReadSetV;
    if (out.mobReadSetH && !MOB_H_ALIGNS.has(out.mobReadSetH)) delete out.mobReadSetH;
    if (out.pcReadNavDir && !MOB_BAR_DIRS.has(out.pcReadNavDir)) delete out.pcReadNavDir;
    if (out.pcReadNavV && !MOB_V_ALIGNS.has(out.pcReadNavV)) delete out.pcReadNavV;
    if (out.pcReadNavH && !MOB_H_ALIGNS.has(out.pcReadNavH)) delete out.pcReadNavH;
    if (out.pcReadSetDir && !MOB_BAR_DIRS.has(out.pcReadSetDir)) delete out.pcReadSetDir;
    if (out.pcReadSetV && !MOB_V_ALIGNS.has(out.pcReadSetV)) delete out.pcReadSetV;
    if (out.pcReadSetH && !MOB_H_ALIGNS.has(out.pcReadSetH)) delete out.pcReadSetH;
    return out;
}

function readLocalBootCache() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY) ?? localStorage.getItem(LEGACY_STORAGE_KEY);
        if (!raw) return {};
        const parsed = JSON.parse(raw);
        if (!localStorage.getItem(STORAGE_KEY)) {
            localStorage.setItem(STORAGE_KEY, raw);
        }
        return sanitizeOverrides(parsed);
    } catch {
        return {};
    }
}

function writeLocalBootCache(overrides) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(overrides));
    } catch {
        /* 忽略 */
    }
}

function extractOverrides(prefsObj) {
    const overrides = {};
    for (const [k, v] of Object.entries(prefsObj)) {
        if (Object.hasOwn(DEFAULTS, k) && v !== DEFAULTS[k]) {
            overrides[k] = v;
        }
    }
    return overrides;
}

function notifyListeners(snapshot) {
    for (const fn of [...listeners]) {
        try {
            fn(snapshot);
        } catch {
            /* 忽略 */
        }
    }
}

function read() {
    if (cache) return cache;
    const synced = getSyncedPrefs();
    const overrides = synced !== null ? sanitizeOverrides(synced) : readLocalBootCache();
    cache = { ...DEFAULTS, ...overrides };
    return cache;
}

/**
 * 与酒馆原生 extensionSettings.better_tavern_ui.prefs 同步对齐：
 *   - 远端/同步桶已有 prefs：以此为真源刷新内存与本地首屏缓存；
 *   - 远端/同步桶尚无 prefs（首次升级）：将本地旧设定自动迁移写入同步桶。
 */
export function hydratePrefsFromSyncStore() {
    if (!isSyncStoreReady()) return false;
    const synced = getSyncedPrefs();

    if (synced === null) {
        // 首次从纯 localStorage 升级：自动迁移现有设定至跨设备同步桶
        const cur = read();
        const overrides = extractOverrides(cur);
        writeSyncedPrefs(overrides);
        writeLocalBootCache(overrides);
        return false;
    }

    const next = { ...DEFAULTS, ...sanitizeOverrides(synced) };
    const prev = read();
    let changed = false;
    for (const k of Object.keys(DEFAULTS)) {
        if (prev[k] !== next[k]) {
            changed = true;
            break;
        }
    }

    cache = next;
    writeLocalBootCache(extractOverrides(next));

    if (changed) {
        notifyListeners({ ...next });
    }
    return changed;
}

export function getPrefs() {
    return { ...read() };
}

export function getPref(key) {
    return read()[key];
}

export function setPref(key, value) {
    if (!Object.hasOwn(DEFAULTS, key)) return;
    const prefs = read();
    if (prefs[key] === value) return;
    prefs[key] = value;

    const overrides = extractOverrides(prefs);
    writeLocalBootCache(overrides);
    if (isSyncStoreReady()) {
        writeSyncedPrefs(overrides);
    }

    notifyListeners({ ...prefs });
}

export function resetPrefs() {
    cache = { ...DEFAULTS };
    writeLocalBootCache({});
    if (isSyncStoreReady()) {
        writeSyncedPrefs({});
    }
    notifyListeners({ ...cache });
}

export function onPrefsChange(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
}
