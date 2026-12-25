import{A as e,B as t,Bt as n,C as r,D as i,F as a,G as o,H as s,Ht as c,I as l,J as u,Jt as d,K as f,Kt as p,L as m,M as h,N as g,O as _,P as v,R as y,S as b,T as x,U as S,V as ee,W as C,Wt as w,Zt as T,_t as E,at as D,b as te,bt as ne,ct as O,dt as k,ft as re,gt as A,ht as ie,it as ae,j,k as oe,lt as se,mt as ce,n as M,ot as le,pt as ue,q as N,qt as P,rt as de,st as et,t as tt,ut as nt,v as rt,vt as it,w as at,x as ot,xt as st,y as ct,yt as lt,z as ut}from"../index.js";var dt=[`better-tavern-ui:`,`st-modern-ui:`],en=`st-settings-confirm-modal`;function tn(e){let t=String(e??``);return dt.some(e=>t.startsWith(e))}function nn(e){let t=Math.max(0,Number(e)||0);if(t<1024)return`${Math.round(t)} B`;if(t<1048576){let e=t/1024;return`${e>=100?e.toFixed(0):e>=10?e.toFixed(1):e.toFixed(2)} KB`}let n=t/1048576;return`${n>=10?n.toFixed(1):n.toFixed(2)} MB`}function rn(e=globalThis.localStorage){if(!e)return{bytes:0,count:0,keys:[]};try{let t=[],n=0;for(let r=0;r<e.length;r+=1){let i=e.key(r);if(!i||!tn(i))continue;let a=e.getItem(i)??``;n+=(i.length+a.length)*2,t.push(i)}return{bytes:n,count:t.length,keys:t}}catch{return{bytes:0,count:0,keys:[]}}}function an({storage:e=globalThis.localStorage,clearMemory:t=!0,onAfterClear:n}={}){let r=rn(e);if(e)for(let t of r.keys)try{e.removeItem(t)}catch{}if(t){try{u()}catch{}try{globalThis.dispatchEvent?.(new CustomEvent(`btu:local-cache-cleared`))}catch{}}try{n?.()}catch{}let i=rn(e);return{clearedBytes:r.bytes,clearedCount:r.count,remainingBytes:i.bytes,remainingCount:i.count}}var F=null,on=!1,sn=null;function cn(){return F&&document.body?.contains(F)||(F=document.createElement(`div`),F.id=en,F.className=`st-shell-root`,F.setAttribute(`aria-hidden`,`true`),F.addEventListener(`click`,e=>{if(e.target===F){un();return}let t=typeof e.target?.closest==`function`?e.target.closest(`[data-sc-act]`):null;if(!t)return;let n=t.dataset.scAct;if(n===`cancel`)un();else if(n===`confirm`){let e=sn;un(),e?.()}}),document.body.appendChild(F)),F}function ln({title:e,lead:t,items:r=[],safeNote:i=``,confirmLabel:a=`确认`,onConfirm:o}={}){let s=cn();sn=typeof o==`function`?o:null,on=!0;let c=r.length?`<ul class="st-sc-list">${r.map(e=>`<li>${n(e)}</li>`).join(``)}</ul>`:``,l=i?`<p class="st-sc-safe"><i class="fa-solid fa-shield-halved" aria-hidden="true"></i><span>${n(i)}</span></p>`:``;s.innerHTML=`
        <div class="st-sc-card" role="dialog" aria-modal="true" aria-label="${n(e||`确认操作`)}">
            <header class="st-sc-head">
                <div class="st-sc-title-wrap">
                    <span class="st-sc-ico"><i class="fa-solid fa-triangle-exclamation" aria-hidden="true"></i></span>
                    <h3>${n(e||`确认操作`)}</h3>
                </div>
                <button type="button" class="st-icon-btn" data-sc-act="cancel" title="关闭">
                    <i class="fa-solid fa-xmark" aria-hidden="true"></i>
                </button>
            </header>
            <div class="st-sc-body">
                ${t?`<p class="st-sc-lead">${n(t)}</p>`:``}
                ${c?`<div class="st-sc-warn-box">${c}</div>`:``}
                ${l}
            </div>
            <footer class="st-sc-foot">
                <button type="button" class="st-btn st-btn-ghost" data-sc-act="cancel">取消</button>
                <button type="button" class="st-btn st-btn-danger" data-sc-act="confirm">${n(a)}</button>
            </footer>
        </div>`,s.classList.add(`is-open`),s.setAttribute(`aria-hidden`,`false`),s.querySelector(`[data-sc-act="cancel"]`)?.focus?.({preventScroll:!0})}function un(){sn=null,on=!1,F&&(F.classList.remove(`is-open`),F.setAttribute(`aria-hidden`,`true`))}function dn(){return on?(un(),!0):!1}function er(e,t){if(typeof e?.getPreview==`function`){let n=e.getPreview(t);if(n&&typeof n==`object`)return n}return e?.preview||{bg:`#232630`,card:`#2e3240`,accent:`#4e94ff`,style:`flat`}}function tr(e,t,r){return e.map(e=>{let i=er(e,ot(e,r?.[e.id])),a=e.id===t,o=i.style||`flat`;return`
                <button type="button" class="st-skin-card${a?` is-active`:``}" data-skin="${n(e.id)}" aria-pressed="${a?`true`:`false`}">
                    <span class="st-skin-preview is-${n(o)}" style="--pv-bg:${n(i.bg||`#232630`)};--pv-card:${n(i.card||`#ffffff`)};--pv-accent:${n(i.accent||`#4e94ff`)}" aria-hidden="true">
                        <span class="st-skin-pv-bar"></span>
                        <span class="st-skin-pv-body">
                            <span class="st-skin-pv-tile"></span>
                            <span class="st-skin-pv-tile"></span>
                        </span>
                    </span>
                    <span class="st-skin-card-meta">
                        <span class="st-skin-card-name">${n(e.label)}</span>
                        <i class="fa-solid fa-check st-skin-card-chk" aria-hidden="true"></i>
                    </span>
                </button>`}).join(``)}function nr(e,t){let r=t[e.key];if(e.type===`swatches`){let t=Array.isArray(e.items)?e.items:[];return`
            <div class="st-set-row st-skin-ctrl-stack">
                <div class="st-set-row-info">
                    <span class="st-set-row-t">${n(e.label)}</span>
                    ${e.desc?`<span class="st-set-row-s">${n(e.desc)}</span>`:``}
                </div>
                <div class="st-skin-swatches" data-skin-ctrl-swatches="${n(e.key)}">
                    ${t.map(t=>{let i=r===t.id,a=t.swatch||t.color||`#78b4ff`,o=t.accent||t.color||a;return`
                                <button type="button" class="st-skin-swatch${i?` is-active`:``}"
                                    data-skin-swatch-key="${n(e.key)}"
                                    data-skin-swatch-id="${n(t.id)}"
                                    aria-pressed="${i?`true`:`false`}"
                                    title="${n(t.title||t.label)}">
                                    <span class="st-skin-swatch-dot" style="--sw-bg:${n(a)};--sw-ring:${n(o)}" aria-hidden="true"></span>
                                    <span class="st-skin-swatch-name">${n(t.label)}</span>
                                </button>`}).join(``)}
                </div>
            </div>`}if(e.type===`color`){let t=String(r||`#78b4ff`);return`
            <div class="st-set-row">
                <div class="st-set-row-info">
                    <span class="st-set-row-t">${n(e.label)}</span>
                    ${e.desc?`<span class="st-set-row-s">${n(e.desc)}</span>`:``}
                </div>
                <label class="st-skin-color-wrap">
                    <input type="color" class="st-skin-color-input" data-skin-color-key="${n(e.key)}" value="${n(t)}">
                    <span class="st-skin-color-hex" data-skin-color-hex="${n(e.key)}">${n(t.toUpperCase())}</span>
                </label>
            </div>`}if(e.type===`segment`){let t=Array.isArray(e.options)?e.options:[];return`
            <div class="st-set-row">
                <div class="st-set-row-info">
                    <span class="st-set-row-t">${n(e.label)}</span>
                    ${e.desc?`<span class="st-set-row-s">${n(e.desc)}</span>`:``}
                </div>
                <div class="st-seg">
                    ${t.map(t=>`<button type="button" data-skin-seg-key="${n(e.key)}" data-skin-seg-val="${n(t.value)}"${r===t.value?` class="is-active"`:``}>${n(t.label)}</button>`).join(``)}
                </div>
            </div>`}if(e.type===`range`){let t=Number(r??e.min??0),i=e.unit||``;return`
            <div class="st-set-row">
                <div class="st-set-row-info">
                    <span class="st-set-row-t">${n(e.label)}</span>
                    ${e.desc?`<span class="st-set-row-s">${n(e.desc)}</span>`:``}
                </div>
                <div class="st-set-range-wrap">
                    <input type="range" class="st-skin-range-input" data-skin-range-key="${n(e.key)}" data-skin-range-unit="${n(i)}" min="${e.min??0}" max="${e.max??100}" step="${e.step??1}" value="${t}">
                    <span class="st-set-range-val" data-skin-range-val="${n(e.key)}">${t}${n(i)}</span>
                </div>
            </div>`}return e.type===`toggle`?`
            <label class="st-set-row st-set-check-row">
                <div class="st-set-row-info">
                    <span class="st-set-row-t">${n(e.label)}</span>
                    ${e.desc?`<span class="st-set-row-s">${n(e.desc)}</span>`:``}
                </div>
                <input type="checkbox" class="st-skin-toggle-input" data-skin-toggle-key="${n(e.key)}"${r?` checked`:``}>
            </label>`:``}function rr(e,t){if(!e||!t||typeof t!=`object`)return!1;let n=e.defaultOptions||{};for(let[e,r]of Object.entries(t))if(Object.hasOwn(n,e)&&r!==n[e])return!0;return!1}var ir=[`mobReadLayoutMode`,`mobReadSinglePos`,`mobReadAutoHide`,`mobReadScrollUpReveal`,`mobReadIdleHideSec`,`readBlankTapMode`,`readExitTwoStep`,`mobReadTabSide`,`mobReadTabOffset`,`mobReadNavDir`,`mobReadNavV`,`mobReadNavH`,`mobReadSetDir`,`mobReadSetV`,`mobReadSetH`,`mobReadDoubleTap`],ar=[`pcReadLayoutMode`,`pcReadSinglePos`,`pcReadAutoHide`,`pcReadScrollUpReveal`,`pcReadIdleHideSec`,`readBlankTapMode`,`readExitTwoStep`,`pcReadNavDir`,`pcReadNavV`,`pcReadNavH`,`pcReadSetDir`,`pcReadSetV`,`pcReadSetH`];function or(e,t){let n=e===`pc`?t.pcReadAutoHide!==!1:t.mobReadAutoHide!==!1,r=e===`pc`?t.pcReadScrollUpReveal!==!1:t.mobReadScrollUpReveal!==!1,i=e===`pc`?t.pcReadIdleHideSec:t.mobReadIdleHideSec,a=Number.isFinite(Number(i))?Math.round(Number(i)):5,o=t.readBlankTapMode||`single`;return`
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
        </div>`}function sr(e){let t=lt(e.readSetOrder),r=e.readSetFoldEnabled!==!1,i=new Set(it(e.readSetFolded)),a=e.showWorkspaceFavorites!==!1;return t.map((e,o)=>{let s=A.get(e);if(!s)return``;let c=i.has(e),l=e===`favorites`&&!a;return`
                <div class="st-rl-order-item${c&&r?` is-folded`:``}${l?` is-muted`:``}" data-order-id="${n(e)}">
                    <span class="st-rl-order-drag" title="拖动调整顺序" aria-hidden="true">
                        <i class="fa-solid fa-grip-vertical"></i>
                    </span>
                    <i class="${n(s.icon)} st-rl-order-ico" aria-hidden="true"></i>
                    <span class="st-rl-order-name">${n(s.label)}</span>
                    ${l?`<span class="st-rl-order-tag">已关闭</span>`:``}
                    <div class="st-rl-order-acts">
                        <button type="button" class="st-rl-move-btn" data-order-move="up" data-order-id="${n(e)}" title="上移" aria-label="上移"${o===0?` disabled`:``}>
                            <i class="fa-solid fa-chevron-up" aria-hidden="true"></i>
                        </button>
                        <button type="button" class="st-rl-move-btn" data-order-move="down" data-order-id="${n(e)}" title="下移" aria-label="下移"${o===t.length-1?` disabled`:``}>
                            <i class="fa-solid fa-chevron-down" aria-hidden="true"></i>
                        </button>
                        ${r?`<button type="button" class="st-rl-fold-btn${c?` is-folded`:``}" data-order-fold="${n(e)}" title="${c?`点击放到主栏显示`:`点击收纳到更多弹层`}">
                                       ${c?`收进更多`:`主栏显示`}
                                   </button>`:``}
                    </div>
                </div>`}).join(``)}var cr={left:`左侧`,right:`右侧`,top:`顶部`,bottom:`底部`};function I(e,t){return`${(e/t*100).toFixed(2)}%`}function lr(e,t,n){let r=n.dir===`horizontal`?[[`top`,`顶部`],[`bottom`,`底部`]]:[[`top`,`偏上`],[`middle`,`居中`],[`bottom`,`靠下`]],i=n.dir===`horizontal`?[[`left`,`靠左`],[`center`,`居中`],[`right`,`靠右`]]:[[`left`,`左侧`],[`right`,`右侧`]];return`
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
        </div>`}function ur(e){let t=e.mobReadTabSide||`right`,n=Math.min(100,Math.max(0,Math.round(Number(e.mobReadTabOffset??50)))),r=t===`top`||t===`bottom`?[[6,`靠左`],[50,`居中`],[94,`靠右`]]:[[4,`靠上`],[50,`居中`],[92,`靠下`]];return`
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
        </div>`}function dr(e,t){if(!e)return;let r=t?`mob`:`pc`,i=`expanded`,a=document.querySelectorAll(`#top-settings-holder > .drawer`).length,o=Math.max(8,a>0?a+1:10),s=I(ce.sheldLeft,ce.width),c=I(ce.sheldRight-ce.sheldLeft,ce.width);e.innerHTML=`
        <header class="st-set-card-head">
            <div class="st-phone-card-head-row">
                <div class="st-set-card-title-row">
                    <i class="fa-solid fa-sliders" aria-hidden="true"></i>
                    <h3 class="st-set-card-h">阅读页工具栏布局</h3>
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
            <div class="st-set-row st-rl-theme-src-row">
                <div class="st-set-row-info">
                    <span class="st-set-row-t">阅读栏配色来源</span>
                    <span class="st-set-row-s">选择阅读页顶栏与按钮跟随插件主题，或跟随酒馆当前主题</span>
                </div>
                <div class="st-seg">
                    <button type="button" data-rl-theme-src="plugin">插件主题</button>
                    <button type="button" data-rl-theme-src="tavern">酒馆主题</button>
                </div>
            </div>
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
        </div>`;let l=e.querySelector(`.st-rl-dev-hint`),u=e.querySelector(`.st-rl-pane-pc`),d=e.querySelector(`.st-rl-pane-mob`),f=e.querySelector(`.st-rl-pc-single-wrap`),p=e.querySelector(`.st-pc-editor`),m=e.querySelector(`.st-rl-mob-single-wrap`),h=e.querySelector(`.st-rl-mob-dual-wrap`),g=e.querySelector(`.st-set-rl-sel-toolbar`),_=e.querySelector(`.st-set-rl-fold-enabled`),v=e.querySelector(`.st-rl-order-list`),y=e.querySelector(`.st-pc-nav-body`),b=e.querySelector(`.st-pc-set-body`),x=e.querySelector(`.st-pc-nav`),S=e.querySelector(`.st-pc-set`),ee=e.querySelector(`.st-pc-sim-status`),C=e.querySelector(`.st-set-mob-dbltap`),w=e.querySelector(`.st-phone-ear-body`),T=e.querySelector(`.st-phone-nav-body`),te=e.querySelector(`.st-phone-set-body`),O=e.querySelector(`.st-phone-ear`),A=e.querySelector(`.st-mob-nav`),j=e.querySelector(`.st-mob-set`),oe=e.querySelector(`.st-mob-sim-status`),se=e.querySelector(`.st-phone-sim-tip`),M=e.querySelector(`.st-phone-screen`),le=Array.from({length:o},(e,t)=>`<span class="st-phone-set-dot${t===o-1?` is-gear`:``}"></span>`).join(``);S&&(S.innerHTML=le),j&&(j.innerHTML=le);let N=()=>{let t=D();for(let t of e.querySelectorAll(`[data-rl-tab]`)){let e=t.dataset.rlTab===r;t.classList.toggle(`is-active`,e),t.setAttribute(`aria-selected`,e?`true`:`false`)}if(u&&(u.hidden=r!==`pc`),d&&(d.hidden=r!==`mob`),l){let e=t.pcReadLayoutMode===`single`?`single`:`dual`,n=t.mobReadLayoutMode===`dual`?`dual`:`single`;l.textContent=r===`pc`?e===`single`?`顶部显示头像详情与设置项，输入框上方提供消息顶/底小按钮，单击空白即可显隐`:`宽屏时双栏常驻显示，窗口较窄时自动收起`:n===`single`?`顶部显示头像详情与设置项，输入框上方提供消息顶/底小按钮，单击空白或上下滑动显隐`:`手机或窄屏默认收起为贴边按钮，点击即可展开`}let a=t.pcReadLayoutMode===`single`,s=t.mobReadLayoutMode!==`dual`,c=t.readChromeThemeSource===`tavern`?`tavern`:`plugin`;for(let t of e.querySelectorAll(`[data-rl-theme-src]`))t.classList.toggle(`is-active`,t.dataset.rlThemeSrc===c);for(let t of e.querySelectorAll(`[data-rl-mode-dev]`)){let e=t.dataset.rlModeDev===`pc`?a?`single`:`dual`:s?`single`:`dual`;t.classList.toggle(`is-active`,t.dataset.rlMode===e)}f&&(f.hidden=!a),p&&(p.hidden=a),m&&(m.hidden=!s),h&&(h.hidden=s);let g=ne(t,ce,{navCount:5,setCount:o}),{width:_,height:v}=g.viewport;x&&(x.dataset.dir=g.nav.dir,x.style.left=I(g.nav.x,_),x.style.top=I(g.nav.y,v),x.style.width=I(g.nav.w,_),x.style.height=I(g.nav.h,v)),S&&(S.dataset.dir=g.set.dir,S.style.left=I(g.set.x,_),S.style.top=I(g.set.y,v),S.style.width=I(g.set.w,_),S.style.height=I(g.set.h,v)),ee&&(ee.classList.toggle(`is-adjusted`,g.adjusted),ee.innerHTML=g.adjusted?`<i class="fa-solid fa-wand-magic-sparkles" aria-hidden="true"></i> ${n(g.conflictNote)}`:`<i class="fa-solid fa-check" aria-hidden="true"></i> 布局正常，无重叠`);let y=st(t,ie,{navCount:6,setCount:o}),{width:b,height:C}=y.viewport,w=i===`collapsed`;for(let t of e.querySelectorAll(`[data-sim-mode]`))t.classList.toggle(`is-active`,t.dataset.simMode===i);if(M?.classList.toggle(`is-sim-collapsed`,w),O&&(O.hidden=!w,O.dataset.edgeSide=y.ear.side,O.style.left=I(y.ear.x,b),O.style.top=I(y.ear.y,C),O.style.width=I(y.ear.w,b),O.style.height=I(y.ear.h,C)),A&&(A.hidden=w,A.dataset.dir=y.nav.dir,A.style.left=I(y.nav.x,b),A.style.top=I(y.nav.y,C),A.style.width=I(y.nav.w,b),A.style.height=I(y.nav.h,C)),j&&(j.hidden=w,j.dataset.dir=y.set.dir,j.style.left=I(y.set.x,b),j.style.top=I(y.set.y,C),j.style.width=I(y.set.w,b),j.style.height=I(y.set.h,C)),oe){if(w){oe.classList.remove(`is-adjusted`);let e=cr[y.ear.side]||`右侧`;oe.innerHTML=`<i class="fa-solid fa-eye-slash" aria-hidden="true"></i> 收起态：贴边按钮位于${e}（${y.ear.offset}%）`}else oe.classList.toggle(`is-adjusted`,y.adjusted),oe.innerHTML=y.adjusted?`<i class="fa-solid fa-wand-magic-sparkles" aria-hidden="true"></i> ${n(y.conflictNote)}`:`<i class="fa-solid fa-check" aria-hidden="true"></i> 布局正常，无重叠`}se&&(se.textContent=w?t.mobReadDoubleTap?`点击贴边按钮或双击屏幕可预览展开`:`点击贴边按钮可预览展开`:`点击空白处或收起按钮可预览收起`)},P=()=>{let e=D();g&&(g.checked=e.readSelectionToolbar!==!1),f&&(f.innerHTML=or(`pc`,e)),m&&(m.innerHTML=or(`mob`,e)),_&&(_.checked=e.readSetFoldEnabled!==!1),v&&(v.innerHTML=sr(e)),y&&(y.innerHTML=lr(`pc`,`nav`,E(e.pcReadNavDir,e.pcReadNavV,e.pcReadNavH,`right`))),b&&(b.innerHTML=lr(`pc`,`set`,E(e.pcReadSetDir,e.pcReadSetV,e.pcReadSetH,`right`))),C&&(C.checked=!!e.mobReadDoubleTap),w&&(w.innerHTML=ur(e)),T&&(T.innerHTML=lr(`mob`,`nav`,E(e.mobReadNavDir,e.mobReadNavV,e.mobReadNavH,`right`))),te&&(te.innerHTML=lr(`mob`,`set`,E(e.mobReadSetDir,e.mobReadSetV,e.mobReadSetH,`right`))),N()};if(P(),C?.addEventListener(`change`,()=>{k(`mobReadDoubleTap`,C.checked),N()}),g?.addEventListener(`change`,()=>{k(`readSelectionToolbar`,g.checked)}),_?.addEventListener(`change`,()=>{k(`readSetFoldEnabled`,_.checked),P()}),e.addEventListener(`change`,t=>{let n=t.target instanceof HTMLInputElement?t.target:null;if(n){if(n.classList.contains(`st-set-rl-autohide`)){let e=n.dataset.rlSingleDev===`pc`?`pc`:`mob`;k(e===`pc`?`pcReadAutoHide`:`mobReadAutoHide`,n.checked)}else if(n.classList.contains(`st-set-rl-scrollup`)){let e=n.dataset.rlSingleDev===`pc`?`pc`:`mob`;k(e===`pc`?`pcReadScrollUpReveal`:`mobReadScrollUpReveal`,n.checked)}else if(n.classList.contains(`st-set-rl-twostep`)){k(`readExitTwoStep`,n.checked);for(let t of e.querySelectorAll(`.st-set-rl-twostep`))t!==n&&(t.checked=n.checked)}}}),v){let e=null,t=()=>{if(!e)return;e.item.classList.remove(`is-dragging`),v.classList.remove(`is-reordering`);let t=[...v.querySelectorAll(`.st-rl-order-item`)].map(e=>e.dataset.orderId).filter(Boolean);e=null,t.length>0&&(k(`readSetOrder`,t),P())};v.addEventListener(`pointerdown`,t=>{let n=t.target instanceof Element?t.target.closest(`.st-rl-order-drag`):null;if(!n)return;let r=n.closest(`.st-rl-order-item`);if(r instanceof HTMLElement){t.preventDefault(),e={item:r,pointerId:t.pointerId},r.classList.add(`is-dragging`),v.classList.add(`is-reordering`);try{n.setPointerCapture?.(t.pointerId)}catch{}}}),v.addEventListener(`pointermove`,t=>{if(!e||t.pointerId!==e.pointerId)return;let n=[...v.querySelectorAll(`.st-rl-order-item:not(.is-dragging)`)],r=!1;for(let i of n){let n=i.getBoundingClientRect();if(t.clientY<n.top+n.height/2){v.insertBefore(e.item,i),r=!0;break}}r||v.appendChild(e.item)}),v.addEventListener(`pointerup`,n=>{e&&n.pointerId===e.pointerId&&t()}),v.addEventListener(`pointercancel`,n=>{e&&n.pointerId===e.pointerId&&t()})}e.addEventListener(`click`,e=>{let t=e.target instanceof HTMLElement?e.target:null;if(!t)return;let n=t.closest(`[data-rl-mode-dev]`);if(n){let e=n.dataset.rlModeDev===`pc`?`pc`:`mob`,t=n.dataset.rlMode===`single`?`single`:`dual`;k(e===`pc`?`pcReadLayoutMode`:`mobReadLayoutMode`,t),P();return}let a=t.closest(`[data-rl-single-pos]`);if(a){let e=a.dataset.rlSingleDev===`pc`?`pc`:`mob`,t=a.dataset.rlSinglePos;k(e===`pc`?`pcReadSinglePos`:`mobReadSinglePos`,t),P();return}let o=t.closest(`[data-rl-blank-tap]`);if(o){k(`readBlankTapMode`,o.dataset.rlBlankTap),P();return}let s=t.closest(`[data-rl-idle-sec]`);if(s){let e=s.dataset.rlIdleDev===`pc`?`pc`:`mob`;k(e===`pc`?`pcReadIdleHideSec`:`mobReadIdleHideSec`,Number(s.dataset.rlIdleSec)),P();return}let c=t.closest(`[data-rl-theme-src]`);if(c){k(`readChromeThemeSource`,c.dataset.rlThemeSrc),P();return}if(t.closest(`.st-rl-order-reset`)){k(`readSetOrder`,[...ue]),k(`readSetFolded`,[...re]),k(`readSetFoldEnabled`,ae.readSetFoldEnabled),P();return}let l=t.closest(`[data-order-move]`);if(l){let e=l.dataset.orderId,t=l.dataset.orderMove,n=lt(D().readSetOrder),r=n.indexOf(e),i=t===`up`?r-1:r+1;if(r>=0&&i>=0&&i<n.length){let[e]=n.splice(r,1);n.splice(i,0,e),k(`readSetOrder`,n),P()}return}let u=t.closest(`[data-order-fold]`);if(u){let e=u.dataset.orderFold,t=new Set(it(D().readSetFolded));t.has(e)?t.delete(e):t.add(e),k(`readSetFolded`,[...t]),P();return}let d=t.closest(`[data-rl-tab]`);if(d){r=d.dataset.rlTab===`mob`?`mob`:`pc`,N();return}let f=t.closest(`[data-sim-mode]`);if(f){i=f.dataset.simMode===`collapsed`?`collapsed`:`expanded`,N();return}if(t.closest(`.st-phone-ear`)){i=`expanded`,N();return}if(t.closest(`.st-phone-nav-chip.is-collapse`)){i=`collapsed`,N();return}if(t.closest(`.st-phone-reset-btn`)){let e=r===`pc`?ar:ir;for(let t of e)k(t,ae[t]);P();return}let p=t.closest(`[data-mob-tab-side]`);if(p){k(`mobReadTabSide`,p.dataset.mobTabSide),i=`collapsed`,P();return}let m=t.closest(`[data-mob-tab-preset]`);if(m){let e=Number(m.dataset.mobTabPreset);k(`mobReadTabOffset`,e),i=`collapsed`,P();return}let h=t.closest(`[data-rl-bar]`);if(h){let e=h.dataset.rlDev===`pc`?`pc`:`mob`,t=h.dataset.rlBar===`nav`,n=e===`pc`?`pcRead`:`mobRead`,r=t?`Nav`:`Set`,a=`${n}${r}Dir`,o=`${n}${r}V`,s=`${n}${r}H`,c=t?`left`:`right`;if(h.dataset.rlDir){let e=h.dataset.rlDir,t=D(),n=E(e,t[o],t[s],c);k(a,n.dir),k(o,n.v),k(s,n.hAlign)}else h.dataset.rlV?k(o,h.dataset.rlV):h.dataset.rlH&&k(s,h.dataset.rlH);e===`mob`&&(i=`expanded`),P()}}),e.addEventListener(`input`,t=>{let n=t.target instanceof HTMLInputElement&&t.target.classList.contains(`st-mob-tab-offset`)?t.target:null;if(!n)return;let r=Number(n.value);k(`mobReadTabOffset`,r);let a=e.querySelector(`.st-mob-tab-offset-val`);a&&(a.textContent=`${r}%`);for(let t of e.querySelectorAll(`[data-mob-tab-preset]`))t.classList.toggle(`is-active`,Math.abs(r-Number(t.dataset.mobTabPreset))<=2);i=`collapsed`,N()}),M?.addEventListener(`click`,e=>{e.target.closest(`.st-phone-ear, .st-phone-nav, .st-phone-set`)||i===`expanded`&&(i=`collapsed`,N())}),M?.addEventListener(`dblclick`,e=>{e.target.closest(`.st-phone-ear, .st-phone-nav, .st-phone-set`)||D().mobReadDoubleTap&&i===`collapsed`&&(i=`expanded`,N())})}function ei(e,{onSkinChange:t,onRerender:i,onClearLocalCache:a}={}){if(!e)return;let o=D(),s=window.innerWidth<=768,c=ct(),l=te(o.skin),u=ot(l,o.skinOptions?.[l.id]),d=Array.isArray(l.controls)&&l.controls.length>0,f=d&&rr(l,o.skinOptions?.[l.id]),p=!!l?.capabilities?.reader,m=o.skinScope===`shell`?`shell`:`all`,h=o.wsLayoutMode===`paged`?`paged`:`scroll`,g=o.mobHubLayout===`list`?`list`:`grid`,v=o.shelfMobToolbarMode===`button`||o.shelfMobToolbarMode===`fixed`?o.shelfMobToolbarMode:`scroll`,y=l?.description||`跟随酒馆当前主题与自定义样式`,S=l?.label||`当前主题`,ee=l?.optionsTitle||`${S}选项`;e.innerHTML=`
        <div class="st-set-page">
            <section class="st-set-card">
                <header class="st-set-card-head">
                    <div class="st-set-card-title-row">
                        <i class="fa-solid fa-palette" aria-hidden="true"></i>
                        <h3 class="st-set-card-h">外观与主题</h3>
                    </div>
                    <p class="st-set-card-desc">选择书架与界面外观，部分主题支持自定义配色或同步至聊天页</p>
                </header>
                <div class="st-set-group-list">
                    <div class="st-set-row st-skin-ctrl-stack">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">界面主题</span>
                            <span class="st-set-row-s">${n(y)}</span>
                        </div>
                        <div class="st-skin-grid" role="group" aria-label="选择界面主题">
                            ${tr(c,l.id,o.skinOptions)}
                        </div>
                    </div>
                    ${p?`<div class="st-set-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">${n(S)}生效范围</span>
                            <span class="st-set-row-s">选择仅应用于书架与设置页，或同时应用于聊天页</span>
                        </div>
                        <div class="st-seg">
                            <button type="button" data-skin-scope="shell"${m===`shell`?` class="is-active"`:``}>仅书架</button>
                            <button type="button" data-skin-scope="all"${m===`all`?` class="is-active"`:``}>全部界面</button>
                        </div>
                    </div>`:``}
                    ${d?`<div class="st-skin-opts-box">
                        <div class="st-skin-opts-head">
                            <span class="st-skin-opts-title">${n(ee)}</span>
                            ${f?`<button type="button" class="st-btn st-btn-ghost st-skin-opts-reset">
                                           <i class="fa-solid fa-rotate-left" aria-hidden="true"></i> 恢复默认
                                       </button>`:``}
                        </div>
                        <div class="st-set-group-list">
                            ${l.controls.map(e=>nr(e,u)).join(``)}
                        </div>
                    </div>`:``}
                    <label class="st-set-row st-set-check-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">同步当前主题的边栏样式与图标</span>
                            <span class="st-set-row-s">保留当前酒馆主题的边栏外观与自定义图标</span>
                        </div>
                        <input type="checkbox" class="st-set-sync-theme-chrome"${o.syncThemeChrome===!1?``:` checked`}>
                    </label>
                </div>
            </section>

            <section class="st-set-card">
                <header class="st-set-card-head">
                    <div class="st-set-card-title-row">
                        <i class="fa-solid fa-table-columns" aria-hidden="true"></i>
                        <h3 class="st-set-card-h">设置页与导航</h3>
                    </div>
                    <p class="st-set-card-desc">调整设置页浏览方式与手机端底栏菜单样式</p>
                </header>
                <div class="st-set-group-list">
                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">设置页浏览方式</span>
                            <span class="st-set-row-s">选择整页滚动浏览，或每次仅显示一个分组</span>
                        </div>
                        <div class="st-seg">
                            <button type="button" data-ws-layout="scroll"${h===`scroll`?` class="is-active"`:``}>平铺滚动</button>
                            <button type="button" data-ws-layout="paged"${h===`paged`?` class="is-active"`:``}>分页浏览</button>
                        </div>
                    </div>

                    <label class="st-set-row st-set-check-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">显示设置收藏栏</span>
                            <span class="st-set-row-s">在导航栏与设置页顶部显示「收藏」入口，集中访问常用设置与快捷工具</span>
                        </div>
                        <input type="checkbox" class="st-set-ws-favorites"${o.showWorkspaceFavorites===!1?``:` checked`}>
                    </label>

                    <label class="st-set-row st-set-check-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">手机端打开收藏页默认展开目录</span>
                            <span class="st-set-row-s">在手机端进入设置收藏页时自动展开左侧目录栏</span>
                        </div>
                        <input type="checkbox" class="st-set-mob-fav-auto-sub"${o.mobWsFavAutoOpenSub===!1?``:` checked`}>
                    </label>

                    <label class="st-set-row st-set-check-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">手机端打开设置页默认展开目录</span>
                            <span class="st-set-row-s">在手机端进入其他设置页时自动展开左侧大纲目录栏</span>
                        </div>
                        <input type="checkbox" class="st-set-mob-ws-auto-sub"${o.mobWsSettingsAutoOpenSub?` checked`:``}>
                    </label>

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">手机端「酒馆」菜单样式</span>
                            <span class="st-set-row-s">选择底栏「酒馆」按钮展开后的排布方式</span>
                        </div>
                        <div class="st-seg">
                            <button type="button" data-mob-hub="grid"${g===`grid`?` class="is-active"`:``}>网格图标</button>
                            <button type="button" data-mob-hub="list"${g===`list`?` class="is-active"`:``}>纵向列表</button>
                        </div>
                    </div>
                </div>
            </section>

            <section class="st-set-card">
                <header class="st-set-card-head">
                    <div class="st-set-card-title-row">
                        <i class="fa-solid fa-book-open" aria-hidden="true"></i>
                        <h3 class="st-set-card-h">角色卡书架</h3>
                    </div>
                    <p class="st-set-card-desc">自定义书架默认视图、卡片大小与显示内容</p>
                </header>
                <div class="st-set-subhead">视图与卡片大小</div>
                <div class="st-set-group-list">
                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">默认视图</span>
                            <span class="st-set-row-s">可在书架右上角随时切换</span>
                        </div>
                        <div class="st-seg">
                            <button type="button" data-view="cover"${o.view===`cover`?` class="is-active"`:``}>封面墙</button>
                            <button type="button" data-view="grid"${o.view===`grid`?` class="is-active"`:``}>详情网格</button>
                            <button type="button" data-view="list"${o.view===`list`?` class="is-active"`:``}>列表</button>
                        </div>
                    </div>

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">
                                电脑端卡片宽度
                                ${s?``:`<span class="st-set-badge-now">当前设备</span>`}
                            </span>
                            <span class="st-set-row-s">宽屏下封面墙每张卡片的最小宽度</span>
                        </div>
                        <div class="st-set-range-wrap">
                            <input type="range" class="st-set-width-pc" min="124" max="260" step="4" value="${o.cardWidthDesktop}">
                            <span class="st-set-range-val st-val-pc">${o.cardWidthDesktop}px</span>
                        </div>
                    </div>

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">
                                手机端卡片宽度
                                ${s?`<span class="st-set-badge-now">当前设备</span>`:``}
                            </span>
                            <span class="st-set-row-s">手机与窄屏下封面墙每张卡片的最小宽度</span>
                        </div>
                        <div class="st-set-range-wrap">
                            <input type="range" class="st-set-width-mob" min="86" max="186" step="4" value="${o.cardWidthMobile}">
                            <span class="st-set-range-val st-val-mob">${o.cardWidthMobile}px</span>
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
                            <button type="button" data-click="open"${o.clickAction===`open`?` class="is-active"`:``}>直接进入对话</button>
                            <button type="button" data-click="detail"${o.clickAction===`detail`?` class="is-active"`:``}>打开详情与存档</button>
                        </div>
                    </div>

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">手机端工具栏</span>
                            <span class="st-set-row-s">下滑找卡时自动收起操作与标签栏，留出更大视野</span>
                        </div>
                        <div class="st-seg">
                            <button type="button" data-mob-toolbar="scroll"${v===`scroll`?` class="is-active"`:``}>下滑隐藏</button>
                            <button type="button" data-mob-toolbar="button"${v===`button`?` class="is-active"`:``}>按键收起</button>
                            <button type="button" data-mob-toolbar="fixed"${v===`fixed`?` class="is-active"`:``}>始终显示</button>
                        </div>
                    </div>

                    <label class="st-set-row st-set-check-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">显示角色标签</span>
                            <span class="st-set-row-s">在书架卡片上显示角色绑定的标签</span>
                        </div>
                        <input type="checkbox" class="st-set-badge"${o.showBadge?` checked`:``}>
                    </label>

                    <label class="st-set-row st-set-check-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">显示最近阅读时间</span>
                            <span class="st-set-row-s">在卡片底部显示上次聊天时间</span>
                        </div>
                        <input type="checkbox" class="st-set-time"${o.showTime?` checked`:``}>
                    </label>
                </div>
            </section>

            <section class="st-set-card">
                <header class="st-set-card-head">
                    <div class="st-set-card-title-row">
                        <i class="fa-solid fa-book-atlas" aria-hidden="true"></i>
                        <h3 class="st-set-card-h">世界书</h3>
                    </div>
                    <p class="st-set-card-desc">设置世界书书库与编辑器的默认显示方式</p>
                </header>
                <div class="st-set-group-list">
                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">书库默认视图</span>
                            <span class="st-set-row-s">可在世界书顶栏随时切换</span>
                        </div>
                        <div class="st-seg">
                            <button type="button" data-wiview="grid"${o.wiBookView===`list`?``:` class="is-active"`}>卡片网格</button>
                            <button type="button" data-wiview="list"${o.wiBookView===`list`?` class="is-active"`:``}>紧凑列表</button>
                        </div>
                    </div>

                    <label class="st-set-row st-set-check-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">默认隐藏角色绑定世界书</span>
                            <span class="st-set-row-s">打开书库时优先显示未绑定角色的独立世界书</span>
                        </div>
                        <input type="checkbox" class="st-set-wi-hide-bound"${o.wiHideBound?` checked`:``}>
                    </label>

                    <label class="st-set-row st-set-check-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">按注入位置分组显示条目</span>
                            <span class="st-set-row-s">按条目在提示词中的注入位置分类显示</span>
                        </div>
                        <input type="checkbox" class="st-set-wi-group-pos"${o.wiGroupByPos?` checked`:``}>
                    </label>

                    <label class="st-set-row st-set-check-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">默认展开长条目正文</span>
                            <span class="st-set-row-s">打开长条目时直接显示完整正文</span>
                        </div>
                        <input type="checkbox" class="st-set-wi-expand-default"${o.wiExpandContentByDefault?` checked`:``}>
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
                        <input type="checkbox" class="st-set-manage-floats"${o.manageFloatingWidgets?` checked`:``}>
                    </label>

                    <label class="st-set-row st-set-check-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">
                                极速批量导入
                                <span class="st-set-badge-now">实验性</span>
                            </span>
                            <span class="st-set-row-s">大幅加快大批量导入角色卡的速度</span>
                        </div>
                        <input type="checkbox" class="st-set-exp-batch-importer"${o.experimentalBatchImporter?` checked`:``}>
                    </label>

                    <label class="st-set-row st-set-check-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">
                                更好的模糊
                                <span class="st-set-badge-now">实验性</span>
                            </span>
                            <span class="st-set-row-s">用轻量预模糊替代酒馆原生实时模糊，显著降低聊天滚动与生成时的卡顿</span>
                        </div>
                        <input type="checkbox" class="st-set-exp-fast-blur"${o.experimentalFastBlur?` checked`:``}>
                    </label>
                    ${o.experimentalFastBlur?`<div class="st-set-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">聊天区模糊强度</span>
                            <span class="st-set-row-s">调节聊天窗口背后的壁纸模糊柔和度，开启酒馆「禁用模糊效果」时同样生效</span>
                        </div>
                        <div class="st-set-range-wrap">
                            <input type="range" class="st-set-fast-blur-strength" min="2" max="28" step="1" value="${_(o.fastBlurStrength)}">
                            <span class="st-set-range-val st-val-fast-blur">${_(o.fastBlurStrength)}px</span>
                        </div>
                    </div>`:``}
                </div>
            </section>

            <section class="st-set-card st-set-upd-card"></section>
        </div>`,dr(e.querySelector(`.st-set-reader-layout-card`),s);let C=e.querySelector(`.st-set-upd-card`),w=e=>{if(!C||!C.isConnected)return;let t=e||r(),i=`v${String(t.localVersion||`0.5.1`).replace(/^v/i,``)}`,o=t.status===`checking`?`正在检查更新…`:t.hasUpdate?`发现新版本 ${t.remoteVersion===`新提交`?`（最新版）`:`v${String(t.remoteVersion).replace(/^v/i,``)}`}`:t.status===`latest`?`当前已是最新版本`:t.status===`error`?t.error||`检查更新失败，请稍后重试`:`定期自动检查更新`,s=rn(),c=nn(s.bytes),l=s.count>0?`保存游玩时长、字数统计、分组折叠记忆等本机缓存数据`:`当前浏览器暂无本机缓存数据`;C.innerHTML=`
            <header class="st-set-card-head">
                <div class="st-set-card-title-row">
                    <i class="fa-solid fa-cloud-arrow-down" aria-hidden="true"></i>
                    <h3 class="st-set-card-h">版本与同步</h3>
                </div>
                <p class="st-set-card-desc">界面设置与世界书分组会随酒馆配置自动跨设备同步</p>
            </header>
            <div class="st-set-group-list">
                <div class="st-set-row">
                    <div class="st-set-row-info">
                        <span class="st-set-row-t">
                            BetterTavern UI · ${n(i)}
                            ${t.hasUpdate?`<span class="st-set-badge-now">有新版本</span>`:``}
                        </span>
                        <span class="st-set-row-s">${n(o)}</span>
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
                            <span class="st-set-storage-pill">${n(c)}</span>
                        </span>
                        <span class="st-set-row-s">${n(l)}</span>
                    </div>
                    <button type="button" class="st-btn st-btn-ghost st-set-clear-cache"${s.count===0?` disabled`:``}>清除缓存</button>
                </div>
                <div class="st-set-row">
                    <div class="st-set-row-info">
                        <span class="st-set-row-t">恢复默认设置</span>
                        <span class="st-set-row-s">将本插件的所有界面设置重置为默认值</span>
                    </div>
                    <button type="button" class="st-btn st-btn-ghost st-set-reset">恢复默认</button>
                </div>
            </div>`,C.querySelector(`.st-set-check-upd`)?.addEventListener(`click`,()=>{b({force:!0}).then(e=>{e?.throttled&&globalThis.toastr?.info?.(`刚刚已检查过更新，请稍后再试`)})}),C.querySelector(`.st-set-do-upd`)?.addEventListener(`click`,()=>{x()}),C.querySelector(`.st-set-clear-cache`)?.addEventListener(`click`,()=>{let e=rn();e.count===0?w(r()):ln({title:`清除浏览器本地缓存`,lead:`确定要清除本插件在当前浏览器中保存的本地缓存吗？当前占用约 ${nn(e.bytes)}，清除后将清空以下内容：`,items:[`角色卡游玩时长与聊天字数统计缓存（游玩时长将归零，字数会在重新查看存档时自动统计）`,`设置页与书架折叠记忆、阅读提示已读记录与更新检查缓存`,`本机界面设置加速缓存`],safeNote:`不会删除角色卡、聊天记录、世界书、世界书分组及已同步的界面设置。`,confirmLabel:`确认清除`,onConfirm:()=>{an({onAfterClear:a}),w(r()),globalThis.toastr?.success?.(`已清除浏览器本地缓存`)}})}),C.querySelector(`.st-set-reset`)?.addEventListener(`click`,()=>{ln({title:`恢复默认设置`,lead:`确定要将本插件的所有界面设置恢复为默认值吗？此操作无法撤销，将重置以下内容：`,items:[`外观主题、自定义配色与生效范围（若启用了内置阅读页主题，将还原回原酒馆主题）`,`书架视图、卡片宽度、点击行为与世界书默认选项`,`电脑端与手机端阅读页工具栏布局、贴边按钮位置与全部实验性功能开关`],safeNote:`不会删除角色卡、聊天记录、世界书、世界书分组及游玩统计。`,confirmLabel:`确认恢复默认`,onConfirm:()=>{let e=D().prevNativeTheme;se(),E({prevNativeTheme:e}),globalThis.toastr?.success?.(`已恢复默认设置`)}})})};w(r());let T=()=>{ei(e,{onSkinChange:t,onRerender:i,onClearLocalCache:a}),i?.()};typeof e._btuUnsubUpdater==`function`&&(e._btuUnsubUpdater(),e._btuUnsubUpdater=null),e._btuUnsubUpdater=at(t=>{!e.isConnected||!C?.isConnected?(e._btuUnsubUpdater?.(),e._btuUnsubUpdater=null):w(t)});let E=({prevNativeTheme:e=``}={})=>{tt({syncNative:!0,prevNativeTheme:e,onThemeReady:()=>t?.()}),t?.(),T()};for(let t of e.querySelectorAll(`[data-skin]`))t.addEventListener(`click`,()=>{k(`skin`,t.dataset.skin),E()});for(let t of e.querySelectorAll(`[data-skin-scope]`))t.addEventListener(`click`,()=>{k(`skinScope`,t.dataset.skinScope),E()});if(d){let n=new Map(l.controls.map(e=>[e.key,e])),r=t=>{let n=er(l,t),r=e.querySelector(`.st-skin-card[data-skin='${l.id}'] .st-skin-preview`);r instanceof HTMLElement&&(r.style.setProperty(`--pv-bg`,n.bg||`#232630`),r.style.setProperty(`--pv-card`,n.card||`#ffffff`),r.style.setProperty(`--pv-accent`,n.accent||`#4e94ff`))};for(let r of e.querySelectorAll(`[data-skin-swatch-key]`))r.addEventListener(`click`,()=>{let e=r.dataset.skinSwatchKey,i=r.dataset.skinSwatchId,a=n.get(e)?.items?.find(e=>e.id===i);if(!a)return;let o=a.patch&&typeof a.patch==`object`?{[e]:a.id,...a.patch}:{[e]:a.id};O(l.id,o),M(l.id),t?.(),T()});for(let r of e.querySelectorAll(`[data-skin-seg-key]`))r.addEventListener(`click`,()=>{let e=r.dataset.skinSegKey,i=r.dataset.skinSegVal,a=n.get(e),o=typeof a?.onChangePatch==`function`?a.onChangePatch(i,u):null;O(l.id,{[e]:i,...o||null}),a?.syncNative&&l.capabilities?.reader?E():(M(l.id),t?.(),T())});for(let i of e.querySelectorAll(`.st-skin-color-input`)){let a=i.dataset.skinColorKey,o=n.get(a),s=e.querySelector(`[data-skin-color-hex='${a}']`),c=e=>{let t=typeof o?.onChangePatch==`function`?o.onChangePatch(e,le(l.id)):null;return{[a]:e,...t||null}};i.addEventListener(`input`,()=>{let t=String(i.value||``).toLowerCase();s&&(s.textContent=t.toUpperCase());let n=c(t),a=ot(l,{...le(l.id),...n});M(l.id,a),r(a);for(let t of e.querySelectorAll(`.st-skin-swatch.is-active`))n.preset&&t.dataset.skinSwatchId!==n.preset&&(t.classList.remove(`is-active`),t.setAttribute(`aria-pressed`,`false`))}),i.addEventListener(`change`,()=>{let e=String(i.value||``).toLowerCase();O(l.id,c(e)),M(l.id),t?.(),T()})}for(let n of e.querySelectorAll(`.st-skin-range-input`)){let i=n.dataset.skinRangeKey,a=n.dataset.skinRangeUnit||``,o=e.querySelector(`[data-skin-range-val='${i}']`);n.addEventListener(`input`,()=>{let e=Number(n.value);o&&(o.textContent=`${e}${a}`);let t=ot(l,{...le(l.id),[i]:e});M(l.id,t),r(t)}),n.addEventListener(`change`,()=>{O(l.id,{[i]:Number(n.value)}),M(l.id),t?.()})}for(let n of e.querySelectorAll(`.st-skin-toggle-input`))n.addEventListener(`change`,()=>{let e=n.dataset.skinToggleKey;O(l.id,{[e]:n.checked}),M(l.id),t?.()});e.querySelector(`.st-skin-opts-reset`)?.addEventListener(`click`,()=>{nt(l.id),l.capabilities?.reader?E():(M(l.id),t?.(),T())})}for(let t of e.querySelectorAll(`[data-view]`))t.addEventListener(`click`,()=>{k(`view`,t.dataset.view),T()});for(let t of e.querySelectorAll(`[data-click]`))t.addEventListener(`click`,()=>{k(`clickAction`,t.dataset.click),T()});for(let t of e.querySelectorAll(`[data-mob-toolbar]`))t.addEventListener(`click`,()=>{k(`shelfMobToolbarMode`,t.dataset.mobToolbar),T()});for(let t of e.querySelectorAll(`[data-wiview]`))t.addEventListener(`click`,()=>{k(`wiBookView`,t.dataset.wiview),T()});for(let t of e.querySelectorAll(`[data-ws-layout]`))t.addEventListener(`click`,()=>{k(`wsLayoutMode`,t.dataset.wsLayout),T()});for(let t of e.querySelectorAll(`[data-mob-hub]`))t.addEventListener(`click`,()=>{k(`mobHubLayout`,t.dataset.mobHub),T()});let ne=e.querySelector(`.st-set-width-pc`),re=e.querySelector(`.st-val-pc`);ne?.addEventListener(`input`,()=>{let e=Number(ne.value);re.textContent=`${e}px`,k(`cardWidthDesktop`,e)});let A=e.querySelector(`.st-set-width-mob`),ie=e.querySelector(`.st-val-mob`);A?.addEventListener(`input`,()=>{let e=Number(A.value);ie.textContent=`${e}px`,k(`cardWidthMobile`,e)}),e.querySelector(`.st-set-ws-favorites`)?.addEventListener(`change`,e=>k(`showWorkspaceFavorites`,e.target.checked)),e.querySelector(`.st-set-mob-fav-auto-sub`)?.addEventListener(`change`,e=>k(`mobWsFavAutoOpenSub`,e.target.checked)),e.querySelector(`.st-set-mob-ws-auto-sub`)?.addEventListener(`change`,e=>k(`mobWsSettingsAutoOpenSub`,e.target.checked)),e.querySelector(`.st-set-sync-theme-chrome`)?.addEventListener(`change`,e=>k(`syncThemeChrome`,e.target.checked)),e.querySelector(`.st-set-badge`)?.addEventListener(`change`,e=>k(`showBadge`,e.target.checked)),e.querySelector(`.st-set-time`)?.addEventListener(`change`,e=>k(`showTime`,e.target.checked)),e.querySelector(`.st-set-wi-hide-bound`)?.addEventListener(`change`,e=>k(`wiHideBound`,e.target.checked)),e.querySelector(`.st-set-wi-group-pos`)?.addEventListener(`change`,e=>k(`wiGroupByPos`,e.target.checked)),e.querySelector(`.st-set-wi-expand-default`)?.addEventListener(`change`,e=>k(`wiExpandContentByDefault`,e.target.checked)),e.querySelector(`.st-set-manage-floats`)?.addEventListener(`change`,e=>k(`manageFloatingWidgets`,e.target.checked)),e.querySelector(`.st-set-exp-batch-importer`)?.addEventListener(`change`,e=>k(`experimentalBatchImporter`,e.target.checked)),e.querySelector(`.st-set-exp-fast-blur`)?.addEventListener(`change`,e=>{k(`experimentalFastBlur`,e.target.checked),T()});let ae=e.querySelector(`.st-set-fast-blur-strength`),j=e.querySelector(`.st-val-fast-blur`);ae?.addEventListener(`input`,()=>{let e=_(ae.value);j&&(j.textContent=`${e}px`),oe({enabled:!0,radius:e})}),ae?.addEventListener(`change`,()=>{k(`fastBlurStrength`,_(ae.value))})}var ti=`st-workspace`,ni=`better-tavern-ui:ws-drawer-collapsed:v1`,ri={"st-ws-favorites":{title:`收藏`,icon:`fa-solid fa-star`,mode:`favorites`},worldinfo:{title:`世界书`,icon:`fa-solid fa-book-atlas`,mode:`custom-wi`},"ai-config-button":{title:`AI 响应配置`,icon:`fa-solid fa-sliders`,mode:`ai-config`},"sys-settings-button":{title:`API 连接`,icon:`fa-solid fa-plug`,mode:`generic`},"advanced-formatting-button":{title:`AI 回复格式化`,icon:`fa-solid fa-font`,mode:`formatting`},"user-settings-button":{title:`用户设置`,icon:`fa-solid fa-user-cog`,mode:`user-settings`},"backgrounds-button":{title:`背景图片`,icon:`fa-solid fa-panorama`,mode:`generic`},"extensions-settings-button":{title:`扩展程序`,icon:`fa-solid fa-cubes`,mode:`extensions`},"persona-management-button":{title:`用户设定`,icon:`fa-solid fa-face-smile`,mode:`generic`},rightNavHolder:{title:`角色管理`,icon:`fa-solid fa-address-card`,mode:`generic`},"st-ui-settings":{title:`界面设置`,icon:`fa-solid fa-gear`,mode:`custom-settings`}},ii={worldinfo:`世界书 Lorebook 词条 全局激活 扫描 递归 绑定`,"WI-SP-button":`世界书 全局设置 扫描深度 预算 token 递归`,"ai-config-button":`AI 响应配置 预设 温度 Temperature 采样 提示词 Prompt Manager Logit Bias 流式`,"sys-settings-button":`API 连接 OpenAI Claude Gemini DeepSeek NovelAI Text Completion 密钥 模型 Endpoint`,"advanced-formatting-button":`AI 回复格式化 上下文 Context Instruct 指令 系统提示词 推理 Tokenizer 停止词`,"user-settings-button":`用户设置 UI 主题 美化 自定义 CSS 快捷键 表情包 字体`,"backgrounds-button":`背景图片 壁纸 上传 背景适配`,"extensions-settings-button":`扩展程序 插件 图像描述 Caption 总结 Summarize Agent Regex 正则 Quick Reply 快速回复 TTS`,"persona-management-button":`用户设定 Persona 人设 头像 简介 绑定`,rightNavHolder:`角色管理 角色卡 编辑 描述 开场白 群聊`,"st-ui-settings":`界面设置 皮肤 主题 极简 纸质 液态玻璃 文库纸 暮色纸 书架 卡片 宽度 手机端工具栏 下滑隐藏 按键收起 始终显示 平铺 分页 收藏 目录 大纲 边栏 自动展开 手机 阅读页 顶栏 单栏 双栏 整合 折叠 排序 贴边按钮 耳标 布局 横向 纵向 双击 单击 防误触 模糊 缓存 清除 清理 存储 恢复默认 重置`},ai=[`st-ws-hosted`,`st-ws-mode-ext`,`st-ws-mode-user-settings`,`st-ws-mode-formatting`,`st-ws-mode-ai-config`,`st-ws-mode-flat`,`st-ws-mode-tt-assistant`,`st-ws-sec-block`,`st-ws-stack-cols`,`st-ws-anchor-flash`,`st-ws-paged-hidden`,`st-ws-ext-flat-cols`,`st-ws-order-parent`,`st-ws-order-item`,`st-ws-block-hidden`,`st-ws-sec-collapsed`],L=null,oi=null,si=null,ci=new Map;function li(){if(si)return si;try{let e=localStorage.getItem(ni),t=e?JSON.parse(e):null;si=t&&typeof t==`object`&&!Array.isArray(t)?t:{}}catch{si={}}return si}function ui(){if(si)try{localStorage.setItem(ni,JSON.stringify(si))}catch{}}function di(){si={};try{localStorage.removeItem(ni)}catch{}}function ea(e,t,n=0){let r=t.id||``,i=t.parentElement&&t.parentElement.id&&t.parentElement.id!==`extensions_settings`&&t.parentElement.id!==`extensions_settings2`?t.parentElement.id:``,a=J(t,`drawer-${n}`);return`${e||`ws`}::${r||i||a}`}function ta(e){if(!p(e))return null;let t=e.querySelector(`:scope > .inline-drawer-content`),n=[...e.querySelectorAll(`.inline-drawer-toggle`)].find(t=>t.closest(`.inline-drawer`)===e);return{content:t,toggle:n,icon:n?.matches(`.inline-drawer-icon`)?n:n?.querySelector(`.inline-drawer-icon`)}}function na(e){if(!p(e))return!1;let t=ta(e);if(!t)return!1;if(p(t.icon)&&typeof L?.isInlineDrawerOpen==`function`)try{return!!L.isInlineDrawerOpen(e)}catch{}return t.icon?.classList.contains(`up`)?!0:t.icon?.classList.contains(`down`)?!1:p(t.content)?getComputedStyle(t.content).display!==`none`:!1}function R(e,t){if(!p(e))return;let n=!!t,r=ta(e);if(r){if(p(r.icon)&&typeof L?.setInlineDrawerOpen==`function`)try{!!L.isInlineDrawerOpen?.(e)!==n&&L.setInlineDrawerOpen(e,n);return}catch{}p(r.icon)&&(r.icon.classList.toggle(`up`,n),r.icon.classList.toggle(`down`,!n),r.icon.classList.contains(`fa-circle-chevron-down`)||r.icon.classList.contains(`fa-circle-chevron-up`))&&(r.icon.classList.toggle(`fa-circle-chevron-up`,n),r.icon.classList.toggle(`fa-circle-chevron-down`,!n)),p(r.content)&&(r.content.style.display=n?`block`:`none`)}}function ra(){try{let e=window.TauriTavernAndroidSystemUiBridge;if(typeof e?.isImmersiveFullscreenEnabled==`function`)return!!e.isImmersiveFullscreenEnabled()}catch{}return!1}function ia(){document.body.classList.toggle(`st-mob-fullscreen`,ra())}function aa(e,t){let n=globalThis.__TAURITAVERN_PANEL_RUNTIME__,r=e?.dataset?.ttRuntimeSlotId;if(n&&r&&e?.isConnected)try{n.setVisible?.(r,!!t),t&&n.reconcile?.()}catch{}}function oa(e,t){if(e){if(typeof L?.setTopLevelDrawerOpen==`function`)try{L.setTopLevelDrawerOpen(e,!!t);return}catch{}e.classList.toggle(`openDrawer`,!!t),e.classList.toggle(`closedDrawer`,!t),t&&e.style.display===`none`&&e.style.removeProperty(`display`)}}var z={mounted:!1,root:null,els:null,activeModule:null,hosted:null,subItems:[],activeSubId:null,activeFavKey:null,subQuery:``,organizing:!1,hiddenSecOpen:!1,favPickerOpen:!1,favPickerTab:`quick`,favPickerQuery:``,suppressSubClickUntil:0,ctxMenuEl:null,scrollSpyRaf:0,scrollSpyLockUntil:0,refreshAnchorsTimer:0,hostedObserver:null,onStateChange:null,onMountWorldInfo:null,onUnmountWorldInfo:null,onSkinChange:null,getQuickTools:null,triggerQuickTool:null,outsidePointerHandler:null,escHandler:null,unsubPrefs:null,unsubFavs:null,unbindSwipe:null},sa={"st-quick-tt":{title:`TT 工具`,icon:`fa-solid fa-bolt`,mode:`quick-tool`},"st-quick-community":{title:`插件菜单`,icon:`fa-solid fa-wand-magic-sparkles`,mode:`quick-tool`},"st-quick-topbar":{title:`顶栏插件`,icon:`fa-solid fa-puzzle-piece`,mode:`quick-tool`}};function B(e){if(ri[e])return ri[e];if(sa[e])return sa[e];let t=document.getElementById(e),n=t?.querySelector(`:scope > .drawer-toggle .drawer-icon`);return{title:n?.getAttribute(`title`)||t?.querySelector(`:scope > .drawer-toggle`)?.getAttribute(`title`)||e,icon:[...n?.classList??[]].filter(e=>e.startsWith(`fa-`)).join(` `)||`fa-solid fa-puzzle-piece`,mode:`generic`}}function ca(){let e=document.getElementById(`top-settings-holder`),t=[];if(D().showWorkspaceFavorites!==!1&&t.push({id:h,...ri[h]}),e)for(let n of e.querySelectorAll(`:scope > .drawer`)){let e=n.id;e&&j.has(e)&&(e===`WI-SP-button`?t.push({id:`worldinfo`,...ri.worldinfo}):t.push({id:e,...B(e)}))}return t.push({id:`st-ui-settings`,...ri[`st-ui-settings`]}),t}function la(e){if(!e)return;v(e),e.classList.remove(...ai),delete e.dataset.btuSecTitle;let t=ai.map(e=>`.${e}`).join(`,`);for(let n of e.querySelectorAll(t))n.classList.remove(...ai),n.style.removeProperty(`--btu-ws-order`);for(let t of e.querySelectorAll(`[data-btu-drawer-key]`))delete t.dataset.btuDrawerKey;for(let t of e.querySelectorAll(`[data-btu-sec-title]`))delete t.dataset.btuSecTitle}function V(){return D().wsLayoutMode===`paged`?`paged`:`scroll`}function ua(){let e=z.els?.stage;if(e){e.classList.remove(`is-paged-mode`);for(let t of e.querySelectorAll(`.st-ws-paged-hidden`))t.classList.remove(`st-ws-paged-hidden`)}}function da(e,t){let n=t;for(;n&&n!==e&&n.parentElement;){let e=n.parentElement;for(let t of[...e.children])t!==n&&p(t)&&t.classList.add(`st-ws-paged-hidden`);n=e}}function eo(e){let t=z.subItems.findIndex(t=>t.id===e);if(t<0)return z.subItems[0]||null;if(z.subItems[t].kind!==`anchor-sub`)return z.subItems[t];for(let e=t-1;e>=0;e--)if(z.subItems[e].kind!==`anchor-sub`)return z.subItems[e];return z.subItems[t]}function to(e){if(!p(e))return;let t=e,n=z.hosted?.node||z.els?.stage;for(;t&&(!n||n.contains(t)||t===n)&&(P(t,`DETAILS`)&&!t.open&&(t.open=!0),t.classList?.contains(`inline-drawer`)&&R(t,!0),t!==n);)t=t.parentElement}function H(e=z.activeSubId){let t=z.els?.stage;if(!t||z.activeModule===`st-ws-favorites`||(ua(),!(V()===`paged`&&z.subItems.length>1)))return;let n=z.subItems.find(t=>t.id===e)||z.subItems[0];if(!n)return;let r=eo(n.id)||n;if(z.activeModule===`st-ui-settings`){t.classList.add(`is-paged-mode`);let e=n.el?.closest?.(`.st-set-card`)||r.el||n.el;for(let n of t.querySelectorAll(`.st-set-card`))n!==e&&n.classList.add(`st-ws-paged-hidden`);return}let i=z.hosted?.node;if(!i||i.classList.contains(`st-ws-mode-tt-assistant`))return;t.classList.add(`is-paged-mode`);let a=z.hosted.mode;if(to(n.el),a===`user-settings`){let e=i.querySelector(`#user-settings-block-content`),t=[i.querySelector(`#UI-Theme-Block`),i.querySelector(`#UI-Customization`),i.querySelector(`#power-user-options-block`)].filter(Boolean),a=[...i.children].filter(t=>p(t)&&t!==e);if(r.id===`us-top`)e&&e.classList.add(`st-ws-paged-hidden`);else{for(let e of a)e.classList.add(`st-ws-paged-hidden`);let e=t.find(e=>e===n.el||e.contains(n.el)||e===r.el)||t[0];for(let n of t)n!==e&&n.classList.add(`st-ws-paged-hidden`)}return}if(a===`formatting`){let e=[i.querySelector(`#ContextSettings`),i.querySelector(`#InstructSettingsColumn`),i.querySelector(`#SystemPromptColumn`)].filter(Boolean);if(n.kind!==`tt-assistant`){let t=e.find(e=>e===n.el||e.contains(n.el)||e===r.el)||e[0];for(let n of e)n!==t&&n.classList.add(`st-ws-paged-hidden`)}return}if(a===`extensions`){let e=i.querySelector(`#extensions_settings`),t=i.querySelector(`#extensions_settings2`),n=e?.parentElement&&e.parentElement!==i?e.parentElement:null,a=[...i.children].filter(r=>p(r)&&r!==n&&r!==e&&r!==t),o=K(r.el);if(r.id===`__top__`)n?n.classList.add(`st-ws-paged-hidden`):(e?.classList.add(`st-ws-paged-hidden`),t?.classList.add(`st-ws-paged-hidden`));else if(p(o)&&i.contains(o)){for(let e of a)e.classList.add(`st-ws-paged-hidden`);da(i,o);let e=o.classList.contains(`inline-drawer`)?o:o.querySelector(`:scope > .inline-drawer`)||o.querySelector(`.inline-drawer`);p(e)&&R(e,!0)}return}let o=K(r.el),s=e=>p(e)&&(e.matches(`.inline-drawer, details, .st-ws-sec-block, .st-set-card`)||e.id===`completion_prompt_manager`||!e.matches(`h3, h4, .standoutHeader, .title_restorable`));if(r.id===`__top__`||r.kind===`anchor-top`)for(let e of z.subItems)e.kind!==`anchor-sub`&&e.id!==r.id&&e.el&&e.el!==i&&s(e.el)&&(e.el.contains(o||i)||e.el.classList.add(`st-ws-paged-hidden`));else if(p(o)&&i.contains(o)){if(s(o))da(i,o);else for(let e of i.querySelectorAll(`.inline-drawer, details, .st-ws-sec-block, #completion_prompt_manager`))p(e)&&!e.contains(o)&&e.classList.add(`st-ws-paged-hidden`);o.classList.contains(`inline-drawer`)&&R(o,!0)}}function U(e){let t=z.els;if(!t?.mobMoreMenu||!t?.mobMoreBtn)return;let n=!!e&&!t.mobMoreWrap?.hidden;t.mobMoreMenu.hidden=!n,t.mobMoreBtn.classList.toggle(`is-open`,n),t.mobMoreBtn.setAttribute(`aria-expanded`,n?`true`:`false`)}function no(){let e=z.els;if(!e?.mobMoreWrap)return;let t=!!(e.layoutToggle&&!e.layoutToggle.hidden||e.expandToggle&&!e.expandToggle.hidden);e.mobMoreWrap.hidden=!t,t||U(!1)}function ro(){let e=z.els?.layoutToggle;if(!e)return;let t=z.subItems.length>1&&z.activeModule!==`worldinfo`&&z.activeModule!==`st-ws-favorites`;e.hidden=!t;let n=V()===`paged`;t&&(e.classList.toggle(`is-active`,n),e.title=n?`切换为平铺滚动`:`切换为分页浏览`,e.innerHTML=n?`<i class="fa-solid fa-bars-staggered"></i><span>平铺</span>`:`<i class="fa-regular fa-clone"></i><span>分页</span>`);let r=z.els?.mobMoreLayout;r&&(r.hidden=!t,t&&(r.classList.toggle(`is-active`,n),r.innerHTML=n?`<i class="fa-solid fa-bars-staggered"></i><span>切换为平铺滚动</span>`:`<i class="fa-regular fa-clone"></i><span>切换为分页浏览</span>`)),z.els?.mobMoreBtn?.classList.toggle(`has-active`,t&&n),no()}function io(){let e=z.els?.stage;if(!e||z.activeModule===`worldinfo`)return{drawers:[],details:[]};let t=z.hosted?.node||e,n=G(t,!0);return{drawers:[...t.querySelectorAll(`.inline-drawer`)].filter(e=>!p(e)||e.closest(`.st-ws-paged-hidden`)||!G(e,n)?!1:!!ta(e)?.toggle),details:[...t.querySelectorAll(`details`)].filter(e=>!P(e,`DETAILS`)||e.closest(`.st-ws-paged-hidden`)||!G(e,n)?!1:!!e.querySelector(`:scope > summary`))}}function W(){let e=z.els?.expandToggle;if(!e)return;let t=z.els?.mobMoreExpand;if(z.activeModule===`worldinfo`){e.hidden=!0,t&&(t.hidden=!0),no();return}let{drawers:n,details:r}=io(),i=n.length+r.length;if(e.hidden=i===0,t&&(t.hidden=i===0),i===0){no();return}let a=0;for(let e of n)na(e)||(a+=1);for(let e of r)e.open||(a+=1);let o=a===0;e.classList.toggle(`is-active`,o),e.title=o?`全部折叠`:`全部展开`,e.innerHTML=o?`<i class="fa-solid fa-angles-up"></i><span>折叠</span>`:`<i class="fa-solid fa-angles-down"></i><span>展开</span>`,t&&(t.classList.toggle(`is-active`,o),t.innerHTML=o?`<i class="fa-solid fa-angles-up"></i><span>全部折叠</span>`:`<i class="fa-solid fa-angles-down"></i><span>全部展开</span>`),no()}function ao(){let{drawers:e,details:t}=io();if(e.length+t.length===0)return;let n=e.some(e=>!na(e))||t.some(e=>!e.open),r=li(),i=!1;for(let t of e){R(t,n);let e=t.dataset.btuDrawerKey;e&&(n?Object.hasOwn(r,e)&&(delete r[e],i=!0):(r[e]=!0,i=!0))}for(let e of t)e.open=n;i&&ui(),W(),z.hosted?.node?uc():rc()}function oo(e){if(!p(e))return!0;let t=e.tagName.toUpperCase();if([`TEMPLATE`,`SCRIPT`,`STYLE`,`LINK`,`META`,`BR`,`HR`].includes(t)||e.hidden||/_template$/i.test(e.id||``)||e.style.display===`none`)return!0;let n=getComputedStyle(e);return n.display===`none`||n.visibility===`hidden`||e.children.length===0&&e.textContent.trim().length===0}function G(e,t=!0){if(!p(e)||oo(e))return!1;if(!t||e.getClientRects().length>0)return!0;if(getComputedStyle(e).display!==`contents`)return!1;for(let t of e.children)if(p(t)&&G(t,!0))return!0;return!1}function K(e){if(!p(e))return e;let t=e,n=0;for(;p(t)&&n<5&&getComputedStyle(t).display===`contents`;){let e=[...t.children].find(e=>p(e)&&!oo(e)&&e.classList.contains(`inline-drawer`))||[...t.children].find(e=>p(e)&&!oo(e)&&(e.getClientRects().length>0||getComputedStyle(e).display===`contents`));if(!e)break;t=e,n+=1}return t}function so(e){let t=K(e);return p(t)?t.getBoundingClientRect():{top:0,bottom:0,left:0,right:0}}function q(e,t=36){if(!p(e))return``;let n=e.cloneNode(!0);if(p(n))for(let e of n.querySelectorAll(`.inline-drawer-content, .inline-drawer-icon, button, .menu_button, .right_menu_button, .notes-link, .fa, i, svg, select, input, textarea`))e.remove();let r=String(n.textContent??``).replace(/\s+/g,` `).replace(/[:：]\s*$/,``).trim();return r||(r=String(e.textContent??``).replace(/\s+/g,` `).replace(/[:：]\s*$/,``).trim()),r?r.slice(0,t):``}function co(e,t=36){if(!p(e))return``;let n=[e.querySelector(`b`),e.querySelector(`strong`),e.querySelector(`h3, h4`),e.querySelector(`span:not(.inline-drawer-icon)`),e];for(let e of n){if(!e)continue;let n=q(e,t);if(n)return n}return``}function J(e,t=`未命名分组`){if(!p(e))return t;let n=e.querySelector(`:scope > .inline-drawer-toggle`);if(n){let e=co(n,36);if(e)return e}let r=[e.querySelector(`:scope > summary`),e.querySelector(`:scope > .st-set-card-head .st-set-card-h`),e.querySelector(`.st-set-card-h`),e.querySelector(`.st-modern-card-title`),e.querySelector(`:scope > .standoutHeader, :scope > .title_restorable`),e.querySelector(`:scope > h3, :scope > h4`)];for(let e of r){if(!e)continue;let t=q(e,36);if(t)return t}let i=e.querySelector(`.inline-drawer-toggle`);if(i&&i!==n){let e=co(i,36);if(e)return e}let a=[e.querySelector(`summary`),e.querySelector(`.standoutHeader, h3, h4`)];for(let e of a){if(!e)continue;let t=q(e,36);if(t)return t}return t}function lo(){if(clearTimeout(z.refreshAnchorsTimer),z.refreshAnchorsTimer=0,z.hostedObserver&&(z.hostedObserver.disconnect(),z.hostedObserver=null),z.scrollSpyRaf&&(cancelAnimationFrame(z.scrollSpyRaf),z.scrollSpyRaf=0),z.activeModule===`worldinfo`&&z.onUnmountWorldInfo?.(),z.hosted){let{node:e,origParent:t,origNextSibling:n,iconEl:r,wasPinned:i}=z.hosted;la(e),i||e.classList.remove(`pinnedOpen`),t&&(n&&n.parentElement===t?t.insertBefore(e,n):t.appendChild(e)),oa(e,!1),aa(e,!1),r&&(r.classList.remove(`openIcon`),r.classList.add(`closedIcon`)),z.hosted=null}z.els&&(z.els.stage.innerHTML=``,z.els.stage.classList.remove(`is-worldinfo`,`is-custom`,`is-tt-assistant`)),z.subItems=[],z.activeSubId=null,z.subQuery=``}function uo(e,t=G(e,!0)){return p(e)?[...e.querySelectorAll(`.inline-drawer`)].filter(n=>{if(!G(n,t))return!1;let r=n.parentElement?.closest(`.inline-drawer`);if(r&&e.contains(r))return!1;let i=ta(n);return!!(i?.toggle&&q(i.toggle))}):[]}function Y(e,t,{onlyNew:n=!1}={}){let r=uo(e),i=li();r.forEach((e,r)=>{if(n&&e.dataset.btuDrawerKey)return;let a=ea(t,e,r);e.dataset.btuDrawerKey=a,R(e,i[a]!==!0)})}function es(e,{scopeVisible:t=!0,parentLabel:n=``,maxItems:r=24}={}){if(!p(e))return[];let i=[],a=new Set,o=new Set;n&&o.add(n.toLowerCase());let s=(e.classList.contains(`inline-drawer`)?ta(e):null)?.toggle||null,c=e.querySelectorAll(`.inline-drawer, details, .standoutHeader, .title_restorable, .st-set-subhead, h3, h4`);for(let n of c){if(i.length>=r)break;if(!p(n)||n===e||a.has(n)||!G(n,t)||s&&s.contains(n))continue;let c=n.closest(`.inline-drawer`);if(c&&c!==e&&e.contains(c)){if(n!==c)continue;let t=c.parentElement?.closest(`.inline-drawer`);if(t&&t!==e&&e.contains(t))continue}if(n.closest(`button, .menu_button, .right_menu_button, .popup, .st-set-card-head`)||n.classList.contains(`inline-drawer-toggle`))continue;if(!n.classList.contains(`inline-drawer`)){let e=n.closest(`.inline-drawer-toggle`);if(e&&e!==s)continue}let l=n.matches(`h3, h4`)?n.closest(`.standoutHeader, .title_restorable`):null;if(l&&e.contains(l)&&a.has(l)||!n.matches(`.inline-drawer, details, .standoutHeader, .st-set-subhead`)&&n.closest(`.range-block-range`))continue;let u=K(n),d=``;if(n.classList.contains(`inline-drawer`)){let e=ta(n);if(!e?.toggle)continue;d=q(e.toggle,36)}else if(P(n,`DETAILS`)){let e=n.querySelector(`:scope > summary`);if(!e||!G(e,t))continue;d=q(e,36)}else d=q(n,36);if(!d)continue;let f=d.toLowerCase();o.has(f)||(a.add(n),l&&a.add(l),o.add(f),i.push({label:d,el:u}))}return i}function ts(e,{id:t,label:n,kind:r=`anchor`,el:i,scopeVisible:a=!0,withSubs:o=!0}){let s=K(i);e.push({primary:{id:t,label:n,kind:r,el:s},subs:o?es(s,{scopeVisible:a,parentLabel:n}).map((e,n)=>({id:`${t}-sub-${n}`,label:e.label,kind:`anchor-sub`,el:e.el})):[]})}function ns(e,t,n=!0){t.length>1&&n&&t.sort((e,t)=>so(e.primary.el).top-so(t.primary.el).top);let r=e?[e]:[];for(let e of t)r.push(e.primary,...e.subs);return r}function rs(e,t=G(e,!0)){let n=[],r=e.querySelector(`#UI-Theme-Block`),i=e.querySelector(`#UI-Customization`),a=e.querySelector(`#power-user-options-block`),o=e.querySelector(`#user-settings-block-content`),s=[...e.children].filter(e=>p(e)&&e!==o&&G(e,t));if(s.length>0){let t=!!e.querySelector(`#tauritavern_settings_button`);n.push({id:`us-top`,label:t?`TauriTavern 设置与语言`:`语言、账号与搜索`,kind:`anchor-top`,el:s[0]})}let c=[{el:r,id:`us-theme`,label:`UI 主题与外观`},{el:i,id:`us-char`,label:`角色与其他设置`},{el:a,id:`us-chat`,label:`聊天与消息处理`}];for(let e of c)e.el&&G(e.el,t)&&(e.el.classList.add(`st-ws-sec-block`),e.el.dataset.btuSecTitle=e.label,n.push({id:e.id,label:e.label,kind:`anchor`,el:e.el}),es(e.el,{scopeVisible:t,parentLabel:e.label}).forEach((t,r)=>{n.push({id:`${e.id}-d${r}`,label:t.label,kind:`anchor-sub`,el:t.el})}));return n}function is(e,t=G(e,!0)){let n=[],r=e.querySelector(`:scope > #tt-assistant`);r&&n.push({id:`af-tt-assistant`,label:`应用助手 (TauriTavern)`,kind:`tt-assistant`,el:r});let i=[{el:e.querySelector(`#ContextSettings`),id:`af-ctx`,label:`上下文模板`},{el:e.querySelector(`#InstructSettingsColumn`),id:`af-inst`,label:`指令模式`},{el:e.querySelector(`#SystemPromptColumn`),id:`af-sys`,label:`系统提示词与停止词`}];i[0].el&&i[0].el.parentElement?.classList.add(`st-ws-stack-cols`);for(let e of i)e.el&&G(e.el,t)&&(e.el.classList.add(`st-ws-sec-block`),e.el.dataset.btuSecTitle=e.label,n.push({id:e.id,label:e.label,kind:`anchor`,el:e.el}),es(e.el,{scopeVisible:t,parentLabel:e.label}).forEach((t,r)=>{n.push({id:`${e.id}-sub${r}`,label:t.label,kind:`anchor-sub`,el:t.el})}));return n}function as(e,t=G(e,!0)){let n={id:`__top__`,label:`预设与采样参数`,kind:`anchor-top`,el:e},r=[],i=new Set,a=new Set([`预设与采样参数`]);uo(e,t).forEach((e,n)=>{let o=J(e,`高级参数 ${n+1}`);i.add(e),a.add(o.toLowerCase()),ts(r,{id:`ai-sec-${n}`,label:o,el:e,scopeVisible:t})});let o=e.querySelector(`#completion_prompt_manager`);p(o)&&G(o,t)&&(o.classList.add(`st-ws-sec-block`),o.dataset.btuSecTitle=`提示词列表`,i.add(o),a.add(`提示词列表`),ts(r,{id:`ai-prompts`,label:`提示词列表`,el:o,scopeVisible:t,withSubs:!1}));let s=e.querySelectorAll(`h4, .standoutHeader`),c=0;for(let e of s){if(!p(e)||!G(e,t)||e.closest(`.inline-drawer, #respective-presets-block, #completion_prompt_manager, #range_block_openai, button, .menu_button, .range-block-range`))continue;let n=q(e,36);n&&!a.has(n.toLowerCase())&&(i.has(e)||(i.add(e),a.add(n.toLowerCase()),ts(r,{id:`ai-blk-${++c}`,label:n,el:e,scopeVisible:t,withSubs:!1})))}return ns(n,r,t)}function os(e,t=G(e,!0)){let n={id:`__top__`,label:`扩展管理与总览`,kind:`anchor-top`,el:e},r=[e.querySelector(`#extensions_settings`),e.querySelector(`#extensions_settings2`)].filter(Boolean);r[0]?.parentElement&&r[0].parentElement!==e&&r[0].parentElement.classList.add(`st-ws-stack-cols`);let i=[],a=new Set,o=0;for(let e of r)if(G(e,t))for(let n of[...e.children]){if(!G(n,t))continue;let e=[...n.children].filter(e=>G(e,t)&&(e.classList.contains(`inline-drawer`)||!!e.querySelector(`:scope > .inline-drawer`)));if((n.classList.contains(`extension_container`)||n.hasAttribute(`script_id`))&&e.length>1)for(let n of e){let e=K(n),r=J(e,``)||J(n,``);if(!r)continue;let s=r.toLowerCase();a.has(s)||(a.add(s),ts(i,{id:`ext-${++o}`,label:r,el:e,scopeVisible:t}))}else{let e=K(n),r=J(e,``)||J(n,``);if(!r)continue;let s=r.toLowerCase();if(a.has(s))continue;a.add(s),ts(i,{id:`ext-${++o}`,label:r,el:e,scopeVisible:t})}}let s=[n];for(let e of i)s.push(e.primary,...e.subs);return s}function ss(e,t){let n=e?.parentElement;return!p(n)||n===t||!t.contains(n)||n.matches(`form, .drawer-content, .flexFlowColumn.drawer-content`)?e:n.classList.contains(`inline-drawer`)||n.classList.contains(`st-set-card`)||n.querySelectorAll(`:scope > h3, :scope > h4, :scope > .standoutHeader, :scope > .inline-drawer`).length===1&&n.children.length<=6?n:e}function cs(e,t,n=G(e,!0)){let r={id:`__top__`,label:t,kind:`anchor-top`,el:e},i=[],a=uo(e,n),o=new Set([String(t||``).toLowerCase()]),s=new Set;a.forEach((e,t)=>{let r=J(e,`分组 ${t+1}`);s.add(e),o.add(r.toLowerCase()),ts(i,{id:`gen-sec-${t}`,label:r,el:e,scopeVisible:n})});let c=0,l=e.querySelectorAll(`details, .standoutHeader, .title_restorable, h3, h4`);for(let r of l){if(!p(r)||!G(r,n)||r.closest(`.inline-drawer, button, .menu_button, .right_menu_button, .popup, .range-block-range`)||a.some(e=>e.contains(r)))continue;if(r.matches(`h3, h4`)){let e=r.closest(`.standoutHeader, .title_restorable`);if(e&&s.has(e))continue}let l=P(r,`DETAILS`)?q(r.querySelector(`:scope > summary`),36):q(r,36);if(!l)continue;let u=l.toLowerCase();if(o.has(u)||u===`api`&&t===`API 连接`)continue;let d=P(r,`DETAILS`)?r:ss(r,e);s.has(d)||(s.add(r),s.add(d),o.add(u),ts(i,{id:`gen-blk-${++c}`,label:l,el:d,scopeVisible:n,withSubs:d!==r&&!d.matches(`h3, h4`)}))}return i.length===0?[]:ns(r,i,n)}function ls(e){let t=[...e.querySelectorAll(`.st-set-card`)],n=[];return t.forEach((e,t)=>{let r=J(e,`设置分组 ${t+1}`),i=`set-sec-${t}`;n.push({id:i,label:r,kind:t===0?`anchor-top`:`anchor`,el:e}),es(e,{scopeVisible:!0,parentLabel:r}).forEach((e,t)=>{n.push({id:`${i}-sub-${t}`,label:e.label,kind:`anchor-sub`,el:e.el})})}),n}function us(e,t,n,r=!0){return n===`extensions`?os(t,r):n===`user-settings`?rs(t,r):n===`formatting`?is(t,r):n===`ai-config`?as(t,r):n===`generic`?cs(t,B(e).title,r):[]}function ds(e,{scrollSidebar:t=!1,scrollMobTabs:n=!1}={}){if(!e)return;let r=z.activeSubId!==e;z.activeSubId=e;let i=z.els?.subList;if(i){let n=null;for(let t of i.querySelectorAll(`.st-ws-sub-row[data-sub-id]`)){let r=t.dataset.subId===e;t.classList.toggle(`is-active`,r),t.querySelector(`.st-ws-sub-item`)?.classList.toggle(`is-active`,r),r&&(n=t)}t&&r&&n&&n.scrollIntoView?.({block:`nearest`,behavior:`auto`})}let a=z.els?.mobTabs;if(a&&!a.hidden){let t=null;for(let n of a.querySelectorAll(`.st-ws-mob-tab`)){let r=n.dataset.subId===e;n.classList.toggle(`is-active`,r),r&&(t=n)}if(n&&t){let e=t.offsetLeft-(a.clientWidth-t.offsetWidth)/2;a.scrollTo({left:Math.max(0,e),behavior:`smooth`})}}}function ec(e,t){if(e&&e.id===`AdvancedFormatting`){if(e.classList.toggle(`st-ws-mode-tt-assistant`,t),e.classList.toggle(`st-ws-mode-formatting`,!t),z.els?.stage?.classList.toggle(`is-tt-assistant`,t),t){if(e.dataset.ttAssistant!==`assistant`){let t=e.querySelector(`#tt-assistant .ttia-return`);p(t)?t.click():e.dataset.ttAssistant=`assistant`}}else if(e.dataset.ttAssistant===`assistant`){let t=e.querySelector(`#tt-assistant .ttia-advanced`);p(t)?t.click():e.dataset.ttAssistant=`advanced`}}}function tc(e){let t=z.subItems.find(t=>t.id===e);if(!t||!z.els?.stage)return;let n=z.hosted?.node;if(t.kind===`tt-assistant`){ua(),ec(n,!0),ds(e,{scrollSidebar:!0,scrollMobTabs:!0});return}n?.id===`AdvancedFormatting`&&n.classList.contains(`st-ws-mode-tt-assistant`)&&(ec(n,!1),Y(n,z.activeModule)),ds(e,{scrollSidebar:!0,scrollMobTabs:!0}),z.scrollSpyLockUntil=Date.now()+480;let r=z.els.stage,i=K(t.el);if(p(i)&&(i.classList.remove(`st-ws-sec-collapsed`),i.closest?.(`.st-ws-sec-collapsed`)?.classList.remove(`st-ws-sec-collapsed`)),to(i),p(i)){let e=i.classList.contains(`inline-drawer`)?i:i.querySelector(`:scope > .inline-drawer`)||i.querySelector(`.inline-drawer`);p(e)&&(t.hidden||t.groupHidden)&&R(e,!0)}if(V()===`paged`){if(H(e),p(i)&&i!==n&&(t.kind===`anchor-sub`||i.matches(`h3, h4, .standoutHeader, .title_restorable`))){let e=r.getBoundingClientRect(),t=so(i);r.scrollTop=Math.max(0,r.scrollTop+(t.top-e.top)-14)}else r.scrollTop=0;W();return}if(t.pinnedTop||!i||i===n){r.scrollTo({top:0,behavior:`smooth`}),W();return}let a=r.getBoundingClientRect(),o=so(i),s=Math.max(0,r.scrollTop+(o.top-a.top)-14);r.scrollTo({top:s,behavior:`smooth`}),i.classList.remove(`st-ws-anchor-flash`),i.offsetWidth,i.classList.add(`st-ws-anchor-flash`),window.setTimeout(()=>i?.classList?.remove(`st-ws-anchor-flash`),900),W()}function nc(){if(z.scrollSpyRaf=0,!z.mounted||!z.els?.stage||z.subItems.length<2||z.activeModule===`st-ws-favorites`||V()===`paged`||Date.now()<z.scrollSpyLockUntil||z.hosted?.node?.classList.contains(`st-ws-mode-tt-assistant`))return;let e=z.els.stage,t=z.subItems.filter(e=>e.kind!==`tt-assistant`);if(t.length===0)return;if(e.scrollTop<=20){ds(t[0].id,{scrollSidebar:!0,scrollMobTabs:!0});return}if(e.scrollTop+e.clientHeight>=e.scrollHeight-24){ds(t[t.length-1].id,{scrollSidebar:!0,scrollMobTabs:!0});return}let n=e.getBoundingClientRect().top+96,r=t[0].id,i=-1/0;for(let e of t){if(!e.el?.isConnected||!G(e.el,!0))continue;let t=so(e.el);t.top<=n&&t.top>=i&&(i=t.top,r=e.id)}ds(r,{scrollSidebar:!0,scrollMobTabs:!0})}function rc(){z.scrollSpyRaf||(z.scrollSpyRaf=requestAnimationFrame(nc))}function ic(e,t){if(e.length!==t.length)return!1;for(let n=0;n<e.length;n++)if(e[n].id!==t[n].id||e[n].key!==t[n].key||e[n].label!==t[n].label||e[n].kind!==t[n].kind||e[n].hidden!==t[n].hidden||e[n].el!==t[n].el)return!1;return!0}function ac(){if(z.els?.stage&&z.activeModule!==`st-ws-favorites`&&z.activeModule!==`worldinfo`){if(z.activeModule===`st-ui-settings`){let e=z.els.stage.querySelector(`.st-set-page`);p(e)&&f({scope:e,mode:`custom-settings`,items:z.subItems,setDrawerOpen:R})}else z.hosted?.node&&f({scope:z.hosted.node,mode:z.hosted.mode,items:z.subItems,setDrawerOpen:R})}}function oc(e){let t=K(e?.el);if(!p(t))return;if(t.classList.remove(`st-ws-sec-collapsed`),P(t,`DETAILS`)){t.open=!0;return}let n=t.classList.contains(`inline-drawer`)?t:t.querySelector(`:scope > .inline-drawer`)||t.querySelector(`.inline-drawer`);if(p(n)&&!t.classList.contains(`st-ws-sec-block`)){let e=n.dataset.btuDrawerKey,t=li();e&&t[e]===!0||R(n,!0)}}function sc({preserveScroll:e=!0}={}){if(z.activeModule===`st-ws-favorites`){Q(),dc();return}let t=z.els?.stage,n=t?t.scrollTop:0,r=z.subItems.find(e=>e.id===z.activeSubId)?.el??null;if(z.activeModule===`st-ui-settings`){let i=t?.querySelector(`.st-set-page`)||t;v(i);let a=!!t?.classList.contains(`is-paged-mode`);if(a&&ua(),z.subItems=g(`st-ui-settings`,ls(t)),ac(),r){let e=z.subItems.find(e=>e.el===r);e&&(z.activeSubId=e.id)}z.subItems.some(e=>e.id===z.activeSubId)||(z.activeSubId=z.subItems.find(e=>!e.hidden&&!e.groupHidden)?.id??z.subItems[0]?.id??null),Q(),H(z.activeSubId),W(),e&&t&&!a&&(t.scrollTop=n)}else if(z.hosted?.node){let i=z.hosted.node,a=z.hosted.mode,o=!!t?.classList.contains(`is-paged-mode`);if(o&&ua(),v(i),z.subItems=g(z.activeModule,us(z.activeModule,i,a,!0)),ac(),r){let e=z.subItems.find(e=>e.el===r);e&&(z.activeSubId=e.id)}z.subItems.some(e=>e.id===z.activeSubId)||(z.activeSubId=z.subItems.find(e=>!e.hidden&&!e.groupHidden)?.id??z.subItems[0]?.id??null),Q(),H(z.activeSubId),W(),e&&t&&!o&&(t.scrollTop=n)}}function cc(){let e=z.hosted;if(!e?.node||!e.node.isConnected)return;if(z.activeModule===`st-ws-favorites`){z.activeFavKey&&lu(z.activeFavKey,{preserveHosted:!0});return}let t=e.node,n=e.mode,r=z.activeSubId,i=z.subItems.find(e=>e.id===r)?.el??null,a=!!z.els?.stage?.classList.contains(`is-paged-mode`);a&&ua(),n===`extensions`&&Y(t,z.activeModule,{onlyNew:!0});let o=g(z.activeModule,us(z.activeModule,t,n,!0)),s=!ic(z.subItems,o);if(z.subItems=o,i){let e=z.subItems.find(e=>e.el===i);e&&(z.activeSubId=e.id)}z.subItems.some(e=>e.id===z.activeSubId)||(z.activeSubId=z.subItems.find(e=>!e.hidden&&!e.groupHidden)?.id??z.subItems[0]?.id??null),ac(),s&&Q(),(a||s)&&H(z.activeSubId),W(),s&&ci.delete(z.activeModule)}function lc(e){if(z.hostedObserver&&(z.hostedObserver.disconnect(),z.hostedObserver=null),typeof MutationObserver!=`function`)return;let t=[e.querySelector(`#extensions_settings`),e.querySelector(`#extensions_settings2`)].filter(p);if(t.length===0)return;let n=e=>{if(t.includes(e.target)||p(e.target)&&(e.target.hasAttribute(`script_id`)||e.target.classList.contains(`extension_container`)))return!0;for(let t of[e.addedNodes,e.removedNodes])for(let e of t)if(p(e)&&(e.matches(`.inline-drawer, .inline-drawer-toggle, details, summary, h3, h4, .standoutHeader, [script_id]`)||e.querySelector?.(`.inline-drawer, details, h3, h4, .standoutHeader`)))return!0;return!1},r=new MutationObserver(t=>{z.hosted?.node===e&&z.hosted.mode===`extensions`&&t.some(n)&&uc()});for(let e of t)r.observe(e,{childList:!0,subtree:!0});z.hostedObserver=r}function uc(){clearTimeout(z.refreshAnchorsTimer),z.refreshAnchorsTimer=window.setTimeout(()=>{z.refreshAnchorsTimer=0,cc()},140)}function dc(){let e=z.els?.modalRail;if(!e)return;let t=l();e.innerHTML=ca().map(e=>{let r=e.id===h,i=r&&t>0?`<em class="st-ws-mbtn-cnt">${t}</em>`:``;return`
            <button type="button" class="st-ws-mbtn${r?` is-fav-mod`:``}${e.id===z.activeModule?` is-active`:``}" data-ws-mod="${n(e.id)}" title="${n(e.title)}">
                <i class="${n(e.icon)}"></i>
                <span>${n(e.title)}</span>
                ${i}
            </button>`}).join(``)}function X(e){e&&U(!1),z.root?.classList.toggle(`is-sub-drawer-open`,!!e)}function el(){return window.innerWidth<=768}function tl(e,t={}){if(!el()||t.target||t.focusKey||t.favKey||t.openPicker)return!1;let n=D();return e===`st-ws-favorites`?n.mobWsFavAutoOpenSub!==!1&&l()>0&&!z.favPickerOpen:e!==`worldinfo`&&!!n.mobWsSettingsAutoOpenSub&&z.subItems.length>1}function Z(){z.ctxMenuEl&&(z.ctxMenuEl.remove(),z.ctxMenuEl=null)}function nl(e){let t=!!e;z.organizing!==t&&(z.organizing=t,t&&(z.hiddenSecOpen=!0),Z(),Q())}function rl(){let e=z.els;if(!e)return;let t=z.activeModule===h,n=t?l()>0:z.subItems.some(e=>!e.pinnedTop);if(!n&&z.organizing&&(z.organizing=!1),e.subCol?.classList.toggle(`is-organizing`,z.organizing),e.favAddBtn&&(e.favAddBtn.hidden=!t,e.favAddBtn.classList.toggle(`is-active`,t&&z.favPickerOpen),e.favAddBtn.title=z.favPickerOpen?`返回收藏项`:`添加更多收藏`,e.favAddBtn.innerHTML=z.favPickerOpen?`<i class="fa-solid fa-check"></i><span>完成</span>`:`<i class="fa-solid fa-plus"></i><span>添加</span>`),e.orgBtn&&(e.orgBtn.hidden=!n,e.orgBtn.classList.toggle(`is-active`,z.organizing),e.orgBtn.title=z.organizing?`完成整理和排序`:`整理和排序目录`,e.orgBtn.innerHTML=z.organizing?`<i class="fa-solid fa-check"></i><span>完成</span>`:`<i class="fa-solid fa-sort"></i><span>整理和排序</span>`),e.orgBar&&(e.orgBar.hidden=!z.organizing),e.orgReset){let n=!t&&m(z.activeModule);e.orgReset.hidden=!n}e.orgHint&&(e.orgHint.textContent=z.subQuery.trim()?`清空筛选后可按住拖动排序`:t?`按住条目拖动排序，点击减号移出收藏`:`按住条目拖动排序（子项在组内排序）`)}function il(e,{canDrag:t,isHiddenSection:r=!1}){let i=y(z.activeModule,e.key),a=e.kind===`anchor-sub`,o=e.id===z.activeSubId,s=!!e.pinnedTop,c=a?`sub:${e.parentKey}`:`primary`,l=z.organizing&&t&&!s&&!r,u=!s,d=z.organizing&&!s&&!r&&!e.groupHidden,f=r&&!e.groupHidden;return`
        <div class="st-ws-sub-row${a?` is-sub`:``}${o?` is-active`:``}${s?` is-pinned`:``}${r?` is-hidden-item`:``}${i?` is-favorited`:``}${l?` is-draggable`:``}"
             data-sub-id="${n(e.id)}"
             data-item-key="${n(e.key)}"
             data-drag-scope="${n(c)}"${a&&l?` data-drag-item="1"`:``}>
            <button type="button" class="st-ws-sub-item${a?` is-sub`:``}${o?` is-active`:``}" data-sub-id="${n(e.id)}" title="${n(e.label)}">
                <span class="st-ws-sub-label">${n(e.label)}</span>
            </button>
            <div class="st-ws-sub-acts">
                ${u?`<button type="button" class="st-ws-row-act st-ws-act-star${i?` is-on`:``}" data-act="toggle-fav" data-sub-id="${n(e.id)}" title="${i?`取消收藏`:`收藏此分组`}" aria-label="${i?`取消收藏`:`收藏此分组`}">
                               <i class="${i?`fa-solid`:`fa-regular`} fa-star"></i>
                           </button>`:``}
                ${d?`<button type="button" class="st-ws-row-act st-ws-act-hide" data-act="toggle-hide" data-sub-id="${n(e.id)}" title="隐藏并移至底部" aria-label="隐藏并移至底部">
                               <i class="fa-regular fa-eye-slash"></i>
                           </button>`:``}
                ${f?`<button type="button" class="st-ws-row-act st-ws-act-restore" data-act="toggle-hide" data-sub-id="${n(e.id)}" title="恢复显示" aria-label="恢复显示">
                               <i class="fa-regular fa-eye"></i>
                           </button>`:``}
            </div>
        </div>`}function al(){let e=z.els;if(!e)return;let t=a(),r=t.length>0;if(e.subCol.hidden=!1,e.subToggle&&(e.subToggle.hidden=!r),e.head?.classList.toggle(`has-mob-tabs`,r),ro(),W(),rl(),e.mobTabsWrap&&e.mobTabs){if(e.mobTabsWrap.hidden=!r,r){e.mobTabs.innerHTML=t.map(e=>`
                <button type="button" class="st-ws-mob-tab${!z.favPickerOpen&&e.key===z.activeFavKey?` is-active`:``}" data-fav-key="${n(e.key)}" role="tab" title="${n(e.label)}">
                    <span>${n(e.label)}</span>
                </button>`).join(``);let r=e.mobTabs.querySelector(`.st-ws-mob-tab.is-active`);if(p(r)){let t=r.offsetLeft-(e.mobTabs.clientWidth-r.offsetWidth)/2;e.mobTabs.scrollLeft=Math.max(0,t)}}else e.mobTabs.innerHTML=``}if(!r){e.subList.innerHTML=`<div class="st-ws-sub-empty">暂无收藏项<br>可在右侧直接勾选添加</div>`;return}let i=z.subQuery.trim().toLowerCase(),o=i?t.filter(e=>{let t=B(e.moduleId).title.toLowerCase();return e.label.toLowerCase().includes(i)||t.includes(i)}):t,s=z.organizing&&!i;e.subList.innerHTML=o.length===0?`<div class="st-ws-sub-empty">没有匹配的收藏</div>`:o.map(e=>{let t=B(e.moduleId).title,r=!z.favPickerOpen&&e.key===z.activeFavKey,i=z.organizing?`<div class="st-ws-sub-acts">
                                 <button type="button" class="st-ws-row-act st-ws-act-unfav" data-act="remove-fav" data-fav-key="${n(e.key)}" title="移出收藏" aria-label="移出收藏">
                                     <i class="fa-solid fa-minus"></i>
                                 </button>
                             </div>`:``;return`
                      <div class="st-ws-sub-row is-fav-row is-favorited${r?` is-active`:``}${s?` is-draggable`:``}"
                           data-fav-key="${n(e.key)}"
                           data-item-key="${n(e.key)}"
                           data-drag-scope="fav"${s?` data-drag-item="1"`:``}>
                          <button type="button" class="st-ws-sub-item is-fav-item${r?` is-active`:``}" data-fav-key="${n(e.key)}" title="${n(e.label)} · ${n(t)}">
                              <span class="st-ws-sub-label">${n(e.label)}</span>
                              <span class="st-ws-sub-mod-tag">${n(t)}</span>
                          </button>
                          ${i}
                      </div>`}).join(``)}function Q(){let e=z.els;if(!e)return;if(z.activeModule===`st-ws-favorites`){al();return}let t=z.subItems.length>1;e.subCol.hidden=!t,e.subToggle&&(e.subToggle.hidden=!t),e.head?.classList.toggle(`has-mob-tabs`,t),ro(),W(),rl();let r=z.subItems.filter(e=>!e.hidden&&!e.groupHidden),i=z.subItems.filter(e=>e.hidden||e.groupHidden);if(e.mobTabsWrap&&e.mobTabs){let i=r.length>0?r:z.subItems;if(e.mobTabsWrap.hidden=!t,t){e.mobTabs.innerHTML=i.map(e=>`
                <button type="button" class="st-ws-mob-tab${e.kind===`anchor-sub`?` is-sub`:``}${e.id===z.activeSubId?` is-active`:``}" data-sub-id="${n(e.id)}" role="tab" title="${n(e.label)}">
                    <span>${n(e.label)}</span>
                </button>`).join(``);let t=e.mobTabs.querySelector(`.st-ws-mob-tab.is-active`);if(p(t)){let n=t.offsetLeft-(e.mobTabs.clientWidth-t.offsetWidth)/2;e.mobTabs.scrollLeft=Math.max(0,n)}}else e.mobTabs.innerHTML=``}if(!t){X(!1);return}let a=z.subQuery.trim().toLowerCase(),o=!a;if(a){let t=z.subItems.filter(e=>e.label.toLowerCase().includes(a));e.subList.innerHTML=t.length===0?`<div class="st-ws-sub-empty">没有匹配项</div>`:t.map(e=>il(e,{canDrag:!1,isHiddenSection:!!(e.hidden||e.groupHidden)})).join(``);return}let s=[],c=null;for(let e of r)e.pinnedTop?(s.push({type:`pinned`,item:e}),c=null):e.kind===`anchor-sub`&&c?c.subs.push(e):(c={type:`group`,primary:e,subs:[]},s.push(c));let l=s.map(e=>{if(e.type===`pinned`)return il(e.item,{canDrag:!1,isHiddenSection:!1});let t=z.organizing&&o,r=e.subs.length>0?`<div class="st-ws-sub-children" data-parent-key="${n(e.primary.key)}">
                           ${e.subs.map(e=>il(e,{canDrag:o,isHiddenSection:!1})).join(``)}
                       </div>`:``;return`
                <div class="st-ws-sub-group${e.subs.length>0?` has-subs`:``}"
                     data-group-key="${n(e.primary.key)}"
                     data-item-key="${n(e.primary.key)}"
                     data-drag-scope="primary"${t?` data-drag-item="1"`:``}>
                    ${il(e.primary,{canDrag:o,isHiddenSection:!1})}
                    ${r}
                </div>`}).join(``);if(i.length>0){let e=i.filter(e=>!e.groupHidden).length,t=z.hiddenSecOpen||z.organizing;l+=`
            <div class="st-ws-hidden-sec${t?` is-open`:``}">
                <button type="button" class="st-ws-hidden-head" data-act="toggle-hidden-sec" aria-expanded="${t?`true`:`false`}">
                    <i class="fa-solid fa-chevron-right st-ws-hidden-arrow"></i>
                    <span>已隐藏</span>
                    <em class="st-ws-hidden-cnt">${e}</em>
                </button>
                <div class="st-ws-hidden-body"${t?``:` hidden`}>
                    ${i.map(e=>il(e,{canDrag:!1,isHiddenSection:!0})).join(``)}
                </div>
            </div>`}e.subList.innerHTML=l||`<div class="st-ws-sub-empty">暂无目录项</div>`}function ol(e){let t=z.subItems.find(t=>t.id===e);t&&!t.pinnedTop&&(N({moduleId:z.activeModule,itemKey:t.key,label:t.label,kind:t.kind,parentKey:t.parentKey||``}),dc(),Q())}function sl(e){let t=z.subItems.find(t=>t.id===e);if(!t||t.pinnedTop||t.groupHidden)return;let n=!t.hidden;S(z.activeModule,t.key,n),n||oc(t),sc({preserveScroll:!0})}function cl(e){if(e===`fav`)return a().map(e=>e.key);if(e===`primary`)return z.subItems.filter(e=>!e.pinnedTop&&!e.hidden&&!e.groupHidden&&e.kind!==`anchor-sub`).map(e=>e.key);if(e.startsWith(`sub:`)){let t=e.slice(4);return z.subItems.filter(e=>!e.hidden&&!e.groupHidden&&e.kind===`anchor-sub`&&e.parentKey===t).map(e=>e.key)}return[]}function ll(e,t){if(e===`fav`){ee(t),al();return}let n=[],r=new Map,i=[];for(let e of z.subItems)e.pinnedTop||e.hidden||e.groupHidden||(e.kind===`anchor-sub`?(r.has(e.parentKey)||r.set(e.parentKey,[]),r.get(e.parentKey).push(e.key)):i.push(e.key));let a=e===`primary`?t:i;for(let i of a){n.push(i);let a=e===`sub:${i}`?t:r.get(i)||[];for(let e of a)n.push(e)}C(z.activeModule,n),sc({preserveScroll:!0})}function ul(e,t,n){let r=cl(e),i=r.indexOf(t),a=i+n;if(i<0||a<0||a>=r.length)return;let o=[...r],[s]=o.splice(i,1);o.splice(a,0,s),ll(e,o)}function dl(e,t,r){Z();let i=z.activeModule===h,a=e.dataset.favKey||``,o=e.dataset.subId||``,s=e.dataset.dragScope||``,c=e.dataset.itemKey||``,l=null;if(!i&&(!(l=z.subItems.find(e=>e.id===o))||l.pinnedTop))return;let u=!z.subQuery.trim()&&!(l?.hidden||l?.groupHidden)?cl(s):[],d=u.indexOf(c),f=d>0,p=d>=0&&d<u.length-1,m=[];if(i)m.push({act:`ctx-unfav`,icon:`fa-solid fa-minus`,label:`移出收藏`}),f&&m.push({act:`ctx-up`,icon:`fa-solid fa-arrow-up`,label:`上移`}),p&&m.push({act:`ctx-down`,icon:`fa-solid fa-arrow-down`,label:`下移`}),m.push({act:`ctx-org`,icon:z.organizing?`fa-solid fa-check`:`fa-solid fa-sort`,label:z.organizing?`完成整理`:`整理和排序`});else{let e=y(z.activeModule,l.key);m.push({act:`ctx-fav`,icon:e?`fa-solid fa-star`:`fa-regular fa-star`,label:e?`取消收藏`:`添加到收藏`}),f&&m.push({act:`ctx-up`,icon:`fa-solid fa-arrow-up`,label:`上移`}),p&&m.push({act:`ctx-down`,icon:`fa-solid fa-arrow-down`,label:`下移`}),l.groupHidden||m.push({act:`ctx-hide`,icon:l.hidden?`fa-regular fa-eye`:`fa-regular fa-eye-slash`,label:l.hidden?`恢复显示`:`隐藏并移至底部`}),m.push({act:`ctx-org`,icon:z.organizing?`fa-solid fa-check`:`fa-solid fa-sort`,label:z.organizing?`完成整理`:`整理和排序`})}let g=document.createElement(`div`);g.className=`st-ws-ctx-menu st-shell-root`,g.setAttribute(`role`,`menu`),g.innerHTML=m.map(e=>`
            <button type="button" class="st-ws-ctx-item" data-ctx-act="${e.act}" role="menuitem">
                <i class="${e.icon}"></i>
                <span>${n(e.label)}</span>
            </button>`).join(``),z.root.appendChild(g),z.ctxMenuEl=g;let _=window.innerWidth,v=window.innerHeight,b=g.getBoundingClientRect(),x=Math.max(8,Math.min(t,_-b.width-8)),S=Math.max(8,Math.min(r,v-b.height-8));g.style.left=`${x}px`,g.style.top=`${S}px`,g.addEventListener(`click`,e=>{let t=e.target.closest(`[data-ctx-act]`);if(!t)return;let n=t.dataset.ctxAct;Z(),n===`ctx-fav`?ol(o):n===`ctx-unfav`?uu(a):n===`ctx-hide`?sl(o):n===`ctx-up`?ul(s,c,-1):n===`ctx-down`?ul(s,c,1):n===`ctx-org`&&nl(!z.organizing)})}function eu(e){e.addEventListener(`pointerdown`,t=>{if(!z.organizing||z.subQuery.trim()||t.pointerType===`mouse`&&t.button!==0||t.target.closest?.(`.st-ws-row-act, .st-ws-hidden-sec`))return;let n=t.target.closest?.(`.st-ws-sub-row`);if(!n||n.classList.contains(`is-pinned`)||n.classList.contains(`is-hidden-item`))return;let r=n.dataset.dragScope||``;if(!r)return;let i=null,a=null;if(r===`fav`?(i=n,a=e):r===`primary`?(i=n.closest(`.st-ws-sub-group`),a=e):r.startsWith(`sub:`)&&(i=n,a=n.closest(`.st-ws-sub-children`)),!p(i)||!p(a)||!i.dataset.itemKey)return;let o=[...a.children].filter(e=>p(e)&&e.dataset.dragItem===`1`&&e.dataset.dragScope===r);if(o.length<2)return;let s=t.clientX,c=t.clientY,l=t.pointerType!==`mouse`,u=r.startsWith(`sub:`)?a.closest(`.st-ws-sub-group`):null,d=!1,f=!1,m=0,h=0,g=c,_=0,v=0,y=0,b=null,x=null,S=e=>{d&&e.preventDefault()},ee=e=>{if(!x)return;let t=e-_+y/2,n=[...a.children].filter(e=>p(e)&&e!==i&&e!==x&&e.dataset.dragItem===`1`&&e.dataset.dragScope===r);if(n.length===0)return;for(let e of n){let n=e.getBoundingClientRect();if(t<n.top+n.height/2){x.nextElementSibling!==e&&a.insertBefore(x,e);return}}let o=n[n.length-1];o.nextElementSibling!==x&&a.insertBefore(x,o.nextElementSibling)},C=()=>{if(h=0,!d||f)return;let t=e.getBoundingClientRect(),n=0;if(g<t.top+36?n=-Math.ceil((t.top+36-g)/36*9):g>t.bottom-36&&(n=Math.ceil((g-(t.bottom-36))/36*9)),n!==0){let t=e.scrollTop;e.scrollTop+=n,e.scrollTop!==t&&ee(g)}h=requestAnimationFrame(C)},w=t=>{if(d||f)return;d=!0,Z();let n=i.getBoundingClientRect();_=t-n.top,v=n.top,y=n.height,x=document.createElement(`div`),x.className=`st-ws-drag-placeholder${r.startsWith(`sub:`)?` is-sub`:``}`,x.style.height=`${Math.max(30,Math.round(n.height))}px`,b=i.cloneNode(!0),b.classList.add(`st-ws-drag-ghost`),b.style.left=`${Math.round(n.left)}px`,b.style.top=`${Math.round(n.top)}px`,b.style.width=`${Math.round(n.width)}px`,b.style.height=`${Math.round(n.height)}px`,z.root.appendChild(b),a.insertBefore(x,i),i.classList.add(`is-drag-source-hidden`),e.classList.add(`is-drag-sorting`),u?.classList.add(`is-sub-sorting`);try{window.getSelection?.()?.removeAllRanges?.()}catch{}h=requestAnimationFrame(C)},T=t=>{if(f||(f=!0,clearTimeout(m),h&&(cancelAnimationFrame(h),h=0),window.removeEventListener(`pointermove`,E),window.removeEventListener(`pointerup`,D),window.removeEventListener(`pointercancel`,te),window.removeEventListener(`touchmove`,S,{passive:!1}),!d)||(z.suppressSubClickUntil=Date.now()+260,b?.remove(),b=null,e.classList.remove(`is-drag-sorting`),u?.classList.remove(`is-sub-sorting`),i.classList.remove(`is-drag-source-hidden`),x?.parentElement===a&&(t&&a.insertBefore(i,x),x.remove()),x=null,!t))return;let n=[...a.children].filter(e=>p(e)&&e.dataset.dragItem===`1`&&e.dataset.dragScope===r).map(e=>e.dataset.itemKey).filter(Boolean),s=o.map(e=>e.dataset.itemKey).filter(Boolean);n.length===s.length&&n.some((e,t)=>e!==s[t])&&ll(r,n)},E=e=>{if(g=e.clientY,!d){let t=Math.hypot(e.clientX-s,e.clientY-c);if(l){t>10&&T(!1);return}if(t>=5)w(e.clientY);else return}if(b){let t=e.clientY-_-v;b.style.transform=`translate3d(0, ${Math.round(t)}px, 0)`}ee(e.clientY)},D=()=>T(!0),te=()=>T(!1);l&&(m=window.setTimeout(()=>w(g),160),window.addEventListener(`touchmove`,S,{passive:!1})),window.addEventListener(`pointermove`,E),window.addEventListener(`pointerup`,D),window.addEventListener(`pointercancel`,te)})}function tu(e){let t=B(e),n=document.getElementById(e)?.querySelector(`:scope > .drawer-content`);if(!p(n))return[];let r=globalThis.__TAURITAVERN_PANEL_RUNTIME__,i=n.dataset?.ttRuntimeSlotId,a=!!(n.isConnected&&i&&r&&z.hosted?.drawerId!==e&&!n.classList.contains(`openDrawer`));if(a)try{r.setVisible?.(i,!0),r.reconcile?.()}catch{}try{let r=us(e,n,t.mode,!1);return g(e,r).filter(e=>!e.pinnedTop)}finally{if(a)try{r.setVisible?.(i,!1),r.reconcile?.()}catch{}}}function nu(){let e=z.getQuickTools?.()||{tt:[],community:[],topbar:[]},t=[];e.tt.length>0&&t.push({title:`TT 快捷工具`,items:e.tt.map(e=>({moduleId:`st-quick-tt`,itemKey:`qt:tt:${e.key}`,label:e.label,subLabel:`TauriTavern 工具`,icon:e.icon||`fa-solid fa-bolt`,kind:`quick-tool`,toolSource:`tt`,rawToolKey:e.key}))}),e.community.length>0&&t.push({title:`插件快捷菜单`,items:e.community.map(e=>({moduleId:`st-quick-community`,itemKey:`qt:community:${e.key}`,label:e.label,subLabel:`扩展快捷菜单`,icon:e.icon||`fa-solid fa-wand-magic-sparkles`,kind:`quick-tool`,toolSource:`community`,rawToolKey:e.key}))}),e.topbar.length>0&&t.push({title:`第三方顶栏插件`,items:e.topbar.map(e=>({moduleId:`st-quick-topbar`,itemKey:`qt:topbar:${e.key}`,label:e.label,subLabel:`顶栏插件`,icon:e.icon||`fa-solid fa-puzzle-piece`,kind:`quick-tool`,toolSource:`topbar`,rawToolKey:e.key}))}),t.push({title:`快捷入口`,items:[{moduleId:`st-ui-settings`,itemKey:`mod:st-ui-settings`,label:`界面设置（完整页）`,subLabel:`主题、书架、布局与实验项`,icon:`fa-solid fa-gear`,kind:`module`},{moduleId:`worldinfo`,itemKey:`mod:worldinfo`,label:`世界书工作室`,subLabel:`管理世界书与条目`,icon:`fa-solid fa-book-atlas`,kind:`module`}]});let n=[{id:`quick`,label:`TT / 插件 / 快捷`,icon:`fa-solid fa-bolt`,groups:t},{id:`st-ui-settings`,label:`界面设置`,icon:`fa-solid fa-gear`,groups:[{title:`界面设置分组`,items:function(){let e=document.createElement(`div`);return ei(e,{}),g(`st-ui-settings`,ls(e)).filter(e=>!e.pinnedTop)}().map(e=>({moduleId:`st-ui-settings`,itemKey:e.key,label:e.label,subLabel:e.kind===`anchor-sub`?`二级子项`:`设置卡片`,icon:`fa-solid fa-gear`,kind:e.kind,parentKey:e.parentKey||``}))}]}];for(let e of[{id:`extensions-settings-button`,label:`扩展程序`},{id:`user-settings-button`,label:`用户设置`},{id:`ai-config-button`,label:`AI 响应配置`},{id:`sys-settings-button`,label:`API 连接`},{id:`advanced-formatting-button`,label:`AI 回复格式化`}]){let t=tu(e.id);if(t.length===0)continue;let r=B(e.id);n.push({id:e.id,label:e.label,icon:r.icon,groups:[{title:`${e.label}分组`,items:t.map(t=>({moduleId:e.id,itemKey:t.key,label:t.label,subLabel:t.kind===`anchor-sub`?`二级子项`:e.label,icon:r.icon,kind:t.kind,parentKey:t.parentKey||``}))}]})}let r=[`backgrounds-button`,`persona-management-button`,`rightNavHolder`,`WI-SP-button`],i=[];for(let e of r){let t=tu(e);if(t.length===0)continue;let n=B(e);i.push({title:n.title,items:t.map(t=>({moduleId:e,itemKey:t.key,label:t.label,subLabel:t.kind===`anchor-sub`?`${n.title} · 子项`:n.title,icon:n.icon,kind:t.kind,parentKey:t.parentKey||``}))})}return i.length>0&&n.push({id:`others`,label:`其他设置`,icon:`fa-solid fa-ellipsis`,groups:i}),n}function ru(){lo();let e=z.els?.stage;if(!e)return;z.favPickerOpen=!0,z.els.subTitle.textContent=l()>0?`添加收藏项`:`收藏`,e.classList.remove(`is-worldinfo`,`is-custom`,`is-tt-assistant`,`is-paged-mode`);let t=nu();t.some(e=>e.id===z.favPickerTab)||(z.favPickerTab=t[0]?.id||`quick`);let r=z.favPickerQuery.trim().toLowerCase(),i=t.find(e=>e.id===z.favPickerTab)||t[0],a=e=>{let t=r?e.items.filter(e=>e.label.toLowerCase().includes(r)||String(e.subLabel||``).toLowerCase().includes(r)):e.items;return t.length===0?``:`
            <div class="st-ws-fp-group">
                <div class="st-ws-fp-group-title">${n(e.title)}</div>
                <div class="st-ws-fp-grid">
                    ${t.map(e=>{let t=y(e.moduleId,e.itemKey),r=n(JSON.stringify({moduleId:e.moduleId,itemKey:e.itemKey,label:e.label,kind:e.kind,parentKey:e.parentKey||``,icon:e.icon||``,toolSource:e.toolSource||``}));return`
                            <button type="button" class="st-ws-fp-card${t?` is-faved`:``}${e.kind===`anchor-sub`?` is-sub`:``}" data-fp-toggle="${r}">
                                <i class="${n(e.icon)} st-ws-fp-ico" aria-hidden="true"></i>
                                <span class="st-ws-fp-info">
                                    <span class="st-ws-fp-name">${n(e.label)}</span>
                                    <span class="st-ws-fp-sub">${n(e.subLabel||``)}</span>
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
                <input type="search" class="st-ws-fp-search" placeholder="搜索可收藏的设置、扩展或工具…" value="${n(z.favPickerQuery)}" autocomplete="off" spellcheck="false">
            </div>
            <div class="st-ws-fp-tabs" role="tablist">
                ${t.map(e=>`
                    <button type="button" class="st-ws-fp-tab${!r&&e.id===z.favPickerTab?` is-active`:``}" data-fp-tab="${n(e.id)}" role="tab">
                        <i class="${n(e.icon)}" aria-hidden="true"></i>
                        <span>${n(e.label)}</span>
                    </button>`).join(``)}
            </div>
            <div class="st-ws-fp-body">
                ${o||`<div class="st-ws-sub-empty">没有找到匹配的可收藏项</div>`}
            </div>
        </div>`;let s=e.querySelector(`.st-ws-fp-search`);s&&s.addEventListener(`input`,()=>{z.favPickerQuery=s.value;let e=s.selectionStart??s.value.length;ru();let t=z.els?.stage?.querySelector(`.st-ws-fp-search`);if(t){t.focus();try{t.setSelectionRange(e,e)}catch{}}}),al(),W()}function iu(e){lo();let t=z.els?.stage;if(!t)return;t.classList.remove(`is-worldinfo`,`is-custom`,`is-tt-assistant`,`is-paged-mode`);let r=B(e.moduleId),i=e.icon||r.icon||`fa-solid fa-bolt`,a=e.itemKey.replace(/^qt:(tt|community|topbar):/,``),o=e.kind===`module`&&e.moduleId===`worldinfo`;t.innerHTML=`
        <div class="st-ws-fav-tool-card">
            <div class="st-ws-fav-tool-ico"><i class="${n(i)}"></i></div>
            <h3>${n(e.label)}</h3>
            <p>${o?`点击下方按钮直接打开世界书工作室`:`来自 ${n(r.title)}，点击立即打开对应面板或执行操作`}</p>
            <div class="st-ws-fav-empty-acts">
                ${o?`<button type="button" class="st-btn st-btn-primary" data-fav-jump="worldinfo">
                               <i class="fa-solid fa-book-atlas"></i><span>打开世界书</span>
                           </button>`:`<button type="button" class="st-btn st-btn-primary" data-act="fav-run-tool" data-tool-src="${n(e.toolSource||``)}" data-tool-key="${n(a)}" data-tool-label="${n(e.label)}">
                               <i class="fa-solid fa-arrow-up-right-from-square"></i><span>立即打开</span>
                           </button>`}
                <button type="button" class="st-btn st-btn-ghost" data-act="remove-fav" data-fav-key="${n(e.key)}">
                    <i class="fa-solid fa-minus"></i><span>移出收藏</span>
                </button>
            </div>
        </div>`,W()}function au(e){let t=z.els?.stage;if(!t)return null;let r=B(e.moduleId),i=t.querySelector(`:scope > .st-ws-fav-banner`);return i||(i=document.createElement(`div`),i.className=`st-ws-fav-banner`,t.prepend(i)),i.innerHTML=`
        <span class="st-ws-fav-origin">
            <i class="${n(r.icon)}" aria-hidden="true"></i>
            <span>来自 ${n(r.title)}</span>
        </span>
        <button type="button" class="st-btn st-btn-ghost st-ws-fav-goto" data-act="fav-goto-mod" data-mod-id="${n(e.moduleId)}" data-item-key="${n(e.itemKey)}">
            <span>查看完整页面</span>
            <i class="fa-solid fa-arrow-right"></i>
        </button>`,i}function ou(e){let t=z.els?.stage;if(!t)return;let r=B(e.moduleId),i=t.querySelector(`:scope > .st-ws-fav-missing`);i||(i=document.createElement(`div`),i.className=`st-ws-fav-missing`,t.appendChild(i)),i.innerHTML=`
        <p>当前未找到「${n(e.label)}」，所属扩展可能未启用或当前模式下暂不显示。</p>
        <div class="st-ws-fav-empty-acts">
            <button type="button" class="st-btn st-btn-ghost" data-act="fav-goto-mod" data-mod-id="${n(e.moduleId)}" data-item-key="${n(e.itemKey)}">
                <i class="${n(r.icon)}"></i><span>前往${n(r.title)}</span>
            </button>
            <button type="button" class="st-btn st-btn-ghost" data-act="remove-fav" data-fav-key="${n(e.key)}">
                <i class="fa-solid fa-minus"></i><span>移出收藏</span>
            </button>
        </div>`}function su(e){let t=B(e).mode,n=document.getElementById(e),r=n?.querySelector(`:scope > .drawer-content`),i=n?.querySelector(`:scope > .drawer-toggle .drawer-icon`);if(!r)return null;let a=r.classList.contains(`pinnedOpen`);return z.hosted={drawerId:e,node:r,origParent:r.parentElement,origNextSibling:r.nextSibling,iconEl:i,wasPinned:a,mode:t},z.els.stage.appendChild(r),r.classList.add(`pinnedOpen`,`st-ws-hosted`),oa(r,!0),aa(r,!0),t===`extensions`?(r.classList.add(`st-ws-mode-ext`),Y(r,e),lc(r)):t===`user-settings`?(r.classList.add(`st-ws-mode-user-settings`),Y(r,e)):t===`formatting`?(r.classList.add(`st-ws-mode-formatting`),r.dataset.ttAssistant===`assistant`&&ec(r,!1),Y(r,e)):t===`ai-config`?(r.classList.add(`st-ws-mode-ai-config`),Y(r,e)):(r.classList.add(`st-ws-mode-flat`),Y(r,e)),r}function cu(e,t,n,r){let i=z.els?.stage;if(!i||!e||!n)return;ua(),i.classList.add(`is-paged-mode`);let a=K(n.el);to(a);let o=e=>p(e)&&(e.matches(`.inline-drawer, details, .st-ws-sec-block, .st-set-card`)||e.id===`completion_prompt_manager`||!e.matches(`h3, h4, .standoutHeader, .title_restorable`)),s=a,c=!1;if(n.kind===`anchor-sub`&&!o(a)){let e=r.indexOf(n);for(let t=e-1;t>=0;t--)if(r[t].kind!==`anchor-sub`){s=K(r[t].el),c=!0;break}}if(p(s)&&s!==e&&e.contains(s)){if(o(s))da(e,s);else for(let t of e.querySelectorAll(`.inline-drawer, details, .st-ws-sec-block, #completion_prompt_manager`))p(t)&&!t.contains(s)&&t.classList.add(`st-ws-paged-hidden`);let t=s.classList.contains(`inline-drawer`)?s:s.querySelector(`:scope > .inline-drawer`)||s.querySelector(`.inline-drawer`);p(t)&&!s.classList.contains(`st-ws-sec-block`)&&R(t,!0)}if(c&&p(a)&&a!==e){let e=i.getBoundingClientRect(),t=so(a);i.scrollTop=Math.max(0,i.scrollTop+(t.top-e.top)-18)}else i.scrollTop=0}function lu(t,{preserveHosted:n=!1}={}){let r=a();if(r.length===0){z.activeFavKey=null,ru();return}z.favPickerOpen=!1;let i=r.find(e=>e.key===t)||r[0];if(z.activeFavKey=i.key,z.els.subTitle.textContent=i.label,rl(),z.els.subList)for(let e of z.els.subList.querySelectorAll(`.st-ws-sub-row[data-fav-key]`)){let t=e.dataset.favKey===i.key;e.classList.toggle(`is-active`,t),e.querySelector(`.st-ws-sub-item`)?.classList.toggle(`is-active`,t)}if(z.els.mobTabs)for(let e of z.els.mobTabs.querySelectorAll(`.st-ws-mob-tab[data-fav-key]`))e.classList.toggle(`is-active`,e.dataset.favKey===i.key);let s=z.els.stage;if(z.els?.stage?.querySelector(`:scope > .st-ws-fav-missing`)?.remove(),i.kind===`quick-tool`||i.kind===`module`&&i.moduleId===`worldinfo`){iu(i);return}if(i.moduleId===`st-ui-settings`){lo(),s.classList.add(`is-custom`),au(i);let e=document.createElement(`div`);e.className=`st-ws-fav-custom-host`,s.appendChild(e);let t=i.kind===`module`,n=()=>{if(t){s.scrollTop=0;return}let n=g(`st-ui-settings`,ls(e)),r=n.find(e=>e.key===i.itemKey)||n.find(e=>e.label.toLowerCase()===i.label.toLowerCase());if(!r){e.classList.add(`st-ws-paged-hidden`),ou(i);return}o(i.moduleId,i.itemKey,r.label);let a=r.el?.closest?.(`.st-set-card`)||r.el;for(let t of e.querySelectorAll(`.st-set-card`))t.classList.toggle(`st-ws-paged-hidden`,t!==a);if(r.kind===`anchor-sub`&&p(r.el)){let e=s.getBoundingClientRect(),t=so(r.el);s.scrollTop=Math.max(0,s.scrollTop+(t.top-e.top)-18)}else s.scrollTop=0};ei(e,{onSkinChange:()=>z.onSkinChange?.(),onRerender:n,onClearLocalCache:di}),n(),W();return}if(s.classList.remove(`is-custom`,`is-worldinfo`,`is-tt-assistant`),n&&z.hosted?.drawerId===i.moduleId&&z.hosted.node?.isConnected)au(i),ua(),z.hosted.mode===`extensions`&&Y(z.hosted.node,i.moduleId,{onlyNew:!0});else{if(lo(),au(i),!su(i.moduleId)){ou(i),W();return}i.moduleId===`WI-SP-button`&&e()}let c=z.hosted.node,l=z.hosted.mode,u=g(i.moduleId,us(i.moduleId,c,l,!0)),d=u.find(e=>e.key===i.itemKey)||u.find(e=>e.label.toLowerCase()===i.label.toLowerCase());d?(o(i.moduleId,i.itemKey,d.label),cu(c,l,d,u),W()):(c.classList.add(`st-ws-paged-hidden`),ou(i),W())}function uu(e){if(!e)return;let n=a().findIndex(t=>t.key===e);t(e),dc();let r=a();r.length===0?(z.activeFavKey=null,z.organizing=!1,ru()):z.favPickerOpen?ru():z.activeFavKey===e?(z.activeFavKey=(r[Math.min(n,r.length-1)]||r[0]).key,al(),lu(z.activeFavKey)):al()}function du(e={}){X(!1),z.els.head.hidden=!1,z.favPickerQuery=``;let t=a();if(t.length===0||e.openPicker){z.activeFavKey=t[0]?.key??null,ru();return}z.favPickerOpen=!1;let n=(e.favKey&&t.some(t=>t.key===e.favKey)?e.favKey:null)||(z.activeFavKey&&t.some(e=>e.key===z.activeFavKey)?z.activeFavKey:null)||t[0].key;z.activeFavKey=n,al(),lu(n)}function ed(e,t){for(let n=t.length-1;n>=0;n--){let r=t[n];if(r.el&&(r.el===e||r.el.contains(e)))return r.kind===`anchor-sub`?{outline:t.slice(0,n).reverse().find(e=>e.kind!==`anchor-sub`)?.label||r.label,subOutline:r.label}:{outline:r.label,subOutline:``}}for(let n=t.length-1;n>=0;n--){let r=t[n];if(r.el&&r.kind!==`anchor-top`&&r.el.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_FOLLOWING)return r.kind===`anchor-sub`?{outline:t.slice(0,n).reverse().find(e=>e.kind!==`anchor-sub`)?.label||r.label,subOutline:r.label}:{outline:r.label,subOutline:``}}return{outline:t[0]?.label||``,subOutline:``}}function td(){let e=B(`st-ui-settings`),t=document.createElement(`div`);ei(t,{});let n=[{moduleId:`st-ui-settings`,moduleTitle:e.title,moduleIcon:e.icon,outlineTitle:e.title,subOutlineTitle:``,title:e.title,desc:ii[`st-ui-settings`]||``,level:`module`,targetId:``,targetText:e.title,outlineText:``}];for(let r of t.querySelectorAll(`.st-set-card`)){let t=J(r,``);t&&n.push({moduleId:`st-ui-settings`,moduleTitle:e.title,moduleIcon:e.icon,outlineTitle:t,subOutlineTitle:``,title:t,desc:q(r.querySelector(`.st-set-card-desc`),80),level:`outline`,targetId:``,targetText:t,outlineText:t});let i=``;for(let a of r.querySelectorAll(`.st-set-subhead, .st-set-row`)){if(a.classList.contains(`st-set-subhead`)){(i=q(a,40))&&n.push({moduleId:`st-ui-settings`,moduleTitle:e.title,moduleIcon:e.icon,outlineTitle:t,subOutlineTitle:i,title:i,desc:`${e.title} · ${t}`,level:`sub-outline`,targetId:``,targetText:i,outlineText:i});continue}let r=q(a.querySelector(`.st-set-row-t`),48),o=q(a.querySelector(`.st-set-row-s`),90);r&&n.push({moduleId:`st-ui-settings`,moduleTitle:e.title,moduleIcon:e.icon,outlineTitle:t,subOutlineTitle:i,title:r,desc:o,level:`setting`,targetId:``,targetText:r,outlineText:i||t})}}return n}function nd(e){let t=B(e),n=[{moduleId:e,moduleTitle:t.title,moduleIcon:t.icon,outlineTitle:t.title,subOutlineTitle:``,title:t.title,desc:ii[e]||``,level:`module`,targetId:``,targetText:t.title,outlineText:``}],r=document.getElementById(e)?.querySelector(`:scope > .drawer-content`);if(!p(r))return n;let i=globalThis.__TAURITAVERN_PANEL_RUNTIME__,a=r.dataset?.ttRuntimeSlotId,o=!!(r.isConnected&&a&&i&&z.hosted?.drawerId!==e&&!r.classList.contains(`openDrawer`));if(o)try{i.setVisible?.(a,!0),i.reconcile?.()}catch{}try{let i=us(e,r,t.mode,!1),a=new Set,o=e=>{let t=`${e.level}::${e.title.toLowerCase()}::${e.outlineTitle.toLowerCase()}`;a.has(t)||(a.add(t),n.push(e))};for(let n of i){if(!n.label||n.id===`__top__`)continue;let r=ed(n.el,i),a=n.kind===`anchor-sub`;o({moduleId:e,moduleTitle:t.title,moduleIcon:t.icon,outlineTitle:a?r.outline||t.title:n.label,subOutlineTitle:a?n.label:``,title:n.label,desc:a?`${t.title} · ${r.outline}`:t.title,level:a?`sub-outline`:`outline`,targetId:n.el?.id||``,targetText:n.label,outlineText:n.label})}let s=r.querySelectorAll(`label.checkbox_label, label[for], .range-block-title, .inline-drawer-toggle, h3, h4, summary, select[id], .menu_button[id], button[id], input[placeholder]`);for(let n of s){if(!p(n)||oo(n)||n.closest(`.popup, dialog`))continue;let a=``,s=n.id||``;if(P(n,`SELECT`)){let e=n.getAttribute(`aria-labelledby`),t=e?document.getElementById(e):null;a=t?q(t,48):n.getAttribute(`title`)||``}else P(n,`INPUT`)?a=n.getAttribute(`placeholder`)||n.getAttribute(`aria-label`)||n.getAttribute(`title`)||``:(a=q(n,48),!s&&P(n,`LABEL`)&&n.htmlFor&&(s=n.htmlFor));if(!(a=String(a||``).trim())||a.length<2||/^[\d\s.%+\-/*]+$/.test(a))continue;let c=ed(n,i),l=P(n,`LABEL`)&&n.htmlFor?r.querySelector(`[data-for="${CSS.escape(n.htmlFor)}"]`):null,u=l?q(l,90):``;o({moduleId:e,moduleTitle:t.title,moduleIcon:t.icon,outlineTitle:c.outline||t.title,subOutlineTitle:c.subOutline||``,title:a,desc:u,level:`setting`,targetId:s,targetText:a,outlineText:c.subOutline||c.outline||``})}}finally{if(o)try{i.setVisible?.(a,!1),i.reconcile?.()}catch{}}return n}function rd(){let e=[],t=ca();for(let n of t){if(n.id===`st-ws-favorites`)continue;if(ci.has(n.id)){e.push(...ci.get(n.id));continue}let t;n.id===`worldinfo`?(t=[{moduleId:`worldinfo`,moduleTitle:n.title,moduleIcon:n.icon,outlineTitle:n.title,subOutlineTitle:``,title:n.title,desc:ii.worldinfo,level:`module`,targetId:``,targetText:n.title,outlineText:``}],document.getElementById(`WI-SP-button`)&&t.push(...nd(`WI-SP-button`))):t=n.id===`st-ui-settings`?td():nd(n.id),ci.set(n.id,t),e.push(...t)}return e}function id(e,t=12){let n=String(e??``).trim().toLowerCase();if(!n)return[];let r=n.split(/\s+/).filter(Boolean);if(r.length===0)return[];let i=rd(),a=[],o=new Set;for(let e of i){let t=e.title.toLowerCase(),i=`${e.outlineTitle} ${e.subOutlineTitle}`.toLowerCase(),s=e.moduleTitle.toLowerCase(),c=`${t} ${i} ${s} ${(e.desc||``).toLowerCase()}`;if(!r.every(e=>c.includes(e)))continue;let l=`${e.moduleId}::${t}::${e.outlineTitle.toLowerCase()}`;if(o.has(l))continue;o.add(l);let u=0;t===n?u+=160:t.startsWith(n)?u+=110:t.includes(n)?u+=80:r.every(e=>t.includes(e))?u+=55:i.includes(n)||s.includes(n)?u+=35:u+=15,e.level===`module`?u+=28:e.level===`outline`?u+=20:e.level===`sub-outline`&&(u+=14),a.push({item:e,score:u})}return a.sort((e,t)=>t.score-e.score||e.item.title.length-t.item.title.length),a.slice(0,t).map(e=>e.item)}function ad(e,t){if(!t||!e)return null;if(t.targetId){let n=document.getElementById(t.targetId);if(n&&e.contains(n))return n}let n=String(t.targetText||``).trim().toLowerCase();if(!n)return null;let r=e.querySelectorAll(`.st-set-row, .st-set-card-h, .st-set-subhead, .inline-drawer-toggle, .standoutHeader, .title_restorable, h3, h4, summary, label.checkbox_label, label[for], .range-block-title, .menu_button, button, select[aria-labelledby]`),i=null;for(let e of r){if(!p(e)||oo(e))continue;let t=(e.classList.contains(`st-set-row`)?q(e.querySelector(`.st-set-row-t`),60):q(e,60)).toLowerCase();if(t){if(t===n)return e;!i&&t.includes(n)&&(i=e)}}return i}function od(e){if(!z.mounted||!z.els?.stage||!e)return!1;let t=z.els.stage,n=z.hosted?.node;if(n?.id===`AdvancedFormatting`&&n.classList.contains(`st-ws-mode-tt-assistant`)&&(String(e.outlineText||e.targetText).includes(`应用助手`)||(ec(n,!1),Y(n,z.activeModule),cc())),e.level===`outline`||e.level===`sub-outline`){let t=String(e.targetText||e.outlineText||``).toLowerCase(),n=z.subItems.find(e=>e.label.toLowerCase()===t)||z.subItems.find(e=>e.label.toLowerCase().includes(t));if(n)return tc(n.id),!0}let r=ad(t,e);if(!r&&e.outlineText){let t=z.subItems.find(t=>t.label.toLowerCase()===e.outlineText.toLowerCase());if(t)return tc(t.id),!0}if(!r)return!1;to(r);let i=K(r.closest(`.st-set-row, .range-block, .inline-drawer-toggle, .title_restorable, .standoutHeader`)||r),a=z.subItems.find(e=>e.el&&(e.el===i||e.el.contains(i)))||z.subItems.find(t=>e.outlineText&&t.label.toLowerCase()===e.outlineText.toLowerCase())||z.subItems[0];V()===`paged`&&a&&H(a.id),a&&ds(a.id,{scrollSidebar:!0,scrollMobTabs:!0}),W(),z.scrollSpyLockUntil=Date.now()+650;let o=t.getBoundingClientRect(),s=so(i),c=Math.max(0,t.scrollTop+(s.top-o.top)-24);return t.scrollTo({top:c,behavior:`smooth`}),i.classList.remove(`st-ws-anchor-flash`),i.offsetWidth,i.classList.add(`st-ws-anchor-flash`),window.setTimeout(()=>i?.classList?.remove(`st-ws-anchor-flash`),1100),!0}function sd(){if(document.body.classList.contains(`st-shelf-open`))return``;let e=c();if(!e)return``;let t=Number(e.characterId),n=Number.isInteger(t)&&t>=0?e.characters?.[t]:null,r=String(n?.data?.extensions?.world??``).trim();if(r)return r;let i=String(e.chatMetadata?.world_info??``).trim();if(i)return i;let a=n?.avatar?String(n.avatar).replace(/\.[^.]+$/,``):``,o=e.worldInfo?.charLore;if(a&&Array.isArray(o)){let e=o.find(e=>e?.name===a),t=Array.isArray(e?.extraBooks)?String(e.extraBooks[0]??``).trim():``;if(t)return t}return``}function cd(e,t={}){if(!z.mounted||e!==`st-ws-favorites`&&e!==`worldinfo`&&e!==`st-ui-settings`&&!j.has(e))return;if(z.activeModule===e&&!t.forceOpen&&!t.bookName&&!t.target&&!t.favKey&&!t.focusKey){$();return}if(Z(),z.organizing=!1,z.hiddenSecOpen=!1,z.favPickerOpen=!1,e===`WI-SP-button`){if(lo(),document.body.classList.add(`st-ws-open`),de(),ia(),z.root.classList.add(`is-open`),z.root.setAttribute(`aria-hidden`,`false`),ld(t),t.focusKey){let e=z.subItems.find(e=>e.key===t.focusKey);e&&tc(e.id)}else t.target&&window.setTimeout(()=>od(t.target),40);return}lo(),z.activeModule=e;let n=B(e);if(z.els.modTitle.textContent=n.title,z.els.subTitle.textContent=n.title,z.els.subSearch.value=``,z.subQuery=``,U(!1),document.body.classList.add(`st-ws-open`),de(),ia(),z.root.classList.add(`is-open`),z.root.setAttribute(`aria-hidden`,`false`),e===`st-ws-favorites`)du(t),X(tl(h,t));else if(e===`worldinfo`){z.els.subCol.hidden=!0,z.els.subToggle&&(z.els.subToggle.hidden=!0),z.els.mobTabsWrap&&(z.els.mobTabsWrap.hidden=!0),z.els.layoutToggle&&(z.els.layoutToggle.hidden=!0),z.els.head.classList.remove(`has-mob-tabs`),X(!1),z.els.head.hidden=!0,z.els.stage.classList.add(`is-worldinfo`);let e=t.bookName||sd();z.onMountWorldInfo?.(z.els.stage,{bookName:e,onOpenLegacy:()=>ld(),onClose:()=>$()})}else if(e===`st-ui-settings`){X(!1),z.els.head.hidden=!1,z.els.stage.classList.add(`is-custom`);let e=()=>{let e=z.activeSubId;z.subItems=g(`st-ui-settings`,ls(z.els.stage)),ac(),z.activeSubId=z.subItems.some(t=>t.id===e)?e:z.subItems.find(e=>!e.hidden&&!e.groupHidden)?.id??z.subItems[0]?.id??null,Q(),H(z.activeSubId)};ei(z.els.stage,{onSkinChange:()=>z.onSkinChange?.(),onRerender:e,onClearLocalCache:di}),e(),z.els.stage.scrollTop=0,X(tl(`st-ui-settings`,t))}else X(!1),z.els.head.hidden=!1,ud(e,n.mode),X(tl(e,t));if(dc(),W(),t.focusKey&&e!==`worldinfo`&&e!==`st-ws-favorites`){let e=z.subItems.find(e=>e.key===t.focusKey);e&&window.setTimeout(()=>tc(e.id),20)}else t.target&&e!==`worldinfo`&&e!==`st-ws-favorites`&&window.setTimeout(()=>od(t.target),30);z.onStateChange?.(z.activeModule)}function ld(t={}){lo(),z.activeModule=`WI-SP-button`,z.els.head.hidden=!1,z.els.modTitle.textContent=`世界书 · 全局设置`,z.els.subTitle.textContent=`世界书 · 全局设置`,ud(`WI-SP-button`,`generic`),X(tl(`WI-SP-button`,t)),e(),dc(),z.onStateChange?.(`worldinfo`)}function ud(e,t){let n=document.getElementById(e),r=n?.querySelector(`:scope > .drawer-content`),i=n?.querySelector(`:scope > .drawer-toggle .drawer-icon`);if(!r)return;let a=r.classList.contains(`pinnedOpen`);z.hosted={drawerId:e,node:r,origParent:r.parentElement,origNextSibling:r.nextSibling,iconEl:i,wasPinned:a,mode:t},z.els.stage.appendChild(r),r.classList.add(`pinnedOpen`,`st-ws-hosted`),oa(r,!0),aa(r,!0),i&&(i.classList.remove(`closedIcon`),i.classList.add(`openIcon`));let o=[];t===`extensions`?(r.classList.add(`st-ws-mode-ext`),Y(r,z.activeModule),o=os(r),lc(r)):t===`user-settings`?(r.classList.add(`st-ws-mode-user-settings`),Y(r,z.activeModule),o=rs(r)):t===`formatting`?(r.querySelector(`:scope > #tt-assistant`)?ec(r,!0):(r.classList.add(`st-ws-mode-formatting`),Y(r,z.activeModule)),o=is(r)):t===`ai-config`?(r.classList.add(`st-ws-mode-ai-config`),Y(r,z.activeModule),o=as(r)):t===`generic`?(r.classList.add(`st-ws-mode-flat`),Y(r,z.activeModule),o=cs(r,B(z.activeModule).title)):(r.classList.add(`st-ws-mode-flat`),o=[]),z.subItems=g(z.activeModule,o),ac(),z.activeSubId=z.subItems.find(e=>!e.hidden&&!e.groupHidden)?.id??z.subItems[0]?.id??null,Q(),H(z.activeSubId),W(),z.els.stage.scrollTop=0,ci.delete(z.activeModule),r.id===`right-nav-panel`&&r.querySelector(`#rm_print_characters_block`)?.dispatchEvent(new Event(`scroll`))}function $(){z.mounted&&z.activeModule&&(Z(),z.organizing=!1,X(!1),un(),U(!1),lo(),z.activeModule=null,document.body.classList.remove(`st-ws-open`),de(),z.root.classList.remove(`is-open`),z.root.setAttribute(`aria-hidden`,`true`),z.onStateChange?.(null))}function dd(){return z.activeModule}function ef(){return!!z.activeModule}function tf(){return!z.mounted||!z.activeModule?!1:z.ctxMenuEl?(Z(),!0):dn()?!0:z.els?.mobMoreMenu&&!z.els.mobMoreMenu.hidden?(U(!1),!0):z.root?.classList.contains(`is-sub-drawer-open`)?z.organizing?(nl(!1),!0):(X(!1),!0):(z.activeModule===`worldinfo`&&i()||$(),!0)}function nf(e,t){let n=e=>{let t=Math.max(176,Math.min(380,Math.round(e)));return z.root&&z.root.style.setProperty(`--st-ws-sub-w`,`${t}px`),t};n(D().wsSubWidth),e.addEventListener(`pointerdown`,r=>{r.preventDefault(),e.classList.add(`is-dragging`),e.setPointerCapture?.(r.pointerId);let i=t.getBoundingClientRect().left,a=D().wsSubWidth,o=e=>{a=n(e.clientX-i)},s=()=>{e.classList.remove(`is-dragging`),window.removeEventListener(`pointermove`,o),window.removeEventListener(`pointerup`,s),k(`wsSubWidth`,a)};window.addEventListener(`pointermove`,o),window.addEventListener(`pointerup`,s)})}function rf({onStateChange:e,onMountWorldInfo:t,onUnmountWorldInfo:n,onSkinChange:r,getQuickTools:i,triggerQuickTool:o}={}){if(z.mounted||document.getElementById(ti))return;z.mounted=!0,!d()||L||oi||(oi=T(()=>import(`/scripts/drawers.js`).then(e=>{L=e}),[]).catch(()=>{})),ia(),window.addEventListener(`tt-window-changed`,ia),window.addEventListener(`resize`,ia,{passive:!0}),z.onStateChange=e??null,z.onMountWorldInfo=t??null,z.onUnmountWorldInfo=n??null,z.onSkinChange=r??null,z.getQuickTools=i??null,z.triggerQuickTool=o??null;let c=document.createElement(`div`);c.id=ti,c.className=`st-shell-root`,c.setAttribute(`aria-hidden`,`true`),c.innerHTML=`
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
        </div>`,document.body.appendChild(c),z.root=c,z.els={modalRail:c.querySelector(`.st-ws-mrail`),subCol:c.querySelector(`.st-ws-sub`),subVeil:c.querySelector(`.st-ws-sub-veil`),subToggle:c.querySelector(`.st-ws-sub-toggle`),modTitle:c.querySelector(`.st-ws-mod-title`),favAddBtn:c.querySelector(`.st-ws-fav-add-btn`),orgBtn:c.querySelector(`.st-ws-org-btn:not(.st-ws-fav-add-btn)`),orgBar:c.querySelector(`.st-ws-org-bar`),orgHint:c.querySelector(`.st-ws-org-hint`),orgReset:c.querySelector(`.st-ws-org-reset`),subSearch:c.querySelector(`.st-ws-sub-search`),subList:c.querySelector(`.st-ws-sub-list`),head:c.querySelector(`.st-ws-head`),subTitle:c.querySelector(`.st-ws-sub-title`),mobTabsWrap:c.querySelector(`.st-ws-mob-tabs-wrap`),mobTabs:c.querySelector(`.st-ws-mob-tabs`),layoutToggle:c.querySelector(`.st-ws-layout-btn`),expandToggle:c.querySelector(`.st-ws-expand-btn`),mobMoreWrap:c.querySelector(`.st-ws-mob-more-wrap`),mobMoreBtn:c.querySelector(`.st-ws-mob-more-btn`),mobMoreMenu:c.querySelector(`.st-ws-mob-more-menu`),mobMoreLayout:c.querySelector(`.st-ws-mob-layout-item`),mobMoreExpand:c.querySelector(`.st-ws-mob-expand-item`),closeBtn:c.querySelector(`.st-ws-close-btn`),stage:c.querySelector(`.st-ws-stage`)},nf(c.querySelector(`.st-ws-sub-resizer`),z.els.subCol),c.querySelector(`.st-ws-backdrop`).addEventListener(`click`,()=>$()),z.els.closeBtn?.addEventListener(`click`,()=>$()),z.els.expandToggle?.addEventListener(`click`,()=>ao()),z.els.mobMoreBtn?.addEventListener(`click`,e=>{e.stopPropagation(),U(!!z.els.mobMoreMenu?.hidden)}),z.els.mobMoreLayout?.addEventListener(`click`,()=>{let e=V()===`paged`?`scroll`:`paged`;U(!1),k(`wsLayoutMode`,e)}),z.els.mobMoreExpand?.addEventListener(`click`,()=>{U(!1),ao()}),z.outsidePointerHandler=e=>{!z.ctxMenuEl||w(e.target)&&z.ctxMenuEl.contains(e.target)||Z(),z.els?.mobMoreMenu&&!z.els.mobMoreMenu.hidden&&(w(e.target)&&z.els.mobMoreWrap?.contains(e.target)||U(!1))},document.addEventListener(`pointerdown`,z.outsidePointerHandler,{passive:!0}),z.els.subToggle.addEventListener(`click`,()=>{X(!z.root.classList.contains(`is-sub-drawer-open`))}),z.els.favAddBtn?.addEventListener(`click`,()=>{z.activeModule===`st-ws-favorites`&&(z.favPickerOpen&&l()>0?(lu(z.activeFavKey||a()[0]?.key),al()):(z.favPickerQuery=``,ru(),el()&&X(!1)))}),z.els.orgBtn?.addEventListener(`click`,()=>{nl(!z.organizing)}),z.els.orgReset?.addEventListener(`click`,()=>{if(z.activeModule&&z.activeModule!==`st-ws-favorites`){for(let e of z.subItems)e.hidden&&oc(e);s(z.activeModule),z.hiddenSecOpen=!1,sc({preserveScroll:!1})}}),c.querySelector(`[data-act="close-sub"]`)?.addEventListener(`click`,()=>X(!1)),z.els.subVeil.addEventListener(`click`,()=>X(!1)),z.unbindSwipe?.(),z.unbindSwipe=rt(c.querySelector(`.st-ws-shell`),{maxWidth:768,extraExcludeSelector:`.st-ws-sub.is-organizing .st-ws-sub-list`,isOpen:()=>!!z.root?.classList.contains(`is-sub-drawer-open`),canOpen:()=>ef()&&!(!z.els?.subCol||z.els.subCol.hidden)&&!document.querySelector(`#st-settings-confirm-modal.is-open`),canClose:()=>ef(),onOpen:()=>X(!0),onClose:()=>X(!1)}),z.els.modalRail.addEventListener(`click`,e=>{let t=e.target.closest(`[data-ws-mod]`);t&&cd(t.dataset.wsMod,{forceOpen:!0})}),z.els.subList.addEventListener(`click`,e=>{if(Date.now()<z.suppressSubClickUntil)return;Z();let t=e.target.closest(`[data-act]`);if(t){let e=t.dataset.act;if(e===`toggle-fav`){ol(t.dataset.subId);return}if(e===`toggle-hide`){sl(t.dataset.subId);return}if(e===`remove-fav`){uu(t.dataset.favKey);return}if(e===`toggle-hidden-sec`){z.hiddenSecOpen=!z.hiddenSecOpen,Q();return}}let n=e.target.closest(`.st-ws-sub-item[data-fav-key]`);if(n){lu(n.dataset.favKey),X(!1);return}let r=e.target.closest(`.st-ws-sub-item[data-sub-id]`);r&&(tc(r.dataset.subId),X(!1))}),z.els.subList.addEventListener(`contextmenu`,e=>{let t=e.target.closest(`.st-ws-sub-row`);t&&!t.classList.contains(`is-pinned`)&&(e.preventDefault(),dl(t,e.clientX,e.clientY))}),z.els.subList.addEventListener(`scroll`,Z,{passive:!0}),eu(z.els.subList),z.els.mobTabs?.addEventListener(`click`,e=>{let t=e.target.closest(`[data-fav-key]`);if(t){lu(t.dataset.favKey);return}let n=e.target.closest(`[data-sub-id]`);n&&tc(n.dataset.subId)}),z.els.layoutToggle?.addEventListener(`click`,()=>{let e=V()===`paged`?`scroll`:`paged`;k(`wsLayoutMode`,e)}),z.els.subSearch.addEventListener(`input`,()=>{z.subQuery=z.els.subSearch.value,Q()}),z.els.stage.addEventListener(`scroll`,rc,{passive:!0}),z.els.stage.addEventListener(`click`,e=>{let t=e.target.closest(`[data-fp-tab]`);if(t){z.favPickerTab=t.dataset.fpTab,z.favPickerQuery=``,ru();return}let n=e.target.closest(`[data-fp-toggle]`);if(n){try{let e=JSON.parse(n.dataset.fpToggle||`{}`),t=N(e);n.classList.toggle(`is-faved`,t);let r=n.querySelector(`.st-ws-fp-star i`);r&&(r.className=`${t?`fa-solid`:`fa-regular`} fa-star`),dc(),al()}catch{}return}let r=e.target.closest(`[data-act="fav-run-tool"]`);if(r){z.triggerQuickTool?.(r.dataset.toolSrc||``,r.dataset.toolKey||``,r.dataset.toolLabel||``)||globalThis.toastr?.info?.(`当前未找到该快捷工具，请确认对应扩展已启用`);return}let i=e.target.closest(`[data-fav-jump]`);if(i){cd(i.dataset.favJump,{forceOpen:!0});return}let a=e.target.closest(`[data-act="fav-goto-mod"]`);if(a){cd(a.dataset.modId,{forceOpen:!0,focusKey:a.dataset.itemKey||``});return}let o=e.target.closest(`[data-act="remove-fav"]`);if(o){uu(o.dataset.favKey);return}let s=e.target.closest(`.st-ws-sec-collapsed`);if(s){s.classList.remove(`st-ws-sec-collapsed`);return}z.activeModule===`rightNavHolder`&&e.target.closest(`.character_select, .group_select, #rm_button_back_from_create`)&&uc();let c=e.target.closest(`.inline-drawer-toggle`);if(!c||!z.hosted?.node)return;let l=c.closest(`.inline-drawer`);if(!p(l))return;let u=l.dataset.btuDrawerKey;window.setTimeout(()=>{if(!l.isConnected||(W(),!u))return;let e=na(l),t=li();e?Object.hasOwn(t,u)&&(delete t[u],ui()):(t[u]=!0,ui())},45)}),z.els.stage.addEventListener(`toggle`,e=>{P(e.target,`DETAILS`)&&W()},!0),z.els.stage.addEventListener(`change`,e=>{z.hosted&&P(e.target,`SELECT`)&&uc()});let u=V(),f=D().showWorkspaceFavorites!==!1;z.unsubPrefs=et(e=>{z.root&&Number.isFinite(e.wsSubWidth)&&z.root.style.setProperty(`--st-ws-sub-w`,`${e.wsSubWidth}px`);let t=e.showWorkspaceFavorites!==!1;t!==f&&(f=t,ef()&&(dc(),!t&&z.activeModule===`st-ws-favorites`&&cd(`st-ui-settings`,{forceOpen:!0})));let n=e.wsLayoutMode===`paged`?`paged`:`scroll`;if(n!==u&&(u=n,ef()&&z.activeModule!==`worldinfo`)){if(ro(),H(z.activeSubId),n===`scroll`&&z.activeSubId){let e=z.subItems.find(e=>e.id===z.activeSubId);if(p(e?.el)&&e.el!==z.hosted?.node){let t=z.els.stage;t.scrollTop=Math.max(0,t.scrollTop+(e.el.getBoundingClientRect().top-t.getBoundingClientRect().top)-14)}}else n===`paged`&&(z.els.stage.scrollTop=0)}}),z.escHandler=e=>{if(e.key===`Escape`&&ef()){if(z.ctxMenuEl){Z();return}if(dn()||document.querySelector(`dialog[open], .popup[open]`))return;if(z.els?.mobMoreMenu&&!z.els.mobMoreMenu.hidden){U(!1);return}if(z.organizing){nl(!1);return}$()}},document.addEventListener(`keydown`,z.escHandler)}function af(){Z(),window.removeEventListener(`tt-window-changed`,ia),window.removeEventListener(`resize`,ia),z.outsidePointerHandler&&(document.removeEventListener(`pointerdown`,z.outsidePointerHandler),z.outsidePointerHandler=null),z.escHandler&&(document.removeEventListener(`keydown`,z.escHandler),z.escHandler=null),z.unsubPrefs?.(),z.unsubPrefs=null,z.unbindSwipe?.(),z.unbindSwipe=null,un(),F?.remove(),F=null,document.body.classList.remove(`st-mob-fullscreen`),$(),z.root?.remove(),z.root=null,z.els=null,z.mounted=!1}export{j as BUILTIN_DRAWER_IDS,h as FAVORITES_MODULE_ID,$ as closeWorkspace,od as focusWorkspaceTarget,dd as getActiveWorkspaceModule,l as getFavoritesCount,tf as handleWorkspaceBack,ef as isWorkspaceOpen,rf as mountWorkspace,ut as onFavoritesChange,cd as openWorkspace,id as searchWorkspaceEntries,af as unmountWorkspace};