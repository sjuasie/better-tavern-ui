const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./chunks/gl-stage.D050ZO7i.js","./chunks/fast-blur.BjAyr-D7.js"])))=>i.map(i=>d[i]);
var e=function(e,t){return new URL(e,t).href},t={},n={},r=function(e){return e.pathname.endsWith(`.css`)},i=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},a=function(a,o,s){let c=Promise.resolve();if(o&&o.length>0){let a,l=document.querySelector(`meta[property=csp-nonce]`),u=l?.nonce||l?.getAttribute(`nonce`);c=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(o.map(o=>{var c;o=e(o,s);let l=(c=o,import.meta.resolve?new URL(import.meta.resolve(c)):new URL(c,import.meta.url)),d=r(l);return i(t,l.href,()=>{if(a===void 0){a={all:new Set,styles:new Set};let e=document.getElementsByTagName(`link`);for(let t=e.length-1;t>=0;t--){let n=e[t];a.all.add(n.href),n.rel===`stylesheet`&&a.styles.add(n.href)}}let e=d?a.styles:a.all,t=d?n[l.href]:void 0;if(!t&&e.has(l.href))return;let r=document.createElement(`link`);if(r.rel=d?`stylesheet`:`modulepreload`,d||(r.as=`script`),r.crossOrigin=``,r.href=l.href,u&&r.setAttribute(`nonce`,u),t&&delete n[l.href],t?.isConnected?t.replaceWith(r):document.head.appendChild(r),d)return new Promise((e,t)=>{let i=a=>{r.removeEventListener(`load`,i),r.removeEventListener(`error`,i),a.type===`error`?(n[l.href]=r,t(Error(`Unable to preload CSS for ${l}`))):e(a)};r.addEventListener(`load`,i),r.addEventListener(`error`,i)})})}).filter(e=>e!==void 0))}function l(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return c.then(e=>{for(let t of e||[])t.status===`rejected`&&l(t.reason);return a().catch(l)})},o={"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`},s=`http://www.w3.org/1999/xhtml`;function c(e){return String(e??``).replace(/[&<>"']/g,e=>o[e])}function l(e){return typeof e==`object`&&!!e&&typeof e.nodeType==`number`}function u(e){return typeof e==`object`&&!!e&&e.nodeType===1}function d(e){return u(e)&&(e.namespaceURI===s||!e.namespaceURI)}function f(e,t){return d(e)&&e.tagName?.toUpperCase()===t}function p(e){let t=Number(e);if(!Number.isFinite(t)||t<=0)return``;let n=Date.now()-t;if(n<0)return``;let r=Math.floor(n/6e4);if(r<1)return`刚刚`;if(r<60)return`${r} 分钟前`;let i=Math.floor(r/60);if(i<24)return`${i} 小时前`;let a=Math.floor(i/24);if(a<30)return`${a} 天前`;let o=Math.floor(a/30);return o<12?`${o} 个月前`:`${Math.floor(o/12)} 年前`}function m(){try{return globalThis.SillyTavern?.getContext?.()??null}catch{return null}}function h(){return!!(globalThis.__TAURITAVERN__||globalThis.__TAURITAVERN_MAIN_READY__||globalThis.__TAURITAVERN_PANEL_RUNTIME__||document.getElementById(`tauritavern_settings_button`))}var g=new Map;function _(e){let t=String(e??``).trim();if(!t)return 0;let n=Date.now();return g.set(t,n),n}function v(e){let t=String(e??``).trim();return t&&g.get(t)||0}function y(e=m()){if(typeof e?.getRequestHeaders==`function`){let t=e.getRequestHeaders({omitContentType:!0});if(t&&typeof t==`object`){let e={...t};return delete e[`Content-Type`],delete e[`content-type`],e}}return{}}function b(e){if(!e?.avatar)return``;let t=``;try{let n=m();typeof n?.getThumbnailUrl==`function`&&(t=n.getThumbnailUrl(`avatar`,e.avatar))}catch{}t||(t=`/thumbnail?type=avatar&file=${encodeURIComponent(e.avatar)}`);let n=v(e.avatar);return n&&(t+=`${t.includes(`?`)?`&`:`?`}v=${n}`),t}function x(e){if(!e?.avatar)return``;let t=`/characters/${encodeURIComponent(e.avatar)}`,n=v(e.avatar);return n&&(t+=`?t=${n}`),t}var S=new Intl.Collator(`zh`);function C(e){return e?.fav===!0||e?.fav===`true`}function w(e=m()){let t=new Map,n=Array.isArray(e?.tags)?e.tags:[];for(let e=0;e<n.length;e++){let r=n[e];r?.id&&r?.name&&t.set(r.id,r)}return t}function T(e,t=m(),n=null){if(!e?.avatar)return[];let r=n instanceof Map?n:w(t),i=t?.tagMap?.[e.avatar];if(!Array.isArray(i)||i.length===0)return[];let a=[],o=i.length>1?new Set:null;for(let e=0;e<i.length;e++){let t=i[e];if(o){if(o.has(t))continue;o.add(t)}let n=r.get(t);n?.name&&a.push({id:n.id,name:n.name,color:n.color||``})}return a}function E(e){if(!e)return[];let t=Array.isArray(e.data?.tags)?e.data.tags:Array.isArray(e.tags)?e.tags:typeof e.data?.tags==`string`?e.data.tags.split(`,`):typeof e.tags==`string`?e.tags.split(`,`):[],n=[],r=new Set;for(let e of t){let t=String(e??``).trim(),i=t.toLowerCase();t&&!r.has(i)&&i!==`root`&&i!==`tavern`&&(r.add(i),n.push(t))}return n}function D(e){if(e==null||e===``)return 999999;let t=Number(e);return Number.isFinite(t)?t:999999}function ee(e,t=m(),n=null){let r=new Map,i=new Map,a=Array.isArray(t?.tags)?t.tags:[];for(let e=0;e<a.length;e++){let t=a[e];t?.name&&(t.id&&r.set(t.id,t),i.has(t.name)||i.set(t.name,{id:t.id,name:t.name,color:t.color||``,count:0,sortOrder:D(t.sort_order)}))}if(n instanceof Map)for(let[e,t]of n)r.has(e)||r.set(e,t);let o=Array.isArray(e)?e:[],s=t?.tagMap;if(s&&typeof s==`object`)for(let e=0;e<o.length;e++){let t=o[e];if(!t?.avatar)continue;let n=s[t.avatar];if(!Array.isArray(n)||n.length===0)continue;let a=n.length>1?new Set:null;for(let e=0;e<n.length;e++){let t=n[e];if(a){if(a.has(t))continue;a.add(t)}let o=r.get(t);if(!o?.name)continue;let s=i.get(o.name);s?(s.count+=1,!s.color&&o.color&&(s.color=o.color)):i.set(o.name,{id:o.id,name:o.name,color:o.color||``,count:1,sortOrder:999999})}}return[...i.values()].sort((e,t)=>e.sortOrder-t.sortOrder||t.count-e.count||S.compare(e.name,t.name))}async function O(e,{deleteChats:t=!1,onProgress:n}={}){let r=[...new Set((Array.isArray(e)?e:[]).filter(Boolean))];if(r.length===0)return{deleted:[],failed:[]};let i=m();if(!i)throw Error(`酒馆尚未就绪，请刷新后重试`);let o=Array.isArray(i.characters)?i.characters:[],s=new Map;for(let e=0;e<o.length;e++){let t=o[e];t?.avatar&&s.set(t.avatar,{ch:t,idx:e})}let c=i.characterId!==void 0&&i.characterId!==null?Number(i.characterId):-1,l=Number.isInteger(c)&&c>=0?o[c]?.avatar:null;if(l&&r.includes(l))try{let e=await a(()=>import(`/script.js`),[],import.meta.url);typeof e.closeCurrentChat==`function`&&await e.closeCurrentChat()}catch(e){console.warn(`[BetterTavern UI] 删卡前静默关闭当前对话失败:`,e)}let u=typeof i.getRequestHeaders==`function`?i.getRequestHeaders():{"Content-Type":`application/json`},d=[],f=[];for(let e=0;e<r.length;e++){let a=r[e],o=s.get(a)??{ch:{avatar:a,name:a},idx:-1};n?.(e,r.length,o.ch);try{let e=await fetch(`/api/characters/delete`,{method:`POST`,headers:u,body:JSON.stringify({avatar_url:a,delete_chats:!!t}),cache:`no-cache`});if(!e.ok){f.push({avatar:a,error:`请求失败（${e.status}）`});continue}d.push(a),i.tagMap&&Object.hasOwn(i.tagMap,a)&&delete i.tagMap[a];try{localStorage.removeItem(`AlertWI_${a}`),localStorage.removeItem(`AlertRegex_${a}`),localStorage.removeItem(`mediaWarningShown:${a}`)}catch{}if(i.eventSource?.emit&&i.eventTypes?.CHARACTER_DELETED)try{await i.eventSource.emit(i.eventTypes.CHARACTER_DELETED,{id:o.idx,character:o.ch})}catch{}}catch(e){f.push({avatar:a,error:e?.message||String(e)})}}if(d.length>0){try{typeof i.getCharacters==`function`?await i.getCharacters():await(await a(()=>import(`/script.js`),[],import.meta.url)).getCharacters?.()}catch(e){console.warn(`[BetterTavern UI] 删卡后刷新角色列表失败:`,e)}try{i.saveSettingsDebounced?.()}catch{}}return{deleted:d,failed:f}}function k(e){e instanceof HTMLElement&&(e.style.removeProperty(`left`),e.style.removeProperty(`right`),e.style.removeProperty(`top`),e.style.removeProperty(`bottom`),e.style.removeProperty(`transform`),e.style.removeProperty(`max-width`),e.style.removeProperty(`max-height`))}function te(e,t,{align:n=`start`,preferSide:r=`bottom`,gap:i=6,margin:a=8,safeTop:o=8,safeBottom:s=8,maxHeight:c=420,boundsEl:l=null}={}){if(!(e instanceof HTMLElement)||!(t instanceof HTMLElement))return;let u=window.innerWidth||document.documentElement.clientWidth||390,d=window.innerHeight||document.documentElement.clientHeight||780,f=a,p=u-a,m=Math.max(a,o),h=d-Math.max(a,s);if(l instanceof HTMLElement){let e=l.getBoundingClientRect();e.width>0&&e.height>0&&(f=Math.max(f,e.left+a),p=Math.min(p,e.right-a),m=Math.max(m,e.top+a),h=Math.min(h,e.bottom-a))}let g=Math.max(120,Math.floor(p-f)),_=Math.max(120,Math.floor(h-m)),v=Math.min(c,_),y=t.getBoundingClientRect();if(y.width===0&&y.height===0)return;e.style.right=`auto`,e.style.bottom=`auto`,e.style.transform=`none`,e.style.maxWidth=`${g}px`,e.style.maxHeight=`${v}px`,e.style.left=`0px`,e.style.top=`0px`;let b=e.getBoundingClientRect(),x=b.left,S=b.top,C=Math.min(Math.ceil(b.width||0),g),w=Math.min(Math.ceil(b.height||0),v),T;T=n===`end`?y.right-C:n===`center`?y.left+(y.width-C)/2:y.left,T=Math.max(f,Math.min(p-C,T));let E=Math.max(0,h-(y.bottom+i)),D=Math.max(0,y.top-i-m),ee=r===`top`?w<=D||D>=E:w>E&&D>E,O,k;if(ee){O=Math.max(100,Math.min(v,Math.floor(D)));let e=Math.min(w,O);k=Math.max(m,y.top-i-e)}else O=Math.max(100,Math.min(v,Math.floor(E))),k=Math.max(m,Math.min(h-Math.min(w,O),y.bottom+i));e.style.left=`${Math.round(T-x)}px`,e.style.top=`${Math.round(k-S)}px`,e.style.maxHeight=`${O}px`}var ne=`better_tavern_ui`,re=2,ie=`备份​`,ae=`wig_btu_backup`;function A(e){return e===ie}function oe(e){return!e||typeof e!=`object`?!1:e.id===`wig_btu_backup`||e.name===`备份​`}var se=[`#4f8cff`,`#34c38f`,`#f5a623`,`#ef6461`,`#a855f7`,`#ec4899`,`#06b6d4`,`#84cc16`,`#f97316`,`#64748b`],ce=new Set;function le(){let e=m();return typeof e?.uuidv4==`function`?`wig_${e.uuidv4().slice(0,12)}`:`wig_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,7)}`}function ue(e){if(!Array.isArray(e))return[];let t=new Set,n=[];for(let r of e){let e=String(r??``).trim();e&&!t.has(e)&&(t.add(e),n.push(e))}return n}function de(e,t=0){if(!e||typeof e!=`object`)return null;let n=String(e.name??``).trim();if(!n)return null;let r=String(e.id??``).trim()||le(),i=String(e.color??``).trim(),a=Number.isFinite(Number(e.sortOrder))?Number(e.sortOrder):t;return{id:r,name:n,color:i,books:ue(e.books),sortOrder:a}}function fe({createIfMissing:e=!1}={}){let t=m();if(!t)return null;if(!t.extensionSettings||typeof t.extensionSettings!=`object`){if(!e)return null;t.extensionSettings={}}let n=t.extensionSettings[ne];if(!n||typeof n!=`object`){if(!e)return null;n={version:re,prefs:{},wiGroups:[],lastSession:null,updatedAt:Date.now()},t.extensionSettings[ne]=n}return Array.isArray(n.wiGroups)||(n.wiGroups=[]),n}function pe(e,{notify:t=!0}={}){if(e){e.version=re,e.updatedAt=Date.now();try{m()?.saveSettingsDebounced?.()}catch{}t&&be()}}function me(){let e=m();return!!(e&&e.extensionSettings&&typeof e.extensionSettings==`object`)}function he(e){if(!e||typeof e!=`object`||Array.isArray(e))return{};let t={};for(let[n,r]of Object.entries(e))if(n===`skinOptions`&&r&&typeof r==`object`&&!Array.isArray(r)){let e={};for(let[t,n]of Object.entries(r))n&&typeof n==`object`&&!Array.isArray(n)&&(e[t]={...n});t[n]=e}else t[n]=Array.isArray(r)?[...r]:r;return t}function ge(){let e=fe({createIfMissing:!1});return!e||!e.prefs||typeof e.prefs!=`object`||Array.isArray(e.prefs)?null:he(e.prefs)}function _e(e){let t=fe({createIfMissing:!0});return t?(t.prefs=he(e),pe(t,{notify:!1}),!0):!1}function ve(){let e=fe({createIfMissing:!1})?.lastSession;return!e||typeof e!=`object`||!e.avatar?null:{avatar:String(e.avatar),name:String(e.name??``),chat:String(e.chat??``),at:Number(e.at)||0}}function ye(e){if(!e?.avatar)return!1;let t=fe({createIfMissing:!0});if(!t)return!1;let n=t.lastSession,r={avatar:String(e.avatar),name:String(e.name??``),chat:String(e.chat??``),at:Number(e.at)||Date.now()};return n&&n.avatar===r.avatar&&n.chat===r.chat&&n.name===r.name||(t.lastSession=r,pe(t,{notify:!1})),!0}function be(){for(let e of[...ce])try{e()}catch{}}function xe(e){return ce.add(e),()=>ce.delete(e)}function Se(){let e=fe({createIfMissing:!1});if(!e||!Array.isArray(e.wiGroups))return[];let t=[],n=new Set;return e.wiGroups.forEach((e,r)=>{let i=de(e,r+1);i&&!n.has(i.id)&&(n.add(i.id),t.push(i))}),t.sort((e,t)=>e.sortOrder-t.sortOrder||e.name.localeCompare(t.name,`zh`)),t}function Ce(e){return e?Se().find(t=>t.id===e)??null:null}function we(e,t=Se()){return e?t.filter(t=>t.books.includes(e)):[]}function Te(e){let t=fe({createIfMissing:!0});return t?(t.wiGroups=e.map((e,t)=>({id:e.id,name:e.name,color:e.color||``,books:ue(e.books),sortOrder:Number.isFinite(Number(e.sortOrder))?Number(e.sortOrder):t+1})),pe(t),!0):!1}function Ee(e,{color:t=``,books:n=[]}={}){let r=String(e??``).trim();if(!r)return null;let i=Se(),a=i.find(e=>e.name.toLowerCase()===r.toLowerCase());if(a){if(n.length>0){let e=ue([...a.books,...n]);e.length!==a.books.length&&(a.books=e,Te(i))}return{group:a,created:!1}}let o=i.reduce((e,t)=>Math.max(e,Number(t.sortOrder)||0),0),s=t||se[i.length%se.length],c={id:le(),name:r,color:s,books:ue(n),sortOrder:o+1};return i.push(c),Te(i),{group:c,created:!0}}function et({books:e=[]}={}){let t=Se(),n=t.find(e=>oe(e));if(n){let r=!1;if(n.name!==`备份​`&&(n.name=ie,r=!0),e.length>0){let t=ue([...n.books,...e]);t.length!==n.books.length&&(n.books=t,r=!0)}return r&&Te(t),n}let r=t.reduce((e,t)=>Math.max(e,Number(t.sortOrder)||0),0),i={id:ae,name:ie,color:`#64748b`,books:ue(e),sortOrder:r+1};return t.push(i),Te(t),i}function tt(e,t){let n=String(t??``).trim();if(!e||!n)return{ok:!1,reason:`empty`};let r=Se(),i=r.find(t=>t.id===e);return i?oe(i)?{ok:!1,reason:`protected`}:r.find(t=>t.id!==e&&t.name.toLowerCase()===n.toLowerCase())?{ok:!1,reason:`duplicate`}:(i.name===n||(i.name=n,Te(r)),{ok:!0,group:i}):{ok:!1,reason:`missing`}}function nt(e,t){let n=new Set((e??[]).filter(Boolean));if(n.size===0)return 0;let r=Se(),i=0;for(let e of r)n.has(e.id)&&(e.color=String(t??``).trim(),i+=1);return i>0&&Te(r),i}function rt(e){let t=new Set((e??[]).filter(Boolean));if(t.size===0)return 0;let n=Se(),r=n.filter(e=>oe(e)||!t.has(e.id)),i=n.length-r.length;return i>0&&Te(r),i}function it(e,t){if(!e)return 0;let n=ue(t);if(n.length===0)return 0;let r=Se(),i=r.find(t=>t.id===e);if(!i)return 0;let a=i.books.length;i.books=ue([...i.books,...n]);let o=i.books.length-a;return o>0&&Te(r),o}function at(e,t){if(!e)return 0;let n=new Set(ue(t));if(n.size===0)return 0;let r=Se(),i=r.find(t=>t.id===e);if(!i)return 0;let a=i.books.length;i.books=i.books.filter(e=>!n.has(e));let o=a-i.books.length;return o>0&&Te(r),o}function ot(e,t){if(!e)return!1;let n=Se(),r=n.find(t=>t.id===e);if(!r)return!1;let i=ue(t);return i.length===r.books.length&&i.every((e,t)=>e===r.books[t])?!1:(r.books=i,Te(n),!0)}function st(e,{addGroupIds:t=[],removeGroupIds:n=[]}={}){let r=ue(e);if(r.length===0)return!1;let i=new Set((t??[]).filter(Boolean)),a=new Set((n??[]).filter(Boolean));if(i.size===0&&a.size===0)return!1;let o=new Set(r),s=Se(),c=!1;for(let e of s)if(i.has(e.id)){let t=ue([...e.books,...r]);t.length!==e.books.length&&(e.books=t,c=!0)}else if(a.has(e.id)){let t=e.books.filter(e=>!o.has(e));t.length!==e.books.length&&(e.books=t,c=!0)}return c&&Te(s),c}function ct(e,t){let n=String(e??``).trim(),r=String(t??``).trim();if(!n||!r||n===r)return!1;let i=Se(),a=!1;for(let e of i)e.books.includes(n)&&(e.books=ue(e.books.map(e=>e===n?r:e)),a=!0);return a&&Te(i),a}function lt(e){let t=new Set(ue(e));if(t.size===0)return!1;let n=Se(),r=!1;for(let e of n){let n=e.books.filter(e=>!t.has(e));n.length!==e.books.length&&(e.books=n,r=!0)}return r&&Te(n),r}function ut(e,t,n=`before`){let r=new Set((e??[]).filter(Boolean));if(r.size===0||!t||r.has(t))return!1;let i=Se(),a=i.filter(e=>r.has(e.id));if(a.length===0)return!1;let o=i.filter(e=>!r.has(e.id)),s=o.findIndex(e=>e.id===t);if(s<0)return!1;let c=n===`after`?s+1:s;return o.splice(c,0,...a),o.forEach((e,t)=>{e.sortOrder=t+1}),Te(o),!0}var dt=new Set([`left`,`right`,`top`,`bottom`]),ft=new Set([`vertical`,`horizontal`]),pt=new Set([`top`,`middle`,`bottom`]),mt=new Set([`left`,`center`,`right`]),ht=new Set([`single`,`dual`]),gt=new Set([`top`,`bottom`,`left`,`right`]),_t=new Set([`double`,`single`,`off`]),vt=[{id:`favorites`,label:`收藏的设置`,shortLabel:`收藏`,icon:`fa-solid fa-star`},{id:`ai-config-button`,label:`AI 响应配置`,shortLabel:`预设`,icon:`fa-solid fa-sliders`},{id:`sys-settings-button`,label:`API 连接`,shortLabel:`API`,icon:`fa-solid fa-plug`},{id:`extensions-settings-button`,label:`扩展程序`,shortLabel:`扩展`,icon:`fa-solid fa-cubes`},{id:`user-settings-button`,label:`用户设置`,shortLabel:`用户设置`,icon:`fa-solid fa-user-cog`},{id:`WI-SP-button`,label:`世界书`,shortLabel:`世界书`,icon:`fa-solid fa-book-atlas`},{id:`st-ui-settings`,label:`界面设置`,shortLabel:`界面设置`,icon:`fa-solid fa-gear`},{id:`advanced-formatting-button`,label:`AI 回复格式化`,shortLabel:`格式化`,icon:`fa-solid fa-font`},{id:`backgrounds-button`,label:`背景图片`,shortLabel:`背景`,icon:`fa-solid fa-panorama`},{id:`persona-management-button`,label:`用户设定`,shortLabel:`人设`,icon:`fa-solid fa-face-smile`},{id:`rightNavHolder`,label:`角色管理`,shortLabel:`角色管理`,icon:`fa-solid fa-address-card`}],yt=new Map(vt.map(e=>[e.id,e])),bt=vt.map(e=>e.id),xt=[`advanced-formatting-button`,`backgrounds-button`,`persona-management-button`,`rightNavHolder`];function St(e){let t=[],n=new Set;if(Array.isArray(e))for(let r of e)typeof r==`string`&&yt.has(r)&&!n.has(r)&&(n.add(r),t.push(r));for(let e of bt)n.has(e)||(n.add(e),t.push(e));return t}function Ct(e){if(!Array.isArray(e))return[...xt];let t=[],n=new Set;for(let r of e)typeof r==`string`&&yt.has(r)&&!n.has(r)&&(n.add(r),t.push(r));return t}var wt={width:390,height:780,topInset:24,bottomInset:0,formTop:710},Tt={width:960,height:600,topInset:0,bottomInset:0,sheldLeft:180,sheldRight:780,formTop:536};function j(e,t,n){return Number.isFinite(e)?Math.min(n,Math.max(t,e)):t}function Et(e,t,n,r=`left`){let i=e===`horizontal`?`horizontal`:`vertical`,a=pt.has(t)?t:i===`horizontal`?`bottom`:`top`,o=mt.has(n)?n:r;return i===`vertical`?o===`center`&&(o=r===`right`?`right`:`left`):a===`middle`&&(a=`bottom`),{dir:i,v:a,hAlign:o}}function en(e,t,n=8){return!e||!t?!1:e.x<t.x+t.w+n&&e.x+e.w+n>t.x&&e.y<t.y+t.h+n&&e.y+e.h+n>t.y}function tn({w:e,h:t,dir:n,v:r,hAlign:i,box:a}){let o=Math.max(0,a.maxX-a.minX-e),s=Math.max(0,a.maxY-a.minY-t),c=a.minX;c=n===`vertical`?i===`right`?a.maxX-e:a.minX:i===`right`?a.maxX-e:i===`center`?Math.round(a.minX+o/2):a.minX,c=j(Math.round(c),a.minX,Math.max(a.minX,a.maxX-e));let l=a.minY;return l=n===`horizontal`?r===`top`?a.minY:a.maxY-t:r===`bottom`?a.maxY-t:r===`middle`?Math.round(a.minY+s/2):a.minY,l=j(Math.round(l),a.minY,Math.max(a.minY,a.maxY-t)),{x:c,y:l,w:e,h:t,maxW:Math.max(40,a.maxX-a.minX),maxH:Math.max(60,a.maxY-a.minY)}}function nn(e){return e===`top`?0:e===`middle`?1:2}function rn(e={},t={},n={}){let r=Math.max(260,Math.round(Number(t.width)||wt.width)),i=Math.max(320,Math.round(Number(t.height)||wt.height)),a=j(Math.round(Number(t.topInset)||0),0,80),o=j(Math.round(Number(t.bottomInset)||0),0,64),s=Number(t.formTop),c=i-o-12,l=Number.isFinite(s)&&s>120&&s<i?Math.round(s):i-o,u=r-8,d=Math.max(12,a+10),f=Math.max(d+120,Math.min(c,l-10)),p=Math.max(160,u-8),m=Math.max(120,f-d),h={minX:8,maxX:u,minY:d,maxY:f},g=dt.has(e.mobReadTabSide)?e.mobReadTabSide:`right`,_=j(Number(e.mobReadTabOffset??50),0,100),v=_/100,y;if(g===`left`||g===`right`){let e=Math.round(d+Math.max(0,m-74)*v);y={side:g,x:g===`left`?0:r-28,y:e,w:28,h:74,offset:_}}else y={side:g,x:Math.round(8+Math.max(0,p-74)*v),y:g===`top`?a:j(Math.round(l-26),d,Math.max(d,i-26)),w:74,h:26,offset:_};let b=!!n.usePcBars,x=Et(b?e.pcReadNavDir:e.mobReadNavDir,b?e.pcReadNavV??`bottom`:e.mobReadNavV??`bottom`,b?e.pcReadNavH:e.mobReadNavH,`right`),S=Et(b?e.pcReadSetDir:e.mobReadSetDir,b?e.pcReadSetV??`middle`:e.mobReadSetV??`middle`,b?e.pcReadSetH:e.mobReadSetH,`right`),C=Math.max(3,Number(n.navCount)||5),w=Math.max(4,Number(n.setCount)||10),T=x.dir===`horizontal`?j(Math.round(Number(n.navW)||C*46+2),140,p):46,E=x.dir===`vertical`?j(Math.round(Number(n.navH)||C*44),110,m):46,D=S.dir===`horizontal`?j(Math.round(Number(n.setW)||w*38+2),140,p):46,ee=S.dir===`vertical`?j(Math.round(Number(n.setH)||w*38+2),84,m):46,O={...x,...tn({w:T,h:E,dir:x.dir,v:x.v,hAlign:x.hAlign,box:h}),natW:T,natH:E},k={...S,...tn({w:D,h:ee,dir:S.dir,v:S.v,hAlign:S.hAlign,box:h}),natW:D,natH:ee},te=!1,ne=``;if(en(O,k,8)){if(te=!0,O.dir===`horizontal`&&k.dir===`horizontal`)O.v===`top`?k.y=Math.min(f-k.h,O.y+O.h+8):(k.y=Math.max(d,f-k.h),O.y=Math.max(d,k.y-O.h-8)),ne=`两栏位置重叠，已自动上下错开`;else if(O.dir!==k.dir){let e=O.dir===`horizontal`?O:k,t=O.dir===`vertical`,n=t?O:k,r=t?x:S,i=e.v===`top`?{minX:8,maxX:u,minY:Math.min(f-60,e.y+e.h+8),maxY:f}:{minX:8,maxX:u,minY:d,maxY:Math.max(d+60,e.y-8)},a=Math.max(64,i.maxY-i.minY),o=Math.min(n.natH,a),s=tn({w:n.w,h:o,dir:`vertical`,v:r.v,hAlign:r.hAlign,box:i});if(Object.assign(n,s,{h:o,maxH:a}),en(O,k,8)&&!(n.x+n.w+8<=e.x)){let t=r.hAlign===`right`?8:u-n.w;en({...n,x:t},e,8)||(n.x=t)}ne=`两栏区域交叉，已自动调整高度避免重叠`}else{let e=Math.min(k.natH,136);if(m>=O.natH+8+e){if(nn(O.v)<=nn(k.v)){let t=Math.min(O.natH,Math.max(100,m-e-8)),n=Math.max(90,m-t-8),r=Math.min(k.natH,n);if(O.h=t,O.maxH=t,k.h=r,k.maxH=n,O.v===`bottom`&&k.v===`bottom`)k.y=f-r,O.y=Math.max(d,k.y-t-8);else if(O.v===`middle`&&k.v===`middle`){let e=t+8+r,n=j(Math.round(d+(m-e)/2),d,f-e);O.y=n,k.y=n+t+8}else O.v===`middle`&&k.v===`bottom`?(k.y=f-r,O.y=j(Math.round(d+(m-t)/2),d,Math.max(d,k.y-t-8))):(O.y=d,k.y=k.v===`bottom`?f-r:j(Math.round(d+(m-r)/2),Math.min(f-r,d+t+8),f-r))}else{let e=Math.min(k.natH,Math.max(110,m-O.natH-8)),t=Math.max(96,m-e-8),n=Math.min(O.natH,t);k.h=e,k.maxH=e,k.y=d,O.h=n,O.maxH=t,O.y=O.v===`bottom`?f-n:j(Math.round(d+(m-n)/2),Math.min(f-n,d+e+8),f-n)}ne=`两栏位于同侧，已自动上下分段排布`}else k.x=O.hAlign===`left`?Math.min(u-k.w,O.x+O.w+8):Math.max(8,O.x-k.w-8),ne=`屏幕高度有限，已自动并列错开`}}return{viewport:{width:r,height:i,topInset:a,bottomInset:o,formTop:l},safeArea:h,ear:y,nav:O,set:k,adjusted:te,conflictNote:ne}}function an(e={},t={},n={}){let r=Math.max(640,Math.round(Number(t.width)||Tt.width)),i=Math.max(400,Math.round(Number(t.height)||Tt.height)),a=j(Math.round(Number(t.topInset)||0),0,80),o=j(Math.round(Number(t.bottomInset)||0),0,64),s=Math.round(r*.6),c=Number(t.sheldLeft),l=Number(t.sheldRight),u=Number.isFinite(c)?j(Math.round(c),0,r):Math.round((r-s)/2),d=Number.isFinite(l)?j(Math.round(l),u+120,r):Math.min(r,u+s),f=Number(t.formTop),p=Number.isFinite(f)&&f>140&&f<i?Math.round(f):i-o-72,m=r-12,h=Math.max(12,a+12),g=Math.max(h+140,i-o-14),_=Math.max(h+140,Math.min(g,p-10)),v=Math.max(240,m-12),y=Math.max(140,g-h),b=Et(e.pcReadNavDir,e.pcReadNavV??`bottom`,e.pcReadNavH,`right`),x=Et(e.pcReadSetDir,e.pcReadSetV??`middle`,e.pcReadSetH,`right`),S=Math.max(3,Number(n.navCount)||4),C=Math.max(4,Number(n.setCount)||10),w=b.dir===`horizontal`?j(Math.round(Number(n.navW)||S*46+2),140,v):46,T=b.dir===`vertical`?j(Math.round(Number(n.navH)||S*46+2),110,y):46,E=x.dir===`horizontal`?j(Math.round(Number(n.setW)||C*38+2),140,v):46,D=x.dir===`vertical`?j(Math.round(Number(n.setH)||C*38+2),96,y):46,ee=(e,t,n)=>{if(e.dir===`vertical`){let r=e.hAlign===`right`?j(Math.round(d+12),12,Math.max(12,m-t)):j(Math.round(u-t-12),12,Math.max(12,m-t)),i=Math.min(n,y),a=h;return e.v===`bottom`?a=g-i:e.v===`middle`&&(a=Math.round(h+(y-i)/2)),a=j(a,h,Math.max(h,g-i)),{...e,x:r,y:a,w:t,h:i,maxW:v,maxH:y,natW:t,natH:n}}let r=Math.min(t,v),i=12;e.hAlign===`right`?i=m-r:e.hAlign===`center`&&(i=Math.round(12+(v-r)/2)),i=j(i,12,Math.max(12,m-r));let a=i<d+6&&i+r>u-6,o=e.v===`bottom`&&a?_:g,s=e.v===`top`?h:j(o-n,h,Math.max(h,o-n));return{...e,x:i,y:s,w:r,h:n,maxW:v,maxH:Math.max(60,o-h),natW:t,natH:n}},O=ee(b,w,T),k=ee(x,E,D),te=!1,ne=``;if(en(O,k,12)){if(te=!0,O.dir===`horizontal`&&k.dir===`horizontal`){if(O.v===`top`)k.y=Math.min(g-k.h,O.y+O.h+12);else{let e=Math.min(O.y+O.h,k.y+k.h);k.y=Math.max(h,e-k.h),O.y=Math.max(h,k.y-O.h-12)}ne=`两栏位置重叠，已自动上下错开`}else if(O.dir!==k.dir){let e=O.dir===`horizontal`?O:k,t=O.dir===`vertical`,n=t?O:k,r=t?b:x,i=e.v===`top`?{minX:12,maxX:m,minY:Math.min(g-80,e.y+e.h+12),maxY:g}:{minX:12,maxX:m,minY:h,maxY:Math.max(h+80,e.y-12)},a=Math.max(80,i.maxY-i.minY),o=Math.min(n.natH,a),s=i.minY;r.v===`bottom`?s=i.maxY-o:r.v===`middle`&&(s=Math.round(i.minY+(a-o)/2)),n.y=j(s,i.minY,Math.max(i.minY,i.maxY-o)),n.h=o,n.maxH=a,ne=`两栏区域交叉，已自动调整高度避免重叠`}else{let e=Math.min(k.natH,160);if(y>=O.natH+12+e){if(nn(O.v)<=nn(k.v)){let t=Math.min(O.natH,Math.max(110,y-e-12)),n=Math.max(100,y-t-12),r=Math.min(k.natH,n);if(O.h=t,O.maxH=t,k.h=r,k.maxH=n,O.v===`bottom`&&k.v===`bottom`)k.y=g-r,O.y=Math.max(h,k.y-t-12);else if(O.v===`middle`&&k.v===`middle`){let e=t+12+r,n=j(Math.round(h+(y-e)/2),h,g-e);O.y=n,k.y=n+t+12}else O.v===`middle`&&k.v===`bottom`?(k.y=g-r,O.y=j(Math.round(h+(y-t)/2),h,Math.max(h,k.y-t-12))):(O.y=h,k.y=k.v===`bottom`?g-r:j(Math.round(h+(y-r)/2),Math.min(g-r,h+t+12),g-r))}else{let e=Math.min(k.natH,Math.max(120,y-O.natH-12)),t=Math.max(100,y-e-12),n=Math.min(O.natH,t);k.h=e,k.maxH=e,k.y=h,O.h=n,O.maxH=t,O.y=O.v===`bottom`?g-n:j(Math.round(h+(y-n)/2),Math.min(g-n,h+e+12),g-n)}ne=`两栏位于同侧，已自动上下分段排布`}else{let e=O.hAlign===`left`,t=e?O.x-k.w-12:O.x+O.w+12;k.x=t>=12&&t+k.w<=m?t:e?Math.min(m-k.w,O.x+O.w+12):Math.max(12,O.x-k.w-12),ne=`窗口高度有限，已自动并列错开`}}}return{viewport:{width:r,height:i,topInset:a,bottomInset:o,sheldLeft:u,sheldRight:d,formTop:p},safeArea:{minX:12,maxX:m,minY:h,maxY:g},nav:O,set:k,adjusted:te,conflictNote:ne}}var on=`better-tavern-ui:prefs:v6`,sn=`st-modern-ui:prefs:v6`,cn=new Set([`scroll`,`button`,`fixed`]),ln=new Set([`dynamic`,`static`,`off`]),un=new Set([0,3,5,10,15]),dn=new Set([`dismiss`,`open`]),fn={view:`cover`,shelfSort:`recent`,shelfMobToolbarMode:`scroll`,cardWidthDesktop:156,cardWidthMobile:108,sidebarWidth:236,wiBooksWidth:236,wiEntriesWidth:316,wsSubWidth:236,wiBookView:`grid`,wiHideBound:!1,wiBookSort:`name_asc`,wiSort:`priority`,wiGroupByPos:!1,wiExpandContentByDefault:!1,wsLayoutMode:`scroll`,showWorkspaceFavorites:!0,mobWsFavAutoOpenSub:!0,mobWsSettingsAutoOpenSub:!1,mobHubLayout:`grid`,clickAction:`open`,skin:`theme`,skinScope:`all`,skinOptions:{},fxLevel:`dynamic`,onboardingDone:!1,prevNativeTheme:``,syncThemeChrome:!0,showBadge:!0,showTime:!0,modernNotifications:!0,notifClickAction:`dismiss`,notifShowBadge:!0,notifDnd:!1,manageFloatingWidgets:!1,experimentalBatchImporter:!1,experimentalFastBlur:!1,fastBlurStrength:10,mobReadTabSide:`right`,mobReadTabOffset:50,mobReadNavDir:`vertical`,mobReadNavV:`bottom`,mobReadNavH:`right`,mobReadSetDir:`vertical`,mobReadSetV:`middle`,mobReadSetH:`right`,mobReadDoubleTap:!1,pcReadNavDir:`vertical`,pcReadNavV:`bottom`,pcReadNavH:`right`,pcReadSetDir:`vertical`,pcReadSetV:`middle`,pcReadSetH:`right`,pcReadLayoutMode:`dual`,mobReadLayoutMode:`single`,pcReadSinglePos:`top`,mobReadSinglePos:`top`,pcReadAutoHide:!0,mobReadAutoHide:!0,pcReadScrollUpReveal:!0,mobReadScrollUpReveal:!0,pcReadIdleHideSec:5,mobReadIdleHideSec:5,readBlankTapMode:`single`,readSelectionToolbar:!0,readQrAutoHide:!1,readExitTwoStep:!0,readSetFoldEnabled:!0,pcReadSettingsExpanded:!0,mobReadSettingsExpanded:!1,readSetOrder:[...bt],readSetFolded:[...xt],hiddenTags:[ie]},pn=null,mn=new Set;function hn(e){if(!e||typeof e!=`object`||Array.isArray(e))return{};let t={};for(let[n,r]of Object.entries(e)){if(!/^[a-z0-9_-]+$/i.test(n)||!r||typeof r!=`object`||Array.isArray(r))continue;let e={},i=0;for(let[t,n]of Object.entries(r))/^[a-z0-9_-]+$/i.test(t)&&(typeof n==`boolean`||typeof n==`number`&&Number.isFinite(n)||typeof n==`string`&&n.length>0&&n.length<=128)&&(e[t]=n,i+=1);i>0&&(t[n]=e)}return t}function gn(e){let t={};if(!e||typeof e!=`object`)return t;for(let[n,r]of Object.entries(e))r&&typeof r==`object`&&!Array.isArray(r)&&(t[n]={...r});return t}function _n(e,t){let n=Object.keys(e||{}),r=Object.keys(t||{});if(n.length!==r.length)return!1;for(let r of n){if(!Object.hasOwn(t,r))return!1;let n=e[r]||{},i=t[r]||{},a=Object.keys(n),o=Object.keys(i);if(a.length!==o.length)return!1;for(let e of a)if(!Object.hasOwn(i,e)||n[e]!==i[e])return!1}return!0}function vn(e,t){if(!Array.isArray(e)||!Array.isArray(t)||e.length!==t.length)return!1;for(let n=0;n<e.length;n+=1)if(e[n]!==t[n])return!1;return!0}function yn(e){if(!Array.isArray(e))return[ie];let t=[],n=new Set;for(let r of e){if(typeof r!=`string`)continue;let e=r===`备份​`?ie:r.trim();e&&!n.has(e)&&(n.add(e),t.push(e))}return t}function bn(e){if(!e||typeof e!=`object`)return{};let t={};typeof e.cardWidth==`number`&&e.cardWidthDesktop===void 0&&(t.cardWidthDesktop=e.cardWidth);for(let n of Object.keys(fn)){if(!Object.hasOwn(e,n))continue;let r=e[n],i=fn[n];if(n===`skinOptions`){let e=hn(r);Object.keys(e).length>0&&(t.skinOptions=e)}else if(n===`readSetOrder`)t.readSetOrder=St(r);else if(n===`readSetFolded`)t.readSetFolded=Ct(r);else if(n===`hiddenTags`)Array.isArray(r)&&(t.hiddenTags=yn(r));else if(typeof i==`boolean`)t[n]=!!r;else if(typeof i==`number`){let e=Number(r);Number.isFinite(e)&&(t[n]=e)}else typeof i==`string`&&typeof r==`string`&&(r.length>0||n===`prevNativeTheme`)&&(t[n]=r)}if(t.skin===`dusk`)t.skin=`paper`,t.skinOptions={...t.skinOptions||{},paper:{...t.skinOptions?.paper||{},variant:`dusk`}};else if(t.skin===`palico`||t.skin===`bluecat`){let e=t.skin;t.skin=`cat`,t.skinOptions={...t.skinOptions||{},cat:{...t.skinOptions?.cat||{},variant:e}}}if(t.fxLevel&&!ln.has(t.fxLevel)&&delete t.fxLevel,t.notifClickAction&&!dn.has(t.notifClickAction)&&delete t.notifClickAction,t.skinScope&&t.skinScope!==`shell`&&(t.skinScope=`all`),t.shelfMobToolbarMode&&!cn.has(t.shelfMobToolbarMode)&&delete t.shelfMobToolbarMode,t.mobReadTabSide&&!dt.has(t.mobReadTabSide)&&delete t.mobReadTabSide,t.mobReadTabOffset!==void 0&&(t.mobReadTabOffset=Math.min(100,Math.max(0,Math.round(t.mobReadTabOffset)))),t.fastBlurStrength!==void 0&&(t.fastBlurStrength=Math.min(28,Math.max(2,Math.round(t.fastBlurStrength)))),t.mobReadNavDir&&!ft.has(t.mobReadNavDir)&&delete t.mobReadNavDir,t.mobReadNavV&&!pt.has(t.mobReadNavV)&&delete t.mobReadNavV,t.mobReadNavH&&!mt.has(t.mobReadNavH)&&delete t.mobReadNavH,t.mobReadSetDir&&!ft.has(t.mobReadSetDir)&&delete t.mobReadSetDir,t.mobReadSetV&&!pt.has(t.mobReadSetV)&&delete t.mobReadSetV,t.mobReadSetH&&!mt.has(t.mobReadSetH)&&delete t.mobReadSetH,t.pcReadNavDir&&!ft.has(t.pcReadNavDir)&&delete t.pcReadNavDir,t.pcReadNavV&&!pt.has(t.pcReadNavV)&&delete t.pcReadNavV,t.pcReadNavH&&!mt.has(t.pcReadNavH)&&delete t.pcReadNavH,t.pcReadSetDir&&!ft.has(t.pcReadSetDir)&&delete t.pcReadSetDir,t.pcReadSetV&&!pt.has(t.pcReadSetV)&&delete t.pcReadSetV,t.pcReadSetH&&!mt.has(t.pcReadSetH)&&delete t.pcReadSetH,t.pcReadLayoutMode&&!ht.has(t.pcReadLayoutMode)&&delete t.pcReadLayoutMode,t.mobReadLayoutMode&&!ht.has(t.mobReadLayoutMode)&&delete t.mobReadLayoutMode,t.pcReadSinglePos&&!gt.has(t.pcReadSinglePos)&&delete t.pcReadSinglePos,t.mobReadSinglePos&&!gt.has(t.mobReadSinglePos)&&delete t.mobReadSinglePos,t.readBlankTapMode&&!_t.has(t.readBlankTapMode)&&delete t.readBlankTapMode,t.pcReadIdleHideSec!==void 0){let e=Math.round(Number(t.pcReadIdleHideSec));un.has(e)?t.pcReadIdleHideSec=e:delete t.pcReadIdleHideSec}if(t.mobReadIdleHideSec!==void 0){let e=Math.round(Number(t.mobReadIdleHideSec));un.has(e)?t.mobReadIdleHideSec=e:delete t.mobReadIdleHideSec}return t}function xn(){try{let e=localStorage.getItem(on)??localStorage.getItem(sn);if(!e)return{};let t=JSON.parse(e);return localStorage.getItem(on)||localStorage.setItem(on,e),bn(t)}catch{return{}}}function Sn(e){try{localStorage.setItem(on,JSON.stringify(e))}catch{}}function Cn(e){let t={};for(let[n,r]of Object.entries(e))if(Object.hasOwn(fn,n)){if(n===`skinOptions`){let e=hn(r);Object.keys(e).length>0&&(t.skinOptions=e)}else if(n===`readSetOrder`){let e=St(r);vn(e,fn.readSetOrder)||(t.readSetOrder=e)}else if(n===`readSetFolded`){let e=Ct(r);vn(e,fn.readSetFolded)||(t.readSetFolded=e)}else if(n===`hiddenTags`){let e=yn(r);vn(e,fn.hiddenTags)||(t.hiddenTags=e)}else r!==fn[n]&&(t[n]=r)}return t}function wn(e){return{...e,skinOptions:gn(e.skinOptions),readSetOrder:St(e.readSetOrder),readSetFolded:Ct(e.readSetFolded),hiddenTags:yn(e.hiddenTags)}}function Tn(e){for(let t of[...mn])try{t(e)}catch{}}function En(){if(pn)return pn;let e=ge(),t=e===null?xn():bn(e);return pn={...fn,...t,skinOptions:gn(t.skinOptions),readSetOrder:St(t.readSetOrder),readSetFolded:Ct(t.readSetFolded),hiddenTags:Object.hasOwn(t,`hiddenTags`)?yn(t.hiddenTags):[...fn.hiddenTags]}}function er(){if(!me())return!1;let e=ge();if(e===null){let e=Cn(En());return _e(e),Sn(e),!1}let t=bn(e),n={...fn,...t,skinOptions:gn(t.skinOptions),readSetOrder:St(t.readSetOrder),readSetFolded:Ct(t.readSetFolded),hiddenTags:Object.hasOwn(t,`hiddenTags`)?yn(t.hiddenTags):[...fn.hiddenTags]},r=En(),i=!1;for(let e of Object.keys(fn))if(e===`skinOptions`){if(!_n(r.skinOptions,n.skinOptions)){i=!0;break}}else if(e===`readSetOrder`||e===`readSetFolded`||e===`hiddenTags`){if(!vn(r[e],n[e])){i=!0;break}}else if(r[e]!==n[e]){i=!0;break}return pn=n,Sn(Cn(n)),i&&Tn(wn(n)),i}function M(){return wn(En())}function tr(e){let t=En()[e];return e===`skinOptions`?gn(t):e===`readSetOrder`?St(t):e===`readSetFolded`?Ct(t):e===`hiddenTags`?yn(t):t}function nr(e){let t=Cn(e);Sn(t),me()&&_e(t),Tn(wn(e))}function rr(e,t){if(!Object.hasOwn(fn,e))return;let n=En();if(e===`skinOptions`){let e=hn(t);if(_n(n.skinOptions,e))return;n.skinOptions=e,nr(n)}else if(e===`readSetOrder`){let e=St(t);if(vn(n.readSetOrder,e))return;n.readSetOrder=e,nr(n)}else if(e===`readSetFolded`){let e=Ct(t);if(vn(n.readSetFolded,e))return;n.readSetFolded=e,nr(n)}else if(e===`hiddenTags`){let e=yn(t);if(vn(n.hiddenTags,e))return;n.hiddenTags=e,nr(n)}else if((e!==`pcReadLayoutMode`&&e!==`mobReadLayoutMode`||ht.has(t))&&(e!==`pcReadSinglePos`&&e!==`mobReadSinglePos`||gt.has(t))&&(e!==`readBlankTapMode`||_t.has(t))&&(e!==`fxLevel`||ln.has(t))){if(e===`pcReadIdleHideSec`||e===`mobReadIdleHideSec`){let e=Math.round(Number(t));if(!un.has(e))return;t=e}if(e===`fastBlurStrength`){let e=Math.round(Number(t));if(!Number.isFinite(e))return;t=Math.min(28,Math.max(2,e))}e===`shelfMobToolbarMode`&&(t=cn.has(t)?t:fn.shelfMobToolbarMode),n[e]!==t&&(n[e]=t,nr(n))}}function ir(e){if(!e)return{};let t=En().skinOptions?.[e];return t&&typeof t==`object`?{...t}:{}}function ar(e,t){if(!e||!t||typeof t!=`object`)return;let n=En(),r=n.skinOptions?.[e]?{...n.skinOptions[e]}:{},i=!1;for(let[e,n]of Object.entries(t))/^[a-z0-9_-]+$/i.test(e)&&(n==null||n===``?Object.hasOwn(r,e)&&(delete r[e],i=!0):r[e]!==n&&(r[e]=n,i=!0));if(!i)return;let a=gn(n.skinOptions);Object.keys(r).length>0?a[e]=r:delete a[e],n.skinOptions=hn(a),nr(n)}function or(e){if(!e)return;let t=En();if(!t.skinOptions||!Object.hasOwn(t.skinOptions,e))return;let n=gn(t.skinOptions);delete n[e],t.skinOptions=n,nr(t)}function sr(){pn={...fn,skinOptions:{},readSetOrder:[...bt],readSetFolded:[...xt],hiddenTags:[...fn.hiddenTags]},Sn({}),me()&&_e({}),Tn(wn(pn))}function cr(e){return mn.add(e),()=>mn.delete(e)}var lr=null,ur=0,dr=Object.create(null);function fr(e){let t=String(e??``).match(/rgba?\(([^)]+)\)/i);if(!t)return null;let n=t[1].split(/[,\s/]+/).filter(Boolean).map(e=>e.endsWith(`%`)?Number.parseFloat(e)/100*255:Number.parseFloat(e));if(n.length<3||n.some(e=>Number.isNaN(e)))return null;let r=t[1].split(/[,\s/]+/).filter(Boolean)[3],i=1;return r!==void 0&&(i=r.endsWith(`%`)?Number.parseFloat(r)/100:Number.parseFloat(r),Number.isFinite(i)||(i=1)),{r:Math.round(n[0]),g:Math.round(n[1]),b:Math.round(n[2]),a:i}}function pr(e){let t=e.slice(1);if(t.length===3||t.length===4){let e=Number.parseInt(t[0]+t[0],16),n=Number.parseInt(t[1]+t[1],16),r=Number.parseInt(t[2]+t[2],16),i=t.length===4?Number.parseInt(t[3]+t[3],16)/255:1;return Number.isNaN(e)||Number.isNaN(n)||Number.isNaN(r)?null:{r:e,g:n,b:r,a:i}}if(t.length===6||t.length===8){let e=Number.parseInt(t.slice(0,2),16),n=Number.parseInt(t.slice(2,4),16),r=Number.parseInt(t.slice(4,6),16),i=t.length===8?Number.parseInt(t.slice(6,8),16)/255:1;return Number.isNaN(e)||Number.isNaN(n)||Number.isNaN(r)?null:{r:e,g:n,b:r,a:i}}return null}function mr(e){try{if(!lr){let e=document.createElement(`canvas`);e.width=1,e.height=1,lr=e.getContext(`2d`,{willReadFrequently:!0})}if(!lr)return null;lr.clearRect(0,0,1,1),lr.fillStyle=`rgba(0, 0, 0, 0)`,lr.fillStyle=e;let t=String(lr.fillStyle||``);if(t.startsWith(`#`))return pr(t);if(t.startsWith(`rgb`))return fr(t);lr.fillRect(0,0,1,1);let n=lr.getImageData(0,0,1,1).data;return{r:n[0],g:n[1],b:n[2],a:n[3]/255}}catch{return null}}function hr(e){let t=String(e??``).trim();if(!t)return null;let n=t.toLowerCase();return n===`transparent`||n===`none`||n===`initial`||n===`unset`||n===`inherit`?null:n===`white`?{r:255,g:255,b:255,a:1}:n===`black`?{r:0,g:0,b:0,a:1}:t.startsWith(`#`)?pr(t):n.startsWith(`rgb`)?fr(t):mr(t)}function gr(e,t,n,r=0){if(r>3)return null;let i=(t.getPropertyValue(e)||n.getPropertyValue(e)||``).trim();if(!i)return null;let a=i.match(/^var\(\s*(--[^,\s)]+)\s*(?:,\s*(.+))?\)$/);return a?gr(a[1],t,n,r+1)||(a[2]?hr(a[2]):null):hr(i)}function _r(e){let t=document.querySelector(e);if(!t)return null;let n=fr(getComputedStyle(t).backgroundColor);return n&&n.a>.04?n:null}function vr(e,t=`color`){let n=document.querySelector(e);if(!n)return null;let r=fr(getComputedStyle(n)[t]);return r&&r.a>.04?r:null}function yr(e,t){if(!t)return e;if(t.a>=1)return{r:t.r,g:t.g,b:t.b,a:1};let n=t.a;return{r:Math.round(t.r*n+e.r*(1-n)),g:Math.round(t.g*n+e.g*(1-n)),b:Math.round(t.b*n+e.b*(1-n)),a:1}}function br(e,t,n){let r=Math.max(0,Math.min(1,n));return{r:Math.round(e.r*(1-r)+t.r*r),g:Math.round(e.g*(1-r)+t.g*r),b:Math.round(e.b*(1-r)+t.b*r),a:1}}function N(e,t=1){return t>=1?`rgb(${e.r}, ${e.g}, ${e.b})`:`rgba(${e.r}, ${e.g}, ${e.b}, ${t})`}function xr(e){let t=[e.r,e.g,e.b].map(e=>{let t=e/255;return t<=.03928?t/12.92:((t+.055)/1.055)**2.4});return .2126*t[0]+.7152*t[1]+.0722*t[2]}function Sr(e,t,n){for(let r of e){let e=gr(r,t,n);if(e&&e.a>.04)return e}return null}function Cr(e,t,n){let r=xr(t);for(let t of e)if(!(!t||t.a<=.1)&&Math.abs(xr(t)-r)>.14)return{r:t.r,g:t.g,b:t.b,a:1};return n}function wr(){let e=document.body;if(!e)return;let t=e.classList.contains(`st-shelf-open`)||e.classList.contains(`st-ws-open`)||e.classList.contains(`st-modal-open`),n=e.dataset.shSkin||``,r=e.dataset.rdSkin||``,i=t?n:r;i?(e.dataset.popupSkin!==i&&(e.dataset.popupSkin=i),e.classList.add(`st-skin-popup`)):(`popupSkin`in e.dataset&&delete e.dataset.popupSkin,e.classList.remove(`st-skin-popup`))}function Tr(){let e=document.body;if(!e)return;let t=!!(document.getElementById(`st-detail`)?.classList.contains(`is-open`)||document.getElementById(`st-import-modal`)?.classList.contains(`is-open`)||document.getElementById(`st-ext-manager`)?.classList.contains(`is-open`)||document.getElementById(`st-notif-center`)?.classList.contains(`is-open`));e.classList.toggle(`st-modal-open`,t),wr()}function Er(){ur&&(cancelAnimationFrame(ur),ur=0);for(let e of Object.keys(dr))document.body?.style?.removeProperty(e);dr=Object.create(null)}function ei(){try{let e=document.body,t=!!e.dataset.rdSkin,n=getComputedStyle(document.documentElement),r=getComputedStyle(e),i=fr(r.backgroundColor),a=fr(n.backgroundColor),o=(i&&i.a>.04?{r:i.r,g:i.g,b:i.b,a:1}:null)||(a&&a.a>.04?{r:a.r,g:a.g,b:a.b,a:1}:null)||{r:24,g:24,b:28,a:1},s={r:o.r,g:o.g,b:o.b,a:1};s=yr(s,gr(`--SmartThemeChatTintColor`,r,n)),s=yr(s,gr(`--SmartThemeBlurTintColor`,r,n));let c=Sr([`--ui-bg-primary`,`--izumi-surface`,`--izumi-bg`,`--ds-bg-primary`],r,n),l=Sr([`--ui-text-primary`,`--izumi-ink`,`--ds-text-primary`],r,n),u=_r(`#chat`)||_r(`#sheld`),d=_r(`#send_form`)||_r(`#form_sheld`),f=vr(`#send_form`,`borderColor`)||Sr([`--ui-border-color`,`--izumi-border`,`--SmartThemeBorderColor`],r,n),p=gr(`--SmartThemeBodyColor`,r,n),m=vr(`#chat`,`color`)||p||l||{r:238,g:238,b:242,a:1},h={...s};u&&(h=yr(h,u));let g=d?yr(h,d):h;t?c&&c.a>.65&&(s=yr(o,c)):u&&u.a>.65?s=yr(o,u):c&&c.a>.65&&(s=yr(o,c));let _=(t?null:m)||l||p||{r:238,g:238,b:242,a:1},v=gr(`--SmartThemeQuoteColor`,r,n),y=[gr(`--ui-accent-primary`,r,n),gr(`--izumi-toolbar-active-ink`,r,n),gr(`--izumi-accent`,r,n),gr(`--ds-primary-color`,r,n),v,gr(`--SmartThemeUnderlineColor`,r,n)],b=xr(s)<.44,x=xr(g)<.45,S=b?`dark`:`light`;e.dataset.stThemeTone!==S&&(e.dataset.stThemeTone=S);let C=b&&xr(_)<.35?{r:236,g:236,b:242,a:1}:!b&&xr(_)>.68?{r:24,g:28,b:36,a:1}:_,w=x&&xr(m)<.35?{r:238,g:238,b:242,a:1}:!x&&xr(m)>.68?{r:24,g:28,b:36,a:1}:m,T={r:0,g:0,b:0,a:1},E={r:255,g:255,b:255,a:1},D=b?br(s,T,.24):br(s,T,.055),ee=b?br(s,T,.11):br(s,T,.025),O=b?br(s,E,.02):br(s,E,.55),k=b?br(s,E,.065):E,te=b?br(s,E,.095):br(E,T,.015),ne=b?br(s,T,.2):br(s,T,.04),re=Cr(y,O,b?{r:78,g:148,b:255,a:1}:{r:22,g:119,b:255,a:1}),ie=xr(re)>.36?`#15161a`:`#ffffff`,ae=x?br(g,E,.05):br(g,E,.65),A=x?br(ae,E,.08):br(ae,T,.05),oe=f?N(f,x?.36:.28):x?`rgba(255, 255, 255, 0.12)`:`rgba(15, 23, 42, 0.12)`,se=Cr([gr(`--ril-navy`,r,n),...y,v],ae,re),ce={"--sh-bg-solid":N(O),"--sh-bg-rail":N(D),"--sh-bg-side":N(ee),"--sh-bg-main":N(O),"--sh-bg-card":N(k),"--sh-bg-card-hover":N(te),"--sh-bg-input":N(ne),"--sh-bg-bar-float":N(D),"--sh-bg-drawer":N(ee),"--sh-bg-popover":N(k),"--sh-bg-modal":N(O),"--sh-bar-blur":`none`,"--sh-fg":N(C),"--sh-fg2":N(C,b?.72:.66),"--sh-fg3":N(C,b?.48:.46),"--sh-line":b?`rgba(255, 255, 255, 0.085)`:`rgba(15, 23, 42, 0.085)`,"--sh-line-strong":b?`rgba(255, 255, 255, 0.16)`:`rgba(15, 23, 42, 0.15)`,"--sh-scroll-thumb":`#7d7e87`,"--sh-scroll-thumb-hover":b?`#93949f`:`#676872`,"--sh-hover":b?`rgba(255, 255, 255, 0.07)`:`rgba(15, 23, 42, 0.048)`,"--sh-inset-hi":b?`rgba(255, 255, 255, 0.06)`:`rgba(255, 255, 255, 0.9)`,"--sh-accent":N(re),"--sh-accent-fg":N(re),"--sh-ring":N(re,.28),"--sh-sel-bg":N(re,b?.15:.1),"--sh-sel-line":N(re,b?.44:.36),"--sh-sel-fg":N(b?C:re),"--sh-primary":N(re),"--sh-primary-fg":ie,"--sh-primary-hover":N(br(re,b?E:T,.12)),"--sh-shadow-xs":b?`0 1px 2px rgba(0, 0, 0, 0.34)`:`0 1px 2px rgba(15, 23, 42, 0.06)`,"--sh-shadow-sm":b?`0 2px 8px rgba(0, 0, 0, 0.36), inset 0 1px 0 rgba(255, 255, 255, 0.05)`:`0 2px 8px rgba(15, 23, 42, 0.07), inset 0 1px 0 rgba(255, 255, 255, 0.85)`,"--sh-shadow-md":b?`0 8px 24px rgba(0, 0, 0, 0.44), inset 0 1px 0 rgba(255, 255, 255, 0.06)`:`0 8px 24px rgba(15, 23, 42, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.9)`,"--rd-surface":N(ae,.94),"--rd-hover":N(A,.98),"--rd-fg":N(w),"--rd-fg-muted":N(w,x?.72:.65),"--rd-border":oe,"--rd-accent":N(se),"--rd-accent-bg":N(se,x?.2:.14),"--rd-accent-border":N(se,x?.55:.45),"--rd-shadow":x?`0 4px 16px rgba(0, 0, 0, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.06)`:`0 4px 14px rgba(15, 23, 42, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.9)`};for(let[t,n]of Object.entries(ce))dr[t]!==n&&(dr[t]=n,e.style.setProperty(t,n))}catch{}}function ti(){ur||(ur=requestAnimationFrame(()=>{ur=0,ei()}))}var ni=`better-tavern-ui:stats:v1`,ri=`st-modern-ui:stats:v1`,ii=`better-tavern-ui:last-session:v1`,ai=`st-modern-ui:last-session:v1`,oi=null,si=0,ci=Date.now(),li=0,ui=!1,di=0,fi=0,pi=null,mi=null,hi=new Set;function gi(){if(oi)return oi;try{let e=localStorage.getItem(ni)??localStorage.getItem(ri);oi=JSON.parse(e??`{}`)??{},e&&!localStorage.getItem(ni)&&localStorage.setItem(ni,e)}catch{oi={}}return oi}function _i(){di&&(clearTimeout(di),di=0),fi&&typeof cancelIdleCallback==`function`&&(cancelIdleCallback(fi),fi=0)}function vi(){if(_i(),ui&&oi){ui=!1;try{localStorage.setItem(ni,JSON.stringify(oi))}catch{}}}function yi(){oi&&(ui=!0,di||fi||(di=window.setTimeout(()=>{di=0,typeof requestIdleCallback==`function`?fi=requestIdleCallback(()=>{fi=0,vi()},{timeout:2500}):vi()},1500)))}function bi(e){let t=gi();return t[e]||(t[e]={playSeconds:0,totalChars:0,charChars:0,userChars:0,msgCount:0,chatCount:0,lastChatFile:``,chats:{},updatedAt:0}),t[e].chats||(t[e].chats={}),t[e]}function xi(){for(let e of[...hi])try{e()}catch{}}function Si(){_i(),ui=!1,oi={};try{localStorage.removeItem(ni),localStorage.removeItem(ri),localStorage.removeItem(ii),localStorage.removeItem(ai)}catch{}xi()}function Ci({avatar:e,name:t,chat:n}){if(!e)return;let r={avatar:e,name:t??``,chat:n??``,at:Date.now()};try{localStorage.setItem(ii,JSON.stringify(r))}catch{}ye(r)}function wi(){let e=null;try{let t=localStorage.getItem(ii)??localStorage.getItem(ai),n=JSON.parse(t??`null`);t&&!localStorage.getItem(ii)&&localStorage.setItem(ii,t),n?.avatar&&(e=n)}catch{e=null}let t=ve();return t&&(!e||(Number(t.at)||0)>=(Number(e.at)||0))?t:e}var Ti=/<think>[\s\S]*?<\/think>/gi,Ei=/<thinking>[\s\S]*?<\/thinking>/gi,ea=/<style[\s\S]*?<\/style>/gi,ta=/<script[\s\S]*?<\/script>/gi,na=/<[^>]+>/g,ra=/\s+/g,ia=0,aa=0;function oa(e){if(!e)return 0;let t=String(e);return t.indexOf(`<`)===-1?t.replace(ra,``).length:t.replace(Ti,``).replace(Ei,``).replace(ea,``).replace(ta,``).replace(na,``).replace(ra,``).length}function sa(e){if(!Array.isArray(e))return{totalChars:0,charChars:0,userChars:0,msgCount:0};let t=0,n=0,r=0;for(let i of e){if(!i||typeof i!=`object`||i.is_system||typeof i.mes!=`string`||`chat_metadata`in i&&!(`mes`in i))continue;let e=oa(i.mes);r+=1,i.is_user?n+=e:t+=e}return{totalChars:t+n,charChars:t,userChars:n,msgCount:r}}function ca(e=1200){ia&&clearTimeout(ia),aa&&typeof cancelIdleCallback==`function`&&(cancelIdleCallback(aa),aa=0),ia=window.setTimeout(()=>{ia=0;let e=()=>{aa=0,la()};typeof requestIdleCallback==`function`?aa=requestIdleCallback(e,{timeout:2e3}):e()},e)}function la(){ia&&(clearTimeout(ia),ia=0),aa&&typeof cancelIdleCallback==`function`&&(cancelIdleCallback(aa),aa=0);let e=m(),t=Number(e?.characterId),n=Number.isFinite(t)?e?.characters?.[t]:null;if(!n?.avatar)return null;let r=String(e.chatId??n.chat??``).replace(/\.jsonl$/i,``),i=sa(e.chat),a=bi(n.avatar);return r&&(a.chats[r]={...i,updatedAt:Date.now()},a.lastChatFile=r),ua(a,i),a.updatedAt=Date.now(),yi(),Ci({avatar:n.avatar,name:n.name,chat:r}),xi(),a}function ua(e,t=null,{zeroWhenEmpty:n=!1}={}){let r=Object.values(e.chats??{});if(r.length===0){t?(e.totalChars=t.totalChars,e.charChars=t.charChars,e.userChars=t.userChars,e.msgCount=t.msgCount):n&&(e.totalChars=0,e.charChars=0,e.userChars=0,e.msgCount=0,e.chatCount=0);return}let i=0,a=0,o=0,s=0;for(let e of r)i+=Number(e.totalChars)||0,a+=Number(e.charChars)||0,o+=Number(e.userChars)||0,s+=Number(e.msgCount)||0;e.totalChars=i,e.charChars=a,e.userChars=o,e.msgCount=s,e.chatCount=Math.max(e.chatCount||0,r.length)}function da(e,t){if(!e||!t)return;let n=String(t).replace(/\.jsonl$/i,``).trim();if(!n)return;let r=gi()[e];r&&(r.chats&&Object.prototype.hasOwnProperty.call(r.chats,n)&&delete r.chats[n],r.lastChatFile===n&&(r.lastChatFile=``),r.chatCount=Math.max(0,(Number(r.chatCount)||0)-1),ua(r,null,{zeroWhenEmpty:!0}),r.updatedAt=Date.now(),yi());let i=wi();i?.avatar===e&&String(i.chat??``).replace(/\.jsonl$/i,``).trim()===n&&Ci({avatar:i.avatar,name:i.name,chat:``}),xi()}function fa(e,t,n){if(!e||!t||!n)return;let r=String(t).replace(/\.jsonl$/i,``).trim(),i=String(n).replace(/\.jsonl$/i,``).trim();if(!r||!i||r===i)return;let a=gi()[e];a&&(a.chats&&Object.prototype.hasOwnProperty.call(a.chats,r)&&(a.chats[i]=a.chats[r],delete a.chats[r]),a.lastChatFile===r&&(a.lastChatFile=i),a.updatedAt=Date.now(),yi());let o=wi();o?.avatar===e&&String(o.chat??``).replace(/\.jsonl$/i,``).trim()===r&&Ci({avatar:o.avatar,name:o.name,chat:i}),xi()}function pa(e,t,n=``){if(!e||!t)return;let r=gi();e!==t&&Object.prototype.hasOwnProperty.call(r,e)&&(r[t]={...r[e],updatedAt:Date.now()},delete r[e],yi());let i=wi();i?.avatar===e&&Ci({avatar:t,name:n||i.name,chat:i.chat||``}),xi()}function ma(e){if(!e)return null;let t=gi()[e];if(!t)return null;let n=Number(t.totalChars)||0,r=Number(t.charChars)||0,i=Number(t.userChars)||0,a=n>0?Math.round(r/n*100):0,o=n>0?100-a:0;return{playSeconds:Number(t.playSeconds)||0,totalChars:n,charChars:r,userChars:i,charPct:a,userPct:o,msgCount:Number(t.msgCount)||0,chatCount:Number(t.chatCount)||0,lastChatFile:t.lastChatFile||``,chats:t.chats||{}}}function ha(e){let t=Number(e)||0;return t<=0?``:t>=1e4?`${(t/1e4).toFixed(t>=1e5?0:1)}万字`:`${t.toLocaleString(`zh-CN`)}字`}function ga(e){let t=Math.floor(Number(e)||0);if(t<=0)return``;if(t<60)return`<1分钟`;let n=Math.floor(t/60);if(n<60)return`${n}分钟`;let r=Math.floor(n/60),i=n%60;return r>=10||i===0?`${r}小时`:`${r}时${i}分`}async function _a(e){let t=m();if(!t||!e?.avatar)return[];let n=typeof t.getRequestHeaders==`function`?t.getRequestHeaders():{"Content-Type":`application/json`},r=await fetch(`/api/chats/search`,{method:`POST`,headers:n,body:JSON.stringify({query:``,avatar_url:e.avatar,group_id:null})});if(!r.ok)return[];let i=await r.json();if(!Array.isArray(i))return[];let a=bi(e.avatar);return a.chatCount=i.length,yi(),i.map(e=>{let t=String(e.file_name??``).replace(/\.jsonl$/i,``),n=/branch|checkpoint|fork/i.test(t);return{fileName:t,rawFileName:e.file_name,fileSize:e.file_size??``,messageCount:Number(e.message_count??e.chat_items)||0,preview:String(e.preview_message??e.mes??``).trim(),lastMes:e.last_mes??``,isBranch:n}})}async function va(e,t=null){let n=m();if(!n||!e?.avatar)return null;let r=Array.isArray(t)?t:await _a(e),i=bi(e.avatar),a=new Set(r.map(e=>e.fileName));if(i.chats&&typeof i.chats==`object`)for(let e of Object.keys(i.chats))a.has(e)||delete i.chats[e];i.chatCount=r.length;let o=typeof n.getRequestHeaders==`function`?n.getRequestHeaders():{"Content-Type":`application/json`},s=r.slice(0,12);for(let t of s){let n=i.chats[t.fileName];if(!(n&&n.fileSize===t.fileSize&&n.msgCount===t.messageCount&&n.totalChars>0))try{let n=await fetch(`/api/chats/get`,{method:`POST`,headers:o,body:JSON.stringify({ch_name:e.name,file_name:t.fileName,avatar_url:e.avatar})});if(!n.ok)continue;let r=await n.json();if(!Array.isArray(r))continue;let a=sa(r);i.chats[t.fileName]={...a,fileSize:t.fileSize,updatedAt:Date.now()}}catch{}}return ua(i,null,{zeroWhenEmpty:!0}),i.chatCount=r.length,i.updatedAt=Date.now(),yi(),xi(),ma(e.avatar)}function ya(){ci=Date.now()}function ba(){let e=Date.now();if(!li){li=e;return}let t=Math.round((e-li)/1e3);if(li=e,t<=0||t>120||document.visibilityState!==`visible`||document.body.classList.contains(`st-shelf-open`)||e-ci>18e4)return;let n=m(),r=Number(n?.characterId),i=Number.isFinite(r)?n?.characters?.[r]:null;if(!i?.avatar)return;let a=bi(i.avatar);a.playSeconds=(Number(a.playSeconds)||0)+t,a.updatedAt=e,yi()}function xa(){if(!si){li=Date.now(),ci=Date.now();for(let e of[`pointerdown`,`keydown`,`wheel`])window.addEventListener(e,ya,{passive:!0});pi=()=>{document.visibilityState===`hidden`?(ba(),vi()):li=Date.now()},mi=()=>{ba(),vi()},document.addEventListener(`visibilitychange`,pi),window.addEventListener(`pagehide`,mi),si=window.setInterval(ba,15e3)}}function Sa(){ba(),vi(),ia&&(clearTimeout(ia),ia=0),aa&&typeof cancelIdleCallback==`function`&&(cancelIdleCallback(aa),aa=0),si&&(window.clearInterval(si),si=0);for(let e of[`pointerdown`,`keydown`,`wheel`])window.removeEventListener(e,ya);pi&&(document.removeEventListener(`visibilitychange`,pi),pi=null),mi&&(window.removeEventListener(`pagehide`,mi),mi=null)}var Ca=`better-tavern-ui:bench-diversify`,wa=`苍穹.暮色.绯红.银月.深渊.星海.雾港.极夜.琉璃.青冥.余烬.静默.逆光.浮空.霜林.永昼.幻梦.绯樱.残响.破晓.Astral.Velvet.Crimson.Silver.Hollow.Shattered.Verdant.Silent`.split(`.`),Ta=`观测日志.编年史.回廊.约定.契约.酒馆.纪元.手记.档案.诗篇.幻境.守望者.旅人.继承者.学院.庄园.迷城.往事.灯塔.列车.Covenant.Nocturne.Chronicle.Archive.Sanctuary.Requiem.Vanguard.Eden`.split(`.`),Ea=[`夜桜の記憶`,`白銀の契約`,`星屑の箱庭`,`紅蓮の輪舞`,`蒼穹の旅路`,`黄昏の図書館`,`黎明の聖域`,`幽玄の詩`],eo=`...灰心鼬.奶龙王.时之写卡器.遥远的他.云璃.泉此方.路西法酱.black and white.大辰辰皇工作区.KuroNeko.StarForge.EchoLab.Moriarty.Lumiere.NoctisWorkshop.Vespera.AetherInk.SoraStudio.YukiSora.ChronoCraft.PaperMoon.VelvetPen.NightOwl`.split(`.`),to=new WeakSet;function no(e){try{if(e?.extensionSettings?.better_tavern_ui?.benchDiversify===!0)return!0}catch{}try{return globalThis.localStorage?.getItem(Ca)===`1`}catch{return!1}}function ro(e){let t=0x811c9dc5;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}function io(e){let t=e+0x6d2b79f5|0;return t=Math.imul(t^t>>>15,1|t),(((t^=t+Math.imul(t^t>>>7,61|t))^t>>>14)>>>0)/4294967296}function ao(e,t,n){let r=n%5,i=String(e).padStart(4,`0`),a=wa[n%wa.length],o=Ta[(n>>>5)%Ta.length],s=String(t||`角色卡`).replace(/[\r\n]+/g,` `).trim().slice(0,10);return r===0?`${a}${o} · ${s} [${i}]`:r===1?`${a} ${o} #${i}`:r===2?`${s}｜${a}${o}·${i}`:r===3?`${Ea[(n>>>8)%Ea.length]} · ${s} (${i})`:`【${a}】${o}_${i}`}function oo(e){if(!e||!Array.isArray(e.characters)||e.characters.length===0||!no(e))return!1;let t=Date.now(),n=e.characters,r=e?.extensionSettings?.better_tavern_ui?.benchWorldPool,i=Array.isArray(r)&&r.length>0?r:[];if(i.length===0){let e=new Set;for(let t of n){let n=t?.data?.extensions?.world;n&&!e.has(n)&&(e.add(n),i.push(n))}}let a=0;for(let e=0;e<n.length;e++){let r=n[e];if(!r||typeof r!=`object`||to.has(r))continue;let o=String(r.avatar??``),s=o.match(/^BT_(\d+)__/i);if(!s){to.add(r);continue}let c=Number.parseInt(s[1],10)||e+1,l=ro(o)^Math.imul(c,0x9e3779b1),u=io(l),d=io(l^0x9e3779b9),f=io(l^0x85ebca6b),p=io(l^0xc2b2ae35),m=ao(c,r.name||r.data?.name||``,l>>>0),h=eo[(l>>>3)%eo.length],g=u<.14,_=t-Math.floor(d*730*86400*1e3),v=f<.45,y=v?t-Math.floor(p**2*360*86400*1e3):0;r.name=m,r.creator=h,r.fav=g,r.date_added=_,r.create_date=new Date(_).toISOString(),r.date_last_chat=y,r.chat_size=v?Math.floor((u+.05)*45e5):0,r.data_size=Math.floor(180+d**2*18e4),r.data&&typeof r.data==`object`||(r.data={}),r.data.name=m,r.data.creator=h,r.data.extensions&&typeof r.data.extensions==`object`||(r.data.extensions={}),r.data.extensions.fav=g,i.length>0&&(f<.84?r.data.extensions.world=i[(l>>>4)%i.length]:r.data.extensions.world=``),to.add(r),a++}return a>0}var so=0;function co(){return so+=1,()=>{so=Math.max(0,so-1)}}function lo(e){return String(e??``).replace(/\.[^.]+$/,``).trim()}function uo(e){return String(e??``).trim().replace(/\s+/g,` `).toLowerCase()}function fo(e){let t=String(e??``).trim();if(!t)return null;let n=t.match(/(\d+(?:\.\d+)*)/);if(!n)return null;let r=n[1].split(`.`).map(e=>Number.parseInt(e,10));return r.length===0||r.some(e=>!Number.isFinite(e))?null:r}function po(e){return!Array.isArray(e)||e.length===0?``:`v${e.join(`.`)}`}function mo(e,t){let n=Array.isArray(e)&&e.length>0,r=Array.isArray(t)&&t.length>0;if(!n&&!r)return 0;if(n&&!r)return 1;if(!n&&r)return-1;let i=Math.max(e.length,t.length);for(let n=0;n<i;n++){let r=n<e.length?e[n]:0,i=n<t.length?t[n]:0;if(r!==i)return r-i}return 0}var ho=/\s*[(\[（【]\s*(?:(?:(?:version|ver\.?|v|版本|第)\s*[:：._\-]?\s*(\d+(?:\.\d+)*)\s*版?)|(\d+\.\d+(?:\.\d+)*)\s*版?|(\d+(?:\.\d+)*)\s*版)\s*[)\]）】]\s*$/i,go=/(?:(?:[\s\-_—–·~|/]*)(?<![a-zA-Z])(?:version|ver\.?|v)\s*[:：._\-]?\s*(\d+(?:\.\d+)*)\s*版?|(?:[\s\-_—–·~|/]*)(?:版本|第)\s*[:：._\-]?\s*(\d+(?:\.\d+)*)\s*版?|(?:[\s\-_—–·~|/]*)(\d+(?:\.\d+)*)\s*版)\s*$/i,_o=/(?:[\s\-_—–·~|/]+)(\d+\.\d+(?:\.\d+)*)\s*$/i,vo=/[\s\-_—–·~|/]+$/;function yo(e){let t=String(e??``).trim();if(!t)return{baseName:``,baseKey:``,nameVersion:null,rawVersionText:``};let n=t,r=null,i=``;for(let e=0;e<2;e++){let e=n.match(ho),t=e?e[1]||e[2]||e[3]:``;if(e||(e=n.match(go),t=e?e[1]||e[2]||e[3]:``),e||(e=n.match(_o),t=e?e[1]:``),!e||!t)break;let a=n.slice(0,e.index).replace(vo,``).trim();if(!a)break;let o=fo(t);if(!o)break;n=a,r||(r=o,i=t)}return{baseName:n,baseKey:uo(n),nameVersion:r,rawVersionText:i}}function bo(e){if(typeof e==`number`&&Number.isFinite(e))return e;let t=String(e??``).trim();if(!t)return 0;let n=Number(t);if(Number.isFinite(n)&&n>0)return n;let r=t.match(/^(\d{4})-(\d{1,2})-(\d{1,2})\s*@(\d{1,2})h\s*(\d{1,2})m\s*(\d{1,2})s(?:\s*(\d{1,3})ms)?/i);if(r){let e=new Date(Number(r[1]),Number(r[2])-1,Number(r[3]),Number(r[4]),Number(r[5]),Number(r[6]),Number(r[7]||0)).getTime();if(Number.isFinite(e))return e}let i=Date.parse(t);return Number.isFinite(i)?i:0}function xo(e){let t=yo(e?.name),n=String(e?.data?.character_version??e?.character_version??``).trim(),r=fo(n),i=bo(e?.date_added)||bo(e?.create_date),a=po(t.nameVersion)||po(r)||``;return{baseName:t.baseName,baseKey:t.baseKey,nameVersion:t.nameVersion,fieldVersion:r,fieldRaw:n,importTs:i,displayVersion:a}}function So(e,t,{compareImportTime:n=!0}={}){let r=e?.nameVersion,i=t?.nameVersion,a=e?.fieldVersion,o=t?.fieldVersion;if(r&&i){let e=mo(r,i);if(e!==0)return e}else if(r||i){let e=mo(r||a,i||o);if(e!==0)return e}let s=mo(a,o);return s===0?n?(e?.importTs||0)-(t?.importTs||0):0:s}function Co(e,t,n){let r=yo(e),i=fo(t),a={nameVersion:r.nameVersion,fieldVersion:i,importTs:0},o=xo(n),s=So(a,o,{compareImportTime:!1}),c=po(r.nameVersion)||po(i)||``,l=o.displayVersion||``;return{relation:s>0?`newer`:s<0?`older`:`same`,incomingLabel:c,existingLabel:l,incomingBaseKey:r.baseKey,existingBaseKey:o.baseKey}}function wo(e,t,n){if(!t)return;let r=e.get(t);r||(r=[],e.set(t,r)),r.push(n)}function To(e,t,n=``,r=``){return e.length<=1||e.sort((e,i)=>{let a=t.get(e.avatar)||xo(e),o=So(t.get(i.avatar)||xo(i),a,{compareImportTime:!0});if(o!==0)return o;if(n){if(e.avatar===n)return-1;if(i.avatar===n)return 1}let s=bo(i.date_last_chat)-bo(e.date_last_chat);if(s!==0)return s;if(r){let t=+(uo(e.name)===r),n=+(uo(i.name)===r);if(t!==n)return n-t}return 0}),e}function Eo(e,t=``,n=m()){let r=new Map,i=new Map,a=new Map,o=new Map,s=new Map,c=new Map,l=Array.isArray(e)?e:[],u=new Set;for(let e of n?.tags??[])e?.id&&A(e.name)&&u.add(e.id);let d=u.size>0&&n?.tagMap&&typeof n.tagMap==`object`?n.tagMap:null;for(let e=0;e<l.length;e++){let t=l[e];if(!t||!t.avatar)continue;if(s.set(t.avatar,t),d){let e=d[t.avatar];if(Array.isArray(e)&&e.some(e=>u.has(e)))continue}let n=xo(t);c.set(t.avatar,n),wo(r,uo(t.name),t),wo(i,n.baseKey,t);let f=lo(t.avatar),p=uo(f);wo(a,p,t);let m=yo(f).baseKey;m&&m!==p&&wo(o,m,t)}for(let[e,n]of r)To(n,c,t,e);for(let e of i.values())To(e,c,t,``);for(let e of a.values())To(e,c,t,``);for(let e of o.values())To(e,c,t,``);return{byName:r,byBaseName:i,byAvatarStem:a,byBaseAvatarStem:o,byAvatar:s,versionByAvatar:c,activeAvatar:t}}function es(e,t,n=``){if(!e)return[];let r=uo(t),i=yo(t).baseKey,a=r?e.byName?.get(r):null,o=i?e.byBaseName?.get(i):null;if(a?.length||o?.length){if(!a?.length)return o;if(!o?.length||a===o)return a;let t=[],n=new Set;for(let e of a)n.has(e.avatar)||(n.add(e.avatar),t.push(e));for(let e of o)n.has(e.avatar)||(n.add(e.avatar),t.push(e));return To(t,e.versionByAvatar,e.activeAvatar,r)}let s=n||t,c=uo(s),l=yo(s).baseKey,u=(c?e.byAvatarStem?.get(c):null)||(l?e.byBaseAvatarStem?.get(l):null)||(l?e.byBaseName?.get(l):null);return u?.length?u:[]}async function ts(e=null){let t=e||await a(()=>import(`/scripts/world-info.js`),[],import.meta.url).catch(()=>null),n=Array.isArray(t?.world_names)?t.world_names:m()?.getWorldInfoNames?.()??[],r=new Set;for(let e=0;e<n.length;e++){let t=String(n[e]??``).trim();t&&r.add(t.toLowerCase())}return r}function ns(e,t){let n=String(e??``).trim()||`新世界书`,r=n.toLowerCase();if(!t.has(r))return t.add(r),n;let i=n.replace(/\s*\(\d+\)$/,``)||`新世界书`;for(let e=2;e<1e5;e++){let n=`${i} (${e})`,r=n.toLowerCase();if(!t.has(r))return t.add(r),n}let a=`${i}_${Date.now().toString(36)}`;return t.add(a.toLowerCase()),a}async function rs(e,t,{wiMod:n=null,reservedWorlds:r=null,updateList:i=!0}={}){let o=n||await a(()=>import(`/scripts/world-info.js`),[],import.meta.url),s=await ts(o);if(r instanceof Set)for(let e of r)s.add(String(e).toLowerCase());let c=ns(e,s);return r instanceof Set&&r.add(c.toLowerCase()),await o.saveWorldInfo(c,t,!0),i&&await o.updateWorldInfoList?.(),c}function is(e=new Date){let t=e=>String(e).padStart(2,`0`);return`${e.getFullYear()}${t(e.getMonth()+1)}${t(e.getDate())}-${t(e.getHours())}${t(e.getMinutes())}`}function as(e=m()){if(!e||!Array.isArray(e.tags))return null;let t=e.tags.find(e=>e&&A(e.name));if(!t){let n=0;for(let t of e.tags){let e=Number(t?.sort_order)||0;e>n&&(n=e)}t={id:typeof e.uuidv4==`function`?e.uuidv4():`tag-btu-backup-${Date.now().toString(36)}`,name:ie,folder_type:`NONE`,filter_state:`UNDEFINED`,sort_order:n+1,is_hidden_on_character_card:!1,color:`#64748b`,color2:``,create_date:Date.now()},e.tags.push(t)}return t}async function os(e,t,n,r,i){try{let{accountStorage:e}=await a(async()=>{let{accountStorage:e}=await import(`/scripts/util/AccountStorage.js`);return{accountStorage:e}},[],import.meta.url);e.setItem(`AlertWI_${t}`,`true`),e.setItem(`AlertRegex_${t}`,`true`)}catch{try{localStorage.setItem(`AlertWI_${t}`,`true`),localStorage.setItem(`AlertRegex_${t}`,`true`)}catch{}}let o=!1,s=i?.extensionSettings;if(s&&typeof s==`object`){Array.isArray(s.character_allowed_regex)&&s.character_allowed_regex.includes(e)&&(s.character_allowed_regex.includes(t)||(s.character_allowed_regex.push(t),o=!0));let i=s.tavern_helper?.script;i&&typeof i==`object`&&(Array.isArray(i.popuped?.characters)&&!i.popuped.characters.includes(t)&&(i.popuped.characters.push(t),o=!0),Array.isArray(i.enabled?.characters)&&i.enabled.characters.includes(e)&&!i.enabled.characters.includes(t)&&(i.enabled.characters.push(t),o=!0),r&&(Array.isArray(i.popuped?.worldbooks)&&!i.popuped.worldbooks.includes(r)&&(i.popuped.worldbooks.push(r),o=!0),n&&Array.isArray(i.enabled?.worldbooks)&&i.enabled.worldbooks.includes(n)&&!i.enabled.worldbooks.includes(r)&&(i.enabled.worldbooks.push(r),o=!0)))}o&&i?.saveSettingsDebounced?.()}function ss(e,t,n,r){let i=String(e??``).trim();if(!i)return!1;let a=new Set((t??[]).filter(Boolean)),o=new Set([...a].map(e=>lo(e))),s=String(r?.chatMetadata?.world_info??``).trim();if(s&&s===i)return!0;let c=Array.isArray(n?.world_info?.charLore)?n.world_info.charLore:[];for(let e of c)if(e?.name&&!o.has(e.name)&&Array.isArray(e.extraBooks)&&e.extraBooks.includes(i))return!0;for(let e of r?.characters??[])if(e?.avatar&&!a.has(e.avatar)&&String(e?.data?.extensions?.world??``).trim()===i)return!0;return!1}async function cs(e,{oldPrimaryWorld:t=``,wiMod:n=null,reservedWorlds:r=null,updateWorldList:i=!1,stamp:o=``}={}){let s=m();if(!s||!e?.avatar)throw Error(`缺少待备份的旧角色卡信息`);let c=o||is(),l=typeof s.getRequestHeaders==`function`?s.getRequestHeaders():{"Content-Type":`application/json`},u=await fetch(`/api/characters/duplicate`,{method:`POST`,headers:l,body:JSON.stringify({avatar_url:e.avatar}),cache:`no-cache`});if(!u.ok)throw Error(`备份旧卡失败（HTTP ${u.status}）`);let d=await u.json().catch(()=>null),f=String(d?.path??``).trim();if(!f||d?.error||f===e.avatar)throw Error(`备份旧卡失败，未生成有效副本`);s.tagMap=s.tagMap||{};let p=Array.isArray(s.tagMap[e.avatar])?[...s.tagMap[e.avatar]]:[],h=as(s),g=[...new Set([...p,...h?.id?[h.id]:[]])];s.tagMap[f]=g,s.saveSettingsDebounced?.();let _=``,v=String(t??``).trim();if(v)try{let e=n||await a(()=>import(`/scripts/world-info.js`),[],import.meta.url).catch(()=>null),t=await ts(e);if(e&&t.has(v.toLowerCase())){let t=await e.loadWorldInfo?.(v);t&&typeof t==`object`&&(_=await rs(`${v}-${c}备份`,structuredClone(t),{wiMod:e,reservedWorlds:r,updateList:i}),et({books:[_]}))}}catch(e){throw Error(`备份旧世界书「${v}」失败：${e?.message||e}`)}let y=`${String(e.name||lo(e.avatar)).trim()}-${c}备份`,b={fav:!1};_&&(b.world=_);try{await fetch(`/api/characters/merge-attributes`,{method:`POST`,headers:l,body:JSON.stringify({avatar:f,name:y,fav:!1,data:{name:y,extensions:b}}),cache:`no-cache`})}catch{}return await os(e.avatar,f,v,_,s),{backupAvatar:f,backupDisplayName:y,backupWorldName:_}}async function ls(e){let t=m();if(!t||!e?.avatar)throw Error(`未找到可导出的旧角色卡`);let n=typeof t.getRequestHeaders==`function`?t.getRequestHeaders():{"Content-Type":`application/json`},r=await fetch(`/api/characters/export`,{method:`POST`,headers:n,body:JSON.stringify({format:`png`,avatar_url:e.avatar})});if(!r.ok)throw Error(`导出失败（HTTP ${r.status}）`);let i=await r.blob(),a=`${lo(e.avatar)||`character`}_backup.png`,o=document.createElement(`a`);return o.href=URL.createObjectURL(i),o.download=a,document.body.appendChild(o),o.click(),URL.revokeObjectURL(o.href),o.remove(),a}async function us(e){if(!e?.avatar)return null;let t=m(),n=e;if((e.shallow||!e.data||typeof e.data!=`object`||!e.data.extensions)&&t)try{let r=typeof t.getRequestHeaders==`function`?t.getRequestHeaders():{"Content-Type":`application/json`},i=await fetch(`/api/characters/get`,{method:`POST`,headers:r,body:JSON.stringify({avatar_url:e.avatar}),cache:`no-cache`});if(i.ok){let e=await i.json();e&&typeof e==`object`&&(n=e)}}catch{}let r=!!(C(n)||n?.data?.extensions?.fav===!0||n?.data?.extensions?.fav===`true`),i=String(n?.chat??e?.chat??``).replace(/\.jsonl$/i,``).trim(),a=String(n?.data?.extensions?.world??e?.data?.extensions?.world??``).trim();return{avatar:e.avatar,name:String(n?.name??e.name??lo(e.avatar)).trim(),oldFav:r,oldChat:i,oldPrimaryWorld:a,raw:n}}async function ds(e){if(typeof e?.isGenerating==`function`?e.isGenerating():e?.is_send_press)throw Error(`当前正在生成回复，请先停止生成后再更新角色卡`)}async function fs(e){let t=m(),n=await a(()=>import(`/script.js`),[],import.meta.url);await ds(n);let r=new Set((Array.isArray(e)?e:[e]).filter(Boolean)),i=t?.characterId!==void 0&&t?.characterId!==null?Number(t.characterId):-1,o=Number.isInteger(i)&&i>=0?t?.characters?.[i]:null;if(!o?.avatar||!r.has(o.avatar))return{wasActive:!1,avatar:``,chatFile:``,releaseGuard:null};let s=String(t?.chatId||o.chat||``).replace(/\.jsonl$/i,``).trim(),c=co();try{if(typeof n.closeCurrentChat==`function`&&await n.closeCurrentChat()===!1)throw c(),Error(`当前正在生成回复，请先停止生成后再更新角色卡`)}catch(e){throw c(),e}return{wasActive:!0,avatar:o.avatar,chatFile:s,releaseGuard:c}}async function ps(e,{refreshCharacters:t=!0}={}){if(!e?.wasActive)return;let n=m(),r=await a(()=>import(`/script.js`),[],import.meta.url);try{t&&await n?.getCharacters?.();let i=m()?.characters??[],a=i.findIndex(t=>t?.avatar===e.avatar);if(a>=0){e.chatFile&&(i[a].chat=e.chatFile),typeof r.selectCharacterById==`function`&&await r.selectCharacterById(a,{switchMenu:!1,...e.chatFile?{chatFile:e.chatFile}:{}});let t=String(m()?.chatId??``).replace(/\.jsonl$/i,``).trim();e.chatFile&&t!==e.chatFile&&typeof r.openCharacterChat==`function`&&await r.openCharacterChat(e.chatFile)}}catch(e){console.warn(`[BetterTavern UI] 更新后恢复原聊天会话失败:`,e)}finally{e.releaseGuard?.()}}async function ms(e){if(!e)return;let t=_(e),n=m();try{let t=await a(()=>import(`/script.js`),[],import.meta.url);typeof t.refreshCharacterAvatarImages==`function`&&await t.refreshCharacterAvatarImages(e)}catch{}let r=typeof n?.getThumbnailUrl==`function`?n.getThumbnailUrl(`avatar`,e):`/thumbnail?type=avatar&file=${encodeURIComponent(e)}`,i=`/characters/${encodeURIComponent(e)}`;fetch(r,{method:`GET`,cache:`reload`}).catch(()=>{}),fetch(i,{method:`GET`,cache:`reload`}).catch(()=>{});let o=encodeURIComponent(e);for(let n of document.querySelectorAll(`img`)){if(!(n instanceof HTMLImageElement))continue;let r=n.getAttribute(`src`)||``;if(r&&(r.includes(o)||r.includes(e))&&(r.startsWith(`/thumbnail`)||r.startsWith(`/characters/`))){let e=r.replace(/([?&])(v|t)=\d+/g,`$1`).replace(/[?&]$/,``);n.src=`${e}${e.includes(`?`)?`&`:`?`}v=${t}`}}}async function hs(e,t=`请求失败`){let n=``;try{let t=await e.clone().json();n=String(t?.error||t?.message||``).trim()}catch{try{n=String(await e.text()).trim().slice(0,160)}catch{}}return n||`${t}（HTTP ${e.status}）`}async function gs(e,t){if(!h())return;let n=t?.post_import;if(n?.has_agent_profiles||n?.has_agent_skills)try{(await a(()=>import(`/scripts/tauri/agent-import-postprocess.js`),[],import.meta.url)).enqueueImportedCharacterAgentAssetScan?.({avatarFileName:e,label:lo(e),character:t.character,postImport:n})}catch{}}async function _s(){if(!h())return()=>{};try{let e=await a(()=>import(`/scripts/tauri/agent-import-postprocess.js`),[],import.meta.url);return e.pauseImportedCharacterAgentAssetQueue?.(),()=>{try{e.resumeImportedCharacterAgentAssetQueue?.()}catch{}}}catch{return()=>{}}}function vs(e){return!e||typeof e!=`object`||!e.entries?0:Array.isArray(e.entries)?e.entries.length:typeof e.entries==`object`?Object.keys(e.entries).length:0}async function ys({targetChar:e,file:t=null,fileExt:n=``,stagedPath:r=``,targetName:i=``,originalName:o=``,backupOld:s=!0,worldPolicy:c=`keep`,desiredWorldName:l=``,embeddedBook:u=null,skipCharListRefresh:d=!1,skipActiveSessionManage:f=!1,reservedWorlds:p=null}={}){let g=m();if(!g)throw Error(`酒馆尚未就绪，请刷新后重试`);if(!e?.avatar)throw Error(`未指定要更新的旧角色卡`);if(!t&&!r)throw Error(`缺少用于更新的角色卡文件`);await ds(await a(()=>import(`/script.js`),[],import.meta.url));let _=await us(e);if(!_)throw Error(`无法读取目标旧卡信息`);let v=_.avatar,b=[],x=``,S=``,C=await a(()=>import(`/scripts/world-info.js`),[],import.meta.url).catch(()=>null);if(s){typeof C?.flushWorldInfoSaves==`function`&&await C.flushWorldInfoSaves(`backup_character_lorebook`);let t=await cs(_.raw||e,{oldPrimaryWorld:_.oldPrimaryWorld,wiMod:C,reservedWorlds:p,updateWorldList:!1});x=t.backupAvatar,S=t.backupWorldName,b.push(S?`旧卡与旧世界书已备份`:`旧卡已备份`)}let w=f?{wasActive:!1,avatar:``,chatFile:``,releaseGuard:null}:await fs([v]),T=w.chatFile||_.oldChat;try{typeof C?.flushWorldInfoSaves==`function`&&await C.flushWorldInfoSaves(`import_character_lorebook`);let e=String(n||(t?.name?.match(/\.(\w+)$/)?.[1]??`png`)).toLowerCase(),f=new FormData;r?f.append(`staged_path`,r):f.append(`avatar`,t),f.append(`file_type`,e),f.append(`user_name`,g.name1??`User`),f.append(`preserved_name`,v);let m=await fetch(`/api/characters/import`,{method:`POST`,headers:y(g),body:f,cache:`no-cache`});if(!m.ok)throw Error(await hs(m,`更新角色卡失败`));let E=await m.json().catch(()=>null);if(!E||E.error||!E.file_name)throw Error(String(E?.error||`更新角色卡失败，文件可能无效或已损坏`));let D=`${E.file_name}.png`,ee=h(),O=_.oldPrimaryWorld,k=_.oldPrimaryWorld?`kept`:`none`,te=!!S,ne=String(l??``).trim(),re=_.oldPrimaryWorld?ss(_.oldPrimaryWorld,[v,x],C,g):!1,ie=!!_.oldPrimaryWorld&&(!ne||ne.toLowerCase()===_.oldPrimaryWorld.toLowerCase()),ae=!!(s&&S&&ie&&!re);if(c===`bind-existing`)O=ne,k=ne?`bound`:`none`,ne&&b.push(`绑定「${ne}」`);else if(c===`import-new`){let e=!1,t=E.lorebook;if(ee&&t&&typeof t==`object`){if(t.status===`decision`&&t.token){let n=globalThis.__TAURITAVERN__?.api?.characterCards?.resolveLorebookAdoption;if(typeof n==`function`){let r=await n(D,ae&&t.can_update?`update`:`adopt`,t.token);typeof C?.completeCharacterLorebookAdoption==`function`&&await C.completeCharacterLorebookAdoption(D,r,{skipPopup:!0,notify:!1}),r?.world&&(O=r.world,k=r.created||r.updated?`created`:`bound`,te=!0,b.push(`世界书「${O}」`),e=!0)}}else t.status===`linked`&&t.world&&(typeof C?.completeCharacterLorebookAdoption==`function`&&await C.completeCharacterLorebookAdoption(D,t,{skipPopup:!0,notify:!1}),O=t.world,k=t.created?`created`:`kept`,t.created&&(te=!0),(t.created||t.world!==_.oldPrimaryWorld)&&b.push(`世界书「${O}」`),e=!0)}if(!e){let e=u;if(!e)try{let t=await fetch(`/api/characters/get`,{method:`POST`,headers:g.getRequestHeaders(),body:JSON.stringify({avatar_url:D}),cache:`no-cache`});if(t.ok){let n=await t.json();e=n?.data?.character_book??n?.character_book??null}}catch{}if(vs(e)>0&&C){let t=typeof C.convertCharacterBook==`function`?C.convertCharacterBook(e):{entries:{}};ae?(await C.saveWorldInfo(_.oldPrimaryWorld,t,!0),O=_.oldPrimaryWorld):O=await rs(ne||String(e.name??``).trim()||`${i||_.name} 的世界书`,t,{wiMod:C,reservedWorlds:p,updateList:!1}),k=`created`,te=!0,b.push(`世界书「${O}」`)}}}else O=_.oldPrimaryWorld,k=_.oldPrimaryWorld?`kept`:`none`,ee&&E.lorebook?.status===`linked`&&E.lorebook.created&&(te=!0);let A={},oe={};_.oldFav&&(A.fav=!0,oe.fav=!0),T&&(A.chat=T),k===`kept`||k===`created`||k===`bound`?oe.world=O:c===`keep`&&!_.oldPrimaryWorld&&(oe.world=``);let se=String(i??``).trim(),ce=String(o??``).trim();if(se&&ce&&se!==ce&&e!==`json`&&(A.name=se,A.data={...A.data||{},name:se}),Object.keys(oe).length>0&&(A.data={...A.data||{},extensions:{...A.data?.extensions||{},...oe}}),Object.keys(A).length>0){let e=await fetch(`/api/characters/merge-attributes`,{method:`POST`,headers:g.getRequestHeaders(),body:JSON.stringify({avatar:D,...A}),cache:`no-cache`});e.ok||console.warn(`[BetterTavern UI] 更新后回写保留元数据失败:`,e.status)}try{let{accountStorage:e}=await a(async()=>{let{accountStorage:e}=await import(`/scripts/util/AccountStorage.js`);return{accountStorage:e}},[],import.meta.url);e.setItem(`AlertWI_${D}`,`true`)}catch{}return await gs(D,E),await ms(D),d||(te&&C&&await C.updateWorldInfoList?.(),await g.getCharacters?.()),w.wasActive&&await ps(w,{refreshCharacters:d}),{avatar:D,backupAvatar:x,backupWorldName:S,worldName:O,worldAction:k,favRestored:_.oldFav,chatRestored:!!T,worldListTouched:te,notes:b,data:E}}catch(e){throw w.wasActive&&await ps(w,{refreshCharacters:!0}),e}}function bs(e){try{let t=new URL(e);return t.protocol===`http:`||t.protocol===`https:`}catch{return!1}}async function xs({targetChar:e,url:t,backupOld:n=!0,worldPolicy:r=`keep`}={}){let i=m();if(!i)throw Error(`酒馆尚未就绪，请刷新后重试`);if(!e?.avatar)throw Error(`未指定要更新的旧角色卡`);let o=String(t??``).trim();if(!o)throw Error(`请输入有效的角色卡链接`);await ds(await a(()=>import(`/script.js`),[],import.meta.url));let s=globalThis.__TAURITAVERN__?.api?.characterCards;if(h()&&typeof s?.stageFromUrl==`function`){let t=await s.stageFromUrl(o);if(!t?.path)throw Error(`未能从该链接下载到角色卡文件`);let i=(String(t.path).match(/\.(\w+)$/)?.[1]??`png`).toLowerCase();return await ys({targetChar:e,stagedPath:t.path,fileExt:i,backupOld:n,worldPolicy:r})}let c=bs(o)?`/api/content/importURL`:`/api/content/importUUID`,l=await fetch(c,{method:`POST`,headers:i.getRequestHeaders(),body:JSON.stringify({url:o}),cache:`no-cache`});if(!l.ok)throw Error(await hs(l,`从链接获取角色卡失败`));let u=l.headers.get(`X-Custom-Content-Type`);if(u&&u!==`character`)throw Error(`该链接返回的内容不是角色卡文件`);let d=await l.blob();if(!d||d.size===0)throw Error(`链接返回的文件为空`);let f=(l.headers.get(`Content-Disposition`)||``).match(/filename="?([^";\r\n]+)"?/i)?.[1]?.trim()||`character.png`,p=(f.match(/\.(\w+)$/)?.[1]??`png`).toLowerCase();return await ys({targetChar:e,file:new File([d],f,{type:d.type||`application/octet-stream`}),fileExt:p,backupOld:n,worldPolicy:r})}var Ss=`st-ws-favorites`,Cs=new Set([`ai-config-button`,`sys-settings-button`,`advanced-formatting-button`,`WI-SP-button`,`user-settings-button`,`backgrounds-button`,`extensions-settings-button`,`persona-management-button`,`rightNavHolder`]),ws=`better-tavern-ui:ws-outline-prefs:v1`,Ts=new Set([`extensions_settings`,`extensions_settings2`,`user-settings-block-content`,`rm_extensions_block`,`left-nav-panel`,`user-settings-block`,`AdvancedFormatting`]),Es=null,ec=new Set;function tc(){if(Es)return Es;try{let e=localStorage.getItem(ws),t=e?JSON.parse(e):null;if(t&&typeof t==`object`&&!Array.isArray(t))return Es={modules:t.modules&&typeof t.modules==`object`&&!Array.isArray(t.modules)?t.modules:{},favorites:Array.isArray(t.favorites)?t.favorites.filter(e=>e&&typeof e.key==`string`&&typeof e.moduleId==`string`&&typeof e.itemKey==`string`):[]}}catch{}return Es={modules:{},favorites:[]}}function nc(){if(Es)try{localStorage.setItem(ws,JSON.stringify(Es))}catch{}}function rc(){let e=ac().length;for(let t of[...ec])try{t(e)}catch{}}function ic(e){return typeof e==`function`?(ec.add(e),()=>ec.delete(e)):()=>{}}function ac(){return tc().favorites}function oc(){return tc().favorites.length}function sc(e,t){return`${e}::${t}`}function cc(e,t){let n=sc(e,t);return tc().favorites.some(e=>e.key===n)}function lc({moduleId:e,itemKey:t,label:n,kind:r=`anchor`,parentKey:i=``,icon:a=``,toolSource:o=``}){if(!e||!t)return!1;let s=tc(),c=sc(e,t),l=s.favorites.findIndex(e=>e.key===c),u=!1;return l>=0?s.favorites.splice(l,1):(s.favorites.push({key:c,moduleId:e,itemKey:t,label:String(n||``).trim()||t,kind:r,parentKey:i||``,icon:a||``,toolSource:o||``}),u=!0),nc(),rc(),u}function uc(e){let t=tc(),n=t.favorites.findIndex(t=>t.key===e);return n<0?!1:(t.favorites.splice(n,1),nc(),rc(),!0)}function dc(e,t,n){if(!e||!t||!n)return;let r=tc(),i=sc(e,t),a=r.favorites.find(e=>e.key===i);a&&a.label!==n&&(a.label=n,nc())}function fc(e){if(!Array.isArray(e)||e.length===0)return;let t=tc(),n=new Map(t.favorites.map(e=>[e.key,e])),r=[],i=new Set;for(let t of e){let e=n.get(t);e&&!i.has(t)&&(i.add(t),r.push(e))}for(let e of t.favorites)i.has(e.key)||r.push(e);t.favorites=r,nc(),rc()}function pc(e){let t=tc();t.modules[e]&&typeof t.modules[e]==`object`||(t.modules[e]={order:[],hidden:[]});let n=t.modules[e];return Array.isArray(n.order)||(n.order=[]),Array.isArray(n.hidden)||(n.hidden=[]),n}function mc(e){let t=tc().modules[e];return!t||typeof t!=`object`?{order:[],hidden:[]}:{order:Array.isArray(t.order)?t.order:[],hidden:Array.isArray(t.hidden)?t.hidden:[]}}function hc(e){let t=mc(e);return t.order.length>0||t.hidden.length>0}function gc(e,t){if(!e||!Array.isArray(t))return;let n=pc(e),r=[],i=new Set;for(let e of t)typeof e==`string`&&e&&!i.has(e)&&(i.add(e),r.push(e));for(let e of n.order)typeof e==`string`&&e&&!i.has(e)&&(i.add(e),r.push(e));n.order=r,nc()}function _c(e,t,n){if(!e||!t)return;let r=pc(e),i=r.hidden.indexOf(t);n?i<0&&r.hidden.push(t):i>=0&&r.hidden.splice(i,1),nc()}function vc(e){if(!e)return;let t=tc();Object.hasOwn(t.modules,e)&&(delete t.modules[e],nc())}function yc(e,t=``){if(e.id===`__top__`||e.id===`us-top`||e.kind===`tt-assistant`)return`id:${e.id}`;let n=e.el,r=String(e.label||``).trim().toLowerCase();if(d(n)){let t=n.id||``;if(t&&!Ts.has(t))return`el:${t}`;let i=(n.hasAttribute(`script_id`)?n:n.closest?.(`[script_id]`))?.getAttribute?.(`script_id`)||``;if(i)return`script:${i}:${r||e.kind}`}return`${e.kind===`anchor-sub`&&t?`sub:${t}:`:`lbl:${e.kind}:`}${r||e.id}`}function bc(e){return!(!e||e.id!==`__top__`&&e.id!==`us-top`&&e.kind!==`tt-assistant`)}function xc(e,t){if(!Array.isArray(t)||t.length===0)return[];let n=[],r=[],i=null,a=new Map,o=e=>{let t=(a.get(e)||0)+1;return a.set(e,t),t===1?e:`${e}#${t}`};for(let e of t)if(bc(e)){let t=o(yc(e));n.push({...e,key:t,parentKey:``,hidden:!1,pinnedTop:!0}),i=null}else if(e.kind===`anchor-sub`&&i){let t=o(yc(e,i.primary.key));i.subs.push({...e,key:t,parentKey:i.primary.key,hidden:!1,pinnedTop:!1})}else{let t=o(yc(e));i={primary:{...e,key:t,parentKey:``,hidden:!1,pinnedTop:!1},subs:[]},r.push(i)}let s=mc(e),c=new Map;s.order.forEach((e,t)=>c.set(e,t));let l=new Set(s.hidden),u=e=>{let t=e.map((e,t)=>({entry:e,idx:t,pos:c.has(e.key)?c.get(e.key):2**53-1}));return t.sort((e,t)=>e.pos-t.pos||e.idx-t.idx),t.map(e=>e.entry)},d=r.map((e,t)=>{e.primary.hidden=l.has(e.primary.key);for(let t of e.subs)t.hidden=l.has(t.key);let n=u(e.subs.filter(e=>!e.hidden)),r=u(e.subs.filter(e=>e.hidden));return e.subs=[...n,...r],{block:e,idx:t,hidden:e.primary.hidden,pos:c.has(e.primary.key)?c.get(e.primary.key):2**53-1}});d.sort((e,t)=>e.hidden===t.hidden?e.pos-t.pos||e.idx-t.idx:e.hidden?1:-1);let f=[...n];for(let{block:e}of d){f.push(e.primary);for(let t of e.subs)f.push({...t,groupHidden:e.primary.hidden})}return f}function Sc(e){return d(e)?e.classList.contains(`inline-drawer`)||e.classList.contains(`st-ws-sec-block`)||e.classList.contains(`st-set-card`)||e.id===`completion_prompt_manager`?!1:e.matches(`h1, h2, h3, h4, h5, .standoutHeader, .title_restorable, .st-set-subhead`):!0}function Cc(e){if(!d(e))return!1;if(e.classList.contains(`st-ws-ext-flat-cols`)||e.classList.contains(`st-ws-stack-cols`)||e.classList.contains(`st-set-page`))return!0;let t=getComputedStyle(e);return t.display===`block`||t.display===`flex`&&t.flexDirection===`column`}function wc(e,t,n,r){if(!d(e)||Sc(e))return null;if(n===`extensions`&&d(r)&&r.contains(e)){let t=e.parentElement;for(;t&&t!==r&&(t.id===`extensions_settings`||t.id===`extensions_settings2`||getComputedStyle(t).display===`contents`);)t=t.parentElement;if(t===r)return{host:r,itemEl:e}}let i=e.parentElement;return!d(i)||t&&!t.contains(i)&&i!==t||!Cc(i)?null:{host:i,itemEl:e}}function Tc(e){if(d(e)){e.classList.remove(`st-ws-ext-flat-cols`,`st-ws-order-parent`,`st-ws-order-item`,`st-ws-block-hidden`,`st-ws-sec-collapsed`),e.style.removeProperty(`--btu-ws-order`);for(let t of e.querySelectorAll(`.st-ws-ext-flat-cols, .st-ws-order-parent, .st-ws-order-item, .st-ws-block-hidden, .st-ws-sec-collapsed`))t.classList.remove(`st-ws-ext-flat-cols`,`st-ws-order-parent`,`st-ws-order-item`,`st-ws-block-hidden`,`st-ws-sec-collapsed`),t.style.removeProperty(`--btu-ws-order`)}}function Ec({scope:e,mode:t,items:n,setDrawerOpen:r}){if(!d(e)||!Array.isArray(n))return;Tc(e);let i=n.some(e=>e.hidden);if(!(n.length>1)&&!i)return;let a=null;if(t===`extensions`){let t=e.querySelector(`#extensions_settings`),n=e.querySelector(`#extensions_settings2`),r=t?.parentElement||n?.parentElement;d(r)&&r!==e&&(a=r)}let o=new Map,s=0;for(let r of n){if(r.pinnedTop||!d(r.el))continue;let n=wc(r.el,e,t,a);if(!n)continue;let{host:i,itemEl:c}=n;o.has(i)||o.set(i,[]);let l=o.get(i);l.some(e=>e.itemEl===c)||l.push({itemEl:c,item:r,seq:++s})}for(let[e,t]of o){if(!(t.some(e=>e.item.hidden)||tl(t.map(e=>e.itemEl))))continue;e===a?e.classList.add(`st-ws-ext-flat-cols`):e.classList.add(`st-ws-order-parent`);let n=100,i=9e4,o=new Set;for(let{itemEl:e,item:a}of t){let t=a.hidden?++i:++n;o.add(e),e.classList.add(`st-ws-order-item`),e.style.setProperty(`--btu-ws-order`,String(t)),a.hidden&&(e.classList.add(`st-ws-block-hidden`),nl(e,r))}if(e===a){let t=5e4;for(let n of el(e)){if(o.has(n)||getComputedStyle(n).visibility===`hidden`)continue;let e=n.getBoundingClientRect();e.width<16||e.height<12||(n.classList.add(`st-ws-order-item`),n.style.setProperty(`--btu-ws-order`,String(++t)))}}}}function el(e,t=[],n=0){if(!d(e)||n>5)return t;for(let r of e.children){if(!d(r))continue;let e=getComputedStyle(r);e.display!==`none`&&(e.display===`contents`?el(r,t,n+1):t.push(r))}return t}function tl(e){if(e.length<2)return!1;for(let t=1;t<e.length;t++)if(e[t-1].compareDocumentPosition(e[t])&Node.DOCUMENT_POSITION_PRECEDING)return!0;return!1}function nl(e,t){if(!d(e))return;if(e.classList.contains(`inline-drawer`)){t?.(e,!1);return}if(e.tagName?.toUpperCase()===`DETAILS`){e.open=!1;return}let n=e.querySelector(`:scope > .inline-drawer`)||e.querySelector(`.inline-drawer`);d(n)&&!e.classList.contains(`st-ws-sec-block`)?t?.(n,!1):(e.classList.contains(`st-ws-sec-block`)||e.classList.contains(`st-set-card`))&&e.classList.add(`st-ws-sec-collapsed`)}var rl=[`style/core.css`],il=[`style/tokens.css`,`style/chrome.css`,`style/shelf.css`],al=[`st-dragging-card`,`st-dragging-tag`,`st-dragging-wi-book`,`st-dragging-wi-group`],ol=[`application/x-st-char-idx`,`application/x-st-char-avatars`,`application/x-st-tag-ids`,`application/x-st-wi-books`,`application/x-st-wi-groups`],sl=`[data-drop-tag], [data-drop-fav], [data-drop-create-tag], [data-drop-tag-order], [data-drop-delete-chars], [data-drop-delete-tags], [data-idx], [data-drop-wi-group], [data-drop-wi-create-group], [data-drop-wi-global], [data-drop-wi-group-order], [data-drop-delete-wi]`,cl=null,ll=`0`,ul=!0,dl=``,fl=0,pl=0,ml=new Map,hl=new Map,gl=new Set;function _l(e,t,{beforeSkin:n=!1}={}){if(ml.get(e)?.isConnected)return Promise.resolve();let r=fl,i=document.createElement(`link`);i.rel=`stylesheet`,i.dataset.stModernUi=e;let a=cl||new URL(`./`,String(import.meta.url));i.href=`${new URL(e,a).href}?b=${encodeURIComponent(t||dl||ll)}`;let o=new Promise(t=>{i.onload=()=>{r!==fl&&i.remove(),t()},i.onerror=()=>{console.warn(`[BetterTavern UI] 样式加载失败:`,e),r!==fl&&i.remove(),t()}});if(n){let e=document.head.querySelector(`#st-modern-skin-vars, link[data-st-modern-skin-css]`);e?document.head.insertBefore(i,e):document.head.appendChild(i)}else document.head.appendChild(i);return ml.set(e,i),o}async function vl({forceBust:e=!1,bust:t=``}={}){let n=t||(e?`${ll}+${Date.now().toString(36)}`:ll);dl=n,await Promise.all((ul?rl:il).map(e=>_l(e,n)))}function yl(e){gl.add(e);let t=hl.get(e);if(t)return t;let n=_l(e,dl||ll,{beforeSkin:!0});return hl.set(e,n),n}function bl({resetLazyCss:e=!0}={}){fl+=1;for(let e of ml.values())e.remove();ml.clear(),hl.clear(),e&&gl.clear()}async function xl(){let e=[...gl];bl({resetLazyCss:!1});let t=`${ll}+${Date.now().toString(36)}`;dl=t,await Promise.all([vl({bust:t}),...e.map(e=>_l(e,t,{beforeSkin:!0}))])}var Sl=null,Cl=null;function wl(e){let t=Math.round(Number(e));return Number.isFinite(t)?Math.min(28,Math.max(2,t)):10}function Tl(){return Sl?Promise.resolve(Sl):(Cl||(Cl=a(()=>import(`./chunks/fast-blur.BjAyr-D7.js`).then(e=>(Sl=e,e)),[],import.meta.url).catch(e=>(Cl=null,console.error(`[BetterTavern UI] 加载快速模糊模块失败:`,e),null))),Cl)}function El({enabled:e,radius:t}={}){if(!e)return Sl?.syncFastBlur?.({enabled:!1,radius:t}),Promise.resolve();let n=pl;return Tl().then(e=>{e&&n===pl&&e.syncFastBlur({enabled:!0,radius:t})})}function eu(e){Sl?.refreshFastBlur?.(e)}function tu(e=10){return Sl?Sl.getFastBlurRadius():wl(e)}var nu=null,ru=null,iu=!1,au=null,ou=!1,su=0;function cu(e){if(al.some(e=>document.body.classList.contains(e)))return!0;let t=e.dataTransfer?.types;if(!t)return!1;let n=[...t];return ol.some(e=>n.includes(e))}function lu(e){if(cu(e))return!1;let t=e.dataTransfer?.types;if(!t||![...t].includes(`Files`))return!1;let n=e.dataTransfer?.items;return!(n&&n.length>0&&![...n].some(e=>e.kind===`file`))}function uu(e){!cu(e)&&lu(e)&&(e.preventDefault(),su+=1,_u().then(e=>{e&&su>0&&e.syncEarlyDragDepth?.(su)}))}function du(e){!cu(e)&&lu(e)&&(e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect=`copy`))}function fu(e){!cu(e)&&lu(e)&&(su=Math.max(0,su-1))}function pu(e){if(cu(e)){if(!e.target?.closest?.(sl)){e.preventDefault(),e.stopPropagation();for(let e of al)document.body.classList.remove(e)}return}if(!lu(e))return;e.preventDefault(),e.stopPropagation();let t=e.dataTransfer?.files?[...e.dataTransfer.files]:[];su=0,t.length>0&&_u().then(e=>e?.importDroppedFiles?.(t))}function mu(){ou||(ou=!0,su=0,window.addEventListener(`dragenter`,uu,!0),window.addEventListener(`dragover`,du,!0),window.addEventListener(`dragleave`,fu,!0),window.addEventListener(`drop`,pu,!0))}function hu(){ou&&(ou=!1,su=0,window.removeEventListener(`dragenter`,uu,!0),window.removeEventListener(`dragover`,du,!0),window.removeEventListener(`dragleave`,fu,!0),window.removeEventListener(`drop`,pu,!0))}function gu(){return nu?Promise.resolve(nu):(ru||(ru=a(()=>import(`./chunks/importer.DwhF7GUp.js`).then(e=>(nu=e,e)),[],import.meta.url).catch(e=>(ru=null,console.error(`[BetterTavern UI] 加载导入模块失败:`,e),null))),ru)}async function _u(){let e=pl,[,t]=await Promise.all([yl(`style/importer.css`),gu()]);return!t||e!==pl?null:(iu||(hu(),t.mountImporter(au??{}),iu=!0),t)}function vu(e={}){au=e,iu||mu()}async function yu(e){(await _u())?.openImporter(e)}function bu(){iu&&nu?.closeImporter?.()}function xu(){return!!(iu&&nu?.isImporterOpen?.())}var Su=null,Cu=null,wu=!1,Tu=null;function Eu(){return Su?Promise.resolve(Su):(Cu||(Cu=a(()=>import(`./chunks/detail.CuYLfwd4.js`).then(e=>(Su=e,e)),[],import.meta.url).catch(e=>(Cu=null,console.error(`[BetterTavern UI] 加载角色详情模块失败:`,e),null))),Cu)}async function ed(){let e=pl,[,t]=await Promise.all([yl(`style/detail.css`),Eu()]);return!t||e!==pl?null:(wu||(t.mount(Tu??{}),wu=!0),t)}function td(e={}){Tu=e}async function nd(e,t){(await ed())?.open(e,t)}async function rd(e){(await ed())?.openCurrent(e)}function id(){wu&&Su?.close?.()}function ad(){return!wu||!Su?!1:typeof Su.handleBack==`function`?!!Su.handleBack():Su.isOpen?.()?(Su.close?.(),!0):!1}function od(){return!!(wu&&Su?.isOpen?.())}function sd(){wu&&(Su?.unmount?.(),wu=!1),Tu=null}var cd=null,ld=null,ud=!1,dd=null;function fd(){return cd?Promise.resolve(cd):(ld||(ld=a(()=>import(`./chunks/timeline.DeKRDvDT.js`).then(e=>(cd=e,e)),[],import.meta.url).catch(e=>(ld=null,console.error(`[BetterTavern UI] 加载时间线模块失败:`,e),null))),ld)}async function pd(){let e=pl,[,t]=await Promise.all([yl(`style/timeline.css`),fd()]);return!t||e!==pl?null:(ud||(t.mount(dd??{}),ud=!0),t)}function md(e={}){dd=e}async function hd(e){(await pd())?.open(e)}function gd(){ud&&(cd?.unmount?.(),ud=!1),dd=null}var _d=null,vd=null,yd=!1,bd=null;function xd(){return _d?Promise.resolve(_d):(vd||(vd=a(()=>import(`./chunks/workspace.B87EoooT.js`).then(e=>(_d=e,e)),[],import.meta.url).catch(e=>(vd=null,console.error(`[BetterTavern UI] 加载设置工作台模块失败:`,e),null))),vd)}async function Sd(){let e=pl,[,t]=await Promise.all([yl(`style/workspace.css`),xd()]);return!t||e!==pl?null:(yd||(t.mountWorkspace(bd??{}),yd=!0),t)}function Cd(e={}){bd=e}async function wd(e,t){(await Sd())?.openWorkspace(e,t)}function Td(){yd&&_d?.closeWorkspace?.()}function Ed(){return!!(yd&&_d?.handleWorkspaceBack?.())}function ef(){return!!(yd&&_d?.isWorkspaceOpen?.())}function tf(){return yd?_d?.getActiveWorkspaceModule?.()??null:null}var nf=null,rf=null;function af(){return nf?Promise.resolve(nf):(rf||(rf=a(()=>import(`./chunks/worldinfo.W8mqi73G.js`).then(e=>(nf=e,e)),[],import.meta.url).catch(e=>(rf=null,console.error(`[BetterTavern UI] 加载世界书模块失败:`,e),null))),rf)}async function of(e,t={}){let n=pl,[,r]=await Promise.all([yl(`style/worldinfo.css`),af()]);r&&n===pl&&e?.isConnected&&tf()===`worldinfo`&&await r.mountWorldInfoView(e,t)}function sf(){nf?.unmountWorldInfoView?.()}function cf(){return nf?nf.refreshWorldInfoView?.():void 0}function lf(){return!!nf?.handleWorldInfoBack?.()}async function uf(){return(await af())?.syncNativeWorldInfoSelectUI?.()}async function df(e,t){let n=await af();if(!n)throw Error(`世界书模块加载失败`);return n.deleteWorldBooksSilently(e,t)}var ff=null,pf=null;function mf(){return ff?Promise.resolve(ff):(pf||(pf=a(()=>import(`./chunks/extensions-manager.DWuDlGXj.js`).then(e=>(ff=e,e)),[],import.meta.url).catch(e=>(pf=null,console.error(`[BetterTavern UI] 加载第三方扩展管理模块失败:`,e),null))),pf)}async function hf(e={}){let t=pl,[,n]=await Promise.all([yl(`style/extensions-manager.css`),mf()]);n&&t===pl&&await n.openExtensionsManager(e)}function gf(){return!!ff?.handleExtensionsManagerBack?.()}var _f=null,vf=null,yf=!1,bf=null,xf=null;function Sf(){return bf?Promise.resolve(bf):(xf||(xf=a(()=>import(`./chunks/onboarding.02sXaqSg.js`).then(e=>(bf=e,e)),[],import.meta.url).catch(e=>(xf=null,console.error(`[BetterTavern UI] 加载首次引导模块失败:`,e),null))),xf)}async function Cf(e={}){let t=pl,[,n]=await Promise.all([yl(`style/workspace.css`),Sf()]);n&&t===pl&&n.openOnboardingModal(e)}function wf(){return!!bf?.handleOnboardingBack?.()}function Tf(){return _f?Promise.resolve(_f):(vf||(vf=a(()=>import(`./chunks/reader-tools.PqK56nQR.js`).then(e=>(_f=e,e)),[],import.meta.url).catch(e=>(vf=null,console.error(`[BetterTavern UI] 加载阅读划词模块失败:`,e),null))),vf)}async function Ef(){let e=pl,[,t]=await Promise.all([yl(`style/reader-tools.css`),Tf()]);return!t||e!==pl?null:(yf||(t.mountReaderTools(),yf=!0),t)}async function ep(e=`notes`,t={}){(await Ef())?.openReaderDrawer?.(e,t)}function tp(){return!!(yf&&_f?.handleReaderToolsBack?.())}function np(){yf&&_f?.notifyReaderMarksChanged?.()}var rp=0,ip=0;function ap(){rp&&(clearTimeout(rp),rp=0),ip&&typeof cancelIdleCallback==`function`&&(cancelIdleCallback(ip),ip=0)}function op(){if(navigator.connection?.saveData)return;ap();let e=pl,t=()=>{rp=ip=0,e===pl&&(Eu(),xd())};rp=window.setTimeout(()=>{rp=0,e===pl&&(typeof requestIdleCallback==`function`?ip=requestIdleCallback(t,{timeout:3e3}):t())},1800)}function sp(){pl+=1,ap(),hu(),iu&&(nu?.unmountImporter?.(),iu=!1),au=null,ff?.unmountExtensionsManager?.(),sd(),gd(),yd&&(_d?.unmountWorkspace?.(),yd=!1),bd=null,sf(),yf&&(_f?.unmountReaderTools?.(),yf=!1),bf?.closeOnboardingModal?.(),Sl?.unmountFastBlur?.()}var cp=150,lp=2,up=768,dp=12e3,fp=[{value:`toast-top-left`,label:`左上`},{value:`toast-top-center`,label:`顶部居中`},{value:`toast-top-right`,label:`右上`},{value:`toast-bottom-left`,label:`左下`},{value:`toast-bottom-center`,label:`底部居中`},{value:`toast-bottom-right`,label:`右下`}],pp=[{value:`dismiss`,label:`点击清除`},{value:`open`,label:`打开通知中心并展开`}],mp=new Set(fp.map(e=>e.value)),hp={error:{label:`错误`,icon:`fa-solid fa-circle-xmark`,defaultTimeout:8e3},warning:{label:`警告`,icon:`fa-solid fa-triangle-exclamation`,defaultTimeout:6e3},success:{label:`成功`,icon:`fa-solid fa-circle-check`,defaultTimeout:4e3},info:{label:`提示`,icon:`fa-solid fa-circle-info`,defaultTimeout:4e3}},gp=new Set([`SlashCommandParserError`,`SlashCommandExecutionError`,`Slash Command Execution Error`]),_p=!1,vp=!1,yp=null,bp=null,xp=0,P=[],Sp=[],Cp=[],wp=null,Tp=0,Ep=0,em=new WeakMap,tm=new Set,nm=new Set,F=null,rm=null,im=null,am=null,om=null,I=null,sm=!1,cm=!1,lm=`all`,um=`all`,dm=``,fm=0,pm=new Set,mm=0,hm=null,gm=null,_m=null,vm=null,ym=null,bm=!1,xm=`toast-top-center`;function Sm(){return(window.innerWidth||1024)<=up}function Cm(e){let t=String(e||``).trim();return mp.has(t)?t:`toast-top-center`}function wm(){try{let e=document.getElementById(`toastr_position`)?.value;if(e&&mp.has(e))return e}catch{}try{let e=globalThis.toastr?.options?.positionClass;if(e&&mp.has(e))return e}catch{}return xm||`toast-top-center`}function Tm(e){let t=Cm(e);xm=t;try{globalThis.toastr?.options&&(globalThis.toastr.options.positionClass=t)}catch{}try{let e=document.getElementById(`toastr_position`);e&&e.value!==t&&(typeof globalThis.jQuery==`function`?globalThis.jQuery(e).val(t).trigger(`change`):(e.value=t,e.dispatchEvent(new Event(`change`,{bubbles:!0}))))}catch{}xh()}function Em(){let e=document.body;if(e?.classList.contains(`st-shelf-open`))return document.getElementById(`st-ext-manager`)?.classList.contains(`is-open`)?{kind:`shelf`,key:`shelf`,label:`首页 · 扩展管理`,shortLabel:`首页`}:e.classList.contains(`st-ws-open`)?{kind:`shelf`,key:`shelf`,label:`首页 · 设置`,shortLabel:`首页`}:{kind:`shelf`,key:`shelf`,label:`首页`,shortLabel:`首页`};let t=function(){try{return globalThis.SillyTavern?.getContext?.()??null}catch{return null}}();if(t?.groupId&&Array.isArray(t.groups)){let e=t.groups.find(e=>String(e?.id)===String(t.groupId)),n=String(e?.name||`群聊`).trim();return{kind:`group`,key:`group:${t.groupId}`,label:`群聊 · ${n}`,shortLabel:n}}let n=t?.characterId;if(n!=null&&t?.characters?.[n]){let e=t.characters[n],r=String(e?.name||`角色卡`).trim();return{kind:`char`,key:e?.avatar?`char:${e.avatar}`:`char:${n}`,label:r,shortLabel:r}}return{kind:`temp`,key:`temp`,label:`临时对话`,shortLabel:`临时对话`}}function eh(e,{isHtml:t=!1}={}){if(e==null)return{plainText:``,hasPre:!1,codeBlock:``,summaryLines:[]};if(typeof e==`string`&&(!t||!/[<&]/.test(e))){let t=e.replace(/\r\n/g,`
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
${n}`:t}function sh(e){return typeof globalThis.jQuery==`function`?globalThis.jQuery(e):e}function ch(e){return e?d(e)?e:typeof e==`object`&&e[0]&&d(e[0])?e[0]:null:null}function lh(e){try{let t=window.getSelection?.();if(!t||t.isCollapsed||!t.toString().trim())return!1;let n=t.anchorNode,r=t.focusNode;return!!(n&&e.contains(n)||r&&e.contains(r))}catch{return!1}}function uh(e){if(!e)return;let t=e.querySelector(`i`);if(t){let n=t.className;t.className=`fa-solid fa-check`,e.classList.add(`is-copied`),clearTimeout(e._copyTimer),e._copyTimer=window.setTimeout(()=>{t.className=n,e.classList.remove(`is-copied`)},1200)}}function dh(){return M().notifClickAction===`open`?`open`:`dismiss`}function fh(){let e=M(),t=e.modernNotifications!==!1,n=t&&e.notifShowBadge!==!1,r=0,i=0;for(let e of P)e.missed&&!e.read&&(r+=1,e.level===`error`&&(i+=1));return{enabled:t,allowDot:n,unreadCount:r,unreadErrorCount:i,showDot:n&&r>0,hasError:i>0,totalCount:P.length}}function ph(e){if(typeof e!=`function`)return()=>{};nm.add(e);try{e(fh())}catch{}return()=>{nm.delete(e)}}function mh(){let e=fh();for(let t of[...nm])try{t(e)}catch{}}function hh(e){if(!e)return;let t=!e.read||e.missed;e.read=!0,e.missed=!1,t&&mh()}function gh(e){!e||e.isSticky||e.read||e.missed||(e.missed=!0,mh())}function _h(){let e=!1;for(let t of P)(!t.read||t.missed)&&(t.read=!0,t.missed=!1,e=!0);Tp=Ep=0,tg(),e&&mh()}function vh(e){for(P.unshift(e);P.length>cp;){let e=-1;for(let t=P.length-1;t>=0;--t)if(P[t].level!==`error`){e=t;break}e<0&&(e=P.length-1),P.splice(e,1)}sm&&gg()}function yh(e,t,n){let r=Date.now(),i=[...Sp];wp&&i.push(wp);for(let r of i)if(!r.isSticky&&!r.hasExternalOnClick&&r.level===e&&r.titleText===t&&r.plainText===n)return{record:r,isVisible:!0};let a=P[0];return a&&!a.isSticky&&!a.hasExternalOnClick&&a.level===e&&a.titleText===t&&a.plainText===n&&r-a.timestamp<=dp?{record:a,isVisible:!1}:null}function bh({promote:e=!1}={}){if(!F||!F.isConnected)return;let t=Sp.length>0||Cp.length>0||wp!==null||Ep>0;if(F.classList.toggle(`is-empty`,!t),typeof F.showPopover==`function`)try{if(t){let t=F.matches(`:popover-open`);t&&e?(F.hidePopover(),F.showPopover()):t||F.showPopover()}else F.matches(`:popover-open`)&&F.hidePopover()}catch{}}function xh(){if(!F)return;let e=Sm(),t=Cm(xm);F.dataset.mode=e?`mobile`:`desktop`,F.dataset.pos=t;let n=t.includes(`bottom`),r=t.includes(`left`),i=t.includes(`right`);F.dataset.vEdge=n?`bottom`:`top`,F.dataset.hEdge=r?`left`:i?`right`:`center`}function Sh(e){e?.timerId&&(clearTimeout(e.timerId),e.timerId=0)}function Ch(e,t,n){if(!e||e.isSticky)return;Sh(e);let r=n??e.remainingMs??e.durationMs;!Number.isFinite(r)||r<=0||(e.remainingMs=r,e.timerStartedAt=performance.now(),e.timerId=window.setTimeout(()=>{e.timerId=0,e.remainingMs=0,e.toastEl&&lh(e.toastEl)||t()},r))}function wh(e){if(!e||e.isSticky||!e.timerId)return;let t=performance.now()-(e.timerStartedAt||performance.now());e.remainingMs=Math.max(800,(e.remainingMs||e.durationMs)-t),Sh(e)}function Th(e,t){!e||e.isSticky||e.dismissed||e.expanded||e.toastEl&&lh(e.toastEl)||Ch(e,t,Math.max(1200,e.remainingMs||e.extendedMs||1800))}function Eh(e,t,{allowLiveNode:n=!1}={}){if(e.textContent=``,e.classList.remove(`is-html`),n&&t.domMessageNode)e.classList.add(`is-html`),e.appendChild(t.domMessageNode);else if(t.hasPre){if(e.classList.add(`is-html`),t.summaryLines?.length){let n=document.createElement(`div`);n.className=`st-nt-summary`,n.textContent=t.summaryLines.join(`
`),e.appendChild(n)}if(t.codeBlock){let n=document.createElement(`pre`);n.className=`st-nt-pre`,n.textContent=t.codeBlock,e.appendChild(n)}}else t.rawHtml&&!t.escapeHtml?(e.classList.add(`is-html`),e.innerHTML=t.rawHtml):e.textContent=t.plainText||``}function eg(e,t){if(tm.size===0)return;let n={toastId:e.id,state:t,startTime:new Date(e.timestamp),endTime:t===`hidden`?new Date:void 0,options:e.options||{},map:{type:e.level,title:e.titleText,message:e.rawMessage,optionsOverride:e.options}};for(let e of[...tm])try{e(n)}catch{}}function tg(){if(am){if(Sm()||Ep<=0)am.hidden=!0,am.classList.remove(`is-open`);else{am.hidden=!1;let e=am.querySelector(`.st-nt-ovf-txt`);e&&(e.textContent=`还有 ${Ep} 条通知`),requestAnimationFrame(()=>am?.classList.add(`is-open`))}bh()}}function ng(e,{reason:t=`manual`,markRead:n=!0}={}){if(!e||e.dismissed)return;Sh(e),e.dismissed=!0;let r=e.isSticky?Cp:Sp,i=r.indexOf(e);i>=0&&r.splice(i,1),t===`timeout`||t===`evict`?gh(e):n&&hh(e);let a=e.slotEl;e.slotEl=null,e.toastEl=null,a&&a.isConnected?(a.classList.remove(`is-in`),a.classList.add(`is-out`),window.setTimeout(()=>{a.remove(),Sp.length===0?(Ep=0,tg()):bh()},230)):(Sp.length===0&&(Ep=0),tg());try{e.options?.onHidden?.()}catch{}eg(e,`hidden`)}function rg(e){if(!e.toastEl)return;let t=e.toastEl.querySelector(`.st-nt-dup`);e.count>1&&(t||(t=document.createElement(`span`),t.className=`st-nt-dup`,e.toastEl.querySelector(`.st-nt-head-meta`)?.appendChild(t)),t.textContent=`×${e.count}`,t.classList.remove(`is-pulse`),t.offsetWidth,t.classList.add(`is-pulse`))}function ig(e){let t=hp[e.level]||hp.info,n=document.createElement(`div`);n.className=`st-nt-slot`;let r=document.createElement(`div`);r.className=`st-nt-slot-inner`;let i=document.createElement(`div`);i.className=`st-nt-card st-shell-root is-${e.level}${e.isSticky?` is-sticky`:` is-clickable`}`,i.setAttribute(`role`,e.level===`error`||e.level===`warning`?`alert`:`status`),i.setAttribute(`aria-live`,e.level===`error`?`assertive`:`polite`);let a=!e.isSticky,o=!e.isSticky||e.options?.closeButton!==!1;i.innerHTML=`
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
            ${a?`<button type="button" class="st-nt-act" data-act="copy" title="复制内容" aria-label="复制内容">
                           <i class="fa-regular fa-copy"></i>
                       </button>`:``}
            ${o?`<button type="button" class="st-nt-act" data-act="close" title="关闭" aria-label="关闭">
                           <i class="fa-solid fa-xmark"></i>
                       </button>`:``}
        </div>`;let s=i.querySelector(`.st-nt-title`),c=i.querySelector(`.st-nt-head`),l=i.querySelector(`.st-nt-msg`),u=i.querySelector(`.st-nt-more-btn`);if(e.titleText?!e.escapeHtml&&e.rawTitle?s.innerHTML=e.rawTitle:s.textContent=e.titleText:c.classList.add(`is-empty-title`),Eh(l,e,{allowLiveNode:!0}),e.count>1){let t=document.createElement(`span`);t.className=`st-nt-dup`,t.textContent=`×${e.count}`,i.querySelector(`.st-nt-head-meta`)?.appendChild(t)}let d=i.querySelector(`[data-act="copy"]`);if(d?.addEventListener(`click`,async t=>{t.stopPropagation(),await ih(ah(e))&&uh(d),hh(e)}),i.querySelector(`[data-act="close"]`)?.addEventListener(`click`,t=>{t.stopPropagation();try{e.options?.onCloseClick?.(t)}catch{}ng(e,{reason:`manual`,markRead:!0})}),u?.addEventListener(`click`,t=>{t.stopPropagation(),e.expanded=!e.expanded,l.classList.toggle(`is-expanded`,e.expanded),u.textContent=e.expanded?`收起`:`展开`,e.expanded?wh(e):Th(e,()=>ng(e,{reason:`timeout`,markRead:!1}))}),!e.isSticky){i.addEventListener(`click`,t=>{if(!t.target.closest(`.st-nt-acts, .st-nt-more-btn, a, button, input`)&&!lh(i)){if(e.hasExternalOnClick){hh(e);try{e.options.onclick(t)}catch{}ng(e,{reason:`manual`,markRead:!0})}else if(dh()===`open`){let t=e.id;ng(e,{reason:`manual`,markRead:!0}),_g({highlightId:t})}else ng(e,{reason:`manual`,markRead:!0})}}),i.addEventListener(`mouseenter`,()=>wh(e)),i.addEventListener(`mouseleave`,()=>Th(e,()=>ng(e,{reason:`timeout`,markRead:!1})));let t=0,n=0,r=!1,a=0;i.addEventListener(`pointerdown`,i=>{i.pointerType!==`mouse`&&(i.target.closest(`button, a, input`)||(t=i.clientX,n=i.clientY,r=!0,a=0,wh(e)))}),i.addEventListener(`pointermove`,e=>{if(!r)return;let o=e.clientX-t,s=e.clientY-n;Math.abs(o)>10&&Math.abs(o)>Math.abs(s)&&(a=o,i.style.transition=`none`,i.style.transform=`translate3d(${o}px, 0, 0)`,i.style.opacity=String(Math.max(.25,1-Math.abs(o)/220)))});let o=()=>{r&&(r=!1,Math.abs(a)>72?ng(e,{reason:`manual`,markRead:!0}):(i.style.transition=``,i.style.transform=``,i.style.opacity=``,Th(e,()=>ng(e,{reason:`timeout`,markRead:!1}))))};i.addEventListener(`pointerup`,o),i.addEventListener(`pointercancel`,o)}return r.appendChild(i),n.appendChild(r),e.slotEl=n,e.toastEl=i,em.set(i,e),requestAnimationFrame(()=>{l.isConnected&&!e.isSticky&&l.scrollHeight>l.clientHeight+4&&(u.hidden=!1)}),n}function ag(e){if(fg(),xh(),e.isSticky){Cp.push(e);let t=ig(e);rm.appendChild(t),bh({promote:!0}),requestAnimationFrame(()=>t.classList.add(`is-in`));try{e.options?.onShown?.()}catch{}return eg(e,`visible`),e.toastEl}for(;Sp.length>=lp;){let e=Sp[0];Ep+=1,ng(e,{reason:`evict`,markRead:!1})}Sp.push(e);let t=ig(e);F.dataset.vEdge===`bottom`?im.appendChild(t):im.prepend(t),tg(),bh({promote:!0}),requestAnimationFrame(()=>{requestAnimationFrame(()=>{t.classList.add(`is-in`)})}),Ch(e,()=>ng(e,{reason:`timeout`,markRead:!1}));try{e.options?.onShown?.()}catch{}return eg(e,`visible`),e.toastEl}function og({reason:e=`manual`,markRead:t=!0,swipeDir:n=0}={}){let r=wp;if(!r)return;Sh(r),r.dismissed=!0,wp=null,e===`timeout`?gh(r):t&&(hh(r),Tp=0);let i=r.toastEl;r.toastEl=null,i&&i.isConnected?(n===0?(i.classList.remove(`is-in`),i.classList.add(`is-out`)):(i.style.transition=`transform 180ms cubic-bezier(0.22, 1, 0.36, 1), opacity 160ms ease`,i.style.transform=`translate3d(${n>0?`110%`:`-110%`}, 0, 0)`,i.style.opacity=`0`),window.setTimeout(()=>{i.remove(),bh()},200)):bh();try{r.options?.onHidden?.()}catch{}eg(r,`hidden`)}function sg(e,t){if(!e.dismissed){if(e.hasExternalOnClick){og({reason:`manual`,markRead:!0});try{e.options.onclick(t)}catch{}}else if(dh()===`open`){let t=e.id;og({reason:`manual`,markRead:!0}),_g({highlightId:t})}else og({reason:`manual`,markRead:!0})}}function cg(e){let t=hp[e.level]||hp.info,n=document.createElement(`div`);n.className=`st-nt-mob-card st-shell-root is-${e.level}${Tp>0?` has-fold`:``}`,n.setAttribute(`role`,e.level===`error`||e.level===`warning`?`alert`:`status`),n.setAttribute(`aria-live`,e.level===`error`?`assertive`:`polite`);let r=e.sourceTag||e.origin?.shortLabel||t.label,i=Tp>0?`<span class="st-nt-mob-fold-badge">+${Tp}</span>`:e.count>1?`<span class="st-nt-mob-fold-badge">×${e.count}</span>`:``;n.innerHTML=`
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
        <div class="st-nt-mob-handle" aria-hidden="true"><span></span></div>`;let a=n.querySelector(`.st-nt-mob-title`),o=n.querySelector(`.st-nt-mob-msg`);e.titleText?a.textContent=e.titleText:a.hidden=!0,o.textContent=e.plainText||(e.domMessageNode?th(e.domMessageNode,!0):``),n.querySelector(`[data-act="close"]`)?.addEventListener(`click`,t=>{t.stopPropagation();try{e.options?.onCloseClick?.(t)}catch{}og({reason:`manual`,markRead:!0})});let s=0,l=0,u=!1,d=``,f=0,p=0,m=!1,h=(t,n,r)=>{r?.closest(`[data-act="close"]`)||(s=t,l=n,f=0,p=0,d=``,m=!1,u=!0,wh(e))},g=(e,t,r)=>{if(!u)return;let i=e-s,a=t-l;if(!d&&(Math.abs(i)>8||Math.abs(a)>8)&&(d=Math.abs(i)>=Math.abs(a)?`x`:`y`,m=!0),d===`x`)r.cancelable&&r.preventDefault(),f=i,n.style.transition=`none`,n.style.transform=`translate3d(${i}px, 0, 0)`,n.style.opacity=String(Math.max(.22,1-Math.abs(i)/220));else if(d===`y`){r.cancelable&&r.preventDefault(),p=a;let e=a<0?Math.max(-36,a*.45):Math.min(36,a*.45);n.style.transition=`none`,n.style.transform=`translate3d(0, ${e}px, 0)`}};return n.addEventListener(`touchstart`,e=>{let t=e.touches?.[0];t&&h(t.clientX,t.clientY,e.target)},{passive:!0}),n.addEventListener(`touchmove`,e=>{let t=e.touches?.[0];t&&g(t.clientX,t.clientY,e)},{passive:!1}),n.addEventListener(`touchend`,t=>{if(u){if(u=!1,d===`x`){if(Math.abs(f)>=56){og({reason:`manual`,markRead:!0,swipeDir:f>0?1:-1});return}n.style.transition=``,n.style.transform=``,n.style.opacity=``,Th(e,()=>og({reason:`timeout`,markRead:!1}))}else if(d===`y`){if(n.style.transition=``,n.style.transform=``,p<=-28||p>=32){let t=e.id;og({reason:`manual`,markRead:!0}),_g({highlightId:t});return}Th(e,()=>og({reason:`timeout`,markRead:!1}))}else m||sg(e,t)}},{passive:!0}),n.addEventListener(`touchcancel`,()=>{u=!1,n.style.transition=``,n.style.transform=``,n.style.opacity=``,Th(e,()=>og({reason:`timeout`,markRead:!1}))}),n.addEventListener(`click`,t=>{e.dismissed||t.target.closest(`[data-act="close"]`)||m||sg(e,t)}),e.toastEl=n,em.set(n,e),n}function lg(e){if(fg(),xh(),e.isSticky){Cp.push(e);let t=ig(e);rm.appendChild(t),bh({promote:!0}),requestAnimationFrame(()=>t.classList.add(`is-in`));try{e.options?.onShown?.()}catch{}return eg(e,`visible`),e.toastEl}if(wp&&wp!==e){let e=wp;Sh(e),e.dismissed=!0,gh(e),Tp+=1,e.toastEl?.remove(),e.toastEl=null,wp=null}wp=e,om.textContent=``;let t=cg(e);om.appendChild(t),bh({promote:!0}),requestAnimationFrame(()=>{requestAnimationFrame(()=>{t.classList.add(`is-in`)})}),Ch(e,()=>og({reason:`timeout`,markRead:!1}));try{e.options?.onShown?.()}catch{}return eg(e,`visible`),t}function ug(e,t,n,r){var i;let a=n,o=r;a&&typeof a==`object`&&!o&&!d(a)&&!a.jquery&&(o=a,a=``);let s={...globalThis.toastr&&globalThis.toastr.options||bp||{},...o||{}},c=hp[e]||hp.info,l=s.escapeHtml===void 0||!!s.escapeHtml,u=!!(d(t)||t&&typeof t==`object`&&t.jquery&&t[0]),f=u?ch(t):null,p=th(a,!l),m=typeof a==`string`?a:``,h=gp.has(p),g=!u&&typeof t==`string`?t:``;h&&g&&(g=!(i=g)||typeof i!=`string`?``:i.replace(/<p>\s*(?:Click to see details|点击查看详情|单击查看详情)\s*<\/p>/gi,``).trim());let _=eh(u?f:g,{isHtml:!l||u}),v=_.plainText,y=(o&&o.timeOut!==void 0?Number(o.timeOut):Number(s.timeOut))===0,b=c.defaultTimeout;!y&&o&&Number.isFinite(Number(o.timeOut))&&Number(o.timeOut)>0&&(b=Math.max(Number(o.timeOut),e===`error`?7e3:2e3));let x=Number.isFinite(Number(s.extendedTimeOut))&&Number(s.extendedTimeOut)>0?Math.min(Number(s.extendedTimeOut),4e3):1800,S=typeof s.onclick==`function`&&!h,C=Em(),w=function(e,t){let n=(e||t||``).match(/^\s*(?:\[([^\]]{1,24})\]|【([^】]{1,24})】)/);return n?(n[1]||n[2]||``).trim():``}(p,v);if(s.positionClass&&mp.has(s.positionClass)&&(xm=s.positionClass),!y&&!S&&(p||v)){let t=yh(e,p,v);if(t){let e=t.record;e.count+=1,e.timestamp=Date.now(),e.origin=C;let n=P.indexOf(e);if(n>0&&(P.splice(n,1),P.unshift(e)),t.isVisible&&e.toastEl){if(Sm()){let t=e.toastEl.querySelector(`.st-nt-mob-fold-badge`);if(t&&Tp===0)t.textContent=`×${e.count}`;else if(!t){let t=document.createElement(`span`);t.className=`st-nt-mob-fold-badge`,t.textContent=`×${e.count}`,e.toastEl.querySelector(`.st-nt-mob-right`)?.prepend(t)}Ch(e,()=>og({reason:`timeout`,markRead:!1}),b)}else rg(e),Ch(e,()=>ng(e,{reason:`timeout`,markRead:!1}),b);return sm&&gg(),sh(e.toastEl)}}}xp+=1;let T={id:xp,level:e,titleText:p,rawTitle:m,plainText:v,hasPre:_.hasPre,codeBlock:_.codeBlock,summaryLines:_.summaryLines,rawHtml:g,rawMessage:t,domMessageNode:f,escapeHtml:l,isSticky:y,hasExternalOnClick:S,options:s,durationMs:b,remainingMs:b,extendedMs:x,timestamp:Date.now(),origin:C,sourceTag:w,count:1,read:y,missed:!1,dismissed:!1,expanded:!1,timerId:0,timerStartedAt:0,slotEl:null,toastEl:null};if(y||vh(T),M().notifDnd&&!y&&e!==`error`){gh(T);let e=document.createElement(`div`);return em.set(e,T),sh(e)}return sh(Sm()?lg(T):ag(T))}function dg(e){if(e){let t=ch(e),n=t?em.get(t):null;if(n){wp===n?og({reason:`api`,markRead:!0}):ng(n,{reason:`api`,markRead:!0});return}}for(let e of[...Sp])ng(e,{reason:`api`,markRead:!0});for(let e of[...Cp])ng(e,{reason:`api`,markRead:!0});wp&&og({reason:`api`,markRead:!0}),Tp=Ep=0,tg()}function fg(){F&&F.isConnected||(F=document.createElement(`div`),F.id=`st-notif-stack`,F.className=`is-empty`,typeof F.showPopover==`function`&&F.setAttribute(`popover`,`manual`),F.innerHTML=`
            <div class="st-nt-sticky-list"></div>
            <div class="st-nt-normal-list"></div>
            <button type="button" class="st-nt-overflow-pill st-shell-root" hidden>
                <i class="fa-regular fa-bell" aria-hidden="true"></i>
                <span class="st-nt-ovf-txt"></span>
            </button>
            <div class="st-nt-mob-host"></div>`,document.body.appendChild(F),rm=F.querySelector(`.st-nt-sticky-list`),im=F.querySelector(`.st-nt-normal-list`),am=F.querySelector(`.st-nt-overflow-pill`),om=F.querySelector(`.st-nt-mob-host`),am.addEventListener(`click`,()=>{_g()}),xh()),I&&I.isConnected||(I=document.createElement(`div`),I.id=`st-notif-center`,I.className=`st-shell-root`,I.setAttribute(`role`,`dialog`),I.setAttribute(`aria-modal`,`true`),I.setAttribute(`aria-label`,`通知中心`),I.setAttribute(`aria-hidden`,`true`),I.innerHTML=`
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
            </aside>`,document.body.appendChild(I),mg())}function pg(){if(!I)return;let e=M(),t=I.querySelector(`[data-act="toggle-search"]`),n=I.querySelector(`.st-nc-search-row`),r=I.querySelector(`[data-act="toggle-badge"]`);if(t&&t.classList.toggle(`is-active`,cm),n&&(n.hidden=!cm),r){let t=e.notifShowBadge!==!1;r.classList.toggle(`is-active`,t),r.title=t?`未读红点已开启`:`未读红点已关闭`,r.setAttribute(`aria-pressed`,String(t));let n=r.querySelector(`i`);n&&(n.className=t?`fa-solid fa-bell`:`fa-regular fa-bell-slash`)}}function mg(){if(!I)return;I.addEventListener(`click`,async e=>{let t=e.target.closest(`[data-act]`);if(t){let e=t.dataset.act;if(e===`close`){vg();return}if(e===`toggle-search`){cm=!cm,pg();let e=I.querySelector(`.st-nc-search-input`);if(cm)requestAnimationFrame(()=>e?.focus());else if(dm){dm=``,e&&(e.value=``);let t=I.querySelector(`.st-nc-search-clear`);t&&(t.hidden=!0),gg()}return}if(e===`toggle-badge`){rr(`notifShowBadge`,M().notifShowBadge===!1),pg(),mh();return}if(e===`clear-all`){P.length=0,Tp=Ep=0,pm.clear(),fm=0,tg(),mh(),gg();return}if(e===`copy-errors`){let e=P.filter(e=>e.level===`error`);if(e.length===0)return;await ih(e.map(oh).join(`

`))&&uh(t);return}if(e===`copy-item`){let e=Number(t.dataset.id),n=P.find(t=>t.id===e);if(!n)return;await ih(ah(n))&&uh(t);return}if(e===`del-item`){let e=Number(t.dataset.id),n=P.findIndex(t=>t.id===e);n>=0&&(P.splice(n,1),fm===e&&(fm=0),mh(),gg());return}if(e===`toggle-expand`){let e=t.closest(`.st-nc-item`)?.querySelector(`.st-nc-item-msg`);if(!e)return;let n=!e.classList.contains(`is-expanded`);e.classList.toggle(`is-expanded`,n),t.textContent=n?`收起`:`展开`;return}}let n=e.target.closest(`.st-nc-tab[data-level]`);n&&(lm=n.dataset.level||`all`,gg())});let e=I.querySelector(`.st-nc-search-input`),t=I.querySelector(`.st-nc-search-clear`);e?.addEventListener(`input`,()=>{dm=e.value.trim(),t&&(t.hidden=!dm),gg()}),t?.addEventListener(`click`,()=>{dm=``,e&&(e.value=``),t.hidden=!0,gg(),e?.focus()});let n=I.querySelector(`.st-nc-origin-select`);n?.addEventListener(`change`,()=>{um=n.value||`all`,gg()});let r=I.querySelector(`.st-nc-grab`),i=I.querySelector(`.st-nc-panel`);if(r&&i){let e=0,t=0,n=!1;r.addEventListener(`touchstart`,r=>{let a=r.touches?.[0];a&&Sm()&&(e=a.clientY,t=0,n=!0,i.style.transition=`none`)},{passive:!0}),r.addEventListener(`touchmove`,r=>{if(!n)return;let a=r.touches?.[0];a&&((t=Math.max(0,a.clientY-e))>0&&r.cancelable&&r.preventDefault(),i.style.transform=`translate3d(0, ${t}px, 0)`)},{passive:!1});let a=()=>{n&&(n=!1,i.style.transition=``,i.style.transform=``,t>=72&&vg())};r.addEventListener(`touchend`,a,{passive:!0}),r.addEventListener(`touchcancel`,a,{passive:!0})}}function hg(){let e=I?.querySelector(`.st-nc-origin-select`);if(!e)return;let t=new Map;for(let e of P){let n=e.origin?.key||`shelf`;t.has(n)||t.set(n,e.origin?.shortLabel||e.origin?.label||`首页`)}if(t.size<2){um=`all`,e.hidden=!0;return}let n=[{value:`all`,label:`全部来源`}];for(let[e,r]of t.entries())n.push({value:e,label:r});um!==`all`&&!t.has(um)&&(um=`all`),e.innerHTML=n.map(e=>`<option value="${c(e.value)}">${c(e.label)}</option>`).join(``),e.value=um,e.hidden=!1}function gg(){if(!I)return;let e=I.querySelector(`.st-nc-total`);e&&(e.hidden=P.length===0,e.textContent=String(P.length));let t={all:P.length,error:0,warning:0,info:0,success:0};for(let e of P)Object.hasOwn(t,e.level)&&(t[e.level]+=1);for(let e of I.querySelectorAll(`.st-nc-tab[data-level]`)){let n=e.dataset.level;e.classList.toggle(`is-active`,n===lm);let r=e.querySelector(`em`);if(r){let e=t[n]||0;r.hidden=e===0,r.textContent=String(e)}}let n=I.querySelector(`[data-act="copy-errors"]`);n&&(n.hidden=t.error===0),hg();let r=dm.toLowerCase(),i=P.filter(e=>!(lm!==`all`&&e.level!==lm||um!==`all`&&e.origin?.key!==um||r&&!`${e.titleText}
${e.plainText}
${e.origin?.label||``}
${e.sourceTag||``}`.toLowerCase().includes(r))),a=I.querySelector(`.st-nc-list`);if(!a)return;if(i.length===0){a.innerHTML=`
            <div class="st-nc-empty">
                <i class="fa-regular fa-bell-slash" aria-hidden="true"></i>
                <p>${P.length===0?`暂无通知`:`无匹配通知`}</p>
            </div>`;return}let o=document.createDocumentFragment();for(let e of i){let t=hp[e.level]||hp.info,n=document.createElement(`article`),r=pm.has(e.id),i=fm===e.id;n.className=`st-nc-item is-${e.level}${r?` is-fresh`:``}${i?` is-highlight`:``}`,n.dataset.id=String(e.id);let a=e.titleText||t.label,s=e.count>1?`<span class="st-nc-dup">×${e.count}</span>`:``,l=e.origin?.shortLabel||e.origin?.label||`首页`;n.innerHTML=`
            <span class="st-nc-item-bar" aria-hidden="true"></span>
            <div class="st-nc-item-main">
                <div class="st-nc-item-head">
                    <span class="st-nc-item-ico" aria-hidden="true"><i class="${t.icon}"></i></span>
                    <span class="st-nc-item-title">${c(a)}</span>
                    ${s}
                    <span class="st-nc-item-meta">${c(l)} · <time title="${c(rh(e.timestamp))}">${c(nh(e.timestamp))}</time></span>
                    <div class="st-nc-item-acts">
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
`),u.appendChild(t)}if(e.codeBlock){let t=document.createElement(`pre`);t.className=`st-nc-pre`,t.textContent=e.codeBlock,u.appendChild(t)}}else{let t=e.domMessageNode?th(e.domMessageNode,!0):e.plainText;t?u.textContent=t:u.hidden=!0}o.appendChild(n)}a.textContent=``,a.appendChild(o),requestAnimationFrame(()=>{if(a.isConnected){for(let e of a.querySelectorAll(`.st-nc-item`)){let t=e.querySelector(`.st-nc-item-msg`),n=e.querySelector(`.st-nc-expand-btn`);t&&n&&!t.hidden&&!t.classList.contains(`is-expanded`)&&t.scrollHeight>t.clientHeight+4&&(n.hidden=!1)}fm&&a.querySelector(`.st-nc-item[data-id="${fm}"]`)?.scrollIntoView({block:`nearest`,behavior:`smooth`})}})}function _g({highlightId:e=0}={}){if(_p&&M().modernNotifications!==!1){if(fg(),pm=new Set(P.filter(e=>e.missed&&!e.read).map(e=>e.id)),fm=e||0,e){um=lm=`all`,dm=``,cm=!1;let e=I.querySelector(`.st-nc-search-input`),t=I.querySelector(`.st-nc-search-clear`);e&&(e.value=``),t&&(t.hidden=!0)}_h(),pg(),gg(),sm=!0,I.classList.add(`is-open`),I.setAttribute(`aria-hidden`,`false`),Tr(),clearInterval(mm),mm=window.setInterval(()=>{if(sm&&I)for(let e of I.querySelectorAll(`.st-nc-item[data-id]`)){let t=Number(e.dataset.id),n=P.find(e=>e.id===t),r=e.querySelector(`.st-nc-item-meta time`);n&&r&&(r.textContent=nh(n.timestamp))}},3e4)}}function vg(){sm&&(sm=!1,fm=0,pm.clear(),clearInterval(mm),mm=0,I?.classList.remove(`is-open`),I?.setAttribute(`aria-hidden`,`true`),Tr())}function yg(){return sm?(vg(),!0):!1}function bg(){if(vp)return;let e=globalThis.toastr;e&&typeof e==`object`&&(yp={info:e.info,success:e.success,warning:e.warning,error:e.error,clear:e.clear,remove:e.remove,subscribe:e.subscribe,getContainer:e.getContainer},bp=e.options||{},xm=wm(),e.info=(e,t,n)=>ug(`info`,e,t,n),e.success=(e,t,n)=>ug(`success`,e,t,n),e.warning=(e,t,n)=>ug(`warning`,e,t,n),e.error=(e,t,n)=>ug(`error`,e,t,n),e.clear=(e,t)=>dg(e,t),e.remove=e=>dg(e),e.subscribe=e=>{typeof e==`function`&&tm.add(e)},e.getContainer=(t,n)=>F&&F.isConnected?sh(F):typeof yp?.getContainer==`function`?yp.getContainer.call(e,t,n):sh(document.body),vp=!0)}function xg(){if(!vp||!yp)return;let e=globalThis.toastr;e&&typeof e==`object`&&(e.info=yp.info,e.success=yp.success,e.warning=yp.warning,e.error=yp.error,e.clear=yp.clear,e.remove=yp.remove,e.subscribe=yp.subscribe,e.getContainer=yp.getContainer),bp=yp=null,vp=!1}function Sg(){Cg();let e=document.getElementById(`toastr_position`);e&&(gm=e,_m=()=>{xm=Cm(e.value),xh()},e.addEventListener(`change`,_m))}function Cg(){gm&&_m&&gm.removeEventListener(`change`,_m),_m=gm=null}function wg(){document.body?.classList.add(`st-notif-on`),fg(),bg(),Sg(),xm=wm(),xh(),mh()}function Tg(){if(vg(),dg(),xg(),Cg(),document.body?.classList.remove(`st-notif-on`),F){try{typeof F.hidePopover==`function`&&F.matches(`:popover-open`)&&F.hidePopover()}catch{}F.remove(),om=am=im=rm=F=null}I&&(I.remove(),I=null),mh()}function Eg(){_p||(_p=!0,bm=Sm(),M().modernNotifications===!1?(document.body?.classList.remove(`st-notif-on`),mh()):wg(),hm?.(),hm=cr(e=>{if(!_p)return;let t=e?.modernNotifications!==!1;t&&!vp?wg():!t&&vp?Tg():(pg(),mh())}),vm=()=>{let e=Sm();if(xh(),e!==bm){bm=e;for(let e of[...Sp])ng(e,{reason:`api`,markRead:!1});wp&&og({reason:`api`,markRead:!1})}},window.addEventListener(`resize`,vm,{passive:!0}),ym=e=>{e.key===`Escape`&&sm&&(e.preventDefault(),e.stopPropagation(),vg())},document.addEventListener(`keydown`,ym,!0))}function e_(){_p&&(_p=!1,hm?.(),hm=null,vm&&(window.removeEventListener(`resize`,vm),vm=null),ym&&(document.removeEventListener(`keydown`,ym,!0),ym=null),Tg(),P.length=0,Sp.length=0,Cp.length=0,wp=null,Tp=Ep=0,tm.clear())}var t_=new Set(`st-rail.st-rail-menu.st-shelf.st-workspace.st-detail.st-timeline-modal.st-read-left.st-read-right.st-read-jumps.st-read-more.st-read-hint.st-read-sel-bar.st-read-note-pop.st-read-drawer.st-import-modal.st-ext-manager.st-notif-stack.st-notif-center.st-drop-veil.st-update-modal.st-tag-manager.st-batch-tag-modal.st-batch-del-modal.st-batch-lore-modal.st-wi-group-modal.st-wi-transfer-modal.st-wi-apply-order-modal.st-wi-del-modal.st-settings-confirm-modal.st-settings-sheet-modal.st-settings-pop.st-fast-blur-layer.st-glass-bg.st-glass-rain-top`.split(`.`)),n_=new Set(`bg1.bg2.bg_custom.top-bar.top-settings-holder.sheld.chat.form_sheld.movingDivs.expression-wrapper.visual-novel-wrapper.toast-container.shadow_popup.dialogue_popup.shadow_select_chat_popup.select_chat_popup.character_popup.world_popup.options.extensionsMenu.character_context_menu.export_format_popup.completion_prompt_manager_popup.logprobsViewer.preloader.curtain.loading_overlay.drag_drop_overlay`.split(`.`)),r_=new Set([`SCRIPT`,`STYLE`,`LINK`,`META`,`TEMPLATE`,`DIALOG`,`AUDIO`,`VIDEO`,`CANVAS`,`SVG`,`IFRAME`]),i_=[`popup`,`select2-container`,`select2-dropdown`,`toast`,`tooltip`,`tippy-box`,`ui-tooltip`,`modal`,`backdrop`,`overlay`,`drawer-content`,`actionButtonsModal`,`list-group`,`context-menu`,`st-chatu8-modal-backdrop`],a_=/(^|[-_])(fab|float|floating|ball|orb|bubble|dock|quick[-_]?btn|widget[-_]?btn|toggle[-_]?btn)([-_]|$)|ui-draggable/i,o_=new Set,s_=!1,c_=!0,l_=null,u_=null,d_=0,f_=[],p_=()=>document.getElementById(`st-read-left`),m_=()=>document.getElementById(`st-read-right`),h_=()=>document.body.classList.contains(`st-read-edge-mode`);function g_(e){if(!d(e)||r_.has(e.tagName.toUpperCase()))return!0;let t=e.id||``;if(t_.has(t)||n_.has(t))return!0;let n=(e.getAttribute(`role`)||``).toLowerCase();if(n===`dialog`||n===`alertdialog`||e.getAttribute(`aria-modal`)===`true`)return!0;for(let t of i_)if(e.classList.contains(t))return!0;return!1}function __(e){return{w:e.offsetWidth||Math.round(e.getBoundingClientRect().width)||0,h:e.offsetHeight||Math.round(e.getBoundingClientRect().height)||0}}function v_(e,t){return e>=20&&e<=150&&t>=20&&t<=110&&e*t<=11e3}function y_(e){if(g_(e))return!1;let t=o_.has(e);if(e.hidden)return!1;let n=getComputedStyle(e);if(n.display===`none`)return!1;let r=Number.parseInt(n.zIndex,10),i=Number.isFinite(r)?r:0;if(!t&&n.position!==`fixed`&&!(n.position===`absolute`&&i>=50))return!1;let{w:a,h:o}=__(e);if(!v_(a,o))return!1;if(t)return!0;let s=`${e.id||``} ${typeof e.className==`string`?e.className:``}`;if(a_.test(s))return!0;let c=e.tagName.toUpperCase(),l=(e.getAttribute(`role`)||``).toLowerCase();return!(n.cursor!==`pointer`&&n.cursor!==`grab`&&n.cursor!==`move`&&c!==`BUTTON`&&l!==`button`||i<10||(e.textContent||``).trim().length>10)}function b_(e){o_.has(e)||(o_.add(e),e.dataset.btuFloatManaged=`1`,u_?.observe(e))}function x_(e){o_.has(e)&&(o_.delete(e),u_?.unobserve(e),delete e.dataset.btuFloatManaged,e.style.removeProperty(`--btu-float-x`),e.style.removeProperty(`--btu-float-y`))}function S_(){for(let e of[...o_])x_(e)}function C_(){let e=[];for(let t of[p_?.(),m_?.()]){if(!t)continue;let n=t.querySelector(`.st-rl-panel, .st-rr-panel`);if(!d(n))continue;let r=getComputedStyle(n);if(r.display===`none`||r.visibility===`hidden`)continue;let i=n.getBoundingClientRect();i.width>0&&i.height>0&&e.push({x:i.left,y:i.top,w:i.width,h:i.height})}return e}function w_(){let e=h_(),t=p_?.(),n=t?.querySelector(`.st-rl-panel`),r=window.innerWidth||390,i=document.getElementById(`form_sheld`)?.getBoundingClientRect(),a=i&&i.height>0&&i.top>120?i.top:window.innerHeight,o=8,s=46,c=e?256:214,l=14,u=C_();if(e){let e=t&&Number.parseFloat(getComputedStyle(t).scrollMarginTop)||0;l=Math.max(14,e+10);for(let e of u)e.y<=l+24&&e.w>100&&(l=Math.max(l,Math.round(e.y+e.h+10)));if(n&&t?.dataset.dir!==`horizontal`){let e=n.getBoundingClientRect();e.height>40&&e.left<r*.4&&e.bottom+64<a?(o=Math.round(e.left),s=Math.max(36,Math.round(e.width)),c=Math.round(e.bottom+10)):c=l}else c=l}else{let e=document.getElementById(`sheld`)?.getBoundingClientRect(),i=e&&e.width>=120?Math.max(8,Math.round(e.left-s-12)):12;if(n&&t?.dataset.dir!==`horizontal`){let e=n.getBoundingClientRect();e.height>40&&e.left<r*.45&&e.bottom+64<a?(o=Math.round(e.left),s=Math.max(36,Math.round(e.width)),c=Math.round(e.bottom+12)):(o=i,c=l)}else o=i,c=l;for(let e of u)e.y<=l+24&&e.w>100&&o<e.x+e.w+8&&o+s>e.x-8&&(l=Math.max(l,Math.round(e.y+e.h+10)),c=Math.max(c,l))}let d=Math.max(c+60,Math.round(a-14));return{colLeft:o,colWidth:s,startY:c,minSafeY:l,maxBottom:d,obstacles:u}}function T_(){if(!c_||o_.size===0)return;let{colLeft:e,colWidth:t,startY:n,minSafeY:r,maxBottom:i,obstacles:a}=w_(),o=window.innerWidth,s=[],c=[];for(let e of[...o_]){if(!e.isConnected||e.parentElement!==document.body){s.push(e);continue}if(e.hidden||e.style.display===`none`)continue;let{w:t,h:n}=__(e);v_(t,n)?c.push({el:e,w:t,h:n}):s.push(e)}let l=e,u=n,d=t,f=[];for(let{el:e,w:s,h:p}of c){u>n&&u+p>i?(l+=Math.max(t,d)+10,u=r,d=s):d=Math.max(d,s);let c=Math.max(6,Math.round(l+Math.max(0,(t-s)/2))),m=Math.max(6,o-s-8);if(c=Math.min(c,m),a.length>0)for(let e=0;e<6;e++){let e=a.find(e=>en({x:c,y:u,w:s,h:p},e,8));if(!e)break;let t=Math.round(e.y+e.h+8);t+p<=i?u=t:((l=Math.round(e.x+e.w+10))+s>o-8&&(l=Math.max(6,Math.round(e.x-s-10))),c=Math.max(6,Math.min(m,l)),u=r,d=s)}f.push({el:e,x:c,y:Math.round(u)}),u+=p+10}for(let e of s)x_(e);for(let{el:e,x:t,y:n}of f)e.style.setProperty(`--btu-float-x`,`${t}px`),e.style.setProperty(`--btu-float-y`,`${n}px`)}function E_(){if(!s_)return;if(!c_){S_();return}let e=[];for(let t of[...o_]){if(!t.isConnected||t.parentElement!==document.body){e.push(t);continue}if(t.hidden||t.style.display===`none`)continue;let{w:n,h:r}=__(t);v_(n,r)||e.push(t)}let t=[];for(let e of document.body.children)d(e)&&(o_.has(e)||y_(e)&&t.push(e));for(let t of e)x_(t);for(let e of t)b_(e);(function(){let e=document.body.classList;return!!(e.contains(`st-shelf-open`)||e.contains(`st-ws-open`)||e.contains(`st-read-edge-mode`)&&e.contains(`st-read-edge-collapsed`))})()||T_()}function e1(){s_&&(d_&&cancelAnimationFrame(d_),d_=requestAnimationFrame(()=>{d_=0,E_()}))}function t1({enabled:e=!1,getReadLeft:t,getReadRight:n,isEdgeMode:r}={}){s_||(s_=!0,typeof t==`function`&&(p_=t),typeof n==`function`&&(m_=n),typeof r==`function`&&(h_=r),c_=!!e,document.body.classList.toggle(`st-manage-floats`,c_),typeof ResizeObserver==`function`&&(u_=new ResizeObserver(()=>{c_&&e1()})),typeof MutationObserver==`function`&&(l_=new MutationObserver(()=>{c_&&e1()})).observe(document.body,{childList:!0}),c_&&(e1(),f_=[window.setTimeout(()=>e1(),800),window.setTimeout(()=>e1(),2400)]))}function n1(){s_=!1,d_&&(cancelAnimationFrame(d_),d_=0);for(let e of f_)clearTimeout(e);f_=[],l_?.disconnect(),l_=null,u_?.disconnect(),u_=null,S_(),document.body.classList.remove(`st-manage-floats`)}var r1=`better-tavern-ui:mob-read-hint:v2`,i1=`st-modern-ui:mob-read-hint:v2`,a1=`better-tavern-ui:pc-read-hint:v1`,o1=`st-rail-menu`,s1={"ai-config-button":`预设`,"sys-settings-button":`API`,"advanced-formatting-button":`格式化`,"WI-SP-button":`世界书`,"user-settings-button":`用户设置`,"backgrounds-button":`背景`,"extensions-settings-button":`扩展`,"persona-management-button":`人设`,rightNavHolder:`角色管理`},c1={"ai-config-button":`AI 响应配置`,"sys-settings-button":`API 连接`,"advanced-formatting-button":`AI 回复格式化`,"WI-SP-button":`世界书`,"user-settings-button":`用户设置`,"backgrounds-button":`背景图片`,"extensions-settings-button":`扩展程序`,"persona-management-button":`用户设定`,rightNavHolder:`角色管理`},l1=new Set(`st-rail.st-rail-menu.st-shelf.st-workspace.st-detail.st-timeline-modal.st-read-left.st-read-right.st-read-jumps.st-read-more.st-read-hint.st-read-sel-bar.st-read-note-pop.st-read-drawer.st-import-modal.st-ext-manager.st-notif-stack.st-notif-center.st-drop-veil.st-update-modal.st-tag-manager.st-batch-tag-modal.st-batch-del-modal.st-batch-lore-modal.st-wi-group-modal.st-wi-transfer-modal.st-wi-apply-order-modal.st-wi-del-modal.st-settings-confirm-modal.st-settings-sheet-modal.st-settings-pop.st-fast-blur-layer.st-glass-bg.st-glass-rain-top`.split(`.`)),u1=new Set(`bg1.bg2.bg_custom.bgtest.top-bar.top-settings-holder.sheld.chat.form_sheld.send_form.leftSendForm.rightSendForm.movingDivs.expression-wrapper.visual-novel-wrapper.toast-container.preloader.curtain.loading_overlay.drag_drop_overlay.options.extensionsMenu.character_context_menu.shadow_popup.dialogue_popup.shadow_select_chat_popup.select_chat_popup.shadow_character_popup.character_popup.export_format_popup.rawPromptPopup.logprobsViewer.completion_prompt_manager_popup`.split(`.`)),d1=new Set([`SCRIPT`,`STYLE`,`LINK`,`META`,`TEMPLATE`,`AUDIO`,`VIDEO`,`NOSCRIPT`,`SVG`]),f1=new WeakMap,p1=new Set([`option_close_chat`,`option_settings`,`option_toggle_fullscreen`,`option_toggle_AN`,`option_toggle_CFG`,`option_toggle_logprobs`,`option_back_to_main`,`option_new_bookmark`,`option_convert_to_group`,`option_start_new_chat`,`option_select_chat`,`option_delete_mes`,`option_regenerate`,`option_impersonate`,`option_continue`]),m1=new Set([`data_bank_wand_container`,`attach_file_wand_container`,`sd_wand_container`,`caption_wand_container`,`gallery_wand_container`,`tts_wand_container`,`token_counter_wand_container`,`translate_wand_container`]),h1=new Set([...m1,`screen_share_wand_container`,`prompt_inspector_wand_container`,`emulatorjs_wand_container`,`notebook_wand_container`,`chess_wand_container`,`dice_wand_container`,`objective_wand_container`]),g1=new Set([...h1,`attachFile`,`manageAttachments`,`send_picture`,`show_gallery_wand_button`,`show_gallery`,`sd_gen`,`token_counter`,`translate_chat`,`translate_input_message`,`ttsExtensionMenuItem`,`tts_media_control`,`ttsExtensionNarrateAll`]),_1=[...m1].map(e=>`#${e}`).join(`, `),v1=`.list-group-item, a, button, [role="button"]`,y1=new Set([...d1,`HR`,`BR`,`INPUT`,`FORM`]),b1=[{id:`tauritavern_shortcut_settings`,label:`TauriTavern 设置`,icon:`fa-solid fa-gear`,fallback:()=>r3()},{id:`tauritavern_shortcut_sync`,label:`同步面板`,icon:`fa-solid fa-rotate`,available:()=>globalThis.__TAURITAVERN__?.iosPolicy?.sync?.lan!==!1,fallback:async()=>{let[{runOrPopup:e},{openSyncPopup:t}]=await Promise.all([a(()=>import(`/scripts/tauri/setting/setting-panel/popup-utils.js`),[],import.meta.url),a(()=>import(`/scripts/tauri/setting/setting-panel/sync-popup.js`),[],import.meta.url)]);e(()=>t())}},{id:`tauritavern_shortcut_frontend-logs`,label:`前端日志`,icon:`fa-solid fa-terminal`,fallback:async()=>{let[{runOrPopup:e},{openFrontendLogsPanel:t}]=await Promise.all([a(()=>import(`/scripts/tauri/setting/setting-panel/popup-utils.js`),[],import.meta.url),a(()=>import(`/scripts/tauri/setting/dev-logs.js`),[],import.meta.url)]);e(()=>t())}},{id:`tauritavern_shortcut_backend-logs`,label:`后端日志`,icon:`fa-solid fa-server`,fallback:async()=>{let[{runOrPopup:e},{openBackendLogsPanel:t}]=await Promise.all([a(()=>import(`/scripts/tauri/setting/setting-panel/popup-utils.js`),[],import.meta.url),a(()=>import(`/scripts/tauri/setting/dev-logs.js`),[],import.meta.url)]);e(()=>t())}},{id:`tauritavern_shortcut_llm-api-logs`,label:`请求查看器`,icon:`fa-solid fa-file-lines`,fallback:async()=>{let[{runOrPopup:e},{openRequestInspector:t}]=await Promise.all([a(()=>import(`/scripts/tauri/setting/setting-panel/popup-utils.js`),[],import.meta.url),a(()=>import(`/scripts/tauri/setting/request-inspector.js`),[],import.meta.url)]);e(()=>t({select:`latest`}))}},{id:`tauritavern_shortcut_reload-frontend`,label:`刷新页面`,icon:`fa-solid fa-arrows-rotate`,fallback:async()=>{window.location.reload()}}],L=null,x1=null,S1=null,C1=null,w1=null,T1=null,E1=null,e0=null,R=null,t0=null,n0=null,r0=[],i0=!1,a0=0,o0=``,z=null,B=null,s0=null,c0=null,l0=null,u0=null,d0=null,f0=null,p0=null,m0=null,h0=null,g0=null,_0=null,V=null,v0=!1,y0=[],b0=null,x0=null,S0=null,C0=null,w0=null,T0=null,E0=null,ev=null,tv=null,nv=null,rv=new Set,iv=[],av=0,ov=null,sv=null,cv=null,lv=null,uv=null,dv=0,fv=``,pv=null,mv=0,H=!1,hv=!0,gv=!0,_v=5,U=!1,vv=0,yv=0,bv=!1,xv=0,Sv=null,Cv=0,wv=0,Tv=0,Ev=0,ey=null,ty=null,ny={active:!1,startX:0,startY:0,startAtBottom:!1,startAtTop:!1},W=!1,ry=!1,iy=!1,ay={leftX:null,rightX:null,compact:null,single:null,vw:null,vh:null,formTop:null,sheldL:null,sheldR:null,barL:null,barR:null,sig:``},oy=0,sy=0,cy=null,ly=0,uy={count:0,lastUpTs:0,lastX:0,lastY:0,downX:0,downY:0,downTime:0,validDown:!1};function dy(...e){console.log(`%c[BetterTavern UI / Chrome]`,`color:#4f8cff`,...e)}var fy=new Set([`fa`,`fas`,`far`,`fab`,`fal`,`fat`,`fad`,`fa-solid`,`fa-regular`,`fa-brands`,`fa-light`,`fa-thin`,`fa-duotone`]),py=new Set(`fa-fw.fa-ul.fa-li.fa-border.fa-pull-left.fa-pull-right.fa-spin.fa-spin-reverse.fa-spin-pulse.fa-pulse.fa-beat.fa-beat-fade.fa-bounce.fa-fade.fa-flip.fa-shake.fa-inverse.fa-stack.fa-stack-1x.fa-stack-2x.fa-sr-only.fa-swap-opacity.fa-2xs.fa-xs.fa-sm.fa-lg.fa-xl.fa-2xl.fa-1x.fa-2x.fa-3x.fa-4x.fa-5x.fa-6x.fa-7x.fa-8x.fa-9x.fa-10x.fa-rotate-90.fa-rotate-180.fa-rotate-270.fa-rotate-by.fa-flip-horizontal.fa-flip-vertical.fa-flip-both`.split(`.`)),my={"fa-sliders":`"\\f1de"`,"fa-plug":`"\\f1e6"`,"fa-plug-circle-check":`"\\e55c"`,"fa-plug-circle-exclamation":`"\\e55d"`,"fa-plug-circle-xmark":`"\\e560"`,"fa-font":`"\\f031"`,"fa-a":`"\\41"`,"fa-book-atlas":`"\\f558"`,"fa-user-cog":`"\\f4fe"`,"fa-user-gear":`"\\f4fe"`,"fa-image":`"\\f03e"`,"fa-panorama":`"\\e209"`,"fa-cubes":`"\\f1b3"`,"fa-face-smile":`"\\f118"`,"fa-smile":`"\\f118"`,"fa-address-card":`"\\f2bb"`,"fa-address-book":`"\\f2b9"`,"fa-gear":`"\\f013"`,"fa-cog":`"\\f013"`,"fa-puzzle-piece":`"\\f12e"`,"fa-star":`"\\f005"`,"fa-magic-wand-sparkles":`"\\e2ca"`,"fa-wand-magic-sparkles":`"\\e2ca"`,"fa-bars":`"\\f0c9"`,"fa-wrench":`"\\f0ad"`,"fa-table":`"\\f0ce"`,"fa-database":`"\\f1c0"`,"fa-book":`"\\f02d"`,"fa-paintbrush":`"\\f1fc"`,"fa-palette":`"\\f53f"`,"fa-robot":`"\\f544"`,"fa-feather":`"\\f52d"`,"fa-scroll":`"\\f70e"`,"fa-sparkles":`"\\f890"`},hy=[`--btu-fallback-glyph`,`--btu-fallback-font`,`--btu-fallback-weight`,`--btu-host-glyph`,`--btu-host-font`,`--btu-host-weight`,`--btu-host-style`,`--btu-host-color`,`--btu-host-shadow`,`--btu-host-bg-color`,`--btu-host-bg-image`,`--btu-host-bg-size`,`--btu-host-bg-pos`,`--btu-host-bg-repeat`,`--btu-host-mask-image`,`--btu-host-filter`,`--btu-host-radius`],gy=new Map,_y=null,vy=new Map,yy=[`--st-theme-rail-bg`,`--st-theme-rail-bg-image`,`--st-theme-rail-bg-size`,`--st-theme-rail-bg-pos`,`--st-theme-rail-bg-repeat`,`--st-theme-rail-mob-bg-image`,`--st-theme-rail-mob-bg-size`,`--st-theme-rail-mob-bg-pos`,`--st-theme-rail-mob-bg-repeat`,`--st-theme-rail-blur`,`--st-theme-rail-border`,`--st-theme-rail-fg`,`--st-theme-rail-fg2`,`--st-theme-rail-hover`,`--st-theme-rail-active-bg`,`--st-theme-rail-active-fg`,`--st-theme-rail-line`],by=[`--st-theme-rr-bg`,`--st-theme-rr-bg-image`,`--st-theme-rr-bg-size`,`--st-theme-rr-bg-pos`,`--st-theme-rr-bg-repeat`,`--st-theme-rr-horiz-bg-image`,`--st-theme-rr-horiz-bg-size`,`--st-theme-rr-horiz-bg-pos`,`--st-theme-rr-horiz-bg-repeat`,`--st-theme-rr-blur`,`--st-theme-rr-border`,`--st-theme-rr-shadow`,`--st-theme-rr-line`,`--st-theme-rr-fg`,`--st-theme-rr-fg-strong`,`--st-theme-rr-hover`,`--st-theme-rr-active-bg`,`--st-theme-rr-active-fg`];function xy(e){let t=String(e||``).trim();if(!t||t===`transparent`||t===`none`)return null;if(t.startsWith(`#`)){let e=t.slice(1);if(e.length===3||e.length===4){let t=Number.parseInt(e[0]+e[0],16),n=Number.parseInt(e[1]+e[1],16),r=Number.parseInt(e[2]+e[2],16),i=e.length===4?Number.parseInt(e[3]+e[3],16)/255:1;return Number.isNaN(t)?null:{r:t,g:n,b:r,a:i}}if(e.length===6||e.length===8){let t=Number.parseInt(e.slice(0,2),16),n=Number.parseInt(e.slice(2,4),16),r=Number.parseInt(e.slice(4,6),16),i=e.length===8?Number.parseInt(e.slice(6,8),16)/255:1;return Number.isNaN(t)?null:{r:t,g:n,b:r,a:i}}return null}let n=t.match(/rgba?\(\s*([^)]+)\)/i);if(!n)return null;let r=n[1].split(/[,\s/]+/).filter(Boolean);if(r.length<3)return null;let i=e=>e.endsWith(`%`)?Number.parseFloat(e)/100*255:Number.parseFloat(e),a=Math.round(i(r[0])),o=Math.round(i(r[1])),s=Math.round(i(r[2]));if([a,o,s].some(e=>Number.isNaN(e)))return null;let c=1;return r[3]!==void 0&&(c=r[3].endsWith(`%`)?Number.parseFloat(r[3])/100:Number.parseFloat(r[3]),Number.isFinite(c)||(c=1)),{r:a,g:o,b:s,a:c}}function Sy(e){if(!e)return 0;let t=[e.r,e.g,e.b].map(e=>{let t=e/255;return t<=.03928?t/12.92:((t+.055)/1.055)**2.4});return .2126*t[0]+.7152*t[1]+.0722*t[2]}function Cy(e){let t=String(e||``);if(!/gradient\(/i.test(t))return null;let n=t.match(/rgba?\([^)]+\)|#[0-9a-f]{3,8}\b/gi);if(!n||n.length===0)return null;let r=0,i=0,a=0,o=0,s=0;for(let e of n){let t=xy(e);!t||t.a<=.04||(r+=t.r,i+=t.g,a+=t.b,o=Math.max(o,t.a),s++)}return s===0?null:{r:Math.round(r/s),g:Math.round(i/s),b:Math.round(a/s),a:o}}function wy(e){let t=String(e||``);if(!t||t===`none`)return[];let n=[],r=/url\(\s*(['"]?)(https?:\/\/[^'")\s]+)\1\s*\)/gi,i;for(;i=r.exec(t);)i[2]&&!n.includes(i[2])&&n.push(i[2]);return n}function Ty(e){let t=vy.get(e);if(t)return t;vy.set(e,`pending`);try{let t=new Image,n=!1,r=t=>{n||(n=!0,vy.set(e,t),d4())},i=window.setTimeout(()=>{n||(vy.set(e,`error`),d4())},9e3);t.onload=()=>{clearTimeout(i),n=!1,r(`ok`)},t.onerror=()=>{clearTimeout(i),r(`error`)},t.src=e}catch{vy.set(e,`error`)}return`pending`}function Ey(e){let t=String(e??``).trim();return!t||t===`none`||t===`normal`?``:t.replace(/\s*\/\s*(?:"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')\s*$/,``).trim()}function e2(e){let t=Ey(e);if(!t)return``;let n=t.match(/^(["'])([\s\S]*)\1$/);return n?n[2].replace(/\\([0-9a-fA-F]{1,6})\s?|\\(.)/g,(e,t,n)=>{if(t){let e=Number.parseInt(t,16);return Number.isFinite(e)?String.fromCodePoint(e):``}return n||``}):``}function t2(e){let t=e2(e);return t.trim().length>0?t:``}function n2(e){let t=Ey(e);return t?/^(["'])[\s\S]*\1$/.test(t)?t:JSON.stringify(t):``}function r2(e){return t2(e).length===0}function i2(e){if(!e||e.display===`none`||e.visibility===`hidden`||e.visibility===`collapse`)return!1;let t=Number.parseFloat(e.opacity);return!(Number.isFinite(t)&&t<.05)}function a2(e){if(!i2(e))return!1;let t=String(e.content??``).trim();return!(!t||t===`none`||t===`normal`)}function o2(e){if(!e)return!1;let t=e.backgroundImage&&e.backgroundImage!==`none`?e.backgroundImage:``,n=(e.maskImage&&e.maskImage!==`none`?e.maskImage:``)||(e.webkitMaskImage&&e.webkitMaskImage!==`none`?e.webkitMaskImage:``);if(!t||n||/url\(/i.test(t))return!1;let r=String(e.width||``).trim(),i=String(e.height||``).trim(),a=r.endsWith(`px`)?Number.parseFloat(r):NaN,o=i.endsWith(`px`)?Number.parseFloat(i):NaN;return!!(Number.isFinite(a)&&a>0&&a<4||Number.isFinite(o)&&o>0&&o<4)}function s2(e){if(!e)return!1;let t=e.backgroundImage;if(t&&t!==`none`)return!0;let n=e.maskImage||e.webkitMaskImage;return!!(n&&n!==`none`)}function c2(e,t=!1){return!(!e||(t?!a2(e):!i2(e))||!s2(e)||t&&o2(e))}function l2(e,t=!1){return!e||(t?!a2(e):!i2(e))?!1:t2(e.content).length>0}function u2(e){if(!e)return!1;let t=e.maskImage||e.webkitMaskImage;return!!(t&&t!==`none`)}function d2(e){if(!e)return!1;if(e.display===`inline`)return!0;let t=String(e.width||``).trim(),n=String(e.height||``).trim();if(t===`auto`||n===`auto`)return!0;if(t.endsWith(`px`)){let e=Number.parseFloat(t);if(Number.isFinite(e)&&e<4)return!0}if(n.endsWith(`px`)){let e=Number.parseFloat(n);if(Number.isFinite(e)&&e<4)return!0}return!1}function f2(e){return/font\s*awesome/i.test(String(e||``))}function p2(e){if(!e)return!1;let t=e.codePointAt(0);return Number.isFinite(t)&&t>=57344&&t<=63743}function m2(e){if(!_y){_y=new Map;try{for(let e of document.styleSheets){let t=e.ownerNode;if(t instanceof Element&&t.id===`custom-style`)continue;let n=String(e.href||``),r;if(!(t instanceof Element&&t.tagName===`STYLE`&&!/font\s*awesome/i.test(t.textContent||``)||n&&!/font-?awesome|fontawesome|all(\.min)?\.css/i.test(n))){try{r=e.cssRules}catch{continue}if(r)for(let e of r){if(!(e instanceof CSSStyleRule))continue;let t=e.selectorText||``;if(!t.includes(`.fa-`))continue;let n=e.style.getPropertyValue(`--fa`).trim(),r=e.style.getPropertyValue(`content`).trim(),i=r2(n)?r2(r)?``:n2(r):n2(n);if(!i)continue;let a=t.match(/\.fa-[a-z0-9-]+/gi);if(a)for(let e of a){let t=e.slice(1);fy.has(t)||py.has(t)||_y.has(t)||_y.set(t,i)}}}}}catch{}}for(let t of e){let e=_y.get(t);if(e)return e}return``}function h2(e){let t=[...e.classList],n=t.filter(e=>fy.has(e)),r=t.filter(e=>e.startsWith(`fa-`)&&!fy.has(e)&&!py.has(e)),i=t.includes(`fa-brands`)||t.includes(`fab`),a=t.includes(`fa-regular`)||t.includes(`far`),o=i?`"Font Awesome 6 Brands", "Font Awesome 5 Brands", "FontAwesome"`:`"Font Awesome 6 Free", "Font Awesome 5 Free", "FontAwesome"`,s=a&&!i?`400`:`900`;if(r.length===0)return{glyph:`"\\f12e"`,fontFamily:o,fontWeight:s};for(let e of r)if(my[e])return{glyph:my[e],fontFamily:o,fontWeight:s};let c=[...n.length>0?n:[`fa-solid`],...r].join(` `);if(gy.has(c))return{glyph:gy.get(c),fontFamily:o,fontWeight:s};let l=m2(r);if(l)return gy.set(c,l),{glyph:l,fontFamily:o,fontWeight:s};let u=`"\\f12e"`,d=!1;try{let e=document.createElement(`i`);e.className=c,e.setAttribute(`aria-hidden`,`true`),e.style.cssText=`position:fixed;left:-9999px;top:-9999px;visibility:hidden;pointer-events:none;font-size:16px;line-height:1;`,document.body.appendChild(e);let t=getComputedStyle(e).getPropertyValue(`--fa`).trim(),n=r2(t)?getComputedStyle(e,`::before`).content:t;e.remove(),r2(n)||(u=n2(n)||n,d=!0)}catch{}return(d||!function(){let e=document.getElementById(`custom-style`);return!!(e&&String(e.textContent||``).trim().length>0)}())&&gy.set(c,u),{glyph:u,fontFamily:o,fontWeight:s}}function g2(){for(let e of[L,R])if(e){e.classList.remove(`has-theme-surface`);for(let t of yy)e.style.removeProperty(t)}}function _2(){for(let e of[z,B,s0,V])if(e){e.classList.remove(`has-theme-surface`);for(let t of by)e.style.removeProperty(t)}}function v2(e){if(!e)return null;for(let[t,n,r]of[[`borderBottomWidth`,`borderBottomStyle`,`borderBottomColor`],[`borderTopWidth`,`borderTopStyle`,`borderTopColor`],[`borderRightWidth`,`borderRightStyle`,`borderRightColor`],[`borderLeftWidth`,`borderLeftStyle`,`borderLeftColor`]]){if((Number.parseFloat(e[t])||0)<=0||e[n]===`none`)continue;let i=xy(e[r]);if(i&&i.a>.08)return e[r]}return null}function y2(){let e=document.getElementById(`top-settings-holder`),t=document.getElementById(`top-bar`),n=[],r=(e,t)=>{if(!e||e.display===`none`||e.visibility===`hidden`)return null;let n=Number.parseFloat(e.opacity);if(Number.isFinite(n)&&n<.05)return null;if(t===`topBar`){let t=Number.parseFloat(e.height);if(Number.isFinite(t)&&t<=1)return null}let r=xy(e.backgroundColor),i=!!(r&&r.a>.05),a=e.backgroundImage&&e.backgroundImage!==`none`?e.backgroundImage:``,o=(e.backdropFilter&&e.backdropFilter!==`none`?e.backdropFilter:``)||(e.webkitBackdropFilter&&e.webkitBackdropFilter!==`none`?e.webkitBackdropFilter:``);return!i&&!a&&!o?null:{sourceName:t,bgColorStr:i?e.backgroundColor:``,bgColor:r,bgImage:a,bgSize:e.backgroundSize||``,bgPos:e.backgroundPosition||``,bgRepeat:e.backgroundRepeat||``,blur:o,borderColor:v2(e)}},i=e instanceof HTMLElement&&e.isConnected,a=t instanceof HTMLElement&&t.isConnected;i&&(e.dataset.btuSampling=`1`),a&&(t.dataset.btuSampling=`1`);try{if(i){let t=getComputedStyle(e),i=r(t,`holder`);i&&n.push(i);let a=getComputedStyle(e,`::before`);if((!r2(a.content)||a.content===`""`||a.content===`''`)&&a.content!==`none`&&a.content!==`normal`){let e=r(a,`holderBefore`);e&&(e.borderColor||(e.borderColor=v2(t)),n.push(e))}}if(a){let e=r(getComputedStyle(t),`topBar`);e&&(e.bgImage||e.borderColor||e.bgColor&&e.bgColor.a>=.88)&&n.push(e)}}catch{}finally{i&&delete e.dataset.btuSampling,a&&delete t.dataset.btuSampling}return n[0]||null}function b2(){let e=M();return(e.skin||`theme`)===`theme`&&e.syncThemeChrome===!1}function x2(){return b2()?!0:!!document.body.dataset.shSkin}function S2(){return b2()||document.body.dataset.shSkin?!0:!!document.body.dataset.rdSkin}function C2(){document.body.classList.add(`st-read-theme-plugin`);for(let e of[z,B,s0,V])e&&e.classList.add(`st-shell-root`)}function w2(){let e=b2();document.body.classList.toggle(`st-chrome-lock-visual`,e);let t=x2(),n=S2();if(t&&g2(),n&&_2(),t&&n)return null;let r=y2();if(!r)return g2(),_2(),null;let i=r.bgImage?Cy(r.bgImage):null,a=r.bgColor&&r.bgColor.a>=.35?r.bgColor:i||r.bgColor,o=a?Sy(a)>.44:null,s=/url\(/i.test(r.bgImage)&&/repeat-x/i.test(r.bgRepeat);if(!t&&(L||R)){let e=[L,R].filter(Boolean),t=(t,n)=>{for(let r of e)n==null||n===``?r.style.removeProperty(t):r.style.setProperty(t,n)};for(let t of e)t.classList.add(`has-theme-surface`);if(r.bgColorStr?t(`--st-theme-rail-bg`,r.bgColorStr):t(`--st-theme-rail-bg`,null),r.bgImage&&!s?(t(`--st-theme-rail-bg-image`,r.bgImage),t(`--st-theme-rail-bg-size`,r.bgSize||`cover`),t(`--st-theme-rail-bg-pos`,r.bgPos||`center`),t(`--st-theme-rail-bg-repeat`,r.bgRepeat||`no-repeat`)):(t(`--st-theme-rail-bg-image`,`none`),t(`--st-theme-rail-bg-size`,null),t(`--st-theme-rail-bg-pos`,null),t(`--st-theme-rail-bg-repeat`,null)),s&&r.bgImage?(t(`--st-theme-rail-mob-bg-image`,r.bgImage),t(`--st-theme-rail-mob-bg-size`,r.bgSize||`auto 100%`),t(`--st-theme-rail-mob-bg-pos`,r.bgPos||`left center`),t(`--st-theme-rail-mob-bg-repeat`,r.bgRepeat||`repeat-x`)):(t(`--st-theme-rail-mob-bg-image`,null),t(`--st-theme-rail-mob-bg-size`,null),t(`--st-theme-rail-mob-bg-pos`,null),t(`--st-theme-rail-mob-bg-repeat`,null)),t(`--st-theme-rail-blur`,r.blur||null),t(`--st-theme-rail-border`,r.borderColor||null),o===!0)t(`--st-theme-rail-fg`,`rgba(28, 36, 48, 0.94)`),t(`--st-theme-rail-fg2`,`rgba(46, 56, 72, 0.78)`),t(`--st-theme-rail-hover`,`rgba(20, 32, 48, 0.08)`),t(`--st-theme-rail-active-bg`,`rgba(255, 255, 255, 0.68)`),t(`--st-theme-rail-active-fg`,`var(--sh-accent-fg)`),t(`--st-theme-rail-line`,`rgba(28, 36, 48, 0.14)`);else if(o===!1)t(`--st-theme-rail-fg`,`rgba(248, 246, 242, 0.95)`),t(`--st-theme-rail-fg2`,`rgba(242, 238, 230, 0.80)`),t(`--st-theme-rail-hover`,`rgba(255, 255, 255, 0.12)`),t(`--st-theme-rail-active-bg`,`rgba(255, 255, 255, 0.18)`),t(`--st-theme-rail-active-fg`,`#ffffff`),t(`--st-theme-rail-line`,`rgba(255, 255, 255, 0.16)`);else for(let e of[`--st-theme-rail-fg`,`--st-theme-rail-fg2`,`--st-theme-rail-hover`,`--st-theme-rail-active-bg`,`--st-theme-rail-active-fg`,`--st-theme-rail-line`])t(e,null)}if(!n&&(z||B||s0||V)){let e=[z,B,s0,V].filter(Boolean);for(let t of e)t.classList.add(`has-theme-surface`);let t=(t,n)=>{for(let r of e)n==null||n===``?r.style.removeProperty(t):r.style.setProperty(t,n)},n=null;if(r.bgColor){let e=r.bgImage?r.bgColor.a:Math.max(.84,r.bgColor.a);n=e>=.995?`rgb(${r.bgColor.r}, ${r.bgColor.g}, ${r.bgColor.b})`:`rgba(${r.bgColor.r}, ${r.bgColor.g}, ${r.bgColor.b}, ${e.toFixed(2)})`}t(`--st-theme-rr-bg`,n),r.bgImage&&!s?(t(`--st-theme-rr-bg-image`,r.bgImage),t(`--st-theme-rr-bg-size`,r.bgSize||`cover`),t(`--st-theme-rr-bg-pos`,r.bgPos||`center`),t(`--st-theme-rr-bg-repeat`,r.bgRepeat||`no-repeat`)):(t(`--st-theme-rr-bg-image`,`none`),t(`--st-theme-rr-bg-size`,null),t(`--st-theme-rr-bg-pos`,null),t(`--st-theme-rr-bg-repeat`,null)),s&&r.bgImage?(t(`--st-theme-rr-horiz-bg-image`,r.bgImage),t(`--st-theme-rr-horiz-bg-size`,r.bgSize||`auto 100%`),t(`--st-theme-rr-horiz-bg-pos`,r.bgPos||`left center`),t(`--st-theme-rr-horiz-bg-repeat`,r.bgRepeat||`repeat-x`)):(t(`--st-theme-rr-horiz-bg-image`,null),t(`--st-theme-rr-horiz-bg-size`,null),t(`--st-theme-rr-horiz-bg-pos`,null),t(`--st-theme-rr-horiz-bg-repeat`,null)),t(`--st-theme-rr-blur`,r.blur||null);let i=r.borderColor||null;if(i&&a){let e=xy(i);(!e||e.a<.18||Math.abs(Sy(e)-Sy(a))<.12)&&(i=null)}if(i||(o===!0?i=`rgba(28, 36, 48, 0.22)`:o===!1&&(i=`rgba(255, 255, 255, 0.24)`)),t(`--st-theme-rr-border`,i),o===!0)t(`--st-theme-rr-shadow`,`0 4px 16px rgba(15, 23, 42, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.65)`),t(`--st-theme-rr-fg`,`rgba(34, 44, 60, 0.84)`),t(`--st-theme-rr-fg-strong`,`rgba(20, 28, 40, 0.96)`),t(`--st-theme-rr-hover`,`rgba(20, 32, 48, 0.09)`),t(`--st-theme-rr-active-bg`,`rgba(255, 255, 255, 0.68)`),t(`--st-theme-rr-active-fg`,`var(--rd-accent)`),t(`--st-theme-rr-line`,`rgba(28, 36, 48, 0.16)`);else if(o===!1)t(`--st-theme-rr-shadow`,`0 4px 18px rgba(0, 0, 0, 0.52), inset 0 0 0 1px rgba(255, 255, 255, 0.10)`),t(`--st-theme-rr-fg`,`rgba(244, 240, 234, 0.88)`),t(`--st-theme-rr-fg-strong`,`rgba(255, 253, 250, 0.98)`),t(`--st-theme-rr-hover`,`rgba(255, 255, 255, 0.14)`),t(`--st-theme-rr-active-bg`,`rgba(255, 255, 255, 0.20)`),t(`--st-theme-rr-active-fg`,`#ffffff`),t(`--st-theme-rr-line`,`rgba(255, 255, 255, 0.18)`);else for(let e of[`--st-theme-rr-shadow`,`--st-theme-rr-fg`,`--st-theme-rr-fg-strong`,`--st-theme-rr-hover`,`--st-theme-rr-active-bg`,`--st-theme-rr-active-fg`,`--st-theme-rr-line`])t(e,null)}return{repColor:a,isLightSurface:o}}function T2(e){delete e.dataset.btuIconKind,delete e.dataset.btuIconFix,delete e.dataset.btuIconSize,delete e.dataset.btuIconMaskBg;for(let t of hy)e.style.removeProperty(t)}function E2(e,t=null){let n=e.backgroundImage&&e.backgroundImage!==`none`?e.backgroundImage:``,r=(e.maskImage&&e.maskImage!==`none`?e.maskImage:``)||(e.webkitMaskImage&&e.webkitMaskImage!==`none`?e.webkitMaskImage:``),i=[...wy(n),...wy(r)],a=/data:|gradient\(/i.test(n)||/data:|gradient\(/i.test(r);if(i.length>0&&!a&&i.map(e=>Ty(e)).every(e=>e===`error`))return null;let o=String(e.backgroundPosition||``).trim(),s=!!o&&o!==`0% 0%`&&o!==`50% 50%`&&o!==`center`&&o!==`center center`&&o!==`0px 0px`,c=String(e.backgroundSize||``).trim(),l=s?c||`contain`:c===`cover`||c===`contain`?c:n&&!/url\(/i.test(n)?`100% 100%`:`contain`,u=``;if(r){let n=xy(e.backgroundColor);if(n&&n.a>=.08)u=e.backgroundColor;else{let n=e.color||t?.color||``,r=xy(n);u=r&&r.a>=.08?n:`currentColor`}}return{bgImage:n,bgSize:l,bgPos:s?o:`center`,bgRepeat:s&&e.backgroundRepeat||`no-repeat`,bgColor:u,maskImage:r,filter:e.filter&&e.filter!==`none`?e.filter:``,borderRadius:e.borderRadius&&e.borderRadius!==`0px`?e.borderRadius:``}}function e4(e,t=null){let n=e.closest(`.drawer-toggle`),r=n?.closest(`.drawer`),i=new Set([n?.dataset?.btuLabel,n?.dataset?.btuLabelFull].map(e=>String(e||``).trim()).filter(Boolean)),a=[];n&&(a.push({el:n,pseudo:`::before`,checkLabel:!1}),a.push({el:n,pseudo:`::after`,checkLabel:!0})),r&&(a.push({el:r,pseudo:`::before`,checkLabel:!1}),a.push({el:r,pseudo:`::after`,checkLabel:!1}));for(let e of a){let r;try{r=getComputedStyle(e.el,e.pseudo)}catch{continue}if(c2(r,!0)){let e=E2(r,n?getComputedStyle(n):null);if(e)return{kind:`host-graphic`,graphic:e}}else if(l2(r,!0)){let n=t2(r.content);if(!n||e.checkLabel&&i.has(n.trim()))continue;let a=Number.parseFloat(r.fontSize);if(Number.isFinite(a)&&a<6)continue;let o=xy(r.color),s=``;return o&&o.a>=.25&&(t?.repColor&&Math.abs(Sy(o)-Sy(t.repColor))<.14||(s=r.color)),{kind:`host-glyph`,glyph:{content:n2(r.content),text:n,fontFamily:r.fontFamily||``,fontWeight:r.fontWeight||`400`,fontStyle:r.fontStyle||`normal`,color:s,textShadow:r.textShadow&&r.textShadow!==`none`?r.textShadow:``}}}}return null}function t4(e=null){let t=document.getElementById(`top-settings-holder`);if(!t||!t.isConnected)return;let n=!!(L&&L.contains(t)),r=!!(B&&B.contains(t));if(!n&&!r)return;let i=n?x2():S2(),a=[...t.querySelectorAll(`:scope > .drawer > .drawer-toggle > .drawer-icon`)].filter(d);if(a.length===0)return;let o=a.map(e=>({icon:e,hasChildVisual:e.children.length>0||String(e.textContent||``).trim().length>0}));if(i){let e=o.map(e=>e.hasChildVisual?null:h2(e.icon));for(let t=0;t<o.length;t++){let{icon:n,hasChildVisual:r}=o[t];if(T2(n),r)n.dataset.btuIconKind=`child`;else{let r=e[t];n.dataset.btuIconKind=`glyph`,n.style.setProperty(`--btu-fallback-glyph`,r.glyph),n.style.setProperty(`--btu-fallback-font`,r.fontFamily),n.style.setProperty(`--btu-fallback-weight`,r.fontWeight),n.dataset.btuIconFix=`restore-glyph`}}return}for(let{icon:e,hasChildVisual:t}of o)T2(e),t&&(e.dataset.btuIconKind=`child`);let s=[],c=[];for(let{icon:t,hasChildVisual:n}of o){if(n)continue;let r,i,a;try{r=getComputedStyle(t),i=getComputedStyle(t,`::before`),a=getComputedStyle(t,`::after`)}catch{continue}let o=c2(i,!0),l=c2(a,!0),u=c2(r,!1);if(o||l||u){let e=[o?i:null,l?a:null,u?r:null].filter(Boolean),n=[],c=!1;for(let t of e){let e=t.backgroundImage||``,r=t.maskImage||t.webkitMaskImage||``;for(let t of[...wy(e),...wy(r)])n.includes(t)||n.push(t);(/data:|gradient\(/i.test(e)||/data:|gradient\(/i.test(r))&&(c=!0)}if(n.length>0&&!c&&n.map(e=>Ty(e)).every(e=>e===`error`)){s.push({icon:t,kind:`glyph`,fix:`restore-glyph`,needGlyph:!0});continue}let d=``,f=``;if(o){if(d2(i)&&(d=`before`),u2(i)){let e=xy(i.backgroundColor);(!e||e.a<.08)&&(f=`before`)}}else if(l){if(d2(a)&&(d=`after`),u2(a)){let e=xy(a.backgroundColor);(!e||e.a<.08)&&(f=`after`)}}else if(u&&u2(r)){let e=xy(r.backgroundColor);(!e||e.a<.08)&&(f=`el`)}s.push({icon:t,kind:`graphic`,fixSizeTarget:d,fixMaskBgTarget:f});continue}let d=l2(i,!0),f=l2(a,!0);if(!d&&!f){c.push(t);continue}let p=d?i:a;if(p2(t2(p.content))&&!f2(p.fontFamily)){s.push({icon:t,kind:`glyph`,fix:`restore-glyph`,needGlyph:!0});continue}let m=xy(p.color),h=Number.parseFloat(p.fontSize),g=!m||m.a<.08,_=Number.isFinite(h)&&h<6,v=!1;!g&&e?.repColor&&m&&Math.abs(Sy(m)-Sy(e.repColor))<.14&&(v=!0),s.push({icon:t,kind:`glyph`,fix:g||_||v?`restore-color`:``,needGlyph:!1})}if(c.length>0){t.dataset.btuIconSampling=`1`;try{for(let t of c){let n=e4(t,e);n?.kind===`host-glyph`?s.push({icon:t,kind:`glyph`,fix:`host-glyph`,hostGlyph:n.glyph}):n?.kind===`host-graphic`?s.push({icon:t,kind:`graphic`,fix:`host-graphic`,hostGraphic:n.graphic}):s.push({icon:t,kind:`glyph`,fix:`restore-glyph`,needGlyph:!0})}}finally{delete t.dataset.btuIconSampling}}for(let e of s)e.needGlyph&&(e.faInfo=h2(e.icon));for(let e of s){let{icon:t}=e;if(t.dataset.btuIconKind=e.kind,e.needGlyph&&e.faInfo&&(t.style.setProperty(`--btu-fallback-glyph`,e.faInfo.glyph),t.style.setProperty(`--btu-fallback-font`,e.faInfo.fontFamily),t.style.setProperty(`--btu-fallback-weight`,e.faInfo.fontWeight)),e.hostGlyph&&(t.style.setProperty(`--btu-host-glyph`,e.hostGlyph.content),e.hostGlyph.fontFamily&&t.style.setProperty(`--btu-host-font`,e.hostGlyph.fontFamily),e.hostGlyph.fontWeight&&t.style.setProperty(`--btu-host-weight`,e.hostGlyph.fontWeight),e.hostGlyph.fontStyle&&t.style.setProperty(`--btu-host-style`,e.hostGlyph.fontStyle),e.hostGlyph.color&&t.style.setProperty(`--btu-host-color`,e.hostGlyph.color),e.hostGlyph.textShadow&&t.style.setProperty(`--btu-host-shadow`,e.hostGlyph.textShadow)),e.hostGraphic){let n=e.hostGraphic;n.bgImage&&(t.style.setProperty(`--btu-host-bg-image`,n.bgImage),t.style.setProperty(`--btu-host-bg-size`,n.bgSize),t.style.setProperty(`--btu-host-bg-pos`,n.bgPos),t.style.setProperty(`--btu-host-bg-repeat`,n.bgRepeat)),n.maskImage&&(t.style.setProperty(`--btu-host-mask-image`,n.maskImage),t.style.setProperty(`--btu-host-bg-color`,n.bgColor||`currentColor`)),n.filter&&t.style.setProperty(`--btu-host-filter`,n.filter),n.borderRadius&&t.style.setProperty(`--btu-host-radius`,n.borderRadius)}e.fix&&(t.dataset.btuIconFix=e.fix),e.fixSizeTarget&&(t.dataset.btuIconSize=e.fixSizeTarget),e.fixMaskBgTarget&&(t.dataset.btuIconMaskBg=e.fixMaskBgTarget)}}function n4(e){if(!d(e))return null;let t=e.querySelector(`:scope > .drawer-toggle > .drawer-icon`),n,r,i;if(!d(t)||t.dataset.btuIconFix===`restore-glyph`)return null;if(t.children.length>0)return{kind:`child`,sourceIcon:t};try{n=getComputedStyle(t),r=getComputedStyle(t,`::before`),i=getComputedStyle(t,`::after`)}catch{return null}let a=c2(r,!0)?r:c2(i,!0)?i:c2(n,!1)?n:null;if(a){let e=E2(a,n);return e?{kind:`graphic`,...e}:null}let o=l2(r,!0)?r:l2(i,!0)?i:null;if(o){let e=t2(o.content);if((t.dataset.btuIconFix===`host-glyph`||e&&!p2(e)&&!f2(o.fontFamily))&&e){let t=xy(o.color);return{kind:`custom-glyph`,text:e,fontFamily:o.fontFamily||``,fontWeight:o.fontWeight||`400`,fontStyle:o.fontStyle||`normal`,color:t&&t.a>=.2?o.color:``,textShadow:o.textShadow&&o.textShadow!==`none`?o.textShadow:``}}if(t.dataset.btuIconFix!==`restore-color`){let e=xy(o.color);if(e&&e.a>=.2)return{kind:`glyph`,color:o.color,textShadow:o.textShadow&&o.textShadow!==`none`?o.textShadow:``}}}return null}function r4(e){if(!d(e))return;e.classList.remove(`has-synced-graphic`),e.querySelectorAll(`:scope > .st-synced-theme-ico`).forEach(e=>e.remove());let t=e.querySelector(`:scope > i`);d(t)&&(t.hidden=!1,t.style.removeProperty(`color`),t.style.removeProperty(`text-shadow`))}function i4(e,t,{syncGlyphColor:n=!0,maskUseCurrentColor:r=!1}={}){if(!d(e))return!1;r4(e);let i=n4(t);if(!i)return!1;let a=e.querySelector(`:scope > i`);if(i.kind===`child`){let t=document.createElement(`span`);t.className=`st-synced-theme-ico is-child`,t.setAttribute(`aria-hidden`,`true`);for(let e of i.sourceIcon.children){let n=e.cloneNode(!0);n instanceof Element&&(n.removeAttribute(`id`),n.querySelectorAll(`[id]`).forEach(e=>e.removeAttribute(`id`))),t.appendChild(n)}return d(a)&&(a.hidden=!0),e.classList.add(`has-synced-graphic`),e.prepend(t),!0}if(i.kind===`graphic`){let t=document.createElement(`span`);return t.className=`st-synced-theme-ico`,t.setAttribute(`aria-hidden`,`true`),i.bgImage&&(t.style.backgroundImage=i.bgImage,t.style.backgroundSize=i.bgSize,t.style.backgroundPosition=i.bgPos,t.style.backgroundRepeat=i.bgRepeat),i.maskImage&&(t.style.maskImage=i.maskImage,t.style.webkitMaskImage=i.maskImage,t.style.maskSize=`contain`,t.style.webkitMaskSize=`contain`,t.style.maskPosition=`center`,t.style.webkitMaskPosition=`center`,t.style.maskRepeat=`no-repeat`,t.style.webkitMaskRepeat=`no-repeat`,t.style.backgroundColor=r?`currentColor`:i.bgColor||`currentColor`),i.filter&&(t.style.filter=i.filter),i.borderRadius&&(t.style.borderRadius=i.borderRadius),d(a)&&(a.hidden=!0),e.classList.add(`has-synced-graphic`),e.prepend(t),!0}if(i.kind===`custom-glyph`){let t=document.createElement(`span`);return t.className=`st-synced-theme-ico is-glyph`,t.setAttribute(`aria-hidden`,`true`),t.textContent=i.text,i.fontFamily&&(t.style.fontFamily=i.fontFamily),i.fontWeight&&(t.style.fontWeight=i.fontWeight),i.fontStyle&&(t.style.fontStyle=i.fontStyle),n&&i.color&&(t.style.color=i.color),i.textShadow&&(t.style.textShadow=i.textShadow),d(a)&&(a.hidden=!0),e.classList.add(`has-synced-graphic`),e.prepend(t),!0}return i.kind===`glyph`&&n&&d(a)?(i.color&&(a.style.color=i.color),i.textShadow&&(a.style.textShadow=i.textShadow),!0):!1}function a4(e){if(!e)return null;let t=document.getElementById(`top-settings-holder`);if(!t)return null;let n=e===`worldinfo`?`WI-SP-button`:e;if(!Cs.has(n))return null;let r=t.querySelector(`:scope > #${CSS.escape(n)}`);return d(r)?r:null}function o4(){if(!v0||!V)return;let e=S2();for(let t of V.querySelectorAll(`.st-rmore-tile[data-rmore-idx]`)){let n=t.querySelector(`.st-rmore-ico-wrap`);if(!d(n))continue;if(e){r4(n);continue}let r=y0[Number(t.dataset.rmoreIdx)];if(!r)continue;let i=r.kind===`3p`?r.drawer:a4(r.id);i?i4(n,i):r4(n)}}function s4(){let e=document.querySelector(`#st-workspace .st-ws-mrail`);if(!d(e))return;let t=S2();for(let n of e.querySelectorAll(`.st-ws-mbtn[data-ws-mod]`)){if(!d(n))continue;let e=n.dataset.wsMod;if(t){r4(n);continue}let r=a4(e);r?i4(n,r,{syncGlyphColor:!1,maskUseCurrentColor:!0}):r4(n)}}function c4(){s4()}function l4({refreshPalette:e=!1}={}){(L||B)&&(e&&ei(),t4(w2()),o4(),s4())}var u4=!1;function d4({refreshPalette:e=!1}={}){e&&(u4=!0),dv||(dv=requestAnimationFrame(()=>{dv=0;let e=u4;u4=!1,l4({refreshPalette:e})}))}function f4(){let e=document.getElementById(`custom-style`);e!==uv&&(cv?.disconnect(),cv=null,(uv=e instanceof HTMLElement?e:null)&&typeof MutationObserver==`function`&&(cv=new MutationObserver(()=>d4({refreshPalette:!0}))).observe(uv,{childList:!0,characterData:!0,subtree:!0}))}function p4(e){let t=e.target;t instanceof Element&&(t.id===`themes`||t.id===`customCSS`)&&(d4({refreshPalette:!0}),window.setTimeout(()=>d4({refreshPalette:!0}),140))}function m4(){if(h4(),document.addEventListener(`change`,p4,!0),typeof MutationObserver!=`function`)return;f4(),document.head&&(sv=new MutationObserver(e=>{let t=!1;for(let n of e){for(let e of[...n.addedNodes,...n.removedNodes])if(u(e)&&(e.id===`custom-style`||e.tagName===`STYLE`||e.tagName===`LINK`)){t=!0;break}if(t)break}t&&(f4(),d4({refreshPalette:!0}))})).observe(document.head,{childList:!0});let e=()=>{let e=document.body;return[e.dataset.shSkin||``,e.dataset.rdSkin||``,e.classList.contains(`no-blur`)?`1`:`0`,e.classList.contains(`st-shelf-open`)?`1`:`0`,e.classList.contains(`st-chrome-lock-visual`)?`1`:`0`].join(`|`)};fv=e(),(lv=new MutationObserver(t=>{let n=!1,r=!1;for(let i of t){if(i.target===document.documentElement){r=n=!0;break}if(i.target===document.body){let t=e();if(t!==fv){fv=t,r=n=!0;break}}}n&&d4({refreshPalette:r})})).observe(document.documentElement,{attributes:!0,attributeFilter:[`style`,`class`]}),lv.observe(document.body,{attributes:!0,attributeFilter:[`class`,`data-sh-skin`,`data-rd-skin`]})}function h4(){document.removeEventListener(`change`,p4,!0),sv?.disconnect(),sv=null,cv?.disconnect(),uv=cv=null,lv?.disconnect(),lv=null,u4=!1,dv&&(cancelAnimationFrame(dv),dv=0)}function g4(e){if(!d(e)||e.hidden||e.classList.contains(`displayNone`)||e.style.display===`none`||e.style.visibility===`hidden`)return!0;try{let t=getComputedStyle(e);if(t.display===`none`||t.visibility===`hidden`)return!0}catch{}return!1}function _4(e,t=null){if(!d(e))return!0;if(!d(t))return g4(e);let n=e;for(;d(n)&&n!==t;){if(g4(n))return!0;n=n.parentElement}return!1}function v4(e){if(!d(e))return!1;let t=String(e.id||``).toLowerCase();return t!==`tauritavern_extensions_menu_shortcuts`&&!!(t.startsWith(`tauritavern_`)||t.startsWith(`tt_shortcut_`)||t.startsWith(`tt-shortcut-`)||e.closest(`#tauritavern_extensions_menu_shortcuts`))}function y4(e,t){if(!d(e))return!0;let n=e.id||``;return t===`options`?!!p1.has(n):!!(g1.has(n)||e.closest(_1))}function b4(e){let t=`i, .fa-solid, .fa-regular, .fa-brands, .extensionsMenuExtensionButton`,n=[];e.matches(t)&&n.push(e);for(let r of e.querySelectorAll(t))d(r)&&!_4(r,e)&&n.push(r);for(let e of n){let t=[...e.classList].filter(e=>e.startsWith(`fa-`)||e===`fa`);if(t.length>0)return t.some(e=>e===`fa-solid`||e===`fa-regular`||e===`fa-brands`||e===`fa`)||t.unshift(`fa-solid`),t.join(` `)}return`fa-solid fa-puzzle-piece`}function x4(e){if(!d(e))return``;let t=``;for(let n of e.childNodes)if(n.nodeType===Node.TEXT_NODE)t+=n.nodeValue||``;else if(d(n)){if(d1.has(n.tagName)||g4(n))continue;t+=x4(n)}return t.replace(/\s+/g,` `).trim()}function S4(e,t){let n=[...e.querySelectorAll(v1)];if(n.length===0)return{hasAny:!1,visible:[]};let r=new Set(n),i=[];for(let a of n){if(!d(a))continue;let n=a.parentElement,o=!1;for(;n&&n!==e;){if(r.has(n)){o=!0;break}n=n.parentElement}o||_4(a,t)||i.push(a)}return{hasAny:!0,visible:i}}function C4(){let e=new Map,t=[],n=new Set,r=(r,i,a)=>{if(!d(r)||n.has(r)||r.classList.contains(`extension_container`)||_4(r,a))return;let o=x4(r)||String(r.getAttribute(`title`)||r.getAttribute(`aria-label`)||``).trim();if(o){if(v4(r)){n.add(r);let t=r.id||o;e.has(t)||e.set(t,{key:t,label:o,icon:b4(r),targetEl:r})}else y4(r,i)||(n.add(r),t.push({key:r.id||`${i}:${o}:${t.length}`,label:o,icon:b4(r),targetEl:r}))}},i=document.getElementById(`extensionsMenu`);if(d(i))for(let e of[...i.children]){if(!d(e)||y1.has(e.tagName)||m1.has(e.id)||g4(e))continue;if(e.classList.contains(`extension_container`)||h1.has(e.id)){let{visible:t}=S4(e,i);for(let e of t)r(e,`wand`,i);for(let t of[...e.children])d(t)&&!y1.has(t.tagName)&&(t.classList.contains(`extension_container`)||h1.has(t.id)||t.matches(v1)||t.querySelector(v1)||g4(t)||r(t,`wand`,i));continue}if(e.matches(v1)){r(e,`wand`,i);continue}let{hasAny:t,visible:n}=S4(e,i);if(t)for(let e of n)r(e,`wand`,i);else r(e,`wand`,i)}let a=document.querySelector(`#options > .options-content`)||document.getElementById(`options`);if(d(a)){for(let e of[...a.children])if(d(e)&&!y1.has(e.tagName)&&!g4(e)){if(e.matches(`${v1}, .interactable`))r(e,`options`,a);else{let{visible:t}=S4(e,a);for(let e of t)r(e,`options`,a)}}}let o=[];if(h()){let t=new Set;for(let n of b1){if(n.available&&!n.available())continue;let r=e.get(n.id);t.add(n.id),o.push({key:n.id,label:r?.label||n.label,icon:r?.icon||n.icon,targetEl:r?.targetEl||null,fallback:n.fallback})}for(let[n,r]of e.entries())t.has(n)||o.push(r)}return{tt:o,community:t}}function w4(){let e=document.getElementById(`top-settings-holder`);if(!e)return[];let t=[];for(let n of e.querySelectorAll(`:scope > .drawer`)){let e=n.id||``;if(e&&Cs.has(e))continue;let r=n.querySelector(`:scope > .drawer-toggle`);if(!d(r))continue;let i=r.querySelector(`.drawer-icon`),a=String(i?.getAttribute(`title`)||r.getAttribute(`title`)||i?.getAttribute(`aria-label`)||e||``).replace(/[\r\n].*$/,``).trim();if(!a)continue;let o=[...i?.classList??[]].filter(e=>e.startsWith(`fa-`)||e===`fa`).join(` `)||`fa-solid fa-puzzle-piece`;t.push({key:e||a,label:a,icon:o.includes(`fa-solid`)||o.includes(`fa-regular`)||o.includes(`fa-brands`)?o:`fa-solid ${o}`,toggleEl:r,iconEl:i||r})}return t}function T4(){let{tt:e,community:t}=C4(),n=w4();return{tt:e.map(e=>({key:e.key,label:e.label,icon:e.icon,source:`tt`})),community:t.map(e=>({key:e.key,label:e.label,icon:e.icon,source:`community`})),topbar:n.map(e=>({key:e.key,label:e.label,icon:e.icon,source:`topbar`}))}}function E4(e,t,n=``){if(e===`topbar`){let e=w4(),r=e.find(e=>e.key===t)||(n?e.find(e=>e.label===n):null);return r?(Td(),c3(!1),i3(),window.setTimeout(()=>{d(r.iconEl)&&r.iconEl.isConnected?r.iconEl.click():d(r.toggleEl)&&r.toggleEl.isConnected&&r.toggleEl.click()},20),!0):!1}let{tt:r,community:i}=C4(),a=e===`tt`?r:i,o=a.find(e=>e.key===t)||(n?a.find(e=>e.label===n):null);return o?(Td(),c3(!1),i3(),window.setTimeout(()=>{d(o.targetEl)&&o.targetEl.isConnected?o.targetEl.click():typeof o.fallback==`function`&&o.fallback().catch(e=>{dy(`执行快捷工具失败:`,o.label,e),globalThis.toastr?.error?.(`打开「${o.label}」失败：${e?.message??e}`)})},20),!0):!1}function e3(){E1&&(E1.hidden=!1)}function t3(){for(let e of iv)clearTimeout(e);iv=[]}function n3(){if(nv?.disconnect(),nv=null,rv.clear(),t3(),typeof MutationObserver!=`function`)return;let e=()=>{let e=document.getElementById(`extensionsMenu`),t=document.getElementById(`options`),n=[e,t].filter(e=>e instanceof HTMLElement);if(n.length>0){nv||(nv=new MutationObserver(()=>(av||(av=requestAnimationFrame(()=>{av=0,e3(),n0&&l3(n0)})),void 0)));for(let e of n)rv.has(e)||(nv.observe(e,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[`style`,`class`,`hidden`]}),rv.add(e));e3()}return!!(e&&t)};if(!e())for(let t of[800,2e3,4e3]){let n=window.setTimeout(()=>{L&&(e(),e3())},t);iv.push(n)}}async function r3(){if(i0)return;a0&&(clearTimeout(a0),a0=0),i0=!0;let e=!1;try{if(!(document.getElementById(`themes`)instanceof HTMLSelectElement)){let e=globalThis.__TAURITAVERN_PANEL_RUNTIME__,t=document.getElementById(`user-settings-block`),n=t?.dataset?.ttRuntimeSlotId;if(e&&t instanceof HTMLElement&&t.isConnected&&typeof n==`string`&&n)try{e.setVisible?.(n,!0),e.reconcile?.(),o0=n}catch(e){dy(`唤醒用户设置槽位失败:`,e)}}let t=null,n=null;try{let[e,r]=await Promise.all([a(()=>import(`/scripts/tauri/setting/setting-panel/settings-popup.js`),[],import.meta.url),a(()=>import(`/scripts/tauri/setting/setting-panel/popup-utils.js`),[],import.meta.url).catch(()=>null)]);if(typeof e?.openTauriTavernSettingsPopup!=`function`)throw Error(`未找到 TauriTavern 设置入口`);t=e.openTauriTavernSettingsPopup,typeof r?.runTaskOrPopup==`function`&&(n=r.runTaskOrPopup)}catch(t){let n=document.getElementById(`tauritavern_settings_button`);if(n instanceof HTMLElement&&n.isConnected){e=!0,o0=``,n.click();return}throw t}n?await n(()=>t()):await t()}finally{i0=!1,o0&&!e&&(a0=window.setTimeout(()=>{a0=0;let e=o0;if(o0=``,!e||i0)return;let t=document.getElementById(`user-settings-block`);if(t instanceof HTMLElement&&t.isConnected&&!(t.classList.contains(`openDrawer`)||t.classList.contains(`st-ws-hosted`))&&!document.querySelector(`dialog.tt-tauritavern-panel-popup[open]`))try{globalThis.__TAURITAVERN_PANEL_RUNTIME__?.setVisible?.(e,!1)}catch{}},600))}}function i3(){let e=!!n0;n0=null,r0=[],R&&(R.classList.remove(`is-open`),R.setAttribute(`aria-hidden`,`true`),R.innerHTML=``),T1?.classList.remove(`is-active`),E1?.classList.remove(`is-active`),e&&w3()}var G={hidden:!1,lastEl:null,lastScrollTop:0,dir:0,accum:0,suppressUntil:0};function a3(e,{suppressMs:t=0}={}){t>0&&(G.suppressUntil=Math.max(G.suppressUntil,performance.now()+t));let n=window.innerWidth<=768&&document.body.classList.contains(`st-shelf-open`)&&!L?.classList.contains(`is-mob-hub-open`)&&!n0,r=!!e&&n;G.hidden=r,L?.classList.toggle(`is-mob-rail-hidden`,r)}function o3(e=null,{suppressMs:t=180}={}){G.lastEl=e,G.lastScrollTop=Math.max(0,e?.scrollTop||0),G.dir=0,G.accum=0,a3(!1,{suppressMs:t})}function s3(e){if(!e||window.innerWidth>768||!document.body.classList.contains(`st-shelf-open`))return;if(L?.classList.contains(`is-mob-hub-open`)||n0){G.hidden&&a3(!1);return}let t=Math.max(0,e.scrollTop||0),n=Math.max(0,(e.scrollHeight||0)-(e.clientHeight||0));if(e!==G.lastEl){G.lastEl=e,G.lastScrollTop=t,G.dir=0,G.accum=0;return}if(performance.now()<G.suppressUntil){G.lastScrollTop=t,G.dir=0,G.accum=0;return}let r=t-G.lastScrollTop;if(G.lastScrollTop=t,Math.abs(r)<.5)return;if(t<=12||n>60&&n-t<=18){G.dir=0,G.accum=0,G.hidden&&a3(!1);return}let i=r>0?1:-1;i!==G.dir&&(G.dir=i,G.accum=0),G.accum+=Math.abs(r),i>0?!G.hidden&&t>=28&&G.accum>=22&&(G.accum=0,a3(!0)):!(n-t<=6)&&G.hidden&&G.accum>=14&&(G.accum=0,a3(!1))}function c3(e){if(!L)return;let t=!!e,n=L.classList.contains(`is-mob-hub-open`)!==t;t&&(i3(),a3(!1),f3()),L.classList.toggle(`is-mob-hub-open`,t),n&&w3(),t&&d4()}function l3(e){if(!R)return;let{tt:t,community:n}=C4(),r=e===`tt`?t:n;r0=r;let i=e===`tt`?`TauriTavern 工具`:`扩展快捷菜单`,a=e===`community`?`<div class="st-rm-mgr-bar">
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
        </div>`,u3(e)}function u3(e){if(!R)return;let t=e===`tt`?T1:E1,n=window.innerWidth||390,r=window.innerHeight||780,i=n<=768,a=t?t.getBoundingClientRect():null;R.style.removeProperty(`top`),R.style.removeProperty(`bottom`),R.style.removeProperty(`left`),R.style.removeProperty(`right`),R.style.removeProperty(`max-height`);let o=Math.min(260,n-16),s=i?Math.max(74,Math.round(r-(L?L.getBoundingClientRect().top:r-66)+8)):14,c=i?Math.min(Math.round(r*.64),420,Math.max(140,r-s-12)):Math.min(Math.round(r*.64),420,Math.max(140,r-24));R.style.maxHeight=`${c}px`;let l=R.getBoundingClientRect(),u=Math.max(184,Math.min(o,Math.ceil(l.width||216))),d=Math.min(c,Math.ceil(l.height||220));if(i){if(R.style.bottom=`${s}px`,a&&(a.width>0||a.height>0)){let e=a.left+a.width/2-u/2,t=Math.max(8,Math.min(n-u-8,Math.round(e)));R.style.left=`${t}px`}else R.style.right=`8px`}else{let e=parseFloat(getComputedStyle(document.body).getPropertyValue(`--st-rail-w`))||64,t=Math.max(8,Math.min(n-u-8,Math.round(e+8)));if(R.style.left=`${t}px`,a&&(a.width>0||a.height>0)){let e=Math.max(12,r-d-12),t=Math.round(r-a.bottom),n=Math.max(12,Math.min(e,t));R.style.bottom=`${n}px`}else R.style.bottom=`14px`}}function d3(e){n0===e?i3():(c3(!1),a3(!1),n0=e,w3(),R?.classList.add(`is-open`),R?.setAttribute(`aria-hidden`,`false`),l3(e))}function f3(){let e=document.getElementById(`top-settings-holder`);if(e)for(let t of e.querySelectorAll(`:scope > .drawer`)){let e=t.querySelector(`:scope > .drawer-toggle`);if(!d(e))continue;if(s1[t.id]){e.dataset.btuLabel=s1[t.id],e.dataset.btuLabelFull=c1[t.id]||s1[t.id];continue}let n=e.querySelector(`.drawer-icon`),r=String(n?.getAttribute(`title`)||e.getAttribute(`title`)||n?.getAttribute(`aria-label`)||t.id||`插件`).replace(/[\r\n].*$/,``).trim();e.dataset.btuLabel=r?r.slice(0,5):`插件`,e.dataset.btuLabelFull=r?r.slice(0,22):`扩展插件`}}function p3(e=M()){L&&(L.dataset.mobHubLayout=e.mobHubLayout===`list`?`list`:`grid`)}function m3(e){let t=e.target;l(t)&&(v0&&!V?.contains(t)&&!g0?.contains(t)&&(y3(),ly=performance.now()+360),n0&&(R?.contains(t)||T1?.contains(t)||E1?.contains(t)||i3()),L?.classList.contains(`is-mob-hub-open`)&&(L.contains(t)||c3(!1)))}function h3(e){let t=e.querySelector(`:scope > .drawer-toggle`),n=t?.querySelector(`.drawer-icon`),r=Cs.has(e.id),i=yt.get(e.id),a=i?.shortLabel||t?.dataset?.btuLabelFull||t?.dataset?.btuLabel||String(n?.getAttribute(`title`)||t?.getAttribute(`title`)||`扩展插件`).trim().slice(0,14)||`扩展插件`,o=i?.icon||`fa-solid fa-puzzle-piece`;if(!r&&n){let e=[...n.classList].filter(e=>e.startsWith(`fa`)&&e!==`drawer-icon`&&e!==`openIcon`&&e!==`closedIcon`&&e!==`redOverlayGlow`);e.length>0&&(o=e.join(` `))}return{isCore:r,label:a,iconClass:o}}function g3(e=M()){let t=St(e.readSetOrder),n=e.readSetFoldEnabled!==!1,r=new Set(n?Ct(e.readSetFolded):[]),i=e.showWorkspaceFavorites!==!1,a=new Map;t.forEach((e,t)=>a.set(e,(t+1)*10));let o=0,s=[];if(d0){let e=a.get(`favorites`)??10,t=i&&r.has(`favorites`);d0.style.setProperty(`--btu-read-order`,String(e)),d0.classList.toggle(`st-btu-folded`,t),d0.classList.remove(`is-visual-last`),i&&!t&&s.push({el:d0,order:e}),t&&(o+=1)}if(f0){let e=a.get(`st-ui-settings`)??70,t=r.has(`st-ui-settings`);f0.style.setProperty(`--btu-read-order`,String(e)),f0.classList.toggle(`st-btu-folded`,t),f0.classList.remove(`is-visual-last`),t||s.push({el:f0,order:e}),t&&(o+=1)}let c=document.getElementById(`top-settings-holder`),l=0;if(c){for(let e of c.querySelectorAll(`:scope > .drawer`))if(d(e)){if(e.classList.remove(`is-visual-last`),Cs.has(e.id)){let t=a.get(e.id)??200,n=r.has(e.id);e.style.setProperty(`--btu-read-order`,String(t)),e.classList.toggle(`st-btu-folded`,n),e.classList.remove(`st-btu-3p`),n||s.push({el:e,order:t}),n&&(o+=1)}else{l+=1;let t=500+l*10,r=n;e.style.setProperty(`--btu-read-order`,String(t)),e.classList.add(`st-btu-3p`),e.classList.toggle(`st-btu-folded`,r),r||s.push({el:e,order:t}),r&&(o+=1)}}}s.length>0&&(s.sort((e,t)=>e.order-t.order),s[s.length-1].el.classList.add(`is-visual-last`)),g0&&(g0.hidden=!(H||o>0)),_0&&(_0.hidden=!H||s.length===0),v3(e),v0&&x3()}function _3(e=M(),t=window.innerWidth||390){return t<=768?!!e.mobReadSettingsExpanded:e.pcReadSettingsExpanded!==!1}function v3(e=M(),{scrollReveal:t=!1}={}){if(!B)return;if(!H){B.classList.remove(`is-set-collapsed`);return}let n=_3(e);if(B.classList.toggle(`is-set-collapsed`,!n),_0){let e=n?`收起设置项`:`展开设置项`;_0.title=e,_0.setAttribute(`aria-label`,e),_0.setAttribute(`aria-expanded`,n?`true`:`false`)}!n&&c0?c0.scrollLeft=0:t&&n&&c0&&window.innerWidth<=768&&requestAnimationFrame(()=>{if(!c0)return;let e=c0.querySelector(`.st-rr-group-sep`);if(d(e)&&c0.scrollWidth>c0.clientWidth+4){let t=Math.max(0,e.offsetLeft-52);c0.scrollTo({left:t,behavior:`smooth`})}})}function y3(){v0=!1,y0=[],V&&(V.classList.remove(`is-open`),V.setAttribute(`aria-hidden`,`true`),V.innerHTML=``),g0?.classList.remove(`is-active`),B?.classList.remove(`is-more-open`),T6()}function b3(){if(!V||!g0)return;let e=window.innerWidth||390,t=window.innerHeight||780,n=e<=768,r=g0.getBoundingClientRect(),i=H?B?.querySelector(`.st-rr-panel`)?.getBoundingClientRect():null;V.style.removeProperty(`top`),V.style.removeProperty(`bottom`),V.style.removeProperty(`left`),V.style.removeProperty(`right`),V.style.removeProperty(`max-height`);let a=n?Math.min(e-16,380):Math.min(348,e-16),o=Math.min(Math.round(t*.72),520,Math.max(160,t-20));V.style.width=`${a}px`,V.style.maxHeight=`${o}px`;let s=Math.min(o,Math.ceil(V.getBoundingClientRect().height||260));if(H){let c=Math.max(8,Math.round((i?.bottom||r.bottom)+6)),l=Math.max(140,t-c-10),u=Math.min(o,l),d=Math.max(8,Math.min(t-Math.min(s,u)-10,c)),f;V.style.top=`${d}px`,V.style.maxHeight=`${u}px`,f=n?Math.max(8,Math.round((e-a)/2)):r.left+a<=e-12?Math.max(10,Math.round(r.left)):Math.max(10,Math.min(e-a-10,Math.round(r.right-a))),V.style.left=`${f}px`;return}let c=r.left>e/2?Math.round(r.left-a-8):Math.round(r.right+8);(c<8||c+a>e-8)&&(c=Math.max(8,Math.min(e-a-8,Math.round(r.right-a)))),V.style.left=`${c}px`;let l=r.top>t*.52?Math.round(r.bottom-s):Math.round(r.top),u=Math.max(10,Math.min(t-s-12,l));V.style.top=`${u}px`}function x3(){if(!V)return;let e=M(),t=St(e.readSetOrder),n=e.readSetFoldEnabled!==!1,r=new Set(n?Ct(e.readSetFolded):[]),i=e.showWorkspaceFavorites!==!1,a=tf(),o=[],s=[];for(let e of t){if(e===`favorites`&&!i)continue;let t=yt.get(e);if(!t)continue;let n=r.has(e),c=e===`favorites`&&a===`st-ws-favorites`||e===`WI-SP-button`&&(a===`worldinfo`||a===`WI-SP-button`)||e===a,l={kind:`core`,id:e,label:t.shortLabel,fullLabel:t.label,icon:t.icon,isActive:c,isFolded:n};n?s.push(l):o.push(l)}let l=[],u=document.getElementById(`top-settings-holder`);if(u)for(let e of u.querySelectorAll(`:scope > .drawer`)){if(!d(e)||Cs.has(e.id))continue;let t=h3(e);l.push({kind:`3p`,drawer:e,label:t.label,fullLabel:t.label,icon:t.iconClass,isActive:!!e.querySelector(`:scope > .drawer-content.openDrawer`),isFolded:n})}y0=[...o,...s,...l];let f=(e,t)=>`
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
        </div>`,b3(),o4()}function S3(){v0?y3():(T3(),v0=!0,w6(),g0?.classList.add(`is-active`),B?.classList.add(`is-more-open`),V?.classList.add(`is-open`),V?.setAttribute(`aria-hidden`,`false`),x3())}function C3(e=oc()){let t=M().showWorkspaceFavorites!==!1;if(S1){S1.hidden=!t;let n=S1.querySelector(`.st-rail-fav-cnt`);n&&(n.textContent=e>0?String(e):``,n.hidden=e<=0)}d0&&(d0.hidden=!t)}function w3(e=tf()){let t=document.body.classList.contains(`st-shelf-open`),n=!!L?.classList.contains(`is-mob-hub-open`),r=!!(n0||n);if(C1&&C1.classList.toggle(`is-active`,t&&!e&&!r),S1&&S1.classList.toggle(`is-active`,e===`st-ws-favorites`&&!r),d0&&d0.classList.toggle(`is-active`,e===Ss),e0&&e0.classList.toggle(`is-active`,e===`st-ui-settings`&&!r),f0&&f0.classList.toggle(`is-active`,e===`st-ui-settings`),w1){let t=!!(e&&e!==`st-ui-settings`);w1.classList.toggle(`has-active-mod`,t),w1.classList.toggle(`is-active`,n||t&&!n0)}T1?.classList.toggle(`is-active`,n0===`tt`),E1?.classList.toggle(`is-active`,n0===`community`),a3(!1);let i=document.getElementById(`top-settings-holder`);if(i){for(let t of i.querySelectorAll(`:scope > .drawer`)){if(!Cs.has(t.id))continue;let n=t.querySelector(`:scope > .drawer-toggle .drawer-icon`);if(!n)continue;let r=t.id===`WI-SP-button`&&(e===`worldinfo`||e===`WI-SP-button`)||t.id===e;n.classList.toggle(`openIcon`,r),n.classList.toggle(`closedIcon`,!r)}d4()}}function T3(){let e=document.getElementById(`top-settings-holder`);if(!e)return!1;let t=!1;for(let n of e.querySelectorAll(`:scope > .drawer`)){if(Cs.has(n.id))continue;let e=n.querySelector(`:scope > .drawer-content.openDrawer`);d(e)&&(e.classList.remove(`openDrawer`),e.classList.add(`closedDrawer`),e.style.removeProperty(`display`),t=!0);let r=n.querySelector(`:scope > .drawer-toggle .drawer-icon.openIcon`);r&&(r.classList.remove(`openIcon`),r.classList.add(`closedIcon`))}return t}function E3(){Td()}function e6(e){if(!d(e)||!e.isConnected)return!1;try{let t=getComputedStyle(e);if(t.display===`none`||t.visibility===`hidden`)return!1;let n=e.getBoundingClientRect();return n.width>0&&n.height>0}catch{return!1}}function t6(e){for(let t of e.querySelectorAll(`button[aria-label*="close" i], button[aria-label*="关闭"], [title*="关闭"], [title*="close" i], [data-action="close"], [data-dismiss="modal"], .modal-close, .popup-close, .dialog-close, .close-btn, .close-button, button[class*="close" i]`))if(d(t)&&e6(t))return t;for(let t of e.querySelectorAll(`.fa-xmark, .fa-times, .fa-close`)){let n=t.closest(`button, [role="button"], .menu_button, span, div`);if(d(n)&&n!==e&&e6(n)){let e=n.getBoundingClientRect();if(e.width<=64&&e.height<=64)return n}}return null}function n6(e){if(!d(e)||typeof MutationObserver!=`function`)return;f1.get(e)?.disconnect();let t=new MutationObserver(()=>{e.isConnected?(e.style.display===`none`&&e.style.removeProperty(`display`),t.disconnect(),f1.delete(e)):(t.disconnect(),f1.delete(e))});t.observe(e,{attributes:!0,attributeFilter:[`class`]}),f1.set(e,t)}var r6=[[`dialogue_popup`,`dialogue_popup_cancel`],[`select_chat_popup`,`select_chat_cross`],[`character_popup`,`character_cross`],[`logprobsViewer`,`logprobsViewerClose`]],i6=[`shadow_popup`,`shadow_select_chat_popup`,`shadow_character_popup`,`options`,`extensionsMenu`,`character_context_menu`],a6=new Set([...r6.map(([e])=>e),...i6]);function o6(e){return d(e)?`${e.id?`${e.id}:`:``}${String(e.textContent||``).trim().slice(0,64)}`:``}function s6(){let e=window.innerWidth||1,t=window.innerHeight||1,n=[document.body,document.getElementById(`sheld`)].filter(Boolean),r=[];for(let i of n)for(let n of[...i.children]){if(!d(n)||d1.has(n.tagName)||l1.has(n.id)||u1.has(n.id)||n.dataset.btuFloatManaged===`1`)continue;let i;try{i=getComputedStyle(n)}catch{continue}if(i.display===`none`||i.visibility===`hidden`||i.pointerEvents===`none`)continue;let a=n.getBoundingClientRect();if(a.width<20||a.height<20)continue;let o=a.width>=e*.72&&a.height>=t*.72;if(!(i.position===`fixed`||i.position===`absolute`&&o))continue;let s=`${n.id||``} ${typeof n.className==`string`?n.className:``}`,c=n.getAttribute(`role`)===`dialog`||n.getAttribute(`aria-modal`)===`true`||/(modal|backdrop|overlay|popup|dialog|mask|lightbox|settings[-_]?panel|drawer)/i.test(s)&&a.width>=200&&a.height>=150;(o||c)&&r.push({el:n,coversViewport:o})}return r}function c6(){let e=new Map;for(let t of document.querySelectorAll(`dialog[open]`))d(t)&&!l1.has(t.id)&&e.set(t,o6(t));for(let t of a6){let n=document.getElementById(t);d(n)&&e6(n)&&e.set(n,o6(n))}for(let t of document.querySelectorAll(`#movingDivs .floating_panel_close`)){if(!d(t)||!e6(t))continue;let n=t.closest(`#movingDivs > *`)||t;d(n)&&!e.has(n)&&e.set(n,o6(n))}for(let{el:t}of s6())e.has(t)||e.set(t,o6(t));return e}function l6({onlySnapshots:e=null}={}){let t=e instanceof Map,n=t?null:c6(),r=n=>t?!d(n)||!e.has(n)?!1:!a6.has(n.id)||e.get(n)===o6(n):!0;c3(!1),i3(),T3();for(let e of[...document.querySelectorAll(`dialog[open]`)])if(!l1.has(e.id)&&r(e))try{let t=e.querySelector(`.popup-button-close, .popup-button-cancel`);d(t)&&e6(t)?t.click():typeof e.close==`function`&&e.close()}catch{}for(let[e,t]of r6){let n=document.getElementById(e);if(n&&e6(n)&&r(n)){let e=document.getElementById(t);if(d(e)&&e6(e))try{e.click()}catch{}}}for(let e of i6){let t=document.getElementById(e);t&&e6(t)&&r(t)&&(t.style.display=`none`)}for(let e of[...document.querySelectorAll(`#movingDivs .floating_panel_close`)])if(d(e)&&e6(e)&&r(e.closest(`#movingDivs > *`)||e))try{e.click()}catch{}let i=s6().filter(({el:e})=>r(e));if(i.length>0)try{document.dispatchEvent(new KeyboardEvent(`keydown`,{key:`Escape`,code:`Escape`,keyCode:27,bubbles:!0,cancelable:!0}))}catch{}for(let{el:e,coversViewport:t}of i){if(!e6(e))continue;let n=t6(e);if(n)try{n.click()}catch{}if(e6(e))try{e.dispatchEvent(new KeyboardEvent(`keydown`,{key:`Escape`,code:`Escape`,keyCode:27,bubbles:!0,cancelable:!0}))}catch{}if(e6(e)&&t)try{e.dispatchEvent(new MouseEvent(`click`,{bubbles:!0,cancelable:!0}))}catch{}e6(e)&&(e.classList.remove(`open`,`is-open`,`show`,`active`,`visible`,`modal-open`),e6(e)&&(e.style.display=`none`,n6(e)))}if(!(t&&([...document.querySelectorAll(`dialog[open]`)].some(t=>!l1.has(t.id)&&!e.has(t))||r6.some(([e])=>{let t=document.getElementById(e);return t&&e6(t)&&!r(t)})))){document.body.classList.remove(`modal-open`,`no-scroll`,`overflow-hidden`),document.body.style.overflow===`hidden`&&document.body.style.removeProperty(`overflow`),document.documentElement.style.overflow===`hidden`&&document.documentElement.style.removeProperty(`overflow`);let e=document.getElementById(`sheld`);e instanceof HTMLElement&&(e.hasAttribute(`inert`)&&e.removeAttribute(`inert`),e.style.pointerEvents===`none`&&e.style.removeProperty(`pointer-events`))}if(n){for(let e of[...n.keys()])a6.has(e.id)&&!e6(e)&&n.delete(e);return n}return null}function u6(){return v0?(y3(),!0):n0?(i3(),!0):L?.classList.contains(`is-mob-hub-open`)?(c3(!1),!0):!1}function d6(e=M(),t=window.innerWidth||390){let n=t>768,r=n?e.pcReadLayoutMode===`single`?`single`:`dual`:e.mobReadLayoutMode===`dual`?`dual`:`single`,i=n?e.pcReadAutoHide!==!1:e.mobReadAutoHide!==!1,a=n?e.pcReadScrollUpReveal!==!1:e.mobReadScrollUpReveal!==!1,o=n?e.pcReadIdleHideSec:e.mobReadIdleHideSec,s=Number.isFinite(Number(o))?Math.max(0,Math.round(Number(o))):5;return{isPcViewport:n,isSingle:r===`single`,pos:`reader`,autoHide:i,scrollUpReveal:a,idleHideSec:s}}function f6(e=M(),{compact:t=!1,isPcViewport:n=!1}={}){let r=d6(e,n?1024:390),i=[e.readSetFoldEnabled===!1?`0`:`1`,e.showWorkspaceFavorites===!1?`0`:`1`,(e.readSetOrder||[]).join(`,`),(e.readSetFolded||[]).join(`,`)].join(`/`);return r.isSingle?[n?`pc-single`:`mob-single`,r.pos,r.autoHide?`1`:`0`,r.scrollUpReveal?`1`:`0`,String(r.idleHideSec),e.readBlankTapMode||`single`,e.readExitTwoStep===!1?`0`:`1`,n?e.pcReadSettingsExpanded===!1?`0`:`1`:e.mobReadSettingsExpanded?`1`:`0`,i].join(`|`):t?n?[`pc-edge`,e.mobReadTabSide,e.mobReadTabOffset,e.pcReadNavDir,e.pcReadNavV,e.pcReadNavH,e.pcReadSetDir,e.pcReadSetV,e.pcReadSetH,i].join(`|`):[`mob`,e.mobReadTabSide,e.mobReadTabOffset,e.mobReadNavDir,e.mobReadNavV,e.mobReadNavH,e.mobReadSetDir,e.mobReadSetV,e.mobReadSetH,i].join(`|`):[`pc`,e.pcReadNavDir,e.pcReadNavV,e.pcReadNavH,e.pcReadSetDir,e.pcReadSetV,e.pcReadSetH,i].join(`|`)}function p6(e,t){let n=e&&e.width>=120?e.left:Math.round(t*.2),r=e&&e.width>=120?e.right:Math.round(t*.8),i=Math.max(120,r-n),a=document.getElementById(`send_form`)?.getBoundingClientRect?.(),o=a&&a.width>=Math.max(200,i*.6)&&a.left>=n-2&&a.right<=r+2;return{sheldLeft:n,sheldRight:r,barLeft:o?a.left:n,barRight:o?a.right:r}}function m6(e=null){let t;if(e)t=e;else{let e=Math.max(260,window.innerWidth||document.documentElement.clientWidth||390),n=Math.max(320,window.innerHeight||document.documentElement.clientHeight||780),r=0,i=0;if(z)try{let e=getComputedStyle(z),t=Number.parseFloat(e.scrollMarginTop),n=Number.parseFloat(e.scrollMarginBottom);Number.isFinite(t)&&(r=Math.max(0,t)),Number.isFinite(n)&&(i=Math.max(0,n))}catch{}let a=document.getElementById(`form_sheld`)?.getBoundingClientRect(),o=a&&a.height>0&&a.top>120?a.top:n-i,{sheldLeft:s,sheldRight:c,barLeft:l,barRight:u}=p6(document.getElementById(`sheld`)?.getBoundingClientRect(),e);t={width:e,height:n,topInset:r,bottomInset:i,formTop:o,sheldLeft:s,sheldRight:c,barLeft:l,barRight:u}}let n=document.getElementById(`top-settings-holder`),r=n?[...n.querySelectorAll(`:scope > .drawer`)].filter(e=>!e.classList.contains(`st-btu-folded`)).length:6,i=(d0&&!d0.hidden&&!d0.classList.contains(`st-btu-folded`)?1:0)+(f0&&!f0.classList.contains(`st-btu-folded`)?1:0)+(p0&&!p0.hidden?1:0)+(g0&&!g0.hidden?1:0),a=Math.max(3,r+i),o=z?.querySelectorAll(`.st-rl-btn`).length||5,s=W?o:Math.max(3,o-1);return{viewport:t,measures:{navCount:s,setCount:a,usePcBars:t.width>768}}}function h6(){if(z){delete z.dataset.dir,delete z.dataset.edgeSide;for(let e of[`--st-rl-left`,`--st-rl-right`,`--st-rl-top`,`--st-rl-bottom`,`--st-rl-max-w`,`--st-rl-max-h`])z.style.removeProperty(e)}if(B){delete B.dataset.dir,delete B.dataset.singlePos;for(let e of[`--st-rr-left`,`--st-rr-right`,`--st-rr-top`,`--st-rr-bottom`,`--st-rr-max-w`,`--st-rr-max-h`])B.style.removeProperty(e)}}function g6(e,t,n,{isEar:r=!1,vw:i=window.innerWidth,vh:a=window.innerHeight,anchorRightVertical:o=!0}={}){if(!e||!n)return;if(r){let r=n.side===`right`,i=n.side===`bottom`,o=Math.max(0,Math.round(a-(n.y+n.h)));e.style.setProperty(`--${t}-left`,r?`auto`:`${n.x}px`),e.style.setProperty(`--${t}-right`,r?`0px`:`auto`),e.style.setProperty(`--${t}-top`,i?`auto`:`${n.y}px`),e.style.setProperty(`--${t}-bottom`,i?`${o}px`:`auto`);return}let s=n.dir===`horizontal`&&n.hAlign===`right`||o&&n.dir===`vertical`&&n.hAlign===`right`,c=n.v===`bottom`,l=Math.max(8,Math.round(i-(n.x+n.w))),u=Math.max(10,Math.round(a-(n.y+n.h)));e.style.setProperty(`--${t}-left`,s?`auto`:`${n.x}px`),e.style.setProperty(`--${t}-right`,s?`${l}px`:`auto`),e.style.setProperty(`--${t}-top`,c?`auto`:`${n.y}px`),e.style.setProperty(`--${t}-bottom`,c?`${u}px`:`auto`),e.style.setProperty(`--${t}-max-w`,`${n.maxW}px`),e.style.setProperty(`--${t}-max-h`,`${n.maxH}px`)}function _6(){if(!l0&&!u0)return;let e=m(),t=`角色详情`,n=``,r=`fa-regular fa-id-card`;if(e?.groupId&&Array.isArray(e.groups)){let i=e.groups.find(t=>String(t?.id)===String(e.groupId));t=i?.name||`群聊`,i?.avatar_url&&(n=i.avatar_url),r=`fa-solid fa-users`}else if(e?.characterId!==void 0&&e?.characters?.[e.characterId]){let i=e.characters[e.characterId];t=i?.name||`角色详情`,n=b(i),r=`fa-regular fa-id-card`}else t=`临时聊天`,r=`fa-regular fa-comment-dots`;let i=l0?.closest(`.st-rr-char-chip`)||u0?.closest(`.st-rr-char-chip`);if(i&&(i.title=`${t} · 角色详情与存档`,i.setAttribute(`aria-label`,`${t} 详情`)),l0){if(n)l0.dataset.src!==n&&(l0.dataset.src=n,l0.src=n),l0.hidden=!1,u0&&(u0.hidden=!0);else if(l0.hidden=!0,delete l0.dataset.src,l0.removeAttribute(`src`),u0){u0.hidden=!1;let e=u0.querySelector(`i`);e&&(e.className=r)}}}function v6(e){if(!z||!B)return;let{width:t,height:n,topInset:r,formTop:i,sheldLeft:a,sheldRight:o}=e,s=Number.isFinite(e.barLeft)?e.barLeft:a,c=Number.isFinite(e.barRight)?e.barRight:o,l=t<=768,u=l?Math.max(0,r):0,d=Math.max(0,Math.round(n-i));delete z.dataset.dir,delete z.dataset.edgeSide,delete B.dataset.dir,B.dataset.singlePos=`reader`;let f=8;if(l)B.dataset.aligned=`full`,B.style.setProperty(`--st-rr-left`,`0px`),B.style.setProperty(`--st-rr-right`,`0px`),B.style.setProperty(`--st-rr-top`,`0px`),B.style.setProperty(`--st-rr-width`,`100%`),B.style.setProperty(`--st-rr-max-w`,`100vw`),B.style.setProperty(`--st-rr-max-h`,`${48+u}px`);else{f=Math.max(8,Math.round(s)+8);let e=Math.max(280,Math.min(t-f-8,Math.round(c-s)-16));B.dataset.aligned=`sheld`,B.style.setProperty(`--st-rr-left`,`${f}px`),B.style.setProperty(`--st-rr-right`,`auto`),B.style.setProperty(`--st-rr-top`,`8px`),B.style.setProperty(`--st-rr-width`,`auto`),B.style.setProperty(`--st-rr-max-w`,`${e}px`),B.style.setProperty(`--st-rr-max-h`,`58px`)}B.style.setProperty(`--st-rr-bottom`,`auto`);let p=l?6:f+10,m=l?u+4:16;if(z.style.setProperty(`--st-rl-left`,`${p}px`),z.style.setProperty(`--st-rl-right`,`auto`),z.style.setProperty(`--st-rl-top`,`${m}px`),z.style.setProperty(`--st-rl-bottom`,`auto`),s0){let e=t-o;!l&&e>=54?(s0.style.setProperty(`--st-rj-left`,`${Math.round(o+10)}px`),s0.style.setProperty(`--st-rj-right`,`auto`),s0.dataset.side=`outer`):(s0.style.setProperty(`--st-rj-left`,`auto`),s0.style.setProperty(`--st-rj-right`,`10px`),s0.dataset.side=`inner`),s0.style.setProperty(`--st-rj-bottom`,`${d+10}px`)}}function y6(e=M(),t=null){if(!z||!B){h6();return}let{viewport:n,measures:r}=m6(t);if(H){v6(n),v0&&b3();return}if(delete B.dataset.singlePos,!W){let t=an(e,n,r);delete z.dataset.edgeSide,z.dataset.dir=t.nav.dir,B.dataset.dir=t.set.dir,g6(z,`st-rl`,t.nav,{isEar:!1,vw:n.width,vh:n.height,anchorRightVertical:!1}),g6(B,`st-rr`,t.set,{isEar:!1,vw:n.width,vh:n.height,anchorRightVertical:!1}),z.style.setProperty(`--st-read-left-x`,`${t.nav.x}px`),B.style.setProperty(`--st-read-right-x`,`${t.set.x}px`),v0&&b3();return}let i=rn(e,n,r);z.dataset.edgeSide=i.ear.side,ry?(delete z.dataset.dir,g6(z,`st-rl`,i.ear,{isEar:!0,vw:n.width,vh:n.height})):(z.dataset.dir=i.nav.dir,g6(z,`st-rl`,i.nav,{isEar:!1,vw:n.width,vh:n.height,anchorRightVertical:!0})),B.dataset.dir=i.set.dir,g6(B,`st-rr`,i.set,{isEar:!1,vw:n.width,vh:n.height,anchorRightVertical:!0}),v0&&b3()}function b6(){clearTimeout(oy),z?.classList.remove(`is-idle`),(H&&U||W&&ry)&&(oy=window.setTimeout(()=>{(H&&U||W&&ry)&&z?.classList.add(`is-idle`)},2400))}function x6(){if(!s0)return;let e=H&&!U;s0.classList.toggle(`is-show`,e)}function S6(){Ev&&(clearTimeout(Ev),Ev=0),ey&&ty&&ey.removeEventListener(`animationend`,ty),ty=ey=null,B&&(B.classList.remove(`is-expanding`),B.style.removeProperty(`--st-rr-anim-w`),B.style.removeProperty(`--st-rr-dock-w`))}function C6(){if(!H||U||!B||window.matchMedia?.(`(prefers-reduced-motion: reduce)`)?.matches)return;let e=B.querySelector(`.st-rr-panel`),t=B.querySelector(`.st-rr-dock-row`);if(!e||!t||B.querySelector(`.drawer-content.openDrawer`))return;S6();let n=Math.ceil(e.getBoundingClientRect().width),r=Math.ceil(t.getBoundingClientRect().width);n<=48||r<=44||(B.style.setProperty(`--st-rr-anim-w`,`${n}px`),B.style.setProperty(`--st-rr-dock-w`,`${r}px`),e.offsetWidth,B.classList.add(`is-expanding`),ey=e,ty=t=>{t&&t.target!==e||S6()},e.addEventListener(`animationend`,ty),Ev=window.setTimeout(S6,340))}function w6(){yv&&(clearTimeout(yv),yv=0)}function T6(){if(w6(),!H||U||_v<=0||bv||v0)return;let e=document.body.classList;e.contains(`st-shelf-open`)||e.contains(`st-ws-open`)||e.contains(`st-modal-open`)||B?.querySelector(`.drawer-content.openDrawer`)||(yv=window.setTimeout(()=>{if(yv=0,!H||U||_v<=0||bv||v0)return;let e=document.body.classList;e.contains(`st-shelf-open`)||e.contains(`st-ws-open`)||e.contains(`st-modal-open`)||B?.querySelector(`.drawer-content.openDrawer`)||tb(!0)},_v*1e3))}function E6(){if(!H||U||_v<=0)return;let e=performance.now();e-xv<250||(xv=e,T6())}function eb(e=null){if(z&&B){if(document.body.classList.toggle(`st-read-single-mode`,H),document.body.classList.toggle(`st-read-edge-mode`,!H&&W),H){let t=!hv&&_v<=0&&!U,n=hv||_v>0;document.body.classList.remove(`st-read-edge-collapsed`),document.body.classList.toggle(`st-read-single-collapsed`,U),document.body.classList.toggle(`st-read-top-pinned`,t),document.body.classList.toggle(`st-read-top-overlay`,n),z.classList.toggle(`is-collapsed`,U),z.classList.remove(`is-guided`),B.classList.toggle(`is-collapsed`,U),U?(S6(),y3(),w6()):T6(),_6(),y6(M(),e),x6(),b6(),U||(e1(),d4())}else w6(),S6(),x6(),document.body.classList.remove(`st-read-single-collapsed`,`st-read-top-pinned`,`st-read-top-overlay`),W?(document.body.classList.toggle(`st-read-edge-collapsed`,ry),z.classList.toggle(`is-collapsed`,ry),B.classList.toggle(`is-collapsed`,ry),ry&&y3(),y6(),b6(),ry||(e1(),d4())):(clearTimeout(oy),document.body.classList.remove(`st-read-edge-collapsed`),z.classList.remove(`is-collapsed`,`is-idle`,`is-guided`),B.classList.remove(`is-collapsed`),y6(),cy===`mob`&&sb(!1),e1())}}function tb(e){if(!H)return;let t=!!e;U!==t&&(vv=performance.now(),Tv=wv=0,U=t,eb(),t||C6())}function nb(e){H?tb(e):W&&(ry=!!e,eb())}function rb(){if(!Sv)return;let e=Sv.scrollTop,t=e-Cv;if(Cv=e,!H||v0||!hv&&!gv)return;let n=document.body.classList;n.contains(`st-shelf-open`)||n.contains(`st-ws-open`)||n.contains(`st-modal-open`)||(performance.now()-vv<360?Tv=wv=0:t>0?(Tv=0,hv&&!U&&(wv+=t)>=44&&e>20&&(wv=0,tb(!0))):t<0&&(wv=0,gv&&U&&(Tv+=-t)>=48&&(Tv=0,tb(!1))))}function ib(e){if(!Sv||!H||!gv||!U||e.touches?.length!==1){ny.active=!1;return}let t=e.touches[0];ny.active=!0,ny.startX=t.clientX,ny.startY=t.clientY;let n=Math.max(0,Sv.scrollHeight-Sv.clientHeight);ny.startAtBottom=n<=8||Sv.scrollTop>=n-10,ny.startAtTop=Sv.scrollTop<=6}function ab(e){if(!ny.active||(ny.active=!1,!H||!gv||!U||v0)||performance.now()-vv<360)return;let t=document.body.classList;if(t.contains(`st-shelf-open`)||t.contains(`st-ws-open`)||t.contains(`st-modal-open`))return;let n=e.changedTouches?.[0];if(!n)return;let r=n.clientX-ny.startX,i=n.clientY-ny.startY;Math.abs(i)<52||Math.abs(i)<Math.abs(r)*1.4||(i<-52&&ny.startAtBottom||i>52&&ny.startAtTop)&&tb(!1)}function ob(){let e=document.getElementById(`chat`);e!==Sv&&(Sv?.removeEventListener(`scroll`,rb),Sv?.removeEventListener(`touchstart`,ib),Sv?.removeEventListener(`touchend`,ab),Sv=e instanceof HTMLElement?e:null)&&(Cv=Sv.scrollTop,Tv=wv=0,Sv.addEventListener(`scroll`,rb,{passive:!0}),Sv.addEventListener(`touchstart`,ib,{passive:!0}),Sv.addEventListener(`touchend`,ab,{passive:!0}))}function sb(e=!0){clearTimeout(sy);let t=cy||(W?`mob`:`pc`);if(cy=null,b0&&b0.classList.remove(`is-show`),z?.classList.remove(`is-guided`),e)try{localStorage.setItem(t===`mob`?r1:a1,`1`)}catch{}}function cb(){if(!b0||document.body.classList.contains(`st-shelf-open`))return;let e=H?`single`:W?`mob`:`pc`,t=!1;try{t=e===`mob`||e===`single`?localStorage.getItem(r1)===`1`||localStorage.getItem(i1)===`1`:localStorage.getItem(a1)===`1`}catch{t=!1}if(t)return;let n=b0.querySelector(`.st-read-hint-text`);n&&(n.textContent=e===`single`?`点击空白处或上下滑动，可隐藏和展开阅读栏`:e===`mob`?`点击贴边按钮展开工具栏，点击空白处或「收起」隐藏`:`可在设置中调整阅读工具栏的位置与布局`),cy=e===`single`?`mob`:e,b0.classList.add(`is-show`),z?.classList.toggle(`is-guided`,e===`mob`),clearTimeout(sy),sy=window.setTimeout(()=>sb(!0),8500)}function lb(){uy.count=0,uy.lastUpTs=0,uy.validDown=!1}function ub(e){var t;if(document.body.classList.contains(`st-shelf-open`)){uy.validDown=!1;return}let n=M(),r=H?n.readBlankTapMode||`single`:`off`,i=H&&r!==`off`,a=!H&&W&&ry&&!!n.mobReadDoubleTap;if(!i&&!a||v0||performance.now()<ly||!e.isPrimary||e.pointerType===`mouse`&&e.button!==0){uy.validDown=!1;return}if(t=e.target,!u(t)||!t.closest(`#sheld`)||t.closest(`#form_sheld, #st-read-left, #st-read-right, #st-read-jumps, #st-read-more, #st-workspace, #st-detail, #st-timeline-modal, #st-read-hint, #st-read-sel-bar, #st-read-note-pop, #st-read-drawer, #st-import-modal, #st-update-modal, #st-tag-manager, #st-batch-tag-modal, #st-batch-del-modal, #st-batch-lore-modal, #st-wi-group-modal, #st-wi-transfer-modal, #st-wi-apply-order-modal, #st-wi-del-modal, #st-settings-confirm-modal, #st-settings-sheet-modal, #st-settings-pop, dialog[open], .popup, .actionButtonsModal, .drawer-content.openDrawer, [data-btu-float-managed="1"]`)||t.closest(`a, button, input, textarea, select, label, summary, [onclick], [role="button"], [contenteditable], audio, video, iframe, .mes_button, .mes_buttons, .swipe_left, .swipe_right, .extraMesButtons, .mes_edit, .mes_edit_buttons, .qr--button, .custom-swipe-arrow, .mes_reasoning_header, .mes_reasoning_arrow, .mes_reasoning_actions, .avatar, .mesAvatarWrapper, .note-btu-hl, .note-btu-badge`)){lb();return}let o=document.body.classList;o.contains(`st-ws-open`)||o.contains(`st-modal-open`)||(window.getSelection?.()?.toString?.().trim()||``).length>0?lb():(uy.downX=e.clientX,uy.downY=e.clientY,uy.downTime=performance.now(),uy.validDown=!0)}function db(e){if(!uy.validDown)return;if(uy.validDown=!1,document.body.classList.contains(`st-shelf-open`)||v0||performance.now()<ly){lb();return}let t=M(),n=H?t.readBlankTapMode||`single`:`off`,r=H&&n!==`off`,i=!H&&W&&ry&&!!t.mobReadDoubleTap;if(!r&&!i){lb();return}let a=performance.now();if(Math.hypot(e.clientX-uy.downX,e.clientY-uy.downY)>12||a-uy.downTime>340||(window.getSelection?.()?.toString?.().trim()||``).length>0){lb();return}if(H&&n===`single`){lb(),sb(!0),tb(!U);return}let o=Math.hypot(e.clientX-uy.lastX,e.clientY-uy.lastY);if(uy.count===1&&a-uy.lastUpTs<=290&&o<=28){lb();try{window.getSelection?.()?.removeAllRanges?.()}catch{}sb(!0),H?tb(!U):nb(!1)}else uy.count=1,uy.lastUpTs=a,uy.lastX=e.clientX,uy.lastY=e.clientY}function fb(e){H||!W||ry||document.body.classList.contains(`st-shelf-open`)||e.target.closest(`#st-read-left, #st-read-right, #st-read-more, #st-workspace, #st-detail, #st-timeline-modal, #st-read-hint, #st-read-sel-bar, #st-read-note-pop, #st-read-drawer, .drawer-content.openDrawer, [data-btu-float-managed="1"]`)||(ly=performance.now()+420,lb(),nb(!0))}function pb(e){document.body.classList.contains(`st-shelf-open`)||e.target?.closest?.(`[data-btu-float-managed="1"]`)&&(H&&!U?tb(!0):W&&!ry&&nb(!0))}function mb(e){let t=e.target.closest(`#top-settings-holder > .drawer > .drawer-toggle`);if(!t){let t=e.target.closest(`#top-settings-holder > *`);t&&!Cs.has(t.id)&&(ef()&&Td(),c3(!1));return}let n=t.closest(`.drawer`);if(!n?.id||!Cs.has(n.id)){ef()&&Td(),c3(!1),!n?.querySelector(`:scope > .drawer-content`)&&W&&!document.body.classList.contains(`st-shelf-open`)&&nb(!0);return}T3(),y3(),c3(!1),i3(),e.preventDefault(),e.stopImmediatePropagation(),e.stopPropagation();let r=n.id===`WI-SP-button`?`worldinfo`:n.id;!document.body.classList.contains(`st-shelf-open`)&&!H&&W&&nb(!0),wd(r)}function hb(e){let t=e===!0||!!e?.force;mv&&cancelAnimationFrame(mv),mv=requestAnimationFrame(()=>{if(mv=0,!z||!B||document.body.classList.contains(`st-shelf-open`))return;let e=document.getElementById(`sheld`);if(!e)return;let n=e.getBoundingClientRect();if(n.width<120)return;let r=M(),i=window.innerWidth,a=window.innerHeight,o=0,s=0;try{let e=getComputedStyle(z),t=Number.parseFloat(e.scrollMarginTop),n=Number.parseFloat(e.scrollMarginBottom);Number.isFinite(t)&&(o=Math.max(0,t)),Number.isFinite(n)&&(s=Math.max(0,n))}catch{}let c=d6(r,i),l=c.isSingle,u=!l&&(i<=768||n.left<64||i-n.right<64),d=Math.max(8,Math.round(n.left-46-12)),f=Math.min(i-46-8,Math.round(n.right+12)),p=document.getElementById(`form_sheld`)?.getBoundingClientRect(),m=p&&p.height>0&&p.top>120?Math.round(p.top):a-s,{sheldLeft:h,sheldRight:g,barLeft:_,barRight:v}=p6(n,i),y={width:Math.max(260,i),height:Math.max(320,a),topInset:o,bottomInset:s,formTop:m,sheldLeft:h,sheldRight:g,barLeft:_,barRight:v},b=Math.round(h),x=Math.round(g),S=Math.round(_),C=Math.round(v),w=f6(r,{compact:u,isPcViewport:i>768}),T=H,E=W;H=l,c.pos,hv=c.autoHide,gv=c.scrollUpReveal,_v=c.idleHideSec,W=u,H?((!T||iy)&&(U=!1,vv=performance.now(),Tv=wv=0),ob()):W&&(!E||T||iy)&&(ry=!0);let D=iy;iy=!1,g3(r);let ee=ay.leftX!==d||ay.rightX!==f||ay.compact!==u||ay.single!==H||ay.vw!==i||ay.vh!==a||ay.formTop!==m||ay.sheldL!==b||ay.sheldR!==x||ay.barL!==S||ay.barR!==C||ay.sig!==w;(t||ee||D||T!==H||E!==W)&&(ay={leftX:d,rightX:f,compact:u,single:H,vw:i,vh:a,formTop:m,sheldL:b,sheldR:x,barL:S,barR:C,sig:w},document.body.classList.toggle(`st-read-compact`,u),z.style.setProperty(`--st-read-left-x`,`${d}px`),B.style.setProperty(`--st-read-right-x`,`${f}px`),eb(y),(H?!U:!W||!ry)&&e1(),cb())})}function gb(e){if(window.innerWidth>768||!document.body.classList.contains(`st-shelf-open`)||!document.body.classList.contains(`st-ws-open`))return;let t=e.target;t instanceof HTMLElement&&(t.classList.contains(`st-ws-stage`)||t.classList.contains(`st-wi-hub-scroll`)||t.classList.contains(`st-wi-entry-list`)||t.classList.contains(`st-wi-ed-scroll`))&&s3(t)}function _b(){hb(),v0&&b3(),n0&&l3(n0),window.innerWidth>768&&(a3(!1),L?.classList.contains(`is-mob-hub-open`)&&c3(!1))}function vb(){let e=document.getElementById(`chat`);if(!e)return;let t=e.getBoundingClientRect(),n=[...e.querySelectorAll(`:scope > .mes`)].filter(e=>e.offsetHeight>0);if(n.length===0){e.scrollTo({top:0,behavior:`smooth`});return}let r=-1;for(let e=0;e<n.length;e++)if(n[e].getBoundingClientRect().bottom>t.top+20){r=e;break}r<0&&(r=n.length-1);let i=n[r].getBoundingClientRect().top-t.top,a=n[r];i>=-18&&i<=24&&r>0&&(a=n[r-1]);let o=a.getBoundingClientRect(),s=Math.max(0,e.scrollTop+(o.top-t.top)-8);e.scrollTo({top:s,behavior:`smooth`})}function yb(){let e=document.getElementById(`chat`);e&&e.scrollTo({top:e.scrollHeight,behavior:`smooth`})}function bb({onShelfHome:e,onOpenShelf:t,onCharDetail:n,onOpenReaderNotes:r,onOpenExtensionsManager:i}={}){if(L||document.getElementById(`st-rail`))return;x0=t||null,S0=n||null,C0=r||null,w0=i||null;let a=h();L=document.createElement(`nav`),L.id=`st-rail`,L.classList.add(`st-shell-root`),a&&L.classList.add(`is-tt`),L.dataset.mobHubLayout=M().mobHubLayout===`list`?`list`:`grid`,L.setAttribute(`aria-label`,`主导航`),L.innerHTML=`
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
        </div>`,document.body.appendChild(L),R=document.createElement(`div`),R.id=o1,R.className=`st-shell-root`,R.setAttribute(`role`,`menu`),R.setAttribute(`aria-hidden`,`true`),document.body.appendChild(R),z=document.createElement(`nav`),z.id=`st-read-left`,z.setAttribute(`aria-label`,`阅读导航`),z.innerHTML=`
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
        </div>`,document.body.appendChild(z),s0=document.createElement(`div`),s0.id=`st-read-jumps`,s0.setAttribute(`aria-label`,`快速跳转`),s0.innerHTML=`
        <button type="button" class="st-rbj-btn" data-act="scroll-top" title="回到本条顶部 / 上一条" aria-label="回到本条顶部 / 上一条">
            <i class="fa-solid fa-chevron-up" aria-hidden="true"></i>
        </button>
        <button type="button" class="st-rbj-btn" data-act="scroll-bottom" title="滚动到底部" aria-label="滚动到底部">
            <i class="fa-solid fa-chevron-down" aria-hidden="true"></i>
        </button>`,document.body.appendChild(s0),B=document.createElement(`nav`),B.id=`st-read-right`,B.setAttribute(`aria-label`,`阅读设置与酒馆工具`),B.innerHTML=`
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
        </div>`,document.body.appendChild(B),V=document.createElement(`div`),V.id=`st-read-more`,V.setAttribute(`role`,`menu`),V.setAttribute(`aria-hidden`,`true`),document.body.appendChild(V),b0=document.createElement(`div`),b0.id=`st-read-hint`,b0.setAttribute(`role`,`status`),b0.innerHTML=`
        <i class="fa-solid fa-sliders" aria-hidden="true"></i>
        <span class="st-read-hint-text">点击贴边按钮展开工具栏，点击空白处或「收起」隐藏</span>
        <div class="st-read-hint-acts">
            <button type="button" class="st-read-hint-btn" data-act="open-layout-settings">去调整</button>
            <button type="button" class="st-read-hint-btn st-read-hint-ok" data-act="dismiss-hint">知道了</button>
        </div>`,document.body.appendChild(b0),x1=L.querySelector(`.st-rail-drawers`),S1=L.querySelector(`[data-act="favorites"]`),C1=L.querySelector(`[data-act="home-shelf"]`),w1=L.querySelector(`[data-act="toggle-mob-hub"]`),T1=L.querySelector(`[data-act="tt-menu"]`),E1=L.querySelector(`[data-act="community-menu"]`),e0=L.querySelector(`[data-act="settings"]`),c0=B.querySelector(`.st-rr-drawers`),l0=B.querySelector(`.st-rr-char-avatar`),u0=B.querySelector(`.st-rr-char-fallback`),d0=B.querySelector(`[data-act="favorites"]`),f0=B.querySelector(`[data-act="settings"]`),p0=B.querySelector(`[data-act="open-notifications"]`),m0=p0?.querySelector(`.st-notif-dot`)||null,g0=B.querySelector(`[data-act="toggle-more"]`),_0=B.querySelector(`[data-act="toggle-read-expand"]`),l0?.addEventListener(`error`,()=>{l0&&(l0.hidden=!0),u0&&(u0.hidden=!1)}),x1.addEventListener(`click`,mb,!0),c0.addEventListener(`click`,mb,!0),C1.addEventListener(`click`,()=>{let t=!!tf();c3(!1),i3(),T3(),Td(),e?.({closedWorkspace:t})}),w1?.addEventListener(`click`,()=>{c3(!L.classList.contains(`is-mob-hub-open`))}),T1?.addEventListener(`click`,()=>d3(`tt`)),E1?.addEventListener(`click`,()=>d3(`community`)),R.addEventListener(`click`,e=>{let t=e.target.closest(`[data-rm-act]`);if(t){let e=t.dataset.rmAct;i3(),e===`open-ext-manager`?(T3(),w0?.()):e===`install-ext`&&(T3(),w0?.({openInstall:!0}));return}let n=e.target.closest(`[data-rm-idx]`);if(!n)return;let r=Number(n.dataset.rmIdx),i=r0[r];i3(),i&&(d(i.targetEl)&&i.targetEl.isConnected?i.targetEl.click():typeof i.fallback==`function`&&i.fallback().catch(e=>{dy(`执行快捷工具失败:`,i.label,e),globalThis.toastr?.error?.(`打开「${i.label}」失败：${e?.message??e}`)}))}),S1?.addEventListener(`click`,()=>{c3(!1),i3(),T3(),wd(Ss)}),C3(),t0?.(),t0=ic(C3),e0.addEventListener(`click`,()=>{c3(!1),i3(),T3(),wd(`st-ui-settings`)}),d0?.addEventListener(`click`,()=>{T3(),y3(),!H&&W&&nb(!0),wd(Ss)}),f0.addEventListener(`click`,()=>{T3(),y3(),!H&&W&&nb(!0),wd(`st-ui-settings`)}),p0?.addEventListener(`click`,()=>{T3(),y3(),!H&&W&&nb(!0),_g()}),h0?.(),h0=ph(e=>{p0&&(p0.hidden=!e.enabled,p0.title=e.showDot?`通知中心（${e.unreadCount} 条未读）`:`通知中心`),m0&&(m0.hidden=!e.showDot,m0.classList.toggle(`is-error`,!!e.hasError)),z&&(z.classList.toggle(`has-notif-dot`,!!e.showDot),z.classList.toggle(`has-notif-err`,!!(e.showDot&&e.hasError)))}),g0?.addEventListener(`click`,()=>{S3()}),_0?.addEventListener(`click`,()=>{if(!H)return;let e=(window.innerWidth||390)<=768?`mobReadSettingsExpanded`:`pcReadSettingsExpanded`,t=!_3(M());rr(e,t),v3(M(),{scrollReveal:t}),T6(),v0&&b3()}),B.addEventListener(`click`,e=>{let t=e.target.closest(`[data-act="go-shelf"], [data-act="char-detail"], [data-act="reader-notes"]`);if(!t)return;let n=t.dataset.act;n===`go-shelf`?(y3(),T3(),Td(),x0?.()):n===`char-detail`?(y3(),S0?.()):n===`reader-notes`&&(y3(),T3(),C0?.(`notes`))}),V.addEventListener(`click`,e=>{let t=e.target.closest(`[data-rmore-act]`);if(t){let e=t.dataset.rmoreAct;if(y3(),e===`close-more`)return;e===`scroll-top`?vb():e===`scroll-bottom`?yb():e===`open-layout-settings`&&(T3(),!H&&W&&nb(!0),wd(`st-ui-settings`).then(()=>{requestAnimationFrame(()=>{requestAnimationFrame(()=>{document.querySelector(`#st-workspace .st-set-reader-layout-card`)?.scrollIntoView?.({behavior:`smooth`,block:`center`})})})}));return}let n=e.target.closest(`[data-rmore-idx]`);if(!n)return;let r=y0[Number(n.dataset.rmoreIdx)];if(y3(),r){if(r.kind===`core`)T3(),!H&&W&&nb(!0),wd(r.id===`favorites`?Ss:r.id===`WI-SP-button`?`worldinfo`:r.id);else if(r.kind===`3p`&&d(r.drawer)){ef()&&Td();let e=r.drawer.querySelector(`:scope > .drawer-toggle > .drawer-icon`),t=r.drawer.querySelector(`:scope > .drawer-toggle`);!r.drawer.querySelector(`:scope > .drawer-content`)&&!H&&W&&nb(!0),(e||t)?.click?.()}}}),s0.addEventListener(`click`,e=>{let t=e.target.closest(`[data-act]`)?.dataset.act;t===`scroll-top`?vb():t===`scroll-bottom`&&yb()}),z.addEventListener(`click`,e=>{let t=e.target.closest(`[data-act]`)?.dataset.act;t===`expand-all`?(sb(!0),nb(!1)):t===`collapse-all`?nb(!0):t===`collapse-single`?tb(!0):t===`micro-expand`?(sb(!0),tb(!1)):t===`micro-back`?(sb(!0),M().readExitTwoStep===!1?(y3(),T3(),Td(),x0?.()):tb(!1)):t===`go-shelf`?(y3(),T3(),Td(),x0?.()):t===`char-detail`?(y3(),W&&nb(!0),S0?.()):t===`reader-notes`?(y3(),T3(),W&&nb(!0),C0?.(`notes`)):t===`scroll-top`?vb():t===`scroll-bottom`&&yb()}),b0.addEventListener(`click`,e=>{e.target.closest(`[data-act="dismiss-hint"]`)?sb(!0):e.target.closest(`[data-act="open-layout-settings"]`)&&(sb(!0),T3(),W&&nb(!0),wd(`st-ui-settings`).then(()=>{requestAnimationFrame(()=>{requestAnimationFrame(()=>{document.querySelector(`#st-workspace .st-set-reader-layout-card`)?.scrollIntoView?.({behavior:`smooth`,block:`center`})})})}))}),document.addEventListener(`pointerdown`,fb,{passive:!0}),document.addEventListener(`pointerdown`,ub,{passive:!0}),document.addEventListener(`pointerup`,db,{passive:!0}),document.addEventListener(`pointerdown`,E6,{passive:!0}),document.addEventListener(`keydown`,E6,{passive:!0}),document.addEventListener(`wheel`,E6,{passive:!0}),document.addEventListener(`touchstart`,E6,{passive:!0}),document.addEventListener(`click`,pb,!0),document.addEventListener(`pointerdown`,m3,{passive:!0});let o=()=>{bv=!0,w6()},s=()=>{bv=!1,T6()};B.addEventListener(`pointerenter`,o),B.addEventListener(`pointerleave`,s),s0.addEventListener(`pointerenter`,o),s0.addEventListener(`pointerleave`,s),t1({enabled:!!M().manageFloatingWidgets,getReadLeft:()=>z,getReadRight:()=>B,isEdgeMode:()=>W}),C2(M()),pv=cr(e=>{(function(e){c_=!!e,document.body.classList.toggle(`st-manage-floats`,c_),s_&&(c_?e1():(d_&&(cancelAnimationFrame(d_),d_=0),S_()))})(!!e.manageFloatingWidgets),p3(e),C3(),C2(e),g3(e),d4(),document.body.classList.contains(`st-shelf-open`)||hb(!0)});let c=document.getElementById(`top-settings-holder`);c?(T0=c.parentElement,E0=c.nextSibling,x1.append(c),f3(),typeof MutationObserver==`function`&&(ov=new MutationObserver(()=>{f3(),g3(),d4(),document.body.classList.contains(`st-shelf-open`)||hb(!0)})).observe(c,{childList:!0}),g3()):dy(`未找到 #top-settings-holder`),n3(),m4(),l4(),d4();let l=document.getElementById(`sheld`);l&&typeof ResizeObserver==`function`&&(ev=new ResizeObserver(()=>hb())).observe(l);let u=document.getElementById(`form_sheld`),f=document.getElementById(`send_form`);(u||f)&&typeof ResizeObserver==`function`&&(tv=new ResizeObserver(()=>{document.body.classList.contains(`st-shelf-open`)||hb()}),u&&tv.observe(u),f&&tv.observe(f)),window.addEventListener(`resize`,_b,{passive:!0}),window.addEventListener(`btu:ws-rail-rendered`,c4),document.addEventListener(`scroll`,gb,{passive:!0,capture:!0})}function xb(e){c3(!1),o3(null,{suppressMs:200}),i3(),y3(),T3();let t=document.getElementById(`top-settings-holder`),n=e===`shelf`?x1:c0;t&&n&&t.parentElement!==n&&n.append(t),w3(),g3(),d4(),e===`read`?(ti(),ob(),_6(),iy=!0,ay={leftX:null,rightX:null,compact:null,single:null,vw:null,vh:null,formTop:null,sheldL:null,sheldR:null,barL:null,barR:null,sig:``},hb(!0),e1()):(iy=!1,w6(),S6(),document.body.classList.remove(`st-read-top-pinned`,`st-read-top-overlay`),sb(!1),e3())}function Sb(){Sv?.removeEventListener(`scroll`,rb),Sv?.removeEventListener(`touchstart`,ib),Sv?.removeEventListener(`touchend`,ab),Sv=null,y3(),document.body.classList.remove(`st-read-single-mode`,`st-read-single-collapsed`,`st-read-edge-mode`,`st-read-edge-collapsed`),ev?.disconnect(),ev=null,tv?.disconnect(),tv=null,nv?.disconnect(),nv=null,rv.clear(),t3(),ov?.disconnect(),ov=null,h4(),av&&(cancelAnimationFrame(av),av=0),window.removeEventListener(`resize`,_b),window.removeEventListener(`btu:ws-rail-rendered`,c4),document.removeEventListener(`scroll`,gb,!0),document.removeEventListener(`pointerdown`,fb),document.removeEventListener(`pointerdown`,ub),document.removeEventListener(`pointerup`,db),document.removeEventListener(`pointerdown`,E6),document.removeEventListener(`keydown`,E6),document.removeEventListener(`wheel`,E6),document.removeEventListener(`touchstart`,E6),document.removeEventListener(`click`,pb,!0),document.removeEventListener(`pointerdown`,m3),w6(),bv=!1,lb(),pv?.(),pv=null,t0?.(),t0=null,n1(),mv&&cancelAnimationFrame(mv),clearTimeout(oy),clearTimeout(sy),S6(),a0&&(clearTimeout(a0),a0=0),i0=!1,o0=``;let e=document.getElementById(`top-settings-holder`);if(e){delete e.dataset.btuSampling;for(let t of e.querySelectorAll(`:scope > .drawer`))d(t)&&(t.style.removeProperty(`--btu-read-order`),t.classList.remove(`st-btu-folded`,`st-btu-3p`,`is-visual-last`));for(let t of e.querySelectorAll(`:scope > .drawer > .drawer-toggle > .drawer-icon`))d(t)&&T2(t)}let t=document.getElementById(`top-bar`);t instanceof HTMLElement&&delete t.dataset.btuSampling,e&&T0&&(E0&&E0.parentElement===T0?T0.insertBefore(e,E0):T0.appendChild(e)),L?.remove(),R?.remove(),z?.remove(),B?.remove(),s0?.remove(),V?.remove(),b0?.remove(),n0=R=e0=E1=T1=w1=C1=S1=x1=L=null,r0=[],u0=l0=c0=s0=B=z=null,h0?.(),V=_0=g0=m0=p0=f0=d0=h0=null,v0=!1,y0=[],w0=C0=S0=x0=b0=null,ry=W=U=H=!1,document.body.classList.remove(`st-read-compact`,`st-read-single-mode`,`st-read-single-collapsed`,`st-read-top-pinned`,`st-read-top-overlay`,`st-read-theme-plugin`,`st-read-edge-mode`,`st-read-edge-collapsed`,`st-chrome-lock-visual`)}var Cb=`1.0101.3`,wb=`sjuasie`,Tb=`better-tavern-ui`,Eb=`master`,e8=`https://github.com/${wb}/${Tb}`,t8=`st-update-modal`,n8=`better-tavern-ui:update-check:v1`,r8=216e5,i8=9e5,a8=15e3,o8=new Set,s8=null,c8=null,l8=0,u8=null,d8=!1,f8=!1,p8=!1,m8=null,h8=0,K={status:`idle`,localVersion:Cb,remoteVersion:``,hasUpdate:!1,source:``,commitHash:``,branch:Eb,remoteUrl:e8,notes:``,notesLoaded:!1,error:``,checkedAt:0};function g8(...e){console.log(`%c[BetterTavern UI / Updater]`,`color:#4f8cff`,...e)}function _8(){let e=b8();for(let t of[...o8])try{t(e)}catch{}}function v8(){try{let e=localStorage.getItem(n8);if(!e)return null;let t=JSON.parse(e);if(!t||typeof t!=`object`)return null;let n=Number(t.checkedAt)||0;return n<=0?null:{status:String(t.status||`idle`),localVersion:String(t.localVersion||``),remoteVersion:String(t.remoteVersion||``),hasUpdate:!!t.hasUpdate,source:String(t.source||``),commitHash:String(t.commitHash||``),branch:String(t.branch||Eb),remoteUrl:String(t.remoteUrl||e8),error:String(t.error||``),checkedAt:n}}catch{return null}}function y8(e){try{localStorage.setItem(n8,JSON.stringify({status:e.status,localVersion:e.localVersion,remoteVersion:e.remoteVersion,hasUpdate:e.hasUpdate,source:e.source,commitHash:e.commitHash,branch:e.branch,remoteUrl:e.remoteUrl,error:e.error,checkedAt:e.checkedAt}))}catch{}}function b8(){return{...K,dismissed:p8}}function x8(e){return o8.add(e),()=>o8.delete(e)}function S8(e){let t=String(e??``).trim().replace(/^v/i,``);if(!t)return null;let[n,r=``]=t.split(`-`,2),i=n.split(`.`).map(e=>{let t=Number.parseInt(e,10);return Number.isFinite(t)?t:0});return i.length===0||i.every(e=>Number.isNaN(e))?null:{nums:i,pre:r.trim()}}function C8(e,t){let n=S8(e),r=S8(t);if(!n||!r)return 0;let i=Math.max(n.nums.length,r.nums.length);for(let e=0;e<i;e++){let t=n.nums[e]??0,i=r.nums[e]??0;if(t>i)return 1;if(t<i)return-1}return n.pre&&!r.pre?-1:!n.pre&&r.pre?1:n.pre===r.pre?0:n.pre.localeCompare(r.pre,void 0,{numeric:!0})}async function w8(){return s8||(s8=(async()=>{try{let e=import.meta.url,t=e.lastIndexOf(`/dist/`),n=new URL(t>=0?e.slice(0,t+1):`../`,e),r=new URL(`manifest.json`,n);r.searchParams.set(`t`,Date.now().toString(36));let i=await fetch(r.href,{cache:`no-store`});if(i.ok){let e=await i.json(),t=String(e?.version??``).trim()||Cb;return K.localVersion=t,{version:t,displayName:String(e?.display_name??`BetterTavern UI`),homePage:String(e?.homePage??e8)||e8}}}catch{}return{version:Cb,displayName:`BetterTavern UI`,homePage:e8}})())}function T8(){try{let e=decodeURIComponent(import.meta.url).match(/\/third-party\/([^/?#]+)\//);if(e?.[1])return e[1]}catch{}return`better-tavern-ui`}async function E8(){let e=T8(),t=``,n=`local`;try{let r=(await a(()=>import(`/scripts/extensions.js`),[],import.meta.url))?.extensionTypes;r&&typeof r==`object`&&(t=Object.keys(r).find(t=>t===`third-party/${e}`||t===e||t.startsWith(`third-party`)&&(t.endsWith(`/${e}`)||t.endsWith(`\\${e}`)))??``)&&(n=String(r[t]||`local`))}catch{}let r=t?t.replace(/^third-party/,``):e;return{folder:e,matchedId:t,externalId:r,extType:n,isGlobal:n===`global`}}function ex(){let e=m();return e?.currentUser&&typeof e.currentUser.admin==`boolean`?e.currentUser.admin:!0}async function tx(e,t=6e3){let n=typeof AbortController==`function`?new AbortController:null,r=n?window.setTimeout(()=>n.abort(),t):0;try{let t=await fetch(e,{cache:`no-store`,signal:n?.signal});if(!t.ok)throw Error(`HTTP ${t.status}`);return await t.json()}finally{clearTimeout(r)}}async function nx(e,t=4500){let n=typeof AbortController==`function`?new AbortController:null,r=n?window.setTimeout(()=>n.abort(),t):0;try{let t=await fetch(e,{cache:`no-store`,signal:n?.signal});if(!t.ok)throw Error(`HTTP ${t.status}`);return await t.text()}finally{clearTimeout(r)}}async function rx(e=6e3){let t=m();if(!t||typeof t.getRequestHeaders!=`function`)return null;let{externalId:n,isGlobal:r}=await E8(),i=typeof AbortController==`function`?new AbortController:null,a=i?window.setTimeout(()=>i.abort(),e):0;try{let e=await fetch(`/api/extensions/version`,{method:`POST`,headers:t.getRequestHeaders(),body:JSON.stringify({extensionName:n,global:r}),signal:i?.signal});if(!e.ok)return null;let a=await e.json();return{currentBranchName:String(a?.currentBranchName??``).trim(),currentCommitHash:String(a?.currentCommitHash??``).trim(),isUpToDate:!!a?.isUpToDate,remoteUrl:String(a?.remoteUrl??``).trim()}}finally{clearTimeout(a)}}async function ix({force:e=!1}={}){if(c8)return c8;let t=Date.now();if(e&&l8>0&&t-l8<a8)return{...b8(),throttled:!0};if(e)l8=t;else{let e=(await w8()).version||Cb,n=K.checkedAt>0?K:v8();if(n&&n.checkedAt>0){let r=t-n.checkedAt,i=n.status===`error`?i8:r8;if(r>=0&&r<i){let t=n.remoteVersion===`新提交`,r=n.status===`error`?!1:t?n.localVersion===e&&!!n.hasUpdate:!!n.remoteVersion&&C8(n.remoteVersion,e)>0,i=n.status===`error`?`error`:r?`available`:`latest`;return K={...K,status:i,localVersion:e,remoteVersion:r?n.remoteVersion:n.remoteVersion||e,hasUpdate:r,source:n.source||K.source,commitHash:n.commitHash||K.commitHash,branch:n.branch||Eb,remoteUrl:n.remoteUrl||e8,error:i===`error`&&n.error||``,checkedAt:n.checkedAt},_8(),b8()}}}return c8=(async()=>{let t=(await w8()).version||Cb;K={...K,status:`checking`,localVersion:t,error:``},_8();let n=[{source:`github-raw`,url:`https://raw.githubusercontent.com/${wb}/${Tb}/${Eb}/manifest.json?t=${Date.now().toString(36)}`},{source:`jsdelivr`,url:`https://cdn.jsdelivr.net/gh/${wb}/${Tb}@${Eb}/manifest.json`}];for(let r of n)try{let n=await tx(r.url,6e3),i=String(n?.version??``).trim();if(!i)continue;let a=C8(i,t)>0;return e&&a&&(p8=!1),K={...K,status:a?`available`:`latest`,localVersion:t,remoteVersion:i,hasUpdate:a,source:r.source,error:``,checkedAt:Date.now()},y8(K),a&&g8(`发现新版本：v${t} → v${i} (${r.source})`),_8(),b8()}catch{}try{let n=await rx(6e3);if(n){let r=!n.isUpToDate;return e&&r&&(p8=!1),K={...K,status:r?`available`:`latest`,localVersion:t,remoteVersion:r?`新提交`:t,hasUpdate:r,source:`native-git`,commitHash:n.currentCommitHash,branch:n.currentBranchName||Eb,remoteUrl:n.remoteUrl||e8,error:``,checkedAt:Date.now()},y8(K),_8(),b8()}}catch{}return K={...K,status:`error`,localVersion:t,hasUpdate:!1,error:`无法连接更新源，请检查网络或稍后再试`,checkedAt:Date.now()},y8(K),_8(),b8()})().finally(()=>{c8=null})}function ax(e,t){if(!e)return``;let n=String(e).split(/\r?\n/),r=String(t??``).replace(/^v/i,``),i=/^#{1,3}\s+.*$/,a=-1,o=n.length;for(let e=0;e<n.length;e++)if(i.test(n[e])){if(a===-1)(!r||n[e].includes(r))&&(a=e);else{o=e;break}}if(a===-1){for(let e=0;e<n.length;e++)if(i.test(n[e])){if(a===-1)a=e;else{o=e;break}}}return a===-1?n.slice(0,12).join(`
`).trim():n.slice(a,o).join(`
`).trim()}async function ox(){return K.notesLoaded?K.notes:m8||(m8=(async()=>{let e=Date.now().toString(36);for(let t of[`https://raw.githubusercontent.com/${wb}/${Tb}/${Eb}/CHANGELOG.md?t=${e}`,`https://cdn.jsdelivr.net/gh/${wb}/${Tb}@${Eb}/CHANGELOG.md`])try{let e=ax(await nx(t,3800),K.remoteVersion);if(e)return K.notes=e,K.notesLoaded=!0,e}catch{}try{let e=await tx(`https://api.github.com/repos/${wb}/${Tb}/commits?sha=${Eb}&per_page=5`,4e3);if(Array.isArray(e)&&e.length>0){let t=e.map(e=>{let t=String(e?.sha??``).slice(0,7),n=String(e?.commit?.message??``).split(/\r?\n/)[0].trim();return n?`• [${t}] ${n}`:``}).filter(Boolean);if(t.length>0)return K.notes=t.join(`
`),K.notesLoaded=!0,K.notes}}catch{}return K.notes=``,K.notesLoaded=!0,``})().finally(()=>{m8=null}))}async function sx(e){try{return(await e.text()).trim()||e.statusText||`HTTP ${e.status}`}catch{return e.statusText||`HTTP ${e.status}`}}async function cx(){let e=m();if(!e||typeof e.getRequestHeaders!=`function`)throw Error(`未能连接酒馆服务，请刷新页面后重试`);let{externalId:t,isGlobal:n}=await E8();if(n&&!ex())throw Error(`当前账号无管理员权限，无法更新全局扩展`);let r=await fetch(`/api/extensions/update`,{method:`POST`,headers:e.getRequestHeaders(),body:JSON.stringify({extensionName:t,global:n})});if(!r.ok){let e=await sx(r);throw Error(e)}let i=await r.json();return i?.isUpToDate?(K={...K,status:`latest`,hasUpdate:!1,checkedAt:Date.now()},y8(K),_8(),{isUpToDate:!0,shortCommitHash:String(i?.shortCommitHash??``)}):(K={...K,status:`latest`,hasUpdate:!1,checkedAt:Date.now()},y8(K),{isUpToDate:!1,shortCommitHash:String(i?.shortCommitHash??``)})}async function lx(){let e=m();if(!e||typeof e.getRequestHeaders!=`function`)throw Error(`未能连接酒馆服务，请刷新页面后重试`);let{externalId:t,isGlobal:n}=await E8();if(n&&!ex())throw Error(`当前账号无管理员权限，无法重装全局扩展`);let r=K.remoteUrl||e8,i=K.branch||Eb;try{let e=await rx();e?.remoteUrl&&(r=e.remoteUrl),e?.currentBranchName&&(i=e.currentBranchName)}catch{}let a=await fetch(`/api/extensions/delete`,{method:`POST`,headers:e.getRequestHeaders(),body:JSON.stringify({extensionName:t,global:n})});if(!a.ok)throw Error(`卸载旧版本失败：${await sx(a)}`);let o=await fetch(`/api/extensions/install`,{method:`POST`,headers:e.getRequestHeaders(),body:JSON.stringify({url:r,global:n,branch:i})});if(!o.ok)throw Error(`重新安装失败：${await sx(o)}`);return K={...K,status:`latest`,hasUpdate:!1,checkedAt:Date.now()},y8(K),{remoteUrl:r,branch:i}}function ux(){return u8&&document.body.contains(u8)||(u8=document.createElement(`div`),u8.id=t8,u8.className=`st-shell-root`,u8.setAttribute(`aria-hidden`,`true`),u8.addEventListener(`click`,e=>{if(e.target===u8&&!f8){mx();return}let t=e.target.closest(`[data-upd-act]`);if(!t)return;let n=t.dataset.updAct;n===`close`?f8||mx():n===`dismiss`?f8||(p8=!0,_8(),mx()):n===`confirm-update`?fx(!1):n===`reinstall`?fx(!0):n===`reload-now`&&(clearTimeout(h8),window.location.reload())}),document.body.appendChild(u8)),u8}function dx({phase:e=`confirm`,message:t=``,errorDetail:n=``,showNotesLoading:r=!1}={}){let i=ux(),a=K,o=a.localVersion?`v${a.localVersion.replace(/^v/i,``)}`:`v${Cb}`,s=a.remoteVersion?a.remoteVersion===`新提交`?`最新版本`:`v${a.remoteVersion.replace(/^v/i,``)}`:`最新版本`,l=``;if(e===`confirm`){let e=r?`<div class="st-upd-notes is-loading"><i class="fa-solid fa-spinner fa-spin"></i> 正在获取更新说明…</div>`:a.notes?`<div class="st-upd-notes"><div class="st-upd-notes-h">最近更新内容</div><pre class="st-upd-notes-pre">${c(a.notes)}</pre></div>`:``;l=`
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
                <button type="button" class="st-icon-btn" data-upd-act="close" title="关闭"${f8?` disabled`:``}>
                    <i class="fa-solid fa-xmark"></i>
                </button>
            </header>
            <div class="st-upd-body">${l}</div>
            <footer class="st-upd-foot">${u}</footer>
        </div>
    `}async function fx(e){if(!f8){f8=!0,dx({phase:`running`,message:e?`正在重新安装最新版本，请勿关闭页面…`:`正在下载并应用更新，请稍候…`});try{if(e){await lx(),f8=!1,dx({phase:`done`,message:`已重新安装最新版本，3 秒后自动刷新页面…`}),globalThis.toastr?.success?.(`BetterTavern UI 已重装完成，即将刷新页面`),clearTimeout(h8),h8=window.setTimeout(()=>window.location.reload(),3e3);return}let t=await cx();if(f8=!1,t.isUpToDate){dx({phase:`uptodate`,message:`当前已是最新版本；若版本号未刷新，重新加载页面即可。`}),globalThis.toastr?.info?.(`BetterTavern UI 已是最新版本`);return}let n=t.shortCommitHash?`（${t.shortCommitHash}）`:``;dx({phase:`done`,message:`已成功更新至最新版本${n}，3 秒后自动刷新页面…`}),globalThis.toastr?.success?.(`BetterTavern UI 更新成功${n}，即将刷新页面`),clearTimeout(h8),h8=window.setTimeout(()=>window.location.reload(),3e3)}catch(e){f8=!1,g8(`更新失败:`,e),dx({phase:`error`,errorDetail:e?.message||String(e)})}}}function px(){let e=ux();d8=!0,e.classList.add(`is-open`),e.setAttribute(`aria-hidden`,`false`);let t=!K.notesLoaded;dx({phase:`confirm`,showNotesLoading:t}),t&&ox().then(()=>{d8&&!f8&&dx({phase:`confirm`,showNotesLoading:!1})})}function mx(){u8&&!f8&&(d8=!1,u8.classList.remove(`is-open`),u8.setAttribute(`aria-hidden`,`true`))}function hx(){return d8?(f8||mx(),!0):!1}var gx={id:`theme`,label:`跟随主题`,icon:`fa-solid fa-circle-half-stroke`,category:`native`,description:`跟随酒馆当前主题与自定义样式`,preview:{bg:`#232630`,card:`#f4f6fa`,accent:`#4e94ff`,style:`split`},capabilities:{shell:!1,reader:!1}};function _x(e,t,n){return Math.min(n,Math.max(t,e))}function vx(e,t=`#6ca8ff`){let n=String(e??``).trim().replace(/^#/,``);return/^[0-9a-f]{3}$/i.test(n)?`#${n[0]}${n[0]}${n[1]}${n[1]}${n[2]}${n[2]}`.toLowerCase():/^[0-9a-f]{6}$/i.test(n)?`#${n}`.toLowerCase():t}function yx(e){let t=vx(e,`#6ca8ff`).slice(1);return{r:Number.parseInt(t.slice(0,2),16),g:Number.parseInt(t.slice(2,4),16),b:Number.parseInt(t.slice(4,6),16)}}function bx({r:e,g:t,b:n}){let r=e=>_x(Math.round(e),0,255).toString(16).padStart(2,`0`);return`#${r(e)}${r(t)}${r(n)}`}function xx({r:e,g:t,b:n}){let r=_x(e,0,255)/255,i=_x(t,0,255)/255,a=_x(n,0,255)/255,o=Math.max(r,i,a),s=Math.min(r,i,a),c=(o+s)/2;if(o===s)return{h:0,s:0,l:c};let l=o-s,u=c>.5?l/(2-o-s):l/(o+s),d=0;return d=o===r?((i-a)/l+(i<a?6:0))*60:o===i?((a-r)/l+2)*60:((r-i)/l+4)*60,{h:(d+360)%360,s:u,l:c}}function Sx({h:e,s:t,l:n}){let r=(e%360+360)%360,i=_x(t,0,1),a=_x(n,0,1);if(i===0){let e=Math.round(a*255);return{r:e,g:e,b:e}}let o=a<.5?a*(1+i):a+i-a*i,s=2*a-o,c=e=>{let t=e;return t<0&&(t+=1),t>1&&--t,t<1/6?s+(o-s)*6*t:t<.5?o:t<2/3?s+(o-s)*(2/3-t)*6:s},l=r/360;return{r:Math.round(c(l+1/3)*255),g:Math.round(c(l)*255),b:Math.round(c(l-1/3)*255)}}function Cx(e,t,n){let r=_x(n,0,1);return{r:Math.round(e.r*(1-r)+t.r*r),g:Math.round(e.g*(1-r)+t.g*r),b:Math.round(e.b*(1-r)+t.b*r)}}function wx(e,t,n){return bx(Cx(yx(e),yx(t),n))}function Tx(e,t=1){let n=typeof e==`string`?yx(e):e,r=_x(Number(t),0,1),i=r>=1?`1`:Number(r.toFixed(3)).toString();return`rgba(${Math.round(n.r)}, ${Math.round(n.g)}, ${Math.round(n.b)}, ${i})`}function Ex(e){let t=typeof e==`string`?yx(e):e,n=e=>{let t=_x(e,0,255)/255;return t<=.03928?t/12.92:((t+.055)/1.055)**2.4};return .2126*n(t.r)+.7152*n(t.g)+.0722*n(t.b)}function e5(e,t){let n=Ex(e),r=Ex(t),i=Math.max(n,r),a=Math.min(n,r);return(i+.05)/(a+.05)}function t5(e,t,n=4.5,r=null){let i=yx(t),a=yx(e);if(e5(a,i)>=n)return bx(a);let o=xx(a),s=r===null?Ex(i)>.42:r,c=s?-.025:.025,l=o.l;for(let e=0;e<40;e++){l=_x(l+c,.06,.96);let e=Sx({h:o.h,s:o.s,l});if(e5(e,i)>=n)return bx(e);if(l<=.06||l>=.96)break}return s?`#141923`:`#f4f7fb`}function n5(e,t=`#121722`,n=`#ffffff`){let r=yx(e);return e5(yx(t),r)>=e5(yx(n),r)?t:n}var r5=[{id:`snow`,label:`纯净雪白`,title:`清爽高对比浅灰白，经典极简默认配色`,tone:`light`,swatch:`linear-gradient(135deg, #ffffff 0%, #e9edf4 100%)`,accent:`#0066cc`,bgSolid:`#f7f8fa`,bgRail:`#eff1f5`,bgSide:`#f5f7fa`,bgMain:`#ffffff`,bgCard:`#ffffff`,bgCardHover:`#f7f9fc`,bgInput:`#f1f4f9`,fg:`#181c24`,fg2:`#525a68`,fg3:`#838c9c`,line:`#e3e7ef`,lineStrong:`#cdd3df`,hover:`#eceff5`,bootBg:`#f3f4f7`},{id:`ivory`,label:`暖米象牙`,title:`柔和低蓝光暖象牙白，长时间浏览更护眼`,tone:`light`,swatch:`linear-gradient(135deg, #fdfcf8 0%, #ede8dc 100%)`,accent:`#3b6998`,bgSolid:`#f6f3ec`,bgRail:`#ede9df`,bgSide:`#f3f0e8`,bgMain:`#fbf9f4`,bgCard:`#ffffff`,bgCardHover:`#f6f3ec`,bgInput:`#efece3`,fg:`#25231f`,fg2:`#5c584f`,fg3:`#8c867a`,line:`#e6e1d5`,lineStrong:`#d2cbbd`,hover:`#ebe6db`,bootBg:`#f5f2ea`},{id:`sage`,label:`清岚薄荷`,title:`淡雅薄荷雾青，静谧柔和不刺眼`,tone:`light`,swatch:`linear-gradient(135deg, #f6fbf8 0%, #d8eae2 100%)`,accent:`#237860`,bgSolid:`#eef4f1`,bgRail:`#e4ede8`,bgSide:`#ebf2ee`,bgMain:`#f6faf8`,bgCard:`#ffffff`,bgCardHover:`#eff6f2`,bgInput:`#e7f0eb`,fg:`#182420`,fg2:`#4a6058`,fg3:`#7a9087`,line:`#d8e5de`,lineStrong:`#bfd2c8`,hover:`#e3ede8`,bootBg:`#eef4f1`},{id:`mist`,label:`微薰雾蓝`,title:`淡冷灰蓝极简风，通透理性`,tone:`light`,swatch:`linear-gradient(135deg, #f6f8fd 0%, #dce4f4 100%)`,accent:`#3560c4`,bgSolid:`#eef2f8`,bgRail:`#e5ebf5`,bgSide:`#ecf0f7`,bgMain:`#f7f9fd`,bgCard:`#ffffff`,bgCardHover:`#f0f4fb`,bgInput:`#e8eef7`,fg:`#192030`,fg2:`#4d5870`,fg3:`#7e8aa3`,line:`#dce3f0`,lineStrong:`#c4cfe3`,hover:`#e4ebf6`,bootBg:`#eef2f8`},{id:`slate`,label:`深空石板`,title:`现代极简中性深灰，耐看百搭`,tone:`dark`,swatch:`linear-gradient(135deg, #2b303b 0%, #171920 100%)`,accent:`#5496ff`,bgSolid:`#181a20`,bgRail:`#13151a`,bgSide:`#171920`,bgMain:`#1c1f26`,bgCard:`#232730`,bgCardHover:`#2a2f3a`,bgInput:`#14161c`,fg:`#eceef3`,fg2:`rgba(236, 238, 243, 0.72)`,fg3:`rgba(236, 238, 243, 0.48)`,line:`rgba(255, 255, 255, 0.085)`,lineStrong:`rgba(255, 255, 255, 0.16)`,hover:`rgba(255, 255, 255, 0.065)`,bootBg:`#181a20`},{id:`carbon`,label:`纯黑曜碳`,title:`深邃高对比炭黑，适合 OLED 与夜间阅读`,tone:`dark`,swatch:`linear-gradient(135deg, #22252b 0%, #0d0e11 100%)`,accent:`#68a4ff`,bgSolid:`#0f1013`,bgRail:`#0a0b0d`,bgSide:`#101216`,bgMain:`#131519`,bgCard:`#1a1d23`,bgCardHover:`#22262e`,bgInput:`#0c0d10`,fg:`#f0f2f6`,fg2:`rgba(240, 242, 246, 0.72)`,fg3:`rgba(240, 242, 246, 0.46)`,line:`rgba(255, 255, 255, 0.09)`,lineStrong:`rgba(255, 255, 255, 0.17)`,hover:`rgba(255, 255, 255, 0.07)`,bootBg:`#0f1013`},{id:`nord`,label:`北欧极夜`,title:`冷调黛蓝灰极简配色，温润沉静`,tone:`dark`,swatch:`linear-gradient(135deg, #3b4456 0%, #232834 100%)`,accent:`#82bdd9`,bgSolid:`#232834`,bgRail:`#1d212b`,bgSide:`#212632`,bgMain:`#272d3a`,bgCard:`#2f3646`,bgCardHover:`#374052`,bgInput:`#1d222c`,fg:`#e6ecf5`,fg2:`rgba(230, 236, 245, 0.74)`,fg3:`rgba(230, 236, 245, 0.5)`,line:`rgba(216, 226, 244, 0.1)`,lineStrong:`rgba(216, 226, 244, 0.19)`,hover:`rgba(130, 189, 217, 0.1)`,bootBg:`#232834`},{id:`espresso`,label:`暖棕咖墨`,title:`低蓝光深褐暖墨，夜间舒适不冷冽`,tone:`dark`,swatch:`linear-gradient(135deg, #3c342d 0%, #1d1916 100%)`,accent:`#d2935e`,bgSolid:`#1d1a17`,bgRail:`#161411`,bgSide:`#1b1815`,bgMain:`#211e1a`,bgCard:`#2a2621`,bgCardHover:`#332e28`,bgInput:`#171412`,fg:`#ebe5dc`,fg2:`rgba(235, 229, 220, 0.74)`,fg3:`rgba(235, 229, 220, 0.48)`,line:`rgba(235, 225, 210, 0.1)`,lineStrong:`rgba(235, 225, 210, 0.19)`,hover:`rgba(210, 147, 94, 0.1)`,bootBg:`#1d1a17`}],i5=new Map(r5.map(e=>[e.id,e])),a5={preset:`snow`,accent:`#0066cc`};function o5(e){let t=i5.get(e?.preset)||r5[0],n=t.tone===`light`,r=vx(e?.accent,t.accent),i=t5(r,t.bgMain,n?4.2:4.6,n),a=n?t5(wx(i,`#000000`,.1),t.bgSide,4.8,!0):t5(wx(i,`#ffffff`,.14),t.bgMain,5.2,!1),o=n?t5(r,`#ffffff`,3.8,!0):i,s=wx(o,n?`#000000`:`#ffffff`,.12),c=n5(o,`#12151c`,`#ffffff`),l={"--sh-bg-solid":t.bgSolid,"--sh-bg-rail":t.bgRail,"--sh-bg-side":t.bgSide,"--sh-bg-main":t.bgMain,"--sh-bg-card":t.bgCard,"--sh-bg-card-hover":t.bgCardHover,"--sh-bg-input":t.bgInput,"--sh-fg":t.fg,"--sh-fg2":t.fg2,"--sh-fg3":t.fg3,"--sh-line":t.line,"--sh-line-strong":t.lineStrong,"--sh-hover":t.hover,"--sh-inset-hi":n?`rgba(255, 255, 255, 0.94)`:`rgba(255, 255, 255, 0.05)`,"--sh-accent":i,"--sh-accent-fg":a,"--sh-ring":Tx(i,n?.22:.3),"--sh-sel-bg":Tx(i,n?.1:.16),"--sh-sel-line":Tx(i,n?.42:.48),"--sh-sel-fg":t.fg,"--sh-primary":o,"--sh-primary-fg":c,"--sh-primary-hover":s,"--sh-danger":n?`#d9383a`:`#ef6668`,"--sh-danger-bg":n?`rgba(217, 56, 58, 0.09)`:`rgba(239, 102, 104, 0.15)`,"--sh-danger-line":n?`rgba(217, 56, 58, 0.3)`:`rgba(239, 102, 104, 0.38)`,"--sh-warn":n?`#b8640b`:`#e5a44c`,"--sh-shadow-xs":n?`0 1px 2px rgba(15, 23, 42, 0.06)`:`0 1px 2px rgba(0, 0, 0, 0.34)`,"--sh-shadow-sm":n?`0 2px 8px rgba(15, 23, 42, 0.07), inset 0 1px 0 rgba(255, 255, 255, 0.9)`:`0 2px 8px rgba(0, 0, 0, 0.38), inset 0 1px 0 rgba(255, 255, 255, 0.04)`,"--sh-shadow-md":n?`0 10px 28px rgba(15, 23, 42, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.95)`:`0 10px 28px rgba(0, 0, 0, 0.48), inset 0 1px 0 rgba(255, 255, 255, 0.05)`,"--sh-backdrop":n?`rgba(15, 23, 42, 0.28)`:`rgba(4, 6, 12, 0.6)`},u={"--SmartThemeBlurTintColor":t.bgCard,"--SmartThemeChatTintColor":t.bgSide,"--SmartThemeUserMesBlurTintColor":t.bgInput,"--SmartThemeBotMesBlurTintColor":t.bgCard,"--chat-tint-color":t.bgMain,"--blur-tint-color":t.bgSide};return{tone:t.tone,bootBg:t.bootBg,preview:{bg:t.bgRail,card:t.bgCard,accent:i,style:`flat`},vars:l,nativeOverrides:u,preset:t}}var s5={id:`light`,label:`极简`,icon:`fa-regular fa-sun`,category:`minimal`,surfaceStyle:`flat`,iconSet:`default`,description:`简洁纯色风格，内置多套明暗配色，仅美化书架与设置页`,optionsTitle:`极简配色`,preview:{bg:`#eff1f5`,card:`#ffffff`,accent:`#0066cc`,style:`flat`},capabilities:{shell:!0,reader:!1},defaultOptions:a5,normalizeOptions(e){let t=i5.has(e?.preset)?e.preset:a5.preset,n=i5.get(t);return{preset:t,accent:vx(e?.accent,n.accent)}},controls:[{type:`swatches`,key:`preset`,label:`精选纯色`,desc:`选择浅色或深色极简基调`,items:r5.map(e=>({id:e.id,label:e.label,title:e.title,swatch:e.swatch,accent:e.accent,patch:{accent:e.accent}}))},{type:`color`,key:`accent`,label:`强调色`,desc:`自定义按钮与高亮颜色`}],getLabel(e){return`极简 · ${(i5.get(e?.preset)||r5[0]).label}`},getIcon(e){return(i5.get(e?.preset)||r5[0]).tone===`dark`?`fa-solid fa-moon`:`fa-regular fa-sun`},getPreview(e){return o5(e).preview},getBootBg(e){return o5(e).bootBg},resolveTokens(e){let t=o5(e);return{tone:t.tone,vars:t.vars,nativeOverrides:t.nativeOverrides}}};function c5({name:e,commentTitle:t,colorScheme:n,rev:r=5,ril:i,rd:a,scrollbarColor:o,chatBg:s,avatarShadow:c,mesBlockShadow:l,dashFillHex:u,dashFillOpacity:d,blockquoteNestedBg:f,blockquoteNestedBorder:p,linkUnderlineColor:m,codeBg:h,codeBorder:g,preBg:_,preBorder:v,hljs:y,thBg:b,selectionBg:x,reasoningHeaderBg:S,reasoningBodyBg:C,sendFormBg:w,sendFormShadow:T,textareaBg:E,textareaBorder:D,textareaPlaceholder:ee,qrBtnBg:O,nativeColors:k}){let te=encodeURIComponent(u),ne=`/* BetterTavern Built-in Theme: ${t} [btu-rev:${r}] */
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
}`;return{name:e,blur_strength:0,main_text_color:k.mainText,italics_text_color:k.italicsText,underline_text_color:k.underlineText,quote_text_color:k.quoteText,blur_tint_color:k.blurTint,chat_tint_color:k.chatTint,user_mes_blur_tint_color:k.userMesBlurTint,bot_mes_blur_tint_color:k.botMesBlurTint,shadow_color:`rgba(0, 0, 0, 0)`,shadow_width:0,border_color:k.border,font_scale:1,fast_ui_mode:!1,waifuMode:!1,avatar_style:0,chat_display:0,noShadows:!0,chat_width:50,timer_enabled:!1,timestamps_enabled:!0,timestamp_model_icon:!1,mesIDDisplay_enabled:!0,hideChatAvatars_enabled:!1,message_token_count_enabled:!1,expand_message_actions:!1,custom_css:ne}}var l5=`BetterTavern - 文库纸`,u5=`BetterTavern - 暮色纸`,d5=5;function f5(){return c5({name:l5,commentTitle:`文库纸 (Paper)`,colorScheme:`light`,rev:d5,ril:{paper:`#e4dfd5`,paperSoft:`rgba(236, 232, 224, 0.94)`,paperDeep:`rgba(220, 214, 202, 0.94)`,ink:`#2c3036`,inkSoft:`rgba(44, 48, 54, 0.58)`,inkFaint:`rgba(44, 48, 54, 0.16)`,navy:`#4a6984`,navyFaint:`rgba(74, 105, 132, 0.09)`,apricot:`#c68263`,apricotFaint:`rgba(198, 130, 99, 0.22)`,rule:`#4a6984`,noteBg:`rgba(255, 253, 248, 0.42)`,noteShadow:`0 1px 2px rgba(44, 48, 54, 0.1)`},rd:{surface:`rgba(245, 242, 235, 0.95)`,hover:`rgba(232, 227, 217, 0.98)`,fg:`#2c3036`,fgMuted:`rgba(44, 48, 54, 0.68)`,border:`rgba(44, 48, 54, 0.18)`,accent:`#4a6984`,accentBg:`rgba(74, 105, 132, 0.14)`,accentBorder:`rgba(74, 105, 132, 0.46)`,shadow:`0 4px 14px rgba(44, 48, 54, 0.1), inset 0 1px 0 rgba(255, 253, 248, 0.88)`},scrollbarColor:`#7d7e87`,chatBg:`rgba(228, 223, 213, 0.95)`,avatarShadow:`0 0 0 1px var(--ril-ink-faint), 0 1px 3px rgba(44, 48, 54, 0.16)`,mesBlockShadow:`0 1px 2px rgba(44, 48, 54, 0.04)`,dashFillHex:`#4A6984`,dashFillOpacity:`0.5`,blockquoteNestedBg:`rgba(74, 105, 132, 0.05)`,blockquoteNestedBorder:`rgba(74, 105, 132, 0.45)`,linkUnderlineColor:`rgba(74, 105, 132, 0.4)`,codeBg:`rgba(44, 48, 54, 0.06)`,codeBorder:`rgba(44, 48, 54, 0.1)`,preBg:`rgba(44, 48, 54, 0.05)`,preBorder:`rgba(44, 48, 54, 0.12)`,hljs:{comment:`#98938a`,keyword:`#4a6984`,string:`#5f7a57`,number:`#b4714f`,title:`#35566e`,type:`#7a5a8e`,variable:`#2c3036`,deletion:`#a85d5d`},thBg:`rgba(74, 105, 132, 0.09)`,selectionBg:`rgba(74, 105, 132, 0.25)`,reasoningHeaderBg:`rgba(74, 105, 132, 0.14)`,reasoningBodyBg:`rgba(74, 105, 132, 0.07)`,sendFormBg:`rgba(236, 232, 224, 0.97)`,sendFormShadow:`0 -1px 4px rgba(44, 48, 54, 0.05)`,textareaBg:`rgba(255, 255, 255, 0.55)`,textareaBorder:`rgba(44, 48, 54, 0.14)`,textareaPlaceholder:`rgba(44, 48, 54, 0.42)`,qrBtnBg:`rgba(255, 253, 248, 0.72)`,nativeColors:{mainText:`rgba(44, 48, 54, 1)`,italicsText:`rgba(74, 105, 132, 1)`,underlineText:`rgba(198, 130, 99, 1)`,quoteText:`rgba(74, 105, 132, 1)`,blurTint:`rgba(236, 232, 224, 0.97)`,chatTint:`rgba(228, 223, 213, 0.95)`,userMesBlurTint:`rgba(236, 232, 224, 0.94)`,botMesBlurTint:`rgba(220, 214, 202, 0.94)`,border:`rgba(44, 48, 54, 0.16)`}})}function p5(){return c5({name:u5,commentTitle:`暮色纸 (Dusk)`,colorScheme:`dark`,rev:d5,ril:{paper:`#1a1e24`,paperSoft:`rgba(38, 44, 52, 0.94)`,paperDeep:`rgba(29, 34, 41, 0.94)`,ink:`#c9c5be`,inkSoft:`rgba(201, 197, 190, 0.54)`,inkFaint:`rgba(201, 197, 190, 0.14)`,navy:`#7395b3`,navyFaint:`rgba(115, 149, 179, 0.1)`,apricot:`#c68263`,apricotFaint:`rgba(198, 130, 99, 0.26)`,rule:`#7395b3`,noteBg:`rgba(255, 255, 255, 0.04)`,noteShadow:`0 1px 3px rgba(0, 0, 0, 0.35)`},rd:{surface:`rgba(32, 37, 45, 0.95)`,hover:`rgba(44, 51, 61, 0.98)`,fg:`#d4d0c8`,fgMuted:`rgba(201, 197, 190, 0.72)`,border:`rgba(201, 197, 190, 0.16)`,accent:`#7395b3`,accentBg:`rgba(115, 149, 179, 0.18)`,accentBorder:`rgba(115, 149, 179, 0.48)`,shadow:`0 4px 16px rgba(0, 0, 0, 0.44), inset 0 1px 0 rgba(255, 255, 255, 0.05)`},scrollbarColor:`#7d7e87`,chatBg:`rgba(26, 30, 36, 0.95)`,avatarShadow:`0 0 0 1px var(--ril-ink-faint), 0 1px 3px rgba(0, 0, 0, 0.32)`,mesBlockShadow:`0 1px 2px rgba(0, 0, 0, 0.18)`,dashFillHex:`#7395B3`,dashFillOpacity:`0.55`,blockquoteNestedBg:`rgba(115, 149, 179, 0.06)`,blockquoteNestedBorder:`rgba(115, 149, 179, 0.5)`,linkUnderlineColor:`rgba(115, 149, 179, 0.45)`,codeBg:`rgba(201, 197, 190, 0.06)`,codeBorder:`rgba(201, 197, 190, 0.13)`,preBg:`rgba(201, 197, 190, 0.05)`,preBorder:`rgba(201, 197, 190, 0.13)`,hljs:{comment:`#837e76`,keyword:`#7395b3`,string:`#9dbe8e`,number:`#d9a184`,title:`#8fb0ce`,type:`#b39bc9`,variable:`#c9c5be`,deletion:`#c98a8a`},thBg:`rgba(115, 149, 179, 0.14)`,selectionBg:`rgba(115, 149, 179, 0.3)`,reasoningHeaderBg:`rgba(115, 149, 179, 0.14)`,reasoningBodyBg:`rgba(115, 149, 179, 0.08)`,sendFormBg:`rgba(28, 32, 39, 0.97)`,sendFormShadow:`0 -1px 6px rgba(0, 0, 0, 0.28)`,textareaBg:`rgba(201, 197, 190, 0.07)`,textareaBorder:`rgba(201, 197, 190, 0.14)`,textareaPlaceholder:`rgba(201, 197, 190, 0.38)`,qrBtnBg:`rgba(38, 44, 52, 0.9)`,nativeColors:{mainText:`rgba(201, 197, 190, 1)`,italicsText:`rgba(115, 149, 179, 1)`,underlineText:`rgba(198, 130, 99, 1)`,quoteText:`rgba(115, 149, 179, 1)`,blurTint:`rgba(28, 32, 39, 0.97)`,chatTint:`rgba(26, 30, 36, 0.95)`,userMesBlurTint:`rgba(38, 44, 52, 0.94)`,botMesBlurTint:`rgba(29, 34, 41, 0.94)`,border:`rgba(201, 197, 190, 0.14)`}})}var m5={"--sh-bg-solid":`#e4dfd5`,"--sh-bg-rail":`#dcd6ca`,"--sh-bg-side":`#e7e2d8`,"--sh-bg-main":`#ece8e0`,"--sh-bg-card":`#f5f2eb`,"--sh-bg-card-hover":`#ebe6dc`,"--sh-bg-input":`#e2ddd2`,"--sh-fg":`#2c3036`,"--sh-fg2":`#555c66`,"--sh-fg3":`#7c828c`,"--sh-line":`rgba(44, 48, 54, 0.14)`,"--sh-line-strong":`rgba(44, 48, 54, 0.24)`,"--sh-hover":`rgba(74, 105, 132, 0.085)`,"--sh-inset-hi":`rgba(255, 253, 248, 0.85)`,"--sh-accent":`#4a6984`,"--sh-accent-fg":`#3b5870`,"--sh-ring":`rgba(74, 105, 132, 0.24)`,"--sh-sel-bg":`rgba(74, 105, 132, 0.12)`,"--sh-sel-line":`rgba(74, 105, 132, 0.44)`,"--sh-sel-fg":`#2c3036`,"--sh-primary":`#4a6984`,"--sh-primary-fg":`#fffdf8`,"--sh-primary-hover":`#3b5870`,"--sh-danger":`#b84440`,"--sh-danger-bg":`rgba(184, 68, 64, 0.1)`,"--sh-danger-line":`rgba(184, 68, 64, 0.34)`,"--sh-warn":`#b66c49`,"--sh-shadow-xs":`0 1px 2px rgba(44, 48, 54, 0.07)`,"--sh-shadow-sm":`0 2px 8px rgba(44, 48, 54, 0.09), inset 0 1px 0 rgba(255, 253, 248, 0.8)`,"--sh-shadow-md":`0 10px 28px rgba(44, 48, 54, 0.14), inset 0 1px 0 rgba(255, 253, 248, 0.88)`,"--sh-backdrop":`rgba(44, 48, 54, 0.32)`},h5={"--SmartThemeEmColor":`#4a6984`,"--SmartThemeUnderlineColor":`#c68263`,"--SmartThemeQuoteColor":`#4a6984`,"--SmartThemeBorderColor":`rgba(44, 48, 54, 0.2)`,"--SmartThemeBlurTintColor":`#f5f2eb`,"--SmartThemeChatTintColor":`#ece8e0`,"--SmartThemeUserMesBlurTintColor":`#e7e2d8`,"--SmartThemeBotMesBlurTintColor":`#f5f2eb`,"--black30a":`rgba(44, 48, 54, 0.05)`,"--black50a":`rgba(44, 48, 54, 0.085)`,"--black70a":`rgba(44, 48, 54, 0.13)`,"--black90a":`rgba(44, 48, 54, 0.19)`,"--grey10":`#e3ded4`,"--grey30":`#cdc7ba`,"--grey30a":`rgba(44, 48, 54, 0.085)`,"--grey50":`#9398a0`,"--grey70":`#606770`,"--grey7070a":`rgba(44, 48, 54, 0.15)`,"--white20a":`rgba(44, 48, 54, 0.055)`,"--white30a":`rgba(44, 48, 54, 0.095)`,"--white50a":`rgba(44, 48, 54, 0.48)`,"--white70a":`rgba(44, 48, 54, 0.72)`,"--italics-text-color":`#4a6984`,"--quote-text-color":`#4a6984`,"--chat-tint-color":`#ece8e0`,"--blur-tint-color":`#f5f2eb`,"--border-color":`rgba(44, 48, 54, 0.22)`,"--button-hover-bg":`#e2ddd2`},g5={"--sh-bg-solid":`#1a1e24`,"--sh-bg-rail":`#14181e`,"--sh-bg-side":`#191d23`,"--sh-bg-main":`#1d2229`,"--sh-bg-card":`#262c34`,"--sh-bg-card-hover":`#2e3540`,"--sh-bg-input":`#15191f`,"--sh-fg":`#d4d0c8`,"--sh-fg2":`rgba(201, 197, 190, 0.74)`,"--sh-fg3":`rgba(201, 197, 190, 0.5)`,"--sh-line":`rgba(201, 197, 190, 0.11)`,"--sh-line-strong":`rgba(201, 197, 190, 0.2)`,"--sh-hover":`rgba(115, 149, 179, 0.11)`,"--sh-inset-hi":`rgba(255, 255, 255, 0.045)`,"--sh-accent":`#7395b3`,"--sh-accent-fg":`#8fb0ce`,"--sh-ring":`rgba(115, 149, 179, 0.3)`,"--sh-sel-bg":`rgba(115, 149, 179, 0.16)`,"--sh-sel-line":`rgba(115, 149, 179, 0.45)`,"--sh-sel-fg":`#e2ded6`,"--sh-primary":`#6387a7`,"--sh-primary-fg":`#f6f4ef`,"--sh-primary-hover":`#7395b3`,"--sh-danger":`#d97875`,"--sh-danger-bg":`rgba(217, 120, 117, 0.14)`,"--sh-danger-line":`rgba(217, 120, 117, 0.36)`,"--sh-warn":`#c68263`,"--sh-shadow-xs":`0 1px 2px rgba(0, 0, 0, 0.36)`,"--sh-shadow-sm":`0 2px 8px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.04)`,"--sh-shadow-md":`0 10px 28px rgba(0, 0, 0, 0.48), inset 0 1px 0 rgba(255, 255, 255, 0.05)`,"--sh-backdrop":`rgba(8, 11, 16, 0.62)`},_5={"--SmartThemeEmColor":`#7395b3`,"--SmartThemeUnderlineColor":`#c68263`,"--SmartThemeQuoteColor":`#7395b3`,"--SmartThemeBorderColor":`rgba(201, 197, 190, 0.18)`,"--grey30a":`rgba(201, 197, 190, 0.1)`,"--grey7070a":`rgba(201, 197, 190, 0.16)`,"--white20a":`rgba(201, 197, 190, 0.08)`,"--white30a":`rgba(201, 197, 190, 0.14)`,"--white50a":`rgba(201, 197, 190, 0.5)`,"--white70a":`rgba(201, 197, 190, 0.74)`};function v5(e){return e?.variant===`dusk`}var y5={id:`paper`,label:`纸质`,icon:`fa-solid fa-book-open`,category:`editorial`,surfaceStyle:`matte`,iconSet:`editorial`,description:`温暖再生纸与深色暮色双配色，支持同步至聊天页`,optionsTitle:`纸质配色`,shelfLayout:{aspectRatio:`5 / 7`,radiusCard:`10px`},variants:[{id:`paper`,label:`文库纸`,icon:`fa-solid fa-book-open`,swatch:`#e4dfd5`,preview:{bg:`#e4dfd5`,card:`#f5f2eb`,accent:`#4a6984`,style:`flat`}},{id:`dusk`,label:`暮色纸`,icon:`fa-regular fa-moon`,swatch:`#1c2026`,preview:{bg:`#1a1e24`,card:`#262c34`,accent:`#7395b3`,style:`flat`}}],preview:{bg:`#e4dfd5`,card:`#f5f2eb`,accent:`#4a6984`,style:`flat`},capabilities:{shell:!0,reader:!0},shellCss:`themes/skins/paper/shell.css`,defaultOptions:{variant:`paper`},normalizeOptions(e){return{variant:e?.variant===`dusk`?`dusk`:`paper`}},controls:[],nativeThemeName:l5,nativeThemeNames:[l5,u5],nativeThemeRev:d5,getLabel(e){return v5(e)?`暮色纸`:`文库纸`},getIcon(e){return v5(e)?`fa-regular fa-moon`:`fa-solid fa-book-open`},getPreview(e){return v5(e)?{bg:`#1a1e24`,card:`#262c34`,accent:`#7395b3`,style:`flat`}:{bg:`#e4dfd5`,card:`#f5f2eb`,accent:`#4a6984`,style:`flat`}},getNativeThemeName(e){return v5(e)?u5:l5},matchNativeThemeOptions(e){return e===`BetterTavern - 暮色纸`?{variant:`dusk`}:e===`BetterTavern - 文库纸`?{variant:`paper`}:null},getBootBg(e){return v5(e)?`#1a1e24`:`#ece8e0`},resolveTokens(e){return v5(e)?{tone:`dark`,vars:g5,nativeOverrides:_5}:{tone:`light`,vars:m5,nativeOverrides:h5}},buildNativeTheme(e){return v5(e)?p5():f5()}},b5=new URL(new URL(`wutong-rain.webp`,import.meta.url).href,``+import.meta.url).href,x5=new URL(new URL(`wutong-night.webp`,import.meta.url).href,``+import.meta.url).href,S5=[{id:`wutong-rain`,label:`梧桐雨`,type:`image`,srcUrl:b5,glassTint:[16,32,18],glassTintDeep:[10,22,12],highlightRoll:.1,topShade:.06,preview:{bg:`#34522f`,card:`rgba(255, 255, 255, 0.18)`,accent:`#ffffff`}},{id:`wutong-night`,label:`梧桐夜雨`,type:`image`,srcUrl:x5,glassTint:[10,22,14],glassTintDeep:[6,15,10],highlightRoll:0,topShade:0,preview:{bg:`#142419`,card:`rgba(255, 255, 255, 0.16)`,accent:`#ffffff`}},{id:`wallpaper`,label:`酒馆壁纸`,type:`wallpaper`,openModule:`backgrounds-button`,glassTint:[14,18,20],glassTintDeep:[10,14,16],highlightRoll:0,topShade:0,preview:{bg:`#161a1e`,card:`rgba(255, 255, 255, 0.14)`,accent:`#ffffff`}}],C5=new Map(S5.map(e=>[e.id,e])),w5=`wutong-rain`;function T5(e){return C5.has(String(e??``))}function E5(e){return C5.get(String(e??``))||S5[0]}var e7=`BetterTavern - 玻璃`;function t7(){return{name:e7,blur_strength:0,main_text_color:`rgba(244, 247, 249, 1)`,italics_text_color:`rgba(255, 255, 255, 0.74)`,underline_text_color:`rgba(255, 255, 255, 0.86)`,quote_text_color:`rgba(255, 255, 255, 1)`,blur_tint_color:`rgba(13, 24, 22, 0.62)`,chat_tint_color:`rgba(10, 18, 16, 0.0)`,user_mes_blur_tint_color:`rgba(255, 255, 255, 0.16)`,bot_mes_blur_tint_color:`rgba(13, 28, 24, 0.52)`,shadow_color:`rgba(0, 0, 0, 0.34)`,shadow_width:1,border_color:`rgba(255, 255, 255, 0.22)`,font_scale:1,fast_ui_mode:!1,waifuMode:!1,avatar_style:2,chat_display:0,noShadows:!1,chat_width:52,timer_enabled:!1,timestamps_enabled:!0,timestamp_model_icon:!1,mesIDDisplay_enabled:!1,hideChatAvatars_enabled:!1,message_token_count_enabled:!1,expand_message_actions:!1,custom_css:`/* BetterTavern Built-in Theme: 玻璃 (Glass) [btu-rev:4] */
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
}`}}var n7=new Set([`frosted`,`clear`]),r7=new Set([`off`,`drizzle`,`light`,`normal`,`heavy`]),i7={material:`clear`,rain:`drizzle`,wired:!1,artwork:w5};function a7(e,t){if(!t||typeof t!=`object`)return e;let n={...e};return!Object.hasOwn(t,`material`)&&Object.hasOwn(t,`frost`)?n.material=t.frost===`clear`||t.frost===`off`?`clear`:`frosted`:(t.material===`fine`||t.material===`coarse`)&&(n.material=`frosted`),!Object.hasOwn(t,`rain`)&&(Object.hasOwn(t,`weather`)||Object.hasOwn(t,`fx`)||Object.hasOwn(t,`fxIntensity`))&&(n.rain=t.weather===`none`||t.fx===`none`?`off`:t.fxIntensity===`low`?`drizzle`:t.fxIntensity===`high`?`heavy`:`drizzle`),!Object.hasOwn(t,`wired`)&&typeof t.pattern==`string`&&(n.wired=t.pattern===`wired`),!Object.hasOwn(t,`artwork`)&&t.backdrop===`wallpaper`&&(n.artwork=`wallpaper`),n}function o7(e){let t=e.material===`clear`,n=E5(e.artwork),r=t?`0px`:`18px`,i=t?`10px`:`26px`,a=t?`118%`:`138%`,o=`#121518`,s=t?`rgba(10, 14, 16, 0.22)`:`rgba(14, 18, 20, 0.44)`,c=t?`rgba(10, 14, 16, 0.20)`:`rgba(14, 18, 20, 0.42)`,l=t?`rgba(10, 14, 16, 0.16)`:`rgba(14, 18, 20, 0.36)`,u=t?`rgba(10, 14, 16, 0.14)`:`rgba(12, 16, 18, 0.18)`,d=t?`rgba(255, 255, 255, 0.08)`:`rgba(255, 255, 255, 0.10)`,f=t?`rgba(255, 255, 255, 0.14)`:`rgba(255, 255, 255, 0.16)`,p=t?`rgba(6, 10, 12, 0.26)`:`rgba(6, 10, 12, 0.34)`,m=t?`linear-gradient(158deg, rgba(16, 20, 22, 0.34), rgba(10, 14, 16, 0.46) 59%, rgba(12, 16, 18, 0.40))`:`linear-gradient(158deg, rgba(16, 20, 22, 0.46), rgba(10, 14, 16, 0.60) 59%, rgba(12, 16, 18, 0.52))`,h=t?`linear-gradient(158deg, rgba(14, 18, 20, 0.78), rgba(10, 14, 16, 0.86) 59%, rgba(12, 16, 18, 0.82))`:`linear-gradient(158deg, rgba(14, 18, 20, 0.82), rgba(10, 14, 16, 0.90) 59%, rgba(12, 16, 18, 0.86))`,g={"--sh-bg-solid":o,"--sh-bg-main":o,"--sh-bg-rail":s,"--sh-bg-side":c,"--sh-bg-card":d,"--sh-bg-card-hover":f,"--sh-bg-input":p,"--sh-bg-bar-float":`rgba(16, 22, 24, 0.50)`,"--sh-bg-drawer":`rgba(16, 21, 24, 0.58)`,"--sh-bar-blur":`blur(20px) saturate(142%)`,"--sh-bg-popover":`rgba(14, 17, 20, 0.93)`,"--sh-bg-modal":`rgba(14, 17, 20, 0.94)`,"--sh-scroll-track-main":`#121518`,"--sh-scroll-track-side":`#14181b`,"--sh-scroll-track-rail":`#121518`,"--sh-scroll-track-card":`#161a1e`,"--sh-scroll-track-input":`#101316`,"--sh-fg":`#ffffff`,"--sh-fg2":`rgba(255, 255, 255, 0.80)`,"--sh-fg3":`rgba(255, 255, 255, 0.54)`,"--sh-line":`rgba(255, 255, 255, 0.16)`,"--sh-line-strong":`rgba(255, 255, 255, 0.28)`,"--sh-hover":`rgba(255, 255, 255, 0.12)`,"--sh-inset-hi":`rgba(255, 255, 255, 0.28)`,"--sh-accent":`#ffffff`,"--sh-accent-fg":`#ffffff`,"--sh-ring":`rgba(255, 255, 255, 0.30)`,"--sh-sel-bg":`rgba(255, 255, 255, 0.20)`,"--sh-sel-line":`rgba(255, 255, 255, 0.46)`,"--sh-sel-fg":`#ffffff`,"--sh-primary":`rgba(255, 255, 255, 0.92)`,"--sh-primary-fg":`#121619`,"--sh-primary-hover":`#ffffff`,"--sh-danger":`#ff868c`,"--sh-danger-bg":`rgba(255, 110, 118, 0.18)`,"--sh-danger-line":`rgba(255, 134, 140, 0.44)`,"--sh-warn":`#ffd089`,"--sh-shadow-xs":`inset 0 0 0 1px rgba(255, 255, 255, 0.16), inset 0 1px 0 rgba(255, 255, 255, 0.24), 0 2px 8px rgba(0, 0, 0, 0.16)`,"--sh-shadow-sm":`inset 0 0 0 1px rgba(255, 255, 255, 0.18), inset 0 1px 0 rgba(255, 255, 255, 0.26), 0 8px 24px rgba(0, 0, 0, 0.24)`,"--sh-shadow-md":`0 18px 46px rgba(0, 0, 0, 0.34), 0 4px 12px rgba(0, 0, 0, 0.22)`,"--sh-backdrop":`rgba(4, 7, 9, 0.42)`,"--gl-ui-blur":r,"--gl-ui-blur-lg":i,"--gl-ui-sat":a,"--gl-spring":`cubic-bezier(0.2, 0.94, 0.32, 1.16)`,"--gl-settle":`cubic-bezier(0.22, 1, 0.36, 1)`,"--gl-text-shadow":`0 1px 3px rgba(0, 0, 0, 0.42)`,"--gl-surface-rail":s,"--gl-surface-side":c,"--gl-surface-head":l,"--gl-surface-ws-backdrop":u,"--gl-surface-float-glass":`linear-gradient(160deg, rgba(20, 26, 28, 0.42), rgba(12, 16, 18, 0.52))`,"--gl-surface-drawer-glass":`linear-gradient(158deg, rgba(22, 28, 30, 0.48), rgba(12, 16, 18, 0.60) 60%, rgba(16, 22, 24, 0.54))`,"--gl-surface-ws-shell":m,"--gl-surface-ws-read":h,"--gl-surface-tile":`linear-gradient(145deg, rgba(255, 255, 255, 0.14), rgba(255, 255, 255, 0.05))`,"--gl-surface-tile-hover":`linear-gradient(145deg, rgba(255, 255, 255, 0.22), rgba(255, 255, 255, 0.09))`,"--gl-surface-pill":`linear-gradient(160deg, rgba(255, 255, 255, 0.15), rgba(255, 255, 255, 0.06))`,"--gl-surface-active":`rgba(255, 255, 255, 0.22)`,"--gl-surface-groove":`rgba(4, 10, 12, 0.28)`,"--gl-surface-pop-shelf":t?`linear-gradient(158deg, rgba(18, 22, 24, 0.36), rgba(10, 14, 16, 0.48) 59%, rgba(12, 16, 18, 0.42))`:`linear-gradient(158deg, rgba(18, 22, 24, 0.46), rgba(10, 14, 16, 0.60) 59%, rgba(12, 16, 18, 0.52))`,"--gl-surface-modal-shelf":t?`linear-gradient(158deg, rgba(16, 20, 22, 0.44), rgba(10, 14, 16, 0.58) 59%, rgba(12, 16, 18, 0.50))`:`linear-gradient(158deg, rgba(16, 20, 22, 0.54), rgba(10, 14, 16, 0.68) 59%, rgba(12, 16, 18, 0.60))`,"--gl-surface-pop":t?`rgba(14, 18, 20, 0.86)`:`rgba(14, 18, 20, 0.90)`,"--gl-surface-modal":h,"--gl-edge":`inset 0 0 0 1px rgba(255, 255, 255, 0.17), inset 0 1px 0 rgba(255, 255, 255, 0.28)`,"--gl-edge-strong":`inset 0 0 0 1px rgba(255, 255, 255, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.46), inset 0 -1px 0 rgba(255, 255, 255, 0.10)`,"--gl-rim-grad":`linear-gradient(145deg, rgba(255, 255, 255, 0.92), rgba(255, 255, 255, 0.34) 32%, rgba(255, 255, 255, 0.12) 51%, rgba(255, 255, 255, 0.54) 91%, rgba(255, 255, 255, 0.82))`,"--gl-bloom":`radial-gradient(ellipse at 4% -16%, rgba(255, 255, 255, 0.20), transparent 52%)`,"--gl-group-sep":`rgba(255, 255, 255, 0.22)`},_={"--gl-rd-tint":Array.isArray(n.glassTint)?n.glassTint.join(`, `):`14, 18, 20`,"--gl-rd-tint-deep":Array.isArray(n.glassTintDeep)?n.glassTintDeep.join(`, `):`10, 14, 16`,"--gl-rd-a1":t?`0.44`:`0.50`,"--gl-rd-a2":t?`0.56`:`0.62`,"--gl-rd-a3":t?`0.50`:`0.56`,"--gl-rd-user-base-a":t?`0.34`:`0.40`,"--gl-rd-input-a1":t?`0.50`:`0.54`,"--gl-rd-input-a2":t?`0.60`:`0.64`};return{tone:`dark`,bootBg:o,preview:{bg:n.preview?.bg||`#34522f`,card:n.preview?.card||`rgba(255, 255, 255, 0.18)`,accent:n.preview?.accent||`#ffffff`,style:`glass`},vars:g,readerVars:_,nativeOverrides:{"--SmartThemeBlurTintColor":t?`rgba(10, 16, 18, 0.28)`:`rgba(12, 18, 20, 0.36)`,"--SmartThemeChatTintColor":t?`rgba(10, 14, 16, 0.24)`:`rgba(12, 16, 18, 0.40)`,"--SmartThemeUserMesBlurTintColor":t?`rgba(255, 255, 255, 0.09)`:`rgba(255, 255, 255, 0.11)`,"--SmartThemeBotMesBlurTintColor":t?`rgba(10, 16, 18, 0.26)`:`rgba(12, 18, 20, 0.34)`,"--chat-tint-color":t?`rgba(10, 14, 16, 0.24)`:`rgba(12, 16, 18, 0.40)`,"--blur-tint-color":t?`rgba(10, 16, 18, 0.28)`:`rgba(12, 18, 20, 0.36)`,"--grey10":`rgba(255, 255, 255, 0.10)`,"--grey30":`rgba(255, 255, 255, 0.18)`,"--greyCAIbg":`rgba(10, 16, 18, 0.30)`,"--black30a":`rgba(8, 12, 14, 0.20)`,"--black50a":`rgba(8, 12, 14, 0.34)`,"--black70a":`rgba(8, 12, 14, 0.48)`,"--black90a":`rgba(8, 12, 14, 0.62)`}}}var s7={id:`glass`,label:`玻璃`,badge:`耗性能`,icon:`fa-solid fa-droplet`,category:`fx`,surfaceStyle:`glass`,iconSet:`rounded`,keepFxBehindWorkspace:!0,keepFxInReader:!0,description:`通透磨砂玻璃与雨窗氛围，书架与聊天页同步生效（较耗性能）`,optionsTitle:`玻璃`,preview:{bg:`#34522f`,card:`rgba(255, 255, 255, 0.18)`,accent:`#ffffff`,style:`glass`},capabilities:{shell:!0,reader:!0},shellCss:`themes/skins/glass/shell.css`,nativeThemeName:e7,nativeThemeNames:[e7],nativeThemeRev:4,defaultOptions:i7,normalizeOptions(e,t=null){let n=a7(e||{},t);return{material:n7.has(n.material)?n.material:i7.material,rain:r7.has(n.rain)?n.rain:i7.rain,wired:typeof n.wired==`boolean`?n.wired:i7.wired,artwork:T5(n.artwork)?n.artwork:w5}},controls:[{type:`segment`,key:`material`,label:`玻璃质感`,desc:`切换界面的磨砂或透明效果`,options:[{value:`frosted`,label:`磨砂`},{value:`clear`,label:`透明`}]},{type:`segment`,key:`rain`,label:`窗面雨滴`,desc:`调整窗面雨滴的疏密程度`,options:[{value:`off`,label:`关闭`},{value:`drizzle`,label:`细雨`},{value:`light`,label:`小雨`},{value:`normal`,label:`中雨`},{value:`heavy`,label:`大雨`}]},{type:`toggle`,key:`wired`,label:`夹丝网格`,desc:`在玻璃背景上叠加细密的网格纹理`},{type:`segment`,key:`artwork`,label:`背景画面`,desc:`选择玻璃背后的风景画面`,options:S5.map(e=>({value:e.id,label:e.label,...e.openModule?{openModule:e.openModule}:null}))}],getBootBg(e){return o7(e).bootBg},getPreview(e){return o7(e).preview},getBodyAttrs(e){return{"data-glass-material":n7.has(e.material)?e.material:i7.material,"data-glass-rain":r7.has(e.rain)?e.rain:i7.rain,"data-glass-wired":e.wired?`1`:`0`,"data-glass-artwork":T5(e.artwork)?e.artwork:w5}},resolveTokens(e){let t=o7(e);return{tone:t.tone,vars:t.vars,readerVars:t.readerVars,nativeOverrides:t.nativeOverrides}},buildNativeTheme(){return t7()},async mountFx(e,t){let{mountGlassStage:n}=await a(async()=>{let{mountGlassStage:e}=await import(`./chunks/gl-stage.D050ZO7i.js`);return{mountGlassStage:e}},__vite__mapDeps([0,1]),import.meta.url),r=n(e,t.getState());return r.setPaused(t.isPaused()),r}},c7={"--sh-bg-solid":`#f6efe3`,"--sh-bg-rail":`#ede2cf`,"--sh-bg-side":`#f3eadb`,"--sh-bg-main":`#faf4ea`,"--sh-bg-card":`#fffbf3`,"--sh-bg-card-hover":`#f7eedf`,"--sh-bg-input":`#efe4d3`,"--sh-fg":`#3b2b20`,"--sh-fg2":`#6d5443`,"--sh-fg3":`#967c68`,"--sh-line":`rgba(116, 79, 51, 0.16)`,"--sh-line-strong":`rgba(116, 79, 51, 0.28)`,"--sh-hover":`rgba(201, 109, 59, 0.09)`,"--sh-inset-hi":`rgba(255, 252, 245, 0.9)`,"--sh-accent":`#c96d3b`,"--sh-accent-fg":`#a65326`,"--sh-ring":`rgba(201, 109, 59, 0.26)`,"--sh-sel-bg":`rgba(201, 109, 59, 0.14)`,"--sh-sel-line":`rgba(201, 109, 59, 0.48)`,"--sh-sel-fg":`#3b2b20`,"--sh-primary":`#c96d3b`,"--sh-primary-fg":`#fffaf2`,"--sh-primary-hover":`#b45a2a`,"--sh-danger":`#c24343`,"--sh-danger-bg":`rgba(194, 67, 67, 0.11)`,"--sh-danger-line":`rgba(194, 67, 67, 0.35)`,"--sh-warn":`#c97b32`,"--sh-shadow-xs":`0 1px 2px rgba(72, 46, 26, 0.08)`,"--sh-shadow-sm":`0 3px 10px rgba(72, 46, 26, 0.09), inset 0 1px 0 rgba(255, 252, 245, 0.85)`,"--sh-shadow-md":`0 12px 30px rgba(72, 46, 26, 0.14)`,"--sh-backdrop":`rgba(59, 43, 32, 0.32)`},l7={"--SmartThemeEmColor":`#c96d3b`,"--SmartThemeUnderlineColor":`#d88c52`,"--SmartThemeQuoteColor":`#b45a2a`,"--SmartThemeBorderColor":`rgba(116, 79, 51, 0.22)`,"--SmartThemeBlurTintColor":`#fffbf3`,"--SmartThemeChatTintColor":`#faf4ea`,"--SmartThemeUserMesBlurTintColor":`#f3eadb`,"--SmartThemeBotMesBlurTintColor":`#fffbf3`,"--black30a":`rgba(72, 46, 26, 0.05)`,"--black50a":`rgba(72, 46, 26, 0.09)`,"--black70a":`rgba(72, 46, 26, 0.14)`,"--black90a":`rgba(72, 46, 26, 0.2)`,"--grey10":`#efe5d6`,"--grey30":`#decbb3`,"--grey30a":`rgba(116, 79, 51, 0.1)`,"--grey50":`#9c8370`,"--grey70":`#6d5443`,"--grey7070a":`rgba(116, 79, 51, 0.16)`,"--white20a":`rgba(116, 79, 51, 0.06)`,"--white30a":`rgba(116, 79, 51, 0.1)`,"--white50a":`rgba(116, 79, 51, 0.45)`},u7={"--sh-bg-solid":`#192030`,"--sh-bg-rail":`#131926`,"--sh-bg-side":`#171d2c`,"--sh-bg-main":`#1b2232`,"--sh-bg-card":`#232c41`,"--sh-bg-card-hover":`#2a354e`,"--sh-bg-input":`#141a28`,"--sh-fg":`#e6eefb`,"--sh-fg2":`#a8bad8`,"--sh-fg3":`#7689ab`,"--sh-line":`rgba(130, 174, 240, 0.16)`,"--sh-line-strong":`rgba(130, 174, 240, 0.28)`,"--sh-hover":`rgba(109, 182, 255, 0.11)`,"--sh-inset-hi":`rgba(216, 232, 255, 0.07)`,"--sh-accent":`#6db6ff`,"--sh-accent-fg":`#8ac7ff`,"--sh-ring":`rgba(109, 182, 255, 0.28)`,"--sh-sel-bg":`rgba(109, 182, 255, 0.16)`,"--sh-sel-line":`rgba(109, 182, 255, 0.48)`,"--sh-sel-fg":`#e6eefb`,"--sh-primary":`#58a4f2`,"--sh-primary-fg":`#0b1422`,"--sh-primary-hover":`#72b4f8`,"--sh-danger":`#ec6f78`,"--sh-danger-bg":`rgba(236, 111, 120, 0.14)`,"--sh-danger-line":`rgba(236, 111, 120, 0.36)`,"--sh-warn":`#e5aa58`,"--sh-shadow-xs":`0 1px 3px rgba(6, 10, 18, 0.35)`,"--sh-shadow-sm":`0 4px 14px rgba(6, 10, 18, 0.4), inset 0 1px 0 rgba(216, 232, 255, 0.06)`,"--sh-shadow-md":`0 14px 32px rgba(6, 10, 18, 0.56)`,"--sh-backdrop":`rgba(6, 10, 18, 0.56)`},d7={"--SmartThemeEmColor":`#6db6ff`,"--SmartThemeUnderlineColor":`#f0a6ca`,"--SmartThemeQuoteColor":`#8ac7ff`,"--SmartThemeBorderColor":`rgba(130, 174, 240, 0.2)`,"--SmartThemeBlurTintColor":`#232c41`,"--SmartThemeChatTintColor":`#1b2232`,"--SmartThemeUserMesBlurTintColor":`#28334c`,"--SmartThemeBotMesBlurTintColor":`#20283b`,"--black30a":`rgba(6, 10, 18, 0.24)`,"--black50a":`rgba(6, 10, 18, 0.38)`,"--black70a":`rgba(6, 10, 18, 0.54)`,"--black90a":`rgba(6, 10, 18, 0.72)`,"--grey10":`#29334a`,"--grey30":`#3b4866`,"--grey30a":`rgba(130, 174, 240, 0.14)`,"--grey50":`#697c9e`,"--grey70":`#99add0`,"--grey7070a":`rgba(130, 174, 240, 0.22)`,"--white20a":`rgba(216, 232, 255, 0.08)`,"--white30a":`rgba(216, 232, 255, 0.14)`,"--white50a":`rgba(216, 232, 255, 0.48)`};function f7(e){return c5(e===`bluecat`?{name:`BetterTavern - 蓝色猫`,commentTitle:`蓝色猫夜空物语`,colorScheme:`dark`,rev:`cat-blue-1`,ril:{paper:`#1b2232`,paperSoft:`#222b3e`,paperDeep:`#151b28`,ink:`#e4ecfa`,inkSoft:`#9fb3d4`,inkFaint:`rgba(130, 174, 240, 0.18)`,navy:`#6db6ff`,navyFaint:`rgba(109, 182, 255, 0.12)`,apricot:`#f0a6ca`,apricotFaint:`rgba(240, 166, 202, 0.12)`,rule:`rgba(130, 174, 240, 0.12)`,noteBg:`rgba(35, 44, 65, 0.94)`,noteShadow:`0 2px 6px rgba(6, 10, 18, 0.28)`},rd:{surface:`rgba(23, 29, 44, 0.94)`,hover:`rgba(109, 182, 255, 0.14)`,fg:`#e6eefb`,fgMuted:`#a8bad8`,border:`rgba(130, 174, 240, 0.22)`,accent:`#8ac7ff`,accentBg:`rgba(109, 182, 255, 0.18)`,accentBorder:`rgba(109, 182, 255, 0.48)`,shadow:`0 4px 16px rgba(6, 10, 18, 0.44)`},scrollbarColor:`#5c7094`,chatBg:`rgba(27, 34, 50, 0.96)`,avatarShadow:`0 0 0 2px rgba(109, 182, 255, 0.28), 0 2px 6px rgba(6, 10, 18, 0.36)`,mesBlockShadow:`0 1px 3px rgba(6, 10, 18, 0.22)`,dashFillHex:`#6db6ff`,dashFillOpacity:`0.55`,blockquoteNestedBg:`rgba(109, 182, 255, 0.08)`,blockquoteNestedBorder:`rgba(109, 182, 255, 0.5)`,linkUnderlineColor:`rgba(109, 182, 255, 0.45)`,codeBg:`rgba(216, 232, 255, 0.07)`,codeBorder:`rgba(130, 174, 240, 0.16)`,preBg:`rgba(19, 25, 38, 0.9)`,preBorder:`rgba(130, 174, 240, 0.18)`,hljs:{comment:`#7689ab`,keyword:`#6db6ff`,string:`#8fd9b6`,number:`#f0b889`,title:`#9bd0ff`,type:`#f0a6ca`,variable:`#e4ecfa`,deletion:`#ec6f78`},thBg:`rgba(109, 182, 255, 0.16)`,selectionBg:`rgba(109, 182, 255, 0.32)`,reasoningHeaderBg:`rgba(109, 182, 255, 0.16)`,reasoningBodyBg:`rgba(109, 182, 255, 0.08)`,sendFormBg:`rgba(23, 29, 44, 0.97)`,sendFormShadow:`0 -1px 8px rgba(6, 10, 18, 0.32)`,textareaBg:`rgba(216, 232, 255, 0.07)`,textareaBorder:`rgba(130, 174, 240, 0.18)`,textareaPlaceholder:`rgba(168, 186, 216, 0.42)`,qrBtnBg:`rgba(35, 44, 65, 0.92)`,nativeColors:{mainText:`rgba(228, 236, 250, 1)`,italicsText:`rgba(109, 182, 255, 1)`,underlineText:`rgba(240, 166, 202, 1)`,quoteText:`rgba(138, 199, 255, 1)`,blurTint:`rgba(23, 29, 44, 0.96)`,chatTint:`rgba(27, 34, 50, 0.96)`,userMesBlurTint:`rgba(40, 51, 76, 0.94)`,botMesBlurTint:`rgba(32, 40, 59, 0.94)`,border:`rgba(130, 174, 240, 0.18)`}}:{name:`BetterTavern - 艾露猫`,commentTitle:`艾露猫暖棕日记`,colorScheme:`light`,rev:`cat-palico-1`,ril:{paper:`#faf4ea`,paperSoft:`#f3eadb`,paperDeep:`#ebe0ce`,ink:`#3b2b20`,inkSoft:`#6d5443`,inkFaint:`rgba(116, 79, 51, 0.16)`,navy:`#c96d3b`,navyFaint:`rgba(201, 109, 59, 0.1)`,apricot:`#d88c52`,apricotFaint:`rgba(216, 140, 82, 0.12)`,rule:`rgba(116, 79, 51, 0.12)`,noteBg:`rgba(255, 251, 243, 0.94)`,noteShadow:`0 2px 6px rgba(72, 46, 26, 0.08)`},rd:{surface:`rgba(246, 239, 227, 0.95)`,hover:`rgba(201, 109, 59, 0.1)`,fg:`#3b2b20`,fgMuted:`#6d5443`,border:`rgba(116, 79, 51, 0.24)`,accent:`#a65326`,accentBg:`rgba(201, 109, 59, 0.14)`,accentBorder:`rgba(201, 109, 59, 0.44)`,shadow:`0 4px 16px rgba(72, 46, 26, 0.12)`},scrollbarColor:`#b79e89`,chatBg:`rgba(250, 244, 234, 0.96)`,avatarShadow:`0 0 0 2px rgba(201, 109, 59, 0.24), 0 2px 5px rgba(72, 46, 26, 0.12)`,mesBlockShadow:`0 1px 3px rgba(72, 46, 26, 0.06)`,dashFillHex:`#c96d3b`,dashFillOpacity:`0.5`,blockquoteNestedBg:`rgba(201, 109, 59, 0.06)`,blockquoteNestedBorder:`rgba(201, 109, 59, 0.46)`,linkUnderlineColor:`rgba(201, 109, 59, 0.42)`,codeBg:`rgba(116, 79, 51, 0.06)`,codeBorder:`rgba(116, 79, 51, 0.15)`,preBg:`rgba(243, 234, 219, 0.85)`,preBorder:`rgba(116, 79, 51, 0.16)`,hljs:{comment:`#967c68`,keyword:`#c96d3b`,string:`#5e8855`,number:`#b85c2e`,title:`#8a4c28`,type:`#9d627d`,variable:`#3b2b20`,deletion:`#c24343`},thBg:`rgba(201, 109, 59, 0.12)`,selectionBg:`rgba(201, 109, 59, 0.24)`,reasoningHeaderBg:`rgba(201, 109, 59, 0.12)`,reasoningBodyBg:`rgba(201, 109, 59, 0.06)`,sendFormBg:`rgba(246, 239, 227, 0.97)`,sendFormShadow:`0 -1px 6px rgba(72, 46, 26, 0.08)`,textareaBg:`rgba(255, 251, 243, 0.9)`,textareaBorder:`rgba(116, 79, 51, 0.18)`,textareaPlaceholder:`rgba(116, 79, 51, 0.4)`,qrBtnBg:`rgba(255, 251, 243, 0.92)`,nativeColors:{mainText:`rgba(59, 43, 32, 1)`,italicsText:`rgba(201, 109, 59, 1)`,underlineText:`rgba(216, 140, 82, 1)`,quoteText:`rgba(180, 90, 42, 1)`,blurTint:`rgba(246, 239, 227, 0.96)`,chatTint:`rgba(250, 244, 234, 0.96)`,userMesBlurTint:`rgba(243, 234, 219, 0.94)`,botMesBlurTint:`rgba(255, 251, 243, 0.94)`,border:`rgba(116, 79, 51, 0.2)`}})}var p7={id:`cat`,label:`猫猫物语`,locked:!0,lockedReason:`该主题尚未完成，敬请期待`,inTopbarCycle:!1,icon:`fa-solid fa-cat`,category:`themed`,surfaceStyle:`plush`,iconSet:`cat`,description:`猫咪手账风格，含专属萌系图标与双配色，支持同步聊天页`,optionsTitle:`猫猫系列定制`,shelfLayout:{aspectRatio:`4 / 5`,radiusCard:`16px`,cardBorder:`1.5px solid var(--sh-line-strong)`},variants:[{id:`palico`,label:`艾露猫`,swatch:`#f6efe3`,defaultFx:`sparkles`,preview:{bg:`#f6efe3`,card:`#fffbf3`,accent:`#c96d3b`,style:`flat`}},{id:`bluecat`,label:`蓝色猫`,swatch:`#1b2232`,defaultFx:`sparkles`,preview:{bg:`#1b2232`,card:`#232c41`,accent:`#6db6ff`,style:`flat`}}],fxPresets:[{id:`sparkles`,label:`星光`},{id:`petals`,label:`樱瓣`},{id:`none`,label:`关闭`}],defaultFx:`sparkles`,preview:{bg:`#f6efe3`,card:`#fffbf3`,accent:`#c96d3b`,style:`flat`},capabilities:{shell:!0,reader:!0},shellCss:`themes/skins/cat/shell.css`,defaultOptions:{variant:`palico`,fx:`sparkles`},normalizeOptions(e){return{variant:e?.variant===`bluecat`?`bluecat`:`palico`,fx:e?.fx===`petals`||e?.fx===`none`?e.fx:`sparkles`}},controls:[],nativeThemeRev:`cat-2`,getLabel(e){return e?.variant===`bluecat`?`蓝色猫`:`艾露猫`},getPreview(e){return e?.variant===`bluecat`?{bg:`#1b2232`,card:`#232c41`,accent:`#6db6ff`,style:`flat`}:{bg:`#f6efe3`,card:`#fffbf3`,accent:`#c96d3b`,style:`flat`}},getBootBg(e){return e?.variant===`bluecat`?`#1b2232`:`#faf4ea`},resolveTokens(e){return e?.variant===`bluecat`?{tone:`dark`,vars:u7,nativeOverrides:d7}:{tone:`light`,vars:c7,nativeOverrides:l7}},buildNativeTheme(e){return f7(e?.variant===`bluecat`?`bluecat`:`palico`)}},m7={"--sh-bg-solid":`#f3f7fd`,"--sh-bg-rail":`#e7eef9`,"--sh-bg-side":`#edf3fc`,"--sh-bg-main":`#f6f9fe`,"--sh-bg-card":`#ffffff`,"--sh-bg-card-hover":`#eef5ff`,"--sh-bg-input":`#e9f0fb`,"--sh-fg":`#141c2e`,"--sh-fg2":`#3b4b6b`,"--sh-fg3":`#697a9c`,"--sh-line":`rgba(20, 28, 46, 0.18)`,"--sh-line-strong":`rgba(20, 28, 46, 0.34)`,"--sh-hover":`rgba(0, 136, 255, 0.1)`,"--sh-inset-hi":`rgba(255, 255, 255, 0.95)`,"--sh-accent":`#0088ff`,"--sh-accent-fg":`#006bd6`,"--sh-ring":`rgba(0, 136, 255, 0.28)`,"--sh-sel-bg":`rgba(0, 136, 255, 0.14)`,"--sh-sel-line":`#0088ff`,"--sh-sel-fg":`#141c2e`,"--sh-primary":`#0088ff`,"--sh-primary-fg":`#ffffff`,"--sh-primary-hover":`#0072db`,"--sh-danger":`#e62e6b`,"--sh-danger-bg":`rgba(230, 46, 107, 0.11)`,"--sh-danger-line":`rgba(230, 46, 107, 0.42)`,"--sh-warn":`#e58e00`,"--sh-shadow-xs":`2px 2px 0 rgba(20, 28, 46, 0.14)`,"--sh-shadow-sm":`3px 3px 0 rgba(20, 28, 46, 0.14)`,"--sh-shadow-md":`5px 5px 0 rgba(20, 28, 46, 0.18)`,"--sh-backdrop":`rgba(14, 20, 34, 0.36)`},h7={"--SmartThemeEmColor":`#0088ff`,"--SmartThemeUnderlineColor":`#ff3d7f`,"--SmartThemeQuoteColor":`#006bd6`,"--SmartThemeBorderColor":`rgba(20, 28, 46, 0.25)`,"--SmartThemeBlurTintColor":`#ffffff`,"--SmartThemeChatTintColor":`#f6f9fe`,"--SmartThemeUserMesBlurTintColor":`#edf3fc`,"--SmartThemeBotMesBlurTintColor":`#ffffff`,"--black30a":`rgba(20, 28, 46, 0.05)`,"--black50a":`rgba(20, 28, 46, 0.09)`,"--black70a":`rgba(20, 28, 46, 0.15)`,"--black90a":`rgba(20, 28, 46, 0.22)`,"--grey10":`#e8effa`,"--grey30":`#cfdaf0`,"--grey30a":`rgba(20, 28, 46, 0.1)`,"--grey50":`#7a8caf`,"--grey70":`#465778`,"--grey7070a":`rgba(20, 28, 46, 0.18)`,"--white20a":`rgba(20, 28, 46, 0.06)`,"--white30a":`rgba(20, 28, 46, 0.1)`,"--white50a":`rgba(20, 28, 46, 0.5)`},g7={"--sh-bg-solid":`#131420`,"--sh-bg-rail":`#0e0f18`,"--sh-bg-side":`#161827`,"--sh-bg-main":`#151725`,"--sh-bg-card":`#1e2034`,"--sh-bg-card-hover":`#262943`,"--sh-bg-input":`#10121e`,"--sh-fg":`#f4f6ff`,"--sh-fg2":`#b2b8d6`,"--sh-fg3":`#7c84ab`,"--sh-line":`rgba(255, 79, 154, 0.22)`,"--sh-line-strong":`rgba(56, 214, 255, 0.36)`,"--sh-hover":`rgba(255, 79, 154, 0.12)`,"--sh-inset-hi":`rgba(255, 255, 255, 0.08)`,"--sh-accent":`#ff4f9a`,"--sh-accent-fg":`#ff77b3`,"--sh-ring":`rgba(255, 79, 154, 0.34)`,"--sh-sel-bg":`rgba(255, 79, 154, 0.18)`,"--sh-sel-line":`#ff4f9a`,"--sh-sel-fg":`#ffffff`,"--sh-primary":`#ff4f9a`,"--sh-primary-fg":`#ffffff`,"--sh-primary-hover":`#ff68a8`,"--sh-danger":`#ff5b6e`,"--sh-danger-bg":`rgba(255, 91, 110, 0.16)`,"--sh-danger-line":`rgba(255, 91, 110, 0.42)`,"--sh-warn":`#ffd159`,"--sh-shadow-xs":`2px 2px 0 rgba(56, 214, 255, 0.22)`,"--sh-shadow-sm":`3px 3px 0 rgba(255, 79, 154, 0.28)`,"--sh-shadow-md":`5px 5px 0 rgba(255, 79, 154, 0.36)`,"--sh-backdrop":`rgba(6, 7, 14, 0.62)`},_7={"--SmartThemeEmColor":`#ff4f9a`,"--SmartThemeUnderlineColor":`#38d6ff`,"--SmartThemeQuoteColor":`#ff77b3`,"--SmartThemeBorderColor":`rgba(56, 214, 255, 0.28)`,"--SmartThemeBlurTintColor":`#1e2034`,"--SmartThemeChatTintColor":`#151725`,"--SmartThemeUserMesBlurTintColor":`#252742`,"--SmartThemeBotMesBlurTintColor":`#1b1d30`,"--black30a":`rgba(6, 7, 14, 0.26)`,"--black50a":`rgba(6, 7, 14, 0.42)`,"--black70a":`rgba(6, 7, 14, 0.58)`,"--black90a":`rgba(6, 7, 14, 0.76)`,"--grey10":`#252740`,"--grey30":`#35395a`,"--grey30a":`rgba(56, 214, 255, 0.16)`,"--grey50":`#6f77a0`,"--grey70":`#a8b0d4`,"--grey7070a":`rgba(56, 214, 255, 0.22)`,"--white20a":`rgba(244, 246, 255, 0.08)`,"--white30a":`rgba(244, 246, 255, 0.14)`,"--white50a":`rgba(244, 246, 255, 0.5)`};function v7(e){return c5(e===`neon`?{name:`BetterTavern - 霓虹漫`,commentTitle:`霓虹夜街分镜`,colorScheme:`dark`,rev:`anime-neon-1`,ril:{paper:`#151725`,paperSoft:`#1b1d30`,paperDeep:`#10121d`,ink:`#f4f6ff`,inkSoft:`#b2b8d6`,inkFaint:`rgba(56, 214, 255, 0.2)`,navy:`#ff4f9a`,navyFaint:`rgba(255, 79, 154, 0.12)`,apricot:`#38d6ff`,apricotFaint:`rgba(56, 214, 255, 0.12)`,rule:`rgba(56, 214, 255, 0.16)`,noteBg:`rgba(30, 32, 52, 0.95)`,noteShadow:`3px 3px 0 rgba(255, 79, 154, 0.24)`},rd:{surface:`rgba(22, 24, 39, 0.95)`,hover:`rgba(255, 79, 154, 0.14)`,fg:`#f4f6ff`,fgMuted:`#b2b8d6`,border:`rgba(56, 214, 255, 0.3)`,accent:`#ff77b3`,accentBg:`rgba(255, 79, 154, 0.2)`,accentBorder:`#ff4f9a`,shadow:`3px 3px 0 rgba(255, 79, 154, 0.28)`},scrollbarColor:`#6972a0`,chatBg:`rgba(21, 23, 37, 0.96)`,avatarShadow:`2px 2px 0 #ff4f9a`,mesBlockShadow:`0 1px 3px rgba(6, 7, 14, 0.24)`,dashFillHex:`#ff4f9a`,dashFillOpacity:`0.6`,blockquoteNestedBg:`rgba(56, 214, 255, 0.08)`,blockquoteNestedBorder:`#38d6ff`,linkUnderlineColor:`rgba(56, 214, 255, 0.5)`,codeBg:`rgba(244, 246, 255, 0.07)`,codeBorder:`rgba(56, 214, 255, 0.2)`,preBg:`rgba(14, 15, 24, 0.92)`,preBorder:`rgba(56, 214, 255, 0.24)`,hljs:{comment:`#7c84ab`,keyword:`#ff4f9a`,string:`#7df5b8`,number:`#ffd159`,title:`#38d6ff`,type:`#b894ff`,variable:`#f4f6ff`,deletion:`#ff5b6e`},thBg:`rgba(255, 79, 154, 0.16)`,selectionBg:`rgba(255, 79, 154, 0.34)`,reasoningHeaderBg:`rgba(56, 214, 255, 0.14)`,reasoningBodyBg:`rgba(56, 214, 255, 0.07)`,sendFormBg:`rgba(16, 18, 30, 0.97)`,sendFormShadow:`0 -2px 0 rgba(56, 214, 255, 0.24)`,textareaBg:`rgba(244, 246, 255, 0.06)`,textareaBorder:`rgba(56, 214, 255, 0.26)`,textareaPlaceholder:`rgba(178, 184, 214, 0.42)`,qrBtnBg:`rgba(30, 32, 52, 0.94)`,nativeColors:{mainText:`rgba(244, 246, 255, 1)`,italicsText:`rgba(255, 79, 154, 1)`,underlineText:`rgba(56, 214, 255, 1)`,quoteText:`rgba(255, 119, 179, 1)`,blurTint:`rgba(22, 24, 39, 0.96)`,chatTint:`rgba(21, 23, 37, 0.96)`,userMesBlurTint:`rgba(37, 39, 66, 0.94)`,botMesBlurTint:`rgba(27, 29, 48, 0.94)`,border:`rgba(56, 214, 255, 0.26)`}}:{name:`BetterTavern - 青空漫`,commentTitle:`青空少年漫分镜`,colorScheme:`light`,rev:`anime-cyan-1`,ril:{paper:`#f6f9fe`,paperSoft:`#edf3fc`,paperDeep:`#e2ecfa`,ink:`#141c2e`,inkSoft:`#3b4b6b`,inkFaint:`rgba(20, 28, 46, 0.18)`,navy:`#0088ff`,navyFaint:`rgba(0, 136, 255, 0.1)`,apricot:`#ff3d7f`,apricotFaint:`rgba(255, 61, 127, 0.1)`,rule:`rgba(20, 28, 46, 0.14)`,noteBg:`rgba(255, 255, 255, 0.96)`,noteShadow:`3px 3px 0 rgba(20, 28, 46, 0.12)`},rd:{surface:`rgba(237, 243, 252, 0.96)`,hover:`rgba(0, 136, 255, 0.12)`,fg:`#141c2e`,fgMuted:`#3b4b6b`,border:`rgba(20, 28, 46, 0.28)`,accent:`#006bd6`,accentBg:`rgba(0, 136, 255, 0.14)`,accentBorder:`#0088ff`,shadow:`3px 3px 0 rgba(20, 28, 46, 0.14)`},scrollbarColor:`#7a90b8`,chatBg:`rgba(246, 249, 254, 0.97)`,avatarShadow:`2px 2px 0 #141c2e`,mesBlockShadow:`0 1px 2px rgba(20, 28, 46, 0.08)`,dashFillHex:`#0088ff`,dashFillOpacity:`0.55`,blockquoteNestedBg:`rgba(0, 136, 255, 0.06)`,blockquoteNestedBorder:`#0088ff`,linkUnderlineColor:`rgba(0, 136, 255, 0.45)`,codeBg:`rgba(20, 28, 46, 0.06)`,codeBorder:`rgba(20, 28, 46, 0.18)`,preBg:`rgba(237, 243, 252, 0.9)`,preBorder:`rgba(20, 28, 46, 0.2)`,hljs:{comment:`#697a9c`,keyword:`#0088ff`,string:`#0e8f65`,number:`#ff3d7f`,title:`#005bb5`,type:`#6f42c1`,variable:`#141c2e`,deletion:`#e62e6b`},thBg:`rgba(0, 136, 255, 0.12)`,selectionBg:`rgba(0, 136, 255, 0.22)`,reasoningHeaderBg:`rgba(0, 136, 255, 0.11)`,reasoningBodyBg:`rgba(0, 136, 255, 0.05)`,sendFormBg:`rgba(237, 243, 252, 0.98)`,sendFormShadow:`0 -2px 0 rgba(20, 28, 46, 0.14)`,textareaBg:`#ffffff`,textareaBorder:`rgba(20, 28, 46, 0.24)`,textareaPlaceholder:`rgba(59, 75, 107, 0.45)`,qrBtnBg:`#ffffff`,nativeColors:{mainText:`rgba(20, 28, 46, 1)`,italicsText:`rgba(0, 136, 255, 1)`,underlineText:`rgba(255, 61, 127, 1)`,quoteText:`rgba(0, 107, 214, 1)`,blurTint:`rgba(237, 243, 252, 0.96)`,chatTint:`rgba(246, 249, 254, 0.97)`,userMesBlurTint:`rgba(237, 243, 252, 0.95)`,botMesBlurTint:`rgba(255, 255, 255, 0.95)`,border:`rgba(20, 28, 46, 0.22)`}})}var y7={id:`anime`,label:`动漫 Pop`,locked:!0,lockedReason:`该主题尚未完成，敬请期待`,inTopbarCycle:!1,icon:`fa-solid fa-bolt`,category:`pop`,surfaceStyle:`comic`,iconSet:`pop`,description:`明快漫画分镜风格，提供青空与霓虹双配色，支持同步聊天页`,optionsTitle:`动漫 Pop 定制`,shelfLayout:{aspectRatio:`5 / 7`,radiusCard:`9px`,cardBorder:`2px solid var(--sh-line-strong)`,cardShadow:`3px 3px 0 var(--sh-line)`},variants:[{id:`cyan`,label:`青空漫`,swatch:`#f3f7fd`,defaultFx:`sparkles`,preview:{bg:`#f3f7fd`,card:`#ffffff`,accent:`#0088ff`,style:`flat`}},{id:`neon`,label:`霓虹漫`,swatch:`#151725`,defaultFx:`sparkles`,preview:{bg:`#151725`,card:`#1e2034`,accent:`#ff4f9a`,style:`flat`}}],fxPresets:[{id:`sparkles`,label:`星闪`},{id:`snow`,label:`流光`},{id:`none`,label:`关闭`}],defaultFx:`sparkles`,preview:{bg:`#f3f7fd`,card:`#ffffff`,accent:`#0088ff`,style:`flat`},capabilities:{shell:!0,reader:!0},shellCss:`themes/skins/anime/shell.css`,defaultOptions:{variant:`cyan`,fx:`sparkles`},normalizeOptions(e){return{variant:e?.variant===`neon`?`neon`:`cyan`,fx:e?.fx===`snow`||e?.fx===`none`?e.fx:`sparkles`}},controls:[],nativeThemeRev:`anime-1`,getLabel(e){return e?.variant===`neon`?`霓虹漫`:`青空漫`},getPreview(e){return e?.variant===`neon`?{bg:`#151725`,card:`#1e2034`,accent:`#ff4f9a`,style:`flat`}:{bg:`#f3f7fd`,card:`#ffffff`,accent:`#0088ff`,style:`flat`}},getBootBg(e){return e?.variant===`neon`?`#151725`:`#f6f9fe`},resolveTokens(e){return e?.variant===`neon`?{tone:`dark`,vars:g7,nativeOverrides:_7}:{tone:`light`,vars:m7,nativeOverrides:h7}},buildNativeTheme(e){return v7(e?.variant===`neon`?`neon`:`cyan`)}},b7=new Map,x7=new Set;function S7(e){if(!Array.isArray(e))return[];let t=[],n=new Set;for(let r of e){if(!r||typeof r!=`object`)continue;let e=String(r.id??``).trim();e&&/^[a-z0-9_-]+$/i.test(e)&&!n.has(e)&&(n.add(e),t.push({...r,id:e,label:String(r.label??e).trim()||e}))}return t}function C7(e){if(!Array.isArray(e))return[];let t=[],n=new Set;for(let r of e){if(typeof r==`string`){let e=r.trim();if(!e||n.has(e))continue;n.add(e),t.push({id:e,label:e});continue}if(!r||typeof r!=`object`)continue;let e=String(r.id??``).trim();e&&/^[a-z0-9_-]+$/i.test(e)&&!n.has(e)&&(n.add(e),t.push({id:e,label:String(r.label??e).trim()||e,hint:r.hint?String(r.hint):``}))}return t}function w7(e){if(!e||typeof e!=`object`)return null;let t=String(e.id??``).trim();if(!t||!/^[a-z0-9_-]+$/i.test(t))return null;let n=String(e.label??t).trim()||t,r={shell:!!e.capabilities?.shell,reader:!!e.capabilities?.reader,nativeSync:!!(e.capabilities?.nativeSync??e.capabilities?.reader)},i=S7(e.variants),a=C7(e.fxPresets),o=e.defaultOptions&&typeof e.defaultOptions==`object`?{...e.defaultOptions}:{};i.length>0&&!o.variant&&(o.variant=i[0].id);let s=typeof e.defaultFx==`string`&&e.defaultFx.trim()?e.defaultFx.trim():`none`;return a.length>0&&o.fx===void 0&&(o.fx=s),{...e,id:t,label:n,badge:String(e.badge??``).trim(),locked:!!e.locked,lockedReason:String(e.lockedReason??`该主题尚未完成，敬请期待`).trim()||`该主题尚未完成，敬请期待`,icon:String(e.icon??`fa-solid fa-palette`),description:String(e.description??``),category:String(e.category??`custom`),inTopbarCycle:!e.locked&&e.inTopbarCycle!==!1,surfaceStyle:String(e.surfaceStyle??`default`),iconSet:String(e.iconSet??`default`),variants:i,fxPresets:a,defaultFx:s,shelfLayout:e.shelfLayout&&typeof e.shelfLayout==`object`?{...e.shelfLayout}:null,preview:e.preview&&typeof e.preview==`object`?{...e.preview}:null,capabilities:r,defaultOptions:o,controls:Array.isArray(e.controls)?e.controls:[]}}function T7(){for(let e of[...x7])try{e()}catch{}}function E7(e,{replace:t=!0}={}){let n=w7(e);return n?!t&&b7.has(n.id)?!1:(b7.set(n.id,n),T7(),!0):(console.warn(`[BetterTavern UI] 无效的皮肤描述符，已忽略:`,e),!1)}function e9(e){return!e||e===`theme`||!b7.has(e)?!1:(b7.delete(e),T7(),!0)}function t9(){return[...b7.values()]}function n9(e,{includeLocked:t=!1}={}){let n=String(e??``),r=b7.get(n);return r&&(t||!r.locked)?r:b7.get(`theme`)??[...b7.values()].find(e=>!e.locked)??[...b7.values()][0]??null}function r9(){let e=new Set([`BetterTavern UI`]);for(let t of b7.values())if(t.capabilities?.reader&&(t.nativeThemeName&&e.add(t.nativeThemeName),Array.isArray(t.nativeThemeNames)))for(let n of t.nativeThemeNames)n&&e.add(String(n));return e}function i9(e){let t=String(e??``).trim();if(!t)return null;for(let e of b7.values())if(e.capabilities?.reader){if(typeof e.matchNativeThemeOptions==`function`){let n=e.matchNativeThemeOptions(t);if(n)return{skin:e,optionsPatch:n}}if(e.nativeThemeName===t||Array.isArray(e.nativeThemeNames)&&e.nativeThemeNames.includes(t))return{skin:e,optionsPatch:null}}return null}function a9(e,t=null){let n=e?.defaultOptions??{},r={...n};if(t&&typeof t==`object`&&!Array.isArray(t)){for(let[e,i]of Object.entries(t))if(Object.hasOwn(n,e)){let t=n[e];if(typeof t==`boolean`)r[e]=!!i;else if(typeof t==`number`){let t=Number(i);Number.isFinite(t)&&(r[e]=t)}else typeof t==`string`&&typeof i==`string`&&i.length>0&&(r[e]=i)}}return typeof e?.normalizeOptions==`function`?e.normalizeOptions(r,t):r}function o9(e,t={}){let n=Array.isArray(e?.variants)?e.variants:[];if(!n.length)return null;let r=String(t?.variant??e?.defaultOptions?.variant??n[0]?.id??``).trim();return n.find(e=>e.id===r)||n[0]||null}function s9(e,t={},n=null){let r=Array.isArray(e?.fxPresets)?e.fxPresets:[];if(!r.length)return`none`;let i=new Set(r.map(e=>e.id)),a=String(t?.fx??``).trim();if(a&&i.has(a))return a;let o=String(n?.defaultFx??``).trim();if(o&&i.has(o))return o;let s=String(e?.defaultFx??``).trim();return s&&i.has(s)?s:`none`}function c9(e,t={}){if(!e)return{options:{},variant:null,fxPreset:`none`,label:`跟随主题`,icon:`fa-solid fa-palette`,surfaceStyle:`default`,iconSet:`default`,shelfLayout:{},preview:{}};let n=a9(e,t),r=o9(e,n);return{options:n,variant:r,fxPreset:s9(e,n,r),label:typeof e.getLabel==`function`?e.getLabel(n,r):r?.label?`${e.label} · ${r.label}`:e.label,icon:typeof e.getIcon==`function`?e.getIcon(n,r):r?.icon||e.icon||`fa-solid fa-palette`,surfaceStyle:String(n.surfaceStyle||r?.surfaceStyle||e.surfaceStyle||`default`),iconSet:String(n.iconSet||r?.iconSet||e.iconSet||`default`),shelfLayout:{...e.shelfLayout||{},...r?.shelfLayout||{}},preview:{...e.preview||{},...r?.preview||{}}}}E7(gx),E7(s5),E7(s7),E7(y5),E7(p7),E7(y7);var l9=`input, textarea, select, [contenteditable="true"], .neo-range-slider, .st-col-resizer, .st-pc-frame, .st-phone-frame, .st-mob-chips, .st-ws-mob-tabs, .st-ws-mrail, .st-wi-mob-chips, .st-wi-hub-tools, .st-cbar-left, .st-d-tabs, .st-wi-ed-banner`,u9=`input, textarea, select, [contenteditable="true"], .neo-range-slider`;function d9(e,t){let n=u(e)?e:null;for(;n&&n!==t&&n!==document.body;){if(n.scrollWidth>n.clientWidth+2){let e=getComputedStyle(n).overflowX;if(e===`auto`||e===`scroll`)return!0}n=n.parentElement}return!1}function f9(e,{maxWidth:t=768,isOpen:n,canOpen:r=()=>!0,canClose:i=()=>!0,onOpen:a,onClose:o,extraExcludeSelector:s=``}={}){if(!e||typeof n!=`function`)return()=>{};let c=!1,l=``,d=!1,f=!1,p=0,m=0,h=0,g=0,_=0,v=0,y=s?`${l9}, ${s}`:l9,b=()=>{c=!1,l=``,f=!1},x=(a,o,s,f)=>{if(b(),window.innerWidth>t)return!1;let v=!!n();if(v?!i():!r())return!1;let x=u(o)?o:null;if(x){if(v){if(x.closest(u9))return!1}else if(x.closest(y)||d9(x,e))return!1}return c=!0,l=a,d=v,p=s,m=f,h=s,g=f,_=performance.now(),!0},S=(e,t)=>{h=e,g=t;let n=h-p,r=g-m;if(!f){let e=Math.abs(n),t=Math.abs(r);if(e<14&&t<14)return;if(t*1.35>=e||!d&&n<0||d&&n>0){b();return}f=!0}},C=()=>{if(!c||!f){b();return}let e=h-p,s=g-m,l=Math.max(1,performance.now()-_),u=Math.abs(e),v=Math.abs(s),y=u/l,x=d;b(),window.innerWidth>t||l>700||(x?e<0&&(u>=48||u>=32&&y>=.32)&&u>=v*1.35&&v<=72&&n()&&i()&&o?.():e>0&&(u>=56||u>=36&&y>=.36)&&u>=v*1.5&&v<=64&&!n()&&r()&&a?.())},w=e=>{if(v=performance.now(),!e.touches||e.touches.length!==1){b();return}let t=e.touches[0];x(`touch`,e.target,t.clientX,t.clientY)},T=e=>{if(!c||l!==`touch`)return;if(!e.touches||e.touches.length!==1){b();return}let t=e.touches[0];S(t.clientX,t.clientY)},E=()=>{l===`touch`&&C()},D=e=>{e.button===0&&(performance.now()-v<700||(document.documentElement?.classList.contains(`__tt-touch-active`)||(navigator.maxTouchPoints||0)>1||window.matchMedia?.(`(pointer: coarse)`)?.matches)&&x(`mouse`,e.target,e.clientX,e.clientY))},ee=e=>{c&&l===`mouse`&&(e.buttons&1?S(e.clientX,e.clientY):C())},O=()=>{l===`mouse`&&C()};return e.addEventListener(`touchstart`,w,{passive:!0}),e.addEventListener(`touchmove`,T,{passive:!0}),e.addEventListener(`touchend`,E,{passive:!0}),e.addEventListener(`touchcancel`,b,{passive:!0}),e.addEventListener(`mousedown`,D,{passive:!0}),window.addEventListener(`mousemove`,ee,{passive:!0}),window.addEventListener(`mouseup`,O,{passive:!0}),window.addEventListener(`blur`,b),()=>{b(),e.removeEventListener(`touchstart`,w),e.removeEventListener(`touchmove`,T),e.removeEventListener(`touchend`,E),e.removeEventListener(`touchcancel`,b),e.removeEventListener(`mousedown`,D),window.removeEventListener(`mousemove`,ee),window.removeEventListener(`mouseup`,O),window.removeEventListener(`blur`,b)}}var p9=`st-shelf`,m9=`st-tag-manager`,h9=`st-batch-tag-modal`,g9=`st-batch-del-modal`,_9=`st-batch-lore-modal`,v9=150,y9=48,b9=5,x9=8,S9=6500,C9=32,w9=36,T9=12,E9=4,eS=600,tS=420,nS=8,rS=768,iS=`better-tavern-ui:mob-shelf-folded:v1`,aS=`better-tavern-ui:mob-chips-collapsed:v1`,oS=20,sS=24,cS=220,lS=[`#4f8cff`,`#34c38f`,`#f5a623`,`#ef6461`,`#a855f7`,`#ec4899`,`#06b6d4`,`#84cc16`,`#f97316`,`#64748b`],uS=[{id:`recent`,label:`最近聊天`},{id:`name_asc`,label:`A - Z`},{id:`name_desc`,label:`Z - A`},{id:`newest`,label:`最新创建`},{id:`oldest`,label:`最旧创建`},{id:`fav`,label:`收藏夹优先`},{id:`most_chats`,label:`最多聊天`},{id:`least_chats`,label:`最少聊天`},{id:`most_tokens`,label:`最多词符`},{id:`least_tokens`,label:`最少词符`},{id:`random`,label:`随机排序`},{id:`play`,label:`游玩时长`},{id:`words`,label:`聊天字数`}],q={mounted:!1,els:null,tagMgrEl:null,batchTagEl:null,batchDelEl:null,batchLoreEl:null,filter:`all`,onlyFav:!1,selectedFilterTags:new Set,tagFilterMode:`and`,query:``,sort:M().shelfSort||`recent`,randomRanks:new Map,openMenu:null,enteringRead:!1,cachedSnap:null,lastVisibleRows:[],lastVisibleAvatars:[],hasVisibleWorldSlot:!1,hiddenSummary:{count:0,tags:[],hasQuery:!1},hiddenJumpTimer:0,searchFilterTimer:0,resizeRafId:0,unsubUpdater:null,onWindowResizeHandler:null,onCacheClearedHandler:null,unbindSwipe:null,draggingCharAvatars:[],draggingTagIds:[],charSelectMode:!1,selectedCharAvatars:new Set,lastSelectedCharAvatar:null,suppressCardClickUntil:0,tagSelectMode:!1,selectedTagIds:new Set,lastSelectedTagId:null,tagBatchColorOpen:!1,suppressTagClickUntil:0,tagMgrOpen:!1,tagMgrQuery:``,tagMgrSelected:new Set,tagMgrColorId:null,batchTagOpen:!1,batchTagQuery:``,batchTagChanges:new Map,batchDelOpen:!1,batchDelBusy:!1,batchDelAvatars:[],batchDelWorlds:[],batchLoreOpen:!1,batchLoreBusy:!1,batchLoreScanning:!1,batchLoreScanSeq:0,batchLoreCancel:!1,batchLoreScope:`all`,batchLoreQuery:``,batchLoreRenderLimit:120,batchLoreIncludeDangling:!0,batchLoreItems:[],batchLoreBookCache:new Map,batchLoreSelected:new Set,batchLoreSkippedBound:0,batchLoreDanglingCount:0,batchLoreTotalScanned:0,batchLoreSourceAvatars:null,onSkinCycle:null,onOpenWorldInfo:null,onOpenBatchImport:null,onOpenNativeChars:null};function J(e,t){try{globalThis.toastr?.[e]?.(t)}catch{}}function dS(...e){console.log(`%c[BetterTavern UI / 书架]`,`color:#4f8cff`,...e)}function fS(){let e=m()?.characters;return Array.isArray(e)?e:[]}function pS(){let e=m()?.characterId;if(e==null||e===``)return-1;let t=Number(e);return Number.isFinite(t)?t:-1}function mS(){let e=m();if(!e)return;let t=pS(),n=t>=0?e.characters?.[t]:null;n?.avatar&&(ba(),la(),Ci({avatar:n.avatar,name:n.name,chat:String(e.chatId??n.chat??``).replace(/\.jsonl$/i,``)}))}var hS=null;function gS(e=m()){return e?pS()>=0||e.groupId||document.getElementById(`chat`)?.getAttribute(`data-tt-chat-surface`)===`bounded`?!0:!document.querySelector(`#chat > .welcomePanel`)&&Array.isArray(e.chat)&&e.chat.length>0:!1}async function _S({alreadyCaptured:e=!1}={}){if(hS)return hS;let t=m();if(!t||(e||mS(),!gS(t)))return!0;let n=(async()=>{document.body.classList.add(`st-shelf-exiting`);try{try{let e=await a(()=>import(`/script.js`),[],import.meta.url);if(typeof e.closeCurrentChat==`function`)return await e.closeCurrentChat()!==!1}catch(e){dS(`调用 closeCurrentChat 失败，尝试兜底按钮:`,e)}let e=document.getElementById(`option_close_chat`);return e instanceof HTMLElement&&e.click(),!0}finally{document.body.classList.remove(`st-shelf-exiting`)}})();hS=n;try{return await n}finally{hS===n&&(hS=null)}}function vS(e){return window.innerWidth<=768?e.cardWidthMobile:e.cardWidthDesktop}function yS(e){let t=!!e;q.els?.shelf?.classList.toggle(`is-side-open`,t),t&&a3(!1)}var bS=new WeakMap;function xS(e){let t=Number(e?.date_added);if(Number.isFinite(t)&&t>0)return t;let n=e?.create_date;if(typeof n==`number`&&Number.isFinite(n))return n;if(typeof n==`string`&&n.trim()){let e=n.match(/(\d{4})-(\d{1,2})-(\d{1,2})\s*@(\d{1,2})h\s*(\d{1,2})m\s*(\d{1,2})s/);if(e)return new Date(Number(e[1]),Number(e[2])-1,Number(e[3]),Number(e[4]),Number(e[5]),Number(e[6])).getTime();let t=Date.parse(n);if(Number.isFinite(t))return t}return 0}function SS(e){let t=String(e.name??``),n=String(e?.data?.creator??e?.creator??``),r=String(e?.data?.extensions?.world??``),i=e?.date_added,a=e?.create_date,o=bS.get(e);if(o&&o.nameStr===t&&o.creator===n&&o.world===r&&o.dateAdded===i&&o.createDate===a)return o;let s={nameStr:t,creator:n,world:r,dateAdded:i,createDate:a,createTs:xS(e),baseHay:[t,n,r].filter(Boolean).join(`
`).toLowerCase()};return bS.set(e,s),s}function CS(){q.cachedSnap=null}function wS(e=m()){let t=Array.isArray(e?.characters)?e.characters:[],n=Array.isArray(e?.tags)?e.tags:[],r=e?.tagMap&&typeof e.tagMap==`object`?e.tagMap:null,i=w(e),a=new Map;for(let e=0;e<n.length;e++){let t=n[e];if(!t?.name||a.has(t.name))continue;let r=t.sort_order,i=r==null||r===``?999999:Number.isFinite(Number(r))?Number(r):999999;a.set(t.name,{id:t.id,name:t.name,color:t.color||``,count:0,sortOrder:i})}let o=[],s=new Map,c=0,l=0;for(let e=0;e<t.length;e++){let n=t[e];if(!n)continue;let u=String(n.avatar??``),d=C(n),f=Number(n.date_last_chat)||0;d&&(c+=1),f>0&&(l+=1);let p=SS(n),m=[],h=u&&r?r[u]:null,g=``;if(Array.isArray(h)&&h.length>0){let e=h.length>1?new Set:null;for(let t=0;t<h.length;t++){let n=h[t];if(e){if(e.has(n))continue;e.add(n)}let r=i.get(n);if(!r?.name)continue;let o={id:r.id,name:r.name,color:r.color||``};m.push(o),g+=g?`
${r.name}`:r.name;let s=a.get(r.name);s?(s.count+=1,!s.color&&r.color&&(s.color=r.color)):a.set(r.name,{id:r.id,name:r.name,color:r.color||``,count:1,sortOrder:999999})}}let _=g?p.baseHay?`${p.baseHay}
${g.toLowerCase()}`:g.toLowerCase():p.baseHay,v={ch:n,idx:e,avatar:u,nameStr:p.nameStr,creator:p.creator,world:p.world,hasWorld:!!p.world,fav:d,lastChatTs:f,createTs:p.createTs,chatSize:Number(n.chat_size)||0,dataSize:Number(n.data_size)||0,tags:m,stats:ma(u),searchHaystack:_};o.push(v),u&&s.set(u,v)}let u=[...a.values()].sort((e,t)=>e.sortOrder-t.sortOrder||t.count-e.count||S.compare(e.name,t.name)),d={charsRef:t,charsLen:t.length,tagsRef:n,tagsLen:n.length,totalCount:t.length,favCount:c,recentCount:l,items:o,byAvatar:s,tagById:i,tagList:u};return q.cachedSnap=d,d}function TS(){let e=m(),t=e?.characters,n=e?.tags;return q.cachedSnap&&q.cachedSnap.charsRef===t&&q.cachedSnap.charsLen===(Array.isArray(t)?t.length:0)&&q.cachedSnap.tagsRef===n&&q.cachedSnap.tagsLen===(Array.isArray(n)?n.length:0)?q.cachedSnap:wS(e)}function ES(e){let t=String(e??``);return q.randomRanks.has(t)||q.randomRanks.set(t,Math.random()),q.randomRanks.get(t)}function eC(e,t){if(e.length<t.length)return!1;for(let n=0;n<t.length;n++){let r=t[n],i=!1;for(let t=0;t<e.length;t++)if(e[t].name===r){i=!0;break}if(!i)return!1}return!0}function tC(e,t){for(let n=0;n<t.length;n++){let r=t[n];for(let t=0;t<e.length;t++)if(e[t].name===r)return!0}return!1}function nC(e=M()){return new Set(Array.isArray(e?.hiddenTags)?e.hiddenTags:[])}function rC(e,t,n=q.selectedFilterTags){if(!t||t.size===0||!e?.tags?.length)return!1;let r=!1;for(let i=0;i<e.tags.length;i++){let a=e.tags[i].name;if(t.has(a)){if(n&&n.has(a))return!1;r=!0}}return r}function iC(e,t=null){if(!e)return;let n=tr(`hiddenTags`),r=n.includes(e),i=t===null?!r:!!t;if(i===r)return;rr(`hiddenTags`,i?[...n,e]:n.filter(t=>t!==e));let a=e.replace(/\u200B/g,``);J(`info`,i?`已在首页隐藏标签「${a}」`:`已取消隐藏标签「${a}」`),q.tagMgrOpen&&nD()}function aC(e){if(!Array.isArray(e)||e.length===0)return``;let t=e.map(e=>e.name.replace(/\u200B/g,``));return t.length===1?`「${t[0]}」`:t.length===2?`「${t[0]}」「${t[1]}」`:`「${t[0]}」「${t[1]}」等 ${t.length} 个标签`}function oC(){let e=q.els;if(!e)return;let t=window.innerWidth<=rS;t&&yS(!0);let n=()=>{let t=e.sideScroll?.querySelector(`.st-col-hidden-tags`)||e.sideScroll?.querySelector(`.st-col-tags-zone`);t&&(t.scrollIntoView?.({behavior:`smooth`,block:`nearest`}),t.classList.remove(`is-jump-highlight`),t.offsetWidth,t.classList.add(`is-jump-highlight`),window.clearTimeout(q.hiddenJumpTimer),q.hiddenJumpTimer=window.setTimeout(()=>{t.classList.remove(`is-jump-highlight`)},1600))};t?window.setTimeout(n,120):requestAnimationFrame(n)}function sC(e=TS()){let t=q.query.trim().toLowerCase(),n=q.selectedFilterTags.size>0?[...q.selectedFilterTags]:null,r=q.tagFilterMode===`or`,i=q.onlyFav,a=q.filter===`recent`,o=nC(),s=e.items,c=[],l=0,u=new Map;for(let e=0;e<s.length;e++){let d=s[e];if((!i||d.fav)&&(!a||d.lastChatTs>0)&&(!n||d.tags.length!==0&&(r?tC(d.tags,n):eC(d.tags,n)))&&(!t||d.searchHaystack.includes(t))){if(o.size>0&&rC(d,o,q.selectedFilterTags)){l+=1;for(let e=0;e<d.tags.length;e++){let t=d.tags[e];if(!o.has(t.name))continue;let n=u.get(t.name);n?n.count+=1:u.set(t.name,{count:1,color:t.color||``})}}else c.push(d)}}let d=[...u.entries()].map(([e,t])=>({name:e,count:t.count,color:t.color})).sort((e,t)=>t.count-e.count||S.compare(e.name,t.name));q.hiddenSummary={count:l,tags:d,hasQuery:!!t};let f=(e,t)=>S.compare(e.nameStr,t.nameStr),p=(e,t)=>S.compare(t.nameStr,e.nameStr),m=(e,t)=>t.lastChatTs-e.lastChatTs,h=(e,t)=>t.createTs-e.createTs,g=(e,t)=>e.createTs-t.createTs,_=(e,t)=>t.chatSize-e.chatSize,v=(e,t)=>e.chatSize-t.chatSize,y=(e,t)=>t.dataSize-e.dataSize,b=(e,t)=>e.dataSize-t.dataSize,x=(e,t)=>(t.stats?.playSeconds||0)-(e.stats?.playSeconds||0),C=(e,t)=>(t.stats?.totalChars||0)-(e.stats?.totalChars||0);switch(q.sort){case`name_asc`:case`name`:c.sort(f);break;case`name_desc`:c.sort(p);break;case`newest`:case`added`:c.sort((e,t)=>h(e,t)||f(e,t));break;case`oldest`:c.sort((e,t)=>g(e,t)||f(e,t));break;case`fav`:c.sort((e,t)=>Number(t.fav)-Number(e.fav)||m(e,t)||f(e,t));break;case`most_chats`:c.sort((e,t)=>_(e,t)||f(e,t));break;case`least_chats`:c.sort((e,t)=>v(e,t)||f(e,t));break;case`most_tokens`:c.sort((e,t)=>y(e,t)||f(e,t));break;case`least_tokens`:c.sort((e,t)=>b(e,t)||f(e,t));break;case`random`:c.sort((e,t)=>ES(e.avatar)-ES(t.avatar));break;case`play`:c.sort((e,t)=>x(e,t)||m(e,t)||f(e,t));break;case`words`:c.sort((e,t)=>C(e,t)||m(e,t)||f(e,t));break;default:c.sort((e,t)=>m(e,t)||f(e,t))}return c}function cC(){let e=fS(),t=pS();if(t>=0&&e[t])return{idx:t,ch:e[t],chat:null};let n=wi();if(!n?.avatar)return null;let r=e.findIndex(e=>e?.avatar===n.avatar);return r<0?null:{idx:r,ch:e[r],chat:n.chat||null}}function lC(){let e=q.els;if(!e)return;let t=cC();t?(e.resumeBtn.hidden=!1,e.resumeBtn.dataset.resumeIdx=String(t.idx),e.resumeBtn.dataset.resumeChat=t.chat??``,e.resumeImg.src=b(t.ch),e.resumeName.textContent=t.ch.name??`上次阅读`):e.resumeBtn.hidden=!0;let{skin:n,skinScope:r,skinOptions:i}=M(),a=n9(n),o=a9(a,i?.[a?.id]),s=typeof a?.getLabel==`function`?a.getLabel(o):a?.label||`跟随主题`,c=typeof a?.getIcon==`function`?a.getIcon(o):a?.icon||`fa-solid fa-palette`,l=a?.capabilities?.reader?r===`shell`?` · 仅书架`:` · 全部界面`:``;e.skinBtn.title=`当前外观：${s}${l}（点击切换）`,e.skinBtn.innerHTML=`<i class="${c}"></i>`,e.searchClear.hidden=!q.query}function uC(e=TS()){let t=[];for(let n of[...q.selectedCharAvatars]){let r=e.byAvatar.get(n);r?.ch?t.push(r.ch):q.selectedCharAvatars.delete(n)}return t}function dC(){let e=Array.isArray(m()?.tags)?m().tags:[],t=new Set,n=[];for(let r of e)r?.id&&(t.add(r.id),q.selectedTagIds.has(r.id)&&n.push(r));for(let e of[...q.selectedTagIds])t.has(e)||q.selectedTagIds.delete(e);return n}function fC(e=TS()){let t=q.els;if(!t)return;let n=nC(),r=e.totalCount,i=e.favCount,a=e.recentCount;if(n.size>0){a=i=r=0;for(let t=0;t<e.items.length;t++){let o=e.items[t];rC(o,n,null)||(r+=1,o.fav&&(i+=1),o.lastChatTs>0&&(a+=1))}}let o=e.tagList,s=[],l=[];for(let e of o)n.has(e.name)?l.push(e):s.push(e);dC(),t.shelf.classList.toggle(`is-tag-selecting`,q.tagSelectMode);let u=q.draggingCharAvatars.length,d=u>1?`+ 收藏 ${u} 张`:`+ 收藏`,f=u>1?`+ 添加 ${u} 张`:`+ 添加`,p=q.filter===`all`&&!q.onlyFav&&q.selectedFilterTags.size===0,m=`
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
            <div class="st-drag-tag-tip"><i class="fa-solid fa-tags"></i> ${u>1?`拖到下方标签，为 ${u} 张角色卡添加标签`:`拖到下方标签或「新建」添加标签`}</div>`;let h=(e,t)=>{let n=q.selectedFilterTags.has(e.name),r=A(e.name),i=q.tagSelectMode&&q.selectedTagIds.has(e.id),a=e.name.replace(/\u200B/g,``),o=t?`点击单独显示「${a}」（已在首页隐藏）`:r?`自动备份标签（不可删除）`:a;return`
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
            </div>`),m+=`</div>`,t.sideScroll.innerHTML=m,t.mobChips){let e=o.filter(e=>!n.has(e.name)||q.selectedFilterTags.has(e.name)),s=[`<button type="button" class="st-mchip${p?` is-active`:``}" data-filter="all">全部 (${r})</button>`,`<button type="button" class="st-mchip${q.onlyFav?` is-active`:``}" data-filter="fav"><i class="fa-solid fa-star"></i> 收藏 (${i})</button>`,`<button type="button" class="st-mchip${q.filter===`recent`?` is-active`:``}" data-filter="recent">最近 (${a})</button>`,...e.slice(0,12).map(e=>`<button type="button" class="st-mchip${q.selectedFilterTags.has(e.name)?` is-active`:``}" data-tag="${c(e.name)}">${e.color?`<span class="st-tag-dot" style="background:${c(e.color)}"></span>`:``}${c(e.name)}</button>`)];t.mobChips.innerHTML=s.join(``)}pC(o),xC({relayoutVirtual:!0})}function pC(e=TS().tagList){let t=q.els?.tagBatchBar;if(!t)return;let n=q.tagSelectMode||q.draggingTagIds.length>0;if(t.hidden=!n,!n)return;let r=q.selectedTagIds.size,i=e.length>0&&e.every(e=>q.selectedTagIds.has(e.id)),a=q.charSelectMode?q.selectedCharAvatars.size:0,o=nC(),s=r>0?dC():[],c=s.length>0&&s.every(e=>o.has(e.name)),l=q.tagBatchColorOpen&&r>0?`<div class="st-tbar-palette">
               ${lS.map(e=>`<button type="button" class="st-tbar-swatch" data-tbar-color="${e}" style="background:${e}" title="选择颜色"></button>`).join(``)}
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
                   </div>`:``}`}var Y={active:!1,renderSeq:0,lastRenderedSeq:-1,lastStartIdx:0,lastEndIdx:0,lastFocusIdx:0,visStartIdx:0,visEndIdx:0,scrollDir:1,rows:[],totalRows:0,cols:1,rowStride:0,basePadTop:0,basePadBot:0,view:`cover`,lastAvatar:``,hasWorldSlot:!1,prefsSnap:null,layoutKey:``,strideCache:new Map,baseStyleCache:new Map,fastScrollIdleTimer:0,scrollRafId:0,lastScrollTop:0,lastScrollAt:0,isFastScrolling:!1,resizeObs:null,tpl:null,warmedUrls:new Set,warmupQueue:[],warmupActive:0,warmupIdleId:0,warmupUseRic:!1},X={mode:`scroll`,isMobile:!1,trayHeight:0,pinnedExtra:0,scrollCollapsed:!1,scrollFloating:!1,scrollVisualRaf:0,lastScrollTop:0,scrollDir:0,scrollAccum:0,suppressScrollUntil:0,chipsCollapsed:!1,buttonFolded:!1,buttonAnimTimer:0,buttonAnimRaf:0,trayResizeObs:null,pinnedResizeObs:null};function mC(){Y.active&&!q.resizeRafId&&(q.resizeRafId=requestAnimationFrame(()=>{q.resizeRafId=0,q.els&&Z()&&Y.active&&(Y.prefsSnap={...M()},pw({forceFull:!1}))}))}function hC(){X.scrollVisualRaf&&(cancelAnimationFrame(X.scrollVisualRaf),X.scrollVisualRaf=0)}function gC(){window.clearTimeout(X.buttonAnimTimer),X.buttonAnimTimer=0,X.buttonAnimRaf&&(cancelAnimationFrame(X.buttonAnimRaf),X.buttonAnimRaf=0),q.els?.mobTray?.classList.remove(`is-mob-tray-animating`)}function _C(){let e=q.els?.mobFoldBtn;if(!e)return;let t=X.mode===`button`&&X.buttonFolded;e.classList.toggle(`is-folded`,t),e.setAttribute(`aria-expanded`,t?`false`:`true`),e.title=t?`展开工具栏`:`收起工具栏`}function vC(){let e=q.els;if(!e?.mobChipsBar)return;let t=!!X.chipsCollapsed;e.mobChipsBar.classList.toggle(`is-chips-collapsed`,t),e.mobChipsToggle&&(e.mobChipsToggle.setAttribute(`aria-expanded`,t?`false`:`true`),e.mobChipsToggle.title=`收起标签栏`),e.mobChipsTab&&(e.mobChipsTab.hidden=!t,e.mobChipsTab.setAttribute(`aria-expanded`,`false`))}function yC(e,{persist:t=!0,relayoutVirtual:n=!0}={}){let r=!!e;X.chipsCollapsed=r,t&&function(e){try{localStorage.setItem(aS,e?`1`:`0`)}catch{}}(r),vC(),X.isMobile&&X.mode===`scroll`?(X.suppressScrollUntil=performance.now()+260,X.scrollDir=0,X.scrollAccum=0,r||(X.scrollCollapsed=!1),X.lastScrollTop=Math.max(0,q.els?.mainScroll?.scrollTop||0),xC({relayoutVirtual:n}),bC()):n&&Y.active&&mC()}function bC(){let e=q.els;if(!e?.mobTray||!e?.shelf)return;if(!X.isMobile||X.mode!==`scroll`){e.mobTray.classList.remove(`is-mob-tray-collapsed`,`is-mob-tray-floating`),e.mainHeading?.classList.remove(`has-mob-tray-floating`),X.isMobile&&X.mode===`button`&&X.buttonFolded||e.mainHeading?.classList.remove(`has-mob-tray-scrolled`);return}let t=X.scrollCollapsed,n=!t&&X.scrollFloating;e.mobTray.classList.toggle(`is-mob-tray-collapsed`,t),e.mobTray.classList.toggle(`is-mob-tray-floating`,n),e.mainHeading?.classList.toggle(`has-mob-tray-scrolled`,t),e.mainHeading?.classList.toggle(`has-mob-tray-floating`,n)}function xC({relayoutVirtual:e=!0}={}){let t=q.els;if(!t?.shelf||!t?.mobTray||!Z()||!X.isMobile||X.mode!==`scroll`)return;let n=Math.round(t.mobTrayInner?.offsetHeight||t.mobTray.offsetHeight||0),r=(t.mainHead?.offsetTop||0)+(t.mainHead?.offsetHeight||0),i=t.mainScroll?Math.max(0,Math.round(t.mainScroll.offsetTop-r)):0,a=!1;if(n>0&&Math.abs(n-X.trayHeight)>=1&&(X.trayHeight=n,t.shelf.style.setProperty(`--st-mob-tray-h`,`${n}px`),a=!0),Math.abs(i-X.pinnedExtra)>=1&&(X.pinnedExtra=i,t.shelf.style.setProperty(`--st-mob-pinned-extra`,`${i}px`)),a){let n=Math.max(0,t.mainScroll?.scrollTop||0);X.suppressScrollUntil=Math.max(X.suppressScrollUntil,performance.now()+260),X.lastScrollTop=n,X.scrollDir=0,X.scrollAccum=0,n<=8&&(X.scrollCollapsed=!1,X.scrollFloating=!1),bC(),e&&Y.active&&mC()}}function SC(){hC(),X.scrollCollapsed=!1,X.scrollFloating=!1,X.scrollDir=0,X.scrollAccum=0,X.lastScrollTop=Math.max(0,q.els?.mainScroll?.scrollTop||0),X.isMobile&&X.mode===`scroll`&&bC(),o3(q.els?.mainScroll)}function CC(){if(!X.isMobile||X.mode!==`scroll`)return;let e=Math.max(0,q.els?.mainScroll?.scrollTop||0);X.lastScrollTop=e,X.scrollAccum=0,e<=8&&(X.scrollCollapsed=!1,X.scrollFloating=!1,bC(),o3(q.els?.mainScroll))}function wC(e,{animate:t=!0,persist:n=!0}={}){let r=q.els,i=!!e;i&&q.openMenu!==null&&oD(null),X.buttonFolded=i,n&&function(e){try{localStorage.setItem(iS,e?`1`:`0`)}catch{}}(i),_C(),r?.mobTray&&(!X.isMobile||X.mode!==`button`?(gC(),r.mobTray.classList.remove(`is-mob-tray-folded`)):!t||window.matchMedia?.(`(prefers-reduced-motion: reduce)`)?.matches||!Z()?(gC(),r.mobTray.classList.toggle(`is-mob-tray-folded`,i),r.mainHeading?.classList.toggle(`has-mob-tray-scrolled`,i),Y.active&&mC()):(gC(),r.mobTray.classList.add(`is-mob-tray-animating`),r.mobTray.offsetHeight,X.buttonAnimRaf=requestAnimationFrame(()=>{X.buttonAnimRaf=0,q.els?.mobTray&&(q.els.mobTray.classList.toggle(`is-mob-tray-folded`,i),q.els.mainHeading?.classList.toggle(`has-mob-tray-scrolled`,i))}),X.buttonAnimTimer=window.setTimeout(()=>{X.buttonAnimTimer=0,q.els?.mobTray?.classList.remove(`is-mob-tray-animating`),Y.active&&mC()},cS)))}function TC({resetFold:e=!1,relayoutVirtual:t=!0}={}){var n;let r=q.els;if(!r?.shelf||!r?.mobTray)return;let i=window.innerWidth<=rS,a=(n=M().shelfMobToolbarMode,cn.has(n)?n:`scroll`),o=X.mode!==a||X.isMobile!==i;X.isMobile=i,X.mode=a,r.shelf.dataset.mobToolbarMode=a,vC(),(o||e)&&(hC(),gC()),!i||a===`fixed`?(X.scrollCollapsed=!1,X.scrollFloating=!1,X.trayHeight=0,X.pinnedExtra=0,X.scrollDir=0,X.scrollAccum=0,X.lastScrollTop=Math.max(0,r.mainScroll?.scrollTop||0),r.mobTray.classList.remove(`is-mob-tray-collapsed`,`is-mob-tray-floating`,`is-mob-tray-folded`,`is-mob-tray-animating`),r.mainHeading?.classList.remove(`has-mob-tray-scrolled`,`has-mob-tray-floating`),r.shelf.style.removeProperty(`--st-mob-tray-h`),r.shelf.style.removeProperty(`--st-mob-pinned-extra`),_C(),t&&o&&Y.active&&mC()):a===`button`?(X.scrollCollapsed=!1,X.scrollFloating=!1,X.trayHeight=0,X.pinnedExtra=0,X.scrollDir=0,X.scrollAccum=0,r.mobTray.classList.remove(`is-mob-tray-collapsed`,`is-mob-tray-floating`),r.shelf.style.removeProperty(`--st-mob-tray-h`),r.shelf.style.removeProperty(`--st-mob-pinned-extra`),wC(X.buttonFolded,{animate:!1,persist:!1}),t&&o&&Y.active&&mC()):(r.mobTray.classList.remove(`is-mob-tray-folded`,`is-mob-tray-animating`),_C(),(e||o)&&(X.scrollCollapsed=!1,X.scrollFloating=!1,X.scrollDir=0,X.scrollAccum=0),X.lastScrollTop=Math.max(0,r.mainScroll?.scrollTop||0),xC({relayoutVirtual:t}),bC(),Z()&&X.trayHeight<=0&&requestAnimationFrame(()=>{q.mounted&&Z()&&(xC({relayoutVirtual:!0}),bC())}))}function EC(e){let t=q.els?.mainScroll;if(!t||!X.isMobile||X.mode!==`scroll`)return;let n=Math.max(0,e);if(performance.now()<X.suppressScrollUntil){X.lastScrollTop=n,X.scrollDir=0,X.scrollAccum=0;return}let r=n-X.lastScrollTop;if(X.lastScrollTop=n,Math.abs(r)<.5||X.trayHeight<=0&&(xC({relayoutVirtual:!1}),X.trayHeight<=0))return;let i=X.scrollCollapsed,a=X.scrollFloating;if(n<=8)X.scrollDir=0,X.scrollAccum=0,a=i=!1;else{let e=r>0?1:-1;if(e!==X.scrollDir&&(X.scrollDir=e,X.scrollAccum=0),X.scrollAccum+=Math.abs(r),e>0){q.openMenu!==null&&oD(null);let e=Math.max(24,X.trayHeight*.45);!i&&n>=e&&X.scrollAccum>=oS&&(i=!0,a=!1,X.scrollAccum=0)}else!(t.scrollHeight-t.clientHeight-n<=6)&&i&&X.scrollAccum>=sS&&(i=!1,a=n>12,X.scrollAccum=0);i||(a=n>12)}(i!==X.scrollCollapsed||a!==X.scrollFloating)&&(X.scrollCollapsed=i,X.scrollFloating=a,X.scrollVisualRaf||(X.scrollVisualRaf=requestAnimationFrame(()=>{X.scrollVisualRaf=0,bC()})))}function ew(){let e=q.els?.grid;e&&(e.style.paddingTop=``,e.style.paddingBottom=``)}function tw(){Y.warmupQueue.length=0,Y.warmupIdleId&&(Y.warmupUseRic&&typeof window.cancelIdleCallback==`function`?window.cancelIdleCallback(Y.warmupIdleId):window.clearTimeout(Y.warmupIdleId),Y.warmupIdleId=0)}function nw(e){if(!e||Y.warmedUrls.has(e))return!1;if(Y.warmedUrls.size>=eS){let e=Y.warmedUrls.values().next().value;e!==void 0&&Y.warmedUrls.delete(e)}return Y.warmedUrls.add(e),!0}function rw(){if(q.mounted&&Z()&&Y.active&&!Y.isFastScrolling)for(;Y.warmupActive<E9&&Y.warmupQueue.length>0;){let e=Y.warmupQueue.shift();if(!e||e.seq!==Y.renderSeq||Math.abs(e.idx-Y.lastFocusIdx)>160||!nw(e.url))continue;Y.warmupActive+=1;let t=new Image;t.decoding=`async`;let n=!1,r=()=>{n||(n=!0,window.clearTimeout(i),Y.warmupActive=Math.max(0,Y.warmupActive-1),Y.warmupQueue.length>0&&q.mounted&&Z()&&!Y.isFastScrolling&&rw())},i=window.setTimeout(r,8e3);t.onload=()=>{typeof t.decode==`function`?t.decode().catch(()=>{}).finally(r):r()},t.onerror=r,t.src=e.url}}function iw(e,t,n){if(tw(),!Y.active||Y.isFastScrolling||!Z()||e.length<=n-t)return;let r=Y.scrollDir>=0?1:-1,i=Y.renderSeq,a=w9,o=T9,s=[],c=t=>{let n=e[t],r=n?.ch?b(n.ch):``;r&&!Y.warmedUrls.has(r)&&s.push({url:r,idx:t,seq:i})};if(r>=0){let r=Math.min(e.length,n+a);for(let e=n;e<r;e++)c(e);let i=Math.max(0,t-o);for(let e=t-1;e>=i;e--)c(e)}else{let r=Math.max(0,t-a);for(let e=t-1;e>=r;e--)c(e);let i=Math.min(e.length,n+o);for(let e=n;e<i;e++)c(e)}s.length!==0&&(Y.warmupQueue=s,typeof window.requestIdleCallback==`function`?(Y.warmupUseRic=!0,Y.warmupIdleId=window.requestIdleCallback(()=>{Y.warmupIdleId=0,rw()},{timeout:60})):(Y.warmupUseRic=!1,Y.warmupIdleId=window.setTimeout(()=>{Y.warmupIdleId=0,rw()},12)))}function aw(e,t=!1){let n=e.dataset.src;n&&(t&&`fetchPriority`in e&&(e.fetchPriority=`high`),e.src=n,e.removeAttribute(`data-src`),e.removeAttribute(`data-prio`),nw(n))}function ow(){window.clearTimeout(Y.fastScrollIdleTimer),Y.fastScrollIdleTimer=0,Y.isFastScrolling=!1,document.body?.classList.remove(`st-vgrid-scrolling`);let e=q.els?.grid;if(!e)return;let t=e.querySelectorAll(`img.st-book-img[data-src][data-prio="high"]`);for(let e=0;e<t.length;e++)aw(t[e],!0);let n=e.querySelectorAll(`img.st-book-img[data-src]`);for(let e=0;e<n.length;e++)aw(n[e],!1);Y.active&&Y.rows.length>0&&iw(Y.rows,Y.lastStartIdx,Y.lastEndIdx)}function sw(e,{deferImg:t=!1,highPriority:n=!1}={}){let r=c(e);return t?`<img class="st-book-img" data-src="${r}"${n?` data-prio="high"`:``} alt="" decoding="async" draggable="false">`:(e&&nw(e),`<img class="st-book-img" src="${r}"${n?` fetchpriority="high"`:``} alt="" decoding="async" draggable="false">`)}function cw(e,t,n,r,i,{deferImg:a=!1,hasWorldSlot:o=!1,highStart:s=-1,highEnd:c=-1}={}){let l=``;if(i.view===`list`)for(let i=t;i<n;i++){let t=e[i];t?.isHiddenTail?l+=vw(t.hiddenSummary,`list`,{hasWorldSlot:o}):l+=_w(t,r,{deferImg:a,highPriority:i>=s&&i<c})}else if(i.view===`grid`)for(let i=t;i<n;i++){let t=e[i];t?.isHiddenTail?l+=vw(t.hiddenSummary,`grid`,{hasWorldSlot:o}):l+=gw(t,r,{deferImg:a,highPriority:i>=s&&i<c})}else for(let u=t;u<n;u++){let t=e[u];t?.isHiddenTail?l+=vw(t.hiddenSummary,`cover`,{hasWorldSlot:o}):l+=hw(t,r,i,{deferImg:a,hasWorldSlot:o,highPriority:u>=s&&u<c})}return l}function lw(e){return Y.tpl||(Y.tpl=document.createElement(`template`)),Y.tpl.innerHTML=e,Y.tpl.content}function uw(e,t){let n=`${t}|${+(window.innerWidth<=768)}`;if(Y.baseStyleCache.has(n))return Y.baseStyleCache.get(n);let r=e.style.paddingTop,i=e.style.paddingBottom;e.style.paddingTop=``,e.style.paddingBottom=``;let a=getComputedStyle(e),o={basePadTop:Number.parseFloat(a.paddingTop)||0,basePadBot:Number.parseFloat(a.paddingBottom)||0,padLeft:Number.parseFloat(a.paddingLeft)||0,padRight:Number.parseFloat(a.paddingRight)||0,rowGap:Number.parseFloat(a.rowGap)||0,colGap:Number.parseFloat(a.columnGap)||0};return e.style.paddingTop=r,e.style.paddingBottom=i,Y.baseStyleCache.set(n,o),o}function dw(e,t,n,r){let i=q.els,a=i.grid,o=i.mainScroll,s=uw(a,e),c=window.innerWidth<=768,l=a.clientWidth||o.clientWidth||Math.max(320,window.innerWidth-(c?0:280)),u=Math.max(160,l-s.padLeft-s.padRight),d=Math.max(240,o.clientHeight||window.innerHeight||640),f=1,p=u;if(e===`grid`)f=c?1:Math.max(1,Math.floor((u+s.colGap)/(300+s.colGap))),p=(u-s.colGap*(f-1))/f;else if(e===`cover`){let e=Math.max(64,vS(t));f=Math.max(1,Math.floor((u+s.colGap)/(e+s.colGap))),p=(u-s.colGap*(f-1))/f}else p=Math.min(1020,u);let m=Math.ceil(n.length/f),h=String(t.skinOptions?.[t.skin]?.variant||``),g=`${e}|${c?`m`:`d`}|${f}|${Math.round(p*2)}|${+!!r}|${+!!t.showTime}|${+!!t.showBadge}|${t.skin}|${h}|${t.skinScope}`,_=Y.strideCache.get(g),v=_||0;return v||(v=e===`list`?78+s.rowGap:e===`grid`?118+s.rowGap:Math.round(p*7/5)+7+20+(r?26:0)+s.rowGap),{...s,viewportH:d,cols:f,colW:p,totalRows:m,layoutKey:g,rowStride:Math.max(40,v),hasMeasuredStride:!!_}}function fw(e,t,n){let r=e.children;if(!r||r.length===0)return 0;if(r.length>t){let e=r[t].offsetTop-r[0].offsetTop;if(Number.isFinite(e)&&e>20)return e}let i=r[0].getBoundingClientRect();return Number.isFinite(i.height)&&i.height>20?i.height+n:0}function pw({forceFull:e=!1}={}){if(!Y.active||!q.els)return;let{grid:t,mainScroll:n}=q.els,r=Y.rows;if(r.length===0)return;let i=Y.prefsSnap||M(),a=dw(i.view,i,r,Y.hasWorldSlot),o=Y.cols,s=t.offsetTop||0,c=a.layoutKey!==Y.layoutKey,l=!1;if(c&&!e&&Y.lastRenderedSeq===Y.renderSeq&&o!==a.cols&&n.scrollTop>0){let e=Math.min(r.length-1,Y.lastStartIdx+o),t=Math.floor(e/a.cols);n.scrollTop=Math.max(0,s+a.basePadTop+t*a.rowStride),X.lastScrollTop=Math.max(0,n.scrollTop),l=!0}Y.cols=a.cols,Y.totalRows=a.totalRows,Y.basePadTop=a.basePadTop,Y.basePadBot=a.basePadBot,Y.rowStride=a.rowStride,Y.layoutKey=a.layoutKey;let u=n.scrollTop,d=Math.max(0,u-s-a.basePadTop),f=Math.floor(d/a.rowStride),p=Math.max(1,Math.ceil(a.viewportH/a.rowStride)),m=Math.min(a.totalRows,f+p),h=Y.scrollDir<0?x9:b9,g=Y.scrollDir>=0?x9:b9,_=Math.max(0,Math.min(a.totalRows-1,f-h)),v=Math.max(_+1,Math.min(a.totalRows,m+g)),y=_*a.cols,b=Math.min(r.length,v*a.cols),x=Math.min(r.length,f*a.cols),S=Math.min(r.length,m*a.cols);Y.visStartIdx=x,Y.visEndIdx=S,Y.lastFocusIdx=Math.floor((x+S)/2);let C=!e&&!c&&Y.lastRenderedSeq===Y.renderSeq&&y<Y.lastEndIdx&&b>Y.lastStartIdx;if(C&&y===Y.lastStartIdx&&b===Y.lastEndIdx)return;let w=a.basePadTop+_*a.rowStride,T=a.basePadBot+Math.max(0,a.totalRows-v)*a.rowStride;if(C){let e=Y.lastStartIdx,n=Y.lastEndIdx,a=Math.max(e,y),o=Math.min(n,b);for(let n=e;n<a;n++)t.firstElementChild?.remove();for(let e=o;e<n;e++)t.lastElementChild?.remove();if(y<a){let e=cw(r,y,a,Y.lastAvatar,i,{deferImg:Y.isFastScrolling,hasWorldSlot:Y.hasWorldSlot,highStart:x,highEnd:S});t.prepend(lw(e))}if(o<b){let e=cw(r,o,b,Y.lastAvatar,i,{deferImg:Y.isFastScrolling,hasWorldSlot:Y.hasWorldSlot,highStart:x,highEnd:S});t.append(lw(e))}}else t.innerHTML=cw(r,y,b,Y.lastAvatar,i,{deferImg:Y.isFastScrolling,hasWorldSlot:Y.hasWorldSlot,highStart:x,highEnd:S});if(t.style.paddingTop=`${w}px`,t.style.paddingBottom=`${T}px`,Y.lastRenderedSeq=Y.renderSeq,Y.lastStartIdx=y,Y.lastEndIdx=b,!a.hasMeasuredStride&&t.children.length>0){let e=fw(t,a.cols,a.rowGap);e>20&&(Y.strideCache.set(a.layoutKey,e),Y.rowStride=e,Math.abs(e-a.rowStride)>=.5&&(t.style.paddingTop=`${a.basePadTop+_*e}px`,t.style.paddingBottom=`${a.basePadBot+Math.max(0,a.totalRows-v)*e}px`))}l&&CC(),iw(r,y,b)}function mw(){let e=q.els?.mainScroll;if(!e)return;let t=e.scrollTop;if(EC(t),s3(e),!Y.active)return;let n=performance.now(),r=t-Y.lastScrollTop,i=Math.max(1,n-Y.lastScrollAt),a=i<250?Math.abs(r)/i*1e3:0;Math.abs(r)>=2&&(Y.scrollDir=r>0?1:-1),Y.lastScrollTop=t,Y.lastScrollAt=n,a>S9?(Y.isFastScrolling=!0,M().fxLevel===`dynamic`&&document.body?.classList.add(`st-vgrid-scrolling`),tw(),window.clearTimeout(Y.fastScrollIdleTimer),Y.fastScrollIdleTimer=window.setTimeout(ow,C9)):Y.isFastScrolling&&(a<=2400?ow():(window.clearTimeout(Y.fastScrollIdleTimer),Y.fastScrollIdleTimer=window.setTimeout(ow,C9))),pw({forceFull:!1})}function hw({ch:e,idx:t,tags:n,stats:r},i,a,{deferImg:o=!1,hasWorldSlot:s=!1,highPriority:l=!1}={}){let u=e.name??`未命名`,d=C(e),f=p(e.date_last_chat)||`未开始`,m=e?.data?.extensions?.world??``,h=e.avatar&&e.avatar===i,g=a.showBadge&&n.length>0?`<span class="st-book-tags">${n.slice(0,2).map(e=>`<span class="st-book-tag">${e.color?`<i class="st-book-tag-dot" style="background:${c(e.color)}"></i>`:``}${c(e.name)}</span>`).join(``)}</span>`:``,_=ha(r?.totalChars),v=ga(r?.playSeconds),y=_||v,x=r?.totalChars>0?` · 角色 ${r.charPct}% / 用户 ${r.userPct}%`:``,S=q.charSelectMode&&!!e.avatar&&q.selectedCharAvatars.has(e.avatar);return`
        <article class="st-book-card${h?` is-last`:``}${S?` is-selected`:``}" data-idx="${t}" data-avatar="${c(e.avatar??``)}" draggable="true">
            <div class="st-book" role="button" tabindex="0" data-act="card" title="${c(u)}">
                <span class="st-sel-chk st-card-sel-chk${S?` is-checked`:``}" aria-hidden="true">${S?`<i class="fa-solid fa-check"></i>`:``}</span>
                <span class="st-book-fallback">${c(String(u).slice(0,1))}</span>
                ${sw(b(e),{deferImg:o,highPriority:l})}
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
        </article>`}function gw({ch:e,idx:t,tags:n,stats:r},i,{deferImg:a=!1,highPriority:o=!1}={}){let s=e.name??`未命名`,l=e?.data?.creator??e?.creator??``,u=e?.data?.extensions?.world??``,d=[p(e.date_last_chat)||`未开始`,ha(r?.totalChars),ga(r?.playSeconds)].filter(Boolean).join(` · `),f=n.slice(0,3).map(e=>`<span class="st-chip">${c(e.name)}</span>`).join(``),m=q.charSelectMode&&!!e.avatar&&q.selectedCharAvatars.has(e.avatar);return`
        <div class="st-gcard${e.avatar===i?` is-current`:``}${m?` is-selected`:``}" role="button" tabindex="0" data-idx="${t}" data-avatar="${c(e.avatar??``)}" data-act="card" draggable="true">
            <span class="st-sel-chk st-gcard-sel-chk${m?` is-checked`:``}" aria-hidden="true">${m?`<i class="fa-solid fa-check"></i>`:``}</span>
            <span class="st-gcard-thumb">
                <span class="st-book-fallback is-mini">${c(String(s).slice(0,1))}</span>
                ${sw(b(e),{deferImg:a,highPriority:o})}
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
        </div>`}function _w({ch:e,idx:t,tags:n,stats:r},i,{deferImg:a=!1,highPriority:o=!1}={}){let s=e.name??`未命名`,l=e?.data?.creator??e?.creator??``,u=e?.data?.extensions?.world??``,d=p(e.date_last_chat)||`未开始`,f=ha(r?.totalChars),m=ga(r?.playSeconds),h=n.slice(0,3).map(e=>`<span class="st-chip">${c(e.name)}</span>`).join(``),g=[l,d,f,m].filter(Boolean).join(` · `),_=q.charSelectMode&&!!e.avatar&&q.selectedCharAvatars.has(e.avatar);return`
        <div class="st-row${e.avatar===i?` is-current`:``}${_?` is-selected`:``}" data-idx="${t}" data-avatar="${c(e.avatar??``)}" data-act="card" draggable="true">
            <span class="st-sel-chk st-row-sel-chk${_?` is-checked`:``}" aria-hidden="true">${_?`<i class="fa-solid fa-check"></i>`:``}</span>
            <span class="st-row-cover">
                <span class="st-book-fallback is-mini">${c(String(s).slice(0,1))}</span>
                ${sw(b(e),{deferImg:a,highPriority:o})}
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
        </div>`}function vw(e,t,{hasWorldSlot:n=!1}={}){let r=Number(e?.count)||0,i=Array.isArray(e?.tags)?e.tags:[],a=aC(i),o=e?.hasQuery?`已隐藏 ${r} 张匹配角色卡`:`已隐藏 ${r} 张角色卡`,s=a?`来自 ${a}`:`来自已隐藏标签`,l=i.slice(0,2).map(e=>`<span class="st-chip">${c(e.name)}</span>`).join(``),u=i.length>2?`<span class="st-chip">+${i.length-2}</span>`:``;return t===`list`?`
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
        </article>`}function yw(){let e=q.els?.activeTagsBar;if(!e)return;let t=[...q.selectedFilterTags],n=t.length>0;if(e.hidden=!n,!n){e.innerHTML=``,xC({relayoutVirtual:!1});return}let r=m(),i=nC(),a=new Map;for(let e of r?.tags??[])e?.name&&e.color&&a.set(e.name,e.color);let o=(q.onlyFav?`<span class="st-atag-pill is-fav">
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
        <button type="button" class="st-atag-clear" data-atag-clear="1">清空筛选</button>`,xC({relayoutVirtual:!1})}function bw(){let e=q.els?.charSelectBtns;if(!Array.isArray(e)||e.length===0)return;let t=q.charSelectMode,n=t?`<i class="fa-solid fa-check-double"></i><span class="st-csel-txt">退出多选</span>`:`<i class="fa-regular fa-square-check"></i><span class="st-csel-txt">多选</span>`;for(let r of e)r.classList.toggle(`is-active`,t),r.innerHTML=n,r.title=t?`退出多选模式`:`多选角色卡`}function xw(e=TS(),{resetScroll:t=!1}={}){let n=q.els;if(!n)return;let r=M(),i=sC(e);q.lastVisibleRows=i,q.lastVisibleAvatars=i.map(e=>e.avatar).filter(Boolean),q.hasVisibleWorldSlot=i.some(e=>e.hasWorld);let a=e.totalCount,o=cC()?.ch?.avatar??``,s=[...q.selectedFilterTags],c=s.length===0?``:s.length===1?s[0]:`多标签筛选 (${s.length})`;q.onlyFav&&c?n.title.textContent=`收藏 · ${c}`:q.onlyFav?n.title.textContent=q.filter===`recent`?`收藏 · 最近阅读`:`我的收藏`:c?n.title.textContent=q.filter===`recent`?`最近 · ${c}`:c:q.filter===`recent`?n.title.textContent=`最近阅读`:n.title.textContent=`角色卡`,n.count.textContent=`${i.length} 张`,yw(),n.grid.dataset.view=r.view,n.grid.classList.toggle(`has-world-slot`,q.hasVisibleWorldSlot),n.grid.style.setProperty(`--st-card-w`,`${vS(r)}px`),sD(),t&&n.mainScroll&&(n.mainScroll.scrollTop=0,SC());let l=q.hiddenSummary,u=l?.count>0?[...i,{isHiddenTail:!0,hiddenSummary:l}]:i;if(u.length===0){Y.active=!1,Y.rows=[],Y.renderSeq+=1,tw(),ew();let e=a===0?`还没有角色卡`:`没有找到匹配的角色卡`,t=a===0?`点击右上角「导入文件」或直接将文件拖入页面即可导入角色卡。`:`换个关键词试试，或点击左侧「角色卡」查看全部。`;n.grid.innerHTML=`
            <div class="st-empty">
                <i class="fa-regular fa-folder-open st-empty-ico"></i>
                <div class="st-empty-title">${e}</div>
                <div class="st-empty-desc">${t}</div>
            </div>`}else u.length<=y9?(Y.active=!1,Y.rows=u,Y.renderSeq+=1,tw(),ew(),n.grid.innerHTML=cw(u,0,u.length,o,r,{deferImg:!1,hasWorldSlot:q.hasVisibleWorldSlot,highStart:0,highEnd:Math.min(u.length,18)})):(Y.active=!0,Y.rows=u,Y.view=r.view,Y.lastAvatar=o,Y.hasWorldSlot=q.hasVisibleWorldSlot,Y.prefsSnap={...r},Y.renderSeq+=1,t&&(Y.scrollDir=1),Y.isFastScrolling=!1,document.body?.classList.remove(`st-vgrid-scrolling`),window.clearTimeout(Y.fastScrollIdleTimer),Y.fastScrollIdleTimer=0,pw({forceFull:!0}));for(let e of n.viewBtns)e.classList.toggle(`is-active`,e.dataset.view===r.view);let d=uS.find(e=>e.id===q.sort)??uS[0];n.sortLabel.textContent=d.label;for(let e of n.sortMenu.querySelectorAll(`[data-sort]`))e.classList.toggle(`is-active`,e.dataset.sort===q.sort);n.shelf.classList.toggle(`is-char-selecting`,q.charSelectMode),bw(),Cw(i,e),t||CC()}function Sw(e=TS()){let t=q.els?.dragTrashDock;if(!t)return;let n=q.draggingCharAvatars.length;if(t.hidden=n===0,n===0){t.classList.remove(`is-drop-over`);return}let r=`松手删除已拖动的 ${n} 张角色卡（需确认）`;if(n===1){let t=e.byAvatar.get(q.draggingCharAvatars[0])?.ch;r=t?.name?`松手删除「${t.name}」（需确认）`:`松手删除此角色卡（需确认）`}t.innerHTML=`
        <span class="st-trash-dock-ico"><i class="fa-solid fa-trash-can"></i></span>
        <span class="st-trash-dock-txt">${c(r)}</span>`}function Cw(e=q.lastVisibleRows,t=TS()){Sw(t);let n=q.els?.charBatchBar;if(!n)return;let r=q.charSelectMode;if(n.hidden=!r,!r){xC({relayoutVirtual:!1});return}let i=uC(t),a=i.length,o=e===q.lastVisibleRows&&q.lastVisibleAvatars.length===e.length?q.lastVisibleAvatars:e.map(e=>e.ch?.avatar).filter(Boolean),s=o.length>0&&o.every(e=>q.selectedCharAvatars.has(e)),l=a>0&&i.every(C),u=q.selectedFilterTags.size===1?[...q.selectedFilterTags][0]:``,d=!!u;n.innerHTML=`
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
        </div>`,xC({relayoutVirtual:!1})}function ww(){if(!q.els)return;oo(m()),CS();let e=TS(),t=q.els.mainScroll.scrollTop;lC(),fC(e),xw(e),q.els.mainScroll.scrollTop=t,CC(),Y.active&&pw({forceFull:!1})}async function Tw(e,t=null,{scrollToMesId:n=null}={}){let r=m(),i=fS()[e];if(!r||!i)return;q.enteringRead=!0;let a=lD();try{let i=t?String(t).replace(/\.jsonl$/i,``):null;pS()!==e&&await r.selectCharacterById(e,{switchMenu:!1}),i&&String(m()?.chatId??``).replace(/\.jsonl$/i,``)!==i&&typeof r.openCharacterChat==`function`&&await r.openCharacterChat(i),la(),requestAnimationFrame(()=>{l6({onlySnapshots:a}),Number.isInteger(n)&&n>=0&&window.setTimeout(()=>{let e=document.querySelector(`#chat .mes[mesid="${n}"]`);e instanceof HTMLElement&&(e.scrollIntoView({behavior:`smooth`,block:`center`}),e.classList.add(`st-tl-jump-flash`),window.setTimeout(()=>e.classList.remove(`st-tl-jump-flash`),1600))},140)})}catch(e){dS(`切换角色/存档失败:`,e),await cD({skipCloseChat:!0})}finally{q.enteringRead=!1}}async function Ew(e){let t=m(),n=fS()[e];if(!t||!n)return;q.enteringRead=!0;let r=lD();try{pS()!==e&&await t.selectCharacterById(e,{switchMenu:!1});let n=await a(()=>import(`/script.js`),[],import.meta.url);typeof n.doNewChat==`function`?await n.doNewChat({deleteCurrentChat:!1}):document.getElementById(`option_start_new_chat`)?.click(),la(),requestAnimationFrame(()=>l6({onlySnapshots:r}))}catch(e){dS(`新建对话失败:`,e)}finally{q.enteringRead=!1}}async function eT(){let e=m(),t;if(!e||(t=typeof e.callGenericPopup==`function`&&e.POPUP_TYPE?await e.callGenericPopup(`输入新角色卡名称：`,e.POPUP_TYPE.INPUT,``,{okButton:`创建`,cancelButton:`取消`}):window.prompt(`输入新角色卡名称：`,``))===!1||t==null)return;let n=String(t).trim();if(n)try{let t=new FormData;t.append(`ch_name`,n),t.append(`description`,``),t.append(`personality`,``),t.append(`scenario`,``),t.append(`first_mes`,``),t.append(`mes_example`,``),t.append(`creator_notes`,``),t.append(`system_prompt`,``),t.append(`post_history_instructions`,``),t.append(`creator`,``),t.append(`character_version`,``),t.append(`tags`,``),t.append(`talkativeness`,`0.5`),t.append(`extensions`,`{}`);let r=await fetch(`/api/characters/create`,{method:`POST`,headers:y(e),body:t,cache:`no-cache`});if(!r.ok)throw Error(`HTTP ${r.status}`);let i=(await r.text()).trim(),o=await a(()=>import(`/script.js`),[],import.meta.url);typeof o.getCharacters==`function`?await o.getCharacters():typeof e.getCharacters==`function`&&await e.getCharacters(),ww();try{globalThis.toastr?.success?.(`已新建角色卡「${n}」`)}catch{}let s=fS(),c=i?s.findIndex(e=>e?.avatar===i):-1;c<0&&(c=s.findIndex(e=>e?.name===n)),c>=0&&nd(c,{tab:`overview`})}catch(e){dS(`新建空角色卡失败:`,e);try{globalThis.toastr?.error?.(`新建角色卡失败：${e?.message||e}`)}catch{}}else try{globalThis.toastr?.warning?.(`请输入角色名称`)}catch{}}async function tT(){q.enteringRead=!0;let e=lD();try{let t=await a(()=>import(`/script.js`),[],import.meta.url);typeof t.newAssistantChat==`function`?await t.newAssistantChat({temporary:!0}):document.getElementById(`temporary_chat_button`)?.click(),requestAnimationFrame(()=>l6({onlySnapshots:e})),window.innerWidth>768&&document.getElementById(`send_textarea`)?.focus()}catch(e){dS(`启动临时聊天失败:`,e),await cD({skipCloseChat:!0})}finally{q.enteringRead=!1}}function nT(e,t,n=null){if(t===`open-world`){let e=n?.dataset.world||``;q.onOpenWorldInfo?.(e)}else{if(t===`chats`||t===`detail`)return void nd(e,{tab:`chats`});if(t===`open`)return void Tw(e,null);if(M().clickAction===`detail`)return void nd(e,{tab:`chats`});Tw(e,null)}}function rT(e,t=m()){let n=String(e??``).trim();if(!n||!t||!Array.isArray(t.tags))return null;let r=t.tags.find(e=>e?.name?.toLowerCase()===n.toLowerCase());if(r)return{tag:r,created:!1};let i={id:typeof t.uuidv4==`function`?t.uuidv4():`tag-${Date.now()}-${Math.random().toString(36).slice(2,6)}`,name:n,folder_type:`NONE`,filter_state:`UNDEFINED`,sort_order:Math.max(0,...t.tags.map(e=>Number(e?.sort_order)||0))+1,is_hidden_on_character_card:!1,color:``,color2:``,create_date:Date.now()};return t.tags.push(i),t.saveSettingsDebounced?.(),{tag:i,created:!0}}async function iT({attachToChar:e=null,attachToChars:t=null}={}){let n=m();if(!n)return;let r=Array.isArray(t)?t.filter(Boolean):e?[e]:[],i=r.length>1?`为选中的 ${r.length} 张角色卡新建并添加标签：`:r.length===1?`为「${r[0].name}」新建并添加标签：`:`输入新标签名称：`,a=``;if(typeof n.callGenericPopup==`function`&&n.POPUP_TYPE){let e=await n.callGenericPopup(i,n.POPUP_TYPE.INPUT,``,{okButton:r.length>0?`创建并添加`:`创建`,cancelButton:`取消`});a=typeof e==`string`?e.trim():``}else a=String(window.prompt(i)??``).trim();if(!a)return;let o=rT(a,n);o?.tag&&(r.length>0?await vT([o.tag],r):(q.filter=`all`,q.selectedFilterTags.clear(),q.selectedFilterTags.add(o.tag.name),ww()))}async function aT(e,t=`确认删除`){let n=m();return typeof n?.callGenericPopup==`function`&&n.POPUP_TYPE?!!await n.callGenericPopup(e,n.POPUP_TYPE.CONFIRM,``,{okButton:t,cancelButton:`取消`}):window.confirm(e)}function oT(e){let t=m();if(!t||!Array.isArray(t.tags))return 0;let n=new Set;for(let e of t.tags)e?.id&&A(e.name)&&n.add(e.id);let r=new Set((e??[]).filter(e=>e&&!n.has(e)));if(r.size===0)return 0;let i=new Set;for(let e of t.tags)e?.id&&r.has(e.id)&&e.name&&i.add(e.name);for(let e of Object.keys(t.tagMap??{}))Array.isArray(t.tagMap[e])&&(t.tagMap[e]=t.tagMap[e].filter(e=>!r.has(e)));let a=0;for(let e=t.tags.length-1;e>=0;e--)r.has(t.tags[e]?.id)&&(t.tags.splice(e,1),a+=1);for(let e of r){q.tagMgrSelected.delete(e),q.selectedTagIds.delete(e),q.tagMgrColorId===e&&(q.tagMgrColorId=null);try{document.querySelectorAll(`.tag[id="${CSS.escape(e)}"]`).forEach(e=>e.remove())}catch{}}if(q.selectedFilterTags.size>0)for(let e of i)q.selectedFilterTags.delete(e);let o=tr(`hiddenTags`),s=o.filter(e=>!i.has(e));return s.length!==o.length&&rr(`hiddenTags`,s),t.saveSettingsDebounced?.(),ww(),q.tagMgrOpen&&nD(),a}function sT(e){let t=m();if(!t?.tagMap||!e)return 0;let n=0;for(let r of Object.keys(t.tagMap)){let i=t.tagMap[r];Array.isArray(i)&&i.includes(e)&&(t.tagMap[r]=i.filter(t=>t!==e),n+=1)}return t.saveSettingsDebounced?.(),ww(),q.tagMgrOpen&&nD(),n}async function cT(e){let t=(m()?.tags??[]).find(t=>t?.id===e);t&&(A(t.name)?J(`info`,`自动备份标签不可删除`):await aT(`确定删除标签「${t.name}」吗？
仅移除此标签及角色卡上的标记，不会删除任何角色卡。`,`删除标签`)&&oT([e])>0&&J(`success`,`已删除标签「${t.name}」`))}function lT(){let e=q.els;if(!e)return;e.shelf.classList.toggle(`is-char-selecting`,q.charSelectMode),bw();let t=e.grid.querySelectorAll(`[data-idx]`);for(let e of t){let t=e.dataset.avatar||``,n=q.charSelectMode&&!!t&&q.selectedCharAvatars.has(t);e.classList.toggle(`is-selected`,n);let r=e.querySelector(`.st-sel-chk`);r&&r.classList.contains(`is-checked`)!==n&&(r.classList.toggle(`is-checked`,n),r.innerHTML=n?`<i class="fa-solid fa-check"></i>`:``)}Cw(),pC()}function uT(e=null){q.charSelectMode=!0,e&&(q.selectedCharAvatars.add(e),q.lastSelectedCharAvatar=e),lT()}function dT(){(q.charSelectMode||q.selectedCharAvatars.size!==0)&&(q.charSelectMode=!1,q.selectedCharAvatars.clear(),q.lastSelectedCharAvatar=null,tE(),sE(),yE(),lT())}function fT(e,{shiftKey:t=!1}={}){if(e){if(q.charSelectMode||(q.charSelectMode=!0),t&&q.lastSelectedCharAvatar&&q.lastSelectedCharAvatar!==e){let t=q.lastVisibleRows.length>0?q.lastVisibleRows:sC(),n=t.findIndex(e=>e.ch?.avatar===q.lastSelectedCharAvatar),r=t.findIndex(t=>t.ch?.avatar===e);if(n>=0&&r>=0){let[i,a]=n<r?[n,r]:[r,n],o=!q.selectedCharAvatars.has(e);for(let e=i;e<=a;e++){let n=t[e]?.ch?.avatar;n&&(o?q.selectedCharAvatars.add(n):q.selectedCharAvatars.delete(n))}q.lastSelectedCharAvatar=e,lT();return}}q.selectedCharAvatars.has(e)?q.selectedCharAvatars.delete(e):q.selectedCharAvatars.add(e),q.lastSelectedCharAvatar=e,lT()}}function pT(e=null){q.tagSelectMode=!0,q.tagBatchColorOpen=!1,e&&(q.selectedTagIds.add(e),q.lastSelectedTagId=e),fC()}function mT(){(q.tagSelectMode||q.selectedTagIds.size!==0)&&(q.tagSelectMode=!1,q.selectedTagIds.clear(),q.lastSelectedTagId=null,q.tagBatchColorOpen=!1,fC())}function hT(e,{shiftKey:t=!1}={}){if(e){if(q.tagSelectMode||(q.tagSelectMode=!0),t&&q.lastSelectedTagId&&q.lastSelectedTagId!==e){let t=TS().tagList,n=t.findIndex(e=>e.id===q.lastSelectedTagId),r=t.findIndex(t=>t.id===e);if(n>=0&&r>=0){let[i,a]=n<r?[n,r]:[r,n],o=!q.selectedTagIds.has(e);for(let e=i;e<=a;e++)o?q.selectedTagIds.add(t[e].id):q.selectedTagIds.delete(t[e].id);q.lastSelectedTagId=e,fC();return}}q.selectedTagIds.has(e)?q.selectedTagIds.delete(e):q.selectedTagIds.add(e),q.lastSelectedTagId=e,fC()}}function gT(e,{selector:t,ignoreSelector:n=`button, input, a, label`,onTrigger:r}){let i=0,a=null,o=0,s=0,c=null,l=0,u=()=>{i&&(window.clearTimeout(i),i=0),a=null,c=null};e.addEventListener(`pointerdown`,e=>{if(e.pointerType===`mouse`&&e.button!==0||n&&e.target.closest(n))return;let d=e.target.closest(t);d&&(u(),a=e.pointerId,o=e.clientX,s=e.clientY,c=d,i=window.setTimeout(()=>{let e=c;if(u(),e&&e.isConnected){l=Date.now();try{navigator.vibrate?.(16)}catch{}r(e)}},tS))}),e.addEventListener(`pointermove`,e=>{i&&e.pointerId===a&&Math.hypot(e.clientX-o,e.clientY-s)>nS&&u()},{passive:!0}),e.addEventListener(`pointerup`,u),e.addEventListener(`pointercancel`,u),e.addEventListener(`dragstart`,u),e.addEventListener(`contextmenu`,e=>{Date.now()-l<700&&e.preventDefault()})}function _T(e){let t=document.createElement(`div`);return t.className=`st-drag-ghost`,t.textContent=e,document.body.appendChild(t),window.setTimeout(()=>t.remove(),0),t}async function vT(e,t){let n=m(),r=(e??[]).filter(e=>e?.id),i=(t??[]).filter(e=>e?.avatar);if(!n||r.length===0||i.length===0)return;n.tagMap=n.tagMap||{};let a=0,o=0;for(let e=0;e<i.length;e++){let t=i[e].avatar,s=Array.isArray(n.tagMap[t])?n.tagMap[t]:[],c=null;for(let e=0;e<r.length;e++){let t=r[e].id;(c??s).includes(t)||(c||(c=[...s]),c.push(t),a+=1)}c&&(n.tagMap[t]=c,o+=1)}a===0?J(`info`,i.length===1&&r.length===1?`「${i[0].name}」已有标签「${r[0].name}」`:`选中的角色卡均已拥有这些标签`):(n.saveSettingsDebounced?.(),i.length===1&&r.length===1?J(`success`,`已为「${i[0].name}」添加标签「${r[0].name}」`):r.length===1?J(`success`,`已为 ${o} 张角色卡添加标签「${r[0].name}」`):J(`success`,`已为 ${o} 张角色卡批量添加 ${r.length} 个标签`),ww(),q.tagMgrOpen&&nD())}function yT(e,t){let n=m();if(!n?.tagMap||!e?.id)return 0;let r=(t??[]).filter(e=>e?.avatar),i=0;for(let t of r){let r=n.tagMap[t.avatar];Array.isArray(r)&&r.includes(e.id)&&(n.tagMap[t.avatar]=r.filter(t=>t!==e.id),i+=1)}return i>0?(n.saveSettingsDebounced?.(),J(`success`,`已将 ${i} 张角色卡移出标签「${e.name}」`),ww(),q.tagMgrOpen&&nD()):J(`info`,`选中的角色卡均不在此标签中`),i}async function bT(e,t=!0){let n=m(),r=(e??[]).filter(e=>e?.avatar);if(!n||r.length===0)return;let i=r.filter(e=>C(e)!==!!t);if(i.length===0){J(`info`,t?`选中的角色卡均已在收藏夹中`:`选中的角色卡均未收藏`);return}let a=0,o=typeof n.getRequestHeaders==`function`?n.getRequestHeaders():{"Content-Type":`application/json`},s=0,c=Math.min(4,i.length);await Promise.all(Array.from({length:c},async()=>{for(;s<i.length;){let e=i[s++];try{if(!(await fetch(`/api/characters/merge-attributes`,{method:`POST`,headers:o,body:JSON.stringify({avatar:e.avatar,fav:!!t,data:{extensions:{fav:!!t}}})})).ok)continue;e.fav=!!t,e.data?.extensions&&(e.data.extensions.fav=!!t),a+=1}catch{}}})),a>0?(J(`success`,a===1&&r.length===1?t?`已将「${i[0].name}」加入收藏`:`已取消收藏「${i[0].name}」`:t?`已将 ${a} 张角色卡加入收藏`:`已取消收藏 ${a} 张角色卡`),ww()):J(`error`,t?`批量加入收藏失败`:`批量取消收藏失败`)}function xT(e,t){let n=m();if(!n||!Array.isArray(n.tags))return 0;let r=new Set((e??[]).filter(Boolean)),i=0;for(let e of n.tags)e?.id&&r.has(e.id)&&(e.color=String(t??``).trim(),i+=1);return i>0&&(n.saveSettingsDebounced?.(),ww(),q.tagMgrOpen&&nD()),i}function ST(e){let t=m();if(!t?.tagMap)return 0;let n=new Set((e??[]).filter(Boolean));if(n.size===0)return 0;let r=0;for(let e of Object.keys(t.tagMap)){let i=t.tagMap[e];if(!Array.isArray(i))continue;let a=i.filter(e=>!n.has(e));a.length!==i.length&&(t.tagMap[e]=a,r+=1)}return t.saveSettingsDebounced?.(),ww(),q.tagMgrOpen&&nD(),r}async function CT(e){let t=m();if(!t||!Array.isArray(t.tags))return;let n=t.tags.filter(t=>t?.id&&e.includes(t.id));if(n.length<2)return;let r=n[0].name,i=``,a=`将选中的 ${n.length} 个标签合并为一个标签，请输入合并后的名称：`;if(typeof t.callGenericPopup==`function`&&t.POPUP_TYPE){let e=await t.callGenericPopup(a,t.POPUP_TYPE.INPUT,r,{okButton:`确认合并`,cancelButton:`取消`});i=typeof e==`string`?e.trim():``}else i=String(window.prompt(a,r)??``).trim();if(!i)return;let o=t.tags.find(e=>e?.name?.toLowerCase()===i.toLowerCase());o||(o=n[0],o.name=i);let s=new Set(n.map(e=>e.id).filter(e=>e!==o.id));t.tagMap=t.tagMap||{};for(let e of Object.keys(t.tagMap)){let n=t.tagMap[e];if(!Array.isArray(n)||!n.some(e=>s.has(e)))continue;let r=n.filter(e=>!s.has(e));r.includes(o.id)||r.push(o.id),t.tagMap[e]=r}for(let e=t.tags.length-1;e>=0;e--)s.has(t.tags[e]?.id)&&t.tags.splice(e,1);if(q.selectedTagIds.clear(),q.selectedTagIds.add(o.id),q.selectedFilterTags.size>0){let e=!1;for(let t of n)q.selectedFilterTags.delete(t.name)&&(e=!0);e&&q.selectedFilterTags.add(o.name)}let c=tr(`hiddenTags`),l=new Set(n.map(e=>e.name));if(c.some(e=>l.has(e))){let e=c.filter(e=>!l.has(e));c.includes(o.name)&&!e.includes(o.name)&&e.push(o.name),rr(`hiddenTags`,e)}t.saveSettingsDebounced?.(),J(`success`,`已将 ${n.length} 个标签合并为「${o.name}」`),ww(),q.tagMgrOpen&&nD()}function wT(e,t,n=`before`){let r=m();if(!r||!Array.isArray(r.tags))return!1;let i=new Set((e??[]).filter(Boolean));if(i.size===0||!t||i.has(t))return!1;let a=ee(fS(),r).map(e=>e.id),o=a.filter(e=>i.has(e));if(o.length===0)return!1;let s=a.filter(e=>!i.has(e)),c=s.indexOf(t);if(c<0)return!1;s.splice(n===`after`?c+1:c,0,...o);let l=new Map(s.map((e,t)=>[e,t+1]));for(let e of r.tags)e?.id&&l.has(e.id)&&(e.sort_order=l.get(e.id));return r.saveSettingsDebounced?.(),fC(),!0}function TT(){let e=q.draggingCharAvatars.length>0;q.draggingCharAvatars=[],document.body.classList.remove(`st-dragging-card`),q.els?.shelf?.querySelectorAll(`.is-dragging`).forEach(e=>e.classList.remove(`is-dragging`)),q.els?.shelf?.querySelectorAll(`.is-drop-over`).forEach(e=>e.classList.remove(`is-drop-over`)),e&&(fC(),Cw())}function ET(){let e=q.draggingTagIds.length>0;q.draggingTagIds=[],document.body.classList.remove(`st-dragging-tag`),q.els?.shelf?.querySelectorAll(`.is-dragging, .is-drop-over, .is-drop-before, .is-drop-after, .is-tag-drop-target`).forEach(e=>e.classList.remove(`is-dragging`,`is-drop-over`,`is-drop-before`,`is-drop-after`,`is-tag-drop-target`)),e&&pC()}function eE(){if(uC().length===0)return;q.batchTagEl||iE(),q.batchTagOpen=!0,q.batchTagQuery=``,q.batchTagChanges.clear();let e=q.batchTagEl.querySelector(`.st-bt-search`);e&&(e.value=``),q.batchTagEl.classList.add(`is-open`),q.batchTagEl.setAttribute(`aria-hidden`,`false`),rE()}function tE(){q.batchTagEl&&(q.batchTagOpen=!1,q.batchTagChanges.clear(),q.batchTagEl.classList.remove(`is-open`),q.batchTagEl.setAttribute(`aria-hidden`,`true`))}function nE(e,t,n){let r=0;for(let i of t){let t=n?.tagMap?.[i.avatar];Array.isArray(t)&&t.includes(e)&&(r+=1)}return r===0?{state:`none`,count:r}:r===t.length?{state:`all`,count:r}:{state:`partial`,count:r}}function rE(){let e=q.batchTagEl;if(!e||!q.batchTagOpen)return;let t=m(),n=TS(),r=uC(n),i=n.tagList,a=q.batchTagQuery.trim().toLowerCase(),o=a?i.filter(e=>e.name.toLowerCase().includes(a)):i,s=new Map,l=t?.tagMap;if(l&&typeof l==`object`)for(let e=0;e<r.length;e++){let t=l[r[e].avatar];if(Array.isArray(t))for(let e=0;e<t.length;e++){let n=t[e];s.set(n,(s.get(n)??0)+1)}}let u=e.querySelector(`.st-bt-sub`);u&&(u.textContent=`已选 ${r.length} 张角色卡`);let d=e.querySelector(`[data-bt="apply"]`);if(d){let e=q.batchTagChanges.size;d.disabled=e===0,d.textContent=e>0?`应用更改（${e} 项）`:`应用更改`}let f=e.querySelector(`.st-bt-list`);f&&(f.innerHTML=o.length===0?`<div class="st-tm-empty">${i.length===0?`还没有标签，在上方新建并自动勾选。`:`没有匹配的标签。`}</div>`:o.map(e=>{let t=s.get(e.id)??0,n=t===0?`none`:t===r.length?`all`:`partial`,i=q.batchTagChanges.get(e.id)||null,a=i===`add`?`all`:i===`remove`?`none`:n,o=i===`add`?`<span class="st-bt-diff is-add">+ 批量添加</span>`:i===`remove`?`<span class="st-bt-diff is-rm">- 批量移除</span>`:n===`partial`?`<span class="st-bt-diff is-mix">${t}/${r.length} 已有</span>`:n===`all`?`<span class="st-bt-diff is-done">全部已有</span>`:``;return`
                <button type="button" class="st-bt-row${a===`all`?` is-all`:a===`partial`?` is-partial`:``}" data-bt-tag="${c(e.id)}">
                    <span class="st-bt-box">
                        ${a===`all`?`<i class="fa-solid fa-check"></i>`:a===`partial`?`<i class="fa-solid fa-minus"></i>`:``}
                    </span>
                    <span class="st-tag-dot"${e.color?` style="background:${c(e.color)}"`:``}></span>
                    <span class="st-bt-name">${c(e.name)}</span>
                    ${o}
                </button>`}).join(``))}function iE(){document.getElementById(h9)?.remove();let e=document.createElement(`div`);e.id=h9,e.className=`st-shell-root`,e.setAttribute(`aria-hidden`,`true`),e.innerHTML=`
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
        </div>`,document.body.appendChild(e),q.batchTagEl=e;let t=e.querySelector(`.st-bt-new-in`),n=()=>{let e=String(t?.value??``).trim();if(!e)return;let n=rT(e);n?.tag&&(t.value=``,q.batchTagChanges.set(n.tag.id,`add`),fC(),rE())};t?.addEventListener(`keydown`,e=>{e.key===`Enter`&&(e.preventDefault(),n())});let r=e.querySelector(`.st-bt-search`);r?.addEventListener(`input`,()=>{q.batchTagQuery=r.value,rE()}),e.addEventListener(`click`,async t=>{if(t.target===e)return tE();let r=t.target.closest(`[data-bt]`)?.dataset.bt;if(r===`close`)return tE();if(r===`create`)return n();if(r===`apply`){let e=m(),t=uC();if(!e||t.length===0)return tE();e.tagMap=e.tagMap||{};let n=0,r=0;for(let[i,a]of q.batchTagChanges.entries())for(let o of t){let t=Array.isArray(e.tagMap[o.avatar])?e.tagMap[o.avatar]:[];a===`add`?t.includes(i)||(e.tagMap[o.avatar]=[...t,i],n+=1):a===`remove`&&t.includes(i)&&(e.tagMap[o.avatar]=t.filter(e=>e!==i),r+=1)}e.saveSettingsDebounced?.(),tE();let i=[];n>0&&i.push(`添加 ${n} 项`),r>0&&i.push(`移除 ${r} 项`),J(`success`,i.length>0?`标签已更新（${i.join(`，`)}）`:`标签无变更`),ww(),q.tagMgrOpen&&nD();return}let i=t.target.closest(`[data-bt-tag]`);if(i){let e=i.dataset.btTag,t=nE(e,uC(),m()),n=q.batchTagChanges.get(e)||null;n===`add`?t.state===`none`?q.batchTagChanges.delete(e):q.batchTagChanges.set(e,`remove`):n===`remove`?t.state===`all`?q.batchTagChanges.delete(e):q.batchTagChanges.set(e,`add`):t.state===`all`?q.batchTagChanges.set(e,`remove`):q.batchTagChanges.set(e,`add`),rE()}})}function aE(e){return String(e?.avatar??``).replace(/\.[^.]+$/,``)}async function oE(e){let t=[...new Set((e??[]).filter(Boolean))];if(t.length===0)return;q.batchDelEl||uE(),q.batchDelAvatars=t,q.batchDelOpen=!0,q.batchDelBusy=!1,q.batchDelWorlds=[];let n=fS(),r=new Set(t),i=n.filter(e=>e?.avatar&&r.has(e.avatar));if(i.length===0)return;let o=null;try{o=await a(()=>import(`/scripts/world-info.js`),[],import.meta.url)}catch{o=null}let s=Array.isArray(o?.world_names)?o.world_names:[],c=s.length>0?new Set(s):null,l=Array.isArray(o?.world_info?.charLore)?o.world_info.charLore:[],u=new Map;for(let e of l)e?.name&&Array.isArray(e.extraBooks)&&e.extraBooks.length>0&&u.set(e.name,e.extraBooks);let d=new Set,f=[];for(let e of i){let t=String(e?.data?.extensions?.world??``).trim();t&&!d.has(t)&&(!c||c.has(t))&&(d.add(t),f.push(t));let n=aE(e),r=u.get(n);if(r)for(let e of r){let t=String(e??``).trim();t&&!d.has(t)&&(!c||c.has(t))&&(d.add(t),f.push(t))}}let p=new Map;if(d.size>0)for(let e=0;e<n.length;e++){let t=n[e];if(!t?.avatar||r.has(t.avatar))continue;let i=t.name||t.avatar,a=String(t?.data?.extensions?.world??``).trim();a&&d.has(a)&&(p.has(a)||p.set(a,[]),p.get(a).push(i));let o=aE(t),s=u.get(o);if(s)for(let e=0;e<s.length;e++){let t=String(s[e]??``).trim();t&&t!==a&&d.has(t)&&(p.has(t)||p.set(t,[]),p.get(t).push(i))}}q.batchDelWorlds=f.map(e=>({name:e,sharedWith:p.get(e)??[]})),q.batchDelEl.classList.add(`is-open`),q.batchDelEl.setAttribute(`aria-hidden`,`false`),cE()}function sE(){q.batchDelEl&&!q.batchDelBusy&&(q.batchDelOpen=!1,q.batchDelAvatars=[],q.batchDelWorlds=[],q.batchDelEl.classList.remove(`is-open`),q.batchDelEl.setAttribute(`aria-hidden`,`true`))}function cE(){let e=q.batchDelEl;if(!e||!q.batchDelOpen)return;let t=new Set(q.batchDelAvatars),n=fS().filter(e=>e?.avatar&&t.has(e.avatar)),r=n.slice(0,8).map(e=>e.name||e.avatar),i=Math.max(0,n.length-r.length),a=q.batchDelWorlds.filter(e=>e.sharedWith.length===0);e.innerHTML=`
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
        </div>`}async function lE(){let e=q.batchDelEl;if(!e||q.batchDelBusy)return;let t=[...q.batchDelAvatars];if(t.length===0)return sE();let n=!!e.querySelector(`input[name="bdel-chats"]`)?.checked,r=[...e.querySelectorAll(`input[name="bdel-world"]:checked`)].map(e=>e.value).filter(Boolean);q.batchDelBusy=!0;let i=e.querySelector(`[data-bd="confirm"]`),a=e.querySelector(`[data-bd="cancel"]`),o=e.querySelector(`.st-bd-progress`);i&&(i.disabled=!0),a&&(a.disabled=!0);let s=0,c=0,l=[];try{let{deleted:e,failed:i}=await O(t,{deleteChats:n,onProgress:(e,t)=>{o&&(o.textContent=`正在删除角色 ${e+1} / ${t}…`)}});s=e.length,c=i.length;for(let t of e)q.selectedCharAvatars.delete(t);if(i.length>0&&dS(`批量删除部分失败:`,i),r.length>0)try{let e=await df(r,{onProgress:(e,t)=>{o&&(o.textContent=`正在清理世界书 ${e+1} / ${t}…`)}});l.push(...e.deleted),e.failed.length>0&&dS(`删除世界书部分失败:`,e.failed),e.syncError&&dS(`删除世界书后同步失败:`,e.syncError)}catch(e){dS(`删除世界书异常:`,e)}let a=[`已删除 ${s} 张角色卡`];n&&a.push(`已删聊天记录`),l.length>0&&a.push(`已删 ${l.length} 本世界书`),c>0&&a.push(`${c} 张失败`),J(c>0?`warning`:`success`,a.join(` · `))}catch(e){J(`error`,`批量删除失败：${e.message}`)}finally{q.batchDelBusy=!1,sE(),q.selectedCharAvatars.size===0&&(q.charSelectMode=!1),ww()}}function uE(){document.getElementById(g9)?.remove();let e=document.createElement(`div`);e.id=g9,e.className=`st-shell-root`,e.setAttribute(`aria-hidden`,`true`),document.body.appendChild(e),q.batchDelEl=e,e.addEventListener(`click`,t=>{if(t.target===e)return sE();let n=t.target.closest(`[data-bd]`)?.dataset.bd;if(n===`cancel`)return sE();if(n===`confirm`)return void lE();if(n===`select-exclusive`){let t=[...e.querySelectorAll(`input[name="bdel-world"][data-exclusive="1"]`)],n=t.length>0&&t.every(e=>e.checked);for(let e of t)e.checked=!n}})}function dE(e){let t=e?.data?.character_book??e?.character_book;if(!t||typeof t!=`object`||!t.entries)return null;let n=Array.isArray(t.entries)?t.entries.length:typeof t.entries==`object`?Object.keys(t.entries).length:0;return n<=0?null:{book:t,entryCount:n,rawName:String(t.name??``).trim()}}function fE(e,t=null){let n=new Set,r=e?.world_info?.charLore;if(!Array.isArray(r))return n;for(let e of r)e?.name&&Array.isArray(e.extraBooks)&&e.extraBooks.some(e=>{let n=String(e??``).trim();return n?!t||t.has(n):!1})&&n.add(String(e.name));return n}function pE(e,t,n){let r=String(e?.data?.extensions?.world??``).trim();if(r!==``)return!n||n.has(r)?{status:`bound`,primary:r}:{status:`dangling`,primary:r};let i=String(e?.avatar??``).replace(/\.[^.]+$/,``);return i&&t.has(i)?{status:`bound`,primary:``}:{status:`unbound`,primary:``}}async function mE(e,t){try{let n=await fetch(`/api/characters/get`,{method:`POST`,headers:t,body:JSON.stringify({avatar_url:e})});return n.ok?await n.json():null}catch{return null}}function hE(e,t){let n=String(e??``).trim()||`内嵌世界书`;if(!t.has(n.toLowerCase()))return t.add(n.toLowerCase()),{targetName:n,renamed:!1};let r=n.replace(/\s*\(\d+\)$/,``)||n;for(let e=1;e<1e5;e++){let n=`${r} (${e})`;if(!t.has(n.toLowerCase()))return t.add(n.toLowerCase()),{targetName:n,renamed:!0}}let i=`${r} (${Date.now()})`;return t.add(i.toLowerCase()),{targetName:i,renamed:!0}}function gE(e,t){let n=q.batchLoreEl;if(!n||!q.batchLoreOpen)return;let r=t>0?Math.min(100,Math.round(e/t*100)):0,i=n.querySelector(`.st-bl-scan-num`),a=n.querySelector(`.st-bl-prog-fill`);i&&a?(i.textContent=`${e} / ${t}`,a.style.width=`${r}%`):n.innerHTML=`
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
        </div>`}async function _E(e){let t=++q.batchLoreScanSeq;q.batchLoreScanning=!0,q.batchLoreBookCache.clear();let n=null,r=null;try{await(n=await a(()=>import(`/scripts/world-info.js`),[],import.meta.url)).updateWorldInfoList?.(),Array.isArray(n.world_names)&&(r=new Set(n.world_names.map(e=>String(e??``))))}catch{r=n=null}if(t!==q.batchLoreScanSeq||!q.batchLoreOpen)return;let i=new Set((Array.isArray(n?.world_names)?n.world_names:[]).map(e=>String(e??``).trim().toLowerCase()).filter(Boolean)),o=fE(n,r),s=fS(),c=s;if(e===`selected`&&q.batchLoreSourceAvatars instanceof Set)c=s.filter(e=>e?.avatar&&q.batchLoreSourceAvatars.has(e.avatar));else if(e===`visible`){let e=new Set(q.lastVisibleAvatars);c=s.filter(t=>t?.avatar&&e.has(t.avatar))}let l=[],u=0;for(let e=0;e<c.length;e++){let t=c[e];if(!t?.avatar)continue;let n=pE(t,o,r);n.status===`bound`?u+=1:l.push({ch:t,danglingWorld:n.status===`dangling`?n.primary:``})}let d=l.filter(e=>!!e.ch.shallow),f=new Map;if(d.length>0){let e=m(),n=typeof e?.getRequestHeaders==`function`?e.getRequestHeaders():{"Content-Type":`application/json`},r=0,i=0,a=0;if(gE(0,d.length),await Promise.all(Array.from({length:Math.min(6,d.length)},async()=>{for(;i<d.length;){if(t!==q.batchLoreScanSeq||!q.batchLoreOpen)return;let e=d[i++],o=await mE(e.ch.avatar,n);if(t!==q.batchLoreScanSeq||!q.batchLoreOpen)return;let s=o?dE(o):null;f.set(e.ch.avatar,s),r+=1;let c=performance.now();(r===d.length||c-a>=80)&&(a=c,gE(r,d.length))}})),t!==q.batchLoreScanSeq||!q.batchLoreOpen)return}let p=[],h=0;for(let e=0;e<l.length;e++){let{ch:t,danglingWorld:n}=l[e],r=t.shallow?f.get(t.avatar):dE(t);if(!r)continue;let{targetName:a,renamed:o}=hE(r.rawName||`${t.name||`角色`} 内嵌世界书`,i);n&&(h+=1),p.push({avatar:t.avatar,name:String(t.name||t.avatar),entryCount:r.entryCount,rawName:r.rawName,targetName:a,renamed:o,danglingWorld:n}),p.length<=80&&r.book&&q.batchLoreBookCache.set(t.avatar,r.book)}q.batchLoreScanning=!1,q.batchLoreScope=e,q.batchLoreIncludeDangling=!0,q.batchLoreItems=p,q.batchLoreSelected=new Set(p.map(e=>e.avatar)),q.batchLoreSkippedBound=u,q.batchLoreDanglingCount=h,q.batchLoreTotalScanned=c.length,q.batchLoreRenderLimit=120}async function vE({scope:e=`all`,avatars:t=null,onDone:n=null}={}){if(q.batchLoreBusy)return;q.batchLoreEl||EE(),q.batchLoreSourceAvatars=Array.isArray(t)&&t.length>0?new Set(t):null,q.batchLoreOnDone=typeof n==`function`?n:null;let r=q.batchLoreSourceAvatars?`selected`:e;q.batchLoreQuery=``,q.batchLoreCancel=!1,q.batchLoreOpen=!0,q.batchLoreEl.classList.add(`is-open`),q.batchLoreEl.setAttribute(`aria-hidden`,`false`),q.batchLoreEl.innerHTML=`
        <div class="st-bl-card" role="dialog" aria-label="绑定内嵌世界书">
            <div class="st-bl-loading"><i class="fa-solid fa-spinner fa-spin"></i> 正在扫描角色卡内嵌世界书…</div>
        </div>`,await _E(r),q.batchLoreOpen&&!q.batchLoreScanning&&wE()}function yE(){q.batchLoreEl&&!q.batchLoreBusy&&(q.batchLoreScanSeq+=1,q.batchLoreScanning=!1,q.batchLoreOpen=!1,q.batchLoreCancel=!1,q.batchLoreItems=[],q.batchLoreBookCache.clear(),q.batchLoreSelected.clear(),q.batchLoreSourceAvatars=null,q.batchLoreOnDone=null,q.batchLoreQuery=``,q.batchLoreEl.classList.remove(`is-open`),q.batchLoreEl.setAttribute(`aria-hidden`,`true`))}function bE(){return q.batchLoreIncludeDangling?q.batchLoreItems:q.batchLoreItems.filter(e=>!e.danglingWorld)}function xE(){let e=bE(),t=q.batchLoreQuery.trim().toLowerCase();return t?e.filter(e=>e.name.toLowerCase().includes(t)||e.targetName.toLowerCase().includes(t)):e}function SE(){let e=q.batchLoreEl;if(!e||!q.batchLoreOpen)return;let t=bE(),n=xE(),r=t.filter(e=>q.batchLoreSelected.has(e.avatar)).length,i=n.length>0&&n.every(e=>q.batchLoreSelected.has(e.avatar)),a=e.querySelector(`[data-bl="toggle-all"]`);a instanceof HTMLInputElement&&(a.checked=i,a.disabled=n.length===0||q.batchLoreBusy);let o=e.querySelector(`.st-bl-sel-stat`);o&&(o.textContent=`已选 ${r} / ${t.length}`);let s=e.querySelector(`[data-bl="confirm"]`);s instanceof HTMLButtonElement&&!q.batchLoreBusy&&(s.disabled=r===0,s.innerHTML=`<i class="fa-solid fa-link"></i> ${r>0?`绑定选中（${r}）`:`开始绑定`}`)}function CE(){let e=q.batchLoreEl?.querySelector(`.st-bl-list`);if(!e)return;let t=bE(),n=xE();if(n.length===0){e.innerHTML=`<div class="st-bl-empty">${c(t.length===0?q.batchLoreSkippedBound>0?`所有携带内嵌世界书的角色卡均已绑定，无需处理。`:q.batchLoreDanglingCount>0&&!q.batchLoreIncludeDangling?`暂无未绑定的角色卡；勾选「含失效绑定」可修复已丢失的世界书绑定。`:`没有需要绑定内嵌世界书的角色卡。`:`没有匹配的角色卡或世界书。`)}</div>`,SE();return}let r=q.batchLoreRenderLimit,i=n.slice(0,r),a=n.length-i.length,o=i.map(e=>{let t=q.batchLoreSelected.has(e.avatar),n=e.danglingWorld?`绑定已失效 · ${e.entryCount} 条`:`${e.entryCount} 条`,r=e.renamed?`已有同名世界书，将保存为「${e.targetName}」`:`将导入并绑定「${e.targetName}」`;return`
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
                </label>`}).join(``);a>0&&(o+=`<button type="button" class="st-btn st-btn-ghost st-btn-xs st-bl-more-btn" data-bl="show-more">展开更多（还有 ${a} 张）</button>`),e.innerHTML=o,SE()}function wE(){let e=q.batchLoreEl;if(!e||!q.batchLoreOpen)return;let t=bE(),n=q.batchLoreItems.length,r=t.filter(e=>q.batchLoreSelected.has(e.avatar)).length,i=!q.batchLoreSourceAvatars&&(q.filter!==`all`||q.onlyFav||q.selectedFilterTags.size>0||!!q.query.trim()),a=[`为未绑定的角色卡导入内置世界书，已有绑定保持不变`];q.batchLoreSkippedBound>0&&a.push(`已跳过 ${q.batchLoreSkippedBound} 张`),e.innerHTML=`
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
        </div>`;let o=e.querySelector(`.st-bl-search`);o?.addEventListener(`input`,()=>{q.batchLoreQuery=o.value,q.batchLoreRenderLimit=120,CE()}),CE()}async function TE(){if(q.batchLoreBusy||!q.batchLoreOpen)return;let e=bE().filter(e=>q.batchLoreSelected.has(e.avatar));if(e.length===0)return;let t=m();if(!t)return;q.batchLoreBusy=!0,q.batchLoreCancel=!1;let n=q.batchLoreEl,r=n?.querySelector(`.st-bl-progress`),i=n?.querySelector(`[data-bl="confirm"]`),o=[...n?.querySelectorAll(`[data-bl="cancel"]`)??[]],s=n?.querySelector(`.st-tm-head [data-bl="cancel"]`),l=n?.querySelector(`.st-tm-foot [data-bl="cancel"]`);s instanceof HTMLButtonElement&&(s.disabled=!0),l instanceof HTMLButtonElement&&(l.textContent=`停止剩余`),i instanceof HTMLButtonElement&&(i.disabled=!0,i.innerHTML=`<i class="fa-solid fa-spinner fa-spin"></i> 正在绑定…`);for(let e of n?.querySelectorAll(`.st-bl-list input, .st-bl-bar input, [data-bl-scope]`)??[])(e instanceof HTMLInputElement||e instanceof HTMLButtonElement)&&(e.disabled=!0);let u=(e,t,n)=>{if(!r)return;let i=t>0?Math.min(100,Math.round(e/t*100)):0;r.hidden=!1,r.innerHTML=`
            <div class="st-bl-prog-row">
                <span class="st-bl-prog-txt"><i class="fa-solid fa-spinner fa-spin"></i> ${c(n)}</span>
                <span class="st-bl-prog-num">${e} / ${t}</span>
            </div>
            <div class="st-bl-prog-track"><span class="st-bl-prog-fill" style="width:${i}%"></span></div>`},d=0,f=0,p=[];try{let n=await a(()=>import(`/scripts/world-info.js`),[],import.meta.url),r=null;try{r=(await a(()=>import(`/scripts/util/AccountStorage.js`),[],import.meta.url))?.accountStorage??null}catch{r=null}let i=Array.isArray(n.world_names)?new Set(n.world_names.map(e=>String(e??``))):null,o=fE(n,i),s=new Map;for(let e of fS())e?.avatar&&s.set(e.avatar,e);let c=typeof t.getRequestHeaders==`function`?t.getRequestHeaders():{"Content-Type":`application/json`};for(let t=0;t<e.length&&!q.batchLoreCancel;t++){let a=e[t];u(t,e.length,`正在绑定「${a.name}」…`);let l=s.get(a.avatar);if(!l){p.push({name:a.name,error:`角色卡不存在`});continue}let m=pE(l,o,i);if(m.status===`bound`||m.status===`dangling`&&!q.batchLoreIncludeDangling){f+=1;continue}let h=q.batchLoreBookCache.get(l.avatar)??dE(l)?.book??null;if(q.batchLoreBookCache.delete(l.avatar),!h&&l.shallow){let e=await mE(l.avatar,c);h=e?dE(e)?.book??null:null}if(!h)f+=1;else try{let e=Array.isArray(h.entries)?h:{...h,entries:Object.values(h.entries)},t=typeof n.convertCharacterBook==`function`?n.convertCharacterBook(e):{entries:{}};if(typeof n.saveWorldInfo!=`function`)throw Error(`当前酒馆版本暂不支持保存世界书`);let o=await rs(a.targetName,t,{wiMod:n,updateList:!1}),s=await fetch(`/api/characters/merge-attributes`,{method:`POST`,headers:c,body:JSON.stringify({avatar:l.avatar,data:{extensions:{world:o}}})});if(!s.ok)throw Error(`HTTP ${s.status}`);l.data=l.data||{},l.data.extensions=l.data.extensions||{},l.data.extensions.world=o,i?.add(o);try{r?.setItem?.(`AlertWI_${l.avatar}`,`true`)}catch{}d+=1}catch(e){console.warn(`[BetterTavern UI] 批量绑定内嵌世界书失败:`,a.name,e),p.push({name:a.name,error:e?.message||String(e)})}}u(e.length,e.length,`正在刷新世界书列表…`);try{await n.updateWorldInfoList?.()}catch(e){console.warn(`[BetterTavern UI] 批量绑定后刷新世界书列表失败:`,e)}let l=[];d>0&&l.push(`已绑定 ${d} 张`),f>0&&l.push(`跳过 ${f} 张`),q.batchLoreCancel&&l.push(`已停止剩余任务`),p.length>0&&l.push(`失败 ${p.length} 张`),p.length>0?J(`warning`,`内嵌世界书绑定完成：${l.join(`，`)}`):d>0?J(`success`,`已为 ${d} 张角色卡导入并绑定内嵌世界书${q.batchLoreCancel?`（已停止剩余）`:``}`):J(`info`,l.join(`，`)||`没有需要更新的绑定`)}catch(e){J(`error`,`批量绑定内嵌世界书失败：${e?.message||e}`)}finally{q.batchLoreBusy=!1,q.batchLoreCancel=!1;for(let e of o)e instanceof HTMLButtonElement&&(e.disabled=!1);let e=q.batchLoreOnDone;yE(),CS(),ww();try{e?.()}catch{}}}function EE(){document.getElementById(_9)?.remove();let e=document.createElement(`div`);e.id=_9,e.className=`st-shell-root`,e.setAttribute(`aria-hidden`,`true`),document.body.appendChild(e),q.batchLoreEl=e,e.addEventListener(`change`,e=>{if(q.batchLoreBusy)return;let t=e.target;if(!(t instanceof HTMLInputElement))return;if(t.dataset.bl===`toggle-dangling`){q.batchLoreIncludeDangling=t.checked,q.batchLoreRenderLimit=120,wE();return}if(t.dataset.bl===`toggle-all`){let e=xE();if(t.checked)for(let t of e)q.batchLoreSelected.add(t.avatar);else for(let t of e)q.batchLoreSelected.delete(t.avatar);CE();return}let n=t.dataset.blAvatar;n&&(t.checked?q.batchLoreSelected.add(n):q.batchLoreSelected.delete(n),t.closest(`.st-bl-row`)?.classList.toggle(`is-checked`,t.checked),SE())}),e.addEventListener(`click`,async t=>{if(t.target===e){q.batchLoreBusy||yE();return}let n=t.target.closest(`[data-bl-scope]`);if(n&&!q.batchLoreBusy){let e=n.dataset.blScope;e&&e!==q.batchLoreScope&&(await _E(e),q.batchLoreOpen&&!q.batchLoreScanning&&wE());return}let r=t.target.closest(`[data-bl]`)?.dataset.bl;if(r===`cancel`){if(q.batchLoreBusy){q.batchLoreCancel=!0;let t=e.querySelector(`.st-tm-foot [data-bl="cancel"]`);t instanceof HTMLButtonElement&&(t.disabled=!0,t.textContent=`正在停止…`)}else yE()}else{if(r===`confirm`)return void TE();r===`show-more`&&(q.batchLoreRenderLimit+=120,CE())}})}function eD(){q.tagMgrEl||rD(),q.tagMgrOpen=!0,q.tagMgrQuery=``,q.tagMgrSelected.clear(),q.tagMgrColorId=null,q.tagMgrEl.classList.add(`is-open`),q.tagMgrEl.setAttribute(`aria-hidden`,`false`),nD()}function tD(){q.tagMgrEl&&(q.tagMgrOpen=!1,q.tagMgrColorId=null,q.tagMgrSelected.clear(),q.tagMgrEl.classList.remove(`is-open`),q.tagMgrEl.setAttribute(`aria-hidden`,`true`))}function nD(){let e=q.tagMgrEl;if(!e||!q.tagMgrOpen)return;let t=m(),n=ee(fS(),t),r=q.tagMgrQuery.trim().toLowerCase(),i=r?n.filter(e=>e.name.toLowerCase().includes(r)):n,a=n.filter(e=>e.count===0&&!A(e.name)),o=i.filter(e=>!A(e.name)),s=o.length>0&&o.every(e=>q.tagMgrSelected.has(e.id)),l=e.querySelector(`.st-tm-total`);l&&(l.textContent=`${n.length} 个`);let u=e.querySelector(`.st-tm-search-wrap`);u&&(u.hidden=n.length<6);let d=e.querySelector(`[data-tm="toggle-all"]`);d&&(d.checked=s,d.disabled=i.length===0);let f=e.querySelector(`[data-tm="clean-unused"]`);f&&(f.disabled=a.length===0,f.innerHTML=`<i class="fa-solid fa-broom"></i> 清理空标签（${a.length}）`);let p=e.querySelector(`[data-tm="delete-selected"]`);p&&(p.disabled=q.tagMgrSelected.size===0,p.innerHTML=`<i class="fa-solid fa-trash-can"></i> 批量删除（${q.tagMgrSelected.size}）`);let h=e.querySelector(`.st-tm-list`);if(!h)return;if(i.length===0){h.innerHTML=`<div class="st-tm-empty">${n.length===0?`还没有标签，在上方输入名称即可创建。`:`没有匹配的标签。`}</div>`;return}let g=nC();h.innerHTML=i.map(e=>{let t=A(e.name),n=g.has(e.name),r=e.name.replace(/\u200B/g,``),i=!t&&q.tagMgrSelected.has(e.id),a=q.tagMgrColorId===e.id?`<div class="st-tm-palette">
                       ${lS.map(t=>`<button type="button" class="st-tm-swatch${e.color===t?` is-active`:``}" data-tm-set-color="${c(e.id)}" data-color="${t}" style="background:${t}" title="选择颜色"></button>`).join(``)}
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
                </div>`}).join(``)}function rD(){document.getElementById(m9)?.remove();let e=document.createElement(`div`);e.id=m9,e.className=`st-shell-root`,e.setAttribute(`aria-hidden`,`true`),e.innerHTML=`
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
        </div>`,document.body.appendChild(e),q.tagMgrEl=e;let t=e.querySelector(`.st-tm-new-in`),n=()=>{let e=String(t?.value??``).trim();if(!e)return;let n=rT(e);n?.tag&&(t.value=``,J(n.created?`success`:`info`,n.created?`已创建标签「${n.tag.name}」`:`标签「${n.tag.name}」已存在`),ww(),nD())};t?.addEventListener(`keydown`,e=>{e.key===`Enter`&&(e.preventDefault(),n())});let r=e.querySelector(`.st-tm-search`);r?.addEventListener(`input`,()=>{q.tagMgrQuery=r.value,nD()}),e.addEventListener(`click`,async t=>{if(t.target===e){tD();return}let r=t.target.closest(`[data-tm]`)?.dataset.tm;if(r===`close`)return tD();if(r===`create`)return n();if(r===`clean-unused`){let e=ee(fS(),m()).filter(e=>e.count===0&&!A(e.name));if(e.length===0||!await aT(`确定清理全部 ${e.length} 个空标签吗？`,`清理 ${e.length} 个空标签`))return;let t=oT(e.map(e=>e.id));t>0&&J(`success`,`已清理 ${t} 个空标签`);return}if(r===`delete-selected`){let e=[...q.tagMgrSelected];if(e.length===0||!await aT(`确定批量删除选中的 ${e.length} 个标签吗？
不会删除任何角色卡。`,`删除 ${e.length} 个标签`))return;let t=oT(e);t>0&&J(`success`,`已批量删除 ${t} 个标签`);return}let i=t.target.closest(`[data-tm-color-toggle]`);if(i){let e=i.dataset.tmColorToggle;q.tagMgrColorId=q.tagMgrColorId===e?null:e,nD();return}let a=t.target.closest(`[data-tm-set-color]`);if(a){let e=a.dataset.tmSetColor,t=a.dataset.color||``,n=m(),r=(n?.tags??[]).find(t=>t?.id===e);r&&(r.color=t,n.saveSettingsDebounced?.(),ww(),nD());return}let o=t.target.closest(`[data-tm-hide]`);if(o){iC(o.dataset.tmHide);return}let s=t.target.closest(`[data-tm-jump]`);if(s){q.filter=`all`,q.selectedFilterTags.clear(),q.selectedFilterTags.add(s.dataset.tmJump),tD(),yS(!1),ww();return}let c=t.target.closest(`[data-tm-unbind]`);if(c){let e=c.dataset.tmUnbind,t=(m()?.tags??[]).find(t=>t?.id===e);if(!t)return;if(A(t.name)){J(`info`,`自动备份标签不可批量清空`);return}if(!await aT(`确定移除所有角色卡上的「${t.name}」标签吗？（标签本身会保留）`,`清空关联`))return;J(`success`,`已从 ${sT(e)} 张角色卡移除标签「${t.name}」`);return}let l=t.target.closest(`[data-tm-del]`);l&&await cT(l.dataset.tmDel)}),e.addEventListener(`change`,e=>{if(e.target.matches(`[data-tm="toggle-all"]`)){let t=ee(fS(),m()),n=q.tagMgrQuery.trim().toLowerCase(),r=n?t.filter(e=>e.name.toLowerCase().includes(n)):t;if(e.target.checked)for(let e of r)A(e.name)||q.tagMgrSelected.add(e.id);else for(let e of r)q.tagMgrSelected.delete(e.id);nD();return}let t=e.target.closest(`[data-tm-chk]`);if(t){let e=t.dataset.tmChk;t.checked?q.tagMgrSelected.add(e):q.tagMgrSelected.delete(e),nD();return}let n=e.target.closest(`[data-tm-color-pick]`);if(n){let e=n.dataset.tmColorPick,t=m(),r=(t?.tags??[]).find(t=>t?.id===e);r&&(r.color=n.value,t.saveSettingsDebounced?.(),ww(),nD());return}let r=e.target.closest(`[data-tm-rename]`);if(r){let e=r.dataset.tmRename,t=r.value.trim(),n=m(),i=(n?.tags??[]).find(t=>t?.id===e);if(!i)return;if(A(i.name)){r.value=i.name,J(`info`,`自动备份标签不可重命名`);return}if(!t){r.value=i.name;return}if(t===i.name)return;if((n.tags??[]).find(n=>n?.id!==e&&n?.name?.toLowerCase()===t.toLowerCase())){J(`warning`,`已存在同名标签「${t}」`),r.value=i.name;return}let a=i.name;i.name=t,q.selectedFilterTags.has(a)&&(q.selectedFilterTags.delete(a),q.selectedFilterTags.add(t));let o=tr(`hiddenTags`);o.includes(a)&&rr(`hiddenTags`,o.map(e=>e===a?t:e)),n.saveSettingsDebounced?.(),J(`success`,`标签已重命名为「${t}」`),ww(),nD()}})}function iD(e){if(oD(null),e===`batch`)q.onOpenBatchImport?.({tab:`local`});else if(e===`url`)q.onOpenBatchImport?.({tab:`url`});else if(e===`file`){let e=document.getElementById(`character_import_file`);e instanceof HTMLElement&&e.click()}else e===`create-empty`?eT():e===`temp-chat`?tT():e===`bind-embedded-worlds`?vE({scope:`all`}):e===`native-manage`&&q.onOpenNativeChars?.()}function aD(){let e=q.els,t=q.openMenu;if(!e||!t)return;let n=window.innerWidth<=rS,r=null,i=null,a=n?`start`:`end`;t===`width`?(r=e.widthMenu,i=e.widthBtn):t===`sort`?(r=e.sortMenu,i=e.sortBtn):t===`import`&&(r=e.importMenu,i=e.importCaret?.closest(`.st-split-btn`)||e.importCaret,a=n?`center`:`end`),r&&i&&te(r,i,{align:a,preferSide:`bottom`,gap:6,margin:8,safeBottom:n?66:12,maxHeight:420})}function oD(e){if(q.openMenu=e,!q.els)return;if(q.els.sortMenu.classList.toggle(`is-open`,e===`sort`),q.els.importMenu.classList.toggle(`is-open`,e===`import`),q.els.widthMenu?.classList.toggle(`is-open`,e===`width`),q.els.mobTray?.classList.toggle(`has-open-menu`,!!e),!e){k(q.els.sortMenu),k(q.els.importMenu),k(q.els.widthMenu);return}a3(!1);let t=!1;X.isMobile&&(X.mode===`scroll`?(t=!!X.scrollCollapsed,hC(),X.scrollCollapsed=!1,X.scrollAccum=0,bC()):X.mode===`button`&&!X.buttonFolded&&(t=!!q.els.mobTray?.classList.contains(`is-mob-tray-folded`),gC(),q.els.mobTray?.classList.remove(`is-mob-tray-folded`),q.els.mainHeading?.classList.remove(`has-mob-tray-scrolled`))),e===`width`&&sD(),aD(),t&&requestAnimationFrame(()=>{q.openMenu===e&&aD()})}function sD(){let e=q.els;if(!e?.widthMenu)return;let t=M(),n=window.innerWidth<=768,r=n?t.cardWidthMobile:t.cardWidthDesktop;e.widthBtnVal&&(e.widthBtnVal.textContent=`${r}px`),e.widthPcIn&&(e.widthPcIn.value=String(t.cardWidthDesktop)),e.widthPcVal&&(e.widthPcVal.textContent=`${t.cardWidthDesktop}px`),e.widthMobIn&&(e.widthMobIn.value=String(t.cardWidthMobile)),e.widthMobVal&&(e.widthMobVal.textContent=`${t.cardWidthMobile}px`),e.widthPcNow&&(e.widthPcNow.hidden=n),e.widthMobNow&&(e.widthMobNow.hidden=!n)}async function cD({resetFilter:e=!1,skipCloseChat:t=!1}={}){if(!q.mounted)return;E3(),id(),yS(!1),e&&(window.clearTimeout(q.searchFilterTimer),q.searchFilterTimer=0,q.filter=`all`,q.onlyFav=!1,q.selectedFilterTags.clear(),q.query=``,q.els&&(q.els.search.value=``));let n=!t&&gS();n&&(mS(),document.body.classList.add(`st-shelf-exiting`));try{document.body.classList.add(`st-shelf-open`),wr(),hD(!0),xb(`shelf`),document.activeElement instanceof HTMLElement&&document.activeElement.blur(),q.dirty=!1,ww(),TC({resetFold:!0,relayoutVirtual:!0}),n&&(await _S({alreadyCaptured:!0}),lC())}finally{n&&!hS&&document.body.classList.remove(`st-shelf-exiting`)}}function lD(){if(!q.mounted)return new Map;E3(),id(),tD(),tE(),sE(),yE(),dT(),mT(),TT(),ET(),oD(null),hC(),gC(),tw();let e=l6()??new Map;return document.body.classList.remove(`st-shelf-open`),wr(),hD(!1),xb(`read`),e}function Z(){return document.body.classList.contains(`st-shelf-open`)}async function uD(){Z()&&!q.enteringRead&&(pS()>=0||m()?.groupId)&&(await _S(),lC())}function dD(){q.mounted&&(Z()?(q.dirty=!1,ww()):q.dirty=!0)}function fD(){q.filter=`all`,q.onlyFav=!1,q.selectedFilterTags.clear(),q.els&&(q.els.mainScroll.scrollTop=0),SC(),ww()}function pD(){return q.mounted?q.openMenu?(oD(null),!0):q.batchLoreOpen?(yE(),!0):q.batchDelOpen?(sE(),!0):q.batchTagOpen?(tE(),!0):q.tagMgrOpen?(tD(),!0):ud&&cd?.handleBack?.()?!0:od()?(ad(),!0):!1:!1}function mD(){return!q.mounted||!Z()?!1:q.els?.shelf?.classList.contains(`is-side-open`)?(yS(!1),!0):q.charSelectMode?(dT(),!0):q.tagSelectMode?(mT(),!0):q.query.trim()?(window.clearTimeout(q.searchFilterTimer),q.searchFilterTimer=0,q.query=``,q.els?.search&&(q.els.search.value=``),q.els?.searchClear&&(q.els.searchClear.hidden=!0),xw(TS(),{resetScroll:!0}),!0):q.filter!==`all`||q.onlyFav||q.selectedFilterTags.size>0?(fD(),!0):!1}function hD(e){let t=document.getElementById(`sheld`);t&&(t.inert=e,t.style.visibility=e?`hidden`:``)}function gD(e){let t=e=>{let t=Math.max(180,Math.min(360,Math.round(e)));return q.els?.shelf&&q.els.shelf.style.setProperty(`--st-col-w`,`${t}px`),t};t(M().sidebarWidth),e.addEventListener(`pointerdown`,n=>{n.preventDefault(),e.classList.add(`is-dragging`),e.setPointerCapture?.(n.pointerId);let r=parseInt(getComputedStyle(document.body).getPropertyValue(`--st-rail-w`),10)||64,i=M().sidebarWidth,a=e=>{i=t(e.clientX-r)},o=()=>{e.classList.remove(`is-dragging`),window.removeEventListener(`pointermove`,a),window.removeEventListener(`pointerup`,o),rr(`sidebarWidth`,i)};window.addEventListener(`pointermove`,a),window.addEventListener(`pointerup`,o)})}function _D(){let e=document.createElement(`div`);e.id=p9,e.className=`st-shell-root`,e.setAttribute(`role`,`main`),e.setAttribute(`aria-label`,`角色卡书架`),e.innerHTML=`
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
                                ${uS.map(e=>`<button type="button" data-sort="${e.id}">${e.label}</button>`).join(``)}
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
        </div>`,document.body.appendChild(e);let t={shelf:e,searchWrap:e.querySelector(`.st-top-search-wrap`),search:e.querySelector(`.st-top-search input`),searchClear:e.querySelector(`.st-search-clear`),searchPop:e.querySelector(`.st-search-pop`),resumeBtn:e.querySelector(`.st-resume-btn`),resumeImg:e.querySelector(`.st-resume-img`),resumeName:e.querySelector(`.st-resume-name`),notifBtn:e.querySelector(`.st-notif-btn`),notifDot:e.querySelector(`.st-notif-btn .st-notif-dot`),skinBtn:e.querySelector(`.st-skin-cycle`),col:e.querySelector(`.st-col`),sideScroll:e.querySelector(`.st-col-scroll`),sideVeil:e.querySelector(`.st-col-veil`),tagBatchBar:e.querySelector(`.st-col-batch-bar`),updatePill:e.querySelector(`.st-update-pill`),updatePillTxt:e.querySelector(`.st-upd-pill-txt`),mobUpdateBtn:e.querySelector(`.st-mob-update-btn`),mainHead:e.querySelector(`.st-main-head`),mainHeading:e.querySelector(`.st-main-heading`),mobFoldBtn:e.querySelector(`.st-mob-fold-btn`),mobTray:e.querySelector(`.st-mob-tray`),mobTrayInner:e.querySelector(`.st-mob-tray-inner`),mobHeadSpacer:e.querySelector(`.st-mob-head-spacer`),charSelectBtns:[...e.querySelectorAll(`.st-char-select-btn`)],charBatchBar:e.querySelector(`.st-char-batch-bar`),dragTrashDock:e.querySelector(`.st-drag-trash-dock`),mobChipsBar:e.querySelector(`.st-mob-chips-bar`),mobChipsToggle:e.querySelector(`.st-mob-chips-toggle`),mobChipsTab:e.querySelector(`.st-mob-chips-tab`),mobChips:e.querySelector(`.st-mob-chips`),activeTagsBar:e.querySelector(`.st-active-tags-bar`),resizer:e.querySelector(`.st-col-resizer`),title:e.querySelector(`.st-main-title`),count:e.querySelector(`.st-main-count`),viewBtns:[...e.querySelectorAll(`.st-view-seg [data-view], .st-wpop-view-seg [data-view]`)],widthBtn:e.querySelector(`.st-width-btn`),widthBtnVal:e.querySelector(`.st-width-btn-val`),widthMenu:e.querySelector(`.st-width-menu`),widthPcIn:e.querySelector(`.st-wpop-pc-in`),widthPcVal:e.querySelector(`.st-wpop-pc-val`),widthPcNow:e.querySelector(`.st-wpop-pc-now`),widthMobIn:e.querySelector(`.st-wpop-mob-in`),widthMobVal:e.querySelector(`.st-wpop-mob-val`),widthMobNow:e.querySelector(`.st-wpop-mob-now`),sortBtn:e.querySelector(`.st-sort-btn`),sortLabel:e.querySelector(`.st-sort-label`),sortMenu:e.querySelector(`.st-sort-menu`),importCaret:e.querySelector(`.st-split-caret`),importMenu:e.querySelector(`.st-import-menu`),mainScroll:e.querySelector(`.st-main-scroll`),grid:e.querySelector(`.st-grid`)};q.els=t,gD(t.resizer);let n=[],r=-1,i=0,a={module:`模块`,outline:`分组`,"sub-outline":`子分组`,setting:`设置项`},o=(e,t)=>{let n=String(e??``),r=String(t??``).trim();if(!r)return c(n);let i=r.split(/\s+/).filter(Boolean).sort((e,t)=>t.length-e.length);if(i.length===0)return c(n);let a=RegExp(`(${i.map(e=>e.replace(/[.*+?^${}()|[\]\\]/g,`\\$&`)).join(`|`)})`,`ig`),o=``,s=0;for(let e of n.matchAll(a)){let t=e.index??0;t>s&&(o+=c(n.slice(s,t))),o+=`<mark>${c(e[0])}</mark>`,s=t+e[0].length}return s<n.length&&(o+=c(n.slice(s))),o},s=e=>{let t=[];e.moduleTitle&&t.push(e.moduleTitle),e.outlineTitle&&e.outlineTitle!==e.moduleTitle&&e.outlineTitle!==e.title&&t.push(e.outlineTitle),e.subOutlineTitle&&e.subOutlineTitle!==e.outlineTitle&&e.subOutlineTitle!==e.title&&t.push(e.subOutlineTitle);let n=t.join(` › `);return e.level===`setting`&&e.desc&&e.desc!==n?n?`${n} · ${e.desc}`:e.desc:n||e.desc||e.moduleTitle},l=()=>{if(t.searchPop&&!t.searchPop.hidden&&t.searchWrap){if(window.innerWidth<=rS){k(t.searchPop);let e=t.searchWrap.getBoundingClientRect(),n=window.innerHeight||780,r=Math.max(8,Math.round(e.bottom+6)),i=Math.max(120,Math.min(420,n-r-66));t.searchPop.style.top=`${r}px`,t.searchPop.style.maxHeight=`${i}px`}else te(t.searchPop,t.searchWrap,{align:`center`,preferSide:`bottom`,gap:6,margin:10,safeBottom:12,maxHeight:460})}},u=()=>{clearTimeout(i),i=0,n=[],r=-1,t.searchPop&&(t.searchPop.hidden=!0,t.searchPop.innerHTML=``,k(t.searchPop))},d=()=>{t.searchPop&&t.searchPop.querySelectorAll(`.st-search-hit`).forEach((e,t)=>{let n=t===r;e.classList.toggle(`is-active`,n),n&&e.scrollIntoView?.({block:`nearest`})})},f=()=>{let e=q.query.trim();if(!e||!t.searchPop||document.activeElement!==t.search){e||u();return}let i=yd?_d:null;i?(n=i.searchWorkspaceEntries(e,12),r=-1,n.length===0?u():(t.searchPop.innerHTML=`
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
            </div>`,t.searchPop.hidden=!1,l())):Sd().then(n=>{n&&q.mounted&&document.activeElement===t.search&&q.query.trim()===e&&f()})},p=e=>{let r=n[e];r&&(u(),t.search.blur(),wd(r.moduleId,{forceOpen:!0,target:r}))},g=()=>{clearTimeout(i),q.query.trim()?i=window.setTimeout(()=>{i=0,f()},v9):u()},_=()=>{window.clearTimeout(q.searchFilterTimer),q.query.trim()?q.searchFilterTimer=window.setTimeout(()=>{q.searchFilterTimer=0,xw(TS(),{resetScroll:!0})},v9):(q.searchFilterTimer=0,xw(TS(),{resetScroll:!0}))};t.searchPop?.addEventListener(`mousedown`,e=>{e.preventDefault()}),t.searchPop?.addEventListener(`click`,e=>{let t=e.target.closest(`.st-search-hit`);t&&p(Number(t.dataset.hitIdx))}),t.search.addEventListener(`focus`,()=>{E3(),Sd(),q.query.trim()&&f()}),t.search.addEventListener(`input`,()=>{E3(),q.query=t.search.value,t.searchClear.hidden=!q.query,_(),g()}),t.search.addEventListener(`keydown`,e=>{t.searchPop&&!t.searchPop.hidden&&n.length!==0&&(e.key===`ArrowDown`?(e.preventDefault(),r=(r+1)%n.length,d()):e.key===`ArrowUp`?(e.preventDefault(),r=r<=0?n.length-1:r-1,d()):e.key===`Enter`&&r>=0?(e.preventDefault(),p(r)):e.key===`Escape`&&(e.stopPropagation(),u()))}),t.searchClear.addEventListener(`click`,()=>{window.clearTimeout(q.searchFilterTimer),q.searchFilterTimer=0,q.query=``,t.search.value=``,t.searchClear.hidden=!0,u(),t.search.focus(),xw(TS(),{resetScroll:!0})}),document.addEventListener(`pointerdown`,e=>{t.searchPop&&!t.searchPop.hidden&&(t.searchWrap?.contains(e.target)||u())}),t.resumeBtn.addEventListener(`click`,()=>{let e=Number(t.resumeBtn.dataset.resumeIdx),n=t.resumeBtn.dataset.resumeChat||null;Number.isFinite(e)&&e>=0&&Tw(e,n)}),t.notifBtn?.addEventListener(`click`,()=>{_g()}),q.unsubNotifBadge?.(),q.unsubNotifBadge=ph(e=>{t.notifBtn&&(t.notifBtn.hidden=!e.enabled,t.notifBtn.title=e.showDot?`通知中心（${e.unreadCount} 条未读）`:`通知中心`),t.notifDot&&(t.notifDot.hidden=!e.showDot,t.notifDot.classList.toggle(`is-error`,!!e.hasError))}),t.skinBtn.addEventListener(`click`,()=>{rr(`skin`,function(e){let t=[...b7.values()].filter(e=>e.inTopbarCycle&&!e.locked);return t.length===0?`theme`:t[(t.findIndex(t=>t.id===e)+1+t.length)%t.length].id}(M().skin)),q.onSkinCycle?.(),lC()});let v=e=>{let n=!(!e?.hasUpdate||e?.dismissed);if(t.updatePill&&(t.updatePill.hidden=!n),t.mobUpdateBtn&&(t.mobUpdateBtn.hidden=!n),!n)return;let r=e.remoteVersion&&e.remoteVersion!==`新提交`?`v${e.remoteVersion.replace(/^v/i,``)}`:`新版本`,i=`发现 BetterTavern UI ${r}（当前 v${e.localVersion}），点击查看更新`;t.updatePillTxt&&(t.updatePillTxt.textContent=`有更新 ${r}`),t.updatePill&&(t.updatePill.title=i),t.mobUpdateBtn&&(t.mobUpdateBtn.title=i)};v(b8()),q.unsubUpdater?.(),q.unsubUpdater=x8(v),t.updatePill?.addEventListener(`click`,()=>px()),t.mobUpdateBtn?.addEventListener(`click`,()=>px()),t.mobFoldBtn?.addEventListener(`click`,()=>{X.isMobile&&X.mode===`button`&&wC(!X.buttonFolded,{animate:!0,persist:!0})}),t.mobChipsToggle?.addEventListener(`click`,()=>{yC(!0,{persist:!0,relayoutVirtual:!0})}),t.mobChipsTab?.addEventListener(`click`,()=>{yC(!1,{persist:!0,relayoutVirtual:!0})});for(let e of t.charSelectBtns)e.addEventListener(`click`,()=>{q.charSelectMode?dT():uT()});e.querySelector(`[data-act="toggle-side"]`)?.addEventListener(`click`,()=>{yS(!e.classList.contains(`is-side-open`))}),e.querySelector(`[data-act="close-side"]`)?.addEventListener(`click`,()=>yS(!1)),t.sideVeil?.addEventListener(`click`,()=>yS(!1)),q.unbindSwipe?.(),q.unbindSwipe=f9(e,{maxWidth:rS,isOpen:()=>!!q.els?.shelf?.classList.contains(`is-side-open`),canOpen:()=>Z()&&!document.body.classList.contains(`st-ws-open`)&&!document.body.classList.contains(`st-modal-open`)&&!q.tagMgrOpen&&!q.batchTagOpen&&!q.batchDelOpen&&!q.batchLoreOpen&&q.draggingCharAvatars.length===0&&q.draggingTagIds.length===0&&q.openMenu===null,canClose:()=>Z()&&!q.tagMgrOpen&&!q.batchTagOpen&&!q.batchDelOpen&&!q.batchLoreOpen,onOpen:()=>yS(!0),onClose:()=>yS(!1)}),gT(t.grid,{selector:`[data-idx]`,ignoreSelector:`button, input, a, label`,onTrigger:e=>{let t=e.dataset.avatar||fS()[Number(e.dataset.idx)]?.avatar;t&&(q.suppressCardClickUntil=Date.now()+550,q.charSelectMode?fT(t):uT(t))}}),gT(t.sideScroll,{selector:`.st-shelf-tag-item`,ignoreSelector:`button, input`,onTrigger:e=>{let t=e.dataset.tagId;t&&(q.suppressTagClickUntil=Date.now()+550,q.tagSelectMode?hT(t):pT(t))}});let y=e=>{let n=e.target.closest(`[data-act]`);if(n){let e=n.dataset.act;if(e===`toggle-tag-select`){q.tagSelectMode?mT():pT();return}if(e===`create-tag`){iT();return}if(e===`manage-tags`){eD();return}}let r=e.target.closest(`[data-tag]`);if(r){if(e.currentTarget===t.sideScroll){if(Date.now()<q.suppressTagClickUntil)return;if(q.tagSelectMode){let t=r.dataset.tagId;t&&hT(t,{shiftKey:e.shiftKey});return}}let n=r.dataset.tag;if(!n)return;let i=nC().has(n);q.selectedFilterTags.has(n)?q.selectedFilterTags.delete(n):(q.selectedFilterTags.add(n),i&&e.currentTarget===t.sideScroll&&yS(!1));let a=TS();fC(a),xw(a,{resetScroll:!0});return}let i=e.target.closest(`[data-filter]`);if(i){let e=i.dataset.filter;e===`fav`?q.onlyFav=!q.onlyFav:e===`recent`?q.filter=q.filter===`recent`?`all`:`recent`:(q.filter=`all`,q.onlyFav=!1,q.selectedFilterTags.clear()),yS(!1);let t=TS();fC(t),xw(t,{resetScroll:!0})}};t.sideScroll.addEventListener(`click`,y),t.sideScroll.addEventListener(`keydown`,e=>{if(e.key!==`Enter`&&e.key!==` `)return;let t=e.target.closest(`.st-shelf-tag-item`);t&&!e.target.closest(`button`)&&(e.preventDefault(),t.click())}),t.mobChips?.addEventListener(`click`,y),t.activeTagsBar?.addEventListener(`click`,e=>{if(e.target.closest(`[data-atag-rm-fav]`)){q.onlyFav=!1;let e=TS();fC(e),xw(e,{resetScroll:!0});return}let t=e.target.closest(`[data-atag-unhide]`);if(t){iC(t.dataset.atagUnhide,!1);return}let n=e.target.closest(`[data-atag-rm]`);if(n){q.selectedFilterTags.delete(n.dataset.atagRm);let e=TS();fC(e),xw(e,{resetScroll:!0});return}let r=e.target.closest(`[data-atag-mode]`);if(r)q.tagFilterMode=r.dataset.atagMode===`or`?`or`:`and`,xw(TS(),{resetScroll:!0});else if(e.target.closest(`[data-atag-clear]`)){q.selectedFilterTags.clear(),q.onlyFav=!1,q.filter=`all`;let e=TS();fC(e),xw(e,{resetScroll:!0})}}),t.tagBatchBar?.addEventListener(`click`,async e=>{let t=e.target.closest(`[data-tbar-color]`);if(t){let e=[...q.selectedTagIds];if(e.length===0)return;let n=xT(e,t.dataset.tbarColor||``);q.tagBatchColorOpen=!1,n>0&&J(`success`,`已更新 ${n} 个标签颜色`),fC();return}let n=e.target.closest(`[data-tbar]`)?.dataset.tbar;if(!n)return;if(n===`exit`)return mT();if(n===`toggle-all`){let e=TS().tagList;if(e.length>0&&e.every(e=>q.selectedTagIds.has(e.id)))q.selectedTagIds.clear();else for(let t of e)q.selectedTagIds.add(t.id);fC();return}if(n===`color`){q.tagBatchColorOpen=!q.tagBatchColorOpen,pC();return}let r=[...q.selectedTagIds];if(r.length!==0){if(n===`apply-to-chars`)await vT(dC(),uC());else if(n===`toggle-hide`){let e=dC();if(e.length===0)return;let t=tr(`hiddenTags`),n=new Set(t),r=e.every(e=>n.has(e.name));rr(`hiddenTags`,r?t.filter(t=>!e.some(e=>e.name===t)):[...t,...e.map(e=>e.name).filter(e=>!n.has(e))]),J(`info`,r?`已取消隐藏 ${e.length} 个标签`:`已在首页隐藏 ${e.length} 个标签`),q.tagMgrOpen&&nD()}else if(n===`merge`)await CT(r);else if(n===`unbind`){if(!await aT(`确定清空选中的 ${r.length} 个标签下的全部角色关联吗？（标签本身会保留）`,`清空关联`))return;J(`success`,`已移除 ${ST(r)} 张角色卡的所选标签`)}else if(n===`delete`){if(!await aT(`确定批量删除选中的 ${r.length} 个标签吗？
不会删除任何角色卡。`,`删除 ${r.length} 个标签`))return;let e=oT(r);e>0&&J(`success`,`已批量删除 ${e} 个标签`),q.selectedTagIds.size===0&&mT()}}}),t.charBatchBar?.addEventListener(`click`,async e=>{let t=e.target.closest(`[data-cbar]`)?.dataset.cbar;if(!t)return;if(t===`exit`)return dT();if(t===`clear`){q.selectedCharAvatars.clear(),lT();return}if(t===`select-all`){let e=q.lastVisibleAvatars;if(e.length>0&&e.every(e=>q.selectedCharAvatars.has(e)))for(let t of e)q.selectedCharAvatars.delete(t);else for(let t of e)q.selectedCharAvatars.add(t);lT();return}if(t===`invert`){let e=q.lastVisibleAvatars;for(let t of e)q.selectedCharAvatars.has(t)?q.selectedCharAvatars.delete(t):q.selectedCharAvatars.add(t);lT();return}let n=uC();if(n.length!==0){if(t===`tags`)return eE();if(t===`bind-embedded-worlds`)vE({scope:`selected`,avatars:n.map(e=>e.avatar).filter(Boolean)});else if(t===`remove-cur-tag`){if(q.selectedFilterTags.size!==1)return;let e=[...q.selectedFilterTags][0],t=(m()?.tags??[]).find(t=>t?.name===e);t&&yT(t,n)}else t===`fav`?await bT(n,!n.every(C)):t===`delete`&&await oE(n.map(e=>e.avatar))}}),t.grid.addEventListener(`dragstart`,e=>{let n=e.target.closest(`[data-idx]`);if(!n||e.target.closest(`button`)){e.preventDefault();return}let r=Number(n.dataset.idx),i=fS()[r];if(!Number.isFinite(r)||!i?.avatar){e.preventDefault();return}let a=q.charSelectMode&&q.selectedCharAvatars.has(i.avatar)?[...q.selectedCharAvatars]:[i.avatar];if(q.draggingCharAvatars=a,e.dataTransfer&&(e.dataTransfer.effectAllowed=`copyMove`,e.dataTransfer.setData(`application/x-st-char-idx`,String(r)),e.dataTransfer.setData(`application/x-st-char-avatars`,JSON.stringify(a)),a.length>1)){let t=_T(`正在拖动 ${a.length} 张角色卡`);try{e.dataTransfer.setDragImage(t,20,18)}catch{}}let o=new Set(a);t.grid.querySelectorAll(`[data-avatar]`).forEach(e=>{o.has(e.dataset.avatar)&&e.classList.add(`is-dragging`)}),document.body.classList.add(`st-dragging-card`),requestAnimationFrame(()=>{q.draggingCharAvatars.length!==0&&(fC(),Cw())})}),t.sideScroll.addEventListener(`dragstart`,e=>{let n=e.target.closest(`.st-shelf-tag-item`);if(!n||e.target.closest(`button`)){e.preventDefault();return}let r=n.dataset.tagId;if(!r){e.preventDefault();return}let i=q.tagSelectMode&&q.selectedTagIds.has(r)?[...q.selectedTagIds]:[r];if(q.draggingTagIds=i,e.dataTransfer&&(e.dataTransfer.effectAllowed=`copyMove`,e.dataTransfer.setData(`application/x-st-tag-ids`,JSON.stringify(i)),i.length>1)){let t=_T(`正在拖动 ${i.length} 个标签`);try{e.dataTransfer.setDragImage(t,20,18)}catch{}}let a=new Set(i);t.sideScroll.querySelectorAll(`.st-shelf-tag-item`).forEach(e=>{a.has(e.dataset.tagId)&&e.classList.add(`is-dragging`)}),document.body.classList.add(`st-dragging-tag`),requestAnimationFrame(()=>{q.draggingTagIds.length!==0&&pC()})});let b=()=>{TT(),ET()};t.grid.addEventListener(`dragend`,b),t.sideScroll.addEventListener(`dragend`,b),window.addEventListener(`dragend`,b),window.addEventListener(`blur`,b);let x=e=>{let t=[...q.draggingCharAvatars];if(t.length===0)try{let n=JSON.parse(e.dataTransfer?.getData(`application/x-st-char-avatars`)||`[]`);Array.isArray(n)&&(t=n.filter(Boolean))}catch{}if(t.length===0){let n=Number(e.dataTransfer?.getData(`application/x-st-char-idx`)),r=Number.isFinite(n)?fS()[n]:null;r?.avatar&&(t=[r.avatar])}let n=new Set(t);return fS().filter(e=>e?.avatar&&n.has(e.avatar))},S=e=>{if(q.draggingTagIds.length>0)return[...q.draggingTagIds];try{let t=JSON.parse(e.dataTransfer?.getData(`application/x-st-tag-ids`)||`[]`);return Array.isArray(t)?t.filter(Boolean):[]}catch{return[]}},w=`[data-drop-tag], [data-drop-fav], [data-drop-create-tag]`;t.col.addEventListener(`dragover`,e=>{if(q.draggingCharAvatars.length>0||document.body.classList.contains(`st-dragging-card`)){let n=e.target.closest(w);if(t.col.querySelectorAll(`.is-drop-over`).forEach(e=>{e!==n&&e.classList.remove(`is-drop-over`)}),!n)return;e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect=`copy`),n.classList.add(`is-drop-over`)}else if(q.draggingTagIds.length>0||document.body.classList.contains(`st-dragging-tag`)){let n=e.target.closest(`[data-drop-delete-tags]`),r=e.target.closest(`[data-drop-tag-order]`);if(t.col.querySelectorAll(`.is-drop-over, .is-drop-before, .is-drop-after`).forEach(e=>e.classList.remove(`is-drop-over`,`is-drop-before`,`is-drop-after`)),n){e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect=`move`),n.classList.add(`is-drop-over`);return}if(r&&!q.draggingTagIds.includes(r.dataset.tagId)){e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect=`move`);let t=r.getBoundingClientRect(),n=e.clientY>t.top+t.height/2;r.classList.add(n?`is-drop-after`:`is-drop-before`)}}}),t.col.addEventListener(`dragleave`,e=>{let t=e.target.closest(`${w}, [data-drop-delete-tags], [data-drop-tag-order]`);t&&!t.contains(e.relatedTarget)&&t.classList.remove(`is-drop-over`,`is-drop-before`,`is-drop-after`)}),t.col.addEventListener(`drop`,async e=>{if(q.draggingTagIds.length>0||document.body.classList.contains(`st-dragging-tag`)){let t=S(e),n=e.target.closest(`[data-drop-delete-tags]`),r=e.target.closest(`[data-drop-tag-order]`);if(t.length===0||!n&&!r)return;e.preventDefault(),e.stopPropagation();let i=r?e.clientY>r.getBoundingClientRect().top+r.getBoundingClientRect().height/2:!1,a=r?.dataset.tagId;if(ET(),n){if(await aT(`确定删除拖入的 ${t.length} 个标签吗？
不会删除任何角色卡。`,`删除 ${t.length} 个标签`)){let e=oT(t);e>0&&J(`success`,`已删除 ${e} 个标签`)}return}a&&!t.includes(a)&&wT(t,a,i?`after`:`before`);return}let t=e.target.closest(w);if(!t)return;let n=x(e);if(n.length===0)return;if(e.preventDefault(),e.stopPropagation(),TT(),t.dataset.dropFav){bT(n,!0);return}if(t.dataset.dropCreateTag){iT({attachToChars:n});return}let r=t.dataset.tagId,i=t.dataset.dropTag,a=m(),o=(a?.tags??[]).find(e=>e?.id===r)??(a?.tags??[]).find(e=>e?.name===i);o&&vT([o],n)}),t.dragTrashDock?.addEventListener(`dragover`,e=>{(q.draggingCharAvatars.length!==0||document.body.classList.contains(`st-dragging-card`))&&(e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect=`move`),t.dragTrashDock.classList.add(`is-drop-over`))}),t.dragTrashDock?.addEventListener(`dragleave`,e=>{t.dragTrashDock.contains(e.relatedTarget)||t.dragTrashDock.classList.remove(`is-drop-over`)}),t.dragTrashDock?.addEventListener(`drop`,e=>{let t=x(e);t.length!==0&&(e.preventDefault(),e.stopPropagation(),TT(),oE(t.map(e=>e.avatar)))}),t.grid.addEventListener(`dragover`,e=>{if(q.draggingTagIds.length===0&&!document.body.classList.contains(`st-dragging-tag`))return;let n=e.target.closest(`[data-idx]`);t.grid.querySelectorAll(`.is-tag-drop-target`).forEach(e=>{e!==n&&e.classList.remove(`is-tag-drop-target`)}),n&&(e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect=`copy`),n.classList.add(`is-tag-drop-target`))}),t.grid.addEventListener(`dragleave`,e=>{let t=e.target.closest(`[data-idx]`);t&&!t.contains(e.relatedTarget)&&t.classList.remove(`is-tag-drop-target`)}),t.grid.addEventListener(`drop`,e=>{if(q.draggingTagIds.length===0&&!document.body.classList.contains(`st-dragging-tag`))return;let t=e.target.closest(`[data-idx]`);if(!t)return;let n=S(e);if(n.length===0)return;e.preventDefault(),e.stopPropagation(),ET();let r=Number(t.dataset.idx),i=fS()[r];if(!i?.avatar)return;let a=(m()?.tags??[]).filter(e=>e?.id&&n.includes(e.id));a.length!==0&&vT(a,q.charSelectMode&&q.selectedCharAvatars.has(i.avatar)?uC():[i])}),t.mainScroll.addEventListener(`scroll`,mw,{passive:!0}),X.buttonFolded=function(){try{return localStorage.getItem(iS)===`1`}catch{return!1}}(),X.chipsCollapsed=function(){try{return localStorage.getItem(aS)===`1`}catch{return!1}}(),TC({resetFold:!0,relayoutVirtual:!1}),typeof ResizeObserver==`function`&&(Y.resizeObs?.disconnect(),Y.resizeObs=new ResizeObserver(()=>{q.els&&Z()&&mC()}),Y.resizeObs.observe(t.mainScroll),X.trayResizeObs?.disconnect(),X.trayResizeObs=new ResizeObserver(()=>{q.els&&Z()&&xC({relayoutVirtual:!0})}),t.mobTrayInner&&X.trayResizeObs.observe(t.mobTrayInner),X.pinnedResizeObs?.disconnect(),X.pinnedResizeObs=new ResizeObserver(()=>{q.els&&Z()&&xC({relayoutVirtual:!1})}),t.mainHead&&X.pinnedResizeObs.observe(t.mainHead),t.activeTagsBar&&X.pinnedResizeObs.observe(t.activeTagsBar),t.charBatchBar&&X.pinnedResizeObs.observe(t.charBatchBar)),q.onWindowResizeHandler=()=>{q.els&&Z()&&(q.els.grid.style.setProperty(`--st-card-w`,`${vS(M())}px`),sD(),TC({resetFold:window.innerWidth>rS,relayoutVirtual:!0}),q.openMenu&&aD(),q.els.searchPop&&!q.els.searchPop.hidden&&l(),mC())},window.addEventListener(`resize`,q.onWindowResizeHandler,{passive:!0}),q.onCacheClearedHandler=()=>{X.buttonFolded=!1,wC(!1,{animate:!1,persist:!1}),yC(!1,{persist:!1,relayoutVirtual:!0})},window.addEventListener(`btu:local-cache-cleared`,q.onCacheClearedHandler);for(let e of t.viewBtns)e.addEventListener(`click`,()=>rr(`view`,e.dataset.view));t.widthBtn?.addEventListener(`click`,e=>{e.stopPropagation(),oD(q.openMenu===`width`?null:`width`)}),t.widthMenu?.addEventListener(`click`,e=>{if(e.stopPropagation(),e.target.closest(`[data-wpop-reset]`)){rr(`cardWidthDesktop`,156),rr(`cardWidthMobile`,108),sD();return}let t=e.target.closest(`[data-wpreset]`);if(t){let e=t.dataset.wpreset;window.innerWidth<=768?rr(`cardWidthMobile`,e===`compact`?92:e===`large`?148:108):rr(`cardWidthDesktop`,e===`compact`?132:e===`large`?204:156),sD()}}),t.widthPcIn?.addEventListener(`input`,()=>{rr(`cardWidthDesktop`,Number(t.widthPcIn.value)),sD()}),t.widthMobIn?.addEventListener(`input`,()=>{rr(`cardWidthMobile`,Number(t.widthMobIn.value)),sD()}),t.sortBtn.addEventListener(`click`,e=>{e.stopPropagation(),oD(q.openMenu===`sort`?null:`sort`)}),t.sortMenu.addEventListener(`click`,e=>{let t=e.target.closest(`[data-sort]`);if(!t)return;let n=t.dataset.sort,r=n===q.sort;n===`random`&&q.randomRanks.clear(),q.sort=n,rr(`shelfSort`,n),oD(null),r&&xw(TS(),{resetScroll:!0})}),e.querySelector(`.st-split-main`).addEventListener(`click`,()=>iD(`batch`)),t.importCaret.addEventListener(`click`,e=>{e.stopPropagation(),oD(q.openMenu===`import`?null:`import`)}),t.importMenu.addEventListener(`click`,e=>{let t=e.target.closest(`[data-import]`);t&&iD(t.dataset.import)}),document.addEventListener(`click`,()=>{q.openMenu&&oD(null)}),t.grid.addEventListener(`click`,e=>{if(Date.now()<q.suppressCardClickUntil){e.preventDefault();return}if(e.target.closest(`[data-act="jump-hidden-sidebar"]`)){e.preventDefault(),e.stopPropagation(),oC();return}let t=e.target.closest(`[data-idx]`);if(!t)return;let n=Number(t.dataset.idx),r=t.dataset.avatar||fS()[n]?.avatar;if(q.charSelectMode){e.preventDefault(),e.stopPropagation(),r&&fT(r,{shiftKey:e.shiftKey});return}let i=e.target.closest(`[data-act]`),a=i?.dataset.act;a&&a!==`card`?(e.stopPropagation(),nT(n,a,i)):nT(n,null,null)}),t.grid.addEventListener(`keydown`,e=>{if(e.key!==`Enter`&&e.key!==` `)return;if(e.target.closest(`[data-act="jump-hidden-sidebar"]`)){e.preventDefault(),oC();return}let t=e.target.closest(`[data-idx]`);if(!t||e.target.closest(`button`))return;e.preventDefault();let n=Number(t.dataset.idx);if(q.charSelectMode){let r=t.dataset.avatar||fS()[n]?.avatar;r&&fT(r,{shiftKey:e.shiftKey})}else nT(n,null,null)}),t.grid.addEventListener(`error`,e=>{let t=e.target;t instanceof HTMLImageElement&&t.classList.contains(`st-book-img`)&&t.classList.add(`is-broken`)},!0),document.addEventListener(`keydown`,e=>{e.key===`Escape`&&(q.openMenu?oD(null):q.batchLoreOpen?yE():q.batchDelOpen?sE():q.batchTagOpen?tE():q.tagMgrOpen?tD():od()?ad():q.charSelectMode?dT():q.tagSelectMode&&mT())});let T={...M()};cr(e=>{let t=T;T={...e},q.sort=e.shelfSort||`recent`,Number.isFinite(e.sidebarWidth)&&q.els?.shelf&&e.sidebarWidth!==t.sidebarWidth&&q.els.shelf.style.setProperty(`--st-col-w`,`${e.sidebarWidth}px`),(e.cardWidthDesktop!==t.cardWidthDesktop||e.cardWidthMobile!==t.cardWidthMobile)&&q.els?.grid&&(q.els.grid.style.setProperty(`--st-card-w`,`${vS(e)}px`),sD(),Z()&&Y.active&&!q.resizeRafId&&(q.resizeRafId=requestAnimationFrame(()=>{q.resizeRafId=0,q.els&&Z()&&Y.active&&(Y.prefsSnap={...M()},pw({forceFull:!1}))})));let n=e.shelfMobToolbarMode!==t.shelfMobToolbarMode;n&&TC({resetFold:!0,relayoutVirtual:Z()});let r=e.skin!==t.skin||e.skinScope!==t.skinScope||JSON.stringify(e.skinOptions?.[e.skin]||null)!==JSON.stringify(t.skinOptions?.[t.skin]||null),i=(e.hiddenTags||[]).join(``)!==(t.hiddenTags||[]).join(``),a=e.view!==t.view||e.shelfSort!==t.shelfSort,o=a||i||e.showBadge!==t.showBadge||e.showTime!==t.showTime;if(!Z())(o||r||n)&&(q.dirty=!0);else if(r&&(Y.strideCache.clear(),lC(),Y.active&&(Y.prefsSnap={...M()},pw({forceFull:!1}))),i){let e=TS();fC(e),xw(e,{resetScroll:!1})}else o&&xw(TS(),{resetScroll:a})}),function(e){return hi.add(e),()=>hi.delete(e)}(()=>{if(q.cachedSnap)for(let e of q.cachedSnap.items)e.stats=ma(e.avatar);Z()&&xw()})}function vD({onSkinCycle:e,onOpenWorldInfo:t,onOpenBatchImport:n,onOpenNativeChars:r}={}){q.mounted||(q.mounted=!0,q.onSkinCycle=e??null,q.onOpenWorldInfo=t??null,q.onOpenBatchImport=n??null,q.onOpenNativeChars=r??null,document.getElementById(p9)?.remove(),_D(),td({onOpenChat:(e,t)=>void Tw(e,t),onNewChat:e=>void Ew(e),onOpenTimeline:e=>void hd(e),onOpenWorldInfo:e=>q.onOpenWorldInfo?.(e),onOpenNativeChars:()=>q.onOpenNativeChars?.(),onChanged:()=>ww()}),md({onOpenChat:(e,t,n)=>void Tw(e,t,n),onChanged:()=>ww()}),cD({skipCloseChat:!0}))}function yD(){q.mounted&&(window.clearTimeout(q.searchFilterTimer),q.searchFilterTimer=0,window.clearTimeout(Y.fastScrollIdleTimer),Y.fastScrollIdleTimer=0,tw(),Y.warmedUrls.clear(),q.resizeRafId&&(cancelAnimationFrame(q.resizeRafId),q.resizeRafId=0),Y.resizeObs?.disconnect(),Y.resizeObs=null,hC(),gC(),X.trayResizeObs?.disconnect(),X.trayResizeObs=null,X.pinnedResizeObs?.disconnect(),X.pinnedResizeObs=null,X.trayHeight=0,X.pinnedExtra=0,X.scrollCollapsed=!1,X.scrollFloating=!1,X.lastScrollTop=0,X.scrollDir=0,X.scrollAccum=0,X.suppressScrollUntil=0,q.onWindowResizeHandler&&(window.removeEventListener(`resize`,q.onWindowResizeHandler),q.onWindowResizeHandler=null),q.onCacheClearedHandler&&(window.removeEventListener(`btu:local-cache-cleared`,q.onCacheClearedHandler),q.onCacheClearedHandler=null),q.unbindSwipe?.(),q.unbindSwipe=null,q.els?.shelf&&(q.els.shelf.style.removeProperty(`--st-mob-tray-h`),q.els.shelf.style.removeProperty(`--st-mob-pinned-extra`),delete q.els.shelf.dataset.mobToolbarMode),q.els?.mobTray?.classList.remove(`is-mob-tray-collapsed`,`is-mob-tray-floating`,`is-mob-tray-folded`,`is-mob-tray-animating`,`has-open-menu`),q.els?.mobChipsBar?.classList.remove(`is-chips-collapsed`),q.els?.mainHeading?.classList.remove(`has-mob-tray-scrolled`,`has-mob-tray-floating`),Y.active=!1,Y.rows=[],Y.strideCache.clear(),Y.baseStyleCache.clear(),q.cachedSnap=null,q.lastVisibleRows=[],q.lastVisibleAvatars=[],sd(),gd(),q.tagMgrEl?.remove(),q.tagMgrEl=null,q.tagMgrOpen=!1,q.batchTagEl?.remove(),q.batchTagEl=null,q.batchTagOpen=!1,q.batchDelEl?.remove(),q.batchDelEl=null,q.batchDelOpen=!1,q.batchLoreEl?.remove(),q.batchLoreEl=null,q.batchLoreOpen=!1,q.batchLoreBusy=!1,q.batchLoreScanning=!1,q.batchLoreScanSeq+=1,q.batchLoreItems=[],q.batchLoreBookCache.clear(),q.batchLoreSelected.clear(),q.charSelectMode=!1,q.selectedCharAvatars.clear(),q.tagSelectMode=!1,q.selectedTagIds.clear(),TT(),ET(),q.unsubUpdater?.(),q.unsubUpdater=null,q.unsubNotifBadge?.(),q.unsubNotifBadge=null,q.els?.shelf.remove(),q.els=null,q.mounted=!1,document.body.classList.remove(`st-shelf-open`,`st-shelf-exiting`),wr(),hD(!1),xb(`read`))}var bD=[{id:`amber`,label:`荧光黄`},{id:`lime`,label:`荧光绿`},{id:`cyan`,label:`荧光青`},{id:`rose`,label:`荧光粉`},{id:`orange`,label:`明橙橘`},{id:`sky`,label:`亮天蓝`},{id:`mint`,label:`薄荷绿`},{id:`lavender`,label:`亮紫罗兰`}],xD=new Set(bD.map(e=>e.id)),SD=`pre, code, style, script, textarea, button, select, input, .mes_reasoning, .note-btu-badge`,CD=160,wD=60,TD=!1,ED=!1,eO=null,tO=null,nO=new Map,rO=[],iO=null;async function aO(){return eO||(eO=await a(()=>import(`/script.js`),[],import.meta.url).catch(()=>null)),eO}async function oO(){return tO||(tO=await a(()=>import(`/scripts/world-info.js`),[],import.meta.url).catch(()=>null)),tO}function sO(){return M().readSelectionToolbar!==!1}function cO(e){let t=0x811c9dc5,n=String(e||``);for(let e=0;e<n.length;e+=1)t^=n.charCodeAt(e),t=Math.imul(t,16777619);return(t>>>0).toString(36)}function lO(e){let t=String(e??``);return`${t.length}:${cO(t.slice(0,80))}:${cO(t.slice(-48))}`}function uO(e){let t=Number(e?.swipe_id);return Number.isInteger(t)&&t>=0?t:0}function dO(e=`m`){return`${e}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,7)}`}function fO({create:e=!1}={}){let t=m(),n=t?.chatMetadata;if(!n||typeof n!=`object`)return{ctx:t,meta:null,marks:[],bookmarks:[]};if(!Array.isArray(n.btu_marks)){if(!e)return{ctx:t,meta:n,marks:[],bookmarks:[]};n.btu_marks=[]}if(!Array.isArray(n.btu_bookmarks)){if(!e)return{ctx:t,meta:n,marks:n.btu_marks,bookmarks:[]};n.btu_bookmarks=[]}return{ctx:t,meta:n,marks:n.btu_marks,bookmarks:n.btu_bookmarks}}function pO(){let e=m();try{if(typeof e?.saveMetadataDebounced==`function`){e.saveMetadataDebounced();return}typeof e?.saveMetadata==`function`&&e.saveMetadata()}catch{}}function mO(){nO=new Map;let{marks:e}=fO({create:!1});for(let t of e){if(!t||typeof t!=`object`||!t.exact)continue;let e=Number(t.mesId);if(!Number.isInteger(e)||e<0)continue;let n=nO.get(e);n||(n=[],nO.set(e,n)),n.push(t)}}function hO(){let{ctx:e,marks:t,bookmarks:n}=fO({create:!1}),r=e?.chat;if(!Array.isArray(r)||r.length===0){nO=new Map;return}let i=!1,a=(e,t)=>{if(!e)return-1;if(Number.isInteger(t)&&t>=0&&t<r.length&&lO(r[t]?.mes)===e)return t;for(let t=0;t<r.length;t+=1)if(lO(r[t]?.mes)===e)return t;return-1};for(let e of t){if(!e||typeof e!=`object`||!e.mesSig)continue;let t=r[e.mesId];if(t&&lO(t.mes)===e.mesSig){e.orphaned&&(delete e.orphaned,i=!0);continue}let n=a(e.mesSig,e.mesId);n>=0&&n!==e.mesId&&(e.mesId=n,delete e.orphaned,i=!0)}for(let e of n){if(!e||typeof e!=`object`||!e.mesSig)continue;let t=r[e.mesId];if(t&&lO(t.mes)===e.mesSig)continue;let n=a(e.mesSig,e.mesId);n>=0&&n!==e.mesId&&(e.mesId=n,i=!0)}mO(),i&&(pO(),iO?.())}function gO(e){return e===`“`||e===`”`?`"`:e===`‘`||e===`’`?`'`:e}function _O(e){let t=[],n=[],r=String(e??``);for(let e=0;e<r.length;e+=1){let i=r[e];/[\s\u200B-\u200D\uFEFF]/.test(i)||(t.push(gO(i)),n.push(e))}return{norm:t.join(``),map:n}}function vO(e,t,n,r,i,a){let o=0;if(r){let n=e.slice(Math.max(0,t-r.length),t),i=0,a=Math.min(n.length,r.length);for(let e=1;e<=a&&n[n.length-e]===r[r.length-e];e+=1)i+=1;o+=i/Math.max(1,r.length)*50}if(i){let r=e.slice(t+n,t+n+i.length),a=0,s=Math.min(r.length,i.length);for(let e=0;e<s&&r[e]===i[e];e+=1)a+=1;o+=a/Math.max(1,i.length)*50}if(Number.isFinite(a)){let n=e.length>0?t/e.length:0;o+=Math.max(0,12-Math.abs(n-a)*18)}return o}function yO(e,t){let n=_O(t?.exact||``).norm;if(!n)return null;let{norm:r,map:i}=_O(e);if(!r)return null;let a=_O(t?.prefix||``).norm,o=_O(t?.suffix||``).norm,s=Number(t?.ratio),c=[],l=r.indexOf(n);for(;l>=0&&c.length<48;)c.push(l),l=r.indexOf(n,l+1);if(c.length===0)return null;let u=c[0];if(c.length>1){let e=-1;for(let t of c){let i=vO(r,t,n.length,a,o,s);i>e&&(e=i,u=t)}}return{start:i[u],end:i[u+n.length-1]+1}}function bO(e){let t=String(e??``),n=[],r=[],i=0,a=!0;for(;i<t.length;){let e=t[i];if(e===`
`||e===`\r`)n.push(e),r.push(i),i+=1,a=!0;else{if(a){let n=t.slice(i).match(/^[ \t]*(?:>+[ \t]*|#{1,6}[ \t]+|[-+*][ \t]+|\d+[.)][ \t]+)/);if(n){i+=n[0].length,a=!1;continue}e!==` `&&e!==`	`&&(a=!1)}if(e===`<`){if(t.startsWith(`<!--`,i)){let e=t.indexOf(`-->`,i+4);i=e>=0?e+3:t.length;continue}let e=t.slice(i).match(/^<\/?[a-zA-Z][^>]*>/);if(e){i+=e[0].length;continue}}e===`\\`&&i+1<t.length&&/[\\`*_{}[\]()#+\-.!~|>"']/.test(t[i+1])?(n.push(t[i+1]),r.push(i+1),i+=2):(e===`*`||e===`_`||e===`~`||e==="`"||(n.push(e),r.push(i)),i+=1)}}return{stripped:n.join(``),indexMap:r}}function xO(e,t){let n=String(e??``);if(!n||!t?.exact)return null;let{stripped:r,indexMap:i}=bO(n),a=yO(r,t);if(a){let e=i[a.start],t=i[a.end-1]+1;if(Number.isInteger(e)&&Number.isInteger(t)&&t>e)return{start:e,end:t}}return yO(n,t)}function SO(e,t){if(!e||!t||e.collapsed)return null;let n=document.createTreeWalker(t,NodeFilter.SHOW_TEXT,{acceptNode(e){let t=e.parentElement;return!t||t.closest(SD)?NodeFilter.FILTER_REJECT:e.nodeValue?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP}}),r=``,i=-1,a=-1,o=[],s;for(;s=n.nextNode();){let e=s.nodeValue.length,t=r.length;r+=s.nodeValue,o.push({node:s,start:t,end:t+e})}if(!r)return null;let c=(t,n,r)=>{if(t.nodeType===Node.TEXT_NODE){let e=o.find(e=>e.node===t);if(e)return e.start+Math.min(n,t.nodeValue.length)}for(let t=0;t<o.length;t+=1){let n=o[t];try{let t=e.comparePoint(n.node,0),i=e.comparePoint(n.node,n.node.nodeValue.length);if(!r&&i>=0)return n.start;r&&t<=0&&(a=n.end)}catch{}}return r?a:-1};if(i=c(e.startContainer,e.startOffset,!1),a=c(e.endContainer,e.endOffset,!0),i<0||a<=i){let t=String(e.toString()||``).trim();if(!t)return null;let n=r.indexOf(t);if(n<0)return{exact:t,prefix:``,suffix:``,ratio:.5};i=n,a=n+t.length}let l=r.slice(i,a).trim();if(!l)return null;let u=r.slice(i,a).search(/\S/),d=i+Math.max(0,u),f=d+l.length;return{exact:l,prefix:r.slice(Math.max(0,d-18),d),suffix:r.slice(f,Math.min(r.length,f+18)),ratio:r.length>0?d/r.length:0}}function CO(e,t,n,r){let i=document.createTreeWalker(e,NodeFilter.SHOW_TEXT,{acceptNode(e){let t=e.parentElement;return!t||t.closest(SD)?NodeFilter.FILTER_REJECT:e.nodeValue?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP}}),a=0,o=[],s;for(;s=i.nextNode();){let e=s.nodeValue.length,r=a,i=a+e;if(a=i,i<=t)continue;if(r>=n)break;let c=Math.max(0,t-r),l=Math.min(e,n-r);l>c&&o.push({node:s,localStart:c,localEnd:l})}if(o.length===0)return!1;let c=xD.has(r.color)?r.color:`amber`,l=!!(r.note&&String(r.note).trim()),u=null;for(let{node:e,localStart:t,localEnd:n}of o){let i=e.nodeValue,a=document.createDocumentFragment();t>0&&a.appendChild(document.createTextNode(i.slice(0,t)));let o=document.createElement(`mark`);o.className=`note-btu-hl note-btu-c-${c}${l?` note-btu-has-note`:``}`,o.setAttribute(`data-btu-mark-id`,r.id),o.setAttribute(`data-btu-color`,c),l&&o.setAttribute(`data-btu-has-note`,`1`),o.textContent=i.slice(t,n),a.appendChild(o),u=o,n<i.length&&a.appendChild(document.createTextNode(i.slice(n))),e.replaceWith(a)}if(l&&u?.parentNode){let e=document.createElement(`span`);e.className=`note-btu-badge`,e.setAttribute(`data-btu-note-id`,r.id),e.setAttribute(`title`,String(r.note).trim().slice(0,120));let t=document.createElement(`i`);t.className=`fa-regular fa-comment-dots`,t.setAttribute(`aria-hidden`,`true`),e.appendChild(t),u.after(e)}return!0}function wO(e){let t=document.createTreeWalker(e,NodeFilter.SHOW_TEXT,{acceptNode(e){let t=e.parentElement;return!t||t.closest(SD)?NodeFilter.FILTER_REJECT:e.nodeValue?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP}}),n=``,r;for(;r=t.nextNode();)n+=r.nodeValue;return n}function TO(e,t){if(!TD||!sO()||!e||t?.isSystem||t?.isReasoning)return e;let n=Number(t?.messageId);if(!Number.isInteger(n)||n<0)return e;let r=nO.get(n);if(!r||r.length===0)return e;let i=m()?.chat?.[n];if(!i)return e;let a=uO(i),o=r.filter(e=>Number(e.swipeId??0)===a);if(o.length===0)return e;try{let t=document.createElement(`template`);t.innerHTML=e;for(let e of o){let n=yO(wO(t.content),e);n&&CO(t.content,n.start,n.end,e)}return t.innerHTML}catch(t){return console.warn(`[BetterTavern UI] 渲染划词高亮失败:`,t),e}}async function EO(e){let t=Number(e);if(!Number.isInteger(t)||t<0)return;let n=m(),r=n?.chat?.[t];if(r)try{if(h()){let e=await aO();if(typeof e?.rerenderChatMessage==`function`&&e?.isBoundedChatSurfaceView?.()){e.rerenderChatMessage(t);return}}if(typeof n?.updateMessageBlock==`function`){n.updateMessageBlock(t,r,{rerenderMessage:!0});return}(await aO())?.updateMessageBlock?.(t,r,{rerenderMessage:!0})}catch(e){console.warn(`[BetterTavern UI] 重绘楼层失败:`,e)}}function ek(){let{marks:e}=fO({create:!1});return[...e]}function tk(e){let{marks:t}=fO({create:!1});return t.find(t=>t.id===e)||null}function nk(e,t){let n=m()?.chat?.[e];if(!n||!t?.exact)return null;let r=uO(n),i=(nO.get(Number(e))||[]).filter(e=>Number(e.swipeId??0)===r),a=_O(t.exact).norm;return a&&(i.find(e=>_O(e.exact).norm===a&&(!t.prefix||!e.prefix||e.prefix.slice(-8)===t.prefix.slice(-8)))||i.find(e=>{let t=_O(e.exact).norm;return t.includes(a)||a.includes(t)}))||null}async function rk({id:e=``,mesId:t,anchor:n,color:r=`amber`,note:i=``,type:a=``}){let{ctx:o,marks:s}=fO({create:!0}),c=o?.chat?.[t];if(!c||!n?.exact)return null;let l=xD.has(r)?r:`amber`,u=String(i??``).trim(),d=a||(u?`note`:`highlight`),f=uO(c),p=lO(c.mes),m=e?s.find(t=>t.id===e):null;return m?(m.color=l,m.note=u,m.type=u?`note`:d,m.updatedAt=Date.now()):(m={id:dO(`hl`),type:d,color:l,mesId:Number(t),swipeId:f,mesSig:p,exact:n.exact,prefix:n.prefix||``,suffix:n.suffix||``,ratio:Number.isFinite(n.ratio)?Number(n.ratio.toFixed(4)):0,note:u,createdAt:Date.now()},s.push(m)),mO(),pO(),iO?.(),await EO(t),m}async function ik(e){let{marks:t}=fO({create:!1}),n=t.findIndex(t=>t.id===e);if(n<0)return!1;let[r]=t.splice(n,1);return mO(),pO(),iO?.(),r&&await EO(r.mesId),!0}function ak(){let{bookmarks:e}=fO({create:!1});return[...e]}function ok(e,t=``){let{ctx:n,bookmarks:r}=fO({create:!0}),i=Number(e),a=n?.chat?.[i];if(!a)return null;let o=uO(a),s=lO(a.mes),c=String(a.mes||``).replace(/<[^>]+>/g,` `).replace(/[*_`~#>-]+/g,` `).replace(/\s+/g,` `).trim().slice(0,72),l=r.find(e=>e.mesId===i&&e.swipeId===o);if(l)return t.trim()&&(l.label=t.trim()),l.updatedAt=Date.now(),pO(),iO?.(),l;let u={id:dO(`bm`),mesId:i,swipeId:o,mesSig:s,label:t.trim()||`第 ${i+1} 楼`,preview:c,createdAt:Date.now()};return r.push(u),pO(),iO?.(),u}function sk(e){let{bookmarks:t}=fO({create:!1}),n=t.findIndex(t=>t.id===e);return n<0?!1:(t.splice(n,1),pO(),iO?.(),!0)}function ck(e){let t=m()?.chat?.[e?.mesId];if(!t)return{valid:!1,reason:`missing-floor`,swipeMismatch:!1};let n=uO(t);if(Number(e.swipeId??0)!==n)return{valid:!1,reason:`swipe-mismatch`,swipeMismatch:!0,curSwipe:n};let{stripped:r}=bO(t.mes),i=yO(r,e)||yO(t.mes,e);return{valid:!!i,reason:i?`ok`:`edited`,swipeMismatch:!1}}function lk(){return new Promise(e=>requestAnimationFrame(()=>e()))}function uk(e,t){let n=e.value||``,r=n.slice(0,t),i=Math.max(1,n.split(`
`).length),a=getComputedStyle(e),o=parseFloat(a.lineHeight)||(parseFloat(a.fontSize)||14)*1.45,s=parseFloat(a.paddingTop)||0,c=Math.max(160,e.clientWidth-(parseFloat(a.paddingLeft)||0)-(parseFloat(a.paddingRight)||0)),l=Math.max(7,(parseFloat(a.fontSize)||14)*.72),u=Math.max(12,Math.floor(c/l)),d=0;for(let e of r.split(`
`))d+=Math.max(1,Math.ceil((e.length+1)/u));let f=s+Math.max(0,d-1)*o,p=Math.max(0,e.scrollHeight-e.clientHeight);return i>1&&e.scrollHeight>o*2?Math.min(Math.max(0,e.scrollHeight-o),f):Math.min(p,f)}async function dk(e,t,n=null){let r=Number(e);if(!m()?.chat?.[r])return!1;let i=document.getElementById(`chat`),a=i?.querySelector(`.mes[mesid="${r}"]`),o=a?.querySelector(`.mes_edit`);if(!(o instanceof HTMLElement))return!1;let s=i?i.scrollTop:0,c=Number.isFinite(n)?n:(window.innerHeight||780)*.36;o.click();let l=null;for(let e=0;e<8;e+=1){await lk();let e=a.querySelector(`#curEditTextarea`);if(e instanceof HTMLTextAreaElement){l=e;break}}if(!l)return!1;let u=xO(l.value,t);try{l.focus({preventScroll:!0})}catch{l.focus()}u&&l.setSelectionRange(u.start,u.end);let d=()=>{if(!i||!l.isConnected)return;let e=u?uk(l,u.start):0;l.scrollHeight>l.clientHeight+8&&(l.scrollTop=Math.max(0,e-l.clientHeight*.35));let t=l.getBoundingClientRect().top+(e-l.scrollTop)-c;Math.abs(t)>14&&(i.scrollTop=Math.max(0,i.scrollTop+t))};i&&Math.abs(i.scrollTop-s)>40&&(i.scrollTop=s),d();let f=window.visualViewport;if(f){let e=!1,t=()=>{e=!0},n=()=>{e||d()};i?.addEventListener(`touchstart`,t,{once:!0,passive:!0}),f.addEventListener(`resize`,n,{passive:!0}),window.setTimeout(()=>{f.removeEventListener(`resize`,n),i?.removeEventListener(`touchstart`,t)},650)}return!0}function fk(e){return String(e??``).replace(/<[^>]+>/g,` `).replace(/[*_`~#>]+/g,``).replace(/\s+/g,` `).trim()}function pk(e,{maxResults:t=CD}={}){let n=String(e??``).trim();if(!n)return[];let r=n.toLowerCase(),i=m()?.chat;if(!Array.isArray(i)||i.length===0)return[];let a=[];for(let e=i.length-1;e>=0;--e){let o=i[e];if(!o||typeof o.mes!=`string`)continue;let s=fk(o.mes),c=s.toLowerCase().indexOf(r);if(c<0)continue;let l=Math.max(0,c-26),u=Math.min(s.length,c+n.length+52),d=`${l>0?`…`:``}${s.slice(l,u)}${u<s.length?`…`:``}`;if(a.push({mesId:e,isUser:!!o.is_user,name:o.name||(o.is_user?`我`:`角色`),snippet:d,matchStart:c-l+ +(l>0),matchLen:n.length,sendDate:o.send_date||``}),a.length>=t)break}return a}async function mk(){let e=m(),t=new Set,n=e?.characters?.[e?.characterId],r=n?.data?.extensions?.world;r&&t.add(r);let i=await oO(),a=String(n?.avatar||``).replace(/\.[^.]+$/,``);if(a&&Array.isArray(i?.world_info?.charLore)){let e=i.world_info.charLore.find(e=>e?.name===a);if(Array.isArray(e?.extraBooks))for(let n of e.extraBooks)n&&t.add(n)}let o=e?.chatMetadata?.world_info;if(o&&t.add(o),Array.isArray(i?.selected_world_info))for(let e of i.selected_world_info)e&&t.add(e);return[...t]}async function hk(e,{maxResults:t=wD}={}){let n=String(e??``).trim().toLowerCase();if(!n)return[];let r=await oO();if(typeof r?.loadWorldInfo!=`function`)return[];let i=await mk(),a=[];for(let e of i){let i=null;try{i=await r.loadWorldInfo(e)}catch{continue}let o=i?.entries;if(o&&typeof o==`object`)for(let r of Object.values(o)){if(!r||r.disable)continue;let i=Array.isArray(r.key)?r.key.join(`, `):String(r.key||``),o=String(r.comment||``),s=String(r.content||``);if((i.toLowerCase().includes(n)||o.toLowerCase().includes(n)||s.toLowerCase().includes(n))&&(a.push({bookName:e,uid:r.uid,title:o||i||`条目 #${r.uid}`,keys:i,content:s.slice(0,180)}),a.length>=t))return a}}return a}function gk(e,{markId:t=``,query:n=``}={}){if(!e)return;let r=e;if(t){let n=e.querySelector(`.note-btu-hl[data-btu-mark-id="${CSS.escape(t)}"]`);n&&(r=n)}r.scrollIntoView({behavior:`smooth`,block:`center`}),e.classList.remove(`st-btu-jump-flash`),e.offsetWidth,e.classList.add(`st-btu-jump-flash`),window.setTimeout(()=>e.classList.remove(`st-btu-jump-flash`),1700),t&&r!==e&&(r.classList.remove(`st-btu-mark-flash`),r.offsetWidth,r.classList.add(`st-btu-mark-flash`),window.setTimeout(()=>r.classList.remove(`st-btu-mark-flash`),1700)),n&&(e.dataset.btuJumpQuery=n,window.setTimeout(()=>delete e.dataset.btuJumpQuery,1800))}async function _k(e,{swipeId:t=null,markId:n=``,query:r=``}={}){let i=Number(e),a=m(),o=a?.chat;if(!Array.isArray(o)||!o[i])return!1;let s=document.getElementById(`chat`);if(!s)return!1;let c=s.querySelector(`.mes[mesid="${i}"]`);if(!c){let e=await aO();if(h()&&e?.isBoundedChatSurfaceView?.()&&typeof e?.jumpBoundedChatSurfaceToMessage==`function`)c=e.jumpBoundedChatSurfaceToMessage(i);else if(typeof e?.showMoreMessages==`function`){let t=s.querySelector(`.mes[mesid]`),n=t?Number(t.getAttribute(`mesid`)):o.length,r=Math.max(1,n-i+4);await e.showMoreMessages(r),c=s.querySelector(`.mes[mesid="${i}"]`)}}return c?(Number.isInteger(t)&&t>=0&&uO(o[i])!==t&&Array.isArray(o[i].swipes)&&t<o[i].swipes.length&&(typeof a?.swipe?.to==`function`&&await a.swipe.to(null,void 0,{forceMesId:i,forceSwipeId:t,source:`swipe_picker`}),c=s.querySelector(`.mes[mesid="${i}"]`)||c),gk(c,{markId:n,query:r}),!0):!1}function vk({onChange:e}={}){iO=typeof e==`function`?e:null,TD=!0;let t=m();if(!ED&&t?.messageFormatter?.addHook)try{let e=t.messageFormatter.order?.LATE??90,n=t.messageFormatter.stage?.AFTER_MARKDOWN??`afterMarkdown`;t.messageFormatter.addHook(TO,{stage:n,order:e}),ED=!0}catch(e){console.warn(`[BetterTavern UI] 注册 MessageFormatter 钩子失败:`,e)}mO(),bk();let n=t?.eventSource,r=t?.eventTypes;if(n&&r&&rO.length===0){let e=()=>{hO()},t=()=>{hO()},i=()=>{iO?.()};for(let[a,o]of[[`CHAT_CHANGED`,e],[`MESSAGE_DELETED`,t],[`MESSAGE_SWIPED`,i],[`MESSAGE_EDITED`,i]]){let e=r[a];e&&(n.on(e,o),rO.push([n,e,o]))}}}function yk(){TD=!1,iO=null;for(let[e,t,n]of rO)try{e.removeListener?.(t,n)}catch{}rO=[],nO=new Map}function bk(){if(!TD||!sO()||nO.size===0)return;let e=document.getElementById(`chat`);if(!e)return;let t=m();for(let n of e.querySelectorAll(`:scope > .mes[mesid]`)){let e=Number(n.getAttribute(`mesid`));if(!nO.has(e))continue;let r=t?.chat?.[e];if(!r)continue;let i=uO(r);nO.get(e).some(e=>Number(e.swipeId??0)===i)&&(n.querySelector(`.note-btu-hl`)||EO(e))}}var xk=`BetterTavern UI`,Sk=`better-tavern-ui:native-theme-migrated:v2`,Ck=`better-tavern-ui:native-theme-revs:v1`,wk=`/* BetterTavern Built-in Theme:`,Tk=0,Ek=null,eA=!1,tA=new Map;function nA(e){let t=0x811c9dc5,n=String(e??``);for(let e=0;e<n.length;e+=1)t^=n.charCodeAt(e),t=Math.imul(t,16777619);return(t>>>0).toString(36)}function rA(e,t=null){return e?.nativeThemeRev!==void 0&&e?.nativeThemeRev!==null?String(e.nativeThemeRev):nA(t?.custom_css??``)}function iA(e,t,n=null){let r=rA(e,n),i=String(t?.variant??e?.defaultOptions?.variant??``).trim();return`${e?.id||`skin`}:${i||`default`}:${r}`}function aA(e,t,{overrideName:n=``}={}){if(typeof e?.buildNativeTheme!=`function`)return null;let r=e.buildNativeTheme(t);if(!r||typeof r!=`object`)return null;let i={...r},a=String(r.name||`BetterTavern - ${e.label}`);i.name=n?String(n).trim():xk;let o=iA(e,t,i),s=String(i.custom_css??``);return s=s.includes(`[btu-rev:`)?s.replace(/\[btu-rev:[^\]]*\]/g,`[btu-rev:${o}]`):`${wk} ${i.name} [btu-rev:${o}] */
${s}`,i.custom_css=s,{themeObj:i,expectedRev:o,defaultExportName:a}}function oA(e,t,{managed:n=!0}={}){if(n&&typeof e?.buildNativeTheme==`function`)return xk;if(typeof e?.getNativeThemeName==`function`){let n=e.getNativeThemeName(t);if(n)return String(n)}return e?.nativeThemeName?String(e.nativeThemeName):typeof e?.buildNativeTheme==`function`?String(e.buildNativeTheme(t)?.name||``):``}function sA(e){let t=String(e??``).trim();return t?t===`BetterTavern UI`||function(e){return r9().has(String(e??``))}(t):!1}function cA(){try{let e=localStorage.getItem(Ck);if(!e)return{};let t=JSON.parse(e);return t&&typeof t==`object`&&!Array.isArray(t)?t:{}}catch{return{}}}function lA(e,t){if(e&&t)try{let n=cA();if(n[e]===String(t))return;n[e]=String(t),localStorage.setItem(Ck,JSON.stringify(n))}catch{}}async function uA(e){let t=globalThis.__TAURITAVERN_PANEL_RUNTIME__,n=document.getElementById(`user-settings-block`),r=n?.dataset?.ttRuntimeSlotId||`panel:user-settings-block`,i=!!(t&&n?.isConnected&&r&&typeof t.setVisible==`function`),a=!1;if(i&&(!document.getElementById(`themes`)||!document.getElementById(`customCSS`)))try{t.setVisible(r,!0),t.reconcile?.(),a=!0;let e=Date.now()+480;for(;!document.getElementById(`themes`)&&Date.now()<e;)await new Promise(e=>window.setTimeout(e,30))}catch{}try{return await e()}finally{if(a&&n?.isConnected&&!n.classList.contains(`openDrawer`)&&!n.classList.contains(`st-ws-hosted`))try{t.setVisible(r,!1),t.reconcile?.()}catch{}}}function dA(){let e=document.getElementById(`themes`);return e instanceof HTMLSelectElement?[...e.options].map(e=>String(e.value??``)).filter(Boolean):[]}function fA(e,t=document.getElementById(`themes`)){return String(e?.power_user?.theme||m()?.powerUserSettings?.theme||(t instanceof HTMLSelectElement?t.value:``)||``).trim()}async function pA(){try{return await a(()=>import(`/scripts/power-user.js`),[],import.meta.url)}catch{return null}}function mA(e,t,n){if(typeof n?.getThemeObject!=`function`)return t;let r=n.getThemeObject(e);for(let e of Object.keys(t))Object.hasOwn(r,e)&&(r[e]=t[e]);return r.name=e,r}async function hA(e,t,n){try{let r=m(),i=mA(e,t,n);return!!(await fetch(`/api/themes/save`,{method:`POST`,headers:r?.getRequestHeaders?r.getRequestHeaders():{"Content-Type":`application/json`},body:JSON.stringify(i)})).ok}catch(e){return console.warn(`[BetterTavern UI] 保存内置主题失败:`,e),!1}}var gA=[[`main_text_color`,`--SmartThemeBodyColor`],[`italics_text_color`,`--SmartThemeEmColor`],[`underline_text_color`,`--SmartThemeUnderlineColor`],[`quote_text_color`,`--SmartThemeQuoteColor`],[`blur_tint_color`,`--SmartThemeBlurTintColor`],[`chat_tint_color`,`--SmartThemeChatTintColor`],[`user_mes_blur_tint_color`,`--SmartThemeUserMesBlurTintColor`],[`bot_mes_blur_tint_color`,`--SmartThemeBotMesBlurTintColor`],[`shadow_color`,`--SmartThemeShadowColor`],[`border_color`,`--SmartThemeBorderColor`]];function _A(e,t){if(!e?.name||typeof e.custom_css!=`string`)return!1;let n=t?.power_user;if(n&&n.theme!==e.name)return!1;let r=String(n?.custom_css??``).trim();if(r&&!r.startsWith(wk))return!1;let i=!1,a=document.documentElement?.style;for(let[t,r]of gA){let o=e[t];if(typeof o==`string`&&o&&(n&&n[t]!==o&&(n[t]=o,i=!0),a)){if(a.setProperty(r,o),t===`main_text_color`){let e=o.match(/\(([^)]+)\)/)?.[1]?.split(`,`).map(e=>e.trim())||[];e.length>=3&&(a.setProperty(`--SmartThemeCheckboxBgColorR`,e[0]),a.setProperty(`--SmartThemeCheckboxBgColorG`,e[1]),a.setProperty(`--SmartThemeCheckboxBgColorB`,e[2]),e[3]!==void 0&&a.setProperty(`--SmartThemeCheckboxBgColorA`,e[3]))}else t===`blur_tint_color`&&document.querySelector(`meta[name=theme-color]`)?.setAttribute(`content`,o)}}if(r===e.custom_css.trim())return i;let o=document.getElementById(`customCSS`);o instanceof HTMLTextAreaElement&&(o.value=e.custom_css,o.dispatchEvent(new Event(`input`,{bubbles:!0}))),n&&n.custom_css!==e.custom_css&&(n.custom_css=e.custom_css);let s=document.getElementById(`custom-style`);return s&&s.textContent!==e.custom_css&&(s.textContent=e.custom_css),!0}async function vA(e,t,{currentNativeTheme:n=``,puMod:r=null,overrideName:i=``}={}){let a=aA(e,t,{overrideName:i});if(!a?.themeObj?.name)return{ok:!1,themeObj:null,expectedRev:``};let{themeObj:o,expectedRev:s}=a,c=o.name,l=r||await pA();if(dA().includes(c)){let e=cA()[c],t=n===c?String(l?.power_user?.custom_css??``):``,r=n===c&&t.trimStart().startsWith(wk)&&!t.includes(`[btu-rev:${s}]`);return(e!==s||r)&&await hA(c,o,l)&&(lA(c,s),tA.set(c,{themeObj:o,expectedRev:s}),n===c&&_A(o,l)),{ok:!0,themeObj:o,expectedRev:s}}let u=document.getElementById(`ui_preset_import_file`);if(u instanceof HTMLInputElement&&typeof DataTransfer==`function`)try{let e=new File([JSON.stringify(o,null,2)],`${c}.json`,{type:`application/json`}),t=new DataTransfer;t.items.add(e),u.files=t.files,Tk+=1;try{u.dispatchEvent(new Event(`change`,{bubbles:!0}))}finally{Tk=Math.max(0,Tk-1)}let n=Date.now()+4e3;for(;Date.now()<n;){if(dA().includes(c))return lA(c,s),{ok:!0,themeObj:o,expectedRev:s};await new Promise(e=>window.setTimeout(e,60))}}catch(e){console.warn(`[BetterTavern UI] 通过原生导入管道安装内置主题失败，尝试直接保存:`,e)}if(!await hA(c,o,l))return{ok:!1,themeObj:o,expectedRev:s};let d=document.getElementById(`themes`);if(d instanceof HTMLSelectElement&&![...d.options].some(e=>e.value===c)){let e=document.createElement(`option`);e.value=c,e.textContent=c,d.appendChild(e)}return lA(c,s),tA.set(c,{themeObj:o,expectedRev:s}),{ok:!0,themeObj:o,expectedRev:s}}async function yA(e){if(!e)return!1;let t=document.getElementById(`themes`),n=await pA();Tk+=1;try{if(t instanceof HTMLSelectElement&&[...t.options].some(t=>t.value===e))try{let r=globalThis.jQuery||globalThis.$;typeof r==`function`?r(t).val(e).trigger(`change`):(t.value=e,t.dispatchEvent(new Event(`change`,{bubbles:!0})));let i=fA(n,t);if(!i||i===e)return!0}catch(e){console.warn(`[BetterTavern UI] 触发 #themes 切换异常:`,e)}if(typeof n?.applyGlobalTheme==`function`)try{return n.applyGlobalTheme(e),!0}catch(e){console.warn(`[BetterTavern UI] applyGlobalTheme 失败:`,e)}return!1}finally{Tk=Math.max(0,Tk-1)}}var bA=Promise.resolve();function xA({skin:e,skinScope:t,userAction:n=!1,prevNativeTheme:r=``}={}){let i={switched:!1,targetName:``};return bA=bA.catch(()=>{}).then(async()=>{let a=M(),o=n9(e??a.skin),s=(t??a.skinScope)===`shell`?`shell`:`all`,c=!!(o?.capabilities?.reader&&typeof o.buildNativeTheme==`function`&&s===`all`);return await uA(async()=>{let e=await pA(),t=fA(e,document.getElementById(`themes`));if(c){let n=a9(o,ir(o.id)),r=oA(o,n);if(!r)return;t&&!sA(t)&&a.prevNativeTheme!==t&&rr(`prevNativeTheme`,t);let{ok:s,themeObj:c,expectedRev:l}=await vA(o,n,{currentNativeTheme:t,puMod:e});if(s&&t!==r&&await yA(r)&&(i={switched:!0,targetName:r}),s&&c){let t=String(e?.power_user?.custom_css??``);(tA.has(r)||t.trimStart().startsWith(wk)&&!t.includes(`[btu-rev:${l}]`))&&_A(c,e)}}else if(n&&sA(t)){let e=dA(),n=String(r||M().prevNativeTheme||``).trim(),a=n&&!sA(n)&&(e.length===0||e.includes(n))&&n||e.find(e=>/^Default\b/i.test(e)&&!sA(e))||e.find(e=>!sA(e))||``;a&&a!==t&&await yA(a)&&(i={switched:!0,targetName:a})}}),i})}async function SA(){let e=M(),t=n9(e.skin);if(!t?.capabilities?.reader||e.skinScope===`shell`||typeof t.buildNativeTheme!=`function`)return!1;let n=a9(t,ir(t.id)),r=xk,i=iA(t,n);if(i&&cA()[r]===i)return!1;let a=!1;return await(bA=bA.catch(()=>{}).then(async()=>{await uA(async()=>{if(dA().length===0)return;let e=await pA(),i=document.getElementById(`themes`),o=String(e?.power_user?.theme||(i instanceof HTMLSelectElement?i.value:``)||``).trim();if(o!==r)return;let{ok:s}=await vA(t,n,{currentNativeTheme:o,puMod:e});a=s})})),a}function CA(e){if(Tk>0)return;let t=e.target;if(!(t instanceof HTMLSelectElement)||t.id!==`themes`)return;let n=String(t.value||``).trim();if(!n)return;let r=M(),i=n9(r.skin);if(!i?.capabilities?.reader||r.skinScope===`shell`||oA(i,a9(i,ir(i.id)))===n)return;let a=i9(n);a?(rr(`skin`,a.skin.id),a.optionsPatch&&ar(a.skin.id,a.optionsPatch)):(rr(`prevNativeTheme`,n),rr(`skinScope`,`shell`)),Ek?.({selectedName:n,matchedSkinId:a?.skin?.id||``})}function wA({onExternalThemeChange:e}={}){Ek=typeof e==`function`?e:null,eA||(eA=!0,document.addEventListener(`change`,CA,!1))}function TA(){eA&&(document.removeEventListener(`change`,CA,!1),eA=!1),Ek=null}async function EA({skinId:e=M().skin,customName:t=``}={}){let n=n9(e);if(!n?.capabilities?.reader||typeof n.buildNativeTheme!=`function`)return{ok:!1,name:``,reason:`当前主题不支持导出为酒馆主题`};let r=a9(n,ir(n.id)),i=aA(n,r),a=String(t||i?.defaultExportName||`BetterTavern - ${n.label}`).trim(),o={ok:!1,name:a};return await(bA=bA.catch(()=>{}).then(async()=>{await uA(async()=>{let e=await pA(),{ok:t}=await vA(n,r,{currentNativeTheme:fA(e),puMod:e,overrideName:a});t&&(o={ok:!0,name:a})})})),o}async function ej(){try{if(localStorage.getItem(Sk)===`1`)return!1}catch{}let e=M(),t=n9(e.skin);if(!(t?.capabilities?.reader&&e.skinScope!==`shell`)){try{localStorage.setItem(Sk,`1`)}catch{}return!1}let n=!1;return await uA(async()=>{if(dA().length!==0){await xA({skin:t.id,skinScope:`all`,userAction:!1}),n=!0;try{localStorage.setItem(Sk,`1`)}catch{}}}),n}var tj=import.meta.url,nj=tj.lastIndexOf(`/dist/`),rj=new URL(nj>=0?tj.slice(0,nj+1):`../`,tj),ij=nj>=0?new URL(`dist/`,rj):rj,aj=`st-modern-skin-vars`,oj=`.st-shell-root`,sj=`:is(dialog.popup, .popup, #dialogue_popup, #select_chat_popup, #character_popup, #completion_prompt_manager_popup, #movingDivs, #logprobsViewer, .select2-container--open, .select2-dropdown, #options, #extensionsMenu, #character_context_menu, #export_format_popup, .list-group, .actionButtonsModal)`,cj=0,lj=``,uj=``,dj=new Set,fj=new Set,Q={seq:0,skinId:``,keepBehindWorkspace:!1,keepInReader:!1,container:null,controller:null,payload:null,paused:!0,bodyObserver:null,visListener:null,motionMql:null,motionListener:null};function pj(){try{return!!window.matchMedia?.(`(prefers-reduced-motion: reduce)`)?.matches}catch{return!1}}function mj(){let e=document.body;return e?!e.classList.contains(`st-shelf-open`)&&Q.keepInReader&&!!Q.skinId&&e.dataset.rdSkin===Q.skinId:!1}function hj(){let e=document.body;if(!e||document.hidden)return!0;let t=e.classList.contains(`st-shelf-open`),n=mj();return!!(!t&&!n||e.classList.contains(`st-ws-open`)&&(!t||!Q.keepBehindWorkspace)||e.classList.contains(`st-modal-open`)||e.classList.contains(`st-vgrid-scrolling`))}function gj(){if(Q.bodyObserver?.disconnect(),Q.bodyObserver=null,Q.visListener&&(document.removeEventListener(`visibilitychange`,Q.visListener),Q.visListener=null),Q.motionMql&&Q.motionListener)try{Q.motionMql.removeEventListener?.(`change`,Q.motionListener)}catch{}Q.motionMql=null,Q.motionListener=null}function _j(){let e=Q.controller,t=hj(),n=pj(),r=mj(),i=!!Q.payload?.reducedMotion,a=!!Q.payload?.inReader;if(Q.payload&&(n!==i||r!==a)){Q.payload={...Q.payload,reducedMotion:n,inReader:r};try{e?.update?.(Q.payload)}catch{}}if(t!==Q.paused){Q.paused=t;try{e?.setPaused?.(t)}catch{}}}function vj(){gj(),document.body&&typeof MutationObserver==`function`&&(Q.bodyObserver=new MutationObserver(()=>_j()),Q.bodyObserver.observe(document.body,{attributes:!0,attributeFilter:[`class`,`data-rd-skin`]})),Q.visListener=()=>_j(),document.addEventListener(`visibilitychange`,Q.visListener);try{let e=window.matchMedia?.(`(prefers-reduced-motion: reduce)`)??null;e&&(Q.motionMql=e,Q.motionListener=()=>_j(),e.addEventListener?.(`change`,Q.motionListener))}catch{}}function yj(){Q.seq+=1;let e=Q.controller;if(Q.controller=null,Q.skinId=``,Q.keepBehindWorkspace=!1,Q.keepInReader=!1,Q.container=null,Q.payload=null,Q.paused=!0,gj(),e&&typeof e.destroy==`function`)try{e.destroy()}catch{}document.body&&`skinFxManaged`in document.body.dataset&&delete document.body.dataset.skinFxManaged}function bj(e=null,t=null){let n=M(),r=n9(e??n.skin),i=n.fxLevel===`static`||n.fxLevel===`off`?n.fxLevel:`dynamic`,a=document.querySelector(`#st-shelf > .st-shelf-fx`);if(!r||typeof r.mountFx!=`function`||i===`off`||!(a instanceof HTMLElement)){yj();return}let o=c9(r,t??ir(r.id)),s=!!r.keepFxBehindWorkspace,c=!!r.keepFxInReader,l=document.body,u=!!(l&&!l.classList.contains(`st-shelf-open`)&&c&&l.dataset.rdSkin===r.id),d={skinId:r.id,options:o.options,variant:o.variant,fxLevel:i,reducedMotion:pj(),inReader:u};if(l&&l.dataset.skinFxManaged!==`1`&&(l.dataset.skinFxManaged=`1`),Q.skinId===r.id&&Q.container===a){Q.keepBehindWorkspace=s,Q.keepInReader=c;let e=hj();if(Q.payload=d,Q.paused=e,Q.controller)try{Q.controller.update?.(d),Q.controller.setPaused?.(e)}catch{}return}yj();let f=++Q.seq;Q.skinId=r.id,Q.keepBehindWorkspace=s,Q.keepInReader=c,Q.container=a,Q.payload=d,Q.paused=hj(),document.body&&(document.body.dataset.skinFxManaged=`1`),vj();let p={getState:()=>Q.payload||d,isPaused:()=>hj()};Promise.resolve().then(()=>r.mountFx(a,p)).then(e=>{if(f!==Q.seq||!a.isConnected){try{e?.destroy?.()}catch{}return}Q.controller=e||null;let t=hj();if(Q.paused=t,e)try{e.update?.(Q.payload||d),e.setPaused?.(t)}catch{}}).catch(e=>{f===Q.seq&&(console.warn(`[BetterTavern UI] 皮肤特效挂载失败，已降级为静态外观:`,e),document.body&&`skinFxManaged`in document.body.dataset&&delete document.body.dataset.skinFxManaged)})}function xj(e){for(let t of[...fj])try{t(e)}catch{}}function Sj(e){return typeof e==`function`?(fj.add(e),()=>fj.delete(e)):()=>{}}function Cj(e,t,n={}){let r=e===`light`,i=t[`--sh-fg`]||(r?`#181c24`:`#ececf2`),a=t[`--sh-fg2`]||(r?`#525a68`:`rgba(236, 236, 242, 0.72)`),o=t[`--sh-accent`]||(r?`#0066cc`:`#4e94ff`),s=t[`--sh-accent-fg`]||o,c=t[`--sh-primary-fg`]||`#ffffff`,l=t[`--sh-line-strong`]||(r?`#cdd3df`:`rgba(255, 255, 255, 0.16)`),u=t[`--sh-bg-solid`]||(r?`#f7f8fa`:`#1f2027`),d=t[`--sh-bg-side`]||u,f=t[`--sh-bg-main`]||u,p=t[`--sh-bg-card`]||u,m=t[`--sh-bg-card-hover`]||p,h=t[`--sh-bg-input`]||d,g=t[`--sh-hover`]||(r?`rgba(15, 23, 42, 0.05)`:`rgba(255, 255, 255, 0.07)`);return{...r?{"--sh-scroll-thumb":`#7d7e87`,"--sh-scroll-thumb-hover":`#676872`,"--SmartThemeBodyColor":i,"--SmartThemeEmColor":a,"--SmartThemeUnderlineColor":o,"--SmartThemeQuoteColor":s,"--SmartThemeBorderColor":l,"--SmartThemeBlurTintColor":p,"--SmartThemeChatTintColor":d,"--SmartThemeUserMesBlurTintColor":h,"--SmartThemeBotMesBlurTintColor":p,"--SmartThemeShadowColor":`transparent`,"--SmartThemeCheckboxTickColor":c,"--active":o,"--black30a":`rgba(15, 23, 42, 0.045)`,"--black50a":`rgba(15, 23, 42, 0.075)`,"--black70a":`rgba(15, 23, 42, 0.12)`,"--black90a":`rgba(15, 23, 42, 0.18)`,"--grey10":`#e5e8ef`,"--grey30":`#d0d5e0`,"--grey30a":`rgba(15, 23, 42, 0.08)`,"--grey50":`#9aa3b2`,"--grey70":`#6b7280`,"--grey7070a":`rgba(15, 23, 42, 0.14)`,"--greyCAIbg":h,"--white20a":`rgba(15, 23, 42, 0.05)`,"--white30a":`rgba(15, 23, 42, 0.09)`,"--white50a":`rgba(15, 23, 42, 0.48)`,"--white70a":`rgba(15, 23, 42, 0.72)`,"--white100":i,"--main-text-color":i,"--italics-text-color":a,"--quote-text-color":s,"--code-bg-color":h,"--code-text-shadow":`transparent`,"--chat-tint-color":f,"--blur-tint-color":d,"--border-color":l,"--button-hover-bg":g,"--button-hover-border":o,"--extensions_settings-box-shadow":`transparent`}:{"--sh-scroll-thumb":`#7d7e87`,"--sh-scroll-thumb-hover":`#93949f`,"--SmartThemeBodyColor":i,"--SmartThemeEmColor":o,"--SmartThemeUnderlineColor":s,"--SmartThemeQuoteColor":o,"--SmartThemeBorderColor":l,"--SmartThemeBlurTintColor":p,"--SmartThemeChatTintColor":u,"--SmartThemeUserMesBlurTintColor":p,"--SmartThemeBotMesBlurTintColor":f,"--SmartThemeShadowColor":`transparent`,"--SmartThemeCheckboxTickColor":c,"--active":o,"--black30a":`rgba(0, 0, 0, 0.24)`,"--black50a":`rgba(0, 0, 0, 0.42)`,"--black70a":`rgba(0, 0, 0, 0.62)`,"--black90a":`rgba(0, 0, 0, 0.8)`,"--grey10":`#2b313a`,"--grey30":`#3d4551`,"--grey30a":`rgba(220, 226, 238, 0.1)`,"--grey50":`#6e7580`,"--grey70":`#9da3ac`,"--grey7070a":`rgba(220, 226, 238, 0.16)`,"--greyCAIbg":d,"--white20a":`rgba(220, 226, 238, 0.08)`,"--white30a":`rgba(220, 226, 238, 0.14)`,"--white50a":`rgba(220, 226, 238, 0.5)`,"--white70a":`rgba(220, 226, 238, 0.74)`,"--white100":i,"--main-text-color":i,"--italics-text-color":o,"--quote-text-color":o,"--code-bg-color":h,"--code-text-shadow":`transparent`,"--chat-tint-color":u,"--blur-tint-color":p,"--border-color":l,"--button-hover-bg":m,"--button-hover-border":o,"--extensions_settings-box-shadow":`transparent`},...n&&typeof n==`object`?n:null}}function wj(){let e=document.getElementById(aj);if(e instanceof HTMLStyleElement)return e;e=document.createElement(`style`),e.id=aj,e.dataset.stModernSkinVars=`1`;let t=document.head.querySelector(`link[data-st-modern-skin-css]`);return t?document.head.insertBefore(e,t):document.head.appendChild(e),e}function Tj(e){if(!e||typeof e!=`object`)return{};let t={};return e.aspectRatio&&(t[`--st-card-aspect`]=String(e.aspectRatio)),e.radiusCard&&(t[`--st-r-card`]=String(e.radiusCard)),e.cardGap&&(t[`--st-card-gap`]=String(e.cardGap)),e.cardBorder&&(t[`--st-card-border`]=String(e.cardBorder)),e.cardShadow&&(t[`--st-card-shadow`]=String(e.cardShadow)),t}function Ej(e,t,n=null){if(!e||!t?.vars){document.getElementById(aj)?.remove();return}let r=t.tone===`light`?`light`:`dark`,i={...t.vars||{},...n?.variant?.vars||{},...Tj(n?.shelfLayout)},a={"--sh-bg-bar-float":i[`--sh-bg-rail`]||i[`--sh-bg-card`]||i[`--sh-bg-solid`],"--sh-bg-drawer":i[`--sh-bg-side`]||i[`--sh-bg-solid`],"--sh-bg-popover":i[`--sh-bg-card`]||i[`--sh-bg-solid`],"--sh-bg-modal":i[`--sh-bg-main`]||i[`--sh-bg-solid`],"--sh-bar-blur":`none`,...i,...Cj(r,i,t.nativeOverrides)},o=[`    color-scheme: ${r};`];for(let[e,t]of Object.entries(a))e.startsWith(`--`)&&t!=null&&t!==``&&o.push(`    ${e}: ${t};`);let s=[[`body.st-modern[data-sh-skin='${e}'] ${oj},`,`body.st-modern[data-popup-skin='${e}'] ${sj} {`,...o,`}`].join(`
`)];if(t.readerVars&&typeof t.readerVars==`object`){let n=[];for(let[e,r]of Object.entries(t.readerVars))e.startsWith(`--`)&&r!=null&&r!==``&&n.push(`    ${e}: ${r};`);n.length>0&&s.push([`body.st-modern[data-rd-skin='${e}'] {`,...n,`}`].join(`
`))}let c=s.join(`

`),l=wj();l.textContent!==c&&(l.textContent=c)}function eM(){let e=document.body;if(e){for(let t of dj)e.removeAttribute(t);dj.clear()}}function tM(e,t,n=null){let r=document.body;if(!r)return;let i=n||c9(e,t),a=M().fxLevel||`dynamic`,o=new Map;i.variant?.id&&o.set(`data-skin-variant`,i.variant.id),i.surfaceStyle&&i.surfaceStyle!=="default"&&o.set(`data-skin-surface`,i.surfaceStyle),i.iconSet&&i.iconSet!=="default"&&o.set(`data-skin-icon-set`,i.iconSet),o.set(`data-fx-level`,a),a!==`off`&&i.fxPreset&&i.fxPreset!==`none`&&o.set(`data-skin-fx`,i.fxPreset);let s=[i.variant?.bodyAttrs,typeof e?.getBodyAttrs==`function`?e.getBodyAttrs(i.options,i.variant):null];for(let e of s)if(e&&typeof e==`object`)for(let[t,n]of Object.entries(e)){if(!t||n==null||n===``)continue;let e=t.startsWith(`data-`)?t:`data-skin-${t}`;o.set(e,String(n))}for(let e of[...dj])o.has(e)||(r.removeAttribute(e),dj.delete(e));for(let[e,t]of o)r.getAttribute(e)!==t&&r.setAttribute(e,t),dj.add(e)}function nM(e=null){for(let t of document.head.querySelectorAll(`link[data-st-modern-skin-css], link[data-st-modern-theme]`))t!==e&&t.remove()}function rM(e,{forceReload:t=!1,cacheBust:n=``}={}){let r=++cj,i=e?.capabilities?.shell&&e.shellCss?String(e.shellCss):``;if(!i)return uj=lj=``,nM(),Promise.resolve();let a=new URL(i,ij).href,o=document.head.querySelector(`link[data-st-modern-skin-css='${e.id}']`);if(!t&&o&&lj===e.id&&uj===a)return nM(o),Promise.resolve();let s=n||Date.now().toString(36),c=document.createElement(`link`);return c.rel=`stylesheet`,c.dataset.stModernSkinCss=e.id,c.href=`${a}?b=${encodeURIComponent(s)}`,new Promise(t=>{let n=n=>{r===cj?(n&&(lj=e.id,uj=a,nM(c)),t()):(c.remove(),t())};c.onload=()=>n(!0),c.onerror=()=>{console.warn(`[BetterTavern UI] 皮肤样式表加载失败:`,i),n(!1)},document.head.appendChild(c)})}function iM(e=M()){try{let t=n9(e?.skin);if(t?.capabilities?.shell&&typeof t.getBootBg==`function`){let n=c9(t,e?.skinOptions?.[t.id]),r=t.getBootBg(n.options,n.variant);if(r)return r}let n=getComputedStyle(document.body).backgroundColor;if(n&&n!==`rgba(0, 0, 0, 0)`&&n!==`transparent`)return n}catch{}return`#1e1f22`}function aM(){yj(),cj+=1,uj=lj=``,document.getElementById(aj)?.remove(),nM(),eM(),document.body&&(delete document.body.dataset.shSkin,delete document.body.dataset.rdSkin,delete document.body.dataset.popupSkin,document.body.classList.remove(`st-skin-popup`))}function oM(e=M().skin,t=null,{silent:n=!1}={}){let r=n9(e),i=c9(r,t??(r?ir(r.id):{}));if(!r?.capabilities?.shell){Ej(null,null),tM(r,i.options,i);return}let a=typeof r.resolveTokens==`function`?r.resolveTokens(i.options,i.variant):null;if(Ej(r.id,a,i),tM(r,i.options,i),bj(r.id,i.options),!n&&t===null){let e=M().skinScope===`shell`?`shell`:`all`;xj({phase:`tokens`,skinId:r.id,variantId:i.variant?.id||``,scope:e})}}function sM({onThemeReady:e,syncNative:t=!1,forceReloadCss:n=!1,cacheBust:r=``,prevNativeTheme:i=``}={}){let a=M(),o=n9(a.skin),s=a.skinScope===`shell`?`shell`:`all`,c=!!o?.capabilities?.shell,l=!!o?.capabilities?.reader,u=c?o.id:``,d=l&&s===`all`?o.id:``;document.body&&(u?document.body.dataset.shSkin!==u&&(document.body.dataset.shSkin=u):`shSkin`in document.body.dataset&&delete document.body.dataset.shSkin,d?document.body.dataset.rdSkin!==d&&(document.body.dataset.rdSkin=d):`rdSkin`in document.body.dataset&&delete document.body.dataset.rdSkin);let f=c9(o,ir(o.id));if(c){let e=typeof o.resolveTokens==`function`?o.resolveTokens(f.options,f.variant):null;Ej(o.id,e,f),tM(o,f.options,f)}else Ej(``,null),tM(o,f.options,f);wr(),bj(o.id,f.options),xj({phase:`sync`,skinId:o.id,variantId:f.variant?.id||``,scope:s,nativeSwitched:!1});let p=rM(o,{forceReload:n,cacheBust:r}),m=t?xA({skin:o.id,skinScope:s,userAction:!0,prevNativeTheme:i}).catch(()=>({switched:!1,targetName:``})):Promise.resolve({switched:!1,targetName:``});return Promise.all([p.catch(()=>{}),m]).then(([,t])=>{let n=!!t?.switched;xj({phase:`ready`,skinId:o.id,scope:s,nativeSwitched:n}),e?.()})}var cM=`st-qr-autohide-style`,lM=`custom-style`,uM=`[btu-rev:`,dM=`/* BetterTavern UI · 自动隐藏快速回复栏 */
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
}`,fM=!1,pM=!1,mM=null,hM=null,gM=null;function _M(e){return(e?.textContent||``).includes(uM)}function vM(){document.getElementById(cM)?.remove()}function yM(){if(!pM){pM=!0;try{if(!fM){vM();return}let e=document.head;if(!e)return;let t=document.getElementById(lM);if(bM(t),_M(t)){vM();return}let n=document.getElementById(cM);n?n.textContent!==dM&&(n.textContent=dM):(n=document.createElement(`style`),n.id=cM,n.dataset.stModernUi=`qr-autohide`,n.textContent=dM),t&&t.parentNode===e?t.nextElementSibling!==n&&t.insertAdjacentElement(`afterend`,n):(n.parentNode!==e||e.lastElementChild!==n)&&e.appendChild(n)}finally{pM=!1}}}function bM(e){e!==gM&&(hM?.disconnect(),gM=hM=null,fM&&e&&typeof MutationObserver==`function`&&(gM=e,(hM=new MutationObserver(()=>{fM&&!pM&&yM()})).observe(e,{childList:!0,characterData:!0,subtree:!0})))}function xM(){!mM&&document.head&&typeof MutationObserver==`function`&&(mM=new MutationObserver(e=>{if(!fM||pM)return;let t=!1;for(let n of e){for(let e of[...n.addedNodes,...n.removedNodes])if(e instanceof Element&&e.id!==cM&&(e.id===lM||e.tagName===`STYLE`||e.tagName===`LINK`)){t=!0;break}if(t)break}t&&yM()})).observe(document.head,{childList:!0})}function SM(){mM?.disconnect(),mM=null,hM?.disconnect(),gM=hM=null}function CM(e){let t=!!e;fM=t,document.body?.classList.toggle(`st-qr-autohide`,t),t?(xM(),yM()):(SM(),vM())}function wM(){fM=!1,SM(),vM(),document.body?.classList.remove(`st-qr-autohide`)}var TM=`__btuNav`,EM=`__btuBackGuard`,eN=2e3,tN=350,nN=50,rN=[`pointerdown`,`pointerup`,`touchend`,`click`,`keydown`],iN=[[`dialogue_popup`,`dialogue_popup_cancel`],[`dialogue_popup`,`dialogue_popup_ok`],[`select_chat_popup`,`select_chat_cross`],[`character_popup`,`character_cross`],[`dialogue_del_mes_cancel`,`dialogue_del_mes_cancel`],[`logprobsViewer`,`logprobsViewerClose`]],aN=[`dialogue_popup`,`select_chat_popup`,`character_popup`,`dialogue_del_mes_cancel`,`logprobsViewer`];function oN(e){return!!e&&typeof e==`object`&&!Array.isArray(e)}function sN(e,t=0){if(t>6||!e||typeof e!=`object`)return e;if(e instanceof Date)return new Date(e.getTime());if(Array.isArray(e))return e.map(e=>sN(e,t+1));let n={};for(let r of Object.keys(e))n[r]=sN(e[r],t+1);return n}function cN(e,t,n=0){if(Object.is(e,t))return!0;if(n>6||!e||!t||typeof e!=`object`||typeof t!=`object`)return!1;if(e instanceof Date||t instanceof Date)return e instanceof Date&&t instanceof Date&&Object.is(e.getTime(),t.getTime());if(Array.isArray(e)!==Array.isArray(t))return!1;if(Array.isArray(e)){if(e.length!==t.length)return!1;for(let r=0;r<e.length;r+=1)if(!cN(e[r],t[r],n+1))return!1;return!0}let r=Object.keys(e),i=Object.keys(t);if(r.length!==i.length)return!1;for(let i of r)if(!Object.prototype.hasOwnProperty.call(t,i)||!cN(e[i],t[i],n+1))return!1;return!0}function lN(e){if(!oN(e))return{};let t={};for(let n of Object.keys(e))n!==TM&&n!==EM&&(t[n]=sN(e[n]));return t}function uN(e,t){let n=Object.keys(t);if(e==null)return n.length===0;if(!oN(e))return!1;let r=0;for(let n of Object.keys(e))if(n!==TM&&n!==EM&&(r+=1,!Object.prototype.hasOwnProperty.call(t,n)||!cN(e[n],t[n])))return!1;return r===n.length}function dN(e,t){return{...sN(e),[TM]:t}}function fN(e,t){if(!oN(e))return null;let n=e[TM];return!oN(n)||n.sid!==t?null:n}function pN(e,t=globalThis){if(!e||typeof e.getClientRects!=`function`||e.getClientRects().length===0)return!1;try{return t.getComputedStyle(e).visibility!==`hidden`}catch{return!0}}function mN(e=globalThis){let t=Number(e?.innerWidth??0),n=Number(e?.navigator?.maxTouchPoints??0);if(t>0&&t<=900||n>0)return!0;try{if(e?.matchMedia?.(`(pointer: coarse)`)?.matches||e?.matchMedia?.(`(any-pointer: coarse)`)?.matches)return!0}catch{}return!1}function hN(e=globalThis){let t=e?.navigator?.userActivation;return!t||t.isActive!==!1}function gN(e={}){let t=e.win??globalThis,n=e.doc??globalThis.document,r=e.isBooted??(()=>!0),i=e.isTauriTavern??(()=>!1),a=e.isShelfOpen??(()=>!1),o=e.openShelf??(()=>{}),s=e.handleChromeBack??(()=>!1),c=e.handleReaderToolsBack??(()=>!1),l=e.handleOnboardingBack??(()=>!1),u=e.handleUpdaterModalBack??(()=>!1),d=e.handleNotificationCenterBack??(()=>!1),f=e.isImporterOpen??(()=>!1),p=e.closeImporter??(()=>{}),m=e.handleExtensionsManagerBack??(()=>!1),h=e.handleShelfModalBack??(()=>!1),g=e.handleWorkspaceBack??(()=>!1),_=e.closeThirdPartyNativeDrawers??(()=>!1),v=e.handleShelfBack??(()=>!1),y=e.notifyExitHint??(e=>{try{t.toastr?.info?.(e,``,{timeOut:1800})}catch{}}),b={installed:!1,sid:``,initialForeignSnapshot:{},baseStamped:!1,baseForeignSnapshot:{},baseHistoryLength:0,guardArmed:!1,guardGen:0,guardHistoryLength:0,origTauriBack:null,hasTauriBackHook:!1,popstateHandler:null,interactionHandler:null,pendingTauriHistoryBack:!1,pendingTauriBackTimer:0,lastExitBackAt:0};function x(){try{return t.history?.state??null}catch{return null}}function S(){try{return Number(t.history?.length??0)}catch{return 0}}function C(e,t){let n=fN(e,b.sid);return!n||n.role!==t?!1:uN(e,b.baseForeignSnapshot)}function w(){if(b.baseStamped)return!0;if(typeof t.history?.replaceState!=`function`)return!1;let e=lN(x());try{return t.history.replaceState(dN(e,{sid:b.sid,role:`base`,gen:0}),``),b.baseStamped=!0,b.baseForeignSnapshot=e,b.baseHistoryLength=S(),!0}catch{return!1}}function T(){if(typeof t.history?.pushState!=`function`||!b.baseStamped&&!w()||!C(x(),`base`))return!1;try{let e=b.guardGen+1;return t.history.pushState(dN(b.baseForeignSnapshot,{sid:b.sid,role:`guard`,gen:e}),``),b.guardGen=e,b.guardArmed=!0,b.guardHistoryLength=S(),!0}catch{return!1}}function E(){b.pendingTauriBackTimer&&(t.clearTimeout?.(b.pendingTauriBackTimer),b.pendingTauriBackTimer=0),b.pendingTauriHistoryBack=!1}function D(){if(typeof t.history?.back!=`function`)return!1;let e=S();if(e<=1)return!1;let n=x();if(b.guardArmed)return!(C(n,`guard`)||C(n,`base`));if(b.baseStamped){if(C(n,`base`)||C(n,`guard`))return!1;if(e>b.baseHistoryLength||fN(n,b.sid)?.role===`base`&&e>=nN)return!0}return!1}function ee(){if(!n?.querySelectorAll)return[];let e=[];try{e=Array.from(n.querySelectorAll(`dialog[open]:modal:not([closing])`))}catch{e=Array.from(n.querySelectorAll(`dialog.popup[open]:not([closing])`))}return e.filter(e=>pN(e,t))}function O(){return n?.querySelectorAll?Array.from(n.querySelectorAll(`dialog[open]:not([closing])`)).filter(e=>pN(e,t)):[]}function k(e){if(!e)return!1;let t=e.querySelector?.(`.popup-button-close`);return t&&typeof t.click==`function`?(t.click(),!0):typeof e.close==`function`&&(e.close(),!0)}function te(){if(!n?.getElementById)return!1;for(let[e,r]of iN){let i=n.getElementById(e),a=n.getElementById(r);if(pN(i,t)&&a&&typeof a.click==`function`)return a.click(),!0}return!1}function ne(){if(!n?.querySelectorAll)return!1;let e=n.querySelectorAll(`#movingDivs .floating_panel_close`);for(let n of e)if(pN(n,t))return!0;let r=n.querySelectorAll(`.openDrawer:not(.pinnedOpen)`);for(let e of r)if(!e.closest?.(`#st-workspace`)&&pN(e,t))return!0;return pN(n.getElementById?.(`options`),t)||pN(n.getElementById?.(`extensionsMenu`),t)||n.querySelector?.(`.extraMesButtons.visible`)?!0:Array.from(n.querySelectorAll(`.actionButtonsModal`)).some(e=>pN(e,t))}function re(){if(!n)return!1;let e=Array.from(n.querySelectorAll?.(`#movingDivs .floating_panel_close`)??[]);for(let n=e.length-1;n>=0;--n)if(pN(e[n],t))return e[n].click(),!0;return n.documentElement&&typeof t.MouseEvent==`function`&&(n.documentElement.dispatchEvent(new t.MouseEvent(`mousedown`,{bubbles:!0})),n.documentElement.dispatchEvent(new t.MouseEvent(`click`,{bubbles:!0}))),!0}function ie({fromTauriBridge:e=!1,skipForeignHistory:i=!1}={}){if(!r())return!1;let x=ee();if(x.length>0){let t=x[x.length-1],n=O();return e&&typeof b.origTauriBack==`function`&&n.length>0&&n[n.length-1]===t?!!b.origTauriBack():k(t)}if(n?.getElementById&&aN.some(e=>pN(n.getElementById(e),t)))return te();if(e&&!i&&D()){E(),b.pendingTauriHistoryBack=!0,typeof t.setTimeout==`function`&&(b.pendingTauriBackTimer=t.setTimeout(()=>{b.pendingTauriBackTimer=0,b.pendingTauriHistoryBack=!1},tN));try{return t.history.back(),!0}catch{E()}}if(c()||s()||l()||u()||d())return!0;if(f())return p(),!0;if(m()||h()||g()||_())return!0;let S=O();if(S.length>0)return k(S[S.length-1]);if(!a())return ne()?typeof b.origTauriBack==`function`?!!b.origTauriBack():re():(o(),!0);if(v())return!0;if(e){let e=Date.now();return e-b.lastExitBackAt<eN?(b.lastExitBackAt=0,!1):(b.lastExitBackAt=e,y(`再按一次返回退出应用`),!0)}return!1}function ae(e){b.installed&&r()&&e?.isTrusted&&(b.guardArmed||mN(t)&&hN(t)&&(b.baseStamped||uN(x(),b.initialForeignSnapshot)&&w())&&C(x(),`base`)&&(b.lastExitBackAt=0,T()))}function A(){if(!b.installed||!r())return;let e=x(),n=b.pendingTauriHistoryBack?(E(),!0):!1;if(C(e,`guard`))b.guardArmed=!0;else if(C(e,`base`)&&(b.guardArmed||n)){if(b.guardArmed=!1,n)ie({fromTauriBridge:!0,skipForeignHistory:!0});else if(ie({fromTauriBridge:!1}))hN(t)&&T();else if(i())hN(t)&&T();else if(mN(t)){let e=Date.now();e-b.lastExitBackAt>=eN?(b.lastExitBackAt=e,y(`再滑动一次返回离开页面`)):b.lastExitBackAt=0}}}return{install:function(){if(!b.installed){b.installed=!0,b.sid=`btu-${typeof globalThis.crypto?.randomUUID==`function`?globalThis.crypto.randomUUID():`${Date.now().toString(36)}-${Math.random().toString(36).slice(2,10)}`}`,b.initialForeignSnapshot=lN(x()),b.baseStamped=!1,b.baseForeignSnapshot={},b.baseHistoryLength=0,b.guardArmed=!1,b.guardGen=0,b.guardHistoryLength=0,b.lastExitBackAt=0,E(),(i()||typeof t.__TAURITAVERN_HANDLE_BACK__==`function`)&&(b.origTauriBack=typeof t.__TAURITAVERN_HANDLE_BACK__==`function`?t.__TAURITAVERN_HANDLE_BACK__:null,b.hasTauriBackHook=!0,t.__TAURITAVERN_HANDLE_BACK__=()=>ie({fromTauriBridge:!0})),mN(t)&&(w(),hN(t)&&T()),b.interactionHandler=ae;for(let e of rN)t.addEventListener?.(e,b.interactionHandler,{capture:!0,passive:!0});b.popstateHandler=A,t.addEventListener?.(`popstate`,b.popstateHandler)}},uninstall:function(){if(b.installed){if(b.installed=!1,E(),b.hasTauriBackHook){if(typeof b.origTauriBack==`function`)t.__TAURITAVERN_HANDLE_BACK__=b.origTauriBack;else try{delete t.__TAURITAVERN_HANDLE_BACK__}catch{t.__TAURITAVERN_HANDLE_BACK__=void 0}b.origTauriBack=null,b.hasTauriBackHook=!1}if(b.interactionHandler){for(let e of rN)t.removeEventListener?.(e,b.interactionHandler,{capture:!0});b.interactionHandler=null}b.popstateHandler&&(t.removeEventListener?.(`popstate`,b.popstateHandler),b.popstateHandler=null),b.sid=``,b.initialForeignSnapshot={},b.baseStamped=!1,b.baseForeignSnapshot={},b.baseHistoryLength=0,b.guardArmed=!1,b.guardGen=0,b.guardHistoryLength=0,b.lastExitBackAt=0}},handleBackNavigation:ie,hasForeignHistoryEntryOnTop:D,getStatus:()=>({installed:b.installed,sid:b.sid,baseStamped:b.baseStamped,guardArmed:b.guardArmed,guardGen:b.guardGen,guardHistoryLength:b.guardHistoryLength,baseHistoryLength:b.baseHistoryLength,pendingTauriHistoryBack:b.pendingTauriHistoryBack})}}var _N=`1.0101.3`,vN=`1.0101.3+mycnejpf`,yN=import.meta.url,bN=yN.lastIndexOf(`/dist/`),xN=bN>=0,SN=new URL(xN?yN.slice(0,bN+1):`./`,yN);(function({distRootUrl:e,buildId:t,isDist:n}={}){e&&(cl=e instanceof URL?e:new URL(String(e))),t!==void 0&&(ll=String(t||`0`)),typeof n==`boolean`&&(ul=n),dl=ll})({distRootUrl:xN?new URL(`dist/`,SN):SN,buildId:vN,isDist:xN});var $={booted:!1,bootVeilStyle:null,boundEvents:[],welcomeObserver:null,backNav:null,updateCheckTimer:0,onboardingTimer:0,skinSettleTimer:0,unsubSkinApplied:null,unsubFastBlurPrefs:null};function CN(...e){console.log(`%c[BetterTavern UI]`,`color:#4f8cff;font-weight:600`,...e)}function wN(){try{return globalThis.SillyTavern?.getContext?.()??null}catch{return null}}function TN(){if($.bootVeilStyle)return;let e=iM(M()),t=document.createElement(`style`);t.dataset.stModernUi=`boot-veil`,t.textContent=`
        html, body { background-color: ${e} !important; }
        #sheld, #top-settings-holder, #top-bar { visibility: hidden !important; opacity: 0 !important; }
    `,document.head.appendChild(t),$.bootVeilStyle=t}function EN(){$.bootVeilStyle?.remove(),$.bootVeilStyle=null}async function eP({forceBust:e=!1}={}){await vl({forceBust:e})}function tP({resetLazyCss:e=!0}={}){EN(),bl({resetLazyCss:e})}function nP(){$.backNav?.uninstall(),$.backNav=gN({isBooted:()=>$.booted,isTauriTavern:h,isShelfOpen:Z,openShelf:cD,handleChromeBack:u6,handleReaderToolsBack:tp,handleOnboardingBack:wf,handleUpdaterModalBack:hx,handleNotificationCenterBack:yg,isImporterOpen:xu,closeImporter:bu,handleExtensionsManagerBack:gf,handleShelfModalBack:pD,handleWorkspaceBack:Ed,closeThirdPartyNativeDrawers:T3,handleShelfBack:mD}),$.backNav.install()}function rP(){$.backNav?.uninstall(),$.backNav=null}function iP(){if(!$.booted||Z()||q.enteringRead||so>0)return;let e=document.getElementById(`chat`);if(!e||!e.querySelector(`:scope > .welcomePanel`))return;let t=wN();t&&t.characterId===void 0&&!t.groupId&&cD({skipCloseChat:!0})}function aP(){$.welcomeObserver?.disconnect(),$.welcomeObserver=null;let e=document.getElementById(`chat`);if(!e||typeof MutationObserver!=`function`)return;let t=new MutationObserver(()=>{iP()});t.observe(e,{childList:!0}),$.welcomeObserver=t}function oP(){$.welcomeObserver?.disconnect(),$.welcomeObserver=null}var sP=[`CHARACTER_PAGE_LOADED`,`CHARACTER_EDITED`,`CHARACTER_RENAMED`,`CHARACTER_DELETED`,`GROUP_UPDATED`],cP=[`MESSAGE_SENT`,`MESSAGE_RECEIVED`,`MESSAGE_EDITED`,`MESSAGE_DELETED`,`MESSAGE_SWIPED`];function lP(e){let t=e?.eventSource,n=e?.eventTypes;if(!t||!n)return;let r=!1,i=()=>{r||(r=!0,queueMicrotask(()=>{r=!1,dD()}))};for(let e of sP){let r=n[e];r&&(t.on(r,i),$.boundEvents.push([t,r,i]))}let a=()=>{_6(),Z()||(ca(),Ef(),window.setTimeout(iP,160)),eu(),i()};n.CHAT_CHANGED&&(t.on(n.CHAT_CHANGED,a),$.boundEvents.push([t,n.CHAT_CHANGED,a]));let o=()=>{er(),oo(wN()),sM(),ej().then(e=>e?!0:SA()).then(e=>{e&&(ti(),hb())}),d4({refreshPalette:!0}),i(),be(),cf(),window.setTimeout(()=>{d4({refreshPalette:!0}),eu()},220),window.setTimeout(()=>void uD(),400)};n.APP_READY&&(t.on(n.APP_READY,o),$.boundEvents.push([t,n.APP_READY,o])),n.EXTENSION_SETTINGS_LOADED&&(t.on(n.EXTENSION_SETTINGS_LOADED,o),$.boundEvents.push([t,n.EXTENSION_SETTINGS_LOADED,o]));let s=()=>{Z()||ca()};for(let e of cP){let r=n[e];r&&(t.on(r,s),$.boundEvents.push([t,r,s]))}let c=()=>{er(),oo(wN()),sM(),eu(),i(),be(),cf()};n.SETTINGS_UPDATED&&(t.on(n.SETTINGS_UPDATED,c),$.boundEvents.push([t,n.SETTINGS_UPDATED,c]));let l=()=>{cf()};n.WORLDINFO_SETTINGS_UPDATED&&(t.on(n.WORLDINFO_SETTINGS_UPDATED,l),$.boundEvents.push([t,n.WORLDINFO_SETTINGS_UPDATED,l]));let u=(e,t)=>{{let n=e,r=t;nf?.handleExternalWorldInfoUpdated?.(n,r)}};n.WORLDINFO_UPDATED&&(t.on(n.WORLDINFO_UPDATED,u),$.boundEvents.push([t,n.WORLDINFO_UPDATED,u]))}function uP(){for(let[e,t,n]of $.boundEvents)try{e.removeListener?.(t,n)}catch{}$.boundEvents=[]}function dP(e=28){let t=wN();t?.characters?.length?(oo(t),ti(),dD()):e<=0?dD():window.setTimeout(()=>dP(e-1),250)}function fP(){let e=(t=20)=>{let n=document.getElementById(`extensions_settings`);if(!n){t>0&&window.setTimeout(()=>e(t-1),250);return}if(n.querySelector(`.st-modern-card`))return;let r=document.createElement(`div`);r.className=`st-modern-card`,r.innerHTML=`
            <div class="st-modern-card-head">
                <span class="st-modern-card-title">BetterTavern UI</span>
                <span class="st-modern-card-ver">v${_N}</span>
            </div>
            <p class="st-modern-card-desc">现代角色卡书架与沉浸式阅读界面，内置世界书管理与批量导入。</p>
            <div class="st-modern-card-actions">
                <div class="menu_button st-modern-open">回到书架</div>
                <div class="menu_button st-modern-import">批量导入</div>
                <div class="menu_button st-modern-reload">重载样式</div>
            </div>`,r.querySelector(`.st-modern-open`)?.addEventListener(`click`,()=>{Td(),cD()}),r.querySelector(`.st-modern-import`)?.addEventListener(`click`,()=>void yu()),r.querySelector(`.st-modern-reload`)?.addEventListener(`click`,async()=>{EN(),aM(),await xl(),await sM({forceReloadCss:!0,cacheBust:Date.now().toString(36)}),CN(`样式已重载`)}),n.prepend(r),w8().then(e=>{let t=r.querySelector(`.st-modern-card-ver`);t&&e?.version&&(t.textContent=`v${e.version}`)})};e()}async function pP(){if(!$.booted&&($.booted=!0,pl+=1,window.self===window.top))try{TN(),await eP(),document.documentElement.classList.add(`st-modern-root`),document.body.classList.add(`st-modern`,`st-shelf-open`),er(),Eg();let e=e=>{El({enabled:!!e?.experimentalFastBlur,radius:e?.fastBlurStrength}),CM(!!e?.readQrAutoHide);let t=e?.fxLevel||`dynamic`;document.body&&document.body.dataset.fxLevel!==t&&oM(e?.skin)};$.unsubFastBlurPrefs?.(),$.unsubFastBlurPrefs=cr(e),e(M()),$.unsubSkinApplied?.(),$.unsubSkinApplied=Sj(e=>{e?.phase===`ready`?(ei(),hb(),d4({refreshPalette:!0}),eu(),(e.nativeSwitched||e.skinId===`theme`)&&(clearTimeout($.skinSettleTimer),$.skinSettleTimer=window.setTimeout(()=>{$.skinSettleTimer=0,ei(),hb(),d4({refreshPalette:!0}),eu()},160))):(ti(),hb(),d4(),eu())}),wA({onExternalThemeChange:()=>{sM({syncNative:!1})}}),await sM({cacheBust:vN}),ej().then(e=>e?!0:SA()).then(e=>{e&&(ti(),hb())}),ei();let t=wN();Cd({onStateChange:e=>w3(e),onMountWorldInfo:(e,t)=>{of(e,{...t,onOpenBatchImport:()=>void yu(),onBindEmbeddedWorlds:()=>void vE({scope:`all`,onDone:()=>void cf()}),onOpenCharDetail:e=>void nd(e,{tab:`chats`})})},onUnmountWorldInfo:()=>sf(),getQuickTools:()=>T4(),triggerQuickTool:(e,t,n)=>E4(e,t,n)}),bb({onShelfHome:({closedWorkspace:e})=>{e||fD()},onOpenShelf:()=>void cD(),onCharDetail:()=>void rd({tab:`chats`}),onOpenReaderNotes:e=>void ep(e),onOpenExtensionsManager:e=>void hf(e)}),vk({onChange:()=>np()}),vu({onImported:()=>{dD(),cf()}}),vD({onSkinCycle:()=>{sM({syncNative:!0})},onOpenWorldInfo:e=>void wd(`worldinfo`,{forceOpen:!0,bookName:e}),onOpenBatchImport:e=>void yu(e),onOpenNativeChars:()=>void wd(`rightNavHolder`,{forceOpen:!0})}),bj(),EN(),d4({refreshPalette:!0}),nP(),aP(),xa(),lP(t),fP(),dP(),op(),Ef().then(()=>bk()),window.setTimeout(()=>void uD(),450),clearTimeout($.updateCheckTimer),$.updateCheckTimer=window.setTimeout(()=>void ix(),2400),clearTimeout($.onboardingTimer),M().onboardingDone||($.onboardingTimer=window.setTimeout(()=>{$.onboardingTimer=0,$.booted&&!M().onboardingDone&&Cf()},900)),CN(`已挂载 ·`,vN,`· 角色数`,t?.characters?.length??0)}catch(e){console.error(`[BetterTavern UI] 挂载失败:`,e);try{sp()}catch{}try{yD()}catch{}try{yk()}catch{}try{Sb()}catch{}try{e_()}catch{}tP(),EN(),clearTimeout($.skinSettleTimer),$.skinSettleTimer=0,$.unsubFastBlurPrefs?.(),$.unsubFastBlurPrefs=null,$.unsubSkinApplied?.(),$.unsubSkinApplied=null,TA(),wM(),aM(),rP(),oP(),document.documentElement.classList.remove(`st-modern-root`),document.body.classList.remove(`st-modern`,`st-shelf-open`,`st-shelf-exiting`,`st-ws-open`,`st-modal-open`,`st-skin-popup`,`st-vgrid-scrolling`,`st-qr-autohide`),$.booted=!1}}function mP(){clearTimeout($.updateCheckTimer),$.updateCheckTimer=0,clearTimeout($.onboardingTimer),$.onboardingTimer=0,clearTimeout($.skinSettleTimer),$.skinSettleTimer=0,Sa(),rP(),oP(),uP(),clearTimeout(h8),h8=0,f8=d8=!1,u8?.remove(),u8=null,e_(),yD(),yk(),sp(),Sb(),document.documentElement.classList.remove(`st-modern-root`),document.body.classList.remove(`st-modern`,`st-shelf-open`,`st-shelf-exiting`,`st-ws-open`,`st-read-compact`,`st-modal-open`,`st-skin-popup`,`st-fast-blur`,`st-vgrid-scrolling`,`st-qr-autohide`),$.unsubFastBlurPrefs?.(),$.unsubFastBlurPrefs=null,$.unsubSkinApplied?.(),$.unsubSkinApplied=null,TA(),wM(),aM(),Er(),delete document.body.dataset.stThemeTone,document.querySelector(`.st-modern-card`)?.remove(),tP(),$.booted=!1,CN(`已卸载`)}async function hP(){await pP()}async function gP(){await pP()}async function _P(){mP()}async function vP(){mP()}var yP={version:vN,isDevBuild:!1,ctx:wN,openShelf:cD,openBatchLoreModal:vE,closeShelf:lD,openWorkspace:wd,closeWorkspace:Td,openImporter:yu,openExtensionsManager:hf,openNotificationCenter:_g,openReaderNotes:ep,syncReadingAnchors:hb,checkForUpdate:ix,openUpdateModal:px,registerSkin:E7,unregisterSkin:e9,themes:{registerSkin:E7,unregisterSkin:e9,getAllSkins:t9,getSkinById:n9,applySkin:sM},blur:{isEnabled:function(){return!!Sl?.isFastBlurEnabled?.()},getRadius:()=>tu(M().fastBlurStrength),setEnabled(e){rr(`experimentalFastBlur`,!!e)},setRadius(e){rr(`fastBlurStrength`,wl(e))},refresh:eu,getBlurredWallpaperUrl:function(){return Sl?.getBlurredWallpaperUrl?.()??``},blurImage:async function(e,t={}){let n=await Tl();if(!n)throw Error(`快速模糊模块加载失败`);return n.blurImage(e,t)}},async reloadStyles(){EN(),aM(),await xl(),await sM({forceReloadCss:!0,cacheBust:Date.now().toString(36)}),CN(`样式已重载`)}};window.betterTavernUI=yP,window.stModernUI=yP,document.readyState===`loading`?document.addEventListener(`DOMContentLoaded`,()=>pP(),{once:!0}):pP();export{gc as $,Ce as $t,fp as A,M as At,Cs as B,wt as Bt,w5 as C,h as Cn,ma as Ct,x8 as D,S as Dn,Tr as Dt,b8 as E,k as En,fa as Et,lf as F,or as Ft,oc as G,an as Gt,xc as H,Et as Ht,wl as I,rr as It,ic as J,it as Jt,hc as K,rn as Kt,Cf as L,xt as Lt,_g as M,cr as Mt,Tm as N,ar as Nt,px as O,a as On,wr as Ot,df as P,sr as Pt,_c as Q,we as Qt,El as R,bt as Rt,a9 as S,f as Sn,ha as St,ix as T,p as Tn,pa as Tt,Tc as U,Ct as Ut,Ss as V,yt as Vt,ac as W,St as Wt,fc as X,Ee as Xt,uc as Y,st as Yt,vc as Z,rt as Zt,pk as _,m as _n,xs as _t,ok as a,hP as activate,ct as an,Eo as at,t9 as b,C as bn,_a as bt,nk as c,ot as cn,es as ct,tk as d,_ as dn,uo as dt,Se as en,dc as et,ck as f,b as fn,_s as ft,hk as g,T as gn,ys as gt,ik as h,x as hn,rs as ht,bD as i,at as in,co as it,wm as j,ir as jt,pp as k,fn as kt,ak as l,nt as ln,xo as lt,sk as m,c as mn,ps as mt,oM as n,xe as nn,lc as nt,dk as o,tt as on,vP as onClean,_P as onDisable,gP as onEnable,Co as ot,_k as p,O as pn,fs as pt,cc as q,se as qt,EA as r,lt as rn,ns as rt,SO as s,ut as sn,ls as st,sM as t,oe as tn,Ec as tt,ek as u,y as un,ts as ut,rk as v,E as vn,Si as vt,E5 as w,te as wn,da as wt,n9 as x,d as xn,ga as xt,f9 as y,l as yn,va as yt,uf as z,Tt as zt};