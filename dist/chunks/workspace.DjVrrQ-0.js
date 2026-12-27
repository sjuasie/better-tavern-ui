import{A as e,B as t,Ct as n,D as r,E as i,F as a,G as o,H as s,I as c,J as l,Jt as u,K as d,Kt as f,L as p,M as m,N as h,O as g,P as _,Q as v,Qt as y,R as b,S as x,St as ee,T as S,Tt as te,U as C,V as w,W as ne,Wt as T,X as re,Xt as E,Y as D,Z as O,Zt as k,_t as ie,b as ae,bt as oe,ct as se,dt as ce,ft as A,gt as le,ht as j,j as M,lt as N,mt as P,n as F,pt as ue,q as de,r as et,st as tt,t as nt,tn as rt,ut as it,vt as at,wt as ot,x as st,xt as ct,y as lt,yt as ut,z as dt}from"../index.js";var en=[`better-tavern-ui:`,`st-modern-ui:`],tn=`st-settings-confirm-modal`,nn=new Set;function rn(e,t=[]){if(!Array.isArray(e))return t;for(let n of e)n&&typeof n==`object`&&(n.type===`group`&&Array.isArray(n.items)?rn(n.items,t):n.key&&t.push(n));return t}function an(e){let t=String(e??``);return en.some(e=>t.startsWith(e))}function on(e){let t=Math.max(0,Number(e)||0);if(t<1024)return`${Math.round(t)} B`;if(t<1048576){let e=t/1024;return`${e>=100?e.toFixed(0):e>=10?e.toFixed(1):e.toFixed(2)} KB`}let n=t/1048576;return`${n>=10?n.toFixed(1):n.toFixed(2)} MB`}function sn(e=globalThis.localStorage){if(!e)return{bytes:0,count:0,keys:[]};try{let t=[],n=0;for(let r=0;r<e.length;r+=1){let i=e.key(r);if(!i||!an(i))continue;let a=e.getItem(i)??``;n+=(i.length+a.length)*2,t.push(i)}return{bytes:n,count:t.length,keys:t}}catch{return{bytes:0,count:0,keys:[]}}}function cn({storage:e=globalThis.localStorage,clearMemory:t=!0,onAfterClear:n}={}){let r=sn(e);if(e)for(let t of r.keys)try{e.removeItem(t)}catch{}if(t){try{v()}catch{}try{globalThis.dispatchEvent?.(new CustomEvent(`btu:local-cache-cleared`))}catch{}}try{n?.()}catch{}let i=sn(e);return{clearedBytes:r.bytes,clearedCount:r.count,remainingBytes:i.bytes,remainingCount:i.count}}var I=null,ln=!1,un=null;function dn(){return I&&document.body?.contains(I)||(I=document.createElement(`div`),I.id=tn,I.className=`st-shell-root`,I.setAttribute(`aria-hidden`,`true`),I.addEventListener(`click`,e=>{if(e.target===I){tr();return}let t=typeof e.target?.closest==`function`?e.target.closest(`[data-sc-act]`):null;if(!t)return;let n=t.dataset.scAct;if(n===`cancel`)tr();else if(n===`confirm`){let e=un;tr(),e?.()}}),document.body.appendChild(I)),I}function er({title:e,lead:t,items:n=[],safeNote:r=``,confirmLabel:i=`确认`,onConfirm:a}={}){let o=dn();un=typeof a==`function`?a:null,ln=!0;let s=n.length?`<ul class="st-sc-list">${n.map(e=>`<li>${T(e)}</li>`).join(``)}</ul>`:``,c=r?`<p class="st-sc-safe"><i class="fa-solid fa-shield-halved" aria-hidden="true"></i><span>${T(r)}</span></p>`:``;o.innerHTML=`
        <div class="st-sc-card" role="dialog" aria-modal="true" aria-label="${T(e||`确认操作`)}">
            <header class="st-sc-head">
                <div class="st-sc-title-wrap">
                    <span class="st-sc-ico"><i class="fa-solid fa-triangle-exclamation" aria-hidden="true"></i></span>
                    <h3>${T(e||`确认操作`)}</h3>
                </div>
                <button type="button" class="st-icon-btn" data-sc-act="cancel" title="关闭">
                    <i class="fa-solid fa-xmark" aria-hidden="true"></i>
                </button>
            </header>
            <div class="st-sc-body">
                ${t?`<p class="st-sc-lead">${T(t)}</p>`:``}
                ${s?`<div class="st-sc-warn-box">${s}</div>`:``}
                ${c}
            </div>
            <footer class="st-sc-foot">
                <button type="button" class="st-btn st-btn-ghost" data-sc-act="cancel">取消</button>
                <button type="button" class="st-btn st-btn-danger" data-sc-act="confirm">${T(i)}</button>
            </footer>
        </div>`,o.classList.add(`is-open`),o.setAttribute(`aria-hidden`,`false`),o.querySelector(`[data-sc-act="cancel"]`)?.focus?.({preventScroll:!0})}function tr(){un=null,ln=!1,I&&(I.classList.remove(`is-open`),I.setAttribute(`aria-hidden`,`true`))}function nr(){return ln?(tr(),!0):!1}function rr(e,t){if(typeof e?.getPreview==`function`){let n=e.getPreview(t);if(n&&typeof n==`object`)return n}return e?.preview||{bg:`#232630`,card:`#2e3240`,accent:`#4e94ff`,style:`flat`}}function ir(e,t,n){return e.map(e=>{let r=rr(e,x(e,n?.[e.id])),i=!!e.locked,a=!i&&e.id===t,o=r.style||`flat`,s=!i&&typeof e.badge==`string`?e.badge.trim():``,c=i?` title="${T(e.lockedReason||`该主题尚未完成，敬请期待`)}" aria-disabled="true"`:``;return`
                <button type="button" class="st-skin-card${a?` is-active`:``}${i?` is-locked`:``}" data-skin="${T(e.id)}" aria-pressed="${a?`true`:`false`}"${c}>
                    <span class="st-skin-preview is-${T(o)}" style="--pv-bg:${T(r.bg||`#232630`)};--pv-card:${T(r.card||`#ffffff`)};--pv-accent:${T(r.accent||`#4e94ff`)}" aria-hidden="true">
                        <span class="st-skin-pv-bar"></span>
                        <span class="st-skin-pv-body">
                            <span class="st-skin-pv-tile"></span>
                            <span class="st-skin-pv-tile"></span>
                        </span>
                    </span>
                    <span class="st-skin-card-meta">
                        <span class="st-skin-card-name">${T(e.label)}</span>
                        ${s?`<span class="st-skin-card-badges"><span class="st-skin-pill">${T(s)}</span></span>`:``}
                        ${i?`<i class="fa-solid fa-lock st-skin-card-lock" aria-hidden="true"></i>`:`<i class="fa-solid fa-check st-skin-card-chk" aria-hidden="true"></i>`}
                    </span>
                </button>`}).join(``)}function ar(e,t){if(!e)return``;let n=[],r=e.controls?.some(e=>e.key===`variant`);if(Array.isArray(e.variants)&&e.variants.length>1&&!r){let r=t.variant||e.variants[0]?.id;n.push(`
            <div class="st-set-row st-skin-ctrl-stack">
                <div class="st-set-row-info">
                    <span class="st-set-row-t">款式配色</span>
                    <span class="st-set-row-s">切换此主题家族的不同配色与细节风格</span>
                </div>
                <div class="st-skin-swatches">
                    ${e.variants.map(e=>{let t=r===e.id,n=e.swatch||e.preview?.bg||`#78b4ff`,i=e.preview?.accent||n;return`
                                <button type="button" class="st-skin-swatch${t?` is-active`:``}"
                                    data-skin-variant-opt="${T(e.id)}"
                                    aria-pressed="${t?`true`:`false`}">
                                    <span class="st-skin-swatch-dot" style="--sw-bg:${T(n)};--sw-ring:${T(i)}" aria-hidden="true"></span>
                                    <span class="st-skin-swatch-name">${T(e.label)}</span>
                                </button>`}).join(``)}
                </div>
            </div>`)}let i=e.controls?.some(e=>e.key===`fx`);if(Array.isArray(e.fxPresets)&&e.fxPresets.length>0&&!i){let r=t.fx??e.defaultFx??`none`;n.push(`
            <div class="st-set-row">
                <div class="st-set-row-info">
                    <span class="st-set-row-t">氛围特效</span>
                    <span class="st-set-row-s">叠加于书架底层的轻量化氛围视觉特效</span>
                </div>
                <div class="st-seg">
                    ${e.fxPresets.map(e=>`<button type="button" data-skin-fx-opt="${T(e.id)}"${r===e.id?` class="is-active"`:``}>${T(e.label)}</button>`).join(``)}
                </div>
            </div>`)}return n.join(``)}function or(e,t,n=``){if(e.type===`group`){let r=Array.isArray(e.items)?e.items:[];if(!r.length)return``;let i=`${n}:${e.key||e.label||`adv`}`,a=nn.has(i);return`
            <details class="st-skin-adv-group" data-skin-group-id="${T(i)}"${a?` open`:``}>
                <summary class="st-skin-adv-sum">
                    <span class="st-skin-adv-sum-text">
                        <span class="st-set-row-t">${T(e.label||`更多微调`)}</span>
                        ${e.desc?`<span class="st-set-row-s">${T(e.desc)}</span>`:``}
                    </span>
                    <i class="fa-solid fa-chevron-down st-skin-adv-caret" aria-hidden="true"></i>
                </summary>
                <div class="st-skin-adv-body st-set-group-list">
                    ${r.map(e=>or(e,t,n)).join(``)}
                </div>
            </details>`}let r=t[e.key];if(e.type===`swatches`){let t=Array.isArray(e.items)?e.items:[];return`
            <div class="st-set-row st-skin-ctrl-stack">
                <div class="st-set-row-info">
                    <span class="st-set-row-t">${T(e.label)}</span>
                    ${e.desc?`<span class="st-set-row-s">${T(e.desc)}</span>`:``}
                </div>
                <div class="st-skin-swatches" data-skin-ctrl-swatches="${T(e.key)}">
                    ${t.map(t=>{let n=r===t.id,i=t.swatch||t.color||`#78b4ff`,a=t.accent||t.color||i;return`
                                <button type="button" class="st-skin-swatch${n?` is-active`:``}"
                                    data-skin-swatch-key="${T(e.key)}"
                                    data-skin-swatch-id="${T(t.id)}"
                                    aria-pressed="${n?`true`:`false`}"
                                    title="${T(t.title||t.label)}">
                                    <span class="st-skin-swatch-dot" style="--sw-bg:${T(i)};--sw-ring:${T(a)}" aria-hidden="true"></span>
                                    <span class="st-skin-swatch-name">${T(t.label)}</span>
                                </button>`}).join(``)}
                </div>
            </div>`}if(e.type===`color`){let t=String(r||`#78b4ff`);return`
            <div class="st-set-row">
                <div class="st-set-row-info">
                    <span class="st-set-row-t">${T(e.label)}</span>
                    ${e.desc?`<span class="st-set-row-s">${T(e.desc)}</span>`:``}
                </div>
                <label class="st-skin-color-wrap">
                    <input type="color" class="st-skin-color-input" data-skin-color-key="${T(e.key)}" value="${T(t)}">
                    <span class="st-skin-color-hex" data-skin-color-hex="${T(e.key)}">${T(t.toUpperCase())}</span>
                </label>
            </div>`}if(e.type===`segment`){let t=Array.isArray(e.options)?e.options:[];return`
            <div class="st-set-row">
                <div class="st-set-row-info">
                    <span class="st-set-row-t">${T(e.label)}</span>
                    ${e.desc?`<span class="st-set-row-s">${T(e.desc)}</span>`:``}
                </div>
                <div class="st-seg">
                    ${t.map(t=>`<button type="button" data-skin-seg-key="${T(e.key)}" data-skin-seg-val="${T(t.value)}"${r===t.value?` class="is-active"`:``}>${T(t.label)}</button>`).join(``)}
                </div>
            </div>`}if(e.type===`range`){let t=Number(r??e.min??0),n=e.unit||``;return`
            <div class="st-set-row">
                <div class="st-set-row-info">
                    <span class="st-set-row-t">${T(e.label)}</span>
                    ${e.desc?`<span class="st-set-row-s">${T(e.desc)}</span>`:``}
                </div>
                <div class="st-set-range-wrap">
                    <input type="range" class="st-skin-range-input" data-skin-range-key="${T(e.key)}" data-skin-range-unit="${T(n)}" min="${e.min??0}" max="${e.max??100}" step="${e.step??1}" value="${t}">
                    <span class="st-set-range-val" data-skin-range-val="${T(e.key)}">${t}${T(n)}</span>
                </div>
            </div>`}return e.type===`toggle`?`
            <label class="st-set-row st-set-check-row">
                <div class="st-set-row-info">
                    <span class="st-set-row-t">${T(e.label)}</span>
                    ${e.desc?`<span class="st-set-row-s">${T(e.desc)}</span>`:``}
                </div>
                <input type="checkbox" class="st-skin-toggle-input" data-skin-toggle-key="${T(e.key)}"${r?` checked`:``}>
            </label>`:``}function sr(e,t){if(!e||!t||typeof t!=`object`)return!1;let n=e.defaultOptions||{};for(let[e,r]of Object.entries(t))if(Object.hasOwn(n,e)&&r!==n[e])return!0;return!1}var cr=[`mobReadLayoutMode`,`mobReadSinglePos`,`mobReadAutoHide`,`mobReadScrollUpReveal`,`mobReadIdleHideSec`,`readBlankTapMode`,`readExitTwoStep`,`mobReadTabSide`,`mobReadTabOffset`,`mobReadNavDir`,`mobReadNavV`,`mobReadNavH`,`mobReadSetDir`,`mobReadSetV`,`mobReadSetH`,`mobReadDoubleTap`],lr=[`pcReadLayoutMode`,`pcReadSinglePos`,`pcReadAutoHide`,`pcReadScrollUpReveal`,`pcReadIdleHideSec`,`readBlankTapMode`,`readExitTwoStep`,`pcReadNavDir`,`pcReadNavV`,`pcReadNavH`,`pcReadSetDir`,`pcReadSetV`,`pcReadSetH`];function ur(e,t){let n=e===`pc`?t.pcReadAutoHide!==!1:t.mobReadAutoHide!==!1,r=e===`pc`?t.pcReadScrollUpReveal!==!1:t.mobReadScrollUpReveal!==!1,i=e===`pc`?t.pcReadIdleHideSec:t.mobReadIdleHideSec,a=Number.isFinite(Number(i))?Math.round(Number(i)):5,o=t.readBlankTapMode||`single`;return`
        <div class="st-set-group-list st-rl-single-opts">
            <label class="st-set-row st-set-check-row">
                <div class="st-set-row-info">
                    <span class="st-set-row-t">下滑阅读时自动隐藏</span>
                    <span class="st-set-row-s">向下滑动正文时自动隐藏顶栏，并在右下角保留跳转按钮</span>
                </div>
                <input type="checkbox" class="st-set-rl-autohide" data-rl-single-dev="${e}"${n?` checked`:``}>
            </label>

            <label class="st-set-row st-set-check-row">
                <div class="st-set-row-info">
                    <span class="st-set-row-t">向上滚动时自动展开</span>
                    <span class="st-set-row-s">隐藏状态下向上滑动正文时自动展开顶栏与跳转按钮</span>
                </div>
                <input type="checkbox" class="st-set-rl-scrollup" data-rl-single-dev="${e}"${r?` checked`:``}>
            </label>

            <div class="st-set-row">
                <div class="st-set-row-info">
                    <span class="st-set-row-t">无操作自动隐藏</span>
                    <span class="st-set-row-s">页面静止无操作达到设定时长后自动隐藏顶栏与跳转按钮</span>
                </div>
                <div class="st-seg">
                    ${[[0,`关闭`],[3,`3秒`],[5,`5秒`],[10,`10秒`],[15,`15秒`]].map(([t,n])=>`<button type="button" data-rl-idle-dev="${e}" data-rl-idle-sec="${t}"${a===t?` class="is-active"`:``}>${n}</button>`).join(``)}
                </div>
            </div>

            <div class="st-set-row">
                <div class="st-set-row-info">
                    <span class="st-set-row-t">点击聊天空白处显隐</span>
                    <span class="st-set-row-s">轻点阅读区空白处快速切换顶栏与跳转按钮展开与隐藏</span>
                </div>
                <div class="st-seg">
                    <button type="button" data-rl-blank-tap="single"${o===`single`?` class="is-active"`:``}>单击</button>
                    <button type="button" data-rl-blank-tap="double"${o===`double`?` class="is-active"`:``}>双击</button>
                    <button type="button" data-rl-blank-tap="off"${o===`off`?` class="is-active"`:``}>关闭</button>
                </div>
            </div>
        </div>`}function dr(e){let t=n(e.readSetOrder),r=e.readSetFoldEnabled!==!1,i=new Set(ee(e.readSetFolded)),a=e.showWorkspaceFavorites!==!1;return t.map((e,n)=>{let o=oe.get(e);if(!o)return``;let s=i.has(e),c=e===`favorites`&&!a;return`
                <div class="st-rl-order-item${s&&r?` is-folded`:``}${c?` is-muted`:``}" data-order-id="${T(e)}">
                    <span class="st-rl-order-drag" title="拖动调整顺序" aria-hidden="true">
                        <i class="fa-solid fa-grip-vertical"></i>
                    </span>
                    <i class="${T(o.icon)} st-rl-order-ico" aria-hidden="true"></i>
                    <span class="st-rl-order-name">${T(o.label)}</span>
                    ${c?`<span class="st-rl-order-tag">已关闭</span>`:``}
                    <div class="st-rl-order-acts">
                        <button type="button" class="st-rl-move-btn" data-order-move="up" data-order-id="${T(e)}" title="上移" aria-label="上移"${n===0?` disabled`:``}>
                            <i class="fa-solid fa-chevron-up" aria-hidden="true"></i>
                        </button>
                        <button type="button" class="st-rl-move-btn" data-order-move="down" data-order-id="${T(e)}" title="下移" aria-label="下移"${n===t.length-1?` disabled`:``}>
                            <i class="fa-solid fa-chevron-down" aria-hidden="true"></i>
                        </button>
                        ${r?`<button type="button" class="st-rl-fold-btn${s?` is-folded`:``}" data-order-fold="${T(e)}" title="${s?`点击放到主栏显示`:`点击收纳到更多弹层`}">
                                       ${s?`收进更多`:`主栏显示`}
                                   </button>`:``}
                    </div>
                </div>`}).join(``)}var ei={left:`左侧`,right:`右侧`,top:`顶部`,bottom:`底部`};function L(e,t){return`${(e/t*100).toFixed(2)}%`}function ti(e,t,n){let r=n.dir===`horizontal`?[[`top`,`顶部`],[`bottom`,`底部`]]:[[`top`,`偏上`],[`middle`,`居中`],[`bottom`,`靠下`]],i=n.dir===`horizontal`?[[`left`,`靠左`],[`center`,`居中`],[`right`,`靠右`]]:[[`left`,`左侧`],[`right`,`右侧`]];return`
        <div class="st-phone-ctrl-row">
            <span class="st-phone-ctrl-label">排列方向</span>
            <div class="st-seg">
                <button type="button" data-rl-dev="${e}" data-rl-bar="${t}" data-rl-dir="vertical"${n.dir===`vertical`?` class="is-active"`:``}>纵向</button>
                <button type="button" data-rl-dev="${e}" data-rl-bar="${t}" data-rl-dir="horizontal"${n.dir===`horizontal`?` class="is-active"`:``}>横向</button>
            </div>
        </div>
        <div class="st-phone-ctrl-row">
            <span class="st-phone-ctrl-label">上下位置</span>
            <div class="st-seg">
                ${r.map(([r,i])=>`<button type="button" data-rl-dev="${e}" data-rl-bar="${t}" data-rl-v="${r}"${n.v===r?` class="is-active"`:``}>${i}</button>`).join(``)}
            </div>
        </div>
        <div class="st-phone-ctrl-row">
            <span class="st-phone-ctrl-label">左右位置</span>
            <div class="st-seg">
                ${i.map(([r,i])=>`<button type="button" data-rl-dev="${e}" data-rl-bar="${t}" data-rl-h="${r}"${n.hAlign===r?` class="is-active"`:``}>${i}</button>`).join(``)}
            </div>
        </div>`}function ni(e){let t=e.mobReadTabSide||`right`,n=Math.min(100,Math.max(0,Math.round(Number(e.mobReadTabOffset??50)))),r=t===`top`||t===`bottom`?[[6,`靠左`],[50,`居中`],[94,`靠右`]]:[[4,`靠上`],[50,`居中`],[92,`靠下`]];return`
        <div class="st-phone-ctrl-row">
            <span class="st-phone-ctrl-label">停靠边</span>
            <div class="st-seg">
                ${[[`left`,`左侧`],[`right`,`右侧`],[`top`,`顶部`],[`bottom`,`底部`]].map(([e,n])=>`<button type="button" data-mob-tab-side="${e}"${t===e?` class="is-active"`:``}>${n}</button>`).join(``)}
            </div>
        </div>
        <div class="st-phone-ctrl-row">
            <span class="st-phone-ctrl-label">沿边位置</span>
            <div class="st-phone-offset-box">
                <input type="range" class="st-mob-tab-offset" min="0" max="100" step="1" value="${n}">
                <span class="st-set-range-val st-mob-tab-offset-val">${n}%</span>
            </div>
        </div>
        <div class="st-phone-ctrl-row">
            <span class="st-phone-ctrl-label">快捷位置</span>
            <div class="st-phone-presets">
                ${r.map(([e,t])=>`<button type="button" class="st-phone-preset-btn${Math.abs(n-e)<=2?` is-active`:``}" data-mob-tab-preset="${e}">${t}</button>`).join(``)}
            </div>
        </div>`}function ri(e,t){if(!e)return;let r=t?`mob`:`pc`,i=`expanded`,a=document.querySelectorAll(`#top-settings-holder > .drawer`).length,o=Math.max(8,a>0?a+1:10),s=L(at.sheldLeft,at.width),c=L(at.sheldRight-at.sheldLeft,at.width);e.innerHTML=`
        <header class="st-set-card-head">
            <div class="st-phone-card-head-row">
                <div class="st-set-card-title-row">
                    <i class="fa-solid fa-sliders" aria-hidden="true"></i>
                    <h3 class="st-set-card-h">阅读与交互</h3>
                </div>
                <button type="button" class="st-btn st-btn-ghost st-phone-reset-btn">
                    <i class="fa-solid fa-rotate-left" aria-hidden="true"></i> 恢复默认
                </button>
            </div>
            <p class="st-set-card-desc">分别调整电脑端与手机/窄屏阅读页的导航栏、设置栏位置与排布</p>
        </header>

        <div class="st-rl-dev-bar">
            <div class="st-seg st-rl-dev-tabs" role="tablist" aria-label="选择设备端">
                <button type="button" role="tab" data-rl-tab="pc">
                    <i class="fa-solid fa-desktop" aria-hidden="true"></i>
                    <span>电脑端</span>
                    ${t?``:`<span class="st-set-badge-now">当前</span>`}
                </button>
                <button type="button" role="tab" data-rl-tab="mob">
                    <i class="fa-solid fa-mobile-screen-button" aria-hidden="true"></i>
                    <span>手机 / 窄屏端</span>
                    ${t?`<span class="st-set-badge-now">当前</span>`:``}
                </button>
            </div>
            <span class="st-rl-dev-hint"></span>
        </div>

        <div class="st-rl-pane st-rl-pane-pc">
            <div class="st-set-group-list st-rl-mode-bar">
                <div class="st-set-row">
                    <div class="st-set-row-info">
                        <span class="st-set-row-t">布局方式</span>
                        <span class="st-set-row-s">上下阅读栏将返回、头像详情与设置项置顶，消息顶/底小按钮置于输入框上方；侧边双栏保持经典磁吸</span>
                    </div>
                    <div class="st-seg">
                        <button type="button" data-rl-mode-dev="pc" data-rl-mode="single">上下阅读栏</button>
                        <button type="button" data-rl-mode-dev="pc" data-rl-mode="dual">侧边双栏</button>
                    </div>
                </div>
            </div>

            <div class="st-rl-pc-single-wrap"></div>

            <div class="st-pc-editor">
                <div class="st-pc-sim-col">
                    <div class="st-pc-frame" aria-label="电脑端阅读页布局预览">
                        <div class="st-pc-topbar" aria-hidden="true">
                            <span class="st-pc-dot"></span>
                            <span class="st-pc-dot"></span>
                            <span class="st-pc-dot"></span>
                            <span class="st-pc-bar-title">电脑端预览</span>
                        </div>
                        <div class="st-pc-screen">
                            <div class="st-pc-sheld" style="left:${s};width:${c}" aria-hidden="true">
                                <div class="st-phone-chat is-desktop">
                                    <div class="st-phone-bubble is-user">
                                        <span class="st-phone-line"></span>
                                        <span class="st-phone-line is-short"></span>
                                    </div>
                                    <div class="st-phone-bubble is-char">
                                        <span class="st-phone-line"></span>
                                        <span class="st-phone-line"></span>
                                        <span class="st-phone-line is-short"></span>
                                    </div>
                                    <div class="st-phone-bubble is-char">
                                        <span class="st-phone-line"></span>
                                        <span class="st-phone-line is-short"></span>
                                    </div>
                                </div>
                                <div class="st-phone-input is-desktop">
                                    <span class="st-phone-input-field">输入框区域</span>
                                    <span class="st-phone-input-btn"><i class="fa-solid fa-paper-plane"></i></span>
                                </div>
                            </div>
                            <div class="st-phone-nav st-pc-nav" title="导航栏">
                                <span class="st-phone-nav-chip"><i class="fa-solid fa-chevron-left"></i></span>
                                <span class="st-phone-nav-chip"><i class="fa-regular fa-id-card"></i></span>
                                <span class="st-phone-nav-chip"><i class="fa-solid fa-chevron-up"></i></span>
                                <span class="st-phone-nav-chip"><i class="fa-solid fa-chevron-down"></i></span>
                            </div>
                            <div class="st-phone-set st-pc-set" title="设置栏"></div>
                        </div>
                    </div>
                    <div class="st-phone-legend">
                        <span class="st-phone-legend-item"><span class="st-phone-legend-swatch is-nav"></span>导航栏</span>
                        <span class="st-phone-legend-item"><span class="st-phone-legend-swatch"></span>设置栏</span>
                        <span class="st-phone-legend-item"><span class="st-phone-legend-swatch is-sheld"></span>聊天区域</span>
                    </div>
                    <div class="st-phone-sim-status st-pc-sim-status"></div>
                </div>

                <div class="st-phone-ctrl-col">
                    <div class="st-phone-sec" data-sec="pc-nav">
                        <div class="st-phone-sec-head">
                            <span class="st-phone-sec-title">导航栏（返回 / 详情 / 跳转）</span>
                        </div>
                        <div class="st-phone-sec-body st-pc-nav-body"></div>
                    </div>
                    <div class="st-phone-sec" data-sec="pc-set">
                        <div class="st-phone-sec-head">
                            <span class="st-phone-sec-title">设置栏（预设 / API / 世界书等）</span>
                        </div>
                        <div class="st-phone-sec-body st-pc-set-body"></div>
                    </div>
                </div>
            </div>
        </div>

        <div class="st-rl-pane st-rl-pane-mob">
            <div class="st-set-group-list st-rl-mode-bar">
                <div class="st-set-row">
                    <div class="st-set-row-info">
                        <span class="st-set-row-t">布局方式</span>
                        <span class="st-set-row-s">上下阅读栏支持单击空白与上下滑动显隐；侧边双栏使用经典贴边按钮</span>
                    </div>
                    <div class="st-seg">
                        <button type="button" data-rl-mode-dev="mob" data-rl-mode="single">上下阅读栏</button>
                        <button type="button" data-rl-mode-dev="mob" data-rl-mode="dual">侧边双栏</button>
                    </div>
                </div>
            </div>

            <div class="st-rl-mob-single-wrap"></div>

            <div class="st-rl-mob-dual-wrap">
            <div class="st-set-group-list st-rl-mob-opts">
                <label class="st-set-row st-set-check-row">
                    <div class="st-set-row-info">
                        <span class="st-set-row-t">双击聊天区展开工具栏</span>
                        <span class="st-set-row-s">收起时双击聊天空白处即可快速展开</span>
                    </div>
                    <input type="checkbox" class="st-set-mob-dbltap">
                </label>
            </div>

            <div class="st-phone-editor">
                <div class="st-phone-sim-col">
                    <div class="st-seg st-phone-sim-tabs">
                        <button type="button" data-sim-mode="expanded">展开态</button>
                        <button type="button" data-sim-mode="collapsed">收起态</button>
                    </div>
                    <div class="st-phone-frame" aria-label="手机阅读页布局预览">
                        <div class="st-phone-notch" aria-hidden="true"></div>
                        <div class="st-phone-screen">
                            <div class="st-phone-safe-top" aria-hidden="true"></div>
                            <div class="st-phone-chat" aria-hidden="true">
                                <div class="st-phone-bubble is-user">
                                    <span class="st-phone-line"></span>
                                    <span class="st-phone-line is-short"></span>
                                </div>
                                <div class="st-phone-bubble is-char">
                                    <span class="st-phone-line"></span>
                                    <span class="st-phone-line"></span>
                                    <span class="st-phone-line is-short"></span>
                                </div>
                                <div class="st-phone-bubble is-char">
                                    <span class="st-phone-line"></span>
                                    <span class="st-phone-line is-short"></span>
                                </div>
                            </div>
                            <div class="st-phone-input" aria-hidden="true">
                                <span class="st-phone-input-field">输入框区域</span>
                                <span class="st-phone-input-btn"><i class="fa-solid fa-paper-plane"></i></span>
                            </div>
                            <button type="button" class="st-phone-ear" title="点击预览展开" aria-label="贴边按钮">
                                <i class="fa-solid fa-chevron-right" aria-hidden="true"></i>
                                <span class="st-phone-ear-bar"></span>
                            </button>
                            <div class="st-phone-nav st-mob-nav" title="导航栏">
                                <span class="st-phone-nav-chip"><i class="fa-solid fa-chevron-left"></i></span>
                                <span class="st-phone-nav-chip"><i class="fa-regular fa-id-card"></i></span>
                                <span class="st-phone-nav-chip"><i class="fa-solid fa-chevron-up"></i></span>
                                <span class="st-phone-nav-chip"><i class="fa-solid fa-chevron-down"></i></span>
                                <span class="st-phone-nav-chip is-collapse" title="点击预览收起"><i class="fa-solid fa-angles-left"></i></span>
                            </div>
                            <div class="st-phone-set st-mob-set" title="设置栏"></div>
                        </div>
                    </div>
                    <div class="st-phone-legend">
                        <span class="st-phone-legend-item"><span class="st-phone-legend-swatch is-nav"></span>贴边按钮 / 导航栏</span>
                        <span class="st-phone-legend-item"><span class="st-phone-legend-swatch"></span>设置栏</span>
                    </div>
                    <div class="st-phone-sim-status st-mob-sim-status"></div>
                    <div class="st-phone-sim-tip">可点击预览中的按钮或屏幕测试展开/收起</div>
                </div>

                <div class="st-phone-ctrl-col">
                    <div class="st-phone-sec" data-sec="ear">
                        <div class="st-phone-sec-head">
                            <span class="st-phone-sec-title">贴边按钮（收起时显示）</span>
                        </div>
                        <div class="st-phone-sec-body st-phone-ear-body"></div>
                    </div>
                    <div class="st-phone-sec" data-sec="mob-nav">
                        <div class="st-phone-sec-head">
                            <span class="st-phone-sec-title">导航栏（返回 / 详情 / 跳转）</span>
                        </div>
                        <div class="st-phone-sec-body st-phone-nav-body"></div>
                    </div>
                    <div class="st-phone-sec" data-sec="mob-set">
                        <div class="st-phone-sec-head">
                            <span class="st-phone-sec-title">设置栏（预设 / API / 世界书等）</span>
                        </div>
                        <div class="st-phone-sec-body st-phone-set-body"></div>
                    </div>
                </div>
            </div>
            </div>
        </div>

        <div class="st-rl-order-section">
            <div class="st-rl-order-head">
                <div class="st-rl-order-head-info">
                    <span class="st-set-row-t">设置项排序与折叠</span>
                    <span class="st-set-row-s">同时适用于上下阅读栏与侧边双栏，拖动或点击箭头即可调整顺序</span>
                </div>
                <button type="button" class="st-btn st-btn-ghost st-rl-order-reset">
                    <i class="fa-solid fa-rotate-left" aria-hidden="true"></i> 恢复默认排序
                </button>
            </div>
            <label class="st-set-row st-set-check-row st-rl-fold-toggle-row">
                <div class="st-set-row-info">
                    <span class="st-set-row-t">阅读划词工具栏</span>
                    <span class="st-set-row-s">选中正文片段时显示编辑、高亮、笔记、搜词、引用与复制浮窗</span>
                </div>
                <input type="checkbox" class="st-set-rl-sel-toolbar">
            </label>
            <label class="st-set-row st-set-check-row st-rl-fold-toggle-row">
                <div class="st-set-row-info">
                    <span class="st-set-row-t">折叠低频设置项到「更多」</span>
                    <span class="st-set-row-s">主栏仅保留常用项，其余设置与第三方顶栏入口收纳进「更多」弹层</span>
                </div>
                <input type="checkbox" class="st-set-rl-fold-enabled">
            </label>
            <div class="st-rl-order-list" role="list" aria-label="阅读页设置项顺序"></div>
        </div>`;let l=e.querySelector(`.st-rl-dev-hint`),u=e.querySelector(`.st-rl-pane-pc`),d=e.querySelector(`.st-rl-pane-mob`),f=e.querySelector(`.st-rl-pc-single-wrap`),p=e.querySelector(`.st-pc-editor`),m=e.querySelector(`.st-rl-mob-single-wrap`),h=e.querySelector(`.st-rl-mob-dual-wrap`),g=e.querySelector(`.st-set-rl-sel-toolbar`),_=e.querySelector(`.st-set-rl-fold-enabled`),v=e.querySelector(`.st-rl-order-list`),y=e.querySelector(`.st-pc-nav-body`),b=e.querySelector(`.st-pc-set-body`),x=e.querySelector(`.st-pc-nav`),S=e.querySelector(`.st-pc-set`),C=e.querySelector(`.st-pc-sim-status`),w=e.querySelector(`.st-set-mob-dbltap`),ne=e.querySelector(`.st-phone-ear-body`),re=e.querySelector(`.st-phone-nav-body`),E=e.querySelector(`.st-phone-set-body`),D=e.querySelector(`.st-phone-ear`),O=e.querySelector(`.st-mob-nav`),k=e.querySelector(`.st-mob-set`),ae=e.querySelector(`.st-mob-sim-status`),oe=e.querySelector(`.st-phone-sim-tip`),ce=e.querySelector(`.st-phone-screen`),A=Array.from({length:o},(e,t)=>`<span class="st-phone-set-dot${t===o-1?` is-gear`:``}"></span>`).join(``);S&&(S.innerHTML=A),k&&(k.innerHTML=A);let M=()=>{let t=N();for(let t of e.querySelectorAll(`[data-rl-tab]`)){let e=t.dataset.rlTab===r;t.classList.toggle(`is-active`,e),t.setAttribute(`aria-selected`,e?`true`:`false`)}if(u&&(u.hidden=r!==`pc`),d&&(d.hidden=r!==`mob`),l){let e=t.pcReadLayoutMode===`single`?`single`:`dual`,n=t.mobReadLayoutMode===`dual`?`dual`:`single`;l.textContent=r===`pc`?e===`single`?`顶部显示头像详情与设置项，输入框上方提供消息顶/底小按钮，单击空白即可显隐`:`宽屏时双栏常驻显示，窗口较窄时自动收起`:n===`single`?`顶部显示头像详情与设置项，输入框上方提供消息顶/底小按钮，单击空白或上下滑动显隐`:`手机或窄屏默认收起为贴边按钮，点击即可展开`}let n=t.pcReadLayoutMode===`single`,a=t.mobReadLayoutMode!==`dual`;for(let t of e.querySelectorAll(`[data-rl-mode-dev]`)){let e=t.dataset.rlModeDev===`pc`?n?`single`:`dual`:a?`single`:`dual`;t.classList.toggle(`is-active`,t.dataset.rlMode===e)}f&&(f.hidden=!n),p&&(p.hidden=n),m&&(m.hidden=!a),h&&(h.hidden=a);let s=ot(t,at,{navCount:5,setCount:o}),{width:c,height:g}=s.viewport;x&&(x.dataset.dir=s.nav.dir,x.style.left=L(s.nav.x,c),x.style.top=L(s.nav.y,g),x.style.width=L(s.nav.w,c),x.style.height=L(s.nav.h,g)),S&&(S.dataset.dir=s.set.dir,S.style.left=L(s.set.x,c),S.style.top=L(s.set.y,g),S.style.width=L(s.set.w,c),S.style.height=L(s.set.h,g)),C&&(C.classList.toggle(`is-adjusted`,s.adjusted),C.innerHTML=s.adjusted?`<i class="fa-solid fa-wand-magic-sparkles" aria-hidden="true"></i> ${T(s.conflictNote)}`:`<i class="fa-solid fa-check" aria-hidden="true"></i> 布局正常，无重叠`);let _=te(t,ut,{navCount:6,setCount:o}),{width:v,height:y}=_.viewport,b=i===`collapsed`;for(let t of e.querySelectorAll(`[data-sim-mode]`))t.classList.toggle(`is-active`,t.dataset.simMode===i);if(ce?.classList.toggle(`is-sim-collapsed`,b),D&&(D.hidden=!b,D.dataset.edgeSide=_.ear.side,D.style.left=L(_.ear.x,v),D.style.top=L(_.ear.y,y),D.style.width=L(_.ear.w,v),D.style.height=L(_.ear.h,y)),O&&(O.hidden=b,O.dataset.dir=_.nav.dir,O.style.left=L(_.nav.x,v),O.style.top=L(_.nav.y,y),O.style.width=L(_.nav.w,v),O.style.height=L(_.nav.h,y)),k&&(k.hidden=b,k.dataset.dir=_.set.dir,k.style.left=L(_.set.x,v),k.style.top=L(_.set.y,y),k.style.width=L(_.set.w,v),k.style.height=L(_.set.h,y)),ae){if(b){ae.classList.remove(`is-adjusted`);let e=ei[_.ear.side]||`右侧`;ae.innerHTML=`<i class="fa-solid fa-eye-slash" aria-hidden="true"></i> 收起态：贴边按钮位于${e}（${_.ear.offset}%）`}else ae.classList.toggle(`is-adjusted`,_.adjusted),ae.innerHTML=_.adjusted?`<i class="fa-solid fa-wand-magic-sparkles" aria-hidden="true"></i> ${T(_.conflictNote)}`:`<i class="fa-solid fa-check" aria-hidden="true"></i> 布局正常，无重叠`}oe&&(oe.textContent=b?t.mobReadDoubleTap?`点击贴边按钮或双击屏幕可预览展开`:`点击贴边按钮可预览展开`:`点击空白处或收起按钮可预览收起`)},P=()=>{let e=N();g&&(g.checked=e.readSelectionToolbar!==!1),f&&(f.innerHTML=ur(`pc`,e)),m&&(m.innerHTML=ur(`mob`,e)),_&&(_.checked=e.readSetFoldEnabled!==!1),v&&(v.innerHTML=dr(e)),y&&(y.innerHTML=ti(`pc`,`nav`,ct(e.pcReadNavDir,e.pcReadNavV,e.pcReadNavH,`right`))),b&&(b.innerHTML=ti(`pc`,`set`,ct(e.pcReadSetDir,e.pcReadSetV,e.pcReadSetH,`right`))),w&&(w.checked=!!e.mobReadDoubleTap),ne&&(ne.innerHTML=ni(e)),re&&(re.innerHTML=ti(`mob`,`nav`,ct(e.mobReadNavDir,e.mobReadNavV,e.mobReadNavH,`right`))),E&&(E.innerHTML=ti(`mob`,`set`,ct(e.mobReadSetDir,e.mobReadSetV,e.mobReadSetH,`right`))),M()};if(P(),w?.addEventListener(`change`,()=>{j(`mobReadDoubleTap`,w.checked),M()}),g?.addEventListener(`change`,()=>{j(`readSelectionToolbar`,g.checked)}),_?.addEventListener(`change`,()=>{j(`readSetFoldEnabled`,_.checked),P()}),e.addEventListener(`change`,t=>{let n=t.target instanceof HTMLInputElement?t.target:null;if(n){if(n.classList.contains(`st-set-rl-autohide`)){let e=n.dataset.rlSingleDev===`pc`?`pc`:`mob`;j(e===`pc`?`pcReadAutoHide`:`mobReadAutoHide`,n.checked)}else if(n.classList.contains(`st-set-rl-scrollup`)){let e=n.dataset.rlSingleDev===`pc`?`pc`:`mob`;j(e===`pc`?`pcReadScrollUpReveal`:`mobReadScrollUpReveal`,n.checked)}else if(n.classList.contains(`st-set-rl-twostep`)){j(`readExitTwoStep`,n.checked);for(let t of e.querySelectorAll(`.st-set-rl-twostep`))t!==n&&(t.checked=n.checked)}}}),v){let e=null,t=()=>{if(!e)return;e.item.classList.remove(`is-dragging`),v.classList.remove(`is-reordering`);let t=[...v.querySelectorAll(`.st-rl-order-item`)].map(e=>e.dataset.orderId).filter(Boolean);e=null,t.length>0&&(j(`readSetOrder`,t),P())};v.addEventListener(`pointerdown`,t=>{let n=t.target instanceof Element?t.target.closest(`.st-rl-order-drag`):null;if(!n)return;let r=n.closest(`.st-rl-order-item`);if(r instanceof HTMLElement){t.preventDefault(),e={item:r,pointerId:t.pointerId},r.classList.add(`is-dragging`),v.classList.add(`is-reordering`);try{n.setPointerCapture?.(t.pointerId)}catch{}}}),v.addEventListener(`pointermove`,t=>{if(!e||t.pointerId!==e.pointerId)return;let n=[...v.querySelectorAll(`.st-rl-order-item:not(.is-dragging)`)],r=!1;for(let i of n){let n=i.getBoundingClientRect();if(t.clientY<n.top+n.height/2){v.insertBefore(e.item,i),r=!0;break}}r||v.appendChild(e.item)}),v.addEventListener(`pointerup`,n=>{e&&n.pointerId===e.pointerId&&t()}),v.addEventListener(`pointercancel`,n=>{e&&n.pointerId===e.pointerId&&t()})}e.addEventListener(`click`,e=>{let t=e.target instanceof HTMLElement?e.target:null;if(!t)return;let a=t.closest(`[data-rl-mode-dev]`);if(a){let e=a.dataset.rlModeDev===`pc`?`pc`:`mob`,t=a.dataset.rlMode===`single`?`single`:`dual`;j(e===`pc`?`pcReadLayoutMode`:`mobReadLayoutMode`,t),P();return}let o=t.closest(`[data-rl-single-pos]`);if(o){let e=o.dataset.rlSingleDev===`pc`?`pc`:`mob`,t=o.dataset.rlSinglePos;j(e===`pc`?`pcReadSinglePos`:`mobReadSinglePos`,t),P();return}let s=t.closest(`[data-rl-blank-tap]`);if(s){j(`readBlankTapMode`,s.dataset.rlBlankTap),P();return}let c=t.closest(`[data-rl-idle-sec]`);if(c){let e=c.dataset.rlIdleDev===`pc`?`pc`:`mob`;j(e===`pc`?`pcReadIdleHideSec`:`mobReadIdleHideSec`,Number(c.dataset.rlIdleSec)),P();return}if(t.closest(`.st-rl-order-reset`)){j(`readSetOrder`,[...ie]),j(`readSetFolded`,[...le]),j(`readSetFoldEnabled`,se.readSetFoldEnabled),P();return}let l=t.closest(`[data-order-move]`);if(l){let e=l.dataset.orderId,t=l.dataset.orderMove,r=n(N().readSetOrder),i=r.indexOf(e),a=t===`up`?i-1:i+1;if(i>=0&&a>=0&&a<r.length){let[e]=r.splice(i,1);r.splice(a,0,e),j(`readSetOrder`,r),P()}return}let u=t.closest(`[data-order-fold]`);if(u){let e=u.dataset.orderFold,t=new Set(ee(N().readSetFolded));t.has(e)?t.delete(e):t.add(e),j(`readSetFolded`,[...t]),P();return}let d=t.closest(`[data-rl-tab]`);if(d){r=d.dataset.rlTab===`mob`?`mob`:`pc`,M();return}let f=t.closest(`[data-sim-mode]`);if(f){i=f.dataset.simMode===`collapsed`?`collapsed`:`expanded`,M();return}if(t.closest(`.st-phone-ear`)){i=`expanded`,M();return}if(t.closest(`.st-phone-nav-chip.is-collapse`)){i=`collapsed`,M();return}if(t.closest(`.st-phone-reset-btn`)){let e=r===`pc`?lr:cr;for(let t of e)j(t,se[t]);P();return}let p=t.closest(`[data-mob-tab-side]`);if(p){j(`mobReadTabSide`,p.dataset.mobTabSide),i=`collapsed`,P();return}let m=t.closest(`[data-mob-tab-preset]`);if(m){let e=Number(m.dataset.mobTabPreset);j(`mobReadTabOffset`,e),i=`collapsed`,P();return}let h=t.closest(`[data-rl-bar]`);if(h){let e=h.dataset.rlDev===`pc`?`pc`:`mob`,t=h.dataset.rlBar===`nav`,n=e===`pc`?`pcRead`:`mobRead`,r=t?`Nav`:`Set`,a=`${n}${r}Dir`,o=`${n}${r}V`,s=`${n}${r}H`,c=t?`left`:`right`;if(h.dataset.rlDir){let e=h.dataset.rlDir,t=N(),n=ct(e,t[o],t[s],c);j(a,n.dir),j(o,n.v),j(s,n.hAlign)}else h.dataset.rlV?j(o,h.dataset.rlV):h.dataset.rlH&&j(s,h.dataset.rlH);e===`mob`&&(i=`expanded`),P()}}),e.addEventListener(`input`,t=>{let n=t.target instanceof HTMLInputElement&&t.target.classList.contains(`st-mob-tab-offset`)?t.target:null;if(!n)return;let r=Number(n.value);j(`mobReadTabOffset`,r);let a=e.querySelector(`.st-mob-tab-offset-val`);a&&(a.textContent=`${r}%`);for(let t of e.querySelectorAll(`[data-mob-tab-preset]`))t.classList.toggle(`is-active`,Math.abs(r-Number(t.dataset.mobTabPreset))<=2);i=`collapsed`,M()}),ce?.addEventListener(`click`,e=>{e.target.closest(`.st-phone-ear, .st-phone-nav, .st-phone-set`)||i===`expanded`&&(i=`collapsed`,M())}),ce?.addEventListener(`dblclick`,e=>{e.target.closest(`.st-phone-ear, .st-phone-nav, .st-phone-set`)||N().mobReadDoubleTap&&i===`collapsed`&&(i=`expanded`,M())})}function ii(e,{onSkinChange:t,onRerender:n,onClearLocalCache:a,onOpenModule:o}={}){if(!e)return;let s=N(),c=window.innerWidth<=768,l=ae(),u=st(s.skin),d=x(u,s.skinOptions?.[u.id]),f=Array.isArray(u.variants)&&u.variants.length>1&&!u.controls?.some(e=>e.key===`variant`)||Array.isArray(u.fxPresets)&&u.fxPresets.length>0&&!u.controls?.some(e=>e.key===`fx`),p=Array.isArray(u.controls)&&u.controls.length>0,_=p||f||!!u?.capabilities?.reader,v=(p||f)&&sr(u,s.skinOptions?.[u.id]),y=!!u?.capabilities?.reader,b=s.skinScope===`shell`?`shell`:`all`,ee=s.fxLevel===`static`||s.fxLevel===`off`?s.fxLevel:`dynamic`,te=s.wsLayoutMode===`paged`?`paged`:`scroll`,C=s.mobHubLayout===`list`?`list`:`grid`,w=s.shelfMobToolbarMode===`button`||s.shelfMobToolbarMode===`fixed`?s.shelfMobToolbarMode:`scroll`,ne=u?.description||`跟随酒馆当前主题与自定义样式`,re=u?.label||`当前主题`,E=u?.optionsTitle||`${re}选项`;e.innerHTML=`
        <div class="st-set-page">
            <section class="st-set-card">
                <header class="st-set-card-head">
                    <div class="st-set-card-title-row">
                        <i class="fa-solid fa-palette" aria-hidden="true"></i>
                        <h3 class="st-set-card-h">外观与主题</h3>
                    </div>
                    <p class="st-set-card-desc">选择书架、工作台与阅读页外观，所有风格共用同一套清晰的层级与开关</p>
                </header>
                <div class="st-set-subhead">主题画廊与自定义</div>
                <div class="st-set-group-list">
                    <div class="st-set-row st-skin-ctrl-stack">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">界面主题</span>
                            <span class="st-set-row-s">${T(ne)}</span>
                        </div>
                        <div class="st-skin-grid" role="group" aria-label="选择界面主题">
                            ${ir(l,u.id,s.skinOptions)}
                        </div>
                    </div>
                    ${y?`<div class="st-set-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">${T(re)}生效范围</span>
                            <span class="st-set-row-s">开启「全部界面」时仅占用单个托管主题「BetterTavern UI」同步阅读页，不堆积重复主题</span>
                        </div>
                        <div class="st-seg">
                            <button type="button" data-skin-scope="shell"${b===`shell`?` class="is-active"`:``}>仅书架</button>
                            <button type="button" data-skin-scope="all"${b===`all`?` class="is-active"`:``}>全部界面</button>
                        </div>
                    </div>`:``}
                    ${_?`<div class="st-skin-opts-box">
                        <div class="st-skin-opts-head">
                            <span class="st-skin-opts-title">${T(E)}</span>
                            <div class="st-skin-opts-acts">
                                ${y?`<button type="button" class="st-btn st-btn-ghost st-skin-opts-reset st-skin-export-native" title="将当前配色与样式保存为酒馆独立主题">
                                               <i class="fa-solid fa-file-export" aria-hidden="true"></i> 导出为酒馆主题
                                           </button>`:``}
                                ${v?`<button type="button" class="st-btn st-btn-ghost st-skin-opts-reset">
                                               <i class="fa-solid fa-rotate-left" aria-hidden="true"></i> 恢复默认
                                           </button>`:``}
                            </div>
                        </div>
                        <div class="st-set-group-list">
                            ${ar(u,d)}
                            ${u.controls.map(e=>or(e,d,u.id)).join(``)}
                        </div>
                    </div>`:``}
                    ${u.id===`theme`?`<label class="st-set-row st-set-check-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">同步当前酒馆主题的边栏样式与图标</span>
                            <span class="st-set-row-s">仅在「跟随酒馆主题」下生效；关闭则恢复统一的简洁暗色边栏</span>
                        </div>
                        <input type="checkbox" class="st-set-sync-theme-chrome"${s.syncThemeChrome===!1?``:` checked`}>
                    </label>`:``}
                </div>

                <div class="st-set-subhead">氛围动效</div>
                <div class="st-set-group-list">
                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">书架氛围特效</span>
                            <span class="st-set-row-s">雨窗、飘雪等书架背景特效；快速滑动或离开书架时自动休眠以保持流畅</span>
                        </div>
                        <div class="st-seg">
                            <button type="button" data-fx-level="dynamic"${ee===`dynamic`?` class="is-active"`:``}>动态特效</button>
                            <button type="button" data-fx-level="static"${ee===`static`?` class="is-active"`:``}>静态氛围</button>
                            <button type="button" data-fx-level="off"${ee===`off`?` class="is-active"`:``}>关闭</button>
                        </div>
                    </div>
                </div>
            </section>

            <section class="st-set-card">
                <header class="st-set-card-head">
                    <div class="st-set-card-title-row">
                        <i class="fa-solid fa-book-open" aria-hidden="true"></i>
                        <h3 class="st-set-card-h">书架与世界书</h3>
                    </div>
                    <p class="st-set-card-desc">自定义角色卡书架视图、卡片尺寸、点击行为以及世界书默认排布</p>
                </header>
                <div class="st-set-subhead">角色卡书架</div>
                <div class="st-set-group-list">
                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">默认视图</span>
                            <span class="st-set-row-s">可在书架右上角随时切换</span>
                        </div>
                        <div class="st-seg">
                            <button type="button" data-view="cover"${s.view===`cover`?` class="is-active"`:``}>封面墙</button>
                            <button type="button" data-view="grid"${s.view===`grid`?` class="is-active"`:``}>详情网格</button>
                            <button type="button" data-view="list"${s.view===`list`?` class="is-active"`:``}>列表</button>
                        </div>
                    </div>

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">
                                电脑端卡片宽度
                                ${c?``:`<span class="st-set-badge-now">当前设备</span>`}
                            </span>
                            <span class="st-set-row-s">宽屏下封面墙每张卡片的最小宽度</span>
                        </div>
                        <div class="st-set-range-wrap">
                            <input type="range" class="st-set-width-pc" min="124" max="260" step="4" value="${s.cardWidthDesktop}">
                            <span class="st-set-range-val st-val-pc">${s.cardWidthDesktop}px</span>
                        </div>
                    </div>

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">
                                手机端卡片宽度
                                ${c?`<span class="st-set-badge-now">当前设备</span>`:``}
                            </span>
                            <span class="st-set-row-s">手机与窄屏下封面墙每张卡片的最小宽度</span>
                        </div>
                        <div class="st-set-range-wrap">
                            <input type="range" class="st-set-width-mob" min="86" max="186" step="4" value="${s.cardWidthMobile}">
                            <span class="st-set-range-val st-val-mob">${s.cardWidthMobile}px</span>
                        </div>
                    </div>
                </div>

                <div class="st-set-subhead">点击与显示</div>
                <div class="st-set-group-list">
                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">点击角色卡</span>
                            <span class="st-set-row-s">选择点击卡片时直接进入对话，或先查看存档与详情</span>
                        </div>
                        <div class="st-seg">
                            <button type="button" data-click="open"${s.clickAction===`open`?` class="is-active"`:``}>直接进入对话</button>
                            <button type="button" data-click="detail"${s.clickAction===`detail`?` class="is-active"`:``}>打开详情与存档</button>
                        </div>
                    </div>

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">手机端工具栏</span>
                            <span class="st-set-row-s">下滑找卡时自动收起操作与标签栏，留出更大视野</span>
                        </div>
                        <div class="st-seg">
                            <button type="button" data-mob-toolbar="scroll"${w===`scroll`?` class="is-active"`:``}>下滑隐藏</button>
                            <button type="button" data-mob-toolbar="button"${w===`button`?` class="is-active"`:``}>按键收起</button>
                            <button type="button" data-mob-toolbar="fixed"${w===`fixed`?` class="is-active"`:``}>始终显示</button>
                        </div>
                    </div>

                    <label class="st-set-row st-set-check-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">显示角色标签</span>
                            <span class="st-set-row-s">在书架卡片上显示角色绑定的标签</span>
                        </div>
                        <input type="checkbox" class="st-set-badge"${s.showBadge?` checked`:``}>
                    </label>

                    <label class="st-set-row st-set-check-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">显示最近阅读时间</span>
                            <span class="st-set-row-s">在卡片底部显示上次聊天时间</span>
                        </div>
                        <input type="checkbox" class="st-set-time"${s.showTime?` checked`:``}>
                    </label>
                </div>

                <div class="st-set-subhead">世界书</div>
                <div class="st-set-group-list">
                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">书库默认视图</span>
                            <span class="st-set-row-s">可在世界书顶栏随时切换</span>
                        </div>
                        <div class="st-seg">
                            <button type="button" data-wiview="grid"${s.wiBookView===`list`?``:` class="is-active"`}>卡片网格</button>
                            <button type="button" data-wiview="list"${s.wiBookView===`list`?` class="is-active"`:``}>紧凑列表</button>
                        </div>
                    </div>

                    <label class="st-set-row st-set-check-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">默认隐藏角色绑定世界书</span>
                            <span class="st-set-row-s">打开书库时优先显示未绑定角色的独立世界书</span>
                        </div>
                        <input type="checkbox" class="st-set-wi-hide-bound"${s.wiHideBound?` checked`:``}>
                    </label>

                    <label class="st-set-row st-set-check-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">按注入位置分组显示条目</span>
                            <span class="st-set-row-s">按条目在提示词中的注入位置分类显示</span>
                        </div>
                        <input type="checkbox" class="st-set-wi-group-pos"${s.wiGroupByPos?` checked`:``}>
                    </label>

                    <label class="st-set-row st-set-check-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">默认展开长条目正文</span>
                            <span class="st-set-row-s">打开长条目时直接显示完整正文</span>
                        </div>
                        <input type="checkbox" class="st-set-wi-expand-default"${s.wiExpandContentByDefault?` checked`:``}>
                    </label>
                </div>
            </section>

            <section class="st-set-card st-set-reader-layout-card st-set-mob-layout-card"></section>

            <section class="st-set-card">
                <header class="st-set-card-head">
                    <div class="st-set-card-title-row">
                        <i class="fa-solid fa-flask" aria-hidden="true"></i>
                        <h3 class="st-set-card-h">实验性功能</h3>
                    </div>
                    <p class="st-set-card-desc">默认关闭，按需开启进阶或兼容实验项</p>
                </header>
                <div class="st-set-group-list">
                    <label class="st-set-row st-set-check-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">
                                自动整理扩展悬浮按钮
                                <span class="st-set-badge-now">实验性</span>
                            </span>
                            <span class="st-set-row-s">将其他扩展的悬浮按钮整齐停靠在阅读页边缘，避免遮挡内容</span>
                        </div>
                        <input type="checkbox" class="st-set-manage-floats"${s.manageFloatingWidgets?` checked`:``}>
                    </label>

                    <label class="st-set-row st-set-check-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">
                                极速批量导入
                                <span class="st-set-badge-now">实验性</span>
                            </span>
                            <span class="st-set-row-s">大幅加快大批量导入角色卡的速度</span>
                        </div>
                        <input type="checkbox" class="st-set-exp-batch-importer"${s.experimentalBatchImporter?` checked`:``}>
                    </label>

                    <label class="st-set-row st-set-check-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">
                                更好的模糊
                                <span class="st-set-badge-now">实验性</span>
                            </span>
                            <span class="st-set-row-s">用轻量预模糊替代酒馆原生实时模糊，显著降低聊天滚动与生成时的卡顿</span>
                        </div>
                        <input type="checkbox" class="st-set-exp-fast-blur"${s.experimentalFastBlur?` checked`:``}>
                    </label>
                    ${s.experimentalFastBlur?`<div class="st-set-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">聊天区模糊强度</span>
                            <span class="st-set-row-s">调节聊天窗口背后的壁纸模糊柔和度，开启酒馆「禁用模糊效果」时同样生效</span>
                        </div>
                        <div class="st-set-range-wrap">
                            <input type="range" class="st-set-fast-blur-strength" min="2" max="28" step="1" value="${M(s.fastBlurStrength)}">
                            <span class="st-set-range-val st-val-fast-blur">${M(s.fastBlurStrength)}px</span>
                        </div>
                    </div>`:``}
                </div>
            </section>

            <section class="st-set-card st-set-upd-card"></section>
        </div>`,ri(e.querySelector(`.st-set-reader-layout-card`),c);let D=e.querySelector(`.st-set-upd-card`),O=e=>{if(!D||!D.isConnected)return;let t=e||i(),n=`v${String(t.localVersion||`0.5.1`).replace(/^v/i,``)}`,r=t.status===`checking`?`正在检查更新…`:t.hasUpdate?`发现新版本 ${t.remoteVersion===`新提交`?`（最新版）`:`v${String(t.remoteVersion).replace(/^v/i,``)}`}`:t.status===`latest`?`当前已是最新版本`:t.status===`error`?t.error||`检查更新失败，请稍后重试`:`定期自动检查更新`,o=sn(),c=on(o.bytes),l=o.count>0?`保存游玩时长、字数统计、分组折叠记忆等本机缓存数据`:`当前浏览器暂无本机缓存数据`;D.innerHTML=`
            <header class="st-set-card-head">
                <div class="st-set-card-title-row">
                    <i class="fa-solid fa-sliders" aria-hidden="true"></i>
                    <h3 class="st-set-card-h">通用与维护</h3>
                </div>
                <p class="st-set-card-desc">调整设置工作台浏览方式、手机端菜单、首次引导与同步维护</p>
            </header>
            <div class="st-set-subhead">导航与工作台</div>
            <div class="st-set-group-list">
                <div class="st-set-row">
                    <div class="st-set-row-info">
                        <span class="st-set-row-t">设置页浏览方式</span>
                        <span class="st-set-row-s">选择整页滚动浏览，或每次仅显示一个分组</span>
                    </div>
                    <div class="st-seg">
                        <button type="button" data-ws-layout="scroll"${te===`scroll`?` class="is-active"`:``}>平铺滚动</button>
                        <button type="button" data-ws-layout="paged"${te===`paged`?` class="is-active"`:``}>分页浏览</button>
                    </div>
                </div>

                <label class="st-set-row st-set-check-row">
                    <div class="st-set-row-info">
                        <span class="st-set-row-t">显示设置收藏栏</span>
                        <span class="st-set-row-s">在导航栏与设置页顶部显示「收藏」入口，集中访问常用设置与快捷工具</span>
                    </div>
                    <input type="checkbox" class="st-set-ws-favorites"${s.showWorkspaceFavorites===!1?``:` checked`}>
                </label>

                <label class="st-set-row st-set-check-row">
                    <div class="st-set-row-info">
                        <span class="st-set-row-t">手机端打开收藏页默认展开目录</span>
                        <span class="st-set-row-s">在手机端进入设置收藏页时自动展开左侧目录栏</span>
                    </div>
                    <input type="checkbox" class="st-set-mob-fav-auto-sub"${s.mobWsFavAutoOpenSub===!1?``:` checked`}>
                </label>

                <label class="st-set-row st-set-check-row">
                    <div class="st-set-row-info">
                        <span class="st-set-row-t">手机端打开设置页默认展开目录</span>
                        <span class="st-set-row-s">在手机端进入其他设置页时自动展开左侧大纲目录栏</span>
                    </div>
                    <input type="checkbox" class="st-set-mob-ws-auto-sub"${s.mobWsSettingsAutoOpenSub?` checked`:``}>
                </label>

                <div class="st-set-row">
                    <div class="st-set-row-info">
                        <span class="st-set-row-t">手机端「酒馆」菜单样式</span>
                        <span class="st-set-row-s">选择底栏「酒馆」按钮展开后的排布方式</span>
                    </div>
                    <div class="st-seg">
                        <button type="button" data-mob-hub="grid"${C===`grid`?` class="is-active"`:``}>网格图标</button>
                        <button type="button" data-mob-hub="list"${C===`list`?` class="is-active"`:``}>纵向列表</button>
                    </div>
                </div>
            </div>

            <div class="st-set-subhead">引导、版本与缓存</div>
            <div class="st-set-group-list">
                <div class="st-set-row">
                    <div class="st-set-row-info">
                        <span class="st-set-row-t">使用向导</span>
                        <span class="st-set-row-s">重新打开 3 步快速外观与偏好设置向导</span>
                    </div>
                    <button type="button" class="st-btn st-btn-ghost st-set-rerun-guide">
                        <i class="fa-solid fa-wand-magic-sparkles" aria-hidden="true"></i> 重新运行引导
                    </button>
                </div>
                <div class="st-set-row">
                    <div class="st-set-row-info">
                        <span class="st-set-row-t">
                            BetterTavern UI · ${T(n)}
                            ${t.hasUpdate?`<span class="st-set-badge-now">有新版本</span>`:``}
                        </span>
                        <span class="st-set-row-s">${T(r)}</span>
                    </div>
                    <div class="st-set-upd-acts">
                        <button type="button" class="st-btn st-btn-ghost st-set-check-upd"${t.status===`checking`?` disabled`:``}>
                            <i class="fa-solid ${t.status===`checking`?`fa-spinner fa-spin`:`fa-rotate`}"></i>
                            ${t.status===`checking`?`检查中…`:`检查更新`}
                        </button>
                        ${t.hasUpdate?`<button type="button" class="st-btn st-btn-primary st-set-do-upd">
                                       <i class="fa-solid fa-cloud-arrow-down"></i> 立即更新
                                   </button>`:``}
                    </div>
                </div>
                <div class="st-set-row">
                    <div class="st-set-row-info">
                        <span class="st-set-row-t">
                            浏览器本地缓存
                            <span class="st-set-storage-pill">${T(c)}</span>
                        </span>
                        <span class="st-set-row-s">${T(l)}</span>
                    </div>
                    <button type="button" class="st-btn st-btn-ghost st-set-clear-cache"${o.count===0?` disabled`:``}>清除缓存</button>
                </div>
                <div class="st-set-row">
                    <div class="st-set-row-info">
                        <span class="st-set-row-t">恢复默认设置</span>
                        <span class="st-set-row-s">将本插件的所有界面设置重置为默认值</span>
                    </div>
                    <button type="button" class="st-btn st-btn-ghost st-set-reset">恢复默认</button>
                </div>
            </div>`,D.querySelector(`.st-set-rerun-guide`)?.addEventListener(`click`,()=>{m({step:0,onDone:()=>k()})}),D.querySelector(`.st-set-check-upd`)?.addEventListener(`click`,()=>{S({force:!0}).then(e=>{e?.throttled&&globalThis.toastr?.info?.(`刚刚已检查过更新，请稍后再试`)})}),D.querySelector(`.st-set-do-upd`)?.addEventListener(`click`,()=>{g()}),D.querySelector(`.st-set-clear-cache`)?.addEventListener(`click`,()=>{let e=sn();e.count===0?O(i()):er({title:`清除浏览器本地缓存`,lead:`确定要清除本插件在当前浏览器中保存的本地缓存吗？当前占用约 ${on(e.bytes)}，清除后将清空以下内容：`,items:[`角色卡游玩时长与聊天字数统计缓存（游玩时长将归零，字数会在重新查看存档时自动统计）`,`设置页与书架折叠记忆、阅读提示已读记录与更新检查缓存`,`本机界面设置加速缓存`],safeNote:`不会删除角色卡、聊天记录、世界书、世界书分组及已同步的界面设置。`,confirmLabel:`确认清除`,onConfirm:()=>{cn({onAfterClear:a}),O(i()),globalThis.toastr?.success?.(`已清除浏览器本地缓存`)}})}),D.querySelector(`.st-set-reset`)?.addEventListener(`click`,()=>{er({title:`恢复默认设置`,lead:`确定要将本插件的所有界面设置恢复为默认值吗？此操作无法撤销，将重置以下内容：`,items:[`外观主题、自定义配色与生效范围（若启用了内置阅读页主题，将还原回原酒馆主题）`,`书架视图、卡片宽度、点击行为与世界书默认选项`,`电脑端与手机端阅读页工具栏布局、贴边按钮位置与全部实验性功能开关`],safeNote:`不会删除角色卡、聊天记录、世界书、世界书分组及游玩统计。`,confirmLabel:`确认恢复默认`,onConfirm:()=>{let e=N().prevNativeTheme;ue(),ie({prevNativeTheme:e}),globalThis.toastr?.success?.(`已恢复默认设置`)}})})};O(i());let k=()=>{ii(e,{onSkinChange:t,onRerender:n,onClearLocalCache:a,onOpenModule:o}),n?.()};typeof e._btuUnsubUpdater==`function`&&(e._btuUnsubUpdater(),e._btuUnsubUpdater=null),e._btuUnsubUpdater=r(t=>{!e.isConnected||!D?.isConnected?(e._btuUnsubUpdater?.(),e._btuUnsubUpdater=null):O(t)});let ie=({prevNativeTheme:e=``}={})=>{nt({syncNative:!0,prevNativeTheme:e,onThemeReady:()=>t?.()}),t?.(),k()};for(let n of e.querySelectorAll(`[data-fx-level]`))n.addEventListener(`click`,()=>{j(`fxLevel`,n.dataset.fxLevel),F(u.id),t?.(),k()});for(let n of e.querySelectorAll(`[data-skin-variant-opt]`))n.addEventListener(`click`,()=>{A(u.id,{variant:n.dataset.skinVariantOpt}),u.capabilities?.reader&&s.skinScope!==`shell`?ie():(F(u.id),t?.(),k())});for(let n of e.querySelectorAll(`[data-skin-fx-opt]`))n.addEventListener(`click`,()=>{A(u.id,{fx:n.dataset.skinFxOpt}),F(u.id),t?.(),k()});e.querySelector(`.st-skin-export-native`)?.addEventListener(`click`,async()=>{let e=await et({skinId:u.id});e?.ok?globalThis.toastr?.success?.(`已保存独立酒馆主题「${e.name}」`):globalThis.toastr?.warning?.(e?.reason||`导出酒馆主题失败`)});for(let t of e.querySelectorAll(`[data-skin]`))t.addEventListener(`click`,()=>{let e=st(t.dataset.skin,{includeLocked:!0});e?.locked?globalThis.toastr?.info?.(e.lockedReason||`该主题尚未完成，敬请期待`):(j(`skin`,t.dataset.skin),ie())});for(let t of e.querySelectorAll(`[data-skin-scope]`))t.addEventListener(`click`,()=>{j(`skinScope`,t.dataset.skinScope),ie()});if(p){let n=rn(u.controls),r=new Map(n.map(e=>[e.key,e]));for(let t of e.querySelectorAll(`.st-skin-adv-group[data-skin-group-id]`))t.addEventListener(`toggle`,()=>{let e=t.dataset.skinGroupId;e&&(t.open?nn.add(e):nn.delete(e))});let i=t=>{let n=rr(u,t),r=e.querySelector(`.st-skin-card[data-skin='${u.id}'] .st-skin-preview`);r instanceof HTMLElement&&(r.style.setProperty(`--pv-bg`,n.bg||`#232630`),r.style.setProperty(`--pv-card`,n.card||`#ffffff`),r.style.setProperty(`--pv-accent`,n.accent||`#4e94ff`))};for(let n of e.querySelectorAll(`[data-skin-swatch-key]`))n.addEventListener(`click`,()=>{let e=n.dataset.skinSwatchKey,i=n.dataset.skinSwatchId,a=r.get(e)?.items?.find(e=>e.id===i);if(!a)return;let o=a.patch&&typeof a.patch==`object`?{[e]:a.id,...a.patch}:{[e]:a.id};A(u.id,o),F(u.id),t?.(),k()});for(let n of e.querySelectorAll(`[data-skin-seg-key]`))n.addEventListener(`click`,()=>{let e=n.dataset.skinSegKey,i=n.dataset.skinSegVal,a=r.get(e),s=a?.options?.find(e=>e.value===i),c=typeof a?.onChangePatch==`function`?a.onChangePatch(i,d):null;if(A(u.id,{[e]:i,...c||null}),a?.syncNative&&u.capabilities?.reader)ie();else{if(F(u.id),t?.(),s?.openModule&&typeof o==`function`){o(s.openModule);return}k()}});for(let n of e.querySelectorAll(`.st-skin-color-input`)){let a=n.dataset.skinColorKey,o=r.get(a),s=e.querySelector(`[data-skin-color-hex='${a}']`),c=e=>{let t=typeof o?.onChangePatch==`function`?o.onChangePatch(e,it(u.id)):null;return{[a]:e,...t||null}};n.addEventListener(`input`,()=>{let t=String(n.value||``).toLowerCase();s&&(s.textContent=t.toUpperCase());let r=c(t),a=x(u,{...it(u.id),...r});F(u.id,a),i(a);for(let t of e.querySelectorAll(`.st-skin-swatch.is-active`))r.preset&&t.dataset.skinSwatchId!==r.preset&&(t.classList.remove(`is-active`),t.setAttribute(`aria-pressed`,`false`))}),n.addEventListener(`change`,()=>{let e=String(n.value||``).toLowerCase();A(u.id,c(e)),F(u.id),t?.(),k()})}for(let n of e.querySelectorAll(`.st-skin-range-input`)){let r=n.dataset.skinRangeKey,a=n.dataset.skinRangeUnit||``,o=e.querySelector(`[data-skin-range-val='${r}']`);n.addEventListener(`input`,()=>{let e=Number(n.value);o&&(o.textContent=`${e}${a}`);let t=x(u,{...it(u.id),[r]:e});F(u.id,t),i(t)}),n.addEventListener(`change`,()=>{A(u.id,{[r]:Number(n.value)}),F(u.id),t?.()})}for(let n of e.querySelectorAll(`.st-skin-toggle-input`))n.addEventListener(`change`,()=>{let e=n.dataset.skinToggleKey;A(u.id,{[e]:n.checked}),F(u.id),t?.()});e.querySelector(`.st-skin-opts-reset`)?.addEventListener(`click`,()=>{P(u.id),u.capabilities?.reader?ie():(F(u.id),t?.(),k())})}for(let t of e.querySelectorAll(`[data-view]`))t.addEventListener(`click`,()=>{j(`view`,t.dataset.view),k()});for(let t of e.querySelectorAll(`[data-click]`))t.addEventListener(`click`,()=>{j(`clickAction`,t.dataset.click),k()});for(let t of e.querySelectorAll(`[data-mob-toolbar]`))t.addEventListener(`click`,()=>{j(`shelfMobToolbarMode`,t.dataset.mobToolbar),k()});for(let t of e.querySelectorAll(`[data-wiview]`))t.addEventListener(`click`,()=>{j(`wiBookView`,t.dataset.wiview),k()});for(let t of e.querySelectorAll(`[data-ws-layout]`))t.addEventListener(`click`,()=>{j(`wsLayoutMode`,t.dataset.wsLayout),k()});for(let t of e.querySelectorAll(`[data-mob-hub]`))t.addEventListener(`click`,()=>{j(`mobHubLayout`,t.dataset.mobHub),k()});let oe=e.querySelector(`.st-set-width-pc`),se=e.querySelector(`.st-val-pc`);oe?.addEventListener(`input`,()=>{let e=Number(oe.value);se.textContent=`${e}px`,j(`cardWidthDesktop`,e)});let ce=e.querySelector(`.st-set-width-mob`),le=e.querySelector(`.st-val-mob`);ce?.addEventListener(`input`,()=>{let e=Number(ce.value);le.textContent=`${e}px`,j(`cardWidthMobile`,e)}),e.querySelector(`.st-set-ws-favorites`)?.addEventListener(`change`,e=>j(`showWorkspaceFavorites`,e.target.checked)),e.querySelector(`.st-set-mob-fav-auto-sub`)?.addEventListener(`change`,e=>j(`mobWsFavAutoOpenSub`,e.target.checked)),e.querySelector(`.st-set-mob-ws-auto-sub`)?.addEventListener(`change`,e=>j(`mobWsSettingsAutoOpenSub`,e.target.checked)),e.querySelector(`.st-set-sync-theme-chrome`)?.addEventListener(`change`,e=>j(`syncThemeChrome`,e.target.checked)),e.querySelector(`.st-set-badge`)?.addEventListener(`change`,e=>j(`showBadge`,e.target.checked)),e.querySelector(`.st-set-time`)?.addEventListener(`change`,e=>j(`showTime`,e.target.checked)),e.querySelector(`.st-set-wi-hide-bound`)?.addEventListener(`change`,e=>j(`wiHideBound`,e.target.checked)),e.querySelector(`.st-set-wi-group-pos`)?.addEventListener(`change`,e=>j(`wiGroupByPos`,e.target.checked)),e.querySelector(`.st-set-wi-expand-default`)?.addEventListener(`change`,e=>j(`wiExpandContentByDefault`,e.target.checked)),e.querySelector(`.st-set-manage-floats`)?.addEventListener(`change`,e=>j(`manageFloatingWidgets`,e.target.checked)),e.querySelector(`.st-set-exp-batch-importer`)?.addEventListener(`change`,e=>j(`experimentalBatchImporter`,e.target.checked)),e.querySelector(`.st-set-exp-fast-blur`)?.addEventListener(`change`,e=>{j(`experimentalFastBlur`,e.target.checked),k()});let de=e.querySelector(`.st-set-fast-blur-strength`),tt=e.querySelector(`.st-val-fast-blur`);de?.addEventListener(`input`,()=>{let e=M(de.value);tt&&(tt.textContent=`${e}px`),h({enabled:!0,radius:e})}),de?.addEventListener(`change`,()=>{j(`fastBlurStrength`,M(de.value))})}var ai=`st-workspace`,oi=`better-tavern-ui:ws-drawer-collapsed:v1`,si={"st-ws-favorites":{title:`收藏`,icon:`fa-solid fa-star`,mode:`favorites`},worldinfo:{title:`世界书`,icon:`fa-solid fa-book-atlas`,mode:`custom-wi`},"ai-config-button":{title:`AI 响应配置`,icon:`fa-solid fa-sliders`,mode:`ai-config`},"sys-settings-button":{title:`API 连接`,icon:`fa-solid fa-plug`,mode:`generic`},"advanced-formatting-button":{title:`AI 回复格式化`,icon:`fa-solid fa-font`,mode:`formatting`},"user-settings-button":{title:`用户设置`,icon:`fa-solid fa-user-cog`,mode:`user-settings`},"backgrounds-button":{title:`背景图片`,icon:`fa-solid fa-panorama`,mode:`generic`},"extensions-settings-button":{title:`扩展程序`,icon:`fa-solid fa-cubes`,mode:`extensions`},"persona-management-button":{title:`用户设定`,icon:`fa-solid fa-face-smile`,mode:`generic`},rightNavHolder:{title:`角色管理`,icon:`fa-solid fa-address-card`,mode:`generic`},"st-ui-settings":{title:`界面设置`,icon:`fa-solid fa-gear`,mode:`custom-settings`}},ci={worldinfo:`世界书 Lorebook 词条 全局激活 扫描 递归 绑定`,"WI-SP-button":`世界书 全局设置 扫描深度 预算 token 递归`,"ai-config-button":`AI 响应配置 预设 温度 Temperature 采样 提示词 Prompt Manager Logit Bias 流式`,"sys-settings-button":`API 连接 OpenAI Claude Gemini DeepSeek NovelAI Text Completion 密钥 模型 Endpoint`,"advanced-formatting-button":`AI 回复格式化 上下文 Context Instruct 指令 系统提示词 推理 Tokenizer 停止词`,"user-settings-button":`用户设置 UI 主题 美化 自定义 CSS 快捷键 表情包 字体`,"backgrounds-button":`背景图片 壁纸 上传 背景适配`,"extensions-settings-button":`扩展程序 插件 图像描述 Caption 总结 Summarize Agent Regex 正则 Quick Reply 快速回复 TTS`,"persona-management-button":`用户设定 Persona 人设 头像 简介 绑定`,rightNavHolder:`角色管理 角色卡 编辑 描述 开场白 群聊`,"st-ui-settings":`界面设置 皮肤 主题 极简 玻璃 液态玻璃 纸质 文库纸 暮色纸 书架 卡片 宽度 手机端工具栏 下滑隐藏 按键收起 始终显示 平铺 分页 收藏 目录 大纲 边栏 自动展开 手机 阅读页 顶栏 单栏 双栏 整合 折叠 排序 贴边按钮 耳标 布局 横向 纵向 双击 单击 防误触 实验性 悬浮按钮 批量导入 更好的模糊 模糊 缓存 清除 清理 存储 恢复默认 重置`},li=[`st-ws-hosted`,`st-ws-mode-ext`,`st-ws-mode-user-settings`,`st-ws-mode-formatting`,`st-ws-mode-ai-config`,`st-ws-mode-flat`,`st-ws-mode-tt-assistant`,`st-ws-sec-block`,`st-ws-stack-cols`,`st-ws-anchor-flash`,`st-ws-paged-hidden`,`st-ws-ext-flat-cols`,`st-ws-order-parent`,`st-ws-order-item`,`st-ws-block-hidden`,`st-ws-sec-collapsed`],R=null,ui=null,z=null,di=new Map;function ea(){if(z)return z;try{let e=localStorage.getItem(oi),t=e?JSON.parse(e):null;z=t&&typeof t==`object`&&!Array.isArray(t)?t:{}}catch{z={}}return z}function ta(){if(z)try{localStorage.setItem(oi,JSON.stringify(z))}catch{}}function na(){z={};try{localStorage.removeItem(oi)}catch{}}function ra(e,t,n=0){let r=t.id||``,i=t.parentElement&&t.parentElement.id&&t.parentElement.id!==`extensions_settings`&&t.parentElement.id!==`extensions_settings2`?t.parentElement.id:``,a=J(t,`drawer-${n}`);return`${e||`ws`}::${r||i||a}`}function ia(e){if(!E(e))return null;let t=e.querySelector(`:scope > .inline-drawer-content`),n=[...e.querySelectorAll(`.inline-drawer-toggle`)].find(t=>t.closest(`.inline-drawer`)===e);return{content:t,toggle:n,icon:n?.matches(`.inline-drawer-icon`)?n:n?.querySelector(`.inline-drawer-icon`)}}function aa(e){if(!E(e))return!1;let t=ia(e);if(!t)return!1;if(E(t.icon)&&typeof R?.isInlineDrawerOpen==`function`)try{return!!R.isInlineDrawerOpen(e)}catch{}return t.icon?.classList.contains(`up`)?!0:t.icon?.classList.contains(`down`)?!1:E(t.content)?getComputedStyle(t.content).display!==`none`:!1}function B(e,t){if(!E(e))return;let n=!!t,r=ia(e);if(r){if(E(r.icon)&&typeof R?.setInlineDrawerOpen==`function`)try{!!R.isInlineDrawerOpen?.(e)!==n&&R.setInlineDrawerOpen(e,n);return}catch{}E(r.icon)&&(r.icon.classList.toggle(`up`,n),r.icon.classList.toggle(`down`,!n),r.icon.classList.contains(`fa-circle-chevron-down`)||r.icon.classList.contains(`fa-circle-chevron-up`))&&(r.icon.classList.toggle(`fa-circle-chevron-up`,n),r.icon.classList.toggle(`fa-circle-chevron-down`,!n)),E(r.content)&&(r.content.style.display=n?`block`:`none`)}}function oa(){try{let e=window.TauriTavernAndroidSystemUiBridge;if(typeof e?.isImmersiveFullscreenEnabled==`function`)return!!e.isImmersiveFullscreenEnabled()}catch{}return!1}function sa(){document.body.classList.toggle(`st-mob-fullscreen`,oa())}function ca(e,t){let n=globalThis.__TAURITAVERN_PANEL_RUNTIME__,r=e?.dataset?.ttRuntimeSlotId;if(n&&r&&e?.isConnected)try{n.setVisible?.(r,!!t),t&&n.reconcile?.()}catch{}}function la(e,t){if(e){if(typeof R?.setTopLevelDrawerOpen==`function`)try{R.setTopLevelDrawerOpen(e,!!t);return}catch{}e.classList.toggle(`openDrawer`,!!t),e.classList.toggle(`closedDrawer`,!t),t&&e.style.display===`none`&&e.style.removeProperty(`display`)}}var V={mounted:!1,root:null,els:null,activeModule:null,hosted:null,subItems:[],activeSubId:null,activeFavKey:null,subQuery:``,organizing:!1,hiddenSecOpen:!1,favPickerOpen:!1,favPickerTab:`quick`,favPickerQuery:``,suppressSubClickUntil:0,ctxMenuEl:null,scrollSpyRaf:0,scrollSpyLockUntil:0,refreshAnchorsTimer:0,hostedObserver:null,onStateChange:null,onMountWorldInfo:null,onUnmountWorldInfo:null,onSkinChange:null,getQuickTools:null,triggerQuickTool:null,outsidePointerHandler:null,escHandler:null,unsubPrefs:null,unsubFavs:null,unbindSwipe:null},ua={"st-quick-tt":{title:`TT 工具`,icon:`fa-solid fa-bolt`,mode:`quick-tool`},"st-quick-community":{title:`插件菜单`,icon:`fa-solid fa-wand-magic-sparkles`,mode:`quick-tool`},"st-quick-topbar":{title:`顶栏插件`,icon:`fa-solid fa-puzzle-piece`,mode:`quick-tool`}};function H(e){if(si[e])return si[e];if(ua[e])return ua[e];let t=document.getElementById(e),n=t?.querySelector(`:scope > .drawer-toggle .drawer-icon`);return{title:n?.getAttribute(`title`)||t?.querySelector(`:scope > .drawer-toggle`)?.getAttribute(`title`)||e,icon:[...n?.classList??[]].filter(e=>e.startsWith(`fa-`)).join(` `)||`fa-solid fa-puzzle-piece`,mode:`generic`}}function da(){let e=document.getElementById(`top-settings-holder`),t=[];if(N().showWorkspaceFavorites!==!1&&t.push({id:c,...si[c]}),e)for(let n of e.querySelectorAll(`:scope > .drawer`)){let e=n.id;e&&a.has(e)&&(e===`WI-SP-button`?t.push({id:`worldinfo`,...si.worldinfo}):t.push({id:e,...H(e)}))}return t.push({id:`st-ui-settings`,...si[`st-ui-settings`]}),t}function eo(e){if(!e)return;b(e),e.classList.remove(...li),delete e.dataset.btuSecTitle;let t=li.map(e=>`.${e}`).join(`,`);for(let n of e.querySelectorAll(t))n.classList.remove(...li),n.style.removeProperty(`--btu-ws-order`);for(let t of e.querySelectorAll(`[data-btu-drawer-key]`))delete t.dataset.btuDrawerKey;for(let t of e.querySelectorAll(`[data-btu-sec-title]`))delete t.dataset.btuSecTitle}function to(){return N().wsLayoutMode===`paged`?`paged`:`scroll`}function no(){let e=V.els?.stage;if(e){e.classList.remove(`is-paged-mode`);for(let t of e.querySelectorAll(`.st-ws-paged-hidden`))t.classList.remove(`st-ws-paged-hidden`)}}function ro(e,t){let n=t;for(;n&&n!==e&&n.parentElement;){let e=n.parentElement;for(let t of[...e.children])t!==n&&E(t)&&t.classList.add(`st-ws-paged-hidden`);n=e}}function io(e){let t=V.subItems.findIndex(t=>t.id===e);if(t<0)return V.subItems[0]||null;if(V.subItems[t].kind!==`anchor-sub`)return V.subItems[t];for(let e=t-1;e>=0;e--)if(V.subItems[e].kind!==`anchor-sub`)return V.subItems[e];return V.subItems[t]}function ao(e){if(!E(e))return;let t=e,n=V.hosted?.node||V.els?.stage;for(;t&&(!n||n.contains(t)||t===n)&&(k(t,`DETAILS`)&&!t.open&&(t.open=!0),t.classList?.contains(`inline-drawer`)&&B(t,!0),t!==n);)t=t.parentElement}function oo(e=V.activeSubId){let t=V.els?.stage;if(!t||V.activeModule===`st-ws-favorites`||(no(),!(to()===`paged`&&V.subItems.length>1)))return;let n=V.subItems.find(t=>t.id===e)||V.subItems[0];if(!n)return;let r=io(n.id)||n;if(V.activeModule===`st-ui-settings`){t.classList.add(`is-paged-mode`);let e=n.el?.closest?.(`.st-set-card`)||r.el||n.el;for(let n of t.querySelectorAll(`.st-set-card`))n!==e&&n.classList.add(`st-ws-paged-hidden`);return}let i=V.hosted?.node;if(!i||i.classList.contains(`st-ws-mode-tt-assistant`))return;t.classList.add(`is-paged-mode`);let a=V.hosted.mode;if(ao(n.el),a===`user-settings`){let e=i.querySelector(`#user-settings-block-content`),t=[i.querySelector(`#UI-Theme-Block`),i.querySelector(`#UI-Customization`),i.querySelector(`#power-user-options-block`)].filter(Boolean),a=[...i.children].filter(t=>E(t)&&t!==e);if(r.id===`us-top`)e&&e.classList.add(`st-ws-paged-hidden`);else{for(let e of a)e.classList.add(`st-ws-paged-hidden`);let e=t.find(e=>e===n.el||e.contains(n.el)||e===r.el)||t[0];for(let n of t)n!==e&&n.classList.add(`st-ws-paged-hidden`)}return}if(a===`formatting`){let e=[i.querySelector(`#ContextSettings`),i.querySelector(`#InstructSettingsColumn`),i.querySelector(`#SystemPromptColumn`)].filter(Boolean);if(n.kind!==`tt-assistant`){let t=e.find(e=>e===n.el||e.contains(n.el)||e===r.el)||e[0];for(let n of e)n!==t&&n.classList.add(`st-ws-paged-hidden`)}return}if(a===`extensions`){let e=i.querySelector(`#extensions_settings`),t=i.querySelector(`#extensions_settings2`),n=e?.parentElement&&e.parentElement!==i?e.parentElement:null,a=[...i.children].filter(r=>E(r)&&r!==n&&r!==e&&r!==t),o=K(r.el);if(r.id===`__top__`)n?n.classList.add(`st-ws-paged-hidden`):(e?.classList.add(`st-ws-paged-hidden`),t?.classList.add(`st-ws-paged-hidden`));else if(E(o)&&i.contains(o)){for(let e of a)e.classList.add(`st-ws-paged-hidden`);ro(i,o);let e=o.classList.contains(`inline-drawer`)?o:o.querySelector(`:scope > .inline-drawer`)||o.querySelector(`.inline-drawer`);E(e)&&B(e,!0)}return}let o=K(r.el),s=e=>E(e)&&(e.matches(`.inline-drawer, details, .st-ws-sec-block, .st-set-card`)||e.id===`completion_prompt_manager`||!e.matches(`h3, h4, .standoutHeader, .title_restorable`));if(r.id===`__top__`||r.kind===`anchor-top`)for(let e of V.subItems)e.kind!==`anchor-sub`&&e.id!==r.id&&e.el&&e.el!==i&&s(e.el)&&(e.el.contains(o||i)||e.el.classList.add(`st-ws-paged-hidden`));else if(E(o)&&i.contains(o)){if(s(o))ro(i,o);else for(let e of i.querySelectorAll(`.inline-drawer, details, .st-ws-sec-block, #completion_prompt_manager`))E(e)&&!e.contains(o)&&e.classList.add(`st-ws-paged-hidden`);o.classList.contains(`inline-drawer`)&&B(o,!0)}}function U(e){let t=V.els;if(!t?.mobMoreMenu||!t?.mobMoreBtn)return;let n=!!e&&!t.mobMoreWrap?.hidden;t.mobMoreMenu.hidden=!n,t.mobMoreBtn.classList.toggle(`is-open`,n),t.mobMoreBtn.setAttribute(`aria-expanded`,n?`true`:`false`)}function so(){let e=V.els;if(!e?.mobMoreWrap)return;let t=!!(e.layoutToggle&&!e.layoutToggle.hidden||e.expandToggle&&!e.expandToggle.hidden);e.mobMoreWrap.hidden=!t,t||U(!1)}function co(){let e=V.els?.layoutToggle;if(!e)return;let t=V.subItems.length>1&&V.activeModule!==`worldinfo`&&V.activeModule!==`st-ws-favorites`;e.hidden=!t;let n=to()===`paged`;t&&(e.classList.toggle(`is-active`,n),e.title=n?`切换为平铺滚动`:`切换为分页浏览`,e.innerHTML=n?`<i class="fa-solid fa-bars-staggered"></i><span>平铺</span>`:`<i class="fa-regular fa-clone"></i><span>分页</span>`);let r=V.els?.mobMoreLayout;r&&(r.hidden=!t,t&&(r.classList.toggle(`is-active`,n),r.innerHTML=n?`<i class="fa-solid fa-bars-staggered"></i><span>切换为平铺滚动</span>`:`<i class="fa-regular fa-clone"></i><span>切换为分页浏览</span>`)),V.els?.mobMoreBtn?.classList.toggle(`has-active`,t&&n),so()}function lo(){let e=V.els?.stage;if(!e||V.activeModule===`worldinfo`)return{drawers:[],details:[]};let t=V.hosted?.node||e,n=G(t,!0);return{drawers:[...t.querySelectorAll(`.inline-drawer`)].filter(e=>!E(e)||e.closest(`.st-ws-paged-hidden`)||!G(e,n)?!1:!!ia(e)?.toggle),details:[...t.querySelectorAll(`details`)].filter(e=>!k(e,`DETAILS`)||e.closest(`.st-ws-paged-hidden`)||!G(e,n)?!1:!!e.querySelector(`:scope > summary`))}}function W(){let e=V.els?.expandToggle;if(!e)return;let t=V.els?.mobMoreExpand;if(V.activeModule===`worldinfo`){e.hidden=!0,t&&(t.hidden=!0),so();return}let{drawers:n,details:r}=lo(),i=n.length+r.length;if(e.hidden=i===0,t&&(t.hidden=i===0),i===0){so();return}let a=0;for(let e of n)aa(e)||(a+=1);for(let e of r)e.open||(a+=1);let o=a===0;e.classList.toggle(`is-active`,o),e.title=o?`全部折叠`:`全部展开`,e.innerHTML=o?`<i class="fa-solid fa-angles-up"></i><span>折叠</span>`:`<i class="fa-solid fa-angles-down"></i><span>展开</span>`,t&&(t.classList.toggle(`is-active`,o),t.innerHTML=o?`<i class="fa-solid fa-angles-up"></i><span>全部折叠</span>`:`<i class="fa-solid fa-angles-down"></i><span>全部展开</span>`),so()}function uo(){let{drawers:e,details:t}=lo();if(e.length+t.length===0)return;let n=e.some(e=>!aa(e))||t.some(e=>!e.open),r=ea(),i=!1;for(let t of e){B(t,n);let e=t.dataset.btuDrawerKey;e&&(n?Object.hasOwn(r,e)&&(delete r[e],i=!0):(r[e]=!0,i=!0))}for(let e of t)e.open=n;i&&ta(),W(),V.hosted?.node?rl():cc()}function es(e){if(!E(e))return!0;let t=e.tagName.toUpperCase();if([`TEMPLATE`,`SCRIPT`,`STYLE`,`LINK`,`META`,`BR`,`HR`].includes(t)||e.hidden||/_template$/i.test(e.id||``)||e.style.display===`none`)return!0;let n=getComputedStyle(e);return n.display===`none`||n.visibility===`hidden`||e.children.length===0&&e.textContent.trim().length===0}function G(e,t=!0){if(!E(e)||es(e))return!1;if(!t||e.getClientRects().length>0)return!0;if(getComputedStyle(e).display!==`contents`)return!1;for(let t of e.children)if(E(t)&&G(t,!0))return!0;return!1}function K(e){if(!E(e))return e;let t=e,n=0;for(;E(t)&&n<5&&getComputedStyle(t).display===`contents`;){let e=[...t.children].find(e=>E(e)&&!es(e)&&e.classList.contains(`inline-drawer`))||[...t.children].find(e=>E(e)&&!es(e)&&(e.getClientRects().length>0||getComputedStyle(e).display===`contents`));if(!e)break;t=e,n+=1}return t}function ts(e){let t=K(e);return E(t)?t.getBoundingClientRect():{top:0,bottom:0,left:0,right:0}}function q(e,t=36){if(!E(e))return``;let n=e.cloneNode(!0);if(E(n))for(let e of n.querySelectorAll(`.inline-drawer-content, .inline-drawer-icon, button, .menu_button, .right_menu_button, .notes-link, .fa, i, svg, select, input, textarea`))e.remove();let r=String(n.textContent??``).replace(/\s+/g,` `).replace(/[:：]\s*$/,``).trim();return r||(r=String(e.textContent??``).replace(/\s+/g,` `).replace(/[:：]\s*$/,``).trim()),r?r.slice(0,t):``}function ns(e,t=36){if(!E(e))return``;let n=[e.querySelector(`b`),e.querySelector(`strong`),e.querySelector(`h3, h4`),e.querySelector(`span:not(.inline-drawer-icon)`),e];for(let e of n){if(!e)continue;let n=q(e,t);if(n)return n}return``}function J(e,t=`未命名分组`){if(!E(e))return t;let n=e.querySelector(`:scope > .inline-drawer-toggle`);if(n){let e=ns(n,36);if(e)return e}let r=[e.querySelector(`:scope > summary`),e.querySelector(`:scope > .st-set-card-head .st-set-card-h`),e.querySelector(`.st-set-card-h`),e.querySelector(`.st-modern-card-title`),e.querySelector(`:scope > .standoutHeader, :scope > .title_restorable`),e.querySelector(`:scope > h3, :scope > h4`)];for(let e of r){if(!e)continue;let t=q(e,36);if(t)return t}let i=e.querySelector(`.inline-drawer-toggle`);if(i&&i!==n){let e=ns(i,36);if(e)return e}let a=[e.querySelector(`summary`),e.querySelector(`.standoutHeader, h3, h4`)];for(let e of a){if(!e)continue;let t=q(e,36);if(t)return t}return t}function rs(){if(clearTimeout(V.refreshAnchorsTimer),V.refreshAnchorsTimer=0,V.hostedObserver&&(V.hostedObserver.disconnect(),V.hostedObserver=null),V.scrollSpyRaf&&(cancelAnimationFrame(V.scrollSpyRaf),V.scrollSpyRaf=0),V.activeModule===`worldinfo`&&V.onUnmountWorldInfo?.(),V.hosted){let{node:e,origParent:t,origNextSibling:n,iconEl:r,wasPinned:i}=V.hosted;eo(e),i||e.classList.remove(`pinnedOpen`),t&&(n&&n.parentElement===t?t.insertBefore(e,n):t.appendChild(e)),la(e,!1),ca(e,!1),r&&(r.classList.remove(`openIcon`),r.classList.add(`closedIcon`)),V.hosted=null}V.els&&(V.els.stage.innerHTML=``,V.els.stage.classList.remove(`is-worldinfo`,`is-custom`,`is-tt-assistant`)),V.subItems=[],V.activeSubId=null,V.subQuery=``}function is(e,t=G(e,!0)){return E(e)?[...e.querySelectorAll(`.inline-drawer`)].filter(n=>{if(!G(n,t))return!1;let r=n.parentElement?.closest(`.inline-drawer`);if(r&&e.contains(r))return!1;let i=ia(n);return!!(i?.toggle&&q(i.toggle))}):[]}function Y(e,t,{onlyNew:n=!1}={}){let r=is(e),i=ea();r.forEach((e,r)=>{if(n&&e.dataset.btuDrawerKey)return;let a=ra(t,e,r);e.dataset.btuDrawerKey=a,B(e,i[a]!==!0)})}function as(e,{scopeVisible:t=!0,parentLabel:n=``,maxItems:r=24}={}){if(!E(e))return[];let i=[],a=new Set,o=new Set;n&&o.add(n.toLowerCase());let s=(e.classList.contains(`inline-drawer`)?ia(e):null)?.toggle||null,c=e.querySelectorAll(`.inline-drawer, details, .standoutHeader, .title_restorable, .st-set-subhead, h3, h4`);for(let n of c){if(i.length>=r)break;if(!E(n)||n===e||a.has(n)||!G(n,t)||s&&s.contains(n))continue;let c=n.closest(`.inline-drawer`);if(c&&c!==e&&e.contains(c)){if(n!==c)continue;let t=c.parentElement?.closest(`.inline-drawer`);if(t&&t!==e&&e.contains(t))continue}if(n.closest(`button, .menu_button, .right_menu_button, .popup, .st-set-card-head`)||n.classList.contains(`inline-drawer-toggle`))continue;if(!n.classList.contains(`inline-drawer`)){let e=n.closest(`.inline-drawer-toggle`);if(e&&e!==s)continue}let l=n.matches(`h3, h4`)?n.closest(`.standoutHeader, .title_restorable`):null;if(l&&e.contains(l)&&a.has(l)||!n.matches(`.inline-drawer, details, .standoutHeader, .st-set-subhead`)&&n.closest(`.range-block-range`))continue;let u=K(n),d=``;if(n.classList.contains(`inline-drawer`)){let e=ia(n);if(!e?.toggle)continue;d=q(e.toggle,36)}else if(k(n,`DETAILS`)){let e=n.querySelector(`:scope > summary`);if(!e||!G(e,t))continue;d=q(e,36)}else d=q(n,36);if(!d)continue;let f=d.toLowerCase();o.has(f)||(a.add(n),l&&a.add(l),o.add(f),i.push({label:d,el:u}))}return i}function os(e,{id:t,label:n,kind:r=`anchor`,el:i,scopeVisible:a=!0,withSubs:o=!0}){let s=K(i);e.push({primary:{id:t,label:n,kind:r,el:s},subs:o?as(s,{scopeVisible:a,parentLabel:n}).map((e,n)=>({id:`${t}-sub-${n}`,label:e.label,kind:`anchor-sub`,el:e.el})):[]})}function ss(e,t,n=!0){t.length>1&&n&&t.sort((e,t)=>ts(e.primary.el).top-ts(t.primary.el).top);let r=e?[e]:[];for(let e of t)r.push(e.primary,...e.subs);return r}function cs(e,t=G(e,!0)){let n=[],r=e.querySelector(`#UI-Theme-Block`),i=e.querySelector(`#UI-Customization`),a=e.querySelector(`#power-user-options-block`),o=e.querySelector(`#user-settings-block-content`),s=[...e.children].filter(e=>E(e)&&e!==o&&G(e,t));if(s.length>0){let t=!!e.querySelector(`#tauritavern_settings_button`);n.push({id:`us-top`,label:t?`TauriTavern 设置与语言`:`语言、账号与搜索`,kind:`anchor-top`,el:s[0]})}let c=[{el:r,id:`us-theme`,label:`UI 主题与外观`},{el:i,id:`us-char`,label:`角色与其他设置`},{el:a,id:`us-chat`,label:`聊天与消息处理`}];for(let e of c)e.el&&G(e.el,t)&&(e.el.classList.add(`st-ws-sec-block`),e.el.dataset.btuSecTitle=e.label,n.push({id:e.id,label:e.label,kind:`anchor`,el:e.el}),as(e.el,{scopeVisible:t,parentLabel:e.label}).forEach((t,r)=>{n.push({id:`${e.id}-d${r}`,label:t.label,kind:`anchor-sub`,el:t.el})}));return n}function ls(e,t=G(e,!0)){let n=[],r=e.querySelector(`:scope > #tt-assistant`);r&&n.push({id:`af-tt-assistant`,label:`应用助手 (TauriTavern)`,kind:`tt-assistant`,el:r});let i=[{el:e.querySelector(`#ContextSettings`),id:`af-ctx`,label:`上下文模板`},{el:e.querySelector(`#InstructSettingsColumn`),id:`af-inst`,label:`指令模式`},{el:e.querySelector(`#SystemPromptColumn`),id:`af-sys`,label:`系统提示词与停止词`}];i[0].el&&i[0].el.parentElement?.classList.add(`st-ws-stack-cols`);for(let e of i)e.el&&G(e.el,t)&&(e.el.classList.add(`st-ws-sec-block`),e.el.dataset.btuSecTitle=e.label,n.push({id:e.id,label:e.label,kind:`anchor`,el:e.el}),as(e.el,{scopeVisible:t,parentLabel:e.label}).forEach((t,r)=>{n.push({id:`${e.id}-sub${r}`,label:t.label,kind:`anchor-sub`,el:t.el})}));return n}function us(e,t=G(e,!0)){let n={id:`__top__`,label:`预设与采样参数`,kind:`anchor-top`,el:e},r=[],i=new Set,a=new Set([`预设与采样参数`]);is(e,t).forEach((e,n)=>{let o=J(e,`高级参数 ${n+1}`);i.add(e),a.add(o.toLowerCase()),os(r,{id:`ai-sec-${n}`,label:o,el:e,scopeVisible:t})});let o=e.querySelector(`#completion_prompt_manager`);E(o)&&G(o,t)&&(o.classList.add(`st-ws-sec-block`),o.dataset.btuSecTitle=`提示词列表`,i.add(o),a.add(`提示词列表`),os(r,{id:`ai-prompts`,label:`提示词列表`,el:o,scopeVisible:t,withSubs:!1}));let s=e.querySelectorAll(`h4, .standoutHeader`),c=0;for(let e of s){if(!E(e)||!G(e,t)||e.closest(`.inline-drawer, #respective-presets-block, #completion_prompt_manager, #range_block_openai, button, .menu_button, .range-block-range`))continue;let n=q(e,36);n&&!a.has(n.toLowerCase())&&(i.has(e)||(i.add(e),a.add(n.toLowerCase()),os(r,{id:`ai-blk-${++c}`,label:n,el:e,scopeVisible:t,withSubs:!1})))}return ss(n,r,t)}function ds(e,t=G(e,!0)){let n={id:`__top__`,label:`扩展管理与总览`,kind:`anchor-top`,el:e},r=[e.querySelector(`#extensions_settings`),e.querySelector(`#extensions_settings2`)].filter(Boolean);r[0]?.parentElement&&r[0].parentElement!==e&&r[0].parentElement.classList.add(`st-ws-stack-cols`);let i=[],a=new Set,o=0;for(let e of r)if(G(e,t))for(let n of[...e.children]){if(!G(n,t))continue;let e=[...n.children].filter(e=>G(e,t)&&(e.classList.contains(`inline-drawer`)||!!e.querySelector(`:scope > .inline-drawer`)));if((n.classList.contains(`extension_container`)||n.hasAttribute(`script_id`))&&e.length>1)for(let n of e){let e=K(n),r=J(e,``)||J(n,``);if(!r)continue;let s=r.toLowerCase();a.has(s)||(a.add(s),os(i,{id:`ext-${++o}`,label:r,el:e,scopeVisible:t}))}else{let e=K(n),r=J(e,``)||J(n,``);if(!r)continue;let s=r.toLowerCase();if(a.has(s))continue;a.add(s),os(i,{id:`ext-${++o}`,label:r,el:e,scopeVisible:t})}}let s=[n];for(let e of i)s.push(e.primary,...e.subs);return s}function ec(e,t){let n=e?.parentElement;return!E(n)||n===t||!t.contains(n)||n.matches(`form, .drawer-content, .flexFlowColumn.drawer-content`)?e:n.classList.contains(`inline-drawer`)||n.classList.contains(`st-set-card`)||n.querySelectorAll(`:scope > h3, :scope > h4, :scope > .standoutHeader, :scope > .inline-drawer`).length===1&&n.children.length<=6?n:e}function tc(e,t,n=G(e,!0)){let r={id:`__top__`,label:t,kind:`anchor-top`,el:e},i=[],a=is(e,n),o=new Set([String(t||``).toLowerCase()]),s=new Set;a.forEach((e,t)=>{let r=J(e,`分组 ${t+1}`);s.add(e),o.add(r.toLowerCase()),os(i,{id:`gen-sec-${t}`,label:r,el:e,scopeVisible:n})});let c=0,l=e.querySelectorAll(`details, .standoutHeader, .title_restorable, h3, h4`);for(let r of l){if(!E(r)||!G(r,n)||r.closest(`.inline-drawer, button, .menu_button, .right_menu_button, .popup, .range-block-range`)||a.some(e=>e.contains(r)))continue;if(r.matches(`h3, h4`)){let e=r.closest(`.standoutHeader, .title_restorable`);if(e&&s.has(e))continue}let l=k(r,`DETAILS`)?q(r.querySelector(`:scope > summary`),36):q(r,36);if(!l)continue;let u=l.toLowerCase();if(o.has(u)||u===`api`&&t===`API 连接`)continue;let d=k(r,`DETAILS`)?r:ec(r,e);s.has(d)||(s.add(r),s.add(d),o.add(u),os(i,{id:`gen-blk-${++c}`,label:l,el:d,scopeVisible:n,withSubs:d!==r&&!d.matches(`h3, h4`)}))}return i.length===0?[]:ss(r,i,n)}function nc(e){let t=[...e.querySelectorAll(`.st-set-card`)],n=[];return t.forEach((e,t)=>{let r=J(e,`设置分组 ${t+1}`),i=`set-sec-${t}`;n.push({id:i,label:r,kind:t===0?`anchor-top`:`anchor`,el:e}),as(e,{scopeVisible:!0,parentLabel:r}).forEach((e,t)=>{n.push({id:`${i}-sub-${t}`,label:e.label,kind:`anchor-sub`,el:e.el})})}),n}function rc(e,t,n,r=!0){return n===`extensions`?ds(t,r):n===`user-settings`?cs(t,r):n===`formatting`?ls(t,r):n===`ai-config`?us(t,r):n===`generic`?tc(t,H(e).title,r):[]}function ic(e,{scrollSidebar:t=!1,scrollMobTabs:n=!1}={}){if(!e)return;let r=V.activeSubId!==e;V.activeSubId=e;let i=V.els?.subList;if(i){let n=null;for(let t of i.querySelectorAll(`.st-ws-sub-row[data-sub-id]`)){let r=t.dataset.subId===e;t.classList.toggle(`is-active`,r),t.querySelector(`.st-ws-sub-item`)?.classList.toggle(`is-active`,r),r&&(n=t)}t&&r&&n&&n.scrollIntoView?.({block:`nearest`,behavior:`auto`})}let a=V.els?.mobTabs;if(a&&!a.hidden){let t=null;for(let n of a.querySelectorAll(`.st-ws-mob-tab`)){let r=n.dataset.subId===e;n.classList.toggle(`is-active`,r),r&&(t=n)}if(n&&t){let e=t.offsetLeft-(a.clientWidth-t.offsetWidth)/2;a.scrollTo({left:Math.max(0,e),behavior:`smooth`})}}}function ac(e,t){if(e&&e.id===`AdvancedFormatting`){if(e.classList.toggle(`st-ws-mode-tt-assistant`,t),e.classList.toggle(`st-ws-mode-formatting`,!t),V.els?.stage?.classList.toggle(`is-tt-assistant`,t),t){if(e.dataset.ttAssistant!==`assistant`){let t=e.querySelector(`#tt-assistant .ttia-return`);E(t)?t.click():e.dataset.ttAssistant=`assistant`}}else if(e.dataset.ttAssistant===`assistant`){let t=e.querySelector(`#tt-assistant .ttia-advanced`);E(t)?t.click():e.dataset.ttAssistant=`advanced`}}}function oc(e){let t=V.subItems.find(t=>t.id===e);if(!t||!V.els?.stage)return;let n=V.hosted?.node;if(t.kind===`tt-assistant`){no(),ac(n,!0),ic(e,{scrollSidebar:!0,scrollMobTabs:!0});return}n?.id===`AdvancedFormatting`&&n.classList.contains(`st-ws-mode-tt-assistant`)&&(ac(n,!1),Y(n,V.activeModule)),ic(e,{scrollSidebar:!0,scrollMobTabs:!0}),V.scrollSpyLockUntil=Date.now()+480;let r=V.els.stage,i=K(t.el);if(E(i)&&(i.classList.remove(`st-ws-sec-collapsed`),i.closest?.(`.st-ws-sec-collapsed`)?.classList.remove(`st-ws-sec-collapsed`)),ao(i),E(i)){let e=i.classList.contains(`inline-drawer`)?i:i.querySelector(`:scope > .inline-drawer`)||i.querySelector(`.inline-drawer`);E(e)&&(t.hidden||t.groupHidden)&&B(e,!0)}if(to()===`paged`){if(oo(e),E(i)&&i!==n&&(t.kind===`anchor-sub`||i.matches(`h3, h4, .standoutHeader, .title_restorable`))){let e=r.getBoundingClientRect(),t=ts(i);r.scrollTop=Math.max(0,r.scrollTop+(t.top-e.top)-14)}else r.scrollTop=0;W();return}if(t.pinnedTop||!i||i===n){r.scrollTo({top:0,behavior:`smooth`}),W();return}let a=r.getBoundingClientRect(),o=ts(i),s=Math.max(0,r.scrollTop+(o.top-a.top)-14);r.scrollTo({top:s,behavior:`smooth`}),i.classList.remove(`st-ws-anchor-flash`),i.offsetWidth,i.classList.add(`st-ws-anchor-flash`),window.setTimeout(()=>i?.classList?.remove(`st-ws-anchor-flash`),900),W()}function sc(){if(V.scrollSpyRaf=0,!V.mounted||!V.els?.stage||V.subItems.length<2||V.activeModule===`st-ws-favorites`||to()===`paged`||Date.now()<V.scrollSpyLockUntil||V.hosted?.node?.classList.contains(`st-ws-mode-tt-assistant`))return;let e=V.els.stage,t=V.subItems.filter(e=>e.kind!==`tt-assistant`);if(t.length===0)return;if(e.scrollTop<=20){ic(t[0].id,{scrollSidebar:!0,scrollMobTabs:!0});return}if(e.scrollTop+e.clientHeight>=e.scrollHeight-24){ic(t[t.length-1].id,{scrollSidebar:!0,scrollMobTabs:!0});return}let n=e.getBoundingClientRect().top+96,r=t[0].id,i=-1/0;for(let e of t){if(!e.el?.isConnected||!G(e.el,!0))continue;let t=ts(e.el);t.top<=n&&t.top>=i&&(i=t.top,r=e.id)}ic(r,{scrollSidebar:!0,scrollMobTabs:!0})}function cc(){V.scrollSpyRaf||(V.scrollSpyRaf=requestAnimationFrame(sc))}function lc(e,t){if(e.length!==t.length)return!1;for(let n=0;n<e.length;n++)if(e[n].id!==t[n].id||e[n].key!==t[n].key||e[n].label!==t[n].label||e[n].kind!==t[n].kind||e[n].hidden!==t[n].hidden||e[n].el!==t[n].el)return!1;return!0}function uc(){if(V.els?.stage&&V.activeModule!==`st-ws-favorites`&&V.activeModule!==`worldinfo`){if(V.activeModule===`st-ui-settings`){let e=V.els.stage.querySelector(`.st-set-page`);E(e)&&re({scope:e,mode:`custom-settings`,items:V.subItems,setDrawerOpen:B})}else V.hosted?.node&&re({scope:V.hosted.node,mode:V.hosted.mode,items:V.subItems,setDrawerOpen:B})}}function dc(e){let t=K(e?.el);if(!E(t))return;if(t.classList.remove(`st-ws-sec-collapsed`),k(t,`DETAILS`)){t.open=!0;return}let n=t.classList.contains(`inline-drawer`)?t:t.querySelector(`:scope > .inline-drawer`)||t.querySelector(`.inline-drawer`);if(E(n)&&!t.classList.contains(`st-ws-sec-block`)){let e=n.dataset.btuDrawerKey,t=ea();e&&t[e]===!0||B(n,!0)}}function el({preserveScroll:e=!0}={}){if(V.activeModule===`st-ws-favorites`){Q(),il();return}let t=V.els?.stage,n=t?t.scrollTop:0,r=V.subItems.find(e=>e.id===V.activeSubId)?.el??null;if(V.activeModule===`st-ui-settings`){let i=t?.querySelector(`.st-set-page`)||t;b(i);let a=!!t?.classList.contains(`is-paged-mode`);if(a&&no(),V.subItems=p(`st-ui-settings`,nc(t)),uc(),r){let e=V.subItems.find(e=>e.el===r);e&&(V.activeSubId=e.id)}V.subItems.some(e=>e.id===V.activeSubId)||(V.activeSubId=V.subItems.find(e=>!e.hidden&&!e.groupHidden)?.id??V.subItems[0]?.id??null),Q(),oo(V.activeSubId),W(),e&&t&&!a&&(t.scrollTop=n)}else if(V.hosted?.node){let i=V.hosted.node,a=V.hosted.mode,o=!!t?.classList.contains(`is-paged-mode`);if(o&&no(),b(i),V.subItems=p(V.activeModule,rc(V.activeModule,i,a,!0)),uc(),r){let e=V.subItems.find(e=>e.el===r);e&&(V.activeSubId=e.id)}V.subItems.some(e=>e.id===V.activeSubId)||(V.activeSubId=V.subItems.find(e=>!e.hidden&&!e.groupHidden)?.id??V.subItems[0]?.id??null),Q(),oo(V.activeSubId),W(),e&&t&&!o&&(t.scrollTop=n)}}function tl(){let e=V.hosted;if(!e?.node||!e.node.isConnected)return;if(V.activeModule===`st-ws-favorites`){V.activeFavKey&&nd(V.activeFavKey,{preserveHosted:!0});return}let t=e.node,n=e.mode,r=V.activeSubId,i=V.subItems.find(e=>e.id===r)?.el??null,a=!!V.els?.stage?.classList.contains(`is-paged-mode`);a&&no(),n===`extensions`&&Y(t,V.activeModule,{onlyNew:!0});let o=p(V.activeModule,rc(V.activeModule,t,n,!0)),s=!lc(V.subItems,o);if(V.subItems=o,i){let e=V.subItems.find(e=>e.el===i);e&&(V.activeSubId=e.id)}V.subItems.some(e=>e.id===V.activeSubId)||(V.activeSubId=V.subItems.find(e=>!e.hidden&&!e.groupHidden)?.id??V.subItems[0]?.id??null),uc(),s&&Q(),(a||s)&&oo(V.activeSubId),W(),s&&di.delete(V.activeModule)}function nl(e){if(V.hostedObserver&&(V.hostedObserver.disconnect(),V.hostedObserver=null),typeof MutationObserver!=`function`)return;let t=[e.querySelector(`#extensions_settings`),e.querySelector(`#extensions_settings2`)].filter(E);if(t.length===0)return;let n=e=>{if(t.includes(e.target)||E(e.target)&&(e.target.hasAttribute(`script_id`)||e.target.classList.contains(`extension_container`)))return!0;for(let t of[e.addedNodes,e.removedNodes])for(let e of t)if(E(e)&&(e.matches(`.inline-drawer, .inline-drawer-toggle, details, summary, h3, h4, .standoutHeader, [script_id]`)||e.querySelector?.(`.inline-drawer, details, h3, h4, .standoutHeader`)))return!0;return!1},r=new MutationObserver(t=>{V.hosted?.node===e&&V.hosted.mode===`extensions`&&t.some(n)&&rl()});for(let e of t)r.observe(e,{childList:!0,subtree:!0});V.hostedObserver=r}function rl(){clearTimeout(V.refreshAnchorsTimer),V.refreshAnchorsTimer=window.setTimeout(()=>{V.refreshAnchorsTimer=0,tl()},140)}function il(){let e=V.els?.modalRail;if(!e)return;let n=t();e.innerHTML=da().map(e=>{let t=e.id===c,r=t&&n>0?`<em class="st-ws-mbtn-cnt">${n}</em>`:``;return`
            <button type="button" class="st-ws-mbtn${t?` is-fav-mod`:``}${e.id===V.activeModule?` is-active`:``}" data-ws-mod="${T(e.id)}" title="${T(e.title)}">
                <i class="${T(e.icon)}"></i>
                <span>${T(e.title)}</span>
                ${r}
            </button>`}).join(``)}function X(e){e&&U(!1),V.root?.classList.toggle(`is-sub-drawer-open`,!!e)}function al(){return window.innerWidth<=768}function ol(e,n={}){if(!al()||n.target||n.focusKey||n.favKey||n.openPicker)return!1;let r=N();return e===`st-ws-favorites`?r.mobWsFavAutoOpenSub!==!1&&t()>0&&!V.favPickerOpen:e!==`worldinfo`&&!!r.mobWsSettingsAutoOpenSub&&V.subItems.length>1}function Z(){V.ctxMenuEl&&(V.ctxMenuEl.remove(),V.ctxMenuEl=null)}function sl(e){let t=!!e;V.organizing!==t&&(V.organizing=t,t&&(V.hiddenSecOpen=!0),Z(),Q())}function cl(){let e=V.els;if(!e)return;let n=V.activeModule===c,r=n?t()>0:V.subItems.some(e=>!e.pinnedTop);if(!r&&V.organizing&&(V.organizing=!1),e.subCol?.classList.toggle(`is-organizing`,V.organizing),e.favAddBtn&&(e.favAddBtn.hidden=!n,e.favAddBtn.classList.toggle(`is-active`,n&&V.favPickerOpen),e.favAddBtn.title=V.favPickerOpen?`返回收藏项`:`添加更多收藏`,e.favAddBtn.innerHTML=V.favPickerOpen?`<i class="fa-solid fa-check"></i><span>完成</span>`:`<i class="fa-solid fa-plus"></i><span>添加</span>`),e.orgBtn&&(e.orgBtn.hidden=!r,e.orgBtn.classList.toggle(`is-active`,V.organizing),e.orgBtn.title=V.organizing?`完成整理和排序`:`整理和排序目录`,e.orgBtn.innerHTML=V.organizing?`<i class="fa-solid fa-check"></i><span>完成</span>`:`<i class="fa-solid fa-sort"></i><span>整理和排序</span>`),e.orgBar&&(e.orgBar.hidden=!V.organizing),e.orgReset){let t=!n&&w(V.activeModule);e.orgReset.hidden=!t}e.orgHint&&(e.orgHint.textContent=V.subQuery.trim()?`清空筛选后可按住拖动排序`:n?`按住条目拖动排序，点击减号移出收藏`:`按住条目拖动排序（子项在组内排序）`)}function ll(e,{canDrag:t,isHiddenSection:n=!1}){let r=s(V.activeModule,e.key),i=e.kind===`anchor-sub`,a=e.id===V.activeSubId,o=!!e.pinnedTop,c=i?`sub:${e.parentKey}`:`primary`,l=V.organizing&&t&&!o&&!n,u=!o,d=V.organizing&&!o&&!n&&!e.groupHidden,f=n&&!e.groupHidden;return`
        <div class="st-ws-sub-row${i?` is-sub`:``}${a?` is-active`:``}${o?` is-pinned`:``}${n?` is-hidden-item`:``}${r?` is-favorited`:``}${l?` is-draggable`:``}"
             data-sub-id="${T(e.id)}"
             data-item-key="${T(e.key)}"
             data-drag-scope="${T(c)}"${i&&l?` data-drag-item="1"`:``}>
            <button type="button" class="st-ws-sub-item${i?` is-sub`:``}${a?` is-active`:``}" data-sub-id="${T(e.id)}" title="${T(e.label)}">
                <span class="st-ws-sub-label">${T(e.label)}</span>
            </button>
            <div class="st-ws-sub-acts">
                ${u?`<button type="button" class="st-ws-row-act st-ws-act-star${r?` is-on`:``}" data-act="toggle-fav" data-sub-id="${T(e.id)}" title="${r?`取消收藏`:`收藏此分组`}" aria-label="${r?`取消收藏`:`收藏此分组`}">
                               <i class="${r?`fa-solid`:`fa-regular`} fa-star"></i>
                           </button>`:``}
                ${d?`<button type="button" class="st-ws-row-act st-ws-act-hide" data-act="toggle-hide" data-sub-id="${T(e.id)}" title="隐藏并移至底部" aria-label="隐藏并移至底部">
                               <i class="fa-regular fa-eye-slash"></i>
                           </button>`:``}
                ${f?`<button type="button" class="st-ws-row-act st-ws-act-restore" data-act="toggle-hide" data-sub-id="${T(e.id)}" title="恢复显示" aria-label="恢复显示">
                               <i class="fa-regular fa-eye"></i>
                           </button>`:``}
            </div>
        </div>`}function ul(){let e=V.els;if(!e)return;let t=dt(),n=t.length>0;if(e.subCol.hidden=!1,e.subToggle&&(e.subToggle.hidden=!n),e.head?.classList.toggle(`has-mob-tabs`,n),co(),W(),cl(),e.mobTabsWrap&&e.mobTabs){if(e.mobTabsWrap.hidden=!n,n){e.mobTabs.innerHTML=t.map(e=>`
                <button type="button" class="st-ws-mob-tab${!V.favPickerOpen&&e.key===V.activeFavKey?` is-active`:``}" data-fav-key="${T(e.key)}" role="tab" title="${T(e.label)}">
                    <span>${T(e.label)}</span>
                </button>`).join(``);let n=e.mobTabs.querySelector(`.st-ws-mob-tab.is-active`);if(E(n)){let t=n.offsetLeft-(e.mobTabs.clientWidth-n.offsetWidth)/2;e.mobTabs.scrollLeft=Math.max(0,t)}}else e.mobTabs.innerHTML=``}if(!n){e.subList.innerHTML=`<div class="st-ws-sub-empty">暂无收藏项<br>可在右侧直接勾选添加</div>`;return}let r=V.subQuery.trim().toLowerCase(),i=r?t.filter(e=>{let t=H(e.moduleId).title.toLowerCase();return e.label.toLowerCase().includes(r)||t.includes(r)}):t,a=V.organizing&&!r;e.subList.innerHTML=i.length===0?`<div class="st-ws-sub-empty">没有匹配的收藏</div>`:i.map(e=>{let t=H(e.moduleId).title,n=!V.favPickerOpen&&e.key===V.activeFavKey,r=V.organizing?`<div class="st-ws-sub-acts">
                                 <button type="button" class="st-ws-row-act st-ws-act-unfav" data-act="remove-fav" data-fav-key="${T(e.key)}" title="移出收藏" aria-label="移出收藏">
                                     <i class="fa-solid fa-minus"></i>
                                 </button>
                             </div>`:``;return`
                      <div class="st-ws-sub-row is-fav-row is-favorited${n?` is-active`:``}${a?` is-draggable`:``}"
                           data-fav-key="${T(e.key)}"
                           data-item-key="${T(e.key)}"
                           data-drag-scope="fav"${a?` data-drag-item="1"`:``}>
                          <button type="button" class="st-ws-sub-item is-fav-item${n?` is-active`:``}" data-fav-key="${T(e.key)}" title="${T(e.label)} · ${T(t)}">
                              <span class="st-ws-sub-label">${T(e.label)}</span>
                              <span class="st-ws-sub-mod-tag">${T(t)}</span>
                          </button>
                          ${r}
                      </div>`}).join(``)}function Q(){let e=V.els;if(!e)return;if(V.activeModule===`st-ws-favorites`){ul();return}let t=V.subItems.length>1;e.subCol.hidden=!t,e.subToggle&&(e.subToggle.hidden=!t),e.head?.classList.toggle(`has-mob-tabs`,t),co(),W(),cl();let n=V.subItems.filter(e=>!e.hidden&&!e.groupHidden),r=V.subItems.filter(e=>e.hidden||e.groupHidden);if(e.mobTabsWrap&&e.mobTabs){let r=n.length>0?n:V.subItems;if(e.mobTabsWrap.hidden=!t,t){e.mobTabs.innerHTML=r.map(e=>`
                <button type="button" class="st-ws-mob-tab${e.kind===`anchor-sub`?` is-sub`:``}${e.id===V.activeSubId?` is-active`:``}" data-sub-id="${T(e.id)}" role="tab" title="${T(e.label)}">
                    <span>${T(e.label)}</span>
                </button>`).join(``);let t=e.mobTabs.querySelector(`.st-ws-mob-tab.is-active`);if(E(t)){let n=t.offsetLeft-(e.mobTabs.clientWidth-t.offsetWidth)/2;e.mobTabs.scrollLeft=Math.max(0,n)}}else e.mobTabs.innerHTML=``}if(!t){X(!1);return}let i=V.subQuery.trim().toLowerCase(),a=!i;if(i){let t=V.subItems.filter(e=>e.label.toLowerCase().includes(i));e.subList.innerHTML=t.length===0?`<div class="st-ws-sub-empty">没有匹配项</div>`:t.map(e=>ll(e,{canDrag:!1,isHiddenSection:!!(e.hidden||e.groupHidden)})).join(``);return}let o=[],s=null;for(let e of n)e.pinnedTop?(o.push({type:`pinned`,item:e}),s=null):e.kind===`anchor-sub`&&s?s.subs.push(e):(s={type:`group`,primary:e,subs:[]},o.push(s));let c=o.map(e=>{if(e.type===`pinned`)return ll(e.item,{canDrag:!1,isHiddenSection:!1});let t=V.organizing&&a,n=e.subs.length>0?`<div class="st-ws-sub-children" data-parent-key="${T(e.primary.key)}">
                           ${e.subs.map(e=>ll(e,{canDrag:a,isHiddenSection:!1})).join(``)}
                       </div>`:``;return`
                <div class="st-ws-sub-group${e.subs.length>0?` has-subs`:``}"
                     data-group-key="${T(e.primary.key)}"
                     data-item-key="${T(e.primary.key)}"
                     data-drag-scope="primary"${t?` data-drag-item="1"`:``}>
                    ${ll(e.primary,{canDrag:a,isHiddenSection:!1})}
                    ${n}
                </div>`}).join(``);if(r.length>0){let e=r.filter(e=>!e.groupHidden).length,t=V.hiddenSecOpen||V.organizing;c+=`
            <div class="st-ws-hidden-sec${t?` is-open`:``}">
                <button type="button" class="st-ws-hidden-head" data-act="toggle-hidden-sec" aria-expanded="${t?`true`:`false`}">
                    <i class="fa-solid fa-chevron-right st-ws-hidden-arrow"></i>
                    <span>已隐藏</span>
                    <em class="st-ws-hidden-cnt">${e}</em>
                </button>
                <div class="st-ws-hidden-body"${t?``:` hidden`}>
                    ${r.map(e=>ll(e,{canDrag:!1,isHiddenSection:!0})).join(``)}
                </div>
            </div>`}e.subList.innerHTML=c||`<div class="st-ws-sub-empty">暂无目录项</div>`}function dl(e){let t=V.subItems.find(t=>t.id===e);t&&!t.pinnedTop&&(O({moduleId:V.activeModule,itemKey:t.key,label:t.label,kind:t.kind,parentKey:t.parentKey||``}),il(),Q())}function eu(e){let t=V.subItems.find(t=>t.id===e);if(!t||t.pinnedTop||t.groupHidden)return;let n=!t.hidden;de(V.activeModule,t.key,n),n||dc(t),el({preserveScroll:!0})}function tu(e){if(e===`fav`)return dt().map(e=>e.key);if(e===`primary`)return V.subItems.filter(e=>!e.pinnedTop&&!e.hidden&&!e.groupHidden&&e.kind!==`anchor-sub`).map(e=>e.key);if(e.startsWith(`sub:`)){let t=e.slice(4);return V.subItems.filter(e=>!e.hidden&&!e.groupHidden&&e.kind===`anchor-sub`&&e.parentKey===t).map(e=>e.key)}return[]}function nu(e,t){if(e===`fav`){o(t),ul();return}let n=[],r=new Map,i=[];for(let e of V.subItems)e.pinnedTop||e.hidden||e.groupHidden||(e.kind===`anchor-sub`?(r.has(e.parentKey)||r.set(e.parentKey,[]),r.get(e.parentKey).push(e.key)):i.push(e.key));let a=e===`primary`?t:i;for(let i of a){n.push(i);let a=e===`sub:${i}`?t:r.get(i)||[];for(let e of a)n.push(e)}l(V.activeModule,n),el({preserveScroll:!0})}function ru(e,t,n){let r=tu(e),i=r.indexOf(t),a=i+n;if(i<0||a<0||a>=r.length)return;let o=[...r],[s]=o.splice(i,1);o.splice(a,0,s),nu(e,o)}function iu(e,t,n){Z();let r=V.activeModule===c,i=e.dataset.favKey||``,a=e.dataset.subId||``,o=e.dataset.dragScope||``,l=e.dataset.itemKey||``,u=null;if(!r&&(!(u=V.subItems.find(e=>e.id===a))||u.pinnedTop))return;let d=!V.subQuery.trim()&&!(u?.hidden||u?.groupHidden)?tu(o):[],f=d.indexOf(l),p=f>0,m=f>=0&&f<d.length-1,h=[];if(r)h.push({act:`ctx-unfav`,icon:`fa-solid fa-minus`,label:`移出收藏`}),p&&h.push({act:`ctx-up`,icon:`fa-solid fa-arrow-up`,label:`上移`}),m&&h.push({act:`ctx-down`,icon:`fa-solid fa-arrow-down`,label:`下移`}),h.push({act:`ctx-org`,icon:V.organizing?`fa-solid fa-check`:`fa-solid fa-sort`,label:V.organizing?`完成整理`:`整理和排序`});else{let e=s(V.activeModule,u.key);h.push({act:`ctx-fav`,icon:e?`fa-solid fa-star`:`fa-regular fa-star`,label:e?`取消收藏`:`添加到收藏`}),p&&h.push({act:`ctx-up`,icon:`fa-solid fa-arrow-up`,label:`上移`}),m&&h.push({act:`ctx-down`,icon:`fa-solid fa-arrow-down`,label:`下移`}),u.groupHidden||h.push({act:`ctx-hide`,icon:u.hidden?`fa-regular fa-eye`:`fa-regular fa-eye-slash`,label:u.hidden?`恢复显示`:`隐藏并移至底部`}),h.push({act:`ctx-org`,icon:V.organizing?`fa-solid fa-check`:`fa-solid fa-sort`,label:V.organizing?`完成整理`:`整理和排序`})}let g=document.createElement(`div`);g.className=`st-ws-ctx-menu st-shell-root`,g.setAttribute(`role`,`menu`),g.innerHTML=h.map(e=>`
            <button type="button" class="st-ws-ctx-item" data-ctx-act="${e.act}" role="menuitem">
                <i class="${e.icon}"></i>
                <span>${T(e.label)}</span>
            </button>`).join(``),V.root.appendChild(g),V.ctxMenuEl=g;let _=window.innerWidth,v=window.innerHeight,y=g.getBoundingClientRect(),b=Math.max(8,Math.min(t,_-y.width-8)),x=Math.max(8,Math.min(n,v-y.height-8));g.style.left=`${b}px`,g.style.top=`${x}px`,g.addEventListener(`click`,e=>{let t=e.target.closest(`[data-ctx-act]`);if(!t)return;let n=t.dataset.ctxAct;Z(),n===`ctx-fav`?dl(a):n===`ctx-unfav`?rd(i):n===`ctx-hide`?eu(a):n===`ctx-up`?ru(o,l,-1):n===`ctx-down`?ru(o,l,1):n===`ctx-org`&&sl(!V.organizing)})}function au(e){e.addEventListener(`pointerdown`,t=>{if(!V.organizing||V.subQuery.trim()||t.pointerType===`mouse`&&t.button!==0||t.target.closest?.(`.st-ws-row-act, .st-ws-hidden-sec`))return;let n=t.target.closest?.(`.st-ws-sub-row`);if(!n||n.classList.contains(`is-pinned`)||n.classList.contains(`is-hidden-item`))return;let r=n.dataset.dragScope||``;if(!r)return;let i=null,a=null;if(r===`fav`?(i=n,a=e):r===`primary`?(i=n.closest(`.st-ws-sub-group`),a=e):r.startsWith(`sub:`)&&(i=n,a=n.closest(`.st-ws-sub-children`)),!E(i)||!E(a)||!i.dataset.itemKey)return;let o=[...a.children].filter(e=>E(e)&&e.dataset.dragItem===`1`&&e.dataset.dragScope===r);if(o.length<2)return;let s=t.clientX,c=t.clientY,l=t.pointerType!==`mouse`,u=r.startsWith(`sub:`)?a.closest(`.st-ws-sub-group`):null,d=!1,f=!1,p=0,m=0,h=c,g=0,_=0,v=0,y=null,b=null,x=e=>{d&&e.preventDefault()},ee=e=>{if(!b)return;let t=e-g+v/2,n=[...a.children].filter(e=>E(e)&&e!==i&&e!==b&&e.dataset.dragItem===`1`&&e.dataset.dragScope===r);if(n.length===0)return;for(let e of n){let n=e.getBoundingClientRect();if(t<n.top+n.height/2){b.nextElementSibling!==e&&a.insertBefore(b,e);return}}let o=n[n.length-1];o.nextElementSibling!==b&&a.insertBefore(b,o.nextElementSibling)},S=()=>{if(m=0,!d||f)return;let t=e.getBoundingClientRect(),n=0;if(h<t.top+36?n=-Math.ceil((t.top+36-h)/36*9):h>t.bottom-36&&(n=Math.ceil((h-(t.bottom-36))/36*9)),n!==0){let t=e.scrollTop;e.scrollTop+=n,e.scrollTop!==t&&ee(h)}m=requestAnimationFrame(S)},te=t=>{if(d||f)return;d=!0,Z();let n=i.getBoundingClientRect();g=t-n.top,_=n.top,v=n.height,b=document.createElement(`div`),b.className=`st-ws-drag-placeholder${r.startsWith(`sub:`)?` is-sub`:``}`,b.style.height=`${Math.max(30,Math.round(n.height))}px`,y=i.cloneNode(!0),y.classList.add(`st-ws-drag-ghost`),y.style.left=`${Math.round(n.left)}px`,y.style.top=`${Math.round(n.top)}px`,y.style.width=`${Math.round(n.width)}px`,y.style.height=`${Math.round(n.height)}px`,V.root.appendChild(y),a.insertBefore(b,i),i.classList.add(`is-drag-source-hidden`),e.classList.add(`is-drag-sorting`),u?.classList.add(`is-sub-sorting`);try{window.getSelection?.()?.removeAllRanges?.()}catch{}m=requestAnimationFrame(S)},C=t=>{if(f||(f=!0,clearTimeout(p),m&&(cancelAnimationFrame(m),m=0),window.removeEventListener(`pointermove`,w),window.removeEventListener(`pointerup`,ne),window.removeEventListener(`pointercancel`,T),window.removeEventListener(`touchmove`,x,{passive:!1}),!d)||(V.suppressSubClickUntil=Date.now()+260,y?.remove(),y=null,e.classList.remove(`is-drag-sorting`),u?.classList.remove(`is-sub-sorting`),i.classList.remove(`is-drag-source-hidden`),b?.parentElement===a&&(t&&a.insertBefore(i,b),b.remove()),b=null,!t))return;let n=[...a.children].filter(e=>E(e)&&e.dataset.dragItem===`1`&&e.dataset.dragScope===r).map(e=>e.dataset.itemKey).filter(Boolean),s=o.map(e=>e.dataset.itemKey).filter(Boolean);n.length===s.length&&n.some((e,t)=>e!==s[t])&&nu(r,n)},w=e=>{if(h=e.clientY,!d){let t=Math.hypot(e.clientX-s,e.clientY-c);if(l){t>10&&C(!1);return}if(t>=5)te(e.clientY);else return}if(y){let t=e.clientY-g-_;y.style.transform=`translate3d(0, ${Math.round(t)}px, 0)`}ee(e.clientY)},ne=()=>C(!0),T=()=>C(!1);l&&(p=window.setTimeout(()=>te(h),160),window.addEventListener(`touchmove`,x,{passive:!1})),window.addEventListener(`pointermove`,w),window.addEventListener(`pointerup`,ne),window.addEventListener(`pointercancel`,T)})}function ou(e){let t=H(e),n=document.getElementById(e)?.querySelector(`:scope > .drawer-content`);if(!E(n))return[];let r=globalThis.__TAURITAVERN_PANEL_RUNTIME__,i=n.dataset?.ttRuntimeSlotId,a=!!(n.isConnected&&i&&r&&V.hosted?.drawerId!==e&&!n.classList.contains(`openDrawer`));if(a)try{r.setVisible?.(i,!0),r.reconcile?.()}catch{}try{let r=rc(e,n,t.mode,!1);return p(e,r).filter(e=>!e.pinnedTop)}finally{if(a)try{r.setVisible?.(i,!1),r.reconcile?.()}catch{}}}function su(){let e=V.getQuickTools?.()||{tt:[],community:[],topbar:[]},t=[];e.tt.length>0&&t.push({title:`TT 快捷工具`,items:e.tt.map(e=>({moduleId:`st-quick-tt`,itemKey:`qt:tt:${e.key}`,label:e.label,subLabel:`TauriTavern 工具`,icon:e.icon||`fa-solid fa-bolt`,kind:`quick-tool`,toolSource:`tt`,rawToolKey:e.key}))}),e.community.length>0&&t.push({title:`插件快捷菜单`,items:e.community.map(e=>({moduleId:`st-quick-community`,itemKey:`qt:community:${e.key}`,label:e.label,subLabel:`扩展快捷菜单`,icon:e.icon||`fa-solid fa-wand-magic-sparkles`,kind:`quick-tool`,toolSource:`community`,rawToolKey:e.key}))}),e.topbar.length>0&&t.push({title:`第三方顶栏插件`,items:e.topbar.map(e=>({moduleId:`st-quick-topbar`,itemKey:`qt:topbar:${e.key}`,label:e.label,subLabel:`顶栏插件`,icon:e.icon||`fa-solid fa-puzzle-piece`,kind:`quick-tool`,toolSource:`topbar`,rawToolKey:e.key}))}),t.push({title:`快捷入口`,items:[{moduleId:`st-ui-settings`,itemKey:`mod:st-ui-settings`,label:`界面设置（完整页）`,subLabel:`主题、书架、布局与实验项`,icon:`fa-solid fa-gear`,kind:`module`},{moduleId:`worldinfo`,itemKey:`mod:worldinfo`,label:`世界书工作室`,subLabel:`管理世界书与条目`,icon:`fa-solid fa-book-atlas`,kind:`module`}]});let n=[{id:`quick`,label:`TT / 插件 / 快捷`,icon:`fa-solid fa-bolt`,groups:t},{id:`st-ui-settings`,label:`界面设置`,icon:`fa-solid fa-gear`,groups:[{title:`界面设置分组`,items:function(){let e=document.createElement(`div`);return ii(e,{}),p(`st-ui-settings`,nc(e)).filter(e=>!e.pinnedTop)}().map(e=>({moduleId:`st-ui-settings`,itemKey:e.key,label:e.label,subLabel:e.kind===`anchor-sub`?`二级子项`:`设置卡片`,icon:`fa-solid fa-gear`,kind:e.kind,parentKey:e.parentKey||``}))}]}];for(let e of[{id:`extensions-settings-button`,label:`扩展程序`},{id:`user-settings-button`,label:`用户设置`},{id:`ai-config-button`,label:`AI 响应配置`},{id:`sys-settings-button`,label:`API 连接`},{id:`advanced-formatting-button`,label:`AI 回复格式化`}]){let t=ou(e.id);if(t.length===0)continue;let r=H(e.id);n.push({id:e.id,label:e.label,icon:r.icon,groups:[{title:`${e.label}分组`,items:t.map(t=>({moduleId:e.id,itemKey:t.key,label:t.label,subLabel:t.kind===`anchor-sub`?`二级子项`:e.label,icon:r.icon,kind:t.kind,parentKey:t.parentKey||``}))}]})}let r=[`backgrounds-button`,`persona-management-button`,`rightNavHolder`,`WI-SP-button`],i=[];for(let e of r){let t=ou(e);if(t.length===0)continue;let n=H(e);i.push({title:n.title,items:t.map(t=>({moduleId:e,itemKey:t.key,label:t.label,subLabel:t.kind===`anchor-sub`?`${n.title} · 子项`:n.title,icon:n.icon,kind:t.kind,parentKey:t.parentKey||``}))})}return i.length>0&&n.push({id:`others`,label:`其他设置`,icon:`fa-solid fa-ellipsis`,groups:i}),n}function cu(){rs();let e=V.els?.stage;if(!e)return;V.favPickerOpen=!0,V.els.subTitle.textContent=t()>0?`添加收藏项`:`收藏`,e.classList.remove(`is-worldinfo`,`is-custom`,`is-tt-assistant`,`is-paged-mode`);let n=su();n.some(e=>e.id===V.favPickerTab)||(V.favPickerTab=n[0]?.id||`quick`);let r=V.favPickerQuery.trim().toLowerCase(),i=n.find(e=>e.id===V.favPickerTab)||n[0],a=e=>{let t=r?e.items.filter(e=>e.label.toLowerCase().includes(r)||String(e.subLabel||``).toLowerCase().includes(r)):e.items;return t.length===0?``:`
            <div class="st-ws-fp-group">
                <div class="st-ws-fp-group-title">${T(e.title)}</div>
                <div class="st-ws-fp-grid">
                    ${t.map(e=>{let t=s(e.moduleId,e.itemKey),n=T(JSON.stringify({moduleId:e.moduleId,itemKey:e.itemKey,label:e.label,kind:e.kind,parentKey:e.parentKey||``,icon:e.icon||``,toolSource:e.toolSource||``}));return`
                            <button type="button" class="st-ws-fp-card${t?` is-faved`:``}${e.kind===`anchor-sub`?` is-sub`:``}" data-fp-toggle="${n}">
                                <i class="${T(e.icon)} st-ws-fp-ico" aria-hidden="true"></i>
                                <span class="st-ws-fp-info">
                                    <span class="st-ws-fp-name">${T(e.label)}</span>
                                    <span class="st-ws-fp-sub">${T(e.subLabel||``)}</span>
                                </span>
                                <span class="st-ws-fp-star"><i class="${t?`fa-solid`:`fa-regular`} fa-star"></i></span>
                            </button>`}).join(``)}
                </div>
            </div>`},o=r?n.flatMap(e=>e.groups.map(a)).filter(Boolean).join(``):(i?.groups||[]).map(a).filter(Boolean).join(``);e.innerHTML=`
        <div class="st-ws-fp-wrap">
            <div class="st-ws-fp-head">
                <div class="st-ws-fp-head-text">
                    <h3>选择要收藏的设置项与工具</h3>
                    <p>勾选后立即加入左侧「收藏」列表，随时直达；不需要时可在「界面设置」关闭收藏栏。</p>
                </div>
                <input type="search" class="st-ws-fp-search" placeholder="搜索可收藏的设置、扩展或工具…" value="${T(V.favPickerQuery)}" autocomplete="off" spellcheck="false">
            </div>
            <div class="st-ws-fp-tabs" role="tablist">
                ${n.map(e=>`
                    <button type="button" class="st-ws-fp-tab${!r&&e.id===V.favPickerTab?` is-active`:``}" data-fp-tab="${T(e.id)}" role="tab">
                        <i class="${T(e.icon)}" aria-hidden="true"></i>
                        <span>${T(e.label)}</span>
                    </button>`).join(``)}
            </div>
            <div class="st-ws-fp-body">
                ${o||`<div class="st-ws-sub-empty">没有找到匹配的可收藏项</div>`}
            </div>
        </div>`;let c=e.querySelector(`.st-ws-fp-search`);c&&c.addEventListener(`input`,()=>{V.favPickerQuery=c.value;let e=c.selectionStart??c.value.length;cu();let t=V.els?.stage?.querySelector(`.st-ws-fp-search`);if(t){t.focus();try{t.setSelectionRange(e,e)}catch{}}}),ul(),W()}function lu(e){rs();let t=V.els?.stage;if(!t)return;t.classList.remove(`is-worldinfo`,`is-custom`,`is-tt-assistant`,`is-paged-mode`);let n=H(e.moduleId),r=e.icon||n.icon||`fa-solid fa-bolt`,i=e.itemKey.replace(/^qt:(tt|community|topbar):/,``),a=e.kind===`module`&&e.moduleId===`worldinfo`;t.innerHTML=`
        <div class="st-ws-fav-tool-card">
            <div class="st-ws-fav-tool-ico"><i class="${T(r)}"></i></div>
            <h3>${T(e.label)}</h3>
            <p>${a?`点击下方按钮直接打开世界书工作室`:`来自 ${T(n.title)}，点击立即打开对应面板或执行操作`}</p>
            <div class="st-ws-fav-empty-acts">
                ${a?`<button type="button" class="st-btn st-btn-primary" data-fav-jump="worldinfo">
                               <i class="fa-solid fa-book-atlas"></i><span>打开世界书</span>
                           </button>`:`<button type="button" class="st-btn st-btn-primary" data-act="fav-run-tool" data-tool-src="${T(e.toolSource||``)}" data-tool-key="${T(i)}" data-tool-label="${T(e.label)}">
                               <i class="fa-solid fa-arrow-up-right-from-square"></i><span>立即打开</span>
                           </button>`}
                <button type="button" class="st-btn st-btn-ghost" data-act="remove-fav" data-fav-key="${T(e.key)}">
                    <i class="fa-solid fa-minus"></i><span>移出收藏</span>
                </button>
            </div>
        </div>`,W()}function uu(e){let t=V.els?.stage;if(!t)return null;let n=H(e.moduleId),r=t.querySelector(`:scope > .st-ws-fav-banner`);return r||(r=document.createElement(`div`),r.className=`st-ws-fav-banner`,t.prepend(r)),r.innerHTML=`
        <span class="st-ws-fav-origin">
            <i class="${T(n.icon)}" aria-hidden="true"></i>
            <span>来自 ${T(n.title)}</span>
        </span>
        <button type="button" class="st-btn st-btn-ghost st-ws-fav-goto" data-act="fav-goto-mod" data-mod-id="${T(e.moduleId)}" data-item-key="${T(e.itemKey)}">
            <span>查看完整页面</span>
            <i class="fa-solid fa-arrow-right"></i>
        </button>`,r}function du(e){let t=V.els?.stage;if(!t)return;let n=H(e.moduleId),r=t.querySelector(`:scope > .st-ws-fav-missing`);r||(r=document.createElement(`div`),r.className=`st-ws-fav-missing`,t.appendChild(r)),r.innerHTML=`
        <p>当前未找到「${T(e.label)}」，所属扩展可能未启用或当前模式下暂不显示。</p>
        <div class="st-ws-fav-empty-acts">
            <button type="button" class="st-btn st-btn-ghost" data-act="fav-goto-mod" data-mod-id="${T(e.moduleId)}" data-item-key="${T(e.itemKey)}">
                <i class="${T(n.icon)}"></i><span>前往${T(n.title)}</span>
            </button>
            <button type="button" class="st-btn st-btn-ghost" data-act="remove-fav" data-fav-key="${T(e.key)}">
                <i class="fa-solid fa-minus"></i><span>移出收藏</span>
            </button>
        </div>`}function ed(e){let t=H(e).mode,n=document.getElementById(e),r=n?.querySelector(`:scope > .drawer-content`),i=n?.querySelector(`:scope > .drawer-toggle .drawer-icon`);if(!r)return null;let a=r.classList.contains(`pinnedOpen`);return V.hosted={drawerId:e,node:r,origParent:r.parentElement,origNextSibling:r.nextSibling,iconEl:i,wasPinned:a,mode:t},V.els.stage.appendChild(r),r.classList.add(`pinnedOpen`,`st-ws-hosted`),la(r,!0),ca(r,!0),t===`extensions`?(r.classList.add(`st-ws-mode-ext`),Y(r,e),nl(r)):t===`user-settings`?(r.classList.add(`st-ws-mode-user-settings`),Y(r,e)):t===`formatting`?(r.classList.add(`st-ws-mode-formatting`),r.dataset.ttAssistant===`assistant`&&ac(r,!1),Y(r,e)):t===`ai-config`?(r.classList.add(`st-ws-mode-ai-config`),Y(r,e)):(r.classList.add(`st-ws-mode-flat`),Y(r,e)),r}function td(e,t,n,r){let i=V.els?.stage;if(!i||!e||!n)return;no(),i.classList.add(`is-paged-mode`);let a=K(n.el);ao(a);let o=e=>E(e)&&(e.matches(`.inline-drawer, details, .st-ws-sec-block, .st-set-card`)||e.id===`completion_prompt_manager`||!e.matches(`h3, h4, .standoutHeader, .title_restorable`)),s=a,c=!1;if(n.kind===`anchor-sub`&&!o(a)){let e=r.indexOf(n);for(let t=e-1;t>=0;t--)if(r[t].kind!==`anchor-sub`){s=K(r[t].el),c=!0;break}}if(E(s)&&s!==e&&e.contains(s)){if(o(s))ro(e,s);else for(let t of e.querySelectorAll(`.inline-drawer, details, .st-ws-sec-block, #completion_prompt_manager`))E(t)&&!t.contains(s)&&t.classList.add(`st-ws-paged-hidden`);let t=s.classList.contains(`inline-drawer`)?s:s.querySelector(`:scope > .inline-drawer`)||s.querySelector(`.inline-drawer`);E(t)&&!s.classList.contains(`st-ws-sec-block`)&&B(t,!0)}if(c&&E(a)&&a!==e){let e=i.getBoundingClientRect(),t=ts(a);i.scrollTop=Math.max(0,i.scrollTop+(t.top-e.top)-18)}else i.scrollTop=0}function nd(e,{preserveHosted:t=!1}={}){let n=dt();if(n.length===0){V.activeFavKey=null,cu();return}V.favPickerOpen=!1;let r=n.find(t=>t.key===e)||n[0];if(V.activeFavKey=r.key,V.els.subTitle.textContent=r.label,cl(),V.els.subList)for(let e of V.els.subList.querySelectorAll(`.st-ws-sub-row[data-fav-key]`)){let t=e.dataset.favKey===r.key;e.classList.toggle(`is-active`,t),e.querySelector(`.st-ws-sub-item`)?.classList.toggle(`is-active`,t)}if(V.els.mobTabs)for(let e of V.els.mobTabs.querySelectorAll(`.st-ws-mob-tab[data-fav-key]`))e.classList.toggle(`is-active`,e.dataset.favKey===r.key);let i=V.els.stage;if(V.els?.stage?.querySelector(`:scope > .st-ws-fav-missing`)?.remove(),r.kind===`quick-tool`||r.kind===`module`&&r.moduleId===`worldinfo`){lu(r);return}if(r.moduleId===`st-ui-settings`){rs(),i.classList.add(`is-custom`),uu(r);let e=document.createElement(`div`);e.className=`st-ws-fav-custom-host`,i.appendChild(e);let t=r.kind===`module`,n=()=>{if(t){i.scrollTop=0;return}let n=p(`st-ui-settings`,nc(e)),a=n.find(e=>e.key===r.itemKey)||n.find(e=>e.label.toLowerCase()===r.label.toLowerCase());if(!a){e.classList.add(`st-ws-paged-hidden`),du(r);return}D(r.moduleId,r.itemKey,a.label);let o=a.el?.closest?.(`.st-set-card`)||a.el;for(let t of e.querySelectorAll(`.st-set-card`))t.classList.toggle(`st-ws-paged-hidden`,t!==o);if(a.kind===`anchor-sub`&&E(a.el)){let e=i.getBoundingClientRect(),t=ts(a.el);i.scrollTop=Math.max(0,i.scrollTop+(t.top-e.top)-18)}else i.scrollTop=0};ii(e,{onSkinChange:()=>V.onSkinChange?.(),onRerender:n,onClearLocalCache:na,onOpenModule:e=>tf(e,{forceOpen:!0})}),n(),W();return}if(i.classList.remove(`is-custom`,`is-worldinfo`,`is-tt-assistant`),t&&V.hosted?.drawerId===r.moduleId&&V.hosted.node?.isConnected)uu(r),no(),V.hosted.mode===`extensions`&&Y(V.hosted.node,r.moduleId,{onlyNew:!0});else{if(rs(),uu(r),!ed(r.moduleId)){du(r),W();return}r.moduleId===`WI-SP-button`&&_()}let a=V.hosted.node,o=V.hosted.mode,s=p(r.moduleId,rc(r.moduleId,a,o,!0)),c=s.find(e=>e.key===r.itemKey)||s.find(e=>e.label.toLowerCase()===r.label.toLowerCase());c?(D(r.moduleId,r.itemKey,c.label),td(a,o,c,s),W()):(a.classList.add(`st-ws-paged-hidden`),du(r),W())}function rd(e){if(!e)return;let t=dt().findIndex(t=>t.key===e);ne(e),il();let n=dt();n.length===0?(V.activeFavKey=null,V.organizing=!1,cu()):V.favPickerOpen?cu():V.activeFavKey===e?(V.activeFavKey=(n[Math.min(t,n.length-1)]||n[0]).key,ul(),nd(V.activeFavKey)):ul()}function id(e={}){X(!1),V.els.head.hidden=!1,V.favPickerQuery=``;let t=dt();if(t.length===0||e.openPicker){V.activeFavKey=t[0]?.key??null,cu();return}V.favPickerOpen=!1;let n=(e.favKey&&t.some(t=>t.key===e.favKey)?e.favKey:null)||(V.activeFavKey&&t.some(e=>e.key===V.activeFavKey)?V.activeFavKey:null)||t[0].key;V.activeFavKey=n,ul(),nd(n)}function ad(e,t){for(let n=t.length-1;n>=0;n--){let r=t[n];if(r.el&&(r.el===e||r.el.contains(e)))return r.kind===`anchor-sub`?{outline:t.slice(0,n).reverse().find(e=>e.kind!==`anchor-sub`)?.label||r.label,subOutline:r.label}:{outline:r.label,subOutline:``}}for(let n=t.length-1;n>=0;n--){let r=t[n];if(r.el&&r.kind!==`anchor-top`&&r.el.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_FOLLOWING)return r.kind===`anchor-sub`?{outline:t.slice(0,n).reverse().find(e=>e.kind!==`anchor-sub`)?.label||r.label,subOutline:r.label}:{outline:r.label,subOutline:``}}return{outline:t[0]?.label||``,subOutline:``}}function od(){let e=H(`st-ui-settings`),t=document.createElement(`div`);ii(t,{});let n=[{moduleId:`st-ui-settings`,moduleTitle:e.title,moduleIcon:e.icon,outlineTitle:e.title,subOutlineTitle:``,title:e.title,desc:ci[`st-ui-settings`]||``,level:`module`,targetId:``,targetText:e.title,outlineText:``}];for(let r of t.querySelectorAll(`.st-set-card`)){let t=J(r,``);t&&n.push({moduleId:`st-ui-settings`,moduleTitle:e.title,moduleIcon:e.icon,outlineTitle:t,subOutlineTitle:``,title:t,desc:q(r.querySelector(`.st-set-card-desc`),80),level:`outline`,targetId:``,targetText:t,outlineText:t});let i=``;for(let a of r.querySelectorAll(`.st-set-subhead, .st-set-row`)){if(a.classList.contains(`st-set-subhead`)){(i=q(a,40))&&n.push({moduleId:`st-ui-settings`,moduleTitle:e.title,moduleIcon:e.icon,outlineTitle:t,subOutlineTitle:i,title:i,desc:`${e.title} · ${t}`,level:`sub-outline`,targetId:``,targetText:i,outlineText:i});continue}let r=q(a.querySelector(`.st-set-row-t`),48),o=q(a.querySelector(`.st-set-row-s`),90);r&&n.push({moduleId:`st-ui-settings`,moduleTitle:e.title,moduleIcon:e.icon,outlineTitle:t,subOutlineTitle:i,title:r,desc:o,level:`setting`,targetId:``,targetText:r,outlineText:i||t})}}return n}function sd(e){let t=H(e),n=[{moduleId:e,moduleTitle:t.title,moduleIcon:t.icon,outlineTitle:t.title,subOutlineTitle:``,title:t.title,desc:ci[e]||``,level:`module`,targetId:``,targetText:t.title,outlineText:``}],r=document.getElementById(e)?.querySelector(`:scope > .drawer-content`);if(!E(r))return n;let i=globalThis.__TAURITAVERN_PANEL_RUNTIME__,a=r.dataset?.ttRuntimeSlotId,o=!!(r.isConnected&&a&&i&&V.hosted?.drawerId!==e&&!r.classList.contains(`openDrawer`));if(o)try{i.setVisible?.(a,!0),i.reconcile?.()}catch{}try{let i=rc(e,r,t.mode,!1),a=new Set,o=e=>{let t=`${e.level}::${e.title.toLowerCase()}::${e.outlineTitle.toLowerCase()}`;a.has(t)||(a.add(t),n.push(e))};for(let n of i){if(!n.label||n.id===`__top__`)continue;let r=ad(n.el,i),a=n.kind===`anchor-sub`;o({moduleId:e,moduleTitle:t.title,moduleIcon:t.icon,outlineTitle:a?r.outline||t.title:n.label,subOutlineTitle:a?n.label:``,title:n.label,desc:a?`${t.title} · ${r.outline}`:t.title,level:a?`sub-outline`:`outline`,targetId:n.el?.id||``,targetText:n.label,outlineText:n.label})}let s=r.querySelectorAll(`label.checkbox_label, label[for], .range-block-title, .inline-drawer-toggle, h3, h4, summary, select[id], .menu_button[id], button[id], input[placeholder]`);for(let n of s){if(!E(n)||es(n)||n.closest(`.popup, dialog`))continue;let a=``,s=n.id||``;if(k(n,`SELECT`)){let e=n.getAttribute(`aria-labelledby`),t=e?document.getElementById(e):null;a=t?q(t,48):n.getAttribute(`title`)||``}else k(n,`INPUT`)?a=n.getAttribute(`placeholder`)||n.getAttribute(`aria-label`)||n.getAttribute(`title`)||``:(a=q(n,48),!s&&k(n,`LABEL`)&&n.htmlFor&&(s=n.htmlFor));if(!(a=String(a||``).trim())||a.length<2||/^[\d\s.%+\-/*]+$/.test(a))continue;let c=ad(n,i),l=k(n,`LABEL`)&&n.htmlFor?r.querySelector(`[data-for="${CSS.escape(n.htmlFor)}"]`):null,u=l?q(l,90):``;o({moduleId:e,moduleTitle:t.title,moduleIcon:t.icon,outlineTitle:c.outline||t.title,subOutlineTitle:c.subOutline||``,title:a,desc:u,level:`setting`,targetId:s,targetText:a,outlineText:c.subOutline||c.outline||``})}}finally{if(o)try{i.setVisible?.(a,!1),i.reconcile?.()}catch{}}return n}function cd(){let e=[],t=da();for(let n of t){if(n.id===`st-ws-favorites`)continue;if(di.has(n.id)){e.push(...di.get(n.id));continue}let t;n.id===`worldinfo`?(t=[{moduleId:`worldinfo`,moduleTitle:n.title,moduleIcon:n.icon,outlineTitle:n.title,subOutlineTitle:``,title:n.title,desc:ci.worldinfo,level:`module`,targetId:``,targetText:n.title,outlineText:``}],document.getElementById(`WI-SP-button`)&&t.push(...sd(`WI-SP-button`))):t=n.id===`st-ui-settings`?od():sd(n.id),di.set(n.id,t),e.push(...t)}return e}function ld(e,t=12){let n=String(e??``).trim().toLowerCase();if(!n)return[];let r=n.split(/\s+/).filter(Boolean);if(r.length===0)return[];let i=cd(),a=[],o=new Set;for(let e of i){let t=e.title.toLowerCase(),i=`${e.outlineTitle} ${e.subOutlineTitle}`.toLowerCase(),s=e.moduleTitle.toLowerCase(),c=`${t} ${i} ${s} ${(e.desc||``).toLowerCase()}`;if(!r.every(e=>c.includes(e)))continue;let l=`${e.moduleId}::${t}::${e.outlineTitle.toLowerCase()}`;if(o.has(l))continue;o.add(l);let u=0;t===n?u+=160:t.startsWith(n)?u+=110:t.includes(n)?u+=80:r.every(e=>t.includes(e))?u+=55:i.includes(n)||s.includes(n)?u+=35:u+=15,e.level===`module`?u+=28:e.level===`outline`?u+=20:e.level===`sub-outline`&&(u+=14),a.push({item:e,score:u})}return a.sort((e,t)=>t.score-e.score||e.item.title.length-t.item.title.length),a.slice(0,t).map(e=>e.item)}function ud(e,t){if(!t||!e)return null;if(t.targetId){let n=document.getElementById(t.targetId);if(n&&e.contains(n))return n}let n=String(t.targetText||``).trim().toLowerCase();if(!n)return null;let r=e.querySelectorAll(`.st-set-row, .st-set-card-h, .st-set-subhead, .inline-drawer-toggle, .standoutHeader, .title_restorable, h3, h4, summary, label.checkbox_label, label[for], .range-block-title, .menu_button, button, select[aria-labelledby]`),i=null;for(let e of r){if(!E(e)||es(e))continue;let t=(e.classList.contains(`st-set-row`)?q(e.querySelector(`.st-set-row-t`),60):q(e,60)).toLowerCase();if(t){if(t===n)return e;!i&&t.includes(n)&&(i=e)}}return i}function dd(e){if(!V.mounted||!V.els?.stage||!e)return!1;let t=V.els.stage,n=V.hosted?.node;if(n?.id===`AdvancedFormatting`&&n.classList.contains(`st-ws-mode-tt-assistant`)&&(String(e.outlineText||e.targetText).includes(`应用助手`)||(ac(n,!1),Y(n,V.activeModule),tl())),e.level===`outline`||e.level===`sub-outline`){let t=String(e.targetText||e.outlineText||``).toLowerCase(),n=V.subItems.find(e=>e.label.toLowerCase()===t)||V.subItems.find(e=>e.label.toLowerCase().includes(t));if(n)return oc(n.id),!0}let r=ud(t,e);if(!r&&e.outlineText){let t=V.subItems.find(t=>t.label.toLowerCase()===e.outlineText.toLowerCase());if(t)return oc(t.id),!0}if(!r)return!1;ao(r);let i=K(r.closest(`.st-set-row, .range-block, .inline-drawer-toggle, .title_restorable, .standoutHeader`)||r),a=V.subItems.find(e=>e.el&&(e.el===i||e.el.contains(i)))||V.subItems.find(t=>e.outlineText&&t.label.toLowerCase()===e.outlineText.toLowerCase())||V.subItems[0];to()===`paged`&&a&&oo(a.id),a&&ic(a.id,{scrollSidebar:!0,scrollMobTabs:!0}),W(),V.scrollSpyLockUntil=Date.now()+650;let o=t.getBoundingClientRect(),s=ts(i),c=Math.max(0,t.scrollTop+(s.top-o.top)-24);return t.scrollTo({top:c,behavior:`smooth`}),i.classList.remove(`st-ws-anchor-flash`),i.offsetWidth,i.classList.add(`st-ws-anchor-flash`),window.setTimeout(()=>i?.classList?.remove(`st-ws-anchor-flash`),1100),!0}function ef(){if(document.body.classList.contains(`st-shelf-open`))return``;let e=f();if(!e)return``;let t=Number(e.characterId),n=Number.isInteger(t)&&t>=0?e.characters?.[t]:null,r=String(n?.data?.extensions?.world??``).trim();if(r)return r;let i=String(e.chatMetadata?.world_info??``).trim();if(i)return i;let a=n?.avatar?String(n.avatar).replace(/\.[^.]+$/,``):``,o=e.worldInfo?.charLore;if(a&&Array.isArray(o)){let e=o.find(e=>e?.name===a),t=Array.isArray(e?.extraBooks)?String(e.extraBooks[0]??``).trim():``;if(t)return t}return``}function tf(e,t={}){if(!V.mounted||e!==`st-ws-favorites`&&e!==`worldinfo`&&e!==`st-ui-settings`&&!a.has(e))return;if(V.activeModule===e&&!t.forceOpen&&!t.bookName&&!t.target&&!t.favKey&&!t.focusKey){$();return}if(Z(),V.organizing=!1,V.hiddenSecOpen=!1,V.favPickerOpen=!1,e===`WI-SP-button`){if(rs(),document.body.classList.add(`st-ws-open`),tt(),sa(),V.root.classList.add(`is-open`),V.root.setAttribute(`aria-hidden`,`false`),nf(t),t.focusKey){let e=V.subItems.find(e=>e.key===t.focusKey);e&&oc(e.id)}else t.target&&window.setTimeout(()=>dd(t.target),40);return}rs(),V.activeModule=e;let n=H(e);if(V.els.modTitle.textContent=n.title,V.els.subTitle.textContent=n.title,V.els.subSearch.value=``,V.subQuery=``,U(!1),document.body.classList.add(`st-ws-open`),tt(),sa(),V.root.classList.add(`is-open`),V.root.setAttribute(`aria-hidden`,`false`),e===`st-ws-favorites`)id(t),X(ol(c,t));else if(e===`worldinfo`){V.els.subCol.hidden=!0,V.els.subToggle&&(V.els.subToggle.hidden=!0),V.els.mobTabsWrap&&(V.els.mobTabsWrap.hidden=!0),V.els.layoutToggle&&(V.els.layoutToggle.hidden=!0),V.els.head.classList.remove(`has-mob-tabs`),X(!1),V.els.head.hidden=!0,V.els.stage.classList.add(`is-worldinfo`);let e=t.bookName||ef();V.onMountWorldInfo?.(V.els.stage,{bookName:e,onOpenLegacy:()=>nf(),onClose:()=>$()})}else if(e===`st-ui-settings`){X(!1),V.els.head.hidden=!1,V.els.stage.classList.add(`is-custom`);let e=()=>{let e=V.activeSubId;V.subItems=p(`st-ui-settings`,nc(V.els.stage)),uc(),V.activeSubId=V.subItems.some(t=>t.id===e)?e:V.subItems.find(e=>!e.hidden&&!e.groupHidden)?.id??V.subItems[0]?.id??null,Q(),oo(V.activeSubId)};ii(V.els.stage,{onSkinChange:()=>V.onSkinChange?.(),onRerender:e,onClearLocalCache:na,onOpenModule:e=>tf(e,{forceOpen:!0})}),e(),V.els.stage.scrollTop=0,X(ol(`st-ui-settings`,t))}else X(!1),V.els.head.hidden=!1,rf(e,n.mode),X(ol(e,t));if(il(),W(),t.focusKey&&e!==`worldinfo`&&e!==`st-ws-favorites`){let e=V.subItems.find(e=>e.key===t.focusKey);e&&window.setTimeout(()=>oc(e.id),20)}else t.target&&e!==`worldinfo`&&e!==`st-ws-favorites`&&window.setTimeout(()=>dd(t.target),30);V.onStateChange?.(V.activeModule)}function nf(e={}){rs(),V.activeModule=`WI-SP-button`,V.els.head.hidden=!1,V.els.modTitle.textContent=`世界书 · 全局设置`,V.els.subTitle.textContent=`世界书 · 全局设置`,rf(`WI-SP-button`,`generic`),X(ol(`WI-SP-button`,e)),_(),il(),V.onStateChange?.(`worldinfo`)}function rf(e,t){let n=document.getElementById(e),r=n?.querySelector(`:scope > .drawer-content`),i=n?.querySelector(`:scope > .drawer-toggle .drawer-icon`);if(!r)return;let a=r.classList.contains(`pinnedOpen`);V.hosted={drawerId:e,node:r,origParent:r.parentElement,origNextSibling:r.nextSibling,iconEl:i,wasPinned:a,mode:t},V.els.stage.appendChild(r),r.classList.add(`pinnedOpen`,`st-ws-hosted`),la(r,!0),ca(r,!0),i&&(i.classList.remove(`closedIcon`),i.classList.add(`openIcon`));let o=[];t===`extensions`?(r.classList.add(`st-ws-mode-ext`),Y(r,V.activeModule),o=ds(r),nl(r)):t===`user-settings`?(r.classList.add(`st-ws-mode-user-settings`),Y(r,V.activeModule),o=cs(r)):t===`formatting`?(r.querySelector(`:scope > #tt-assistant`)?ac(r,!0):(r.classList.add(`st-ws-mode-formatting`),Y(r,V.activeModule)),o=ls(r)):t===`ai-config`?(r.classList.add(`st-ws-mode-ai-config`),Y(r,V.activeModule),o=us(r)):t===`generic`?(r.classList.add(`st-ws-mode-flat`),Y(r,V.activeModule),o=tc(r,H(V.activeModule).title)):(r.classList.add(`st-ws-mode-flat`),o=[]),V.subItems=p(V.activeModule,o),uc(),V.activeSubId=V.subItems.find(e=>!e.hidden&&!e.groupHidden)?.id??V.subItems[0]?.id??null,Q(),oo(V.activeSubId),W(),V.els.stage.scrollTop=0,di.delete(V.activeModule),r.id===`right-nav-panel`&&r.querySelector(`#rm_print_characters_block`)?.dispatchEvent(new Event(`scroll`))}function $(){V.mounted&&V.activeModule&&(Z(),V.organizing=!1,X(!1),tr(),U(!1),rs(),V.activeModule=null,document.body.classList.remove(`st-ws-open`),tt(),V.root.classList.remove(`is-open`),V.root.setAttribute(`aria-hidden`,`true`),V.onStateChange?.(null))}function af(){return V.activeModule}function of(){return!!V.activeModule}function sf(){return!V.mounted||!V.activeModule?!1:V.ctxMenuEl?(Z(),!0):nr()?!0:V.els?.mobMoreMenu&&!V.els.mobMoreMenu.hidden?(U(!1),!0):V.root?.classList.contains(`is-sub-drawer-open`)?V.organizing?(sl(!1),!0):(X(!1),!0):(V.activeModule===`worldinfo`&&e()||$(),!0)}function cf(e,t){let n=e=>{let t=Math.max(176,Math.min(380,Math.round(e)));return V.root&&V.root.style.setProperty(`--st-ws-sub-w`,`${t}px`),t};n(N().wsSubWidth),e.addEventListener(`pointerdown`,r=>{r.preventDefault(),e.classList.add(`is-dragging`),e.setPointerCapture?.(r.pointerId);let i=t.getBoundingClientRect().left,a=N().wsSubWidth,o=e=>{a=n(e.clientX-i)},s=()=>{e.classList.remove(`is-dragging`),window.removeEventListener(`pointermove`,o),window.removeEventListener(`pointerup`,s),j(`wsSubWidth`,a)};window.addEventListener(`pointermove`,o),window.addEventListener(`pointerup`,s)})}function lf({onStateChange:e,onMountWorldInfo:n,onUnmountWorldInfo:r,onSkinChange:i,getQuickTools:a,triggerQuickTool:o}={}){if(V.mounted||document.getElementById(ai))return;V.mounted=!0,!y()||R||ui||(ui=rt(()=>import(`/scripts/drawers.js`).then(e=>{R=e}),[],import.meta.url).catch(()=>{})),sa(),window.addEventListener(`tt-window-changed`,sa),window.addEventListener(`resize`,sa,{passive:!0}),V.onStateChange=e??null,V.onMountWorldInfo=n??null,V.onUnmountWorldInfo=r??null,V.onSkinChange=i??null,V.getQuickTools=a??null,V.triggerQuickTool=o??null;let s=document.createElement(`div`);s.id=ai,s.className=`st-shell-root`,s.setAttribute(`aria-hidden`,`true`),s.innerHTML=`
        <div class="st-ws-backdrop"></div>
        <div class="st-ws-shell" role="dialog" aria-label="设置">
            <aside class="st-ws-mrail" aria-label="功能模块切换"></aside>
            <div class="st-ws-sub-veil"></div>
            <aside class="st-ws-sub" hidden>
                <div class="st-ws-sub-head">
                    <div class="st-ws-sub-head-row">
                        <span class="st-ws-mod-title"></span>
                        <div class="st-ws-sub-head-acts">
                            <button type="button" class="st-ws-org-btn st-ws-fav-add-btn" data-act="toggle-fav-picker" title="添加更多收藏" hidden>
                                <i class="fa-solid fa-plus"></i>
                                <span>添加</span>
                            </button>
                            <button type="button" class="st-ws-org-btn" data-act="toggle-org" title="整理和排序目录" hidden>
                                <i class="fa-solid fa-sort"></i>
                                <span>整理和排序</span>
                            </button>
                            <button type="button" class="st-icon-btn st-ws-sub-close" data-act="close-sub" title="收起目录">
                                <i class="fa-solid fa-xmark"></i>
                            </button>
                        </div>
                    </div>
                    <input type="search" class="st-ws-sub-search" placeholder="筛选分组…" autocomplete="off" spellcheck="false">
                    <div class="st-ws-org-bar" hidden>
                        <span class="st-ws-org-hint">拖动排序、收藏或隐藏</span>
                        <button type="button" class="st-ws-org-reset" data-act="reset-org" title="恢复当前页面默认顺序与显示" hidden>重置</button>
                    </div>
                </div>
                <div class="st-ws-sub-list"></div>
                <div class="st-col-resizer st-ws-sub-resizer" title="拖动调整目录宽度" aria-hidden="true"><span></span></div>
            </aside>
            <section class="st-ws-main">
                <header class="st-ws-head">
                    <div class="st-ws-head-left">
                        <button type="button" class="st-icon-btn st-ws-sub-toggle" data-act="toggle-sub" title="打开分组目录" hidden>
                            <i class="fa-solid fa-bars"></i>
                        </button>
                        <h2 class="st-ws-sub-title"></h2>
                        <div class="st-ws-mob-tabs-wrap" hidden>
                            <div class="st-ws-mob-tabs" role="tablist" aria-label="设置分组切换"></div>
                        </div>
                    </div>
                    <div class="st-ws-head-acts">
                        <button type="button" class="st-btn st-btn-ghost st-ws-layout-btn" data-act="toggle-layout" hidden>
                            <i class="fa-regular fa-clone"></i>
                            <span>分页</span>
                        </button>
                        <button type="button" class="st-btn st-btn-ghost st-ws-expand-btn" data-act="toggle-expand" hidden>
                            <i class="fa-solid fa-angles-down"></i>
                            <span class="st-ws-expand-txt">展开</span>
                        </button>
                        <div class="st-ws-mob-more-wrap" hidden>
                            <button type="button" class="st-icon-btn st-ws-mob-more-btn" data-act="toggle-mob-more" title="更多选项" aria-label="更多选项" aria-expanded="false">
                                <i class="fa-solid fa-ellipsis-vertical"></i>
                            </button>
                            <div class="st-ws-mob-more-menu" role="menu" hidden>
                                <button type="button" class="st-ws-mob-more-item st-ws-mob-layout-item" data-act="toggle-layout" role="menuitem" hidden>
                                    <i class="fa-regular fa-clone"></i>
                                    <span>切换为分页浏览</span>
                                </button>
                                <button type="button" class="st-ws-mob-more-item st-ws-mob-expand-item" data-act="toggle-expand" role="menuitem" hidden>
                                    <i class="fa-solid fa-angles-down"></i>
                                    <span>全部展开</span>
                                </button>
                            </div>
                        </div>
                        <button type="button" class="st-icon-btn st-ws-close-btn" data-act="close" title="关闭设置" aria-label="关闭设置">
                            <i class="fa-solid fa-xmark"></i>
                        </button>
                    </div>
                </header>
                <div class="st-ws-stage"></div>
            </section>
        </div>`,document.body.appendChild(s),V.root=s,V.els={modalRail:s.querySelector(`.st-ws-mrail`),subCol:s.querySelector(`.st-ws-sub`),subVeil:s.querySelector(`.st-ws-sub-veil`),subToggle:s.querySelector(`.st-ws-sub-toggle`),modTitle:s.querySelector(`.st-ws-mod-title`),favAddBtn:s.querySelector(`.st-ws-fav-add-btn`),orgBtn:s.querySelector(`.st-ws-org-btn:not(.st-ws-fav-add-btn)`),orgBar:s.querySelector(`.st-ws-org-bar`),orgHint:s.querySelector(`.st-ws-org-hint`),orgReset:s.querySelector(`.st-ws-org-reset`),subSearch:s.querySelector(`.st-ws-sub-search`),subList:s.querySelector(`.st-ws-sub-list`),head:s.querySelector(`.st-ws-head`),subTitle:s.querySelector(`.st-ws-sub-title`),mobTabsWrap:s.querySelector(`.st-ws-mob-tabs-wrap`),mobTabs:s.querySelector(`.st-ws-mob-tabs`),layoutToggle:s.querySelector(`.st-ws-layout-btn`),expandToggle:s.querySelector(`.st-ws-expand-btn`),mobMoreWrap:s.querySelector(`.st-ws-mob-more-wrap`),mobMoreBtn:s.querySelector(`.st-ws-mob-more-btn`),mobMoreMenu:s.querySelector(`.st-ws-mob-more-menu`),mobMoreLayout:s.querySelector(`.st-ws-mob-layout-item`),mobMoreExpand:s.querySelector(`.st-ws-mob-expand-item`),closeBtn:s.querySelector(`.st-ws-close-btn`),stage:s.querySelector(`.st-ws-stage`)},cf(s.querySelector(`.st-ws-sub-resizer`),V.els.subCol),s.querySelector(`.st-ws-backdrop`).addEventListener(`click`,()=>$()),V.els.closeBtn?.addEventListener(`click`,()=>$()),V.els.expandToggle?.addEventListener(`click`,()=>uo()),V.els.mobMoreBtn?.addEventListener(`click`,e=>{e.stopPropagation(),U(!!V.els.mobMoreMenu?.hidden)}),V.els.mobMoreLayout?.addEventListener(`click`,()=>{let e=to()===`paged`?`scroll`:`paged`;U(!1),j(`wsLayoutMode`,e)}),V.els.mobMoreExpand?.addEventListener(`click`,()=>{U(!1),uo()}),V.outsidePointerHandler=e=>{!V.ctxMenuEl||u(e.target)&&V.ctxMenuEl.contains(e.target)||Z(),V.els?.mobMoreMenu&&!V.els.mobMoreMenu.hidden&&(u(e.target)&&V.els.mobMoreWrap?.contains(e.target)||U(!1))},document.addEventListener(`pointerdown`,V.outsidePointerHandler,{passive:!0}),V.els.subToggle.addEventListener(`click`,()=>{X(!V.root.classList.contains(`is-sub-drawer-open`))}),V.els.favAddBtn?.addEventListener(`click`,()=>{V.activeModule===`st-ws-favorites`&&(V.favPickerOpen&&t()>0?(nd(V.activeFavKey||dt()[0]?.key),ul()):(V.favPickerQuery=``,cu(),al()&&X(!1)))}),V.els.orgBtn?.addEventListener(`click`,()=>{sl(!V.organizing)}),V.els.orgReset?.addEventListener(`click`,()=>{if(V.activeModule&&V.activeModule!==`st-ws-favorites`){for(let e of V.subItems)e.hidden&&dc(e);d(V.activeModule),V.hiddenSecOpen=!1,el({preserveScroll:!1})}}),s.querySelector(`[data-act="close-sub"]`)?.addEventListener(`click`,()=>X(!1)),V.els.subVeil.addEventListener(`click`,()=>X(!1)),V.unbindSwipe?.(),V.unbindSwipe=lt(s.querySelector(`.st-ws-shell`),{maxWidth:768,extraExcludeSelector:`.st-ws-sub.is-organizing .st-ws-sub-list`,isOpen:()=>!!V.root?.classList.contains(`is-sub-drawer-open`),canOpen:()=>of()&&!(!V.els?.subCol||V.els.subCol.hidden)&&!document.querySelector(`#st-settings-confirm-modal.is-open`),canClose:()=>of(),onOpen:()=>X(!0),onClose:()=>X(!1)}),V.els.modalRail.addEventListener(`click`,e=>{let t=e.target.closest(`[data-ws-mod]`);t&&tf(t.dataset.wsMod,{forceOpen:!0})}),V.els.subList.addEventListener(`click`,e=>{if(Date.now()<V.suppressSubClickUntil)return;Z();let t=e.target.closest(`[data-act]`);if(t){let e=t.dataset.act;if(e===`toggle-fav`){dl(t.dataset.subId);return}if(e===`toggle-hide`){eu(t.dataset.subId);return}if(e===`remove-fav`){rd(t.dataset.favKey);return}if(e===`toggle-hidden-sec`){V.hiddenSecOpen=!V.hiddenSecOpen,Q();return}}let n=e.target.closest(`.st-ws-sub-item[data-fav-key]`);if(n){nd(n.dataset.favKey),X(!1);return}let r=e.target.closest(`.st-ws-sub-item[data-sub-id]`);r&&(oc(r.dataset.subId),X(!1))}),V.els.subList.addEventListener(`contextmenu`,e=>{let t=e.target.closest(`.st-ws-sub-row`);t&&!t.classList.contains(`is-pinned`)&&(e.preventDefault(),iu(t,e.clientX,e.clientY))}),V.els.subList.addEventListener(`scroll`,Z,{passive:!0}),au(V.els.subList),V.els.mobTabs?.addEventListener(`click`,e=>{let t=e.target.closest(`[data-fav-key]`);if(t){nd(t.dataset.favKey);return}let n=e.target.closest(`[data-sub-id]`);n&&oc(n.dataset.subId)}),V.els.layoutToggle?.addEventListener(`click`,()=>{let e=to()===`paged`?`scroll`:`paged`;j(`wsLayoutMode`,e)}),V.els.subSearch.addEventListener(`input`,()=>{V.subQuery=V.els.subSearch.value,Q()}),V.els.stage.addEventListener(`scroll`,cc,{passive:!0}),V.els.stage.addEventListener(`click`,e=>{let t=e.target.closest(`[data-fp-tab]`);if(t){V.favPickerTab=t.dataset.fpTab,V.favPickerQuery=``,cu();return}let n=e.target.closest(`[data-fp-toggle]`);if(n){try{let e=JSON.parse(n.dataset.fpToggle||`{}`),t=O(e);n.classList.toggle(`is-faved`,t);let r=n.querySelector(`.st-ws-fp-star i`);r&&(r.className=`${t?`fa-solid`:`fa-regular`} fa-star`),il(),ul()}catch{}return}let r=e.target.closest(`[data-act="fav-run-tool"]`);if(r){V.triggerQuickTool?.(r.dataset.toolSrc||``,r.dataset.toolKey||``,r.dataset.toolLabel||``)||globalThis.toastr?.info?.(`当前未找到该快捷工具，请确认对应扩展已启用`);return}let i=e.target.closest(`[data-fav-jump]`);if(i){tf(i.dataset.favJump,{forceOpen:!0});return}let a=e.target.closest(`[data-act="fav-goto-mod"]`);if(a){tf(a.dataset.modId,{forceOpen:!0,focusKey:a.dataset.itemKey||``});return}let o=e.target.closest(`[data-act="remove-fav"]`);if(o){rd(o.dataset.favKey);return}let s=e.target.closest(`.st-ws-sec-collapsed`);if(s){s.classList.remove(`st-ws-sec-collapsed`);return}V.activeModule===`rightNavHolder`&&e.target.closest(`.character_select, .group_select, #rm_button_back_from_create`)&&rl();let c=e.target.closest(`.inline-drawer-toggle`);if(!c||!V.hosted?.node)return;let l=c.closest(`.inline-drawer`);if(!E(l))return;let u=l.dataset.btuDrawerKey;window.setTimeout(()=>{if(!l.isConnected||(W(),!u))return;let e=aa(l),t=ea();e?Object.hasOwn(t,u)&&(delete t[u],ta()):(t[u]=!0,ta())},45)}),V.els.stage.addEventListener(`toggle`,e=>{k(e.target,`DETAILS`)&&W()},!0),V.els.stage.addEventListener(`change`,e=>{V.hosted&&k(e.target,`SELECT`)&&rl()});let c=to(),l=N().showWorkspaceFavorites!==!1;V.unsubPrefs=ce(e=>{V.root&&Number.isFinite(e.wsSubWidth)&&V.root.style.setProperty(`--st-ws-sub-w`,`${e.wsSubWidth}px`);let t=e.showWorkspaceFavorites!==!1;t!==l&&(l=t,of()&&(il(),!t&&V.activeModule===`st-ws-favorites`&&tf(`st-ui-settings`,{forceOpen:!0})));let n=e.wsLayoutMode===`paged`?`paged`:`scroll`;if(n!==c&&(c=n,of()&&V.activeModule!==`worldinfo`)){if(co(),oo(V.activeSubId),n===`scroll`&&V.activeSubId){let e=V.subItems.find(e=>e.id===V.activeSubId);if(E(e?.el)&&e.el!==V.hosted?.node){let t=V.els.stage;t.scrollTop=Math.max(0,t.scrollTop+(e.el.getBoundingClientRect().top-t.getBoundingClientRect().top)-14)}}else n===`paged`&&(V.els.stage.scrollTop=0)}}),V.escHandler=e=>{if(e.key===`Escape`&&of()){if(V.ctxMenuEl){Z();return}if(nr()||document.querySelector(`dialog[open], .popup[open]`))return;if(V.els?.mobMoreMenu&&!V.els.mobMoreMenu.hidden){U(!1);return}if(V.organizing){sl(!1);return}$()}},document.addEventListener(`keydown`,V.escHandler)}function uf(){Z(),window.removeEventListener(`tt-window-changed`,sa),window.removeEventListener(`resize`,sa),V.outsidePointerHandler&&(document.removeEventListener(`pointerdown`,V.outsidePointerHandler),V.outsidePointerHandler=null),V.escHandler&&(document.removeEventListener(`keydown`,V.escHandler),V.escHandler=null),V.unsubPrefs?.(),V.unsubPrefs=null,V.unbindSwipe?.(),V.unbindSwipe=null,tr(),I?.remove(),I=null,document.body.classList.remove(`st-mob-fullscreen`),$(),V.root?.remove(),V.root=null,V.els=null,V.mounted=!1}export{a as BUILTIN_DRAWER_IDS,c as FAVORITES_MODULE_ID,$ as closeWorkspace,dd as focusWorkspaceTarget,af as getActiveWorkspaceModule,t as getFavoritesCount,sf as handleWorkspaceBack,of as isWorkspaceOpen,lf as mountWorkspace,C as onFavoritesChange,tf as openWorkspace,ld as searchWorkspaceEntries,uf as unmountWorkspace};