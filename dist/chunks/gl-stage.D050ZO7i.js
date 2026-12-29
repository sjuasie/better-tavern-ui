import{extractCssUrl as e}from"./fast-blur.BjAyr-D7.js";import{w as t}from"../index.js";var n=new URL(new URL(`../relief.png`,import.meta.url).href,``+import.meta.url).href,r=`st-glass-bg`,i=`st-glass-rain-top`,a=`#version 300 es
void main() {
    vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
    gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`,o=`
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
`,s=`#version 300 es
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

${o}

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
}`,ee=`#version 300 es
precision highp float;

uniform vec2 u_res;
uniform float u_pxScale;
uniform float u_rainTime;
uniform float u_amount;
uniform float u_size;
uniform float u_trail;

out vec4 outColor;

${o}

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
}`,te={off:{amount:0,size:1,speed:0,trail:0},drizzle:{amount:.28,size:.85,speed:.7,trail:.62},light:{amount:.48,size:.9,speed:.8,trail:.78},normal:{amount:.7,size:.96,speed:.92,trail:.92},heavy:{amount:1.08,size:1.04,speed:1.08,trail:1.08}},c=new Map;function l(e,{allowCors:t=!1}={}){let n=`${t?`c:`:`l:`}${e}`;return c.has(n)?Promise.resolve(c.get(n)):new Promise((r,i)=>{let a=new Image;if(t)try{let t=new URL(e,window.location.href);t.origin!==window.location.origin&&/^https?:/i.test(t.protocol)&&(a.crossOrigin=`anonymous`)}catch{}a.decoding=`async`,a.onload=()=>{c.set(n,a),r(a)},a.onerror=()=>i(Error(`image load failed: ${e}`)),a.src=e})}function ne(){let t=document.getElementById(`bg1`);if(!t)return``;try{let n=getComputedStyle(t).backgroundImage||t.style.backgroundImage||``;return e(n)}catch{return e(t.style.backgroundImage||``)}}function re(e){let t=String(e||``).split(/[?#]/)[0].toLowerCase();return/\.(?:gif|mp4|webm|mov)$/.test(t)||/^data:image\/gif/i.test(e)}function u(e,t,n){let r=e.createShader(t);if(e.shaderSource(r,n),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS)){let t=e.getShaderInfoLog(r)||`shader compile error`;throw e.deleteShader(r),Error(t)}return r}function ie(e,t,n){let r=u(e,e.VERTEX_SHADER,t),i=u(e,e.FRAGMENT_SHADER,n),a=e.createProgram();if(e.attachShader(a,r),e.attachShader(a,i),e.linkProgram(a),e.deleteShader(r),e.deleteShader(i),!e.getProgramParameter(a,e.LINK_STATUS)){let t=e.getProgramInfoLog(a)||`program link error`;throw e.deleteProgram(a),Error(t)}return a}function d(e,t,n,r,{repeat:i=!1,premultiply:a=!1}={}){let o=i?e.REPEAT:e.CLAMP_TO_EDGE;e.activeTexture(e.TEXTURE0+t),e.bindTexture(e.TEXTURE_2D,n),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,a),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,o),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,o),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.generateMipmap(e.TEXTURE_2D)}function f(e,t,n,r,i,a){let o=e.createTexture();return e.activeTexture(e.TEXTURE0+t),e.bindTexture(e.TEXTURE_2D,o),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array([n,r,i,a])),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),o}function p(e,o){let c=!1,u=!1,p=!1,m=!1,h=0,g=0,_=0,v=0,y=0,b=0,x=o||{options:{},fxLevel:`dynamic`,reducedMotion:!1},S=0,C=``,w=!1,T=!1,E=1.6,ae=0,oe=0,D=null,O=null,k=null,A=null,j=null,M=null,N=null,P=null,F=null,I=null,L=null,R=null,z=!1,B=null;document.getElementById(r)?.remove();let V=document.createElement(`canvas`);V.id=r,V.className=`st-glass-bg`,V.setAttribute(`aria-hidden`,`true`),document.body.appendChild(V),document.getElementById(i)?.remove();let H=document.createElement(`canvas`);H.id=i,H.className=`st-glass-rain-top`,H.setAttribute(`aria-hidden`,`true`),document.body.appendChild(H);function U(e){document.body&&(e?document.body.dataset.glassGlFallback=`1`:`glassGlFallback`in document.body.dataset&&delete document.body.dataset.glassGlFallback)}function W(e){document.body&&(e?document.body.dataset.glassBgReady=`1`:`glassBgReady`in document.body.dataset&&delete document.body.dataset.glassBgReady)}function G(){return(window.innerWidth||1280)<=768}function K(){return typeof x?.inReader==`boolean`?x.inReader:!(!document.body||document.body.classList.contains(`st-shelf-open`)||document.body.dataset.rdSkin!==`glass`)}function se(){return K()?G()?18:22:G()?24:30}function ce(){return te[x.options?.rain||`drizzle`]||te.drizzle}function q(){let e=ce(),t=w&&!m&&!p&&e.amount>.001&&!K();H.classList.toggle(`is-active`,t),!t&&z&&I&&(I.clearColor(0,0,0,0),I.clear(I.COLOR_BUFFER_BIT),z=!1)}function le(){if(!(A=V.getContext(`webgl2`,{antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:`default`,preserveDrawingBuffer:!1})))throw Error(`WebGL2 unavailable`);j=ie(A,a,s),A.useProgram(j),M={};for(let e of[`res`,`pxScale`,`garden`,`leaves`,`relief`,`dualLayer`,`artAspect`,`frosted`,`wired`,`sceneTime`,`rainTime`,`amount`,`size`,`trail`,`highlightRoll`,`topShade`])M[e]=A.getUniformLocation(j,`u_${e}`);N=f(A,0,20,32,24,255),P=f(A,1,0,0,0,0),F=f(A,2,128,128,255,255),A.uniform1i(M.garden,0),A.uniform1i(M.leaves,1),A.uniform1i(M.relief,2)}function ue(){if(I=H.getContext(`webgl2`,{antialias:!1,alpha:!0,premultipliedAlpha:!0,depth:!1,stencil:!1,powerPreference:`default`,preserveDrawingBuffer:!1})){L=ie(I,a,ee),I.useProgram(L),R={};for(let e of[`res`,`pxScale`,`rainTime`,`amount`,`size`,`trail`])R[e]=I.getUniformLocation(L,`u_${e}`)}}function de(){A&&j&&(D&&d(A,2,F,D,{repeat:!0,premultiply:!1}),O&&d(A,0,N,O,{repeat:!1,premultiply:!0}),T&&k&&d(A,1,P,k,{repeat:!1,premultiply:!0}))}function J(){let e=Math.max(1,V.clientWidth||window.innerWidth||1280),t=Math.max(1,V.clientHeight||window.innerHeight||720),n=G(),r=Math.min(window.devicePixelRatio||1,n?1.5:2),i=Math.min(r,(n?1600:2560)/Math.max(e,t)),a=Math.max(2,Math.round(e*i)),o=Math.max(2,Math.round(t*i)),s=o/t;A&&j&&M&&(V.width!==a&&(V.width=a),V.height!==o&&(V.height=o),A.useProgram(j),A.viewport(0,0,a,o),A.uniform2f(M.res,a,o),A.uniform1f(M.pxScale,s)),I&&L&&R&&(H.width!==a&&(H.width=a),H.height!==o&&(H.height=o),I.useProgram(L),I.viewport(0,0,a,o),I.uniform2f(R.res,a,o),I.uniform1f(R.pxScale,s))}async function et(e=!1){let r=x.options?.artwork||`wutong-rain`,i=t(r),a=i.type===`wallpaper`?ne():``,o=i.type===`wallpaper`?`wp:${a}`:i.id;if(!e&&o===C&&w)return;let s=++S;try{if(D||(D=await l(n)),c||s!==S)return;if(i.type===`wallpaper`){if(!a||re(a)){w=!1,C=``,V.classList.remove(`is-ready`),W(!1),q(),U(!0),X();return}let e=await l(a,{allowCors:!0});if(c||s!==S)return;let t=document.createElement(`canvas`);t.width=2,t.height=2;let n=t.getContext(`2d`,{willReadFrequently:!0});n.drawImage(e,0,0,2,2),n.getImageData(0,0,1,1),O=e,k=null,T=!1,E=(e.naturalWidth||1280)/Math.max(1,e.naturalHeight||720)}else if(i.type===`dual-layer`&&i.farUrl&&i.nearUrl){let[e,t]=await Promise.all([l(i.farUrl),l(i.nearUrl)]);if(c||s!==S)return;O=e,k=t,T=!0,E=(e.naturalWidth||1280)/Math.max(1,e.naturalHeight||720)}else{let e=i.srcUrl||(i.src?new URL(i.src,import.meta.url).href:``);if(!e)throw Error(`Missing artwork srcUrl for ${i.id}`);let t=await l(e);if(c||s!==S)return;O=t,k=null,T=!1,E=(t.naturalWidth||1280)/Math.max(1,t.naturalHeight||800)}ae=Number(i.highlightRoll)||0,oe=Number(i.topShade)||0,U(!1),C=o,w=!0,!m&&!p&&(j||le(),L||ue(),de(),J(),V.classList.add(`is-ready`),W(!0),q(),u?!document.hidden&&K()&&Y(0,!0):(Y(0,!0),Z()))}catch(e){if(c||s!==S)return;i.type===`wallpaper`?(w=!1,C=``,V.classList.remove(`is-ready`),W(!1),q(),U(!0),X()):(m=!0,V.classList.remove(`is-ready`),W(!1),q(),U(!0),X(),console.warn(`[BetterTavern UI] WebGL2 玻璃渲染初始化失败:`,e))}}function Y(e,t=!1){if(c||p||m||!w)return;let n=x.options||{},r=+(n.material===`frosted`),i=+(n.wired===!0),a=ce(),o=K();t?y===0&&(y=14.2,v=6):(v=(v+e)%3600,y=(y+e*a.speed)%3600),A&&j&&M&&(A.useProgram(j),A.uniform1i(M.dualLayer,+!!T),A.uniform1f(M.artAspect,E),A.uniform1f(M.frosted,r),A.uniform1f(M.wired,i),A.uniform1f(M.sceneTime,v),A.uniform1f(M.rainTime,y),A.uniform1f(M.amount,a.amount),A.uniform1f(M.size,a.size),A.uniform1f(M.trail,a.trail),A.uniform1f(M.highlightRoll,ae),A.uniform1f(M.topShade,oe),A.drawArrays(A.TRIANGLES,0,3)),I&&L&&R&&(!o&&a.amount>.001?(I.useProgram(L),I.uniform1f(R.rainTime,y),I.uniform1f(R.amount,a.amount),I.uniform1f(R.size,a.size),I.uniform1f(R.trail,a.trail),I.drawArrays(I.TRIANGLES,0,3),z=!0):z&&(I.clearColor(0,0,0,0),I.clear(I.COLOR_BUFFER_BIT),z=!1))}function X(){h&&(cancelAnimationFrame(h),h=0)}function tt(){return x.fxLevel===`static`||x.reducedMotion?!1:ce().amount>.001||T}function nt(e){if(h=requestAnimationFrame(nt),e+.2<_)return;let t=1e3/se();_+=(1+Math.floor((e+.2-_)/t))*t;let n=Math.max(.004,Math.min(.15,(e-g)/1e3));g=e,Y(n,!1)}function Z(){if(c||u||p||m||!w||!j)X();else if(!tt())X(),Y(0,!0);else if(!h){let e=se();g=performance.now(),_=g+1e3/e,h=requestAnimationFrame(nt)}}function rt(){clearTimeout(b),b=window.setTimeout(()=>{b=0,!c&&j&&(J(),Y(0,!0))},140)}function Q(e){e.preventDefault(),p=!0,j=null,L=null,X(),V.classList.remove(`is-ready`),W(!1),q(),U(!0)}function $(){p=!1,m=!1,U(!1);try{le(),ue(),de(),J(),V.classList.add(`is-ready`),W(!0),q(),Y(0,!0),Z()}catch{m=!0,W(!1),U(!0)}}function it(){if(B?.disconnect(),B=null,x.options?.artwork!==`wallpaper`)return;let e=document.getElementById(`bg1`);e&&typeof MutationObserver==`function`&&(B=new MutationObserver(()=>{et(!0)}),B.observe(e,{attributes:!0,attributeFilter:[`style`,`class`]}))}return V.addEventListener(`webglcontextlost`,Q),V.addEventListener(`webglcontextrestored`,$),H.addEventListener(`webglcontextlost`,Q),H.addEventListener(`webglcontextrestored`,$),window.addEventListener(`resize`,rt,{passive:!0}),it(),et(!0),{update(e){if(c)return;let t=x.options?.artwork,n=x.options?.material,r=x.options?.wired,i=x.options?.rain;x=e||x,q(),x.options?.artwork===t?w&&j&&(u?!document.hidden&&K()&&(x.options?.material!==n||x.options?.wired!==r||x.options?.rain!==i)&&Y(0,!0):(Y(0,!tt()),Z())):(it(),et(!0))},setPaused(e){u=!!e,q(),u?X():w&&j&&(J(),Y(0,!tt()),Z())},destroy(){c=!0,X(),clearTimeout(b),b=0,B?.disconnect(),B=null,V.removeEventListener(`webglcontextlost`,Q),V.removeEventListener(`webglcontextrestored`,$),H.removeEventListener(`webglcontextlost`,Q),H.removeEventListener(`webglcontextrestored`,$),window.removeEventListener(`resize`,rt);for(let e of[{gl:A,prog:j,tex:[N,P,F]},{gl:I,prog:L,tex:[]}])if(e.gl)try{for(let t of e.tex)t&&e.gl.deleteTexture(t);e.prog&&e.gl.deleteProgram(e.prog),e.gl.getExtension(`WEBGL_lose_context`)?.loseContext()}catch{}A=j=I=L=null,V.remove(),H.remove(),W(!1),U(!1)}}}export{p as mountGlassStage};