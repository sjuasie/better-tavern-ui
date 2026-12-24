import{An as e,At as t,B as n,Bt as r,Dn as i,En as a,F as o,Ft as s,Gt as c,Ht as l,In as u,It as d,Jt as f,Kt as p,L as m,Ln as h,Lt as g,Mn as ee,N as _,Nn as v,O as y,On as b,Pn as x,Qt as S,Rn as te,Rt as C,Sn as ne,Tn as w,Ut as T,Vt as E,Wt as D,Xt as O,Yt as re,Zt as ie,_t as k,ct as A,fr as j,gr as ae,hr as M,i as N,j as oe,jn as se,jt as P,k as F,kn as ce,lr as le,mr as I,qt as ue,sr as L,t as de,vn as et,wn as tt,xn as R,yn as nt,yr as rt,z as it,zn as at,zt as ot}from"./shared-core.BFPA0zH_.js";var st=[`better-tavern-ui:`,`st-modern-ui:`],ct=`st-settings-confirm-modal`;function lt(e){let t=String(e??``);return st.some(e=>t.startsWith(e))}function ut(e){let t=Math.max(0,Number(e)||0);if(t<1024)return`${Math.round(t)} B`;if(t<1048576){let e=t/1024;return`${e>=100?e.toFixed(0):e>=10?e.toFixed(1):e.toFixed(2)} KB`}let n=t/1048576;return`${n>=10?n.toFixed(1):n.toFixed(2)} MB`}function dt(e=globalThis.localStorage){if(!e)return{bytes:0,count:0,keys:[]};try{let t=[],n=0;for(let r=0;r<e.length;r+=1){let i=e.key(r);if(!i||!lt(i))continue;let a=e.getItem(i)??``;n+=(i.length+a.length)*2,t.push(i)}return{bytes:n,count:t.length,keys:t}}catch{return{bytes:0,count:0,keys:[]}}}function en({storage:e=globalThis.localStorage,clearMemory:t=!0,onAfterClear:n}={}){let r=dt(e);if(e)for(let t of r.keys)try{e.removeItem(t)}catch{}if(t){try{S()}catch{}try{globalThis.dispatchEvent?.(new CustomEvent(`btu:local-cache-cleared`))}catch{}}try{n?.()}catch{}let i=dt(e);return{clearedBytes:r.bytes,clearedCount:r.count,remainingBytes:i.bytes,remainingCount:i.count}}var z=null,tn=!1,nn=null;function rn(){return z&&document.body?.contains(z)||(z=document.createElement(`div`),z.id=ct,z.className=`st-shell-root`,z.setAttribute(`aria-hidden`,`true`),z.addEventListener(`click`,e=>{if(e.target===z){on();return}let t=typeof e.target?.closest==`function`?e.target.closest(`[data-sc-act]`):null;if(!t)return;let n=t.dataset.scAct;if(n===`cancel`)on();else if(n===`confirm`){let e=nn;on(),e?.()}}),document.body.appendChild(z)),z}function an({title:e,lead:t,items:n=[],safeNote:r=``,confirmLabel:i=`确认`,onConfirm:a}={}){let o=rn();nn=typeof a==`function`?a:null,tn=!0;let s=n.length?`<ul class="st-sc-list">${n.map(e=>`<li>${L(e)}</li>`).join(``)}</ul>`:``,c=r?`<p class="st-sc-safe"><i class="fa-solid fa-shield-halved" aria-hidden="true"></i><span>${L(r)}</span></p>`:``;o.innerHTML=`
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
        </div>`,o.classList.add(`is-open`),o.setAttribute(`aria-hidden`,`false`),o.querySelector(`[data-sc-act="cancel"]`)?.focus?.({preventScroll:!0})}function on(){nn=null,tn=!1,z&&(z.classList.remove(`is-open`),z.setAttribute(`aria-hidden`,`true`))}function sn(){return tn?(on(),!0):!1}function cn(e,t){if(typeof e?.getPreview==`function`){let n=e.getPreview(t);if(n&&typeof n==`object`)return n}return e?.preview||{bg:`#232630`,card:`#2e3240`,accent:`#4e94ff`,style:`flat`}}function ln(e,t,n){return e.map(e=>{let r=cn(e,_(e,n?.[e.id])),i=e.id===t,a=r.style||`flat`;return`
                <button type="button" class="st-skin-card${i?` is-active`:``}" data-skin="${L(e.id)}" aria-pressed="${i?`true`:`false`}">
                    <span class="st-skin-preview is-${L(a)}" style="--pv-bg:${L(r.bg||`#232630`)};--pv-card:${L(r.card||`#ffffff`)};--pv-accent:${L(r.accent||`#4e94ff`)}" aria-hidden="true">
                        <span class="st-skin-pv-bar"></span>
                        <span class="st-skin-pv-body">
                            <span class="st-skin-pv-tile"></span>
                            <span class="st-skin-pv-tile"></span>
                        </span>
                    </span>
                    <span class="st-skin-card-meta">
                        <span class="st-skin-card-name">${L(e.label)}</span>
                        <i class="fa-solid fa-check st-skin-card-chk" aria-hidden="true"></i>
                    </span>
                </button>`}).join(``)}function un(e,t){let n=t[e.key];if(e.type===`swatches`){let t=Array.isArray(e.items)?e.items:[];return`
            <div class="st-set-row st-skin-ctrl-stack">
                <div class="st-set-row-info">
                    <span class="st-set-row-t">${L(e.label)}</span>
                    ${e.desc?`<span class="st-set-row-s">${L(e.desc)}</span>`:``}
                </div>
                <div class="st-skin-swatches" data-skin-ctrl-swatches="${L(e.key)}">
                    ${t.map(t=>{let r=n===t.id,i=t.swatch||t.color||`#78b4ff`,a=t.accent||t.color||i;return`
                                <button type="button" class="st-skin-swatch${r?` is-active`:``}"
                                    data-skin-swatch-key="${L(e.key)}"
                                    data-skin-swatch-id="${L(t.id)}"
                                    aria-pressed="${r?`true`:`false`}"
                                    title="${L(t.title||t.label)}">
                                    <span class="st-skin-swatch-dot" style="--sw-bg:${L(i)};--sw-ring:${L(a)}" aria-hidden="true"></span>
                                    <span class="st-skin-swatch-name">${L(t.label)}</span>
                                </button>`}).join(``)}
                </div>
            </div>`}if(e.type===`color`){let t=String(n||`#78b4ff`);return`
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
                    ${t.map(t=>`<button type="button" data-skin-seg-key="${L(e.key)}" data-skin-seg-val="${L(t.value)}"${n===t.value?` class="is-active"`:``}>${L(t.label)}</button>`).join(``)}
                </div>
            </div>`}if(e.type===`range`){let t=Number(n??e.min??0),r=e.unit||``;return`
            <div class="st-set-row">
                <div class="st-set-row-info">
                    <span class="st-set-row-t">${L(e.label)}</span>
                    ${e.desc?`<span class="st-set-row-s">${L(e.desc)}</span>`:``}
                </div>
                <div class="st-set-range-wrap">
                    <input type="range" class="st-skin-range-input" data-skin-range-key="${L(e.key)}" data-skin-range-unit="${L(r)}" min="${e.min??0}" max="${e.max??100}" step="${e.step??1}" value="${t}">
                    <span class="st-set-range-val" data-skin-range-val="${L(e.key)}">${t}${L(r)}</span>
                </div>
            </div>`}return e.type===`toggle`?`
            <label class="st-set-row st-set-check-row">
                <div class="st-set-row-info">
                    <span class="st-set-row-t">${L(e.label)}</span>
                    ${e.desc?`<span class="st-set-row-s">${L(e.desc)}</span>`:``}
                </div>
                <input type="checkbox" class="st-skin-toggle-input" data-skin-toggle-key="${L(e.key)}"${n?` checked`:``}>
            </label>`:``}function dn(e,t){if(!e||!t||typeof t!=`object`)return!1;let n=e.defaultOptions||{};for(let[e,r]of Object.entries(t))if(Object.hasOwn(n,e)&&r!==n[e])return!0;return!1}var er=[`mobReadLayoutMode`,`mobReadSinglePos`,`mobReadAutoHide`,`mobReadScrollUpReveal`,`mobReadIdleHideSec`,`readBlankTapMode`,`readExitTwoStep`,`mobReadTabSide`,`mobReadTabOffset`,`mobReadNavDir`,`mobReadNavV`,`mobReadNavH`,`mobReadSetDir`,`mobReadSetV`,`mobReadSetH`,`mobReadDoubleTap`],tr=[`pcReadLayoutMode`,`pcReadSinglePos`,`pcReadAutoHide`,`pcReadScrollUpReveal`,`pcReadIdleHideSec`,`readBlankTapMode`,`readExitTwoStep`,`pcReadNavDir`,`pcReadNavV`,`pcReadNavH`,`pcReadSetDir`,`pcReadSetV`,`pcReadSetH`];function nr(e,t){let n=e===`pc`?t.pcReadAutoHide!==!1:t.mobReadAutoHide!==!1,r=e===`pc`?t.pcReadScrollUpReveal!==!1:t.mobReadScrollUpReveal!==!1,i=e===`pc`?t.pcReadIdleHideSec:t.mobReadIdleHideSec,a=Number.isFinite(Number(i))?Math.round(Number(i)):5,o=t.readBlankTapMode||`single`;return`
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
        </div>`}function rr(e){let t=h(e.readSetOrder),n=e.readSetFoldEnabled!==!1,r=new Set(u(e.readSetFolded)),i=e.showWorkspaceFavorites!==!1;return t.map((e,a)=>{let o=v.get(e);if(!o)return``;let s=r.has(e),c=e===`favorites`&&!i;return`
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
                        ${n?`<button type="button" class="st-rl-fold-btn${s?` is-folded`:``}" data-order-fold="${L(e)}" title="${s?`点击放到主栏显示`:`点击收纳到更多弹层`}">
                                       ${s?`收进更多`:`主栏显示`}
                                   </button>`:``}
                    </div>
                </div>`}).join(``)}var ir={left:`左侧`,right:`右侧`,top:`顶部`,bottom:`底部`};function B(e,t){return`${(e/t*100).toFixed(2)}%`}function ar(e,t,n){let r=n.dir===`horizontal`?[[`top`,`顶部`],[`bottom`,`底部`]]:[[`top`,`偏上`],[`middle`,`居中`],[`bottom`,`靠下`]],i=n.dir===`horizontal`?[[`left`,`靠左`],[`center`,`居中`],[`right`,`靠右`]]:[[`left`,`左侧`],[`right`,`右侧`]];return`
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
        </div>`}function or(e){let t=e.mobReadTabSide||`right`,n=Math.min(100,Math.max(0,Math.round(Number(e.mobReadTabOffset??50)))),r=t===`top`||t===`bottom`?[[6,`靠左`],[50,`居中`],[94,`靠右`]]:[[4,`靠上`],[50,`居中`],[92,`靠下`]];return`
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
        </div>`}function sr(t,n){if(!t)return;let r=n?`mob`:`pc`,i=`expanded`,a=document.querySelectorAll(`#top-settings-holder > .drawer`).length,o=Math.max(8,a>0?a+1:10),s=B(se.sheldLeft,se.width),c=B(se.sheldRight-se.sheldLeft,se.width);t.innerHTML=`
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
                    ${n?``:`<span class="st-set-badge-now">当前</span>`}
                </button>
                <button type="button" role="tab" data-rl-tab="mob">
                    <i class="fa-solid fa-mobile-screen-button" aria-hidden="true"></i>
                    <span>手机 / 窄屏端</span>
                    ${n?`<span class="st-set-badge-now">当前</span>`:``}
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
        </div>`;let l=t.querySelector(`.st-rl-dev-hint`),d=t.querySelector(`.st-rl-pane-pc`),f=t.querySelector(`.st-rl-pane-mob`),p=t.querySelector(`.st-rl-pc-single-wrap`),m=t.querySelector(`.st-pc-editor`),g=t.querySelector(`.st-rl-mob-single-wrap`),_=t.querySelector(`.st-rl-mob-dual-wrap`),v=t.querySelector(`.st-set-rl-sel-toolbar`),y=t.querySelector(`.st-set-rl-fold-enabled`),S=t.querySelector(`.st-rl-order-list`),C=t.querySelector(`.st-pc-nav-body`),ne=t.querySelector(`.st-pc-set-body`),w=t.querySelector(`.st-pc-nav`),T=t.querySelector(`.st-pc-set`),E=t.querySelector(`.st-pc-sim-status`),D=t.querySelector(`.st-set-mob-dbltap`),O=t.querySelector(`.st-phone-ear-body`),re=t.querySelector(`.st-phone-nav-body`),ie=t.querySelector(`.st-phone-set-body`),k=t.querySelector(`.st-phone-ear`),A=t.querySelector(`.st-mob-nav`),j=t.querySelector(`.st-mob-set`),ae=t.querySelector(`.st-mob-sim-status`),M=t.querySelector(`.st-phone-sim-tip`),N=t.querySelector(`.st-phone-screen`),oe=Array.from({length:o},(e,t)=>`<span class="st-phone-set-dot${t===o-1?` is-gear`:``}"></span>`).join(``);T&&(T.innerHTML=oe),j&&(j.innerHTML=oe);let P=()=>{let e=R();for(let e of t.querySelectorAll(`[data-rl-tab]`)){let t=e.dataset.rlTab===r;e.classList.toggle(`is-active`,t),e.setAttribute(`aria-selected`,t?`true`:`false`)}if(d&&(d.hidden=r!==`pc`),f&&(f.hidden=r!==`mob`),l){let t=e.pcReadLayoutMode===`single`?`single`:`dual`,n=e.mobReadLayoutMode===`dual`?`dual`:`single`;l.textContent=r===`pc`?t===`single`?`顶部显示头像详情与设置项，输入框上方提供消息顶/底小按钮，单击空白即可显隐`:`宽屏时双栏常驻显示，窗口较窄时自动收起`:n===`single`?`顶部显示头像详情与设置项，输入框上方提供消息顶/底小按钮，单击空白或上下滑动显隐`:`手机或窄屏默认收起为贴边按钮，点击即可展开`}let n=e.pcReadLayoutMode===`single`,a=e.mobReadLayoutMode!==`dual`,s=e.readChromeThemeSource===`tavern`?`tavern`:`plugin`;for(let e of t.querySelectorAll(`[data-rl-theme-src]`))e.classList.toggle(`is-active`,e.dataset.rlThemeSrc===s);for(let e of t.querySelectorAll(`[data-rl-mode-dev]`)){let t=e.dataset.rlModeDev===`pc`?n?`single`:`dual`:a?`single`:`dual`;e.classList.toggle(`is-active`,e.dataset.rlMode===t)}p&&(p.hidden=!n),m&&(m.hidden=n),g&&(g.hidden=!a),_&&(_.hidden=a);let c=te(e,se,{navCount:5,setCount:o}),{width:u,height:h}=c.viewport;w&&(w.dataset.dir=c.nav.dir,w.style.left=B(c.nav.x,u),w.style.top=B(c.nav.y,h),w.style.width=B(c.nav.w,u),w.style.height=B(c.nav.h,h)),T&&(T.dataset.dir=c.set.dir,T.style.left=B(c.set.x,u),T.style.top=B(c.set.y,h),T.style.width=B(c.set.w,u),T.style.height=B(c.set.h,h)),E&&(E.classList.toggle(`is-adjusted`,c.adjusted),E.innerHTML=c.adjusted?`<i class="fa-solid fa-wand-magic-sparkles" aria-hidden="true"></i> ${L(c.conflictNote)}`:`<i class="fa-solid fa-check" aria-hidden="true"></i> 布局正常，无重叠`);let v=at(e,ee,{navCount:6,setCount:o}),{width:y,height:b}=v.viewport,x=i===`collapsed`;for(let e of t.querySelectorAll(`[data-sim-mode]`))e.classList.toggle(`is-active`,e.dataset.simMode===i);if(N?.classList.toggle(`is-sim-collapsed`,x),k&&(k.hidden=!x,k.dataset.edgeSide=v.ear.side,k.style.left=B(v.ear.x,y),k.style.top=B(v.ear.y,b),k.style.width=B(v.ear.w,y),k.style.height=B(v.ear.h,b)),A&&(A.hidden=x,A.dataset.dir=v.nav.dir,A.style.left=B(v.nav.x,y),A.style.top=B(v.nav.y,b),A.style.width=B(v.nav.w,y),A.style.height=B(v.nav.h,b)),j&&(j.hidden=x,j.dataset.dir=v.set.dir,j.style.left=B(v.set.x,y),j.style.top=B(v.set.y,b),j.style.width=B(v.set.w,y),j.style.height=B(v.set.h,b)),ae){if(x){ae.classList.remove(`is-adjusted`);let e=ir[v.ear.side]||`右侧`;ae.innerHTML=`<i class="fa-solid fa-eye-slash" aria-hidden="true"></i> 收起态：贴边按钮位于${e}（${v.ear.offset}%）`}else ae.classList.toggle(`is-adjusted`,v.adjusted),ae.innerHTML=v.adjusted?`<i class="fa-solid fa-wand-magic-sparkles" aria-hidden="true"></i> ${L(v.conflictNote)}`:`<i class="fa-solid fa-check" aria-hidden="true"></i> 布局正常，无重叠`}M&&(M.textContent=x?e.mobReadDoubleTap?`点击贴边按钮或双击屏幕可预览展开`:`点击贴边按钮可预览展开`:`点击空白处或收起按钮可预览收起`)},F=()=>{let e=R();v&&(v.checked=e.readSelectionToolbar!==!1),p&&(p.innerHTML=nr(`pc`,e)),g&&(g.innerHTML=nr(`mob`,e)),y&&(y.checked=e.readSetFoldEnabled!==!1),S&&(S.innerHTML=rr(e)),C&&(C.innerHTML=ar(`pc`,`nav`,x(e.pcReadNavDir,e.pcReadNavV,e.pcReadNavH,`right`))),ne&&(ne.innerHTML=ar(`pc`,`set`,x(e.pcReadSetDir,e.pcReadSetV,e.pcReadSetH,`right`))),D&&(D.checked=!!e.mobReadDoubleTap),O&&(O.innerHTML=or(e)),re&&(re.innerHTML=ar(`mob`,`nav`,x(e.mobReadNavDir,e.mobReadNavV,e.mobReadNavH,`right`))),ie&&(ie.innerHTML=ar(`mob`,`set`,x(e.mobReadSetDir,e.mobReadSetV,e.mobReadSetH,`right`))),P()};if(F(),D?.addEventListener(`change`,()=>{b(`mobReadDoubleTap`,D.checked),P()}),v?.addEventListener(`change`,()=>{b(`readSelectionToolbar`,v.checked)}),y?.addEventListener(`change`,()=>{b(`readSetFoldEnabled`,y.checked),F()}),t.addEventListener(`change`,e=>{let n=e.target instanceof HTMLInputElement?e.target:null;if(n){if(n.classList.contains(`st-set-rl-autohide`)){let e=n.dataset.rlSingleDev===`pc`?`pc`:`mob`;b(e===`pc`?`pcReadAutoHide`:`mobReadAutoHide`,n.checked)}else if(n.classList.contains(`st-set-rl-scrollup`)){let e=n.dataset.rlSingleDev===`pc`?`pc`:`mob`;b(e===`pc`?`pcReadScrollUpReveal`:`mobReadScrollUpReveal`,n.checked)}else if(n.classList.contains(`st-set-rl-twostep`)){b(`readExitTwoStep`,n.checked);for(let e of t.querySelectorAll(`.st-set-rl-twostep`))e!==n&&(e.checked=n.checked)}}}),S){let e=null,t=()=>{if(!e)return;e.item.classList.remove(`is-dragging`),S.classList.remove(`is-reordering`);let t=[...S.querySelectorAll(`.st-rl-order-item`)].map(e=>e.dataset.orderId).filter(Boolean);e=null,t.length>0&&(b(`readSetOrder`,t),F())};S.addEventListener(`pointerdown`,t=>{let n=t.target instanceof Element?t.target.closest(`.st-rl-order-drag`):null;if(!n)return;let r=n.closest(`.st-rl-order-item`);if(r instanceof HTMLElement){t.preventDefault(),e={item:r,pointerId:t.pointerId},r.classList.add(`is-dragging`),S.classList.add(`is-reordering`);try{n.setPointerCapture?.(t.pointerId)}catch{}}}),S.addEventListener(`pointermove`,t=>{if(!e||t.pointerId!==e.pointerId)return;let n=[...S.querySelectorAll(`.st-rl-order-item:not(.is-dragging)`)],r=!1;for(let i of n){let n=i.getBoundingClientRect();if(t.clientY<n.top+n.height/2){S.insertBefore(e.item,i),r=!0;break}}r||S.appendChild(e.item)}),S.addEventListener(`pointerup`,n=>{e&&n.pointerId===e.pointerId&&t()}),S.addEventListener(`pointercancel`,n=>{e&&n.pointerId===e.pointerId&&t()})}t.addEventListener(`click`,t=>{let n=t.target instanceof HTMLElement?t.target:null;if(!n)return;let a=n.closest(`[data-rl-mode-dev]`);if(a){let e=a.dataset.rlModeDev===`pc`?`pc`:`mob`,t=a.dataset.rlMode===`single`?`single`:`dual`;b(e===`pc`?`pcReadLayoutMode`:`mobReadLayoutMode`,t),F();return}let o=n.closest(`[data-rl-single-pos]`);if(o){let e=o.dataset.rlSingleDev===`pc`?`pc`:`mob`,t=o.dataset.rlSinglePos;b(e===`pc`?`pcReadSinglePos`:`mobReadSinglePos`,t),F();return}let s=n.closest(`[data-rl-blank-tap]`);if(s){b(`readBlankTapMode`,s.dataset.rlBlankTap),F();return}let c=n.closest(`[data-rl-idle-sec]`);if(c){let e=c.dataset.rlIdleDev===`pc`?`pc`:`mob`;b(e===`pc`?`pcReadIdleHideSec`:`mobReadIdleHideSec`,Number(c.dataset.rlIdleSec)),F();return}let l=n.closest(`[data-rl-theme-src]`);if(l){b(`readChromeThemeSource`,l.dataset.rlThemeSrc),F();return}if(n.closest(`.st-rl-order-reset`)){b(`readSetOrder`,[...e]),b(`readSetFolded`,[...ce]),b(`readSetFoldEnabled`,nt.readSetFoldEnabled),F();return}let d=n.closest(`[data-order-move]`);if(d){let e=d.dataset.orderId,t=d.dataset.orderMove,n=h(R().readSetOrder),r=n.indexOf(e),i=t===`up`?r-1:r+1;if(r>=0&&i>=0&&i<n.length){let[e]=n.splice(r,1);n.splice(i,0,e),b(`readSetOrder`,n),F()}return}let f=n.closest(`[data-order-fold]`);if(f){let e=f.dataset.orderFold,t=new Set(u(R().readSetFolded));t.has(e)?t.delete(e):t.add(e),b(`readSetFolded`,[...t]),F();return}let p=n.closest(`[data-rl-tab]`);if(p){r=p.dataset.rlTab===`mob`?`mob`:`pc`,P();return}let m=n.closest(`[data-sim-mode]`);if(m){i=m.dataset.simMode===`collapsed`?`collapsed`:`expanded`,P();return}if(n.closest(`.st-phone-ear`)){i=`expanded`,P();return}if(n.closest(`.st-phone-nav-chip.is-collapse`)){i=`collapsed`,P();return}if(n.closest(`.st-phone-reset-btn`)){let e=r===`pc`?tr:er;for(let t of e)b(t,nt[t]);F();return}let g=n.closest(`[data-mob-tab-side]`);if(g){b(`mobReadTabSide`,g.dataset.mobTabSide),i=`collapsed`,F();return}let ee=n.closest(`[data-mob-tab-preset]`);if(ee){let e=Number(ee.dataset.mobTabPreset);b(`mobReadTabOffset`,e),i=`collapsed`,F();return}let _=n.closest(`[data-rl-bar]`);if(_){let e=_.dataset.rlDev===`pc`?`pc`:`mob`,t=_.dataset.rlBar===`nav`,n=e===`pc`?`pcRead`:`mobRead`,r=t?`Nav`:`Set`,a=`${n}${r}Dir`,o=`${n}${r}V`,s=`${n}${r}H`,c=t?`left`:`right`;if(_.dataset.rlDir){let e=_.dataset.rlDir,t=R(),n=x(e,t[o],t[s],c);b(a,n.dir),b(o,n.v),b(s,n.hAlign)}else _.dataset.rlV?b(o,_.dataset.rlV):_.dataset.rlH&&b(s,_.dataset.rlH);e===`mob`&&(i=`expanded`),F()}}),t.addEventListener(`input`,e=>{let n=e.target instanceof HTMLInputElement&&e.target.classList.contains(`st-mob-tab-offset`)?e.target:null;if(!n)return;let r=Number(n.value);b(`mobReadTabOffset`,r);let a=t.querySelector(`.st-mob-tab-offset-val`);a&&(a.textContent=`${r}%`);for(let e of t.querySelectorAll(`[data-mob-tab-preset]`))e.classList.toggle(`is-active`,Math.abs(r-Number(e.dataset.mobTabPreset))<=2);i=`collapsed`,P()}),N?.addEventListener(`click`,e=>{e.target.closest(`.st-phone-ear, .st-phone-nav, .st-phone-set`)||i===`expanded`&&(i=`collapsed`,P())}),N?.addEventListener(`dblclick`,e=>{e.target.closest(`.st-phone-ear, .st-phone-nav, .st-phone-set`)||R().mobReadDoubleTap&&i===`collapsed`&&(i=`expanded`,P())})}function cr(e,{onSkinChange:r,onRerender:s,onClearLocalCache:c}={}){if(!e)return;let l=R(),u=window.innerWidth<=768,d=F(),f=oe(l.skin),p=_(f,l.skinOptions?.[f.id]),h=Array.isArray(f.controls)&&f.controls.length>0,g=h&&dn(f,l.skinOptions?.[f.id]),ee=!!f?.capabilities?.reader,v=l.skinScope===`shell`?`shell`:`all`,y=l.wsLayoutMode===`paged`?`paged`:`scroll`,x=l.mobHubLayout===`list`?`list`:`grid`,S=l.shelfMobToolbarMode===`button`||l.shelfMobToolbarMode===`fixed`?l.shelfMobToolbarMode:`scroll`,te=f?.description||`跟随酒馆当前主题与自定义样式`,C=f?.label||`当前主题`,T=f?.optionsTitle||`${C}选项`;e.innerHTML=`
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
                            <span class="st-set-row-s">${L(te)}</span>
                        </div>
                        <div class="st-skin-grid" role="group" aria-label="选择界面主题">
                            ${ln(d,f.id,l.skinOptions)}
                        </div>
                    </div>
                    ${ee?`<div class="st-set-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">${L(C)}生效范围</span>
                            <span class="st-set-row-s">选择仅应用于书架与设置页，或同时应用于聊天页</span>
                        </div>
                        <div class="st-seg">
                            <button type="button" data-skin-scope="shell"${v===`shell`?` class="is-active"`:``}>仅书架</button>
                            <button type="button" data-skin-scope="all"${v===`all`?` class="is-active"`:``}>全部界面</button>
                        </div>
                    </div>`:``}
                    ${h?`<div class="st-skin-opts-box">
                        <div class="st-skin-opts-head">
                            <span class="st-skin-opts-title">${L(T)}</span>
                            ${g?`<button type="button" class="st-btn st-btn-ghost st-skin-opts-reset">
                                           <i class="fa-solid fa-rotate-left" aria-hidden="true"></i> 恢复默认
                                       </button>`:``}
                        </div>
                        <div class="st-set-group-list">
                            ${f.controls.map(e=>un(e,p)).join(``)}
                        </div>
                    </div>`:``}
                    <label class="st-set-row st-set-check-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">同步当前主题的边栏样式与图标</span>
                            <span class="st-set-row-s">保留当前酒馆主题的边栏外观与自定义图标</span>
                        </div>
                        <input type="checkbox" class="st-set-sync-theme-chrome"${l.syncThemeChrome===!1?``:` checked`}>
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
                            <button type="button" data-ws-layout="scroll"${y===`scroll`?` class="is-active"`:``}>平铺滚动</button>
                            <button type="button" data-ws-layout="paged"${y===`paged`?` class="is-active"`:``}>分页浏览</button>
                        </div>
                    </div>

                    <label class="st-set-row st-set-check-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">显示设置收藏栏</span>
                            <span class="st-set-row-s">在导航栏与设置页顶部显示「收藏」入口，集中访问常用设置与快捷工具</span>
                        </div>
                        <input type="checkbox" class="st-set-ws-favorites"${l.showWorkspaceFavorites===!1?``:` checked`}>
                    </label>

                    <label class="st-set-row st-set-check-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">手机端打开收藏页默认展开目录</span>
                            <span class="st-set-row-s">在手机端进入设置收藏页时自动展开左侧目录栏</span>
                        </div>
                        <input type="checkbox" class="st-set-mob-fav-auto-sub"${l.mobWsFavAutoOpenSub===!1?``:` checked`}>
                    </label>

                    <label class="st-set-row st-set-check-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">手机端打开设置页默认展开目录</span>
                            <span class="st-set-row-s">在手机端进入其他设置页时自动展开左侧大纲目录栏</span>
                        </div>
                        <input type="checkbox" class="st-set-mob-ws-auto-sub"${l.mobWsSettingsAutoOpenSub?` checked`:``}>
                    </label>

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">手机端「酒馆」菜单样式</span>
                            <span class="st-set-row-s">选择底栏「酒馆」按钮展开后的排布方式</span>
                        </div>
                        <div class="st-seg">
                            <button type="button" data-mob-hub="grid"${x===`grid`?` class="is-active"`:``}>网格图标</button>
                            <button type="button" data-mob-hub="list"${x===`list`?` class="is-active"`:``}>纵向列表</button>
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
                            <button type="button" data-view="cover"${l.view===`cover`?` class="is-active"`:``}>封面墙</button>
                            <button type="button" data-view="grid"${l.view===`grid`?` class="is-active"`:``}>详情网格</button>
                            <button type="button" data-view="list"${l.view===`list`?` class="is-active"`:``}>列表</button>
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
                            <input type="range" class="st-set-width-pc" min="124" max="260" step="4" value="${l.cardWidthDesktop}">
                            <span class="st-set-range-val st-val-pc">${l.cardWidthDesktop}px</span>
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
                            <input type="range" class="st-set-width-mob" min="86" max="186" step="4" value="${l.cardWidthMobile}">
                            <span class="st-set-range-val st-val-mob">${l.cardWidthMobile}px</span>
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
                            <button type="button" data-click="open"${l.clickAction===`open`?` class="is-active"`:``}>直接进入对话</button>
                            <button type="button" data-click="detail"${l.clickAction===`detail`?` class="is-active"`:``}>打开详情与存档</button>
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
                        <input type="checkbox" class="st-set-badge"${l.showBadge?` checked`:``}>
                    </label>

                    <label class="st-set-row st-set-check-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">显示最近阅读时间</span>
                            <span class="st-set-row-s">在卡片底部显示上次聊天时间</span>
                        </div>
                        <input type="checkbox" class="st-set-time"${l.showTime?` checked`:``}>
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
                            <button type="button" data-wiview="grid"${l.wiBookView===`list`?``:` class="is-active"`}>卡片网格</button>
                            <button type="button" data-wiview="list"${l.wiBookView===`list`?` class="is-active"`:``}>紧凑列表</button>
                        </div>
                    </div>

                    <label class="st-set-row st-set-check-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">默认隐藏角色绑定世界书</span>
                            <span class="st-set-row-s">打开书库时优先显示未绑定角色的独立世界书</span>
                        </div>
                        <input type="checkbox" class="st-set-wi-hide-bound"${l.wiHideBound?` checked`:``}>
                    </label>

                    <label class="st-set-row st-set-check-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">按注入位置分组显示条目</span>
                            <span class="st-set-row-s">按条目在提示词中的注入位置分类显示</span>
                        </div>
                        <input type="checkbox" class="st-set-wi-group-pos"${l.wiGroupByPos?` checked`:``}>
                    </label>

                    <label class="st-set-row st-set-check-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">默认展开长条目正文</span>
                            <span class="st-set-row-s">打开长条目时直接显示完整正文</span>
                        </div>
                        <input type="checkbox" class="st-set-wi-expand-default"${l.wiExpandContentByDefault?` checked`:``}>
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
                        <input type="checkbox" class="st-set-manage-floats"${l.manageFloatingWidgets?` checked`:``}>
                    </label>

                    <label class="st-set-row st-set-check-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">
                                极速批量导入
                                <span class="st-set-badge-now">实验性</span>
                            </span>
                            <span class="st-set-row-s">大幅加快大批量导入角色卡的速度</span>
                        </div>
                        <input type="checkbox" class="st-set-exp-batch-importer"${l.experimentalBatchImporter?` checked`:``}>
                    </label>

                    <label class="st-set-row st-set-check-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">
                                更好的模糊
                                <span class="st-set-badge-now">实验性</span>
                            </span>
                            <span class="st-set-row-s">用轻量预模糊替代酒馆原生实时模糊，显著降低聊天滚动与生成时的卡顿</span>
                        </div>
                        <input type="checkbox" class="st-set-exp-fast-blur"${l.experimentalFastBlur?` checked`:``}>
                    </label>
                    ${l.experimentalFastBlur?`<div class="st-set-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">聊天区模糊强度</span>
                            <span class="st-set-row-s">调节聊天窗口背后的壁纸模糊柔和度，开启酒馆「禁用模糊效果」时同样生效</span>
                        </div>
                        <div class="st-set-range-wrap">
                            <input type="range" class="st-set-fast-blur-strength" min="2" max="28" step="1" value="${k(l.fastBlurStrength)}">
                            <span class="st-set-range-val st-val-fast-blur">${k(l.fastBlurStrength)}px</span>
                        </div>
                    </div>`:``}
                </div>
            </section>

            <section class="st-set-card st-set-upd-card"></section>
        </div>`,sr(e.querySelector(`.st-set-reader-layout-card`),u);let E=e.querySelector(`.st-set-upd-card`),D=e=>{if(!E||!E.isConnected)return;let t=e||m(),r=`v${String(t.localVersion||`0.5.1`).replace(/^v/i,``)}`,i=t.status===`checking`?`正在检查更新…`:t.hasUpdate?`发现新版本 ${t.remoteVersion===`新提交`?`（最新版）`:`v${String(t.remoteVersion).replace(/^v/i,``)}`}`:t.status===`latest`?`当前已是最新版本`:t.status===`error`?t.error||`检查更新失败，请稍后重试`:`定期自动检查更新`,s=dt(),l=ut(s.bytes),u=s.count>0?`保存游玩时长、字数统计、分组折叠记忆等本机缓存数据`:`当前浏览器暂无本机缓存数据`;E.innerHTML=`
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
                            BetterTavern UI · ${L(r)}
                            ${t.hasUpdate?`<span class="st-set-badge-now">有新版本</span>`:``}
                        </span>
                        <span class="st-set-row-s">${L(i)}</span>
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
                            <span class="st-set-storage-pill">${L(l)}</span>
                        </span>
                        <span class="st-set-row-s">${L(u)}</span>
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
            </div>`,E.querySelector(`.st-set-check-upd`)?.addEventListener(`click`,()=>{o({force:!0}).then(e=>{e?.throttled&&globalThis.toastr?.info?.(`刚刚已检查过更新，请稍后再试`)})}),E.querySelector(`.st-set-do-upd`)?.addEventListener(`click`,()=>{n()}),E.querySelector(`.st-set-clear-cache`)?.addEventListener(`click`,()=>{let e=dt();e.count===0?D(m()):an({title:`清除浏览器本地缓存`,lead:`确定要清除本插件在当前浏览器中保存的本地缓存吗？当前占用约 ${ut(e.bytes)}，清除后将清空以下内容：`,items:[`角色卡游玩时长与聊天字数统计缓存（游玩时长将归零，字数会在重新查看存档时自动统计）`,`设置页与书架折叠记忆、阅读提示已读记录与更新检查缓存`,`本机界面设置加速缓存`],safeNote:`不会删除角色卡、聊天记录、世界书、世界书分组及已同步的界面设置。`,confirmLabel:`确认清除`,onConfirm:()=>{en({onAfterClear:c}),D(m()),globalThis.toastr?.success?.(`已清除浏览器本地缓存`)}})}),E.querySelector(`.st-set-reset`)?.addEventListener(`click`,()=>{an({title:`恢复默认设置`,lead:`确定要将本插件的所有界面设置恢复为默认值吗？此操作无法撤销，将重置以下内容：`,items:[`外观主题、自定义配色与生效范围（若启用了内置阅读页主题，将还原回原酒馆主题）`,`书架视图、卡片宽度、点击行为与世界书默认选项`,`电脑端与手机端阅读页工具栏布局、贴边按钮位置与全部实验性功能开关`],safeNote:`不会删除角色卡、聊天记录、世界书、世界书分组及游玩统计。`,confirmLabel:`确认恢复默认`,onConfirm:()=>{let e=R().prevNativeTheme;a(),re({prevNativeTheme:e}),globalThis.toastr?.success?.(`已恢复默认设置`)}})})};D(m());let O=()=>{cr(e,{onSkinChange:r,onRerender:s,onClearLocalCache:c}),s?.()};typeof e._btuUnsubUpdater==`function`&&(e._btuUnsubUpdater(),e._btuUnsubUpdater=null),e._btuUnsubUpdater=it(t=>{!e.isConnected||!E?.isConnected?(e._btuUnsubUpdater?.(),e._btuUnsubUpdater=null):D(t)});let re=({prevNativeTheme:e=``}={})=>{de({syncNative:!0,prevNativeTheme:e,onThemeReady:()=>r?.()}),r?.(),O()};for(let t of e.querySelectorAll(`[data-skin]`))t.addEventListener(`click`,()=>{b(`skin`,t.dataset.skin),re()});for(let t of e.querySelectorAll(`[data-skin-scope]`))t.addEventListener(`click`,()=>{b(`skinScope`,t.dataset.skinScope),re()});if(h){let t=new Map(f.controls.map(e=>[e.key,e])),n=t=>{let n=cn(f,t),r=e.querySelector(`.st-skin-card[data-skin='${f.id}'] .st-skin-preview`);r instanceof HTMLElement&&(r.style.setProperty(`--pv-bg`,n.bg||`#232630`),r.style.setProperty(`--pv-card`,n.card||`#ffffff`),r.style.setProperty(`--pv-accent`,n.accent||`#4e94ff`))};for(let n of e.querySelectorAll(`[data-skin-swatch-key]`))n.addEventListener(`click`,()=>{let e=n.dataset.skinSwatchKey,i=n.dataset.skinSwatchId,a=t.get(e)?.items?.find(e=>e.id===i);if(!a)return;let o=a.patch&&typeof a.patch==`object`?{[e]:a.id,...a.patch}:{[e]:a.id};w(f.id,o),N(f.id),r?.(),O()});for(let n of e.querySelectorAll(`[data-skin-seg-key]`))n.addEventListener(`click`,()=>{let e=n.dataset.skinSegKey,i=n.dataset.skinSegVal,a=t.get(e),o=typeof a?.onChangePatch==`function`?a.onChangePatch(i,p):null;w(f.id,{[e]:i,...o||null}),a?.syncNative&&f.capabilities?.reader?re():(N(f.id),r?.(),O())});for(let i of e.querySelectorAll(`.st-skin-color-input`)){let a=i.dataset.skinColorKey,o=t.get(a),s=e.querySelector(`[data-skin-color-hex='${a}']`),c=e=>{let t=typeof o?.onChangePatch==`function`?o.onChangePatch(e,ne(f.id)):null;return{[a]:e,...t||null}};i.addEventListener(`input`,()=>{let t=String(i.value||``).toLowerCase();s&&(s.textContent=t.toUpperCase());let r=c(t),a=_(f,{...ne(f.id),...r});N(f.id,a),n(a);for(let t of e.querySelectorAll(`.st-skin-swatch.is-active`))r.preset&&t.dataset.skinSwatchId!==r.preset&&(t.classList.remove(`is-active`),t.setAttribute(`aria-pressed`,`false`))}),i.addEventListener(`change`,()=>{let e=String(i.value||``).toLowerCase();w(f.id,c(e)),N(f.id),r?.(),O()})}for(let t of e.querySelectorAll(`.st-skin-range-input`)){let i=t.dataset.skinRangeKey,a=t.dataset.skinRangeUnit||``,o=e.querySelector(`[data-skin-range-val='${i}']`);t.addEventListener(`input`,()=>{let e=Number(t.value);o&&(o.textContent=`${e}${a}`);let r=_(f,{...ne(f.id),[i]:e});N(f.id,r),n(r)}),t.addEventListener(`change`,()=>{w(f.id,{[i]:Number(t.value)}),N(f.id),r?.()})}for(let t of e.querySelectorAll(`.st-skin-toggle-input`))t.addEventListener(`change`,()=>{let e=t.dataset.skinToggleKey;w(f.id,{[e]:t.checked}),N(f.id),r?.()});e.querySelector(`.st-skin-opts-reset`)?.addEventListener(`click`,()=>{i(f.id),f.capabilities?.reader?re():(N(f.id),r?.(),O())})}for(let t of e.querySelectorAll(`[data-view]`))t.addEventListener(`click`,()=>{b(`view`,t.dataset.view),O()});for(let t of e.querySelectorAll(`[data-click]`))t.addEventListener(`click`,()=>{b(`clickAction`,t.dataset.click),O()});for(let t of e.querySelectorAll(`[data-mob-toolbar]`))t.addEventListener(`click`,()=>{b(`shelfMobToolbarMode`,t.dataset.mobToolbar),O()});for(let t of e.querySelectorAll(`[data-wiview]`))t.addEventListener(`click`,()=>{b(`wiBookView`,t.dataset.wiview),O()});for(let t of e.querySelectorAll(`[data-ws-layout]`))t.addEventListener(`click`,()=>{b(`wsLayoutMode`,t.dataset.wsLayout),O()});for(let t of e.querySelectorAll(`[data-mob-hub]`))t.addEventListener(`click`,()=>{b(`mobHubLayout`,t.dataset.mobHub),O()});let ie=e.querySelector(`.st-set-width-pc`),A=e.querySelector(`.st-val-pc`);ie?.addEventListener(`input`,()=>{let e=Number(ie.value);A.textContent=`${e}px`,b(`cardWidthDesktop`,e)});let j=e.querySelector(`.st-set-width-mob`),ae=e.querySelector(`.st-val-mob`);j?.addEventListener(`input`,()=>{let e=Number(j.value);ae.textContent=`${e}px`,b(`cardWidthMobile`,e)}),e.querySelector(`.st-set-ws-favorites`)?.addEventListener(`change`,e=>b(`showWorkspaceFavorites`,e.target.checked)),e.querySelector(`.st-set-mob-fav-auto-sub`)?.addEventListener(`change`,e=>b(`mobWsFavAutoOpenSub`,e.target.checked)),e.querySelector(`.st-set-mob-ws-auto-sub`)?.addEventListener(`change`,e=>b(`mobWsSettingsAutoOpenSub`,e.target.checked)),e.querySelector(`.st-set-sync-theme-chrome`)?.addEventListener(`change`,e=>b(`syncThemeChrome`,e.target.checked)),e.querySelector(`.st-set-badge`)?.addEventListener(`change`,e=>b(`showBadge`,e.target.checked)),e.querySelector(`.st-set-time`)?.addEventListener(`change`,e=>b(`showTime`,e.target.checked)),e.querySelector(`.st-set-wi-hide-bound`)?.addEventListener(`change`,e=>b(`wiHideBound`,e.target.checked)),e.querySelector(`.st-set-wi-group-pos`)?.addEventListener(`change`,e=>b(`wiGroupByPos`,e.target.checked)),e.querySelector(`.st-set-wi-expand-default`)?.addEventListener(`change`,e=>b(`wiExpandContentByDefault`,e.target.checked)),e.querySelector(`.st-set-manage-floats`)?.addEventListener(`change`,e=>b(`manageFloatingWidgets`,e.target.checked)),e.querySelector(`.st-set-exp-batch-importer`)?.addEventListener(`change`,e=>b(`experimentalBatchImporter`,e.target.checked)),e.querySelector(`.st-set-exp-fast-blur`)?.addEventListener(`change`,e=>{b(`experimentalFastBlur`,e.target.checked),O()});let M=e.querySelector(`.st-set-fast-blur-strength`),se=e.querySelector(`.st-val-fast-blur`);M?.addEventListener(`input`,()=>{let e=k(M.value);se&&(se.textContent=`${e}px`),t({enabled:!0,radius:e})}),M?.addEventListener(`change`,()=>{b(`fastBlurStrength`,k(M.value))})}var lr=`st-workspace`,ur=`better-tavern-ui:ws-drawer-collapsed:v1`,dr={"st-ws-favorites":{title:`收藏`,icon:`fa-solid fa-star`,mode:`favorites`},worldinfo:{title:`世界书`,icon:`fa-solid fa-book-atlas`,mode:`custom-wi`},"ai-config-button":{title:`AI 响应配置`,icon:`fa-solid fa-sliders`,mode:`ai-config`},"sys-settings-button":{title:`API 连接`,icon:`fa-solid fa-plug`,mode:`generic`},"advanced-formatting-button":{title:`AI 回复格式化`,icon:`fa-solid fa-font`,mode:`formatting`},"user-settings-button":{title:`用户设置`,icon:`fa-solid fa-user-cog`,mode:`user-settings`},"backgrounds-button":{title:`背景图片`,icon:`fa-solid fa-panorama`,mode:`generic`},"extensions-settings-button":{title:`扩展程序`,icon:`fa-solid fa-cubes`,mode:`extensions`},"persona-management-button":{title:`用户设定`,icon:`fa-solid fa-face-smile`,mode:`generic`},rightNavHolder:{title:`角色管理`,icon:`fa-solid fa-address-card`,mode:`generic`},"st-ui-settings":{title:`界面设置`,icon:`fa-solid fa-gear`,mode:`custom-settings`}},ei={worldinfo:`世界书 Lorebook 词条 全局激活 扫描 递归 绑定`,"WI-SP-button":`世界书 全局设置 扫描深度 预算 token 递归`,"ai-config-button":`AI 响应配置 预设 温度 Temperature 采样 提示词 Prompt Manager Logit Bias 流式`,"sys-settings-button":`API 连接 OpenAI Claude Gemini DeepSeek NovelAI Text Completion 密钥 模型 Endpoint`,"advanced-formatting-button":`AI 回复格式化 上下文 Context Instruct 指令 系统提示词 推理 Tokenizer 停止词`,"user-settings-button":`用户设置 UI 主题 美化 自定义 CSS 快捷键 表情包 字体`,"backgrounds-button":`背景图片 壁纸 上传 背景适配`,"extensions-settings-button":`扩展程序 插件 图像描述 Caption 总结 Summarize Agent Regex 正则 Quick Reply 快速回复 TTS`,"persona-management-button":`用户设定 Persona 人设 头像 简介 绑定`,rightNavHolder:`角色管理 角色卡 编辑 描述 开场白 群聊`,"st-ui-settings":`界面设置 皮肤 主题 极简 纸质 液态玻璃 文库纸 暮色纸 书架 卡片 宽度 手机端工具栏 下滑隐藏 按键收起 始终显示 平铺 分页 收藏 目录 大纲 边栏 自动展开 手机 阅读页 顶栏 单栏 双栏 整合 折叠 排序 贴边按钮 耳标 布局 横向 纵向 双击 单击 防误触 模糊 缓存 清除 清理 存储 恢复默认 重置`},ti=[`st-ws-hosted`,`st-ws-mode-ext`,`st-ws-mode-user-settings`,`st-ws-mode-formatting`,`st-ws-mode-ai-config`,`st-ws-mode-flat`,`st-ws-mode-tt-assistant`,`st-ws-sec-block`,`st-ws-stack-cols`,`st-ws-anchor-flash`,`st-ws-paged-hidden`,`st-ws-ext-flat-cols`,`st-ws-order-parent`,`st-ws-order-item`,`st-ws-block-hidden`,`st-ws-sec-collapsed`],V=null,ni=null,ri=null,ii=new Map;function ai(){if(ri)return ri;try{let e=localStorage.getItem(ur),t=e?JSON.parse(e):null;ri=t&&typeof t==`object`&&!Array.isArray(t)?t:{}}catch{ri={}}return ri}function oi(){if(ri)try{localStorage.setItem(ur,JSON.stringify(ri))}catch{}}function si(){ri={};try{localStorage.removeItem(ur)}catch{}}function ci(e,t,n=0){let r=t.id||``,i=t.parentElement&&t.parentElement.id&&t.parentElement.id!==`extensions_settings`&&t.parentElement.id!==`extensions_settings2`?t.parentElement.id:``,a=so(t,`drawer-${n}`);return`${e||`ws`}::${r||i||a}`}function li(e){if(!I(e))return null;let t=e.querySelector(`:scope > .inline-drawer-content`),n=[...e.querySelectorAll(`.inline-drawer-toggle`)].find(t=>t.closest(`.inline-drawer`)===e);return{content:t,toggle:n,icon:n?.matches(`.inline-drawer-icon`)?n:n?.querySelector(`.inline-drawer-icon`)}}function ui(e){if(!I(e))return!1;let t=li(e);if(!t)return!1;if(I(t.icon)&&typeof V?.isInlineDrawerOpen==`function`)try{return!!V.isInlineDrawerOpen(e)}catch{}return t.icon?.classList.contains(`up`)?!0:t.icon?.classList.contains(`down`)?!1:I(t.content)?getComputedStyle(t.content).display!==`none`:!1}function H(e,t){if(!I(e))return;let n=!!t,r=li(e);if(r){if(I(r.icon)&&typeof V?.setInlineDrawerOpen==`function`)try{!!V.isInlineDrawerOpen?.(e)!==n&&V.setInlineDrawerOpen(e,n);return}catch{}I(r.icon)&&(r.icon.classList.toggle(`up`,n),r.icon.classList.toggle(`down`,!n),r.icon.classList.contains(`fa-circle-chevron-down`)||r.icon.classList.contains(`fa-circle-chevron-up`))&&(r.icon.classList.toggle(`fa-circle-chevron-up`,n),r.icon.classList.toggle(`fa-circle-chevron-down`,!n)),I(r.content)&&(r.content.style.display=n?`block`:`none`)}}function di(){try{let e=window.TauriTavernAndroidSystemUiBridge;if(typeof e?.isImmersiveFullscreenEnabled==`function`)return!!e.isImmersiveFullscreenEnabled()}catch{}return!1}function ea(){document.body.classList.toggle(`st-mob-fullscreen`,di())}function ta(e,t){let n=globalThis.__TAURITAVERN_PANEL_RUNTIME__,r=e?.dataset?.ttRuntimeSlotId;if(n&&r&&e?.isConnected)try{n.setVisible?.(r,!!t),t&&n.reconcile?.()}catch{}}function na(e,t){if(e){if(typeof V?.setTopLevelDrawerOpen==`function`)try{V.setTopLevelDrawerOpen(e,!!t);return}catch{}e.classList.toggle(`openDrawer`,!!t),e.classList.toggle(`closedDrawer`,!t),t&&e.style.display===`none`&&e.style.removeProperty(`display`)}}var U={mounted:!1,root:null,els:null,activeModule:null,hosted:null,subItems:[],activeSubId:null,activeFavKey:null,subQuery:``,organizing:!1,hiddenSecOpen:!1,favPickerOpen:!1,favPickerTab:`quick`,favPickerQuery:``,suppressSubClickUntil:0,ctxMenuEl:null,scrollSpyRaf:0,scrollSpyLockUntil:0,refreshAnchorsTimer:0,hostedObserver:null,onStateChange:null,onMountWorldInfo:null,onUnmountWorldInfo:null,onSkinChange:null,getQuickTools:null,triggerQuickTool:null,outsidePointerHandler:null,escHandler:null,unsubPrefs:null,unsubFavs:null,unbindSwipe:null},ra={"st-quick-tt":{title:`TT 工具`,icon:`fa-solid fa-bolt`,mode:`quick-tool`},"st-quick-community":{title:`插件菜单`,icon:`fa-solid fa-wand-magic-sparkles`,mode:`quick-tool`},"st-quick-topbar":{title:`顶栏插件`,icon:`fa-solid fa-puzzle-piece`,mode:`quick-tool`}};function W(e){if(dr[e])return dr[e];if(ra[e])return ra[e];let t=document.getElementById(e),n=t?.querySelector(`:scope > .drawer-toggle .drawer-icon`);return{title:n?.getAttribute(`title`)||t?.querySelector(`:scope > .drawer-toggle`)?.getAttribute(`title`)||e,icon:[...n?.classList??[]].filter(e=>e.startsWith(`fa-`)).join(` `)||`fa-solid fa-puzzle-piece`,mode:`generic`}}function ia(){let e=document.getElementById(`top-settings-holder`),t=[];if(R().showWorkspaceFavorites!==!1&&t.push({id:d,...dr[d]}),e)for(let n of e.querySelectorAll(`:scope > .drawer`)){let e=n.id;e&&s.has(e)&&(e===`WI-SP-button`?t.push({id:`worldinfo`,...dr.worldinfo}):t.push({id:e,...W(e)}))}return t.push({id:`st-ui-settings`,...dr[`st-ui-settings`]}),t}function aa(e){if(!e)return;C(e),e.classList.remove(...ti),delete e.dataset.btuSecTitle;let t=ti.map(e=>`.${e}`).join(`,`);for(let n of e.querySelectorAll(t))n.classList.remove(...ti),n.style.removeProperty(`--btu-ws-order`);for(let t of e.querySelectorAll(`[data-btu-drawer-key]`))delete t.dataset.btuDrawerKey;for(let t of e.querySelectorAll(`[data-btu-sec-title]`))delete t.dataset.btuSecTitle}function oa(){return R().wsLayoutMode===`paged`?`paged`:`scroll`}function sa(){let e=U.els?.stage;if(e){e.classList.remove(`is-paged-mode`);for(let t of e.querySelectorAll(`.st-ws-paged-hidden`))t.classList.remove(`st-ws-paged-hidden`)}}function ca(e,t){let n=t;for(;n&&n!==e&&n.parentElement;){let e=n.parentElement;for(let t of[...e.children])t!==n&&I(t)&&t.classList.add(`st-ws-paged-hidden`);n=e}}function la(e){let t=U.subItems.findIndex(t=>t.id===e);if(t<0)return U.subItems[0]||null;if(U.subItems[t].kind!==`anchor-sub`)return U.subItems[t];for(let e=t-1;e>=0;e--)if(U.subItems[e].kind!==`anchor-sub`)return U.subItems[e];return U.subItems[t]}function ua(e){if(!I(e))return;let t=e,n=U.hosted?.node||U.els?.stage;for(;t&&(!n||n.contains(t)||t===n)&&(M(t,`DETAILS`)&&!t.open&&(t.open=!0),t.classList?.contains(`inline-drawer`)&&H(t,!0),t!==n);)t=t.parentElement}function da(e=U.activeSubId){let t=U.els?.stage;if(!t||U.activeModule===`st-ws-favorites`||(sa(),!(oa()===`paged`&&U.subItems.length>1)))return;let n=U.subItems.find(t=>t.id===e)||U.subItems[0];if(!n)return;let r=la(n.id)||n;if(U.activeModule===`st-ui-settings`){t.classList.add(`is-paged-mode`);let e=n.el?.closest?.(`.st-set-card`)||r.el||n.el;for(let n of t.querySelectorAll(`.st-set-card`))n!==e&&n.classList.add(`st-ws-paged-hidden`);return}let i=U.hosted?.node;if(!i||i.classList.contains(`st-ws-mode-tt-assistant`))return;t.classList.add(`is-paged-mode`);let a=U.hosted.mode;if(ua(n.el),a===`user-settings`){let e=i.querySelector(`#user-settings-block-content`),t=[i.querySelector(`#UI-Theme-Block`),i.querySelector(`#UI-Customization`),i.querySelector(`#power-user-options-block`)].filter(Boolean),a=[...i.children].filter(t=>I(t)&&t!==e);if(r.id===`us-top`)e&&e.classList.add(`st-ws-paged-hidden`);else{for(let e of a)e.classList.add(`st-ws-paged-hidden`);let e=t.find(e=>e===n.el||e.contains(n.el)||e===r.el)||t[0];for(let n of t)n!==e&&n.classList.add(`st-ws-paged-hidden`)}return}if(a===`formatting`){let e=[i.querySelector(`#ContextSettings`),i.querySelector(`#InstructSettingsColumn`),i.querySelector(`#SystemPromptColumn`)].filter(Boolean);if(n.kind!==`tt-assistant`){let t=e.find(e=>e===n.el||e.contains(n.el)||e===r.el)||e[0];for(let n of e)n!==t&&n.classList.add(`st-ws-paged-hidden`)}return}if(a===`extensions`){let e=i.querySelector(`#extensions_settings`),t=i.querySelector(`#extensions_settings2`),n=e?.parentElement&&e.parentElement!==i?e.parentElement:null,a=[...i.children].filter(r=>I(r)&&r!==n&&r!==e&&r!==t),o=J(r.el);if(r.id===`__top__`)n?n.classList.add(`st-ws-paged-hidden`):(e?.classList.add(`st-ws-paged-hidden`),t?.classList.add(`st-ws-paged-hidden`));else if(I(o)&&i.contains(o)){for(let e of a)e.classList.add(`st-ws-paged-hidden`);ca(i,o);let e=o.classList.contains(`inline-drawer`)?o:o.querySelector(`:scope > .inline-drawer`)||o.querySelector(`.inline-drawer`);I(e)&&H(e,!0)}return}let o=J(r.el),s=e=>I(e)&&(e.matches(`.inline-drawer, details, .st-ws-sec-block, .st-set-card`)||e.id===`completion_prompt_manager`||!e.matches(`h3, h4, .standoutHeader, .title_restorable`));if(r.id===`__top__`||r.kind===`anchor-top`)for(let e of U.subItems)e.kind!==`anchor-sub`&&e.id!==r.id&&e.el&&e.el!==i&&s(e.el)&&(e.el.contains(o||i)||e.el.classList.add(`st-ws-paged-hidden`));else if(I(o)&&i.contains(o)){if(s(o))ca(i,o);else for(let e of i.querySelectorAll(`.inline-drawer, details, .st-ws-sec-block, #completion_prompt_manager`))I(e)&&!e.contains(o)&&e.classList.add(`st-ws-paged-hidden`);o.classList.contains(`inline-drawer`)&&H(o,!0)}}function G(e){let t=U.els;if(!t?.mobMoreMenu||!t?.mobMoreBtn)return;let n=!!e&&!t.mobMoreWrap?.hidden;t.mobMoreMenu.hidden=!n,t.mobMoreBtn.classList.toggle(`is-open`,n),t.mobMoreBtn.setAttribute(`aria-expanded`,n?`true`:`false`)}function eo(){let e=U.els;if(!e?.mobMoreWrap)return;let t=!!(e.layoutToggle&&!e.layoutToggle.hidden||e.expandToggle&&!e.expandToggle.hidden);e.mobMoreWrap.hidden=!t,t||G(!1)}function to(){let e=U.els?.layoutToggle;if(!e)return;let t=U.subItems.length>1&&U.activeModule!==`worldinfo`&&U.activeModule!==`st-ws-favorites`;e.hidden=!t;let n=oa()===`paged`;t&&(e.classList.toggle(`is-active`,n),e.title=n?`切换为平铺滚动`:`切换为分页浏览`,e.innerHTML=n?`<i class="fa-solid fa-bars-staggered"></i><span>平铺</span>`:`<i class="fa-regular fa-clone"></i><span>分页</span>`);let r=U.els?.mobMoreLayout;r&&(r.hidden=!t,t&&(r.classList.toggle(`is-active`,n),r.innerHTML=n?`<i class="fa-solid fa-bars-staggered"></i><span>切换为平铺滚动</span>`:`<i class="fa-regular fa-clone"></i><span>切换为分页浏览</span>`)),U.els?.mobMoreBtn?.classList.toggle(`has-active`,t&&n),eo()}function no(){let e=U.els?.stage;if(!e||U.activeModule===`worldinfo`)return{drawers:[],details:[]};let t=U.hosted?.node||e,n=q(t,!0);return{drawers:[...t.querySelectorAll(`.inline-drawer`)].filter(e=>!I(e)||e.closest(`.st-ws-paged-hidden`)||!q(e,n)?!1:!!li(e)?.toggle),details:[...t.querySelectorAll(`details`)].filter(e=>!M(e,`DETAILS`)||e.closest(`.st-ws-paged-hidden`)||!q(e,n)?!1:!!e.querySelector(`:scope > summary`))}}function K(){let e=U.els?.expandToggle;if(!e)return;let t=U.els?.mobMoreExpand;if(U.activeModule===`worldinfo`){e.hidden=!0,t&&(t.hidden=!0),eo();return}let{drawers:n,details:r}=no(),i=n.length+r.length;if(e.hidden=i===0,t&&(t.hidden=i===0),i===0){eo();return}let a=0;for(let e of n)ui(e)||(a+=1);for(let e of r)e.open||(a+=1);let o=a===0;e.classList.toggle(`is-active`,o),e.title=o?`全部折叠`:`全部展开`,e.innerHTML=o?`<i class="fa-solid fa-angles-up"></i><span>折叠</span>`:`<i class="fa-solid fa-angles-down"></i><span>展开</span>`,t&&(t.classList.toggle(`is-active`,o),t.innerHTML=o?`<i class="fa-solid fa-angles-up"></i><span>全部折叠</span>`:`<i class="fa-solid fa-angles-down"></i><span>全部展开</span>`),eo()}function ro(){let{drawers:e,details:t}=no();if(e.length+t.length===0)return;let n=e.some(e=>!ui(e))||t.some(e=>!e.open),r=ai(),i=!1;for(let t of e){H(t,n);let e=t.dataset.btuDrawerKey;e&&(n?Object.hasOwn(r,e)&&(delete r[e],i=!0):(r[e]=!0,i=!0))}for(let e of t)e.open=n;i&&oi(),K(),U.hosted?.node?lc():nc()}function io(e){if(!I(e))return!0;let t=e.tagName.toUpperCase();if([`TEMPLATE`,`SCRIPT`,`STYLE`,`LINK`,`META`,`BR`,`HR`].includes(t)||e.hidden||/_template$/i.test(e.id||``)||e.style.display===`none`)return!0;let n=getComputedStyle(e);return n.display===`none`||n.visibility===`hidden`||e.children.length===0&&e.textContent.trim().length===0}function q(e,t=!0){if(!I(e)||io(e))return!1;if(!t||e.getClientRects().length>0)return!0;if(getComputedStyle(e).display!==`contents`)return!1;for(let t of e.children)if(I(t)&&q(t,!0))return!0;return!1}function J(e){if(!I(e))return e;let t=e,n=0;for(;I(t)&&n<5&&getComputedStyle(t).display===`contents`;){let e=[...t.children].find(e=>I(e)&&!io(e)&&e.classList.contains(`inline-drawer`))||[...t.children].find(e=>I(e)&&!io(e)&&(e.getClientRects().length>0||getComputedStyle(e).display===`contents`));if(!e)break;t=e,n+=1}return t}function ao(e){let t=J(e);return I(t)?t.getBoundingClientRect():{top:0,bottom:0,left:0,right:0}}function Y(e,t=36){if(!I(e))return``;let n=e.cloneNode(!0);if(I(n))for(let e of n.querySelectorAll(`.inline-drawer-content, .inline-drawer-icon, button, .menu_button, .right_menu_button, .notes-link, .fa, i, svg, select, input, textarea`))e.remove();let r=String(n.textContent??``).replace(/\s+/g,` `).replace(/[:：]\s*$/,``).trim();return(r||=String(e.textContent??``).replace(/\s+/g,` `).replace(/[:：]\s*$/,``).trim())?r.slice(0,t):``}function oo(e,t=36){if(!I(e))return``;let n=[e.querySelector(`b`),e.querySelector(`strong`),e.querySelector(`h3, h4`),e.querySelector(`span:not(.inline-drawer-icon)`),e];for(let e of n){if(!e)continue;let n=Y(e,t);if(n)return n}return``}function so(e,t=`未命名分组`){if(!I(e))return t;let n=e.querySelector(`:scope > .inline-drawer-toggle`);if(n){let e=oo(n,36);if(e)return e}let r=[e.querySelector(`:scope > summary`),e.querySelector(`:scope > .st-set-card-head .st-set-card-h`),e.querySelector(`.st-set-card-h`),e.querySelector(`.st-modern-card-title`),e.querySelector(`:scope > .standoutHeader, :scope > .title_restorable`),e.querySelector(`:scope > h3, :scope > h4`)];for(let e of r){if(!e)continue;let t=Y(e,36);if(t)return t}let i=e.querySelector(`.inline-drawer-toggle`);if(i&&i!==n){let e=oo(i,36);if(e)return e}let a=[e.querySelector(`summary`),e.querySelector(`.standoutHeader, h3, h4`)];for(let e of a){if(!e)continue;let t=Y(e,36);if(t)return t}return t}function co(){if(clearTimeout(U.refreshAnchorsTimer),U.refreshAnchorsTimer=0,U.hostedObserver&&=(U.hostedObserver.disconnect(),null),U.scrollSpyRaf&&=(cancelAnimationFrame(U.scrollSpyRaf),0),U.activeModule===`worldinfo`&&U.onUnmountWorldInfo?.(),U.hosted){let{node:e,origParent:t,origNextSibling:n,iconEl:r,wasPinned:i}=U.hosted;aa(e),i||e.classList.remove(`pinnedOpen`),t&&(n&&n.parentElement===t?t.insertBefore(e,n):t.appendChild(e)),na(e,!1),ta(e,!1),r&&(r.classList.remove(`openIcon`),r.classList.add(`closedIcon`)),U.hosted=null}U.els&&(U.els.stage.innerHTML=``,U.els.stage.classList.remove(`is-worldinfo`,`is-custom`,`is-tt-assistant`)),U.subItems=[],U.activeSubId=null,U.subQuery=``}function lo(e,t=q(e,!0)){return I(e)?[...e.querySelectorAll(`.inline-drawer`)].filter(n=>{if(!q(n,t))return!1;let r=n.parentElement?.closest(`.inline-drawer`);if(r&&e.contains(r))return!1;let i=li(n);return!!(i?.toggle&&Y(i.toggle))}):[]}function X(e,t,{onlyNew:n=!1}={}){let r=lo(e),i=ai();r.forEach((e,r)=>{if(n&&e.dataset.btuDrawerKey)return;let a=ci(t,e,r);e.dataset.btuDrawerKey=a,H(e,i[a]!==!0)})}function uo(e,{scopeVisible:t=!0,parentLabel:n=``,maxItems:r=24}={}){if(!I(e))return[];let i=[],a=new Set,o=new Set;n&&o.add(n.toLowerCase());let s=(e.classList.contains(`inline-drawer`)?li(e):null)?.toggle||null,c=e.querySelectorAll(`.inline-drawer, details, .standoutHeader, .title_restorable, .st-set-subhead, h3, h4`);for(let n of c){if(i.length>=r)break;if(!I(n)||n===e||a.has(n)||!q(n,t)||s&&s.contains(n))continue;let c=n.closest(`.inline-drawer`);if(c&&c!==e&&e.contains(c)){if(n!==c)continue;let t=c.parentElement?.closest(`.inline-drawer`);if(t&&t!==e&&e.contains(t))continue}if(n.closest(`button, .menu_button, .right_menu_button, .popup, .st-set-card-head`)||n.classList.contains(`inline-drawer-toggle`))continue;if(!n.classList.contains(`inline-drawer`)){let e=n.closest(`.inline-drawer-toggle`);if(e&&e!==s)continue}let l=n.matches(`h3, h4`)?n.closest(`.standoutHeader, .title_restorable`):null;if(l&&e.contains(l)&&a.has(l)||!n.matches(`.inline-drawer, details, .standoutHeader, .st-set-subhead`)&&n.closest(`.range-block-range`))continue;let u=J(n),d=``;if(n.classList.contains(`inline-drawer`)){let e=li(n);if(!e?.toggle)continue;d=Y(e.toggle,36)}else if(M(n,`DETAILS`)){let e=n.querySelector(`:scope > summary`);if(!e||!q(e,t))continue;d=Y(e,36)}else d=Y(n,36);if(!d)continue;let f=d.toLowerCase();o.has(f)||(a.add(n),l&&a.add(l),o.add(f),i.push({label:d,el:u}))}return i}function es(e,{id:t,label:n,kind:r=`anchor`,el:i,scopeVisible:a=!0,withSubs:o=!0}){let s=J(i);e.push({primary:{id:t,label:n,kind:r,el:s},subs:o?uo(s,{scopeVisible:a,parentLabel:n}).map((e,n)=>({id:`${t}-sub-${n}`,label:e.label,kind:`anchor-sub`,el:e.el})):[]})}function ts(e,t,n=!0){t.length>1&&n&&t.sort((e,t)=>ao(e.primary.el).top-ao(t.primary.el).top);let r=e?[e]:[];for(let e of t)r.push(e.primary,...e.subs);return r}function ns(e,t=q(e,!0)){let n=[],r=e.querySelector(`#UI-Theme-Block`),i=e.querySelector(`#UI-Customization`),a=e.querySelector(`#power-user-options-block`),o=e.querySelector(`#user-settings-block-content`),s=[...e.children].filter(e=>I(e)&&e!==o&&q(e,t));if(s.length>0){let t=!!e.querySelector(`#tauritavern_settings_button`);n.push({id:`us-top`,label:t?`TauriTavern 设置与语言`:`语言、账号与搜索`,kind:`anchor-top`,el:s[0]})}let c=[{el:r,id:`us-theme`,label:`UI 主题与外观`},{el:i,id:`us-char`,label:`角色与其他设置`},{el:a,id:`us-chat`,label:`聊天与消息处理`}];for(let e of c)e.el&&q(e.el,t)&&(e.el.classList.add(`st-ws-sec-block`),e.el.dataset.btuSecTitle=e.label,n.push({id:e.id,label:e.label,kind:`anchor`,el:e.el}),uo(e.el,{scopeVisible:t,parentLabel:e.label}).forEach((t,r)=>{n.push({id:`${e.id}-d${r}`,label:t.label,kind:`anchor-sub`,el:t.el})}));return n}function rs(e,t=q(e,!0)){let n=[],r=e.querySelector(`:scope > #tt-assistant`);r&&n.push({id:`af-tt-assistant`,label:`应用助手 (TauriTavern)`,kind:`tt-assistant`,el:r});let i=[{el:e.querySelector(`#ContextSettings`),id:`af-ctx`,label:`上下文模板`},{el:e.querySelector(`#InstructSettingsColumn`),id:`af-inst`,label:`指令模式`},{el:e.querySelector(`#SystemPromptColumn`),id:`af-sys`,label:`系统提示词与停止词`}];i[0].el&&i[0].el.parentElement?.classList.add(`st-ws-stack-cols`);for(let e of i)e.el&&q(e.el,t)&&(e.el.classList.add(`st-ws-sec-block`),e.el.dataset.btuSecTitle=e.label,n.push({id:e.id,label:e.label,kind:`anchor`,el:e.el}),uo(e.el,{scopeVisible:t,parentLabel:e.label}).forEach((t,r)=>{n.push({id:`${e.id}-sub${r}`,label:t.label,kind:`anchor-sub`,el:t.el})}));return n}function is(e,t=q(e,!0)){let n={id:`__top__`,label:`预设与采样参数`,kind:`anchor-top`,el:e},r=[],i=new Set,a=new Set([`预设与采样参数`]);lo(e,t).forEach((e,n)=>{let o=so(e,`高级参数 ${n+1}`);i.add(e),a.add(o.toLowerCase()),es(r,{id:`ai-sec-${n}`,label:o,el:e,scopeVisible:t})});let o=e.querySelector(`#completion_prompt_manager`);I(o)&&q(o,t)&&(o.classList.add(`st-ws-sec-block`),o.dataset.btuSecTitle=`提示词列表`,i.add(o),a.add(`提示词列表`),es(r,{id:`ai-prompts`,label:`提示词列表`,el:o,scopeVisible:t,withSubs:!1}));let s=e.querySelectorAll(`h4, .standoutHeader`),c=0;for(let e of s){if(!I(e)||!q(e,t)||e.closest(`.inline-drawer, #respective-presets-block, #completion_prompt_manager, #range_block_openai, button, .menu_button, .range-block-range`))continue;let n=Y(e,36);n&&!a.has(n.toLowerCase())&&(i.has(e)||(i.add(e),a.add(n.toLowerCase()),es(r,{id:`ai-blk-${++c}`,label:n,el:e,scopeVisible:t,withSubs:!1})))}return ts(n,r,t)}function as(e,t=q(e,!0)){let n={id:`__top__`,label:`扩展管理与总览`,kind:`anchor-top`,el:e},r=[e.querySelector(`#extensions_settings`),e.querySelector(`#extensions_settings2`)].filter(Boolean);r[0]?.parentElement&&r[0].parentElement!==e&&r[0].parentElement.classList.add(`st-ws-stack-cols`);let i=[],a=new Set,o=0;for(let e of r)if(q(e,t))for(let n of[...e.children]){if(!q(n,t))continue;let e=[...n.children].filter(e=>q(e,t)&&(e.classList.contains(`inline-drawer`)||!!e.querySelector(`:scope > .inline-drawer`)));if((n.classList.contains(`extension_container`)||n.hasAttribute(`script_id`))&&e.length>1)for(let n of e){let e=J(n),r=so(e,``)||so(n,``);if(!r)continue;let s=r.toLowerCase();a.has(s)||(a.add(s),es(i,{id:`ext-${++o}`,label:r,el:e,scopeVisible:t}))}else{let e=J(n),r=so(e,``)||so(n,``);if(!r)continue;let s=r.toLowerCase();if(a.has(s))continue;a.add(s),es(i,{id:`ext-${++o}`,label:r,el:e,scopeVisible:t})}}let s=[n];for(let e of i)s.push(e.primary,...e.subs);return s}function os(e,t){let n=e?.parentElement;return!I(n)||n===t||!t.contains(n)||n.matches(`form, .drawer-content, .flexFlowColumn.drawer-content`)?e:n.classList.contains(`inline-drawer`)||n.classList.contains(`st-set-card`)||n.querySelectorAll(`:scope > h3, :scope > h4, :scope > .standoutHeader, :scope > .inline-drawer`).length===1&&n.children.length<=6?n:e}function ss(e,t,n=q(e,!0)){let r={id:`__top__`,label:t,kind:`anchor-top`,el:e},i=[],a=lo(e,n),o=new Set([String(t||``).toLowerCase()]),s=new Set;a.forEach((e,t)=>{let r=so(e,`分组 ${t+1}`);s.add(e),o.add(r.toLowerCase()),es(i,{id:`gen-sec-${t}`,label:r,el:e,scopeVisible:n})});let c=0,l=e.querySelectorAll(`details, .standoutHeader, .title_restorable, h3, h4`);for(let r of l){if(!I(r)||!q(r,n)||r.closest(`.inline-drawer, button, .menu_button, .right_menu_button, .popup, .range-block-range`)||a.some(e=>e.contains(r)))continue;if(r.matches(`h3, h4`)){let e=r.closest(`.standoutHeader, .title_restorable`);if(e&&s.has(e))continue}let l=M(r,`DETAILS`)?Y(r.querySelector(`:scope > summary`),36):Y(r,36);if(!l)continue;let u=l.toLowerCase();if(o.has(u)||u===`api`&&t===`API 连接`)continue;let d=M(r,`DETAILS`)?r:os(r,e);s.has(d)||(s.add(r),s.add(d),o.add(u),es(i,{id:`gen-blk-${++c}`,label:l,el:d,scopeVisible:n,withSubs:d!==r&&!d.matches(`h3, h4`)}))}return i.length===0?[]:ts(r,i,n)}function cs(e){let t=[...e.querySelectorAll(`.st-set-card`)],n=[];return t.forEach((e,t)=>{let r=so(e,`设置分组 ${t+1}`),i=`set-sec-${t}`;n.push({id:i,label:r,kind:t===0?`anchor-top`:`anchor`,el:e}),uo(e,{scopeVisible:!0,parentLabel:r}).forEach((e,t)=>{n.push({id:`${i}-sub-${t}`,label:e.label,kind:`anchor-sub`,el:e.el})})}),n}function ls(e,t,n,r=!0){return n===`extensions`?as(t,r):n===`user-settings`?ns(t,r):n===`formatting`?rs(t,r):n===`ai-config`?is(t,r):n===`generic`?ss(t,W(e).title,r):[]}function us(e,{scrollSidebar:t=!1,scrollMobTabs:n=!1}={}){if(!e)return;let r=U.activeSubId!==e;U.activeSubId=e;let i=U.els?.subList;if(i){let n=null;for(let t of i.querySelectorAll(`.st-ws-sub-row[data-sub-id]`)){let r=t.dataset.subId===e;t.classList.toggle(`is-active`,r),t.querySelector(`.st-ws-sub-item`)?.classList.toggle(`is-active`,r),r&&(n=t)}t&&r&&n&&n.scrollIntoView?.({block:`nearest`,behavior:`auto`})}let a=U.els?.mobTabs;if(a&&!a.hidden){let t=null;for(let n of a.querySelectorAll(`.st-ws-mob-tab`)){let r=n.dataset.subId===e;n.classList.toggle(`is-active`,r),r&&(t=n)}if(n&&t){let e=t.offsetLeft-(a.clientWidth-t.offsetWidth)/2;a.scrollTo({left:Math.max(0,e),behavior:`smooth`})}}}function ds(e,t){if(e&&e.id===`AdvancedFormatting`){if(e.classList.toggle(`st-ws-mode-tt-assistant`,t),e.classList.toggle(`st-ws-mode-formatting`,!t),U.els?.stage?.classList.toggle(`is-tt-assistant`,t),t){if(e.dataset.ttAssistant!==`assistant`){let t=e.querySelector(`#tt-assistant .ttia-return`);I(t)?t.click():e.dataset.ttAssistant=`assistant`}}else if(e.dataset.ttAssistant===`assistant`){let t=e.querySelector(`#tt-assistant .ttia-advanced`);I(t)?t.click():e.dataset.ttAssistant=`advanced`}}}function ec(e){let t=U.subItems.find(t=>t.id===e);if(!t||!U.els?.stage)return;let n=U.hosted?.node;if(t.kind===`tt-assistant`){sa(),ds(n,!0),us(e,{scrollSidebar:!0,scrollMobTabs:!0});return}n?.id===`AdvancedFormatting`&&n.classList.contains(`st-ws-mode-tt-assistant`)&&(ds(n,!1),X(n,U.activeModule)),us(e,{scrollSidebar:!0,scrollMobTabs:!0}),U.scrollSpyLockUntil=Date.now()+480;let r=U.els.stage,i=J(t.el);if(I(i)&&(i.classList.remove(`st-ws-sec-collapsed`),i.closest?.(`.st-ws-sec-collapsed`)?.classList.remove(`st-ws-sec-collapsed`)),ua(i),I(i)){let e=i.classList.contains(`inline-drawer`)?i:i.querySelector(`:scope > .inline-drawer`)||i.querySelector(`.inline-drawer`);I(e)&&(t.hidden||t.groupHidden)&&H(e,!0)}if(oa()===`paged`){if(da(e),I(i)&&i!==n&&(t.kind===`anchor-sub`||i.matches(`h3, h4, .standoutHeader, .title_restorable`))){let e=r.getBoundingClientRect(),t=ao(i);r.scrollTop=Math.max(0,r.scrollTop+(t.top-e.top)-14)}else r.scrollTop=0;K();return}if(t.pinnedTop||!i||i===n){r.scrollTo({top:0,behavior:`smooth`}),K();return}let a=r.getBoundingClientRect(),o=ao(i),s=Math.max(0,r.scrollTop+(o.top-a.top)-14);r.scrollTo({top:s,behavior:`smooth`}),i.classList.remove(`st-ws-anchor-flash`),i.offsetWidth,i.classList.add(`st-ws-anchor-flash`),window.setTimeout(()=>i?.classList?.remove(`st-ws-anchor-flash`),900),K()}function tc(){if(U.scrollSpyRaf=0,!U.mounted||!U.els?.stage||U.subItems.length<2||U.activeModule===`st-ws-favorites`||oa()===`paged`||Date.now()<U.scrollSpyLockUntil||U.hosted?.node?.classList.contains(`st-ws-mode-tt-assistant`))return;let e=U.els.stage,t=U.subItems.filter(e=>e.kind!==`tt-assistant`);if(t.length===0)return;if(e.scrollTop<=20){us(t[0].id,{scrollSidebar:!0,scrollMobTabs:!0});return}if(e.scrollTop+e.clientHeight>=e.scrollHeight-24){us(t[t.length-1].id,{scrollSidebar:!0,scrollMobTabs:!0});return}let n=e.getBoundingClientRect().top+96,r=t[0].id,i=-1/0;for(let e of t){if(!e.el?.isConnected||!q(e.el,!0))continue;let t=ao(e.el);t.top<=n&&t.top>=i&&(i=t.top,r=e.id)}us(r,{scrollSidebar:!0,scrollMobTabs:!0})}function nc(){U.scrollSpyRaf||=requestAnimationFrame(tc)}function rc(e,t){if(e.length!==t.length)return!1;for(let n=0;n<e.length;n++)if(e[n].id!==t[n].id||e[n].key!==t[n].key||e[n].label!==t[n].label||e[n].kind!==t[n].kind||e[n].hidden!==t[n].hidden||e[n].el!==t[n].el)return!1;return!0}function ic(){if(U.els?.stage&&U.activeModule!==`st-ws-favorites`&&U.activeModule!==`worldinfo`){if(U.activeModule===`st-ui-settings`){let e=U.els.stage.querySelector(`.st-set-page`);I(e)&&O({scope:e,mode:`custom-settings`,items:U.subItems,setDrawerOpen:H})}else U.hosted?.node&&O({scope:U.hosted.node,mode:U.hosted.mode,items:U.subItems,setDrawerOpen:H})}}function ac(e){let t=J(e?.el);if(!I(t))return;if(t.classList.remove(`st-ws-sec-collapsed`),M(t,`DETAILS`)){t.open=!0;return}let n=t.classList.contains(`inline-drawer`)?t:t.querySelector(`:scope > .inline-drawer`)||t.querySelector(`.inline-drawer`);if(I(n)&&!t.classList.contains(`st-ws-sec-block`)){let e=n.dataset.btuDrawerKey,t=ai();e&&t[e]===!0||H(n,!0)}}function oc({preserveScroll:e=!0}={}){if(U.activeModule===`st-ws-favorites`){$(),uc();return}let t=U.els?.stage,n=t?t.scrollTop:0,r=U.subItems.find(e=>e.id===U.activeSubId)?.el??null;if(U.activeModule===`st-ui-settings`){let i=t?.querySelector(`.st-set-page`)||t;C(i);let a=!!t?.classList.contains(`is-paged-mode`);if(a&&sa(),U.subItems=g(`st-ui-settings`,cs(t)),ic(),r){let e=U.subItems.find(e=>e.el===r);e&&(U.activeSubId=e.id)}U.subItems.some(e=>e.id===U.activeSubId)||(U.activeSubId=U.subItems.find(e=>!e.hidden&&!e.groupHidden)?.id??U.subItems[0]?.id??null),$(),da(U.activeSubId),K(),e&&t&&!a&&(t.scrollTop=n)}else if(U.hosted?.node){let i=U.hosted.node,a=U.hosted.mode,o=!!t?.classList.contains(`is-paged-mode`);if(o&&sa(),C(i),U.subItems=g(U.activeModule,ls(U.activeModule,i,a,!0)),ic(),r){let e=U.subItems.find(e=>e.el===r);e&&(U.activeSubId=e.id)}U.subItems.some(e=>e.id===U.activeSubId)||(U.activeSubId=U.subItems.find(e=>!e.hidden&&!e.groupHidden)?.id??U.subItems[0]?.id??null),$(),da(U.activeSubId),K(),e&&t&&!o&&(t.scrollTop=n)}}function sc(){let e=U.hosted;if(!e?.node||!e.node.isConnected)return;if(U.activeModule===`st-ws-favorites`){U.activeFavKey&&cu(U.activeFavKey,{preserveHosted:!0});return}let t=e.node,n=e.mode,r=U.activeSubId,i=U.subItems.find(e=>e.id===r)?.el??null,a=!!U.els?.stage?.classList.contains(`is-paged-mode`);a&&sa(),n===`extensions`&&X(t,U.activeModule,{onlyNew:!0});let o=g(U.activeModule,ls(U.activeModule,t,n,!0)),s=!rc(U.subItems,o);if(U.subItems=o,i){let e=U.subItems.find(e=>e.el===i);e&&(U.activeSubId=e.id)}U.subItems.some(e=>e.id===U.activeSubId)||(U.activeSubId=U.subItems.find(e=>!e.hidden&&!e.groupHidden)?.id??U.subItems[0]?.id??null),ic(),s&&$(),(a||s)&&da(U.activeSubId),K(),s&&ii.delete(U.activeModule)}function cc(e){if(U.hostedObserver&&=(U.hostedObserver.disconnect(),null),typeof MutationObserver!=`function`)return;let t=[e.querySelector(`#extensions_settings`),e.querySelector(`#extensions_settings2`)].filter(I);if(t.length===0)return;let n=e=>{if(t.includes(e.target)||I(e.target)&&(e.target.hasAttribute(`script_id`)||e.target.classList.contains(`extension_container`)))return!0;for(let t of[e.addedNodes,e.removedNodes])for(let e of t)if(I(e)&&(e.matches(`.inline-drawer, .inline-drawer-toggle, details, summary, h3, h4, .standoutHeader, [script_id]`)||e.querySelector?.(`.inline-drawer, details, h3, h4, .standoutHeader`)))return!0;return!1},r=new MutationObserver(t=>{U.hosted?.node===e&&U.hosted.mode===`extensions`&&t.some(n)&&lc()});for(let e of t)r.observe(e,{childList:!0,subtree:!0});U.hostedObserver=r}function lc(){clearTimeout(U.refreshAnchorsTimer),U.refreshAnchorsTimer=window.setTimeout(()=>{U.refreshAnchorsTimer=0,sc()},140)}function uc(){let e=U.els?.modalRail;if(!e)return;let t=r();e.innerHTML=ia().map(e=>{let n=e.id===d,r=n&&t>0?`<em class="st-ws-mbtn-cnt">${t}</em>`:``;return`
            <button type="button" class="st-ws-mbtn${n?` is-fav-mod`:``}${e.id===U.activeModule?` is-active`:``}" data-ws-mod="${L(e.id)}" title="${L(e.title)}">
                <i class="${L(e.icon)}"></i>
                <span>${L(e.title)}</span>
                ${r}
            </button>`}).join(``)}function Z(e){e&&G(!1),U.root?.classList.toggle(`is-sub-drawer-open`,!!e)}function dc(){return window.innerWidth<=768}function el(e,t={}){if(!dc()||t.target||t.focusKey||t.favKey||t.openPicker)return!1;let n=R();return e===`st-ws-favorites`?n.mobWsFavAutoOpenSub!==!1&&r()>0&&!U.favPickerOpen:e!==`worldinfo`&&!!n.mobWsSettingsAutoOpenSub&&U.subItems.length>1}function Q(){U.ctxMenuEl&&=(U.ctxMenuEl.remove(),null)}function tl(e){let t=!!e;U.organizing!==t&&(U.organizing=t,t&&(U.hiddenSecOpen=!0),Q(),$())}function nl(){let e=U.els;if(!e)return;let t=U.activeModule===d,n=t?r()>0:U.subItems.some(e=>!e.pinnedTop);if(!n&&U.organizing&&(U.organizing=!1),e.subCol?.classList.toggle(`is-organizing`,U.organizing),e.favAddBtn&&(e.favAddBtn.hidden=!t,e.favAddBtn.classList.toggle(`is-active`,t&&U.favPickerOpen),e.favAddBtn.title=U.favPickerOpen?`返回收藏项`:`添加更多收藏`,e.favAddBtn.innerHTML=U.favPickerOpen?`<i class="fa-solid fa-check"></i><span>完成</span>`:`<i class="fa-solid fa-plus"></i><span>添加</span>`),e.orgBtn&&(e.orgBtn.hidden=!n,e.orgBtn.classList.toggle(`is-active`,U.organizing),e.orgBtn.title=U.organizing?`完成整理和排序`:`整理和排序目录`,e.orgBtn.innerHTML=U.organizing?`<i class="fa-solid fa-check"></i><span>完成</span>`:`<i class="fa-solid fa-sort"></i><span>整理和排序</span>`),e.orgBar&&(e.orgBar.hidden=!U.organizing),e.orgReset){let n=!t&&E(U.activeModule);e.orgReset.hidden=!n}e.orgHint&&(e.orgHint.textContent=U.subQuery.trim()?`清空筛选后可按住拖动排序`:t?`按住条目拖动排序，点击减号移出收藏`:`按住条目拖动排序（子项在组内排序）`)}function rl(e,{canDrag:t,isHiddenSection:n=!1}){let r=l(U.activeModule,e.key),i=e.kind===`anchor-sub`,a=e.id===U.activeSubId,o=!!e.pinnedTop,s=i?`sub:${e.parentKey}`:`primary`,c=U.organizing&&t&&!o&&!n,u=!o,d=U.organizing&&!o&&!n&&!e.groupHidden,f=n&&!e.groupHidden;return`
        <div class="st-ws-sub-row${i?` is-sub`:``}${a?` is-active`:``}${o?` is-pinned`:``}${n?` is-hidden-item`:``}${r?` is-favorited`:``}${c?` is-draggable`:``}"
             data-sub-id="${L(e.id)}"
             data-item-key="${L(e.key)}"
             data-drag-scope="${L(s)}"${i&&c?` data-drag-item="1"`:``}>
            <button type="button" class="st-ws-sub-item${i?` is-sub`:``}${a?` is-active`:``}" data-sub-id="${L(e.id)}" title="${L(e.label)}">
                <span class="st-ws-sub-label">${L(e.label)}</span>
            </button>
            <div class="st-ws-sub-acts">
                ${u?`<button type="button" class="st-ws-row-act st-ws-act-star${r?` is-on`:``}" data-act="toggle-fav" data-sub-id="${L(e.id)}" title="${r?`取消收藏`:`收藏此分组`}" aria-label="${r?`取消收藏`:`收藏此分组`}">
                               <i class="${r?`fa-solid`:`fa-regular`} fa-star"></i>
                           </button>`:``}
                ${d?`<button type="button" class="st-ws-row-act st-ws-act-hide" data-act="toggle-hide" data-sub-id="${L(e.id)}" title="隐藏并移至底部" aria-label="隐藏并移至底部">
                               <i class="fa-regular fa-eye-slash"></i>
                           </button>`:``}
                ${f?`<button type="button" class="st-ws-row-act st-ws-act-restore" data-act="toggle-hide" data-sub-id="${L(e.id)}" title="恢复显示" aria-label="恢复显示">
                               <i class="fa-regular fa-eye"></i>
                           </button>`:``}
            </div>
        </div>`}function il(){let e=U.els;if(!e)return;let t=ot(),n=t.length>0;if(e.subCol.hidden=!1,e.subToggle&&(e.subToggle.hidden=!n),e.head?.classList.toggle(`has-mob-tabs`,n),to(),K(),nl(),e.mobTabsWrap&&e.mobTabs){if(e.mobTabsWrap.hidden=!n,n){e.mobTabs.innerHTML=t.map(e=>`
                <button type="button" class="st-ws-mob-tab${!U.favPickerOpen&&e.key===U.activeFavKey?` is-active`:``}" data-fav-key="${L(e.key)}" role="tab" title="${L(e.label)}">
                    <span>${L(e.label)}</span>
                </button>`).join(``);let n=e.mobTabs.querySelector(`.st-ws-mob-tab.is-active`);if(I(n)){let t=n.offsetLeft-(e.mobTabs.clientWidth-n.offsetWidth)/2;e.mobTabs.scrollLeft=Math.max(0,t)}}else e.mobTabs.innerHTML=``}if(!n){e.subList.innerHTML=`<div class="st-ws-sub-empty">暂无收藏项<br>可在右侧直接勾选添加</div>`;return}let r=U.subQuery.trim().toLowerCase(),i=r?t.filter(e=>{let t=W(e.moduleId).title.toLowerCase();return e.label.toLowerCase().includes(r)||t.includes(r)}):t,a=U.organizing&&!r;e.subList.innerHTML=i.length===0?`<div class="st-ws-sub-empty">没有匹配的收藏</div>`:i.map(e=>{let t=W(e.moduleId).title,n=!U.favPickerOpen&&e.key===U.activeFavKey,r=U.organizing?`<div class="st-ws-sub-acts">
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
                      </div>`}).join(``)}function $(){let e=U.els;if(!e)return;if(U.activeModule===`st-ws-favorites`){il();return}let t=U.subItems.length>1;e.subCol.hidden=!t,e.subToggle&&(e.subToggle.hidden=!t),e.head?.classList.toggle(`has-mob-tabs`,t),to(),K(),nl();let n=U.subItems.filter(e=>!e.hidden&&!e.groupHidden),r=U.subItems.filter(e=>e.hidden||e.groupHidden);if(e.mobTabsWrap&&e.mobTabs){let r=n.length>0?n:U.subItems;if(e.mobTabsWrap.hidden=!t,t){e.mobTabs.innerHTML=r.map(e=>`
                <button type="button" class="st-ws-mob-tab${e.kind===`anchor-sub`?` is-sub`:``}${e.id===U.activeSubId?` is-active`:``}" data-sub-id="${L(e.id)}" role="tab" title="${L(e.label)}">
                    <span>${L(e.label)}</span>
                </button>`).join(``);let t=e.mobTabs.querySelector(`.st-ws-mob-tab.is-active`);if(I(t)){let n=t.offsetLeft-(e.mobTabs.clientWidth-t.offsetWidth)/2;e.mobTabs.scrollLeft=Math.max(0,n)}}else e.mobTabs.innerHTML=``}if(!t){Z(!1);return}let i=U.subQuery.trim().toLowerCase(),a=!i;if(i){let t=U.subItems.filter(e=>e.label.toLowerCase().includes(i));e.subList.innerHTML=t.length===0?`<div class="st-ws-sub-empty">没有匹配项</div>`:t.map(e=>rl(e,{canDrag:!1,isHiddenSection:!!(e.hidden||e.groupHidden)})).join(``);return}let o=[],s=null;for(let e of n)e.pinnedTop?(o.push({type:`pinned`,item:e}),s=null):e.kind===`anchor-sub`&&s?s.subs.push(e):(s={type:`group`,primary:e,subs:[]},o.push(s));let c=o.map(e=>{if(e.type===`pinned`)return rl(e.item,{canDrag:!1,isHiddenSection:!1});let t=U.organizing&&a,n=e.subs.length>0?`<div class="st-ws-sub-children" data-parent-key="${L(e.primary.key)}">
                           ${e.subs.map(e=>rl(e,{canDrag:a,isHiddenSection:!1})).join(``)}
                       </div>`:``;return`
                <div class="st-ws-sub-group${e.subs.length>0?` has-subs`:``}"
                     data-group-key="${L(e.primary.key)}"
                     data-item-key="${L(e.primary.key)}"
                     data-drag-scope="primary"${t?` data-drag-item="1"`:``}>
                    ${rl(e.primary,{canDrag:a,isHiddenSection:!1})}
                    ${n}
                </div>`}).join(``);if(r.length>0){let e=r.filter(e=>!e.groupHidden).length,t=U.hiddenSecOpen||U.organizing;c+=`
            <div class="st-ws-hidden-sec${t?` is-open`:``}">
                <button type="button" class="st-ws-hidden-head" data-act="toggle-hidden-sec" aria-expanded="${t?`true`:`false`}">
                    <i class="fa-solid fa-chevron-right st-ws-hidden-arrow"></i>
                    <span>已隐藏</span>
                    <em class="st-ws-hidden-cnt">${e}</em>
                </button>
                <div class="st-ws-hidden-body"${t?``:` hidden`}>
                    ${r.map(e=>rl(e,{canDrag:!1,isHiddenSection:!0})).join(``)}
                </div>
            </div>`}e.subList.innerHTML=c||`<div class="st-ws-sub-empty">暂无目录项</div>`}function al(e){let t=U.subItems.find(t=>t.id===e);t&&!t.pinnedTop&&(ie({moduleId:U.activeModule,itemKey:t.key,label:t.label,kind:t.kind,parentKey:t.parentKey||``}),uc(),$())}function ol(e){let t=U.subItems.find(t=>t.id===e);if(!t||t.pinnedTop||t.groupHidden)return;let n=!t.hidden;ue(U.activeModule,t.key,n),n||ac(t),oc({preserveScroll:!0})}function sl(e){if(e===`fav`)return ot().map(e=>e.key);if(e===`primary`)return U.subItems.filter(e=>!e.pinnedTop&&!e.hidden&&!e.groupHidden&&e.kind!==`anchor-sub`).map(e=>e.key);if(e.startsWith(`sub:`)){let t=e.slice(4);return U.subItems.filter(e=>!e.hidden&&!e.groupHidden&&e.kind===`anchor-sub`&&e.parentKey===t).map(e=>e.key)}return[]}function cl(e,t){if(e===`fav`){c(t),il();return}let n=[],r=new Map,i=[];for(let e of U.subItems)e.pinnedTop||e.hidden||e.groupHidden||(e.kind===`anchor-sub`?(r.has(e.parentKey)||r.set(e.parentKey,[]),r.get(e.parentKey).push(e.key)):i.push(e.key));let a=e===`primary`?t:i;for(let i of a){n.push(i);let a=e===`sub:${i}`?t:r.get(i)||[];for(let e of a)n.push(e)}f(U.activeModule,n),oc({preserveScroll:!0})}function ll(e,t,n){let r=sl(e),i=r.indexOf(t),a=i+n;if(i<0||a<0||a>=r.length)return;let o=[...r],[s]=o.splice(i,1);o.splice(a,0,s),cl(e,o)}function ul(e,t,n){Q();let r=U.activeModule===d,i=e.dataset.favKey||``,a=e.dataset.subId||``,o=e.dataset.dragScope||``,s=e.dataset.itemKey||``,c=null;if(!r&&(!(c=U.subItems.find(e=>e.id===a))||c.pinnedTop))return;let u=!U.subQuery.trim()&&!(c?.hidden||c?.groupHidden)?sl(o):[],f=u.indexOf(s),p=f>0,m=f>=0&&f<u.length-1,h=[];if(r)h.push({act:`ctx-unfav`,icon:`fa-solid fa-minus`,label:`移出收藏`}),p&&h.push({act:`ctx-up`,icon:`fa-solid fa-arrow-up`,label:`上移`}),m&&h.push({act:`ctx-down`,icon:`fa-solid fa-arrow-down`,label:`下移`}),h.push({act:`ctx-org`,icon:U.organizing?`fa-solid fa-check`:`fa-solid fa-sort`,label:U.organizing?`完成整理`:`整理和排序`});else{let e=l(U.activeModule,c.key);h.push({act:`ctx-fav`,icon:e?`fa-solid fa-star`:`fa-regular fa-star`,label:e?`取消收藏`:`添加到收藏`}),p&&h.push({act:`ctx-up`,icon:`fa-solid fa-arrow-up`,label:`上移`}),m&&h.push({act:`ctx-down`,icon:`fa-solid fa-arrow-down`,label:`下移`}),c.groupHidden||h.push({act:`ctx-hide`,icon:c.hidden?`fa-regular fa-eye`:`fa-regular fa-eye-slash`,label:c.hidden?`恢复显示`:`隐藏并移至底部`}),h.push({act:`ctx-org`,icon:U.organizing?`fa-solid fa-check`:`fa-solid fa-sort`,label:U.organizing?`完成整理`:`整理和排序`})}let g=document.createElement(`div`);g.className=`st-ws-ctx-menu st-shell-root`,g.setAttribute(`role`,`menu`),g.innerHTML=h.map(e=>`
            <button type="button" class="st-ws-ctx-item" data-ctx-act="${e.act}" role="menuitem">
                <i class="${e.icon}"></i>
                <span>${L(e.label)}</span>
            </button>`).join(``),U.root.appendChild(g),U.ctxMenuEl=g;let ee=window.innerWidth,_=window.innerHeight,v=g.getBoundingClientRect(),y=Math.max(8,Math.min(t,ee-v.width-8)),b=Math.max(8,Math.min(n,_-v.height-8));g.style.left=`${y}px`,g.style.top=`${b}px`,g.addEventListener(`click`,e=>{let t=e.target.closest(`[data-ctx-act]`);if(!t)return;let n=t.dataset.ctxAct;Q(),n===`ctx-fav`?al(a):n===`ctx-unfav`?lu(i):n===`ctx-hide`?ol(a):n===`ctx-up`?ll(o,s,-1):n===`ctx-down`?ll(o,s,1):n===`ctx-org`&&tl(!U.organizing)})}function dl(e){e.addEventListener(`pointerdown`,t=>{if(!U.organizing||U.subQuery.trim()||t.pointerType===`mouse`&&t.button!==0||t.target.closest?.(`.st-ws-row-act, .st-ws-hidden-sec`))return;let n=t.target.closest?.(`.st-ws-sub-row`);if(!n||n.classList.contains(`is-pinned`)||n.classList.contains(`is-hidden-item`))return;let r=n.dataset.dragScope||``;if(!r)return;let i=null,a=null;if(r===`fav`?(i=n,a=e):r===`primary`?(i=n.closest(`.st-ws-sub-group`),a=e):r.startsWith(`sub:`)&&(i=n,a=n.closest(`.st-ws-sub-children`)),!I(i)||!I(a)||!i.dataset.itemKey)return;let o=[...a.children].filter(e=>I(e)&&e.dataset.dragItem===`1`&&e.dataset.dragScope===r);if(o.length<2)return;let s=t.clientX,c=t.clientY,l=t.pointerType!==`mouse`,u=r.startsWith(`sub:`)?a.closest(`.st-ws-sub-group`):null,d=!1,f=!1,p=0,m=0,h=c,g=0,ee=0,_=0,v=null,y=null,b=e=>{d&&e.preventDefault()},x=e=>{if(!y)return;let t=e-g+_/2,n=[...a.children].filter(e=>I(e)&&e!==i&&e!==y&&e.dataset.dragItem===`1`&&e.dataset.dragScope===r);if(n.length===0)return;for(let e of n){let n=e.getBoundingClientRect();if(t<n.top+n.height/2){y.nextElementSibling!==e&&a.insertBefore(y,e);return}}let o=n[n.length-1];o.nextElementSibling!==y&&a.insertBefore(y,o.nextElementSibling)},S=()=>{if(m=0,!d||f)return;let t=e.getBoundingClientRect(),n=0;if(h<t.top+36?n=-Math.ceil((t.top+36-h)/36*9):h>t.bottom-36&&(n=Math.ceil((h-(t.bottom-36))/36*9)),n!==0){let t=e.scrollTop;e.scrollTop+=n,e.scrollTop!==t&&x(h)}m=requestAnimationFrame(S)},te=t=>{if(d||f)return;d=!0,Q();let n=i.getBoundingClientRect();g=t-n.top,ee=n.top,_=n.height,y=document.createElement(`div`),y.className=`st-ws-drag-placeholder${r.startsWith(`sub:`)?` is-sub`:``}`,y.style.height=`${Math.max(30,Math.round(n.height))}px`,v=i.cloneNode(!0),v.classList.add(`st-ws-drag-ghost`),v.style.left=`${Math.round(n.left)}px`,v.style.top=`${Math.round(n.top)}px`,v.style.width=`${Math.round(n.width)}px`,v.style.height=`${Math.round(n.height)}px`,U.root.appendChild(v),a.insertBefore(y,i),i.classList.add(`is-drag-source-hidden`),e.classList.add(`is-drag-sorting`),u?.classList.add(`is-sub-sorting`);try{window.getSelection?.()?.removeAllRanges?.()}catch{}m=requestAnimationFrame(S)},C=t=>{if(f||(f=!0,clearTimeout(p),m&&=(cancelAnimationFrame(m),0),window.removeEventListener(`pointermove`,ne),window.removeEventListener(`pointerup`,w),window.removeEventListener(`pointercancel`,T),window.removeEventListener(`touchmove`,b,{passive:!1}),!d)||(U.suppressSubClickUntil=Date.now()+260,v?.remove(),v=null,e.classList.remove(`is-drag-sorting`),u?.classList.remove(`is-sub-sorting`),i.classList.remove(`is-drag-source-hidden`),y?.parentElement===a&&(t&&a.insertBefore(i,y),y.remove()),y=null,!t))return;let n=[...a.children].filter(e=>I(e)&&e.dataset.dragItem===`1`&&e.dataset.dragScope===r).map(e=>e.dataset.itemKey).filter(Boolean),s=o.map(e=>e.dataset.itemKey).filter(Boolean);n.length===s.length&&n.some((e,t)=>e!==s[t])&&cl(r,n)},ne=e=>{if(h=e.clientY,!d){let t=Math.hypot(e.clientX-s,e.clientY-c);if(l){t>10&&C(!1);return}if(t>=5)te(e.clientY);else return}if(v){let t=e.clientY-g-ee;v.style.transform=`translate3d(0, ${Math.round(t)}px, 0)`}x(e.clientY)},w=()=>C(!0),T=()=>C(!1);l&&(p=window.setTimeout(()=>te(h),160),window.addEventListener(`touchmove`,b,{passive:!1})),window.addEventListener(`pointermove`,ne),window.addEventListener(`pointerup`,w),window.addEventListener(`pointercancel`,T)})}function eu(e){let t=W(e),n=document.getElementById(e)?.querySelector(`:scope > .drawer-content`);if(!I(n))return[];let r=globalThis.__TAURITAVERN_PANEL_RUNTIME__,i=n.dataset?.ttRuntimeSlotId,a=!!(n.isConnected&&i&&r&&U.hosted?.drawerId!==e&&!n.classList.contains(`openDrawer`));if(a)try{r.setVisible?.(i,!0),r.reconcile?.()}catch{}try{let r=ls(e,n,t.mode,!1);return g(e,r).filter(e=>!e.pinnedTop)}finally{if(a)try{r.setVisible?.(i,!1),r.reconcile?.()}catch{}}}function tu(){let e=U.getQuickTools?.()||{tt:[],community:[],topbar:[]},t=[];e.tt.length>0&&t.push({title:`TT 快捷工具`,items:e.tt.map(e=>({moduleId:`st-quick-tt`,itemKey:`qt:tt:${e.key}`,label:e.label,subLabel:`TauriTavern 工具`,icon:e.icon||`fa-solid fa-bolt`,kind:`quick-tool`,toolSource:`tt`,rawToolKey:e.key}))}),e.community.length>0&&t.push({title:`插件快捷菜单`,items:e.community.map(e=>({moduleId:`st-quick-community`,itemKey:`qt:community:${e.key}`,label:e.label,subLabel:`扩展快捷菜单`,icon:e.icon||`fa-solid fa-wand-magic-sparkles`,kind:`quick-tool`,toolSource:`community`,rawToolKey:e.key}))}),e.topbar.length>0&&t.push({title:`第三方顶栏插件`,items:e.topbar.map(e=>({moduleId:`st-quick-topbar`,itemKey:`qt:topbar:${e.key}`,label:e.label,subLabel:`顶栏插件`,icon:e.icon||`fa-solid fa-puzzle-piece`,kind:`quick-tool`,toolSource:`topbar`,rawToolKey:e.key}))}),t.push({title:`快捷入口`,items:[{moduleId:`st-ui-settings`,itemKey:`mod:st-ui-settings`,label:`界面设置（完整页）`,subLabel:`主题、书架、布局与实验项`,icon:`fa-solid fa-gear`,kind:`module`},{moduleId:`worldinfo`,itemKey:`mod:worldinfo`,label:`世界书工作室`,subLabel:`管理世界书与条目`,icon:`fa-solid fa-book-atlas`,kind:`module`}]});let n=[{id:`quick`,label:`TT / 插件 / 快捷`,icon:`fa-solid fa-bolt`,groups:t},{id:`st-ui-settings`,label:`界面设置`,icon:`fa-solid fa-gear`,groups:[{title:`界面设置分组`,items:function(){let e=document.createElement(`div`);return cr(e,{}),g(`st-ui-settings`,cs(e)).filter(e=>!e.pinnedTop)}().map(e=>({moduleId:`st-ui-settings`,itemKey:e.key,label:e.label,subLabel:e.kind===`anchor-sub`?`二级子项`:`设置卡片`,icon:`fa-solid fa-gear`,kind:e.kind,parentKey:e.parentKey||``}))}]}];for(let e of[{id:`extensions-settings-button`,label:`扩展程序`},{id:`user-settings-button`,label:`用户设置`},{id:`ai-config-button`,label:`AI 响应配置`},{id:`sys-settings-button`,label:`API 连接`},{id:`advanced-formatting-button`,label:`AI 回复格式化`}]){let t=eu(e.id);if(t.length===0)continue;let r=W(e.id);n.push({id:e.id,label:e.label,icon:r.icon,groups:[{title:`${e.label}分组`,items:t.map(t=>({moduleId:e.id,itemKey:t.key,label:t.label,subLabel:t.kind===`anchor-sub`?`二级子项`:e.label,icon:r.icon,kind:t.kind,parentKey:t.parentKey||``}))}]})}let r=[`backgrounds-button`,`persona-management-button`,`rightNavHolder`,`WI-SP-button`],i=[];for(let e of r){let t=eu(e);if(t.length===0)continue;let n=W(e);i.push({title:n.title,items:t.map(t=>({moduleId:e,itemKey:t.key,label:t.label,subLabel:t.kind===`anchor-sub`?`${n.title} · 子项`:n.title,icon:n.icon,kind:t.kind,parentKey:t.parentKey||``}))})}return i.length>0&&n.push({id:`others`,label:`其他设置`,icon:`fa-solid fa-ellipsis`,groups:i}),n}function nu(){co();let e=U.els?.stage;if(!e)return;U.favPickerOpen=!0,U.els.subTitle.textContent=r()>0?`添加收藏项`:`收藏`,e.classList.remove(`is-worldinfo`,`is-custom`,`is-tt-assistant`,`is-paged-mode`);let t=tu();t.some(e=>e.id===U.favPickerTab)||(U.favPickerTab=t[0]?.id||`quick`);let n=U.favPickerQuery.trim().toLowerCase(),i=t.find(e=>e.id===U.favPickerTab)||t[0],a=e=>{let t=n?e.items.filter(e=>e.label.toLowerCase().includes(n)||String(e.subLabel||``).toLowerCase().includes(n)):e.items;return t.length===0?``:`
            <div class="st-ws-fp-group">
                <div class="st-ws-fp-group-title">${L(e.title)}</div>
                <div class="st-ws-fp-grid">
                    ${t.map(e=>{let t=l(e.moduleId,e.itemKey),n=L(JSON.stringify({moduleId:e.moduleId,itemKey:e.itemKey,label:e.label,kind:e.kind,parentKey:e.parentKey||``,icon:e.icon||``,toolSource:e.toolSource||``}));return`
                            <button type="button" class="st-ws-fp-card${t?` is-faved`:``}${e.kind===`anchor-sub`?` is-sub`:``}" data-fp-toggle="${n}">
                                <i class="${L(e.icon)} st-ws-fp-ico" aria-hidden="true"></i>
                                <span class="st-ws-fp-info">
                                    <span class="st-ws-fp-name">${L(e.label)}</span>
                                    <span class="st-ws-fp-sub">${L(e.subLabel||``)}</span>
                                </span>
                                <span class="st-ws-fp-star"><i class="${t?`fa-solid`:`fa-regular`} fa-star"></i></span>
                            </button>`}).join(``)}
                </div>
            </div>`},o=n?t.flatMap(e=>e.groups.map(a)).filter(Boolean).join(``):(i?.groups||[]).map(a).filter(Boolean).join(``);e.innerHTML=`
        <div class="st-ws-fp-wrap">
            <div class="st-ws-fp-head">
                <div class="st-ws-fp-head-text">
                    <h3>选择要收藏的设置项与工具</h3>
                    <p>勾选后立即加入左侧「收藏」列表，随时直达；不需要时可在「界面设置」关闭收藏栏。</p>
                </div>
                <input type="search" class="st-ws-fp-search" placeholder="搜索可收藏的设置、扩展或工具…" value="${L(U.favPickerQuery)}" autocomplete="off" spellcheck="false">
            </div>
            <div class="st-ws-fp-tabs" role="tablist">
                ${t.map(e=>`
                    <button type="button" class="st-ws-fp-tab${!n&&e.id===U.favPickerTab?` is-active`:``}" data-fp-tab="${L(e.id)}" role="tab">
                        <i class="${L(e.icon)}" aria-hidden="true"></i>
                        <span>${L(e.label)}</span>
                    </button>`).join(``)}
            </div>
            <div class="st-ws-fp-body">
                ${o||`<div class="st-ws-sub-empty">没有找到匹配的可收藏项</div>`}
            </div>
        </div>`;let s=e.querySelector(`.st-ws-fp-search`);s&&s.addEventListener(`input`,()=>{U.favPickerQuery=s.value;let e=s.selectionStart??s.value.length;nu();let t=U.els?.stage?.querySelector(`.st-ws-fp-search`);if(t){t.focus();try{t.setSelectionRange(e,e)}catch{}}}),il(),K()}function ru(e){co();let t=U.els?.stage;if(!t)return;t.classList.remove(`is-worldinfo`,`is-custom`,`is-tt-assistant`,`is-paged-mode`);let n=W(e.moduleId),r=e.icon||n.icon||`fa-solid fa-bolt`,i=e.itemKey.replace(/^qt:(tt|community|topbar):/,``),a=e.kind===`module`&&e.moduleId===`worldinfo`;t.innerHTML=`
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
        </div>`,K()}function iu(e){let t=U.els?.stage;if(!t)return null;let n=W(e.moduleId),r=t.querySelector(`:scope > .st-ws-fav-banner`);return r||(r=document.createElement(`div`),r.className=`st-ws-fav-banner`,t.prepend(r)),r.innerHTML=`
        <span class="st-ws-fav-origin">
            <i class="${L(n.icon)}" aria-hidden="true"></i>
            <span>来自 ${L(n.title)}</span>
        </span>
        <button type="button" class="st-btn st-btn-ghost st-ws-fav-goto" data-act="fav-goto-mod" data-mod-id="${L(e.moduleId)}" data-item-key="${L(e.itemKey)}">
            <span>查看完整页面</span>
            <i class="fa-solid fa-arrow-right"></i>
        </button>`,r}function au(e){let t=U.els?.stage;if(!t)return;let n=W(e.moduleId),r=t.querySelector(`:scope > .st-ws-fav-missing`);r||(r=document.createElement(`div`),r.className=`st-ws-fav-missing`,t.appendChild(r)),r.innerHTML=`
        <p>当前未找到「${L(e.label)}」，所属扩展可能未启用或当前模式下暂不显示。</p>
        <div class="st-ws-fav-empty-acts">
            <button type="button" class="st-btn st-btn-ghost" data-act="fav-goto-mod" data-mod-id="${L(e.moduleId)}" data-item-key="${L(e.itemKey)}">
                <i class="${L(n.icon)}"></i><span>前往${L(n.title)}</span>
            </button>
            <button type="button" class="st-btn st-btn-ghost" data-act="remove-fav" data-fav-key="${L(e.key)}">
                <i class="fa-solid fa-minus"></i><span>移出收藏</span>
            </button>
        </div>`}function ou(e){let t=W(e).mode,n=document.getElementById(e),r=n?.querySelector(`:scope > .drawer-content`),i=n?.querySelector(`:scope > .drawer-toggle .drawer-icon`);if(!r)return null;let a=r.classList.contains(`pinnedOpen`);return U.hosted={drawerId:e,node:r,origParent:r.parentElement,origNextSibling:r.nextSibling,iconEl:i,wasPinned:a,mode:t},U.els.stage.appendChild(r),r.classList.add(`pinnedOpen`,`st-ws-hosted`),na(r,!0),ta(r,!0),t===`extensions`?(r.classList.add(`st-ws-mode-ext`),X(r,e),cc(r)):t===`user-settings`?(r.classList.add(`st-ws-mode-user-settings`),X(r,e)):t===`formatting`?(r.classList.add(`st-ws-mode-formatting`),r.dataset.ttAssistant===`assistant`&&ds(r,!1),X(r,e)):t===`ai-config`?(r.classList.add(`st-ws-mode-ai-config`),X(r,e)):(r.classList.add(`st-ws-mode-flat`),X(r,e)),r}function su(e,t,n,r){let i=U.els?.stage;if(!i||!e||!n)return;sa(),i.classList.add(`is-paged-mode`);let a=J(n.el);ua(a);let o=e=>I(e)&&(e.matches(`.inline-drawer, details, .st-ws-sec-block, .st-set-card`)||e.id===`completion_prompt_manager`||!e.matches(`h3, h4, .standoutHeader, .title_restorable`)),s=a,c=!1;if(n.kind===`anchor-sub`&&!o(a)){let e=r.indexOf(n);for(let t=e-1;t>=0;t--)if(r[t].kind!==`anchor-sub`){s=J(r[t].el),c=!0;break}}if(I(s)&&s!==e&&e.contains(s)){if(o(s))ca(e,s);else for(let t of e.querySelectorAll(`.inline-drawer, details, .st-ws-sec-block, #completion_prompt_manager`))I(t)&&!t.contains(s)&&t.classList.add(`st-ws-paged-hidden`);let t=s.classList.contains(`inline-drawer`)?s:s.querySelector(`:scope > .inline-drawer`)||s.querySelector(`.inline-drawer`);I(t)&&!s.classList.contains(`st-ws-sec-block`)&&H(t,!0)}if(c&&I(a)&&a!==e){let e=i.getBoundingClientRect(),t=ao(a);i.scrollTop=Math.max(0,i.scrollTop+(t.top-e.top)-18)}else i.scrollTop=0}function cu(e,{preserveHosted:t=!1}={}){let n=ot();if(n.length===0){U.activeFavKey=null,nu();return}U.favPickerOpen=!1;let r=n.find(t=>t.key===e)||n[0];if(U.activeFavKey=r.key,U.els.subTitle.textContent=r.label,nl(),U.els.subList)for(let e of U.els.subList.querySelectorAll(`.st-ws-sub-row[data-fav-key]`)){let t=e.dataset.favKey===r.key;e.classList.toggle(`is-active`,t),e.querySelector(`.st-ws-sub-item`)?.classList.toggle(`is-active`,t)}if(U.els.mobTabs)for(let e of U.els.mobTabs.querySelectorAll(`.st-ws-mob-tab[data-fav-key]`))e.classList.toggle(`is-active`,e.dataset.favKey===r.key);let i=U.els.stage;if(U.els?.stage?.querySelector(`:scope > .st-ws-fav-missing`)?.remove(),r.kind===`quick-tool`||r.kind===`module`&&r.moduleId===`worldinfo`){ru(r);return}if(r.moduleId===`st-ui-settings`){co(),i.classList.add(`is-custom`),iu(r);let e=document.createElement(`div`);e.className=`st-ws-fav-custom-host`,i.appendChild(e);let t=r.kind===`module`,n=()=>{if(t){i.scrollTop=0;return}let n=g(`st-ui-settings`,cs(e)),a=n.find(e=>e.key===r.itemKey)||n.find(e=>e.label.toLowerCase()===r.label.toLowerCase());if(!a){e.classList.add(`st-ws-paged-hidden`),au(r);return}re(r.moduleId,r.itemKey,a.label);let o=a.el?.closest?.(`.st-set-card`)||a.el;for(let t of e.querySelectorAll(`.st-set-card`))t.classList.toggle(`st-ws-paged-hidden`,t!==o);if(a.kind===`anchor-sub`&&I(a.el)){let e=i.getBoundingClientRect(),t=ao(a.el);i.scrollTop=Math.max(0,i.scrollTop+(t.top-e.top)-18)}else i.scrollTop=0};cr(e,{onSkinChange:()=>U.onSkinChange?.(),onRerender:n,onClearLocalCache:si}),n(),K();return}if(i.classList.remove(`is-custom`,`is-worldinfo`,`is-tt-assistant`),t&&U.hosted?.drawerId===r.moduleId&&U.hosted.node?.isConnected)iu(r),sa(),U.hosted.mode===`extensions`&&X(U.hosted.node,r.moduleId,{onlyNew:!0});else{if(co(),iu(r),!ou(r.moduleId)){au(r),K();return}r.moduleId===`WI-SP-button`&&P()}let a=U.hosted.node,o=U.hosted.mode,s=g(r.moduleId,ls(r.moduleId,a,o,!0)),c=s.find(e=>e.key===r.itemKey)||s.find(e=>e.label.toLowerCase()===r.label.toLowerCase());c?(re(r.moduleId,r.itemKey,c.label),su(a,o,c,s),K()):(a.classList.add(`st-ws-paged-hidden`),au(r),K())}function lu(e){if(!e)return;let t=ot().findIndex(t=>t.key===e);D(e),uc();let n=ot();n.length===0?(U.activeFavKey=null,U.organizing=!1,nu()):U.favPickerOpen?nu():U.activeFavKey===e?(U.activeFavKey=(n[Math.min(t,n.length-1)]||n[0]).key,il(),cu(U.activeFavKey)):il()}function uu(e={}){Z(!1),U.els.head.hidden=!1,U.favPickerQuery=``;let t=ot();if(t.length===0||e.openPicker){U.activeFavKey=t[0]?.key??null,nu();return}U.favPickerOpen=!1;let n=(e.favKey&&t.some(t=>t.key===e.favKey)?e.favKey:null)||(U.activeFavKey&&t.some(e=>e.key===U.activeFavKey)?U.activeFavKey:null)||t[0].key;U.activeFavKey=n,il(),cu(n)}function du(e,t){for(let n=t.length-1;n>=0;n--){let r=t[n];if(r.el&&(r.el===e||r.el.contains(e)))return r.kind===`anchor-sub`?{outline:t.slice(0,n).reverse().find(e=>e.kind!==`anchor-sub`)?.label||r.label,subOutline:r.label}:{outline:r.label,subOutline:``}}for(let n=t.length-1;n>=0;n--){let r=t[n];if(r.el&&r.kind!==`anchor-top`&&r.el.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_FOLLOWING)return r.kind===`anchor-sub`?{outline:t.slice(0,n).reverse().find(e=>e.kind!==`anchor-sub`)?.label||r.label,subOutline:r.label}:{outline:r.label,subOutline:``}}return{outline:t[0]?.label||``,subOutline:``}}function ed(){let e=W(`st-ui-settings`),t=document.createElement(`div`);cr(t,{});let n=[{moduleId:`st-ui-settings`,moduleTitle:e.title,moduleIcon:e.icon,outlineTitle:e.title,subOutlineTitle:``,title:e.title,desc:ei[`st-ui-settings`]||``,level:`module`,targetId:``,targetText:e.title,outlineText:``}];for(let r of t.querySelectorAll(`.st-set-card`)){let t=so(r,``);t&&n.push({moduleId:`st-ui-settings`,moduleTitle:e.title,moduleIcon:e.icon,outlineTitle:t,subOutlineTitle:``,title:t,desc:Y(r.querySelector(`.st-set-card-desc`),80),level:`outline`,targetId:``,targetText:t,outlineText:t});let i=``;for(let a of r.querySelectorAll(`.st-set-subhead, .st-set-row`)){if(a.classList.contains(`st-set-subhead`)){(i=Y(a,40))&&n.push({moduleId:`st-ui-settings`,moduleTitle:e.title,moduleIcon:e.icon,outlineTitle:t,subOutlineTitle:i,title:i,desc:`${e.title} · ${t}`,level:`sub-outline`,targetId:``,targetText:i,outlineText:i});continue}let r=Y(a.querySelector(`.st-set-row-t`),48),o=Y(a.querySelector(`.st-set-row-s`),90);r&&n.push({moduleId:`st-ui-settings`,moduleTitle:e.title,moduleIcon:e.icon,outlineTitle:t,subOutlineTitle:i,title:r,desc:o,level:`setting`,targetId:``,targetText:r,outlineText:i||t})}}return n}function td(e){let t=W(e),n=[{moduleId:e,moduleTitle:t.title,moduleIcon:t.icon,outlineTitle:t.title,subOutlineTitle:``,title:t.title,desc:ei[e]||``,level:`module`,targetId:``,targetText:t.title,outlineText:``}],r=document.getElementById(e)?.querySelector(`:scope > .drawer-content`);if(!I(r))return n;let i=globalThis.__TAURITAVERN_PANEL_RUNTIME__,a=r.dataset?.ttRuntimeSlotId,o=!!(r.isConnected&&a&&i&&U.hosted?.drawerId!==e&&!r.classList.contains(`openDrawer`));if(o)try{i.setVisible?.(a,!0),i.reconcile?.()}catch{}try{let i=ls(e,r,t.mode,!1),a=new Set,o=e=>{let t=`${e.level}::${e.title.toLowerCase()}::${e.outlineTitle.toLowerCase()}`;a.has(t)||(a.add(t),n.push(e))};for(let n of i){if(!n.label||n.id===`__top__`)continue;let r=du(n.el,i),a=n.kind===`anchor-sub`;o({moduleId:e,moduleTitle:t.title,moduleIcon:t.icon,outlineTitle:a?r.outline||t.title:n.label,subOutlineTitle:a?n.label:``,title:n.label,desc:a?`${t.title} · ${r.outline}`:t.title,level:a?`sub-outline`:`outline`,targetId:n.el?.id||``,targetText:n.label,outlineText:n.label})}let s=r.querySelectorAll(`label.checkbox_label, label[for], .range-block-title, .inline-drawer-toggle, h3, h4, summary, select[id], .menu_button[id], button[id], input[placeholder]`);for(let n of s){if(!I(n)||io(n)||n.closest(`.popup, dialog`))continue;let a=``,s=n.id||``;if(M(n,`SELECT`)){let e=n.getAttribute(`aria-labelledby`),t=e?document.getElementById(e):null;a=t?Y(t,48):n.getAttribute(`title`)||``}else M(n,`INPUT`)?a=n.getAttribute(`placeholder`)||n.getAttribute(`aria-label`)||n.getAttribute(`title`)||``:(a=Y(n,48),!s&&M(n,`LABEL`)&&n.htmlFor&&(s=n.htmlFor));if(!(a=String(a||``).trim())||a.length<2||/^[\d\s.%+\-/*]+$/.test(a))continue;let c=du(n,i),l=M(n,`LABEL`)&&n.htmlFor?r.querySelector(`[data-for="${CSS.escape(n.htmlFor)}"]`):null,u=l?Y(l,90):``;o({moduleId:e,moduleTitle:t.title,moduleIcon:t.icon,outlineTitle:c.outline||t.title,subOutlineTitle:c.subOutline||``,title:a,desc:u,level:`setting`,targetId:s,targetText:a,outlineText:c.subOutline||c.outline||``})}}finally{if(o)try{i.setVisible?.(a,!1),i.reconcile?.()}catch{}}return n}function nd(){let e=[],t=ia();for(let n of t){if(n.id===`st-ws-favorites`)continue;if(ii.has(n.id)){e.push(...ii.get(n.id));continue}let t;n.id===`worldinfo`?(t=[{moduleId:`worldinfo`,moduleTitle:n.title,moduleIcon:n.icon,outlineTitle:n.title,subOutlineTitle:``,title:n.title,desc:ei.worldinfo,level:`module`,targetId:``,targetText:n.title,outlineText:``}],document.getElementById(`WI-SP-button`)&&t.push(...td(`WI-SP-button`))):t=n.id===`st-ui-settings`?ed():td(n.id),ii.set(n.id,t),e.push(...t)}return e}function rd(e,t=12){let n=String(e??``).trim().toLowerCase();if(!n)return[];let r=n.split(/\s+/).filter(Boolean);if(r.length===0)return[];let i=nd(),a=[],o=new Set;for(let e of i){let t=e.title.toLowerCase(),i=`${e.outlineTitle} ${e.subOutlineTitle}`.toLowerCase(),s=e.moduleTitle.toLowerCase(),c=`${t} ${i} ${s} ${(e.desc||``).toLowerCase()}`;if(!r.every(e=>c.includes(e)))continue;let l=`${e.moduleId}::${t}::${e.outlineTitle.toLowerCase()}`;if(o.has(l))continue;o.add(l);let u=0;t===n?u+=160:t.startsWith(n)?u+=110:t.includes(n)?u+=80:r.every(e=>t.includes(e))?u+=55:i.includes(n)||s.includes(n)?u+=35:u+=15,e.level===`module`?u+=28:e.level===`outline`?u+=20:e.level===`sub-outline`&&(u+=14),a.push({item:e,score:u})}return a.sort((e,t)=>t.score-e.score||e.item.title.length-t.item.title.length),a.slice(0,t).map(e=>e.item)}function id(e,t){if(!t||!e)return null;if(t.targetId){let n=document.getElementById(t.targetId);if(n&&e.contains(n))return n}let n=String(t.targetText||``).trim().toLowerCase();if(!n)return null;let r=e.querySelectorAll(`.st-set-row, .st-set-card-h, .st-set-subhead, .inline-drawer-toggle, .standoutHeader, .title_restorable, h3, h4, summary, label.checkbox_label, label[for], .range-block-title, .menu_button, button, select[aria-labelledby]`),i=null;for(let e of r){if(!I(e)||io(e))continue;let t=(e.classList.contains(`st-set-row`)?Y(e.querySelector(`.st-set-row-t`),60):Y(e,60)).toLowerCase();if(t){if(t===n)return e;!i&&t.includes(n)&&(i=e)}}return i}function ad(e){if(!U.mounted||!U.els?.stage||!e)return!1;let t=U.els.stage,n=U.hosted?.node;if(n?.id===`AdvancedFormatting`&&n.classList.contains(`st-ws-mode-tt-assistant`)&&(String(e.outlineText||e.targetText).includes(`应用助手`)||(ds(n,!1),X(n,U.activeModule),sc())),e.level===`outline`||e.level===`sub-outline`){let t=String(e.targetText||e.outlineText||``).toLowerCase(),n=U.subItems.find(e=>e.label.toLowerCase()===t)||U.subItems.find(e=>e.label.toLowerCase().includes(t));if(n)return ec(n.id),!0}let r=id(t,e);if(!r&&e.outlineText){let t=U.subItems.find(t=>t.label.toLowerCase()===e.outlineText.toLowerCase());if(t)return ec(t.id),!0}if(!r)return!1;ua(r);let i=J(r.closest(`.st-set-row, .range-block, .inline-drawer-toggle, .title_restorable, .standoutHeader`)||r),a=U.subItems.find(e=>e.el&&(e.el===i||e.el.contains(i)))||U.subItems.find(t=>e.outlineText&&t.label.toLowerCase()===e.outlineText.toLowerCase())||U.subItems[0];oa()===`paged`&&a&&da(a.id),a&&us(a.id,{scrollSidebar:!0,scrollMobTabs:!0}),K(),U.scrollSpyLockUntil=Date.now()+650;let o=t.getBoundingClientRect(),s=ao(i),c=Math.max(0,t.scrollTop+(s.top-o.top)-24);return t.scrollTo({top:c,behavior:`smooth`}),i.classList.remove(`st-ws-anchor-flash`),i.offsetWidth,i.classList.add(`st-ws-anchor-flash`),window.setTimeout(()=>i?.classList?.remove(`st-ws-anchor-flash`),1100),!0}function od(){if(document.body.classList.contains(`st-shelf-open`))return``;let e=le();if(!e)return``;let t=Number(e.characterId),n=Number.isInteger(t)&&t>=0?e.characters?.[t]:null,r=String(n?.data?.extensions?.world??``).trim();if(r)return r;let i=String(e.chatMetadata?.world_info??``).trim();if(i)return i;let a=n?.avatar?String(n.avatar).replace(/\.[^.]+$/,``):``,o=e.worldInfo?.charLore;if(a&&Array.isArray(o)){let e=o.find(e=>e?.name===a),t=Array.isArray(e?.extraBooks)?String(e.extraBooks[0]??``).trim():``;if(t)return t}return``}function sd(e,t={}){if(!U.mounted||e!==`st-ws-favorites`&&e!==`worldinfo`&&e!==`st-ui-settings`&&!s.has(e))return;if(U.activeModule===e&&!t.forceOpen&&!t.bookName&&!t.target&&!t.favKey&&!t.focusKey){ud();return}if(Q(),U.organizing=!1,U.hiddenSecOpen=!1,U.favPickerOpen=!1,e===`WI-SP-button`){if(co(),document.body.classList.add(`st-ws-open`),et(),ea(),U.root.classList.add(`is-open`),U.root.setAttribute(`aria-hidden`,`false`),cd(t),t.focusKey){let e=U.subItems.find(e=>e.key===t.focusKey);e&&ec(e.id)}else t.target&&window.setTimeout(()=>ad(t.target),40);return}co(),U.activeModule=e;let n=W(e);if(U.els.modTitle.textContent=n.title,U.els.subTitle.textContent=n.title,U.els.subSearch.value=``,U.subQuery=``,G(!1),document.body.classList.add(`st-ws-open`),et(),ea(),U.root.classList.add(`is-open`),U.root.setAttribute(`aria-hidden`,`false`),e===`st-ws-favorites`)uu(t),Z(el(d,t));else if(e===`worldinfo`){U.els.subCol.hidden=!0,U.els.subToggle&&(U.els.subToggle.hidden=!0),U.els.mobTabsWrap&&(U.els.mobTabsWrap.hidden=!0),U.els.layoutToggle&&(U.els.layoutToggle.hidden=!0),U.els.head.classList.remove(`has-mob-tabs`),Z(!1),U.els.head.hidden=!0,U.els.stage.classList.add(`is-worldinfo`);let e=t.bookName||od();U.onMountWorldInfo?.(U.els.stage,{bookName:e,onOpenLegacy:()=>cd(),onClose:()=>ud()})}else if(e===`st-ui-settings`){Z(!1),U.els.head.hidden=!1,U.els.stage.classList.add(`is-custom`);let e=()=>{let e=U.activeSubId;U.subItems=g(`st-ui-settings`,cs(U.els.stage)),ic(),U.activeSubId=U.subItems.some(t=>t.id===e)?e:U.subItems.find(e=>!e.hidden&&!e.groupHidden)?.id??U.subItems[0]?.id??null,$(),da(U.activeSubId)};cr(U.els.stage,{onSkinChange:()=>U.onSkinChange?.(),onRerender:e,onClearLocalCache:si}),e(),U.els.stage.scrollTop=0,Z(el(`st-ui-settings`,t))}else Z(!1),U.els.head.hidden=!1,ld(e,n.mode),Z(el(e,t));if(uc(),K(),t.focusKey&&e!==`worldinfo`&&e!==`st-ws-favorites`){let e=U.subItems.find(e=>e.key===t.focusKey);e&&window.setTimeout(()=>ec(e.id),20)}else t.target&&e!==`worldinfo`&&e!==`st-ws-favorites`&&window.setTimeout(()=>ad(t.target),30);U.onStateChange?.(U.activeModule)}function cd(e={}){co(),U.activeModule=`WI-SP-button`,U.els.head.hidden=!1,U.els.modTitle.textContent=`世界书 · 全局设置`,U.els.subTitle.textContent=`世界书 · 全局设置`,ld(`WI-SP-button`,`generic`),Z(el(`WI-SP-button`,e)),P(),uc(),U.onStateChange?.(`worldinfo`)}function ld(e,t){let n=document.getElementById(e),r=n?.querySelector(`:scope > .drawer-content`),i=n?.querySelector(`:scope > .drawer-toggle .drawer-icon`);if(!r)return;let a=r.classList.contains(`pinnedOpen`);U.hosted={drawerId:e,node:r,origParent:r.parentElement,origNextSibling:r.nextSibling,iconEl:i,wasPinned:a,mode:t},U.els.stage.appendChild(r),r.classList.add(`pinnedOpen`,`st-ws-hosted`),na(r,!0),ta(r,!0),i&&(i.classList.remove(`closedIcon`),i.classList.add(`openIcon`));let o=[];t===`extensions`?(r.classList.add(`st-ws-mode-ext`),X(r,U.activeModule),o=as(r),cc(r)):t===`user-settings`?(r.classList.add(`st-ws-mode-user-settings`),X(r,U.activeModule),o=ns(r)):t===`formatting`?(r.querySelector(`:scope > #tt-assistant`)?ds(r,!0):(r.classList.add(`st-ws-mode-formatting`),X(r,U.activeModule)),o=rs(r)):t===`ai-config`?(r.classList.add(`st-ws-mode-ai-config`),X(r,U.activeModule),o=is(r)):t===`generic`?(r.classList.add(`st-ws-mode-flat`),X(r,U.activeModule),o=ss(r,W(U.activeModule).title)):(r.classList.add(`st-ws-mode-flat`),o=[]),U.subItems=g(U.activeModule,o),ic(),U.activeSubId=U.subItems.find(e=>!e.hidden&&!e.groupHidden)?.id??U.subItems[0]?.id??null,$(),da(U.activeSubId),K(),U.els.stage.scrollTop=0,ii.delete(U.activeModule),r.id===`right-nav-panel`&&r.querySelector(`#rm_print_characters_block`)?.dispatchEvent(new Event(`scroll`))}function ud(){U.mounted&&U.activeModule&&(Q(),U.organizing=!1,Z(!1),on(),G(!1),co(),U.activeModule=null,document.body.classList.remove(`st-ws-open`),et(),U.root.classList.remove(`is-open`),U.root.setAttribute(`aria-hidden`,`true`),U.onStateChange?.(null))}function dd(){return U.activeModule}function ef(){return!!U.activeModule}function tf(){return!U.mounted||!U.activeModule?!1:U.ctxMenuEl?(Q(),!0):sn()?!0:U.els?.mobMoreMenu&&!U.els.mobMoreMenu.hidden?(G(!1),!0):U.root?.classList.contains(`is-sub-drawer-open`)?U.organizing?(tl(!1),!0):(Z(!1),!0):(U.activeModule===`worldinfo`&&A()||ud(),!0)}function nf(e,t){let n=e=>{let t=Math.max(176,Math.min(380,Math.round(e)));return U.root&&U.root.style.setProperty(`--st-ws-sub-w`,`${t}px`),t};n(R().wsSubWidth),e.addEventListener(`pointerdown`,r=>{r.preventDefault(),e.classList.add(`is-dragging`),e.setPointerCapture?.(r.pointerId);let i=t.getBoundingClientRect().left,a=R().wsSubWidth,o=e=>{a=n(e.clientX-i)},s=()=>{e.classList.remove(`is-dragging`),window.removeEventListener(`pointermove`,o),window.removeEventListener(`pointerup`,s),b(`wsSubWidth`,a)};window.addEventListener(`pointermove`,o),window.addEventListener(`pointerup`,s)})}function rf({onStateChange:e,onMountWorldInfo:t,onUnmountWorldInfo:n,onSkinChange:i,getQuickTools:a,triggerQuickTool:o}={}){if(U.mounted||document.getElementById(lr))return;U.mounted=!0,!ae()||V||ni||(ni=rt(()=>import(`/scripts/drawers.js`).then(e=>{V=e}),[]).catch(()=>{})),ea(),window.addEventListener(`tt-window-changed`,ea),window.addEventListener(`resize`,ea,{passive:!0}),U.onStateChange=e??null,U.onMountWorldInfo=t??null,U.onUnmountWorldInfo=n??null,U.onSkinChange=i??null,U.getQuickTools=a??null,U.triggerQuickTool=o??null;let s=document.createElement(`div`);s.id=lr,s.className=`st-shell-root`,s.setAttribute(`aria-hidden`,`true`),s.innerHTML=`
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
        </div>`,document.body.appendChild(s),U.root=s,U.els={modalRail:s.querySelector(`.st-ws-mrail`),subCol:s.querySelector(`.st-ws-sub`),subVeil:s.querySelector(`.st-ws-sub-veil`),subToggle:s.querySelector(`.st-ws-sub-toggle`),modTitle:s.querySelector(`.st-ws-mod-title`),favAddBtn:s.querySelector(`.st-ws-fav-add-btn`),orgBtn:s.querySelector(`.st-ws-org-btn:not(.st-ws-fav-add-btn)`),orgBar:s.querySelector(`.st-ws-org-bar`),orgHint:s.querySelector(`.st-ws-org-hint`),orgReset:s.querySelector(`.st-ws-org-reset`),subSearch:s.querySelector(`.st-ws-sub-search`),subList:s.querySelector(`.st-ws-sub-list`),head:s.querySelector(`.st-ws-head`),subTitle:s.querySelector(`.st-ws-sub-title`),mobTabsWrap:s.querySelector(`.st-ws-mob-tabs-wrap`),mobTabs:s.querySelector(`.st-ws-mob-tabs`),layoutToggle:s.querySelector(`.st-ws-layout-btn`),expandToggle:s.querySelector(`.st-ws-expand-btn`),mobMoreWrap:s.querySelector(`.st-ws-mob-more-wrap`),mobMoreBtn:s.querySelector(`.st-ws-mob-more-btn`),mobMoreMenu:s.querySelector(`.st-ws-mob-more-menu`),mobMoreLayout:s.querySelector(`.st-ws-mob-layout-item`),mobMoreExpand:s.querySelector(`.st-ws-mob-expand-item`),closeBtn:s.querySelector(`.st-ws-close-btn`),stage:s.querySelector(`.st-ws-stage`)},nf(s.querySelector(`.st-ws-sub-resizer`),U.els.subCol),s.querySelector(`.st-ws-backdrop`).addEventListener(`click`,()=>ud()),U.els.closeBtn?.addEventListener(`click`,()=>ud()),U.els.expandToggle?.addEventListener(`click`,()=>ro()),U.els.mobMoreBtn?.addEventListener(`click`,e=>{e.stopPropagation(),G(!!U.els.mobMoreMenu?.hidden)}),U.els.mobMoreLayout?.addEventListener(`click`,()=>{let e=oa()===`paged`?`scroll`:`paged`;G(!1),b(`wsLayoutMode`,e)}),U.els.mobMoreExpand?.addEventListener(`click`,()=>{G(!1),ro()}),U.outsidePointerHandler=e=>{!U.ctxMenuEl||j(e.target)&&U.ctxMenuEl.contains(e.target)||Q(),U.els?.mobMoreMenu&&!U.els.mobMoreMenu.hidden&&(j(e.target)&&U.els.mobMoreWrap?.contains(e.target)||G(!1))},document.addEventListener(`pointerdown`,U.outsidePointerHandler,{passive:!0}),U.els.subToggle.addEventListener(`click`,()=>{Z(!U.root.classList.contains(`is-sub-drawer-open`))}),U.els.favAddBtn?.addEventListener(`click`,()=>{U.activeModule===`st-ws-favorites`&&(U.favPickerOpen&&r()>0?(cu(U.activeFavKey||ot()[0]?.key),il()):(U.favPickerQuery=``,nu(),dc()&&Z(!1)))}),U.els.orgBtn?.addEventListener(`click`,()=>{tl(!U.organizing)}),U.els.orgReset?.addEventListener(`click`,()=>{if(U.activeModule&&U.activeModule!==`st-ws-favorites`){for(let e of U.subItems)e.hidden&&ac(e);p(U.activeModule),U.hiddenSecOpen=!1,oc({preserveScroll:!1})}}),s.querySelector(`[data-act="close-sub"]`)?.addEventListener(`click`,()=>Z(!1)),U.els.subVeil.addEventListener(`click`,()=>Z(!1)),U.unbindSwipe?.(),U.unbindSwipe=y(s.querySelector(`.st-ws-shell`),{maxWidth:768,extraExcludeSelector:`.st-ws-sub.is-organizing .st-ws-sub-list`,isOpen:()=>!!U.root?.classList.contains(`is-sub-drawer-open`),canOpen:()=>ef()&&!(!U.els?.subCol||U.els.subCol.hidden)&&!document.querySelector(`#st-settings-confirm-modal.is-open`),canClose:()=>ef(),onOpen:()=>Z(!0),onClose:()=>Z(!1)}),U.els.modalRail.addEventListener(`click`,e=>{let t=e.target.closest(`[data-ws-mod]`);t&&sd(t.dataset.wsMod,{forceOpen:!0})}),U.els.subList.addEventListener(`click`,e=>{if(Date.now()<U.suppressSubClickUntil)return;Q();let t=e.target.closest(`[data-act]`);if(t){let e=t.dataset.act;if(e===`toggle-fav`){al(t.dataset.subId);return}if(e===`toggle-hide`){ol(t.dataset.subId);return}if(e===`remove-fav`){lu(t.dataset.favKey);return}if(e===`toggle-hidden-sec`){U.hiddenSecOpen=!U.hiddenSecOpen,$();return}}let n=e.target.closest(`.st-ws-sub-item[data-fav-key]`);if(n){cu(n.dataset.favKey),Z(!1);return}let r=e.target.closest(`.st-ws-sub-item[data-sub-id]`);r&&(ec(r.dataset.subId),Z(!1))}),U.els.subList.addEventListener(`contextmenu`,e=>{let t=e.target.closest(`.st-ws-sub-row`);t&&!t.classList.contains(`is-pinned`)&&(e.preventDefault(),ul(t,e.clientX,e.clientY))}),U.els.subList.addEventListener(`scroll`,Q,{passive:!0}),dl(U.els.subList),U.els.mobTabs?.addEventListener(`click`,e=>{let t=e.target.closest(`[data-fav-key]`);if(t){cu(t.dataset.favKey);return}let n=e.target.closest(`[data-sub-id]`);n&&ec(n.dataset.subId)}),U.els.layoutToggle?.addEventListener(`click`,()=>{let e=oa()===`paged`?`scroll`:`paged`;b(`wsLayoutMode`,e)}),U.els.subSearch.addEventListener(`input`,()=>{U.subQuery=U.els.subSearch.value,$()}),U.els.stage.addEventListener(`scroll`,nc,{passive:!0}),U.els.stage.addEventListener(`click`,e=>{let t=e.target.closest(`[data-fp-tab]`);if(t){U.favPickerTab=t.dataset.fpTab,U.favPickerQuery=``,nu();return}let n=e.target.closest(`[data-fp-toggle]`);if(n){try{let e=JSON.parse(n.dataset.fpToggle||`{}`),t=ie(e);n.classList.toggle(`is-faved`,t);let r=n.querySelector(`.st-ws-fp-star i`);r&&(r.className=`${t?`fa-solid`:`fa-regular`} fa-star`),uc(),il()}catch{}return}let r=e.target.closest(`[data-act="fav-run-tool"]`);if(r){U.triggerQuickTool?.(r.dataset.toolSrc||``,r.dataset.toolKey||``,r.dataset.toolLabel||``)||globalThis.toastr?.info?.(`当前未找到该快捷工具，请确认对应扩展已启用`);return}let i=e.target.closest(`[data-fav-jump]`);if(i){sd(i.dataset.favJump,{forceOpen:!0});return}let a=e.target.closest(`[data-act="fav-goto-mod"]`);if(a){sd(a.dataset.modId,{forceOpen:!0,focusKey:a.dataset.itemKey||``});return}let o=e.target.closest(`[data-act="remove-fav"]`);if(o){lu(o.dataset.favKey);return}let s=e.target.closest(`.st-ws-sec-collapsed`);if(s){s.classList.remove(`st-ws-sec-collapsed`);return}U.activeModule===`rightNavHolder`&&e.target.closest(`.character_select, .group_select, #rm_button_back_from_create`)&&lc();let c=e.target.closest(`.inline-drawer-toggle`);if(!c||!U.hosted?.node)return;let l=c.closest(`.inline-drawer`);if(!I(l))return;let u=l.dataset.btuDrawerKey;window.setTimeout(()=>{if(!l.isConnected||(K(),!u))return;let e=ui(l),t=ai();e?Object.hasOwn(t,u)&&(delete t[u],oi()):(t[u]=!0,oi())},45)}),U.els.stage.addEventListener(`toggle`,e=>{M(e.target,`DETAILS`)&&K()},!0),U.els.stage.addEventListener(`change`,e=>{U.hosted&&M(e.target,`SELECT`)&&lc()});let c=oa(),l=R().showWorkspaceFavorites!==!1;U.unsubPrefs=tt(e=>{U.root&&Number.isFinite(e.wsSubWidth)&&U.root.style.setProperty(`--st-ws-sub-w`,`${e.wsSubWidth}px`);let t=e.showWorkspaceFavorites!==!1;t!==l&&(l=t,ef()&&(uc(),!t&&U.activeModule===`st-ws-favorites`&&sd(`st-ui-settings`,{forceOpen:!0})));let n=e.wsLayoutMode===`paged`?`paged`:`scroll`;if(n!==c&&(c=n,ef()&&U.activeModule!==`worldinfo`)){if(to(),da(U.activeSubId),n===`scroll`&&U.activeSubId){let e=U.subItems.find(e=>e.id===U.activeSubId);if(I(e?.el)&&e.el!==U.hosted?.node){let t=U.els.stage;t.scrollTop=Math.max(0,t.scrollTop+(e.el.getBoundingClientRect().top-t.getBoundingClientRect().top)-14)}}else n===`paged`&&(U.els.stage.scrollTop=0)}}),U.escHandler=e=>{if(e.key===`Escape`&&ef()){if(U.ctxMenuEl){Q();return}if(sn()||document.querySelector(`dialog[open], .popup[open]`))return;if(U.els?.mobMoreMenu&&!U.els.mobMoreMenu.hidden){G(!1);return}if(U.organizing){tl(!1);return}ud()}},document.addEventListener(`keydown`,U.escHandler)}function af(){Q(),window.removeEventListener(`tt-window-changed`,ea),window.removeEventListener(`resize`,ea),U.outsidePointerHandler&&=(document.removeEventListener(`pointerdown`,U.outsidePointerHandler),null),U.escHandler&&=(document.removeEventListener(`keydown`,U.escHandler),null),U.unsubPrefs?.(),U.unsubPrefs=null,U.unbindSwipe?.(),U.unbindSwipe=null,on(),z?.remove(),z=null,document.body.classList.remove(`st-mob-fullscreen`),ud(),U.root?.remove(),U.root=null,U.els=null,U.mounted=!1}export{s as BUILTIN_DRAWER_IDS,d as FAVORITES_MODULE_ID,ud as closeWorkspace,ad as focusWorkspaceTarget,dd as getActiveWorkspaceModule,r as getFavoritesCount,tf as handleWorkspaceBack,ef as isWorkspaceOpen,rf as mountWorkspace,T as onFavoritesChange,sd as openWorkspace,rd as searchWorkspaceEntries,af as unmountWorkspace};