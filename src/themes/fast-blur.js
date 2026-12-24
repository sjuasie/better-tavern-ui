/**
 * 高性能轻量壁纸模糊引擎（实验性 · 替代酒馆原生高频实时 backdrop-filter）
 *
 * 原理与性能优势：
 *   1. 酒馆原生模糊会给高频滚动的 #chat、#send_form、.info-block、.ui-widget-content（高达 2× 模糊）
 *      等 17+ 处节点施加全分辨率实时 GPU backdrop-filter，滚动与流式输出时每帧触发整屏回读重绘；
 *   2. 本引擎仅在壁纸 URL / 铺满方式 / 模糊强度 / 视口尺寸变化时，将 #bg1 离屏降采样至约 220–480px
 *      小画布，运行 3 遍边缘钳制滑动窗口盒式模糊（O(W×H) 与半径无关，数学收敛至高斯核，耗时 ~1ms）
 *      并缓存为静态 blob: 贴图；
 *   3. 通过单个位于 #bg1 与 #sheld 之间的静态固定层 #st-fast-blur-layer + clip-path 精准对齐聊天区，
 *      滚动与流式输出时每帧模糊开销为 0ms，同时自动屏蔽酒馆 17+ 处高耗原生模糊；
 *   4. 若遇到动态 GIF 或跨域受限图床无法像素读取，自动退化为静态 GPU 合成层单次模糊，依然零滚动回读；
 *   5. 暴露复用接口（blurImage / getBlurredWallpaperUrl / refresh 等）供主题与 window.betterTavernUI.blur 调用。
 */

const LAYER_ID = 'st-fast-blur-layer';
const DEFAULT_RADIUS = 10;
const MIN_RADIUS = 2;
const MAX_RADIUS = 28;
const RESIZE_DEBOUNCE_MS = 160;

const state = {
    enabled: false,
    radius: DEFAULT_RADIUS,
    layerEl: null,
    fallbackEl: null,
    bgObserver: null,
    rootObserver: null,
    bodyObserver: null,
    sheldObserver: null,
    sheldMutationObserver: null,
    observedSheld: null,
    resizeHandler: null,
    resizeTimer: 0,
    clipRaf: 0,
    renderRaf: 0,
    renderSeq: 0,
    currentBlobUrl: '',
    lastRenderKey: '',
    usingFallback: false,
    imgCacheUrl: '',
    imgCacheEl: null,
    imgCachePromise: null,
};

function clamp(v, lo, hi) {
    return Math.min(hi, Math.max(lo, v));
}

export function normalizeFastBlurRadius(raw) {
    const n = Math.round(Number(raw));
    if (!Number.isFinite(n)) return DEFAULT_RADIUS;
    return clamp(n, MIN_RADIUS, MAX_RADIUS);
}

/**
 * 从 CSS background-image 值中提取首个 url(...) 链接
 */
export function extractCssUrl(bgImage) {
    const raw = String(bgImage || '').trim();
    if (!raw || raw === 'none') return '';
    const match = raw.match(/url\(\s*(?:"([^"]+)"|'([^']+)'|([^)\s]+))\s*\)/i);
    if (!match) return '';
    const url = (match[1] || match[2] || match[3] || '').trim();
    if (!url || url === 'none') return '';
    return url;
}

/**
 * Peter Kovesi 经典 3 遍盒式滤波宽度公式，使 3 次盒式卷积方差精确逼近目标高斯标准差 sigma
 */
export function boxesForGauss(sigma, n = 3) {
    const s = Math.max(0, Number(sigma) || 0);
    if (s <= 0.15 || n <= 0) return new Array(Math.max(1, n)).fill(1);
    const wIdeal = Math.sqrt((12 * s * s) / n + 1);
    let wl = Math.floor(wIdeal);
    if (wl % 2 === 0) wl -= 1;
    wl = Math.max(1, wl);
    const wu = wl + 2;
    const mIdeal = (12 * s * s - n * wl * wl - 4 * n * wl - 3 * n) / (-4 * wl - 4);
    const m = clamp(Math.round(mIdeal), 0, n);
    const sizes = [];
    for (let i = 0; i < n; i++) {
        sizes.push(i < m ? wl : wu);
    }
    if (s >= 0.35 && sizes.every(v => v <= 1)) {
        sizes[0] = 3;
    }
    return sizes;
}

/**
 * 边缘钳制 O(W×H) 分离式滑动窗口盒式模糊（单遍：水平 + 垂直，零暗边伪影，耗时与半径无关）
 */
export function boxBlurRgba(src, tmp, width, height, radius) {
    const r = Math.max(0, Math.floor(radius));
    if (r === 0 || width <= 1 || height <= 1) return;
    const w = width;
    const h = height;
    const win = r + r + 1;
    const inv = 1 / win;

    // 水平滑动窗口：src -> tmp
    for (let y = 0; y < h; y++) {
        const row = y * w;
        const firstIdx = row * 4;
        const lastIdx = (row + w - 1) * 4;
        const fr = src[firstIdx];
        const fg = src[firstIdx + 1];
        const fb = src[firstIdx + 2];
        const lr = src[lastIdx];
        const lg = src[lastIdx + 1];
        const lb = src[lastIdx + 2];

        let accR = (r + 1) * fr;
        let accG = (r + 1) * fg;
        let accB = (r + 1) * fb;
        for (let k = 1; k <= r; k++) {
            const idx = (row + (k < w ? k : w - 1)) * 4;
            accR += src[idx];
            accG += src[idx + 1];
            accB += src[idx + 2];
        }

        for (let x = 0; x < w; x++) {
            const out = (row + x) * 4;
            tmp[out] = (accR * inv + 0.5) | 0;
            tmp[out + 1] = (accG * inv + 0.5) | 0;
            tmp[out + 2] = (accB * inv + 0.5) | 0;
            tmp[out + 3] = 255;

            const addX = x + r + 1;
            const subX = x - r;
            if (addX < w) {
                const ai = (row + addX) * 4;
                accR += src[ai];
                accG += src[ai + 1];
                accB += src[ai + 2];
            } else {
                accR += lr;
                accG += lg;
                accB += lb;
            }
            if (subX >= 0) {
                const si = (row + subX) * 4;
                accR -= src[si];
                accG -= src[si + 1];
                accB -= src[si + 2];
            } else {
                accR -= fr;
                accG -= fg;
                accB -= fb;
            }
        }
    }

    // 垂直滑动窗口：tmp -> src
    for (let x = 0; x < w; x++) {
        const firstIdx = x * 4;
        const lastIdx = ((h - 1) * w + x) * 4;
        const fr = tmp[firstIdx];
        const fg = tmp[firstIdx + 1];
        const fb = tmp[firstIdx + 2];
        const lr = tmp[lastIdx];
        const lg = tmp[lastIdx + 1];
        const lb = tmp[lastIdx + 2];

        let accR = (r + 1) * fr;
        let accG = (r + 1) * fg;
        let accB = (r + 1) * fb;
        for (let k = 1; k <= r; k++) {
            const idx = ((k < h ? k : h - 1) * w + x) * 4;
            accR += tmp[idx];
            accG += tmp[idx + 1];
            accB += tmp[idx + 2];
        }

        for (let y = 0; y < h; y++) {
            const out = (y * w + x) * 4;
            src[out] = (accR * inv + 0.5) | 0;
            src[out + 1] = (accG * inv + 0.5) | 0;
            src[out + 2] = (accB * inv + 0.5) | 0;
            src[out + 3] = 255;

            const addY = y + r + 1;
            const subY = y - r;
            if (addY < h) {
                const ai = (addY * w + x) * 4;
                accR += tmp[ai];
                accG += tmp[ai + 1];
                accB += tmp[ai + 2];
            } else {
                accR += lr;
                accG += lg;
                accB += lb;
            }
            if (subY >= 0) {
                const si = (subY * w + x) * 4;
                accR -= tmp[si];
                accG -= tmp[si + 1];
                accB -= tmp[si + 2];
            } else {
                accR -= fr;
                accG -= fg;
                accB -= fb;
            }
        }
    }
}

/**
 * 对 ImageData 原地执行 3 遍高斯逼近盒式模糊
 */
export function blurImageData(imageData, sigma) {
    if (!imageData || !imageData.data) return imageData;
    const { data, width, height } = imageData;
    const boxes = boxesForGauss(sigma, 3);
    const tmp = new Uint8ClampedArray(data.length);
    for (const boxW of boxes) {
        const r = (boxW - 1) >> 1;
        if (r > 0) boxBlurRgba(data, tmp, width, height, r);
    }
    return imageData;
}

/**
 * 自适应降采样分辨率计算：
 *   - 半径越小保留越高分辨率（避免轻模糊发糊）；
 *   - 半径越大降采样倍率越高（大半径反而更快，且双线性放大后无条带）。
 */
export function computeAdaptiveBlurScale(vw, vh, radiusPx, isMobile = false) {
    const safeVw = Math.max(120, Math.round(Number(vw) || 1280));
    const safeVh = Math.max(120, Math.round(Number(vh) || 720));
    const r = Math.max(0, Number(radiusPx) || 0);
    const maxLong = isMobile ? 340 : 440;
    const longSide = Math.max(safeVw, safeVh);
    const radiusScale = 1 / Math.max(1.8, r * 0.28);
    const capScale = maxLong / longSide;
    const minScale = 140 / longSide;
    const scale = clamp(Math.min(radiusScale, capScale), minScale, 0.5);
    const width = Math.max(48, Math.round(safeVw * scale));
    const height = Math.max(48, Math.round(safeVh * scale));
    const actualScale = width / safeVw;
    const sigmaCanvas = r * actualScale;
    return { width, height, scale: actualScale, sigmaCanvas };
}

/**
 * 计算与酒馆 #bg1 铺满模式（cover / contain / stretch / center）精确一致的绘制矩形
 */
export function computeWallpaperDrawRect(imgW, imgH, canvasW, canvasH, fitMode = 'cover', viewportScale = 1) {
    const iw = Math.max(1, Number(imgW) || 1);
    const ih = Math.max(1, Number(imgH) || 1);
    const cw = Math.max(1, Number(canvasW) || 1);
    const ch = Math.max(1, Number(canvasH) || 1);

    if (fitMode === 'stretch') {
        return { dx: 0, dy: 0, dw: cw, dh: ch };
    }
    if (fitMode === 'center') {
        const dw = iw * viewportScale;
        const dh = ih * viewportScale;
        return { dx: (cw - dw) / 2, dy: (ch - dh) / 2, dw, dh };
    }
    const imgRatio = iw / ih;
    const canvasRatio = cw / ch;
    let dw;
    let dh;
    if (fitMode === 'contain') {
        if (imgRatio > canvasRatio) {
            dw = cw;
            dh = cw / imgRatio;
        } else {
            dh = ch;
            dw = ch * imgRatio;
        }
    } else {
        // cover
        if (imgRatio > canvasRatio) {
            dh = ch;
            dw = ch * imgRatio;
        } else {
            dw = cw;
            dh = cw / imgRatio;
        }
    }
    return { dx: (cw - dw) / 2, dy: (ch - dh) / 2, dw, dh };
}

function loadWallpaperImage(url) {
    if (state.imgCacheUrl === url && state.imgCacheEl) {
        return Promise.resolve(state.imgCacheEl);
    }
    if (state.imgCacheUrl === url && state.imgCachePromise) {
        return state.imgCachePromise;
    }

    const promise = new Promise((resolve, reject) => {
        const img = new Image();
        // 同源资源不强制 anonymous，避免本地/Tauri 协议触发冗余 CORS 预检
        try {
            const parsed = new URL(url, window.location.href);
            if (parsed.origin !== window.location.origin && /^https?:/i.test(parsed.protocol)) {
                img.crossOrigin = 'anonymous';
            }
        } catch {
            /* 忽略解析失败，按默认方式加载 */
        }
        img.decoding = 'async';
        img.onload = () => {
            if (state.imgCacheUrl === url) {
                state.imgCacheEl = img;
                state.imgCachePromise = null;
            }
            resolve(img);
        };
        img.onerror = err => {
            if (state.imgCacheUrl === url) {
                state.imgCacheUrl = '';
                state.imgCacheEl = null;
                state.imgCachePromise = null;
            }
            reject(err || new Error('wallpaper load failed'));
        };
        img.src = url;
    });

    state.imgCacheUrl = url;
    state.imgCacheEl = null;
    state.imgCachePromise = promise;
    return promise;
}

function canvasToBlobUrl(canvas, quality = 0.9) {
    return new Promise((resolve, reject) => {
        if (typeof canvas.toBlob === 'function') {
            canvas.toBlob(
                blob => {
                    if (!blob) {
                        reject(new Error('canvas.toBlob returned null'));
                        return;
                    }
                    resolve(URL.createObjectURL(blob));
                },
                'image/jpeg',
                quality,
            );
            return;
        }
        try {
            resolve(canvas.toDataURL('image/jpeg', quality));
        } catch (err) {
            reject(err);
        }
    });
}

function revokeUrl(url) {
    if (typeof url === 'string' && url.startsWith('blob:')) {
        try {
            URL.revokeObjectURL(url);
        } catch {
            /* 忽略 */
        }
    }
}

/**
 * 可复用的高性能离屏图片模糊接口（供本引擎及外部主题/扩展调用）
 */
export async function blurImage(source, opts = {}) {
    const t0 = typeof performance !== 'undefined' ? performance.now() : 0;
    const radius = clamp(Number(opts.radius ?? DEFAULT_RADIUS) || DEFAULT_RADIUS, 0, 40);
    const vw = Math.max(120, Math.round(Number(opts.viewportWidth ?? window.innerWidth) || 1280));
    const vh = Math.max(120, Math.round(Number(opts.viewportHeight ?? window.innerHeight) || 720));
    const isMobile = Boolean(opts.isMobile ?? vw <= 768);
    const fit = opts.fit || 'cover';
    const bgColor = opts.bgColor || '#14171f';
    const quality = clamp(Number(opts.quality ?? 0.9) || 0.9, 0.5, 0.98);

    const img =
        typeof source === 'string'
            ? await loadWallpaperImage(source)
            : source && typeof source === 'object'
              ? source
              : null;
    if (!img) throw new Error('Invalid image source');

    const { width, height, scale, sigmaCanvas } =
        opts.width && opts.height
            ? {
                  width: Math.max(32, Math.round(opts.width)),
                  height: Math.max(32, Math.round(opts.height)),
                  scale: Math.max(32, Math.round(opts.width)) / vw,
                  sigmaCanvas: radius * (Math.max(32, Math.round(opts.width)) / vw),
              }
            : computeAdaptiveBlurScale(vw, vh, radius, isMobile);

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d', { alpha: false, willReadFrequently: true });
    if (!ctx) throw new Error('2D canvas context unavailable');

    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, width, height);
    const imgW = img.naturalWidth || img.width || width;
    const imgH = img.naturalHeight || img.height || height;
    const rect = computeWallpaperDrawRect(imgW, imgH, width, height, fit, scale);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'medium';
    ctx.drawImage(img, rect.dx, rect.dy, rect.dw, rect.dh);

    if (sigmaCanvas > 0.15) {
        const imgData = ctx.getImageData(0, 0, width, height);
        blurImageData(imgData, sigmaCanvas);
        ctx.putImageData(imgData, 0, 0);
    }

    const blobUrl = await canvasToBlobUrl(canvas, quality);
    const elapsedMs = typeof performance !== 'undefined' ? Math.max(0, performance.now() - t0) : 0;
    return {
        blobUrl,
        width,
        height,
        elapsedMs,
        revoke: () => revokeUrl(blobUrl),
    };
}

function getBgFitMode(bg1) {
    if (!bg1) return 'cover';
    if (bg1.classList.contains('contain')) return 'contain';
    if (bg1.classList.contains('stretch')) return 'stretch';
    if (bg1.classList.contains('center')) return 'center';
    try {
        const size = getComputedStyle(bg1).backgroundSize || '';
        if (size === 'contain') return 'contain';
        if (size === '100% 100%') return 'stretch';
        if (size === 'auto') return 'center';
    } catch {
        /* 忽略 */
    }
    return 'cover';
}

function isAnimatedImageUrl(url) {
    const clean = String(url || '').split(/[?#]/)[0].toLowerCase();
    return clean.endsWith('.gif') || /^data:image\/gif/i.test(url);
}

function ensureLayer() {
    if (state.layerEl && state.layerEl.isConnected) return state.layerEl;
    let el = document.getElementById(LAYER_ID);
    if (!el) {
        el = document.createElement('div');
        el.id = LAYER_ID;
        el.setAttribute('aria-hidden', 'true');
        const fb = document.createElement('div');
        fb.className = 'st-fb-fallback';
        el.appendChild(fb);
        document.body.appendChild(el);
    }
    state.layerEl = el;
    state.fallbackEl = el.querySelector('.st-fb-fallback');
    return el;
}

function setRootBlurVars(blobUrl, radiusPx) {
    const root = document.documentElement;
    if (!root) return;
    if (blobUrl) {
        root.style.setProperty('--btu-fast-blur-bg', `url("${blobUrl}")`);
    } else {
        root.style.removeProperty('--btu-fast-blur-bg');
    }
    if (radiusPx > 0) {
        root.style.setProperty('--btu-fast-blur-radius', `${radiusPx}px`);
    } else {
        root.style.removeProperty('--btu-fast-blur-radius');
    }
}

function clearRenderedBackdrop() {
    if (state.currentBlobUrl) {
        revokeUrl(state.currentBlobUrl);
        state.currentBlobUrl = '';
    }
    state.lastRenderKey = '';
    state.usingFallback = false;
    setRootBlurVars('', state.enabled ? state.radius : 0);
    if (state.layerEl) {
        state.layerEl.classList.remove('is-ready', 'is-fallback');
        state.layerEl.style.removeProperty('background-image');
    }
    if (state.fallbackEl) {
        state.fallbackEl.style.removeProperty('background-image');
        state.fallbackEl.style.removeProperty('background-size');
        state.fallbackEl.style.removeProperty('background-position');
        state.fallbackEl.style.removeProperty('filter');
    }
}

function readEffectiveBgColor(bg1) {
    for (const el of [bg1, document.body, document.documentElement]) {
        if (!el) continue;
        try {
            const c = getComputedStyle(el).backgroundColor;
            if (c && c !== 'transparent' && c !== 'rgba(0, 0, 0, 0)') return c;
        } catch {
            /* 忽略 */
        }
    }
    return '#14171f';
}

function applyStaticFallback(bgUrl, fitMode, radiusPx) {
    const layer = ensureLayer();
    if (state.currentBlobUrl) {
        revokeUrl(state.currentBlobUrl);
        state.currentBlobUrl = '';
    }
    setRootBlurVars('', radiusPx);
    layer.style.removeProperty('background-image');
    layer.classList.add('is-ready', 'is-fallback');
    state.usingFallback = true;
    if (state.fallbackEl) {
        state.fallbackEl.style.backgroundImage = `url("${bgUrl.replace(/"/g, '\\"')}")`;
        state.fallbackEl.style.backgroundSize =
            fitMode === 'stretch' ? '100% 100%' : fitMode === 'center' ? 'auto' : fitMode;
        state.fallbackEl.style.backgroundPosition = 'center';
        state.fallbackEl.style.filter = `blur(${radiusPx}px)`;
    }
}

async function renderWallpaperCache({ forceRender = false } = {}) {
    if (!state.enabled) return;
    if (document.documentElement.classList.contains('tt-oled-background')) {
        clearRenderedBackdrop();
        return;
    }

    const bg1 = document.getElementById('bg1');
    if (!bg1) {
        clearRenderedBackdrop();
        return;
    }

    let bgImage = '';
    try {
        bgImage = getComputedStyle(bg1).backgroundImage || bg1.style.backgroundImage || '';
    } catch {
        bgImage = bg1.style.backgroundImage || '';
    }
    const bgUrl = extractCssUrl(bgImage);
    if (!bgUrl) {
        clearRenderedBackdrop();
        return;
    }

    const vw = Math.max(120, Math.round(window.innerWidth || 1280));
    const vh = Math.max(120, Math.round(window.innerHeight || 720));
    const fitMode = getBgFitMode(bg1);
    const bgColor = readEffectiveBgColor(bg1);
    const radius = state.radius;
    const isMobile = vw <= 768;
    const { width, height } = computeAdaptiveBlurScale(vw, vh, radius, isMobile);
    const renderKey = `${bgUrl}|${fitMode}|${bgColor}|${width}x${height}|${radius}`;

    if (!forceRender && renderKey === state.lastRenderKey && (state.currentBlobUrl || state.usingFallback)) {
        return;
    }

    const seq = ++state.renderSeq;
    ensureLayer();

    // 动态 GIF 直接走静态 GPU 合成层兜底以保留动效
    if (isAnimatedImageUrl(bgUrl)) {
        state.lastRenderKey = renderKey;
        applyStaticFallback(bgUrl, fitMode, radius);
        scheduleSyncClip();
        return;
    }

    try {
        const result = await blurImage(bgUrl, {
            radius,
            viewportWidth: vw,
            viewportHeight: vh,
            isMobile,
            fit: fitMode,
            bgColor,
        });
        if (!state.enabled || seq !== state.renderSeq) {
            result.revoke();
            return;
        }
        const prevUrl = state.currentBlobUrl;
        state.currentBlobUrl = result.blobUrl;
        state.lastRenderKey = renderKey;
        state.usingFallback = false;

        const layer = ensureLayer();
        layer.classList.remove('is-fallback');
        layer.style.backgroundImage = `url("${result.blobUrl}")`;
        layer.classList.add('is-ready');
        setRootBlurVars(result.blobUrl, radius);
        if (prevUrl && prevUrl !== result.blobUrl) revokeUrl(prevUrl);
        scheduleSyncClip();
    } catch {
        if (!state.enabled || seq !== state.renderSeq) return;
        // 跨域图床触发 canvas 污染或解码失败时，平滑退化为单层静态 GPU 模糊，仍免去滚动回读
        state.lastRenderKey = renderKey;
        applyStaticFallback(bgUrl, fitMode, radius);
        scheduleSyncClip();
    }
}

function scheduleRender({ forceRender = false } = {}) {
    if (!state.enabled) return;
    if (forceRender) state.lastRenderKey = '';
    if (state.renderRaf) return;
    state.renderRaf = requestAnimationFrame(() => {
        state.renderRaf = 0;
        void renderWallpaperCache({ forceRender });
    });
}

function readRadiusToken(el, prop) {
    if (!el) return '0px';
    try {
        const val = getComputedStyle(el)[prop];
        const px = Number.parseFloat(val);
        return Number.isFinite(px) && px > 0 ? `${Math.round(px)}px` : '0px';
    } catch {
        return '0px';
    }
}

function syncStageClipNow() {
    const layer = state.layerEl;
    if (!state.enabled || !layer) return;

    const body = document.body;
    const hideStage =
        !body ||
        body.classList.contains('st-shelf-open') ||
        document.documentElement.classList.contains('tt-oled-background') ||
        (!state.currentBlobUrl && !state.usingFallback);

    if (hideStage) {
        layer.classList.remove('is-visible');
        return;
    }

    const sheld = document.getElementById('sheld');
    const chat = document.getElementById('chat');
    const sendForm = document.getElementById('send_form');

    if (sheld && sheld !== state.observedSheld) {
        bindSheldObservers(sheld);
    }

    const rects = [];
    for (const node of [chat, sendForm]) {
        if (!(node instanceof HTMLElement) || !node.isConnected) continue;
        const r = node.getBoundingClientRect();
        if (r.width >= 4 && r.height >= 4) rects.push(r);
    }
    if (rects.length === 0 && sheld instanceof HTMLElement && sheld.isConnected) {
        const r = sheld.getBoundingClientRect();
        if (r.width >= 4 && r.height >= 4) rects.push(r);
    }

    if (rects.length === 0) {
        layer.classList.remove('is-visible');
        return;
    }

    const vw = Math.max(1, layer.clientWidth || window.innerWidth || 1);
    const vh = Math.max(1, layer.clientHeight || window.innerHeight || 1);
    let left = Infinity;
    let top = Infinity;
    let right = -Infinity;
    let bottom = -Infinity;
    for (const r of rects) {
        if (r.left < left) left = r.left;
        if (r.top < top) top = r.top;
        if (r.right > right) right = r.right;
        if (r.bottom > bottom) bottom = r.bottom;
    }

    const insetTop = Math.max(0, Math.round(top));
    const insetLeft = Math.max(0, Math.round(left));
    const insetRight = Math.max(0, Math.round(vw - right));
    const insetBottom = Math.max(0, Math.round(vh - bottom));

    const tl = readRadiusToken(chat || sheld, 'borderTopLeftRadius');
    const tr = readRadiusToken(chat || sheld, 'borderTopRightRadius');
    const br = readRadiusToken(sendForm || chat || sheld, 'borderBottomRightRadius');
    const bl = readRadiusToken(sendForm || chat || sheld, 'borderBottomLeftRadius');

    const isFullRect =
        insetTop === 0 &&
        insetRight === 0 &&
        insetBottom === 0 &&
        insetLeft === 0 &&
        tl === '0px' &&
        tr === '0px' &&
        br === '0px' &&
        bl === '0px';

    layer.style.clipPath = isFullRect
        ? 'none'
        : `inset(${insetTop}px ${insetRight}px ${insetBottom}px ${insetLeft}px round ${tl} ${tr} ${br} ${bl})`;
    layer.classList.add('is-visible');
}

function scheduleSyncClip() {
    if (!state.enabled) return;
    if (state.clipRaf) return;
    state.clipRaf = requestAnimationFrame(() => {
        state.clipRaf = 0;
        syncStageClipNow();
    });
}

function bindSheldObservers(sheld) {
    state.sheldObserver?.disconnect();
    state.sheldObserver = null;
    state.sheldMutationObserver?.disconnect();
    state.sheldMutationObserver = null;
    state.observedSheld = sheld || null;
    if (!sheld) return;

    if (typeof ResizeObserver === 'function') {
        state.sheldObserver = new ResizeObserver(() => scheduleSyncClip());
        state.sheldObserver.observe(sheld);
        const chat = document.getElementById('chat');
        const sendForm = document.getElementById('send_form');
        if (chat) state.sheldObserver.observe(chat);
        if (sendForm) state.sheldObserver.observe(sendForm);
    }
    if (typeof MutationObserver === 'function') {
        state.sheldMutationObserver = new MutationObserver(() => scheduleSyncClip());
        state.sheldMutationObserver.observe(sheld, { attributes: true, attributeFilter: ['style', 'class'] });
    }
}

function installObservers() {
    uninstallObservers();

    const bg1 = document.getElementById('bg1');
    if (bg1 && typeof MutationObserver === 'function') {
        state.bgObserver = new MutationObserver(() => scheduleRender());
        state.bgObserver.observe(bg1, { attributes: true, attributeFilter: ['style', 'class'] });
    }

    if (document.documentElement && typeof MutationObserver === 'function') {
        state.rootObserver = new MutationObserver(() => {
            scheduleRender();
            scheduleSyncClip();
        });
        state.rootObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    }

    if (document.body && typeof MutationObserver === 'function') {
        state.bodyObserver = new MutationObserver(() => scheduleSyncClip());
        state.bodyObserver.observe(document.body, { attributes: true, attributeFilter: ['class'] });
    }

    bindSheldObservers(document.getElementById('sheld'));

    state.resizeHandler = () => {
        scheduleSyncClip();
        clearTimeout(state.resizeTimer);
        state.resizeTimer = window.setTimeout(() => scheduleRender(), RESIZE_DEBOUNCE_MS);
    };
    window.addEventListener('resize', state.resizeHandler, { passive: true });
}

function uninstallObservers() {
    state.bgObserver?.disconnect();
    state.bgObserver = null;
    state.rootObserver?.disconnect();
    state.rootObserver = null;
    state.bodyObserver?.disconnect();
    state.bodyObserver = null;
    state.sheldObserver?.disconnect();
    state.sheldObserver = null;
    state.sheldMutationObserver?.disconnect();
    state.sheldMutationObserver = null;
    state.observedSheld = null;

    if (state.resizeHandler) {
        window.removeEventListener('resize', state.resizeHandler);
        state.resizeHandler = null;
    }
    clearTimeout(state.resizeTimer);
    state.resizeTimer = 0;
    if (state.clipRaf) {
        cancelAnimationFrame(state.clipRaf);
        state.clipRaf = 0;
    }
    if (state.renderRaf) {
        cancelAnimationFrame(state.renderRaf);
        state.renderRaf = 0;
    }
}

/**
 * 按当前设置启用/停用或更新模糊半径
 */
export function syncFastBlur({ enabled, radius } = {}) {
    const nextEnabled = Boolean(enabled);
    const nextRadius = normalizeFastBlurRadius(radius ?? state.radius);
    const radiusChanged = nextRadius !== state.radius;
    state.radius = nextRadius;

    if (!nextEnabled) {
        if (state.enabled || state.layerEl) {
            unmountFastBlur();
        }
        return;
    }

    const wasEnabled = state.enabled;
    state.enabled = true;
    document.body?.classList.add('st-fast-blur');
    ensureLayer();

    if (!wasEnabled) {
        installObservers();
    }

    if (!wasEnabled || radiusChanged) {
        scheduleRender({ forceRender: radiusChanged });
    }
    scheduleSyncClip();
}

export function refreshFastBlur({ forceRender = false } = {}) {
    if (!state.enabled) return;
    scheduleRender({ forceRender });
    scheduleSyncClip();
}

export function unmountFastBlur() {
    state.enabled = false;
    state.renderSeq += 1;
    uninstallObservers();
    clearRenderedBackdrop();
    state.imgCacheUrl = '';
    state.imgCacheEl = null;
    state.imgCachePromise = null;
    document.body?.classList.remove('st-fast-blur');
    state.layerEl?.remove();
    state.layerEl = null;
    state.fallbackEl = null;
}

export function isFastBlurEnabled() {
    return state.enabled;
}

export function getFastBlurRadius() {
    return state.radius;
}

export function getBlurredWallpaperUrl() {
    return state.currentBlobUrl || '';
}
