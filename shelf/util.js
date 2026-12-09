/**
 * 公共工具：转义 / 时间 / 封面 / 真实酒馆标签 / 主题色阶与自定义 CSS 阅读器配色同步
 */

const ESCAPE_MAP = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

export function esc(value) {
    return String(value ?? '').replace(/[&<>"']/g, ch => ESCAPE_MAP[ch]);
}

export function relTime(ts) {
    const n = Number(ts);
    if (!Number.isFinite(n) || n <= 0) return '';
    const diff = Date.now() - n;
    if (diff < 0) return '';
    const min = Math.floor(diff / 60000);
    if (min < 1) return '刚刚';
    if (min < 60) return `${min} 分钟前`;
    const hour = Math.floor(min / 60);
    if (hour < 24) return `${hour} 小时前`;
    const day = Math.floor(hour / 24);
    if (day < 30) return `${day} 天前`;
    const month = Math.floor(day / 30);
    if (month < 12) return `${month} 个月前`;
    return `${Math.floor(month / 12)} 年前`;
}

export function getCtx() {
    try {
        return globalThis.SillyTavern?.getContext?.() ?? null;
    } catch {
        return null;
    }
}

export function isTauriTavern() {
    return Boolean(
        globalThis.__TAURITAVERN__ ||
            globalThis.__TAURITAVERN_MAIN_READY__ ||
            globalThis.__TAURITAVERN_PANEL_RUNTIME__ ||
            document.getElementById('tauritavern_settings_button'),
    );
}

export function coverUrl(character) {
    if (!character?.avatar) return '';
    try {
        const ctx = getCtx();
        if (typeof ctx?.getThumbnailUrl === 'function') {
            return ctx.getThumbnailUrl('avatar', character.avatar);
        }
    } catch {
        /* 落到兜底 URL */
    }
    return `/thumbnail?type=avatar&file=${encodeURIComponent(character.avatar)}`;
}

export const zhCollator = new Intl.Collator('zh');

export function isFav(ch) {
    return ch?.fav === true || ch?.fav === 'true';
}

/* ------------------------------------------------------------------ */
/* 酒馆真实标签读取（仅读取 ctx.tagMap + ctx.tags，不再把未导入的作者标签混入） */
/* ------------------------------------------------------------------ */

export function buildTagByIdMap(ctx = getCtx()) {
    const byId = new Map();
    const allTags = Array.isArray(ctx?.tags) ? ctx.tags : [];
    for (let i = 0; i < allTags.length; i++) {
        const t = allTags[i];
        if (t?.id && t?.name) byId.set(t.id, t);
    }
    return byId;
}

export function getCharacterTags(ch, ctx = getCtx(), prebuiltById = null) {
    if (!ch?.avatar) return [];
    const byId = prebuiltById instanceof Map ? prebuiltById : buildTagByIdMap(ctx);

    const mappedIds = ctx?.tagMap?.[ch.avatar];
    if (!Array.isArray(mappedIds) || mappedIds.length === 0) return [];

    const result = [];
    const seenIds = mappedIds.length > 1 ? new Set() : null;
    for (let i = 0; i < mappedIds.length; i++) {
        const id = mappedIds[i];
        if (seenIds) {
            if (seenIds.has(id)) continue;
            seenIds.add(id);
        }
        const tag = byId.get(id);
        if (!tag?.name) continue;
        result.push({ id: tag.id, name: tag.name, color: tag.color || '' });
    }

    return result;
}

export function getEmbeddedCharacterTags(ch) {
    if (!ch) return [];
    const raw = Array.isArray(ch.data?.tags)
        ? ch.data.tags
        : Array.isArray(ch.tags)
          ? ch.tags
          : typeof ch.data?.tags === 'string'
            ? ch.data.tags.split(',')
            : typeof ch.tags === 'string'
              ? ch.tags.split(',')
              : [];
    const out = [];
    const seen = new Set();
    for (const item of raw) {
        const name = String(item ?? '').trim();
        const lower = name.toLowerCase();
        if (!name || seen.has(lower) || lower === 'root' || lower === 'tavern') continue;
        seen.add(lower);
        out.push(name);
    }
    return out;
}

function parseTagSortOrder(raw) {
    if (raw === null || raw === undefined || raw === '') return 999999;
    const n = Number(raw);
    return Number.isFinite(n) ? n : 999999;
}

export function collectShelfTags(characters, ctx = getCtx(), prebuiltById = null) {
    const byId = new Map();
    const map = new Map();
    const allTags = Array.isArray(ctx?.tags) ? ctx.tags : [];

    for (let i = 0; i < allTags.length; i++) {
        const t = allTags[i];
        if (!t?.name) continue;
        if (t.id) byId.set(t.id, t);
        if (!map.has(t.name)) {
            map.set(t.name, {
                id: t.id,
                name: t.name,
                color: t.color || '',
                count: 0,
                sortOrder: parseTagSortOrder(t.sort_order),
            });
        }
    }
    if (prebuiltById instanceof Map) {
        for (const [k, v] of prebuiltById) {
            if (!byId.has(k)) byId.set(k, v);
        }
    }

    const list = Array.isArray(characters) ? characters : [];
    const tagMap = ctx?.tagMap;
    if (tagMap && typeof tagMap === 'object') {
        for (let i = 0; i < list.length; i++) {
            const ch = list[i];
            if (!ch?.avatar) continue;
            const mappedIds = tagMap[ch.avatar];
            if (!Array.isArray(mappedIds) || mappedIds.length === 0) continue;
            const seenIds = mappedIds.length > 1 ? new Set() : null;
            for (let j = 0; j < mappedIds.length; j++) {
                const id = mappedIds[j];
                if (seenIds) {
                    if (seenIds.has(id)) continue;
                    seenIds.add(id);
                }
                const tag = byId.get(id);
                if (!tag?.name) continue;
                const cur = map.get(tag.name);
                if (cur) {
                    cur.count += 1;
                    if (!cur.color && tag.color) cur.color = tag.color;
                } else {
                    map.set(tag.name, {
                        id: tag.id,
                        name: tag.name,
                        color: tag.color || '',
                        count: 1,
                        sortOrder: 999999,
                    });
                }
            }
        }
    }

    return [...map.values()].sort(
        (a, b) =>
            a.sortOrder - b.sortOrder ||
            b.count - a.count ||
            zhCollator.compare(a.name, b.name),
    );
}

/* ------------------------------------------------------------------ */
/* 主题色阶合成 + 阅读页控件独立自定义 CSS 配色采集（零 DOM 探针 + Diff 写入） */
/* ------------------------------------------------------------------ */

let colorCanvasCtx = null;
let paletteRafId = 0;
let appliedVars = Object.create(null);

function toRgba(colorStr) {
    const m = String(colorStr ?? '').match(/rgba?\(([^)]+)\)/i);
    if (!m) return null;
    const parts = m[1].split(/[,\s/]+/).filter(Boolean).map(p => {
        if (p.endsWith('%')) return (Number.parseFloat(p) / 100) * 255;
        return Number.parseFloat(p);
    });
    if (parts.length < 3 || parts.some(n => Number.isNaN(n))) return null;
    const rawA = m[1].split(/[,\s/]+/).filter(Boolean)[3];
    let a = 1;
    if (rawA !== undefined) {
        a = rawA.endsWith('%') ? Number.parseFloat(rawA) / 100 : Number.parseFloat(rawA);
        if (!Number.isFinite(a)) a = 1;
    }
    return { r: Math.round(parts[0]), g: Math.round(parts[1]), b: Math.round(parts[2]), a };
}

function parseHexColor(str) {
    const hex = str.slice(1);
    if (hex.length === 3 || hex.length === 4) {
        const r = Number.parseInt(hex[0] + hex[0], 16);
        const g = Number.parseInt(hex[1] + hex[1], 16);
        const b = Number.parseInt(hex[2] + hex[2], 16);
        const a = hex.length === 4 ? Number.parseInt(hex[3] + hex[3], 16) / 255 : 1;
        return Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b) ? null : { r, g, b, a };
    }
    if (hex.length === 6 || hex.length === 8) {
        const r = Number.parseInt(hex.slice(0, 2), 16);
        const g = Number.parseInt(hex.slice(2, 4), 16);
        const b = Number.parseInt(hex.slice(4, 6), 16);
        const a = hex.length === 8 ? Number.parseInt(hex.slice(6, 8), 16) / 255 : 1;
        return Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b) ? null : { r, g, b, a };
    }
    return null;
}

function resolveColorViaCanvas(expr) {
    try {
        if (!colorCanvasCtx) {
            const cvs = document.createElement('canvas');
            cvs.width = 1;
            cvs.height = 1;
            colorCanvasCtx = cvs.getContext('2d', { willReadFrequently: true });
        }
        if (!colorCanvasCtx) return null;
        colorCanvasCtx.clearRect(0, 0, 1, 1);
        colorCanvasCtx.fillStyle = 'rgba(0, 0, 0, 0)';
        colorCanvasCtx.fillStyle = expr;
        const normalized = String(colorCanvasCtx.fillStyle || '');
        if (normalized.startsWith('#')) return parseHexColor(normalized);
        if (normalized.startsWith('rgb')) return toRgba(normalized);
        colorCanvasCtx.fillRect(0, 0, 1, 1);
        const px = colorCanvasCtx.getImageData(0, 0, 1, 1).data;
        return { r: px[0], g: px[1], b: px[2], a: px[3] / 255 };
    } catch {
        return null;
    }
}

function parseCssColor(raw) {
    const str = String(raw ?? '').trim();
    if (!str) return null;
    const low = str.toLowerCase();
    if (low === 'transparent' || low === 'none' || low === 'initial' || low === 'unset' || low === 'inherit') {
        return null;
    }
    if (low === 'white') return { r: 255, g: 255, b: 255, a: 1 };
    if (low === 'black') return { r: 0, g: 0, b: 0, a: 1 };
    if (str.startsWith('#')) return parseHexColor(str);
    if (low.startsWith('rgb')) return toRgba(str);
    return resolveColorViaCanvas(str);
}

function readVarColor(varName, bodyCs, rootCs, depth = 0) {
    if (depth > 3) return null;
    const raw = (bodyCs.getPropertyValue(varName) || rootCs.getPropertyValue(varName) || '').trim();
    if (!raw) return null;
    const varMatch = raw.match(/^var\(\s*(--[^,\s)]+)\s*(?:,\s*(.+))?\)$/);
    if (varMatch) {
        const inner = readVarColor(varMatch[1], bodyCs, rootCs, depth + 1);
        if (inner) return inner;
        return varMatch[2] ? parseCssColor(varMatch[2]) : null;
    }
    return parseCssColor(raw);
}

function sampleElementBg(selector) {
    const el = document.querySelector(selector);
    if (!el) return null;
    const c = toRgba(getComputedStyle(el).backgroundColor);
    return c && c.a > 0.04 ? c : null;
}

function sampleElementColor(selector, prop = 'color') {
    const el = document.querySelector(selector);
    if (!el) return null;
    const c = toRgba(getComputedStyle(el)[prop]);
    return c && c.a > 0.04 ? c : null;
}

function over(dst, src) {
    if (!src) return dst;
    if (src.a >= 1) return { r: src.r, g: src.g, b: src.b, a: 1 };
    const a = src.a;
    return {
        r: Math.round(src.r * a + dst.r * (1 - a)),
        g: Math.round(src.g * a + dst.g * (1 - a)),
        b: Math.round(src.b * a + dst.b * (1 - a)),
        a: 1,
    };
}

function mixRgb(a, b, ratioB) {
    const t = Math.max(0, Math.min(1, ratioB));
    return {
        r: Math.round(a.r * (1 - t) + b.r * t),
        g: Math.round(a.g * (1 - t) + b.g * t),
        b: Math.round(a.b * (1 - t) + b.b * t),
        a: 1,
    };
}

function rgbStr(c, alpha = 1) {
    if (alpha >= 1) return `rgb(${c.r}, ${c.g}, ${c.b})`;
    return `rgba(${c.r}, ${c.g}, ${c.b}, ${alpha})`;
}

function luminance(c) {
    const ch = [c.r, c.g, c.b].map(v => {
        const s = v / 255;
        return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
}

function readFirstVarColor(varNames, bodyCs, rootCs) {
    for (const name of varNames) {
        const c = readVarColor(name, bodyCs, rootCs);
        if (c && c.a > 0.04) return c;
    }
    return null;
}

function pickContrastingAccent(candidates, bgRgb, fallback) {
    const bgLum = luminance(bgRgb);
    for (const c of candidates) {
        if (!c || c.a <= 0.1) continue;
        if (Math.abs(luminance(c) - bgLum) > 0.14) return { r: c.r, g: c.g, b: c.b, a: 1 };
    }
    return fallback;
}

/**
 * 同步 body.st-skin-popup 与 data-popup-skin：
 *   用单一顶层状态类替代 tokens.css 中 66 条巨型 :is(...) 与 8 条 body:has(...)，
 *   让默认「跟随主题」与未开内置主题的阅读页实现 O(1) 样式短路，消除对第三方弹窗的样式重算拖累。
 */
export function syncPopupSkinState() {
    const body = document.body;
    if (!body) return;
    const isShellView =
        body.classList.contains('st-shelf-open') ||
        body.classList.contains('st-ws-open') ||
        body.classList.contains('st-modal-open');
    const shSkin = body.dataset.shSkin || '';
    const rdSkin = body.dataset.rdSkin || '';
    const activePopupSkin = isShellView ? shSkin : rdSkin;

    if (activePopupSkin) {
        if (body.dataset.popupSkin !== activePopupSkin) body.dataset.popupSkin = activePopupSkin;
        body.classList.add('st-skin-popup');
    } else {
        if ('popupSkin' in body.dataset) delete body.dataset.popupSkin;
        body.classList.remove('st-skin-popup');
    }
}

/** 同步详情弹窗 / 导入弹窗打开状态到 body.st-modal-open（替代 body:has(...)） */
export function syncModalOpenClass() {
    const body = document.body;
    if (!body) return;
    const open = Boolean(
        document.getElementById('st-detail')?.classList.contains('is-open') ||
            document.getElementById('st-import-modal')?.classList.contains('is-open'),
    );
    body.classList.toggle('st-modal-open', open);
    syncPopupSkinState();
}

export function resetThemePaletteCache() {
    if (paletteRafId) {
        cancelAnimationFrame(paletteRafId);
        paletteRafId = 0;
    }
    for (const k of Object.keys(appliedVars)) {
        document.body?.style?.removeProperty(k);
    }
    appliedVars = Object.create(null);
}

/**
 * 1) 为首页/工作台合成跟随酒馆主题与社区自定义 CSS 的三层色阶（--sh-*，仅同步配色，不透传布局/圆角）；
 * 2) 独立采集酒馆当前主题 + 自定义 CSS（或内置阅读主题）的实时色彩写入 --rd-*；
 * 3) 全程零 DOM 探针增删 + Diff 增量写入，避免切主题时触发几十次全树强制样式重算。
 */
export function applyThemePalette() {
    try {
        const body = document.body;
        const hasBuiltinReadTheme = Boolean(body.dataset.rdSkin);
        const rootCs = getComputedStyle(document.documentElement);
        const bodyCs = getComputedStyle(body);

        const rawBodyBg = toRgba(bodyCs.backgroundColor);
        const rawHtmlBg = toRgba(rootCs.backgroundColor);
        const bodyBg =
            (rawBodyBg && rawBodyBg.a > 0.04 ? { r: rawBodyBg.r, g: rawBodyBg.g, b: rawBodyBg.b, a: 1 } : null) ||
            (rawHtmlBg && rawHtmlBg.a > 0.04 ? { r: rawHtmlBg.r, g: rawHtmlBg.g, b: rawHtmlBg.b, a: 1 } : null) ||
            { r: 24, g: 24, b: 28, a: 1 };
        let base = { r: bodyBg.r, g: bodyBg.g, b: bodyBg.b, a: 1 };
        base = over(base, readVarColor('--SmartThemeChatTintColor', bodyCs, rootCs));
        base = over(base, readVarColor('--SmartThemeBlurTintColor', bodyCs, rootCs));

        // 优先采样社区主题常用背景令牌（如 底部栏 --ui-bg-primary / 泉此方 --izumi-bg / 仿ds --ds-bg-primary）
        const communityBg = readFirstVarColor(
            ['--ui-bg-primary', '--izumi-surface', '--izumi-bg', '--ds-bg-primary'],
            bodyCs,
            rootCs,
        );
        const communityFg = readFirstVarColor(['--ui-text-primary', '--izumi-ink', '--ds-text-primary'], bodyCs, rootCs);

        // 采样实际阅读区背景与文字（若开启了内置阅读主题，则 --rd-* 采内置阅读色，而不污染“仅阅读页”时的首页 --sh-*）
        const customChatBg = sampleElementBg('#chat') || sampleElementBg('#sheld');
        const customFormBg = sampleElementBg('#send_form') || sampleElementBg('#form_sheld');
        const customBorder =
            sampleElementColor('#send_form', 'borderColor') ||
            readFirstVarColor(['--ui-border-color', '--izumi-border', '--SmartThemeBorderColor'], bodyCs, rootCs);
        const smartBodyFg = readVarColor('--SmartThemeBodyColor', bodyCs, rootCs);
        const customFg =
            sampleElementColor('#chat', 'color') ||
            smartBodyFg ||
            communityFg || { r: 238, g: 238, b: 242, a: 1 };

        let readBase = { ...base };
        if (customChatBg) readBase = over(readBase, customChatBg);
        const readSurfaceRgb = customFormBg ? over(readBase, customFormBg) : readBase;

        // 首页/工作台色阶基底：仅在未开启独立阅读页内置主题时采纳 #chat 的覆写背景，避免“仅阅读页”串色到首页
        if (!hasBuiltinReadTheme) {
            if (customChatBg && customChatBg.a > 0.65) {
                base = over(bodyBg, customChatBg);
            } else if (communityBg && communityBg.a > 0.65) {
                base = over(bodyBg, communityBg);
            }
        } else if (communityBg && communityBg.a > 0.65) {
            base = over(bodyBg, communityBg);
        }

        const shellFgRaw =
            (!hasBuiltinReadTheme ? customFg : null) ||
            communityFg ||
            smartBodyFg || { r: 238, g: 238, b: 242, a: 1 };

        const quote = readVarColor('--SmartThemeQuoteColor', bodyCs, rootCs);
        const accentCandidates = [
            readVarColor('--ui-accent-primary', bodyCs, rootCs),
            readVarColor('--izumi-toolbar-active-ink', bodyCs, rootCs),
            readVarColor('--izumi-accent', bodyCs, rootCs),
            readVarColor('--ds-primary-color', bodyCs, rootCs),
            quote,
            readVarColor('--SmartThemeUnderlineColor', bodyCs, rootCs),
        ];

        const isDark = luminance(base) < 0.44;
        const readIsDark = luminance(readSurfaceRgb) < 0.45;
        const nextTone = isDark ? 'dark' : 'light';
        if (body.dataset.stThemeTone !== nextTone) {
            body.dataset.stThemeTone = nextTone;
        }

        // 保证文字与背景始终具备充足对比度
        const safeFg =
            isDark && luminance(shellFgRaw) < 0.35
                ? { r: 236, g: 236, b: 242, a: 1 }
                : !isDark && luminance(shellFgRaw) > 0.68
                  ? { r: 24, g: 28, b: 36, a: 1 }
                  : shellFgRaw;
        const safeReadFg =
            readIsDark && luminance(customFg) < 0.35
                ? { r: 238, g: 238, b: 242, a: 1 }
                : !readIsDark && luminance(customFg) > 0.68
                  ? { r: 24, g: 28, b: 36, a: 1 }
                  : customFg;

        const black = { r: 0, g: 0, b: 0, a: 1 };
        const white = { r: 255, g: 255, b: 255, a: 1 };

        // 首页/工作台三层表面 + 现代深度阴影
        const bgRail = isDark ? mixRgb(base, black, 0.24) : mixRgb(base, black, 0.055);
        const bgSide = isDark ? mixRgb(base, black, 0.11) : mixRgb(base, black, 0.025);
        const bgMain = isDark ? mixRgb(base, white, 0.02) : mixRgb(base, white, 0.55);
        const bgCard = isDark ? mixRgb(base, white, 0.065) : white;
        const bgCardHover = isDark ? mixRgb(base, white, 0.095) : mixRgb(white, black, 0.015);
        const bgInput = isDark ? mixRgb(base, black, 0.2) : mixRgb(base, black, 0.04);

        const fallbackAccent = isDark ? { r: 78, g: 148, b: 255, a: 1 } : { r: 22, g: 119, b: 255, a: 1 };
        const accent = pickContrastingAccent(accentCandidates, bgMain, fallbackAccent);
        const primaryFg = luminance(accent) > 0.36 ? '#15161a' : '#ffffff';

        // 阅读页控件独立配色（严格遵循当前阅读页主题/自定义 CSS 色彩，不受主页皮肤影响）
        const rdSurface = readIsDark ? mixRgb(readSurfaceRgb, white, 0.05) : mixRgb(readSurfaceRgb, white, 0.65);
        const rdHover = readIsDark ? mixRgb(rdSurface, white, 0.08) : mixRgb(rdSurface, black, 0.05);
        const rdBorder = customBorder
            ? rgbStr(customBorder, readIsDark ? 0.36 : 0.28)
            : readIsDark
              ? 'rgba(255, 255, 255, 0.12)'
              : 'rgba(15, 23, 42, 0.12)';
        const rdAccent = pickContrastingAccent(
            [readVarColor('--ril-navy', bodyCs, rootCs), ...accentCandidates, quote],
            rdSurface,
            accent,
        );

        const vars = {
            /* 首页与工作台色板 */
            '--sh-bg-solid': rgbStr(bgMain),
            '--sh-bg-rail': rgbStr(bgRail),
            '--sh-bg-side': rgbStr(bgSide),
            '--sh-bg-main': rgbStr(bgMain),
            '--sh-bg-card': rgbStr(bgCard),
            '--sh-bg-card-hover': rgbStr(bgCardHover),
            '--sh-bg-input': rgbStr(bgInput),
            '--sh-fg': rgbStr(safeFg),
            '--sh-fg2': rgbStr(safeFg, isDark ? 0.72 : 0.66),
            '--sh-fg3': rgbStr(safeFg, isDark ? 0.48 : 0.46),
            '--sh-line': isDark ? 'rgba(255, 255, 255, 0.085)' : 'rgba(15, 23, 42, 0.085)',
            '--sh-line-strong': isDark ? 'rgba(255, 255, 255, 0.16)' : 'rgba(15, 23, 42, 0.15)',
            '--sh-hover': isDark ? 'rgba(255, 255, 255, 0.07)' : 'rgba(15, 23, 42, 0.048)',
            '--sh-inset-hi': isDark ? 'rgba(255, 255, 255, 0.06)' : 'rgba(255, 255, 255, 0.9)',
            '--sh-accent': rgbStr(accent),
            '--sh-accent-fg': rgbStr(accent),
            '--sh-ring': rgbStr(accent, 0.28),
            '--sh-sel-bg': rgbStr(accent, isDark ? 0.15 : 0.1),
            '--sh-sel-line': rgbStr(accent, isDark ? 0.44 : 0.36),
            '--sh-sel-fg': isDark ? rgbStr(safeFg) : rgbStr(accent),
            '--sh-primary': rgbStr(accent),
            '--sh-primary-fg': primaryFg,
            '--sh-primary-hover': rgbStr(mixRgb(accent, isDark ? white : black, 0.12)),
            '--sh-shadow-xs': isDark ? '0 1px 2px rgba(0, 0, 0, 0.34)' : '0 1px 2px rgba(15, 23, 42, 0.06)',
            '--sh-shadow-sm': isDark
                ? '0 2px 8px rgba(0, 0, 0, 0.36), inset 0 1px 0 rgba(255, 255, 255, 0.05)'
                : '0 2px 8px rgba(15, 23, 42, 0.07), inset 0 1px 0 rgba(255, 255, 255, 0.85)',
            '--sh-shadow-md': isDark
                ? '0 8px 24px rgba(0, 0, 0, 0.44), inset 0 1px 0 rgba(255, 255, 255, 0.06)'
                : '0 8px 24px rgba(15, 23, 42, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.9)',

            /* 阅读页独立配色（永远跟随自定义 CSS / 酒馆主题） */
            '--rd-surface': rgbStr(rdSurface, 0.94),
            '--rd-hover': rgbStr(rdHover, 0.98),
            '--rd-fg': rgbStr(safeReadFg),
            '--rd-fg-muted': rgbStr(safeReadFg, readIsDark ? 0.72 : 0.65),
            '--rd-border': rdBorder,
            '--rd-accent': rgbStr(rdAccent),
            '--rd-accent-bg': rgbStr(rdAccent, readIsDark ? 0.2 : 0.14),
            '--rd-accent-border': rgbStr(rdAccent, readIsDark ? 0.55 : 0.45),
            '--rd-shadow': readIsDark
                ? '0 4px 16px rgba(0, 0, 0, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.06)'
                : '0 4px 14px rgba(15, 23, 42, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.9)',
        };

        // 增量 Diff 写入：仅对实际变更的键写入 style，避免无效触发全树 CSS 变量继承失效
        for (const [k, v] of Object.entries(vars)) {
            if (appliedVars[k] === v) continue;
            appliedVars[k] = v;
            body.style.setProperty(k, v);
        }
    } catch {
        /* 保持 tokens.css 兜底值 */
    }
}

/** 将同一帧内多次主题色重算合并为 1 次 rAF 执行 */
export function scheduleThemePalette() {
    if (paletteRafId) return;
    paletteRafId = requestAnimationFrame(() => {
        paletteRafId = 0;
        applyThemePalette();
    });
}

/* ------------------------------------------------------------------ */
/* 静默后端删除角色卡（绕过酒馆前端“临时聊天中”弹窗与逐卡橙色刷屏通知）  */
/* ------------------------------------------------------------------ */

export async function deleteCharactersSilently(avatars, { deleteChats = false, onProgress } = {}) {
    const uniqueAvatars = [...new Set((Array.isArray(avatars) ? avatars : []).filter(Boolean))];
    if (uniqueAvatars.length === 0) return { deleted: [], failed: [] };

    const ctx = getCtx();
    if (!ctx) throw new Error('未获取到 SillyTavern 上下文');

    const list = Array.isArray(ctx.characters) ? ctx.characters : [];
    const byAvatar = new Map();
    for (let i = 0; i < list.length; i++) {
        const ch = list[i];
        if (ch?.avatar) byAvatar.set(ch.avatar, { ch, idx: i });
    }

    // 仅当被删角色恰好是当前已打开的真实角色时，先静默退出该角色对话；
    // 在首页或临时聊天状态下不调酒馆前端 deleteCharacter，彻底消除“您当前处于临时聊天中”弹窗与逐卡 toastr 刷屏
    const activeIdx = ctx.characterId !== undefined && ctx.characterId !== null ? Number(ctx.characterId) : -1;
    const activeAvatar = Number.isInteger(activeIdx) && activeIdx >= 0 ? list[activeIdx]?.avatar : null;
    if (activeAvatar && uniqueAvatars.includes(activeAvatar)) {
        try {
            const scriptMod = await import('/script.js');
            if (typeof scriptMod.closeCurrentChat === 'function') {
                await scriptMod.closeCurrentChat();
            }
        } catch (err) {
            console.warn('[BetterTavern UI] 删卡前静默关闭当前对话失败:', err);
        }
    }

    const headers = typeof ctx.getRequestHeaders === 'function' ? ctx.getRequestHeaders() : { 'Content-Type': 'application/json' };
    const deleted = [];
    const failed = [];

    for (let i = 0; i < uniqueAvatars.length; i++) {
        const av = uniqueAvatars[i];
        const info = byAvatar.get(av) ?? { ch: { avatar: av, name: av }, idx: -1 };
        onProgress?.(i, uniqueAvatars.length, info.ch);

        try {
            const res = await fetch('/api/characters/delete', {
                method: 'POST',
                headers,
                body: JSON.stringify({
                    avatar_url: av,
                    delete_chats: Boolean(deleteChats),
                }),
                cache: 'no-cache',
            });

            if (!res.ok) {
                failed.push({ avatar: av, error: `HTTP ${res.status}` });
                continue;
            }

            deleted.push(av);

            // 同步清理前端本地残余状态与标签映射，并广播 CHARACTER_DELETED 供扩展清理附件/正则/主题绑定（不弹原生 toastr）
            if (ctx.tagMap && Object.hasOwn(ctx.tagMap, av)) {
                delete ctx.tagMap[av];
            }
            try {
                localStorage.removeItem(`AlertWI_${av}`);
                localStorage.removeItem(`AlertRegex_${av}`);
                localStorage.removeItem(`mediaWarningShown:${av}`);
            } catch {
                /* 忽略 */
            }
            if (ctx.eventSource?.emit && ctx.eventTypes?.CHARACTER_DELETED) {
                try {
                    await ctx.eventSource.emit(ctx.eventTypes.CHARACTER_DELETED, {
                        id: info.idx,
                        character: info.ch,
                    });
                } catch {
                    /* 忽略单个扩展监听异常 */
                }
            }
        } catch (err) {
            failed.push({ avatar: av, error: err?.message || String(err) });
        }
    }

    // 整批完成后只做 1 次角色列表刷新与 1 次设置落盘，避免 N 次重刷
    if (deleted.length > 0) {
        try {
            if (typeof ctx.getCharacters === 'function') {
                await ctx.getCharacters();
            } else {
                const scriptMod = await import('/script.js');
                await scriptMod.getCharacters?.();
            }
        } catch (err) {
            console.warn('[BetterTavern UI] 删卡后刷新角色列表失败:', err);
        }
        try {
            ctx.saveSettingsDebounced?.();
        } catch {
            /* 忽略 */
        }
    }

    return { deleted, failed };
}
