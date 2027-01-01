import{$ as e,A as t,At as n,B as r,Bt as i,Cn as a,D as o,E as s,En as c,F as l,Ft as u,G as d,Gt as f,H as p,Ht as m,I as h,It as g,J as ee,K as te,Kt as _,L as v,Lt as y,M as ne,Mt as re,N as ie,Nt as b,O as x,On as S,Ot as C,Pt as ae,Q as oe,R as w,Rt as se,S as T,Sn as E,T as ce,U as le,Ut as ue,V as de,Vt as et,W as D,Wt as tt,X as nt,Y as rt,Z as it,_n as at,b as ot,et as st,j as ct,jt as O,k as lt,kt as ut,mn as k,n as A,nt as dt,q as en,r as tn,t as nn,tt as rn,vt as an,wn as on,x as sn,xn as j,y as cn,yn as ln,z as un,zt as dn}from"../index.js";var er=[`better-tavern-ui:`,`st-modern-ui:`],tr=`st-settings-confirm-modal`,nr=`st-settings-sheet-modal`,rr=`st-settings-pop`,ir=`<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8" cy="8" r="6.25"/><path d="M8 7.2v3.6"/><circle cx="8" cy="4.9" r="0.55" fill="currentColor" stroke="none"/></svg>`,ar={left:`左侧`,right:`右侧`,top:`顶部`,bottom:`底部`},or=[{value:`0`,label:`关闭`},{value:`3`,label:`3 秒`},{value:`5`,label:`5 秒`},{value:`10`,label:`10 秒`},{value:`15`,label:`15 秒`}],sr=[`mobReadLayoutMode`,`mobReadSinglePos`,`mobReadAutoHide`,`mobReadScrollUpReveal`,`mobReadIdleHideSec`,`readBlankTapMode`,`readExitTwoStep`,`mobReadTabSide`,`mobReadTabOffset`,`mobReadNavDir`,`mobReadNavV`,`mobReadNavH`,`mobReadSetDir`,`mobReadSetV`,`mobReadSetH`,`mobReadDoubleTap`],cr=[`pcReadLayoutMode`,`pcReadSinglePos`,`pcReadAutoHide`,`pcReadScrollUpReveal`,`pcReadIdleHideSec`,`readBlankTapMode`,`readExitTwoStep`,`pcReadNavDir`,`pcReadNavV`,`pcReadNavH`,`pcReadSetDir`,`pcReadSetV`,`pcReadSetH`],lr=new Set,M={mobSimMode:`expanded`},N=null;function ur(e,t,n,r){let i=!e||typeof e.closest!=`function`?null:e.closest(`.st-ws-stage`)||e.closest(`.st-sh-body`)||e;if(!i||!i.isConnected){r();return}let a=i.scrollTop,o=null;t&&t.isConnected&&i.contains(t)&&t.getClientRects().length>0&&(o=t.getBoundingClientRect().top-i.getBoundingClientRect().top),r();let s=!1;if(o!==null&&n){let t=e.querySelector(n);if(t&&t.isConnected&&t.getClientRects().length>0){let e=t.getBoundingClientRect().top-i.getBoundingClientRect().top,n=i.scrollTop+(e-o),r=Math.max(0,i.scrollHeight-i.clientHeight);i.scrollTop=Math.max(0,Math.min(n,r)),s=!0}}if(!s){let e=Math.max(0,i.scrollHeight-i.clientHeight);i.scrollTop=Math.max(0,Math.min(a,e))}}function P(e,t){let n=e?.closest(`.st-seg`),r=n?n.querySelectorAll(`button`):e?.ownerDocument?.querySelectorAll(t)||[];for(let t of r)t.classList.toggle(`is-active`,t===e)}function dr(e,t=[]){if(!Array.isArray(e))return t;for(let n of e)n&&typeof n==`object`&&(n.type===`group`&&Array.isArray(n.items)?dr(n.items,t):n.key&&t.push(n));return t}function ei(e){let t=String(e??``);return er.some(e=>t.startsWith(e))}function ti(e){let t=Math.max(0,Number(e)||0);if(t<1024)return`${Math.round(t)} B`;if(t<1048576){let e=t/1024;return`${e>=100?e.toFixed(0):e>=10?e.toFixed(1):e.toFixed(2)} KB`}let n=t/1048576;return`${n>=10?n.toFixed(1):n.toFixed(2)} MB`}function ni(e=globalThis.localStorage){if(!e)return{bytes:0,count:0,keys:[]};try{let t=[],n=0;for(let r=0;r<e.length;r+=1){let i=e.key(r);if(!i||!ei(i))continue;let a=e.getItem(i)??``;n+=(i.length+a.length)*2,t.push(i)}return{bytes:n,count:t.length,keys:t}}catch{return{bytes:0,count:0,keys:[]}}}function ri({storage:e=globalThis.localStorage,clearMemory:t=!0,onAfterClear:n}={}){let r=ni(e);if(e)for(let t of r.keys)try{e.removeItem(t)}catch{}if(t){try{an()}catch{}try{globalThis.dispatchEvent?.(new CustomEvent(`btu:local-cache-cleared`))}catch{}}try{n?.()}catch{}let i=ni(e);return{clearedBytes:r.bytes,clearedCount:r.count,remainingBytes:i.bytes,remainingCount:i.count}}function ii(e){let t=String(e||``).trim();return t?`<button type="button" class="st-set-info-btn" data-info-tip="${k(t)}" aria-label="查看说明">${ir}</button>`:``}function F(e,{tip:t=``,badge:n=``}={}){return`<span class="st-set-row-t">${k(e)}${n?`<span class="st-set-badge-now">${k(n)}</span>`:``}${ii(t)}</span>`}function I({cls:e=``,attrs:t=``,checked:n=!1,label:r=``}={}){return`
        <label class="st-switch"${r?` aria-label="${k(r)}"`:``}>
            <input type="checkbox"${e?` class="${e}"`:``}${t?` ${t}`:``}${n?` checked`:``}>
            <span class="st-switch-track" aria-hidden="true"></span>
        </label>`}function ai({label:e=``,cls:t=``,attrs:n=``,ariaLabel:r=``}={}){return`
        <button type="button" class="st-set-select-btn${t?` ${t}`:``}"${n?` ${n}`:``}${r?` aria-label="${k(r)}"`:``}>
            <span class="st-set-select-label">${k(e)}</span>
            <i class="fa-solid fa-chevron-down st-set-select-chev" aria-hidden="true"></i>
        </button>`}function oi({sheetId:e,title:t,summary:n=``,tip:r=``,badge:i=``}){return`
        <div class="st-set-row st-set-nav-row" role="button" tabindex="0" data-set-sheet="${k(e)}">
            <div class="st-set-row-info">
                ${F(t,{tip:r,badge:i})}
            </div>
            <div class="st-set-nav-right">
                <span class="st-set-nav-val" data-sheet-summary="${k(e)}">${k(n)}</span>
                <i class="fa-solid fa-chevron-right st-set-nav-chev" aria-hidden="true"></i>
            </div>
        </div>`}function si(e){if(!(e instanceof HTMLInputElement))return;let t=Number(e.min||0),n=Number(e.max||100),r=Number(e.value||0),i=n>t?(r-t)/(n-t)*100:0;e.style.setProperty(`--range-pct`,`${Math.max(0,Math.min(100,i)).toFixed(2)}%`)}function ci(e,t){let n=e.getBoundingClientRect(),r=Number(e.min||0),i=Number(e.max||100),a=Number(e.step)||1;if(n.width<=0||i<=r)return Number(e.value||r);let o=r+Math.max(0,Math.min(1,(t-n.left)/n.width))*(i-r),s=r+Math.round((o-r)/a)*a,c=Math.max(r,Math.min(i,s)),l=String(a).includes(`.`)?String(a).split(`.`)[1].length:0;return l>0?Number(c.toFixed(l)):Math.round(c)}function li(e,{valEl:t=null,unit:n=``,format:r=null,onPreview:i=null,onCommit:a=null}={}){if(!(e instanceof HTMLInputElement))return;let o=e=>typeof r==`function`?r(e):`${e}${n}`,s=n=>{e.value=String(n),si(e),t&&(t.textContent=o(n))};si(e),t&&(t.textContent=o(Number(e.value)));let c=null;e.addEventListener(`pointerdown`,t=>{c=t.pointerType===`touch`?{id:t.pointerId,startX:t.clientX,startY:t.clientY,startVal:Number(e.value),tappedVal:null,mode:`pending`}:null}),e.addEventListener(`pointermove`,t=>{if(!c||t.pointerId!==c.id)return;let n=Math.abs(t.clientX-c.startX),r=Math.abs(t.clientY-c.startY);if(c.mode===`pending`){if(r>8&&r>n*1.05){c.mode=`scroll`,s(c.startVal),i?.(c.startVal);return}if(n>7&&n>=r){c.mode=`drag`;try{e.setPointerCapture?.(t.pointerId)}catch{}}}if(c.mode===`drag`){let n=ci(e,t.clientX);n!==Number(e.value)&&(s(n),i?.(n))}});let l=(t,n=!1)=>{if(!c||t.pointerId!==c.id)return;let r=c;if(c=null,n||r.mode===`scroll`){s(r.startVal),i?.(r.startVal);return}if(r.mode===`drag`){let t=Number(e.value);si(e),a?.(t);return}let o=r.tappedVal===null?ci(e,t.clientX):r.tappedVal;s(o),i?.(o),o!==r.startVal&&a?.(o)};e.addEventListener(`pointerup`,e=>l(e,!1)),e.addEventListener(`pointercancel`,e=>l(e,!0)),e.addEventListener(`input`,()=>{if(c){if(c.mode===`pending`){c.tappedVal=Number(e.value),s(c.startVal);return}if(c.mode===`scroll`){s(c.startVal);return}}let n=Number(e.value);si(e),t&&(t.textContent=o(n)),i?.(n)}),e.addEventListener(`change`,()=>{if(c&&c.mode!==`drag`)return;let n=Number(e.value);si(e),t&&(t.textContent=o(n)),a?.(n)})}var L=null,R=null,ui=!1;function di(){R&&(R.hoverTimer&&(clearTimeout(R.hoverTimer),R.hoverTimer=null),R.leaveTimer&&(clearTimeout(R.leaveTimer),R.leaveTimer=null))}function ea(){return L&&document.body?.contains(L)||(L=document.createElement(`div`),L.id=rr,L.className=`st-shell-root`,L.setAttribute(`aria-hidden`,`true`),L.addEventListener(`pointerenter`,()=>{R?.kind===`info`&&R.leaveTimer&&(clearTimeout(R.leaveTimer),R.leaveTimer=null)}),L.addEventListener(`pointerleave`,()=>{R?.kind===`info`&&R.openedByHover&&ta()}),document.body.appendChild(L),ui||(ui=!0,document.addEventListener(`pointerdown`,e=>{if(!R||!L?.classList.contains(`is-open`))return;let t=e.target instanceof Element?e.target:null;t&&(L.contains(t)||R.anchorEl&&R.anchorEl.contains(t)||z())},!0),document.addEventListener(`scroll`,e=>{if(!R||!L?.classList.contains(`is-open`))return;let t=e.target instanceof Element?e.target:null;t&&L.contains(t)||z()},!0),window.addEventListener(`resize`,()=>{R&&L?.classList.contains(`is-open`)&&(R.anchorEl?.isConnected?on(L,R.anchorEl,{preferBelow:R.kind!==`info`,gap:6,pad:10,mobileBottomPad:16}):z())}))),L}function ta(){R&&R.kind===`info`&&(R.leaveTimer&&clearTimeout(R.leaveTimer),R.leaveTimer=setTimeout(()=>{z()},150))}function z(){di(),R?.anchorEl?.isConnected&&(R.anchorEl.classList.remove(`is-pop-open`),R.anchorEl.setAttribute(`aria-expanded`,`false`)),R=null,L&&(L.classList.remove(`is-open`,`is-kind-info`,`is-kind-select`,`is-kind-slider`),L.setAttribute(`aria-hidden`,`true`),L.innerHTML=``,c(L))}function na(e,t,n,{openedByHover:r=!1,preferBelow:i=!0}={}){if(!(t instanceof HTMLElement))return null;z();let a=ea();return a.className=`st-shell-root is-kind-${e}`,a.innerHTML=n,a.setAttribute(`aria-hidden`,`false`),a.classList.add(`is-open`),t.classList.add(`is-pop-open`),t.setAttribute(`aria-expanded`,`true`),R={kind:e,anchorEl:t,openedByHover:r,hoverTimer:null,leaveTimer:null},on(a,t,{preferBelow:i,gap:6,pad:10,mobileBottomPad:16}),a}function ra(e,t,{openedByHover:n=!1}={}){let r=String(t||``).trim();r&&na(`info`,e,`<div class="st-sp-info" role="tooltip">${k(r)}</div>`,{openedByHover:n,preferBelow:!1})}function ia(e,t,n,r){let i=na(`select`,e,`<div class="st-sp-menu" role="listbox">${t.map(e=>{let t=String(e.value)===String(n);return`
                <button type="button" class="st-sp-opt${t?` is-active`:``}" data-sp-val="${k(e.value)}" role="option" aria-selected="${t?`true`:`false`}">
                    <span class="st-sp-opt-label">${k(e.label)}</span>
                    <i class="fa-solid fa-check st-sp-opt-chk" aria-hidden="true"></i>
                </button>`}).join(``)}</div>`,{preferBelow:!0});i&&i.addEventListener(`click`,e=>{let t=e.target instanceof Element?e.target.closest(`[data-sp-val]`):null;if(!t)return;let n=t.dataset.spVal;z(),r?.(n)})}function aa(e,{title:t,min:n,max:r,step:i=1,value:a,unit:o=``,onPreview:s,onCommit:c}){let l=na(`slider`,e,`
        <div class="st-sp-slider">
            <div class="st-sp-slider-head">
                <span class="st-sp-slider-t">${k(t)}</span>
                <span class="st-set-range-val st-sp-slider-val">${k(a)}${k(o)}</span>
            </div>
            <input type="range" class="st-sp-slider-input" min="${n}" max="${r}" step="${i}" value="${a}">
        </div>`,{preferBelow:!0});l&&li(l.querySelector(`.st-sp-slider-input`),{valEl:l.querySelector(`.st-sp-slider-val`),unit:o,onPreview:s,onCommit:c})}var oa=null;function sa(e){e&&(e.addEventListener(`click`,e=>{let t=e.target instanceof Element?e.target.closest(`.st-set-info-btn`):null;t&&(e.preventDefault(),e.stopPropagation(),oa&&(clearTimeout(oa),oa=null),R?.kind===`info`&&R.anchorEl===t&&!R.openedByHover?z():ra(t,t.dataset.infoTip,{openedByHover:!1}))}),function(){try{return!!window.matchMedia?.(`(hover: hover) and (pointer: fine)`)?.matches}catch{return!1}}()&&(e.addEventListener(`pointerenter`,e=>{let t=e.target instanceof Element?e.target.closest(`.st-set-info-btn`):null;t&&e.pointerType===`mouse`&&(oa&&clearTimeout(oa),R?.kind===`info`&&R.anchorEl===t?di():oa=setTimeout(()=>{oa=null,t.isConnected&&(R&&R.kind!==`info`||ra(t,t.dataset.infoTip,{openedByHover:!0}))},180))},!0),e.addEventListener(`pointerleave`,e=>{let t=e.target instanceof Element?e.target.closest(`.st-set-info-btn`):null;t&&e.pointerType===`mouse`&&(oa&&(clearTimeout(oa),oa=null),R?.kind===`info`&&R.anchorEl===t&&R.openedByHover&&ta())},!0)))}var B=null,ca=!1,la=null;function ua(){return B&&document.body?.contains(B)||(B=document.createElement(`div`),B.id=nr,B.className=`st-shell-root`,B.setAttribute(`aria-hidden`,`true`),B.addEventListener(`click`,e=>{(e.target===B||e.target instanceof Element&&e.target.closest(`[data-sh-act="close"]`))&&to()}),sa(B),document.body.appendChild(B)),B}function da(e,t){if(!(e instanceof HTMLElement)||!(t instanceof HTMLElement))return;let n=null;t.addEventListener(`pointerdown`,r=>{if(!(window.innerWidth>768)&&!(r.target instanceof Element&&r.target.closest(`button, a, input`))){n={id:r.pointerId,startY:r.clientY,dy:0,startTime:Date.now()},e.style.transition=`none`;try{t.setPointerCapture?.(r.pointerId)}catch{}}}),t.addEventListener(`pointermove`,t=>{if(!n||t.pointerId!==n.id)return;let r=Math.max(0,t.clientY-n.startY);n.dy=r,e.style.transform=`translate3d(0, ${r}px, 0)`});let r=(t,r=!1)=>{if(!n||t.pointerId!==n.id)return;let i=n;n=null,e.style.transition=``;let a=Math.max(1,Date.now()-i.startTime),o=i.dy/a;!r&&(i.dy>72||i.dy>28&&o>.45)?(e.style.transform=``,to()):e.style.transform=``};t.addEventListener(`pointerup`,e=>r(e,!1)),t.addEventListener(`pointercancel`,e=>r(e,!0))}function eo({id:e=``,title:t=``,wide:n=!1,actionsHtml:r=``,bodyHtml:i=``,onMount:a=null,onClose:o=null}={}){z();let s=ua();ca=!0,la=typeof o==`function`?o:null,s.innerHTML=`
        <div class="st-sh-card${n?` is-wide`:``}" role="dialog" aria-modal="true" aria-label="${k(t)}">
            <div class="st-sh-grab-zone">
                <span class="st-sh-grabber" aria-hidden="true"></span>
                <header class="st-sh-head">
                    <h3 class="st-sh-title">${k(t)}</h3>
                    <div class="st-sh-head-acts">
                        ${r}
                        <button type="button" class="st-icon-btn st-sh-close-btn" data-sh-act="close" title="关闭" aria-label="关闭">
                            <i class="fa-solid fa-xmark" aria-hidden="true"></i>
                        </button>
                    </div>
                </header>
            </div>
            <div class="st-sh-body">
                ${i}
            </div>
        </div>`,s.classList.add(`is-open`),s.setAttribute(`aria-hidden`,`false`);let c=s.querySelector(`.st-sh-card`),l=s.querySelector(`.st-sh-grab-zone`),u=s.querySelector(`.st-sh-body`);da(c,l),a?.({modalEl:s,cardEl:c,bodyEl:u})}function to(){z();let e=la;la=null,ca=!1,B&&(B.classList.remove(`is-open`),B.setAttribute(`aria-hidden`,`true`),B.innerHTML=``),e?.()}var V=null,no=!1,ro=null;function io(){return V&&document.body?.contains(V)||(V=document.createElement(`div`),V.id=tr,V.className=`st-shell-root`,V.setAttribute(`aria-hidden`,`true`),V.addEventListener(`click`,e=>{if(e.target===V){oo();return}let t=typeof e.target?.closest==`function`?e.target.closest(`[data-sc-act]`):null;if(!t)return;let n=t.dataset.scAct;if(n===`cancel`)oo();else if(n===`confirm`){let e=ro;oo(),e?.()}}),document.body.appendChild(V)),V}function ao({title:e,lead:t,items:n=[],safeNote:r=``,confirmLabel:i=`确认`,onConfirm:a}={}){z();let o=io();ro=typeof a==`function`?a:null,no=!0;let s=n.length?`<ul class="st-sc-list">${n.map(e=>`<li>${k(e)}</li>`).join(``)}</ul>`:``,c=r?`<p class="st-sc-safe"><i class="fa-solid fa-shield-halved" aria-hidden="true"></i><span>${k(r)}</span></p>`:``;o.innerHTML=`
        <div class="st-sc-card" role="dialog" aria-modal="true" aria-label="${k(e||`确认操作`)}">
            <header class="st-sc-head">
                <div class="st-sc-title-wrap">
                    <span class="st-sc-ico"><i class="fa-solid fa-triangle-exclamation" aria-hidden="true"></i></span>
                    <h3>${k(e||`确认操作`)}</h3>
                </div>
                <button type="button" class="st-icon-btn" data-sc-act="cancel" title="关闭">
                    <i class="fa-solid fa-xmark" aria-hidden="true"></i>
                </button>
            </header>
            <div class="st-sc-body">
                ${t?`<p class="st-sc-lead">${k(t)}</p>`:``}
                ${s?`<div class="st-sc-warn-box">${s}</div>`:``}
                ${c}
            </div>
            <footer class="st-sc-foot">
                <button type="button" class="st-btn st-btn-ghost" data-sc-act="cancel">取消</button>
                <button type="button" class="st-btn st-btn-danger" data-sc-act="confirm">${k(i)}</button>
            </footer>
        </div>`,o.classList.add(`is-open`),o.setAttribute(`aria-hidden`,`false`),o.querySelector(`[data-sc-act="cancel"]`)?.focus?.({preventScroll:!0})}function oo(){ro=null,no=!1,V&&(V.classList.remove(`is-open`),V.setAttribute(`aria-hidden`,`true`))}function so(){return no?(oo(),!0):R&&L?.classList.contains(`is-open`)?(z(),!0):ca?(to(),!0):!1}function co(e,t){if(typeof e?.getPreview==`function`){let n=e.getPreview(t);if(n&&typeof n==`object`)return n}return e?.preview||{bg:`#232630`,card:`#2e3240`,accent:`#4e94ff`,style:`flat`}}function lo(e,t){if(!e||!t||typeof t!=`object`)return!1;let n=e.defaultOptions||{};for(let[e,r]of Object.entries(t))if(Object.hasOwn(n,e)&&r!==n[e])return!0;return!1}function uo(e,t){if(!e)return``;let n=[];if(Array.isArray(e.variants)&&e.variants.length>1){let r=e.variants.find(e=>e.id===t.variant)||e.variants[0];r?.label&&n.push(r.label)}let r=dr(e.controls);for(let e of r){if(n.length>=2)break;let r=t[e.key];if(e.type===`swatches`){let t=e.items?.find(e=>e.id===r);t?.label&&n.push(t.label)}else if(e.type===`segment`){let t=e.options?.find(e=>e.value===r);t?.label&&n.push(t.label)}}return n.join(` · `)||`自定义`}function es(e,t){return(e===`pc`?t.pcReadLayoutMode===`single`:t.mobReadLayoutMode!==`dual`)?(e===`pc`?t.pcReadAutoHide!==!1:t.mobReadAutoHide!==!1)?`上下阅读栏 · 自动隐藏`:`上下阅读栏`:e===`mob`?`侧边双栏 · ${ar[t.mobReadTabSide||`right`]||`右侧`}贴边`:`侧边双栏`}function ts(e){let t=tt(e.readSetOrder);if(e.readSetFoldEnabled===!1)return`全部展开（${t.length} 项）`;let n=ue(e.readSetFolded).filter(e=>t.includes(e)),r=Math.max(0,t.length-n.length);return n.length>0?`主栏 ${r} · 更多 ${n.length}`:`主栏 ${t.length} 项`}function ns(e){let t=e.mobHubLayout===`list`?`列表菜单`:`网格菜单`,n=(e.mobWsFavAutoOpenSub===!1?0:1)+ +!!e.mobWsSettingsAutoOpenSub;return n>0?`${t} · ${n} 项自动展开`:t}function rs(e,t,n){return e.map(e=>{let r=co(e,T(e,n?.[e.id])),i=!!e.locked,a=!i&&e.id===t,o=r.style||`flat`,s=!i&&typeof e.badge==`string`?e.badge.trim():``,c=i?` title="${k(e.lockedReason||`该主题尚未完成，敬请期待`)}" aria-disabled="true"`:``;return`
                <button type="button" class="st-skin-card${a?` is-active`:``}${i?` is-locked`:``}" data-skin="${k(e.id)}" aria-pressed="${a?`true`:`false`}"${c}>
                    <span class="st-skin-preview is-${k(o)}" style="--pv-bg:${k(r.bg||`#232630`)};--pv-card:${k(r.card||`#ffffff`)};--pv-accent:${k(r.accent||`#4e94ff`)}" aria-hidden="true">
                        <span class="st-skin-pv-bar"></span>
                        <span class="st-skin-pv-body">
                            <span class="st-skin-pv-tile"></span>
                            <span class="st-skin-pv-tile"></span>
                        </span>
                    </span>
                    <span class="st-skin-card-meta">
                        <span class="st-skin-card-name">${k(e.label)}</span>
                        ${s?`<span class="st-skin-card-badges"><span class="st-skin-pill">${k(s)}</span></span>`:``}
                        ${i?`<i class="fa-solid fa-lock st-skin-card-lock" aria-hidden="true"></i>`:`<i class="fa-solid fa-check st-skin-card-chk" aria-hidden="true"></i>`}
                    </span>
                </button>`}).join(``)}function is(e,t){if(!e)return``;let n=[],r=e.controls?.some(e=>e.key===`variant`);if(Array.isArray(e.variants)&&e.variants.length>1&&!r){let r=t.variant||e.variants[0]?.id;n.push(`
            <div class="st-set-row st-skin-ctrl-stack">
                <div class="st-set-row-info">
                    ${F(`款式配色`,{tip:`切换该主题的不同配色风格`})}
                </div>
                <div class="st-skin-swatches">
                    ${e.variants.map(e=>{let t=r===e.id,n=e.swatch||e.preview?.bg||`#78b4ff`,i=e.preview?.accent||n;return`
                                <button type="button" class="st-skin-swatch${t?` is-active`:``}"
                                    data-skin-variant-opt="${k(e.id)}"
                                    aria-pressed="${t?`true`:`false`}">
                                    <span class="st-skin-swatch-dot" style="--sw-bg:${k(n)};--sw-ring:${k(i)}" aria-hidden="true"></span>
                                    <span class="st-skin-swatch-name">${k(e.label)}</span>
                                </button>`}).join(``)}
                </div>
            </div>`)}let i=e.controls?.some(e=>e.key===`fx`);if(Array.isArray(e.fxPresets)&&e.fxPresets.length>0&&!i){let r=t.fx??e.defaultFx??`none`,i=e.fxPresets.length>=4,a=e.fxPresets.find(e=>e.id===r)?.label||e.fxPresets[0]?.label||``;n.push(`
            <div class="st-set-row">
                <div class="st-set-row-info">
                    ${F(`氛围特效`,{tip:`选择书架背景的动态效果`})}
                </div>
                ${i?ai({label:a,attrs:`data-skin-fx-select="1"`,ariaLabel:`选择氛围特效`}):`<div class="st-seg">
                              ${e.fxPresets.map(e=>`<button type="button" data-skin-fx-opt="${k(e.id)}"${r===e.id?` class="is-active"`:``}>${k(e.label)}</button>`).join(``)}
                          </div>`}
            </div>`)}return n.join(``)}function as(e,t,n=``){if(e.type===`group`){let r=Array.isArray(e.items)?e.items:[];if(!r.length)return``;let i=`${n}:${e.key||e.label||`adv`}`,a=lr.has(i);return`
            <details class="st-skin-adv-group" data-skin-group-id="${k(i)}"${a?` open`:``}>
                <summary class="st-skin-adv-sum">
                    <span class="st-skin-adv-sum-text">
                        ${F(e.label||`更多微调`,{tip:e.desc||``})}
                    </span>
                    <i class="fa-solid fa-chevron-down st-skin-adv-caret" aria-hidden="true"></i>
                </summary>
                <div class="st-skin-adv-body st-set-group-list">
                    ${r.map(e=>as(e,t,n)).join(``)}
                </div>
            </details>`}let r=t[e.key];if(e.type===`swatches`){let t=Array.isArray(e.items)?e.items:[];return`
            <div class="st-set-row st-skin-ctrl-stack">
                <div class="st-set-row-info">
                    ${F(e.label,{tip:e.desc||``})}
                </div>
                <div class="st-skin-swatches" data-skin-ctrl-swatches="${k(e.key)}">
                    ${t.map(t=>{let n=r===t.id,i=t.swatch||t.color||`#78b4ff`,a=t.accent||t.color||i;return`
                                <button type="button" class="st-skin-swatch${n?` is-active`:``}"
                                    data-skin-swatch-key="${k(e.key)}"
                                    data-skin-swatch-id="${k(t.id)}"
                                    aria-pressed="${n?`true`:`false`}"
                                    title="${k(t.title||t.label)}">
                                    <span class="st-skin-swatch-dot" style="--sw-bg:${k(i)};--sw-ring:${k(a)}" aria-hidden="true"></span>
                                    <span class="st-skin-swatch-name">${k(t.label)}</span>
                                </button>`}).join(``)}
                </div>
            </div>`}if(e.type===`color`){let t=String(r||`#78b4ff`);return`
            <div class="st-set-row">
                <div class="st-set-row-info">
                    ${F(e.label,{tip:e.desc||``})}
                </div>
                <label class="st-skin-color-wrap">
                    <input type="color" class="st-skin-color-input" data-skin-color-key="${k(e.key)}" value="${k(t)}">
                    <span class="st-skin-color-hex" data-skin-color-hex="${k(e.key)}">${k(t.toUpperCase())}</span>
                </label>
            </div>`}if(e.type===`segment`){let t=Array.isArray(e.options)?e.options:[],n=t.length>=4,i=t.find(e=>e.value===r)?.label||t[0]?.label||``;return`
            <div class="st-set-row">
                <div class="st-set-row-info">
                    ${F(e.label,{tip:e.desc||``})}
                </div>
                ${n?ai({label:i,attrs:`data-skin-select-key="${k(e.key)}"`,ariaLabel:e.label}):`<div class="st-seg">
                              ${t.map(t=>`<button type="button" data-skin-seg-key="${k(e.key)}" data-skin-seg-val="${k(t.value)}"${r===t.value?` class="is-active"`:``}>${k(t.label)}</button>`).join(``)}
                          </div>`}
            </div>`}if(e.type===`range`){let t=Number(r??e.min??0),n=e.unit||``;return`
            <div class="st-set-row st-set-range-row">
                <div class="st-set-row-info">
                    ${F(e.label,{tip:e.desc||``})}
                </div>
                <div class="st-set-range-wrap">
                    <input type="range" class="st-skin-range-input" data-skin-range-key="${k(e.key)}" data-skin-range-unit="${k(n)}" min="${e.min??0}" max="${e.max??100}" step="${e.step??1}" value="${t}">
                    <span class="st-set-range-val" data-skin-range-val="${k(e.key)}">${t}${k(n)}</span>
                </div>
            </div>`}return e.type===`toggle`?`
            <div class="st-set-row">
                <div class="st-set-row-info">
                    ${F(e.label,{tip:e.desc||``})}
                </div>
                ${I({cls:`st-skin-toggle-input`,attrs:`data-skin-toggle-key="${k(e.key)}"`,checked:!!r,label:e.label})}
            </div>`:``}function H(e,t){return`${(e/t*100).toFixed(2)}%`}function os(e,t){let n=e===`pc`?t.pcReadAutoHide!==!1:t.mobReadAutoHide!==!1,r=e===`pc`?t.pcReadScrollUpReveal!==!1:t.mobReadScrollUpReveal!==!1,i=e===`pc`?t.pcReadIdleHideSec:t.mobReadIdleHideSec,a=Number.isFinite(Number(i))?Math.round(Number(i)):5,o=or.find(e=>Number(e.value)===a)?.label||`${a} 秒`,s=t.readBlankTapMode||`single`;return`
        <div class="st-set-group-list st-rl-single-opts">
            <div class="st-set-row">
                <div class="st-set-row-info">
                    ${F(`下滑阅读时自动隐藏`,{tip:`向下滑动正文时自动收起阅读栏`})}
                </div>
                ${I({cls:`st-set-rl-autohide`,attrs:`data-rl-single-dev="${e}"`,checked:n,label:`下滑阅读时自动隐藏`})}
            </div>

            <div class="st-set-row">
                <div class="st-set-row-info">
                    ${F(`向上滚动时自动展开`,{tip:`向上滑动正文时重新显示阅读栏`})}
                </div>
                ${I({cls:`st-set-rl-scrollup`,attrs:`data-rl-single-dev="${e}"`,checked:r,label:`向上滚动时自动展开`})}
            </div>

            <div class="st-set-row">
                <div class="st-set-row-info">
                    ${F(`无操作自动隐藏`,{tip:`一段时间无操作后自动收起阅读栏`})}
                </div>
                ${ai({label:o,attrs:`data-rl-idle-select="${e}"`,ariaLabel:`无操作自动隐藏时间`})}
            </div>

            <div class="st-set-row">
                <div class="st-set-row-info">
                    ${F(`点击聊天空白处显隐`,{tip:`点击聊天空白处显示或隐藏阅读栏`})}
                </div>
                <div class="st-seg">
                    <button type="button" data-rl-blank-tap="single"${s===`single`?` class="is-active"`:``}>单击</button>
                    <button type="button" data-rl-blank-tap="double"${s===`double`?` class="is-active"`:``}>双击</button>
                    <button type="button" data-rl-blank-tap="off"${s===`off`?` class="is-active"`:``}>关闭</button>
                </div>
            </div>
        </div>`}function ss(e,t,n){let r=n.dir===`horizontal`?[[`top`,`顶部`],[`bottom`,`底部`]]:[[`top`,`偏上`],[`middle`,`居中`],[`bottom`,`靠下`]],i=n.dir===`horizontal`?[[`left`,`靠左`],[`center`,`居中`],[`right`,`靠右`]]:[[`left`,`左侧`],[`right`,`右侧`]];return`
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
        </div>`}function cs(e){let t=e.mobReadTabSide||`right`,n=Math.min(100,Math.max(0,Math.round(Number(e.mobReadTabOffset??50)))),r=t===`top`||t===`bottom`?[[6,`靠左`],[50,`居中`],[94,`靠右`]]:[[4,`靠上`],[50,`居中`],[92,`靠下`]];return`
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
        </div>`}function ls(e){let t=tt(e.readSetOrder),n=e.readSetFoldEnabled!==!1,r=new Set(ue(e.readSetFolded)),i=e.showWorkspaceFavorites!==!1;return t.map((e,a)=>{let o=et.get(e);if(!o)return``;let s=r.has(e),c=e===`favorites`&&!i;return`
                <div class="st-rl-order-item${s&&n?` is-folded`:``}${c?` is-muted`:``}" data-order-id="${k(e)}">
                    <span class="st-rl-order-drag" title="拖动调整顺序" aria-hidden="true">
                        <i class="fa-solid fa-grip-vertical"></i>
                    </span>
                    <i class="${k(o.icon)} st-rl-order-ico" aria-hidden="true"></i>
                    <span class="st-rl-order-name">${k(o.label)}</span>
                    ${c?`<span class="st-rl-order-tag">已关闭</span>`:``}
                    <div class="st-rl-order-acts">
                        <button type="button" class="st-rl-move-btn" data-order-move="up" data-order-id="${k(e)}" title="上移" aria-label="上移"${a===0?` disabled`:``}>
                            <i class="fa-solid fa-chevron-up" aria-hidden="true"></i>
                        </button>
                        <button type="button" class="st-rl-move-btn" data-order-move="down" data-order-id="${k(e)}" title="下移" aria-label="下移"${a===t.length-1?` disabled`:``}>
                            <i class="fa-solid fa-chevron-down" aria-hidden="true"></i>
                        </button>
                        ${n?`<button type="button" class="st-rl-fold-btn${s?` is-folded`:``}" data-order-fold="${k(e)}" title="${s?`放到主栏显示`:`收进「更多」菜单`}">
                                       ${s?`收进更多`:`主栏显示`}
                                   </button>`:``}
                    </div>
                </div>`}).join(``)}function us(e){if(!e)return!1;let t=Array.isArray(e.variants)&&e.variants.length>1&&!e.controls?.some(e=>e.key===`variant`)||Array.isArray(e.fxPresets)&&e.fxPresets.length>0&&!e.controls?.some(e=>e.key===`fx`);return Array.isArray(e.controls)&&e.controls.length>0||t||!!e?.capabilities?.reader}function ds(e){let t=n(),r=ot(),i=sn(t.skin),a=us(i),o=i?.optionsTitle||`自定义`,s=i?.description||`跟随酒馆当前主题与自定义样式`;eo({id:`theme-gallery`,title:`界面主题`,actionsHtml:a?`<button type="button" class="st-btn st-btn-ghost st-sh-act-btn st-skin-open-opts">
               <i class="fa-solid fa-sliders" aria-hidden="true"></i><span>${k(o)}</span>
           </button>`:``,bodyHtml:`
        <div class="st-skin-grid" role="group" aria-label="选择界面主题">
            ${rs(r,i.id,t.skinOptions)}
        </div>
        <p class="st-skin-gallery-desc">${k(s)}</p>`,onMount:({modalEl:t,bodyEl:r})=>{t.querySelector(`.st-skin-open-opts`)?.addEventListener(`click`,()=>{ec(N||e)});for(let t of r.querySelectorAll(`[data-skin]`))t.addEventListener(`click`,()=>{let r=t.dataset.skin,i=sn(r,{includeLocked:!0});i?.locked?globalThis.toastr?.info?.(i.lockedReason||`该主题尚未完成，敬请期待`):r!==n().skin&&(g(`skin`,r),e?.commitSkin?.(),ds(N||e))})}})}function ec(e){let t=n(),r=sn(t.skin),i=T(r,t.skinOptions?.[r.id]),a=!!r?.capabilities?.reader,o=Array.isArray(r.variants)&&r.variants.length>1&&!r.controls?.some(e=>e.key===`variant`)||Array.isArray(r.fxPresets)&&r.fxPresets.length>0&&!r.controls?.some(e=>e.key===`fx`),s=(Array.isArray(r.controls)&&r.controls.length>0||o)&&lo(r,t.skinOptions?.[r.id]),c=`
        ${a?`<button type="button" class="st-btn st-btn-ghost st-sh-act-btn st-skin-export-native" title="将当前配色与样式保存为酒馆独立主题">
                       <i class="fa-solid fa-file-export" aria-hidden="true"></i><span>导出主题</span>
                   </button>`:``}
        ${s?`<button type="button" class="st-btn st-btn-ghost st-sh-act-btn st-skin-opts-reset">
                       <i class="fa-solid fa-rotate-left" aria-hidden="true"></i><span>恢复默认</span>
                   </button>`:``}`,l=`
        <div class="st-set-group-list">
            ${is(r,i)}
            ${(r.controls||[]).map(e=>as(e,i,r.id)).join(``)}
        </div>`;eo({id:`theme-opts`,title:r.optionsTitle||`${r.label||`主题`}自定义`,actionsHtml:c,bodyHtml:l,onMount:({modalEl:t,bodyEl:i})=>{let a=dr(r.controls),o=new Map(a.map(e=>[e.key,e])),s=t=>{e?.syncSkinPreview?.(r,t),e?.syncSummaries?.()},c=()=>{let t=i?.scrollTop||0;ec(e);let n=B?.querySelector(`.st-sh-body`);n&&(n.scrollTop=t),e?.syncSummaries?.()};t.querySelector(`.st-skin-export-native`)?.addEventListener(`click`,async()=>{let e=await tn({skinId:r.id});e?.ok?globalThis.toastr?.success?.(`已保存独立酒馆主题「${e.name}」`):globalThis.toastr?.warning?.(e?.reason||`导出酒馆主题失败`)}),t.querySelector(`.st-skin-opts-reset`)?.addEventListener(`click`,()=>{u(r.id),r.capabilities?.reader?nn({syncNative:!0,onThemeReady:()=>e?.onSkinChange?.()}):A(r.id),e?.onSkinChange?.(),s(T(r,O(r.id))),c()});for(let e of i.querySelectorAll(`.st-skin-adv-group[data-skin-group-id]`))e.addEventListener(`toggle`,()=>{let t=e.dataset.skinGroupId;t&&(e.open?lr.add(t):lr.delete(t))});for(let t of i.querySelectorAll(`[data-skin-variant-opt]`))t.addEventListener(`click`,()=>{let i=t.dataset.skinVariantOpt;b(r.id,{variant:i}),r.capabilities?.reader&&n().skinScope!==`shell`?nn({syncNative:!0,onThemeReady:()=>e?.onSkinChange?.()}):A(r.id),e?.onSkinChange?.(),s(T(r,O(r.id))),c()});for(let t of i.querySelectorAll(`[data-skin-fx-opt]`))t.addEventListener(`click`,()=>{let n=t.dataset.skinFxOpt;b(r.id,{fx:n}),A(r.id),e?.onSkinChange?.(),P(t,`[data-skin-fx-opt]`),s(T(r,O(r.id)))});let l=i.querySelector(`[data-skin-fx-select]`);l?.addEventListener(`click`,()=>{let t=T(r,O(r.id)).fx??r.defaultFx??`none`;ia(l,r.fxPresets.map(e=>({value:e.id,label:e.label})),t,t=>{b(r.id,{fx:t}),A(r.id),e?.onSkinChange?.();let n=l.querySelector(`.st-set-select-label`),i=r.fxPresets.find(e=>e.id===t);n&&i&&(n.textContent=i.label),s(T(r,O(r.id)))})});for(let t of i.querySelectorAll(`[data-skin-swatch-key]`))t.addEventListener(`click`,()=>{let n=t.dataset.skinSwatchKey,i=t.dataset.skinSwatchId,a=o.get(n)?.items?.find(e=>e.id===i);if(!a)return;let l=a.patch&&typeof a.patch==`object`?{[n]:a.id,...a.patch}:{[n]:a.id};b(r.id,l),A(r.id),e?.onSkinChange?.(),s(T(r,O(r.id))),c()});let d=(t,n)=>{let i=o.get(t),a=i?.options?.find(e=>e.value===n),c=T(r,O(r.id)),l=typeof i?.onChangePatch==`function`?i.onChangePatch(n,c):null;return b(r.id,{[t]:n,...l||null}),i?.syncNative&&r.capabilities?.reader?nn({syncNative:!0,onThemeReady:()=>e?.onSkinChange?.()}):A(r.id),e?.onSkinChange?.(),s(T(r,O(r.id))),a?.openModule&&typeof e?.onOpenModule==`function`?(to(),e.onOpenModule(a.openModule),!0):!1};for(let e of i.querySelectorAll(`[data-skin-seg-key]`))e.addEventListener(`click`,()=>{let t=e.dataset.skinSegKey,n=e.dataset.skinSegVal;d(t,n)||(P(e,`[data-skin-seg-key="${t}"]`),c())});for(let e of i.querySelectorAll(`[data-skin-select-key]`))e.addEventListener(`click`,()=>{let t=e.dataset.skinSelectKey,n=o.get(t);if(!n)return;let i=T(r,O(r.id));ia(e,n.options||[],i[t],r=>{if(d(t,r))return;let i=e.querySelector(`.st-set-select-label`),a=n.options?.find(e=>e.value===r);i&&a&&(i.textContent=a.label),c()})});for(let t of i.querySelectorAll(`.st-skin-color-input`)){let n=t.dataset.skinColorKey,a=o.get(n),l=i.querySelector(`[data-skin-color-hex='${n}']`),u=e=>{let t=typeof a?.onChangePatch==`function`?a.onChangePatch(e,O(r.id)):null;return{[n]:e,...t||null}};t.addEventListener(`input`,()=>{let e=String(t.value||``).toLowerCase();l&&(l.textContent=e.toUpperCase());let n=u(e),i=T(r,{...O(r.id),...n});A(r.id,i),s(i)}),t.addEventListener(`change`,()=>{let n=String(t.value||``).toLowerCase();b(r.id,u(n)),A(r.id),e?.onSkinChange?.(),s(T(r,O(r.id))),c()})}for(let t of i.querySelectorAll(`.st-skin-range-input`)){let n=t.dataset.skinRangeKey,a=t.dataset.skinRangeUnit||``;li(t,{valEl:i.querySelector(`[data-skin-range-val='${n}']`),unit:a,onPreview:e=>{let t=T(r,{...O(r.id),[n]:e});A(r.id,t),s(t)},onCommit:t=>{b(r.id,{[n]:t}),A(r.id),e?.onSkinChange?.(),s(T(r,O(r.id)))}})}for(let t of i.querySelectorAll(`.st-skin-toggle-input`))t.addEventListener(`change`,()=>{let n=t.dataset.skinToggleKey;b(r.id,{[n]:t.checked}),A(r.id),e?.onSkinChange?.(),s(T(r,O(r.id))),c()})}})}function tc(e){let t=n(),r=!(window.innerWidth<=768),i=r?`手机端卡片宽度`:`电脑端卡片宽度`,a=r?`cardWidthMobile`:`cardWidthDesktop`,o=r?86:124,s=r?186:260,c=r?t.cardWidthMobile:t.cardWidthDesktop;eo({id:`other-width`,title:i,bodyHtml:`
            <div class="st-set-group-list">
                <div class="st-set-row st-set-range-row">
                    <div class="st-set-row-info">
                        ${F(i,{tip:r?`手机与窄屏下封面墙每张卡片的最小宽度`:`宽屏下封面墙每张卡片的最小宽度`})}
                    </div>
                    <div class="st-set-range-wrap">
                        <input type="range" class="st-other-width-range" min="${o}" max="${s}" step="4" value="${c}">
                        <span class="st-set-range-val st-other-width-val">${c}px</span>
                    </div>
                </div>
            </div>`,onMount:({bodyEl:t})=>{li(t.querySelector(`.st-other-width-range`),{valEl:t.querySelector(`.st-other-width-val`),unit:`px`,onCommit:t=>{g(a,t),e?.syncSummaries?.()}})}})}function nc(e,t){let r=e===`pc`,a=r?`电脑端阅读栏布局`:`手机端阅读栏布局`,o=document.querySelectorAll(`#top-settings-holder > .drawer`).length,s=Math.max(8,o>0?o+1:10),c=H(dn.sheldLeft,dn.width),l=H(dn.sheldRight-dn.sheldLeft,dn.width),u=r?`
        <div class="st-rl-sheet">
            <div class="st-set-group-list st-rl-mode-bar">
                <div class="st-set-row">
                    <div class="st-set-row-info">
                        ${F(`布局方式`,{tip:`上下阅读栏收纳在顶部；侧边双栏分列在页面两侧`})}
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
                            <div class="st-pc-sheld" style="left:${c};width:${l}" aria-hidden="true">
                                <div class="st-phone-chat is-desktop">
                                    <div class="st-phone-bubble is-user"><span class="st-phone-line"></span><span class="st-phone-line is-short"></span></div>
                                    <div class="st-phone-bubble is-char"><span class="st-phone-line"></span><span class="st-phone-line"></span><span class="st-phone-line is-short"></span></div>
                                    <div class="st-phone-bubble is-char"><span class="st-phone-line"></span><span class="st-phone-line is-short"></span></div>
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
                        <div class="st-phone-sec-head"><span class="st-phone-sec-title">导航栏</span></div>
                        <div class="st-phone-sec-body st-pc-nav-body"></div>
                    </div>
                    <div class="st-phone-sec" data-sec="pc-set">
                        <div class="st-phone-sec-head"><span class="st-phone-sec-title">设置栏</span></div>
                        <div class="st-phone-sec-body st-pc-set-body"></div>
                    </div>
                </div>
            </div>
        </div>`:`
        <div class="st-rl-sheet">
            <div class="st-set-group-list st-rl-mode-bar">
                <div class="st-set-row">
                    <div class="st-set-row-info">
                        ${F(`布局方式`,{tip:`上下阅读栏可滑动或点空白处显隐；侧边双栏通过贴边按钮展开`})}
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
                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${F(`双击聊天区展开工具栏`,{tip:`收起时双击聊天空白处即可快速展开`})}
                        </div>
                        ${I({cls:`st-set-mob-dbltap`,label:`双击聊天区展开工具栏`})}
                    </div>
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
                                    <div class="st-phone-bubble is-user"><span class="st-phone-line"></span><span class="st-phone-line is-short"></span></div>
                                    <div class="st-phone-bubble is-char"><span class="st-phone-line"></span><span class="st-phone-line"></span><span class="st-phone-line is-short"></span></div>
                                    <div class="st-phone-bubble is-char"><span class="st-phone-line"></span><span class="st-phone-line is-short"></span></div>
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
                            <span class="st-phone-legend-item"><span class="st-phone-legend-swatch is-nav"></span>贴边 / 导航栏</span>
                            <span class="st-phone-legend-item"><span class="st-phone-legend-swatch"></span>设置栏</span>
                        </div>
                        <div class="st-phone-sim-status st-mob-sim-status"></div>
                        <div class="st-phone-sim-tip">可点击预览中的按钮或屏幕测试展开/收起</div>
                    </div>
                    <div class="st-phone-ctrl-col">
                        <div class="st-phone-sec" data-sec="ear">
                            <div class="st-phone-sec-head"><span class="st-phone-sec-title">贴边按钮</span></div>
                            <div class="st-phone-sec-body st-phone-ear-body"></div>
                        </div>
                        <div class="st-phone-sec" data-sec="mob-nav">
                            <div class="st-phone-sec-head"><span class="st-phone-sec-title">导航栏</span></div>
                            <div class="st-phone-sec-body st-phone-nav-body"></div>
                        </div>
                        <div class="st-phone-sec" data-sec="mob-set">
                            <div class="st-phone-sec-head"><span class="st-phone-sec-title">设置栏</span></div>
                            <div class="st-phone-sec-body st-phone-set-body"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>`;eo({id:r?`reader-pc`:`reader-mob`,title:a,wide:!0,actionsHtml:`
        <button type="button" class="st-btn st-btn-ghost st-sh-act-btn st-phone-reset-btn">
            <i class="fa-solid fa-rotate-left" aria-hidden="true"></i><span>恢复默认</span>
        </button>`,bodyHtml:u,onMount:({modalEl:e,bodyEl:a})=>{let o=Array.from({length:s},(e,t)=>`<span class="st-phone-set-dot${t===s-1?` is-gear`:``}"></span>`).join(``),c=a.querySelector(`.st-rl-pc-single-wrap`),l=a.querySelector(`.st-pc-editor`),u=a.querySelector(`.st-pc-nav-body`),d=a.querySelector(`.st-pc-set-body`),p=a.querySelector(`.st-pc-nav`),h=a.querySelector(`.st-pc-set`),ee=a.querySelector(`.st-pc-sim-status`),te=a.querySelector(`.st-rl-mob-single-wrap`),v=a.querySelector(`.st-rl-mob-dual-wrap`),y=a.querySelector(`.st-set-mob-dbltap`),ne=a.querySelector(`.st-phone-ear-body`),re=a.querySelector(`.st-phone-nav-body`),ie=a.querySelector(`.st-phone-set-body`),b=a.querySelector(`.st-phone-ear`),x=a.querySelector(`.st-mob-nav`),S=a.querySelector(`.st-mob-set`),C=a.querySelector(`.st-mob-sim-status`),ae=a.querySelector(`.st-phone-sim-tip`),oe=a.querySelector(`.st-phone-screen`);h&&(h.innerHTML=o),S&&(S.innerHTML=o);let w=()=>{let e=n(),o=r?e.pcReadLayoutMode===`single`:e.mobReadLayoutMode!==`dual`;for(let e of a.querySelectorAll(`[data-rl-mode-dev]`))e.classList.toggle(`is-active`,e.dataset.rlMode===(o?`single`:`dual`));if(r){c&&(c.hidden=!o),l&&(l.hidden=o);let t=f(e,dn,{navCount:5,setCount:s}),{width:n,height:r}=t.viewport;p&&(p.dataset.dir=t.nav.dir,p.style.left=H(t.nav.x,n),p.style.top=H(t.nav.y,r),p.style.width=H(t.nav.w,n),p.style.height=H(t.nav.h,r)),h&&(h.dataset.dir=t.set.dir,h.style.left=H(t.set.x,n),h.style.top=H(t.set.y,r),h.style.width=H(t.set.w,n),h.style.height=H(t.set.h,r)),ee&&(ee.classList.toggle(`is-adjusted`,t.adjusted),ee.innerHTML=t.adjusted?`<i class="fa-solid fa-wand-magic-sparkles" aria-hidden="true"></i> ${k(t.conflictNote)}`:`<i class="fa-solid fa-check" aria-hidden="true"></i> 布局正常，无重叠`)}else{te&&(te.hidden=!o),v&&(v.hidden=o);let t=_(e,i,{navCount:6,setCount:s}),{width:n,height:r}=t.viewport,c=M.mobSimMode===`collapsed`;for(let e of a.querySelectorAll(`[data-sim-mode]`))e.classList.toggle(`is-active`,e.dataset.simMode===M.mobSimMode);if(oe?.classList.toggle(`is-sim-collapsed`,c),b&&(b.hidden=!c,b.dataset.edgeSide=t.ear.side,b.style.left=H(t.ear.x,n),b.style.top=H(t.ear.y,r),b.style.width=H(t.ear.w,n),b.style.height=H(t.ear.h,r)),x&&(x.hidden=c,x.dataset.dir=t.nav.dir,x.style.left=H(t.nav.x,n),x.style.top=H(t.nav.y,r),x.style.width=H(t.nav.w,n),x.style.height=H(t.nav.h,r)),S&&(S.hidden=c,S.dataset.dir=t.set.dir,S.style.left=H(t.set.x,n),S.style.top=H(t.set.y,r),S.style.width=H(t.set.w,n),S.style.height=H(t.set.h,r)),C){if(c){C.classList.remove(`is-adjusted`);let e=ar[t.ear.side]||`右侧`;C.innerHTML=`<i class="fa-solid fa-eye-slash" aria-hidden="true"></i> 收起态：贴边按钮位于${e}（${t.ear.offset}%）`}else C.classList.toggle(`is-adjusted`,t.adjusted),C.innerHTML=t.adjusted?`<i class="fa-solid fa-wand-magic-sparkles" aria-hidden="true"></i> ${k(t.conflictNote)}`:`<i class="fa-solid fa-check" aria-hidden="true"></i> 布局正常，无重叠`}ae&&(ae.textContent=c?e.mobReadDoubleTap?`点击贴边按钮或双击屏幕可预览展开`:`点击贴边按钮可预览展开`:`点击空白处或收起按钮可预览收起`)}t?.syncSummaries?.()},se=()=>{let e=a.scrollTop,t=n();r?(c&&(c.innerHTML=os(`pc`,t)),u&&(u.innerHTML=ss(`pc`,`nav`,m(t.pcReadNavDir,t.pcReadNavV,t.pcReadNavH,`right`))),d&&(d.innerHTML=ss(`pc`,`set`,m(t.pcReadSetDir,t.pcReadSetV,t.pcReadSetH,`right`)))):(te&&(te.innerHTML=os(`mob`,t)),y&&(y.checked=!!t.mobReadDoubleTap),ne&&(ne.innerHTML=cs(t),li(ne.querySelector(`.st-mob-tab-offset`),{valEl:ne.querySelector(`.st-mob-tab-offset-val`),unit:`%`,onPreview:e=>{g(`mobReadTabOffset`,e);for(let t of ne.querySelectorAll(`[data-mob-tab-preset]`))t.classList.toggle(`is-active`,Math.abs(e-Number(t.dataset.mobTabPreset))<=2);M.mobSimMode=`collapsed`,w()},onCommit:e=>{g(`mobReadTabOffset`,e),M.mobSimMode=`collapsed`,w()}})),re&&(re.innerHTML=ss(`mob`,`nav`,m(t.mobReadNavDir,t.mobReadNavV,t.mobReadNavH,`right`))),ie&&(ie.innerHTML=ss(`mob`,`set`,m(t.mobReadSetDir,t.mobReadSetV,t.mobReadSetH,`right`)))),w(),a.scrollTop=Math.min(e,Math.max(0,a.scrollHeight-a.clientHeight))};se(),e.querySelector(`.st-phone-reset-btn`)?.addEventListener(`click`,()=>{let e=r?cr:sr;for(let t of e)g(t,ut[t]);se()}),y?.addEventListener(`change`,()=>{g(`mobReadDoubleTap`,y.checked),w()}),a.addEventListener(`change`,e=>{let n=e.target instanceof HTMLInputElement?e.target:null;n&&(n.classList.contains(`st-set-rl-autohide`)?(g(r?`pcReadAutoHide`:`mobReadAutoHide`,n.checked),t?.syncSummaries?.()):n.classList.contains(`st-set-rl-scrollup`)&&g(r?`pcReadScrollUpReveal`:`mobReadScrollUpReveal`,n.checked))}),a.addEventListener(`click`,e=>{let t=e.target instanceof Element?e.target:null;if(!t)return;let i=t.closest(`[data-rl-mode-dev]`);if(i){let e=i.dataset.rlMode===`single`?`single`:`dual`;g(r?`pcReadLayoutMode`:`mobReadLayoutMode`,e),w();return}let a=t.closest(`[data-rl-idle-select]`);if(a){let e=n(),t=Number.isFinite(Number(r?e.pcReadIdleHideSec:e.mobReadIdleHideSec))?Math.round(Number(r?e.pcReadIdleHideSec:e.mobReadIdleHideSec)):5;ia(a,or,String(t),e=>{let t=Number(e);g(r?`pcReadIdleHideSec`:`mobReadIdleHideSec`,t);let n=a.querySelector(`.st-set-select-label`),i=or.find(t=>t.value===e);n&&i&&(n.textContent=i.label)});return}let o=t.closest(`[data-rl-blank-tap]`);if(o){g(`readBlankTapMode`,o.dataset.rlBlankTap),P(o,`[data-rl-blank-tap]`);return}let s=t.closest(`[data-sim-mode]`);if(s){M.mobSimMode=s.dataset.simMode===`collapsed`?`collapsed`:`expanded`,w();return}if(t.closest(`.st-phone-ear`)){M.mobSimMode=`expanded`,w();return}if(t.closest(`.st-phone-nav-chip.is-collapse`)){M.mobSimMode=`collapsed`,w();return}let c=t.closest(`[data-mob-tab-side]`);if(c){g(`mobReadTabSide`,c.dataset.mobTabSide),M.mobSimMode=`collapsed`,se();return}let l=t.closest(`[data-mob-tab-preset]`);if(l){g(`mobReadTabOffset`,Number(l.dataset.mobTabPreset)),M.mobSimMode=`collapsed`,se();return}let u=t.closest(`[data-rl-bar]`);if(u){let e=u.dataset.rlBar===`nav`,t=r?`pcRead`:`mobRead`,i=e?`Nav`:`Set`,a=`${t}${i}Dir`,o=`${t}${i}V`,s=`${t}${i}H`,c=e?`left`:`right`;if(u.dataset.rlDir){let e=n(),t=m(u.dataset.rlDir,e[o],e[s],c);g(a,t.dir),g(o,t.v),g(s,t.hAlign)}else u.dataset.rlV?g(o,u.dataset.rlV):u.dataset.rlH&&g(s,u.dataset.rlH);r||(M.mobSimMode=`expanded`),se()}}),oe?.addEventListener(`click`,e=>{e.target.closest(`.st-phone-ear, .st-phone-nav, .st-phone-set`)||M.mobSimMode===`expanded`&&(M.mobSimMode=`collapsed`,w())}),oe?.addEventListener(`dblclick`,e=>{e.target.closest(`.st-phone-ear, .st-phone-nav, .st-phone-set`)||n().mobReadDoubleTap&&M.mobSimMode===`collapsed`&&(M.mobSimMode=`expanded`,w())})}})}function rc(e){let t=n();eo({id:`reader-order`,title:`设置项排序与折叠`,actionsHtml:`
        <button type="button" class="st-btn st-btn-ghost st-sh-act-btn st-rl-order-reset">
            <i class="fa-solid fa-rotate-left" aria-hidden="true"></i><span>恢复默认</span>
        </button>`,bodyHtml:`
        <div class="st-set-group-list">
            <div class="st-set-row">
                <div class="st-set-row-info">
                    ${F(`折叠低频设置项到「更多」`,{tip:`仅在主栏保留常用项，其余收纳进「更多」菜单`})}
                </div>
                ${I({cls:`st-set-rl-fold-enabled`,checked:t.readSetFoldEnabled!==!1,label:`折叠低频设置项到「更多」`})}
            </div>
        </div>
        <div class="st-rl-order-hint">按住左侧拖柄拖动或点击箭头调整顺序</div>
        <div class="st-rl-order-list" role="list" aria-label="阅读页设置项顺序">
            ${ls(t)}
        </div>`,onMount:({modalEl:t,bodyEl:r})=>{let i=r.querySelector(`.st-set-rl-fold-enabled`),a=r.querySelector(`.st-rl-order-list`),o=()=>{let t=n();i&&(i.checked=t.readSetFoldEnabled!==!1),a&&(a.innerHTML=ls(t)),e?.syncSummaries?.()};if(t.querySelector(`.st-rl-order-reset`)?.addEventListener(`click`,()=>{g(`readSetOrder`,[...se]),g(`readSetFolded`,[...y]),g(`readSetFoldEnabled`,ut.readSetFoldEnabled),o()}),i?.addEventListener(`change`,()=>{g(`readSetFoldEnabled`,i.checked),o()}),a?.addEventListener(`click`,e=>{let t=e.target instanceof Element?e.target:null;if(!t)return;let r=t.closest(`[data-order-move]`);if(r){let e=r.dataset.orderId,t=r.dataset.orderMove,i=tt(n().readSetOrder),a=i.indexOf(e),s=t===`up`?a-1:a+1;if(a>=0&&s>=0&&s<i.length){let[e]=i.splice(a,1);i.splice(s,0,e),g(`readSetOrder`,i),o()}return}let i=t.closest(`[data-order-fold]`);if(i){let e=i.dataset.orderFold,t=new Set(ue(n().readSetFolded));t.has(e)?t.delete(e):t.add(e),g(`readSetFolded`,[...t]),o()}}),a){let e=null,t=()=>{if(!e)return;e.item.classList.remove(`is-dragging`),a.classList.remove(`is-reordering`);let t=[...a.querySelectorAll(`.st-rl-order-item`)].map(e=>e.dataset.orderId).filter(Boolean);e=null,t.length>0&&(g(`readSetOrder`,t),o())};a.addEventListener(`pointerdown`,t=>{let n=t.target instanceof Element?t.target.closest(`.st-rl-order-drag`):null;if(!n)return;let r=n.closest(`.st-rl-order-item`);if(r instanceof HTMLElement){t.preventDefault(),e={item:r,pointerId:t.pointerId},r.classList.add(`is-dragging`),a.classList.add(`is-reordering`);try{n.setPointerCapture?.(t.pointerId)}catch{}}}),a.addEventListener(`pointermove`,t=>{if(!e||t.pointerId!==e.pointerId)return;let n=[...a.querySelectorAll(`.st-rl-order-item:not(.is-dragging)`)],r=!1;for(let i of n){let n=i.getBoundingClientRect();if(t.clientY<n.top+n.height/2){a.insertBefore(e.item,i),r=!0;break}}r||a.appendChild(e.item)}),a.addEventListener(`pointerup`,n=>{e&&n.pointerId===e.pointerId&&t()}),a.addEventListener(`pointercancel`,n=>{e&&n.pointerId===e.pointerId&&t()})}}})}function ic(e){let t=n(),r=t.mobHubLayout===`list`?`list`:`grid`;eo({id:`mob-nav`,title:`手机端导航偏好`,bodyHtml:`
            <div class="st-set-group-list">
                <div class="st-set-row">
                    <div class="st-set-row-info">
                        ${F(`进入收藏页默认展开目录`,{tip:`手机端进入「收藏」时自动展开左侧目录`})}
                    </div>
                    ${I({cls:`st-set-mob-fav-auto-sub`,checked:t.mobWsFavAutoOpenSub!==!1,label:`进入收藏页默认展开目录`})}
                </div>
                <div class="st-set-row">
                    <div class="st-set-row-info">
                        ${F(`进入设置页默认展开目录`,{tip:`手机端进入设置页时自动展开左侧目录`})}
                    </div>
                    ${I({cls:`st-set-mob-ws-auto-sub`,checked:!!t.mobWsSettingsAutoOpenSub,label:`进入设置页默认展开目录`})}
                </div>
                <div class="st-set-row">
                    <div class="st-set-row-info">
                        ${F(`底栏「酒馆」菜单样式`,{tip:`选择底栏「酒馆」按钮展开后的排布方式`})}
                    </div>
                    <div class="st-seg">
                        <button type="button" data-mob-hub="grid"${r===`grid`?` class="is-active"`:``}>网格图标</button>
                        <button type="button" data-mob-hub="list"${r===`list`?` class="is-active"`:``}>纵向列表</button>
                    </div>
                </div>
            </div>`,onMount:({bodyEl:t})=>{t.querySelector(`.st-set-mob-fav-auto-sub`)?.addEventListener(`change`,t=>{g(`mobWsFavAutoOpenSub`,t.target.checked),e?.syncSummaries?.()}),t.querySelector(`.st-set-mob-ws-auto-sub`)?.addEventListener(`change`,t=>{g(`mobWsSettingsAutoOpenSub`,t.target.checked),e?.syncSummaries?.()});for(let n of t.querySelectorAll(`[data-mob-hub]`))n.addEventListener(`click`,()=>{g(`mobHubLayout`,n.dataset.mobHub),P(n,`[data-mob-hub]`),e?.syncSummaries?.()})}})}function ac(e){if(!e||!N)return!1;switch(e){case`theme-gallery`:return ds(N),!0;case`theme-opts`:return ec(N),!0;case`other-width`:return tc(N),!0;case`reader-pc`:return nc(`pc`,N),!0;case`reader-mob`:return nc(`mob`,N),!0;case`reader-order`:return rc(N),!0;case`mob-nav`:return ic(N),!0;default:return!1}}function oc(){let e=n(),t=sn(e.skin),r=[];for(let e of dr(t?.controls))e?.label&&r.push({cardTitle:`外观与主题`,subOutlineTitle:`主题与外观`,title:e.label,desc:e.desc||`${t.label||`主题`}自定义`,sheetId:`theme-opts`});let i=window.innerWidth<=768;return r.push({cardTitle:`书架与世界书`,subOutlineTitle:`角色卡书架`,title:i?`电脑端卡片宽度`:`手机端卡片宽度`,desc:i?`宽屏下封面墙每张卡片的最小宽度`:`手机与窄屏下封面墙每张卡片的最小宽度`,sheetId:`other-width`}),r.push({cardTitle:`阅读与交互`,subOutlineTitle:``,title:`下滑阅读时自动隐藏`,desc:`向下滑动正文时自动收起阅读栏`,sheetId:i?`reader-mob`:`reader-pc`},{cardTitle:`阅读与交互`,subOutlineTitle:``,title:`向上滚动时自动展开`,desc:`向上滑动正文时重新显示阅读栏`,sheetId:i?`reader-mob`:`reader-pc`},{cardTitle:`阅读与交互`,subOutlineTitle:``,title:`无操作自动隐藏`,desc:`一段时间无操作后自动收起阅读栏`,sheetId:i?`reader-mob`:`reader-pc`},{cardTitle:`阅读与交互`,subOutlineTitle:``,title:`点击聊天空白处显隐`,desc:`点击聊天空白处显示或隐藏阅读栏`,sheetId:i?`reader-mob`:`reader-pc`},{cardTitle:`阅读与交互`,subOutlineTitle:``,title:`双击聊天区展开工具栏`,desc:`收起时双击聊天空白处即可快速展开`,sheetId:`reader-mob`},{cardTitle:`阅读与交互`,subOutlineTitle:``,title:`贴边按钮位置`,desc:`调整手机端侧边双栏收起后的贴边按钮`,sheetId:`reader-mob`},{cardTitle:`阅读与交互`,subOutlineTitle:``,title:`折叠低频设置项到「更多」`,desc:`仅在主栏保留常用项，其余收纳进「更多」菜单`,sheetId:`reader-order`},{cardTitle:`实验性功能`,subOutlineTitle:``,title:`聊天区模糊强度`,desc:`模糊强度调整`,sheetId:``},{cardTitle:`通用与维护`,subOutlineTitle:`导航与工作台`,title:`手机端打开收藏页默认展开目录`,desc:`手机端进入「收藏」时自动展开左侧目录`,sheetId:`mob-nav`},{cardTitle:`通用与维护`,subOutlineTitle:`导航与工作台`,title:`手机端打开设置页默认展开目录`,desc:`手机端进入设置页时自动展开左侧目录`,sheetId:`mob-nav`},{cardTitle:`通用与维护`,subOutlineTitle:`导航与工作台`,title:`手机端「酒馆」菜单样式`,desc:`选择底栏「酒馆」按钮展开后的排布方式`,sheetId:`mob-nav`}),r}function sc(e,{onSkinChange:r,onRerender:i,onClearLocalCache:a,onOpenModule:c}={}){if(!e)return;let l=!!e.isConnected;l&&z();let u=n(),d=window.innerWidth<=768,f=sn(u.skin),p=T(f,u.skinOptions?.[f.id]),m=us(f),ee=!!f?.capabilities?.reader,te=u.skinScope===`shell`?`shell`:`all`,_=u.fxLevel===`static`||u.fxLevel===`off`?u.fxLevel:`dynamic`,y=u.shelfMobToolbarMode===`button`||u.shelfMobToolbarMode===`fixed`?u.shelfMobToolbarMode:`scroll`,re=f?.description||`跟随酒馆当前主题与自定义样式`,b=f?.label||`当前主题`,S=f?.optionsTitle||`${b}自定义`,C=h(u.fastBlurStrength),oe=d?`手机端卡片宽度`:`电脑端卡片宽度`,se=d?86:124,E=d?186:260,le=d?u.cardWidthMobile:u.cardWidthDesktop,ue=d?`电脑端卡片宽度`:`手机端卡片宽度`,de=d?u.cardWidthDesktop:u.cardWidthMobile,et=document.createElement(`div`);et.innerHTML=`
        <div class="st-set-page">
            <section class="st-set-card">
                <header class="st-set-card-head">
                    <div class="st-set-card-title-row">
                        <i class="fa-solid fa-palette" aria-hidden="true"></i>
                        <h3 class="st-set-card-h">外观与主题</h3>
                    </div>
                </header>
                <div class="st-set-subhead">主题与外观</div>
                <div class="st-set-group-list">
                    <div class="st-set-row st-set-nav-row st-skin-entry-row" role="button" tabindex="0" data-set-sheet="theme-gallery">
                        <div class="st-skin-entry-main">
                            ${function(e,t){let n=co(e,t),r=n.style||`flat`;return`
        <span class="st-skin-preview st-skin-mini-pv is-${k(r)}" style="--pv-bg:${k(n.bg||`#232630`)};--pv-card:${k(n.card||`#ffffff`)};--pv-accent:${k(n.accent||`#4e94ff`)}" aria-hidden="true">
            <span class="st-skin-pv-bar"></span>
            <span class="st-skin-pv-body">
                <span class="st-skin-pv-tile"></span>
                <span class="st-skin-pv-tile"></span>
            </span>
        </span>`}(f,p)}
                            <div class="st-set-row-info">
                                ${F(`界面主题`,{tip:re})}
                            </div>
                        </div>
                        <div class="st-set-nav-right">
                            <span class="st-set-nav-val" data-sheet-summary="theme-gallery">${k(b)}</span>
                            <i class="fa-solid fa-chevron-right st-set-nav-chev" aria-hidden="true"></i>
                        </div>
                    </div>
                    ${ee?`<div class="st-set-row">
                        <div class="st-set-row-info">
                            ${F(`${b}生效范围`,{tip:`选择仅美化书架，或同时应用到聊天阅读页`})}
                        </div>
                        <div class="st-seg">
                            <button type="button" data-skin-scope="shell"${te===`shell`?` class="is-active"`:``}>仅书架</button>
                            <button type="button" data-skin-scope="all"${te===`all`?` class="is-active"`:``}>全部界面</button>
                        </div>
                    </div>`:``}
                    ${m?oi({sheetId:`theme-opts`,title:S,summary:uo(f,p)}):``}
                    ${f.id===`theme`?`<div class="st-set-row">
                        <div class="st-set-row-info">
                            ${F(`同步酒馆边栏外观`,{tip:`关闭后保持统一的深色边栏`})}
                        </div>
                        ${I({cls:`st-set-sync-theme-chrome`,checked:u.syncThemeChrome!==!1,label:`同步酒馆边栏外观`})}
                    </div>`:``}
                </div>

                <div class="st-set-subhead">氛围动效</div>
                <div class="st-set-group-list">
                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${F(`书架氛围特效`,{tip:`控制书架背景的雨滴、飘雪等动态效果`})}
                        </div>
                        <div class="st-seg">
                            <button type="button" data-fx-level="dynamic"${_===`dynamic`?` class="is-active"`:``}>动态</button>
                            <button type="button" data-fx-level="static"${_===`static`?` class="is-active"`:``}>静态</button>
                            <button type="button" data-fx-level="off"${_===`off`?` class="is-active"`:``}>关闭</button>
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
                </header>
                <div class="st-set-subhead">角色卡书架</div>
                <div class="st-set-group-list">
                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${F(`默认视图`)}
                        </div>
                        <div class="st-seg">
                            <button type="button" data-view="cover"${u.view===`cover`?` class="is-active"`:``}>封面墙</button>
                            <button type="button" data-view="grid"${u.view===`grid`?` class="is-active"`:``}>详情网格</button>
                            <button type="button" data-view="list"${u.view===`list`?` class="is-active"`:``}>列表</button>
                        </div>
                    </div>

                    <div class="st-set-row st-set-range-row">
                        <div class="st-set-row-info">
                            ${F(oe)}
                        </div>
                        <div class="st-set-range-wrap">
                            <input type="range" class="st-set-width-cur" min="${se}" max="${E}" step="4" value="${le}">
                            <span class="st-set-range-val st-val-cur">${le}px</span>
                        </div>
                    </div>

                    ${oi({sheetId:`other-width`,title:ue,summary:`${de}px`})}

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${F(`点击角色卡`,{tip:`选择点击卡片时直接进入对话，或先查看详情与存档`})}
                        </div>
                        <div class="st-seg">
                            <button type="button" data-click="open"${u.clickAction===`open`?` class="is-active"`:``}>直接对话</button>
                            <button type="button" data-click="detail"${u.clickAction===`detail`?` class="is-active"`:``}>查看详情</button>
                        </div>
                    </div>

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${F(`手机端工具栏`,{tip:`下滑找卡时自动收起顶栏，留出更大视野`})}
                        </div>
                        <div class="st-seg">
                            <button type="button" data-mob-toolbar="scroll"${y===`scroll`?` class="is-active"`:``}>下滑隐藏</button>
                            <button type="button" data-mob-toolbar="button"${y===`button`?` class="is-active"`:``}>按键收起</button>
                            <button type="button" data-mob-toolbar="fixed"${y===`fixed`?` class="is-active"`:``}>始终显示</button>
                        </div>
                    </div>

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${F(`显示角色标签`)}
                        </div>
                        ${I({cls:`st-set-badge`,checked:!!u.showBadge,label:`显示角色标签`})}
                    </div>

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${F(`显示最近阅读时间`)}
                        </div>
                        ${I({cls:`st-set-time`,checked:!!u.showTime,label:`显示最近阅读时间`})}
                    </div>
                </div>

                <div class="st-set-subhead">世界书</div>
                <div class="st-set-group-list">
                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${F(`书库默认视图`)}
                        </div>
                        <div class="st-seg">
                            <button type="button" data-wiview="grid"${u.wiBookView===`list`?``:` class="is-active"`}>卡片网格</button>
                            <button type="button" data-wiview="list"${u.wiBookView===`list`?` class="is-active"`:``}>紧凑列表</button>
                        </div>
                    </div>

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${F(`默认隐藏角色绑定世界书`,{tip:`打开书库时优先显示未绑定角色的独立世界书`})}
                        </div>
                        ${I({cls:`st-set-wi-hide-bound`,checked:!!u.wiHideBound,label:`默认隐藏角色绑定世界书`})}
                    </div>

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${F(`按注入位置分组显示条目`,{tip:`按条目在提示词中的注入位置分类显示`})}
                        </div>
                        ${I({cls:`st-set-wi-group-pos`,checked:!!u.wiGroupByPos,label:`按注入位置分组显示条目`})}
                    </div>

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${F(`默认展开长条目正文`)}
                        </div>
                        ${I({cls:`st-set-wi-expand-default`,checked:!!u.wiExpandContentByDefault,label:`默认展开长条目正文`})}
                    </div>
                </div>
            </section>

            <section class="st-set-card st-set-reader-layout-card">
                <header class="st-set-card-head">
                    <div class="st-set-card-title-row">
                        <i class="fa-solid fa-sliders" aria-hidden="true"></i>
                        <h3 class="st-set-card-h">阅读与交互</h3>
                    </div>
                </header>
                <div class="st-set-group-list">
                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${F(`阅读划词工具栏`,{tip:`选中正文时弹出菜单，方便高亮、记笔记或引用`})}
                        </div>
                        ${I({cls:`st-set-rl-sel-toolbar`,checked:u.readSelectionToolbar!==!1,label:`阅读划词工具栏`})}
                    </div>
                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${F(`自动隐藏快速回复栏`,{tip:`常态收起快速回复栏，点击输入框时再显示`})}
                        </div>
                        ${I({cls:`st-set-rl-qr-autohide`,checked:!!u.readQrAutoHide,label:`自动隐藏快速回复栏`})}
                    </div>
                    ${oi({sheetId:`reader-pc`,title:`电脑端阅读栏布局`,summary:es(`pc`,u),badge:d?``:`当前`})}
                    ${oi({sheetId:`reader-mob`,title:`手机端阅读栏布局`,summary:es(`mob`,u),badge:d?`当前`:``})}
                    ${oi({sheetId:`reader-order`,title:`设置项排序与折叠`,summary:ts(u)})}
                </div>
            </section>

            <section class="st-set-card">
                <header class="st-set-card-head">
                    <div class="st-set-card-title-row">
                        <i class="fa-regular fa-bell" aria-hidden="true"></i>
                        <h3 class="st-set-card-h">消息通知</h3>
                    </div>
                </header>
                <div class="st-set-group-list">
                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${F(`优化通知弹窗与通知中心`,{tip:`关闭后恢复酒馆原生通知样式`})}
                        </div>
                        <div class="st-set-inline-acts">
                            <button type="button" class="st-set-pill-btn st-set-open-notif-center"${u.modernNotifications===!1?` hidden`:``} title="查看历史通知">
                                <i class="fa-regular fa-bell" aria-hidden="true"></i>
                                <span>打开通知中心</span>
                            </button>
                            ${I({cls:`st-set-modern-notif`,checked:u.modernNotifications!==!1,label:`优化通知弹窗与通知中心`})}
                        </div>
                    </div>

                    <div class="st-set-row st-set-notif-sub"${u.modernNotifications===!1?` hidden`:``}>
                        <div class="st-set-row-info">
                            ${F(`点击弹窗行为`,{tip:`点击消息弹窗时清除或打开通知中心查看`})}
                        </div>
                        ${ai({cls:`st-set-notif-click-act`,label:lt.find(e=>e.value===(u.notifClickAction||`dismiss`))?.label||`点击清除`,ariaLabel:`点击弹窗行为`})}
                    </div>

                    <div class="st-set-row st-set-notif-sub"${u.modernNotifications===!1?` hidden`:``}>
                        <div class="st-set-row-info">
                            ${F(`电脑端弹窗位置`,{tip:`与酒馆原生通知位置设置保持同步`})}
                        </div>
                        ${ai({cls:`st-set-notif-pos`,label:t.find(e=>e.value===ct())?.label||`顶部居中`,ariaLabel:`电脑端弹窗位置`})}
                    </div>

                    <div class="st-set-row st-set-notif-sub"${u.modernNotifications===!1?` hidden`:``}>
                        <div class="st-set-row-info">
                            ${F(`未读红点提示`,{tip:`有遗漏通知时在图标上显示红点`})}
                        </div>
                        ${I({cls:`st-set-notif-badge`,checked:u.notifShowBadge!==!1,label:`未读红点提示`})}
                    </div>

                    <div class="st-set-row st-set-notif-sub"${u.modernNotifications===!1?` hidden`:``}>
                        <div class="st-set-row-info">
                            ${F(`免打扰模式`,{tip:`仅弹出错误通知，其余收入通知中心`})}
                        </div>
                        ${I({cls:`st-set-notif-dnd`,checked:!!u.notifDnd,label:`免打扰模式`})}
                    </div>
                </div>
            </section>

            <section class="st-set-card">
                <header class="st-set-card-head">
                    <div class="st-set-card-title-row">
                        <i class="fa-solid fa-flask" aria-hidden="true"></i>
                        <h3 class="st-set-card-h">实验性功能</h3>
                    </div>
                </header>
                <div class="st-set-group-list">
                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${F(`自动整理扩展悬浮按钮`,{tip:`将其他扩展的悬浮按钮整齐停靠在阅读页边缘`})}
                        </div>
                        ${I({cls:`st-set-manage-floats`,checked:!!u.manageFloatingWidgets,label:`自动整理扩展悬浮按钮`})}
                    </div>

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${F(`极速批量导入`,{tip:`大幅加快大批量导入角色卡的速度`})}
                        </div>
                        ${I({cls:`st-set-exp-batch-importer`,checked:!!u.experimentalBatchImporter,label:`极速批量导入`})}
                    </div>

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${F(`更好的模糊`,{tip:`替换酒馆原生模糊效果，性能更好`})}
                        </div>
                        <div class="st-set-inline-acts">
                            <button type="button" class="st-set-pill-btn st-set-fast-blur-btn"${u.experimentalFastBlur?``:` hidden`} title="模糊强度调整">
                                <i class="fa-solid fa-sliders" aria-hidden="true"></i>
                                <span class="st-val-fast-blur">${C}px</span>
                            </button>
                            ${I({cls:`st-set-exp-fast-blur`,checked:!!u.experimentalFastBlur,label:`更好的模糊`})}
                        </div>
                    </div>
                </div>
            </section>

            <section class="st-set-card st-set-upd-card"></section>
        </div>`;let D=et.querySelector(`.st-set-upd-card`),tt=()=>{if(!e.isConnected)return;let t=n(),r=sn(t.skin),i=T(r,t.skinOptions?.[r.id]),a=(t,n)=>{let r=e.querySelector(`[data-sheet-summary="${t}"]`);r&&(r.textContent=n)};a(`theme-gallery`,r.label||`当前主题`),a(`theme-opts`,uo(r,i)),a(`other-width`,`${d?t.cardWidthDesktop:t.cardWidthMobile}px`),a(`reader-pc`,es(`pc`,t)),a(`reader-mob`,es(`mob`,t)),a(`reader-order`,ts(t)),a(`mob-nav`,ns(t))},nt=(t,n)=>{if(!t)return;let r=co(t,n),i=[e.isConnected?e.querySelector(`.st-skin-mini-pv`):null,B?.querySelector(`.st-skin-card[data-skin='${t.id}'] .st-skin-preview`)||null];for(let e of i)e instanceof HTMLElement&&(e.style.setProperty(`--pv-bg`,r.bg||`#232630`),e.style.setProperty(`--pv-card`,r.card||`#ffffff`),e.style.setProperty(`--pv-accent`,r.accent||`#4e94ff`))},rt=(t=null,n=``)=>{ur(e,t,n,()=>{sc(e,{onSkinChange:r,onRerender:i,onClearLocalCache:a,onOpenModule:c}),i?.({preserveScroll:!0})})},it=({prevNativeTheme:e=``,anchorEl:t=null,anchorSelector:n=``}={})=>{nn({syncNative:!0,prevNativeTheme:e,onThemeReady:()=>r?.()}),r?.(),rt(t,n)},at=(t,{initial:r=!1}={})=>{if(!D||!r&&!D.isConnected)return;let i=()=>{let e=n(),r=e.wsLayoutMode===`paged`?`paged`:`scroll`,i=t||s(),o=`v${String(i.localVersion||`0.5.1`).replace(/^v/i,``)}`,c=i.status===`checking`?`检查中`:i.hasUpdate?`新版本 ${i.remoteVersion===`新提交`?``:`v${String(i.remoteVersion).replace(/^v/i,``)}`}`.trim():i.status===`latest`?`已是最新`:i.status===`error`?`检查失败`:``,l=ni(),u=ti(l.bytes);D.innerHTML=`
                <header class="st-set-card-head">
                    <div class="st-set-card-title-row">
                        <i class="fa-solid fa-gear" aria-hidden="true"></i>
                        <h3 class="st-set-card-h">通用与维护</h3>
                    </div>
                </header>
                <div class="st-set-subhead">导航与工作台</div>
                <div class="st-set-group-list">
                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${F(`设置页浏览方式`,{tip:`选择整页滚动浏览，或每次仅显示一个分组`})}
                        </div>
                        <div class="st-seg">
                            <button type="button" data-ws-layout="scroll"${r===`scroll`?` class="is-active"`:``}>平铺滚动</button>
                            <button type="button" data-ws-layout="paged"${r===`paged`?` class="is-active"`:``}>分页浏览</button>
                        </div>
                    </div>

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${F(`显示设置收藏栏`,{tip:`在导航栏显示「收藏」入口，快速打开常用设置`})}
                        </div>
                        ${I({cls:`st-set-ws-favorites`,checked:e.showWorkspaceFavorites!==!1,label:`显示设置收藏栏`})}
                    </div>

                    ${oi({sheetId:`mob-nav`,title:`手机端导航偏好`,summary:ns(e)})}
                </div>

                <div class="st-set-subhead">版本与维护</div>
                <div class="st-set-group-list">
                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${F(`使用向导`,{tip:`重新打开新手引导，快速配置外观与习惯`})}
                        </div>
                        <button type="button" class="st-btn st-btn-ghost st-set-rerun-guide">
                            <i class="fa-solid fa-wand-magic-sparkles" aria-hidden="true"></i> 打开引导
                        </button>
                    </div>

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">
                                BetterTavern UI · ${k(o)}
                                ${c?`<span class="st-set-badge-now${i.hasUpdate?` is-accent`:``}">${k(c)}</span>`:``}
                            </span>
                        </div>
                        <div class="st-set-upd-acts">
                            <button type="button" class="st-btn st-btn-ghost st-set-check-upd"${i.status===`checking`?` disabled`:``}>
                                <i class="fa-solid ${i.status===`checking`?`fa-spinner fa-spin`:`fa-rotate`}"></i>
                                ${i.status===`checking`?`检查中…`:`检查更新`}
                            </button>
                            ${i.hasUpdate?`<button type="button" class="st-btn st-btn-primary st-set-do-upd">
                                           <i class="fa-solid fa-cloud-arrow-down"></i> 立即更新
                                       </button>`:``}
                        </div>
                    </div>

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">
                                浏览器本地缓存
                                <span class="st-set-storage-pill">${k(u)}</span>
                                ${ii(`保存游玩时长、字数统计、分组折叠记忆等本机数据`)}
                            </span>
                        </div>
                        <button type="button" class="st-btn st-btn-ghost st-set-clear-cache"${l.count===0?` disabled`:``}>清除缓存</button>
                    </div>

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${F(`恢复默认设置`,{tip:`将本插件的所有界面设置重置为默认值`})}
                        </div>
                        <button type="button" class="st-btn st-btn-ghost st-set-reset">恢复默认</button>
                    </div>
                </div>`;for(let e of D.querySelectorAll(`[data-ws-layout]`))e.addEventListener(`click`,()=>{g(`wsLayoutMode`,e.dataset.wsLayout),P(e,`[data-ws-layout]`)});D.querySelector(`.st-set-ws-favorites`)?.addEventListener(`change`,e=>{g(`showWorkspaceFavorites`,e.target.checked)}),D.querySelector(`.st-set-rerun-guide`)?.addEventListener(`click`,()=>{v({step:0,onDone:()=>rt()})}),D.querySelector(`.st-set-check-upd`)?.addEventListener(`click`,()=>{ce({force:!0}).then(e=>{e?.throttled&&globalThis.toastr?.info?.(`刚刚已检查过更新，请稍后再试`)})}),D.querySelector(`.st-set-do-upd`)?.addEventListener(`click`,()=>{x()}),D.querySelector(`.st-set-clear-cache`)?.addEventListener(`click`,()=>{let e=ni();e.count===0?at(s()):ao({title:`清除浏览器本地缓存`,lead:`确定要清除本插件在当前浏览器中保存的本地缓存吗？当前占用约 ${ti(e.bytes)}，清除后将清空以下内容：`,items:[`游玩时长与字数统计（游玩时长会清零，字数将在下次查看存档时重新计算）`,`分组折叠状态、引导提示记录与更新检查记录`,`本机界面加载缓存`],safeNote:`不会删除角色卡、聊天记录、世界书、世界书分组及已同步的界面设置。`,confirmLabel:`确认清除`,onConfirm:()=>{ri({onAfterClear:a}),at(s()),globalThis.toastr?.success?.(`已清除浏览器本地缓存`)}})}),D.querySelector(`.st-set-reset`)?.addEventListener(`click`,()=>{ao({title:`恢复默认设置`,lead:`确定要将本插件的所有界面设置恢复为默认值吗？此操作无法撤销，将重置以下内容：`,items:[`外观主题、自定义配色与生效范围（若启用了内置阅读页主题，将还原回原酒馆主题）`,`书架视图、卡片宽度、点击行为与世界书默认选项`,`阅读页工具栏布局及实验性功能开关`],safeNote:`不会删除角色卡、聊天记录、世界书、世界书分组及游玩统计。`,confirmLabel:`确认恢复默认`,onConfirm:()=>{let e=n().prevNativeTheme;ae(),it({prevNativeTheme:e}),globalThis.toastr?.success?.(`已恢复默认设置`)}})})};r?i():ur(e,null,``,i)};at(s(),{initial:!0}),e.replaceChildren(...et.childNodes),l&&(N={host:e,onSkinChange:r,onOpenModule:c,commitSkin:it,syncSummaries:tt,syncSkinPreview:nt});let ot=e.querySelector(`.st-set-page`);l&&sa(ot),ot?.addEventListener(`click`,e=>{let t=e.target instanceof Element?e.target:null;if(!t||t.closest(`.st-set-info-btn`))return;let n=t.closest(`[data-set-sheet]`);n&&ac(n.dataset.setSheet)}),ot?.addEventListener(`keydown`,e=>{if(e.key!==`Enter`&&e.key!==` `)return;let t=e.target instanceof Element?e.target.closest(`[data-set-sheet]`):null;t&&!e.target.closest(`.st-set-info-btn`)&&(e.preventDefault(),ac(t.dataset.setSheet))}),typeof e._btuUnsubUpdater==`function`&&(e._btuUnsubUpdater(),e._btuUnsubUpdater=null),l&&(e._btuUnsubUpdater=o(t=>{!e.isConnected||!D?.isConnected?(e._btuUnsubUpdater?.(),e._btuUnsubUpdater=null):at(t)}));for(let t of e.querySelectorAll(`[data-skin-scope]`))t.addEventListener(`click`,()=>{let e=t.dataset.skinScope;g(`skinScope`,e),it({anchorEl:t,anchorSelector:`[data-skin-scope="${e}"]`})});for(let t of e.querySelectorAll(`[data-fx-level]`))t.addEventListener(`click`,()=>{g(`fxLevel`,t.dataset.fxLevel),A(f.id),r?.(),P(t,`[data-fx-level]`)});e.querySelector(`.st-set-sync-theme-chrome`)?.addEventListener(`change`,e=>{g(`syncThemeChrome`,e.target.checked)});for(let t of e.querySelectorAll(`[data-view]`))t.addEventListener(`click`,()=>{g(`view`,t.dataset.view),P(t,`[data-view]`)});for(let t of e.querySelectorAll(`[data-click]`))t.addEventListener(`click`,()=>{g(`clickAction`,t.dataset.click),P(t,`[data-click]`)});for(let t of e.querySelectorAll(`[data-mob-toolbar]`))t.addEventListener(`click`,()=>{g(`shelfMobToolbarMode`,t.dataset.mobToolbar),P(t,`[data-mob-toolbar]`)});for(let t of e.querySelectorAll(`[data-wiview]`))t.addEventListener(`click`,()=>{g(`wiBookView`,t.dataset.wiview),P(t,`[data-wiview]`)});li(e.querySelector(`.st-set-width-cur`),{valEl:e.querySelector(`.st-val-cur`),unit:`px`,onCommit:e=>g(d?`cardWidthMobile`:`cardWidthDesktop`,e)}),e.querySelector(`.st-set-badge`)?.addEventListener(`change`,e=>g(`showBadge`,e.target.checked)),e.querySelector(`.st-set-time`)?.addEventListener(`change`,e=>g(`showTime`,e.target.checked)),e.querySelector(`.st-set-wi-hide-bound`)?.addEventListener(`change`,e=>g(`wiHideBound`,e.target.checked)),e.querySelector(`.st-set-wi-group-pos`)?.addEventListener(`change`,e=>g(`wiGroupByPos`,e.target.checked)),e.querySelector(`.st-set-wi-expand-default`)?.addEventListener(`change`,e=>g(`wiExpandContentByDefault`,e.target.checked)),e.querySelector(`.st-set-rl-sel-toolbar`)?.addEventListener(`change`,e=>{g(`readSelectionToolbar`,e.target.checked)}),e.querySelector(`.st-set-rl-qr-autohide`)?.addEventListener(`change`,e=>{g(`readQrAutoHide`,e.target.checked)});let st=[...e.querySelectorAll(`.st-set-notif-sub`)],O=e.querySelector(`.st-set-open-notif-center`);e.querySelector(`.st-set-modern-notif`)?.addEventListener(`change`,e=>{let t=e.target.checked;g(`modernNotifications`,t);for(let e of st)e.hidden=!t;O&&(O.hidden=!t)}),O?.addEventListener(`click`,()=>{ne()});let ut=e.querySelector(`.st-set-notif-click-act`);ut?.addEventListener(`click`,()=>{let e=n().notifClickAction||`dismiss`;ia(ut,lt,e,e=>{g(`notifClickAction`,e);let t=ut.querySelector(`.st-set-select-label`),n=lt.find(t=>t.value===e);t&&n&&(t.textContent=n.label)})});let dt=e.querySelector(`.st-set-notif-pos`);dt?.addEventListener(`click`,()=>{let e=ct();ia(dt,t,e,e=>{ie(e);let n=dt.querySelector(`.st-set-select-label`),r=t.find(t=>t.value===e);n&&r&&(n.textContent=r.label)})}),e.querySelector(`.st-set-notif-badge`)?.addEventListener(`change`,e=>{g(`notifShowBadge`,e.target.checked)}),e.querySelector(`.st-set-notif-dnd`)?.addEventListener(`change`,e=>{g(`notifDnd`,e.target.checked)}),e.querySelector(`.st-set-manage-floats`)?.addEventListener(`change`,e=>g(`manageFloatingWidgets`,e.target.checked)),e.querySelector(`.st-set-exp-batch-importer`)?.addEventListener(`change`,e=>g(`experimentalBatchImporter`,e.target.checked));let en=e.querySelector(`.st-set-exp-fast-blur`),tn=e.querySelector(`.st-set-fast-blur-btn`),rn=e.querySelector(`.st-val-fast-blur`);en?.addEventListener(`change`,e=>{let t=e.target.checked;g(`experimentalFastBlur`,t),tn&&(tn.hidden=!t),!t&&R?.kind===`slider`&&z()}),tn?.addEventListener(`click`,()=>{if(R?.kind===`slider`&&R.anchorEl===tn){z();return}let e=h(n().fastBlurStrength);aa(tn,{title:`模糊强度调整`,min:2,max:28,step:1,value:e,unit:`px`,onPreview:e=>{let t=h(e);rn&&(rn.textContent=`${t}px`),w({enabled:!0,radius:t})},onCommit:e=>{let t=h(e);rn&&(rn.textContent=`${t}px`),g(`fastBlurStrength`,t)}})})}var cc=`st-workspace`,lc=`better-tavern-ui:ws-drawer-collapsed:v1`,uc={"st-ws-favorites":{title:`收藏`,icon:`fa-solid fa-star`,mode:`favorites`},worldinfo:{title:`世界书`,icon:`fa-solid fa-book-atlas`,mode:`custom-wi`},"ai-config-button":{title:`AI 响应配置`,icon:`fa-solid fa-sliders`,mode:`ai-config`},"sys-settings-button":{title:`API 连接`,icon:`fa-solid fa-plug`,mode:`generic`},"advanced-formatting-button":{title:`AI 回复格式化`,icon:`fa-solid fa-font`,mode:`formatting`},"user-settings-button":{title:`用户设置`,icon:`fa-solid fa-user-cog`,mode:`user-settings`},"backgrounds-button":{title:`背景图片`,icon:`fa-solid fa-panorama`,mode:`generic`},"extensions-settings-button":{title:`扩展程序`,icon:`fa-solid fa-cubes`,mode:`extensions`},"persona-management-button":{title:`用户设定`,icon:`fa-solid fa-face-smile`,mode:`generic`},rightNavHolder:{title:`角色管理`,icon:`fa-solid fa-address-card`,mode:`generic`},"st-ui-settings":{title:`界面设置`,icon:`fa-solid fa-gear`,mode:`custom-settings`}},dc={worldinfo:`世界书 Lorebook 词条 全局激活 扫描 递归 绑定`,"WI-SP-button":`世界书 全局设置 扫描深度 预算 token 递归`,"ai-config-button":`AI 响应配置 预设 温度 Temperature 采样 提示词 Prompt Manager Logit Bias 流式`,"sys-settings-button":`API 连接 OpenAI Claude Gemini DeepSeek NovelAI Text Completion 密钥 模型 Endpoint`,"advanced-formatting-button":`AI 回复格式化 上下文 Context Instruct 指令 系统提示词 推理 Tokenizer 停止词`,"user-settings-button":`用户设置 UI 主题 美化 自定义 CSS 快捷键 表情包 字体`,"backgrounds-button":`背景图片 壁纸 上传 背景适配`,"extensions-settings-button":`扩展程序 插件 图像描述 Caption 总结 Summarize Agent Regex 正则 Quick Reply 快速回复 TTS`,"persona-management-button":`用户设定 Persona 人设 头像 简介 绑定`,rightNavHolder:`角色管理 角色卡 编辑 描述 开场白 群聊`,"st-ui-settings":`界面设置 皮肤 主题 极简 玻璃 液态玻璃 纸质 文库纸 暮色纸 书架 卡片 宽度 手机端工具栏 下滑隐藏 按键收起 始终显示 平铺 分页 收藏 目录 大纲 边栏 自动展开 手机 阅读页 顶栏 单栏 双栏 整合 折叠 排序 贴边按钮 耳标 布局 横向 纵向 双击 单击 防误触 快速回复 QR 自动隐藏 半隐藏 实验性 悬浮按钮 批量导入 更好的模糊 模糊 缓存 清除 清理 存储 恢复默认 重置`},el=[`st-ws-hosted`,`st-ws-mode-ext`,`st-ws-mode-user-settings`,`st-ws-mode-formatting`,`st-ws-mode-ai-config`,`st-ws-mode-flat`,`st-ws-mode-tt-assistant`,`st-ws-sec-block`,`st-ws-stack-cols`,`st-ws-anchor-flash`,`st-ws-paged-hidden`,`st-ws-ext-flat-cols`,`st-ws-order-parent`,`st-ws-order-item`,`st-ws-block-hidden`,`st-ws-sec-collapsed`],tl=null,nl=null,rl=null,il=new Map;function al(){if(rl)return rl;try{let e=localStorage.getItem(lc),t=e?JSON.parse(e):null;rl=t&&typeof t==`object`&&!Array.isArray(t)?t:{}}catch{rl={}}return rl}function ol(){if(rl)try{localStorage.setItem(lc,JSON.stringify(rl))}catch{}}function sl(){rl={};try{localStorage.removeItem(lc)}catch{}}function cl(e,t,n=0){let r=t.id||``,i=t.parentElement&&t.parentElement.id&&t.parentElement.id!==`extensions_settings`&&t.parentElement.id!==`extensions_settings2`?t.parentElement.id:``,a=sd(t,`drawer-${n}`);return`${e||`ws`}::${r||i||a}`}function ll(e){if(!j(e))return null;let t=e.querySelector(`:scope > .inline-drawer-content`),n=[...e.querySelectorAll(`.inline-drawer-toggle`)].find(t=>t.closest(`.inline-drawer`)===e);return{content:t,toggle:n,icon:n?.matches(`.inline-drawer-icon`)?n:n?.querySelector(`.inline-drawer-icon`)}}function ul(e){if(!j(e))return!1;let t=ll(e);if(!t)return!1;if(j(t.icon)&&typeof tl?.isInlineDrawerOpen==`function`)try{return!!tl.isInlineDrawerOpen(e)}catch{}return t.icon?.classList.contains(`up`)?!0:t.icon?.classList.contains(`down`)?!1:j(t.content)?getComputedStyle(t.content).display!==`none`:!1}function U(e,t){if(!j(e))return;let n=!!t,r=ll(e);if(r){if(j(r.icon)&&typeof tl?.setInlineDrawerOpen==`function`)try{!!tl.isInlineDrawerOpen?.(e)!==n&&tl.setInlineDrawerOpen(e,n);return}catch{}j(r.icon)&&(r.icon.classList.toggle(`up`,n),r.icon.classList.toggle(`down`,!n),r.icon.classList.contains(`fa-circle-chevron-down`)||r.icon.classList.contains(`fa-circle-chevron-up`))&&(r.icon.classList.toggle(`fa-circle-chevron-up`,n),r.icon.classList.toggle(`fa-circle-chevron-down`,!n)),j(r.content)&&(r.content.style.display=n?`block`:`none`)}}function dl(){try{let e=window.TauriTavernAndroidSystemUiBridge;if(typeof e?.isImmersiveFullscreenEnabled==`function`)return!!e.isImmersiveFullscreenEnabled()}catch{}return!1}function eu(){document.body.classList.toggle(`st-mob-fullscreen`,dl()),W.els?.mobMoreMenu&&!W.els.mobMoreMenu.hidden&&W.els.mobMoreBtn&&on(W.els.mobMoreMenu,W.els.mobMoreBtn,{align:`end`,preferSide:`bottom`,gap:6,margin:8,safeBottom:66,maxHeight:360})}function tu(e,t){let n=globalThis.__TAURITAVERN_PANEL_RUNTIME__,r=e?.dataset?.ttRuntimeSlotId;if(n&&r&&e?.isConnected)try{n.setVisible?.(r,!!t),t&&n.reconcile?.()}catch{}}function nu(e,t){if(e){if(typeof tl?.setTopLevelDrawerOpen==`function`)try{tl.setTopLevelDrawerOpen(e,!!t);return}catch{}e.classList.toggle(`openDrawer`,!!t),e.classList.toggle(`closedDrawer`,!t),t&&e.style.display===`none`&&e.style.removeProperty(`display`)}}var W={mounted:!1,root:null,els:null,activeModule:null,hosted:null,subItems:[],activeSubId:null,activeFavKey:null,subQuery:``,organizing:!1,hiddenSecOpen:!1,favPickerOpen:!1,favPickerTab:`quick`,favPickerQuery:``,suppressSubClickUntil:0,ctxMenuEl:null,scrollSpyRaf:0,scrollSpyLockUntil:0,refreshAnchorsTimer:0,hostedObserver:null,onStateChange:null,onMountWorldInfo:null,onUnmountWorldInfo:null,onSkinChange:null,getQuickTools:null,triggerQuickTool:null,outsidePointerHandler:null,escHandler:null,unsubPrefs:null,unsubFavs:null,unbindSwipe:null},ru={"st-quick-tt":{title:`TT 工具`,icon:`fa-solid fa-bolt`,mode:`quick-tool`},"st-quick-community":{title:`插件菜单`,icon:`fa-solid fa-wand-magic-sparkles`,mode:`quick-tool`},"st-quick-topbar":{title:`顶栏插件`,icon:`fa-solid fa-puzzle-piece`,mode:`quick-tool`}};function G(e){if(uc[e])return uc[e];if(ru[e])return ru[e];let t=document.getElementById(e),n=t?.querySelector(`:scope > .drawer-toggle .drawer-icon`);return{title:n?.getAttribute(`title`)||t?.querySelector(`:scope > .drawer-toggle`)?.getAttribute(`title`)||e,icon:[...n?.classList??[]].filter(e=>e.startsWith(`fa-`)).join(` `)||`fa-solid fa-puzzle-piece`,mode:`generic`}}function iu(){let e=document.getElementById(`top-settings-holder`),t=[];if(n().showWorkspaceFavorites!==!1&&t.push({id:de,...uc[de]}),e)for(let n of e.querySelectorAll(`:scope > .drawer`)){let e=n.id;e&&r.has(e)&&(e===`WI-SP-button`?t.push({id:`worldinfo`,...uc.worldinfo}):t.push({id:e,...G(e)}))}return t.push({id:`st-ui-settings`,...uc[`st-ui-settings`]}),t}function au(e){if(!e)return;le(e),e.classList.remove(...el),delete e.dataset.btuSecTitle;let t=el.map(e=>`.${e}`).join(`,`);for(let n of e.querySelectorAll(t))n.classList.remove(...el),n.style.removeProperty(`--btu-ws-order`);for(let t of e.querySelectorAll(`[data-btu-drawer-key]`))delete t.dataset.btuDrawerKey;for(let t of e.querySelectorAll(`[data-btu-sec-title]`))delete t.dataset.btuSecTitle;for(let t of e.querySelectorAll(`[data-btu-ext-item]`))delete t.dataset.btuExtItem}function ou(){return n().wsLayoutMode===`paged`?`paged`:`scroll`}function su(){let e=W.els?.stage;if(e){e.classList.remove(`is-paged-mode`);for(let t of e.querySelectorAll(`.st-ws-paged-hidden`))t.classList.remove(`st-ws-paged-hidden`)}}function cu(e,t){let n=t;for(;n&&n!==e&&n.parentElement;){let e=n.parentElement;for(let t of[...e.children])t!==n&&j(t)&&t.classList.add(`st-ws-paged-hidden`);n=e}}function lu(e){let t=W.subItems.findIndex(t=>t.id===e);if(t<0)return W.subItems[0]||null;if(W.subItems[t].kind!==`anchor-sub`)return W.subItems[t];for(let e=t-1;e>=0;e--)if(W.subItems[e].kind!==`anchor-sub`)return W.subItems[e];return W.subItems[t]}function uu(e){if(!j(e))return;let t=e,n=W.hosted?.node||W.els?.stage;for(;t&&(!n||n.contains(t)||t===n)&&(E(t,`DETAILS`)&&!t.open&&(t.open=!0),t.classList?.contains(`inline-drawer`)&&U(t,!0),t!==n);)t=t.parentElement}function du(e=W.activeSubId){let t=W.els?.stage;if(!t||W.activeModule===`st-ws-favorites`||(su(),!(ou()===`paged`&&W.subItems.length>1)))return;let n=W.subItems.find(t=>t.id===e)||W.subItems[0];if(!n)return;let r=lu(n.id)||n;if(W.activeModule===`st-ui-settings`){t.classList.add(`is-paged-mode`);let e=n.el?.closest?.(`.st-set-card`)||r.el||n.el;for(let n of t.querySelectorAll(`.st-set-card`))n!==e&&n.classList.add(`st-ws-paged-hidden`);return}let i=W.hosted?.node;if(!i||i.classList.contains(`st-ws-mode-tt-assistant`))return;t.classList.add(`is-paged-mode`);let a=W.hosted.mode;if(uu(n.el),a===`user-settings`){let e=i.querySelector(`#user-settings-block-content`),t=[i.querySelector(`#UI-Theme-Block`),i.querySelector(`#UI-Customization`),i.querySelector(`#power-user-options-block`)].filter(Boolean),a=[...i.children].filter(t=>j(t)&&t!==e);if(r.id===`us-top`)e&&e.classList.add(`st-ws-paged-hidden`);else{for(let e of a)e.classList.add(`st-ws-paged-hidden`);let e=t.find(e=>e===n.el||e.contains(n.el)||e===r.el)||t[0];for(let n of t)n!==e&&n.classList.add(`st-ws-paged-hidden`)}return}if(a===`formatting`){let e=[i.querySelector(`#ContextSettings`),i.querySelector(`#InstructSettingsColumn`),i.querySelector(`#SystemPromptColumn`)].filter(Boolean);if(n.kind!==`tt-assistant`){let t=e.find(e=>e===n.el||e.contains(n.el)||e===r.el)||e[0];for(let n of e)n!==t&&n.classList.add(`st-ws-paged-hidden`)}return}if(a===`extensions`){let e=i.querySelector(`#extensions_settings`),t=i.querySelector(`#extensions_settings2`),n=e?.parentElement&&e.parentElement!==i?e.parentElement:null,a=[...i.children].filter(r=>j(r)&&r!==n&&r!==e&&r!==t),o=Y(r.el);if(r.id===`__top__`)n?n.classList.add(`st-ws-paged-hidden`):(e?.classList.add(`st-ws-paged-hidden`),t?.classList.add(`st-ws-paged-hidden`));else if(j(o)&&i.contains(o)){for(let e of a)e.classList.add(`st-ws-paged-hidden`);cu(i,o);let e=o.classList.contains(`inline-drawer`)?o:o.querySelector(`:scope > .inline-drawer`)||o.querySelector(`.inline-drawer`);j(e)&&U(e,!0)}return}let o=Y(r.el),s=e=>j(e)&&(e.matches(`.inline-drawer, details, .st-ws-sec-block, .st-set-card`)||e.id===`completion_prompt_manager`||!e.matches(`h3, h4, .standoutHeader, .title_restorable`));if(r.id===`__top__`||r.kind===`anchor-top`)for(let e of W.subItems)e.kind!==`anchor-sub`&&e.id!==r.id&&e.el&&e.el!==i&&s(e.el)&&(e.el.contains(o||i)||e.el.classList.add(`st-ws-paged-hidden`));else if(j(o)&&i.contains(o)){if(s(o))cu(i,o);else for(let e of i.querySelectorAll(`.inline-drawer, details, .st-ws-sec-block, #completion_prompt_manager`))j(e)&&!e.contains(o)&&e.classList.add(`st-ws-paged-hidden`);o.classList.contains(`inline-drawer`)&&U(o,!0)}}function K(e){let t=W.els;if(!t?.mobMoreMenu||!t?.mobMoreBtn)return;let n=!!e&&!t.mobMoreWrap?.hidden;t.mobMoreMenu.hidden=!n,t.mobMoreBtn.classList.toggle(`is-open`,n),t.mobMoreBtn.setAttribute(`aria-expanded`,n?`true`:`false`),n?on(t.mobMoreMenu,t.mobMoreBtn,{align:`end`,preferSide:`bottom`,gap:6,margin:8,safeBottom:66,maxHeight:360}):c(t.mobMoreMenu)}function ed(){let e=W.els;if(!e?.mobMoreWrap)return;let t=!!(e.layoutToggle&&!e.layoutToggle.hidden||e.expandToggle&&!e.expandToggle.hidden);e.mobMoreWrap.hidden=!t,t||K(!1)}function td(){let e=W.els?.layoutToggle;if(!e)return;let t=W.subItems.length>1&&W.activeModule!==`worldinfo`&&W.activeModule!==`st-ws-favorites`;e.hidden=!t;let n=ou()===`paged`;t&&(e.classList.toggle(`is-active`,n),e.title=n?`切换为平铺滚动`:`切换为分页浏览`,e.innerHTML=n?`<i class="fa-solid fa-bars-staggered"></i><span>平铺</span>`:`<i class="fa-regular fa-clone"></i><span>分页</span>`);let r=W.els?.mobMoreLayout;r&&(r.hidden=!t,t&&(r.classList.toggle(`is-active`,n),r.innerHTML=n?`<i class="fa-solid fa-bars-staggered"></i><span>切换为平铺滚动</span>`:`<i class="fa-regular fa-clone"></i><span>切换为分页浏览</span>`)),W.els?.mobMoreBtn?.classList.toggle(`has-active`,t&&n),ed()}function nd(){let e=W.els?.stage;if(!e||W.activeModule===`worldinfo`)return{drawers:[],details:[]};let t=W.hosted?.node||e,n=J(t,!0);return{drawers:[...t.querySelectorAll(`.inline-drawer`)].filter(e=>!j(e)||e.closest(`.st-ws-paged-hidden`)||!J(e,n)?!1:!!ll(e)?.toggle),details:[...t.querySelectorAll(`details`)].filter(e=>!E(e,`DETAILS`)||e.closest(`.st-ws-paged-hidden`)||!J(e,n)?!1:!!e.querySelector(`:scope > summary`))}}function q(){let e=W.els?.expandToggle;if(!e)return;let t=W.els?.mobMoreExpand;if(W.activeModule===`worldinfo`){e.hidden=!0,t&&(t.hidden=!0),ed();return}let{drawers:n,details:r}=nd(),i=n.length+r.length;if(e.hidden=i===0,t&&(t.hidden=i===0),i===0){ed();return}let a=0;for(let e of n)ul(e)||(a+=1);for(let e of r)e.open||(a+=1);let o=a===0;e.classList.toggle(`is-active`,o),e.title=o?`全部折叠`:`全部展开`,e.innerHTML=o?`<i class="fa-solid fa-angles-up"></i><span>折叠</span>`:`<i class="fa-solid fa-angles-down"></i><span>展开</span>`,t&&(t.classList.toggle(`is-active`,o),t.innerHTML=o?`<i class="fa-solid fa-angles-up"></i><span>全部折叠</span>`:`<i class="fa-solid fa-angles-down"></i><span>全部展开</span>`),ed()}function rd(){let{drawers:e,details:t}=nd();if(e.length+t.length===0)return;let n=e.some(e=>!ul(e))||t.some(e=>!e.open),r=al(),i=!1;for(let t of e){U(t,n);let e=t.dataset.btuDrawerKey;e&&(n?Object.hasOwn(r,e)&&(delete r[e],i=!0):(r[e]=!0,i=!0))}for(let e of t)e.open=n;i&&ol(),q(),W.hosted?.node?om():dp()}function id(e){if(!j(e))return!0;let t=e.tagName.toUpperCase();if([`TEMPLATE`,`SCRIPT`,`STYLE`,`LINK`,`META`,`BR`,`HR`].includes(t)||e.hidden||/_template$/i.test(e.id||``)||e.style.display===`none`)return!0;let n=getComputedStyle(e);return n.display===`none`||n.visibility===`hidden`||e.children.length===0&&e.textContent.trim().length===0}function J(e,t=!0){if(!j(e)||id(e))return!1;if(!t||e.getClientRects().length>0)return!0;if(getComputedStyle(e).display!==`contents`)return!1;for(let t of e.children)if(j(t)&&J(t,!0))return!0;return!1}function Y(e){if(!j(e))return e;let t=e,n=0;for(;j(t)&&n<5&&getComputedStyle(t).display===`contents`;){let e=[...t.children].find(e=>j(e)&&!id(e)&&e.classList.contains(`inline-drawer`))||[...t.children].find(e=>j(e)&&!id(e)&&(e.getClientRects().length>0||getComputedStyle(e).display===`contents`));if(!e)break;t=e,n+=1}return t}function ad(e){let t=Y(e);return j(t)?t.getBoundingClientRect():{top:0,bottom:0,left:0,right:0}}function X(e,t=36){if(!j(e))return``;let n=e.cloneNode(!0);if(j(n))for(let e of n.querySelectorAll(`.inline-drawer-content, .inline-drawer-icon, button, .menu_button, .right_menu_button, .notes-link, .fa, i, svg, select, input, textarea`))e.remove();let r=String(n.textContent??``).replace(/\s+/g,` `).replace(/[:：]\s*$/,``).trim();return r||(r=String(e.textContent??``).replace(/\s+/g,` `).replace(/[:：]\s*$/,``).trim()),r?r.slice(0,t):``}function od(e,t=36){if(!j(e))return``;let n=[e.querySelector(`b`),e.querySelector(`strong`),e.querySelector(`h3, h4`),e.querySelector(`span:not(.inline-drawer-icon)`),e];for(let e of n){if(!e)continue;let n=X(e,t);if(n)return n}return``}function sd(e,t=`未命名分组`){if(!j(e))return t;let n=e.querySelector(`:scope > .inline-drawer-toggle`);if(n){let e=od(n,36);if(e)return e}let r=[e.querySelector(`:scope > summary`),e.querySelector(`:scope > .st-set-card-head .st-set-card-h`),e.querySelector(`.st-set-card-h`),e.querySelector(`.st-modern-card-title`),e.querySelector(`:scope > .standoutHeader, :scope > .title_restorable`),e.querySelector(`:scope > h3, :scope > h4`)];for(let e of r){if(!e)continue;let t=X(e,36);if(t)return t}let i=e.querySelector(`.inline-drawer-toggle`);if(i&&i!==n){let e=od(i,36);if(e)return e}let a=[e.querySelector(`summary`),e.querySelector(`.standoutHeader, h3, h4`)];for(let e of a){if(!e)continue;let t=X(e,36);if(t)return t}return t}var cd=/[\p{L}\p{N}]/u,ld=`button, .menu_button, .right_menu_button, .inline-drawer-content, .popup, dialog, input, select, textarea, script, style, noscript, template, svg, i, .fa`;function ud(e,t=36){let n=String(e??``).replace(/\s+/g,` `).replace(/[:：]\s*$/,``).trim();return n?n.slice(0,t):``}function dd(e,t,n){let r=e;for(;r&&r!==t;){if(j(r)&&(id(r)||n&&r.getClientRects().length===0&&getComputedStyle(r).display!==`contents`))return!1;r=r.parentElement}return!0}function ef(e){if(!j(e)||e.children.length<2)return!1;let t=0;for(let n of e.children){if(!j(n)||id(n))continue;let e=getComputedStyle(n).display;if((e===`block`||e===`flex`||e===`grid`||e===`list-item`||e===`table`)&&(t+=1)>=2)return!0}return!1}function tf(e,t,n){if(!e)return``;if(e!==t){let t=e.querySelector(`.inline-drawer-toggle`);if(t&&dd(t,e,n)){let e=od(t,36);if(e)return e}for(let t of e.querySelectorAll(`summary, .standoutHeader, .title_restorable, h1, h2, h3, h4, h5, h6, legend`)){if(!j(t)||t.closest(ld)||!dd(t,e,n))continue;let r=X(t,36);if(r&&cd.test(r))return r}}else for(let t of e.querySelectorAll(`h1, h2, h5, h6, legend`)){if(!j(t)||t.closest(ld)||!dd(t,e,n))continue;let r=X(t,36);if(r&&cd.test(r))return r}let r=e.querySelectorAll(`[class*="title" i], [class*="heading" i], [class*="name" i], header, b, strong`);for(let i of r){if(!j(i)||i===t||i.closest(ld)||!dd(i,e,n))continue;let r=typeof i.className==`string`?i.className:``;if(/\bsub[-_]?title\b|subtitle/i.test(r)||ef(i))continue;let a=X(i,36);if(a&&cd.test(a))return a}let i=t.ownerDocument||document;if(typeof i.createTreeWalker==`function`){let r=i.createTreeWalker(e,NodeFilter.SHOW_TEXT),a=r.nextNode();for(;a;){let i=ud(a.nodeValue,60);if(i&&cd.test(i)){let r=a.parentElement;if(j(r)&&!r.closest(ld)&&dd(r,e,n)){if(r!==t&&!ef(r)){let e=X(r,36);if(e&&cd.test(e))return e}return i.slice(0,36)}}a=r.nextNode()}}return``}function nf(e,t=!0){if(!j(e))return``;let n=sd(e,``);if(n)return n;let r=tf(e,e,t);if(r)return r;if(e.shadowRoot){let n=tf(e.shadowRoot,e,t);if(n)return n}let i=ud(e.getAttribute(`aria-label`)||e.getAttribute(`title`),36);if(i&&cd.test(i))return i;let a=e.shadowRoot?[e,e.shadowRoot]:[e];for(let n of a){let r=n.querySelector?.(`img[alt]`);if(j(r)&&dd(r,n,t)){let e=ud(r.getAttribute(`alt`),36);if(e&&cd.test(e))return e}let i=n===e&&e.matches(`button, .menu_button, a`)?e:n.querySelector?.(`button, .menu_button, a`);if(j(i)&&dd(i,n,t)){let e=i.cloneNode(!0);if(j(e))for(let t of e.querySelectorAll(`i, .fa, svg`))t.remove();let t=ud(e.textContent||i.getAttribute(`aria-label`)||i.getAttribute(`title`),36);if(t&&cd.test(t))return t}}return``}function rf(){if(clearTimeout(W.refreshAnchorsTimer),W.refreshAnchorsTimer=0,W.hostedObserver&&(W.hostedObserver.disconnect(),W.hostedObserver=null),W.scrollSpyRaf&&(cancelAnimationFrame(W.scrollSpyRaf),W.scrollSpyRaf=0),W.activeModule===`worldinfo`&&W.onUnmountWorldInfo?.(),W.hosted){let{node:e,origParent:t,origNextSibling:n,iconEl:r,wasPinned:i}=W.hosted;au(e),i||e.classList.remove(`pinnedOpen`),t&&(n&&n.parentElement===t?t.insertBefore(e,n):t.appendChild(e)),nu(e,!1),tu(e,!1),r&&(r.classList.remove(`openIcon`),r.classList.add(`closedIcon`)),W.hosted=null}W.els&&(W.els.stage.innerHTML=``,W.els.stage.classList.remove(`is-worldinfo`,`is-custom`,`is-tt-assistant`),W.els.mobTabs&&delete W.els.mobTabs.dataset.btuTabSig),W.subItems=[],W.activeSubId=null,W.subQuery=``}function af(e,t=J(e,!0)){return j(e)?[...e.querySelectorAll(`.inline-drawer`)].filter(n=>{if(!J(n,t))return!1;let r=n.parentElement?.closest(`.inline-drawer`);if(r&&e.contains(r))return!1;let i=ll(n);return!!(i?.toggle&&X(i.toggle))}):[]}function Z(e,t,{onlyNew:n=!1}={}){let r=af(e),i=al();r.forEach((e,r)=>{if(n&&e.dataset.btuDrawerKey)return;let a=cl(t,e,r);e.dataset.btuDrawerKey=a,U(e,i[a]!==!0)})}function of(e,{scopeVisible:t=!0,parentLabel:n=``,maxItems:r=24}={}){if(!j(e))return[];let i=[],a=new Set,o=new Set;n&&o.add(n.toLowerCase());let s=(e.classList.contains(`inline-drawer`)?ll(e):null)?.toggle||null,c=e.querySelectorAll(`.inline-drawer, details, .standoutHeader, .title_restorable, .st-set-subhead, h3, h4`);for(let n of c){if(i.length>=r)break;if(!j(n)||n===e||a.has(n)||!J(n,t)||s&&s.contains(n))continue;let c=n.closest(`.inline-drawer`);if(c&&c!==e&&e.contains(c)){if(n!==c)continue;let t=c.parentElement?.closest(`.inline-drawer`);if(t&&t!==e&&e.contains(t))continue}if(n.closest(`button, .menu_button, .right_menu_button, .popup, .st-set-card-head`)||n.classList.contains(`inline-drawer-toggle`))continue;if(!n.classList.contains(`inline-drawer`)){let e=n.closest(`.inline-drawer-toggle`);if(e&&e!==s)continue}let l=n.matches(`h3, h4`)?n.closest(`.standoutHeader, .title_restorable`):null;if(l&&e.contains(l)&&a.has(l)||!n.matches(`.inline-drawer, details, .standoutHeader, .st-set-subhead`)&&n.closest(`.range-block-range`))continue;let u=Y(n),d=``;if(n.classList.contains(`inline-drawer`)){let e=ll(n);if(!e?.toggle)continue;d=X(e.toggle,36)}else if(E(n,`DETAILS`)){let e=n.querySelector(`:scope > summary`);if(!e||!J(e,t))continue;d=X(e,36)}else d=X(n,36);if(!d)continue;let f=d.toLowerCase();o.has(f)||(a.add(n),l&&a.add(l),o.add(f),i.push({label:d,el:u}))}return i}function sf(e,{id:t,label:n,kind:r=`anchor`,el:i,scopeVisible:a=!0,withSubs:o=!0}){let s=Y(i);e.push({primary:{id:t,label:n,kind:r,el:s},subs:o?of(s,{scopeVisible:a,parentLabel:n}).map((e,n)=>({id:`${t}-sub-${n}`,label:e.label,kind:`anchor-sub`,el:e.el})):[]})}function cf(e,t,n=!0){t.length>1&&n&&t.sort((e,t)=>ad(e.primary.el).top-ad(t.primary.el).top);let r=e?[e]:[];for(let e of t)r.push(e.primary,...e.subs);return r}function lf(e,t=J(e,!0)){let n=[],r=e.querySelector(`#UI-Theme-Block`),i=e.querySelector(`#UI-Customization`),a=e.querySelector(`#power-user-options-block`),o=e.querySelector(`#user-settings-block-content`),s=[...e.children].filter(e=>j(e)&&e!==o&&J(e,t));if(s.length>0){let t=!!e.querySelector(`#tauritavern_settings_button`);n.push({id:`us-top`,label:t?`TauriTavern 设置与语言`:`语言、账号与搜索`,kind:`anchor-top`,el:s[0]})}let c=[{el:r,id:`us-theme`,label:`UI 主题与外观`},{el:i,id:`us-char`,label:`角色与其他设置`},{el:a,id:`us-chat`,label:`聊天与消息处理`}];for(let e of c)e.el&&J(e.el,t)&&(e.el.classList.add(`st-ws-sec-block`),e.el.dataset.btuSecTitle=e.label,n.push({id:e.id,label:e.label,kind:`anchor`,el:e.el}),of(e.el,{scopeVisible:t,parentLabel:e.label}).forEach((t,r)=>{n.push({id:`${e.id}-d${r}`,label:t.label,kind:`anchor-sub`,el:t.el})}));return n}function uf(e,t=J(e,!0)){let n=[],r=e.querySelector(`:scope > #tt-assistant`);r&&n.push({id:`af-tt-assistant`,label:`应用助手 (TauriTavern)`,kind:`tt-assistant`,el:r});let i=[{el:e.querySelector(`#ContextSettings`),id:`af-ctx`,label:`上下文模板`},{el:e.querySelector(`#InstructSettingsColumn`),id:`af-inst`,label:`指令模式`},{el:e.querySelector(`#SystemPromptColumn`),id:`af-sys`,label:`系统提示词与停止词`}];i[0].el&&i[0].el.parentElement?.classList.add(`st-ws-stack-cols`);for(let e of i)e.el&&J(e.el,t)&&(e.el.classList.add(`st-ws-sec-block`),e.el.dataset.btuSecTitle=e.label,n.push({id:e.id,label:e.label,kind:`anchor`,el:e.el}),of(e.el,{scopeVisible:t,parentLabel:e.label}).forEach((t,r)=>{n.push({id:`${e.id}-sub${r}`,label:t.label,kind:`anchor-sub`,el:t.el})}));return n}function df(e,t=J(e,!0)){let n={id:`__top__`,label:`预设与采样参数`,kind:`anchor-top`,el:e},r=[],i=new Set,a=new Set([`预设与采样参数`]);af(e,t).forEach((e,n)=>{let o=sd(e,`高级参数 ${n+1}`);i.add(e),a.add(o.toLowerCase()),sf(r,{id:`ai-sec-${n}`,label:o,el:e,scopeVisible:t})});let o=e.querySelector(`#completion_prompt_manager`);j(o)&&J(o,t)&&(o.classList.add(`st-ws-sec-block`),o.dataset.btuSecTitle=`提示词列表`,i.add(o),a.add(`提示词列表`),sf(r,{id:`ai-prompts`,label:`提示词列表`,el:o,scopeVisible:t,withSubs:!1}));let s=e.querySelectorAll(`h4, .standoutHeader`),c=0;for(let e of s){if(!j(e)||!J(e,t)||e.closest(`.inline-drawer, #respective-presets-block, #completion_prompt_manager, #range_block_openai, button, .menu_button, .range-block-range`))continue;let n=X(e,36);n&&!a.has(n.toLowerCase())&&(i.has(e)||(i.add(e),a.add(n.toLowerCase()),sf(r,{id:`ai-blk-${++c}`,label:n,el:e,scopeVisible:t,withSubs:!1})))}return cf(n,r,t)}function ep(e,t=!0){let n=[],r=(e,i=0)=>{if(J(e,t)){if(i<4&&getComputedStyle(e).display===`contents`){let a=[...e.children].filter(e=>J(e,t));if(a.length===0)return;if(a.length===1){r(a[0],i+1);return}let o=a.filter(e=>e.classList.contains(`inline-drawer`)||!!e.querySelector(`:scope > .inline-drawer`)),s=a.some(e=>e.matches(`h1, h2, h3, h4, h5, h6`));if(o.length>1||!s){for(let e of a)r(e,i+1);return}n.push(Y(e))}else{if(e.hasAttribute(`script_id`)){let r=[...e.children].filter(e=>J(e,t)&&(e.classList.contains(`inline-drawer`)||!!e.querySelector(`:scope > .inline-drawer`)));if(r.length>1){for(let e of r)n.push(Y(e));return}}n.push(e)}}};for(let t of[...e.children])r(t,0);return n}function tp(e,t=J(e,!0)){let n={id:`__top__`,label:`扩展管理与总览`,kind:`anchor-top`,el:e},r=[e.querySelector(`#extensions_settings`),e.querySelector(`#extensions_settings2`)].filter(Boolean);r[0]?.parentElement&&r[0].parentElement!==e&&r[0].parentElement.classList.add(`st-ws-stack-cols`);let i=e.classList.contains(`st-ws-mode-ext`);if(i)for(let t of e.querySelectorAll(`[data-btu-ext-item]`))delete t.dataset.btuExtItem;let a=[],o=new Set,s=0;for(let e of r){if(!J(e,t))continue;let n=ep(e,t);for(let e of n){let n=Y(e);if(!j(n)||o.has(n))continue;o.add(n),i&&(n.dataset.btuExtItem=`1`);let r=nf(n,t)||(e===n?``:nf(e,t));r&&sf(a,{id:`ext-${++s}`,label:r,el:n,scopeVisible:t})}}let c=[n];for(let e of a)c.push(e.primary,...e.subs);return c}function np(e,t){let n=e?.parentElement;return!j(n)||n===t||!t.contains(n)||n.matches(`form, .drawer-content, .flexFlowColumn.drawer-content`)?e:n.classList.contains(`inline-drawer`)||n.classList.contains(`st-set-card`)||n.querySelectorAll(`:scope > h3, :scope > h4, :scope > .standoutHeader, :scope > .inline-drawer`).length===1&&n.children.length<=6?n:e}function rp(e,t,n=J(e,!0)){let r={id:`__top__`,label:t,kind:`anchor-top`,el:e},i=[],a=af(e,n),o=new Set([String(t||``).toLowerCase()]),s=new Set;a.forEach((e,t)=>{let r=sd(e,`分组 ${t+1}`);s.add(e),o.add(r.toLowerCase()),sf(i,{id:`gen-sec-${t}`,label:r,el:e,scopeVisible:n})});let c=0,l=e.querySelectorAll(`details, .standoutHeader, .title_restorable, h3, h4`);for(let r of l){if(!j(r)||!J(r,n)||r.closest(`.inline-drawer, button, .menu_button, .right_menu_button, .popup, .range-block-range`)||a.some(e=>e.contains(r)))continue;if(r.matches(`h3, h4`)){let e=r.closest(`.standoutHeader, .title_restorable`);if(e&&s.has(e))continue}let l=E(r,`DETAILS`)?X(r.querySelector(`:scope > summary`),36):X(r,36);if(!l)continue;let u=l.toLowerCase();if(o.has(u)||u===`api`&&t===`API 连接`)continue;let d=E(r,`DETAILS`)?r:np(r,e);s.has(d)||(s.add(r),s.add(d),o.add(u),sf(i,{id:`gen-blk-${++c}`,label:l,el:d,scopeVisible:n,withSubs:d!==r&&!d.matches(`h3, h4`)}))}return i.length===0?[]:cf(r,i,n)}function ip(e){let t=[...e.querySelectorAll(`.st-set-card`)],n=[];return t.forEach((e,t)=>{let r=sd(e,`设置分组 ${t+1}`),i=`set-sec-${t}`;n.push({id:i,label:r,kind:t===0?`anchor-top`:`anchor`,el:e}),of(e,{scopeVisible:!0,parentLabel:r}).forEach((e,t)=>{n.push({id:`${i}-sub-${t}`,label:e.label,kind:`anchor-sub`,el:e.el})})}),n}function ap(e,t,n,r=!0){return n===`extensions`?tp(t,r):n===`user-settings`?lf(t,r):n===`formatting`?uf(t,r):n===`ai-config`?df(t,r):n===`generic`?rp(t,G(e).title,r):[]}function op(e,t){if(!j(e)||!j(t)||cm()&&!W.root?.classList.contains(`is-sub-drawer-open`))return;let n=e.getBoundingClientRect(),r=t.getBoundingClientRect();n.height<=0||r.height<=0||(r.top<n.top?e.scrollTop=Math.max(0,e.scrollTop-(n.top-r.top)-6):r.bottom>n.bottom&&(e.scrollTop+=r.bottom-n.bottom+6))}function sp(e,{scrollSidebar:t=!1,scrollMobTabs:n=!1}={}){if(!e)return;let r=W.activeSubId!==e;W.activeSubId=e;let i=W.els?.subList;if(i){let n=null;for(let t of i.querySelectorAll(`.st-ws-sub-row[data-sub-id]`)){let r=t.dataset.subId===e;t.classList.toggle(`is-active`,r),t.querySelector(`.st-ws-sub-item`)?.classList.toggle(`is-active`,r),r&&(n=t)}t&&r&&n&&op(i,n)}let a=W.els?.mobTabs;if(a&&!a.hidden){let t=null;for(let n of a.querySelectorAll(`.st-ws-mob-tab`)){let r=n.dataset.subId===e;n.classList.toggle(`is-active`,r),r&&(t=n)}if(n&&t){let e=t.offsetLeft-(a.clientWidth-t.offsetWidth)/2;a.scrollTo({left:Math.max(0,e),behavior:`smooth`})}}}function cp(e,t){if(e&&e.id===`AdvancedFormatting`){if(e.classList.toggle(`st-ws-mode-tt-assistant`,t),e.classList.toggle(`st-ws-mode-formatting`,!t),W.els?.stage?.classList.toggle(`is-tt-assistant`,t),t){if(e.dataset.ttAssistant!==`assistant`){let t=e.querySelector(`#tt-assistant .ttia-return`);j(t)?t.click():e.dataset.ttAssistant=`assistant`}}else if(e.dataset.ttAssistant===`assistant`){let t=e.querySelector(`#tt-assistant .ttia-advanced`);j(t)?t.click():e.dataset.ttAssistant=`advanced`}}}function lp(e){let t=W.subItems.find(t=>t.id===e);if(!t||!W.els?.stage)return;let n=W.hosted?.node;if(t.kind===`tt-assistant`){su(),cp(n,!0),sp(e,{scrollSidebar:!0,scrollMobTabs:!0});return}n?.id===`AdvancedFormatting`&&n.classList.contains(`st-ws-mode-tt-assistant`)&&(cp(n,!1),Z(n,W.activeModule)),sp(e,{scrollSidebar:!0,scrollMobTabs:!0}),W.scrollSpyLockUntil=Date.now()+480;let r=W.els.stage,i=Y(t.el);if(j(i)&&(i.classList.remove(`st-ws-sec-collapsed`),i.closest?.(`.st-ws-sec-collapsed`)?.classList.remove(`st-ws-sec-collapsed`)),uu(i),j(i)){let e=i.classList.contains(`inline-drawer`)?i:i.querySelector(`:scope > .inline-drawer`)||i.querySelector(`.inline-drawer`);j(e)&&(t.hidden||t.groupHidden)&&U(e,!0)}if(ou()===`paged`){if(du(e),j(i)&&i!==n&&(t.kind===`anchor-sub`||i.matches(`h3, h4, .standoutHeader, .title_restorable`))){let e=r.getBoundingClientRect(),t=ad(i);r.scrollTop=Math.max(0,r.scrollTop+(t.top-e.top)-14)}else r.scrollTop=0;q();return}if(t.pinnedTop||!i||i===n){r.scrollTo({top:0,behavior:`smooth`}),q();return}let a=r.getBoundingClientRect(),o=ad(i),s=Math.max(0,r.scrollTop+(o.top-a.top)-14);r.scrollTo({top:s,behavior:`smooth`}),i.classList.remove(`st-ws-anchor-flash`),i.offsetWidth,i.classList.add(`st-ws-anchor-flash`),window.setTimeout(()=>i?.classList?.remove(`st-ws-anchor-flash`),900),q()}function up(){if(W.scrollSpyRaf=0,!W.mounted||!W.els?.stage||W.subItems.length<2||W.activeModule===`st-ws-favorites`||ou()===`paged`||Date.now()<W.scrollSpyLockUntil||W.hosted?.node?.classList.contains(`st-ws-mode-tt-assistant`))return;let e=W.els.stage,t=W.subItems.filter(e=>e.kind!==`tt-assistant`);if(t.length===0)return;if(e.scrollTop<=20){sp(t[0].id,{scrollSidebar:!0,scrollMobTabs:!0});return}if(e.scrollTop+e.clientHeight>=e.scrollHeight-24){sp(t[t.length-1].id,{scrollSidebar:!0,scrollMobTabs:!0});return}let n=e.getBoundingClientRect().top+96,r=t[0].id,i=-1/0;for(let e of t){if(!e.el?.isConnected||!J(e.el,!0))continue;let t=ad(e.el);t.top<=n&&t.top>=i&&(i=t.top,r=e.id)}sp(r,{scrollSidebar:!0,scrollMobTabs:!0})}function dp(){W.scrollSpyRaf||(W.scrollSpyRaf=requestAnimationFrame(up))}function em(e,t){if(e.length!==t.length)return!1;for(let n=0;n<e.length;n++)if(e[n].id!==t[n].id||e[n].key!==t[n].key||e[n].label!==t[n].label||e[n].kind!==t[n].kind||e[n].hidden!==t[n].hidden||e[n].el!==t[n].el)return!1;return!0}function tm(){if(W.els?.stage&&W.activeModule!==`st-ws-favorites`&&W.activeModule!==`worldinfo`){if(W.activeModule===`st-ui-settings`){let e=W.els.stage.querySelector(`.st-set-page`);j(e)&&rn({scope:e,mode:`custom-settings`,items:W.subItems,setDrawerOpen:U})}else W.hosted?.node&&rn({scope:W.hosted.node,mode:W.hosted.mode,items:W.subItems,setDrawerOpen:U})}}function nm(e){let t=Y(e?.el);if(!j(t))return;if(t.classList.remove(`st-ws-sec-collapsed`),E(t,`DETAILS`)){t.open=!0;return}let n=t.classList.contains(`inline-drawer`)?t:t.querySelector(`:scope > .inline-drawer`)||t.querySelector(`.inline-drawer`);if(j(n)&&!t.classList.contains(`st-ws-sec-block`)){let e=n.dataset.btuDrawerKey,t=al();e&&t[e]===!0||U(n,!0)}}function rm({preserveScroll:e=!0}={}){if(W.activeModule===`st-ws-favorites`){nh(),sm();return}let t=W.els?.stage,n=t?t.scrollTop:0,r=W.subItems.find(e=>e.id===W.activeSubId)?.el??null;if(W.activeModule===`st-ui-settings`){let i=t?.querySelector(`.st-set-page`)||t;if(le(i),t?.classList.contains(`is-paged-mode`)&&su(),W.subItems=p(`st-ui-settings`,ip(t)),tm(),r){let e=W.subItems.find(e=>e.el===r);e&&(W.activeSubId=e.id)}if(W.subItems.some(e=>e.id===W.activeSubId)||(W.activeSubId=W.subItems.find(e=>!e.hidden&&!e.groupHidden)?.id??W.subItems[0]?.id??null),nh(),du(W.activeSubId),q(),e&&t){let e=Math.max(0,t.scrollHeight-t.clientHeight);t.scrollTop=Math.max(0,Math.min(n,e))}}else if(W.hosted?.node){let i=W.hosted.node,a=W.hosted.mode;if(t?.classList.contains(`is-paged-mode`)&&su(),le(i),W.subItems=p(W.activeModule,ap(W.activeModule,i,a,!0)),tm(),r){let e=W.subItems.find(e=>e.el===r);e&&(W.activeSubId=e.id)}if(W.subItems.some(e=>e.id===W.activeSubId)||(W.activeSubId=W.subItems.find(e=>!e.hidden&&!e.groupHidden)?.id??W.subItems[0]?.id??null),nh(),du(W.activeSubId),q(),e&&t){let e=Math.max(0,t.scrollHeight-t.clientHeight);t.scrollTop=Math.max(0,Math.min(n,e))}}}function im(){let e=W.hosted;if(!e?.node||!e.node.isConnected)return;if(W.activeModule===`st-ws-favorites`){W.activeFavKey&&og(W.activeFavKey,{preserveHosted:!0,preserveScroll:!0});return}let t=W.els?.stage,n=t?t.scrollTop:0,r=e.node,i=e.mode,a=W.activeSubId,o=W.subItems.find(e=>e.id===a)?.el??null,s=!!t?.classList.contains(`is-paged-mode`);s&&su(),i===`extensions`&&Z(r,W.activeModule,{onlyNew:!0});let c=p(W.activeModule,ap(W.activeModule,r,i,!0)),l=!em(W.subItems,c);if(W.subItems=c,o){let e=W.subItems.find(e=>e.el===o);e&&(W.activeSubId=e.id)}if(W.subItems.some(e=>e.id===W.activeSubId)||(W.activeSubId=W.subItems.find(e=>!e.hidden&&!e.groupHidden)?.id??W.subItems[0]?.id??null),(l||s)&&tm(),l&&nh(),(s||l)&&du(W.activeSubId),t&&(s||l)){W.scrollSpyLockUntil=Math.max(W.scrollSpyLockUntil,Date.now()+200);let e=Math.max(0,t.scrollHeight-t.clientHeight);t.scrollTop=Math.max(0,Math.min(n,e))}q(),l&&il.delete(W.activeModule)}function am(e){if(W.hostedObserver&&(W.hostedObserver.disconnect(),W.hostedObserver=null),typeof MutationObserver!=`function`)return;let t=[e.querySelector(`#extensions_settings`),e.querySelector(`#extensions_settings2`)].filter(j);if(t.length===0)return;let n=e=>{if(t.includes(e.target)||j(e.target)&&(e.target.hasAttribute(`script_id`)||e.target.classList.contains(`extension_container`)||t.includes(e.target.parentElement)))return!0;for(let t of[e.addedNodes,e.removedNodes])for(let e of t)if(j(e)&&(e.matches(`.inline-drawer, .inline-drawer-toggle, details, summary, h3, h4, .standoutHeader, [script_id]`)||e.querySelector?.(`.inline-drawer, details, h3, h4, .standoutHeader`)))return!0;return!1},r=new MutationObserver(t=>{W.hosted?.node===e&&W.hosted.mode===`extensions`&&t.some(n)&&om()});for(let e of t)r.observe(e,{childList:!0,subtree:!0});W.hostedObserver=r}function om(){clearTimeout(W.refreshAnchorsTimer),W.refreshAnchorsTimer=window.setTimeout(()=>{W.refreshAnchorsTimer=0,im()},140)}function sm(){let e=W.els?.modalRail;if(!e)return;let t=d();e.innerHTML=iu().map(e=>{let n=e.id===de,r=n&&t>0?`<em class="st-ws-mbtn-cnt">${t}</em>`:``;return`
            <button type="button" class="st-ws-mbtn${n?` is-fav-mod`:``}${e.id===W.activeModule?` is-active`:``}" data-ws-mod="${k(e.id)}" title="${k(e.title)}">
                <i class="${k(e.icon)}"></i>
                <span>${k(e.title)}</span>
                ${r}
            </button>`}).join(``);try{window.dispatchEvent(new CustomEvent(`btu:ws-rail-rendered`))}catch{}}function Q(e){e&&K(!1),W.root?.classList.toggle(`is-sub-drawer-open`,!!e)}function cm(){return window.innerWidth<=768}function lm(e,t={}){if(!cm()||t.target||t.focusKey||t.favKey||t.openPicker)return!1;let r=n();return e===`st-ws-favorites`?r.mobWsFavAutoOpenSub!==!1&&d()>0&&!W.favPickerOpen:e!==`worldinfo`&&!!r.mobWsSettingsAutoOpenSub&&W.subItems.length>1}function $(){W.ctxMenuEl&&(W.ctxMenuEl.remove(),W.ctxMenuEl=null)}function um(e){let t=!!e;W.organizing!==t&&(W.organizing=t,t&&(W.hiddenSecOpen=!0),$(),nh())}function dm(){let e=W.els;if(!e)return;let t=W.activeModule===de,n=t?d()>0:W.subItems.some(e=>!e.pinnedTop);if(!n&&W.organizing&&(W.organizing=!1),e.subCol?.classList.toggle(`is-organizing`,W.organizing),e.favAddBtn&&(e.favAddBtn.hidden=!t,e.favAddBtn.classList.toggle(`is-active`,t&&W.favPickerOpen),e.favAddBtn.title=W.favPickerOpen?`返回收藏项`:`添加更多收藏`,e.favAddBtn.innerHTML=W.favPickerOpen?`<i class="fa-solid fa-check"></i><span>完成</span>`:`<i class="fa-solid fa-plus"></i><span>添加</span>`),e.orgBtn&&(e.orgBtn.hidden=!n,e.orgBtn.classList.toggle(`is-active`,W.organizing),e.orgBtn.title=W.organizing?`完成整理和排序`:`整理和排序目录`,e.orgBtn.innerHTML=W.organizing?`<i class="fa-solid fa-check"></i><span>完成</span>`:`<i class="fa-solid fa-sort"></i><span>整理和排序</span>`),e.orgBar&&(e.orgBar.hidden=!W.organizing),e.orgReset){let n=!t&&te(W.activeModule);e.orgReset.hidden=!n}e.orgHint&&(e.orgHint.textContent=W.subQuery.trim()?`清空搜索后可拖动排序`:t?`按住拖动排序，点击减号移出收藏`:`按住拖动可调整顺序`)}function eh(e,{canDrag:t,isHiddenSection:n=!1}){let r=en(W.activeModule,e.key),i=e.kind===`anchor-sub`,a=e.id===W.activeSubId,o=!!e.pinnedTop,s=i?`sub:${e.parentKey}`:`primary`,c=W.organizing&&t&&!o&&!n,l=!o,u=W.organizing&&!o&&!n&&!e.groupHidden,d=n&&!e.groupHidden;return`
        <div class="st-ws-sub-row${i?` is-sub`:``}${a?` is-active`:``}${o?` is-pinned`:``}${n?` is-hidden-item`:``}${r?` is-favorited`:``}${c?` is-draggable`:``}"
             data-sub-id="${k(e.id)}"
             data-item-key="${k(e.key)}"
             data-drag-scope="${k(s)}"${i&&c?` data-drag-item="1"`:``}>
            <button type="button" class="st-ws-sub-item${i?` is-sub`:``}${a?` is-active`:``}" data-sub-id="${k(e.id)}" title="${k(e.label)}">
                <span class="st-ws-sub-label">${k(e.label)}</span>
            </button>
            <div class="st-ws-sub-acts">
                ${l?`<button type="button" class="st-ws-row-act st-ws-act-star${r?` is-on`:``}" data-act="toggle-fav" data-sub-id="${k(e.id)}" title="${r?`取消收藏`:`收藏此分组`}" aria-label="${r?`取消收藏`:`收藏此分组`}">
                               <i class="${r?`fa-solid`:`fa-regular`} fa-star"></i>
                           </button>`:``}
                ${u?`<button type="button" class="st-ws-row-act st-ws-act-hide" data-act="toggle-hide" data-sub-id="${k(e.id)}" title="隐藏并移至底部" aria-label="隐藏并移至底部">
                               <i class="fa-regular fa-eye-slash"></i>
                           </button>`:``}
                ${d?`<button type="button" class="st-ws-row-act st-ws-act-restore" data-act="toggle-hide" data-sub-id="${k(e.id)}" title="恢复显示" aria-label="恢复显示">
                               <i class="fa-regular fa-eye"></i>
                           </button>`:``}
            </div>
        </div>`}function th(){let e=W.els;if(!e)return;let t=D(),n=t.length>0;if(e.subCol.hidden=!1,e.subToggle&&(e.subToggle.hidden=!n),e.head?.classList.toggle(`has-mob-tabs`,n),td(),q(),dm(),e.mobTabsWrap&&e.mobTabs){if(delete e.mobTabs.dataset.btuTabSig,e.mobTabsWrap.hidden=!n,n){e.mobTabs.innerHTML=t.map(e=>`
                <button type="button" class="st-ws-mob-tab${!W.favPickerOpen&&e.key===W.activeFavKey?` is-active`:``}" data-fav-key="${k(e.key)}" role="tab" title="${k(e.label)}">
                    <span>${k(e.label)}</span>
                </button>`).join(``);let n=e.mobTabs.querySelector(`.st-ws-mob-tab.is-active`);if(j(n)){let t=n.offsetLeft-(e.mobTabs.clientWidth-n.offsetWidth)/2;e.mobTabs.scrollLeft=Math.max(0,t)}}else e.mobTabs.innerHTML=``}if(!n){e.subList.innerHTML=`<div class="st-ws-sub-empty">暂无收藏项<br>可在右侧直接勾选添加</div>`;return}let r=W.subQuery.trim().toLowerCase(),i=r?t.filter(e=>{let t=G(e.moduleId).title.toLowerCase();return e.label.toLowerCase().includes(r)||t.includes(r)}):t,a=W.organizing&&!r;e.subList.innerHTML=i.length===0?`<div class="st-ws-sub-empty">没有匹配的收藏</div>`:i.map(e=>{let t=G(e.moduleId).title,n=!W.favPickerOpen&&e.key===W.activeFavKey,r=W.organizing?`<div class="st-ws-sub-acts">
                                 <button type="button" class="st-ws-row-act st-ws-act-unfav" data-act="remove-fav" data-fav-key="${k(e.key)}" title="移出收藏" aria-label="移出收藏">
                                     <i class="fa-solid fa-minus"></i>
                                 </button>
                             </div>`:``;return`
                      <div class="st-ws-sub-row is-fav-row is-favorited${n?` is-active`:``}${a?` is-draggable`:``}"
                           data-fav-key="${k(e.key)}"
                           data-item-key="${k(e.key)}"
                           data-drag-scope="fav"${a?` data-drag-item="1"`:``}>
                          <button type="button" class="st-ws-sub-item is-fav-item${n?` is-active`:``}" data-fav-key="${k(e.key)}" title="${k(e.label)} · ${k(t)}">
                              <span class="st-ws-sub-label">${k(e.label)}</span>
                              <span class="st-ws-sub-mod-tag">${k(t)}</span>
                          </button>
                          ${r}
                      </div>`}).join(``)}function nh(){let e=W.els;if(!e)return;if(W.activeModule===`st-ws-favorites`){th();return}let t=W.subItems.length>1;e.subCol.hidden=!t,e.subToggle&&(e.subToggle.hidden=!t),e.head?.classList.toggle(`has-mob-tabs`,t),td(),q(),dm();let n=W.subItems.filter(e=>!e.hidden&&!e.groupHidden),r=W.subItems.filter(e=>e.hidden||e.groupHidden);if(e.mobTabsWrap&&e.mobTabs){let r=n.length>0?n:W.subItems;if(e.mobTabsWrap.hidden=!t,t){let t=r.map(e=>`${e.id}${e.kind}${e.label}`).join(``);if(e.mobTabs.dataset.btuTabSig===t)for(let t of e.mobTabs.querySelectorAll(`.st-ws-mob-tab`))t.classList.toggle(`is-active`,t.dataset.subId===W.activeSubId);else{let n=e.mobTabs.scrollLeft;e.mobTabs.dataset.btuTabSig=t,e.mobTabs.innerHTML=r.map(e=>`
                <button type="button" class="st-ws-mob-tab${e.kind===`anchor-sub`?` is-sub`:``}${e.id===W.activeSubId?` is-active`:``}" data-sub-id="${k(e.id)}" role="tab" title="${k(e.label)}">
                    <span>${k(e.label)}</span>
                </button>`).join(``);let i=e.mobTabs.querySelector(`.st-ws-mob-tab.is-active`);if(j(i)){let t=i.offsetLeft-(e.mobTabs.clientWidth-i.offsetWidth)/2;e.mobTabs.scrollLeft=n>0?n:Math.max(0,t)}}}else delete e.mobTabs.dataset.btuTabSig,e.mobTabs.innerHTML=``}if(!t){Q(!1);return}let i=W.subQuery.trim().toLowerCase(),a=!i;if(i){let t=W.subItems.filter(e=>e.label.toLowerCase().includes(i));e.subList.innerHTML=t.length===0?`<div class="st-ws-sub-empty">没有匹配项</div>`:t.map(e=>eh(e,{canDrag:!1,isHiddenSection:!!(e.hidden||e.groupHidden)})).join(``);return}let o=[],s=null;for(let e of n)e.pinnedTop?(o.push({type:`pinned`,item:e}),s=null):e.kind===`anchor-sub`&&s?s.subs.push(e):(s={type:`group`,primary:e,subs:[]},o.push(s));let c=o.map(e=>{if(e.type===`pinned`)return eh(e.item,{canDrag:!1,isHiddenSection:!1});let t=W.organizing&&a,n=e.subs.length>0?`<div class="st-ws-sub-children" data-parent-key="${k(e.primary.key)}">
                           ${e.subs.map(e=>eh(e,{canDrag:a,isHiddenSection:!1})).join(``)}
                       </div>`:``;return`
                <div class="st-ws-sub-group${e.subs.length>0?` has-subs`:``}"
                     data-group-key="${k(e.primary.key)}"
                     data-item-key="${k(e.primary.key)}"
                     data-drag-scope="primary"${t?` data-drag-item="1"`:``}>
                    ${eh(e.primary,{canDrag:a,isHiddenSection:!1})}
                    ${n}
                </div>`}).join(``);if(r.length>0){let e=r.filter(e=>!e.groupHidden).length,t=W.hiddenSecOpen||W.organizing;c+=`
            <div class="st-ws-hidden-sec${t?` is-open`:``}">
                <button type="button" class="st-ws-hidden-head" data-act="toggle-hidden-sec" aria-expanded="${t?`true`:`false`}">
                    <i class="fa-solid fa-chevron-right st-ws-hidden-arrow"></i>
                    <span>已隐藏</span>
                    <em class="st-ws-hidden-cnt">${e}</em>
                </button>
                <div class="st-ws-hidden-body"${t?``:` hidden`}>
                    ${r.map(e=>eh(e,{canDrag:!1,isHiddenSection:!0})).join(``)}
                </div>
            </div>`}e.subList.innerHTML=c||`<div class="st-ws-sub-empty">暂无目录项</div>`}function rh(e){let t=W.subItems.find(t=>t.id===e);t&&!t.pinnedTop&&(dt({moduleId:W.activeModule,itemKey:t.key,label:t.label,kind:t.kind,parentKey:t.parentKey||``}),sm(),nh())}function ih(e){let t=W.subItems.find(t=>t.id===e);if(!t||t.pinnedTop||t.groupHidden)return;let n=!t.hidden;oe(W.activeModule,t.key,n),n||nm(t),rm({preserveScroll:!0})}function ah(e){if(e===`fav`)return D().map(e=>e.key);if(e===`primary`)return W.subItems.filter(e=>!e.pinnedTop&&!e.hidden&&!e.groupHidden&&e.kind!==`anchor-sub`).map(e=>e.key);if(e.startsWith(`sub:`)){let t=e.slice(4);return W.subItems.filter(e=>!e.hidden&&!e.groupHidden&&e.kind===`anchor-sub`&&e.parentKey===t).map(e=>e.key)}return[]}function oh(t,n){if(t===`fav`){nt(n),th();return}let r=[],i=new Map,a=[];for(let e of W.subItems)e.pinnedTop||e.hidden||e.groupHidden||(e.kind===`anchor-sub`?(i.has(e.parentKey)||i.set(e.parentKey,[]),i.get(e.parentKey).push(e.key)):a.push(e.key));let o=t===`primary`?n:a;for(let e of o){r.push(e);let a=t===`sub:${e}`?n:i.get(e)||[];for(let e of a)r.push(e)}e(W.activeModule,r),rm({preserveScroll:!0})}function sh(e,t,n){let r=ah(e),i=r.indexOf(t),a=i+n;if(i<0||a<0||a>=r.length)return;let o=[...r],[s]=o.splice(i,1);o.splice(a,0,s),oh(e,o)}function ch(e,t,n){$();let r=W.activeModule===de,i=e.dataset.favKey||``,a=e.dataset.subId||``,o=e.dataset.dragScope||``,s=e.dataset.itemKey||``,c=null;if(!r&&(!(c=W.subItems.find(e=>e.id===a))||c.pinnedTop))return;let l=!W.subQuery.trim()&&!(c?.hidden||c?.groupHidden)?ah(o):[],u=l.indexOf(s),d=u>0,f=u>=0&&u<l.length-1,p=[];if(r)p.push({act:`ctx-unfav`,icon:`fa-solid fa-minus`,label:`移出收藏`}),d&&p.push({act:`ctx-up`,icon:`fa-solid fa-arrow-up`,label:`上移`}),f&&p.push({act:`ctx-down`,icon:`fa-solid fa-arrow-down`,label:`下移`}),p.push({act:`ctx-org`,icon:W.organizing?`fa-solid fa-check`:`fa-solid fa-sort`,label:W.organizing?`完成整理`:`整理和排序`});else{let e=en(W.activeModule,c.key);p.push({act:`ctx-fav`,icon:e?`fa-solid fa-star`:`fa-regular fa-star`,label:e?`取消收藏`:`添加到收藏`}),d&&p.push({act:`ctx-up`,icon:`fa-solid fa-arrow-up`,label:`上移`}),f&&p.push({act:`ctx-down`,icon:`fa-solid fa-arrow-down`,label:`下移`}),c.groupHidden||p.push({act:`ctx-hide`,icon:c.hidden?`fa-regular fa-eye`:`fa-regular fa-eye-slash`,label:c.hidden?`恢复显示`:`隐藏并移至底部`}),p.push({act:`ctx-org`,icon:W.organizing?`fa-solid fa-check`:`fa-solid fa-sort`,label:W.organizing?`完成整理`:`整理和排序`})}let m=document.createElement(`div`);m.className=`st-ws-ctx-menu st-shell-root`,m.setAttribute(`role`,`menu`),m.innerHTML=p.map(e=>`
            <button type="button" class="st-ws-ctx-item" data-ctx-act="${e.act}" role="menuitem">
                <i class="${e.icon}"></i>
                <span>${k(e.label)}</span>
            </button>`).join(``),W.root.appendChild(m),W.ctxMenuEl=m;let h=window.innerWidth,g=window.innerHeight,ee=m.getBoundingClientRect(),te=Math.max(8,Math.min(t,h-ee.width-8)),_=Math.max(8,Math.min(n,g-ee.height-8));m.style.left=`${te}px`,m.style.top=`${_}px`,m.addEventListener(`click`,e=>{let t=e.target.closest(`[data-ctx-act]`);if(!t)return;let n=t.dataset.ctxAct;$(),n===`ctx-fav`?rh(a):n===`ctx-unfav`?sg(i):n===`ctx-hide`?ih(a):n===`ctx-up`?sh(o,s,-1):n===`ctx-down`?sh(o,s,1):n===`ctx-org`&&um(!W.organizing)})}function lh(e){e.addEventListener(`pointerdown`,t=>{if(!W.organizing||W.subQuery.trim()||t.pointerType===`mouse`&&t.button!==0||t.target.closest?.(`.st-ws-row-act, .st-ws-hidden-sec`))return;let n=t.target.closest?.(`.st-ws-sub-row`);if(!n||n.classList.contains(`is-pinned`)||n.classList.contains(`is-hidden-item`))return;let r=n.dataset.dragScope||``;if(!r)return;let i=null,a=null;if(r===`fav`?(i=n,a=e):r===`primary`?(i=n.closest(`.st-ws-sub-group`),a=e):r.startsWith(`sub:`)&&(i=n,a=n.closest(`.st-ws-sub-children`)),!j(i)||!j(a)||!i.dataset.itemKey)return;let o=[...a.children].filter(e=>j(e)&&e.dataset.dragItem===`1`&&e.dataset.dragScope===r);if(o.length<2)return;let s=t.clientX,c=t.clientY,l=t.pointerType!==`mouse`,u=r.startsWith(`sub:`)?a.closest(`.st-ws-sub-group`):null,d=!1,f=!1,p=0,m=0,h=c,g=0,ee=0,te=0,_=null,v=null,y=e=>{d&&e.preventDefault()},ne=e=>{if(!v)return;let t=e-g+te/2,n=[...a.children].filter(e=>j(e)&&e!==i&&e!==v&&e.dataset.dragItem===`1`&&e.dataset.dragScope===r);if(n.length===0)return;for(let e of n){let n=e.getBoundingClientRect();if(t<n.top+n.height/2){v.nextElementSibling!==e&&a.insertBefore(v,e);return}}let o=n[n.length-1];o.nextElementSibling!==v&&a.insertBefore(v,o.nextElementSibling)},re=()=>{if(m=0,!d||f)return;let t=e.getBoundingClientRect(),n=0;if(h<t.top+36?n=-Math.ceil((t.top+36-h)/36*9):h>t.bottom-36&&(n=Math.ceil((h-(t.bottom-36))/36*9)),n!==0){let t=e.scrollTop;e.scrollTop+=n,e.scrollTop!==t&&ne(h)}m=requestAnimationFrame(re)},ie=t=>{if(d||f)return;d=!0,$();let n=i.getBoundingClientRect();g=t-n.top,ee=n.top,te=n.height,v=document.createElement(`div`),v.className=`st-ws-drag-placeholder${r.startsWith(`sub:`)?` is-sub`:``}`,v.style.height=`${Math.max(30,Math.round(n.height))}px`,_=i.cloneNode(!0),_.classList.add(`st-ws-drag-ghost`),_.style.left=`${Math.round(n.left)}px`,_.style.top=`${Math.round(n.top)}px`,_.style.width=`${Math.round(n.width)}px`,_.style.height=`${Math.round(n.height)}px`,W.root.appendChild(_),a.insertBefore(v,i),i.classList.add(`is-drag-source-hidden`),e.classList.add(`is-drag-sorting`),u?.classList.add(`is-sub-sorting`);try{window.getSelection?.()?.removeAllRanges?.()}catch{}m=requestAnimationFrame(re)},b=t=>{if(f||(f=!0,clearTimeout(p),m&&(cancelAnimationFrame(m),m=0),window.removeEventListener(`pointermove`,x),window.removeEventListener(`pointerup`,S),window.removeEventListener(`pointercancel`,C),window.removeEventListener(`touchmove`,y,{passive:!1}),!d)||(W.suppressSubClickUntil=Date.now()+260,_?.remove(),_=null,e.classList.remove(`is-drag-sorting`),u?.classList.remove(`is-sub-sorting`),i.classList.remove(`is-drag-source-hidden`),v?.parentElement===a&&(t&&a.insertBefore(i,v),v.remove()),v=null,!t))return;let n=[...a.children].filter(e=>j(e)&&e.dataset.dragItem===`1`&&e.dataset.dragScope===r).map(e=>e.dataset.itemKey).filter(Boolean),s=o.map(e=>e.dataset.itemKey).filter(Boolean);n.length===s.length&&n.some((e,t)=>e!==s[t])&&oh(r,n)},x=e=>{if(h=e.clientY,!d){let t=Math.hypot(e.clientX-s,e.clientY-c);if(l){t>10&&b(!1);return}if(t>=5)ie(e.clientY);else return}if(_){let t=e.clientY-g-ee;_.style.transform=`translate3d(0, ${Math.round(t)}px, 0)`}ne(e.clientY)},S=()=>b(!0),C=()=>b(!1);l&&(p=window.setTimeout(()=>ie(h),160),window.addEventListener(`touchmove`,y,{passive:!1})),window.addEventListener(`pointermove`,x),window.addEventListener(`pointerup`,S),window.addEventListener(`pointercancel`,C)})}function uh(e){let t=G(e),n=document.getElementById(e)?.querySelector(`:scope > .drawer-content`);if(!j(n))return[];let r=globalThis.__TAURITAVERN_PANEL_RUNTIME__,i=n.dataset?.ttRuntimeSlotId,a=!!(n.isConnected&&i&&r&&W.hosted?.drawerId!==e&&!n.classList.contains(`openDrawer`));if(a)try{r.setVisible?.(i,!0),r.reconcile?.()}catch{}try{let r=ap(e,n,t.mode,!1);return p(e,r).filter(e=>!e.pinnedTop)}finally{if(a)try{r.setVisible?.(i,!1),r.reconcile?.()}catch{}}}function dh(){let e=W.getQuickTools?.()||{tt:[],community:[],topbar:[]},t=[];e.tt.length>0&&t.push({title:`TT 快捷工具`,items:e.tt.map(e=>({moduleId:`st-quick-tt`,itemKey:`qt:tt:${e.key}`,label:e.label,subLabel:`TauriTavern 工具`,icon:e.icon||`fa-solid fa-bolt`,kind:`quick-tool`,toolSource:`tt`,rawToolKey:e.key}))}),e.community.length>0&&t.push({title:`插件快捷菜单`,items:e.community.map(e=>({moduleId:`st-quick-community`,itemKey:`qt:community:${e.key}`,label:e.label,subLabel:`扩展快捷菜单`,icon:e.icon||`fa-solid fa-wand-magic-sparkles`,kind:`quick-tool`,toolSource:`community`,rawToolKey:e.key}))}),e.topbar.length>0&&t.push({title:`顶栏插件`,items:e.topbar.map(e=>({moduleId:`st-quick-topbar`,itemKey:`qt:topbar:${e.key}`,label:e.label,subLabel:`顶栏插件`,icon:e.icon||`fa-solid fa-puzzle-piece`,kind:`quick-tool`,toolSource:`topbar`,rawToolKey:e.key}))}),t.push({title:`快捷入口`,items:[{moduleId:`st-ui-settings`,itemKey:`mod:st-ui-settings`,label:`界面设置`,subLabel:`主题、书架与阅读布局`,icon:`fa-solid fa-gear`,kind:`module`},{moduleId:`worldinfo`,itemKey:`mod:worldinfo`,label:`世界书工作室`,subLabel:`管理世界书与条目`,icon:`fa-solid fa-book-atlas`,kind:`module`}]});let n=[{id:`quick`,label:`TT / 插件 / 快捷`,icon:`fa-solid fa-bolt`,groups:t},{id:`st-ui-settings`,label:`界面设置`,icon:`fa-solid fa-gear`,groups:[{title:`界面设置分组`,items:function(){let e=document.createElement(`div`);return sc(e,{}),p(`st-ui-settings`,ip(e)).filter(e=>!e.pinnedTop)}().map(e=>({moduleId:`st-ui-settings`,itemKey:e.key,label:e.label,subLabel:e.kind===`anchor-sub`?`子分组`:`界面设置`,icon:`fa-solid fa-gear`,kind:e.kind,parentKey:e.parentKey||``}))}]}];for(let e of[{id:`extensions-settings-button`,label:`扩展程序`},{id:`user-settings-button`,label:`用户设置`},{id:`ai-config-button`,label:`AI 响应配置`},{id:`sys-settings-button`,label:`API 连接`},{id:`advanced-formatting-button`,label:`AI 回复格式化`}]){let t=uh(e.id);if(t.length===0)continue;let r=G(e.id);n.push({id:e.id,label:e.label,icon:r.icon,groups:[{title:`${e.label}分组`,items:t.map(t=>({moduleId:e.id,itemKey:t.key,label:t.label,subLabel:t.kind===`anchor-sub`?`${e.label} · 子分组`:e.label,icon:r.icon,kind:t.kind,parentKey:t.parentKey||``}))}]})}let r=[`backgrounds-button`,`persona-management-button`,`rightNavHolder`,`WI-SP-button`],i=[];for(let e of r){let t=uh(e);if(t.length===0)continue;let n=G(e);i.push({title:n.title,items:t.map(t=>({moduleId:e,itemKey:t.key,label:t.label,subLabel:t.kind===`anchor-sub`?`${n.title} · 子项`:n.title,icon:n.icon,kind:t.kind,parentKey:t.parentKey||``}))})}return i.length>0&&n.push({id:`others`,label:`其他设置`,icon:`fa-solid fa-ellipsis`,groups:i}),n}function eg(){rf();let e=W.els?.stage;if(!e)return;W.favPickerOpen=!0,W.els.subTitle.textContent=d()>0?`添加收藏项`:`收藏`,e.classList.remove(`is-worldinfo`,`is-custom`,`is-tt-assistant`,`is-paged-mode`);let t=dh();t.some(e=>e.id===W.favPickerTab)||(W.favPickerTab=t[0]?.id||`quick`);let n=W.favPickerQuery.trim().toLowerCase(),r=t.find(e=>e.id===W.favPickerTab)||t[0],i=e=>{let t=n?e.items.filter(e=>e.label.toLowerCase().includes(n)||String(e.subLabel||``).toLowerCase().includes(n)):e.items;return t.length===0?``:`
            <div class="st-ws-fp-group">
                <div class="st-ws-fp-group-title">${k(e.title)}</div>
                <div class="st-ws-fp-grid">
                    ${t.map(e=>{let t=en(e.moduleId,e.itemKey),n=k(JSON.stringify({moduleId:e.moduleId,itemKey:e.itemKey,label:e.label,kind:e.kind,parentKey:e.parentKey||``,icon:e.icon||``,toolSource:e.toolSource||``}));return`
                            <button type="button" class="st-ws-fp-card${t?` is-faved`:``}${e.kind===`anchor-sub`?` is-sub`:``}" data-fp-toggle="${n}">
                                <i class="${k(e.icon)} st-ws-fp-ico" aria-hidden="true"></i>
                                <span class="st-ws-fp-info">
                                    <span class="st-ws-fp-name">${k(e.label)}</span>
                                    <span class="st-ws-fp-sub">${k(e.subLabel||``)}</span>
                                </span>
                                <span class="st-ws-fp-star"><i class="${t?`fa-solid`:`fa-regular`} fa-star"></i></span>
                            </button>`}).join(``)}
                </div>
            </div>`},a=n?t.flatMap(e=>e.groups.map(i)).filter(Boolean).join(``):(r?.groups||[]).map(i).filter(Boolean).join(``);e.innerHTML=`
        <div class="st-ws-fp-wrap">
            <div class="st-ws-fp-head">
                <div class="st-ws-fp-head-text">
                    <h3>选择要收藏的设置项与工具</h3>
                    <p>勾选常用项加入收藏列表，方便快速打开。</p>
                </div>
                <input type="search" class="st-ws-fp-search" placeholder="搜索可收藏的设置、扩展或工具…" value="${k(W.favPickerQuery)}" autocomplete="off" spellcheck="false">
            </div>
            <div class="st-ws-fp-tabs" role="tablist">
                ${t.map(e=>`
                    <button type="button" class="st-ws-fp-tab${!n&&e.id===W.favPickerTab?` is-active`:``}" data-fp-tab="${k(e.id)}" role="tab">
                        <i class="${k(e.icon)}" aria-hidden="true"></i>
                        <span>${k(e.label)}</span>
                    </button>`).join(``)}
            </div>
            <div class="st-ws-fp-body">
                ${a||`<div class="st-ws-sub-empty">没有找到匹配的可收藏项</div>`}
            </div>
        </div>`;let o=e.querySelector(`.st-ws-fp-search`);o&&o.addEventListener(`input`,()=>{W.favPickerQuery=o.value;let e=o.selectionStart??o.value.length;eg();let t=W.els?.stage?.querySelector(`.st-ws-fp-search`);if(t){t.focus();try{t.setSelectionRange(e,e)}catch{}}}),th(),q()}function tg(e){rf();let t=W.els?.stage;if(!t)return;t.classList.remove(`is-worldinfo`,`is-custom`,`is-tt-assistant`,`is-paged-mode`);let n=G(e.moduleId),r=e.icon||n.icon||`fa-solid fa-bolt`,i=e.itemKey.replace(/^qt:(tt|community|topbar):/,``),a=e.kind===`module`&&e.moduleId===`worldinfo`;t.innerHTML=`
        <div class="st-ws-fav-tool-card">
            <div class="st-ws-fav-tool-ico"><i class="${k(r)}"></i></div>
            <h3>${k(e.label)}</h3>
            <p>${a?`点击下方按钮直接打开世界书工作室`:`来自 ${k(n.title)}，点击立即打开对应面板或执行操作`}</p>
            <div class="st-ws-fav-empty-acts">
                ${a?`<button type="button" class="st-btn st-btn-primary" data-fav-jump="worldinfo">
                               <i class="fa-solid fa-book-atlas"></i><span>打开世界书</span>
                           </button>`:`<button type="button" class="st-btn st-btn-primary" data-act="fav-run-tool" data-tool-src="${k(e.toolSource||``)}" data-tool-key="${k(i)}" data-tool-label="${k(e.label)}">
                               <i class="fa-solid fa-arrow-up-right-from-square"></i><span>立即打开</span>
                           </button>`}
                <button type="button" class="st-btn st-btn-ghost" data-act="remove-fav" data-fav-key="${k(e.key)}">
                    <i class="fa-solid fa-minus"></i><span>移出收藏</span>
                </button>
            </div>
        </div>`,q()}function ng(e){let t=W.els?.stage;if(!t)return null;let n=G(e.moduleId),r=t.querySelector(`:scope > .st-ws-fav-banner`);return r||(r=document.createElement(`div`),r.className=`st-ws-fav-banner`,t.prepend(r)),r.innerHTML=`
        <span class="st-ws-fav-origin">
            <i class="${k(n.icon)}" aria-hidden="true"></i>
            <span>来自 ${k(n.title)}</span>
        </span>
        <button type="button" class="st-btn st-btn-ghost st-ws-fav-goto" data-act="fav-goto-mod" data-mod-id="${k(e.moduleId)}" data-item-key="${k(e.itemKey)}">
            <span>查看完整页面</span>
            <i class="fa-solid fa-arrow-right"></i>
        </button>`,r}function rg(e){let t=W.els?.stage;if(!t)return;let n=G(e.moduleId),r=t.querySelector(`:scope > .st-ws-fav-missing`);r||(r=document.createElement(`div`),r.className=`st-ws-fav-missing`,t.appendChild(r)),r.innerHTML=`
        <p>暂未找到「${k(e.label)}」，对应功能可能未开启。</p>
        <div class="st-ws-fav-empty-acts">
            <button type="button" class="st-btn st-btn-ghost" data-act="fav-goto-mod" data-mod-id="${k(e.moduleId)}" data-item-key="${k(e.itemKey)}">
                <i class="${k(n.icon)}"></i><span>前往${k(n.title)}</span>
            </button>
            <button type="button" class="st-btn st-btn-ghost" data-act="remove-fav" data-fav-key="${k(e.key)}">
                <i class="fa-solid fa-minus"></i><span>移出收藏</span>
            </button>
        </div>`}function ig(e){let t=G(e).mode,n=document.getElementById(e),r=n?.querySelector(`:scope > .drawer-content`),i=n?.querySelector(`:scope > .drawer-toggle .drawer-icon`);if(!r)return null;let a=r.classList.contains(`pinnedOpen`);return W.hosted={drawerId:e,node:r,origParent:r.parentElement,origNextSibling:r.nextSibling,iconEl:i,wasPinned:a,mode:t},W.els.stage.appendChild(r),r.classList.add(`pinnedOpen`,`st-ws-hosted`),nu(r,!0),tu(r,!0),t===`extensions`?(r.classList.add(`st-ws-mode-ext`),Z(r,e),am(r)):t===`user-settings`?(r.classList.add(`st-ws-mode-user-settings`),Z(r,e)):t===`formatting`?(r.classList.add(`st-ws-mode-formatting`),r.dataset.ttAssistant===`assistant`&&cp(r,!1),Z(r,e)):t===`ai-config`?(r.classList.add(`st-ws-mode-ai-config`),Z(r,e)):(r.classList.add(`st-ws-mode-flat`),Z(r,e)),r}function ag(e,t,n,r,{preserveScroll:i=!1}={}){let a=W.els?.stage;if(!a||!e||!n)return;let o=a.scrollTop;su(),a.classList.add(`is-paged-mode`);let s=Y(n.el);uu(s);let c=e=>j(e)&&(e.matches(`.inline-drawer, details, .st-ws-sec-block, .st-set-card`)||e.id===`completion_prompt_manager`||!e.matches(`h3, h4, .standoutHeader, .title_restorable`)),l=s,u=!1;if(n.kind===`anchor-sub`&&!c(s)){let e=r.indexOf(n);for(let t=e-1;t>=0;t--)if(r[t].kind!==`anchor-sub`){l=Y(r[t].el),u=!0;break}}if(j(l)&&l!==e&&e.contains(l)){if(c(l))cu(e,l);else for(let t of e.querySelectorAll(`.inline-drawer, details, .st-ws-sec-block, #completion_prompt_manager`))j(t)&&!t.contains(l)&&t.classList.add(`st-ws-paged-hidden`);let t=l.classList.contains(`inline-drawer`)?l:l.querySelector(`:scope > .inline-drawer`)||l.querySelector(`.inline-drawer`);j(t)&&!l.classList.contains(`st-ws-sec-block`)&&U(t,!0)}if(i){let e=Math.max(0,a.scrollHeight-a.clientHeight);a.scrollTop=Math.max(0,Math.min(o,e))}else if(u&&j(s)&&s!==e){let e=a.getBoundingClientRect(),t=ad(s);a.scrollTop=Math.max(0,a.scrollTop+(t.top-e.top)-18)}else a.scrollTop=0}function og(e,{preserveHosted:t=!1,preserveScroll:n=!1}={}){let r=D();if(r.length===0){W.activeFavKey=null,eg();return}W.favPickerOpen=!1;let i=r.find(t=>t.key===e)||r[0];if(W.activeFavKey=i.key,W.els.subTitle.textContent=i.label,dm(),W.els.subList)for(let e of W.els.subList.querySelectorAll(`.st-ws-sub-row[data-fav-key]`)){let t=e.dataset.favKey===i.key;e.classList.toggle(`is-active`,t),e.querySelector(`.st-ws-sub-item`)?.classList.toggle(`is-active`,t)}if(W.els.mobTabs)for(let e of W.els.mobTabs.querySelectorAll(`.st-ws-mob-tab[data-fav-key]`))e.classList.toggle(`is-active`,e.dataset.favKey===i.key);let a=W.els.stage;if(W.els?.stage?.querySelector(`:scope > .st-ws-fav-missing`)?.remove(),i.kind===`quick-tool`||i.kind===`module`&&i.moduleId===`worldinfo`){tg(i);return}if(i.moduleId===`st-ui-settings`){rf(),a.classList.add(`is-custom`),ng(i);let e=document.createElement(`div`);e.className=`st-ws-fav-custom-host`,a.appendChild(e);let t=i.kind===`module`,n=({preserveScroll:n=!1}={})=>{if(t){n||(a.scrollTop=0);return}let r=p(`st-ui-settings`,ip(e)),o=r.find(e=>e.key===i.itemKey)||r.find(e=>e.label.toLowerCase()===i.label.toLowerCase());if(!o){e.classList.add(`st-ws-paged-hidden`),rg(i);return}st(i.moduleId,i.itemKey,o.label);let s=o.el?.closest?.(`.st-set-card`)||o.el;for(let t of e.querySelectorAll(`.st-set-card`))t.classList.toggle(`st-ws-paged-hidden`,t!==s);if(!n){if(o.kind===`anchor-sub`&&j(o.el)){let e=a.getBoundingClientRect(),t=ad(o.el);a.scrollTop=Math.max(0,a.scrollTop+(t.top-e.top)-18)}else a.scrollTop=0}};sc(e,{onSkinChange:()=>W.onSkinChange?.(),onRerender:n,onClearLocalCache:sl,onOpenModule:e=>a_(e,{forceOpen:!0})}),n(),q();return}if(a.classList.remove(`is-custom`,`is-worldinfo`,`is-tt-assistant`),t&&W.hosted?.drawerId===i.moduleId&&W.hosted.node?.isConnected)ng(i),su(),W.hosted.mode===`extensions`&&Z(W.hosted.node,i.moduleId,{onlyNew:!0});else{if(rf(),ng(i),!ig(i.moduleId)){rg(i),q();return}i.moduleId===`WI-SP-button`&&un()}let o=W.hosted.node,s=W.hosted.mode,c=p(i.moduleId,ap(i.moduleId,o,s,!0)),l=c.find(e=>e.key===i.itemKey)||c.find(e=>e.label.toLowerCase()===i.label.toLowerCase());l?(st(i.moduleId,i.itemKey,l.label),ag(o,s,l,c,{preserveScroll:n}),q()):(o.classList.add(`st-ws-paged-hidden`),rg(i),q())}function sg(e){if(!e)return;let t=D().findIndex(t=>t.key===e);rt(e),sm();let n=D();n.length===0?(W.activeFavKey=null,W.organizing=!1,eg()):W.favPickerOpen?eg():W.activeFavKey===e?(W.activeFavKey=(n[Math.min(t,n.length-1)]||n[0]).key,th(),og(W.activeFavKey)):th()}function cg(e={}){Q(!1),W.els.head.hidden=!1,W.favPickerQuery=``;let t=D();if(t.length===0||e.openPicker){W.activeFavKey=t[0]?.key??null,eg();return}W.favPickerOpen=!1;let n=(e.favKey&&t.some(t=>t.key===e.favKey)?e.favKey:null)||(W.activeFavKey&&t.some(e=>e.key===W.activeFavKey)?W.activeFavKey:null)||t[0].key;W.activeFavKey=n,th(),og(n)}function lg(e,t){for(let n=t.length-1;n>=0;n--){let r=t[n];if(r.el&&(r.el===e||r.el.contains(e)))return r.kind===`anchor-sub`?{outline:t.slice(0,n).reverse().find(e=>e.kind!==`anchor-sub`)?.label||r.label,subOutline:r.label}:{outline:r.label,subOutline:``}}for(let n=t.length-1;n>=0;n--){let r=t[n];if(r.el&&r.kind!==`anchor-top`&&r.el.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_FOLLOWING)return r.kind===`anchor-sub`?{outline:t.slice(0,n).reverse().find(e=>e.kind!==`anchor-sub`)?.label||r.label,subOutline:r.label}:{outline:r.label,subOutline:``}}return{outline:t[0]?.label||``,subOutline:``}}function ug(){let e=G(`st-ui-settings`),t=document.createElement(`div`);sc(t,{});let n=[{moduleId:`st-ui-settings`,moduleTitle:e.title,moduleIcon:e.icon,outlineTitle:e.title,subOutlineTitle:``,title:e.title,desc:dc[`st-ui-settings`]||``,level:`module`,targetId:``,targetText:e.title,outlineText:``}];for(let r of t.querySelectorAll(`.st-set-card`)){let t=sd(r,``);t&&n.push({moduleId:`st-ui-settings`,moduleTitle:e.title,moduleIcon:e.icon,outlineTitle:t,subOutlineTitle:``,title:t,desc:X(r.querySelector(`.st-set-card-desc`),80),level:`outline`,targetId:``,targetText:t,outlineText:t});let i=``;for(let a of r.querySelectorAll(`.st-set-subhead, .st-set-row`)){if(a.classList.contains(`st-set-subhead`)){(i=X(a,40))&&n.push({moduleId:`st-ui-settings`,moduleTitle:e.title,moduleIcon:e.icon,outlineTitle:t,subOutlineTitle:i,title:i,desc:`${e.title} · ${t}`,level:`sub-outline`,targetId:``,targetText:i,outlineText:i});continue}let r=X(a.querySelector(`.st-set-row-t`),48),o=X(a.querySelector(`.st-set-row-s`),90)||String(a.querySelector(`.st-set-info-btn`)?.dataset?.infoTip||``).trim();r&&n.push({moduleId:`st-ui-settings`,moduleTitle:e.title,moduleIcon:e.icon,outlineTitle:t,subOutlineTitle:i,title:r,desc:o,level:`setting`,targetId:``,targetText:r,outlineText:i||t,sheetId:a.dataset?.setSheet||``})}}for(let t of oc())n.push({moduleId:`st-ui-settings`,moduleTitle:e.title,moduleIcon:e.icon,outlineTitle:t.cardTitle||``,subOutlineTitle:t.subOutlineTitle||``,title:t.title,desc:t.desc||``,level:`setting`,targetId:``,targetText:t.title,outlineText:t.subOutlineTitle||t.cardTitle||``,sheetId:t.sheetId||``});return n}function dg(e){let t=G(e),n=[{moduleId:e,moduleTitle:t.title,moduleIcon:t.icon,outlineTitle:t.title,subOutlineTitle:``,title:t.title,desc:dc[e]||``,level:`module`,targetId:``,targetText:t.title,outlineText:``}],r=document.getElementById(e)?.querySelector(`:scope > .drawer-content`);if(!j(r))return n;let i=globalThis.__TAURITAVERN_PANEL_RUNTIME__,a=r.dataset?.ttRuntimeSlotId,o=!!(r.isConnected&&a&&i&&W.hosted?.drawerId!==e&&!r.classList.contains(`openDrawer`));if(o)try{i.setVisible?.(a,!0),i.reconcile?.()}catch{}try{let i=ap(e,r,t.mode,!1),a=new Set,o=e=>{let t=`${e.level}::${e.title.toLowerCase()}::${e.outlineTitle.toLowerCase()}`;a.has(t)||(a.add(t),n.push(e))};for(let n of i){if(!n.label||n.id===`__top__`)continue;let r=lg(n.el,i),a=n.kind===`anchor-sub`;o({moduleId:e,moduleTitle:t.title,moduleIcon:t.icon,outlineTitle:a?r.outline||t.title:n.label,subOutlineTitle:a?n.label:``,title:n.label,desc:a?`${t.title} · ${r.outline}`:t.title,level:a?`sub-outline`:`outline`,targetId:n.el?.id||``,targetText:n.label,outlineText:n.label})}let s=r.querySelectorAll(`label.checkbox_label, label[for], .range-block-title, .inline-drawer-toggle, h3, h4, summary, select[id], .menu_button[id], button[id], input[placeholder]`);for(let n of s){if(!j(n)||id(n)||n.closest(`.popup, dialog`))continue;let a=``,s=n.id||``;if(E(n,`SELECT`)){let e=n.getAttribute(`aria-labelledby`),t=e?document.getElementById(e):null;a=t?X(t,48):n.getAttribute(`title`)||``}else E(n,`INPUT`)?a=n.getAttribute(`placeholder`)||n.getAttribute(`aria-label`)||n.getAttribute(`title`)||``:(a=X(n,48),!s&&E(n,`LABEL`)&&n.htmlFor&&(s=n.htmlFor));if(!(a=String(a||``).trim())||a.length<2||/^[\d\s.%+\-/*]+$/.test(a))continue;let c=lg(n,i),l=E(n,`LABEL`)&&n.htmlFor?r.querySelector(`[data-for="${CSS.escape(n.htmlFor)}"]`):null,u=l?X(l,90):``;o({moduleId:e,moduleTitle:t.title,moduleIcon:t.icon,outlineTitle:c.outline||t.title,subOutlineTitle:c.subOutline||``,title:a,desc:u,level:`setting`,targetId:s,targetText:a,outlineText:c.subOutline||c.outline||``})}}finally{if(o)try{i.setVisible?.(a,!1),i.reconcile?.()}catch{}}return n}function e_(){let e=[],t=iu();for(let n of t){if(n.id===`st-ws-favorites`)continue;if(il.has(n.id)){e.push(...il.get(n.id));continue}let t;n.id===`worldinfo`?(t=[{moduleId:`worldinfo`,moduleTitle:n.title,moduleIcon:n.icon,outlineTitle:n.title,subOutlineTitle:``,title:n.title,desc:dc.worldinfo,level:`module`,targetId:``,targetText:n.title,outlineText:``}],document.getElementById(`WI-SP-button`)&&t.push(...dg(`WI-SP-button`))):t=n.id===`st-ui-settings`?ug():dg(n.id),il.set(n.id,t),e.push(...t)}return e}function t_(e,t=12){let n=String(e??``).trim().toLowerCase();if(!n)return[];let r=n.split(/\s+/).filter(Boolean);if(r.length===0)return[];let i=e_(),a=[],o=new Set;for(let e of i){let t=e.title.toLowerCase(),i=`${e.outlineTitle} ${e.subOutlineTitle}`.toLowerCase(),s=e.moduleTitle.toLowerCase(),c=`${t} ${i} ${s} ${(e.desc||``).toLowerCase()}`;if(!r.every(e=>c.includes(e)))continue;let l=`${e.moduleId}::${t}::${e.outlineTitle.toLowerCase()}`;if(o.has(l))continue;o.add(l);let u=0;t===n?u+=160:t.startsWith(n)?u+=110:t.includes(n)?u+=80:r.every(e=>t.includes(e))?u+=55:i.includes(n)||s.includes(n)?u+=35:u+=15,e.level===`module`?u+=28:e.level===`outline`?u+=20:e.level===`sub-outline`&&(u+=14),a.push({item:e,score:u})}return a.sort((e,t)=>t.score-e.score||e.item.title.length-t.item.title.length),a.slice(0,t).map(e=>e.item)}function n_(e,t){if(!t||!e)return null;if(t.targetId){let n=document.getElementById(t.targetId);if(n&&e.contains(n))return n}let n=String(t.targetText||``).trim().toLowerCase();if(!n)return null;let r=e.querySelectorAll(`.st-set-row, .st-set-card-h, .st-set-subhead, .inline-drawer-toggle, .standoutHeader, .title_restorable, h3, h4, summary, label.checkbox_label, label[for], .range-block-title, .menu_button, button, select[aria-labelledby]`),i=null;for(let e of r){if(!j(e)||id(e))continue;let t=(e.classList.contains(`st-set-row`)?X(e.querySelector(`.st-set-row-t`),60):X(e,60)).toLowerCase();if(t){if(t===n)return e;!i&&t.includes(n)&&(i=e)}}return i}function r_(e){if(!W.mounted||!W.els?.stage||!e)return!1;let t=W.els.stage,n=W.hosted?.node;if(n?.id===`AdvancedFormatting`&&n.classList.contains(`st-ws-mode-tt-assistant`)&&(String(e.outlineText||e.targetText).includes(`应用助手`)||(cp(n,!1),Z(n,W.activeModule),im())),e.level===`outline`||e.level===`sub-outline`){let t=String(e.targetText||e.outlineText||``).toLowerCase(),n=W.subItems.find(e=>e.label.toLowerCase()===t)||W.subItems.find(e=>e.label.toLowerCase().includes(t));if(n)return lp(n.id),!0}let r=e.sheetId?t.querySelector(`[data-set-sheet="${CSS.escape(e.sheetId)}"]`):null;if(r||(r=n_(t,e)),!r&&e.outlineText){let t=W.subItems.find(t=>t.label.toLowerCase()===e.outlineText.toLowerCase());if(t)return lp(t.id),e.sheetId&&ac(e.sheetId),!0}if(!r)return!1;uu(r);let i=Y(r.closest(`.st-set-row, .range-block, .inline-drawer-toggle, .title_restorable, .standoutHeader`)||r),a=W.subItems.find(e=>e.el&&(e.el===i||e.el.contains(i)))||W.subItems.find(t=>e.outlineText&&t.label.toLowerCase()===e.outlineText.toLowerCase())||W.subItems[0];ou()===`paged`&&a&&du(a.id),a&&sp(a.id,{scrollSidebar:!0,scrollMobTabs:!0}),q(),W.scrollSpyLockUntil=Date.now()+650;let o=t.getBoundingClientRect(),s=ad(i),c=Math.max(0,t.scrollTop+(s.top-o.top)-24);return t.scrollTo({top:c,behavior:`smooth`}),i.classList.remove(`st-ws-anchor-flash`),i.offsetWidth,i.classList.add(`st-ws-anchor-flash`),window.setTimeout(()=>i?.classList?.remove(`st-ws-anchor-flash`),1100),e.sheetId&&window.setTimeout(()=>ac(e.sheetId),120),!0}function i_(){if(document.body.classList.contains(`st-shelf-open`))return``;let e=at();if(!e)return``;let t=Number(e.characterId),n=Number.isInteger(t)&&t>=0?e.characters?.[t]:null,r=String(n?.data?.extensions?.world??``).trim();if(r)return r;let i=String(e.chatMetadata?.world_info??``).trim();if(i)return i;let a=n?.avatar?String(n.avatar).replace(/\.[^.]+$/,``):``,o=e.worldInfo?.charLore;if(a&&Array.isArray(o)){let e=o.find(e=>e?.name===a),t=Array.isArray(e?.extraBooks)?String(e.extraBooks[0]??``).trim():``;if(t)return t}return``}function a_(e,t={}){if(!W.mounted||e!==`st-ws-favorites`&&e!==`worldinfo`&&e!==`st-ui-settings`&&!r.has(e))return;if(W.activeModule===e&&!t.forceOpen&&!t.bookName&&!t.target&&!t.favKey&&!t.focusKey){c_();return}if($(),to(),z(),W.organizing=!1,W.hiddenSecOpen=!1,W.favPickerOpen=!1,e===`WI-SP-button`){if(rf(),document.body.classList.add(`st-ws-open`),C(),eu(),W.root.classList.add(`is-open`),W.root.setAttribute(`aria-hidden`,`false`),o_(t),t.focusKey){let e=W.subItems.find(e=>e.key===t.focusKey);e&&lp(e.id)}else t.target&&window.setTimeout(()=>r_(t.target),40);return}rf(),W.activeModule=e;let n=G(e);if(W.els.modTitle.textContent=n.title,W.els.subTitle.textContent=n.title,W.els.subSearch.value=``,W.subQuery=``,K(!1),document.body.classList.add(`st-ws-open`),C(),eu(),W.root.classList.add(`is-open`),W.root.setAttribute(`aria-hidden`,`false`),e===`st-ws-favorites`)cg(t),Q(lm(de,t));else if(e===`worldinfo`){W.els.subCol.hidden=!0,W.els.subToggle&&(W.els.subToggle.hidden=!0),W.els.mobTabsWrap&&(W.els.mobTabsWrap.hidden=!0),W.els.layoutToggle&&(W.els.layoutToggle.hidden=!0),W.els.head.classList.remove(`has-mob-tabs`),Q(!1),W.els.head.hidden=!0,W.els.stage.classList.add(`is-worldinfo`);let e=t.bookName||i_();W.onMountWorldInfo?.(W.els.stage,{bookName:e,onOpenLegacy:()=>o_(),onClose:()=>c_()})}else if(e===`st-ui-settings`){Q(!1),W.els.head.hidden=!1,W.els.stage.classList.add(`is-custom`);let e=({preserveScroll:e=!1}={})=>{e&&(W.scrollSpyLockUntil=Math.max(W.scrollSpyLockUntil,Date.now()+200));let t=W.activeSubId;W.subItems=p(`st-ui-settings`,ip(W.els.stage)),tm(),W.activeSubId=W.subItems.some(e=>e.id===t)?t:W.subItems.find(e=>!e.hidden&&!e.groupHidden)?.id??W.subItems[0]?.id??null,nh(),du(W.activeSubId)};sc(W.els.stage,{onSkinChange:()=>W.onSkinChange?.(),onRerender:e,onClearLocalCache:sl,onOpenModule:e=>a_(e,{forceOpen:!0})}),e(),W.els.stage.scrollTop=0,Q(lm(`st-ui-settings`,t))}else Q(!1),W.els.head.hidden=!1,s_(e,n.mode),Q(lm(e,t));if(sm(),q(),t.focusKey&&e!==`worldinfo`&&e!==`st-ws-favorites`){let e=W.subItems.find(e=>e.key===t.focusKey);e&&window.setTimeout(()=>lp(e.id),20)}else t.target&&e!==`worldinfo`&&e!==`st-ws-favorites`&&window.setTimeout(()=>r_(t.target),30);W.onStateChange?.(W.activeModule)}function o_(e={}){rf(),W.activeModule=`WI-SP-button`,W.els.head.hidden=!1,W.els.modTitle.textContent=`世界书 · 全局设置`,W.els.subTitle.textContent=`世界书 · 全局设置`,s_(`WI-SP-button`,`generic`),Q(lm(`WI-SP-button`,e)),un(),sm(),W.onStateChange?.(`worldinfo`)}function s_(e,t){let n=document.getElementById(e),r=n?.querySelector(`:scope > .drawer-content`),i=n?.querySelector(`:scope > .drawer-toggle .drawer-icon`);if(!r)return;let a=r.classList.contains(`pinnedOpen`);W.hosted={drawerId:e,node:r,origParent:r.parentElement,origNextSibling:r.nextSibling,iconEl:i,wasPinned:a,mode:t},W.els.stage.appendChild(r),r.classList.add(`pinnedOpen`,`st-ws-hosted`),nu(r,!0),tu(r,!0),i&&(i.classList.remove(`closedIcon`),i.classList.add(`openIcon`));let o=[];t===`extensions`?(r.classList.add(`st-ws-mode-ext`),Z(r,W.activeModule),o=tp(r),am(r)):t===`user-settings`?(r.classList.add(`st-ws-mode-user-settings`),Z(r,W.activeModule),o=lf(r)):t===`formatting`?(r.querySelector(`:scope > #tt-assistant`)?cp(r,!0):(r.classList.add(`st-ws-mode-formatting`),Z(r,W.activeModule)),o=uf(r)):t===`ai-config`?(r.classList.add(`st-ws-mode-ai-config`),Z(r,W.activeModule),o=df(r)):t===`generic`?(r.classList.add(`st-ws-mode-flat`),Z(r,W.activeModule),o=rp(r,G(W.activeModule).title)):(r.classList.add(`st-ws-mode-flat`),o=[]),W.subItems=p(W.activeModule,o),tm(),W.activeSubId=W.subItems.find(e=>!e.hidden&&!e.groupHidden)?.id??W.subItems[0]?.id??null,nh(),du(W.activeSubId),q(),W.els.stage.scrollTop=0,il.delete(W.activeModule),r.id===`right-nav-panel`&&r.querySelector(`#rm_print_characters_block`)?.dispatchEvent(new Event(`scroll`))}function c_(){W.mounted&&W.activeModule&&($(),W.organizing=!1,Q(!1),oo(),to(),z(),K(!1),rf(),W.activeModule=null,document.body.classList.remove(`st-ws-open`),C(),W.root.classList.remove(`is-open`),W.root.setAttribute(`aria-hidden`,`true`),W.onStateChange?.(null))}function l_(){return W.activeModule}function u_(){return!!W.activeModule}function d_(){return!W.mounted||!W.activeModule?!1:W.ctxMenuEl?($(),!0):so()?!0:W.els?.mobMoreMenu&&!W.els.mobMoreMenu.hidden?(K(!1),!0):W.root?.classList.contains(`is-sub-drawer-open`)?W.organizing?(um(!1),!0):(Q(!1),!0):(W.activeModule===`worldinfo`&&l()||c_(),!0)}function e1(e,t){let r=e=>{let t=Math.max(176,Math.min(380,Math.round(e)));return W.root&&W.root.style.setProperty(`--st-ws-sub-w`,`${t}px`),t};r(n().wsSubWidth),e.addEventListener(`pointerdown`,i=>{i.preventDefault(),e.classList.add(`is-dragging`),e.setPointerCapture?.(i.pointerId);let a=t.getBoundingClientRect().left,o=n().wsSubWidth,s=e=>{o=r(e.clientX-a)},c=()=>{e.classList.remove(`is-dragging`),window.removeEventListener(`pointermove`,s),window.removeEventListener(`pointerup`,c),g(`wsSubWidth`,o)};window.addEventListener(`pointermove`,s),window.addEventListener(`pointerup`,c)})}function t1({onStateChange:e,onMountWorldInfo:t,onUnmountWorldInfo:r,onSkinChange:i,getQuickTools:o,triggerQuickTool:s}={}){if(W.mounted||document.getElementById(cc))return;W.mounted=!0,!a()||tl||nl||(nl=S(()=>import(`/scripts/drawers.js`).then(e=>{tl=e}),[],import.meta.url).catch(()=>{})),eu(),window.addEventListener(`tt-window-changed`,eu),window.addEventListener(`resize`,eu,{passive:!0}),W.onStateChange=e??null,W.onMountWorldInfo=t??null,W.onUnmountWorldInfo=r??null,W.onSkinChange=i??null,W.getQuickTools=o??null,W.triggerQuickTool=s??null;let c=document.createElement(`div`);c.id=cc,c.className=`st-shell-root`,c.setAttribute(`aria-hidden`,`true`),c.innerHTML=`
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
        </div>`,document.body.appendChild(c),W.root=c,W.els={modalRail:c.querySelector(`.st-ws-mrail`),subCol:c.querySelector(`.st-ws-sub`),subVeil:c.querySelector(`.st-ws-sub-veil`),subToggle:c.querySelector(`.st-ws-sub-toggle`),modTitle:c.querySelector(`.st-ws-mod-title`),favAddBtn:c.querySelector(`.st-ws-fav-add-btn`),orgBtn:c.querySelector(`.st-ws-org-btn:not(.st-ws-fav-add-btn)`),orgBar:c.querySelector(`.st-ws-org-bar`),orgHint:c.querySelector(`.st-ws-org-hint`),orgReset:c.querySelector(`.st-ws-org-reset`),subSearch:c.querySelector(`.st-ws-sub-search`),subList:c.querySelector(`.st-ws-sub-list`),head:c.querySelector(`.st-ws-head`),subTitle:c.querySelector(`.st-ws-sub-title`),mobTabsWrap:c.querySelector(`.st-ws-mob-tabs-wrap`),mobTabs:c.querySelector(`.st-ws-mob-tabs`),layoutToggle:c.querySelector(`.st-ws-layout-btn`),expandToggle:c.querySelector(`.st-ws-expand-btn`),mobMoreWrap:c.querySelector(`.st-ws-mob-more-wrap`),mobMoreBtn:c.querySelector(`.st-ws-mob-more-btn`),mobMoreMenu:c.querySelector(`.st-ws-mob-more-menu`),mobMoreLayout:c.querySelector(`.st-ws-mob-layout-item`),mobMoreExpand:c.querySelector(`.st-ws-mob-expand-item`),closeBtn:c.querySelector(`.st-ws-close-btn`),stage:c.querySelector(`.st-ws-stage`)},e1(c.querySelector(`.st-ws-sub-resizer`),W.els.subCol),c.querySelector(`.st-ws-backdrop`).addEventListener(`click`,()=>c_()),W.els.closeBtn?.addEventListener(`click`,()=>c_()),W.els.expandToggle?.addEventListener(`click`,()=>rd()),W.els.mobMoreBtn?.addEventListener(`click`,e=>{e.stopPropagation(),K(!!W.els.mobMoreMenu?.hidden)}),W.els.mobMoreLayout?.addEventListener(`click`,()=>{let e=ou()===`paged`?`scroll`:`paged`;K(!1),g(`wsLayoutMode`,e)}),W.els.mobMoreExpand?.addEventListener(`click`,()=>{K(!1),rd()}),W.outsidePointerHandler=e=>{!W.ctxMenuEl||ln(e.target)&&W.ctxMenuEl.contains(e.target)||$(),W.els?.mobMoreMenu&&!W.els.mobMoreMenu.hidden&&(ln(e.target)&&W.els.mobMoreWrap?.contains(e.target)||K(!1))},document.addEventListener(`pointerdown`,W.outsidePointerHandler,{passive:!0}),W.els.subToggle.addEventListener(`click`,()=>{Q(!W.root.classList.contains(`is-sub-drawer-open`))}),W.els.favAddBtn?.addEventListener(`click`,()=>{W.activeModule===`st-ws-favorites`&&(W.favPickerOpen&&d()>0?(og(W.activeFavKey||D()[0]?.key),th()):(W.favPickerQuery=``,eg(),cm()&&Q(!1)))}),W.els.orgBtn?.addEventListener(`click`,()=>{um(!W.organizing)}),W.els.orgReset?.addEventListener(`click`,()=>{if(W.activeModule&&W.activeModule!==`st-ws-favorites`){for(let e of W.subItems)e.hidden&&nm(e);it(W.activeModule),W.hiddenSecOpen=!1,rm({preserveScroll:!1})}}),c.querySelector(`[data-act="close-sub"]`)?.addEventListener(`click`,()=>Q(!1)),W.els.subVeil.addEventListener(`click`,()=>Q(!1)),W.unbindSwipe?.(),W.unbindSwipe=cn(c.querySelector(`.st-ws-shell`),{maxWidth:768,extraExcludeSelector:`.st-ws-sub.is-organizing .st-ws-sub-list`,isOpen:()=>!!W.root?.classList.contains(`is-sub-drawer-open`),canOpen:()=>u_()&&!(!W.els?.subCol||W.els.subCol.hidden)&&!document.querySelector(`#st-settings-confirm-modal.is-open, #st-settings-sheet-modal.is-open`),canClose:()=>u_(),onOpen:()=>Q(!0),onClose:()=>Q(!1)}),W.els.modalRail.addEventListener(`click`,e=>{let t=e.target.closest(`[data-ws-mod]`);t&&a_(t.dataset.wsMod,{forceOpen:!0})}),W.els.subList.addEventListener(`click`,e=>{if(Date.now()<W.suppressSubClickUntil)return;$();let t=e.target.closest(`[data-act]`);if(t){let e=t.dataset.act;if(e===`toggle-fav`){rh(t.dataset.subId);return}if(e===`toggle-hide`){ih(t.dataset.subId);return}if(e===`remove-fav`){sg(t.dataset.favKey);return}if(e===`toggle-hidden-sec`){W.hiddenSecOpen=!W.hiddenSecOpen,nh();return}}let n=e.target.closest(`.st-ws-sub-item[data-fav-key]`);if(n){og(n.dataset.favKey),Q(!1);return}let r=e.target.closest(`.st-ws-sub-item[data-sub-id]`);r&&(lp(r.dataset.subId),Q(!1))}),W.els.subList.addEventListener(`contextmenu`,e=>{let t=e.target.closest(`.st-ws-sub-row`);t&&!t.classList.contains(`is-pinned`)&&(e.preventDefault(),ch(t,e.clientX,e.clientY))}),W.els.subList.addEventListener(`scroll`,$,{passive:!0}),lh(W.els.subList),W.els.mobTabs?.addEventListener(`click`,e=>{let t=e.target.closest(`[data-fav-key]`);if(t){og(t.dataset.favKey);return}let n=e.target.closest(`[data-sub-id]`);n&&lp(n.dataset.subId)}),W.els.layoutToggle?.addEventListener(`click`,()=>{let e=ou()===`paged`?`scroll`:`paged`;g(`wsLayoutMode`,e)}),W.els.subSearch.addEventListener(`input`,()=>{W.subQuery=W.els.subSearch.value,nh()}),W.els.stage.addEventListener(`scroll`,dp,{passive:!0}),W.els.stage.addEventListener(`click`,e=>{let t=e.target.closest(`[data-fp-tab]`);if(t){W.favPickerTab=t.dataset.fpTab,W.favPickerQuery=``,eg();return}let n=e.target.closest(`[data-fp-toggle]`);if(n){try{let e=JSON.parse(n.dataset.fpToggle||`{}`),t=dt(e);n.classList.toggle(`is-faved`,t);let r=n.querySelector(`.st-ws-fp-star i`);r&&(r.className=`${t?`fa-solid`:`fa-regular`} fa-star`),sm(),th()}catch{}return}let r=e.target.closest(`[data-act="fav-run-tool"]`);if(r){W.triggerQuickTool?.(r.dataset.toolSrc||``,r.dataset.toolKey||``,r.dataset.toolLabel||``)||globalThis.toastr?.info?.(`当前未找到该快捷工具，请确认对应扩展已启用`);return}let i=e.target.closest(`[data-fav-jump]`);if(i){a_(i.dataset.favJump,{forceOpen:!0});return}let a=e.target.closest(`[data-act="fav-goto-mod"]`);if(a){a_(a.dataset.modId,{forceOpen:!0,focusKey:a.dataset.itemKey||``});return}let o=e.target.closest(`[data-act="remove-fav"]`);if(o){sg(o.dataset.favKey);return}let s=e.target.closest(`.st-ws-sec-collapsed`);if(s){s.classList.remove(`st-ws-sec-collapsed`);return}W.activeModule===`rightNavHolder`&&e.target.closest(`.character_select, .group_select, #rm_button_back_from_create`)&&om();let c=e.target.closest(`.inline-drawer-toggle`);if(!c||!W.hosted?.node)return;let l=c.closest(`.inline-drawer`);if(!j(l))return;let u=l.dataset.btuDrawerKey;window.setTimeout(()=>{if(!l.isConnected||(q(),!u))return;let e=ul(l),t=al();e?Object.hasOwn(t,u)&&(delete t[u],ol()):(t[u]=!0,ol())},45)}),W.els.stage.addEventListener(`toggle`,e=>{E(e.target,`DETAILS`)&&q()},!0),W.els.stage.addEventListener(`change`,e=>{W.hosted&&E(e.target,`SELECT`)&&om()});let l=ou(),u=n().showWorkspaceFavorites!==!1;W.unsubPrefs=re(e=>{W.root&&Number.isFinite(e.wsSubWidth)&&W.root.style.setProperty(`--st-ws-sub-w`,`${e.wsSubWidth}px`);let t=e.showWorkspaceFavorites!==!1;t!==u&&(u=t,u_()&&(sm(),!t&&W.activeModule===`st-ws-favorites`&&a_(`st-ui-settings`,{forceOpen:!0})));let n=e.wsLayoutMode===`paged`?`paged`:`scroll`;if(n!==l&&(l=n,u_()&&W.activeModule!==`worldinfo`)){if(td(),du(W.activeSubId),n===`scroll`&&W.activeSubId){let e=W.subItems.find(e=>e.id===W.activeSubId);if(j(e?.el)&&e.el!==W.hosted?.node){let t=W.els.stage;t.scrollTop=Math.max(0,t.scrollTop+(e.el.getBoundingClientRect().top-t.getBoundingClientRect().top)-14)}}else n===`paged`&&(W.els.stage.scrollTop=0)}}),W.escHandler=e=>{if(e.key===`Escape`&&u_()){if(W.ctxMenuEl){$();return}if(so()||document.querySelector(`dialog[open], .popup[open]`))return;if(W.els?.mobMoreMenu&&!W.els.mobMoreMenu.hidden){K(!1);return}if(W.organizing){um(!1);return}c_()}},document.addEventListener(`keydown`,W.escHandler)}function n1(){$(),window.removeEventListener(`tt-window-changed`,eu),window.removeEventListener(`resize`,eu),W.outsidePointerHandler&&(document.removeEventListener(`pointerdown`,W.outsidePointerHandler),W.outsidePointerHandler=null),W.escHandler&&(document.removeEventListener(`keydown`,W.escHandler),W.escHandler=null),W.unsubPrefs?.(),W.unsubPrefs=null,W.unbindSwipe?.(),W.unbindSwipe=null,oo(),to(),z(),V?.remove(),V=null,B?.remove(),B=null,L?.remove(),L=null,document.body.classList.remove(`st-mob-fullscreen`),c_(),W.root?.remove(),W.root=null,W.els=null,W.mounted=!1}export{r as BUILTIN_DRAWER_IDS,de as FAVORITES_MODULE_ID,c_ as closeWorkspace,r_ as focusWorkspaceTarget,l_ as getActiveWorkspaceModule,d as getFavoritesCount,d_ as handleWorkspaceBack,u_ as isWorkspaceOpen,t1 as mountWorkspace,ee as onFavoritesChange,a_ as openWorkspace,t_ as searchWorkspaceEntries,n1 as unmountWorkspace};