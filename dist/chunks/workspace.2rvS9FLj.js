import{A as e,At as t,B as n,Bt as r,Cn as i,Ct as a,D as o,Dt as s,E as c,Et as l,F as u,Ft as d,G as f,H as p,I as m,It as h,J as g,K as _,L as v,Lt as y,M as b,Mt as x,N as S,Nt as ee,O as C,Ot as w,P as te,Pt as T,R as E,Rt as ne,S as D,T as re,Tt as O,U as ie,V as k,Vt as ae,W as oe,X as A,Y as j,Z as M,_n as N,b as se,fn as ce,gn as P,j as le,jt as F,kt as I,ln as L,mn as R,n as z,pt as ue,q as de,r as et,t as tt,vn as nt,wt as rt,x as it,xn as at,y as ot,yn as st,z as ct,zt as lt}from"../index.js";var ut=[`better-tavern-ui:`,`st-modern-ui:`],dt=`st-settings-confirm-modal`,en=new Set,tn=new WeakMap;function nn(e,t,n,r){let i=!e||typeof e.closest!=`function`?null:e.closest(`.st-ws-stage`)||e;if(!i||!i.isConnected){r();return}let a=i.scrollTop,o=null;t&&t.isConnected&&i.contains(t)&&t.getClientRects().length>0&&(o=t.getBoundingClientRect().top-i.getBoundingClientRect().top),r();let s=!1;if(o!==null&&n){let t=e.querySelector(n);if(t&&t.isConnected&&t.getClientRects().length>0){let e=t.getBoundingClientRect().top-i.getBoundingClientRect().top,n=i.scrollTop+(e-o),r=Math.max(0,i.scrollHeight-i.clientHeight);i.scrollTop=Math.max(0,Math.min(n,r)),s=!0}}if(!s){let e=Math.max(0,i.scrollHeight-i.clientHeight);i.scrollTop=Math.max(0,Math.min(a,e))}}function rn(e,t){let n=e?.closest(`.st-seg`),r=n?n.querySelectorAll(`button`):e?.ownerDocument?.querySelectorAll(t)||[];for(let t of r)t.classList.toggle(`is-active`,t===e)}function an(e,t=[]){if(!Array.isArray(e))return t;for(let n of e)n&&typeof n==`object`&&(n.type===`group`&&Array.isArray(n.items)?an(n.items,t):n.key&&t.push(n));return t}function on(e){let t=String(e??``);return ut.some(e=>t.startsWith(e))}function sn(e){let t=Math.max(0,Number(e)||0);if(t<1024)return`${Math.round(t)} B`;if(t<1048576){let e=t/1024;return`${e>=100?e.toFixed(0):e>=10?e.toFixed(1):e.toFixed(2)} KB`}let n=t/1048576;return`${n>=10?n.toFixed(1):n.toFixed(2)} MB`}function cn(e=globalThis.localStorage){if(!e)return{bytes:0,count:0,keys:[]};try{let t=[],n=0;for(let r=0;r<e.length;r+=1){let i=e.key(r);if(!i||!on(i))continue;let a=e.getItem(i)??``;n+=(i.length+a.length)*2,t.push(i)}return{bytes:n,count:t.length,keys:t}}catch{return{bytes:0,count:0,keys:[]}}}function ln({storage:e=globalThis.localStorage,clearMemory:t=!0,onAfterClear:n}={}){let r=cn(e);if(e)for(let t of r.keys)try{e.removeItem(t)}catch{}if(t){try{ue()}catch{}try{globalThis.dispatchEvent?.(new CustomEvent(`btu:local-cache-cleared`))}catch{}}try{n?.()}catch{}let i=cn(e);return{clearedBytes:r.bytes,clearedCount:r.count,remainingBytes:i.bytes,remainingCount:i.count}}var B=null,un=!1,dn=null;function er(){return B&&document.body?.contains(B)||(B=document.createElement(`div`),B.id=dt,B.className=`st-shell-root`,B.setAttribute(`aria-hidden`,`true`),B.addEventListener(`click`,e=>{if(e.target===B){nr();return}let t=typeof e.target?.closest==`function`?e.target.closest(`[data-sc-act]`):null;if(!t)return;let n=t.dataset.scAct;if(n===`cancel`)nr();else if(n===`confirm`){let e=dn;nr(),e?.()}}),document.body.appendChild(B)),B}function tr({title:e,lead:t,items:n=[],safeNote:r=``,confirmLabel:i=`确认`,onConfirm:a}={}){let o=er();dn=typeof a==`function`?a:null,un=!0;let s=n.length?`<ul class="st-sc-list">${n.map(e=>`<li>${L(e)}</li>`).join(``)}</ul>`:``,c=r?`<p class="st-sc-safe"><i class="fa-solid fa-shield-halved" aria-hidden="true"></i><span>${L(r)}</span></p>`:``;o.innerHTML=`
        <div class="st-sc-card" role="dialog" aria-modal="true" aria-label="${L(e||`确认操作`)}">
            <header class="st-sc-head">
                <div class="st-sc-title-wrap">
                    <span class="st-sc-ico"><i class="fa-solid fa-triangle-exclamation" aria-hidden="true"></i></span>
                    <h3>${L(e||`确认操作`)}</h3>
                </div>
                <button type="button" class="st-icon-btn" data-sc-act="cancel" title="关闭">
                    <i class="fa-solid fa-xmark" aria-hidden="true"></i>
                </button>
            </header>
            <div class="st-sc-body">
                ${t?`<p class="st-sc-lead">${L(t)}</p>`:``}
                ${s?`<div class="st-sc-warn-box">${s}</div>`:``}
                ${c}
            </div>
            <footer class="st-sc-foot">
                <button type="button" class="st-btn st-btn-ghost" data-sc-act="cancel">取消</button>
                <button type="button" class="st-btn st-btn-danger" data-sc-act="confirm">${L(i)}</button>
            </footer>
        </div>`,o.classList.add(`is-open`),o.setAttribute(`aria-hidden`,`false`),o.querySelector(`[data-sc-act="cancel"]`)?.focus?.({preventScroll:!0})}function nr(){dn=null,un=!1,B&&(B.classList.remove(`is-open`),B.setAttribute(`aria-hidden`,`true`))}function rr(){return un?(nr(),!0):!1}function ir(e,t){if(typeof e?.getPreview==`function`){let n=e.getPreview(t);if(n&&typeof n==`object`)return n}return e?.preview||{bg:`#232630`,card:`#2e3240`,accent:`#4e94ff`,style:`flat`}}function ar(e,t,n){return e.map(e=>{let r=ir(e,D(e,n?.[e.id])),i=!!e.locked,a=!i&&e.id===t,o=r.style||`flat`,s=!i&&typeof e.badge==`string`?e.badge.trim():``,c=i?` title="${L(e.lockedReason||`该主题尚未完成，敬请期待`)}" aria-disabled="true"`:``;return`
                <button type="button" class="st-skin-card${a?` is-active`:``}${i?` is-locked`:``}" data-skin="${L(e.id)}" aria-pressed="${a?`true`:`false`}"${c}>
                    <span class="st-skin-preview is-${L(o)}" style="--pv-bg:${L(r.bg||`#232630`)};--pv-card:${L(r.card||`#ffffff`)};--pv-accent:${L(r.accent||`#4e94ff`)}" aria-hidden="true">
                        <span class="st-skin-pv-bar"></span>
                        <span class="st-skin-pv-body">
                            <span class="st-skin-pv-tile"></span>
                            <span class="st-skin-pv-tile"></span>
                        </span>
                    </span>
                    <span class="st-skin-card-meta">
                        <span class="st-skin-card-name">${L(e.label)}</span>
                        ${s?`<span class="st-skin-card-badges"><span class="st-skin-pill">${L(s)}</span></span>`:``}
                        ${i?`<i class="fa-solid fa-lock st-skin-card-lock" aria-hidden="true"></i>`:`<i class="fa-solid fa-check st-skin-card-chk" aria-hidden="true"></i>`}
                    </span>
                </button>`}).join(``)}function or(e,t){if(!e)return``;let n=[],r=e.controls?.some(e=>e.key===`variant`);if(Array.isArray(e.variants)&&e.variants.length>1&&!r){let r=t.variant||e.variants[0]?.id;n.push(`
            <div class="st-set-row st-skin-ctrl-stack">
                <div class="st-set-row-info">
                    <span class="st-set-row-t">款式配色</span>
                    <span class="st-set-row-s">切换该主题的不同配色风格</span>
                </div>
                <div class="st-skin-swatches">
                    ${e.variants.map(e=>{let t=r===e.id,n=e.swatch||e.preview?.bg||`#78b4ff`,i=e.preview?.accent||n;return`
                                <button type="button" class="st-skin-swatch${t?` is-active`:``}"
                                    data-skin-variant-opt="${L(e.id)}"
                                    aria-pressed="${t?`true`:`false`}">
                                    <span class="st-skin-swatch-dot" style="--sw-bg:${L(n)};--sw-ring:${L(i)}" aria-hidden="true"></span>
                                    <span class="st-skin-swatch-name">${L(e.label)}</span>
                                </button>`}).join(``)}
                </div>
            </div>`)}let i=e.controls?.some(e=>e.key===`fx`);if(Array.isArray(e.fxPresets)&&e.fxPresets.length>0&&!i){let r=t.fx??e.defaultFx??`none`;n.push(`
            <div class="st-set-row">
                <div class="st-set-row-info">
                    <span class="st-set-row-t">氛围特效</span>
                    <span class="st-set-row-s">选择书架背景的动态效果</span>
                </div>
                <div class="st-seg">
                    ${e.fxPresets.map(e=>`<button type="button" data-skin-fx-opt="${L(e.id)}"${r===e.id?` class="is-active"`:``}>${L(e.label)}</button>`).join(``)}
                </div>
            </div>`)}return n.join(``)}function sr(e,t,n=``){if(e.type===`group`){let r=Array.isArray(e.items)?e.items:[];if(!r.length)return``;let i=`${n}:${e.key||e.label||`adv`}`,a=en.has(i);return`
            <details class="st-skin-adv-group" data-skin-group-id="${L(i)}"${a?` open`:``}>
                <summary class="st-skin-adv-sum">
                    <span class="st-skin-adv-sum-text">
                        <span class="st-set-row-t">${L(e.label||`更多微调`)}</span>
                        ${e.desc?`<span class="st-set-row-s">${L(e.desc)}</span>`:``}
                    </span>
                    <i class="fa-solid fa-chevron-down st-skin-adv-caret" aria-hidden="true"></i>
                </summary>
                <div class="st-skin-adv-body st-set-group-list">
                    ${r.map(e=>sr(e,t,n)).join(``)}
                </div>
            </details>`}let r=t[e.key];if(e.type===`swatches`){let t=Array.isArray(e.items)?e.items:[];return`
            <div class="st-set-row st-skin-ctrl-stack">
                <div class="st-set-row-info">
                    <span class="st-set-row-t">${L(e.label)}</span>
                    ${e.desc?`<span class="st-set-row-s">${L(e.desc)}</span>`:``}
                </div>
                <div class="st-skin-swatches" data-skin-ctrl-swatches="${L(e.key)}">
                    ${t.map(t=>{let n=r===t.id,i=t.swatch||t.color||`#78b4ff`,a=t.accent||t.color||i;return`
                                <button type="button" class="st-skin-swatch${n?` is-active`:``}"
                                    data-skin-swatch-key="${L(e.key)}"
                                    data-skin-swatch-id="${L(t.id)}"
                                    aria-pressed="${n?`true`:`false`}"
                                    title="${L(t.title||t.label)}">
                                    <span class="st-skin-swatch-dot" style="--sw-bg:${L(i)};--sw-ring:${L(a)}" aria-hidden="true"></span>
                                    <span class="st-skin-swatch-name">${L(t.label)}</span>
                                </button>`}).join(``)}
                </div>
            </div>`}if(e.type===`color`){let t=String(r||`#78b4ff`);return`
            <div class="st-set-row">
                <div class="st-set-row-info">
                    <span class="st-set-row-t">${L(e.label)}</span>
                    ${e.desc?`<span class="st-set-row-s">${L(e.desc)}</span>`:``}
                </div>
                <label class="st-skin-color-wrap">
                    <input type="color" class="st-skin-color-input" data-skin-color-key="${L(e.key)}" value="${L(t)}">
                    <span class="st-skin-color-hex" data-skin-color-hex="${L(e.key)}">${L(t.toUpperCase())}</span>
                </label>
            </div>`}if(e.type===`segment`){let t=Array.isArray(e.options)?e.options:[];return`
            <div class="st-set-row">
                <div class="st-set-row-info">
                    <span class="st-set-row-t">${L(e.label)}</span>
                    ${e.desc?`<span class="st-set-row-s">${L(e.desc)}</span>`:``}
                </div>
                <div class="st-seg">
                    ${t.map(t=>`<button type="button" data-skin-seg-key="${L(e.key)}" data-skin-seg-val="${L(t.value)}"${r===t.value?` class="is-active"`:``}>${L(t.label)}</button>`).join(``)}
                </div>
            </div>`}if(e.type===`range`){let t=Number(r??e.min??0),n=e.unit||``;return`
            <div class="st-set-row">
                <div class="st-set-row-info">
                    <span class="st-set-row-t">${L(e.label)}</span>
                    ${e.desc?`<span class="st-set-row-s">${L(e.desc)}</span>`:``}
                </div>
                <div class="st-set-range-wrap">
                    <input type="range" class="st-skin-range-input" data-skin-range-key="${L(e.key)}" data-skin-range-unit="${L(n)}" min="${e.min??0}" max="${e.max??100}" step="${e.step??1}" value="${t}">
                    <span class="st-set-range-val" data-skin-range-val="${L(e.key)}">${t}${L(n)}</span>
                </div>
            </div>`}return e.type===`toggle`?`
            <label class="st-set-row st-set-check-row">
                <div class="st-set-row-info">
                    <span class="st-set-row-t">${L(e.label)}</span>
                    ${e.desc?`<span class="st-set-row-s">${L(e.desc)}</span>`:``}
                </div>
                <input type="checkbox" class="st-skin-toggle-input" data-skin-toggle-key="${L(e.key)}"${r?` checked`:``}>
            </label>`:``}function cr(e,t){if(!e||!t||typeof t!=`object`)return!1;let n=e.defaultOptions||{};for(let[e,r]of Object.entries(t))if(Object.hasOwn(n,e)&&r!==n[e])return!0;return!1}var lr=[`mobReadLayoutMode`,`mobReadSinglePos`,`mobReadAutoHide`,`mobReadScrollUpReveal`,`mobReadIdleHideSec`,`readBlankTapMode`,`readExitTwoStep`,`mobReadTabSide`,`mobReadTabOffset`,`mobReadNavDir`,`mobReadNavV`,`mobReadNavH`,`mobReadSetDir`,`mobReadSetV`,`mobReadSetH`,`mobReadDoubleTap`],ur=[`pcReadLayoutMode`,`pcReadSinglePos`,`pcReadAutoHide`,`pcReadScrollUpReveal`,`pcReadIdleHideSec`,`readBlankTapMode`,`readExitTwoStep`,`pcReadNavDir`,`pcReadNavV`,`pcReadNavH`,`pcReadSetDir`,`pcReadSetV`,`pcReadSetH`];function dr(e,t){let n=e===`pc`?t.pcReadAutoHide!==!1:t.mobReadAutoHide!==!1,r=e===`pc`?t.pcReadScrollUpReveal!==!1:t.mobReadScrollUpReveal!==!1,i=e===`pc`?t.pcReadIdleHideSec:t.mobReadIdleHideSec,a=Number.isFinite(Number(i))?Math.round(Number(i)):5,o=t.readBlankTapMode||`single`;return`
        <div class="st-set-group-list st-rl-single-opts">
            <label class="st-set-row st-set-check-row">
                <div class="st-set-row-info">
                    <span class="st-set-row-t">下滑阅读时自动隐藏</span>
                    <span class="st-set-row-s">向下滑动正文时自动收起阅读栏</span>
                </div>
                <input type="checkbox" class="st-set-rl-autohide" data-rl-single-dev="${e}"${n?` checked`:``}>
            </label>

            <label class="st-set-row st-set-check-row">
                <div class="st-set-row-info">
                    <span class="st-set-row-t">向上滚动时自动展开</span>
                    <span class="st-set-row-s">向上滑动正文时重新显示阅读栏</span>
                </div>
                <input type="checkbox" class="st-set-rl-scrollup" data-rl-single-dev="${e}"${r?` checked`:``}>
            </label>

            <div class="st-set-row">
                <div class="st-set-row-info">
                    <span class="st-set-row-t">无操作自动隐藏</span>
                    <span class="st-set-row-s">一段时间无操作后自动收起阅读栏</span>
                </div>
                <div class="st-seg">
                    ${[[0,`关闭`],[3,`3秒`],[5,`5秒`],[10,`10秒`],[15,`15秒`]].map(([t,n])=>`<button type="button" data-rl-idle-dev="${e}" data-rl-idle-sec="${t}"${a===t?` class="is-active"`:``}>${n}</button>`).join(``)}
                </div>
            </div>

            <div class="st-set-row">
                <div class="st-set-row-info">
                    <span class="st-set-row-t">点击聊天空白处显隐</span>
                    <span class="st-set-row-s">点击聊天空白处显示或隐藏阅读栏</span>
                </div>
                <div class="st-seg">
                    <button type="button" data-rl-blank-tap="single"${o===`single`?` class="is-active"`:``}>单击</button>
                    <button type="button" data-rl-blank-tap="double"${o===`double`?` class="is-active"`:``}>双击</button>
                    <button type="button" data-rl-blank-tap="off"${o===`off`?` class="is-active"`:``}>关闭</button>
                </div>
            </div>
        </div>`}function ei(e){let t=lt(e.readSetOrder),n=e.readSetFoldEnabled!==!1,r=new Set(ne(e.readSetFolded)),i=e.showWorkspaceFavorites!==!1;return t.map((e,a)=>{let o=h.get(e);if(!o)return``;let s=r.has(e),c=e===`favorites`&&!i;return`
                <div class="st-rl-order-item${s&&n?` is-folded`:``}${c?` is-muted`:``}" data-order-id="${L(e)}">
                    <span class="st-rl-order-drag" title="拖动调整顺序" aria-hidden="true">
                        <i class="fa-solid fa-grip-vertical"></i>
                    </span>
                    <i class="${L(o.icon)} st-rl-order-ico" aria-hidden="true"></i>
                    <span class="st-rl-order-name">${L(o.label)}</span>
                    ${c?`<span class="st-rl-order-tag">已关闭</span>`:``}
                    <div class="st-rl-order-acts">
                        <button type="button" class="st-rl-move-btn" data-order-move="up" data-order-id="${L(e)}" title="上移" aria-label="上移"${a===0?` disabled`:``}>
                            <i class="fa-solid fa-chevron-up" aria-hidden="true"></i>
                        </button>
                        <button type="button" class="st-rl-move-btn" data-order-move="down" data-order-id="${L(e)}" title="下移" aria-label="下移"${a===t.length-1?` disabled`:``}>
                            <i class="fa-solid fa-chevron-down" aria-hidden="true"></i>
                        </button>
                        ${n?`<button type="button" class="st-rl-fold-btn${s?` is-folded`:``}" data-order-fold="${L(e)}" title="${s?`点击放到主栏显示`:`收进「更多」菜单`}">
                                       ${s?`收进更多`:`主栏显示`}
                                   </button>`:``}
                    </div>
                </div>`}).join(``)}var ti={left:`左侧`,right:`右侧`,top:`顶部`,bottom:`底部`};function V(e,t){return`${(e/t*100).toFixed(2)}%`}function ni(e,t,n){let r=n.dir===`horizontal`?[[`top`,`顶部`],[`bottom`,`底部`]]:[[`top`,`偏上`],[`middle`,`居中`],[`bottom`,`靠下`]],i=n.dir===`horizontal`?[[`left`,`靠左`],[`center`,`居中`],[`right`,`靠右`]]:[[`left`,`左侧`],[`right`,`右侧`]];return`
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
        </div>`}function ri(e){let t=e.mobReadTabSide||`right`,n=Math.min(100,Math.max(0,Math.round(Number(e.mobReadTabOffset??50)))),r=t===`top`||t===`bottom`?[[6,`靠左`],[50,`居中`],[94,`靠右`]]:[[4,`靠上`],[50,`居中`],[92,`靠下`]];return`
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
        </div>`}function ii(e,t,n=null){if(!e)return;let i=n?.activeDev===`pc`||n?.activeDev===`mob`?n.activeDev:t?`mob`:`pc`,a=n?.simMode===`collapsed`||n?.simMode===`expanded`?n.simMode:`expanded`,o=()=>{n&&(n.activeDev=i,n.simMode=a)};o();let s=document.querySelectorAll(`#top-settings-holder > .drawer`).length,c=Math.max(8,s>0?s+1:10),l=V(T.sheldLeft,T.width),u=V(T.sheldRight-T.sheldLeft,T.width);e.innerHTML=`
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
            <p class="st-set-card-desc">自定义电脑端与手机端阅读页的工具栏布局和交互</p>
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
                        <span class="st-set-row-s">上下阅读栏将常用入口收纳在顶部；侧边双栏分列在页面两侧</span>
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
                            <div class="st-pc-sheld" style="left:${l};width:${u}" aria-hidden="true">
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
                        <span class="st-set-row-s">上下阅读栏可滑动或点空白处显隐；侧边双栏通过贴边按钮展开</span>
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
                    <span class="st-set-row-s">拖动或点击箭头调整顺序，两种布局通用</span>
                </div>
                <button type="button" class="st-btn st-btn-ghost st-rl-order-reset">
                    <i class="fa-solid fa-rotate-left" aria-hidden="true"></i> 恢复默认排序
                </button>
            </div>
            <label class="st-set-row st-set-check-row st-rl-fold-toggle-row">
                <div class="st-set-row-info">
                    <span class="st-set-row-t">阅读划词工具栏</span>
                    <span class="st-set-row-s">选中正文时弹出快捷菜单，方便高亮、记笔记或引用</span>
                </div>
                <input type="checkbox" class="st-set-rl-sel-toolbar">
            </label>
            <label class="st-set-row st-set-check-row st-rl-fold-toggle-row">
                <div class="st-set-row-info">
                    <span class="st-set-row-t">折叠低频设置项到「更多」</span>
                    <span class="st-set-row-s">仅在主栏保留常用项，其余收纳进「更多」菜单</span>
                </div>
                <input type="checkbox" class="st-set-rl-fold-enabled">
            </label>
            <div class="st-rl-order-list" role="list" aria-label="阅读页设置项顺序"></div>
        </div>`;let f=e.querySelector(`.st-rl-dev-hint`),p=e.querySelector(`.st-rl-pane-pc`),m=e.querySelector(`.st-rl-pane-mob`),h=e.querySelector(`.st-rl-pc-single-wrap`),g=e.querySelector(`.st-pc-editor`),_=e.querySelector(`.st-rl-mob-single-wrap`),v=e.querySelector(`.st-rl-mob-dual-wrap`),b=e.querySelector(`.st-set-rl-sel-toolbar`),S=e.querySelector(`.st-set-rl-fold-enabled`),C=e.querySelector(`.st-rl-order-list`),w=e.querySelector(`.st-pc-nav-body`),te=e.querySelector(`.st-pc-set-body`),E=e.querySelector(`.st-pc-nav`),D=e.querySelector(`.st-pc-set`),re=e.querySelector(`.st-pc-sim-status`),ie=e.querySelector(`.st-set-mob-dbltap`),k=e.querySelector(`.st-phone-ear-body`),oe=e.querySelector(`.st-phone-nav-body`),A=e.querySelector(`.st-phone-set-body`),j=e.querySelector(`.st-phone-ear`),M=e.querySelector(`.st-mob-nav`),N=e.querySelector(`.st-mob-set`),se=e.querySelector(`.st-mob-sim-status`),ce=e.querySelector(`.st-phone-sim-tip`),P=e.querySelector(`.st-phone-screen`),le=Array.from({length:c},(e,t)=>`<span class="st-phone-set-dot${t===c-1?` is-gear`:``}"></span>`).join(``);D&&(D.innerHTML=le),N&&(N.innerHTML=le);let I=()=>{let t=O();for(let t of e.querySelectorAll(`[data-rl-tab]`)){let e=t.dataset.rlTab===i;t.classList.toggle(`is-active`,e),t.setAttribute(`aria-selected`,e?`true`:`false`)}if(p&&(p.hidden=i!==`pc`),m&&(m.hidden=i!==`mob`),f){let e=t.pcReadLayoutMode===`single`?`single`:`dual`,n=t.mobReadLayoutMode===`dual`?`dual`:`single`;f.textContent=i===`pc`?e===`single`?`工具栏位于顶部，点击空白处可隐藏或展开`:`宽屏常驻两侧，窗口变窄时自动收起`:n===`single`?`工具栏位于顶部，滑动或点击空白处可隐藏和展开`:`默认收起为贴边按钮，点击即可展开`}let n=t.pcReadLayoutMode===`single`,o=t.mobReadLayoutMode!==`dual`;for(let t of e.querySelectorAll(`[data-rl-mode-dev]`)){let e=t.dataset.rlModeDev===`pc`?n?`single`:`dual`:o?`single`:`dual`;t.classList.toggle(`is-active`,t.dataset.rlMode===e)}h&&(h.hidden=!n),g&&(g.hidden=n),_&&(_.hidden=!o),v&&(v.hidden=o);let s=r(t,T,{navCount:5,setCount:c}),{width:l,height:u}=s.viewport;E&&(E.dataset.dir=s.nav.dir,E.style.left=V(s.nav.x,l),E.style.top=V(s.nav.y,u),E.style.width=V(s.nav.w,l),E.style.height=V(s.nav.h,u)),D&&(D.dataset.dir=s.set.dir,D.style.left=V(s.set.x,l),D.style.top=V(s.set.y,u),D.style.width=V(s.set.w,l),D.style.height=V(s.set.h,u)),re&&(re.classList.toggle(`is-adjusted`,s.adjusted),re.innerHTML=s.adjusted?`<i class="fa-solid fa-wand-magic-sparkles" aria-hidden="true"></i> ${L(s.conflictNote)}`:`<i class="fa-solid fa-check" aria-hidden="true"></i> 布局正常，无重叠`);let y=ae(t,d,{navCount:6,setCount:c}),{width:b,height:x}=y.viewport,S=a===`collapsed`;for(let t of e.querySelectorAll(`[data-sim-mode]`))t.classList.toggle(`is-active`,t.dataset.simMode===a);if(P?.classList.toggle(`is-sim-collapsed`,S),j&&(j.hidden=!S,j.dataset.edgeSide=y.ear.side,j.style.left=V(y.ear.x,b),j.style.top=V(y.ear.y,x),j.style.width=V(y.ear.w,b),j.style.height=V(y.ear.h,x)),M&&(M.hidden=S,M.dataset.dir=y.nav.dir,M.style.left=V(y.nav.x,b),M.style.top=V(y.nav.y,x),M.style.width=V(y.nav.w,b),M.style.height=V(y.nav.h,x)),N&&(N.hidden=S,N.dataset.dir=y.set.dir,N.style.left=V(y.set.x,b),N.style.top=V(y.set.y,x),N.style.width=V(y.set.w,b),N.style.height=V(y.set.h,x)),se){if(S){se.classList.remove(`is-adjusted`);let e=ti[y.ear.side]||`右侧`;se.innerHTML=`<i class="fa-solid fa-eye-slash" aria-hidden="true"></i> 收起态：贴边按钮位于${e}（${y.ear.offset}%）`}else se.classList.toggle(`is-adjusted`,y.adjusted),se.innerHTML=y.adjusted?`<i class="fa-solid fa-wand-magic-sparkles" aria-hidden="true"></i> ${L(y.conflictNote)}`:`<i class="fa-solid fa-check" aria-hidden="true"></i> 布局正常，无重叠`}ce&&(ce.textContent=S?t.mobReadDoubleTap?`点击贴边按钮或双击屏幕可预览展开`:`点击贴边按钮可预览展开`:`点击空白处或收起按钮可预览收起`)},R=(t=null,n=``)=>{nn(e,t,n,()=>{let e=O();b&&(b.checked=e.readSelectionToolbar!==!1),h&&(h.innerHTML=dr(`pc`,e)),_&&(_.innerHTML=dr(`mob`,e)),S&&(S.checked=e.readSetFoldEnabled!==!1),C&&(C.innerHTML=ei(e)),w&&(w.innerHTML=ni(`pc`,`nav`,y(e.pcReadNavDir,e.pcReadNavV,e.pcReadNavH,`right`))),te&&(te.innerHTML=ni(`pc`,`set`,y(e.pcReadSetDir,e.pcReadSetV,e.pcReadSetH,`right`))),ie&&(ie.checked=!!e.mobReadDoubleTap),k&&(k.innerHTML=ri(e)),oe&&(oe.innerHTML=ni(`mob`,`nav`,y(e.mobReadNavDir,e.mobReadNavV,e.mobReadNavH,`right`))),A&&(A.innerHTML=ni(`mob`,`set`,y(e.mobReadSetDir,e.mobReadSetV,e.mobReadSetH,`right`))),I()})};if(R(),ie?.addEventListener(`change`,()=>{F(`mobReadDoubleTap`,ie.checked),I()}),b?.addEventListener(`change`,()=>{F(`readSelectionToolbar`,b.checked)}),S?.addEventListener(`change`,()=>{F(`readSetFoldEnabled`,S.checked),R(S,`.st-set-rl-fold-enabled`)}),e.addEventListener(`change`,t=>{let n=t.target instanceof HTMLInputElement?t.target:null;if(n){if(n.classList.contains(`st-set-rl-autohide`)){let e=n.dataset.rlSingleDev===`pc`?`pc`:`mob`;F(e===`pc`?`pcReadAutoHide`:`mobReadAutoHide`,n.checked)}else if(n.classList.contains(`st-set-rl-scrollup`)){let e=n.dataset.rlSingleDev===`pc`?`pc`:`mob`;F(e===`pc`?`pcReadScrollUpReveal`:`mobReadScrollUpReveal`,n.checked)}else if(n.classList.contains(`st-set-rl-twostep`)){F(`readExitTwoStep`,n.checked);for(let t of e.querySelectorAll(`.st-set-rl-twostep`))t!==n&&(t.checked=n.checked)}}}),C){let e=null,t=()=>{if(!e)return;e.item.classList.remove(`is-dragging`),C.classList.remove(`is-reordering`);let t=[...C.querySelectorAll(`.st-rl-order-item`)].map(e=>e.dataset.orderId).filter(Boolean);e=null,t.length>0&&(F(`readSetOrder`,t),R())};C.addEventListener(`pointerdown`,t=>{let n=t.target instanceof Element?t.target.closest(`.st-rl-order-drag`):null;if(!n)return;let r=n.closest(`.st-rl-order-item`);if(r instanceof HTMLElement){t.preventDefault(),e={item:r,pointerId:t.pointerId},r.classList.add(`is-dragging`),C.classList.add(`is-reordering`);try{n.setPointerCapture?.(t.pointerId)}catch{}}}),C.addEventListener(`pointermove`,t=>{if(!e||t.pointerId!==e.pointerId)return;let n=[...C.querySelectorAll(`.st-rl-order-item:not(.is-dragging)`)],r=!1;for(let i of n){let n=i.getBoundingClientRect();if(t.clientY<n.top+n.height/2){C.insertBefore(e.item,i),r=!0;break}}r||C.appendChild(e.item)}),C.addEventListener(`pointerup`,n=>{e&&n.pointerId===e.pointerId&&t()}),C.addEventListener(`pointercancel`,n=>{e&&n.pointerId===e.pointerId&&t()})}e.addEventListener(`click`,t=>{let n=t.target instanceof HTMLElement?t.target:null;if(!n)return;let r=n.closest(`[data-rl-mode-dev]`);if(r){let e=r.dataset.rlModeDev===`pc`?`pc`:`mob`,t=r.dataset.rlMode===`single`?`single`:`dual`;F(e===`pc`?`pcReadLayoutMode`:`mobReadLayoutMode`,t),R(r,`[data-rl-mode-dev="${e}"][data-rl-mode="${t}"]`);return}let s=n.closest(`[data-rl-single-pos]`);if(s){let e=s.dataset.rlSingleDev===`pc`?`pc`:`mob`,t=s.dataset.rlSinglePos;F(e===`pc`?`pcReadSinglePos`:`mobReadSinglePos`,t),R(s,`[data-rl-single-dev="${e}"][data-rl-single-pos="${t}"]`);return}let c=n.closest(`[data-rl-blank-tap]`);if(c){let e=c.dataset.rlBlankTap;F(`readBlankTapMode`,e),R(c,`.st-rl-pane-${i} [data-rl-blank-tap="${e}"]`);return}let l=n.closest(`[data-rl-idle-sec]`);if(l){let e=l.dataset.rlIdleDev===`pc`?`pc`:`mob`,t=Number(l.dataset.rlIdleSec);F(e===`pc`?`pcReadIdleHideSec`:`mobReadIdleHideSec`,t),R(l,`[data-rl-idle-dev="${e}"][data-rl-idle-sec="${t}"]`);return}if(n.closest(`.st-rl-order-reset`)){F(`readSetOrder`,[...ee]),F(`readSetFolded`,[...x]),F(`readSetFoldEnabled`,rt.readSetFoldEnabled),R(n.closest(`.st-rl-order-reset`),`.st-rl-order-reset`);return}let u=n.closest(`[data-order-move]`);if(u){let e=u.dataset.orderId,t=u.dataset.orderMove,n=lt(O().readSetOrder),r=n.indexOf(e),i=t===`up`?r-1:r+1;if(r>=0&&i>=0&&i<n.length){let[t]=n.splice(r,1);n.splice(i,0,t),F(`readSetOrder`,n),R(u,`.st-rl-order-item[data-order-id="${e}"]`)}return}let d=n.closest(`[data-order-fold]`);if(d){let e=d.dataset.orderFold,t=new Set(ne(O().readSetFolded));t.has(e)?t.delete(e):t.add(e),F(`readSetFolded`,[...t]),R(d,`[data-order-fold="${e}"]`);return}let f=n.closest(`[data-rl-tab]`);if(f){i=f.dataset.rlTab===`mob`?`mob`:`pc`,o(),nn(e,f,`[data-rl-tab="${i}"]`,()=>I());return}let p=n.closest(`[data-sim-mode]`);if(p){a=p.dataset.simMode===`collapsed`?`collapsed`:`expanded`,o(),nn(e,p,`[data-sim-mode="${a}"]`,()=>I());return}if(n.closest(`.st-phone-ear`)){a=`expanded`,o(),I();return}if(n.closest(`.st-phone-nav-chip.is-collapse`)){a=`collapsed`,o(),I();return}if(n.closest(`.st-phone-reset-btn`)){let e=i===`pc`?ur:lr;for(let t of e)F(t,rt[t]);R(n.closest(`.st-phone-reset-btn`),`.st-phone-reset-btn`);return}let m=n.closest(`[data-mob-tab-side]`);if(m){let e=m.dataset.mobTabSide;F(`mobReadTabSide`,e),a=`collapsed`,o(),R(m,`[data-mob-tab-side="${e}"]`);return}let h=n.closest(`[data-mob-tab-preset]`);if(h){let e=Number(h.dataset.mobTabPreset);F(`mobReadTabOffset`,e),a=`collapsed`,o(),R(h,`[data-mob-tab-preset="${e}"]`);return}let g=n.closest(`[data-rl-bar]`);if(g){let e=g.dataset.rlDev===`pc`?`pc`:`mob`,t=g.dataset.rlBar===`nav`,n=e===`pc`?`pcRead`:`mobRead`,r=t?`Nav`:`Set`,i=`${n}${r}Dir`,s=`${n}${r}V`,c=`${n}${r}H`,l=t?`left`:`right`;if(g.dataset.rlDir){let e=g.dataset.rlDir,t=O(),n=y(e,t[s],t[c],l);F(i,n.dir),F(s,n.v),F(c,n.hAlign)}else g.dataset.rlV?F(s,g.dataset.rlV):g.dataset.rlH&&F(c,g.dataset.rlH);e===`mob`&&(a=`expanded`,o());let u=`.st-phone-sec[data-sec="${e===`pc`?t?`pc-nav`:`pc-set`:t?`mob-nav`:`mob-set`}"]`;R(g.closest(`.st-phone-sec`)||g,u)}}),e.addEventListener(`input`,t=>{let n=t.target instanceof HTMLInputElement&&t.target.classList.contains(`st-mob-tab-offset`)?t.target:null;if(!n)return;let r=Number(n.value);F(`mobReadTabOffset`,r);let i=e.querySelector(`.st-mob-tab-offset-val`);i&&(i.textContent=`${r}%`);for(let t of e.querySelectorAll(`[data-mob-tab-preset]`))t.classList.toggle(`is-active`,Math.abs(r-Number(t.dataset.mobTabPreset))<=2);a=`collapsed`,I()}),P?.addEventListener(`click`,e=>{e.target.closest(`.st-phone-ear, .st-phone-nav, .st-phone-set`)||a===`expanded`&&(a=`collapsed`,I())}),P?.addEventListener(`dblclick`,e=>{e.target.closest(`.st-phone-ear, .st-phone-nav, .st-phone-set`)||O().mobReadDoubleTap&&a===`collapsed`&&(a=`expanded`,I())})}function ai(e,{onSkinChange:n,onRerender:r,onClearLocalCache:i,onOpenModule:a}={}){if(!e)return;let s=O(),u=window.innerWidth<=768,d=se(),f=it(s.skin),p=D(f,s.skinOptions?.[f.id]),m=Array.isArray(f.variants)&&f.variants.length>1&&!f.controls?.some(e=>e.key===`variant`)||Array.isArray(f.fxPresets)&&f.fxPresets.length>0&&!f.controls?.some(e=>e.key===`fx`),h=Array.isArray(f.controls)&&f.controls.length>0,g=h||m||!!f?.capabilities?.reader,_=(h||m)&&cr(f,s.skinOptions?.[f.id]),v=!!f?.capabilities?.reader,y=s.skinScope===`shell`?`shell`:`all`,x=s.fxLevel===`static`||s.fxLevel===`off`?s.fxLevel:`dynamic`,ee=s.shelfMobToolbarMode===`button`||s.shelfMobToolbarMode===`fixed`?s.shelfMobToolbarMode:`scroll`,te=f?.description||`跟随酒馆当前主题与自定义样式`,T=f?.label||`当前主题`,E=f?.optionsTitle||`${T}选项`,ne=document.createElement(`div`);ne.innerHTML=`
        <div class="st-set-page">
            <section class="st-set-card">
                <header class="st-set-card-head">
                    <div class="st-set-card-title-row">
                        <i class="fa-solid fa-palette" aria-hidden="true"></i>
                        <h3 class="st-set-card-h">外观与主题</h3>
                    </div>
                    <p class="st-set-card-desc">选择喜欢的界面主题、配色与动态效果</p>
                </header>
                <div class="st-set-subhead">主题画廊与自定义</div>
                <div class="st-set-group-list">
                    <div class="st-set-row st-skin-ctrl-stack">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">界面主题</span>
                            <span class="st-set-row-s">${L(te)}</span>
                        </div>
                        <div class="st-skin-grid" role="group" aria-label="选择界面主题">
                            ${ar(d,f.id,s.skinOptions)}
                        </div>
                    </div>
                    ${v?`<div class="st-set-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">${L(T)}生效范围</span>
                            <span class="st-set-row-s">选择仅美化书架，或同时应用到聊天阅读页</span>
                        </div>
                        <div class="st-seg">
                            <button type="button" data-skin-scope="shell"${y===`shell`?` class="is-active"`:``}>仅书架</button>
                            <button type="button" data-skin-scope="all"${y===`all`?` class="is-active"`:``}>全部界面</button>
                        </div>
                    </div>`:``}
                    ${g?`<div class="st-skin-opts-box">
                        <div class="st-skin-opts-head">
                            <span class="st-skin-opts-title">${L(E)}</span>
                            <div class="st-skin-opts-acts">
                                ${v?`<button type="button" class="st-btn st-btn-ghost st-skin-opts-reset st-skin-export-native" title="将当前配色与样式保存为酒馆独立主题">
                                               <i class="fa-solid fa-file-export" aria-hidden="true"></i> 导出为酒馆主题
                                           </button>`:``}
                                ${_?`<button type="button" class="st-btn st-btn-ghost st-skin-opts-reset">
                                               <i class="fa-solid fa-rotate-left" aria-hidden="true"></i> 恢复默认
                                           </button>`:``}
                            </div>
                        </div>
                        <div class="st-set-group-list">
                            ${or(f,p)}
                            ${f.controls.map(e=>sr(e,p,f.id)).join(``)}
                        </div>
                    </div>`:``}
                    ${f.id===`theme`?`<label class="st-set-row st-set-check-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">同步酒馆主题的边栏外观</span>
                            <span class="st-set-row-s">仅「跟随主题」时生效，关闭后保持统一的深色边栏</span>
                        </div>
                        <input type="checkbox" class="st-set-sync-theme-chrome"${s.syncThemeChrome===!1?``:` checked`}>
                    </label>`:``}
                </div>

                <div class="st-set-subhead">氛围动效</div>
                <div class="st-set-group-list">
                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">书架氛围特效</span>
                            <span class="st-set-row-s">控制书架背景的雨滴、飘雪等动态效果</span>
                        </div>
                        <div class="st-seg">
                            <button type="button" data-fx-level="dynamic"${x===`dynamic`?` class="is-active"`:``}>动态特效</button>
                            <button type="button" data-fx-level="static"${x===`static`?` class="is-active"`:``}>静态氛围</button>
                            <button type="button" data-fx-level="off"${x===`off`?` class="is-active"`:``}>关闭</button>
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
                    <p class="st-set-card-desc">调整角色卡书架与世界书的默认显示方式</p>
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
                                ${u?``:`<span class="st-set-badge-now">当前设备</span>`}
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
                                ${u?`<span class="st-set-badge-now">当前设备</span>`:``}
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
                            <button type="button" data-mob-toolbar="scroll"${ee===`scroll`?` class="is-active"`:``}>下滑隐藏</button>
                            <button type="button" data-mob-toolbar="button"${ee===`button`?` class="is-active"`:``}>按键收起</button>
                            <button type="button" data-mob-toolbar="fixed"${ee===`fixed`?` class="is-active"`:``}>始终显示</button>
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
                    <p class="st-set-card-desc">测试中的功能，默认关闭，可按需开启</p>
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
                            <span class="st-set-row-s">替换酒馆原生模糊效果，性能更好</span>
                        </div>
                        <input type="checkbox" class="st-set-exp-fast-blur"${s.experimentalFastBlur?` checked`:``}>
                    </label>
                    ${s.experimentalFastBlur?`<div class="st-set-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">聊天区模糊强度</span>
                            <span class="st-set-row-s">模糊强度调整</span>
                        </div>
                        <div class="st-set-range-wrap">
                            <input type="range" class="st-set-fast-blur-strength" min="2" max="28" step="1" value="${le(s.fastBlurStrength)}">
                            <span class="st-set-range-val st-val-fast-blur">${le(s.fastBlurStrength)}px</span>
                        </div>
                    </div>`:``}
                </div>
            </section>

            <section class="st-set-card st-set-upd-card"></section>
        </div>`;let ie=tn.get(e);ie||(ie={activeDev:u?`mob`:`pc`,simMode:`expanded`},tn.set(e,ie)),ii(ne.querySelector(`.st-set-reader-layout-card`),u,ie);let k=ne.querySelector(`.st-set-upd-card`),ae=e=>{if(e){for(let t of e.querySelectorAll(`[data-ws-layout]`))t.addEventListener(`click`,()=>{F(`wsLayoutMode`,t.dataset.wsLayout),rn(t,`[data-ws-layout]`)});for(let t of e.querySelectorAll(`[data-mob-hub]`))t.addEventListener(`click`,()=>{F(`mobHubLayout`,t.dataset.mobHub),rn(t,`[data-mob-hub]`)});e.querySelector(`.st-set-ws-favorites`)?.addEventListener(`change`,e=>F(`showWorkspaceFavorites`,e.target.checked)),e.querySelector(`.st-set-mob-fav-auto-sub`)?.addEventListener(`change`,e=>F(`mobWsFavAutoOpenSub`,e.target.checked)),e.querySelector(`.st-set-mob-ws-auto-sub`)?.addEventListener(`change`,e=>F(`mobWsSettingsAutoOpenSub`,e.target.checked))}},oe=(t,{initial:n=!1}={})=>{if(!k||!n&&!k.isConnected)return;let r=()=>{let e=O(),n=e.wsLayoutMode===`paged`?`paged`:`scroll`,r=e.mobHubLayout===`list`?`list`:`grid`,a=t||c(),o=`v${String(a.localVersion||`0.5.1`).replace(/^v/i,``)}`,s=a.status===`checking`?`正在检查更新…`:a.hasUpdate?`发现新版本 ${a.remoteVersion===`新提交`?`（最新版）`:`v${String(a.remoteVersion).replace(/^v/i,``)}`}`:a.status===`latest`?`当前已是最新版本`:a.status===`error`?a.error||`检查更新失败，请稍后重试`:`定期自动检查更新`,l=cn(),u=sn(l.bytes),d=l.count>0?`保存游玩时长、字数统计、分组折叠记忆等本机缓存数据`:`当前浏览器暂无本机缓存数据`;k.innerHTML=`
            <header class="st-set-card-head">
                <div class="st-set-card-title-row">
                    <i class="fa-solid fa-sliders" aria-hidden="true"></i>
                    <h3 class="st-set-card-h">通用与维护</h3>
                </div>
                <p class="st-set-card-desc">调整设置页的浏览方式、版本更新与缓存</p>
            </header>
            <div class="st-set-subhead">导航与工作台</div>
            <div class="st-set-group-list">
                <div class="st-set-row">
                    <div class="st-set-row-info">
                        <span class="st-set-row-t">设置页浏览方式</span>
                        <span class="st-set-row-s">选择整页滚动浏览，或每次仅显示一个分组</span>
                    </div>
                    <div class="st-seg">
                        <button type="button" data-ws-layout="scroll"${n===`scroll`?` class="is-active"`:``}>平铺滚动</button>
                        <button type="button" data-ws-layout="paged"${n===`paged`?` class="is-active"`:``}>分页浏览</button>
                    </div>
                </div>

                <label class="st-set-row st-set-check-row">
                    <div class="st-set-row-info">
                        <span class="st-set-row-t">显示设置收藏栏</span>
                        <span class="st-set-row-s">在导航栏显示「收藏」入口，快速打开常用设置</span>
                    </div>
                    <input type="checkbox" class="st-set-ws-favorites"${e.showWorkspaceFavorites===!1?``:` checked`}>
                </label>

                <label class="st-set-row st-set-check-row">
                    <div class="st-set-row-info">
                        <span class="st-set-row-t">手机端打开收藏页默认展开目录</span>
                        <span class="st-set-row-s">手机端进入「收藏」时自动展开目录</span>
                    </div>
                    <input type="checkbox" class="st-set-mob-fav-auto-sub"${e.mobWsFavAutoOpenSub===!1?``:` checked`}>
                </label>

                <label class="st-set-row st-set-check-row">
                    <div class="st-set-row-info">
                        <span class="st-set-row-t">手机端打开设置页默认展开目录</span>
                        <span class="st-set-row-s">手机端进入设置页时自动展开目录</span>
                    </div>
                    <input type="checkbox" class="st-set-mob-ws-auto-sub"${e.mobWsSettingsAutoOpenSub?` checked`:``}>
                </label>

                <div class="st-set-row">
                    <div class="st-set-row-info">
                        <span class="st-set-row-t">手机端「酒馆」菜单样式</span>
                        <span class="st-set-row-s">选择底栏「酒馆」按钮展开后的排布方式</span>
                    </div>
                    <div class="st-seg">
                        <button type="button" data-mob-hub="grid"${r===`grid`?` class="is-active"`:``}>网格图标</button>
                        <button type="button" data-mob-hub="list"${r===`list`?` class="is-active"`:``}>纵向列表</button>
                    </div>
                </div>
            </div>

            <div class="st-set-subhead">引导、版本与缓存</div>
            <div class="st-set-group-list">
                <div class="st-set-row">
                    <div class="st-set-row-info">
                        <span class="st-set-row-t">使用向导</span>
                        <span class="st-set-row-s">重新打开新手引导，快速配置外观与习惯</span>
                    </div>
                    <button type="button" class="st-btn st-btn-ghost st-set-rerun-guide">
                        <i class="fa-solid fa-wand-magic-sparkles" aria-hidden="true"></i> 重新运行引导
                    </button>
                </div>
                <div class="st-set-row">
                    <div class="st-set-row-info">
                        <span class="st-set-row-t">
                            BetterTavern UI · ${L(o)}
                            ${a.hasUpdate?`<span class="st-set-badge-now">有新版本</span>`:``}
                        </span>
                        <span class="st-set-row-s">${L(s)}</span>
                    </div>
                    <div class="st-set-upd-acts">
                        <button type="button" class="st-btn st-btn-ghost st-set-check-upd"${a.status===`checking`?` disabled`:``}>
                            <i class="fa-solid ${a.status===`checking`?`fa-spinner fa-spin`:`fa-rotate`}"></i>
                            ${a.status===`checking`?`检查中…`:`检查更新`}
                        </button>
                        ${a.hasUpdate?`<button type="button" class="st-btn st-btn-primary st-set-do-upd">
                                       <i class="fa-solid fa-cloud-arrow-down"></i> 立即更新
                                   </button>`:``}
                    </div>
                </div>
                <div class="st-set-row">
                    <div class="st-set-row-info">
                        <span class="st-set-row-t">
                            浏览器本地缓存
                            <span class="st-set-storage-pill">${L(u)}</span>
                        </span>
                        <span class="st-set-row-s">${L(d)}</span>
                    </div>
                    <button type="button" class="st-btn st-btn-ghost st-set-clear-cache"${l.count===0?` disabled`:``}>清除缓存</button>
                </div>
                <div class="st-set-row">
                    <div class="st-set-row-info">
                        <span class="st-set-row-t">恢复默认设置</span>
                        <span class="st-set-row-s">将本插件的所有界面设置重置为默认值</span>
                    </div>
                    <button type="button" class="st-btn st-btn-ghost st-set-reset">恢复默认</button>
                </div>
            </div>`,ae(k),k.querySelector(`.st-set-rerun-guide`)?.addEventListener(`click`,()=>{b({step:0,onDone:()=>A()})}),k.querySelector(`.st-set-check-upd`)?.addEventListener(`click`,()=>{re({force:!0}).then(e=>{e?.throttled&&globalThis.toastr?.info?.(`刚刚已检查过更新，请稍后再试`)})}),k.querySelector(`.st-set-do-upd`)?.addEventListener(`click`,()=>{C()}),k.querySelector(`.st-set-clear-cache`)?.addEventListener(`click`,()=>{let e=cn();e.count===0?oe(c()):tr({title:`清除浏览器本地缓存`,lead:`确定要清除本插件在当前浏览器中保存的本地缓存吗？当前占用约 ${sn(e.bytes)}，清除后将清空以下内容：`,items:[`游玩时长与字数统计（游玩时长会清零，字数将在下次查看存档时重新计算）`,`分组折叠状态、引导提示记录与更新检查记录`,`本机界面加载缓存`],safeNote:`不会删除角色卡、聊天记录、世界书、世界书分组及已同步的界面设置。`,confirmLabel:`确认清除`,onConfirm:()=>{ln({onAfterClear:i}),oe(c()),globalThis.toastr?.success?.(`已清除浏览器本地缓存`)}})}),k.querySelector(`.st-set-reset`)?.addEventListener(`click`,()=>{tr({title:`恢复默认设置`,lead:`确定要将本插件的所有界面设置恢复为默认值吗？此操作无法撤销，将重置以下内容：`,items:[`外观主题、自定义配色与生效范围（若启用了内置阅读页主题，将还原回原酒馆主题）`,`书架视图、卡片宽度、点击行为与世界书默认选项`,`阅读页工具栏布局及实验性功能开关`],safeNote:`不会删除角色卡、聊天记录、世界书、世界书分组及游玩统计。`,confirmLabel:`确认恢复默认`,onConfirm:()=>{let e=O().prevNativeTheme;I(),j({prevNativeTheme:e}),globalThis.toastr?.success?.(`已恢复默认设置`)}})})};n?r():nn(e,null,``,r)};oe(c(),{initial:!0}),e.replaceChildren(...ne.childNodes);let A=(t=null,o=``)=>{nn(e,t,o,()=>{ai(e,{onSkinChange:n,onRerender:r,onClearLocalCache:i,onOpenModule:a}),r?.({preserveScroll:!0})})};typeof e._btuUnsubUpdater==`function`&&(e._btuUnsubUpdater(),e._btuUnsubUpdater=null),e._btuUnsubUpdater=o(t=>{!e.isConnected||!k?.isConnected?(e._btuUnsubUpdater?.(),e._btuUnsubUpdater=null):oe(t)});let j=({prevNativeTheme:e=``,anchorEl:t=null,anchorSelector:r=``}={})=>{tt({syncNative:!0,prevNativeTheme:e,onThemeReady:()=>n?.()}),n?.(),A(t,r)};for(let t of e.querySelectorAll(`[data-fx-level]`))t.addEventListener(`click`,()=>{F(`fxLevel`,t.dataset.fxLevel),z(f.id),n?.(),rn(t,`[data-fx-level]`)});for(let t of e.querySelectorAll(`[data-skin-variant-opt]`))t.addEventListener(`click`,()=>{let e=t.dataset.skinVariantOpt,r=`[data-skin-variant-opt="${e}"]`;w(f.id,{variant:e}),f.capabilities?.reader&&s.skinScope!==`shell`?j({anchorEl:t,anchorSelector:r}):(z(f.id),n?.(),A(t,r))});for(let t of e.querySelectorAll(`[data-skin-fx-opt]`))t.addEventListener(`click`,()=>{let e=t.dataset.skinFxOpt;w(f.id,{fx:e}),z(f.id),n?.(),A(t,`[data-skin-fx-opt="${e}"]`)});e.querySelector(`.st-skin-export-native`)?.addEventListener(`click`,async()=>{let e=await et({skinId:f.id});e?.ok?globalThis.toastr?.success?.(`已保存独立酒馆主题「${e.name}」`):globalThis.toastr?.warning?.(e?.reason||`导出酒馆主题失败`)});for(let t of e.querySelectorAll(`[data-skin]`))t.addEventListener(`click`,()=>{let e=t.dataset.skin,n=it(e,{includeLocked:!0});n?.locked?globalThis.toastr?.info?.(n.lockedReason||`该主题尚未完成，敬请期待`):(F(`skin`,e),j({anchorEl:t,anchorSelector:`[data-skin="${e}"]`}))});for(let t of e.querySelectorAll(`[data-skin-scope]`))t.addEventListener(`click`,()=>{let e=t.dataset.skinScope;F(`skinScope`,e),j({anchorEl:t,anchorSelector:`[data-skin-scope="${e}"]`})});if(h){let r=an(f.controls),i=new Map(r.map(e=>[e.key,e]));for(let t of e.querySelectorAll(`.st-skin-adv-group[data-skin-group-id]`))t.addEventListener(`toggle`,()=>{let e=t.dataset.skinGroupId;e&&(t.open?en.add(e):en.delete(e))});let o=t=>{let n=ir(f,t),r=e.querySelector(`.st-skin-card[data-skin='${f.id}'] .st-skin-preview`);r instanceof HTMLElement&&(r.style.setProperty(`--pv-bg`,n.bg||`#232630`),r.style.setProperty(`--pv-card`,n.card||`#ffffff`),r.style.setProperty(`--pv-accent`,n.accent||`#4e94ff`))};for(let t of e.querySelectorAll(`[data-skin-swatch-key]`))t.addEventListener(`click`,()=>{let e=t.dataset.skinSwatchKey,r=t.dataset.skinSwatchId,a=i.get(e)?.items?.find(e=>e.id===r);if(!a)return;let o=a.patch&&typeof a.patch==`object`?{[e]:a.id,...a.patch}:{[e]:a.id};w(f.id,o),z(f.id),n?.(),A(t,`[data-skin-swatch-key="${e}"][data-skin-swatch-id="${r}"]`)});for(let t of e.querySelectorAll(`[data-skin-seg-key]`))t.addEventListener(`click`,()=>{let e=t.dataset.skinSegKey,r=t.dataset.skinSegVal,o=`[data-skin-seg-key="${e}"][data-skin-seg-val="${r}"]`,s=i.get(e),c=s?.options?.find(e=>e.value===r),l=typeof s?.onChangePatch==`function`?s.onChangePatch(r,p):null;if(w(f.id,{[e]:r,...l||null}),s?.syncNative&&f.capabilities?.reader)j({anchorEl:t,anchorSelector:o});else{if(z(f.id),n?.(),c?.openModule&&typeof a==`function`){a(c.openModule);return}A(t,o)}});for(let t of e.querySelectorAll(`.st-skin-color-input`)){let r=t.dataset.skinColorKey,a=i.get(r),s=e.querySelector(`[data-skin-color-hex='${r}']`),c=e=>{let t=typeof a?.onChangePatch==`function`?a.onChangePatch(e,l(f.id)):null;return{[r]:e,...t||null}};t.addEventListener(`input`,()=>{let n=String(t.value||``).toLowerCase();s&&(s.textContent=n.toUpperCase());let r=c(n),i=D(f,{...l(f.id),...r});z(f.id,i),o(i);for(let t of e.querySelectorAll(`.st-skin-swatch.is-active`))r.preset&&t.dataset.skinSwatchId!==r.preset&&(t.classList.remove(`is-active`),t.setAttribute(`aria-pressed`,`false`))}),t.addEventListener(`change`,()=>{let e=String(t.value||``).toLowerCase();w(f.id,c(e)),z(f.id),n?.(),A(t,`.st-skin-color-input[data-skin-color-key="${r}"]`)})}for(let t of e.querySelectorAll(`.st-skin-range-input`)){let r=t.dataset.skinRangeKey,i=t.dataset.skinRangeUnit||``,a=e.querySelector(`[data-skin-range-val='${r}']`);t.addEventListener(`input`,()=>{let e=Number(t.value);a&&(a.textContent=`${e}${i}`);let n=D(f,{...l(f.id),[r]:e});z(f.id,n),o(n)}),t.addEventListener(`change`,()=>{w(f.id,{[r]:Number(t.value)}),z(f.id),n?.()})}for(let t of e.querySelectorAll(`.st-skin-toggle-input`))t.addEventListener(`change`,()=>{let e=t.dataset.skinToggleKey;w(f.id,{[e]:t.checked}),z(f.id),n?.()});e.querySelector(`.st-skin-opts-reset`)?.addEventListener(`click`,e=>{let r=e.currentTarget;t(f.id),f.capabilities?.reader?j({anchorEl:r?.closest(`.st-skin-opts-box`)||r,anchorSelector:`.st-skin-opts-box`}):(z(f.id),n?.(),A(r?.closest(`.st-skin-opts-box`)||r,`.st-skin-opts-box`))})}for(let t of e.querySelectorAll(`[data-view]`))t.addEventListener(`click`,()=>{F(`view`,t.dataset.view),rn(t,`[data-view]`)});for(let t of e.querySelectorAll(`[data-click]`))t.addEventListener(`click`,()=>{F(`clickAction`,t.dataset.click),rn(t,`[data-click]`)});for(let t of e.querySelectorAll(`[data-mob-toolbar]`))t.addEventListener(`click`,()=>{F(`shelfMobToolbarMode`,t.dataset.mobToolbar),rn(t,`[data-mob-toolbar]`)});for(let t of e.querySelectorAll(`[data-wiview]`))t.addEventListener(`click`,()=>{F(`wiBookView`,t.dataset.wiview),rn(t,`[data-wiview]`)});let M=e.querySelector(`.st-set-width-pc`),N=e.querySelector(`.st-val-pc`);M?.addEventListener(`input`,()=>{let e=Number(M.value);N.textContent=`${e}px`,F(`cardWidthDesktop`,e)});let ce=e.querySelector(`.st-set-width-mob`),P=e.querySelector(`.st-val-mob`);ce?.addEventListener(`input`,()=>{let e=Number(ce.value);P.textContent=`${e}px`,F(`cardWidthMobile`,e)}),e.querySelector(`.st-set-sync-theme-chrome`)?.addEventListener(`change`,e=>F(`syncThemeChrome`,e.target.checked)),e.querySelector(`.st-set-badge`)?.addEventListener(`change`,e=>F(`showBadge`,e.target.checked)),e.querySelector(`.st-set-time`)?.addEventListener(`change`,e=>F(`showTime`,e.target.checked)),e.querySelector(`.st-set-wi-hide-bound`)?.addEventListener(`change`,e=>F(`wiHideBound`,e.target.checked)),e.querySelector(`.st-set-wi-group-pos`)?.addEventListener(`change`,e=>F(`wiGroupByPos`,e.target.checked)),e.querySelector(`.st-set-wi-expand-default`)?.addEventListener(`change`,e=>F(`wiExpandContentByDefault`,e.target.checked)),e.querySelector(`.st-set-manage-floats`)?.addEventListener(`change`,e=>F(`manageFloatingWidgets`,e.target.checked)),e.querySelector(`.st-set-exp-batch-importer`)?.addEventListener(`change`,e=>F(`experimentalBatchImporter`,e.target.checked)),e.querySelector(`.st-set-exp-fast-blur`)?.addEventListener(`change`,e=>{F(`experimentalFastBlur`,e.target.checked),A(e.currentTarget,`.st-set-exp-fast-blur`)});let R=e.querySelector(`.st-set-fast-blur-strength`),ue=e.querySelector(`.st-val-fast-blur`);R?.addEventListener(`input`,()=>{let e=le(R.value);ue&&(ue.textContent=`${e}px`),S({enabled:!0,radius:e})}),R?.addEventListener(`change`,()=>{F(`fastBlurStrength`,le(R.value))})}var oi=`st-workspace`,si=`better-tavern-ui:ws-drawer-collapsed:v1`,ci={"st-ws-favorites":{title:`收藏`,icon:`fa-solid fa-star`,mode:`favorites`},worldinfo:{title:`世界书`,icon:`fa-solid fa-book-atlas`,mode:`custom-wi`},"ai-config-button":{title:`AI 响应配置`,icon:`fa-solid fa-sliders`,mode:`ai-config`},"sys-settings-button":{title:`API 连接`,icon:`fa-solid fa-plug`,mode:`generic`},"advanced-formatting-button":{title:`AI 回复格式化`,icon:`fa-solid fa-font`,mode:`formatting`},"user-settings-button":{title:`用户设置`,icon:`fa-solid fa-user-cog`,mode:`user-settings`},"backgrounds-button":{title:`背景图片`,icon:`fa-solid fa-panorama`,mode:`generic`},"extensions-settings-button":{title:`扩展程序`,icon:`fa-solid fa-cubes`,mode:`extensions`},"persona-management-button":{title:`用户设定`,icon:`fa-solid fa-face-smile`,mode:`generic`},rightNavHolder:{title:`角色管理`,icon:`fa-solid fa-address-card`,mode:`generic`},"st-ui-settings":{title:`界面设置`,icon:`fa-solid fa-gear`,mode:`custom-settings`}},li={worldinfo:`世界书 Lorebook 词条 全局激活 扫描 递归 绑定`,"WI-SP-button":`世界书 全局设置 扫描深度 预算 token 递归`,"ai-config-button":`AI 响应配置 预设 温度 Temperature 采样 提示词 Prompt Manager Logit Bias 流式`,"sys-settings-button":`API 连接 OpenAI Claude Gemini DeepSeek NovelAI Text Completion 密钥 模型 Endpoint`,"advanced-formatting-button":`AI 回复格式化 上下文 Context Instruct 指令 系统提示词 推理 Tokenizer 停止词`,"user-settings-button":`用户设置 UI 主题 美化 自定义 CSS 快捷键 表情包 字体`,"backgrounds-button":`背景图片 壁纸 上传 背景适配`,"extensions-settings-button":`扩展程序 插件 图像描述 Caption 总结 Summarize Agent Regex 正则 Quick Reply 快速回复 TTS`,"persona-management-button":`用户设定 Persona 人设 头像 简介 绑定`,rightNavHolder:`角色管理 角色卡 编辑 描述 开场白 群聊`,"st-ui-settings":`界面设置 皮肤 主题 极简 玻璃 液态玻璃 纸质 文库纸 暮色纸 书架 卡片 宽度 手机端工具栏 下滑隐藏 按键收起 始终显示 平铺 分页 收藏 目录 大纲 边栏 自动展开 手机 阅读页 顶栏 单栏 双栏 整合 折叠 排序 贴边按钮 耳标 布局 横向 纵向 双击 单击 防误触 实验性 悬浮按钮 批量导入 更好的模糊 模糊 缓存 清除 清理 存储 恢复默认 重置`},ui=[`st-ws-hosted`,`st-ws-mode-ext`,`st-ws-mode-user-settings`,`st-ws-mode-formatting`,`st-ws-mode-ai-config`,`st-ws-mode-flat`,`st-ws-mode-tt-assistant`,`st-ws-sec-block`,`st-ws-stack-cols`,`st-ws-anchor-flash`,`st-ws-paged-hidden`,`st-ws-ext-flat-cols`,`st-ws-order-parent`,`st-ws-order-item`,`st-ws-block-hidden`,`st-ws-sec-collapsed`],di=null,ea=null,ta=null,na=new Map;function ra(){if(ta)return ta;try{let e=localStorage.getItem(si),t=e?JSON.parse(e):null;ta=t&&typeof t==`object`&&!Array.isArray(t)?t:{}}catch{ta={}}return ta}function ia(){if(ta)try{localStorage.setItem(si,JSON.stringify(ta))}catch{}}function aa(){ta={};try{localStorage.removeItem(si)}catch{}}function oa(e,t,n=0){let r=t.id||``,i=t.parentElement&&t.parentElement.id&&t.parentElement.id!==`extensions_settings`&&t.parentElement.id!==`extensions_settings2`?t.parentElement.id:``,a=os(t,`drawer-${n}`);return`${e||`ws`}::${r||i||a}`}function sa(e){if(!P(e))return null;let t=e.querySelector(`:scope > .inline-drawer-content`),n=[...e.querySelectorAll(`.inline-drawer-toggle`)].find(t=>t.closest(`.inline-drawer`)===e);return{content:t,toggle:n,icon:n?.matches(`.inline-drawer-icon`)?n:n?.querySelector(`.inline-drawer-icon`)}}function ca(e){if(!P(e))return!1;let t=sa(e);if(!t)return!1;if(P(t.icon)&&typeof di?.isInlineDrawerOpen==`function`)try{return!!di.isInlineDrawerOpen(e)}catch{}return t.icon?.classList.contains(`up`)?!0:t.icon?.classList.contains(`down`)?!1:P(t.content)?getComputedStyle(t.content).display!==`none`:!1}function H(e,t){if(!P(e))return;let n=!!t,r=sa(e);if(r){if(P(r.icon)&&typeof di?.setInlineDrawerOpen==`function`)try{!!di.isInlineDrawerOpen?.(e)!==n&&di.setInlineDrawerOpen(e,n);return}catch{}P(r.icon)&&(r.icon.classList.toggle(`up`,n),r.icon.classList.toggle(`down`,!n),r.icon.classList.contains(`fa-circle-chevron-down`)||r.icon.classList.contains(`fa-circle-chevron-up`))&&(r.icon.classList.toggle(`fa-circle-chevron-up`,n),r.icon.classList.toggle(`fa-circle-chevron-down`,!n)),P(r.content)&&(r.content.style.display=n?`block`:`none`)}}function la(){try{let e=window.TauriTavernAndroidSystemUiBridge;if(typeof e?.isImmersiveFullscreenEnabled==`function`)return!!e.isImmersiveFullscreenEnabled()}catch{}return!1}function ua(){document.body.classList.toggle(`st-mob-fullscreen`,la()),U.els?.mobMoreMenu&&!U.els.mobMoreMenu.hidden&&U.els.mobMoreBtn&&st(U.els.mobMoreMenu,U.els.mobMoreBtn,{align:`end`,preferSide:`bottom`,gap:6,margin:8,safeBottom:66,maxHeight:360})}function da(e,t){let n=globalThis.__TAURITAVERN_PANEL_RUNTIME__,r=e?.dataset?.ttRuntimeSlotId;if(n&&r&&e?.isConnected)try{n.setVisible?.(r,!!t),t&&n.reconcile?.()}catch{}}function eo(e,t){if(e){if(typeof di?.setTopLevelDrawerOpen==`function`)try{di.setTopLevelDrawerOpen(e,!!t);return}catch{}e.classList.toggle(`openDrawer`,!!t),e.classList.toggle(`closedDrawer`,!t),t&&e.style.display===`none`&&e.style.removeProperty(`display`)}}var U={mounted:!1,root:null,els:null,activeModule:null,hosted:null,subItems:[],activeSubId:null,activeFavKey:null,subQuery:``,organizing:!1,hiddenSecOpen:!1,favPickerOpen:!1,favPickerTab:`quick`,favPickerQuery:``,suppressSubClickUntil:0,ctxMenuEl:null,scrollSpyRaf:0,scrollSpyLockUntil:0,refreshAnchorsTimer:0,hostedObserver:null,onStateChange:null,onMountWorldInfo:null,onUnmountWorldInfo:null,onSkinChange:null,getQuickTools:null,triggerQuickTool:null,outsidePointerHandler:null,escHandler:null,unsubPrefs:null,unsubFavs:null,unbindSwipe:null},to={"st-quick-tt":{title:`TT 工具`,icon:`fa-solid fa-bolt`,mode:`quick-tool`},"st-quick-community":{title:`插件菜单`,icon:`fa-solid fa-wand-magic-sparkles`,mode:`quick-tool`},"st-quick-topbar":{title:`顶栏插件`,icon:`fa-solid fa-puzzle-piece`,mode:`quick-tool`}};function W(e){if(ci[e])return ci[e];if(to[e])return to[e];let t=document.getElementById(e),n=t?.querySelector(`:scope > .drawer-toggle .drawer-icon`);return{title:n?.getAttribute(`title`)||t?.querySelector(`:scope > .drawer-toggle`)?.getAttribute(`title`)||e,icon:[...n?.classList??[]].filter(e=>e.startsWith(`fa-`)).join(` `)||`fa-solid fa-puzzle-piece`,mode:`generic`}}function no(){let e=document.getElementById(`top-settings-holder`),t=[];if(O().showWorkspaceFavorites!==!1&&t.push({id:m,...ci[m]}),e)for(let n of e.querySelectorAll(`:scope > .drawer`)){let e=n.id;e&&u.has(e)&&(e===`WI-SP-button`?t.push({id:`worldinfo`,...ci.worldinfo}):t.push({id:e,...W(e)}))}return t.push({id:`st-ui-settings`,...ci[`st-ui-settings`]}),t}function ro(e){if(!e)return;E(e),e.classList.remove(...ui),delete e.dataset.btuSecTitle;let t=ui.map(e=>`.${e}`).join(`,`);for(let n of e.querySelectorAll(t))n.classList.remove(...ui),n.style.removeProperty(`--btu-ws-order`);for(let t of e.querySelectorAll(`[data-btu-drawer-key]`))delete t.dataset.btuDrawerKey;for(let t of e.querySelectorAll(`[data-btu-sec-title]`))delete t.dataset.btuSecTitle}function io(){return O().wsLayoutMode===`paged`?`paged`:`scroll`}function ao(){let e=U.els?.stage;if(e){e.classList.remove(`is-paged-mode`);for(let t of e.querySelectorAll(`.st-ws-paged-hidden`))t.classList.remove(`st-ws-paged-hidden`)}}function oo(e,t){let n=t;for(;n&&n!==e&&n.parentElement;){let e=n.parentElement;for(let t of[...e.children])t!==n&&P(t)&&t.classList.add(`st-ws-paged-hidden`);n=e}}function so(e){let t=U.subItems.findIndex(t=>t.id===e);if(t<0)return U.subItems[0]||null;if(U.subItems[t].kind!==`anchor-sub`)return U.subItems[t];for(let e=t-1;e>=0;e--)if(U.subItems[e].kind!==`anchor-sub`)return U.subItems[e];return U.subItems[t]}function co(e){if(!P(e))return;let t=e,n=U.hosted?.node||U.els?.stage;for(;t&&(!n||n.contains(t)||t===n)&&(N(t,`DETAILS`)&&!t.open&&(t.open=!0),t.classList?.contains(`inline-drawer`)&&H(t,!0),t!==n);)t=t.parentElement}function lo(e=U.activeSubId){let t=U.els?.stage;if(!t||U.activeModule===`st-ws-favorites`||(ao(),!(io()===`paged`&&U.subItems.length>1)))return;let n=U.subItems.find(t=>t.id===e)||U.subItems[0];if(!n)return;let r=so(n.id)||n;if(U.activeModule===`st-ui-settings`){t.classList.add(`is-paged-mode`);let e=n.el?.closest?.(`.st-set-card`)||r.el||n.el;for(let n of t.querySelectorAll(`.st-set-card`))n!==e&&n.classList.add(`st-ws-paged-hidden`);return}let i=U.hosted?.node;if(!i||i.classList.contains(`st-ws-mode-tt-assistant`))return;t.classList.add(`is-paged-mode`);let a=U.hosted.mode;if(co(n.el),a===`user-settings`){let e=i.querySelector(`#user-settings-block-content`),t=[i.querySelector(`#UI-Theme-Block`),i.querySelector(`#UI-Customization`),i.querySelector(`#power-user-options-block`)].filter(Boolean),a=[...i.children].filter(t=>P(t)&&t!==e);if(r.id===`us-top`)e&&e.classList.add(`st-ws-paged-hidden`);else{for(let e of a)e.classList.add(`st-ws-paged-hidden`);let e=t.find(e=>e===n.el||e.contains(n.el)||e===r.el)||t[0];for(let n of t)n!==e&&n.classList.add(`st-ws-paged-hidden`)}return}if(a===`formatting`){let e=[i.querySelector(`#ContextSettings`),i.querySelector(`#InstructSettingsColumn`),i.querySelector(`#SystemPromptColumn`)].filter(Boolean);if(n.kind!==`tt-assistant`){let t=e.find(e=>e===n.el||e.contains(n.el)||e===r.el)||e[0];for(let n of e)n!==t&&n.classList.add(`st-ws-paged-hidden`)}return}if(a===`extensions`){let e=i.querySelector(`#extensions_settings`),t=i.querySelector(`#extensions_settings2`),n=e?.parentElement&&e.parentElement!==i?e.parentElement:null,a=[...i.children].filter(r=>P(r)&&r!==n&&r!==e&&r!==t),o=J(r.el);if(r.id===`__top__`)n?n.classList.add(`st-ws-paged-hidden`):(e?.classList.add(`st-ws-paged-hidden`),t?.classList.add(`st-ws-paged-hidden`));else if(P(o)&&i.contains(o)){for(let e of a)e.classList.add(`st-ws-paged-hidden`);oo(i,o);let e=o.classList.contains(`inline-drawer`)?o:o.querySelector(`:scope > .inline-drawer`)||o.querySelector(`.inline-drawer`);P(e)&&H(e,!0)}return}let o=J(r.el),s=e=>P(e)&&(e.matches(`.inline-drawer, details, .st-ws-sec-block, .st-set-card`)||e.id===`completion_prompt_manager`||!e.matches(`h3, h4, .standoutHeader, .title_restorable`));if(r.id===`__top__`||r.kind===`anchor-top`)for(let e of U.subItems)e.kind!==`anchor-sub`&&e.id!==r.id&&e.el&&e.el!==i&&s(e.el)&&(e.el.contains(o||i)||e.el.classList.add(`st-ws-paged-hidden`));else if(P(o)&&i.contains(o)){if(s(o))oo(i,o);else for(let e of i.querySelectorAll(`.inline-drawer, details, .st-ws-sec-block, #completion_prompt_manager`))P(e)&&!e.contains(o)&&e.classList.add(`st-ws-paged-hidden`);o.classList.contains(`inline-drawer`)&&H(o,!0)}}function G(e){let t=U.els;if(!t?.mobMoreMenu||!t?.mobMoreBtn)return;let n=!!e&&!t.mobMoreWrap?.hidden;t.mobMoreMenu.hidden=!n,t.mobMoreBtn.classList.toggle(`is-open`,n),t.mobMoreBtn.setAttribute(`aria-expanded`,n?`true`:`false`),n?st(t.mobMoreMenu,t.mobMoreBtn,{align:`end`,preferSide:`bottom`,gap:6,margin:8,safeBottom:66,maxHeight:360}):at(t.mobMoreMenu)}function uo(){let e=U.els;if(!e?.mobMoreWrap)return;let t=!!(e.layoutToggle&&!e.layoutToggle.hidden||e.expandToggle&&!e.expandToggle.hidden);e.mobMoreWrap.hidden=!t,t||G(!1)}function es(){let e=U.els?.layoutToggle;if(!e)return;let t=U.subItems.length>1&&U.activeModule!==`worldinfo`&&U.activeModule!==`st-ws-favorites`;e.hidden=!t;let n=io()===`paged`;t&&(e.classList.toggle(`is-active`,n),e.title=n?`切换为平铺滚动`:`切换为分页浏览`,e.innerHTML=n?`<i class="fa-solid fa-bars-staggered"></i><span>平铺</span>`:`<i class="fa-regular fa-clone"></i><span>分页</span>`);let r=U.els?.mobMoreLayout;r&&(r.hidden=!t,t&&(r.classList.toggle(`is-active`,n),r.innerHTML=n?`<i class="fa-solid fa-bars-staggered"></i><span>切换为平铺滚动</span>`:`<i class="fa-regular fa-clone"></i><span>切换为分页浏览</span>`)),U.els?.mobMoreBtn?.classList.toggle(`has-active`,t&&n),uo()}function ts(){let e=U.els?.stage;if(!e||U.activeModule===`worldinfo`)return{drawers:[],details:[]};let t=U.hosted?.node||e,n=q(t,!0);return{drawers:[...t.querySelectorAll(`.inline-drawer`)].filter(e=>!P(e)||e.closest(`.st-ws-paged-hidden`)||!q(e,n)?!1:!!sa(e)?.toggle),details:[...t.querySelectorAll(`details`)].filter(e=>!N(e,`DETAILS`)||e.closest(`.st-ws-paged-hidden`)||!q(e,n)?!1:!!e.querySelector(`:scope > summary`))}}function K(){let e=U.els?.expandToggle;if(!e)return;let t=U.els?.mobMoreExpand;if(U.activeModule===`worldinfo`){e.hidden=!0,t&&(t.hidden=!0),uo();return}let{drawers:n,details:r}=ts(),i=n.length+r.length;if(e.hidden=i===0,t&&(t.hidden=i===0),i===0){uo();return}let a=0;for(let e of n)ca(e)||(a+=1);for(let e of r)e.open||(a+=1);let o=a===0;e.classList.toggle(`is-active`,o),e.title=o?`全部折叠`:`全部展开`,e.innerHTML=o?`<i class="fa-solid fa-angles-up"></i><span>折叠</span>`:`<i class="fa-solid fa-angles-down"></i><span>展开</span>`,t&&(t.classList.toggle(`is-active`,o),t.innerHTML=o?`<i class="fa-solid fa-angles-up"></i><span>全部折叠</span>`:`<i class="fa-solid fa-angles-down"></i><span>全部展开</span>`),uo()}function ns(){let{drawers:e,details:t}=ts();if(e.length+t.length===0)return;let n=e.some(e=>!ca(e))||t.some(e=>!e.open),r=ra(),i=!1;for(let t of e){H(t,n);let e=t.dataset.btuDrawerKey;e&&(n?Object.hasOwn(r,e)&&(delete r[e],i=!0):(r[e]=!0,i=!0))}for(let e of t)e.open=n;i&&ia(),K(),U.hosted?.node?cl():tl()}function rs(e){if(!P(e))return!0;let t=e.tagName.toUpperCase();if([`TEMPLATE`,`SCRIPT`,`STYLE`,`LINK`,`META`,`BR`,`HR`].includes(t)||e.hidden||/_template$/i.test(e.id||``)||e.style.display===`none`)return!0;let n=getComputedStyle(e);return n.display===`none`||n.visibility===`hidden`||e.children.length===0&&e.textContent.trim().length===0}function q(e,t=!0){if(!P(e)||rs(e))return!1;if(!t||e.getClientRects().length>0)return!0;if(getComputedStyle(e).display!==`contents`)return!1;for(let t of e.children)if(P(t)&&q(t,!0))return!0;return!1}function J(e){if(!P(e))return e;let t=e,n=0;for(;P(t)&&n<5&&getComputedStyle(t).display===`contents`;){let e=[...t.children].find(e=>P(e)&&!rs(e)&&e.classList.contains(`inline-drawer`))||[...t.children].find(e=>P(e)&&!rs(e)&&(e.getClientRects().length>0||getComputedStyle(e).display===`contents`));if(!e)break;t=e,n+=1}return t}function is(e){let t=J(e);return P(t)?t.getBoundingClientRect():{top:0,bottom:0,left:0,right:0}}function Y(e,t=36){if(!P(e))return``;let n=e.cloneNode(!0);if(P(n))for(let e of n.querySelectorAll(`.inline-drawer-content, .inline-drawer-icon, button, .menu_button, .right_menu_button, .notes-link, .fa, i, svg, select, input, textarea`))e.remove();let r=String(n.textContent??``).replace(/\s+/g,` `).replace(/[:：]\s*$/,``).trim();return r||(r=String(e.textContent??``).replace(/\s+/g,` `).replace(/[:：]\s*$/,``).trim()),r?r.slice(0,t):``}function as(e,t=36){if(!P(e))return``;let n=[e.querySelector(`b`),e.querySelector(`strong`),e.querySelector(`h3, h4`),e.querySelector(`span:not(.inline-drawer-icon)`),e];for(let e of n){if(!e)continue;let n=Y(e,t);if(n)return n}return``}function os(e,t=`未命名分组`){if(!P(e))return t;let n=e.querySelector(`:scope > .inline-drawer-toggle`);if(n){let e=as(n,36);if(e)return e}let r=[e.querySelector(`:scope > summary`),e.querySelector(`:scope > .st-set-card-head .st-set-card-h`),e.querySelector(`.st-set-card-h`),e.querySelector(`.st-modern-card-title`),e.querySelector(`:scope > .standoutHeader, :scope > .title_restorable`),e.querySelector(`:scope > h3, :scope > h4`)];for(let e of r){if(!e)continue;let t=Y(e,36);if(t)return t}let i=e.querySelector(`.inline-drawer-toggle`);if(i&&i!==n){let e=as(i,36);if(e)return e}let a=[e.querySelector(`summary`),e.querySelector(`.standoutHeader, h3, h4`)];for(let e of a){if(!e)continue;let t=Y(e,36);if(t)return t}return t}function ss(){if(clearTimeout(U.refreshAnchorsTimer),U.refreshAnchorsTimer=0,U.hostedObserver&&(U.hostedObserver.disconnect(),U.hostedObserver=null),U.scrollSpyRaf&&(cancelAnimationFrame(U.scrollSpyRaf),U.scrollSpyRaf=0),U.activeModule===`worldinfo`&&U.onUnmountWorldInfo?.(),U.hosted){let{node:e,origParent:t,origNextSibling:n,iconEl:r,wasPinned:i}=U.hosted;ro(e),i||e.classList.remove(`pinnedOpen`),t&&(n&&n.parentElement===t?t.insertBefore(e,n):t.appendChild(e)),eo(e,!1),da(e,!1),r&&(r.classList.remove(`openIcon`),r.classList.add(`closedIcon`)),U.hosted=null}U.els&&(U.els.stage.innerHTML=``,U.els.stage.classList.remove(`is-worldinfo`,`is-custom`,`is-tt-assistant`),U.els.mobTabs&&delete U.els.mobTabs.dataset.btuTabSig),U.subItems=[],U.activeSubId=null,U.subQuery=``}function cs(e,t=q(e,!0)){return P(e)?[...e.querySelectorAll(`.inline-drawer`)].filter(n=>{if(!q(n,t))return!1;let r=n.parentElement?.closest(`.inline-drawer`);if(r&&e.contains(r))return!1;let i=sa(n);return!!(i?.toggle&&Y(i.toggle))}):[]}function X(e,t,{onlyNew:n=!1}={}){let r=cs(e),i=ra();r.forEach((e,r)=>{if(n&&e.dataset.btuDrawerKey)return;let a=oa(t,e,r);e.dataset.btuDrawerKey=a,H(e,i[a]!==!0)})}function ls(e,{scopeVisible:t=!0,parentLabel:n=``,maxItems:r=24}={}){if(!P(e))return[];let i=[],a=new Set,o=new Set;n&&o.add(n.toLowerCase());let s=(e.classList.contains(`inline-drawer`)?sa(e):null)?.toggle||null,c=e.querySelectorAll(`.inline-drawer, details, .standoutHeader, .title_restorable, .st-set-subhead, h3, h4`);for(let n of c){if(i.length>=r)break;if(!P(n)||n===e||a.has(n)||!q(n,t)||s&&s.contains(n))continue;let c=n.closest(`.inline-drawer`);if(c&&c!==e&&e.contains(c)){if(n!==c)continue;let t=c.parentElement?.closest(`.inline-drawer`);if(t&&t!==e&&e.contains(t))continue}if(n.closest(`button, .menu_button, .right_menu_button, .popup, .st-set-card-head`)||n.classList.contains(`inline-drawer-toggle`))continue;if(!n.classList.contains(`inline-drawer`)){let e=n.closest(`.inline-drawer-toggle`);if(e&&e!==s)continue}let l=n.matches(`h3, h4`)?n.closest(`.standoutHeader, .title_restorable`):null;if(l&&e.contains(l)&&a.has(l)||!n.matches(`.inline-drawer, details, .standoutHeader, .st-set-subhead`)&&n.closest(`.range-block-range`))continue;let u=J(n),d=``;if(n.classList.contains(`inline-drawer`)){let e=sa(n);if(!e?.toggle)continue;d=Y(e.toggle,36)}else if(N(n,`DETAILS`)){let e=n.querySelector(`:scope > summary`);if(!e||!q(e,t))continue;d=Y(e,36)}else d=Y(n,36);if(!d)continue;let f=d.toLowerCase();o.has(f)||(a.add(n),l&&a.add(l),o.add(f),i.push({label:d,el:u}))}return i}function us(e,{id:t,label:n,kind:r=`anchor`,el:i,scopeVisible:a=!0,withSubs:o=!0}){let s=J(i);e.push({primary:{id:t,label:n,kind:r,el:s},subs:o?ls(s,{scopeVisible:a,parentLabel:n}).map((e,n)=>({id:`${t}-sub-${n}`,label:e.label,kind:`anchor-sub`,el:e.el})):[]})}function ds(e,t,n=!0){t.length>1&&n&&t.sort((e,t)=>is(e.primary.el).top-is(t.primary.el).top);let r=e?[e]:[];for(let e of t)r.push(e.primary,...e.subs);return r}function ec(e,t=q(e,!0)){let n=[],r=e.querySelector(`#UI-Theme-Block`),i=e.querySelector(`#UI-Customization`),a=e.querySelector(`#power-user-options-block`),o=e.querySelector(`#user-settings-block-content`),s=[...e.children].filter(e=>P(e)&&e!==o&&q(e,t));if(s.length>0){let t=!!e.querySelector(`#tauritavern_settings_button`);n.push({id:`us-top`,label:t?`TauriTavern 设置与语言`:`语言、账号与搜索`,kind:`anchor-top`,el:s[0]})}let c=[{el:r,id:`us-theme`,label:`UI 主题与外观`},{el:i,id:`us-char`,label:`角色与其他设置`},{el:a,id:`us-chat`,label:`聊天与消息处理`}];for(let e of c)e.el&&q(e.el,t)&&(e.el.classList.add(`st-ws-sec-block`),e.el.dataset.btuSecTitle=e.label,n.push({id:e.id,label:e.label,kind:`anchor`,el:e.el}),ls(e.el,{scopeVisible:t,parentLabel:e.label}).forEach((t,r)=>{n.push({id:`${e.id}-d${r}`,label:t.label,kind:`anchor-sub`,el:t.el})}));return n}function tc(e,t=q(e,!0)){let n=[],r=e.querySelector(`:scope > #tt-assistant`);r&&n.push({id:`af-tt-assistant`,label:`应用助手 (TauriTavern)`,kind:`tt-assistant`,el:r});let i=[{el:e.querySelector(`#ContextSettings`),id:`af-ctx`,label:`上下文模板`},{el:e.querySelector(`#InstructSettingsColumn`),id:`af-inst`,label:`指令模式`},{el:e.querySelector(`#SystemPromptColumn`),id:`af-sys`,label:`系统提示词与停止词`}];i[0].el&&i[0].el.parentElement?.classList.add(`st-ws-stack-cols`);for(let e of i)e.el&&q(e.el,t)&&(e.el.classList.add(`st-ws-sec-block`),e.el.dataset.btuSecTitle=e.label,n.push({id:e.id,label:e.label,kind:`anchor`,el:e.el}),ls(e.el,{scopeVisible:t,parentLabel:e.label}).forEach((t,r)=>{n.push({id:`${e.id}-sub${r}`,label:t.label,kind:`anchor-sub`,el:t.el})}));return n}function nc(e,t=q(e,!0)){let n={id:`__top__`,label:`预设与采样参数`,kind:`anchor-top`,el:e},r=[],i=new Set,a=new Set([`预设与采样参数`]);cs(e,t).forEach((e,n)=>{let o=os(e,`高级参数 ${n+1}`);i.add(e),a.add(o.toLowerCase()),us(r,{id:`ai-sec-${n}`,label:o,el:e,scopeVisible:t})});let o=e.querySelector(`#completion_prompt_manager`);P(o)&&q(o,t)&&(o.classList.add(`st-ws-sec-block`),o.dataset.btuSecTitle=`提示词列表`,i.add(o),a.add(`提示词列表`),us(r,{id:`ai-prompts`,label:`提示词列表`,el:o,scopeVisible:t,withSubs:!1}));let s=e.querySelectorAll(`h4, .standoutHeader`),c=0;for(let e of s){if(!P(e)||!q(e,t)||e.closest(`.inline-drawer, #respective-presets-block, #completion_prompt_manager, #range_block_openai, button, .menu_button, .range-block-range`))continue;let n=Y(e,36);n&&!a.has(n.toLowerCase())&&(i.has(e)||(i.add(e),a.add(n.toLowerCase()),us(r,{id:`ai-blk-${++c}`,label:n,el:e,scopeVisible:t,withSubs:!1})))}return ds(n,r,t)}function rc(e,t=q(e,!0)){let n={id:`__top__`,label:`扩展管理与总览`,kind:`anchor-top`,el:e},r=[e.querySelector(`#extensions_settings`),e.querySelector(`#extensions_settings2`)].filter(Boolean);r[0]?.parentElement&&r[0].parentElement!==e&&r[0].parentElement.classList.add(`st-ws-stack-cols`);let i=[],a=new Set,o=0;for(let e of r)if(q(e,t))for(let n of[...e.children]){if(!q(n,t))continue;let e=[...n.children].filter(e=>q(e,t)&&(e.classList.contains(`inline-drawer`)||!!e.querySelector(`:scope > .inline-drawer`)));if((n.classList.contains(`extension_container`)||n.hasAttribute(`script_id`))&&e.length>1)for(let n of e){let e=J(n),r=os(e,``)||os(n,``);if(!r)continue;let s=r.toLowerCase();a.has(s)||(a.add(s),us(i,{id:`ext-${++o}`,label:r,el:e,scopeVisible:t}))}else{let e=J(n),r=os(e,``)||os(n,``);if(!r)continue;let s=r.toLowerCase();if(a.has(s))continue;a.add(s),us(i,{id:`ext-${++o}`,label:r,el:e,scopeVisible:t})}}let s=[n];for(let e of i)s.push(e.primary,...e.subs);return s}function ic(e,t){let n=e?.parentElement;return!P(n)||n===t||!t.contains(n)||n.matches(`form, .drawer-content, .flexFlowColumn.drawer-content`)?e:n.classList.contains(`inline-drawer`)||n.classList.contains(`st-set-card`)||n.querySelectorAll(`:scope > h3, :scope > h4, :scope > .standoutHeader, :scope > .inline-drawer`).length===1&&n.children.length<=6?n:e}function ac(e,t,n=q(e,!0)){let r={id:`__top__`,label:t,kind:`anchor-top`,el:e},i=[],a=cs(e,n),o=new Set([String(t||``).toLowerCase()]),s=new Set;a.forEach((e,t)=>{let r=os(e,`分组 ${t+1}`);s.add(e),o.add(r.toLowerCase()),us(i,{id:`gen-sec-${t}`,label:r,el:e,scopeVisible:n})});let c=0,l=e.querySelectorAll(`details, .standoutHeader, .title_restorable, h3, h4`);for(let r of l){if(!P(r)||!q(r,n)||r.closest(`.inline-drawer, button, .menu_button, .right_menu_button, .popup, .range-block-range`)||a.some(e=>e.contains(r)))continue;if(r.matches(`h3, h4`)){let e=r.closest(`.standoutHeader, .title_restorable`);if(e&&s.has(e))continue}let l=N(r,`DETAILS`)?Y(r.querySelector(`:scope > summary`),36):Y(r,36);if(!l)continue;let u=l.toLowerCase();if(o.has(u)||u===`api`&&t===`API 连接`)continue;let d=N(r,`DETAILS`)?r:ic(r,e);s.has(d)||(s.add(r),s.add(d),o.add(u),us(i,{id:`gen-blk-${++c}`,label:l,el:d,scopeVisible:n,withSubs:d!==r&&!d.matches(`h3, h4`)}))}return i.length===0?[]:ds(r,i,n)}function oc(e){let t=[...e.querySelectorAll(`.st-set-card`)],n=[];return t.forEach((e,t)=>{let r=os(e,`设置分组 ${t+1}`),i=`set-sec-${t}`;n.push({id:i,label:r,kind:t===0?`anchor-top`:`anchor`,el:e}),ls(e,{scopeVisible:!0,parentLabel:r}).forEach((e,t)=>{n.push({id:`${i}-sub-${t}`,label:e.label,kind:`anchor-sub`,el:e.el})})}),n}function sc(e,t,n,r=!0){return n===`extensions`?rc(t,r):n===`user-settings`?ec(t,r):n===`formatting`?tc(t,r):n===`ai-config`?nc(t,r):n===`generic`?ac(t,W(e).title,r):[]}function cc(e,t){if(!P(e)||!P(t)||ul()&&!U.root?.classList.contains(`is-sub-drawer-open`))return;let n=e.getBoundingClientRect(),r=t.getBoundingClientRect();n.height<=0||r.height<=0||(r.top<n.top?e.scrollTop=Math.max(0,e.scrollTop-(n.top-r.top)-6):r.bottom>n.bottom&&(e.scrollTop+=r.bottom-n.bottom+6))}function lc(e,{scrollSidebar:t=!1,scrollMobTabs:n=!1}={}){if(!e)return;let r=U.activeSubId!==e;U.activeSubId=e;let i=U.els?.subList;if(i){let n=null;for(let t of i.querySelectorAll(`.st-ws-sub-row[data-sub-id]`)){let r=t.dataset.subId===e;t.classList.toggle(`is-active`,r),t.querySelector(`.st-ws-sub-item`)?.classList.toggle(`is-active`,r),r&&(n=t)}t&&r&&n&&cc(i,n)}let a=U.els?.mobTabs;if(a&&!a.hidden){let t=null;for(let n of a.querySelectorAll(`.st-ws-mob-tab`)){let r=n.dataset.subId===e;n.classList.toggle(`is-active`,r),r&&(t=n)}if(n&&t){let e=t.offsetLeft-(a.clientWidth-t.offsetWidth)/2;a.scrollTo({left:Math.max(0,e),behavior:`smooth`})}}}function uc(e,t){if(e&&e.id===`AdvancedFormatting`){if(e.classList.toggle(`st-ws-mode-tt-assistant`,t),e.classList.toggle(`st-ws-mode-formatting`,!t),U.els?.stage?.classList.toggle(`is-tt-assistant`,t),t){if(e.dataset.ttAssistant!==`assistant`){let t=e.querySelector(`#tt-assistant .ttia-return`);P(t)?t.click():e.dataset.ttAssistant=`assistant`}}else if(e.dataset.ttAssistant===`assistant`){let t=e.querySelector(`#tt-assistant .ttia-advanced`);P(t)?t.click():e.dataset.ttAssistant=`advanced`}}}function dc(e){let t=U.subItems.find(t=>t.id===e);if(!t||!U.els?.stage)return;let n=U.hosted?.node;if(t.kind===`tt-assistant`){ao(),uc(n,!0),lc(e,{scrollSidebar:!0,scrollMobTabs:!0});return}n?.id===`AdvancedFormatting`&&n.classList.contains(`st-ws-mode-tt-assistant`)&&(uc(n,!1),X(n,U.activeModule)),lc(e,{scrollSidebar:!0,scrollMobTabs:!0}),U.scrollSpyLockUntil=Date.now()+480;let r=U.els.stage,i=J(t.el);if(P(i)&&(i.classList.remove(`st-ws-sec-collapsed`),i.closest?.(`.st-ws-sec-collapsed`)?.classList.remove(`st-ws-sec-collapsed`)),co(i),P(i)){let e=i.classList.contains(`inline-drawer`)?i:i.querySelector(`:scope > .inline-drawer`)||i.querySelector(`.inline-drawer`);P(e)&&(t.hidden||t.groupHidden)&&H(e,!0)}if(io()===`paged`){if(lo(e),P(i)&&i!==n&&(t.kind===`anchor-sub`||i.matches(`h3, h4, .standoutHeader, .title_restorable`))){let e=r.getBoundingClientRect(),t=is(i);r.scrollTop=Math.max(0,r.scrollTop+(t.top-e.top)-14)}else r.scrollTop=0;K();return}if(t.pinnedTop||!i||i===n){r.scrollTo({top:0,behavior:`smooth`}),K();return}let a=r.getBoundingClientRect(),o=is(i),s=Math.max(0,r.scrollTop+(o.top-a.top)-14);r.scrollTo({top:s,behavior:`smooth`}),i.classList.remove(`st-ws-anchor-flash`),i.offsetWidth,i.classList.add(`st-ws-anchor-flash`),window.setTimeout(()=>i?.classList?.remove(`st-ws-anchor-flash`),900),K()}function el(){if(U.scrollSpyRaf=0,!U.mounted||!U.els?.stage||U.subItems.length<2||U.activeModule===`st-ws-favorites`||io()===`paged`||Date.now()<U.scrollSpyLockUntil||U.hosted?.node?.classList.contains(`st-ws-mode-tt-assistant`))return;let e=U.els.stage,t=U.subItems.filter(e=>e.kind!==`tt-assistant`);if(t.length===0)return;if(e.scrollTop<=20){lc(t[0].id,{scrollSidebar:!0,scrollMobTabs:!0});return}if(e.scrollTop+e.clientHeight>=e.scrollHeight-24){lc(t[t.length-1].id,{scrollSidebar:!0,scrollMobTabs:!0});return}let n=e.getBoundingClientRect().top+96,r=t[0].id,i=-1/0;for(let e of t){if(!e.el?.isConnected||!q(e.el,!0))continue;let t=is(e.el);t.top<=n&&t.top>=i&&(i=t.top,r=e.id)}lc(r,{scrollSidebar:!0,scrollMobTabs:!0})}function tl(){U.scrollSpyRaf||(U.scrollSpyRaf=requestAnimationFrame(el))}function nl(e,t){if(e.length!==t.length)return!1;for(let n=0;n<e.length;n++)if(e[n].id!==t[n].id||e[n].key!==t[n].key||e[n].label!==t[n].label||e[n].kind!==t[n].kind||e[n].hidden!==t[n].hidden||e[n].el!==t[n].el)return!1;return!0}function rl(){if(U.els?.stage&&U.activeModule!==`st-ws-favorites`&&U.activeModule!==`worldinfo`){if(U.activeModule===`st-ui-settings`){let e=U.els.stage.querySelector(`.st-set-page`);P(e)&&A({scope:e,mode:`custom-settings`,items:U.subItems,setDrawerOpen:H})}else U.hosted?.node&&A({scope:U.hosted.node,mode:U.hosted.mode,items:U.subItems,setDrawerOpen:H})}}function il(e){let t=J(e?.el);if(!P(t))return;if(t.classList.remove(`st-ws-sec-collapsed`),N(t,`DETAILS`)){t.open=!0;return}let n=t.classList.contains(`inline-drawer`)?t:t.querySelector(`:scope > .inline-drawer`)||t.querySelector(`.inline-drawer`);if(P(n)&&!t.classList.contains(`st-ws-sec-block`)){let e=n.dataset.btuDrawerKey,t=ra();e&&t[e]===!0||H(n,!0)}}function al({preserveScroll:e=!0}={}){if(U.activeModule===`st-ws-favorites`){$(),ll();return}let t=U.els?.stage,n=t?t.scrollTop:0,r=U.subItems.find(e=>e.id===U.activeSubId)?.el??null;if(U.activeModule===`st-ui-settings`){let i=t?.querySelector(`.st-set-page`)||t;if(E(i),t?.classList.contains(`is-paged-mode`)&&ao(),U.subItems=v(`st-ui-settings`,oc(t)),rl(),r){let e=U.subItems.find(e=>e.el===r);e&&(U.activeSubId=e.id)}if(U.subItems.some(e=>e.id===U.activeSubId)||(U.activeSubId=U.subItems.find(e=>!e.hidden&&!e.groupHidden)?.id??U.subItems[0]?.id??null),$(),lo(U.activeSubId),K(),e&&t){let e=Math.max(0,t.scrollHeight-t.clientHeight);t.scrollTop=Math.max(0,Math.min(n,e))}}else if(U.hosted?.node){let i=U.hosted.node,a=U.hosted.mode;if(t?.classList.contains(`is-paged-mode`)&&ao(),E(i),U.subItems=v(U.activeModule,sc(U.activeModule,i,a,!0)),rl(),r){let e=U.subItems.find(e=>e.el===r);e&&(U.activeSubId=e.id)}if(U.subItems.some(e=>e.id===U.activeSubId)||(U.activeSubId=U.subItems.find(e=>!e.hidden&&!e.groupHidden)?.id??U.subItems[0]?.id??null),$(),lo(U.activeSubId),K(),e&&t){let e=Math.max(0,t.scrollHeight-t.clientHeight);t.scrollTop=Math.max(0,Math.min(n,e))}}}function ol(){let e=U.hosted;if(!e?.node||!e.node.isConnected)return;if(U.activeModule===`st-ws-favorites`){U.activeFavKey&&sd(U.activeFavKey,{preserveHosted:!0,preserveScroll:!0});return}let t=U.els?.stage,n=t?t.scrollTop:0,r=e.node,i=e.mode,a=U.activeSubId,o=U.subItems.find(e=>e.id===a)?.el??null,s=!!t?.classList.contains(`is-paged-mode`);s&&ao(),i===`extensions`&&X(r,U.activeModule,{onlyNew:!0});let c=v(U.activeModule,sc(U.activeModule,r,i,!0)),l=!nl(U.subItems,c);if(U.subItems=c,o){let e=U.subItems.find(e=>e.el===o);e&&(U.activeSubId=e.id)}if(U.subItems.some(e=>e.id===U.activeSubId)||(U.activeSubId=U.subItems.find(e=>!e.hidden&&!e.groupHidden)?.id??U.subItems[0]?.id??null),(l||s)&&rl(),l&&$(),(s||l)&&lo(U.activeSubId),t&&(s||l)){U.scrollSpyLockUntil=Math.max(U.scrollSpyLockUntil,Date.now()+200);let e=Math.max(0,t.scrollHeight-t.clientHeight);t.scrollTop=Math.max(0,Math.min(n,e))}K(),l&&na.delete(U.activeModule)}function sl(e){if(U.hostedObserver&&(U.hostedObserver.disconnect(),U.hostedObserver=null),typeof MutationObserver!=`function`)return;let t=[e.querySelector(`#extensions_settings`),e.querySelector(`#extensions_settings2`)].filter(P);if(t.length===0)return;let n=e=>{if(t.includes(e.target)||P(e.target)&&(e.target.hasAttribute(`script_id`)||e.target.classList.contains(`extension_container`)))return!0;for(let t of[e.addedNodes,e.removedNodes])for(let e of t)if(P(e)&&(e.matches(`.inline-drawer, .inline-drawer-toggle, details, summary, h3, h4, .standoutHeader, [script_id]`)||e.querySelector?.(`.inline-drawer, details, h3, h4, .standoutHeader`)))return!0;return!1},r=new MutationObserver(t=>{U.hosted?.node===e&&U.hosted.mode===`extensions`&&t.some(n)&&cl()});for(let e of t)r.observe(e,{childList:!0,subtree:!0});U.hostedObserver=r}function cl(){clearTimeout(U.refreshAnchorsTimer),U.refreshAnchorsTimer=window.setTimeout(()=>{U.refreshAnchorsTimer=0,ol()},140)}function ll(){let e=U.els?.modalRail;if(!e)return;let t=n();e.innerHTML=no().map(e=>{let n=e.id===m,r=n&&t>0?`<em class="st-ws-mbtn-cnt">${t}</em>`:``;return`
            <button type="button" class="st-ws-mbtn${n?` is-fav-mod`:``}${e.id===U.activeModule?` is-active`:``}" data-ws-mod="${L(e.id)}" title="${L(e.title)}">
                <i class="${L(e.icon)}"></i>
                <span>${L(e.title)}</span>
                ${r}
            </button>`}).join(``)}function Z(e){e&&G(!1),U.root?.classList.toggle(`is-sub-drawer-open`,!!e)}function ul(){return window.innerWidth<=768}function dl(e,t={}){if(!ul()||t.target||t.focusKey||t.favKey||t.openPicker)return!1;let r=O();return e===`st-ws-favorites`?r.mobWsFavAutoOpenSub!==!1&&n()>0&&!U.favPickerOpen:e!==`worldinfo`&&!!r.mobWsSettingsAutoOpenSub&&U.subItems.length>1}function Q(){U.ctxMenuEl&&(U.ctxMenuEl.remove(),U.ctxMenuEl=null)}function eu(e){let t=!!e;U.organizing!==t&&(U.organizing=t,t&&(U.hiddenSecOpen=!0),Q(),$())}function tu(){let e=U.els;if(!e)return;let t=U.activeModule===m,r=t?n()>0:U.subItems.some(e=>!e.pinnedTop);if(!r&&U.organizing&&(U.organizing=!1),e.subCol?.classList.toggle(`is-organizing`,U.organizing),e.favAddBtn&&(e.favAddBtn.hidden=!t,e.favAddBtn.classList.toggle(`is-active`,t&&U.favPickerOpen),e.favAddBtn.title=U.favPickerOpen?`返回收藏项`:`添加更多收藏`,e.favAddBtn.innerHTML=U.favPickerOpen?`<i class="fa-solid fa-check"></i><span>完成</span>`:`<i class="fa-solid fa-plus"></i><span>添加</span>`),e.orgBtn&&(e.orgBtn.hidden=!r,e.orgBtn.classList.toggle(`is-active`,U.organizing),e.orgBtn.title=U.organizing?`完成整理和排序`:`整理和排序目录`,e.orgBtn.innerHTML=U.organizing?`<i class="fa-solid fa-check"></i><span>完成</span>`:`<i class="fa-solid fa-sort"></i><span>整理和排序</span>`),e.orgBar&&(e.orgBar.hidden=!U.organizing),e.orgReset){let n=!t&&k(U.activeModule);e.orgReset.hidden=!n}e.orgHint&&(e.orgHint.textContent=U.subQuery.trim()?`清空搜索后可拖动排序`:t?`按住拖动排序，点击减号移出收藏`:`按住拖动可调整顺序`)}function nu(e,{canDrag:t,isHiddenSection:n=!1}){let r=p(U.activeModule,e.key),i=e.kind===`anchor-sub`,a=e.id===U.activeSubId,o=!!e.pinnedTop,s=i?`sub:${e.parentKey}`:`primary`,c=U.organizing&&t&&!o&&!n,l=!o,u=U.organizing&&!o&&!n&&!e.groupHidden,d=n&&!e.groupHidden;return`
        <div class="st-ws-sub-row${i?` is-sub`:``}${a?` is-active`:``}${o?` is-pinned`:``}${n?` is-hidden-item`:``}${r?` is-favorited`:``}${c?` is-draggable`:``}"
             data-sub-id="${L(e.id)}"
             data-item-key="${L(e.key)}"
             data-drag-scope="${L(s)}"${i&&c?` data-drag-item="1"`:``}>
            <button type="button" class="st-ws-sub-item${i?` is-sub`:``}${a?` is-active`:``}" data-sub-id="${L(e.id)}" title="${L(e.label)}">
                <span class="st-ws-sub-label">${L(e.label)}</span>
            </button>
            <div class="st-ws-sub-acts">
                ${l?`<button type="button" class="st-ws-row-act st-ws-act-star${r?` is-on`:``}" data-act="toggle-fav" data-sub-id="${L(e.id)}" title="${r?`取消收藏`:`收藏此分组`}" aria-label="${r?`取消收藏`:`收藏此分组`}">
                               <i class="${r?`fa-solid`:`fa-regular`} fa-star"></i>
                           </button>`:``}
                ${u?`<button type="button" class="st-ws-row-act st-ws-act-hide" data-act="toggle-hide" data-sub-id="${L(e.id)}" title="隐藏并移至底部" aria-label="隐藏并移至底部">
                               <i class="fa-regular fa-eye-slash"></i>
                           </button>`:``}
                ${d?`<button type="button" class="st-ws-row-act st-ws-act-restore" data-act="toggle-hide" data-sub-id="${L(e.id)}" title="恢复显示" aria-label="恢复显示">
                               <i class="fa-regular fa-eye"></i>
                           </button>`:``}
            </div>
        </div>`}function ru(){let e=U.els;if(!e)return;let t=ct(),n=t.length>0;if(e.subCol.hidden=!1,e.subToggle&&(e.subToggle.hidden=!n),e.head?.classList.toggle(`has-mob-tabs`,n),es(),K(),tu(),e.mobTabsWrap&&e.mobTabs){if(delete e.mobTabs.dataset.btuTabSig,e.mobTabsWrap.hidden=!n,n){e.mobTabs.innerHTML=t.map(e=>`
                <button type="button" class="st-ws-mob-tab${!U.favPickerOpen&&e.key===U.activeFavKey?` is-active`:``}" data-fav-key="${L(e.key)}" role="tab" title="${L(e.label)}">
                    <span>${L(e.label)}</span>
                </button>`).join(``);let n=e.mobTabs.querySelector(`.st-ws-mob-tab.is-active`);if(P(n)){let t=n.offsetLeft-(e.mobTabs.clientWidth-n.offsetWidth)/2;e.mobTabs.scrollLeft=Math.max(0,t)}}else e.mobTabs.innerHTML=``}if(!n){e.subList.innerHTML=`<div class="st-ws-sub-empty">暂无收藏项<br>可在右侧直接勾选添加</div>`;return}let r=U.subQuery.trim().toLowerCase(),i=r?t.filter(e=>{let t=W(e.moduleId).title.toLowerCase();return e.label.toLowerCase().includes(r)||t.includes(r)}):t,a=U.organizing&&!r;e.subList.innerHTML=i.length===0?`<div class="st-ws-sub-empty">没有匹配的收藏</div>`:i.map(e=>{let t=W(e.moduleId).title,n=!U.favPickerOpen&&e.key===U.activeFavKey,r=U.organizing?`<div class="st-ws-sub-acts">
                                 <button type="button" class="st-ws-row-act st-ws-act-unfav" data-act="remove-fav" data-fav-key="${L(e.key)}" title="移出收藏" aria-label="移出收藏">
                                     <i class="fa-solid fa-minus"></i>
                                 </button>
                             </div>`:``;return`
                      <div class="st-ws-sub-row is-fav-row is-favorited${n?` is-active`:``}${a?` is-draggable`:``}"
                           data-fav-key="${L(e.key)}"
                           data-item-key="${L(e.key)}"
                           data-drag-scope="fav"${a?` data-drag-item="1"`:``}>
                          <button type="button" class="st-ws-sub-item is-fav-item${n?` is-active`:``}" data-fav-key="${L(e.key)}" title="${L(e.label)} · ${L(t)}">
                              <span class="st-ws-sub-label">${L(e.label)}</span>
                              <span class="st-ws-sub-mod-tag">${L(t)}</span>
                          </button>
                          ${r}
                      </div>`}).join(``)}function $(){let e=U.els;if(!e)return;if(U.activeModule===`st-ws-favorites`){ru();return}let t=U.subItems.length>1;e.subCol.hidden=!t,e.subToggle&&(e.subToggle.hidden=!t),e.head?.classList.toggle(`has-mob-tabs`,t),es(),K(),tu();let n=U.subItems.filter(e=>!e.hidden&&!e.groupHidden),r=U.subItems.filter(e=>e.hidden||e.groupHidden);if(e.mobTabsWrap&&e.mobTabs){let r=n.length>0?n:U.subItems;if(e.mobTabsWrap.hidden=!t,t){let t=r.map(e=>`${e.id}${e.kind}${e.label}`).join(``);if(e.mobTabs.dataset.btuTabSig===t)for(let t of e.mobTabs.querySelectorAll(`.st-ws-mob-tab`))t.classList.toggle(`is-active`,t.dataset.subId===U.activeSubId);else{let n=e.mobTabs.scrollLeft;e.mobTabs.dataset.btuTabSig=t,e.mobTabs.innerHTML=r.map(e=>`
                <button type="button" class="st-ws-mob-tab${e.kind===`anchor-sub`?` is-sub`:``}${e.id===U.activeSubId?` is-active`:``}" data-sub-id="${L(e.id)}" role="tab" title="${L(e.label)}">
                    <span>${L(e.label)}</span>
                </button>`).join(``);let i=e.mobTabs.querySelector(`.st-ws-mob-tab.is-active`);if(P(i)){let t=i.offsetLeft-(e.mobTabs.clientWidth-i.offsetWidth)/2;e.mobTabs.scrollLeft=n>0?n:Math.max(0,t)}}}else delete e.mobTabs.dataset.btuTabSig,e.mobTabs.innerHTML=``}if(!t){Z(!1);return}let i=U.subQuery.trim().toLowerCase(),a=!i;if(i){let t=U.subItems.filter(e=>e.label.toLowerCase().includes(i));e.subList.innerHTML=t.length===0?`<div class="st-ws-sub-empty">没有匹配项</div>`:t.map(e=>nu(e,{canDrag:!1,isHiddenSection:!!(e.hidden||e.groupHidden)})).join(``);return}let o=[],s=null;for(let e of n)e.pinnedTop?(o.push({type:`pinned`,item:e}),s=null):e.kind===`anchor-sub`&&s?s.subs.push(e):(s={type:`group`,primary:e,subs:[]},o.push(s));let c=o.map(e=>{if(e.type===`pinned`)return nu(e.item,{canDrag:!1,isHiddenSection:!1});let t=U.organizing&&a,n=e.subs.length>0?`<div class="st-ws-sub-children" data-parent-key="${L(e.primary.key)}">
                           ${e.subs.map(e=>nu(e,{canDrag:a,isHiddenSection:!1})).join(``)}
                       </div>`:``;return`
                <div class="st-ws-sub-group${e.subs.length>0?` has-subs`:``}"
                     data-group-key="${L(e.primary.key)}"
                     data-item-key="${L(e.primary.key)}"
                     data-drag-scope="primary"${t?` data-drag-item="1"`:``}>
                    ${nu(e.primary,{canDrag:a,isHiddenSection:!1})}
                    ${n}
                </div>`}).join(``);if(r.length>0){let e=r.filter(e=>!e.groupHidden).length,t=U.hiddenSecOpen||U.organizing;c+=`
            <div class="st-ws-hidden-sec${t?` is-open`:``}">
                <button type="button" class="st-ws-hidden-head" data-act="toggle-hidden-sec" aria-expanded="${t?`true`:`false`}">
                    <i class="fa-solid fa-chevron-right st-ws-hidden-arrow"></i>
                    <span>已隐藏</span>
                    <em class="st-ws-hidden-cnt">${e}</em>
                </button>
                <div class="st-ws-hidden-body"${t?``:` hidden`}>
                    ${r.map(e=>nu(e,{canDrag:!1,isHiddenSection:!0})).join(``)}
                </div>
            </div>`}e.subList.innerHTML=c||`<div class="st-ws-sub-empty">暂无目录项</div>`}function iu(e){let t=U.subItems.find(t=>t.id===e);t&&!t.pinnedTop&&(M({moduleId:U.activeModule,itemKey:t.key,label:t.label,kind:t.kind,parentKey:t.parentKey||``}),ll(),$())}function au(e){let t=U.subItems.find(t=>t.id===e);if(!t||t.pinnedTop||t.groupHidden)return;let n=!t.hidden;de(U.activeModule,t.key,n),n||il(t),al({preserveScroll:!0})}function ou(e){if(e===`fav`)return ct().map(e=>e.key);if(e===`primary`)return U.subItems.filter(e=>!e.pinnedTop&&!e.hidden&&!e.groupHidden&&e.kind!==`anchor-sub`).map(e=>e.key);if(e.startsWith(`sub:`)){let t=e.slice(4);return U.subItems.filter(e=>!e.hidden&&!e.groupHidden&&e.kind===`anchor-sub`&&e.parentKey===t).map(e=>e.key)}return[]}function su(e,t){if(e===`fav`){f(t),ru();return}let n=[],r=new Map,i=[];for(let e of U.subItems)e.pinnedTop||e.hidden||e.groupHidden||(e.kind===`anchor-sub`?(r.has(e.parentKey)||r.set(e.parentKey,[]),r.get(e.parentKey).push(e.key)):i.push(e.key));let a=e===`primary`?t:i;for(let i of a){n.push(i);let a=e===`sub:${i}`?t:r.get(i)||[];for(let e of a)n.push(e)}g(U.activeModule,n),al({preserveScroll:!0})}function cu(e,t,n){let r=ou(e),i=r.indexOf(t),a=i+n;if(i<0||a<0||a>=r.length)return;let o=[...r],[s]=o.splice(i,1);o.splice(a,0,s),su(e,o)}function lu(e,t,n){Q();let r=U.activeModule===m,i=e.dataset.favKey||``,a=e.dataset.subId||``,o=e.dataset.dragScope||``,s=e.dataset.itemKey||``,c=null;if(!r&&(!(c=U.subItems.find(e=>e.id===a))||c.pinnedTop))return;let l=!U.subQuery.trim()&&!(c?.hidden||c?.groupHidden)?ou(o):[],u=l.indexOf(s),d=u>0,f=u>=0&&u<l.length-1,h=[];if(r)h.push({act:`ctx-unfav`,icon:`fa-solid fa-minus`,label:`移出收藏`}),d&&h.push({act:`ctx-up`,icon:`fa-solid fa-arrow-up`,label:`上移`}),f&&h.push({act:`ctx-down`,icon:`fa-solid fa-arrow-down`,label:`下移`}),h.push({act:`ctx-org`,icon:U.organizing?`fa-solid fa-check`:`fa-solid fa-sort`,label:U.organizing?`完成整理`:`整理和排序`});else{let e=p(U.activeModule,c.key);h.push({act:`ctx-fav`,icon:e?`fa-solid fa-star`:`fa-regular fa-star`,label:e?`取消收藏`:`添加到收藏`}),d&&h.push({act:`ctx-up`,icon:`fa-solid fa-arrow-up`,label:`上移`}),f&&h.push({act:`ctx-down`,icon:`fa-solid fa-arrow-down`,label:`下移`}),c.groupHidden||h.push({act:`ctx-hide`,icon:c.hidden?`fa-regular fa-eye`:`fa-regular fa-eye-slash`,label:c.hidden?`恢复显示`:`隐藏并移至底部`}),h.push({act:`ctx-org`,icon:U.organizing?`fa-solid fa-check`:`fa-solid fa-sort`,label:U.organizing?`完成整理`:`整理和排序`})}let g=document.createElement(`div`);g.className=`st-ws-ctx-menu st-shell-root`,g.setAttribute(`role`,`menu`),g.innerHTML=h.map(e=>`
            <button type="button" class="st-ws-ctx-item" data-ctx-act="${e.act}" role="menuitem">
                <i class="${e.icon}"></i>
                <span>${L(e.label)}</span>
            </button>`).join(``),U.root.appendChild(g),U.ctxMenuEl=g;let _=window.innerWidth,v=window.innerHeight,y=g.getBoundingClientRect(),b=Math.max(8,Math.min(t,_-y.width-8)),x=Math.max(8,Math.min(n,v-y.height-8));g.style.left=`${b}px`,g.style.top=`${x}px`,g.addEventListener(`click`,e=>{let t=e.target.closest(`[data-ctx-act]`);if(!t)return;let n=t.dataset.ctxAct;Q(),n===`ctx-fav`?iu(a):n===`ctx-unfav`?cd(i):n===`ctx-hide`?au(a):n===`ctx-up`?cu(o,s,-1):n===`ctx-down`?cu(o,s,1):n===`ctx-org`&&eu(!U.organizing)})}function uu(e){e.addEventListener(`pointerdown`,t=>{if(!U.organizing||U.subQuery.trim()||t.pointerType===`mouse`&&t.button!==0||t.target.closest?.(`.st-ws-row-act, .st-ws-hidden-sec`))return;let n=t.target.closest?.(`.st-ws-sub-row`);if(!n||n.classList.contains(`is-pinned`)||n.classList.contains(`is-hidden-item`))return;let r=n.dataset.dragScope||``;if(!r)return;let i=null,a=null;if(r===`fav`?(i=n,a=e):r===`primary`?(i=n.closest(`.st-ws-sub-group`),a=e):r.startsWith(`sub:`)&&(i=n,a=n.closest(`.st-ws-sub-children`)),!P(i)||!P(a)||!i.dataset.itemKey)return;let o=[...a.children].filter(e=>P(e)&&e.dataset.dragItem===`1`&&e.dataset.dragScope===r);if(o.length<2)return;let s=t.clientX,c=t.clientY,l=t.pointerType!==`mouse`,u=r.startsWith(`sub:`)?a.closest(`.st-ws-sub-group`):null,d=!1,f=!1,p=0,m=0,h=c,g=0,_=0,v=0,y=null,b=null,x=e=>{d&&e.preventDefault()},S=e=>{if(!b)return;let t=e-g+v/2,n=[...a.children].filter(e=>P(e)&&e!==i&&e!==b&&e.dataset.dragItem===`1`&&e.dataset.dragScope===r);if(n.length===0)return;for(let e of n){let n=e.getBoundingClientRect();if(t<n.top+n.height/2){b.nextElementSibling!==e&&a.insertBefore(b,e);return}}let o=n[n.length-1];o.nextElementSibling!==b&&a.insertBefore(b,o.nextElementSibling)},ee=()=>{if(m=0,!d||f)return;let t=e.getBoundingClientRect(),n=0;if(h<t.top+36?n=-Math.ceil((t.top+36-h)/36*9):h>t.bottom-36&&(n=Math.ceil((h-(t.bottom-36))/36*9)),n!==0){let t=e.scrollTop;e.scrollTop+=n,e.scrollTop!==t&&S(h)}m=requestAnimationFrame(ee)},C=t=>{if(d||f)return;d=!0,Q();let n=i.getBoundingClientRect();g=t-n.top,_=n.top,v=n.height,b=document.createElement(`div`),b.className=`st-ws-drag-placeholder${r.startsWith(`sub:`)?` is-sub`:``}`,b.style.height=`${Math.max(30,Math.round(n.height))}px`,y=i.cloneNode(!0),y.classList.add(`st-ws-drag-ghost`),y.style.left=`${Math.round(n.left)}px`,y.style.top=`${Math.round(n.top)}px`,y.style.width=`${Math.round(n.width)}px`,y.style.height=`${Math.round(n.height)}px`,U.root.appendChild(y),a.insertBefore(b,i),i.classList.add(`is-drag-source-hidden`),e.classList.add(`is-drag-sorting`),u?.classList.add(`is-sub-sorting`);try{window.getSelection?.()?.removeAllRanges?.()}catch{}m=requestAnimationFrame(ee)},w=t=>{if(f||(f=!0,clearTimeout(p),m&&(cancelAnimationFrame(m),m=0),window.removeEventListener(`pointermove`,te),window.removeEventListener(`pointerup`,T),window.removeEventListener(`pointercancel`,E),window.removeEventListener(`touchmove`,x,{passive:!1}),!d)||(U.suppressSubClickUntil=Date.now()+260,y?.remove(),y=null,e.classList.remove(`is-drag-sorting`),u?.classList.remove(`is-sub-sorting`),i.classList.remove(`is-drag-source-hidden`),b?.parentElement===a&&(t&&a.insertBefore(i,b),b.remove()),b=null,!t))return;let n=[...a.children].filter(e=>P(e)&&e.dataset.dragItem===`1`&&e.dataset.dragScope===r).map(e=>e.dataset.itemKey).filter(Boolean),s=o.map(e=>e.dataset.itemKey).filter(Boolean);n.length===s.length&&n.some((e,t)=>e!==s[t])&&su(r,n)},te=e=>{if(h=e.clientY,!d){let t=Math.hypot(e.clientX-s,e.clientY-c);if(l){t>10&&w(!1);return}if(t>=5)C(e.clientY);else return}if(y){let t=e.clientY-g-_;y.style.transform=`translate3d(0, ${Math.round(t)}px, 0)`}S(e.clientY)},T=()=>w(!0),E=()=>w(!1);l&&(p=window.setTimeout(()=>C(h),160),window.addEventListener(`touchmove`,x,{passive:!1})),window.addEventListener(`pointermove`,te),window.addEventListener(`pointerup`,T),window.addEventListener(`pointercancel`,E)})}function du(e){let t=W(e),n=document.getElementById(e)?.querySelector(`:scope > .drawer-content`);if(!P(n))return[];let r=globalThis.__TAURITAVERN_PANEL_RUNTIME__,i=n.dataset?.ttRuntimeSlotId,a=!!(n.isConnected&&i&&r&&U.hosted?.drawerId!==e&&!n.classList.contains(`openDrawer`));if(a)try{r.setVisible?.(i,!0),r.reconcile?.()}catch{}try{let r=sc(e,n,t.mode,!1);return v(e,r).filter(e=>!e.pinnedTop)}finally{if(a)try{r.setVisible?.(i,!1),r.reconcile?.()}catch{}}}function ed(){let e=U.getQuickTools?.()||{tt:[],community:[],topbar:[]},t=[];e.tt.length>0&&t.push({title:`TT 快捷工具`,items:e.tt.map(e=>({moduleId:`st-quick-tt`,itemKey:`qt:tt:${e.key}`,label:e.label,subLabel:`TauriTavern 工具`,icon:e.icon||`fa-solid fa-bolt`,kind:`quick-tool`,toolSource:`tt`,rawToolKey:e.key}))}),e.community.length>0&&t.push({title:`插件快捷菜单`,items:e.community.map(e=>({moduleId:`st-quick-community`,itemKey:`qt:community:${e.key}`,label:e.label,subLabel:`扩展快捷菜单`,icon:e.icon||`fa-solid fa-wand-magic-sparkles`,kind:`quick-tool`,toolSource:`community`,rawToolKey:e.key}))}),e.topbar.length>0&&t.push({title:`顶栏插件`,items:e.topbar.map(e=>({moduleId:`st-quick-topbar`,itemKey:`qt:topbar:${e.key}`,label:e.label,subLabel:`顶栏插件`,icon:e.icon||`fa-solid fa-puzzle-piece`,kind:`quick-tool`,toolSource:`topbar`,rawToolKey:e.key}))}),t.push({title:`快捷入口`,items:[{moduleId:`st-ui-settings`,itemKey:`mod:st-ui-settings`,label:`界面设置`,subLabel:`主题、书架与阅读布局`,icon:`fa-solid fa-gear`,kind:`module`},{moduleId:`worldinfo`,itemKey:`mod:worldinfo`,label:`世界书工作室`,subLabel:`管理世界书与条目`,icon:`fa-solid fa-book-atlas`,kind:`module`}]});let n=[{id:`quick`,label:`TT / 插件 / 快捷`,icon:`fa-solid fa-bolt`,groups:t},{id:`st-ui-settings`,label:`界面设置`,icon:`fa-solid fa-gear`,groups:[{title:`界面设置分组`,items:function(){let e=document.createElement(`div`);return ai(e,{}),v(`st-ui-settings`,oc(e)).filter(e=>!e.pinnedTop)}().map(e=>({moduleId:`st-ui-settings`,itemKey:e.key,label:e.label,subLabel:e.kind===`anchor-sub`?`子分组`:`界面设置`,icon:`fa-solid fa-gear`,kind:e.kind,parentKey:e.parentKey||``}))}]}];for(let e of[{id:`extensions-settings-button`,label:`扩展程序`},{id:`user-settings-button`,label:`用户设置`},{id:`ai-config-button`,label:`AI 响应配置`},{id:`sys-settings-button`,label:`API 连接`},{id:`advanced-formatting-button`,label:`AI 回复格式化`}]){let t=du(e.id);if(t.length===0)continue;let r=W(e.id);n.push({id:e.id,label:e.label,icon:r.icon,groups:[{title:`${e.label}分组`,items:t.map(t=>({moduleId:e.id,itemKey:t.key,label:t.label,subLabel:t.kind===`anchor-sub`?`${e.label} · 子分组`:e.label,icon:r.icon,kind:t.kind,parentKey:t.parentKey||``}))}]})}let r=[`backgrounds-button`,`persona-management-button`,`rightNavHolder`,`WI-SP-button`],i=[];for(let e of r){let t=du(e);if(t.length===0)continue;let n=W(e);i.push({title:n.title,items:t.map(t=>({moduleId:e,itemKey:t.key,label:t.label,subLabel:t.kind===`anchor-sub`?`${n.title} · 子项`:n.title,icon:n.icon,kind:t.kind,parentKey:t.parentKey||``}))})}return i.length>0&&n.push({id:`others`,label:`其他设置`,icon:`fa-solid fa-ellipsis`,groups:i}),n}function td(){ss();let e=U.els?.stage;if(!e)return;U.favPickerOpen=!0,U.els.subTitle.textContent=n()>0?`添加收藏项`:`收藏`,e.classList.remove(`is-worldinfo`,`is-custom`,`is-tt-assistant`,`is-paged-mode`);let t=ed();t.some(e=>e.id===U.favPickerTab)||(U.favPickerTab=t[0]?.id||`quick`);let r=U.favPickerQuery.trim().toLowerCase(),i=t.find(e=>e.id===U.favPickerTab)||t[0],a=e=>{let t=r?e.items.filter(e=>e.label.toLowerCase().includes(r)||String(e.subLabel||``).toLowerCase().includes(r)):e.items;return t.length===0?``:`
            <div class="st-ws-fp-group">
                <div class="st-ws-fp-group-title">${L(e.title)}</div>
                <div class="st-ws-fp-grid">
                    ${t.map(e=>{let t=p(e.moduleId,e.itemKey),n=L(JSON.stringify({moduleId:e.moduleId,itemKey:e.itemKey,label:e.label,kind:e.kind,parentKey:e.parentKey||``,icon:e.icon||``,toolSource:e.toolSource||``}));return`
                            <button type="button" class="st-ws-fp-card${t?` is-faved`:``}${e.kind===`anchor-sub`?` is-sub`:``}" data-fp-toggle="${n}">
                                <i class="${L(e.icon)} st-ws-fp-ico" aria-hidden="true"></i>
                                <span class="st-ws-fp-info">
                                    <span class="st-ws-fp-name">${L(e.label)}</span>
                                    <span class="st-ws-fp-sub">${L(e.subLabel||``)}</span>
                                </span>
                                <span class="st-ws-fp-star"><i class="${t?`fa-solid`:`fa-regular`} fa-star"></i></span>
                            </button>`}).join(``)}
                </div>
            </div>`},o=r?t.flatMap(e=>e.groups.map(a)).filter(Boolean).join(``):(i?.groups||[]).map(a).filter(Boolean).join(``);e.innerHTML=`
        <div class="st-ws-fp-wrap">
            <div class="st-ws-fp-head">
                <div class="st-ws-fp-head-text">
                    <h3>选择要收藏的设置项与工具</h3>
                    <p>勾选常用项加入收藏列表，方便快速打开。</p>
                </div>
                <input type="search" class="st-ws-fp-search" placeholder="搜索可收藏的设置、扩展或工具…" value="${L(U.favPickerQuery)}" autocomplete="off" spellcheck="false">
            </div>
            <div class="st-ws-fp-tabs" role="tablist">
                ${t.map(e=>`
                    <button type="button" class="st-ws-fp-tab${!r&&e.id===U.favPickerTab?` is-active`:``}" data-fp-tab="${L(e.id)}" role="tab">
                        <i class="${L(e.icon)}" aria-hidden="true"></i>
                        <span>${L(e.label)}</span>
                    </button>`).join(``)}
            </div>
            <div class="st-ws-fp-body">
                ${o||`<div class="st-ws-sub-empty">没有找到匹配的可收藏项</div>`}
            </div>
        </div>`;let s=e.querySelector(`.st-ws-fp-search`);s&&s.addEventListener(`input`,()=>{U.favPickerQuery=s.value;let e=s.selectionStart??s.value.length;td();let t=U.els?.stage?.querySelector(`.st-ws-fp-search`);if(t){t.focus();try{t.setSelectionRange(e,e)}catch{}}}),ru(),K()}function nd(e){ss();let t=U.els?.stage;if(!t)return;t.classList.remove(`is-worldinfo`,`is-custom`,`is-tt-assistant`,`is-paged-mode`);let n=W(e.moduleId),r=e.icon||n.icon||`fa-solid fa-bolt`,i=e.itemKey.replace(/^qt:(tt|community|topbar):/,``),a=e.kind===`module`&&e.moduleId===`worldinfo`;t.innerHTML=`
        <div class="st-ws-fav-tool-card">
            <div class="st-ws-fav-tool-ico"><i class="${L(r)}"></i></div>
            <h3>${L(e.label)}</h3>
            <p>${a?`点击下方按钮直接打开世界书工作室`:`来自 ${L(n.title)}，点击立即打开对应面板或执行操作`}</p>
            <div class="st-ws-fav-empty-acts">
                ${a?`<button type="button" class="st-btn st-btn-primary" data-fav-jump="worldinfo">
                               <i class="fa-solid fa-book-atlas"></i><span>打开世界书</span>
                           </button>`:`<button type="button" class="st-btn st-btn-primary" data-act="fav-run-tool" data-tool-src="${L(e.toolSource||``)}" data-tool-key="${L(i)}" data-tool-label="${L(e.label)}">
                               <i class="fa-solid fa-arrow-up-right-from-square"></i><span>立即打开</span>
                           </button>`}
                <button type="button" class="st-btn st-btn-ghost" data-act="remove-fav" data-fav-key="${L(e.key)}">
                    <i class="fa-solid fa-minus"></i><span>移出收藏</span>
                </button>
            </div>
        </div>`,K()}function rd(e){let t=U.els?.stage;if(!t)return null;let n=W(e.moduleId),r=t.querySelector(`:scope > .st-ws-fav-banner`);return r||(r=document.createElement(`div`),r.className=`st-ws-fav-banner`,t.prepend(r)),r.innerHTML=`
        <span class="st-ws-fav-origin">
            <i class="${L(n.icon)}" aria-hidden="true"></i>
            <span>来自 ${L(n.title)}</span>
        </span>
        <button type="button" class="st-btn st-btn-ghost st-ws-fav-goto" data-act="fav-goto-mod" data-mod-id="${L(e.moduleId)}" data-item-key="${L(e.itemKey)}">
            <span>查看完整页面</span>
            <i class="fa-solid fa-arrow-right"></i>
        </button>`,r}function id(e){let t=U.els?.stage;if(!t)return;let n=W(e.moduleId),r=t.querySelector(`:scope > .st-ws-fav-missing`);r||(r=document.createElement(`div`),r.className=`st-ws-fav-missing`,t.appendChild(r)),r.innerHTML=`
        <p>暂未找到「${L(e.label)}」，对应功能可能未开启。</p>
        <div class="st-ws-fav-empty-acts">
            <button type="button" class="st-btn st-btn-ghost" data-act="fav-goto-mod" data-mod-id="${L(e.moduleId)}" data-item-key="${L(e.itemKey)}">
                <i class="${L(n.icon)}"></i><span>前往${L(n.title)}</span>
            </button>
            <button type="button" class="st-btn st-btn-ghost" data-act="remove-fav" data-fav-key="${L(e.key)}">
                <i class="fa-solid fa-minus"></i><span>移出收藏</span>
            </button>
        </div>`}function ad(e){let t=W(e).mode,n=document.getElementById(e),r=n?.querySelector(`:scope > .drawer-content`),i=n?.querySelector(`:scope > .drawer-toggle .drawer-icon`);if(!r)return null;let a=r.classList.contains(`pinnedOpen`);return U.hosted={drawerId:e,node:r,origParent:r.parentElement,origNextSibling:r.nextSibling,iconEl:i,wasPinned:a,mode:t},U.els.stage.appendChild(r),r.classList.add(`pinnedOpen`,`st-ws-hosted`),eo(r,!0),da(r,!0),t===`extensions`?(r.classList.add(`st-ws-mode-ext`),X(r,e),sl(r)):t===`user-settings`?(r.classList.add(`st-ws-mode-user-settings`),X(r,e)):t===`formatting`?(r.classList.add(`st-ws-mode-formatting`),r.dataset.ttAssistant===`assistant`&&uc(r,!1),X(r,e)):t===`ai-config`?(r.classList.add(`st-ws-mode-ai-config`),X(r,e)):(r.classList.add(`st-ws-mode-flat`),X(r,e)),r}function od(e,t,n,r,{preserveScroll:i=!1}={}){let a=U.els?.stage;if(!a||!e||!n)return;let o=a.scrollTop;ao(),a.classList.add(`is-paged-mode`);let s=J(n.el);co(s);let c=e=>P(e)&&(e.matches(`.inline-drawer, details, .st-ws-sec-block, .st-set-card`)||e.id===`completion_prompt_manager`||!e.matches(`h3, h4, .standoutHeader, .title_restorable`)),l=s,u=!1;if(n.kind===`anchor-sub`&&!c(s)){let e=r.indexOf(n);for(let t=e-1;t>=0;t--)if(r[t].kind!==`anchor-sub`){l=J(r[t].el),u=!0;break}}if(P(l)&&l!==e&&e.contains(l)){if(c(l))oo(e,l);else for(let t of e.querySelectorAll(`.inline-drawer, details, .st-ws-sec-block, #completion_prompt_manager`))P(t)&&!t.contains(l)&&t.classList.add(`st-ws-paged-hidden`);let t=l.classList.contains(`inline-drawer`)?l:l.querySelector(`:scope > .inline-drawer`)||l.querySelector(`.inline-drawer`);P(t)&&!l.classList.contains(`st-ws-sec-block`)&&H(t,!0)}if(i){let e=Math.max(0,a.scrollHeight-a.clientHeight);a.scrollTop=Math.max(0,Math.min(o,e))}else if(u&&P(s)&&s!==e){let e=a.getBoundingClientRect(),t=is(s);a.scrollTop=Math.max(0,a.scrollTop+(t.top-e.top)-18)}else a.scrollTop=0}function sd(e,{preserveHosted:t=!1,preserveScroll:n=!1}={}){let r=ct();if(r.length===0){U.activeFavKey=null,td();return}U.favPickerOpen=!1;let i=r.find(t=>t.key===e)||r[0];if(U.activeFavKey=i.key,U.els.subTitle.textContent=i.label,tu(),U.els.subList)for(let e of U.els.subList.querySelectorAll(`.st-ws-sub-row[data-fav-key]`)){let t=e.dataset.favKey===i.key;e.classList.toggle(`is-active`,t),e.querySelector(`.st-ws-sub-item`)?.classList.toggle(`is-active`,t)}if(U.els.mobTabs)for(let e of U.els.mobTabs.querySelectorAll(`.st-ws-mob-tab[data-fav-key]`))e.classList.toggle(`is-active`,e.dataset.favKey===i.key);let a=U.els.stage;if(U.els?.stage?.querySelector(`:scope > .st-ws-fav-missing`)?.remove(),i.kind===`quick-tool`||i.kind===`module`&&i.moduleId===`worldinfo`){nd(i);return}if(i.moduleId===`st-ui-settings`){ss(),a.classList.add(`is-custom`),rd(i);let e=document.createElement(`div`);e.className=`st-ws-fav-custom-host`,a.appendChild(e);let t=i.kind===`module`,n=({preserveScroll:n=!1}={})=>{if(t){n||(a.scrollTop=0);return}let r=v(`st-ui-settings`,oc(e)),o=r.find(e=>e.key===i.itemKey)||r.find(e=>e.label.toLowerCase()===i.label.toLowerCase());if(!o){e.classList.add(`st-ws-paged-hidden`),id(i);return}j(i.moduleId,i.itemKey,o.label);let s=o.el?.closest?.(`.st-set-card`)||o.el;for(let t of e.querySelectorAll(`.st-set-card`))t.classList.toggle(`st-ws-paged-hidden`,t!==s);if(!n){if(o.kind===`anchor-sub`&&P(o.el)){let e=a.getBoundingClientRect(),t=is(o.el);a.scrollTop=Math.max(0,a.scrollTop+(t.top-e.top)-18)}else a.scrollTop=0}};ai(e,{onSkinChange:()=>U.onSkinChange?.(),onRerender:n,onClearLocalCache:aa,onOpenModule:e=>sf(e,{forceOpen:!0})}),n(),K();return}if(a.classList.remove(`is-custom`,`is-worldinfo`,`is-tt-assistant`),t&&U.hosted?.drawerId===i.moduleId&&U.hosted.node?.isConnected)rd(i),ao(),U.hosted.mode===`extensions`&&X(U.hosted.node,i.moduleId,{onlyNew:!0});else{if(ss(),rd(i),!ad(i.moduleId)){id(i),K();return}i.moduleId===`WI-SP-button`&&te()}let o=U.hosted.node,s=U.hosted.mode,c=v(i.moduleId,sc(i.moduleId,o,s,!0)),l=c.find(e=>e.key===i.itemKey)||c.find(e=>e.label.toLowerCase()===i.label.toLowerCase());l?(j(i.moduleId,i.itemKey,l.label),od(o,s,l,c,{preserveScroll:n}),K()):(o.classList.add(`st-ws-paged-hidden`),id(i),K())}function cd(e){if(!e)return;let t=ct().findIndex(t=>t.key===e);oe(e),ll();let n=ct();n.length===0?(U.activeFavKey=null,U.organizing=!1,td()):U.favPickerOpen?td():U.activeFavKey===e?(U.activeFavKey=(n[Math.min(t,n.length-1)]||n[0]).key,ru(),sd(U.activeFavKey)):ru()}function ld(e={}){Z(!1),U.els.head.hidden=!1,U.favPickerQuery=``;let t=ct();if(t.length===0||e.openPicker){U.activeFavKey=t[0]?.key??null,td();return}U.favPickerOpen=!1;let n=(e.favKey&&t.some(t=>t.key===e.favKey)?e.favKey:null)||(U.activeFavKey&&t.some(e=>e.key===U.activeFavKey)?U.activeFavKey:null)||t[0].key;U.activeFavKey=n,ru(),sd(n)}function ud(e,t){for(let n=t.length-1;n>=0;n--){let r=t[n];if(r.el&&(r.el===e||r.el.contains(e)))return r.kind===`anchor-sub`?{outline:t.slice(0,n).reverse().find(e=>e.kind!==`anchor-sub`)?.label||r.label,subOutline:r.label}:{outline:r.label,subOutline:``}}for(let n=t.length-1;n>=0;n--){let r=t[n];if(r.el&&r.kind!==`anchor-top`&&r.el.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_FOLLOWING)return r.kind===`anchor-sub`?{outline:t.slice(0,n).reverse().find(e=>e.kind!==`anchor-sub`)?.label||r.label,subOutline:r.label}:{outline:r.label,subOutline:``}}return{outline:t[0]?.label||``,subOutline:``}}function dd(){let e=W(`st-ui-settings`),t=document.createElement(`div`);ai(t,{});let n=[{moduleId:`st-ui-settings`,moduleTitle:e.title,moduleIcon:e.icon,outlineTitle:e.title,subOutlineTitle:``,title:e.title,desc:li[`st-ui-settings`]||``,level:`module`,targetId:``,targetText:e.title,outlineText:``}];for(let r of t.querySelectorAll(`.st-set-card`)){let t=os(r,``);t&&n.push({moduleId:`st-ui-settings`,moduleTitle:e.title,moduleIcon:e.icon,outlineTitle:t,subOutlineTitle:``,title:t,desc:Y(r.querySelector(`.st-set-card-desc`),80),level:`outline`,targetId:``,targetText:t,outlineText:t});let i=``;for(let a of r.querySelectorAll(`.st-set-subhead, .st-set-row`)){if(a.classList.contains(`st-set-subhead`)){(i=Y(a,40))&&n.push({moduleId:`st-ui-settings`,moduleTitle:e.title,moduleIcon:e.icon,outlineTitle:t,subOutlineTitle:i,title:i,desc:`${e.title} · ${t}`,level:`sub-outline`,targetId:``,targetText:i,outlineText:i});continue}let r=Y(a.querySelector(`.st-set-row-t`),48),o=Y(a.querySelector(`.st-set-row-s`),90);r&&n.push({moduleId:`st-ui-settings`,moduleTitle:e.title,moduleIcon:e.icon,outlineTitle:t,subOutlineTitle:i,title:r,desc:o,level:`setting`,targetId:``,targetText:r,outlineText:i||t})}}return n}function ef(e){let t=W(e),n=[{moduleId:e,moduleTitle:t.title,moduleIcon:t.icon,outlineTitle:t.title,subOutlineTitle:``,title:t.title,desc:li[e]||``,level:`module`,targetId:``,targetText:t.title,outlineText:``}],r=document.getElementById(e)?.querySelector(`:scope > .drawer-content`);if(!P(r))return n;let i=globalThis.__TAURITAVERN_PANEL_RUNTIME__,a=r.dataset?.ttRuntimeSlotId,o=!!(r.isConnected&&a&&i&&U.hosted?.drawerId!==e&&!r.classList.contains(`openDrawer`));if(o)try{i.setVisible?.(a,!0),i.reconcile?.()}catch{}try{let i=sc(e,r,t.mode,!1),a=new Set,o=e=>{let t=`${e.level}::${e.title.toLowerCase()}::${e.outlineTitle.toLowerCase()}`;a.has(t)||(a.add(t),n.push(e))};for(let n of i){if(!n.label||n.id===`__top__`)continue;let r=ud(n.el,i),a=n.kind===`anchor-sub`;o({moduleId:e,moduleTitle:t.title,moduleIcon:t.icon,outlineTitle:a?r.outline||t.title:n.label,subOutlineTitle:a?n.label:``,title:n.label,desc:a?`${t.title} · ${r.outline}`:t.title,level:a?`sub-outline`:`outline`,targetId:n.el?.id||``,targetText:n.label,outlineText:n.label})}let s=r.querySelectorAll(`label.checkbox_label, label[for], .range-block-title, .inline-drawer-toggle, h3, h4, summary, select[id], .menu_button[id], button[id], input[placeholder]`);for(let n of s){if(!P(n)||rs(n)||n.closest(`.popup, dialog`))continue;let a=``,s=n.id||``;if(N(n,`SELECT`)){let e=n.getAttribute(`aria-labelledby`),t=e?document.getElementById(e):null;a=t?Y(t,48):n.getAttribute(`title`)||``}else N(n,`INPUT`)?a=n.getAttribute(`placeholder`)||n.getAttribute(`aria-label`)||n.getAttribute(`title`)||``:(a=Y(n,48),!s&&N(n,`LABEL`)&&n.htmlFor&&(s=n.htmlFor));if(!(a=String(a||``).trim())||a.length<2||/^[\d\s.%+\-/*]+$/.test(a))continue;let c=ud(n,i),l=N(n,`LABEL`)&&n.htmlFor?r.querySelector(`[data-for="${CSS.escape(n.htmlFor)}"]`):null,u=l?Y(l,90):``;o({moduleId:e,moduleTitle:t.title,moduleIcon:t.icon,outlineTitle:c.outline||t.title,subOutlineTitle:c.subOutline||``,title:a,desc:u,level:`setting`,targetId:s,targetText:a,outlineText:c.subOutline||c.outline||``})}}finally{if(o)try{i.setVisible?.(a,!1),i.reconcile?.()}catch{}}return n}function tf(){let e=[],t=no();for(let n of t){if(n.id===`st-ws-favorites`)continue;if(na.has(n.id)){e.push(...na.get(n.id));continue}let t;n.id===`worldinfo`?(t=[{moduleId:`worldinfo`,moduleTitle:n.title,moduleIcon:n.icon,outlineTitle:n.title,subOutlineTitle:``,title:n.title,desc:li.worldinfo,level:`module`,targetId:``,targetText:n.title,outlineText:``}],document.getElementById(`WI-SP-button`)&&t.push(...ef(`WI-SP-button`))):t=n.id===`st-ui-settings`?dd():ef(n.id),na.set(n.id,t),e.push(...t)}return e}function nf(e,t=12){let n=String(e??``).trim().toLowerCase();if(!n)return[];let r=n.split(/\s+/).filter(Boolean);if(r.length===0)return[];let i=tf(),a=[],o=new Set;for(let e of i){let t=e.title.toLowerCase(),i=`${e.outlineTitle} ${e.subOutlineTitle}`.toLowerCase(),s=e.moduleTitle.toLowerCase(),c=`${t} ${i} ${s} ${(e.desc||``).toLowerCase()}`;if(!r.every(e=>c.includes(e)))continue;let l=`${e.moduleId}::${t}::${e.outlineTitle.toLowerCase()}`;if(o.has(l))continue;o.add(l);let u=0;t===n?u+=160:t.startsWith(n)?u+=110:t.includes(n)?u+=80:r.every(e=>t.includes(e))?u+=55:i.includes(n)||s.includes(n)?u+=35:u+=15,e.level===`module`?u+=28:e.level===`outline`?u+=20:e.level===`sub-outline`&&(u+=14),a.push({item:e,score:u})}return a.sort((e,t)=>t.score-e.score||e.item.title.length-t.item.title.length),a.slice(0,t).map(e=>e.item)}function rf(e,t){if(!t||!e)return null;if(t.targetId){let n=document.getElementById(t.targetId);if(n&&e.contains(n))return n}let n=String(t.targetText||``).trim().toLowerCase();if(!n)return null;let r=e.querySelectorAll(`.st-set-row, .st-set-card-h, .st-set-subhead, .inline-drawer-toggle, .standoutHeader, .title_restorable, h3, h4, summary, label.checkbox_label, label[for], .range-block-title, .menu_button, button, select[aria-labelledby]`),i=null;for(let e of r){if(!P(e)||rs(e))continue;let t=(e.classList.contains(`st-set-row`)?Y(e.querySelector(`.st-set-row-t`),60):Y(e,60)).toLowerCase();if(t){if(t===n)return e;!i&&t.includes(n)&&(i=e)}}return i}function af(e){if(!U.mounted||!U.els?.stage||!e)return!1;let t=U.els.stage,n=U.hosted?.node;if(n?.id===`AdvancedFormatting`&&n.classList.contains(`st-ws-mode-tt-assistant`)&&(String(e.outlineText||e.targetText).includes(`应用助手`)||(uc(n,!1),X(n,U.activeModule),ol())),e.level===`outline`||e.level===`sub-outline`){let t=String(e.targetText||e.outlineText||``).toLowerCase(),n=U.subItems.find(e=>e.label.toLowerCase()===t)||U.subItems.find(e=>e.label.toLowerCase().includes(t));if(n)return dc(n.id),!0}let r=rf(t,e);if(!r&&e.outlineText){let t=U.subItems.find(t=>t.label.toLowerCase()===e.outlineText.toLowerCase());if(t)return dc(t.id),!0}if(!r)return!1;co(r);let i=J(r.closest(`.st-set-row, .range-block, .inline-drawer-toggle, .title_restorable, .standoutHeader`)||r),a=U.subItems.find(e=>e.el&&(e.el===i||e.el.contains(i)))||U.subItems.find(t=>e.outlineText&&t.label.toLowerCase()===e.outlineText.toLowerCase())||U.subItems[0];io()===`paged`&&a&&lo(a.id),a&&lc(a.id,{scrollSidebar:!0,scrollMobTabs:!0}),K(),U.scrollSpyLockUntil=Date.now()+650;let o=t.getBoundingClientRect(),s=is(i),c=Math.max(0,t.scrollTop+(s.top-o.top)-24);return t.scrollTo({top:c,behavior:`smooth`}),i.classList.remove(`st-ws-anchor-flash`),i.offsetWidth,i.classList.add(`st-ws-anchor-flash`),window.setTimeout(()=>i?.classList?.remove(`st-ws-anchor-flash`),1100),!0}function of(){if(document.body.classList.contains(`st-shelf-open`))return``;let e=ce();if(!e)return``;let t=Number(e.characterId),n=Number.isInteger(t)&&t>=0?e.characters?.[t]:null,r=String(n?.data?.extensions?.world??``).trim();if(r)return r;let i=String(e.chatMetadata?.world_info??``).trim();if(i)return i;let a=n?.avatar?String(n.avatar).replace(/\.[^.]+$/,``):``,o=e.worldInfo?.charLore;if(a&&Array.isArray(o)){let e=o.find(e=>e?.name===a),t=Array.isArray(e?.extraBooks)?String(e.extraBooks[0]??``).trim():``;if(t)return t}return``}function sf(e,t={}){if(!U.mounted||e!==`st-ws-favorites`&&e!==`worldinfo`&&e!==`st-ui-settings`&&!u.has(e))return;if(U.activeModule===e&&!t.forceOpen&&!t.bookName&&!t.target&&!t.favKey&&!t.focusKey){uf();return}if(Q(),U.organizing=!1,U.hiddenSecOpen=!1,U.favPickerOpen=!1,e===`WI-SP-button`){if(ss(),document.body.classList.add(`st-ws-open`),a(),ua(),U.root.classList.add(`is-open`),U.root.setAttribute(`aria-hidden`,`false`),cf(t),t.focusKey){let e=U.subItems.find(e=>e.key===t.focusKey);e&&dc(e.id)}else t.target&&window.setTimeout(()=>af(t.target),40);return}ss(),U.activeModule=e;let n=W(e);if(U.els.modTitle.textContent=n.title,U.els.subTitle.textContent=n.title,U.els.subSearch.value=``,U.subQuery=``,G(!1),document.body.classList.add(`st-ws-open`),a(),ua(),U.root.classList.add(`is-open`),U.root.setAttribute(`aria-hidden`,`false`),e===`st-ws-favorites`)ld(t),Z(dl(m,t));else if(e===`worldinfo`){U.els.subCol.hidden=!0,U.els.subToggle&&(U.els.subToggle.hidden=!0),U.els.mobTabsWrap&&(U.els.mobTabsWrap.hidden=!0),U.els.layoutToggle&&(U.els.layoutToggle.hidden=!0),U.els.head.classList.remove(`has-mob-tabs`),Z(!1),U.els.head.hidden=!0,U.els.stage.classList.add(`is-worldinfo`);let e=t.bookName||of();U.onMountWorldInfo?.(U.els.stage,{bookName:e,onOpenLegacy:()=>cf(),onClose:()=>uf()})}else if(e===`st-ui-settings`){Z(!1),U.els.head.hidden=!1,U.els.stage.classList.add(`is-custom`);let e=({preserveScroll:e=!1}={})=>{e&&(U.scrollSpyLockUntil=Math.max(U.scrollSpyLockUntil,Date.now()+200));let t=U.activeSubId;U.subItems=v(`st-ui-settings`,oc(U.els.stage)),rl(),U.activeSubId=U.subItems.some(e=>e.id===t)?t:U.subItems.find(e=>!e.hidden&&!e.groupHidden)?.id??U.subItems[0]?.id??null,$(),lo(U.activeSubId)};ai(U.els.stage,{onSkinChange:()=>U.onSkinChange?.(),onRerender:e,onClearLocalCache:aa,onOpenModule:e=>sf(e,{forceOpen:!0})}),e(),U.els.stage.scrollTop=0,Z(dl(`st-ui-settings`,t))}else Z(!1),U.els.head.hidden=!1,lf(e,n.mode),Z(dl(e,t));if(ll(),K(),t.focusKey&&e!==`worldinfo`&&e!==`st-ws-favorites`){let e=U.subItems.find(e=>e.key===t.focusKey);e&&window.setTimeout(()=>dc(e.id),20)}else t.target&&e!==`worldinfo`&&e!==`st-ws-favorites`&&window.setTimeout(()=>af(t.target),30);U.onStateChange?.(U.activeModule)}function cf(e={}){ss(),U.activeModule=`WI-SP-button`,U.els.head.hidden=!1,U.els.modTitle.textContent=`世界书 · 全局设置`,U.els.subTitle.textContent=`世界书 · 全局设置`,lf(`WI-SP-button`,`generic`),Z(dl(`WI-SP-button`,e)),te(),ll(),U.onStateChange?.(`worldinfo`)}function lf(e,t){let n=document.getElementById(e),r=n?.querySelector(`:scope > .drawer-content`),i=n?.querySelector(`:scope > .drawer-toggle .drawer-icon`);if(!r)return;let a=r.classList.contains(`pinnedOpen`);U.hosted={drawerId:e,node:r,origParent:r.parentElement,origNextSibling:r.nextSibling,iconEl:i,wasPinned:a,mode:t},U.els.stage.appendChild(r),r.classList.add(`pinnedOpen`,`st-ws-hosted`),eo(r,!0),da(r,!0),i&&(i.classList.remove(`closedIcon`),i.classList.add(`openIcon`));let o=[];t===`extensions`?(r.classList.add(`st-ws-mode-ext`),X(r,U.activeModule),o=rc(r),sl(r)):t===`user-settings`?(r.classList.add(`st-ws-mode-user-settings`),X(r,U.activeModule),o=ec(r)):t===`formatting`?(r.querySelector(`:scope > #tt-assistant`)?uc(r,!0):(r.classList.add(`st-ws-mode-formatting`),X(r,U.activeModule)),o=tc(r)):t===`ai-config`?(r.classList.add(`st-ws-mode-ai-config`),X(r,U.activeModule),o=nc(r)):t===`generic`?(r.classList.add(`st-ws-mode-flat`),X(r,U.activeModule),o=ac(r,W(U.activeModule).title)):(r.classList.add(`st-ws-mode-flat`),o=[]),U.subItems=v(U.activeModule,o),rl(),U.activeSubId=U.subItems.find(e=>!e.hidden&&!e.groupHidden)?.id??U.subItems[0]?.id??null,$(),lo(U.activeSubId),K(),U.els.stage.scrollTop=0,na.delete(U.activeModule),r.id===`right-nav-panel`&&r.querySelector(`#rm_print_characters_block`)?.dispatchEvent(new Event(`scroll`))}function uf(){U.mounted&&U.activeModule&&(Q(),U.organizing=!1,Z(!1),nr(),G(!1),ss(),U.activeModule=null,document.body.classList.remove(`st-ws-open`),a(),U.root.classList.remove(`is-open`),U.root.setAttribute(`aria-hidden`,`true`),U.onStateChange?.(null))}function df(){return U.activeModule}function ep(){return!!U.activeModule}function tp(){return!U.mounted||!U.activeModule?!1:U.ctxMenuEl?(Q(),!0):rr()?!0:U.els?.mobMoreMenu&&!U.els.mobMoreMenu.hidden?(G(!1),!0):U.root?.classList.contains(`is-sub-drawer-open`)?U.organizing?(eu(!1),!0):(Z(!1),!0):(U.activeModule===`worldinfo`&&e()||uf(),!0)}function np(e,t){let n=e=>{let t=Math.max(176,Math.min(380,Math.round(e)));return U.root&&U.root.style.setProperty(`--st-ws-sub-w`,`${t}px`),t};n(O().wsSubWidth),e.addEventListener(`pointerdown`,r=>{r.preventDefault(),e.classList.add(`is-dragging`),e.setPointerCapture?.(r.pointerId);let i=t.getBoundingClientRect().left,a=O().wsSubWidth,o=e=>{a=n(e.clientX-i)},s=()=>{e.classList.remove(`is-dragging`),window.removeEventListener(`pointermove`,o),window.removeEventListener(`pointerup`,s),F(`wsSubWidth`,a)};window.addEventListener(`pointermove`,o),window.addEventListener(`pointerup`,s)})}function rp({onStateChange:e,onMountWorldInfo:t,onUnmountWorldInfo:r,onSkinChange:a,getQuickTools:o,triggerQuickTool:c}={}){if(U.mounted||document.getElementById(oi))return;U.mounted=!0,!nt()||di||ea||(ea=i(()=>import(`/scripts/drawers.js`).then(e=>{di=e}),[],import.meta.url).catch(()=>{})),ua(),window.addEventListener(`tt-window-changed`,ua),window.addEventListener(`resize`,ua,{passive:!0}),U.onStateChange=e??null,U.onMountWorldInfo=t??null,U.onUnmountWorldInfo=r??null,U.onSkinChange=a??null,U.getQuickTools=o??null,U.triggerQuickTool=c??null;let l=document.createElement(`div`);l.id=oi,l.className=`st-shell-root`,l.setAttribute(`aria-hidden`,`true`),l.innerHTML=`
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
        </div>`,document.body.appendChild(l),U.root=l,U.els={modalRail:l.querySelector(`.st-ws-mrail`),subCol:l.querySelector(`.st-ws-sub`),subVeil:l.querySelector(`.st-ws-sub-veil`),subToggle:l.querySelector(`.st-ws-sub-toggle`),modTitle:l.querySelector(`.st-ws-mod-title`),favAddBtn:l.querySelector(`.st-ws-fav-add-btn`),orgBtn:l.querySelector(`.st-ws-org-btn:not(.st-ws-fav-add-btn)`),orgBar:l.querySelector(`.st-ws-org-bar`),orgHint:l.querySelector(`.st-ws-org-hint`),orgReset:l.querySelector(`.st-ws-org-reset`),subSearch:l.querySelector(`.st-ws-sub-search`),subList:l.querySelector(`.st-ws-sub-list`),head:l.querySelector(`.st-ws-head`),subTitle:l.querySelector(`.st-ws-sub-title`),mobTabsWrap:l.querySelector(`.st-ws-mob-tabs-wrap`),mobTabs:l.querySelector(`.st-ws-mob-tabs`),layoutToggle:l.querySelector(`.st-ws-layout-btn`),expandToggle:l.querySelector(`.st-ws-expand-btn`),mobMoreWrap:l.querySelector(`.st-ws-mob-more-wrap`),mobMoreBtn:l.querySelector(`.st-ws-mob-more-btn`),mobMoreMenu:l.querySelector(`.st-ws-mob-more-menu`),mobMoreLayout:l.querySelector(`.st-ws-mob-layout-item`),mobMoreExpand:l.querySelector(`.st-ws-mob-expand-item`),closeBtn:l.querySelector(`.st-ws-close-btn`),stage:l.querySelector(`.st-ws-stage`)},np(l.querySelector(`.st-ws-sub-resizer`),U.els.subCol),l.querySelector(`.st-ws-backdrop`).addEventListener(`click`,()=>uf()),U.els.closeBtn?.addEventListener(`click`,()=>uf()),U.els.expandToggle?.addEventListener(`click`,()=>ns()),U.els.mobMoreBtn?.addEventListener(`click`,e=>{e.stopPropagation(),G(!!U.els.mobMoreMenu?.hidden)}),U.els.mobMoreLayout?.addEventListener(`click`,()=>{let e=io()===`paged`?`scroll`:`paged`;G(!1),F(`wsLayoutMode`,e)}),U.els.mobMoreExpand?.addEventListener(`click`,()=>{G(!1),ns()}),U.outsidePointerHandler=e=>{!U.ctxMenuEl||R(e.target)&&U.ctxMenuEl.contains(e.target)||Q(),U.els?.mobMoreMenu&&!U.els.mobMoreMenu.hidden&&(R(e.target)&&U.els.mobMoreWrap?.contains(e.target)||G(!1))},document.addEventListener(`pointerdown`,U.outsidePointerHandler,{passive:!0}),U.els.subToggle.addEventListener(`click`,()=>{Z(!U.root.classList.contains(`is-sub-drawer-open`))}),U.els.favAddBtn?.addEventListener(`click`,()=>{U.activeModule===`st-ws-favorites`&&(U.favPickerOpen&&n()>0?(sd(U.activeFavKey||ct()[0]?.key),ru()):(U.favPickerQuery=``,td(),ul()&&Z(!1)))}),U.els.orgBtn?.addEventListener(`click`,()=>{eu(!U.organizing)}),U.els.orgReset?.addEventListener(`click`,()=>{if(U.activeModule&&U.activeModule!==`st-ws-favorites`){for(let e of U.subItems)e.hidden&&il(e);_(U.activeModule),U.hiddenSecOpen=!1,al({preserveScroll:!1})}}),l.querySelector(`[data-act="close-sub"]`)?.addEventListener(`click`,()=>Z(!1)),U.els.subVeil.addEventListener(`click`,()=>Z(!1)),U.unbindSwipe?.(),U.unbindSwipe=ot(l.querySelector(`.st-ws-shell`),{maxWidth:768,extraExcludeSelector:`.st-ws-sub.is-organizing .st-ws-sub-list`,isOpen:()=>!!U.root?.classList.contains(`is-sub-drawer-open`),canOpen:()=>ep()&&!(!U.els?.subCol||U.els.subCol.hidden)&&!document.querySelector(`#st-settings-confirm-modal.is-open`),canClose:()=>ep(),onOpen:()=>Z(!0),onClose:()=>Z(!1)}),U.els.modalRail.addEventListener(`click`,e=>{let t=e.target.closest(`[data-ws-mod]`);t&&sf(t.dataset.wsMod,{forceOpen:!0})}),U.els.subList.addEventListener(`click`,e=>{if(Date.now()<U.suppressSubClickUntil)return;Q();let t=e.target.closest(`[data-act]`);if(t){let e=t.dataset.act;if(e===`toggle-fav`){iu(t.dataset.subId);return}if(e===`toggle-hide`){au(t.dataset.subId);return}if(e===`remove-fav`){cd(t.dataset.favKey);return}if(e===`toggle-hidden-sec`){U.hiddenSecOpen=!U.hiddenSecOpen,$();return}}let n=e.target.closest(`.st-ws-sub-item[data-fav-key]`);if(n){sd(n.dataset.favKey),Z(!1);return}let r=e.target.closest(`.st-ws-sub-item[data-sub-id]`);r&&(dc(r.dataset.subId),Z(!1))}),U.els.subList.addEventListener(`contextmenu`,e=>{let t=e.target.closest(`.st-ws-sub-row`);t&&!t.classList.contains(`is-pinned`)&&(e.preventDefault(),lu(t,e.clientX,e.clientY))}),U.els.subList.addEventListener(`scroll`,Q,{passive:!0}),uu(U.els.subList),U.els.mobTabs?.addEventListener(`click`,e=>{let t=e.target.closest(`[data-fav-key]`);if(t){sd(t.dataset.favKey);return}let n=e.target.closest(`[data-sub-id]`);n&&dc(n.dataset.subId)}),U.els.layoutToggle?.addEventListener(`click`,()=>{let e=io()===`paged`?`scroll`:`paged`;F(`wsLayoutMode`,e)}),U.els.subSearch.addEventListener(`input`,()=>{U.subQuery=U.els.subSearch.value,$()}),U.els.stage.addEventListener(`scroll`,tl,{passive:!0}),U.els.stage.addEventListener(`click`,e=>{let t=e.target.closest(`[data-fp-tab]`);if(t){U.favPickerTab=t.dataset.fpTab,U.favPickerQuery=``,td();return}let n=e.target.closest(`[data-fp-toggle]`);if(n){try{let e=JSON.parse(n.dataset.fpToggle||`{}`),t=M(e);n.classList.toggle(`is-faved`,t);let r=n.querySelector(`.st-ws-fp-star i`);r&&(r.className=`${t?`fa-solid`:`fa-regular`} fa-star`),ll(),ru()}catch{}return}let r=e.target.closest(`[data-act="fav-run-tool"]`);if(r){U.triggerQuickTool?.(r.dataset.toolSrc||``,r.dataset.toolKey||``,r.dataset.toolLabel||``)||globalThis.toastr?.info?.(`当前未找到该快捷工具，请确认对应扩展已启用`);return}let i=e.target.closest(`[data-fav-jump]`);if(i){sf(i.dataset.favJump,{forceOpen:!0});return}let a=e.target.closest(`[data-act="fav-goto-mod"]`);if(a){sf(a.dataset.modId,{forceOpen:!0,focusKey:a.dataset.itemKey||``});return}let o=e.target.closest(`[data-act="remove-fav"]`);if(o){cd(o.dataset.favKey);return}let s=e.target.closest(`.st-ws-sec-collapsed`);if(s){s.classList.remove(`st-ws-sec-collapsed`);return}U.activeModule===`rightNavHolder`&&e.target.closest(`.character_select, .group_select, #rm_button_back_from_create`)&&cl();let c=e.target.closest(`.inline-drawer-toggle`);if(!c||!U.hosted?.node)return;let l=c.closest(`.inline-drawer`);if(!P(l))return;let u=l.dataset.btuDrawerKey;window.setTimeout(()=>{if(!l.isConnected||(K(),!u))return;let e=ca(l),t=ra();e?Object.hasOwn(t,u)&&(delete t[u],ia()):(t[u]=!0,ia())},45)}),U.els.stage.addEventListener(`toggle`,e=>{N(e.target,`DETAILS`)&&K()},!0),U.els.stage.addEventListener(`change`,e=>{U.hosted&&N(e.target,`SELECT`)&&cl()});let u=io(),d=O().showWorkspaceFavorites!==!1;U.unsubPrefs=s(e=>{U.root&&Number.isFinite(e.wsSubWidth)&&U.root.style.setProperty(`--st-ws-sub-w`,`${e.wsSubWidth}px`);let t=e.showWorkspaceFavorites!==!1;t!==d&&(d=t,ep()&&(ll(),!t&&U.activeModule===`st-ws-favorites`&&sf(`st-ui-settings`,{forceOpen:!0})));let n=e.wsLayoutMode===`paged`?`paged`:`scroll`;if(n!==u&&(u=n,ep()&&U.activeModule!==`worldinfo`)){if(es(),lo(U.activeSubId),n===`scroll`&&U.activeSubId){let e=U.subItems.find(e=>e.id===U.activeSubId);if(P(e?.el)&&e.el!==U.hosted?.node){let t=U.els.stage;t.scrollTop=Math.max(0,t.scrollTop+(e.el.getBoundingClientRect().top-t.getBoundingClientRect().top)-14)}}else n===`paged`&&(U.els.stage.scrollTop=0)}}),U.escHandler=e=>{if(e.key===`Escape`&&ep()){if(U.ctxMenuEl){Q();return}if(rr()||document.querySelector(`dialog[open], .popup[open]`))return;if(U.els?.mobMoreMenu&&!U.els.mobMoreMenu.hidden){G(!1);return}if(U.organizing){eu(!1);return}uf()}},document.addEventListener(`keydown`,U.escHandler)}function ip(){Q(),window.removeEventListener(`tt-window-changed`,ua),window.removeEventListener(`resize`,ua),U.outsidePointerHandler&&(document.removeEventListener(`pointerdown`,U.outsidePointerHandler),U.outsidePointerHandler=null),U.escHandler&&(document.removeEventListener(`keydown`,U.escHandler),U.escHandler=null),U.unsubPrefs?.(),U.unsubPrefs=null,U.unbindSwipe?.(),U.unbindSwipe=null,nr(),B?.remove(),B=null,document.body.classList.remove(`st-mob-fullscreen`),uf(),U.root?.remove(),U.root=null,U.els=null,U.mounted=!1}export{u as BUILTIN_DRAWER_IDS,m as FAVORITES_MODULE_ID,uf as closeWorkspace,af as focusWorkspaceTarget,df as getActiveWorkspaceModule,n as getFavoritesCount,tp as handleWorkspaceBack,ep as isWorkspaceOpen,rp as mountWorkspace,ie as onFavoritesChange,sf as openWorkspace,nf as searchWorkspaceEntries,ip as unmountWorkspace};