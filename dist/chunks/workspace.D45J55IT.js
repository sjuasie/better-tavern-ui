import{A as e,At as t,B as n,Bt as r,Cn as i,Ct as a,D as o,Dt as s,E as c,Et as l,F as u,Ft as d,G as f,H as p,I as m,It as h,J as g,K as ee,L as _,Lt as v,M as y,Mt as te,N as b,Nt as x,O as S,Ot as C,P as ne,Pt as re,R as ie,Rt as w,S as T,T as ae,Tt as E,U as oe,V as D,Vt as se,W as ce,X as le,Y as ue,Z as de,_n as O,b as et,fn as tt,gn as k,j as nt,jt as A,kt as rt,ln as j,mn as it,n as M,pt as at,q as ot,r as st,t as ct,vn as lt,wt as ut,x as dt,xn as en,y as tn,yn as nn,z as rn,zt as an}from"../index.js";var on=[`better-tavern-ui:`,`st-modern-ui:`],sn=`st-settings-confirm-modal`,cn=`st-settings-sheet-modal`,ln=`st-settings-pop`,un=`<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8" cy="8" r="6.25"/><path d="M8 7.2v3.6"/><circle cx="8" cy="4.9" r="0.55" fill="currentColor" stroke="none"/></svg>`,dn={left:`左侧`,right:`右侧`,top:`顶部`,bottom:`底部`},er=[{value:`0`,label:`关闭`},{value:`3`,label:`3 秒`},{value:`5`,label:`5 秒`},{value:`10`,label:`10 秒`},{value:`15`,label:`15 秒`}],tr=[`mobReadLayoutMode`,`mobReadSinglePos`,`mobReadAutoHide`,`mobReadScrollUpReveal`,`mobReadIdleHideSec`,`readBlankTapMode`,`readExitTwoStep`,`mobReadTabSide`,`mobReadTabOffset`,`mobReadNavDir`,`mobReadNavV`,`mobReadNavH`,`mobReadSetDir`,`mobReadSetV`,`mobReadSetH`,`mobReadDoubleTap`],nr=[`pcReadLayoutMode`,`pcReadSinglePos`,`pcReadAutoHide`,`pcReadScrollUpReveal`,`pcReadIdleHideSec`,`readBlankTapMode`,`readExitTwoStep`,`pcReadNavDir`,`pcReadNavV`,`pcReadNavH`,`pcReadSetDir`,`pcReadSetV`,`pcReadSetH`],rr=new Set,N={mobSimMode:`expanded`},P=null;function ir(e,t,n,r){let i=!e||typeof e.closest!=`function`?null:e.closest(`.st-ws-stage`)||e.closest(`.st-sh-body`)||e;if(!i||!i.isConnected){r();return}let a=i.scrollTop,o=null;t&&t.isConnected&&i.contains(t)&&t.getClientRects().length>0&&(o=t.getBoundingClientRect().top-i.getBoundingClientRect().top),r();let s=!1;if(o!==null&&n){let t=e.querySelector(n);if(t&&t.isConnected&&t.getClientRects().length>0){let e=t.getBoundingClientRect().top-i.getBoundingClientRect().top,n=i.scrollTop+(e-o),r=Math.max(0,i.scrollHeight-i.clientHeight);i.scrollTop=Math.max(0,Math.min(n,r)),s=!0}}if(!s){let e=Math.max(0,i.scrollHeight-i.clientHeight);i.scrollTop=Math.max(0,Math.min(a,e))}}function F(e,t){let n=e?.closest(`.st-seg`),r=n?n.querySelectorAll(`button`):e?.ownerDocument?.querySelectorAll(t)||[];for(let t of r)t.classList.toggle(`is-active`,t===e)}function ar(e,t=[]){if(!Array.isArray(e))return t;for(let n of e)n&&typeof n==`object`&&(n.type===`group`&&Array.isArray(n.items)?ar(n.items,t):n.key&&t.push(n));return t}function or(e){let t=String(e??``);return on.some(e=>t.startsWith(e))}function sr(e){let t=Math.max(0,Number(e)||0);if(t<1024)return`${Math.round(t)} B`;if(t<1048576){let e=t/1024;return`${e>=100?e.toFixed(0):e>=10?e.toFixed(1):e.toFixed(2)} KB`}let n=t/1048576;return`${n>=10?n.toFixed(1):n.toFixed(2)} MB`}function cr(e=globalThis.localStorage){if(!e)return{bytes:0,count:0,keys:[]};try{let t=[],n=0;for(let r=0;r<e.length;r+=1){let i=e.key(r);if(!i||!or(i))continue;let a=e.getItem(i)??``;n+=(i.length+a.length)*2,t.push(i)}return{bytes:n,count:t.length,keys:t}}catch{return{bytes:0,count:0,keys:[]}}}function lr({storage:e=globalThis.localStorage,clearMemory:t=!0,onAfterClear:n}={}){let r=cr(e);if(e)for(let t of r.keys)try{e.removeItem(t)}catch{}if(t){try{at()}catch{}try{globalThis.dispatchEvent?.(new CustomEvent(`btu:local-cache-cleared`))}catch{}}try{n?.()}catch{}let i=cr(e);return{clearedBytes:r.bytes,clearedCount:r.count,remainingBytes:i.bytes,remainingCount:i.count}}function ur(e){let t=String(e||``).trim();return t?`<button type="button" class="st-set-info-btn" data-info-tip="${j(t)}" aria-label="查看说明">${un}</button>`:``}function I(e,{tip:t=``,badge:n=``}={}){return`<span class="st-set-row-t">${j(e)}${n?`<span class="st-set-badge-now">${j(n)}</span>`:``}${ur(t)}</span>`}function L({cls:e=``,attrs:t=``,checked:n=!1,label:r=``}={}){return`
        <label class="st-switch"${r?` aria-label="${j(r)}"`:``}>
            <input type="checkbox"${e?` class="${e}"`:``}${t?` ${t}`:``}${n?` checked`:``}>
            <span class="st-switch-track" aria-hidden="true"></span>
        </label>`}function dr({label:e=``,cls:t=``,attrs:n=``,ariaLabel:r=``}={}){return`
        <button type="button" class="st-set-select-btn${t?` ${t}`:``}"${n?` ${n}`:``}${r?` aria-label="${j(r)}"`:``}>
            <span class="st-set-select-label">${j(e)}</span>
            <i class="fa-solid fa-chevron-down st-set-select-chev" aria-hidden="true"></i>
        </button>`}function ei({sheetId:e,title:t,summary:n=``,tip:r=``,badge:i=``}){return`
        <div class="st-set-row st-set-nav-row" role="button" tabindex="0" data-set-sheet="${j(e)}">
            <div class="st-set-row-info">
                ${I(t,{tip:r,badge:i})}
            </div>
            <div class="st-set-nav-right">
                <span class="st-set-nav-val" data-sheet-summary="${j(e)}">${j(n)}</span>
                <i class="fa-solid fa-chevron-right st-set-nav-chev" aria-hidden="true"></i>
            </div>
        </div>`}function ti(e){if(!(e instanceof HTMLInputElement))return;let t=Number(e.min||0),n=Number(e.max||100),r=Number(e.value||0),i=n>t?(r-t)/(n-t)*100:0;e.style.setProperty(`--range-pct`,`${Math.max(0,Math.min(100,i)).toFixed(2)}%`)}function ni(e,t){let n=e.getBoundingClientRect(),r=Number(e.min||0),i=Number(e.max||100),a=Number(e.step)||1;if(n.width<=0||i<=r)return Number(e.value||r);let o=r+Math.max(0,Math.min(1,(t-n.left)/n.width))*(i-r),s=r+Math.round((o-r)/a)*a,c=Math.max(r,Math.min(i,s)),l=String(a).includes(`.`)?String(a).split(`.`)[1].length:0;return l>0?Number(c.toFixed(l)):Math.round(c)}function ri(e,{valEl:t=null,unit:n=``,format:r=null,onPreview:i=null,onCommit:a=null}={}){if(!(e instanceof HTMLInputElement))return;let o=e=>typeof r==`function`?r(e):`${e}${n}`,s=n=>{e.value=String(n),ti(e),t&&(t.textContent=o(n))};ti(e),t&&(t.textContent=o(Number(e.value)));let c=null;e.addEventListener(`pointerdown`,t=>{c=t.pointerType===`touch`?{id:t.pointerId,startX:t.clientX,startY:t.clientY,startVal:Number(e.value),tappedVal:null,mode:`pending`}:null}),e.addEventListener(`pointermove`,t=>{if(!c||t.pointerId!==c.id)return;let n=Math.abs(t.clientX-c.startX),r=Math.abs(t.clientY-c.startY);if(c.mode===`pending`){if(r>8&&r>n*1.05){c.mode=`scroll`,s(c.startVal),i?.(c.startVal);return}if(n>7&&n>=r){c.mode=`drag`;try{e.setPointerCapture?.(t.pointerId)}catch{}}}if(c.mode===`drag`){let n=ni(e,t.clientX);n!==Number(e.value)&&(s(n),i?.(n))}});let l=(t,n=!1)=>{if(!c||t.pointerId!==c.id)return;let r=c;if(c=null,n||r.mode===`scroll`){s(r.startVal),i?.(r.startVal);return}if(r.mode===`drag`){let t=Number(e.value);ti(e),a?.(t);return}let o=r.tappedVal===null?ni(e,t.clientX):r.tappedVal;s(o),i?.(o),o!==r.startVal&&a?.(o)};e.addEventListener(`pointerup`,e=>l(e,!1)),e.addEventListener(`pointercancel`,e=>l(e,!0)),e.addEventListener(`input`,()=>{if(c){if(c.mode===`pending`){c.tappedVal=Number(e.value),s(c.startVal);return}if(c.mode===`scroll`){s(c.startVal);return}}let n=Number(e.value);ti(e),t&&(t.textContent=o(n)),i?.(n)}),e.addEventListener(`change`,()=>{if(c&&c.mode!==`drag`)return;let n=Number(e.value);ti(e),t&&(t.textContent=o(n)),a?.(n)})}var R=null,z=null,ii=!1;function ai(){z&&(z.hoverTimer&&(clearTimeout(z.hoverTimer),z.hoverTimer=null),z.leaveTimer&&(clearTimeout(z.leaveTimer),z.leaveTimer=null))}function oi(){return R&&document.body?.contains(R)||(R=document.createElement(`div`),R.id=ln,R.className=`st-shell-root`,R.setAttribute(`aria-hidden`,`true`),R.addEventListener(`pointerenter`,()=>{z?.kind===`info`&&z.leaveTimer&&(clearTimeout(z.leaveTimer),z.leaveTimer=null)}),R.addEventListener(`pointerleave`,()=>{z?.kind===`info`&&z.openedByHover&&si()}),document.body.appendChild(R),ii||(ii=!0,document.addEventListener(`pointerdown`,e=>{if(!z||!R?.classList.contains(`is-open`))return;let t=e.target instanceof Element?e.target:null;t&&(R.contains(t)||z.anchorEl&&z.anchorEl.contains(t)||B())},!0),document.addEventListener(`scroll`,e=>{if(!z||!R?.classList.contains(`is-open`))return;let t=e.target instanceof Element?e.target:null;t&&R.contains(t)||B()},!0),window.addEventListener(`resize`,()=>{z&&R?.classList.contains(`is-open`)&&(z.anchorEl?.isConnected?nn(R,z.anchorEl,{preferBelow:z.kind!==`info`,gap:6,pad:10,mobileBottomPad:16}):B())}))),R}function si(){z&&z.kind===`info`&&(z.leaveTimer&&clearTimeout(z.leaveTimer),z.leaveTimer=setTimeout(()=>{B()},150))}function B(){ai(),z?.anchorEl?.isConnected&&(z.anchorEl.classList.remove(`is-pop-open`),z.anchorEl.setAttribute(`aria-expanded`,`false`)),z=null,R&&(R.classList.remove(`is-open`,`is-kind-info`,`is-kind-select`,`is-kind-slider`),R.setAttribute(`aria-hidden`,`true`),R.innerHTML=``,en(R))}function ci(e,t,n,{openedByHover:r=!1,preferBelow:i=!0}={}){if(!(t instanceof HTMLElement))return null;B();let a=oi();return a.className=`st-shell-root is-kind-${e}`,a.innerHTML=n,a.setAttribute(`aria-hidden`,`false`),a.classList.add(`is-open`),t.classList.add(`is-pop-open`),t.setAttribute(`aria-expanded`,`true`),z={kind:e,anchorEl:t,openedByHover:r,hoverTimer:null,leaveTimer:null},nn(a,t,{preferBelow:i,gap:6,pad:10,mobileBottomPad:16}),a}function li(e,t,{openedByHover:n=!1}={}){let r=String(t||``).trim();r&&ci(`info`,e,`<div class="st-sp-info" role="tooltip">${j(r)}</div>`,{openedByHover:n,preferBelow:!1})}function ui(e,t,n,r){let i=ci(`select`,e,`<div class="st-sp-menu" role="listbox">${t.map(e=>{let t=String(e.value)===String(n);return`
                <button type="button" class="st-sp-opt${t?` is-active`:``}" data-sp-val="${j(e.value)}" role="option" aria-selected="${t?`true`:`false`}">
                    <span class="st-sp-opt-label">${j(e.label)}</span>
                    <i class="fa-solid fa-check st-sp-opt-chk" aria-hidden="true"></i>
                </button>`}).join(``)}</div>`,{preferBelow:!0});i&&i.addEventListener(`click`,e=>{let t=e.target instanceof Element?e.target.closest(`[data-sp-val]`):null;if(!t)return;let n=t.dataset.spVal;B(),r?.(n)})}function di(e,{title:t,min:n,max:r,step:i=1,value:a,unit:o=``,onPreview:s,onCommit:c}){let l=ci(`slider`,e,`
        <div class="st-sp-slider">
            <div class="st-sp-slider-head">
                <span class="st-sp-slider-t">${j(t)}</span>
                <span class="st-set-range-val st-sp-slider-val">${j(a)}${j(o)}</span>
            </div>
            <input type="range" class="st-sp-slider-input" min="${n}" max="${r}" step="${i}" value="${a}">
        </div>`,{preferBelow:!0});l&&ri(l.querySelector(`.st-sp-slider-input`),{valEl:l.querySelector(`.st-sp-slider-val`),unit:o,onPreview:s,onCommit:c})}var V=null;function ea(e){e&&(e.addEventListener(`click`,e=>{let t=e.target instanceof Element?e.target.closest(`.st-set-info-btn`):null;t&&(e.preventDefault(),e.stopPropagation(),V&&(clearTimeout(V),V=null),z?.kind===`info`&&z.anchorEl===t&&!z.openedByHover?B():li(t,t.dataset.infoTip,{openedByHover:!1}))}),function(){try{return!!window.matchMedia?.(`(hover: hover) and (pointer: fine)`)?.matches}catch{return!1}}()&&(e.addEventListener(`pointerenter`,e=>{let t=e.target instanceof Element?e.target.closest(`.st-set-info-btn`):null;t&&e.pointerType===`mouse`&&(V&&clearTimeout(V),z?.kind===`info`&&z.anchorEl===t?ai():V=setTimeout(()=>{V=null,t.isConnected&&(z&&z.kind!==`info`||li(t,t.dataset.infoTip,{openedByHover:!0}))},180))},!0),e.addEventListener(`pointerleave`,e=>{let t=e.target instanceof Element?e.target.closest(`.st-set-info-btn`):null;t&&e.pointerType===`mouse`&&(V&&(clearTimeout(V),V=null),z?.kind===`info`&&z.anchorEl===t&&z.openedByHover&&si())},!0)))}var H=null,ta=!1,na=null;function ra(){return H&&document.body?.contains(H)||(H=document.createElement(`div`),H.id=cn,H.className=`st-shell-root`,H.setAttribute(`aria-hidden`,`true`),H.addEventListener(`click`,e=>{(e.target===H||e.target instanceof Element&&e.target.closest(`[data-sh-act="close"]`))&&oa()}),ea(H),document.body.appendChild(H)),H}function ia(e,t){if(!(e instanceof HTMLElement)||!(t instanceof HTMLElement))return;let n=null;t.addEventListener(`pointerdown`,r=>{if(!(window.innerWidth>768)&&!(r.target instanceof Element&&r.target.closest(`button, a, input`))){n={id:r.pointerId,startY:r.clientY,dy:0,startTime:Date.now()},e.style.transition=`none`;try{t.setPointerCapture?.(r.pointerId)}catch{}}}),t.addEventListener(`pointermove`,t=>{if(!n||t.pointerId!==n.id)return;let r=Math.max(0,t.clientY-n.startY);n.dy=r,e.style.transform=`translate3d(0, ${r}px, 0)`});let r=(t,r=!1)=>{if(!n||t.pointerId!==n.id)return;let i=n;n=null,e.style.transition=``;let a=Math.max(1,Date.now()-i.startTime),o=i.dy/a;!r&&(i.dy>72||i.dy>28&&o>.45)?(e.style.transform=``,oa()):e.style.transform=``};t.addEventListener(`pointerup`,e=>r(e,!1)),t.addEventListener(`pointercancel`,e=>r(e,!0))}function aa({id:e=``,title:t=``,wide:n=!1,actionsHtml:r=``,bodyHtml:i=``,onMount:a=null,onClose:o=null}={}){B();let s=ra();ta=!0,na=typeof o==`function`?o:null,s.innerHTML=`
        <div class="st-sh-card${n?` is-wide`:``}" role="dialog" aria-modal="true" aria-label="${j(t)}">
            <div class="st-sh-grab-zone">
                <span class="st-sh-grabber" aria-hidden="true"></span>
                <header class="st-sh-head">
                    <h3 class="st-sh-title">${j(t)}</h3>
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
        </div>`,s.classList.add(`is-open`),s.setAttribute(`aria-hidden`,`false`);let c=s.querySelector(`.st-sh-card`),l=s.querySelector(`.st-sh-grab-zone`),u=s.querySelector(`.st-sh-body`);ia(c,l),a?.({modalEl:s,cardEl:c,bodyEl:u})}function oa(){B();let e=na;na=null,ta=!1,H&&(H.classList.remove(`is-open`),H.setAttribute(`aria-hidden`,`true`),H.innerHTML=``),e?.()}var U=null,sa=!1,ca=null;function la(){return U&&document.body?.contains(U)||(U=document.createElement(`div`),U.id=sn,U.className=`st-shell-root`,U.setAttribute(`aria-hidden`,`true`),U.addEventListener(`click`,e=>{if(e.target===U){da();return}let t=typeof e.target?.closest==`function`?e.target.closest(`[data-sc-act]`):null;if(!t)return;let n=t.dataset.scAct;if(n===`cancel`)da();else if(n===`confirm`){let e=ca;da(),e?.()}}),document.body.appendChild(U)),U}function ua({title:e,lead:t,items:n=[],safeNote:r=``,confirmLabel:i=`确认`,onConfirm:a}={}){B();let o=la();ca=typeof a==`function`?a:null,sa=!0;let s=n.length?`<ul class="st-sc-list">${n.map(e=>`<li>${j(e)}</li>`).join(``)}</ul>`:``,c=r?`<p class="st-sc-safe"><i class="fa-solid fa-shield-halved" aria-hidden="true"></i><span>${j(r)}</span></p>`:``;o.innerHTML=`
        <div class="st-sc-card" role="dialog" aria-modal="true" aria-label="${j(e||`确认操作`)}">
            <header class="st-sc-head">
                <div class="st-sc-title-wrap">
                    <span class="st-sc-ico"><i class="fa-solid fa-triangle-exclamation" aria-hidden="true"></i></span>
                    <h3>${j(e||`确认操作`)}</h3>
                </div>
                <button type="button" class="st-icon-btn" data-sc-act="cancel" title="关闭">
                    <i class="fa-solid fa-xmark" aria-hidden="true"></i>
                </button>
            </header>
            <div class="st-sc-body">
                ${t?`<p class="st-sc-lead">${j(t)}</p>`:``}
                ${s?`<div class="st-sc-warn-box">${s}</div>`:``}
                ${c}
            </div>
            <footer class="st-sc-foot">
                <button type="button" class="st-btn st-btn-ghost" data-sc-act="cancel">取消</button>
                <button type="button" class="st-btn st-btn-danger" data-sc-act="confirm">${j(i)}</button>
            </footer>
        </div>`,o.classList.add(`is-open`),o.setAttribute(`aria-hidden`,`false`),o.querySelector(`[data-sc-act="cancel"]`)?.focus?.({preventScroll:!0})}function da(){ca=null,sa=!1,U&&(U.classList.remove(`is-open`),U.setAttribute(`aria-hidden`,`true`))}function eo(){return sa?(da(),!0):z&&R?.classList.contains(`is-open`)?(B(),!0):ta?(oa(),!0):!1}function to(e,t){if(typeof e?.getPreview==`function`){let n=e.getPreview(t);if(n&&typeof n==`object`)return n}return e?.preview||{bg:`#232630`,card:`#2e3240`,accent:`#4e94ff`,style:`flat`}}function no(e,t){if(!e||!t||typeof t!=`object`)return!1;let n=e.defaultOptions||{};for(let[e,r]of Object.entries(t))if(Object.hasOwn(n,e)&&r!==n[e])return!0;return!1}function ro(e,t){if(!e)return``;let n=[];if(Array.isArray(e.variants)&&e.variants.length>1){let r=e.variants.find(e=>e.id===t.variant)||e.variants[0];r?.label&&n.push(r.label)}let r=ar(e.controls);for(let e of r){if(n.length>=2)break;let r=t[e.key];if(e.type===`swatches`){let t=e.items?.find(e=>e.id===r);t?.label&&n.push(t.label)}else if(e.type===`segment`){let t=e.options?.find(e=>e.value===r);t?.label&&n.push(t.label)}}return n.join(` · `)||`自定义`}function io(e,t){return(e===`pc`?t.pcReadLayoutMode===`single`:t.mobReadLayoutMode!==`dual`)?(e===`pc`?t.pcReadAutoHide!==!1:t.mobReadAutoHide!==!1)?`上下阅读栏 · 自动隐藏`:`上下阅读栏`:e===`mob`?`侧边双栏 · ${dn[t.mobReadTabSide||`right`]||`右侧`}贴边`:`侧边双栏`}function ao(e){let t=an(e.readSetOrder);if(e.readSetFoldEnabled===!1)return`全部展开（${t.length} 项）`;let n=w(e.readSetFolded).filter(e=>t.includes(e)),r=Math.max(0,t.length-n.length);return n.length>0?`主栏 ${r} · 更多 ${n.length}`:`主栏 ${t.length} 项`}function oo(e){let t=e.mobHubLayout===`list`?`列表菜单`:`网格菜单`,n=(e.mobWsFavAutoOpenSub===!1?0:1)+ +!!e.mobWsSettingsAutoOpenSub;return n>0?`${t} · ${n} 项自动展开`:t}function so(e,t,n){return e.map(e=>{let r=to(e,T(e,n?.[e.id])),i=!!e.locked,a=!i&&e.id===t,o=r.style||`flat`,s=!i&&typeof e.badge==`string`?e.badge.trim():``,c=i?` title="${j(e.lockedReason||`该主题尚未完成，敬请期待`)}" aria-disabled="true"`:``;return`
                <button type="button" class="st-skin-card${a?` is-active`:``}${i?` is-locked`:``}" data-skin="${j(e.id)}" aria-pressed="${a?`true`:`false`}"${c}>
                    <span class="st-skin-preview is-${j(o)}" style="--pv-bg:${j(r.bg||`#232630`)};--pv-card:${j(r.card||`#ffffff`)};--pv-accent:${j(r.accent||`#4e94ff`)}" aria-hidden="true">
                        <span class="st-skin-pv-bar"></span>
                        <span class="st-skin-pv-body">
                            <span class="st-skin-pv-tile"></span>
                            <span class="st-skin-pv-tile"></span>
                        </span>
                    </span>
                    <span class="st-skin-card-meta">
                        <span class="st-skin-card-name">${j(e.label)}</span>
                        ${s?`<span class="st-skin-card-badges"><span class="st-skin-pill">${j(s)}</span></span>`:``}
                        ${i?`<i class="fa-solid fa-lock st-skin-card-lock" aria-hidden="true"></i>`:`<i class="fa-solid fa-check st-skin-card-chk" aria-hidden="true"></i>`}
                    </span>
                </button>`}).join(``)}function co(e,t){if(!e)return``;let n=[],r=e.controls?.some(e=>e.key===`variant`);if(Array.isArray(e.variants)&&e.variants.length>1&&!r){let r=t.variant||e.variants[0]?.id;n.push(`
            <div class="st-set-row st-skin-ctrl-stack">
                <div class="st-set-row-info">
                    ${I(`款式配色`,{tip:`切换该主题的不同配色风格`})}
                </div>
                <div class="st-skin-swatches">
                    ${e.variants.map(e=>{let t=r===e.id,n=e.swatch||e.preview?.bg||`#78b4ff`,i=e.preview?.accent||n;return`
                                <button type="button" class="st-skin-swatch${t?` is-active`:``}"
                                    data-skin-variant-opt="${j(e.id)}"
                                    aria-pressed="${t?`true`:`false`}">
                                    <span class="st-skin-swatch-dot" style="--sw-bg:${j(n)};--sw-ring:${j(i)}" aria-hidden="true"></span>
                                    <span class="st-skin-swatch-name">${j(e.label)}</span>
                                </button>`}).join(``)}
                </div>
            </div>`)}let i=e.controls?.some(e=>e.key===`fx`);if(Array.isArray(e.fxPresets)&&e.fxPresets.length>0&&!i){let r=t.fx??e.defaultFx??`none`,i=e.fxPresets.length>=4,a=e.fxPresets.find(e=>e.id===r)?.label||e.fxPresets[0]?.label||``;n.push(`
            <div class="st-set-row">
                <div class="st-set-row-info">
                    ${I(`氛围特效`,{tip:`选择书架背景的动态效果`})}
                </div>
                ${i?dr({label:a,attrs:`data-skin-fx-select="1"`,ariaLabel:`选择氛围特效`}):`<div class="st-seg">
                              ${e.fxPresets.map(e=>`<button type="button" data-skin-fx-opt="${j(e.id)}"${r===e.id?` class="is-active"`:``}>${j(e.label)}</button>`).join(``)}
                          </div>`}
            </div>`)}return n.join(``)}function lo(e,t,n=``){if(e.type===`group`){let r=Array.isArray(e.items)?e.items:[];if(!r.length)return``;let i=`${n}:${e.key||e.label||`adv`}`,a=rr.has(i);return`
            <details class="st-skin-adv-group" data-skin-group-id="${j(i)}"${a?` open`:``}>
                <summary class="st-skin-adv-sum">
                    <span class="st-skin-adv-sum-text">
                        ${I(e.label||`更多微调`,{tip:e.desc||``})}
                    </span>
                    <i class="fa-solid fa-chevron-down st-skin-adv-caret" aria-hidden="true"></i>
                </summary>
                <div class="st-skin-adv-body st-set-group-list">
                    ${r.map(e=>lo(e,t,n)).join(``)}
                </div>
            </details>`}let r=t[e.key];if(e.type===`swatches`){let t=Array.isArray(e.items)?e.items:[];return`
            <div class="st-set-row st-skin-ctrl-stack">
                <div class="st-set-row-info">
                    ${I(e.label,{tip:e.desc||``})}
                </div>
                <div class="st-skin-swatches" data-skin-ctrl-swatches="${j(e.key)}">
                    ${t.map(t=>{let n=r===t.id,i=t.swatch||t.color||`#78b4ff`,a=t.accent||t.color||i;return`
                                <button type="button" class="st-skin-swatch${n?` is-active`:``}"
                                    data-skin-swatch-key="${j(e.key)}"
                                    data-skin-swatch-id="${j(t.id)}"
                                    aria-pressed="${n?`true`:`false`}"
                                    title="${j(t.title||t.label)}">
                                    <span class="st-skin-swatch-dot" style="--sw-bg:${j(i)};--sw-ring:${j(a)}" aria-hidden="true"></span>
                                    <span class="st-skin-swatch-name">${j(t.label)}</span>
                                </button>`}).join(``)}
                </div>
            </div>`}if(e.type===`color`){let t=String(r||`#78b4ff`);return`
            <div class="st-set-row">
                <div class="st-set-row-info">
                    ${I(e.label,{tip:e.desc||``})}
                </div>
                <label class="st-skin-color-wrap">
                    <input type="color" class="st-skin-color-input" data-skin-color-key="${j(e.key)}" value="${j(t)}">
                    <span class="st-skin-color-hex" data-skin-color-hex="${j(e.key)}">${j(t.toUpperCase())}</span>
                </label>
            </div>`}if(e.type===`segment`){let t=Array.isArray(e.options)?e.options:[],n=t.length>=4,i=t.find(e=>e.value===r)?.label||t[0]?.label||``;return`
            <div class="st-set-row">
                <div class="st-set-row-info">
                    ${I(e.label,{tip:e.desc||``})}
                </div>
                ${n?dr({label:i,attrs:`data-skin-select-key="${j(e.key)}"`,ariaLabel:e.label}):`<div class="st-seg">
                              ${t.map(t=>`<button type="button" data-skin-seg-key="${j(e.key)}" data-skin-seg-val="${j(t.value)}"${r===t.value?` class="is-active"`:``}>${j(t.label)}</button>`).join(``)}
                          </div>`}
            </div>`}if(e.type===`range`){let t=Number(r??e.min??0),n=e.unit||``;return`
            <div class="st-set-row st-set-range-row">
                <div class="st-set-row-info">
                    ${I(e.label,{tip:e.desc||``})}
                </div>
                <div class="st-set-range-wrap">
                    <input type="range" class="st-skin-range-input" data-skin-range-key="${j(e.key)}" data-skin-range-unit="${j(n)}" min="${e.min??0}" max="${e.max??100}" step="${e.step??1}" value="${t}">
                    <span class="st-set-range-val" data-skin-range-val="${j(e.key)}">${t}${j(n)}</span>
                </div>
            </div>`}return e.type===`toggle`?`
            <div class="st-set-row">
                <div class="st-set-row-info">
                    ${I(e.label,{tip:e.desc||``})}
                </div>
                ${L({cls:`st-skin-toggle-input`,attrs:`data-skin-toggle-key="${j(e.key)}"`,checked:!!r,label:e.label})}
            </div>`:``}function W(e,t){return`${(e/t*100).toFixed(2)}%`}function uo(e,t){let n=e===`pc`?t.pcReadAutoHide!==!1:t.mobReadAutoHide!==!1,r=e===`pc`?t.pcReadScrollUpReveal!==!1:t.mobReadScrollUpReveal!==!1,i=e===`pc`?t.pcReadIdleHideSec:t.mobReadIdleHideSec,a=Number.isFinite(Number(i))?Math.round(Number(i)):5,o=er.find(e=>Number(e.value)===a)?.label||`${a} 秒`,s=t.readBlankTapMode||`single`;return`
        <div class="st-set-group-list st-rl-single-opts">
            <div class="st-set-row">
                <div class="st-set-row-info">
                    ${I(`下滑阅读时自动隐藏`,{tip:`向下滑动正文时自动收起阅读栏`})}
                </div>
                ${L({cls:`st-set-rl-autohide`,attrs:`data-rl-single-dev="${e}"`,checked:n,label:`下滑阅读时自动隐藏`})}
            </div>

            <div class="st-set-row">
                <div class="st-set-row-info">
                    ${I(`向上滚动时自动展开`,{tip:`向上滑动正文时重新显示阅读栏`})}
                </div>
                ${L({cls:`st-set-rl-scrollup`,attrs:`data-rl-single-dev="${e}"`,checked:r,label:`向上滚动时自动展开`})}
            </div>

            <div class="st-set-row">
                <div class="st-set-row-info">
                    ${I(`无操作自动隐藏`,{tip:`一段时间无操作后自动收起阅读栏`})}
                </div>
                ${dr({label:o,attrs:`data-rl-idle-select="${e}"`,ariaLabel:`无操作自动隐藏时间`})}
            </div>

            <div class="st-set-row">
                <div class="st-set-row-info">
                    ${I(`点击聊天空白处显隐`,{tip:`点击聊天空白处显示或隐藏阅读栏`})}
                </div>
                <div class="st-seg">
                    <button type="button" data-rl-blank-tap="single"${s===`single`?` class="is-active"`:``}>单击</button>
                    <button type="button" data-rl-blank-tap="double"${s===`double`?` class="is-active"`:``}>双击</button>
                    <button type="button" data-rl-blank-tap="off"${s===`off`?` class="is-active"`:``}>关闭</button>
                </div>
            </div>
        </div>`}function es(e,t,n){let r=n.dir===`horizontal`?[[`top`,`顶部`],[`bottom`,`底部`]]:[[`top`,`偏上`],[`middle`,`居中`],[`bottom`,`靠下`]],i=n.dir===`horizontal`?[[`left`,`靠左`],[`center`,`居中`],[`right`,`靠右`]]:[[`left`,`左侧`],[`right`,`右侧`]];return`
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
        </div>`}function ts(e){let t=e.mobReadTabSide||`right`,n=Math.min(100,Math.max(0,Math.round(Number(e.mobReadTabOffset??50)))),r=t===`top`||t===`bottom`?[[6,`靠左`],[50,`居中`],[94,`靠右`]]:[[4,`靠上`],[50,`居中`],[92,`靠下`]];return`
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
        </div>`}function ns(e){let t=an(e.readSetOrder),n=e.readSetFoldEnabled!==!1,r=new Set(w(e.readSetFolded)),i=e.showWorkspaceFavorites!==!1;return t.map((e,a)=>{let o=h.get(e);if(!o)return``;let s=r.has(e),c=e===`favorites`&&!i;return`
                <div class="st-rl-order-item${s&&n?` is-folded`:``}${c?` is-muted`:``}" data-order-id="${j(e)}">
                    <span class="st-rl-order-drag" title="拖动调整顺序" aria-hidden="true">
                        <i class="fa-solid fa-grip-vertical"></i>
                    </span>
                    <i class="${j(o.icon)} st-rl-order-ico" aria-hidden="true"></i>
                    <span class="st-rl-order-name">${j(o.label)}</span>
                    ${c?`<span class="st-rl-order-tag">已关闭</span>`:``}
                    <div class="st-rl-order-acts">
                        <button type="button" class="st-rl-move-btn" data-order-move="up" data-order-id="${j(e)}" title="上移" aria-label="上移"${a===0?` disabled`:``}>
                            <i class="fa-solid fa-chevron-up" aria-hidden="true"></i>
                        </button>
                        <button type="button" class="st-rl-move-btn" data-order-move="down" data-order-id="${j(e)}" title="下移" aria-label="下移"${a===t.length-1?` disabled`:``}>
                            <i class="fa-solid fa-chevron-down" aria-hidden="true"></i>
                        </button>
                        ${n?`<button type="button" class="st-rl-fold-btn${s?` is-folded`:``}" data-order-fold="${j(e)}" title="${s?`放到主栏显示`:`收进「更多」菜单`}">
                                       ${s?`收进更多`:`主栏显示`}
                                   </button>`:``}
                    </div>
                </div>`}).join(``)}function rs(e){if(!e)return!1;let t=Array.isArray(e.variants)&&e.variants.length>1&&!e.controls?.some(e=>e.key===`variant`)||Array.isArray(e.fxPresets)&&e.fxPresets.length>0&&!e.controls?.some(e=>e.key===`fx`);return Array.isArray(e.controls)&&e.controls.length>0||t||!!e?.capabilities?.reader}function is(e){let t=E(),n=et(),r=dt(t.skin),i=rs(r),a=r?.optionsTitle||`自定义`,o=r?.description||`跟随酒馆当前主题与自定义样式`;aa({id:`theme-gallery`,title:`界面主题`,actionsHtml:i?`<button type="button" class="st-btn st-btn-ghost st-sh-act-btn st-skin-open-opts">
               <i class="fa-solid fa-sliders" aria-hidden="true"></i><span>${j(a)}</span>
           </button>`:``,bodyHtml:`
        <div class="st-skin-grid" role="group" aria-label="选择界面主题">
            ${so(n,r.id,t.skinOptions)}
        </div>
        <p class="st-skin-gallery-desc">${j(o)}</p>`,onMount:({modalEl:t,bodyEl:n})=>{t.querySelector(`.st-skin-open-opts`)?.addEventListener(`click`,()=>{as(P||e)});for(let t of n.querySelectorAll(`[data-skin]`))t.addEventListener(`click`,()=>{let n=t.dataset.skin,r=dt(n,{includeLocked:!0});r?.locked?globalThis.toastr?.info?.(r.lockedReason||`该主题尚未完成，敬请期待`):n!==E().skin&&(A(`skin`,n),e?.commitSkin?.(),is(P||e))})}})}function as(e){let n=E(),r=dt(n.skin),i=T(r,n.skinOptions?.[r.id]),a=!!r?.capabilities?.reader,o=Array.isArray(r.variants)&&r.variants.length>1&&!r.controls?.some(e=>e.key===`variant`)||Array.isArray(r.fxPresets)&&r.fxPresets.length>0&&!r.controls?.some(e=>e.key===`fx`),s=(Array.isArray(r.controls)&&r.controls.length>0||o)&&no(r,n.skinOptions?.[r.id]),c=`
        ${a?`<button type="button" class="st-btn st-btn-ghost st-sh-act-btn st-skin-export-native" title="将当前配色与样式保存为酒馆独立主题">
                       <i class="fa-solid fa-file-export" aria-hidden="true"></i><span>导出主题</span>
                   </button>`:``}
        ${s?`<button type="button" class="st-btn st-btn-ghost st-sh-act-btn st-skin-opts-reset">
                       <i class="fa-solid fa-rotate-left" aria-hidden="true"></i><span>恢复默认</span>
                   </button>`:``}`,u=`
        <div class="st-set-group-list">
            ${co(r,i)}
            ${(r.controls||[]).map(e=>lo(e,i,r.id)).join(``)}
        </div>`;aa({id:`theme-opts`,title:r.optionsTitle||`${r.label||`主题`}自定义`,actionsHtml:c,bodyHtml:u,onMount:({modalEl:n,bodyEl:i})=>{let a=ar(r.controls),o=new Map(a.map(e=>[e.key,e])),s=t=>{e?.syncSkinPreview?.(r,t),e?.syncSummaries?.()},c=()=>{let t=i?.scrollTop||0;as(e);let n=H?.querySelector(`.st-sh-body`);n&&(n.scrollTop=t),e?.syncSummaries?.()};n.querySelector(`.st-skin-export-native`)?.addEventListener(`click`,async()=>{let e=await st({skinId:r.id});e?.ok?globalThis.toastr?.success?.(`已保存独立酒馆主题「${e.name}」`):globalThis.toastr?.warning?.(e?.reason||`导出酒馆主题失败`)}),n.querySelector(`.st-skin-opts-reset`)?.addEventListener(`click`,()=>{t(r.id),r.capabilities?.reader?ct({syncNative:!0,onThemeReady:()=>e?.onSkinChange?.()}):M(r.id),e?.onSkinChange?.(),s(T(r,l(r.id))),c()});for(let e of i.querySelectorAll(`.st-skin-adv-group[data-skin-group-id]`))e.addEventListener(`toggle`,()=>{let t=e.dataset.skinGroupId;t&&(e.open?rr.add(t):rr.delete(t))});for(let t of i.querySelectorAll(`[data-skin-variant-opt]`))t.addEventListener(`click`,()=>{let n=t.dataset.skinVariantOpt;C(r.id,{variant:n}),r.capabilities?.reader&&E().skinScope!==`shell`?ct({syncNative:!0,onThemeReady:()=>e?.onSkinChange?.()}):M(r.id),e?.onSkinChange?.(),s(T(r,l(r.id))),c()});for(let t of i.querySelectorAll(`[data-skin-fx-opt]`))t.addEventListener(`click`,()=>{let n=t.dataset.skinFxOpt;C(r.id,{fx:n}),M(r.id),e?.onSkinChange?.(),F(t,`[data-skin-fx-opt]`),s(T(r,l(r.id)))});let u=i.querySelector(`[data-skin-fx-select]`);u?.addEventListener(`click`,()=>{let t=T(r,l(r.id)).fx??r.defaultFx??`none`;ui(u,r.fxPresets.map(e=>({value:e.id,label:e.label})),t,t=>{C(r.id,{fx:t}),M(r.id),e?.onSkinChange?.();let n=u.querySelector(`.st-set-select-label`),i=r.fxPresets.find(e=>e.id===t);n&&i&&(n.textContent=i.label),s(T(r,l(r.id)))})});for(let t of i.querySelectorAll(`[data-skin-swatch-key]`))t.addEventListener(`click`,()=>{let n=t.dataset.skinSwatchKey,i=t.dataset.skinSwatchId,a=o.get(n)?.items?.find(e=>e.id===i);if(!a)return;let u=a.patch&&typeof a.patch==`object`?{[n]:a.id,...a.patch}:{[n]:a.id};C(r.id,u),M(r.id),e?.onSkinChange?.(),s(T(r,l(r.id))),c()});let d=(t,n)=>{let i=o.get(t),a=i?.options?.find(e=>e.value===n),c=T(r,l(r.id)),u=typeof i?.onChangePatch==`function`?i.onChangePatch(n,c):null;return C(r.id,{[t]:n,...u||null}),i?.syncNative&&r.capabilities?.reader?ct({syncNative:!0,onThemeReady:()=>e?.onSkinChange?.()}):M(r.id),e?.onSkinChange?.(),s(T(r,l(r.id))),a?.openModule&&typeof e?.onOpenModule==`function`?(oa(),e.onOpenModule(a.openModule),!0):!1};for(let e of i.querySelectorAll(`[data-skin-seg-key]`))e.addEventListener(`click`,()=>{let t=e.dataset.skinSegKey,n=e.dataset.skinSegVal;d(t,n)||(F(e,`[data-skin-seg-key="${t}"]`),c())});for(let e of i.querySelectorAll(`[data-skin-select-key]`))e.addEventListener(`click`,()=>{let t=e.dataset.skinSelectKey,n=o.get(t);if(!n)return;let i=T(r,l(r.id));ui(e,n.options||[],i[t],r=>{if(d(t,r))return;let i=e.querySelector(`.st-set-select-label`),a=n.options?.find(e=>e.value===r);i&&a&&(i.textContent=a.label),c()})});for(let t of i.querySelectorAll(`.st-skin-color-input`)){let n=t.dataset.skinColorKey,a=o.get(n),u=i.querySelector(`[data-skin-color-hex='${n}']`),d=e=>{let t=typeof a?.onChangePatch==`function`?a.onChangePatch(e,l(r.id)):null;return{[n]:e,...t||null}};t.addEventListener(`input`,()=>{let e=String(t.value||``).toLowerCase();u&&(u.textContent=e.toUpperCase());let n=d(e),i=T(r,{...l(r.id),...n});M(r.id,i),s(i)}),t.addEventListener(`change`,()=>{let n=String(t.value||``).toLowerCase();C(r.id,d(n)),M(r.id),e?.onSkinChange?.(),s(T(r,l(r.id))),c()})}for(let t of i.querySelectorAll(`.st-skin-range-input`)){let n=t.dataset.skinRangeKey,a=t.dataset.skinRangeUnit||``;ri(t,{valEl:i.querySelector(`[data-skin-range-val='${n}']`),unit:a,onPreview:e=>{let t=T(r,{...l(r.id),[n]:e});M(r.id,t),s(t)},onCommit:t=>{C(r.id,{[n]:t}),M(r.id),e?.onSkinChange?.(),s(T(r,l(r.id)))}})}for(let t of i.querySelectorAll(`.st-skin-toggle-input`))t.addEventListener(`change`,()=>{let n=t.dataset.skinToggleKey;C(r.id,{[n]:t.checked}),M(r.id),e?.onSkinChange?.(),s(T(r,l(r.id))),c()})}})}function os(e){let t=E(),n=!(window.innerWidth<=768),r=n?`手机端卡片宽度`:`电脑端卡片宽度`,i=n?`cardWidthMobile`:`cardWidthDesktop`,a=n?86:124,o=n?186:260,s=n?t.cardWidthMobile:t.cardWidthDesktop;aa({id:`other-width`,title:r,bodyHtml:`
            <div class="st-set-group-list">
                <div class="st-set-row st-set-range-row">
                    <div class="st-set-row-info">
                        ${I(r,{tip:n?`手机与窄屏下封面墙每张卡片的最小宽度`:`宽屏下封面墙每张卡片的最小宽度`})}
                    </div>
                    <div class="st-set-range-wrap">
                        <input type="range" class="st-other-width-range" min="${a}" max="${o}" step="4" value="${s}">
                        <span class="st-set-range-val st-other-width-val">${s}px</span>
                    </div>
                </div>
            </div>`,onMount:({bodyEl:t})=>{ri(t.querySelector(`.st-other-width-range`),{valEl:t.querySelector(`.st-other-width-val`),unit:`px`,onCommit:t=>{A(i,t),e?.syncSummaries?.()}})}})}function ss(e,t){let n=e===`pc`,i=n?`电脑端阅读栏布局`:`手机端阅读栏布局`,a=document.querySelectorAll(`#top-settings-holder > .drawer`).length,o=Math.max(8,a>0?a+1:10),s=W(re.sheldLeft,re.width),c=W(re.sheldRight-re.sheldLeft,re.width),l=n?`
        <div class="st-rl-sheet">
            <div class="st-set-group-list st-rl-mode-bar">
                <div class="st-set-row">
                    <div class="st-set-row-info">
                        ${I(`布局方式`,{tip:`上下阅读栏收纳在顶部；侧边双栏分列在页面两侧`})}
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
                        ${I(`布局方式`,{tip:`上下阅读栏可滑动或点空白处显隐；侧边双栏通过贴边按钮展开`})}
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
                            ${I(`双击聊天区展开工具栏`,{tip:`收起时双击聊天空白处即可快速展开`})}
                        </div>
                        ${L({cls:`st-set-mob-dbltap`,label:`双击聊天区展开工具栏`})}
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
        </div>`;aa({id:n?`reader-pc`:`reader-mob`,title:i,wide:!0,actionsHtml:`
        <button type="button" class="st-btn st-btn-ghost st-sh-act-btn st-phone-reset-btn">
            <i class="fa-solid fa-rotate-left" aria-hidden="true"></i><span>恢复默认</span>
        </button>`,bodyHtml:l,onMount:({modalEl:e,bodyEl:i})=>{let a=Array.from({length:o},(e,t)=>`<span class="st-phone-set-dot${t===o-1?` is-gear`:``}"></span>`).join(``),s=i.querySelector(`.st-rl-pc-single-wrap`),c=i.querySelector(`.st-pc-editor`),l=i.querySelector(`.st-pc-nav-body`),u=i.querySelector(`.st-pc-set-body`),f=i.querySelector(`.st-pc-nav`),p=i.querySelector(`.st-pc-set`),m=i.querySelector(`.st-pc-sim-status`),h=i.querySelector(`.st-rl-mob-single-wrap`),g=i.querySelector(`.st-rl-mob-dual-wrap`),ee=i.querySelector(`.st-set-mob-dbltap`),_=i.querySelector(`.st-phone-ear-body`),y=i.querySelector(`.st-phone-nav-body`),te=i.querySelector(`.st-phone-set-body`),b=i.querySelector(`.st-phone-ear`),x=i.querySelector(`.st-mob-nav`),S=i.querySelector(`.st-mob-set`),C=i.querySelector(`.st-mob-sim-status`),ne=i.querySelector(`.st-phone-sim-tip`),ie=i.querySelector(`.st-phone-screen`);p&&(p.innerHTML=a),S&&(S.innerHTML=a);let w=()=>{let e=E(),a=n?e.pcReadLayoutMode===`single`:e.mobReadLayoutMode!==`dual`;for(let e of i.querySelectorAll(`[data-rl-mode-dev]`))e.classList.toggle(`is-active`,e.dataset.rlMode===(a?`single`:`dual`));if(n){s&&(s.hidden=!a),c&&(c.hidden=a);let t=r(e,re,{navCount:5,setCount:o}),{width:n,height:i}=t.viewport;f&&(f.dataset.dir=t.nav.dir,f.style.left=W(t.nav.x,n),f.style.top=W(t.nav.y,i),f.style.width=W(t.nav.w,n),f.style.height=W(t.nav.h,i)),p&&(p.dataset.dir=t.set.dir,p.style.left=W(t.set.x,n),p.style.top=W(t.set.y,i),p.style.width=W(t.set.w,n),p.style.height=W(t.set.h,i)),m&&(m.classList.toggle(`is-adjusted`,t.adjusted),m.innerHTML=t.adjusted?`<i class="fa-solid fa-wand-magic-sparkles" aria-hidden="true"></i> ${j(t.conflictNote)}`:`<i class="fa-solid fa-check" aria-hidden="true"></i> 布局正常，无重叠`)}else{h&&(h.hidden=!a),g&&(g.hidden=a);let t=se(e,d,{navCount:6,setCount:o}),{width:n,height:r}=t.viewport,s=N.mobSimMode===`collapsed`;for(let e of i.querySelectorAll(`[data-sim-mode]`))e.classList.toggle(`is-active`,e.dataset.simMode===N.mobSimMode);if(ie?.classList.toggle(`is-sim-collapsed`,s),b&&(b.hidden=!s,b.dataset.edgeSide=t.ear.side,b.style.left=W(t.ear.x,n),b.style.top=W(t.ear.y,r),b.style.width=W(t.ear.w,n),b.style.height=W(t.ear.h,r)),x&&(x.hidden=s,x.dataset.dir=t.nav.dir,x.style.left=W(t.nav.x,n),x.style.top=W(t.nav.y,r),x.style.width=W(t.nav.w,n),x.style.height=W(t.nav.h,r)),S&&(S.hidden=s,S.dataset.dir=t.set.dir,S.style.left=W(t.set.x,n),S.style.top=W(t.set.y,r),S.style.width=W(t.set.w,n),S.style.height=W(t.set.h,r)),C){if(s){C.classList.remove(`is-adjusted`);let e=dn[t.ear.side]||`右侧`;C.innerHTML=`<i class="fa-solid fa-eye-slash" aria-hidden="true"></i> 收起态：贴边按钮位于${e}（${t.ear.offset}%）`}else C.classList.toggle(`is-adjusted`,t.adjusted),C.innerHTML=t.adjusted?`<i class="fa-solid fa-wand-magic-sparkles" aria-hidden="true"></i> ${j(t.conflictNote)}`:`<i class="fa-solid fa-check" aria-hidden="true"></i> 布局正常，无重叠`}ne&&(ne.textContent=s?e.mobReadDoubleTap?`点击贴边按钮或双击屏幕可预览展开`:`点击贴边按钮可预览展开`:`点击空白处或收起按钮可预览收起`)}t?.syncSummaries?.()},T=()=>{let e=i.scrollTop,t=E();n?(s&&(s.innerHTML=uo(`pc`,t)),l&&(l.innerHTML=es(`pc`,`nav`,v(t.pcReadNavDir,t.pcReadNavV,t.pcReadNavH,`right`))),u&&(u.innerHTML=es(`pc`,`set`,v(t.pcReadSetDir,t.pcReadSetV,t.pcReadSetH,`right`)))):(h&&(h.innerHTML=uo(`mob`,t)),ee&&(ee.checked=!!t.mobReadDoubleTap),_&&(_.innerHTML=ts(t),ri(_.querySelector(`.st-mob-tab-offset`),{valEl:_.querySelector(`.st-mob-tab-offset-val`),unit:`%`,onPreview:e=>{A(`mobReadTabOffset`,e);for(let t of _.querySelectorAll(`[data-mob-tab-preset]`))t.classList.toggle(`is-active`,Math.abs(e-Number(t.dataset.mobTabPreset))<=2);N.mobSimMode=`collapsed`,w()},onCommit:e=>{A(`mobReadTabOffset`,e),N.mobSimMode=`collapsed`,w()}})),y&&(y.innerHTML=es(`mob`,`nav`,v(t.mobReadNavDir,t.mobReadNavV,t.mobReadNavH,`right`))),te&&(te.innerHTML=es(`mob`,`set`,v(t.mobReadSetDir,t.mobReadSetV,t.mobReadSetH,`right`)))),w(),i.scrollTop=Math.min(e,Math.max(0,i.scrollHeight-i.clientHeight))};T(),e.querySelector(`.st-phone-reset-btn`)?.addEventListener(`click`,()=>{let e=n?nr:tr;for(let t of e)A(t,ut[t]);T()}),ee?.addEventListener(`change`,()=>{A(`mobReadDoubleTap`,ee.checked),w()}),i.addEventListener(`change`,e=>{let r=e.target instanceof HTMLInputElement?e.target:null;r&&(r.classList.contains(`st-set-rl-autohide`)?(A(n?`pcReadAutoHide`:`mobReadAutoHide`,r.checked),t?.syncSummaries?.()):r.classList.contains(`st-set-rl-scrollup`)&&A(n?`pcReadScrollUpReveal`:`mobReadScrollUpReveal`,r.checked))}),i.addEventListener(`click`,e=>{let t=e.target instanceof Element?e.target:null;if(!t)return;let r=t.closest(`[data-rl-mode-dev]`);if(r){let e=r.dataset.rlMode===`single`?`single`:`dual`;A(n?`pcReadLayoutMode`:`mobReadLayoutMode`,e),w();return}let i=t.closest(`[data-rl-idle-select]`);if(i){let e=E(),t=Number.isFinite(Number(n?e.pcReadIdleHideSec:e.mobReadIdleHideSec))?Math.round(Number(n?e.pcReadIdleHideSec:e.mobReadIdleHideSec)):5;ui(i,er,String(t),e=>{let t=Number(e);A(n?`pcReadIdleHideSec`:`mobReadIdleHideSec`,t);let r=i.querySelector(`.st-set-select-label`),a=er.find(t=>t.value===e);r&&a&&(r.textContent=a.label)});return}let a=t.closest(`[data-rl-blank-tap]`);if(a){A(`readBlankTapMode`,a.dataset.rlBlankTap),F(a,`[data-rl-blank-tap]`);return}let o=t.closest(`[data-sim-mode]`);if(o){N.mobSimMode=o.dataset.simMode===`collapsed`?`collapsed`:`expanded`,w();return}if(t.closest(`.st-phone-ear`)){N.mobSimMode=`expanded`,w();return}if(t.closest(`.st-phone-nav-chip.is-collapse`)){N.mobSimMode=`collapsed`,w();return}let s=t.closest(`[data-mob-tab-side]`);if(s){A(`mobReadTabSide`,s.dataset.mobTabSide),N.mobSimMode=`collapsed`,T();return}let c=t.closest(`[data-mob-tab-preset]`);if(c){A(`mobReadTabOffset`,Number(c.dataset.mobTabPreset)),N.mobSimMode=`collapsed`,T();return}let l=t.closest(`[data-rl-bar]`);if(l){let e=l.dataset.rlBar===`nav`,t=n?`pcRead`:`mobRead`,r=e?`Nav`:`Set`,i=`${t}${r}Dir`,a=`${t}${r}V`,o=`${t}${r}H`,s=e?`left`:`right`;if(l.dataset.rlDir){let e=E(),t=v(l.dataset.rlDir,e[a],e[o],s);A(i,t.dir),A(a,t.v),A(o,t.hAlign)}else l.dataset.rlV?A(a,l.dataset.rlV):l.dataset.rlH&&A(o,l.dataset.rlH);n||(N.mobSimMode=`expanded`),T()}}),ie?.addEventListener(`click`,e=>{e.target.closest(`.st-phone-ear, .st-phone-nav, .st-phone-set`)||N.mobSimMode===`expanded`&&(N.mobSimMode=`collapsed`,w())}),ie?.addEventListener(`dblclick`,e=>{e.target.closest(`.st-phone-ear, .st-phone-nav, .st-phone-set`)||E().mobReadDoubleTap&&N.mobSimMode===`collapsed`&&(N.mobSimMode=`expanded`,w())})}})}function cs(e){let t=E();aa({id:`reader-order`,title:`设置项排序与折叠`,actionsHtml:`
        <button type="button" class="st-btn st-btn-ghost st-sh-act-btn st-rl-order-reset">
            <i class="fa-solid fa-rotate-left" aria-hidden="true"></i><span>恢复默认</span>
        </button>`,bodyHtml:`
        <div class="st-set-group-list">
            <div class="st-set-row">
                <div class="st-set-row-info">
                    ${I(`折叠低频设置项到「更多」`,{tip:`仅在主栏保留常用项，其余收纳进「更多」菜单`})}
                </div>
                ${L({cls:`st-set-rl-fold-enabled`,checked:t.readSetFoldEnabled!==!1,label:`折叠低频设置项到「更多」`})}
            </div>
        </div>
        <div class="st-rl-order-hint">按住左侧拖柄拖动或点击箭头调整顺序</div>
        <div class="st-rl-order-list" role="list" aria-label="阅读页设置项顺序">
            ${ns(t)}
        </div>`,onMount:({modalEl:t,bodyEl:n})=>{let r=n.querySelector(`.st-set-rl-fold-enabled`),i=n.querySelector(`.st-rl-order-list`),a=()=>{let t=E();r&&(r.checked=t.readSetFoldEnabled!==!1),i&&(i.innerHTML=ns(t)),e?.syncSummaries?.()};if(t.querySelector(`.st-rl-order-reset`)?.addEventListener(`click`,()=>{A(`readSetOrder`,[...x]),A(`readSetFolded`,[...te]),A(`readSetFoldEnabled`,ut.readSetFoldEnabled),a()}),r?.addEventListener(`change`,()=>{A(`readSetFoldEnabled`,r.checked),a()}),i?.addEventListener(`click`,e=>{let t=e.target instanceof Element?e.target:null;if(!t)return;let n=t.closest(`[data-order-move]`);if(n){let e=n.dataset.orderId,t=n.dataset.orderMove,r=an(E().readSetOrder),i=r.indexOf(e),o=t===`up`?i-1:i+1;if(i>=0&&o>=0&&o<r.length){let[e]=r.splice(i,1);r.splice(o,0,e),A(`readSetOrder`,r),a()}return}let r=t.closest(`[data-order-fold]`);if(r){let e=r.dataset.orderFold,t=new Set(w(E().readSetFolded));t.has(e)?t.delete(e):t.add(e),A(`readSetFolded`,[...t]),a()}}),i){let e=null,t=()=>{if(!e)return;e.item.classList.remove(`is-dragging`),i.classList.remove(`is-reordering`);let t=[...i.querySelectorAll(`.st-rl-order-item`)].map(e=>e.dataset.orderId).filter(Boolean);e=null,t.length>0&&(A(`readSetOrder`,t),a())};i.addEventListener(`pointerdown`,t=>{let n=t.target instanceof Element?t.target.closest(`.st-rl-order-drag`):null;if(!n)return;let r=n.closest(`.st-rl-order-item`);if(r instanceof HTMLElement){t.preventDefault(),e={item:r,pointerId:t.pointerId},r.classList.add(`is-dragging`),i.classList.add(`is-reordering`);try{n.setPointerCapture?.(t.pointerId)}catch{}}}),i.addEventListener(`pointermove`,t=>{if(!e||t.pointerId!==e.pointerId)return;let n=[...i.querySelectorAll(`.st-rl-order-item:not(.is-dragging)`)],r=!1;for(let a of n){let n=a.getBoundingClientRect();if(t.clientY<n.top+n.height/2){i.insertBefore(e.item,a),r=!0;break}}r||i.appendChild(e.item)}),i.addEventListener(`pointerup`,n=>{e&&n.pointerId===e.pointerId&&t()}),i.addEventListener(`pointercancel`,n=>{e&&n.pointerId===e.pointerId&&t()})}}})}function ls(e){let t=E(),n=t.mobHubLayout===`list`?`list`:`grid`;aa({id:`mob-nav`,title:`手机端导航偏好`,bodyHtml:`
            <div class="st-set-group-list">
                <div class="st-set-row">
                    <div class="st-set-row-info">
                        ${I(`进入收藏页默认展开目录`,{tip:`手机端进入「收藏」时自动展开左侧目录`})}
                    </div>
                    ${L({cls:`st-set-mob-fav-auto-sub`,checked:t.mobWsFavAutoOpenSub!==!1,label:`进入收藏页默认展开目录`})}
                </div>
                <div class="st-set-row">
                    <div class="st-set-row-info">
                        ${I(`进入设置页默认展开目录`,{tip:`手机端进入设置页时自动展开左侧目录`})}
                    </div>
                    ${L({cls:`st-set-mob-ws-auto-sub`,checked:!!t.mobWsSettingsAutoOpenSub,label:`进入设置页默认展开目录`})}
                </div>
                <div class="st-set-row">
                    <div class="st-set-row-info">
                        ${I(`底栏「酒馆」菜单样式`,{tip:`选择底栏「酒馆」按钮展开后的排布方式`})}
                    </div>
                    <div class="st-seg">
                        <button type="button" data-mob-hub="grid"${n===`grid`?` class="is-active"`:``}>网格图标</button>
                        <button type="button" data-mob-hub="list"${n===`list`?` class="is-active"`:``}>纵向列表</button>
                    </div>
                </div>
            </div>`,onMount:({bodyEl:t})=>{t.querySelector(`.st-set-mob-fav-auto-sub`)?.addEventListener(`change`,t=>{A(`mobWsFavAutoOpenSub`,t.target.checked),e?.syncSummaries?.()}),t.querySelector(`.st-set-mob-ws-auto-sub`)?.addEventListener(`change`,t=>{A(`mobWsSettingsAutoOpenSub`,t.target.checked),e?.syncSummaries?.()});for(let n of t.querySelectorAll(`[data-mob-hub]`))n.addEventListener(`click`,()=>{A(`mobHubLayout`,n.dataset.mobHub),F(n,`[data-mob-hub]`),e?.syncSummaries?.()})}})}function us(e){if(!e||!P)return!1;switch(e){case`theme-gallery`:return is(P),!0;case`theme-opts`:return as(P),!0;case`other-width`:return os(P),!0;case`reader-pc`:return ss(`pc`,P),!0;case`reader-mob`:return ss(`mob`,P),!0;case`reader-order`:return cs(P),!0;case`mob-nav`:return ls(P),!0;default:return!1}}function ds(){let e=E(),t=dt(e.skin),n=[];for(let e of ar(t?.controls))e?.label&&n.push({cardTitle:`外观与主题`,subOutlineTitle:`主题与外观`,title:e.label,desc:e.desc||`${t.label||`主题`}自定义`,sheetId:`theme-opts`});let r=window.innerWidth<=768;return n.push({cardTitle:`书架与世界书`,subOutlineTitle:`角色卡书架`,title:r?`电脑端卡片宽度`:`手机端卡片宽度`,desc:r?`宽屏下封面墙每张卡片的最小宽度`:`手机与窄屏下封面墙每张卡片的最小宽度`,sheetId:`other-width`}),n.push({cardTitle:`阅读与交互`,subOutlineTitle:``,title:`下滑阅读时自动隐藏`,desc:`向下滑动正文时自动收起阅读栏`,sheetId:r?`reader-mob`:`reader-pc`},{cardTitle:`阅读与交互`,subOutlineTitle:``,title:`向上滚动时自动展开`,desc:`向上滑动正文时重新显示阅读栏`,sheetId:r?`reader-mob`:`reader-pc`},{cardTitle:`阅读与交互`,subOutlineTitle:``,title:`无操作自动隐藏`,desc:`一段时间无操作后自动收起阅读栏`,sheetId:r?`reader-mob`:`reader-pc`},{cardTitle:`阅读与交互`,subOutlineTitle:``,title:`点击聊天空白处显隐`,desc:`点击聊天空白处显示或隐藏阅读栏`,sheetId:r?`reader-mob`:`reader-pc`},{cardTitle:`阅读与交互`,subOutlineTitle:``,title:`双击聊天区展开工具栏`,desc:`收起时双击聊天空白处即可快速展开`,sheetId:`reader-mob`},{cardTitle:`阅读与交互`,subOutlineTitle:``,title:`贴边按钮位置`,desc:`调整手机端侧边双栏收起后的贴边按钮`,sheetId:`reader-mob`},{cardTitle:`阅读与交互`,subOutlineTitle:``,title:`折叠低频设置项到「更多」`,desc:`仅在主栏保留常用项，其余收纳进「更多」菜单`,sheetId:`reader-order`},{cardTitle:`实验性功能`,subOutlineTitle:``,title:`聊天区模糊强度`,desc:`模糊强度调整`,sheetId:``},{cardTitle:`通用与维护`,subOutlineTitle:`导航与工作台`,title:`手机端打开收藏页默认展开目录`,desc:`手机端进入「收藏」时自动展开左侧目录`,sheetId:`mob-nav`},{cardTitle:`通用与维护`,subOutlineTitle:`导航与工作台`,title:`手机端打开设置页默认展开目录`,desc:`手机端进入设置页时自动展开左侧目录`,sheetId:`mob-nav`},{cardTitle:`通用与维护`,subOutlineTitle:`导航与工作台`,title:`手机端「酒馆」菜单样式`,desc:`选择底栏「酒馆」按钮展开后的排布方式`,sheetId:`mob-nav`}),n}function ec(e,{onSkinChange:t,onRerender:n,onClearLocalCache:r,onOpenModule:i}={}){if(!e)return;let a=!!e.isConnected;a&&B();let s=E(),l=window.innerWidth<=768,u=dt(s.skin),d=T(u,s.skinOptions?.[u.id]),f=rs(u),p=!!u?.capabilities?.reader,m=s.skinScope===`shell`?`shell`:`all`,h=s.fxLevel===`static`||s.fxLevel===`off`?s.fxLevel:`dynamic`,g=s.shelfMobToolbarMode===`button`||s.shelfMobToolbarMode===`fixed`?s.shelfMobToolbarMode:`scroll`,ee=u?.description||`跟随酒馆当前主题与自定义样式`,_=u?.label||`当前主题`,v=u?.optionsTitle||`${_}自定义`,te=nt(s.fastBlurStrength),x=l?`手机端卡片宽度`:`电脑端卡片宽度`,C=l?86:124,ne=l?186:260,re=l?s.cardWidthMobile:s.cardWidthDesktop,ie=l?`电脑端卡片宽度`:`手机端卡片宽度`,w=l?s.cardWidthDesktop:s.cardWidthMobile,oe=document.createElement(`div`);oe.innerHTML=`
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
                            ${function(e,t){let n=to(e,t),r=n.style||`flat`;return`
        <span class="st-skin-preview st-skin-mini-pv is-${j(r)}" style="--pv-bg:${j(n.bg||`#232630`)};--pv-card:${j(n.card||`#ffffff`)};--pv-accent:${j(n.accent||`#4e94ff`)}" aria-hidden="true">
            <span class="st-skin-pv-bar"></span>
            <span class="st-skin-pv-body">
                <span class="st-skin-pv-tile"></span>
                <span class="st-skin-pv-tile"></span>
            </span>
        </span>`}(u,d)}
                            <div class="st-set-row-info">
                                ${I(`界面主题`,{tip:ee})}
                            </div>
                        </div>
                        <div class="st-set-nav-right">
                            <span class="st-set-nav-val" data-sheet-summary="theme-gallery">${j(_)}</span>
                            <i class="fa-solid fa-chevron-right st-set-nav-chev" aria-hidden="true"></i>
                        </div>
                    </div>
                    ${p?`<div class="st-set-row">
                        <div class="st-set-row-info">
                            ${I(`${_}生效范围`,{tip:`选择仅美化书架，或同时应用到聊天阅读页`})}
                        </div>
                        <div class="st-seg">
                            <button type="button" data-skin-scope="shell"${m===`shell`?` class="is-active"`:``}>仅书架</button>
                            <button type="button" data-skin-scope="all"${m===`all`?` class="is-active"`:``}>全部界面</button>
                        </div>
                    </div>`:``}
                    ${f?ei({sheetId:`theme-opts`,title:v,summary:ro(u,d)}):``}
                    ${u.id===`theme`?`<div class="st-set-row">
                        <div class="st-set-row-info">
                            ${I(`同步酒馆边栏外观`,{tip:`关闭后保持统一的深色边栏`})}
                        </div>
                        ${L({cls:`st-set-sync-theme-chrome`,checked:s.syncThemeChrome!==!1,label:`同步酒馆边栏外观`})}
                    </div>`:``}
                </div>

                <div class="st-set-subhead">氛围动效</div>
                <div class="st-set-group-list">
                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${I(`书架氛围特效`,{tip:`控制书架背景的雨滴、飘雪等动态效果`})}
                        </div>
                        <div class="st-seg">
                            <button type="button" data-fx-level="dynamic"${h===`dynamic`?` class="is-active"`:``}>动态</button>
                            <button type="button" data-fx-level="static"${h===`static`?` class="is-active"`:``}>静态</button>
                            <button type="button" data-fx-level="off"${h===`off`?` class="is-active"`:``}>关闭</button>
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
                            ${I(`默认视图`)}
                        </div>
                        <div class="st-seg">
                            <button type="button" data-view="cover"${s.view===`cover`?` class="is-active"`:``}>封面墙</button>
                            <button type="button" data-view="grid"${s.view===`grid`?` class="is-active"`:``}>详情网格</button>
                            <button type="button" data-view="list"${s.view===`list`?` class="is-active"`:``}>列表</button>
                        </div>
                    </div>

                    <div class="st-set-row st-set-range-row">
                        <div class="st-set-row-info">
                            ${I(x)}
                        </div>
                        <div class="st-set-range-wrap">
                            <input type="range" class="st-set-width-cur" min="${C}" max="${ne}" step="4" value="${re}">
                            <span class="st-set-range-val st-val-cur">${re}px</span>
                        </div>
                    </div>

                    ${ei({sheetId:`other-width`,title:ie,summary:`${w}px`})}

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${I(`点击角色卡`,{tip:`选择点击卡片时直接进入对话，或先查看详情与存档`})}
                        </div>
                        <div class="st-seg">
                            <button type="button" data-click="open"${s.clickAction===`open`?` class="is-active"`:``}>直接对话</button>
                            <button type="button" data-click="detail"${s.clickAction===`detail`?` class="is-active"`:``}>查看详情</button>
                        </div>
                    </div>

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${I(`手机端工具栏`,{tip:`下滑找卡时自动收起顶栏，留出更大视野`})}
                        </div>
                        <div class="st-seg">
                            <button type="button" data-mob-toolbar="scroll"${g===`scroll`?` class="is-active"`:``}>下滑隐藏</button>
                            <button type="button" data-mob-toolbar="button"${g===`button`?` class="is-active"`:``}>按键收起</button>
                            <button type="button" data-mob-toolbar="fixed"${g===`fixed`?` class="is-active"`:``}>始终显示</button>
                        </div>
                    </div>

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${I(`显示角色标签`)}
                        </div>
                        ${L({cls:`st-set-badge`,checked:!!s.showBadge,label:`显示角色标签`})}
                    </div>

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${I(`显示最近阅读时间`)}
                        </div>
                        ${L({cls:`st-set-time`,checked:!!s.showTime,label:`显示最近阅读时间`})}
                    </div>
                </div>

                <div class="st-set-subhead">世界书</div>
                <div class="st-set-group-list">
                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${I(`书库默认视图`)}
                        </div>
                        <div class="st-seg">
                            <button type="button" data-wiview="grid"${s.wiBookView===`list`?``:` class="is-active"`}>卡片网格</button>
                            <button type="button" data-wiview="list"${s.wiBookView===`list`?` class="is-active"`:``}>紧凑列表</button>
                        </div>
                    </div>

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${I(`默认隐藏角色绑定世界书`,{tip:`打开书库时优先显示未绑定角色的独立世界书`})}
                        </div>
                        ${L({cls:`st-set-wi-hide-bound`,checked:!!s.wiHideBound,label:`默认隐藏角色绑定世界书`})}
                    </div>

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${I(`按注入位置分组显示条目`,{tip:`按条目在提示词中的注入位置分类显示`})}
                        </div>
                        ${L({cls:`st-set-wi-group-pos`,checked:!!s.wiGroupByPos,label:`按注入位置分组显示条目`})}
                    </div>

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${I(`默认展开长条目正文`)}
                        </div>
                        ${L({cls:`st-set-wi-expand-default`,checked:!!s.wiExpandContentByDefault,label:`默认展开长条目正文`})}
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
                            ${I(`阅读划词工具栏`,{tip:`选中正文时弹出菜单，方便高亮、记笔记或引用`})}
                        </div>
                        ${L({cls:`st-set-rl-sel-toolbar`,checked:s.readSelectionToolbar!==!1,label:`阅读划词工具栏`})}
                    </div>
                    ${ei({sheetId:`reader-pc`,title:`电脑端阅读栏布局`,summary:io(`pc`,s),badge:l?``:`当前`})}
                    ${ei({sheetId:`reader-mob`,title:`手机端阅读栏布局`,summary:io(`mob`,s),badge:l?`当前`:``})}
                    ${ei({sheetId:`reader-order`,title:`设置项排序与折叠`,summary:ao(s)})}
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
                            ${I(`自动整理扩展悬浮按钮`,{tip:`将其他扩展的悬浮按钮整齐停靠在阅读页边缘`})}
                        </div>
                        ${L({cls:`st-set-manage-floats`,checked:!!s.manageFloatingWidgets,label:`自动整理扩展悬浮按钮`})}
                    </div>

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${I(`极速批量导入`,{tip:`大幅加快大批量导入角色卡的速度`})}
                        </div>
                        ${L({cls:`st-set-exp-batch-importer`,checked:!!s.experimentalBatchImporter,label:`极速批量导入`})}
                    </div>

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${I(`更好的模糊`,{tip:`替换酒馆原生模糊效果，性能更好`})}
                        </div>
                        <div class="st-set-inline-acts">
                            <button type="button" class="st-set-pill-btn st-set-fast-blur-btn"${s.experimentalFastBlur?``:` hidden`} title="模糊强度调整">
                                <i class="fa-solid fa-sliders" aria-hidden="true"></i>
                                <span class="st-val-fast-blur">${te}px</span>
                            </button>
                            ${L({cls:`st-set-exp-fast-blur`,checked:!!s.experimentalFastBlur,label:`更好的模糊`})}
                        </div>
                    </div>
                </div>
            </section>

            <section class="st-set-card st-set-upd-card"></section>
        </div>`;let D=oe.querySelector(`.st-set-upd-card`),se=()=>{if(!e.isConnected)return;let t=E(),n=dt(t.skin),r=T(n,t.skinOptions?.[n.id]),i=(t,n)=>{let r=e.querySelector(`[data-sheet-summary="${t}"]`);r&&(r.textContent=n)};i(`theme-gallery`,n.label||`当前主题`),i(`theme-opts`,ro(n,r)),i(`other-width`,`${l?t.cardWidthDesktop:t.cardWidthMobile}px`),i(`reader-pc`,io(`pc`,t)),i(`reader-mob`,io(`mob`,t)),i(`reader-order`,ao(t)),i(`mob-nav`,oo(t))},ce=(t,n)=>{if(!t)return;let r=to(t,n),i=[e.isConnected?e.querySelector(`.st-skin-mini-pv`):null,H?.querySelector(`.st-skin-card[data-skin='${t.id}'] .st-skin-preview`)||null];for(let e of i)e instanceof HTMLElement&&(e.style.setProperty(`--pv-bg`,r.bg||`#232630`),e.style.setProperty(`--pv-card`,r.card||`#ffffff`),e.style.setProperty(`--pv-accent`,r.accent||`#4e94ff`))},le=(a=null,o=``)=>{ir(e,a,o,()=>{ec(e,{onSkinChange:t,onRerender:n,onClearLocalCache:r,onOpenModule:i}),n?.({preserveScroll:!0})})},ue=({prevNativeTheme:e=``,anchorEl:n=null,anchorSelector:r=``}={})=>{ct({syncNative:!0,prevNativeTheme:e,onThemeReady:()=>t?.()}),t?.(),le(n,r)},de=(t,{initial:n=!1}={})=>{if(!D||!n&&!D.isConnected)return;let i=()=>{let e=E(),n=e.wsLayoutMode===`paged`?`paged`:`scroll`,i=t||c(),a=`v${String(i.localVersion||`0.5.1`).replace(/^v/i,``)}`,o=i.status===`checking`?`检查中`:i.hasUpdate?`新版本 ${i.remoteVersion===`新提交`?``:`v${String(i.remoteVersion).replace(/^v/i,``)}`}`.trim():i.status===`latest`?`已是最新`:i.status===`error`?`检查失败`:``,s=cr(),l=sr(s.bytes);D.innerHTML=`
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
                            ${I(`设置页浏览方式`,{tip:`选择整页滚动浏览，或每次仅显示一个分组`})}
                        </div>
                        <div class="st-seg">
                            <button type="button" data-ws-layout="scroll"${n===`scroll`?` class="is-active"`:``}>平铺滚动</button>
                            <button type="button" data-ws-layout="paged"${n===`paged`?` class="is-active"`:``}>分页浏览</button>
                        </div>
                    </div>

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${I(`显示设置收藏栏`,{tip:`在导航栏显示「收藏」入口，快速打开常用设置`})}
                        </div>
                        ${L({cls:`st-set-ws-favorites`,checked:e.showWorkspaceFavorites!==!1,label:`显示设置收藏栏`})}
                    </div>

                    ${ei({sheetId:`mob-nav`,title:`手机端导航偏好`,summary:oo(e)})}
                </div>

                <div class="st-set-subhead">版本与维护</div>
                <div class="st-set-group-list">
                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${I(`使用向导`,{tip:`重新打开新手引导，快速配置外观与习惯`})}
                        </div>
                        <button type="button" class="st-btn st-btn-ghost st-set-rerun-guide">
                            <i class="fa-solid fa-wand-magic-sparkles" aria-hidden="true"></i> 打开引导
                        </button>
                    </div>

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">
                                BetterTavern UI · ${j(a)}
                                ${o?`<span class="st-set-badge-now${i.hasUpdate?` is-accent`:``}">${j(o)}</span>`:``}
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
                                <span class="st-set-storage-pill">${j(l)}</span>
                                ${ur(`保存游玩时长、字数统计、分组折叠记忆等本机数据`)}
                            </span>
                        </div>
                        <button type="button" class="st-btn st-btn-ghost st-set-clear-cache"${s.count===0?` disabled`:``}>清除缓存</button>
                    </div>

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${I(`恢复默认设置`,{tip:`将本插件的所有界面设置重置为默认值`})}
                        </div>
                        <button type="button" class="st-btn st-btn-ghost st-set-reset">恢复默认</button>
                    </div>
                </div>`;for(let e of D.querySelectorAll(`[data-ws-layout]`))e.addEventListener(`click`,()=>{A(`wsLayoutMode`,e.dataset.wsLayout),F(e,`[data-ws-layout]`)});D.querySelector(`.st-set-ws-favorites`)?.addEventListener(`change`,e=>{A(`showWorkspaceFavorites`,e.target.checked)}),D.querySelector(`.st-set-rerun-guide`)?.addEventListener(`click`,()=>{y({step:0,onDone:()=>le()})}),D.querySelector(`.st-set-check-upd`)?.addEventListener(`click`,()=>{ae({force:!0}).then(e=>{e?.throttled&&globalThis.toastr?.info?.(`刚刚已检查过更新，请稍后再试`)})}),D.querySelector(`.st-set-do-upd`)?.addEventListener(`click`,()=>{S()}),D.querySelector(`.st-set-clear-cache`)?.addEventListener(`click`,()=>{let e=cr();e.count===0?de(c()):ua({title:`清除浏览器本地缓存`,lead:`确定要清除本插件在当前浏览器中保存的本地缓存吗？当前占用约 ${sr(e.bytes)}，清除后将清空以下内容：`,items:[`游玩时长与字数统计（游玩时长会清零，字数将在下次查看存档时重新计算）`,`分组折叠状态、引导提示记录与更新检查记录`,`本机界面加载缓存`],safeNote:`不会删除角色卡、聊天记录、世界书、世界书分组及已同步的界面设置。`,confirmLabel:`确认清除`,onConfirm:()=>{lr({onAfterClear:r}),de(c()),globalThis.toastr?.success?.(`已清除浏览器本地缓存`)}})}),D.querySelector(`.st-set-reset`)?.addEventListener(`click`,()=>{ua({title:`恢复默认设置`,lead:`确定要将本插件的所有界面设置恢复为默认值吗？此操作无法撤销，将重置以下内容：`,items:[`外观主题、自定义配色与生效范围（若启用了内置阅读页主题，将还原回原酒馆主题）`,`书架视图、卡片宽度、点击行为与世界书默认选项`,`阅读页工具栏布局及实验性功能开关`],safeNote:`不会删除角色卡、聊天记录、世界书、世界书分组及游玩统计。`,confirmLabel:`确认恢复默认`,onConfirm:()=>{let e=E().prevNativeTheme;rt(),ue({prevNativeTheme:e}),globalThis.toastr?.success?.(`已恢复默认设置`)}})})};n?i():ir(e,null,``,i)};de(c(),{initial:!0}),e.replaceChildren(...oe.childNodes),a&&(P={host:e,onSkinChange:t,onOpenModule:i,commitSkin:ue,syncSummaries:se,syncSkinPreview:ce});let O=e.querySelector(`.st-set-page`);a&&ea(O),O?.addEventListener(`click`,e=>{let t=e.target instanceof Element?e.target:null;if(!t||t.closest(`.st-set-info-btn`))return;let n=t.closest(`[data-set-sheet]`);n&&us(n.dataset.setSheet)}),O?.addEventListener(`keydown`,e=>{if(e.key!==`Enter`&&e.key!==` `)return;let t=e.target instanceof Element?e.target.closest(`[data-set-sheet]`):null;t&&!e.target.closest(`.st-set-info-btn`)&&(e.preventDefault(),us(t.dataset.setSheet))}),typeof e._btuUnsubUpdater==`function`&&(e._btuUnsubUpdater(),e._btuUnsubUpdater=null),a&&(e._btuUnsubUpdater=o(t=>{!e.isConnected||!D?.isConnected?(e._btuUnsubUpdater?.(),e._btuUnsubUpdater=null):de(t)}));for(let t of e.querySelectorAll(`[data-skin-scope]`))t.addEventListener(`click`,()=>{let e=t.dataset.skinScope;A(`skinScope`,e),ue({anchorEl:t,anchorSelector:`[data-skin-scope="${e}"]`})});for(let n of e.querySelectorAll(`[data-fx-level]`))n.addEventListener(`click`,()=>{A(`fxLevel`,n.dataset.fxLevel),M(u.id),t?.(),F(n,`[data-fx-level]`)});e.querySelector(`.st-set-sync-theme-chrome`)?.addEventListener(`change`,e=>{A(`syncThemeChrome`,e.target.checked)});for(let t of e.querySelectorAll(`[data-view]`))t.addEventListener(`click`,()=>{A(`view`,t.dataset.view),F(t,`[data-view]`)});for(let t of e.querySelectorAll(`[data-click]`))t.addEventListener(`click`,()=>{A(`clickAction`,t.dataset.click),F(t,`[data-click]`)});for(let t of e.querySelectorAll(`[data-mob-toolbar]`))t.addEventListener(`click`,()=>{A(`shelfMobToolbarMode`,t.dataset.mobToolbar),F(t,`[data-mob-toolbar]`)});for(let t of e.querySelectorAll(`[data-wiview]`))t.addEventListener(`click`,()=>{A(`wiBookView`,t.dataset.wiview),F(t,`[data-wiview]`)});ri(e.querySelector(`.st-set-width-cur`),{valEl:e.querySelector(`.st-val-cur`),unit:`px`,onCommit:e=>A(l?`cardWidthMobile`:`cardWidthDesktop`,e)}),e.querySelector(`.st-set-badge`)?.addEventListener(`change`,e=>A(`showBadge`,e.target.checked)),e.querySelector(`.st-set-time`)?.addEventListener(`change`,e=>A(`showTime`,e.target.checked)),e.querySelector(`.st-set-wi-hide-bound`)?.addEventListener(`change`,e=>A(`wiHideBound`,e.target.checked)),e.querySelector(`.st-set-wi-group-pos`)?.addEventListener(`change`,e=>A(`wiGroupByPos`,e.target.checked)),e.querySelector(`.st-set-wi-expand-default`)?.addEventListener(`change`,e=>A(`wiExpandContentByDefault`,e.target.checked)),e.querySelector(`.st-set-rl-sel-toolbar`)?.addEventListener(`change`,e=>{A(`readSelectionToolbar`,e.target.checked)}),e.querySelector(`.st-set-manage-floats`)?.addEventListener(`change`,e=>A(`manageFloatingWidgets`,e.target.checked)),e.querySelector(`.st-set-exp-batch-importer`)?.addEventListener(`change`,e=>A(`experimentalBatchImporter`,e.target.checked));let et=e.querySelector(`.st-set-exp-fast-blur`),tt=e.querySelector(`.st-set-fast-blur-btn`),k=e.querySelector(`.st-val-fast-blur`);et?.addEventListener(`change`,e=>{let t=e.target.checked;A(`experimentalFastBlur`,t),tt&&(tt.hidden=!t),!t&&z?.kind===`slider`&&B()}),tt?.addEventListener(`click`,()=>{if(z?.kind===`slider`&&z.anchorEl===tt){B();return}let e=nt(E().fastBlurStrength);di(tt,{title:`模糊强度调整`,min:2,max:28,step:1,value:e,unit:`px`,onPreview:e=>{let t=nt(e);k&&(k.textContent=`${t}px`),b({enabled:!0,radius:t})},onCommit:e=>{let t=nt(e);k&&(k.textContent=`${t}px`),A(`fastBlurStrength`,t)}})})}var tc=`st-workspace`,nc=`better-tavern-ui:ws-drawer-collapsed:v1`,rc={"st-ws-favorites":{title:`收藏`,icon:`fa-solid fa-star`,mode:`favorites`},worldinfo:{title:`世界书`,icon:`fa-solid fa-book-atlas`,mode:`custom-wi`},"ai-config-button":{title:`AI 响应配置`,icon:`fa-solid fa-sliders`,mode:`ai-config`},"sys-settings-button":{title:`API 连接`,icon:`fa-solid fa-plug`,mode:`generic`},"advanced-formatting-button":{title:`AI 回复格式化`,icon:`fa-solid fa-font`,mode:`formatting`},"user-settings-button":{title:`用户设置`,icon:`fa-solid fa-user-cog`,mode:`user-settings`},"backgrounds-button":{title:`背景图片`,icon:`fa-solid fa-panorama`,mode:`generic`},"extensions-settings-button":{title:`扩展程序`,icon:`fa-solid fa-cubes`,mode:`extensions`},"persona-management-button":{title:`用户设定`,icon:`fa-solid fa-face-smile`,mode:`generic`},rightNavHolder:{title:`角色管理`,icon:`fa-solid fa-address-card`,mode:`generic`},"st-ui-settings":{title:`界面设置`,icon:`fa-solid fa-gear`,mode:`custom-settings`}},ic={worldinfo:`世界书 Lorebook 词条 全局激活 扫描 递归 绑定`,"WI-SP-button":`世界书 全局设置 扫描深度 预算 token 递归`,"ai-config-button":`AI 响应配置 预设 温度 Temperature 采样 提示词 Prompt Manager Logit Bias 流式`,"sys-settings-button":`API 连接 OpenAI Claude Gemini DeepSeek NovelAI Text Completion 密钥 模型 Endpoint`,"advanced-formatting-button":`AI 回复格式化 上下文 Context Instruct 指令 系统提示词 推理 Tokenizer 停止词`,"user-settings-button":`用户设置 UI 主题 美化 自定义 CSS 快捷键 表情包 字体`,"backgrounds-button":`背景图片 壁纸 上传 背景适配`,"extensions-settings-button":`扩展程序 插件 图像描述 Caption 总结 Summarize Agent Regex 正则 Quick Reply 快速回复 TTS`,"persona-management-button":`用户设定 Persona 人设 头像 简介 绑定`,rightNavHolder:`角色管理 角色卡 编辑 描述 开场白 群聊`,"st-ui-settings":`界面设置 皮肤 主题 极简 玻璃 液态玻璃 纸质 文库纸 暮色纸 书架 卡片 宽度 手机端工具栏 下滑隐藏 按键收起 始终显示 平铺 分页 收藏 目录 大纲 边栏 自动展开 手机 阅读页 顶栏 单栏 双栏 整合 折叠 排序 贴边按钮 耳标 布局 横向 纵向 双击 单击 防误触 实验性 悬浮按钮 批量导入 更好的模糊 模糊 缓存 清除 清理 存储 恢复默认 重置`},ac=[`st-ws-hosted`,`st-ws-mode-ext`,`st-ws-mode-user-settings`,`st-ws-mode-formatting`,`st-ws-mode-ai-config`,`st-ws-mode-flat`,`st-ws-mode-tt-assistant`,`st-ws-sec-block`,`st-ws-stack-cols`,`st-ws-anchor-flash`,`st-ws-paged-hidden`,`st-ws-ext-flat-cols`,`st-ws-order-parent`,`st-ws-order-item`,`st-ws-block-hidden`,`st-ws-sec-collapsed`],oc=null,sc=null,cc=null,lc=new Map;function uc(){if(cc)return cc;try{let e=localStorage.getItem(nc),t=e?JSON.parse(e):null;cc=t&&typeof t==`object`&&!Array.isArray(t)?t:{}}catch{cc={}}return cc}function dc(){if(cc)try{localStorage.setItem(nc,JSON.stringify(cc))}catch{}}function el(){cc={};try{localStorage.removeItem(nc)}catch{}}function tl(e,t,n=0){let r=t.id||``,i=t.parentElement&&t.parentElement.id&&t.parentElement.id!==`extensions_settings`&&t.parentElement.id!==`extensions_settings2`?t.parentElement.id:``,a=nd(t,`drawer-${n}`);return`${e||`ws`}::${r||i||a}`}function nl(e){if(!k(e))return null;let t=e.querySelector(`:scope > .inline-drawer-content`),n=[...e.querySelectorAll(`.inline-drawer-toggle`)].find(t=>t.closest(`.inline-drawer`)===e);return{content:t,toggle:n,icon:n?.matches(`.inline-drawer-icon`)?n:n?.querySelector(`.inline-drawer-icon`)}}function rl(e){if(!k(e))return!1;let t=nl(e);if(!t)return!1;if(k(t.icon)&&typeof oc?.isInlineDrawerOpen==`function`)try{return!!oc.isInlineDrawerOpen(e)}catch{}return t.icon?.classList.contains(`up`)?!0:t.icon?.classList.contains(`down`)?!1:k(t.content)?getComputedStyle(t.content).display!==`none`:!1}function il(e,t){if(!k(e))return;let n=!!t,r=nl(e);if(r){if(k(r.icon)&&typeof oc?.setInlineDrawerOpen==`function`)try{!!oc.isInlineDrawerOpen?.(e)!==n&&oc.setInlineDrawerOpen(e,n);return}catch{}k(r.icon)&&(r.icon.classList.toggle(`up`,n),r.icon.classList.toggle(`down`,!n),r.icon.classList.contains(`fa-circle-chevron-down`)||r.icon.classList.contains(`fa-circle-chevron-up`))&&(r.icon.classList.toggle(`fa-circle-chevron-up`,n),r.icon.classList.toggle(`fa-circle-chevron-down`,!n)),k(r.content)&&(r.content.style.display=n?`block`:`none`)}}function al(){try{let e=window.TauriTavernAndroidSystemUiBridge;if(typeof e?.isImmersiveFullscreenEnabled==`function`)return!!e.isImmersiveFullscreenEnabled()}catch{}return!1}function ol(){document.body.classList.toggle(`st-mob-fullscreen`,al()),G.els?.mobMoreMenu&&!G.els.mobMoreMenu.hidden&&G.els.mobMoreBtn&&nn(G.els.mobMoreMenu,G.els.mobMoreBtn,{align:`end`,preferSide:`bottom`,gap:6,margin:8,safeBottom:66,maxHeight:360})}function sl(e,t){let n=globalThis.__TAURITAVERN_PANEL_RUNTIME__,r=e?.dataset?.ttRuntimeSlotId;if(n&&r&&e?.isConnected)try{n.setVisible?.(r,!!t),t&&n.reconcile?.()}catch{}}function cl(e,t){if(e){if(typeof oc?.setTopLevelDrawerOpen==`function`)try{oc.setTopLevelDrawerOpen(e,!!t);return}catch{}e.classList.toggle(`openDrawer`,!!t),e.classList.toggle(`closedDrawer`,!t),t&&e.style.display===`none`&&e.style.removeProperty(`display`)}}var G={mounted:!1,root:null,els:null,activeModule:null,hosted:null,subItems:[],activeSubId:null,activeFavKey:null,subQuery:``,organizing:!1,hiddenSecOpen:!1,favPickerOpen:!1,favPickerTab:`quick`,favPickerQuery:``,suppressSubClickUntil:0,ctxMenuEl:null,scrollSpyRaf:0,scrollSpyLockUntil:0,refreshAnchorsTimer:0,hostedObserver:null,onStateChange:null,onMountWorldInfo:null,onUnmountWorldInfo:null,onSkinChange:null,getQuickTools:null,triggerQuickTool:null,outsidePointerHandler:null,escHandler:null,unsubPrefs:null,unsubFavs:null,unbindSwipe:null},ll={"st-quick-tt":{title:`TT 工具`,icon:`fa-solid fa-bolt`,mode:`quick-tool`},"st-quick-community":{title:`插件菜单`,icon:`fa-solid fa-wand-magic-sparkles`,mode:`quick-tool`},"st-quick-topbar":{title:`顶栏插件`,icon:`fa-solid fa-puzzle-piece`,mode:`quick-tool`}};function K(e){if(rc[e])return rc[e];if(ll[e])return ll[e];let t=document.getElementById(e),n=t?.querySelector(`:scope > .drawer-toggle .drawer-icon`);return{title:n?.getAttribute(`title`)||t?.querySelector(`:scope > .drawer-toggle`)?.getAttribute(`title`)||e,icon:[...n?.classList??[]].filter(e=>e.startsWith(`fa-`)).join(` `)||`fa-solid fa-puzzle-piece`,mode:`generic`}}function ul(){let e=document.getElementById(`top-settings-holder`),t=[];if(E().showWorkspaceFavorites!==!1&&t.push({id:m,...rc[m]}),e)for(let n of e.querySelectorAll(`:scope > .drawer`)){let e=n.id;e&&u.has(e)&&(e===`WI-SP-button`?t.push({id:`worldinfo`,...rc.worldinfo}):t.push({id:e,...K(e)}))}return t.push({id:`st-ui-settings`,...rc[`st-ui-settings`]}),t}function dl(e){if(!e)return;ie(e),e.classList.remove(...ac),delete e.dataset.btuSecTitle;let t=ac.map(e=>`.${e}`).join(`,`);for(let n of e.querySelectorAll(t))n.classList.remove(...ac),n.style.removeProperty(`--btu-ws-order`);for(let t of e.querySelectorAll(`[data-btu-drawer-key]`))delete t.dataset.btuDrawerKey;for(let t of e.querySelectorAll(`[data-btu-sec-title]`))delete t.dataset.btuSecTitle}function eu(){return E().wsLayoutMode===`paged`?`paged`:`scroll`}function tu(){let e=G.els?.stage;if(e){e.classList.remove(`is-paged-mode`);for(let t of e.querySelectorAll(`.st-ws-paged-hidden`))t.classList.remove(`st-ws-paged-hidden`)}}function nu(e,t){let n=t;for(;n&&n!==e&&n.parentElement;){let e=n.parentElement;for(let t of[...e.children])t!==n&&k(t)&&t.classList.add(`st-ws-paged-hidden`);n=e}}function ru(e){let t=G.subItems.findIndex(t=>t.id===e);if(t<0)return G.subItems[0]||null;if(G.subItems[t].kind!==`anchor-sub`)return G.subItems[t];for(let e=t-1;e>=0;e--)if(G.subItems[e].kind!==`anchor-sub`)return G.subItems[e];return G.subItems[t]}function iu(e){if(!k(e))return;let t=e,n=G.hosted?.node||G.els?.stage;for(;t&&(!n||n.contains(t)||t===n)&&(O(t,`DETAILS`)&&!t.open&&(t.open=!0),t.classList?.contains(`inline-drawer`)&&il(t,!0),t!==n);)t=t.parentElement}function au(e=G.activeSubId){let t=G.els?.stage;if(!t||G.activeModule===`st-ws-favorites`||(tu(),!(eu()===`paged`&&G.subItems.length>1)))return;let n=G.subItems.find(t=>t.id===e)||G.subItems[0];if(!n)return;let r=ru(n.id)||n;if(G.activeModule===`st-ui-settings`){t.classList.add(`is-paged-mode`);let e=n.el?.closest?.(`.st-set-card`)||r.el||n.el;for(let n of t.querySelectorAll(`.st-set-card`))n!==e&&n.classList.add(`st-ws-paged-hidden`);return}let i=G.hosted?.node;if(!i||i.classList.contains(`st-ws-mode-tt-assistant`))return;t.classList.add(`is-paged-mode`);let a=G.hosted.mode;if(iu(n.el),a===`user-settings`){let e=i.querySelector(`#user-settings-block-content`),t=[i.querySelector(`#UI-Theme-Block`),i.querySelector(`#UI-Customization`),i.querySelector(`#power-user-options-block`)].filter(Boolean),a=[...i.children].filter(t=>k(t)&&t!==e);if(r.id===`us-top`)e&&e.classList.add(`st-ws-paged-hidden`);else{for(let e of a)e.classList.add(`st-ws-paged-hidden`);let e=t.find(e=>e===n.el||e.contains(n.el)||e===r.el)||t[0];for(let n of t)n!==e&&n.classList.add(`st-ws-paged-hidden`)}return}if(a===`formatting`){let e=[i.querySelector(`#ContextSettings`),i.querySelector(`#InstructSettingsColumn`),i.querySelector(`#SystemPromptColumn`)].filter(Boolean);if(n.kind!==`tt-assistant`){let t=e.find(e=>e===n.el||e.contains(n.el)||e===r.el)||e[0];for(let n of e)n!==t&&n.classList.add(`st-ws-paged-hidden`)}return}if(a===`extensions`){let e=i.querySelector(`#extensions_settings`),t=i.querySelector(`#extensions_settings2`),n=e?.parentElement&&e.parentElement!==i?e.parentElement:null,a=[...i.children].filter(r=>k(r)&&r!==n&&r!==e&&r!==t),o=Y(r.el);if(r.id===`__top__`)n?n.classList.add(`st-ws-paged-hidden`):(e?.classList.add(`st-ws-paged-hidden`),t?.classList.add(`st-ws-paged-hidden`));else if(k(o)&&i.contains(o)){for(let e of a)e.classList.add(`st-ws-paged-hidden`);nu(i,o);let e=o.classList.contains(`inline-drawer`)?o:o.querySelector(`:scope > .inline-drawer`)||o.querySelector(`.inline-drawer`);k(e)&&il(e,!0)}return}let o=Y(r.el),s=e=>k(e)&&(e.matches(`.inline-drawer, details, .st-ws-sec-block, .st-set-card`)||e.id===`completion_prompt_manager`||!e.matches(`h3, h4, .standoutHeader, .title_restorable`));if(r.id===`__top__`||r.kind===`anchor-top`)for(let e of G.subItems)e.kind!==`anchor-sub`&&e.id!==r.id&&e.el&&e.el!==i&&s(e.el)&&(e.el.contains(o||i)||e.el.classList.add(`st-ws-paged-hidden`));else if(k(o)&&i.contains(o)){if(s(o))nu(i,o);else for(let e of i.querySelectorAll(`.inline-drawer, details, .st-ws-sec-block, #completion_prompt_manager`))k(e)&&!e.contains(o)&&e.classList.add(`st-ws-paged-hidden`);o.classList.contains(`inline-drawer`)&&il(o,!0)}}function ou(e){let t=G.els;if(!t?.mobMoreMenu||!t?.mobMoreBtn)return;let n=!!e&&!t.mobMoreWrap?.hidden;t.mobMoreMenu.hidden=!n,t.mobMoreBtn.classList.toggle(`is-open`,n),t.mobMoreBtn.setAttribute(`aria-expanded`,n?`true`:`false`),n?nn(t.mobMoreMenu,t.mobMoreBtn,{align:`end`,preferSide:`bottom`,gap:6,margin:8,safeBottom:66,maxHeight:360}):en(t.mobMoreMenu)}function su(){let e=G.els;if(!e?.mobMoreWrap)return;let t=!!(e.layoutToggle&&!e.layoutToggle.hidden||e.expandToggle&&!e.expandToggle.hidden);e.mobMoreWrap.hidden=!t,t||ou(!1)}function cu(){let e=G.els?.layoutToggle;if(!e)return;let t=G.subItems.length>1&&G.activeModule!==`worldinfo`&&G.activeModule!==`st-ws-favorites`;e.hidden=!t;let n=eu()===`paged`;t&&(e.classList.toggle(`is-active`,n),e.title=n?`切换为平铺滚动`:`切换为分页浏览`,e.innerHTML=n?`<i class="fa-solid fa-bars-staggered"></i><span>平铺</span>`:`<i class="fa-regular fa-clone"></i><span>分页</span>`);let r=G.els?.mobMoreLayout;r&&(r.hidden=!t,t&&(r.classList.toggle(`is-active`,n),r.innerHTML=n?`<i class="fa-solid fa-bars-staggered"></i><span>切换为平铺滚动</span>`:`<i class="fa-regular fa-clone"></i><span>切换为分页浏览</span>`)),G.els?.mobMoreBtn?.classList.toggle(`has-active`,t&&n),su()}function lu(){let e=G.els?.stage;if(!e||G.activeModule===`worldinfo`)return{drawers:[],details:[]};let t=G.hosted?.node||e,n=J(t,!0);return{drawers:[...t.querySelectorAll(`.inline-drawer`)].filter(e=>!k(e)||e.closest(`.st-ws-paged-hidden`)||!J(e,n)?!1:!!nl(e)?.toggle),details:[...t.querySelectorAll(`details`)].filter(e=>!O(e,`DETAILS`)||e.closest(`.st-ws-paged-hidden`)||!J(e,n)?!1:!!e.querySelector(`:scope > summary`))}}function q(){let e=G.els?.expandToggle;if(!e)return;let t=G.els?.mobMoreExpand;if(G.activeModule===`worldinfo`){e.hidden=!0,t&&(t.hidden=!0),su();return}let{drawers:n,details:r}=lu(),i=n.length+r.length;if(e.hidden=i===0,t&&(t.hidden=i===0),i===0){su();return}let a=0;for(let e of n)rl(e)||(a+=1);for(let e of r)e.open||(a+=1);let o=a===0;e.classList.toggle(`is-active`,o),e.title=o?`全部折叠`:`全部展开`,e.innerHTML=o?`<i class="fa-solid fa-angles-up"></i><span>折叠</span>`:`<i class="fa-solid fa-angles-down"></i><span>展开</span>`,t&&(t.classList.toggle(`is-active`,o),t.innerHTML=o?`<i class="fa-solid fa-angles-up"></i><span>全部折叠</span>`:`<i class="fa-solid fa-angles-down"></i><span>全部展开</span>`),su()}function uu(){let{drawers:e,details:t}=lu();if(e.length+t.length===0)return;let n=e.some(e=>!rl(e))||t.some(e=>!e.open),r=uc(),i=!1;for(let t of e){il(t,n);let e=t.dataset.btuDrawerKey;e&&(n?Object.hasOwn(r,e)&&(delete r[e],i=!0):(r[e]=!0,i=!0))}for(let e of t)e.open=n;i&&dc(),q(),G.hosted?.node?ap():uf()}function du(e){if(!k(e))return!0;let t=e.tagName.toUpperCase();if([`TEMPLATE`,`SCRIPT`,`STYLE`,`LINK`,`META`,`BR`,`HR`].includes(t)||e.hidden||/_template$/i.test(e.id||``)||e.style.display===`none`)return!0;let n=getComputedStyle(e);return n.display===`none`||n.visibility===`hidden`||e.children.length===0&&e.textContent.trim().length===0}function J(e,t=!0){if(!k(e)||du(e))return!1;if(!t||e.getClientRects().length>0)return!0;if(getComputedStyle(e).display!==`contents`)return!1;for(let t of e.children)if(k(t)&&J(t,!0))return!0;return!1}function Y(e){if(!k(e))return e;let t=e,n=0;for(;k(t)&&n<5&&getComputedStyle(t).display===`contents`;){let e=[...t.children].find(e=>k(e)&&!du(e)&&e.classList.contains(`inline-drawer`))||[...t.children].find(e=>k(e)&&!du(e)&&(e.getClientRects().length>0||getComputedStyle(e).display===`contents`));if(!e)break;t=e,n+=1}return t}function ed(e){let t=Y(e);return k(t)?t.getBoundingClientRect():{top:0,bottom:0,left:0,right:0}}function X(e,t=36){if(!k(e))return``;let n=e.cloneNode(!0);if(k(n))for(let e of n.querySelectorAll(`.inline-drawer-content, .inline-drawer-icon, button, .menu_button, .right_menu_button, .notes-link, .fa, i, svg, select, input, textarea`))e.remove();let r=String(n.textContent??``).replace(/\s+/g,` `).replace(/[:：]\s*$/,``).trim();return r||(r=String(e.textContent??``).replace(/\s+/g,` `).replace(/[:：]\s*$/,``).trim()),r?r.slice(0,t):``}function td(e,t=36){if(!k(e))return``;let n=[e.querySelector(`b`),e.querySelector(`strong`),e.querySelector(`h3, h4`),e.querySelector(`span:not(.inline-drawer-icon)`),e];for(let e of n){if(!e)continue;let n=X(e,t);if(n)return n}return``}function nd(e,t=`未命名分组`){if(!k(e))return t;let n=e.querySelector(`:scope > .inline-drawer-toggle`);if(n){let e=td(n,36);if(e)return e}let r=[e.querySelector(`:scope > summary`),e.querySelector(`:scope > .st-set-card-head .st-set-card-h`),e.querySelector(`.st-set-card-h`),e.querySelector(`.st-modern-card-title`),e.querySelector(`:scope > .standoutHeader, :scope > .title_restorable`),e.querySelector(`:scope > h3, :scope > h4`)];for(let e of r){if(!e)continue;let t=X(e,36);if(t)return t}let i=e.querySelector(`.inline-drawer-toggle`);if(i&&i!==n){let e=td(i,36);if(e)return e}let a=[e.querySelector(`summary`),e.querySelector(`.standoutHeader, h3, h4`)];for(let e of a){if(!e)continue;let t=X(e,36);if(t)return t}return t}function rd(){if(clearTimeout(G.refreshAnchorsTimer),G.refreshAnchorsTimer=0,G.hostedObserver&&(G.hostedObserver.disconnect(),G.hostedObserver=null),G.scrollSpyRaf&&(cancelAnimationFrame(G.scrollSpyRaf),G.scrollSpyRaf=0),G.activeModule===`worldinfo`&&G.onUnmountWorldInfo?.(),G.hosted){let{node:e,origParent:t,origNextSibling:n,iconEl:r,wasPinned:i}=G.hosted;dl(e),i||e.classList.remove(`pinnedOpen`),t&&(n&&n.parentElement===t?t.insertBefore(e,n):t.appendChild(e)),cl(e,!1),sl(e,!1),r&&(r.classList.remove(`openIcon`),r.classList.add(`closedIcon`)),G.hosted=null}G.els&&(G.els.stage.innerHTML=``,G.els.stage.classList.remove(`is-worldinfo`,`is-custom`,`is-tt-assistant`),G.els.mobTabs&&delete G.els.mobTabs.dataset.btuTabSig),G.subItems=[],G.activeSubId=null,G.subQuery=``}function id(e,t=J(e,!0)){return k(e)?[...e.querySelectorAll(`.inline-drawer`)].filter(n=>{if(!J(n,t))return!1;let r=n.parentElement?.closest(`.inline-drawer`);if(r&&e.contains(r))return!1;let i=nl(n);return!!(i?.toggle&&X(i.toggle))}):[]}function Z(e,t,{onlyNew:n=!1}={}){let r=id(e),i=uc();r.forEach((e,r)=>{if(n&&e.dataset.btuDrawerKey)return;let a=tl(t,e,r);e.dataset.btuDrawerKey=a,il(e,i[a]!==!0)})}function ad(e,{scopeVisible:t=!0,parentLabel:n=``,maxItems:r=24}={}){if(!k(e))return[];let i=[],a=new Set,o=new Set;n&&o.add(n.toLowerCase());let s=(e.classList.contains(`inline-drawer`)?nl(e):null)?.toggle||null,c=e.querySelectorAll(`.inline-drawer, details, .standoutHeader, .title_restorable, .st-set-subhead, h3, h4`);for(let n of c){if(i.length>=r)break;if(!k(n)||n===e||a.has(n)||!J(n,t)||s&&s.contains(n))continue;let c=n.closest(`.inline-drawer`);if(c&&c!==e&&e.contains(c)){if(n!==c)continue;let t=c.parentElement?.closest(`.inline-drawer`);if(t&&t!==e&&e.contains(t))continue}if(n.closest(`button, .menu_button, .right_menu_button, .popup, .st-set-card-head`)||n.classList.contains(`inline-drawer-toggle`))continue;if(!n.classList.contains(`inline-drawer`)){let e=n.closest(`.inline-drawer-toggle`);if(e&&e!==s)continue}let l=n.matches(`h3, h4`)?n.closest(`.standoutHeader, .title_restorable`):null;if(l&&e.contains(l)&&a.has(l)||!n.matches(`.inline-drawer, details, .standoutHeader, .st-set-subhead`)&&n.closest(`.range-block-range`))continue;let u=Y(n),d=``;if(n.classList.contains(`inline-drawer`)){let e=nl(n);if(!e?.toggle)continue;d=X(e.toggle,36)}else if(O(n,`DETAILS`)){let e=n.querySelector(`:scope > summary`);if(!e||!J(e,t))continue;d=X(e,36)}else d=X(n,36);if(!d)continue;let f=d.toLowerCase();o.has(f)||(a.add(n),l&&a.add(l),o.add(f),i.push({label:d,el:u}))}return i}function od(e,{id:t,label:n,kind:r=`anchor`,el:i,scopeVisible:a=!0,withSubs:o=!0}){let s=Y(i);e.push({primary:{id:t,label:n,kind:r,el:s},subs:o?ad(s,{scopeVisible:a,parentLabel:n}).map((e,n)=>({id:`${t}-sub-${n}`,label:e.label,kind:`anchor-sub`,el:e.el})):[]})}function sd(e,t,n=!0){t.length>1&&n&&t.sort((e,t)=>ed(e.primary.el).top-ed(t.primary.el).top);let r=e?[e]:[];for(let e of t)r.push(e.primary,...e.subs);return r}function cd(e,t=J(e,!0)){let n=[],r=e.querySelector(`#UI-Theme-Block`),i=e.querySelector(`#UI-Customization`),a=e.querySelector(`#power-user-options-block`),o=e.querySelector(`#user-settings-block-content`),s=[...e.children].filter(e=>k(e)&&e!==o&&J(e,t));if(s.length>0){let t=!!e.querySelector(`#tauritavern_settings_button`);n.push({id:`us-top`,label:t?`TauriTavern 设置与语言`:`语言、账号与搜索`,kind:`anchor-top`,el:s[0]})}let c=[{el:r,id:`us-theme`,label:`UI 主题与外观`},{el:i,id:`us-char`,label:`角色与其他设置`},{el:a,id:`us-chat`,label:`聊天与消息处理`}];for(let e of c)e.el&&J(e.el,t)&&(e.el.classList.add(`st-ws-sec-block`),e.el.dataset.btuSecTitle=e.label,n.push({id:e.id,label:e.label,kind:`anchor`,el:e.el}),ad(e.el,{scopeVisible:t,parentLabel:e.label}).forEach((t,r)=>{n.push({id:`${e.id}-d${r}`,label:t.label,kind:`anchor-sub`,el:t.el})}));return n}function ld(e,t=J(e,!0)){let n=[],r=e.querySelector(`:scope > #tt-assistant`);r&&n.push({id:`af-tt-assistant`,label:`应用助手 (TauriTavern)`,kind:`tt-assistant`,el:r});let i=[{el:e.querySelector(`#ContextSettings`),id:`af-ctx`,label:`上下文模板`},{el:e.querySelector(`#InstructSettingsColumn`),id:`af-inst`,label:`指令模式`},{el:e.querySelector(`#SystemPromptColumn`),id:`af-sys`,label:`系统提示词与停止词`}];i[0].el&&i[0].el.parentElement?.classList.add(`st-ws-stack-cols`);for(let e of i)e.el&&J(e.el,t)&&(e.el.classList.add(`st-ws-sec-block`),e.el.dataset.btuSecTitle=e.label,n.push({id:e.id,label:e.label,kind:`anchor`,el:e.el}),ad(e.el,{scopeVisible:t,parentLabel:e.label}).forEach((t,r)=>{n.push({id:`${e.id}-sub${r}`,label:t.label,kind:`anchor-sub`,el:t.el})}));return n}function ud(e,t=J(e,!0)){let n={id:`__top__`,label:`预设与采样参数`,kind:`anchor-top`,el:e},r=[],i=new Set,a=new Set([`预设与采样参数`]);id(e,t).forEach((e,n)=>{let o=nd(e,`高级参数 ${n+1}`);i.add(e),a.add(o.toLowerCase()),od(r,{id:`ai-sec-${n}`,label:o,el:e,scopeVisible:t})});let o=e.querySelector(`#completion_prompt_manager`);k(o)&&J(o,t)&&(o.classList.add(`st-ws-sec-block`),o.dataset.btuSecTitle=`提示词列表`,i.add(o),a.add(`提示词列表`),od(r,{id:`ai-prompts`,label:`提示词列表`,el:o,scopeVisible:t,withSubs:!1}));let s=e.querySelectorAll(`h4, .standoutHeader`),c=0;for(let e of s){if(!k(e)||!J(e,t)||e.closest(`.inline-drawer, #respective-presets-block, #completion_prompt_manager, #range_block_openai, button, .menu_button, .range-block-range`))continue;let n=X(e,36);n&&!a.has(n.toLowerCase())&&(i.has(e)||(i.add(e),a.add(n.toLowerCase()),od(r,{id:`ai-blk-${++c}`,label:n,el:e,scopeVisible:t,withSubs:!1})))}return sd(n,r,t)}function dd(e,t=J(e,!0)){let n={id:`__top__`,label:`扩展管理与总览`,kind:`anchor-top`,el:e},r=[e.querySelector(`#extensions_settings`),e.querySelector(`#extensions_settings2`)].filter(Boolean);r[0]?.parentElement&&r[0].parentElement!==e&&r[0].parentElement.classList.add(`st-ws-stack-cols`);let i=[],a=new Set,o=0;for(let e of r)if(J(e,t))for(let n of[...e.children]){if(!J(n,t))continue;let e=[...n.children].filter(e=>J(e,t)&&(e.classList.contains(`inline-drawer`)||!!e.querySelector(`:scope > .inline-drawer`)));if((n.classList.contains(`extension_container`)||n.hasAttribute(`script_id`))&&e.length>1)for(let n of e){let e=Y(n),r=nd(e,``)||nd(n,``);if(!r)continue;let s=r.toLowerCase();a.has(s)||(a.add(s),od(i,{id:`ext-${++o}`,label:r,el:e,scopeVisible:t}))}else{let e=Y(n),r=nd(e,``)||nd(n,``);if(!r)continue;let s=r.toLowerCase();if(a.has(s))continue;a.add(s),od(i,{id:`ext-${++o}`,label:r,el:e,scopeVisible:t})}}let s=[n];for(let e of i)s.push(e.primary,...e.subs);return s}function ef(e,t){let n=e?.parentElement;return!k(n)||n===t||!t.contains(n)||n.matches(`form, .drawer-content, .flexFlowColumn.drawer-content`)?e:n.classList.contains(`inline-drawer`)||n.classList.contains(`st-set-card`)||n.querySelectorAll(`:scope > h3, :scope > h4, :scope > .standoutHeader, :scope > .inline-drawer`).length===1&&n.children.length<=6?n:e}function tf(e,t,n=J(e,!0)){let r={id:`__top__`,label:t,kind:`anchor-top`,el:e},i=[],a=id(e,n),o=new Set([String(t||``).toLowerCase()]),s=new Set;a.forEach((e,t)=>{let r=nd(e,`分组 ${t+1}`);s.add(e),o.add(r.toLowerCase()),od(i,{id:`gen-sec-${t}`,label:r,el:e,scopeVisible:n})});let c=0,l=e.querySelectorAll(`details, .standoutHeader, .title_restorable, h3, h4`);for(let r of l){if(!k(r)||!J(r,n)||r.closest(`.inline-drawer, button, .menu_button, .right_menu_button, .popup, .range-block-range`)||a.some(e=>e.contains(r)))continue;if(r.matches(`h3, h4`)){let e=r.closest(`.standoutHeader, .title_restorable`);if(e&&s.has(e))continue}let l=O(r,`DETAILS`)?X(r.querySelector(`:scope > summary`),36):X(r,36);if(!l)continue;let u=l.toLowerCase();if(o.has(u)||u===`api`&&t===`API 连接`)continue;let d=O(r,`DETAILS`)?r:ef(r,e);s.has(d)||(s.add(r),s.add(d),o.add(u),od(i,{id:`gen-blk-${++c}`,label:l,el:d,scopeVisible:n,withSubs:d!==r&&!d.matches(`h3, h4`)}))}return i.length===0?[]:sd(r,i,n)}function nf(e){let t=[...e.querySelectorAll(`.st-set-card`)],n=[];return t.forEach((e,t)=>{let r=nd(e,`设置分组 ${t+1}`),i=`set-sec-${t}`;n.push({id:i,label:r,kind:t===0?`anchor-top`:`anchor`,el:e}),ad(e,{scopeVisible:!0,parentLabel:r}).forEach((e,t)=>{n.push({id:`${i}-sub-${t}`,label:e.label,kind:`anchor-sub`,el:e.el})})}),n}function rf(e,t,n,r=!0){return n===`extensions`?dd(t,r):n===`user-settings`?cd(t,r):n===`formatting`?ld(t,r):n===`ai-config`?ud(t,r):n===`generic`?tf(t,K(e).title,r):[]}function af(e,t){if(!k(e)||!k(t)||sp()&&!G.root?.classList.contains(`is-sub-drawer-open`))return;let n=e.getBoundingClientRect(),r=t.getBoundingClientRect();n.height<=0||r.height<=0||(r.top<n.top?e.scrollTop=Math.max(0,e.scrollTop-(n.top-r.top)-6):r.bottom>n.bottom&&(e.scrollTop+=r.bottom-n.bottom+6))}function of(e,{scrollSidebar:t=!1,scrollMobTabs:n=!1}={}){if(!e)return;let r=G.activeSubId!==e;G.activeSubId=e;let i=G.els?.subList;if(i){let n=null;for(let t of i.querySelectorAll(`.st-ws-sub-row[data-sub-id]`)){let r=t.dataset.subId===e;t.classList.toggle(`is-active`,r),t.querySelector(`.st-ws-sub-item`)?.classList.toggle(`is-active`,r),r&&(n=t)}t&&r&&n&&af(i,n)}let a=G.els?.mobTabs;if(a&&!a.hidden){let t=null;for(let n of a.querySelectorAll(`.st-ws-mob-tab`)){let r=n.dataset.subId===e;n.classList.toggle(`is-active`,r),r&&(t=n)}if(n&&t){let e=t.offsetLeft-(a.clientWidth-t.offsetWidth)/2;a.scrollTo({left:Math.max(0,e),behavior:`smooth`})}}}function sf(e,t){if(e&&e.id===`AdvancedFormatting`){if(e.classList.toggle(`st-ws-mode-tt-assistant`,t),e.classList.toggle(`st-ws-mode-formatting`,!t),G.els?.stage?.classList.toggle(`is-tt-assistant`,t),t){if(e.dataset.ttAssistant!==`assistant`){let t=e.querySelector(`#tt-assistant .ttia-return`);k(t)?t.click():e.dataset.ttAssistant=`assistant`}}else if(e.dataset.ttAssistant===`assistant`){let t=e.querySelector(`#tt-assistant .ttia-advanced`);k(t)?t.click():e.dataset.ttAssistant=`advanced`}}}function cf(e){let t=G.subItems.find(t=>t.id===e);if(!t||!G.els?.stage)return;let n=G.hosted?.node;if(t.kind===`tt-assistant`){tu(),sf(n,!0),of(e,{scrollSidebar:!0,scrollMobTabs:!0});return}n?.id===`AdvancedFormatting`&&n.classList.contains(`st-ws-mode-tt-assistant`)&&(sf(n,!1),Z(n,G.activeModule)),of(e,{scrollSidebar:!0,scrollMobTabs:!0}),G.scrollSpyLockUntil=Date.now()+480;let r=G.els.stage,i=Y(t.el);if(k(i)&&(i.classList.remove(`st-ws-sec-collapsed`),i.closest?.(`.st-ws-sec-collapsed`)?.classList.remove(`st-ws-sec-collapsed`)),iu(i),k(i)){let e=i.classList.contains(`inline-drawer`)?i:i.querySelector(`:scope > .inline-drawer`)||i.querySelector(`.inline-drawer`);k(e)&&(t.hidden||t.groupHidden)&&il(e,!0)}if(eu()===`paged`){if(au(e),k(i)&&i!==n&&(t.kind===`anchor-sub`||i.matches(`h3, h4, .standoutHeader, .title_restorable`))){let e=r.getBoundingClientRect(),t=ed(i);r.scrollTop=Math.max(0,r.scrollTop+(t.top-e.top)-14)}else r.scrollTop=0;q();return}if(t.pinnedTop||!i||i===n){r.scrollTo({top:0,behavior:`smooth`}),q();return}let a=r.getBoundingClientRect(),o=ed(i),s=Math.max(0,r.scrollTop+(o.top-a.top)-14);r.scrollTo({top:s,behavior:`smooth`}),i.classList.remove(`st-ws-anchor-flash`),i.offsetWidth,i.classList.add(`st-ws-anchor-flash`),window.setTimeout(()=>i?.classList?.remove(`st-ws-anchor-flash`),900),q()}function lf(){if(G.scrollSpyRaf=0,!G.mounted||!G.els?.stage||G.subItems.length<2||G.activeModule===`st-ws-favorites`||eu()===`paged`||Date.now()<G.scrollSpyLockUntil||G.hosted?.node?.classList.contains(`st-ws-mode-tt-assistant`))return;let e=G.els.stage,t=G.subItems.filter(e=>e.kind!==`tt-assistant`);if(t.length===0)return;if(e.scrollTop<=20){of(t[0].id,{scrollSidebar:!0,scrollMobTabs:!0});return}if(e.scrollTop+e.clientHeight>=e.scrollHeight-24){of(t[t.length-1].id,{scrollSidebar:!0,scrollMobTabs:!0});return}let n=e.getBoundingClientRect().top+96,r=t[0].id,i=-1/0;for(let e of t){if(!e.el?.isConnected||!J(e.el,!0))continue;let t=ed(e.el);t.top<=n&&t.top>=i&&(i=t.top,r=e.id)}of(r,{scrollSidebar:!0,scrollMobTabs:!0})}function uf(){G.scrollSpyRaf||(G.scrollSpyRaf=requestAnimationFrame(lf))}function df(e,t){if(e.length!==t.length)return!1;for(let n=0;n<e.length;n++)if(e[n].id!==t[n].id||e[n].key!==t[n].key||e[n].label!==t[n].label||e[n].kind!==t[n].kind||e[n].hidden!==t[n].hidden||e[n].el!==t[n].el)return!1;return!0}function ep(){if(G.els?.stage&&G.activeModule!==`st-ws-favorites`&&G.activeModule!==`worldinfo`){if(G.activeModule===`st-ui-settings`){let e=G.els.stage.querySelector(`.st-set-page`);k(e)&&le({scope:e,mode:`custom-settings`,items:G.subItems,setDrawerOpen:il})}else G.hosted?.node&&le({scope:G.hosted.node,mode:G.hosted.mode,items:G.subItems,setDrawerOpen:il})}}function tp(e){let t=Y(e?.el);if(!k(t))return;if(t.classList.remove(`st-ws-sec-collapsed`),O(t,`DETAILS`)){t.open=!0;return}let n=t.classList.contains(`inline-drawer`)?t:t.querySelector(`:scope > .inline-drawer`)||t.querySelector(`.inline-drawer`);if(k(n)&&!t.classList.contains(`st-ws-sec-block`)){let e=n.dataset.btuDrawerKey,t=uc();e&&t[e]===!0||il(n,!0)}}function np({preserveScroll:e=!0}={}){if(G.activeModule===`st-ws-favorites`){tm(),op();return}let t=G.els?.stage,n=t?t.scrollTop:0,r=G.subItems.find(e=>e.id===G.activeSubId)?.el??null;if(G.activeModule===`st-ui-settings`){let i=t?.querySelector(`.st-set-page`)||t;if(ie(i),t?.classList.contains(`is-paged-mode`)&&tu(),G.subItems=_(`st-ui-settings`,nf(t)),ep(),r){let e=G.subItems.find(e=>e.el===r);e&&(G.activeSubId=e.id)}if(G.subItems.some(e=>e.id===G.activeSubId)||(G.activeSubId=G.subItems.find(e=>!e.hidden&&!e.groupHidden)?.id??G.subItems[0]?.id??null),tm(),au(G.activeSubId),q(),e&&t){let e=Math.max(0,t.scrollHeight-t.clientHeight);t.scrollTop=Math.max(0,Math.min(n,e))}}else if(G.hosted?.node){let i=G.hosted.node,a=G.hosted.mode;if(t?.classList.contains(`is-paged-mode`)&&tu(),ie(i),G.subItems=_(G.activeModule,rf(G.activeModule,i,a,!0)),ep(),r){let e=G.subItems.find(e=>e.el===r);e&&(G.activeSubId=e.id)}if(G.subItems.some(e=>e.id===G.activeSubId)||(G.activeSubId=G.subItems.find(e=>!e.hidden&&!e.groupHidden)?.id??G.subItems[0]?.id??null),tm(),au(G.activeSubId),q(),e&&t){let e=Math.max(0,t.scrollHeight-t.clientHeight);t.scrollTop=Math.max(0,Math.min(n,e))}}}function rp(){let e=G.hosted;if(!e?.node||!e.node.isConnected)return;if(G.activeModule===`st-ws-favorites`){G.activeFavKey&&ah(G.activeFavKey,{preserveHosted:!0,preserveScroll:!0});return}let t=G.els?.stage,n=t?t.scrollTop:0,r=e.node,i=e.mode,a=G.activeSubId,o=G.subItems.find(e=>e.id===a)?.el??null,s=!!t?.classList.contains(`is-paged-mode`);s&&tu(),i===`extensions`&&Z(r,G.activeModule,{onlyNew:!0});let c=_(G.activeModule,rf(G.activeModule,r,i,!0)),l=!df(G.subItems,c);if(G.subItems=c,o){let e=G.subItems.find(e=>e.el===o);e&&(G.activeSubId=e.id)}if(G.subItems.some(e=>e.id===G.activeSubId)||(G.activeSubId=G.subItems.find(e=>!e.hidden&&!e.groupHidden)?.id??G.subItems[0]?.id??null),(l||s)&&ep(),l&&tm(),(s||l)&&au(G.activeSubId),t&&(s||l)){G.scrollSpyLockUntil=Math.max(G.scrollSpyLockUntil,Date.now()+200);let e=Math.max(0,t.scrollHeight-t.clientHeight);t.scrollTop=Math.max(0,Math.min(n,e))}q(),l&&lc.delete(G.activeModule)}function ip(e){if(G.hostedObserver&&(G.hostedObserver.disconnect(),G.hostedObserver=null),typeof MutationObserver!=`function`)return;let t=[e.querySelector(`#extensions_settings`),e.querySelector(`#extensions_settings2`)].filter(k);if(t.length===0)return;let n=e=>{if(t.includes(e.target)||k(e.target)&&(e.target.hasAttribute(`script_id`)||e.target.classList.contains(`extension_container`)))return!0;for(let t of[e.addedNodes,e.removedNodes])for(let e of t)if(k(e)&&(e.matches(`.inline-drawer, .inline-drawer-toggle, details, summary, h3, h4, .standoutHeader, [script_id]`)||e.querySelector?.(`.inline-drawer, details, h3, h4, .standoutHeader`)))return!0;return!1},r=new MutationObserver(t=>{G.hosted?.node===e&&G.hosted.mode===`extensions`&&t.some(n)&&ap()});for(let e of t)r.observe(e,{childList:!0,subtree:!0});G.hostedObserver=r}function ap(){clearTimeout(G.refreshAnchorsTimer),G.refreshAnchorsTimer=window.setTimeout(()=>{G.refreshAnchorsTimer=0,rp()},140)}function op(){let e=G.els?.modalRail;if(!e)return;let t=n();e.innerHTML=ul().map(e=>{let n=e.id===m,r=n&&t>0?`<em class="st-ws-mbtn-cnt">${t}</em>`:``;return`
            <button type="button" class="st-ws-mbtn${n?` is-fav-mod`:``}${e.id===G.activeModule?` is-active`:``}" data-ws-mod="${j(e.id)}" title="${j(e.title)}">
                <i class="${j(e.icon)}"></i>
                <span>${j(e.title)}</span>
                ${r}
            </button>`}).join(``)}function Q(e){e&&ou(!1),G.root?.classList.toggle(`is-sub-drawer-open`,!!e)}function sp(){return window.innerWidth<=768}function cp(e,t={}){if(!sp()||t.target||t.focusKey||t.favKey||t.openPicker)return!1;let r=E();return e===`st-ws-favorites`?r.mobWsFavAutoOpenSub!==!1&&n()>0&&!G.favPickerOpen:e!==`worldinfo`&&!!r.mobWsSettingsAutoOpenSub&&G.subItems.length>1}function $(){G.ctxMenuEl&&(G.ctxMenuEl.remove(),G.ctxMenuEl=null)}function lp(e){let t=!!e;G.organizing!==t&&(G.organizing=t,t&&(G.hiddenSecOpen=!0),$(),tm())}function up(){let e=G.els;if(!e)return;let t=G.activeModule===m,r=t?n()>0:G.subItems.some(e=>!e.pinnedTop);if(!r&&G.organizing&&(G.organizing=!1),e.subCol?.classList.toggle(`is-organizing`,G.organizing),e.favAddBtn&&(e.favAddBtn.hidden=!t,e.favAddBtn.classList.toggle(`is-active`,t&&G.favPickerOpen),e.favAddBtn.title=G.favPickerOpen?`返回收藏项`:`添加更多收藏`,e.favAddBtn.innerHTML=G.favPickerOpen?`<i class="fa-solid fa-check"></i><span>完成</span>`:`<i class="fa-solid fa-plus"></i><span>添加</span>`),e.orgBtn&&(e.orgBtn.hidden=!r,e.orgBtn.classList.toggle(`is-active`,G.organizing),e.orgBtn.title=G.organizing?`完成整理和排序`:`整理和排序目录`,e.orgBtn.innerHTML=G.organizing?`<i class="fa-solid fa-check"></i><span>完成</span>`:`<i class="fa-solid fa-sort"></i><span>整理和排序</span>`),e.orgBar&&(e.orgBar.hidden=!G.organizing),e.orgReset){let n=!t&&D(G.activeModule);e.orgReset.hidden=!n}e.orgHint&&(e.orgHint.textContent=G.subQuery.trim()?`清空搜索后可拖动排序`:t?`按住拖动排序，点击减号移出收藏`:`按住拖动可调整顺序`)}function dp(e,{canDrag:t,isHiddenSection:n=!1}){let r=p(G.activeModule,e.key),i=e.kind===`anchor-sub`,a=e.id===G.activeSubId,o=!!e.pinnedTop,s=i?`sub:${e.parentKey}`:`primary`,c=G.organizing&&t&&!o&&!n,l=!o,u=G.organizing&&!o&&!n&&!e.groupHidden,d=n&&!e.groupHidden;return`
        <div class="st-ws-sub-row${i?` is-sub`:``}${a?` is-active`:``}${o?` is-pinned`:``}${n?` is-hidden-item`:``}${r?` is-favorited`:``}${c?` is-draggable`:``}"
             data-sub-id="${j(e.id)}"
             data-item-key="${j(e.key)}"
             data-drag-scope="${j(s)}"${i&&c?` data-drag-item="1"`:``}>
            <button type="button" class="st-ws-sub-item${i?` is-sub`:``}${a?` is-active`:``}" data-sub-id="${j(e.id)}" title="${j(e.label)}">
                <span class="st-ws-sub-label">${j(e.label)}</span>
            </button>
            <div class="st-ws-sub-acts">
                ${l?`<button type="button" class="st-ws-row-act st-ws-act-star${r?` is-on`:``}" data-act="toggle-fav" data-sub-id="${j(e.id)}" title="${r?`取消收藏`:`收藏此分组`}" aria-label="${r?`取消收藏`:`收藏此分组`}">
                               <i class="${r?`fa-solid`:`fa-regular`} fa-star"></i>
                           </button>`:``}
                ${u?`<button type="button" class="st-ws-row-act st-ws-act-hide" data-act="toggle-hide" data-sub-id="${j(e.id)}" title="隐藏并移至底部" aria-label="隐藏并移至底部">
                               <i class="fa-regular fa-eye-slash"></i>
                           </button>`:``}
                ${d?`<button type="button" class="st-ws-row-act st-ws-act-restore" data-act="toggle-hide" data-sub-id="${j(e.id)}" title="恢复显示" aria-label="恢复显示">
                               <i class="fa-regular fa-eye"></i>
                           </button>`:``}
            </div>
        </div>`}function em(){let e=G.els;if(!e)return;let t=rn(),n=t.length>0;if(e.subCol.hidden=!1,e.subToggle&&(e.subToggle.hidden=!n),e.head?.classList.toggle(`has-mob-tabs`,n),cu(),q(),up(),e.mobTabsWrap&&e.mobTabs){if(delete e.mobTabs.dataset.btuTabSig,e.mobTabsWrap.hidden=!n,n){e.mobTabs.innerHTML=t.map(e=>`
                <button type="button" class="st-ws-mob-tab${!G.favPickerOpen&&e.key===G.activeFavKey?` is-active`:``}" data-fav-key="${j(e.key)}" role="tab" title="${j(e.label)}">
                    <span>${j(e.label)}</span>
                </button>`).join(``);let n=e.mobTabs.querySelector(`.st-ws-mob-tab.is-active`);if(k(n)){let t=n.offsetLeft-(e.mobTabs.clientWidth-n.offsetWidth)/2;e.mobTabs.scrollLeft=Math.max(0,t)}}else e.mobTabs.innerHTML=``}if(!n){e.subList.innerHTML=`<div class="st-ws-sub-empty">暂无收藏项<br>可在右侧直接勾选添加</div>`;return}let r=G.subQuery.trim().toLowerCase(),i=r?t.filter(e=>{let t=K(e.moduleId).title.toLowerCase();return e.label.toLowerCase().includes(r)||t.includes(r)}):t,a=G.organizing&&!r;e.subList.innerHTML=i.length===0?`<div class="st-ws-sub-empty">没有匹配的收藏</div>`:i.map(e=>{let t=K(e.moduleId).title,n=!G.favPickerOpen&&e.key===G.activeFavKey,r=G.organizing?`<div class="st-ws-sub-acts">
                                 <button type="button" class="st-ws-row-act st-ws-act-unfav" data-act="remove-fav" data-fav-key="${j(e.key)}" title="移出收藏" aria-label="移出收藏">
                                     <i class="fa-solid fa-minus"></i>
                                 </button>
                             </div>`:``;return`
                      <div class="st-ws-sub-row is-fav-row is-favorited${n?` is-active`:``}${a?` is-draggable`:``}"
                           data-fav-key="${j(e.key)}"
                           data-item-key="${j(e.key)}"
                           data-drag-scope="fav"${a?` data-drag-item="1"`:``}>
                          <button type="button" class="st-ws-sub-item is-fav-item${n?` is-active`:``}" data-fav-key="${j(e.key)}" title="${j(e.label)} · ${j(t)}">
                              <span class="st-ws-sub-label">${j(e.label)}</span>
                              <span class="st-ws-sub-mod-tag">${j(t)}</span>
                          </button>
                          ${r}
                      </div>`}).join(``)}function tm(){let e=G.els;if(!e)return;if(G.activeModule===`st-ws-favorites`){em();return}let t=G.subItems.length>1;e.subCol.hidden=!t,e.subToggle&&(e.subToggle.hidden=!t),e.head?.classList.toggle(`has-mob-tabs`,t),cu(),q(),up();let n=G.subItems.filter(e=>!e.hidden&&!e.groupHidden),r=G.subItems.filter(e=>e.hidden||e.groupHidden);if(e.mobTabsWrap&&e.mobTabs){let r=n.length>0?n:G.subItems;if(e.mobTabsWrap.hidden=!t,t){let t=r.map(e=>`${e.id}${e.kind}${e.label}`).join(``);if(e.mobTabs.dataset.btuTabSig===t)for(let t of e.mobTabs.querySelectorAll(`.st-ws-mob-tab`))t.classList.toggle(`is-active`,t.dataset.subId===G.activeSubId);else{let n=e.mobTabs.scrollLeft;e.mobTabs.dataset.btuTabSig=t,e.mobTabs.innerHTML=r.map(e=>`
                <button type="button" class="st-ws-mob-tab${e.kind===`anchor-sub`?` is-sub`:``}${e.id===G.activeSubId?` is-active`:``}" data-sub-id="${j(e.id)}" role="tab" title="${j(e.label)}">
                    <span>${j(e.label)}</span>
                </button>`).join(``);let i=e.mobTabs.querySelector(`.st-ws-mob-tab.is-active`);if(k(i)){let t=i.offsetLeft-(e.mobTabs.clientWidth-i.offsetWidth)/2;e.mobTabs.scrollLeft=n>0?n:Math.max(0,t)}}}else delete e.mobTabs.dataset.btuTabSig,e.mobTabs.innerHTML=``}if(!t){Q(!1);return}let i=G.subQuery.trim().toLowerCase(),a=!i;if(i){let t=G.subItems.filter(e=>e.label.toLowerCase().includes(i));e.subList.innerHTML=t.length===0?`<div class="st-ws-sub-empty">没有匹配项</div>`:t.map(e=>dp(e,{canDrag:!1,isHiddenSection:!!(e.hidden||e.groupHidden)})).join(``);return}let o=[],s=null;for(let e of n)e.pinnedTop?(o.push({type:`pinned`,item:e}),s=null):e.kind===`anchor-sub`&&s?s.subs.push(e):(s={type:`group`,primary:e,subs:[]},o.push(s));let c=o.map(e=>{if(e.type===`pinned`)return dp(e.item,{canDrag:!1,isHiddenSection:!1});let t=G.organizing&&a,n=e.subs.length>0?`<div class="st-ws-sub-children" data-parent-key="${j(e.primary.key)}">
                           ${e.subs.map(e=>dp(e,{canDrag:a,isHiddenSection:!1})).join(``)}
                       </div>`:``;return`
                <div class="st-ws-sub-group${e.subs.length>0?` has-subs`:``}"
                     data-group-key="${j(e.primary.key)}"
                     data-item-key="${j(e.primary.key)}"
                     data-drag-scope="primary"${t?` data-drag-item="1"`:``}>
                    ${dp(e.primary,{canDrag:a,isHiddenSection:!1})}
                    ${n}
                </div>`}).join(``);if(r.length>0){let e=r.filter(e=>!e.groupHidden).length,t=G.hiddenSecOpen||G.organizing;c+=`
            <div class="st-ws-hidden-sec${t?` is-open`:``}">
                <button type="button" class="st-ws-hidden-head" data-act="toggle-hidden-sec" aria-expanded="${t?`true`:`false`}">
                    <i class="fa-solid fa-chevron-right st-ws-hidden-arrow"></i>
                    <span>已隐藏</span>
                    <em class="st-ws-hidden-cnt">${e}</em>
                </button>
                <div class="st-ws-hidden-body"${t?``:` hidden`}>
                    ${r.map(e=>dp(e,{canDrag:!1,isHiddenSection:!0})).join(``)}
                </div>
            </div>`}e.subList.innerHTML=c||`<div class="st-ws-sub-empty">暂无目录项</div>`}function nm(e){let t=G.subItems.find(t=>t.id===e);t&&!t.pinnedTop&&(de({moduleId:G.activeModule,itemKey:t.key,label:t.label,kind:t.kind,parentKey:t.parentKey||``}),op(),tm())}function rm(e){let t=G.subItems.find(t=>t.id===e);if(!t||t.pinnedTop||t.groupHidden)return;let n=!t.hidden;ot(G.activeModule,t.key,n),n||tp(t),np({preserveScroll:!0})}function im(e){if(e===`fav`)return rn().map(e=>e.key);if(e===`primary`)return G.subItems.filter(e=>!e.pinnedTop&&!e.hidden&&!e.groupHidden&&e.kind!==`anchor-sub`).map(e=>e.key);if(e.startsWith(`sub:`)){let t=e.slice(4);return G.subItems.filter(e=>!e.hidden&&!e.groupHidden&&e.kind===`anchor-sub`&&e.parentKey===t).map(e=>e.key)}return[]}function am(e,t){if(e===`fav`){f(t),em();return}let n=[],r=new Map,i=[];for(let e of G.subItems)e.pinnedTop||e.hidden||e.groupHidden||(e.kind===`anchor-sub`?(r.has(e.parentKey)||r.set(e.parentKey,[]),r.get(e.parentKey).push(e.key)):i.push(e.key));let a=e===`primary`?t:i;for(let i of a){n.push(i);let a=e===`sub:${i}`?t:r.get(i)||[];for(let e of a)n.push(e)}g(G.activeModule,n),np({preserveScroll:!0})}function om(e,t,n){let r=im(e),i=r.indexOf(t),a=i+n;if(i<0||a<0||a>=r.length)return;let o=[...r],[s]=o.splice(i,1);o.splice(a,0,s),am(e,o)}function sm(e,t,n){$();let r=G.activeModule===m,i=e.dataset.favKey||``,a=e.dataset.subId||``,o=e.dataset.dragScope||``,s=e.dataset.itemKey||``,c=null;if(!r&&(!(c=G.subItems.find(e=>e.id===a))||c.pinnedTop))return;let l=!G.subQuery.trim()&&!(c?.hidden||c?.groupHidden)?im(o):[],u=l.indexOf(s),d=u>0,f=u>=0&&u<l.length-1,h=[];if(r)h.push({act:`ctx-unfav`,icon:`fa-solid fa-minus`,label:`移出收藏`}),d&&h.push({act:`ctx-up`,icon:`fa-solid fa-arrow-up`,label:`上移`}),f&&h.push({act:`ctx-down`,icon:`fa-solid fa-arrow-down`,label:`下移`}),h.push({act:`ctx-org`,icon:G.organizing?`fa-solid fa-check`:`fa-solid fa-sort`,label:G.organizing?`完成整理`:`整理和排序`});else{let e=p(G.activeModule,c.key);h.push({act:`ctx-fav`,icon:e?`fa-solid fa-star`:`fa-regular fa-star`,label:e?`取消收藏`:`添加到收藏`}),d&&h.push({act:`ctx-up`,icon:`fa-solid fa-arrow-up`,label:`上移`}),f&&h.push({act:`ctx-down`,icon:`fa-solid fa-arrow-down`,label:`下移`}),c.groupHidden||h.push({act:`ctx-hide`,icon:c.hidden?`fa-regular fa-eye`:`fa-regular fa-eye-slash`,label:c.hidden?`恢复显示`:`隐藏并移至底部`}),h.push({act:`ctx-org`,icon:G.organizing?`fa-solid fa-check`:`fa-solid fa-sort`,label:G.organizing?`完成整理`:`整理和排序`})}let g=document.createElement(`div`);g.className=`st-ws-ctx-menu st-shell-root`,g.setAttribute(`role`,`menu`),g.innerHTML=h.map(e=>`
            <button type="button" class="st-ws-ctx-item" data-ctx-act="${e.act}" role="menuitem">
                <i class="${e.icon}"></i>
                <span>${j(e.label)}</span>
            </button>`).join(``),G.root.appendChild(g),G.ctxMenuEl=g;let ee=window.innerWidth,_=window.innerHeight,v=g.getBoundingClientRect(),y=Math.max(8,Math.min(t,ee-v.width-8)),te=Math.max(8,Math.min(n,_-v.height-8));g.style.left=`${y}px`,g.style.top=`${te}px`,g.addEventListener(`click`,e=>{let t=e.target.closest(`[data-ctx-act]`);if(!t)return;let n=t.dataset.ctxAct;$(),n===`ctx-fav`?nm(a):n===`ctx-unfav`?oh(i):n===`ctx-hide`?rm(a):n===`ctx-up`?om(o,s,-1):n===`ctx-down`?om(o,s,1):n===`ctx-org`&&lp(!G.organizing)})}function cm(e){e.addEventListener(`pointerdown`,t=>{if(!G.organizing||G.subQuery.trim()||t.pointerType===`mouse`&&t.button!==0||t.target.closest?.(`.st-ws-row-act, .st-ws-hidden-sec`))return;let n=t.target.closest?.(`.st-ws-sub-row`);if(!n||n.classList.contains(`is-pinned`)||n.classList.contains(`is-hidden-item`))return;let r=n.dataset.dragScope||``;if(!r)return;let i=null,a=null;if(r===`fav`?(i=n,a=e):r===`primary`?(i=n.closest(`.st-ws-sub-group`),a=e):r.startsWith(`sub:`)&&(i=n,a=n.closest(`.st-ws-sub-children`)),!k(i)||!k(a)||!i.dataset.itemKey)return;let o=[...a.children].filter(e=>k(e)&&e.dataset.dragItem===`1`&&e.dataset.dragScope===r);if(o.length<2)return;let s=t.clientX,c=t.clientY,l=t.pointerType!==`mouse`,u=r.startsWith(`sub:`)?a.closest(`.st-ws-sub-group`):null,d=!1,f=!1,p=0,m=0,h=c,g=0,ee=0,_=0,v=null,y=null,te=e=>{d&&e.preventDefault()},b=e=>{if(!y)return;let t=e-g+_/2,n=[...a.children].filter(e=>k(e)&&e!==i&&e!==y&&e.dataset.dragItem===`1`&&e.dataset.dragScope===r);if(n.length===0)return;for(let e of n){let n=e.getBoundingClientRect();if(t<n.top+n.height/2){y.nextElementSibling!==e&&a.insertBefore(y,e);return}}let o=n[n.length-1];o.nextElementSibling!==y&&a.insertBefore(y,o.nextElementSibling)},x=()=>{if(m=0,!d||f)return;let t=e.getBoundingClientRect(),n=0;if(h<t.top+36?n=-Math.ceil((t.top+36-h)/36*9):h>t.bottom-36&&(n=Math.ceil((h-(t.bottom-36))/36*9)),n!==0){let t=e.scrollTop;e.scrollTop+=n,e.scrollTop!==t&&b(h)}m=requestAnimationFrame(x)},S=t=>{if(d||f)return;d=!0,$();let n=i.getBoundingClientRect();g=t-n.top,ee=n.top,_=n.height,y=document.createElement(`div`),y.className=`st-ws-drag-placeholder${r.startsWith(`sub:`)?` is-sub`:``}`,y.style.height=`${Math.max(30,Math.round(n.height))}px`,v=i.cloneNode(!0),v.classList.add(`st-ws-drag-ghost`),v.style.left=`${Math.round(n.left)}px`,v.style.top=`${Math.round(n.top)}px`,v.style.width=`${Math.round(n.width)}px`,v.style.height=`${Math.round(n.height)}px`,G.root.appendChild(v),a.insertBefore(y,i),i.classList.add(`is-drag-source-hidden`),e.classList.add(`is-drag-sorting`),u?.classList.add(`is-sub-sorting`);try{window.getSelection?.()?.removeAllRanges?.()}catch{}m=requestAnimationFrame(x)},C=t=>{if(f||(f=!0,clearTimeout(p),m&&(cancelAnimationFrame(m),m=0),window.removeEventListener(`pointermove`,ne),window.removeEventListener(`pointerup`,re),window.removeEventListener(`pointercancel`,ie),window.removeEventListener(`touchmove`,te,{passive:!1}),!d)||(G.suppressSubClickUntil=Date.now()+260,v?.remove(),v=null,e.classList.remove(`is-drag-sorting`),u?.classList.remove(`is-sub-sorting`),i.classList.remove(`is-drag-source-hidden`),y?.parentElement===a&&(t&&a.insertBefore(i,y),y.remove()),y=null,!t))return;let n=[...a.children].filter(e=>k(e)&&e.dataset.dragItem===`1`&&e.dataset.dragScope===r).map(e=>e.dataset.itemKey).filter(Boolean),s=o.map(e=>e.dataset.itemKey).filter(Boolean);n.length===s.length&&n.some((e,t)=>e!==s[t])&&am(r,n)},ne=e=>{if(h=e.clientY,!d){let t=Math.hypot(e.clientX-s,e.clientY-c);if(l){t>10&&C(!1);return}if(t>=5)S(e.clientY);else return}if(v){let t=e.clientY-g-ee;v.style.transform=`translate3d(0, ${Math.round(t)}px, 0)`}b(e.clientY)},re=()=>C(!0),ie=()=>C(!1);l&&(p=window.setTimeout(()=>S(h),160),window.addEventListener(`touchmove`,te,{passive:!1})),window.addEventListener(`pointermove`,ne),window.addEventListener(`pointerup`,re),window.addEventListener(`pointercancel`,ie)})}function lm(e){let t=K(e),n=document.getElementById(e)?.querySelector(`:scope > .drawer-content`);if(!k(n))return[];let r=globalThis.__TAURITAVERN_PANEL_RUNTIME__,i=n.dataset?.ttRuntimeSlotId,a=!!(n.isConnected&&i&&r&&G.hosted?.drawerId!==e&&!n.classList.contains(`openDrawer`));if(a)try{r.setVisible?.(i,!0),r.reconcile?.()}catch{}try{let r=rf(e,n,t.mode,!1);return _(e,r).filter(e=>!e.pinnedTop)}finally{if(a)try{r.setVisible?.(i,!1),r.reconcile?.()}catch{}}}function um(){let e=G.getQuickTools?.()||{tt:[],community:[],topbar:[]},t=[];e.tt.length>0&&t.push({title:`TT 快捷工具`,items:e.tt.map(e=>({moduleId:`st-quick-tt`,itemKey:`qt:tt:${e.key}`,label:e.label,subLabel:`TauriTavern 工具`,icon:e.icon||`fa-solid fa-bolt`,kind:`quick-tool`,toolSource:`tt`,rawToolKey:e.key}))}),e.community.length>0&&t.push({title:`插件快捷菜单`,items:e.community.map(e=>({moduleId:`st-quick-community`,itemKey:`qt:community:${e.key}`,label:e.label,subLabel:`扩展快捷菜单`,icon:e.icon||`fa-solid fa-wand-magic-sparkles`,kind:`quick-tool`,toolSource:`community`,rawToolKey:e.key}))}),e.topbar.length>0&&t.push({title:`顶栏插件`,items:e.topbar.map(e=>({moduleId:`st-quick-topbar`,itemKey:`qt:topbar:${e.key}`,label:e.label,subLabel:`顶栏插件`,icon:e.icon||`fa-solid fa-puzzle-piece`,kind:`quick-tool`,toolSource:`topbar`,rawToolKey:e.key}))}),t.push({title:`快捷入口`,items:[{moduleId:`st-ui-settings`,itemKey:`mod:st-ui-settings`,label:`界面设置`,subLabel:`主题、书架与阅读布局`,icon:`fa-solid fa-gear`,kind:`module`},{moduleId:`worldinfo`,itemKey:`mod:worldinfo`,label:`世界书工作室`,subLabel:`管理世界书与条目`,icon:`fa-solid fa-book-atlas`,kind:`module`}]});let n=[{id:`quick`,label:`TT / 插件 / 快捷`,icon:`fa-solid fa-bolt`,groups:t},{id:`st-ui-settings`,label:`界面设置`,icon:`fa-solid fa-gear`,groups:[{title:`界面设置分组`,items:function(){let e=document.createElement(`div`);return ec(e,{}),_(`st-ui-settings`,nf(e)).filter(e=>!e.pinnedTop)}().map(e=>({moduleId:`st-ui-settings`,itemKey:e.key,label:e.label,subLabel:e.kind===`anchor-sub`?`子分组`:`界面设置`,icon:`fa-solid fa-gear`,kind:e.kind,parentKey:e.parentKey||``}))}]}];for(let e of[{id:`extensions-settings-button`,label:`扩展程序`},{id:`user-settings-button`,label:`用户设置`},{id:`ai-config-button`,label:`AI 响应配置`},{id:`sys-settings-button`,label:`API 连接`},{id:`advanced-formatting-button`,label:`AI 回复格式化`}]){let t=lm(e.id);if(t.length===0)continue;let r=K(e.id);n.push({id:e.id,label:e.label,icon:r.icon,groups:[{title:`${e.label}分组`,items:t.map(t=>({moduleId:e.id,itemKey:t.key,label:t.label,subLabel:t.kind===`anchor-sub`?`${e.label} · 子分组`:e.label,icon:r.icon,kind:t.kind,parentKey:t.parentKey||``}))}]})}let r=[`backgrounds-button`,`persona-management-button`,`rightNavHolder`,`WI-SP-button`],i=[];for(let e of r){let t=lm(e);if(t.length===0)continue;let n=K(e);i.push({title:n.title,items:t.map(t=>({moduleId:e,itemKey:t.key,label:t.label,subLabel:t.kind===`anchor-sub`?`${n.title} · 子项`:n.title,icon:n.icon,kind:t.kind,parentKey:t.parentKey||``}))})}return i.length>0&&n.push({id:`others`,label:`其他设置`,icon:`fa-solid fa-ellipsis`,groups:i}),n}function dm(){rd();let e=G.els?.stage;if(!e)return;G.favPickerOpen=!0,G.els.subTitle.textContent=n()>0?`添加收藏项`:`收藏`,e.classList.remove(`is-worldinfo`,`is-custom`,`is-tt-assistant`,`is-paged-mode`);let t=um();t.some(e=>e.id===G.favPickerTab)||(G.favPickerTab=t[0]?.id||`quick`);let r=G.favPickerQuery.trim().toLowerCase(),i=t.find(e=>e.id===G.favPickerTab)||t[0],a=e=>{let t=r?e.items.filter(e=>e.label.toLowerCase().includes(r)||String(e.subLabel||``).toLowerCase().includes(r)):e.items;return t.length===0?``:`
            <div class="st-ws-fp-group">
                <div class="st-ws-fp-group-title">${j(e.title)}</div>
                <div class="st-ws-fp-grid">
                    ${t.map(e=>{let t=p(e.moduleId,e.itemKey),n=j(JSON.stringify({moduleId:e.moduleId,itemKey:e.itemKey,label:e.label,kind:e.kind,parentKey:e.parentKey||``,icon:e.icon||``,toolSource:e.toolSource||``}));return`
                            <button type="button" class="st-ws-fp-card${t?` is-faved`:``}${e.kind===`anchor-sub`?` is-sub`:``}" data-fp-toggle="${n}">
                                <i class="${j(e.icon)} st-ws-fp-ico" aria-hidden="true"></i>
                                <span class="st-ws-fp-info">
                                    <span class="st-ws-fp-name">${j(e.label)}</span>
                                    <span class="st-ws-fp-sub">${j(e.subLabel||``)}</span>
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
                <input type="search" class="st-ws-fp-search" placeholder="搜索可收藏的设置、扩展或工具…" value="${j(G.favPickerQuery)}" autocomplete="off" spellcheck="false">
            </div>
            <div class="st-ws-fp-tabs" role="tablist">
                ${t.map(e=>`
                    <button type="button" class="st-ws-fp-tab${!r&&e.id===G.favPickerTab?` is-active`:``}" data-fp-tab="${j(e.id)}" role="tab">
                        <i class="${j(e.icon)}" aria-hidden="true"></i>
                        <span>${j(e.label)}</span>
                    </button>`).join(``)}
            </div>
            <div class="st-ws-fp-body">
                ${o||`<div class="st-ws-sub-empty">没有找到匹配的可收藏项</div>`}
            </div>
        </div>`;let s=e.querySelector(`.st-ws-fp-search`);s&&s.addEventListener(`input`,()=>{G.favPickerQuery=s.value;let e=s.selectionStart??s.value.length;dm();let t=G.els?.stage?.querySelector(`.st-ws-fp-search`);if(t){t.focus();try{t.setSelectionRange(e,e)}catch{}}}),em(),q()}function eh(e){rd();let t=G.els?.stage;if(!t)return;t.classList.remove(`is-worldinfo`,`is-custom`,`is-tt-assistant`,`is-paged-mode`);let n=K(e.moduleId),r=e.icon||n.icon||`fa-solid fa-bolt`,i=e.itemKey.replace(/^qt:(tt|community|topbar):/,``),a=e.kind===`module`&&e.moduleId===`worldinfo`;t.innerHTML=`
        <div class="st-ws-fav-tool-card">
            <div class="st-ws-fav-tool-ico"><i class="${j(r)}"></i></div>
            <h3>${j(e.label)}</h3>
            <p>${a?`点击下方按钮直接打开世界书工作室`:`来自 ${j(n.title)}，点击立即打开对应面板或执行操作`}</p>
            <div class="st-ws-fav-empty-acts">
                ${a?`<button type="button" class="st-btn st-btn-primary" data-fav-jump="worldinfo">
                               <i class="fa-solid fa-book-atlas"></i><span>打开世界书</span>
                           </button>`:`<button type="button" class="st-btn st-btn-primary" data-act="fav-run-tool" data-tool-src="${j(e.toolSource||``)}" data-tool-key="${j(i)}" data-tool-label="${j(e.label)}">
                               <i class="fa-solid fa-arrow-up-right-from-square"></i><span>立即打开</span>
                           </button>`}
                <button type="button" class="st-btn st-btn-ghost" data-act="remove-fav" data-fav-key="${j(e.key)}">
                    <i class="fa-solid fa-minus"></i><span>移出收藏</span>
                </button>
            </div>
        </div>`,q()}function th(e){let t=G.els?.stage;if(!t)return null;let n=K(e.moduleId),r=t.querySelector(`:scope > .st-ws-fav-banner`);return r||(r=document.createElement(`div`),r.className=`st-ws-fav-banner`,t.prepend(r)),r.innerHTML=`
        <span class="st-ws-fav-origin">
            <i class="${j(n.icon)}" aria-hidden="true"></i>
            <span>来自 ${j(n.title)}</span>
        </span>
        <button type="button" class="st-btn st-btn-ghost st-ws-fav-goto" data-act="fav-goto-mod" data-mod-id="${j(e.moduleId)}" data-item-key="${j(e.itemKey)}">
            <span>查看完整页面</span>
            <i class="fa-solid fa-arrow-right"></i>
        </button>`,r}function nh(e){let t=G.els?.stage;if(!t)return;let n=K(e.moduleId),r=t.querySelector(`:scope > .st-ws-fav-missing`);r||(r=document.createElement(`div`),r.className=`st-ws-fav-missing`,t.appendChild(r)),r.innerHTML=`
        <p>暂未找到「${j(e.label)}」，对应功能可能未开启。</p>
        <div class="st-ws-fav-empty-acts">
            <button type="button" class="st-btn st-btn-ghost" data-act="fav-goto-mod" data-mod-id="${j(e.moduleId)}" data-item-key="${j(e.itemKey)}">
                <i class="${j(n.icon)}"></i><span>前往${j(n.title)}</span>
            </button>
            <button type="button" class="st-btn st-btn-ghost" data-act="remove-fav" data-fav-key="${j(e.key)}">
                <i class="fa-solid fa-minus"></i><span>移出收藏</span>
            </button>
        </div>`}function rh(e){let t=K(e).mode,n=document.getElementById(e),r=n?.querySelector(`:scope > .drawer-content`),i=n?.querySelector(`:scope > .drawer-toggle .drawer-icon`);if(!r)return null;let a=r.classList.contains(`pinnedOpen`);return G.hosted={drawerId:e,node:r,origParent:r.parentElement,origNextSibling:r.nextSibling,iconEl:i,wasPinned:a,mode:t},G.els.stage.appendChild(r),r.classList.add(`pinnedOpen`,`st-ws-hosted`),cl(r,!0),sl(r,!0),t===`extensions`?(r.classList.add(`st-ws-mode-ext`),Z(r,e),ip(r)):t===`user-settings`?(r.classList.add(`st-ws-mode-user-settings`),Z(r,e)):t===`formatting`?(r.classList.add(`st-ws-mode-formatting`),r.dataset.ttAssistant===`assistant`&&sf(r,!1),Z(r,e)):t===`ai-config`?(r.classList.add(`st-ws-mode-ai-config`),Z(r,e)):(r.classList.add(`st-ws-mode-flat`),Z(r,e)),r}function ih(e,t,n,r,{preserveScroll:i=!1}={}){let a=G.els?.stage;if(!a||!e||!n)return;let o=a.scrollTop;tu(),a.classList.add(`is-paged-mode`);let s=Y(n.el);iu(s);let c=e=>k(e)&&(e.matches(`.inline-drawer, details, .st-ws-sec-block, .st-set-card`)||e.id===`completion_prompt_manager`||!e.matches(`h3, h4, .standoutHeader, .title_restorable`)),l=s,u=!1;if(n.kind===`anchor-sub`&&!c(s)){let e=r.indexOf(n);for(let t=e-1;t>=0;t--)if(r[t].kind!==`anchor-sub`){l=Y(r[t].el),u=!0;break}}if(k(l)&&l!==e&&e.contains(l)){if(c(l))nu(e,l);else for(let t of e.querySelectorAll(`.inline-drawer, details, .st-ws-sec-block, #completion_prompt_manager`))k(t)&&!t.contains(l)&&t.classList.add(`st-ws-paged-hidden`);let t=l.classList.contains(`inline-drawer`)?l:l.querySelector(`:scope > .inline-drawer`)||l.querySelector(`.inline-drawer`);k(t)&&!l.classList.contains(`st-ws-sec-block`)&&il(t,!0)}if(i){let e=Math.max(0,a.scrollHeight-a.clientHeight);a.scrollTop=Math.max(0,Math.min(o,e))}else if(u&&k(s)&&s!==e){let e=a.getBoundingClientRect(),t=ed(s);a.scrollTop=Math.max(0,a.scrollTop+(t.top-e.top)-18)}else a.scrollTop=0}function ah(e,{preserveHosted:t=!1,preserveScroll:n=!1}={}){let r=rn();if(r.length===0){G.activeFavKey=null,dm();return}G.favPickerOpen=!1;let i=r.find(t=>t.key===e)||r[0];if(G.activeFavKey=i.key,G.els.subTitle.textContent=i.label,up(),G.els.subList)for(let e of G.els.subList.querySelectorAll(`.st-ws-sub-row[data-fav-key]`)){let t=e.dataset.favKey===i.key;e.classList.toggle(`is-active`,t),e.querySelector(`.st-ws-sub-item`)?.classList.toggle(`is-active`,t)}if(G.els.mobTabs)for(let e of G.els.mobTabs.querySelectorAll(`.st-ws-mob-tab[data-fav-key]`))e.classList.toggle(`is-active`,e.dataset.favKey===i.key);let a=G.els.stage;if(G.els?.stage?.querySelector(`:scope > .st-ws-fav-missing`)?.remove(),i.kind===`quick-tool`||i.kind===`module`&&i.moduleId===`worldinfo`){eh(i);return}if(i.moduleId===`st-ui-settings`){rd(),a.classList.add(`is-custom`),th(i);let e=document.createElement(`div`);e.className=`st-ws-fav-custom-host`,a.appendChild(e);let t=i.kind===`module`,n=({preserveScroll:n=!1}={})=>{if(t){n||(a.scrollTop=0);return}let r=_(`st-ui-settings`,nf(e)),o=r.find(e=>e.key===i.itemKey)||r.find(e=>e.label.toLowerCase()===i.label.toLowerCase());if(!o){e.classList.add(`st-ws-paged-hidden`),nh(i);return}ue(i.moduleId,i.itemKey,o.label);let s=o.el?.closest?.(`.st-set-card`)||o.el;for(let t of e.querySelectorAll(`.st-set-card`))t.classList.toggle(`st-ws-paged-hidden`,t!==s);if(!n){if(o.kind===`anchor-sub`&&k(o.el)){let e=a.getBoundingClientRect(),t=ed(o.el);a.scrollTop=Math.max(0,a.scrollTop+(t.top-e.top)-18)}else a.scrollTop=0}};ec(e,{onSkinChange:()=>G.onSkinChange?.(),onRerender:n,onClearLocalCache:el,onOpenModule:e=>ig(e,{forceOpen:!0})}),n(),q();return}if(a.classList.remove(`is-custom`,`is-worldinfo`,`is-tt-assistant`),t&&G.hosted?.drawerId===i.moduleId&&G.hosted.node?.isConnected)th(i),tu(),G.hosted.mode===`extensions`&&Z(G.hosted.node,i.moduleId,{onlyNew:!0});else{if(rd(),th(i),!rh(i.moduleId)){nh(i),q();return}i.moduleId===`WI-SP-button`&&ne()}let o=G.hosted.node,s=G.hosted.mode,c=_(i.moduleId,rf(i.moduleId,o,s,!0)),l=c.find(e=>e.key===i.itemKey)||c.find(e=>e.label.toLowerCase()===i.label.toLowerCase());l?(ue(i.moduleId,i.itemKey,l.label),ih(o,s,l,c,{preserveScroll:n}),q()):(o.classList.add(`st-ws-paged-hidden`),nh(i),q())}function oh(e){if(!e)return;let t=rn().findIndex(t=>t.key===e);ce(e),op();let n=rn();n.length===0?(G.activeFavKey=null,G.organizing=!1,dm()):G.favPickerOpen?dm():G.activeFavKey===e?(G.activeFavKey=(n[Math.min(t,n.length-1)]||n[0]).key,em(),ah(G.activeFavKey)):em()}function sh(e={}){Q(!1),G.els.head.hidden=!1,G.favPickerQuery=``;let t=rn();if(t.length===0||e.openPicker){G.activeFavKey=t[0]?.key??null,dm();return}G.favPickerOpen=!1;let n=(e.favKey&&t.some(t=>t.key===e.favKey)?e.favKey:null)||(G.activeFavKey&&t.some(e=>e.key===G.activeFavKey)?G.activeFavKey:null)||t[0].key;G.activeFavKey=n,em(),ah(n)}function ch(e,t){for(let n=t.length-1;n>=0;n--){let r=t[n];if(r.el&&(r.el===e||r.el.contains(e)))return r.kind===`anchor-sub`?{outline:t.slice(0,n).reverse().find(e=>e.kind!==`anchor-sub`)?.label||r.label,subOutline:r.label}:{outline:r.label,subOutline:``}}for(let n=t.length-1;n>=0;n--){let r=t[n];if(r.el&&r.kind!==`anchor-top`&&r.el.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_FOLLOWING)return r.kind===`anchor-sub`?{outline:t.slice(0,n).reverse().find(e=>e.kind!==`anchor-sub`)?.label||r.label,subOutline:r.label}:{outline:r.label,subOutline:``}}return{outline:t[0]?.label||``,subOutline:``}}function lh(){let e=K(`st-ui-settings`),t=document.createElement(`div`);ec(t,{});let n=[{moduleId:`st-ui-settings`,moduleTitle:e.title,moduleIcon:e.icon,outlineTitle:e.title,subOutlineTitle:``,title:e.title,desc:ic[`st-ui-settings`]||``,level:`module`,targetId:``,targetText:e.title,outlineText:``}];for(let r of t.querySelectorAll(`.st-set-card`)){let t=nd(r,``);t&&n.push({moduleId:`st-ui-settings`,moduleTitle:e.title,moduleIcon:e.icon,outlineTitle:t,subOutlineTitle:``,title:t,desc:X(r.querySelector(`.st-set-card-desc`),80),level:`outline`,targetId:``,targetText:t,outlineText:t});let i=``;for(let a of r.querySelectorAll(`.st-set-subhead, .st-set-row`)){if(a.classList.contains(`st-set-subhead`)){(i=X(a,40))&&n.push({moduleId:`st-ui-settings`,moduleTitle:e.title,moduleIcon:e.icon,outlineTitle:t,subOutlineTitle:i,title:i,desc:`${e.title} · ${t}`,level:`sub-outline`,targetId:``,targetText:i,outlineText:i});continue}let r=X(a.querySelector(`.st-set-row-t`),48),o=X(a.querySelector(`.st-set-row-s`),90)||String(a.querySelector(`.st-set-info-btn`)?.dataset?.infoTip||``).trim();r&&n.push({moduleId:`st-ui-settings`,moduleTitle:e.title,moduleIcon:e.icon,outlineTitle:t,subOutlineTitle:i,title:r,desc:o,level:`setting`,targetId:``,targetText:r,outlineText:i||t,sheetId:a.dataset?.setSheet||``})}}for(let t of ds())n.push({moduleId:`st-ui-settings`,moduleTitle:e.title,moduleIcon:e.icon,outlineTitle:t.cardTitle||``,subOutlineTitle:t.subOutlineTitle||``,title:t.title,desc:t.desc||``,level:`setting`,targetId:``,targetText:t.title,outlineText:t.subOutlineTitle||t.cardTitle||``,sheetId:t.sheetId||``});return n}function uh(e){let t=K(e),n=[{moduleId:e,moduleTitle:t.title,moduleIcon:t.icon,outlineTitle:t.title,subOutlineTitle:``,title:t.title,desc:ic[e]||``,level:`module`,targetId:``,targetText:t.title,outlineText:``}],r=document.getElementById(e)?.querySelector(`:scope > .drawer-content`);if(!k(r))return n;let i=globalThis.__TAURITAVERN_PANEL_RUNTIME__,a=r.dataset?.ttRuntimeSlotId,o=!!(r.isConnected&&a&&i&&G.hosted?.drawerId!==e&&!r.classList.contains(`openDrawer`));if(o)try{i.setVisible?.(a,!0),i.reconcile?.()}catch{}try{let i=rf(e,r,t.mode,!1),a=new Set,o=e=>{let t=`${e.level}::${e.title.toLowerCase()}::${e.outlineTitle.toLowerCase()}`;a.has(t)||(a.add(t),n.push(e))};for(let n of i){if(!n.label||n.id===`__top__`)continue;let r=ch(n.el,i),a=n.kind===`anchor-sub`;o({moduleId:e,moduleTitle:t.title,moduleIcon:t.icon,outlineTitle:a?r.outline||t.title:n.label,subOutlineTitle:a?n.label:``,title:n.label,desc:a?`${t.title} · ${r.outline}`:t.title,level:a?`sub-outline`:`outline`,targetId:n.el?.id||``,targetText:n.label,outlineText:n.label})}let s=r.querySelectorAll(`label.checkbox_label, label[for], .range-block-title, .inline-drawer-toggle, h3, h4, summary, select[id], .menu_button[id], button[id], input[placeholder]`);for(let n of s){if(!k(n)||du(n)||n.closest(`.popup, dialog`))continue;let a=``,s=n.id||``;if(O(n,`SELECT`)){let e=n.getAttribute(`aria-labelledby`),t=e?document.getElementById(e):null;a=t?X(t,48):n.getAttribute(`title`)||``}else O(n,`INPUT`)?a=n.getAttribute(`placeholder`)||n.getAttribute(`aria-label`)||n.getAttribute(`title`)||``:(a=X(n,48),!s&&O(n,`LABEL`)&&n.htmlFor&&(s=n.htmlFor));if(!(a=String(a||``).trim())||a.length<2||/^[\d\s.%+\-/*]+$/.test(a))continue;let c=ch(n,i),l=O(n,`LABEL`)&&n.htmlFor?r.querySelector(`[data-for="${CSS.escape(n.htmlFor)}"]`):null,u=l?X(l,90):``;o({moduleId:e,moduleTitle:t.title,moduleIcon:t.icon,outlineTitle:c.outline||t.title,subOutlineTitle:c.subOutline||``,title:a,desc:u,level:`setting`,targetId:s,targetText:a,outlineText:c.subOutline||c.outline||``})}}finally{if(o)try{i.setVisible?.(a,!1),i.reconcile?.()}catch{}}return n}function dh(){let e=[],t=ul();for(let n of t){if(n.id===`st-ws-favorites`)continue;if(lc.has(n.id)){e.push(...lc.get(n.id));continue}let t;n.id===`worldinfo`?(t=[{moduleId:`worldinfo`,moduleTitle:n.title,moduleIcon:n.icon,outlineTitle:n.title,subOutlineTitle:``,title:n.title,desc:ic.worldinfo,level:`module`,targetId:``,targetText:n.title,outlineText:``}],document.getElementById(`WI-SP-button`)&&t.push(...uh(`WI-SP-button`))):t=n.id===`st-ui-settings`?lh():uh(n.id),lc.set(n.id,t),e.push(...t)}return e}function eg(e,t=12){let n=String(e??``).trim().toLowerCase();if(!n)return[];let r=n.split(/\s+/).filter(Boolean);if(r.length===0)return[];let i=dh(),a=[],o=new Set;for(let e of i){let t=e.title.toLowerCase(),i=`${e.outlineTitle} ${e.subOutlineTitle}`.toLowerCase(),s=e.moduleTitle.toLowerCase(),c=`${t} ${i} ${s} ${(e.desc||``).toLowerCase()}`;if(!r.every(e=>c.includes(e)))continue;let l=`${e.moduleId}::${t}::${e.outlineTitle.toLowerCase()}`;if(o.has(l))continue;o.add(l);let u=0;t===n?u+=160:t.startsWith(n)?u+=110:t.includes(n)?u+=80:r.every(e=>t.includes(e))?u+=55:i.includes(n)||s.includes(n)?u+=35:u+=15,e.level===`module`?u+=28:e.level===`outline`?u+=20:e.level===`sub-outline`&&(u+=14),a.push({item:e,score:u})}return a.sort((e,t)=>t.score-e.score||e.item.title.length-t.item.title.length),a.slice(0,t).map(e=>e.item)}function tg(e,t){if(!t||!e)return null;if(t.targetId){let n=document.getElementById(t.targetId);if(n&&e.contains(n))return n}let n=String(t.targetText||``).trim().toLowerCase();if(!n)return null;let r=e.querySelectorAll(`.st-set-row, .st-set-card-h, .st-set-subhead, .inline-drawer-toggle, .standoutHeader, .title_restorable, h3, h4, summary, label.checkbox_label, label[for], .range-block-title, .menu_button, button, select[aria-labelledby]`),i=null;for(let e of r){if(!k(e)||du(e))continue;let t=(e.classList.contains(`st-set-row`)?X(e.querySelector(`.st-set-row-t`),60):X(e,60)).toLowerCase();if(t){if(t===n)return e;!i&&t.includes(n)&&(i=e)}}return i}function ng(e){if(!G.mounted||!G.els?.stage||!e)return!1;let t=G.els.stage,n=G.hosted?.node;if(n?.id===`AdvancedFormatting`&&n.classList.contains(`st-ws-mode-tt-assistant`)&&(String(e.outlineText||e.targetText).includes(`应用助手`)||(sf(n,!1),Z(n,G.activeModule),rp())),e.level===`outline`||e.level===`sub-outline`){let t=String(e.targetText||e.outlineText||``).toLowerCase(),n=G.subItems.find(e=>e.label.toLowerCase()===t)||G.subItems.find(e=>e.label.toLowerCase().includes(t));if(n)return cf(n.id),!0}let r=e.sheetId?t.querySelector(`[data-set-sheet="${CSS.escape(e.sheetId)}"]`):null;if(r||(r=tg(t,e)),!r&&e.outlineText){let t=G.subItems.find(t=>t.label.toLowerCase()===e.outlineText.toLowerCase());if(t)return cf(t.id),e.sheetId&&us(e.sheetId),!0}if(!r)return!1;iu(r);let i=Y(r.closest(`.st-set-row, .range-block, .inline-drawer-toggle, .title_restorable, .standoutHeader`)||r),a=G.subItems.find(e=>e.el&&(e.el===i||e.el.contains(i)))||G.subItems.find(t=>e.outlineText&&t.label.toLowerCase()===e.outlineText.toLowerCase())||G.subItems[0];eu()===`paged`&&a&&au(a.id),a&&of(a.id,{scrollSidebar:!0,scrollMobTabs:!0}),q(),G.scrollSpyLockUntil=Date.now()+650;let o=t.getBoundingClientRect(),s=ed(i),c=Math.max(0,t.scrollTop+(s.top-o.top)-24);return t.scrollTo({top:c,behavior:`smooth`}),i.classList.remove(`st-ws-anchor-flash`),i.offsetWidth,i.classList.add(`st-ws-anchor-flash`),window.setTimeout(()=>i?.classList?.remove(`st-ws-anchor-flash`),1100),e.sheetId&&window.setTimeout(()=>us(e.sheetId),120),!0}function rg(){if(document.body.classList.contains(`st-shelf-open`))return``;let e=tt();if(!e)return``;let t=Number(e.characterId),n=Number.isInteger(t)&&t>=0?e.characters?.[t]:null,r=String(n?.data?.extensions?.world??``).trim();if(r)return r;let i=String(e.chatMetadata?.world_info??``).trim();if(i)return i;let a=n?.avatar?String(n.avatar).replace(/\.[^.]+$/,``):``,o=e.worldInfo?.charLore;if(a&&Array.isArray(o)){let e=o.find(e=>e?.name===a),t=Array.isArray(e?.extraBooks)?String(e.extraBooks[0]??``).trim():``;if(t)return t}return``}function ig(e,t={}){if(!G.mounted||e!==`st-ws-favorites`&&e!==`worldinfo`&&e!==`st-ui-settings`&&!u.has(e))return;if(G.activeModule===e&&!t.forceOpen&&!t.bookName&&!t.target&&!t.favKey&&!t.focusKey){sg();return}if($(),oa(),B(),G.organizing=!1,G.hiddenSecOpen=!1,G.favPickerOpen=!1,e===`WI-SP-button`){if(rd(),document.body.classList.add(`st-ws-open`),a(),ol(),G.root.classList.add(`is-open`),G.root.setAttribute(`aria-hidden`,`false`),ag(t),t.focusKey){let e=G.subItems.find(e=>e.key===t.focusKey);e&&cf(e.id)}else t.target&&window.setTimeout(()=>ng(t.target),40);return}rd(),G.activeModule=e;let n=K(e);if(G.els.modTitle.textContent=n.title,G.els.subTitle.textContent=n.title,G.els.subSearch.value=``,G.subQuery=``,ou(!1),document.body.classList.add(`st-ws-open`),a(),ol(),G.root.classList.add(`is-open`),G.root.setAttribute(`aria-hidden`,`false`),e===`st-ws-favorites`)sh(t),Q(cp(m,t));else if(e===`worldinfo`){G.els.subCol.hidden=!0,G.els.subToggle&&(G.els.subToggle.hidden=!0),G.els.mobTabsWrap&&(G.els.mobTabsWrap.hidden=!0),G.els.layoutToggle&&(G.els.layoutToggle.hidden=!0),G.els.head.classList.remove(`has-mob-tabs`),Q(!1),G.els.head.hidden=!0,G.els.stage.classList.add(`is-worldinfo`);let e=t.bookName||rg();G.onMountWorldInfo?.(G.els.stage,{bookName:e,onOpenLegacy:()=>ag(),onClose:()=>sg()})}else if(e===`st-ui-settings`){Q(!1),G.els.head.hidden=!1,G.els.stage.classList.add(`is-custom`);let e=({preserveScroll:e=!1}={})=>{e&&(G.scrollSpyLockUntil=Math.max(G.scrollSpyLockUntil,Date.now()+200));let t=G.activeSubId;G.subItems=_(`st-ui-settings`,nf(G.els.stage)),ep(),G.activeSubId=G.subItems.some(e=>e.id===t)?t:G.subItems.find(e=>!e.hidden&&!e.groupHidden)?.id??G.subItems[0]?.id??null,tm(),au(G.activeSubId)};ec(G.els.stage,{onSkinChange:()=>G.onSkinChange?.(),onRerender:e,onClearLocalCache:el,onOpenModule:e=>ig(e,{forceOpen:!0})}),e(),G.els.stage.scrollTop=0,Q(cp(`st-ui-settings`,t))}else Q(!1),G.els.head.hidden=!1,og(e,n.mode),Q(cp(e,t));if(op(),q(),t.focusKey&&e!==`worldinfo`&&e!==`st-ws-favorites`){let e=G.subItems.find(e=>e.key===t.focusKey);e&&window.setTimeout(()=>cf(e.id),20)}else t.target&&e!==`worldinfo`&&e!==`st-ws-favorites`&&window.setTimeout(()=>ng(t.target),30);G.onStateChange?.(G.activeModule)}function ag(e={}){rd(),G.activeModule=`WI-SP-button`,G.els.head.hidden=!1,G.els.modTitle.textContent=`世界书 · 全局设置`,G.els.subTitle.textContent=`世界书 · 全局设置`,og(`WI-SP-button`,`generic`),Q(cp(`WI-SP-button`,e)),ne(),op(),G.onStateChange?.(`worldinfo`)}function og(e,t){let n=document.getElementById(e),r=n?.querySelector(`:scope > .drawer-content`),i=n?.querySelector(`:scope > .drawer-toggle .drawer-icon`);if(!r)return;let a=r.classList.contains(`pinnedOpen`);G.hosted={drawerId:e,node:r,origParent:r.parentElement,origNextSibling:r.nextSibling,iconEl:i,wasPinned:a,mode:t},G.els.stage.appendChild(r),r.classList.add(`pinnedOpen`,`st-ws-hosted`),cl(r,!0),sl(r,!0),i&&(i.classList.remove(`closedIcon`),i.classList.add(`openIcon`));let o=[];t===`extensions`?(r.classList.add(`st-ws-mode-ext`),Z(r,G.activeModule),o=dd(r),ip(r)):t===`user-settings`?(r.classList.add(`st-ws-mode-user-settings`),Z(r,G.activeModule),o=cd(r)):t===`formatting`?(r.querySelector(`:scope > #tt-assistant`)?sf(r,!0):(r.classList.add(`st-ws-mode-formatting`),Z(r,G.activeModule)),o=ld(r)):t===`ai-config`?(r.classList.add(`st-ws-mode-ai-config`),Z(r,G.activeModule),o=ud(r)):t===`generic`?(r.classList.add(`st-ws-mode-flat`),Z(r,G.activeModule),o=tf(r,K(G.activeModule).title)):(r.classList.add(`st-ws-mode-flat`),o=[]),G.subItems=_(G.activeModule,o),ep(),G.activeSubId=G.subItems.find(e=>!e.hidden&&!e.groupHidden)?.id??G.subItems[0]?.id??null,tm(),au(G.activeSubId),q(),G.els.stage.scrollTop=0,lc.delete(G.activeModule),r.id===`right-nav-panel`&&r.querySelector(`#rm_print_characters_block`)?.dispatchEvent(new Event(`scroll`))}function sg(){G.mounted&&G.activeModule&&($(),G.organizing=!1,Q(!1),da(),oa(),B(),ou(!1),rd(),G.activeModule=null,document.body.classList.remove(`st-ws-open`),a(),G.root.classList.remove(`is-open`),G.root.setAttribute(`aria-hidden`,`true`),G.onStateChange?.(null))}function cg(){return G.activeModule}function lg(){return!!G.activeModule}function ug(){return!G.mounted||!G.activeModule?!1:G.ctxMenuEl?($(),!0):eo()?!0:G.els?.mobMoreMenu&&!G.els.mobMoreMenu.hidden?(ou(!1),!0):G.root?.classList.contains(`is-sub-drawer-open`)?G.organizing?(lp(!1),!0):(Q(!1),!0):(G.activeModule===`worldinfo`&&e()||sg(),!0)}function dg(e,t){let n=e=>{let t=Math.max(176,Math.min(380,Math.round(e)));return G.root&&G.root.style.setProperty(`--st-ws-sub-w`,`${t}px`),t};n(E().wsSubWidth),e.addEventListener(`pointerdown`,r=>{r.preventDefault(),e.classList.add(`is-dragging`),e.setPointerCapture?.(r.pointerId);let i=t.getBoundingClientRect().left,a=E().wsSubWidth,o=e=>{a=n(e.clientX-i)},s=()=>{e.classList.remove(`is-dragging`),window.removeEventListener(`pointermove`,o),window.removeEventListener(`pointerup`,s),A(`wsSubWidth`,a)};window.addEventListener(`pointermove`,o),window.addEventListener(`pointerup`,s)})}function e_({onStateChange:e,onMountWorldInfo:t,onUnmountWorldInfo:r,onSkinChange:a,getQuickTools:o,triggerQuickTool:c}={}){if(G.mounted||document.getElementById(tc))return;G.mounted=!0,!lt()||oc||sc||(sc=i(()=>import(`/scripts/drawers.js`).then(e=>{oc=e}),[],import.meta.url).catch(()=>{})),ol(),window.addEventListener(`tt-window-changed`,ol),window.addEventListener(`resize`,ol,{passive:!0}),G.onStateChange=e??null,G.onMountWorldInfo=t??null,G.onUnmountWorldInfo=r??null,G.onSkinChange=a??null,G.getQuickTools=o??null,G.triggerQuickTool=c??null;let l=document.createElement(`div`);l.id=tc,l.className=`st-shell-root`,l.setAttribute(`aria-hidden`,`true`),l.innerHTML=`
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
        </div>`,document.body.appendChild(l),G.root=l,G.els={modalRail:l.querySelector(`.st-ws-mrail`),subCol:l.querySelector(`.st-ws-sub`),subVeil:l.querySelector(`.st-ws-sub-veil`),subToggle:l.querySelector(`.st-ws-sub-toggle`),modTitle:l.querySelector(`.st-ws-mod-title`),favAddBtn:l.querySelector(`.st-ws-fav-add-btn`),orgBtn:l.querySelector(`.st-ws-org-btn:not(.st-ws-fav-add-btn)`),orgBar:l.querySelector(`.st-ws-org-bar`),orgHint:l.querySelector(`.st-ws-org-hint`),orgReset:l.querySelector(`.st-ws-org-reset`),subSearch:l.querySelector(`.st-ws-sub-search`),subList:l.querySelector(`.st-ws-sub-list`),head:l.querySelector(`.st-ws-head`),subTitle:l.querySelector(`.st-ws-sub-title`),mobTabsWrap:l.querySelector(`.st-ws-mob-tabs-wrap`),mobTabs:l.querySelector(`.st-ws-mob-tabs`),layoutToggle:l.querySelector(`.st-ws-layout-btn`),expandToggle:l.querySelector(`.st-ws-expand-btn`),mobMoreWrap:l.querySelector(`.st-ws-mob-more-wrap`),mobMoreBtn:l.querySelector(`.st-ws-mob-more-btn`),mobMoreMenu:l.querySelector(`.st-ws-mob-more-menu`),mobMoreLayout:l.querySelector(`.st-ws-mob-layout-item`),mobMoreExpand:l.querySelector(`.st-ws-mob-expand-item`),closeBtn:l.querySelector(`.st-ws-close-btn`),stage:l.querySelector(`.st-ws-stage`)},dg(l.querySelector(`.st-ws-sub-resizer`),G.els.subCol),l.querySelector(`.st-ws-backdrop`).addEventListener(`click`,()=>sg()),G.els.closeBtn?.addEventListener(`click`,()=>sg()),G.els.expandToggle?.addEventListener(`click`,()=>uu()),G.els.mobMoreBtn?.addEventListener(`click`,e=>{e.stopPropagation(),ou(!!G.els.mobMoreMenu?.hidden)}),G.els.mobMoreLayout?.addEventListener(`click`,()=>{let e=eu()===`paged`?`scroll`:`paged`;ou(!1),A(`wsLayoutMode`,e)}),G.els.mobMoreExpand?.addEventListener(`click`,()=>{ou(!1),uu()}),G.outsidePointerHandler=e=>{!G.ctxMenuEl||it(e.target)&&G.ctxMenuEl.contains(e.target)||$(),G.els?.mobMoreMenu&&!G.els.mobMoreMenu.hidden&&(it(e.target)&&G.els.mobMoreWrap?.contains(e.target)||ou(!1))},document.addEventListener(`pointerdown`,G.outsidePointerHandler,{passive:!0}),G.els.subToggle.addEventListener(`click`,()=>{Q(!G.root.classList.contains(`is-sub-drawer-open`))}),G.els.favAddBtn?.addEventListener(`click`,()=>{G.activeModule===`st-ws-favorites`&&(G.favPickerOpen&&n()>0?(ah(G.activeFavKey||rn()[0]?.key),em()):(G.favPickerQuery=``,dm(),sp()&&Q(!1)))}),G.els.orgBtn?.addEventListener(`click`,()=>{lp(!G.organizing)}),G.els.orgReset?.addEventListener(`click`,()=>{if(G.activeModule&&G.activeModule!==`st-ws-favorites`){for(let e of G.subItems)e.hidden&&tp(e);ee(G.activeModule),G.hiddenSecOpen=!1,np({preserveScroll:!1})}}),l.querySelector(`[data-act="close-sub"]`)?.addEventListener(`click`,()=>Q(!1)),G.els.subVeil.addEventListener(`click`,()=>Q(!1)),G.unbindSwipe?.(),G.unbindSwipe=tn(l.querySelector(`.st-ws-shell`),{maxWidth:768,extraExcludeSelector:`.st-ws-sub.is-organizing .st-ws-sub-list`,isOpen:()=>!!G.root?.classList.contains(`is-sub-drawer-open`),canOpen:()=>lg()&&!(!G.els?.subCol||G.els.subCol.hidden)&&!document.querySelector(`#st-settings-confirm-modal.is-open, #st-settings-sheet-modal.is-open`),canClose:()=>lg(),onOpen:()=>Q(!0),onClose:()=>Q(!1)}),G.els.modalRail.addEventListener(`click`,e=>{let t=e.target.closest(`[data-ws-mod]`);t&&ig(t.dataset.wsMod,{forceOpen:!0})}),G.els.subList.addEventListener(`click`,e=>{if(Date.now()<G.suppressSubClickUntil)return;$();let t=e.target.closest(`[data-act]`);if(t){let e=t.dataset.act;if(e===`toggle-fav`){nm(t.dataset.subId);return}if(e===`toggle-hide`){rm(t.dataset.subId);return}if(e===`remove-fav`){oh(t.dataset.favKey);return}if(e===`toggle-hidden-sec`){G.hiddenSecOpen=!G.hiddenSecOpen,tm();return}}let n=e.target.closest(`.st-ws-sub-item[data-fav-key]`);if(n){ah(n.dataset.favKey),Q(!1);return}let r=e.target.closest(`.st-ws-sub-item[data-sub-id]`);r&&(cf(r.dataset.subId),Q(!1))}),G.els.subList.addEventListener(`contextmenu`,e=>{let t=e.target.closest(`.st-ws-sub-row`);t&&!t.classList.contains(`is-pinned`)&&(e.preventDefault(),sm(t,e.clientX,e.clientY))}),G.els.subList.addEventListener(`scroll`,$,{passive:!0}),cm(G.els.subList),G.els.mobTabs?.addEventListener(`click`,e=>{let t=e.target.closest(`[data-fav-key]`);if(t){ah(t.dataset.favKey);return}let n=e.target.closest(`[data-sub-id]`);n&&cf(n.dataset.subId)}),G.els.layoutToggle?.addEventListener(`click`,()=>{let e=eu()===`paged`?`scroll`:`paged`;A(`wsLayoutMode`,e)}),G.els.subSearch.addEventListener(`input`,()=>{G.subQuery=G.els.subSearch.value,tm()}),G.els.stage.addEventListener(`scroll`,uf,{passive:!0}),G.els.stage.addEventListener(`click`,e=>{let t=e.target.closest(`[data-fp-tab]`);if(t){G.favPickerTab=t.dataset.fpTab,G.favPickerQuery=``,dm();return}let n=e.target.closest(`[data-fp-toggle]`);if(n){try{let e=JSON.parse(n.dataset.fpToggle||`{}`),t=de(e);n.classList.toggle(`is-faved`,t);let r=n.querySelector(`.st-ws-fp-star i`);r&&(r.className=`${t?`fa-solid`:`fa-regular`} fa-star`),op(),em()}catch{}return}let r=e.target.closest(`[data-act="fav-run-tool"]`);if(r){G.triggerQuickTool?.(r.dataset.toolSrc||``,r.dataset.toolKey||``,r.dataset.toolLabel||``)||globalThis.toastr?.info?.(`当前未找到该快捷工具，请确认对应扩展已启用`);return}let i=e.target.closest(`[data-fav-jump]`);if(i){ig(i.dataset.favJump,{forceOpen:!0});return}let a=e.target.closest(`[data-act="fav-goto-mod"]`);if(a){ig(a.dataset.modId,{forceOpen:!0,focusKey:a.dataset.itemKey||``});return}let o=e.target.closest(`[data-act="remove-fav"]`);if(o){oh(o.dataset.favKey);return}let s=e.target.closest(`.st-ws-sec-collapsed`);if(s){s.classList.remove(`st-ws-sec-collapsed`);return}G.activeModule===`rightNavHolder`&&e.target.closest(`.character_select, .group_select, #rm_button_back_from_create`)&&ap();let c=e.target.closest(`.inline-drawer-toggle`);if(!c||!G.hosted?.node)return;let l=c.closest(`.inline-drawer`);if(!k(l))return;let u=l.dataset.btuDrawerKey;window.setTimeout(()=>{if(!l.isConnected||(q(),!u))return;let e=rl(l),t=uc();e?Object.hasOwn(t,u)&&(delete t[u],dc()):(t[u]=!0,dc())},45)}),G.els.stage.addEventListener(`toggle`,e=>{O(e.target,`DETAILS`)&&q()},!0),G.els.stage.addEventListener(`change`,e=>{G.hosted&&O(e.target,`SELECT`)&&ap()});let u=eu(),d=E().showWorkspaceFavorites!==!1;G.unsubPrefs=s(e=>{G.root&&Number.isFinite(e.wsSubWidth)&&G.root.style.setProperty(`--st-ws-sub-w`,`${e.wsSubWidth}px`);let t=e.showWorkspaceFavorites!==!1;t!==d&&(d=t,lg()&&(op(),!t&&G.activeModule===`st-ws-favorites`&&ig(`st-ui-settings`,{forceOpen:!0})));let n=e.wsLayoutMode===`paged`?`paged`:`scroll`;if(n!==u&&(u=n,lg()&&G.activeModule!==`worldinfo`)){if(cu(),au(G.activeSubId),n===`scroll`&&G.activeSubId){let e=G.subItems.find(e=>e.id===G.activeSubId);if(k(e?.el)&&e.el!==G.hosted?.node){let t=G.els.stage;t.scrollTop=Math.max(0,t.scrollTop+(e.el.getBoundingClientRect().top-t.getBoundingClientRect().top)-14)}}else n===`paged`&&(G.els.stage.scrollTop=0)}}),G.escHandler=e=>{if(e.key===`Escape`&&lg()){if(G.ctxMenuEl){$();return}if(eo()||document.querySelector(`dialog[open], .popup[open]`))return;if(G.els?.mobMoreMenu&&!G.els.mobMoreMenu.hidden){ou(!1);return}if(G.organizing){lp(!1);return}sg()}},document.addEventListener(`keydown`,G.escHandler)}function t_(){$(),window.removeEventListener(`tt-window-changed`,ol),window.removeEventListener(`resize`,ol),G.outsidePointerHandler&&(document.removeEventListener(`pointerdown`,G.outsidePointerHandler),G.outsidePointerHandler=null),G.escHandler&&(document.removeEventListener(`keydown`,G.escHandler),G.escHandler=null),G.unsubPrefs?.(),G.unsubPrefs=null,G.unbindSwipe?.(),G.unbindSwipe=null,da(),oa(),B(),U?.remove(),U=null,H?.remove(),H=null,R?.remove(),R=null,document.body.classList.remove(`st-mob-fullscreen`),sg(),G.root?.remove(),G.root=null,G.els=null,G.mounted=!1}export{u as BUILTIN_DRAWER_IDS,m as FAVORITES_MODULE_ID,sg as closeWorkspace,ng as focusWorkspaceTarget,cg as getActiveWorkspaceModule,n as getFavoritesCount,ug as handleWorkspaceBack,lg as isWorkspaceOpen,e_ as mountWorkspace,oe as onFavoritesChange,ig as openWorkspace,eg as searchWorkspaceEntries,t_ as unmountWorkspace};