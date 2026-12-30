import{S as e,Tt as t,b as n,jt as r,ln as i,n as a,t as o,x as s}from"../index.js";var c=`st-onboarding-modal`,l={open:!1,step:0,overlayEl:null,onDoneCb:null};function u(e,t){if(typeof e?.getPreview==`function`){let n=e.getPreview(t);if(n&&typeof n==`object`)return n}return e?.preview||{bg:`#232630`,card:`#2e3240`,accent:`#4e94ff`,style:`flat`}}function d(){let r=l.overlayEl;if(!r)return;let a=t(),o=n(),c=s(a.skin),d=!!c?.capabilities?.reader,f=l.step,p=``;if(f===0)p=`
            <div class="st-ob-hero">
                <div class="st-ob-badge"><i class="fa-solid fa-sparkles" aria-hidden="true"></i> 欢迎体验</div>
                <h2 class="st-ob-title">欢迎使用 BetterTavern UI</h2>
                <p class="st-ob-lead">全新设计的书架、世界书与阅读界面，先挑一个喜欢的风格吧。</p>
            </div>
            <div class="st-ob-features">
                <div class="st-ob-feat">
                    <span class="st-ob-feat-ico"><i class="fa-solid fa-book-open"></i></span>
                    <div>
                        <strong>流畅管理角色卡</strong>
                        <span>轻松管理大量角色卡，支持多种视图、标签筛选与存档直达</span>
                    </div>
                </div>
                <div class="st-ob-feat">
                    <span class="st-ob-feat-ico"><i class="fa-solid fa-palette"></i></span>
                    <div>
                        <strong>多款内置主题</strong>
                        <span>一键切换界面风格与配色，书架与聊天页轻松统一</span>
                    </div>
                </div>
                <div class="st-ob-feat">
                    <span class="st-ob-feat-ico"><i class="fa-solid fa-sliders"></i></span>
                    <div>
                        <strong>舒适阅读体验</strong>
                        <span>工具栏可随心排布与自动隐藏，支持划词高亮和笔记</span>
                    </div>
                </div>
            </div>`;else if(f===1)p=`
            <div class="st-ob-step-head">
                <h2 class="st-ob-title">挑选界面外观</h2>
                <p class="st-ob-lead">点击即可预览，后续可在「界面设置」中随时调整</p>
            </div>
            <div class="st-ob-skin-grid" role="group" aria-label="挑选界面外观">
                ${o.map(t=>{let n=u(t,e(t,a.skinOptions?.[t.id])),r=!!t.locked,o=!r&&t.id===c?.id,s=n.style||`flat`,l=r?` title="${i(t.lockedReason||`该主题尚未完成，敬请期待`)}" aria-disabled="true"`:``;return`
                            <button type="button" class="st-ob-skin-card${o?` is-active`:``}${r?` is-locked`:``}" data-ob-skin="${i(t.id)}"${l}>
                                <span class="st-skin-preview is-${i(s)}" style="--pv-bg:${i(n.bg||`#232630`)};--pv-card:${i(n.card||`#ffffff`)};--pv-accent:${i(n.accent||`#4e94ff`)}" aria-hidden="true">
                                    <span class="st-skin-pv-bar"></span>
                                    <span class="st-skin-pv-body">
                                        <span class="st-skin-pv-tile"></span>
                                        <span class="st-skin-pv-tile"></span>
                                    </span>
                                </span>
                                <span class="st-ob-skin-meta">
                                    <span class="st-ob-skin-name">${i(t.label)}</span>
                                    ${r?`<i class="fa-solid fa-lock st-ob-skin-lock" aria-hidden="true"></i>`:``}
                                </span>
                            </button>`}).join(``)}
            </div>
            ${d?`<label class="st-ob-toggle-row">
                           <div>
                               <strong>同时应用到聊天阅读页</strong>
                               <span>开启后，聊天页也会切换为相同风格</span>
                           </div>
                           <input type="checkbox" class="st-ob-sync-reader"${a.skinScope===`shell`?``:` checked`}>
                       </label>`:`<p class="st-ob-note">当前主题「${i(c?.label||``)}」仅美化书架与设置页，聊天页保持原有风格。</p>`}`;else{let e=a.fxLevel||`dynamic`;p=`
            <div class="st-ob-step-head">
                <h2 class="st-ob-title">顺手设定操作习惯</h2>
                <p class="st-ob-lead">再确认两项常用习惯，马上就能开始</p>
            </div>
            <div class="st-ob-prefs">
                <div class="st-ob-pref-row">
                    <div>
                        <strong>点击角色卡时</strong>
                        <span>设置点击书架卡片后的默认操作</span>
                    </div>
                    <div class="st-seg">
                        <button type="button" data-ob-click="open"${a.clickAction===`open`?` class="is-active"`:``}>直接进对话</button>
                        <button type="button" data-ob-click="detail"${a.clickAction===`detail`?` class="is-active"`:``}>先看存档详情</button>
                    </div>
                </div>
                <div class="st-ob-pref-row">
                    <div>
                        <strong>书架氛围特效</strong>
                        <span>控制书架背景的雨滴、飘雪等动态效果</span>
                    </div>
                    <div class="st-seg">
                        <button type="button" data-ob-fx="dynamic"${e===`dynamic`?` class="is-active"`:``}>动态特效</button>
                        <button type="button" data-ob-fx="static"${e===`static`?` class="is-active"`:``}>静态氛围</button>
                        <button type="button" data-ob-fx="off"${e===`off`?` class="is-active"`:``}>关闭</button>
                    </div>
                </div>
            </div>`}r.innerHTML=`
        <div class="st-ob-dialog st-shell-root" role="dialog" aria-modal="true" aria-label="BetterTavern UI 快速引导">
            <header class="st-ob-head">
                <div class="st-ob-dots" aria-label="引导进度">
                    ${[0,1,2].map(e=>`<span class="st-ob-dot${e===f?` is-active`:e<f?` is-done`:``}"></span>`).join(``)}
                </div>
                <button type="button" class="st-ob-skip" data-ob-act="skip">跳过引导</button>
            </header>
            <div class="st-ob-body">${p}</div>
            <footer class="st-ob-foot">
                ${f>0?`<button type="button" class="st-btn st-btn-ghost" data-ob-act="prev">上一步</button>`:`<span></span>`}
                <div class="st-ob-foot-right">
                    ${f<2?`<button type="button" class="st-btn st-btn-primary" data-ob-act="next">下一步 <i class="fa-solid fa-arrow-right"></i></button>`:`<button type="button" class="st-btn st-btn-primary" data-ob-act="finish"><i class="fa-solid fa-check"></i> 开始使用</button>`}
                </div>
            </footer>
        </div>`}function f(){r(`onboardingDone`,!0);let e=l.onDoneCb;g(),e?.()}function p(e){let n=e.target;if(!(n instanceof Element))return;if(n===l.overlayEl){f();return}let i=n.closest(`[data-ob-act]`);if(i){let e=i.dataset.obAct;e===`skip`||e===`finish`?f():e===`next`?(l.step=Math.min(2,l.step+1),d()):e===`prev`&&(l.step=Math.max(0,l.step-1),d());return}let c=n.closest(`[data-ob-skin]`);if(c){let e=s(c.dataset.obSkin,{includeLocked:!0});if(e?.locked){globalThis.toastr?.info?.(e.lockedReason||`该主题尚未完成，敬请期待`);return}r(`skin`,c.dataset.obSkin),o({syncNative:!0}),d();return}let u=n.closest(`[data-ob-click]`);if(u){r(`clickAction`,u.dataset.obClick),d();return}let p=n.closest(`[data-ob-fx]`);p&&(r(`fxLevel`,p.dataset.obFx),a(t().skin),d())}function m(e){let t=e.target;t instanceof HTMLInputElement&&t.classList.contains(`st-ob-sync-reader`)&&(r(`skinScope`,t.checked?`all`:`shell`),o({syncNative:!0}))}function h({step:e=0,onDone:t=null}={}){if(l.step=Math.max(0,Math.min(2,Number(e)||0)),l.onDoneCb=typeof t==`function`?t:null,!l.overlayEl||!l.overlayEl.isConnected){document.getElementById(c)?.remove();let e=document.createElement(`div`);e.id=c,e.addEventListener(`click`,p),e.addEventListener(`change`,m),document.body.appendChild(e),l.overlayEl=e}l.open=!0,d()}function g(){l.open=!1,l.onDoneCb=null,l.overlayEl&&(l.overlayEl.remove(),l.overlayEl=null)}function _(){return l.open?(f(),!0):!1}export{g as closeOnboardingModal,_ as handleOnboardingBack,h as openOnboardingModal};