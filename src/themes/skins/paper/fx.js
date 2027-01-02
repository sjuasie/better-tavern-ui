/**
 * 纸质主题 · 四层精准对齐的晴日窗边微风场景（纯 CSS 合成变换，零 WebGL / 零 rAF 空转）
 *
 * 图层结构（全部基于同一 1408×734 基准舞台，任意屏幕比例下像素级严丝合缝）：
 *   1. desk-base.webp    — 晴日教室窗景与暖木课桌底图（静态）
 *   2. desk-props.webp   — 桌角铅笔、回形针、吉他拨片与彩签（静态前景）
 *   3. desk-curtain.webp — 右侧两片白纱窗帘（按中缝拆分，分相位轻拂微动）
 *   4. desk-chimes.webp  — 左近右远两枚玻璃云朵风铃（按挂绳顶点拆分，异步轻缓钟摆）
 *
 * 性能与克制原则：
 *   - 仅在阅读页桌面宽屏（> 1000px）且「窗边课桌」模式下激活，书架页与手机端保持清爽无叠层；
 *   - 离开页面、滚动、打开弹窗、关闭「窗边微风」或静态特效档位时立即暂停全部微动，零电量消耗。
 */

const FX_HOST_ID = 'st-paper-fx';

const DESK_BASE_URL = new URL('./assets/desk-base.webp', import.meta.url).href;
const DESK_PROPS_URL = new URL('./assets/desk-props.webp', import.meta.url).href;
const DESK_CURTAIN_URL = new URL('./assets/desk-curtain.webp', import.meta.url).href;
const DESK_CHIMES_URL = new URL('./assets/desk-chimes.webp', import.meta.url).href;

function buildStageHtml() {
    return `
        <div class="st-pp-stage">
            <img class="st-pp-layer st-pp-base" src="${DESK_BASE_URL}" alt="" decoding="async" draggable="false" />
            <div class="st-pp-sunlight"></div>
            <img class="st-pp-layer st-pp-props" src="${DESK_PROPS_URL}" alt="" decoding="async" draggable="false" />
            <img class="st-pp-layer st-pp-curtain st-pp-curtain-l" src="${DESK_CURTAIN_URL}" alt="" decoding="async" draggable="false" />
            <img class="st-pp-layer st-pp-curtain st-pp-curtain-r" src="${DESK_CURTAIN_URL}" alt="" decoding="async" draggable="false" />
            <img class="st-pp-layer st-pp-chime st-pp-chime-l" src="${DESK_CHIMES_URL}" alt="" decoding="async" draggable="false" />
            <img class="st-pp-layer st-pp-chime st-pp-chime-r" src="${DESK_CHIMES_URL}" alt="" decoding="async" draggable="false" />
        </div>
    `;
}

function ensureHostEl() {
    let el = document.getElementById(FX_HOST_ID);
    if (el instanceof HTMLElement) return el;
    el = document.createElement('div');
    el.id = FX_HOST_ID;
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML = buildStageHtml();
    document.body.appendChild(el);
    return el;
}

export function mountPaperFx(_container, initialState = {}) {
    const host = ensureHostEl();
    let curState = initialState || {};
    let isPaused = false;

    const sync = () => {
        const opts = curState.options || {};
        const breezeEnabled = opts.breeze !== false;
        const backdrop = String(opts.backdrop || 'desk');
        const staticOnly = curState.fxLevel === 'static' || Boolean(curState.reducedMotion);
        const isDesk = backdrop === 'desk';

        host.classList.toggle('is-active', isDesk);
        host.classList.toggle('is-no-breeze', !breezeEnabled);
        host.classList.toggle('is-static', staticOnly);
        host.classList.toggle('is-paused', isPaused || staticOnly || !breezeEnabled);
    };

    sync();

    return {
        update(nextState) {
            curState = nextState || {};
            sync();
        },
        setPaused(paused) {
            isPaused = Boolean(paused);
            sync();
        },
        destroy() {
            document.getElementById(FX_HOST_ID)?.remove();
        },
    };
}
