/**
 * 液态玻璃 · 忠实复刻参考 1 的双层 WebGL2 玻璃雨窗宿主
 *
 * 架构：
 *   1. 共用底层玻璃窗（body > #st-glass-bg）：
 *      - 书架态位于 z-index: 199（紧贴 #st-shelf 下方）；阅读页「全部界面」模式位于 z-index: 0（#bg1 之上、立绘与 #sheld 之下）；
 *      - 使用参考 1 真实 320×320 物理凹凸法线贴图（relief.png）与默认双层雨林图（或酒馆 #bg1 壁纸）；
 *      - 支持「磨砂 / 透明」两档与可选「夹丝网格」；完全去除鼠标视差与移动反光；
 *      - 使用参考 1 完整 DropsField（静态落点小雨滴 + 双层摇摆滑落雨滴与尾迹）动态擦亮磨砂并折射底图。
 *   2. 最顶层透明雨滴覆盖层（body > #st-glass-rain-top，z-index: 3018，pointer-events: none）：
 *      - 仅在书架态显示，进入阅读页自动隐藏并停止绘制，避免水珠划过正文影响清晰度；
 *      - 与底层玻璃窗共享完全一致的坐标与 u_rainTime，保证每颗雨滴、落点与水痕严格对齐；
 *      - 离开书架（「仅书架」模式）、最小化窗口或快速滚动时立即暂停 rAF 零空转；阅读态自动采用节能帧率。
 */

import { extractCssUrl } from '../../fast-blur.js';
import { DEFAULT_GLASS_ARTWORK, getGlassArtwork } from './artworks.js';

const RELIEF_URL = new URL('./assets/relief.png', import.meta.url).href;

const BG_CANVAS_ID = 'st-glass-bg';
const TOP_CANVAS_ID = 'st-glass-rain-top';

const VERTEX_SRC = `#version 300 es
void main() {
    vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
    gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;

// 共享的参考 1 DropsField 完整算法（静态落点雨滴 + 双层摇摆滑落与尾珠）
const DROPS_FIELD_GLSL = `
vec3 N13(float p) {
    vec3 p3 = fract(vec3(p) * vec3(0.1031, 0.11369, 0.13787));
    p3 += dot(p3, p3.yzx + 19.19);
    return fract((p3.xxy + p3.yzz) * p3.zyx);
}

float N1(float t) { return fract(sin(t * 12345.564) * 7658.76); }

float Saw(float b, float t) {
    return smoothstep(0.0, b, t) * (1.0 - smoothstep(b, 1.0, t));
}

float rainWeight(float seed) {
    float start = fract(seed * 71.23) * 0.80;
    return smoothstep(start, start + 0.20, u_amount) * (1.0 + 0.55 * max(u_amount - 1.0, 0.0));
}

float dropRadius(float radius, float room) {
    float extra = clamp(max((u_size - 1.0) * 2.0, u_amount - 1.0), 0.0, 1.0);
    return mix(radius * u_size, min(radius * u_size, room * 1.16), extra);
}

float StaticDrops(vec2 uv, float t) {
    uv *= 52.0;
    vec2 id = floor(uv);
    uv = fract(uv) - 0.5;
    vec3 n = N13(id.x * 107.45 + id.y * 3543.654);
    vec2 p = (n.xy - 0.5) * 0.72;
    float radius = dropRadius(0.28, 0.5 - max(abs(p.x), abs(p.y)));
    float d = length(uv - p);
    float fade = Saw(0.025, fract(fract(t) + n.z));
    return (1.0 - smoothstep(0.0, radius, d)) * fract(n.z * 10.0) * fade * rainWeight(n.x);
}

vec2 DropLayer2(vec2 uv, float t) {
    vec2 a = vec2(6.0, 1.0);
    vec2 grid = a * 2.0;
    float rows = t * 1.5;
    vec2 cell = uv * grid;
    cell.y += fract(rows) + N1(floor(cell.x)) * grid.y;
    vec2 id = floor(cell);
    id.y = mod(id.y + floor(rows) + 540.0, 1080.0) - 540.0;
    vec3 n = N13(id.x * 35.2 + id.y * 2376.1);
    vec2 st = fract(cell) - vec2(0.5, 0.0);

    float x = n.x - 0.5;
    float y = uv.y * 20.0;
    float wiggle = sin(y + sin(y));
    x += wiggle * (0.5 - abs(x)) * (n.z - 0.5);
    x *= 0.7;
    float ti = fract(fract(t) + n.z);
    y = (Saw(0.85, ti) - 0.5) * 0.9 + 0.5;
    float d = length((st - vec2(x, y)) * a.yx);
    float room = 0.5 - abs(x);
    float radius = dropRadius(0.36, min(room, 6.0 * min(y, 1.0 - y)));
    float mainDrop = 1.0 - smoothstep(0.0, radius, d);

    float r = sqrt(1.0 - smoothstep(min(y, 0.999), 1.0, st.y));
    float cd = abs(st.x - x) * 0.21 / dropRadius(0.21, room);
    float trailOuter = max(0.21 * r, 1e-4);
    float trailInner = min(0.13 * r * r, trailOuter - 1e-5);
    float trail = 1.0 - smoothstep(trailInner, trailOuter, cd);
    float trailFront = smoothstep(-0.02, 0.02, st.y - y);
    trail *= trailFront * r * r;

    float yDrop = fract(uv.y * 10.0) + (st.y - 0.5);
    float dd = length(st - vec2(x, yDrop));
    float droplets = 1.0 - smoothstep(0.0, dropRadius(0.28, room), dd);
    float pearls = droplets * r * trailFront * min(u_trail, 1.0);
    return vec2(mainDrop + pearls, trail) * rainWeight(n.y);
}

vec2 DropsField(vec2 uv, float t, float l0, float l1, float l2) {
    if (u_amount <= 0.001) return vec2(0.0);
    float s = StaticDrops(uv, t) * l0;
    vec2 m1 = DropLayer2(uv, t) * l1;
    vec2 m2 = DropLayer2(uv * 1.85, t) * l2;
    float c = smoothstep(0.30, 1.0, s + m1.x + m2.x);
    return vec2(c, max(m1.y * l0, m2.y * l1));
}
`;

// 底层背景玻璃窗片元着色器（忠实复刻参考 1 光学质感，无鼠标视差与移动反光）
const BG_FRAGMENT_SRC = `#version 300 es
precision highp float;

uniform vec2 u_res;
uniform float u_pxScale;
uniform sampler2D u_garden;
uniform sampler2D u_leaves;
uniform sampler2D u_relief;
uniform int u_dualLayer;
uniform float u_artAspect;
uniform float u_frosted;
uniform float u_wired;
uniform float u_sceneTime;
uniform float u_rainTime;
uniform float u_amount;
uniform float u_size;
uniform float u_trail;
uniform float u_highlightRoll;
uniform float u_topShade;

out vec4 color;

const float TAU = 6.28318530718;

${DROPS_FIELD_GLSL}

vec3 sampleDualGarden(vec2 uv, vec2 offset, vec2 wind, float mist, float rainClear) {
    vec2 backUv = uv + wind * 0.38 + offset * 1.6;
    vec2 frontUv = uv + wind + offset;
    float clearMul = 1.0 - rainClear * 0.90;
    float farLod = mix(0.65 * (1.0 - rainClear * 0.6), (2.8 + mist * 0.6) * clearMul, u_frosted);
    float nearLod = mix(0.0, (2.25 + mist * 0.6) * clearMul, u_frosted);
    float spread = mix(0.105, 0.055, rainClear);
    vec3 farColor = textureLod(u_garden, clamp(backUv, vec2(0.002), vec2(0.998)), farLod).rgb;
    vec4 nearColor = textureLod(u_leaves, clamp(frontUv, vec2(0.002), vec2(0.998)), nearLod);
    nearColor.r = textureLod(u_leaves, clamp(frontUv + offset * spread, vec2(0.002), vec2(0.998)), nearLod).r;
    nearColor.b = textureLod(u_leaves, clamp(frontUv - offset * spread, vec2(0.002), vec2(0.998)), nearLod).b;
    return farColor * (1.0 - nearColor.a) + nearColor.rgb;
}

vec2 coverUv(vec2 uv, float viewAspect, float artAspect) {
    vec2 scale = vec2(1.0);
    if (viewAspect > artAspect) {
        scale.y = artAspect / max(0.01, viewAspect);
    } else {
        scale.x = viewAspect / max(0.01, artAspect);
    }
    return (uv - 0.5) * scale + 0.5;
}

vec3 sampleSingleImage(vec2 uv, vec2 offset, float mist, float rainClear) {
    float clearMul = 1.0 - rainClear * 0.90;
    float lod = mix(0.0, (2.2 + mist * 0.6) * clearMul, u_frosted);
    float spread = mix(0.09, 0.045, rainClear);
    vec2 baseUv = uv + offset;
    float r = textureLod(u_garden, clamp(baseUv + offset * spread, vec2(0.002), vec2(0.998)), lod).r;
    float g = textureLod(u_garden, clamp(baseUv, vec2(0.002), vec2(0.998)), lod).g;
    float b = textureLod(u_garden, clamp(baseUv - offset * spread, vec2(0.002), vec2(0.998)), lod).b;
    return vec3(r, g, b);
}

void main() {
    vec2 uv = vec2(gl_FragCoord.x, u_res.y - gl_FragCoord.y) / u_res;
    float aspect = u_res.x / max(1.0, u_res.y);
    float refDim = max(u_res.y, 760.0 * max(u_pxScale, 0.5));
    float px = 1.0 / max(1.0, refDim);
    vec2 extent = u_res * px;
    vec2 p = (uv - 0.5) * extent;
    float phase = u_sceneTime * (TAU / 3600.0);
    vec2 tilt = vec2(-0.006, 0.009);
    vec2 pane = p / (1.0 + dot(p, tilt) / max(1.0, extent.x * 0.6)) + tilt * 0.052;
    vec2 glass = pane + 0.5 * extent;

    vec3 bump = texture(u_relief, glass * 2.73).rgb - 0.5;
    vec3 fine = texture(u_relief, glass * 4.97 + 0.173).rgb - 0.5;
    vec2 slope = (bump.xy + fine.xy * 0.79) * u_frosted;

    vec2 glassCoord = pane * vec2(1.0, -1.0) * 0.52;
    vec2 rUv = glassCoord * 2.05;
    float rt = u_rainTime * 0.20;
    vec2 c = DropsField(rUv, rt, 1.9, 1.0, 1.0);
    vec2 e = vec2(0.0009, 0.0);
    float cx = DropsField(rUv + e.xy, rt, 1.9, 1.0, 1.0).x;
    float cy = DropsField(rUv + e.yx, rt, 1.9, 1.0, 1.0).x;
    vec2 rainGrad = vec2(cx - c.x, cy - c.x);
    float rainDropMask = c.x;
    float rainTrailMask = clamp(c.y * u_trail, 0.0, 1.0);
    float rainClear = max(rainDropMask * 0.95, rainTrailMask * 0.84);

    vec2 grad = rainGrad * vec2(1.0, -1.0);
    vec2 waterLensN = clamp(grad * 8.5, vec2(-1.2), vec2(1.2));
    vec2 refractN = mix(slope, waterLensN * 1.45, rainDropMask * 0.92);
    vec2 rainUvOffset = grad * (u_frosted > 0.5 ? 0.22 : 0.28);

    float mist = 0.28 + 0.55 * (1.0 - smoothstep(0.22, 0.76, uv.x));
    float frost = (3.26 + mist) / 4.33;
    float effectiveFrost = frost * (1.0 - rainClear * 0.90);
    float refraction = (0.72 + 0.62 * effectiveFrost) / (0.72 + 0.62 * frost);
    vec2 frostOffset = slope * (0.025 * refraction * u_frosted);
    vec2 waterOffset = waterLensN * (0.036 * rainDropMask) + grad * 0.24;
    vec2 offset = mix(frostOffset, waterOffset, rainDropMask * 0.92);

    vec3 col;
    if (u_dualLayer == 1) {
        float invAspect = 1.0 / max(0.01, u_artAspect);
        vec2 crop = vec2(min(1.0, aspect * invAspect), min(1.0, u_artAspect / aspect));
        vec2 framing = vec2(0.5 + 0.235 * (1.0 - crop.x), 0.5);
        vec2 sampleUV = (uv - 0.5) * crop * 0.90 + framing;
        vec2 wind = vec2(
            0.006 * sin(phase * 131.0 + 5.0 * uv.y) + 0.0022 * cos(phase * 343.0 + 9.0 * uv.x),
            0.003 * cos(phase * 107.0 + 5.0 * uv.x) + 0.0018 * sin(phase * 269.0 + 11.0 * uv.y)
        );
        col = sampleDualGarden(sampleUV, offset * vec2(invAspect, 1.0), wind, mist, rainClear);
        float haze = (0.035 + 0.032 * (1.0 - uv.y)) * (1.0 - rainClear * 0.80) * u_frosted;
        col = mix(col, vec3(0.46, 0.56, 0.44), haze);
    } else {
        vec2 sampleUV = coverUv(uv, aspect, u_artAspect);
        col = sampleSingleImage(sampleUV, offset * vec2(0.7, 1.0), mist * 0.85, rainClear);
        float haze = 0.045 * (1.0 - rainClear * 0.80) * u_frosted;
        col = mix(col, vec3(0.28, 0.31, 0.34), haze);
    }

    // 亮天/晨雾类背景的柔和护眼压光：保持绿叶明快通透，同时确保左上纯白玻璃文字清晰可读
    if (u_highlightRoll > 0.001) {
        float luma = dot(col, vec3(0.2126, 0.7152, 0.0722));
        float hi = smoothstep(0.62, 0.98, luma);
        col = mix(col, col * 0.74 + vec3(0.05, 0.07, 0.055), hi * u_highlightRoll);
    }
    if (u_topShade > 0.001) {
        float topLeftMask = (1.0 - smoothstep(0.0, 0.62, uv.x)) * (1.0 - smoothstep(0.0, 0.56, uv.y));
        float topEdgeMask = 1.0 - smoothstep(0.0, 0.14, uv.y);
        float shade = clamp(topLeftMask * 0.85 + topEdgeMask * 0.45, 0.0, 1.0);
        col = mix(col, col * 0.62 + vec3(0.03, 0.05, 0.04), shade * u_topShade);
    }

    col *= 1.0 + rainDropMask * 0.14 + rainTrailMask * 0.045;

    // 可选细金属夹丝网格（复刻参考 1 抗锯齿细丝与水珠折射弯曲）
    if (u_wired > 0.5) {
        vec2 grid = (pane + refractN * 0.00146) * 55.0;
        vec2 wireDist = abs(fract(grid + 0.5) - 0.5);
        float wireAA = px * 55.0 * 0.58;
        float dist = min(wireDist.x, wireDist.y);
        float wire = 1.0 - smoothstep(0.030 - wireAA, 0.030 + wireAA, dist);
        vec2 shadow = abs(fract(grid + 0.438) - 0.5);
        float under = 1.0 - smoothstep(0.014, 0.077 + wireAA, min(shadow.x, shadow.y));
        col *= 1.0 - under * 0.055;
        col = mix(col, vec3(0.88, 0.92, 0.90), wire * 0.22);
    }

    // 柔和物理雨滴晶莹高光（无大面积移动眩光反光）
    if (rainDropMask > 0.01) {
        vec3 H = normalize(vec3(-0.32, 0.38, 0.86));
        vec3 waterN = normalize(vec3(clamp(-rainGrad * 8.5, -0.85, 0.85), 1.0));
        float dropSpec = pow(max(dot(waterN, H), 0.0), 72.0) * 0.60;
        float dropRim = smoothstep(0.008, 0.055, length(rainGrad)) *
            (0.04 + 0.11 * clamp(rainGrad.y * 14.0, 0.0, 1.0));
        col += vec3(0.97, 0.99, 1.0) * (dropSpec + dropRim) * rainDropMask;
    }

    // 轻微四周暗角稳定层次，不染色、不过度压黑
    float vignette = smoothstep(0.32, 0.88, length((uv - 0.5) * vec2(0.92, 1.12)));
    col *= (1.0 - 0.22 * vignette);
    color = vec4(clamp(col, 0.0, 1.0), 1.0);
}`;

// 最顶层纯透明雨滴覆盖层片元着色器（覆盖于卡片与控件最前方，100% 穿透点击）
const TOP_RAIN_FRAGMENT_SRC = `#version 300 es
precision highp float;

uniform vec2 u_res;
uniform float u_pxScale;
uniform float u_rainTime;
uniform float u_amount;
uniform float u_size;
uniform float u_trail;

out vec4 outColor;

${DROPS_FIELD_GLSL}

void main() {
    if (u_amount <= 0.001) {
        outColor = vec4(0.0);
        return;
    }

    vec2 uv = vec2(gl_FragCoord.x, u_res.y - gl_FragCoord.y) / u_res;
    float refDim = max(u_res.y, 760.0 * max(u_pxScale, 0.5));
    float px = 1.0 / max(1.0, refDim);
    vec2 extent = u_res * px;
    vec2 p = (uv - 0.5) * extent;
    vec2 tilt = vec2(-0.006, 0.009);
    vec2 pane = p / (1.0 + dot(p, tilt) / max(1.0, extent.x * 0.6)) + tilt * 0.052;

    vec2 glassCoord = pane * vec2(1.0, -1.0) * 0.52;
    vec2 rUv = glassCoord * 2.05;
    float rt = u_rainTime * 0.20;

    vec2 c = DropsField(rUv, rt, 1.9, 1.0, 1.0);
    float dropMask = c.x;
    float trailMask = clamp(c.y * u_trail, 0.0, 1.0);

    // 极微弱的湿润拖尾水痕（仅在滑落轨迹边缘隐约反光，绝不遮挡文字）
    float trailAlpha = trailMask * 0.055;

    if (dropMask <= 0.005 && trailAlpha <= 0.002) {
        outColor = vec4(0.0);
        return;
    }

    vec2 e = vec2(0.0009, 0.0);
    float cx = DropsField(rUv + e.xy, rt, 1.9, 1.0, 1.0).x;
    float cy = DropsField(rUv + e.yx, rt, 1.9, 1.0, 1.0).x;
    vec2 rainGrad = vec2(cx - dropMask, cy - dropMask);
    float gradLen = length(rainGrad);

    // 紧贴水珠的轻柔右下投影，让透明水珠在明暗背景上皆具立体凸起感而不发脏
    float shDrop = DropsField(rUv + vec2(-0.0015, 0.0020), rt, 1.9, 1.0, 1.0).x;
    float castShadow = clamp(shDrop - dropMask, 0.0, 1.0) * 0.16;

    // 凸起水珠外法线：rUv.x 向右、rUv.y 向上，故外法线为 (-rainGrad, 1)
    vec3 H = normalize(vec3(-0.34, 0.42, 0.84));
    vec3 waterN = normalize(vec3(clamp(-rainGrad * 8.5, -0.88, 0.88), 1.0));

    // 1. 顶部晶莹镜面高光点 + 柔光罩
    float specPin = pow(max(dot(waterN, H), 0.0), 72.0) * 0.92;
    float specSoft = pow(max(dot(waterN, normalize(vec3(-0.24, 0.34, 0.90))), 0.0), 16.0) * 0.16;

    // 2. 下半缘焦散透光亮弧（下缘 rainGrad.y > 0，真实水珠透镜聚焦效应）
    float caustic = smoothstep(0.012, 0.068, gradLen) * clamp(rainGrad.y * 15.0, 0.0, 1.0) * 0.46;

    // 3. 上沿轻柔折射暗弯月面描边（上缘 rainGrad.y < 0，与高光/焦散分离防发灰）
    float darkMeniscus = smoothstep(0.014, 0.075, gradLen) * (0.10 + 0.24 * clamp(-rainGrad.y * 12.0, 0.0, 1.0));

    float bright = clamp((specPin + specSoft + caustic) * dropMask + trailAlpha * 0.55, 0.0, 1.0);
    float rawDark = (darkMeniscus * 0.38 * dropMask) + castShadow;
    float dark = rawDark * (1.0 - bright);

    // 预乘 Alpha 输出（黑边提供立体轮廓，白亮提供晶莹折光，水珠中心保持高度清透）
    float alpha = clamp(dark + bright + dropMask * 0.035 + trailAlpha * 0.40, 0.0, 0.90);
    vec3 premulRgb = vec3(0.97, 0.99, 1.0) * clamp(bright + dropMask * 0.03 + trailAlpha * 0.35, 0.0, 1.0);
    outColor = vec4(premulRgb, alpha);
}`;

const RAIN_PRESETS = {
    off: { amount: 0.0, size: 1.0, speed: 0.0, trail: 0.0 },
    drizzle: { amount: 0.28, size: 0.85, speed: 0.70, trail: 0.62 },
    light: { amount: 0.48, size: 0.90, speed: 0.80, trail: 0.78 },
    normal: { amount: 0.70, size: 0.96, speed: 0.92, trail: 0.92 },
    heavy: { amount: 1.08, size: 1.04, speed: 1.08, trail: 1.08 },
};

const imageCache = new Map();

function loadImage(url, { allowCors = false } = {}) {
    const cacheKey = `${allowCors ? 'c:' : 'l:'}${url}`;
    if (imageCache.has(cacheKey)) return Promise.resolve(imageCache.get(cacheKey));
    return new Promise((resolve, reject) => {
        const img = new Image();
        if (allowCors) {
            try {
                const parsed = new URL(url, window.location.href);
                if (parsed.origin !== window.location.origin && /^https?:/i.test(parsed.protocol)) {
                    img.crossOrigin = 'anonymous';
                }
            } catch {
                /* 忽略 */
            }
        }
        img.decoding = 'async';
        img.onload = () => {
            imageCache.set(cacheKey, img);
            resolve(img);
        };
        img.onerror = () => reject(new Error(`image load failed: ${url}`));
        img.src = url;
    });
}

function readTavernWallpaperUrl() {
    const bg1 = document.getElementById('bg1');
    if (!bg1) return '';
    try {
        const bgImg = getComputedStyle(bg1).backgroundImage || bg1.style.backgroundImage || '';
        return extractCssUrl(bgImg);
    } catch {
        return extractCssUrl(bg1.style.backgroundImage || '');
    }
}

function isAnimatedOrVideoUrl(url) {
    const clean = String(url || '').split(/[?#]/)[0].toLowerCase();
    return /\.(?:gif|mp4|webm|mov)$/.test(clean) || /^data:image\/gif/i.test(url);
}

function compileShader(gl, type, src) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        const msg = gl.getShaderInfoLog(sh) || 'shader compile error';
        gl.deleteShader(sh);
        throw new Error(msg);
    }
    return sh;
}

function createProgram(gl, vsSrc, fsSrc) {
    const vs = compileShader(gl, gl.VERTEX_SHADER, vsSrc);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, fsSrc);
    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
        const msg = gl.getProgramInfoLog(prog) || 'program link error';
        gl.deleteProgram(prog);
        throw new Error(msg);
    }
    return prog;
}

function uploadTexture(gl, unit, tex, image, { repeat = false, premultiply = false } = {}) {
    const wrap = repeat ? gl.REPEAT : gl.CLAMP_TO_EDGE;
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, premultiply);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrap);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.generateMipmap(gl.TEXTURE_2D);
}

function createSolidTexture(gl, unit, r, g, b, a) {
    const tex = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([r, g, b, a]));
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    return tex;
}

export function mountGlassStage(container, initialState) {
    let destroyed = false;
    let paused = false;
    let glLost = false;
    let failed = false;
    let rafId = 0;
    let lastNow = 0;
    let nextDraw = 0;
    let sceneTime = 0;
    let rainTime = 0;
    let resizeTimer = 0;

    let currentState = initialState || { options: {}, fxLevel: 'dynamic', reducedMotion: false };
    let artSeq = 0;
    let currentArtKey = '';
    let artReady = false;
    let isDualLayer = false;
    let artAspect = 16 / 10;
    let artHighlightRoll = 0;
    let artTopShade = 0;

    let imgRelief = null;
    let imgFar = null;
    let imgNear = null;

    // 底层玻璃 WebGL2 上下文
    let glBg = null;
    let progBg = null;
    let locBg = null;
    let texGarden = null;
    let texLeaves = null;
    let texRelief = null;

    // 最顶层透明雨滴 WebGL2 上下文
    let glTop = null;
    let progTop = null;
    let locTop = null;
    let topDirty = false;

    let bgObserver = null;

    // 跨页共用底层玻璃画布（直接挂于 body，纯 CSS 切换书架 z:199 / 阅读 z:0，零重建零黑闪）
    document.getElementById(BG_CANVAS_ID)?.remove();
    const bgCanvas = document.createElement('canvas');
    bgCanvas.id = BG_CANVAS_ID;
    bgCanvas.className = 'st-glass-bg';
    bgCanvas.setAttribute('aria-hidden', 'true');
    document.body.appendChild(bgCanvas);

    // 最顶层全屏雨滴覆盖层（仅书架态显示，置于卡片/侧栏/顶栏之上，严格 pointer-events: none）
    document.getElementById(TOP_CANVAS_ID)?.remove();
    const topCanvas = document.createElement('canvas');
    topCanvas.id = TOP_CANVAS_ID;
    topCanvas.className = 'st-glass-rain-top';
    topCanvas.setAttribute('aria-hidden', 'true');
    document.body.appendChild(topCanvas);

    function setFallbackAttr(isFallback) {
        if (!document.body) return;
        if (isFallback) document.body.dataset.glassGlFallback = '1';
        else if ('glassGlFallback' in document.body.dataset) delete document.body.dataset.glassGlFallback;
    }

    function setBgReadyAttr(isReady) {
        if (!document.body) return;
        if (isReady) document.body.dataset.glassBgReady = '1';
        else if ('glassBgReady' in document.body.dataset) delete document.body.dataset.glassBgReady;
    }

    function isMobileViewport() {
        return (window.innerWidth || 1280) <= 768;
    }

    function isReaderMode() {
        if (typeof currentState?.inReader === 'boolean') return currentState.inReader;
        return Boolean(
            document.body &&
                !document.body.classList.contains('st-shelf-open') &&
                document.body.dataset.rdSkin === 'glass',
        );
    }

    function getTargetFps() {
        if (isReaderMode()) return isMobileViewport() ? 18 : 22;
        return isMobileViewport() ? 24 : 30;
    }

    function isStaticMode() {
        return currentState.fxLevel === 'static' || Boolean(currentState.reducedMotion);
    }

    function getRainCfg() {
        const key = currentState.options?.rain || 'drizzle';
        return RAIN_PRESETS[key] || RAIN_PRESETS.drizzle;
    }

    function syncTopCanvasVisibility() {
        const rainCfg = getRainCfg();
        const showTop = artReady && !failed && !glLost && rainCfg.amount > 0.001 && !isReaderMode();
        topCanvas.classList.toggle('is-active', showTop);
        if (!showTop && topDirty && glTop) {
            glTop.clearColor(0, 0, 0, 0);
            glTop.clear(glTop.COLOR_BUFFER_BIT);
            topDirty = false;
        }
    }

    function initBgWebGL() {
        glBg = bgCanvas.getContext('webgl2', {
            antialias: false,
            alpha: false,
            depth: false,
            stencil: false,
            powerPreference: 'default',
            preserveDrawingBuffer: false,
        });
        if (!glBg) throw new Error('WebGL2 unavailable');
        progBg = createProgram(glBg, VERTEX_SRC, BG_FRAGMENT_SRC);
        glBg.useProgram(progBg);

        locBg = {};
        for (const k of [
            'res',
            'pxScale',
            'garden',
            'leaves',
            'relief',
            'dualLayer',
            'artAspect',
            'frosted',
            'wired',
            'sceneTime',
            'rainTime',
            'amount',
            'size',
            'trail',
            'highlightRoll',
            'topShade',
        ]) {
            locBg[k] = glBg.getUniformLocation(progBg, `u_${k}`);
        }

        texGarden = createSolidTexture(glBg, 0, 20, 32, 24, 255);
        texLeaves = createSolidTexture(glBg, 1, 0, 0, 0, 0);
        texRelief = createSolidTexture(glBg, 2, 128, 128, 255, 255);
        glBg.uniform1i(locBg.garden, 0);
        glBg.uniform1i(locBg.leaves, 1);
        glBg.uniform1i(locBg.relief, 2);
    }

    function initTopWebGL() {
        glTop = topCanvas.getContext('webgl2', {
            antialias: false,
            alpha: true,
            premultipliedAlpha: true,
            depth: false,
            stencil: false,
            powerPreference: 'default',
            preserveDrawingBuffer: false,
        });
        if (!glTop) return;
        progTop = createProgram(glTop, VERTEX_SRC, TOP_RAIN_FRAGMENT_SRC);
        glTop.useProgram(progTop);
        locTop = {};
        for (const k of ['res', 'pxScale', 'rainTime', 'amount', 'size', 'trail']) {
            locTop[k] = glTop.getUniformLocation(progTop, `u_${k}`);
        }
    }

    function uploadAllBgTextures() {
        if (!glBg || !progBg) return;
        if (imgRelief) uploadTexture(glBg, 2, texRelief, imgRelief, { repeat: true, premultiply: false });
        if (imgFar) uploadTexture(glBg, 0, texGarden, imgFar, { repeat: false, premultiply: true });
        if (isDualLayer && imgNear) {
            uploadTexture(glBg, 1, texLeaves, imgNear, { repeat: false, premultiply: true });
        }
    }

    function resizeCanvases() {
        const vw = Math.max(1, bgCanvas.clientWidth || window.innerWidth || 1280);
        const vh = Math.max(1, bgCanvas.clientHeight || window.innerHeight || 720);
        const mobile = isMobileViewport();
        const dpr = Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 2);
        const maxLong = mobile ? 1600 : 2560;
        const scale = Math.min(dpr, maxLong / Math.max(vw, vh));
        const w = Math.max(2, Math.round(vw * scale));
        const h = Math.max(2, Math.round(vh * scale));
        const pxScale = h / vh;

        if (glBg && progBg && locBg) {
            if (bgCanvas.width !== w) bgCanvas.width = w;
            if (bgCanvas.height !== h) bgCanvas.height = h;
            glBg.useProgram(progBg);
            glBg.viewport(0, 0, w, h);
            glBg.uniform2f(locBg.res, w, h);
            glBg.uniform1f(locBg.pxScale, pxScale);
        }

        if (glTop && progTop && locTop) {
            if (topCanvas.width !== w) topCanvas.width = w;
            if (topCanvas.height !== h) topCanvas.height = h;
            glTop.useProgram(progTop);
            glTop.viewport(0, 0, w, h);
            glTop.uniform2f(locTop.res, w, h);
            glTop.uniform1f(locTop.pxScale, pxScale);
        }
    }

    async function loadArtwork(force = false) {
        const artworkId = currentState.options?.artwork || DEFAULT_GLASS_ARTWORK;
        const meta = getGlassArtwork(artworkId);
        const wpUrl = meta.type === 'wallpaper' ? readTavernWallpaperUrl() : '';
        const expectedKey = meta.type === 'wallpaper' ? `wp:${wpUrl}` : meta.id;
        if (!force && expectedKey === currentArtKey && artReady) return;

        const seq = ++artSeq;

        try {
            if (!imgRelief) {
                imgRelief = await loadImage(RELIEF_URL);
            }
            if (destroyed || seq !== artSeq) return;

            if (meta.type === 'wallpaper') {
                if (!wpUrl || isAnimatedOrVideoUrl(wpUrl)) {
                    artReady = false;
                    currentArtKey = '';
                    bgCanvas.classList.remove('is-ready');
                    setBgReadyAttr(false);
                    syncTopCanvasVisibility();
                    setFallbackAttr(true);
                    stopLoop();
                    return;
                }
                const wpImg = await loadImage(wpUrl, { allowCors: true });
                if (destroyed || seq !== artSeq) return;
                // 跨域像素读取探测
                const probe = document.createElement('canvas');
                probe.width = 2;
                probe.height = 2;
                const pctx = probe.getContext('2d', { willReadFrequently: true });
                pctx.drawImage(wpImg, 0, 0, 2, 2);
                pctx.getImageData(0, 0, 1, 1);

                imgFar = wpImg;
                imgNear = null;
                isDualLayer = false;
                artAspect = (wpImg.naturalWidth || 1280) / Math.max(1, wpImg.naturalHeight || 720);
            } else if (meta.type === 'dual-layer' && meta.farUrl && meta.nearUrl) {
                const [far, near] = await Promise.all([loadImage(meta.farUrl), loadImage(meta.nearUrl)]);
                if (destroyed || seq !== artSeq) return;
                imgFar = far;
                imgNear = near;
                isDualLayer = true;
                artAspect = (far.naturalWidth || 1280) / Math.max(1, far.naturalHeight || 720);
            } else {
                const srcUrl = meta.srcUrl || (meta.src ? new URL(meta.src, import.meta.url).href : '');
                if (!srcUrl) throw new Error(`Missing artwork srcUrl for ${meta.id}`);
                const img = await loadImage(srcUrl);
                if (destroyed || seq !== artSeq) return;
                imgFar = img;
                imgNear = null;
                isDualLayer = false;
                artAspect = (img.naturalWidth || 1280) / Math.max(1, img.naturalHeight || 800);
            }

            artHighlightRoll = Number(meta.highlightRoll) || 0;
            artTopShade = Number(meta.topShade) || 0;

            setFallbackAttr(false);
            currentArtKey = expectedKey;
            artReady = true;

            if (!failed && !glLost) {
                if (!progBg) initBgWebGL();
                if (!progTop) initTopWebGL();
                uploadAllBgTextures();
                resizeCanvases();
                bgCanvas.classList.add('is-ready');
                setBgReadyAttr(true);
                syncTopCanvasVisibility();
                if (!paused) {
                    renderFrame(0, true);
                    syncLoop();
                } else if (!document.hidden && isReaderMode()) {
                    renderFrame(0, true);
                }
            }
        } catch (err) {
            if (destroyed || seq !== artSeq) return;
            if (meta.type === 'wallpaper') {
                // 跨域受限壁纸：退化为纯透 CSS 背景，绝不报错黑屏
                artReady = false;
                currentArtKey = '';
                bgCanvas.classList.remove('is-ready');
                setBgReadyAttr(false);
                syncTopCanvasVisibility();
                setFallbackAttr(true);
                stopLoop();
            } else {
                failed = true;
                bgCanvas.classList.remove('is-ready');
                setBgReadyAttr(false);
                syncTopCanvasVisibility();
                setFallbackAttr(true);
                stopLoop();
                console.warn('[BetterTavern UI] WebGL2 玻璃渲染初始化失败:', err);
            }
        }
    }

    function renderFrame(dtSec, forceStatic = false) {
        if (destroyed || glLost || failed || !artReady) return;
        const opts = currentState.options || {};
        const frosted = opts.material === 'frosted' ? 1.0 : 0.0;
        const wired = opts.wired === true ? 1.0 : 0.0;
        const rainCfg = getRainCfg();
        const inReader = isReaderMode();

        if (!forceStatic) {
            sceneTime = (sceneTime + dtSec) % 3600;
            rainTime = (rainTime + dtSec * rainCfg.speed) % 3600;
        } else if (rainTime === 0) {
            rainTime = 14.2;
            sceneTime = 6.0;
        }

        if (glBg && progBg && locBg) {
            glBg.useProgram(progBg);
            glBg.uniform1i(locBg.dualLayer, isDualLayer ? 1 : 0);
            glBg.uniform1f(locBg.artAspect, artAspect);
            glBg.uniform1f(locBg.frosted, frosted);
            glBg.uniform1f(locBg.wired, wired);
            glBg.uniform1f(locBg.sceneTime, sceneTime);
            glBg.uniform1f(locBg.rainTime, rainTime);
            glBg.uniform1f(locBg.amount, rainCfg.amount);
            glBg.uniform1f(locBg.size, rainCfg.size);
            glBg.uniform1f(locBg.trail, rainCfg.trail);
            glBg.uniform1f(locBg.highlightRoll, artHighlightRoll);
            glBg.uniform1f(locBg.topShade, artTopShade);
            glBg.drawArrays(glBg.TRIANGLES, 0, 3);
        }

        if (glTop && progTop && locTop) {
            if (!inReader && rainCfg.amount > 0.001) {
                glTop.useProgram(progTop);
                glTop.uniform1f(locTop.rainTime, rainTime);
                glTop.uniform1f(locTop.amount, rainCfg.amount);
                glTop.uniform1f(locTop.size, rainCfg.size);
                glTop.uniform1f(locTop.trail, rainCfg.trail);
                glTop.drawArrays(glTop.TRIANGLES, 0, 3);
                topDirty = true;
            } else if (topDirty) {
                glTop.clearColor(0, 0, 0, 0);
                glTop.clear(glTop.COLOR_BUFFER_BIT);
                topDirty = false;
            }
        }
    }

    function stopLoop() {
        if (rafId) {
            cancelAnimationFrame(rafId);
            rafId = 0;
        }
    }

    function needsAnimation() {
        if (isStaticMode()) return false;
        const rainCfg = getRainCfg();
        return rainCfg.amount > 0.001 || isDualLayer;
    }

    function tick(now) {
        rafId = requestAnimationFrame(tick);
        if (now + 0.2 < nextDraw) return;
        const fps = getTargetFps();
        const period = 1000 / fps;
        nextDraw += (1 + Math.floor((now + 0.2 - nextDraw) / period)) * period;
        const dt = Math.max(0.004, Math.min(0.15, (now - lastNow) / 1000));
        lastNow = now;
        renderFrame(dt, false);
    }

    function syncLoop() {
        if (destroyed || paused || glLost || failed || !artReady || !progBg) {
            stopLoop();
            return;
        }
        if (!needsAnimation()) {
            stopLoop();
            renderFrame(0, true);
            return;
        }
        if (!rafId) {
            const fps = getTargetFps();
            lastNow = performance.now();
            nextDraw = lastNow + 1000 / fps;
            rafId = requestAnimationFrame(tick);
        }
    }

    function onResize() {
        clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(() => {
            resizeTimer = 0;
            if (destroyed || !progBg) return;
            resizeCanvases();
            renderFrame(0, true);
        }, 140);
    }

    function onContextLost(ev) {
        ev.preventDefault();
        glLost = true;
        progBg = null;
        progTop = null;
        stopLoop();
        bgCanvas.classList.remove('is-ready');
        setBgReadyAttr(false);
        syncTopCanvasVisibility();
        setFallbackAttr(true);
    }

    function onContextRestored() {
        glLost = false;
        failed = false;
        setFallbackAttr(false);
        try {
            initBgWebGL();
            initTopWebGL();
            uploadAllBgTextures();
            resizeCanvases();
            bgCanvas.classList.add('is-ready');
            setBgReadyAttr(true);
            syncTopCanvasVisibility();
            renderFrame(0, true);
            syncLoop();
        } catch {
            failed = true;
            setBgReadyAttr(false);
            setFallbackAttr(true);
        }
    }

    function syncBgObserver() {
        bgObserver?.disconnect();
        bgObserver = null;
        if (currentState.options?.artwork !== 'wallpaper') return;
        const bg1 = document.getElementById('bg1');
        if (!bg1 || typeof MutationObserver !== 'function') return;
        bgObserver = new MutationObserver(() => {
            void loadArtwork(true);
        });
        bgObserver.observe(bg1, { attributes: true, attributeFilter: ['style', 'class'] });
    }

    bgCanvas.addEventListener('webglcontextlost', onContextLost);
    bgCanvas.addEventListener('webglcontextrestored', onContextRestored);
    topCanvas.addEventListener('webglcontextlost', onContextLost);
    topCanvas.addEventListener('webglcontextrestored', onContextRestored);
    window.addEventListener('resize', onResize, { passive: true });

    syncBgObserver();
    void loadArtwork(true);

    return {
        update(nextState) {
            if (destroyed) return;
            const prevArtwork = currentState.options?.artwork;
            const prevMaterial = currentState.options?.material;
            const prevWired = currentState.options?.wired;
            const prevRain = currentState.options?.rain;
            currentState = nextState || currentState;
            syncTopCanvasVisibility();

            if (currentState.options?.artwork !== prevArtwork) {
                syncBgObserver();
                void loadArtwork(true);
                return;
            }
            if (!artReady || !progBg) return;
            if (!paused) {
                renderFrame(0, !needsAnimation());
                syncLoop();
            } else if (
                !document.hidden &&
                isReaderMode() &&
                (currentState.options?.material !== prevMaterial ||
                    currentState.options?.wired !== prevWired ||
                    currentState.options?.rain !== prevRain)
            ) {
                // 阅读页打开设置弹窗调节质感/夹丝/雨量时，静默刷新 1 帧背景预览（零持续 rAF 开销）
                renderFrame(0, true);
            }
        },
        setPaused(nextPaused) {
            paused = Boolean(nextPaused);
            syncTopCanvasVisibility();
            if (paused) {
                stopLoop();
            } else if (artReady && progBg) {
                resizeCanvases();
                renderFrame(0, !needsAnimation());
                syncLoop();
            }
        },
        destroy() {
            destroyed = true;
            stopLoop();
            clearTimeout(resizeTimer);
            resizeTimer = 0;
            bgObserver?.disconnect();
            bgObserver = null;

            bgCanvas.removeEventListener('webglcontextlost', onContextLost);
            bgCanvas.removeEventListener('webglcontextrestored', onContextRestored);
            topCanvas.removeEventListener('webglcontextlost', onContextLost);
            topCanvas.removeEventListener('webglcontextrestored', onContextRestored);
            window.removeEventListener('resize', onResize);

            for (const ctxObj of [
                { gl: glBg, prog: progBg, tex: [texGarden, texLeaves, texRelief] },
                { gl: glTop, prog: progTop, tex: [] },
            ]) {
                if (!ctxObj.gl) continue;
                try {
                    for (const t of ctxObj.tex) if (t) ctxObj.gl.deleteTexture(t);
                    if (ctxObj.prog) ctxObj.gl.deleteProgram(ctxObj.prog);
                    ctxObj.gl.getExtension('WEBGL_lose_context')?.loseContext();
                } catch {
                    /* 忽略 */
                }
            }
            glBg = progBg = glTop = progTop = null;
            bgCanvas.remove();
            topCanvas.remove();
            setBgReadyAttr(false);
            setFallbackAttr(false);
        },
    };
}
