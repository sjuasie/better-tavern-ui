const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./chunks/gl-stage.D050ZO7i.js","./chunks/fast-blur.BjAyr-D7.js"])))=>i.map(i=>d[i]);
var e=function(e,t){return new URL(e,t).href},t={},n={},r=function(e){return e.pathname.endsWith(`.css`)},i=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},a=function(a,o,s){let c=Promise.resolve();if(o&&o.length>0){let a,l=document.querySelector(`meta[property=csp-nonce]`),u=l?.nonce||l?.getAttribute(`nonce`);c=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(o.map(o=>{var c;o=e(o,s);let l=(c=o,import.meta.resolve?new URL(import.meta.resolve(c)):new URL(c,import.meta.url)),d=r(l);return i(t,l.href,()=>{if(a===void 0){a={all:new Set,styles:new Set};let e=document.getElementsByTagName(`link`);for(let t=e.length-1;t>=0;t--){let n=e[t];a.all.add(n.href),n.rel===`stylesheet`&&a.styles.add(n.href)}}let e=d?a.styles:a.all,t=d?n[l.href]:void 0;if(!t&&e.has(l.href))return;let r=document.createElement(`link`);if(r.rel=d?`stylesheet`:`modulepreload`,d||(r.as=`script`),r.crossOrigin=``,r.href=l.href,u&&r.setAttribute(`nonce`,u),t&&delete n[l.href],t?.isConnected?t.replaceWith(r):document.head.appendChild(r),d)return new Promise((e,t)=>{let i=a=>{r.removeEventListener(`load`,i),r.removeEventListener(`error`,i),a.type===`error`?(n[l.href]=r,t(Error(`Unable to preload CSS for ${l}`))):e(a)};r.addEventListener(`load`,i),r.addEventListener(`error`,i)})})}).filter(e=>e!==void 0))}function l(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return c.then(e=>{for(let t of e||[])t.status===`rejected`&&l(t.reason);return a().catch(l)})},o={"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`},s=`http://www.w3.org/1999/xhtml`;function c(e){return String(e??``).replace(/[&<>"']/g,e=>o[e])}function l(e){return typeof e==`object`&&!!e&&typeof e.nodeType==`number`}function u(e){return typeof e==`object`&&!!e&&e.nodeType===1}function d(e){return u(e)&&(e.namespaceURI===s||!e.namespaceURI)}function f(e,t){return d(e)&&e.tagName?.toUpperCase()===t}function p(e){let t=Number(e);if(!Number.isFinite(t)||t<=0)return``;let n=Date.now()-t;if(n<0)return``;let r=Math.floor(n/6e4);if(r<1)return`刚刚`;if(r<60)return`${r} 分钟前`;let i=Math.floor(r/60);if(i<24)return`${i} 小时前`;let a=Math.floor(i/24);if(a<30)return`${a} 天前`;let o=Math.floor(a/30);return o<12?`${o} 个月前`:`${Math.floor(o/12)} 年前`}function m(){try{return globalThis.SillyTavern?.getContext?.()??null}catch{return null}}function h(){return!!(globalThis.__TAURITAVERN__||globalThis.__TAURITAVERN_MAIN_READY__||globalThis.__TAURITAVERN_PANEL_RUNTIME__||document.getElementById(`tauritavern_settings_button`))}var g=new Map;function _(e){let t=String(e??``).trim();if(!t)return 0;let n=Date.now();return g.set(t,n),n}function v(e){let t=String(e??``).trim();return t&&g.get(t)||0}function y(e=m()){if(typeof e?.getRequestHeaders==`function`){let t=e.getRequestHeaders({omitContentType:!0});if(t&&typeof t==`object`){let e={...t};return delete e[`Content-Type`],delete e[`content-type`],e}}return{}}function b(e){if(!e?.avatar)return``;let t=``;try{let n=m();typeof n?.getThumbnailUrl==`function`&&(t=n.getThumbnailUrl(`avatar`,e.avatar))}catch{}t||(t=`/thumbnail?type=avatar&file=${encodeURIComponent(e.avatar)}`);let n=v(e.avatar);return n&&(t+=`${t.includes(`?`)?`&`:`?`}v=${n}`),t}function x(e){if(!e?.avatar)return``;let t=`/characters/${encodeURIComponent(e.avatar)}`,n=v(e.avatar);return n&&(t+=`?t=${n}`),t}var S=new Intl.Collator(`zh`);function C(e){return e?.fav===!0||e?.fav===`true`}function w(e=m()){let t=new Map,n=Array.isArray(e?.tags)?e.tags:[];for(let e=0;e<n.length;e++){let r=n[e];r?.id&&r?.name&&t.set(r.id,r)}return t}function T(e,t=m(),n=null){if(!e?.avatar)return[];let r=n instanceof Map?n:w(t),i=t?.tagMap?.[e.avatar];if(!Array.isArray(i)||i.length===0)return[];let a=[],o=i.length>1?new Set:null;for(let e=0;e<i.length;e++){let t=i[e];if(o){if(o.has(t))continue;o.add(t)}let n=r.get(t);n?.name&&a.push({id:n.id,name:n.name,color:n.color||``})}return a}function E(e){if(!e)return[];let t=Array.isArray(e.data?.tags)?e.data.tags:Array.isArray(e.tags)?e.tags:typeof e.data?.tags==`string`?e.data.tags.split(`,`):typeof e.tags==`string`?e.tags.split(`,`):[],n=[],r=new Set;for(let e of t){let t=String(e??``).trim(),i=t.toLowerCase();t&&!r.has(i)&&i!==`root`&&i!==`tavern`&&(r.add(i),n.push(t))}return n}function D(e){if(e==null||e===``)return 999999;let t=Number(e);return Number.isFinite(t)?t:999999}function ee(e,t=m(),n=null){let r=new Map,i=new Map,a=Array.isArray(t?.tags)?t.tags:[];for(let e=0;e<a.length;e++){let t=a[e];t?.name&&(t.id&&r.set(t.id,t),i.has(t.name)||i.set(t.name,{id:t.id,name:t.name,color:t.color||``,count:0,sortOrder:D(t.sort_order)}))}if(n instanceof Map)for(let[e,t]of n)r.has(e)||r.set(e,t);let o=Array.isArray(e)?e:[],s=t?.tagMap;if(s&&typeof s==`object`)for(let e=0;e<o.length;e++){let t=o[e];if(!t?.avatar)continue;let n=s[t.avatar];if(!Array.isArray(n)||n.length===0)continue;let a=n.length>1?new Set:null;for(let e=0;e<n.length;e++){let t=n[e];if(a){if(a.has(t))continue;a.add(t)}let o=r.get(t);if(!o?.name)continue;let s=i.get(o.name);s?(s.count+=1,!s.color&&o.color&&(s.color=o.color)):i.set(o.name,{id:o.id,name:o.name,color:o.color||``,count:1,sortOrder:999999})}}return[...i.values()].sort((e,t)=>e.sortOrder-t.sortOrder||t.count-e.count||S.compare(e.name,t.name))}async function O(e,{deleteChats:t=!1,onProgress:n}={}){let r=[...new Set((Array.isArray(e)?e:[]).filter(Boolean))];if(r.length===0)return{deleted:[],failed:[]};let i=m();if(!i)throw Error(`酒馆尚未就绪，请刷新后重试`);let o=Array.isArray(i.characters)?i.characters:[],s=new Map;for(let e=0;e<o.length;e++){let t=o[e];t?.avatar&&s.set(t.avatar,{ch:t,idx:e})}let c=i.characterId!==void 0&&i.characterId!==null?Number(i.characterId):-1,l=Number.isInteger(c)&&c>=0?o[c]?.avatar:null;if(l&&r.includes(l))try{let e=await a(()=>import(`/script.js`),[],import.meta.url);typeof e.closeCurrentChat==`function`&&await e.closeCurrentChat()}catch(e){console.warn(`[BetterTavern UI] 删卡前静默关闭当前对话失败:`,e)}let u=typeof i.getRequestHeaders==`function`?i.getRequestHeaders():{"Content-Type":`application/json`},d=[],f=[];for(let e=0;e<r.length;e++){let a=r[e],o=s.get(a)??{ch:{avatar:a,name:a},idx:-1};n?.(e,r.length,o.ch);try{let e=await fetch(`/api/characters/delete`,{method:`POST`,headers:u,body:JSON.stringify({avatar_url:a,delete_chats:!!t}),cache:`no-cache`});if(!e.ok){f.push({avatar:a,error:`请求失败（${e.status}）`});continue}d.push(a),i.tagMap&&Object.hasOwn(i.tagMap,a)&&delete i.tagMap[a];try{localStorage.removeItem(`AlertWI_${a}`),localStorage.removeItem(`AlertRegex_${a}`),localStorage.removeItem(`mediaWarningShown:${a}`)}catch{}if(i.eventSource?.emit&&i.eventTypes?.CHARACTER_DELETED)try{await i.eventSource.emit(i.eventTypes.CHARACTER_DELETED,{id:o.idx,character:o.ch})}catch{}}catch(e){f.push({avatar:a,error:e?.message||String(e)})}}if(d.length>0){try{typeof i.getCharacters==`function`?await i.getCharacters():await(await a(()=>import(`/script.js`),[],import.meta.url)).getCharacters?.()}catch(e){console.warn(`[BetterTavern UI] 删卡后刷新角色列表失败:`,e)}try{i.saveSettingsDebounced?.()}catch{}}return{deleted:d,failed:f}}function k(e){e instanceof HTMLElement&&(e.style.removeProperty(`left`),e.style.removeProperty(`right`),e.style.removeProperty(`top`),e.style.removeProperty(`bottom`),e.style.removeProperty(`transform`),e.style.removeProperty(`max-width`),e.style.removeProperty(`max-height`))}function te(e,t,{align:n=`start`,preferSide:r=`bottom`,gap:i=6,margin:a=8,safeTop:o=8,safeBottom:s=8,maxHeight:c=420,boundsEl:l=null}={}){if(!(e instanceof HTMLElement)||!(t instanceof HTMLElement))return;let u=window.innerWidth||document.documentElement.clientWidth||390,d=window.innerHeight||document.documentElement.clientHeight||780,f=a,p=u-a,m=Math.max(a,o),h=d-Math.max(a,s);if(l instanceof HTMLElement){let e=l.getBoundingClientRect();e.width>0&&e.height>0&&(f=Math.max(f,e.left+a),p=Math.min(p,e.right-a),m=Math.max(m,e.top+a),h=Math.min(h,e.bottom-a))}let g=Math.max(120,Math.floor(p-f)),_=Math.max(120,Math.floor(h-m)),v=Math.min(c,_),y=t.getBoundingClientRect();if(y.width===0&&y.height===0)return;e.style.right=`auto`,e.style.bottom=`auto`,e.style.transform=`none`,e.style.maxWidth=`${g}px`,e.style.maxHeight=`${v}px`,e.style.left=`0px`,e.style.top=`0px`;let b=e.getBoundingClientRect(),x=b.left,S=b.top,C=Math.min(Math.ceil(b.width||0),g),w=Math.min(Math.ceil(b.height||0),v),T;T=n===`end`?y.right-C:n===`center`?y.left+(y.width-C)/2:y.left,T=Math.max(f,Math.min(p-C,T));let E=Math.max(0,h-(y.bottom+i)),D=Math.max(0,y.top-i-m),ee=r===`top`?w<=D||D>=E:w>E&&D>E,O,k;if(ee){O=Math.max(100,Math.min(v,Math.floor(D)));let e=Math.min(w,O);k=Math.max(m,y.top-i-e)}else O=Math.max(100,Math.min(v,Math.floor(E))),k=Math.max(m,Math.min(h-Math.min(w,O),y.bottom+i));e.style.left=`${Math.round(T-x)}px`,e.style.top=`${Math.round(k-S)}px`,e.style.maxHeight=`${O}px`}var ne=`better_tavern_ui`,re=2,ie=`备份​`,ae=`wig_btu_backup`;function oe(e){return e===ie}function se(e){return!e||typeof e!=`object`?!1:e.id===`wig_btu_backup`||e.name===`备份​`}var ce=[`#4f8cff`,`#34c38f`,`#f5a623`,`#ef6461`,`#a855f7`,`#ec4899`,`#06b6d4`,`#84cc16`,`#f97316`,`#64748b`],le=new Set;function ue(){let e=m();return typeof e?.uuidv4==`function`?`wig_${e.uuidv4().slice(0,12)}`:`wig_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,7)}`}function de(e){if(!Array.isArray(e))return[];let t=new Set,n=[];for(let r of e){let e=String(r??``).trim();e&&!t.has(e)&&(t.add(e),n.push(e))}return n}function fe(e,t=0){if(!e||typeof e!=`object`)return null;let n=String(e.name??``).trim();if(!n)return null;let r=String(e.id??``).trim()||ue(),i=String(e.color??``).trim(),a=Number.isFinite(Number(e.sortOrder))?Number(e.sortOrder):t;return{id:r,name:n,color:i,books:de(e.books),sortOrder:a}}function pe({createIfMissing:e=!1}={}){let t=m();if(!t)return null;if(!t.extensionSettings||typeof t.extensionSettings!=`object`){if(!e)return null;t.extensionSettings={}}let n=t.extensionSettings[ne];if(!n||typeof n!=`object`){if(!e)return null;n={version:re,prefs:{},wiGroups:[],lastSession:null,updatedAt:Date.now()},t.extensionSettings[ne]=n}return Array.isArray(n.wiGroups)||(n.wiGroups=[]),n}function me(e,{notify:t=!0}={}){if(e){e.version=re,e.updatedAt=Date.now();try{m()?.saveSettingsDebounced?.()}catch{}t&&xe()}}function he(){let e=m();return!!(e&&e.extensionSettings&&typeof e.extensionSettings==`object`)}function ge(e){if(!e||typeof e!=`object`||Array.isArray(e))return{};let t={};for(let[n,r]of Object.entries(e))if(n===`skinOptions`&&r&&typeof r==`object`&&!Array.isArray(r)){let e={};for(let[t,n]of Object.entries(r))n&&typeof n==`object`&&!Array.isArray(n)&&(e[t]={...n});t[n]=e}else t[n]=Array.isArray(r)?[...r]:r;return t}function _e(){let e=pe({createIfMissing:!1});return!e||!e.prefs||typeof e.prefs!=`object`||Array.isArray(e.prefs)?null:ge(e.prefs)}function ve(e){let t=pe({createIfMissing:!0});return t?(t.prefs=ge(e),me(t,{notify:!1}),!0):!1}function ye(){let e=pe({createIfMissing:!1})?.lastSession;return!e||typeof e!=`object`||!e.avatar?null:{avatar:String(e.avatar),name:String(e.name??``),chat:String(e.chat??``),at:Number(e.at)||0}}function be(e){if(!e?.avatar)return!1;let t=pe({createIfMissing:!0});if(!t)return!1;let n=t.lastSession,r={avatar:String(e.avatar),name:String(e.name??``),chat:String(e.chat??``),at:Number(e.at)||Date.now()};return n&&n.avatar===r.avatar&&n.chat===r.chat&&n.name===r.name||(t.lastSession=r,me(t,{notify:!1})),!0}function xe(){for(let e of[...le])try{e()}catch{}}function Se(e){return le.add(e),()=>le.delete(e)}function Ce(){let e=pe({createIfMissing:!1});if(!e||!Array.isArray(e.wiGroups))return[];let t=[],n=new Set;return e.wiGroups.forEach((e,r)=>{let i=fe(e,r+1);i&&!n.has(i.id)&&(n.add(i.id),t.push(i))}),t.sort((e,t)=>e.sortOrder-t.sortOrder||e.name.localeCompare(t.name,`zh`)),t}function we(e){return e?Ce().find(t=>t.id===e)??null:null}function Te(e,t=Ce()){return e?t.filter(t=>t.books.includes(e)):[]}function Ee(e){let t=pe({createIfMissing:!0});return t?(t.wiGroups=e.map((e,t)=>({id:e.id,name:e.name,color:e.color||``,books:de(e.books),sortOrder:Number.isFinite(Number(e.sortOrder))?Number(e.sortOrder):t+1})),me(t),!0):!1}function et(e,{color:t=``,books:n=[]}={}){let r=String(e??``).trim();if(!r)return null;let i=Ce(),a=i.find(e=>e.name.toLowerCase()===r.toLowerCase());if(a){if(n.length>0){let e=de([...a.books,...n]);e.length!==a.books.length&&(a.books=e,Ee(i))}return{group:a,created:!1}}let o=i.reduce((e,t)=>Math.max(e,Number(t.sortOrder)||0),0),s=t||ce[i.length%ce.length],c={id:ue(),name:r,color:s,books:de(n),sortOrder:o+1};return i.push(c),Ee(i),{group:c,created:!0}}function tt({books:e=[]}={}){let t=Ce(),n=t.find(e=>se(e));if(n){let r=!1;if(n.name!==`备份​`&&(n.name=ie,r=!0),e.length>0){let t=de([...n.books,...e]);t.length!==n.books.length&&(n.books=t,r=!0)}return r&&Ee(t),n}let r=t.reduce((e,t)=>Math.max(e,Number(t.sortOrder)||0),0),i={id:ae,name:ie,color:`#64748b`,books:de(e),sortOrder:r+1};return t.push(i),Ee(t),i}function nt(e,t){let n=String(t??``).trim();if(!e||!n)return{ok:!1,reason:`empty`};let r=Ce(),i=r.find(t=>t.id===e);return i?se(i)?{ok:!1,reason:`protected`}:r.find(t=>t.id!==e&&t.name.toLowerCase()===n.toLowerCase())?{ok:!1,reason:`duplicate`}:(i.name===n||(i.name=n,Ee(r)),{ok:!0,group:i}):{ok:!1,reason:`missing`}}function rt(e,t){let n=new Set((e??[]).filter(Boolean));if(n.size===0)return 0;let r=Ce(),i=0;for(let e of r)n.has(e.id)&&(e.color=String(t??``).trim(),i+=1);return i>0&&Ee(r),i}function it(e){let t=new Set((e??[]).filter(Boolean));if(t.size===0)return 0;let n=Ce(),r=n.filter(e=>se(e)||!t.has(e.id)),i=n.length-r.length;return i>0&&Ee(r),i}function at(e,t){if(!e)return 0;let n=de(t);if(n.length===0)return 0;let r=Ce(),i=r.find(t=>t.id===e);if(!i)return 0;let a=i.books.length;i.books=de([...i.books,...n]);let o=i.books.length-a;return o>0&&Ee(r),o}function ot(e,t){if(!e)return 0;let n=new Set(de(t));if(n.size===0)return 0;let r=Ce(),i=r.find(t=>t.id===e);if(!i)return 0;let a=i.books.length;i.books=i.books.filter(e=>!n.has(e));let o=a-i.books.length;return o>0&&Ee(r),o}function st(e,t){if(!e)return!1;let n=Ce(),r=n.find(t=>t.id===e);if(!r)return!1;let i=de(t);return i.length===r.books.length&&i.every((e,t)=>e===r.books[t])?!1:(r.books=i,Ee(n),!0)}function ct(e,{addGroupIds:t=[],removeGroupIds:n=[]}={}){let r=de(e);if(r.length===0)return!1;let i=new Set((t??[]).filter(Boolean)),a=new Set((n??[]).filter(Boolean));if(i.size===0&&a.size===0)return!1;let o=new Set(r),s=Ce(),c=!1;for(let e of s)if(i.has(e.id)){let t=de([...e.books,...r]);t.length!==e.books.length&&(e.books=t,c=!0)}else if(a.has(e.id)){let t=e.books.filter(e=>!o.has(e));t.length!==e.books.length&&(e.books=t,c=!0)}return c&&Ee(s),c}function lt(e,t){let n=String(e??``).trim(),r=String(t??``).trim();if(!n||!r||n===r)return!1;let i=Ce(),a=!1;for(let e of i)e.books.includes(n)&&(e.books=de(e.books.map(e=>e===n?r:e)),a=!0);return a&&Ee(i),a}function ut(e){let t=new Set(de(e));if(t.size===0)return!1;let n=Ce(),r=!1;for(let e of n){let n=e.books.filter(e=>!t.has(e));n.length!==e.books.length&&(e.books=n,r=!0)}return r&&Ee(n),r}function dt(e,t,n=`before`){let r=new Set((e??[]).filter(Boolean));if(r.size===0||!t||r.has(t))return!1;let i=Ce(),a=i.filter(e=>r.has(e.id));if(a.length===0)return!1;let o=i.filter(e=>!r.has(e.id)),s=o.findIndex(e=>e.id===t);if(s<0)return!1;let c=n===`after`?s+1:s;return o.splice(c,0,...a),o.forEach((e,t)=>{e.sortOrder=t+1}),Ee(o),!0}var ft=new Set([`left`,`right`,`top`,`bottom`]),pt=new Set([`vertical`,`horizontal`]),mt=new Set([`top`,`middle`,`bottom`]),ht=new Set([`left`,`center`,`right`]),gt=new Set([`single`,`dual`]),_t=new Set([`top`,`bottom`,`left`,`right`]),vt=new Set([`double`,`single`,`off`]),yt=[{id:`favorites`,label:`收藏的设置`,shortLabel:`收藏`,icon:`fa-solid fa-star`},{id:`ai-config-button`,label:`AI 响应配置`,shortLabel:`预设`,icon:`fa-solid fa-sliders`},{id:`sys-settings-button`,label:`API 连接`,shortLabel:`API`,icon:`fa-solid fa-plug`},{id:`extensions-settings-button`,label:`扩展程序`,shortLabel:`扩展`,icon:`fa-solid fa-cubes`},{id:`user-settings-button`,label:`用户设置`,shortLabel:`用户设置`,icon:`fa-solid fa-user-cog`},{id:`WI-SP-button`,label:`世界书`,shortLabel:`世界书`,icon:`fa-solid fa-book-atlas`},{id:`st-ui-settings`,label:`界面设置`,shortLabel:`界面设置`,icon:`fa-solid fa-gear`},{id:`advanced-formatting-button`,label:`AI 回复格式化`,shortLabel:`格式化`,icon:`fa-solid fa-font`},{id:`backgrounds-button`,label:`背景图片`,shortLabel:`背景`,icon:`fa-solid fa-panorama`},{id:`persona-management-button`,label:`用户设定`,shortLabel:`人设`,icon:`fa-solid fa-face-smile`},{id:`rightNavHolder`,label:`角色管理`,shortLabel:`角色管理`,icon:`fa-solid fa-address-card`}],bt=new Map(yt.map(e=>[e.id,e])),xt=yt.map(e=>e.id),St=[`advanced-formatting-button`,`backgrounds-button`,`persona-management-button`,`rightNavHolder`];function Ct(e){let t=[],n=new Set;if(Array.isArray(e))for(let r of e)typeof r==`string`&&bt.has(r)&&!n.has(r)&&(n.add(r),t.push(r));for(let e of xt)n.has(e)||(n.add(e),t.push(e));return t}function wt(e){if(!Array.isArray(e))return[...St];let t=[],n=new Set;for(let r of e)typeof r==`string`&&bt.has(r)&&!n.has(r)&&(n.add(r),t.push(r));return t}var Tt={width:390,height:780,topInset:24,bottomInset:0,formTop:710},Et={width:960,height:600,topInset:0,bottomInset:0,sheldLeft:180,sheldRight:780,formTop:536};function A(e,t,n){return Number.isFinite(e)?Math.min(n,Math.max(t,e)):t}function en(e,t,n,r=`left`){let i=e===`horizontal`?`horizontal`:`vertical`,a=mt.has(t)?t:i===`horizontal`?`bottom`:`top`,o=ht.has(n)?n:r;return i===`vertical`?o===`center`&&(o=r===`right`?`right`:`left`):a===`middle`&&(a=`bottom`),{dir:i,v:a,hAlign:o}}function tn(e,t,n=8){return!e||!t?!1:e.x<t.x+t.w+n&&e.x+e.w+n>t.x&&e.y<t.y+t.h+n&&e.y+e.h+n>t.y}function nn({w:e,h:t,dir:n,v:r,hAlign:i,box:a}){let o=Math.max(0,a.maxX-a.minX-e),s=Math.max(0,a.maxY-a.minY-t),c=a.minX;c=n===`vertical`?i===`right`?a.maxX-e:a.minX:i===`right`?a.maxX-e:i===`center`?Math.round(a.minX+o/2):a.minX,c=A(Math.round(c),a.minX,Math.max(a.minX,a.maxX-e));let l=a.minY;return l=n===`horizontal`?r===`top`?a.minY:a.maxY-t:r===`bottom`?a.maxY-t:r===`middle`?Math.round(a.minY+s/2):a.minY,l=A(Math.round(l),a.minY,Math.max(a.minY,a.maxY-t)),{x:c,y:l,w:e,h:t,maxW:Math.max(40,a.maxX-a.minX),maxH:Math.max(60,a.maxY-a.minY)}}function rn(e){return e===`top`?0:e===`middle`?1:2}function an(e={},t={},n={}){let r=Math.max(260,Math.round(Number(t.width)||Tt.width)),i=Math.max(320,Math.round(Number(t.height)||Tt.height)),a=A(Math.round(Number(t.topInset)||0),0,80),o=A(Math.round(Number(t.bottomInset)||0),0,64),s=Number(t.formTop),c=i-o-12,l=Number.isFinite(s)&&s>120&&s<i?Math.round(s):i-o,u=r-8,d=Math.max(12,a+10),f=Math.max(d+120,Math.min(c,l-10)),p=Math.max(160,u-8),m=Math.max(120,f-d),h={minX:8,maxX:u,minY:d,maxY:f},g=ft.has(e.mobReadTabSide)?e.mobReadTabSide:`right`,_=A(Number(e.mobReadTabOffset??50),0,100),v=_/100,y;if(g===`left`||g===`right`){let e=Math.round(d+Math.max(0,m-74)*v);y={side:g,x:g===`left`?0:r-28,y:e,w:28,h:74,offset:_}}else y={side:g,x:Math.round(8+Math.max(0,p-74)*v),y:g===`top`?a:A(Math.round(l-26),d,Math.max(d,i-26)),w:74,h:26,offset:_};let b=!!n.usePcBars,x=en(b?e.pcReadNavDir:e.mobReadNavDir,b?e.pcReadNavV??`bottom`:e.mobReadNavV??`bottom`,b?e.pcReadNavH:e.mobReadNavH,`right`),S=en(b?e.pcReadSetDir:e.mobReadSetDir,b?e.pcReadSetV??`middle`:e.mobReadSetV??`middle`,b?e.pcReadSetH:e.mobReadSetH,`right`),C=Math.max(3,Number(n.navCount)||5),w=Math.max(4,Number(n.setCount)||10),T=x.dir===`horizontal`?A(Math.round(Number(n.navW)||C*46+2),140,p):46,E=x.dir===`vertical`?A(Math.round(Number(n.navH)||C*44),110,m):46,D=S.dir===`horizontal`?A(Math.round(Number(n.setW)||w*38+2),140,p):46,ee=S.dir===`vertical`?A(Math.round(Number(n.setH)||w*38+2),84,m):46,O={...x,...nn({w:T,h:E,dir:x.dir,v:x.v,hAlign:x.hAlign,box:h}),natW:T,natH:E},k={...S,...nn({w:D,h:ee,dir:S.dir,v:S.v,hAlign:S.hAlign,box:h}),natW:D,natH:ee},te=!1,ne=``;if(tn(O,k,8)){if(te=!0,O.dir===`horizontal`&&k.dir===`horizontal`)O.v===`top`?k.y=Math.min(f-k.h,O.y+O.h+8):(k.y=Math.max(d,f-k.h),O.y=Math.max(d,k.y-O.h-8)),ne=`两栏位置重叠，已自动上下错开`;else if(O.dir!==k.dir){let e=O.dir===`horizontal`?O:k,t=O.dir===`vertical`,n=t?O:k,r=t?x:S,i=e.v===`top`?{minX:8,maxX:u,minY:Math.min(f-60,e.y+e.h+8),maxY:f}:{minX:8,maxX:u,minY:d,maxY:Math.max(d+60,e.y-8)},a=Math.max(64,i.maxY-i.minY),o=Math.min(n.natH,a),s=nn({w:n.w,h:o,dir:`vertical`,v:r.v,hAlign:r.hAlign,box:i});if(Object.assign(n,s,{h:o,maxH:a}),tn(O,k,8)&&!(n.x+n.w+8<=e.x)){let t=r.hAlign===`right`?8:u-n.w;tn({...n,x:t},e,8)||(n.x=t)}ne=`两栏区域交叉，已自动调整高度避免重叠`}else{let e=Math.min(k.natH,136);if(m>=O.natH+8+e){if(rn(O.v)<=rn(k.v)){let t=Math.min(O.natH,Math.max(100,m-e-8)),n=Math.max(90,m-t-8),r=Math.min(k.natH,n);if(O.h=t,O.maxH=t,k.h=r,k.maxH=n,O.v===`bottom`&&k.v===`bottom`)k.y=f-r,O.y=Math.max(d,k.y-t-8);else if(O.v===`middle`&&k.v===`middle`){let e=t+8+r,n=A(Math.round(d+(m-e)/2),d,f-e);O.y=n,k.y=n+t+8}else O.v===`middle`&&k.v===`bottom`?(k.y=f-r,O.y=A(Math.round(d+(m-t)/2),d,Math.max(d,k.y-t-8))):(O.y=d,k.y=k.v===`bottom`?f-r:A(Math.round(d+(m-r)/2),Math.min(f-r,d+t+8),f-r))}else{let e=Math.min(k.natH,Math.max(110,m-O.natH-8)),t=Math.max(96,m-e-8),n=Math.min(O.natH,t);k.h=e,k.maxH=e,k.y=d,O.h=n,O.maxH=t,O.y=O.v===`bottom`?f-n:A(Math.round(d+(m-n)/2),Math.min(f-n,d+e+8),f-n)}ne=`两栏位于同侧，已自动上下分段排布`}else k.x=O.hAlign===`left`?Math.min(u-k.w,O.x+O.w+8):Math.max(8,O.x-k.w-8),ne=`屏幕高度有限，已自动并列错开`}}return{viewport:{width:r,height:i,topInset:a,bottomInset:o,formTop:l},safeArea:h,ear:y,nav:O,set:k,adjusted:te,conflictNote:ne}}function on(e={},t={},n={}){let r=Math.max(640,Math.round(Number(t.width)||Et.width)),i=Math.max(400,Math.round(Number(t.height)||Et.height)),a=A(Math.round(Number(t.topInset)||0),0,80),o=A(Math.round(Number(t.bottomInset)||0),0,64),s=Math.round(r*.6),c=Number(t.sheldLeft),l=Number(t.sheldRight),u=Number.isFinite(c)?A(Math.round(c),0,r):Math.round((r-s)/2),d=Number.isFinite(l)?A(Math.round(l),u+120,r):Math.min(r,u+s),f=Number(t.formTop),p=Number.isFinite(f)&&f>140&&f<i?Math.round(f):i-o-72,m=r-12,h=Math.max(12,a+12),g=Math.max(h+140,i-o-14),_=Math.max(h+140,Math.min(g,p-10)),v=Math.max(240,m-12),y=Math.max(140,g-h),b=en(e.pcReadNavDir,e.pcReadNavV??`bottom`,e.pcReadNavH,`right`),x=en(e.pcReadSetDir,e.pcReadSetV??`middle`,e.pcReadSetH,`right`),S=Math.max(3,Number(n.navCount)||4),C=Math.max(4,Number(n.setCount)||10),w=b.dir===`horizontal`?A(Math.round(Number(n.navW)||S*46+2),140,v):46,T=b.dir===`vertical`?A(Math.round(Number(n.navH)||S*46+2),110,y):46,E=x.dir===`horizontal`?A(Math.round(Number(n.setW)||C*38+2),140,v):46,D=x.dir===`vertical`?A(Math.round(Number(n.setH)||C*38+2),96,y):46,ee=(e,t,n)=>{if(e.dir===`vertical`){let r=e.hAlign===`right`?A(Math.round(d+12),12,Math.max(12,m-t)):A(Math.round(u-t-12),12,Math.max(12,m-t)),i=Math.min(n,y),a=h;return e.v===`bottom`?a=g-i:e.v===`middle`&&(a=Math.round(h+(y-i)/2)),a=A(a,h,Math.max(h,g-i)),{...e,x:r,y:a,w:t,h:i,maxW:v,maxH:y,natW:t,natH:n}}let r=Math.min(t,v),i=12;e.hAlign===`right`?i=m-r:e.hAlign===`center`&&(i=Math.round(12+(v-r)/2)),i=A(i,12,Math.max(12,m-r));let a=i<d+6&&i+r>u-6,o=e.v===`bottom`&&a?_:g,s=e.v===`top`?h:A(o-n,h,Math.max(h,o-n));return{...e,x:i,y:s,w:r,h:n,maxW:v,maxH:Math.max(60,o-h),natW:t,natH:n}},O=ee(b,w,T),k=ee(x,E,D),te=!1,ne=``;if(tn(O,k,12)){if(te=!0,O.dir===`horizontal`&&k.dir===`horizontal`){if(O.v===`top`)k.y=Math.min(g-k.h,O.y+O.h+12);else{let e=Math.min(O.y+O.h,k.y+k.h);k.y=Math.max(h,e-k.h),O.y=Math.max(h,k.y-O.h-12)}ne=`两栏位置重叠，已自动上下错开`}else if(O.dir!==k.dir){let e=O.dir===`horizontal`?O:k,t=O.dir===`vertical`,n=t?O:k,r=t?b:x,i=e.v===`top`?{minX:12,maxX:m,minY:Math.min(g-80,e.y+e.h+12),maxY:g}:{minX:12,maxX:m,minY:h,maxY:Math.max(h+80,e.y-12)},a=Math.max(80,i.maxY-i.minY),o=Math.min(n.natH,a),s=i.minY;r.v===`bottom`?s=i.maxY-o:r.v===`middle`&&(s=Math.round(i.minY+(a-o)/2)),n.y=A(s,i.minY,Math.max(i.minY,i.maxY-o)),n.h=o,n.maxH=a,ne=`两栏区域交叉，已自动调整高度避免重叠`}else{let e=Math.min(k.natH,160);if(y>=O.natH+12+e){if(rn(O.v)<=rn(k.v)){let t=Math.min(O.natH,Math.max(110,y-e-12)),n=Math.max(100,y-t-12),r=Math.min(k.natH,n);if(O.h=t,O.maxH=t,k.h=r,k.maxH=n,O.v===`bottom`&&k.v===`bottom`)k.y=g-r,O.y=Math.max(h,k.y-t-12);else if(O.v===`middle`&&k.v===`middle`){let e=t+12+r,n=A(Math.round(h+(y-e)/2),h,g-e);O.y=n,k.y=n+t+12}else O.v===`middle`&&k.v===`bottom`?(k.y=g-r,O.y=A(Math.round(h+(y-t)/2),h,Math.max(h,k.y-t-12))):(O.y=h,k.y=k.v===`bottom`?g-r:A(Math.round(h+(y-r)/2),Math.min(g-r,h+t+12),g-r))}else{let e=Math.min(k.natH,Math.max(120,y-O.natH-12)),t=Math.max(100,y-e-12),n=Math.min(O.natH,t);k.h=e,k.maxH=e,k.y=h,O.h=n,O.maxH=t,O.y=O.v===`bottom`?g-n:A(Math.round(h+(y-n)/2),Math.min(g-n,h+e+12),g-n)}ne=`两栏位于同侧，已自动上下分段排布`}else{let e=O.hAlign===`left`,t=e?O.x-k.w-12:O.x+O.w+12;k.x=t>=12&&t+k.w<=m?t:e?Math.min(m-k.w,O.x+O.w+12):Math.max(12,O.x-k.w-12),ne=`窗口高度有限，已自动并列错开`}}}return{viewport:{width:r,height:i,topInset:a,bottomInset:o,sheldLeft:u,sheldRight:d,formTop:p},safeArea:{minX:12,maxX:m,minY:h,maxY:g},nav:O,set:k,adjusted:te,conflictNote:ne}}var sn=`better-tavern-ui:prefs:v6`,cn=`st-modern-ui:prefs:v6`,ln=new Set([`scroll`,`button`,`fixed`]),un=new Set([`dynamic`,`static`,`off`]),dn=new Set([0,3,5,10,15]),fn=new Set([`dismiss`,`open`]),pn={view:`cover`,shelfSort:`recent`,shelfMobToolbarMode:`scroll`,cardWidthDesktop:156,cardWidthMobile:108,sidebarWidth:236,wiBooksWidth:236,wiEntriesWidth:316,wsSubWidth:236,wiBookView:`grid`,wiHideBound:!1,wiBookSort:`name_asc`,wiSort:`priority`,wiGroupByPos:!1,wiExpandContentByDefault:!1,wsLayoutMode:`scroll`,showWorkspaceFavorites:!0,mobWsFavAutoOpenSub:!0,mobWsSettingsAutoOpenSub:!1,mobHubLayout:`grid`,clickAction:`open`,skin:`theme`,skinScope:`all`,skinOptions:{},fxLevel:`dynamic`,onboardingDone:!1,prevNativeTheme:``,syncThemeChrome:!0,showBadge:!0,showTime:!0,modernNotifications:!0,notifClickAction:`dismiss`,notifShowBadge:!0,notifDnd:!1,manageFloatingWidgets:!1,experimentalBatchImporter:!1,experimentalFastBlur:!1,fastBlurStrength:10,mobReadTabSide:`right`,mobReadTabOffset:50,mobReadNavDir:`vertical`,mobReadNavV:`bottom`,mobReadNavH:`right`,mobReadSetDir:`vertical`,mobReadSetV:`middle`,mobReadSetH:`right`,mobReadDoubleTap:!1,pcReadNavDir:`vertical`,pcReadNavV:`bottom`,pcReadNavH:`right`,pcReadSetDir:`vertical`,pcReadSetV:`middle`,pcReadSetH:`right`,pcReadLayoutMode:`dual`,mobReadLayoutMode:`single`,pcReadSinglePos:`top`,mobReadSinglePos:`top`,pcReadAutoHide:!0,mobReadAutoHide:!0,pcReadScrollUpReveal:!0,mobReadScrollUpReveal:!0,pcReadIdleHideSec:5,mobReadIdleHideSec:5,readBlankTapMode:`single`,readSelectionToolbar:!0,readQrAutoHide:!1,readExitTwoStep:!0,readSetFoldEnabled:!0,pcReadSettingsExpanded:!0,mobReadSettingsExpanded:!1,readSetOrder:[...xt],readSetFolded:[...St],hiddenTags:[ie]},mn=null,hn=new Set;function gn(e){if(!e||typeof e!=`object`||Array.isArray(e))return{};let t={};for(let[n,r]of Object.entries(e)){if(!/^[a-z0-9_-]+$/i.test(n)||!r||typeof r!=`object`||Array.isArray(r))continue;let e={},i=0;for(let[t,n]of Object.entries(r))/^[a-z0-9_-]+$/i.test(t)&&(typeof n==`boolean`||typeof n==`number`&&Number.isFinite(n)||typeof n==`string`&&n.length>0&&n.length<=128)&&(e[t]=n,i+=1);i>0&&(t[n]=e)}return t}function _n(e){let t={};if(!e||typeof e!=`object`)return t;for(let[n,r]of Object.entries(e))r&&typeof r==`object`&&!Array.isArray(r)&&(t[n]={...r});return t}function vn(e,t){let n=Object.keys(e||{}),r=Object.keys(t||{});if(n.length!==r.length)return!1;for(let r of n){if(!Object.hasOwn(t,r))return!1;let n=e[r]||{},i=t[r]||{},a=Object.keys(n),o=Object.keys(i);if(a.length!==o.length)return!1;for(let e of a)if(!Object.hasOwn(i,e)||n[e]!==i[e])return!1}return!0}function yn(e,t){if(!Array.isArray(e)||!Array.isArray(t)||e.length!==t.length)return!1;for(let n=0;n<e.length;n+=1)if(e[n]!==t[n])return!1;return!0}function bn(e){if(!Array.isArray(e))return[ie];let t=[],n=new Set;for(let r of e){if(typeof r!=`string`)continue;let e=r===`备份​`?ie:r.trim();e&&!n.has(e)&&(n.add(e),t.push(e))}return t}function xn(e){if(!e||typeof e!=`object`)return{};let t={};typeof e.cardWidth==`number`&&e.cardWidthDesktop===void 0&&(t.cardWidthDesktop=e.cardWidth);for(let n of Object.keys(pn)){if(!Object.hasOwn(e,n))continue;let r=e[n],i=pn[n];if(n===`skinOptions`){let e=gn(r);Object.keys(e).length>0&&(t.skinOptions=e)}else if(n===`readSetOrder`)t.readSetOrder=Ct(r);else if(n===`readSetFolded`)t.readSetFolded=wt(r);else if(n===`hiddenTags`)Array.isArray(r)&&(t.hiddenTags=bn(r));else if(typeof i==`boolean`)t[n]=!!r;else if(typeof i==`number`){let e=Number(r);Number.isFinite(e)&&(t[n]=e)}else typeof i==`string`&&typeof r==`string`&&(r.length>0||n===`prevNativeTheme`)&&(t[n]=r)}if(t.skin===`dusk`)t.skin=`paper`,t.skinOptions={...t.skinOptions||{},paper:{...t.skinOptions?.paper||{},variant:`dusk`}};else if(t.skin===`palico`||t.skin===`bluecat`){let e=t.skin;t.skin=`cat`,t.skinOptions={...t.skinOptions||{},cat:{...t.skinOptions?.cat||{},variant:e}}}if(t.fxLevel&&!un.has(t.fxLevel)&&delete t.fxLevel,t.notifClickAction&&!fn.has(t.notifClickAction)&&delete t.notifClickAction,t.skinScope&&t.skinScope!==`shell`&&(t.skinScope=`all`),t.shelfMobToolbarMode&&!ln.has(t.shelfMobToolbarMode)&&delete t.shelfMobToolbarMode,t.mobReadTabSide&&!ft.has(t.mobReadTabSide)&&delete t.mobReadTabSide,t.mobReadTabOffset!==void 0&&(t.mobReadTabOffset=Math.min(100,Math.max(0,Math.round(t.mobReadTabOffset)))),t.fastBlurStrength!==void 0&&(t.fastBlurStrength=Math.min(28,Math.max(2,Math.round(t.fastBlurStrength)))),t.mobReadNavDir&&!pt.has(t.mobReadNavDir)&&delete t.mobReadNavDir,t.mobReadNavV&&!mt.has(t.mobReadNavV)&&delete t.mobReadNavV,t.mobReadNavH&&!ht.has(t.mobReadNavH)&&delete t.mobReadNavH,t.mobReadSetDir&&!pt.has(t.mobReadSetDir)&&delete t.mobReadSetDir,t.mobReadSetV&&!mt.has(t.mobReadSetV)&&delete t.mobReadSetV,t.mobReadSetH&&!ht.has(t.mobReadSetH)&&delete t.mobReadSetH,t.pcReadNavDir&&!pt.has(t.pcReadNavDir)&&delete t.pcReadNavDir,t.pcReadNavV&&!mt.has(t.pcReadNavV)&&delete t.pcReadNavV,t.pcReadNavH&&!ht.has(t.pcReadNavH)&&delete t.pcReadNavH,t.pcReadSetDir&&!pt.has(t.pcReadSetDir)&&delete t.pcReadSetDir,t.pcReadSetV&&!mt.has(t.pcReadSetV)&&delete t.pcReadSetV,t.pcReadSetH&&!ht.has(t.pcReadSetH)&&delete t.pcReadSetH,t.pcReadLayoutMode&&!gt.has(t.pcReadLayoutMode)&&delete t.pcReadLayoutMode,t.mobReadLayoutMode&&!gt.has(t.mobReadLayoutMode)&&delete t.mobReadLayoutMode,t.pcReadSinglePos&&!_t.has(t.pcReadSinglePos)&&delete t.pcReadSinglePos,t.mobReadSinglePos&&!_t.has(t.mobReadSinglePos)&&delete t.mobReadSinglePos,t.readBlankTapMode&&!vt.has(t.readBlankTapMode)&&delete t.readBlankTapMode,t.pcReadIdleHideSec!==void 0){let e=Math.round(Number(t.pcReadIdleHideSec));dn.has(e)?t.pcReadIdleHideSec=e:delete t.pcReadIdleHideSec}if(t.mobReadIdleHideSec!==void 0){let e=Math.round(Number(t.mobReadIdleHideSec));dn.has(e)?t.mobReadIdleHideSec=e:delete t.mobReadIdleHideSec}return t}function Sn(){try{let e=localStorage.getItem(sn)??localStorage.getItem(cn);if(!e)return{};let t=JSON.parse(e);return localStorage.getItem(sn)||localStorage.setItem(sn,e),xn(t)}catch{return{}}}function Cn(e){try{localStorage.setItem(sn,JSON.stringify(e))}catch{}}function wn(e){let t={};for(let[n,r]of Object.entries(e))if(Object.hasOwn(pn,n)){if(n===`skinOptions`){let e=gn(r);Object.keys(e).length>0&&(t.skinOptions=e)}else if(n===`readSetOrder`){let e=Ct(r);yn(e,pn.readSetOrder)||(t.readSetOrder=e)}else if(n===`readSetFolded`){let e=wt(r);yn(e,pn.readSetFolded)||(t.readSetFolded=e)}else if(n===`hiddenTags`){let e=bn(r);yn(e,pn.hiddenTags)||(t.hiddenTags=e)}else r!==pn[n]&&(t[n]=r)}return t}function Tn(e){return{...e,skinOptions:_n(e.skinOptions),readSetOrder:Ct(e.readSetOrder),readSetFolded:wt(e.readSetFolded),hiddenTags:bn(e.hiddenTags)}}function En(e){for(let t of[...hn])try{t(e)}catch{}}function er(){if(mn)return mn;let e=_e(),t=e===null?Sn():xn(e);return mn={...pn,...t,skinOptions:_n(t.skinOptions),readSetOrder:Ct(t.readSetOrder),readSetFolded:wt(t.readSetFolded),hiddenTags:Object.hasOwn(t,`hiddenTags`)?bn(t.hiddenTags):[...pn.hiddenTags]}}function tr(){if(!he())return!1;let e=_e();if(e===null){let e=wn(er());return ve(e),Cn(e),!1}let t=xn(e),n={...pn,...t,skinOptions:_n(t.skinOptions),readSetOrder:Ct(t.readSetOrder),readSetFolded:wt(t.readSetFolded),hiddenTags:Object.hasOwn(t,`hiddenTags`)?bn(t.hiddenTags):[...pn.hiddenTags]},r=er(),i=!1;for(let e of Object.keys(pn))if(e===`skinOptions`){if(!vn(r.skinOptions,n.skinOptions)){i=!0;break}}else if(e===`readSetOrder`||e===`readSetFolded`||e===`hiddenTags`){if(!yn(r[e],n[e])){i=!0;break}}else if(r[e]!==n[e]){i=!0;break}return mn=n,Cn(wn(n)),i&&En(Tn(n)),i}function j(){return Tn(er())}function nr(e){let t=er()[e];return e===`skinOptions`?_n(t):e===`readSetOrder`?Ct(t):e===`readSetFolded`?wt(t):e===`hiddenTags`?bn(t):t}function rr(e){let t=wn(e);Cn(t),he()&&ve(t),En(Tn(e))}function ir(e,t){if(!Object.hasOwn(pn,e))return;let n=er();if(e===`skinOptions`){let e=gn(t);if(vn(n.skinOptions,e))return;n.skinOptions=e,rr(n)}else if(e===`readSetOrder`){let e=Ct(t);if(yn(n.readSetOrder,e))return;n.readSetOrder=e,rr(n)}else if(e===`readSetFolded`){let e=wt(t);if(yn(n.readSetFolded,e))return;n.readSetFolded=e,rr(n)}else if(e===`hiddenTags`){let e=bn(t);if(yn(n.hiddenTags,e))return;n.hiddenTags=e,rr(n)}else if((e!==`pcReadLayoutMode`&&e!==`mobReadLayoutMode`||gt.has(t))&&(e!==`pcReadSinglePos`&&e!==`mobReadSinglePos`||_t.has(t))&&(e!==`readBlankTapMode`||vt.has(t))&&(e!==`fxLevel`||un.has(t))){if(e===`pcReadIdleHideSec`||e===`mobReadIdleHideSec`){let e=Math.round(Number(t));if(!dn.has(e))return;t=e}if(e===`fastBlurStrength`){let e=Math.round(Number(t));if(!Number.isFinite(e))return;t=Math.min(28,Math.max(2,e))}e===`shelfMobToolbarMode`&&(t=ln.has(t)?t:pn.shelfMobToolbarMode),n[e]!==t&&(n[e]=t,rr(n))}}function ar(e){if(!e)return{};let t=er().skinOptions?.[e];return t&&typeof t==`object`?{...t}:{}}function or(e,t){if(!e||!t||typeof t!=`object`)return;let n=er(),r=n.skinOptions?.[e]?{...n.skinOptions[e]}:{},i=!1;for(let[e,n]of Object.entries(t))/^[a-z0-9_-]+$/i.test(e)&&(n==null||n===``?Object.hasOwn(r,e)&&(delete r[e],i=!0):r[e]!==n&&(r[e]=n,i=!0));if(!i)return;let a=_n(n.skinOptions);Object.keys(r).length>0?a[e]=r:delete a[e],n.skinOptions=gn(a),rr(n)}function sr(e){if(!e)return;let t=er();if(!t.skinOptions||!Object.hasOwn(t.skinOptions,e))return;let n=_n(t.skinOptions);delete n[e],t.skinOptions=n,rr(t)}function cr(){mn={...pn,skinOptions:{},readSetOrder:[...xt],readSetFolded:[...St],hiddenTags:[...pn.hiddenTags]},Cn({}),he()&&ve({}),En(Tn(mn))}function lr(e){return hn.add(e),()=>hn.delete(e)}var ur=null,dr=0,fr=Object.create(null);function pr(e){let t=String(e??``).match(/rgba?\(([^)]+)\)/i);if(!t)return null;let n=t[1].split(/[,\s/]+/).filter(Boolean).map(e=>e.endsWith(`%`)?Number.parseFloat(e)/100*255:Number.parseFloat(e));if(n.length<3||n.some(e=>Number.isNaN(e)))return null;let r=t[1].split(/[,\s/]+/).filter(Boolean)[3],i=1;return r!==void 0&&(i=r.endsWith(`%`)?Number.parseFloat(r)/100:Number.parseFloat(r),Number.isFinite(i)||(i=1)),{r:Math.round(n[0]),g:Math.round(n[1]),b:Math.round(n[2]),a:i}}function mr(e){let t=e.slice(1);if(t.length===3||t.length===4){let e=Number.parseInt(t[0]+t[0],16),n=Number.parseInt(t[1]+t[1],16),r=Number.parseInt(t[2]+t[2],16),i=t.length===4?Number.parseInt(t[3]+t[3],16)/255:1;return Number.isNaN(e)||Number.isNaN(n)||Number.isNaN(r)?null:{r:e,g:n,b:r,a:i}}if(t.length===6||t.length===8){let e=Number.parseInt(t.slice(0,2),16),n=Number.parseInt(t.slice(2,4),16),r=Number.parseInt(t.slice(4,6),16),i=t.length===8?Number.parseInt(t.slice(6,8),16)/255:1;return Number.isNaN(e)||Number.isNaN(n)||Number.isNaN(r)?null:{r:e,g:n,b:r,a:i}}return null}function hr(e){try{if(!ur){let e=document.createElement(`canvas`);e.width=1,e.height=1,ur=e.getContext(`2d`,{willReadFrequently:!0})}if(!ur)return null;ur.clearRect(0,0,1,1),ur.fillStyle=`rgba(0, 0, 0, 0)`,ur.fillStyle=e;let t=String(ur.fillStyle||``);if(t.startsWith(`#`))return mr(t);if(t.startsWith(`rgb`))return pr(t);ur.fillRect(0,0,1,1);let n=ur.getImageData(0,0,1,1).data;return{r:n[0],g:n[1],b:n[2],a:n[3]/255}}catch{return null}}function gr(e){let t=String(e??``).trim();if(!t)return null;let n=t.toLowerCase();return n===`transparent`||n===`none`||n===`initial`||n===`unset`||n===`inherit`?null:n===`white`?{r:255,g:255,b:255,a:1}:n===`black`?{r:0,g:0,b:0,a:1}:t.startsWith(`#`)?mr(t):n.startsWith(`rgb`)?pr(t):hr(t)}function _r(e,t,n,r=0){if(r>3)return null;let i=(t.getPropertyValue(e)||n.getPropertyValue(e)||``).trim();if(!i)return null;let a=i.match(/^var\(\s*(--[^,\s)]+)\s*(?:,\s*(.+))?\)$/);return a?_r(a[1],t,n,r+1)||(a[2]?gr(a[2]):null):gr(i)}function vr(e){let t=document.querySelector(e);if(!t)return null;let n=pr(getComputedStyle(t).backgroundColor);return n&&n.a>.04?n:null}function yr(e,t=`color`){let n=document.querySelector(e);if(!n)return null;let r=pr(getComputedStyle(n)[t]);return r&&r.a>.04?r:null}function br(e,t){if(!t)return e;if(t.a>=1)return{r:t.r,g:t.g,b:t.b,a:1};let n=t.a;return{r:Math.round(t.r*n+e.r*(1-n)),g:Math.round(t.g*n+e.g*(1-n)),b:Math.round(t.b*n+e.b*(1-n)),a:1}}function xr(e,t,n){let r=Math.max(0,Math.min(1,n));return{r:Math.round(e.r*(1-r)+t.r*r),g:Math.round(e.g*(1-r)+t.g*r),b:Math.round(e.b*(1-r)+t.b*r),a:1}}function M(e,t=1){return t>=1?`rgb(${e.r}, ${e.g}, ${e.b})`:`rgba(${e.r}, ${e.g}, ${e.b}, ${t})`}function Sr(e){let t=[e.r,e.g,e.b].map(e=>{let t=e/255;return t<=.03928?t/12.92:((t+.055)/1.055)**2.4});return .2126*t[0]+.7152*t[1]+.0722*t[2]}function Cr(e,t,n){for(let r of e){let e=_r(r,t,n);if(e&&e.a>.04)return e}return null}function wr(e,t,n){let r=Sr(t);for(let t of e)if(!(!t||t.a<=.1)&&Math.abs(Sr(t)-r)>.14)return{r:t.r,g:t.g,b:t.b,a:1};return n}function Tr(){let e=document.body;if(!e)return;let t=e.classList.contains(`st-shelf-open`)||e.classList.contains(`st-ws-open`)||e.classList.contains(`st-modal-open`),n=e.dataset.shSkin||``,r=e.dataset.rdSkin||``,i=t?n:r;i?(e.dataset.popupSkin!==i&&(e.dataset.popupSkin=i),e.classList.add(`st-skin-popup`)):(`popupSkin`in e.dataset&&delete e.dataset.popupSkin,e.classList.remove(`st-skin-popup`))}function Er(){let e=document.body;if(!e)return;let t=!!(document.getElementById(`st-detail`)?.classList.contains(`is-open`)||document.getElementById(`st-import-modal`)?.classList.contains(`is-open`)||document.getElementById(`st-ext-manager`)?.classList.contains(`is-open`)||document.getElementById(`st-notif-center`)?.classList.contains(`is-open`));e.classList.toggle(`st-modal-open`,t),Tr()}function ei(){dr&&(cancelAnimationFrame(dr),dr=0);for(let e of Object.keys(fr))document.body?.style?.removeProperty(e);fr=Object.create(null)}function ti(){try{let e=document.body,t=!!e.dataset.rdSkin,n=getComputedStyle(document.documentElement),r=getComputedStyle(e),i=pr(r.backgroundColor),a=pr(n.backgroundColor),o=(i&&i.a>.04?{r:i.r,g:i.g,b:i.b,a:1}:null)||(a&&a.a>.04?{r:a.r,g:a.g,b:a.b,a:1}:null)||{r:24,g:24,b:28,a:1},s={r:o.r,g:o.g,b:o.b,a:1};s=br(s,_r(`--SmartThemeChatTintColor`,r,n)),s=br(s,_r(`--SmartThemeBlurTintColor`,r,n));let c=Cr([`--ui-bg-primary`,`--izumi-surface`,`--izumi-bg`,`--ds-bg-primary`],r,n),l=Cr([`--ui-text-primary`,`--izumi-ink`,`--ds-text-primary`],r,n),u=vr(`#chat`)||vr(`#sheld`),d=vr(`#send_form`)||vr(`#form_sheld`),f=yr(`#send_form`,`borderColor`)||Cr([`--ui-border-color`,`--izumi-border`,`--SmartThemeBorderColor`],r,n),p=_r(`--SmartThemeBodyColor`,r,n),m=yr(`#chat`,`color`)||p||l||{r:238,g:238,b:242,a:1},h={...s};u&&(h=br(h,u));let g=d?br(h,d):h;t?c&&c.a>.65&&(s=br(o,c)):u&&u.a>.65?s=br(o,u):c&&c.a>.65&&(s=br(o,c));let _=(t?null:m)||l||p||{r:238,g:238,b:242,a:1},v=_r(`--SmartThemeQuoteColor`,r,n),y=[_r(`--ui-accent-primary`,r,n),_r(`--izumi-toolbar-active-ink`,r,n),_r(`--izumi-accent`,r,n),_r(`--ds-primary-color`,r,n),v,_r(`--SmartThemeUnderlineColor`,r,n)],b=Sr(s)<.44,x=Sr(g)<.45,S=b?`dark`:`light`;e.dataset.stThemeTone!==S&&(e.dataset.stThemeTone=S);let C=b&&Sr(_)<.35?{r:236,g:236,b:242,a:1}:!b&&Sr(_)>.68?{r:24,g:28,b:36,a:1}:_,w=x&&Sr(m)<.35?{r:238,g:238,b:242,a:1}:!x&&Sr(m)>.68?{r:24,g:28,b:36,a:1}:m,T={r:0,g:0,b:0,a:1},E={r:255,g:255,b:255,a:1},D=b?xr(s,T,.24):xr(s,T,.055),ee=b?xr(s,T,.11):xr(s,T,.025),O=b?xr(s,E,.02):xr(s,E,.55),k=b?xr(s,E,.065):E,te=b?xr(s,E,.095):xr(E,T,.015),ne=b?xr(s,T,.2):xr(s,T,.04),re=wr(y,O,b?{r:78,g:148,b:255,a:1}:{r:22,g:119,b:255,a:1}),ie=Sr(re)>.36?`#15161a`:`#ffffff`,ae=x?xr(g,E,.05):xr(g,E,.65),oe=x?xr(ae,E,.08):xr(ae,T,.05),se=f?M(f,x?.36:.28):x?`rgba(255, 255, 255, 0.12)`:`rgba(15, 23, 42, 0.12)`,ce=wr([_r(`--ril-navy`,r,n),...y,v],ae,re),le={"--sh-bg-solid":M(O),"--sh-bg-rail":M(D),"--sh-bg-side":M(ee),"--sh-bg-main":M(O),"--sh-bg-card":M(k),"--sh-bg-card-hover":M(te),"--sh-bg-input":M(ne),"--sh-bg-bar-float":M(D),"--sh-bg-drawer":M(ee),"--sh-bg-popover":M(k),"--sh-bg-modal":M(O),"--sh-bar-blur":`none`,"--sh-fg":M(C),"--sh-fg2":M(C,b?.72:.66),"--sh-fg3":M(C,b?.48:.46),"--sh-line":b?`rgba(255, 255, 255, 0.085)`:`rgba(15, 23, 42, 0.085)`,"--sh-line-strong":b?`rgba(255, 255, 255, 0.16)`:`rgba(15, 23, 42, 0.15)`,"--sh-scroll-thumb":`#7d7e87`,"--sh-scroll-thumb-hover":b?`#93949f`:`#676872`,"--sh-hover":b?`rgba(255, 255, 255, 0.07)`:`rgba(15, 23, 42, 0.048)`,"--sh-inset-hi":b?`rgba(255, 255, 255, 0.06)`:`rgba(255, 255, 255, 0.9)`,"--sh-accent":M(re),"--sh-accent-fg":M(re),"--sh-ring":M(re,.28),"--sh-sel-bg":M(re,b?.15:.1),"--sh-sel-line":M(re,b?.44:.36),"--sh-sel-fg":M(b?C:re),"--sh-primary":M(re),"--sh-primary-fg":ie,"--sh-primary-hover":M(xr(re,b?E:T,.12)),"--sh-shadow-xs":b?`0 1px 2px rgba(0, 0, 0, 0.34)`:`0 1px 2px rgba(15, 23, 42, 0.06)`,"--sh-shadow-sm":b?`0 2px 8px rgba(0, 0, 0, 0.36), inset 0 1px 0 rgba(255, 255, 255, 0.05)`:`0 2px 8px rgba(15, 23, 42, 0.07), inset 0 1px 0 rgba(255, 255, 255, 0.85)`,"--sh-shadow-md":b?`0 8px 24px rgba(0, 0, 0, 0.44), inset 0 1px 0 rgba(255, 255, 255, 0.06)`:`0 8px 24px rgba(15, 23, 42, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.9)`,"--rd-surface":M(ae,.94),"--rd-hover":M(oe,.98),"--rd-fg":M(w),"--rd-fg-muted":M(w,x?.72:.65),"--rd-border":se,"--rd-accent":M(ce),"--rd-accent-bg":M(ce,x?.2:.14),"--rd-accent-border":M(ce,x?.55:.45),"--rd-shadow":x?`0 4px 16px rgba(0, 0, 0, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.06)`:`0 4px 14px rgba(15, 23, 42, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.9)`};for(let[t,n]of Object.entries(le))fr[t]!==n&&(fr[t]=n,e.style.setProperty(t,n))}catch{}}function ni(){dr||(dr=requestAnimationFrame(()=>{dr=0,ti()}))}var ri=`better-tavern-ui:stats:v1`,ii=`st-modern-ui:stats:v1`,ai=`better-tavern-ui:last-session:v1`,oi=`st-modern-ui:last-session:v1`,si=null,ci=0,li=Date.now(),ui=0,di=!1,fi=0,pi=0,mi=null,hi=null,gi=new Set;function _i(){if(si)return si;try{let e=localStorage.getItem(ri)??localStorage.getItem(ii);si=JSON.parse(e??`{}`)??{},e&&!localStorage.getItem(ri)&&localStorage.setItem(ri,e)}catch{si={}}return si}function vi(){fi&&(clearTimeout(fi),fi=0),pi&&typeof cancelIdleCallback==`function`&&(cancelIdleCallback(pi),pi=0)}function yi(){if(vi(),di&&si){di=!1;try{localStorage.setItem(ri,JSON.stringify(si))}catch{}}}function bi(){si&&(di=!0,fi||pi||(fi=window.setTimeout(()=>{fi=0,typeof requestIdleCallback==`function`?pi=requestIdleCallback(()=>{pi=0,yi()},{timeout:2500}):yi()},1500)))}function xi(e){let t=_i();return t[e]||(t[e]={playSeconds:0,totalChars:0,charChars:0,userChars:0,msgCount:0,chatCount:0,lastChatFile:``,chats:{},updatedAt:0}),t[e].chats||(t[e].chats={}),t[e]}function Si(){for(let e of[...gi])try{e()}catch{}}function Ci(){vi(),di=!1,si={};try{localStorage.removeItem(ri),localStorage.removeItem(ii),localStorage.removeItem(ai),localStorage.removeItem(oi)}catch{}Si()}function wi({avatar:e,name:t,chat:n}){if(!e)return;let r={avatar:e,name:t??``,chat:n??``,at:Date.now()};try{localStorage.setItem(ai,JSON.stringify(r))}catch{}be(r)}function Ti(){let e=null;try{let t=localStorage.getItem(ai)??localStorage.getItem(oi),n=JSON.parse(t??`null`);t&&!localStorage.getItem(ai)&&localStorage.setItem(ai,t),n?.avatar&&(e=n)}catch{e=null}let t=ye();return t&&(!e||(Number(t.at)||0)>=(Number(e.at)||0))?t:e}var Ei=/<think>[\s\S]*?<\/think>/gi,ea=/<thinking>[\s\S]*?<\/thinking>/gi,ta=/<style[\s\S]*?<\/style>/gi,na=/<script[\s\S]*?<\/script>/gi,ra=/<[^>]+>/g,ia=/\s+/g,aa=0,oa=0;function sa(e){if(!e)return 0;let t=String(e);return t.indexOf(`<`)===-1?t.replace(ia,``).length:t.replace(Ei,``).replace(ea,``).replace(ta,``).replace(na,``).replace(ra,``).replace(ia,``).length}function ca(e){if(!Array.isArray(e))return{totalChars:0,charChars:0,userChars:0,msgCount:0};let t=0,n=0,r=0;for(let i of e){if(!i||typeof i!=`object`||i.is_system||typeof i.mes!=`string`||`chat_metadata`in i&&!(`mes`in i))continue;let e=sa(i.mes);r+=1,i.is_user?n+=e:t+=e}return{totalChars:t+n,charChars:t,userChars:n,msgCount:r}}function la(e=1200){aa&&clearTimeout(aa),oa&&typeof cancelIdleCallback==`function`&&(cancelIdleCallback(oa),oa=0),aa=window.setTimeout(()=>{aa=0;let e=()=>{oa=0,ua()};typeof requestIdleCallback==`function`?oa=requestIdleCallback(e,{timeout:2e3}):e()},e)}function ua(){aa&&(clearTimeout(aa),aa=0),oa&&typeof cancelIdleCallback==`function`&&(cancelIdleCallback(oa),oa=0);let e=m(),t=Number(e?.characterId),n=Number.isFinite(t)?e?.characters?.[t]:null;if(!n?.avatar)return null;let r=String(e.chatId??n.chat??``).replace(/\.jsonl$/i,``),i=ca(e.chat),a=xi(n.avatar);return r&&(a.chats[r]={...i,updatedAt:Date.now()},a.lastChatFile=r),da(a,i),a.updatedAt=Date.now(),bi(),wi({avatar:n.avatar,name:n.name,chat:r}),Si(),a}function da(e,t=null,{zeroWhenEmpty:n=!1}={}){let r=Object.values(e.chats??{});if(r.length===0){t?(e.totalChars=t.totalChars,e.charChars=t.charChars,e.userChars=t.userChars,e.msgCount=t.msgCount):n&&(e.totalChars=0,e.charChars=0,e.userChars=0,e.msgCount=0,e.chatCount=0);return}let i=0,a=0,o=0,s=0;for(let e of r)i+=Number(e.totalChars)||0,a+=Number(e.charChars)||0,o+=Number(e.userChars)||0,s+=Number(e.msgCount)||0;e.totalChars=i,e.charChars=a,e.userChars=o,e.msgCount=s,e.chatCount=Math.max(e.chatCount||0,r.length)}function fa(e,t){if(!e||!t)return;let n=String(t).replace(/\.jsonl$/i,``).trim();if(!n)return;let r=_i()[e];r&&(r.chats&&Object.prototype.hasOwnProperty.call(r.chats,n)&&delete r.chats[n],r.lastChatFile===n&&(r.lastChatFile=``),r.chatCount=Math.max(0,(Number(r.chatCount)||0)-1),da(r,null,{zeroWhenEmpty:!0}),r.updatedAt=Date.now(),bi());let i=Ti();i?.avatar===e&&String(i.chat??``).replace(/\.jsonl$/i,``).trim()===n&&wi({avatar:i.avatar,name:i.name,chat:``}),Si()}function pa(e,t,n){if(!e||!t||!n)return;let r=String(t).replace(/\.jsonl$/i,``).trim(),i=String(n).replace(/\.jsonl$/i,``).trim();if(!r||!i||r===i)return;let a=_i()[e];a&&(a.chats&&Object.prototype.hasOwnProperty.call(a.chats,r)&&(a.chats[i]=a.chats[r],delete a.chats[r]),a.lastChatFile===r&&(a.lastChatFile=i),a.updatedAt=Date.now(),bi());let o=Ti();o?.avatar===e&&String(o.chat??``).replace(/\.jsonl$/i,``).trim()===r&&wi({avatar:o.avatar,name:o.name,chat:i}),Si()}function ma(e,t,n=``){if(!e||!t)return;let r=_i();e!==t&&Object.prototype.hasOwnProperty.call(r,e)&&(r[t]={...r[e],updatedAt:Date.now()},delete r[e],bi());let i=Ti();i?.avatar===e&&wi({avatar:t,name:n||i.name,chat:i.chat||``}),Si()}function ha(e){if(!e)return null;let t=_i()[e];if(!t)return null;let n=Number(t.totalChars)||0,r=Number(t.charChars)||0,i=Number(t.userChars)||0,a=n>0?Math.round(r/n*100):0,o=n>0?100-a:0;return{playSeconds:Number(t.playSeconds)||0,totalChars:n,charChars:r,userChars:i,charPct:a,userPct:o,msgCount:Number(t.msgCount)||0,chatCount:Number(t.chatCount)||0,lastChatFile:t.lastChatFile||``,chats:t.chats||{}}}function ga(e){let t=Number(e)||0;return t<=0?``:t>=1e4?`${(t/1e4).toFixed(t>=1e5?0:1)}万字`:`${t.toLocaleString(`zh-CN`)}字`}function _a(e){let t=Math.floor(Number(e)||0);if(t<=0)return``;if(t<60)return`<1分钟`;let n=Math.floor(t/60);if(n<60)return`${n}分钟`;let r=Math.floor(n/60),i=n%60;return r>=10||i===0?`${r}小时`:`${r}时${i}分`}async function va(e){let t=m();if(!t||!e?.avatar)return[];let n=typeof t.getRequestHeaders==`function`?t.getRequestHeaders():{"Content-Type":`application/json`},r=await fetch(`/api/chats/search`,{method:`POST`,headers:n,body:JSON.stringify({query:``,avatar_url:e.avatar,group_id:null})});if(!r.ok)return[];let i=await r.json();if(!Array.isArray(i))return[];let a=xi(e.avatar);return a.chatCount=i.length,bi(),i.map(e=>{let t=String(e.file_name??``).replace(/\.jsonl$/i,``),n=/branch|checkpoint|fork/i.test(t);return{fileName:t,rawFileName:e.file_name,fileSize:e.file_size??``,messageCount:Number(e.message_count??e.chat_items)||0,preview:String(e.preview_message??e.mes??``).trim(),lastMes:e.last_mes??``,isBranch:n}})}async function ya(e,t=null){let n=m();if(!n||!e?.avatar)return null;let r=Array.isArray(t)?t:await va(e),i=xi(e.avatar),a=new Set(r.map(e=>e.fileName));if(i.chats&&typeof i.chats==`object`)for(let e of Object.keys(i.chats))a.has(e)||delete i.chats[e];i.chatCount=r.length;let o=typeof n.getRequestHeaders==`function`?n.getRequestHeaders():{"Content-Type":`application/json`},s=r.slice(0,12);for(let t of s){let n=i.chats[t.fileName];if(!(n&&n.fileSize===t.fileSize&&n.msgCount===t.messageCount&&n.totalChars>0))try{let n=await fetch(`/api/chats/get`,{method:`POST`,headers:o,body:JSON.stringify({ch_name:e.name,file_name:t.fileName,avatar_url:e.avatar})});if(!n.ok)continue;let r=await n.json();if(!Array.isArray(r))continue;let a=ca(r);i.chats[t.fileName]={...a,fileSize:t.fileSize,updatedAt:Date.now()}}catch{}}return da(i,null,{zeroWhenEmpty:!0}),i.chatCount=r.length,i.updatedAt=Date.now(),bi(),Si(),ha(e.avatar)}function ba(){li=Date.now()}function xa(){let e=Date.now();if(!ui){ui=e;return}let t=Math.round((e-ui)/1e3);if(ui=e,t<=0||t>120||document.visibilityState!==`visible`||document.body.classList.contains(`st-shelf-open`)||e-li>18e4)return;let n=m(),r=Number(n?.characterId),i=Number.isFinite(r)?n?.characters?.[r]:null;if(!i?.avatar)return;let a=xi(i.avatar);a.playSeconds=(Number(a.playSeconds)||0)+t,a.updatedAt=e,bi()}function Sa(){if(!ci){ui=Date.now(),li=Date.now();for(let e of[`pointerdown`,`keydown`,`wheel`])window.addEventListener(e,ba,{passive:!0});mi=()=>{document.visibilityState===`hidden`?(xa(),yi()):ui=Date.now()},hi=()=>{xa(),yi()},document.addEventListener(`visibilitychange`,mi),window.addEventListener(`pagehide`,hi),ci=window.setInterval(xa,15e3)}}function Ca(){xa(),yi(),aa&&(clearTimeout(aa),aa=0),oa&&typeof cancelIdleCallback==`function`&&(cancelIdleCallback(oa),oa=0),ci&&(window.clearInterval(ci),ci=0);for(let e of[`pointerdown`,`keydown`,`wheel`])window.removeEventListener(e,ba);mi&&(document.removeEventListener(`visibilitychange`,mi),mi=null),hi&&(window.removeEventListener(`pagehide`,hi),hi=null)}var wa=`better-tavern-ui:bench-diversify`,Ta=`苍穹.暮色.绯红.银月.深渊.星海.雾港.极夜.琉璃.青冥.余烬.静默.逆光.浮空.霜林.永昼.幻梦.绯樱.残响.破晓.Astral.Velvet.Crimson.Silver.Hollow.Shattered.Verdant.Silent`.split(`.`),Ea=`观测日志.编年史.回廊.约定.契约.酒馆.纪元.手记.档案.诗篇.幻境.守望者.旅人.继承者.学院.庄园.迷城.往事.灯塔.列车.Covenant.Nocturne.Chronicle.Archive.Sanctuary.Requiem.Vanguard.Eden`.split(`.`),eo=[`夜桜の記憶`,`白銀の契約`,`星屑の箱庭`,`紅蓮の輪舞`,`蒼穹の旅路`,`黄昏の図書館`,`黎明の聖域`,`幽玄の詩`],to=`...灰心鼬.奶龙王.时之写卡器.遥远的他.云璃.泉此方.路西法酱.black and white.大辰辰皇工作区.KuroNeko.StarForge.EchoLab.Moriarty.Lumiere.NoctisWorkshop.Vespera.AetherInk.SoraStudio.YukiSora.ChronoCraft.PaperMoon.VelvetPen.NightOwl`.split(`.`),no=new WeakSet;function ro(e){try{if(e?.extensionSettings?.better_tavern_ui?.benchDiversify===!0)return!0}catch{}try{return globalThis.localStorage?.getItem(wa)===`1`}catch{return!1}}function io(e){let t=0x811c9dc5;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}function ao(e){let t=e+0x6d2b79f5|0;return t=Math.imul(t^t>>>15,1|t),(((t^=t+Math.imul(t^t>>>7,61|t))^t>>>14)>>>0)/4294967296}function oo(e,t,n){let r=n%5,i=String(e).padStart(4,`0`),a=Ta[n%Ta.length],o=Ea[(n>>>5)%Ea.length],s=String(t||`角色卡`).replace(/[\r\n]+/g,` `).trim().slice(0,10);return r===0?`${a}${o} · ${s} [${i}]`:r===1?`${a} ${o} #${i}`:r===2?`${s}｜${a}${o}·${i}`:r===3?`${eo[(n>>>8)%eo.length]} · ${s} (${i})`:`【${a}】${o}_${i}`}function so(e){if(!e||!Array.isArray(e.characters)||e.characters.length===0||!ro(e))return!1;let t=Date.now(),n=e.characters,r=e?.extensionSettings?.better_tavern_ui?.benchWorldPool,i=Array.isArray(r)&&r.length>0?r:[];if(i.length===0){let e=new Set;for(let t of n){let n=t?.data?.extensions?.world;n&&!e.has(n)&&(e.add(n),i.push(n))}}let a=0;for(let e=0;e<n.length;e++){let r=n[e];if(!r||typeof r!=`object`||no.has(r))continue;let o=String(r.avatar??``),s=o.match(/^BT_(\d+)__/i);if(!s){no.add(r);continue}let c=Number.parseInt(s[1],10)||e+1,l=io(o)^Math.imul(c,0x9e3779b1),u=ao(l),d=ao(l^0x9e3779b9),f=ao(l^0x85ebca6b),p=ao(l^0xc2b2ae35),m=oo(c,r.name||r.data?.name||``,l>>>0),h=to[(l>>>3)%to.length],g=u<.14,_=t-Math.floor(d*730*86400*1e3),v=f<.45,y=v?t-Math.floor(p**2*360*86400*1e3):0;r.name=m,r.creator=h,r.fav=g,r.date_added=_,r.create_date=new Date(_).toISOString(),r.date_last_chat=y,r.chat_size=v?Math.floor((u+.05)*45e5):0,r.data_size=Math.floor(180+d**2*18e4),r.data&&typeof r.data==`object`||(r.data={}),r.data.name=m,r.data.creator=h,r.data.extensions&&typeof r.data.extensions==`object`||(r.data.extensions={}),r.data.extensions.fav=g,i.length>0&&(f<.84?r.data.extensions.world=i[(l>>>4)%i.length]:r.data.extensions.world=``),no.add(r),a++}return a>0}var co=0;function lo(){return co+=1,()=>{co=Math.max(0,co-1)}}function uo(e){return String(e??``).replace(/\.[^.]+$/,``).trim()}function fo(e){return String(e??``).trim().replace(/\s+/g,` `).toLowerCase()}function po(e){let t=String(e??``).trim();if(!t)return null;let n=t.match(/(\d+(?:\.\d+)*)/);if(!n)return null;let r=n[1].split(`.`).map(e=>Number.parseInt(e,10));return r.length===0||r.some(e=>!Number.isFinite(e))?null:r}function mo(e){return!Array.isArray(e)||e.length===0?``:`v${e.join(`.`)}`}function ho(e,t){let n=Array.isArray(e)&&e.length>0,r=Array.isArray(t)&&t.length>0;if(!n&&!r)return 0;if(n&&!r)return 1;if(!n&&r)return-1;let i=Math.max(e.length,t.length);for(let n=0;n<i;n++){let r=n<e.length?e[n]:0,i=n<t.length?t[n]:0;if(r!==i)return r-i}return 0}var go=/\s*[(\[（【]\s*(?:(?:(?:version|ver\.?|v|版本|第)\s*[:：._\-]?\s*(\d+(?:\.\d+)*)\s*版?)|(\d+\.\d+(?:\.\d+)*)\s*版?|(\d+(?:\.\d+)*)\s*版)\s*[)\]）】]\s*$/i,_o=/(?:(?:[\s\-_—–·~|/]*)(?<![a-zA-Z])(?:version|ver\.?|v)\s*[:：._\-]?\s*(\d+(?:\.\d+)*)\s*版?|(?:[\s\-_—–·~|/]*)(?:版本|第)\s*[:：._\-]?\s*(\d+(?:\.\d+)*)\s*版?|(?:[\s\-_—–·~|/]*)(\d+(?:\.\d+)*)\s*版)\s*$/i,vo=/(?:[\s\-_—–·~|/]+)(\d+\.\d+(?:\.\d+)*)\s*$/i,yo=/[\s\-_—–·~|/]+$/;function bo(e){let t=String(e??``).trim();if(!t)return{baseName:``,baseKey:``,nameVersion:null,rawVersionText:``};let n=t,r=null,i=``;for(let e=0;e<2;e++){let e=n.match(go),t=e?e[1]||e[2]||e[3]:``;if(e||(e=n.match(_o),t=e?e[1]||e[2]||e[3]:``),e||(e=n.match(vo),t=e?e[1]:``),!e||!t)break;let a=n.slice(0,e.index).replace(yo,``).trim();if(!a)break;let o=po(t);if(!o)break;n=a,r||(r=o,i=t)}return{baseName:n,baseKey:fo(n),nameVersion:r,rawVersionText:i}}function xo(e){if(typeof e==`number`&&Number.isFinite(e))return e;let t=String(e??``).trim();if(!t)return 0;let n=Number(t);if(Number.isFinite(n)&&n>0)return n;let r=t.match(/^(\d{4})-(\d{1,2})-(\d{1,2})\s*@(\d{1,2})h\s*(\d{1,2})m\s*(\d{1,2})s(?:\s*(\d{1,3})ms)?/i);if(r){let e=new Date(Number(r[1]),Number(r[2])-1,Number(r[3]),Number(r[4]),Number(r[5]),Number(r[6]),Number(r[7]||0)).getTime();if(Number.isFinite(e))return e}let i=Date.parse(t);return Number.isFinite(i)?i:0}function So(e){let t=bo(e?.name),n=String(e?.data?.character_version??e?.character_version??``).trim(),r=po(n),i=xo(e?.date_added)||xo(e?.create_date),a=mo(t.nameVersion)||mo(r)||``;return{baseName:t.baseName,baseKey:t.baseKey,nameVersion:t.nameVersion,fieldVersion:r,fieldRaw:n,importTs:i,displayVersion:a}}function Co(e,t,{compareImportTime:n=!0}={}){let r=e?.nameVersion,i=t?.nameVersion,a=e?.fieldVersion,o=t?.fieldVersion;if(r&&i){let e=ho(r,i);if(e!==0)return e}else if(r||i){let e=ho(r||a,i||o);if(e!==0)return e}let s=ho(a,o);return s===0?n?(e?.importTs||0)-(t?.importTs||0):0:s}function wo(e,t,n){let r=bo(e),i=po(t),a={nameVersion:r.nameVersion,fieldVersion:i,importTs:0},o=So(n),s=Co(a,o,{compareImportTime:!1}),c=mo(r.nameVersion)||mo(i)||``,l=o.displayVersion||``;return{relation:s>0?`newer`:s<0?`older`:`same`,incomingLabel:c,existingLabel:l,incomingBaseKey:r.baseKey,existingBaseKey:o.baseKey}}function To(e,t,n){if(!t)return;let r=e.get(t);r||(r=[],e.set(t,r)),r.push(n)}function Eo(e,t,n=``,r=``){return e.length<=1||e.sort((e,i)=>{let a=t.get(e.avatar)||So(e),o=Co(t.get(i.avatar)||So(i),a,{compareImportTime:!0});if(o!==0)return o;if(n){if(e.avatar===n)return-1;if(i.avatar===n)return 1}let s=xo(i.date_last_chat)-xo(e.date_last_chat);if(s!==0)return s;if(r){let t=+(fo(e.name)===r),n=+(fo(i.name)===r);if(t!==n)return n-t}return 0}),e}function es(e,t=``,n=m()){let r=new Map,i=new Map,a=new Map,o=new Map,s=new Map,c=new Map,l=Array.isArray(e)?e:[],u=new Set;for(let e of n?.tags??[])e?.id&&oe(e.name)&&u.add(e.id);let d=u.size>0&&n?.tagMap&&typeof n.tagMap==`object`?n.tagMap:null;for(let e=0;e<l.length;e++){let t=l[e];if(!t||!t.avatar)continue;if(s.set(t.avatar,t),d){let e=d[t.avatar];if(Array.isArray(e)&&e.some(e=>u.has(e)))continue}let n=So(t);c.set(t.avatar,n),To(r,fo(t.name),t),To(i,n.baseKey,t);let f=uo(t.avatar),p=fo(f);To(a,p,t);let m=bo(f).baseKey;m&&m!==p&&To(o,m,t)}for(let[e,n]of r)Eo(n,c,t,e);for(let e of i.values())Eo(e,c,t,``);for(let e of a.values())Eo(e,c,t,``);for(let e of o.values())Eo(e,c,t,``);return{byName:r,byBaseName:i,byAvatarStem:a,byBaseAvatarStem:o,byAvatar:s,versionByAvatar:c,activeAvatar:t}}function ts(e,t,n=``){if(!e)return[];let r=fo(t),i=bo(t).baseKey,a=r?e.byName?.get(r):null,o=i?e.byBaseName?.get(i):null;if(a?.length||o?.length){if(!a?.length)return o;if(!o?.length||a===o)return a;let t=[],n=new Set;for(let e of a)n.has(e.avatar)||(n.add(e.avatar),t.push(e));for(let e of o)n.has(e.avatar)||(n.add(e.avatar),t.push(e));return Eo(t,e.versionByAvatar,e.activeAvatar,r)}let s=n||t,c=fo(s),l=bo(s).baseKey,u=(c?e.byAvatarStem?.get(c):null)||(l?e.byBaseAvatarStem?.get(l):null)||(l?e.byBaseName?.get(l):null);return u?.length?u:[]}async function ns(e=null){let t=e||await a(()=>import(`/scripts/world-info.js`),[],import.meta.url).catch(()=>null),n=Array.isArray(t?.world_names)?t.world_names:m()?.getWorldInfoNames?.()??[],r=new Set;for(let e=0;e<n.length;e++){let t=String(n[e]??``).trim();t&&r.add(t.toLowerCase())}return r}function rs(e,t){let n=String(e??``).trim()||`新世界书`,r=n.toLowerCase();if(!t.has(r))return t.add(r),n;let i=n.replace(/\s*\(\d+\)$/,``)||`新世界书`;for(let e=2;e<1e5;e++){let n=`${i} (${e})`,r=n.toLowerCase();if(!t.has(r))return t.add(r),n}let a=`${i}_${Date.now().toString(36)}`;return t.add(a.toLowerCase()),a}async function is(e,t,{wiMod:n=null,reservedWorlds:r=null,updateList:i=!0}={}){let o=n||await a(()=>import(`/scripts/world-info.js`),[],import.meta.url),s=await ns(o);if(r instanceof Set)for(let e of r)s.add(String(e).toLowerCase());let c=rs(e,s);return r instanceof Set&&r.add(c.toLowerCase()),await o.saveWorldInfo(c,t,!0),i&&await o.updateWorldInfoList?.(),c}function as(e=new Date){let t=e=>String(e).padStart(2,`0`);return`${e.getFullYear()}${t(e.getMonth()+1)}${t(e.getDate())}-${t(e.getHours())}${t(e.getMinutes())}`}function os(e=m()){if(!e||!Array.isArray(e.tags))return null;let t=e.tags.find(e=>e&&oe(e.name));if(!t){let n=0;for(let t of e.tags){let e=Number(t?.sort_order)||0;e>n&&(n=e)}t={id:typeof e.uuidv4==`function`?e.uuidv4():`tag-btu-backup-${Date.now().toString(36)}`,name:ie,folder_type:`NONE`,filter_state:`UNDEFINED`,sort_order:n+1,is_hidden_on_character_card:!1,color:`#64748b`,color2:``,create_date:Date.now()},e.tags.push(t)}return t}async function ss(e,t,n,r,i){try{let{accountStorage:e}=await a(async()=>{let{accountStorage:e}=await import(`/scripts/util/AccountStorage.js`);return{accountStorage:e}},[],import.meta.url);e.setItem(`AlertWI_${t}`,`true`),e.setItem(`AlertRegex_${t}`,`true`)}catch{try{localStorage.setItem(`AlertWI_${t}`,`true`),localStorage.setItem(`AlertRegex_${t}`,`true`)}catch{}}let o=!1,s=i?.extensionSettings;if(s&&typeof s==`object`){Array.isArray(s.character_allowed_regex)&&s.character_allowed_regex.includes(e)&&(s.character_allowed_regex.includes(t)||(s.character_allowed_regex.push(t),o=!0));let i=s.tavern_helper?.script;i&&typeof i==`object`&&(Array.isArray(i.popuped?.characters)&&!i.popuped.characters.includes(t)&&(i.popuped.characters.push(t),o=!0),Array.isArray(i.enabled?.characters)&&i.enabled.characters.includes(e)&&!i.enabled.characters.includes(t)&&(i.enabled.characters.push(t),o=!0),r&&(Array.isArray(i.popuped?.worldbooks)&&!i.popuped.worldbooks.includes(r)&&(i.popuped.worldbooks.push(r),o=!0),n&&Array.isArray(i.enabled?.worldbooks)&&i.enabled.worldbooks.includes(n)&&!i.enabled.worldbooks.includes(r)&&(i.enabled.worldbooks.push(r),o=!0)))}o&&i?.saveSettingsDebounced?.()}function cs(e,t,n,r){let i=String(e??``).trim();if(!i)return!1;let a=new Set((t??[]).filter(Boolean)),o=new Set([...a].map(e=>uo(e))),s=String(r?.chatMetadata?.world_info??``).trim();if(s&&s===i)return!0;let c=Array.isArray(n?.world_info?.charLore)?n.world_info.charLore:[];for(let e of c)if(e?.name&&!o.has(e.name)&&Array.isArray(e.extraBooks)&&e.extraBooks.includes(i))return!0;for(let e of r?.characters??[])if(e?.avatar&&!a.has(e.avatar)&&String(e?.data?.extensions?.world??``).trim()===i)return!0;return!1}async function ls(e,{oldPrimaryWorld:t=``,wiMod:n=null,reservedWorlds:r=null,updateWorldList:i=!1,stamp:o=``}={}){let s=m();if(!s||!e?.avatar)throw Error(`缺少待备份的旧角色卡信息`);let c=o||as(),l=typeof s.getRequestHeaders==`function`?s.getRequestHeaders():{"Content-Type":`application/json`},u=await fetch(`/api/characters/duplicate`,{method:`POST`,headers:l,body:JSON.stringify({avatar_url:e.avatar}),cache:`no-cache`});if(!u.ok)throw Error(`备份旧卡失败（HTTP ${u.status}）`);let d=await u.json().catch(()=>null),f=String(d?.path??``).trim();if(!f||d?.error||f===e.avatar)throw Error(`备份旧卡失败，未生成有效副本`);s.tagMap=s.tagMap||{};let p=Array.isArray(s.tagMap[e.avatar])?[...s.tagMap[e.avatar]]:[],h=os(s),g=[...new Set([...p,...h?.id?[h.id]:[]])];s.tagMap[f]=g,s.saveSettingsDebounced?.();let _=``,v=String(t??``).trim();if(v)try{let e=n||await a(()=>import(`/scripts/world-info.js`),[],import.meta.url).catch(()=>null),t=await ns(e);if(e&&t.has(v.toLowerCase())){let t=await e.loadWorldInfo?.(v);t&&typeof t==`object`&&(_=await is(`${v}-${c}备份`,structuredClone(t),{wiMod:e,reservedWorlds:r,updateList:i}),tt({books:[_]}))}}catch(e){throw Error(`备份旧世界书「${v}」失败：${e?.message||e}`)}let y=`${String(e.name||uo(e.avatar)).trim()}-${c}备份`,b={fav:!1};_&&(b.world=_);try{await fetch(`/api/characters/merge-attributes`,{method:`POST`,headers:l,body:JSON.stringify({avatar:f,name:y,fav:!1,data:{name:y,extensions:b}}),cache:`no-cache`})}catch{}return await ss(e.avatar,f,v,_,s),{backupAvatar:f,backupDisplayName:y,backupWorldName:_}}async function us(e){let t=m();if(!t||!e?.avatar)throw Error(`未找到可导出的旧角色卡`);let n=typeof t.getRequestHeaders==`function`?t.getRequestHeaders():{"Content-Type":`application/json`},r=await fetch(`/api/characters/export`,{method:`POST`,headers:n,body:JSON.stringify({format:`png`,avatar_url:e.avatar})});if(!r.ok)throw Error(`导出失败（HTTP ${r.status}）`);let i=await r.blob(),a=`${uo(e.avatar)||`character`}_backup.png`,o=document.createElement(`a`);return o.href=URL.createObjectURL(i),o.download=a,document.body.appendChild(o),o.click(),URL.revokeObjectURL(o.href),o.remove(),a}async function ds(e){if(!e?.avatar)return null;let t=m(),n=e;if((e.shallow||!e.data||typeof e.data!=`object`||!e.data.extensions)&&t)try{let r=typeof t.getRequestHeaders==`function`?t.getRequestHeaders():{"Content-Type":`application/json`},i=await fetch(`/api/characters/get`,{method:`POST`,headers:r,body:JSON.stringify({avatar_url:e.avatar}),cache:`no-cache`});if(i.ok){let e=await i.json();e&&typeof e==`object`&&(n=e)}}catch{}let r=!!(C(n)||n?.data?.extensions?.fav===!0||n?.data?.extensions?.fav===`true`),i=String(n?.chat??e?.chat??``).replace(/\.jsonl$/i,``).trim(),a=String(n?.data?.extensions?.world??e?.data?.extensions?.world??``).trim();return{avatar:e.avatar,name:String(n?.name??e.name??uo(e.avatar)).trim(),oldFav:r,oldChat:i,oldPrimaryWorld:a,raw:n}}async function fs(e){if(typeof e?.isGenerating==`function`?e.isGenerating():e?.is_send_press)throw Error(`当前正在生成回复，请先停止生成后再更新角色卡`)}async function ps(e){let t=m(),n=await a(()=>import(`/script.js`),[],import.meta.url);await fs(n);let r=new Set((Array.isArray(e)?e:[e]).filter(Boolean)),i=t?.characterId!==void 0&&t?.characterId!==null?Number(t.characterId):-1,o=Number.isInteger(i)&&i>=0?t?.characters?.[i]:null;if(!o?.avatar||!r.has(o.avatar))return{wasActive:!1,avatar:``,chatFile:``,releaseGuard:null};let s=String(t?.chatId||o.chat||``).replace(/\.jsonl$/i,``).trim(),c=lo();try{if(typeof n.closeCurrentChat==`function`&&await n.closeCurrentChat()===!1)throw c(),Error(`当前正在生成回复，请先停止生成后再更新角色卡`)}catch(e){throw c(),e}return{wasActive:!0,avatar:o.avatar,chatFile:s,releaseGuard:c}}async function ms(e,{refreshCharacters:t=!0}={}){if(!e?.wasActive)return;let n=m(),r=await a(()=>import(`/script.js`),[],import.meta.url);try{t&&await n?.getCharacters?.();let i=m()?.characters??[],a=i.findIndex(t=>t?.avatar===e.avatar);if(a>=0){e.chatFile&&(i[a].chat=e.chatFile),typeof r.selectCharacterById==`function`&&await r.selectCharacterById(a,{switchMenu:!1,...e.chatFile?{chatFile:e.chatFile}:{}});let t=String(m()?.chatId??``).replace(/\.jsonl$/i,``).trim();e.chatFile&&t!==e.chatFile&&typeof r.openCharacterChat==`function`&&await r.openCharacterChat(e.chatFile)}}catch(e){console.warn(`[BetterTavern UI] 更新后恢复原聊天会话失败:`,e)}finally{e.releaseGuard?.()}}async function hs(e){if(!e)return;let t=_(e),n=m();try{let t=await a(()=>import(`/script.js`),[],import.meta.url);typeof t.refreshCharacterAvatarImages==`function`&&await t.refreshCharacterAvatarImages(e)}catch{}let r=typeof n?.getThumbnailUrl==`function`?n.getThumbnailUrl(`avatar`,e):`/thumbnail?type=avatar&file=${encodeURIComponent(e)}`,i=`/characters/${encodeURIComponent(e)}`;fetch(r,{method:`GET`,cache:`reload`}).catch(()=>{}),fetch(i,{method:`GET`,cache:`reload`}).catch(()=>{});let o=encodeURIComponent(e);for(let n of document.querySelectorAll(`img`)){if(!(n instanceof HTMLImageElement))continue;let r=n.getAttribute(`src`)||``;if(r&&(r.includes(o)||r.includes(e))&&(r.startsWith(`/thumbnail`)||r.startsWith(`/characters/`))){let e=r.replace(/([?&])(v|t)=\d+/g,`$1`).replace(/[?&]$/,``);n.src=`${e}${e.includes(`?`)?`&`:`?`}v=${t}`}}}async function gs(e,t=`请求失败`){let n=``;try{let t=await e.clone().json();n=String(t?.error||t?.message||``).trim()}catch{try{n=String(await e.text()).trim().slice(0,160)}catch{}}return n||`${t}（HTTP ${e.status}）`}async function _s(e,t){if(!h())return;let n=t?.post_import;if(n?.has_agent_profiles||n?.has_agent_skills)try{(await a(()=>import(`/scripts/tauri/agent-import-postprocess.js`),[],import.meta.url)).enqueueImportedCharacterAgentAssetScan?.({avatarFileName:e,label:uo(e),character:t.character,postImport:n})}catch{}}async function vs(){if(!h())return()=>{};try{let e=await a(()=>import(`/scripts/tauri/agent-import-postprocess.js`),[],import.meta.url);return e.pauseImportedCharacterAgentAssetQueue?.(),()=>{try{e.resumeImportedCharacterAgentAssetQueue?.()}catch{}}}catch{return()=>{}}}function ys(e){return!e||typeof e!=`object`||!e.entries?0:Array.isArray(e.entries)?e.entries.length:typeof e.entries==`object`?Object.keys(e.entries).length:0}async function bs({targetChar:e,file:t=null,fileExt:n=``,stagedPath:r=``,targetName:i=``,originalName:o=``,backupOld:s=!0,worldPolicy:c=`keep`,desiredWorldName:l=``,embeddedBook:u=null,skipCharListRefresh:d=!1,skipActiveSessionManage:f=!1,reservedWorlds:p=null}={}){let g=m();if(!g)throw Error(`酒馆尚未就绪，请刷新后重试`);if(!e?.avatar)throw Error(`未指定要更新的旧角色卡`);if(!t&&!r)throw Error(`缺少用于更新的角色卡文件`);await fs(await a(()=>import(`/script.js`),[],import.meta.url));let _=await ds(e);if(!_)throw Error(`无法读取目标旧卡信息`);let v=_.avatar,b=[],x=``,S=``,C=await a(()=>import(`/scripts/world-info.js`),[],import.meta.url).catch(()=>null);if(s){typeof C?.flushWorldInfoSaves==`function`&&await C.flushWorldInfoSaves(`backup_character_lorebook`);let t=await ls(_.raw||e,{oldPrimaryWorld:_.oldPrimaryWorld,wiMod:C,reservedWorlds:p,updateWorldList:!1});x=t.backupAvatar,S=t.backupWorldName,b.push(S?`旧卡与旧世界书已备份`:`旧卡已备份`)}let w=f?{wasActive:!1,avatar:``,chatFile:``,releaseGuard:null}:await ps([v]),T=w.chatFile||_.oldChat;try{typeof C?.flushWorldInfoSaves==`function`&&await C.flushWorldInfoSaves(`import_character_lorebook`);let e=String(n||(t?.name?.match(/\.(\w+)$/)?.[1]??`png`)).toLowerCase(),f=new FormData;r?f.append(`staged_path`,r):f.append(`avatar`,t),f.append(`file_type`,e),f.append(`user_name`,g.name1??`User`),f.append(`preserved_name`,v);let m=await fetch(`/api/characters/import`,{method:`POST`,headers:y(g),body:f,cache:`no-cache`});if(!m.ok)throw Error(await gs(m,`更新角色卡失败`));let E=await m.json().catch(()=>null);if(!E||E.error||!E.file_name)throw Error(String(E?.error||`更新角色卡失败，文件可能无效或已损坏`));let D=`${E.file_name}.png`,ee=h(),O=_.oldPrimaryWorld,k=_.oldPrimaryWorld?`kept`:`none`,te=!!S,ne=String(l??``).trim(),re=_.oldPrimaryWorld?cs(_.oldPrimaryWorld,[v,x],C,g):!1,ie=!!_.oldPrimaryWorld&&(!ne||ne.toLowerCase()===_.oldPrimaryWorld.toLowerCase()),ae=!!(s&&S&&ie&&!re);if(c===`bind-existing`)O=ne,k=ne?`bound`:`none`,ne&&b.push(`绑定「${ne}」`);else if(c===`import-new`){let e=!1,t=E.lorebook;if(ee&&t&&typeof t==`object`){if(t.status===`decision`&&t.token){let n=globalThis.__TAURITAVERN__?.api?.characterCards?.resolveLorebookAdoption;if(typeof n==`function`){let r=await n(D,ae&&t.can_update?`update`:`adopt`,t.token);typeof C?.completeCharacterLorebookAdoption==`function`&&await C.completeCharacterLorebookAdoption(D,r,{skipPopup:!0,notify:!1}),r?.world&&(O=r.world,k=r.created||r.updated?`created`:`bound`,te=!0,b.push(`世界书「${O}」`),e=!0)}}else t.status===`linked`&&t.world&&(typeof C?.completeCharacterLorebookAdoption==`function`&&await C.completeCharacterLorebookAdoption(D,t,{skipPopup:!0,notify:!1}),O=t.world,k=t.created?`created`:`kept`,t.created&&(te=!0),(t.created||t.world!==_.oldPrimaryWorld)&&b.push(`世界书「${O}」`),e=!0)}if(!e){let e=u;if(!e)try{let t=await fetch(`/api/characters/get`,{method:`POST`,headers:g.getRequestHeaders(),body:JSON.stringify({avatar_url:D}),cache:`no-cache`});if(t.ok){let n=await t.json();e=n?.data?.character_book??n?.character_book??null}}catch{}if(ys(e)>0&&C){let t=typeof C.convertCharacterBook==`function`?C.convertCharacterBook(e):{entries:{}};ae?(await C.saveWorldInfo(_.oldPrimaryWorld,t,!0),O=_.oldPrimaryWorld):O=await is(ne||String(e.name??``).trim()||`${i||_.name} 的世界书`,t,{wiMod:C,reservedWorlds:p,updateList:!1}),k=`created`,te=!0,b.push(`世界书「${O}」`)}}}else O=_.oldPrimaryWorld,k=_.oldPrimaryWorld?`kept`:`none`,ee&&E.lorebook?.status===`linked`&&E.lorebook.created&&(te=!0);let oe={},se={};_.oldFav&&(oe.fav=!0,se.fav=!0),T&&(oe.chat=T),k===`kept`||k===`created`||k===`bound`?se.world=O:c===`keep`&&!_.oldPrimaryWorld&&(se.world=``);let ce=String(i??``).trim(),le=String(o??``).trim();if(ce&&le&&ce!==le&&e!==`json`&&(oe.name=ce,oe.data={...oe.data||{},name:ce}),Object.keys(se).length>0&&(oe.data={...oe.data||{},extensions:{...oe.data?.extensions||{},...se}}),Object.keys(oe).length>0){let e=await fetch(`/api/characters/merge-attributes`,{method:`POST`,headers:g.getRequestHeaders(),body:JSON.stringify({avatar:D,...oe}),cache:`no-cache`});e.ok||console.warn(`[BetterTavern UI] 更新后回写保留元数据失败:`,e.status)}try{let{accountStorage:e}=await a(async()=>{let{accountStorage:e}=await import(`/scripts/util/AccountStorage.js`);return{accountStorage:e}},[],import.meta.url);e.setItem(`AlertWI_${D}`,`true`)}catch{}return await _s(D,E),await hs(D),d||(te&&C&&await C.updateWorldInfoList?.(),await g.getCharacters?.()),w.wasActive&&await ms(w,{refreshCharacters:d}),{avatar:D,backupAvatar:x,backupWorldName:S,worldName:O,worldAction:k,favRestored:_.oldFav,chatRestored:!!T,worldListTouched:te,notes:b,data:E}}catch(e){throw w.wasActive&&await ms(w,{refreshCharacters:!0}),e}}function xs(e){try{let t=new URL(e);return t.protocol===`http:`||t.protocol===`https:`}catch{return!1}}async function Ss({targetChar:e,url:t,backupOld:n=!0,worldPolicy:r=`keep`}={}){let i=m();if(!i)throw Error(`酒馆尚未就绪，请刷新后重试`);if(!e?.avatar)throw Error(`未指定要更新的旧角色卡`);let o=String(t??``).trim();if(!o)throw Error(`请输入有效的角色卡链接`);await fs(await a(()=>import(`/script.js`),[],import.meta.url));let s=globalThis.__TAURITAVERN__?.api?.characterCards;if(h()&&typeof s?.stageFromUrl==`function`){let t=await s.stageFromUrl(o);if(!t?.path)throw Error(`未能从该链接下载到角色卡文件`);let i=(String(t.path).match(/\.(\w+)$/)?.[1]??`png`).toLowerCase();return await bs({targetChar:e,stagedPath:t.path,fileExt:i,backupOld:n,worldPolicy:r})}let c=xs(o)?`/api/content/importURL`:`/api/content/importUUID`,l=await fetch(c,{method:`POST`,headers:i.getRequestHeaders(),body:JSON.stringify({url:o}),cache:`no-cache`});if(!l.ok)throw Error(await gs(l,`从链接获取角色卡失败`));let u=l.headers.get(`X-Custom-Content-Type`);if(u&&u!==`character`)throw Error(`该链接返回的内容不是角色卡文件`);let d=await l.blob();if(!d||d.size===0)throw Error(`链接返回的文件为空`);let f=(l.headers.get(`Content-Disposition`)||``).match(/filename="?([^";\r\n]+)"?/i)?.[1]?.trim()||`character.png`,p=(f.match(/\.(\w+)$/)?.[1]??`png`).toLowerCase();return await bs({targetChar:e,file:new File([d],f,{type:d.type||`application/octet-stream`}),fileExt:p,backupOld:n,worldPolicy:r})}var Cs=`st-ws-favorites`,ws=new Set([`ai-config-button`,`sys-settings-button`,`advanced-formatting-button`,`WI-SP-button`,`user-settings-button`,`backgrounds-button`,`extensions-settings-button`,`persona-management-button`,`rightNavHolder`]),Ts=`better-tavern-ui:ws-outline-prefs:v1`,Es=new Set([`extensions_settings`,`extensions_settings2`,`user-settings-block-content`,`rm_extensions_block`,`left-nav-panel`,`user-settings-block`,`AdvancedFormatting`]),ec=null,tc=new Set;function nc(){if(ec)return ec;try{let e=localStorage.getItem(Ts),t=e?JSON.parse(e):null;if(t&&typeof t==`object`&&!Array.isArray(t))return ec={modules:t.modules&&typeof t.modules==`object`&&!Array.isArray(t.modules)?t.modules:{},favorites:Array.isArray(t.favorites)?t.favorites.filter(e=>e&&typeof e.key==`string`&&typeof e.moduleId==`string`&&typeof e.itemKey==`string`):[]}}catch{}return ec={modules:{},favorites:[]}}function rc(){if(ec)try{localStorage.setItem(Ts,JSON.stringify(ec))}catch{}}function ic(){let e=oc().length;for(let t of[...tc])try{t(e)}catch{}}function ac(e){return typeof e==`function`?(tc.add(e),()=>tc.delete(e)):()=>{}}function oc(){return nc().favorites}function sc(){return nc().favorites.length}function cc(e,t){return`${e}::${t}`}function lc(e,t){let n=cc(e,t);return nc().favorites.some(e=>e.key===n)}function uc({moduleId:e,itemKey:t,label:n,kind:r=`anchor`,parentKey:i=``,icon:a=``,toolSource:o=``}){if(!e||!t)return!1;let s=nc(),c=cc(e,t),l=s.favorites.findIndex(e=>e.key===c),u=!1;return l>=0?s.favorites.splice(l,1):(s.favorites.push({key:c,moduleId:e,itemKey:t,label:String(n||``).trim()||t,kind:r,parentKey:i||``,icon:a||``,toolSource:o||``}),u=!0),rc(),ic(),u}function dc(e){let t=nc(),n=t.favorites.findIndex(t=>t.key===e);return n<0?!1:(t.favorites.splice(n,1),rc(),ic(),!0)}function fc(e,t,n){if(!e||!t||!n)return;let r=nc(),i=cc(e,t),a=r.favorites.find(e=>e.key===i);a&&a.label!==n&&(a.label=n,rc())}function pc(e){if(!Array.isArray(e)||e.length===0)return;let t=nc(),n=new Map(t.favorites.map(e=>[e.key,e])),r=[],i=new Set;for(let t of e){let e=n.get(t);e&&!i.has(t)&&(i.add(t),r.push(e))}for(let e of t.favorites)i.has(e.key)||r.push(e);t.favorites=r,rc(),ic()}function mc(e){let t=nc();t.modules[e]&&typeof t.modules[e]==`object`||(t.modules[e]={order:[],hidden:[]});let n=t.modules[e];return Array.isArray(n.order)||(n.order=[]),Array.isArray(n.hidden)||(n.hidden=[]),n}function hc(e){let t=nc().modules[e];return!t||typeof t!=`object`?{order:[],hidden:[]}:{order:Array.isArray(t.order)?t.order:[],hidden:Array.isArray(t.hidden)?t.hidden:[]}}function gc(e){let t=hc(e);return t.order.length>0||t.hidden.length>0}function _c(e,t){if(!e||!Array.isArray(t))return;let n=mc(e),r=[],i=new Set;for(let e of t)typeof e==`string`&&e&&!i.has(e)&&(i.add(e),r.push(e));for(let e of n.order)typeof e==`string`&&e&&!i.has(e)&&(i.add(e),r.push(e));n.order=r,rc()}function vc(e,t,n){if(!e||!t)return;let r=mc(e),i=r.hidden.indexOf(t);n?i<0&&r.hidden.push(t):i>=0&&r.hidden.splice(i,1),rc()}function yc(e){if(!e)return;let t=nc();Object.hasOwn(t.modules,e)&&(delete t.modules[e],rc())}function bc(e,t=``){if(e.id===`__top__`||e.id===`us-top`||e.kind===`tt-assistant`)return`id:${e.id}`;let n=e.el,r=String(e.label||``).trim().toLowerCase();if(d(n)){let t=n.id||``;if(t&&!Es.has(t))return`el:${t}`;let i=(n.hasAttribute(`script_id`)?n:n.closest?.(`[script_id]`))?.getAttribute?.(`script_id`)||``;if(i)return`script:${i}:${r||e.kind}`}return`${e.kind===`anchor-sub`&&t?`sub:${t}:`:`lbl:${e.kind}:`}${r||e.id}`}function xc(e){return!(!e||e.id!==`__top__`&&e.id!==`us-top`&&e.kind!==`tt-assistant`)}function Sc(e,t){if(!Array.isArray(t)||t.length===0)return[];let n=[],r=[],i=null,a=new Map,o=e=>{let t=(a.get(e)||0)+1;return a.set(e,t),t===1?e:`${e}#${t}`};for(let e of t)if(xc(e)){let t=o(bc(e));n.push({...e,key:t,parentKey:``,hidden:!1,pinnedTop:!0}),i=null}else if(e.kind===`anchor-sub`&&i){let t=o(bc(e,i.primary.key));i.subs.push({...e,key:t,parentKey:i.primary.key,hidden:!1,pinnedTop:!1})}else{let t=o(bc(e));i={primary:{...e,key:t,parentKey:``,hidden:!1,pinnedTop:!1},subs:[]},r.push(i)}let s=hc(e),c=new Map;s.order.forEach((e,t)=>c.set(e,t));let l=new Set(s.hidden),u=e=>{let t=e.map((e,t)=>({entry:e,idx:t,pos:c.has(e.key)?c.get(e.key):2**53-1}));return t.sort((e,t)=>e.pos-t.pos||e.idx-t.idx),t.map(e=>e.entry)},d=r.map((e,t)=>{e.primary.hidden=l.has(e.primary.key);for(let t of e.subs)t.hidden=l.has(t.key);let n=u(e.subs.filter(e=>!e.hidden)),r=u(e.subs.filter(e=>e.hidden));return e.subs=[...n,...r],{block:e,idx:t,hidden:e.primary.hidden,pos:c.has(e.primary.key)?c.get(e.primary.key):2**53-1}});d.sort((e,t)=>e.hidden===t.hidden?e.pos-t.pos||e.idx-t.idx:e.hidden?1:-1);let f=[...n];for(let{block:e}of d){f.push(e.primary);for(let t of e.subs)f.push({...t,groupHidden:e.primary.hidden})}return f}function Cc(e){return d(e)?e.classList.contains(`inline-drawer`)||e.classList.contains(`st-ws-sec-block`)||e.classList.contains(`st-set-card`)||e.id===`completion_prompt_manager`?!1:e.matches(`h1, h2, h3, h4, h5, .standoutHeader, .title_restorable, .st-set-subhead`):!0}function wc(e){if(!d(e))return!1;if(e.classList.contains(`st-ws-ext-flat-cols`)||e.classList.contains(`st-ws-stack-cols`)||e.classList.contains(`st-set-page`))return!0;let t=getComputedStyle(e);return t.display===`block`||t.display===`flex`&&t.flexDirection===`column`}function Tc(e,t,n,r){if(!d(e)||Cc(e))return null;if(n===`extensions`&&d(r)&&r.contains(e)){let t=e.parentElement;for(;t&&t!==r&&(t.id===`extensions_settings`||t.id===`extensions_settings2`||getComputedStyle(t).display===`contents`);)t=t.parentElement;if(t===r)return{host:r,itemEl:e}}let i=e.parentElement;return!d(i)||t&&!t.contains(i)&&i!==t||!wc(i)?null:{host:i,itemEl:e}}function Ec(e){if(d(e)){e.classList.remove(`st-ws-ext-flat-cols`,`st-ws-order-parent`,`st-ws-order-item`,`st-ws-block-hidden`,`st-ws-sec-collapsed`),e.style.removeProperty(`--btu-ws-order`);for(let t of e.querySelectorAll(`.st-ws-ext-flat-cols, .st-ws-order-parent, .st-ws-order-item, .st-ws-block-hidden, .st-ws-sec-collapsed`))t.classList.remove(`st-ws-ext-flat-cols`,`st-ws-order-parent`,`st-ws-order-item`,`st-ws-block-hidden`,`st-ws-sec-collapsed`),t.style.removeProperty(`--btu-ws-order`)}}function el({scope:e,mode:t,items:n,setDrawerOpen:r}){if(!d(e)||!Array.isArray(n))return;Ec(e);let i=n.some(e=>e.hidden);if(!(n.length>1)&&!i)return;let a=null;if(t===`extensions`){let t=e.querySelector(`#extensions_settings`),n=e.querySelector(`#extensions_settings2`),r=t?.parentElement||n?.parentElement;d(r)&&r!==e&&(a=r)}let o=new Map,s=0;for(let r of n){if(r.pinnedTop||!d(r.el))continue;let n=Tc(r.el,e,t,a);if(!n)continue;let{host:i,itemEl:c}=n;o.has(i)||o.set(i,[]);let l=o.get(i);l.some(e=>e.itemEl===c)||l.push({itemEl:c,item:r,seq:++s})}for(let[e,t]of o){if(!(t.some(e=>e.item.hidden)||nl(t.map(e=>e.itemEl))))continue;e===a?e.classList.add(`st-ws-ext-flat-cols`):e.classList.add(`st-ws-order-parent`);let n=100,i=9e4,o=new Set;for(let{itemEl:e,item:a}of t){let t=a.hidden?++i:++n;o.add(e),e.classList.add(`st-ws-order-item`),e.style.setProperty(`--btu-ws-order`,String(t)),a.hidden&&(e.classList.add(`st-ws-block-hidden`),rl(e,r))}if(e===a){let t=5e4;for(let n of tl(e)){if(o.has(n)||getComputedStyle(n).visibility===`hidden`)continue;let e=n.getBoundingClientRect();e.width<16||e.height<12||(n.classList.add(`st-ws-order-item`),n.style.setProperty(`--btu-ws-order`,String(++t)))}}}}function tl(e,t=[],n=0){if(!d(e)||n>5)return t;for(let r of e.children){if(!d(r))continue;let e=getComputedStyle(r);e.display!==`none`&&(e.display===`contents`?tl(r,t,n+1):t.push(r))}return t}function nl(e){if(e.length<2)return!1;for(let t=1;t<e.length;t++)if(e[t-1].compareDocumentPosition(e[t])&Node.DOCUMENT_POSITION_PRECEDING)return!0;return!1}function rl(e,t){if(!d(e))return;if(e.classList.contains(`inline-drawer`)){t?.(e,!1);return}if(e.tagName?.toUpperCase()===`DETAILS`){e.open=!1;return}let n=e.querySelector(`:scope > .inline-drawer`)||e.querySelector(`.inline-drawer`);d(n)&&!e.classList.contains(`st-ws-sec-block`)?t?.(n,!1):(e.classList.contains(`st-ws-sec-block`)||e.classList.contains(`st-set-card`))&&e.classList.add(`st-ws-sec-collapsed`)}var il=[`style/core.css`],al=[`style/tokens.css`,`style/chrome.css`,`style/shelf.css`],ol=[`st-dragging-card`,`st-dragging-tag`,`st-dragging-wi-book`,`st-dragging-wi-group`],sl=[`application/x-st-char-idx`,`application/x-st-char-avatars`,`application/x-st-tag-ids`,`application/x-st-wi-books`,`application/x-st-wi-groups`],cl=`[data-drop-tag], [data-drop-fav], [data-drop-create-tag], [data-drop-tag-order], [data-drop-delete-chars], [data-drop-delete-tags], [data-idx], [data-drop-wi-group], [data-drop-wi-create-group], [data-drop-wi-global], [data-drop-wi-group-order], [data-drop-delete-wi]`,ll=null,ul=`0`,dl=!0,fl=``,pl=0,ml=0,hl=new Map,gl=new Map,_l=new Set;function vl(e,t,{beforeSkin:n=!1}={}){if(hl.get(e)?.isConnected)return Promise.resolve();let r=pl,i=document.createElement(`link`);i.rel=`stylesheet`,i.dataset.stModernUi=e;let a=ll||new URL(`./`,String(import.meta.url));i.href=`${new URL(e,a).href}?b=${encodeURIComponent(t||fl||ul)}`;let o=new Promise(t=>{i.onload=()=>{r!==pl&&i.remove(),t()},i.onerror=()=>{console.warn(`[BetterTavern UI] 样式加载失败:`,e),r!==pl&&i.remove(),t()}});if(n){let e=document.head.querySelector(`#st-modern-skin-vars, link[data-st-modern-skin-css]`);e?document.head.insertBefore(i,e):document.head.appendChild(i)}else document.head.appendChild(i);return hl.set(e,i),o}async function yl({forceBust:e=!1,bust:t=``}={}){let n=t||(e?`${ul}+${Date.now().toString(36)}`:ul);fl=n,await Promise.all((dl?il:al).map(e=>vl(e,n)))}function bl(e){_l.add(e);let t=gl.get(e);if(t)return t;let n=vl(e,fl||ul,{beforeSkin:!0});return gl.set(e,n),n}function xl({resetLazyCss:e=!0}={}){pl+=1;for(let e of hl.values())e.remove();hl.clear(),gl.clear(),e&&_l.clear()}async function Sl(){let e=[..._l];xl({resetLazyCss:!1});let t=`${ul}+${Date.now().toString(36)}`;fl=t,await Promise.all([yl({bust:t}),...e.map(e=>vl(e,t,{beforeSkin:!0}))])}var Cl=null,wl=null;function Tl(e){let t=Math.round(Number(e));return Number.isFinite(t)?Math.min(28,Math.max(2,t)):10}function El(){return Cl?Promise.resolve(Cl):(wl||(wl=a(()=>import(`./chunks/fast-blur.BjAyr-D7.js`).then(e=>(Cl=e,e)),[],import.meta.url).catch(e=>(wl=null,console.error(`[BetterTavern UI] 加载快速模糊模块失败:`,e),null))),wl)}function eu({enabled:e,radius:t}={}){if(!e)return Cl?.syncFastBlur?.({enabled:!1,radius:t}),Promise.resolve();let n=ml;return El().then(e=>{e&&n===ml&&e.syncFastBlur({enabled:!0,radius:t})})}function tu(e){Cl?.refreshFastBlur?.(e)}function nu(e=10){return Cl?Cl.getFastBlurRadius():Tl(e)}var ru=null,iu=null,au=!1,ou=null,su=!1,cu=0;function lu(e){if(ol.some(e=>document.body.classList.contains(e)))return!0;let t=e.dataTransfer?.types;if(!t)return!1;let n=[...t];return sl.some(e=>n.includes(e))}function uu(e){if(lu(e))return!1;let t=e.dataTransfer?.types;if(!t||![...t].includes(`Files`))return!1;let n=e.dataTransfer?.items;return!(n&&n.length>0&&![...n].some(e=>e.kind===`file`))}function du(e){!lu(e)&&uu(e)&&(e.preventDefault(),cu+=1,vu().then(e=>{e&&cu>0&&e.syncEarlyDragDepth?.(cu)}))}function fu(e){!lu(e)&&uu(e)&&(e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect=`copy`))}function pu(e){!lu(e)&&uu(e)&&(cu=Math.max(0,cu-1))}function mu(e){if(lu(e)){if(!e.target?.closest?.(cl)){e.preventDefault(),e.stopPropagation();for(let e of ol)document.body.classList.remove(e)}return}if(!uu(e))return;e.preventDefault(),e.stopPropagation();let t=e.dataTransfer?.files?[...e.dataTransfer.files]:[];cu=0,t.length>0&&vu().then(e=>e?.importDroppedFiles?.(t))}function hu(){su||(su=!0,cu=0,window.addEventListener(`dragenter`,du,!0),window.addEventListener(`dragover`,fu,!0),window.addEventListener(`dragleave`,pu,!0),window.addEventListener(`drop`,mu,!0))}function gu(){su&&(su=!1,cu=0,window.removeEventListener(`dragenter`,du,!0),window.removeEventListener(`dragover`,fu,!0),window.removeEventListener(`dragleave`,pu,!0),window.removeEventListener(`drop`,mu,!0))}function _u(){return ru?Promise.resolve(ru):(iu||(iu=a(()=>import(`./chunks/importer.DwhF7GUp.js`).then(e=>(ru=e,e)),[],import.meta.url).catch(e=>(iu=null,console.error(`[BetterTavern UI] 加载导入模块失败:`,e),null))),iu)}async function vu(){let e=ml,[,t]=await Promise.all([bl(`style/importer.css`),_u()]);return!t||e!==ml?null:(au||(gu(),t.mountImporter(ou??{}),au=!0),t)}function yu(e={}){ou=e,au||hu()}async function bu(e){(await vu())?.openImporter(e)}function xu(){au&&ru?.closeImporter?.()}function Su(){return!!(au&&ru?.isImporterOpen?.())}var Cu=null,wu=null,Tu=!1,Eu=null;function ed(){return Cu?Promise.resolve(Cu):(wu||(wu=a(()=>import(`./chunks/detail.CuYLfwd4.js`).then(e=>(Cu=e,e)),[],import.meta.url).catch(e=>(wu=null,console.error(`[BetterTavern UI] 加载角色详情模块失败:`,e),null))),wu)}async function td(){let e=ml,[,t]=await Promise.all([bl(`style/detail.css`),ed()]);return!t||e!==ml?null:(Tu||(t.mount(Eu??{}),Tu=!0),t)}function nd(e={}){Eu=e}async function rd(e,t){(await td())?.open(e,t)}async function id(e){(await td())?.openCurrent(e)}function ad(){Tu&&Cu?.close?.()}function od(){return!Tu||!Cu?!1:typeof Cu.handleBack==`function`?!!Cu.handleBack():Cu.isOpen?.()?(Cu.close?.(),!0):!1}function sd(){return!!(Tu&&Cu?.isOpen?.())}function cd(){Tu&&(Cu?.unmount?.(),Tu=!1),Eu=null}var ld=null,ud=null,dd=!1,fd=null;function pd(){return ld?Promise.resolve(ld):(ud||(ud=a(()=>import(`./chunks/timeline.DeKRDvDT.js`).then(e=>(ld=e,e)),[],import.meta.url).catch(e=>(ud=null,console.error(`[BetterTavern UI] 加载时间线模块失败:`,e),null))),ud)}async function md(){let e=ml,[,t]=await Promise.all([bl(`style/timeline.css`),pd()]);return!t||e!==ml?null:(dd||(t.mount(fd??{}),dd=!0),t)}function hd(e={}){fd=e}async function gd(e){(await md())?.open(e)}function _d(){dd&&(ld?.unmount?.(),dd=!1),fd=null}var vd=null,yd=null,bd=!1,xd=null;function Sd(){return vd?Promise.resolve(vd):(yd||(yd=a(()=>import(`./chunks/workspace.B87EoooT.js`).then(e=>(vd=e,e)),[],import.meta.url).catch(e=>(yd=null,console.error(`[BetterTavern UI] 加载设置工作台模块失败:`,e),null))),yd)}async function Cd(){let e=ml,[,t]=await Promise.all([bl(`style/workspace.css`),Sd()]);return!t||e!==ml?null:(bd||(t.mountWorkspace(xd??{}),bd=!0),t)}function wd(e={}){xd=e}async function Td(e,t){(await Cd())?.openWorkspace(e,t)}function Ed(){bd&&vd?.closeWorkspace?.()}function ef(){return!!(bd&&vd?.handleWorkspaceBack?.())}function tf(){return!!(bd&&vd?.isWorkspaceOpen?.())}function nf(){return bd?vd?.getActiveWorkspaceModule?.()??null:null}var rf=null,af=null;function of(){return rf?Promise.resolve(rf):(af||(af=a(()=>import(`./chunks/worldinfo.PBGuISFF.js`).then(e=>(rf=e,e)),[],import.meta.url).catch(e=>(af=null,console.error(`[BetterTavern UI] 加载世界书模块失败:`,e),null))),af)}async function sf(e,t={}){let n=ml,[,r]=await Promise.all([bl(`style/worldinfo.css`),of()]);r&&n===ml&&e?.isConnected&&nf()===`worldinfo`&&await r.mountWorldInfoView(e,t)}function cf(){rf?.unmountWorldInfoView?.()}function lf(){return rf?rf.refreshWorldInfoView?.():void 0}function uf(){return!!rf?.handleWorldInfoBack?.()}async function df(){return(await of())?.syncNativeWorldInfoSelectUI?.()}async function ff(e,t){let n=await of();if(!n)throw Error(`世界书模块加载失败`);return n.deleteWorldBooksSilently(e,t)}var pf=null,mf=null;function hf(){return pf?Promise.resolve(pf):(mf||(mf=a(()=>import(`./chunks/extensions-manager.DWuDlGXj.js`).then(e=>(pf=e,e)),[],import.meta.url).catch(e=>(mf=null,console.error(`[BetterTavern UI] 加载第三方扩展管理模块失败:`,e),null))),mf)}async function gf(e={}){let t=ml,[,n]=await Promise.all([bl(`style/extensions-manager.css`),hf()]);n&&t===ml&&await n.openExtensionsManager(e)}function _f(){return!!pf?.handleExtensionsManagerBack?.()}var vf=null,yf=null,bf=!1,xf=null,Sf=null;function Cf(){return xf?Promise.resolve(xf):(Sf||(Sf=a(()=>import(`./chunks/onboarding.02sXaqSg.js`).then(e=>(xf=e,e)),[],import.meta.url).catch(e=>(Sf=null,console.error(`[BetterTavern UI] 加载首次引导模块失败:`,e),null))),Sf)}async function wf(e={}){let t=ml,[,n]=await Promise.all([bl(`style/workspace.css`),Cf()]);n&&t===ml&&n.openOnboardingModal(e)}function Tf(){return!!xf?.handleOnboardingBack?.()}function Ef(){return vf?Promise.resolve(vf):(yf||(yf=a(()=>import(`./chunks/reader-tools.PqK56nQR.js`).then(e=>(vf=e,e)),[],import.meta.url).catch(e=>(yf=null,console.error(`[BetterTavern UI] 加载阅读划词模块失败:`,e),null))),yf)}async function ep(){let e=ml,[,t]=await Promise.all([bl(`style/reader-tools.css`),Ef()]);return!t||e!==ml?null:(bf||(t.mountReaderTools(),bf=!0),t)}async function tp(e=`notes`,t={}){(await ep())?.openReaderDrawer?.(e,t)}function np(){return!!(bf&&vf?.handleReaderToolsBack?.())}function rp(){bf&&vf?.notifyReaderMarksChanged?.()}var ip=0,ap=0;function op(){ip&&(clearTimeout(ip),ip=0),ap&&typeof cancelIdleCallback==`function`&&(cancelIdleCallback(ap),ap=0)}function sp(){if(navigator.connection?.saveData)return;op();let e=ml,t=()=>{ip=ap=0,e===ml&&(ed(),Sd())};ip=window.setTimeout(()=>{ip=0,e===ml&&(typeof requestIdleCallback==`function`?ap=requestIdleCallback(t,{timeout:3e3}):t())},1800)}function cp(){ml+=1,op(),gu(),au&&(ru?.unmountImporter?.(),au=!1),ou=null,pf?.unmountExtensionsManager?.(),cd(),_d(),bd&&(vd?.unmountWorkspace?.(),bd=!1),xd=null,cf(),bf&&(vf?.unmountReaderTools?.(),bf=!1),xf?.closeOnboardingModal?.(),Cl?.unmountFastBlur?.()}var lp=150,up=2,dp=768,fp=12e3,pp=[{value:`toast-top-left`,label:`左上`},{value:`toast-top-center`,label:`顶部居中`},{value:`toast-top-right`,label:`右上`},{value:`toast-bottom-left`,label:`左下`},{value:`toast-bottom-center`,label:`底部居中`},{value:`toast-bottom-right`,label:`右下`}],mp=[{value:`dismiss`,label:`点击清除`},{value:`open`,label:`打开通知中心并展开`}],hp=new Set(pp.map(e=>e.value)),gp={error:{label:`错误`,icon:`fa-solid fa-circle-xmark`,defaultTimeout:8e3},warning:{label:`警告`,icon:`fa-solid fa-triangle-exclamation`,defaultTimeout:6e3},success:{label:`成功`,icon:`fa-solid fa-circle-check`,defaultTimeout:4e3},info:{label:`提示`,icon:`fa-solid fa-circle-info`,defaultTimeout:4e3}},_p=new Set([`SlashCommandParserError`,`SlashCommandExecutionError`,`Slash Command Execution Error`]),vp=!1,yp=!1,bp=null,xp=null,Sp=0,N=[],Cp=[],wp=[],P=null,Tp=0,Ep=0,em=new WeakMap,tm=new Set,nm=new Set,F=null,rm=null,im=null,am=null,om=null,I=null,sm=!1,cm=!1,lm=`all`,um=`all`,dm=``,fm=0,pm=new Set,mm=0,hm=null,gm=null,_m=null,vm=null,ym=null,bm=!1,xm=`toast-top-center`;function Sm(){return(window.innerWidth||1024)<=dp}function Cm(e){let t=String(e||``).trim();return hp.has(t)?t:`toast-top-center`}function wm(){try{let e=document.getElementById(`toastr_position`)?.value;if(e&&hp.has(e))return e}catch{}try{let e=globalThis.toastr?.options?.positionClass;if(e&&hp.has(e))return e}catch{}return xm||`toast-top-center`}function Tm(e){let t=Cm(e);xm=t;try{globalThis.toastr?.options&&(globalThis.toastr.options.positionClass=t)}catch{}try{let e=document.getElementById(`toastr_position`);e&&e.value!==t&&(typeof globalThis.jQuery==`function`?globalThis.jQuery(e).val(t).trigger(`change`):(e.value=t,e.dispatchEvent(new Event(`change`,{bubbles:!0}))))}catch{}tg()}function Em(){let e=document.body;if(e?.classList.contains(`st-shelf-open`))return document.getElementById(`st-ext-manager`)?.classList.contains(`is-open`)?{kind:`shelf`,key:`shelf`,label:`首页 · 扩展管理`,shortLabel:`首页`}:e.classList.contains(`st-ws-open`)?{kind:`shelf`,key:`shelf`,label:`首页 · 设置`,shortLabel:`首页`}:{kind:`shelf`,key:`shelf`,label:`首页`,shortLabel:`首页`};let t=function(){try{return globalThis.SillyTavern?.getContext?.()??null}catch{return null}}();if(t?.groupId&&Array.isArray(t.groups)){let e=t.groups.find(e=>String(e?.id)===String(t.groupId)),n=String(e?.name||`群聊`).trim();return{kind:`group`,key:`group:${t.groupId}`,label:`群聊 · ${n}`,shortLabel:n}}let n=t?.characterId;if(n!=null&&t?.characters?.[n]){let e=t.characters[n],r=String(e?.name||`角色卡`).trim();return{kind:`char`,key:e?.avatar?`char:${e.avatar}`:`char:${n}`,label:r,shortLabel:r}}return{kind:`temp`,key:`temp`,label:`临时对话`,shortLabel:`临时对话`}}function eh(e,{isHtml:t=!1}={}){if(e==null)return{plainText:``,hasPre:!1,codeBlock:``,summaryLines:[]};if(typeof e==`string`&&(!t||!/[<&]/.test(e))){let t=e.replace(/\r\n/g,`
`).trim();return{plainText:t,hasPre:!1,codeBlock:``,summaryLines:t?[t]:[]}}let n=document.createElement(`div`);if(typeof e==`string`)n.innerHTML=e;else if(d(e))n.appendChild(e.cloneNode(!0));else if(typeof e==`object`&&e.jquery&&e[0])n.appendChild(e[0].cloneNode(!0));else{let t=String(e).trim();return{plainText:t,hasPre:!1,codeBlock:``,summaryLines:t?[t]:[]}}let r=[...n.querySelectorAll(`pre`)],i=r.map(e=>(e.textContent||``).replace(/\r\n/g,`
`).replace(/^\n+|\n+$/g,``)).filter(Boolean);for(let e of r)e.remove();for(let e of n.querySelectorAll(`br`))e.replaceWith(`
`);for(let e of n.querySelectorAll(`div, p, li, h1, h2, h3, h4`))e.append(`
`);let a=(n.textContent||``).replace(/\r\n/g,`
`).split(`
`).map(e=>e.replace(/[ \t]+/g,` `).trim()).filter(Boolean).join(`
`),o=i.join(`

`);return{plainText:[a,o].filter(Boolean).join(`
`),hasPre:i.length>0,codeBlock:o,summaryLines:a?a.split(`
`):[]}}function th(e,t=!1){return eh(e,{isHtml:t}).plainText}function nh(e){let t=Math.max(0,Math.floor((Date.now()-e)/1e3));if(t<10)return`刚刚`;if(t<60)return`${t}秒前`;let n=Math.floor(t/60);if(n<60)return`${n}分钟前`;let r=Math.floor(n/60);return r<24?`${r}小时前`:`${Math.floor(r/24)}天前`}function rh(e){let t=new Date(e),n=e=>String(e).padStart(2,`0`);return`${n(t.getHours())}:${n(t.getMinutes())}:${n(t.getSeconds())}`}async function ih(e){let t=String(e||``);if(!t)return!1;try{if(navigator.clipboard?.writeText)return await navigator.clipboard.writeText(t),!0}catch{}try{let e=document.createElement(`textarea`);e.value=t,e.setAttribute(`readonly`,``),e.style.cssText=`position:fixed;left:-9999px;top:0;opacity:0;`,document.body.appendChild(e),e.select();let n=document.execCommand(`copy`);return e.remove(),n}catch{return!1}}function ah(e){let t=[];e.titleText&&t.push(e.titleText);let n=e.domMessageNode?th(e.domMessageNode,!0):e.plainText;return n&&t.push(n),t.join(`
`)}function oh(e){let t=`[${rh(e.timestamp)}] [${e.origin?.label||`首页`}]${e.count>1?` (×${e.count})`:``}${e.titleText?` ${e.titleText}`:``}`,n=e.domMessageNode?th(e.domMessageNode,!0):e.plainText;return n?`${t}
${n}`:t}function sh(e){return typeof globalThis.jQuery==`function`?globalThis.jQuery(e):e}function ch(e){return e?d(e)?e:typeof e==`object`&&e[0]&&d(e[0])?e[0]:null:null}function lh(e){try{let t=window.getSelection?.();if(!t||t.isCollapsed||!t.toString().trim())return!1;let n=t.anchorNode,r=t.focusNode;return!!(n&&e.contains(n)||r&&e.contains(r))}catch{return!1}}function uh(e){if(!e)return!1;try{let t=globalThis.jQuery;return typeof t?._data==`function`&&!!t._data(e,`events`)?.click?.length}catch{return!1}}function dh(e){if(!e||!d(e))return!1;if(typeof e.onclick==`function`||e.hasAttribute(`onclick`)||uh(e)||e.querySelector(`a[href], button, [onclick], [role="button"]`))return!0;let t=e.querySelectorAll(`*`),n=Math.min(t.length,64);for(let e=0;e<n;e+=1){let n=t[e];if(typeof n.onclick==`function`||uh(n))return!0}return!1}function fh(e,t){if(t||!e||typeof e!=`string`||!/<(?:a\b|button\b)|on(?:click|pointerup|mouseup)\s*=|role\s*=\s*['"]button['"]/i.test(e))return!1;let n=document.createElement(`div`);return n.innerHTML=e,dh(n)}function ph(e){return!!e?.closest?.(`input:not([type="button"]):not([type="submit"]), textarea, select`)}function mh(e,t,n){if(e?.hasExternalOnClick&&typeof e.options?.onclick==`function`)try{e.options.onclick.call(t||e.toastEl||null,n)}catch(e){console.error(`[BetterTavern UI] toast onclick error:`,e)}}function hh(e){if(!e)return;let t=e.querySelector(`i`);if(t){let n=t.className;t.className=`fa-solid fa-check`,e.classList.add(`is-copied`),clearTimeout(e._copyTimer),e._copyTimer=window.setTimeout(()=>{t.className=n,e.classList.remove(`is-copied`)},1200)}}function gh(){return j().notifClickAction===`open`?`open`:`dismiss`}function _h(){let e=j(),t=e.modernNotifications!==!1,n=t&&e.notifShowBadge!==!1,r=0,i=0;for(let e of N)e.missed&&!e.read&&(r+=1,e.level===`error`&&(i+=1));return{enabled:t,allowDot:n,unreadCount:r,unreadErrorCount:i,showDot:n&&r>0,hasError:i>0,totalCount:N.length}}function vh(e){if(typeof e!=`function`)return()=>{};nm.add(e);try{e(_h())}catch{}return()=>{nm.delete(e)}}function yh(){let e=_h();for(let t of[...nm])try{t(e)}catch{}}function bh(e){if(!e)return;let t=!e.read||e.missed;e.read=!0,e.missed=!1,t&&yh()}function xh(e){!e||e.isPersistent||e.read||e.missed||(e.missed=!0,yh())}function Sh(){let e=!1;for(let t of N)(!t.read||t.missed)&&(t.read=!0,t.missed=!1,e=!0);Tp=Ep=0,cg(),e&&yh()}function Ch(e){for(N.unshift(e);N.length>lp;){let e=-1;for(let t=N.length-1;t>=0;--t)if(N[t].level!==`error`){e=t;break}e<0&&(e=N.length-1),N.splice(e,1)}sm&&Eg()}function wh(e,t,n){let r=Date.now(),i=[...Cp];P&&i.push(P);for(let r of i)if(!r.isPersistent&&!r.isActionable&&r.level===e&&r.titleText===t&&r.plainText===n)return{record:r,isVisible:!0};let a=N[0];return a&&!a.isPersistent&&!a.isActionable&&a.level===e&&a.titleText===t&&a.plainText===n&&r-a.timestamp<=fp?{record:a,isVisible:!1}:null}function Th(e,t,n){for(let r of wp)if(r.isActionable&&r.hasExternalOnClick&&!r.domMessageNode&&!r.dismissed&&r.toastEl?.isConnected&&r.level===e&&r.titleText===t&&r.plainText===n)return r;return null}function Eh(){for(let e of[wp,Cp])for(let t=e.length-1;t>=0;--t){let n=e[t];n.toastEl&&!n.toastEl.isConnected&&(ng(n),n.dismissed=!0,n.slotEl?.remove(),n.slotEl=null,n.toastEl=null,e.splice(t,1))}P&&P.toastEl&&!P.toastEl.isConnected&&(ng(P),P.dismissed=!0,P.toastEl=null,P=null)}function eg({promote:e=!1}={}){if(!F||!F.isConnected)return;let t=(Eh(),Cp.length>0||wp.length>0||P!==null||Ep>0);if(F.classList.toggle(`is-empty`,!t),typeof F.showPopover==`function`)try{if(t){let t=F.matches(`:popover-open`);t&&e?(F.hidePopover(),F.showPopover()):t||F.showPopover()}else F.matches(`:popover-open`)&&F.hidePopover()}catch{}}function tg(){if(!F)return;let e=Sm(),t=Cm(xm);F.dataset.mode=e?`mobile`:`desktop`,F.dataset.pos=t;let n=t.includes(`bottom`),r=t.includes(`left`),i=t.includes(`right`);F.dataset.vEdge=n?`bottom`:`top`,F.dataset.hEdge=r?`left`:i?`right`:`center`}function ng(e){e?.timerId&&(clearTimeout(e.timerId),e.timerId=0)}function rg(e,t,n){if(!e||e.isPersistent)return;ng(e);let r=n??e.remainingMs??e.durationMs;!Number.isFinite(r)||r<=0||(e.remainingMs=r,e.timerStartedAt=performance.now(),e.timerId=window.setTimeout(()=>{e.timerId=0,e.remainingMs=0,e.toastEl&&lh(e.toastEl)||t()},r))}function ig(e){if(!e||e.isPersistent||!e.timerId)return;let t=performance.now()-(e.timerStartedAt||performance.now());e.remainingMs=Math.max(800,(e.remainingMs||e.durationMs)-t),ng(e)}function ag(e,t){!e||e.isPersistent||e.dismissed||e.expanded||e.toastEl&&lh(e.toastEl)||rg(e,t,Math.max(1200,e.remainingMs||e.extendedMs||1800))}function og(e,t,{allowLiveNode:n=!1}={}){if(e.textContent=``,e.classList.remove(`is-html`),n&&t.domMessageNode)e.classList.add(`is-html`),e.appendChild(t.domMessageNode);else if(t.hasPre){if(e.classList.add(`is-html`),t.summaryLines?.length){let n=document.createElement(`div`);n.className=`st-nt-summary`,n.textContent=t.summaryLines.join(`
`),e.appendChild(n)}if(t.codeBlock){let n=document.createElement(`pre`);n.className=`st-nt-pre`,n.textContent=t.codeBlock,e.appendChild(n)}}else t.rawHtml&&!t.escapeHtml?(e.classList.add(`is-html`),e.innerHTML=t.rawHtml):e.textContent=t.plainText||``}function sg(e,t){if(tm.size===0)return;let n={toastId:e.id,state:t,startTime:new Date(e.timestamp),endTime:t===`hidden`?new Date:void 0,options:e.options||{},map:{type:e.level,title:e.titleText,message:e.rawMessage,optionsOverride:e.options}};for(let e of[...tm])try{e(n)}catch{}}function cg(){if(am){if(Sm()||Ep<=0)am.hidden=!0,am.classList.remove(`is-open`);else{am.hidden=!1;let e=am.querySelector(`.st-nt-ovf-txt`);e&&(e.textContent=`还有 ${Ep} 条通知`),requestAnimationFrame(()=>am?.classList.add(`is-open`))}eg()}}function lg(e,{reason:t=`manual`,markRead:n=!0}={}){if(!e||e.dismissed)return;ng(e),e.dismissed=!0;let r=wp.indexOf(e);r>=0&&wp.splice(r,1);let i=Cp.indexOf(e);i>=0&&Cp.splice(i,1),t===`timeout`||t===`evict`?xh(e):n&&bh(e);let a=e.slotEl;e.slotEl=null,e.toastEl=null,a&&a.isConnected?(a.classList.remove(`is-in`),a.classList.add(`is-out`),window.setTimeout(()=>{a.remove(),Cp.length===0?(Ep=0,cg()):eg()},230)):(Cp.length===0&&(Ep=0),cg());try{e.options?.onHidden?.()}catch{}sg(e,`hidden`)}function ug(e){if(!e.toastEl)return;let t=e.toastEl.querySelector(`.st-nt-dup`);e.count>1&&(t||(t=document.createElement(`span`),t.className=`st-nt-dup`,e.toastEl.querySelector(`.st-nt-head-meta`)?.appendChild(t)),t.textContent=`×${e.count}`,t.classList.remove(`is-pulse`),t.offsetWidth,t.classList.add(`is-pulse`))}function dg(e,t,n){e.addEventListener(`click`,e=>{if(n.suppressNextClick)n.suppressNextClick=!1;else if(!n.dismissed&&!e.target.closest(`.st-nt-acts, .st-nt-more-btn, [data-act="close"]`)&&!lh(t)&&!ph(e.target)){if(n.hasExternalOnClick)bh(n),mh(n,t,e),n.dismissed||lg(n,{reason:`manual`,markRead:!0});else if(n.hasDynamicExternalClick)bh(n),n.options?.tapToDismiss!==!1&&!n.dismissed&&lg(n,{reason:`manual`,markRead:!0});else if(!n.isTimeOutSticky&&!e.target.closest(`a, button, input`)){if(gh()===`open`){let e=n.id;lg(n,{reason:`manual`,markRead:!0}),e_({highlightId:e})}else lg(n,{reason:`manual`,markRead:!0})}}})}function fg(e){if(!e||e.dismissed||e.isActionable)return;ng(e),e.isActionable=!0,e.hasDynamicExternalClick=!0,e.isPersistent=!0,e.isSticky=!0,e.read=!1;let t=e.toastEl;if(!t||!t.isConnected)return;if(t.classList.add(`is-sticky`,`is-actionable`,`is-clickable`),t.classList.remove(`has-fold`),P===e){P=null,wp.includes(e)||wp.push(e),Sg();let n=document.createElement(`div`);n.className=`st-nt-slot is-in`;let r=document.createElement(`div`);r.className=`st-nt-slot-inner`,r.appendChild(t),n.appendChild(r),e.slotEl=n,dg(n,t,e),rm.appendChild(n),t.classList.add(`is-in`),eg({promote:!0});return}let n=Cp.indexOf(e);n>=0&&Cp.splice(n,1),wp.includes(e)||wp.push(e),e.slotEl&&rm&&e.slotEl.parentElement!==rm&&rm.appendChild(e.slotEl),cg(),eg({promote:!0})}function pg(e,t,n){if(!e||n.isActionable)return;let r=e.addEventListener.bind(e);e.addEventListener=function(e,t,i){return e===`click`&&typeof t==`function`&&!n.dismissed&&!n.isActionable&&fg(n),r(e,t,i)},queueMicrotask(()=>{n.dismissed||n.isActionable||!e.isConnected||(typeof e.onclick==`function`||uh(e)||t&&dh(t))&&fg(n)})}function mg(e){let t=gp[e.level]||gp.info,n=document.createElement(`div`);n.className=`st-nt-slot`;let r=document.createElement(`div`);r.className=`st-nt-slot-inner`;let i=e.isTimeOutSticky&&!e.isActionable,a=e.isActionable||!i,o=document.createElement(`div`);o.className=`st-nt-card st-shell-root is-${e.level}${e.isPersistent?` is-sticky`:``}${e.isActionable?` is-actionable`:``}${a?` is-clickable`:``}`,o.setAttribute(`role`,e.level===`error`||e.level===`warning`?`alert`:`status`),o.setAttribute(`aria-live`,e.level===`error`?`assertive`:`polite`);let s=!i,c=e.isActionable||!e.isTimeOutSticky||e.options?.closeButton!==!1;o.innerHTML=`
        <span class="st-nt-bar" aria-hidden="true"></span>
        <span class="st-nt-ico" aria-hidden="true"><i class="${t.icon}"></i></span>
        <div class="st-nt-body">
            <div class="st-nt-head">
                <span class="st-nt-title"></span>
                <span class="st-nt-head-meta"></span>
            </div>
            <div class="st-nt-msg"></div>
            <button type="button" class="st-nt-more-btn" hidden>展开</button>
        </div>
        <div class="st-nt-acts">
            ${s?`<button type="button" class="st-nt-act" data-act="copy" title="复制内容" aria-label="复制内容">
                           <i class="fa-regular fa-copy"></i>
                       </button>`:``}
            ${c?`<button type="button" class="st-nt-act" data-act="close" title="关闭" aria-label="关闭">
                           <i class="fa-solid fa-xmark"></i>
                       </button>`:``}
        </div>`;let l=o.querySelector(`.st-nt-title`),u=o.querySelector(`.st-nt-head`),d=o.querySelector(`.st-nt-msg`),f=o.querySelector(`.st-nt-more-btn`);if(e.titleText?!e.escapeHtml&&e.rawTitle?l.innerHTML=e.rawTitle:l.textContent=e.titleText:u.classList.add(`is-empty-title`),og(d,e,{allowLiveNode:!0}),!e.isActionable&&dh(d)&&(e.hasDynamicExternalClick=!0,e.isActionable=!0,e.isPersistent=!0,e.isSticky=!0,o.classList.add(`is-sticky`,`is-actionable`,`is-clickable`)),e.count>1){let t=document.createElement(`span`);t.className=`st-nt-dup`,t.textContent=`×${e.count}`,o.querySelector(`.st-nt-head-meta`)?.appendChild(t)}let p=o.querySelector(`[data-act="copy"]`);if(p?.addEventListener(`click`,async t=>{t.stopPropagation(),await ih(ah(e))&&hh(p),bh(e)}),o.querySelector(`[data-act="close"]`)?.addEventListener(`click`,t=>{t.stopPropagation();try{e.options?.onCloseClick?.(t)}catch{}lg(e,{reason:`manual`,markRead:!0})}),f?.addEventListener(`click`,t=>{t.stopPropagation(),e.expanded=!e.expanded,d.classList.toggle(`is-expanded`,e.expanded),f.textContent=e.expanded?`收起`:`展开`,e.expanded?ig(e):ag(e,()=>lg(e,{reason:`timeout`,markRead:!1}))}),dg(n,o,e),!i){o.addEventListener(`mouseenter`,()=>ig(e)),o.addEventListener(`mouseleave`,()=>ag(e,()=>lg(e,{reason:`timeout`,markRead:!1})));let t=0,n=0,r=!1,i=0;o.addEventListener(`pointerdown`,a=>{a.pointerType!==`mouse`&&(a.target.closest(`button, a, input, textarea, select`)||(t=a.clientX,n=a.clientY,r=!0,i=0,ig(e)))}),o.addEventListener(`pointermove`,e=>{if(!r)return;let a=e.clientX-t,s=e.clientY-n;Math.abs(a)>10&&Math.abs(a)>Math.abs(s)&&(i=a,o.style.transition=`none`,o.style.transform=`translate3d(${a}px, 0, 0)`,o.style.opacity=String(Math.max(.25,1-Math.abs(a)/220)))});let a=()=>{r&&(r=!1,Math.abs(i)>72?(e.suppressNextClick=!0,lg(e,{reason:`manual`,markRead:!0})):(Math.abs(i)>12&&(e.suppressNextClick=!0),o.style.transition=``,o.style.transform=``,o.style.opacity=``,ag(e,()=>lg(e,{reason:`timeout`,markRead:!1}))))};o.addEventListener(`pointerup`,a),o.addEventListener(`pointercancel`,a)}return r.appendChild(o),n.appendChild(r),e.slotEl=n,e.toastEl=o,em.set(o,e),pg(o,d,e),requestAnimationFrame(()=>{d.isConnected&&!e.isPersistent&&d.scrollHeight>d.clientHeight+4&&(f.hidden=!1)}),n}function hg(e){if(Sg(),Eh(),tg(),e.isPersistent){wp.push(e);let t=mg(e);rm.appendChild(t),eg({promote:!0}),requestAnimationFrame(()=>{requestAnimationFrame(()=>{t.classList.add(`is-in`)})});try{e.options?.onShown?.()}catch{}return sg(e,`visible`),e.toastEl}for(;Cp.length>=up;){let e=Cp[0];Ep+=1,lg(e,{reason:`evict`,markRead:!1})}Cp.push(e);let t=mg(e);F.dataset.vEdge===`bottom`?im.appendChild(t):im.prepend(t),cg(),eg({promote:!0}),requestAnimationFrame(()=>{requestAnimationFrame(()=>{t.classList.add(`is-in`)})}),rg(e,()=>lg(e,{reason:`timeout`,markRead:!1}));try{e.options?.onShown?.()}catch{}return sg(e,`visible`),e.toastEl}function gg({reason:e=`manual`,markRead:t=!0,swipeDir:n=0}={}){let r=P;if(!r)return;ng(r),r.dismissed=!0,P=null,e===`timeout`?xh(r):t&&(bh(r),Tp=0);let i=r.toastEl;r.toastEl=null,i&&i.isConnected?(n===0?(i.classList.remove(`is-in`),i.classList.add(`is-out`)):(i.style.transition=`transform 180ms cubic-bezier(0.22, 1, 0.36, 1), opacity 160ms ease`,i.style.transform=`translate3d(${n>0?`110%`:`-110%`}, 0, 0)`,i.style.opacity=`0`),window.setTimeout(()=>{i.remove(),eg()},200)):eg();try{r.options?.onHidden?.()}catch{}sg(r,`hidden`)}function _g(e,t){if(e&&!e.dismissed){if(e.suppressNextClick)e.suppressNextClick=!1;else if(!t?.target?.closest?.(`[data-act="close"]`)&&!ph(t?.target)){if(e.hasExternalOnClick)bh(e),mh(e,e.toastEl,t),e.dismissed||gg({reason:`manual`,markRead:!0});else if(e.hasDynamicExternalClick)bh(e),e.options?.tapToDismiss!==!1&&!e.dismissed&&gg({reason:`manual`,markRead:!0});else if(!t?.target?.closest?.(`a, button, input`)){if(gh()===`open`){let t=e.id;gg({reason:`manual`,markRead:!0}),e_({highlightId:t})}else gg({reason:`manual`,markRead:!0})}}}}function vg(e){let t=gp[e.level]||gp.info,n=document.createElement(`div`);n.className=`st-nt-mob-card st-shell-root is-${e.level}${Tp>0?` has-fold`:``}`,n.setAttribute(`role`,e.level===`error`||e.level===`warning`?`alert`:`status`),n.setAttribute(`aria-live`,e.level===`error`?`assertive`:`polite`);let r=e.sourceTag||e.origin?.shortLabel||t.label,i=Tp>0?`<span class="st-nt-mob-fold-badge">+${Tp}</span>`:e.count>1?`<span class="st-nt-mob-fold-badge">×${e.count}</span>`:``;n.innerHTML=`
        <div class="st-nt-mob-top">
            <span class="st-nt-mob-ico" aria-hidden="true"><i class="${t.icon}"></i></span>
            <span class="st-nt-mob-meta">${c(r)} · 刚刚</span>
            <span class="st-nt-mob-right">
                ${i}
                <button type="button" class="st-nt-mob-close" data-act="close" aria-label="清除通知">
                    <i class="fa-solid fa-xmark"></i>
                </button>
            </span>
        </div>
        <div class="st-nt-mob-content">
            <div class="st-nt-mob-title"></div>
            <div class="st-nt-mob-msg"></div>
        </div>
        <div class="st-nt-mob-handle" aria-hidden="true"><span></span></div>`;let a=n.querySelector(`.st-nt-mob-title`),o=n.querySelector(`.st-nt-mob-msg`);e.titleText?!e.escapeHtml&&e.rawTitle?a.innerHTML=e.rawTitle:a.textContent=e.titleText:a.hidden=!0,og(o,e,{allowLiveNode:!0}),n.querySelector(`[data-act="close"]`)?.addEventListener(`click`,t=>{t.stopPropagation();try{e.options?.onCloseClick?.(t)}catch{}P===e?gg({reason:`manual`,markRead:!0}):lg(e,{reason:`manual`,markRead:!0})});let s=0,l=0,u=!1,d=``,f=0,p=0,m=!1,h=(t,n,r)=>{r?.closest(`[data-act="close"]`)||(s=t,l=n,f=0,p=0,d=``,m=!1,e.suppressNextClick=!1,u=!0,ig(e))},g=(e,t,r)=>{if(!u)return;let i=e-s,a=t-l;if(!d&&(Math.abs(i)>8||Math.abs(a)>8)&&(d=Math.abs(i)>=Math.abs(a)?`x`:`y`,m=!0),d===`x`)r.cancelable&&r.preventDefault(),f=i,n.style.transition=`none`,n.style.transform=`translate3d(${i}px, 0, 0)`,n.style.opacity=String(Math.max(.22,1-Math.abs(i)/220));else if(d===`y`){r.cancelable&&r.preventDefault(),p=a;let e=a<0?Math.max(-36,a*.45):Math.min(36,a*.45);n.style.transition=`none`,n.style.transform=`translate3d(0, ${e}px, 0)`}};return n.addEventListener(`touchstart`,e=>{let t=e.touches?.[0];t&&h(t.clientX,t.clientY,e.target)},{passive:!0}),n.addEventListener(`touchmove`,e=>{let t=e.touches?.[0];t&&g(t.clientX,t.clientY,e)},{passive:!1}),n.addEventListener(`touchend`,()=>{if(u){if(u=!1,d===`x`){if(e.suppressNextClick=!0,Math.abs(f)>=56){P===e?gg({reason:`manual`,markRead:!0,swipeDir:f>0?1:-1}):lg(e,{reason:`manual`,markRead:!0});return}n.style.transition=``,n.style.transform=``,n.style.opacity=``,ag(e,()=>gg({reason:`timeout`,markRead:!1}))}else if(d===`y`){if(e.suppressNextClick=!0,n.style.transition=``,n.style.transform=``,p<=-28||p>=32){let t=e.id;P===e?gg({reason:`manual`,markRead:!0}):lg(e,{reason:`manual`,markRead:!0}),e_({highlightId:t});return}ag(e,()=>gg({reason:`timeout`,markRead:!1}))}else m&&(e.suppressNextClick=!0)}},{passive:!0}),n.addEventListener(`touchcancel`,()=>{u=!1,n.style.transition=``,n.style.transform=``,n.style.opacity=``,ag(e,()=>gg({reason:`timeout`,markRead:!1}))}),e.toastEl=n,em.set(n,e),pg(n,o,e),n}function yg(e){if(Sg(),Eh(),tg(),e.isPersistent){wp.push(e);let t=mg(e);rm.appendChild(t),eg({promote:!0}),requestAnimationFrame(()=>{requestAnimationFrame(()=>{t.classList.add(`is-in`)})});try{e.options?.onShown?.()}catch{}return sg(e,`visible`),e.toastEl}if(P&&P!==e){let e=P;ng(e),e.dismissed=!0,xh(e),Tp+=1,e.toastEl?.remove(),e.toastEl=null,P=null}P=e,om.textContent=``;let t=vg(e);om.appendChild(t),eg({promote:!0}),requestAnimationFrame(()=>{requestAnimationFrame(()=>{t.classList.add(`is-in`)})}),rg(e,()=>gg({reason:`timeout`,markRead:!1}));try{e.options?.onShown?.()}catch{}return sg(e,`visible`),t}function bg(e,t,n,r){var i;let a=n,o=r;a&&typeof a==`object`&&!o&&!d(a)&&!a.jquery&&(o=a,a=``);let s={...globalThis.toastr&&globalThis.toastr.options||xp||{},...o||{}},c=gp[e]||gp.info,l=s.escapeHtml===void 0||!!s.escapeHtml,u=!!(d(t)||t&&typeof t==`object`&&t.jquery&&t[0]),f=u?ch(t):null,p=th(a,!l),m=typeof a==`string`?a:``,h=_p.has(p),g=!u&&typeof t==`string`?t:``;h&&g&&(g=!(i=g)||typeof i!=`string`?``:i.replace(/<p>\s*(?:Click to see details|点击查看详情|单击查看详情)\s*<\/p>/gi,``).trim());let _=eh(u?f:g,{isHtml:!l||u}),v=_.plainText,y=o&&o.timeOut!==void 0?o.timeOut:s.timeOut,b=y===!1||y===null||y!==void 0&&Number.isFinite(Number(y))&&Number(y)<=0,x=typeof s.onclick==`function`&&!h,S=!h&&(u?dh(f):fh(g,l)),C=x||S,w=b||C,T=c.defaultTimeout;!w&&o&&Number.isFinite(Number(o.timeOut))&&Number(o.timeOut)>0&&(T=Math.max(Number(o.timeOut),e===`error`?7e3:2e3));let E=Number.isFinite(Number(s.extendedTimeOut))&&Number(s.extendedTimeOut)>0?Math.min(Number(s.extendedTimeOut),4e3):1800,D=Em(),ee=function(e,t){let n=(e||t||``).match(/^\s*(?:\[([^\]]{1,24})\]|【([^】]{1,24})】)/);return n?(n[1]||n[2]||``).trim():``}(p,v);if(s.positionClass&&hp.has(s.positionClass)&&(xm=s.positionClass),C&&x&&!u&&(p||v)){Eh();let t=Th(e,p,v);if(t){t.options=s,t.hasExternalOnClick=x,t.count+=1,t.timestamp=Date.now(),t.origin=D,ug(t);let e=N.indexOf(t);return e>0&&(N.splice(e,1),N.unshift(t)),eg({promote:!0}),sm&&Eg(),sh(t.toastEl)}}if(!w&&!C&&(p||v)){let t=wh(e,p,v);if(t){let e=t.record;e.count+=1,e.timestamp=Date.now(),e.origin=D;let n=N.indexOf(e);if(n>0&&(N.splice(n,1),N.unshift(e)),t.isVisible&&e.toastEl){if(Sm()){let t=e.toastEl.querySelector(`.st-nt-mob-fold-badge`);if(t&&Tp===0)t.textContent=`×${e.count}`;else if(!t){let t=document.createElement(`span`);t.className=`st-nt-mob-fold-badge`,t.textContent=`×${e.count}`,e.toastEl.querySelector(`.st-nt-mob-right`)?.prepend(t)}rg(e,()=>gg({reason:`timeout`,markRead:!1}),T)}else ug(e),rg(e,()=>lg(e,{reason:`timeout`,markRead:!1}),T);return sm&&Eg(),sh(e.toastEl)}}}Sp+=1;let O={id:Sp,level:e,titleText:p,rawTitle:m,plainText:v,hasPre:_.hasPre,codeBlock:_.codeBlock,summaryLines:_.summaryLines,rawHtml:g,rawMessage:t,domMessageNode:f,escapeHtml:l,isTimeOutSticky:b,isActionable:C,isPersistent:w,isSticky:w,hasExternalOnClick:x,hasDynamicExternalClick:S,options:s,durationMs:T,remainingMs:T,extendedMs:E,timestamp:Date.now(),origin:D,sourceTag:ee,count:1,read:b&&!C,missed:!1,dismissed:!1,expanded:!1,suppressNextClick:!1,timerId:0,timerStartedAt:0,slotEl:null,toastEl:null};if((!b||C)&&Ch(O),j().notifDnd&&!w&&e!==`error`){xh(O);let e=document.createElement(`div`);return em.set(e,O),sh(e)}return sh(Sm()?yg(O):hg(O))}function xg(e){if(e){let t=ch(e),n=t?em.get(t):null;if(n){P===n?gg({reason:`api`,markRead:!0}):lg(n,{reason:`api`,markRead:!0});return}}for(let e of[...Cp])lg(e,{reason:`api`,markRead:!0});for(let e of[...wp])lg(e,{reason:`api`,markRead:!0});P&&gg({reason:`api`,markRead:!0}),Tp=Ep=0,cg()}function Sg(){F&&F.isConnected||(F=document.createElement(`div`),F.id=`st-notif-stack`,F.className=`is-empty`,typeof F.showPopover==`function`&&F.setAttribute(`popover`,`manual`),F.innerHTML=`
            <div class="st-nt-sticky-list"></div>
            <div class="st-nt-normal-list"></div>
            <button type="button" class="st-nt-overflow-pill st-shell-root" hidden>
                <i class="fa-regular fa-bell" aria-hidden="true"></i>
                <span class="st-nt-ovf-txt"></span>
            </button>
            <div class="st-nt-mob-host"></div>`,document.body.appendChild(F),rm=F.querySelector(`.st-nt-sticky-list`),im=F.querySelector(`.st-nt-normal-list`),am=F.querySelector(`.st-nt-overflow-pill`),om=F.querySelector(`.st-nt-mob-host`),am.addEventListener(`click`,()=>{e_()}),om.addEventListener(`click`,e=>{P&&!P.dismissed&&_g(P,e)}),tg()),I&&I.isConnected||(I=document.createElement(`div`),I.id=`st-notif-center`,I.className=`st-shell-root`,I.setAttribute(`role`,`dialog`),I.setAttribute(`aria-modal`,`true`),I.setAttribute(`aria-label`,`通知中心`),I.setAttribute(`aria-hidden`,`true`),I.innerHTML=`
            <div class="st-nc-veil" data-act="close"></div>
            <aside class="st-nc-panel">
                <div class="st-nc-grab" aria-hidden="true"><span></span></div>
                <header class="st-nc-head">
                    <div class="st-nc-head-left">
                        <h2 class="st-nc-title">通知</h2>
                        <span class="st-nc-total" hidden>0</span>
                    </div>
                    <div class="st-nc-head-acts">
                        <button type="button" class="st-nc-ico-btn" data-act="toggle-search" title="搜索通知" aria-label="搜索通知">
                            <i class="fa-solid fa-magnifying-glass"></i>
                        </button>
                        <button type="button" class="st-nc-ico-btn" data-act="toggle-badge" title="未读红点提示" aria-label="未读红点提示">
                            <i class="fa-solid fa-bell"></i>
                        </button>
                        <button type="button" class="st-nc-ico-btn" data-act="clear-all" title="清空全部" aria-label="清空全部">
                            <i class="fa-regular fa-trash-can"></i>
                        </button>
                        <button type="button" class="st-nc-ico-btn" data-act="close" title="关闭" aria-label="关闭">
                            <i class="fa-solid fa-xmark"></i>
                        </button>
                    </div>
                </header>

                <div class="st-nc-bar">
                    <div class="st-nc-tabs" role="tablist" aria-label="按类型筛选">
                        <button type="button" class="st-nc-tab is-active" data-level="all">全部</button>
                        <button type="button" class="st-nc-tab is-err" data-level="error">错误<em hidden>0</em></button>
                        <button type="button" class="st-nc-tab is-warn" data-level="warning">警告<em hidden>0</em></button>
                        <button type="button" class="st-nc-tab" data-level="info">提示<em hidden>0</em></button>
                        <button type="button" class="st-nc-tab" data-level="success">成功<em hidden>0</em></button>
                    </div>
                    <div class="st-nc-bar-right">
                        <button type="button" class="st-nc-err-copy" data-act="copy-errors" title="复制全部报错" hidden>
                            <i class="fa-regular fa-copy" aria-hidden="true"></i>
                            <span>复制报错</span>
                        </button>
                        <select class="st-nc-origin-select" aria-label="按来源筛选" hidden></select>
                    </div>
                </div>

                <div class="st-nc-search-row" hidden>
                    <label class="st-nc-search">
                        <i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
                        <input type="search" class="st-nc-search-input" placeholder="搜索通知…" autocomplete="off" spellcheck="false">
                        <button type="button" class="st-nc-search-clear" hidden aria-label="清空搜索"><i class="fa-solid fa-xmark"></i></button>
                    </label>
                </div>

                <div class="st-nc-list" role="log" aria-live="polite"></div>
            </aside>`,document.body.appendChild(I),wg())}function Cg(){if(!I)return;let e=j(),t=I.querySelector(`[data-act="toggle-search"]`),n=I.querySelector(`.st-nc-search-row`),r=I.querySelector(`[data-act="toggle-badge"]`);if(t&&t.classList.toggle(`is-active`,cm),n&&(n.hidden=!cm),r){let t=e.notifShowBadge!==!1;r.classList.toggle(`is-active`,t),r.title=t?`未读红点已开启`:`未读红点已关闭`,r.setAttribute(`aria-pressed`,String(t));let n=r.querySelector(`i`);n&&(n.className=t?`fa-solid fa-bell`:`fa-regular fa-bell-slash`)}}function wg(){if(!I)return;I.addEventListener(`click`,async e=>{let t=e.target.closest(`[data-act]`);if(t){let n=t.dataset.act;if(n===`close`){t_();return}if(n===`toggle-search`){cm=!cm,Cg();let e=I.querySelector(`.st-nc-search-input`);if(cm)requestAnimationFrame(()=>e?.focus());else if(dm){dm=``,e&&(e.value=``);let t=I.querySelector(`.st-nc-search-clear`);t&&(t.hidden=!0),Eg()}return}if(n===`toggle-badge`){ir(`notifShowBadge`,j().notifShowBadge===!1),Cg(),yh();return}if(n===`clear-all`){N.length=0,Tp=Ep=0,pm.clear(),fm=0,cg(),yh(),Eg();return}if(n===`copy-errors`){let e=N.filter(e=>e.level===`error`);if(e.length===0)return;await ih(e.map(oh).join(`

`))&&hh(t);return}if(n===`run-item`){let n=Number(t.dataset.id),r=N.find(e=>e.id===n);if(!r||!r.hasExternalOnClick)return;bh(r),mh(r,r.toastEl,e),!r.dismissed&&r.toastEl&&(P===r?gg({reason:`manual`,markRead:!0}):lg(r,{reason:`manual`,markRead:!0})),t_();return}if(n===`copy-item`){let e=Number(t.dataset.id),n=N.find(t=>t.id===e);if(!n)return;await ih(ah(n))&&hh(t);return}if(n===`del-item`){let e=Number(t.dataset.id),n=N.findIndex(t=>t.id===e);n>=0&&(N.splice(n,1),fm===e&&(fm=0),yh(),Eg());return}if(n===`toggle-expand`){let e=t.closest(`.st-nc-item`)?.querySelector(`.st-nc-item-msg`);if(!e)return;let n=!e.classList.contains(`is-expanded`);e.classList.toggle(`is-expanded`,n),t.textContent=n?`收起`:`展开`;return}}let n=e.target.closest(`.st-nc-tab[data-level]`);n&&(lm=n.dataset.level||`all`,Eg())});let e=I.querySelector(`.st-nc-search-input`),t=I.querySelector(`.st-nc-search-clear`);e?.addEventListener(`input`,()=>{dm=e.value.trim(),t&&(t.hidden=!dm),Eg()}),t?.addEventListener(`click`,()=>{dm=``,e&&(e.value=``),t.hidden=!0,Eg(),e?.focus()});let n=I.querySelector(`.st-nc-origin-select`);n?.addEventListener(`change`,()=>{um=n.value||`all`,Eg()});let r=I.querySelector(`.st-nc-grab`),i=I.querySelector(`.st-nc-panel`);if(r&&i){let e=0,t=0,n=!1;r.addEventListener(`touchstart`,r=>{let a=r.touches?.[0];a&&Sm()&&(e=a.clientY,t=0,n=!0,i.style.transition=`none`)},{passive:!0}),r.addEventListener(`touchmove`,r=>{if(!n)return;let a=r.touches?.[0];a&&((t=Math.max(0,a.clientY-e))>0&&r.cancelable&&r.preventDefault(),i.style.transform=`translate3d(0, ${t}px, 0)`)},{passive:!1});let a=()=>{n&&(n=!1,i.style.transition=``,i.style.transform=``,t>=72&&t_())};r.addEventListener(`touchend`,a,{passive:!0}),r.addEventListener(`touchcancel`,a,{passive:!0})}}function Tg(){let e=I?.querySelector(`.st-nc-origin-select`);if(!e)return;let t=new Map;for(let e of N){let n=e.origin?.key||`shelf`;t.has(n)||t.set(n,e.origin?.shortLabel||e.origin?.label||`首页`)}if(t.size<2){um=`all`,e.hidden=!0;return}let n=[{value:`all`,label:`全部来源`}];for(let[e,r]of t.entries())n.push({value:e,label:r});um!==`all`&&!t.has(um)&&(um=`all`),e.innerHTML=n.map(e=>`<option value="${c(e.value)}">${c(e.label)}</option>`).join(``),e.value=um,e.hidden=!1}function Eg(){if(!I)return;let e=I.querySelector(`.st-nc-total`);e&&(e.hidden=N.length===0,e.textContent=String(N.length));let t={all:N.length,error:0,warning:0,info:0,success:0};for(let e of N)Object.hasOwn(t,e.level)&&(t[e.level]+=1);for(let e of I.querySelectorAll(`.st-nc-tab[data-level]`)){let n=e.dataset.level;e.classList.toggle(`is-active`,n===lm);let r=e.querySelector(`em`);if(r){let e=t[n]||0;r.hidden=e===0,r.textContent=String(e)}}let n=I.querySelector(`[data-act="copy-errors"]`);n&&(n.hidden=t.error===0),Tg();let r=dm.toLowerCase(),i=N.filter(e=>!(lm!==`all`&&e.level!==lm||um!==`all`&&e.origin?.key!==um||r&&!`${e.titleText}
${e.plainText}
${e.origin?.label||``}
${e.sourceTag||``}`.toLowerCase().includes(r))),a=I.querySelector(`.st-nc-list`);if(!a)return;if(i.length===0){a.innerHTML=`
            <div class="st-nc-empty">
                <i class="fa-regular fa-bell-slash" aria-hidden="true"></i>
                <p>${N.length===0?`暂无通知`:`无匹配通知`}</p>
            </div>`;return}let o=document.createDocumentFragment();for(let e of i){let t=gp[e.level]||gp.info,n=document.createElement(`article`),r=pm.has(e.id),i=fm===e.id;n.className=`st-nc-item is-${e.level}${r?` is-fresh`:``}${i?` is-highlight`:``}`,n.dataset.id=String(e.id);let a=e.titleText||t.label,s=e.count>1?`<span class="st-nc-dup">×${e.count}</span>`:``,l=e.origin?.shortLabel||e.origin?.label||`首页`;n.innerHTML=`
            <span class="st-nc-item-bar" aria-hidden="true"></span>
            <div class="st-nc-item-main">
                <div class="st-nc-item-head">
                    <span class="st-nc-item-ico" aria-hidden="true"><i class="${t.icon}"></i></span>
                    <span class="st-nc-item-title">${c(a)}</span>
                    ${s}
                    <span class="st-nc-item-meta">${c(l)} · <time title="${c(rh(e.timestamp))}">${c(nh(e.timestamp))}</time></span>
                    <div class="st-nc-item-acts">
                        ${e.hasExternalOnClick?`<button type="button" class="st-nc-act is-run" data-act="run-item" data-id="${e.id}" title="执行操作" aria-label="执行操作">
                                       <i class="fa-solid fa-play"></i>
                                   </button>`:``}
                        <button type="button" class="st-nc-act" data-act="copy-item" data-id="${e.id}" title="复制" aria-label="复制">
                            <i class="fa-regular fa-copy"></i>
                        </button>
                        <button type="button" class="st-nc-act" data-act="del-item" data-id="${e.id}" title="删除" aria-label="删除">
                            <i class="fa-solid fa-xmark"></i>
                        </button>
                    </div>
                </div>
                <div class="st-nc-item-msg${i?` is-expanded`:``}"></div>
                <button type="button" class="st-nc-expand-btn" data-act="toggle-expand" hidden>${i?`收起`:`展开`}</button>
            </div>`;let u=n.querySelector(`.st-nc-item-msg`);if(e.hasPre){if(u.classList.add(`is-rich`),e.summaryLines?.length){let t=document.createElement(`div`);t.className=`st-nc-summary`,t.textContent=e.summaryLines.join(`
`),u.appendChild(t)}if(e.codeBlock){let t=document.createElement(`pre`);t.className=`st-nc-pre`,t.textContent=e.codeBlock,u.appendChild(t)}}else{let t=e.domMessageNode?th(e.domMessageNode,!0):e.plainText;t?u.textContent=t:u.hidden=!0}o.appendChild(n)}a.textContent=``,a.appendChild(o),requestAnimationFrame(()=>{if(a.isConnected){for(let e of a.querySelectorAll(`.st-nc-item`)){let t=e.querySelector(`.st-nc-item-msg`),n=e.querySelector(`.st-nc-expand-btn`);t&&n&&!t.hidden&&!t.classList.contains(`is-expanded`)&&t.scrollHeight>t.clientHeight+4&&(n.hidden=!1)}fm&&a.querySelector(`.st-nc-item[data-id="${fm}"]`)?.scrollIntoView({block:`nearest`,behavior:`smooth`})}})}function e_({highlightId:e=0}={}){if(vp&&j().modernNotifications!==!1){if(Sg(),pm=new Set(N.filter(e=>e.missed&&!e.read).map(e=>e.id)),fm=e||0,e){um=lm=`all`,dm=``,cm=!1;let e=I.querySelector(`.st-nc-search-input`),t=I.querySelector(`.st-nc-search-clear`);e&&(e.value=``),t&&(t.hidden=!0)}Sh(),Cg(),Eg(),sm=!0,I.classList.add(`is-open`),I.setAttribute(`aria-hidden`,`false`),Er(),clearInterval(mm),mm=window.setInterval(()=>{if(sm&&I)for(let e of I.querySelectorAll(`.st-nc-item[data-id]`)){let t=Number(e.dataset.id),n=N.find(e=>e.id===t),r=e.querySelector(`.st-nc-item-meta time`);n&&r&&(r.textContent=nh(n.timestamp))}},3e4)}}function t_(){sm&&(sm=!1,fm=0,pm.clear(),clearInterval(mm),mm=0,I?.classList.remove(`is-open`),I?.setAttribute(`aria-hidden`,`true`),Er())}function n_(){return sm?(t_(),!0):!1}function r_(){if(yp)return;let e=globalThis.toastr;e&&typeof e==`object`&&(bp={info:e.info,success:e.success,warning:e.warning,error:e.error,clear:e.clear,remove:e.remove,subscribe:e.subscribe,getContainer:e.getContainer},xp=e.options||{},xm=wm(),e.info=(e,t,n)=>bg(`info`,e,t,n),e.success=(e,t,n)=>bg(`success`,e,t,n),e.warning=(e,t,n)=>bg(`warning`,e,t,n),e.error=(e,t,n)=>bg(`error`,e,t,n),e.clear=(e,t)=>xg(e,t),e.remove=e=>xg(e),e.subscribe=e=>{typeof e==`function`&&tm.add(e)},e.getContainer=(t,n)=>F&&F.isConnected?sh(F):typeof bp?.getContainer==`function`?bp.getContainer.call(e,t,n):sh(document.body),yp=!0)}function i_(){if(!yp||!bp)return;let e=globalThis.toastr;e&&typeof e==`object`&&(e.info=bp.info,e.success=bp.success,e.warning=bp.warning,e.error=bp.error,e.clear=bp.clear,e.remove=bp.remove,e.subscribe=bp.subscribe,e.getContainer=bp.getContainer),xp=bp=null,yp=!1}function a_(){o_();let e=document.getElementById(`toastr_position`);e&&(gm=e,_m=()=>{xm=Cm(e.value),tg()},e.addEventListener(`change`,_m))}function o_(){gm&&_m&&gm.removeEventListener(`change`,_m),_m=gm=null}function s_(){document.body?.classList.add(`st-notif-on`),Sg(),r_(),a_(),xm=wm(),tg(),yh()}function c_(){if(t_(),xg(),i_(),o_(),document.body?.classList.remove(`st-notif-on`),F){try{typeof F.hidePopover==`function`&&F.matches(`:popover-open`)&&F.hidePopover()}catch{}F.remove(),om=am=im=rm=F=null}I&&(I.remove(),I=null),yh()}function l_(){vp||(vp=!0,bm=Sm(),j().modernNotifications===!1?(document.body?.classList.remove(`st-notif-on`),yh()):s_(),hm?.(),hm=lr(e=>{if(!vp)return;let t=e?.modernNotifications!==!1;t&&!yp?s_():!t&&yp?c_():(Cg(),yh())}),vm=()=>{let e=Sm();if(tg(),e!==bm){bm=e;for(let e of[...Cp])lg(e,{reason:`api`,markRead:!1});P&&gg({reason:`api`,markRead:!1})}},window.addEventListener(`resize`,vm,{passive:!0}),ym=e=>{e.key===`Escape`&&sm&&(e.preventDefault(),e.stopPropagation(),t_())},document.addEventListener(`keydown`,ym,!0))}function u_(){vp&&(vp=!1,hm?.(),hm=null,vm&&(window.removeEventListener(`resize`,vm),vm=null),ym&&(document.removeEventListener(`keydown`,ym,!0),ym=null),c_(),N.length=0,Cp.length=0,wp.length=0,P=null,Tp=Ep=0,tm.clear())}var d_=new Set(`st-rail.st-rail-menu.st-shelf.st-workspace.st-detail.st-timeline-modal.st-read-left.st-read-right.st-read-jumps.st-read-more.st-read-hint.st-read-sel-bar.st-read-note-pop.st-read-drawer.st-import-modal.st-ext-manager.st-notif-stack.st-notif-center.st-drop-veil.st-update-modal.st-tag-manager.st-batch-tag-modal.st-batch-del-modal.st-batch-lore-modal.st-wi-group-modal.st-wi-transfer-modal.st-wi-apply-order-modal.st-wi-del-modal.st-settings-confirm-modal.st-settings-sheet-modal.st-settings-pop.st-fast-blur-layer.st-glass-bg.st-glass-rain-top.st-paper-fx`.split(`.`)),f_=new Set(`bg1.bg2.bg_custom.top-bar.top-settings-holder.sheld.chat.form_sheld.movingDivs.expression-wrapper.visual-novel-wrapper.toast-container.shadow_popup.dialogue_popup.shadow_select_chat_popup.select_chat_popup.character_popup.world_popup.options.extensionsMenu.character_context_menu.export_format_popup.completion_prompt_manager_popup.logprobsViewer.preloader.curtain.loading_overlay.drag_drop_overlay`.split(`.`)),p_=new Set([`SCRIPT`,`STYLE`,`LINK`,`META`,`TEMPLATE`,`DIALOG`,`AUDIO`,`VIDEO`,`CANVAS`,`SVG`,`IFRAME`]),m_=[`popup`,`select2-container`,`select2-dropdown`,`toast`,`tooltip`,`tippy-box`,`ui-tooltip`,`modal`,`backdrop`,`overlay`,`drawer-content`,`actionButtonsModal`,`list-group`,`context-menu`,`st-chatu8-modal-backdrop`],h_=/(^|[-_])(fab|float|floating|ball|orb|bubble|dock|quick[-_]?btn|widget[-_]?btn|toggle[-_]?btn)([-_]|$)|ui-draggable/i,g_=new Set,__=!1,v_=!0,y_=null,b_=null,x_=0,S_=[],C_=()=>document.getElementById(`st-read-left`),w_=()=>document.getElementById(`st-read-right`),T_=()=>document.body.classList.contains(`st-read-edge-mode`);function E_(e){if(!d(e)||p_.has(e.tagName.toUpperCase()))return!0;let t=e.id||``;if(d_.has(t)||f_.has(t))return!0;let n=(e.getAttribute(`role`)||``).toLowerCase();if(n===`dialog`||n===`alertdialog`||e.getAttribute(`aria-modal`)===`true`)return!0;for(let t of m_)if(e.classList.contains(t))return!0;return!1}function e1(e){return{w:e.offsetWidth||Math.round(e.getBoundingClientRect().width)||0,h:e.offsetHeight||Math.round(e.getBoundingClientRect().height)||0}}function t1(e,t){return e>=20&&e<=150&&t>=20&&t<=110&&e*t<=11e3}function n1(e){if(E_(e))return!1;let t=g_.has(e);if(e.hidden)return!1;let n=getComputedStyle(e);if(n.display===`none`)return!1;let r=Number.parseInt(n.zIndex,10),i=Number.isFinite(r)?r:0;if(!t&&n.position!==`fixed`&&!(n.position===`absolute`&&i>=50))return!1;let{w:a,h:o}=e1(e);if(!t1(a,o))return!1;if(t)return!0;let s=`${e.id||``} ${typeof e.className==`string`?e.className:``}`;if(h_.test(s))return!0;let c=e.tagName.toUpperCase(),l=(e.getAttribute(`role`)||``).toLowerCase();return!(n.cursor!==`pointer`&&n.cursor!==`grab`&&n.cursor!==`move`&&c!==`BUTTON`&&l!==`button`||i<10||(e.textContent||``).trim().length>10)}function r1(e){g_.has(e)||(g_.add(e),e.dataset.btuFloatManaged=`1`,b_?.observe(e))}function i1(e){g_.has(e)&&(g_.delete(e),b_?.unobserve(e),delete e.dataset.btuFloatManaged,e.style.removeProperty(`--btu-float-x`),e.style.removeProperty(`--btu-float-y`))}function a1(){for(let e of[...g_])i1(e)}function o1(){let e=[];for(let t of[C_?.(),w_?.()]){if(!t)continue;let n=t.querySelector(`.st-rl-panel, .st-rr-panel`);if(!d(n))continue;let r=getComputedStyle(n);if(r.display===`none`||r.visibility===`hidden`)continue;let i=n.getBoundingClientRect();i.width>0&&i.height>0&&e.push({x:i.left,y:i.top,w:i.width,h:i.height})}return e}function s1(){let e=T_(),t=C_?.(),n=t?.querySelector(`.st-rl-panel`),r=window.innerWidth||390,i=document.getElementById(`form_sheld`)?.getBoundingClientRect(),a=i&&i.height>0&&i.top>120?i.top:window.innerHeight,o=8,s=46,c=e?256:214,l=14,u=o1();if(e){let e=t&&Number.parseFloat(getComputedStyle(t).scrollMarginTop)||0;l=Math.max(14,e+10);for(let e of u)e.y<=l+24&&e.w>100&&(l=Math.max(l,Math.round(e.y+e.h+10)));if(n&&t?.dataset.dir!==`horizontal`){let e=n.getBoundingClientRect();e.height>40&&e.left<r*.4&&e.bottom+64<a?(o=Math.round(e.left),s=Math.max(36,Math.round(e.width)),c=Math.round(e.bottom+10)):c=l}else c=l}else{let e=document.getElementById(`sheld`)?.getBoundingClientRect(),i=e&&e.width>=120?Math.max(8,Math.round(e.left-s-12)):12;if(n&&t?.dataset.dir!==`horizontal`){let e=n.getBoundingClientRect();e.height>40&&e.left<r*.45&&e.bottom+64<a?(o=Math.round(e.left),s=Math.max(36,Math.round(e.width)),c=Math.round(e.bottom+12)):(o=i,c=l)}else o=i,c=l;for(let e of u)e.y<=l+24&&e.w>100&&o<e.x+e.w+8&&o+s>e.x-8&&(l=Math.max(l,Math.round(e.y+e.h+10)),c=Math.max(c,l))}let d=Math.max(c+60,Math.round(a-14));return{colLeft:o,colWidth:s,startY:c,minSafeY:l,maxBottom:d,obstacles:u}}function c1(){if(!v_||g_.size===0)return;let{colLeft:e,colWidth:t,startY:n,minSafeY:r,maxBottom:i,obstacles:a}=s1(),o=window.innerWidth,s=[],c=[];for(let e of[...g_]){if(!e.isConnected||e.parentElement!==document.body){s.push(e);continue}if(e.hidden||e.style.display===`none`)continue;let{w:t,h:n}=e1(e);t1(t,n)?c.push({el:e,w:t,h:n}):s.push(e)}let l=e,u=n,d=t,f=[];for(let{el:e,w:s,h:p}of c){u>n&&u+p>i?(l+=Math.max(t,d)+10,u=r,d=s):d=Math.max(d,s);let c=Math.max(6,Math.round(l+Math.max(0,(t-s)/2))),m=Math.max(6,o-s-8);if(c=Math.min(c,m),a.length>0)for(let e=0;e<6;e++){let e=a.find(e=>tn({x:c,y:u,w:s,h:p},e,8));if(!e)break;let t=Math.round(e.y+e.h+8);t+p<=i?u=t:((l=Math.round(e.x+e.w+10))+s>o-8&&(l=Math.max(6,Math.round(e.x-s-10))),c=Math.max(6,Math.min(m,l)),u=r,d=s)}f.push({el:e,x:c,y:Math.round(u)}),u+=p+10}for(let e of s)i1(e);for(let{el:e,x:t,y:n}of f)e.style.setProperty(`--btu-float-x`,`${t}px`),e.style.setProperty(`--btu-float-y`,`${n}px`)}function l1(){if(!__)return;if(!v_){a1();return}let e=[];for(let t of[...g_]){if(!t.isConnected||t.parentElement!==document.body){e.push(t);continue}if(t.hidden||t.style.display===`none`)continue;let{w:n,h:r}=e1(t);t1(n,r)||e.push(t)}let t=[];for(let e of document.body.children)d(e)&&(g_.has(e)||n1(e)&&t.push(e));for(let t of e)i1(t);for(let e of t)r1(e);(function(){let e=document.body.classList;return!!(e.contains(`st-shelf-open`)||e.contains(`st-ws-open`)||e.contains(`st-read-edge-mode`)&&e.contains(`st-read-edge-collapsed`))})()||c1()}function u1(){__&&(x_&&cancelAnimationFrame(x_),x_=requestAnimationFrame(()=>{x_=0,l1()}))}function d1({enabled:e=!1,getReadLeft:t,getReadRight:n,isEdgeMode:r}={}){__||(__=!0,typeof t==`function`&&(C_=t),typeof n==`function`&&(w_=n),typeof r==`function`&&(T_=r),v_=!!e,document.body.classList.toggle(`st-manage-floats`,v_),typeof ResizeObserver==`function`&&(b_=new ResizeObserver(()=>{v_&&u1()})),typeof MutationObserver==`function`&&(y_=new MutationObserver(()=>{v_&&u1()})).observe(document.body,{childList:!0}),v_&&(u1(),S_=[window.setTimeout(()=>u1(),800),window.setTimeout(()=>u1(),2400)]))}function f1(){__=!1,x_&&(cancelAnimationFrame(x_),x_=0);for(let e of S_)clearTimeout(e);S_=[],y_?.disconnect(),y_=null,b_?.disconnect(),b_=null,a1(),document.body.classList.remove(`st-manage-floats`)}var p1=`better-tavern-ui:mob-read-hint:v2`,m1=`st-modern-ui:mob-read-hint:v2`,h1=`better-tavern-ui:pc-read-hint:v1`,g1=`st-rail-menu`,_1={"ai-config-button":`预设`,"sys-settings-button":`API`,"advanced-formatting-button":`格式化`,"WI-SP-button":`世界书`,"user-settings-button":`用户设置`,"backgrounds-button":`背景`,"extensions-settings-button":`扩展`,"persona-management-button":`人设`,rightNavHolder:`角色管理`},v1={"ai-config-button":`AI 响应配置`,"sys-settings-button":`API 连接`,"advanced-formatting-button":`AI 回复格式化`,"WI-SP-button":`世界书`,"user-settings-button":`用户设置`,"backgrounds-button":`背景图片`,"extensions-settings-button":`扩展程序`,"persona-management-button":`用户设定`,rightNavHolder:`角色管理`},y1=new Set(`st-rail.st-rail-menu.st-shelf.st-workspace.st-detail.st-timeline-modal.st-read-left.st-read-right.st-read-jumps.st-read-more.st-read-hint.st-read-sel-bar.st-read-note-pop.st-read-drawer.st-import-modal.st-ext-manager.st-notif-stack.st-notif-center.st-drop-veil.st-update-modal.st-tag-manager.st-batch-tag-modal.st-batch-del-modal.st-batch-lore-modal.st-wi-group-modal.st-wi-transfer-modal.st-wi-apply-order-modal.st-wi-del-modal.st-settings-confirm-modal.st-settings-sheet-modal.st-settings-pop.st-fast-blur-layer.st-glass-bg.st-glass-rain-top.st-paper-fx`.split(`.`)),b1=new Set(`bg1.bg2.bg_custom.bgtest.top-bar.top-settings-holder.sheld.chat.form_sheld.send_form.leftSendForm.rightSendForm.movingDivs.expression-wrapper.visual-novel-wrapper.toast-container.preloader.curtain.loading_overlay.drag_drop_overlay.options.extensionsMenu.character_context_menu.shadow_popup.dialogue_popup.shadow_select_chat_popup.select_chat_popup.shadow_character_popup.character_popup.export_format_popup.rawPromptPopup.logprobsViewer.completion_prompt_manager_popup`.split(`.`)),x1=new Set([`SCRIPT`,`STYLE`,`LINK`,`META`,`TEMPLATE`,`AUDIO`,`VIDEO`,`NOSCRIPT`,`SVG`]),S1=new WeakMap,C1=new Set([`option_close_chat`,`option_settings`,`option_toggle_fullscreen`,`option_toggle_AN`,`option_toggle_CFG`,`option_toggle_logprobs`,`option_back_to_main`,`option_new_bookmark`,`option_convert_to_group`,`option_start_new_chat`,`option_select_chat`,`option_delete_mes`,`option_regenerate`,`option_impersonate`,`option_continue`]),w1=new Set([`data_bank_wand_container`,`attach_file_wand_container`,`sd_wand_container`,`caption_wand_container`,`gallery_wand_container`,`tts_wand_container`,`token_counter_wand_container`,`translate_wand_container`]),T1=new Set([...w1,`screen_share_wand_container`,`prompt_inspector_wand_container`,`emulatorjs_wand_container`,`notebook_wand_container`,`chess_wand_container`,`dice_wand_container`,`objective_wand_container`]),E1=new Set([...T1,`attachFile`,`manageAttachments`,`send_picture`,`show_gallery_wand_button`,`show_gallery`,`sd_gen`,`token_counter`,`translate_chat`,`translate_input_message`,`ttsExtensionMenuItem`,`tts_media_control`,`ttsExtensionNarrateAll`]),e0=[...w1].map(e=>`#${e}`).join(`, `),t0=`.list-group-item, a, button, [role="button"]`,n0=new Set([...x1,`HR`,`BR`,`INPUT`,`FORM`]),r0=[{id:`tauritavern_shortcut_settings`,label:`TauriTavern 设置`,icon:`fa-solid fa-gear`,fallback:()=>p3()},{id:`tauritavern_shortcut_sync`,label:`同步面板`,icon:`fa-solid fa-rotate`,available:()=>globalThis.__TAURITAVERN__?.iosPolicy?.sync?.lan!==!1,fallback:async()=>{let[{runOrPopup:e},{openSyncPopup:t}]=await Promise.all([a(()=>import(`/scripts/tauri/setting/setting-panel/popup-utils.js`),[],import.meta.url),a(()=>import(`/scripts/tauri/setting/setting-panel/sync-popup.js`),[],import.meta.url)]);e(()=>t())}},{id:`tauritavern_shortcut_frontend-logs`,label:`前端日志`,icon:`fa-solid fa-terminal`,fallback:async()=>{let[{runOrPopup:e},{openFrontendLogsPanel:t}]=await Promise.all([a(()=>import(`/scripts/tauri/setting/setting-panel/popup-utils.js`),[],import.meta.url),a(()=>import(`/scripts/tauri/setting/dev-logs.js`),[],import.meta.url)]);e(()=>t())}},{id:`tauritavern_shortcut_backend-logs`,label:`后端日志`,icon:`fa-solid fa-server`,fallback:async()=>{let[{runOrPopup:e},{openBackendLogsPanel:t}]=await Promise.all([a(()=>import(`/scripts/tauri/setting/setting-panel/popup-utils.js`),[],import.meta.url),a(()=>import(`/scripts/tauri/setting/dev-logs.js`),[],import.meta.url)]);e(()=>t())}},{id:`tauritavern_shortcut_llm-api-logs`,label:`请求查看器`,icon:`fa-solid fa-file-lines`,fallback:async()=>{let[{runOrPopup:e},{openRequestInspector:t}]=await Promise.all([a(()=>import(`/scripts/tauri/setting/setting-panel/popup-utils.js`),[],import.meta.url),a(()=>import(`/scripts/tauri/setting/request-inspector.js`),[],import.meta.url)]);e(()=>t({select:`latest`}))}},{id:`tauritavern_shortcut_reload-frontend`,label:`刷新页面`,icon:`fa-solid fa-arrows-rotate`,fallback:async()=>{window.location.reload()}}],L=null,i0=null,a0=null,o0=null,s0=null,c0=null,l0=null,u0=null,R=null,d0=null,f0=null,p0=[],m0=!1,h0=0,g0=``,z=null,B=null,_0=null,v0=null,y0=null,b0=null,x0=null,S0=null,C0=null,w0=null,T0=null,E0=null,ev=null,V=null,tv=!1,nv=[],rv=null,iv=null,av=null,ov=null,sv=null,cv=null,lv=null,uv=null,dv=null,fv=null,pv=new Set,mv=[],hv=0,gv=null,_v=null,vv=null,yv=null,bv=null,xv=0,Sv=``,Cv=null,wv=0,H=!1,Tv=!0,Ev=!0,ey=5,U=!1,ty=0,ny=0,ry=!1,iy=0,ay=null,oy=0,sy=0,cy=0,ly=0,uy=null,dy=null,fy={active:!1,startX:0,startY:0,startAtBottom:!1,startAtTop:!1},W=!1,py=!1,my=!1,hy={leftX:null,rightX:null,compact:null,single:null,vw:null,vh:null,formTop:null,sheldL:null,sheldR:null,barL:null,barR:null,sig:``},gy=0,_y=0,vy=null,yy=0,by={count:0,lastUpTs:0,lastX:0,lastY:0,downX:0,downY:0,downTime:0,validDown:!1};function xy(...e){console.log(`%c[BetterTavern UI / Chrome]`,`color:#4f8cff`,...e)}var Sy=new Set([`fa`,`fas`,`far`,`fab`,`fal`,`fat`,`fad`,`fa-solid`,`fa-regular`,`fa-brands`,`fa-light`,`fa-thin`,`fa-duotone`]),Cy=new Set(`fa-fw.fa-ul.fa-li.fa-border.fa-pull-left.fa-pull-right.fa-spin.fa-spin-reverse.fa-spin-pulse.fa-pulse.fa-beat.fa-beat-fade.fa-bounce.fa-fade.fa-flip.fa-shake.fa-inverse.fa-stack.fa-stack-1x.fa-stack-2x.fa-sr-only.fa-swap-opacity.fa-2xs.fa-xs.fa-sm.fa-lg.fa-xl.fa-2xl.fa-1x.fa-2x.fa-3x.fa-4x.fa-5x.fa-6x.fa-7x.fa-8x.fa-9x.fa-10x.fa-rotate-90.fa-rotate-180.fa-rotate-270.fa-rotate-by.fa-flip-horizontal.fa-flip-vertical.fa-flip-both`.split(`.`)),wy={"fa-sliders":`"\\f1de"`,"fa-plug":`"\\f1e6"`,"fa-plug-circle-check":`"\\e55c"`,"fa-plug-circle-exclamation":`"\\e55d"`,"fa-plug-circle-xmark":`"\\e560"`,"fa-font":`"\\f031"`,"fa-a":`"\\41"`,"fa-book-atlas":`"\\f558"`,"fa-user-cog":`"\\f4fe"`,"fa-user-gear":`"\\f4fe"`,"fa-image":`"\\f03e"`,"fa-panorama":`"\\e209"`,"fa-cubes":`"\\f1b3"`,"fa-face-smile":`"\\f118"`,"fa-smile":`"\\f118"`,"fa-address-card":`"\\f2bb"`,"fa-address-book":`"\\f2b9"`,"fa-gear":`"\\f013"`,"fa-cog":`"\\f013"`,"fa-puzzle-piece":`"\\f12e"`,"fa-star":`"\\f005"`,"fa-magic-wand-sparkles":`"\\e2ca"`,"fa-wand-magic-sparkles":`"\\e2ca"`,"fa-bars":`"\\f0c9"`,"fa-wrench":`"\\f0ad"`,"fa-table":`"\\f0ce"`,"fa-database":`"\\f1c0"`,"fa-book":`"\\f02d"`,"fa-paintbrush":`"\\f1fc"`,"fa-palette":`"\\f53f"`,"fa-robot":`"\\f544"`,"fa-feather":`"\\f52d"`,"fa-scroll":`"\\f70e"`,"fa-sparkles":`"\\f890"`},Ty=[`--btu-fallback-glyph`,`--btu-fallback-font`,`--btu-fallback-weight`,`--btu-host-glyph`,`--btu-host-font`,`--btu-host-weight`,`--btu-host-style`,`--btu-host-color`,`--btu-host-shadow`,`--btu-host-bg-color`,`--btu-host-bg-image`,`--btu-host-bg-size`,`--btu-host-bg-pos`,`--btu-host-bg-repeat`,`--btu-host-mask-image`,`--btu-host-filter`,`--btu-host-radius`],Ey=new Map,e2=null,t2=new Map,n2=[`--st-theme-rail-bg`,`--st-theme-rail-bg-image`,`--st-theme-rail-bg-size`,`--st-theme-rail-bg-pos`,`--st-theme-rail-bg-repeat`,`--st-theme-rail-mob-bg-image`,`--st-theme-rail-mob-bg-size`,`--st-theme-rail-mob-bg-pos`,`--st-theme-rail-mob-bg-repeat`,`--st-theme-rail-blur`,`--st-theme-rail-border`,`--st-theme-rail-fg`,`--st-theme-rail-fg2`,`--st-theme-rail-hover`,`--st-theme-rail-active-bg`,`--st-theme-rail-active-fg`,`--st-theme-rail-line`],r2=[`--st-theme-rr-bg`,`--st-theme-rr-bg-image`,`--st-theme-rr-bg-size`,`--st-theme-rr-bg-pos`,`--st-theme-rr-bg-repeat`,`--st-theme-rr-horiz-bg-image`,`--st-theme-rr-horiz-bg-size`,`--st-theme-rr-horiz-bg-pos`,`--st-theme-rr-horiz-bg-repeat`,`--st-theme-rr-blur`,`--st-theme-rr-border`,`--st-theme-rr-shadow`,`--st-theme-rr-line`,`--st-theme-rr-fg`,`--st-theme-rr-fg-strong`,`--st-theme-rr-hover`,`--st-theme-rr-active-bg`,`--st-theme-rr-active-fg`];function i2(e){let t=String(e||``).trim();if(!t||t===`transparent`||t===`none`)return null;if(t.startsWith(`#`)){let e=t.slice(1);if(e.length===3||e.length===4){let t=Number.parseInt(e[0]+e[0],16),n=Number.parseInt(e[1]+e[1],16),r=Number.parseInt(e[2]+e[2],16),i=e.length===4?Number.parseInt(e[3]+e[3],16)/255:1;return Number.isNaN(t)?null:{r:t,g:n,b:r,a:i}}if(e.length===6||e.length===8){let t=Number.parseInt(e.slice(0,2),16),n=Number.parseInt(e.slice(2,4),16),r=Number.parseInt(e.slice(4,6),16),i=e.length===8?Number.parseInt(e.slice(6,8),16)/255:1;return Number.isNaN(t)?null:{r:t,g:n,b:r,a:i}}return null}let n=t.match(/rgba?\(\s*([^)]+)\)/i);if(!n)return null;let r=n[1].split(/[,\s/]+/).filter(Boolean);if(r.length<3)return null;let i=e=>e.endsWith(`%`)?Number.parseFloat(e)/100*255:Number.parseFloat(e),a=Math.round(i(r[0])),o=Math.round(i(r[1])),s=Math.round(i(r[2]));if([a,o,s].some(e=>Number.isNaN(e)))return null;let c=1;return r[3]!==void 0&&(c=r[3].endsWith(`%`)?Number.parseFloat(r[3])/100:Number.parseFloat(r[3]),Number.isFinite(c)||(c=1)),{r:a,g:o,b:s,a:c}}function a2(e){if(!e)return 0;let t=[e.r,e.g,e.b].map(e=>{let t=e/255;return t<=.03928?t/12.92:((t+.055)/1.055)**2.4});return .2126*t[0]+.7152*t[1]+.0722*t[2]}function o2(e){let t=String(e||``);if(!/gradient\(/i.test(t))return null;let n=t.match(/rgba?\([^)]+\)|#[0-9a-f]{3,8}\b/gi);if(!n||n.length===0)return null;let r=0,i=0,a=0,o=0,s=0;for(let e of n){let t=i2(e);!t||t.a<=.04||(r+=t.r,i+=t.g,a+=t.b,o=Math.max(o,t.a),s++)}return s===0?null:{r:Math.round(r/s),g:Math.round(i/s),b:Math.round(a/s),a:o}}function s2(e){let t=String(e||``);if(!t||t===`none`)return[];let n=[],r=/url\(\s*(['"]?)(https?:\/\/[^'")\s]+)\1\s*\)/gi,i;for(;i=r.exec(t);)i[2]&&!n.includes(i[2])&&n.push(i[2]);return n}function c2(e){let t=t2.get(e);if(t)return t;t2.set(e,`pending`);try{let t=new Image,n=!1,r=t=>{n||(n=!0,t2.set(e,t),x4())},i=window.setTimeout(()=>{n||(t2.set(e,`error`),x4())},9e3);t.onload=()=>{clearTimeout(i),n=!1,r(`ok`)},t.onerror=()=>{clearTimeout(i),r(`error`)},t.src=e}catch{t2.set(e,`error`)}return`pending`}function l2(e){let t=String(e??``).trim();return!t||t===`none`||t===`normal`?``:t.replace(/\s*\/\s*(?:"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')\s*$/,``).trim()}function u2(e){let t=l2(e);if(!t)return``;let n=t.match(/^(["'])([\s\S]*)\1$/);return n?n[2].replace(/\\([0-9a-fA-F]{1,6})\s?|\\(.)/g,(e,t,n)=>{if(t){let e=Number.parseInt(t,16);return Number.isFinite(e)?String.fromCodePoint(e):``}return n||``}):``}function d2(e){let t=u2(e);return t.trim().length>0?t:``}function f2(e){let t=l2(e);return t?/^(["'])[\s\S]*\1$/.test(t)?t:JSON.stringify(t):``}function p2(e){return d2(e).length===0}function m2(e){if(!e||e.display===`none`||e.visibility===`hidden`||e.visibility===`collapse`)return!1;let t=Number.parseFloat(e.opacity);return!(Number.isFinite(t)&&t<.05)}function h2(e){if(!m2(e))return!1;let t=String(e.content??``).trim();return!(!t||t===`none`||t===`normal`)}function g2(e){if(!e)return!1;let t=e.backgroundImage&&e.backgroundImage!==`none`?e.backgroundImage:``,n=(e.maskImage&&e.maskImage!==`none`?e.maskImage:``)||(e.webkitMaskImage&&e.webkitMaskImage!==`none`?e.webkitMaskImage:``);if(!t||n||/url\(/i.test(t))return!1;let r=String(e.width||``).trim(),i=String(e.height||``).trim(),a=r.endsWith(`px`)?Number.parseFloat(r):NaN,o=i.endsWith(`px`)?Number.parseFloat(i):NaN;return!!(Number.isFinite(a)&&a>0&&a<4||Number.isFinite(o)&&o>0&&o<4)}function _2(e){if(!e)return!1;let t=e.backgroundImage;if(t&&t!==`none`)return!0;let n=e.maskImage||e.webkitMaskImage;return!!(n&&n!==`none`)}function v2(e,t=!1){return!(!e||(t?!h2(e):!m2(e))||!_2(e)||t&&g2(e))}function y2(e,t=!1){return!e||(t?!h2(e):!m2(e))?!1:d2(e.content).length>0}function b2(e){if(!e)return!1;let t=e.maskImage||e.webkitMaskImage;return!!(t&&t!==`none`)}function x2(e){if(!e)return!1;if(e.display===`inline`)return!0;let t=String(e.width||``).trim(),n=String(e.height||``).trim();if(t===`auto`||n===`auto`)return!0;if(t.endsWith(`px`)){let e=Number.parseFloat(t);if(Number.isFinite(e)&&e<4)return!0}if(n.endsWith(`px`)){let e=Number.parseFloat(n);if(Number.isFinite(e)&&e<4)return!0}return!1}function S2(e){return/font\s*awesome/i.test(String(e||``))}function C2(e){if(!e)return!1;let t=e.codePointAt(0);return Number.isFinite(t)&&t>=57344&&t<=63743}function w2(e){if(!e2){e2=new Map;try{for(let e of document.styleSheets){let t=e.ownerNode;if(t instanceof Element&&t.id===`custom-style`)continue;let n=String(e.href||``),r;if(!(t instanceof Element&&t.tagName===`STYLE`&&!/font\s*awesome/i.test(t.textContent||``)||n&&!/font-?awesome|fontawesome|all(\.min)?\.css/i.test(n))){try{r=e.cssRules}catch{continue}if(r)for(let e of r){if(!(e instanceof CSSStyleRule))continue;let t=e.selectorText||``;if(!t.includes(`.fa-`))continue;let n=e.style.getPropertyValue(`--fa`).trim(),r=e.style.getPropertyValue(`content`).trim(),i=p2(n)?p2(r)?``:f2(r):f2(n);if(!i)continue;let a=t.match(/\.fa-[a-z0-9-]+/gi);if(a)for(let e of a){let t=e.slice(1);Sy.has(t)||Cy.has(t)||e2.has(t)||e2.set(t,i)}}}}}catch{}}for(let t of e){let e=e2.get(t);if(e)return e}return``}function T2(e){let t=[...e.classList],n=t.filter(e=>Sy.has(e)),r=t.filter(e=>e.startsWith(`fa-`)&&!Sy.has(e)&&!Cy.has(e)),i=t.includes(`fa-brands`)||t.includes(`fab`),a=t.includes(`fa-regular`)||t.includes(`far`),o=i?`"Font Awesome 6 Brands", "Font Awesome 5 Brands", "FontAwesome"`:`"Font Awesome 6 Free", "Font Awesome 5 Free", "FontAwesome"`,s=a&&!i?`400`:`900`;if(r.length===0)return{glyph:`"\\f12e"`,fontFamily:o,fontWeight:s};for(let e of r)if(wy[e])return{glyph:wy[e],fontFamily:o,fontWeight:s};let c=[...n.length>0?n:[`fa-solid`],...r].join(` `);if(Ey.has(c))return{glyph:Ey.get(c),fontFamily:o,fontWeight:s};let l=w2(r);if(l)return Ey.set(c,l),{glyph:l,fontFamily:o,fontWeight:s};let u=`"\\f12e"`,d=!1;try{let e=document.createElement(`i`);e.className=c,e.setAttribute(`aria-hidden`,`true`),e.style.cssText=`position:fixed;left:-9999px;top:-9999px;visibility:hidden;pointer-events:none;font-size:16px;line-height:1;`,document.body.appendChild(e);let t=getComputedStyle(e).getPropertyValue(`--fa`).trim(),n=p2(t)?getComputedStyle(e,`::before`).content:t;e.remove(),p2(n)||(u=f2(n)||n,d=!0)}catch{}return(d||!function(){let e=document.getElementById(`custom-style`);return!!(e&&String(e.textContent||``).trim().length>0)}())&&Ey.set(c,u),{glyph:u,fontFamily:o,fontWeight:s}}function E2(){for(let e of[L,R])if(e){e.classList.remove(`has-theme-surface`);for(let t of n2)e.style.removeProperty(t)}}function e4(){for(let e of[z,B,_0,V])if(e){e.classList.remove(`has-theme-surface`);for(let t of r2)e.style.removeProperty(t)}}function t4(e){if(!e)return null;for(let[t,n,r]of[[`borderBottomWidth`,`borderBottomStyle`,`borderBottomColor`],[`borderTopWidth`,`borderTopStyle`,`borderTopColor`],[`borderRightWidth`,`borderRightStyle`,`borderRightColor`],[`borderLeftWidth`,`borderLeftStyle`,`borderLeftColor`]]){if((Number.parseFloat(e[t])||0)<=0||e[n]===`none`)continue;let i=i2(e[r]);if(i&&i.a>.08)return e[r]}return null}function n4(){let e=document.getElementById(`top-settings-holder`),t=document.getElementById(`top-bar`),n=[],r=(e,t)=>{if(!e||e.display===`none`||e.visibility===`hidden`)return null;let n=Number.parseFloat(e.opacity);if(Number.isFinite(n)&&n<.05)return null;if(t===`topBar`){let t=Number.parseFloat(e.height);if(Number.isFinite(t)&&t<=1)return null}let r=i2(e.backgroundColor),i=!!(r&&r.a>.05),a=e.backgroundImage&&e.backgroundImage!==`none`?e.backgroundImage:``,o=(e.backdropFilter&&e.backdropFilter!==`none`?e.backdropFilter:``)||(e.webkitBackdropFilter&&e.webkitBackdropFilter!==`none`?e.webkitBackdropFilter:``);return!i&&!a&&!o?null:{sourceName:t,bgColorStr:i?e.backgroundColor:``,bgColor:r,bgImage:a,bgSize:e.backgroundSize||``,bgPos:e.backgroundPosition||``,bgRepeat:e.backgroundRepeat||``,blur:o,borderColor:t4(e)}},i=e instanceof HTMLElement&&e.isConnected,a=t instanceof HTMLElement&&t.isConnected;i&&(e.dataset.btuSampling=`1`),a&&(t.dataset.btuSampling=`1`);try{if(i){let t=getComputedStyle(e),i=r(t,`holder`);i&&n.push(i);let a=getComputedStyle(e,`::before`);if((!p2(a.content)||a.content===`""`||a.content===`''`)&&a.content!==`none`&&a.content!==`normal`){let e=r(a,`holderBefore`);e&&(e.borderColor||(e.borderColor=t4(t)),n.push(e))}}if(a){let e=r(getComputedStyle(t),`topBar`);e&&(e.bgImage||e.borderColor||e.bgColor&&e.bgColor.a>=.88)&&n.push(e)}}catch{}finally{i&&delete e.dataset.btuSampling,a&&delete t.dataset.btuSampling}return n[0]||null}function r4(){let e=j();return(e.skin||`theme`)===`theme`&&e.syncThemeChrome===!1}function i4(){return r4()?!0:!!document.body.dataset.shSkin}function a4(){return r4()||document.body.dataset.shSkin?!0:!!document.body.dataset.rdSkin}function o4(){document.body.classList.add(`st-read-theme-plugin`);for(let e of[z,B,_0,V])e&&e.classList.add(`st-shell-root`)}function s4(){let e=r4();document.body.classList.toggle(`st-chrome-lock-visual`,e);let t=i4(),n=a4();if(t&&E2(),n&&e4(),t&&n)return null;let r=n4();if(!r)return E2(),e4(),null;let i=r.bgImage?o2(r.bgImage):null,a=r.bgColor&&r.bgColor.a>=.35?r.bgColor:i||r.bgColor,o=a?a2(a)>.44:null,s=/url\(/i.test(r.bgImage)&&/repeat-x/i.test(r.bgRepeat);if(!t&&(L||R)){let e=[L,R].filter(Boolean),t=(t,n)=>{for(let r of e)n==null||n===``?r.style.removeProperty(t):r.style.setProperty(t,n)};for(let t of e)t.classList.add(`has-theme-surface`);if(r.bgColorStr?t(`--st-theme-rail-bg`,r.bgColorStr):t(`--st-theme-rail-bg`,null),r.bgImage&&!s?(t(`--st-theme-rail-bg-image`,r.bgImage),t(`--st-theme-rail-bg-size`,r.bgSize||`cover`),t(`--st-theme-rail-bg-pos`,r.bgPos||`center`),t(`--st-theme-rail-bg-repeat`,r.bgRepeat||`no-repeat`)):(t(`--st-theme-rail-bg-image`,`none`),t(`--st-theme-rail-bg-size`,null),t(`--st-theme-rail-bg-pos`,null),t(`--st-theme-rail-bg-repeat`,null)),s&&r.bgImage?(t(`--st-theme-rail-mob-bg-image`,r.bgImage),t(`--st-theme-rail-mob-bg-size`,r.bgSize||`auto 100%`),t(`--st-theme-rail-mob-bg-pos`,r.bgPos||`left center`),t(`--st-theme-rail-mob-bg-repeat`,r.bgRepeat||`repeat-x`)):(t(`--st-theme-rail-mob-bg-image`,null),t(`--st-theme-rail-mob-bg-size`,null),t(`--st-theme-rail-mob-bg-pos`,null),t(`--st-theme-rail-mob-bg-repeat`,null)),t(`--st-theme-rail-blur`,r.blur||null),t(`--st-theme-rail-border`,r.borderColor||null),o===!0)t(`--st-theme-rail-fg`,`rgba(28, 36, 48, 0.94)`),t(`--st-theme-rail-fg2`,`rgba(46, 56, 72, 0.78)`),t(`--st-theme-rail-hover`,`rgba(20, 32, 48, 0.08)`),t(`--st-theme-rail-active-bg`,`rgba(255, 255, 255, 0.68)`),t(`--st-theme-rail-active-fg`,`var(--sh-accent-fg)`),t(`--st-theme-rail-line`,`rgba(28, 36, 48, 0.14)`);else if(o===!1)t(`--st-theme-rail-fg`,`rgba(248, 246, 242, 0.95)`),t(`--st-theme-rail-fg2`,`rgba(242, 238, 230, 0.80)`),t(`--st-theme-rail-hover`,`rgba(255, 255, 255, 0.12)`),t(`--st-theme-rail-active-bg`,`rgba(255, 255, 255, 0.18)`),t(`--st-theme-rail-active-fg`,`#ffffff`),t(`--st-theme-rail-line`,`rgba(255, 255, 255, 0.16)`);else for(let e of[`--st-theme-rail-fg`,`--st-theme-rail-fg2`,`--st-theme-rail-hover`,`--st-theme-rail-active-bg`,`--st-theme-rail-active-fg`,`--st-theme-rail-line`])t(e,null)}if(!n&&(z||B||_0||V)){let e=[z,B,_0,V].filter(Boolean);for(let t of e)t.classList.add(`has-theme-surface`);let t=(t,n)=>{for(let r of e)n==null||n===``?r.style.removeProperty(t):r.style.setProperty(t,n)},n=null;if(r.bgColor){let e=r.bgImage?r.bgColor.a:Math.max(.84,r.bgColor.a);n=e>=.995?`rgb(${r.bgColor.r}, ${r.bgColor.g}, ${r.bgColor.b})`:`rgba(${r.bgColor.r}, ${r.bgColor.g}, ${r.bgColor.b}, ${e.toFixed(2)})`}t(`--st-theme-rr-bg`,n),r.bgImage&&!s?(t(`--st-theme-rr-bg-image`,r.bgImage),t(`--st-theme-rr-bg-size`,r.bgSize||`cover`),t(`--st-theme-rr-bg-pos`,r.bgPos||`center`),t(`--st-theme-rr-bg-repeat`,r.bgRepeat||`no-repeat`)):(t(`--st-theme-rr-bg-image`,`none`),t(`--st-theme-rr-bg-size`,null),t(`--st-theme-rr-bg-pos`,null),t(`--st-theme-rr-bg-repeat`,null)),s&&r.bgImage?(t(`--st-theme-rr-horiz-bg-image`,r.bgImage),t(`--st-theme-rr-horiz-bg-size`,r.bgSize||`auto 100%`),t(`--st-theme-rr-horiz-bg-pos`,r.bgPos||`left center`),t(`--st-theme-rr-horiz-bg-repeat`,r.bgRepeat||`repeat-x`)):(t(`--st-theme-rr-horiz-bg-image`,null),t(`--st-theme-rr-horiz-bg-size`,null),t(`--st-theme-rr-horiz-bg-pos`,null),t(`--st-theme-rr-horiz-bg-repeat`,null)),t(`--st-theme-rr-blur`,r.blur||null);let i=r.borderColor||null;if(i&&a){let e=i2(i);(!e||e.a<.18||Math.abs(a2(e)-a2(a))<.12)&&(i=null)}if(i||(o===!0?i=`rgba(28, 36, 48, 0.22)`:o===!1&&(i=`rgba(255, 255, 255, 0.24)`)),t(`--st-theme-rr-border`,i),o===!0)t(`--st-theme-rr-shadow`,`0 4px 16px rgba(15, 23, 42, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.65)`),t(`--st-theme-rr-fg`,`rgba(34, 44, 60, 0.84)`),t(`--st-theme-rr-fg-strong`,`rgba(20, 28, 40, 0.96)`),t(`--st-theme-rr-hover`,`rgba(20, 32, 48, 0.09)`),t(`--st-theme-rr-active-bg`,`rgba(255, 255, 255, 0.68)`),t(`--st-theme-rr-active-fg`,`var(--rd-accent)`),t(`--st-theme-rr-line`,`rgba(28, 36, 48, 0.16)`);else if(o===!1)t(`--st-theme-rr-shadow`,`0 4px 18px rgba(0, 0, 0, 0.52), inset 0 0 0 1px rgba(255, 255, 255, 0.10)`),t(`--st-theme-rr-fg`,`rgba(244, 240, 234, 0.88)`),t(`--st-theme-rr-fg-strong`,`rgba(255, 253, 250, 0.98)`),t(`--st-theme-rr-hover`,`rgba(255, 255, 255, 0.14)`),t(`--st-theme-rr-active-bg`,`rgba(255, 255, 255, 0.20)`),t(`--st-theme-rr-active-fg`,`#ffffff`),t(`--st-theme-rr-line`,`rgba(255, 255, 255, 0.18)`);else for(let e of[`--st-theme-rr-shadow`,`--st-theme-rr-fg`,`--st-theme-rr-fg-strong`,`--st-theme-rr-hover`,`--st-theme-rr-active-bg`,`--st-theme-rr-active-fg`,`--st-theme-rr-line`])t(e,null)}return{repColor:a,isLightSurface:o}}function c4(e){delete e.dataset.btuIconKind,delete e.dataset.btuIconFix,delete e.dataset.btuIconSize,delete e.dataset.btuIconMaskBg;for(let t of Ty)e.style.removeProperty(t)}function l4(e,t=null){let n=e.backgroundImage&&e.backgroundImage!==`none`?e.backgroundImage:``,r=(e.maskImage&&e.maskImage!==`none`?e.maskImage:``)||(e.webkitMaskImage&&e.webkitMaskImage!==`none`?e.webkitMaskImage:``),i=[...s2(n),...s2(r)],a=/data:|gradient\(/i.test(n)||/data:|gradient\(/i.test(r);if(i.length>0&&!a&&i.map(e=>c2(e)).every(e=>e===`error`))return null;let o=String(e.backgroundPosition||``).trim(),s=!!o&&o!==`0% 0%`&&o!==`50% 50%`&&o!==`center`&&o!==`center center`&&o!==`0px 0px`,c=String(e.backgroundSize||``).trim(),l=s?c||`contain`:c===`cover`||c===`contain`?c:n&&!/url\(/i.test(n)?`100% 100%`:`contain`,u=``;if(r){let n=i2(e.backgroundColor);if(n&&n.a>=.08)u=e.backgroundColor;else{let n=e.color||t?.color||``,r=i2(n);u=r&&r.a>=.08?n:`currentColor`}}return{bgImage:n,bgSize:l,bgPos:s?o:`center`,bgRepeat:s&&e.backgroundRepeat||`no-repeat`,bgColor:u,maskImage:r,filter:e.filter&&e.filter!==`none`?e.filter:``,borderRadius:e.borderRadius&&e.borderRadius!==`0px`?e.borderRadius:``}}function u4(e,t=null){let n=e.closest(`.drawer-toggle`),r=n?.closest(`.drawer`),i=new Set([n?.dataset?.btuLabel,n?.dataset?.btuLabelFull].map(e=>String(e||``).trim()).filter(Boolean)),a=[];n&&(a.push({el:n,pseudo:`::before`,checkLabel:!1}),a.push({el:n,pseudo:`::after`,checkLabel:!0})),r&&(a.push({el:r,pseudo:`::before`,checkLabel:!1}),a.push({el:r,pseudo:`::after`,checkLabel:!1}));for(let e of a){let r;try{r=getComputedStyle(e.el,e.pseudo)}catch{continue}if(v2(r,!0)){let e=l4(r,n?getComputedStyle(n):null);if(e)return{kind:`host-graphic`,graphic:e}}else if(y2(r,!0)){let n=d2(r.content);if(!n||e.checkLabel&&i.has(n.trim()))continue;let a=Number.parseFloat(r.fontSize);if(Number.isFinite(a)&&a<6)continue;let o=i2(r.color),s=``;return o&&o.a>=.25&&(t?.repColor&&Math.abs(a2(o)-a2(t.repColor))<.14||(s=r.color)),{kind:`host-glyph`,glyph:{content:f2(r.content),text:n,fontFamily:r.fontFamily||``,fontWeight:r.fontWeight||`400`,fontStyle:r.fontStyle||`normal`,color:s,textShadow:r.textShadow&&r.textShadow!==`none`?r.textShadow:``}}}}return null}function d4(e=null){let t=document.getElementById(`top-settings-holder`);if(!t||!t.isConnected)return;let n=!!(L&&L.contains(t)),r=!!(B&&B.contains(t));if(!n&&!r)return;let i=n?i4():a4(),a=[...t.querySelectorAll(`:scope > .drawer > .drawer-toggle > .drawer-icon`)].filter(d);if(a.length===0)return;let o=a.map(e=>({icon:e,hasChildVisual:e.children.length>0||String(e.textContent||``).trim().length>0}));if(i){let e=o.map(e=>e.hasChildVisual?null:T2(e.icon));for(let t=0;t<o.length;t++){let{icon:n,hasChildVisual:r}=o[t];if(c4(n),r)n.dataset.btuIconKind=`child`;else{let r=e[t];n.dataset.btuIconKind=`glyph`,n.style.setProperty(`--btu-fallback-glyph`,r.glyph),n.style.setProperty(`--btu-fallback-font`,r.fontFamily),n.style.setProperty(`--btu-fallback-weight`,r.fontWeight),n.dataset.btuIconFix=`restore-glyph`}}return}for(let{icon:e,hasChildVisual:t}of o)c4(e),t&&(e.dataset.btuIconKind=`child`);let s=[],c=[];for(let{icon:t,hasChildVisual:n}of o){if(n)continue;let r,i,a;try{r=getComputedStyle(t),i=getComputedStyle(t,`::before`),a=getComputedStyle(t,`::after`)}catch{continue}let o=v2(i,!0),l=v2(a,!0),u=v2(r,!1);if(o||l||u){let e=[o?i:null,l?a:null,u?r:null].filter(Boolean),n=[],c=!1;for(let t of e){let e=t.backgroundImage||``,r=t.maskImage||t.webkitMaskImage||``;for(let t of[...s2(e),...s2(r)])n.includes(t)||n.push(t);(/data:|gradient\(/i.test(e)||/data:|gradient\(/i.test(r))&&(c=!0)}if(n.length>0&&!c&&n.map(e=>c2(e)).every(e=>e===`error`)){s.push({icon:t,kind:`glyph`,fix:`restore-glyph`,needGlyph:!0});continue}let d=``,f=``;if(o){if(x2(i)&&(d=`before`),b2(i)){let e=i2(i.backgroundColor);(!e||e.a<.08)&&(f=`before`)}}else if(l){if(x2(a)&&(d=`after`),b2(a)){let e=i2(a.backgroundColor);(!e||e.a<.08)&&(f=`after`)}}else if(u&&b2(r)){let e=i2(r.backgroundColor);(!e||e.a<.08)&&(f=`el`)}s.push({icon:t,kind:`graphic`,fixSizeTarget:d,fixMaskBgTarget:f});continue}let d=y2(i,!0),f=y2(a,!0);if(!d&&!f){c.push(t);continue}let p=d?i:a;if(C2(d2(p.content))&&!S2(p.fontFamily)){s.push({icon:t,kind:`glyph`,fix:`restore-glyph`,needGlyph:!0});continue}let m=i2(p.color),h=Number.parseFloat(p.fontSize),g=!m||m.a<.08,_=Number.isFinite(h)&&h<6,v=!1;!g&&e?.repColor&&m&&Math.abs(a2(m)-a2(e.repColor))<.14&&(v=!0),s.push({icon:t,kind:`glyph`,fix:g||_||v?`restore-color`:``,needGlyph:!1})}if(c.length>0){t.dataset.btuIconSampling=`1`;try{for(let t of c){let n=u4(t,e);n?.kind===`host-glyph`?s.push({icon:t,kind:`glyph`,fix:`host-glyph`,hostGlyph:n.glyph}):n?.kind===`host-graphic`?s.push({icon:t,kind:`graphic`,fix:`host-graphic`,hostGraphic:n.graphic}):s.push({icon:t,kind:`glyph`,fix:`restore-glyph`,needGlyph:!0})}}finally{delete t.dataset.btuIconSampling}}for(let e of s)e.needGlyph&&(e.faInfo=T2(e.icon));for(let e of s){let{icon:t}=e;if(t.dataset.btuIconKind=e.kind,e.needGlyph&&e.faInfo&&(t.style.setProperty(`--btu-fallback-glyph`,e.faInfo.glyph),t.style.setProperty(`--btu-fallback-font`,e.faInfo.fontFamily),t.style.setProperty(`--btu-fallback-weight`,e.faInfo.fontWeight)),e.hostGlyph&&(t.style.setProperty(`--btu-host-glyph`,e.hostGlyph.content),e.hostGlyph.fontFamily&&t.style.setProperty(`--btu-host-font`,e.hostGlyph.fontFamily),e.hostGlyph.fontWeight&&t.style.setProperty(`--btu-host-weight`,e.hostGlyph.fontWeight),e.hostGlyph.fontStyle&&t.style.setProperty(`--btu-host-style`,e.hostGlyph.fontStyle),e.hostGlyph.color&&t.style.setProperty(`--btu-host-color`,e.hostGlyph.color),e.hostGlyph.textShadow&&t.style.setProperty(`--btu-host-shadow`,e.hostGlyph.textShadow)),e.hostGraphic){let n=e.hostGraphic;n.bgImage&&(t.style.setProperty(`--btu-host-bg-image`,n.bgImage),t.style.setProperty(`--btu-host-bg-size`,n.bgSize),t.style.setProperty(`--btu-host-bg-pos`,n.bgPos),t.style.setProperty(`--btu-host-bg-repeat`,n.bgRepeat)),n.maskImage&&(t.style.setProperty(`--btu-host-mask-image`,n.maskImage),t.style.setProperty(`--btu-host-bg-color`,n.bgColor||`currentColor`)),n.filter&&t.style.setProperty(`--btu-host-filter`,n.filter),n.borderRadius&&t.style.setProperty(`--btu-host-radius`,n.borderRadius)}e.fix&&(t.dataset.btuIconFix=e.fix),e.fixSizeTarget&&(t.dataset.btuIconSize=e.fixSizeTarget),e.fixMaskBgTarget&&(t.dataset.btuIconMaskBg=e.fixMaskBgTarget)}}function f4(e){if(!d(e))return null;let t=e.querySelector(`:scope > .drawer-toggle > .drawer-icon`),n,r,i;if(!d(t)||t.dataset.btuIconFix===`restore-glyph`)return null;if(t.children.length>0)return{kind:`child`,sourceIcon:t};try{n=getComputedStyle(t),r=getComputedStyle(t,`::before`),i=getComputedStyle(t,`::after`)}catch{return null}let a=v2(r,!0)?r:v2(i,!0)?i:v2(n,!1)?n:null;if(a){let e=l4(a,n);return e?{kind:`graphic`,...e}:null}let o=y2(r,!0)?r:y2(i,!0)?i:null;if(o){let e=d2(o.content);if((t.dataset.btuIconFix===`host-glyph`||e&&!C2(e)&&!S2(o.fontFamily))&&e){let t=i2(o.color);return{kind:`custom-glyph`,text:e,fontFamily:o.fontFamily||``,fontWeight:o.fontWeight||`400`,fontStyle:o.fontStyle||`normal`,color:t&&t.a>=.2?o.color:``,textShadow:o.textShadow&&o.textShadow!==`none`?o.textShadow:``}}if(t.dataset.btuIconFix!==`restore-color`){let e=i2(o.color);if(e&&e.a>=.2)return{kind:`glyph`,color:o.color,textShadow:o.textShadow&&o.textShadow!==`none`?o.textShadow:``}}}return null}function p4(e){if(!d(e))return;e.classList.remove(`has-synced-graphic`),e.querySelectorAll(`:scope > .st-synced-theme-ico`).forEach(e=>e.remove());let t=e.querySelector(`:scope > i`);d(t)&&(t.hidden=!1,t.style.removeProperty(`color`),t.style.removeProperty(`text-shadow`))}function m4(e,t,{syncGlyphColor:n=!0,maskUseCurrentColor:r=!1}={}){if(!d(e))return!1;p4(e);let i=f4(t);if(!i)return!1;let a=e.querySelector(`:scope > i`);if(i.kind===`child`){let t=document.createElement(`span`);t.className=`st-synced-theme-ico is-child`,t.setAttribute(`aria-hidden`,`true`);for(let e of i.sourceIcon.children){let n=e.cloneNode(!0);n instanceof Element&&(n.removeAttribute(`id`),n.querySelectorAll(`[id]`).forEach(e=>e.removeAttribute(`id`))),t.appendChild(n)}return d(a)&&(a.hidden=!0),e.classList.add(`has-synced-graphic`),e.prepend(t),!0}if(i.kind===`graphic`){let t=document.createElement(`span`);return t.className=`st-synced-theme-ico`,t.setAttribute(`aria-hidden`,`true`),i.bgImage&&(t.style.backgroundImage=i.bgImage,t.style.backgroundSize=i.bgSize,t.style.backgroundPosition=i.bgPos,t.style.backgroundRepeat=i.bgRepeat),i.maskImage&&(t.style.maskImage=i.maskImage,t.style.webkitMaskImage=i.maskImage,t.style.maskSize=`contain`,t.style.webkitMaskSize=`contain`,t.style.maskPosition=`center`,t.style.webkitMaskPosition=`center`,t.style.maskRepeat=`no-repeat`,t.style.webkitMaskRepeat=`no-repeat`,t.style.backgroundColor=r?`currentColor`:i.bgColor||`currentColor`),i.filter&&(t.style.filter=i.filter),i.borderRadius&&(t.style.borderRadius=i.borderRadius),d(a)&&(a.hidden=!0),e.classList.add(`has-synced-graphic`),e.prepend(t),!0}if(i.kind===`custom-glyph`){let t=document.createElement(`span`);return t.className=`st-synced-theme-ico is-glyph`,t.setAttribute(`aria-hidden`,`true`),t.textContent=i.text,i.fontFamily&&(t.style.fontFamily=i.fontFamily),i.fontWeight&&(t.style.fontWeight=i.fontWeight),i.fontStyle&&(t.style.fontStyle=i.fontStyle),n&&i.color&&(t.style.color=i.color),i.textShadow&&(t.style.textShadow=i.textShadow),d(a)&&(a.hidden=!0),e.classList.add(`has-synced-graphic`),e.prepend(t),!0}return i.kind===`glyph`&&n&&d(a)?(i.color&&(a.style.color=i.color),i.textShadow&&(a.style.textShadow=i.textShadow),!0):!1}function h4(e){if(!e)return null;let t=document.getElementById(`top-settings-holder`);if(!t)return null;let n=e===`worldinfo`?`WI-SP-button`:e;if(!ws.has(n))return null;let r=t.querySelector(`:scope > #${CSS.escape(n)}`);return d(r)?r:null}function g4(){if(!tv||!V)return;let e=a4();for(let t of V.querySelectorAll(`.st-rmore-tile[data-rmore-idx]`)){let n=t.querySelector(`.st-rmore-ico-wrap`);if(!d(n))continue;if(e){p4(n);continue}let r=nv[Number(t.dataset.rmoreIdx)];if(!r)continue;let i=r.kind===`3p`?r.drawer:h4(r.id);i?m4(n,i):p4(n)}}function _4(){let e=document.querySelector(`#st-workspace .st-ws-mrail`);if(!d(e))return;let t=a4();for(let n of e.querySelectorAll(`.st-ws-mbtn[data-ws-mod]`)){if(!d(n))continue;let e=n.dataset.wsMod;if(t){p4(n);continue}let r=h4(e);r?m4(n,r,{syncGlyphColor:!1,maskUseCurrentColor:!0}):p4(n)}}function v4(){_4()}function y4({refreshPalette:e=!1}={}){(L||B)&&(e&&ti(),d4(s4()),g4(),_4())}var b4=!1;function x4({refreshPalette:e=!1}={}){e&&(b4=!0),xv||(xv=requestAnimationFrame(()=>{xv=0;let e=b4;b4=!1,y4({refreshPalette:e})}))}function S4(){let e=document.getElementById(`custom-style`);e!==bv&&(vv?.disconnect(),vv=null,(bv=e instanceof HTMLElement?e:null)&&typeof MutationObserver==`function`&&(vv=new MutationObserver(()=>x4({refreshPalette:!0}))).observe(bv,{childList:!0,characterData:!0,subtree:!0}))}function C4(e){let t=e.target;t instanceof Element&&(t.id===`themes`||t.id===`customCSS`)&&(x4({refreshPalette:!0}),window.setTimeout(()=>x4({refreshPalette:!0}),140))}function w4(){if(T4(),document.addEventListener(`change`,C4,!0),typeof MutationObserver!=`function`)return;S4(),document.head&&(_v=new MutationObserver(e=>{let t=!1;for(let n of e){for(let e of[...n.addedNodes,...n.removedNodes])if(u(e)&&(e.id===`custom-style`||e.tagName===`STYLE`||e.tagName===`LINK`)){t=!0;break}if(t)break}t&&(S4(),x4({refreshPalette:!0}))})).observe(document.head,{childList:!0});let e=()=>{let e=document.body;return[e.dataset.shSkin||``,e.dataset.rdSkin||``,e.classList.contains(`no-blur`)?`1`:`0`,e.classList.contains(`st-shelf-open`)?`1`:`0`,e.classList.contains(`st-chrome-lock-visual`)?`1`:`0`].join(`|`)};Sv=e(),(yv=new MutationObserver(t=>{let n=!1,r=!1;for(let i of t){if(i.target===document.documentElement){r=n=!0;break}if(i.target===document.body){let t=e();if(t!==Sv){Sv=t,r=n=!0;break}}}n&&x4({refreshPalette:r})})).observe(document.documentElement,{attributes:!0,attributeFilter:[`style`,`class`]}),yv.observe(document.body,{attributes:!0,attributeFilter:[`class`,`data-sh-skin`,`data-rd-skin`]})}function T4(){document.removeEventListener(`change`,C4,!0),_v?.disconnect(),_v=null,vv?.disconnect(),bv=vv=null,yv?.disconnect(),yv=null,b4=!1,xv&&(cancelAnimationFrame(xv),xv=0)}function E4(e){if(!d(e)||e.hidden||e.classList.contains(`displayNone`)||e.style.display===`none`||e.style.visibility===`hidden`)return!0;try{let t=getComputedStyle(e);if(t.display===`none`||t.visibility===`hidden`)return!0}catch{}return!1}function e3(e,t=null){if(!d(e))return!0;if(!d(t))return E4(e);let n=e;for(;d(n)&&n!==t;){if(E4(n))return!0;n=n.parentElement}return!1}function t3(e){if(!d(e))return!1;let t=String(e.id||``).toLowerCase();return t!==`tauritavern_extensions_menu_shortcuts`&&!!(t.startsWith(`tauritavern_`)||t.startsWith(`tt_shortcut_`)||t.startsWith(`tt-shortcut-`)||e.closest(`#tauritavern_extensions_menu_shortcuts`))}function n3(e,t){if(!d(e))return!0;let n=e.id||``;return t===`options`?!!C1.has(n):!!(E1.has(n)||e.closest(e0))}function r3(e){let t=`i, .fa-solid, .fa-regular, .fa-brands, .extensionsMenuExtensionButton`,n=[];e.matches(t)&&n.push(e);for(let r of e.querySelectorAll(t))d(r)&&!e3(r,e)&&n.push(r);for(let e of n){let t=[...e.classList].filter(e=>e.startsWith(`fa-`)||e===`fa`);if(t.length>0)return t.some(e=>e===`fa-solid`||e===`fa-regular`||e===`fa-brands`||e===`fa`)||t.unshift(`fa-solid`),t.join(` `)}return`fa-solid fa-puzzle-piece`}function i3(e){if(!d(e))return``;let t=``;for(let n of e.childNodes)if(n.nodeType===Node.TEXT_NODE)t+=n.nodeValue||``;else if(d(n)){if(x1.has(n.tagName)||E4(n))continue;t+=i3(n)}return t.replace(/\s+/g,` `).trim()}function a3(e,t){let n=[...e.querySelectorAll(t0)];if(n.length===0)return{hasAny:!1,visible:[]};let r=new Set(n),i=[];for(let a of n){if(!d(a))continue;let n=a.parentElement,o=!1;for(;n&&n!==e;){if(r.has(n)){o=!0;break}n=n.parentElement}o||e3(a,t)||i.push(a)}return{hasAny:!0,visible:i}}function o3(){let e=new Map,t=[],n=new Set,r=(r,i,a)=>{if(!d(r)||n.has(r)||r.classList.contains(`extension_container`)||e3(r,a))return;let o=i3(r)||String(r.getAttribute(`title`)||r.getAttribute(`aria-label`)||``).trim();if(o){if(t3(r)){n.add(r);let t=r.id||o;e.has(t)||e.set(t,{key:t,label:o,icon:r3(r),targetEl:r})}else n3(r,i)||(n.add(r),t.push({key:r.id||`${i}:${o}:${t.length}`,label:o,icon:r3(r),targetEl:r}))}},i=document.getElementById(`extensionsMenu`);if(d(i))for(let e of[...i.children]){if(!d(e)||n0.has(e.tagName)||w1.has(e.id)||E4(e))continue;if(e.classList.contains(`extension_container`)||T1.has(e.id)){let{visible:t}=a3(e,i);for(let e of t)r(e,`wand`,i);for(let t of[...e.children])d(t)&&!n0.has(t.tagName)&&(t.classList.contains(`extension_container`)||T1.has(t.id)||t.matches(t0)||t.querySelector(t0)||E4(t)||r(t,`wand`,i));continue}if(e.matches(t0)){r(e,`wand`,i);continue}let{hasAny:t,visible:n}=a3(e,i);if(t)for(let e of n)r(e,`wand`,i);else r(e,`wand`,i)}let a=document.querySelector(`#options > .options-content`)||document.getElementById(`options`);if(d(a)){for(let e of[...a.children])if(d(e)&&!n0.has(e.tagName)&&!E4(e)){if(e.matches(`${t0}, .interactable`))r(e,`options`,a);else{let{visible:t}=a3(e,a);for(let e of t)r(e,`options`,a)}}}let o=[];if(h()){let t=new Set;for(let n of r0){if(n.available&&!n.available())continue;let r=e.get(n.id);t.add(n.id),o.push({key:n.id,label:r?.label||n.label,icon:r?.icon||n.icon,targetEl:r?.targetEl||null,fallback:n.fallback})}for(let[n,r]of e.entries())t.has(n)||o.push(r)}return{tt:o,community:t}}function s3(){let e=document.getElementById(`top-settings-holder`);if(!e)return[];let t=[];for(let n of e.querySelectorAll(`:scope > .drawer`)){let e=n.id||``;if(e&&ws.has(e))continue;let r=n.querySelector(`:scope > .drawer-toggle`);if(!d(r))continue;let i=r.querySelector(`.drawer-icon`),a=String(i?.getAttribute(`title`)||r.getAttribute(`title`)||i?.getAttribute(`aria-label`)||e||``).replace(/[\r\n].*$/,``).trim();if(!a)continue;let o=[...i?.classList??[]].filter(e=>e.startsWith(`fa-`)||e===`fa`).join(` `)||`fa-solid fa-puzzle-piece`;t.push({key:e||a,label:a,icon:o.includes(`fa-solid`)||o.includes(`fa-regular`)||o.includes(`fa-brands`)?o:`fa-solid ${o}`,toggleEl:r,iconEl:i||r})}return t}function c3(){let{tt:e,community:t}=o3(),n=s3();return{tt:e.map(e=>({key:e.key,label:e.label,icon:e.icon,source:`tt`})),community:t.map(e=>({key:e.key,label:e.label,icon:e.icon,source:`community`})),topbar:n.map(e=>({key:e.key,label:e.label,icon:e.icon,source:`topbar`}))}}function l3(e,t,n=``){if(e===`topbar`){let e=s3(),r=e.find(e=>e.key===t)||(n?e.find(e=>e.label===n):null);return r?(Ed(),v3(!1),m3(),window.setTimeout(()=>{d(r.iconEl)&&r.iconEl.isConnected?r.iconEl.click():d(r.toggleEl)&&r.toggleEl.isConnected&&r.toggleEl.click()},20),!0):!1}let{tt:r,community:i}=o3(),a=e===`tt`?r:i,o=a.find(e=>e.key===t)||(n?a.find(e=>e.label===n):null);return o?(Ed(),v3(!1),m3(),window.setTimeout(()=>{d(o.targetEl)&&o.targetEl.isConnected?o.targetEl.click():typeof o.fallback==`function`&&o.fallback().catch(e=>{xy(`执行快捷工具失败:`,o.label,e),globalThis.toastr?.error?.(`打开「${o.label}」失败：${e?.message??e}`)})},20),!0):!1}function u3(){l0&&(l0.hidden=!1)}function d3(){for(let e of mv)clearTimeout(e);mv=[]}function f3(){if(fv?.disconnect(),fv=null,pv.clear(),d3(),typeof MutationObserver!=`function`)return;let e=()=>{let e=document.getElementById(`extensionsMenu`),t=document.getElementById(`options`),n=[e,t].filter(e=>e instanceof HTMLElement);if(n.length>0){fv||(fv=new MutationObserver(()=>(hv||(hv=requestAnimationFrame(()=>{hv=0,u3(),f0&&y3(f0)})),void 0)));for(let e of n)pv.has(e)||(fv.observe(e,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[`style`,`class`,`hidden`]}),pv.add(e));u3()}return!!(e&&t)};if(!e())for(let t of[800,2e3,4e3]){let n=window.setTimeout(()=>{L&&(e(),u3())},t);mv.push(n)}}async function p3(){if(m0)return;h0&&(clearTimeout(h0),h0=0),m0=!0;let e=!1;try{if(!(document.getElementById(`themes`)instanceof HTMLSelectElement)){let e=globalThis.__TAURITAVERN_PANEL_RUNTIME__,t=document.getElementById(`user-settings-block`),n=t?.dataset?.ttRuntimeSlotId;if(e&&t instanceof HTMLElement&&t.isConnected&&typeof n==`string`&&n)try{e.setVisible?.(n,!0),e.reconcile?.(),g0=n}catch(e){xy(`唤醒用户设置槽位失败:`,e)}}let t=null,n=null;try{let[e,r]=await Promise.all([a(()=>import(`/scripts/tauri/setting/setting-panel/settings-popup.js`),[],import.meta.url),a(()=>import(`/scripts/tauri/setting/setting-panel/popup-utils.js`),[],import.meta.url).catch(()=>null)]);if(typeof e?.openTauriTavernSettingsPopup!=`function`)throw Error(`未找到 TauriTavern 设置入口`);t=e.openTauriTavernSettingsPopup,typeof r?.runTaskOrPopup==`function`&&(n=r.runTaskOrPopup)}catch(t){let n=document.getElementById(`tauritavern_settings_button`);if(n instanceof HTMLElement&&n.isConnected){e=!0,g0=``,n.click();return}throw t}n?await n(()=>t()):await t()}finally{m0=!1,g0&&!e&&(h0=window.setTimeout(()=>{h0=0;let e=g0;if(g0=``,!e||m0)return;let t=document.getElementById(`user-settings-block`);if(t instanceof HTMLElement&&t.isConnected&&!(t.classList.contains(`openDrawer`)||t.classList.contains(`st-ws-hosted`))&&!document.querySelector(`dialog.tt-tauritavern-panel-popup[open]`))try{globalThis.__TAURITAVERN_PANEL_RUNTIME__?.setVisible?.(e,!1)}catch{}},600))}}function m3(){let e=!!f0;f0=null,p0=[],R&&(R.classList.remove(`is-open`),R.setAttribute(`aria-hidden`,`true`),R.innerHTML=``),c0?.classList.remove(`is-active`),l0?.classList.remove(`is-active`),e&&s6()}var G={hidden:!1,lastEl:null,lastScrollTop:0,dir:0,accum:0,suppressUntil:0};function h3(e,{suppressMs:t=0}={}){t>0&&(G.suppressUntil=Math.max(G.suppressUntil,performance.now()+t));let n=window.innerWidth<=768&&document.body.classList.contains(`st-shelf-open`)&&!L?.classList.contains(`is-mob-hub-open`)&&!f0,r=!!e&&n;G.hidden=r,L?.classList.toggle(`is-mob-rail-hidden`,r)}function g3(e=null,{suppressMs:t=180}={}){G.lastEl=e,G.lastScrollTop=Math.max(0,e?.scrollTop||0),G.dir=0,G.accum=0,h3(!1,{suppressMs:t})}function _3(e){if(!e||window.innerWidth>768||!document.body.classList.contains(`st-shelf-open`))return;if(L?.classList.contains(`is-mob-hub-open`)||f0){G.hidden&&h3(!1);return}let t=Math.max(0,e.scrollTop||0),n=Math.max(0,(e.scrollHeight||0)-(e.clientHeight||0));if(e!==G.lastEl){G.lastEl=e,G.lastScrollTop=t,G.dir=0,G.accum=0;return}if(performance.now()<G.suppressUntil){G.lastScrollTop=t,G.dir=0,G.accum=0;return}let r=t-G.lastScrollTop;if(G.lastScrollTop=t,Math.abs(r)<.5)return;if(t<=12||n>60&&n-t<=18){G.dir=0,G.accum=0,G.hidden&&h3(!1);return}let i=r>0?1:-1;i!==G.dir&&(G.dir=i,G.accum=0),G.accum+=Math.abs(r),i>0?!G.hidden&&t>=28&&G.accum>=22&&(G.accum=0,h3(!0)):!(n-t<=6)&&G.hidden&&G.accum>=14&&(G.accum=0,h3(!1))}function v3(e){if(!L)return;let t=!!e,n=L.classList.contains(`is-mob-hub-open`)!==t;t&&(m3(),h3(!1),S3()),L.classList.toggle(`is-mob-hub-open`,t),n&&s6(),t&&x4()}function y3(e){if(!R)return;let{tt:t,community:n}=o3(),r=e===`tt`?t:n;p0=r;let i=e===`tt`?`TauriTavern 工具`:`扩展快捷菜单`,a=e===`community`?`<div class="st-rm-mgr-bar">
                   <button type="button" class="st-rm-mgr-btn" data-rm-act="open-ext-manager" title="查看与管理已安装的第三方扩展">
                       <i class="fa-solid fa-cubes fa-fw" aria-hidden="true"></i>
                       <span>管理第三方扩展</span>
                   </button>
                   <button type="button" class="st-rm-mgr-install" data-rm-act="install-ext" title="安装新扩展" aria-label="安装新扩展">
                       <i class="fa-solid fa-cloud-arrow-down" aria-hidden="true"></i>
                   </button>
               </div>`:``;R.innerHTML=`
        <div class="st-rm-head">
            <span>${c(i)}</span>
        </div>
        ${a}
        <div class="st-rm-list">
            ${r.length===0?`<div class="st-rm-empty">${e===`community`?`暂无扩展快捷项`:`暂无可用项`}</div>`:r.map((e,t)=>`
                          <button type="button" class="st-rm-item" data-rm-idx="${t}" title="${c(e.label)}">
                              <i class="${c(e.icon)} fa-fw" aria-hidden="true"></i>
                              <span>${c(e.label)}</span>
                          </button>`).join(``)}
        </div>`,b3(e)}function b3(e){if(!R)return;let t=e===`tt`?c0:l0,n=window.innerWidth||390,r=window.innerHeight||780,i=n<=768,a=t?t.getBoundingClientRect():null;R.style.removeProperty(`top`),R.style.removeProperty(`bottom`),R.style.removeProperty(`left`),R.style.removeProperty(`right`),R.style.removeProperty(`max-height`);let o=Math.min(260,n-16),s=i?Math.max(74,Math.round(r-(L?L.getBoundingClientRect().top:r-66)+8)):14,c=i?Math.min(Math.round(r*.64),420,Math.max(140,r-s-12)):Math.min(Math.round(r*.64),420,Math.max(140,r-24));R.style.maxHeight=`${c}px`;let l=R.getBoundingClientRect(),u=Math.max(184,Math.min(o,Math.ceil(l.width||216))),d=Math.min(c,Math.ceil(l.height||220));if(i){if(R.style.bottom=`${s}px`,a&&(a.width>0||a.height>0)){let e=a.left+a.width/2-u/2,t=Math.max(8,Math.min(n-u-8,Math.round(e)));R.style.left=`${t}px`}else R.style.right=`8px`}else{let e=parseFloat(getComputedStyle(document.body).getPropertyValue(`--st-rail-w`))||64,t=Math.max(8,Math.min(n-u-8,Math.round(e+8)));if(R.style.left=`${t}px`,a&&(a.width>0||a.height>0)){let e=Math.max(12,r-d-12),t=Math.round(r-a.bottom),n=Math.max(12,Math.min(e,t));R.style.bottom=`${n}px`}else R.style.bottom=`14px`}}function x3(e){f0===e?m3():(v3(!1),h3(!1),f0=e,s6(),R?.classList.add(`is-open`),R?.setAttribute(`aria-hidden`,`false`),y3(e))}function S3(){let e=document.getElementById(`top-settings-holder`);if(e)for(let t of e.querySelectorAll(`:scope > .drawer`)){let e=t.querySelector(`:scope > .drawer-toggle`);if(!d(e))continue;if(_1[t.id]){e.dataset.btuLabel=_1[t.id],e.dataset.btuLabelFull=v1[t.id]||_1[t.id];continue}let n=e.querySelector(`.drawer-icon`),r=String(n?.getAttribute(`title`)||e.getAttribute(`title`)||n?.getAttribute(`aria-label`)||t.id||`插件`).replace(/[\r\n].*$/,``).trim();e.dataset.btuLabel=r?r.slice(0,5):`插件`,e.dataset.btuLabelFull=r?r.slice(0,22):`扩展插件`}}function C3(e=j()){L&&(L.dataset.mobHubLayout=e.mobHubLayout===`list`?`list`:`grid`)}function w3(e){let t=e.target;l(t)&&(tv&&!V?.contains(t)&&!E0?.contains(t)&&(n6(),yy=performance.now()+360),f0&&(R?.contains(t)||c0?.contains(t)||l0?.contains(t)||m3()),L?.classList.contains(`is-mob-hub-open`)&&(L.contains(t)||v3(!1)))}function T3(e){let t=e.querySelector(`:scope > .drawer-toggle`),n=t?.querySelector(`.drawer-icon`),r=ws.has(e.id),i=bt.get(e.id),a=i?.shortLabel||t?.dataset?.btuLabelFull||t?.dataset?.btuLabel||String(n?.getAttribute(`title`)||t?.getAttribute(`title`)||`扩展插件`).trim().slice(0,14)||`扩展插件`,o=i?.icon||`fa-solid fa-puzzle-piece`;if(!r&&n){let e=[...n.classList].filter(e=>e.startsWith(`fa`)&&e!==`drawer-icon`&&e!==`openIcon`&&e!==`closedIcon`&&e!==`redOverlayGlow`);e.length>0&&(o=e.join(` `))}return{isCore:r,label:a,iconClass:o}}function E3(e=j()){let t=Ct(e.readSetOrder),n=e.readSetFoldEnabled!==!1,r=new Set(n?wt(e.readSetFolded):[]),i=e.showWorkspaceFavorites!==!1,a=new Map;t.forEach((e,t)=>a.set(e,(t+1)*10));let o=0,s=[];if(x0){let e=a.get(`favorites`)??10,t=i&&r.has(`favorites`);x0.style.setProperty(`--btu-read-order`,String(e)),x0.classList.toggle(`st-btu-folded`,t),x0.classList.remove(`is-visual-last`),i&&!t&&s.push({el:x0,order:e}),t&&(o+=1)}if(S0){let e=a.get(`st-ui-settings`)??70,t=r.has(`st-ui-settings`);S0.style.setProperty(`--btu-read-order`,String(e)),S0.classList.toggle(`st-btu-folded`,t),S0.classList.remove(`is-visual-last`),t||s.push({el:S0,order:e}),t&&(o+=1)}let c=document.getElementById(`top-settings-holder`),l=0;if(c){for(let e of c.querySelectorAll(`:scope > .drawer`))if(d(e)){if(e.classList.remove(`is-visual-last`),ws.has(e.id)){let t=a.get(e.id)??200,n=r.has(e.id);e.style.setProperty(`--btu-read-order`,String(t)),e.classList.toggle(`st-btu-folded`,n),e.classList.remove(`st-btu-3p`),n||s.push({el:e,order:t}),n&&(o+=1)}else{l+=1;let t=500+l*10,r=n;e.style.setProperty(`--btu-read-order`,String(t)),e.classList.add(`st-btu-3p`),e.classList.toggle(`st-btu-folded`,r),r||s.push({el:e,order:t}),r&&(o+=1)}}}s.length>0&&(s.sort((e,t)=>e.order-t.order),s[s.length-1].el.classList.add(`is-visual-last`)),E0&&(E0.hidden=!(H||o>0)),ev&&(ev.hidden=!H||s.length===0),t6(e),tv&&i6()}function e6(e=j(),t=window.innerWidth||390){return t<=768?!!e.mobReadSettingsExpanded:e.pcReadSettingsExpanded!==!1}function t6(e=j(),{scrollReveal:t=!1}={}){if(!B)return;if(!H){B.classList.remove(`is-set-collapsed`);return}let n=e6(e);if(B.classList.toggle(`is-set-collapsed`,!n),ev){let e=n?`收起设置项`:`展开设置项`;ev.title=e,ev.setAttribute(`aria-label`,e),ev.setAttribute(`aria-expanded`,n?`true`:`false`)}!n&&v0?v0.scrollLeft=0:t&&n&&v0&&window.innerWidth<=768&&requestAnimationFrame(()=>{if(!v0)return;let e=v0.querySelector(`.st-rr-group-sep`);if(d(e)&&v0.scrollWidth>v0.clientWidth+4){let t=Math.max(0,e.offsetLeft-52);v0.scrollTo({left:t,behavior:`smooth`})}})}function n6(){tv=!1,nv=[],V&&(V.classList.remove(`is-open`),V.setAttribute(`aria-hidden`,`true`),V.innerHTML=``),E0?.classList.remove(`is-active`),B?.classList.remove(`is-more-open`),cb()}function r6(){if(!V||!E0)return;let e=window.innerWidth||390,t=window.innerHeight||780,n=e<=768,r=E0.getBoundingClientRect(),i=H?B?.querySelector(`.st-rr-panel`)?.getBoundingClientRect():null;V.style.removeProperty(`top`),V.style.removeProperty(`bottom`),V.style.removeProperty(`left`),V.style.removeProperty(`right`),V.style.removeProperty(`max-height`);let a=n?Math.min(e-16,380):Math.min(348,e-16),o=Math.min(Math.round(t*.72),520,Math.max(160,t-20));V.style.width=`${a}px`,V.style.maxHeight=`${o}px`;let s=Math.min(o,Math.ceil(V.getBoundingClientRect().height||260));if(H){let c=Math.max(8,Math.round((i?.bottom||r.bottom)+6)),l=Math.max(140,t-c-10),u=Math.min(o,l),d=Math.max(8,Math.min(t-Math.min(s,u)-10,c)),f;V.style.top=`${d}px`,V.style.maxHeight=`${u}px`,f=n?Math.max(8,Math.round((e-a)/2)):r.left+a<=e-12?Math.max(10,Math.round(r.left)):Math.max(10,Math.min(e-a-10,Math.round(r.right-a))),V.style.left=`${f}px`;return}let c=r.left>e/2?Math.round(r.left-a-8):Math.round(r.right+8);(c<8||c+a>e-8)&&(c=Math.max(8,Math.min(e-a-8,Math.round(r.right-a)))),V.style.left=`${c}px`;let l=r.top>t*.52?Math.round(r.bottom-s):Math.round(r.top),u=Math.max(10,Math.min(t-s-12,l));V.style.top=`${u}px`}function i6(){if(!V)return;let e=j(),t=Ct(e.readSetOrder),n=e.readSetFoldEnabled!==!1,r=new Set(n?wt(e.readSetFolded):[]),i=e.showWorkspaceFavorites!==!1,a=nf(),o=[],s=[];for(let e of t){if(e===`favorites`&&!i)continue;let t=bt.get(e);if(!t)continue;let n=r.has(e),c=e===`favorites`&&a===`st-ws-favorites`||e===`WI-SP-button`&&(a===`worldinfo`||a===`WI-SP-button`)||e===a,l={kind:`core`,id:e,label:t.shortLabel,fullLabel:t.label,icon:t.icon,isActive:c,isFolded:n};n?s.push(l):o.push(l)}let l=[],u=document.getElementById(`top-settings-holder`);if(u)for(let e of u.querySelectorAll(`:scope > .drawer`)){if(!d(e)||ws.has(e.id))continue;let t=T3(e);l.push({kind:`3p`,drawer:e,label:t.label,fullLabel:t.label,icon:t.iconClass,isActive:!!e.querySelector(`:scope > .drawer-content.openDrawer`),isFolded:n})}nv=[...o,...s,...l];let f=(e,t)=>`
        <button type="button" class="st-rmore-tile${e.isActive?` is-active`:``}${e.isFolded?` is-folded`:``}" data-rmore-idx="${t}"${e.kind===`core`?` data-rmore-mod="${c(e.id)}"`:``} title="${c(e.fullLabel)}">
            <span class="st-rmore-ico-wrap">
                <i class="${c(e.icon)}" aria-hidden="true"></i>
            </span>
            <span>${c(e.label)}</span>
        </button>`,p=o.length>0?`<div class="st-rmore-sec">
                   <div class="st-rmore-sec-head">
                       <span class="st-rmore-sec-title">${s.length>0?`主栏设置`:`全部设置`}</span>
                       <span class="st-rmore-sec-cnt">${o.length}</span>
                   </div>
                   <div class="st-rmore-grid">${o.map((e,t)=>f(e,t)).join(``)}</div>
               </div>`:``,m=o.length,h=s.length>0?`<div class="st-rmore-sec is-hidden-sec">
                   <div class="st-rmore-sec-head">
                       <span class="st-rmore-sec-title">已隐藏设置</span>
                       <span class="st-rmore-sec-cnt">${s.length}</span>
                   </div>
                   <div class="st-rmore-grid">${s.map((e,t)=>f(e,m+t)).join(``)}</div>
               </div>`:``,g=m+s.length,_=l.length>0?`<div class="st-rmore-sec">
                   <div class="st-rmore-sec-head">
                       <span class="st-rmore-sec-title">扩展入口</span>
                       <span class="st-rmore-sec-cnt">${l.length}</span>
                   </div>
                   <div class="st-rmore-grid">${l.map((e,t)=>f(e,g+t)).join(``)}</div>
               </div>`:``;V.innerHTML=`
        <div class="st-rmore-head">
            <span class="st-rmore-title">全部设置</span>
            <button type="button" class="st-rmore-close" data-rmore-act="close-more" title="关闭" aria-label="关闭">
                <i class="fa-solid fa-xmark" aria-hidden="true"></i>
            </button>
        </div>
        <div class="st-rmore-body">
            ${p}
            ${h}
            ${_}
        </div>
        <div class="st-rmore-foot">
            <button type="button" class="st-rmore-config" data-rmore-act="open-layout-settings">
                <i class="fa-solid fa-sliders" aria-hidden="true"></i>
                <span>自定义顺序与显示</span>
            </button>
        </div>`,r6(),g4()}function a6(){tv?n6():(c6(),tv=!0,sb(),E0?.classList.add(`is-active`),B?.classList.add(`is-more-open`),V?.classList.add(`is-open`),V?.setAttribute(`aria-hidden`,`false`),i6())}function o6(e=sc()){let t=j().showWorkspaceFavorites!==!1;if(a0){a0.hidden=!t;let n=a0.querySelector(`.st-rail-fav-cnt`);n&&(n.textContent=e>0?String(e):``,n.hidden=e<=0)}x0&&(x0.hidden=!t)}function s6(e=nf()){let t=document.body.classList.contains(`st-shelf-open`),n=!!L?.classList.contains(`is-mob-hub-open`),r=!!(f0||n);if(o0&&o0.classList.toggle(`is-active`,t&&!e&&!r),a0&&a0.classList.toggle(`is-active`,e===`st-ws-favorites`&&!r),x0&&x0.classList.toggle(`is-active`,e===Cs),u0&&u0.classList.toggle(`is-active`,e===`st-ui-settings`&&!r),S0&&S0.classList.toggle(`is-active`,e===`st-ui-settings`),s0){let t=!!(e&&e!==`st-ui-settings`);s0.classList.toggle(`has-active-mod`,t),s0.classList.toggle(`is-active`,n||t&&!f0)}c0?.classList.toggle(`is-active`,f0===`tt`),l0?.classList.toggle(`is-active`,f0===`community`),h3(!1);let i=document.getElementById(`top-settings-holder`);if(i){for(let t of i.querySelectorAll(`:scope > .drawer`)){if(!ws.has(t.id))continue;let n=t.querySelector(`:scope > .drawer-toggle .drawer-icon`);if(!n)continue;let r=t.id===`WI-SP-button`&&(e===`worldinfo`||e===`WI-SP-button`)||t.id===e;n.classList.toggle(`openIcon`,r),n.classList.toggle(`closedIcon`,!r)}x4()}}function c6(){let e=document.getElementById(`top-settings-holder`);if(!e)return!1;let t=!1;for(let n of e.querySelectorAll(`:scope > .drawer`)){if(ws.has(n.id))continue;let e=n.querySelector(`:scope > .drawer-content.openDrawer`);d(e)&&(e.classList.remove(`openDrawer`),e.classList.add(`closedDrawer`),e.style.removeProperty(`display`),t=!0);let r=n.querySelector(`:scope > .drawer-toggle .drawer-icon.openIcon`);r&&(r.classList.remove(`openIcon`),r.classList.add(`closedIcon`))}return t}function l6(){Ed()}function u6(e){if(!d(e)||!e.isConnected)return!1;try{let t=getComputedStyle(e);if(t.display===`none`||t.visibility===`hidden`)return!1;let n=e.getBoundingClientRect();return n.width>0&&n.height>0}catch{return!1}}function d6(e){for(let t of e.querySelectorAll(`button[aria-label*="close" i], button[aria-label*="关闭"], [title*="关闭"], [title*="close" i], [data-action="close"], [data-dismiss="modal"], .modal-close, .popup-close, .dialog-close, .close-btn, .close-button, button[class*="close" i]`))if(d(t)&&u6(t))return t;for(let t of e.querySelectorAll(`.fa-xmark, .fa-times, .fa-close`)){let n=t.closest(`button, [role="button"], .menu_button, span, div`);if(d(n)&&n!==e&&u6(n)){let e=n.getBoundingClientRect();if(e.width<=64&&e.height<=64)return n}}return null}function f6(e){if(!d(e)||typeof MutationObserver!=`function`)return;S1.get(e)?.disconnect();let t=new MutationObserver(()=>{e.isConnected?(e.style.display===`none`&&e.style.removeProperty(`display`),t.disconnect(),S1.delete(e)):(t.disconnect(),S1.delete(e))});t.observe(e,{attributes:!0,attributeFilter:[`class`]}),S1.set(e,t)}var p6=[[`dialogue_popup`,`dialogue_popup_cancel`],[`select_chat_popup`,`select_chat_cross`],[`character_popup`,`character_cross`],[`logprobsViewer`,`logprobsViewerClose`]],m6=[`shadow_popup`,`shadow_select_chat_popup`,`shadow_character_popup`,`options`,`extensionsMenu`,`character_context_menu`],h6=new Set([...p6.map(([e])=>e),...m6]);function g6(e){return d(e)?`${e.id?`${e.id}:`:``}${String(e.textContent||``).trim().slice(0,64)}`:``}function _6(){let e=window.innerWidth||1,t=window.innerHeight||1,n=[document.body,document.getElementById(`sheld`)].filter(Boolean),r=[];for(let i of n)for(let n of[...i.children]){if(!d(n)||x1.has(n.tagName)||y1.has(n.id)||b1.has(n.id)||n.dataset.btuFloatManaged===`1`)continue;let i;try{i=getComputedStyle(n)}catch{continue}if(i.display===`none`||i.visibility===`hidden`||i.pointerEvents===`none`)continue;let a=n.getBoundingClientRect();if(a.width<20||a.height<20)continue;let o=a.width>=e*.72&&a.height>=t*.72;if(!(i.position===`fixed`||i.position===`absolute`&&o))continue;let s=`${n.id||``} ${typeof n.className==`string`?n.className:``}`,c=n.getAttribute(`role`)===`dialog`||n.getAttribute(`aria-modal`)===`true`||/(modal|backdrop|overlay|popup|dialog|mask|lightbox|settings[-_]?panel|drawer)/i.test(s)&&a.width>=200&&a.height>=150;(o||c)&&r.push({el:n,coversViewport:o})}return r}function v6(){let e=new Map;for(let t of document.querySelectorAll(`dialog[open]`))d(t)&&!y1.has(t.id)&&e.set(t,g6(t));for(let t of h6){let n=document.getElementById(t);d(n)&&u6(n)&&e.set(n,g6(n))}for(let t of document.querySelectorAll(`#movingDivs .floating_panel_close`)){if(!d(t)||!u6(t))continue;let n=t.closest(`#movingDivs > *`)||t;d(n)&&!e.has(n)&&e.set(n,g6(n))}for(let{el:t}of _6())e.has(t)||e.set(t,g6(t));return e}function y6({onlySnapshots:e=null}={}){let t=e instanceof Map,n=t?null:v6(),r=n=>t?!d(n)||!e.has(n)?!1:!h6.has(n.id)||e.get(n)===g6(n):!0;v3(!1),m3(),c6();for(let e of[...document.querySelectorAll(`dialog[open]`)])if(!y1.has(e.id)&&r(e))try{let t=e.querySelector(`.popup-button-close, .popup-button-cancel`);d(t)&&u6(t)?t.click():typeof e.close==`function`&&e.close()}catch{}for(let[e,t]of p6){let n=document.getElementById(e);if(n&&u6(n)&&r(n)){let e=document.getElementById(t);if(d(e)&&u6(e))try{e.click()}catch{}}}for(let e of m6){let t=document.getElementById(e);t&&u6(t)&&r(t)&&(t.style.display=`none`)}for(let e of[...document.querySelectorAll(`#movingDivs .floating_panel_close`)])if(d(e)&&u6(e)&&r(e.closest(`#movingDivs > *`)||e))try{e.click()}catch{}let i=_6().filter(({el:e})=>r(e));if(i.length>0)try{document.dispatchEvent(new KeyboardEvent(`keydown`,{key:`Escape`,code:`Escape`,keyCode:27,bubbles:!0,cancelable:!0}))}catch{}for(let{el:e,coversViewport:t}of i){if(!u6(e))continue;let n=d6(e);if(n)try{n.click()}catch{}if(u6(e))try{e.dispatchEvent(new KeyboardEvent(`keydown`,{key:`Escape`,code:`Escape`,keyCode:27,bubbles:!0,cancelable:!0}))}catch{}if(u6(e)&&t)try{e.dispatchEvent(new MouseEvent(`click`,{bubbles:!0,cancelable:!0}))}catch{}u6(e)&&(e.classList.remove(`open`,`is-open`,`show`,`active`,`visible`,`modal-open`),u6(e)&&(e.style.display=`none`,f6(e)))}if(!(t&&([...document.querySelectorAll(`dialog[open]`)].some(t=>!y1.has(t.id)&&!e.has(t))||p6.some(([e])=>{let t=document.getElementById(e);return t&&u6(t)&&!r(t)})))){document.body.classList.remove(`modal-open`,`no-scroll`,`overflow-hidden`),document.body.style.overflow===`hidden`&&document.body.style.removeProperty(`overflow`),document.documentElement.style.overflow===`hidden`&&document.documentElement.style.removeProperty(`overflow`);let e=document.getElementById(`sheld`);e instanceof HTMLElement&&(e.hasAttribute(`inert`)&&e.removeAttribute(`inert`),e.style.pointerEvents===`none`&&e.style.removeProperty(`pointer-events`))}if(n){for(let e of[...n.keys()])h6.has(e.id)&&!u6(e)&&n.delete(e);return n}return null}function b6(){return tv?(n6(),!0):f0?(m3(),!0):L?.classList.contains(`is-mob-hub-open`)?(v3(!1),!0):!1}function x6(e=j(),t=window.innerWidth||390){let n=t>768,r=n?e.pcReadLayoutMode===`single`?`single`:`dual`:e.mobReadLayoutMode===`dual`?`dual`:`single`,i=n?e.pcReadAutoHide!==!1:e.mobReadAutoHide!==!1,a=n?e.pcReadScrollUpReveal!==!1:e.mobReadScrollUpReveal!==!1,o=n?e.pcReadIdleHideSec:e.mobReadIdleHideSec,s=Number.isFinite(Number(o))?Math.max(0,Math.round(Number(o))):5;return{isPcViewport:n,isSingle:r===`single`,pos:`reader`,autoHide:i,scrollUpReveal:a,idleHideSec:s}}function S6(e=j(),{compact:t=!1,isPcViewport:n=!1}={}){let r=x6(e,n?1024:390),i=[e.readSetFoldEnabled===!1?`0`:`1`,e.showWorkspaceFavorites===!1?`0`:`1`,(e.readSetOrder||[]).join(`,`),(e.readSetFolded||[]).join(`,`)].join(`/`);return r.isSingle?[n?`pc-single`:`mob-single`,r.pos,r.autoHide?`1`:`0`,r.scrollUpReveal?`1`:`0`,String(r.idleHideSec),e.readBlankTapMode||`single`,e.readExitTwoStep===!1?`0`:`1`,n?e.pcReadSettingsExpanded===!1?`0`:`1`:e.mobReadSettingsExpanded?`1`:`0`,i].join(`|`):t?n?[`pc-edge`,e.mobReadTabSide,e.mobReadTabOffset,e.pcReadNavDir,e.pcReadNavV,e.pcReadNavH,e.pcReadSetDir,e.pcReadSetV,e.pcReadSetH,i].join(`|`):[`mob`,e.mobReadTabSide,e.mobReadTabOffset,e.mobReadNavDir,e.mobReadNavV,e.mobReadNavH,e.mobReadSetDir,e.mobReadSetV,e.mobReadSetH,i].join(`|`):[`pc`,e.pcReadNavDir,e.pcReadNavV,e.pcReadNavH,e.pcReadSetDir,e.pcReadSetV,e.pcReadSetH,i].join(`|`)}function C6(e,t){let n=e&&e.width>=120?e.left:Math.round(t*.2),r=e&&e.width>=120?e.right:Math.round(t*.8),i=Math.max(120,r-n),a=document.getElementById(`send_form`)?.getBoundingClientRect?.(),o=a&&a.width>=Math.max(200,i*.6)&&a.left>=n-2&&a.right<=r+2;return{sheldLeft:n,sheldRight:r,barLeft:o?a.left:n,barRight:o?a.right:r}}function w6(e=null){let t;if(e)t=e;else{let e=Math.max(260,window.innerWidth||document.documentElement.clientWidth||390),n=Math.max(320,window.innerHeight||document.documentElement.clientHeight||780),r=0,i=0;if(z)try{let e=getComputedStyle(z),t=Number.parseFloat(e.scrollMarginTop),n=Number.parseFloat(e.scrollMarginBottom);Number.isFinite(t)&&(r=Math.max(0,t)),Number.isFinite(n)&&(i=Math.max(0,n))}catch{}let a=document.getElementById(`form_sheld`)?.getBoundingClientRect(),o=a&&a.height>0&&a.top>120?a.top:n-i,{sheldLeft:s,sheldRight:c,barLeft:l,barRight:u}=C6(document.getElementById(`sheld`)?.getBoundingClientRect(),e);t={width:e,height:n,topInset:r,bottomInset:i,formTop:o,sheldLeft:s,sheldRight:c,barLeft:l,barRight:u}}let n=document.getElementById(`top-settings-holder`),r=n?[...n.querySelectorAll(`:scope > .drawer`)].filter(e=>!e.classList.contains(`st-btu-folded`)).length:6,i=(x0&&!x0.hidden&&!x0.classList.contains(`st-btu-folded`)?1:0)+(S0&&!S0.classList.contains(`st-btu-folded`)?1:0)+(C0&&!C0.hidden?1:0)+(E0&&!E0.hidden?1:0),a=Math.max(3,r+i),o=z?.querySelectorAll(`.st-rl-btn`).length||5,s=W?o:Math.max(3,o-1);return{viewport:t,measures:{navCount:s,setCount:a,usePcBars:t.width>768}}}function T6(){if(z){delete z.dataset.dir,delete z.dataset.edgeSide;for(let e of[`--st-rl-left`,`--st-rl-right`,`--st-rl-top`,`--st-rl-bottom`,`--st-rl-max-w`,`--st-rl-max-h`])z.style.removeProperty(e)}if(B){delete B.dataset.dir,delete B.dataset.singlePos;for(let e of[`--st-rr-left`,`--st-rr-right`,`--st-rr-top`,`--st-rr-bottom`,`--st-rr-max-w`,`--st-rr-max-h`])B.style.removeProperty(e)}}function E6(e,t,n,{isEar:r=!1,vw:i=window.innerWidth,vh:a=window.innerHeight,anchorRightVertical:o=!0}={}){if(!e||!n)return;if(r){let r=n.side===`right`,i=n.side===`bottom`,o=Math.max(0,Math.round(a-(n.y+n.h)));e.style.setProperty(`--${t}-left`,r?`auto`:`${n.x}px`),e.style.setProperty(`--${t}-right`,r?`0px`:`auto`),e.style.setProperty(`--${t}-top`,i?`auto`:`${n.y}px`),e.style.setProperty(`--${t}-bottom`,i?`${o}px`:`auto`);return}let s=n.dir===`horizontal`&&n.hAlign===`right`||o&&n.dir===`vertical`&&n.hAlign===`right`,c=n.v===`bottom`,l=Math.max(8,Math.round(i-(n.x+n.w))),u=Math.max(10,Math.round(a-(n.y+n.h)));e.style.setProperty(`--${t}-left`,s?`auto`:`${n.x}px`),e.style.setProperty(`--${t}-right`,s?`${l}px`:`auto`),e.style.setProperty(`--${t}-top`,c?`auto`:`${n.y}px`),e.style.setProperty(`--${t}-bottom`,c?`${u}px`:`auto`),e.style.setProperty(`--${t}-max-w`,`${n.maxW}px`),e.style.setProperty(`--${t}-max-h`,`${n.maxH}px`)}function eb(){if(!y0&&!b0)return;let e=m(),t=`角色详情`,n=``,r=`fa-regular fa-id-card`;if(e?.groupId&&Array.isArray(e.groups)){let i=e.groups.find(t=>String(t?.id)===String(e.groupId));t=i?.name||`群聊`,i?.avatar_url&&(n=i.avatar_url),r=`fa-solid fa-users`}else if(e?.characterId!==void 0&&e?.characters?.[e.characterId]){let i=e.characters[e.characterId];t=i?.name||`角色详情`,n=b(i),r=`fa-regular fa-id-card`}else t=`临时聊天`,r=`fa-regular fa-comment-dots`;let i=y0?.closest(`.st-rr-char-chip`)||b0?.closest(`.st-rr-char-chip`);if(i&&(i.title=`${t} · 角色详情与存档`,i.setAttribute(`aria-label`,`${t} 详情`)),y0){if(n)y0.dataset.src!==n&&(y0.dataset.src=n,y0.src=n),y0.hidden=!1,b0&&(b0.hidden=!0);else if(y0.hidden=!0,delete y0.dataset.src,y0.removeAttribute(`src`),b0){b0.hidden=!1;let e=b0.querySelector(`i`);e&&(e.className=r)}}}function tb(e){if(!z||!B)return;let{width:t,height:n,topInset:r,formTop:i,sheldLeft:a,sheldRight:o}=e,s=Number.isFinite(e.barLeft)?e.barLeft:a,c=Number.isFinite(e.barRight)?e.barRight:o,l=t<=768,u=l?Math.max(0,r):0,d=Math.max(0,Math.round(n-i));delete z.dataset.dir,delete z.dataset.edgeSide,delete B.dataset.dir,B.dataset.singlePos=`reader`;let f=8;if(l)B.dataset.aligned=`full`,B.style.setProperty(`--st-rr-left`,`0px`),B.style.setProperty(`--st-rr-right`,`0px`),B.style.setProperty(`--st-rr-top`,`0px`),B.style.setProperty(`--st-rr-width`,`100%`),B.style.setProperty(`--st-rr-max-w`,`100vw`),B.style.setProperty(`--st-rr-max-h`,`${48+u}px`);else{f=Math.max(8,Math.round(s)+8);let e=Math.max(280,Math.min(t-f-8,Math.round(c-s)-16));B.dataset.aligned=`sheld`,B.style.setProperty(`--st-rr-left`,`${f}px`),B.style.setProperty(`--st-rr-right`,`auto`),B.style.setProperty(`--st-rr-top`,`8px`),B.style.setProperty(`--st-rr-width`,`auto`),B.style.setProperty(`--st-rr-max-w`,`${e}px`),B.style.setProperty(`--st-rr-max-h`,`58px`)}B.style.setProperty(`--st-rr-bottom`,`auto`);let p=l?6:f+10,m=l?u+4:16;if(z.style.setProperty(`--st-rl-left`,`${p}px`),z.style.setProperty(`--st-rl-right`,`auto`),z.style.setProperty(`--st-rl-top`,`${m}px`),z.style.setProperty(`--st-rl-bottom`,`auto`),_0){let e=t-o;!l&&e>=54?(_0.style.setProperty(`--st-rj-left`,`${Math.round(o+10)}px`),_0.style.setProperty(`--st-rj-right`,`auto`),_0.dataset.side=`outer`):(_0.style.setProperty(`--st-rj-left`,`auto`),_0.style.setProperty(`--st-rj-right`,`10px`),_0.dataset.side=`inner`),_0.style.setProperty(`--st-rj-bottom`,`${d+10}px`)}}function nb(e=j(),t=null){if(!z||!B){T6();return}let{viewport:n,measures:r}=w6(t);if(H){tb(n),tv&&r6();return}if(delete B.dataset.singlePos,!W){let t=on(e,n,r);delete z.dataset.edgeSide,z.dataset.dir=t.nav.dir,B.dataset.dir=t.set.dir,E6(z,`st-rl`,t.nav,{isEar:!1,vw:n.width,vh:n.height,anchorRightVertical:!1}),E6(B,`st-rr`,t.set,{isEar:!1,vw:n.width,vh:n.height,anchorRightVertical:!1}),z.style.setProperty(`--st-read-left-x`,`${t.nav.x}px`),B.style.setProperty(`--st-read-right-x`,`${t.set.x}px`),tv&&r6();return}let i=an(e,n,r);z.dataset.edgeSide=i.ear.side,py?(delete z.dataset.dir,E6(z,`st-rl`,i.ear,{isEar:!0,vw:n.width,vh:n.height})):(z.dataset.dir=i.nav.dir,E6(z,`st-rl`,i.nav,{isEar:!1,vw:n.width,vh:n.height,anchorRightVertical:!0})),B.dataset.dir=i.set.dir,E6(B,`st-rr`,i.set,{isEar:!1,vw:n.width,vh:n.height,anchorRightVertical:!0}),tv&&r6()}function rb(){clearTimeout(gy),z?.classList.remove(`is-idle`),(H&&U||W&&py)&&(gy=window.setTimeout(()=>{(H&&U||W&&py)&&z?.classList.add(`is-idle`)},2400))}function ib(){if(!_0)return;let e=H&&!U;_0.classList.toggle(`is-show`,e)}function ab(){ly&&(clearTimeout(ly),ly=0),uy&&dy&&uy.removeEventListener(`animationend`,dy),dy=uy=null,B&&(B.classList.remove(`is-expanding`),B.style.removeProperty(`--st-rr-anim-w`),B.style.removeProperty(`--st-rr-dock-w`))}function ob(){if(!H||U||!B||window.matchMedia?.(`(prefers-reduced-motion: reduce)`)?.matches)return;let e=B.querySelector(`.st-rr-panel`),t=B.querySelector(`.st-rr-dock-row`);if(!e||!t||B.querySelector(`.drawer-content.openDrawer`))return;ab();let n=Math.ceil(e.getBoundingClientRect().width),r=Math.ceil(t.getBoundingClientRect().width);n<=48||r<=44||(B.style.setProperty(`--st-rr-anim-w`,`${n}px`),B.style.setProperty(`--st-rr-dock-w`,`${r}px`),e.offsetWidth,B.classList.add(`is-expanding`),uy=e,dy=t=>{t&&t.target!==e||ab()},e.addEventListener(`animationend`,dy),ly=window.setTimeout(ab,340))}function sb(){ny&&(clearTimeout(ny),ny=0)}function cb(){if(sb(),!H||U||ey<=0||ry||tv)return;let e=document.body.classList;e.contains(`st-shelf-open`)||e.contains(`st-ws-open`)||e.contains(`st-modal-open`)||B?.querySelector(`.drawer-content.openDrawer`)||(ny=window.setTimeout(()=>{if(ny=0,!H||U||ey<=0||ry||tv)return;let e=document.body.classList;e.contains(`st-shelf-open`)||e.contains(`st-ws-open`)||e.contains(`st-modal-open`)||B?.querySelector(`.drawer-content.openDrawer`)||db(!0)},ey*1e3))}function lb(){if(!H||U||ey<=0)return;let e=performance.now();e-iy<250||(iy=e,cb())}function ub(e=null){if(z&&B){if(document.body.classList.toggle(`st-read-single-mode`,H),document.body.classList.toggle(`st-read-edge-mode`,!H&&W),H){let t=!Tv&&ey<=0&&!U,n=Tv||ey>0;document.body.classList.remove(`st-read-edge-collapsed`),document.body.classList.toggle(`st-read-single-collapsed`,U),document.body.classList.toggle(`st-read-top-pinned`,t),document.body.classList.toggle(`st-read-top-overlay`,n),z.classList.toggle(`is-collapsed`,U),z.classList.remove(`is-guided`),B.classList.toggle(`is-collapsed`,U),U?(ab(),n6(),sb()):cb(),eb(),nb(j(),e),ib(),rb(),U||(u1(),x4())}else sb(),ab(),ib(),document.body.classList.remove(`st-read-single-collapsed`,`st-read-top-pinned`,`st-read-top-overlay`),W?(document.body.classList.toggle(`st-read-edge-collapsed`,py),z.classList.toggle(`is-collapsed`,py),B.classList.toggle(`is-collapsed`,py),py&&n6(),nb(),rb(),py||(u1(),x4())):(clearTimeout(gy),document.body.classList.remove(`st-read-edge-collapsed`),z.classList.remove(`is-collapsed`,`is-idle`,`is-guided`),B.classList.remove(`is-collapsed`),nb(),vy===`mob`&&_b(!1),u1())}}function db(e){if(!H)return;let t=!!e;U!==t&&(ty=performance.now(),cy=sy=0,U=t,ub(),t||ob())}function fb(e){H?db(e):W&&(py=!!e,ub())}function pb(){if(!ay)return;let e=ay.scrollTop,t=e-oy;if(oy=e,!H||tv||!Tv&&!Ev)return;let n=document.body.classList;n.contains(`st-shelf-open`)||n.contains(`st-ws-open`)||n.contains(`st-modal-open`)||(performance.now()-ty<360?cy=sy=0:t>0?(cy=0,Tv&&!U&&(sy+=t)>=44&&e>20&&(sy=0,db(!0))):t<0&&(sy=0,Ev&&U&&(cy+=-t)>=48&&(cy=0,db(!1))))}function mb(e){if(!ay||!H||!Ev||!U||e.touches?.length!==1){fy.active=!1;return}let t=e.touches[0];fy.active=!0,fy.startX=t.clientX,fy.startY=t.clientY;let n=Math.max(0,ay.scrollHeight-ay.clientHeight);fy.startAtBottom=n<=8||ay.scrollTop>=n-10,fy.startAtTop=ay.scrollTop<=6}function hb(e){if(!fy.active||(fy.active=!1,!H||!Ev||!U||tv)||performance.now()-ty<360)return;let t=document.body.classList;if(t.contains(`st-shelf-open`)||t.contains(`st-ws-open`)||t.contains(`st-modal-open`))return;let n=e.changedTouches?.[0];if(!n)return;let r=n.clientX-fy.startX,i=n.clientY-fy.startY;Math.abs(i)<52||Math.abs(i)<Math.abs(r)*1.4||(i<-52&&fy.startAtBottom||i>52&&fy.startAtTop)&&db(!1)}function gb(){let e=document.getElementById(`chat`);e!==ay&&(ay?.removeEventListener(`scroll`,pb),ay?.removeEventListener(`touchstart`,mb),ay?.removeEventListener(`touchend`,hb),ay=e instanceof HTMLElement?e:null)&&(oy=ay.scrollTop,cy=sy=0,ay.addEventListener(`scroll`,pb,{passive:!0}),ay.addEventListener(`touchstart`,mb,{passive:!0}),ay.addEventListener(`touchend`,hb,{passive:!0}))}function _b(e=!0){clearTimeout(_y);let t=vy||(W?`mob`:`pc`);if(vy=null,rv&&rv.classList.remove(`is-show`),z?.classList.remove(`is-guided`),e)try{localStorage.setItem(t===`mob`?p1:h1,`1`)}catch{}}function vb(){if(!rv||document.body.classList.contains(`st-shelf-open`))return;let e=H?`single`:W?`mob`:`pc`,t=!1;try{t=e===`mob`||e===`single`?localStorage.getItem(p1)===`1`||localStorage.getItem(m1)===`1`:localStorage.getItem(h1)===`1`}catch{t=!1}if(t)return;let n=rv.querySelector(`.st-read-hint-text`);n&&(n.textContent=e===`single`?`点击空白处或上下滑动，可隐藏和展开阅读栏`:e===`mob`?`点击贴边按钮展开工具栏，点击空白处或「收起」隐藏`:`可在设置中调整阅读工具栏的位置与布局`),vy=e===`single`?`mob`:e,rv.classList.add(`is-show`),z?.classList.toggle(`is-guided`,e===`mob`),clearTimeout(_y),_y=window.setTimeout(()=>_b(!0),8500)}function yb(){by.count=0,by.lastUpTs=0,by.validDown=!1}function bb(e){var t;if(document.body.classList.contains(`st-shelf-open`)){by.validDown=!1;return}let n=j(),r=H?n.readBlankTapMode||`single`:`off`,i=H&&r!==`off`,a=!H&&W&&py&&!!n.mobReadDoubleTap;if(!i&&!a||tv||performance.now()<yy||!e.isPrimary||e.pointerType===`mouse`&&e.button!==0){by.validDown=!1;return}if(t=e.target,!u(t)||!t.closest(`#sheld`)||t.closest(`#form_sheld, #st-read-left, #st-read-right, #st-read-jumps, #st-read-more, #st-workspace, #st-detail, #st-timeline-modal, #st-read-hint, #st-read-sel-bar, #st-read-note-pop, #st-read-drawer, #st-import-modal, #st-update-modal, #st-tag-manager, #st-batch-tag-modal, #st-batch-del-modal, #st-batch-lore-modal, #st-wi-group-modal, #st-wi-transfer-modal, #st-wi-apply-order-modal, #st-wi-del-modal, #st-settings-confirm-modal, #st-settings-sheet-modal, #st-settings-pop, dialog[open], .popup, .actionButtonsModal, .drawer-content.openDrawer, [data-btu-float-managed="1"]`)||t.closest(`a, button, input, textarea, select, label, summary, [onclick], [role="button"], [contenteditable], audio, video, iframe, .mes_button, .mes_buttons, .swipe_left, .swipe_right, .extraMesButtons, .mes_edit, .mes_edit_buttons, .qr--button, .custom-swipe-arrow, .mes_reasoning_header, .mes_reasoning_arrow, .mes_reasoning_actions, .avatar, .mesAvatarWrapper, .note-btu-hl, .note-btu-badge`)){yb();return}let o=document.body.classList;o.contains(`st-ws-open`)||o.contains(`st-modal-open`)||(window.getSelection?.()?.toString?.().trim()||``).length>0?yb():(by.downX=e.clientX,by.downY=e.clientY,by.downTime=performance.now(),by.validDown=!0)}function xb(e){if(!by.validDown)return;if(by.validDown=!1,document.body.classList.contains(`st-shelf-open`)||tv||performance.now()<yy){yb();return}let t=j(),n=H?t.readBlankTapMode||`single`:`off`,r=H&&n!==`off`,i=!H&&W&&py&&!!t.mobReadDoubleTap;if(!r&&!i){yb();return}let a=performance.now();if(Math.hypot(e.clientX-by.downX,e.clientY-by.downY)>12||a-by.downTime>340||(window.getSelection?.()?.toString?.().trim()||``).length>0){yb();return}if(H&&n===`single`){yb(),_b(!0),db(!U);return}let o=Math.hypot(e.clientX-by.lastX,e.clientY-by.lastY);if(by.count===1&&a-by.lastUpTs<=290&&o<=28){yb();try{window.getSelection?.()?.removeAllRanges?.()}catch{}_b(!0),H?db(!U):fb(!1)}else by.count=1,by.lastUpTs=a,by.lastX=e.clientX,by.lastY=e.clientY}function Sb(e){H||!W||py||document.body.classList.contains(`st-shelf-open`)||e.target.closest(`#st-read-left, #st-read-right, #st-read-more, #st-workspace, #st-detail, #st-timeline-modal, #st-read-hint, #st-read-sel-bar, #st-read-note-pop, #st-read-drawer, .drawer-content.openDrawer, [data-btu-float-managed="1"]`)||(yy=performance.now()+420,yb(),fb(!0))}function Cb(e){document.body.classList.contains(`st-shelf-open`)||e.target?.closest?.(`[data-btu-float-managed="1"]`)&&(H&&!U?db(!0):W&&!py&&fb(!0))}function wb(e){let t=e.target.closest(`#top-settings-holder > .drawer > .drawer-toggle`);if(!t){let t=e.target.closest(`#top-settings-holder > *`);t&&!ws.has(t.id)&&(tf()&&Ed(),v3(!1));return}let n=t.closest(`.drawer`);if(!n?.id||!ws.has(n.id)){tf()&&Ed(),v3(!1),!n?.querySelector(`:scope > .drawer-content`)&&W&&!document.body.classList.contains(`st-shelf-open`)&&fb(!0);return}c6(),n6(),v3(!1),m3(),e.preventDefault(),e.stopImmediatePropagation(),e.stopPropagation();let r=n.id===`WI-SP-button`?`worldinfo`:n.id;!document.body.classList.contains(`st-shelf-open`)&&!H&&W&&fb(!0),Td(r)}function Tb(e){let t=e===!0||!!e?.force;wv&&cancelAnimationFrame(wv),wv=requestAnimationFrame(()=>{if(wv=0,!z||!B||document.body.classList.contains(`st-shelf-open`))return;let e=document.getElementById(`sheld`);if(!e)return;let n=e.getBoundingClientRect();if(n.width<120)return;let r=j(),i=window.innerWidth,a=window.innerHeight,o=0,s=0;try{let e=getComputedStyle(z),t=Number.parseFloat(e.scrollMarginTop),n=Number.parseFloat(e.scrollMarginBottom);Number.isFinite(t)&&(o=Math.max(0,t)),Number.isFinite(n)&&(s=Math.max(0,n))}catch{}let c=x6(r,i),l=c.isSingle,u=!l&&(i<=768||n.left<64||i-n.right<64),d=Math.max(8,Math.round(n.left-46-12)),f=Math.min(i-46-8,Math.round(n.right+12)),p=document.getElementById(`form_sheld`)?.getBoundingClientRect(),m=p&&p.height>0&&p.top>120?Math.round(p.top):a-s,{sheldLeft:h,sheldRight:g,barLeft:_,barRight:v}=C6(n,i),y={width:Math.max(260,i),height:Math.max(320,a),topInset:o,bottomInset:s,formTop:m,sheldLeft:h,sheldRight:g,barLeft:_,barRight:v},b=Math.round(h),x=Math.round(g),S=Math.round(_),C=Math.round(v),w=S6(r,{compact:u,isPcViewport:i>768}),T=H,E=W;H=l,c.pos,Tv=c.autoHide,Ev=c.scrollUpReveal,ey=c.idleHideSec,W=u,H?((!T||my)&&(U=!1,ty=performance.now(),cy=sy=0),gb()):W&&(!E||T||my)&&(py=!0);let D=my;my=!1,E3(r);let ee=hy.leftX!==d||hy.rightX!==f||hy.compact!==u||hy.single!==H||hy.vw!==i||hy.vh!==a||hy.formTop!==m||hy.sheldL!==b||hy.sheldR!==x||hy.barL!==S||hy.barR!==C||hy.sig!==w;(t||ee||D||T!==H||E!==W)&&(hy={leftX:d,rightX:f,compact:u,single:H,vw:i,vh:a,formTop:m,sheldL:b,sheldR:x,barL:S,barR:C,sig:w},document.body.classList.toggle(`st-read-compact`,u),z.style.setProperty(`--st-read-left-x`,`${d}px`),B.style.setProperty(`--st-read-right-x`,`${f}px`),ub(y),(H?!U:!W||!py)&&u1(),vb())})}function Eb(e){if(window.innerWidth>768||!document.body.classList.contains(`st-shelf-open`)||!document.body.classList.contains(`st-ws-open`))return;let t=e.target;t instanceof HTMLElement&&(t.classList.contains(`st-ws-stage`)||t.classList.contains(`st-wi-hub-scroll`)||t.classList.contains(`st-wi-entry-list`)||t.classList.contains(`st-wi-ed-scroll`))&&_3(t)}function e8(){Tb(),tv&&r6(),f0&&y3(f0),window.innerWidth>768&&(h3(!1),L?.classList.contains(`is-mob-hub-open`)&&v3(!1))}function t8(){let e=document.getElementById(`chat`);if(!e)return;let t=e.getBoundingClientRect(),n=[...e.querySelectorAll(`:scope > .mes`)].filter(e=>e.offsetHeight>0);if(n.length===0){e.scrollTo({top:0,behavior:`smooth`});return}let r=-1;for(let e=0;e<n.length;e++)if(n[e].getBoundingClientRect().bottom>t.top+20){r=e;break}r<0&&(r=n.length-1);let i=n[r].getBoundingClientRect().top-t.top,a=n[r];i>=-18&&i<=24&&r>0&&(a=n[r-1]);let o=a.getBoundingClientRect(),s=Math.max(0,e.scrollTop+(o.top-t.top)-8);e.scrollTo({top:s,behavior:`smooth`})}function n8(){let e=document.getElementById(`chat`);e&&e.scrollTo({top:e.scrollHeight,behavior:`smooth`})}function r8({onShelfHome:e,onOpenShelf:t,onCharDetail:n,onOpenReaderNotes:r,onOpenExtensionsManager:i}={}){if(L||document.getElementById(`st-rail`))return;iv=t||null,av=n||null,ov=r||null,sv=i||null;let a=h();L=document.createElement(`nav`),L.id=`st-rail`,L.classList.add(`st-shell-root`),a&&L.classList.add(`is-tt`),L.dataset.mobHubLayout=j().mobHubLayout===`list`?`list`:`grid`,L.setAttribute(`aria-label`,`主导航`),L.innerHTML=`
        <div class="st-rail-head">
            <button type="button" class="st-rail-item is-active" data-act="home-shelf" title="角色卡书架" aria-label="角色卡">
                <i class="fa-solid fa-book-open"></i>
                <span class="st-rail-text">角色卡</span>
            </button>
        </div>
        <div class="st-rail-sep" aria-hidden="true"></div>
        <button type="button" class="st-rail-item st-mob-hub-btn" data-act="toggle-mob-hub" title="展开酒馆功能菜单" aria-label="酒馆功能">
            <i class="fa-solid fa-table-cells-large"></i>
            <span class="st-rail-text">酒馆</span>
        </button>
        <div class="st-rail-drawers" aria-label="酒馆功能模块">
            <button type="button" class="st-rail-fav-btn" data-act="favorites" title="收藏的设置" aria-label="收藏的设置" hidden>
                <i class="fa-solid fa-star"></i>
                <span class="st-rail-fav-label">收藏的设置</span>
                <em class="st-rail-fav-cnt"></em>
            </button>
        </div>
        <div class="st-rail-tail${a?` is-tt`:``}">
            ${a?`<button type="button" class="st-rail-item is-tt-menu" data-act="tt-menu" title="TauriTavern 工具" aria-label="TT 工具">
                           <i class="fa-solid fa-bolt"></i>
                           <span class="st-rail-text">TT</span>
                       </button>`:``}
            <button type="button" class="st-rail-item is-ext-menu" data-act="community-menu" title="扩展快捷菜单" aria-label="扩展快捷菜单">
                <i class="fa-solid fa-wand-magic-sparkles"></i>
                <span class="st-rail-text">插件</span>
            </button>
            <button type="button" class="st-rail-item" data-act="settings" title="界面设置" aria-label="界面设置">
                <i class="fa-solid fa-gear"></i>
                <span class="st-rail-text">设置</span>
            </button>
        </div>`,document.body.appendChild(L),R=document.createElement(`div`),R.id=g1,R.className=`st-shell-root`,R.setAttribute(`role`,`menu`),R.setAttribute(`aria-hidden`,`true`),document.body.appendChild(R),z=document.createElement(`nav`),z.id=`st-read-left`,z.setAttribute(`aria-label`,`阅读导航`),z.innerHTML=`
        <button type="button" class="st-edge-tab st-edge-tab-left" data-act="expand-all" title="展开工具栏" aria-label="展开导航与设置栏">
            <i class="fa-solid fa-chevron-right"></i>
            <span class="st-edge-bar" aria-hidden="true"></span>
        </button>
        <button type="button" class="st-read-micro-btn" data-act="micro-expand" title="展开阅读栏" aria-label="展开阅读栏">
            <i class="fa-solid fa-chevron-right" aria-hidden="true"></i>
        </button>
        <div class="st-rl-panel">
            <button type="button" class="st-rl-btn" data-act="go-shelf" title="返回角色卡书架">
                <i class="fa-solid fa-chevron-left"></i>
                <span>角色卡</span>
            </button>
            <button type="button" class="st-rl-btn" data-act="char-detail" title="角色详情与存档">
                <i class="fa-regular fa-id-card"></i>
                <span>详情</span>
            </button>
            <button type="button" class="st-rl-btn" data-act="reader-notes" title="书签、笔记与全书搜索">
                <i class="fa-regular fa-bookmark"></i>
                <span>书签</span>
            </button>
            <button type="button" class="st-rl-btn" data-act="scroll-top" title="回到本条顶部 / 上一条">
                <i class="fa-solid fa-chevron-up"></i>
                <span>顶部</span>
            </button>
            <button type="button" class="st-rl-btn" data-act="scroll-bottom" title="滚动到底部">
                <i class="fa-solid fa-chevron-down"></i>
                <span>底部</span>
            </button>
            <button type="button" class="st-rl-btn st-rl-collapse" data-act="collapse-all" title="收起工具栏">
                <i class="fa-solid fa-angles-left"></i>
                <span>收起</span>
            </button>
        </div>`,document.body.appendChild(z),_0=document.createElement(`div`),_0.id=`st-read-jumps`,_0.setAttribute(`aria-label`,`快速跳转`),_0.innerHTML=`
        <button type="button" class="st-rbj-btn" data-act="scroll-top" title="回到本条顶部 / 上一条" aria-label="回到本条顶部 / 上一条">
            <i class="fa-solid fa-chevron-up" aria-hidden="true"></i>
        </button>
        <button type="button" class="st-rbj-btn" data-act="scroll-bottom" title="滚动到底部" aria-label="滚动到底部">
            <i class="fa-solid fa-chevron-down" aria-hidden="true"></i>
        </button>`,document.body.appendChild(_0),B=document.createElement(`nav`),B.id=`st-read-right`,B.setAttribute(`aria-label`,`阅读设置与酒馆工具`),B.innerHTML=`
        <div class="st-rr-panel">
            <div class="st-rr-dock-row">
                <div class="st-rr-top-nav" aria-label="返回书架">
                    <button type="button" class="st-rr-top-back" data-act="go-shelf" title="退出到角色卡书架" aria-label="退出">
                        <i class="fa-solid fa-chevron-left"></i>
                        <span class="st-rr-dock-lbl">退出</span>
                    </button>
                </div>
                <div class="st-rr-drawers">
                    <button type="button" class="st-rr-char-chip" data-act="char-detail" title="角色详情与存档" aria-label="角色详情">
                        <img class="st-rr-char-avatar" alt="" hidden>
                        <span class="st-rr-char-fallback" aria-hidden="true"><i class="fa-regular fa-id-card"></i></span>
                        <span class="st-rr-dock-lbl">详情</span>
                    </button>
                    <button type="button" class="st-rr-bookmark-btn" data-act="reader-notes" title="书签、笔记与全书搜索" aria-label="书签">
                        <i class="fa-regular fa-bookmark" aria-hidden="true"></i>
                        <span class="st-rr-dock-lbl">书签</span>
                    </button>
                    <button type="button" class="st-rr-btn st-rr-notif-btn" data-act="open-notifications" title="通知中心" aria-label="通知中心" hidden>
                        <i class="fa-regular fa-bell" aria-hidden="true"></i>
                        <span class="st-notif-dot" hidden aria-hidden="true"></span>
                        <span class="st-rr-dock-lbl">通知</span>
                    </button>
                    <button type="button" class="st-rr-btn st-rr-more-btn" data-act="toggle-more" title="更多设置与扩展" aria-label="更多设置" hidden>
                        <i class="fa-solid fa-ellipsis" aria-hidden="true"></i>
                        <span class="st-rr-dock-lbl">更多</span>
                    </button>
                    <span class="st-rr-group-sep" aria-hidden="true"></span>
                    <button type="button" class="st-rr-btn st-rr-fav-btn" data-act="favorites" title="收藏的设置" aria-label="收藏的设置">
                        <i class="fa-solid fa-star"></i>
                        <span class="st-rr-dock-lbl">收藏</span>
                    </button>
                    <button type="button" class="st-rr-btn st-rr-settings-btn" data-act="settings" title="界面设置" aria-label="界面设置">
                        <i class="fa-solid fa-gear"></i>
                        <span class="st-rr-dock-lbl">界面设置</span>
                    </button>
                </div>
                <div class="st-rr-tail">
                    <button type="button" class="st-rr-expand-btn" data-act="toggle-read-expand" title="展开设置项" aria-label="展开设置项" aria-expanded="false" hidden>
                        <i class="fa-solid fa-chevron-right" aria-hidden="true"></i>
                    </button>
                </div>
            </div>
        </div>`,document.body.appendChild(B),V=document.createElement(`div`),V.id=`st-read-more`,V.setAttribute(`role`,`menu`),V.setAttribute(`aria-hidden`,`true`),document.body.appendChild(V),rv=document.createElement(`div`),rv.id=`st-read-hint`,rv.setAttribute(`role`,`status`),rv.innerHTML=`
        <i class="fa-solid fa-sliders" aria-hidden="true"></i>
        <span class="st-read-hint-text">点击贴边按钮展开工具栏，点击空白处或「收起」隐藏</span>
        <div class="st-read-hint-acts">
            <button type="button" class="st-read-hint-btn" data-act="open-layout-settings">去调整</button>
            <button type="button" class="st-read-hint-btn st-read-hint-ok" data-act="dismiss-hint">知道了</button>
        </div>`,document.body.appendChild(rv),i0=L.querySelector(`.st-rail-drawers`),a0=L.querySelector(`[data-act="favorites"]`),o0=L.querySelector(`[data-act="home-shelf"]`),s0=L.querySelector(`[data-act="toggle-mob-hub"]`),c0=L.querySelector(`[data-act="tt-menu"]`),l0=L.querySelector(`[data-act="community-menu"]`),u0=L.querySelector(`[data-act="settings"]`),v0=B.querySelector(`.st-rr-drawers`),y0=B.querySelector(`.st-rr-char-avatar`),b0=B.querySelector(`.st-rr-char-fallback`),x0=B.querySelector(`[data-act="favorites"]`),S0=B.querySelector(`[data-act="settings"]`),C0=B.querySelector(`[data-act="open-notifications"]`),w0=C0?.querySelector(`.st-notif-dot`)||null,E0=B.querySelector(`[data-act="toggle-more"]`),ev=B.querySelector(`[data-act="toggle-read-expand"]`),y0?.addEventListener(`error`,()=>{y0&&(y0.hidden=!0),b0&&(b0.hidden=!1)}),i0.addEventListener(`click`,wb,!0),v0.addEventListener(`click`,wb,!0),o0.addEventListener(`click`,()=>{let t=!!nf();v3(!1),m3(),c6(),Ed(),e?.({closedWorkspace:t})}),s0?.addEventListener(`click`,()=>{v3(!L.classList.contains(`is-mob-hub-open`))}),c0?.addEventListener(`click`,()=>x3(`tt`)),l0?.addEventListener(`click`,()=>x3(`community`)),R.addEventListener(`click`,e=>{let t=e.target.closest(`[data-rm-act]`);if(t){let e=t.dataset.rmAct;m3(),e===`open-ext-manager`?(c6(),sv?.()):e===`install-ext`&&(c6(),sv?.({openInstall:!0}));return}let n=e.target.closest(`[data-rm-idx]`);if(!n)return;let r=Number(n.dataset.rmIdx),i=p0[r];m3(),i&&(d(i.targetEl)&&i.targetEl.isConnected?i.targetEl.click():typeof i.fallback==`function`&&i.fallback().catch(e=>{xy(`执行快捷工具失败:`,i.label,e),globalThis.toastr?.error?.(`打开「${i.label}」失败：${e?.message??e}`)}))}),a0?.addEventListener(`click`,()=>{v3(!1),m3(),c6(),Td(Cs)}),o6(),d0?.(),d0=ac(o6),u0.addEventListener(`click`,()=>{v3(!1),m3(),c6(),Td(`st-ui-settings`)}),x0?.addEventListener(`click`,()=>{c6(),n6(),!H&&W&&fb(!0),Td(Cs)}),S0.addEventListener(`click`,()=>{c6(),n6(),!H&&W&&fb(!0),Td(`st-ui-settings`)}),C0?.addEventListener(`click`,()=>{c6(),n6(),!H&&W&&fb(!0),e_()}),T0?.(),T0=vh(e=>{C0&&(C0.hidden=!e.enabled,C0.title=e.showDot?`通知中心（${e.unreadCount} 条未读）`:`通知中心`),w0&&(w0.hidden=!e.showDot,w0.classList.toggle(`is-error`,!!e.hasError)),z&&(z.classList.toggle(`has-notif-dot`,!!e.showDot),z.classList.toggle(`has-notif-err`,!!(e.showDot&&e.hasError)))}),E0?.addEventListener(`click`,()=>{a6()}),ev?.addEventListener(`click`,()=>{if(!H)return;let e=(window.innerWidth||390)<=768?`mobReadSettingsExpanded`:`pcReadSettingsExpanded`,t=!e6(j());ir(e,t),t6(j(),{scrollReveal:t}),cb(),tv&&r6()}),B.addEventListener(`click`,e=>{let t=e.target.closest(`[data-act="go-shelf"], [data-act="char-detail"], [data-act="reader-notes"]`);if(!t)return;let n=t.dataset.act;n===`go-shelf`?(n6(),c6(),Ed(),iv?.()):n===`char-detail`?(n6(),av?.()):n===`reader-notes`&&(n6(),c6(),ov?.(`notes`))}),V.addEventListener(`click`,e=>{let t=e.target.closest(`[data-rmore-act]`);if(t){let e=t.dataset.rmoreAct;if(n6(),e===`close-more`)return;e===`scroll-top`?t8():e===`scroll-bottom`?n8():e===`open-layout-settings`&&(c6(),!H&&W&&fb(!0),Td(`st-ui-settings`).then(()=>{requestAnimationFrame(()=>{requestAnimationFrame(()=>{document.querySelector(`#st-workspace .st-set-reader-layout-card`)?.scrollIntoView?.({behavior:`smooth`,block:`center`})})})}));return}let n=e.target.closest(`[data-rmore-idx]`);if(!n)return;let r=nv[Number(n.dataset.rmoreIdx)];if(n6(),r){if(r.kind===`core`)c6(),!H&&W&&fb(!0),Td(r.id===`favorites`?Cs:r.id===`WI-SP-button`?`worldinfo`:r.id);else if(r.kind===`3p`&&d(r.drawer)){tf()&&Ed();let e=r.drawer.querySelector(`:scope > .drawer-toggle > .drawer-icon`),t=r.drawer.querySelector(`:scope > .drawer-toggle`);!r.drawer.querySelector(`:scope > .drawer-content`)&&!H&&W&&fb(!0),(e||t)?.click?.()}}}),_0.addEventListener(`click`,e=>{let t=e.target.closest(`[data-act]`)?.dataset.act;t===`scroll-top`?t8():t===`scroll-bottom`&&n8()}),z.addEventListener(`click`,e=>{let t=e.target.closest(`[data-act]`)?.dataset.act;t===`expand-all`?(_b(!0),fb(!1)):t===`collapse-all`?fb(!0):t===`collapse-single`?db(!0):t===`micro-expand`?(_b(!0),db(!1)):t===`micro-back`?(_b(!0),j().readExitTwoStep===!1?(n6(),c6(),Ed(),iv?.()):db(!1)):t===`go-shelf`?(n6(),c6(),Ed(),iv?.()):t===`char-detail`?(n6(),W&&fb(!0),av?.()):t===`reader-notes`?(n6(),c6(),W&&fb(!0),ov?.(`notes`)):t===`scroll-top`?t8():t===`scroll-bottom`&&n8()}),rv.addEventListener(`click`,e=>{e.target.closest(`[data-act="dismiss-hint"]`)?_b(!0):e.target.closest(`[data-act="open-layout-settings"]`)&&(_b(!0),c6(),W&&fb(!0),Td(`st-ui-settings`).then(()=>{requestAnimationFrame(()=>{requestAnimationFrame(()=>{document.querySelector(`#st-workspace .st-set-reader-layout-card`)?.scrollIntoView?.({behavior:`smooth`,block:`center`})})})}))}),document.addEventListener(`pointerdown`,Sb,{passive:!0}),document.addEventListener(`pointerdown`,bb,{passive:!0}),document.addEventListener(`pointerup`,xb,{passive:!0}),document.addEventListener(`pointerdown`,lb,{passive:!0}),document.addEventListener(`keydown`,lb,{passive:!0}),document.addEventListener(`wheel`,lb,{passive:!0}),document.addEventListener(`touchstart`,lb,{passive:!0}),document.addEventListener(`click`,Cb,!0),document.addEventListener(`pointerdown`,w3,{passive:!0});let o=()=>{ry=!0,sb()},s=()=>{ry=!1,cb()};B.addEventListener(`pointerenter`,o),B.addEventListener(`pointerleave`,s),_0.addEventListener(`pointerenter`,o),_0.addEventListener(`pointerleave`,s),d1({enabled:!!j().manageFloatingWidgets,getReadLeft:()=>z,getReadRight:()=>B,isEdgeMode:()=>W}),o4(j()),Cv=lr(e=>{(function(e){v_=!!e,document.body.classList.toggle(`st-manage-floats`,v_),__&&(v_?u1():(x_&&(cancelAnimationFrame(x_),x_=0),a1()))})(!!e.manageFloatingWidgets),C3(e),o6(),o4(e),E3(e),x4(),document.body.classList.contains(`st-shelf-open`)||Tb(!0)});let c=document.getElementById(`top-settings-holder`);c?(cv=c.parentElement,lv=c.nextSibling,i0.append(c),S3(),typeof MutationObserver==`function`&&(gv=new MutationObserver(()=>{S3(),E3(),x4(),document.body.classList.contains(`st-shelf-open`)||Tb(!0)})).observe(c,{childList:!0}),E3()):xy(`未找到 #top-settings-holder`),f3(),w4(),y4(),x4();let l=document.getElementById(`sheld`);l&&typeof ResizeObserver==`function`&&(uv=new ResizeObserver(()=>Tb())).observe(l);let u=document.getElementById(`form_sheld`),f=document.getElementById(`send_form`);(u||f)&&typeof ResizeObserver==`function`&&(dv=new ResizeObserver(()=>{document.body.classList.contains(`st-shelf-open`)||Tb()}),u&&dv.observe(u),f&&dv.observe(f)),window.addEventListener(`resize`,e8,{passive:!0}),window.addEventListener(`btu:ws-rail-rendered`,v4),document.addEventListener(`scroll`,Eb,{passive:!0,capture:!0})}function i8(e){v3(!1),g3(null,{suppressMs:200}),m3(),n6(),c6();let t=document.getElementById(`top-settings-holder`),n=e===`shelf`?i0:v0;t&&n&&t.parentElement!==n&&n.append(t),s6(),E3(),x4(),e===`read`?(ni(),gb(),eb(),my=!0,hy={leftX:null,rightX:null,compact:null,single:null,vw:null,vh:null,formTop:null,sheldL:null,sheldR:null,barL:null,barR:null,sig:``},Tb(!0),u1()):(my=!1,sb(),ab(),document.body.classList.remove(`st-read-top-pinned`,`st-read-top-overlay`),_b(!1),u3())}function a8(){ay?.removeEventListener(`scroll`,pb),ay?.removeEventListener(`touchstart`,mb),ay?.removeEventListener(`touchend`,hb),ay=null,n6(),document.body.classList.remove(`st-read-single-mode`,`st-read-single-collapsed`,`st-read-edge-mode`,`st-read-edge-collapsed`),uv?.disconnect(),uv=null,dv?.disconnect(),dv=null,fv?.disconnect(),fv=null,pv.clear(),d3(),gv?.disconnect(),gv=null,T4(),hv&&(cancelAnimationFrame(hv),hv=0),window.removeEventListener(`resize`,e8),window.removeEventListener(`btu:ws-rail-rendered`,v4),document.removeEventListener(`scroll`,Eb,!0),document.removeEventListener(`pointerdown`,Sb),document.removeEventListener(`pointerdown`,bb),document.removeEventListener(`pointerup`,xb),document.removeEventListener(`pointerdown`,lb),document.removeEventListener(`keydown`,lb),document.removeEventListener(`wheel`,lb),document.removeEventListener(`touchstart`,lb),document.removeEventListener(`click`,Cb,!0),document.removeEventListener(`pointerdown`,w3),sb(),ry=!1,yb(),Cv?.(),Cv=null,d0?.(),d0=null,f1(),wv&&cancelAnimationFrame(wv),clearTimeout(gy),clearTimeout(_y),ab(),h0&&(clearTimeout(h0),h0=0),m0=!1,g0=``;let e=document.getElementById(`top-settings-holder`);if(e){delete e.dataset.btuSampling;for(let t of e.querySelectorAll(`:scope > .drawer`))d(t)&&(t.style.removeProperty(`--btu-read-order`),t.classList.remove(`st-btu-folded`,`st-btu-3p`,`is-visual-last`));for(let t of e.querySelectorAll(`:scope > .drawer > .drawer-toggle > .drawer-icon`))d(t)&&c4(t)}let t=document.getElementById(`top-bar`);t instanceof HTMLElement&&delete t.dataset.btuSampling,e&&cv&&(lv&&lv.parentElement===cv?cv.insertBefore(e,lv):cv.appendChild(e)),L?.remove(),R?.remove(),z?.remove(),B?.remove(),_0?.remove(),V?.remove(),rv?.remove(),f0=R=u0=l0=c0=s0=o0=a0=i0=L=null,p0=[],b0=y0=v0=_0=B=z=null,T0?.(),V=ev=E0=w0=C0=S0=x0=T0=null,tv=!1,nv=[],sv=ov=av=iv=rv=null,py=W=U=H=!1,document.body.classList.remove(`st-read-compact`,`st-read-single-mode`,`st-read-single-collapsed`,`st-read-top-pinned`,`st-read-top-overlay`,`st-read-theme-plugin`,`st-read-edge-mode`,`st-read-edge-collapsed`,`st-chrome-lock-visual`)}var o8=`0.12.0`,s8=`sjuasie`,c8=`better-tavern-ui`,l8=`master`,u8=`https://github.com/${s8}/${c8}`,d8=`st-update-modal`,f8=`better-tavern-ui:update-check:v1`,p8=216e5,m8=9e5,h8=15e3,g8=new Set,_8=null,v8=null,y8=0,b8=null,x8=!1,S8=!1,C8=!1,w8=null,T8=0,K={status:`idle`,localVersion:o8,remoteVersion:``,hasUpdate:!1,source:``,commitHash:``,branch:l8,remoteUrl:u8,notes:``,notesLoaded:!1,error:``,checkedAt:0};function E8(...e){console.log(`%c[BetterTavern UI / Updater]`,`color:#4f8cff`,...e)}function ex(){let e=rx();for(let t of[...g8])try{t(e)}catch{}}function tx(){try{let e=localStorage.getItem(f8);if(!e)return null;let t=JSON.parse(e);if(!t||typeof t!=`object`)return null;let n=Number(t.checkedAt)||0;return n<=0?null:{status:String(t.status||`idle`),localVersion:String(t.localVersion||``),remoteVersion:String(t.remoteVersion||``),hasUpdate:!!t.hasUpdate,source:String(t.source||``),commitHash:String(t.commitHash||``),branch:String(t.branch||l8),remoteUrl:String(t.remoteUrl||u8),error:String(t.error||``),checkedAt:n}}catch{return null}}function nx(e){try{localStorage.setItem(f8,JSON.stringify({status:e.status,localVersion:e.localVersion,remoteVersion:e.remoteVersion,hasUpdate:e.hasUpdate,source:e.source,commitHash:e.commitHash,branch:e.branch,remoteUrl:e.remoteUrl,error:e.error,checkedAt:e.checkedAt}))}catch{}}function rx(){return{...K,dismissed:C8}}function ix(e){return g8.add(e),()=>g8.delete(e)}function ax(e){let t=String(e??``).trim().replace(/^v/i,``);if(!t)return null;let[n,r=``]=t.split(`-`,2),i=n.split(`.`).map(e=>{let t=Number.parseInt(e,10);return Number.isFinite(t)?t:0});return i.length===0||i.every(e=>Number.isNaN(e))?null:{nums:i,pre:r.trim()}}function ox(e,t){let n=ax(e),r=ax(t);if(!n||!r)return 0;let i=Math.max(n.nums.length,r.nums.length);for(let e=0;e<i;e++){let t=n.nums[e]??0,i=r.nums[e]??0;if(t>i)return 1;if(t<i)return-1}return n.pre&&!r.pre?-1:!n.pre&&r.pre?1:n.pre===r.pre?0:n.pre.localeCompare(r.pre,void 0,{numeric:!0})}async function sx(){return _8||(_8=(async()=>{try{let e=import.meta.url,t=e.lastIndexOf(`/dist/`),n=new URL(t>=0?e.slice(0,t+1):`../`,e),r=new URL(`manifest.json`,n);r.searchParams.set(`t`,Date.now().toString(36));let i=await fetch(r.href,{cache:`no-store`});if(i.ok){let e=await i.json(),t=String(e?.version??``).trim()||o8;return K.localVersion=t,{version:t,displayName:String(e?.display_name??`BetterTavern UI`),homePage:String(e?.homePage??u8)||u8}}}catch{}return{version:o8,displayName:`BetterTavern UI`,homePage:u8}})())}function cx(){try{let e=decodeURIComponent(import.meta.url).match(/\/third-party\/([^/?#]+)\//);if(e?.[1])return e[1]}catch{}return`better-tavern-ui`}async function lx(){let e=cx(),t=``,n=`local`;try{let r=(await a(()=>import(`/scripts/extensions.js`),[],import.meta.url))?.extensionTypes;r&&typeof r==`object`&&(t=Object.keys(r).find(t=>t===`third-party/${e}`||t===e||t.startsWith(`third-party`)&&(t.endsWith(`/${e}`)||t.endsWith(`\\${e}`)))??``)&&(n=String(r[t]||`local`))}catch{}let r=t?t.replace(/^third-party/,``):e;return{folder:e,matchedId:t,externalId:r,extType:n,isGlobal:n===`global`}}function ux(){let e=m();return e?.currentUser&&typeof e.currentUser.admin==`boolean`?e.currentUser.admin:!0}async function dx(e,t=6e3){let n=typeof AbortController==`function`?new AbortController:null,r=n?window.setTimeout(()=>n.abort(),t):0;try{let t=await fetch(e,{cache:`no-store`,signal:n?.signal});if(!t.ok)throw Error(`HTTP ${t.status}`);return await t.json()}finally{clearTimeout(r)}}async function fx(e,t=4500){let n=typeof AbortController==`function`?new AbortController:null,r=n?window.setTimeout(()=>n.abort(),t):0;try{let t=await fetch(e,{cache:`no-store`,signal:n?.signal});if(!t.ok)throw Error(`HTTP ${t.status}`);return await t.text()}finally{clearTimeout(r)}}async function px(e=6e3){let t=m();if(!t||typeof t.getRequestHeaders!=`function`)return null;let{externalId:n,isGlobal:r}=await lx(),i=typeof AbortController==`function`?new AbortController:null,a=i?window.setTimeout(()=>i.abort(),e):0;try{let e=await fetch(`/api/extensions/version`,{method:`POST`,headers:t.getRequestHeaders(),body:JSON.stringify({extensionName:n,global:r}),signal:i?.signal});if(!e.ok)return null;let a=await e.json();return{currentBranchName:String(a?.currentBranchName??``).trim(),currentCommitHash:String(a?.currentCommitHash??``).trim(),isUpToDate:!!a?.isUpToDate,remoteUrl:String(a?.remoteUrl??``).trim()}}finally{clearTimeout(a)}}async function mx({force:e=!1}={}){if(v8)return v8;let t=Date.now();if(e&&y8>0&&t-y8<h8)return{...rx(),throttled:!0};if(e)y8=t;else{let e=(await sx()).version||o8,n=K.checkedAt>0?K:tx();if(n&&n.checkedAt>0){let r=t-n.checkedAt,i=n.status===`error`?m8:p8;if(r>=0&&r<i){let t=n.remoteVersion===`新提交`,r=n.status===`error`?!1:t?n.localVersion===e&&!!n.hasUpdate:!!n.remoteVersion&&ox(n.remoteVersion,e)>0,i=n.status===`error`?`error`:r?`available`:`latest`;return K={...K,status:i,localVersion:e,remoteVersion:r?n.remoteVersion:n.remoteVersion||e,hasUpdate:r,source:n.source||K.source,commitHash:n.commitHash||K.commitHash,branch:n.branch||l8,remoteUrl:n.remoteUrl||u8,error:i===`error`&&n.error||``,checkedAt:n.checkedAt},ex(),rx()}}}return v8=(async()=>{let t=(await sx()).version||o8;K={...K,status:`checking`,localVersion:t,error:``},ex();let n=[{source:`github-raw`,url:`https://raw.githubusercontent.com/${s8}/${c8}/${l8}/manifest.json?t=${Date.now().toString(36)}`},{source:`jsdelivr`,url:`https://cdn.jsdelivr.net/gh/${s8}/${c8}@${l8}/manifest.json`}];for(let r of n)try{let n=await dx(r.url,6e3),i=String(n?.version??``).trim();if(!i)continue;let a=ox(i,t)>0;return e&&a&&(C8=!1),K={...K,status:a?`available`:`latest`,localVersion:t,remoteVersion:i,hasUpdate:a,source:r.source,error:``,checkedAt:Date.now()},nx(K),a&&E8(`发现新版本：v${t} → v${i} (${r.source})`),ex(),rx()}catch{}try{let n=await px(6e3);if(n){let r=!n.isUpToDate;return e&&r&&(C8=!1),K={...K,status:r?`available`:`latest`,localVersion:t,remoteVersion:r?`新提交`:t,hasUpdate:r,source:`native-git`,commitHash:n.currentCommitHash,branch:n.currentBranchName||l8,remoteUrl:n.remoteUrl||u8,error:``,checkedAt:Date.now()},nx(K),ex(),rx()}}catch{}return K={...K,status:`error`,localVersion:t,hasUpdate:!1,error:`无法连接更新源，请检查网络或稍后再试`,checkedAt:Date.now()},nx(K),ex(),rx()})().finally(()=>{v8=null})}function hx(e,t){if(!e)return``;let n=String(e).split(/\r?\n/),r=String(t??``).replace(/^v/i,``),i=/^#{1,3}\s+.*$/,a=-1,o=n.length;for(let e=0;e<n.length;e++)if(i.test(n[e])){if(a===-1)(!r||n[e].includes(r))&&(a=e);else{o=e;break}}if(a===-1){for(let e=0;e<n.length;e++)if(i.test(n[e])){if(a===-1)a=e;else{o=e;break}}}return a===-1?n.slice(0,12).join(`
`).trim():n.slice(a,o).join(`
`).trim()}async function gx(){return K.notesLoaded?K.notes:w8||(w8=(async()=>{let e=Date.now().toString(36);for(let t of[`https://raw.githubusercontent.com/${s8}/${c8}/${l8}/CHANGELOG.md?t=${e}`,`https://cdn.jsdelivr.net/gh/${s8}/${c8}@${l8}/CHANGELOG.md`])try{let e=hx(await fx(t,3800),K.remoteVersion);if(e)return K.notes=e,K.notesLoaded=!0,e}catch{}try{let e=await dx(`https://api.github.com/repos/${s8}/${c8}/commits?sha=${l8}&per_page=5`,4e3);if(Array.isArray(e)&&e.length>0){let t=e.map(e=>{let t=String(e?.sha??``).slice(0,7),n=String(e?.commit?.message??``).split(/\r?\n/)[0].trim();return n?`• [${t}] ${n}`:``}).filter(Boolean);if(t.length>0)return K.notes=t.join(`
`),K.notesLoaded=!0,K.notes}}catch{}return K.notes=``,K.notesLoaded=!0,``})().finally(()=>{w8=null}))}async function _x(e){try{return(await e.text()).trim()||e.statusText||`HTTP ${e.status}`}catch{return e.statusText||`HTTP ${e.status}`}}async function vx(){let e=m();if(!e||typeof e.getRequestHeaders!=`function`)throw Error(`未能连接酒馆服务，请刷新页面后重试`);let{externalId:t,isGlobal:n}=await lx();if(n&&!ux())throw Error(`当前账号无管理员权限，无法更新全局扩展`);let r=await fetch(`/api/extensions/update`,{method:`POST`,headers:e.getRequestHeaders(),body:JSON.stringify({extensionName:t,global:n})});if(!r.ok){let e=await _x(r);throw Error(e)}let i=await r.json();return i?.isUpToDate?(K={...K,status:`latest`,hasUpdate:!1,checkedAt:Date.now()},nx(K),ex(),{isUpToDate:!0,shortCommitHash:String(i?.shortCommitHash??``)}):(K={...K,status:`latest`,hasUpdate:!1,checkedAt:Date.now()},nx(K),{isUpToDate:!1,shortCommitHash:String(i?.shortCommitHash??``)})}async function yx(){let e=m();if(!e||typeof e.getRequestHeaders!=`function`)throw Error(`未能连接酒馆服务，请刷新页面后重试`);let{externalId:t,isGlobal:n}=await lx();if(n&&!ux())throw Error(`当前账号无管理员权限，无法重装全局扩展`);let r=K.remoteUrl||u8,i=K.branch||l8;try{let e=await px();e?.remoteUrl&&(r=e.remoteUrl),e?.currentBranchName&&(i=e.currentBranchName)}catch{}let a=await fetch(`/api/extensions/delete`,{method:`POST`,headers:e.getRequestHeaders(),body:JSON.stringify({extensionName:t,global:n})});if(!a.ok)throw Error(`卸载旧版本失败：${await _x(a)}`);let o=await fetch(`/api/extensions/install`,{method:`POST`,headers:e.getRequestHeaders(),body:JSON.stringify({url:r,global:n,branch:i})});if(!o.ok)throw Error(`重新安装失败：${await _x(o)}`);return K={...K,status:`latest`,hasUpdate:!1,checkedAt:Date.now()},nx(K),{remoteUrl:r,branch:i}}function bx(){return b8&&document.body.contains(b8)||(b8=document.createElement(`div`),b8.id=d8,b8.className=`st-shell-root`,b8.setAttribute(`aria-hidden`,`true`),b8.addEventListener(`click`,e=>{if(e.target===b8&&!S8){wx();return}let t=e.target.closest(`[data-upd-act]`);if(!t)return;let n=t.dataset.updAct;n===`close`?S8||wx():n===`dismiss`?S8||(C8=!0,ex(),wx()):n===`confirm-update`?Sx(!1):n===`reinstall`?Sx(!0):n===`reload-now`&&(clearTimeout(T8),window.location.reload())}),document.body.appendChild(b8)),b8}function xx({phase:e=`confirm`,message:t=``,errorDetail:n=``,showNotesLoading:r=!1}={}){let i=bx(),a=K,o=a.localVersion?`v${a.localVersion.replace(/^v/i,``)}`:`v${o8}`,s=a.remoteVersion?a.remoteVersion===`新提交`?`最新版本`:`v${a.remoteVersion.replace(/^v/i,``)}`:`最新版本`,l=``;if(e===`confirm`){let e=r?`<div class="st-upd-notes is-loading"><i class="fa-solid fa-spinner fa-spin"></i> 正在获取更新说明…</div>`:a.notes?`<div class="st-upd-notes"><div class="st-upd-notes-h">最近更新内容</div><pre class="st-upd-notes-pre">${c(a.notes)}</pre></div>`:``;l=`
            <div class="st-upd-vers">
                <span class="st-upd-ver-pill">当前 ${c(o)}</span>
                <i class="fa-solid fa-arrow-right st-upd-arrow"></i>
                <span class="st-upd-ver-pill is-new">最新 ${c(s)}</span>
            </div>
            ${e}
            <p class="st-upd-tip">更新完成后将自动刷新页面，界面设置与世界书分组均会保留。</p>
        `}else e===`running`?l=`
            <div class="st-upd-progress">
                <i class="fa-solid fa-spinner fa-spin"></i>
                <span>${c(t||`正在下载并应用更新，请稍候…`)}</span>
            </div>
        `:e===`done`?l=`
            <div class="st-upd-result is-ok">
                <i class="fa-solid fa-circle-check"></i>
                <span>${c(t||`更新完成，3 秒后自动刷新页面…`)}</span>
            </div>
        `:e===`uptodate`?l=`
            <div class="st-upd-result is-ok">
                <i class="fa-solid fa-circle-check"></i>
                <span>${c(t||`当前已是最新版本，无需更新。`)}</span>
            </div>
        `:e===`error`&&(l=`
            <div class="st-upd-result is-err">
                <i class="fa-solid fa-triangle-exclamation"></i>
                <span>更新失败，可能是网络异常或本地文件存在冲突。</span>
            </div>
            ${n?`<pre class="st-upd-err-log">${c(n)}</pre>`:``}
            <p class="st-upd-tip">可点击「卸载并重装」重新安装最新版（界面设置与世界书分组不会丢失），或稍后在扩展管理中手动更新。</p>
        `);let u=``;e===`confirm`?u=`
            <button type="button" class="st-upd-link" data-upd-act="dismiss">本次不再提示</button>
            <div class="st-upd-foot-btns">
                <button type="button" class="st-btn st-btn-ghost" data-upd-act="close">暂不更新</button>
                <button type="button" class="st-btn st-btn-primary" data-upd-act="confirm-update">
                    <i class="fa-solid fa-cloud-arrow-down"></i> 确认更新
                </button>
            </div>
        `:e===`running`?u=`
            <span></span>
            <div class="st-upd-foot-btns">
                <button type="button" class="st-btn st-btn-ghost" disabled>正在执行…</button>
            </div>
        `:e===`done`?u=`
            <span></span>
            <div class="st-upd-foot-btns">
                <button type="button" class="st-btn st-btn-primary" data-upd-act="reload-now">立即刷新页面</button>
            </div>
        `:e===`uptodate`?u=`
            <span></span>
            <div class="st-upd-foot-btns">
                <button type="button" class="st-btn st-btn-primary" data-upd-act="close">知道了</button>
            </div>
        `:e===`error`&&(u=`
            <button type="button" class="st-btn st-btn-danger" data-upd-act="reinstall">卸载并重装</button>
            <div class="st-upd-foot-btns">
                <button type="button" class="st-btn st-btn-ghost" data-upd-act="close">关闭</button>
                <button type="button" class="st-btn st-btn-primary" data-upd-act="confirm-update">重试更新</button>
            </div>
        `),i.innerHTML=`
        <div class="st-upd-card" role="dialog" aria-modal="true" aria-label="BetterTavern UI 更新">
            <header class="st-upd-head">
                <div class="st-upd-title-wrap">
                    <span class="st-upd-ico"><i class="fa-solid fa-cloud-arrow-down"></i></span>
                    <h3>发现 BetterTavern UI 新版本</h3>
                </div>
                <button type="button" class="st-icon-btn" data-upd-act="close" title="关闭"${S8?` disabled`:``}>
                    <i class="fa-solid fa-xmark"></i>
                </button>
            </header>
            <div class="st-upd-body">${l}</div>
            <footer class="st-upd-foot">${u}</footer>
        </div>
    `}async function Sx(e){if(!S8){S8=!0,xx({phase:`running`,message:e?`正在重新安装最新版本，请勿关闭页面…`:`正在下载并应用更新，请稍候…`});try{if(e){await yx(),S8=!1,xx({phase:`done`,message:`已重新安装最新版本，3 秒后自动刷新页面…`}),globalThis.toastr?.success?.(`BetterTavern UI 已重装完成，即将刷新页面`),clearTimeout(T8),T8=window.setTimeout(()=>window.location.reload(),3e3);return}let t=await vx();if(S8=!1,t.isUpToDate){xx({phase:`uptodate`,message:`当前已是最新版本；若版本号未刷新，重新加载页面即可。`}),globalThis.toastr?.info?.(`BetterTavern UI 已是最新版本`);return}let n=t.shortCommitHash?`（${t.shortCommitHash}）`:``;xx({phase:`done`,message:`已成功更新至最新版本${n}，3 秒后自动刷新页面…`}),globalThis.toastr?.success?.(`BetterTavern UI 更新成功${n}，即将刷新页面`),clearTimeout(T8),T8=window.setTimeout(()=>window.location.reload(),3e3)}catch(e){S8=!1,E8(`更新失败:`,e),xx({phase:`error`,errorDetail:e?.message||String(e)})}}}function Cx(){let e=bx();x8=!0,e.classList.add(`is-open`),e.setAttribute(`aria-hidden`,`false`);let t=!K.notesLoaded;xx({phase:`confirm`,showNotesLoading:t}),t&&gx().then(()=>{x8&&!S8&&xx({phase:`confirm`,showNotesLoading:!1})})}function wx(){b8&&!S8&&(x8=!1,b8.classList.remove(`is-open`),b8.setAttribute(`aria-hidden`,`true`))}function Tx(){return x8?(S8||wx(),!0):!1}var Ex={id:`theme`,label:`跟随主题`,icon:`fa-solid fa-circle-half-stroke`,category:`native`,description:`跟随酒馆当前主题与自定义样式`,preview:{bg:`#232630`,card:`#f4f6fa`,accent:`#4e94ff`,style:`split`},capabilities:{shell:!1,reader:!1}};function e5(e,t,n){return Math.min(n,Math.max(t,e))}function t5(e,t=`#6ca8ff`){let n=String(e??``).trim().replace(/^#/,``);return/^[0-9a-f]{3}$/i.test(n)?`#${n[0]}${n[0]}${n[1]}${n[1]}${n[2]}${n[2]}`.toLowerCase():/^[0-9a-f]{6}$/i.test(n)?`#${n}`.toLowerCase():t}function n5(e){let t=t5(e,`#6ca8ff`).slice(1);return{r:Number.parseInt(t.slice(0,2),16),g:Number.parseInt(t.slice(2,4),16),b:Number.parseInt(t.slice(4,6),16)}}function r5({r:e,g:t,b:n}){let r=e=>e5(Math.round(e),0,255).toString(16).padStart(2,`0`);return`#${r(e)}${r(t)}${r(n)}`}function i5({r:e,g:t,b:n}){let r=e5(e,0,255)/255,i=e5(t,0,255)/255,a=e5(n,0,255)/255,o=Math.max(r,i,a),s=Math.min(r,i,a),c=(o+s)/2;if(o===s)return{h:0,s:0,l:c};let l=o-s,u=c>.5?l/(2-o-s):l/(o+s),d=0;return d=o===r?((i-a)/l+(i<a?6:0))*60:o===i?((a-r)/l+2)*60:((r-i)/l+4)*60,{h:(d+360)%360,s:u,l:c}}function a5({h:e,s:t,l:n}){let r=(e%360+360)%360,i=e5(t,0,1),a=e5(n,0,1);if(i===0){let e=Math.round(a*255);return{r:e,g:e,b:e}}let o=a<.5?a*(1+i):a+i-a*i,s=2*a-o,c=e=>{let t=e;return t<0&&(t+=1),t>1&&--t,t<1/6?s+(o-s)*6*t:t<.5?o:t<2/3?s+(o-s)*(2/3-t)*6:s},l=r/360;return{r:Math.round(c(l+1/3)*255),g:Math.round(c(l)*255),b:Math.round(c(l-1/3)*255)}}function o5(e,t,n){let r=e5(n,0,1);return{r:Math.round(e.r*(1-r)+t.r*r),g:Math.round(e.g*(1-r)+t.g*r),b:Math.round(e.b*(1-r)+t.b*r)}}function s5(e,t,n){return r5(o5(n5(e),n5(t),n))}function c5(e,t=1){let n=typeof e==`string`?n5(e):e,r=e5(Number(t),0,1),i=r>=1?`1`:Number(r.toFixed(3)).toString();return`rgba(${Math.round(n.r)}, ${Math.round(n.g)}, ${Math.round(n.b)}, ${i})`}function l5(e){let t=typeof e==`string`?n5(e):e,n=e=>{let t=e5(e,0,255)/255;return t<=.03928?t/12.92:((t+.055)/1.055)**2.4};return .2126*n(t.r)+.7152*n(t.g)+.0722*n(t.b)}function u5(e,t){let n=l5(e),r=l5(t),i=Math.max(n,r),a=Math.min(n,r);return(i+.05)/(a+.05)}function d5(e,t,n=4.5,r=null){let i=n5(t),a=n5(e);if(u5(a,i)>=n)return r5(a);let o=i5(a),s=r===null?l5(i)>.42:r,c=s?-.025:.025,l=o.l;for(let e=0;e<40;e++){l=e5(l+c,.06,.96);let e=a5({h:o.h,s:o.s,l});if(u5(e,i)>=n)return r5(e);if(l<=.06||l>=.96)break}return s?`#141923`:`#f4f7fb`}function f5(e,t=`#121722`,n=`#ffffff`){let r=n5(e);return u5(n5(t),r)>=u5(n5(n),r)?t:n}var p5=[{id:`snow`,label:`纯净雪白`,title:`清爽高对比浅灰白，经典极简默认配色`,tone:`light`,swatch:`linear-gradient(135deg, #ffffff 0%, #e9edf4 100%)`,accent:`#0066cc`,bgSolid:`#f7f8fa`,bgRail:`#eff1f5`,bgSide:`#f5f7fa`,bgMain:`#ffffff`,bgCard:`#ffffff`,bgCardHover:`#f7f9fc`,bgInput:`#f1f4f9`,fg:`#181c24`,fg2:`#525a68`,fg3:`#838c9c`,line:`#e3e7ef`,lineStrong:`#cdd3df`,hover:`#eceff5`,bootBg:`#f3f4f7`},{id:`ivory`,label:`暖米象牙`,title:`柔和低蓝光暖象牙白，长时间浏览更护眼`,tone:`light`,swatch:`linear-gradient(135deg, #fdfcf8 0%, #ede8dc 100%)`,accent:`#3b6998`,bgSolid:`#f6f3ec`,bgRail:`#ede9df`,bgSide:`#f3f0e8`,bgMain:`#fbf9f4`,bgCard:`#ffffff`,bgCardHover:`#f6f3ec`,bgInput:`#efece3`,fg:`#25231f`,fg2:`#5c584f`,fg3:`#8c867a`,line:`#e6e1d5`,lineStrong:`#d2cbbd`,hover:`#ebe6db`,bootBg:`#f5f2ea`},{id:`sage`,label:`清岚薄荷`,title:`淡雅薄荷雾青，静谧柔和不刺眼`,tone:`light`,swatch:`linear-gradient(135deg, #f6fbf8 0%, #d8eae2 100%)`,accent:`#237860`,bgSolid:`#eef4f1`,bgRail:`#e4ede8`,bgSide:`#ebf2ee`,bgMain:`#f6faf8`,bgCard:`#ffffff`,bgCardHover:`#eff6f2`,bgInput:`#e7f0eb`,fg:`#182420`,fg2:`#4a6058`,fg3:`#7a9087`,line:`#d8e5de`,lineStrong:`#bfd2c8`,hover:`#e3ede8`,bootBg:`#eef4f1`},{id:`mist`,label:`微薰雾蓝`,title:`淡冷灰蓝极简风，通透理性`,tone:`light`,swatch:`linear-gradient(135deg, #f6f8fd 0%, #dce4f4 100%)`,accent:`#3560c4`,bgSolid:`#eef2f8`,bgRail:`#e5ebf5`,bgSide:`#ecf0f7`,bgMain:`#f7f9fd`,bgCard:`#ffffff`,bgCardHover:`#f0f4fb`,bgInput:`#e8eef7`,fg:`#192030`,fg2:`#4d5870`,fg3:`#7e8aa3`,line:`#dce3f0`,lineStrong:`#c4cfe3`,hover:`#e4ebf6`,bootBg:`#eef2f8`},{id:`slate`,label:`深空石板`,title:`现代极简中性深灰，耐看百搭`,tone:`dark`,swatch:`linear-gradient(135deg, #2b303b 0%, #171920 100%)`,accent:`#5496ff`,bgSolid:`#181a20`,bgRail:`#13151a`,bgSide:`#171920`,bgMain:`#1c1f26`,bgCard:`#232730`,bgCardHover:`#2a2f3a`,bgInput:`#14161c`,fg:`#eceef3`,fg2:`rgba(236, 238, 243, 0.72)`,fg3:`rgba(236, 238, 243, 0.48)`,line:`rgba(255, 255, 255, 0.085)`,lineStrong:`rgba(255, 255, 255, 0.16)`,hover:`rgba(255, 255, 255, 0.065)`,bootBg:`#181a20`},{id:`carbon`,label:`纯黑曜碳`,title:`深邃高对比炭黑，适合 OLED 与夜间阅读`,tone:`dark`,swatch:`linear-gradient(135deg, #22252b 0%, #0d0e11 100%)`,accent:`#68a4ff`,bgSolid:`#0f1013`,bgRail:`#0a0b0d`,bgSide:`#101216`,bgMain:`#131519`,bgCard:`#1a1d23`,bgCardHover:`#22262e`,bgInput:`#0c0d10`,fg:`#f0f2f6`,fg2:`rgba(240, 242, 246, 0.72)`,fg3:`rgba(240, 242, 246, 0.46)`,line:`rgba(255, 255, 255, 0.09)`,lineStrong:`rgba(255, 255, 255, 0.17)`,hover:`rgba(255, 255, 255, 0.07)`,bootBg:`#0f1013`},{id:`nord`,label:`北欧极夜`,title:`冷调黛蓝灰极简配色，温润沉静`,tone:`dark`,swatch:`linear-gradient(135deg, #3b4456 0%, #232834 100%)`,accent:`#82bdd9`,bgSolid:`#232834`,bgRail:`#1d212b`,bgSide:`#212632`,bgMain:`#272d3a`,bgCard:`#2f3646`,bgCardHover:`#374052`,bgInput:`#1d222c`,fg:`#e6ecf5`,fg2:`rgba(230, 236, 245, 0.74)`,fg3:`rgba(230, 236, 245, 0.5)`,line:`rgba(216, 226, 244, 0.1)`,lineStrong:`rgba(216, 226, 244, 0.19)`,hover:`rgba(130, 189, 217, 0.1)`,bootBg:`#232834`},{id:`espresso`,label:`暖棕咖墨`,title:`低蓝光深褐暖墨，夜间舒适不冷冽`,tone:`dark`,swatch:`linear-gradient(135deg, #3c342d 0%, #1d1916 100%)`,accent:`#d2935e`,bgSolid:`#1d1a17`,bgRail:`#161411`,bgSide:`#1b1815`,bgMain:`#211e1a`,bgCard:`#2a2621`,bgCardHover:`#332e28`,bgInput:`#171412`,fg:`#ebe5dc`,fg2:`rgba(235, 229, 220, 0.74)`,fg3:`rgba(235, 229, 220, 0.48)`,line:`rgba(235, 225, 210, 0.1)`,lineStrong:`rgba(235, 225, 210, 0.19)`,hover:`rgba(210, 147, 94, 0.1)`,bootBg:`#1d1a17`}],m5=new Map(p5.map(e=>[e.id,e])),h5={preset:`snow`,accent:`#0066cc`};function g5(e){let t=m5.get(e?.preset)||p5[0],n=t.tone===`light`,r=t5(e?.accent,t.accent),i=d5(r,t.bgMain,n?4.2:4.6,n),a=n?d5(s5(i,`#000000`,.1),t.bgSide,4.8,!0):d5(s5(i,`#ffffff`,.14),t.bgMain,5.2,!1),o=n?d5(r,`#ffffff`,3.8,!0):i,s=s5(o,n?`#000000`:`#ffffff`,.12),c=f5(o,`#12151c`,`#ffffff`),l={"--sh-bg-solid":t.bgSolid,"--sh-bg-rail":t.bgRail,"--sh-bg-side":t.bgSide,"--sh-bg-main":t.bgMain,"--sh-bg-card":t.bgCard,"--sh-bg-card-hover":t.bgCardHover,"--sh-bg-input":t.bgInput,"--sh-fg":t.fg,"--sh-fg2":t.fg2,"--sh-fg3":t.fg3,"--sh-line":t.line,"--sh-line-strong":t.lineStrong,"--sh-hover":t.hover,"--sh-inset-hi":n?`rgba(255, 255, 255, 0.94)`:`rgba(255, 255, 255, 0.05)`,"--sh-accent":i,"--sh-accent-fg":a,"--sh-ring":c5(i,n?.22:.3),"--sh-sel-bg":c5(i,n?.1:.16),"--sh-sel-line":c5(i,n?.42:.48),"--sh-sel-fg":t.fg,"--sh-primary":o,"--sh-primary-fg":c,"--sh-primary-hover":s,"--sh-danger":n?`#d9383a`:`#ef6668`,"--sh-danger-bg":n?`rgba(217, 56, 58, 0.09)`:`rgba(239, 102, 104, 0.15)`,"--sh-danger-line":n?`rgba(217, 56, 58, 0.3)`:`rgba(239, 102, 104, 0.38)`,"--sh-warn":n?`#b8640b`:`#e5a44c`,"--sh-shadow-xs":n?`0 1px 2px rgba(15, 23, 42, 0.06)`:`0 1px 2px rgba(0, 0, 0, 0.34)`,"--sh-shadow-sm":n?`0 2px 8px rgba(15, 23, 42, 0.07), inset 0 1px 0 rgba(255, 255, 255, 0.9)`:`0 2px 8px rgba(0, 0, 0, 0.38), inset 0 1px 0 rgba(255, 255, 255, 0.04)`,"--sh-shadow-md":n?`0 10px 28px rgba(15, 23, 42, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.95)`:`0 10px 28px rgba(0, 0, 0, 0.48), inset 0 1px 0 rgba(255, 255, 255, 0.05)`,"--sh-backdrop":n?`rgba(15, 23, 42, 0.28)`:`rgba(4, 6, 12, 0.6)`},u={"--SmartThemeBlurTintColor":t.bgCard,"--SmartThemeChatTintColor":t.bgSide,"--SmartThemeUserMesBlurTintColor":t.bgInput,"--SmartThemeBotMesBlurTintColor":t.bgCard,"--chat-tint-color":t.bgMain,"--blur-tint-color":t.bgSide};return{tone:t.tone,bootBg:t.bootBg,preview:{bg:t.bgRail,card:t.bgCard,accent:i,style:`flat`},vars:l,nativeOverrides:u,preset:t}}var _5={id:`light`,label:`极简`,icon:`fa-regular fa-sun`,category:`minimal`,surfaceStyle:`flat`,iconSet:`default`,description:`简洁纯色风格，内置多套明暗配色，仅美化书架与设置页`,optionsTitle:`极简配色`,preview:{bg:`#eff1f5`,card:`#ffffff`,accent:`#0066cc`,style:`flat`},capabilities:{shell:!0,reader:!1},defaultOptions:h5,normalizeOptions(e){let t=m5.has(e?.preset)?e.preset:h5.preset,n=m5.get(t);return{preset:t,accent:t5(e?.accent,n.accent)}},controls:[{type:`swatches`,key:`preset`,label:`精选纯色`,desc:`选择浅色或深色极简基调`,items:p5.map(e=>({id:e.id,label:e.label,title:e.title,swatch:e.swatch,accent:e.accent,patch:{accent:e.accent}}))},{type:`color`,key:`accent`,label:`强调色`,desc:`自定义按钮与高亮颜色`}],getLabel(e){return`极简 · ${(m5.get(e?.preset)||p5[0]).label}`},getIcon(e){return(m5.get(e?.preset)||p5[0]).tone===`dark`?`fa-solid fa-moon`:`fa-regular fa-sun`},getPreview(e){return g5(e).preview},getBootBg(e){return g5(e).bootBg},resolveTokens(e){let t=g5(e);return{tone:t.tone,vars:t.vars,nativeOverrides:t.nativeOverrides}}},v5=`BetterTavern - 文库纸`,y5=encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="32" height="28" viewBox="0 0 32 28"><defs><linearGradient id="m" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#8b929b"/><stop offset="35%" stop-color="#f2f4f7"/><stop offset="70%" stop-color="#aeb5be"/><stop offset="100%" stop-color="#767d87"/></linearGradient></defs><circle cx="24" cy="14" r="4.2" fill="#8b7760" fill-opacity="0.34"/><circle cx="24" cy="14" r="3.4" fill="#6f5d49" fill-opacity="0.58"/><rect x="1" y="7.5" width="24" height="3.6" rx="1.8" fill="url(#m)" stroke="#68707a" stroke-opacity="0.45" stroke-width="0.6"/><rect x="1" y="16.9" width="24" height="3.6" rx="1.8" fill="url(#m)" stroke="#68707a" stroke-opacity="0.45" stroke-width="0.6"/></svg>`),b5=encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="10" height="14" viewBox="0 0 12 16" fill="none"><path d="M6 0.6 V2.8" stroke="#6d99ba" stroke-width="1" stroke-linecap="round"/><path d="M2.6 7.4 C2.6 4.7 4 3.1 6 3.1 C8 3.1 9.4 4.7 9.4 7.4 C9.4 8.5 8.8 9.1 8.4 9.3 H3.6 C3.2 9.1 2.6 8.5 2.6 7.4 Z" fill="#a9d4ee" fill-opacity="0.38" stroke="#5b8eb3" stroke-width="1"/><path d="M6 9.3 V11.4" stroke="#6d99ba" stroke-width="0.9"/><path d="M4.7 11.4 H7.3 L7.8 15.2 L5.1 15.5 Z" fill="#f7efe1" stroke="#b8a58c" stroke-width="0.8"/></svg>`),x5=encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 12 12" fill="none"><path d="M6 1.2 C8.8 2.4 10.6 5.4 9.5 8.5 C8.5 10.6 5.6 10.8 4.4 9.4 C2.6 7.6 2.1 4.2 4.6 1.7 C5.1 2.7 5.8 2.8 6 1.2 Z" fill="#f0a89b" fill-opacity="0.48" stroke="#d57b6b" stroke-width="0.9"/></svg>`),S5=encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="88" height="12" viewBox="0 0 88 12" fill="none"><path d="M2 6 H33" stroke="#b8a790" stroke-opacity="0.52" stroke-width="0.8" stroke-linecap="round"/><path d="M55 6 H86" stroke="#b8a790" stroke-opacity="0.52" stroke-width="0.8" stroke-linecap="round"/><path d="M38 6 C40 3.6 42.5 3.6 44 6 C45.5 8.4 48 8.4 50 6" stroke="#6aa0c4" stroke-opacity="0.65" stroke-width="0.95" stroke-linecap="round"/><circle cx="44" cy="6" r="1.5" fill="#e69a8c" fill-opacity="0.72"/></svg>`),C5=encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="76" height="18" viewBox="0 0 76 18" fill="none"><path d="M4 11 C13 8.2 21 13.5 30 10.2" stroke="#85adc9" stroke-opacity="0.52" stroke-width="0.9" stroke-linecap="round"/><path d="M46 10.2 C55 13.5 63 8.2 72 11" stroke="#85adc9" stroke-opacity="0.52" stroke-width="0.9" stroke-linecap="round"/><path d="M38 1 V3.2" stroke="#8d7a64" stroke-opacity="0.62" stroke-width="0.9" stroke-linecap="round"/><path d="M34.5 7.4 C34.5 4.8 36 3.3 38 3.3 C40 3.3 41.5 4.8 41.5 7.4 C41.5 8.4 40.9 9 40.5 9.2 H35.5 C35.1 9 34.5 8.4 34.5 7.4 Z" fill="#b7dff7" fill-opacity="0.45" stroke="#5f93b8" stroke-opacity="0.72" stroke-width="0.9"/><path d="M38 9.2 V11.4" stroke="#8d7a64" stroke-opacity="0.58" stroke-width="0.8"/><path d="M36.7 11.4 H39.3 L39.9 16.4 L37.2 16.8 Z" fill="#fffaf0" stroke="#c7b59c" stroke-width="0.8"/><circle cx="24" cy="6.2" r="1.3" fill="#f0a89b" fill-opacity="0.68"/><circle cx="52.5" cy="6.4" r="1.1" fill="#a7d2ec" fill-opacity="0.72"/></svg>`),w5=encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="52" height="114" viewBox="0 0 56 124" fill="none"><g opacity="0.36"><path d="M28 0 L28 18" stroke="#9b8268" stroke-width="1.2"/><circle cx="28" cy="18.5" r="2" fill="#9bcce8"/><path d="M12 40 C12 26 19 19 28 19 C37 19 44 26 44 40 C44 46 41 49 39 51 L17 51 C15 49 12 46 12 40 Z" fill="#b7dff7" fill-opacity="0.46" stroke="#6aa5cb" stroke-width="1.2"/><path d="M15 42 C18 37 23 36 27 38 C30 34 36 35 39 39 C41 38 43 39 44 42 Z" fill="#ffffff" fill-opacity="0.88"/><path d="M17 36 C17.5 28 21.5 23 27 22" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/><ellipse cx="28" cy="51" rx="11.5" ry="2.2" fill="#d8effc" fill-opacity="0.42" stroke="#6aa5cb" stroke-width="1"/><path d="M28 21 L28 69" stroke="#9b8268" stroke-width="1"/><circle cx="28" cy="56" r="1.8" fill="#a7d2ec"/><path d="M21 68 L35 68 C35.5 85 37.5 102 40.5 117 L26.5 119.5 C23.5 104 21.5 86 21 68 Z" fill="#fffaf0" stroke="#cfbda2" stroke-width="1"/><circle cx="28" cy="72" r="1.3" fill="#ffffff" stroke="#c8b498" stroke-width="0.8"/><path d="M28 80 L28 100" stroke="#6f94b2" stroke-opacity="0.45" stroke-width="1" stroke-dasharray="2 3" stroke-linecap="round"/><circle cx="30.5" cy="108" r="2.2" fill="#efb2ba" fill-opacity="0.8"/></g></svg>`),T5=encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="112" height="20" viewBox="0 0 112 20" fill="none"><g opacity="0.46" font-family="ui-monospace,Consolas,sans-serif" font-size="8.5" fill="#8b7d6b"><text x="0" y="9">No.</text><line x1="18" y1="9.5" x2="54" y2="9.5" stroke="#9a8a74" stroke-width="0.8"/><text x="60" y="9">Date</text><line x1="83" y1="9.5" x2="112" y2="9.5" stroke="#9a8a74" stroke-width="0.8"/></g></svg>`),E5={modern:`'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei UI', 'Noto Sans SC', -apple-system, BlinkMacSystemFont, sans-serif`,serif:`'Source Han Serif SC', 'Noto Serif SC', 'Songti SC', 'STSong', 'LXGW WenKai', 'PingFang SC', 'Microsoft YaHei UI', serif`,tavern:`var(--mainFontFamily, 'PingFang SC', 'Microsoft YaHei UI', sans-serif)`};function e7(){return{name:v5,blur_strength:0,main_text_color:`rgba(42, 47, 55, 1)`,italics_text_color:`rgba(97, 107, 120, 1)`,underline_text_color:`rgba(230, 139, 120, 1)`,quote_text_color:`rgba(54, 105, 144, 1)`,blur_tint_color:`rgba(250, 246, 236, 0.98)`,chat_tint_color:`rgba(250, 246, 236, 1)`,user_mes_blur_tint_color:`rgba(250, 246, 236, 1)`,bot_mes_blur_tint_color:`rgba(250, 246, 236, 1)`,shadow_color:`rgba(0, 0, 0, 0)`,shadow_width:0,border_color:`rgba(162, 145, 122, 0.30)`,font_scale:1,fast_ui_mode:!0,waifuMode:!1,avatar_style:0,chat_display:0,noShadows:!0,timer_enabled:!1,timestamps_enabled:!0,timestamp_model_icon:!1,mesIDDisplay_enabled:!0,hideChatAvatars_enabled:!1,message_token_count_enabled:!1,expand_message_actions:!1,custom_css:`/* BetterTavern Built-in Theme: 晴日手账笔记本 (Paper Notebook) [btu-rev:14] */
:root {
    --pp-desk-bg: #ebe4d5;
    --pp-cover: #caa67e;
    --pp-cover-edge: #b38e66;
    --pp-page: #faf6ec;
    --pp-line-step: calc(var(--mainFontSize, 15px) * 2);
    --pp-line-pos: calc(var(--mainFontSize, 15px) * 1.72);
    --pp-page-line: rgba(154, 138, 116, 0.20);
    --pp-header-rule-1: rgba(226, 136, 122, 0.52);
    --pp-header-rule-2: rgba(74, 128, 168, 0.28);

    --pp-card-bg: #fffdf8;
    --pp-card-border: rgba(162, 145, 122, 0.30);
    --pp-user-line: rgba(210, 134, 114, 0.32);
    --pp-user-ink: #382d29;

    --pp-ink: #2a2f37;
    --pp-ink-soft: #5c6572;
    --pp-ink-muted: #828b97;
    --pp-accent: #4a80a8;
    --pp-accent-soft: rgba(74, 128, 168, 0.11);
    --pp-accent-border: rgba(74, 128, 168, 0.36);
    --pp-coral: #e68b78;
    --pp-coral-hover: #d87763;
    --pp-coral-soft: rgba(230, 139, 120, 0.15);
    --pp-mint: #58a682;
    --pp-rule: rgba(154, 138, 116, 0.26);
    --pp-rule-soft: rgba(154, 138, 116, 0.16);

    --pp-input-bg: #f4efe4;
    --pp-code-bg: rgba(244, 238, 226, 0.88);
    --pp-code-border: rgba(154, 138, 116, 0.28);
    --pp-draft-bg: rgba(246, 241, 231, 0.84);
    --pp-rd-font: ${E5.modern};

    /* 彻底覆写酒馆原生硬编码暗色变量，杜绝任何浅色界面/编辑框/世界书漏黑 */
    --black30a: rgba(124, 108, 86, 0.07);
    --black50a: rgba(124, 108, 86, 0.12);
    --black60a: rgba(124, 108, 86, 0.16);
    --black70a: rgba(124, 108, 86, 0.20);
    --black90a: rgba(124, 108, 86, 0.28);
    --grey10: #ebe4d6;
    --grey30: #dfd6c6;
    --grey30a: rgba(124, 108, 86, 0.10);
    --grey50: #9da4af;
    --grey70: #666f7b;
    --grey7070a: rgba(124, 108, 86, 0.22);
    --greyCAIbg: #f3ede1;
    --white20a: rgba(74, 128, 168, 0.07);
    --white30a: rgba(74, 128, 168, 0.12);
    --white50a: rgba(42, 47, 55, 0.45);
    --white70a: rgba(42, 47, 55, 0.74);
    --white100: #2a2f37;
    --reasoning-body-color: #5c6572;
    --reasoning-em-color: #6b7482;
    --reasoning-saturation: 0.9;
}

/* 阅读页两侧/上下悬浮工具条（实心厚手账纸卡，零透字穿帮） */
body.st-modern :is(#st-read-left, #st-read-right, #st-read-hint, #st-read-jumps, #st-read-more) {
    --rd-surface: rgba(252, 248, 240, 0.96);
    --rd-blur: none;
    --rd-hover: rgba(240, 234, 222, 0.98);
    --rd-fg: #2a2f37;
    --rd-fg-muted: #656e7a;
    --rd-border: rgba(154, 138, 116, 0.34);
    --rd-accent: #4a80a8;
    --rd-accent-bg: rgba(74, 128, 168, 0.13);
    --rd-accent-border: rgba(74, 128, 168, 0.44);
    --rd-shadow: 0 4px 16px rgba(72, 58, 40, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.92);
}

/* ==================================================================
 * L0 晴日窗边课桌底景（静态五层合成兜底；特效开启时由 #st-paper-fx 接管微动）
 * ================================================================== */

body:not(.st-shelf-open) {
    background-color: var(--pp-desk-bg);
    color-scheme: light;
}

body.st-modern:not(.st-shelf-open)[data-rd-skin='paper'][data-paper-backdrop='desk']::before {
    content: '';
    position: fixed;
    inset: 0;
    z-index: 0;
    pointer-events: none;
    background-color: var(--pp-desk-bg);
    background-image:
        var(--pp-chimes-url, none),
        var(--pp-curtain-url, none),
        var(--pp-props-url, none),
        var(--pp-scene-url, none);
    background-size: cover;
    background-position: center center;
    background-repeat: no-repeat;
}

body.st-modern:not(.st-shelf-open)[data-rd-skin='paper'][data-paper-backdrop='desk'] #st-fast-blur-layer {
    display: none !important;
}

body.st-modern:not(.st-shelf-open)[data-rd-skin='paper'][data-paper-backdrop='wallpaper'] {
    background-color: transparent;
}

body.st-modern:not(.st-shelf-open)[data-rd-skin='paper'][data-paper-backdrop='plain'] {
    background-color: var(--pp-desk-bg);
    background-image: linear-gradient(155deg, #f3ede0 0%, #e7decb 100%);
}

/* ==================================================================
 * L1 学生横线双线圈笔记本外壳（#sheld + #chat）
 * ================================================================== */

#sheld,
#chat,
#form_sheld {
    color-scheme: light;
    color: var(--pp-ink);
    text-shadow: none !important;
    -webkit-font-smoothing: auto;
    -moz-osx-font-smoothing: auto;
}

#sheld {
    background: var(--pp-page) !important;
    border: none !important;
    box-shadow: none !important;
}

/* 桌面宽屏：暖牛皮硬壳 + 左侧双环金属线圈 + 右侧 4 枚莫兰迪索引贴签 */
@media screen and (min-width: 1001px) {
    #sheld {
        top: calc(var(--topBarBlockSize, 0px) + 14px);
        height: calc(100dvh - var(--topBarBlockSize, 0px) - 28px);
        max-height: calc(100dvh - var(--topBarBlockSize, 0px) - 28px);
        border-radius: 10px 14px 14px 10px !important;
        overflow: visible !important;
        border: 1px solid rgba(176, 152, 122, 0.45) !important;
        box-shadow:
            0 0 0 6px var(--pp-cover),
            0 0 0 7px var(--pp-cover-edge),
            0 18px 46px rgba(62, 48, 32, 0.22),
            0 4px 14px rgba(62, 48, 32, 0.10) !important;
    }

    /* 左侧银色双环金属线圈（纯 SVG 纵向循环，零拉伸锯齿） */
    #sheld::before {
        content: '';
        position: absolute;
        top: 16px;
        bottom: 16px;
        left: -15px;
        width: 32px;
        z-index: 45;
        pointer-events: none;
        background-image: url("data:image/svg+xml,${y5}");
        background-repeat: repeat-y;
        background-position: left top;
        background-size: 32px 28px;
        filter: drop-shadow(0 1px 1px rgba(48, 38, 28, 0.16));
    }

    /* 右外沿 4 枚莫兰迪彩色索引贴签（樱粉 / 薄荷 / 柠黄 / 晴蓝） */
    #sheld::after {
        content: '';
        position: absolute;
        top: 52px;
        right: -17px;
        width: 11px;
        height: 224px;
        z-index: 25;
        pointer-events: none;
        background:
            linear-gradient(#f2b4bc, #f2b4bc) 0 0 / 11px 46px no-repeat,
            linear-gradient(#b4dfc3, #b4dfc3) 0 58px / 11px 46px no-repeat,
            linear-gradient(#f5df98, #f5df98) 0 116px / 11px 46px no-repeat,
            linear-gradient(#a7d2ec, #a7d2ec) 0 174px / 11px 46px no-repeat;
        border-radius: 0 4px 4px 0;
        filter: drop-shadow(2px 2px 3px rgba(66, 52, 36, 0.14));
    }

    #chat {
        border-radius: 10px 14px 0 0 !important;
        padding: 24px 28px 20px 42px;
    }

    #form_sheld {
        border-radius: 0 0 14px 10px;
        padding: 4px 26px 10px 42px;
    }
}

/* 纯净手账内页纸底（仅保留页顶红蓝双眉线；正文横线精准下沉到段落自身，永不错位劈字） */
#chat {
    background-color: var(--pp-page) !important;
    background-image: linear-gradient(
        180deg,
        transparent 0 10px,
        var(--pp-header-rule-1) 10px 11px,
        transparent 11px 14px,
        var(--pp-header-rule-2) 14px 15px,
        transparent 15px
    ) !important;
    background-size: 100% 24px !important;
    background-repeat: no-repeat !important;
    background-position: 0 0 !important;
    background-attachment: local !important;
    border: none !important;
    backdrop-filter: none !important;
    -webkit-backdrop-filter: none !important;
    color: var(--pp-ink) !important;
}

/* 清爽细纸卷滚动条 */
#sheld::-webkit-scrollbar,
#chat::-webkit-scrollbar,
#form_sheld::-webkit-scrollbar,
#chat *::-webkit-scrollbar {
    width: 9px;
    height: 9px;
    background: transparent !important;
}

#sheld::-webkit-scrollbar-button,
#chat::-webkit-scrollbar-button,
#form_sheld::-webkit-scrollbar-button,
#chat *::-webkit-scrollbar-button {
    display: none !important;
    width: 0 !important;
    height: 0 !important;
}

#sheld::-webkit-scrollbar-track,
#chat::-webkit-scrollbar-track,
#form_sheld::-webkit-scrollbar-track,
#chat *::-webkit-scrollbar-track {
    background: transparent !important;
    border: none !important;
    box-shadow: none !important;
}

#sheld::-webkit-scrollbar-thumb,
#chat::-webkit-scrollbar-thumb,
#form_sheld::-webkit-scrollbar-thumb,
#chat *::-webkit-scrollbar-thumb {
    background-color: rgba(138, 126, 110, 0.34) !important;
    border-radius: 999px !important;
    border: 2px solid transparent !important;
    background-clip: padding-box !important;
    min-height: 32px;
}

#sheld::-webkit-scrollbar-thumb:hover,
#chat::-webkit-scrollbar-thumb:hover,
#form_sheld::-webkit-scrollbar-thumb:hover,
#chat *::-webkit-scrollbar-thumb:hover {
    background-color: rgba(74, 128, 168, 0.56) !important;
}

@supports (-moz-appearance: none) {
    #sheld,
    #chat,
    #form_sheld {
        scrollbar-color: rgba(138, 126, 110, 0.42) transparent;
        scrollbar-width: thin;
    }
}

/* ==================================================================
 * L2 方案 A · 完全去气泡化的横线笔记流 + 极轻单行手账眉签
 * ================================================================== */

#chat .mes {
    position: relative;
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    padding: 12px 0 8px !important;
    margin: 0 !important;
    background: transparent !important;
    background-image: none !important;
    border: none !important;
    box-shadow: none !important;
    backdrop-filter: none !important;
    -webkit-backdrop-filter: none !important;
    color: var(--pp-ink);
}

#chat .mes::before {
    display: none !important;
    content: none !important;
}

#chat .mes.selected {
    background: rgba(230, 139, 120, 0.12) !important;
    border-radius: 8px;
    box-shadow: inset 0 0 0 1.5px rgba(230, 139, 120, 0.44) !important;
}

#chat .mes[is_system='true']:not(.smallSysMes) .mes_text {
    opacity: 0.78;
}

/* 批量删除复选框：与左上小头像平滑错开 */
#chat .mes input[type='checkbox'].del_checkbox {
    flex: 0 0 auto;
    position: relative;
    z-index: 6;
    margin: 4px 8px 0 0 !important;
    appearance: auto !important;
    -webkit-appearance: checkbox !important;
    accent-color: var(--pp-accent);
    background: transparent !important;
    border: none !important;
    filter: none !important;
}

#chat .mes input[type='checkbox'].del_checkbox::before,
#chat .mes input[type='checkbox'].del_checkbox::after {
    display: none !important;
    content: none !important;
}

#chat .mes:not([is_user='true']):has(.del_checkbox[style*='block']) .mesAvatarWrapper {
    left: 26px;
}

/* 极轻单行手账眉签中的小头像与无框印刷体编号（零胶囊、零边框、零挤占） */
#chat .mes:not(.smallSysMes) .mesAvatarWrapper {
    position: absolute !important;
    top: 12px;
    left: 0;
    right: 0;
    z-index: 4;
    display: flex !important;
    flex-direction: row !important;
    align-items: center;
    justify-content: flex-end;
    gap: 8px;
    height: 24px;
    margin: 0 !important;
    padding: 0 !important;
    background: transparent !important;
    border: none !important;
    box-shadow: none !important;
    transform: none !important;
    pointer-events: none;
}

#chat .mes:not(.smallSysMes) .mesAvatarWrapper .avatar {
    order: 0;
    margin: 0 auto 0 0 !important;
    width: 24px;
    height: 24px;
    flex: none;
    border-radius: 50% !important;
    overflow: hidden;
    border: 1.5px solid rgba(255, 253, 248, 0.94);
    box-shadow: 0 0 0 1px rgba(154, 138, 116, 0.28);
    transform: none !important;
    pointer-events: auto;
}

#chat .mes:not(.smallSysMes) .mesAvatarWrapper .avatar img {
    width: 100%;
    height: 100%;
    border-radius: 50% !important;
    border: none !important;
    box-shadow: none !important;
    object-fit: cover;
    object-position: center top;
}

#chat .mes .mesAvatarWrapper .mesIDDisplay {
    order: 1;
    display: inline-flex;
    align-items: center;
    gap: 3px;
    height: auto;
    padding: 0;
    border-radius: 0;
    background: transparent !important;
    border: none !important;
    color: var(--pp-ink-muted);
    font-family: ui-monospace, 'Cascadia Mono', Consolas, monospace;
    font-size: 11px;
    font-weight: 500;
    font-variant-numeric: tabular-nums;
    letter-spacing: 0.02em;
    opacity: 0.72;
    pointer-events: auto;
}

/* 角色编号旁轻挂一枚迷你玻璃风铃简笔小图标，用户编号旁轻缀一枚樱瓣 */
#chat .mes:not(.smallSysMes):not([is_user='true']) .mesAvatarWrapper .mesIDDisplay::before {
    content: '';
    display: inline-block;
    width: 10px;
    height: 14px;
    flex: none;
    background: url("data:image/svg+xml,${b5}") center / contain no-repeat;
    opacity: 0.85;
}

#chat .mes[is_user='true']:not(.smallSysMes) .mesAvatarWrapper .mesIDDisplay {
    color: #a86454;
    opacity: 0.76;
}

#chat .mes[is_user='true']:not(.smallSysMes) .mesAvatarWrapper .mesIDDisplay::before {
    content: '';
    display: inline-block;
    width: 10px;
    height: 10px;
    flex: none;
    background: url("data:image/svg+xml,${x5}") center / contain no-repeat;
    opacity: 0.88;
}

#chat .mes .mesAvatarWrapper .tokenCounterDisplay,
#chat .mes .mesAvatarWrapper .mes_timer {
    order: 2;
    font-family: ui-monospace, 'Cascadia Mono', Consolas, monospace;
    font-size: 11px;
    font-weight: 400;
    color: var(--pp-ink-muted);
    font-variant-numeric: tabular-nums;
    opacity: 0.62;
    pointer-events: auto;
}

#chat .mes .timestamp-icon {
    opacity: 0.56;
    font-size: 10.5px;
    color: var(--pp-ink-muted);
}

/* 角色消息：彻底去气泡框，透明直接铺于笔记本连续横线上，底栏中央缀极轻晴风分隔小纹饰 */
#chat .mes:not(.smallSysMes) .mes_block {
    position: relative;
    flex: 1 1 auto;
    display: flex;
    flex-direction: column;
    align-items: stretch;
    width: 100%;
    min-width: 0;
    margin: 0 !important;
    padding: 0 0 26px 0 !important;
    background: transparent !important;
    border: none !important;
    border-radius: 0 !important;
    box-shadow: none !important;
    overflow: visible !important;
}

#chat .mes:not(.smallSysMes):not([is_user='true']) .mes_block::after {
    content: '';
    position: absolute;
    left: 50%;
    bottom: 6px;
    width: 88px;
    height: 12px;
    transform: translateX(-50%);
    pointer-events: none;
    background: url("data:image/svg+xml,${S5}") center / contain no-repeat;
    opacity: 0.44;
}

/* 用户消息：与角色同纸同韵，零渐变底块、零硬竖墙，以右对齐排版 + 暖褐钢笔色与暖樱横线自然区分 */
#chat .mes[is_user='true']:not(.smallSysMes) {
    justify-content: flex-end;
}

#chat .mes[is_user='true']:not(.smallSysMes) .mesAvatarWrapper {
    top: 12px;
    left: auto;
    right: 0;
    flex-direction: row-reverse !important;
    justify-content: flex-start;
    gap: 7px;
}

#chat .mes[is_user='true']:not(.smallSysMes) .mesAvatarWrapper .avatar {
    margin: 0 !important;
}

#chat .mes[is_user='true']:not(.smallSysMes) .mesAvatarWrapper .tokenCounterDisplay,
#chat .mes[is_user='true']:not(.smallSysMes) .mesAvatarWrapper .mes_timer {
    display: none;
}

#chat .mes[is_user='true']:not(.smallSysMes) .mes_block {
    flex: 0 1 auto;
    width: fit-content;
    min-width: 0;
    max-width: min(82%, 680px);
    margin-left: auto !important;
    padding: 0 0 26px 0 !important;
    background: transparent !important;
    border: none !important;
    border-radius: 0 !important;
    box-shadow: none !important;
}

#chat .mes[is_user='true']:not(.smallSysMes) .mes_block:has(.edit_textarea) {
    width: 100%;
    max-width: 100%;
}

/* 极轻单行手账眉签：无底色、无通栏虚线，姓名与淡色时间戳同排收束 */
#chat .mes:not(.smallSysMes) .ch_name {
    position: static !important;
    display: flex;
    align-items: center;
    min-height: 24px;
    margin: 0 !important;
    padding: 0 96px 4px 32px !important;
    border: none !important;
    background: transparent !important;
    box-sizing: border-box;
}

#chat .mes[is_user='true']:not(.smallSysMes) .ch_name {
    justify-content: flex-end;
    padding: 0 62px 4px 0 !important;
}

body.hideChatAvatars #chat .mes:not(.smallSysMes):not([is_user='true']) .ch_name {
    padding-left: 0 !important;
}

body.hideChatAvatars #chat .mes[is_user='true']:not(.smallSysMes) .ch_name {
    padding-right: 32px !important;
}

#chat .mes:not(.smallSysMes) .ch_name > .flex-container:first-child {
    min-width: 0;
}

#chat .mes:not(.smallSysMes) .ch_name > .flex-container:first-child > .flex-container {
    display: flex;
    flex-wrap: wrap;
    flex-direction: row;
    align-items: baseline;
    column-gap: 8px;
    row-gap: 2px;
    min-width: 0;
}

#chat .mes[is_user='true']:not(.smallSysMes) .ch_name > .flex-container:first-child > .flex-container {
    flex-direction: row-reverse;
    justify-content: flex-start;
    text-align: right;
}

#chat .mes .ch_name .name_text {
    display: inline-block !important;
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-family: var(--pp-rd-font);
    font-size: 13.5px;
    font-weight: 600;
    line-height: 1.3;
    color: #365f80;
    letter-spacing: 0.015em;
}

#chat .mes[is_user='true'] .ch_name .name_text {
    color: #8f5143;
}

#chat .mes .ch_name .mes_ghost {
    font-size: 11.5px;
    color: var(--pp-ink-muted);
}

#chat .mes .ch_name .timestamp {
    position: static !important;
    transform: none !important;
    flex-basis: auto;
    margin: 0;
    font-family: ui-monospace, 'Cascadia Mono', Consolas, monospace;
    font-size: 11px;
    font-weight: 400;
    line-height: 1.25;
    color: var(--pp-ink-muted);
    opacity: 0.72;
    font-variant-numeric: tabular-nums;
}

#chat .mes[is_user='true']:not(.smallSysMes) .ch_name .timestamp {
    text-align: right;
}

/* 正文区：零内框边距，直接写在横线纸上，与笔记本左右版心完全齐平 */
#chat .mes:not(.smallSysMes) .mes_text {
    width: 100%;
    box-sizing: border-box;
    padding: 6px 0 4px !important;
    background: transparent !important;
    border: none !important;
}

#chat .mes .mes_text:empty {
    display: none;
}

/* 小型系统提示：居中轻淡印刷小条 */
#chat .mes.smallSysMes .mesAvatarWrapper {
    display: none !important;
}

#chat .mes.smallSysMes .mes_block {
    align-items: center;
    padding: 5px 14px !important;
    width: fit-content;
    max-width: 92%;
    margin: 0 auto !important;
    border-radius: 999px !important;
    background: rgba(255, 253, 248, 0.72) !important;
    border: 1px solid rgba(154, 138, 116, 0.24) !important;
    box-shadow: none !important;
}

#chat .mes.smallSysMes .ch_name {
    display: none;
}

#chat .mes.smallSysMes .mes_text {
    padding: 0 !important;
    font-size: calc(var(--mainFontSize, 15px) * 0.88);
    text-align: center;
    color: var(--pp-ink-soft) !important;
}

/* ==================================================================
 * 下置对称页脚操作栏与 Swipe（低存在感轻隐，悬停即显，零碰撞）
 * ================================================================== */

#chat .mes .ch_name .mes_buttons {
    position: absolute;
    bottom: 0;
    left: 0;
    z-index: 5;
    align-items: center;
    gap: 2px;
    padding: 2px;
    border-radius: 8px;
    opacity: 0.34;
    transition: opacity 150ms ease, background-color 150ms ease, box-shadow 150ms ease;
}

#chat .mes[is_user='true'] .ch_name .mes_buttons {
    left: auto;
    right: 0;
}

#chat .mes:hover .ch_name .mes_buttons,
#chat .mes:focus-within .ch_name .mes_buttons,
#chat .mes .ch_name .mes_buttons:has(.extraMesButtons[style*='flex']) {
    opacity: 1;
}

#chat .mes .ch_name .mes_buttons:has(.extraMesButtons[style*='flex']) {
    background: rgba(255, 253, 248, 0.98);
    box-shadow: 0 0 0 1px var(--pp-card-border), 0 4px 12px rgba(72, 58, 40, 0.12);
    flex-wrap: wrap;
    max-width: calc(100% - 20px);
    z-index: 8;
}

#chat .mes .extraMesButtons {
    align-items: center;
    gap: 2px;
    flex-wrap: wrap;
}

#chat .mes .mes_button,
#chat .mes .extraMesButtons > div {
    width: 24px;
    height: 24px;
    line-height: 24px;
    text-align: center;
    padding: 0 !important;
    border-radius: 6px;
    font-size: 12px;
    color: var(--pp-ink-soft) !important;
    opacity: 0.88 !important;
    filter: none !important;
    text-shadow: none !important;
    transition: background-color 130ms ease, color 130ms ease;
}

#chat .mes .mes_button:hover,
#chat .mes .extraMesButtons > div:hover {
    background: var(--pp-accent-soft);
    color: var(--pp-accent) !important;
    opacity: 1 !important;
}

/* 编辑态按钮与编辑框（彻底杜绝 50% 黑底吃字） */
#chat .mes .ch_name .mes_edit_buttons {
    position: absolute;
    bottom: 0;
    left: 0;
    z-index: 7;
    align-items: center;
    gap: 4px;
    float: none;
    filter: none !important;
}

#chat .mes[is_user='true'] .ch_name .mes_edit_buttons {
    left: auto;
    right: 0;
}

#chat .mes .mes_edit_buttons .menu_button,
#chat .mes .mes_reasoning_actions .edit_button {
    width: 24px;
    height: 24px;
    min-width: 24px;
    padding: 0 !important;
    border-radius: 6px !important;
    background: var(--pp-card-bg) !important;
    border: 1px solid var(--pp-card-border) !important;
    color: var(--pp-ink) !important;
    opacity: 0.94 !important;
    font-size: 11.5px !important;
    filter: none !important;
    text-shadow: none !important;
}

#chat .mes .mes_edit_buttons .mes_edit_done.menu_button,
#chat .mes .mes_reasoning_actions .mes_reasoning_edit_done.edit_button {
    background: var(--pp-accent) !important;
    border-color: var(--pp-accent) !important;
    color: #ffffff !important;
}

#chat .mes .mes_edit_buttons .mes_edit_cancel.menu_button,
#chat .mes .mes_reasoning_actions .mes_reasoning_edit_cancel.edit_button {
    background: var(--pp-coral-soft) !important;
    border-color: rgba(230, 139, 120, 0.44) !important;
    color: #b44a3a !important;
}

#chat .mes .edit_textarea,
#chat .mes .reasoning_edit_textarea {
    width: 100%;
    padding: 10px 12px !important;
    border-radius: 8px !important;
    background: var(--pp-card-bg) !important;
    background-color: var(--pp-card-bg) !important;
    border: 1.5px solid var(--pp-accent-border) !important;
    color: var(--pp-ink) !important;
    font-family: var(--pp-rd-font) !important;
    font-size: var(--mainFontSize, 15px) !important;
    line-height: 1.75 !important;
    text-shadow: none !important;
    box-shadow: inset 0 1px 2px rgba(72, 58, 40, 0.06) !important;
}

#chat .mes .edit_textarea:focus,
#chat .mes .reasoning_edit_textarea:focus {
    border-color: var(--pp-accent) !important;
    box-shadow: 0 0 0 3px rgba(74, 128, 168, 0.16) !important;
}

/* Swipe 切回复控件停靠右下角，与左下操作栏完全对称零碰撞 */
#chat .mes .swipeRightBlock {
    position: absolute;
    right: 0;
    bottom: 6px;
    z-index: 5;
    display: flex;
    flex-direction: row-reverse !important;
    align-items: center;
    gap: 2px;
    height: 24px;
}

#chat .mes .swipe_left {
    position: absolute;
    left: auto !important;
    right: 72px !important;
    bottom: 6px !important;
    z-index: 5;
    width: 24px;
    height: 24px;
    border-radius: 6px;
    font-size: 12.5px;
    color: var(--pp-ink-soft);
    text-shadow: none;
    transition: opacity 150ms ease, background-color 130ms ease, color 130ms ease;
}

#chat .mes .swipe_right {
    position: static;
    width: 24px;
    height: 24px;
    border-radius: 6px;
    font-size: 12.5px;
    color: var(--pp-ink-soft);
    text-shadow: none;
    transition: opacity 150ms ease, background-color 130ms ease, color 130ms ease;
}

#chat .mes .swipe_left:hover,
#chat .mes .swipe_right:hover {
    background: var(--pp-accent-soft);
    color: var(--pp-accent);
    opacity: 1 !important;
}

#chat .mes .swipes-counter {
    min-width: 42px;
    height: 24px;
    margin: 0 !important;
    padding: 0 4px;
    align-items: center;
    font-family: ui-monospace, 'Cascadia Mono', Consolas, monospace;
    font-size: 11px;
    color: var(--pp-ink-muted);
    text-shadow: none;
}

/* ==================================================================
 * 锐利清晰的日轻阅读排版（整数倍行高 2em + 段落基线自贴横线，数学零错位）
 * ================================================================== */

#chat .mes .mes_text {
    font-family: var(--pp-rd-font);
    font-size: var(--mainFontSize, 15px);
    font-weight: 400;
    line-height: var(--pp-line-step);
    letter-spacing: 0.015em;
    color: var(--pp-ink) !important;
    text-align: left;
    text-shadow: none !important;
    -webkit-font-smoothing: auto;
    -moz-osx-font-smoothing: auto;
}

#chat .mes .mes_text p {
    margin: 0 0 0.85em;
    text-indent: 0;
    line-height: var(--pp-line-step);
}

#chat .mes .mes_text p:last-child {
    margin-bottom: 0;
}

/* 横线精准绑定在文本段落 / 列表项 / 裸文本容器自身，无论字号与前方元素高度如何变化均稳贴字脚 */
#chat .mes:not(.smallSysMes) .mes_text p:not(:has(img, video, iframe, canvas, svg)),
#chat .mes:not(.smallSysMes) .mes_text li:not(:has(ul, ol, pre, table, img, video, iframe)),
#chat .mes:not(.smallSysMes) .mes_text:not(:has(p, div, pre, table, ul, ol, blockquote, h1, h2, h3, h4, hr, img, video, iframe, details)) {
    background-image: linear-gradient(
        180deg,
        transparent 0 calc(var(--pp-line-pos) - 1px),
        var(--pp-page-line) calc(var(--pp-line-pos) - 1px) var(--pp-line-pos),
        transparent var(--pp-line-pos) var(--pp-line-step)
    );
    background-size: 100% var(--pp-line-step);
    background-repeat: repeat-y;
    background-origin: content-box;
    background-position: 0 0;
}

/* 用户正文：短句自然贴右齐平，长段自动保持左对齐易读，配以温润暖樱细横线与暖褐墨色 */
#chat .mes[is_user='true']:not(.smallSysMes) .mes_text {
    color: var(--pp-user-ink) !important;
}

#chat .mes[is_user='true']:not(.smallSysMes) .mes_text p:not(:has(img, video, iframe, canvas, svg)) {
    width: fit-content;
    max-width: 100%;
    margin-left: auto;
    background-image: linear-gradient(
        180deg,
        transparent 0 calc(var(--pp-line-pos) - 1px),
        var(--pp-user-line) calc(var(--pp-line-pos) - 1px) var(--pp-line-pos),
        transparent var(--pp-line-pos) var(--pp-line-step)
    );
}

#chat .mes[is_user='true']:not(.smallSysMes) .mes_text:not(:has(p, div, pre, table, ul, ol, blockquote, h1, h2, h3, h4, hr, img, video, iframe, details)) {
    width: fit-content;
    margin-left: auto;
    background-image: linear-gradient(
        180deg,
        transparent 0 calc(var(--pp-line-pos) - 1px),
        var(--pp-user-line) calc(var(--pp-line-pos) - 1px) var(--pp-line-pos),
        transparent var(--pp-line-pos) var(--pp-line-step)
    );
}

#chat .mes .mes_text sup,
#chat .mes .mes_text sub {
    line-height: 0;
}

#chat .mes .mes_text strong,
#chat .mes .mes_text b {
    color: #1c2128;
    font-weight: 600;
}

#chat .mes .mes_text q {
    color: #366990 !important;
}

#chat .mes .mes_text em,
#chat .mes .mes_text i {
    color: #616b78;
}

#chat .mes .mes_text h1,
#chat .mes .mes_text h2,
#chat .mes .mes_text h3,
#chat .mes .mes_text h4 {
    color: var(--pp-ink);
    font-weight: 600;
    line-height: 1.4;
    margin: 1.05em 0 0.48em;
}

#chat .mes .mes_text h1:first-child,
#chat .mes .mes_text h2:first-child,
#chat .mes .mes_text h3:first-child {
    margin-top: 0;
}

#chat .mes .mes_text h1::before,
#chat .mes .mes_text h2::before {
    content: '';
    display: inline-block;
    width: 3px;
    height: 0.9em;
    margin-right: 0.48em;
    vertical-align: -0.08em;
    border-radius: 2px;
    background: var(--pp-coral);
}

#chat .mes .mes_text ul,
#chat .mes .mes_text ol {
    margin: 0.45em 0 0.78em;
    padding-left: 1.5em;
}

#chat .mes .mes_text li {
    margin-bottom: 0.28em;
}

#chat .mes .mes_text blockquote {
    margin: 10px 0;
    padding: 9px 14px;
    border: 1px solid rgba(74, 128, 168, 0.20);
    border-left: 3px solid var(--pp-accent);
    border-radius: 0 8px 8px 0;
    background: rgba(248, 250, 252, 0.72);
    color: var(--pp-ink-soft);
}

#chat .mes .mes_text blockquote blockquote {
    background: rgba(254, 246, 243, 0.74);
    border-left-color: var(--pp-coral);
}

#chat .mes .mes_text hr {
    height: 1px;
    border: none;
    margin: 18px 8%;
    opacity: 0.75;
    background: linear-gradient(90deg, transparent, rgba(154, 138, 116, 0.45) 20%, rgba(154, 138, 116, 0.45) 80%, transparent);
}

#chat .mes .mes_text mark:not(.note-btu-hl) {
    background: rgba(246, 224, 146, 0.62);
    color: inherit;
    padding: 0.04em 0.2em;
    border-radius: 3px;
}

#chat .mes .mes_text u,
#chat .mes .mes_text ins {
    text-decoration-color: rgba(230, 139, 120, 0.72);
    text-underline-offset: 4px;
}

#chat .mes .mes_text a {
    color: var(--pp-accent);
    text-decoration-color: rgba(74, 128, 168, 0.42);
    text-underline-offset: 3px;
}

#chat .mes .mes_text code {
    padding: 0.05em 0.34em;
    border-radius: 5px;
    background: var(--pp-code-bg);
    border: 1px solid var(--pp-code-border);
    color: #355068;
    font-size: 0.88em;
    line-height: 1;
}

#chat .mes .mes_text pre {
    margin: 10px 0;
    padding: 12px 14px;
    border-radius: 8px;
    background: var(--pp-code-bg) !important;
    border: 1px solid var(--pp-code-border) !important;
    overflow-x: auto;
    max-width: 100%;
}

#chat .mes .mes_text pre code {
    background: transparent;
    border: none;
    padding: 0;
    color: var(--pp-ink);
    line-height: 1.65;
    white-space: pre;
}

#chat .mes .mes_text pre code .hljs-comment,
#chat .mes .mes_text pre code .hljs-quote { color: #8c877c; font-style: italic; }
#chat .mes .mes_text pre code .hljs-keyword,
#chat .mes .mes_text pre code .hljs-selector-tag,
#chat .mes .mes_text pre code .hljs-literal,
#chat .mes .mes_text pre code .hljs-name { color: #366990; font-weight: 600; }
#chat .mes .mes_text pre code .hljs-string,
#chat .mes .mes_text pre code .hljs-regexp,
#chat .mes .mes_text pre code .hljs-addition { color: #3e7a56; }
#chat .mes .mes_text pre code .hljs-number,
#chat .mes .mes_text pre code .hljs-symbol,
#chat .mes .mes_text pre code .hljs-bullet,
#chat .mes .mes_text pre code .hljs-meta { color: #b86246; }
#chat .mes .mes_text pre code .hljs-title,
#chat .mes .mes_text pre code .hljs-section,
#chat .mes .mes_text pre code .hljs-built_in { color: #2b587a; font-weight: 600; }
#chat .mes .mes_text pre code .hljs-type,
#chat .mes .mes_text pre code .hljs-class .hljs-title { color: #7a548e; }
#chat .mes .mes_text pre code .hljs-variable { color: #2a2f37; }
#chat .mes .mes_text pre code .hljs-deletion { color: #b84b49; }

#chat .mes .mes_text table {
    border-collapse: collapse;
    margin: 10px 0;
    max-width: 100%;
    overflow-x: auto;
    background: rgba(255, 253, 248, 0.72);
}

#chat .mes .mes_text th,
#chat .mes .mes_text td {
    border: 1px solid var(--pp-rule);
    padding: 6px 10px;
}

#chat .mes .mes_text th {
    background: var(--pp-accent-soft);
    color: var(--pp-ink);
    font-weight: 600;
}

#chat .mes .mes_text ::selection,
#chat .mes .mes_text::selection {
    background: rgba(74, 128, 168, 0.22);
}

/* 思维链折叠草稿纸条（正确命中真实类名 .mes_reasoning） */
#chat .mes .mes_reasoning_details {
    margin: 6px 0 4px !important;
    border-radius: 8px;
    background: var(--pp-draft-bg);
    border: 1px dashed rgba(146, 132, 112, 0.38);
    overflow: hidden;
}

#chat .mes .mes_reasoning_details .mes_reasoning_summary {
    margin: 0 !important;
    padding: 6px 10px;
    align-items: center;
}

#chat .mes .mes_reasoning_header {
    background: transparent !important;
    border: none !important;
    margin: 0 !important;
    padding: 2px 20px 2px 4px !important;
    color: var(--pp-ink-soft) !important;
    font-size: calc(var(--mainFontSize, 15px) * 0.88);
    text-shadow: none !important;
}

#chat .mes .mes_reasoning {
    margin: 0 !important;
    padding: 8px 12px 10px !important;
    border-left: none !important;
    border-top: 1px dashed rgba(146, 132, 112, 0.26);
    background: transparent !important;
    color: var(--pp-ink-soft) !important;
    font-family: var(--pp-rd-font);
    font-size: calc(var(--mainFontSize, 15px) * 0.92);
    font-weight: 400;
    line-height: 1.72;
    text-shadow: none !important;
}

/* 媒体附件与 TauriTavern 工具调用/生成信息条（轻隐融入纸面） */
#chat .mes .mes_media_wrapper,
#chat .mes .mes_file_wrapper {
    padding: 4px 0 6px;
}

#chat .mes .mes_media_wrapper img,
#chat .mes .mes_media_wrapper video {
    border-radius: 8px;
    border: 1px solid var(--pp-card-border);
}

#chat .mes .mes_generation_info {
    margin: 2px 0 2px;
    padding: 0;
    background: transparent;
    border: none;
    color: var(--pp-ink-muted);
    font-size: 11px;
    opacity: 0.72;
}

#chat .mes .mes_tool_calls {
    margin: 6px 0 4px;
    border-radius: 8px;
    background: var(--pp-draft-bg);
    border: 1px solid var(--pp-rule);
    color: var(--pp-ink-soft);
}

/* ==================================================================
 * L3 轻巧融纸型输入槽 + 纯 CSS 自动折叠快速回复栏（参考玻璃主题）
 * ================================================================== */

#form_sheld {
    position: relative;
    z-index: 40 !important;
    overflow: visible !important;
    background: linear-gradient(180deg, rgba(250, 246, 236, 0.72) 0%, var(--pp-page) 14px) !important;
    border-top: 1px solid rgba(154, 138, 116, 0.14);
    box-sizing: border-box;
    padding: 5px 10px 7px;
}

#send_form {
    position: relative;
    z-index: 2;
    overflow: visible !important;
    background: rgba(255, 253, 248, 0.56) !important;
    border: 1px solid rgba(154, 138, 116, 0.24) !important;
    border-radius: 10px !important;
    box-shadow: none !important;
    color: var(--pp-ink) !important;
    backdrop-filter: none !important;
    -webkit-backdrop-filter: none !important;
    transition: background-color 140ms ease, border-color 140ms ease, box-shadow 140ms ease;
}

#send_form:focus-within {
    background: rgba(255, 253, 248, 0.88) !important;
    border-color: var(--pp-accent-border) !important;
    box-shadow: 0 0 0 2.5px rgba(74, 128, 168, 0.11) !important;
}

#send_form::before {
    content: none !important;
    display: none !important;
}

/* 输入栏底排中央留白处轻印一枚迷你风铃与微风线稿，零干扰不挡输入与点击 */
#send_form::after {
    content: '';
    position: absolute;
    left: 50%;
    bottom: 6px;
    width: 76px;
    height: 18px;
    z-index: 0;
    pointer-events: none;
    transform: translateX(-50%);
    background: url("data:image/svg+xml,${C5}") center / contain no-repeat;
    opacity: 0.44;
}

#nonQRFormItems {
    position: relative;
    z-index: 1;
    display: grid !important;
    grid-template-columns: minmax(0, 1fr) auto;
    grid-template-rows: auto auto;
    align-items: center;
    row-gap: 2px;
    column-gap: 6px;
    padding: 5px 8px 5px !important;
    box-sizing: border-box;
}

#send_textarea {
    grid-column: 1 / -1;
    grid-row: 1;
    width: 100% !important;
    min-height: 28px !important;
    height: auto;
    padding: 2px 4px !important;
    margin: 0 !important;
    background: transparent !important;
    border: none !important;
    border-radius: 0 !important;
    box-shadow: none !important;
    color: var(--pp-ink) !important;
    font-family: var(--pp-rd-font) !important;
    font-size: var(--mainFontSize, 15px) !important;
    line-height: 1.5 !important;
    text-shadow: none !important;
    resize: none !important;
}

#send_textarea::placeholder {
    color: var(--pp-ink-muted) !important;
    text-align: left !important;
    opacity: 0.72;
}

#leftSendForm {
    grid-column: 1;
    grid-row: 2;
    display: flex;
    align-items: center;
    gap: 3px;
    padding: 0 !important;
}

#rightSendForm {
    grid-column: 2;
    grid-row: 2;
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 4px;
    padding: 0 !important;
}

#leftSendForm > div,
#rightSendForm > div:not(.mes_stop):not(#send_but) {
    width: 26px !important;
    height: 26px !important;
    border-radius: 7px !important;
    color: var(--pp-ink-soft) !important;
    font-size: 14px !important;
    opacity: 0.84 !important;
    filter: none !important;
    text-shadow: none !important;
    transition: background-color 130ms ease, color 130ms ease;
}

#leftSendForm > div:hover,
#rightSendForm > div:not(.mes_stop):not(#send_but):hover {
    background: var(--pp-accent-soft) !important;
    color: var(--pp-accent) !important;
    opacity: 1 !important;
    filter: none !important;
}

/* 暖樱珊瑚粉圆角纸飞机发送键（更轻巧紧凑） */
#rightSendForm #send_but {
    width: 30px !important;
    height: 26px !important;
    border-radius: 8px !important;
    background: var(--pp-coral) !important;
    color: #ffffff !important;
    font-size: 13px !important;
    opacity: 1 !important;
    filter: none !important;
    text-shadow: none !important;
    box-shadow: 0 1px 4px rgba(230, 139, 120, 0.30);
    transition: background-color 130ms ease, transform 110ms ease;
}

#rightSendForm #send_but:hover {
    background: var(--pp-coral-hover) !important;
    filter: none !important;
}

#rightSendForm #send_but:active {
    transform: scale(0.95);
}

/* 停止生成钮（不覆写原生 display，确保 block/flex 下图标均绝对居中） */
#send_form .mes_stop {
    width: 30px !important;
    height: 26px !important;
    margin: 0 !important;
    padding: 0 !important;
    border-radius: 8px !important;
    background: rgba(208, 86, 82, 0.14) !important;
    border: 1px solid rgba(208, 86, 82, 0.28) !important;
    color: #c24642 !important;
    opacity: 1 !important;
    font-size: 13px !important;
    line-height: 24px !important;
    text-align: center !important;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    text-shadow: none !important;
    filter: none !important;
}

#send_form .mes_stop:hover {
    background: rgba(208, 86, 82, 0.22) !important;
    border-color: rgba(208, 86, 82, 0.42) !important;
}

/* 快速回复栏（#qr--bar）：纯 CSS 常态折叠收纳，仅在聚焦输入框或悬停时向上浮出展开 */
#qr--popoutTrigger {
    flex-grow: 1;
    max-width: 100%;
    max-height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 5px;
}

#qr--bar {
    position: absolute !important;
    bottom: calc(100% + 6px);
    left: 0;
    right: 0;
    z-index: 0;
    min-height: 0 !important;
    max-height: 0 !important;
    padding: 0 10px !important;
    margin: 0 !important;
    overflow: hidden !important;
    opacity: 0 !important;
    gap: 6px;
    border-radius: 12px !important;
    border: 0 solid transparent !important;
    background: rgba(255, 253, 248, 0.97) !important;
    box-shadow: none !important;
    backdrop-filter: none !important;
    -webkit-backdrop-filter: none !important;
    box-sizing: border-box;
    transition: max-height 220ms ease, padding 220ms ease, opacity 160ms ease, border-color 160ms ease;
}

#form_sheld:has(#send_textarea:focus-within) #qr--bar:has(:not(.qr--buttons):not(#qr--popoutTrigger)),
#send_form:has(#send_textarea:focus-within) #qr--bar:has(:not(.qr--buttons):not(#qr--popoutTrigger)),
#qr--bar:has(:not(.qr--buttons):not(#qr--popoutTrigger)):hover,
#qr--bar:has(:not(.qr--buttons):not(#qr--popoutTrigger)):focus-within,
#qr--bar:has(:not(.qr--buttons):not(#qr--popoutTrigger)):active {
    max-height: 92px !important;
    padding: 8px 10px !important;
    z-index: 100;
    overflow-y: auto !important;
    opacity: 1 !important;
    border: 1px solid var(--pp-card-border) !important;
    box-shadow:
        inset 0 1px 0 rgba(255, 255, 255, 0.94),
        0 8px 22px rgba(72, 58, 40, 0.14) !important;
}

#form_sheld:has(#send_textarea:focus-within) #qr--bar.popoutVisible:has(:not(.qr--buttons):not(#qr--popoutTrigger)),
#send_form:has(#send_textarea:focus-within) #qr--bar.popoutVisible:has(:not(.qr--buttons):not(#qr--popoutTrigger)),
#qr--bar.popoutVisible:has(:not(.qr--buttons):not(#qr--popoutTrigger)):hover,
#qr--bar.popoutVisible:has(:not(.qr--buttons):not(#qr--popoutTrigger)):focus-within,
#qr--bar.popoutVisible:has(:not(.qr--buttons):not(#qr--popoutTrigger)):active {
    padding-right: 2.5em !important;
}

#send_form:has(#send_but:active) #qr--bar,
#send_form:has(#mes_stop:active) #qr--bar {
    max-height: 0 !important;
    padding: 0 10px !important;
    opacity: 0 !important;
}

#qr--bar:empty {
    display: none;
}

#qr--bar .menu_button,
#qr--bar .qr--button {
    border-radius: 999px !important;
    padding: 4px 11px !important;
    background: var(--pp-page) !important;
    border: 1px solid var(--pp-card-border) !important;
    color: var(--pp-ink) !important;
    font-size: 12px !important;
    text-shadow: none !important;
    filter: none !important;
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.86);
}

#qr--bar .menu_button:hover,
#qr--bar .qr--button:hover {
    border-color: var(--pp-accent-border) !important;
    background: var(--pp-accent-soft) !important;
    color: var(--pp-accent) !important;
}

/* ==================================================================
 * 原生表单、世界书与下拉框全量浅色防漏黑（独立导出主题亦完美可用）
 * ================================================================== */

textarea:not(#send_textarea),
.text_pole,
select {
    background-color: var(--pp-card-bg);
    color: var(--pp-ink);
    border-color: var(--pp-card-border);
    text-shadow: none;
}

input:disabled,
textarea:disabled,
select:disabled {
    filter: none !important;
}

select option {
    background-color: var(--pp-card-bg);
    color: var(--pp-ink);
}

select option:not(:checked) {
    background-color: var(--pp-card-bg);
    color: var(--pp-ink);
}

#world_popup,
#WorldInfo .world_entry .wi-card-entry {
    background-color: var(--pp-card-bg);
    color: var(--pp-ink);
    border-color: var(--pp-card-border);
}

/* ==================================================================
 * 手机与窄屏响应式（<= 1000px：清爽满宽手账页 + 晴日风铃与莫兰迪侧签）
 * ================================================================== */

@media screen and (max-width: 1000px) {
    body.st-modern:not(.st-shelf-open)[data-rd-skin='paper'][data-paper-backdrop='desk']::before {
        display: none;
    }

    #sheld {
        top: var(--topBarBlockSize, 0px);
        height: calc(100dvh - var(--topBarBlockSize, 0px));
        max-height: calc(100dvh - var(--topBarBlockSize, 0px));
        border-radius: 0 !important;
        border: none !important;
        box-shadow: none !important;
        overflow-x: hidden !important;
        box-sizing: border-box;
    }

    #sheld::before {
        display: none !important;
        content: none !important;
    }

    /* 右侧贴边 4 枚极窄莫兰迪彩色索引贴签（4px 贴边不遮字） */
    #sheld::after {
        content: '' !important;
        display: block !important;
        position: absolute;
        top: 18%;
        right: 0;
        width: 4px;
        height: 136px;
        z-index: 42;
        pointer-events: none;
        background:
            linear-gradient(#f2b4bc, #f2b4bc) 0 0 / 4px 28px no-repeat,
            linear-gradient(#b4dfc3, #b4dfc3) 0 36px / 4px 28px no-repeat,
            linear-gradient(#f5df98, #f5df98) 0 72px / 4px 28px no-repeat,
            linear-gradient(#a7d2ec, #a7d2ec) 0 108px / 4px 28px no-repeat;
        border-radius: 3px 0 0 3px;
        opacity: 0.90;
    }

    /* 手机端清爽手账内页：右上晴日天光 + 迷你玻璃风铃水印 + 顶部 No./Date 双眉线 */
    #chat {
        border-radius: 0 !important;
        padding: 36px 14px 14px;
        background-image:
            url("data:image/svg+xml,${w5}"),
            url("data:image/svg+xml,${T5}"),
            linear-gradient(
                180deg,
                transparent 0 26px,
                var(--pp-header-rule-1) 26px 27px,
                transparent 27px 30px,
                var(--pp-header-rule-2) 30px 31px,
                transparent 31px
            ),
            radial-gradient(
                ellipse 72% 34% at 96% 0%,
                rgba(167, 210, 236, 0.20),
                rgba(255, 245, 216, 0.14) 52%,
                transparent 82%
            ) !important;
        background-size: 46px 102px, 112px 20px, 100% 34px, 100% 240px !important;
        background-repeat: no-repeat, no-repeat, no-repeat, no-repeat !important;
        background-position: right 6px top 2px, right 54px top 10px, 0 0, right top !important;
        background-attachment: scroll, local, local, scroll !important;
    }

    #form_sheld {
        padding: 4px 10px calc(6px + env(safe-area-inset-bottom, 0px));
    }

    #chat .mes:not(.smallSysMes) .mesAvatarWrapper {
        top: 13px;
        left: 0;
        right: 0;
        height: 28px;
    }

    #chat .mes[is_user='true']:not(.smallSysMes) .mesAvatarWrapper {
        top: 13px;
        left: auto;
        right: 0;
    }

    #chat .mes:not(.smallSysMes) .mesAvatarWrapper .avatar {
        width: 26px;
        height: 26px;
    }

    #chat .mes:not(.smallSysMes) .ch_name {
        min-height: 28px;
        padding: 0 76px 4px 34px !important;
    }

    #chat .mes[is_user='true']:not(.smallSysMes) .mes_block {
        min-width: 0;
        max-width: 92%;
        padding: 0 0 24px 0 !important;
    }

    #chat .mes[is_user='true']:not(.smallSysMes) .ch_name {
        padding: 0 64px 4px 0 !important;
    }

    body.hideChatAvatars #chat .mes[is_user='true']:not(.smallSysMes) .ch_name {
        padding-right: 36px !important;
    }

    #chat .mes:not(.smallSysMes) .mes_text {
        padding: 5px 0 4px !important;
    }

    #chat .mes .mes_reasoning_details {
        margin: 6px 0 4px !important;
    }

    #chat .mes .mes_media_wrapper,
    #chat .mes .mes_file_wrapper {
        padding: 4px 0 6px;
    }

    #chat .mes .ch_name .mes_buttons {
        opacity: 0.68;
    }

    #send_textarea {
        min-height: 26px !important;
        padding: 2px 4px !important;
        font-size: 14px !important;
    }

    #send_textarea::placeholder {
        font-size: 13px !important;
        letter-spacing: 0 !important;
    }
}

@media screen and (max-width: 480px) {
    #chat {
        padding-left: 12px;
        padding-right: 12px;
    }

    #chat .mes:not(.smallSysMes) .mesAvatarWrapper .tokenCounterDisplay,
    #chat .mes:not(.smallSysMes) .mesAvatarWrapper .mes_timer {
        display: none;
    }

    #chat .mes:not(.smallSysMes):not([is_user='true']) .ch_name {
        padding-right: 48px !important;
    }
}`}}var t7=new URL(new URL(`desk-base.webp`,import.meta.url).href,``+import.meta.url).href,n7=new URL(new URL(`desk-props.webp`,import.meta.url).href,``+import.meta.url).href,r7=new URL(new URL(`desk-curtain.webp`,import.meta.url).href,``+import.meta.url).href,i7=new URL(new URL(`desk-chimes.webp`,import.meta.url).href,``+import.meta.url).href,a7=new Set([`desk`,`wallpaper`,`plain`]),o7=new Set([`modern`,`serif`,`tavern`]),s7={backdrop:`desk`,font:`modern`,breeze:!0},c7={"--sh-bg-solid":`#f6f1e6`,"--sh-bg-rail":`#f3ece0`,"--sh-bg-side":`#f7f2e7`,"--sh-bg-main":`#faf6ec`,"--sh-bg-card":`#fffdf8`,"--sh-bg-card-hover":`#f5efe3`,"--sh-bg-input":`#f2ece0`,"--sh-bg-bar-float":`rgba(252, 248, 240, 0.96)`,"--sh-bg-drawer":`#f8f3e8`,"--sh-bg-popover":`#fffdf8`,"--sh-bg-modal":`#faf6ec`,"--sh-bar-blur":`none`,"--sh-scroll-track-main":`#faf6ec`,"--sh-scroll-track-side":`#f7f2e7`,"--sh-scroll-track-rail":`#f3ece0`,"--sh-scroll-track-card":`#fffdf8`,"--sh-scroll-track-input":`#f2ece0`,"--sh-fg":`#2a2f37`,"--sh-fg2":`#5b6470`,"--sh-fg3":`#828b97`,"--sh-line":`rgba(154, 138, 116, 0.22)`,"--sh-line-strong":`rgba(154, 138, 116, 0.36)`,"--sh-hover":`rgba(74, 128, 168, 0.085)`,"--sh-inset-hi":`rgba(255, 255, 255, 0.92)`,"--sh-accent":`#4a80a8`,"--sh-accent-fg":`#386a90`,"--sh-ring":`rgba(74, 128, 168, 0.24)`,"--sh-sel-bg":`rgba(74, 128, 168, 0.12)`,"--sh-sel-line":`rgba(74, 128, 168, 0.44)`,"--sh-sel-fg":`#243a4d`,"--sh-primary":`#4a80a8`,"--sh-primary-fg":`#ffffff`,"--sh-primary-hover":`#3c6f95`,"--sh-danger":`#c24a46`,"--sh-danger-bg":`rgba(194, 74, 70, 0.10)`,"--sh-danger-line":`rgba(194, 74, 70, 0.34)`,"--sh-warn":`#c97b4b`,"--sh-shadow-xs":`0 1px 2px rgba(78, 62, 42, 0.06)`,"--sh-shadow-sm":`0 2px 8px rgba(78, 62, 42, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.90)`,"--sh-shadow-md":`0 10px 28px rgba(72, 58, 40, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.92)`,"--sh-backdrop":`rgba(54, 46, 36, 0.28)`,"--pp-cover":`#caa67e`,"--pp-cover-edge":`#b38e66`,"--pp-coral":`#e68b78`,"--pp-coral-soft":`rgba(230, 139, 120, 0.16)`,"--pp-mint":`#5aa884`,"--pp-mint-soft":`rgba(90, 168, 132, 0.15)`,"--pp-lemon":`#e6c25a`,"--pp-sky-soft":`rgba(167, 210, 236, 0.28)`,"--pp-page-line":`rgba(148, 132, 110, 0.14)`,"--pp-scene-url":`url("${t7}")`,"--pp-props-url":`url("${n7}")`,"--pp-curtain-url":`url("${r7}")`,"--pp-chimes-url":`url("${i7}")`},l7={"--SmartThemeBodyColor":`#2a2f37`,"--SmartThemeEmColor":`#5b6470`,"--SmartThemeUnderlineColor":`#e68b78`,"--SmartThemeQuoteColor":`#366990`,"--SmartThemeBorderColor":`rgba(154, 138, 116, 0.34)`,"--SmartThemeBlurTintColor":`#fffdf8`,"--SmartThemeChatTintColor":`#faf6ec`,"--SmartThemeUserMesBlurTintColor":`#faf6ec`,"--SmartThemeBotMesBlurTintColor":`#faf6ec`,"--black30a":`rgba(124, 108, 86, 0.065)`,"--black50a":`rgba(124, 108, 86, 0.11)`,"--black70a":`rgba(124, 108, 86, 0.16)`,"--black90a":`rgba(124, 108, 86, 0.24)`,"--grey10":`#ece5d8`,"--grey30":`#dfd6c6`,"--grey30a":`rgba(124, 108, 86, 0.09)`,"--grey50":`#99a1ac`,"--grey70":`#626b77`,"--grey7070a":`rgba(124, 108, 86, 0.18)`,"--greyCAIbg":`#f2ece0`,"--white20a":`rgba(74, 128, 168, 0.065)`,"--white30a":`rgba(74, 128, 168, 0.11)`,"--white50a":`rgba(42, 47, 55, 0.48)`,"--white70a":`rgba(42, 47, 55, 0.74)`,"--italics-text-color":`#5b6470`,"--quote-text-color":`#366990`,"--chat-tint-color":`#faf6ec`,"--blur-tint-color":`#fffdf8`,"--border-color":`rgba(154, 138, 116, 0.34)`,"--button-hover-bg":`#f0e9db`},u7={id:`paper`,label:`纸质`,icon:`fa-solid fa-book-open`,category:`editorial`,surfaceStyle:`matte`,iconSet:`editorial`,keepFxBehindWorkspace:!0,keepFxInReader:!0,description:`晴日窗边风铃与横线线圈笔记本，支持同步到聊天页`,optionsTitle:`纸质`,shelfLayout:{aspectRatio:`5 / 7`,radiusCard:`10px`},preview:{bg:`#f2eadb`,card:`#fffdf8`,accent:`#4a80a8`,style:`flat`},capabilities:{shell:!0,reader:!0},shellCss:`themes/skins/paper/shell.css`,defaultOptions:s7,normalizeOptions(e){return{backdrop:a7.has(e?.backdrop)?e.backdrop:s7.backdrop,font:o7.has(e?.font)?e.font:s7.font,breeze:typeof e?.breeze==`boolean`?e.breeze:s7.breeze}},controls:[{type:`segment`,key:`backdrop`,label:`背景画面`,desc:`选择笔记本外围的背景画面`,options:[{value:`desk`,label:`窗边课桌`},{value:`wallpaper`,label:`酒馆壁纸`,openModule:`backgrounds-button`},{value:`plain`,label:`纯净纸面`}]},{type:`segment`,key:`font`,label:`阅读字体`,desc:`切换聊天正文的字体风格`,options:[{value:`modern`,label:`清晰现代`},{value:`serif`,label:`温润书卷`},{value:`tavern`,label:`跟随酒馆`}]},{type:`toggle`,key:`breeze`,label:`窗边微风`,desc:`开启窗帘与风铃的轻柔微动`}],nativeThemeName:v5,nativeThemeNames:[v5,`BetterTavern - 暮色纸`],nativeThemeRev:14,getNativeThemeName(){return v5},matchNativeThemeOptions(e){return e===`BetterTavern - 文库纸`||e===`BetterTavern - 暮色纸`?{}:null},getBootBg(){return`#faf6ec`},getBodyAttrs(e){return{"data-paper-backdrop":a7.has(e?.backdrop)?e.backdrop:s7.backdrop,"data-paper-font":o7.has(e?.font)?e.font:s7.font,"data-paper-breeze":e?.breeze===!1?`0`:`1`}},resolveTokens(e){let t=E5[o7.has(e?.font)?e.font:s7.font]||E5.modern;return{tone:`light`,vars:c7,readerVars:{"--pp-scene-url":`url("${t7}")`,"--pp-props-url":`url("${n7}")`,"--pp-curtain-url":`url("${r7}")`,"--pp-chimes-url":`url("${i7}")`,"--pp-rd-font":t},nativeOverrides:l7}},buildNativeTheme(){return e7()},async mountFx(e,t){let{mountPaperFx:n}=await a(async()=>{let{mountPaperFx:e}=await import(`./chunks/fx.C7P0igLF.js`);return{mountPaperFx:e}},[],import.meta.url),r=n(e,t.getState());return r.setPaused(t.isPaused()),r}},d7=new URL(new URL(`wutong-rain.webp`,import.meta.url).href,``+import.meta.url).href,f7=new URL(new URL(`wutong-night.webp`,import.meta.url).href,``+import.meta.url).href,p7=[{id:`wutong-rain`,label:`梧桐雨`,type:`image`,srcUrl:d7,glassTint:[16,32,18],glassTintDeep:[10,22,12],highlightRoll:.1,topShade:.06,preview:{bg:`#34522f`,card:`rgba(255, 255, 255, 0.18)`,accent:`#ffffff`}},{id:`wutong-night`,label:`梧桐夜雨`,type:`image`,srcUrl:f7,glassTint:[10,22,14],glassTintDeep:[6,15,10],highlightRoll:0,topShade:0,preview:{bg:`#142419`,card:`rgba(255, 255, 255, 0.16)`,accent:`#ffffff`}},{id:`wallpaper`,label:`酒馆壁纸`,type:`wallpaper`,openModule:`backgrounds-button`,glassTint:[14,18,20],glassTintDeep:[10,14,16],highlightRoll:0,topShade:0,preview:{bg:`#161a1e`,card:`rgba(255, 255, 255, 0.14)`,accent:`#ffffff`}}],m7=new Map(p7.map(e=>[e.id,e])),h7=`wutong-rain`;function g7(e){return m7.has(String(e??``))}function _7(e){return m7.get(String(e??``))||p7[0]}var v7=`BetterTavern - 玻璃`;function y7(){return{name:v7,blur_strength:0,main_text_color:`rgba(244, 247, 249, 1)`,italics_text_color:`rgba(255, 255, 255, 0.74)`,underline_text_color:`rgba(255, 255, 255, 0.86)`,quote_text_color:`rgba(255, 255, 255, 1)`,blur_tint_color:`rgba(13, 24, 22, 0.62)`,chat_tint_color:`rgba(10, 18, 16, 0.0)`,user_mes_blur_tint_color:`rgba(255, 255, 255, 0.16)`,bot_mes_blur_tint_color:`rgba(13, 28, 24, 0.52)`,shadow_color:`rgba(0, 0, 0, 0.34)`,shadow_width:1,border_color:`rgba(255, 255, 255, 0.22)`,font_scale:1,fast_ui_mode:!1,waifuMode:!1,avatar_style:2,chat_display:0,noShadows:!1,chat_width:52,timer_enabled:!1,timestamps_enabled:!0,timestamp_model_icon:!1,mesIDDisplay_enabled:!1,hideChatAvatars_enabled:!1,message_token_count_enabled:!1,expand_message_actions:!1,custom_css:`/* BetterTavern Built-in Theme: 玻璃 (Glass) [btu-rev:4] */
:root {
    --gl-rd-tint: 13, 32, 27;
    --gl-rd-tint-deep: 8, 22, 18;
    --gl-rd-a1: 0.44;
    --gl-rd-a2: 0.56;
    --gl-rd-a3: 0.50;
    --gl-rd-user-base-a: 0.34;
    --gl-rd-input-a1: 0.50;
    --gl-rd-input-a2: 0.60;
    --gl-rd-fg: #f4f7f9;
    --gl-rd-fg-strong: #ffffff;
    --gl-rd-fg-soft: rgba(255, 255, 255, 0.74);
    --gl-rd-fg-muted: rgba(255, 255, 255, 0.56);
    --gl-rd-line: rgba(255, 255, 255, 0.22);
    --gl-rd-line-strong: rgba(255, 255, 255, 0.36);
    --gl-rd-groove: rgba(4, 10, 12, 0.34);
}

/* L3 阅读悬浮工具栏兜底令牌（与书架玻璃体系一致，通透强磨砂晶玻防透字又不发黑） */
body.st-modern :is(#st-read-left, #st-read-right, #st-read-hint, #st-read-jumps, #st-read-more) {
    --rd-surface: rgba(16, 22, 24, 0.50);
    --rd-blur: blur(20px) saturate(142%);
    --rd-hover: rgba(255, 255, 255, 0.14);
    --rd-fg: #ffffff;
    --rd-fg-muted: rgba(255, 255, 255, 0.82);
    --rd-border: rgba(255, 255, 255, 0.24);
    --rd-accent: #ffffff;
    --rd-accent-bg: rgba(255, 255, 255, 0.22);
    --rd-accent-border: rgba(255, 255, 255, 0.46);
    --rd-shadow: 0 10px 28px rgba(0, 0, 0, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.28);
}

/* L0 透明阅读舞台（无缝承接 #st-glass-bg 共用画布或酒馆原生 #bg1） */
body:not(.st-shelf-open) {
    background-color: transparent;
}

#sheld,
#chat,
#form_sheld {
    color-scheme: dark;
    color: var(--gl-rd-fg);
}

#sheld {
    background: transparent !important;
    border: none !important;
    box-shadow: none !important;
}

#chat {
    background: transparent !important;
    background-image: none !important;
    border: none !important;
    box-shadow: none !important;
    backdrop-filter: none !important;
    -webkit-backdrop-filter: none !important;
    padding: 14px 12px 18px;
}

/* 细透白玻滚动条 */
#sheld::-webkit-scrollbar,
#chat::-webkit-scrollbar,
#form_sheld::-webkit-scrollbar,
#chat *::-webkit-scrollbar {
    width: 7px;
    height: 7px;
    background: transparent !important;
}

#sheld::-webkit-scrollbar-button,
#chat::-webkit-scrollbar-button,
#form_sheld::-webkit-scrollbar-button,
#chat *::-webkit-scrollbar-button {
    display: none !important;
    width: 0 !important;
    height: 0 !important;
}

#sheld::-webkit-scrollbar-track,
#chat::-webkit-scrollbar-track,
#form_sheld::-webkit-scrollbar-track,
#chat *::-webkit-scrollbar-track {
    background: transparent !important;
    border: none !important;
    box-shadow: none !important;
}

#sheld::-webkit-scrollbar-thumb,
#chat::-webkit-scrollbar-thumb,
#form_sheld::-webkit-scrollbar-thumb,
#chat *::-webkit-scrollbar-thumb {
    background-color: rgba(255, 255, 255, 0.24) !important;
    border-radius: 999px !important;
    border: 1px solid transparent !important;
    background-clip: padding-box !important;
    min-height: 32px;
}

#sheld::-webkit-scrollbar-thumb:hover,
#chat::-webkit-scrollbar-thumb:hover,
#form_sheld::-webkit-scrollbar-thumb:hover,
#chat *::-webkit-scrollbar-thumb:hover {
    background-color: rgba(255, 255, 255, 0.44) !important;
}

@supports (-moz-appearance: none) {
    #sheld,
    #chat,
    #form_sheld {
        scrollbar-color: rgba(255, 255, 255, 0.28) transparent;
        scrollbar-width: thin;
    }
}

/* ==================================================================
 * L1 极简头体分离 + 微染晶玻消息卡（零 DOM 改动 · 零 backdrop-filter）
 * ================================================================== */

#chat .mes {
    position: relative;
    display: flex;
    align-items: flex-start;
    padding: 12px 6px 8px !important;
    margin: 0 0 6px 0 !important;
    background: transparent !important;
    background-image: none !important;
    border: none !important;
    box-shadow: none !important;
    backdrop-filter: none !important;
    -webkit-backdrop-filter: none !important;
    color: var(--gl-rd-fg);
}

#chat .mes::before {
    display: none !important;
    content: none !important;
}

#chat .mes.selected {
    background: rgba(255, 110, 118, 0.16) !important;
    border-radius: 18px;
    box-shadow: inset 0 0 0 1px rgba(255, 134, 140, 0.42) !important;
}

#chat .mes[is_system='true']:not(.smallSysMes) .mes_text {
    opacity: 0.72;
}

/* 批量删除复选框：与左上悬浮头像错开互不遮挡 */
#chat .mes input[type='checkbox'].del_checkbox {
    flex: 0 0 auto;
    position: relative;
    z-index: 6;
    margin: 12px 10px 0 2px !important;
    opacity: 0.92;
}

#chat .mes:has(.del_checkbox[style*='block']) .mesAvatarWrapper {
    left: 38px;
}

/* 外部悬浮头部 · AI 角色圆角方形头像 */
#chat .mes:not([is_user='true']) .mesAvatarWrapper {
    position: absolute !important;
    top: 12px;
    left: 8px;
    z-index: 3;
    flex-direction: row;
    align-items: center;
    gap: 6px;
    width: auto;
    margin: 0 !important;
    padding: 0 !important;
    background: transparent !important;
    border: none !important;
    box-shadow: none !important;
}

#chat .mes:not([is_user='true']) .mesAvatarWrapper .avatar {
    width: 36px;
    height: 36px;
    flex: none;
    border-radius: 10px !important;
    overflow: hidden;
    border: 1px solid rgba(255, 255, 255, 0.34);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.28);
    margin: 0 !important;
}

#chat .mes:not([is_user='true']) .mesAvatarWrapper .avatar img {
    width: 36px;
    height: 36px;
    border-radius: 10px !important;
    object-fit: cover;
    object-position: center top;
}

#chat .mes .mesAvatarWrapper .mesIDDisplay,
#chat .mes .mesAvatarWrapper .mes_timer,
#chat .mes .mesAvatarWrapper .tokenCounterDisplay,
#chat .mes .timestamp-icon {
    display: none;
}

/* 消息主体列：保留完整标准盒模型（兼容 TT 虚拟化与酒馆助手前端卡片） */
#chat .mes .mes_block {
    position: relative;
    flex: 1 1 auto;
    display: flex;
    flex-direction: column;
    align-items: stretch;
    width: 100%;
    min-width: 0;
    margin: 0 !important;
    padding: 0 0 32px 0 !important;
    background: transparent !important;
    border: none !important;
    box-shadow: none !important;
    overflow: visible !important;
}

/* 外部悬浮头部 · 名称与时间戳 */
#chat .mes:not([is_user='true']) .ch_name {
    position: static !important;
    display: flex;
    align-items: center;
    min-height: 38px;
    margin: 0 0 8px 0 !important;
    padding: 0 4px 0 48px !important;
    background: transparent !important;
    border: none !important;
}

body.hideChatAvatars #chat .mes:not([is_user='true']) .ch_name {
    padding-left: 4px !important;
    min-height: 24px;
}

#chat .mes:not([is_user='true']) .ch_name > .flex-container:first-child > .flex-container {
    display: flex;
    flex-wrap: wrap;
    flex-direction: row;
    align-items: baseline;
    column-gap: 6px;
    row-gap: 2px;
}

#chat .mes .ch_name .name_text {
    font-size: calc(var(--mainFontSize, 15px) * 0.98);
    font-weight: 600;
    line-height: 1.25;
    color: var(--gl-rd-fg-strong);
    text-shadow: 0 1px 4px rgba(0, 0, 0, 0.45);
    letter-spacing: 0.01em;
}

#chat .mes .ch_name .mes_ghost {
    font-size: 12px;
    color: var(--gl-rd-fg-muted);
    text-shadow: 0 1px 3px rgba(0, 0, 0, 0.4);
}

#chat .mes .ch_name .timestamp {
    flex-basis: 100%;
    margin: 0;
    font-size: 11.5px;
    font-weight: 400;
    line-height: 1.2;
    color: var(--gl-rd-fg-muted);
    text-shadow: 0 1px 3px rgba(0, 0, 0, 0.42);
}

/* AI 消息独立通透微染晶玻卡（零 backdrop-filter） */
#chat .mes:not([is_user='true']) .mes_text {
    width: 100%;
    box-sizing: border-box;
    padding: 16px 20px !important;
    border-radius: 16px;
    background:
        radial-gradient(ellipse at 4% -16%, rgba(255, 255, 255, 0.13), transparent 50%),
        linear-gradient(
            158deg,
            rgba(var(--gl-rd-tint), var(--gl-rd-a1)),
            rgba(var(--gl-rd-tint-deep), var(--gl-rd-a2)) 60%,
            rgba(var(--gl-rd-tint), var(--gl-rd-a3))
        ) !important;
    border: 1px solid var(--gl-rd-line) !important;
    box-shadow:
        inset 0 1px 0 rgba(255, 255, 255, 0.26),
        inset 0 0 0 0.5px rgba(255, 255, 255, 0.06),
        0 8px 24px rgba(0, 0, 0, 0.22) !important;
    backdrop-filter: none !important;
    -webkit-backdrop-filter: none !important;
}

#chat .mes .mes_text:empty {
    display: none;
}

/* 小型系统提示胶囊 */
#chat .mes.smallSysMes .mesAvatarWrapper {
    display: none !important;
}

#chat .mes.smallSysMes .mes_block {
    align-items: center;
    padding-bottom: 10px !important;
}

#chat .mes.smallSysMes .ch_name {
    padding-left: 0 !important;
    min-height: 0;
    margin-bottom: 4px !important;
}

#chat .mes.smallSysMes .mes_text {
    width: fit-content;
    max-width: min(92%, 620px);
    padding: 8px 16px !important;
    border-radius: 999px;
    font-size: calc(var(--mainFontSize, 15px) * 0.9);
    text-align: center;
}

/* 用户消息 · 靠右紧凑亮白玻璃小气泡 */
#chat .mes[is_user='true'] .mesAvatarWrapper {
    display: none !important;
}

#chat .mes[is_user='true'] .mes_block {
    align-items: flex-end;
}

#chat .mes[is_user='true'] .ch_name {
    position: static !important;
    height: 0;
    min-height: 0;
    margin: 0 !important;
    padding: 0 !important;
    overflow: visible;
}

#chat .mes[is_user='true'] .ch_name .name_text,
#chat .mes[is_user='true'] .ch_name .timestamp {
    display: none;
}

#chat .mes[is_user='true'] .ch_name .mes_ghost {
    position: absolute;
    right: 68px;
    bottom: 7px;
    font-size: 12px;
    color: var(--gl-rd-fg-muted);
}

#chat .mes[is_user='true'] .mes_text {
    width: fit-content;
    max-width: min(78%, 680px);
    box-sizing: border-box;
    padding: 11px 16px !important;
    border-radius: 16px 16px 4px 16px;
    background:
        linear-gradient(145deg, rgba(255, 255, 255, 0.21), rgba(255, 255, 255, 0.09)),
        rgba(var(--gl-rd-tint), var(--gl-rd-user-base-a)) !important;
    border: 1px solid rgba(255, 255, 255, 0.30) !important;
    box-shadow:
        inset 0 1px 0 rgba(255, 255, 255, 0.36),
        0 6px 18px rgba(0, 0, 0, 0.20) !important;
    backdrop-filter: none !important;
    -webkit-backdrop-filter: none !important;
}

#chat .mes[is_user='true'] .mes_text:has(.edit_textarea) {
    width: 100%;
    max-width: min(92%, 720px);
}

/* 下置极简线性操作栏（保持原生 display 显隐机制，不覆盖 display: none） */
#chat .mes .ch_name .mes_buttons {
    position: absolute;
    bottom: 2px;
    left: 2px;
    z-index: 5;
    align-items: center;
    gap: 2px;
    padding: 2px;
    border-radius: 999px;
    opacity: 0.45;
    transition: opacity 160ms ease, background-color 160ms ease, box-shadow 160ms ease;
}

#chat .mes[is_user='true'] .ch_name .mes_buttons {
    left: auto;
    right: 2px;
}

#chat .mes:hover .ch_name .mes_buttons,
#chat .mes:focus-within .ch_name .mes_buttons,
#chat .mes .ch_name .mes_buttons:has(.extraMesButtons[style*='flex']) {
    opacity: 1;
}

#chat .mes .ch_name .mes_buttons:has(.extraMesButtons[style*='flex']) {
    background: rgba(var(--gl-rd-tint-deep), 0.78);
    box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.22), 0 6px 16px rgba(0, 0, 0, 0.28);
    flex-wrap: wrap;
    max-width: calc(100% - 4px);
    z-index: 8;
}

#chat .mes .extraMesButtons {
    align-items: center;
    gap: 2px;
    flex-wrap: wrap;
}

#chat .mes .mes_button,
#chat .mes .extraMesButtons > div {
    width: 26px;
    height: 26px;
    line-height: 26px;
    text-align: center;
    padding: 0 !important;
    border-radius: 8px;
    font-size: 12.5px;
    color: rgba(255, 255, 255, 0.84) !important;
    opacity: 0.9 !important;
    filter: none !important;
    text-shadow: 0 1px 2px rgba(0, 0, 0, 0.36) !important;
    transition: background-color 140ms ease, color 140ms ease;
}

#chat .mes .mes_button:hover,
#chat .mes .extraMesButtons > div:hover {
    background: rgba(255, 255, 255, 0.16);
    color: #ffffff !important;
    opacity: 1 !important;
}

/* 编辑态操作栏与编辑框 */
#chat .mes .ch_name .mes_edit_buttons {
    position: absolute;
    bottom: 2px;
    left: 2px;
    z-index: 7;
    align-items: center;
    gap: 4px;
    float: none;
}

#chat .mes[is_user='true'] .ch_name .mes_edit_buttons {
    left: auto;
    right: 2px;
}

#chat .mes .mes_edit_buttons .menu_button,
#chat .mes .mes_reasoning_actions .edit_button {
    width: 26px;
    height: 26px;
    min-width: 26px;
    padding: 0 !important;
    border-radius: 8px !important;
    background: rgba(var(--gl-rd-tint-deep), 0.72) !important;
    border: 1px solid rgba(255, 255, 255, 0.24) !important;
    color: rgba(255, 255, 255, 0.9) !important;
    opacity: 0.92 !important;
    font-size: 12px !important;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.22);
}

#chat .mes .mes_edit_buttons .menu_button:hover,
#chat .mes .mes_reasoning_actions .edit_button:hover {
    background: rgba(255, 255, 255, 0.2) !important;
    color: #ffffff !important;
    opacity: 1 !important;
}

#chat .mes .edit_textarea,
#chat .mes .reasoning_edit_textarea {
    width: 100%;
    padding: 10px 12px !important;
    border-radius: 12px !important;
    background: rgba(4, 10, 12, 0.48) !important;
    border: 1px solid rgba(255, 255, 255, 0.26) !important;
    color: #ffffff !important;
    line-height: 1.65;
    box-shadow: inset 0 1px 4px rgba(0, 0, 0, 0.28);
}

#chat .mes .edit_textarea:focus,
#chat .mes .reasoning_edit_textarea:focus {
    border-color: rgba(255, 255, 255, 0.5) !important;
}

/* Swipe 切回复控件统一停靠底部右侧，与左侧操作栏对称且零碰撞 */
#chat .mes .swipeRightBlock {
    position: absolute;
    right: 8px;
    bottom: 8px;
    z-index: 4;
    display: flex;
    flex-direction: row-reverse !important;
    align-items: center;
    gap: 2px;
    height: 26px;
}

#chat .mes .swipe_left {
    position: absolute;
    left: auto !important;
    right: 82px !important;
    bottom: 9px !important;
    z-index: 4;
    width: 24px;
    height: 24px;
    border-radius: 8px;
    font-size: 13px;
    color: rgba(255, 255, 255, 0.78);
    text-shadow: 0 1px 2px rgba(0, 0, 0, 0.36);
    transition: opacity 150ms ease, background-color 140ms ease, color 140ms ease;
}

#chat .mes .swipe_right {
    position: static;
    width: 24px;
    height: 24px;
    border-radius: 8px;
    font-size: 13px;
    color: rgba(255, 255, 255, 0.78);
    text-shadow: 0 1px 2px rgba(0, 0, 0, 0.36);
    transition: opacity 150ms ease, background-color 140ms ease, color 140ms ease;
}

#chat .mes .swipe_left:hover,
#chat .mes .swipe_right:hover {
    background: rgba(255, 255, 255, 0.16);
    color: #ffffff;
    opacity: 1 !important;
}

#chat .mes .swipes-counter {
    min-width: 44px;
    height: 24px;
    margin: 0 !important;
    padding: 0 4px;
    align-items: center;
    font-size: 11.5px;
    color: rgba(255, 255, 255, 0.74);
    text-shadow: 0 1px 2px rgba(0, 0, 0, 0.36);
}

/* ==================================================================
 * 简洁高对比排版与正文元素（不内置字体，沿用酒馆/系统现代无衬线字体）
 * ================================================================== */

#chat .mes .mes_text {
    font-size: var(--mainFontSize, 15px);
    font-weight: 450;
    line-height: 1.75;
    color: var(--gl-rd-fg) !important;
    text-shadow: 0 1px 2px rgba(0, 0, 0, 0.34) !important;
}

#chat .mes .mes_text p {
    margin: 0 0 0.72em;
}

#chat .mes .mes_text p:last-child {
    margin-bottom: 0;
}

#chat .mes .mes_text strong,
#chat .mes .mes_text b {
    color: var(--gl-rd-fg-strong);
    font-weight: 600;
}

#chat .mes .mes_text q {
    color: var(--gl-rd-fg-strong) !important;
}

#chat .mes .mes_text em,
#chat .mes .mes_text i {
    color: var(--gl-rd-fg-soft);
}

#chat .mes .mes_text h1,
#chat .mes .mes_text h2,
#chat .mes .mes_text h3,
#chat .mes .mes_text h4 {
    color: var(--gl-rd-fg-strong);
    font-weight: 650;
    line-height: 1.38;
    margin: 1.05em 0 0.45em;
}

#chat .mes .mes_text h1:first-child,
#chat .mes .mes_text h2:first-child,
#chat .mes .mes_text h3:first-child {
    margin-top: 0;
}

#chat .mes .mes_text ul,
#chat .mes .mes_text ol {
    margin: 0.45em 0 0.75em;
    padding-left: 1.55em;
}

#chat .mes .mes_text li {
    margin-bottom: 0.3em;
}

#chat .mes .mes_text li:last-child {
    margin-bottom: 0;
}

#chat .mes .mes_text a {
    color: #ffffff;
    text-decoration: underline;
    text-decoration-color: rgba(255, 255, 255, 0.46);
    text-underline-offset: 3px;
}

#chat .mes .mes_text a:hover {
    text-decoration-color: #ffffff;
}

#chat .mes .mes_text u,
#chat .mes .mes_text ins {
    text-decoration-color: rgba(255, 255, 255, 0.56);
    text-underline-offset: 3px;
}

#chat .mes .mes_text hr {
    height: 1px;
    border: none;
    margin: 16px 0;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.26) 15%, rgba(255, 255, 255, 0.26) 85%, transparent);
    opacity: 1;
}

#chat .mes .mes_text blockquote {
    margin: 10px 0;
    padding: 10px 14px;
    border: 1px solid rgba(255, 255, 255, 0.14);
    border-left: 3px solid rgba(255, 255, 255, 0.48);
    border-radius: 12px;
    background: var(--gl-rd-groove);
    color: rgba(255, 255, 255, 0.88);
}

#chat .mes .mes_text code {
    padding: 0.12em 0.4em;
    border-radius: 6px;
    background: var(--gl-rd-groove);
    border: 1px solid rgba(255, 255, 255, 0.14);
    color: #ffffff;
    font-size: 0.9em;
    text-shadow: none !important;
}

#chat .mes .mes_text pre {
    margin: 10px 0;
    padding: 12px 14px;
    border-radius: 12px;
    background: rgba(4, 10, 12, 0.46) !important;
    border: 1px solid rgba(255, 255, 255, 0.16) !important;
    overflow-x: auto;
    text-shadow: none !important;
}

#chat .mes .mes_text pre code {
    padding: 0;
    border: none;
    background: transparent;
    color: #edf2f5;
    line-height: 1.65;
}

#chat .mes .mes_text pre code .hljs-comment,
#chat .mes .mes_text pre code .hljs-quote { color: rgba(255, 255, 255, 0.48); font-style: italic; }
#chat .mes .mes_text pre code .hljs-keyword,
#chat .mes .mes_text pre code .hljs-selector-tag,
#chat .mes .mes_text pre code .hljs-literal,
#chat .mes .mes_text pre code .hljs-name { color: #9ad1ff; font-weight: 600; }
#chat .mes .mes_text pre code .hljs-string,
#chat .mes .mes_text pre code .hljs-regexp,
#chat .mes .mes_text pre code .hljs-addition { color: #a7e3b7; }
#chat .mes .mes_text pre code .hljs-number,
#chat .mes .mes_text pre code .hljs-symbol,
#chat .mes .mes_text pre code .hljs-bullet,
#chat .mes .mes_text pre code .hljs-meta { color: #ffd08a; }
#chat .mes .mes_text pre code .hljs-title,
#chat .mes .mes_text pre code .hljs-section,
#chat .mes .mes_text pre code .hljs-built_in { color: #b7e2ff; font-weight: 600; }
#chat .mes .mes_text pre code .hljs-type,
#chat .mes .mes_text pre code .hljs-class .hljs-title { color: #d5baff; }
#chat .mes .mes_text pre code .hljs-deletion { color: #ff9aa0; }

#chat .mes .mes_text table {
    border-collapse: collapse;
    margin: 10px 0;
    width: auto;
    max-width: 100%;
    overflow: hidden;
    border-radius: 10px;
}

#chat .mes .mes_text th,
#chat .mes .mes_text td {
    border: 1px solid rgba(255, 255, 255, 0.16);
    padding: 6px 12px;
}

#chat .mes .mes_text th {
    background: rgba(255, 255, 255, 0.10);
    color: #ffffff;
    font-weight: 600;
}

#chat .mes .mes_text ::selection,
#chat .mes .mes_text::selection {
    background: rgba(255, 255, 255, 0.28);
    color: #ffffff;
}

/* 思维链折叠胶囊（位于外部头部与正文卡片之间） */
#chat .mes .mes_reasoning_details {
    width: 100%;
    margin: 0 0 8px 0 !important;
    border-radius: 12px;
    background: var(--gl-rd-groove);
    border: 1px solid rgba(255, 255, 255, 0.15);
    overflow: hidden;
}

#chat .mes .mes_reasoning_details .mes_reasoning_summary {
    padding: 6px 10px;
    align-items: center;
}

#chat .mes .mes_reasoning_header {
    background: transparent !important;
    border: none !important;
    padding: 2px 4px !important;
    color: rgba(255, 255, 255, 0.78) !important;
    font-size: calc(var(--mainFontSize, 15px) * 0.88);
    text-shadow: none !important;
}

#chat .mes .mes_reasoning {
    margin: 0 !important;
    padding: 8px 14px 12px !important;
    border-top: 1px solid rgba(255, 255, 255, 0.10);
    background: transparent !important;
    color: rgba(255, 255, 255, 0.76) !important;
    font-size: calc(var(--mainFontSize, 15px) * 0.92);
    line-height: 1.65;
    text-shadow: none !important;
}

/* 媒体附件、文件附件与 TauriTavern 元信息条 */
#chat .mes .mes_media_wrapper,
#chat .mes .mes_file_wrapper {
    margin-top: 8px;
}

#chat .mes .mes_media_wrapper img,
#chat .mes .mes_media_wrapper video {
    border-radius: 12px;
    border: 1px solid rgba(255, 255, 255, 0.18);
    box-shadow: 0 6px 18px rgba(0, 0, 0, 0.24);
}

#chat .mes .mes_generation_info,
#chat .mes .mes_tool_calls {
    margin-top: 6px;
    border-radius: 12px;
    background: var(--gl-rd-groove);
    border: 1px solid rgba(255, 255, 255, 0.14);
    color: rgba(255, 255, 255, 0.76);
}

/* ==================================================================
 * L2 底部一体式大圆角玻璃输入框（纯 CSS Grid · 上输入下操作栏）
 * ================================================================== */

#form_sheld {
    background: transparent !important;
    border: none !important;
    box-shadow: none !important;
    padding: 4px 12px 12px !important;
    box-sizing: border-box;
}

#send_form {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: stretch;
    width: 100%;
    margin: 0 auto !important;
    padding: 0 !important;
    border-radius: 20px !important;
    background:
        radial-gradient(ellipse at 4% -20%, rgba(255, 255, 255, 0.14), transparent 52%),
        linear-gradient(
            160deg,
            rgba(var(--gl-rd-tint), var(--gl-rd-input-a1)),
            rgba(var(--gl-rd-tint-deep), var(--gl-rd-input-a2))
        ) !important;
    border: 1px solid rgba(255, 255, 255, 0.28) !important;
    box-shadow:
        inset 0 1px 0 rgba(255, 255, 255, 0.34),
        0 10px 30px rgba(0, 0, 0, 0.28) !important;
    backdrop-filter: blur(16px) saturate(135%) !important;
    -webkit-backdrop-filter: blur(16px) saturate(135%) !important;
    transition: border-color 180ms ease, box-shadow 180ms ease;
}

#send_form::before {
    content: none !important;
    display: none !important;
}

#send_form:has(#send_textarea:focus),
#send_form:has(#send_textarea:focus-visible) {
    border-color: rgba(255, 255, 255, 0.52) !important;
    outline: none !important;
    box-shadow:
        inset 0 1px 0 rgba(255, 255, 255, 0.42),
        0 0 0 3px rgba(255, 255, 255, 0.10),
        0 12px 32px rgba(0, 0, 0, 0.32) !important;
}

#file_form {
    width: 100%;
    order: 10;
}

#file_form:not(:empty) .file_preview,
#file_form .file_preview:not(.displayNone) {
    border-bottom: 1px solid rgba(255, 255, 255, 0.14);
    padding: 6px 12px;
    background: transparent;
}

#nonQRFormItems {
    display: grid !important;
    grid-template-columns: minmax(0, 1fr) auto;
    grid-template-rows: auto auto;
    row-gap: 6px;
    column-gap: 8px;
    align-items: center;
    width: 100%;
    padding: 10px 12px 8px !important;
    box-sizing: border-box;
    order: 25;
}

#send_textarea {
    grid-column: 1 / -1;
    grid-row: 1;
    order: unset !important;
    width: 100% !important;
    min-height: 54px !important;
    height: auto;
    max-height: 36dvh !important;
    padding: 4px 32px 4px 4px !important;
    margin: 0 !important;
    background: transparent !important;
    box-shadow: none !important;
    color: #ffffff !important;
    font-size: var(--mainFontSize, 15px);
    line-height: 1.55;
    text-shadow: 0 1px 2px rgba(0, 0, 0, 0.28) !important;
    resize: none;
}

#form_sheld:not(.isExecutingCommandsFromChatInput) #send_textarea {
    border: 0 !important;
    clip-path: none !important;
}

#send_textarea::placeholder {
    color: rgba(255, 255, 255, 0.48) !important;
    text-align: left;
}

#leftSendForm {
    grid-column: 1;
    grid-row: 2;
    order: unset !important;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 4px;
    padding: 0 !important;
}

#rightSendForm {
    grid-column: 2;
    grid-row: 2;
    order: unset !important;
    display: flex;
    flex-wrap: nowrap;
    align-items: center;
    justify-content: flex-end;
    gap: 6px;
    padding: 0 !important;
}

#leftSendForm > div,
#rightSendForm > div:not(#send_but):not(.mes_stop) {
    width: 30px !important;
    height: 30px !important;
    margin: 0 !important;
    padding: 0 !important;
    border-radius: 10px;
    font-size: 14px !important;
    color: rgba(255, 255, 255, 0.78) !important;
    opacity: 1 !important;
    text-shadow: none !important;
    transition: background-color 140ms ease, color 140ms ease;
}

#leftSendForm > div:hover,
#rightSendForm > div:not(#send_but):not(.mes_stop):hover {
    background: rgba(255, 255, 255, 0.14) !important;
    color: #ffffff !important;
    filter: none !important;
}

/* 右下纯白实心圆形发送钮（与书架主操作同源） */
#send_form #send_but {
    width: 32px !important;
    height: 32px !important;
    margin: 0 !important;
    padding: 0 !important;
    border-radius: 50% !important;
    background: rgba(255, 255, 255, 0.92) !important;
    color: #121619 !important;
    font-size: 13.5px !important;
    opacity: 1 !important;
    text-shadow: none !important;
    box-shadow: inset 0 1px 0 #ffffff, 0 3px 10px rgba(0, 0, 0, 0.26);
    transition: transform 180ms cubic-bezier(0.2, 0.94, 0.32, 1.16), background-color 140ms ease, box-shadow 140ms ease;
}

#send_form #send_but:hover {
    background: #ffffff !important;
    color: #0d1114 !important;
    filter: none !important;
    transform: scale(1.06);
}

#send_form #send_but:active {
    transform: scale(0.94);
}

/* 停止生成 · 柔和红玻圆钮（不覆写原生 display） */
#send_form .mes_stop {
    width: 32px !important;
    height: 32px !important;
    margin: 0 !important;
    padding: 0 !important;
    border-radius: 50% !important;
    background: rgba(255, 102, 112, 0.24) !important;
    border: 1px solid rgba(255, 134, 140, 0.48) !important;
    color: #ff9aa0 !important;
    font-size: 14px !important;
    opacity: 1 !important;
    text-shadow: none !important;
    align-items: center;
    justify-content: center;
}

#send_form .mes_stop:hover {
    background: rgba(255, 102, 112, 0.36) !important;
    color: #ffd4d7 !important;
    filter: none !important;
}

/* TauriTavern 输入框右上角放大编辑角标 */
#nonQRFormItems .tt-chat-input-expand-corner {
    top: 8px;
    right: 10px;
    border-radius: 8px;
    color: rgba(255, 255, 255, 0.64);
    background: transparent;
}

#nonQRFormItems .tt-chat-input-expand-corner:hover {
    color: #ffffff;
    background: rgba(255, 255, 255, 0.14);
}

/* 快速回复栏（#qr--bar）：常态收纳隐藏，仅点击输入框时向上浮出展开 */
#qr--popoutTrigger {
    flex-grow: 1;
    max-width: 100%;
    max-height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 5px;
}

#qr--bar {
    position: absolute !important;
    bottom: calc(100% + 6px);
    left: 0;
    right: 0;
    z-index: 0;
    min-height: 0 !important;
    max-height: 0 !important;
    padding: 0 10px !important;
    overflow: hidden !important;
    opacity: 0 !important;
    gap: 6px;
    border-radius: 16px !important;
    border: 0 solid transparent !important;
    background:
        radial-gradient(ellipse at 6% -20%, rgba(255, 255, 255, 0.14), transparent 52%),
        linear-gradient(
            160deg,
            rgba(var(--gl-rd-tint), 0.76),
            rgba(var(--gl-rd-tint-deep), 0.86)
        ) !important;
    box-shadow: none;
    backdrop-filter: blur(18px) saturate(135%) !important;
    -webkit-backdrop-filter: blur(18px) saturate(135%) !important;
    box-sizing: border-box;
    transition: max-height 240ms ease, padding 240ms ease, opacity 180ms ease, border-color 180ms ease;
}

#send_form:has(#send_textarea:focus-within) #qr--bar:has(:not(.qr--buttons):not(#qr--popoutTrigger)),
#qr--bar:has(:not(.qr--buttons):not(#qr--popoutTrigger)):hover,
#qr--bar:has(:not(.qr--buttons):not(#qr--popoutTrigger)):focus-within,
#qr--bar:has(:not(.qr--buttons):not(#qr--popoutTrigger)):active {
    max-height: 92px !important;
    padding: 8px 10px !important;
    z-index: 100;
    overflow-y: auto !important;
    opacity: 1 !important;
    border: 1px solid rgba(255, 255, 255, 0.28) !important;
    box-shadow:
        inset 0 1px 0 rgba(255, 255, 255, 0.30),
        0 8px 24px rgba(0, 0, 0, 0.30);
}

#send_form:has(#send_textarea:focus-within) #qr--bar.popoutVisible:has(:not(.qr--buttons):not(#qr--popoutTrigger)),
#qr--bar.popoutVisible:has(:not(.qr--buttons):not(#qr--popoutTrigger)):hover,
#qr--bar.popoutVisible:has(:not(.qr--buttons):not(#qr--popoutTrigger)):focus-within,
#qr--bar.popoutVisible:has(:not(.qr--buttons):not(#qr--popoutTrigger)):active {
    padding-right: 2.5em !important;
}

#qr--bar:empty {
    display: none;
}

#qr--bar .menu_button,
#qr--bar .qr--button {
    border-radius: 999px !important;
    padding: 4px 12px !important;
    background: rgba(255, 255, 255, 0.12) !important;
    border: 1px solid rgba(255, 255, 255, 0.22) !important;
    color: rgba(255, 255, 255, 0.92) !important;
    text-shadow: none !important;
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.18);
}

#qr--bar .menu_button:hover,
#qr--bar .qr--button:hover {
    background: rgba(255, 255, 255, 0.22) !important;
    border-color: rgba(255, 255, 255, 0.38) !important;
    color: #ffffff !important;
}

/* ==================================================================
 * 移动端与窄屏适配（<= 768px）
 * ================================================================== */

@media screen and (max-width: 768px) {
    #chat {
        padding: 10px 6px 14px;
    }

    #chat .mes {
        padding: 10px 2px 6px !important;
    }

    #chat .mes:not([is_user='true']) .mesAvatarWrapper {
        top: 10px;
        left: 4px;
    }

    #chat .mes:not([is_user='true']) .mesAvatarWrapper .avatar,
    #chat .mes:not([is_user='true']) .mesAvatarWrapper .avatar img {
        width: 32px;
        height: 32px;
        border-radius: 9px !important;
    }

    #chat .mes:not([is_user='true']) .ch_name {
        padding: 0 2px 0 42px !important;
        min-height: 34px;
        margin-bottom: 6px !important;
    }

    #chat .mes:not([is_user='true']) .mes_text {
        padding: 13px 15px !important;
        border-radius: 14px;
    }

    #chat .mes[is_user='true'] .mes_text {
        max-width: 88%;
        padding: 10px 14px !important;
    }

    #chat .mes .ch_name .mes_buttons {
        opacity: 0.78;
    }

    #form_sheld {
        padding: 2px 8px 8px !important;
    }

    #send_form {
        border-radius: 18px !important;
    }

    #nonQRFormItems {
        padding: 8px 10px 6px !important;
        row-gap: 4px;
    }

    #send_textarea {
        min-height: 38px !important;
        max-height: 28dvh !important;
    }
}`}}var b7=new Set([`frosted`,`clear`]),x7=new Set([`off`,`drizzle`,`light`,`normal`,`heavy`]),S7={material:`clear`,rain:`drizzle`,wired:!1,artwork:h7};function C7(e,t){if(!t||typeof t!=`object`)return e;let n={...e};return!Object.hasOwn(t,`material`)&&Object.hasOwn(t,`frost`)?n.material=t.frost===`clear`||t.frost===`off`?`clear`:`frosted`:(t.material===`fine`||t.material===`coarse`)&&(n.material=`frosted`),!Object.hasOwn(t,`rain`)&&(Object.hasOwn(t,`weather`)||Object.hasOwn(t,`fx`)||Object.hasOwn(t,`fxIntensity`))&&(n.rain=t.weather===`none`||t.fx===`none`?`off`:t.fxIntensity===`low`?`drizzle`:t.fxIntensity===`high`?`heavy`:`drizzle`),!Object.hasOwn(t,`wired`)&&typeof t.pattern==`string`&&(n.wired=t.pattern===`wired`),!Object.hasOwn(t,`artwork`)&&t.backdrop===`wallpaper`&&(n.artwork=`wallpaper`),n}function w7(e){let t=e.material===`clear`,n=_7(e.artwork),r=t?`0px`:`18px`,i=t?`10px`:`26px`,a=t?`118%`:`138%`,o=`#121518`,s=t?`rgba(10, 14, 16, 0.22)`:`rgba(14, 18, 20, 0.44)`,c=t?`rgba(10, 14, 16, 0.20)`:`rgba(14, 18, 20, 0.42)`,l=t?`rgba(10, 14, 16, 0.16)`:`rgba(14, 18, 20, 0.36)`,u=t?`rgba(10, 14, 16, 0.14)`:`rgba(12, 16, 18, 0.18)`,d=t?`rgba(255, 255, 255, 0.08)`:`rgba(255, 255, 255, 0.10)`,f=t?`rgba(255, 255, 255, 0.14)`:`rgba(255, 255, 255, 0.16)`,p=t?`rgba(6, 10, 12, 0.26)`:`rgba(6, 10, 12, 0.34)`,m=t?`linear-gradient(158deg, rgba(16, 20, 22, 0.34), rgba(10, 14, 16, 0.46) 59%, rgba(12, 16, 18, 0.40))`:`linear-gradient(158deg, rgba(16, 20, 22, 0.46), rgba(10, 14, 16, 0.60) 59%, rgba(12, 16, 18, 0.52))`,h=t?`linear-gradient(158deg, rgba(14, 18, 20, 0.78), rgba(10, 14, 16, 0.86) 59%, rgba(12, 16, 18, 0.82))`:`linear-gradient(158deg, rgba(14, 18, 20, 0.82), rgba(10, 14, 16, 0.90) 59%, rgba(12, 16, 18, 0.86))`,g={"--sh-bg-solid":o,"--sh-bg-main":o,"--sh-bg-rail":s,"--sh-bg-side":c,"--sh-bg-card":d,"--sh-bg-card-hover":f,"--sh-bg-input":p,"--sh-bg-bar-float":`rgba(16, 22, 24, 0.50)`,"--sh-bg-drawer":`rgba(16, 21, 24, 0.58)`,"--sh-bar-blur":`blur(20px) saturate(142%)`,"--sh-bg-popover":`rgba(14, 17, 20, 0.93)`,"--sh-bg-modal":`rgba(14, 17, 20, 0.94)`,"--sh-scroll-track-main":`#121518`,"--sh-scroll-track-side":`#14181b`,"--sh-scroll-track-rail":`#121518`,"--sh-scroll-track-card":`#161a1e`,"--sh-scroll-track-input":`#101316`,"--sh-fg":`#ffffff`,"--sh-fg2":`rgba(255, 255, 255, 0.80)`,"--sh-fg3":`rgba(255, 255, 255, 0.54)`,"--sh-line":`rgba(255, 255, 255, 0.16)`,"--sh-line-strong":`rgba(255, 255, 255, 0.28)`,"--sh-hover":`rgba(255, 255, 255, 0.12)`,"--sh-inset-hi":`rgba(255, 255, 255, 0.28)`,"--sh-accent":`#ffffff`,"--sh-accent-fg":`#ffffff`,"--sh-ring":`rgba(255, 255, 255, 0.30)`,"--sh-sel-bg":`rgba(255, 255, 255, 0.20)`,"--sh-sel-line":`rgba(255, 255, 255, 0.46)`,"--sh-sel-fg":`#ffffff`,"--sh-primary":`rgba(255, 255, 255, 0.92)`,"--sh-primary-fg":`#121619`,"--sh-primary-hover":`#ffffff`,"--sh-danger":`#ff868c`,"--sh-danger-bg":`rgba(255, 110, 118, 0.18)`,"--sh-danger-line":`rgba(255, 134, 140, 0.44)`,"--sh-warn":`#ffd089`,"--sh-shadow-xs":`inset 0 0 0 1px rgba(255, 255, 255, 0.16), inset 0 1px 0 rgba(255, 255, 255, 0.24), 0 2px 8px rgba(0, 0, 0, 0.16)`,"--sh-shadow-sm":`inset 0 0 0 1px rgba(255, 255, 255, 0.18), inset 0 1px 0 rgba(255, 255, 255, 0.26), 0 8px 24px rgba(0, 0, 0, 0.24)`,"--sh-shadow-md":`0 18px 46px rgba(0, 0, 0, 0.34), 0 4px 12px rgba(0, 0, 0, 0.22)`,"--sh-backdrop":`rgba(4, 7, 9, 0.42)`,"--gl-ui-blur":r,"--gl-ui-blur-lg":i,"--gl-ui-sat":a,"--gl-spring":`cubic-bezier(0.2, 0.94, 0.32, 1.16)`,"--gl-settle":`cubic-bezier(0.22, 1, 0.36, 1)`,"--gl-text-shadow":`0 1px 3px rgba(0, 0, 0, 0.42)`,"--gl-surface-rail":s,"--gl-surface-side":c,"--gl-surface-head":l,"--gl-surface-ws-backdrop":u,"--gl-surface-float-glass":`linear-gradient(160deg, rgba(20, 26, 28, 0.42), rgba(12, 16, 18, 0.52))`,"--gl-surface-drawer-glass":`linear-gradient(158deg, rgba(22, 28, 30, 0.48), rgba(12, 16, 18, 0.60) 60%, rgba(16, 22, 24, 0.54))`,"--gl-surface-ws-shell":m,"--gl-surface-ws-read":h,"--gl-surface-tile":`linear-gradient(145deg, rgba(255, 255, 255, 0.14), rgba(255, 255, 255, 0.05))`,"--gl-surface-tile-hover":`linear-gradient(145deg, rgba(255, 255, 255, 0.22), rgba(255, 255, 255, 0.09))`,"--gl-surface-pill":`linear-gradient(160deg, rgba(255, 255, 255, 0.15), rgba(255, 255, 255, 0.06))`,"--gl-surface-active":`rgba(255, 255, 255, 0.22)`,"--gl-surface-groove":`rgba(4, 10, 12, 0.28)`,"--gl-surface-pop-shelf":t?`linear-gradient(158deg, rgba(18, 22, 24, 0.36), rgba(10, 14, 16, 0.48) 59%, rgba(12, 16, 18, 0.42))`:`linear-gradient(158deg, rgba(18, 22, 24, 0.46), rgba(10, 14, 16, 0.60) 59%, rgba(12, 16, 18, 0.52))`,"--gl-surface-modal-shelf":t?`linear-gradient(158deg, rgba(16, 20, 22, 0.44), rgba(10, 14, 16, 0.58) 59%, rgba(12, 16, 18, 0.50))`:`linear-gradient(158deg, rgba(16, 20, 22, 0.54), rgba(10, 14, 16, 0.68) 59%, rgba(12, 16, 18, 0.60))`,"--gl-surface-pop":t?`rgba(14, 18, 20, 0.86)`:`rgba(14, 18, 20, 0.90)`,"--gl-surface-modal":h,"--gl-edge":`inset 0 0 0 1px rgba(255, 255, 255, 0.17), inset 0 1px 0 rgba(255, 255, 255, 0.28)`,"--gl-edge-strong":`inset 0 0 0 1px rgba(255, 255, 255, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.46), inset 0 -1px 0 rgba(255, 255, 255, 0.10)`,"--gl-rim-grad":`linear-gradient(145deg, rgba(255, 255, 255, 0.92), rgba(255, 255, 255, 0.34) 32%, rgba(255, 255, 255, 0.12) 51%, rgba(255, 255, 255, 0.54) 91%, rgba(255, 255, 255, 0.82))`,"--gl-bloom":`radial-gradient(ellipse at 4% -16%, rgba(255, 255, 255, 0.20), transparent 52%)`,"--gl-group-sep":`rgba(255, 255, 255, 0.22)`},_={"--gl-rd-tint":Array.isArray(n.glassTint)?n.glassTint.join(`, `):`14, 18, 20`,"--gl-rd-tint-deep":Array.isArray(n.glassTintDeep)?n.glassTintDeep.join(`, `):`10, 14, 16`,"--gl-rd-a1":t?`0.44`:`0.50`,"--gl-rd-a2":t?`0.56`:`0.62`,"--gl-rd-a3":t?`0.50`:`0.56`,"--gl-rd-user-base-a":t?`0.34`:`0.40`,"--gl-rd-input-a1":t?`0.50`:`0.54`,"--gl-rd-input-a2":t?`0.60`:`0.64`};return{tone:`dark`,bootBg:o,preview:{bg:n.preview?.bg||`#34522f`,card:n.preview?.card||`rgba(255, 255, 255, 0.18)`,accent:n.preview?.accent||`#ffffff`,style:`glass`},vars:g,readerVars:_,nativeOverrides:{"--SmartThemeBlurTintColor":t?`rgba(10, 16, 18, 0.28)`:`rgba(12, 18, 20, 0.36)`,"--SmartThemeChatTintColor":t?`rgba(10, 14, 16, 0.24)`:`rgba(12, 16, 18, 0.40)`,"--SmartThemeUserMesBlurTintColor":t?`rgba(255, 255, 255, 0.09)`:`rgba(255, 255, 255, 0.11)`,"--SmartThemeBotMesBlurTintColor":t?`rgba(10, 16, 18, 0.26)`:`rgba(12, 18, 20, 0.34)`,"--chat-tint-color":t?`rgba(10, 14, 16, 0.24)`:`rgba(12, 16, 18, 0.40)`,"--blur-tint-color":t?`rgba(10, 16, 18, 0.28)`:`rgba(12, 18, 20, 0.36)`,"--grey10":`rgba(255, 255, 255, 0.10)`,"--grey30":`rgba(255, 255, 255, 0.18)`,"--greyCAIbg":`rgba(10, 16, 18, 0.30)`,"--black30a":`rgba(8, 12, 14, 0.20)`,"--black50a":`rgba(8, 12, 14, 0.34)`,"--black70a":`rgba(8, 12, 14, 0.48)`,"--black90a":`rgba(8, 12, 14, 0.62)`}}}var T7={id:`glass`,label:`玻璃`,badge:`耗性能`,icon:`fa-solid fa-droplet`,category:`fx`,surfaceStyle:`glass`,iconSet:`rounded`,keepFxBehindWorkspace:!0,keepFxInReader:!0,description:`通透磨砂玻璃与雨窗氛围，书架与聊天页同步生效（较耗性能）`,optionsTitle:`玻璃`,preview:{bg:`#34522f`,card:`rgba(255, 255, 255, 0.18)`,accent:`#ffffff`,style:`glass`},capabilities:{shell:!0,reader:!0},shellCss:`themes/skins/glass/shell.css`,nativeThemeName:v7,nativeThemeNames:[v7],nativeThemeRev:4,defaultOptions:S7,normalizeOptions(e,t=null){let n=C7(e||{},t);return{material:b7.has(n.material)?n.material:S7.material,rain:x7.has(n.rain)?n.rain:S7.rain,wired:typeof n.wired==`boolean`?n.wired:S7.wired,artwork:g7(n.artwork)?n.artwork:h7}},controls:[{type:`segment`,key:`material`,label:`玻璃质感`,desc:`切换界面的磨砂或透明效果`,options:[{value:`frosted`,label:`磨砂`},{value:`clear`,label:`透明`}]},{type:`segment`,key:`rain`,label:`窗面雨滴`,desc:`调整窗面雨滴的疏密程度`,options:[{value:`off`,label:`关闭`},{value:`drizzle`,label:`细雨`},{value:`light`,label:`小雨`},{value:`normal`,label:`中雨`},{value:`heavy`,label:`大雨`}]},{type:`toggle`,key:`wired`,label:`夹丝网格`,desc:`在玻璃背景上叠加细密的网格纹理`},{type:`segment`,key:`artwork`,label:`背景画面`,desc:`选择玻璃背后的风景画面`,options:p7.map(e=>({value:e.id,label:e.label,...e.openModule?{openModule:e.openModule}:null}))}],getBootBg(e){return w7(e).bootBg},getPreview(e){return w7(e).preview},getBodyAttrs(e){return{"data-glass-material":b7.has(e.material)?e.material:S7.material,"data-glass-rain":x7.has(e.rain)?e.rain:S7.rain,"data-glass-wired":e.wired?`1`:`0`,"data-glass-artwork":g7(e.artwork)?e.artwork:h7}},resolveTokens(e){let t=w7(e);return{tone:t.tone,vars:t.vars,readerVars:t.readerVars,nativeOverrides:t.nativeOverrides}},buildNativeTheme(){return y7()},async mountFx(e,t){let{mountGlassStage:n}=await a(async()=>{let{mountGlassStage:e}=await import(`./chunks/gl-stage.D050ZO7i.js`);return{mountGlassStage:e}},__vite__mapDeps([0,1]),import.meta.url),r=n(e,t.getState());return r.setPaused(t.isPaused()),r}};function E7({name:e,commentTitle:t,colorScheme:n,rev:r=5,ril:i,rd:a,scrollbarColor:o,chatBg:s,avatarShadow:c,mesBlockShadow:l,dashFillHex:u,dashFillOpacity:d,blockquoteNestedBg:f,blockquoteNestedBorder:p,linkUnderlineColor:m,codeBg:h,codeBorder:g,preBg:_,preBorder:v,hljs:y,thBg:b,selectionBg:x,reasoningHeaderBg:S,reasoningBodyBg:C,sendFormBg:w,sendFormShadow:T,textareaBg:E,textareaBorder:D,textareaPlaceholder:ee,qrBtnBg:O,nativeColors:k}){let te=encodeURIComponent(u),ne=`/* BetterTavern Built-in Theme: ${t} [btu-rev:${r}] */
:root {
    --ril-paper:         ${i.paper};
    --ril-paper-soft:    ${i.paperSoft};
    --ril-paper-deep:    ${i.paperDeep};
    --ril-ink:           ${i.ink};
    --ril-ink-soft:      ${i.inkSoft};
    --ril-ink-faint:     ${i.inkFaint};
    --ril-navy:          ${i.navy};
    --ril-navy-faint:    ${i.navyFaint};
    --ril-apricot:       ${i.apricot};
    --ril-apricot-faint: ${i.apricotFaint};
    --ril-rule:          ${i.rule};
    --ril-note-bg:       ${i.noteBg};
    --ril-note-shadow:   ${i.noteShadow};
}

body.st-modern :is(#st-read-left, #st-read-right, #st-read-hint) {
    --rd-surface:       ${a.surface};
    --rd-hover:         ${a.hover};
    --rd-fg:            ${a.fg};
    --rd-fg-muted:      ${a.fgMuted};
    --rd-border:        ${a.border};
    --rd-accent:        ${a.accent};
    --rd-accent-bg:     ${a.accentBg};
    --rd-accent-border: ${a.accentBorder};
    --rd-shadow:        ${a.shadow};
}

body:not(.st-shelf-open) {
    background-color: var(--ril-paper);
}

#sheld,
#chat,
#form_sheld {
    color-scheme: ${n};
    color: var(--ril-ink);
    text-shadow: none;
}

#sheld::-webkit-scrollbar,
#chat::-webkit-scrollbar,
#form_sheld::-webkit-scrollbar,
#chat *::-webkit-scrollbar {
    width: 10px;
    height: 10px;
    background: var(--ril-paper) !important;
    background-color: var(--ril-paper) !important;
}

#sheld::-webkit-scrollbar-button,
#chat::-webkit-scrollbar-button,
#form_sheld::-webkit-scrollbar-button,
#chat *::-webkit-scrollbar-button {
    display: none !important;
    width: 0 !important;
    height: 0 !important;
}

#sheld::-webkit-scrollbar-track,
#sheld::-webkit-scrollbar-track:hover,
#sheld::-webkit-scrollbar-track-piece,
#chat::-webkit-scrollbar-track,
#chat::-webkit-scrollbar-track:hover,
#chat::-webkit-scrollbar-track-piece,
#form_sheld::-webkit-scrollbar-track,
#form_sheld::-webkit-scrollbar-track:hover,
#form_sheld::-webkit-scrollbar-track-piece,
#chat *::-webkit-scrollbar-track,
#chat *::-webkit-scrollbar-track:hover,
#chat *::-webkit-scrollbar-track-piece {
    background: var(--ril-paper) !important;
    background-color: var(--ril-paper) !important;
    box-shadow: none !important;
    border: none !important;
}

#sheld::-webkit-scrollbar-thumb,
#sheld::-webkit-scrollbar-thumb:vertical,
#sheld::-webkit-scrollbar-thumb:horizontal,
#chat::-webkit-scrollbar-thumb,
#chat::-webkit-scrollbar-thumb:vertical,
#chat::-webkit-scrollbar-thumb:horizontal,
#form_sheld::-webkit-scrollbar-thumb,
#form_sheld::-webkit-scrollbar-thumb:vertical,
#form_sheld::-webkit-scrollbar-thumb:horizontal,
#chat *::-webkit-scrollbar-thumb,
#chat *::-webkit-scrollbar-thumb:vertical,
#chat *::-webkit-scrollbar-thumb:horizontal {
    background-color: ${o} !important;
    box-shadow: none !important;
    border-radius: 999px !important;
    border: 2px solid var(--ril-paper) !important;
    background-clip: padding-box !important;
    min-height: 32px;
}

#sheld::-webkit-scrollbar-thumb:hover,
#chat::-webkit-scrollbar-thumb:hover,
#form_sheld::-webkit-scrollbar-thumb:hover,
#chat *::-webkit-scrollbar-thumb:hover {
    background-color: ${n===`light`?`#676872`:`#93949f`} !important;
}

#sheld::-webkit-scrollbar-corner,
#chat::-webkit-scrollbar-corner,
#form_sheld::-webkit-scrollbar-corner,
#chat *::-webkit-scrollbar-corner {
    background: var(--ril-paper) !important;
    background-color: var(--ril-paper) !important;
}

@media (max-width: 768px), (pointer: coarse) {
    #sheld::-webkit-scrollbar,
    #chat::-webkit-scrollbar,
    #form_sheld::-webkit-scrollbar {
        width: 6px;
        height: 6px;
    }

    #sheld::-webkit-scrollbar-thumb,
    #sheld::-webkit-scrollbar-thumb:vertical,
    #chat::-webkit-scrollbar-thumb,
    #chat::-webkit-scrollbar-thumb:vertical {
        border-width: 1px !important;
    }
}

@supports (-moz-appearance: none) {
    #sheld,
    #chat,
    #form_sheld {
        scrollbar-color: ${o} var(--ril-paper);
        scrollbar-width: thin;
    }
}

#chat {
    background-color: ${s} !important;
    background-image: none !important;
    border-color: var(--ril-ink-faint) !important;
    color: var(--ril-ink) !important;
    backdrop-filter: none !important;
    -webkit-backdrop-filter: none !important;
}

#chat .mes {
    position: relative;
    flex-direction: column !important;
    gap: 4px;
    padding-top: 56px !important;
    background: transparent !important;
    border: none !important;
    box-shadow: none !important;
}

#chat .mes::before {
    display: none !important;
    content: none !important;
}

#chat .mes .mesAvatarWrapper {
    position: absolute !important;
    left: 34px;
    top: 72px;
    z-index: 3;
    display: flex !important;
    flex-direction: row !important;
    align-items: center;
    gap: 10px;
    width: auto;
    min-width: min(380px, calc(100% - 68px));
    max-width: calc(100% - 68px);
    height: 42px;
    box-sizing: border-box;
    padding: 0 16px 0 6px;
    border: 1px solid var(--ril-ink-faint);
    border-left: 2px solid var(--ril-apricot);
    border-radius: 0;
    background: var(--ril-note-bg);
    box-shadow: var(--ril-note-shadow);
    transform: rotate(-1.4deg);
    transform-origin: 50px 21px;
}

#chat .mes[is_user='true'] .mesAvatarWrapper {
    transform: rotate(1.4deg);
}

#chat .mes .mesAvatarWrapper .avatar,
#chat .mes .mesAvatarWrapper .avatar img {
    width: 36px;
    height: 36px;
    flex: none;
    border-radius: 50%;
}

#chat .mes .mesAvatarWrapper .avatar {
    transform: rotate(-6deg);
    box-shadow: ${c};
}

#chat .mes[is_user='true'] .mesAvatarWrapper .avatar {
    transform: rotate(6deg);
}

#chat .mes .mesAvatarWrapper .mesIDDisplay {
    width: 46px;
    flex: none;
    text-align: center;
    font-size: 13px;
    font-weight: 600;
    letter-spacing: 0.03em;
    color: var(--ril-navy);
    opacity: 1;
}

#chat .mes .mesAvatarWrapper .tokenCounterDisplay {
    margin-left: auto;
    padding-left: 10px;
    font-size: 11px;
    color: var(--ril-ink-soft);
}

#chat .mes .mesAvatarWrapper .mes_timer,
#chat .mes .timestamp-icon {
    display: none;
}

#chat .mes.smallSysMes {
    padding-top: 10px !important;
}

#chat .mes.smallSysMes .mes_block {
    padding-top: 20px !important;
}

#chat .mes .mes_block {
    position: relative;
    border-radius: 0 !important;
    padding: 62px 26px 30px !important;
    background: var(--ril-paper-deep) !important;
    border: 1px solid var(--ril-ink-faint) !important;
    box-shadow: ${l} !important;
}

#chat .mes[is_user='true'] .mes_block {
    background: var(--ril-paper-soft) !important;
}

#chat .mes .ch_name {
    position: static;
    height: 0;
    min-height: 0;
    margin: 0;
    padding: 0;
}

#chat .mes .ch_name .name_text {
    display: none;
}

#chat .mes .ch_name .mes_buttons {
    position: absolute;
    top: 17px;
    right: 26px;
    z-index: 4;
}

#chat .mes .ch_name .mes_edit_buttons {
    position: absolute;
    top: 17px;
    right: 78px;
    z-index: 4;
}

#chat .mes .mes_button,
#chat .mes .swipe_left,
#chat .mes .swipe_right,
#chat .mes .swipes-counter {
    color: var(--ril-ink-soft);
    text-shadow: none;
}

#chat .mes .mes_button:hover,
#chat .mes .swipe_left:hover,
#chat .mes .swipe_right:hover {
    color: var(--ril-navy);
}

#chat .mes .ch_name .mes_ghost {
    position: absolute;
    top: 19px;
    left: 26px;
    z-index: 4;
    font-size: 12px;
    color: var(--ril-ink-soft);
}

#chat .mes .ch_name .timestamp {
    position: absolute;
    left: 142px;
    top: 33px;
    z-index: 4;
    line-height: 16px;
    font-size: 11px;
    color: var(--ril-ink-soft);
    white-space: nowrap;
    transform: rotate(-1.4deg);
    transform-origin: -58px 8px;
}

#chat .mes[is_user='true'] .ch_name .timestamp {
    transform: rotate(1.4deg);
}

#chat .mes .mes_text {
    padding: 4px 6px;
    font-family: 'Noto Serif SC', 'Source Han Serif SC', 'Songti SC', 'Yu Mincho', 'Hiragino Mincho ProN', SimSun, serif;
    font-size: calc(var(--mainFontSize, 15px) * 1.12);
    font-size: round(calc(var(--mainFontSize, 15px) * 1.12), 1px);
    font-weight: 500;
    line-height: 1.85;
    letter-spacing: 0;
    color: var(--ril-ink) !important;
    text-align: justify;
    text-shadow: none !important;
}

#chat .mes .mes_text p {
    margin: 0 0 0.6em;
    text-indent: 2em;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='9' height='40' viewBox='0 0 9 40' preserveAspectRatio='none'%3E%3Crect x='0' y='33' width='4' height='1.5' fill='${te}' fill-opacity='${d}'/%3E%3C/svg%3E");
    background-size: 9px 1.85em;
    background-repeat: repeat;
}

#chat .mes .mes_text p:last-child {
    margin-bottom: 0;
}

#chat .mes .mes_text blockquote p,
#chat .mes .mes_text li p,
#chat .mes .mes_text td p,
#chat .mes .mes_text th p,
#chat .mes .mes_text details p {
    text-indent: 0;
    margin: 0;
    background-image: none;
}

#chat .mes .mes_text q {
    color: var(--ril-navy) !important;
}

#chat .mes .mes_text em {
    color: var(--ril-navy);
}

#chat .mes .mes_text > p:first-of-type::first-letter {
    font-size: 1.5em;
    line-height: 1;
    font-weight: 700;
    color: var(--ril-navy);
    margin-right: 0.06em;
}

#chat .mes .mes_text h1,
#chat .mes .mes_text h2,
#chat .mes .mes_text h3,
#chat .mes .mes_text h4 {
    color: var(--ril-navy);
    font-weight: 700;
    letter-spacing: 0.05em;
    margin: 1.1em 0 0.5em;
}

#chat .mes .mes_text h1::before,
#chat .mes .mes_text h2::before {
    content: "";
    display: inline-block;
    width: 3px;
    height: 0.95em;
    margin-right: 0.5em;
    vertical-align: -0.08em;
    border-radius: 0;
    background: var(--ril-apricot);
}

#chat .mes .mes_text blockquote {
    margin: 10px 0;
    padding: 9px 14px 9px 16px;
    border-left: 2px solid var(--ril-navy);
    border-radius: 0;
    background: var(--ril-navy-faint);
}

#chat .mes .mes_text blockquote blockquote {
    background: ${f};
    border-left-color: ${p};
}

#chat .mes .mes_text hr {
    height: 1px;
    border: none;
    opacity: 0.55;
    margin: 22px 12%;
    background: repeating-linear-gradient(90deg, var(--ril-apricot) 0 4px, transparent 4px 10px);
}

#chat .mes .mes_text mark {
    background: var(--ril-apricot-faint);
    color: inherit;
    padding: 0 0.15em;
    border-radius: 0;
}

#chat .mes .mes_text u,
#chat .mes .mes_text ins {
    text-decoration-color: rgba(198, 130, 99, 0.7);
    text-underline-offset: 4px;
}

#chat .mes .mes_text a {
    color: var(--ril-navy);
    text-decoration-color: ${m};
    text-underline-offset: 4px;
}

#chat .mes .mes_text code {
    background: ${h};
    border: 1px solid ${g};
    border-radius: 0;
    padding: 0.08em 0.35em;
    color: var(--ril-ink);
}

#chat .mes .mes_text pre {
    background: ${_};
    border: 1px solid ${v};
    border-radius: 0;
    padding: 12px 14px;
}

#chat .mes .mes_text pre code {
    background: transparent;
    border: none;
    padding: 0;
}

#chat .mes .mes_text pre,
#chat .mes .mes_text pre code,
#chat .mes .mes_reasoning pre,
#chat .mes .mes_reasoning pre code {
    max-height: none !important;
    height: auto !important;
    overflow: visible !important;
    white-space: pre-wrap;
    word-break: break-word;
    line-height: 1.7;
}

#chat .mes .mes_text pre code .hljs-comment,
#chat .mes .mes_text pre code .hljs-quote { color: ${y.comment}; font-style: italic; }
#chat .mes .mes_text pre code .hljs-keyword,
#chat .mes .mes_text pre code .hljs-selector-tag,
#chat .mes .mes_text pre code .hljs-literal,
#chat .mes .mes_text pre code .hljs-doctag,
#chat .mes .mes_text pre code .hljs-name { color: ${y.keyword}; font-weight: 600; }
#chat .mes .mes_text pre code .hljs-string,
#chat .mes .mes_text pre code .hljs-regexp,
#chat .mes .mes_text pre code .hljs-addition { color: ${y.string}; }
#chat .mes .mes_text pre code .hljs-number,
#chat .mes .mes_text pre code .hljs-symbol,
#chat .mes .mes_text pre code .hljs-bullet,
#chat .mes .mes_text pre code .hljs-meta { color: ${y.number}; }
#chat .mes .mes_text pre code .hljs-title,
#chat .mes .mes_text pre code .hljs-section,
#chat .mes .mes_text pre code .hljs-built_in { color: ${y.title}; font-weight: 600; }
#chat .mes .mes_text pre code .hljs-type,
#chat .mes .mes_text pre code .hljs-class .hljs-title { color: ${y.type}; }
#chat .mes .mes_text pre code .hljs-subst,
#chat .mes .mes_text pre code .hljs-params,
#chat .mes .mes_text pre code .hljs-property,
#chat .mes .mes_text pre code .hljs-attr,
#chat .mes .mes_text pre code .hljs-variable,
#chat .mes .mes_text pre code .hljs-template-variable { color: ${y.variable}; }
#chat .mes .mes_text pre code .hljs-deletion { color: ${y.deletion}; }

#chat .mes .mes_text table {
    border-collapse: collapse;
    margin: 10px 0;
}

#chat .mes .mes_text th,
#chat .mes .mes_text td {
    border: 1px solid var(--ril-ink-faint);
    padding: 5px 10px;
}

#chat .mes .mes_text th {
    background: ${b};
    font-weight: 600;
}

#chat .mes .mes_text ::selection,
#chat .mes .mes_text::selection {
    background: ${x};
}

#chat .mes_reasoning_header {
    background: ${S} !important;
    color: var(--ril-ink) !important;
    border-radius: 0;
}

#chat .mes_reasoning_body {
    background: ${C} !important;
    color: var(--ril-ink) !important;
    border-radius: 0;
}

#chat .mes[mesid='0'] .mes_text p {
    text-indent: 0;
    background-image: none;
    margin: 0 0 0.5em;
}

#chat .mes[mesid='0'] .mes_text > p:first-of-type::first-letter {
    font-size: inherit;
    line-height: inherit;
    font-weight: inherit;
    color: inherit;
    margin-right: 0;
}

#chat .mes[mesid='0'] .mes_text .flex-container {
    justify-content: center;
    gap: 8px;
    margin-top: 14px;
}

#form_sheld {
    background: transparent !important;
}

#send_form {
    position: relative;
    background: ${w} !important;
    border: 1px solid var(--ril-ink-faint) !important;
    border-radius: 0 !important;
    box-shadow: ${T} !important;
    color: var(--ril-ink) !important;
}

#send_form::before {
    content: none !important;
    display: none !important;
}

#send_form .interactable,
#send_form #send_but,
#send_form #options_button,
#send_form #extensionsMenuButton {
    color: var(--ril-ink) !important;
    text-shadow: none !important;
}

#send_textarea {
    background: ${E} !important;
    color: var(--ril-ink) !important;
    border: 1px solid ${D} !important;
    border-radius: 0 !important;
    text-shadow: none !important;
}

#send_textarea::placeholder {
    color: ${ee} !important;
}

#qr--popoutTrigger {
    flex-grow: 1;
    max-width: 100%;
    max-height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 5px;
}

#qr--bar {
    max-height: 0;
    overflow-y: hidden;
    position: absolute !important;
    bottom: 100%;
    left: 0;
    right: 0;
    z-index: 0;
    border-radius: 0;
    border: 1px solid var(--ril-ink-faint);
    border-bottom: none;
    background: var(--ril-paper) !important;
    transition: max-height 0.35s ease;
}

#send_form:has(#send_textarea:focus-within) #qr--bar,
#qr--bar:hover,
#qr--bar:focus-within {
    max-height: 80px;
    z-index: 100;
    overflow-y: auto;
}

#qr--bar .menu_button {
    background: ${O} !important;
    color: var(--ril-ink) !important;
    border: 1px solid var(--ril-ink-faint) !important;
    border-radius: 0 !important;
    text-shadow: none !important;
}

@media screen and (max-width: 1000px) {
    #chat .mes {
        padding-top: 68px !important;
    }

    #chat .mes .mesAvatarWrapper {
        top: 84px;
        left: 20px;
    }

    #chat .mes .mes_block {
        padding-top: 70px !important;
    }

    #chat .mes .mesAvatarWrapper .tokenCounterDisplay {
        display: none;
    }

    #chat .mes .ch_name .timestamp {
        font-size: 10px;
    }
}`;return{name:e,blur_strength:0,main_text_color:k.mainText,italics_text_color:k.italicsText,underline_text_color:k.underlineText,quote_text_color:k.quoteText,blur_tint_color:k.blurTint,chat_tint_color:k.chatTint,user_mes_blur_tint_color:k.userMesBlurTint,bot_mes_blur_tint_color:k.botMesBlurTint,shadow_color:`rgba(0, 0, 0, 0)`,shadow_width:0,border_color:k.border,font_scale:1,fast_ui_mode:!1,waifuMode:!1,avatar_style:0,chat_display:0,noShadows:!0,chat_width:50,timer_enabled:!1,timestamps_enabled:!0,timestamp_model_icon:!1,mesIDDisplay_enabled:!0,hideChatAvatars_enabled:!1,message_token_count_enabled:!1,expand_message_actions:!1,custom_css:ne}}var e9={"--sh-bg-solid":`#f6efe3`,"--sh-bg-rail":`#ede2cf`,"--sh-bg-side":`#f3eadb`,"--sh-bg-main":`#faf4ea`,"--sh-bg-card":`#fffbf3`,"--sh-bg-card-hover":`#f7eedf`,"--sh-bg-input":`#efe4d3`,"--sh-fg":`#3b2b20`,"--sh-fg2":`#6d5443`,"--sh-fg3":`#967c68`,"--sh-line":`rgba(116, 79, 51, 0.16)`,"--sh-line-strong":`rgba(116, 79, 51, 0.28)`,"--sh-hover":`rgba(201, 109, 59, 0.09)`,"--sh-inset-hi":`rgba(255, 252, 245, 0.9)`,"--sh-accent":`#c96d3b`,"--sh-accent-fg":`#a65326`,"--sh-ring":`rgba(201, 109, 59, 0.26)`,"--sh-sel-bg":`rgba(201, 109, 59, 0.14)`,"--sh-sel-line":`rgba(201, 109, 59, 0.48)`,"--sh-sel-fg":`#3b2b20`,"--sh-primary":`#c96d3b`,"--sh-primary-fg":`#fffaf2`,"--sh-primary-hover":`#b45a2a`,"--sh-danger":`#c24343`,"--sh-danger-bg":`rgba(194, 67, 67, 0.11)`,"--sh-danger-line":`rgba(194, 67, 67, 0.35)`,"--sh-warn":`#c97b32`,"--sh-shadow-xs":`0 1px 2px rgba(72, 46, 26, 0.08)`,"--sh-shadow-sm":`0 3px 10px rgba(72, 46, 26, 0.09), inset 0 1px 0 rgba(255, 252, 245, 0.85)`,"--sh-shadow-md":`0 12px 30px rgba(72, 46, 26, 0.14)`,"--sh-backdrop":`rgba(59, 43, 32, 0.32)`},t9={"--SmartThemeEmColor":`#c96d3b`,"--SmartThemeUnderlineColor":`#d88c52`,"--SmartThemeQuoteColor":`#b45a2a`,"--SmartThemeBorderColor":`rgba(116, 79, 51, 0.22)`,"--SmartThemeBlurTintColor":`#fffbf3`,"--SmartThemeChatTintColor":`#faf4ea`,"--SmartThemeUserMesBlurTintColor":`#f3eadb`,"--SmartThemeBotMesBlurTintColor":`#fffbf3`,"--black30a":`rgba(72, 46, 26, 0.05)`,"--black50a":`rgba(72, 46, 26, 0.09)`,"--black70a":`rgba(72, 46, 26, 0.14)`,"--black90a":`rgba(72, 46, 26, 0.2)`,"--grey10":`#efe5d6`,"--grey30":`#decbb3`,"--grey30a":`rgba(116, 79, 51, 0.1)`,"--grey50":`#9c8370`,"--grey70":`#6d5443`,"--grey7070a":`rgba(116, 79, 51, 0.16)`,"--white20a":`rgba(116, 79, 51, 0.06)`,"--white30a":`rgba(116, 79, 51, 0.1)`,"--white50a":`rgba(116, 79, 51, 0.45)`},n9={"--sh-bg-solid":`#192030`,"--sh-bg-rail":`#131926`,"--sh-bg-side":`#171d2c`,"--sh-bg-main":`#1b2232`,"--sh-bg-card":`#232c41`,"--sh-bg-card-hover":`#2a354e`,"--sh-bg-input":`#141a28`,"--sh-fg":`#e6eefb`,"--sh-fg2":`#a8bad8`,"--sh-fg3":`#7689ab`,"--sh-line":`rgba(130, 174, 240, 0.16)`,"--sh-line-strong":`rgba(130, 174, 240, 0.28)`,"--sh-hover":`rgba(109, 182, 255, 0.11)`,"--sh-inset-hi":`rgba(216, 232, 255, 0.07)`,"--sh-accent":`#6db6ff`,"--sh-accent-fg":`#8ac7ff`,"--sh-ring":`rgba(109, 182, 255, 0.28)`,"--sh-sel-bg":`rgba(109, 182, 255, 0.16)`,"--sh-sel-line":`rgba(109, 182, 255, 0.48)`,"--sh-sel-fg":`#e6eefb`,"--sh-primary":`#58a4f2`,"--sh-primary-fg":`#0b1422`,"--sh-primary-hover":`#72b4f8`,"--sh-danger":`#ec6f78`,"--sh-danger-bg":`rgba(236, 111, 120, 0.14)`,"--sh-danger-line":`rgba(236, 111, 120, 0.36)`,"--sh-warn":`#e5aa58`,"--sh-shadow-xs":`0 1px 3px rgba(6, 10, 18, 0.35)`,"--sh-shadow-sm":`0 4px 14px rgba(6, 10, 18, 0.4), inset 0 1px 0 rgba(216, 232, 255, 0.06)`,"--sh-shadow-md":`0 14px 32px rgba(6, 10, 18, 0.56)`,"--sh-backdrop":`rgba(6, 10, 18, 0.56)`},r9={"--SmartThemeEmColor":`#6db6ff`,"--SmartThemeUnderlineColor":`#f0a6ca`,"--SmartThemeQuoteColor":`#8ac7ff`,"--SmartThemeBorderColor":`rgba(130, 174, 240, 0.2)`,"--SmartThemeBlurTintColor":`#232c41`,"--SmartThemeChatTintColor":`#1b2232`,"--SmartThemeUserMesBlurTintColor":`#28334c`,"--SmartThemeBotMesBlurTintColor":`#20283b`,"--black30a":`rgba(6, 10, 18, 0.24)`,"--black50a":`rgba(6, 10, 18, 0.38)`,"--black70a":`rgba(6, 10, 18, 0.54)`,"--black90a":`rgba(6, 10, 18, 0.72)`,"--grey10":`#29334a`,"--grey30":`#3b4866`,"--grey30a":`rgba(130, 174, 240, 0.14)`,"--grey50":`#697c9e`,"--grey70":`#99add0`,"--grey7070a":`rgba(130, 174, 240, 0.22)`,"--white20a":`rgba(216, 232, 255, 0.08)`,"--white30a":`rgba(216, 232, 255, 0.14)`,"--white50a":`rgba(216, 232, 255, 0.48)`};function i9(e){return E7(e===`bluecat`?{name:`BetterTavern - 蓝色猫`,commentTitle:`蓝色猫夜空物语`,colorScheme:`dark`,rev:`cat-blue-1`,ril:{paper:`#1b2232`,paperSoft:`#222b3e`,paperDeep:`#151b28`,ink:`#e4ecfa`,inkSoft:`#9fb3d4`,inkFaint:`rgba(130, 174, 240, 0.18)`,navy:`#6db6ff`,navyFaint:`rgba(109, 182, 255, 0.12)`,apricot:`#f0a6ca`,apricotFaint:`rgba(240, 166, 202, 0.12)`,rule:`rgba(130, 174, 240, 0.12)`,noteBg:`rgba(35, 44, 65, 0.94)`,noteShadow:`0 2px 6px rgba(6, 10, 18, 0.28)`},rd:{surface:`rgba(23, 29, 44, 0.94)`,hover:`rgba(109, 182, 255, 0.14)`,fg:`#e6eefb`,fgMuted:`#a8bad8`,border:`rgba(130, 174, 240, 0.22)`,accent:`#8ac7ff`,accentBg:`rgba(109, 182, 255, 0.18)`,accentBorder:`rgba(109, 182, 255, 0.48)`,shadow:`0 4px 16px rgba(6, 10, 18, 0.44)`},scrollbarColor:`#5c7094`,chatBg:`rgba(27, 34, 50, 0.96)`,avatarShadow:`0 0 0 2px rgba(109, 182, 255, 0.28), 0 2px 6px rgba(6, 10, 18, 0.36)`,mesBlockShadow:`0 1px 3px rgba(6, 10, 18, 0.22)`,dashFillHex:`#6db6ff`,dashFillOpacity:`0.55`,blockquoteNestedBg:`rgba(109, 182, 255, 0.08)`,blockquoteNestedBorder:`rgba(109, 182, 255, 0.5)`,linkUnderlineColor:`rgba(109, 182, 255, 0.45)`,codeBg:`rgba(216, 232, 255, 0.07)`,codeBorder:`rgba(130, 174, 240, 0.16)`,preBg:`rgba(19, 25, 38, 0.9)`,preBorder:`rgba(130, 174, 240, 0.18)`,hljs:{comment:`#7689ab`,keyword:`#6db6ff`,string:`#8fd9b6`,number:`#f0b889`,title:`#9bd0ff`,type:`#f0a6ca`,variable:`#e4ecfa`,deletion:`#ec6f78`},thBg:`rgba(109, 182, 255, 0.16)`,selectionBg:`rgba(109, 182, 255, 0.32)`,reasoningHeaderBg:`rgba(109, 182, 255, 0.16)`,reasoningBodyBg:`rgba(109, 182, 255, 0.08)`,sendFormBg:`rgba(23, 29, 44, 0.97)`,sendFormShadow:`0 -1px 8px rgba(6, 10, 18, 0.32)`,textareaBg:`rgba(216, 232, 255, 0.07)`,textareaBorder:`rgba(130, 174, 240, 0.18)`,textareaPlaceholder:`rgba(168, 186, 216, 0.42)`,qrBtnBg:`rgba(35, 44, 65, 0.92)`,nativeColors:{mainText:`rgba(228, 236, 250, 1)`,italicsText:`rgba(109, 182, 255, 1)`,underlineText:`rgba(240, 166, 202, 1)`,quoteText:`rgba(138, 199, 255, 1)`,blurTint:`rgba(23, 29, 44, 0.96)`,chatTint:`rgba(27, 34, 50, 0.96)`,userMesBlurTint:`rgba(40, 51, 76, 0.94)`,botMesBlurTint:`rgba(32, 40, 59, 0.94)`,border:`rgba(130, 174, 240, 0.18)`}}:{name:`BetterTavern - 艾露猫`,commentTitle:`艾露猫暖棕日记`,colorScheme:`light`,rev:`cat-palico-1`,ril:{paper:`#faf4ea`,paperSoft:`#f3eadb`,paperDeep:`#ebe0ce`,ink:`#3b2b20`,inkSoft:`#6d5443`,inkFaint:`rgba(116, 79, 51, 0.16)`,navy:`#c96d3b`,navyFaint:`rgba(201, 109, 59, 0.1)`,apricot:`#d88c52`,apricotFaint:`rgba(216, 140, 82, 0.12)`,rule:`rgba(116, 79, 51, 0.12)`,noteBg:`rgba(255, 251, 243, 0.94)`,noteShadow:`0 2px 6px rgba(72, 46, 26, 0.08)`},rd:{surface:`rgba(246, 239, 227, 0.95)`,hover:`rgba(201, 109, 59, 0.1)`,fg:`#3b2b20`,fgMuted:`#6d5443`,border:`rgba(116, 79, 51, 0.24)`,accent:`#a65326`,accentBg:`rgba(201, 109, 59, 0.14)`,accentBorder:`rgba(201, 109, 59, 0.44)`,shadow:`0 4px 16px rgba(72, 46, 26, 0.12)`},scrollbarColor:`#b79e89`,chatBg:`rgba(250, 244, 234, 0.96)`,avatarShadow:`0 0 0 2px rgba(201, 109, 59, 0.24), 0 2px 5px rgba(72, 46, 26, 0.12)`,mesBlockShadow:`0 1px 3px rgba(72, 46, 26, 0.06)`,dashFillHex:`#c96d3b`,dashFillOpacity:`0.5`,blockquoteNestedBg:`rgba(201, 109, 59, 0.06)`,blockquoteNestedBorder:`rgba(201, 109, 59, 0.46)`,linkUnderlineColor:`rgba(201, 109, 59, 0.42)`,codeBg:`rgba(116, 79, 51, 0.06)`,codeBorder:`rgba(116, 79, 51, 0.15)`,preBg:`rgba(243, 234, 219, 0.85)`,preBorder:`rgba(116, 79, 51, 0.16)`,hljs:{comment:`#967c68`,keyword:`#c96d3b`,string:`#5e8855`,number:`#b85c2e`,title:`#8a4c28`,type:`#9d627d`,variable:`#3b2b20`,deletion:`#c24343`},thBg:`rgba(201, 109, 59, 0.12)`,selectionBg:`rgba(201, 109, 59, 0.24)`,reasoningHeaderBg:`rgba(201, 109, 59, 0.12)`,reasoningBodyBg:`rgba(201, 109, 59, 0.06)`,sendFormBg:`rgba(246, 239, 227, 0.97)`,sendFormShadow:`0 -1px 6px rgba(72, 46, 26, 0.08)`,textareaBg:`rgba(255, 251, 243, 0.9)`,textareaBorder:`rgba(116, 79, 51, 0.18)`,textareaPlaceholder:`rgba(116, 79, 51, 0.4)`,qrBtnBg:`rgba(255, 251, 243, 0.92)`,nativeColors:{mainText:`rgba(59, 43, 32, 1)`,italicsText:`rgba(201, 109, 59, 1)`,underlineText:`rgba(216, 140, 82, 1)`,quoteText:`rgba(180, 90, 42, 1)`,blurTint:`rgba(246, 239, 227, 0.96)`,chatTint:`rgba(250, 244, 234, 0.96)`,userMesBlurTint:`rgba(243, 234, 219, 0.94)`,botMesBlurTint:`rgba(255, 251, 243, 0.94)`,border:`rgba(116, 79, 51, 0.2)`}})}var a9={id:`cat`,label:`猫猫物语`,locked:!0,lockedReason:`该主题尚未完成，敬请期待`,inTopbarCycle:!1,icon:`fa-solid fa-cat`,category:`themed`,surfaceStyle:`plush`,iconSet:`cat`,description:`猫咪手账风格，含专属萌系图标与双配色，支持同步聊天页`,optionsTitle:`猫猫系列定制`,shelfLayout:{aspectRatio:`4 / 5`,radiusCard:`16px`,cardBorder:`1.5px solid var(--sh-line-strong)`},variants:[{id:`palico`,label:`艾露猫`,swatch:`#f6efe3`,defaultFx:`sparkles`,preview:{bg:`#f6efe3`,card:`#fffbf3`,accent:`#c96d3b`,style:`flat`}},{id:`bluecat`,label:`蓝色猫`,swatch:`#1b2232`,defaultFx:`sparkles`,preview:{bg:`#1b2232`,card:`#232c41`,accent:`#6db6ff`,style:`flat`}}],fxPresets:[{id:`sparkles`,label:`星光`},{id:`petals`,label:`樱瓣`},{id:`none`,label:`关闭`}],defaultFx:`sparkles`,preview:{bg:`#f6efe3`,card:`#fffbf3`,accent:`#c96d3b`,style:`flat`},capabilities:{shell:!0,reader:!0},shellCss:`themes/skins/cat/shell.css`,defaultOptions:{variant:`palico`,fx:`sparkles`},normalizeOptions(e){return{variant:e?.variant===`bluecat`?`bluecat`:`palico`,fx:e?.fx===`petals`||e?.fx===`none`?e.fx:`sparkles`}},controls:[],nativeThemeRev:`cat-2`,getLabel(e){return e?.variant===`bluecat`?`蓝色猫`:`艾露猫`},getPreview(e){return e?.variant===`bluecat`?{bg:`#1b2232`,card:`#232c41`,accent:`#6db6ff`,style:`flat`}:{bg:`#f6efe3`,card:`#fffbf3`,accent:`#c96d3b`,style:`flat`}},getBootBg(e){return e?.variant===`bluecat`?`#1b2232`:`#faf4ea`},resolveTokens(e){return e?.variant===`bluecat`?{tone:`dark`,vars:n9,nativeOverrides:r9}:{tone:`light`,vars:e9,nativeOverrides:t9}},buildNativeTheme(e){return i9(e?.variant===`bluecat`?`bluecat`:`palico`)}},o9={"--sh-bg-solid":`#f3f7fd`,"--sh-bg-rail":`#e7eef9`,"--sh-bg-side":`#edf3fc`,"--sh-bg-main":`#f6f9fe`,"--sh-bg-card":`#ffffff`,"--sh-bg-card-hover":`#eef5ff`,"--sh-bg-input":`#e9f0fb`,"--sh-fg":`#141c2e`,"--sh-fg2":`#3b4b6b`,"--sh-fg3":`#697a9c`,"--sh-line":`rgba(20, 28, 46, 0.18)`,"--sh-line-strong":`rgba(20, 28, 46, 0.34)`,"--sh-hover":`rgba(0, 136, 255, 0.1)`,"--sh-inset-hi":`rgba(255, 255, 255, 0.95)`,"--sh-accent":`#0088ff`,"--sh-accent-fg":`#006bd6`,"--sh-ring":`rgba(0, 136, 255, 0.28)`,"--sh-sel-bg":`rgba(0, 136, 255, 0.14)`,"--sh-sel-line":`#0088ff`,"--sh-sel-fg":`#141c2e`,"--sh-primary":`#0088ff`,"--sh-primary-fg":`#ffffff`,"--sh-primary-hover":`#0072db`,"--sh-danger":`#e62e6b`,"--sh-danger-bg":`rgba(230, 46, 107, 0.11)`,"--sh-danger-line":`rgba(230, 46, 107, 0.42)`,"--sh-warn":`#e58e00`,"--sh-shadow-xs":`2px 2px 0 rgba(20, 28, 46, 0.14)`,"--sh-shadow-sm":`3px 3px 0 rgba(20, 28, 46, 0.14)`,"--sh-shadow-md":`5px 5px 0 rgba(20, 28, 46, 0.18)`,"--sh-backdrop":`rgba(14, 20, 34, 0.36)`},s9={"--SmartThemeEmColor":`#0088ff`,"--SmartThemeUnderlineColor":`#ff3d7f`,"--SmartThemeQuoteColor":`#006bd6`,"--SmartThemeBorderColor":`rgba(20, 28, 46, 0.25)`,"--SmartThemeBlurTintColor":`#ffffff`,"--SmartThemeChatTintColor":`#f6f9fe`,"--SmartThemeUserMesBlurTintColor":`#edf3fc`,"--SmartThemeBotMesBlurTintColor":`#ffffff`,"--black30a":`rgba(20, 28, 46, 0.05)`,"--black50a":`rgba(20, 28, 46, 0.09)`,"--black70a":`rgba(20, 28, 46, 0.15)`,"--black90a":`rgba(20, 28, 46, 0.22)`,"--grey10":`#e8effa`,"--grey30":`#cfdaf0`,"--grey30a":`rgba(20, 28, 46, 0.1)`,"--grey50":`#7a8caf`,"--grey70":`#465778`,"--grey7070a":`rgba(20, 28, 46, 0.18)`,"--white20a":`rgba(20, 28, 46, 0.06)`,"--white30a":`rgba(20, 28, 46, 0.1)`,"--white50a":`rgba(20, 28, 46, 0.5)`},c9={"--sh-bg-solid":`#131420`,"--sh-bg-rail":`#0e0f18`,"--sh-bg-side":`#161827`,"--sh-bg-main":`#151725`,"--sh-bg-card":`#1e2034`,"--sh-bg-card-hover":`#262943`,"--sh-bg-input":`#10121e`,"--sh-fg":`#f4f6ff`,"--sh-fg2":`#b2b8d6`,"--sh-fg3":`#7c84ab`,"--sh-line":`rgba(255, 79, 154, 0.22)`,"--sh-line-strong":`rgba(56, 214, 255, 0.36)`,"--sh-hover":`rgba(255, 79, 154, 0.12)`,"--sh-inset-hi":`rgba(255, 255, 255, 0.08)`,"--sh-accent":`#ff4f9a`,"--sh-accent-fg":`#ff77b3`,"--sh-ring":`rgba(255, 79, 154, 0.34)`,"--sh-sel-bg":`rgba(255, 79, 154, 0.18)`,"--sh-sel-line":`#ff4f9a`,"--sh-sel-fg":`#ffffff`,"--sh-primary":`#ff4f9a`,"--sh-primary-fg":`#ffffff`,"--sh-primary-hover":`#ff68a8`,"--sh-danger":`#ff5b6e`,"--sh-danger-bg":`rgba(255, 91, 110, 0.16)`,"--sh-danger-line":`rgba(255, 91, 110, 0.42)`,"--sh-warn":`#ffd159`,"--sh-shadow-xs":`2px 2px 0 rgba(56, 214, 255, 0.22)`,"--sh-shadow-sm":`3px 3px 0 rgba(255, 79, 154, 0.28)`,"--sh-shadow-md":`5px 5px 0 rgba(255, 79, 154, 0.36)`,"--sh-backdrop":`rgba(6, 7, 14, 0.62)`},l9={"--SmartThemeEmColor":`#ff4f9a`,"--SmartThemeUnderlineColor":`#38d6ff`,"--SmartThemeQuoteColor":`#ff77b3`,"--SmartThemeBorderColor":`rgba(56, 214, 255, 0.28)`,"--SmartThemeBlurTintColor":`#1e2034`,"--SmartThemeChatTintColor":`#151725`,"--SmartThemeUserMesBlurTintColor":`#252742`,"--SmartThemeBotMesBlurTintColor":`#1b1d30`,"--black30a":`rgba(6, 7, 14, 0.26)`,"--black50a":`rgba(6, 7, 14, 0.42)`,"--black70a":`rgba(6, 7, 14, 0.58)`,"--black90a":`rgba(6, 7, 14, 0.76)`,"--grey10":`#252740`,"--grey30":`#35395a`,"--grey30a":`rgba(56, 214, 255, 0.16)`,"--grey50":`#6f77a0`,"--grey70":`#a8b0d4`,"--grey7070a":`rgba(56, 214, 255, 0.22)`,"--white20a":`rgba(244, 246, 255, 0.08)`,"--white30a":`rgba(244, 246, 255, 0.14)`,"--white50a":`rgba(244, 246, 255, 0.5)`};function u9(e){return E7(e===`neon`?{name:`BetterTavern - 霓虹漫`,commentTitle:`霓虹夜街分镜`,colorScheme:`dark`,rev:`anime-neon-1`,ril:{paper:`#151725`,paperSoft:`#1b1d30`,paperDeep:`#10121d`,ink:`#f4f6ff`,inkSoft:`#b2b8d6`,inkFaint:`rgba(56, 214, 255, 0.2)`,navy:`#ff4f9a`,navyFaint:`rgba(255, 79, 154, 0.12)`,apricot:`#38d6ff`,apricotFaint:`rgba(56, 214, 255, 0.12)`,rule:`rgba(56, 214, 255, 0.16)`,noteBg:`rgba(30, 32, 52, 0.95)`,noteShadow:`3px 3px 0 rgba(255, 79, 154, 0.24)`},rd:{surface:`rgba(22, 24, 39, 0.95)`,hover:`rgba(255, 79, 154, 0.14)`,fg:`#f4f6ff`,fgMuted:`#b2b8d6`,border:`rgba(56, 214, 255, 0.3)`,accent:`#ff77b3`,accentBg:`rgba(255, 79, 154, 0.2)`,accentBorder:`#ff4f9a`,shadow:`3px 3px 0 rgba(255, 79, 154, 0.28)`},scrollbarColor:`#6972a0`,chatBg:`rgba(21, 23, 37, 0.96)`,avatarShadow:`2px 2px 0 #ff4f9a`,mesBlockShadow:`0 1px 3px rgba(6, 7, 14, 0.24)`,dashFillHex:`#ff4f9a`,dashFillOpacity:`0.6`,blockquoteNestedBg:`rgba(56, 214, 255, 0.08)`,blockquoteNestedBorder:`#38d6ff`,linkUnderlineColor:`rgba(56, 214, 255, 0.5)`,codeBg:`rgba(244, 246, 255, 0.07)`,codeBorder:`rgba(56, 214, 255, 0.2)`,preBg:`rgba(14, 15, 24, 0.92)`,preBorder:`rgba(56, 214, 255, 0.24)`,hljs:{comment:`#7c84ab`,keyword:`#ff4f9a`,string:`#7df5b8`,number:`#ffd159`,title:`#38d6ff`,type:`#b894ff`,variable:`#f4f6ff`,deletion:`#ff5b6e`},thBg:`rgba(255, 79, 154, 0.16)`,selectionBg:`rgba(255, 79, 154, 0.34)`,reasoningHeaderBg:`rgba(56, 214, 255, 0.14)`,reasoningBodyBg:`rgba(56, 214, 255, 0.07)`,sendFormBg:`rgba(16, 18, 30, 0.97)`,sendFormShadow:`0 -2px 0 rgba(56, 214, 255, 0.24)`,textareaBg:`rgba(244, 246, 255, 0.06)`,textareaBorder:`rgba(56, 214, 255, 0.26)`,textareaPlaceholder:`rgba(178, 184, 214, 0.42)`,qrBtnBg:`rgba(30, 32, 52, 0.94)`,nativeColors:{mainText:`rgba(244, 246, 255, 1)`,italicsText:`rgba(255, 79, 154, 1)`,underlineText:`rgba(56, 214, 255, 1)`,quoteText:`rgba(255, 119, 179, 1)`,blurTint:`rgba(22, 24, 39, 0.96)`,chatTint:`rgba(21, 23, 37, 0.96)`,userMesBlurTint:`rgba(37, 39, 66, 0.94)`,botMesBlurTint:`rgba(27, 29, 48, 0.94)`,border:`rgba(56, 214, 255, 0.26)`}}:{name:`BetterTavern - 青空漫`,commentTitle:`青空少年漫分镜`,colorScheme:`light`,rev:`anime-cyan-1`,ril:{paper:`#f6f9fe`,paperSoft:`#edf3fc`,paperDeep:`#e2ecfa`,ink:`#141c2e`,inkSoft:`#3b4b6b`,inkFaint:`rgba(20, 28, 46, 0.18)`,navy:`#0088ff`,navyFaint:`rgba(0, 136, 255, 0.1)`,apricot:`#ff3d7f`,apricotFaint:`rgba(255, 61, 127, 0.1)`,rule:`rgba(20, 28, 46, 0.14)`,noteBg:`rgba(255, 255, 255, 0.96)`,noteShadow:`3px 3px 0 rgba(20, 28, 46, 0.12)`},rd:{surface:`rgba(237, 243, 252, 0.96)`,hover:`rgba(0, 136, 255, 0.12)`,fg:`#141c2e`,fgMuted:`#3b4b6b`,border:`rgba(20, 28, 46, 0.28)`,accent:`#006bd6`,accentBg:`rgba(0, 136, 255, 0.14)`,accentBorder:`#0088ff`,shadow:`3px 3px 0 rgba(20, 28, 46, 0.14)`},scrollbarColor:`#7a90b8`,chatBg:`rgba(246, 249, 254, 0.97)`,avatarShadow:`2px 2px 0 #141c2e`,mesBlockShadow:`0 1px 2px rgba(20, 28, 46, 0.08)`,dashFillHex:`#0088ff`,dashFillOpacity:`0.55`,blockquoteNestedBg:`rgba(0, 136, 255, 0.06)`,blockquoteNestedBorder:`#0088ff`,linkUnderlineColor:`rgba(0, 136, 255, 0.45)`,codeBg:`rgba(20, 28, 46, 0.06)`,codeBorder:`rgba(20, 28, 46, 0.18)`,preBg:`rgba(237, 243, 252, 0.9)`,preBorder:`rgba(20, 28, 46, 0.2)`,hljs:{comment:`#697a9c`,keyword:`#0088ff`,string:`#0e8f65`,number:`#ff3d7f`,title:`#005bb5`,type:`#6f42c1`,variable:`#141c2e`,deletion:`#e62e6b`},thBg:`rgba(0, 136, 255, 0.12)`,selectionBg:`rgba(0, 136, 255, 0.22)`,reasoningHeaderBg:`rgba(0, 136, 255, 0.11)`,reasoningBodyBg:`rgba(0, 136, 255, 0.05)`,sendFormBg:`rgba(237, 243, 252, 0.98)`,sendFormShadow:`0 -2px 0 rgba(20, 28, 46, 0.14)`,textareaBg:`#ffffff`,textareaBorder:`rgba(20, 28, 46, 0.24)`,textareaPlaceholder:`rgba(59, 75, 107, 0.45)`,qrBtnBg:`#ffffff`,nativeColors:{mainText:`rgba(20, 28, 46, 1)`,italicsText:`rgba(0, 136, 255, 1)`,underlineText:`rgba(255, 61, 127, 1)`,quoteText:`rgba(0, 107, 214, 1)`,blurTint:`rgba(237, 243, 252, 0.96)`,chatTint:`rgba(246, 249, 254, 0.97)`,userMesBlurTint:`rgba(237, 243, 252, 0.95)`,botMesBlurTint:`rgba(255, 255, 255, 0.95)`,border:`rgba(20, 28, 46, 0.22)`}})}var d9={id:`anime`,label:`动漫 Pop`,locked:!0,lockedReason:`该主题尚未完成，敬请期待`,inTopbarCycle:!1,icon:`fa-solid fa-bolt`,category:`pop`,surfaceStyle:`comic`,iconSet:`pop`,description:`明快漫画分镜风格，提供青空与霓虹双配色，支持同步聊天页`,optionsTitle:`动漫 Pop 定制`,shelfLayout:{aspectRatio:`5 / 7`,radiusCard:`9px`,cardBorder:`2px solid var(--sh-line-strong)`,cardShadow:`3px 3px 0 var(--sh-line)`},variants:[{id:`cyan`,label:`青空漫`,swatch:`#f3f7fd`,defaultFx:`sparkles`,preview:{bg:`#f3f7fd`,card:`#ffffff`,accent:`#0088ff`,style:`flat`}},{id:`neon`,label:`霓虹漫`,swatch:`#151725`,defaultFx:`sparkles`,preview:{bg:`#151725`,card:`#1e2034`,accent:`#ff4f9a`,style:`flat`}}],fxPresets:[{id:`sparkles`,label:`星闪`},{id:`snow`,label:`流光`},{id:`none`,label:`关闭`}],defaultFx:`sparkles`,preview:{bg:`#f3f7fd`,card:`#ffffff`,accent:`#0088ff`,style:`flat`},capabilities:{shell:!0,reader:!0},shellCss:`themes/skins/anime/shell.css`,defaultOptions:{variant:`cyan`,fx:`sparkles`},normalizeOptions(e){return{variant:e?.variant===`neon`?`neon`:`cyan`,fx:e?.fx===`snow`||e?.fx===`none`?e.fx:`sparkles`}},controls:[],nativeThemeRev:`anime-1`,getLabel(e){return e?.variant===`neon`?`霓虹漫`:`青空漫`},getPreview(e){return e?.variant===`neon`?{bg:`#151725`,card:`#1e2034`,accent:`#ff4f9a`,style:`flat`}:{bg:`#f3f7fd`,card:`#ffffff`,accent:`#0088ff`,style:`flat`}},getBootBg(e){return e?.variant===`neon`?`#151725`:`#f6f9fe`},resolveTokens(e){return e?.variant===`neon`?{tone:`dark`,vars:c9,nativeOverrides:l9}:{tone:`light`,vars:o9,nativeOverrides:s9}},buildNativeTheme(e){return u9(e?.variant===`neon`?`neon`:`cyan`)}},f9=new Map,p9=new Set;function m9(e){if(!Array.isArray(e))return[];let t=[],n=new Set;for(let r of e){if(!r||typeof r!=`object`)continue;let e=String(r.id??``).trim();e&&/^[a-z0-9_-]+$/i.test(e)&&!n.has(e)&&(n.add(e),t.push({...r,id:e,label:String(r.label??e).trim()||e}))}return t}function h9(e){if(!Array.isArray(e))return[];let t=[],n=new Set;for(let r of e){if(typeof r==`string`){let e=r.trim();if(!e||n.has(e))continue;n.add(e),t.push({id:e,label:e});continue}if(!r||typeof r!=`object`)continue;let e=String(r.id??``).trim();e&&/^[a-z0-9_-]+$/i.test(e)&&!n.has(e)&&(n.add(e),t.push({id:e,label:String(r.label??e).trim()||e,hint:r.hint?String(r.hint):``}))}return t}function g9(e){if(!e||typeof e!=`object`)return null;let t=String(e.id??``).trim();if(!t||!/^[a-z0-9_-]+$/i.test(t))return null;let n=String(e.label??t).trim()||t,r={shell:!!e.capabilities?.shell,reader:!!e.capabilities?.reader,nativeSync:!!(e.capabilities?.nativeSync??e.capabilities?.reader)},i=m9(e.variants),a=h9(e.fxPresets),o=e.defaultOptions&&typeof e.defaultOptions==`object`?{...e.defaultOptions}:{};i.length>0&&!o.variant&&(o.variant=i[0].id);let s=typeof e.defaultFx==`string`&&e.defaultFx.trim()?e.defaultFx.trim():`none`;return a.length>0&&o.fx===void 0&&(o.fx=s),{...e,id:t,label:n,badge:String(e.badge??``).trim(),locked:!!e.locked,lockedReason:String(e.lockedReason??`该主题尚未完成，敬请期待`).trim()||`该主题尚未完成，敬请期待`,icon:String(e.icon??`fa-solid fa-palette`),description:String(e.description??``),category:String(e.category??`custom`),inTopbarCycle:!e.locked&&e.inTopbarCycle!==!1,surfaceStyle:String(e.surfaceStyle??`default`),iconSet:String(e.iconSet??`default`),variants:i,fxPresets:a,defaultFx:s,shelfLayout:e.shelfLayout&&typeof e.shelfLayout==`object`?{...e.shelfLayout}:null,preview:e.preview&&typeof e.preview==`object`?{...e.preview}:null,capabilities:r,defaultOptions:o,controls:Array.isArray(e.controls)?e.controls:[]}}function _9(){for(let e of[...p9])try{e()}catch{}}function v9(e,{replace:t=!0}={}){let n=g9(e);return n?!t&&f9.has(n.id)?!1:(f9.set(n.id,n),_9(),!0):(console.warn(`[BetterTavern UI] 无效的皮肤描述符，已忽略:`,e),!1)}function y9(e){return!e||e===`theme`||!f9.has(e)?!1:(f9.delete(e),_9(),!0)}function b9(){return[...f9.values()]}function x9(e,{includeLocked:t=!1}={}){let n=String(e??``),r=f9.get(n);return r&&(t||!r.locked)?r:f9.get(`theme`)??[...f9.values()].find(e=>!e.locked)??[...f9.values()][0]??null}function S9(){let e=new Set([`BetterTavern UI`]);for(let t of f9.values())if(t.capabilities?.reader&&(t.nativeThemeName&&e.add(t.nativeThemeName),Array.isArray(t.nativeThemeNames)))for(let n of t.nativeThemeNames)n&&e.add(String(n));return e}function C9(e){let t=String(e??``).trim();if(!t)return null;for(let e of f9.values())if(e.capabilities?.reader){if(typeof e.matchNativeThemeOptions==`function`){let n=e.matchNativeThemeOptions(t);if(n)return{skin:e,optionsPatch:n}}if(e.nativeThemeName===t||Array.isArray(e.nativeThemeNames)&&e.nativeThemeNames.includes(t))return{skin:e,optionsPatch:null}}return null}function w9(e,t=null){let n=e?.defaultOptions??{},r={...n};if(t&&typeof t==`object`&&!Array.isArray(t)){for(let[e,i]of Object.entries(t))if(Object.hasOwn(n,e)){let t=n[e];if(typeof t==`boolean`)r[e]=!!i;else if(typeof t==`number`){let t=Number(i);Number.isFinite(t)&&(r[e]=t)}else typeof t==`string`&&typeof i==`string`&&i.length>0&&(r[e]=i)}}return typeof e?.normalizeOptions==`function`?e.normalizeOptions(r,t):r}function T9(e,t={}){let n=Array.isArray(e?.variants)?e.variants:[];if(!n.length)return null;let r=String(t?.variant??e?.defaultOptions?.variant??n[0]?.id??``).trim();return n.find(e=>e.id===r)||n[0]||null}function E9(e,t={},n=null){let r=Array.isArray(e?.fxPresets)?e.fxPresets:[];if(!r.length)return`none`;let i=new Set(r.map(e=>e.id)),a=String(t?.fx??``).trim();if(a&&i.has(a))return a;let o=String(n?.defaultFx??``).trim();if(o&&i.has(o))return o;let s=String(e?.defaultFx??``).trim();return s&&i.has(s)?s:`none`}function eS(e,t={}){if(!e)return{options:{},variant:null,fxPreset:`none`,label:`跟随主题`,icon:`fa-solid fa-palette`,surfaceStyle:`default`,iconSet:`default`,shelfLayout:{},preview:{}};let n=w9(e,t),r=T9(e,n);return{options:n,variant:r,fxPreset:E9(e,n,r),label:typeof e.getLabel==`function`?e.getLabel(n,r):r?.label?`${e.label} · ${r.label}`:e.label,icon:typeof e.getIcon==`function`?e.getIcon(n,r):r?.icon||e.icon||`fa-solid fa-palette`,surfaceStyle:String(n.surfaceStyle||r?.surfaceStyle||e.surfaceStyle||`default`),iconSet:String(n.iconSet||r?.iconSet||e.iconSet||`default`),shelfLayout:{...e.shelfLayout||{},...r?.shelfLayout||{}},preview:{...e.preview||{},...r?.preview||{}}}}v9(Ex),v9(_5),v9(T7),v9(u7),v9(a9),v9(d9);var tS=`input, textarea, select, [contenteditable="true"], .neo-range-slider, .st-col-resizer, .st-pc-frame, .st-phone-frame, .st-mob-chips, .st-ws-mob-tabs, .st-ws-mrail, .st-wi-mob-chips, .st-wi-hub-tools, .st-cbar-left, .st-d-tabs, .st-wi-ed-banner`,nS=`input, textarea, select, [contenteditable="true"], .neo-range-slider`;function rS(e,t){let n=u(e)?e:null;for(;n&&n!==t&&n!==document.body;){if(n.scrollWidth>n.clientWidth+2){let e=getComputedStyle(n).overflowX;if(e===`auto`||e===`scroll`)return!0}n=n.parentElement}return!1}function iS(e,{maxWidth:t=768,isOpen:n,canOpen:r=()=>!0,canClose:i=()=>!0,onOpen:a,onClose:o,extraExcludeSelector:s=``}={}){if(!e||typeof n!=`function`)return()=>{};let c=!1,l=``,d=!1,f=!1,p=0,m=0,h=0,g=0,_=0,v=0,y=s?`${tS}, ${s}`:tS,b=()=>{c=!1,l=``,f=!1},x=(a,o,s,f)=>{if(b(),window.innerWidth>t)return!1;let v=!!n();if(v?!i():!r())return!1;let x=u(o)?o:null;if(x){if(v){if(x.closest(nS))return!1}else if(x.closest(y)||rS(x,e))return!1}return c=!0,l=a,d=v,p=s,m=f,h=s,g=f,_=performance.now(),!0},S=(e,t)=>{h=e,g=t;let n=h-p,r=g-m;if(!f){let e=Math.abs(n),t=Math.abs(r);if(e<14&&t<14)return;if(t*1.35>=e||!d&&n<0||d&&n>0){b();return}f=!0}},C=()=>{if(!c||!f){b();return}let e=h-p,s=g-m,l=Math.max(1,performance.now()-_),u=Math.abs(e),v=Math.abs(s),y=u/l,x=d;b(),window.innerWidth>t||l>700||(x?e<0&&(u>=48||u>=32&&y>=.32)&&u>=v*1.35&&v<=72&&n()&&i()&&o?.():e>0&&(u>=56||u>=36&&y>=.36)&&u>=v*1.5&&v<=64&&!n()&&r()&&a?.())},w=e=>{if(v=performance.now(),!e.touches||e.touches.length!==1){b();return}let t=e.touches[0];x(`touch`,e.target,t.clientX,t.clientY)},T=e=>{if(!c||l!==`touch`)return;if(!e.touches||e.touches.length!==1){b();return}let t=e.touches[0];S(t.clientX,t.clientY)},E=()=>{l===`touch`&&C()},D=e=>{e.button===0&&(performance.now()-v<700||(document.documentElement?.classList.contains(`__tt-touch-active`)||(navigator.maxTouchPoints||0)>1||window.matchMedia?.(`(pointer: coarse)`)?.matches)&&x(`mouse`,e.target,e.clientX,e.clientY))},ee=e=>{c&&l===`mouse`&&(e.buttons&1?S(e.clientX,e.clientY):C())},O=()=>{l===`mouse`&&C()};return e.addEventListener(`touchstart`,w,{passive:!0}),e.addEventListener(`touchmove`,T,{passive:!0}),e.addEventListener(`touchend`,E,{passive:!0}),e.addEventListener(`touchcancel`,b,{passive:!0}),e.addEventListener(`mousedown`,D,{passive:!0}),window.addEventListener(`mousemove`,ee,{passive:!0}),window.addEventListener(`mouseup`,O,{passive:!0}),window.addEventListener(`blur`,b),()=>{b(),e.removeEventListener(`touchstart`,w),e.removeEventListener(`touchmove`,T),e.removeEventListener(`touchend`,E),e.removeEventListener(`touchcancel`,b),e.removeEventListener(`mousedown`,D),window.removeEventListener(`mousemove`,ee),window.removeEventListener(`mouseup`,O),window.removeEventListener(`blur`,b)}}var aS=`st-shelf`,oS=`st-tag-manager`,sS=`st-batch-tag-modal`,cS=`st-batch-del-modal`,lS=`st-batch-lore-modal`,uS=150,dS=48,fS=5,pS=8,mS=6500,hS=32,gS=36,_S=12,vS=4,yS=600,bS=420,xS=8,SS=768,CS=`better-tavern-ui:mob-shelf-folded:v1`,wS=`better-tavern-ui:mob-chips-collapsed:v1`,TS=20,ES=24,eC=220,tC=[`#4f8cff`,`#34c38f`,`#f5a623`,`#ef6461`,`#a855f7`,`#ec4899`,`#06b6d4`,`#84cc16`,`#f97316`,`#64748b`],nC=[{id:`recent`,label:`最近聊天`},{id:`name_asc`,label:`A - Z`},{id:`name_desc`,label:`Z - A`},{id:`newest`,label:`最新创建`},{id:`oldest`,label:`最旧创建`},{id:`fav`,label:`收藏夹优先`},{id:`most_chats`,label:`最多聊天`},{id:`least_chats`,label:`最少聊天`},{id:`most_tokens`,label:`最多词符`},{id:`least_tokens`,label:`最少词符`},{id:`random`,label:`随机排序`},{id:`play`,label:`游玩时长`},{id:`words`,label:`聊天字数`}],q={mounted:!1,els:null,tagMgrEl:null,batchTagEl:null,batchDelEl:null,batchLoreEl:null,filter:`all`,onlyFav:!1,selectedFilterTags:new Set,tagFilterMode:`and`,query:``,sort:j().shelfSort||`recent`,randomRanks:new Map,openMenu:null,enteringRead:!1,cachedSnap:null,lastVisibleRows:[],lastVisibleAvatars:[],hasVisibleWorldSlot:!1,hiddenSummary:{count:0,tags:[],hasQuery:!1},hiddenJumpTimer:0,searchFilterTimer:0,resizeRafId:0,unsubUpdater:null,onWindowResizeHandler:null,onCacheClearedHandler:null,unbindSwipe:null,draggingCharAvatars:[],draggingTagIds:[],charSelectMode:!1,selectedCharAvatars:new Set,lastSelectedCharAvatar:null,suppressCardClickUntil:0,tagSelectMode:!1,selectedTagIds:new Set,lastSelectedTagId:null,tagBatchColorOpen:!1,suppressTagClickUntil:0,tagMgrOpen:!1,tagMgrQuery:``,tagMgrSelected:new Set,tagMgrColorId:null,batchTagOpen:!1,batchTagQuery:``,batchTagChanges:new Map,batchDelOpen:!1,batchDelBusy:!1,batchDelAvatars:[],batchDelWorlds:[],batchLoreOpen:!1,batchLoreBusy:!1,batchLoreScanning:!1,batchLoreScanSeq:0,batchLoreCancel:!1,batchLoreScope:`all`,batchLoreQuery:``,batchLoreRenderLimit:120,batchLoreIncludeDangling:!0,batchLoreItems:[],batchLoreBookCache:new Map,batchLoreSelected:new Set,batchLoreSkippedBound:0,batchLoreDanglingCount:0,batchLoreTotalScanned:0,batchLoreSourceAvatars:null,onSkinCycle:null,onOpenWorldInfo:null,onOpenBatchImport:null,onOpenNativeChars:null};function J(e,t){try{globalThis.toastr?.[e]?.(t)}catch{}}function rC(...e){console.log(`%c[BetterTavern UI / 书架]`,`color:#4f8cff`,...e)}function iC(){let e=m()?.characters;return Array.isArray(e)?e:[]}function aC(){let e=m()?.characterId;if(e==null||e===``)return-1;let t=Number(e);return Number.isFinite(t)?t:-1}function oC(){let e=m();if(!e)return;let t=aC(),n=t>=0?e.characters?.[t]:null;n?.avatar&&(xa(),ua(),wi({avatar:n.avatar,name:n.name,chat:String(e.chatId??n.chat??``).replace(/\.jsonl$/i,``)}))}var sC=null;function cC(e=m()){return e?aC()>=0||e.groupId||document.getElementById(`chat`)?.getAttribute(`data-tt-chat-surface`)===`bounded`?!0:!document.querySelector(`#chat > .welcomePanel`)&&Array.isArray(e.chat)&&e.chat.length>0:!1}async function lC({alreadyCaptured:e=!1}={}){if(sC)return sC;let t=m();if(!t||(e||oC(),!cC(t)))return!0;let n=(async()=>{document.body.classList.add(`st-shelf-exiting`);try{try{let e=await a(()=>import(`/script.js`),[],import.meta.url);if(typeof e.closeCurrentChat==`function`)return await e.closeCurrentChat()!==!1}catch(e){rC(`调用 closeCurrentChat 失败，尝试兜底按钮:`,e)}let e=document.getElementById(`option_close_chat`);return e instanceof HTMLElement&&e.click(),!0}finally{document.body.classList.remove(`st-shelf-exiting`)}})();sC=n;try{return await n}finally{sC===n&&(sC=null)}}function uC(e){return window.innerWidth<=768?e.cardWidthMobile:e.cardWidthDesktop}function dC(e){let t=!!e;q.els?.shelf?.classList.toggle(`is-side-open`,t),t&&h3(!1)}var fC=new WeakMap;function pC(e){let t=Number(e?.date_added);if(Number.isFinite(t)&&t>0)return t;let n=e?.create_date;if(typeof n==`number`&&Number.isFinite(n))return n;if(typeof n==`string`&&n.trim()){let e=n.match(/(\d{4})-(\d{1,2})-(\d{1,2})\s*@(\d{1,2})h\s*(\d{1,2})m\s*(\d{1,2})s/);if(e)return new Date(Number(e[1]),Number(e[2])-1,Number(e[3]),Number(e[4]),Number(e[5]),Number(e[6])).getTime();let t=Date.parse(n);if(Number.isFinite(t))return t}return 0}function mC(e){let t=String(e.name??``),n=String(e?.data?.creator??e?.creator??``),r=String(e?.data?.extensions?.world??``),i=e?.date_added,a=e?.create_date,o=fC.get(e);if(o&&o.nameStr===t&&o.creator===n&&o.world===r&&o.dateAdded===i&&o.createDate===a)return o;let s={nameStr:t,creator:n,world:r,dateAdded:i,createDate:a,createTs:pC(e),baseHay:[t,n,r].filter(Boolean).join(`
`).toLowerCase()};return fC.set(e,s),s}function hC(){q.cachedSnap=null}function gC(e=m()){let t=Array.isArray(e?.characters)?e.characters:[],n=Array.isArray(e?.tags)?e.tags:[],r=e?.tagMap&&typeof e.tagMap==`object`?e.tagMap:null,i=w(e),a=new Map;for(let e=0;e<n.length;e++){let t=n[e];if(!t?.name||a.has(t.name))continue;let r=t.sort_order,i=r==null||r===``?999999:Number.isFinite(Number(r))?Number(r):999999;a.set(t.name,{id:t.id,name:t.name,color:t.color||``,count:0,sortOrder:i})}let o=[],s=new Map,c=0,l=0;for(let e=0;e<t.length;e++){let n=t[e];if(!n)continue;let u=String(n.avatar??``),d=C(n),f=Number(n.date_last_chat)||0;d&&(c+=1),f>0&&(l+=1);let p=mC(n),m=[],h=u&&r?r[u]:null,g=``;if(Array.isArray(h)&&h.length>0){let e=h.length>1?new Set:null;for(let t=0;t<h.length;t++){let n=h[t];if(e){if(e.has(n))continue;e.add(n)}let r=i.get(n);if(!r?.name)continue;let o={id:r.id,name:r.name,color:r.color||``};m.push(o),g+=g?`
${r.name}`:r.name;let s=a.get(r.name);s?(s.count+=1,!s.color&&r.color&&(s.color=r.color)):a.set(r.name,{id:r.id,name:r.name,color:r.color||``,count:1,sortOrder:999999})}}let _=g?p.baseHay?`${p.baseHay}
${g.toLowerCase()}`:g.toLowerCase():p.baseHay,v={ch:n,idx:e,avatar:u,nameStr:p.nameStr,creator:p.creator,world:p.world,hasWorld:!!p.world,fav:d,lastChatTs:f,createTs:p.createTs,chatSize:Number(n.chat_size)||0,dataSize:Number(n.data_size)||0,tags:m,stats:ha(u),searchHaystack:_};o.push(v),u&&s.set(u,v)}let u=[...a.values()].sort((e,t)=>e.sortOrder-t.sortOrder||t.count-e.count||S.compare(e.name,t.name)),d={charsRef:t,charsLen:t.length,tagsRef:n,tagsLen:n.length,totalCount:t.length,favCount:c,recentCount:l,items:o,byAvatar:s,tagById:i,tagList:u};return q.cachedSnap=d,d}function _C(){let e=m(),t=e?.characters,n=e?.tags;return q.cachedSnap&&q.cachedSnap.charsRef===t&&q.cachedSnap.charsLen===(Array.isArray(t)?t.length:0)&&q.cachedSnap.tagsRef===n&&q.cachedSnap.tagsLen===(Array.isArray(n)?n.length:0)?q.cachedSnap:gC(e)}function vC(e){let t=String(e??``);return q.randomRanks.has(t)||q.randomRanks.set(t,Math.random()),q.randomRanks.get(t)}function yC(e,t){if(e.length<t.length)return!1;for(let n=0;n<t.length;n++){let r=t[n],i=!1;for(let t=0;t<e.length;t++)if(e[t].name===r){i=!0;break}if(!i)return!1}return!0}function bC(e,t){for(let n=0;n<t.length;n++){let r=t[n];for(let t=0;t<e.length;t++)if(e[t].name===r)return!0}return!1}function xC(e=j()){return new Set(Array.isArray(e?.hiddenTags)?e.hiddenTags:[])}function SC(e,t,n=q.selectedFilterTags){if(!t||t.size===0||!e?.tags?.length)return!1;let r=!1;for(let i=0;i<e.tags.length;i++){let a=e.tags[i].name;if(t.has(a)){if(n&&n.has(a))return!1;r=!0}}return r}function CC(e,t=null){if(!e)return;let n=nr(`hiddenTags`),r=n.includes(e),i=t===null?!r:!!t;if(i===r)return;ir(`hiddenTags`,i?[...n,e]:n.filter(t=>t!==e));let a=e.replace(/\u200B/g,``);J(`info`,i?`已在首页隐藏标签「${a}」`:`已取消隐藏标签「${a}」`),q.tagMgrOpen&&xD()}function wC(e){if(!Array.isArray(e)||e.length===0)return``;let t=e.map(e=>e.name.replace(/\u200B/g,``));return t.length===1?`「${t[0]}」`:t.length===2?`「${t[0]}」「${t[1]}」`:`「${t[0]}」「${t[1]}」等 ${t.length} 个标签`}function TC(){let e=q.els;if(!e)return;let t=window.innerWidth<=SS;t&&dC(!0);let n=()=>{let t=e.sideScroll?.querySelector(`.st-col-hidden-tags`)||e.sideScroll?.querySelector(`.st-col-tags-zone`);t&&(t.scrollIntoView?.({behavior:`smooth`,block:`nearest`}),t.classList.remove(`is-jump-highlight`),t.offsetWidth,t.classList.add(`is-jump-highlight`),window.clearTimeout(q.hiddenJumpTimer),q.hiddenJumpTimer=window.setTimeout(()=>{t.classList.remove(`is-jump-highlight`)},1600))};t?window.setTimeout(n,120):requestAnimationFrame(n)}function EC(e=_C()){let t=q.query.trim().toLowerCase(),n=q.selectedFilterTags.size>0?[...q.selectedFilterTags]:null,r=q.tagFilterMode===`or`,i=q.onlyFav,a=q.filter===`recent`,o=xC(),s=e.items,c=[],l=0,u=new Map;for(let e=0;e<s.length;e++){let d=s[e];if((!i||d.fav)&&(!a||d.lastChatTs>0)&&(!n||d.tags.length!==0&&(r?bC(d.tags,n):yC(d.tags,n)))&&(!t||d.searchHaystack.includes(t))){if(o.size>0&&SC(d,o,q.selectedFilterTags)){l+=1;for(let e=0;e<d.tags.length;e++){let t=d.tags[e];if(!o.has(t.name))continue;let n=u.get(t.name);n?n.count+=1:u.set(t.name,{count:1,color:t.color||``})}}else c.push(d)}}let d=[...u.entries()].map(([e,t])=>({name:e,count:t.count,color:t.color})).sort((e,t)=>t.count-e.count||S.compare(e.name,t.name));q.hiddenSummary={count:l,tags:d,hasQuery:!!t};let f=(e,t)=>S.compare(e.nameStr,t.nameStr),p=(e,t)=>S.compare(t.nameStr,e.nameStr),m=(e,t)=>t.lastChatTs-e.lastChatTs,h=(e,t)=>t.createTs-e.createTs,g=(e,t)=>e.createTs-t.createTs,_=(e,t)=>t.chatSize-e.chatSize,v=(e,t)=>e.chatSize-t.chatSize,y=(e,t)=>t.dataSize-e.dataSize,b=(e,t)=>e.dataSize-t.dataSize,x=(e,t)=>(t.stats?.playSeconds||0)-(e.stats?.playSeconds||0),C=(e,t)=>(t.stats?.totalChars||0)-(e.stats?.totalChars||0);switch(q.sort){case`name_asc`:case`name`:c.sort(f);break;case`name_desc`:c.sort(p);break;case`newest`:case`added`:c.sort((e,t)=>h(e,t)||f(e,t));break;case`oldest`:c.sort((e,t)=>g(e,t)||f(e,t));break;case`fav`:c.sort((e,t)=>Number(t.fav)-Number(e.fav)||m(e,t)||f(e,t));break;case`most_chats`:c.sort((e,t)=>_(e,t)||f(e,t));break;case`least_chats`:c.sort((e,t)=>v(e,t)||f(e,t));break;case`most_tokens`:c.sort((e,t)=>y(e,t)||f(e,t));break;case`least_tokens`:c.sort((e,t)=>b(e,t)||f(e,t));break;case`random`:c.sort((e,t)=>vC(e.avatar)-vC(t.avatar));break;case`play`:c.sort((e,t)=>x(e,t)||m(e,t)||f(e,t));break;case`words`:c.sort((e,t)=>C(e,t)||m(e,t)||f(e,t));break;default:c.sort((e,t)=>m(e,t)||f(e,t))}return c}function ew(){let e=iC(),t=aC();if(t>=0&&e[t])return{idx:t,ch:e[t],chat:null};let n=Ti();if(!n?.avatar)return null;let r=e.findIndex(e=>e?.avatar===n.avatar);return r<0?null:{idx:r,ch:e[r],chat:n.chat||null}}function tw(){let e=q.els;if(!e)return;let t=ew();t?(e.resumeBtn.hidden=!1,e.resumeBtn.dataset.resumeIdx=String(t.idx),e.resumeBtn.dataset.resumeChat=t.chat??``,e.resumeImg.src=b(t.ch),e.resumeName.textContent=t.ch.name??`上次阅读`):e.resumeBtn.hidden=!0;let{skin:n,skinScope:r,skinOptions:i}=j(),a=x9(n),o=w9(a,i?.[a?.id]),s=typeof a?.getLabel==`function`?a.getLabel(o):a?.label||`跟随主题`,c=typeof a?.getIcon==`function`?a.getIcon(o):a?.icon||`fa-solid fa-palette`,l=a?.capabilities?.reader?r===`shell`?` · 仅书架`:` · 全部界面`:``;e.skinBtn.title=`当前外观：${s}${l}（点击切换）`,e.skinBtn.innerHTML=`<i class="${c}"></i>`,e.searchClear.hidden=!q.query}function nw(e=_C()){let t=[];for(let n of[...q.selectedCharAvatars]){let r=e.byAvatar.get(n);r?.ch?t.push(r.ch):q.selectedCharAvatars.delete(n)}return t}function rw(){let e=Array.isArray(m()?.tags)?m().tags:[],t=new Set,n=[];for(let r of e)r?.id&&(t.add(r.id),q.selectedTagIds.has(r.id)&&n.push(r));for(let e of[...q.selectedTagIds])t.has(e)||q.selectedTagIds.delete(e);return n}function iw(e=_C()){let t=q.els;if(!t)return;let n=xC(),r=e.totalCount,i=e.favCount,a=e.recentCount;if(n.size>0){a=i=r=0;for(let t=0;t<e.items.length;t++){let o=e.items[t];SC(o,n,null)||(r+=1,o.fav&&(i+=1),o.lastChatTs>0&&(a+=1))}}let o=e.tagList,s=[],l=[];for(let e of o)n.has(e.name)?l.push(e):s.push(e);rw(),t.shelf.classList.toggle(`is-tag-selecting`,q.tagSelectMode);let u=q.draggingCharAvatars.length,d=u>1?`+ 收藏 ${u} 张`:`+ 收藏`,f=u>1?`+ 添加 ${u} 张`:`+ 添加`,p=q.filter===`all`&&!q.onlyFav&&q.selectedFilterTags.size===0,m=`
        <div class="st-col-group">
            <button type="button" class="st-shelf-item${p?` is-active`:``}" data-filter="all">
                <span class="st-shelf-item-name">角色卡</span>
                <span class="st-shelf-item-count">${r}</span>
            </button>
            <button type="button" class="st-shelf-item${q.onlyFav?` is-active`:``}" data-filter="fav" data-drop-fav="1" title="仅看收藏">
                <i class="fa-solid fa-star st-shelf-item-ico is-star"></i>
                <span class="st-shelf-item-name">我的收藏</span>
                <span class="st-shelf-drop-badge">${d}</span>
                <span class="st-shelf-item-count">${i}</span>
            </button>
            <button type="button" class="st-shelf-item${q.filter===`recent`?` is-active`:``}" data-filter="recent">
                <i class="fa-regular fa-clock st-shelf-item-ico"></i>
                <span class="st-shelf-item-name">最近阅读</span>
                <span class="st-shelf-item-count">${a}</span>
            </button>
        </div>`;m+=`
        <div class="st-col-tags-zone">
            <div class="st-col-label-row">
                <span class="st-col-label">${q.tagSelectMode?`已选 ${q.selectedTagIds.size}`:`标签`}</span>
                <div class="st-col-tag-ops">
                    <button type="button" class="st-col-add st-col-select-btn${q.tagSelectMode?` is-active`:``}" data-act="toggle-tag-select" title="${q.tagSelectMode?`退出标签多选`:`多选标签`}">
                        <i class="fa-regular fa-square-check"></i><span>${q.tagSelectMode?`退出`:`多选`}</span>
                    </button>
                    <button type="button" class="st-col-add" data-act="create-tag" data-drop-create-tag="1" title="新建标签">
                        <i class="fa-solid fa-plus"></i><span>新建</span>
                    </button>
                    <button type="button" class="st-col-add st-col-manage" data-act="manage-tags" title="管理标签">
                        <i class="fa-solid fa-sliders"></i><span>管理</span>
                    </button>
                </div>
            </div>
            <div class="st-drag-tag-tip"><i class="fa-solid fa-tags"></i> ${u>1?`拖到下方标签，为 ${u} 张角色卡添加标签`:`拖到下方标签或「新建」添加标签`}</div>`;let h=(e,t)=>{let n=q.selectedFilterTags.has(e.name),r=oe(e.name),i=q.tagSelectMode&&q.selectedTagIds.has(e.id),a=e.name.replace(/\u200B/g,``),o=t?`点击单独显示「${a}」（已在首页隐藏）`:r?`自动备份标签（不可删除）`:a;return`
            <div class="st-shelf-item st-shelf-tag-item${n?` is-active`:``}${i?` is-tag-selected`:``}${r?` is-protected`:``}${t?` is-hidden-tag`:``}" role="button" tabindex="0" draggable="true" data-tag="${c(e.name)}" data-tag-id="${c(e.id)}" data-drop-tag="${c(e.name)}" data-drop-tag-order="${c(e.id)}" title="${c(o)}">
                <span class="st-sel-chk st-tag-sel-chk${i?` is-checked`:``}" aria-hidden="true">${i?`<i class="fa-solid fa-check"></i>`:``}</span>
                <span class="st-tag-dot"${e.color?` style="background:${c(e.color)}"`:``}></span>
                <span class="st-shelf-item-name">${c(e.name)}</span>
                <span class="st-shelf-drop-badge">${f}</span>
                <span class="st-shelf-item-count">${e.count}</span>
            </div>`};if(s.length>0?m+=`<div class="st-col-group">${s.map(e=>h(e,!1)).join(``)}</div>`:l.length===0&&(m+=`
            <button type="button" class="st-col-drop-empty" data-act="create-tag" data-drop-create-tag="1">
                <i class="fa-solid fa-plus"></i>
                <span>还没有标签，点击新建或拖入角色卡创建</span>
            </button>`),l.length>0&&(m+=`
            <div class="st-col-hidden-tags">
                <div class="st-col-hidden-head">
                    <span class="st-col-hidden-lab">
                        <i class="fa-regular fa-eye-slash" aria-hidden="true"></i>
                        <span>已隐藏（${l.length}）</span>
                    </span>
                    <button type="button" class="st-col-hidden-all" data-act="manage-tags" title="在标签管理中取消隐藏">取消隐藏</button>
                </div>
                <div class="st-col-group">${l.map(e=>h(e,!0)).join(``)}</div>
            </div>`),m+=`</div>`,t.sideScroll.innerHTML=m,t.mobChips){let e=o.filter(e=>!n.has(e.name)||q.selectedFilterTags.has(e.name)),s=[`<button type="button" class="st-mchip${p?` is-active`:``}" data-filter="all">全部 (${r})</button>`,`<button type="button" class="st-mchip${q.onlyFav?` is-active`:``}" data-filter="fav"><i class="fa-solid fa-star"></i> 收藏 (${i})</button>`,`<button type="button" class="st-mchip${q.filter===`recent`?` is-active`:``}" data-filter="recent">最近 (${a})</button>`,...e.slice(0,12).map(e=>`<button type="button" class="st-mchip${q.selectedFilterTags.has(e.name)?` is-active`:``}" data-tag="${c(e.name)}">${e.color?`<span class="st-tag-dot" style="background:${c(e.color)}"></span>`:``}${c(e.name)}</button>`)];t.mobChips.innerHTML=s.join(``)}aw(o),pw({relayoutVirtual:!0})}function aw(e=_C().tagList){let t=q.els?.tagBatchBar;if(!t)return;let n=q.tagSelectMode||q.draggingTagIds.length>0;if(t.hidden=!n,!n)return;let r=q.selectedTagIds.size,i=e.length>0&&e.every(e=>q.selectedTagIds.has(e.id)),a=q.charSelectMode?q.selectedCharAvatars.size:0,o=xC(),s=r>0?rw():[],c=s.length>0&&s.every(e=>o.has(e.name)),l=q.tagBatchColorOpen&&r>0?`<div class="st-tbar-palette">
               ${tC.map(e=>`<button type="button" class="st-tbar-swatch" data-tbar-color="${e}" style="background:${e}" title="选择颜色"></button>`).join(``)}
               <button type="button" class="st-tbar-clear-color" data-tbar-color="">清除颜色</button>
           </div>`:``;t.innerHTML=`
        ${q.draggingTagIds.length>0?`<div class="st-drop-trash is-tag-trash" data-drop-delete-tags="1">
               <i class="fa-solid fa-trash-can"></i>
               <span>拖到此处删除 ${q.draggingTagIds.length} 个标签</span>
           </div>`:``}
        ${l}
        ${q.tagSelectMode?`<div class="st-tbar-top">
                       <span class="st-tbar-count">已选 <strong>${r}</strong> 个</span>
                       <div class="st-tbar-top-ops">
                           <button type="button" class="st-tbar-link" data-tbar="toggle-all">${i?`取消全选`:`全选`}</button>
                           <button type="button" class="st-tbar-link" data-tbar="exit">完成</button>
                       </div>
                   </div>
                   <div class="st-tbar-actions">
                       ${a>0?`<button type="button" class="st-tbar-btn is-accent" data-tbar="apply-to-chars"${r===0?` disabled`:``} title="为已选的 ${a} 张角色卡添加所选标签">
                                      <i class="fa-solid fa-tags"></i><span>应用到已选(${a})</span>
                                  </button>`:``}
                       <button type="button" class="st-tbar-btn${q.tagBatchColorOpen?` is-active`:``}" data-tbar="color"${r===0?` disabled`:``} title="批量设置颜色">
                           <i class="fa-solid fa-palette"></i><span>改色</span>
                       </button>
                       <button type="button" class="st-tbar-btn" data-tbar="toggle-hide"${r===0?` disabled`:``} title="${c?`在首页取消隐藏所选标签`:`在首页隐藏所选标签`}">
                           <i class="fa-regular ${c?`fa-eye`:`fa-eye-slash`}"></i><span>${c?`取消隐藏`:`隐藏`}</span>
                       </button>
                       <button type="button" class="st-tbar-btn" data-tbar="merge"${r<2?` disabled`:``} title="合并选中的多个标签">
                           <i class="fa-solid fa-code-merge"></i><span>合并</span>
                       </button>
                       <button type="button" class="st-tbar-btn" data-tbar="unbind"${r===0?` disabled`:``} title="移除选中标签上的全部角色关联">
                           <i class="fa-solid fa-link-slash"></i><span>解绑</span>
                       </button>
                       <button type="button" class="st-tbar-btn is-danger" data-tbar="delete"${r===0?` disabled`:``} title="批量删除选中的标签">
                           <i class="fa-solid fa-trash-can"></i><span>删除</span>
                       </button>
                   </div>`:``}`}var Y={active:!1,renderSeq:0,lastRenderedSeq:-1,lastStartIdx:0,lastEndIdx:0,lastFocusIdx:0,visStartIdx:0,visEndIdx:0,scrollDir:1,rows:[],totalRows:0,cols:1,rowStride:0,basePadTop:0,basePadBot:0,view:`cover`,lastAvatar:``,hasWorldSlot:!1,prefsSnap:null,layoutKey:``,strideCache:new Map,baseStyleCache:new Map,fastScrollIdleTimer:0,scrollRafId:0,lastScrollTop:0,lastScrollAt:0,isFastScrolling:!1,resizeObs:null,tpl:null,warmedUrls:new Set,warmupQueue:[],warmupActive:0,warmupIdleId:0,warmupUseRic:!1},X={mode:`scroll`,isMobile:!1,trayHeight:0,pinnedExtra:0,scrollCollapsed:!1,scrollFloating:!1,scrollVisualRaf:0,lastScrollTop:0,scrollDir:0,scrollAccum:0,suppressScrollUntil:0,chipsCollapsed:!1,buttonFolded:!1,buttonAnimTimer:0,buttonAnimRaf:0,trayResizeObs:null,pinnedResizeObs:null};function ow(){Y.active&&!q.resizeRafId&&(q.resizeRafId=requestAnimationFrame(()=>{q.resizeRafId=0,q.els&&Z()&&Y.active&&(Y.prefsSnap={...j()},aT({forceFull:!1}))}))}function sw(){X.scrollVisualRaf&&(cancelAnimationFrame(X.scrollVisualRaf),X.scrollVisualRaf=0)}function cw(){window.clearTimeout(X.buttonAnimTimer),X.buttonAnimTimer=0,X.buttonAnimRaf&&(cancelAnimationFrame(X.buttonAnimRaf),X.buttonAnimRaf=0),q.els?.mobTray?.classList.remove(`is-mob-tray-animating`)}function lw(){let e=q.els?.mobFoldBtn;if(!e)return;let t=X.mode===`button`&&X.buttonFolded;e.classList.toggle(`is-folded`,t),e.setAttribute(`aria-expanded`,t?`false`:`true`),e.title=t?`展开工具栏`:`收起工具栏`}function uw(){let e=q.els;if(!e?.mobChipsBar)return;let t=!!X.chipsCollapsed;e.mobChipsBar.classList.toggle(`is-chips-collapsed`,t),e.mobChipsToggle&&(e.mobChipsToggle.setAttribute(`aria-expanded`,t?`false`:`true`),e.mobChipsToggle.title=`收起标签栏`),e.mobChipsTab&&(e.mobChipsTab.hidden=!t,e.mobChipsTab.setAttribute(`aria-expanded`,`false`))}function dw(e,{persist:t=!0,relayoutVirtual:n=!0}={}){let r=!!e;X.chipsCollapsed=r,t&&function(e){try{localStorage.setItem(wS,e?`1`:`0`)}catch{}}(r),uw(),X.isMobile&&X.mode===`scroll`?(X.suppressScrollUntil=performance.now()+260,X.scrollDir=0,X.scrollAccum=0,r||(X.scrollCollapsed=!1),X.lastScrollTop=Math.max(0,q.els?.mainScroll?.scrollTop||0),pw({relayoutVirtual:n}),fw()):n&&Y.active&&ow()}function fw(){let e=q.els;if(!e?.mobTray||!e?.shelf)return;if(!X.isMobile||X.mode!==`scroll`){e.mobTray.classList.remove(`is-mob-tray-collapsed`,`is-mob-tray-floating`),e.mainHeading?.classList.remove(`has-mob-tray-floating`),X.isMobile&&X.mode===`button`&&X.buttonFolded||e.mainHeading?.classList.remove(`has-mob-tray-scrolled`);return}let t=X.scrollCollapsed,n=!t&&X.scrollFloating;e.mobTray.classList.toggle(`is-mob-tray-collapsed`,t),e.mobTray.classList.toggle(`is-mob-tray-floating`,n),e.mainHeading?.classList.toggle(`has-mob-tray-scrolled`,t),e.mainHeading?.classList.toggle(`has-mob-tray-floating`,n)}function pw({relayoutVirtual:e=!0}={}){let t=q.els;if(!t?.shelf||!t?.mobTray||!Z()||!X.isMobile||X.mode!==`scroll`)return;let n=Math.round(t.mobTrayInner?.offsetHeight||t.mobTray.offsetHeight||0),r=(t.mainHead?.offsetTop||0)+(t.mainHead?.offsetHeight||0),i=t.mainScroll?Math.max(0,Math.round(t.mainScroll.offsetTop-r)):0,a=!1;if(n>0&&Math.abs(n-X.trayHeight)>=1&&(X.trayHeight=n,t.shelf.style.setProperty(`--st-mob-tray-h`,`${n}px`),a=!0),Math.abs(i-X.pinnedExtra)>=1&&(X.pinnedExtra=i,t.shelf.style.setProperty(`--st-mob-pinned-extra`,`${i}px`)),a){let n=Math.max(0,t.mainScroll?.scrollTop||0);X.suppressScrollUntil=Math.max(X.suppressScrollUntil,performance.now()+260),X.lastScrollTop=n,X.scrollDir=0,X.scrollAccum=0,n<=8&&(X.scrollCollapsed=!1,X.scrollFloating=!1),fw(),e&&Y.active&&ow()}}function mw(){sw(),X.scrollCollapsed=!1,X.scrollFloating=!1,X.scrollDir=0,X.scrollAccum=0,X.lastScrollTop=Math.max(0,q.els?.mainScroll?.scrollTop||0),X.isMobile&&X.mode===`scroll`&&fw(),g3(q.els?.mainScroll)}function hw(){if(!X.isMobile||X.mode!==`scroll`)return;let e=Math.max(0,q.els?.mainScroll?.scrollTop||0);X.lastScrollTop=e,X.scrollAccum=0,e<=8&&(X.scrollCollapsed=!1,X.scrollFloating=!1,fw(),g3(q.els?.mainScroll))}function gw(e,{animate:t=!0,persist:n=!0}={}){let r=q.els,i=!!e;i&&q.openMenu!==null&&TD(null),X.buttonFolded=i,n&&function(e){try{localStorage.setItem(CS,e?`1`:`0`)}catch{}}(i),lw(),r?.mobTray&&(!X.isMobile||X.mode!==`button`?(cw(),r.mobTray.classList.remove(`is-mob-tray-folded`)):!t||window.matchMedia?.(`(prefers-reduced-motion: reduce)`)?.matches||!Z()?(cw(),r.mobTray.classList.toggle(`is-mob-tray-folded`,i),r.mainHeading?.classList.toggle(`has-mob-tray-scrolled`,i),Y.active&&ow()):(cw(),r.mobTray.classList.add(`is-mob-tray-animating`),r.mobTray.offsetHeight,X.buttonAnimRaf=requestAnimationFrame(()=>{X.buttonAnimRaf=0,q.els?.mobTray&&(q.els.mobTray.classList.toggle(`is-mob-tray-folded`,i),q.els.mainHeading?.classList.toggle(`has-mob-tray-scrolled`,i))}),X.buttonAnimTimer=window.setTimeout(()=>{X.buttonAnimTimer=0,q.els?.mobTray?.classList.remove(`is-mob-tray-animating`),Y.active&&ow()},eC)))}function _w({resetFold:e=!1,relayoutVirtual:t=!0}={}){var n;let r=q.els;if(!r?.shelf||!r?.mobTray)return;let i=window.innerWidth<=SS,a=(n=j().shelfMobToolbarMode,ln.has(n)?n:`scroll`),o=X.mode!==a||X.isMobile!==i;X.isMobile=i,X.mode=a,r.shelf.dataset.mobToolbarMode=a,uw(),(o||e)&&(sw(),cw()),!i||a===`fixed`?(X.scrollCollapsed=!1,X.scrollFloating=!1,X.trayHeight=0,X.pinnedExtra=0,X.scrollDir=0,X.scrollAccum=0,X.lastScrollTop=Math.max(0,r.mainScroll?.scrollTop||0),r.mobTray.classList.remove(`is-mob-tray-collapsed`,`is-mob-tray-floating`,`is-mob-tray-folded`,`is-mob-tray-animating`),r.mainHeading?.classList.remove(`has-mob-tray-scrolled`,`has-mob-tray-floating`),r.shelf.style.removeProperty(`--st-mob-tray-h`),r.shelf.style.removeProperty(`--st-mob-pinned-extra`),lw(),t&&o&&Y.active&&ow()):a===`button`?(X.scrollCollapsed=!1,X.scrollFloating=!1,X.trayHeight=0,X.pinnedExtra=0,X.scrollDir=0,X.scrollAccum=0,r.mobTray.classList.remove(`is-mob-tray-collapsed`,`is-mob-tray-floating`),r.shelf.style.removeProperty(`--st-mob-tray-h`),r.shelf.style.removeProperty(`--st-mob-pinned-extra`),gw(X.buttonFolded,{animate:!1,persist:!1}),t&&o&&Y.active&&ow()):(r.mobTray.classList.remove(`is-mob-tray-folded`,`is-mob-tray-animating`),lw(),(e||o)&&(X.scrollCollapsed=!1,X.scrollFloating=!1,X.scrollDir=0,X.scrollAccum=0),X.lastScrollTop=Math.max(0,r.mainScroll?.scrollTop||0),pw({relayoutVirtual:t}),fw(),Z()&&X.trayHeight<=0&&requestAnimationFrame(()=>{q.mounted&&Z()&&(pw({relayoutVirtual:!0}),fw())}))}function vw(e){let t=q.els?.mainScroll;if(!t||!X.isMobile||X.mode!==`scroll`)return;let n=Math.max(0,e);if(performance.now()<X.suppressScrollUntil){X.lastScrollTop=n,X.scrollDir=0,X.scrollAccum=0;return}let r=n-X.lastScrollTop;if(X.lastScrollTop=n,Math.abs(r)<.5||X.trayHeight<=0&&(pw({relayoutVirtual:!1}),X.trayHeight<=0))return;let i=X.scrollCollapsed,a=X.scrollFloating;if(n<=8)X.scrollDir=0,X.scrollAccum=0,a=i=!1;else{let e=r>0?1:-1;if(e!==X.scrollDir&&(X.scrollDir=e,X.scrollAccum=0),X.scrollAccum+=Math.abs(r),e>0){q.openMenu!==null&&TD(null);let e=Math.max(24,X.trayHeight*.45);!i&&n>=e&&X.scrollAccum>=TS&&(i=!0,a=!1,X.scrollAccum=0)}else!(t.scrollHeight-t.clientHeight-n<=6)&&i&&X.scrollAccum>=ES&&(i=!1,a=n>12,X.scrollAccum=0);i||(a=n>12)}(i!==X.scrollCollapsed||a!==X.scrollFloating)&&(X.scrollCollapsed=i,X.scrollFloating=a,X.scrollVisualRaf||(X.scrollVisualRaf=requestAnimationFrame(()=>{X.scrollVisualRaf=0,fw()})))}function yw(){let e=q.els?.grid;e&&(e.style.paddingTop=``,e.style.paddingBottom=``)}function bw(){Y.warmupQueue.length=0,Y.warmupIdleId&&(Y.warmupUseRic&&typeof window.cancelIdleCallback==`function`?window.cancelIdleCallback(Y.warmupIdleId):window.clearTimeout(Y.warmupIdleId),Y.warmupIdleId=0)}function xw(e){if(!e||Y.warmedUrls.has(e))return!1;if(Y.warmedUrls.size>=yS){let e=Y.warmedUrls.values().next().value;e!==void 0&&Y.warmedUrls.delete(e)}return Y.warmedUrls.add(e),!0}function Sw(){if(q.mounted&&Z()&&Y.active&&!Y.isFastScrolling)for(;Y.warmupActive<vS&&Y.warmupQueue.length>0;){let e=Y.warmupQueue.shift();if(!e||e.seq!==Y.renderSeq||Math.abs(e.idx-Y.lastFocusIdx)>160||!xw(e.url))continue;Y.warmupActive+=1;let t=new Image;t.decoding=`async`;let n=!1,r=()=>{n||(n=!0,window.clearTimeout(i),Y.warmupActive=Math.max(0,Y.warmupActive-1),Y.warmupQueue.length>0&&q.mounted&&Z()&&!Y.isFastScrolling&&Sw())},i=window.setTimeout(r,8e3);t.onload=()=>{typeof t.decode==`function`?t.decode().catch(()=>{}).finally(r):r()},t.onerror=r,t.src=e.url}}function Cw(e,t,n){if(bw(),!Y.active||Y.isFastScrolling||!Z()||e.length<=n-t)return;let r=Y.scrollDir>=0?1:-1,i=Y.renderSeq,a=gS,o=_S,s=[],c=t=>{let n=e[t],r=n?.ch?b(n.ch):``;r&&!Y.warmedUrls.has(r)&&s.push({url:r,idx:t,seq:i})};if(r>=0){let r=Math.min(e.length,n+a);for(let e=n;e<r;e++)c(e);let i=Math.max(0,t-o);for(let e=t-1;e>=i;e--)c(e)}else{let r=Math.max(0,t-a);for(let e=t-1;e>=r;e--)c(e);let i=Math.min(e.length,n+o);for(let e=n;e<i;e++)c(e)}s.length!==0&&(Y.warmupQueue=s,typeof window.requestIdleCallback==`function`?(Y.warmupUseRic=!0,Y.warmupIdleId=window.requestIdleCallback(()=>{Y.warmupIdleId=0,Sw()},{timeout:60})):(Y.warmupUseRic=!1,Y.warmupIdleId=window.setTimeout(()=>{Y.warmupIdleId=0,Sw()},12)))}function ww(e,t=!1){let n=e.dataset.src;n&&(t&&`fetchPriority`in e&&(e.fetchPriority=`high`),e.src=n,e.removeAttribute(`data-src`),e.removeAttribute(`data-prio`),xw(n))}function Tw(){window.clearTimeout(Y.fastScrollIdleTimer),Y.fastScrollIdleTimer=0,Y.isFastScrolling=!1,document.body?.classList.remove(`st-vgrid-scrolling`);let e=q.els?.grid;if(!e)return;let t=e.querySelectorAll(`img.st-book-img[data-src][data-prio="high"]`);for(let e=0;e<t.length;e++)ww(t[e],!0);let n=e.querySelectorAll(`img.st-book-img[data-src]`);for(let e=0;e<n.length;e++)ww(n[e],!1);Y.active&&Y.rows.length>0&&Cw(Y.rows,Y.lastStartIdx,Y.lastEndIdx)}function Ew(e,{deferImg:t=!1,highPriority:n=!1}={}){let r=c(e);return t?`<img class="st-book-img" data-src="${r}"${n?` data-prio="high"`:``} alt="" decoding="async" draggable="false">`:(e&&xw(e),`<img class="st-book-img" src="${r}"${n?` fetchpriority="high"`:``} alt="" decoding="async" draggable="false">`)}function eT(e,t,n,r,i,{deferImg:a=!1,hasWorldSlot:o=!1,highStart:s=-1,highEnd:c=-1}={}){let l=``;if(i.view===`list`)for(let i=t;i<n;i++){let t=e[i];t?.isHiddenTail?l+=uT(t.hiddenSummary,`list`,{hasWorldSlot:o}):l+=lT(t,r,{deferImg:a,highPriority:i>=s&&i<c})}else if(i.view===`grid`)for(let i=t;i<n;i++){let t=e[i];t?.isHiddenTail?l+=uT(t.hiddenSummary,`grid`,{hasWorldSlot:o}):l+=cT(t,r,{deferImg:a,highPriority:i>=s&&i<c})}else for(let u=t;u<n;u++){let t=e[u];t?.isHiddenTail?l+=uT(t.hiddenSummary,`cover`,{hasWorldSlot:o}):l+=sT(t,r,i,{deferImg:a,hasWorldSlot:o,highPriority:u>=s&&u<c})}return l}function tT(e){return Y.tpl||(Y.tpl=document.createElement(`template`)),Y.tpl.innerHTML=e,Y.tpl.content}function nT(e,t){let n=`${t}|${+(window.innerWidth<=768)}`;if(Y.baseStyleCache.has(n))return Y.baseStyleCache.get(n);let r=e.style.paddingTop,i=e.style.paddingBottom;e.style.paddingTop=``,e.style.paddingBottom=``;let a=getComputedStyle(e),o={basePadTop:Number.parseFloat(a.paddingTop)||0,basePadBot:Number.parseFloat(a.paddingBottom)||0,padLeft:Number.parseFloat(a.paddingLeft)||0,padRight:Number.parseFloat(a.paddingRight)||0,rowGap:Number.parseFloat(a.rowGap)||0,colGap:Number.parseFloat(a.columnGap)||0};return e.style.paddingTop=r,e.style.paddingBottom=i,Y.baseStyleCache.set(n,o),o}function rT(e,t,n,r){let i=q.els,a=i.grid,o=i.mainScroll,s=nT(a,e),c=window.innerWidth<=768,l=a.clientWidth||o.clientWidth||Math.max(320,window.innerWidth-(c?0:280)),u=Math.max(160,l-s.padLeft-s.padRight),d=Math.max(240,o.clientHeight||window.innerHeight||640),f=1,p=u;if(e===`grid`)f=c?1:Math.max(1,Math.floor((u+s.colGap)/(300+s.colGap))),p=(u-s.colGap*(f-1))/f;else if(e===`cover`){let e=Math.max(64,uC(t));f=Math.max(1,Math.floor((u+s.colGap)/(e+s.colGap))),p=(u-s.colGap*(f-1))/f}else p=Math.min(1020,u);let m=Math.ceil(n.length/f),h=String(t.skinOptions?.[t.skin]?.variant||``),g=`${e}|${c?`m`:`d`}|${f}|${Math.round(p*2)}|${+!!r}|${+!!t.showTime}|${+!!t.showBadge}|${t.skin}|${h}|${t.skinScope}`,_=Y.strideCache.get(g),v=_||0;return v||(v=e===`list`?78+s.rowGap:e===`grid`?118+s.rowGap:Math.round(p*7/5)+7+20+(r?26:0)+s.rowGap),{...s,viewportH:d,cols:f,colW:p,totalRows:m,layoutKey:g,rowStride:Math.max(40,v),hasMeasuredStride:!!_}}function iT(e,t,n){let r=e.children;if(!r||r.length===0)return 0;if(r.length>t){let e=r[t].offsetTop-r[0].offsetTop;if(Number.isFinite(e)&&e>20)return e}let i=r[0].getBoundingClientRect();return Number.isFinite(i.height)&&i.height>20?i.height+n:0}function aT({forceFull:e=!1}={}){if(!Y.active||!q.els)return;let{grid:t,mainScroll:n}=q.els,r=Y.rows;if(r.length===0)return;let i=Y.prefsSnap||j(),a=rT(i.view,i,r,Y.hasWorldSlot),o=Y.cols,s=t.offsetTop||0,c=a.layoutKey!==Y.layoutKey,l=!1;if(c&&!e&&Y.lastRenderedSeq===Y.renderSeq&&o!==a.cols&&n.scrollTop>0){let e=Math.min(r.length-1,Y.lastStartIdx+o),t=Math.floor(e/a.cols);n.scrollTop=Math.max(0,s+a.basePadTop+t*a.rowStride),X.lastScrollTop=Math.max(0,n.scrollTop),l=!0}Y.cols=a.cols,Y.totalRows=a.totalRows,Y.basePadTop=a.basePadTop,Y.basePadBot=a.basePadBot,Y.rowStride=a.rowStride,Y.layoutKey=a.layoutKey;let u=n.scrollTop,d=Math.max(0,u-s-a.basePadTop),f=Math.floor(d/a.rowStride),p=Math.max(1,Math.ceil(a.viewportH/a.rowStride)),m=Math.min(a.totalRows,f+p),h=Y.scrollDir<0?pS:fS,g=Y.scrollDir>=0?pS:fS,_=Math.max(0,Math.min(a.totalRows-1,f-h)),v=Math.max(_+1,Math.min(a.totalRows,m+g)),y=_*a.cols,b=Math.min(r.length,v*a.cols),x=Math.min(r.length,f*a.cols),S=Math.min(r.length,m*a.cols);Y.visStartIdx=x,Y.visEndIdx=S,Y.lastFocusIdx=Math.floor((x+S)/2);let C=!e&&!c&&Y.lastRenderedSeq===Y.renderSeq&&y<Y.lastEndIdx&&b>Y.lastStartIdx;if(C&&y===Y.lastStartIdx&&b===Y.lastEndIdx)return;let w=a.basePadTop+_*a.rowStride,T=a.basePadBot+Math.max(0,a.totalRows-v)*a.rowStride;if(C){let e=Y.lastStartIdx,n=Y.lastEndIdx,a=Math.max(e,y),o=Math.min(n,b);for(let n=e;n<a;n++)t.firstElementChild?.remove();for(let e=o;e<n;e++)t.lastElementChild?.remove();if(y<a){let e=eT(r,y,a,Y.lastAvatar,i,{deferImg:Y.isFastScrolling,hasWorldSlot:Y.hasWorldSlot,highStart:x,highEnd:S});t.prepend(tT(e))}if(o<b){let e=eT(r,o,b,Y.lastAvatar,i,{deferImg:Y.isFastScrolling,hasWorldSlot:Y.hasWorldSlot,highStart:x,highEnd:S});t.append(tT(e))}}else t.innerHTML=eT(r,y,b,Y.lastAvatar,i,{deferImg:Y.isFastScrolling,hasWorldSlot:Y.hasWorldSlot,highStart:x,highEnd:S});if(t.style.paddingTop=`${w}px`,t.style.paddingBottom=`${T}px`,Y.lastRenderedSeq=Y.renderSeq,Y.lastStartIdx=y,Y.lastEndIdx=b,!a.hasMeasuredStride&&t.children.length>0){let e=iT(t,a.cols,a.rowGap);e>20&&(Y.strideCache.set(a.layoutKey,e),Y.rowStride=e,Math.abs(e-a.rowStride)>=.5&&(t.style.paddingTop=`${a.basePadTop+_*e}px`,t.style.paddingBottom=`${a.basePadBot+Math.max(0,a.totalRows-v)*e}px`))}l&&hw(),Cw(r,y,b)}function oT(){let e=q.els?.mainScroll;if(!e)return;let t=e.scrollTop;if(vw(t),_3(e),!Y.active)return;let n=performance.now(),r=t-Y.lastScrollTop,i=Math.max(1,n-Y.lastScrollAt),a=i<250?Math.abs(r)/i*1e3:0;Math.abs(r)>=2&&(Y.scrollDir=r>0?1:-1),Y.lastScrollTop=t,Y.lastScrollAt=n,a>mS?(Y.isFastScrolling=!0,j().fxLevel===`dynamic`&&document.body?.classList.add(`st-vgrid-scrolling`),bw(),window.clearTimeout(Y.fastScrollIdleTimer),Y.fastScrollIdleTimer=window.setTimeout(Tw,hS)):Y.isFastScrolling&&(a<=2400?Tw():(window.clearTimeout(Y.fastScrollIdleTimer),Y.fastScrollIdleTimer=window.setTimeout(Tw,hS))),aT({forceFull:!1})}function sT({ch:e,idx:t,tags:n,stats:r},i,a,{deferImg:o=!1,hasWorldSlot:s=!1,highPriority:l=!1}={}){let u=e.name??`未命名`,d=C(e),f=p(e.date_last_chat)||`未开始`,m=e?.data?.extensions?.world??``,h=e.avatar&&e.avatar===i,g=a.showBadge&&n.length>0?`<span class="st-book-tags">${n.slice(0,2).map(e=>`<span class="st-book-tag">${e.color?`<i class="st-book-tag-dot" style="background:${c(e.color)}"></i>`:``}${c(e.name)}</span>`).join(``)}</span>`:``,_=ga(r?.totalChars),v=_a(r?.playSeconds),y=_||v,x=r?.totalChars>0?` · 角色 ${r.charPct}% / 用户 ${r.userPct}%`:``,S=q.charSelectMode&&!!e.avatar&&q.selectedCharAvatars.has(e.avatar);return`
        <article class="st-book-card${h?` is-last`:``}${S?` is-selected`:``}" data-idx="${t}" data-avatar="${c(e.avatar??``)}" draggable="true">
            <div class="st-book" role="button" tabindex="0" data-act="card" title="${c(u)}">
                <span class="st-sel-chk st-card-sel-chk${S?` is-checked`:``}" aria-hidden="true">${S?`<i class="fa-solid fa-check"></i>`:``}</span>
                <span class="st-book-fallback">${c(String(u).slice(0,1))}</span>
                ${Ew(b(e),{deferImg:o,highPriority:l})}
                <span class="st-book-scrim" aria-hidden="true"></span>
                ${d?`<span class="st-book-fav" title="已收藏"><i class="fa-solid fa-star"></i></span>`:``}
                <div class="st-book-quick">
                    <button type="button" class="st-qbtn" data-act="detail" title="查看角色详情、存档与统计">
                        <i class="fa-solid fa-circle-info"></i>
                    </button>
                </div>
                <div class="st-book-overlay">
                    <div class="st-book-title">${c(u)}</div>
                    ${g}
                </div>
            </div>
            <div class="st-book-foot">
                <div class="st-book-foot-row">
                    ${a.showTime?`<span class="st-bf-time" title="最近聊天时间">${c(f)}</span>`:`<span></span>`}
                    ${y?`<button type="button" class="st-bf-stat" data-act="chats" title="查看统计与存档${c(x)}">${c(y)}</button>`:`<button type="button" class="st-bf-stat is-muted" data-act="chats" title="查看历史存档与分支">存档</button>`}
                </div>
                ${m?`<button type="button" class="st-bf-world" data-act="open-world" data-world="${c(m)}" title="点击打开绑定世界书：${c(m)}">
                               <i class="fa-solid fa-book-atlas"></i>
                               <span>${c(m)}</span>
                           </button>`:s?`<span class="st-bf-world is-placeholder" aria-hidden="true"><i class="fa-solid fa-book-atlas"></i><span>&nbsp;</span></span>`:``}
            </div>
        </article>`}function cT({ch:e,idx:t,tags:n,stats:r},i,{deferImg:a=!1,highPriority:o=!1}={}){let s=e.name??`未命名`,l=e?.data?.creator??e?.creator??``,u=e?.data?.extensions?.world??``,d=[p(e.date_last_chat)||`未开始`,ga(r?.totalChars),_a(r?.playSeconds)].filter(Boolean).join(` · `),f=n.slice(0,3).map(e=>`<span class="st-chip">${c(e.name)}</span>`).join(``),m=q.charSelectMode&&!!e.avatar&&q.selectedCharAvatars.has(e.avatar);return`
        <div class="st-gcard${e.avatar===i?` is-current`:``}${m?` is-selected`:``}" role="button" tabindex="0" data-idx="${t}" data-avatar="${c(e.avatar??``)}" data-act="card" draggable="true">
            <span class="st-sel-chk st-gcard-sel-chk${m?` is-checked`:``}" aria-hidden="true">${m?`<i class="fa-solid fa-check"></i>`:``}</span>
            <span class="st-gcard-thumb">
                <span class="st-book-fallback is-mini">${c(String(s).slice(0,1))}</span>
                ${Ew(b(e),{deferImg:a,highPriority:o})}
            </span>
            <span class="st-gcard-body">
                <span class="st-gcard-head">
                    <span class="st-gcard-name">${c(s)}</span>
                    ${C(e)?`<i class="fa-solid fa-star st-inline-star" title="已收藏"></i>`:``}
                </span>
                <span class="st-gcard-sub">${c([l,d].filter(Boolean).join(` · `))}</span>
                ${u?`<button type="button" class="st-gcard-world" data-act="open-world" data-world="${c(u)}" title="打开绑定世界书">
                               <i class="fa-solid fa-book-atlas"></i> ${c(u)}
                           </button>`:``}
                ${f?`<span class="st-gcard-tags">${f}</span>`:``}
            </span>
            <span class="st-gcard-ops">
                <button type="button" class="st-icon-btn" data-act="detail" title="角色详情、存档与统计"><i class="fa-solid fa-circle-info"></i></button>
            </span>
        </div>`}function lT({ch:e,idx:t,tags:n,stats:r},i,{deferImg:a=!1,highPriority:o=!1}={}){let s=e.name??`未命名`,l=e?.data?.creator??e?.creator??``,u=e?.data?.extensions?.world??``,d=p(e.date_last_chat)||`未开始`,f=ga(r?.totalChars),m=_a(r?.playSeconds),h=n.slice(0,3).map(e=>`<span class="st-chip">${c(e.name)}</span>`).join(``),g=[l,d,f,m].filter(Boolean).join(` · `),_=q.charSelectMode&&!!e.avatar&&q.selectedCharAvatars.has(e.avatar);return`
        <div class="st-row${e.avatar===i?` is-current`:``}${_?` is-selected`:``}" data-idx="${t}" data-avatar="${c(e.avatar??``)}" data-act="card" draggable="true">
            <span class="st-sel-chk st-row-sel-chk${_?` is-checked`:``}" aria-hidden="true">${_?`<i class="fa-solid fa-check"></i>`:``}</span>
            <span class="st-row-cover">
                <span class="st-book-fallback is-mini">${c(String(s).slice(0,1))}</span>
                ${Ew(b(e),{deferImg:a,highPriority:o})}
            </span>
            <span class="st-row-main">
                <span class="st-row-title">
                    <span class="st-row-name">${c(s)}</span>
                    ${C(e)?`<i class="fa-solid fa-star st-inline-star"></i>`:``}
                    ${h}
                    ${u?`<button type="button" class="st-row-world" data-act="open-world" data-world="${c(u)}" title="打开绑定世界书：${c(u)}">
                                   <i class="fa-solid fa-book-atlas"></i>
                                   <span>${c(u)}</span>
                               </button>`:``}
                </span>
                <span class="st-row-meta">${c(g)}</span>
            </span>
            <span class="st-row-actions">
                <button type="button" class="st-btn st-btn-ghost" data-act="chats">存档/统计</button>
                <button type="button" class="st-btn st-btn-primary" data-act="open">阅读</button>
            </span>
        </div>`}function uT(e,t,{hasWorldSlot:n=!1}={}){let r=Number(e?.count)||0,i=Array.isArray(e?.tags)?e.tags:[],a=wC(i),o=e?.hasQuery?`已隐藏 ${r} 张匹配角色卡`:`已隐藏 ${r} 张角色卡`,s=a?`来自 ${a}`:`来自已隐藏标签`,l=i.slice(0,2).map(e=>`<span class="st-chip">${c(e.name)}</span>`).join(``),u=i.length>2?`<span class="st-chip">+${i.length-2}</span>`:``;return t===`list`?`
            <div class="st-row st-hidden-tail-card st-htail-row" role="button" tabindex="0" data-act="jump-hidden-sidebar" draggable="false" title="${c(o)}，点击前往侧边栏查看或取消隐藏">
                <span class="st-row-cover st-htail-rcover" aria-hidden="true">
                    <i class="fa-regular fa-eye-slash"></i>
                </span>
                <span class="st-row-main">
                    <span class="st-row-title">
                        <span class="st-row-name">${c(o)}</span>
                        ${l}${u}
                    </span>
                    <span class="st-row-meta">${c(s)} · 可在侧边栏单独显示或取消隐藏</span>
                </span>
                <span class="st-row-actions">
                    <span class="st-btn st-btn-ghost st-htail-list-btn">前往侧栏 <i class="fa-solid fa-arrow-right"></i></span>
                </span>
            </div>`:t===`grid`?`
            <div class="st-gcard st-hidden-tail-card st-htail-gcard" role="button" tabindex="0" data-act="jump-hidden-sidebar" draggable="false" title="${c(o)}，点击前往侧边栏查看或取消隐藏">
                <span class="st-gcard-thumb st-htail-thumb" aria-hidden="true">
                    <i class="fa-regular fa-eye-slash"></i>
                </span>
                <span class="st-gcard-body st-htail-gbody">
                    <span class="st-gcard-head">
                        <span class="st-gcard-name">${c(o)}</span>
                    </span>
                    <span class="st-gcard-sub">${c(s)} · 在侧边栏查看或恢复</span>
                    <span class="st-gcard-tags">
                        ${l}${u}
                        <span class="st-htail-inline-cta">前往侧栏 <i class="fa-solid fa-arrow-right"></i></span>
                    </span>
                </span>
            </div>`:`
        <article class="st-book-card st-hidden-tail-card st-htail-cover" data-act="jump-hidden-sidebar" draggable="false">
            <div class="st-book st-hidden-tail-book" role="button" tabindex="0" title="${c(o)}，点击前往侧边栏查看或取消隐藏">
                <div class="st-htail-cover-body">
                    <span class="st-htail-ico" aria-hidden="true"><i class="fa-regular fa-eye-slash"></i></span>
                    <div class="st-htail-title">${c(o)}</div>
                    <div class="st-htail-sub">${c(s)}</div>
                    <span class="st-htail-cta">前往侧栏 <i class="fa-solid fa-arrow-right"></i></span>
                </div>
            </div>
            <div class="st-book-foot">
                <div class="st-book-foot-row">
                    <span class="st-bf-time">可在侧栏单独查看</span>
                </div>
                ${n?`<span class="st-bf-world is-placeholder" aria-hidden="true"><i class="fa-solid fa-book-atlas"></i><span>&nbsp;</span></span>`:``}
            </div>
        </article>`}function dT(){let e=q.els?.activeTagsBar;if(!e)return;let t=[...q.selectedFilterTags],n=t.length>0;if(e.hidden=!n,!n){e.innerHTML=``,pw({relayoutVirtual:!1});return}let r=m(),i=xC(),a=new Map;for(let e of r?.tags??[])e?.name&&e.color&&a.set(e.name,e.color);let o=(q.onlyFav?`<span class="st-atag-pill is-fav">
               <i class="fa-solid fa-star" style="color:#f5b73b"></i>
               <span>仅收藏</span>
               <button type="button" class="st-atag-rm" data-atag-rm-fav="1" title="取消仅看收藏" aria-label="取消仅看收藏">
                   <i class="fa-solid fa-xmark"></i>
               </button>
           </span>`:``)+t.map(e=>{let t=a.get(e)||``,n=i.has(e),r=e.replace(/\u200B/g,``);return`
                <span class="st-atag-pill${n?` is-hidden-tag`:``}">
                    ${n?`<i class="fa-regular fa-eye-slash st-atag-hico" title="已在首页隐藏"></i>`:``}
                    ${t?`<span class="st-tag-dot" style="background:${c(t)}"></span>`:``}
                    <span>${c(e)}</span>
                    ${n?`<button type="button" class="st-atag-unhide" data-atag-unhide="${c(e)}" title="在首页取消隐藏「${c(r)}」">取消隐藏</button>`:``}
                    <button type="button" class="st-atag-rm" data-atag-rm="${c(e)}" title="移除标签筛选「${c(r)}」" aria-label="移除 ${c(r)}">
                        <i class="fa-solid fa-xmark"></i>
                    </button>
                </span>`}).join(``),s=t.length>=2?`<div class="st-atag-mode" role="group" aria-label="多标签匹配模式">
                   <button type="button" class="st-atag-mbtn${q.tagFilterMode===`or`?``:` is-active`}" data-atag-mode="and" title="须同时包含所有已选标签">全部匹配</button>
                   <button type="button" class="st-atag-mbtn${q.tagFilterMode===`or`?` is-active`:``}" data-atag-mode="or" title="包含任意一个已选标签即可">任一匹配</button>
               </div>`:``;e.innerHTML=`
        <span class="st-atag-lab"><i class="fa-solid fa-filter"></i> ${q.onlyFav?`组合筛选`:`已选标签`}</span>
        <div class="st-atag-pills">${o}</div>
        ${s}
        <button type="button" class="st-atag-clear" data-atag-clear="1">清空筛选</button>`,pw({relayoutVirtual:!1})}function fT(){let e=q.els?.charSelectBtns;if(!Array.isArray(e)||e.length===0)return;let t=q.charSelectMode,n=t?`<i class="fa-solid fa-check-double"></i><span class="st-csel-txt">退出多选</span>`:`<i class="fa-regular fa-square-check"></i><span class="st-csel-txt">多选</span>`;for(let r of e)r.classList.toggle(`is-active`,t),r.innerHTML=n,r.title=t?`退出多选模式`:`多选角色卡`}function pT(e=_C(),{resetScroll:t=!1}={}){let n=q.els;if(!n)return;let r=j(),i=EC(e);q.lastVisibleRows=i,q.lastVisibleAvatars=i.map(e=>e.avatar).filter(Boolean),q.hasVisibleWorldSlot=i.some(e=>e.hasWorld);let a=e.totalCount,o=ew()?.ch?.avatar??``,s=[...q.selectedFilterTags],c=s.length===0?``:s.length===1?s[0]:`多标签筛选 (${s.length})`;q.onlyFav&&c?n.title.textContent=`收藏 · ${c}`:q.onlyFav?n.title.textContent=q.filter===`recent`?`收藏 · 最近阅读`:`我的收藏`:c?n.title.textContent=q.filter===`recent`?`最近 · ${c}`:c:q.filter===`recent`?n.title.textContent=`最近阅读`:n.title.textContent=`角色卡`,n.count.textContent=`${i.length} 张`,dT(),n.grid.dataset.view=r.view,n.grid.classList.toggle(`has-world-slot`,q.hasVisibleWorldSlot),n.grid.style.setProperty(`--st-card-w`,`${uC(r)}px`),ED(),t&&n.mainScroll&&(n.mainScroll.scrollTop=0,mw());let l=q.hiddenSummary,u=l?.count>0?[...i,{isHiddenTail:!0,hiddenSummary:l}]:i;if(u.length===0){Y.active=!1,Y.rows=[],Y.renderSeq+=1,bw(),yw();let e=a===0?`还没有角色卡`:`没有找到匹配的角色卡`,t=a===0?`点击右上角「导入文件」或直接将文件拖入页面即可导入角色卡。`:`换个关键词试试，或点击左侧「角色卡」查看全部。`;n.grid.innerHTML=`
            <div class="st-empty">
                <i class="fa-regular fa-folder-open st-empty-ico"></i>
                <div class="st-empty-title">${e}</div>
                <div class="st-empty-desc">${t}</div>
            </div>`}else u.length<=dS?(Y.active=!1,Y.rows=u,Y.renderSeq+=1,bw(),yw(),n.grid.innerHTML=eT(u,0,u.length,o,r,{deferImg:!1,hasWorldSlot:q.hasVisibleWorldSlot,highStart:0,highEnd:Math.min(u.length,18)})):(Y.active=!0,Y.rows=u,Y.view=r.view,Y.lastAvatar=o,Y.hasWorldSlot=q.hasVisibleWorldSlot,Y.prefsSnap={...r},Y.renderSeq+=1,t&&(Y.scrollDir=1),Y.isFastScrolling=!1,document.body?.classList.remove(`st-vgrid-scrolling`),window.clearTimeout(Y.fastScrollIdleTimer),Y.fastScrollIdleTimer=0,aT({forceFull:!0}));for(let e of n.viewBtns)e.classList.toggle(`is-active`,e.dataset.view===r.view);let d=nC.find(e=>e.id===q.sort)??nC[0];n.sortLabel.textContent=d.label;for(let e of n.sortMenu.querySelectorAll(`[data-sort]`))e.classList.toggle(`is-active`,e.dataset.sort===q.sort);n.shelf.classList.toggle(`is-char-selecting`,q.charSelectMode),fT(),hT(i,e),t||hw()}function mT(e=_C()){let t=q.els?.dragTrashDock;if(!t)return;let n=q.draggingCharAvatars.length;if(t.hidden=n===0,n===0){t.classList.remove(`is-drop-over`);return}let r=`松手删除已拖动的 ${n} 张角色卡（需确认）`;if(n===1){let t=e.byAvatar.get(q.draggingCharAvatars[0])?.ch;r=t?.name?`松手删除「${t.name}」（需确认）`:`松手删除此角色卡（需确认）`}t.innerHTML=`
        <span class="st-trash-dock-ico"><i class="fa-solid fa-trash-can"></i></span>
        <span class="st-trash-dock-txt">${c(r)}</span>`}function hT(e=q.lastVisibleRows,t=_C()){mT(t);let n=q.els?.charBatchBar;if(!n)return;let r=q.charSelectMode;if(n.hidden=!r,!r){pw({relayoutVirtual:!1});return}let i=nw(t),a=i.length,o=e===q.lastVisibleRows&&q.lastVisibleAvatars.length===e.length?q.lastVisibleAvatars:e.map(e=>e.ch?.avatar).filter(Boolean),s=o.length>0&&o.every(e=>q.selectedCharAvatars.has(e)),l=a>0&&i.every(C),u=q.selectedFilterTags.size===1?[...q.selectedFilterTags][0]:``,d=!!u;n.innerHTML=`
        <div class="st-cbar-left">
            <span class="st-cbar-badge">
                <i class="fa-solid fa-check-double"></i>
                已选 <strong>${a}</strong> 张
            </span>
            <button type="button" class="st-cbar-link" data-cbar="select-all">${s?`取消全选`:`全选(${o.length})`}</button>
            <button type="button" class="st-cbar-link" data-cbar="invert">反选</button>
            ${a>0?`<button type="button" class="st-cbar-link" data-cbar="clear">清空</button>`:``}
            <span class="st-cbar-drag-hint"><i class="fa-solid fa-up-down-left-right"></i> 可拖动卡片到左侧标签、收藏或上方删除区</span>
        </div>
        <div class="st-cbar-ops">
            <div class="st-tool-group" data-group="batch-ops">
                <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-cbar="tags"${a===0?` disabled`:``}>
                    <i class="fa-solid fa-tags"></i><span>添加标签</span>
                </button>
                <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-cbar="bind-embedded-worlds"${a===0?` disabled`:``} title="为未绑定世界书的选中角色导入内嵌世界书">
                    <i class="fa-solid fa-book-bookmark"></i><span>绑定内嵌世界书</span>
                </button>
                ${d?`<button type="button" class="st-btn st-btn-ghost st-btn-xs" data-cbar="remove-cur-tag"${a===0?` disabled`:``} title="将已选角色卡移出当前标签「${c(u)}」">
                               <i class="fa-solid fa-tag"></i><span>移出此标签</span>
                           </button>`:``}
                <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-cbar="fav"${a===0?` disabled`:``}>
                    <i class="fa-${l?`regular`:`solid`} fa-star"></i><span>${l?`取消收藏`:`收藏`}</span>
                </button>
            </div>
            <button type="button" class="st-btn st-btn-danger st-btn-xs" data-cbar="delete"${a===0?` disabled`:``}>
                <i class="fa-solid fa-trash-can"></i><span>删除${a>0?`(${a})`:``}</span>
            </button>
            <button type="button" class="st-btn st-btn-primary st-btn-xs" data-cbar="exit">完成</button>
        </div>`,pw({relayoutVirtual:!1})}function gT(){if(!q.els)return;so(m()),hC();let e=_C(),t=q.els.mainScroll.scrollTop;tw(),iw(e),pT(e),q.els.mainScroll.scrollTop=t,hw(),Y.active&&aT({forceFull:!1})}async function _T(e,t=null,{scrollToMesId:n=null}={}){let r=m(),i=iC()[e];if(!r||!i)return;q.enteringRead=!0;let a=tO();try{let i=t?String(t).replace(/\.jsonl$/i,``):null;aC()!==e&&await r.selectCharacterById(e,{switchMenu:!1}),i&&String(m()?.chatId??``).replace(/\.jsonl$/i,``)!==i&&typeof r.openCharacterChat==`function`&&await r.openCharacterChat(i),ua(),requestAnimationFrame(()=>{y6({onlySnapshots:a}),Number.isInteger(n)&&n>=0&&window.setTimeout(()=>{let e=document.querySelector(`#chat .mes[mesid="${n}"]`);e instanceof HTMLElement&&(e.scrollIntoView({behavior:`smooth`,block:`center`}),e.classList.add(`st-tl-jump-flash`),window.setTimeout(()=>e.classList.remove(`st-tl-jump-flash`),1600))},140)})}catch(e){rC(`切换角色/存档失败:`,e),await eO({skipCloseChat:!0})}finally{q.enteringRead=!1}}async function vT(e){let t=m(),n=iC()[e];if(!t||!n)return;q.enteringRead=!0;let r=tO();try{aC()!==e&&await t.selectCharacterById(e,{switchMenu:!1});let n=await a(()=>import(`/script.js`),[],import.meta.url);typeof n.doNewChat==`function`?await n.doNewChat({deleteCurrentChat:!1}):document.getElementById(`option_start_new_chat`)?.click(),ua(),requestAnimationFrame(()=>y6({onlySnapshots:r}))}catch(e){rC(`新建对话失败:`,e)}finally{q.enteringRead=!1}}async function yT(){let e=m(),t;if(!e||(t=typeof e.callGenericPopup==`function`&&e.POPUP_TYPE?await e.callGenericPopup(`输入新角色卡名称：`,e.POPUP_TYPE.INPUT,``,{okButton:`创建`,cancelButton:`取消`}):window.prompt(`输入新角色卡名称：`,``))===!1||t==null)return;let n=String(t).trim();if(n)try{let t=new FormData;t.append(`ch_name`,n),t.append(`description`,``),t.append(`personality`,``),t.append(`scenario`,``),t.append(`first_mes`,``),t.append(`mes_example`,``),t.append(`creator_notes`,``),t.append(`system_prompt`,``),t.append(`post_history_instructions`,``),t.append(`creator`,``),t.append(`character_version`,``),t.append(`tags`,``),t.append(`talkativeness`,`0.5`),t.append(`extensions`,`{}`);let r=await fetch(`/api/characters/create`,{method:`POST`,headers:y(e),body:t,cache:`no-cache`});if(!r.ok)throw Error(`HTTP ${r.status}`);let i=(await r.text()).trim(),o=await a(()=>import(`/script.js`),[],import.meta.url);typeof o.getCharacters==`function`?await o.getCharacters():typeof e.getCharacters==`function`&&await e.getCharacters(),gT();try{globalThis.toastr?.success?.(`已新建角色卡「${n}」`)}catch{}let s=iC(),c=i?s.findIndex(e=>e?.avatar===i):-1;c<0&&(c=s.findIndex(e=>e?.name===n)),c>=0&&rd(c,{tab:`overview`})}catch(e){rC(`新建空角色卡失败:`,e);try{globalThis.toastr?.error?.(`新建角色卡失败：${e?.message||e}`)}catch{}}else try{globalThis.toastr?.warning?.(`请输入角色名称`)}catch{}}async function bT(){q.enteringRead=!0;let e=tO();try{let t=await a(()=>import(`/script.js`),[],import.meta.url);typeof t.newAssistantChat==`function`?await t.newAssistantChat({temporary:!0}):document.getElementById(`temporary_chat_button`)?.click(),requestAnimationFrame(()=>y6({onlySnapshots:e})),window.innerWidth>768&&document.getElementById(`send_textarea`)?.focus()}catch(e){rC(`启动临时聊天失败:`,e),await eO({skipCloseChat:!0})}finally{q.enteringRead=!1}}function xT(e,t,n=null){if(t===`open-world`){let e=n?.dataset.world||``;q.onOpenWorldInfo?.(e)}else{if(t===`chats`||t===`detail`)return void rd(e,{tab:`chats`});if(t===`open`)return void _T(e,null);if(j().clickAction===`detail`)return void rd(e,{tab:`chats`});_T(e,null)}}function ST(e,t=m()){let n=String(e??``).trim();if(!n||!t||!Array.isArray(t.tags))return null;let r=t.tags.find(e=>e?.name?.toLowerCase()===n.toLowerCase());if(r)return{tag:r,created:!1};let i={id:typeof t.uuidv4==`function`?t.uuidv4():`tag-${Date.now()}-${Math.random().toString(36).slice(2,6)}`,name:n,folder_type:`NONE`,filter_state:`UNDEFINED`,sort_order:Math.max(0,...t.tags.map(e=>Number(e?.sort_order)||0))+1,is_hidden_on_character_card:!1,color:``,color2:``,create_date:Date.now()};return t.tags.push(i),t.saveSettingsDebounced?.(),{tag:i,created:!0}}async function CT({attachToChar:e=null,attachToChars:t=null}={}){let n=m();if(!n)return;let r=Array.isArray(t)?t.filter(Boolean):e?[e]:[],i=r.length>1?`为选中的 ${r.length} 张角色卡新建并添加标签：`:r.length===1?`为「${r[0].name}」新建并添加标签：`:`输入新标签名称：`,a=``;if(typeof n.callGenericPopup==`function`&&n.POPUP_TYPE){let e=await n.callGenericPopup(i,n.POPUP_TYPE.INPUT,``,{okButton:r.length>0?`创建并添加`:`创建`,cancelButton:`取消`});a=typeof e==`string`?e.trim():``}else a=String(window.prompt(i)??``).trim();if(!a)return;let o=ST(a,n);o?.tag&&(r.length>0?await uE([o.tag],r):(q.filter=`all`,q.selectedFilterTags.clear(),q.selectedFilterTags.add(o.tag.name),gT()))}async function wT(e,t=`确认删除`){let n=m();return typeof n?.callGenericPopup==`function`&&n.POPUP_TYPE?!!await n.callGenericPopup(e,n.POPUP_TYPE.CONFIRM,``,{okButton:t,cancelButton:`取消`}):window.confirm(e)}function TT(e){let t=m();if(!t||!Array.isArray(t.tags))return 0;let n=new Set;for(let e of t.tags)e?.id&&oe(e.name)&&n.add(e.id);let r=new Set((e??[]).filter(e=>e&&!n.has(e)));if(r.size===0)return 0;let i=new Set;for(let e of t.tags)e?.id&&r.has(e.id)&&e.name&&i.add(e.name);for(let e of Object.keys(t.tagMap??{}))Array.isArray(t.tagMap[e])&&(t.tagMap[e]=t.tagMap[e].filter(e=>!r.has(e)));let a=0;for(let e=t.tags.length-1;e>=0;e--)r.has(t.tags[e]?.id)&&(t.tags.splice(e,1),a+=1);for(let e of r){q.tagMgrSelected.delete(e),q.selectedTagIds.delete(e),q.tagMgrColorId===e&&(q.tagMgrColorId=null);try{document.querySelectorAll(`.tag[id="${CSS.escape(e)}"]`).forEach(e=>e.remove())}catch{}}if(q.selectedFilterTags.size>0)for(let e of i)q.selectedFilterTags.delete(e);let o=nr(`hiddenTags`),s=o.filter(e=>!i.has(e));return s.length!==o.length&&ir(`hiddenTags`,s),t.saveSettingsDebounced?.(),gT(),q.tagMgrOpen&&xD(),a}function ET(e){let t=m();if(!t?.tagMap||!e)return 0;let n=0;for(let r of Object.keys(t.tagMap)){let i=t.tagMap[r];Array.isArray(i)&&i.includes(e)&&(t.tagMap[r]=i.filter(t=>t!==e),n+=1)}return t.saveSettingsDebounced?.(),gT(),q.tagMgrOpen&&xD(),n}async function eE(e){let t=(m()?.tags??[]).find(t=>t?.id===e);t&&(oe(t.name)?J(`info`,`自动备份标签不可删除`):await wT(`确定删除标签「${t.name}」吗？
仅移除此标签及角色卡上的标记，不会删除任何角色卡。`,`删除标签`)&&TT([e])>0&&J(`success`,`已删除标签「${t.name}」`))}function tE(){let e=q.els;if(!e)return;e.shelf.classList.toggle(`is-char-selecting`,q.charSelectMode),fT();let t=e.grid.querySelectorAll(`[data-idx]`);for(let e of t){let t=e.dataset.avatar||``,n=q.charSelectMode&&!!t&&q.selectedCharAvatars.has(t);e.classList.toggle(`is-selected`,n);let r=e.querySelector(`.st-sel-chk`);r&&r.classList.contains(`is-checked`)!==n&&(r.classList.toggle(`is-checked`,n),r.innerHTML=n?`<i class="fa-solid fa-check"></i>`:``)}hT(),aw()}function nE(e=null){q.charSelectMode=!0,e&&(q.selectedCharAvatars.add(e),q.lastSelectedCharAvatar=e),tE()}function rE(){(q.charSelectMode||q.selectedCharAvatars.size!==0)&&(q.charSelectMode=!1,q.selectedCharAvatars.clear(),q.lastSelectedCharAvatar=null,bE(),EE(),dD(),tE())}function iE(e,{shiftKey:t=!1}={}){if(e){if(q.charSelectMode||(q.charSelectMode=!0),t&&q.lastSelectedCharAvatar&&q.lastSelectedCharAvatar!==e){let t=q.lastVisibleRows.length>0?q.lastVisibleRows:EC(),n=t.findIndex(e=>e.ch?.avatar===q.lastSelectedCharAvatar),r=t.findIndex(t=>t.ch?.avatar===e);if(n>=0&&r>=0){let[i,a]=n<r?[n,r]:[r,n],o=!q.selectedCharAvatars.has(e);for(let e=i;e<=a;e++){let n=t[e]?.ch?.avatar;n&&(o?q.selectedCharAvatars.add(n):q.selectedCharAvatars.delete(n))}q.lastSelectedCharAvatar=e,tE();return}}q.selectedCharAvatars.has(e)?q.selectedCharAvatars.delete(e):q.selectedCharAvatars.add(e),q.lastSelectedCharAvatar=e,tE()}}function aE(e=null){q.tagSelectMode=!0,q.tagBatchColorOpen=!1,e&&(q.selectedTagIds.add(e),q.lastSelectedTagId=e),iw()}function oE(){(q.tagSelectMode||q.selectedTagIds.size!==0)&&(q.tagSelectMode=!1,q.selectedTagIds.clear(),q.lastSelectedTagId=null,q.tagBatchColorOpen=!1,iw())}function sE(e,{shiftKey:t=!1}={}){if(e){if(q.tagSelectMode||(q.tagSelectMode=!0),t&&q.lastSelectedTagId&&q.lastSelectedTagId!==e){let t=_C().tagList,n=t.findIndex(e=>e.id===q.lastSelectedTagId),r=t.findIndex(t=>t.id===e);if(n>=0&&r>=0){let[i,a]=n<r?[n,r]:[r,n],o=!q.selectedTagIds.has(e);for(let e=i;e<=a;e++)o?q.selectedTagIds.add(t[e].id):q.selectedTagIds.delete(t[e].id);q.lastSelectedTagId=e,iw();return}}q.selectedTagIds.has(e)?q.selectedTagIds.delete(e):q.selectedTagIds.add(e),q.lastSelectedTagId=e,iw()}}function cE(e,{selector:t,ignoreSelector:n=`button, input, a, label`,onTrigger:r}){let i=0,a=null,o=0,s=0,c=null,l=0,u=()=>{i&&(window.clearTimeout(i),i=0),a=null,c=null};e.addEventListener(`pointerdown`,e=>{if(e.pointerType===`mouse`&&e.button!==0||n&&e.target.closest(n))return;let d=e.target.closest(t);d&&(u(),a=e.pointerId,o=e.clientX,s=e.clientY,c=d,i=window.setTimeout(()=>{let e=c;if(u(),e&&e.isConnected){l=Date.now();try{navigator.vibrate?.(16)}catch{}r(e)}},bS))}),e.addEventListener(`pointermove`,e=>{i&&e.pointerId===a&&Math.hypot(e.clientX-o,e.clientY-s)>xS&&u()},{passive:!0}),e.addEventListener(`pointerup`,u),e.addEventListener(`pointercancel`,u),e.addEventListener(`dragstart`,u),e.addEventListener(`contextmenu`,e=>{Date.now()-l<700&&e.preventDefault()})}function lE(e){let t=document.createElement(`div`);return t.className=`st-drag-ghost`,t.textContent=e,document.body.appendChild(t),window.setTimeout(()=>t.remove(),0),t}async function uE(e,t){let n=m(),r=(e??[]).filter(e=>e?.id),i=(t??[]).filter(e=>e?.avatar);if(!n||r.length===0||i.length===0)return;n.tagMap=n.tagMap||{};let a=0,o=0;for(let e=0;e<i.length;e++){let t=i[e].avatar,s=Array.isArray(n.tagMap[t])?n.tagMap[t]:[],c=null;for(let e=0;e<r.length;e++){let t=r[e].id;(c??s).includes(t)||(c||(c=[...s]),c.push(t),a+=1)}c&&(n.tagMap[t]=c,o+=1)}a===0?J(`info`,i.length===1&&r.length===1?`「${i[0].name}」已有标签「${r[0].name}」`:`选中的角色卡均已拥有这些标签`):(n.saveSettingsDebounced?.(),i.length===1&&r.length===1?J(`success`,`已为「${i[0].name}」添加标签「${r[0].name}」`):r.length===1?J(`success`,`已为 ${o} 张角色卡添加标签「${r[0].name}」`):J(`success`,`已为 ${o} 张角色卡批量添加 ${r.length} 个标签`),gT(),q.tagMgrOpen&&xD())}function dE(e,t){let n=m();if(!n?.tagMap||!e?.id)return 0;let r=(t??[]).filter(e=>e?.avatar),i=0;for(let t of r){let r=n.tagMap[t.avatar];Array.isArray(r)&&r.includes(e.id)&&(n.tagMap[t.avatar]=r.filter(t=>t!==e.id),i+=1)}return i>0?(n.saveSettingsDebounced?.(),J(`success`,`已将 ${i} 张角色卡移出标签「${e.name}」`),gT(),q.tagMgrOpen&&xD()):J(`info`,`选中的角色卡均不在此标签中`),i}async function fE(e,t=!0){let n=m(),r=(e??[]).filter(e=>e?.avatar);if(!n||r.length===0)return;let i=r.filter(e=>C(e)!==!!t);if(i.length===0){J(`info`,t?`选中的角色卡均已在收藏夹中`:`选中的角色卡均未收藏`);return}let a=0,o=typeof n.getRequestHeaders==`function`?n.getRequestHeaders():{"Content-Type":`application/json`},s=0,c=Math.min(4,i.length);await Promise.all(Array.from({length:c},async()=>{for(;s<i.length;){let e=i[s++];try{if(!(await fetch(`/api/characters/merge-attributes`,{method:`POST`,headers:o,body:JSON.stringify({avatar:e.avatar,fav:!!t,data:{extensions:{fav:!!t}}})})).ok)continue;e.fav=!!t,e.data?.extensions&&(e.data.extensions.fav=!!t),a+=1}catch{}}})),a>0?(J(`success`,a===1&&r.length===1?t?`已将「${i[0].name}」加入收藏`:`已取消收藏「${i[0].name}」`:t?`已将 ${a} 张角色卡加入收藏`:`已取消收藏 ${a} 张角色卡`),gT()):J(`error`,t?`批量加入收藏失败`:`批量取消收藏失败`)}function pE(e,t){let n=m();if(!n||!Array.isArray(n.tags))return 0;let r=new Set((e??[]).filter(Boolean)),i=0;for(let e of n.tags)e?.id&&r.has(e.id)&&(e.color=String(t??``).trim(),i+=1);return i>0&&(n.saveSettingsDebounced?.(),gT(),q.tagMgrOpen&&xD()),i}function mE(e){let t=m();if(!t?.tagMap)return 0;let n=new Set((e??[]).filter(Boolean));if(n.size===0)return 0;let r=0;for(let e of Object.keys(t.tagMap)){let i=t.tagMap[e];if(!Array.isArray(i))continue;let a=i.filter(e=>!n.has(e));a.length!==i.length&&(t.tagMap[e]=a,r+=1)}return t.saveSettingsDebounced?.(),gT(),q.tagMgrOpen&&xD(),r}async function hE(e){let t=m();if(!t||!Array.isArray(t.tags))return;let n=t.tags.filter(t=>t?.id&&e.includes(t.id));if(n.length<2)return;let r=n[0].name,i=``,a=`将选中的 ${n.length} 个标签合并为一个标签，请输入合并后的名称：`;if(typeof t.callGenericPopup==`function`&&t.POPUP_TYPE){let e=await t.callGenericPopup(a,t.POPUP_TYPE.INPUT,r,{okButton:`确认合并`,cancelButton:`取消`});i=typeof e==`string`?e.trim():``}else i=String(window.prompt(a,r)??``).trim();if(!i)return;let o=t.tags.find(e=>e?.name?.toLowerCase()===i.toLowerCase());o||(o=n[0],o.name=i);let s=new Set(n.map(e=>e.id).filter(e=>e!==o.id));t.tagMap=t.tagMap||{};for(let e of Object.keys(t.tagMap)){let n=t.tagMap[e];if(!Array.isArray(n)||!n.some(e=>s.has(e)))continue;let r=n.filter(e=>!s.has(e));r.includes(o.id)||r.push(o.id),t.tagMap[e]=r}for(let e=t.tags.length-1;e>=0;e--)s.has(t.tags[e]?.id)&&t.tags.splice(e,1);if(q.selectedTagIds.clear(),q.selectedTagIds.add(o.id),q.selectedFilterTags.size>0){let e=!1;for(let t of n)q.selectedFilterTags.delete(t.name)&&(e=!0);e&&q.selectedFilterTags.add(o.name)}let c=nr(`hiddenTags`),l=new Set(n.map(e=>e.name));if(c.some(e=>l.has(e))){let e=c.filter(e=>!l.has(e));c.includes(o.name)&&!e.includes(o.name)&&e.push(o.name),ir(`hiddenTags`,e)}t.saveSettingsDebounced?.(),J(`success`,`已将 ${n.length} 个标签合并为「${o.name}」`),gT(),q.tagMgrOpen&&xD()}function gE(e,t,n=`before`){let r=m();if(!r||!Array.isArray(r.tags))return!1;let i=new Set((e??[]).filter(Boolean));if(i.size===0||!t||i.has(t))return!1;let a=ee(iC(),r).map(e=>e.id),o=a.filter(e=>i.has(e));if(o.length===0)return!1;let s=a.filter(e=>!i.has(e)),c=s.indexOf(t);if(c<0)return!1;s.splice(n===`after`?c+1:c,0,...o);let l=new Map(s.map((e,t)=>[e,t+1]));for(let e of r.tags)e?.id&&l.has(e.id)&&(e.sort_order=l.get(e.id));return r.saveSettingsDebounced?.(),iw(),!0}function _E(){let e=q.draggingCharAvatars.length>0;q.draggingCharAvatars=[],document.body.classList.remove(`st-dragging-card`),q.els?.shelf?.querySelectorAll(`.is-dragging`).forEach(e=>e.classList.remove(`is-dragging`)),q.els?.shelf?.querySelectorAll(`.is-drop-over`).forEach(e=>e.classList.remove(`is-drop-over`)),e&&(iw(),hT())}function vE(){let e=q.draggingTagIds.length>0;q.draggingTagIds=[],document.body.classList.remove(`st-dragging-tag`),q.els?.shelf?.querySelectorAll(`.is-dragging, .is-drop-over, .is-drop-before, .is-drop-after, .is-tag-drop-target`).forEach(e=>e.classList.remove(`is-dragging`,`is-drop-over`,`is-drop-before`,`is-drop-after`,`is-tag-drop-target`)),e&&aw()}function yE(){if(nw().length===0)return;q.batchTagEl||CE(),q.batchTagOpen=!0,q.batchTagQuery=``,q.batchTagChanges.clear();let e=q.batchTagEl.querySelector(`.st-bt-search`);e&&(e.value=``),q.batchTagEl.classList.add(`is-open`),q.batchTagEl.setAttribute(`aria-hidden`,`false`),SE()}function bE(){q.batchTagEl&&(q.batchTagOpen=!1,q.batchTagChanges.clear(),q.batchTagEl.classList.remove(`is-open`),q.batchTagEl.setAttribute(`aria-hidden`,`true`))}function xE(e,t,n){let r=0;for(let i of t){let t=n?.tagMap?.[i.avatar];Array.isArray(t)&&t.includes(e)&&(r+=1)}return r===0?{state:`none`,count:r}:r===t.length?{state:`all`,count:r}:{state:`partial`,count:r}}function SE(){let e=q.batchTagEl;if(!e||!q.batchTagOpen)return;let t=m(),n=_C(),r=nw(n),i=n.tagList,a=q.batchTagQuery.trim().toLowerCase(),o=a?i.filter(e=>e.name.toLowerCase().includes(a)):i,s=new Map,l=t?.tagMap;if(l&&typeof l==`object`)for(let e=0;e<r.length;e++){let t=l[r[e].avatar];if(Array.isArray(t))for(let e=0;e<t.length;e++){let n=t[e];s.set(n,(s.get(n)??0)+1)}}let u=e.querySelector(`.st-bt-sub`);u&&(u.textContent=`已选 ${r.length} 张角色卡`);let d=e.querySelector(`[data-bt="apply"]`);if(d){let e=q.batchTagChanges.size;d.disabled=e===0,d.textContent=e>0?`应用更改（${e} 项）`:`应用更改`}let f=e.querySelector(`.st-bt-list`);f&&(f.innerHTML=o.length===0?`<div class="st-tm-empty">${i.length===0?`还没有标签，在上方新建并自动勾选。`:`没有匹配的标签。`}</div>`:o.map(e=>{let t=s.get(e.id)??0,n=t===0?`none`:t===r.length?`all`:`partial`,i=q.batchTagChanges.get(e.id)||null,a=i===`add`?`all`:i===`remove`?`none`:n,o=i===`add`?`<span class="st-bt-diff is-add">+ 批量添加</span>`:i===`remove`?`<span class="st-bt-diff is-rm">- 批量移除</span>`:n===`partial`?`<span class="st-bt-diff is-mix">${t}/${r.length} 已有</span>`:n===`all`?`<span class="st-bt-diff is-done">全部已有</span>`:``;return`
                <button type="button" class="st-bt-row${a===`all`?` is-all`:a===`partial`?` is-partial`:``}" data-bt-tag="${c(e.id)}">
                    <span class="st-bt-box">
                        ${a===`all`?`<i class="fa-solid fa-check"></i>`:a===`partial`?`<i class="fa-solid fa-minus"></i>`:``}
                    </span>
                    <span class="st-tag-dot"${e.color?` style="background:${c(e.color)}"`:``}></span>
                    <span class="st-bt-name">${c(e.name)}</span>
                    ${o}
                </button>`}).join(``))}function CE(){document.getElementById(sS)?.remove();let e=document.createElement(`div`);e.id=sS,e.className=`st-shell-root`,e.setAttribute(`aria-hidden`,`true`),e.innerHTML=`
        <div class="st-bt-card" role="dialog" aria-label="批量管理角色卡标签">
            <header class="st-tm-head">
                <div class="st-tm-title-wrap">
                    <i class="fa-solid fa-tags"></i>
                    <h3>批量设置标签</h3>
                    <span class="st-tm-total st-bt-sub">已选 0 张</span>
                </div>
                <button type="button" class="st-icon-btn" data-bt="close" title="关闭"><i class="fa-solid fa-xmark"></i></button>
            </header>
            <div class="st-tm-toolbar">
                <div class="st-tm-create-row">
                    <input type="text" class="st-tm-new-in st-bt-new-in" placeholder="输入新标签名，按回车创建…" autocomplete="off" spellcheck="false">
                    <button type="button" class="st-btn st-btn-primary st-btn-xs" data-bt="create">
                        <i class="fa-solid fa-plus"></i> 新建
                    </button>
                </div>
                <input type="search" class="st-tm-search st-bt-search" placeholder="筛选已有标签…" autocomplete="off" spellcheck="false">
            </div>
            <div class="st-bt-list"></div>
            <footer class="st-tm-foot">
                <span class="st-tm-foot-hint">点击标签切换添加或移除</span>
                <div class="st-bt-foot-ops">
                    <button type="button" class="st-btn st-btn-ghost" data-bt="close">取消</button>
                    <button type="button" class="st-btn st-btn-primary" data-bt="apply" disabled>应用更改</button>
                </div>
            </footer>
        </div>`,document.body.appendChild(e),q.batchTagEl=e;let t=e.querySelector(`.st-bt-new-in`),n=()=>{let e=String(t?.value??``).trim();if(!e)return;let n=ST(e);n?.tag&&(t.value=``,q.batchTagChanges.set(n.tag.id,`add`),iw(),SE())};t?.addEventListener(`keydown`,e=>{e.key===`Enter`&&(e.preventDefault(),n())});let r=e.querySelector(`.st-bt-search`);r?.addEventListener(`input`,()=>{q.batchTagQuery=r.value,SE()}),e.addEventListener(`click`,async t=>{if(t.target===e)return bE();let r=t.target.closest(`[data-bt]`)?.dataset.bt;if(r===`close`)return bE();if(r===`create`)return n();if(r===`apply`){let e=m(),t=nw();if(!e||t.length===0)return bE();e.tagMap=e.tagMap||{};let n=0,r=0;for(let[i,a]of q.batchTagChanges.entries())for(let o of t){let t=Array.isArray(e.tagMap[o.avatar])?e.tagMap[o.avatar]:[];a===`add`?t.includes(i)||(e.tagMap[o.avatar]=[...t,i],n+=1):a===`remove`&&t.includes(i)&&(e.tagMap[o.avatar]=t.filter(e=>e!==i),r+=1)}e.saveSettingsDebounced?.(),bE();let i=[];n>0&&i.push(`添加 ${n} 项`),r>0&&i.push(`移除 ${r} 项`),J(`success`,i.length>0?`标签已更新（${i.join(`，`)}）`:`标签无变更`),gT(),q.tagMgrOpen&&xD();return}let i=t.target.closest(`[data-bt-tag]`);if(i){let e=i.dataset.btTag,t=xE(e,nw(),m()),n=q.batchTagChanges.get(e)||null;n===`add`?t.state===`none`?q.batchTagChanges.delete(e):q.batchTagChanges.set(e,`remove`):n===`remove`?t.state===`all`?q.batchTagChanges.delete(e):q.batchTagChanges.set(e,`add`):t.state===`all`?q.batchTagChanges.set(e,`remove`):q.batchTagChanges.set(e,`add`),SE()}})}function wE(e){return String(e?.avatar??``).replace(/\.[^.]+$/,``)}async function TE(e){let t=[...new Set((e??[]).filter(Boolean))];if(t.length===0)return;q.batchDelEl||nD(),q.batchDelAvatars=t,q.batchDelOpen=!0,q.batchDelBusy=!1,q.batchDelWorlds=[];let n=iC(),r=new Set(t),i=n.filter(e=>e?.avatar&&r.has(e.avatar));if(i.length===0)return;let o=null;try{o=await a(()=>import(`/scripts/world-info.js`),[],import.meta.url)}catch{o=null}let s=Array.isArray(o?.world_names)?o.world_names:[],c=s.length>0?new Set(s):null,l=Array.isArray(o?.world_info?.charLore)?o.world_info.charLore:[],u=new Map;for(let e of l)e?.name&&Array.isArray(e.extraBooks)&&e.extraBooks.length>0&&u.set(e.name,e.extraBooks);let d=new Set,f=[];for(let e of i){let t=String(e?.data?.extensions?.world??``).trim();t&&!d.has(t)&&(!c||c.has(t))&&(d.add(t),f.push(t));let n=wE(e),r=u.get(n);if(r)for(let e of r){let t=String(e??``).trim();t&&!d.has(t)&&(!c||c.has(t))&&(d.add(t),f.push(t))}}let p=new Map;if(d.size>0)for(let e=0;e<n.length;e++){let t=n[e];if(!t?.avatar||r.has(t.avatar))continue;let i=t.name||t.avatar,a=String(t?.data?.extensions?.world??``).trim();a&&d.has(a)&&(p.has(a)||p.set(a,[]),p.get(a).push(i));let o=wE(t),s=u.get(o);if(s)for(let e=0;e<s.length;e++){let t=String(s[e]??``).trim();t&&t!==a&&d.has(t)&&(p.has(t)||p.set(t,[]),p.get(t).push(i))}}q.batchDelWorlds=f.map(e=>({name:e,sharedWith:p.get(e)??[]})),q.batchDelEl.classList.add(`is-open`),q.batchDelEl.setAttribute(`aria-hidden`,`false`),eD()}function EE(){q.batchDelEl&&!q.batchDelBusy&&(q.batchDelOpen=!1,q.batchDelAvatars=[],q.batchDelWorlds=[],q.batchDelEl.classList.remove(`is-open`),q.batchDelEl.setAttribute(`aria-hidden`,`true`))}function eD(){let e=q.batchDelEl;if(!e||!q.batchDelOpen)return;let t=new Set(q.batchDelAvatars),n=iC().filter(e=>e?.avatar&&t.has(e.avatar)),r=n.slice(0,8).map(e=>e.name||e.avatar),i=Math.max(0,n.length-r.length),a=q.batchDelWorlds.filter(e=>e.sharedWith.length===0);e.innerHTML=`
        <div class="st-bd-card" role="alertdialog" aria-label="批量删除角色卡">
            <div class="st-del-head">
                <span class="st-del-ico"><i class="fa-solid fa-triangle-exclamation"></i></span>
                <div class="st-del-head-txt">
                    <h4>确认批量删除 ${n.length} 张角色卡？</h4>
                    <p>此操作不可撤销。默认仅删除角色卡，<strong>聊天记录</strong>与<strong>关联世界书</strong>可按需勾选。</p>
                </div>
            </div>

            <div class="st-bd-preview">
                ${r.map(e=>`<span class="st-bd-pill">${c(e)}</span>`).join(``)}
                ${i>0?`<span class="st-bd-pill is-more">+ 其余 ${i} 张</span>`:``}
            </div>

            <div class="st-del-opts">
                <div class="st-del-group">
                    <div class="st-del-group-head">
                        <span><i class="fa-regular fa-comments"></i> 聊天记录</span>
                        <em>可选</em>
                    </div>
                    <label class="st-del-opt">
                        <input type="checkbox" name="bdel-chats">
                        <div>
                            <span class="st-del-opt-t">同步删除这 ${n.length} 个角色的全部聊天记录</span>
                            <span class="st-del-opt-s">不勾选则保留聊天记录</span>
                        </div>
                    </label>
                </div>

                <div class="st-del-group">
                    <div class="st-del-group-head">
                        <span><i class="fa-solid fa-book-atlas"></i> 关联世界书（${q.batchDelWorlds.length} 本）</span>
                        ${a.length>0?`<button type="button" class="st-bd-sel-exc" data-bd="select-exclusive">全选未共用 (${a.length})</button>`:q.batchDelWorlds.length>0?`<em>均与其他角色共用</em>`:`<em>无关联世界书</em>`}
                    </div>
                    ${q.batchDelWorlds.length>0?`<div class="st-bd-world-list">
                                   ${q.batchDelWorlds.map(e=>`
                                       <label class="st-del-opt">
                                           <input type="checkbox" name="bdel-world" value="${c(e.name)}" data-exclusive="${e.sharedWith.length===0?`1`:`0`}">
                                           <div>
                                               <span class="st-del-opt-t">同步删除世界书「${c(e.name)}」</span>
                                               ${e.sharedWith.length>0?`<span class="st-del-opt-warn"><i class="fa-solid fa-circle-exclamation"></i> 另有 ${e.sharedWith.length} 张角色卡（${c(e.sharedWith.slice(0,2).join(`、`))}${e.sharedWith.length>2?` 等`:``}）也在使用</span>`:`<span class="st-del-opt-s">仅所选角色使用 · 不勾选则保留</span>`}
                                           </div>
                                       </label>`).join(``)}
                               </div>`:`<div class="st-del-note">所选角色卡未绑定独立世界书。</div>`}
                </div>
            </div>

            <div class="st-del-acts">
                <span class="st-bd-progress"></span>
                <button type="button" class="st-btn st-btn-ghost" data-bd="cancel">取消</button>
                <button type="button" class="st-btn st-btn-danger" data-bd="confirm">
                    <i class="fa-solid fa-trash-can"></i> 确认删除 ${n.length} 张角色卡
                </button>
            </div>
        </div>`}async function tD(){let e=q.batchDelEl;if(!e||q.batchDelBusy)return;let t=[...q.batchDelAvatars];if(t.length===0)return EE();let n=!!e.querySelector(`input[name="bdel-chats"]`)?.checked,r=[...e.querySelectorAll(`input[name="bdel-world"]:checked`)].map(e=>e.value).filter(Boolean);q.batchDelBusy=!0;let i=e.querySelector(`[data-bd="confirm"]`),a=e.querySelector(`[data-bd="cancel"]`),o=e.querySelector(`.st-bd-progress`);i&&(i.disabled=!0),a&&(a.disabled=!0);let s=0,c=0,l=[];try{let{deleted:e,failed:i}=await O(t,{deleteChats:n,onProgress:(e,t)=>{o&&(o.textContent=`正在删除角色 ${e+1} / ${t}…`)}});s=e.length,c=i.length;for(let t of e)q.selectedCharAvatars.delete(t);if(i.length>0&&rC(`批量删除部分失败:`,i),r.length>0)try{let e=await ff(r,{onProgress:(e,t)=>{o&&(o.textContent=`正在清理世界书 ${e+1} / ${t}…`)}});l.push(...e.deleted),e.failed.length>0&&rC(`删除世界书部分失败:`,e.failed),e.syncError&&rC(`删除世界书后同步失败:`,e.syncError)}catch(e){rC(`删除世界书异常:`,e)}let a=[`已删除 ${s} 张角色卡`];n&&a.push(`已删聊天记录`),l.length>0&&a.push(`已删 ${l.length} 本世界书`),c>0&&a.push(`${c} 张失败`),J(c>0?`warning`:`success`,a.join(` · `))}catch(e){J(`error`,`批量删除失败：${e.message}`)}finally{q.batchDelBusy=!1,EE(),q.selectedCharAvatars.size===0&&(q.charSelectMode=!1),gT()}}function nD(){document.getElementById(cS)?.remove();let e=document.createElement(`div`);e.id=cS,e.className=`st-shell-root`,e.setAttribute(`aria-hidden`,`true`),document.body.appendChild(e),q.batchDelEl=e,e.addEventListener(`click`,t=>{if(t.target===e)return EE();let n=t.target.closest(`[data-bd]`)?.dataset.bd;if(n===`cancel`)return EE();if(n===`confirm`)return void tD();if(n===`select-exclusive`){let t=[...e.querySelectorAll(`input[name="bdel-world"][data-exclusive="1"]`)],n=t.length>0&&t.every(e=>e.checked);for(let e of t)e.checked=!n}})}function rD(e){let t=e?.data?.character_book??e?.character_book;if(!t||typeof t!=`object`||!t.entries)return null;let n=Array.isArray(t.entries)?t.entries.length:typeof t.entries==`object`?Object.keys(t.entries).length:0;return n<=0?null:{book:t,entryCount:n,rawName:String(t.name??``).trim()}}function iD(e,t=null){let n=new Set,r=e?.world_info?.charLore;if(!Array.isArray(r))return n;for(let e of r)e?.name&&Array.isArray(e.extraBooks)&&e.extraBooks.some(e=>{let n=String(e??``).trim();return n?!t||t.has(n):!1})&&n.add(String(e.name));return n}function aD(e,t,n){let r=String(e?.data?.extensions?.world??``).trim();if(r!==``)return!n||n.has(r)?{status:`bound`,primary:r}:{status:`dangling`,primary:r};let i=String(e?.avatar??``).replace(/\.[^.]+$/,``);return i&&t.has(i)?{status:`bound`,primary:``}:{status:`unbound`,primary:``}}async function oD(e,t){try{let n=await fetch(`/api/characters/get`,{method:`POST`,headers:t,body:JSON.stringify({avatar_url:e})});return n.ok?await n.json():null}catch{return null}}function sD(e,t){let n=String(e??``).trim()||`内嵌世界书`;if(!t.has(n.toLowerCase()))return t.add(n.toLowerCase()),{targetName:n,renamed:!1};let r=n.replace(/\s*\(\d+\)$/,``)||n;for(let e=1;e<1e5;e++){let n=`${r} (${e})`;if(!t.has(n.toLowerCase()))return t.add(n.toLowerCase()),{targetName:n,renamed:!0}}let i=`${r} (${Date.now()})`;return t.add(i.toLowerCase()),{targetName:i,renamed:!0}}function cD(e,t){let n=q.batchLoreEl;if(!n||!q.batchLoreOpen)return;let r=t>0?Math.min(100,Math.round(e/t*100)):0,i=n.querySelector(`.st-bl-scan-num`),a=n.querySelector(`.st-bl-prog-fill`);i&&a?(i.textContent=`${e} / ${t}`,a.style.width=`${r}%`):n.innerHTML=`
        <div class="st-bl-card" role="dialog" aria-label="绑定内嵌世界书">
            <header class="st-tm-head">
                <div class="st-tm-title-wrap">
                    <i class="fa-solid fa-book-bookmark"></i>
                    <h3>绑定内嵌世界书</h3>
                </div>
                <button type="button" class="st-icon-btn" data-bl="cancel" title="取消">
                    <i class="fa-solid fa-xmark"></i>
                </button>
            </header>
            <div class="st-bl-loading is-scanning">
                <div class="st-bl-prog-row">
                    <span><i class="fa-solid fa-spinner fa-spin"></i> 正在扫描内嵌世界书…</span>
                    <span class="st-bl-scan-num">${e} / ${t}</span>
                </div>
                <div class="st-bl-prog-track"><span class="st-bl-prog-fill" style="width:${r}%"></span></div>
            </div>
            <footer class="st-tm-foot">
                <button type="button" class="st-btn st-btn-ghost" data-bl="cancel">取消</button>
            </footer>
        </div>`}async function lD(e){let t=++q.batchLoreScanSeq;q.batchLoreScanning=!0,q.batchLoreBookCache.clear();let n=null,r=null;try{await(n=await a(()=>import(`/scripts/world-info.js`),[],import.meta.url)).updateWorldInfoList?.(),Array.isArray(n.world_names)&&(r=new Set(n.world_names.map(e=>String(e??``))))}catch{r=n=null}if(t!==q.batchLoreScanSeq||!q.batchLoreOpen)return;let i=new Set((Array.isArray(n?.world_names)?n.world_names:[]).map(e=>String(e??``).trim().toLowerCase()).filter(Boolean)),o=iD(n,r),s=iC(),c=s;if(e===`selected`&&q.batchLoreSourceAvatars instanceof Set)c=s.filter(e=>e?.avatar&&q.batchLoreSourceAvatars.has(e.avatar));else if(e===`visible`){let e=new Set(q.lastVisibleAvatars);c=s.filter(t=>t?.avatar&&e.has(t.avatar))}let l=[],u=0;for(let e=0;e<c.length;e++){let t=c[e];if(!t?.avatar)continue;let n=aD(t,o,r);n.status===`bound`?u+=1:l.push({ch:t,danglingWorld:n.status===`dangling`?n.primary:``})}let d=l.filter(e=>!!e.ch.shallow),f=new Map;if(d.length>0){let e=m(),n=typeof e?.getRequestHeaders==`function`?e.getRequestHeaders():{"Content-Type":`application/json`},r=0,i=0,a=0;if(cD(0,d.length),await Promise.all(Array.from({length:Math.min(6,d.length)},async()=>{for(;i<d.length;){if(t!==q.batchLoreScanSeq||!q.batchLoreOpen)return;let e=d[i++],o=await oD(e.ch.avatar,n);if(t!==q.batchLoreScanSeq||!q.batchLoreOpen)return;let s=o?rD(o):null;f.set(e.ch.avatar,s),r+=1;let c=performance.now();(r===d.length||c-a>=80)&&(a=c,cD(r,d.length))}})),t!==q.batchLoreScanSeq||!q.batchLoreOpen)return}let p=[],h=0;for(let e=0;e<l.length;e++){let{ch:t,danglingWorld:n}=l[e],r=t.shallow?f.get(t.avatar):rD(t);if(!r)continue;let{targetName:a,renamed:o}=sD(r.rawName||`${t.name||`角色`} 内嵌世界书`,i);n&&(h+=1),p.push({avatar:t.avatar,name:String(t.name||t.avatar),entryCount:r.entryCount,rawName:r.rawName,targetName:a,renamed:o,danglingWorld:n}),p.length<=80&&r.book&&q.batchLoreBookCache.set(t.avatar,r.book)}q.batchLoreScanning=!1,q.batchLoreScope=e,q.batchLoreIncludeDangling=!0,q.batchLoreItems=p,q.batchLoreSelected=new Set(p.map(e=>e.avatar)),q.batchLoreSkippedBound=u,q.batchLoreDanglingCount=h,q.batchLoreTotalScanned=c.length,q.batchLoreRenderLimit=120}async function uD({scope:e=`all`,avatars:t=null,onDone:n=null}={}){if(q.batchLoreBusy)return;q.batchLoreEl||vD(),q.batchLoreSourceAvatars=Array.isArray(t)&&t.length>0?new Set(t):null,q.batchLoreOnDone=typeof n==`function`?n:null;let r=q.batchLoreSourceAvatars?`selected`:e;q.batchLoreQuery=``,q.batchLoreCancel=!1,q.batchLoreOpen=!0,q.batchLoreEl.classList.add(`is-open`),q.batchLoreEl.setAttribute(`aria-hidden`,`false`),q.batchLoreEl.innerHTML=`
        <div class="st-bl-card" role="dialog" aria-label="绑定内嵌世界书">
            <div class="st-bl-loading"><i class="fa-solid fa-spinner fa-spin"></i> 正在扫描角色卡内嵌世界书…</div>
        </div>`,await lD(r),q.batchLoreOpen&&!q.batchLoreScanning&&gD()}function dD(){q.batchLoreEl&&!q.batchLoreBusy&&(q.batchLoreScanSeq+=1,q.batchLoreScanning=!1,q.batchLoreOpen=!1,q.batchLoreCancel=!1,q.batchLoreItems=[],q.batchLoreBookCache.clear(),q.batchLoreSelected.clear(),q.batchLoreSourceAvatars=null,q.batchLoreOnDone=null,q.batchLoreQuery=``,q.batchLoreEl.classList.remove(`is-open`),q.batchLoreEl.setAttribute(`aria-hidden`,`true`))}function fD(){return q.batchLoreIncludeDangling?q.batchLoreItems:q.batchLoreItems.filter(e=>!e.danglingWorld)}function pD(){let e=fD(),t=q.batchLoreQuery.trim().toLowerCase();return t?e.filter(e=>e.name.toLowerCase().includes(t)||e.targetName.toLowerCase().includes(t)):e}function mD(){let e=q.batchLoreEl;if(!e||!q.batchLoreOpen)return;let t=fD(),n=pD(),r=t.filter(e=>q.batchLoreSelected.has(e.avatar)).length,i=n.length>0&&n.every(e=>q.batchLoreSelected.has(e.avatar)),a=e.querySelector(`[data-bl="toggle-all"]`);a instanceof HTMLInputElement&&(a.checked=i,a.disabled=n.length===0||q.batchLoreBusy);let o=e.querySelector(`.st-bl-sel-stat`);o&&(o.textContent=`已选 ${r} / ${t.length}`);let s=e.querySelector(`[data-bl="confirm"]`);s instanceof HTMLButtonElement&&!q.batchLoreBusy&&(s.disabled=r===0,s.innerHTML=`<i class="fa-solid fa-link"></i> ${r>0?`绑定选中（${r}）`:`开始绑定`}`)}function hD(){let e=q.batchLoreEl?.querySelector(`.st-bl-list`);if(!e)return;let t=fD(),n=pD();if(n.length===0){e.innerHTML=`<div class="st-bl-empty">${c(t.length===0?q.batchLoreSkippedBound>0?`所有携带内嵌世界书的角色卡均已绑定，无需处理。`:q.batchLoreDanglingCount>0&&!q.batchLoreIncludeDangling?`暂无未绑定的角色卡；勾选「含失效绑定」可修复已丢失的世界书绑定。`:`没有需要绑定内嵌世界书的角色卡。`:`没有匹配的角色卡或世界书。`)}</div>`,mD();return}let r=q.batchLoreRenderLimit,i=n.slice(0,r),a=n.length-i.length,o=i.map(e=>{let t=q.batchLoreSelected.has(e.avatar),n=e.danglingWorld?`绑定已失效 · ${e.entryCount} 条`:`${e.entryCount} 条`,r=e.renamed?`已有同名世界书，将保存为「${e.targetName}」`:`将导入并绑定「${e.targetName}」`;return`
                <label class="st-bl-row${t?` is-checked`:``}">
                    <input type="checkbox" class="st-bl-chk" data-bl-avatar="${c(e.avatar)}"${t?` checked`:``}${q.batchLoreBusy?` disabled`:``}>
                    <div class="st-bl-row-info">
                        <div class="st-bl-row-top">
                            <span class="st-bl-char">${c(e.name)}</span>
                            <span class="st-bl-meta">${c(n)}</span>
                        </div>
                        <div class="st-bl-target" title="${c(r)}">
                            <i class="fa-solid fa-book-open"></i>
                            <span>${c(e.targetName)}</span>
                        </div>
                    </div>
                </label>`}).join(``);a>0&&(o+=`<button type="button" class="st-btn st-btn-ghost st-btn-xs st-bl-more-btn" data-bl="show-more">展开更多（还有 ${a} 张）</button>`),e.innerHTML=o,mD()}function gD(){let e=q.batchLoreEl;if(!e||!q.batchLoreOpen)return;let t=fD(),n=q.batchLoreItems.length,r=t.filter(e=>q.batchLoreSelected.has(e.avatar)).length,i=!q.batchLoreSourceAvatars&&(q.filter!==`all`||q.onlyFav||q.selectedFilterTags.size>0||!!q.query.trim()),a=[`为未绑定的角色卡导入内置世界书，已有绑定保持不变`];q.batchLoreSkippedBound>0&&a.push(`已跳过 ${q.batchLoreSkippedBound} 张`),e.innerHTML=`
        <div class="st-bl-card" role="dialog" aria-label="绑定内嵌世界书">
            <header class="st-tm-head">
                <div class="st-tm-title-wrap">
                    <i class="fa-solid fa-book-bookmark"></i>
                    <h3>绑定内嵌世界书</h3>
                    <span class="st-tm-total">${t.length} 张</span>
                </div>
                <button type="button" class="st-icon-btn" data-bl="cancel" title="关闭"${q.batchLoreBusy?` disabled`:``}>
                    <i class="fa-solid fa-xmark"></i>
                </button>
            </header>

            <div class="st-bl-top">
                <div class="st-bl-meta-row">
                    <p class="st-bl-desc">${c(a.join(` · `))}</p>
                    ${i?`<div class="st-bl-scope-seg">
                                   <button type="button" class="${q.batchLoreScope===`all`?`is-active`:``}" data-bl-scope="all"${q.batchLoreBusy?` disabled`:``}>全部</button>
                                   <button type="button" class="${q.batchLoreScope===`visible`?`is-active`:``}" data-bl-scope="visible"${q.batchLoreBusy?` disabled`:``}>当前筛选</button>
                               </div>`:``}
                </div>
                ${n>8?`<input type="search" class="st-bl-search" placeholder="搜索角色卡或世界书…" value="${c(q.batchLoreQuery)}" autocomplete="off" spellcheck="false"${q.batchLoreBusy?` disabled`:``}>`:``}
                ${n>0?`<div class="st-bl-bar">
                               <div class="st-bl-bar-left">
                                   <label class="st-bl-all-chk">
                                       <input type="checkbox" class="st-bl-chk" data-bl="toggle-all">
                                       <span>全选</span>
                                   </label>
                                   <span class="st-bl-sel-stat">已选 ${r} / ${t.length}</span>
                               </div>
                               ${q.batchLoreDanglingCount>0?`<label class="st-bl-all-chk st-bl-dangling-chk" title="原绑定世界书已被删除的角色卡">
                                              <input type="checkbox" class="st-bl-chk" data-bl="toggle-dangling"${q.batchLoreIncludeDangling?` checked`:``}${q.batchLoreBusy?` disabled`:``}>
                                              <span>含失效绑定 (${q.batchLoreDanglingCount})</span>
                                          </label>`:``}
                           </div>`:``}
            </div>

            <div class="st-bl-list"></div>

            <div class="st-bl-progress" hidden></div>

            <footer class="st-tm-foot">
                <button type="button" class="st-btn st-btn-ghost" data-bl="cancel">${q.batchLoreBusy?`停止剩余`:`取消`}</button>
                <button type="button" class="st-btn st-btn-primary" data-bl="confirm"${r===0||q.batchLoreBusy?` disabled`:``}>
                    <i class="fa-solid fa-link"></i> ${r>0?`绑定选中（${r}）`:`开始绑定`}
                </button>
            </footer>
        </div>`;let o=e.querySelector(`.st-bl-search`);o?.addEventListener(`input`,()=>{q.batchLoreQuery=o.value,q.batchLoreRenderLimit=120,hD()}),hD()}async function _D(){if(q.batchLoreBusy||!q.batchLoreOpen)return;let e=fD().filter(e=>q.batchLoreSelected.has(e.avatar));if(e.length===0)return;let t=m();if(!t)return;q.batchLoreBusy=!0,q.batchLoreCancel=!1;let n=q.batchLoreEl,r=n?.querySelector(`.st-bl-progress`),i=n?.querySelector(`[data-bl="confirm"]`),o=[...n?.querySelectorAll(`[data-bl="cancel"]`)??[]],s=n?.querySelector(`.st-tm-head [data-bl="cancel"]`),l=n?.querySelector(`.st-tm-foot [data-bl="cancel"]`);s instanceof HTMLButtonElement&&(s.disabled=!0),l instanceof HTMLButtonElement&&(l.textContent=`停止剩余`),i instanceof HTMLButtonElement&&(i.disabled=!0,i.innerHTML=`<i class="fa-solid fa-spinner fa-spin"></i> 正在绑定…`);for(let e of n?.querySelectorAll(`.st-bl-list input, .st-bl-bar input, [data-bl-scope]`)??[])(e instanceof HTMLInputElement||e instanceof HTMLButtonElement)&&(e.disabled=!0);let u=(e,t,n)=>{if(!r)return;let i=t>0?Math.min(100,Math.round(e/t*100)):0;r.hidden=!1,r.innerHTML=`
            <div class="st-bl-prog-row">
                <span class="st-bl-prog-txt"><i class="fa-solid fa-spinner fa-spin"></i> ${c(n)}</span>
                <span class="st-bl-prog-num">${e} / ${t}</span>
            </div>
            <div class="st-bl-prog-track"><span class="st-bl-prog-fill" style="width:${i}%"></span></div>`},d=0,f=0,p=[];try{let n=await a(()=>import(`/scripts/world-info.js`),[],import.meta.url),r=null;try{r=(await a(()=>import(`/scripts/util/AccountStorage.js`),[],import.meta.url))?.accountStorage??null}catch{r=null}let i=Array.isArray(n.world_names)?new Set(n.world_names.map(e=>String(e??``))):null,o=iD(n,i),s=new Map;for(let e of iC())e?.avatar&&s.set(e.avatar,e);let c=typeof t.getRequestHeaders==`function`?t.getRequestHeaders():{"Content-Type":`application/json`};for(let t=0;t<e.length&&!q.batchLoreCancel;t++){let a=e[t];u(t,e.length,`正在绑定「${a.name}」…`);let l=s.get(a.avatar);if(!l){p.push({name:a.name,error:`角色卡不存在`});continue}let m=aD(l,o,i);if(m.status===`bound`||m.status===`dangling`&&!q.batchLoreIncludeDangling){f+=1;continue}let h=q.batchLoreBookCache.get(l.avatar)??rD(l)?.book??null;if(q.batchLoreBookCache.delete(l.avatar),!h&&l.shallow){let e=await oD(l.avatar,c);h=e?rD(e)?.book??null:null}if(!h)f+=1;else try{let e=Array.isArray(h.entries)?h:{...h,entries:Object.values(h.entries)},t=typeof n.convertCharacterBook==`function`?n.convertCharacterBook(e):{entries:{}};if(typeof n.saveWorldInfo!=`function`)throw Error(`当前酒馆版本暂不支持保存世界书`);let o=await is(a.targetName,t,{wiMod:n,updateList:!1}),s=await fetch(`/api/characters/merge-attributes`,{method:`POST`,headers:c,body:JSON.stringify({avatar:l.avatar,data:{extensions:{world:o}}})});if(!s.ok)throw Error(`HTTP ${s.status}`);l.data=l.data||{},l.data.extensions=l.data.extensions||{},l.data.extensions.world=o,i?.add(o);try{r?.setItem?.(`AlertWI_${l.avatar}`,`true`)}catch{}d+=1}catch(e){console.warn(`[BetterTavern UI] 批量绑定内嵌世界书失败:`,a.name,e),p.push({name:a.name,error:e?.message||String(e)})}}u(e.length,e.length,`正在刷新世界书列表…`);try{await n.updateWorldInfoList?.()}catch(e){console.warn(`[BetterTavern UI] 批量绑定后刷新世界书列表失败:`,e)}let l=[];d>0&&l.push(`已绑定 ${d} 张`),f>0&&l.push(`跳过 ${f} 张`),q.batchLoreCancel&&l.push(`已停止剩余任务`),p.length>0&&l.push(`失败 ${p.length} 张`),p.length>0?J(`warning`,`内嵌世界书绑定完成：${l.join(`，`)}`):d>0?J(`success`,`已为 ${d} 张角色卡导入并绑定内嵌世界书${q.batchLoreCancel?`（已停止剩余）`:``}`):J(`info`,l.join(`，`)||`没有需要更新的绑定`)}catch(e){J(`error`,`批量绑定内嵌世界书失败：${e?.message||e}`)}finally{q.batchLoreBusy=!1,q.batchLoreCancel=!1;for(let e of o)e instanceof HTMLButtonElement&&(e.disabled=!1);let e=q.batchLoreOnDone;dD(),hC(),gT();try{e?.()}catch{}}}function vD(){document.getElementById(lS)?.remove();let e=document.createElement(`div`);e.id=lS,e.className=`st-shell-root`,e.setAttribute(`aria-hidden`,`true`),document.body.appendChild(e),q.batchLoreEl=e,e.addEventListener(`change`,e=>{if(q.batchLoreBusy)return;let t=e.target;if(!(t instanceof HTMLInputElement))return;if(t.dataset.bl===`toggle-dangling`){q.batchLoreIncludeDangling=t.checked,q.batchLoreRenderLimit=120,gD();return}if(t.dataset.bl===`toggle-all`){let e=pD();if(t.checked)for(let t of e)q.batchLoreSelected.add(t.avatar);else for(let t of e)q.batchLoreSelected.delete(t.avatar);hD();return}let n=t.dataset.blAvatar;n&&(t.checked?q.batchLoreSelected.add(n):q.batchLoreSelected.delete(n),t.closest(`.st-bl-row`)?.classList.toggle(`is-checked`,t.checked),mD())}),e.addEventListener(`click`,async t=>{if(t.target===e){q.batchLoreBusy||dD();return}let n=t.target.closest(`[data-bl-scope]`);if(n&&!q.batchLoreBusy){let e=n.dataset.blScope;e&&e!==q.batchLoreScope&&(await lD(e),q.batchLoreOpen&&!q.batchLoreScanning&&gD());return}let r=t.target.closest(`[data-bl]`)?.dataset.bl;if(r===`cancel`){if(q.batchLoreBusy){q.batchLoreCancel=!0;let t=e.querySelector(`.st-tm-foot [data-bl="cancel"]`);t instanceof HTMLButtonElement&&(t.disabled=!0,t.textContent=`正在停止…`)}else dD()}else{if(r===`confirm`)return void _D();r===`show-more`&&(q.batchLoreRenderLimit+=120,hD())}})}function yD(){q.tagMgrEl||SD(),q.tagMgrOpen=!0,q.tagMgrQuery=``,q.tagMgrSelected.clear(),q.tagMgrColorId=null,q.tagMgrEl.classList.add(`is-open`),q.tagMgrEl.setAttribute(`aria-hidden`,`false`),xD()}function bD(){q.tagMgrEl&&(q.tagMgrOpen=!1,q.tagMgrColorId=null,q.tagMgrSelected.clear(),q.tagMgrEl.classList.remove(`is-open`),q.tagMgrEl.setAttribute(`aria-hidden`,`true`))}function xD(){let e=q.tagMgrEl;if(!e||!q.tagMgrOpen)return;let t=m(),n=ee(iC(),t),r=q.tagMgrQuery.trim().toLowerCase(),i=r?n.filter(e=>e.name.toLowerCase().includes(r)):n,a=n.filter(e=>e.count===0&&!oe(e.name)),o=i.filter(e=>!oe(e.name)),s=o.length>0&&o.every(e=>q.tagMgrSelected.has(e.id)),l=e.querySelector(`.st-tm-total`);l&&(l.textContent=`${n.length} 个`);let u=e.querySelector(`.st-tm-search-wrap`);u&&(u.hidden=n.length<6);let d=e.querySelector(`[data-tm="toggle-all"]`);d&&(d.checked=s,d.disabled=i.length===0);let f=e.querySelector(`[data-tm="clean-unused"]`);f&&(f.disabled=a.length===0,f.innerHTML=`<i class="fa-solid fa-broom"></i> 清理空标签（${a.length}）`);let p=e.querySelector(`[data-tm="delete-selected"]`);p&&(p.disabled=q.tagMgrSelected.size===0,p.innerHTML=`<i class="fa-solid fa-trash-can"></i> 批量删除（${q.tagMgrSelected.size}）`);let h=e.querySelector(`.st-tm-list`);if(!h)return;if(i.length===0){h.innerHTML=`<div class="st-tm-empty">${n.length===0?`还没有标签，在上方输入名称即可创建。`:`没有匹配的标签。`}</div>`;return}let g=xC();h.innerHTML=i.map(e=>{let t=oe(e.name),n=g.has(e.name),r=e.name.replace(/\u200B/g,``),i=!t&&q.tagMgrSelected.has(e.id),a=q.tagMgrColorId===e.id?`<div class="st-tm-palette">
                       ${tC.map(t=>`<button type="button" class="st-tm-swatch${e.color===t?` is-active`:``}" data-tm-set-color="${c(e.id)}" data-color="${t}" style="background:${t}" title="选择颜色"></button>`).join(``)}
                       <label class="st-tm-custom-color" title="自定义颜色">
                           <i class="fa-solid fa-eye-dropper"></i>
                           <input type="color" data-tm-color-pick="${c(e.id)}" value="${c(e.color||`#4f8cff`)}">
                       </label>
                       <button type="button" class="st-tm-clear-color" data-tm-set-color="${c(e.id)}" data-color="">清除颜色</button>
                   </div>`:``;return`
                <div class="st-tm-item${i?` is-selected`:``}${t?` is-protected`:``}${n?` is-hidden-tag`:``}" data-tm-id="${c(e.id)}">
                    <div class="st-tm-row">
                        <input type="checkbox" class="st-tm-chk" data-tm-chk="${c(e.id)}"${i?` checked`:``}${t?` disabled title="系统备份标签不可批量删除"`:``}>
                        <button type="button" class="st-tm-color-btn" data-tm-color-toggle="${c(e.id)}" title="点击修改标签颜色" style="${e.color?`background:${c(e.color)}`:``}"></button>
                        <input type="text" class="st-tm-name-in" data-tm-rename="${c(e.id)}" value="${c(e.name)}" aria-label="标签名称"${t?` readonly title="自动备份标签不可改名"`:``}>
                        <button type="button" class="st-tm-count${e.count===0?` is-zero`:``}" data-tm-jump="${c(e.name)}" title="在书架中筛选此标签">
                            ${e.count} 张卡
                        </button>
                        <button type="button" class="st-icon-btn st-tm-op st-tm-hide-btn${n?` is-hidden`:``}" data-tm-hide="${c(e.name)}" title="${n?`取消首页隐藏「${c(r)}」`:`在首页隐藏「${c(r)}」`}">
                            <i class="fa-regular ${n?`fa-eye`:`fa-eye-slash`}"></i>
                        </button>
                        ${e.count>0&&!t?`<button type="button" class="st-icon-btn st-tm-op" data-tm-unbind="${c(e.id)}" title="清空此标签下的角色绑定（保留标签）">
                                       <i class="fa-solid fa-link-slash"></i>
                                   </button>`:`<span class="st-tm-op-ph"></span>`}
                        ${t?`<span class="st-icon-btn st-tm-op" title="自动备份标签不可删除" aria-label="自动备份标签不可删除"><i class="fa-solid fa-lock"></i></span>`:`<button type="button" class="st-icon-btn st-tm-op is-danger" data-tm-del="${c(e.id)}" title="删除标签「${c(r)}」">
                                       <i class="fa-solid fa-trash-can"></i>
                                   </button>`}
                    </div>
                    ${a}
                </div>`}).join(``)}function SD(){document.getElementById(oS)?.remove();let e=document.createElement(`div`);e.id=oS,e.className=`st-shell-root`,e.setAttribute(`aria-hidden`,`true`),e.innerHTML=`
        <div class="st-tm-card" role="dialog" aria-label="标签管理">
            <header class="st-tm-head">
                <div class="st-tm-title-wrap">
                    <i class="fa-solid fa-tags"></i>
                    <h3>标签管理</h3>
                    <span class="st-tm-total">0 个</span>
                </div>
                <button type="button" class="st-icon-btn" data-tm="close" title="关闭"><i class="fa-solid fa-xmark"></i></button>
            </header>

            <div class="st-tm-toolbar">
                <div class="st-tm-create-row">
                    <input type="text" class="st-tm-new-in" placeholder="输入新标签名，回车或点击创建…" autocomplete="off" spellcheck="false">
                    <button type="button" class="st-btn st-btn-primary st-btn-xs" data-tm="create">
                        <i class="fa-solid fa-plus"></i> 新建标签
                    </button>
                </div>
                <div class="st-tm-batch-row">
                    <label class="st-tm-all-chk">
                        <input type="checkbox" data-tm="toggle-all">
                        <span>全选</span>
                    </label>
                    <div class="st-tm-search-wrap" hidden>
                        <input type="search" class="st-tm-search" placeholder="搜索标签…" autocomplete="off" spellcheck="false">
                    </div>
                    <div class="st-tm-batch-ops">
                        <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-tm="clean-unused" disabled>
                            <i class="fa-solid fa-broom"></i> 清理空标签（0）
                        </button>
                        <button type="button" class="st-btn st-btn-danger st-btn-xs" data-tm="delete-selected" disabled>
                            <i class="fa-solid fa-trash-can"></i> 批量删除（0）
                        </button>
                    </div>
                </div>
            </div>

            <div class="st-tm-list"></div>

            <footer class="st-tm-foot">
                <span class="st-tm-foot-hint">可直接修改名称与颜色，也可将角色卡拖到左侧标签快速分类</span>
                <button type="button" class="st-btn st-btn-primary" data-tm="close">完成</button>
            </footer>
        </div>`,document.body.appendChild(e),q.tagMgrEl=e;let t=e.querySelector(`.st-tm-new-in`),n=()=>{let e=String(t?.value??``).trim();if(!e)return;let n=ST(e);n?.tag&&(t.value=``,J(n.created?`success`:`info`,n.created?`已创建标签「${n.tag.name}」`:`标签「${n.tag.name}」已存在`),gT(),xD())};t?.addEventListener(`keydown`,e=>{e.key===`Enter`&&(e.preventDefault(),n())});let r=e.querySelector(`.st-tm-search`);r?.addEventListener(`input`,()=>{q.tagMgrQuery=r.value,xD()}),e.addEventListener(`click`,async t=>{if(t.target===e){bD();return}let r=t.target.closest(`[data-tm]`)?.dataset.tm;if(r===`close`)return bD();if(r===`create`)return n();if(r===`clean-unused`){let e=ee(iC(),m()).filter(e=>e.count===0&&!oe(e.name));if(e.length===0||!await wT(`确定清理全部 ${e.length} 个空标签吗？`,`清理 ${e.length} 个空标签`))return;let t=TT(e.map(e=>e.id));t>0&&J(`success`,`已清理 ${t} 个空标签`);return}if(r===`delete-selected`){let e=[...q.tagMgrSelected];if(e.length===0||!await wT(`确定批量删除选中的 ${e.length} 个标签吗？
不会删除任何角色卡。`,`删除 ${e.length} 个标签`))return;let t=TT(e);t>0&&J(`success`,`已批量删除 ${t} 个标签`);return}let i=t.target.closest(`[data-tm-color-toggle]`);if(i){let e=i.dataset.tmColorToggle;q.tagMgrColorId=q.tagMgrColorId===e?null:e,xD();return}let a=t.target.closest(`[data-tm-set-color]`);if(a){let e=a.dataset.tmSetColor,t=a.dataset.color||``,n=m(),r=(n?.tags??[]).find(t=>t?.id===e);r&&(r.color=t,n.saveSettingsDebounced?.(),gT(),xD());return}let o=t.target.closest(`[data-tm-hide]`);if(o){CC(o.dataset.tmHide);return}let s=t.target.closest(`[data-tm-jump]`);if(s){q.filter=`all`,q.selectedFilterTags.clear(),q.selectedFilterTags.add(s.dataset.tmJump),bD(),dC(!1),gT();return}let c=t.target.closest(`[data-tm-unbind]`);if(c){let e=c.dataset.tmUnbind,t=(m()?.tags??[]).find(t=>t?.id===e);if(!t)return;if(oe(t.name)){J(`info`,`自动备份标签不可批量清空`);return}if(!await wT(`确定移除所有角色卡上的「${t.name}」标签吗？（标签本身会保留）`,`清空关联`))return;J(`success`,`已从 ${ET(e)} 张角色卡移除标签「${t.name}」`);return}let l=t.target.closest(`[data-tm-del]`);l&&await eE(l.dataset.tmDel)}),e.addEventListener(`change`,e=>{if(e.target.matches(`[data-tm="toggle-all"]`)){let t=ee(iC(),m()),n=q.tagMgrQuery.trim().toLowerCase(),r=n?t.filter(e=>e.name.toLowerCase().includes(n)):t;if(e.target.checked)for(let e of r)oe(e.name)||q.tagMgrSelected.add(e.id);else for(let e of r)q.tagMgrSelected.delete(e.id);xD();return}let t=e.target.closest(`[data-tm-chk]`);if(t){let e=t.dataset.tmChk;t.checked?q.tagMgrSelected.add(e):q.tagMgrSelected.delete(e),xD();return}let n=e.target.closest(`[data-tm-color-pick]`);if(n){let e=n.dataset.tmColorPick,t=m(),r=(t?.tags??[]).find(t=>t?.id===e);r&&(r.color=n.value,t.saveSettingsDebounced?.(),gT(),xD());return}let r=e.target.closest(`[data-tm-rename]`);if(r){let e=r.dataset.tmRename,t=r.value.trim(),n=m(),i=(n?.tags??[]).find(t=>t?.id===e);if(!i)return;if(oe(i.name)){r.value=i.name,J(`info`,`自动备份标签不可重命名`);return}if(!t){r.value=i.name;return}if(t===i.name)return;if((n.tags??[]).find(n=>n?.id!==e&&n?.name?.toLowerCase()===t.toLowerCase())){J(`warning`,`已存在同名标签「${t}」`),r.value=i.name;return}let a=i.name;i.name=t,q.selectedFilterTags.has(a)&&(q.selectedFilterTags.delete(a),q.selectedFilterTags.add(t));let o=nr(`hiddenTags`);o.includes(a)&&ir(`hiddenTags`,o.map(e=>e===a?t:e)),n.saveSettingsDebounced?.(),J(`success`,`标签已重命名为「${t}」`),gT(),xD()}})}function CD(e){if(TD(null),e===`batch`)q.onOpenBatchImport?.({tab:`local`});else if(e===`url`)q.onOpenBatchImport?.({tab:`url`});else if(e===`file`){let e=document.getElementById(`character_import_file`);e instanceof HTMLElement&&e.click()}else e===`create-empty`?yT():e===`temp-chat`?bT():e===`bind-embedded-worlds`?uD({scope:`all`}):e===`native-manage`&&q.onOpenNativeChars?.()}function wD(){let e=q.els,t=q.openMenu;if(!e||!t)return;let n=window.innerWidth<=SS,r=null,i=null,a=n?`start`:`end`;t===`width`?(r=e.widthMenu,i=e.widthBtn):t===`sort`?(r=e.sortMenu,i=e.sortBtn):t===`import`&&(r=e.importMenu,i=e.importCaret?.closest(`.st-split-btn`)||e.importCaret,a=n?`center`:`end`),r&&i&&te(r,i,{align:a,preferSide:`bottom`,gap:6,margin:8,safeBottom:n?66:12,maxHeight:420})}function TD(e){if(q.openMenu=e,!q.els)return;if(q.els.sortMenu.classList.toggle(`is-open`,e===`sort`),q.els.importMenu.classList.toggle(`is-open`,e===`import`),q.els.widthMenu?.classList.toggle(`is-open`,e===`width`),q.els.mobTray?.classList.toggle(`has-open-menu`,!!e),!e){k(q.els.sortMenu),k(q.els.importMenu),k(q.els.widthMenu);return}h3(!1);let t=!1;X.isMobile&&(X.mode===`scroll`?(t=!!X.scrollCollapsed,sw(),X.scrollCollapsed=!1,X.scrollAccum=0,fw()):X.mode===`button`&&!X.buttonFolded&&(t=!!q.els.mobTray?.classList.contains(`is-mob-tray-folded`),cw(),q.els.mobTray?.classList.remove(`is-mob-tray-folded`),q.els.mainHeading?.classList.remove(`has-mob-tray-scrolled`))),e===`width`&&ED(),wD(),t&&requestAnimationFrame(()=>{q.openMenu===e&&wD()})}function ED(){let e=q.els;if(!e?.widthMenu)return;let t=j(),n=window.innerWidth<=768,r=n?t.cardWidthMobile:t.cardWidthDesktop;e.widthBtnVal&&(e.widthBtnVal.textContent=`${r}px`),e.widthPcIn&&(e.widthPcIn.value=String(t.cardWidthDesktop)),e.widthPcVal&&(e.widthPcVal.textContent=`${t.cardWidthDesktop}px`),e.widthMobIn&&(e.widthMobIn.value=String(t.cardWidthMobile)),e.widthMobVal&&(e.widthMobVal.textContent=`${t.cardWidthMobile}px`),e.widthPcNow&&(e.widthPcNow.hidden=n),e.widthMobNow&&(e.widthMobNow.hidden=!n)}async function eO({resetFilter:e=!1,skipCloseChat:t=!1}={}){if(!q.mounted)return;l6(),ad(),dC(!1),e&&(window.clearTimeout(q.searchFilterTimer),q.searchFilterTimer=0,q.filter=`all`,q.onlyFav=!1,q.selectedFilterTags.clear(),q.query=``,q.els&&(q.els.search.value=``));let n=!t&&cC();n&&(oC(),document.body.classList.add(`st-shelf-exiting`));try{document.body.classList.add(`st-shelf-open`),Tr(),sO(!0),i8(`shelf`),document.activeElement instanceof HTMLElement&&document.activeElement.blur(),q.dirty=!1,gT(),_w({resetFold:!0,relayoutVirtual:!0}),n&&(await lC({alreadyCaptured:!0}),tw())}finally{n&&!sC&&document.body.classList.remove(`st-shelf-exiting`)}}function tO(){if(!q.mounted)return new Map;l6(),ad(),bD(),bE(),EE(),dD(),rE(),oE(),_E(),vE(),TD(null),sw(),cw(),bw();let e=y6()??new Map;return document.body.classList.remove(`st-shelf-open`),Tr(),sO(!1),i8(`read`),e}function Z(){return document.body.classList.contains(`st-shelf-open`)}async function nO(){Z()&&!q.enteringRead&&(aC()>=0||m()?.groupId)&&(await lC(),tw())}function rO(){q.mounted&&(Z()?(q.dirty=!1,gT()):q.dirty=!0)}function iO(){q.filter=`all`,q.onlyFav=!1,q.selectedFilterTags.clear(),q.els&&(q.els.mainScroll.scrollTop=0),mw(),gT()}function aO(){return q.mounted?q.openMenu?(TD(null),!0):q.batchLoreOpen?(dD(),!0):q.batchDelOpen?(EE(),!0):q.batchTagOpen?(bE(),!0):q.tagMgrOpen?(bD(),!0):dd&&ld?.handleBack?.()?!0:sd()?(od(),!0):!1:!1}function oO(){return!q.mounted||!Z()?!1:q.els?.shelf?.classList.contains(`is-side-open`)?(dC(!1),!0):q.charSelectMode?(rE(),!0):q.tagSelectMode?(oE(),!0):q.query.trim()?(window.clearTimeout(q.searchFilterTimer),q.searchFilterTimer=0,q.query=``,q.els?.search&&(q.els.search.value=``),q.els?.searchClear&&(q.els.searchClear.hidden=!0),pT(_C(),{resetScroll:!0}),!0):q.filter!==`all`||q.onlyFav||q.selectedFilterTags.size>0?(iO(),!0):!1}function sO(e){let t=document.getElementById(`sheld`);t&&(t.inert=e,t.style.visibility=e?`hidden`:``)}function cO(e){let t=e=>{let t=Math.max(180,Math.min(360,Math.round(e)));return q.els?.shelf&&q.els.shelf.style.setProperty(`--st-col-w`,`${t}px`),t};t(j().sidebarWidth),e.addEventListener(`pointerdown`,n=>{n.preventDefault(),e.classList.add(`is-dragging`),e.setPointerCapture?.(n.pointerId);let r=parseInt(getComputedStyle(document.body).getPropertyValue(`--st-rail-w`),10)||64,i=j().sidebarWidth,a=e=>{i=t(e.clientX-r)},o=()=>{e.classList.remove(`is-dragging`),window.removeEventListener(`pointermove`,a),window.removeEventListener(`pointerup`,o),ir(`sidebarWidth`,i)};window.addEventListener(`pointermove`,a),window.addEventListener(`pointerup`,o)})}function lO(){let e=document.createElement(`div`);e.id=aS,e.className=`st-shell-root`,e.setAttribute(`role`,`main`),e.setAttribute(`aria-label`,`角色卡书架`),e.innerHTML=`
        <div class="st-shelf-fx" aria-hidden="true"></div>
        <header class="st-topbar">
            <div class="st-brand">
                <span class="st-brand-mark" aria-hidden="true"><i class="fa-solid fa-book-open"></i></span>
                <span class="st-brand-name">${h()?`TauriTavern`:`SillyTavern`}</span>
            </div>

            <div class="st-top-search-wrap">
                <label class="st-top-search">
                    <input type="search" placeholder="搜索角色卡、标签或设置…" autocomplete="off" spellcheck="false">
                    <button type="button" class="st-search-clear" title="清空搜索" hidden><i class="fa-solid fa-xmark"></i></button>
                    <i class="fa-solid fa-magnifying-glass st-search-ico" aria-hidden="true"></i>
                </label>
                <div class="st-search-pop" hidden role="listbox" aria-label="匹配的设置"></div>
            </div>

            <div class="st-top-actions">
                <button type="button" class="st-resume-btn" title="继续上次阅读的角色对话" hidden>
                    <img class="st-resume-img" alt="" draggable="false">
                    <span class="st-resume-label">继续阅读</span>
                    <span class="st-resume-name"></span>
                    <i class="fa-solid fa-arrow-right"></i>
                </button>
                <button type="button" class="st-top-icon-btn st-notif-btn" title="通知中心" aria-label="通知中心">
                    <i class="fa-regular fa-bell" aria-hidden="true"></i>
                    <span class="st-notif-dot" hidden aria-hidden="true"></span>
                </button>
                <button type="button" class="st-top-icon-btn st-skin-cycle" title="切换外观"></button>
            </div>
        </header>

        <div class="st-body">
            <div class="st-col-veil" aria-hidden="true"></div>
            <aside class="st-col" aria-label="角色卡分类">
                <div class="st-col-head">
                    <span class="st-col-title">书架分类</span>
                    <button type="button" class="st-icon-btn st-col-close" data-act="close-side" title="收起侧栏">
                        <i class="fa-solid fa-xmark"></i>
                    </button>
                </div>
                <div class="st-col-scroll"></div>
                <div class="st-col-batch-bar" hidden></div>
                <div class="st-col-resizer" title="拖动调整侧栏宽度" aria-hidden="true"><span></span></div>
            </aside>

            <section class="st-main">
                <header class="st-main-head">
                    <div class="st-main-heading">
                        <h1 class="st-main-title">角色卡</h1>
                        <span class="st-main-count"></span>
                        <button type="button" class="st-update-pill" data-act="open-update" title="发现新版本，点击查看更新" hidden>
                            <span class="st-upd-dot" aria-hidden="true"></span>
                            <i class="fa-solid fa-cloud-arrow-down" aria-hidden="true"></i>
                            <span class="st-upd-pill-txt">发现新版本</span>
                        </button>
                        <button type="button" class="st-char-select-btn" data-act="toggle-char-select" title="多选角色卡">
                            <i class="fa-regular fa-square-check"></i>
                            <span class="st-csel-txt">多选</span>
                        </button>
                    </div>

                    <div class="st-mob-tray">
                        <div class="st-mob-tray-inner">
                            <div class="st-tools">
                        <button type="button" class="st-icon-btn st-mob-menu-btn" data-act="toggle-side" title="展开分类与标签">
                            <i class="fa-solid fa-bars"></i>
                        </button>
                        <button type="button" class="st-mob-fold-btn" data-act="toggle-mob-tray" aria-expanded="true" title="收起工具栏">
                            <i class="fa-solid fa-chevron-up" aria-hidden="true"></i>
                        </button>
                        <div class="st-tool-group" data-group="shelf-view">
                        <div class="st-view-seg" role="group" aria-label="视图模式">
                            <button type="button" data-view="cover" title="封面墙"><i class="fa-regular fa-image"></i></button>
                            <button type="button" data-view="grid" title="详情网格"><i class="fa-solid fa-table-cells-large"></i></button>
                            <button type="button" data-view="list" title="列表视图"><i class="fa-solid fa-bars-staggered"></i></button>
                        </div>

                        <div class="st-pop-wrap">
                            <button type="button" class="st-width-btn" title="调整视图与卡片宽度">
                                <i class="fa-solid fa-sliders"></i>
                                <span class="st-width-btn-val">156px</span>
                            </button>
                            <div class="st-pop-menu st-width-menu">
                                <div class="st-wpop-view-section">
                                    <div class="st-wpop-head">
                                        <span>展示方式</span>
                                    </div>
                                    <div class="st-wpop-view-seg" role="group" aria-label="视图模式">
                                        <button type="button" data-view="cover"><i class="fa-regular fa-image"></i><span>封面墙</span></button>
                                        <button type="button" data-view="grid"><i class="fa-solid fa-table-cells-large"></i><span>网格</span></button>
                                        <button type="button" data-view="list"><i class="fa-solid fa-bars-staggered"></i><span>列表</span></button>
                                    </div>
                                </div>
                                <div class="st-wpop-head">
                                    <span>卡片宽度</span>
                                    <button type="button" class="st-wpop-reset" data-wpop-reset="1">恢复默认</button>
                                </div>
                                <div class="st-wpop-row">
                                    <div class="st-wpop-meta">
                                        <span class="st-wpop-lab">电脑端 <em class="st-wpop-now st-wpop-pc-now">当前</em></span>
                                        <span class="st-wpop-val st-wpop-pc-val">156px</span>
                                    </div>
                                    <input type="range" class="st-wpop-range st-wpop-pc-in" min="124" max="260" step="4" value="156">
                                </div>
                                <div class="st-wpop-row">
                                    <div class="st-wpop-meta">
                                        <span class="st-wpop-lab">手机端 <em class="st-wpop-now st-wpop-mob-now" hidden>当前</em></span>
                                        <span class="st-wpop-val st-wpop-mob-val">108px</span>
                                    </div>
                                    <input type="range" class="st-wpop-range st-wpop-mob-in" min="86" max="186" step="4" value="108">
                                </div>
                                <div class="st-wpop-presets">
                                    <button type="button" data-wpreset="compact">紧凑</button>
                                    <button type="button" data-wpreset="normal">标准</button>
                                    <button type="button" data-wpreset="large">大封面</button>
                                </div>
                            </div>
                        </div>

                        <div class="st-pop-wrap">
                            <button type="button" class="st-sort-btn" title="切换排序方式">
                                <span class="st-sort-label">最近聊天</span>
                            </button>
                            <div class="st-pop-menu st-sort-menu">
                                ${nC.map(e=>`<button type="button" data-sort="${e.id}">${e.label}</button>`).join(``)}
                            </div>
                        </div>
                        </div>

                        <div class="st-pop-wrap st-tools-import-wrap">
                            <div class="st-split-btn">
                                <button type="button" class="st-split-main" data-import="batch">导入文件</button>
                                <button type="button" class="st-split-caret" title="更多操作" aria-label="更多导入与新建选项">
                                    <i class="fa-solid fa-chevron-down"></i>
                                </button>
                            </div>
                            <div class="st-pop-menu st-import-menu">
                                <button type="button" data-import="batch"><i class="fa-solid fa-file-arrow-up"></i>批量导入文件</button>
                                <button type="button" data-import="file"><i class="fa-solid fa-file-import"></i>直接导入角色卡</button>
                                <button type="button" data-import="url"><i class="fa-solid fa-link"></i>从外部链接导入</button>
                                <div class="st-pop-sep"></div>
                                <button type="button" data-import="create-empty"><i class="fa-solid fa-user-plus"></i>新建角色卡</button>
                                <button type="button" data-import="temp-chat"><i class="fa-regular fa-comment-dots"></i>临时聊天</button>
                                <div class="st-pop-sep"></div>
                                <button type="button" data-import="bind-embedded-worlds"><i class="fa-solid fa-book-bookmark"></i>绑定内嵌世界书</button>
                                <button type="button" data-import="native-manage"><i class="fa-solid fa-address-card"></i>打开角色管理</button>
                            </div>
                        </div>
                        <button type="button" class="st-mob-update-btn" data-act="open-update" title="发现新版本，点击查看更新" hidden>
                            <span class="st-upd-dot" aria-hidden="true"></span>
                            <i class="fa-solid fa-cloud-arrow-down" aria-hidden="true"></i>
                        </button>
                        <button type="button" class="st-char-select-btn st-mob-char-select-btn" data-act="toggle-char-select" title="多选角色卡">
                            <i class="fa-regular fa-square-check"></i>
                            <span class="st-csel-txt">多选</span>
                        </button>
                            </div>
                            <div class="st-mob-chips-bar">
                                <button type="button" class="st-mob-chips-toggle" data-act="toggle-mob-chips" aria-expanded="true" title="收起标签栏">
                                    <i class="fa-solid fa-chevron-up" aria-hidden="true"></i>
                                </button>
                                <div class="st-mob-chips" aria-label="快捷筛选"></div>
                            </div>
                            <button type="button" class="st-mob-chips-tab" data-act="expand-mob-chips" aria-expanded="false" title="展开标签栏" hidden>
                                <i class="fa-solid fa-chevron-down" aria-hidden="true"></i>
                            </button>
                        </div>
                    </div>
                </header>

                <div class="st-active-tags-bar" hidden></div>
                <div class="st-char-batch-bar" hidden></div>
                <div class="st-drag-trash-dock" data-drop-delete-chars="1" hidden></div>

                <div class="st-main-scroll">
                    <div class="st-mob-head-spacer" aria-hidden="true"></div>
                    <div class="st-grid" data-view="cover"></div>
                </div>
            </section>
        </div>`,document.body.appendChild(e);let t={shelf:e,searchWrap:e.querySelector(`.st-top-search-wrap`),search:e.querySelector(`.st-top-search input`),searchClear:e.querySelector(`.st-search-clear`),searchPop:e.querySelector(`.st-search-pop`),resumeBtn:e.querySelector(`.st-resume-btn`),resumeImg:e.querySelector(`.st-resume-img`),resumeName:e.querySelector(`.st-resume-name`),notifBtn:e.querySelector(`.st-notif-btn`),notifDot:e.querySelector(`.st-notif-btn .st-notif-dot`),skinBtn:e.querySelector(`.st-skin-cycle`),col:e.querySelector(`.st-col`),sideScroll:e.querySelector(`.st-col-scroll`),sideVeil:e.querySelector(`.st-col-veil`),tagBatchBar:e.querySelector(`.st-col-batch-bar`),updatePill:e.querySelector(`.st-update-pill`),updatePillTxt:e.querySelector(`.st-upd-pill-txt`),mobUpdateBtn:e.querySelector(`.st-mob-update-btn`),mainHead:e.querySelector(`.st-main-head`),mainHeading:e.querySelector(`.st-main-heading`),mobFoldBtn:e.querySelector(`.st-mob-fold-btn`),mobTray:e.querySelector(`.st-mob-tray`),mobTrayInner:e.querySelector(`.st-mob-tray-inner`),mobHeadSpacer:e.querySelector(`.st-mob-head-spacer`),charSelectBtns:[...e.querySelectorAll(`.st-char-select-btn`)],charBatchBar:e.querySelector(`.st-char-batch-bar`),dragTrashDock:e.querySelector(`.st-drag-trash-dock`),mobChipsBar:e.querySelector(`.st-mob-chips-bar`),mobChipsToggle:e.querySelector(`.st-mob-chips-toggle`),mobChipsTab:e.querySelector(`.st-mob-chips-tab`),mobChips:e.querySelector(`.st-mob-chips`),activeTagsBar:e.querySelector(`.st-active-tags-bar`),resizer:e.querySelector(`.st-col-resizer`),title:e.querySelector(`.st-main-title`),count:e.querySelector(`.st-main-count`),viewBtns:[...e.querySelectorAll(`.st-view-seg [data-view], .st-wpop-view-seg [data-view]`)],widthBtn:e.querySelector(`.st-width-btn`),widthBtnVal:e.querySelector(`.st-width-btn-val`),widthMenu:e.querySelector(`.st-width-menu`),widthPcIn:e.querySelector(`.st-wpop-pc-in`),widthPcVal:e.querySelector(`.st-wpop-pc-val`),widthPcNow:e.querySelector(`.st-wpop-pc-now`),widthMobIn:e.querySelector(`.st-wpop-mob-in`),widthMobVal:e.querySelector(`.st-wpop-mob-val`),widthMobNow:e.querySelector(`.st-wpop-mob-now`),sortBtn:e.querySelector(`.st-sort-btn`),sortLabel:e.querySelector(`.st-sort-label`),sortMenu:e.querySelector(`.st-sort-menu`),importCaret:e.querySelector(`.st-split-caret`),importMenu:e.querySelector(`.st-import-menu`),mainScroll:e.querySelector(`.st-main-scroll`),grid:e.querySelector(`.st-grid`)};q.els=t,cO(t.resizer);let n=[],r=-1,i=0,a={module:`模块`,outline:`分组`,"sub-outline":`子分组`,setting:`设置项`},o=(e,t)=>{let n=String(e??``),r=String(t??``).trim();if(!r)return c(n);let i=r.split(/\s+/).filter(Boolean).sort((e,t)=>t.length-e.length);if(i.length===0)return c(n);let a=RegExp(`(${i.map(e=>e.replace(/[.*+?^${}()|[\]\\]/g,`\\$&`)).join(`|`)})`,`ig`),o=``,s=0;for(let e of n.matchAll(a)){let t=e.index??0;t>s&&(o+=c(n.slice(s,t))),o+=`<mark>${c(e[0])}</mark>`,s=t+e[0].length}return s<n.length&&(o+=c(n.slice(s))),o},s=e=>{let t=[];e.moduleTitle&&t.push(e.moduleTitle),e.outlineTitle&&e.outlineTitle!==e.moduleTitle&&e.outlineTitle!==e.title&&t.push(e.outlineTitle),e.subOutlineTitle&&e.subOutlineTitle!==e.outlineTitle&&e.subOutlineTitle!==e.title&&t.push(e.subOutlineTitle);let n=t.join(` › `);return e.level===`setting`&&e.desc&&e.desc!==n?n?`${n} · ${e.desc}`:e.desc:n||e.desc||e.moduleTitle},l=()=>{if(t.searchPop&&!t.searchPop.hidden&&t.searchWrap){if(window.innerWidth<=SS){k(t.searchPop);let e=t.searchWrap.getBoundingClientRect(),n=window.innerHeight||780,r=Math.max(8,Math.round(e.bottom+6)),i=Math.max(120,Math.min(420,n-r-66));t.searchPop.style.top=`${r}px`,t.searchPop.style.maxHeight=`${i}px`}else te(t.searchPop,t.searchWrap,{align:`center`,preferSide:`bottom`,gap:6,margin:10,safeBottom:12,maxHeight:460})}},u=()=>{clearTimeout(i),i=0,n=[],r=-1,t.searchPop&&(t.searchPop.hidden=!0,t.searchPop.innerHTML=``,k(t.searchPop))},d=()=>{t.searchPop&&t.searchPop.querySelectorAll(`.st-search-hit`).forEach((e,t)=>{let n=t===r;e.classList.toggle(`is-active`,n),n&&e.scrollIntoView?.({block:`nearest`})})},f=()=>{let e=q.query.trim();if(!e||!t.searchPop||document.activeElement!==t.search){e||u();return}let i=bd?vd:null;i?(n=i.searchWorkspaceEntries(e,12),r=-1,n.length===0?u():(t.searchPop.innerHTML=`
            <div class="st-search-pop-head">
                <span><i class="fa-solid fa-sliders"></i> 相关设置</span>
                <span class="st-search-pop-tip">点击直达 (${n.length})</span>
            </div>
            <div class="st-search-pop-list">
                ${n.map((t,n)=>`
                    <button type="button" class="st-search-hit" data-hit-idx="${n}" role="option">
                        <span class="st-search-hit-ico"><i class="${c(t.moduleIcon||`fa-solid fa-gear`)}" aria-hidden="true"></i></span>
                        <span class="st-search-hit-main">
                            <span class="st-search-hit-title">${o(t.title,e)}</span>
                            <span class="st-search-hit-path">${o(s(t),e)}</span>
                        </span>
                        <span class="st-search-hit-kind is-${c(t.level)}">${c(a[t.level]||`设置`)}</span>
                    </button>`).join(``)}
            </div>`,t.searchPop.hidden=!1,l())):Cd().then(n=>{n&&q.mounted&&document.activeElement===t.search&&q.query.trim()===e&&f()})},p=e=>{let r=n[e];r&&(u(),t.search.blur(),Td(r.moduleId,{forceOpen:!0,target:r}))},g=()=>{clearTimeout(i),q.query.trim()?i=window.setTimeout(()=>{i=0,f()},uS):u()},_=()=>{window.clearTimeout(q.searchFilterTimer),q.query.trim()?q.searchFilterTimer=window.setTimeout(()=>{q.searchFilterTimer=0,pT(_C(),{resetScroll:!0})},uS):(q.searchFilterTimer=0,pT(_C(),{resetScroll:!0}))};t.searchPop?.addEventListener(`mousedown`,e=>{e.preventDefault()}),t.searchPop?.addEventListener(`click`,e=>{let t=e.target.closest(`.st-search-hit`);t&&p(Number(t.dataset.hitIdx))}),t.search.addEventListener(`focus`,()=>{l6(),Cd(),q.query.trim()&&f()}),t.search.addEventListener(`input`,()=>{l6(),q.query=t.search.value,t.searchClear.hidden=!q.query,_(),g()}),t.search.addEventListener(`keydown`,e=>{t.searchPop&&!t.searchPop.hidden&&n.length!==0&&(e.key===`ArrowDown`?(e.preventDefault(),r=(r+1)%n.length,d()):e.key===`ArrowUp`?(e.preventDefault(),r=r<=0?n.length-1:r-1,d()):e.key===`Enter`&&r>=0?(e.preventDefault(),p(r)):e.key===`Escape`&&(e.stopPropagation(),u()))}),t.searchClear.addEventListener(`click`,()=>{window.clearTimeout(q.searchFilterTimer),q.searchFilterTimer=0,q.query=``,t.search.value=``,t.searchClear.hidden=!0,u(),t.search.focus(),pT(_C(),{resetScroll:!0})}),document.addEventListener(`pointerdown`,e=>{t.searchPop&&!t.searchPop.hidden&&(t.searchWrap?.contains(e.target)||u())}),t.resumeBtn.addEventListener(`click`,()=>{let e=Number(t.resumeBtn.dataset.resumeIdx),n=t.resumeBtn.dataset.resumeChat||null;Number.isFinite(e)&&e>=0&&_T(e,n)}),t.notifBtn?.addEventListener(`click`,()=>{e_()}),q.unsubNotifBadge?.(),q.unsubNotifBadge=vh(e=>{t.notifBtn&&(t.notifBtn.hidden=!e.enabled,t.notifBtn.title=e.showDot?`通知中心（${e.unreadCount} 条未读）`:`通知中心`),t.notifDot&&(t.notifDot.hidden=!e.showDot,t.notifDot.classList.toggle(`is-error`,!!e.hasError))}),t.skinBtn.addEventListener(`click`,()=>{ir(`skin`,function(e){let t=[...f9.values()].filter(e=>e.inTopbarCycle&&!e.locked);return t.length===0?`theme`:t[(t.findIndex(t=>t.id===e)+1+t.length)%t.length].id}(j().skin)),q.onSkinCycle?.(),tw()});let v=e=>{let n=!(!e?.hasUpdate||e?.dismissed);if(t.updatePill&&(t.updatePill.hidden=!n),t.mobUpdateBtn&&(t.mobUpdateBtn.hidden=!n),!n)return;let r=e.remoteVersion&&e.remoteVersion!==`新提交`?`v${e.remoteVersion.replace(/^v/i,``)}`:`新版本`,i=`发现 BetterTavern UI ${r}（当前 v${e.localVersion}），点击查看更新`;t.updatePillTxt&&(t.updatePillTxt.textContent=`有更新 ${r}`),t.updatePill&&(t.updatePill.title=i),t.mobUpdateBtn&&(t.mobUpdateBtn.title=i)};v(rx()),q.unsubUpdater?.(),q.unsubUpdater=ix(v),t.updatePill?.addEventListener(`click`,()=>Cx()),t.mobUpdateBtn?.addEventListener(`click`,()=>Cx()),t.mobFoldBtn?.addEventListener(`click`,()=>{X.isMobile&&X.mode===`button`&&gw(!X.buttonFolded,{animate:!0,persist:!0})}),t.mobChipsToggle?.addEventListener(`click`,()=>{dw(!0,{persist:!0,relayoutVirtual:!0})}),t.mobChipsTab?.addEventListener(`click`,()=>{dw(!1,{persist:!0,relayoutVirtual:!0})});for(let e of t.charSelectBtns)e.addEventListener(`click`,()=>{q.charSelectMode?rE():nE()});e.querySelector(`[data-act="toggle-side"]`)?.addEventListener(`click`,()=>{dC(!e.classList.contains(`is-side-open`))}),e.querySelector(`[data-act="close-side"]`)?.addEventListener(`click`,()=>dC(!1)),t.sideVeil?.addEventListener(`click`,()=>dC(!1)),q.unbindSwipe?.(),q.unbindSwipe=iS(e,{maxWidth:SS,isOpen:()=>!!q.els?.shelf?.classList.contains(`is-side-open`),canOpen:()=>Z()&&!document.body.classList.contains(`st-ws-open`)&&!document.body.classList.contains(`st-modal-open`)&&!q.tagMgrOpen&&!q.batchTagOpen&&!q.batchDelOpen&&!q.batchLoreOpen&&q.draggingCharAvatars.length===0&&q.draggingTagIds.length===0&&q.openMenu===null,canClose:()=>Z()&&!q.tagMgrOpen&&!q.batchTagOpen&&!q.batchDelOpen&&!q.batchLoreOpen,onOpen:()=>dC(!0),onClose:()=>dC(!1)}),cE(t.grid,{selector:`[data-idx]`,ignoreSelector:`button, input, a, label`,onTrigger:e=>{let t=e.dataset.avatar||iC()[Number(e.dataset.idx)]?.avatar;t&&(q.suppressCardClickUntil=Date.now()+550,q.charSelectMode?iE(t):nE(t))}}),cE(t.sideScroll,{selector:`.st-shelf-tag-item`,ignoreSelector:`button, input`,onTrigger:e=>{let t=e.dataset.tagId;t&&(q.suppressTagClickUntil=Date.now()+550,q.tagSelectMode?sE(t):aE(t))}});let y=e=>{let n=e.target.closest(`[data-act]`);if(n){let e=n.dataset.act;if(e===`toggle-tag-select`){q.tagSelectMode?oE():aE();return}if(e===`create-tag`){CT();return}if(e===`manage-tags`){yD();return}}let r=e.target.closest(`[data-tag]`);if(r){if(e.currentTarget===t.sideScroll){if(Date.now()<q.suppressTagClickUntil)return;if(q.tagSelectMode){let t=r.dataset.tagId;t&&sE(t,{shiftKey:e.shiftKey});return}}let n=r.dataset.tag;if(!n)return;let i=xC().has(n);q.selectedFilterTags.has(n)?q.selectedFilterTags.delete(n):(q.selectedFilterTags.add(n),i&&e.currentTarget===t.sideScroll&&dC(!1));let a=_C();iw(a),pT(a,{resetScroll:!0});return}let i=e.target.closest(`[data-filter]`);if(i){let e=i.dataset.filter;e===`fav`?q.onlyFav=!q.onlyFav:e===`recent`?q.filter=q.filter===`recent`?`all`:`recent`:(q.filter=`all`,q.onlyFav=!1,q.selectedFilterTags.clear()),dC(!1);let t=_C();iw(t),pT(t,{resetScroll:!0})}};t.sideScroll.addEventListener(`click`,y),t.sideScroll.addEventListener(`keydown`,e=>{if(e.key!==`Enter`&&e.key!==` `)return;let t=e.target.closest(`.st-shelf-tag-item`);t&&!e.target.closest(`button`)&&(e.preventDefault(),t.click())}),t.mobChips?.addEventListener(`click`,y),t.activeTagsBar?.addEventListener(`click`,e=>{if(e.target.closest(`[data-atag-rm-fav]`)){q.onlyFav=!1;let e=_C();iw(e),pT(e,{resetScroll:!0});return}let t=e.target.closest(`[data-atag-unhide]`);if(t){CC(t.dataset.atagUnhide,!1);return}let n=e.target.closest(`[data-atag-rm]`);if(n){q.selectedFilterTags.delete(n.dataset.atagRm);let e=_C();iw(e),pT(e,{resetScroll:!0});return}let r=e.target.closest(`[data-atag-mode]`);if(r)q.tagFilterMode=r.dataset.atagMode===`or`?`or`:`and`,pT(_C(),{resetScroll:!0});else if(e.target.closest(`[data-atag-clear]`)){q.selectedFilterTags.clear(),q.onlyFav=!1,q.filter=`all`;let e=_C();iw(e),pT(e,{resetScroll:!0})}}),t.tagBatchBar?.addEventListener(`click`,async e=>{let t=e.target.closest(`[data-tbar-color]`);if(t){let e=[...q.selectedTagIds];if(e.length===0)return;let n=pE(e,t.dataset.tbarColor||``);q.tagBatchColorOpen=!1,n>0&&J(`success`,`已更新 ${n} 个标签颜色`),iw();return}let n=e.target.closest(`[data-tbar]`)?.dataset.tbar;if(!n)return;if(n===`exit`)return oE();if(n===`toggle-all`){let e=_C().tagList;if(e.length>0&&e.every(e=>q.selectedTagIds.has(e.id)))q.selectedTagIds.clear();else for(let t of e)q.selectedTagIds.add(t.id);iw();return}if(n===`color`){q.tagBatchColorOpen=!q.tagBatchColorOpen,aw();return}let r=[...q.selectedTagIds];if(r.length!==0){if(n===`apply-to-chars`)await uE(rw(),nw());else if(n===`toggle-hide`){let e=rw();if(e.length===0)return;let t=nr(`hiddenTags`),n=new Set(t),r=e.every(e=>n.has(e.name));ir(`hiddenTags`,r?t.filter(t=>!e.some(e=>e.name===t)):[...t,...e.map(e=>e.name).filter(e=>!n.has(e))]),J(`info`,r?`已取消隐藏 ${e.length} 个标签`:`已在首页隐藏 ${e.length} 个标签`),q.tagMgrOpen&&xD()}else if(n===`merge`)await hE(r);else if(n===`unbind`){if(!await wT(`确定清空选中的 ${r.length} 个标签下的全部角色关联吗？（标签本身会保留）`,`清空关联`))return;J(`success`,`已移除 ${mE(r)} 张角色卡的所选标签`)}else if(n===`delete`){if(!await wT(`确定批量删除选中的 ${r.length} 个标签吗？
不会删除任何角色卡。`,`删除 ${r.length} 个标签`))return;let e=TT(r);e>0&&J(`success`,`已批量删除 ${e} 个标签`),q.selectedTagIds.size===0&&oE()}}}),t.charBatchBar?.addEventListener(`click`,async e=>{let t=e.target.closest(`[data-cbar]`)?.dataset.cbar;if(!t)return;if(t===`exit`)return rE();if(t===`clear`){q.selectedCharAvatars.clear(),tE();return}if(t===`select-all`){let e=q.lastVisibleAvatars;if(e.length>0&&e.every(e=>q.selectedCharAvatars.has(e)))for(let t of e)q.selectedCharAvatars.delete(t);else for(let t of e)q.selectedCharAvatars.add(t);tE();return}if(t===`invert`){let e=q.lastVisibleAvatars;for(let t of e)q.selectedCharAvatars.has(t)?q.selectedCharAvatars.delete(t):q.selectedCharAvatars.add(t);tE();return}let n=nw();if(n.length!==0){if(t===`tags`)return yE();if(t===`bind-embedded-worlds`)uD({scope:`selected`,avatars:n.map(e=>e.avatar).filter(Boolean)});else if(t===`remove-cur-tag`){if(q.selectedFilterTags.size!==1)return;let e=[...q.selectedFilterTags][0],t=(m()?.tags??[]).find(t=>t?.name===e);t&&dE(t,n)}else t===`fav`?await fE(n,!n.every(C)):t===`delete`&&await TE(n.map(e=>e.avatar))}}),t.grid.addEventListener(`dragstart`,e=>{let n=e.target.closest(`[data-idx]`);if(!n||e.target.closest(`button`)){e.preventDefault();return}let r=Number(n.dataset.idx),i=iC()[r];if(!Number.isFinite(r)||!i?.avatar){e.preventDefault();return}let a=q.charSelectMode&&q.selectedCharAvatars.has(i.avatar)?[...q.selectedCharAvatars]:[i.avatar];if(q.draggingCharAvatars=a,e.dataTransfer&&(e.dataTransfer.effectAllowed=`copyMove`,e.dataTransfer.setData(`application/x-st-char-idx`,String(r)),e.dataTransfer.setData(`application/x-st-char-avatars`,JSON.stringify(a)),a.length>1)){let t=lE(`正在拖动 ${a.length} 张角色卡`);try{e.dataTransfer.setDragImage(t,20,18)}catch{}}let o=new Set(a);t.grid.querySelectorAll(`[data-avatar]`).forEach(e=>{o.has(e.dataset.avatar)&&e.classList.add(`is-dragging`)}),document.body.classList.add(`st-dragging-card`),requestAnimationFrame(()=>{q.draggingCharAvatars.length!==0&&(iw(),hT())})}),t.sideScroll.addEventListener(`dragstart`,e=>{let n=e.target.closest(`.st-shelf-tag-item`);if(!n||e.target.closest(`button`)){e.preventDefault();return}let r=n.dataset.tagId;if(!r){e.preventDefault();return}let i=q.tagSelectMode&&q.selectedTagIds.has(r)?[...q.selectedTagIds]:[r];if(q.draggingTagIds=i,e.dataTransfer&&(e.dataTransfer.effectAllowed=`copyMove`,e.dataTransfer.setData(`application/x-st-tag-ids`,JSON.stringify(i)),i.length>1)){let t=lE(`正在拖动 ${i.length} 个标签`);try{e.dataTransfer.setDragImage(t,20,18)}catch{}}let a=new Set(i);t.sideScroll.querySelectorAll(`.st-shelf-tag-item`).forEach(e=>{a.has(e.dataset.tagId)&&e.classList.add(`is-dragging`)}),document.body.classList.add(`st-dragging-tag`),requestAnimationFrame(()=>{q.draggingTagIds.length!==0&&aw()})});let b=()=>{_E(),vE()};t.grid.addEventListener(`dragend`,b),t.sideScroll.addEventListener(`dragend`,b),window.addEventListener(`dragend`,b),window.addEventListener(`blur`,b);let x=e=>{let t=[...q.draggingCharAvatars];if(t.length===0)try{let n=JSON.parse(e.dataTransfer?.getData(`application/x-st-char-avatars`)||`[]`);Array.isArray(n)&&(t=n.filter(Boolean))}catch{}if(t.length===0){let n=Number(e.dataTransfer?.getData(`application/x-st-char-idx`)),r=Number.isFinite(n)?iC()[n]:null;r?.avatar&&(t=[r.avatar])}let n=new Set(t);return iC().filter(e=>e?.avatar&&n.has(e.avatar))},S=e=>{if(q.draggingTagIds.length>0)return[...q.draggingTagIds];try{let t=JSON.parse(e.dataTransfer?.getData(`application/x-st-tag-ids`)||`[]`);return Array.isArray(t)?t.filter(Boolean):[]}catch{return[]}},w=`[data-drop-tag], [data-drop-fav], [data-drop-create-tag]`;t.col.addEventListener(`dragover`,e=>{if(q.draggingCharAvatars.length>0||document.body.classList.contains(`st-dragging-card`)){let n=e.target.closest(w);if(t.col.querySelectorAll(`.is-drop-over`).forEach(e=>{e!==n&&e.classList.remove(`is-drop-over`)}),!n)return;e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect=`copy`),n.classList.add(`is-drop-over`)}else if(q.draggingTagIds.length>0||document.body.classList.contains(`st-dragging-tag`)){let n=e.target.closest(`[data-drop-delete-tags]`),r=e.target.closest(`[data-drop-tag-order]`);if(t.col.querySelectorAll(`.is-drop-over, .is-drop-before, .is-drop-after`).forEach(e=>e.classList.remove(`is-drop-over`,`is-drop-before`,`is-drop-after`)),n){e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect=`move`),n.classList.add(`is-drop-over`);return}if(r&&!q.draggingTagIds.includes(r.dataset.tagId)){e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect=`move`);let t=r.getBoundingClientRect(),n=e.clientY>t.top+t.height/2;r.classList.add(n?`is-drop-after`:`is-drop-before`)}}}),t.col.addEventListener(`dragleave`,e=>{let t=e.target.closest(`${w}, [data-drop-delete-tags], [data-drop-tag-order]`);t&&!t.contains(e.relatedTarget)&&t.classList.remove(`is-drop-over`,`is-drop-before`,`is-drop-after`)}),t.col.addEventListener(`drop`,async e=>{if(q.draggingTagIds.length>0||document.body.classList.contains(`st-dragging-tag`)){let t=S(e),n=e.target.closest(`[data-drop-delete-tags]`),r=e.target.closest(`[data-drop-tag-order]`);if(t.length===0||!n&&!r)return;e.preventDefault(),e.stopPropagation();let i=r?e.clientY>r.getBoundingClientRect().top+r.getBoundingClientRect().height/2:!1,a=r?.dataset.tagId;if(vE(),n){if(await wT(`确定删除拖入的 ${t.length} 个标签吗？
不会删除任何角色卡。`,`删除 ${t.length} 个标签`)){let e=TT(t);e>0&&J(`success`,`已删除 ${e} 个标签`)}return}a&&!t.includes(a)&&gE(t,a,i?`after`:`before`);return}let t=e.target.closest(w);if(!t)return;let n=x(e);if(n.length===0)return;if(e.preventDefault(),e.stopPropagation(),_E(),t.dataset.dropFav){fE(n,!0);return}if(t.dataset.dropCreateTag){CT({attachToChars:n});return}let r=t.dataset.tagId,i=t.dataset.dropTag,a=m(),o=(a?.tags??[]).find(e=>e?.id===r)??(a?.tags??[]).find(e=>e?.name===i);o&&uE([o],n)}),t.dragTrashDock?.addEventListener(`dragover`,e=>{(q.draggingCharAvatars.length!==0||document.body.classList.contains(`st-dragging-card`))&&(e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect=`move`),t.dragTrashDock.classList.add(`is-drop-over`))}),t.dragTrashDock?.addEventListener(`dragleave`,e=>{t.dragTrashDock.contains(e.relatedTarget)||t.dragTrashDock.classList.remove(`is-drop-over`)}),t.dragTrashDock?.addEventListener(`drop`,e=>{let t=x(e);t.length!==0&&(e.preventDefault(),e.stopPropagation(),_E(),TE(t.map(e=>e.avatar)))}),t.grid.addEventListener(`dragover`,e=>{if(q.draggingTagIds.length===0&&!document.body.classList.contains(`st-dragging-tag`))return;let n=e.target.closest(`[data-idx]`);t.grid.querySelectorAll(`.is-tag-drop-target`).forEach(e=>{e!==n&&e.classList.remove(`is-tag-drop-target`)}),n&&(e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect=`copy`),n.classList.add(`is-tag-drop-target`))}),t.grid.addEventListener(`dragleave`,e=>{let t=e.target.closest(`[data-idx]`);t&&!t.contains(e.relatedTarget)&&t.classList.remove(`is-tag-drop-target`)}),t.grid.addEventListener(`drop`,e=>{if(q.draggingTagIds.length===0&&!document.body.classList.contains(`st-dragging-tag`))return;let t=e.target.closest(`[data-idx]`);if(!t)return;let n=S(e);if(n.length===0)return;e.preventDefault(),e.stopPropagation(),vE();let r=Number(t.dataset.idx),i=iC()[r];if(!i?.avatar)return;let a=(m()?.tags??[]).filter(e=>e?.id&&n.includes(e.id));a.length!==0&&uE(a,q.charSelectMode&&q.selectedCharAvatars.has(i.avatar)?nw():[i])}),t.mainScroll.addEventListener(`scroll`,oT,{passive:!0}),X.buttonFolded=function(){try{return localStorage.getItem(CS)===`1`}catch{return!1}}(),X.chipsCollapsed=function(){try{return localStorage.getItem(wS)===`1`}catch{return!1}}(),_w({resetFold:!0,relayoutVirtual:!1}),typeof ResizeObserver==`function`&&(Y.resizeObs?.disconnect(),Y.resizeObs=new ResizeObserver(()=>{q.els&&Z()&&ow()}),Y.resizeObs.observe(t.mainScroll),X.trayResizeObs?.disconnect(),X.trayResizeObs=new ResizeObserver(()=>{q.els&&Z()&&pw({relayoutVirtual:!0})}),t.mobTrayInner&&X.trayResizeObs.observe(t.mobTrayInner),X.pinnedResizeObs?.disconnect(),X.pinnedResizeObs=new ResizeObserver(()=>{q.els&&Z()&&pw({relayoutVirtual:!1})}),t.mainHead&&X.pinnedResizeObs.observe(t.mainHead),t.activeTagsBar&&X.pinnedResizeObs.observe(t.activeTagsBar),t.charBatchBar&&X.pinnedResizeObs.observe(t.charBatchBar)),q.onWindowResizeHandler=()=>{q.els&&Z()&&(q.els.grid.style.setProperty(`--st-card-w`,`${uC(j())}px`),ED(),_w({resetFold:window.innerWidth>SS,relayoutVirtual:!0}),q.openMenu&&wD(),q.els.searchPop&&!q.els.searchPop.hidden&&l(),ow())},window.addEventListener(`resize`,q.onWindowResizeHandler,{passive:!0}),q.onCacheClearedHandler=()=>{X.buttonFolded=!1,gw(!1,{animate:!1,persist:!1}),dw(!1,{persist:!1,relayoutVirtual:!0})},window.addEventListener(`btu:local-cache-cleared`,q.onCacheClearedHandler);for(let e of t.viewBtns)e.addEventListener(`click`,()=>ir(`view`,e.dataset.view));t.widthBtn?.addEventListener(`click`,e=>{e.stopPropagation(),TD(q.openMenu===`width`?null:`width`)}),t.widthMenu?.addEventListener(`click`,e=>{if(e.stopPropagation(),e.target.closest(`[data-wpop-reset]`)){ir(`cardWidthDesktop`,156),ir(`cardWidthMobile`,108),ED();return}let t=e.target.closest(`[data-wpreset]`);if(t){let e=t.dataset.wpreset;window.innerWidth<=768?ir(`cardWidthMobile`,e===`compact`?92:e===`large`?148:108):ir(`cardWidthDesktop`,e===`compact`?132:e===`large`?204:156),ED()}}),t.widthPcIn?.addEventListener(`input`,()=>{ir(`cardWidthDesktop`,Number(t.widthPcIn.value)),ED()}),t.widthMobIn?.addEventListener(`input`,()=>{ir(`cardWidthMobile`,Number(t.widthMobIn.value)),ED()}),t.sortBtn.addEventListener(`click`,e=>{e.stopPropagation(),TD(q.openMenu===`sort`?null:`sort`)}),t.sortMenu.addEventListener(`click`,e=>{let t=e.target.closest(`[data-sort]`);if(!t)return;let n=t.dataset.sort,r=n===q.sort;n===`random`&&q.randomRanks.clear(),q.sort=n,ir(`shelfSort`,n),TD(null),r&&pT(_C(),{resetScroll:!0})}),e.querySelector(`.st-split-main`).addEventListener(`click`,()=>CD(`batch`)),t.importCaret.addEventListener(`click`,e=>{e.stopPropagation(),TD(q.openMenu===`import`?null:`import`)}),t.importMenu.addEventListener(`click`,e=>{let t=e.target.closest(`[data-import]`);t&&CD(t.dataset.import)}),document.addEventListener(`click`,()=>{q.openMenu&&TD(null)}),t.grid.addEventListener(`click`,e=>{if(Date.now()<q.suppressCardClickUntil){e.preventDefault();return}if(e.target.closest(`[data-act="jump-hidden-sidebar"]`)){e.preventDefault(),e.stopPropagation(),TC();return}let t=e.target.closest(`[data-idx]`);if(!t)return;let n=Number(t.dataset.idx),r=t.dataset.avatar||iC()[n]?.avatar;if(q.charSelectMode){e.preventDefault(),e.stopPropagation(),r&&iE(r,{shiftKey:e.shiftKey});return}let i=e.target.closest(`[data-act]`),a=i?.dataset.act;a&&a!==`card`?(e.stopPropagation(),xT(n,a,i)):xT(n,null,null)}),t.grid.addEventListener(`keydown`,e=>{if(e.key!==`Enter`&&e.key!==` `)return;if(e.target.closest(`[data-act="jump-hidden-sidebar"]`)){e.preventDefault(),TC();return}let t=e.target.closest(`[data-idx]`);if(!t||e.target.closest(`button`))return;e.preventDefault();let n=Number(t.dataset.idx);if(q.charSelectMode){let r=t.dataset.avatar||iC()[n]?.avatar;r&&iE(r,{shiftKey:e.shiftKey})}else xT(n,null,null)}),t.grid.addEventListener(`error`,e=>{let t=e.target;t instanceof HTMLImageElement&&t.classList.contains(`st-book-img`)&&t.classList.add(`is-broken`)},!0),document.addEventListener(`keydown`,e=>{e.key===`Escape`&&(q.openMenu?TD(null):q.batchLoreOpen?dD():q.batchDelOpen?EE():q.batchTagOpen?bE():q.tagMgrOpen?bD():sd()?od():q.charSelectMode?rE():q.tagSelectMode&&oE())});let T={...j()};lr(e=>{let t=T;T={...e},q.sort=e.shelfSort||`recent`,Number.isFinite(e.sidebarWidth)&&q.els?.shelf&&e.sidebarWidth!==t.sidebarWidth&&q.els.shelf.style.setProperty(`--st-col-w`,`${e.sidebarWidth}px`),(e.cardWidthDesktop!==t.cardWidthDesktop||e.cardWidthMobile!==t.cardWidthMobile)&&q.els?.grid&&(q.els.grid.style.setProperty(`--st-card-w`,`${uC(e)}px`),ED(),Z()&&Y.active&&!q.resizeRafId&&(q.resizeRafId=requestAnimationFrame(()=>{q.resizeRafId=0,q.els&&Z()&&Y.active&&(Y.prefsSnap={...j()},aT({forceFull:!1}))})));let n=e.shelfMobToolbarMode!==t.shelfMobToolbarMode;n&&_w({resetFold:!0,relayoutVirtual:Z()});let r=e.skin!==t.skin||e.skinScope!==t.skinScope||JSON.stringify(e.skinOptions?.[e.skin]||null)!==JSON.stringify(t.skinOptions?.[t.skin]||null),i=(e.hiddenTags||[]).join(``)!==(t.hiddenTags||[]).join(``),a=e.view!==t.view||e.shelfSort!==t.shelfSort,o=a||i||e.showBadge!==t.showBadge||e.showTime!==t.showTime;if(!Z())(o||r||n)&&(q.dirty=!0);else if(r&&(Y.strideCache.clear(),tw(),Y.active&&(Y.prefsSnap={...j()},aT({forceFull:!1}))),i){let e=_C();iw(e),pT(e,{resetScroll:!1})}else o&&pT(_C(),{resetScroll:a})}),function(e){return gi.add(e),()=>gi.delete(e)}(()=>{if(q.cachedSnap)for(let e of q.cachedSnap.items)e.stats=ha(e.avatar);Z()&&pT()})}function uO({onSkinCycle:e,onOpenWorldInfo:t,onOpenBatchImport:n,onOpenNativeChars:r}={}){q.mounted||(q.mounted=!0,q.onSkinCycle=e??null,q.onOpenWorldInfo=t??null,q.onOpenBatchImport=n??null,q.onOpenNativeChars=r??null,document.getElementById(aS)?.remove(),lO(),nd({onOpenChat:(e,t)=>void _T(e,t),onNewChat:e=>void vT(e),onOpenTimeline:e=>void gd(e),onOpenWorldInfo:e=>q.onOpenWorldInfo?.(e),onOpenNativeChars:()=>q.onOpenNativeChars?.(),onChanged:()=>gT()}),hd({onOpenChat:(e,t,n)=>void _T(e,t,n),onChanged:()=>gT()}),eO({skipCloseChat:!0}))}function dO(){q.mounted&&(window.clearTimeout(q.searchFilterTimer),q.searchFilterTimer=0,window.clearTimeout(Y.fastScrollIdleTimer),Y.fastScrollIdleTimer=0,bw(),Y.warmedUrls.clear(),q.resizeRafId&&(cancelAnimationFrame(q.resizeRafId),q.resizeRafId=0),Y.resizeObs?.disconnect(),Y.resizeObs=null,sw(),cw(),X.trayResizeObs?.disconnect(),X.trayResizeObs=null,X.pinnedResizeObs?.disconnect(),X.pinnedResizeObs=null,X.trayHeight=0,X.pinnedExtra=0,X.scrollCollapsed=!1,X.scrollFloating=!1,X.lastScrollTop=0,X.scrollDir=0,X.scrollAccum=0,X.suppressScrollUntil=0,q.onWindowResizeHandler&&(window.removeEventListener(`resize`,q.onWindowResizeHandler),q.onWindowResizeHandler=null),q.onCacheClearedHandler&&(window.removeEventListener(`btu:local-cache-cleared`,q.onCacheClearedHandler),q.onCacheClearedHandler=null),q.unbindSwipe?.(),q.unbindSwipe=null,q.els?.shelf&&(q.els.shelf.style.removeProperty(`--st-mob-tray-h`),q.els.shelf.style.removeProperty(`--st-mob-pinned-extra`),delete q.els.shelf.dataset.mobToolbarMode),q.els?.mobTray?.classList.remove(`is-mob-tray-collapsed`,`is-mob-tray-floating`,`is-mob-tray-folded`,`is-mob-tray-animating`,`has-open-menu`),q.els?.mobChipsBar?.classList.remove(`is-chips-collapsed`),q.els?.mainHeading?.classList.remove(`has-mob-tray-scrolled`,`has-mob-tray-floating`),Y.active=!1,Y.rows=[],Y.strideCache.clear(),Y.baseStyleCache.clear(),q.cachedSnap=null,q.lastVisibleRows=[],q.lastVisibleAvatars=[],cd(),_d(),q.tagMgrEl?.remove(),q.tagMgrEl=null,q.tagMgrOpen=!1,q.batchTagEl?.remove(),q.batchTagEl=null,q.batchTagOpen=!1,q.batchDelEl?.remove(),q.batchDelEl=null,q.batchDelOpen=!1,q.batchLoreEl?.remove(),q.batchLoreEl=null,q.batchLoreOpen=!1,q.batchLoreBusy=!1,q.batchLoreScanning=!1,q.batchLoreScanSeq+=1,q.batchLoreItems=[],q.batchLoreBookCache.clear(),q.batchLoreSelected.clear(),q.charSelectMode=!1,q.selectedCharAvatars.clear(),q.tagSelectMode=!1,q.selectedTagIds.clear(),_E(),vE(),q.unsubUpdater?.(),q.unsubUpdater=null,q.unsubNotifBadge?.(),q.unsubNotifBadge=null,q.els?.shelf.remove(),q.els=null,q.mounted=!1,document.body.classList.remove(`st-shelf-open`,`st-shelf-exiting`),Tr(),sO(!1),i8(`read`))}var fO=[{id:`amber`,label:`荧光黄`},{id:`lime`,label:`荧光绿`},{id:`cyan`,label:`荧光青`},{id:`rose`,label:`荧光粉`},{id:`orange`,label:`明橙橘`},{id:`sky`,label:`亮天蓝`},{id:`mint`,label:`薄荷绿`},{id:`lavender`,label:`亮紫罗兰`}],pO=new Set(fO.map(e=>e.id)),mO=`pre, code, style, script, textarea, button, select, input, .mes_reasoning, .note-btu-badge`,hO=160,gO=60,_O=!1,vO=!1,yO=null,bO=null,xO=new Map,SO=[],CO=null;async function wO(){return yO||(yO=await a(()=>import(`/script.js`),[],import.meta.url).catch(()=>null)),yO}async function TO(){return bO||(bO=await a(()=>import(`/scripts/world-info.js`),[],import.meta.url).catch(()=>null)),bO}function EO(){return j().readSelectionToolbar!==!1}function ek(e){let t=0x811c9dc5,n=String(e||``);for(let e=0;e<n.length;e+=1)t^=n.charCodeAt(e),t=Math.imul(t,16777619);return(t>>>0).toString(36)}function tk(e){let t=String(e??``);return`${t.length}:${ek(t.slice(0,80))}:${ek(t.slice(-48))}`}function nk(e){let t=Number(e?.swipe_id);return Number.isInteger(t)&&t>=0?t:0}function rk(e=`m`){return`${e}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,7)}`}function ik({create:e=!1}={}){let t=m(),n=t?.chatMetadata;if(!n||typeof n!=`object`)return{ctx:t,meta:null,marks:[],bookmarks:[]};if(!Array.isArray(n.btu_marks)){if(!e)return{ctx:t,meta:n,marks:[],bookmarks:[]};n.btu_marks=[]}if(!Array.isArray(n.btu_bookmarks)){if(!e)return{ctx:t,meta:n,marks:n.btu_marks,bookmarks:[]};n.btu_bookmarks=[]}return{ctx:t,meta:n,marks:n.btu_marks,bookmarks:n.btu_bookmarks}}function ak(){let e=m();try{if(typeof e?.saveMetadataDebounced==`function`){e.saveMetadataDebounced();return}typeof e?.saveMetadata==`function`&&e.saveMetadata()}catch{}}function ok(){xO=new Map;let{marks:e}=ik({create:!1});for(let t of e){if(!t||typeof t!=`object`||!t.exact)continue;let e=Number(t.mesId);if(!Number.isInteger(e)||e<0)continue;let n=xO.get(e);n||(n=[],xO.set(e,n)),n.push(t)}}function sk(){let{ctx:e,marks:t,bookmarks:n}=ik({create:!1}),r=e?.chat;if(!Array.isArray(r)||r.length===0){xO=new Map;return}let i=!1,a=(e,t)=>{if(!e)return-1;if(Number.isInteger(t)&&t>=0&&t<r.length&&tk(r[t]?.mes)===e)return t;for(let t=0;t<r.length;t+=1)if(tk(r[t]?.mes)===e)return t;return-1};for(let e of t){if(!e||typeof e!=`object`||!e.mesSig)continue;let t=r[e.mesId];if(t&&tk(t.mes)===e.mesSig){e.orphaned&&(delete e.orphaned,i=!0);continue}let n=a(e.mesSig,e.mesId);n>=0&&n!==e.mesId&&(e.mesId=n,delete e.orphaned,i=!0)}for(let e of n){if(!e||typeof e!=`object`||!e.mesSig)continue;let t=r[e.mesId];if(t&&tk(t.mes)===e.mesSig)continue;let n=a(e.mesSig,e.mesId);n>=0&&n!==e.mesId&&(e.mesId=n,i=!0)}ok(),i&&(ak(),CO?.())}function ck(e){return e===`“`||e===`”`?`"`:e===`‘`||e===`’`?`'`:e}function lk(e){let t=[],n=[],r=String(e??``);for(let e=0;e<r.length;e+=1){let i=r[e];/[\s\u200B-\u200D\uFEFF]/.test(i)||(t.push(ck(i)),n.push(e))}return{norm:t.join(``),map:n}}function uk(e,t,n,r,i,a){let o=0;if(r){let n=e.slice(Math.max(0,t-r.length),t),i=0,a=Math.min(n.length,r.length);for(let e=1;e<=a&&n[n.length-e]===r[r.length-e];e+=1)i+=1;o+=i/Math.max(1,r.length)*50}if(i){let r=e.slice(t+n,t+n+i.length),a=0,s=Math.min(r.length,i.length);for(let e=0;e<s&&r[e]===i[e];e+=1)a+=1;o+=a/Math.max(1,i.length)*50}if(Number.isFinite(a)){let n=e.length>0?t/e.length:0;o+=Math.max(0,12-Math.abs(n-a)*18)}return o}function dk(e,t){let n=lk(t?.exact||``).norm;if(!n)return null;let{norm:r,map:i}=lk(e);if(!r)return null;let a=lk(t?.prefix||``).norm,o=lk(t?.suffix||``).norm,s=Number(t?.ratio),c=[],l=r.indexOf(n);for(;l>=0&&c.length<48;)c.push(l),l=r.indexOf(n,l+1);if(c.length===0)return null;let u=c[0];if(c.length>1){let e=-1;for(let t of c){let i=uk(r,t,n.length,a,o,s);i>e&&(e=i,u=t)}}return{start:i[u],end:i[u+n.length-1]+1}}function fk(e){let t=String(e??``),n=[],r=[],i=0,a=!0;for(;i<t.length;){let e=t[i];if(e===`
`||e===`\r`)n.push(e),r.push(i),i+=1,a=!0;else{if(a){let n=t.slice(i).match(/^[ \t]*(?:>+[ \t]*|#{1,6}[ \t]+|[-+*][ \t]+|\d+[.)][ \t]+)/);if(n){i+=n[0].length,a=!1;continue}e!==` `&&e!==`	`&&(a=!1)}if(e===`<`){if(t.startsWith(`<!--`,i)){let e=t.indexOf(`-->`,i+4);i=e>=0?e+3:t.length;continue}let e=t.slice(i).match(/^<\/?[a-zA-Z][^>]*>/);if(e){i+=e[0].length;continue}}e===`\\`&&i+1<t.length&&/[\\`*_{}[\]()#+\-.!~|>"']/.test(t[i+1])?(n.push(t[i+1]),r.push(i+1),i+=2):(e===`*`||e===`_`||e===`~`||e==="`"||(n.push(e),r.push(i)),i+=1)}}return{stripped:n.join(``),indexMap:r}}function pk(e,t){let n=String(e??``);if(!n||!t?.exact)return null;let{stripped:r,indexMap:i}=fk(n),a=dk(r,t);if(a){let e=i[a.start],t=i[a.end-1]+1;if(Number.isInteger(e)&&Number.isInteger(t)&&t>e)return{start:e,end:t}}return dk(n,t)}function mk(e,t){if(!e||!t||e.collapsed)return null;let n=document.createTreeWalker(t,NodeFilter.SHOW_TEXT,{acceptNode(e){let t=e.parentElement;return!t||t.closest(mO)?NodeFilter.FILTER_REJECT:e.nodeValue?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP}}),r=``,i=-1,a=-1,o=[],s;for(;s=n.nextNode();){let e=s.nodeValue.length,t=r.length;r+=s.nodeValue,o.push({node:s,start:t,end:t+e})}if(!r)return null;let c=(t,n,r)=>{if(t.nodeType===Node.TEXT_NODE){let e=o.find(e=>e.node===t);if(e)return e.start+Math.min(n,t.nodeValue.length)}for(let t=0;t<o.length;t+=1){let n=o[t];try{let t=e.comparePoint(n.node,0),i=e.comparePoint(n.node,n.node.nodeValue.length);if(!r&&i>=0)return n.start;r&&t<=0&&(a=n.end)}catch{}}return r?a:-1};if(i=c(e.startContainer,e.startOffset,!1),a=c(e.endContainer,e.endOffset,!0),i<0||a<=i){let t=String(e.toString()||``).trim();if(!t)return null;let n=r.indexOf(t);if(n<0)return{exact:t,prefix:``,suffix:``,ratio:.5};i=n,a=n+t.length}let l=r.slice(i,a).trim();if(!l)return null;let u=r.slice(i,a).search(/\S/),d=i+Math.max(0,u),f=d+l.length;return{exact:l,prefix:r.slice(Math.max(0,d-18),d),suffix:r.slice(f,Math.min(r.length,f+18)),ratio:r.length>0?d/r.length:0}}function hk(e,t,n,r){let i=document.createTreeWalker(e,NodeFilter.SHOW_TEXT,{acceptNode(e){let t=e.parentElement;return!t||t.closest(mO)?NodeFilter.FILTER_REJECT:e.nodeValue?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP}}),a=0,o=[],s;for(;s=i.nextNode();){let e=s.nodeValue.length,r=a,i=a+e;if(a=i,i<=t)continue;if(r>=n)break;let c=Math.max(0,t-r),l=Math.min(e,n-r);l>c&&o.push({node:s,localStart:c,localEnd:l})}if(o.length===0)return!1;let c=pO.has(r.color)?r.color:`amber`,l=!!(r.note&&String(r.note).trim()),u=null;for(let{node:e,localStart:t,localEnd:n}of o){let i=e.nodeValue,a=document.createDocumentFragment();t>0&&a.appendChild(document.createTextNode(i.slice(0,t)));let o=document.createElement(`mark`);o.className=`note-btu-hl note-btu-c-${c}${l?` note-btu-has-note`:``}`,o.setAttribute(`data-btu-mark-id`,r.id),o.setAttribute(`data-btu-color`,c),l&&o.setAttribute(`data-btu-has-note`,`1`),o.textContent=i.slice(t,n),a.appendChild(o),u=o,n<i.length&&a.appendChild(document.createTextNode(i.slice(n))),e.replaceWith(a)}if(l&&u?.parentNode){let e=document.createElement(`span`);e.className=`note-btu-badge`,e.setAttribute(`data-btu-note-id`,r.id),e.setAttribute(`title`,String(r.note).trim().slice(0,120));let t=document.createElement(`i`);t.className=`fa-regular fa-comment-dots`,t.setAttribute(`aria-hidden`,`true`),e.appendChild(t),u.after(e)}return!0}function gk(e){let t=document.createTreeWalker(e,NodeFilter.SHOW_TEXT,{acceptNode(e){let t=e.parentElement;return!t||t.closest(mO)?NodeFilter.FILTER_REJECT:e.nodeValue?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP}}),n=``,r;for(;r=t.nextNode();)n+=r.nodeValue;return n}function _k(e,t){if(!_O||!EO()||!e||t?.isSystem||t?.isReasoning)return e;let n=Number(t?.messageId);if(!Number.isInteger(n)||n<0)return e;let r=xO.get(n);if(!r||r.length===0)return e;let i=m()?.chat?.[n];if(!i)return e;let a=nk(i),o=r.filter(e=>Number(e.swipeId??0)===a);if(o.length===0)return e;try{let t=document.createElement(`template`);t.innerHTML=e;for(let e of o){let n=dk(gk(t.content),e);n&&hk(t.content,n.start,n.end,e)}return t.innerHTML}catch(t){return console.warn(`[BetterTavern UI] 渲染划词高亮失败:`,t),e}}async function vk(e){let t=Number(e);if(!Number.isInteger(t)||t<0)return;let n=m(),r=n?.chat?.[t];if(r)try{if(h()){let e=await wO();if(typeof e?.rerenderChatMessage==`function`&&e?.isBoundedChatSurfaceView?.()){e.rerenderChatMessage(t);return}}if(typeof n?.updateMessageBlock==`function`){n.updateMessageBlock(t,r,{rerenderMessage:!0});return}(await wO())?.updateMessageBlock?.(t,r,{rerenderMessage:!0})}catch(e){console.warn(`[BetterTavern UI] 重绘楼层失败:`,e)}}function yk(){let{marks:e}=ik({create:!1});return[...e]}function bk(e){let{marks:t}=ik({create:!1});return t.find(t=>t.id===e)||null}function xk(e,t){let n=m()?.chat?.[e];if(!n||!t?.exact)return null;let r=nk(n),i=(xO.get(Number(e))||[]).filter(e=>Number(e.swipeId??0)===r),a=lk(t.exact).norm;return a&&(i.find(e=>lk(e.exact).norm===a&&(!t.prefix||!e.prefix||e.prefix.slice(-8)===t.prefix.slice(-8)))||i.find(e=>{let t=lk(e.exact).norm;return t.includes(a)||a.includes(t)}))||null}async function Sk({id:e=``,mesId:t,anchor:n,color:r=`amber`,note:i=``,type:a=``}){let{ctx:o,marks:s}=ik({create:!0}),c=o?.chat?.[t];if(!c||!n?.exact)return null;let l=pO.has(r)?r:`amber`,u=String(i??``).trim(),d=a||(u?`note`:`highlight`),f=nk(c),p=tk(c.mes),m=e?s.find(t=>t.id===e):null;return m?(m.color=l,m.note=u,m.type=u?`note`:d,m.updatedAt=Date.now()):(m={id:rk(`hl`),type:d,color:l,mesId:Number(t),swipeId:f,mesSig:p,exact:n.exact,prefix:n.prefix||``,suffix:n.suffix||``,ratio:Number.isFinite(n.ratio)?Number(n.ratio.toFixed(4)):0,note:u,createdAt:Date.now()},s.push(m)),ok(),ak(),CO?.(),await vk(t),m}async function Ck(e){let{marks:t}=ik({create:!1}),n=t.findIndex(t=>t.id===e);if(n<0)return!1;let[r]=t.splice(n,1);return ok(),ak(),CO?.(),r&&await vk(r.mesId),!0}function wk(){let{bookmarks:e}=ik({create:!1});return[...e]}function Tk(e,t=``){let{ctx:n,bookmarks:r}=ik({create:!0}),i=Number(e),a=n?.chat?.[i];if(!a)return null;let o=nk(a),s=tk(a.mes),c=String(a.mes||``).replace(/<[^>]+>/g,` `).replace(/[*_`~#>-]+/g,` `).replace(/\s+/g,` `).trim().slice(0,72),l=r.find(e=>e.mesId===i&&e.swipeId===o);if(l)return t.trim()&&(l.label=t.trim()),l.updatedAt=Date.now(),ak(),CO?.(),l;let u={id:rk(`bm`),mesId:i,swipeId:o,mesSig:s,label:t.trim()||`第 ${i+1} 楼`,preview:c,createdAt:Date.now()};return r.push(u),ak(),CO?.(),u}function Ek(e){let{bookmarks:t}=ik({create:!1}),n=t.findIndex(t=>t.id===e);return n<0?!1:(t.splice(n,1),ak(),CO?.(),!0)}function eA(e){let t=m()?.chat?.[e?.mesId];if(!t)return{valid:!1,reason:`missing-floor`,swipeMismatch:!1};let n=nk(t);if(Number(e.swipeId??0)!==n)return{valid:!1,reason:`swipe-mismatch`,swipeMismatch:!0,curSwipe:n};let{stripped:r}=fk(t.mes),i=dk(r,e)||dk(t.mes,e);return{valid:!!i,reason:i?`ok`:`edited`,swipeMismatch:!1}}function tA(){return new Promise(e=>requestAnimationFrame(()=>e()))}function nA(e,t){let n=e.value||``,r=n.slice(0,t),i=Math.max(1,n.split(`
`).length),a=getComputedStyle(e),o=parseFloat(a.lineHeight)||(parseFloat(a.fontSize)||14)*1.45,s=parseFloat(a.paddingTop)||0,c=Math.max(160,e.clientWidth-(parseFloat(a.paddingLeft)||0)-(parseFloat(a.paddingRight)||0)),l=Math.max(7,(parseFloat(a.fontSize)||14)*.72),u=Math.max(12,Math.floor(c/l)),d=0;for(let e of r.split(`
`))d+=Math.max(1,Math.ceil((e.length+1)/u));let f=s+Math.max(0,d-1)*o,p=Math.max(0,e.scrollHeight-e.clientHeight);return i>1&&e.scrollHeight>o*2?Math.min(Math.max(0,e.scrollHeight-o),f):Math.min(p,f)}async function rA(e,t,n=null){let r=Number(e);if(!m()?.chat?.[r])return!1;let i=document.getElementById(`chat`),a=i?.querySelector(`.mes[mesid="${r}"]`),o=a?.querySelector(`.mes_edit`);if(!(o instanceof HTMLElement))return!1;let s=i?i.scrollTop:0,c=Number.isFinite(n)?n:(window.innerHeight||780)*.36;o.click();let l=null;for(let e=0;e<8;e+=1){await tA();let e=a.querySelector(`#curEditTextarea`);if(e instanceof HTMLTextAreaElement){l=e;break}}if(!l)return!1;let u=pk(l.value,t);try{l.focus({preventScroll:!0})}catch{l.focus()}u&&l.setSelectionRange(u.start,u.end);let d=()=>{if(!i||!l.isConnected)return;let e=u?nA(l,u.start):0;l.scrollHeight>l.clientHeight+8&&(l.scrollTop=Math.max(0,e-l.clientHeight*.35));let t=l.getBoundingClientRect().top+(e-l.scrollTop)-c;Math.abs(t)>14&&(i.scrollTop=Math.max(0,i.scrollTop+t))};i&&Math.abs(i.scrollTop-s)>40&&(i.scrollTop=s),d();let f=window.visualViewport;if(f){let e=!1,t=()=>{e=!0},n=()=>{e||d()};i?.addEventListener(`touchstart`,t,{once:!0,passive:!0}),f.addEventListener(`resize`,n,{passive:!0}),window.setTimeout(()=>{f.removeEventListener(`resize`,n),i?.removeEventListener(`touchstart`,t)},650)}return!0}function iA(e){return String(e??``).replace(/<[^>]+>/g,` `).replace(/[*_`~#>]+/g,``).replace(/\s+/g,` `).trim()}function aA(e,{maxResults:t=hO}={}){let n=String(e??``).trim();if(!n)return[];let r=n.toLowerCase(),i=m()?.chat;if(!Array.isArray(i)||i.length===0)return[];let a=[];for(let e=i.length-1;e>=0;--e){let o=i[e];if(!o||typeof o.mes!=`string`)continue;let s=iA(o.mes),c=s.toLowerCase().indexOf(r);if(c<0)continue;let l=Math.max(0,c-26),u=Math.min(s.length,c+n.length+52),d=`${l>0?`…`:``}${s.slice(l,u)}${u<s.length?`…`:``}`;if(a.push({mesId:e,isUser:!!o.is_user,name:o.name||(o.is_user?`我`:`角色`),snippet:d,matchStart:c-l+ +(l>0),matchLen:n.length,sendDate:o.send_date||``}),a.length>=t)break}return a}async function oA(){let e=m(),t=new Set,n=e?.characters?.[e?.characterId],r=n?.data?.extensions?.world;r&&t.add(r);let i=await TO(),a=String(n?.avatar||``).replace(/\.[^.]+$/,``);if(a&&Array.isArray(i?.world_info?.charLore)){let e=i.world_info.charLore.find(e=>e?.name===a);if(Array.isArray(e?.extraBooks))for(let n of e.extraBooks)n&&t.add(n)}let o=e?.chatMetadata?.world_info;if(o&&t.add(o),Array.isArray(i?.selected_world_info))for(let e of i.selected_world_info)e&&t.add(e);return[...t]}async function sA(e,{maxResults:t=gO}={}){let n=String(e??``).trim().toLowerCase();if(!n)return[];let r=await TO();if(typeof r?.loadWorldInfo!=`function`)return[];let i=await oA(),a=[];for(let e of i){let i=null;try{i=await r.loadWorldInfo(e)}catch{continue}let o=i?.entries;if(o&&typeof o==`object`)for(let r of Object.values(o)){if(!r||r.disable)continue;let i=Array.isArray(r.key)?r.key.join(`, `):String(r.key||``),o=String(r.comment||``),s=String(r.content||``);if((i.toLowerCase().includes(n)||o.toLowerCase().includes(n)||s.toLowerCase().includes(n))&&(a.push({bookName:e,uid:r.uid,title:o||i||`条目 #${r.uid}`,keys:i,content:s.slice(0,180)}),a.length>=t))return a}}return a}function cA(e,{markId:t=``,query:n=``}={}){if(!e)return;let r=e;if(t){let n=e.querySelector(`.note-btu-hl[data-btu-mark-id="${CSS.escape(t)}"]`);n&&(r=n)}r.scrollIntoView({behavior:`smooth`,block:`center`}),e.classList.remove(`st-btu-jump-flash`),e.offsetWidth,e.classList.add(`st-btu-jump-flash`),window.setTimeout(()=>e.classList.remove(`st-btu-jump-flash`),1700),t&&r!==e&&(r.classList.remove(`st-btu-mark-flash`),r.offsetWidth,r.classList.add(`st-btu-mark-flash`),window.setTimeout(()=>r.classList.remove(`st-btu-mark-flash`),1700)),n&&(e.dataset.btuJumpQuery=n,window.setTimeout(()=>delete e.dataset.btuJumpQuery,1800))}async function lA(e,{swipeId:t=null,markId:n=``,query:r=``}={}){let i=Number(e),a=m(),o=a?.chat;if(!Array.isArray(o)||!o[i])return!1;let s=document.getElementById(`chat`);if(!s)return!1;let c=s.querySelector(`.mes[mesid="${i}"]`);if(!c){let e=await wO();if(h()&&e?.isBoundedChatSurfaceView?.()&&typeof e?.jumpBoundedChatSurfaceToMessage==`function`)c=e.jumpBoundedChatSurfaceToMessage(i);else if(typeof e?.showMoreMessages==`function`){let t=s.querySelector(`.mes[mesid]`),n=t?Number(t.getAttribute(`mesid`)):o.length,r=Math.max(1,n-i+4);await e.showMoreMessages(r),c=s.querySelector(`.mes[mesid="${i}"]`)}}return c?(Number.isInteger(t)&&t>=0&&nk(o[i])!==t&&Array.isArray(o[i].swipes)&&t<o[i].swipes.length&&(typeof a?.swipe?.to==`function`&&await a.swipe.to(null,void 0,{forceMesId:i,forceSwipeId:t,source:`swipe_picker`}),c=s.querySelector(`.mes[mesid="${i}"]`)||c),cA(c,{markId:n,query:r}),!0):!1}function uA({onChange:e}={}){CO=typeof e==`function`?e:null,_O=!0;let t=m();if(!vO&&t?.messageFormatter?.addHook)try{let e=t.messageFormatter.order?.LATE??90,n=t.messageFormatter.stage?.AFTER_MARKDOWN??`afterMarkdown`;t.messageFormatter.addHook(_k,{stage:n,order:e}),vO=!0}catch(e){console.warn(`[BetterTavern UI] 注册 MessageFormatter 钩子失败:`,e)}ok(),fA();let n=t?.eventSource,r=t?.eventTypes;if(n&&r&&SO.length===0){let e=()=>{sk()},t=()=>{sk()},i=()=>{CO?.()};for(let[a,o]of[[`CHAT_CHANGED`,e],[`MESSAGE_DELETED`,t],[`MESSAGE_SWIPED`,i],[`MESSAGE_EDITED`,i]]){let e=r[a];e&&(n.on(e,o),SO.push([n,e,o]))}}}function dA(){_O=!1,CO=null;for(let[e,t,n]of SO)try{e.removeListener?.(t,n)}catch{}SO=[],xO=new Map}function fA(){if(!_O||!EO()||xO.size===0)return;let e=document.getElementById(`chat`);if(!e)return;let t=m();for(let n of e.querySelectorAll(`:scope > .mes[mesid]`)){let e=Number(n.getAttribute(`mesid`));if(!xO.has(e))continue;let r=t?.chat?.[e];if(!r)continue;let i=nk(r);xO.get(e).some(e=>Number(e.swipeId??0)===i)&&(n.querySelector(`.note-btu-hl`)||vk(e))}}var pA=`BetterTavern UI`,mA=`better-tavern-ui:native-theme-migrated:v2`,hA=`better-tavern-ui:native-theme-revs:v1`,gA=`/* BetterTavern Built-in Theme:`,_A=0,vA=null,yA=!1,bA=new Map;function xA(e){let t=0x811c9dc5,n=String(e??``);for(let e=0;e<n.length;e+=1)t^=n.charCodeAt(e),t=Math.imul(t,16777619);return(t>>>0).toString(36)}function SA(e,t=null){return e?.nativeThemeRev!==void 0&&e?.nativeThemeRev!==null?String(e.nativeThemeRev):xA(t?.custom_css??``)}function CA(e,t,n=null){let r=SA(e,n),i=String(t?.variant??e?.defaultOptions?.variant??``).trim();return`${e?.id||`skin`}:${i||`default`}:${r}`}function wA(e,t,{overrideName:n=``}={}){if(typeof e?.buildNativeTheme!=`function`)return null;let r=e.buildNativeTheme(t);if(!r||typeof r!=`object`)return null;let i={...r},a=String(r.name||`BetterTavern - ${e.label}`);i.name=n?String(n).trim():pA;let o=CA(e,t,i),s=String(i.custom_css??``);return s=s.includes(`[btu-rev:`)?s.replace(/\[btu-rev:[^\]]*\]/g,`[btu-rev:${o}]`):`${gA} ${i.name} [btu-rev:${o}] */
${s}`,i.custom_css=s,{themeObj:i,expectedRev:o,defaultExportName:a}}function TA(e,t,{managed:n=!0}={}){if(n&&typeof e?.buildNativeTheme==`function`)return pA;if(typeof e?.getNativeThemeName==`function`){let n=e.getNativeThemeName(t);if(n)return String(n)}return e?.nativeThemeName?String(e.nativeThemeName):typeof e?.buildNativeTheme==`function`?String(e.buildNativeTheme(t)?.name||``):``}function EA(e){let t=String(e??``).trim();return t?t===`BetterTavern UI`||function(e){return S9().has(String(e??``))}(t):!1}function ej(){try{let e=localStorage.getItem(hA);if(!e)return{};let t=JSON.parse(e);return t&&typeof t==`object`&&!Array.isArray(t)?t:{}}catch{return{}}}function tj(e,t){if(e&&t)try{let n=ej();if(n[e]===String(t))return;n[e]=String(t),localStorage.setItem(hA,JSON.stringify(n))}catch{}}async function nj(e){let t=globalThis.__TAURITAVERN_PANEL_RUNTIME__,n=document.getElementById(`user-settings-block`),r=n?.dataset?.ttRuntimeSlotId||`panel:user-settings-block`,i=!!(t&&n?.isConnected&&r&&typeof t.setVisible==`function`),a=!1;if(i&&(!document.getElementById(`themes`)||!document.getElementById(`customCSS`)))try{t.setVisible(r,!0),t.reconcile?.(),a=!0;let e=Date.now()+480;for(;!document.getElementById(`themes`)&&Date.now()<e;)await new Promise(e=>window.setTimeout(e,30))}catch{}try{return await e()}finally{if(a&&n?.isConnected&&!n.classList.contains(`openDrawer`)&&!n.classList.contains(`st-ws-hosted`))try{t.setVisible(r,!1),t.reconcile?.()}catch{}}}function rj(){let e=document.getElementById(`themes`);return e instanceof HTMLSelectElement?[...e.options].map(e=>String(e.value??``)).filter(Boolean):[]}function ij(e,t=document.getElementById(`themes`)){return String(e?.power_user?.theme||m()?.powerUserSettings?.theme||(t instanceof HTMLSelectElement?t.value:``)||``).trim()}async function aj(){try{return await a(()=>import(`/scripts/power-user.js`),[],import.meta.url)}catch{return null}}function oj(e,t,n){if(typeof n?.getThemeObject!=`function`)return t;let r=n.getThemeObject(e);for(let e of Object.keys(t))Object.hasOwn(r,e)&&(r[e]=t[e]);return r.name=e,r}async function sj(e,t,n){try{let r=m(),i=oj(e,t,n);return!!(await fetch(`/api/themes/save`,{method:`POST`,headers:r?.getRequestHeaders?r.getRequestHeaders():{"Content-Type":`application/json`},body:JSON.stringify(i)})).ok}catch(e){return console.warn(`[BetterTavern UI] 保存内置主题失败:`,e),!1}}var cj=[[`main_text_color`,`--SmartThemeBodyColor`],[`italics_text_color`,`--SmartThemeEmColor`],[`underline_text_color`,`--SmartThemeUnderlineColor`],[`quote_text_color`,`--SmartThemeQuoteColor`],[`blur_tint_color`,`--SmartThemeBlurTintColor`],[`chat_tint_color`,`--SmartThemeChatTintColor`],[`user_mes_blur_tint_color`,`--SmartThemeUserMesBlurTintColor`],[`bot_mes_blur_tint_color`,`--SmartThemeBotMesBlurTintColor`],[`shadow_color`,`--SmartThemeShadowColor`],[`border_color`,`--SmartThemeBorderColor`]];function lj(e,t){if(!e?.name||typeof e.custom_css!=`string`)return!1;let n=t?.power_user;if(n&&n.theme!==e.name)return!1;let r=String(n?.custom_css??``).trim();if(r&&!r.startsWith(gA))return!1;let i=!1,a=document.documentElement?.style;for(let[t,r]of cj){let o=e[t];if(typeof o==`string`&&o&&(n&&n[t]!==o&&(n[t]=o,i=!0),a)){if(a.setProperty(r,o),t===`main_text_color`){let e=o.match(/\(([^)]+)\)/)?.[1]?.split(`,`).map(e=>e.trim())||[];e.length>=3&&(a.setProperty(`--SmartThemeCheckboxBgColorR`,e[0]),a.setProperty(`--SmartThemeCheckboxBgColorG`,e[1]),a.setProperty(`--SmartThemeCheckboxBgColorB`,e[2]),e[3]!==void 0&&a.setProperty(`--SmartThemeCheckboxBgColorA`,e[3]))}else t===`blur_tint_color`&&document.querySelector(`meta[name=theme-color]`)?.setAttribute(`content`,o)}}if(r===e.custom_css.trim())return i;let o=document.getElementById(`customCSS`);o instanceof HTMLTextAreaElement&&(o.value=e.custom_css,o.dispatchEvent(new Event(`input`,{bubbles:!0}))),n&&n.custom_css!==e.custom_css&&(n.custom_css=e.custom_css);let s=document.getElementById(`custom-style`);return s&&s.textContent!==e.custom_css&&(s.textContent=e.custom_css),!0}async function uj(e,t,{currentNativeTheme:n=``,puMod:r=null,overrideName:i=``}={}){let a=wA(e,t,{overrideName:i});if(!a?.themeObj?.name)return{ok:!1,themeObj:null,expectedRev:``};let{themeObj:o,expectedRev:s}=a,c=o.name,l=r||await aj();if(rj().includes(c)){let e=ej()[c],t=n===c?String(l?.power_user?.custom_css??``):``,r=n===c&&t.trimStart().startsWith(gA)&&!t.includes(`[btu-rev:${s}]`);return(e!==s||r)&&await sj(c,o,l)&&(tj(c,s),bA.set(c,{themeObj:o,expectedRev:s}),n===c&&lj(o,l)),{ok:!0,themeObj:o,expectedRev:s}}let u=document.getElementById(`ui_preset_import_file`);if(u instanceof HTMLInputElement&&typeof DataTransfer==`function`)try{let e=new File([JSON.stringify(o,null,2)],`${c}.json`,{type:`application/json`}),t=new DataTransfer;t.items.add(e),u.files=t.files,_A+=1;try{u.dispatchEvent(new Event(`change`,{bubbles:!0}))}finally{_A=Math.max(0,_A-1)}let n=Date.now()+4e3;for(;Date.now()<n;){if(rj().includes(c))return tj(c,s),{ok:!0,themeObj:o,expectedRev:s};await new Promise(e=>window.setTimeout(e,60))}}catch(e){console.warn(`[BetterTavern UI] 通过原生导入管道安装内置主题失败，尝试直接保存:`,e)}if(!await sj(c,o,l))return{ok:!1,themeObj:o,expectedRev:s};let d=document.getElementById(`themes`);if(d instanceof HTMLSelectElement&&![...d.options].some(e=>e.value===c)){let e=document.createElement(`option`);e.value=c,e.textContent=c,d.appendChild(e)}return tj(c,s),bA.set(c,{themeObj:o,expectedRev:s}),{ok:!0,themeObj:o,expectedRev:s}}async function dj(e){if(!e)return!1;let t=document.getElementById(`themes`),n=await aj();_A+=1;try{if(t instanceof HTMLSelectElement&&[...t.options].some(t=>t.value===e))try{let r=globalThis.jQuery||globalThis.$;typeof r==`function`?r(t).val(e).trigger(`change`):(t.value=e,t.dispatchEvent(new Event(`change`,{bubbles:!0})));let i=ij(n,t);if(!i||i===e)return!0}catch(e){console.warn(`[BetterTavern UI] 触发 #themes 切换异常:`,e)}if(typeof n?.applyGlobalTheme==`function`)try{return n.applyGlobalTheme(e),!0}catch(e){console.warn(`[BetterTavern UI] applyGlobalTheme 失败:`,e)}return!1}finally{_A=Math.max(0,_A-1)}}var fj=Promise.resolve();function pj({skin:e,skinScope:t,userAction:n=!1,prevNativeTheme:r=``}={}){let i={switched:!1,targetName:``};return fj=fj.catch(()=>{}).then(async()=>{let a=j(),o=x9(e??a.skin),s=(t??a.skinScope)===`shell`?`shell`:`all`,c=!!(o?.capabilities?.reader&&typeof o.buildNativeTheme==`function`&&s===`all`);return await nj(async()=>{let e=await aj(),t=ij(e,document.getElementById(`themes`));if(c){let n=w9(o,ar(o.id)),r=TA(o,n);if(!r)return;t&&!EA(t)&&a.prevNativeTheme!==t&&ir(`prevNativeTheme`,t);let{ok:s,themeObj:c,expectedRev:l}=await uj(o,n,{currentNativeTheme:t,puMod:e});if(s&&t!==r&&await dj(r)&&(i={switched:!0,targetName:r}),s&&c){let t=String(e?.power_user?.custom_css??``);(bA.has(r)||t.trimStart().startsWith(gA)&&!t.includes(`[btu-rev:${l}]`))&&lj(c,e)}}else if(n&&EA(t)){let e=rj(),n=String(r||j().prevNativeTheme||``).trim(),a=n&&!EA(n)&&(e.length===0||e.includes(n))&&n||e.find(e=>/^Default\b/i.test(e)&&!EA(e))||e.find(e=>!EA(e))||``;a&&a!==t&&await dj(a)&&(i={switched:!0,targetName:a})}}),i})}async function mj(){let e=j(),t=x9(e.skin);if(!t?.capabilities?.reader||e.skinScope===`shell`||typeof t.buildNativeTheme!=`function`)return!1;let n=w9(t,ar(t.id)),r=pA,i=CA(t,n);if(i&&ej()[r]===i)return!1;let a=!1;return await(fj=fj.catch(()=>{}).then(async()=>{await nj(async()=>{if(rj().length===0)return;let e=await aj(),i=document.getElementById(`themes`),o=String(e?.power_user?.theme||(i instanceof HTMLSelectElement?i.value:``)||``).trim();if(o!==r)return;let{ok:s}=await uj(t,n,{currentNativeTheme:o,puMod:e});a=s})})),a}function hj(e){if(_A>0)return;let t=e.target;if(!(t instanceof HTMLSelectElement)||t.id!==`themes`)return;let n=String(t.value||``).trim();if(!n)return;let r=j(),i=x9(r.skin);if(!i?.capabilities?.reader||r.skinScope===`shell`||TA(i,w9(i,ar(i.id)))===n)return;let a=C9(n);a?(ir(`skin`,a.skin.id),a.optionsPatch&&or(a.skin.id,a.optionsPatch)):(ir(`prevNativeTheme`,n),ir(`skinScope`,`shell`)),vA?.({selectedName:n,matchedSkinId:a?.skin?.id||``})}function gj({onExternalThemeChange:e}={}){vA=typeof e==`function`?e:null,yA||(yA=!0,document.addEventListener(`change`,hj,!1))}function _j(){yA&&(document.removeEventListener(`change`,hj,!1),yA=!1),vA=null}async function vj({skinId:e=j().skin,customName:t=``}={}){let n=x9(e);if(!n?.capabilities?.reader||typeof n.buildNativeTheme!=`function`)return{ok:!1,name:``,reason:`当前主题不支持导出为酒馆主题`};let r=w9(n,ar(n.id)),i=wA(n,r),a=String(t||i?.defaultExportName||`BetterTavern - ${n.label}`).trim(),o={ok:!1,name:a};return await(fj=fj.catch(()=>{}).then(async()=>{await nj(async()=>{let e=await aj(),{ok:t}=await uj(n,r,{currentNativeTheme:ij(e),puMod:e,overrideName:a});t&&(o={ok:!0,name:a})})})),o}async function yj(){try{if(localStorage.getItem(mA)===`1`)return!1}catch{}let e=j(),t=x9(e.skin);if(!(t?.capabilities?.reader&&e.skinScope!==`shell`)){try{localStorage.setItem(mA,`1`)}catch{}return!1}let n=!1;return await nj(async()=>{if(rj().length!==0){await pj({skin:t.id,skinScope:`all`,userAction:!1}),n=!0;try{localStorage.setItem(mA,`1`)}catch{}}}),n}var bj=import.meta.url,xj=bj.lastIndexOf(`/dist/`),Sj=new URL(xj>=0?bj.slice(0,xj+1):`../`,bj),Cj=xj>=0?new URL(`dist/`,Sj):Sj,wj=`st-modern-skin-vars`,Tj=`.st-shell-root`,Ej=`:is(dialog.popup, .popup, #dialogue_popup, #select_chat_popup, #character_popup, #world_popup, #WorldInfo, #completion_prompt_manager_popup, #movingDivs, #logprobsViewer, .select2-container--open, .select2-dropdown, #options, #extensionsMenu, #character_context_menu, #export_format_popup, .list-group, .actionButtonsModal, .autoComplete, .autoComplete-details, #toast-container)`,eM=0,tM=``,nM=``,rM=new Set,iM=new Set,Q={seq:0,skinId:``,keepBehindWorkspace:!1,keepInReader:!1,container:null,controller:null,payload:null,paused:!0,bodyObserver:null,visListener:null,motionMql:null,motionListener:null};function aM(){try{return!!window.matchMedia?.(`(prefers-reduced-motion: reduce)`)?.matches}catch{return!1}}function oM(){let e=document.body;return e?!e.classList.contains(`st-shelf-open`)&&Q.keepInReader&&!!Q.skinId&&e.dataset.rdSkin===Q.skinId:!1}function sM(){let e=document.body;if(!e||document.hidden)return!0;let t=e.classList.contains(`st-shelf-open`),n=oM();return!!(!t&&!n||e.classList.contains(`st-ws-open`)&&(!t||!Q.keepBehindWorkspace)||e.classList.contains(`st-modal-open`)||e.classList.contains(`st-vgrid-scrolling`))}function cM(){if(Q.bodyObserver?.disconnect(),Q.bodyObserver=null,Q.visListener&&(document.removeEventListener(`visibilitychange`,Q.visListener),Q.visListener=null),Q.motionMql&&Q.motionListener)try{Q.motionMql.removeEventListener?.(`change`,Q.motionListener)}catch{}Q.motionMql=null,Q.motionListener=null}function lM(){let e=Q.controller,t=sM(),n=aM(),r=oM(),i=!!Q.payload?.reducedMotion,a=!!Q.payload?.inReader;if(Q.payload&&(n!==i||r!==a)){Q.payload={...Q.payload,reducedMotion:n,inReader:r};try{e?.update?.(Q.payload)}catch{}}if(t!==Q.paused){Q.paused=t;try{e?.setPaused?.(t)}catch{}}}function uM(){cM(),document.body&&typeof MutationObserver==`function`&&(Q.bodyObserver=new MutationObserver(()=>lM()),Q.bodyObserver.observe(document.body,{attributes:!0,attributeFilter:[`class`,`data-rd-skin`]})),Q.visListener=()=>lM(),document.addEventListener(`visibilitychange`,Q.visListener);try{let e=window.matchMedia?.(`(prefers-reduced-motion: reduce)`)??null;e&&(Q.motionMql=e,Q.motionListener=()=>lM(),e.addEventListener?.(`change`,Q.motionListener))}catch{}}function dM(){Q.seq+=1;let e=Q.controller;if(Q.controller=null,Q.skinId=``,Q.keepBehindWorkspace=!1,Q.keepInReader=!1,Q.container=null,Q.payload=null,Q.paused=!0,cM(),e&&typeof e.destroy==`function`)try{e.destroy()}catch{}document.body&&`skinFxManaged`in document.body.dataset&&delete document.body.dataset.skinFxManaged}function fM(e=null,t=null){let n=j(),r=x9(e??n.skin),i=n.fxLevel===`static`||n.fxLevel===`off`?n.fxLevel:`dynamic`,a=document.querySelector(`#st-shelf > .st-shelf-fx`);if(!r||typeof r.mountFx!=`function`||i===`off`||!(a instanceof HTMLElement)){dM();return}let o=eS(r,t??ar(r.id)),s=!!r.keepFxBehindWorkspace,c=!!r.keepFxInReader,l=document.body,u=!!(l&&!l.classList.contains(`st-shelf-open`)&&c&&l.dataset.rdSkin===r.id),d={skinId:r.id,options:o.options,variant:o.variant,fxLevel:i,reducedMotion:aM(),inReader:u};if(l&&l.dataset.skinFxManaged!==`1`&&(l.dataset.skinFxManaged=`1`),Q.skinId===r.id&&Q.container===a){Q.keepBehindWorkspace=s,Q.keepInReader=c;let e=sM();if(Q.payload=d,Q.paused=e,Q.controller)try{Q.controller.update?.(d),Q.controller.setPaused?.(e)}catch{}return}dM();let f=++Q.seq;Q.skinId=r.id,Q.keepBehindWorkspace=s,Q.keepInReader=c,Q.container=a,Q.payload=d,Q.paused=sM(),document.body&&(document.body.dataset.skinFxManaged=`1`),uM();let p={getState:()=>Q.payload||d,isPaused:()=>sM()};Promise.resolve().then(()=>r.mountFx(a,p)).then(e=>{if(f!==Q.seq||!a.isConnected){try{e?.destroy?.()}catch{}return}Q.controller=e||null;let t=sM();if(Q.paused=t,e)try{e.update?.(Q.payload||d),e.setPaused?.(t)}catch{}}).catch(e=>{f===Q.seq&&(console.warn(`[BetterTavern UI] 皮肤特效挂载失败，已降级为静态外观:`,e),document.body&&`skinFxManaged`in document.body.dataset&&delete document.body.dataset.skinFxManaged)})}function pM(e){for(let t of[...iM])try{t(e)}catch{}}function mM(e){return typeof e==`function`?(iM.add(e),()=>iM.delete(e)):()=>{}}function hM(e,t,n={}){let r=e===`light`,i=t[`--sh-fg`]||(r?`#181c24`:`#ececf2`),a=t[`--sh-fg2`]||(r?`#525a68`:`rgba(236, 236, 242, 0.72)`),o=t[`--sh-accent`]||(r?`#0066cc`:`#4e94ff`),s=t[`--sh-accent-fg`]||o,c=t[`--sh-primary-fg`]||`#ffffff`,l=t[`--sh-line-strong`]||(r?`#cdd3df`:`rgba(255, 255, 255, 0.16)`),u=t[`--sh-bg-solid`]||(r?`#f7f8fa`:`#1f2027`),d=t[`--sh-bg-side`]||u,f=t[`--sh-bg-main`]||u,p=t[`--sh-bg-card`]||u,m=t[`--sh-bg-card-hover`]||p,h=t[`--sh-bg-input`]||d,g=t[`--sh-hover`]||(r?`rgba(15, 23, 42, 0.05)`:`rgba(255, 255, 255, 0.07)`);return{...r?{"--sh-scroll-thumb":`#7d7e87`,"--sh-scroll-thumb-hover":`#676872`,"--SmartThemeBodyColor":i,"--SmartThemeEmColor":a,"--SmartThemeUnderlineColor":o,"--SmartThemeQuoteColor":s,"--SmartThemeBorderColor":l,"--SmartThemeBlurTintColor":p,"--SmartThemeChatTintColor":d,"--SmartThemeUserMesBlurTintColor":h,"--SmartThemeBotMesBlurTintColor":p,"--SmartThemeShadowColor":`transparent`,"--SmartThemeCheckboxTickColor":c,"--active":o,"--black30a":`rgba(15, 23, 42, 0.045)`,"--black50a":`rgba(15, 23, 42, 0.075)`,"--black70a":`rgba(15, 23, 42, 0.12)`,"--black90a":`rgba(15, 23, 42, 0.18)`,"--grey10":`#e5e8ef`,"--grey30":`#d0d5e0`,"--grey30a":`rgba(15, 23, 42, 0.08)`,"--grey50":`#9aa3b2`,"--grey70":`#6b7280`,"--grey7070a":`rgba(15, 23, 42, 0.14)`,"--greyCAIbg":h,"--white20a":`rgba(15, 23, 42, 0.05)`,"--white30a":`rgba(15, 23, 42, 0.09)`,"--white50a":`rgba(15, 23, 42, 0.48)`,"--white70a":`rgba(15, 23, 42, 0.72)`,"--white100":i,"--main-text-color":i,"--italics-text-color":a,"--quote-text-color":s,"--code-bg-color":h,"--code-text-shadow":`transparent`,"--chat-tint-color":f,"--blur-tint-color":d,"--border-color":l,"--button-hover-bg":g,"--button-hover-border":o,"--extensions_settings-box-shadow":`transparent`}:{"--sh-scroll-thumb":`#7d7e87`,"--sh-scroll-thumb-hover":`#93949f`,"--SmartThemeBodyColor":i,"--SmartThemeEmColor":o,"--SmartThemeUnderlineColor":s,"--SmartThemeQuoteColor":o,"--SmartThemeBorderColor":l,"--SmartThemeBlurTintColor":p,"--SmartThemeChatTintColor":u,"--SmartThemeUserMesBlurTintColor":p,"--SmartThemeBotMesBlurTintColor":f,"--SmartThemeShadowColor":`transparent`,"--SmartThemeCheckboxTickColor":c,"--active":o,"--black30a":`rgba(0, 0, 0, 0.24)`,"--black50a":`rgba(0, 0, 0, 0.42)`,"--black70a":`rgba(0, 0, 0, 0.62)`,"--black90a":`rgba(0, 0, 0, 0.8)`,"--grey10":`#2b313a`,"--grey30":`#3d4551`,"--grey30a":`rgba(220, 226, 238, 0.1)`,"--grey50":`#6e7580`,"--grey70":`#9da3ac`,"--grey7070a":`rgba(220, 226, 238, 0.16)`,"--greyCAIbg":d,"--white20a":`rgba(220, 226, 238, 0.08)`,"--white30a":`rgba(220, 226, 238, 0.14)`,"--white50a":`rgba(220, 226, 238, 0.5)`,"--white70a":`rgba(220, 226, 238, 0.74)`,"--white100":i,"--main-text-color":i,"--italics-text-color":o,"--quote-text-color":o,"--code-bg-color":h,"--code-text-shadow":`transparent`,"--chat-tint-color":u,"--blur-tint-color":p,"--border-color":l,"--button-hover-bg":m,"--button-hover-border":o,"--extensions_settings-box-shadow":`transparent`},...n&&typeof n==`object`?n:null}}function gM(){let e=document.getElementById(wj);if(e instanceof HTMLStyleElement)return e;e=document.createElement(`style`),e.id=wj,e.dataset.stModernSkinVars=`1`;let t=document.head.querySelector(`link[data-st-modern-skin-css]`);return t?document.head.insertBefore(e,t):document.head.appendChild(e),e}function _M(e){if(!e||typeof e!=`object`)return{};let t={};return e.aspectRatio&&(t[`--st-card-aspect`]=String(e.aspectRatio)),e.radiusCard&&(t[`--st-r-card`]=String(e.radiusCard)),e.cardGap&&(t[`--st-card-gap`]=String(e.cardGap)),e.cardBorder&&(t[`--st-card-border`]=String(e.cardBorder)),e.cardShadow&&(t[`--st-card-shadow`]=String(e.cardShadow)),t}function vM(e,t,n=null){if(!e||!t?.vars){document.getElementById(wj)?.remove();return}let r=t.tone===`light`?`light`:`dark`,i={...t.vars||{},...n?.variant?.vars||{},..._M(n?.shelfLayout)},a={"--sh-bg-bar-float":i[`--sh-bg-rail`]||i[`--sh-bg-card`]||i[`--sh-bg-solid`],"--sh-bg-drawer":i[`--sh-bg-side`]||i[`--sh-bg-solid`],"--sh-bg-popover":i[`--sh-bg-card`]||i[`--sh-bg-solid`],"--sh-bg-modal":i[`--sh-bg-main`]||i[`--sh-bg-solid`],"--sh-bar-blur":`none`,...i,...hM(r,i,t.nativeOverrides)},o=[`    color-scheme: ${r};`];for(let[e,t]of Object.entries(a))e.startsWith(`--`)&&t!=null&&t!==``&&o.push(`    ${e}: ${t};`);let s=[[`body.st-modern[data-sh-skin='${e}'] ${Tj},`,`body.st-modern[data-popup-skin='${e}'] ${Ej} {`,...o,`}`].join(`
`)];if(t.readerVars&&typeof t.readerVars==`object`){let n=[];for(let[e,r]of Object.entries(t.readerVars))e.startsWith(`--`)&&r!=null&&r!==``&&n.push(`    ${e}: ${r};`);n.length>0&&s.push([`body.st-modern[data-rd-skin='${e}'] {`,...n,`}`].join(`
`))}let c=s.join(`

`),l=gM();l.textContent!==c&&(l.textContent=c)}function yM(){let e=document.body;if(e){for(let t of rM)e.removeAttribute(t);rM.clear()}}function bM(e,t,n=null){let r=document.body;if(!r)return;let i=n||eS(e,t),a=j().fxLevel||`dynamic`,o=new Map;i.variant?.id&&o.set(`data-skin-variant`,i.variant.id),i.surfaceStyle&&i.surfaceStyle!=="default"&&o.set(`data-skin-surface`,i.surfaceStyle),i.iconSet&&i.iconSet!=="default"&&o.set(`data-skin-icon-set`,i.iconSet),o.set(`data-fx-level`,a),a!==`off`&&i.fxPreset&&i.fxPreset!==`none`&&o.set(`data-skin-fx`,i.fxPreset);let s=[i.variant?.bodyAttrs,typeof e?.getBodyAttrs==`function`?e.getBodyAttrs(i.options,i.variant):null];for(let e of s)if(e&&typeof e==`object`)for(let[t,n]of Object.entries(e)){if(!t||n==null||n===``)continue;let e=t.startsWith(`data-`)?t:`data-skin-${t}`;o.set(e,String(n))}for(let e of[...rM])o.has(e)||(r.removeAttribute(e),rM.delete(e));for(let[e,t]of o)r.getAttribute(e)!==t&&r.setAttribute(e,t),rM.add(e)}function xM(e=null){for(let t of document.head.querySelectorAll(`link[data-st-modern-skin-css], link[data-st-modern-theme]`))t!==e&&t.remove()}function SM(e,{forceReload:t=!1,cacheBust:n=``}={}){let r=++eM,i=e?.capabilities?.shell&&e.shellCss?String(e.shellCss):``;if(!i)return nM=tM=``,xM(),Promise.resolve();let a=new URL(i,Cj).href,o=document.head.querySelector(`link[data-st-modern-skin-css='${e.id}']`);if(!t&&o&&tM===e.id&&nM===a)return xM(o),Promise.resolve();let s=n||Date.now().toString(36),c=document.createElement(`link`);return c.rel=`stylesheet`,c.dataset.stModernSkinCss=e.id,c.href=`${a}?b=${encodeURIComponent(s)}`,new Promise(t=>{let n=n=>{r===eM?(n&&(tM=e.id,nM=a,xM(c)),t()):(c.remove(),t())};c.onload=()=>n(!0),c.onerror=()=>{console.warn(`[BetterTavern UI] 皮肤样式表加载失败:`,i),n(!1)},document.head.appendChild(c)})}function CM(e=j()){try{let t=x9(e?.skin);if(t?.capabilities?.shell&&typeof t.getBootBg==`function`){let n=eS(t,e?.skinOptions?.[t.id]),r=t.getBootBg(n.options,n.variant);if(r)return r}let n=getComputedStyle(document.body).backgroundColor;if(n&&n!==`rgba(0, 0, 0, 0)`&&n!==`transparent`)return n}catch{}return`#1e1f22`}function wM(){dM(),eM+=1,nM=tM=``,document.getElementById(wj)?.remove(),xM(),yM(),document.body&&(delete document.body.dataset.shSkin,delete document.body.dataset.rdSkin,delete document.body.dataset.popupSkin,document.body.classList.remove(`st-skin-popup`))}function TM(e=j().skin,t=null,{silent:n=!1}={}){let r=x9(e),i=eS(r,t??(r?ar(r.id):{}));if(!r?.capabilities?.shell){vM(null,null),bM(r,i.options,i);return}let a=typeof r.resolveTokens==`function`?r.resolveTokens(i.options,i.variant):null;if(vM(r.id,a,i),bM(r,i.options,i),fM(r.id,i.options),!n&&t===null){let e=j().skinScope===`shell`?`shell`:`all`;pM({phase:`tokens`,skinId:r.id,variantId:i.variant?.id||``,scope:e})}}function EM({onThemeReady:e,syncNative:t=!1,forceReloadCss:n=!1,cacheBust:r=``,prevNativeTheme:i=``}={}){let a=j(),o=x9(a.skin),s=a.skinScope===`shell`?`shell`:`all`,c=!!o?.capabilities?.shell,l=!!o?.capabilities?.reader,u=c?o.id:``,d=l&&s===`all`?o.id:``;document.body&&(u?document.body.dataset.shSkin!==u&&(document.body.dataset.shSkin=u):`shSkin`in document.body.dataset&&delete document.body.dataset.shSkin,d?document.body.dataset.rdSkin!==d&&(document.body.dataset.rdSkin=d):`rdSkin`in document.body.dataset&&delete document.body.dataset.rdSkin);let f=eS(o,ar(o.id));if(c){let e=typeof o.resolveTokens==`function`?o.resolveTokens(f.options,f.variant):null;vM(o.id,e,f),bM(o,f.options,f)}else vM(``,null),bM(o,f.options,f);Tr(),fM(o.id,f.options),pM({phase:`sync`,skinId:o.id,variantId:f.variant?.id||``,scope:s,nativeSwitched:!1});let p=SM(o,{forceReload:n,cacheBust:r}),m=t?pj({skin:o.id,skinScope:s,userAction:!0,prevNativeTheme:i}).catch(()=>({switched:!1,targetName:``})):Promise.resolve({switched:!1,targetName:``});return Promise.all([p.catch(()=>{}),m]).then(([,t])=>{let n=!!t?.switched;pM({phase:`ready`,skinId:o.id,scope:s,nativeSwitched:n}),e?.()})}var eN=`st-qr-autohide-style`,tN=`custom-style`,nN=`[btu-rev:`,rN=`/* BetterTavern UI · 自动隐藏快速回复栏 */
body.st-modern.st-qr-autohide #send_form {
    position: relative;
    overflow: visible !important;
}

body.st-modern.st-qr-autohide #qr--popoutTrigger {
    flex-grow: 1;
    max-width: 100%;
    max-height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 5px;
}

body.st-modern.st-qr-autohide #qr--bar#qr--bar#qr--bar {
    position: absolute !important;
    top: auto !important;
    bottom: 100% !important;
    left: 0 !important;
    right: 0 !important;
    width: 100% !important;
    z-index: 0 !important;
    height: auto !important;
    min-height: 0 !important;
    max-height: 0 !important;
    margin-top: 0 !important;
    margin-bottom: 0 !important;
    padding-top: 0 !important;
    padding-bottom: 0 !important;
    overflow: hidden !important;
    opacity: 0 !important;
    box-sizing: border-box !important;
    transition:
        max-height 240ms ease,
        opacity 180ms ease,
        padding-top 240ms ease,
        padding-bottom 240ms ease !important;
}

body.st-modern.st-qr-autohide #qr--bar#qr--bar#qr--bar:empty {
    display: none !important;
}

body.st-modern.st-qr-autohide #form_sheld:has(#send_textarea:focus-within) #qr--bar#qr--bar#qr--bar:has(:not(.qr--buttons):not(#qr--popoutTrigger)),
body.st-modern.st-qr-autohide #send_form:has(#send_textarea:focus-within) #qr--bar#qr--bar#qr--bar:has(:not(.qr--buttons):not(#qr--popoutTrigger)),
body.st-modern.st-qr-autohide #qr--bar#qr--bar#qr--bar:has(:not(.qr--buttons):not(#qr--popoutTrigger)):focus-within,
body.st-modern.st-qr-autohide #qr--bar#qr--bar#qr--bar:has(:not(.qr--buttons):not(#qr--popoutTrigger)):active {
    max-height: 92px !important;
    padding-top: 4px !important;
    padding-bottom: 6px !important;
    z-index: 100 !important;
    overflow-x: auto !important;
    overflow-y: auto !important;
    opacity: 1 !important;
}

@media (hover: hover) and (pointer: fine) {
    body.st-modern.st-qr-autohide #qr--bar#qr--bar#qr--bar:has(:not(.qr--buttons):not(#qr--popoutTrigger)):hover {
        max-height: 92px !important;
        padding-top: 4px !important;
        padding-bottom: 6px !important;
        z-index: 100 !important;
        overflow-x: auto !important;
        overflow-y: auto !important;
        opacity: 1 !important;
    }
}

body.st-modern.st-qr-autohide #send_form:has(#send_but:active) #qr--bar#qr--bar#qr--bar,
body.st-modern.st-qr-autohide #send_form:has(#mes_stop:active) #qr--bar#qr--bar#qr--bar {
    max-height: 0 !important;
    padding-top: 0 !important;
    padding-bottom: 0 !important;
    opacity: 0 !important;
}`,iN=!1,aN=!1,oN=null,sN=null,cN=null;function lN(e){return(e?.textContent||``).includes(nN)}function uN(){document.getElementById(eN)?.remove()}function dN(){if(!aN){aN=!0;try{if(!iN){uN();return}let e=document.head;if(!e)return;let t=document.getElementById(tN);if(fN(t),lN(t)){uN();return}let n=document.getElementById(eN);n?n.textContent!==rN&&(n.textContent=rN):(n=document.createElement(`style`),n.id=eN,n.dataset.stModernUi=`qr-autohide`,n.textContent=rN),t&&t.parentNode===e?t.nextElementSibling!==n&&t.insertAdjacentElement(`afterend`,n):(n.parentNode!==e||e.lastElementChild!==n)&&e.appendChild(n)}finally{aN=!1}}}function fN(e){e!==cN&&(sN?.disconnect(),cN=sN=null,iN&&e&&typeof MutationObserver==`function`&&(cN=e,(sN=new MutationObserver(()=>{iN&&!aN&&dN()})).observe(e,{childList:!0,characterData:!0,subtree:!0})))}function pN(){!oN&&document.head&&typeof MutationObserver==`function`&&(oN=new MutationObserver(e=>{if(!iN||aN)return;let t=!1;for(let n of e){for(let e of[...n.addedNodes,...n.removedNodes])if(e instanceof Element&&e.id!==eN&&(e.id===tN||e.tagName===`STYLE`||e.tagName===`LINK`)){t=!0;break}if(t)break}t&&dN()})).observe(document.head,{childList:!0})}function mN(){oN?.disconnect(),oN=null,sN?.disconnect(),cN=sN=null}function hN(e){let t=!!e;iN=t,document.body?.classList.toggle(`st-qr-autohide`,t),t?(pN(),dN()):(mN(),uN())}function gN(){iN=!1,mN(),uN(),document.body?.classList.remove(`st-qr-autohide`)}var _N=`__btuNav`,vN=`__btuBackGuard`,yN=2e3,bN=350,xN=50,SN=[`pointerdown`,`pointerup`,`touchend`,`click`,`keydown`],CN=[[`dialogue_popup`,`dialogue_popup_cancel`],[`dialogue_popup`,`dialogue_popup_ok`],[`select_chat_popup`,`select_chat_cross`],[`character_popup`,`character_cross`],[`dialogue_del_mes_cancel`,`dialogue_del_mes_cancel`],[`logprobsViewer`,`logprobsViewerClose`]],wN=[`dialogue_popup`,`select_chat_popup`,`character_popup`,`dialogue_del_mes_cancel`,`logprobsViewer`];function TN(e){return!!e&&typeof e==`object`&&!Array.isArray(e)}function EN(e,t=0){if(t>6||!e||typeof e!=`object`)return e;if(e instanceof Date)return new Date(e.getTime());if(Array.isArray(e))return e.map(e=>EN(e,t+1));let n={};for(let r of Object.keys(e))n[r]=EN(e[r],t+1);return n}function eP(e,t,n=0){if(Object.is(e,t))return!0;if(n>6||!e||!t||typeof e!=`object`||typeof t!=`object`)return!1;if(e instanceof Date||t instanceof Date)return e instanceof Date&&t instanceof Date&&Object.is(e.getTime(),t.getTime());if(Array.isArray(e)!==Array.isArray(t))return!1;if(Array.isArray(e)){if(e.length!==t.length)return!1;for(let r=0;r<e.length;r+=1)if(!eP(e[r],t[r],n+1))return!1;return!0}let r=Object.keys(e),i=Object.keys(t);if(r.length!==i.length)return!1;for(let i of r)if(!Object.prototype.hasOwnProperty.call(t,i)||!eP(e[i],t[i],n+1))return!1;return!0}function tP(e){if(!TN(e))return{};let t={};for(let n of Object.keys(e))n!==_N&&n!==vN&&(t[n]=EN(e[n]));return t}function nP(e,t){let n=Object.keys(t);if(e==null)return n.length===0;if(!TN(e))return!1;let r=0;for(let n of Object.keys(e))if(n!==_N&&n!==vN&&(r+=1,!Object.prototype.hasOwnProperty.call(t,n)||!eP(e[n],t[n])))return!1;return r===n.length}function rP(e,t){return{...EN(e),[_N]:t}}function iP(e,t){if(!TN(e))return null;let n=e[_N];return!TN(n)||n.sid!==t?null:n}function aP(e,t=globalThis){if(!e||typeof e.getClientRects!=`function`||e.getClientRects().length===0)return!1;try{return t.getComputedStyle(e).visibility!==`hidden`}catch{return!0}}function oP(e=globalThis){let t=Number(e?.innerWidth??0),n=Number(e?.navigator?.maxTouchPoints??0);if(t>0&&t<=900||n>0)return!0;try{if(e?.matchMedia?.(`(pointer: coarse)`)?.matches||e?.matchMedia?.(`(any-pointer: coarse)`)?.matches)return!0}catch{}return!1}function sP(e=globalThis){let t=e?.navigator?.userActivation;return!t||t.isActive!==!1}function cP(e={}){let t=e.win??globalThis,n=e.doc??globalThis.document,r=e.isBooted??(()=>!0),i=e.isTauriTavern??(()=>!1),a=e.isShelfOpen??(()=>!1),o=e.openShelf??(()=>{}),s=e.handleChromeBack??(()=>!1),c=e.handleReaderToolsBack??(()=>!1),l=e.handleOnboardingBack??(()=>!1),u=e.handleUpdaterModalBack??(()=>!1),d=e.handleNotificationCenterBack??(()=>!1),f=e.isImporterOpen??(()=>!1),p=e.closeImporter??(()=>{}),m=e.handleExtensionsManagerBack??(()=>!1),h=e.handleShelfModalBack??(()=>!1),g=e.handleWorkspaceBack??(()=>!1),_=e.closeThirdPartyNativeDrawers??(()=>!1),v=e.handleShelfBack??(()=>!1),y=e.notifyExitHint??(e=>{try{t.toastr?.info?.(e,``,{timeOut:1800})}catch{}}),b={installed:!1,sid:``,initialForeignSnapshot:{},baseStamped:!1,baseForeignSnapshot:{},baseHistoryLength:0,guardArmed:!1,guardGen:0,guardHistoryLength:0,origTauriBack:null,hasTauriBackHook:!1,popstateHandler:null,interactionHandler:null,pendingTauriHistoryBack:!1,pendingTauriBackTimer:0,lastExitBackAt:0};function x(){try{return t.history?.state??null}catch{return null}}function S(){try{return Number(t.history?.length??0)}catch{return 0}}function C(e,t){let n=iP(e,b.sid);return!n||n.role!==t?!1:nP(e,b.baseForeignSnapshot)}function w(){if(b.baseStamped)return!0;if(typeof t.history?.replaceState!=`function`)return!1;let e=tP(x());try{return t.history.replaceState(rP(e,{sid:b.sid,role:`base`,gen:0}),``),b.baseStamped=!0,b.baseForeignSnapshot=e,b.baseHistoryLength=S(),!0}catch{return!1}}function T(){if(typeof t.history?.pushState!=`function`||!b.baseStamped&&!w()||!C(x(),`base`))return!1;try{let e=b.guardGen+1;return t.history.pushState(rP(b.baseForeignSnapshot,{sid:b.sid,role:`guard`,gen:e}),``),b.guardGen=e,b.guardArmed=!0,b.guardHistoryLength=S(),!0}catch{return!1}}function E(){b.pendingTauriBackTimer&&(t.clearTimeout?.(b.pendingTauriBackTimer),b.pendingTauriBackTimer=0),b.pendingTauriHistoryBack=!1}function D(){if(typeof t.history?.back!=`function`)return!1;let e=S();if(e<=1)return!1;let n=x();if(b.guardArmed)return!(C(n,`guard`)||C(n,`base`));if(b.baseStamped){if(C(n,`base`)||C(n,`guard`))return!1;if(e>b.baseHistoryLength||iP(n,b.sid)?.role===`base`&&e>=xN)return!0}return!1}function ee(){if(!n?.querySelectorAll)return[];let e=[];try{e=Array.from(n.querySelectorAll(`dialog[open]:modal:not([closing])`))}catch{e=Array.from(n.querySelectorAll(`dialog.popup[open]:not([closing])`))}return e.filter(e=>aP(e,t))}function O(){return n?.querySelectorAll?Array.from(n.querySelectorAll(`dialog[open]:not([closing])`)).filter(e=>aP(e,t)):[]}function k(e){if(!e)return!1;let t=e.querySelector?.(`.popup-button-close`);return t&&typeof t.click==`function`?(t.click(),!0):typeof e.close==`function`&&(e.close(),!0)}function te(){if(!n?.getElementById)return!1;for(let[e,r]of CN){let i=n.getElementById(e),a=n.getElementById(r);if(aP(i,t)&&a&&typeof a.click==`function`)return a.click(),!0}return!1}function ne(){if(!n?.querySelectorAll)return!1;let e=n.querySelectorAll(`#movingDivs .floating_panel_close`);for(let n of e)if(aP(n,t))return!0;let r=n.querySelectorAll(`.openDrawer:not(.pinnedOpen)`);for(let e of r)if(!e.closest?.(`#st-workspace`)&&aP(e,t))return!0;return aP(n.getElementById?.(`options`),t)||aP(n.getElementById?.(`extensionsMenu`),t)||n.querySelector?.(`.extraMesButtons.visible`)?!0:Array.from(n.querySelectorAll(`.actionButtonsModal`)).some(e=>aP(e,t))}function re(){if(!n)return!1;let e=Array.from(n.querySelectorAll?.(`#movingDivs .floating_panel_close`)??[]);for(let n=e.length-1;n>=0;--n)if(aP(e[n],t))return e[n].click(),!0;return n.documentElement&&typeof t.MouseEvent==`function`&&(n.documentElement.dispatchEvent(new t.MouseEvent(`mousedown`,{bubbles:!0})),n.documentElement.dispatchEvent(new t.MouseEvent(`click`,{bubbles:!0}))),!0}function ie({fromTauriBridge:e=!1,skipForeignHistory:i=!1}={}){if(!r())return!1;let x=ee();if(x.length>0){let t=x[x.length-1],n=O();return e&&typeof b.origTauriBack==`function`&&n.length>0&&n[n.length-1]===t?!!b.origTauriBack():k(t)}if(n?.getElementById&&wN.some(e=>aP(n.getElementById(e),t)))return te();if(e&&!i&&D()){E(),b.pendingTauriHistoryBack=!0,typeof t.setTimeout==`function`&&(b.pendingTauriBackTimer=t.setTimeout(()=>{b.pendingTauriBackTimer=0,b.pendingTauriHistoryBack=!1},bN));try{return t.history.back(),!0}catch{E()}}if(c()||s()||l()||u()||d())return!0;if(f())return p(),!0;if(m()||h()||g()||_())return!0;let S=O();if(S.length>0)return k(S[S.length-1]);if(!a())return ne()?typeof b.origTauriBack==`function`?!!b.origTauriBack():re():(o(),!0);if(v())return!0;if(e){let e=Date.now();return e-b.lastExitBackAt<yN?(b.lastExitBackAt=0,!1):(b.lastExitBackAt=e,y(`再按一次返回退出应用`),!0)}return!1}function ae(e){b.installed&&r()&&e?.isTrusted&&(b.guardArmed||oP(t)&&sP(t)&&(b.baseStamped||nP(x(),b.initialForeignSnapshot)&&w())&&C(x(),`base`)&&(b.lastExitBackAt=0,T()))}function oe(){if(!b.installed||!r())return;let e=x(),n=b.pendingTauriHistoryBack?(E(),!0):!1;if(C(e,`guard`))b.guardArmed=!0;else if(C(e,`base`)&&(b.guardArmed||n)){if(b.guardArmed=!1,n)ie({fromTauriBridge:!0,skipForeignHistory:!0});else if(ie({fromTauriBridge:!1}))sP(t)&&T();else if(i())sP(t)&&T();else if(oP(t)){let e=Date.now();e-b.lastExitBackAt>=yN?(b.lastExitBackAt=e,y(`再滑动一次返回离开页面`)):b.lastExitBackAt=0}}}return{install:function(){if(!b.installed){b.installed=!0,b.sid=`btu-${typeof globalThis.crypto?.randomUUID==`function`?globalThis.crypto.randomUUID():`${Date.now().toString(36)}-${Math.random().toString(36).slice(2,10)}`}`,b.initialForeignSnapshot=tP(x()),b.baseStamped=!1,b.baseForeignSnapshot={},b.baseHistoryLength=0,b.guardArmed=!1,b.guardGen=0,b.guardHistoryLength=0,b.lastExitBackAt=0,E(),(i()||typeof t.__TAURITAVERN_HANDLE_BACK__==`function`)&&(b.origTauriBack=typeof t.__TAURITAVERN_HANDLE_BACK__==`function`?t.__TAURITAVERN_HANDLE_BACK__:null,b.hasTauriBackHook=!0,t.__TAURITAVERN_HANDLE_BACK__=()=>ie({fromTauriBridge:!0})),oP(t)&&(w(),sP(t)&&T()),b.interactionHandler=ae;for(let e of SN)t.addEventListener?.(e,b.interactionHandler,{capture:!0,passive:!0});b.popstateHandler=oe,t.addEventListener?.(`popstate`,b.popstateHandler)}},uninstall:function(){if(b.installed){if(b.installed=!1,E(),b.hasTauriBackHook){if(typeof b.origTauriBack==`function`)t.__TAURITAVERN_HANDLE_BACK__=b.origTauriBack;else try{delete t.__TAURITAVERN_HANDLE_BACK__}catch{t.__TAURITAVERN_HANDLE_BACK__=void 0}b.origTauriBack=null,b.hasTauriBackHook=!1}if(b.interactionHandler){for(let e of SN)t.removeEventListener?.(e,b.interactionHandler,{capture:!0});b.interactionHandler=null}b.popstateHandler&&(t.removeEventListener?.(`popstate`,b.popstateHandler),b.popstateHandler=null),b.sid=``,b.initialForeignSnapshot={},b.baseStamped=!1,b.baseForeignSnapshot={},b.baseHistoryLength=0,b.guardArmed=!1,b.guardGen=0,b.guardHistoryLength=0,b.lastExitBackAt=0}},handleBackNavigation:ie,hasForeignHistoryEntryOnTop:D,getStatus:()=>({installed:b.installed,sid:b.sid,baseStamped:b.baseStamped,guardArmed:b.guardArmed,guardGen:b.guardGen,guardHistoryLength:b.guardHistoryLength,baseHistoryLength:b.baseHistoryLength,pendingTauriHistoryBack:b.pendingTauriHistoryBack})}}var lP=`0.12.0`,uP=`0.12.0+myeaspsc`,dP=import.meta.url,fP=dP.lastIndexOf(`/dist/`),pP=fP>=0,mP=new URL(pP?dP.slice(0,fP+1):`./`,dP);(function({distRootUrl:e,buildId:t,isDist:n}={}){e&&(ll=e instanceof URL?e:new URL(String(e))),t!==void 0&&(ul=String(t||`0`)),typeof n==`boolean`&&(dl=n),fl=ul})({distRootUrl:pP?new URL(`dist/`,mP):mP,buildId:uP,isDist:pP});var $={booted:!1,bootVeilStyle:null,boundEvents:[],welcomeObserver:null,backNav:null,updateCheckTimer:0,onboardingTimer:0,skinSettleTimer:0,unsubSkinApplied:null,unsubFastBlurPrefs:null};function hP(...e){console.log(`%c[BetterTavern UI]`,`color:#4f8cff;font-weight:600`,...e)}function gP(){try{return globalThis.SillyTavern?.getContext?.()??null}catch{return null}}function _P(){if($.bootVeilStyle)return;let e=CM(j()),t=document.createElement(`style`);t.dataset.stModernUi=`boot-veil`,t.textContent=`
        html, body { background-color: ${e} !important; }
        #sheld, #top-settings-holder, #top-bar { visibility: hidden !important; opacity: 0 !important; }
    `,document.head.appendChild(t),$.bootVeilStyle=t}function vP(){$.bootVeilStyle?.remove(),$.bootVeilStyle=null}async function yP({forceBust:e=!1}={}){await yl({forceBust:e})}function bP({resetLazyCss:e=!0}={}){vP(),xl({resetLazyCss:e})}function xP(){$.backNav?.uninstall(),$.backNav=cP({isBooted:()=>$.booted,isTauriTavern:h,isShelfOpen:Z,openShelf:eO,handleChromeBack:b6,handleReaderToolsBack:np,handleOnboardingBack:Tf,handleUpdaterModalBack:Tx,handleNotificationCenterBack:n_,isImporterOpen:Su,closeImporter:xu,handleExtensionsManagerBack:_f,handleShelfModalBack:aO,handleWorkspaceBack:ef,closeThirdPartyNativeDrawers:c6,handleShelfBack:oO}),$.backNav.install()}function SP(){$.backNav?.uninstall(),$.backNav=null}function CP(){if(!$.booted||Z()||q.enteringRead||co>0)return;let e=document.getElementById(`chat`);if(!e||!e.querySelector(`:scope > .welcomePanel`))return;let t=gP();t&&t.characterId===void 0&&!t.groupId&&eO({skipCloseChat:!0})}function wP(){$.welcomeObserver?.disconnect(),$.welcomeObserver=null;let e=document.getElementById(`chat`);if(!e||typeof MutationObserver!=`function`)return;let t=new MutationObserver(()=>{CP()});t.observe(e,{childList:!0}),$.welcomeObserver=t}function TP(){$.welcomeObserver?.disconnect(),$.welcomeObserver=null}var EP=[`CHARACTER_PAGE_LOADED`,`CHARACTER_EDITED`,`CHARACTER_RENAMED`,`CHARACTER_DELETED`,`GROUP_UPDATED`],eF=[`MESSAGE_SENT`,`MESSAGE_RECEIVED`,`MESSAGE_EDITED`,`MESSAGE_DELETED`,`MESSAGE_SWIPED`];function tF(e){let t=e?.eventSource,n=e?.eventTypes;if(!t||!n)return;let r=!1,i=()=>{r||(r=!0,queueMicrotask(()=>{r=!1,rO()}))};for(let e of EP){let r=n[e];r&&(t.on(r,i),$.boundEvents.push([t,r,i]))}let a=()=>{eb(),Z()||(la(),ep(),window.setTimeout(CP,160)),tu(),i()};n.CHAT_CHANGED&&(t.on(n.CHAT_CHANGED,a),$.boundEvents.push([t,n.CHAT_CHANGED,a]));let o=()=>{tr(),so(gP()),EM(),yj().then(e=>e?!0:mj()).then(e=>{e&&(ni(),Tb())}),x4({refreshPalette:!0}),i(),xe(),lf(),window.setTimeout(()=>{x4({refreshPalette:!0}),tu()},220),window.setTimeout(()=>void nO(),400)};n.APP_READY&&(t.on(n.APP_READY,o),$.boundEvents.push([t,n.APP_READY,o])),n.EXTENSION_SETTINGS_LOADED&&(t.on(n.EXTENSION_SETTINGS_LOADED,o),$.boundEvents.push([t,n.EXTENSION_SETTINGS_LOADED,o]));let s=()=>{Z()||la()};for(let e of eF){let r=n[e];r&&(t.on(r,s),$.boundEvents.push([t,r,s]))}let c=()=>{tr(),so(gP()),EM(),tu(),i(),xe(),lf()};n.SETTINGS_UPDATED&&(t.on(n.SETTINGS_UPDATED,c),$.boundEvents.push([t,n.SETTINGS_UPDATED,c]));let l=()=>{lf()};n.WORLDINFO_SETTINGS_UPDATED&&(t.on(n.WORLDINFO_SETTINGS_UPDATED,l),$.boundEvents.push([t,n.WORLDINFO_SETTINGS_UPDATED,l]));let u=(e,t)=>{{let n=e,r=t;rf?.handleExternalWorldInfoUpdated?.(n,r)}};n.WORLDINFO_UPDATED&&(t.on(n.WORLDINFO_UPDATED,u),$.boundEvents.push([t,n.WORLDINFO_UPDATED,u]))}function nF(){for(let[e,t,n]of $.boundEvents)try{e.removeListener?.(t,n)}catch{}$.boundEvents=[]}function rF(e=28){let t=gP();t?.characters?.length?(so(t),ni(),rO()):e<=0?rO():window.setTimeout(()=>rF(e-1),250)}function iF(){let e=(t=20)=>{let n=document.getElementById(`extensions_settings`);if(!n){t>0&&window.setTimeout(()=>e(t-1),250);return}if(n.querySelector(`.st-modern-card`))return;let r=document.createElement(`div`);r.className=`st-modern-card`,r.innerHTML=`
            <div class="st-modern-card-head">
                <span class="st-modern-card-title">BetterTavern UI</span>
                <span class="st-modern-card-ver">v${lP}</span>
            </div>
            <p class="st-modern-card-desc">现代角色卡书架与沉浸式阅读界面，内置世界书管理与批量导入。</p>
            <div class="st-modern-card-actions">
                <div class="menu_button st-modern-open">回到书架</div>
                <div class="menu_button st-modern-import">批量导入</div>
                <div class="menu_button st-modern-reload">重载样式</div>
            </div>`,r.querySelector(`.st-modern-open`)?.addEventListener(`click`,()=>{Ed(),eO()}),r.querySelector(`.st-modern-import`)?.addEventListener(`click`,()=>void bu()),r.querySelector(`.st-modern-reload`)?.addEventListener(`click`,async()=>{vP(),wM(),await Sl(),await EM({forceReloadCss:!0,cacheBust:Date.now().toString(36)}),hP(`样式已重载`)}),n.prepend(r),sx().then(e=>{let t=r.querySelector(`.st-modern-card-ver`);t&&e?.version&&(t.textContent=`v${e.version}`)})};e()}async function aF(){if(!$.booted&&($.booted=!0,ml+=1,window.self===window.top))try{_P(),await yP(),document.documentElement.classList.add(`st-modern-root`),document.body.classList.add(`st-modern`,`st-shelf-open`),tr(),l_();let e=e=>{eu({enabled:!!e?.experimentalFastBlur,radius:e?.fastBlurStrength}),hN(!!e?.readQrAutoHide);let t=e?.fxLevel||`dynamic`;document.body&&document.body.dataset.fxLevel!==t&&TM(e?.skin)};$.unsubFastBlurPrefs?.(),$.unsubFastBlurPrefs=lr(e),e(j()),$.unsubSkinApplied?.(),$.unsubSkinApplied=mM(e=>{e?.phase===`ready`?(ti(),Tb(),x4({refreshPalette:!0}),tu(),(e.nativeSwitched||e.skinId===`theme`)&&(clearTimeout($.skinSettleTimer),$.skinSettleTimer=window.setTimeout(()=>{$.skinSettleTimer=0,ti(),Tb(),x4({refreshPalette:!0}),tu()},160))):(ni(),Tb(),x4(),tu())}),gj({onExternalThemeChange:()=>{EM({syncNative:!1})}}),await EM({cacheBust:uP}),yj().then(e=>e?!0:mj()).then(e=>{e&&(ni(),Tb())}),ti();let t=gP();wd({onStateChange:e=>s6(e),onMountWorldInfo:(e,t)=>{sf(e,{...t,onOpenBatchImport:()=>void bu(),onBindEmbeddedWorlds:()=>void uD({scope:`all`,onDone:()=>void lf()}),onOpenCharDetail:e=>void rd(e,{tab:`chats`})})},onUnmountWorldInfo:()=>cf(),getQuickTools:()=>c3(),triggerQuickTool:(e,t,n)=>l3(e,t,n)}),r8({onShelfHome:({closedWorkspace:e})=>{e||iO()},onOpenShelf:()=>void eO(),onCharDetail:()=>void id({tab:`chats`}),onOpenReaderNotes:e=>void tp(e),onOpenExtensionsManager:e=>void gf(e)}),uA({onChange:()=>rp()}),yu({onImported:()=>{rO(),lf()}}),uO({onSkinCycle:()=>{EM({syncNative:!0})},onOpenWorldInfo:e=>void Td(`worldinfo`,{forceOpen:!0,bookName:e}),onOpenBatchImport:e=>void bu(e),onOpenNativeChars:()=>void Td(`rightNavHolder`,{forceOpen:!0})}),fM(),vP(),x4({refreshPalette:!0}),xP(),wP(),Sa(),tF(t),iF(),rF(),sp(),ep().then(()=>fA()),window.setTimeout(()=>void nO(),450),clearTimeout($.updateCheckTimer),$.updateCheckTimer=window.setTimeout(()=>void mx(),2400),clearTimeout($.onboardingTimer),j().onboardingDone||($.onboardingTimer=window.setTimeout(()=>{$.onboardingTimer=0,$.booted&&!j().onboardingDone&&wf()},900)),hP(`已挂载 ·`,uP,`· 角色数`,t?.characters?.length??0)}catch(e){console.error(`[BetterTavern UI] 挂载失败:`,e);try{cp()}catch{}try{dO()}catch{}try{dA()}catch{}try{a8()}catch{}try{u_()}catch{}bP(),vP(),clearTimeout($.skinSettleTimer),$.skinSettleTimer=0,$.unsubFastBlurPrefs?.(),$.unsubFastBlurPrefs=null,$.unsubSkinApplied?.(),$.unsubSkinApplied=null,_j(),gN(),wM(),SP(),TP(),document.documentElement.classList.remove(`st-modern-root`),document.body.classList.remove(`st-modern`,`st-shelf-open`,`st-shelf-exiting`,`st-ws-open`,`st-modal-open`,`st-skin-popup`,`st-vgrid-scrolling`,`st-qr-autohide`),$.booted=!1}}function oF(){clearTimeout($.updateCheckTimer),$.updateCheckTimer=0,clearTimeout($.onboardingTimer),$.onboardingTimer=0,clearTimeout($.skinSettleTimer),$.skinSettleTimer=0,Ca(),SP(),TP(),nF(),clearTimeout(T8),T8=0,S8=x8=!1,b8?.remove(),b8=null,u_(),dO(),dA(),cp(),a8(),document.documentElement.classList.remove(`st-modern-root`),document.body.classList.remove(`st-modern`,`st-shelf-open`,`st-shelf-exiting`,`st-ws-open`,`st-read-compact`,`st-modal-open`,`st-skin-popup`,`st-fast-blur`,`st-vgrid-scrolling`,`st-qr-autohide`),$.unsubFastBlurPrefs?.(),$.unsubFastBlurPrefs=null,$.unsubSkinApplied?.(),$.unsubSkinApplied=null,_j(),gN(),wM(),ei(),delete document.body.dataset.stThemeTone,document.querySelector(`.st-modern-card`)?.remove(),bP(),$.booted=!1,hP(`已卸载`)}async function sF(){await aF()}async function cF(){await aF()}async function lF(){oF()}async function uF(){oF()}var dF={version:uP,isDevBuild:!1,ctx:gP,openShelf:eO,openBatchLoreModal:uD,closeShelf:tO,openWorkspace:Td,closeWorkspace:Ed,openImporter:bu,openExtensionsManager:gf,openNotificationCenter:e_,openReaderNotes:tp,syncReadingAnchors:Tb,checkForUpdate:mx,openUpdateModal:Cx,registerSkin:v9,unregisterSkin:y9,themes:{registerSkin:v9,unregisterSkin:y9,getAllSkins:b9,getSkinById:x9,applySkin:EM},blur:{isEnabled:function(){return!!Cl?.isFastBlurEnabled?.()},getRadius:()=>nu(j().fastBlurStrength),setEnabled(e){ir(`experimentalFastBlur`,!!e)},setRadius(e){ir(`fastBlurStrength`,Tl(e))},refresh:tu,getBlurredWallpaperUrl:function(){return Cl?.getBlurredWallpaperUrl?.()??``},blurImage:async function(e,t={}){let n=await El();if(!n)throw Error(`快速模糊模块加载失败`);return n.blurImage(e,t)}},async reloadStyles(){vP(),wM(),await Sl(),await EM({forceReloadCss:!0,cacheBust:Date.now().toString(36)}),hP(`样式已重载`)}};window.betterTavernUI=dF,window.stModernUI=dF,document.readyState===`loading`?document.addEventListener(`DOMContentLoaded`,()=>aF(),{once:!0}):aF();export{_c as $,we as $t,pp as A,j as At,ws as B,Tt as Bt,h7 as C,h as Cn,ha as Ct,ix as D,S as Dn,Er as Dt,rx as E,k as En,pa as Et,uf as F,sr as Ft,sc as G,on as Gt,Sc as H,en as Ht,Tl as I,ir as It,ac as J,at as Jt,gc as K,an as Kt,wf as L,St as Lt,e_ as M,lr as Mt,Tm as N,or as Nt,Cx as O,a as On,Tr as Ot,ff as P,cr as Pt,vc as Q,Te as Qt,eu as R,xt as Rt,w9 as S,f as Sn,ga as St,mx as T,p as Tn,ma as Tt,Ec as U,wt as Ut,Cs as V,bt as Vt,oc as W,Ct as Wt,pc as X,et as Xt,dc as Y,ct as Yt,yc as Z,it as Zt,aA as _,m as _n,Ss as _t,Tk as a,sF as activate,lt as an,es as at,b9 as b,C as bn,va as bt,xk as c,st as cn,ts as ct,bk as d,_ as dn,fo as dt,Ce as en,fc as et,eA as f,b as fn,vs as ft,sA as g,T as gn,bs as gt,Ck as h,x as hn,is as ht,fO as i,ot as in,lo as it,wm as j,ar as jt,mp as k,pn as kt,wk as l,rt as ln,So as lt,Ek as m,c as mn,ms as mt,TM as n,Se as nn,uc as nt,rA as o,nt as on,uF as onClean,lF as onDisable,cF as onEnable,wo as ot,lA as p,O as pn,ps as pt,lc as q,ce as qt,vj as r,ut as rn,rs as rt,mk as s,dt as sn,us as st,EM as t,se as tn,el as tt,yk as u,y as un,ns as ut,Sk as v,E as vn,Ci as vt,_7 as w,te as wn,fa as wt,x9 as x,d as xn,_a as xt,iS as y,l as yn,ya as yt,df as z,Et as zt};