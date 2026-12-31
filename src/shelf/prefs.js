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

import { BACKUP_TAG_NAME, isSyncStoreReady, getSyncedPrefs, writeSyncedPrefs } from './sync-store.js';
import {
    MOB_TAB_SIDES,
    MOB_BAR_DIRS,
    MOB_V_ALIGNS,
    MOB_H_ALIGNS,
    READ_LAYOUT_MODES,
    READ_SINGLE_POSITIONS,
    READ_BLANK_TAP_MODES,
    DEFAULT_READ_SET_ORDER,
    DEFAULT_READ_SET_FOLDED,
    sanitizeReadSetOrder,
    sanitizeReadSetFolded,
} from '../ui/reader-layout.js';

const STORAGE_KEY = 'better-tavern-ui:prefs:v6';
const LEGACY_STORAGE_KEY = 'st-modern-ui:prefs:v6';
export const SHELF_MOB_TOOLBAR_MODES = new Set(['scroll', 'button', 'fixed']);

const FX_LEVELS = new Set(['dynamic', 'static', 'off']);
const READ_IDLE_HIDE_SECS = new Set([0, 3, 5, 10, 15]);
const NOTIF_CLICK_ACTIONS = new Set(['dismiss', 'open']);

export const DEFAULTS = {
    view: 'cover', // cover | grid | list
    shelfSort: 'recent', // recent | name_asc | name_desc | newest | oldest | fav | most_chats | least_chats | most_tokens | least_tokens | random | play | words
    shelfMobToolbarMode: 'scroll', // scroll (下滑隐藏、上滑展开) | button (按键收起) | fixed (始终显示)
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
    showWorkspaceFavorites: true, // 在导航栏与设置工作台顶部显示「收藏」入口
    mobWsFavAutoOpenSub: true, // 手机端打开设置收藏页时默认展开左侧目录栏
    mobWsSettingsAutoOpenSub: false, // 手机端打开其他设置页时默认展开左侧大纲目录栏
    mobHubLayout: 'grid', // grid (多行网格) | list (竖向列表) —— 手机端底栏「酒馆」弹出样式
    clickAction: 'open', // open | detail
    skin: 'theme', // 已注册的皮肤 ID（如 theme | light | paper | glass | cat | anime）
    skinScope: 'all', // all(全部界面) | shell(仅书架) —— 仅支持阅读页的皮肤生效
    skinOptions: {}, // 按 skinId 隔离的单皮肤专属配置（如配色变体、自定义色、特效、明暗）
    fxLevel: 'dynamic', // 书架氛围特效档位：dynamic (动态) | static (静态) | off (关闭)
    onboardingDone: false, // 是否已完成首次使用引导
    prevNativeTheme: '', // 切至内置全开启主题前记住的原酒馆主题名，便于切回时自动还原
    syncThemeChrome: true, // 跟随酒馆主题时同步社区主题的顶/边栏样式与图标（关闭则退回统一原生样式）
    showBadge: true,
    showTime: true,
    modernNotifications: true, // 优化消息通知弹窗与通知中心（关闭后恢复酒馆原生通知）
    notifClickAction: 'dismiss', // 点击弹窗行为：dismiss (清除) | open (进入通知中心并展开)
    notifShowBadge: true, // 通知中心未读红点提示
    notifDnd: false, // 通知免打扰模式（仅弹窗提示错误，其余静默记录）
    manageFloatingWidgets: false, // 实验性：自动整理收纳社区工具悬浮按钮（默认关闭）
    experimentalBatchImporter: false, // 实验性：千卡级极速大批量导入引擎（IDAT 跳过切片 + 并发导入 + 可选紧凑虚拟列表）
    experimentalFastBlur: false, // 实验性：离屏预缓存壁纸模糊引擎，替代酒馆原生高频实时模糊（默认关闭）
    fastBlurStrength: 10, // 实验性轻量壁纸模糊强度（2–28px）
    mobReadTabSide: 'right', // 手机/窄屏阅读页耳标停靠边：left | right | top | bottom
    mobReadTabOffset: 50, // 手机/窄屏阅读页耳标沿边偏移百分比（0–100）
    mobReadNavDir: 'vertical', // 手机/窄屏阅读页导航栏方向：vertical | horizontal
    mobReadNavV: 'bottom', // 手机/窄屏阅读页导航栏垂直位置：top | middle | bottom
    mobReadNavH: 'right', // 手机/窄屏阅读页导航栏水平位置：left | center | right
    mobReadSetDir: 'vertical', // 手机/窄屏阅读页设置栏方向：vertical | horizontal
    mobReadSetV: 'middle', // 手机/窄屏阅读页设置栏垂直位置：top | middle | bottom
    mobReadSetH: 'right', // 手机/窄屏阅读页设置栏水平位置：left | center | right
    mobReadDoubleTap: false, // 手机/窄屏阅读页双击聊天阅读区展开设置栏
    pcReadNavDir: 'vertical', // 电脑端阅读页导航栏方向：vertical | horizontal
    pcReadNavV: 'bottom', // 电脑端阅读页导航栏垂直位置：top | middle | bottom
    pcReadNavH: 'right', // 电脑端阅读页导航栏水平位置：left | center | right
    pcReadSetDir: 'vertical', // 电脑端阅读页设置栏方向：vertical | horizontal
    pcReadSetV: 'middle', // 电脑端阅读页设置栏垂直位置：top | middle | bottom
    pcReadSetH: 'right', // 电脑端阅读页设置栏水平位置：left | center | right
    pcReadLayoutMode: 'dual', // 电脑端阅读页布局模式：single (整合单栏) | dual (分体双栏)
    mobReadLayoutMode: 'single', // 手机/窄屏阅读页布局模式：single (整合单栏) | dual (分体双栏)
    pcReadSinglePos: 'top', // 电脑端整合单栏停靠位置：top | bottom | left | right
    mobReadSinglePos: 'top', // 手机/窄屏整合单栏停靠位置：top | bottom | left | right
    pcReadAutoHide: true, // 电脑端上下阅读栏下滑自动隐藏
    mobReadAutoHide: true, // 手机/窄屏上下阅读栏下滑自动隐藏
    pcReadScrollUpReveal: true, // 电脑端上下阅读栏向上滚动自动展开
    mobReadScrollUpReveal: true, // 手机/窄屏上下阅读栏向上滚动自动展开
    pcReadIdleHideSec: 5, // 电脑端上下阅读栏无操作自动隐藏秒数（0 表示关闭）
    mobReadIdleHideSec: 5, // 手机/窄屏上下阅读栏无操作自动隐藏秒数（0 表示关闭）
    readBlankTapMode: 'single', // 上下阅读栏点击聊天空白处显隐：single (默认单击) | double | off
    readSelectionToolbar: true, // 阅读页划词工具栏与高亮笔记
    readQrAutoHide: false, // 强制半隐藏快速回复栏，仅点击输入框时浮出
    readExitTwoStep: true, // 隐藏态点击左上返回键先展开工具栏，再点一次返回书架
    readSetFoldEnabled: true, // 将低频设置项折叠至「更多」弹层（整合单栏与分体双栏共用）
    pcReadSettingsExpanded: true, // 电脑端阅读页顶栏默认展开右侧设置项
    mobReadSettingsExpanded: false, // 手机端阅读页顶栏默认收起右侧设置项
    readSetOrder: [...DEFAULT_READ_SET_ORDER], // 阅读页设置项排列顺序
    readSetFolded: [...DEFAULT_READ_SET_FOLDED], // 折叠至「更多」弹层的设置项 ID 列表
    hiddenTags: [BACKUP_TAG_NAME], // 首页书架默认隐藏的标签名列表（仅影响首页书架展示）
};

let cache = null;
const listeners = new Set();

function sanitizeSkinOptionsMap(raw) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
    const out = {};
    for (const [skinId, bag] of Object.entries(raw)) {
        if (!/^[a-z0-9_-]+$/i.test(skinId)) continue;
        if (!bag || typeof bag !== 'object' || Array.isArray(bag)) continue;
        const cleanBag = {};
        let count = 0;
        for (const [k, v] of Object.entries(bag)) {
            if (!/^[a-z0-9_-]+$/i.test(k)) continue;
            if (typeof v === 'boolean') {
                cleanBag[k] = v;
                count += 1;
            } else if (typeof v === 'number' && Number.isFinite(v)) {
                cleanBag[k] = v;
                count += 1;
            } else if (typeof v === 'string' && v.length > 0 && v.length <= 128) {
                cleanBag[k] = v;
                count += 1;
            }
        }
        if (count > 0) out[skinId] = cleanBag;
    }
    return out;
}

function cloneSkinOptionsMap(map) {
    const out = {};
    if (!map || typeof map !== 'object') return out;
    for (const [skinId, bag] of Object.entries(map)) {
        if (bag && typeof bag === 'object' && !Array.isArray(bag)) {
            out[skinId] = { ...bag };
        }
    }
    return out;
}

function sameSkinOptionsMap(a, b) {
    const ka = Object.keys(a || {});
    const kb = Object.keys(b || {});
    if (ka.length !== kb.length) return false;
    for (const sid of ka) {
        if (!Object.hasOwn(b, sid)) return false;
        const ba = a[sid] || {};
        const bb = b[sid] || {};
        const bka = Object.keys(ba);
        const bkb = Object.keys(bb);
        if (bka.length !== bkb.length) return false;
        for (const k of bka) {
            if (!Object.hasOwn(bb, k) || ba[k] !== bb[k]) return false;
        }
    }
    return true;
}

function sameStringArray(a, b) {
    if (!Array.isArray(a) || !Array.isArray(b)) return false;
    if (a.length !== b.length) return false;
    for (let i = 0; i < a.length; i += 1) {
        if (a[i] !== b[i]) return false;
    }
    return true;
}

function sanitizeHiddenTags(raw) {
    if (!Array.isArray(raw)) return [BACKUP_TAG_NAME];
    const out = [];
    const seen = new Set();
    for (const item of raw) {
        if (typeof item !== 'string') continue;
        const name = item === BACKUP_TAG_NAME ? BACKUP_TAG_NAME : item.trim();
        if (!name || seen.has(name)) continue;
        seen.add(name);
        out.push(name);
    }
    return out;
}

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
        if (key === 'skinOptions') {
            const cleanMap = sanitizeSkinOptionsMap(val);
            if (Object.keys(cleanMap).length > 0) out.skinOptions = cleanMap;
        } else if (key === 'readSetOrder') {
            out.readSetOrder = sanitizeReadSetOrder(val);
        } else if (key === 'readSetFolded') {
            out.readSetFolded = sanitizeReadSetFolded(val);
        } else if (key === 'hiddenTags') {
            if (Array.isArray(val)) out.hiddenTags = sanitizeHiddenTags(val);
        } else if (typeof def === 'boolean') {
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
    // 兼容旧版独立 dusk 皮肤与早期猫猫命名：平滑合并至皮肤变体模型
    if (out.skin === 'dusk') {
        out.skin = 'paper';
        out.skinOptions = {
            ...(out.skinOptions || {}),
            paper: {
                ...(out.skinOptions?.paper || {}),
                variant: 'dusk',
            },
        };
    } else if (out.skin === 'palico' || out.skin === 'bluecat') {
        const legacyCatVariant = out.skin;
        out.skin = 'cat';
        out.skinOptions = {
            ...(out.skinOptions || {}),
            cat: {
                ...(out.skinOptions?.cat || {}),
                variant: legacyCatVariant,
            },
        };
    }
    if (out.fxLevel && !FX_LEVELS.has(out.fxLevel)) {
        delete out.fxLevel;
    }
    if (out.notifClickAction && !NOTIF_CLICK_ACTIONS.has(out.notifClickAction)) {
        delete out.notifClickAction;
    }
    // 兼容老版本 skinScope（both / read 均平滑迁移为 all，已彻底移除「仅阅读页」）
    if (out.skinScope && out.skinScope !== 'shell') {
        out.skinScope = 'all';
    }
    if (out.shelfMobToolbarMode && !SHELF_MOB_TOOLBAR_MODES.has(out.shelfMobToolbarMode)) {
        delete out.shelfMobToolbarMode;
    }
    if (out.mobReadTabSide && !MOB_TAB_SIDES.has(out.mobReadTabSide)) delete out.mobReadTabSide;
    if (out.mobReadTabOffset !== undefined) {
        out.mobReadTabOffset = Math.min(100, Math.max(0, Math.round(out.mobReadTabOffset)));
    }
    if (out.fastBlurStrength !== undefined) {
        out.fastBlurStrength = Math.min(28, Math.max(2, Math.round(out.fastBlurStrength)));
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
    if (out.pcReadLayoutMode && !READ_LAYOUT_MODES.has(out.pcReadLayoutMode)) delete out.pcReadLayoutMode;
    if (out.mobReadLayoutMode && !READ_LAYOUT_MODES.has(out.mobReadLayoutMode)) delete out.mobReadLayoutMode;
    if (out.pcReadSinglePos && !READ_SINGLE_POSITIONS.has(out.pcReadSinglePos)) delete out.pcReadSinglePos;
    if (out.mobReadSinglePos && !READ_SINGLE_POSITIONS.has(out.mobReadSinglePos)) delete out.mobReadSinglePos;
    if (out.readBlankTapMode && !READ_BLANK_TAP_MODES.has(out.readBlankTapMode)) delete out.readBlankTapMode;
    if (out.pcReadIdleHideSec !== undefined) {
        const v = Math.round(Number(out.pcReadIdleHideSec));
        if (!READ_IDLE_HIDE_SECS.has(v)) delete out.pcReadIdleHideSec;
        else out.pcReadIdleHideSec = v;
    }
    if (out.mobReadIdleHideSec !== undefined) {
        const v = Math.round(Number(out.mobReadIdleHideSec));
        if (!READ_IDLE_HIDE_SECS.has(v)) delete out.mobReadIdleHideSec;
        else out.mobReadIdleHideSec = v;
    }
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
        if (!Object.hasOwn(DEFAULTS, k)) continue;
        if (k === 'skinOptions') {
            const clean = sanitizeSkinOptionsMap(v);
            if (Object.keys(clean).length > 0) overrides.skinOptions = clean;
        } else if (k === 'readSetOrder') {
            const clean = sanitizeReadSetOrder(v);
            if (!sameStringArray(clean, DEFAULTS.readSetOrder)) overrides.readSetOrder = clean;
        } else if (k === 'readSetFolded') {
            const clean = sanitizeReadSetFolded(v);
            if (!sameStringArray(clean, DEFAULTS.readSetFolded)) overrides.readSetFolded = clean;
        } else if (k === 'hiddenTags') {
            const clean = sanitizeHiddenTags(v);
            if (!sameStringArray(clean, DEFAULTS.hiddenTags)) overrides.hiddenTags = clean;
        } else if (v !== DEFAULTS[k]) {
            overrides[k] = v;
        }
    }
    return overrides;
}

function clonePrefsSnapshot(prefsObj) {
    return {
        ...prefsObj,
        skinOptions: cloneSkinOptionsMap(prefsObj.skinOptions),
        readSetOrder: sanitizeReadSetOrder(prefsObj.readSetOrder),
        readSetFolded: sanitizeReadSetFolded(prefsObj.readSetFolded),
        hiddenTags: sanitizeHiddenTags(prefsObj.hiddenTags),
    };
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
    cache = {
        ...DEFAULTS,
        ...overrides,
        skinOptions: cloneSkinOptionsMap(overrides.skinOptions),
        readSetOrder: sanitizeReadSetOrder(overrides.readSetOrder),
        readSetFolded: sanitizeReadSetFolded(overrides.readSetFolded),
        hiddenTags: Object.hasOwn(overrides, 'hiddenTags')
            ? sanitizeHiddenTags(overrides.hiddenTags)
            : [...DEFAULTS.hiddenTags],
    };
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

    const sanitized = sanitizeOverrides(synced);
    const next = {
        ...DEFAULTS,
        ...sanitized,
        skinOptions: cloneSkinOptionsMap(sanitized.skinOptions),
        readSetOrder: sanitizeReadSetOrder(sanitized.readSetOrder),
        readSetFolded: sanitizeReadSetFolded(sanitized.readSetFolded),
        hiddenTags: Object.hasOwn(sanitized, 'hiddenTags')
            ? sanitizeHiddenTags(sanitized.hiddenTags)
            : [...DEFAULTS.hiddenTags],
    };
    const prev = read();
    let changed = false;
    for (const k of Object.keys(DEFAULTS)) {
        if (k === 'skinOptions') {
            if (!sameSkinOptionsMap(prev.skinOptions, next.skinOptions)) {
                changed = true;
                break;
            }
        } else if (k === 'readSetOrder' || k === 'readSetFolded' || k === 'hiddenTags') {
            if (!sameStringArray(prev[k], next[k])) {
                changed = true;
                break;
            }
        } else if (prev[k] !== next[k]) {
            changed = true;
            break;
        }
    }

    cache = next;
    writeLocalBootCache(extractOverrides(next));

    if (changed) {
        notifyListeners(clonePrefsSnapshot(next));
    }
    return changed;
}

export function getPrefs() {
    return clonePrefsSnapshot(read());
}

export function getPref(key) {
    const val = read()[key];
    if (key === 'skinOptions') return cloneSkinOptionsMap(val);
    if (key === 'readSetOrder') return sanitizeReadSetOrder(val);
    if (key === 'readSetFolded') return sanitizeReadSetFolded(val);
    if (key === 'hiddenTags') return sanitizeHiddenTags(val);
    return val;
}

function persistPrefs(prefs) {
    const overrides = extractOverrides(prefs);
    writeLocalBootCache(overrides);
    if (isSyncStoreReady()) {
        writeSyncedPrefs(overrides);
    }
    notifyListeners(clonePrefsSnapshot(prefs));
}

export function setPref(key, value) {
    if (!Object.hasOwn(DEFAULTS, key)) return;
    const prefs = read();
    if (key === 'skinOptions') {
        const clean = sanitizeSkinOptionsMap(value);
        if (sameSkinOptionsMap(prefs.skinOptions, clean)) return;
        prefs.skinOptions = clean;
        persistPrefs(prefs);
        return;
    }
    if (key === 'readSetOrder') {
        const clean = sanitizeReadSetOrder(value);
        if (sameStringArray(prefs.readSetOrder, clean)) return;
        prefs.readSetOrder = clean;
        persistPrefs(prefs);
        return;
    }
    if (key === 'readSetFolded') {
        const clean = sanitizeReadSetFolded(value);
        if (sameStringArray(prefs.readSetFolded, clean)) return;
        prefs.readSetFolded = clean;
        persistPrefs(prefs);
        return;
    }
    if (key === 'hiddenTags') {
        const clean = sanitizeHiddenTags(value);
        if (sameStringArray(prefs.hiddenTags, clean)) return;
        prefs.hiddenTags = clean;
        persistPrefs(prefs);
        return;
    }
    if (key === 'pcReadLayoutMode' || key === 'mobReadLayoutMode') {
        if (!READ_LAYOUT_MODES.has(value)) return;
    }
    if (key === 'pcReadSinglePos' || key === 'mobReadSinglePos') {
        if (!READ_SINGLE_POSITIONS.has(value)) return;
    }
    if (key === 'readBlankTapMode') {
        if (!READ_BLANK_TAP_MODES.has(value)) return;
    }
    if (key === 'fxLevel') {
        if (!FX_LEVELS.has(value)) return;
    }
    if (key === 'pcReadIdleHideSec' || key === 'mobReadIdleHideSec') {
        const v = Math.round(Number(value));
        if (!READ_IDLE_HIDE_SECS.has(v)) return;
        value = v;
    }
    if (key === 'fastBlurStrength') {
        const n = Math.round(Number(value));
        if (!Number.isFinite(n)) return;
        value = Math.min(28, Math.max(2, n));
    }
    if (key === 'shelfMobToolbarMode') {
        value = SHELF_MOB_TOOLBAR_MODES.has(value) ? value : DEFAULTS.shelfMobToolbarMode;
    }
    if (prefs[key] === value) return;
    prefs[key] = value;
    persistPrefs(prefs);
}

export function getSkinOptions(skinId) {
    if (!skinId) return {};
    const bag = read().skinOptions?.[skinId];
    return bag && typeof bag === 'object' ? { ...bag } : {};
}

export function setSkinOption(skinId, optKey, value) {
    patchSkinOptions(skinId, { [optKey]: value });
}

export function patchSkinOptions(skinId, patch) {
    if (!skinId || !patch || typeof patch !== 'object') return;
    const prefs = read();
    const curBag = prefs.skinOptions?.[skinId] ? { ...prefs.skinOptions[skinId] } : {};
    let changed = false;
    for (const [k, v] of Object.entries(patch)) {
        if (!/^[a-z0-9_-]+$/i.test(k)) continue;
        if (v === undefined || v === null || v === '') {
            if (Object.hasOwn(curBag, k)) {
                delete curBag[k];
                changed = true;
            }
        } else if (curBag[k] !== v) {
            curBag[k] = v;
            changed = true;
        }
    }
    if (!changed) return;
    const nextMap = cloneSkinOptionsMap(prefs.skinOptions);
    if (Object.keys(curBag).length > 0) nextMap[skinId] = curBag;
    else delete nextMap[skinId];
    prefs.skinOptions = sanitizeSkinOptionsMap(nextMap);
    persistPrefs(prefs);
}

export function resetSkinOptions(skinId) {
    if (!skinId) return;
    const prefs = read();
    if (!prefs.skinOptions || !Object.hasOwn(prefs.skinOptions, skinId)) return;
    const nextMap = cloneSkinOptionsMap(prefs.skinOptions);
    delete nextMap[skinId];
    prefs.skinOptions = nextMap;
    persistPrefs(prefs);
}

export function resetPrefs() {
    cache = {
        ...DEFAULTS,
        skinOptions: {},
        readSetOrder: [...DEFAULT_READ_SET_ORDER],
        readSetFolded: [...DEFAULT_READ_SET_FOLDED],
        hiddenTags: [...DEFAULTS.hiddenTags],
    };
    writeLocalBootCache({});
    if (isSyncStoreReady()) {
        writeSyncedPrefs({});
    }
    notifyListeners(clonePrefsSnapshot(cache));
}

export function onPrefsChange(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
}
