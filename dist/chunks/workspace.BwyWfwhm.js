import{$t as e,A as t,B as n,Ct as r,D as i,E as a,F as o,G as s,H as c,I as l,J as u,K as d,Kt as f,L as p,M as m,N as h,O as g,P as _,Q as v,R as y,S as b,St as x,T as ee,Tt as te,U as S,V as C,W as w,X as T,Y as ne,Yt as re,Z as ie,Zt as E,_t as ae,b as D,bt as O,ct as oe,dt as se,en as k,ft as A,gt as ce,ht as j,in as le,j as M,lt as N,mt as P,n as F,pt as ue,q as de,r as et,st as tt,t as nt,tn as rt,ut as it,vt as at,wt as ot,x as st,xt as ct,y as lt,yt as ut,z as dt}from"../index.js";var en=[`better-tavern-ui:`,`st-modern-ui:`],tn=`st-settings-confirm-modal`,nn=new Set;function rn(e,t=[]){if(!Array.isArray(e))return t;for(let n of e)n&&typeof n==`object`&&(n.type===`group`&&Array.isArray(n.items)?rn(n.items,t):n.key&&t.push(n));return t}function an(e){let t=String(e??``);return en.some(e=>t.startsWith(e))}function on(e){let t=Math.max(0,Number(e)||0);if(t<1024)return`${Math.round(t)} B`;if(t<1048576){let e=t/1024;return`${e>=100?e.toFixed(0):e>=10?e.toFixed(1):e.toFixed(2)} KB`}let n=t/1048576;return`${n>=10?n.toFixed(1):n.toFixed(2)} MB`}function sn(e=globalThis.localStorage){if(!e)return{bytes:0,count:0,keys:[]};try{let t=[],n=0;for(let r=0;r<e.length;r+=1){let i=e.key(r);if(!i||!an(i))continue;let a=e.getItem(i)??``;n+=(i.length+a.length)*2,t.push(i)}return{bytes:n,count:t.length,keys:t}}catch{return{bytes:0,count:0,keys:[]}}}function cn({storage:e=globalThis.localStorage,clearMemory:t=!0,onAfterClear:n}={}){let r=sn(e);if(e)for(let t of r.keys)try{e.removeItem(t)}catch{}if(t){try{v()}catch{}try{globalThis.dispatchEvent?.(new CustomEvent(`btu:local-cache-cleared`))}catch{}}try{n?.()}catch{}let i=sn(e);return{clearedBytes:r.bytes,clearedCount:r.count,remainingBytes:i.bytes,remainingCount:i.count}}var I=null,ln=!1,un=null;function dn(){return I&&document.body?.contains(I)||(I=document.createElement(`div`),I.id=tn,I.className=`st-shell-root`,I.setAttribute(`aria-hidden`,`true`),I.addEventListener(`click`,e=>{if(e.target===I){tr();return}let t=typeof e.target?.closest==`function`?e.target.closest(`[data-sc-act]`):null;if(!t)return;let n=t.dataset.scAct;if(n===`cancel`)tr();else if(n===`confirm`){let e=un;tr(),e?.()}}),document.body.appendChild(I)),I}function er({title:e,lead:t,items:n=[],safeNote:r=``,confirmLabel:i=`确认`,onConfirm:a}={}){let o=dn();un=typeof a==`function`?a:null,ln=!0;let s=n.length?`<ul class="st-sc-list">${n.map(e=>`<li>${f(e)}</li>`).join(``)}</ul>`:``,c=r?`<p class="st-sc-safe"><i class="fa-solid fa-shield-halved" aria-hidden="true"></i><span>${f(r)}</span></p>`:``;o.innerHTML=`
        <div class="st-sc-card" role="dialog" aria-modal="true" aria-label="${f(e||`确认操作`)}">
            <header class="st-sc-head">
                <div class="st-sc-title-wrap">
                    <span class="st-sc-ico"><i class="fa-solid fa-triangle-exclamation" aria-hidden="true"></i></span>
                    <h3>${f(e||`确认操作`)}</h3>
                </div>
                <button type="button" class="st-icon-btn" data-sc-act="cancel" title="关闭">
                    <i class="fa-solid fa-xmark" aria-hidden="true"></i>
                </button>
            </header>
            <div class="st-sc-body">
                ${t?`<p class="st-sc-lead">${f(t)}</p>`:``}
                ${s?`<div class="st-sc-warn-box">${s}</div>`:``}
                ${c}
            </div>
            <footer class="st-sc-foot">
                <button type="button" class="st-btn st-btn-ghost" data-sc-act="cancel">取消</button>
                <button type="button" class="st-btn st-btn-danger" data-sc-act="confirm">${f(i)}</button>
            </footer>
        </div>`,o.classList.add(`is-open`),o.setAttribute(`aria-hidden`,`false`),o.querySelector(`[data-sc-act="cancel"]`)?.focus?.({preventScroll:!0})}function tr(){un=null,ln=!1,I&&(I.classList.remove(`is-open`),I.setAttribute(`aria-hidden`,`true`))}function nr(){return ln?(tr(),!0):!1}function rr(e,t){if(typeof e?.getPreview==`function`){let n=e.getPreview(t);if(n&&typeof n==`object`)return n}return e?.preview||{bg:`#232630`,card:`#2e3240`,accent:`#4e94ff`,style:`flat`}}function ir(e,t,n){return e.map(e=>{let r=rr(e,b(e,n?.[e.id])),i=!!e.locked,a=!i&&e.id===t,o=r.style||`flat`,s=!i&&typeof e.badge==`string`?e.badge.trim():``,c=i?` title="${f(e.lockedReason||`该主题尚未完成，敬请期待`)}" aria-disabled="true"`:``;return`
                <button type="button" class="st-skin-card${a?` is-active`:``}${i?` is-locked`:``}" data-skin="${f(e.id)}" aria-pressed="${a?`true`:`false`}"${c}>
                    <span class="st-skin-preview is-${f(o)}" style="--pv-bg:${f(r.bg||`#232630`)};--pv-card:${f(r.card||`#ffffff`)};--pv-accent:${f(r.accent||`#4e94ff`)}" aria-hidden="true">
                        <span class="st-skin-pv-bar"></span>
                        <span class="st-skin-pv-body">
                            <span class="st-skin-pv-tile"></span>
                            <span class="st-skin-pv-tile"></span>
                        </span>
                    </span>
                    <span class="st-skin-card-meta">
                        <span class="st-skin-card-name">${f(e.label)}</span>
                        ${s?`<span class="st-skin-card-badges"><span class="st-skin-pill">${f(s)}</span></span>`:``}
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
                                    data-skin-variant-opt="${f(e.id)}"
                                    aria-pressed="${t?`true`:`false`}">
                                    <span class="st-skin-swatch-dot" style="--sw-bg:${f(n)};--sw-ring:${f(i)}" aria-hidden="true"></span>
                                    <span class="st-skin-swatch-name">${f(e.label)}</span>
                                </button>`}).join(``)}
                </div>
            </div>`)}let i=e.controls?.some(e=>e.key===`fx`);if(Array.isArray(e.fxPresets)&&e.fxPresets.length>0&&!i){let r=t.fx??e.defaultFx??`none`;n.push(`
            <div class="st-set-row">
                <div class="st-set-row-info">
                    <span class="st-set-row-t">氛围特效</span>
                    <span class="st-set-row-s">叠加于书架底层的轻量化氛围视觉特效</span>
                </div>
                <div class="st-seg">
                    ${e.fxPresets.map(e=>`<button type="button" data-skin-fx-opt="${f(e.id)}"${r===e.id?` class="is-active"`:``}>${f(e.label)}</button>`).join(``)}
                </div>
            </div>`)}return n.join(``)}function or(e,t,n=``){if(e.type===`group`){let r=Array.isArray(e.items)?e.items:[];if(!r.length)return``;let i=`${n}:${e.key||e.label||`adv`}`,a=nn.has(i);return`
            <details class="st-skin-adv-group" data-skin-group-id="${f(i)}"${a?` open`:``}>
                <summary class="st-skin-adv-sum">
                    <span class="st-skin-adv-sum-text">
                        <span class="st-set-row-t">${f(e.label||`更多微调`)}</span>
                        ${e.desc?`<span class="st-set-row-s">${f(e.desc)}</span>`:``}
                    </span>
                    <i class="fa-solid fa-chevron-down st-skin-adv-caret" aria-hidden="true"></i>
                </summary>
                <div class="st-skin-adv-body st-set-group-list">
                    ${r.map(e=>or(e,t,n)).join(``)}
                </div>
            </details>`}let r=t[e.key];if(e.type===`swatches`){let t=Array.isArray(e.items)?e.items:[];return`
            <div class="st-set-row st-skin-ctrl-stack">
                <div class="st-set-row-info">
                    <span class="st-set-row-t">${f(e.label)}</span>
                    ${e.desc?`<span class="st-set-row-s">${f(e.desc)}</span>`:``}
                </div>
                <div class="st-skin-swatches" data-skin-ctrl-swatches="${f(e.key)}">
                    ${t.map(t=>{let n=r===t.id,i=t.swatch||t.color||`#78b4ff`,a=t.accent||t.color||i;return`
                                <button type="button" class="st-skin-swatch${n?` is-active`:``}"
                                    data-skin-swatch-key="${f(e.key)}"
                                    data-skin-swatch-id="${f(t.id)}"
                                    aria-pressed="${n?`true`:`false`}"
                                    title="${f(t.title||t.label)}">
                                    <span class="st-skin-swatch-dot" style="--sw-bg:${f(i)};--sw-ring:${f(a)}" aria-hidden="true"></span>
                                    <span class="st-skin-swatch-name">${f(t.label)}</span>
                                </button>`}).join(``)}
                </div>
            </div>`}if(e.type===`color`){let t=String(r||`#78b4ff`);return`
            <div class="st-set-row">
                <div class="st-set-row-info">
                    <span class="st-set-row-t">${f(e.label)}</span>
                    ${e.desc?`<span class="st-set-row-s">${f(e.desc)}</span>`:``}
                </div>
                <label class="st-skin-color-wrap">
                    <input type="color" class="st-skin-color-input" data-skin-color-key="${f(e.key)}" value="${f(t)}">
                    <span class="st-skin-color-hex" data-skin-color-hex="${f(e.key)}">${f(t.toUpperCase())}</span>
                </label>
            </div>`}if(e.type===`segment`){let t=Array.isArray(e.options)?e.options:[];return`
            <div class="st-set-row">
                <div class="st-set-row-info">
                    <span class="st-set-row-t">${f(e.label)}</span>
                    ${e.desc?`<span class="st-set-row-s">${f(e.desc)}</span>`:``}
                </div>
                <div class="st-seg">
                    ${t.map(t=>`<button type="button" data-skin-seg-key="${f(e.key)}" data-skin-seg-val="${f(t.value)}"${r===t.value?` class="is-active"`:``}>${f(t.label)}</button>`).join(``)}
                </div>
            </div>`}if(e.type===`range`){let t=Number(r??e.min??0),n=e.unit||``;return`
            <div class="st-set-row">
                <div class="st-set-row-info">
                    <span class="st-set-row-t">${f(e.label)}</span>
                    ${e.desc?`<span class="st-set-row-s">${f(e.desc)}</span>`:``}
                </div>
                <div class="st-set-range-wrap">
                    <input type="range" class="st-skin-range-input" data-skin-range-key="${f(e.key)}" data-skin-range-unit="${f(n)}" min="${e.min??0}" max="${e.max??100}" step="${e.step??1}" value="${t}">
                    <span class="st-set-range-val" data-skin-range-val="${f(e.key)}">${t}${f(n)}</span>
                </div>
            </div>`}return e.type===`toggle`?`
            <label class="st-set-row st-set-check-row">
                <div class="st-set-row-info">
                    <span class="st-set-row-t">${f(e.label)}</span>
                    ${e.desc?`<span class="st-set-row-s">${f(e.desc)}</span>`:``}
                </div>
                <input type="checkbox" class="st-skin-toggle-input" data-skin-toggle-key="${f(e.key)}"${r?` checked`:``}>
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
        </div>`}function dr(e){let t=r(e.readSetOrder),n=e.readSetFoldEnabled!==!1,i=new Set(x(e.readSetFolded)),a=e.showWorkspaceFavorites!==!1;return t.map((e,r)=>{let o=O.get(e);if(!o)return``;let s=i.has(e),c=e===`favorites`&&!a;return`
                <div class="st-rl-order-item${s&&n?` is-folded`:``}${c?` is-muted`:``}" data-order-id="${f(e)}">
                    <span class="st-rl-order-drag" title="拖动调整顺序" aria-hidden="true">
                        <i class="fa-solid fa-grip-vertical"></i>
                    </span>
                    <i class="${f(o.icon)} st-rl-order-ico" aria-hidden="true"></i>
                    <span class="st-rl-order-name">${f(o.label)}</span>
                    ${c?`<span class="st-rl-order-tag">已关闭</span>`:``}
                    <div class="st-rl-order-acts">
                        <button type="button" class="st-rl-move-btn" data-order-move="up" data-order-id="${f(e)}" title="上移" aria-label="上移"${r===0?` disabled`:``}>
                            <i class="fa-solid fa-chevron-up" aria-hidden="true"></i>
                        </button>
                        <button type="button" class="st-rl-move-btn" data-order-move="down" data-order-id="${f(e)}" title="下移" aria-label="下移"${r===t.length-1?` disabled`:``}>
                            <i class="fa-solid fa-chevron-down" aria-hidden="true"></i>
                        </button>
                        ${n?`<button type="button" class="st-rl-fold-btn${s?` is-folded`:``}" data-order-fold="${f(e)}" title="${s?`点击放到主栏显示`:`点击收纳到更多弹层`}">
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
        </div>`}function ri(e,t){if(!e)return;let n=t?`mob`:`pc`,i=`expanded`,a=document.querySelectorAll(`#top-settings-holder > .drawer`).length,o=Math.max(8,a>0?a+1:10),s=L(at.sheldLeft,at.width),c=L(at.sheldRight-at.sheldLeft,at.width);e.innerHTML=`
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
        </div>`;let l=e.querySelector(`.st-rl-dev-hint`),u=e.querySelector(`.st-rl-pane-pc`),d=e.querySelector(`.st-rl-pane-mob`),p=e.querySelector(`.st-rl-pc-single-wrap`),m=e.querySelector(`.st-pc-editor`),h=e.querySelector(`.st-rl-mob-single-wrap`),g=e.querySelector(`.st-rl-mob-dual-wrap`),_=e.querySelector(`.st-set-rl-sel-toolbar`),v=e.querySelector(`.st-set-rl-fold-enabled`),y=e.querySelector(`.st-rl-order-list`),b=e.querySelector(`.st-pc-nav-body`),ee=e.querySelector(`.st-pc-set-body`),S=e.querySelector(`.st-pc-nav`),C=e.querySelector(`.st-pc-set`),w=e.querySelector(`.st-pc-sim-status`),T=e.querySelector(`.st-set-mob-dbltap`),ne=e.querySelector(`.st-phone-ear-body`),re=e.querySelector(`.st-phone-nav-body`),ie=e.querySelector(`.st-phone-set-body`),E=e.querySelector(`.st-phone-ear`),D=e.querySelector(`.st-mob-nav`),O=e.querySelector(`.st-mob-set`),se=e.querySelector(`.st-mob-sim-status`),k=e.querySelector(`.st-phone-sim-tip`),A=e.querySelector(`.st-phone-screen`),le=Array.from({length:o},(e,t)=>`<span class="st-phone-set-dot${t===o-1?` is-gear`:``}"></span>`).join(``);C&&(C.innerHTML=le),O&&(O.innerHTML=le);let M=()=>{let t=N();for(let t of e.querySelectorAll(`[data-rl-tab]`)){let e=t.dataset.rlTab===n;t.classList.toggle(`is-active`,e),t.setAttribute(`aria-selected`,e?`true`:`false`)}if(u&&(u.hidden=n!==`pc`),d&&(d.hidden=n!==`mob`),l){let e=t.pcReadLayoutMode===`single`?`single`:`dual`,r=t.mobReadLayoutMode===`dual`?`dual`:`single`;l.textContent=n===`pc`?e===`single`?`顶部显示头像详情与设置项，输入框上方提供消息顶/底小按钮，单击空白即可显隐`:`宽屏时双栏常驻显示，窗口较窄时自动收起`:r===`single`?`顶部显示头像详情与设置项，输入框上方提供消息顶/底小按钮，单击空白或上下滑动显隐`:`手机或窄屏默认收起为贴边按钮，点击即可展开`}let r=t.pcReadLayoutMode===`single`,a=t.mobReadLayoutMode!==`dual`;for(let t of e.querySelectorAll(`[data-rl-mode-dev]`)){let e=t.dataset.rlModeDev===`pc`?r?`single`:`dual`:a?`single`:`dual`;t.classList.toggle(`is-active`,t.dataset.rlMode===e)}p&&(p.hidden=!r),m&&(m.hidden=r),h&&(h.hidden=!a),g&&(g.hidden=a);let s=ot(t,at,{navCount:5,setCount:o}),{width:c,height:_}=s.viewport;S&&(S.dataset.dir=s.nav.dir,S.style.left=L(s.nav.x,c),S.style.top=L(s.nav.y,_),S.style.width=L(s.nav.w,c),S.style.height=L(s.nav.h,_)),C&&(C.dataset.dir=s.set.dir,C.style.left=L(s.set.x,c),C.style.top=L(s.set.y,_),C.style.width=L(s.set.w,c),C.style.height=L(s.set.h,_)),w&&(w.classList.toggle(`is-adjusted`,s.adjusted),w.innerHTML=s.adjusted?`<i class="fa-solid fa-wand-magic-sparkles" aria-hidden="true"></i> ${f(s.conflictNote)}`:`<i class="fa-solid fa-check" aria-hidden="true"></i> 布局正常，无重叠`);let v=te(t,ut,{navCount:6,setCount:o}),{width:y,height:b}=v.viewport,x=i===`collapsed`;for(let t of e.querySelectorAll(`[data-sim-mode]`))t.classList.toggle(`is-active`,t.dataset.simMode===i);if(A?.classList.toggle(`is-sim-collapsed`,x),E&&(E.hidden=!x,E.dataset.edgeSide=v.ear.side,E.style.left=L(v.ear.x,y),E.style.top=L(v.ear.y,b),E.style.width=L(v.ear.w,y),E.style.height=L(v.ear.h,b)),D&&(D.hidden=x,D.dataset.dir=v.nav.dir,D.style.left=L(v.nav.x,y),D.style.top=L(v.nav.y,b),D.style.width=L(v.nav.w,y),D.style.height=L(v.nav.h,b)),O&&(O.hidden=x,O.dataset.dir=v.set.dir,O.style.left=L(v.set.x,y),O.style.top=L(v.set.y,b),O.style.width=L(v.set.w,y),O.style.height=L(v.set.h,b)),se){if(x){se.classList.remove(`is-adjusted`);let e=ei[v.ear.side]||`右侧`;se.innerHTML=`<i class="fa-solid fa-eye-slash" aria-hidden="true"></i> 收起态：贴边按钮位于${e}（${v.ear.offset}%）`}else se.classList.toggle(`is-adjusted`,v.adjusted),se.innerHTML=v.adjusted?`<i class="fa-solid fa-wand-magic-sparkles" aria-hidden="true"></i> ${f(v.conflictNote)}`:`<i class="fa-solid fa-check" aria-hidden="true"></i> 布局正常，无重叠`}k&&(k.textContent=x?t.mobReadDoubleTap?`点击贴边按钮或双击屏幕可预览展开`:`点击贴边按钮可预览展开`:`点击空白处或收起按钮可预览收起`)},P=()=>{let e=N();_&&(_.checked=e.readSelectionToolbar!==!1),p&&(p.innerHTML=ur(`pc`,e)),h&&(h.innerHTML=ur(`mob`,e)),v&&(v.checked=e.readSetFoldEnabled!==!1),y&&(y.innerHTML=dr(e)),b&&(b.innerHTML=ti(`pc`,`nav`,ct(e.pcReadNavDir,e.pcReadNavV,e.pcReadNavH,`right`))),ee&&(ee.innerHTML=ti(`pc`,`set`,ct(e.pcReadSetDir,e.pcReadSetV,e.pcReadSetH,`right`))),T&&(T.checked=!!e.mobReadDoubleTap),ne&&(ne.innerHTML=ni(e)),re&&(re.innerHTML=ti(`mob`,`nav`,ct(e.mobReadNavDir,e.mobReadNavV,e.mobReadNavH,`right`))),ie&&(ie.innerHTML=ti(`mob`,`set`,ct(e.mobReadSetDir,e.mobReadSetV,e.mobReadSetH,`right`))),M()};if(P(),T?.addEventListener(`change`,()=>{j(`mobReadDoubleTap`,T.checked),M()}),_?.addEventListener(`change`,()=>{j(`readSelectionToolbar`,_.checked)}),v?.addEventListener(`change`,()=>{j(`readSetFoldEnabled`,v.checked),P()}),e.addEventListener(`change`,t=>{let n=t.target instanceof HTMLInputElement?t.target:null;if(n){if(n.classList.contains(`st-set-rl-autohide`)){let e=n.dataset.rlSingleDev===`pc`?`pc`:`mob`;j(e===`pc`?`pcReadAutoHide`:`mobReadAutoHide`,n.checked)}else if(n.classList.contains(`st-set-rl-scrollup`)){let e=n.dataset.rlSingleDev===`pc`?`pc`:`mob`;j(e===`pc`?`pcReadScrollUpReveal`:`mobReadScrollUpReveal`,n.checked)}else if(n.classList.contains(`st-set-rl-twostep`)){j(`readExitTwoStep`,n.checked);for(let t of e.querySelectorAll(`.st-set-rl-twostep`))t!==n&&(t.checked=n.checked)}}}),y){let e=null,t=()=>{if(!e)return;e.item.classList.remove(`is-dragging`),y.classList.remove(`is-reordering`);let t=[...y.querySelectorAll(`.st-rl-order-item`)].map(e=>e.dataset.orderId).filter(Boolean);e=null,t.length>0&&(j(`readSetOrder`,t),P())};y.addEventListener(`pointerdown`,t=>{let n=t.target instanceof Element?t.target.closest(`.st-rl-order-drag`):null;if(!n)return;let r=n.closest(`.st-rl-order-item`);if(r instanceof HTMLElement){t.preventDefault(),e={item:r,pointerId:t.pointerId},r.classList.add(`is-dragging`),y.classList.add(`is-reordering`);try{n.setPointerCapture?.(t.pointerId)}catch{}}}),y.addEventListener(`pointermove`,t=>{if(!e||t.pointerId!==e.pointerId)return;let n=[...y.querySelectorAll(`.st-rl-order-item:not(.is-dragging)`)],r=!1;for(let i of n){let n=i.getBoundingClientRect();if(t.clientY<n.top+n.height/2){y.insertBefore(e.item,i),r=!0;break}}r||y.appendChild(e.item)}),y.addEventListener(`pointerup`,n=>{e&&n.pointerId===e.pointerId&&t()}),y.addEventListener(`pointercancel`,n=>{e&&n.pointerId===e.pointerId&&t()})}e.addEventListener(`click`,e=>{let t=e.target instanceof HTMLElement?e.target:null;if(!t)return;let a=t.closest(`[data-rl-mode-dev]`);if(a){let e=a.dataset.rlModeDev===`pc`?`pc`:`mob`,t=a.dataset.rlMode===`single`?`single`:`dual`;j(e===`pc`?`pcReadLayoutMode`:`mobReadLayoutMode`,t),P();return}let o=t.closest(`[data-rl-single-pos]`);if(o){let e=o.dataset.rlSingleDev===`pc`?`pc`:`mob`,t=o.dataset.rlSinglePos;j(e===`pc`?`pcReadSinglePos`:`mobReadSinglePos`,t),P();return}let s=t.closest(`[data-rl-blank-tap]`);if(s){j(`readBlankTapMode`,s.dataset.rlBlankTap),P();return}let c=t.closest(`[data-rl-idle-sec]`);if(c){let e=c.dataset.rlIdleDev===`pc`?`pc`:`mob`;j(e===`pc`?`pcReadIdleHideSec`:`mobReadIdleHideSec`,Number(c.dataset.rlIdleSec)),P();return}if(t.closest(`.st-rl-order-reset`)){j(`readSetOrder`,[...ae]),j(`readSetFolded`,[...ce]),j(`readSetFoldEnabled`,oe.readSetFoldEnabled),P();return}let l=t.closest(`[data-order-move]`);if(l){let e=l.dataset.orderId,t=l.dataset.orderMove,n=r(N().readSetOrder),i=n.indexOf(e),a=t===`up`?i-1:i+1;if(i>=0&&a>=0&&a<n.length){let[e]=n.splice(i,1);n.splice(a,0,e),j(`readSetOrder`,n),P()}return}let u=t.closest(`[data-order-fold]`);if(u){let e=u.dataset.orderFold,t=new Set(x(N().readSetFolded));t.has(e)?t.delete(e):t.add(e),j(`readSetFolded`,[...t]),P();return}let d=t.closest(`[data-rl-tab]`);if(d){n=d.dataset.rlTab===`mob`?`mob`:`pc`,M();return}let f=t.closest(`[data-sim-mode]`);if(f){i=f.dataset.simMode===`collapsed`?`collapsed`:`expanded`,M();return}if(t.closest(`.st-phone-ear`)){i=`expanded`,M();return}if(t.closest(`.st-phone-nav-chip.is-collapse`)){i=`collapsed`,M();return}if(t.closest(`.st-phone-reset-btn`)){let e=n===`pc`?lr:cr;for(let t of e)j(t,oe[t]);P();return}let p=t.closest(`[data-mob-tab-side]`);if(p){j(`mobReadTabSide`,p.dataset.mobTabSide),i=`collapsed`,P();return}let m=t.closest(`[data-mob-tab-preset]`);if(m){let e=Number(m.dataset.mobTabPreset);j(`mobReadTabOffset`,e),i=`collapsed`,P();return}let h=t.closest(`[data-rl-bar]`);if(h){let e=h.dataset.rlDev===`pc`?`pc`:`mob`,t=h.dataset.rlBar===`nav`,n=e===`pc`?`pcRead`:`mobRead`,r=t?`Nav`:`Set`,a=`${n}${r}Dir`,o=`${n}${r}V`,s=`${n}${r}H`,c=t?`left`:`right`;if(h.dataset.rlDir){let e=h.dataset.rlDir,t=N(),n=ct(e,t[o],t[s],c);j(a,n.dir),j(o,n.v),j(s,n.hAlign)}else h.dataset.rlV?j(o,h.dataset.rlV):h.dataset.rlH&&j(s,h.dataset.rlH);e===`mob`&&(i=`expanded`),P()}}),e.addEventListener(`input`,t=>{let n=t.target instanceof HTMLInputElement&&t.target.classList.contains(`st-mob-tab-offset`)?t.target:null;if(!n)return;let r=Number(n.value);j(`mobReadTabOffset`,r);let a=e.querySelector(`.st-mob-tab-offset-val`);a&&(a.textContent=`${r}%`);for(let t of e.querySelectorAll(`[data-mob-tab-preset]`))t.classList.toggle(`is-active`,Math.abs(r-Number(t.dataset.mobTabPreset))<=2);i=`collapsed`,M()}),A?.addEventListener(`click`,e=>{e.target.closest(`.st-phone-ear, .st-phone-nav, .st-phone-set`)||i===`expanded`&&(i=`collapsed`,M())}),A?.addEventListener(`dblclick`,e=>{e.target.closest(`.st-phone-ear, .st-phone-nav, .st-phone-set`)||N().mobReadDoubleTap&&i===`collapsed`&&(i=`expanded`,M())})}function ii(e,{onSkinChange:t,onRerender:n,onClearLocalCache:r,onOpenModule:o}={}){if(!e)return;let s=N(),c=window.innerWidth<=768,l=D(),u=st(s.skin),d=b(u,s.skinOptions?.[u.id]),p=Array.isArray(u.variants)&&u.variants.length>1&&!u.controls?.some(e=>e.key===`variant`)||Array.isArray(u.fxPresets)&&u.fxPresets.length>0&&!u.controls?.some(e=>e.key===`fx`),_=Array.isArray(u.controls)&&u.controls.length>0,v=_||p||!!u?.capabilities?.reader,y=(_||p)&&sr(u,s.skinOptions?.[u.id]),x=!!u?.capabilities?.reader,te=s.skinScope===`shell`?`shell`:`all`,S=s.fxLevel===`static`||s.fxLevel===`off`?s.fxLevel:`dynamic`,C=s.wsLayoutMode===`paged`?`paged`:`scroll`,w=s.mobHubLayout===`list`?`list`:`grid`,T=s.shelfMobToolbarMode===`button`||s.shelfMobToolbarMode===`fixed`?s.shelfMobToolbarMode:`scroll`,ne=u?.description||`跟随酒馆当前主题与自定义样式`,re=u?.label||`当前主题`,ie=u?.optionsTitle||`${re}选项`;e.innerHTML=`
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
                            <span class="st-set-row-s">${f(ne)}</span>
                        </div>
                        <div class="st-skin-grid" role="group" aria-label="选择界面主题">
                            ${ir(l,u.id,s.skinOptions)}
                        </div>
                    </div>
                    ${x?`<div class="st-set-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">${f(re)}生效范围</span>
                            <span class="st-set-row-s">开启「全部界面」时仅占用单个托管主题「BetterTavern UI」同步阅读页，不堆积重复主题</span>
                        </div>
                        <div class="st-seg">
                            <button type="button" data-skin-scope="shell"${te===`shell`?` class="is-active"`:``}>仅书架</button>
                            <button type="button" data-skin-scope="all"${te===`all`?` class="is-active"`:``}>全部界面</button>
                        </div>
                    </div>`:``}
                    ${v?`<div class="st-skin-opts-box">
                        <div class="st-skin-opts-head">
                            <span class="st-skin-opts-title">${f(ie)}</span>
                            <div class="st-skin-opts-acts">
                                ${x?`<button type="button" class="st-btn st-btn-ghost st-skin-opts-reset st-skin-export-native" title="将当前配色与样式保存为酒馆独立主题">
                                               <i class="fa-solid fa-file-export" aria-hidden="true"></i> 导出为酒馆主题
                                           </button>`:``}
                                ${y?`<button type="button" class="st-btn st-btn-ghost st-skin-opts-reset">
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
                            <button type="button" data-fx-level="dynamic"${S===`dynamic`?` class="is-active"`:``}>动态特效</button>
                            <button type="button" data-fx-level="static"${S===`static`?` class="is-active"`:``}>静态氛围</button>
                            <button type="button" data-fx-level="off"${S===`off`?` class="is-active"`:``}>关闭</button>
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
                            <button type="button" data-mob-toolbar="scroll"${T===`scroll`?` class="is-active"`:``}>下滑隐藏</button>
                            <button type="button" data-mob-toolbar="button"${T===`button`?` class="is-active"`:``}>按键收起</button>
                            <button type="button" data-mob-toolbar="fixed"${T===`fixed`?` class="is-active"`:``}>始终显示</button>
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
        </div>`,ri(e.querySelector(`.st-set-reader-layout-card`),c);let E=e.querySelector(`.st-set-upd-card`),ae=e=>{if(!E||!E.isConnected)return;let t=e||a(),n=`v${String(t.localVersion||`0.5.1`).replace(/^v/i,``)}`,i=t.status===`checking`?`正在检查更新…`:t.hasUpdate?`发现新版本 ${t.remoteVersion===`新提交`?`（最新版）`:`v${String(t.remoteVersion).replace(/^v/i,``)}`}`:t.status===`latest`?`当前已是最新版本`:t.status===`error`?t.error||`检查更新失败，请稍后重试`:`定期自动检查更新`,o=sn(),c=on(o.bytes),l=o.count>0?`保存游玩时长、字数统计、分组折叠记忆等本机缓存数据`:`当前浏览器暂无本机缓存数据`;E.innerHTML=`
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
                        <button type="button" data-ws-layout="scroll"${C===`scroll`?` class="is-active"`:``}>平铺滚动</button>
                        <button type="button" data-ws-layout="paged"${C===`paged`?` class="is-active"`:``}>分页浏览</button>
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
                        <button type="button" data-mob-hub="grid"${w===`grid`?` class="is-active"`:``}>网格图标</button>
                        <button type="button" data-mob-hub="list"${w===`list`?` class="is-active"`:``}>纵向列表</button>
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
                            BetterTavern UI · ${f(n)}
                            ${t.hasUpdate?`<span class="st-set-badge-now">有新版本</span>`:``}
                        </span>
                        <span class="st-set-row-s">${f(i)}</span>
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
                            <span class="st-set-storage-pill">${f(c)}</span>
                        </span>
                        <span class="st-set-row-s">${f(l)}</span>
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
            </div>`,E.querySelector(`.st-set-rerun-guide`)?.addEventListener(`click`,()=>{m({step:0,onDone:()=>O()})}),E.querySelector(`.st-set-check-upd`)?.addEventListener(`click`,()=>{ee({force:!0}).then(e=>{e?.throttled&&globalThis.toastr?.info?.(`刚刚已检查过更新，请稍后再试`)})}),E.querySelector(`.st-set-do-upd`)?.addEventListener(`click`,()=>{g()}),E.querySelector(`.st-set-clear-cache`)?.addEventListener(`click`,()=>{let e=sn();e.count===0?ae(a()):er({title:`清除浏览器本地缓存`,lead:`确定要清除本插件在当前浏览器中保存的本地缓存吗？当前占用约 ${on(e.bytes)}，清除后将清空以下内容：`,items:[`角色卡游玩时长与聊天字数统计缓存（游玩时长将归零，字数会在重新查看存档时自动统计）`,`设置页与书架折叠记忆、阅读提示已读记录与更新检查缓存`,`本机界面设置加速缓存`],safeNote:`不会删除角色卡、聊天记录、世界书、世界书分组及已同步的界面设置。`,confirmLabel:`确认清除`,onConfirm:()=>{cn({onAfterClear:r}),ae(a()),globalThis.toastr?.success?.(`已清除浏览器本地缓存`)}})}),E.querySelector(`.st-set-reset`)?.addEventListener(`click`,()=>{er({title:`恢复默认设置`,lead:`确定要将本插件的所有界面设置恢复为默认值吗？此操作无法撤销，将重置以下内容：`,items:[`外观主题、自定义配色与生效范围（若启用了内置阅读页主题，将还原回原酒馆主题）`,`书架视图、卡片宽度、点击行为与世界书默认选项`,`电脑端与手机端阅读页工具栏布局、贴边按钮位置与全部实验性功能开关`],safeNote:`不会删除角色卡、聊天记录、世界书、世界书分组及游玩统计。`,confirmLabel:`确认恢复默认`,onConfirm:()=>{let e=N().prevNativeTheme;ue(),oe({prevNativeTheme:e}),globalThis.toastr?.success?.(`已恢复默认设置`)}})})};ae(a());let O=()=>{ii(e,{onSkinChange:t,onRerender:n,onClearLocalCache:r,onOpenModule:o}),n?.()};typeof e._btuUnsubUpdater==`function`&&(e._btuUnsubUpdater(),e._btuUnsubUpdater=null),e._btuUnsubUpdater=i(t=>{!e.isConnected||!E?.isConnected?(e._btuUnsubUpdater?.(),e._btuUnsubUpdater=null):ae(t)});let oe=({prevNativeTheme:e=``}={})=>{nt({syncNative:!0,prevNativeTheme:e,onThemeReady:()=>t?.()}),t?.(),O()};for(let n of e.querySelectorAll(`[data-fx-level]`))n.addEventListener(`click`,()=>{j(`fxLevel`,n.dataset.fxLevel),F(u.id),t?.(),O()});for(let n of e.querySelectorAll(`[data-skin-variant-opt]`))n.addEventListener(`click`,()=>{A(u.id,{variant:n.dataset.skinVariantOpt}),u.capabilities?.reader&&s.skinScope!==`shell`?oe():(F(u.id),t?.(),O())});for(let n of e.querySelectorAll(`[data-skin-fx-opt]`))n.addEventListener(`click`,()=>{A(u.id,{fx:n.dataset.skinFxOpt}),F(u.id),t?.(),O()});e.querySelector(`.st-skin-export-native`)?.addEventListener(`click`,async()=>{let e=await et({skinId:u.id});e?.ok?globalThis.toastr?.success?.(`已保存独立酒馆主题「${e.name}」`):globalThis.toastr?.warning?.(e?.reason||`导出酒馆主题失败`)});for(let t of e.querySelectorAll(`[data-skin]`))t.addEventListener(`click`,()=>{let e=st(t.dataset.skin,{includeLocked:!0});e?.locked?globalThis.toastr?.info?.(e.lockedReason||`该主题尚未完成，敬请期待`):(j(`skin`,t.dataset.skin),oe())});for(let t of e.querySelectorAll(`[data-skin-scope]`))t.addEventListener(`click`,()=>{j(`skinScope`,t.dataset.skinScope),oe()});if(_){let n=rn(u.controls),r=new Map(n.map(e=>[e.key,e]));for(let t of e.querySelectorAll(`.st-skin-adv-group[data-skin-group-id]`))t.addEventListener(`toggle`,()=>{let e=t.dataset.skinGroupId;e&&(t.open?nn.add(e):nn.delete(e))});let i=t=>{let n=rr(u,t),r=e.querySelector(`.st-skin-card[data-skin='${u.id}'] .st-skin-preview`);r instanceof HTMLElement&&(r.style.setProperty(`--pv-bg`,n.bg||`#232630`),r.style.setProperty(`--pv-card`,n.card||`#ffffff`),r.style.setProperty(`--pv-accent`,n.accent||`#4e94ff`))};for(let n of e.querySelectorAll(`[data-skin-swatch-key]`))n.addEventListener(`click`,()=>{let e=n.dataset.skinSwatchKey,i=n.dataset.skinSwatchId,a=r.get(e)?.items?.find(e=>e.id===i);if(!a)return;let o=a.patch&&typeof a.patch==`object`?{[e]:a.id,...a.patch}:{[e]:a.id};A(u.id,o),F(u.id),t?.(),O()});for(let n of e.querySelectorAll(`[data-skin-seg-key]`))n.addEventListener(`click`,()=>{let e=n.dataset.skinSegKey,i=n.dataset.skinSegVal,a=r.get(e),s=a?.options?.find(e=>e.value===i),c=typeof a?.onChangePatch==`function`?a.onChangePatch(i,d):null;if(A(u.id,{[e]:i,...c||null}),a?.syncNative&&u.capabilities?.reader)oe();else{if(F(u.id),t?.(),s?.openModule&&typeof o==`function`){o(s.openModule);return}O()}});for(let n of e.querySelectorAll(`.st-skin-color-input`)){let a=n.dataset.skinColorKey,o=r.get(a),s=e.querySelector(`[data-skin-color-hex='${a}']`),c=e=>{let t=typeof o?.onChangePatch==`function`?o.onChangePatch(e,it(u.id)):null;return{[a]:e,...t||null}};n.addEventListener(`input`,()=>{let t=String(n.value||``).toLowerCase();s&&(s.textContent=t.toUpperCase());let r=c(t),a=b(u,{...it(u.id),...r});F(u.id,a),i(a);for(let t of e.querySelectorAll(`.st-skin-swatch.is-active`))r.preset&&t.dataset.skinSwatchId!==r.preset&&(t.classList.remove(`is-active`),t.setAttribute(`aria-pressed`,`false`))}),n.addEventListener(`change`,()=>{let e=String(n.value||``).toLowerCase();A(u.id,c(e)),F(u.id),t?.(),O()})}for(let n of e.querySelectorAll(`.st-skin-range-input`)){let r=n.dataset.skinRangeKey,a=n.dataset.skinRangeUnit||``,o=e.querySelector(`[data-skin-range-val='${r}']`);n.addEventListener(`input`,()=>{let e=Number(n.value);o&&(o.textContent=`${e}${a}`);let t=b(u,{...it(u.id),[r]:e});F(u.id,t),i(t)}),n.addEventListener(`change`,()=>{A(u.id,{[r]:Number(n.value)}),F(u.id),t?.()})}for(let n of e.querySelectorAll(`.st-skin-toggle-input`))n.addEventListener(`change`,()=>{let e=n.dataset.skinToggleKey;A(u.id,{[e]:n.checked}),F(u.id),t?.()});e.querySelector(`.st-skin-opts-reset`)?.addEventListener(`click`,()=>{P(u.id),u.capabilities?.reader?oe():(F(u.id),t?.(),O())})}for(let t of e.querySelectorAll(`[data-view]`))t.addEventListener(`click`,()=>{j(`view`,t.dataset.view),O()});for(let t of e.querySelectorAll(`[data-click]`))t.addEventListener(`click`,()=>{j(`clickAction`,t.dataset.click),O()});for(let t of e.querySelectorAll(`[data-mob-toolbar]`))t.addEventListener(`click`,()=>{j(`shelfMobToolbarMode`,t.dataset.mobToolbar),O()});for(let t of e.querySelectorAll(`[data-wiview]`))t.addEventListener(`click`,()=>{j(`wiBookView`,t.dataset.wiview),O()});for(let t of e.querySelectorAll(`[data-ws-layout]`))t.addEventListener(`click`,()=>{j(`wsLayoutMode`,t.dataset.wsLayout),O()});for(let t of e.querySelectorAll(`[data-mob-hub]`))t.addEventListener(`click`,()=>{j(`mobHubLayout`,t.dataset.mobHub),O()});let se=e.querySelector(`.st-set-width-pc`),k=e.querySelector(`.st-val-pc`);se?.addEventListener(`input`,()=>{let e=Number(se.value);k.textContent=`${e}px`,j(`cardWidthDesktop`,e)});let ce=e.querySelector(`.st-set-width-mob`),le=e.querySelector(`.st-val-mob`);ce?.addEventListener(`input`,()=>{let e=Number(ce.value);le.textContent=`${e}px`,j(`cardWidthMobile`,e)}),e.querySelector(`.st-set-ws-favorites`)?.addEventListener(`change`,e=>j(`showWorkspaceFavorites`,e.target.checked)),e.querySelector(`.st-set-mob-fav-auto-sub`)?.addEventListener(`change`,e=>j(`mobWsFavAutoOpenSub`,e.target.checked)),e.querySelector(`.st-set-mob-ws-auto-sub`)?.addEventListener(`change`,e=>j(`mobWsSettingsAutoOpenSub`,e.target.checked)),e.querySelector(`.st-set-sync-theme-chrome`)?.addEventListener(`change`,e=>j(`syncThemeChrome`,e.target.checked)),e.querySelector(`.st-set-badge`)?.addEventListener(`change`,e=>j(`showBadge`,e.target.checked)),e.querySelector(`.st-set-time`)?.addEventListener(`change`,e=>j(`showTime`,e.target.checked)),e.querySelector(`.st-set-wi-hide-bound`)?.addEventListener(`change`,e=>j(`wiHideBound`,e.target.checked)),e.querySelector(`.st-set-wi-group-pos`)?.addEventListener(`change`,e=>j(`wiGroupByPos`,e.target.checked)),e.querySelector(`.st-set-wi-expand-default`)?.addEventListener(`change`,e=>j(`wiExpandContentByDefault`,e.target.checked)),e.querySelector(`.st-set-manage-floats`)?.addEventListener(`change`,e=>j(`manageFloatingWidgets`,e.target.checked)),e.querySelector(`.st-set-exp-batch-importer`)?.addEventListener(`change`,e=>j(`experimentalBatchImporter`,e.target.checked)),e.querySelector(`.st-set-exp-fast-blur`)?.addEventListener(`change`,e=>{j(`experimentalFastBlur`,e.target.checked),O()});let de=e.querySelector(`.st-set-fast-blur-strength`),tt=e.querySelector(`.st-val-fast-blur`);de?.addEventListener(`input`,()=>{let e=M(de.value);tt&&(tt.textContent=`${e}px`),h({enabled:!0,radius:e})}),de?.addEventListener(`change`,()=>{j(`fastBlurStrength`,M(de.value))})}var ai=`st-workspace`,oi=`better-tavern-ui:ws-drawer-collapsed:v1`,si={"st-ws-favorites":{title:`收藏`,icon:`fa-solid fa-star`,mode:`favorites`},worldinfo:{title:`世界书`,icon:`fa-solid fa-book-atlas`,mode:`custom-wi`},"ai-config-button":{title:`AI 响应配置`,icon:`fa-solid fa-sliders`,mode:`ai-config`},"sys-settings-button":{title:`API 连接`,icon:`fa-solid fa-plug`,mode:`generic`},"advanced-formatting-button":{title:`AI 回复格式化`,icon:`fa-solid fa-font`,mode:`formatting`},"user-settings-button":{title:`用户设置`,icon:`fa-solid fa-user-cog`,mode:`user-settings`},"backgrounds-button":{title:`背景图片`,icon:`fa-solid fa-panorama`,mode:`generic`},"extensions-settings-button":{title:`扩展程序`,icon:`fa-solid fa-cubes`,mode:`extensions`},"persona-management-button":{title:`用户设定`,icon:`fa-solid fa-face-smile`,mode:`generic`},rightNavHolder:{title:`角色管理`,icon:`fa-solid fa-address-card`,mode:`generic`},"st-ui-settings":{title:`界面设置`,icon:`fa-solid fa-gear`,mode:`custom-settings`}},ci={worldinfo:`世界书 Lorebook 词条 全局激活 扫描 递归 绑定`,"WI-SP-button":`世界书 全局设置 扫描深度 预算 token 递归`,"ai-config-button":`AI 响应配置 预设 温度 Temperature 采样 提示词 Prompt Manager Logit Bias 流式`,"sys-settings-button":`API 连接 OpenAI Claude Gemini DeepSeek NovelAI Text Completion 密钥 模型 Endpoint`,"advanced-formatting-button":`AI 回复格式化 上下文 Context Instruct 指令 系统提示词 推理 Tokenizer 停止词`,"user-settings-button":`用户设置 UI 主题 美化 自定义 CSS 快捷键 表情包 字体`,"backgrounds-button":`背景图片 壁纸 上传 背景适配`,"extensions-settings-button":`扩展程序 插件 图像描述 Caption 总结 Summarize Agent Regex 正则 Quick Reply 快速回复 TTS`,"persona-management-button":`用户设定 Persona 人设 头像 简介 绑定`,rightNavHolder:`角色管理 角色卡 编辑 描述 开场白 群聊`,"st-ui-settings":`界面设置 皮肤 主题 极简 玻璃 液态玻璃 纸质 文库纸 暮色纸 书架 卡片 宽度 手机端工具栏 下滑隐藏 按键收起 始终显示 平铺 分页 收藏 目录 大纲 边栏 自动展开 手机 阅读页 顶栏 单栏 双栏 整合 折叠 排序 贴边按钮 耳标 布局 横向 纵向 双击 单击 防误触 实验性 悬浮按钮 批量导入 更好的模糊 模糊 缓存 清除 清理 存储 恢复默认 重置`},li=[`st-ws-hosted`,`st-ws-mode-ext`,`st-ws-mode-user-settings`,`st-ws-mode-formatting`,`st-ws-mode-ai-config`,`st-ws-mode-flat`,`st-ws-mode-tt-assistant`,`st-ws-sec-block`,`st-ws-stack-cols`,`st-ws-anchor-flash`,`st-ws-paged-hidden`,`st-ws-ext-flat-cols`,`st-ws-order-parent`,`st-ws-order-item`,`st-ws-block-hidden`,`st-ws-sec-collapsed`],R=null,ui=null,z=null,di=new Map;function ea(){if(z)return z;try{let e=localStorage.getItem(oi),t=e?JSON.parse(e):null;z=t&&typeof t==`object`&&!Array.isArray(t)?t:{}}catch{z={}}return z}function ta(){if(z)try{localStorage.setItem(oi,JSON.stringify(z))}catch{}}function na(){z={};try{localStorage.removeItem(oi)}catch{}}function ra(e,t,n=0){let r=t.id||``,i=t.parentElement&&t.parentElement.id&&t.parentElement.id!==`extensions_settings`&&t.parentElement.id!==`extensions_settings2`?t.parentElement.id:``,a=J(t,`drawer-${n}`);return`${e||`ws`}::${r||i||a}`}function ia(t){if(!e(t))return null;let n=t.querySelector(`:scope > .inline-drawer-content`),r=[...t.querySelectorAll(`.inline-drawer-toggle`)].find(e=>e.closest(`.inline-drawer`)===t);return{content:n,toggle:r,icon:r?.matches(`.inline-drawer-icon`)?r:r?.querySelector(`.inline-drawer-icon`)}}function aa(t){if(!e(t))return!1;let n=ia(t);if(!n)return!1;if(e(n.icon)&&typeof R?.isInlineDrawerOpen==`function`)try{return!!R.isInlineDrawerOpen(t)}catch{}return n.icon?.classList.contains(`up`)?!0:n.icon?.classList.contains(`down`)?!1:e(n.content)?getComputedStyle(n.content).display!==`none`:!1}function B(t,n){if(!e(t))return;let r=!!n,i=ia(t);if(i){if(e(i.icon)&&typeof R?.setInlineDrawerOpen==`function`)try{!!R.isInlineDrawerOpen?.(t)!==r&&R.setInlineDrawerOpen(t,r);return}catch{}e(i.icon)&&(i.icon.classList.toggle(`up`,r),i.icon.classList.toggle(`down`,!r),i.icon.classList.contains(`fa-circle-chevron-down`)||i.icon.classList.contains(`fa-circle-chevron-up`))&&(i.icon.classList.toggle(`fa-circle-chevron-up`,r),i.icon.classList.toggle(`fa-circle-chevron-down`,!r)),e(i.content)&&(i.content.style.display=r?`block`:`none`)}}function oa(){try{let e=window.TauriTavernAndroidSystemUiBridge;if(typeof e?.isImmersiveFullscreenEnabled==`function`)return!!e.isImmersiveFullscreenEnabled()}catch{}return!1}function sa(){document.body.classList.toggle(`st-mob-fullscreen`,oa())}function ca(e,t){let n=globalThis.__TAURITAVERN_PANEL_RUNTIME__,r=e?.dataset?.ttRuntimeSlotId;if(n&&r&&e?.isConnected)try{n.setVisible?.(r,!!t),t&&n.reconcile?.()}catch{}}function la(e,t){if(e){if(typeof R?.setTopLevelDrawerOpen==`function`)try{R.setTopLevelDrawerOpen(e,!!t);return}catch{}e.classList.toggle(`openDrawer`,!!t),e.classList.toggle(`closedDrawer`,!t),t&&e.style.display===`none`&&e.style.removeProperty(`display`)}}var V={mounted:!1,root:null,els:null,activeModule:null,hosted:null,subItems:[],activeSubId:null,activeFavKey:null,subQuery:``,organizing:!1,hiddenSecOpen:!1,favPickerOpen:!1,favPickerTab:`quick`,favPickerQuery:``,suppressSubClickUntil:0,ctxMenuEl:null,scrollSpyRaf:0,scrollSpyLockUntil:0,refreshAnchorsTimer:0,hostedObserver:null,onStateChange:null,onMountWorldInfo:null,onUnmountWorldInfo:null,onSkinChange:null,getQuickTools:null,triggerQuickTool:null,outsidePointerHandler:null,escHandler:null,unsubPrefs:null,unsubFavs:null,unbindSwipe:null},ua={"st-quick-tt":{title:`TT 工具`,icon:`fa-solid fa-bolt`,mode:`quick-tool`},"st-quick-community":{title:`插件菜单`,icon:`fa-solid fa-wand-magic-sparkles`,mode:`quick-tool`},"st-quick-topbar":{title:`顶栏插件`,icon:`fa-solid fa-puzzle-piece`,mode:`quick-tool`}};function H(e){if(si[e])return si[e];if(ua[e])return ua[e];let t=document.getElementById(e),n=t?.querySelector(`:scope > .drawer-toggle .drawer-icon`);return{title:n?.getAttribute(`title`)||t?.querySelector(`:scope > .drawer-toggle`)?.getAttribute(`title`)||e,icon:[...n?.classList??[]].filter(e=>e.startsWith(`fa-`)).join(` `)||`fa-solid fa-puzzle-piece`,mode:`generic`}}function da(){let e=document.getElementById(`top-settings-holder`),t=[];if(N().showWorkspaceFavorites!==!1&&t.push({id:l,...si[l]}),e)for(let n of e.querySelectorAll(`:scope > .drawer`)){let e=n.id;e&&o.has(e)&&(e===`WI-SP-button`?t.push({id:`worldinfo`,...si.worldinfo}):t.push({id:e,...H(e)}))}return t.push({id:`st-ui-settings`,...si[`st-ui-settings`]}),t}function eo(e){if(!e)return;y(e),e.classList.remove(...li),delete e.dataset.btuSecTitle;let t=li.map(e=>`.${e}`).join(`,`);for(let n of e.querySelectorAll(t))n.classList.remove(...li),n.style.removeProperty(`--btu-ws-order`);for(let t of e.querySelectorAll(`[data-btu-drawer-key]`))delete t.dataset.btuDrawerKey;for(let t of e.querySelectorAll(`[data-btu-sec-title]`))delete t.dataset.btuSecTitle}function to(){return N().wsLayoutMode===`paged`?`paged`:`scroll`}function no(){let e=V.els?.stage;if(e){e.classList.remove(`is-paged-mode`);for(let t of e.querySelectorAll(`.st-ws-paged-hidden`))t.classList.remove(`st-ws-paged-hidden`)}}function ro(t,n){let r=n;for(;r&&r!==t&&r.parentElement;){let t=r.parentElement;for(let n of[...t.children])n!==r&&e(n)&&n.classList.add(`st-ws-paged-hidden`);r=t}}function io(e){let t=V.subItems.findIndex(t=>t.id===e);if(t<0)return V.subItems[0]||null;if(V.subItems[t].kind!==`anchor-sub`)return V.subItems[t];for(let e=t-1;e>=0;e--)if(V.subItems[e].kind!==`anchor-sub`)return V.subItems[e];return V.subItems[t]}function ao(t){if(!e(t))return;let n=t,r=V.hosted?.node||V.els?.stage;for(;n&&(!r||r.contains(n)||n===r)&&(k(n,`DETAILS`)&&!n.open&&(n.open=!0),n.classList?.contains(`inline-drawer`)&&B(n,!0),n!==r);)n=n.parentElement}function oo(t=V.activeSubId){let n=V.els?.stage;if(!n||V.activeModule===`st-ws-favorites`||(no(),!(to()===`paged`&&V.subItems.length>1)))return;let r=V.subItems.find(e=>e.id===t)||V.subItems[0];if(!r)return;let i=io(r.id)||r;if(V.activeModule===`st-ui-settings`){n.classList.add(`is-paged-mode`);let e=r.el?.closest?.(`.st-set-card`)||i.el||r.el;for(let t of n.querySelectorAll(`.st-set-card`))t!==e&&t.classList.add(`st-ws-paged-hidden`);return}let a=V.hosted?.node;if(!a||a.classList.contains(`st-ws-mode-tt-assistant`))return;n.classList.add(`is-paged-mode`);let o=V.hosted.mode;if(ao(r.el),o===`user-settings`){let t=a.querySelector(`#user-settings-block-content`),n=[a.querySelector(`#UI-Theme-Block`),a.querySelector(`#UI-Customization`),a.querySelector(`#power-user-options-block`)].filter(Boolean),o=[...a.children].filter(n=>e(n)&&n!==t);if(i.id===`us-top`)t&&t.classList.add(`st-ws-paged-hidden`);else{for(let e of o)e.classList.add(`st-ws-paged-hidden`);let e=n.find(e=>e===r.el||e.contains(r.el)||e===i.el)||n[0];for(let t of n)t!==e&&t.classList.add(`st-ws-paged-hidden`)}return}if(o===`formatting`){let e=[a.querySelector(`#ContextSettings`),a.querySelector(`#InstructSettingsColumn`),a.querySelector(`#SystemPromptColumn`)].filter(Boolean);if(r.kind!==`tt-assistant`){let t=e.find(e=>e===r.el||e.contains(r.el)||e===i.el)||e[0];for(let n of e)n!==t&&n.classList.add(`st-ws-paged-hidden`)}return}if(o===`extensions`){let t=a.querySelector(`#extensions_settings`),n=a.querySelector(`#extensions_settings2`),r=t?.parentElement&&t.parentElement!==a?t.parentElement:null,o=[...a.children].filter(i=>e(i)&&i!==r&&i!==t&&i!==n),s=K(i.el);if(i.id===`__top__`)r?r.classList.add(`st-ws-paged-hidden`):(t?.classList.add(`st-ws-paged-hidden`),n?.classList.add(`st-ws-paged-hidden`));else if(e(s)&&a.contains(s)){for(let e of o)e.classList.add(`st-ws-paged-hidden`);ro(a,s);let t=s.classList.contains(`inline-drawer`)?s:s.querySelector(`:scope > .inline-drawer`)||s.querySelector(`.inline-drawer`);e(t)&&B(t,!0)}return}let s=K(i.el),c=t=>e(t)&&(t.matches(`.inline-drawer, details, .st-ws-sec-block, .st-set-card`)||t.id===`completion_prompt_manager`||!t.matches(`h3, h4, .standoutHeader, .title_restorable`));if(i.id===`__top__`||i.kind===`anchor-top`)for(let e of V.subItems)e.kind!==`anchor-sub`&&e.id!==i.id&&e.el&&e.el!==a&&c(e.el)&&(e.el.contains(s||a)||e.el.classList.add(`st-ws-paged-hidden`));else if(e(s)&&a.contains(s)){if(c(s))ro(a,s);else for(let t of a.querySelectorAll(`.inline-drawer, details, .st-ws-sec-block, #completion_prompt_manager`))e(t)&&!t.contains(s)&&t.classList.add(`st-ws-paged-hidden`);s.classList.contains(`inline-drawer`)&&B(s,!0)}}function U(e){let t=V.els;if(!t?.mobMoreMenu||!t?.mobMoreBtn)return;let n=!!e&&!t.mobMoreWrap?.hidden;t.mobMoreMenu.hidden=!n,t.mobMoreBtn.classList.toggle(`is-open`,n),t.mobMoreBtn.setAttribute(`aria-expanded`,n?`true`:`false`)}function so(){let e=V.els;if(!e?.mobMoreWrap)return;let t=!!(e.layoutToggle&&!e.layoutToggle.hidden||e.expandToggle&&!e.expandToggle.hidden);e.mobMoreWrap.hidden=!t,t||U(!1)}function co(){let e=V.els?.layoutToggle;if(!e)return;let t=V.subItems.length>1&&V.activeModule!==`worldinfo`&&V.activeModule!==`st-ws-favorites`;e.hidden=!t;let n=to()===`paged`;t&&(e.classList.toggle(`is-active`,n),e.title=n?`切换为平铺滚动`:`切换为分页浏览`,e.innerHTML=n?`<i class="fa-solid fa-bars-staggered"></i><span>平铺</span>`:`<i class="fa-regular fa-clone"></i><span>分页</span>`);let r=V.els?.mobMoreLayout;r&&(r.hidden=!t,t&&(r.classList.toggle(`is-active`,n),r.innerHTML=n?`<i class="fa-solid fa-bars-staggered"></i><span>切换为平铺滚动</span>`:`<i class="fa-regular fa-clone"></i><span>切换为分页浏览</span>`)),V.els?.mobMoreBtn?.classList.toggle(`has-active`,t&&n),so()}function lo(){let t=V.els?.stage;if(!t||V.activeModule===`worldinfo`)return{drawers:[],details:[]};let n=V.hosted?.node||t,r=G(n,!0);return{drawers:[...n.querySelectorAll(`.inline-drawer`)].filter(t=>!e(t)||t.closest(`.st-ws-paged-hidden`)||!G(t,r)?!1:!!ia(t)?.toggle),details:[...n.querySelectorAll(`details`)].filter(e=>!k(e,`DETAILS`)||e.closest(`.st-ws-paged-hidden`)||!G(e,r)?!1:!!e.querySelector(`:scope > summary`))}}function W(){let e=V.els?.expandToggle;if(!e)return;let t=V.els?.mobMoreExpand;if(V.activeModule===`worldinfo`){e.hidden=!0,t&&(t.hidden=!0),so();return}let{drawers:n,details:r}=lo(),i=n.length+r.length;if(e.hidden=i===0,t&&(t.hidden=i===0),i===0){so();return}let a=0;for(let e of n)aa(e)||(a+=1);for(let e of r)e.open||(a+=1);let o=a===0;e.classList.toggle(`is-active`,o),e.title=o?`全部折叠`:`全部展开`,e.innerHTML=o?`<i class="fa-solid fa-angles-up"></i><span>折叠</span>`:`<i class="fa-solid fa-angles-down"></i><span>展开</span>`,t&&(t.classList.toggle(`is-active`,o),t.innerHTML=o?`<i class="fa-solid fa-angles-up"></i><span>全部折叠</span>`:`<i class="fa-solid fa-angles-down"></i><span>全部展开</span>`),so()}function uo(){let{drawers:e,details:t}=lo();if(e.length+t.length===0)return;let n=e.some(e=>!aa(e))||t.some(e=>!e.open),r=ea(),i=!1;for(let t of e){B(t,n);let e=t.dataset.btuDrawerKey;e&&(n?Object.hasOwn(r,e)&&(delete r[e],i=!0):(r[e]=!0,i=!0))}for(let e of t)e.open=n;i&&ta(),W(),V.hosted?.node?rl():cc()}function es(t){if(!e(t))return!0;let n=t.tagName.toUpperCase();if([`TEMPLATE`,`SCRIPT`,`STYLE`,`LINK`,`META`,`BR`,`HR`].includes(n)||t.hidden||/_template$/i.test(t.id||``)||t.style.display===`none`)return!0;let r=getComputedStyle(t);return r.display===`none`||r.visibility===`hidden`||t.children.length===0&&t.textContent.trim().length===0}function G(t,n=!0){if(!e(t)||es(t))return!1;if(!n||t.getClientRects().length>0)return!0;if(getComputedStyle(t).display!==`contents`)return!1;for(let n of t.children)if(e(n)&&G(n,!0))return!0;return!1}function K(t){if(!e(t))return t;let n=t,r=0;for(;e(n)&&r<5&&getComputedStyle(n).display===`contents`;){let t=[...n.children].find(t=>e(t)&&!es(t)&&t.classList.contains(`inline-drawer`))||[...n.children].find(t=>e(t)&&!es(t)&&(t.getClientRects().length>0||getComputedStyle(t).display===`contents`));if(!t)break;n=t,r+=1}return n}function ts(t){let n=K(t);return e(n)?n.getBoundingClientRect():{top:0,bottom:0,left:0,right:0}}function q(t,n=36){if(!e(t))return``;let r=t.cloneNode(!0);if(e(r))for(let e of r.querySelectorAll(`.inline-drawer-content, .inline-drawer-icon, button, .menu_button, .right_menu_button, .notes-link, .fa, i, svg, select, input, textarea`))e.remove();let i=String(r.textContent??``).replace(/\s+/g,` `).replace(/[:：]\s*$/,``).trim();return i||(i=String(t.textContent??``).replace(/\s+/g,` `).replace(/[:：]\s*$/,``).trim()),i?i.slice(0,n):``}function ns(t,n=36){if(!e(t))return``;let r=[t.querySelector(`b`),t.querySelector(`strong`),t.querySelector(`h3, h4`),t.querySelector(`span:not(.inline-drawer-icon)`),t];for(let e of r){if(!e)continue;let t=q(e,n);if(t)return t}return``}function J(t,n=`未命名分组`){if(!e(t))return n;let r=t.querySelector(`:scope > .inline-drawer-toggle`);if(r){let e=ns(r,36);if(e)return e}let i=[t.querySelector(`:scope > summary`),t.querySelector(`:scope > .st-set-card-head .st-set-card-h`),t.querySelector(`.st-set-card-h`),t.querySelector(`.st-modern-card-title`),t.querySelector(`:scope > .standoutHeader, :scope > .title_restorable`),t.querySelector(`:scope > h3, :scope > h4`)];for(let e of i){if(!e)continue;let t=q(e,36);if(t)return t}let a=t.querySelector(`.inline-drawer-toggle`);if(a&&a!==r){let e=ns(a,36);if(e)return e}let o=[t.querySelector(`summary`),t.querySelector(`.standoutHeader, h3, h4`)];for(let e of o){if(!e)continue;let t=q(e,36);if(t)return t}return n}function rs(){if(clearTimeout(V.refreshAnchorsTimer),V.refreshAnchorsTimer=0,V.hostedObserver&&(V.hostedObserver.disconnect(),V.hostedObserver=null),V.scrollSpyRaf&&(cancelAnimationFrame(V.scrollSpyRaf),V.scrollSpyRaf=0),V.activeModule===`worldinfo`&&V.onUnmountWorldInfo?.(),V.hosted){let{node:e,origParent:t,origNextSibling:n,iconEl:r,wasPinned:i}=V.hosted;eo(e),i||e.classList.remove(`pinnedOpen`),t&&(n&&n.parentElement===t?t.insertBefore(e,n):t.appendChild(e)),la(e,!1),ca(e,!1),r&&(r.classList.remove(`openIcon`),r.classList.add(`closedIcon`)),V.hosted=null}V.els&&(V.els.stage.innerHTML=``,V.els.stage.classList.remove(`is-worldinfo`,`is-custom`,`is-tt-assistant`)),V.subItems=[],V.activeSubId=null,V.subQuery=``}function is(t,n=G(t,!0)){return e(t)?[...t.querySelectorAll(`.inline-drawer`)].filter(e=>{if(!G(e,n))return!1;let r=e.parentElement?.closest(`.inline-drawer`);if(r&&t.contains(r))return!1;let i=ia(e);return!!(i?.toggle&&q(i.toggle))}):[]}function Y(e,t,{onlyNew:n=!1}={}){let r=is(e),i=ea();r.forEach((e,r)=>{if(n&&e.dataset.btuDrawerKey)return;let a=ra(t,e,r);e.dataset.btuDrawerKey=a,B(e,i[a]!==!0)})}function as(t,{scopeVisible:n=!0,parentLabel:r=``,maxItems:i=24}={}){if(!e(t))return[];let a=[],o=new Set,s=new Set;r&&s.add(r.toLowerCase());let c=(t.classList.contains(`inline-drawer`)?ia(t):null)?.toggle||null,l=t.querySelectorAll(`.inline-drawer, details, .standoutHeader, .title_restorable, .st-set-subhead, h3, h4`);for(let r of l){if(a.length>=i)break;if(!e(r)||r===t||o.has(r)||!G(r,n)||c&&c.contains(r))continue;let l=r.closest(`.inline-drawer`);if(l&&l!==t&&t.contains(l)){if(r!==l)continue;let e=l.parentElement?.closest(`.inline-drawer`);if(e&&e!==t&&t.contains(e))continue}if(r.closest(`button, .menu_button, .right_menu_button, .popup, .st-set-card-head`)||r.classList.contains(`inline-drawer-toggle`))continue;if(!r.classList.contains(`inline-drawer`)){let e=r.closest(`.inline-drawer-toggle`);if(e&&e!==c)continue}let u=r.matches(`h3, h4`)?r.closest(`.standoutHeader, .title_restorable`):null;if(u&&t.contains(u)&&o.has(u)||!r.matches(`.inline-drawer, details, .standoutHeader, .st-set-subhead`)&&r.closest(`.range-block-range`))continue;let d=K(r),f=``;if(r.classList.contains(`inline-drawer`)){let e=ia(r);if(!e?.toggle)continue;f=q(e.toggle,36)}else if(k(r,`DETAILS`)){let e=r.querySelector(`:scope > summary`);if(!e||!G(e,n))continue;f=q(e,36)}else f=q(r,36);if(!f)continue;let p=f.toLowerCase();s.has(p)||(o.add(r),u&&o.add(u),s.add(p),a.push({label:f,el:d}))}return a}function os(e,{id:t,label:n,kind:r=`anchor`,el:i,scopeVisible:a=!0,withSubs:o=!0}){let s=K(i);e.push({primary:{id:t,label:n,kind:r,el:s},subs:o?as(s,{scopeVisible:a,parentLabel:n}).map((e,n)=>({id:`${t}-sub-${n}`,label:e.label,kind:`anchor-sub`,el:e.el})):[]})}function ss(e,t,n=!0){t.length>1&&n&&t.sort((e,t)=>ts(e.primary.el).top-ts(t.primary.el).top);let r=e?[e]:[];for(let e of t)r.push(e.primary,...e.subs);return r}function cs(t,n=G(t,!0)){let r=[],i=t.querySelector(`#UI-Theme-Block`),a=t.querySelector(`#UI-Customization`),o=t.querySelector(`#power-user-options-block`),s=t.querySelector(`#user-settings-block-content`),c=[...t.children].filter(t=>e(t)&&t!==s&&G(t,n));if(c.length>0){let e=!!t.querySelector(`#tauritavern_settings_button`);r.push({id:`us-top`,label:e?`TauriTavern 设置与语言`:`语言、账号与搜索`,kind:`anchor-top`,el:c[0]})}let l=[{el:i,id:`us-theme`,label:`UI 主题与外观`},{el:a,id:`us-char`,label:`角色与其他设置`},{el:o,id:`us-chat`,label:`聊天与消息处理`}];for(let e of l)e.el&&G(e.el,n)&&(e.el.classList.add(`st-ws-sec-block`),e.el.dataset.btuSecTitle=e.label,r.push({id:e.id,label:e.label,kind:`anchor`,el:e.el}),as(e.el,{scopeVisible:n,parentLabel:e.label}).forEach((t,n)=>{r.push({id:`${e.id}-d${n}`,label:t.label,kind:`anchor-sub`,el:t.el})}));return r}function ls(e,t=G(e,!0)){let n=[],r=e.querySelector(`:scope > #tt-assistant`);r&&n.push({id:`af-tt-assistant`,label:`应用助手 (TauriTavern)`,kind:`tt-assistant`,el:r});let i=[{el:e.querySelector(`#ContextSettings`),id:`af-ctx`,label:`上下文模板`},{el:e.querySelector(`#InstructSettingsColumn`),id:`af-inst`,label:`指令模式`},{el:e.querySelector(`#SystemPromptColumn`),id:`af-sys`,label:`系统提示词与停止词`}];i[0].el&&i[0].el.parentElement?.classList.add(`st-ws-stack-cols`);for(let e of i)e.el&&G(e.el,t)&&(e.el.classList.add(`st-ws-sec-block`),e.el.dataset.btuSecTitle=e.label,n.push({id:e.id,label:e.label,kind:`anchor`,el:e.el}),as(e.el,{scopeVisible:t,parentLabel:e.label}).forEach((t,r)=>{n.push({id:`${e.id}-sub${r}`,label:t.label,kind:`anchor-sub`,el:t.el})}));return n}function us(t,n=G(t,!0)){let r={id:`__top__`,label:`预设与采样参数`,kind:`anchor-top`,el:t},i=[],a=new Set,o=new Set([`预设与采样参数`]);is(t,n).forEach((e,t)=>{let r=J(e,`高级参数 ${t+1}`);a.add(e),o.add(r.toLowerCase()),os(i,{id:`ai-sec-${t}`,label:r,el:e,scopeVisible:n})});let s=t.querySelector(`#completion_prompt_manager`);e(s)&&G(s,n)&&(s.classList.add(`st-ws-sec-block`),s.dataset.btuSecTitle=`提示词列表`,a.add(s),o.add(`提示词列表`),os(i,{id:`ai-prompts`,label:`提示词列表`,el:s,scopeVisible:n,withSubs:!1}));let c=t.querySelectorAll(`h4, .standoutHeader`),l=0;for(let t of c){if(!e(t)||!G(t,n)||t.closest(`.inline-drawer, #respective-presets-block, #completion_prompt_manager, #range_block_openai, button, .menu_button, .range-block-range`))continue;let r=q(t,36);r&&!o.has(r.toLowerCase())&&(a.has(t)||(a.add(t),o.add(r.toLowerCase()),os(i,{id:`ai-blk-${++l}`,label:r,el:t,scopeVisible:n,withSubs:!1})))}return ss(r,i,n)}function ds(e,t=G(e,!0)){let n={id:`__top__`,label:`扩展管理与总览`,kind:`anchor-top`,el:e},r=[e.querySelector(`#extensions_settings`),e.querySelector(`#extensions_settings2`)].filter(Boolean);r[0]?.parentElement&&r[0].parentElement!==e&&r[0].parentElement.classList.add(`st-ws-stack-cols`);let i=[],a=new Set,o=0;for(let e of r)if(G(e,t))for(let n of[...e.children]){if(!G(n,t))continue;let e=[...n.children].filter(e=>G(e,t)&&(e.classList.contains(`inline-drawer`)||!!e.querySelector(`:scope > .inline-drawer`)));if((n.classList.contains(`extension_container`)||n.hasAttribute(`script_id`))&&e.length>1)for(let n of e){let e=K(n),r=J(e,``)||J(n,``);if(!r)continue;let s=r.toLowerCase();a.has(s)||(a.add(s),os(i,{id:`ext-${++o}`,label:r,el:e,scopeVisible:t}))}else{let e=K(n),r=J(e,``)||J(n,``);if(!r)continue;let s=r.toLowerCase();if(a.has(s))continue;a.add(s),os(i,{id:`ext-${++o}`,label:r,el:e,scopeVisible:t})}}let s=[n];for(let e of i)s.push(e.primary,...e.subs);return s}function ec(t,n){let r=t?.parentElement;return!e(r)||r===n||!n.contains(r)||r.matches(`form, .drawer-content, .flexFlowColumn.drawer-content`)?t:r.classList.contains(`inline-drawer`)||r.classList.contains(`st-set-card`)||r.querySelectorAll(`:scope > h3, :scope > h4, :scope > .standoutHeader, :scope > .inline-drawer`).length===1&&r.children.length<=6?r:t}function tc(t,n,r=G(t,!0)){let i={id:`__top__`,label:n,kind:`anchor-top`,el:t},a=[],o=is(t,r),s=new Set([String(n||``).toLowerCase()]),c=new Set;o.forEach((e,t)=>{let n=J(e,`分组 ${t+1}`);c.add(e),s.add(n.toLowerCase()),os(a,{id:`gen-sec-${t}`,label:n,el:e,scopeVisible:r})});let l=0,u=t.querySelectorAll(`details, .standoutHeader, .title_restorable, h3, h4`);for(let i of u){if(!e(i)||!G(i,r)||i.closest(`.inline-drawer, button, .menu_button, .right_menu_button, .popup, .range-block-range`)||o.some(e=>e.contains(i)))continue;if(i.matches(`h3, h4`)){let e=i.closest(`.standoutHeader, .title_restorable`);if(e&&c.has(e))continue}let u=k(i,`DETAILS`)?q(i.querySelector(`:scope > summary`),36):q(i,36);if(!u)continue;let d=u.toLowerCase();if(s.has(d)||d===`api`&&n===`API 连接`)continue;let f=k(i,`DETAILS`)?i:ec(i,t);c.has(f)||(c.add(i),c.add(f),s.add(d),os(a,{id:`gen-blk-${++l}`,label:u,el:f,scopeVisible:r,withSubs:f!==i&&!f.matches(`h3, h4`)}))}return a.length===0?[]:ss(i,a,r)}function nc(e){let t=[...e.querySelectorAll(`.st-set-card`)],n=[];return t.forEach((e,t)=>{let r=J(e,`设置分组 ${t+1}`),i=`set-sec-${t}`;n.push({id:i,label:r,kind:t===0?`anchor-top`:`anchor`,el:e}),as(e,{scopeVisible:!0,parentLabel:r}).forEach((e,t)=>{n.push({id:`${i}-sub-${t}`,label:e.label,kind:`anchor-sub`,el:e.el})})}),n}function rc(e,t,n,r=!0){return n===`extensions`?ds(t,r):n===`user-settings`?cs(t,r):n===`formatting`?ls(t,r):n===`ai-config`?us(t,r):n===`generic`?tc(t,H(e).title,r):[]}function ic(e,{scrollSidebar:t=!1,scrollMobTabs:n=!1}={}){if(!e)return;let r=V.activeSubId!==e;V.activeSubId=e;let i=V.els?.subList;if(i){let n=null;for(let t of i.querySelectorAll(`.st-ws-sub-row[data-sub-id]`)){let r=t.dataset.subId===e;t.classList.toggle(`is-active`,r),t.querySelector(`.st-ws-sub-item`)?.classList.toggle(`is-active`,r),r&&(n=t)}t&&r&&n&&n.scrollIntoView?.({block:`nearest`,behavior:`auto`})}let a=V.els?.mobTabs;if(a&&!a.hidden){let t=null;for(let n of a.querySelectorAll(`.st-ws-mob-tab`)){let r=n.dataset.subId===e;n.classList.toggle(`is-active`,r),r&&(t=n)}if(n&&t){let e=t.offsetLeft-(a.clientWidth-t.offsetWidth)/2;a.scrollTo({left:Math.max(0,e),behavior:`smooth`})}}}function ac(t,n){if(t&&t.id===`AdvancedFormatting`){if(t.classList.toggle(`st-ws-mode-tt-assistant`,n),t.classList.toggle(`st-ws-mode-formatting`,!n),V.els?.stage?.classList.toggle(`is-tt-assistant`,n),n){if(t.dataset.ttAssistant!==`assistant`){let n=t.querySelector(`#tt-assistant .ttia-return`);e(n)?n.click():t.dataset.ttAssistant=`assistant`}}else if(t.dataset.ttAssistant===`assistant`){let n=t.querySelector(`#tt-assistant .ttia-advanced`);e(n)?n.click():t.dataset.ttAssistant=`advanced`}}}function oc(t){let n=V.subItems.find(e=>e.id===t);if(!n||!V.els?.stage)return;let r=V.hosted?.node;if(n.kind===`tt-assistant`){no(),ac(r,!0),ic(t,{scrollSidebar:!0,scrollMobTabs:!0});return}r?.id===`AdvancedFormatting`&&r.classList.contains(`st-ws-mode-tt-assistant`)&&(ac(r,!1),Y(r,V.activeModule)),ic(t,{scrollSidebar:!0,scrollMobTabs:!0}),V.scrollSpyLockUntil=Date.now()+480;let i=V.els.stage,a=K(n.el);if(e(a)&&(a.classList.remove(`st-ws-sec-collapsed`),a.closest?.(`.st-ws-sec-collapsed`)?.classList.remove(`st-ws-sec-collapsed`)),ao(a),e(a)){let t=a.classList.contains(`inline-drawer`)?a:a.querySelector(`:scope > .inline-drawer`)||a.querySelector(`.inline-drawer`);e(t)&&(n.hidden||n.groupHidden)&&B(t,!0)}if(to()===`paged`){if(oo(t),e(a)&&a!==r&&(n.kind===`anchor-sub`||a.matches(`h3, h4, .standoutHeader, .title_restorable`))){let e=i.getBoundingClientRect(),t=ts(a);i.scrollTop=Math.max(0,i.scrollTop+(t.top-e.top)-14)}else i.scrollTop=0;W();return}if(n.pinnedTop||!a||a===r){i.scrollTo({top:0,behavior:`smooth`}),W();return}let o=i.getBoundingClientRect(),s=ts(a),c=Math.max(0,i.scrollTop+(s.top-o.top)-14);i.scrollTo({top:c,behavior:`smooth`}),a.classList.remove(`st-ws-anchor-flash`),a.offsetWidth,a.classList.add(`st-ws-anchor-flash`),window.setTimeout(()=>a?.classList?.remove(`st-ws-anchor-flash`),900),W()}function sc(){if(V.scrollSpyRaf=0,!V.mounted||!V.els?.stage||V.subItems.length<2||V.activeModule===`st-ws-favorites`||to()===`paged`||Date.now()<V.scrollSpyLockUntil||V.hosted?.node?.classList.contains(`st-ws-mode-tt-assistant`))return;let e=V.els.stage,t=V.subItems.filter(e=>e.kind!==`tt-assistant`);if(t.length===0)return;if(e.scrollTop<=20){ic(t[0].id,{scrollSidebar:!0,scrollMobTabs:!0});return}if(e.scrollTop+e.clientHeight>=e.scrollHeight-24){ic(t[t.length-1].id,{scrollSidebar:!0,scrollMobTabs:!0});return}let n=e.getBoundingClientRect().top+96,r=t[0].id,i=-1/0;for(let e of t){if(!e.el?.isConnected||!G(e.el,!0))continue;let t=ts(e.el);t.top<=n&&t.top>=i&&(i=t.top,r=e.id)}ic(r,{scrollSidebar:!0,scrollMobTabs:!0})}function cc(){V.scrollSpyRaf||(V.scrollSpyRaf=requestAnimationFrame(sc))}function lc(e,t){if(e.length!==t.length)return!1;for(let n=0;n<e.length;n++)if(e[n].id!==t[n].id||e[n].key!==t[n].key||e[n].label!==t[n].label||e[n].kind!==t[n].kind||e[n].hidden!==t[n].hidden||e[n].el!==t[n].el)return!1;return!0}function uc(){if(V.els?.stage&&V.activeModule!==`st-ws-favorites`&&V.activeModule!==`worldinfo`){if(V.activeModule===`st-ui-settings`){let t=V.els.stage.querySelector(`.st-set-page`);e(t)&&T({scope:t,mode:`custom-settings`,items:V.subItems,setDrawerOpen:B})}else V.hosted?.node&&T({scope:V.hosted.node,mode:V.hosted.mode,items:V.subItems,setDrawerOpen:B})}}function dc(t){let n=K(t?.el);if(!e(n))return;if(n.classList.remove(`st-ws-sec-collapsed`),k(n,`DETAILS`)){n.open=!0;return}let r=n.classList.contains(`inline-drawer`)?n:n.querySelector(`:scope > .inline-drawer`)||n.querySelector(`.inline-drawer`);if(e(r)&&!n.classList.contains(`st-ws-sec-block`)){let e=r.dataset.btuDrawerKey,t=ea();e&&t[e]===!0||B(r,!0)}}function el({preserveScroll:e=!0}={}){if(V.activeModule===`st-ws-favorites`){Q(),il();return}let t=V.els?.stage,n=t?t.scrollTop:0,r=V.subItems.find(e=>e.id===V.activeSubId)?.el??null;if(V.activeModule===`st-ui-settings`){let i=t?.querySelector(`.st-set-page`)||t;y(i);let a=!!t?.classList.contains(`is-paged-mode`);if(a&&no(),V.subItems=p(`st-ui-settings`,nc(t)),uc(),r){let e=V.subItems.find(e=>e.el===r);e&&(V.activeSubId=e.id)}V.subItems.some(e=>e.id===V.activeSubId)||(V.activeSubId=V.subItems.find(e=>!e.hidden&&!e.groupHidden)?.id??V.subItems[0]?.id??null),Q(),oo(V.activeSubId),W(),e&&t&&!a&&(t.scrollTop=n)}else if(V.hosted?.node){let i=V.hosted.node,a=V.hosted.mode,o=!!t?.classList.contains(`is-paged-mode`);if(o&&no(),y(i),V.subItems=p(V.activeModule,rc(V.activeModule,i,a,!0)),uc(),r){let e=V.subItems.find(e=>e.el===r);e&&(V.activeSubId=e.id)}V.subItems.some(e=>e.id===V.activeSubId)||(V.activeSubId=V.subItems.find(e=>!e.hidden&&!e.groupHidden)?.id??V.subItems[0]?.id??null),Q(),oo(V.activeSubId),W(),e&&t&&!o&&(t.scrollTop=n)}}function tl(){let e=V.hosted;if(!e?.node||!e.node.isConnected)return;if(V.activeModule===`st-ws-favorites`){V.activeFavKey&&nd(V.activeFavKey,{preserveHosted:!0});return}let t=e.node,n=e.mode,r=V.activeSubId,i=V.subItems.find(e=>e.id===r)?.el??null,a=!!V.els?.stage?.classList.contains(`is-paged-mode`);a&&no(),n===`extensions`&&Y(t,V.activeModule,{onlyNew:!0});let o=p(V.activeModule,rc(V.activeModule,t,n,!0)),s=!lc(V.subItems,o);if(V.subItems=o,i){let e=V.subItems.find(e=>e.el===i);e&&(V.activeSubId=e.id)}V.subItems.some(e=>e.id===V.activeSubId)||(V.activeSubId=V.subItems.find(e=>!e.hidden&&!e.groupHidden)?.id??V.subItems[0]?.id??null),uc(),s&&Q(),(a||s)&&oo(V.activeSubId),W(),s&&di.delete(V.activeModule)}function nl(t){if(V.hostedObserver&&(V.hostedObserver.disconnect(),V.hostedObserver=null),typeof MutationObserver!=`function`)return;let n=[t.querySelector(`#extensions_settings`),t.querySelector(`#extensions_settings2`)].filter(e);if(n.length===0)return;let r=t=>{if(n.includes(t.target)||e(t.target)&&(t.target.hasAttribute(`script_id`)||t.target.classList.contains(`extension_container`)))return!0;for(let n of[t.addedNodes,t.removedNodes])for(let t of n)if(e(t)&&(t.matches(`.inline-drawer, .inline-drawer-toggle, details, summary, h3, h4, .standoutHeader, [script_id]`)||t.querySelector?.(`.inline-drawer, details, h3, h4, .standoutHeader`)))return!0;return!1},i=new MutationObserver(e=>{V.hosted?.node===t&&V.hosted.mode===`extensions`&&e.some(r)&&rl()});for(let e of n)i.observe(e,{childList:!0,subtree:!0});V.hostedObserver=i}function rl(){clearTimeout(V.refreshAnchorsTimer),V.refreshAnchorsTimer=window.setTimeout(()=>{V.refreshAnchorsTimer=0,tl()},140)}function il(){let e=V.els?.modalRail;if(!e)return;let t=n();e.innerHTML=da().map(e=>{let n=e.id===l,r=n&&t>0?`<em class="st-ws-mbtn-cnt">${t}</em>`:``;return`
            <button type="button" class="st-ws-mbtn${n?` is-fav-mod`:``}${e.id===V.activeModule?` is-active`:``}" data-ws-mod="${f(e.id)}" title="${f(e.title)}">
                <i class="${f(e.icon)}"></i>
                <span>${f(e.title)}</span>
                ${r}
            </button>`}).join(``)}function X(e){e&&U(!1),V.root?.classList.toggle(`is-sub-drawer-open`,!!e)}function al(){return window.innerWidth<=768}function ol(e,t={}){if(!al()||t.target||t.focusKey||t.favKey||t.openPicker)return!1;let r=N();return e===`st-ws-favorites`?r.mobWsFavAutoOpenSub!==!1&&n()>0&&!V.favPickerOpen:e!==`worldinfo`&&!!r.mobWsSettingsAutoOpenSub&&V.subItems.length>1}function Z(){V.ctxMenuEl&&(V.ctxMenuEl.remove(),V.ctxMenuEl=null)}function sl(e){let t=!!e;V.organizing!==t&&(V.organizing=t,t&&(V.hiddenSecOpen=!0),Z(),Q())}function cl(){let e=V.els;if(!e)return;let t=V.activeModule===l,r=t?n()>0:V.subItems.some(e=>!e.pinnedTop);if(!r&&V.organizing&&(V.organizing=!1),e.subCol?.classList.toggle(`is-organizing`,V.organizing),e.favAddBtn&&(e.favAddBtn.hidden=!t,e.favAddBtn.classList.toggle(`is-active`,t&&V.favPickerOpen),e.favAddBtn.title=V.favPickerOpen?`返回收藏项`:`添加更多收藏`,e.favAddBtn.innerHTML=V.favPickerOpen?`<i class="fa-solid fa-check"></i><span>完成</span>`:`<i class="fa-solid fa-plus"></i><span>添加</span>`),e.orgBtn&&(e.orgBtn.hidden=!r,e.orgBtn.classList.toggle(`is-active`,V.organizing),e.orgBtn.title=V.organizing?`完成整理和排序`:`整理和排序目录`,e.orgBtn.innerHTML=V.organizing?`<i class="fa-solid fa-check"></i><span>完成</span>`:`<i class="fa-solid fa-sort"></i><span>整理和排序</span>`),e.orgBar&&(e.orgBar.hidden=!V.organizing),e.orgReset){let n=!t&&C(V.activeModule);e.orgReset.hidden=!n}e.orgHint&&(e.orgHint.textContent=V.subQuery.trim()?`清空筛选后可按住拖动排序`:t?`按住条目拖动排序，点击减号移出收藏`:`按住条目拖动排序（子项在组内排序）`)}function ll(e,{canDrag:t,isHiddenSection:n=!1}){let r=c(V.activeModule,e.key),i=e.kind===`anchor-sub`,a=e.id===V.activeSubId,o=!!e.pinnedTop,s=i?`sub:${e.parentKey}`:`primary`,l=V.organizing&&t&&!o&&!n,u=!o,d=V.organizing&&!o&&!n&&!e.groupHidden,p=n&&!e.groupHidden;return`
        <div class="st-ws-sub-row${i?` is-sub`:``}${a?` is-active`:``}${o?` is-pinned`:``}${n?` is-hidden-item`:``}${r?` is-favorited`:``}${l?` is-draggable`:``}"
             data-sub-id="${f(e.id)}"
             data-item-key="${f(e.key)}"
             data-drag-scope="${f(s)}"${i&&l?` data-drag-item="1"`:``}>
            <button type="button" class="st-ws-sub-item${i?` is-sub`:``}${a?` is-active`:``}" data-sub-id="${f(e.id)}" title="${f(e.label)}">
                <span class="st-ws-sub-label">${f(e.label)}</span>
            </button>
            <div class="st-ws-sub-acts">
                ${u?`<button type="button" class="st-ws-row-act st-ws-act-star${r?` is-on`:``}" data-act="toggle-fav" data-sub-id="${f(e.id)}" title="${r?`取消收藏`:`收藏此分组`}" aria-label="${r?`取消收藏`:`收藏此分组`}">
                               <i class="${r?`fa-solid`:`fa-regular`} fa-star"></i>
                           </button>`:``}
                ${d?`<button type="button" class="st-ws-row-act st-ws-act-hide" data-act="toggle-hide" data-sub-id="${f(e.id)}" title="隐藏并移至底部" aria-label="隐藏并移至底部">
                               <i class="fa-regular fa-eye-slash"></i>
                           </button>`:``}
                ${p?`<button type="button" class="st-ws-row-act st-ws-act-restore" data-act="toggle-hide" data-sub-id="${f(e.id)}" title="恢复显示" aria-label="恢复显示">
                               <i class="fa-regular fa-eye"></i>
                           </button>`:``}
            </div>
        </div>`}function ul(){let t=V.els;if(!t)return;let n=dt(),r=n.length>0;if(t.subCol.hidden=!1,t.subToggle&&(t.subToggle.hidden=!r),t.head?.classList.toggle(`has-mob-tabs`,r),co(),W(),cl(),t.mobTabsWrap&&t.mobTabs){if(t.mobTabsWrap.hidden=!r,r){t.mobTabs.innerHTML=n.map(e=>`
                <button type="button" class="st-ws-mob-tab${!V.favPickerOpen&&e.key===V.activeFavKey?` is-active`:``}" data-fav-key="${f(e.key)}" role="tab" title="${f(e.label)}">
                    <span>${f(e.label)}</span>
                </button>`).join(``);let r=t.mobTabs.querySelector(`.st-ws-mob-tab.is-active`);if(e(r)){let e=r.offsetLeft-(t.mobTabs.clientWidth-r.offsetWidth)/2;t.mobTabs.scrollLeft=Math.max(0,e)}}else t.mobTabs.innerHTML=``}if(!r){t.subList.innerHTML=`<div class="st-ws-sub-empty">暂无收藏项<br>可在右侧直接勾选添加</div>`;return}let i=V.subQuery.trim().toLowerCase(),a=i?n.filter(e=>{let t=H(e.moduleId).title.toLowerCase();return e.label.toLowerCase().includes(i)||t.includes(i)}):n,o=V.organizing&&!i;t.subList.innerHTML=a.length===0?`<div class="st-ws-sub-empty">没有匹配的收藏</div>`:a.map(e=>{let t=H(e.moduleId).title,n=!V.favPickerOpen&&e.key===V.activeFavKey,r=V.organizing?`<div class="st-ws-sub-acts">
                                 <button type="button" class="st-ws-row-act st-ws-act-unfav" data-act="remove-fav" data-fav-key="${f(e.key)}" title="移出收藏" aria-label="移出收藏">
                                     <i class="fa-solid fa-minus"></i>
                                 </button>
                             </div>`:``;return`
                      <div class="st-ws-sub-row is-fav-row is-favorited${n?` is-active`:``}${o?` is-draggable`:``}"
                           data-fav-key="${f(e.key)}"
                           data-item-key="${f(e.key)}"
                           data-drag-scope="fav"${o?` data-drag-item="1"`:``}>
                          <button type="button" class="st-ws-sub-item is-fav-item${n?` is-active`:``}" data-fav-key="${f(e.key)}" title="${f(e.label)} · ${f(t)}">
                              <span class="st-ws-sub-label">${f(e.label)}</span>
                              <span class="st-ws-sub-mod-tag">${f(t)}</span>
                          </button>
                          ${r}
                      </div>`}).join(``)}function Q(){let t=V.els;if(!t)return;if(V.activeModule===`st-ws-favorites`){ul();return}let n=V.subItems.length>1;t.subCol.hidden=!n,t.subToggle&&(t.subToggle.hidden=!n),t.head?.classList.toggle(`has-mob-tabs`,n),co(),W(),cl();let r=V.subItems.filter(e=>!e.hidden&&!e.groupHidden),i=V.subItems.filter(e=>e.hidden||e.groupHidden);if(t.mobTabsWrap&&t.mobTabs){let i=r.length>0?r:V.subItems;if(t.mobTabsWrap.hidden=!n,n){t.mobTabs.innerHTML=i.map(e=>`
                <button type="button" class="st-ws-mob-tab${e.kind===`anchor-sub`?` is-sub`:``}${e.id===V.activeSubId?` is-active`:``}" data-sub-id="${f(e.id)}" role="tab" title="${f(e.label)}">
                    <span>${f(e.label)}</span>
                </button>`).join(``);let n=t.mobTabs.querySelector(`.st-ws-mob-tab.is-active`);if(e(n)){let e=n.offsetLeft-(t.mobTabs.clientWidth-n.offsetWidth)/2;t.mobTabs.scrollLeft=Math.max(0,e)}}else t.mobTabs.innerHTML=``}if(!n){X(!1);return}let a=V.subQuery.trim().toLowerCase(),o=!a;if(a){let e=V.subItems.filter(e=>e.label.toLowerCase().includes(a));t.subList.innerHTML=e.length===0?`<div class="st-ws-sub-empty">没有匹配项</div>`:e.map(e=>ll(e,{canDrag:!1,isHiddenSection:!!(e.hidden||e.groupHidden)})).join(``);return}let s=[],c=null;for(let e of r)e.pinnedTop?(s.push({type:`pinned`,item:e}),c=null):e.kind===`anchor-sub`&&c?c.subs.push(e):(c={type:`group`,primary:e,subs:[]},s.push(c));let l=s.map(e=>{if(e.type===`pinned`)return ll(e.item,{canDrag:!1,isHiddenSection:!1});let t=V.organizing&&o,n=e.subs.length>0?`<div class="st-ws-sub-children" data-parent-key="${f(e.primary.key)}">
                           ${e.subs.map(e=>ll(e,{canDrag:o,isHiddenSection:!1})).join(``)}
                       </div>`:``;return`
                <div class="st-ws-sub-group${e.subs.length>0?` has-subs`:``}"
                     data-group-key="${f(e.primary.key)}"
                     data-item-key="${f(e.primary.key)}"
                     data-drag-scope="primary"${t?` data-drag-item="1"`:``}>
                    ${ll(e.primary,{canDrag:o,isHiddenSection:!1})}
                    ${n}
                </div>`}).join(``);if(i.length>0){let e=i.filter(e=>!e.groupHidden).length,t=V.hiddenSecOpen||V.organizing;l+=`
            <div class="st-ws-hidden-sec${t?` is-open`:``}">
                <button type="button" class="st-ws-hidden-head" data-act="toggle-hidden-sec" aria-expanded="${t?`true`:`false`}">
                    <i class="fa-solid fa-chevron-right st-ws-hidden-arrow"></i>
                    <span>已隐藏</span>
                    <em class="st-ws-hidden-cnt">${e}</em>
                </button>
                <div class="st-ws-hidden-body"${t?``:` hidden`}>
                    ${i.map(e=>ll(e,{canDrag:!1,isHiddenSection:!0})).join(``)}
                </div>
            </div>`}t.subList.innerHTML=l||`<div class="st-ws-sub-empty">暂无目录项</div>`}function dl(e){let t=V.subItems.find(t=>t.id===e);t&&!t.pinnedTop&&(ie({moduleId:V.activeModule,itemKey:t.key,label:t.label,kind:t.kind,parentKey:t.parentKey||``}),il(),Q())}function eu(e){let t=V.subItems.find(t=>t.id===e);if(!t||t.pinnedTop||t.groupHidden)return;let n=!t.hidden;de(V.activeModule,t.key,n),n||dc(t),el({preserveScroll:!0})}function tu(e){if(e===`fav`)return dt().map(e=>e.key);if(e===`primary`)return V.subItems.filter(e=>!e.pinnedTop&&!e.hidden&&!e.groupHidden&&e.kind!==`anchor-sub`).map(e=>e.key);if(e.startsWith(`sub:`)){let t=e.slice(4);return V.subItems.filter(e=>!e.hidden&&!e.groupHidden&&e.kind===`anchor-sub`&&e.parentKey===t).map(e=>e.key)}return[]}function nu(e,t){if(e===`fav`){s(t),ul();return}let n=[],r=new Map,i=[];for(let e of V.subItems)e.pinnedTop||e.hidden||e.groupHidden||(e.kind===`anchor-sub`?(r.has(e.parentKey)||r.set(e.parentKey,[]),r.get(e.parentKey).push(e.key)):i.push(e.key));let a=e===`primary`?t:i;for(let i of a){n.push(i);let a=e===`sub:${i}`?t:r.get(i)||[];for(let e of a)n.push(e)}u(V.activeModule,n),el({preserveScroll:!0})}function ru(e,t,n){let r=tu(e),i=r.indexOf(t),a=i+n;if(i<0||a<0||a>=r.length)return;let o=[...r],[s]=o.splice(i,1);o.splice(a,0,s),nu(e,o)}function iu(e,t,n){Z();let r=V.activeModule===l,i=e.dataset.favKey||``,a=e.dataset.subId||``,o=e.dataset.dragScope||``,s=e.dataset.itemKey||``,u=null;if(!r&&(!(u=V.subItems.find(e=>e.id===a))||u.pinnedTop))return;let d=!V.subQuery.trim()&&!(u?.hidden||u?.groupHidden)?tu(o):[],p=d.indexOf(s),m=p>0,h=p>=0&&p<d.length-1,g=[];if(r)g.push({act:`ctx-unfav`,icon:`fa-solid fa-minus`,label:`移出收藏`}),m&&g.push({act:`ctx-up`,icon:`fa-solid fa-arrow-up`,label:`上移`}),h&&g.push({act:`ctx-down`,icon:`fa-solid fa-arrow-down`,label:`下移`}),g.push({act:`ctx-org`,icon:V.organizing?`fa-solid fa-check`:`fa-solid fa-sort`,label:V.organizing?`完成整理`:`整理和排序`});else{let e=c(V.activeModule,u.key);g.push({act:`ctx-fav`,icon:e?`fa-solid fa-star`:`fa-regular fa-star`,label:e?`取消收藏`:`添加到收藏`}),m&&g.push({act:`ctx-up`,icon:`fa-solid fa-arrow-up`,label:`上移`}),h&&g.push({act:`ctx-down`,icon:`fa-solid fa-arrow-down`,label:`下移`}),u.groupHidden||g.push({act:`ctx-hide`,icon:u.hidden?`fa-regular fa-eye`:`fa-regular fa-eye-slash`,label:u.hidden?`恢复显示`:`隐藏并移至底部`}),g.push({act:`ctx-org`,icon:V.organizing?`fa-solid fa-check`:`fa-solid fa-sort`,label:V.organizing?`完成整理`:`整理和排序`})}let _=document.createElement(`div`);_.className=`st-ws-ctx-menu st-shell-root`,_.setAttribute(`role`,`menu`),_.innerHTML=g.map(e=>`
            <button type="button" class="st-ws-ctx-item" data-ctx-act="${e.act}" role="menuitem">
                <i class="${e.icon}"></i>
                <span>${f(e.label)}</span>
            </button>`).join(``),V.root.appendChild(_),V.ctxMenuEl=_;let v=window.innerWidth,y=window.innerHeight,b=_.getBoundingClientRect(),x=Math.max(8,Math.min(t,v-b.width-8)),ee=Math.max(8,Math.min(n,y-b.height-8));_.style.left=`${x}px`,_.style.top=`${ee}px`,_.addEventListener(`click`,e=>{let t=e.target.closest(`[data-ctx-act]`);if(!t)return;let n=t.dataset.ctxAct;Z(),n===`ctx-fav`?dl(a):n===`ctx-unfav`?rd(i):n===`ctx-hide`?eu(a):n===`ctx-up`?ru(o,s,-1):n===`ctx-down`?ru(o,s,1):n===`ctx-org`&&sl(!V.organizing)})}function au(t){t.addEventListener(`pointerdown`,n=>{if(!V.organizing||V.subQuery.trim()||n.pointerType===`mouse`&&n.button!==0||n.target.closest?.(`.st-ws-row-act, .st-ws-hidden-sec`))return;let r=n.target.closest?.(`.st-ws-sub-row`);if(!r||r.classList.contains(`is-pinned`)||r.classList.contains(`is-hidden-item`))return;let i=r.dataset.dragScope||``;if(!i)return;let a=null,o=null;if(i===`fav`?(a=r,o=t):i===`primary`?(a=r.closest(`.st-ws-sub-group`),o=t):i.startsWith(`sub:`)&&(a=r,o=r.closest(`.st-ws-sub-children`)),!e(a)||!e(o)||!a.dataset.itemKey)return;let s=[...o.children].filter(t=>e(t)&&t.dataset.dragItem===`1`&&t.dataset.dragScope===i);if(s.length<2)return;let c=n.clientX,l=n.clientY,u=n.pointerType!==`mouse`,d=i.startsWith(`sub:`)?o.closest(`.st-ws-sub-group`):null,f=!1,p=!1,m=0,h=0,g=l,_=0,v=0,y=0,b=null,x=null,ee=e=>{f&&e.preventDefault()},te=t=>{if(!x)return;let n=t-_+y/2,r=[...o.children].filter(t=>e(t)&&t!==a&&t!==x&&t.dataset.dragItem===`1`&&t.dataset.dragScope===i);if(r.length===0)return;for(let e of r){let t=e.getBoundingClientRect();if(n<t.top+t.height/2){x.nextElementSibling!==e&&o.insertBefore(x,e);return}}let s=r[r.length-1];s.nextElementSibling!==x&&o.insertBefore(x,s.nextElementSibling)},S=()=>{if(h=0,!f||p)return;let e=t.getBoundingClientRect(),n=0;if(g<e.top+36?n=-Math.ceil((e.top+36-g)/36*9):g>e.bottom-36&&(n=Math.ceil((g-(e.bottom-36))/36*9)),n!==0){let e=t.scrollTop;t.scrollTop+=n,t.scrollTop!==e&&te(g)}h=requestAnimationFrame(S)},C=e=>{if(f||p)return;f=!0,Z();let n=a.getBoundingClientRect();_=e-n.top,v=n.top,y=n.height,x=document.createElement(`div`),x.className=`st-ws-drag-placeholder${i.startsWith(`sub:`)?` is-sub`:``}`,x.style.height=`${Math.max(30,Math.round(n.height))}px`,b=a.cloneNode(!0),b.classList.add(`st-ws-drag-ghost`),b.style.left=`${Math.round(n.left)}px`,b.style.top=`${Math.round(n.top)}px`,b.style.width=`${Math.round(n.width)}px`,b.style.height=`${Math.round(n.height)}px`,V.root.appendChild(b),o.insertBefore(x,a),a.classList.add(`is-drag-source-hidden`),t.classList.add(`is-drag-sorting`),d?.classList.add(`is-sub-sorting`);try{window.getSelection?.()?.removeAllRanges?.()}catch{}h=requestAnimationFrame(S)},w=n=>{if(p||(p=!0,clearTimeout(m),h&&(cancelAnimationFrame(h),h=0),window.removeEventListener(`pointermove`,T),window.removeEventListener(`pointerup`,ne),window.removeEventListener(`pointercancel`,re),window.removeEventListener(`touchmove`,ee,{passive:!1}),!f)||(V.suppressSubClickUntil=Date.now()+260,b?.remove(),b=null,t.classList.remove(`is-drag-sorting`),d?.classList.remove(`is-sub-sorting`),a.classList.remove(`is-drag-source-hidden`),x?.parentElement===o&&(n&&o.insertBefore(a,x),x.remove()),x=null,!n))return;let r=[...o.children].filter(t=>e(t)&&t.dataset.dragItem===`1`&&t.dataset.dragScope===i).map(e=>e.dataset.itemKey).filter(Boolean),c=s.map(e=>e.dataset.itemKey).filter(Boolean);r.length===c.length&&r.some((e,t)=>e!==c[t])&&nu(i,r)},T=e=>{if(g=e.clientY,!f){let t=Math.hypot(e.clientX-c,e.clientY-l);if(u){t>10&&w(!1);return}if(t>=5)C(e.clientY);else return}if(b){let t=e.clientY-_-v;b.style.transform=`translate3d(0, ${Math.round(t)}px, 0)`}te(e.clientY)},ne=()=>w(!0),re=()=>w(!1);u&&(m=window.setTimeout(()=>C(g),160),window.addEventListener(`touchmove`,ee,{passive:!1})),window.addEventListener(`pointermove`,T),window.addEventListener(`pointerup`,ne),window.addEventListener(`pointercancel`,re)})}function ou(t){let n=H(t),r=document.getElementById(t)?.querySelector(`:scope > .drawer-content`);if(!e(r))return[];let i=globalThis.__TAURITAVERN_PANEL_RUNTIME__,a=r.dataset?.ttRuntimeSlotId,o=!!(r.isConnected&&a&&i&&V.hosted?.drawerId!==t&&!r.classList.contains(`openDrawer`));if(o)try{i.setVisible?.(a,!0),i.reconcile?.()}catch{}try{let e=rc(t,r,n.mode,!1);return p(t,e).filter(e=>!e.pinnedTop)}finally{if(o)try{i.setVisible?.(a,!1),i.reconcile?.()}catch{}}}function su(){let e=V.getQuickTools?.()||{tt:[],community:[],topbar:[]},t=[];e.tt.length>0&&t.push({title:`TT 快捷工具`,items:e.tt.map(e=>({moduleId:`st-quick-tt`,itemKey:`qt:tt:${e.key}`,label:e.label,subLabel:`TauriTavern 工具`,icon:e.icon||`fa-solid fa-bolt`,kind:`quick-tool`,toolSource:`tt`,rawToolKey:e.key}))}),e.community.length>0&&t.push({title:`插件快捷菜单`,items:e.community.map(e=>({moduleId:`st-quick-community`,itemKey:`qt:community:${e.key}`,label:e.label,subLabel:`扩展快捷菜单`,icon:e.icon||`fa-solid fa-wand-magic-sparkles`,kind:`quick-tool`,toolSource:`community`,rawToolKey:e.key}))}),e.topbar.length>0&&t.push({title:`第三方顶栏插件`,items:e.topbar.map(e=>({moduleId:`st-quick-topbar`,itemKey:`qt:topbar:${e.key}`,label:e.label,subLabel:`顶栏插件`,icon:e.icon||`fa-solid fa-puzzle-piece`,kind:`quick-tool`,toolSource:`topbar`,rawToolKey:e.key}))}),t.push({title:`快捷入口`,items:[{moduleId:`st-ui-settings`,itemKey:`mod:st-ui-settings`,label:`界面设置（完整页）`,subLabel:`主题、书架、布局与实验项`,icon:`fa-solid fa-gear`,kind:`module`},{moduleId:`worldinfo`,itemKey:`mod:worldinfo`,label:`世界书工作室`,subLabel:`管理世界书与条目`,icon:`fa-solid fa-book-atlas`,kind:`module`}]});let n=[{id:`quick`,label:`TT / 插件 / 快捷`,icon:`fa-solid fa-bolt`,groups:t},{id:`st-ui-settings`,label:`界面设置`,icon:`fa-solid fa-gear`,groups:[{title:`界面设置分组`,items:function(){let e=document.createElement(`div`);return ii(e,{}),p(`st-ui-settings`,nc(e)).filter(e=>!e.pinnedTop)}().map(e=>({moduleId:`st-ui-settings`,itemKey:e.key,label:e.label,subLabel:e.kind===`anchor-sub`?`二级子项`:`设置卡片`,icon:`fa-solid fa-gear`,kind:e.kind,parentKey:e.parentKey||``}))}]}];for(let e of[{id:`extensions-settings-button`,label:`扩展程序`},{id:`user-settings-button`,label:`用户设置`},{id:`ai-config-button`,label:`AI 响应配置`},{id:`sys-settings-button`,label:`API 连接`},{id:`advanced-formatting-button`,label:`AI 回复格式化`}]){let t=ou(e.id);if(t.length===0)continue;let r=H(e.id);n.push({id:e.id,label:e.label,icon:r.icon,groups:[{title:`${e.label}分组`,items:t.map(t=>({moduleId:e.id,itemKey:t.key,label:t.label,subLabel:t.kind===`anchor-sub`?`二级子项`:e.label,icon:r.icon,kind:t.kind,parentKey:t.parentKey||``}))}]})}let r=[`backgrounds-button`,`persona-management-button`,`rightNavHolder`,`WI-SP-button`],i=[];for(let e of r){let t=ou(e);if(t.length===0)continue;let n=H(e);i.push({title:n.title,items:t.map(t=>({moduleId:e,itemKey:t.key,label:t.label,subLabel:t.kind===`anchor-sub`?`${n.title} · 子项`:n.title,icon:n.icon,kind:t.kind,parentKey:t.parentKey||``}))})}return i.length>0&&n.push({id:`others`,label:`其他设置`,icon:`fa-solid fa-ellipsis`,groups:i}),n}function cu(){rs();let e=V.els?.stage;if(!e)return;V.favPickerOpen=!0,V.els.subTitle.textContent=n()>0?`添加收藏项`:`收藏`,e.classList.remove(`is-worldinfo`,`is-custom`,`is-tt-assistant`,`is-paged-mode`);let t=su();t.some(e=>e.id===V.favPickerTab)||(V.favPickerTab=t[0]?.id||`quick`);let r=V.favPickerQuery.trim().toLowerCase(),i=t.find(e=>e.id===V.favPickerTab)||t[0],a=e=>{let t=r?e.items.filter(e=>e.label.toLowerCase().includes(r)||String(e.subLabel||``).toLowerCase().includes(r)):e.items;return t.length===0?``:`
            <div class="st-ws-fp-group">
                <div class="st-ws-fp-group-title">${f(e.title)}</div>
                <div class="st-ws-fp-grid">
                    ${t.map(e=>{let t=c(e.moduleId,e.itemKey),n=f(JSON.stringify({moduleId:e.moduleId,itemKey:e.itemKey,label:e.label,kind:e.kind,parentKey:e.parentKey||``,icon:e.icon||``,toolSource:e.toolSource||``}));return`
                            <button type="button" class="st-ws-fp-card${t?` is-faved`:``}${e.kind===`anchor-sub`?` is-sub`:``}" data-fp-toggle="${n}">
                                <i class="${f(e.icon)} st-ws-fp-ico" aria-hidden="true"></i>
                                <span class="st-ws-fp-info">
                                    <span class="st-ws-fp-name">${f(e.label)}</span>
                                    <span class="st-ws-fp-sub">${f(e.subLabel||``)}</span>
                                </span>
                                <span class="st-ws-fp-star"><i class="${t?`fa-solid`:`fa-regular`} fa-star"></i></span>
                            </button>`}).join(``)}
                </div>
            </div>`},o=r?t.flatMap(e=>e.groups.map(a)).filter(Boolean).join(``):(i?.groups||[]).map(a).filter(Boolean).join(``);e.innerHTML=`
        <div class="st-ws-fp-wrap">
            <div class="st-ws-fp-head">
                <div class="st-ws-fp-head-text">
                    <h3>选择要收藏的设置项与工具</h3>
                    <p>勾选后立即加入左侧「收藏」列表，随时直达；不需要时可在「界面设置」关闭收藏栏。</p>
                </div>
                <input type="search" class="st-ws-fp-search" placeholder="搜索可收藏的设置、扩展或工具…" value="${f(V.favPickerQuery)}" autocomplete="off" spellcheck="false">
            </div>
            <div class="st-ws-fp-tabs" role="tablist">
                ${t.map(e=>`
                    <button type="button" class="st-ws-fp-tab${!r&&e.id===V.favPickerTab?` is-active`:``}" data-fp-tab="${f(e.id)}" role="tab">
                        <i class="${f(e.icon)}" aria-hidden="true"></i>
                        <span>${f(e.label)}</span>
                    </button>`).join(``)}
            </div>
            <div class="st-ws-fp-body">
                ${o||`<div class="st-ws-sub-empty">没有找到匹配的可收藏项</div>`}
            </div>
        </div>`;let s=e.querySelector(`.st-ws-fp-search`);s&&s.addEventListener(`input`,()=>{V.favPickerQuery=s.value;let e=s.selectionStart??s.value.length;cu();let t=V.els?.stage?.querySelector(`.st-ws-fp-search`);if(t){t.focus();try{t.setSelectionRange(e,e)}catch{}}}),ul(),W()}function lu(e){rs();let t=V.els?.stage;if(!t)return;t.classList.remove(`is-worldinfo`,`is-custom`,`is-tt-assistant`,`is-paged-mode`);let n=H(e.moduleId),r=e.icon||n.icon||`fa-solid fa-bolt`,i=e.itemKey.replace(/^qt:(tt|community|topbar):/,``),a=e.kind===`module`&&e.moduleId===`worldinfo`;t.innerHTML=`
        <div class="st-ws-fav-tool-card">
            <div class="st-ws-fav-tool-ico"><i class="${f(r)}"></i></div>
            <h3>${f(e.label)}</h3>
            <p>${a?`点击下方按钮直接打开世界书工作室`:`来自 ${f(n.title)}，点击立即打开对应面板或执行操作`}</p>
            <div class="st-ws-fav-empty-acts">
                ${a?`<button type="button" class="st-btn st-btn-primary" data-fav-jump="worldinfo">
                               <i class="fa-solid fa-book-atlas"></i><span>打开世界书</span>
                           </button>`:`<button type="button" class="st-btn st-btn-primary" data-act="fav-run-tool" data-tool-src="${f(e.toolSource||``)}" data-tool-key="${f(i)}" data-tool-label="${f(e.label)}">
                               <i class="fa-solid fa-arrow-up-right-from-square"></i><span>立即打开</span>
                           </button>`}
                <button type="button" class="st-btn st-btn-ghost" data-act="remove-fav" data-fav-key="${f(e.key)}">
                    <i class="fa-solid fa-minus"></i><span>移出收藏</span>
                </button>
            </div>
        </div>`,W()}function uu(e){let t=V.els?.stage;if(!t)return null;let n=H(e.moduleId),r=t.querySelector(`:scope > .st-ws-fav-banner`);return r||(r=document.createElement(`div`),r.className=`st-ws-fav-banner`,t.prepend(r)),r.innerHTML=`
        <span class="st-ws-fav-origin">
            <i class="${f(n.icon)}" aria-hidden="true"></i>
            <span>来自 ${f(n.title)}</span>
        </span>
        <button type="button" class="st-btn st-btn-ghost st-ws-fav-goto" data-act="fav-goto-mod" data-mod-id="${f(e.moduleId)}" data-item-key="${f(e.itemKey)}">
            <span>查看完整页面</span>
            <i class="fa-solid fa-arrow-right"></i>
        </button>`,r}function du(e){let t=V.els?.stage;if(!t)return;let n=H(e.moduleId),r=t.querySelector(`:scope > .st-ws-fav-missing`);r||(r=document.createElement(`div`),r.className=`st-ws-fav-missing`,t.appendChild(r)),r.innerHTML=`
        <p>当前未找到「${f(e.label)}」，所属扩展可能未启用或当前模式下暂不显示。</p>
        <div class="st-ws-fav-empty-acts">
            <button type="button" class="st-btn st-btn-ghost" data-act="fav-goto-mod" data-mod-id="${f(e.moduleId)}" data-item-key="${f(e.itemKey)}">
                <i class="${f(n.icon)}"></i><span>前往${f(n.title)}</span>
            </button>
            <button type="button" class="st-btn st-btn-ghost" data-act="remove-fav" data-fav-key="${f(e.key)}">
                <i class="fa-solid fa-minus"></i><span>移出收藏</span>
            </button>
        </div>`}function ed(e){let t=H(e).mode,n=document.getElementById(e),r=n?.querySelector(`:scope > .drawer-content`),i=n?.querySelector(`:scope > .drawer-toggle .drawer-icon`);if(!r)return null;let a=r.classList.contains(`pinnedOpen`);return V.hosted={drawerId:e,node:r,origParent:r.parentElement,origNextSibling:r.nextSibling,iconEl:i,wasPinned:a,mode:t},V.els.stage.appendChild(r),r.classList.add(`pinnedOpen`,`st-ws-hosted`),la(r,!0),ca(r,!0),t===`extensions`?(r.classList.add(`st-ws-mode-ext`),Y(r,e),nl(r)):t===`user-settings`?(r.classList.add(`st-ws-mode-user-settings`),Y(r,e)):t===`formatting`?(r.classList.add(`st-ws-mode-formatting`),r.dataset.ttAssistant===`assistant`&&ac(r,!1),Y(r,e)):t===`ai-config`?(r.classList.add(`st-ws-mode-ai-config`),Y(r,e)):(r.classList.add(`st-ws-mode-flat`),Y(r,e)),r}function td(t,n,r,i){let a=V.els?.stage;if(!a||!t||!r)return;no(),a.classList.add(`is-paged-mode`);let o=K(r.el);ao(o);let s=t=>e(t)&&(t.matches(`.inline-drawer, details, .st-ws-sec-block, .st-set-card`)||t.id===`completion_prompt_manager`||!t.matches(`h3, h4, .standoutHeader, .title_restorable`)),c=o,l=!1;if(r.kind===`anchor-sub`&&!s(o)){let e=i.indexOf(r);for(let t=e-1;t>=0;t--)if(i[t].kind!==`anchor-sub`){c=K(i[t].el),l=!0;break}}if(e(c)&&c!==t&&t.contains(c)){if(s(c))ro(t,c);else for(let n of t.querySelectorAll(`.inline-drawer, details, .st-ws-sec-block, #completion_prompt_manager`))e(n)&&!n.contains(c)&&n.classList.add(`st-ws-paged-hidden`);let n=c.classList.contains(`inline-drawer`)?c:c.querySelector(`:scope > .inline-drawer`)||c.querySelector(`.inline-drawer`);e(n)&&!c.classList.contains(`st-ws-sec-block`)&&B(n,!0)}if(l&&e(o)&&o!==t){let e=a.getBoundingClientRect(),t=ts(o);a.scrollTop=Math.max(0,a.scrollTop+(t.top-e.top)-18)}else a.scrollTop=0}function nd(t,{preserveHosted:n=!1}={}){let r=dt();if(r.length===0){V.activeFavKey=null,cu();return}V.favPickerOpen=!1;let i=r.find(e=>e.key===t)||r[0];if(V.activeFavKey=i.key,V.els.subTitle.textContent=i.label,cl(),V.els.subList)for(let e of V.els.subList.querySelectorAll(`.st-ws-sub-row[data-fav-key]`)){let t=e.dataset.favKey===i.key;e.classList.toggle(`is-active`,t),e.querySelector(`.st-ws-sub-item`)?.classList.toggle(`is-active`,t)}if(V.els.mobTabs)for(let e of V.els.mobTabs.querySelectorAll(`.st-ws-mob-tab[data-fav-key]`))e.classList.toggle(`is-active`,e.dataset.favKey===i.key);let a=V.els.stage;if(V.els?.stage?.querySelector(`:scope > .st-ws-fav-missing`)?.remove(),i.kind===`quick-tool`||i.kind===`module`&&i.moduleId===`worldinfo`){lu(i);return}if(i.moduleId===`st-ui-settings`){rs(),a.classList.add(`is-custom`),uu(i);let t=document.createElement(`div`);t.className=`st-ws-fav-custom-host`,a.appendChild(t);let n=i.kind===`module`,r=()=>{if(n){a.scrollTop=0;return}let r=p(`st-ui-settings`,nc(t)),o=r.find(e=>e.key===i.itemKey)||r.find(e=>e.label.toLowerCase()===i.label.toLowerCase());if(!o){t.classList.add(`st-ws-paged-hidden`),du(i);return}ne(i.moduleId,i.itemKey,o.label);let s=o.el?.closest?.(`.st-set-card`)||o.el;for(let e of t.querySelectorAll(`.st-set-card`))e.classList.toggle(`st-ws-paged-hidden`,e!==s);if(o.kind===`anchor-sub`&&e(o.el)){let e=a.getBoundingClientRect(),t=ts(o.el);a.scrollTop=Math.max(0,a.scrollTop+(t.top-e.top)-18)}else a.scrollTop=0};ii(t,{onSkinChange:()=>V.onSkinChange?.(),onRerender:r,onClearLocalCache:na,onOpenModule:e=>tf(e,{forceOpen:!0})}),r(),W();return}if(a.classList.remove(`is-custom`,`is-worldinfo`,`is-tt-assistant`),n&&V.hosted?.drawerId===i.moduleId&&V.hosted.node?.isConnected)uu(i),no(),V.hosted.mode===`extensions`&&Y(V.hosted.node,i.moduleId,{onlyNew:!0});else{if(rs(),uu(i),!ed(i.moduleId)){du(i),W();return}i.moduleId===`WI-SP-button`&&_()}let o=V.hosted.node,s=V.hosted.mode,c=p(i.moduleId,rc(i.moduleId,o,s,!0)),l=c.find(e=>e.key===i.itemKey)||c.find(e=>e.label.toLowerCase()===i.label.toLowerCase());l?(ne(i.moduleId,i.itemKey,l.label),td(o,s,l,c),W()):(o.classList.add(`st-ws-paged-hidden`),du(i),W())}function rd(e){if(!e)return;let t=dt().findIndex(t=>t.key===e);w(e),il();let n=dt();n.length===0?(V.activeFavKey=null,V.organizing=!1,cu()):V.favPickerOpen?cu():V.activeFavKey===e?(V.activeFavKey=(n[Math.min(t,n.length-1)]||n[0]).key,ul(),nd(V.activeFavKey)):ul()}function id(e={}){X(!1),V.els.head.hidden=!1,V.favPickerQuery=``;let t=dt();if(t.length===0||e.openPicker){V.activeFavKey=t[0]?.key??null,cu();return}V.favPickerOpen=!1;let n=(e.favKey&&t.some(t=>t.key===e.favKey)?e.favKey:null)||(V.activeFavKey&&t.some(e=>e.key===V.activeFavKey)?V.activeFavKey:null)||t[0].key;V.activeFavKey=n,ul(),nd(n)}function ad(e,t){for(let n=t.length-1;n>=0;n--){let r=t[n];if(r.el&&(r.el===e||r.el.contains(e)))return r.kind===`anchor-sub`?{outline:t.slice(0,n).reverse().find(e=>e.kind!==`anchor-sub`)?.label||r.label,subOutline:r.label}:{outline:r.label,subOutline:``}}for(let n=t.length-1;n>=0;n--){let r=t[n];if(r.el&&r.kind!==`anchor-top`&&r.el.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_FOLLOWING)return r.kind===`anchor-sub`?{outline:t.slice(0,n).reverse().find(e=>e.kind!==`anchor-sub`)?.label||r.label,subOutline:r.label}:{outline:r.label,subOutline:``}}return{outline:t[0]?.label||``,subOutline:``}}function od(){let e=H(`st-ui-settings`),t=document.createElement(`div`);ii(t,{});let n=[{moduleId:`st-ui-settings`,moduleTitle:e.title,moduleIcon:e.icon,outlineTitle:e.title,subOutlineTitle:``,title:e.title,desc:ci[`st-ui-settings`]||``,level:`module`,targetId:``,targetText:e.title,outlineText:``}];for(let r of t.querySelectorAll(`.st-set-card`)){let t=J(r,``);t&&n.push({moduleId:`st-ui-settings`,moduleTitle:e.title,moduleIcon:e.icon,outlineTitle:t,subOutlineTitle:``,title:t,desc:q(r.querySelector(`.st-set-card-desc`),80),level:`outline`,targetId:``,targetText:t,outlineText:t});let i=``;for(let a of r.querySelectorAll(`.st-set-subhead, .st-set-row`)){if(a.classList.contains(`st-set-subhead`)){(i=q(a,40))&&n.push({moduleId:`st-ui-settings`,moduleTitle:e.title,moduleIcon:e.icon,outlineTitle:t,subOutlineTitle:i,title:i,desc:`${e.title} · ${t}`,level:`sub-outline`,targetId:``,targetText:i,outlineText:i});continue}let r=q(a.querySelector(`.st-set-row-t`),48),o=q(a.querySelector(`.st-set-row-s`),90);r&&n.push({moduleId:`st-ui-settings`,moduleTitle:e.title,moduleIcon:e.icon,outlineTitle:t,subOutlineTitle:i,title:r,desc:o,level:`setting`,targetId:``,targetText:r,outlineText:i||t})}}return n}function sd(t){let n=H(t),r=[{moduleId:t,moduleTitle:n.title,moduleIcon:n.icon,outlineTitle:n.title,subOutlineTitle:``,title:n.title,desc:ci[t]||``,level:`module`,targetId:``,targetText:n.title,outlineText:``}],i=document.getElementById(t)?.querySelector(`:scope > .drawer-content`);if(!e(i))return r;let a=globalThis.__TAURITAVERN_PANEL_RUNTIME__,o=i.dataset?.ttRuntimeSlotId,s=!!(i.isConnected&&o&&a&&V.hosted?.drawerId!==t&&!i.classList.contains(`openDrawer`));if(s)try{a.setVisible?.(o,!0),a.reconcile?.()}catch{}try{let a=rc(t,i,n.mode,!1),o=new Set,s=e=>{let t=`${e.level}::${e.title.toLowerCase()}::${e.outlineTitle.toLowerCase()}`;o.has(t)||(o.add(t),r.push(e))};for(let e of a){if(!e.label||e.id===`__top__`)continue;let r=ad(e.el,a),i=e.kind===`anchor-sub`;s({moduleId:t,moduleTitle:n.title,moduleIcon:n.icon,outlineTitle:i?r.outline||n.title:e.label,subOutlineTitle:i?e.label:``,title:e.label,desc:i?`${n.title} · ${r.outline}`:n.title,level:i?`sub-outline`:`outline`,targetId:e.el?.id||``,targetText:e.label,outlineText:e.label})}let c=i.querySelectorAll(`label.checkbox_label, label[for], .range-block-title, .inline-drawer-toggle, h3, h4, summary, select[id], .menu_button[id], button[id], input[placeholder]`);for(let r of c){if(!e(r)||es(r)||r.closest(`.popup, dialog`))continue;let o=``,c=r.id||``;if(k(r,`SELECT`)){let e=r.getAttribute(`aria-labelledby`),t=e?document.getElementById(e):null;o=t?q(t,48):r.getAttribute(`title`)||``}else k(r,`INPUT`)?o=r.getAttribute(`placeholder`)||r.getAttribute(`aria-label`)||r.getAttribute(`title`)||``:(o=q(r,48),!c&&k(r,`LABEL`)&&r.htmlFor&&(c=r.htmlFor));if(!(o=String(o||``).trim())||o.length<2||/^[\d\s.%+\-/*]+$/.test(o))continue;let l=ad(r,a),u=k(r,`LABEL`)&&r.htmlFor?i.querySelector(`[data-for="${CSS.escape(r.htmlFor)}"]`):null,d=u?q(u,90):``;s({moduleId:t,moduleTitle:n.title,moduleIcon:n.icon,outlineTitle:l.outline||n.title,subOutlineTitle:l.subOutline||``,title:o,desc:d,level:`setting`,targetId:c,targetText:o,outlineText:l.subOutline||l.outline||``})}}finally{if(s)try{a.setVisible?.(o,!1),a.reconcile?.()}catch{}}return r}function cd(){let e=[],t=da();for(let n of t){if(n.id===`st-ws-favorites`)continue;if(di.has(n.id)){e.push(...di.get(n.id));continue}let t;n.id===`worldinfo`?(t=[{moduleId:`worldinfo`,moduleTitle:n.title,moduleIcon:n.icon,outlineTitle:n.title,subOutlineTitle:``,title:n.title,desc:ci.worldinfo,level:`module`,targetId:``,targetText:n.title,outlineText:``}],document.getElementById(`WI-SP-button`)&&t.push(...sd(`WI-SP-button`))):t=n.id===`st-ui-settings`?od():sd(n.id),di.set(n.id,t),e.push(...t)}return e}function ld(e,t=12){let n=String(e??``).trim().toLowerCase();if(!n)return[];let r=n.split(/\s+/).filter(Boolean);if(r.length===0)return[];let i=cd(),a=[],o=new Set;for(let e of i){let t=e.title.toLowerCase(),i=`${e.outlineTitle} ${e.subOutlineTitle}`.toLowerCase(),s=e.moduleTitle.toLowerCase(),c=`${t} ${i} ${s} ${(e.desc||``).toLowerCase()}`;if(!r.every(e=>c.includes(e)))continue;let l=`${e.moduleId}::${t}::${e.outlineTitle.toLowerCase()}`;if(o.has(l))continue;o.add(l);let u=0;t===n?u+=160:t.startsWith(n)?u+=110:t.includes(n)?u+=80:r.every(e=>t.includes(e))?u+=55:i.includes(n)||s.includes(n)?u+=35:u+=15,e.level===`module`?u+=28:e.level===`outline`?u+=20:e.level===`sub-outline`&&(u+=14),a.push({item:e,score:u})}return a.sort((e,t)=>t.score-e.score||e.item.title.length-t.item.title.length),a.slice(0,t).map(e=>e.item)}function ud(t,n){if(!n||!t)return null;if(n.targetId){let e=document.getElementById(n.targetId);if(e&&t.contains(e))return e}let r=String(n.targetText||``).trim().toLowerCase();if(!r)return null;let i=t.querySelectorAll(`.st-set-row, .st-set-card-h, .st-set-subhead, .inline-drawer-toggle, .standoutHeader, .title_restorable, h3, h4, summary, label.checkbox_label, label[for], .range-block-title, .menu_button, button, select[aria-labelledby]`),a=null;for(let t of i){if(!e(t)||es(t))continue;let n=(t.classList.contains(`st-set-row`)?q(t.querySelector(`.st-set-row-t`),60):q(t,60)).toLowerCase();if(n){if(n===r)return t;!a&&n.includes(r)&&(a=t)}}return a}function dd(e){if(!V.mounted||!V.els?.stage||!e)return!1;let t=V.els.stage,n=V.hosted?.node;if(n?.id===`AdvancedFormatting`&&n.classList.contains(`st-ws-mode-tt-assistant`)&&(String(e.outlineText||e.targetText).includes(`应用助手`)||(ac(n,!1),Y(n,V.activeModule),tl())),e.level===`outline`||e.level===`sub-outline`){let t=String(e.targetText||e.outlineText||``).toLowerCase(),n=V.subItems.find(e=>e.label.toLowerCase()===t)||V.subItems.find(e=>e.label.toLowerCase().includes(t));if(n)return oc(n.id),!0}let r=ud(t,e);if(!r&&e.outlineText){let t=V.subItems.find(t=>t.label.toLowerCase()===e.outlineText.toLowerCase());if(t)return oc(t.id),!0}if(!r)return!1;ao(r);let i=K(r.closest(`.st-set-row, .range-block, .inline-drawer-toggle, .title_restorable, .standoutHeader`)||r),a=V.subItems.find(e=>e.el&&(e.el===i||e.el.contains(i)))||V.subItems.find(t=>e.outlineText&&t.label.toLowerCase()===e.outlineText.toLowerCase())||V.subItems[0];to()===`paged`&&a&&oo(a.id),a&&ic(a.id,{scrollSidebar:!0,scrollMobTabs:!0}),W(),V.scrollSpyLockUntil=Date.now()+650;let o=t.getBoundingClientRect(),s=ts(i),c=Math.max(0,t.scrollTop+(s.top-o.top)-24);return t.scrollTo({top:c,behavior:`smooth`}),i.classList.remove(`st-ws-anchor-flash`),i.offsetWidth,i.classList.add(`st-ws-anchor-flash`),window.setTimeout(()=>i?.classList?.remove(`st-ws-anchor-flash`),1100),!0}function ef(){if(document.body.classList.contains(`st-shelf-open`))return``;let e=re();if(!e)return``;let t=Number(e.characterId),n=Number.isInteger(t)&&t>=0?e.characters?.[t]:null,r=String(n?.data?.extensions?.world??``).trim();if(r)return r;let i=String(e.chatMetadata?.world_info??``).trim();if(i)return i;let a=n?.avatar?String(n.avatar).replace(/\.[^.]+$/,``):``,o=e.worldInfo?.charLore;if(a&&Array.isArray(o)){let e=o.find(e=>e?.name===a),t=Array.isArray(e?.extraBooks)?String(e.extraBooks[0]??``).trim():``;if(t)return t}return``}function tf(e,t={}){if(!V.mounted||e!==`st-ws-favorites`&&e!==`worldinfo`&&e!==`st-ui-settings`&&!o.has(e))return;if(V.activeModule===e&&!t.forceOpen&&!t.bookName&&!t.target&&!t.favKey&&!t.focusKey){$();return}if(Z(),V.organizing=!1,V.hiddenSecOpen=!1,V.favPickerOpen=!1,e===`WI-SP-button`){if(rs(),document.body.classList.add(`st-ws-open`),tt(),sa(),V.root.classList.add(`is-open`),V.root.setAttribute(`aria-hidden`,`false`),nf(t),t.focusKey){let e=V.subItems.find(e=>e.key===t.focusKey);e&&oc(e.id)}else t.target&&window.setTimeout(()=>dd(t.target),40);return}rs(),V.activeModule=e;let n=H(e);if(V.els.modTitle.textContent=n.title,V.els.subTitle.textContent=n.title,V.els.subSearch.value=``,V.subQuery=``,U(!1),document.body.classList.add(`st-ws-open`),tt(),sa(),V.root.classList.add(`is-open`),V.root.setAttribute(`aria-hidden`,`false`),e===`st-ws-favorites`)id(t),X(ol(l,t));else if(e===`worldinfo`){V.els.subCol.hidden=!0,V.els.subToggle&&(V.els.subToggle.hidden=!0),V.els.mobTabsWrap&&(V.els.mobTabsWrap.hidden=!0),V.els.layoutToggle&&(V.els.layoutToggle.hidden=!0),V.els.head.classList.remove(`has-mob-tabs`),X(!1),V.els.head.hidden=!0,V.els.stage.classList.add(`is-worldinfo`);let e=t.bookName||ef();V.onMountWorldInfo?.(V.els.stage,{bookName:e,onOpenLegacy:()=>nf(),onClose:()=>$()})}else if(e===`st-ui-settings`){X(!1),V.els.head.hidden=!1,V.els.stage.classList.add(`is-custom`);let e=()=>{let e=V.activeSubId;V.subItems=p(`st-ui-settings`,nc(V.els.stage)),uc(),V.activeSubId=V.subItems.some(t=>t.id===e)?e:V.subItems.find(e=>!e.hidden&&!e.groupHidden)?.id??V.subItems[0]?.id??null,Q(),oo(V.activeSubId)};ii(V.els.stage,{onSkinChange:()=>V.onSkinChange?.(),onRerender:e,onClearLocalCache:na,onOpenModule:e=>tf(e,{forceOpen:!0})}),e(),V.els.stage.scrollTop=0,X(ol(`st-ui-settings`,t))}else X(!1),V.els.head.hidden=!1,rf(e,n.mode),X(ol(e,t));if(il(),W(),t.focusKey&&e!==`worldinfo`&&e!==`st-ws-favorites`){let e=V.subItems.find(e=>e.key===t.focusKey);e&&window.setTimeout(()=>oc(e.id),20)}else t.target&&e!==`worldinfo`&&e!==`st-ws-favorites`&&window.setTimeout(()=>dd(t.target),30);V.onStateChange?.(V.activeModule)}function nf(e={}){rs(),V.activeModule=`WI-SP-button`,V.els.head.hidden=!1,V.els.modTitle.textContent=`世界书 · 全局设置`,V.els.subTitle.textContent=`世界书 · 全局设置`,rf(`WI-SP-button`,`generic`),X(ol(`WI-SP-button`,e)),_(),il(),V.onStateChange?.(`worldinfo`)}function rf(e,t){let n=document.getElementById(e),r=n?.querySelector(`:scope > .drawer-content`),i=n?.querySelector(`:scope > .drawer-toggle .drawer-icon`);if(!r)return;let a=r.classList.contains(`pinnedOpen`);V.hosted={drawerId:e,node:r,origParent:r.parentElement,origNextSibling:r.nextSibling,iconEl:i,wasPinned:a,mode:t},V.els.stage.appendChild(r),r.classList.add(`pinnedOpen`,`st-ws-hosted`),la(r,!0),ca(r,!0),i&&(i.classList.remove(`closedIcon`),i.classList.add(`openIcon`));let o=[];t===`extensions`?(r.classList.add(`st-ws-mode-ext`),Y(r,V.activeModule),o=ds(r),nl(r)):t===`user-settings`?(r.classList.add(`st-ws-mode-user-settings`),Y(r,V.activeModule),o=cs(r)):t===`formatting`?(r.querySelector(`:scope > #tt-assistant`)?ac(r,!0):(r.classList.add(`st-ws-mode-formatting`),Y(r,V.activeModule)),o=ls(r)):t===`ai-config`?(r.classList.add(`st-ws-mode-ai-config`),Y(r,V.activeModule),o=us(r)):t===`generic`?(r.classList.add(`st-ws-mode-flat`),Y(r,V.activeModule),o=tc(r,H(V.activeModule).title)):(r.classList.add(`st-ws-mode-flat`),o=[]),V.subItems=p(V.activeModule,o),uc(),V.activeSubId=V.subItems.find(e=>!e.hidden&&!e.groupHidden)?.id??V.subItems[0]?.id??null,Q(),oo(V.activeSubId),W(),V.els.stage.scrollTop=0,di.delete(V.activeModule),r.id===`right-nav-panel`&&r.querySelector(`#rm_print_characters_block`)?.dispatchEvent(new Event(`scroll`))}function $(){V.mounted&&V.activeModule&&(Z(),V.organizing=!1,X(!1),tr(),U(!1),rs(),V.activeModule=null,document.body.classList.remove(`st-ws-open`),tt(),V.root.classList.remove(`is-open`),V.root.setAttribute(`aria-hidden`,`true`),V.onStateChange?.(null))}function af(){return V.activeModule}function of(){return!!V.activeModule}function sf(){return!V.mounted||!V.activeModule?!1:V.ctxMenuEl?(Z(),!0):nr()?!0:V.els?.mobMoreMenu&&!V.els.mobMoreMenu.hidden?(U(!1),!0):V.root?.classList.contains(`is-sub-drawer-open`)?V.organizing?(sl(!1),!0):(X(!1),!0):(V.activeModule===`worldinfo`&&t()||$(),!0)}function cf(e,t){let n=e=>{let t=Math.max(176,Math.min(380,Math.round(e)));return V.root&&V.root.style.setProperty(`--st-ws-sub-w`,`${t}px`),t};n(N().wsSubWidth),e.addEventListener(`pointerdown`,r=>{r.preventDefault(),e.classList.add(`is-dragging`),e.setPointerCapture?.(r.pointerId);let i=t.getBoundingClientRect().left,a=N().wsSubWidth,o=e=>{a=n(e.clientX-i)},s=()=>{e.classList.remove(`is-dragging`),window.removeEventListener(`pointermove`,o),window.removeEventListener(`pointerup`,s),j(`wsSubWidth`,a)};window.addEventListener(`pointermove`,o),window.addEventListener(`pointerup`,s)})}function lf({onStateChange:t,onMountWorldInfo:r,onUnmountWorldInfo:i,onSkinChange:a,getQuickTools:o,triggerQuickTool:s}={}){if(V.mounted||document.getElementById(ai))return;V.mounted=!0,!rt()||R||ui||(ui=le(()=>import(`/scripts/drawers.js`).then(e=>{R=e}),[],import.meta.url).catch(()=>{})),sa(),window.addEventListener(`tt-window-changed`,sa),window.addEventListener(`resize`,sa,{passive:!0}),V.onStateChange=t??null,V.onMountWorldInfo=r??null,V.onUnmountWorldInfo=i??null,V.onSkinChange=a??null,V.getQuickTools=o??null,V.triggerQuickTool=s??null;let c=document.createElement(`div`);c.id=ai,c.className=`st-shell-root`,c.setAttribute(`aria-hidden`,`true`),c.innerHTML=`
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
        </div>`,document.body.appendChild(c),V.root=c,V.els={modalRail:c.querySelector(`.st-ws-mrail`),subCol:c.querySelector(`.st-ws-sub`),subVeil:c.querySelector(`.st-ws-sub-veil`),subToggle:c.querySelector(`.st-ws-sub-toggle`),modTitle:c.querySelector(`.st-ws-mod-title`),favAddBtn:c.querySelector(`.st-ws-fav-add-btn`),orgBtn:c.querySelector(`.st-ws-org-btn:not(.st-ws-fav-add-btn)`),orgBar:c.querySelector(`.st-ws-org-bar`),orgHint:c.querySelector(`.st-ws-org-hint`),orgReset:c.querySelector(`.st-ws-org-reset`),subSearch:c.querySelector(`.st-ws-sub-search`),subList:c.querySelector(`.st-ws-sub-list`),head:c.querySelector(`.st-ws-head`),subTitle:c.querySelector(`.st-ws-sub-title`),mobTabsWrap:c.querySelector(`.st-ws-mob-tabs-wrap`),mobTabs:c.querySelector(`.st-ws-mob-tabs`),layoutToggle:c.querySelector(`.st-ws-layout-btn`),expandToggle:c.querySelector(`.st-ws-expand-btn`),mobMoreWrap:c.querySelector(`.st-ws-mob-more-wrap`),mobMoreBtn:c.querySelector(`.st-ws-mob-more-btn`),mobMoreMenu:c.querySelector(`.st-ws-mob-more-menu`),mobMoreLayout:c.querySelector(`.st-ws-mob-layout-item`),mobMoreExpand:c.querySelector(`.st-ws-mob-expand-item`),closeBtn:c.querySelector(`.st-ws-close-btn`),stage:c.querySelector(`.st-ws-stage`)},cf(c.querySelector(`.st-ws-sub-resizer`),V.els.subCol),c.querySelector(`.st-ws-backdrop`).addEventListener(`click`,()=>$()),V.els.closeBtn?.addEventListener(`click`,()=>$()),V.els.expandToggle?.addEventListener(`click`,()=>uo()),V.els.mobMoreBtn?.addEventListener(`click`,e=>{e.stopPropagation(),U(!!V.els.mobMoreMenu?.hidden)}),V.els.mobMoreLayout?.addEventListener(`click`,()=>{let e=to()===`paged`?`scroll`:`paged`;U(!1),j(`wsLayoutMode`,e)}),V.els.mobMoreExpand?.addEventListener(`click`,()=>{U(!1),uo()}),V.outsidePointerHandler=e=>{!V.ctxMenuEl||E(e.target)&&V.ctxMenuEl.contains(e.target)||Z(),V.els?.mobMoreMenu&&!V.els.mobMoreMenu.hidden&&(E(e.target)&&V.els.mobMoreWrap?.contains(e.target)||U(!1))},document.addEventListener(`pointerdown`,V.outsidePointerHandler,{passive:!0}),V.els.subToggle.addEventListener(`click`,()=>{X(!V.root.classList.contains(`is-sub-drawer-open`))}),V.els.favAddBtn?.addEventListener(`click`,()=>{V.activeModule===`st-ws-favorites`&&(V.favPickerOpen&&n()>0?(nd(V.activeFavKey||dt()[0]?.key),ul()):(V.favPickerQuery=``,cu(),al()&&X(!1)))}),V.els.orgBtn?.addEventListener(`click`,()=>{sl(!V.organizing)}),V.els.orgReset?.addEventListener(`click`,()=>{if(V.activeModule&&V.activeModule!==`st-ws-favorites`){for(let e of V.subItems)e.hidden&&dc(e);d(V.activeModule),V.hiddenSecOpen=!1,el({preserveScroll:!1})}}),c.querySelector(`[data-act="close-sub"]`)?.addEventListener(`click`,()=>X(!1)),V.els.subVeil.addEventListener(`click`,()=>X(!1)),V.unbindSwipe?.(),V.unbindSwipe=lt(c.querySelector(`.st-ws-shell`),{maxWidth:768,extraExcludeSelector:`.st-ws-sub.is-organizing .st-ws-sub-list`,isOpen:()=>!!V.root?.classList.contains(`is-sub-drawer-open`),canOpen:()=>of()&&!(!V.els?.subCol||V.els.subCol.hidden)&&!document.querySelector(`#st-settings-confirm-modal.is-open`),canClose:()=>of(),onOpen:()=>X(!0),onClose:()=>X(!1)}),V.els.modalRail.addEventListener(`click`,e=>{let t=e.target.closest(`[data-ws-mod]`);t&&tf(t.dataset.wsMod,{forceOpen:!0})}),V.els.subList.addEventListener(`click`,e=>{if(Date.now()<V.suppressSubClickUntil)return;Z();let t=e.target.closest(`[data-act]`);if(t){let e=t.dataset.act;if(e===`toggle-fav`){dl(t.dataset.subId);return}if(e===`toggle-hide`){eu(t.dataset.subId);return}if(e===`remove-fav`){rd(t.dataset.favKey);return}if(e===`toggle-hidden-sec`){V.hiddenSecOpen=!V.hiddenSecOpen,Q();return}}let n=e.target.closest(`.st-ws-sub-item[data-fav-key]`);if(n){nd(n.dataset.favKey),X(!1);return}let r=e.target.closest(`.st-ws-sub-item[data-sub-id]`);r&&(oc(r.dataset.subId),X(!1))}),V.els.subList.addEventListener(`contextmenu`,e=>{let t=e.target.closest(`.st-ws-sub-row`);t&&!t.classList.contains(`is-pinned`)&&(e.preventDefault(),iu(t,e.clientX,e.clientY))}),V.els.subList.addEventListener(`scroll`,Z,{passive:!0}),au(V.els.subList),V.els.mobTabs?.addEventListener(`click`,e=>{let t=e.target.closest(`[data-fav-key]`);if(t){nd(t.dataset.favKey);return}let n=e.target.closest(`[data-sub-id]`);n&&oc(n.dataset.subId)}),V.els.layoutToggle?.addEventListener(`click`,()=>{let e=to()===`paged`?`scroll`:`paged`;j(`wsLayoutMode`,e)}),V.els.subSearch.addEventListener(`input`,()=>{V.subQuery=V.els.subSearch.value,Q()}),V.els.stage.addEventListener(`scroll`,cc,{passive:!0}),V.els.stage.addEventListener(`click`,t=>{let n=t.target.closest(`[data-fp-tab]`);if(n){V.favPickerTab=n.dataset.fpTab,V.favPickerQuery=``,cu();return}let r=t.target.closest(`[data-fp-toggle]`);if(r){try{let e=JSON.parse(r.dataset.fpToggle||`{}`),t=ie(e);r.classList.toggle(`is-faved`,t);let n=r.querySelector(`.st-ws-fp-star i`);n&&(n.className=`${t?`fa-solid`:`fa-regular`} fa-star`),il(),ul()}catch{}return}let i=t.target.closest(`[data-act="fav-run-tool"]`);if(i){V.triggerQuickTool?.(i.dataset.toolSrc||``,i.dataset.toolKey||``,i.dataset.toolLabel||``)||globalThis.toastr?.info?.(`当前未找到该快捷工具，请确认对应扩展已启用`);return}let a=t.target.closest(`[data-fav-jump]`);if(a){tf(a.dataset.favJump,{forceOpen:!0});return}let o=t.target.closest(`[data-act="fav-goto-mod"]`);if(o){tf(o.dataset.modId,{forceOpen:!0,focusKey:o.dataset.itemKey||``});return}let s=t.target.closest(`[data-act="remove-fav"]`);if(s){rd(s.dataset.favKey);return}let c=t.target.closest(`.st-ws-sec-collapsed`);if(c){c.classList.remove(`st-ws-sec-collapsed`);return}V.activeModule===`rightNavHolder`&&t.target.closest(`.character_select, .group_select, #rm_button_back_from_create`)&&rl();let l=t.target.closest(`.inline-drawer-toggle`);if(!l||!V.hosted?.node)return;let u=l.closest(`.inline-drawer`);if(!e(u))return;let d=u.dataset.btuDrawerKey;window.setTimeout(()=>{if(!u.isConnected||(W(),!d))return;let e=aa(u),t=ea();e?Object.hasOwn(t,d)&&(delete t[d],ta()):(t[d]=!0,ta())},45)}),V.els.stage.addEventListener(`toggle`,e=>{k(e.target,`DETAILS`)&&W()},!0),V.els.stage.addEventListener(`change`,e=>{V.hosted&&k(e.target,`SELECT`)&&rl()});let l=to(),u=N().showWorkspaceFavorites!==!1;V.unsubPrefs=se(t=>{V.root&&Number.isFinite(t.wsSubWidth)&&V.root.style.setProperty(`--st-ws-sub-w`,`${t.wsSubWidth}px`);let n=t.showWorkspaceFavorites!==!1;n!==u&&(u=n,of()&&(il(),!n&&V.activeModule===`st-ws-favorites`&&tf(`st-ui-settings`,{forceOpen:!0})));let r=t.wsLayoutMode===`paged`?`paged`:`scroll`;if(r!==l&&(l=r,of()&&V.activeModule!==`worldinfo`)){if(co(),oo(V.activeSubId),r===`scroll`&&V.activeSubId){let t=V.subItems.find(e=>e.id===V.activeSubId);if(e(t?.el)&&t.el!==V.hosted?.node){let e=V.els.stage;e.scrollTop=Math.max(0,e.scrollTop+(t.el.getBoundingClientRect().top-e.getBoundingClientRect().top)-14)}}else r===`paged`&&(V.els.stage.scrollTop=0)}}),V.escHandler=e=>{if(e.key===`Escape`&&of()){if(V.ctxMenuEl){Z();return}if(nr()||document.querySelector(`dialog[open], .popup[open]`))return;if(V.els?.mobMoreMenu&&!V.els.mobMoreMenu.hidden){U(!1);return}if(V.organizing){sl(!1);return}$()}},document.addEventListener(`keydown`,V.escHandler)}function uf(){Z(),window.removeEventListener(`tt-window-changed`,sa),window.removeEventListener(`resize`,sa),V.outsidePointerHandler&&(document.removeEventListener(`pointerdown`,V.outsidePointerHandler),V.outsidePointerHandler=null),V.escHandler&&(document.removeEventListener(`keydown`,V.escHandler),V.escHandler=null),V.unsubPrefs?.(),V.unsubPrefs=null,V.unbindSwipe?.(),V.unbindSwipe=null,tr(),I?.remove(),I=null,document.body.classList.remove(`st-mob-fullscreen`),$(),V.root?.remove(),V.root=null,V.els=null,V.mounted=!1}export{o as BUILTIN_DRAWER_IDS,l as FAVORITES_MODULE_ID,$ as closeWorkspace,dd as focusWorkspaceTarget,af as getActiveWorkspaceModule,n as getFavoritesCount,sf as handleWorkspaceBack,of as isWorkspaceOpen,lf as mountWorkspace,S as onFavoritesChange,tf as openWorkspace,ld as searchWorkspaceEntries,uf as unmountWorkspace};