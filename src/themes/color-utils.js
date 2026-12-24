/**
 * 公共色彩数学工具 —— 供可换色皮肤与动态色阶合成复用
 * 仅依赖标准 JS，零 DOM 开销。
 */

export function clamp(n, min, max) {
    return Math.min(max, Math.max(min, n));
}

export function normalizeHex(raw, fallback = '#6ca8ff') {
    const str = String(raw ?? '').trim().replace(/^#/, '');
    if (/^[0-9a-f]{3}$/i.test(str)) {
        return `#${str[0]}${str[0]}${str[1]}${str[1]}${str[2]}${str[2]}`.toLowerCase();
    }
    if (/^[0-9a-f]{6}$/i.test(str)) {
        return `#${str}`.toLowerCase();
    }
    return fallback;
}

export function hexToRgb(hex) {
    const clean = normalizeHex(hex, '#6ca8ff').slice(1);
    return {
        r: Number.parseInt(clean.slice(0, 2), 16),
        g: Number.parseInt(clean.slice(2, 4), 16),
        b: Number.parseInt(clean.slice(4, 6), 16),
    };
}

export function rgbToHex({ r, g, b }) {
    const ch = v => clamp(Math.round(v), 0, 255).toString(16).padStart(2, '0');
    return `#${ch(r)}${ch(g)}${ch(b)}`;
}

export function rgbToHsl({ r, g, b }) {
    const rn = clamp(r, 0, 255) / 255;
    const gn = clamp(g, 0, 255) / 255;
    const bn = clamp(b, 0, 255) / 255;
    const max = Math.max(rn, gn, bn);
    const min = Math.min(rn, gn, bn);
    const l = (max + min) / 2;

    if (max === min) {
        return { h: 0, s: 0, l };
    }
    const d = max - min;
    const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    let h = 0;
    if (max === rn) h = ((gn - bn) / d + (gn < bn ? 6 : 0)) * 60;
    else if (max === gn) h = ((bn - rn) / d + 2) * 60;
    else h = ((rn - gn) / d + 4) * 60;
    return { h: (h + 360) % 360, s, l };
}

export function hslToRgb({ h, s, l }) {
    const hn = ((h % 360) + 360) % 360;
    const sn = clamp(s, 0, 1);
    const ln = clamp(l, 0, 1);

    if (sn === 0) {
        const v = Math.round(ln * 255);
        return { r: v, g: v, b: v };
    }
    const q = ln < 0.5 ? ln * (1 + sn) : ln + sn - ln * sn;
    const p = 2 * ln - q;
    const hue2rgb = t => {
        let tn = t;
        if (tn < 0) tn += 1;
        if (tn > 1) tn -= 1;
        if (tn < 1 / 6) return p + (q - p) * 6 * tn;
        if (tn < 1 / 2) return q;
        if (tn < 2 / 3) return p + (q - p) * (2 / 3 - tn) * 6;
        return p;
    };
    const hk = hn / 360;
    return {
        r: Math.round(hue2rgb(hk + 1 / 3) * 255),
        g: Math.round(hue2rgb(hk) * 255),
        b: Math.round(hue2rgb(hk - 1 / 3) * 255),
    };
}

export function hslToHex(h, s, l) {
    return rgbToHex(hslToRgb({ h, s, l }));
}

export function mixRgb(a, b, ratioB) {
    const t = clamp(ratioB, 0, 1);
    return {
        r: Math.round(a.r * (1 - t) + b.r * t),
        g: Math.round(a.g * (1 - t) + b.g * t),
        b: Math.round(a.b * (1 - t) + b.b * t),
    };
}

export function mixHex(hexA, hexB, ratioB) {
    return rgbToHex(mixRgb(hexToRgb(hexA), hexToRgb(hexB), ratioB));
}

export function rgba(color, alpha = 1) {
    const c = typeof color === 'string' ? hexToRgb(color) : color;
    const a = clamp(Number(alpha), 0, 1);
    const aStr = a >= 1 ? '1' : Number(a.toFixed(3)).toString();
    return `rgba(${Math.round(c.r)}, ${Math.round(c.g)}, ${Math.round(c.b)}, ${aStr})`;
}

export function relativeLuminance(color) {
    const c = typeof color === 'string' ? hexToRgb(color) : color;
    const lin = v => {
        const s = clamp(v, 0, 255) / 255;
        return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
    };
    return 0.2126 * lin(c.r) + 0.7152 * lin(c.g) + 0.0722 * lin(c.b);
}

export function contrastRatio(colorA, colorB) {
    const la = relativeLuminance(colorA);
    const lb = relativeLuminance(colorB);
    const hi = Math.max(la, lb);
    const lo = Math.min(la, lb);
    return (hi + 0.05) / (lo + 0.05);
}

/**
 * 保持同一色相微调明度，确保前景色与背景色满足最低 WCAG 对比度。
 */
export function ensureContrast(fgHex, bgHex, minRatio = 4.5, preferDark = null) {
    const bg = hexToRgb(bgHex);
    const fg = hexToRgb(fgHex);
    if (contrastRatio(fg, bg) >= minRatio) {
        return rgbToHex(fg);
    }

    const hsl = rgbToHsl(fg);
    const goDark = preferDark !== null ? preferDark : relativeLuminance(bg) > 0.42;
    const step = goDark ? -0.025 : 0.025;
    let l = hsl.l;

    for (let i = 0; i < 40; i++) {
        l = clamp(l + step, 0.06, 0.96);
        const candidate = hslToRgb({ h: hsl.h, s: hsl.s, l });
        if (contrastRatio(candidate, bg) >= minRatio) {
            return rgbToHex(candidate);
        }
        if (l <= 0.06 || l >= 0.96) break;
    }
    return goDark ? '#141923' : '#f4f7fb';
}

/**
 * 为按钮主色自动选择对比度更高的前景色（深墨或纯白）。
 */
export function pickOnColor(bgHex, dark = '#121722', light = '#ffffff') {
    const bg = hexToRgb(bgHex);
    return contrastRatio(hexToRgb(dark), bg) >= contrastRatio(hexToRgb(light), bg) ? dark : light;
}
