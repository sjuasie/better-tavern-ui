var e=`st-paper-fx`,t=new URL(new URL(`../desk-base.webp`,import.meta.url).href,``+import.meta.url).href,n=new URL(new URL(`../desk-props.webp`,import.meta.url).href,``+import.meta.url).href,r=new URL(new URL(`../desk-curtain.webp`,import.meta.url).href,``+import.meta.url).href,i=new URL(new URL(`../desk-chimes.webp`,import.meta.url).href,``+import.meta.url).href;function a(a,o={}){let s=function(){let a=document.getElementById(e);return a instanceof HTMLElement||(a=document.createElement(`div`),a.id=e,a.setAttribute(`aria-hidden`,`true`),a.innerHTML=`
        <div class="st-pp-stage">
            <img class="st-pp-layer st-pp-base" src="${t}" alt="" decoding="async" draggable="false" />
            <div class="st-pp-sunlight"></div>
            <img class="st-pp-layer st-pp-props" src="${n}" alt="" decoding="async" draggable="false" />
            <img class="st-pp-layer st-pp-curtain st-pp-curtain-l" src="${r}" alt="" decoding="async" draggable="false" />
            <img class="st-pp-layer st-pp-curtain st-pp-curtain-r" src="${r}" alt="" decoding="async" draggable="false" />
            <img class="st-pp-layer st-pp-chime st-pp-chime-l" src="${i}" alt="" decoding="async" draggable="false" />
            <img class="st-pp-layer st-pp-chime st-pp-chime-r" src="${i}" alt="" decoding="async" draggable="false" />
        </div>
    `,document.body.appendChild(a)),a}(),c=o||{},l=!1,u=()=>{let e=c.options||{},t=e.breeze!==!1,n=String(e.backdrop||`desk`),r=c.fxLevel===`static`||!!c.reducedMotion,i=n===`desk`;s.classList.toggle(`is-active`,i),s.classList.toggle(`is-no-breeze`,!t),s.classList.toggle(`is-static`,r),s.classList.toggle(`is-paused`,l||r||!t)};return u(),{update(e){c=e||{},u()},setPaused(e){l=!!e,u()},destroy(){document.getElementById(e)?.remove()}}}export{a as mountPaperFx};