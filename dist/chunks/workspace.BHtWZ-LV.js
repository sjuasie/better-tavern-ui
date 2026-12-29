import{$t as e,A as t,B as n,Ct as r,D as i,E as a,F as o,G as s,H as c,I as l,J as u,K as d,Kt as f,L as p,M as m,N as h,O as g,P as _,Q as ee,R as v,S as y,St as b,T as x,Tt as te,U as ne,V as S,W as C,X as w,Y as re,Yt as T,Z as ie,Zt as E,_t as ae,b as oe,bt as D,ct as O,dt as k,en as A,ft as j,gt as se,ht as M,in as ce,j as le,lt as N,mt as ue,n as P,pt as F,q as de,r as et,st as tt,t as nt,tn as rt,ut as it,vt as at,wt as ot,x as st,xt as ct,y as lt,yt as ut,z as dt}from"../index.js";var en=[`better-tavern-ui:`,`st-modern-ui:`],tn=`st-settings-confirm-modal`,nn=new Set,rn=new WeakMap;function an(e,t,n,r){let i=!e||typeof e.closest!=`function`?null:e.closest(`.st-ws-stage`)||e;if(!i||!i.isConnected){r();return}let a=i.scrollTop,o=null;t&&t.isConnected&&i.contains(t)&&t.getClientRects().length>0&&(o=t.getBoundingClientRect().top-i.getBoundingClientRect().top),r();let s=!1;if(o!==null&&n){let t=e.querySelector(n);if(t&&t.isConnected&&t.getClientRects().length>0){let e=t.getBoundingClientRect().top-i.getBoundingClientRect().top,n=i.scrollTop+(e-o),r=Math.max(0,i.scrollHeight-i.clientHeight);i.scrollTop=Math.max(0,Math.min(n,r)),s=!0}}if(!s){let e=Math.max(0,i.scrollHeight-i.clientHeight);i.scrollTop=Math.max(0,Math.min(a,e))}}function on(e,t){let n=e?.closest(`.st-seg`),r=n?n.querySelectorAll(`button`):e?.ownerDocument?.querySelectorAll(t)||[];for(let t of r)t.classList.toggle(`is-active`,t===e)}function sn(e,t=[]){if(!Array.isArray(e))return t;for(let n of e)n&&typeof n==`object`&&(n.type===`group`&&Array.isArray(n.items)?sn(n.items,t):n.key&&t.push(n));return t}function cn(e){let t=String(e??``);return en.some(e=>t.startsWith(e))}function ln(e){let t=Math.max(0,Number(e)||0);if(t<1024)return`${Math.round(t)} B`;if(t<1048576){let e=t/1024;return`${e>=100?e.toFixed(0):e>=10?e.toFixed(1):e.toFixed(2)} KB`}let n=t/1048576;return`${n>=10?n.toFixed(1):n.toFixed(2)} MB`}function un(e=globalThis.localStorage){if(!e)return{bytes:0,count:0,keys:[]};try{let t=[],n=0;for(let r=0;r<e.length;r+=1){let i=e.key(r);if(!i||!cn(i))continue;let a=e.getItem(i)??``;n+=(i.length+a.length)*2,t.push(i)}return{bytes:n,count:t.length,keys:t}}catch{return{bytes:0,count:0,keys:[]}}}function dn({storage:e=globalThis.localStorage,clearMemory:t=!0,onAfterClear:n}={}){let r=un(e);if(e)for(let t of r.keys)try{e.removeItem(t)}catch{}if(t){try{ee()}catch{}try{globalThis.dispatchEvent?.(new CustomEvent(`btu:local-cache-cleared`))}catch{}}try{n?.()}catch{}let i=un(e);return{clearedBytes:r.bytes,clearedCount:r.count,remainingBytes:i.bytes,remainingCount:i.count}}var I=null,er=!1,tr=null;function nr(){return I&&document.body?.contains(I)||(I=document.createElement(`div`),I.id=tn,I.className=`st-shell-root`,I.setAttribute(`aria-hidden`,`true`),I.addEventListener(`click`,e=>{if(e.target===I){ir();return}let t=typeof e.target?.closest==`function`?e.target.closest(`[data-sc-act]`):null;if(!t)return;let n=t.dataset.scAct;if(n===`cancel`)ir();else if(n===`confirm`){let e=tr;ir(),e?.()}}),document.body.appendChild(I)),I}function rr({title:e,lead:t,items:n=[],safeNote:r=``,confirmLabel:i=`确认`,onConfirm:a}={}){let o=nr();tr=typeof a==`function`?a:null,er=!0;let s=n.length?`<ul class="st-sc-list">${n.map(e=>`<li>${f(e)}</li>`).join(``)}</ul>`:``,c=r?`<p class="st-sc-safe"><i class="fa-solid fa-shield-halved" aria-hidden="true"></i><span>${f(r)}</span></p>`:``;o.innerHTML=`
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
        </div>`,o.classList.add(`is-open`),o.setAttribute(`aria-hidden`,`false`),o.querySelector(`[data-sc-act="cancel"]`)?.focus?.({preventScroll:!0})}function ir(){tr=null,er=!1,I&&(I.classList.remove(`is-open`),I.setAttribute(`aria-hidden`,`true`))}function ar(){return er?(ir(),!0):!1}function or(e,t){if(typeof e?.getPreview==`function`){let n=e.getPreview(t);if(n&&typeof n==`object`)return n}return e?.preview||{bg:`#232630`,card:`#2e3240`,accent:`#4e94ff`,style:`flat`}}function sr(e,t,n){return e.map(e=>{let r=or(e,y(e,n?.[e.id])),i=!!e.locked,a=!i&&e.id===t,o=r.style||`flat`,s=!i&&typeof e.badge==`string`?e.badge.trim():``,c=i?` title="${f(e.lockedReason||`该主题尚未完成，敬请期待`)}" aria-disabled="true"`:``;return`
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
                </button>`}).join(``)}function cr(e,t){if(!e)return``;let n=[],r=e.controls?.some(e=>e.key===`variant`);if(Array.isArray(e.variants)&&e.variants.length>1&&!r){let r=t.variant||e.variants[0]?.id;n.push(`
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
            </div>`)}return n.join(``)}function lr(e,t,n=``){if(e.type===`group`){let r=Array.isArray(e.items)?e.items:[];if(!r.length)return``;let i=`${n}:${e.key||e.label||`adv`}`,a=nn.has(i);return`
            <details class="st-skin-adv-group" data-skin-group-id="${f(i)}"${a?` open`:``}>
                <summary class="st-skin-adv-sum">
                    <span class="st-skin-adv-sum-text">
                        <span class="st-set-row-t">${f(e.label||`更多微调`)}</span>
                        ${e.desc?`<span class="st-set-row-s">${f(e.desc)}</span>`:``}
                    </span>
                    <i class="fa-solid fa-chevron-down st-skin-adv-caret" aria-hidden="true"></i>
                </summary>
                <div class="st-skin-adv-body st-set-group-list">
                    ${r.map(e=>lr(e,t,n)).join(``)}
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
            </label>`:``}function ur(e,t){if(!e||!t||typeof t!=`object`)return!1;let n=e.defaultOptions||{};for(let[e,r]of Object.entries(t))if(Object.hasOwn(n,e)&&r!==n[e])return!0;return!1}var dr=[`mobReadLayoutMode`,`mobReadSinglePos`,`mobReadAutoHide`,`mobReadScrollUpReveal`,`mobReadIdleHideSec`,`readBlankTapMode`,`readExitTwoStep`,`mobReadTabSide`,`mobReadTabOffset`,`mobReadNavDir`,`mobReadNavV`,`mobReadNavH`,`mobReadSetDir`,`mobReadSetV`,`mobReadSetH`,`mobReadDoubleTap`],ei=[`pcReadLayoutMode`,`pcReadSinglePos`,`pcReadAutoHide`,`pcReadScrollUpReveal`,`pcReadIdleHideSec`,`readBlankTapMode`,`readExitTwoStep`,`pcReadNavDir`,`pcReadNavV`,`pcReadNavH`,`pcReadSetDir`,`pcReadSetV`,`pcReadSetH`];function ti(e,t){let n=e===`pc`?t.pcReadAutoHide!==!1:t.mobReadAutoHide!==!1,r=e===`pc`?t.pcReadScrollUpReveal!==!1:t.mobReadScrollUpReveal!==!1,i=e===`pc`?t.pcReadIdleHideSec:t.mobReadIdleHideSec,a=Number.isFinite(Number(i))?Math.round(Number(i)):5,o=t.readBlankTapMode||`single`;return`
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
        </div>`}function ni(e){let t=r(e.readSetOrder),n=e.readSetFoldEnabled!==!1,i=new Set(b(e.readSetFolded)),a=e.showWorkspaceFavorites!==!1;return t.map((e,r)=>{let o=D.get(e);if(!o)return``;let s=i.has(e),c=e===`favorites`&&!a;return`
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
                </div>`}).join(``)}var ri={left:`左侧`,right:`右侧`,top:`顶部`,bottom:`底部`};function L(e,t){return`${(e/t*100).toFixed(2)}%`}function ii(e,t,n){let r=n.dir===`horizontal`?[[`top`,`顶部`],[`bottom`,`底部`]]:[[`top`,`偏上`],[`middle`,`居中`],[`bottom`,`靠下`]],i=n.dir===`horizontal`?[[`left`,`靠左`],[`center`,`居中`],[`right`,`靠右`]]:[[`left`,`左侧`],[`right`,`右侧`]];return`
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
        </div>`}function ai(e){let t=e.mobReadTabSide||`right`,n=Math.min(100,Math.max(0,Math.round(Number(e.mobReadTabOffset??50)))),r=t===`top`||t===`bottom`?[[6,`靠左`],[50,`居中`],[94,`靠右`]]:[[4,`靠上`],[50,`居中`],[92,`靠下`]];return`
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
        </div>`}function oi(e,t,n=null){if(!e)return;let i=n?.activeDev===`pc`||n?.activeDev===`mob`?n.activeDev:t?`mob`:`pc`,a=n?.simMode===`collapsed`||n?.simMode===`expanded`?n.simMode:`expanded`,o=()=>{n&&(n.activeDev=i,n.simMode=a)};o();let s=document.querySelectorAll(`#top-settings-holder > .drawer`).length,c=Math.max(8,s>0?s+1:10),l=L(at.sheldLeft,at.width),u=L(at.sheldRight-at.sheldLeft,at.width);e.innerHTML=`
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
        </div>`;let d=e.querySelector(`.st-rl-dev-hint`),p=e.querySelector(`.st-rl-pane-pc`),m=e.querySelector(`.st-rl-pane-mob`),h=e.querySelector(`.st-rl-pc-single-wrap`),g=e.querySelector(`.st-pc-editor`),_=e.querySelector(`.st-rl-mob-single-wrap`),ee=e.querySelector(`.st-rl-mob-dual-wrap`),v=e.querySelector(`.st-set-rl-sel-toolbar`),y=e.querySelector(`.st-set-rl-fold-enabled`),x=e.querySelector(`.st-rl-order-list`),ne=e.querySelector(`.st-pc-nav-body`),S=e.querySelector(`.st-pc-set-body`),C=e.querySelector(`.st-pc-nav`),w=e.querySelector(`.st-pc-set`),re=e.querySelector(`.st-pc-sim-status`),T=e.querySelector(`.st-set-mob-dbltap`),ie=e.querySelector(`.st-phone-ear-body`),E=e.querySelector(`.st-phone-nav-body`),oe=e.querySelector(`.st-phone-set-body`),D=e.querySelector(`.st-phone-ear`),k=e.querySelector(`.st-mob-nav`),A=e.querySelector(`.st-mob-set`),j=e.querySelector(`.st-mob-sim-status`),ce=e.querySelector(`.st-phone-sim-tip`),le=e.querySelector(`.st-phone-screen`),ue=Array.from({length:c},(e,t)=>`<span class="st-phone-set-dot${t===c-1?` is-gear`:``}"></span>`).join(``);w&&(w.innerHTML=ue),A&&(A.innerHTML=ue);let P=()=>{let t=N();for(let t of e.querySelectorAll(`[data-rl-tab]`)){let e=t.dataset.rlTab===i;t.classList.toggle(`is-active`,e),t.setAttribute(`aria-selected`,e?`true`:`false`)}if(p&&(p.hidden=i!==`pc`),m&&(m.hidden=i!==`mob`),d){let e=t.pcReadLayoutMode===`single`?`single`:`dual`,n=t.mobReadLayoutMode===`dual`?`dual`:`single`;d.textContent=i===`pc`?e===`single`?`顶部显示头像详情与设置项，输入框上方提供消息顶/底小按钮，单击空白即可显隐`:`宽屏时双栏常驻显示，窗口较窄时自动收起`:n===`single`?`顶部显示头像详情与设置项，输入框上方提供消息顶/底小按钮，单击空白或上下滑动显隐`:`手机或窄屏默认收起为贴边按钮，点击即可展开`}let n=t.pcReadLayoutMode===`single`,r=t.mobReadLayoutMode!==`dual`;for(let t of e.querySelectorAll(`[data-rl-mode-dev]`)){let e=t.dataset.rlModeDev===`pc`?n?`single`:`dual`:r?`single`:`dual`;t.classList.toggle(`is-active`,t.dataset.rlMode===e)}h&&(h.hidden=!n),g&&(g.hidden=n),_&&(_.hidden=!r),ee&&(ee.hidden=r);let o=ot(t,at,{navCount:5,setCount:c}),{width:s,height:l}=o.viewport;C&&(C.dataset.dir=o.nav.dir,C.style.left=L(o.nav.x,s),C.style.top=L(o.nav.y,l),C.style.width=L(o.nav.w,s),C.style.height=L(o.nav.h,l)),w&&(w.dataset.dir=o.set.dir,w.style.left=L(o.set.x,s),w.style.top=L(o.set.y,l),w.style.width=L(o.set.w,s),w.style.height=L(o.set.h,l)),re&&(re.classList.toggle(`is-adjusted`,o.adjusted),re.innerHTML=o.adjusted?`<i class="fa-solid fa-wand-magic-sparkles" aria-hidden="true"></i> ${f(o.conflictNote)}`:`<i class="fa-solid fa-check" aria-hidden="true"></i> 布局正常，无重叠`);let u=te(t,ut,{navCount:6,setCount:c}),{width:v,height:y}=u.viewport,b=a===`collapsed`;for(let t of e.querySelectorAll(`[data-sim-mode]`))t.classList.toggle(`is-active`,t.dataset.simMode===a);if(le?.classList.toggle(`is-sim-collapsed`,b),D&&(D.hidden=!b,D.dataset.edgeSide=u.ear.side,D.style.left=L(u.ear.x,v),D.style.top=L(u.ear.y,y),D.style.width=L(u.ear.w,v),D.style.height=L(u.ear.h,y)),k&&(k.hidden=b,k.dataset.dir=u.nav.dir,k.style.left=L(u.nav.x,v),k.style.top=L(u.nav.y,y),k.style.width=L(u.nav.w,v),k.style.height=L(u.nav.h,y)),A&&(A.hidden=b,A.dataset.dir=u.set.dir,A.style.left=L(u.set.x,v),A.style.top=L(u.set.y,y),A.style.width=L(u.set.w,v),A.style.height=L(u.set.h,y)),j){if(b){j.classList.remove(`is-adjusted`);let e=ri[u.ear.side]||`右侧`;j.innerHTML=`<i class="fa-solid fa-eye-slash" aria-hidden="true"></i> 收起态：贴边按钮位于${e}（${u.ear.offset}%）`}else j.classList.toggle(`is-adjusted`,u.adjusted),j.innerHTML=u.adjusted?`<i class="fa-solid fa-wand-magic-sparkles" aria-hidden="true"></i> ${f(u.conflictNote)}`:`<i class="fa-solid fa-check" aria-hidden="true"></i> 布局正常，无重叠`}ce&&(ce.textContent=b?t.mobReadDoubleTap?`点击贴边按钮或双击屏幕可预览展开`:`点击贴边按钮可预览展开`:`点击空白处或收起按钮可预览收起`)},F=(t=null,n=``)=>{an(e,t,n,()=>{let e=N();v&&(v.checked=e.readSelectionToolbar!==!1),h&&(h.innerHTML=ti(`pc`,e)),_&&(_.innerHTML=ti(`mob`,e)),y&&(y.checked=e.readSetFoldEnabled!==!1),x&&(x.innerHTML=ni(e)),ne&&(ne.innerHTML=ii(`pc`,`nav`,ct(e.pcReadNavDir,e.pcReadNavV,e.pcReadNavH,`right`))),S&&(S.innerHTML=ii(`pc`,`set`,ct(e.pcReadSetDir,e.pcReadSetV,e.pcReadSetH,`right`))),T&&(T.checked=!!e.mobReadDoubleTap),ie&&(ie.innerHTML=ai(e)),E&&(E.innerHTML=ii(`mob`,`nav`,ct(e.mobReadNavDir,e.mobReadNavV,e.mobReadNavH,`right`))),oe&&(oe.innerHTML=ii(`mob`,`set`,ct(e.mobReadSetDir,e.mobReadSetV,e.mobReadSetH,`right`))),P()})};if(F(),T?.addEventListener(`change`,()=>{M(`mobReadDoubleTap`,T.checked),P()}),v?.addEventListener(`change`,()=>{M(`readSelectionToolbar`,v.checked)}),y?.addEventListener(`change`,()=>{M(`readSetFoldEnabled`,y.checked),F(y,`.st-set-rl-fold-enabled`)}),e.addEventListener(`change`,t=>{let n=t.target instanceof HTMLInputElement?t.target:null;if(n){if(n.classList.contains(`st-set-rl-autohide`)){let e=n.dataset.rlSingleDev===`pc`?`pc`:`mob`;M(e===`pc`?`pcReadAutoHide`:`mobReadAutoHide`,n.checked)}else if(n.classList.contains(`st-set-rl-scrollup`)){let e=n.dataset.rlSingleDev===`pc`?`pc`:`mob`;M(e===`pc`?`pcReadScrollUpReveal`:`mobReadScrollUpReveal`,n.checked)}else if(n.classList.contains(`st-set-rl-twostep`)){M(`readExitTwoStep`,n.checked);for(let t of e.querySelectorAll(`.st-set-rl-twostep`))t!==n&&(t.checked=n.checked)}}}),x){let e=null,t=()=>{if(!e)return;e.item.classList.remove(`is-dragging`),x.classList.remove(`is-reordering`);let t=[...x.querySelectorAll(`.st-rl-order-item`)].map(e=>e.dataset.orderId).filter(Boolean);e=null,t.length>0&&(M(`readSetOrder`,t),F())};x.addEventListener(`pointerdown`,t=>{let n=t.target instanceof Element?t.target.closest(`.st-rl-order-drag`):null;if(!n)return;let r=n.closest(`.st-rl-order-item`);if(r instanceof HTMLElement){t.preventDefault(),e={item:r,pointerId:t.pointerId},r.classList.add(`is-dragging`),x.classList.add(`is-reordering`);try{n.setPointerCapture?.(t.pointerId)}catch{}}}),x.addEventListener(`pointermove`,t=>{if(!e||t.pointerId!==e.pointerId)return;let n=[...x.querySelectorAll(`.st-rl-order-item:not(.is-dragging)`)],r=!1;for(let i of n){let n=i.getBoundingClientRect();if(t.clientY<n.top+n.height/2){x.insertBefore(e.item,i),r=!0;break}}r||x.appendChild(e.item)}),x.addEventListener(`pointerup`,n=>{e&&n.pointerId===e.pointerId&&t()}),x.addEventListener(`pointercancel`,n=>{e&&n.pointerId===e.pointerId&&t()})}e.addEventListener(`click`,t=>{let n=t.target instanceof HTMLElement?t.target:null;if(!n)return;let s=n.closest(`[data-rl-mode-dev]`);if(s){let e=s.dataset.rlModeDev===`pc`?`pc`:`mob`,t=s.dataset.rlMode===`single`?`single`:`dual`;M(e===`pc`?`pcReadLayoutMode`:`mobReadLayoutMode`,t),F(s,`[data-rl-mode-dev="${e}"][data-rl-mode="${t}"]`);return}let c=n.closest(`[data-rl-single-pos]`);if(c){let e=c.dataset.rlSingleDev===`pc`?`pc`:`mob`,t=c.dataset.rlSinglePos;M(e===`pc`?`pcReadSinglePos`:`mobReadSinglePos`,t),F(c,`[data-rl-single-dev="${e}"][data-rl-single-pos="${t}"]`);return}let l=n.closest(`[data-rl-blank-tap]`);if(l){let e=l.dataset.rlBlankTap;M(`readBlankTapMode`,e),F(l,`.st-rl-pane-${i} [data-rl-blank-tap="${e}"]`);return}let u=n.closest(`[data-rl-idle-sec]`);if(u){let e=u.dataset.rlIdleDev===`pc`?`pc`:`mob`,t=Number(u.dataset.rlIdleSec);M(e===`pc`?`pcReadIdleHideSec`:`mobReadIdleHideSec`,t),F(u,`[data-rl-idle-dev="${e}"][data-rl-idle-sec="${t}"]`);return}if(n.closest(`.st-rl-order-reset`)){M(`readSetOrder`,[...ae]),M(`readSetFolded`,[...se]),M(`readSetFoldEnabled`,O.readSetFoldEnabled),F(n.closest(`.st-rl-order-reset`),`.st-rl-order-reset`);return}let d=n.closest(`[data-order-move]`);if(d){let e=d.dataset.orderId,t=d.dataset.orderMove,n=r(N().readSetOrder),i=n.indexOf(e),a=t===`up`?i-1:i+1;if(i>=0&&a>=0&&a<n.length){let[t]=n.splice(i,1);n.splice(a,0,t),M(`readSetOrder`,n),F(d,`.st-rl-order-item[data-order-id="${e}"]`)}return}let f=n.closest(`[data-order-fold]`);if(f){let e=f.dataset.orderFold,t=new Set(b(N().readSetFolded));t.has(e)?t.delete(e):t.add(e),M(`readSetFolded`,[...t]),F(f,`[data-order-fold="${e}"]`);return}let p=n.closest(`[data-rl-tab]`);if(p){i=p.dataset.rlTab===`mob`?`mob`:`pc`,o(),an(e,p,`[data-rl-tab="${i}"]`,()=>P());return}let m=n.closest(`[data-sim-mode]`);if(m){a=m.dataset.simMode===`collapsed`?`collapsed`:`expanded`,o(),an(e,m,`[data-sim-mode="${a}"]`,()=>P());return}if(n.closest(`.st-phone-ear`)){a=`expanded`,o(),P();return}if(n.closest(`.st-phone-nav-chip.is-collapse`)){a=`collapsed`,o(),P();return}if(n.closest(`.st-phone-reset-btn`)){let e=i===`pc`?ei:dr;for(let t of e)M(t,O[t]);F(n.closest(`.st-phone-reset-btn`),`.st-phone-reset-btn`);return}let h=n.closest(`[data-mob-tab-side]`);if(h){let e=h.dataset.mobTabSide;M(`mobReadTabSide`,e),a=`collapsed`,o(),F(h,`[data-mob-tab-side="${e}"]`);return}let g=n.closest(`[data-mob-tab-preset]`);if(g){let e=Number(g.dataset.mobTabPreset);M(`mobReadTabOffset`,e),a=`collapsed`,o(),F(g,`[data-mob-tab-preset="${e}"]`);return}let _=n.closest(`[data-rl-bar]`);if(_){let e=_.dataset.rlDev===`pc`?`pc`:`mob`,t=_.dataset.rlBar===`nav`,n=e===`pc`?`pcRead`:`mobRead`,r=t?`Nav`:`Set`,i=`${n}${r}Dir`,s=`${n}${r}V`,c=`${n}${r}H`,l=t?`left`:`right`;if(_.dataset.rlDir){let e=_.dataset.rlDir,t=N(),n=ct(e,t[s],t[c],l);M(i,n.dir),M(s,n.v),M(c,n.hAlign)}else _.dataset.rlV?M(s,_.dataset.rlV):_.dataset.rlH&&M(c,_.dataset.rlH);e===`mob`&&(a=`expanded`,o());let u=`.st-phone-sec[data-sec="${e===`pc`?t?`pc-nav`:`pc-set`:t?`mob-nav`:`mob-set`}"]`;F(_.closest(`.st-phone-sec`)||_,u)}}),e.addEventListener(`input`,t=>{let n=t.target instanceof HTMLInputElement&&t.target.classList.contains(`st-mob-tab-offset`)?t.target:null;if(!n)return;let r=Number(n.value);M(`mobReadTabOffset`,r);let i=e.querySelector(`.st-mob-tab-offset-val`);i&&(i.textContent=`${r}%`);for(let t of e.querySelectorAll(`[data-mob-tab-preset]`))t.classList.toggle(`is-active`,Math.abs(r-Number(t.dataset.mobTabPreset))<=2);a=`collapsed`,P()}),le?.addEventListener(`click`,e=>{e.target.closest(`.st-phone-ear, .st-phone-nav, .st-phone-set`)||a===`expanded`&&(a=`collapsed`,P())}),le?.addEventListener(`dblclick`,e=>{e.target.closest(`.st-phone-ear, .st-phone-nav, .st-phone-set`)||N().mobReadDoubleTap&&a===`collapsed`&&(a=`expanded`,P())})}function si(e,{onSkinChange:t,onRerender:n,onClearLocalCache:r,onOpenModule:o}={}){if(!e)return;let s=N(),c=window.innerWidth<=768,l=oe(),u=st(s.skin),d=y(u,s.skinOptions?.[u.id]),p=Array.isArray(u.variants)&&u.variants.length>1&&!u.controls?.some(e=>e.key===`variant`)||Array.isArray(u.fxPresets)&&u.fxPresets.length>0&&!u.controls?.some(e=>e.key===`fx`),_=Array.isArray(u.controls)&&u.controls.length>0,ee=_||p||!!u?.capabilities?.reader,v=(_||p)&&ur(u,s.skinOptions?.[u.id]),b=!!u?.capabilities?.reader,te=s.skinScope===`shell`?`shell`:`all`,ne=s.fxLevel===`static`||s.fxLevel===`off`?s.fxLevel:`dynamic`,S=s.shelfMobToolbarMode===`button`||s.shelfMobToolbarMode===`fixed`?s.shelfMobToolbarMode:`scroll`,C=u?.description||`跟随酒馆当前主题与自定义样式`,w=u?.label||`当前主题`,re=u?.optionsTitle||`${w}选项`,T=document.createElement(`div`);T.innerHTML=`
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
                            <span class="st-set-row-s">${f(C)}</span>
                        </div>
                        <div class="st-skin-grid" role="group" aria-label="选择界面主题">
                            ${sr(l,u.id,s.skinOptions)}
                        </div>
                    </div>
                    ${b?`<div class="st-set-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">${f(w)}生效范围</span>
                            <span class="st-set-row-s">开启「全部界面」时仅占用单个托管主题「BetterTavern UI」同步阅读页，不堆积重复主题</span>
                        </div>
                        <div class="st-seg">
                            <button type="button" data-skin-scope="shell"${te===`shell`?` class="is-active"`:``}>仅书架</button>
                            <button type="button" data-skin-scope="all"${te===`all`?` class="is-active"`:``}>全部界面</button>
                        </div>
                    </div>`:``}
                    ${ee?`<div class="st-skin-opts-box">
                        <div class="st-skin-opts-head">
                            <span class="st-skin-opts-title">${f(re)}</span>
                            <div class="st-skin-opts-acts">
                                ${b?`<button type="button" class="st-btn st-btn-ghost st-skin-opts-reset st-skin-export-native" title="将当前配色与样式保存为酒馆独立主题">
                                               <i class="fa-solid fa-file-export" aria-hidden="true"></i> 导出为酒馆主题
                                           </button>`:``}
                                ${v?`<button type="button" class="st-btn st-btn-ghost st-skin-opts-reset">
                                               <i class="fa-solid fa-rotate-left" aria-hidden="true"></i> 恢复默认
                                           </button>`:``}
                            </div>
                        </div>
                        <div class="st-set-group-list">
                            ${cr(u,d)}
                            ${u.controls.map(e=>lr(e,d,u.id)).join(``)}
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
                            <button type="button" data-fx-level="dynamic"${ne===`dynamic`?` class="is-active"`:``}>动态特效</button>
                            <button type="button" data-fx-level="static"${ne===`static`?` class="is-active"`:``}>静态氛围</button>
                            <button type="button" data-fx-level="off"${ne===`off`?` class="is-active"`:``}>关闭</button>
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
                            <button type="button" data-mob-toolbar="scroll"${S===`scroll`?` class="is-active"`:``}>下滑隐藏</button>
                            <button type="button" data-mob-toolbar="button"${S===`button`?` class="is-active"`:``}>按键收起</button>
                            <button type="button" data-mob-toolbar="fixed"${S===`fixed`?` class="is-active"`:``}>始终显示</button>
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
                            <input type="range" class="st-set-fast-blur-strength" min="2" max="28" step="1" value="${le(s.fastBlurStrength)}">
                            <span class="st-set-range-val st-val-fast-blur">${le(s.fastBlurStrength)}px</span>
                        </div>
                    </div>`:``}
                </div>
            </section>

            <section class="st-set-card st-set-upd-card"></section>
        </div>`;let ie=rn.get(e);ie||(ie={activeDev:c?`mob`:`pc`,simMode:`expanded`},rn.set(e,ie)),oi(T.querySelector(`.st-set-reader-layout-card`),c,ie);let E=T.querySelector(`.st-set-upd-card`),ae=e=>{if(e){for(let t of e.querySelectorAll(`[data-ws-layout]`))t.addEventListener(`click`,()=>{M(`wsLayoutMode`,t.dataset.wsLayout),on(t,`[data-ws-layout]`)});for(let t of e.querySelectorAll(`[data-mob-hub]`))t.addEventListener(`click`,()=>{M(`mobHubLayout`,t.dataset.mobHub),on(t,`[data-mob-hub]`)});e.querySelector(`.st-set-ws-favorites`)?.addEventListener(`change`,e=>M(`showWorkspaceFavorites`,e.target.checked)),e.querySelector(`.st-set-mob-fav-auto-sub`)?.addEventListener(`change`,e=>M(`mobWsFavAutoOpenSub`,e.target.checked)),e.querySelector(`.st-set-mob-ws-auto-sub`)?.addEventListener(`change`,e=>M(`mobWsSettingsAutoOpenSub`,e.target.checked))}},D=(t,{initial:n=!1}={})=>{if(!E||!n&&!E.isConnected)return;let i=()=>{let e=N(),n=e.wsLayoutMode===`paged`?`paged`:`scroll`,i=e.mobHubLayout===`list`?`list`:`grid`,o=t||a(),s=`v${String(o.localVersion||`0.5.1`).replace(/^v/i,``)}`,c=o.status===`checking`?`正在检查更新…`:o.hasUpdate?`发现新版本 ${o.remoteVersion===`新提交`?`（最新版）`:`v${String(o.remoteVersion).replace(/^v/i,``)}`}`:o.status===`latest`?`当前已是最新版本`:o.status===`error`?o.error||`检查更新失败，请稍后重试`:`定期自动检查更新`,l=un(),u=ln(l.bytes),d=l.count>0?`保存游玩时长、字数统计、分组折叠记忆等本机缓存数据`:`当前浏览器暂无本机缓存数据`;E.innerHTML=`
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
                        <button type="button" data-ws-layout="scroll"${n===`scroll`?` class="is-active"`:``}>平铺滚动</button>
                        <button type="button" data-ws-layout="paged"${n===`paged`?` class="is-active"`:``}>分页浏览</button>
                    </div>
                </div>

                <label class="st-set-row st-set-check-row">
                    <div class="st-set-row-info">
                        <span class="st-set-row-t">显示设置收藏栏</span>
                        <span class="st-set-row-s">在导航栏与设置页顶部显示「收藏」入口，集中访问常用设置与快捷工具</span>
                    </div>
                    <input type="checkbox" class="st-set-ws-favorites"${e.showWorkspaceFavorites===!1?``:` checked`}>
                </label>

                <label class="st-set-row st-set-check-row">
                    <div class="st-set-row-info">
                        <span class="st-set-row-t">手机端打开收藏页默认展开目录</span>
                        <span class="st-set-row-s">在手机端进入设置收藏页时自动展开左侧目录栏</span>
                    </div>
                    <input type="checkbox" class="st-set-mob-fav-auto-sub"${e.mobWsFavAutoOpenSub===!1?``:` checked`}>
                </label>

                <label class="st-set-row st-set-check-row">
                    <div class="st-set-row-info">
                        <span class="st-set-row-t">手机端打开设置页默认展开目录</span>
                        <span class="st-set-row-s">在手机端进入其他设置页时自动展开左侧大纲目录栏</span>
                    </div>
                    <input type="checkbox" class="st-set-mob-ws-auto-sub"${e.mobWsSettingsAutoOpenSub?` checked`:``}>
                </label>

                <div class="st-set-row">
                    <div class="st-set-row-info">
                        <span class="st-set-row-t">手机端「酒馆」菜单样式</span>
                        <span class="st-set-row-s">选择底栏「酒馆」按钮展开后的排布方式</span>
                    </div>
                    <div class="st-seg">
                        <button type="button" data-mob-hub="grid"${i===`grid`?` class="is-active"`:``}>网格图标</button>
                        <button type="button" data-mob-hub="list"${i===`list`?` class="is-active"`:``}>纵向列表</button>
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
                            BetterTavern UI · ${f(s)}
                            ${o.hasUpdate?`<span class="st-set-badge-now">有新版本</span>`:``}
                        </span>
                        <span class="st-set-row-s">${f(c)}</span>
                    </div>
                    <div class="st-set-upd-acts">
                        <button type="button" class="st-btn st-btn-ghost st-set-check-upd"${o.status===`checking`?` disabled`:``}>
                            <i class="fa-solid ${o.status===`checking`?`fa-spinner fa-spin`:`fa-rotate`}"></i>
                            ${o.status===`checking`?`检查中…`:`检查更新`}
                        </button>
                        ${o.hasUpdate?`<button type="button" class="st-btn st-btn-primary st-set-do-upd">
                                       <i class="fa-solid fa-cloud-arrow-down"></i> 立即更新
                                   </button>`:``}
                    </div>
                </div>
                <div class="st-set-row">
                    <div class="st-set-row-info">
                        <span class="st-set-row-t">
                            浏览器本地缓存
                            <span class="st-set-storage-pill">${f(u)}</span>
                        </span>
                        <span class="st-set-row-s">${f(d)}</span>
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
            </div>`,ae(E),E.querySelector(`.st-set-rerun-guide`)?.addEventListener(`click`,()=>{m({step:0,onDone:()=>O()})}),E.querySelector(`.st-set-check-upd`)?.addEventListener(`click`,()=>{x({force:!0}).then(e=>{e?.throttled&&globalThis.toastr?.info?.(`刚刚已检查过更新，请稍后再试`)})}),E.querySelector(`.st-set-do-upd`)?.addEventListener(`click`,()=>{g()}),E.querySelector(`.st-set-clear-cache`)?.addEventListener(`click`,()=>{let e=un();e.count===0?D(a()):rr({title:`清除浏览器本地缓存`,lead:`确定要清除本插件在当前浏览器中保存的本地缓存吗？当前占用约 ${ln(e.bytes)}，清除后将清空以下内容：`,items:[`角色卡游玩时长与聊天字数统计缓存（游玩时长将归零，字数会在重新查看存档时自动统计）`,`设置页与书架折叠记忆、阅读提示已读记录与更新检查缓存`,`本机界面设置加速缓存`],safeNote:`不会删除角色卡、聊天记录、世界书、世界书分组及已同步的界面设置。`,confirmLabel:`确认清除`,onConfirm:()=>{dn({onAfterClear:r}),D(a()),globalThis.toastr?.success?.(`已清除浏览器本地缓存`)}})}),E.querySelector(`.st-set-reset`)?.addEventListener(`click`,()=>{rr({title:`恢复默认设置`,lead:`确定要将本插件的所有界面设置恢复为默认值吗？此操作无法撤销，将重置以下内容：`,items:[`外观主题、自定义配色与生效范围（若启用了内置阅读页主题，将还原回原酒馆主题）`,`书架视图、卡片宽度、点击行为与世界书默认选项`,`电脑端与手机端阅读页工具栏布局、贴边按钮位置与全部实验性功能开关`],safeNote:`不会删除角色卡、聊天记录、世界书、世界书分组及游玩统计。`,confirmLabel:`确认恢复默认`,onConfirm:()=>{let e=N().prevNativeTheme;F(),k({prevNativeTheme:e}),globalThis.toastr?.success?.(`已恢复默认设置`)}})})};n?i():an(e,null,``,i)};D(a(),{initial:!0}),e.replaceChildren(...T.childNodes);let O=(i=null,a=``)=>{an(e,i,a,()=>{si(e,{onSkinChange:t,onRerender:n,onClearLocalCache:r,onOpenModule:o}),n?.({preserveScroll:!0})})};typeof e._btuUnsubUpdater==`function`&&(e._btuUnsubUpdater(),e._btuUnsubUpdater=null),e._btuUnsubUpdater=i(t=>{!e.isConnected||!E?.isConnected?(e._btuUnsubUpdater?.(),e._btuUnsubUpdater=null):D(t)});let k=({prevNativeTheme:e=``,anchorEl:n=null,anchorSelector:r=``}={})=>{nt({syncNative:!0,prevNativeTheme:e,onThemeReady:()=>t?.()}),t?.(),O(n,r)};for(let n of e.querySelectorAll(`[data-fx-level]`))n.addEventListener(`click`,()=>{M(`fxLevel`,n.dataset.fxLevel),P(u.id),t?.(),on(n,`[data-fx-level]`)});for(let n of e.querySelectorAll(`[data-skin-variant-opt]`))n.addEventListener(`click`,()=>{let e=n.dataset.skinVariantOpt,r=`[data-skin-variant-opt="${e}"]`;j(u.id,{variant:e}),u.capabilities?.reader&&s.skinScope!==`shell`?k({anchorEl:n,anchorSelector:r}):(P(u.id),t?.(),O(n,r))});for(let n of e.querySelectorAll(`[data-skin-fx-opt]`))n.addEventListener(`click`,()=>{let e=n.dataset.skinFxOpt;j(u.id,{fx:e}),P(u.id),t?.(),O(n,`[data-skin-fx-opt="${e}"]`)});e.querySelector(`.st-skin-export-native`)?.addEventListener(`click`,async()=>{let e=await et({skinId:u.id});e?.ok?globalThis.toastr?.success?.(`已保存独立酒馆主题「${e.name}」`):globalThis.toastr?.warning?.(e?.reason||`导出酒馆主题失败`)});for(let t of e.querySelectorAll(`[data-skin]`))t.addEventListener(`click`,()=>{let e=t.dataset.skin,n=st(e,{includeLocked:!0});n?.locked?globalThis.toastr?.info?.(n.lockedReason||`该主题尚未完成，敬请期待`):(M(`skin`,e),k({anchorEl:t,anchorSelector:`[data-skin="${e}"]`}))});for(let t of e.querySelectorAll(`[data-skin-scope]`))t.addEventListener(`click`,()=>{let e=t.dataset.skinScope;M(`skinScope`,e),k({anchorEl:t,anchorSelector:`[data-skin-scope="${e}"]`})});if(_){let n=sn(u.controls),r=new Map(n.map(e=>[e.key,e]));for(let t of e.querySelectorAll(`.st-skin-adv-group[data-skin-group-id]`))t.addEventListener(`toggle`,()=>{let e=t.dataset.skinGroupId;e&&(t.open?nn.add(e):nn.delete(e))});let i=t=>{let n=or(u,t),r=e.querySelector(`.st-skin-card[data-skin='${u.id}'] .st-skin-preview`);r instanceof HTMLElement&&(r.style.setProperty(`--pv-bg`,n.bg||`#232630`),r.style.setProperty(`--pv-card`,n.card||`#ffffff`),r.style.setProperty(`--pv-accent`,n.accent||`#4e94ff`))};for(let n of e.querySelectorAll(`[data-skin-swatch-key]`))n.addEventListener(`click`,()=>{let e=n.dataset.skinSwatchKey,i=n.dataset.skinSwatchId,a=r.get(e)?.items?.find(e=>e.id===i);if(!a)return;let o=a.patch&&typeof a.patch==`object`?{[e]:a.id,...a.patch}:{[e]:a.id};j(u.id,o),P(u.id),t?.(),O(n,`[data-skin-swatch-key="${e}"][data-skin-swatch-id="${i}"]`)});for(let n of e.querySelectorAll(`[data-skin-seg-key]`))n.addEventListener(`click`,()=>{let e=n.dataset.skinSegKey,i=n.dataset.skinSegVal,a=`[data-skin-seg-key="${e}"][data-skin-seg-val="${i}"]`,s=r.get(e),c=s?.options?.find(e=>e.value===i),l=typeof s?.onChangePatch==`function`?s.onChangePatch(i,d):null;if(j(u.id,{[e]:i,...l||null}),s?.syncNative&&u.capabilities?.reader)k({anchorEl:n,anchorSelector:a});else{if(P(u.id),t?.(),c?.openModule&&typeof o==`function`){o(c.openModule);return}O(n,a)}});for(let n of e.querySelectorAll(`.st-skin-color-input`)){let a=n.dataset.skinColorKey,o=r.get(a),s=e.querySelector(`[data-skin-color-hex='${a}']`),c=e=>{let t=typeof o?.onChangePatch==`function`?o.onChangePatch(e,it(u.id)):null;return{[a]:e,...t||null}};n.addEventListener(`input`,()=>{let t=String(n.value||``).toLowerCase();s&&(s.textContent=t.toUpperCase());let r=c(t),a=y(u,{...it(u.id),...r});P(u.id,a),i(a);for(let t of e.querySelectorAll(`.st-skin-swatch.is-active`))r.preset&&t.dataset.skinSwatchId!==r.preset&&(t.classList.remove(`is-active`),t.setAttribute(`aria-pressed`,`false`))}),n.addEventListener(`change`,()=>{let e=String(n.value||``).toLowerCase();j(u.id,c(e)),P(u.id),t?.(),O(n,`.st-skin-color-input[data-skin-color-key="${a}"]`)})}for(let n of e.querySelectorAll(`.st-skin-range-input`)){let r=n.dataset.skinRangeKey,a=n.dataset.skinRangeUnit||``,o=e.querySelector(`[data-skin-range-val='${r}']`);n.addEventListener(`input`,()=>{let e=Number(n.value);o&&(o.textContent=`${e}${a}`);let t=y(u,{...it(u.id),[r]:e});P(u.id,t),i(t)}),n.addEventListener(`change`,()=>{j(u.id,{[r]:Number(n.value)}),P(u.id),t?.()})}for(let n of e.querySelectorAll(`.st-skin-toggle-input`))n.addEventListener(`change`,()=>{let e=n.dataset.skinToggleKey;j(u.id,{[e]:n.checked}),P(u.id),t?.()});e.querySelector(`.st-skin-opts-reset`)?.addEventListener(`click`,e=>{let n=e.currentTarget;ue(u.id),u.capabilities?.reader?k({anchorEl:n?.closest(`.st-skin-opts-box`)||n,anchorSelector:`.st-skin-opts-box`}):(P(u.id),t?.(),O(n?.closest(`.st-skin-opts-box`)||n,`.st-skin-opts-box`))})}for(let t of e.querySelectorAll(`[data-view]`))t.addEventListener(`click`,()=>{M(`view`,t.dataset.view),on(t,`[data-view]`)});for(let t of e.querySelectorAll(`[data-click]`))t.addEventListener(`click`,()=>{M(`clickAction`,t.dataset.click),on(t,`[data-click]`)});for(let t of e.querySelectorAll(`[data-mob-toolbar]`))t.addEventListener(`click`,()=>{M(`shelfMobToolbarMode`,t.dataset.mobToolbar),on(t,`[data-mob-toolbar]`)});for(let t of e.querySelectorAll(`[data-wiview]`))t.addEventListener(`click`,()=>{M(`wiBookView`,t.dataset.wiview),on(t,`[data-wiview]`)});let A=e.querySelector(`.st-set-width-pc`),se=e.querySelector(`.st-val-pc`);A?.addEventListener(`input`,()=>{let e=Number(A.value);se.textContent=`${e}px`,M(`cardWidthDesktop`,e)});let ce=e.querySelector(`.st-set-width-mob`),de=e.querySelector(`.st-val-mob`);ce?.addEventListener(`input`,()=>{let e=Number(ce.value);de.textContent=`${e}px`,M(`cardWidthMobile`,e)}),e.querySelector(`.st-set-sync-theme-chrome`)?.addEventListener(`change`,e=>M(`syncThemeChrome`,e.target.checked)),e.querySelector(`.st-set-badge`)?.addEventListener(`change`,e=>M(`showBadge`,e.target.checked)),e.querySelector(`.st-set-time`)?.addEventListener(`change`,e=>M(`showTime`,e.target.checked)),e.querySelector(`.st-set-wi-hide-bound`)?.addEventListener(`change`,e=>M(`wiHideBound`,e.target.checked)),e.querySelector(`.st-set-wi-group-pos`)?.addEventListener(`change`,e=>M(`wiGroupByPos`,e.target.checked)),e.querySelector(`.st-set-wi-expand-default`)?.addEventListener(`change`,e=>M(`wiExpandContentByDefault`,e.target.checked)),e.querySelector(`.st-set-manage-floats`)?.addEventListener(`change`,e=>M(`manageFloatingWidgets`,e.target.checked)),e.querySelector(`.st-set-exp-batch-importer`)?.addEventListener(`change`,e=>M(`experimentalBatchImporter`,e.target.checked)),e.querySelector(`.st-set-exp-fast-blur`)?.addEventListener(`change`,e=>{M(`experimentalFastBlur`,e.target.checked),O(e.currentTarget,`.st-set-exp-fast-blur`)});let tt=e.querySelector(`.st-set-fast-blur-strength`),rt=e.querySelector(`.st-val-fast-blur`);tt?.addEventListener(`input`,()=>{let e=le(tt.value);rt&&(rt.textContent=`${e}px`),h({enabled:!0,radius:e})}),tt?.addEventListener(`change`,()=>{M(`fastBlurStrength`,le(tt.value))})}var ci=`st-workspace`,li=`better-tavern-ui:ws-drawer-collapsed:v1`,ui={"st-ws-favorites":{title:`收藏`,icon:`fa-solid fa-star`,mode:`favorites`},worldinfo:{title:`世界书`,icon:`fa-solid fa-book-atlas`,mode:`custom-wi`},"ai-config-button":{title:`AI 响应配置`,icon:`fa-solid fa-sliders`,mode:`ai-config`},"sys-settings-button":{title:`API 连接`,icon:`fa-solid fa-plug`,mode:`generic`},"advanced-formatting-button":{title:`AI 回复格式化`,icon:`fa-solid fa-font`,mode:`formatting`},"user-settings-button":{title:`用户设置`,icon:`fa-solid fa-user-cog`,mode:`user-settings`},"backgrounds-button":{title:`背景图片`,icon:`fa-solid fa-panorama`,mode:`generic`},"extensions-settings-button":{title:`扩展程序`,icon:`fa-solid fa-cubes`,mode:`extensions`},"persona-management-button":{title:`用户设定`,icon:`fa-solid fa-face-smile`,mode:`generic`},rightNavHolder:{title:`角色管理`,icon:`fa-solid fa-address-card`,mode:`generic`},"st-ui-settings":{title:`界面设置`,icon:`fa-solid fa-gear`,mode:`custom-settings`}},di={worldinfo:`世界书 Lorebook 词条 全局激活 扫描 递归 绑定`,"WI-SP-button":`世界书 全局设置 扫描深度 预算 token 递归`,"ai-config-button":`AI 响应配置 预设 温度 Temperature 采样 提示词 Prompt Manager Logit Bias 流式`,"sys-settings-button":`API 连接 OpenAI Claude Gemini DeepSeek NovelAI Text Completion 密钥 模型 Endpoint`,"advanced-formatting-button":`AI 回复格式化 上下文 Context Instruct 指令 系统提示词 推理 Tokenizer 停止词`,"user-settings-button":`用户设置 UI 主题 美化 自定义 CSS 快捷键 表情包 字体`,"backgrounds-button":`背景图片 壁纸 上传 背景适配`,"extensions-settings-button":`扩展程序 插件 图像描述 Caption 总结 Summarize Agent Regex 正则 Quick Reply 快速回复 TTS`,"persona-management-button":`用户设定 Persona 人设 头像 简介 绑定`,rightNavHolder:`角色管理 角色卡 编辑 描述 开场白 群聊`,"st-ui-settings":`界面设置 皮肤 主题 极简 玻璃 液态玻璃 纸质 文库纸 暮色纸 书架 卡片 宽度 手机端工具栏 下滑隐藏 按键收起 始终显示 平铺 分页 收藏 目录 大纲 边栏 自动展开 手机 阅读页 顶栏 单栏 双栏 整合 折叠 排序 贴边按钮 耳标 布局 横向 纵向 双击 单击 防误触 实验性 悬浮按钮 批量导入 更好的模糊 模糊 缓存 清除 清理 存储 恢复默认 重置`},ea=[`st-ws-hosted`,`st-ws-mode-ext`,`st-ws-mode-user-settings`,`st-ws-mode-formatting`,`st-ws-mode-ai-config`,`st-ws-mode-flat`,`st-ws-mode-tt-assistant`,`st-ws-sec-block`,`st-ws-stack-cols`,`st-ws-anchor-flash`,`st-ws-paged-hidden`,`st-ws-ext-flat-cols`,`st-ws-order-parent`,`st-ws-order-item`,`st-ws-block-hidden`,`st-ws-sec-collapsed`],R=null,ta=null,z=null,na=new Map;function ra(){if(z)return z;try{let e=localStorage.getItem(li),t=e?JSON.parse(e):null;z=t&&typeof t==`object`&&!Array.isArray(t)?t:{}}catch{z={}}return z}function ia(){if(z)try{localStorage.setItem(li,JSON.stringify(z))}catch{}}function aa(){z={};try{localStorage.removeItem(li)}catch{}}function oa(e,t,n=0){let r=t.id||``,i=t.parentElement&&t.parentElement.id&&t.parentElement.id!==`extensions_settings`&&t.parentElement.id!==`extensions_settings2`?t.parentElement.id:``,a=Y(t,`drawer-${n}`);return`${e||`ws`}::${r||i||a}`}function sa(t){if(!e(t))return null;let n=t.querySelector(`:scope > .inline-drawer-content`),r=[...t.querySelectorAll(`.inline-drawer-toggle`)].find(e=>e.closest(`.inline-drawer`)===t);return{content:n,toggle:r,icon:r?.matches(`.inline-drawer-icon`)?r:r?.querySelector(`.inline-drawer-icon`)}}function ca(t){if(!e(t))return!1;let n=sa(t);if(!n)return!1;if(e(n.icon)&&typeof R?.isInlineDrawerOpen==`function`)try{return!!R.isInlineDrawerOpen(t)}catch{}return n.icon?.classList.contains(`up`)?!0:n.icon?.classList.contains(`down`)?!1:e(n.content)?getComputedStyle(n.content).display!==`none`:!1}function B(t,n){if(!e(t))return;let r=!!n,i=sa(t);if(i){if(e(i.icon)&&typeof R?.setInlineDrawerOpen==`function`)try{!!R.isInlineDrawerOpen?.(t)!==r&&R.setInlineDrawerOpen(t,r);return}catch{}e(i.icon)&&(i.icon.classList.toggle(`up`,r),i.icon.classList.toggle(`down`,!r),i.icon.classList.contains(`fa-circle-chevron-down`)||i.icon.classList.contains(`fa-circle-chevron-up`))&&(i.icon.classList.toggle(`fa-circle-chevron-up`,r),i.icon.classList.toggle(`fa-circle-chevron-down`,!r)),e(i.content)&&(i.content.style.display=r?`block`:`none`)}}function la(){try{let e=window.TauriTavernAndroidSystemUiBridge;if(typeof e?.isImmersiveFullscreenEnabled==`function`)return!!e.isImmersiveFullscreenEnabled()}catch{}return!1}function ua(){document.body.classList.toggle(`st-mob-fullscreen`,la())}function da(e,t){let n=globalThis.__TAURITAVERN_PANEL_RUNTIME__,r=e?.dataset?.ttRuntimeSlotId;if(n&&r&&e?.isConnected)try{n.setVisible?.(r,!!t),t&&n.reconcile?.()}catch{}}function eo(e,t){if(e){if(typeof R?.setTopLevelDrawerOpen==`function`)try{R.setTopLevelDrawerOpen(e,!!t);return}catch{}e.classList.toggle(`openDrawer`,!!t),e.classList.toggle(`closedDrawer`,!t),t&&e.style.display===`none`&&e.style.removeProperty(`display`)}}var V={mounted:!1,root:null,els:null,activeModule:null,hosted:null,subItems:[],activeSubId:null,activeFavKey:null,subQuery:``,organizing:!1,hiddenSecOpen:!1,favPickerOpen:!1,favPickerTab:`quick`,favPickerQuery:``,suppressSubClickUntil:0,ctxMenuEl:null,scrollSpyRaf:0,scrollSpyLockUntil:0,refreshAnchorsTimer:0,hostedObserver:null,onStateChange:null,onMountWorldInfo:null,onUnmountWorldInfo:null,onSkinChange:null,getQuickTools:null,triggerQuickTool:null,outsidePointerHandler:null,escHandler:null,unsubPrefs:null,unsubFavs:null,unbindSwipe:null},to={"st-quick-tt":{title:`TT 工具`,icon:`fa-solid fa-bolt`,mode:`quick-tool`},"st-quick-community":{title:`插件菜单`,icon:`fa-solid fa-wand-magic-sparkles`,mode:`quick-tool`},"st-quick-topbar":{title:`顶栏插件`,icon:`fa-solid fa-puzzle-piece`,mode:`quick-tool`}};function H(e){if(ui[e])return ui[e];if(to[e])return to[e];let t=document.getElementById(e),n=t?.querySelector(`:scope > .drawer-toggle .drawer-icon`);return{title:n?.getAttribute(`title`)||t?.querySelector(`:scope > .drawer-toggle`)?.getAttribute(`title`)||e,icon:[...n?.classList??[]].filter(e=>e.startsWith(`fa-`)).join(` `)||`fa-solid fa-puzzle-piece`,mode:`generic`}}function no(){let e=document.getElementById(`top-settings-holder`),t=[];if(N().showWorkspaceFavorites!==!1&&t.push({id:l,...ui[l]}),e)for(let n of e.querySelectorAll(`:scope > .drawer`)){let e=n.id;e&&o.has(e)&&(e===`WI-SP-button`?t.push({id:`worldinfo`,...ui.worldinfo}):t.push({id:e,...H(e)}))}return t.push({id:`st-ui-settings`,...ui[`st-ui-settings`]}),t}function ro(e){if(!e)return;v(e),e.classList.remove(...ea),delete e.dataset.btuSecTitle;let t=ea.map(e=>`.${e}`).join(`,`);for(let n of e.querySelectorAll(t))n.classList.remove(...ea),n.style.removeProperty(`--btu-ws-order`);for(let t of e.querySelectorAll(`[data-btu-drawer-key]`))delete t.dataset.btuDrawerKey;for(let t of e.querySelectorAll(`[data-btu-sec-title]`))delete t.dataset.btuSecTitle}function U(){return N().wsLayoutMode===`paged`?`paged`:`scroll`}function io(){let e=V.els?.stage;if(e){e.classList.remove(`is-paged-mode`);for(let t of e.querySelectorAll(`.st-ws-paged-hidden`))t.classList.remove(`st-ws-paged-hidden`)}}function ao(t,n){let r=n;for(;r&&r!==t&&r.parentElement;){let t=r.parentElement;for(let n of[...t.children])n!==r&&e(n)&&n.classList.add(`st-ws-paged-hidden`);r=t}}function oo(e){let t=V.subItems.findIndex(t=>t.id===e);if(t<0)return V.subItems[0]||null;if(V.subItems[t].kind!==`anchor-sub`)return V.subItems[t];for(let e=t-1;e>=0;e--)if(V.subItems[e].kind!==`anchor-sub`)return V.subItems[e];return V.subItems[t]}function so(t){if(!e(t))return;let n=t,r=V.hosted?.node||V.els?.stage;for(;n&&(!r||r.contains(n)||n===r)&&(A(n,`DETAILS`)&&!n.open&&(n.open=!0),n.classList?.contains(`inline-drawer`)&&B(n,!0),n!==r);)n=n.parentElement}function co(t=V.activeSubId){let n=V.els?.stage;if(!n||V.activeModule===`st-ws-favorites`||(io(),!(U()===`paged`&&V.subItems.length>1)))return;let r=V.subItems.find(e=>e.id===t)||V.subItems[0];if(!r)return;let i=oo(r.id)||r;if(V.activeModule===`st-ui-settings`){n.classList.add(`is-paged-mode`);let e=r.el?.closest?.(`.st-set-card`)||i.el||r.el;for(let t of n.querySelectorAll(`.st-set-card`))t!==e&&t.classList.add(`st-ws-paged-hidden`);return}let a=V.hosted?.node;if(!a||a.classList.contains(`st-ws-mode-tt-assistant`))return;n.classList.add(`is-paged-mode`);let o=V.hosted.mode;if(so(r.el),o===`user-settings`){let t=a.querySelector(`#user-settings-block-content`),n=[a.querySelector(`#UI-Theme-Block`),a.querySelector(`#UI-Customization`),a.querySelector(`#power-user-options-block`)].filter(Boolean),o=[...a.children].filter(n=>e(n)&&n!==t);if(i.id===`us-top`)t&&t.classList.add(`st-ws-paged-hidden`);else{for(let e of o)e.classList.add(`st-ws-paged-hidden`);let e=n.find(e=>e===r.el||e.contains(r.el)||e===i.el)||n[0];for(let t of n)t!==e&&t.classList.add(`st-ws-paged-hidden`)}return}if(o===`formatting`){let e=[a.querySelector(`#ContextSettings`),a.querySelector(`#InstructSettingsColumn`),a.querySelector(`#SystemPromptColumn`)].filter(Boolean);if(r.kind!==`tt-assistant`){let t=e.find(e=>e===r.el||e.contains(r.el)||e===i.el)||e[0];for(let n of e)n!==t&&n.classList.add(`st-ws-paged-hidden`)}return}if(o===`extensions`){let t=a.querySelector(`#extensions_settings`),n=a.querySelector(`#extensions_settings2`),r=t?.parentElement&&t.parentElement!==a?t.parentElement:null,o=[...a.children].filter(i=>e(i)&&i!==r&&i!==t&&i!==n),s=q(i.el);if(i.id===`__top__`)r?r.classList.add(`st-ws-paged-hidden`):(t?.classList.add(`st-ws-paged-hidden`),n?.classList.add(`st-ws-paged-hidden`));else if(e(s)&&a.contains(s)){for(let e of o)e.classList.add(`st-ws-paged-hidden`);ao(a,s);let t=s.classList.contains(`inline-drawer`)?s:s.querySelector(`:scope > .inline-drawer`)||s.querySelector(`.inline-drawer`);e(t)&&B(t,!0)}return}let s=q(i.el),c=t=>e(t)&&(t.matches(`.inline-drawer, details, .st-ws-sec-block, .st-set-card`)||t.id===`completion_prompt_manager`||!t.matches(`h3, h4, .standoutHeader, .title_restorable`));if(i.id===`__top__`||i.kind===`anchor-top`)for(let e of V.subItems)e.kind!==`anchor-sub`&&e.id!==i.id&&e.el&&e.el!==a&&c(e.el)&&(e.el.contains(s||a)||e.el.classList.add(`st-ws-paged-hidden`));else if(e(s)&&a.contains(s)){if(c(s))ao(a,s);else for(let t of a.querySelectorAll(`.inline-drawer, details, .st-ws-sec-block, #completion_prompt_manager`))e(t)&&!t.contains(s)&&t.classList.add(`st-ws-paged-hidden`);s.classList.contains(`inline-drawer`)&&B(s,!0)}}function W(e){let t=V.els;if(!t?.mobMoreMenu||!t?.mobMoreBtn)return;let n=!!e&&!t.mobMoreWrap?.hidden;t.mobMoreMenu.hidden=!n,t.mobMoreBtn.classList.toggle(`is-open`,n),t.mobMoreBtn.setAttribute(`aria-expanded`,n?`true`:`false`)}function lo(){let e=V.els;if(!e?.mobMoreWrap)return;let t=!!(e.layoutToggle&&!e.layoutToggle.hidden||e.expandToggle&&!e.expandToggle.hidden);e.mobMoreWrap.hidden=!t,t||W(!1)}function uo(){let e=V.els?.layoutToggle;if(!e)return;let t=V.subItems.length>1&&V.activeModule!==`worldinfo`&&V.activeModule!==`st-ws-favorites`;e.hidden=!t;let n=U()===`paged`;t&&(e.classList.toggle(`is-active`,n),e.title=n?`切换为平铺滚动`:`切换为分页浏览`,e.innerHTML=n?`<i class="fa-solid fa-bars-staggered"></i><span>平铺</span>`:`<i class="fa-regular fa-clone"></i><span>分页</span>`);let r=V.els?.mobMoreLayout;r&&(r.hidden=!t,t&&(r.classList.toggle(`is-active`,n),r.innerHTML=n?`<i class="fa-solid fa-bars-staggered"></i><span>切换为平铺滚动</span>`:`<i class="fa-regular fa-clone"></i><span>切换为分页浏览</span>`)),V.els?.mobMoreBtn?.classList.toggle(`has-active`,t&&n),lo()}function es(){let t=V.els?.stage;if(!t||V.activeModule===`worldinfo`)return{drawers:[],details:[]};let n=V.hosted?.node||t,r=K(n,!0);return{drawers:[...n.querySelectorAll(`.inline-drawer`)].filter(t=>!e(t)||t.closest(`.st-ws-paged-hidden`)||!K(t,r)?!1:!!sa(t)?.toggle),details:[...n.querySelectorAll(`details`)].filter(e=>!A(e,`DETAILS`)||e.closest(`.st-ws-paged-hidden`)||!K(e,r)?!1:!!e.querySelector(`:scope > summary`))}}function G(){let e=V.els?.expandToggle;if(!e)return;let t=V.els?.mobMoreExpand;if(V.activeModule===`worldinfo`){e.hidden=!0,t&&(t.hidden=!0),lo();return}let{drawers:n,details:r}=es(),i=n.length+r.length;if(e.hidden=i===0,t&&(t.hidden=i===0),i===0){lo();return}let a=0;for(let e of n)ca(e)||(a+=1);for(let e of r)e.open||(a+=1);let o=a===0;e.classList.toggle(`is-active`,o),e.title=o?`全部折叠`:`全部展开`,e.innerHTML=o?`<i class="fa-solid fa-angles-up"></i><span>折叠</span>`:`<i class="fa-solid fa-angles-down"></i><span>展开</span>`,t&&(t.classList.toggle(`is-active`,o),t.innerHTML=o?`<i class="fa-solid fa-angles-up"></i><span>全部折叠</span>`:`<i class="fa-solid fa-angles-down"></i><span>全部展开</span>`),lo()}function ts(){let{drawers:e,details:t}=es();if(e.length+t.length===0)return;let n=e.some(e=>!ca(e))||t.some(e=>!e.open),r=ra(),i=!1;for(let t of e){B(t,n);let e=t.dataset.btuDrawerKey;e&&(n?Object.hasOwn(r,e)&&(delete r[e],i=!0):(r[e]=!0,i=!0))}for(let e of t)e.open=n;i&&ia(),G(),V.hosted?.node?ol():dc()}function ns(t){if(!e(t))return!0;let n=t.tagName.toUpperCase();if([`TEMPLATE`,`SCRIPT`,`STYLE`,`LINK`,`META`,`BR`,`HR`].includes(n)||t.hidden||/_template$/i.test(t.id||``)||t.style.display===`none`)return!0;let r=getComputedStyle(t);return r.display===`none`||r.visibility===`hidden`||t.children.length===0&&t.textContent.trim().length===0}function K(t,n=!0){if(!e(t)||ns(t))return!1;if(!n||t.getClientRects().length>0)return!0;if(getComputedStyle(t).display!==`contents`)return!1;for(let n of t.children)if(e(n)&&K(n,!0))return!0;return!1}function q(t){if(!e(t))return t;let n=t,r=0;for(;e(n)&&r<5&&getComputedStyle(n).display===`contents`;){let t=[...n.children].find(t=>e(t)&&!ns(t)&&t.classList.contains(`inline-drawer`))||[...n.children].find(t=>e(t)&&!ns(t)&&(t.getClientRects().length>0||getComputedStyle(t).display===`contents`));if(!t)break;n=t,r+=1}return n}function rs(t){let n=q(t);return e(n)?n.getBoundingClientRect():{top:0,bottom:0,left:0,right:0}}function J(t,n=36){if(!e(t))return``;let r=t.cloneNode(!0);if(e(r))for(let e of r.querySelectorAll(`.inline-drawer-content, .inline-drawer-icon, button, .menu_button, .right_menu_button, .notes-link, .fa, i, svg, select, input, textarea`))e.remove();let i=String(r.textContent??``).replace(/\s+/g,` `).replace(/[:：]\s*$/,``).trim();return i||(i=String(t.textContent??``).replace(/\s+/g,` `).replace(/[:：]\s*$/,``).trim()),i?i.slice(0,n):``}function is(t,n=36){if(!e(t))return``;let r=[t.querySelector(`b`),t.querySelector(`strong`),t.querySelector(`h3, h4`),t.querySelector(`span:not(.inline-drawer-icon)`),t];for(let e of r){if(!e)continue;let t=J(e,n);if(t)return t}return``}function Y(t,n=`未命名分组`){if(!e(t))return n;let r=t.querySelector(`:scope > .inline-drawer-toggle`);if(r){let e=is(r,36);if(e)return e}let i=[t.querySelector(`:scope > summary`),t.querySelector(`:scope > .st-set-card-head .st-set-card-h`),t.querySelector(`.st-set-card-h`),t.querySelector(`.st-modern-card-title`),t.querySelector(`:scope > .standoutHeader, :scope > .title_restorable`),t.querySelector(`:scope > h3, :scope > h4`)];for(let e of i){if(!e)continue;let t=J(e,36);if(t)return t}let a=t.querySelector(`.inline-drawer-toggle`);if(a&&a!==r){let e=is(a,36);if(e)return e}let o=[t.querySelector(`summary`),t.querySelector(`.standoutHeader, h3, h4`)];for(let e of o){if(!e)continue;let t=J(e,36);if(t)return t}return n}function as(){if(clearTimeout(V.refreshAnchorsTimer),V.refreshAnchorsTimer=0,V.hostedObserver&&(V.hostedObserver.disconnect(),V.hostedObserver=null),V.scrollSpyRaf&&(cancelAnimationFrame(V.scrollSpyRaf),V.scrollSpyRaf=0),V.activeModule===`worldinfo`&&V.onUnmountWorldInfo?.(),V.hosted){let{node:e,origParent:t,origNextSibling:n,iconEl:r,wasPinned:i}=V.hosted;ro(e),i||e.classList.remove(`pinnedOpen`),t&&(n&&n.parentElement===t?t.insertBefore(e,n):t.appendChild(e)),eo(e,!1),da(e,!1),r&&(r.classList.remove(`openIcon`),r.classList.add(`closedIcon`)),V.hosted=null}V.els&&(V.els.stage.innerHTML=``,V.els.stage.classList.remove(`is-worldinfo`,`is-custom`,`is-tt-assistant`),V.els.mobTabs&&delete V.els.mobTabs.dataset.btuTabSig),V.subItems=[],V.activeSubId=null,V.subQuery=``}function os(t,n=K(t,!0)){return e(t)?[...t.querySelectorAll(`.inline-drawer`)].filter(e=>{if(!K(e,n))return!1;let r=e.parentElement?.closest(`.inline-drawer`);if(r&&t.contains(r))return!1;let i=sa(e);return!!(i?.toggle&&J(i.toggle))}):[]}function X(e,t,{onlyNew:n=!1}={}){let r=os(e),i=ra();r.forEach((e,r)=>{if(n&&e.dataset.btuDrawerKey)return;let a=oa(t,e,r);e.dataset.btuDrawerKey=a,B(e,i[a]!==!0)})}function ss(t,{scopeVisible:n=!0,parentLabel:r=``,maxItems:i=24}={}){if(!e(t))return[];let a=[],o=new Set,s=new Set;r&&s.add(r.toLowerCase());let c=(t.classList.contains(`inline-drawer`)?sa(t):null)?.toggle||null,l=t.querySelectorAll(`.inline-drawer, details, .standoutHeader, .title_restorable, .st-set-subhead, h3, h4`);for(let r of l){if(a.length>=i)break;if(!e(r)||r===t||o.has(r)||!K(r,n)||c&&c.contains(r))continue;let l=r.closest(`.inline-drawer`);if(l&&l!==t&&t.contains(l)){if(r!==l)continue;let e=l.parentElement?.closest(`.inline-drawer`);if(e&&e!==t&&t.contains(e))continue}if(r.closest(`button, .menu_button, .right_menu_button, .popup, .st-set-card-head`)||r.classList.contains(`inline-drawer-toggle`))continue;if(!r.classList.contains(`inline-drawer`)){let e=r.closest(`.inline-drawer-toggle`);if(e&&e!==c)continue}let u=r.matches(`h3, h4`)?r.closest(`.standoutHeader, .title_restorable`):null;if(u&&t.contains(u)&&o.has(u)||!r.matches(`.inline-drawer, details, .standoutHeader, .st-set-subhead`)&&r.closest(`.range-block-range`))continue;let d=q(r),f=``;if(r.classList.contains(`inline-drawer`)){let e=sa(r);if(!e?.toggle)continue;f=J(e.toggle,36)}else if(A(r,`DETAILS`)){let e=r.querySelector(`:scope > summary`);if(!e||!K(e,n))continue;f=J(e,36)}else f=J(r,36);if(!f)continue;let p=f.toLowerCase();s.has(p)||(o.add(r),u&&o.add(u),s.add(p),a.push({label:f,el:d}))}return a}function cs(e,{id:t,label:n,kind:r=`anchor`,el:i,scopeVisible:a=!0,withSubs:o=!0}){let s=q(i);e.push({primary:{id:t,label:n,kind:r,el:s},subs:o?ss(s,{scopeVisible:a,parentLabel:n}).map((e,n)=>({id:`${t}-sub-${n}`,label:e.label,kind:`anchor-sub`,el:e.el})):[]})}function ls(e,t,n=!0){t.length>1&&n&&t.sort((e,t)=>rs(e.primary.el).top-rs(t.primary.el).top);let r=e?[e]:[];for(let e of t)r.push(e.primary,...e.subs);return r}function us(t,n=K(t,!0)){let r=[],i=t.querySelector(`#UI-Theme-Block`),a=t.querySelector(`#UI-Customization`),o=t.querySelector(`#power-user-options-block`),s=t.querySelector(`#user-settings-block-content`),c=[...t.children].filter(t=>e(t)&&t!==s&&K(t,n));if(c.length>0){let e=!!t.querySelector(`#tauritavern_settings_button`);r.push({id:`us-top`,label:e?`TauriTavern 设置与语言`:`语言、账号与搜索`,kind:`anchor-top`,el:c[0]})}let l=[{el:i,id:`us-theme`,label:`UI 主题与外观`},{el:a,id:`us-char`,label:`角色与其他设置`},{el:o,id:`us-chat`,label:`聊天与消息处理`}];for(let e of l)e.el&&K(e.el,n)&&(e.el.classList.add(`st-ws-sec-block`),e.el.dataset.btuSecTitle=e.label,r.push({id:e.id,label:e.label,kind:`anchor`,el:e.el}),ss(e.el,{scopeVisible:n,parentLabel:e.label}).forEach((t,n)=>{r.push({id:`${e.id}-d${n}`,label:t.label,kind:`anchor-sub`,el:t.el})}));return r}function ds(e,t=K(e,!0)){let n=[],r=e.querySelector(`:scope > #tt-assistant`);r&&n.push({id:`af-tt-assistant`,label:`应用助手 (TauriTavern)`,kind:`tt-assistant`,el:r});let i=[{el:e.querySelector(`#ContextSettings`),id:`af-ctx`,label:`上下文模板`},{el:e.querySelector(`#InstructSettingsColumn`),id:`af-inst`,label:`指令模式`},{el:e.querySelector(`#SystemPromptColumn`),id:`af-sys`,label:`系统提示词与停止词`}];i[0].el&&i[0].el.parentElement?.classList.add(`st-ws-stack-cols`);for(let e of i)e.el&&K(e.el,t)&&(e.el.classList.add(`st-ws-sec-block`),e.el.dataset.btuSecTitle=e.label,n.push({id:e.id,label:e.label,kind:`anchor`,el:e.el}),ss(e.el,{scopeVisible:t,parentLabel:e.label}).forEach((t,r)=>{n.push({id:`${e.id}-sub${r}`,label:t.label,kind:`anchor-sub`,el:t.el})}));return n}function ec(t,n=K(t,!0)){let r={id:`__top__`,label:`预设与采样参数`,kind:`anchor-top`,el:t},i=[],a=new Set,o=new Set([`预设与采样参数`]);os(t,n).forEach((e,t)=>{let r=Y(e,`高级参数 ${t+1}`);a.add(e),o.add(r.toLowerCase()),cs(i,{id:`ai-sec-${t}`,label:r,el:e,scopeVisible:n})});let s=t.querySelector(`#completion_prompt_manager`);e(s)&&K(s,n)&&(s.classList.add(`st-ws-sec-block`),s.dataset.btuSecTitle=`提示词列表`,a.add(s),o.add(`提示词列表`),cs(i,{id:`ai-prompts`,label:`提示词列表`,el:s,scopeVisible:n,withSubs:!1}));let c=t.querySelectorAll(`h4, .standoutHeader`),l=0;for(let t of c){if(!e(t)||!K(t,n)||t.closest(`.inline-drawer, #respective-presets-block, #completion_prompt_manager, #range_block_openai, button, .menu_button, .range-block-range`))continue;let r=J(t,36);r&&!o.has(r.toLowerCase())&&(a.has(t)||(a.add(t),o.add(r.toLowerCase()),cs(i,{id:`ai-blk-${++l}`,label:r,el:t,scopeVisible:n,withSubs:!1})))}return ls(r,i,n)}function tc(e,t=K(e,!0)){let n={id:`__top__`,label:`扩展管理与总览`,kind:`anchor-top`,el:e},r=[e.querySelector(`#extensions_settings`),e.querySelector(`#extensions_settings2`)].filter(Boolean);r[0]?.parentElement&&r[0].parentElement!==e&&r[0].parentElement.classList.add(`st-ws-stack-cols`);let i=[],a=new Set,o=0;for(let e of r)if(K(e,t))for(let n of[...e.children]){if(!K(n,t))continue;let e=[...n.children].filter(e=>K(e,t)&&(e.classList.contains(`inline-drawer`)||!!e.querySelector(`:scope > .inline-drawer`)));if((n.classList.contains(`extension_container`)||n.hasAttribute(`script_id`))&&e.length>1)for(let n of e){let e=q(n),r=Y(e,``)||Y(n,``);if(!r)continue;let s=r.toLowerCase();a.has(s)||(a.add(s),cs(i,{id:`ext-${++o}`,label:r,el:e,scopeVisible:t}))}else{let e=q(n),r=Y(e,``)||Y(n,``);if(!r)continue;let s=r.toLowerCase();if(a.has(s))continue;a.add(s),cs(i,{id:`ext-${++o}`,label:r,el:e,scopeVisible:t})}}let s=[n];for(let e of i)s.push(e.primary,...e.subs);return s}function nc(t,n){let r=t?.parentElement;return!e(r)||r===n||!n.contains(r)||r.matches(`form, .drawer-content, .flexFlowColumn.drawer-content`)?t:r.classList.contains(`inline-drawer`)||r.classList.contains(`st-set-card`)||r.querySelectorAll(`:scope > h3, :scope > h4, :scope > .standoutHeader, :scope > .inline-drawer`).length===1&&r.children.length<=6?r:t}function rc(t,n,r=K(t,!0)){let i={id:`__top__`,label:n,kind:`anchor-top`,el:t},a=[],o=os(t,r),s=new Set([String(n||``).toLowerCase()]),c=new Set;o.forEach((e,t)=>{let n=Y(e,`分组 ${t+1}`);c.add(e),s.add(n.toLowerCase()),cs(a,{id:`gen-sec-${t}`,label:n,el:e,scopeVisible:r})});let l=0,u=t.querySelectorAll(`details, .standoutHeader, .title_restorable, h3, h4`);for(let i of u){if(!e(i)||!K(i,r)||i.closest(`.inline-drawer, button, .menu_button, .right_menu_button, .popup, .range-block-range`)||o.some(e=>e.contains(i)))continue;if(i.matches(`h3, h4`)){let e=i.closest(`.standoutHeader, .title_restorable`);if(e&&c.has(e))continue}let u=A(i,`DETAILS`)?J(i.querySelector(`:scope > summary`),36):J(i,36);if(!u)continue;let d=u.toLowerCase();if(s.has(d)||d===`api`&&n===`API 连接`)continue;let f=A(i,`DETAILS`)?i:nc(i,t);c.has(f)||(c.add(i),c.add(f),s.add(d),cs(a,{id:`gen-blk-${++l}`,label:u,el:f,scopeVisible:r,withSubs:f!==i&&!f.matches(`h3, h4`)}))}return a.length===0?[]:ls(i,a,r)}function ic(e){let t=[...e.querySelectorAll(`.st-set-card`)],n=[];return t.forEach((e,t)=>{let r=Y(e,`设置分组 ${t+1}`),i=`set-sec-${t}`;n.push({id:i,label:r,kind:t===0?`anchor-top`:`anchor`,el:e}),ss(e,{scopeVisible:!0,parentLabel:r}).forEach((e,t)=>{n.push({id:`${i}-sub-${t}`,label:e.label,kind:`anchor-sub`,el:e.el})})}),n}function ac(e,t,n,r=!0){return n===`extensions`?tc(t,r):n===`user-settings`?us(t,r):n===`formatting`?ds(t,r):n===`ai-config`?ec(t,r):n===`generic`?rc(t,H(e).title,r):[]}function oc(t,n){if(!e(t)||!e(n)||cl()&&!V.root?.classList.contains(`is-sub-drawer-open`))return;let r=t.getBoundingClientRect(),i=n.getBoundingClientRect();r.height<=0||i.height<=0||(i.top<r.top?t.scrollTop=Math.max(0,t.scrollTop-(r.top-i.top)-6):i.bottom>r.bottom&&(t.scrollTop+=i.bottom-r.bottom+6))}function sc(e,{scrollSidebar:t=!1,scrollMobTabs:n=!1}={}){if(!e)return;let r=V.activeSubId!==e;V.activeSubId=e;let i=V.els?.subList;if(i){let n=null;for(let t of i.querySelectorAll(`.st-ws-sub-row[data-sub-id]`)){let r=t.dataset.subId===e;t.classList.toggle(`is-active`,r),t.querySelector(`.st-ws-sub-item`)?.classList.toggle(`is-active`,r),r&&(n=t)}t&&r&&n&&oc(i,n)}let a=V.els?.mobTabs;if(a&&!a.hidden){let t=null;for(let n of a.querySelectorAll(`.st-ws-mob-tab`)){let r=n.dataset.subId===e;n.classList.toggle(`is-active`,r),r&&(t=n)}if(n&&t){let e=t.offsetLeft-(a.clientWidth-t.offsetWidth)/2;a.scrollTo({left:Math.max(0,e),behavior:`smooth`})}}}function cc(t,n){if(t&&t.id===`AdvancedFormatting`){if(t.classList.toggle(`st-ws-mode-tt-assistant`,n),t.classList.toggle(`st-ws-mode-formatting`,!n),V.els?.stage?.classList.toggle(`is-tt-assistant`,n),n){if(t.dataset.ttAssistant!==`assistant`){let n=t.querySelector(`#tt-assistant .ttia-return`);e(n)?n.click():t.dataset.ttAssistant=`assistant`}}else if(t.dataset.ttAssistant===`assistant`){let n=t.querySelector(`#tt-assistant .ttia-advanced`);e(n)?n.click():t.dataset.ttAssistant=`advanced`}}}function lc(t){let n=V.subItems.find(e=>e.id===t);if(!n||!V.els?.stage)return;let r=V.hosted?.node;if(n.kind===`tt-assistant`){io(),cc(r,!0),sc(t,{scrollSidebar:!0,scrollMobTabs:!0});return}r?.id===`AdvancedFormatting`&&r.classList.contains(`st-ws-mode-tt-assistant`)&&(cc(r,!1),X(r,V.activeModule)),sc(t,{scrollSidebar:!0,scrollMobTabs:!0}),V.scrollSpyLockUntil=Date.now()+480;let i=V.els.stage,a=q(n.el);if(e(a)&&(a.classList.remove(`st-ws-sec-collapsed`),a.closest?.(`.st-ws-sec-collapsed`)?.classList.remove(`st-ws-sec-collapsed`)),so(a),e(a)){let t=a.classList.contains(`inline-drawer`)?a:a.querySelector(`:scope > .inline-drawer`)||a.querySelector(`.inline-drawer`);e(t)&&(n.hidden||n.groupHidden)&&B(t,!0)}if(U()===`paged`){if(co(t),e(a)&&a!==r&&(n.kind===`anchor-sub`||a.matches(`h3, h4, .standoutHeader, .title_restorable`))){let e=i.getBoundingClientRect(),t=rs(a);i.scrollTop=Math.max(0,i.scrollTop+(t.top-e.top)-14)}else i.scrollTop=0;G();return}if(n.pinnedTop||!a||a===r){i.scrollTo({top:0,behavior:`smooth`}),G();return}let o=i.getBoundingClientRect(),s=rs(a),c=Math.max(0,i.scrollTop+(s.top-o.top)-14);i.scrollTo({top:c,behavior:`smooth`}),a.classList.remove(`st-ws-anchor-flash`),a.offsetWidth,a.classList.add(`st-ws-anchor-flash`),window.setTimeout(()=>a?.classList?.remove(`st-ws-anchor-flash`),900),G()}function uc(){if(V.scrollSpyRaf=0,!V.mounted||!V.els?.stage||V.subItems.length<2||V.activeModule===`st-ws-favorites`||U()===`paged`||Date.now()<V.scrollSpyLockUntil||V.hosted?.node?.classList.contains(`st-ws-mode-tt-assistant`))return;let e=V.els.stage,t=V.subItems.filter(e=>e.kind!==`tt-assistant`);if(t.length===0)return;if(e.scrollTop<=20){sc(t[0].id,{scrollSidebar:!0,scrollMobTabs:!0});return}if(e.scrollTop+e.clientHeight>=e.scrollHeight-24){sc(t[t.length-1].id,{scrollSidebar:!0,scrollMobTabs:!0});return}let n=e.getBoundingClientRect().top+96,r=t[0].id,i=-1/0;for(let e of t){if(!e.el?.isConnected||!K(e.el,!0))continue;let t=rs(e.el);t.top<=n&&t.top>=i&&(i=t.top,r=e.id)}sc(r,{scrollSidebar:!0,scrollMobTabs:!0})}function dc(){V.scrollSpyRaf||(V.scrollSpyRaf=requestAnimationFrame(uc))}function el(e,t){if(e.length!==t.length)return!1;for(let n=0;n<e.length;n++)if(e[n].id!==t[n].id||e[n].key!==t[n].key||e[n].label!==t[n].label||e[n].kind!==t[n].kind||e[n].hidden!==t[n].hidden||e[n].el!==t[n].el)return!1;return!0}function tl(){if(V.els?.stage&&V.activeModule!==`st-ws-favorites`&&V.activeModule!==`worldinfo`){if(V.activeModule===`st-ui-settings`){let t=V.els.stage.querySelector(`.st-set-page`);e(t)&&w({scope:t,mode:`custom-settings`,items:V.subItems,setDrawerOpen:B})}else V.hosted?.node&&w({scope:V.hosted.node,mode:V.hosted.mode,items:V.subItems,setDrawerOpen:B})}}function nl(t){let n=q(t?.el);if(!e(n))return;if(n.classList.remove(`st-ws-sec-collapsed`),A(n,`DETAILS`)){n.open=!0;return}let r=n.classList.contains(`inline-drawer`)?n:n.querySelector(`:scope > .inline-drawer`)||n.querySelector(`.inline-drawer`);if(e(r)&&!n.classList.contains(`st-ws-sec-block`)){let e=r.dataset.btuDrawerKey,t=ra();e&&t[e]===!0||B(r,!0)}}function rl({preserveScroll:e=!0}={}){if(V.activeModule===`st-ws-favorites`){$(),sl();return}let t=V.els?.stage,n=t?t.scrollTop:0,r=V.subItems.find(e=>e.id===V.activeSubId)?.el??null;if(V.activeModule===`st-ui-settings`){let i=t?.querySelector(`.st-set-page`)||t;if(v(i),t?.classList.contains(`is-paged-mode`)&&io(),V.subItems=p(`st-ui-settings`,ic(t)),tl(),r){let e=V.subItems.find(e=>e.el===r);e&&(V.activeSubId=e.id)}if(V.subItems.some(e=>e.id===V.activeSubId)||(V.activeSubId=V.subItems.find(e=>!e.hidden&&!e.groupHidden)?.id??V.subItems[0]?.id??null),$(),co(V.activeSubId),G(),e&&t){let e=Math.max(0,t.scrollHeight-t.clientHeight);t.scrollTop=Math.max(0,Math.min(n,e))}}else if(V.hosted?.node){let i=V.hosted.node,a=V.hosted.mode;if(t?.classList.contains(`is-paged-mode`)&&io(),v(i),V.subItems=p(V.activeModule,ac(V.activeModule,i,a,!0)),tl(),r){let e=V.subItems.find(e=>e.el===r);e&&(V.activeSubId=e.id)}if(V.subItems.some(e=>e.id===V.activeSubId)||(V.activeSubId=V.subItems.find(e=>!e.hidden&&!e.groupHidden)?.id??V.subItems[0]?.id??null),$(),co(V.activeSubId),G(),e&&t){let e=Math.max(0,t.scrollHeight-t.clientHeight);t.scrollTop=Math.max(0,Math.min(n,e))}}}function il(){let e=V.hosted;if(!e?.node||!e.node.isConnected)return;if(V.activeModule===`st-ws-favorites`){V.activeFavKey&&ad(V.activeFavKey,{preserveHosted:!0,preserveScroll:!0});return}let t=V.els?.stage,n=t?t.scrollTop:0,r=e.node,i=e.mode,a=V.activeSubId,o=V.subItems.find(e=>e.id===a)?.el??null,s=!!t?.classList.contains(`is-paged-mode`);s&&io(),i===`extensions`&&X(r,V.activeModule,{onlyNew:!0});let c=p(V.activeModule,ac(V.activeModule,r,i,!0)),l=!el(V.subItems,c);if(V.subItems=c,o){let e=V.subItems.find(e=>e.el===o);e&&(V.activeSubId=e.id)}if(V.subItems.some(e=>e.id===V.activeSubId)||(V.activeSubId=V.subItems.find(e=>!e.hidden&&!e.groupHidden)?.id??V.subItems[0]?.id??null),(l||s)&&tl(),l&&$(),(s||l)&&co(V.activeSubId),t&&(s||l)){V.scrollSpyLockUntil=Math.max(V.scrollSpyLockUntil,Date.now()+200);let e=Math.max(0,t.scrollHeight-t.clientHeight);t.scrollTop=Math.max(0,Math.min(n,e))}G(),l&&na.delete(V.activeModule)}function al(t){if(V.hostedObserver&&(V.hostedObserver.disconnect(),V.hostedObserver=null),typeof MutationObserver!=`function`)return;let n=[t.querySelector(`#extensions_settings`),t.querySelector(`#extensions_settings2`)].filter(e);if(n.length===0)return;let r=t=>{if(n.includes(t.target)||e(t.target)&&(t.target.hasAttribute(`script_id`)||t.target.classList.contains(`extension_container`)))return!0;for(let n of[t.addedNodes,t.removedNodes])for(let t of n)if(e(t)&&(t.matches(`.inline-drawer, .inline-drawer-toggle, details, summary, h3, h4, .standoutHeader, [script_id]`)||t.querySelector?.(`.inline-drawer, details, h3, h4, .standoutHeader`)))return!0;return!1},i=new MutationObserver(e=>{V.hosted?.node===t&&V.hosted.mode===`extensions`&&e.some(r)&&ol()});for(let e of n)i.observe(e,{childList:!0,subtree:!0});V.hostedObserver=i}function ol(){clearTimeout(V.refreshAnchorsTimer),V.refreshAnchorsTimer=window.setTimeout(()=>{V.refreshAnchorsTimer=0,il()},140)}function sl(){let e=V.els?.modalRail;if(!e)return;let t=n();e.innerHTML=no().map(e=>{let n=e.id===l,r=n&&t>0?`<em class="st-ws-mbtn-cnt">${t}</em>`:``;return`
            <button type="button" class="st-ws-mbtn${n?` is-fav-mod`:``}${e.id===V.activeModule?` is-active`:``}" data-ws-mod="${f(e.id)}" title="${f(e.title)}">
                <i class="${f(e.icon)}"></i>
                <span>${f(e.title)}</span>
                ${r}
            </button>`}).join(``)}function Z(e){e&&W(!1),V.root?.classList.toggle(`is-sub-drawer-open`,!!e)}function cl(){return window.innerWidth<=768}function ll(e,t={}){if(!cl()||t.target||t.focusKey||t.favKey||t.openPicker)return!1;let r=N();return e===`st-ws-favorites`?r.mobWsFavAutoOpenSub!==!1&&n()>0&&!V.favPickerOpen:e!==`worldinfo`&&!!r.mobWsSettingsAutoOpenSub&&V.subItems.length>1}function Q(){V.ctxMenuEl&&(V.ctxMenuEl.remove(),V.ctxMenuEl=null)}function ul(e){let t=!!e;V.organizing!==t&&(V.organizing=t,t&&(V.hiddenSecOpen=!0),Q(),$())}function dl(){let e=V.els;if(!e)return;let t=V.activeModule===l,r=t?n()>0:V.subItems.some(e=>!e.pinnedTop);if(!r&&V.organizing&&(V.organizing=!1),e.subCol?.classList.toggle(`is-organizing`,V.organizing),e.favAddBtn&&(e.favAddBtn.hidden=!t,e.favAddBtn.classList.toggle(`is-active`,t&&V.favPickerOpen),e.favAddBtn.title=V.favPickerOpen?`返回收藏项`:`添加更多收藏`,e.favAddBtn.innerHTML=V.favPickerOpen?`<i class="fa-solid fa-check"></i><span>完成</span>`:`<i class="fa-solid fa-plus"></i><span>添加</span>`),e.orgBtn&&(e.orgBtn.hidden=!r,e.orgBtn.classList.toggle(`is-active`,V.organizing),e.orgBtn.title=V.organizing?`完成整理和排序`:`整理和排序目录`,e.orgBtn.innerHTML=V.organizing?`<i class="fa-solid fa-check"></i><span>完成</span>`:`<i class="fa-solid fa-sort"></i><span>整理和排序</span>`),e.orgBar&&(e.orgBar.hidden=!V.organizing),e.orgReset){let n=!t&&S(V.activeModule);e.orgReset.hidden=!n}e.orgHint&&(e.orgHint.textContent=V.subQuery.trim()?`清空筛选后可按住拖动排序`:t?`按住条目拖动排序，点击减号移出收藏`:`按住条目拖动排序（子项在组内排序）`)}function eu(e,{canDrag:t,isHiddenSection:n=!1}){let r=c(V.activeModule,e.key),i=e.kind===`anchor-sub`,a=e.id===V.activeSubId,o=!!e.pinnedTop,s=i?`sub:${e.parentKey}`:`primary`,l=V.organizing&&t&&!o&&!n,u=!o,d=V.organizing&&!o&&!n&&!e.groupHidden,p=n&&!e.groupHidden;return`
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
        </div>`}function tu(){let t=V.els;if(!t)return;let n=dt(),r=n.length>0;if(t.subCol.hidden=!1,t.subToggle&&(t.subToggle.hidden=!r),t.head?.classList.toggle(`has-mob-tabs`,r),uo(),G(),dl(),t.mobTabsWrap&&t.mobTabs){if(delete t.mobTabs.dataset.btuTabSig,t.mobTabsWrap.hidden=!r,r){t.mobTabs.innerHTML=n.map(e=>`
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
                      </div>`}).join(``)}function $(){let t=V.els;if(!t)return;if(V.activeModule===`st-ws-favorites`){tu();return}let n=V.subItems.length>1;t.subCol.hidden=!n,t.subToggle&&(t.subToggle.hidden=!n),t.head?.classList.toggle(`has-mob-tabs`,n),uo(),G(),dl();let r=V.subItems.filter(e=>!e.hidden&&!e.groupHidden),i=V.subItems.filter(e=>e.hidden||e.groupHidden);if(t.mobTabsWrap&&t.mobTabs){let i=r.length>0?r:V.subItems;if(t.mobTabsWrap.hidden=!n,n){let n=i.map(e=>`${e.id}${e.kind}${e.label}`).join(``);if(t.mobTabs.dataset.btuTabSig===n)for(let e of t.mobTabs.querySelectorAll(`.st-ws-mob-tab`))e.classList.toggle(`is-active`,e.dataset.subId===V.activeSubId);else{let r=t.mobTabs.scrollLeft;t.mobTabs.dataset.btuTabSig=n,t.mobTabs.innerHTML=i.map(e=>`
                <button type="button" class="st-ws-mob-tab${e.kind===`anchor-sub`?` is-sub`:``}${e.id===V.activeSubId?` is-active`:``}" data-sub-id="${f(e.id)}" role="tab" title="${f(e.label)}">
                    <span>${f(e.label)}</span>
                </button>`).join(``);let a=t.mobTabs.querySelector(`.st-ws-mob-tab.is-active`);if(e(a)){let e=a.offsetLeft-(t.mobTabs.clientWidth-a.offsetWidth)/2;t.mobTabs.scrollLeft=r>0?r:Math.max(0,e)}}}else delete t.mobTabs.dataset.btuTabSig,t.mobTabs.innerHTML=``}if(!n){Z(!1);return}let a=V.subQuery.trim().toLowerCase(),o=!a;if(a){let e=V.subItems.filter(e=>e.label.toLowerCase().includes(a));t.subList.innerHTML=e.length===0?`<div class="st-ws-sub-empty">没有匹配项</div>`:e.map(e=>eu(e,{canDrag:!1,isHiddenSection:!!(e.hidden||e.groupHidden)})).join(``);return}let s=[],c=null;for(let e of r)e.pinnedTop?(s.push({type:`pinned`,item:e}),c=null):e.kind===`anchor-sub`&&c?c.subs.push(e):(c={type:`group`,primary:e,subs:[]},s.push(c));let l=s.map(e=>{if(e.type===`pinned`)return eu(e.item,{canDrag:!1,isHiddenSection:!1});let t=V.organizing&&o,n=e.subs.length>0?`<div class="st-ws-sub-children" data-parent-key="${f(e.primary.key)}">
                           ${e.subs.map(e=>eu(e,{canDrag:o,isHiddenSection:!1})).join(``)}
                       </div>`:``;return`
                <div class="st-ws-sub-group${e.subs.length>0?` has-subs`:``}"
                     data-group-key="${f(e.primary.key)}"
                     data-item-key="${f(e.primary.key)}"
                     data-drag-scope="primary"${t?` data-drag-item="1"`:``}>
                    ${eu(e.primary,{canDrag:o,isHiddenSection:!1})}
                    ${n}
                </div>`}).join(``);if(i.length>0){let e=i.filter(e=>!e.groupHidden).length,t=V.hiddenSecOpen||V.organizing;l+=`
            <div class="st-ws-hidden-sec${t?` is-open`:``}">
                <button type="button" class="st-ws-hidden-head" data-act="toggle-hidden-sec" aria-expanded="${t?`true`:`false`}">
                    <i class="fa-solid fa-chevron-right st-ws-hidden-arrow"></i>
                    <span>已隐藏</span>
                    <em class="st-ws-hidden-cnt">${e}</em>
                </button>
                <div class="st-ws-hidden-body"${t?``:` hidden`}>
                    ${i.map(e=>eu(e,{canDrag:!1,isHiddenSection:!0})).join(``)}
                </div>
            </div>`}t.subList.innerHTML=l||`<div class="st-ws-sub-empty">暂无目录项</div>`}function nu(e){let t=V.subItems.find(t=>t.id===e);t&&!t.pinnedTop&&(ie({moduleId:V.activeModule,itemKey:t.key,label:t.label,kind:t.kind,parentKey:t.parentKey||``}),sl(),$())}function ru(e){let t=V.subItems.find(t=>t.id===e);if(!t||t.pinnedTop||t.groupHidden)return;let n=!t.hidden;de(V.activeModule,t.key,n),n||nl(t),rl({preserveScroll:!0})}function iu(e){if(e===`fav`)return dt().map(e=>e.key);if(e===`primary`)return V.subItems.filter(e=>!e.pinnedTop&&!e.hidden&&!e.groupHidden&&e.kind!==`anchor-sub`).map(e=>e.key);if(e.startsWith(`sub:`)){let t=e.slice(4);return V.subItems.filter(e=>!e.hidden&&!e.groupHidden&&e.kind===`anchor-sub`&&e.parentKey===t).map(e=>e.key)}return[]}function au(e,t){if(e===`fav`){s(t),tu();return}let n=[],r=new Map,i=[];for(let e of V.subItems)e.pinnedTop||e.hidden||e.groupHidden||(e.kind===`anchor-sub`?(r.has(e.parentKey)||r.set(e.parentKey,[]),r.get(e.parentKey).push(e.key)):i.push(e.key));let a=e===`primary`?t:i;for(let i of a){n.push(i);let a=e===`sub:${i}`?t:r.get(i)||[];for(let e of a)n.push(e)}u(V.activeModule,n),rl({preserveScroll:!0})}function ou(e,t,n){let r=iu(e),i=r.indexOf(t),a=i+n;if(i<0||a<0||a>=r.length)return;let o=[...r],[s]=o.splice(i,1);o.splice(a,0,s),au(e,o)}function su(e,t,n){Q();let r=V.activeModule===l,i=e.dataset.favKey||``,a=e.dataset.subId||``,o=e.dataset.dragScope||``,s=e.dataset.itemKey||``,u=null;if(!r&&(!(u=V.subItems.find(e=>e.id===a))||u.pinnedTop))return;let d=!V.subQuery.trim()&&!(u?.hidden||u?.groupHidden)?iu(o):[],p=d.indexOf(s),m=p>0,h=p>=0&&p<d.length-1,g=[];if(r)g.push({act:`ctx-unfav`,icon:`fa-solid fa-minus`,label:`移出收藏`}),m&&g.push({act:`ctx-up`,icon:`fa-solid fa-arrow-up`,label:`上移`}),h&&g.push({act:`ctx-down`,icon:`fa-solid fa-arrow-down`,label:`下移`}),g.push({act:`ctx-org`,icon:V.organizing?`fa-solid fa-check`:`fa-solid fa-sort`,label:V.organizing?`完成整理`:`整理和排序`});else{let e=c(V.activeModule,u.key);g.push({act:`ctx-fav`,icon:e?`fa-solid fa-star`:`fa-regular fa-star`,label:e?`取消收藏`:`添加到收藏`}),m&&g.push({act:`ctx-up`,icon:`fa-solid fa-arrow-up`,label:`上移`}),h&&g.push({act:`ctx-down`,icon:`fa-solid fa-arrow-down`,label:`下移`}),u.groupHidden||g.push({act:`ctx-hide`,icon:u.hidden?`fa-regular fa-eye`:`fa-regular fa-eye-slash`,label:u.hidden?`恢复显示`:`隐藏并移至底部`}),g.push({act:`ctx-org`,icon:V.organizing?`fa-solid fa-check`:`fa-solid fa-sort`,label:V.organizing?`完成整理`:`整理和排序`})}let _=document.createElement(`div`);_.className=`st-ws-ctx-menu st-shell-root`,_.setAttribute(`role`,`menu`),_.innerHTML=g.map(e=>`
            <button type="button" class="st-ws-ctx-item" data-ctx-act="${e.act}" role="menuitem">
                <i class="${e.icon}"></i>
                <span>${f(e.label)}</span>
            </button>`).join(``),V.root.appendChild(_),V.ctxMenuEl=_;let ee=window.innerWidth,v=window.innerHeight,y=_.getBoundingClientRect(),b=Math.max(8,Math.min(t,ee-y.width-8)),x=Math.max(8,Math.min(n,v-y.height-8));_.style.left=`${b}px`,_.style.top=`${x}px`,_.addEventListener(`click`,e=>{let t=e.target.closest(`[data-ctx-act]`);if(!t)return;let n=t.dataset.ctxAct;Q(),n===`ctx-fav`?nu(a):n===`ctx-unfav`?od(i):n===`ctx-hide`?ru(a):n===`ctx-up`?ou(o,s,-1):n===`ctx-down`?ou(o,s,1):n===`ctx-org`&&ul(!V.organizing)})}function cu(t){t.addEventListener(`pointerdown`,n=>{if(!V.organizing||V.subQuery.trim()||n.pointerType===`mouse`&&n.button!==0||n.target.closest?.(`.st-ws-row-act, .st-ws-hidden-sec`))return;let r=n.target.closest?.(`.st-ws-sub-row`);if(!r||r.classList.contains(`is-pinned`)||r.classList.contains(`is-hidden-item`))return;let i=r.dataset.dragScope||``;if(!i)return;let a=null,o=null;if(i===`fav`?(a=r,o=t):i===`primary`?(a=r.closest(`.st-ws-sub-group`),o=t):i.startsWith(`sub:`)&&(a=r,o=r.closest(`.st-ws-sub-children`)),!e(a)||!e(o)||!a.dataset.itemKey)return;let s=[...o.children].filter(t=>e(t)&&t.dataset.dragItem===`1`&&t.dataset.dragScope===i);if(s.length<2)return;let c=n.clientX,l=n.clientY,u=n.pointerType!==`mouse`,d=i.startsWith(`sub:`)?o.closest(`.st-ws-sub-group`):null,f=!1,p=!1,m=0,h=0,g=l,_=0,ee=0,v=0,y=null,b=null,x=e=>{f&&e.preventDefault()},te=t=>{if(!b)return;let n=t-_+v/2,r=[...o.children].filter(t=>e(t)&&t!==a&&t!==b&&t.dataset.dragItem===`1`&&t.dataset.dragScope===i);if(r.length===0)return;for(let e of r){let t=e.getBoundingClientRect();if(n<t.top+t.height/2){b.nextElementSibling!==e&&o.insertBefore(b,e);return}}let s=r[r.length-1];s.nextElementSibling!==b&&o.insertBefore(b,s.nextElementSibling)},ne=()=>{if(h=0,!f||p)return;let e=t.getBoundingClientRect(),n=0;if(g<e.top+36?n=-Math.ceil((e.top+36-g)/36*9):g>e.bottom-36&&(n=Math.ceil((g-(e.bottom-36))/36*9)),n!==0){let e=t.scrollTop;t.scrollTop+=n,t.scrollTop!==e&&te(g)}h=requestAnimationFrame(ne)},S=e=>{if(f||p)return;f=!0,Q();let n=a.getBoundingClientRect();_=e-n.top,ee=n.top,v=n.height,b=document.createElement(`div`),b.className=`st-ws-drag-placeholder${i.startsWith(`sub:`)?` is-sub`:``}`,b.style.height=`${Math.max(30,Math.round(n.height))}px`,y=a.cloneNode(!0),y.classList.add(`st-ws-drag-ghost`),y.style.left=`${Math.round(n.left)}px`,y.style.top=`${Math.round(n.top)}px`,y.style.width=`${Math.round(n.width)}px`,y.style.height=`${Math.round(n.height)}px`,V.root.appendChild(y),o.insertBefore(b,a),a.classList.add(`is-drag-source-hidden`),t.classList.add(`is-drag-sorting`),d?.classList.add(`is-sub-sorting`);try{window.getSelection?.()?.removeAllRanges?.()}catch{}h=requestAnimationFrame(ne)},C=n=>{if(p||(p=!0,clearTimeout(m),h&&(cancelAnimationFrame(h),h=0),window.removeEventListener(`pointermove`,w),window.removeEventListener(`pointerup`,re),window.removeEventListener(`pointercancel`,T),window.removeEventListener(`touchmove`,x,{passive:!1}),!f)||(V.suppressSubClickUntil=Date.now()+260,y?.remove(),y=null,t.classList.remove(`is-drag-sorting`),d?.classList.remove(`is-sub-sorting`),a.classList.remove(`is-drag-source-hidden`),b?.parentElement===o&&(n&&o.insertBefore(a,b),b.remove()),b=null,!n))return;let r=[...o.children].filter(t=>e(t)&&t.dataset.dragItem===`1`&&t.dataset.dragScope===i).map(e=>e.dataset.itemKey).filter(Boolean),c=s.map(e=>e.dataset.itemKey).filter(Boolean);r.length===c.length&&r.some((e,t)=>e!==c[t])&&au(i,r)},w=e=>{if(g=e.clientY,!f){let t=Math.hypot(e.clientX-c,e.clientY-l);if(u){t>10&&C(!1);return}if(t>=5)S(e.clientY);else return}if(y){let t=e.clientY-_-ee;y.style.transform=`translate3d(0, ${Math.round(t)}px, 0)`}te(e.clientY)},re=()=>C(!0),T=()=>C(!1);u&&(m=window.setTimeout(()=>S(g),160),window.addEventListener(`touchmove`,x,{passive:!1})),window.addEventListener(`pointermove`,w),window.addEventListener(`pointerup`,re),window.addEventListener(`pointercancel`,T)})}function lu(t){let n=H(t),r=document.getElementById(t)?.querySelector(`:scope > .drawer-content`);if(!e(r))return[];let i=globalThis.__TAURITAVERN_PANEL_RUNTIME__,a=r.dataset?.ttRuntimeSlotId,o=!!(r.isConnected&&a&&i&&V.hosted?.drawerId!==t&&!r.classList.contains(`openDrawer`));if(o)try{i.setVisible?.(a,!0),i.reconcile?.()}catch{}try{let e=ac(t,r,n.mode,!1);return p(t,e).filter(e=>!e.pinnedTop)}finally{if(o)try{i.setVisible?.(a,!1),i.reconcile?.()}catch{}}}function uu(){let e=V.getQuickTools?.()||{tt:[],community:[],topbar:[]},t=[];e.tt.length>0&&t.push({title:`TT 快捷工具`,items:e.tt.map(e=>({moduleId:`st-quick-tt`,itemKey:`qt:tt:${e.key}`,label:e.label,subLabel:`TauriTavern 工具`,icon:e.icon||`fa-solid fa-bolt`,kind:`quick-tool`,toolSource:`tt`,rawToolKey:e.key}))}),e.community.length>0&&t.push({title:`插件快捷菜单`,items:e.community.map(e=>({moduleId:`st-quick-community`,itemKey:`qt:community:${e.key}`,label:e.label,subLabel:`扩展快捷菜单`,icon:e.icon||`fa-solid fa-wand-magic-sparkles`,kind:`quick-tool`,toolSource:`community`,rawToolKey:e.key}))}),e.topbar.length>0&&t.push({title:`第三方顶栏插件`,items:e.topbar.map(e=>({moduleId:`st-quick-topbar`,itemKey:`qt:topbar:${e.key}`,label:e.label,subLabel:`顶栏插件`,icon:e.icon||`fa-solid fa-puzzle-piece`,kind:`quick-tool`,toolSource:`topbar`,rawToolKey:e.key}))}),t.push({title:`快捷入口`,items:[{moduleId:`st-ui-settings`,itemKey:`mod:st-ui-settings`,label:`界面设置（完整页）`,subLabel:`主题、书架、布局与实验项`,icon:`fa-solid fa-gear`,kind:`module`},{moduleId:`worldinfo`,itemKey:`mod:worldinfo`,label:`世界书工作室`,subLabel:`管理世界书与条目`,icon:`fa-solid fa-book-atlas`,kind:`module`}]});let n=[{id:`quick`,label:`TT / 插件 / 快捷`,icon:`fa-solid fa-bolt`,groups:t},{id:`st-ui-settings`,label:`界面设置`,icon:`fa-solid fa-gear`,groups:[{title:`界面设置分组`,items:function(){let e=document.createElement(`div`);return si(e,{}),p(`st-ui-settings`,ic(e)).filter(e=>!e.pinnedTop)}().map(e=>({moduleId:`st-ui-settings`,itemKey:e.key,label:e.label,subLabel:e.kind===`anchor-sub`?`二级子项`:`设置卡片`,icon:`fa-solid fa-gear`,kind:e.kind,parentKey:e.parentKey||``}))}]}];for(let e of[{id:`extensions-settings-button`,label:`扩展程序`},{id:`user-settings-button`,label:`用户设置`},{id:`ai-config-button`,label:`AI 响应配置`},{id:`sys-settings-button`,label:`API 连接`},{id:`advanced-formatting-button`,label:`AI 回复格式化`}]){let t=lu(e.id);if(t.length===0)continue;let r=H(e.id);n.push({id:e.id,label:e.label,icon:r.icon,groups:[{title:`${e.label}分组`,items:t.map(t=>({moduleId:e.id,itemKey:t.key,label:t.label,subLabel:t.kind===`anchor-sub`?`二级子项`:e.label,icon:r.icon,kind:t.kind,parentKey:t.parentKey||``}))}]})}let r=[`backgrounds-button`,`persona-management-button`,`rightNavHolder`,`WI-SP-button`],i=[];for(let e of r){let t=lu(e);if(t.length===0)continue;let n=H(e);i.push({title:n.title,items:t.map(t=>({moduleId:e,itemKey:t.key,label:t.label,subLabel:t.kind===`anchor-sub`?`${n.title} · 子项`:n.title,icon:n.icon,kind:t.kind,parentKey:t.parentKey||``}))})}return i.length>0&&n.push({id:`others`,label:`其他设置`,icon:`fa-solid fa-ellipsis`,groups:i}),n}function du(){as();let e=V.els?.stage;if(!e)return;V.favPickerOpen=!0,V.els.subTitle.textContent=n()>0?`添加收藏项`:`收藏`,e.classList.remove(`is-worldinfo`,`is-custom`,`is-tt-assistant`,`is-paged-mode`);let t=uu();t.some(e=>e.id===V.favPickerTab)||(V.favPickerTab=t[0]?.id||`quick`);let r=V.favPickerQuery.trim().toLowerCase(),i=t.find(e=>e.id===V.favPickerTab)||t[0],a=e=>{let t=r?e.items.filter(e=>e.label.toLowerCase().includes(r)||String(e.subLabel||``).toLowerCase().includes(r)):e.items;return t.length===0?``:`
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
        </div>`;let s=e.querySelector(`.st-ws-fp-search`);s&&s.addEventListener(`input`,()=>{V.favPickerQuery=s.value;let e=s.selectionStart??s.value.length;du();let t=V.els?.stage?.querySelector(`.st-ws-fp-search`);if(t){t.focus();try{t.setSelectionRange(e,e)}catch{}}}),tu(),G()}function ed(e){as();let t=V.els?.stage;if(!t)return;t.classList.remove(`is-worldinfo`,`is-custom`,`is-tt-assistant`,`is-paged-mode`);let n=H(e.moduleId),r=e.icon||n.icon||`fa-solid fa-bolt`,i=e.itemKey.replace(/^qt:(tt|community|topbar):/,``),a=e.kind===`module`&&e.moduleId===`worldinfo`;t.innerHTML=`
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
        </div>`,G()}function td(e){let t=V.els?.stage;if(!t)return null;let n=H(e.moduleId),r=t.querySelector(`:scope > .st-ws-fav-banner`);return r||(r=document.createElement(`div`),r.className=`st-ws-fav-banner`,t.prepend(r)),r.innerHTML=`
        <span class="st-ws-fav-origin">
            <i class="${f(n.icon)}" aria-hidden="true"></i>
            <span>来自 ${f(n.title)}</span>
        </span>
        <button type="button" class="st-btn st-btn-ghost st-ws-fav-goto" data-act="fav-goto-mod" data-mod-id="${f(e.moduleId)}" data-item-key="${f(e.itemKey)}">
            <span>查看完整页面</span>
            <i class="fa-solid fa-arrow-right"></i>
        </button>`,r}function nd(e){let t=V.els?.stage;if(!t)return;let n=H(e.moduleId),r=t.querySelector(`:scope > .st-ws-fav-missing`);r||(r=document.createElement(`div`),r.className=`st-ws-fav-missing`,t.appendChild(r)),r.innerHTML=`
        <p>当前未找到「${f(e.label)}」，所属扩展可能未启用或当前模式下暂不显示。</p>
        <div class="st-ws-fav-empty-acts">
            <button type="button" class="st-btn st-btn-ghost" data-act="fav-goto-mod" data-mod-id="${f(e.moduleId)}" data-item-key="${f(e.itemKey)}">
                <i class="${f(n.icon)}"></i><span>前往${f(n.title)}</span>
            </button>
            <button type="button" class="st-btn st-btn-ghost" data-act="remove-fav" data-fav-key="${f(e.key)}">
                <i class="fa-solid fa-minus"></i><span>移出收藏</span>
            </button>
        </div>`}function rd(e){let t=H(e).mode,n=document.getElementById(e),r=n?.querySelector(`:scope > .drawer-content`),i=n?.querySelector(`:scope > .drawer-toggle .drawer-icon`);if(!r)return null;let a=r.classList.contains(`pinnedOpen`);return V.hosted={drawerId:e,node:r,origParent:r.parentElement,origNextSibling:r.nextSibling,iconEl:i,wasPinned:a,mode:t},V.els.stage.appendChild(r),r.classList.add(`pinnedOpen`,`st-ws-hosted`),eo(r,!0),da(r,!0),t===`extensions`?(r.classList.add(`st-ws-mode-ext`),X(r,e),al(r)):t===`user-settings`?(r.classList.add(`st-ws-mode-user-settings`),X(r,e)):t===`formatting`?(r.classList.add(`st-ws-mode-formatting`),r.dataset.ttAssistant===`assistant`&&cc(r,!1),X(r,e)):t===`ai-config`?(r.classList.add(`st-ws-mode-ai-config`),X(r,e)):(r.classList.add(`st-ws-mode-flat`),X(r,e)),r}function id(t,n,r,i,{preserveScroll:a=!1}={}){let o=V.els?.stage;if(!o||!t||!r)return;let s=o.scrollTop;io(),o.classList.add(`is-paged-mode`);let c=q(r.el);so(c);let l=t=>e(t)&&(t.matches(`.inline-drawer, details, .st-ws-sec-block, .st-set-card`)||t.id===`completion_prompt_manager`||!t.matches(`h3, h4, .standoutHeader, .title_restorable`)),u=c,d=!1;if(r.kind===`anchor-sub`&&!l(c)){let e=i.indexOf(r);for(let t=e-1;t>=0;t--)if(i[t].kind!==`anchor-sub`){u=q(i[t].el),d=!0;break}}if(e(u)&&u!==t&&t.contains(u)){if(l(u))ao(t,u);else for(let n of t.querySelectorAll(`.inline-drawer, details, .st-ws-sec-block, #completion_prompt_manager`))e(n)&&!n.contains(u)&&n.classList.add(`st-ws-paged-hidden`);let n=u.classList.contains(`inline-drawer`)?u:u.querySelector(`:scope > .inline-drawer`)||u.querySelector(`.inline-drawer`);e(n)&&!u.classList.contains(`st-ws-sec-block`)&&B(n,!0)}if(a){let e=Math.max(0,o.scrollHeight-o.clientHeight);o.scrollTop=Math.max(0,Math.min(s,e))}else if(d&&e(c)&&c!==t){let e=o.getBoundingClientRect(),t=rs(c);o.scrollTop=Math.max(0,o.scrollTop+(t.top-e.top)-18)}else o.scrollTop=0}function ad(t,{preserveHosted:n=!1,preserveScroll:r=!1}={}){let i=dt();if(i.length===0){V.activeFavKey=null,du();return}V.favPickerOpen=!1;let a=i.find(e=>e.key===t)||i[0];if(V.activeFavKey=a.key,V.els.subTitle.textContent=a.label,dl(),V.els.subList)for(let e of V.els.subList.querySelectorAll(`.st-ws-sub-row[data-fav-key]`)){let t=e.dataset.favKey===a.key;e.classList.toggle(`is-active`,t),e.querySelector(`.st-ws-sub-item`)?.classList.toggle(`is-active`,t)}if(V.els.mobTabs)for(let e of V.els.mobTabs.querySelectorAll(`.st-ws-mob-tab[data-fav-key]`))e.classList.toggle(`is-active`,e.dataset.favKey===a.key);let o=V.els.stage;if(V.els?.stage?.querySelector(`:scope > .st-ws-fav-missing`)?.remove(),a.kind===`quick-tool`||a.kind===`module`&&a.moduleId===`worldinfo`){ed(a);return}if(a.moduleId===`st-ui-settings`){as(),o.classList.add(`is-custom`),td(a);let t=document.createElement(`div`);t.className=`st-ws-fav-custom-host`,o.appendChild(t);let n=a.kind===`module`,r=({preserveScroll:r=!1}={})=>{if(n){r||(o.scrollTop=0);return}let i=p(`st-ui-settings`,ic(t)),s=i.find(e=>e.key===a.itemKey)||i.find(e=>e.label.toLowerCase()===a.label.toLowerCase());if(!s){t.classList.add(`st-ws-paged-hidden`),nd(a);return}re(a.moduleId,a.itemKey,s.label);let c=s.el?.closest?.(`.st-set-card`)||s.el;for(let e of t.querySelectorAll(`.st-set-card`))e.classList.toggle(`st-ws-paged-hidden`,e!==c);if(!r){if(s.kind===`anchor-sub`&&e(s.el)){let e=o.getBoundingClientRect(),t=rs(s.el);o.scrollTop=Math.max(0,o.scrollTop+(t.top-e.top)-18)}else o.scrollTop=0}};si(t,{onSkinChange:()=>V.onSkinChange?.(),onRerender:r,onClearLocalCache:aa,onOpenModule:e=>af(e,{forceOpen:!0})}),r(),G();return}if(o.classList.remove(`is-custom`,`is-worldinfo`,`is-tt-assistant`),n&&V.hosted?.drawerId===a.moduleId&&V.hosted.node?.isConnected)td(a),io(),V.hosted.mode===`extensions`&&X(V.hosted.node,a.moduleId,{onlyNew:!0});else{if(as(),td(a),!rd(a.moduleId)){nd(a),G();return}a.moduleId===`WI-SP-button`&&_()}let s=V.hosted.node,c=V.hosted.mode,l=p(a.moduleId,ac(a.moduleId,s,c,!0)),u=l.find(e=>e.key===a.itemKey)||l.find(e=>e.label.toLowerCase()===a.label.toLowerCase());u?(re(a.moduleId,a.itemKey,u.label),id(s,c,u,l,{preserveScroll:r}),G()):(s.classList.add(`st-ws-paged-hidden`),nd(a),G())}function od(e){if(!e)return;let t=dt().findIndex(t=>t.key===e);C(e),sl();let n=dt();n.length===0?(V.activeFavKey=null,V.organizing=!1,du()):V.favPickerOpen?du():V.activeFavKey===e?(V.activeFavKey=(n[Math.min(t,n.length-1)]||n[0]).key,tu(),ad(V.activeFavKey)):tu()}function sd(e={}){Z(!1),V.els.head.hidden=!1,V.favPickerQuery=``;let t=dt();if(t.length===0||e.openPicker){V.activeFavKey=t[0]?.key??null,du();return}V.favPickerOpen=!1;let n=(e.favKey&&t.some(t=>t.key===e.favKey)?e.favKey:null)||(V.activeFavKey&&t.some(e=>e.key===V.activeFavKey)?V.activeFavKey:null)||t[0].key;V.activeFavKey=n,tu(),ad(n)}function cd(e,t){for(let n=t.length-1;n>=0;n--){let r=t[n];if(r.el&&(r.el===e||r.el.contains(e)))return r.kind===`anchor-sub`?{outline:t.slice(0,n).reverse().find(e=>e.kind!==`anchor-sub`)?.label||r.label,subOutline:r.label}:{outline:r.label,subOutline:``}}for(let n=t.length-1;n>=0;n--){let r=t[n];if(r.el&&r.kind!==`anchor-top`&&r.el.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_FOLLOWING)return r.kind===`anchor-sub`?{outline:t.slice(0,n).reverse().find(e=>e.kind!==`anchor-sub`)?.label||r.label,subOutline:r.label}:{outline:r.label,subOutline:``}}return{outline:t[0]?.label||``,subOutline:``}}function ld(){let e=H(`st-ui-settings`),t=document.createElement(`div`);si(t,{});let n=[{moduleId:`st-ui-settings`,moduleTitle:e.title,moduleIcon:e.icon,outlineTitle:e.title,subOutlineTitle:``,title:e.title,desc:di[`st-ui-settings`]||``,level:`module`,targetId:``,targetText:e.title,outlineText:``}];for(let r of t.querySelectorAll(`.st-set-card`)){let t=Y(r,``);t&&n.push({moduleId:`st-ui-settings`,moduleTitle:e.title,moduleIcon:e.icon,outlineTitle:t,subOutlineTitle:``,title:t,desc:J(r.querySelector(`.st-set-card-desc`),80),level:`outline`,targetId:``,targetText:t,outlineText:t});let i=``;for(let a of r.querySelectorAll(`.st-set-subhead, .st-set-row`)){if(a.classList.contains(`st-set-subhead`)){(i=J(a,40))&&n.push({moduleId:`st-ui-settings`,moduleTitle:e.title,moduleIcon:e.icon,outlineTitle:t,subOutlineTitle:i,title:i,desc:`${e.title} · ${t}`,level:`sub-outline`,targetId:``,targetText:i,outlineText:i});continue}let r=J(a.querySelector(`.st-set-row-t`),48),o=J(a.querySelector(`.st-set-row-s`),90);r&&n.push({moduleId:`st-ui-settings`,moduleTitle:e.title,moduleIcon:e.icon,outlineTitle:t,subOutlineTitle:i,title:r,desc:o,level:`setting`,targetId:``,targetText:r,outlineText:i||t})}}return n}function ud(t){let n=H(t),r=[{moduleId:t,moduleTitle:n.title,moduleIcon:n.icon,outlineTitle:n.title,subOutlineTitle:``,title:n.title,desc:di[t]||``,level:`module`,targetId:``,targetText:n.title,outlineText:``}],i=document.getElementById(t)?.querySelector(`:scope > .drawer-content`);if(!e(i))return r;let a=globalThis.__TAURITAVERN_PANEL_RUNTIME__,o=i.dataset?.ttRuntimeSlotId,s=!!(i.isConnected&&o&&a&&V.hosted?.drawerId!==t&&!i.classList.contains(`openDrawer`));if(s)try{a.setVisible?.(o,!0),a.reconcile?.()}catch{}try{let a=ac(t,i,n.mode,!1),o=new Set,s=e=>{let t=`${e.level}::${e.title.toLowerCase()}::${e.outlineTitle.toLowerCase()}`;o.has(t)||(o.add(t),r.push(e))};for(let e of a){if(!e.label||e.id===`__top__`)continue;let r=cd(e.el,a),i=e.kind===`anchor-sub`;s({moduleId:t,moduleTitle:n.title,moduleIcon:n.icon,outlineTitle:i?r.outline||n.title:e.label,subOutlineTitle:i?e.label:``,title:e.label,desc:i?`${n.title} · ${r.outline}`:n.title,level:i?`sub-outline`:`outline`,targetId:e.el?.id||``,targetText:e.label,outlineText:e.label})}let c=i.querySelectorAll(`label.checkbox_label, label[for], .range-block-title, .inline-drawer-toggle, h3, h4, summary, select[id], .menu_button[id], button[id], input[placeholder]`);for(let r of c){if(!e(r)||ns(r)||r.closest(`.popup, dialog`))continue;let o=``,c=r.id||``;if(A(r,`SELECT`)){let e=r.getAttribute(`aria-labelledby`),t=e?document.getElementById(e):null;o=t?J(t,48):r.getAttribute(`title`)||``}else A(r,`INPUT`)?o=r.getAttribute(`placeholder`)||r.getAttribute(`aria-label`)||r.getAttribute(`title`)||``:(o=J(r,48),!c&&A(r,`LABEL`)&&r.htmlFor&&(c=r.htmlFor));if(!(o=String(o||``).trim())||o.length<2||/^[\d\s.%+\-/*]+$/.test(o))continue;let l=cd(r,a),u=A(r,`LABEL`)&&r.htmlFor?i.querySelector(`[data-for="${CSS.escape(r.htmlFor)}"]`):null,d=u?J(u,90):``;s({moduleId:t,moduleTitle:n.title,moduleIcon:n.icon,outlineTitle:l.outline||n.title,subOutlineTitle:l.subOutline||``,title:o,desc:d,level:`setting`,targetId:c,targetText:o,outlineText:l.subOutline||l.outline||``})}}finally{if(s)try{a.setVisible?.(o,!1),a.reconcile?.()}catch{}}return r}function dd(){let e=[],t=no();for(let n of t){if(n.id===`st-ws-favorites`)continue;if(na.has(n.id)){e.push(...na.get(n.id));continue}let t;n.id===`worldinfo`?(t=[{moduleId:`worldinfo`,moduleTitle:n.title,moduleIcon:n.icon,outlineTitle:n.title,subOutlineTitle:``,title:n.title,desc:di.worldinfo,level:`module`,targetId:``,targetText:n.title,outlineText:``}],document.getElementById(`WI-SP-button`)&&t.push(...ud(`WI-SP-button`))):t=n.id===`st-ui-settings`?ld():ud(n.id),na.set(n.id,t),e.push(...t)}return e}function ef(e,t=12){let n=String(e??``).trim().toLowerCase();if(!n)return[];let r=n.split(/\s+/).filter(Boolean);if(r.length===0)return[];let i=dd(),a=[],o=new Set;for(let e of i){let t=e.title.toLowerCase(),i=`${e.outlineTitle} ${e.subOutlineTitle}`.toLowerCase(),s=e.moduleTitle.toLowerCase(),c=`${t} ${i} ${s} ${(e.desc||``).toLowerCase()}`;if(!r.every(e=>c.includes(e)))continue;let l=`${e.moduleId}::${t}::${e.outlineTitle.toLowerCase()}`;if(o.has(l))continue;o.add(l);let u=0;t===n?u+=160:t.startsWith(n)?u+=110:t.includes(n)?u+=80:r.every(e=>t.includes(e))?u+=55:i.includes(n)||s.includes(n)?u+=35:u+=15,e.level===`module`?u+=28:e.level===`outline`?u+=20:e.level===`sub-outline`&&(u+=14),a.push({item:e,score:u})}return a.sort((e,t)=>t.score-e.score||e.item.title.length-t.item.title.length),a.slice(0,t).map(e=>e.item)}function tf(t,n){if(!n||!t)return null;if(n.targetId){let e=document.getElementById(n.targetId);if(e&&t.contains(e))return e}let r=String(n.targetText||``).trim().toLowerCase();if(!r)return null;let i=t.querySelectorAll(`.st-set-row, .st-set-card-h, .st-set-subhead, .inline-drawer-toggle, .standoutHeader, .title_restorable, h3, h4, summary, label.checkbox_label, label[for], .range-block-title, .menu_button, button, select[aria-labelledby]`),a=null;for(let t of i){if(!e(t)||ns(t))continue;let n=(t.classList.contains(`st-set-row`)?J(t.querySelector(`.st-set-row-t`),60):J(t,60)).toLowerCase();if(n){if(n===r)return t;!a&&n.includes(r)&&(a=t)}}return a}function nf(e){if(!V.mounted||!V.els?.stage||!e)return!1;let t=V.els.stage,n=V.hosted?.node;if(n?.id===`AdvancedFormatting`&&n.classList.contains(`st-ws-mode-tt-assistant`)&&(String(e.outlineText||e.targetText).includes(`应用助手`)||(cc(n,!1),X(n,V.activeModule),il())),e.level===`outline`||e.level===`sub-outline`){let t=String(e.targetText||e.outlineText||``).toLowerCase(),n=V.subItems.find(e=>e.label.toLowerCase()===t)||V.subItems.find(e=>e.label.toLowerCase().includes(t));if(n)return lc(n.id),!0}let r=tf(t,e);if(!r&&e.outlineText){let t=V.subItems.find(t=>t.label.toLowerCase()===e.outlineText.toLowerCase());if(t)return lc(t.id),!0}if(!r)return!1;so(r);let i=q(r.closest(`.st-set-row, .range-block, .inline-drawer-toggle, .title_restorable, .standoutHeader`)||r),a=V.subItems.find(e=>e.el&&(e.el===i||e.el.contains(i)))||V.subItems.find(t=>e.outlineText&&t.label.toLowerCase()===e.outlineText.toLowerCase())||V.subItems[0];U()===`paged`&&a&&co(a.id),a&&sc(a.id,{scrollSidebar:!0,scrollMobTabs:!0}),G(),V.scrollSpyLockUntil=Date.now()+650;let o=t.getBoundingClientRect(),s=rs(i),c=Math.max(0,t.scrollTop+(s.top-o.top)-24);return t.scrollTo({top:c,behavior:`smooth`}),i.classList.remove(`st-ws-anchor-flash`),i.offsetWidth,i.classList.add(`st-ws-anchor-flash`),window.setTimeout(()=>i?.classList?.remove(`st-ws-anchor-flash`),1100),!0}function rf(){if(document.body.classList.contains(`st-shelf-open`))return``;let e=T();if(!e)return``;let t=Number(e.characterId),n=Number.isInteger(t)&&t>=0?e.characters?.[t]:null,r=String(n?.data?.extensions?.world??``).trim();if(r)return r;let i=String(e.chatMetadata?.world_info??``).trim();if(i)return i;let a=n?.avatar?String(n.avatar).replace(/\.[^.]+$/,``):``,o=e.worldInfo?.charLore;if(a&&Array.isArray(o)){let e=o.find(e=>e?.name===a),t=Array.isArray(e?.extraBooks)?String(e.extraBooks[0]??``).trim():``;if(t)return t}return``}function af(e,t={}){if(!V.mounted||e!==`st-ws-favorites`&&e!==`worldinfo`&&e!==`st-ui-settings`&&!o.has(e))return;if(V.activeModule===e&&!t.forceOpen&&!t.bookName&&!t.target&&!t.favKey&&!t.focusKey){cf();return}if(Q(),V.organizing=!1,V.hiddenSecOpen=!1,V.favPickerOpen=!1,e===`WI-SP-button`){if(as(),document.body.classList.add(`st-ws-open`),tt(),ua(),V.root.classList.add(`is-open`),V.root.setAttribute(`aria-hidden`,`false`),of(t),t.focusKey){let e=V.subItems.find(e=>e.key===t.focusKey);e&&lc(e.id)}else t.target&&window.setTimeout(()=>nf(t.target),40);return}as(),V.activeModule=e;let n=H(e);if(V.els.modTitle.textContent=n.title,V.els.subTitle.textContent=n.title,V.els.subSearch.value=``,V.subQuery=``,W(!1),document.body.classList.add(`st-ws-open`),tt(),ua(),V.root.classList.add(`is-open`),V.root.setAttribute(`aria-hidden`,`false`),e===`st-ws-favorites`)sd(t),Z(ll(l,t));else if(e===`worldinfo`){V.els.subCol.hidden=!0,V.els.subToggle&&(V.els.subToggle.hidden=!0),V.els.mobTabsWrap&&(V.els.mobTabsWrap.hidden=!0),V.els.layoutToggle&&(V.els.layoutToggle.hidden=!0),V.els.head.classList.remove(`has-mob-tabs`),Z(!1),V.els.head.hidden=!0,V.els.stage.classList.add(`is-worldinfo`);let e=t.bookName||rf();V.onMountWorldInfo?.(V.els.stage,{bookName:e,onOpenLegacy:()=>of(),onClose:()=>cf()})}else if(e===`st-ui-settings`){Z(!1),V.els.head.hidden=!1,V.els.stage.classList.add(`is-custom`);let e=({preserveScroll:e=!1}={})=>{e&&(V.scrollSpyLockUntil=Math.max(V.scrollSpyLockUntil,Date.now()+200));let t=V.activeSubId;V.subItems=p(`st-ui-settings`,ic(V.els.stage)),tl(),V.activeSubId=V.subItems.some(e=>e.id===t)?t:V.subItems.find(e=>!e.hidden&&!e.groupHidden)?.id??V.subItems[0]?.id??null,$(),co(V.activeSubId)};si(V.els.stage,{onSkinChange:()=>V.onSkinChange?.(),onRerender:e,onClearLocalCache:aa,onOpenModule:e=>af(e,{forceOpen:!0})}),e(),V.els.stage.scrollTop=0,Z(ll(`st-ui-settings`,t))}else Z(!1),V.els.head.hidden=!1,sf(e,n.mode),Z(ll(e,t));if(sl(),G(),t.focusKey&&e!==`worldinfo`&&e!==`st-ws-favorites`){let e=V.subItems.find(e=>e.key===t.focusKey);e&&window.setTimeout(()=>lc(e.id),20)}else t.target&&e!==`worldinfo`&&e!==`st-ws-favorites`&&window.setTimeout(()=>nf(t.target),30);V.onStateChange?.(V.activeModule)}function of(e={}){as(),V.activeModule=`WI-SP-button`,V.els.head.hidden=!1,V.els.modTitle.textContent=`世界书 · 全局设置`,V.els.subTitle.textContent=`世界书 · 全局设置`,sf(`WI-SP-button`,`generic`),Z(ll(`WI-SP-button`,e)),_(),sl(),V.onStateChange?.(`worldinfo`)}function sf(e,t){let n=document.getElementById(e),r=n?.querySelector(`:scope > .drawer-content`),i=n?.querySelector(`:scope > .drawer-toggle .drawer-icon`);if(!r)return;let a=r.classList.contains(`pinnedOpen`);V.hosted={drawerId:e,node:r,origParent:r.parentElement,origNextSibling:r.nextSibling,iconEl:i,wasPinned:a,mode:t},V.els.stage.appendChild(r),r.classList.add(`pinnedOpen`,`st-ws-hosted`),eo(r,!0),da(r,!0),i&&(i.classList.remove(`closedIcon`),i.classList.add(`openIcon`));let o=[];t===`extensions`?(r.classList.add(`st-ws-mode-ext`),X(r,V.activeModule),o=tc(r),al(r)):t===`user-settings`?(r.classList.add(`st-ws-mode-user-settings`),X(r,V.activeModule),o=us(r)):t===`formatting`?(r.querySelector(`:scope > #tt-assistant`)?cc(r,!0):(r.classList.add(`st-ws-mode-formatting`),X(r,V.activeModule)),o=ds(r)):t===`ai-config`?(r.classList.add(`st-ws-mode-ai-config`),X(r,V.activeModule),o=ec(r)):t===`generic`?(r.classList.add(`st-ws-mode-flat`),X(r,V.activeModule),o=rc(r,H(V.activeModule).title)):(r.classList.add(`st-ws-mode-flat`),o=[]),V.subItems=p(V.activeModule,o),tl(),V.activeSubId=V.subItems.find(e=>!e.hidden&&!e.groupHidden)?.id??V.subItems[0]?.id??null,$(),co(V.activeSubId),G(),V.els.stage.scrollTop=0,na.delete(V.activeModule),r.id===`right-nav-panel`&&r.querySelector(`#rm_print_characters_block`)?.dispatchEvent(new Event(`scroll`))}function cf(){V.mounted&&V.activeModule&&(Q(),V.organizing=!1,Z(!1),ir(),W(!1),as(),V.activeModule=null,document.body.classList.remove(`st-ws-open`),tt(),V.root.classList.remove(`is-open`),V.root.setAttribute(`aria-hidden`,`true`),V.onStateChange?.(null))}function lf(){return V.activeModule}function uf(){return!!V.activeModule}function df(){return!V.mounted||!V.activeModule?!1:V.ctxMenuEl?(Q(),!0):ar()?!0:V.els?.mobMoreMenu&&!V.els.mobMoreMenu.hidden?(W(!1),!0):V.root?.classList.contains(`is-sub-drawer-open`)?V.organizing?(ul(!1),!0):(Z(!1),!0):(V.activeModule===`worldinfo`&&t()||cf(),!0)}function ep(e,t){let n=e=>{let t=Math.max(176,Math.min(380,Math.round(e)));return V.root&&V.root.style.setProperty(`--st-ws-sub-w`,`${t}px`),t};n(N().wsSubWidth),e.addEventListener(`pointerdown`,r=>{r.preventDefault(),e.classList.add(`is-dragging`),e.setPointerCapture?.(r.pointerId);let i=t.getBoundingClientRect().left,a=N().wsSubWidth,o=e=>{a=n(e.clientX-i)},s=()=>{e.classList.remove(`is-dragging`),window.removeEventListener(`pointermove`,o),window.removeEventListener(`pointerup`,s),M(`wsSubWidth`,a)};window.addEventListener(`pointermove`,o),window.addEventListener(`pointerup`,s)})}function tp({onStateChange:t,onMountWorldInfo:r,onUnmountWorldInfo:i,onSkinChange:a,getQuickTools:o,triggerQuickTool:s}={}){if(V.mounted||document.getElementById(ci))return;V.mounted=!0,!rt()||R||ta||(ta=ce(()=>import(`/scripts/drawers.js`).then(e=>{R=e}),[],import.meta.url).catch(()=>{})),ua(),window.addEventListener(`tt-window-changed`,ua),window.addEventListener(`resize`,ua,{passive:!0}),V.onStateChange=t??null,V.onMountWorldInfo=r??null,V.onUnmountWorldInfo=i??null,V.onSkinChange=a??null,V.getQuickTools=o??null,V.triggerQuickTool=s??null;let c=document.createElement(`div`);c.id=ci,c.className=`st-shell-root`,c.setAttribute(`aria-hidden`,`true`),c.innerHTML=`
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
        </div>`,document.body.appendChild(c),V.root=c,V.els={modalRail:c.querySelector(`.st-ws-mrail`),subCol:c.querySelector(`.st-ws-sub`),subVeil:c.querySelector(`.st-ws-sub-veil`),subToggle:c.querySelector(`.st-ws-sub-toggle`),modTitle:c.querySelector(`.st-ws-mod-title`),favAddBtn:c.querySelector(`.st-ws-fav-add-btn`),orgBtn:c.querySelector(`.st-ws-org-btn:not(.st-ws-fav-add-btn)`),orgBar:c.querySelector(`.st-ws-org-bar`),orgHint:c.querySelector(`.st-ws-org-hint`),orgReset:c.querySelector(`.st-ws-org-reset`),subSearch:c.querySelector(`.st-ws-sub-search`),subList:c.querySelector(`.st-ws-sub-list`),head:c.querySelector(`.st-ws-head`),subTitle:c.querySelector(`.st-ws-sub-title`),mobTabsWrap:c.querySelector(`.st-ws-mob-tabs-wrap`),mobTabs:c.querySelector(`.st-ws-mob-tabs`),layoutToggle:c.querySelector(`.st-ws-layout-btn`),expandToggle:c.querySelector(`.st-ws-expand-btn`),mobMoreWrap:c.querySelector(`.st-ws-mob-more-wrap`),mobMoreBtn:c.querySelector(`.st-ws-mob-more-btn`),mobMoreMenu:c.querySelector(`.st-ws-mob-more-menu`),mobMoreLayout:c.querySelector(`.st-ws-mob-layout-item`),mobMoreExpand:c.querySelector(`.st-ws-mob-expand-item`),closeBtn:c.querySelector(`.st-ws-close-btn`),stage:c.querySelector(`.st-ws-stage`)},ep(c.querySelector(`.st-ws-sub-resizer`),V.els.subCol),c.querySelector(`.st-ws-backdrop`).addEventListener(`click`,()=>cf()),V.els.closeBtn?.addEventListener(`click`,()=>cf()),V.els.expandToggle?.addEventListener(`click`,()=>ts()),V.els.mobMoreBtn?.addEventListener(`click`,e=>{e.stopPropagation(),W(!!V.els.mobMoreMenu?.hidden)}),V.els.mobMoreLayout?.addEventListener(`click`,()=>{let e=U()===`paged`?`scroll`:`paged`;W(!1),M(`wsLayoutMode`,e)}),V.els.mobMoreExpand?.addEventListener(`click`,()=>{W(!1),ts()}),V.outsidePointerHandler=e=>{!V.ctxMenuEl||E(e.target)&&V.ctxMenuEl.contains(e.target)||Q(),V.els?.mobMoreMenu&&!V.els.mobMoreMenu.hidden&&(E(e.target)&&V.els.mobMoreWrap?.contains(e.target)||W(!1))},document.addEventListener(`pointerdown`,V.outsidePointerHandler,{passive:!0}),V.els.subToggle.addEventListener(`click`,()=>{Z(!V.root.classList.contains(`is-sub-drawer-open`))}),V.els.favAddBtn?.addEventListener(`click`,()=>{V.activeModule===`st-ws-favorites`&&(V.favPickerOpen&&n()>0?(ad(V.activeFavKey||dt()[0]?.key),tu()):(V.favPickerQuery=``,du(),cl()&&Z(!1)))}),V.els.orgBtn?.addEventListener(`click`,()=>{ul(!V.organizing)}),V.els.orgReset?.addEventListener(`click`,()=>{if(V.activeModule&&V.activeModule!==`st-ws-favorites`){for(let e of V.subItems)e.hidden&&nl(e);d(V.activeModule),V.hiddenSecOpen=!1,rl({preserveScroll:!1})}}),c.querySelector(`[data-act="close-sub"]`)?.addEventListener(`click`,()=>Z(!1)),V.els.subVeil.addEventListener(`click`,()=>Z(!1)),V.unbindSwipe?.(),V.unbindSwipe=lt(c.querySelector(`.st-ws-shell`),{maxWidth:768,extraExcludeSelector:`.st-ws-sub.is-organizing .st-ws-sub-list`,isOpen:()=>!!V.root?.classList.contains(`is-sub-drawer-open`),canOpen:()=>uf()&&!(!V.els?.subCol||V.els.subCol.hidden)&&!document.querySelector(`#st-settings-confirm-modal.is-open`),canClose:()=>uf(),onOpen:()=>Z(!0),onClose:()=>Z(!1)}),V.els.modalRail.addEventListener(`click`,e=>{let t=e.target.closest(`[data-ws-mod]`);t&&af(t.dataset.wsMod,{forceOpen:!0})}),V.els.subList.addEventListener(`click`,e=>{if(Date.now()<V.suppressSubClickUntil)return;Q();let t=e.target.closest(`[data-act]`);if(t){let e=t.dataset.act;if(e===`toggle-fav`){nu(t.dataset.subId);return}if(e===`toggle-hide`){ru(t.dataset.subId);return}if(e===`remove-fav`){od(t.dataset.favKey);return}if(e===`toggle-hidden-sec`){V.hiddenSecOpen=!V.hiddenSecOpen,$();return}}let n=e.target.closest(`.st-ws-sub-item[data-fav-key]`);if(n){ad(n.dataset.favKey),Z(!1);return}let r=e.target.closest(`.st-ws-sub-item[data-sub-id]`);r&&(lc(r.dataset.subId),Z(!1))}),V.els.subList.addEventListener(`contextmenu`,e=>{let t=e.target.closest(`.st-ws-sub-row`);t&&!t.classList.contains(`is-pinned`)&&(e.preventDefault(),su(t,e.clientX,e.clientY))}),V.els.subList.addEventListener(`scroll`,Q,{passive:!0}),cu(V.els.subList),V.els.mobTabs?.addEventListener(`click`,e=>{let t=e.target.closest(`[data-fav-key]`);if(t){ad(t.dataset.favKey);return}let n=e.target.closest(`[data-sub-id]`);n&&lc(n.dataset.subId)}),V.els.layoutToggle?.addEventListener(`click`,()=>{let e=U()===`paged`?`scroll`:`paged`;M(`wsLayoutMode`,e)}),V.els.subSearch.addEventListener(`input`,()=>{V.subQuery=V.els.subSearch.value,$()}),V.els.stage.addEventListener(`scroll`,dc,{passive:!0}),V.els.stage.addEventListener(`click`,t=>{let n=t.target.closest(`[data-fp-tab]`);if(n){V.favPickerTab=n.dataset.fpTab,V.favPickerQuery=``,du();return}let r=t.target.closest(`[data-fp-toggle]`);if(r){try{let e=JSON.parse(r.dataset.fpToggle||`{}`),t=ie(e);r.classList.toggle(`is-faved`,t);let n=r.querySelector(`.st-ws-fp-star i`);n&&(n.className=`${t?`fa-solid`:`fa-regular`} fa-star`),sl(),tu()}catch{}return}let i=t.target.closest(`[data-act="fav-run-tool"]`);if(i){V.triggerQuickTool?.(i.dataset.toolSrc||``,i.dataset.toolKey||``,i.dataset.toolLabel||``)||globalThis.toastr?.info?.(`当前未找到该快捷工具，请确认对应扩展已启用`);return}let a=t.target.closest(`[data-fav-jump]`);if(a){af(a.dataset.favJump,{forceOpen:!0});return}let o=t.target.closest(`[data-act="fav-goto-mod"]`);if(o){af(o.dataset.modId,{forceOpen:!0,focusKey:o.dataset.itemKey||``});return}let s=t.target.closest(`[data-act="remove-fav"]`);if(s){od(s.dataset.favKey);return}let c=t.target.closest(`.st-ws-sec-collapsed`);if(c){c.classList.remove(`st-ws-sec-collapsed`);return}V.activeModule===`rightNavHolder`&&t.target.closest(`.character_select, .group_select, #rm_button_back_from_create`)&&ol();let l=t.target.closest(`.inline-drawer-toggle`);if(!l||!V.hosted?.node)return;let u=l.closest(`.inline-drawer`);if(!e(u))return;let d=u.dataset.btuDrawerKey;window.setTimeout(()=>{if(!u.isConnected||(G(),!d))return;let e=ca(u),t=ra();e?Object.hasOwn(t,d)&&(delete t[d],ia()):(t[d]=!0,ia())},45)}),V.els.stage.addEventListener(`toggle`,e=>{A(e.target,`DETAILS`)&&G()},!0),V.els.stage.addEventListener(`change`,e=>{V.hosted&&A(e.target,`SELECT`)&&ol()});let l=U(),u=N().showWorkspaceFavorites!==!1;V.unsubPrefs=k(t=>{V.root&&Number.isFinite(t.wsSubWidth)&&V.root.style.setProperty(`--st-ws-sub-w`,`${t.wsSubWidth}px`);let n=t.showWorkspaceFavorites!==!1;n!==u&&(u=n,uf()&&(sl(),!n&&V.activeModule===`st-ws-favorites`&&af(`st-ui-settings`,{forceOpen:!0})));let r=t.wsLayoutMode===`paged`?`paged`:`scroll`;if(r!==l&&(l=r,uf()&&V.activeModule!==`worldinfo`)){if(uo(),co(V.activeSubId),r===`scroll`&&V.activeSubId){let t=V.subItems.find(e=>e.id===V.activeSubId);if(e(t?.el)&&t.el!==V.hosted?.node){let e=V.els.stage;e.scrollTop=Math.max(0,e.scrollTop+(t.el.getBoundingClientRect().top-e.getBoundingClientRect().top)-14)}}else r===`paged`&&(V.els.stage.scrollTop=0)}}),V.escHandler=e=>{if(e.key===`Escape`&&uf()){if(V.ctxMenuEl){Q();return}if(ar()||document.querySelector(`dialog[open], .popup[open]`))return;if(V.els?.mobMoreMenu&&!V.els.mobMoreMenu.hidden){W(!1);return}if(V.organizing){ul(!1);return}cf()}},document.addEventListener(`keydown`,V.escHandler)}function np(){Q(),window.removeEventListener(`tt-window-changed`,ua),window.removeEventListener(`resize`,ua),V.outsidePointerHandler&&(document.removeEventListener(`pointerdown`,V.outsidePointerHandler),V.outsidePointerHandler=null),V.escHandler&&(document.removeEventListener(`keydown`,V.escHandler),V.escHandler=null),V.unsubPrefs?.(),V.unsubPrefs=null,V.unbindSwipe?.(),V.unbindSwipe=null,ir(),I?.remove(),I=null,document.body.classList.remove(`st-mob-fullscreen`),cf(),V.root?.remove(),V.root=null,V.els=null,V.mounted=!1}export{o as BUILTIN_DRAWER_IDS,l as FAVORITES_MODULE_ID,cf as closeWorkspace,nf as focusWorkspaceTarget,lf as getActiveWorkspaceModule,n as getFavoritesCount,df as handleWorkspaceBack,uf as isWorkspaceOpen,tp as mountWorkspace,ne as onFavoritesChange,af as openWorkspace,ef as searchWorkspaceEntries,np as unmountWorkspace};