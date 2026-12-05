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

export function isFav(ch) {
    return ch?.fav === true || ch?.fav === 'true';
}

/* ------------------------------------------------------------------ */
/* 酒馆真实标签读取（仅读取 ctx.tagMap + ctx.tags，不再把未导入的作者标签混入） */
/* ------------------------------------------------------------------ */

export function getCharacterTags(ch, ctx = getCtx()) {
    if (!ch?.avatar) return [];
    const allTags = Array.isArray(ctx?.tags) ? ctx.tags : [];
    const byId = new Map();
    for (const t of allTags) {
        if (t?.id && t?.name) byId.set(t.id, t);
    }

    const result = [];
    const seenIds = new Set();
    const mappedIds = ctx?.tagMap?.[ch.avatar];
    if (Array.isArray(mappedIds)) {
        for (const id of mappedIds) {
            if (seenIds.has(id)) continue;
            const tag = byId.get(id);
            if (!tag?.name) continue;
            seenIds.add(id);
            result.push({ id: tag.id, name: tag.name, color: tag.color || '' });
        }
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

export function collectShelfTags(characters, ctx = getCtx()) {
    const map = new Map();
    const allTags = Array.isArray(ctx?.tags) ? ctx.tags : [];

    for (const t of allTags) {
        if (!t?.name) continue;
        map.set(t.name, {
            id: t.id,
            name: t.name,
            color: t.color || '',
            count: 0,
            sortOrder: parseTagSortOrder(t.sort_order),
        });
    }

    for (const ch of characters) {
        if (!ch) continue;
        for (const t of getCharacterTags(ch, ctx)) {
            const cur = map.get(t.name);
            if (cur) {
                cur.count += 1;
                if (!cur.color && t.color) cur.color = t.color;
            } else {
                map.set(t.name, {
                    id: t.id,
                    name: t.name,
                    color: t.color || '',
                    count: 1,
                    sortOrder: 999999,
                });
            }
        }
    }

    return [...map.values()].sort(
        (a, b) =>
            a.sortOrder - b.sortOrder ||
            b.count - a.count ||
            a.name.localeCompare(b.name, 'zh'),
    );
}

/* ------------------------------------------------------------------ */
/* 主题色阶合成 + 阅读页控件独立自定义 CSS 配色采集                      */
/* ------------------------------------------------------------------ */

function toRgba(colorStr) {
    const m = String(colorStr ?? '').match(/rgba?\(([^)]+)\)/i);
    if (!m) return null;
    const parts = m[1].split(/[,\s/]+/).filter(Boolean).map(Number);
    if (parts.length < 3 || parts.some(n => Number.isNaN(n))) return null;
    return { r: parts[0], g: parts[1], b: parts[2], a: parts.length > 3 ? parts[3] : 1 };
}

function resolveColor(value) {
    const probe = document.createElement('span');
    probe.style.cssText = `position:fixed;left:-9999px;top:0;width:0;height:0;pointer-events:none;background-color:${value}`;
    document.body.appendChild(probe);
    const computed = getComputedStyle(probe).backgroundColor;
    probe.remove();
    return toRgba(computed);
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

function resolveFirstColor(candidates) {
    for (const expr of candidates) {
        const c = resolveColor(expr);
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
 * 1) 为首页/工作台合成跟随酒馆主题与社区自定义 CSS 的三层色阶（--sh-*，仅同步配色，不透传布局/圆角）；
 * 2) 独立采集酒馆当前主题 + 自定义 CSS（或内置阅读主题）的实时色彩写入 --rd-*，
 *    使阅读页左上/右下控件无论主页皮肤怎么设，颜色都严格与当前阅读舞台保持一致！
 */
export function applyThemePalette() {
    try {
        const hasBuiltinReadTheme = Boolean(document.body.dataset.rdSkin);
        const bodyBg = toRgba(getComputedStyle(document.body).backgroundColor) ?? { r: 24, g: 24, b: 28, a: 1 };
        let base = { r: bodyBg.r, g: bodyBg.g, b: bodyBg.b, a: 1 };
        base = over(base, resolveColor('var(--SmartThemeChatTintColor)'));
        base = over(base, resolveColor('var(--SmartThemeBlurTintColor)'));

        // 优先采样社区主题常用背景令牌（如 底部栏 --ui-bg-primary / 泉此方 --izumi-bg / 仿ds --ds-bg-color）
        const communityBg = resolveFirstColor([
            'var(--ui-bg-primary)',
            'var(--izumi-surface)',
            'var(--izumi-bg)',
            'var(--ds-bg-primary)',
        ]);
        const communityFg = resolveFirstColor([
            'var(--ui-text-primary)',
            'var(--izumi-ink)',
            'var(--ds-text-primary)',
        ]);

        // 采样实际阅读区背景与文字（若开启了内置阅读主题，则 --rd-* 采内置阅读色，而不污染“仅阅读页”时的首页 --sh-*）
        const customChatBg = sampleElementBg('#chat') || sampleElementBg('#sheld');
        const customFormBg = sampleElementBg('#send_form') || sampleElementBg('#form_sheld');
        const customBorder =
            sampleElementColor('#send_form', 'borderColor') ||
            resolveFirstColor(['var(--ui-border-color)', 'var(--izumi-border)', 'var(--SmartThemeBorderColor)']);
        const customFg =
            sampleElementColor('#chat', 'color') ||
            resolveColor('var(--SmartThemeBodyColor)') ||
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
            resolveColor('var(--SmartThemeBodyColor)') || { r: 238, g: 238, b: 242, a: 1 };

        const accentCandidates = [
            resolveColor('var(--ui-accent-primary)'),
            resolveColor('var(--izumi-toolbar-active-ink)'),
            resolveColor('var(--izumi-accent)'),
            resolveColor('var(--ds-primary-color)'),
            resolveColor('var(--SmartThemeQuoteColor)'),
            resolveColor('var(--SmartThemeUnderlineColor)'),
        ];
        const quote = resolveColor('var(--SmartThemeQuoteColor)');

        const isDark = luminance(base) < 0.44;
        const readIsDark = luminance(readSurfaceRgb) < 0.45;
        document.body.dataset.stThemeTone = isDark ? 'dark' : 'light';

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
        const rdAccent = pickContrastingAccent([resolveColor('var(--ril-navy)'), ...accentCandidates, quote], rdSurface, accent);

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

        for (const [k, v] of Object.entries(vars)) {
            document.body.style.setProperty(k, v);
        }
    } catch {
        /* 保持 tokens.css 兜底值 */
    }
}
