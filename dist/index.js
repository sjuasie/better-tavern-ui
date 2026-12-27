const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./chunks/gl-stage.BMkMQ2wN.js","./chunks/fast-blur.BjAyr-D7.js"])))=>i.map(i=>d[i]);
var e=function(e,t){return new URL(e,t).href},t={},n={},r=function(e){return e.pathname.endsWith(`.css`)},i=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},a=function(a,o,s){let c=Promise.resolve();if(o&&o.length>0){let a,l=document.querySelector(`meta[property=csp-nonce]`),u=l?.nonce||l?.getAttribute(`nonce`);c=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(o.map(o=>{var c;o=e(o,s);let l=(c=o,import.meta.resolve?new URL(import.meta.resolve(c)):new URL(c,import.meta.url)),d=r(l);return i(t,l.href,()=>{if(a===void 0){a={all:new Set,styles:new Set};let e=document.getElementsByTagName(`link`);for(let t=e.length-1;t>=0;t--){let n=e[t];a.all.add(n.href),n.rel===`stylesheet`&&a.styles.add(n.href)}}let e=d?a.styles:a.all,t=d?n[l.href]:void 0;if(!t&&e.has(l.href))return;let r=document.createElement(`link`);if(r.rel=d?`stylesheet`:`modulepreload`,d||(r.as=`script`),r.crossOrigin=``,r.href=l.href,u&&r.setAttribute(`nonce`,u),t&&delete n[l.href],t?.isConnected?t.replaceWith(r):document.head.appendChild(r),d)return new Promise((e,t)=>{let i=a=>{r.removeEventListener(`load`,i),r.removeEventListener(`error`,i),a.type===`error`?(n[l.href]=r,t(Error(`Unable to preload CSS for ${l}`))):e(a)};r.addEventListener(`load`,i),r.addEventListener(`error`,i)})})}).filter(e=>e!==void 0))}function l(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return c.then(e=>{for(let t of e||[])t.status===`rejected`&&l(t.reason);return a().catch(l)})},o={"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`},s=`http://www.w3.org/1999/xhtml`;function c(e){return String(e??``).replace(/[&<>"']/g,e=>o[e])}function l(e){return typeof e==`object`&&!!e&&typeof e.nodeType==`number`}function u(e){return typeof e==`object`&&!!e&&e.nodeType===1}function d(e){return u(e)&&(e.namespaceURI===s||!e.namespaceURI)}function f(e,t){return d(e)&&e.tagName?.toUpperCase()===t}function p(e){let t=Number(e);if(!Number.isFinite(t)||t<=0)return``;let n=Date.now()-t;if(n<0)return``;let r=Math.floor(n/6e4);if(r<1)return`刚刚`;if(r<60)return`${r} 分钟前`;let i=Math.floor(r/60);if(i<24)return`${i} 小时前`;let a=Math.floor(i/24);if(a<30)return`${a} 天前`;let o=Math.floor(a/30);return o<12?`${o} 个月前`:`${Math.floor(o/12)} 年前`}function m(){try{return globalThis.SillyTavern?.getContext?.()??null}catch{return null}}function h(){return!!(globalThis.__TAURITAVERN__||globalThis.__TAURITAVERN_MAIN_READY__||globalThis.__TAURITAVERN_PANEL_RUNTIME__||document.getElementById(`tauritavern_settings_button`))}function g(e){if(!e?.avatar)return``;try{let t=m();if(typeof t?.getThumbnailUrl==`function`)return t.getThumbnailUrl(`avatar`,e.avatar)}catch{}return`/thumbnail?type=avatar&file=${encodeURIComponent(e.avatar)}`}var _=new Intl.Collator(`zh`);function v(e){return e?.fav===!0||e?.fav===`true`}function y(e=m()){let t=new Map,n=Array.isArray(e?.tags)?e.tags:[];for(let e=0;e<n.length;e++){let r=n[e];r?.id&&r?.name&&t.set(r.id,r)}return t}function b(e,t=m(),n=null){if(!e?.avatar)return[];let r=n instanceof Map?n:y(t),i=t?.tagMap?.[e.avatar];if(!Array.isArray(i)||i.length===0)return[];let a=[],o=i.length>1?new Set:null;for(let e=0;e<i.length;e++){let t=i[e];if(o){if(o.has(t))continue;o.add(t)}let n=r.get(t);n?.name&&a.push({id:n.id,name:n.name,color:n.color||``})}return a}function x(e){if(!e)return[];let t=Array.isArray(e.data?.tags)?e.data.tags:Array.isArray(e.tags)?e.tags:typeof e.data?.tags==`string`?e.data.tags.split(`,`):typeof e.tags==`string`?e.tags.split(`,`):[],n=[],r=new Set;for(let e of t){let t=String(e??``).trim(),i=t.toLowerCase();t&&!r.has(i)&&i!==`root`&&i!==`tavern`&&(r.add(i),n.push(t))}return n}function S(e){if(e==null||e===``)return 999999;let t=Number(e);return Number.isFinite(t)?t:999999}function C(e,t=m(),n=null){let r=new Map,i=new Map,a=Array.isArray(t?.tags)?t.tags:[];for(let e=0;e<a.length;e++){let t=a[e];t?.name&&(t.id&&r.set(t.id,t),i.has(t.name)||i.set(t.name,{id:t.id,name:t.name,color:t.color||``,count:0,sortOrder:S(t.sort_order)}))}if(n instanceof Map)for(let[e,t]of n)r.has(e)||r.set(e,t);let o=Array.isArray(e)?e:[],s=t?.tagMap;if(s&&typeof s==`object`)for(let e=0;e<o.length;e++){let t=o[e];if(!t?.avatar)continue;let n=s[t.avatar];if(!Array.isArray(n)||n.length===0)continue;let a=n.length>1?new Set:null;for(let e=0;e<n.length;e++){let t=n[e];if(a){if(a.has(t))continue;a.add(t)}let o=r.get(t);if(!o?.name)continue;let s=i.get(o.name);s?(s.count+=1,!s.color&&o.color&&(s.color=o.color)):i.set(o.name,{id:o.id,name:o.name,color:o.color||``,count:1,sortOrder:999999})}}return[...i.values()].sort((e,t)=>e.sortOrder-t.sortOrder||t.count-e.count||_.compare(e.name,t.name))}async function ee(e,{deleteChats:t=!1,onProgress:n}={}){let r=[...new Set((Array.isArray(e)?e:[]).filter(Boolean))];if(r.length===0)return{deleted:[],failed:[]};let i=m();if(!i)throw Error(`酒馆尚未就绪，请刷新后重试`);let o=Array.isArray(i.characters)?i.characters:[],s=new Map;for(let e=0;e<o.length;e++){let t=o[e];t?.avatar&&s.set(t.avatar,{ch:t,idx:e})}let c=i.characterId!==void 0&&i.characterId!==null?Number(i.characterId):-1,l=Number.isInteger(c)&&c>=0?o[c]?.avatar:null;if(l&&r.includes(l))try{let e=await a(()=>import(`/script.js`),[],import.meta.url);typeof e.closeCurrentChat==`function`&&await e.closeCurrentChat()}catch(e){console.warn(`[BetterTavern UI] 删卡前静默关闭当前对话失败:`,e)}let u=typeof i.getRequestHeaders==`function`?i.getRequestHeaders():{"Content-Type":`application/json`},d=[],f=[];for(let e=0;e<r.length;e++){let a=r[e],o=s.get(a)??{ch:{avatar:a,name:a},idx:-1};n?.(e,r.length,o.ch);try{let e=await fetch(`/api/characters/delete`,{method:`POST`,headers:u,body:JSON.stringify({avatar_url:a,delete_chats:!!t}),cache:`no-cache`});if(!e.ok){f.push({avatar:a,error:`请求失败（${e.status}）`});continue}d.push(a),i.tagMap&&Object.hasOwn(i.tagMap,a)&&delete i.tagMap[a];try{localStorage.removeItem(`AlertWI_${a}`),localStorage.removeItem(`AlertRegex_${a}`),localStorage.removeItem(`mediaWarningShown:${a}`)}catch{}if(i.eventSource?.emit&&i.eventTypes?.CHARACTER_DELETED)try{await i.eventSource.emit(i.eventTypes.CHARACTER_DELETED,{id:o.idx,character:o.ch})}catch{}}catch(e){f.push({avatar:a,error:e?.message||String(e)})}}if(d.length>0){try{typeof i.getCharacters==`function`?await i.getCharacters():await(await a(()=>import(`/script.js`),[],import.meta.url)).getCharacters?.()}catch(e){console.warn(`[BetterTavern UI] 删卡后刷新角色列表失败:`,e)}try{i.saveSettingsDebounced?.()}catch{}}return{deleted:d,failed:f}}var w=`better_tavern_ui`,T=2,te=[`#4f8cff`,`#34c38f`,`#f5a623`,`#ef6461`,`#a855f7`,`#ec4899`,`#06b6d4`,`#84cc16`,`#f97316`,`#64748b`],ne=new Set;function E(){let e=m();return typeof e?.uuidv4==`function`?`wig_${e.uuidv4().slice(0,12)}`:`wig_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,7)}`}function D(e){if(!Array.isArray(e))return[];let t=new Set,n=[];for(let r of e){let e=String(r??``).trim();e&&!t.has(e)&&(t.add(e),n.push(e))}return n}function re(e,t=0){if(!e||typeof e!=`object`)return null;let n=String(e.name??``).trim();if(!n)return null;let r=String(e.id??``).trim()||E(),i=String(e.color??``).trim(),a=Number.isFinite(Number(e.sortOrder))?Number(e.sortOrder):t;return{id:r,name:n,color:i,books:D(e.books),sortOrder:a}}function O({createIfMissing:e=!1}={}){let t=m();if(!t)return null;if(!t.extensionSettings||typeof t.extensionSettings!=`object`){if(!e)return null;t.extensionSettings={}}let n=t.extensionSettings[w];if(!n||typeof n!=`object`){if(!e)return null;n={version:T,prefs:{},wiGroups:[],lastSession:null,updatedAt:Date.now()},t.extensionSettings[w]=n}return Array.isArray(n.wiGroups)||(n.wiGroups=[]),n}function ie(e,{notify:t=!0}={}){if(e){e.version=T,e.updatedAt=Date.now();try{m()?.saveSettingsDebounced?.()}catch{}t&&de()}}function ae(){let e=m();return!!(e&&e.extensionSettings&&typeof e.extensionSettings==`object`)}function oe(e){if(!e||typeof e!=`object`||Array.isArray(e))return{};let t={};for(let[n,r]of Object.entries(e))if(n===`skinOptions`&&r&&typeof r==`object`&&!Array.isArray(r)){let e={};for(let[t,n]of Object.entries(r))n&&typeof n==`object`&&!Array.isArray(n)&&(e[t]={...n});t[n]=e}else t[n]=r;return t}function se(){let e=O({createIfMissing:!1});return!e||!e.prefs||typeof e.prefs!=`object`||Array.isArray(e.prefs)?null:oe(e.prefs)}function ce(e){let t=O({createIfMissing:!0});return t?(t.prefs=oe(e),ie(t,{notify:!1}),!0):!1}function le(){let e=O({createIfMissing:!1})?.lastSession;return!e||typeof e!=`object`||!e.avatar?null:{avatar:String(e.avatar),name:String(e.name??``),chat:String(e.chat??``),at:Number(e.at)||0}}function ue(e){if(!e?.avatar)return!1;let t=O({createIfMissing:!0});if(!t)return!1;let n=t.lastSession,r={avatar:String(e.avatar),name:String(e.name??``),chat:String(e.chat??``),at:Number(e.at)||Date.now()};return n&&n.avatar===r.avatar&&n.chat===r.chat&&n.name===r.name||(t.lastSession=r,ie(t,{notify:!1})),!0}function de(){for(let e of[...ne])try{e()}catch{}}function fe(e){return ne.add(e),()=>ne.delete(e)}function pe(){let e=O({createIfMissing:!1});if(!e||!Array.isArray(e.wiGroups))return[];let t=[],n=new Set;return e.wiGroups.forEach((e,r)=>{let i=re(e,r+1);i&&!n.has(i.id)&&(n.add(i.id),t.push(i))}),t.sort((e,t)=>e.sortOrder-t.sortOrder||e.name.localeCompare(t.name,`zh`)),t}function me(e){return e?pe().find(t=>t.id===e)??null:null}function he(e,t=pe()){return e?t.filter(t=>t.books.includes(e)):[]}function ge(e){let t=O({createIfMissing:!0});return t?(t.wiGroups=e.map((e,t)=>({id:e.id,name:e.name,color:e.color||``,books:D(e.books),sortOrder:Number.isFinite(Number(e.sortOrder))?Number(e.sortOrder):t+1})),ie(t),!0):!1}function _e(e,{color:t=``,books:n=[]}={}){let r=String(e??``).trim();if(!r)return null;let i=pe(),a=i.find(e=>e.name.toLowerCase()===r.toLowerCase());if(a){if(n.length>0){let e=D([...a.books,...n]);e.length!==a.books.length&&(a.books=e,ge(i))}return{group:a,created:!1}}let o=i.reduce((e,t)=>Math.max(e,Number(t.sortOrder)||0),0),s=t||te[i.length%te.length],c={id:E(),name:r,color:s,books:D(n),sortOrder:o+1};return i.push(c),ge(i),{group:c,created:!0}}function ve(e,t){let n=String(t??``).trim();if(!e||!n)return{ok:!1,reason:`empty`};let r=pe(),i=r.find(t=>t.id===e);return i?r.find(t=>t.id!==e&&t.name.toLowerCase()===n.toLowerCase())?{ok:!1,reason:`duplicate`}:(i.name===n||(i.name=n,ge(r)),{ok:!0,group:i}):{ok:!1,reason:`missing`}}function ye(e,t){let n=new Set((e??[]).filter(Boolean));if(n.size===0)return 0;let r=pe(),i=0;for(let e of r)n.has(e.id)&&(e.color=String(t??``).trim(),i+=1);return i>0&&ge(r),i}function be(e){let t=new Set((e??[]).filter(Boolean));if(t.size===0)return 0;let n=pe(),r=n.filter(e=>!t.has(e.id)),i=n.length-r.length;return i>0&&ge(r),i}function xe(e,t){if(!e)return 0;let n=D(t);if(n.length===0)return 0;let r=pe(),i=r.find(t=>t.id===e);if(!i)return 0;let a=i.books.length;i.books=D([...i.books,...n]);let o=i.books.length-a;return o>0&&ge(r),o}function Se(e,t){if(!e)return 0;let n=new Set(D(t));if(n.size===0)return 0;let r=pe(),i=r.find(t=>t.id===e);if(!i)return 0;let a=i.books.length;i.books=i.books.filter(e=>!n.has(e));let o=a-i.books.length;return o>0&&ge(r),o}function Ce(e,t){if(!e)return!1;let n=pe(),r=n.find(t=>t.id===e);if(!r)return!1;let i=D(t);return i.length===r.books.length&&i.every((e,t)=>e===r.books[t])?!1:(r.books=i,ge(n),!0)}function we(e,{addGroupIds:t=[],removeGroupIds:n=[]}={}){let r=D(e);if(r.length===0)return!1;let i=new Set((t??[]).filter(Boolean)),a=new Set((n??[]).filter(Boolean));if(i.size===0&&a.size===0)return!1;let o=new Set(r),s=pe(),c=!1;for(let e of s)if(i.has(e.id)){let t=D([...e.books,...r]);t.length!==e.books.length&&(e.books=t,c=!0)}else if(a.has(e.id)){let t=e.books.filter(e=>!o.has(e));t.length!==e.books.length&&(e.books=t,c=!0)}return c&&ge(s),c}function Te(e,t){let n=String(e??``).trim(),r=String(t??``).trim();if(!n||!r||n===r)return!1;let i=pe(),a=!1;for(let e of i)e.books.includes(n)&&(e.books=D(e.books.map(e=>e===n?r:e)),a=!0);return a&&ge(i),a}function Ee(e){let t=new Set(D(e));if(t.size===0)return!1;let n=pe(),r=!1;for(let e of n){let n=e.books.filter(e=>!t.has(e));n.length!==e.books.length&&(e.books=n,r=!0)}return r&&ge(n),r}function et(e,t,n=`before`){let r=new Set((e??[]).filter(Boolean));if(r.size===0||!t||r.has(t))return!1;let i=pe(),a=i.filter(e=>r.has(e.id));if(a.length===0)return!1;let o=i.filter(e=>!r.has(e.id)),s=o.findIndex(e=>e.id===t);if(s<0)return!1;let c=n===`after`?s+1:s;return o.splice(c,0,...a),o.forEach((e,t)=>{e.sortOrder=t+1}),ge(o),!0}var tt=new Set([`left`,`right`,`top`,`bottom`]),nt=new Set([`vertical`,`horizontal`]),rt=new Set([`top`,`middle`,`bottom`]),it=new Set([`left`,`center`,`right`]),at=new Set([`single`,`dual`]),ot=new Set([`top`,`bottom`,`left`,`right`]),st=new Set([`double`,`single`,`off`]),ct=[{id:`favorites`,label:`收藏的设置`,shortLabel:`收藏`,icon:`fa-solid fa-star`},{id:`ai-config-button`,label:`AI 响应配置`,shortLabel:`预设`,icon:`fa-solid fa-sliders`},{id:`sys-settings-button`,label:`API 连接`,shortLabel:`API`,icon:`fa-solid fa-plug`},{id:`extensions-settings-button`,label:`扩展程序`,shortLabel:`扩展`,icon:`fa-solid fa-cubes`},{id:`user-settings-button`,label:`用户设置`,shortLabel:`用户设置`,icon:`fa-solid fa-user-cog`},{id:`WI-SP-button`,label:`世界书`,shortLabel:`世界书`,icon:`fa-solid fa-book-atlas`},{id:`st-ui-settings`,label:`界面设置`,shortLabel:`界面设置`,icon:`fa-solid fa-gear`},{id:`advanced-formatting-button`,label:`AI 回复格式化`,shortLabel:`格式化`,icon:`fa-solid fa-font`},{id:`backgrounds-button`,label:`背景图片`,shortLabel:`背景`,icon:`fa-solid fa-panorama`},{id:`persona-management-button`,label:`用户设定`,shortLabel:`人设`,icon:`fa-solid fa-face-smile`},{id:`rightNavHolder`,label:`角色管理`,shortLabel:`角色管理`,icon:`fa-solid fa-address-card`}],lt=new Map(ct.map(e=>[e.id,e])),ut=ct.map(e=>e.id),dt=[`advanced-formatting-button`,`backgrounds-button`,`persona-management-button`,`rightNavHolder`];function ft(e){let t=[],n=new Set;if(Array.isArray(e))for(let r of e)typeof r==`string`&&lt.has(r)&&!n.has(r)&&(n.add(r),t.push(r));for(let e of ut)n.has(e)||(n.add(e),t.push(e));return t}function pt(e){if(!Array.isArray(e))return[...dt];let t=[],n=new Set;for(let r of e)typeof r==`string`&&lt.has(r)&&!n.has(r)&&(n.add(r),t.push(r));return t}var mt={width:390,height:780,topInset:24,bottomInset:0,formTop:710},ht={width:960,height:600,topInset:0,bottomInset:0,sheldLeft:180,sheldRight:780,formTop:536};function k(e,t,n){return Number.isFinite(e)?Math.min(n,Math.max(t,e)):t}function gt(e,t,n,r=`left`){let i=e===`horizontal`?`horizontal`:`vertical`,a=rt.has(t)?t:i===`horizontal`?`bottom`:`top`,o=it.has(n)?n:r;return i===`vertical`?o===`center`&&(o=r===`right`?`right`:`left`):a===`middle`&&(a=`bottom`),{dir:i,v:a,hAlign:o}}function _t(e,t,n=8){return!e||!t?!1:e.x<t.x+t.w+n&&e.x+e.w+n>t.x&&e.y<t.y+t.h+n&&e.y+e.h+n>t.y}function vt({w:e,h:t,dir:n,v:r,hAlign:i,box:a}){let o=Math.max(0,a.maxX-a.minX-e),s=Math.max(0,a.maxY-a.minY-t),c=a.minX;c=n===`vertical`?i===`right`?a.maxX-e:a.minX:i===`right`?a.maxX-e:i===`center`?Math.round(a.minX+o/2):a.minX,c=k(Math.round(c),a.minX,Math.max(a.minX,a.maxX-e));let l=a.minY;return l=n===`horizontal`?r===`top`?a.minY:a.maxY-t:r===`bottom`?a.maxY-t:r===`middle`?Math.round(a.minY+s/2):a.minY,l=k(Math.round(l),a.minY,Math.max(a.minY,a.maxY-t)),{x:c,y:l,w:e,h:t,maxW:Math.max(40,a.maxX-a.minX),maxH:Math.max(60,a.maxY-a.minY)}}function yt(e){return e===`top`?0:e===`middle`?1:2}function bt(e={},t={},n={}){let r=Math.max(260,Math.round(Number(t.width)||mt.width)),i=Math.max(320,Math.round(Number(t.height)||mt.height)),a=k(Math.round(Number(t.topInset)||0),0,80),o=k(Math.round(Number(t.bottomInset)||0),0,64),s=Number(t.formTop),c=i-o-12,l=Number.isFinite(s)&&s>120&&s<i?Math.round(s):i-o,u=r-8,d=Math.max(12,a+10),f=Math.max(d+120,Math.min(c,l-10)),p=Math.max(160,u-8),m=Math.max(120,f-d),h={minX:8,maxX:u,minY:d,maxY:f},g=tt.has(e.mobReadTabSide)?e.mobReadTabSide:`right`,_=k(Number(e.mobReadTabOffset??50),0,100),v=_/100,y;if(g===`left`||g===`right`){let e=Math.round(d+Math.max(0,m-74)*v);y={side:g,x:g===`left`?0:r-28,y:e,w:28,h:74,offset:_}}else y={side:g,x:Math.round(8+Math.max(0,p-74)*v),y:g===`top`?a:k(Math.round(l-26),d,Math.max(d,i-26)),w:74,h:26,offset:_};let b=!!n.usePcBars,x=gt(b?e.pcReadNavDir:e.mobReadNavDir,b?e.pcReadNavV??`bottom`:e.mobReadNavV??`bottom`,b?e.pcReadNavH:e.mobReadNavH,`right`),S=gt(b?e.pcReadSetDir:e.mobReadSetDir,b?e.pcReadSetV??`middle`:e.mobReadSetV??`middle`,b?e.pcReadSetH:e.mobReadSetH,`right`),C=Math.max(3,Number(n.navCount)||5),ee=Math.max(4,Number(n.setCount)||10),w=x.dir===`horizontal`?k(Math.round(Number(n.navW)||C*46+2),140,p):46,T=x.dir===`vertical`?k(Math.round(Number(n.navH)||C*44),110,m):46,te=S.dir===`horizontal`?k(Math.round(Number(n.setW)||ee*38+2),140,p):46,ne=S.dir===`vertical`?k(Math.round(Number(n.setH)||ee*38+2),84,m):46,E={...x,...vt({w,h:T,dir:x.dir,v:x.v,hAlign:x.hAlign,box:h}),natW:w,natH:T},D={...S,...vt({w:te,h:ne,dir:S.dir,v:S.v,hAlign:S.hAlign,box:h}),natW:te,natH:ne},re=!1,O=``;if(_t(E,D,8)){if(re=!0,E.dir===`horizontal`&&D.dir===`horizontal`)E.v===`top`?D.y=Math.min(f-D.h,E.y+E.h+8):(D.y=Math.max(d,f-D.h),E.y=Math.max(d,D.y-E.h-8)),O=`两栏位置重叠，已自动上下错开`;else if(E.dir!==D.dir){let e=E.dir===`horizontal`?E:D,t=E.dir===`vertical`,n=t?E:D,r=t?x:S,i=e.v===`top`?{minX:8,maxX:u,minY:Math.min(f-60,e.y+e.h+8),maxY:f}:{minX:8,maxX:u,minY:d,maxY:Math.max(d+60,e.y-8)},a=Math.max(64,i.maxY-i.minY),o=Math.min(n.natH,a),s=vt({w:n.w,h:o,dir:`vertical`,v:r.v,hAlign:r.hAlign,box:i});if(Object.assign(n,s,{h:o,maxH:a}),_t(E,D,8)&&!(n.x+n.w+8<=e.x)){let t=r.hAlign===`right`?8:u-n.w;_t({...n,x:t},e,8)||(n.x=t)}O=`两栏区域交叉，已自动调整高度避免重叠`}else{let e=Math.min(D.natH,136);if(m>=E.natH+8+e){if(yt(E.v)<=yt(D.v)){let t=Math.min(E.natH,Math.max(100,m-e-8)),n=Math.max(90,m-t-8),r=Math.min(D.natH,n);if(E.h=t,E.maxH=t,D.h=r,D.maxH=n,E.v===`bottom`&&D.v===`bottom`)D.y=f-r,E.y=Math.max(d,D.y-t-8);else if(E.v===`middle`&&D.v===`middle`){let e=t+8+r,n=k(Math.round(d+(m-e)/2),d,f-e);E.y=n,D.y=n+t+8}else E.v===`middle`&&D.v===`bottom`?(D.y=f-r,E.y=k(Math.round(d+(m-t)/2),d,Math.max(d,D.y-t-8))):(E.y=d,D.y=D.v===`bottom`?f-r:k(Math.round(d+(m-r)/2),Math.min(f-r,d+t+8),f-r))}else{let e=Math.min(D.natH,Math.max(110,m-E.natH-8)),t=Math.max(96,m-e-8),n=Math.min(E.natH,t);D.h=e,D.maxH=e,D.y=d,E.h=n,E.maxH=t,E.y=E.v===`bottom`?f-n:k(Math.round(d+(m-n)/2),Math.min(f-n,d+e+8),f-n)}O=`两栏位于同侧，已自动上下分段排布`}else D.x=E.hAlign===`left`?Math.min(u-D.w,E.x+E.w+8):Math.max(8,E.x-D.w-8),O=`屏幕高度有限，已自动并列错开`}}return{viewport:{width:r,height:i,topInset:a,bottomInset:o,formTop:l},safeArea:h,ear:y,nav:E,set:D,adjusted:re,conflictNote:O}}function xt(e={},t={},n={}){let r=Math.max(640,Math.round(Number(t.width)||ht.width)),i=Math.max(400,Math.round(Number(t.height)||ht.height)),a=k(Math.round(Number(t.topInset)||0),0,80),o=k(Math.round(Number(t.bottomInset)||0),0,64),s=Math.round(r*.6),c=Number(t.sheldLeft),l=Number(t.sheldRight),u=Number.isFinite(c)?k(Math.round(c),0,r):Math.round((r-s)/2),d=Number.isFinite(l)?k(Math.round(l),u+120,r):Math.min(r,u+s),f=Number(t.formTop),p=Number.isFinite(f)&&f>140&&f<i?Math.round(f):i-o-72,m=r-12,h=Math.max(12,a+12),g=Math.max(h+140,i-o-14),_=Math.max(h+140,Math.min(g,p-10)),v=Math.max(240,m-12),y=Math.max(140,g-h),b=gt(e.pcReadNavDir,e.pcReadNavV??`bottom`,e.pcReadNavH,`right`),x=gt(e.pcReadSetDir,e.pcReadSetV??`middle`,e.pcReadSetH,`right`),S=Math.max(3,Number(n.navCount)||4),C=Math.max(4,Number(n.setCount)||10),ee=b.dir===`horizontal`?k(Math.round(Number(n.navW)||S*46+2),140,v):46,w=b.dir===`vertical`?k(Math.round(Number(n.navH)||S*46+2),110,y):46,T=x.dir===`horizontal`?k(Math.round(Number(n.setW)||C*38+2),140,v):46,te=x.dir===`vertical`?k(Math.round(Number(n.setH)||C*38+2),96,y):46,ne=(e,t,n)=>{if(e.dir===`vertical`){let r=e.hAlign===`right`?k(Math.round(d+12),12,Math.max(12,m-t)):k(Math.round(u-t-12),12,Math.max(12,m-t)),i=Math.min(n,y),a=h;return e.v===`bottom`?a=g-i:e.v===`middle`&&(a=Math.round(h+(y-i)/2)),a=k(a,h,Math.max(h,g-i)),{...e,x:r,y:a,w:t,h:i,maxW:v,maxH:y,natW:t,natH:n}}let r=Math.min(t,v),i=12;e.hAlign===`right`?i=m-r:e.hAlign===`center`&&(i=Math.round(12+(v-r)/2)),i=k(i,12,Math.max(12,m-r));let a=i<d+6&&i+r>u-6,o=e.v===`bottom`&&a?_:g,s=e.v===`top`?h:k(o-n,h,Math.max(h,o-n));return{...e,x:i,y:s,w:r,h:n,maxW:v,maxH:Math.max(60,o-h),natW:t,natH:n}},E=ne(b,ee,w),D=ne(x,T,te),re=!1,O=``;if(_t(E,D,12)){if(re=!0,E.dir===`horizontal`&&D.dir===`horizontal`){if(E.v===`top`)D.y=Math.min(g-D.h,E.y+E.h+12);else{let e=Math.min(E.y+E.h,D.y+D.h);D.y=Math.max(h,e-D.h),E.y=Math.max(h,D.y-E.h-12)}O=`两栏位置重叠，已自动上下错开`}else if(E.dir!==D.dir){let e=E.dir===`horizontal`?E:D,t=E.dir===`vertical`,n=t?E:D,r=t?b:x,i=e.v===`top`?{minX:12,maxX:m,minY:Math.min(g-80,e.y+e.h+12),maxY:g}:{minX:12,maxX:m,minY:h,maxY:Math.max(h+80,e.y-12)},a=Math.max(80,i.maxY-i.minY),o=Math.min(n.natH,a),s=i.minY;r.v===`bottom`?s=i.maxY-o:r.v===`middle`&&(s=Math.round(i.minY+(a-o)/2)),n.y=k(s,i.minY,Math.max(i.minY,i.maxY-o)),n.h=o,n.maxH=a,O=`两栏区域交叉，已自动调整高度避免重叠`}else{let e=Math.min(D.natH,160);if(y>=E.natH+12+e){if(yt(E.v)<=yt(D.v)){let t=Math.min(E.natH,Math.max(110,y-e-12)),n=Math.max(100,y-t-12),r=Math.min(D.natH,n);if(E.h=t,E.maxH=t,D.h=r,D.maxH=n,E.v===`bottom`&&D.v===`bottom`)D.y=g-r,E.y=Math.max(h,D.y-t-12);else if(E.v===`middle`&&D.v===`middle`){let e=t+12+r,n=k(Math.round(h+(y-e)/2),h,g-e);E.y=n,D.y=n+t+12}else E.v===`middle`&&D.v===`bottom`?(D.y=g-r,E.y=k(Math.round(h+(y-t)/2),h,Math.max(h,D.y-t-12))):(E.y=h,D.y=D.v===`bottom`?g-r:k(Math.round(h+(y-r)/2),Math.min(g-r,h+t+12),g-r))}else{let e=Math.min(D.natH,Math.max(120,y-E.natH-12)),t=Math.max(100,y-e-12),n=Math.min(E.natH,t);D.h=e,D.maxH=e,D.y=h,E.h=n,E.maxH=t,E.y=E.v===`bottom`?g-n:k(Math.round(h+(y-n)/2),Math.min(g-n,h+e+12),g-n)}O=`两栏位于同侧，已自动上下分段排布`}else{let e=E.hAlign===`left`,t=e?E.x-D.w-12:E.x+E.w+12;D.x=t>=12&&t+D.w<=m?t:e?Math.min(m-D.w,E.x+E.w+12):Math.max(12,E.x-D.w-12),O=`窗口高度有限，已自动并列错开`}}}return{viewport:{width:r,height:i,topInset:a,bottomInset:o,sheldLeft:u,sheldRight:d,formTop:p},safeArea:{minX:12,maxX:m,minY:h,maxY:g},nav:E,set:D,adjusted:re,conflictNote:O}}var St=`better-tavern-ui:prefs:v6`,Ct=`st-modern-ui:prefs:v6`,wt=new Set([`scroll`,`button`,`fixed`]),Tt=new Set([`dynamic`,`static`,`off`]),Et=new Set([0,3,5,10,15]),en={view:`cover`,shelfSort:`recent`,shelfMobToolbarMode:`scroll`,cardWidthDesktop:156,cardWidthMobile:108,sidebarWidth:236,wiBooksWidth:236,wiEntriesWidth:316,wsSubWidth:236,wiBookView:`grid`,wiHideBound:!1,wiBookSort:`name_asc`,wiSort:`priority`,wiGroupByPos:!1,wiExpandContentByDefault:!1,wsLayoutMode:`scroll`,showWorkspaceFavorites:!0,mobWsFavAutoOpenSub:!0,mobWsSettingsAutoOpenSub:!1,mobHubLayout:`grid`,clickAction:`open`,skin:`theme`,skinScope:`all`,skinOptions:{},fxLevel:`dynamic`,onboardingDone:!1,prevNativeTheme:``,syncThemeChrome:!0,showBadge:!0,showTime:!0,manageFloatingWidgets:!1,experimentalBatchImporter:!1,experimentalFastBlur:!1,fastBlurStrength:10,mobReadTabSide:`right`,mobReadTabOffset:50,mobReadNavDir:`vertical`,mobReadNavV:`bottom`,mobReadNavH:`right`,mobReadSetDir:`vertical`,mobReadSetV:`middle`,mobReadSetH:`right`,mobReadDoubleTap:!1,pcReadNavDir:`vertical`,pcReadNavV:`bottom`,pcReadNavH:`right`,pcReadSetDir:`vertical`,pcReadSetV:`middle`,pcReadSetH:`right`,pcReadLayoutMode:`dual`,mobReadLayoutMode:`single`,pcReadSinglePos:`top`,mobReadSinglePos:`top`,pcReadAutoHide:!0,mobReadAutoHide:!0,pcReadScrollUpReveal:!0,mobReadScrollUpReveal:!0,pcReadIdleHideSec:5,mobReadIdleHideSec:5,readBlankTapMode:`single`,readSelectionToolbar:!0,readExitTwoStep:!0,readSetFoldEnabled:!0,readSetOrder:[...ut],readSetFolded:[...dt]},tn=null,nn=new Set;function rn(e){if(!e||typeof e!=`object`||Array.isArray(e))return{};let t={};for(let[n,r]of Object.entries(e)){if(!/^[a-z0-9_-]+$/i.test(n)||!r||typeof r!=`object`||Array.isArray(r))continue;let e={},i=0;for(let[t,n]of Object.entries(r))/^[a-z0-9_-]+$/i.test(t)&&(typeof n==`boolean`||typeof n==`number`&&Number.isFinite(n)||typeof n==`string`&&n.length>0&&n.length<=128)&&(e[t]=n,i+=1);i>0&&(t[n]=e)}return t}function an(e){let t={};if(!e||typeof e!=`object`)return t;for(let[n,r]of Object.entries(e))r&&typeof r==`object`&&!Array.isArray(r)&&(t[n]={...r});return t}function on(e,t){let n=Object.keys(e||{}),r=Object.keys(t||{});if(n.length!==r.length)return!1;for(let r of n){if(!Object.hasOwn(t,r))return!1;let n=e[r]||{},i=t[r]||{},a=Object.keys(n),o=Object.keys(i);if(a.length!==o.length)return!1;for(let e of a)if(!Object.hasOwn(i,e)||n[e]!==i[e])return!1}return!0}function sn(e,t){if(!Array.isArray(e)||!Array.isArray(t)||e.length!==t.length)return!1;for(let n=0;n<e.length;n+=1)if(e[n]!==t[n])return!1;return!0}function cn(e){if(!e||typeof e!=`object`)return{};let t={};typeof e.cardWidth==`number`&&e.cardWidthDesktop===void 0&&(t.cardWidthDesktop=e.cardWidth);for(let n of Object.keys(en)){if(!Object.hasOwn(e,n))continue;let r=e[n],i=en[n];if(n===`skinOptions`){let e=rn(r);Object.keys(e).length>0&&(t.skinOptions=e)}else if(n===`readSetOrder`)t.readSetOrder=ft(r);else if(n===`readSetFolded`)t.readSetFolded=pt(r);else if(typeof i==`boolean`)t[n]=!!r;else if(typeof i==`number`){let e=Number(r);Number.isFinite(e)&&(t[n]=e)}else typeof i==`string`&&typeof r==`string`&&(r.length>0||n===`prevNativeTheme`)&&(t[n]=r)}if(t.skin===`dusk`)t.skin=`paper`,t.skinOptions={...t.skinOptions||{},paper:{...t.skinOptions?.paper||{},variant:`dusk`}};else if(t.skin===`palico`||t.skin===`bluecat`){let e=t.skin;t.skin=`cat`,t.skinOptions={...t.skinOptions||{},cat:{...t.skinOptions?.cat||{},variant:e}}}if(t.fxLevel&&!Tt.has(t.fxLevel)&&delete t.fxLevel,t.skinScope&&t.skinScope!==`shell`&&(t.skinScope=`all`),t.shelfMobToolbarMode&&!wt.has(t.shelfMobToolbarMode)&&delete t.shelfMobToolbarMode,t.mobReadTabSide&&!tt.has(t.mobReadTabSide)&&delete t.mobReadTabSide,t.mobReadTabOffset!==void 0&&(t.mobReadTabOffset=Math.min(100,Math.max(0,Math.round(t.mobReadTabOffset)))),t.fastBlurStrength!==void 0&&(t.fastBlurStrength=Math.min(28,Math.max(2,Math.round(t.fastBlurStrength)))),t.mobReadNavDir&&!nt.has(t.mobReadNavDir)&&delete t.mobReadNavDir,t.mobReadNavV&&!rt.has(t.mobReadNavV)&&delete t.mobReadNavV,t.mobReadNavH&&!it.has(t.mobReadNavH)&&delete t.mobReadNavH,t.mobReadSetDir&&!nt.has(t.mobReadSetDir)&&delete t.mobReadSetDir,t.mobReadSetV&&!rt.has(t.mobReadSetV)&&delete t.mobReadSetV,t.mobReadSetH&&!it.has(t.mobReadSetH)&&delete t.mobReadSetH,t.pcReadNavDir&&!nt.has(t.pcReadNavDir)&&delete t.pcReadNavDir,t.pcReadNavV&&!rt.has(t.pcReadNavV)&&delete t.pcReadNavV,t.pcReadNavH&&!it.has(t.pcReadNavH)&&delete t.pcReadNavH,t.pcReadSetDir&&!nt.has(t.pcReadSetDir)&&delete t.pcReadSetDir,t.pcReadSetV&&!rt.has(t.pcReadSetV)&&delete t.pcReadSetV,t.pcReadSetH&&!it.has(t.pcReadSetH)&&delete t.pcReadSetH,t.pcReadLayoutMode&&!at.has(t.pcReadLayoutMode)&&delete t.pcReadLayoutMode,t.mobReadLayoutMode&&!at.has(t.mobReadLayoutMode)&&delete t.mobReadLayoutMode,t.pcReadSinglePos&&!ot.has(t.pcReadSinglePos)&&delete t.pcReadSinglePos,t.mobReadSinglePos&&!ot.has(t.mobReadSinglePos)&&delete t.mobReadSinglePos,t.readBlankTapMode&&!st.has(t.readBlankTapMode)&&delete t.readBlankTapMode,t.pcReadIdleHideSec!==void 0){let e=Math.round(Number(t.pcReadIdleHideSec));Et.has(e)?t.pcReadIdleHideSec=e:delete t.pcReadIdleHideSec}if(t.mobReadIdleHideSec!==void 0){let e=Math.round(Number(t.mobReadIdleHideSec));Et.has(e)?t.mobReadIdleHideSec=e:delete t.mobReadIdleHideSec}return t}function ln(){try{let e=localStorage.getItem(St)??localStorage.getItem(Ct);if(!e)return{};let t=JSON.parse(e);return localStorage.getItem(St)||localStorage.setItem(St,e),cn(t)}catch{return{}}}function un(e){try{localStorage.setItem(St,JSON.stringify(e))}catch{}}function dn(e){let t={};for(let[n,r]of Object.entries(e))if(Object.hasOwn(en,n)){if(n===`skinOptions`){let e=rn(r);Object.keys(e).length>0&&(t.skinOptions=e)}else if(n===`readSetOrder`){let e=ft(r);sn(e,en.readSetOrder)||(t.readSetOrder=e)}else if(n===`readSetFolded`){let e=pt(r);sn(e,en.readSetFolded)||(t.readSetFolded=e)}else r!==en[n]&&(t[n]=r)}return t}function fn(e){return{...e,skinOptions:an(e.skinOptions),readSetOrder:ft(e.readSetOrder),readSetFolded:pt(e.readSetFolded)}}function pn(e){for(let t of[...nn])try{t(e)}catch{}}function mn(){if(tn)return tn;let e=se(),t=e===null?ln():cn(e);return tn={...en,...t,skinOptions:an(t.skinOptions),readSetOrder:ft(t.readSetOrder),readSetFolded:pt(t.readSetFolded)}}function hn(){if(!ae())return!1;let e=se();if(e===null){let e=dn(mn());return ce(e),un(e),!1}let t=cn(e),n={...en,...t,skinOptions:an(t.skinOptions),readSetOrder:ft(t.readSetOrder),readSetFolded:pt(t.readSetFolded)},r=mn(),i=!1;for(let e of Object.keys(en))if(e===`skinOptions`){if(!on(r.skinOptions,n.skinOptions)){i=!0;break}}else if(e===`readSetOrder`||e===`readSetFolded`){if(!sn(r[e],n[e])){i=!0;break}}else if(r[e]!==n[e]){i=!0;break}return tn=n,un(dn(n)),i&&pn(fn(n)),i}function A(){return fn(mn())}function gn(e){let t=dn(e);un(t),ae()&&ce(t),pn(fn(e))}function _n(e,t){if(!Object.hasOwn(en,e))return;let n=mn();if(e===`skinOptions`){let e=rn(t);if(on(n.skinOptions,e))return;n.skinOptions=e,gn(n)}else if(e===`readSetOrder`){let e=ft(t);if(sn(n.readSetOrder,e))return;n.readSetOrder=e,gn(n)}else if(e===`readSetFolded`){let e=pt(t);if(sn(n.readSetFolded,e))return;n.readSetFolded=e,gn(n)}else if((e!==`pcReadLayoutMode`&&e!==`mobReadLayoutMode`||at.has(t))&&(e!==`pcReadSinglePos`&&e!==`mobReadSinglePos`||ot.has(t))&&(e!==`readBlankTapMode`||st.has(t))&&(e!==`fxLevel`||Tt.has(t))){if(e===`pcReadIdleHideSec`||e===`mobReadIdleHideSec`){let e=Math.round(Number(t));if(!Et.has(e))return;t=e}if(e===`fastBlurStrength`){let e=Math.round(Number(t));if(!Number.isFinite(e))return;t=Math.min(28,Math.max(2,e))}e===`shelfMobToolbarMode`&&(t=wt.has(t)?t:en.shelfMobToolbarMode),n[e]!==t&&(n[e]=t,gn(n))}}function vn(e){if(!e)return{};let t=mn().skinOptions?.[e];return t&&typeof t==`object`?{...t}:{}}function yn(e,t){if(!e||!t||typeof t!=`object`)return;let n=mn(),r=n.skinOptions?.[e]?{...n.skinOptions[e]}:{},i=!1;for(let[e,n]of Object.entries(t))/^[a-z0-9_-]+$/i.test(e)&&(n==null||n===``?Object.hasOwn(r,e)&&(delete r[e],i=!0):r[e]!==n&&(r[e]=n,i=!0));if(!i)return;let a=an(n.skinOptions);Object.keys(r).length>0?a[e]=r:delete a[e],n.skinOptions=rn(a),gn(n)}function bn(e){if(!e)return;let t=mn();if(!t.skinOptions||!Object.hasOwn(t.skinOptions,e))return;let n=an(t.skinOptions);delete n[e],t.skinOptions=n,gn(t)}function xn(){tn={...en,skinOptions:{},readSetOrder:[...ut],readSetFolded:[...dt]},un({}),ae()&&ce({}),pn(fn(tn))}function Sn(e){return nn.add(e),()=>nn.delete(e)}var Cn=null,wn=0,Tn=Object.create(null);function En(e){let t=String(e??``).match(/rgba?\(([^)]+)\)/i);if(!t)return null;let n=t[1].split(/[,\s/]+/).filter(Boolean).map(e=>e.endsWith(`%`)?Number.parseFloat(e)/100*255:Number.parseFloat(e));if(n.length<3||n.some(e=>Number.isNaN(e)))return null;let r=t[1].split(/[,\s/]+/).filter(Boolean)[3],i=1;return r!==void 0&&(i=r.endsWith(`%`)?Number.parseFloat(r)/100:Number.parseFloat(r),Number.isFinite(i)||(i=1)),{r:Math.round(n[0]),g:Math.round(n[1]),b:Math.round(n[2]),a:i}}function er(e){let t=e.slice(1);if(t.length===3||t.length===4){let e=Number.parseInt(t[0]+t[0],16),n=Number.parseInt(t[1]+t[1],16),r=Number.parseInt(t[2]+t[2],16),i=t.length===4?Number.parseInt(t[3]+t[3],16)/255:1;return Number.isNaN(e)||Number.isNaN(n)||Number.isNaN(r)?null:{r:e,g:n,b:r,a:i}}if(t.length===6||t.length===8){let e=Number.parseInt(t.slice(0,2),16),n=Number.parseInt(t.slice(2,4),16),r=Number.parseInt(t.slice(4,6),16),i=t.length===8?Number.parseInt(t.slice(6,8),16)/255:1;return Number.isNaN(e)||Number.isNaN(n)||Number.isNaN(r)?null:{r:e,g:n,b:r,a:i}}return null}function tr(e){try{if(!Cn){let e=document.createElement(`canvas`);e.width=1,e.height=1,Cn=e.getContext(`2d`,{willReadFrequently:!0})}if(!Cn)return null;Cn.clearRect(0,0,1,1),Cn.fillStyle=`rgba(0, 0, 0, 0)`,Cn.fillStyle=e;let t=String(Cn.fillStyle||``);if(t.startsWith(`#`))return er(t);if(t.startsWith(`rgb`))return En(t);Cn.fillRect(0,0,1,1);let n=Cn.getImageData(0,0,1,1).data;return{r:n[0],g:n[1],b:n[2],a:n[3]/255}}catch{return null}}function nr(e){let t=String(e??``).trim();if(!t)return null;let n=t.toLowerCase();return n===`transparent`||n===`none`||n===`initial`||n===`unset`||n===`inherit`?null:n===`white`?{r:255,g:255,b:255,a:1}:n===`black`?{r:0,g:0,b:0,a:1}:t.startsWith(`#`)?er(t):n.startsWith(`rgb`)?En(t):tr(t)}function rr(e,t,n,r=0){if(r>3)return null;let i=(t.getPropertyValue(e)||n.getPropertyValue(e)||``).trim();if(!i)return null;let a=i.match(/^var\(\s*(--[^,\s)]+)\s*(?:,\s*(.+))?\)$/);return a?rr(a[1],t,n,r+1)||(a[2]?nr(a[2]):null):nr(i)}function ir(e){let t=document.querySelector(e);if(!t)return null;let n=En(getComputedStyle(t).backgroundColor);return n&&n.a>.04?n:null}function ar(e,t=`color`){let n=document.querySelector(e);if(!n)return null;let r=En(getComputedStyle(n)[t]);return r&&r.a>.04?r:null}function or(e,t){if(!t)return e;if(t.a>=1)return{r:t.r,g:t.g,b:t.b,a:1};let n=t.a;return{r:Math.round(t.r*n+e.r*(1-n)),g:Math.round(t.g*n+e.g*(1-n)),b:Math.round(t.b*n+e.b*(1-n)),a:1}}function sr(e,t,n){let r=Math.max(0,Math.min(1,n));return{r:Math.round(e.r*(1-r)+t.r*r),g:Math.round(e.g*(1-r)+t.g*r),b:Math.round(e.b*(1-r)+t.b*r),a:1}}function j(e,t=1){return t>=1?`rgb(${e.r}, ${e.g}, ${e.b})`:`rgba(${e.r}, ${e.g}, ${e.b}, ${t})`}function cr(e){let t=[e.r,e.g,e.b].map(e=>{let t=e/255;return t<=.03928?t/12.92:((t+.055)/1.055)**2.4});return .2126*t[0]+.7152*t[1]+.0722*t[2]}function lr(e,t,n){for(let r of e){let e=rr(r,t,n);if(e&&e.a>.04)return e}return null}function ur(e,t,n){let r=cr(t);for(let t of e)if(!(!t||t.a<=.1)&&Math.abs(cr(t)-r)>.14)return{r:t.r,g:t.g,b:t.b,a:1};return n}function dr(){let e=document.body;if(!e)return;let t=e.classList.contains(`st-shelf-open`)||e.classList.contains(`st-ws-open`)||e.classList.contains(`st-modal-open`),n=e.dataset.shSkin||``,r=e.dataset.rdSkin||``,i=t?n:r;i?(e.dataset.popupSkin!==i&&(e.dataset.popupSkin=i),e.classList.add(`st-skin-popup`)):(`popupSkin`in e.dataset&&delete e.dataset.popupSkin,e.classList.remove(`st-skin-popup`))}function fr(){let e=document.body;if(!e)return;let t=!!(document.getElementById(`st-detail`)?.classList.contains(`is-open`)||document.getElementById(`st-import-modal`)?.classList.contains(`is-open`));e.classList.toggle(`st-modal-open`,t),dr()}function pr(){wn&&(cancelAnimationFrame(wn),wn=0);for(let e of Object.keys(Tn))document.body?.style?.removeProperty(e);Tn=Object.create(null)}function mr(){try{let e=document.body,t=!!e.dataset.rdSkin,n=getComputedStyle(document.documentElement),r=getComputedStyle(e),i=En(r.backgroundColor),a=En(n.backgroundColor),o=(i&&i.a>.04?{r:i.r,g:i.g,b:i.b,a:1}:null)||(a&&a.a>.04?{r:a.r,g:a.g,b:a.b,a:1}:null)||{r:24,g:24,b:28,a:1},s={r:o.r,g:o.g,b:o.b,a:1};s=or(s,rr(`--SmartThemeChatTintColor`,r,n)),s=or(s,rr(`--SmartThemeBlurTintColor`,r,n));let c=lr([`--ui-bg-primary`,`--izumi-surface`,`--izumi-bg`,`--ds-bg-primary`],r,n),l=lr([`--ui-text-primary`,`--izumi-ink`,`--ds-text-primary`],r,n),u=ir(`#chat`)||ir(`#sheld`),d=ir(`#send_form`)||ir(`#form_sheld`),f=ar(`#send_form`,`borderColor`)||lr([`--ui-border-color`,`--izumi-border`,`--SmartThemeBorderColor`],r,n),p=rr(`--SmartThemeBodyColor`,r,n),m=ar(`#chat`,`color`)||p||l||{r:238,g:238,b:242,a:1},h={...s};u&&(h=or(h,u));let g=d?or(h,d):h;t?c&&c.a>.65&&(s=or(o,c)):u&&u.a>.65?s=or(o,u):c&&c.a>.65&&(s=or(o,c));let _=(t?null:m)||l||p||{r:238,g:238,b:242,a:1},v=rr(`--SmartThemeQuoteColor`,r,n),y=[rr(`--ui-accent-primary`,r,n),rr(`--izumi-toolbar-active-ink`,r,n),rr(`--izumi-accent`,r,n),rr(`--ds-primary-color`,r,n),v,rr(`--SmartThemeUnderlineColor`,r,n)],b=cr(s)<.44,x=cr(g)<.45,S=b?`dark`:`light`;e.dataset.stThemeTone!==S&&(e.dataset.stThemeTone=S);let C=b&&cr(_)<.35?{r:236,g:236,b:242,a:1}:!b&&cr(_)>.68?{r:24,g:28,b:36,a:1}:_,ee=x&&cr(m)<.35?{r:238,g:238,b:242,a:1}:!x&&cr(m)>.68?{r:24,g:28,b:36,a:1}:m,w={r:0,g:0,b:0,a:1},T={r:255,g:255,b:255,a:1},te=b?sr(s,w,.24):sr(s,w,.055),ne=b?sr(s,w,.11):sr(s,w,.025),E=b?sr(s,T,.02):sr(s,T,.55),D=b?sr(s,T,.065):T,re=b?sr(s,T,.095):sr(T,w,.015),O=b?sr(s,w,.2):sr(s,w,.04),ie=ur(y,E,b?{r:78,g:148,b:255,a:1}:{r:22,g:119,b:255,a:1}),ae=cr(ie)>.36?`#15161a`:`#ffffff`,oe=x?sr(g,T,.05):sr(g,T,.65),se=x?sr(oe,T,.08):sr(oe,w,.05),ce=f?j(f,x?.36:.28):x?`rgba(255, 255, 255, 0.12)`:`rgba(15, 23, 42, 0.12)`,le=ur([rr(`--ril-navy`,r,n),...y,v],oe,ie),ue={"--sh-bg-solid":j(E),"--sh-bg-rail":j(te),"--sh-bg-side":j(ne),"--sh-bg-main":j(E),"--sh-bg-card":j(D),"--sh-bg-card-hover":j(re),"--sh-bg-input":j(O),"--sh-bg-bar-float":j(te),"--sh-bg-drawer":j(ne),"--sh-bg-popover":j(D),"--sh-bg-modal":j(E),"--sh-bar-blur":`none`,"--sh-fg":j(C),"--sh-fg2":j(C,b?.72:.66),"--sh-fg3":j(C,b?.48:.46),"--sh-line":b?`rgba(255, 255, 255, 0.085)`:`rgba(15, 23, 42, 0.085)`,"--sh-line-strong":b?`rgba(255, 255, 255, 0.16)`:`rgba(15, 23, 42, 0.15)`,"--sh-scroll-thumb":`#7d7e87`,"--sh-scroll-thumb-hover":b?`#93949f`:`#676872`,"--sh-hover":b?`rgba(255, 255, 255, 0.07)`:`rgba(15, 23, 42, 0.048)`,"--sh-inset-hi":b?`rgba(255, 255, 255, 0.06)`:`rgba(255, 255, 255, 0.9)`,"--sh-accent":j(ie),"--sh-accent-fg":j(ie),"--sh-ring":j(ie,.28),"--sh-sel-bg":j(ie,b?.15:.1),"--sh-sel-line":j(ie,b?.44:.36),"--sh-sel-fg":j(b?C:ie),"--sh-primary":j(ie),"--sh-primary-fg":ae,"--sh-primary-hover":j(sr(ie,b?T:w,.12)),"--sh-shadow-xs":b?`0 1px 2px rgba(0, 0, 0, 0.34)`:`0 1px 2px rgba(15, 23, 42, 0.06)`,"--sh-shadow-sm":b?`0 2px 8px rgba(0, 0, 0, 0.36), inset 0 1px 0 rgba(255, 255, 255, 0.05)`:`0 2px 8px rgba(15, 23, 42, 0.07), inset 0 1px 0 rgba(255, 255, 255, 0.85)`,"--sh-shadow-md":b?`0 8px 24px rgba(0, 0, 0, 0.44), inset 0 1px 0 rgba(255, 255, 255, 0.06)`:`0 8px 24px rgba(15, 23, 42, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.9)`,"--rd-surface":j(oe,.94),"--rd-hover":j(se,.98),"--rd-fg":j(ee),"--rd-fg-muted":j(ee,x?.72:.65),"--rd-border":ce,"--rd-accent":j(le),"--rd-accent-bg":j(le,x?.2:.14),"--rd-accent-border":j(le,x?.55:.45),"--rd-shadow":x?`0 4px 16px rgba(0, 0, 0, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.06)`:`0 4px 14px rgba(15, 23, 42, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.9)`};for(let[t,n]of Object.entries(ue))Tn[t]!==n&&(Tn[t]=n,e.style.setProperty(t,n))}catch{}}function hr(){wn||(wn=requestAnimationFrame(()=>{wn=0,mr()}))}var gr=`better-tavern-ui:stats:v1`,_r=`st-modern-ui:stats:v1`,vr=`better-tavern-ui:last-session:v1`,yr=`st-modern-ui:last-session:v1`,br=null,xr=0,Sr=Date.now(),Cr=0,wr=!1,Tr=0,Er=0,ei=null,ti=null,ni=new Set;function ri(){if(br)return br;try{let e=localStorage.getItem(gr)??localStorage.getItem(_r);br=JSON.parse(e??`{}`)??{},e&&!localStorage.getItem(gr)&&localStorage.setItem(gr,e)}catch{br={}}return br}function ii(){Tr&&(clearTimeout(Tr),Tr=0),Er&&typeof cancelIdleCallback==`function`&&(cancelIdleCallback(Er),Er=0)}function ai(){if(ii(),wr&&br){wr=!1;try{localStorage.setItem(gr,JSON.stringify(br))}catch{}}}function oi(){br&&(wr=!0,Tr||Er||(Tr=window.setTimeout(()=>{Tr=0,typeof requestIdleCallback==`function`?Er=requestIdleCallback(()=>{Er=0,ai()},{timeout:2500}):ai()},1500)))}function si(e){let t=ri();return t[e]||(t[e]={playSeconds:0,totalChars:0,charChars:0,userChars:0,msgCount:0,chatCount:0,lastChatFile:``,chats:{},updatedAt:0}),t[e].chats||(t[e].chats={}),t[e]}function ci(){for(let e of[...ni])try{e()}catch{}}function li(){ii(),wr=!1,br={};try{localStorage.removeItem(gr),localStorage.removeItem(_r),localStorage.removeItem(vr),localStorage.removeItem(yr)}catch{}ci()}function ui({avatar:e,name:t,chat:n}){if(!e)return;let r={avatar:e,name:t??``,chat:n??``,at:Date.now()};try{localStorage.setItem(vr,JSON.stringify(r))}catch{}ue(r)}function di(){let e=null;try{let t=localStorage.getItem(vr)??localStorage.getItem(yr),n=JSON.parse(t??`null`);t&&!localStorage.getItem(vr)&&localStorage.setItem(vr,t),n?.avatar&&(e=n)}catch{e=null}let t=le();return t&&(!e||(Number(t.at)||0)>=(Number(e.at)||0))?t:e}var fi=/<think>[\s\S]*?<\/think>/gi,pi=/<thinking>[\s\S]*?<\/thinking>/gi,mi=/<style[\s\S]*?<\/style>/gi,hi=/<script[\s\S]*?<\/script>/gi,gi=/<[^>]+>/g,_i=/\s+/g,vi=0,yi=0;function bi(e){if(!e)return 0;let t=String(e);return t.indexOf(`<`)===-1?t.replace(_i,``).length:t.replace(fi,``).replace(pi,``).replace(mi,``).replace(hi,``).replace(gi,``).replace(_i,``).length}function xi(e){if(!Array.isArray(e))return{totalChars:0,charChars:0,userChars:0,msgCount:0};let t=0,n=0,r=0;for(let i of e){if(!i||typeof i!=`object`||i.is_system||typeof i.mes!=`string`||`chat_metadata`in i&&!(`mes`in i))continue;let e=bi(i.mes);r+=1,i.is_user?n+=e:t+=e}return{totalChars:t+n,charChars:t,userChars:n,msgCount:r}}function Si(e=1200){vi&&clearTimeout(vi),yi&&typeof cancelIdleCallback==`function`&&(cancelIdleCallback(yi),yi=0),vi=window.setTimeout(()=>{vi=0;let e=()=>{yi=0,Ci()};typeof requestIdleCallback==`function`?yi=requestIdleCallback(e,{timeout:2e3}):e()},e)}function Ci(){vi&&(clearTimeout(vi),vi=0),yi&&typeof cancelIdleCallback==`function`&&(cancelIdleCallback(yi),yi=0);let e=m(),t=Number(e?.characterId),n=Number.isFinite(t)?e?.characters?.[t]:null;if(!n?.avatar)return null;let r=String(e.chatId??n.chat??``).replace(/\.jsonl$/i,``),i=xi(e.chat),a=si(n.avatar);return r&&(a.chats[r]={...i,updatedAt:Date.now()},a.lastChatFile=r),wi(a,i),a.updatedAt=Date.now(),oi(),ui({avatar:n.avatar,name:n.name,chat:r}),ci(),a}function wi(e,t=null,{zeroWhenEmpty:n=!1}={}){let r=Object.values(e.chats??{});if(r.length===0){t?(e.totalChars=t.totalChars,e.charChars=t.charChars,e.userChars=t.userChars,e.msgCount=t.msgCount):n&&(e.totalChars=0,e.charChars=0,e.userChars=0,e.msgCount=0,e.chatCount=0);return}let i=0,a=0,o=0,s=0;for(let e of r)i+=Number(e.totalChars)||0,a+=Number(e.charChars)||0,o+=Number(e.userChars)||0,s+=Number(e.msgCount)||0;e.totalChars=i,e.charChars=a,e.userChars=o,e.msgCount=s,e.chatCount=Math.max(e.chatCount||0,r.length)}function Ti(e,t){if(!e||!t)return;let n=String(t).replace(/\.jsonl$/i,``).trim();if(!n)return;let r=ri()[e];r&&(r.chats&&Object.prototype.hasOwnProperty.call(r.chats,n)&&delete r.chats[n],r.lastChatFile===n&&(r.lastChatFile=``),r.chatCount=Math.max(0,(Number(r.chatCount)||0)-1),wi(r,null,{zeroWhenEmpty:!0}),r.updatedAt=Date.now(),oi());let i=di();i?.avatar===e&&String(i.chat??``).replace(/\.jsonl$/i,``).trim()===n&&ui({avatar:i.avatar,name:i.name,chat:``}),ci()}function Ei(e,t,n){if(!e||!t||!n)return;let r=String(t).replace(/\.jsonl$/i,``).trim(),i=String(n).replace(/\.jsonl$/i,``).trim();if(!r||!i||r===i)return;let a=ri()[e];a&&(a.chats&&Object.prototype.hasOwnProperty.call(a.chats,r)&&(a.chats[i]=a.chats[r],delete a.chats[r]),a.lastChatFile===r&&(a.lastChatFile=i),a.updatedAt=Date.now(),oi());let o=di();o?.avatar===e&&String(o.chat??``).replace(/\.jsonl$/i,``).trim()===r&&ui({avatar:o.avatar,name:o.name,chat:i}),ci()}function ea(e){if(!e)return null;let t=ri()[e];if(!t)return null;let n=Number(t.totalChars)||0,r=Number(t.charChars)||0,i=Number(t.userChars)||0,a=n>0?Math.round(r/n*100):0,o=n>0?100-a:0;return{playSeconds:Number(t.playSeconds)||0,totalChars:n,charChars:r,userChars:i,charPct:a,userPct:o,msgCount:Number(t.msgCount)||0,chatCount:Number(t.chatCount)||0,lastChatFile:t.lastChatFile||``,chats:t.chats||{}}}function ta(e){let t=Number(e)||0;return t<=0?``:t>=1e4?`${(t/1e4).toFixed(t>=1e5?0:1)}万字`:`${t.toLocaleString(`zh-CN`)}字`}function na(e){let t=Math.floor(Number(e)||0);if(t<=0)return``;if(t<60)return`<1分钟`;let n=Math.floor(t/60);if(n<60)return`${n}分钟`;let r=Math.floor(n/60),i=n%60;return r>=10||i===0?`${r}小时`:`${r}时${i}分`}async function ra(e){let t=m();if(!t||!e?.avatar)return[];let n=typeof t.getRequestHeaders==`function`?t.getRequestHeaders():{"Content-Type":`application/json`},r=await fetch(`/api/chats/search`,{method:`POST`,headers:n,body:JSON.stringify({query:``,avatar_url:e.avatar,group_id:null})});if(!r.ok)return[];let i=await r.json();if(!Array.isArray(i))return[];let a=si(e.avatar);return a.chatCount=i.length,oi(),i.map(e=>{let t=String(e.file_name??``).replace(/\.jsonl$/i,``),n=/branch|checkpoint|fork/i.test(t);return{fileName:t,rawFileName:e.file_name,fileSize:e.file_size??``,messageCount:Number(e.message_count??e.chat_items)||0,preview:String(e.preview_message??e.mes??``).trim(),lastMes:e.last_mes??``,isBranch:n}})}async function ia(e,t=null){let n=m();if(!n||!e?.avatar)return null;let r=Array.isArray(t)?t:await ra(e),i=si(e.avatar),a=new Set(r.map(e=>e.fileName));if(i.chats&&typeof i.chats==`object`)for(let e of Object.keys(i.chats))a.has(e)||delete i.chats[e];i.chatCount=r.length;let o=typeof n.getRequestHeaders==`function`?n.getRequestHeaders():{"Content-Type":`application/json`},s=r.slice(0,12);for(let t of s){let n=i.chats[t.fileName];if(!(n&&n.fileSize===t.fileSize&&n.msgCount===t.messageCount&&n.totalChars>0))try{let n=await fetch(`/api/chats/get`,{method:`POST`,headers:o,body:JSON.stringify({ch_name:e.name,file_name:t.fileName,avatar_url:e.avatar})});if(!n.ok)continue;let r=await n.json();if(!Array.isArray(r))continue;let a=xi(r);i.chats[t.fileName]={...a,fileSize:t.fileSize,updatedAt:Date.now()}}catch{}}return wi(i,null,{zeroWhenEmpty:!0}),i.chatCount=r.length,i.updatedAt=Date.now(),oi(),ci(),ea(e.avatar)}function aa(){Sr=Date.now()}function oa(){let e=Date.now();if(!Cr){Cr=e;return}let t=Math.round((e-Cr)/1e3);if(Cr=e,t<=0||t>120||document.visibilityState!==`visible`||document.body.classList.contains(`st-shelf-open`)||e-Sr>18e4)return;let n=m(),r=Number(n?.characterId),i=Number.isFinite(r)?n?.characters?.[r]:null;if(!i?.avatar)return;let a=si(i.avatar);a.playSeconds=(Number(a.playSeconds)||0)+t,a.updatedAt=e,oi()}function sa(){if(!xr){Cr=Date.now(),Sr=Date.now();for(let e of[`pointerdown`,`keydown`,`wheel`])window.addEventListener(e,aa,{passive:!0});ei=()=>{document.visibilityState===`hidden`?(oa(),ai()):Cr=Date.now()},ti=()=>{oa(),ai()},document.addEventListener(`visibilitychange`,ei),window.addEventListener(`pagehide`,ti),xr=window.setInterval(oa,15e3)}}function ca(){oa(),ai(),vi&&(clearTimeout(vi),vi=0),yi&&typeof cancelIdleCallback==`function`&&(cancelIdleCallback(yi),yi=0),xr&&(window.clearInterval(xr),xr=0);for(let e of[`pointerdown`,`keydown`,`wheel`])window.removeEventListener(e,aa);ei&&(document.removeEventListener(`visibilitychange`,ei),ei=null),ti&&(window.removeEventListener(`pagehide`,ti),ti=null)}var la=`better-tavern-ui:bench-diversify`,ua=`苍穹.暮色.绯红.银月.深渊.星海.雾港.极夜.琉璃.青冥.余烬.静默.逆光.浮空.霜林.永昼.幻梦.绯樱.残响.破晓.Astral.Velvet.Crimson.Silver.Hollow.Shattered.Verdant.Silent`.split(`.`),da=`观测日志.编年史.回廊.约定.契约.酒馆.纪元.手记.档案.诗篇.幻境.守望者.旅人.继承者.学院.庄园.迷城.往事.灯塔.列车.Covenant.Nocturne.Chronicle.Archive.Sanctuary.Requiem.Vanguard.Eden`.split(`.`),fa=[`夜桜の記憶`,`白銀の契約`,`星屑の箱庭`,`紅蓮の輪舞`,`蒼穹の旅路`,`黄昏の図書館`,`黎明の聖域`,`幽玄の詩`],pa=`...灰心鼬.奶龙王.时之写卡器.遥远的他.云璃.泉此方.路西法酱.black and white.大辰辰皇工作区.KuroNeko.StarForge.EchoLab.Moriarty.Lumiere.NoctisWorkshop.Vespera.AetherInk.SoraStudio.YukiSora.ChronoCraft.PaperMoon.VelvetPen.NightOwl`.split(`.`),ma=new WeakSet;function ha(e){try{if(e?.extensionSettings?.better_tavern_ui?.benchDiversify===!0)return!0}catch{}try{return globalThis.localStorage?.getItem(la)===`1`}catch{return!1}}function ga(e){let t=0x811c9dc5;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}function _a(e){let t=e+0x6d2b79f5|0;return t=Math.imul(t^t>>>15,1|t),(((t^=t+Math.imul(t^t>>>7,61|t))^t>>>14)>>>0)/4294967296}function va(e,t,n){let r=n%5,i=String(e).padStart(4,`0`),a=ua[n%ua.length],o=da[(n>>>5)%da.length],s=String(t||`角色卡`).replace(/[\r\n]+/g,` `).trim().slice(0,10);return r===0?`${a}${o} · ${s} [${i}]`:r===1?`${a} ${o} #${i}`:r===2?`${s}｜${a}${o}·${i}`:r===3?`${fa[(n>>>8)%fa.length]} · ${s} (${i})`:`【${a}】${o}_${i}`}function ya(e){if(!e||!Array.isArray(e.characters)||e.characters.length===0||!ha(e))return!1;let t=Date.now(),n=e.characters,r=e?.extensionSettings?.better_tavern_ui?.benchWorldPool,i=Array.isArray(r)&&r.length>0?r:[];if(i.length===0){let e=new Set;for(let t of n){let n=t?.data?.extensions?.world;n&&!e.has(n)&&(e.add(n),i.push(n))}}let a=0;for(let e=0;e<n.length;e++){let r=n[e];if(!r||typeof r!=`object`||ma.has(r))continue;let o=String(r.avatar??``),s=o.match(/^BT_(\d+)__/i);if(!s){ma.add(r);continue}let c=Number.parseInt(s[1],10)||e+1,l=ga(o)^Math.imul(c,0x9e3779b1),u=_a(l),d=_a(l^0x9e3779b9),f=_a(l^0x85ebca6b),p=_a(l^0xc2b2ae35),m=va(c,r.name||r.data?.name||``,l>>>0),h=pa[(l>>>3)%pa.length],g=u<.14,_=t-Math.floor(d*730*86400*1e3),v=f<.45,y=v?t-Math.floor(p**2*360*86400*1e3):0;r.name=m,r.creator=h,r.fav=g,r.date_added=_,r.create_date=new Date(_).toISOString(),r.date_last_chat=y,r.chat_size=v?Math.floor((u+.05)*45e5):0,r.data_size=Math.floor(180+d**2*18e4),r.data&&typeof r.data==`object`||(r.data={}),r.data.name=m,r.data.creator=h,r.data.extensions&&typeof r.data.extensions==`object`||(r.data.extensions={}),r.data.extensions.fav=g,i.length>0&&(f<.84?r.data.extensions.world=i[(l>>>4)%i.length]:r.data.extensions.world=``),ma.add(r),a++}return a>0}var ba=`st-ws-favorites`,xa=new Set([`ai-config-button`,`sys-settings-button`,`advanced-formatting-button`,`WI-SP-button`,`user-settings-button`,`backgrounds-button`,`extensions-settings-button`,`persona-management-button`,`rightNavHolder`]),Sa=`better-tavern-ui:ws-outline-prefs:v1`,Ca=new Set([`extensions_settings`,`extensions_settings2`,`user-settings-block-content`,`rm_extensions_block`,`left-nav-panel`,`user-settings-block`,`AdvancedFormatting`]),wa=null,Ta=new Set;function Ea(){if(wa)return wa;try{let e=localStorage.getItem(Sa),t=e?JSON.parse(e):null;if(t&&typeof t==`object`&&!Array.isArray(t))return wa={modules:t.modules&&typeof t.modules==`object`&&!Array.isArray(t.modules)?t.modules:{},favorites:Array.isArray(t.favorites)?t.favorites.filter(e=>e&&typeof e.key==`string`&&typeof e.moduleId==`string`&&typeof e.itemKey==`string`):[]}}catch{}return wa={modules:{},favorites:[]}}function eo(){if(wa)try{localStorage.setItem(Sa,JSON.stringify(wa))}catch{}}function to(){let e=ro().length;for(let t of[...Ta])try{t(e)}catch{}}function no(e){return typeof e==`function`?(Ta.add(e),()=>Ta.delete(e)):()=>{}}function ro(){return Ea().favorites}function io(){return Ea().favorites.length}function ao(e,t){return`${e}::${t}`}function oo(e,t){let n=ao(e,t);return Ea().favorites.some(e=>e.key===n)}function so({moduleId:e,itemKey:t,label:n,kind:r=`anchor`,parentKey:i=``,icon:a=``,toolSource:o=``}){if(!e||!t)return!1;let s=Ea(),c=ao(e,t),l=s.favorites.findIndex(e=>e.key===c),u=!1;return l>=0?s.favorites.splice(l,1):(s.favorites.push({key:c,moduleId:e,itemKey:t,label:String(n||``).trim()||t,kind:r,parentKey:i||``,icon:a||``,toolSource:o||``}),u=!0),eo(),to(),u}function co(e){let t=Ea(),n=t.favorites.findIndex(t=>t.key===e);return n<0?!1:(t.favorites.splice(n,1),eo(),to(),!0)}function lo(e,t,n){if(!e||!t||!n)return;let r=Ea(),i=ao(e,t),a=r.favorites.find(e=>e.key===i);a&&a.label!==n&&(a.label=n,eo())}function uo(e){if(!Array.isArray(e)||e.length===0)return;let t=Ea(),n=new Map(t.favorites.map(e=>[e.key,e])),r=[],i=new Set;for(let t of e){let e=n.get(t);e&&!i.has(t)&&(i.add(t),r.push(e))}for(let e of t.favorites)i.has(e.key)||r.push(e);t.favorites=r,eo(),to()}function fo(e){let t=Ea();t.modules[e]&&typeof t.modules[e]==`object`||(t.modules[e]={order:[],hidden:[]});let n=t.modules[e];return Array.isArray(n.order)||(n.order=[]),Array.isArray(n.hidden)||(n.hidden=[]),n}function po(e){let t=Ea().modules[e];return!t||typeof t!=`object`?{order:[],hidden:[]}:{order:Array.isArray(t.order)?t.order:[],hidden:Array.isArray(t.hidden)?t.hidden:[]}}function mo(e){let t=po(e);return t.order.length>0||t.hidden.length>0}function ho(e,t){if(!e||!Array.isArray(t))return;let n=fo(e),r=[],i=new Set;for(let e of t)typeof e==`string`&&e&&!i.has(e)&&(i.add(e),r.push(e));for(let e of n.order)typeof e==`string`&&e&&!i.has(e)&&(i.add(e),r.push(e));n.order=r,eo()}function go(e,t,n){if(!e||!t)return;let r=fo(e),i=r.hidden.indexOf(t);n?i<0&&r.hidden.push(t):i>=0&&r.hidden.splice(i,1),eo()}function _o(e){if(!e)return;let t=Ea();Object.hasOwn(t.modules,e)&&(delete t.modules[e],eo())}function vo(e,t=``){if(e.id===`__top__`||e.id===`us-top`||e.kind===`tt-assistant`)return`id:${e.id}`;let n=e.el,r=String(e.label||``).trim().toLowerCase();if(d(n)){let t=n.id||``;if(t&&!Ca.has(t))return`el:${t}`;let i=(n.hasAttribute(`script_id`)?n:n.closest?.(`[script_id]`))?.getAttribute?.(`script_id`)||``;if(i)return`script:${i}:${r||e.kind}`}return`${e.kind===`anchor-sub`&&t?`sub:${t}:`:`lbl:${e.kind}:`}${r||e.id}`}function yo(e){return!(!e||e.id!==`__top__`&&e.id!==`us-top`&&e.kind!==`tt-assistant`)}function bo(e,t){if(!Array.isArray(t)||t.length===0)return[];let n=[],r=[],i=null,a=new Map,o=e=>{let t=(a.get(e)||0)+1;return a.set(e,t),t===1?e:`${e}#${t}`};for(let e of t)if(yo(e)){let t=o(vo(e));n.push({...e,key:t,parentKey:``,hidden:!1,pinnedTop:!0}),i=null}else if(e.kind===`anchor-sub`&&i){let t=o(vo(e,i.primary.key));i.subs.push({...e,key:t,parentKey:i.primary.key,hidden:!1,pinnedTop:!1})}else{let t=o(vo(e));i={primary:{...e,key:t,parentKey:``,hidden:!1,pinnedTop:!1},subs:[]},r.push(i)}let s=po(e),c=new Map;s.order.forEach((e,t)=>c.set(e,t));let l=new Set(s.hidden),u=e=>{let t=e.map((e,t)=>({entry:e,idx:t,pos:c.has(e.key)?c.get(e.key):2**53-1}));return t.sort((e,t)=>e.pos-t.pos||e.idx-t.idx),t.map(e=>e.entry)},d=r.map((e,t)=>{e.primary.hidden=l.has(e.primary.key);for(let t of e.subs)t.hidden=l.has(t.key);let n=u(e.subs.filter(e=>!e.hidden)),r=u(e.subs.filter(e=>e.hidden));return e.subs=[...n,...r],{block:e,idx:t,hidden:e.primary.hidden,pos:c.has(e.primary.key)?c.get(e.primary.key):2**53-1}});d.sort((e,t)=>e.hidden===t.hidden?e.pos-t.pos||e.idx-t.idx:e.hidden?1:-1);let f=[...n];for(let{block:e}of d){f.push(e.primary);for(let t of e.subs)f.push({...t,groupHidden:e.primary.hidden})}return f}function xo(e){return d(e)?e.classList.contains(`inline-drawer`)||e.classList.contains(`st-ws-sec-block`)||e.classList.contains(`st-set-card`)||e.id===`completion_prompt_manager`?!1:e.matches(`h1, h2, h3, h4, h5, .standoutHeader, .title_restorable, .st-set-subhead`):!0}function So(e){if(!d(e))return!1;if(e.classList.contains(`st-ws-ext-flat-cols`)||e.classList.contains(`st-ws-stack-cols`)||e.classList.contains(`st-set-page`))return!0;let t=getComputedStyle(e);return t.display===`block`||t.display===`flex`&&t.flexDirection===`column`}function Co(e,t,n,r){if(!d(e)||xo(e))return null;if(n===`extensions`&&d(r)&&r.contains(e)){let t=e.parentElement;for(;t&&t!==r&&(t.id===`extensions_settings`||t.id===`extensions_settings2`||getComputedStyle(t).display===`contents`);)t=t.parentElement;if(t===r)return{host:r,itemEl:e}}let i=e.parentElement;return!d(i)||t&&!t.contains(i)&&i!==t||!So(i)?null:{host:i,itemEl:e}}function wo(e){if(d(e)){e.classList.remove(`st-ws-ext-flat-cols`,`st-ws-order-parent`,`st-ws-order-item`,`st-ws-block-hidden`,`st-ws-sec-collapsed`),e.style.removeProperty(`--btu-ws-order`);for(let t of e.querySelectorAll(`.st-ws-ext-flat-cols, .st-ws-order-parent, .st-ws-order-item, .st-ws-block-hidden, .st-ws-sec-collapsed`))t.classList.remove(`st-ws-ext-flat-cols`,`st-ws-order-parent`,`st-ws-order-item`,`st-ws-block-hidden`,`st-ws-sec-collapsed`),t.style.removeProperty(`--btu-ws-order`)}}function To({scope:e,mode:t,items:n,setDrawerOpen:r}){if(!d(e)||!Array.isArray(n))return;wo(e);let i=n.some(e=>e.hidden);if(!(n.length>1)&&!i)return;let a=null;if(t===`extensions`){let t=e.querySelector(`#extensions_settings`),n=e.querySelector(`#extensions_settings2`),r=t?.parentElement||n?.parentElement;d(r)&&r!==e&&(a=r)}let o=new Map,s=0;for(let r of n){if(r.pinnedTop||!d(r.el))continue;let n=Co(r.el,e,t,a);if(!n)continue;let{host:i,itemEl:c}=n;o.has(i)||o.set(i,[]);let l=o.get(i);l.some(e=>e.itemEl===c)||l.push({itemEl:c,item:r,seq:++s})}for(let[e,t]of o){if(!(t.some(e=>e.item.hidden)||Eo(t.map(e=>e.itemEl))))continue;e===a?e.classList.add(`st-ws-ext-flat-cols`):e.classList.add(`st-ws-order-parent`);let n=100,i=9e4;for(let{itemEl:e,item:a}of t){let t=a.hidden?++i:++n;e.classList.add(`st-ws-order-item`),e.style.setProperty(`--btu-ws-order`,String(t)),a.hidden&&(e.classList.add(`st-ws-block-hidden`),es(e,r))}}}function Eo(e){if(e.length<2)return!1;for(let t=1;t<e.length;t++)if(e[t-1].compareDocumentPosition(e[t])&Node.DOCUMENT_POSITION_PRECEDING)return!0;return!1}function es(e,t){if(!d(e))return;if(e.classList.contains(`inline-drawer`)){t?.(e,!1);return}if(e.tagName?.toUpperCase()===`DETAILS`){e.open=!1;return}let n=e.querySelector(`:scope > .inline-drawer`)||e.querySelector(`.inline-drawer`);d(n)&&!e.classList.contains(`st-ws-sec-block`)?t?.(n,!1):(e.classList.contains(`st-ws-sec-block`)||e.classList.contains(`st-set-card`))&&e.classList.add(`st-ws-sec-collapsed`)}var ts=[`style/core.css`],ns=[`style/tokens.css`,`style/chrome.css`,`style/shelf.css`],rs=[`st-dragging-card`,`st-dragging-tag`,`st-dragging-wi-book`,`st-dragging-wi-group`],is=[`application/x-st-char-idx`,`application/x-st-char-avatars`,`application/x-st-tag-ids`,`application/x-st-wi-books`,`application/x-st-wi-groups`],as=`[data-drop-tag], [data-drop-fav], [data-drop-create-tag], [data-drop-tag-order], [data-drop-delete-chars], [data-drop-delete-tags], [data-idx], [data-drop-wi-group], [data-drop-wi-create-group], [data-drop-wi-global], [data-drop-wi-group-order], [data-drop-delete-wi]`,os=null,ss=`0`,cs=!0,ls=``,us=0,M=0,ds=new Map,fs=new Map,ps=new Set;function ms(e,t,{beforeSkin:n=!1}={}){if(ds.get(e)?.isConnected)return Promise.resolve();let r=us,i=document.createElement(`link`);i.rel=`stylesheet`,i.dataset.stModernUi=e;let a=os||new URL(`./`,String(import.meta.url));i.href=`${new URL(e,a).href}?b=${encodeURIComponent(t||ls||ss)}`;let o=new Promise(t=>{i.onload=()=>{r!==us&&i.remove(),t()},i.onerror=()=>{console.warn(`[BetterTavern UI] 样式加载失败:`,e),r!==us&&i.remove(),t()}});if(n){let e=document.head.querySelector(`#st-modern-skin-vars, link[data-st-modern-skin-css]`);e?document.head.insertBefore(i,e):document.head.appendChild(i)}else document.head.appendChild(i);return ds.set(e,i),o}async function hs({forceBust:e=!1,bust:t=``}={}){let n=t||(e?`${ss}+${Date.now().toString(36)}`:ss);ls=n,await Promise.all((cs?ts:ns).map(e=>ms(e,n)))}function gs(e){ps.add(e);let t=fs.get(e);if(t)return t;let n=ms(e,ls||ss,{beforeSkin:!0});return fs.set(e,n),n}function _s({resetLazyCss:e=!0}={}){us+=1;for(let e of ds.values())e.remove();ds.clear(),fs.clear(),e&&ps.clear()}async function vs(){let e=[...ps];_s({resetLazyCss:!1});let t=`${ss}+${Date.now().toString(36)}`;ls=t,await Promise.all([hs({bust:t}),...e.map(e=>ms(e,t,{beforeSkin:!0}))])}var ys=null,bs=null;function xs(e){let t=Math.round(Number(e));return Number.isFinite(t)?Math.min(28,Math.max(2,t)):10}function Ss(){return ys?Promise.resolve(ys):(bs||(bs=a(()=>import(`./chunks/fast-blur.BjAyr-D7.js`).then(e=>(ys=e,e)),[],import.meta.url).catch(e=>(bs=null,console.error(`[BetterTavern UI] 加载快速模糊模块失败:`,e),null))),bs)}function Cs({enabled:e,radius:t}={}){if(!e)return ys?.syncFastBlur?.({enabled:!1,radius:t}),Promise.resolve();let n=M;return Ss().then(e=>{e&&n===M&&e.syncFastBlur({enabled:!0,radius:t})})}function ws(e){ys?.refreshFastBlur?.(e)}function Ts(e=10){return ys?ys.getFastBlurRadius():xs(e)}var Es=null,ec=null,tc=!1,nc=null,rc=!1,ic=0;function ac(e){if(rs.some(e=>document.body.classList.contains(e)))return!0;let t=e.dataTransfer?.types;if(!t)return!1;let n=[...t];return is.some(e=>n.includes(e))}function oc(e){if(ac(e))return!1;let t=e.dataTransfer?.types;if(!t||![...t].includes(`Files`))return!1;let n=e.dataTransfer?.items;return!(n&&n.length>0&&![...n].some(e=>e.kind===`file`))}function sc(e){!ac(e)&&oc(e)&&(e.preventDefault(),ic+=1,mc().then(e=>{e&&ic>0&&e.syncEarlyDragDepth?.(ic)}))}function cc(e){!ac(e)&&oc(e)&&(e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect=`copy`))}function lc(e){!ac(e)&&oc(e)&&(ic=Math.max(0,ic-1))}function uc(e){if(ac(e)){if(!e.target?.closest?.(as)){e.preventDefault(),e.stopPropagation();for(let e of rs)document.body.classList.remove(e)}return}if(!oc(e))return;e.preventDefault(),e.stopPropagation();let t=e.dataTransfer?.files?[...e.dataTransfer.files]:[];ic=0,t.length>0&&mc().then(e=>e?.importDroppedFiles?.(t))}function dc(){rc||(rc=!0,ic=0,window.addEventListener(`dragenter`,sc,!0),window.addEventListener(`dragover`,cc,!0),window.addEventListener(`dragleave`,lc,!0),window.addEventListener(`drop`,uc,!0))}function fc(){rc&&(rc=!1,ic=0,window.removeEventListener(`dragenter`,sc,!0),window.removeEventListener(`dragover`,cc,!0),window.removeEventListener(`dragleave`,lc,!0),window.removeEventListener(`drop`,uc,!0))}function pc(){return Es?Promise.resolve(Es):(ec||(ec=a(()=>import(`./chunks/importer.CP6wW8Md.js`).then(e=>(Es=e,e)),[],import.meta.url).catch(e=>(ec=null,console.error(`[BetterTavern UI] 加载导入模块失败:`,e),null))),ec)}async function mc(){let e=M,[,t]=await Promise.all([gs(`style/importer.css`),pc()]);return!t||e!==M?null:(tc||(fc(),t.mountImporter(nc??{}),tc=!0),t)}function hc(e={}){nc=e,tc||dc()}async function gc(e){(await mc())?.openImporter(e)}function _c(){tc&&Es?.closeImporter?.()}function vc(){return!!(tc&&Es?.isImporterOpen?.())}var yc=null,bc=null,xc=!1,Sc=null;function Cc(){return yc?Promise.resolve(yc):(bc||(bc=a(()=>import(`./chunks/detail.BIv8WvGs.js`).then(e=>(yc=e,e)),[],import.meta.url).catch(e=>(bc=null,console.error(`[BetterTavern UI] 加载角色详情模块失败:`,e),null))),bc)}async function wc(){let e=M,[,t]=await Promise.all([gs(`style/detail.css`),Cc()]);return!t||e!==M?null:(xc||(t.mount(Sc??{}),xc=!0),t)}function Tc(e={}){Sc=e}async function Ec(e,t){(await wc())?.open(e,t)}async function el(e){(await wc())?.openCurrent(e)}function tl(){xc&&yc?.close?.()}function nl(){return!!(xc&&yc?.isOpen?.())}function rl(){xc&&(yc?.unmount?.(),xc=!1),Sc=null}var il=null,al=null,ol=!1,sl=null;function cl(){return il?Promise.resolve(il):(al||(al=a(()=>import(`./chunks/timeline.rPW4oJm6.js`).then(e=>(il=e,e)),[],import.meta.url).catch(e=>(al=null,console.error(`[BetterTavern UI] 加载时间线模块失败:`,e),null))),al)}async function ll(){let e=M,[,t]=await Promise.all([gs(`style/timeline.css`),cl()]);return!t||e!==M?null:(ol||(t.mount(sl??{}),ol=!0),t)}function ul(e={}){sl=e}async function dl(e){(await ll())?.open(e)}function fl(){ol&&(il?.unmount?.(),ol=!1),sl=null}var pl=null,ml=null,hl=!1,gl=null;function _l(){return pl?Promise.resolve(pl):(ml||(ml=a(()=>import(`./chunks/workspace.DjVrrQ-0.js`).then(e=>(pl=e,e)),[],import.meta.url).catch(e=>(ml=null,console.error(`[BetterTavern UI] 加载设置工作台模块失败:`,e),null))),ml)}async function vl(){let e=M,[,t]=await Promise.all([gs(`style/workspace.css`),_l()]);return!t||e!==M?null:(hl||(t.mountWorkspace(gl??{}),hl=!0),t)}function yl(e={}){gl=e}async function bl(e,t){(await vl())?.openWorkspace(e,t)}function xl(){hl&&pl?.closeWorkspace?.()}function Sl(){return!!(hl&&pl?.handleWorkspaceBack?.())}function Cl(){return!!(hl&&pl?.isWorkspaceOpen?.())}function wl(){return hl?pl?.getActiveWorkspaceModule?.()??null:null}var Tl=null,El=null;function eu(){return Tl?Promise.resolve(Tl):(El||(El=a(()=>import(`./chunks/worldinfo.L8Y7LAE7.js`).then(e=>(Tl=e,e)),[],import.meta.url).catch(e=>(El=null,console.error(`[BetterTavern UI] 加载世界书模块失败:`,e),null))),El)}async function tu(e,t={}){let n=M,[,r]=await Promise.all([gs(`style/worldinfo.css`),eu()]);r&&n===M&&e?.isConnected&&wl()===`worldinfo`&&await r.mountWorldInfoView(e,t)}function nu(){Tl?.unmountWorldInfoView?.()}function ru(){return Tl?Tl.refreshWorldInfoView?.():void 0}function iu(){return!!Tl?.handleWorldInfoBack?.()}async function au(){return(await eu())?.syncNativeWorldInfoSelectUI?.()}async function ou(e,t){let n=await eu();if(!n)throw Error(`世界书模块加载失败`);return n.deleteWorldBooksSilently(e,t)}var su=null,cu=null,lu=!1,uu=null,du=null;function fu(){return uu?Promise.resolve(uu):(du||(du=a(()=>import(`./chunks/onboarding.CpV_EgX8.js`).then(e=>(uu=e,e)),[],import.meta.url).catch(e=>(du=null,console.error(`[BetterTavern UI] 加载首次引导模块失败:`,e),null))),du)}async function pu(e={}){let t=M,[,n]=await Promise.all([gs(`style/workspace.css`),fu()]);n&&t===M&&n.openOnboardingModal(e)}function mu(){return!!uu?.handleOnboardingBack?.()}function hu(){return su?Promise.resolve(su):(cu||(cu=a(()=>import(`./chunks/reader-tools.BAkyOeuY.js`).then(e=>(su=e,e)),[],import.meta.url).catch(e=>(cu=null,console.error(`[BetterTavern UI] 加载阅读划词模块失败:`,e),null))),cu)}async function gu(){let e=M,[,t]=await Promise.all([gs(`style/reader-tools.css`),hu()]);return!t||e!==M?null:(lu||(t.mountReaderTools(),lu=!0),t)}async function _u(e=`notes`,t={}){(await gu())?.openReaderDrawer?.(e,t)}function vu(){return!!(lu&&su?.handleReaderToolsBack?.())}function yu(){lu&&su?.notifyReaderMarksChanged?.()}var bu=0,xu=0;function Su(){bu&&(clearTimeout(bu),bu=0),xu&&typeof cancelIdleCallback==`function`&&(cancelIdleCallback(xu),xu=0)}function Cu(){if(navigator.connection?.saveData)return;Su();let e=M,t=()=>{bu=xu=0,e===M&&(Cc(),_l())};bu=window.setTimeout(()=>{bu=0,e===M&&(typeof requestIdleCallback==`function`?xu=requestIdleCallback(t,{timeout:3e3}):t())},1800)}function wu(){M+=1,Su(),fc(),tc&&(Es?.unmountImporter?.(),tc=!1),nc=null,rl(),fl(),hl&&(pl?.unmountWorkspace?.(),hl=!1),gl=null,nu(),lu&&(su?.unmountReaderTools?.(),lu=!1),uu?.closeOnboardingModal?.(),ys?.unmountFastBlur?.()}var Tu=new Set(`st-rail.st-rail-menu.st-shelf.st-workspace.st-detail.st-timeline-modal.st-read-left.st-read-right.st-read-jumps.st-read-more.st-read-hint.st-read-sel-bar.st-read-note-pop.st-read-drawer.st-import-modal.st-drop-veil.st-update-modal.st-tag-manager.st-batch-tag-modal.st-batch-del-modal.st-batch-lore-modal.st-wi-group-modal.st-wi-transfer-modal.st-wi-apply-order-modal.st-wi-del-modal.st-settings-confirm-modal.st-fast-blur-layer.st-glass-bg.st-glass-rain-top`.split(`.`)),Eu=new Set(`bg1.bg2.bg_custom.top-bar.top-settings-holder.sheld.chat.form_sheld.movingDivs.expression-wrapper.visual-novel-wrapper.toast-container.shadow_popup.dialogue_popup.shadow_select_chat_popup.select_chat_popup.character_popup.world_popup.options.extensionsMenu.character_context_menu.export_format_popup.completion_prompt_manager_popup.logprobsViewer.preloader.curtain.loading_overlay.drag_drop_overlay`.split(`.`)),ed=new Set([`SCRIPT`,`STYLE`,`LINK`,`META`,`TEMPLATE`,`DIALOG`,`AUDIO`,`VIDEO`,`CANVAS`,`SVG`,`IFRAME`]),td=[`popup`,`select2-container`,`select2-dropdown`,`toast`,`tooltip`,`tippy-box`,`ui-tooltip`,`modal`,`backdrop`,`overlay`,`drawer-content`,`actionButtonsModal`,`list-group`,`context-menu`,`st-chatu8-modal-backdrop`],nd=/(^|[-_])(fab|float|floating|ball|orb|bubble|dock|quick[-_]?btn|widget[-_]?btn|toggle[-_]?btn)([-_]|$)|ui-draggable/i,rd=new Set,id=!1,ad=!0,od=null,sd=null,cd=0,ld=[],ud=()=>document.getElementById(`st-read-left`),dd=()=>document.getElementById(`st-read-right`),fd=()=>document.body.classList.contains(`st-read-edge-mode`);function pd(e){if(!d(e)||ed.has(e.tagName.toUpperCase()))return!0;let t=e.id||``;if(Tu.has(t)||Eu.has(t))return!0;let n=(e.getAttribute(`role`)||``).toLowerCase();if(n===`dialog`||n===`alertdialog`||e.getAttribute(`aria-modal`)===`true`)return!0;for(let t of td)if(e.classList.contains(t))return!0;return!1}function md(e){return{w:e.offsetWidth||Math.round(e.getBoundingClientRect().width)||0,h:e.offsetHeight||Math.round(e.getBoundingClientRect().height)||0}}function hd(e,t){return e>=20&&e<=150&&t>=20&&t<=110&&e*t<=11e3}function gd(e){if(pd(e))return!1;let t=rd.has(e);if(e.hidden)return!1;let n=getComputedStyle(e);if(n.display===`none`)return!1;let r=Number.parseInt(n.zIndex,10),i=Number.isFinite(r)?r:0;if(!t&&n.position!==`fixed`&&!(n.position===`absolute`&&i>=50))return!1;let{w:a,h:o}=md(e);if(!hd(a,o))return!1;if(t)return!0;let s=`${e.id||``} ${typeof e.className==`string`?e.className:``}`;if(nd.test(s))return!0;let c=e.tagName.toUpperCase(),l=(e.getAttribute(`role`)||``).toLowerCase();return!(n.cursor!==`pointer`&&n.cursor!==`grab`&&n.cursor!==`move`&&c!==`BUTTON`&&l!==`button`||i<10||(e.textContent||``).trim().length>10)}function _d(e){rd.has(e)||(rd.add(e),e.dataset.btuFloatManaged=`1`,sd?.observe(e))}function vd(e){rd.has(e)&&(rd.delete(e),sd?.unobserve(e),delete e.dataset.btuFloatManaged,e.style.removeProperty(`--btu-float-x`),e.style.removeProperty(`--btu-float-y`))}function yd(){for(let e of[...rd])vd(e)}function bd(){let e=[];for(let t of[ud?.(),dd?.()]){if(!t)continue;let n=t.querySelector(`.st-rl-panel, .st-rr-panel`);if(!d(n))continue;let r=getComputedStyle(n);if(r.display===`none`||r.visibility===`hidden`)continue;let i=n.getBoundingClientRect();i.width>0&&i.height>0&&e.push({x:i.left,y:i.top,w:i.width,h:i.height})}return e}function xd(){let e=fd(),t=ud?.(),n=t?.querySelector(`.st-rl-panel`),r=window.innerWidth||390,i=document.getElementById(`form_sheld`)?.getBoundingClientRect(),a=i&&i.height>0&&i.top>120?i.top:window.innerHeight,o=8,s=46,c=e?256:214,l=14,u=bd();if(e){let e=t&&Number.parseFloat(getComputedStyle(t).scrollMarginTop)||0;l=Math.max(14,e+10);for(let e of u)e.y<=l+24&&e.w>100&&(l=Math.max(l,Math.round(e.y+e.h+10)));if(n&&t?.dataset.dir!==`horizontal`){let e=n.getBoundingClientRect();e.height>40&&e.left<r*.4&&e.bottom+64<a?(o=Math.round(e.left),s=Math.max(36,Math.round(e.width)),c=Math.round(e.bottom+10)):c=l}else c=l}else{let e=document.getElementById(`sheld`)?.getBoundingClientRect(),i=e&&e.width>=120?Math.max(8,Math.round(e.left-s-12)):12;if(n&&t?.dataset.dir!==`horizontal`){let e=n.getBoundingClientRect();e.height>40&&e.left<r*.45&&e.bottom+64<a?(o=Math.round(e.left),s=Math.max(36,Math.round(e.width)),c=Math.round(e.bottom+12)):(o=i,c=l)}else o=i,c=l;for(let e of u)e.y<=l+24&&e.w>100&&o<e.x+e.w+8&&o+s>e.x-8&&(l=Math.max(l,Math.round(e.y+e.h+10)),c=Math.max(c,l))}let d=Math.max(c+60,Math.round(a-14));return{colLeft:o,colWidth:s,startY:c,minSafeY:l,maxBottom:d,obstacles:u}}function Sd(){if(!ad||rd.size===0)return;let{colLeft:e,colWidth:t,startY:n,minSafeY:r,maxBottom:i,obstacles:a}=xd(),o=window.innerWidth,s=[],c=[];for(let e of[...rd]){if(!e.isConnected||e.parentElement!==document.body){s.push(e);continue}if(e.hidden||e.style.display===`none`)continue;let{w:t,h:n}=md(e);hd(t,n)?c.push({el:e,w:t,h:n}):s.push(e)}let l=e,u=n,d=t,f=[];for(let{el:e,w:s,h:p}of c){u>n&&u+p>i?(l+=Math.max(t,d)+10,u=r,d=s):d=Math.max(d,s);let c=Math.max(6,Math.round(l+Math.max(0,(t-s)/2))),m=Math.max(6,o-s-8);if(c=Math.min(c,m),a.length>0)for(let e=0;e<6;e++){let e=a.find(e=>_t({x:c,y:u,w:s,h:p},e,8));if(!e)break;let t=Math.round(e.y+e.h+8);t+p<=i?u=t:((l=Math.round(e.x+e.w+10))+s>o-8&&(l=Math.max(6,Math.round(e.x-s-10))),c=Math.max(6,Math.min(m,l)),u=r,d=s)}f.push({el:e,x:c,y:Math.round(u)}),u+=p+10}for(let e of s)vd(e);for(let{el:e,x:t,y:n}of f)e.style.setProperty(`--btu-float-x`,`${t}px`),e.style.setProperty(`--btu-float-y`,`${n}px`)}function Cd(){if(!id)return;if(!ad){yd();return}let e=[];for(let t of[...rd]){if(!t.isConnected||t.parentElement!==document.body){e.push(t);continue}if(t.hidden||t.style.display===`none`)continue;let{w:n,h:r}=md(t);hd(n,r)||e.push(t)}let t=[];for(let e of document.body.children)d(e)&&(rd.has(e)||gd(e)&&t.push(e));for(let t of e)vd(t);for(let e of t)_d(e);(function(){let e=document.body.classList;return!!(e.contains(`st-shelf-open`)||e.contains(`st-ws-open`)||e.contains(`st-read-edge-mode`)&&e.contains(`st-read-edge-collapsed`))})()||Sd()}function wd(){id&&(cd&&cancelAnimationFrame(cd),cd=requestAnimationFrame(()=>{cd=0,Cd()}))}function Td({enabled:e=!1,getReadLeft:t,getReadRight:n,isEdgeMode:r}={}){id||(id=!0,typeof t==`function`&&(ud=t),typeof n==`function`&&(dd=n),typeof r==`function`&&(fd=r),ad=!!e,document.body.classList.toggle(`st-manage-floats`,ad),typeof ResizeObserver==`function`&&(sd=new ResizeObserver(()=>{ad&&wd()})),typeof MutationObserver==`function`&&(od=new MutationObserver(()=>{ad&&wd()})).observe(document.body,{childList:!0}),ad&&(wd(),ld=[window.setTimeout(()=>wd(),800),window.setTimeout(()=>wd(),2400)]))}function Ed(){id=!1,cd&&(cancelAnimationFrame(cd),cd=0);for(let e of ld)clearTimeout(e);ld=[],od?.disconnect(),od=null,sd?.disconnect(),sd=null,yd(),document.body.classList.remove(`st-manage-floats`)}var ef=`better-tavern-ui:mob-read-hint:v2`,tf=`st-modern-ui:mob-read-hint:v2`,nf=`better-tavern-ui:pc-read-hint:v1`,rf=`st-rail-menu`,af={"ai-config-button":`预设`,"sys-settings-button":`API`,"advanced-formatting-button":`格式化`,"WI-SP-button":`世界书`,"user-settings-button":`用户设置`,"backgrounds-button":`背景`,"extensions-settings-button":`扩展`,"persona-management-button":`人设`,rightNavHolder:`角色管理`},of={"ai-config-button":`AI 响应配置`,"sys-settings-button":`API 连接`,"advanced-formatting-button":`AI 回复格式化`,"WI-SP-button":`世界书`,"user-settings-button":`用户设置`,"backgrounds-button":`背景图片`,"extensions-settings-button":`扩展程序`,"persona-management-button":`用户设定`,rightNavHolder:`角色管理`},sf=new Set(`st-rail.st-rail-menu.st-shelf.st-workspace.st-detail.st-timeline-modal.st-read-left.st-read-right.st-read-jumps.st-read-more.st-read-hint.st-read-sel-bar.st-read-note-pop.st-read-drawer.st-import-modal.st-drop-veil.st-update-modal.st-tag-manager.st-batch-tag-modal.st-batch-del-modal.st-batch-lore-modal.st-wi-group-modal.st-wi-transfer-modal.st-wi-apply-order-modal.st-wi-del-modal.st-settings-confirm-modal.st-fast-blur-layer.st-glass-bg.st-glass-rain-top`.split(`.`)),cf=new Set(`bg1.bg2.bg_custom.bgtest.top-bar.top-settings-holder.sheld.chat.form_sheld.send_form.leftSendForm.rightSendForm.movingDivs.expression-wrapper.visual-novel-wrapper.toast-container.preloader.curtain.loading_overlay.drag_drop_overlay.options.extensionsMenu.character_context_menu.shadow_popup.dialogue_popup.shadow_select_chat_popup.select_chat_popup.shadow_character_popup.character_popup.export_format_popup.rawPromptPopup.logprobsViewer.completion_prompt_manager_popup`.split(`.`)),lf=new Set([`SCRIPT`,`STYLE`,`LINK`,`META`,`TEMPLATE`,`AUDIO`,`VIDEO`,`NOSCRIPT`,`SVG`]),uf=new WeakMap,df=new Set([`option_close_chat`,`option_settings`,`option_toggle_fullscreen`,`option_toggle_AN`,`option_toggle_CFG`,`option_toggle_logprobs`,`option_back_to_main`,`option_new_bookmark`,`option_convert_to_group`,`option_start_new_chat`,`option_select_chat`,`option_delete_mes`,`option_regenerate`,`option_impersonate`,`option_continue`]),ff=new Set([`data_bank_wand_container`,`attach_file_wand_container`,`sd_wand_container`,`caption_wand_container`,`gallery_wand_container`,`tts_wand_container`,`token_counter_wand_container`,`translate_wand_container`]),pf=new Set([...ff,`screen_share_wand_container`,`prompt_inspector_wand_container`,`emulatorjs_wand_container`,`notebook_wand_container`,`chess_wand_container`,`dice_wand_container`,`objective_wand_container`]),mf=new Set([...pf,`attachFile`,`manageAttachments`,`send_picture`,`show_gallery_wand_button`,`show_gallery`,`sd_gen`,`token_counter`,`translate_chat`,`translate_input_message`,`ttsExtensionMenuItem`,`tts_media_control`,`ttsExtensionNarrateAll`]),hf=[...ff].map(e=>`#${e}`).join(`, `),gf=`.list-group-item, a, button, [role="button"]`,_f=new Set([...lf,`HR`,`BR`,`INPUT`,`FORM`]),vf=[{id:`tauritavern_shortcut_settings`,label:`TauriTavern 设置`,icon:`fa-solid fa-gear`,fallback:()=>Sg()},{id:`tauritavern_shortcut_sync`,label:`同步面板`,icon:`fa-solid fa-rotate`,available:()=>globalThis.__TAURITAVERN__?.iosPolicy?.sync?.lan!==!1,fallback:async()=>{let[{runOrPopup:e},{openSyncPopup:t}]=await Promise.all([a(()=>import(`/scripts/tauri/setting/setting-panel/popup-utils.js`),[],import.meta.url),a(()=>import(`/scripts/tauri/setting/setting-panel/sync-popup.js`),[],import.meta.url)]);e(()=>t())}},{id:`tauritavern_shortcut_frontend-logs`,label:`前端日志`,icon:`fa-solid fa-terminal`,fallback:async()=>{let[{runOrPopup:e},{openFrontendLogsPanel:t}]=await Promise.all([a(()=>import(`/scripts/tauri/setting/setting-panel/popup-utils.js`),[],import.meta.url),a(()=>import(`/scripts/tauri/setting/dev-logs.js`),[],import.meta.url)]);e(()=>t())}},{id:`tauritavern_shortcut_backend-logs`,label:`后端日志`,icon:`fa-solid fa-server`,fallback:async()=>{let[{runOrPopup:e},{openBackendLogsPanel:t}]=await Promise.all([a(()=>import(`/scripts/tauri/setting/setting-panel/popup-utils.js`),[],import.meta.url),a(()=>import(`/scripts/tauri/setting/dev-logs.js`),[],import.meta.url)]);e(()=>t())}},{id:`tauritavern_shortcut_llm-api-logs`,label:`请求查看器`,icon:`fa-solid fa-file-lines`,fallback:async()=>{let[{runOrPopup:e},{openRequestInspector:t}]=await Promise.all([a(()=>import(`/scripts/tauri/setting/setting-panel/popup-utils.js`),[],import.meta.url),a(()=>import(`/scripts/tauri/setting/request-inspector.js`),[],import.meta.url)]);e(()=>t({select:`latest`}))}},{id:`tauritavern_shortcut_reload-frontend`,label:`刷新页面`,icon:`fa-solid fa-arrows-rotate`,fallback:async()=>{window.location.reload()}}],N=null,yf=null,bf=null,xf=null,Sf=null,Cf=null,wf=null,Tf=null,P=null,Ef=null,ep=null,tp=[],np=!1,rp=0,ip=``,F=null,I=null,L=null,ap=null,op=null,sp=null,cp=null,lp=null,up=null,R=null,dp=!1,fp=[],pp=null,mp=null,hp=null,gp=null,_p=null,vp=null,yp=null,bp=null,xp=null,Sp=new Set,Cp=[],wp=0,Tp=null,Ep=null,em=null,tm=null,nm=null,rm=0,im=``,am=null,om=0,z=!1,sm=!0,cm=!0,lm=5,B=!1,um=0,dm=0,fm=!1,pm=0,mm=null,hm=0,gm=0,_m=0,vm=0,ym=null,bm=null,xm={active:!1,startX:0,startY:0,startAtBottom:!1,startAtTop:!1},V=!1,Sm=!1,Cm=!1,wm={leftX:null,rightX:null,compact:null,single:null,vw:null,vh:null,formTop:null,sheldL:null,sheldR:null,barL:null,barR:null,sig:``},Tm=0,Em=0,eh=null,th=0,H={count:0,lastUpTs:0,lastX:0,lastY:0,downX:0,downY:0,downTime:0,validDown:!1};function nh(...e){console.log(`%c[BetterTavern UI / Chrome]`,`color:#4f8cff`,...e)}var rh=new Set([`fa`,`fas`,`far`,`fab`,`fal`,`fat`,`fad`,`fa-solid`,`fa-regular`,`fa-brands`,`fa-light`,`fa-thin`,`fa-duotone`]),ih=new Set(`fa-fw.fa-ul.fa-li.fa-border.fa-pull-left.fa-pull-right.fa-spin.fa-spin-reverse.fa-spin-pulse.fa-pulse.fa-beat.fa-beat-fade.fa-bounce.fa-fade.fa-flip.fa-shake.fa-inverse.fa-stack.fa-stack-1x.fa-stack-2x.fa-sr-only.fa-swap-opacity.fa-2xs.fa-xs.fa-sm.fa-lg.fa-xl.fa-2xl.fa-1x.fa-2x.fa-3x.fa-4x.fa-5x.fa-6x.fa-7x.fa-8x.fa-9x.fa-10x.fa-rotate-90.fa-rotate-180.fa-rotate-270.fa-rotate-by.fa-flip-horizontal.fa-flip-vertical.fa-flip-both`.split(`.`)),ah=new Map,oh=new Map,sh=[`--st-theme-rail-bg`,`--st-theme-rail-bg-image`,`--st-theme-rail-bg-size`,`--st-theme-rail-bg-pos`,`--st-theme-rail-bg-repeat`,`--st-theme-rail-mob-bg-image`,`--st-theme-rail-mob-bg-size`,`--st-theme-rail-mob-bg-pos`,`--st-theme-rail-mob-bg-repeat`,`--st-theme-rail-blur`,`--st-theme-rail-border`,`--st-theme-rail-fg`,`--st-theme-rail-fg2`,`--st-theme-rail-hover`,`--st-theme-rail-active-bg`,`--st-theme-rail-active-fg`,`--st-theme-rail-line`],ch=[`--st-theme-rr-bg`,`--st-theme-rr-bg-image`,`--st-theme-rr-bg-size`,`--st-theme-rr-bg-pos`,`--st-theme-rr-bg-repeat`,`--st-theme-rr-horiz-bg-image`,`--st-theme-rr-horiz-bg-size`,`--st-theme-rr-horiz-bg-pos`,`--st-theme-rr-horiz-bg-repeat`,`--st-theme-rr-blur`,`--st-theme-rr-border`,`--st-theme-rr-shadow`,`--st-theme-rr-line`,`--st-theme-rr-fg`,`--st-theme-rr-fg-strong`,`--st-theme-rr-hover`,`--st-theme-rr-active-bg`,`--st-theme-rr-active-fg`];function lh(e){let t=String(e||``).trim();if(!t||t===`transparent`||t===`none`)return null;if(t.startsWith(`#`)){let e=t.slice(1);if(e.length===3||e.length===4){let t=Number.parseInt(e[0]+e[0],16),n=Number.parseInt(e[1]+e[1],16),r=Number.parseInt(e[2]+e[2],16),i=e.length===4?Number.parseInt(e[3]+e[3],16)/255:1;return Number.isNaN(t)?null:{r:t,g:n,b:r,a:i}}if(e.length===6||e.length===8){let t=Number.parseInt(e.slice(0,2),16),n=Number.parseInt(e.slice(2,4),16),r=Number.parseInt(e.slice(4,6),16),i=e.length===8?Number.parseInt(e.slice(6,8),16)/255:1;return Number.isNaN(t)?null:{r:t,g:n,b:r,a:i}}return null}let n=t.match(/rgba?\(\s*([^)]+)\)/i);if(!n)return null;let r=n[1].split(/[,\s/]+/).filter(Boolean);if(r.length<3)return null;let i=e=>e.endsWith(`%`)?Number.parseFloat(e)/100*255:Number.parseFloat(e),a=Math.round(i(r[0])),o=Math.round(i(r[1])),s=Math.round(i(r[2]));if([a,o,s].some(e=>Number.isNaN(e)))return null;let c=1;return r[3]!==void 0&&(c=r[3].endsWith(`%`)?Number.parseFloat(r[3])/100:Number.parseFloat(r[3]),Number.isFinite(c)||(c=1)),{r:a,g:o,b:s,a:c}}function uh(e){if(!e)return 0;let t=[e.r,e.g,e.b].map(e=>{let t=e/255;return t<=.03928?t/12.92:((t+.055)/1.055)**2.4});return .2126*t[0]+.7152*t[1]+.0722*t[2]}function dh(e){let t=String(e||``);if(!/gradient\(/i.test(t))return null;let n=t.match(/rgba?\([^)]+\)|#[0-9a-f]{3,8}\b/gi);if(!n||n.length===0)return null;let r=0,i=0,a=0,o=0,s=0;for(let e of n){let t=lh(e);!t||t.a<=.04||(r+=t.r,i+=t.g,a+=t.b,o=Math.max(o,t.a),s++)}return s===0?null:{r:Math.round(r/s),g:Math.round(i/s),b:Math.round(a/s),a:o}}function fh(e){let t=String(e||``);if(!t||t===`none`)return[];let n=[],r=/url\(\s*(['"]?)(https?:\/\/[^'")\s]+)\1\s*\)/gi,i;for(;i=r.exec(t);)i[2]&&!n.includes(i[2])&&n.push(i[2]);return n}function ph(e){let t=oh.get(e);if(t)return t;oh.set(e,`pending`);try{let t=new Image,n=!1,r=t=>{n||(n=!0,oh.set(e,t),U())},i=window.setTimeout(()=>{n||(oh.set(e,`error`),U())},9e3);t.onload=()=>{clearTimeout(i),n=!1,r(`ok`)},t.onerror=()=>{clearTimeout(i),r(`error`)},t.src=e}catch{oh.set(e,`error`)}return`pending`}function mh(e){let t=String(e??``).trim();return!t||t===`none`||t===`normal`||t===`""`||t===`''`}function hh(e){if(!e)return!1;let t=e.backgroundImage;if(t&&t!==`none`)return!0;let n=e.maskImage||e.webkitMaskImage;return!!(n&&n!==`none`)}function gh(e){if(!e)return!1;let t=e.maskImage||e.webkitMaskImage;return!!(t&&t!==`none`)}function _h(e){let t=[...e.classList],n=t.filter(e=>rh.has(e)),r=t.filter(e=>e.startsWith(`fa-`)&&!rh.has(e)&&!ih.has(e));if(r.length===0)return`"\\f12e"`;let i=[...n.length>0?n:[`fa-solid`],...r].join(` `);if(ah.has(i))return ah.get(i);let a=`"\\f12e"`;try{let e=document.createElement(`i`);e.className=i,e.setAttribute(`aria-hidden`,`true`),e.style.cssText=`position:fixed;left:-9999px;top:-9999px;visibility:hidden;pointer-events:none;font-size:16px;line-height:1;`,document.body.appendChild(e);let t=getComputedStyle(e,`::before`).content;e.remove(),mh(t)||(a=t)}catch{}return ah.set(i,a),a}function vh(){if(N){N.classList.remove(`has-theme-surface`);for(let e of sh)N.style.removeProperty(e)}}function yh(){for(let e of[F,I])if(e)for(let t of ch)e.style.removeProperty(t)}function bh(e){if(!e)return null;for(let[t,n,r]of[[`borderBottomWidth`,`borderBottomStyle`,`borderBottomColor`],[`borderTopWidth`,`borderTopStyle`,`borderTopColor`],[`borderRightWidth`,`borderRightStyle`,`borderRightColor`],[`borderLeftWidth`,`borderLeftStyle`,`borderLeftColor`]]){if((Number.parseFloat(e[t])||0)<=0||e[n]===`none`)continue;let i=lh(e[r]);if(i&&i.a>.08)return e[r]}return null}function xh(){let e=document.getElementById(`top-settings-holder`),t=document.getElementById(`top-bar`),n=[],r=(e,t)=>{if(!e||e.display===`none`||e.visibility===`hidden`)return null;let n=Number.parseFloat(e.opacity);if(Number.isFinite(n)&&n<.05)return null;if(t===`topBar`){let t=Number.parseFloat(e.height);if(Number.isFinite(t)&&t<=1)return null}let r=lh(e.backgroundColor),i=!!(r&&r.a>.05),a=e.backgroundImage&&e.backgroundImage!==`none`?e.backgroundImage:``,o=(e.backdropFilter&&e.backdropFilter!==`none`?e.backdropFilter:``)||(e.webkitBackdropFilter&&e.webkitBackdropFilter!==`none`?e.webkitBackdropFilter:``);return!i&&!a&&!o?null:{sourceName:t,bgColorStr:i?e.backgroundColor:``,bgColor:r,bgImage:a,bgSize:e.backgroundSize||``,bgPos:e.backgroundPosition||``,bgRepeat:e.backgroundRepeat||``,blur:o,borderColor:bh(e)}},i=e instanceof HTMLElement&&e.isConnected,a=t instanceof HTMLElement&&t.isConnected;i&&(e.dataset.btuSampling=`1`),a&&(t.dataset.btuSampling=`1`);try{if(i){let t=getComputedStyle(e),i=r(t,`holder`);i&&n.push(i);let a=getComputedStyle(e,`::before`);if((!mh(a.content)||a.content===`""`||a.content===`''`)&&a.content!==`none`&&a.content!==`normal`){let e=r(a,`holderBefore`);e&&(e.borderColor||(e.borderColor=bh(t)),n.push(e))}}if(a){let e=r(getComputedStyle(t),`topBar`);e&&(e.bgImage||e.borderColor||e.bgColor&&e.bgColor.a>=.88)&&n.push(e)}}catch{}finally{i&&delete e.dataset.btuSampling,a&&delete t.dataset.btuSampling}return n[0]||null}function Sh(){let e=A();return(e.skin||`theme`)===`theme`&&e.syncThemeChrome===!1}function Ch(){return Sh()?!0:!!document.body.dataset.shSkin}function wh(){return Sh()||document.body.dataset.shSkin?!0:!!document.body.dataset.rdSkin}function Th(){document.body.classList.add(`st-read-theme-plugin`);for(let e of[F,I,L,R])e&&e.classList.add(`st-shell-root`)}function Eh(){let e=Sh();document.body.classList.toggle(`st-chrome-lock-visual`,e);let t=Ch(),n=wh();if(t&&vh(),n&&yh(),t&&n)return null;let r=xh();if(!r)return vh(),yh(),null;let i=r.bgImage?dh(r.bgImage):null,a=r.bgColor&&r.bgColor.a>=.35?r.bgColor:i||r.bgColor,o=a?uh(a)>.44:null,s=/url\(/i.test(r.bgImage)&&/repeat-x/i.test(r.bgRepeat);if(!t&&N){if(N.classList.add(`has-theme-surface`),r.bgColorStr?N.style.setProperty(`--st-theme-rail-bg`,r.bgColorStr):N.style.removeProperty(`--st-theme-rail-bg`),r.bgImage&&!s?(N.style.setProperty(`--st-theme-rail-bg-image`,r.bgImage),N.style.setProperty(`--st-theme-rail-bg-size`,r.bgSize||`cover`),N.style.setProperty(`--st-theme-rail-bg-pos`,r.bgPos||`center`),N.style.setProperty(`--st-theme-rail-bg-repeat`,r.bgRepeat||`no-repeat`)):(N.style.setProperty(`--st-theme-rail-bg-image`,`none`),N.style.removeProperty(`--st-theme-rail-bg-size`),N.style.removeProperty(`--st-theme-rail-bg-pos`),N.style.removeProperty(`--st-theme-rail-bg-repeat`)),s&&r.bgImage?(N.style.setProperty(`--st-theme-rail-mob-bg-image`,r.bgImage),N.style.setProperty(`--st-theme-rail-mob-bg-size`,r.bgSize||`auto 100%`),N.style.setProperty(`--st-theme-rail-mob-bg-pos`,r.bgPos||`left center`),N.style.setProperty(`--st-theme-rail-mob-bg-repeat`,r.bgRepeat||`repeat-x`)):(N.style.removeProperty(`--st-theme-rail-mob-bg-image`),N.style.removeProperty(`--st-theme-rail-mob-bg-size`),N.style.removeProperty(`--st-theme-rail-mob-bg-pos`),N.style.removeProperty(`--st-theme-rail-mob-bg-repeat`)),r.blur?N.style.setProperty(`--st-theme-rail-blur`,r.blur):N.style.removeProperty(`--st-theme-rail-blur`),r.borderColor?N.style.setProperty(`--st-theme-rail-border`,r.borderColor):N.style.removeProperty(`--st-theme-rail-border`),o===!0)N.style.setProperty(`--st-theme-rail-fg`,`rgba(28, 36, 48, 0.94)`),N.style.setProperty(`--st-theme-rail-fg2`,`rgba(46, 56, 72, 0.78)`),N.style.setProperty(`--st-theme-rail-hover`,`rgba(20, 32, 48, 0.08)`),N.style.setProperty(`--st-theme-rail-active-bg`,`rgba(255, 255, 255, 0.68)`),N.style.setProperty(`--st-theme-rail-active-fg`,`var(--sh-accent-fg)`),N.style.setProperty(`--st-theme-rail-line`,`rgba(28, 36, 48, 0.14)`);else if(o===!1)N.style.setProperty(`--st-theme-rail-fg`,`rgba(248, 246, 242, 0.95)`),N.style.setProperty(`--st-theme-rail-fg2`,`rgba(242, 238, 230, 0.80)`),N.style.setProperty(`--st-theme-rail-hover`,`rgba(255, 255, 255, 0.12)`),N.style.setProperty(`--st-theme-rail-active-bg`,`rgba(255, 255, 255, 0.18)`),N.style.setProperty(`--st-theme-rail-active-fg`,`#ffffff`),N.style.setProperty(`--st-theme-rail-line`,`rgba(255, 255, 255, 0.16)`);else for(let e of[`--st-theme-rail-fg`,`--st-theme-rail-fg2`,`--st-theme-rail-hover`,`--st-theme-rail-active-bg`,`--st-theme-rail-active-fg`,`--st-theme-rail-line`])N.style.removeProperty(e)}if(!n&&(F||I)){let e=[F,I].filter(Boolean),t=(t,n)=>{for(let r of e)n==null||n===``?r.style.removeProperty(t):r.style.setProperty(t,n)},n=null;if(r.bgColor){let e=r.bgImage?r.bgColor.a:Math.max(.84,r.bgColor.a);n=e>=.995?`rgb(${r.bgColor.r}, ${r.bgColor.g}, ${r.bgColor.b})`:`rgba(${r.bgColor.r}, ${r.bgColor.g}, ${r.bgColor.b}, ${e.toFixed(2)})`}t(`--st-theme-rr-bg`,n),r.bgImage&&!s?(t(`--st-theme-rr-bg-image`,r.bgImage),t(`--st-theme-rr-bg-size`,r.bgSize||`cover`),t(`--st-theme-rr-bg-pos`,r.bgPos||`center`),t(`--st-theme-rr-bg-repeat`,r.bgRepeat||`no-repeat`)):(t(`--st-theme-rr-bg-image`,`none`),t(`--st-theme-rr-bg-size`,null),t(`--st-theme-rr-bg-pos`,null),t(`--st-theme-rr-bg-repeat`,null)),s&&r.bgImage?(t(`--st-theme-rr-horiz-bg-image`,r.bgImage),t(`--st-theme-rr-horiz-bg-size`,r.bgSize||`auto 100%`),t(`--st-theme-rr-horiz-bg-pos`,r.bgPos||`left center`),t(`--st-theme-rr-horiz-bg-repeat`,r.bgRepeat||`repeat-x`)):(t(`--st-theme-rr-horiz-bg-image`,null),t(`--st-theme-rr-horiz-bg-size`,null),t(`--st-theme-rr-horiz-bg-pos`,null),t(`--st-theme-rr-horiz-bg-repeat`,null)),t(`--st-theme-rr-blur`,r.blur||null);let i=r.borderColor||null;if(i&&a){let e=lh(i);(!e||e.a<.18||Math.abs(uh(e)-uh(a))<.12)&&(i=null)}if(i||(o===!0?i=`rgba(28, 36, 48, 0.22)`:o===!1&&(i=`rgba(255, 255, 255, 0.24)`)),t(`--st-theme-rr-border`,i),o===!0)t(`--st-theme-rr-shadow`,`0 4px 16px rgba(15, 23, 42, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.65)`),t(`--st-theme-rr-fg`,`rgba(34, 44, 60, 0.84)`),t(`--st-theme-rr-fg-strong`,`rgba(20, 28, 40, 0.96)`),t(`--st-theme-rr-hover`,`rgba(20, 32, 48, 0.09)`),t(`--st-theme-rr-active-bg`,`rgba(255, 255, 255, 0.68)`),t(`--st-theme-rr-active-fg`,`var(--rd-accent)`),t(`--st-theme-rr-line`,`rgba(28, 36, 48, 0.16)`);else if(o===!1)t(`--st-theme-rr-shadow`,`0 4px 18px rgba(0, 0, 0, 0.52), inset 0 0 0 1px rgba(255, 255, 255, 0.10)`),t(`--st-theme-rr-fg`,`rgba(244, 240, 234, 0.88)`),t(`--st-theme-rr-fg-strong`,`rgba(255, 253, 250, 0.98)`),t(`--st-theme-rr-hover`,`rgba(255, 255, 255, 0.14)`),t(`--st-theme-rr-active-bg`,`rgba(255, 255, 255, 0.20)`),t(`--st-theme-rr-active-fg`,`#ffffff`),t(`--st-theme-rr-line`,`rgba(255, 255, 255, 0.18)`);else for(let e of[`--st-theme-rr-shadow`,`--st-theme-rr-fg`,`--st-theme-rr-fg-strong`,`--st-theme-rr-hover`,`--st-theme-rr-active-bg`,`--st-theme-rr-active-fg`,`--st-theme-rr-line`])t(e,null)}return{repColor:a,isLightSurface:o}}function eg(e){delete e.dataset.btuIconKind,delete e.dataset.btuIconFix,delete e.dataset.btuIconSize,delete e.dataset.btuIconMaskBg,e.style.removeProperty(`--btu-fallback-glyph`)}function tg(e=null){let t=document.getElementById(`top-settings-holder`);if(!t||!t.isConnected)return;let n=!!(N&&N.contains(t)),r=!!(I&&I.contains(t));if(!n&&!r)return;let i=n?Ch():wh(),a=[...t.querySelectorAll(`:scope > .drawer > .drawer-toggle > .drawer-icon`)].filter(d);if(a.length===0)return;let o=a.map(e=>({icon:e,hasChildVisual:e.children.length>0||String(e.textContent||``).trim().length>0}));if(i){let e=o.map(e=>e.hasChildVisual?``:_h(e.icon));for(let t=0;t<o.length;t++){let{icon:n,hasChildVisual:r}=o[t];delete n.dataset.btuIconFix,delete n.dataset.btuIconSize,delete n.dataset.btuIconMaskBg,r?(n.dataset.btuIconKind=`child`,n.style.removeProperty(`--btu-fallback-glyph`)):(n.dataset.btuIconKind=`glyph`,n.style.setProperty(`--btu-fallback-glyph`,e[t]),n.dataset.btuIconFix=`restore-glyph`)}return}for(let{icon:e,hasChildVisual:t}of o)delete e.dataset.btuIconFix,delete e.dataset.btuIconSize,delete e.dataset.btuIconMaskBg,t&&(e.dataset.btuIconKind=`child`,e.style.removeProperty(`--btu-fallback-glyph`));let s=[];for(let{icon:t,hasChildVisual:n}of o){if(n)continue;let r,i,a;try{r=getComputedStyle(t),i=getComputedStyle(t,`::before`),a=getComputedStyle(t,`::after`)}catch{continue}let o=hh(i),c=hh(a),l=hh(r);if(o||c||l){let e=[...fh(i.backgroundImage),...fh(i.maskImage||i.webkitMaskImage),...fh(a.backgroundImage),...fh(a.maskImage||a.webkitMaskImage),...fh(r.backgroundImage),...fh(r.maskImage||r.webkitMaskImage)],n=/data:|gradient\(/i.test(i.backgroundImage||``)||/data:|gradient\(/i.test(i.maskImage||i.webkitMaskImage||``)||/data:|gradient\(/i.test(a.backgroundImage||``)||/data:|gradient\(/i.test(r.backgroundImage||``);if(e.length>0&&!n&&e.map(e=>ph(e)).every(e=>e===`error`)){s.push({icon:t,kind:`glyph`,fix:`restore-glyph`,needGlyph:!0});continue}let c=!1,l=!1;if(o&&t.getClientRects().length>0){let e=Number.parseFloat(i.width),t=Number.parseFloat(i.height);if((i.display===`inline`||Number.isFinite(e)&&e<4||Number.isFinite(t)&&t<4)&&(c=!0),gh(i)){let e=lh(i.backgroundColor);(!e||e.a<.08)&&(l=!0)}}s.push({icon:t,kind:`graphic`,fixSize:c,fixMaskBg:l});continue}let u=mh(i.content),d=mh(a.content);if(u&&d){s.push({icon:t,kind:`glyph`,fix:`restore-glyph`,needGlyph:!0});continue}let f=u?a:i,p=lh(f.color),m=Number.parseFloat(f.fontSize),h=!p||p.a<.08,g=Number.isFinite(m)&&m<6,_=!1;!h&&e?.repColor&&p&&Math.abs(uh(p)-uh(e.repColor))<.14&&(_=!0),s.push({icon:t,kind:`glyph`,fix:h||g||_?`restore-color`:``,needGlyph:!1})}for(let e of s)e.needGlyph&&(e.glyph=_h(e.icon));for(let e of s){let{icon:t}=e;t.dataset.btuIconKind=e.kind,e.needGlyph?t.style.setProperty(`--btu-fallback-glyph`,e.glyph):t.style.removeProperty(`--btu-fallback-glyph`),e.fix&&(t.dataset.btuIconFix=e.fix),e.fixSize&&(t.dataset.btuIconSize=`fix`),e.fixMaskBg&&(t.dataset.btuIconMaskBg=`fix`)}}function ng({refreshPalette:e=!1}={}){(N||I)&&(e&&mr(),tg(Eh()))}var rg=!1;function U({refreshPalette:e=!1}={}){e&&(rg=!0),rm||(rm=requestAnimationFrame(()=>{rm=0;let e=rg;rg=!1,ng({refreshPalette:e})}))}function ig(){let e=document.getElementById(`custom-style`);e!==nm&&(em?.disconnect(),em=null,(nm=e instanceof HTMLElement?e:null)&&typeof MutationObserver==`function`&&(em=new MutationObserver(()=>U({refreshPalette:!0}))).observe(nm,{childList:!0,characterData:!0,subtree:!0}))}function ag(e){let t=e.target;t instanceof Element&&(t.id===`themes`||t.id===`customCSS`)&&(U({refreshPalette:!0}),window.setTimeout(()=>U({refreshPalette:!0}),140))}function og(){if(sg(),document.addEventListener(`change`,ag,!0),typeof MutationObserver!=`function`)return;ig(),document.head&&(Ep=new MutationObserver(e=>{let t=!1;for(let n of e){for(let e of[...n.addedNodes,...n.removedNodes])if(u(e)&&(e.id===`custom-style`||e.tagName===`STYLE`||e.tagName===`LINK`)){t=!0;break}if(t)break}t&&(ig(),U({refreshPalette:!0}))})).observe(document.head,{childList:!0});let e=()=>{let e=document.body;return[e.dataset.shSkin||``,e.dataset.rdSkin||``,e.classList.contains(`no-blur`)?`1`:`0`,e.classList.contains(`st-shelf-open`)?`1`:`0`,e.classList.contains(`st-chrome-lock-visual`)?`1`:`0`].join(`|`)};im=e(),(tm=new MutationObserver(t=>{let n=!1,r=!1;for(let i of t){if(i.target===document.documentElement){r=n=!0;break}if(i.target===document.body){let t=e();if(t!==im){im=t,r=n=!0;break}}}n&&U({refreshPalette:r})})).observe(document.documentElement,{attributes:!0,attributeFilter:[`style`,`class`]}),tm.observe(document.body,{attributes:!0,attributeFilter:[`class`,`data-sh-skin`,`data-rd-skin`]})}function sg(){document.removeEventListener(`change`,ag,!0),Ep?.disconnect(),Ep=null,em?.disconnect(),nm=em=null,tm?.disconnect(),tm=null,rg=!1,rm&&(cancelAnimationFrame(rm),rm=0)}function cg(e){if(!d(e)||e.hidden||e.classList.contains(`displayNone`)||e.style.display===`none`||e.style.visibility===`hidden`)return!0;try{let t=getComputedStyle(e);if(t.display===`none`||t.visibility===`hidden`)return!0}catch{}return!1}function lg(e,t=null){if(!d(e))return!0;if(!d(t))return cg(e);let n=e;for(;d(n)&&n!==t;){if(cg(n))return!0;n=n.parentElement}return!1}function ug(e){if(!d(e))return!1;let t=String(e.id||``).toLowerCase();return t!==`tauritavern_extensions_menu_shortcuts`&&!!(t.startsWith(`tauritavern_`)||t.startsWith(`tt_shortcut_`)||t.startsWith(`tt-shortcut-`)||e.closest(`#tauritavern_extensions_menu_shortcuts`))}function dg(e,t){if(!d(e))return!0;let n=e.id||``;return t===`options`?!!df.has(n):!!(mf.has(n)||e.closest(hf))}function fg(e){let t=`i, .fa-solid, .fa-regular, .fa-brands, .extensionsMenuExtensionButton`,n=[];e.matches(t)&&n.push(e);for(let r of e.querySelectorAll(t))d(r)&&!lg(r,e)&&n.push(r);for(let e of n){let t=[...e.classList].filter(e=>e.startsWith(`fa-`)||e===`fa`);if(t.length>0)return t.some(e=>e===`fa-solid`||e===`fa-regular`||e===`fa-brands`||e===`fa`)||t.unshift(`fa-solid`),t.join(` `)}return`fa-solid fa-puzzle-piece`}function pg(e){if(!d(e))return``;let t=``;for(let n of e.childNodes)if(n.nodeType===Node.TEXT_NODE)t+=n.nodeValue||``;else if(d(n)){if(lf.has(n.tagName)||cg(n))continue;t+=pg(n)}return t.replace(/\s+/g,` `).trim()}function mg(e,t){let n=[...e.querySelectorAll(gf)];if(n.length===0)return{hasAny:!1,visible:[]};let r=new Set(n),i=[];for(let a of n){if(!d(a))continue;let n=a.parentElement,o=!1;for(;n&&n!==e;){if(r.has(n)){o=!0;break}n=n.parentElement}o||lg(a,t)||i.push(a)}return{hasAny:!0,visible:i}}function hg(){let e=new Map,t=[],n=new Set,r=(r,i,a)=>{if(!d(r)||n.has(r)||r.classList.contains(`extension_container`)||lg(r,a))return;let o=pg(r)||String(r.getAttribute(`title`)||r.getAttribute(`aria-label`)||``).trim();if(o){if(ug(r)){n.add(r);let t=r.id||o;e.has(t)||e.set(t,{key:t,label:o,icon:fg(r),targetEl:r})}else dg(r,i)||(n.add(r),t.push({key:r.id||`${i}:${o}:${t.length}`,label:o,icon:fg(r),targetEl:r}))}},i=document.getElementById(`extensionsMenu`);if(d(i))for(let e of[...i.children]){if(!d(e)||_f.has(e.tagName)||ff.has(e.id)||cg(e))continue;if(e.classList.contains(`extension_container`)||pf.has(e.id)){let{visible:t}=mg(e,i);for(let e of t)r(e,`wand`,i);for(let t of[...e.children])d(t)&&!_f.has(t.tagName)&&(t.classList.contains(`extension_container`)||pf.has(t.id)||t.matches(gf)||t.querySelector(gf)||cg(t)||r(t,`wand`,i));continue}if(e.matches(gf)){r(e,`wand`,i);continue}let{hasAny:t,visible:n}=mg(e,i);if(t)for(let e of n)r(e,`wand`,i);else r(e,`wand`,i)}let a=document.querySelector(`#options > .options-content`)||document.getElementById(`options`);if(d(a)){for(let e of[...a.children])if(d(e)&&!_f.has(e.tagName)&&!cg(e)){if(e.matches(`${gf}, .interactable`))r(e,`options`,a);else{let{visible:t}=mg(e,a);for(let e of t)r(e,`options`,a)}}}let o=[];if(h()){let t=new Set;for(let n of vf){if(n.available&&!n.available())continue;let r=e.get(n.id);t.add(n.id),o.push({key:n.id,label:r?.label||n.label,icon:r?.icon||n.icon,targetEl:r?.targetEl||null,fallback:n.fallback})}for(let[n,r]of e.entries())t.has(n)||o.push(r)}return{tt:o,community:t}}function gg(){let e=document.getElementById(`top-settings-holder`);if(!e)return[];let t=[];for(let n of e.querySelectorAll(`:scope > .drawer`)){let e=n.id||``;if(e&&xa.has(e))continue;let r=n.querySelector(`:scope > .drawer-toggle`);if(!d(r))continue;let i=r.querySelector(`.drawer-icon`),a=String(i?.getAttribute(`title`)||r.getAttribute(`title`)||i?.getAttribute(`aria-label`)||e||``).replace(/[\r\n].*$/,``).trim();if(!a)continue;let o=[...i?.classList??[]].filter(e=>e.startsWith(`fa-`)||e===`fa`).join(` `)||`fa-solid fa-puzzle-piece`;t.push({key:e||a,label:a,icon:o.includes(`fa-solid`)||o.includes(`fa-regular`)||o.includes(`fa-brands`)?o:`fa-solid ${o}`,toggleEl:r,iconEl:i||r})}return t}function _g(){let{tt:e,community:t}=hg(),n=gg();return{tt:e.map(e=>({key:e.key,label:e.label,icon:e.icon,source:`tt`})),community:t.map(e=>({key:e.key,label:e.label,icon:e.icon,source:`community`})),topbar:n.map(e=>({key:e.key,label:e.label,icon:e.icon,source:`topbar`}))}}function vg(e,t,n=``){if(e===`topbar`){let e=gg(),r=e.find(e=>e.key===t)||(n?e.find(e=>e.label===n):null);return r?(xl(),wg(!1),Cg(),window.setTimeout(()=>{d(r.iconEl)&&r.iconEl.isConnected?r.iconEl.click():d(r.toggleEl)&&r.toggleEl.isConnected&&r.toggleEl.click()},20),!0):!1}let{tt:r,community:i}=hg(),a=e===`tt`?r:i,o=a.find(e=>e.key===t)||(n?a.find(e=>e.label===n):null);return o?(xl(),wg(!1),Cg(),window.setTimeout(()=>{d(o.targetEl)&&o.targetEl.isConnected?o.targetEl.click():typeof o.fallback==`function`&&o.fallback().catch(e=>{nh(`执行快捷工具失败:`,o.label,e),globalThis.toastr?.error?.(`打开「${o.label}」失败：${e?.message??e}`)})},20),!0):!1}function yg(){if(!wf)return;let{community:e}=hg();wf.hidden=e.length===0,wf.hidden&&ep===`community`&&Cg()}function bg(){for(let e of Cp)clearTimeout(e);Cp=[]}function xg(){if(xp?.disconnect(),xp=null,Sp.clear(),bg(),typeof MutationObserver!=`function`)return;let e=()=>{let e=document.getElementById(`extensionsMenu`),t=document.getElementById(`options`),n=[e,t].filter(e=>e instanceof HTMLElement);if(n.length>0){xp||(xp=new MutationObserver(()=>(wp||(wp=requestAnimationFrame(()=>{wp=0,yg(),ep&&Tg(ep)})),void 0)));for(let e of n)Sp.has(e)||(xp.observe(e,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[`style`,`class`,`hidden`]}),Sp.add(e));yg()}return!!(e&&t)};if(!e())for(let t of[800,2e3,4e3]){let n=window.setTimeout(()=>{N&&(e(),yg())},t);Cp.push(n)}}async function Sg(){if(np)return;rp&&(clearTimeout(rp),rp=0),np=!0;let e=!1;try{if(!(document.getElementById(`themes`)instanceof HTMLSelectElement)){let e=globalThis.__TAURITAVERN_PANEL_RUNTIME__,t=document.getElementById(`user-settings-block`),n=t?.dataset?.ttRuntimeSlotId;if(e&&t instanceof HTMLElement&&t.isConnected&&typeof n==`string`&&n)try{e.setVisible?.(n,!0),e.reconcile?.(),ip=n}catch(e){nh(`唤醒用户设置槽位失败:`,e)}}let t=null,n=null;try{let[e,r]=await Promise.all([a(()=>import(`/scripts/tauri/setting/setting-panel/settings-popup.js`),[],import.meta.url),a(()=>import(`/scripts/tauri/setting/setting-panel/popup-utils.js`),[],import.meta.url).catch(()=>null)]);if(typeof e?.openTauriTavernSettingsPopup!=`function`)throw Error(`未找到 TauriTavern 设置入口`);t=e.openTauriTavernSettingsPopup,typeof r?.runTaskOrPopup==`function`&&(n=r.runTaskOrPopup)}catch(t){let n=document.getElementById(`tauritavern_settings_button`);if(n instanceof HTMLElement&&n.isConnected){e=!0,ip=``,n.click();return}throw t}n?await n(()=>t()):await t()}finally{np=!1,ip&&!e&&(rp=window.setTimeout(()=>{rp=0;let e=ip;if(ip=``,!e||np)return;let t=document.getElementById(`user-settings-block`);if(t instanceof HTMLElement&&t.isConnected&&!(t.classList.contains(`openDrawer`)||t.classList.contains(`st-ws-hosted`))&&!document.querySelector(`dialog.tt-tauritavern-panel-popup[open]`))try{globalThis.__TAURITAVERN_PANEL_RUNTIME__?.setVisible?.(e,!1)}catch{}},600))}}function Cg(){ep=null,tp=[],P&&(P.classList.remove(`is-open`),P.setAttribute(`aria-hidden`,`true`),P.innerHTML=``),Cf?.classList.remove(`is-active`),wf?.classList.remove(`is-active`)}function wg(e){if(!N)return;let t=!!e;t&&(Cg(),e_()),N.classList.toggle(`is-mob-hub-open`,t),Sf?.classList.toggle(`is-active`,t),t&&U()}function Tg(e){if(!P)return;let{tt:t,community:n}=hg(),r=e===`tt`?t:n;tp=r,P.innerHTML=`
        <div class="st-rm-head">
            <span>${c(e===`tt`?`TauriTavern 工具`:`扩展快捷菜单`)}</span>
        </div>
        <div class="st-rm-list">
            ${r.length===0?`<div class="st-rm-empty">暂无可用项</div>`:r.map((e,t)=>`
                          <button type="button" class="st-rm-item" data-rm-idx="${t}" title="${c(e.label)}">
                              <i class="${c(e.icon)} fa-fw" aria-hidden="true"></i>
                              <span>${c(e.label)}</span>
                          </button>`).join(``)}
        </div>`;let i=e===`tt`?Cf:wf,a=window.innerWidth,o=window.innerHeight,s=a<=768,l=i?i.getBoundingClientRect():null;if(P.style.removeProperty(`top`),P.style.removeProperty(`bottom`),P.style.removeProperty(`left`),P.style.removeProperty(`right`),s){if(P.style.bottom=`66px`,l){let e=l.left+l.width/2-108,t=Math.max(8,Math.min(a-216-8,Math.round(e)));P.style.left=`${t}px`}else P.style.right=`10px`}else if(P.style.left=`calc(var(--st-rail-w, 64px) + 8px)`,l){let e=Math.max(12,Math.round(o-l.bottom));P.style.bottom=`${e}px`}else P.style.bottom=`14px`}function Eg(e){ep===e?Cg():(wg(!1),ep=e,Cf?.classList.toggle(`is-active`,e===`tt`),wf?.classList.toggle(`is-active`,e===`community`),Tg(e),P?.classList.add(`is-open`),P?.setAttribute(`aria-hidden`,`false`))}function e_(){let e=document.getElementById(`top-settings-holder`);if(e)for(let t of e.querySelectorAll(`:scope > .drawer`)){let e=t.querySelector(`:scope > .drawer-toggle`);if(!d(e))continue;if(af[t.id]){e.dataset.btuLabel=af[t.id],e.dataset.btuLabelFull=of[t.id]||af[t.id];continue}let n=e.querySelector(`.drawer-icon`),r=String(n?.getAttribute(`title`)||e.getAttribute(`title`)||n?.getAttribute(`aria-label`)||t.id||`插件`).replace(/[\r\n].*$/,``).trim();e.dataset.btuLabel=r?r.slice(0,5):`插件`,e.dataset.btuLabelFull=r?r.slice(0,22):`扩展插件`}}function t_(e=A()){N&&(N.dataset.mobHubLayout=e.mobHubLayout===`list`?`list`:`grid`)}function n_(e){let t=e.target;l(t)&&(dp&&!R?.contains(t)&&!up?.contains(t)&&(a_(),th=performance.now()+360),ep&&(P?.contains(t)||Cf?.contains(t)||wf?.contains(t)||Cg()),N?.classList.contains(`is-mob-hub-open`)&&(N.contains(t)||wg(!1)))}function r_(e){let t=e.querySelector(`:scope > .drawer-toggle`),n=t?.querySelector(`.drawer-icon`),r=xa.has(e.id),i=lt.get(e.id),a=i?.shortLabel||t?.dataset?.btuLabelFull||t?.dataset?.btuLabel||String(n?.getAttribute(`title`)||t?.getAttribute(`title`)||`扩展插件`).trim().slice(0,14)||`扩展插件`,o=i?.icon||`fa-solid fa-puzzle-piece`;if(!r&&n){let e=[...n.classList].filter(e=>e.startsWith(`fa`)&&e!==`drawer-icon`&&e!==`openIcon`&&e!==`closedIcon`&&e!==`redOverlayGlow`);e.length>0&&(o=e.join(` `))}return{isCore:r,label:a,iconClass:o}}function i_(e=A()){let t=ft(e.readSetOrder),n=e.readSetFoldEnabled!==!1,r=new Set(n?pt(e.readSetFolded):[]),i=e.showWorkspaceFavorites!==!1,a=new Map;t.forEach((e,t)=>a.set(e,(t+1)*10));let o=0,s=[];if(cp){let e=a.get(`favorites`)??10,t=i&&r.has(`favorites`);cp.style.setProperty(`--btu-read-order`,String(e)),cp.classList.toggle(`st-btu-folded`,t),cp.classList.remove(`is-visual-last`),i&&!t&&s.push({el:cp,order:e}),t&&(o+=1)}if(lp){let e=a.get(`st-ui-settings`)??70,t=r.has(`st-ui-settings`);lp.style.setProperty(`--btu-read-order`,String(e)),lp.classList.toggle(`st-btu-folded`,t),lp.classList.remove(`is-visual-last`),t||s.push({el:lp,order:e}),t&&(o+=1)}let c=document.getElementById(`top-settings-holder`),l=0;if(c){for(let e of c.querySelectorAll(`:scope > .drawer`))if(d(e)){if(e.classList.remove(`is-visual-last`),xa.has(e.id)){let t=a.get(e.id)??200,n=r.has(e.id);e.style.setProperty(`--btu-read-order`,String(t)),e.classList.toggle(`st-btu-folded`,n),e.classList.remove(`st-btu-3p`),n||s.push({el:e,order:t}),n&&(o+=1)}else{l+=1;let t=500+l*10,r=n;e.style.setProperty(`--btu-read-order`,String(t)),e.classList.add(`st-btu-3p`),e.classList.toggle(`st-btu-folded`,r),r||s.push({el:e,order:t}),r&&(o+=1)}}}s.length>0&&(s.sort((e,t)=>e.order-t.order),s[s.length-1].el.classList.add(`is-visual-last`)),up&&(up.hidden=!(z||o>0)),dp&&s_()}function a_(){dp=!1,fp=[],R&&(R.classList.remove(`is-open`),R.setAttribute(`aria-hidden`,`true`),R.innerHTML=``),up?.classList.remove(`is-active`),I?.classList.remove(`is-more-open`),d1()}function o_(){if(!R||!up)return;let e=window.innerWidth||390,t=window.innerHeight||780,n=e<=768,r=up.getBoundingClientRect(),i=z?I?.querySelector(`.st-rr-panel`)?.getBoundingClientRect():null;R.style.removeProperty(`top`),R.style.removeProperty(`bottom`),R.style.removeProperty(`left`),R.style.removeProperty(`right`);let a=n?Math.min(e-16,380):348;if(R.style.width=`${a}px`,z){let o=Math.round((i?.bottom||r.bottom)+6),s;R.style.top=`${Math.min(t-200,Math.max(8,o))}px`,s=n?Math.max(8,Math.round((e-a)/2)):r.left+a<=e-12?Math.max(10,Math.round(r.left)):Math.max(10,Math.min(e-a-10,Math.round(r.right-a))),R.style.left=`${s}px`;return}let o=r.left>e/2?Math.round(r.left-a-8):Math.round(r.right+8);if((o<8||o+a>e-8)&&(o=Math.max(8,Math.min(e-a-8,Math.round(r.right-a)))),R.style.left=`${o}px`,r.top>t*.52){let e=Math.max(12,Math.round(t-r.bottom));R.style.bottom=`${Math.min(t-160,e)}px`}else R.style.top=`${Math.max(10,Math.min(t-200,Math.round(r.top)))}px`}function s_(){if(!R)return;let e=A(),t=ft(e.readSetOrder),n=e.readSetFoldEnabled!==!1,r=new Set(n?pt(e.readSetFolded):[]),i=e.showWorkspaceFavorites!==!1,a=wl(),o=[],s=[];for(let e of t){if(e===`favorites`&&!i)continue;let t=lt.get(e);if(!t)continue;let n=r.has(e),c=e===`favorites`&&a===`st-ws-favorites`||e===`WI-SP-button`&&(a===`worldinfo`||a===`WI-SP-button`)||e===a,l={kind:`core`,id:e,label:t.shortLabel,fullLabel:t.label,icon:t.icon,isActive:c,isFolded:n};n?s.push(l):o.push(l)}let l=[],u=document.getElementById(`top-settings-holder`);if(u)for(let e of u.querySelectorAll(`:scope > .drawer`)){if(!d(e)||xa.has(e.id))continue;let t=r_(e);l.push({kind:`3p`,drawer:e,label:t.label,fullLabel:t.label,icon:t.iconClass,isActive:!!e.querySelector(`:scope > .drawer-content.openDrawer`),isFolded:n})}fp=[...o,...s,...l];let f=(e,t)=>`
        <button type="button" class="st-rmore-tile${e.isActive?` is-active`:``}${e.isFolded?` is-folded`:``}" data-rmore-idx="${t}" title="${c(e.fullLabel)}">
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
               </div>`:``;R.innerHTML=`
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
                <span>调整排序与隐藏项</span>
            </button>
        </div>`,o_()}function c_(){dp?a_():(d_(),dp=!0,u1(),up?.classList.add(`is-active`),I?.classList.add(`is-more-open`),s_(),R?.classList.add(`is-open`),R?.setAttribute(`aria-hidden`,`false`))}function l_(e=io()){let t=A().showWorkspaceFavorites!==!1;if(bf){bf.hidden=!t;let n=bf.querySelector(`.st-rail-fav-cnt`);n&&(n.textContent=e>0?String(e):``,n.hidden=e<=0)}cp&&(cp.hidden=!t)}function u_(e=wl()){let t=document.body.classList.contains(`st-shelf-open`);if(xf&&xf.classList.toggle(`is-active`,t&&!e),bf&&bf.classList.toggle(`is-active`,e===ba),cp&&cp.classList.toggle(`is-active`,e===ba),Tf&&Tf.classList.toggle(`is-active`,e===`st-ui-settings`),lp&&lp.classList.toggle(`is-active`,e===`st-ui-settings`),Sf){let t=!!(e&&e!==`st-ui-settings`);Sf.classList.toggle(`has-active-mod`,t)}let n=document.getElementById(`top-settings-holder`);if(n){for(let t of n.querySelectorAll(`:scope > .drawer`)){if(!xa.has(t.id))continue;let n=t.querySelector(`:scope > .drawer-toggle .drawer-icon`);if(!n)continue;let r=t.id===`WI-SP-button`&&(e===`worldinfo`||e===`WI-SP-button`)||t.id===e;n.classList.toggle(`openIcon`,r),n.classList.toggle(`closedIcon`,!r)}U()}}function d_(){let e=document.getElementById(`top-settings-holder`);if(!e)return!1;let t=!1;for(let n of e.querySelectorAll(`:scope > .drawer`)){if(xa.has(n.id))continue;let e=n.querySelector(`:scope > .drawer-content.openDrawer`);d(e)&&(e.classList.remove(`openDrawer`),e.classList.add(`closedDrawer`),e.style.removeProperty(`display`),t=!0);let r=n.querySelector(`:scope > .drawer-toggle .drawer-icon.openIcon`);r&&(r.classList.remove(`openIcon`),r.classList.add(`closedIcon`))}return t}function f_(){xl()}function p_(e){if(!d(e)||!e.isConnected)return!1;try{let t=getComputedStyle(e);if(t.display===`none`||t.visibility===`hidden`)return!1;let n=e.getBoundingClientRect();return n.width>0&&n.height>0}catch{return!1}}function m_(e){for(let t of e.querySelectorAll(`button[aria-label*="close" i], button[aria-label*="关闭"], [title*="关闭"], [title*="close" i], [data-action="close"], [data-dismiss="modal"], .modal-close, .popup-close, .dialog-close, .close-btn, .close-button, button[class*="close" i]`))if(d(t)&&p_(t))return t;for(let t of e.querySelectorAll(`.fa-xmark, .fa-times, .fa-close`)){let n=t.closest(`button, [role="button"], .menu_button, span, div`);if(d(n)&&n!==e&&p_(n)){let e=n.getBoundingClientRect();if(e.width<=64&&e.height<=64)return n}}return null}function h_(e){if(!d(e)||typeof MutationObserver!=`function`)return;uf.get(e)?.disconnect();let t=new MutationObserver(()=>{e.isConnected?(e.style.display===`none`&&e.style.removeProperty(`display`),t.disconnect(),uf.delete(e)):(t.disconnect(),uf.delete(e))});t.observe(e,{attributes:!0,attributeFilter:[`class`]}),uf.set(e,t)}var g_=[[`dialogue_popup`,`dialogue_popup_cancel`],[`select_chat_popup`,`select_chat_cross`],[`character_popup`,`character_cross`],[`logprobsViewer`,`logprobsViewerClose`]],__=[`shadow_popup`,`shadow_select_chat_popup`,`shadow_character_popup`,`options`,`extensionsMenu`,`character_context_menu`],v_=new Set([...g_.map(([e])=>e),...__]);function y_(e){return d(e)?`${e.id?`${e.id}:`:``}${String(e.textContent||``).trim().slice(0,64)}`:``}function b_(){let e=window.innerWidth||1,t=window.innerHeight||1,n=[document.body,document.getElementById(`sheld`)].filter(Boolean),r=[];for(let i of n)for(let n of[...i.children]){if(!d(n)||lf.has(n.tagName)||sf.has(n.id)||cf.has(n.id)||n.dataset.btuFloatManaged===`1`)continue;let i;try{i=getComputedStyle(n)}catch{continue}if(i.display===`none`||i.visibility===`hidden`||i.pointerEvents===`none`)continue;let a=n.getBoundingClientRect();if(a.width<20||a.height<20)continue;let o=a.width>=e*.72&&a.height>=t*.72;if(!(i.position===`fixed`||i.position===`absolute`&&o))continue;let s=`${n.id||``} ${typeof n.className==`string`?n.className:``}`,c=n.getAttribute(`role`)===`dialog`||n.getAttribute(`aria-modal`)===`true`||/(modal|backdrop|overlay|popup|dialog|mask|lightbox|settings[-_]?panel|drawer)/i.test(s)&&a.width>=200&&a.height>=150;(o||c)&&r.push({el:n,coversViewport:o})}return r}function x_(){let e=new Map;for(let t of document.querySelectorAll(`dialog[open]`))d(t)&&!sf.has(t.id)&&e.set(t,y_(t));for(let t of v_){let n=document.getElementById(t);d(n)&&p_(n)&&e.set(n,y_(n))}for(let t of document.querySelectorAll(`#movingDivs .floating_panel_close`)){if(!d(t)||!p_(t))continue;let n=t.closest(`#movingDivs > *`)||t;d(n)&&!e.has(n)&&e.set(n,y_(n))}for(let{el:t}of b_())e.has(t)||e.set(t,y_(t));return e}function S_({onlySnapshots:e=null}={}){let t=e instanceof Map,n=t?null:x_(),r=n=>t?!d(n)||!e.has(n)?!1:!v_.has(n.id)||e.get(n)===y_(n):!0;wg(!1),Cg(),d_();for(let e of[...document.querySelectorAll(`dialog[open]`)])if(!sf.has(e.id)&&r(e))try{let t=e.querySelector(`.popup-button-close, .popup-button-cancel`);d(t)&&p_(t)?t.click():typeof e.close==`function`&&e.close()}catch{}for(let[e,t]of g_){let n=document.getElementById(e);if(n&&p_(n)&&r(n)){let e=document.getElementById(t);if(d(e)&&p_(e))try{e.click()}catch{}}}for(let e of __){let t=document.getElementById(e);t&&p_(t)&&r(t)&&(t.style.display=`none`)}for(let e of[...document.querySelectorAll(`#movingDivs .floating_panel_close`)])if(d(e)&&p_(e)&&r(e.closest(`#movingDivs > *`)||e))try{e.click()}catch{}let i=b_().filter(({el:e})=>r(e));if(i.length>0)try{document.dispatchEvent(new KeyboardEvent(`keydown`,{key:`Escape`,code:`Escape`,keyCode:27,bubbles:!0,cancelable:!0}))}catch{}for(let{el:e,coversViewport:t}of i){if(!p_(e))continue;let n=m_(e);if(n)try{n.click()}catch{}if(p_(e))try{e.dispatchEvent(new KeyboardEvent(`keydown`,{key:`Escape`,code:`Escape`,keyCode:27,bubbles:!0,cancelable:!0}))}catch{}if(p_(e)&&t)try{e.dispatchEvent(new MouseEvent(`click`,{bubbles:!0,cancelable:!0}))}catch{}p_(e)&&(e.classList.remove(`open`,`is-open`,`show`,`active`,`visible`,`modal-open`),p_(e)&&(e.style.display=`none`,h_(e)))}if(!(t&&([...document.querySelectorAll(`dialog[open]`)].some(t=>!sf.has(t.id)&&!e.has(t))||g_.some(([e])=>{let t=document.getElementById(e);return t&&p_(t)&&!r(t)})))){document.body.classList.remove(`modal-open`,`no-scroll`,`overflow-hidden`),document.body.style.overflow===`hidden`&&document.body.style.removeProperty(`overflow`),document.documentElement.style.overflow===`hidden`&&document.documentElement.style.removeProperty(`overflow`);let e=document.getElementById(`sheld`);e instanceof HTMLElement&&(e.hasAttribute(`inert`)&&e.removeAttribute(`inert`),e.style.pointerEvents===`none`&&e.style.removeProperty(`pointer-events`))}if(n){for(let e of[...n.keys()])v_.has(e.id)&&!p_(e)&&n.delete(e);return n}return null}function C_(){return dp?(a_(),!0):ep?(Cg(),!0):N?.classList.contains(`is-mob-hub-open`)?(wg(!1),!0):!1}function w_(e=A(),t=window.innerWidth||390){let n=t>768,r=n?e.pcReadLayoutMode===`single`?`single`:`dual`:e.mobReadLayoutMode===`dual`?`dual`:`single`,i=n?e.pcReadAutoHide!==!1:e.mobReadAutoHide!==!1,a=n?e.pcReadScrollUpReveal!==!1:e.mobReadScrollUpReveal!==!1,o=n?e.pcReadIdleHideSec:e.mobReadIdleHideSec,s=Number.isFinite(Number(o))?Math.max(0,Math.round(Number(o))):5;return{isPcViewport:n,isSingle:r===`single`,pos:`reader`,autoHide:i,scrollUpReveal:a,idleHideSec:s}}function T_(e=A(),{compact:t=!1,isPcViewport:n=!1}={}){let r=w_(e,n?1024:390),i=[e.readSetFoldEnabled===!1?`0`:`1`,e.showWorkspaceFavorites===!1?`0`:`1`,(e.readSetOrder||[]).join(`,`),(e.readSetFolded||[]).join(`,`)].join(`/`);return r.isSingle?[n?`pc-single`:`mob-single`,r.pos,r.autoHide?`1`:`0`,r.scrollUpReveal?`1`:`0`,String(r.idleHideSec),e.readBlankTapMode||`single`,e.readExitTwoStep===!1?`0`:`1`,i].join(`|`):t?n?[`pc-edge`,e.mobReadTabSide,e.mobReadTabOffset,e.pcReadNavDir,e.pcReadNavV,e.pcReadNavH,e.pcReadSetDir,e.pcReadSetV,e.pcReadSetH,i].join(`|`):[`mob`,e.mobReadTabSide,e.mobReadTabOffset,e.mobReadNavDir,e.mobReadNavV,e.mobReadNavH,e.mobReadSetDir,e.mobReadSetV,e.mobReadSetH,i].join(`|`):[`pc`,e.pcReadNavDir,e.pcReadNavV,e.pcReadNavH,e.pcReadSetDir,e.pcReadSetV,e.pcReadSetH,i].join(`|`)}function E_(e,t){let n=e&&e.width>=120?e.left:Math.round(t*.2),r=e&&e.width>=120?e.right:Math.round(t*.8),i=Math.max(120,r-n),a=document.getElementById(`send_form`)?.getBoundingClientRect?.(),o=a&&a.width>=Math.max(200,i*.6)&&a.left>=n-2&&a.right<=r+2;return{sheldLeft:n,sheldRight:r,barLeft:o?a.left:n,barRight:o?a.right:r}}function e1(e=null){let t;if(e)t=e;else{let e=Math.max(260,window.innerWidth||document.documentElement.clientWidth||390),n=Math.max(320,window.innerHeight||document.documentElement.clientHeight||780),r=0,i=0;if(F)try{let e=getComputedStyle(F),t=Number.parseFloat(e.scrollMarginTop),n=Number.parseFloat(e.scrollMarginBottom);Number.isFinite(t)&&(r=Math.max(0,t)),Number.isFinite(n)&&(i=Math.max(0,n))}catch{}let a=document.getElementById(`form_sheld`)?.getBoundingClientRect(),o=a&&a.height>0&&a.top>120?a.top:n-i,{sheldLeft:s,sheldRight:c,barLeft:l,barRight:u}=E_(document.getElementById(`sheld`)?.getBoundingClientRect(),e);t={width:e,height:n,topInset:r,bottomInset:i,formTop:o,sheldLeft:s,sheldRight:c,barLeft:l,barRight:u}}let n=document.getElementById(`top-settings-holder`),r=n?[...n.querySelectorAll(`:scope > .drawer`)].filter(e=>!e.classList.contains(`st-btu-folded`)).length:6,i=(cp&&!cp.hidden&&!cp.classList.contains(`st-btu-folded`)?1:0)+(lp&&!lp.classList.contains(`st-btu-folded`)?1:0)+(up&&!up.hidden?1:0),a=Math.max(3,r+i),o=F?.querySelectorAll(`.st-rl-btn`).length||5,s=V?o:Math.max(3,o-1);return{viewport:t,measures:{navCount:s,setCount:a,usePcBars:t.width>768}}}function t1(){if(F){delete F.dataset.dir,delete F.dataset.edgeSide;for(let e of[`--st-rl-left`,`--st-rl-right`,`--st-rl-top`,`--st-rl-bottom`,`--st-rl-max-w`,`--st-rl-max-h`])F.style.removeProperty(e)}if(I){delete I.dataset.dir,delete I.dataset.singlePos;for(let e of[`--st-rr-left`,`--st-rr-right`,`--st-rr-top`,`--st-rr-bottom`,`--st-rr-max-w`,`--st-rr-max-h`])I.style.removeProperty(e)}}function n1(e,t,n,{isEar:r=!1,vw:i=window.innerWidth,vh:a=window.innerHeight,anchorRightVertical:o=!0}={}){if(!e||!n)return;if(r){let r=n.side===`right`,i=n.side===`bottom`,o=Math.max(0,Math.round(a-(n.y+n.h)));e.style.setProperty(`--${t}-left`,r?`auto`:`${n.x}px`),e.style.setProperty(`--${t}-right`,r?`0px`:`auto`),e.style.setProperty(`--${t}-top`,i?`auto`:`${n.y}px`),e.style.setProperty(`--${t}-bottom`,i?`${o}px`:`auto`);return}let s=n.dir===`horizontal`&&n.hAlign===`right`||o&&n.dir===`vertical`&&n.hAlign===`right`,c=n.v===`bottom`,l=Math.max(8,Math.round(i-(n.x+n.w))),u=Math.max(10,Math.round(a-(n.y+n.h)));e.style.setProperty(`--${t}-left`,s?`auto`:`${n.x}px`),e.style.setProperty(`--${t}-right`,s?`${l}px`:`auto`),e.style.setProperty(`--${t}-top`,c?`auto`:`${n.y}px`),e.style.setProperty(`--${t}-bottom`,c?`${u}px`:`auto`),e.style.setProperty(`--${t}-max-w`,`${n.maxW}px`),e.style.setProperty(`--${t}-max-h`,`${n.maxH}px`)}function r1(){if(!op&&!sp)return;let e=m(),t=`角色详情`,n=``,r=`fa-regular fa-id-card`;if(e?.groupId&&Array.isArray(e.groups)){let i=e.groups.find(t=>String(t?.id)===String(e.groupId));t=i?.name||`群聊`,i?.avatar_url&&(n=i.avatar_url),r=`fa-solid fa-users`}else if(e?.characterId!==void 0&&e?.characters?.[e.characterId]){let i=e.characters[e.characterId];t=i?.name||`角色详情`,n=g(i),r=`fa-regular fa-id-card`}else t=`临时聊天`,r=`fa-regular fa-comment-dots`;let i=op?.closest(`.st-rr-char-chip`)||sp?.closest(`.st-rr-char-chip`);if(i&&(i.title=`${t} · 角色详情与存档`,i.setAttribute(`aria-label`,`${t} 详情`)),op){if(n)op.dataset.src!==n&&(op.dataset.src=n,op.src=n),op.hidden=!1,sp&&(sp.hidden=!0);else if(op.hidden=!0,delete op.dataset.src,op.removeAttribute(`src`),sp){sp.hidden=!1;let e=sp.querySelector(`i`);e&&(e.className=r)}}}function i1(e){if(!F||!I)return;let{width:t,height:n,topInset:r,formTop:i,sheldLeft:a,sheldRight:o}=e,s=Number.isFinite(e.barLeft)?e.barLeft:a,c=Number.isFinite(e.barRight)?e.barRight:o,l=t<=768,u=l?Math.max(0,r):0,d=Math.max(0,Math.round(n-i));delete F.dataset.dir,delete F.dataset.edgeSide,delete I.dataset.dir,I.dataset.singlePos=`reader`;let f=8;if(l)I.dataset.aligned=`full`,I.style.setProperty(`--st-rr-left`,`0px`),I.style.setProperty(`--st-rr-right`,`0px`),I.style.setProperty(`--st-rr-top`,`0px`),I.style.setProperty(`--st-rr-width`,`100%`),I.style.setProperty(`--st-rr-max-w`,`100vw`),I.style.setProperty(`--st-rr-max-h`,`${56+u}px`);else{f=Math.max(8,Math.round(s)+8);let e=Math.max(280,Math.min(t-f-8,Math.round(c-s)-16));I.dataset.aligned=`sheld`,I.style.setProperty(`--st-rr-left`,`${f}px`),I.style.setProperty(`--st-rr-right`,`auto`),I.style.setProperty(`--st-rr-top`,`8px`),I.style.setProperty(`--st-rr-width`,`auto`),I.style.setProperty(`--st-rr-max-w`,`${e}px`),I.style.setProperty(`--st-rr-max-h`,`62px`)}I.style.setProperty(`--st-rr-bottom`,`auto`);let p=l?7:f+8,m=l?u+7:14;if(F.style.setProperty(`--st-rl-left`,`${p}px`),F.style.setProperty(`--st-rl-right`,`auto`),F.style.setProperty(`--st-rl-top`,`${m}px`),F.style.setProperty(`--st-rl-bottom`,`auto`),L){let e=t-o;!l&&e>=54?(L.style.setProperty(`--st-rj-left`,`${Math.round(o+10)}px`),L.style.setProperty(`--st-rj-right`,`auto`),L.dataset.side=`outer`):(L.style.setProperty(`--st-rj-left`,`auto`),L.style.setProperty(`--st-rj-right`,`10px`),L.dataset.side=`inner`),L.style.setProperty(`--st-rj-bottom`,`${d+10}px`)}}function a1(e=A(),t=null){if(!F||!I){t1();return}let{viewport:n,measures:r}=e1(t);if(z){i1(n),dp&&o_();return}if(delete I.dataset.singlePos,!V){let t=xt(e,n,r);delete F.dataset.edgeSide,F.dataset.dir=t.nav.dir,I.dataset.dir=t.set.dir,n1(F,`st-rl`,t.nav,{isEar:!1,vw:n.width,vh:n.height,anchorRightVertical:!1}),n1(I,`st-rr`,t.set,{isEar:!1,vw:n.width,vh:n.height,anchorRightVertical:!1}),F.style.setProperty(`--st-read-left-x`,`${t.nav.x}px`),I.style.setProperty(`--st-read-right-x`,`${t.set.x}px`),dp&&o_();return}let i=bt(e,n,r);F.dataset.edgeSide=i.ear.side,Sm?(delete F.dataset.dir,n1(F,`st-rl`,i.ear,{isEar:!0,vw:n.width,vh:n.height})):(F.dataset.dir=i.nav.dir,n1(F,`st-rl`,i.nav,{isEar:!1,vw:n.width,vh:n.height,anchorRightVertical:!0})),I.dataset.dir=i.set.dir,n1(I,`st-rr`,i.set,{isEar:!1,vw:n.width,vh:n.height,anchorRightVertical:!0}),dp&&o_()}function o1(){clearTimeout(Tm),F?.classList.remove(`is-idle`),(z&&B||V&&Sm)&&(Tm=window.setTimeout(()=>{(z&&B||V&&Sm)&&F?.classList.add(`is-idle`)},2400))}function s1(){if(!L)return;let e=z&&!B;L.classList.toggle(`is-show`,e)}function c1(){vm&&(clearTimeout(vm),vm=0),ym&&bm&&ym.removeEventListener(`animationend`,bm),bm=ym=null,I&&(I.classList.remove(`is-expanding`),I.style.removeProperty(`--st-rr-anim-w`),I.style.removeProperty(`--st-rr-dock-w`))}function l1(){if(!z||B||!I||window.matchMedia?.(`(prefers-reduced-motion: reduce)`)?.matches)return;let e=I.querySelector(`.st-rr-panel`),t=I.querySelector(`.st-rr-dock-row`);if(!e||!t||I.querySelector(`.drawer-content.openDrawer`))return;c1();let n=Math.ceil(e.getBoundingClientRect().width),r=Math.ceil(t.getBoundingClientRect().width);n<=48||r<=44||(I.style.setProperty(`--st-rr-anim-w`,`${n}px`),I.style.setProperty(`--st-rr-dock-w`,`${r}px`),e.offsetWidth,I.classList.add(`is-expanding`),ym=e,bm=t=>{t&&t.target!==e||c1()},e.addEventListener(`animationend`,bm),vm=window.setTimeout(c1,340))}function u1(){dm&&(clearTimeout(dm),dm=0)}function d1(){if(u1(),!z||B||lm<=0||fm||dp)return;let e=document.body.classList;e.contains(`st-shelf-open`)||e.contains(`st-ws-open`)||e.contains(`st-modal-open`)||I?.querySelector(`.drawer-content.openDrawer`)||(dm=window.setTimeout(()=>{if(dm=0,!z||B||lm<=0||fm||dp)return;let e=document.body.classList;e.contains(`st-shelf-open`)||e.contains(`st-ws-open`)||e.contains(`st-modal-open`)||I?.querySelector(`.drawer-content.openDrawer`)||m1(!0)},lm*1e3))}function f1(){if(!z||B||lm<=0)return;let e=performance.now();e-pm<250||(pm=e,d1())}function p1(e=null){if(F&&I){if(document.body.classList.toggle(`st-read-single-mode`,z),document.body.classList.toggle(`st-read-edge-mode`,!z&&V),z){let t=!sm&&lm<=0&&!B,n=sm||lm>0;document.body.classList.remove(`st-read-edge-collapsed`),document.body.classList.toggle(`st-read-single-collapsed`,B),document.body.classList.toggle(`st-read-top-pinned`,t),document.body.classList.toggle(`st-read-top-overlay`,n),F.classList.toggle(`is-collapsed`,B),F.classList.remove(`is-guided`),I.classList.toggle(`is-collapsed`,B),B?(c1(),a_(),u1()):d1(),r1(),a1(A(),e),s1(),o1(),B||(wd(),U())}else u1(),c1(),s1(),document.body.classList.remove(`st-read-single-collapsed`,`st-read-top-pinned`,`st-read-top-overlay`),V?(document.body.classList.toggle(`st-read-edge-collapsed`,Sm),F.classList.toggle(`is-collapsed`,Sm),I.classList.toggle(`is-collapsed`,Sm),Sm&&a_(),a1(),o1(),Sm||(wd(),U())):(clearTimeout(Tm),document.body.classList.remove(`st-read-edge-collapsed`),F.classList.remove(`is-collapsed`,`is-idle`,`is-guided`),I.classList.remove(`is-collapsed`),a1(),eh===`mob`&&b1(!1),wd())}}function m1(e){if(!z)return;let t=!!e;B!==t&&(um=performance.now(),_m=gm=0,B=t,p1(),t||l1())}function h1(e){z?m1(e):V&&(Sm=!!e,p1())}function g1(){if(!mm)return;let e=mm.scrollTop,t=e-hm;if(hm=e,!z||dp||!sm&&!cm)return;let n=document.body.classList;n.contains(`st-shelf-open`)||n.contains(`st-ws-open`)||n.contains(`st-modal-open`)||(performance.now()-um<360?_m=gm=0:t>0?(_m=0,sm&&!B&&(gm+=t)>=44&&e>20&&(gm=0,m1(!0))):t<0&&(gm=0,cm&&B&&(_m+=-t)>=48&&(_m=0,m1(!1))))}function _1(e){if(!mm||!z||!cm||!B||e.touches?.length!==1){xm.active=!1;return}let t=e.touches[0];xm.active=!0,xm.startX=t.clientX,xm.startY=t.clientY;let n=Math.max(0,mm.scrollHeight-mm.clientHeight);xm.startAtBottom=n<=8||mm.scrollTop>=n-10,xm.startAtTop=mm.scrollTop<=6}function v1(e){if(!xm.active||(xm.active=!1,!z||!cm||!B||dp)||performance.now()-um<360)return;let t=document.body.classList;if(t.contains(`st-shelf-open`)||t.contains(`st-ws-open`)||t.contains(`st-modal-open`))return;let n=e.changedTouches?.[0];if(!n)return;let r=n.clientX-xm.startX,i=n.clientY-xm.startY;Math.abs(i)<52||Math.abs(i)<Math.abs(r)*1.4||(i<-52&&xm.startAtBottom||i>52&&xm.startAtTop)&&m1(!1)}function y1(){let e=document.getElementById(`chat`);e!==mm&&(mm?.removeEventListener(`scroll`,g1),mm?.removeEventListener(`touchstart`,_1),mm?.removeEventListener(`touchend`,v1),mm=e instanceof HTMLElement?e:null)&&(hm=mm.scrollTop,_m=gm=0,mm.addEventListener(`scroll`,g1,{passive:!0}),mm.addEventListener(`touchstart`,_1,{passive:!0}),mm.addEventListener(`touchend`,v1,{passive:!0}))}function b1(e=!0){clearTimeout(Em);let t=eh||(V?`mob`:`pc`);if(eh=null,pp&&pp.classList.remove(`is-show`),F?.classList.remove(`is-guided`),e)try{localStorage.setItem(t===`mob`?ef:nf,`1`)}catch{}}function x1(){if(!pp||document.body.classList.contains(`st-shelf-open`))return;let e=z?`single`:V?`mob`:`pc`,t=!1;try{t=e===`mob`||e===`single`?localStorage.getItem(ef)===`1`||localStorage.getItem(tf)===`1`:localStorage.getItem(nf)===`1`}catch{t=!1}if(t)return;let n=pp.querySelector(`.st-read-hint-text`);n&&(n.textContent=e===`single`?`轻点正文空白处或上下滑动可隐藏与展开阅读栏`:e===`mob`?`点击贴边按钮展开工具栏，点击空白处或「收起」隐藏`:`阅读导航与酒馆设置栏可自由调整位置与排布`),eh=e===`single`?`mob`:e,pp.classList.add(`is-show`),F?.classList.toggle(`is-guided`,e===`mob`),clearTimeout(Em),Em=window.setTimeout(()=>b1(!0),8500)}function S1(){H.count=0,H.lastUpTs=0,H.validDown=!1}function C1(e){var t;if(document.body.classList.contains(`st-shelf-open`)){H.validDown=!1;return}let n=A(),r=z?n.readBlankTapMode||`single`:`off`,i=z&&r!==`off`,a=!z&&V&&Sm&&!!n.mobReadDoubleTap;if(!i&&!a||dp||performance.now()<th||!e.isPrimary||e.pointerType===`mouse`&&e.button!==0){H.validDown=!1;return}if(t=e.target,!u(t)||!t.closest(`#sheld`)||t.closest(`#form_sheld, #st-read-left, #st-read-right, #st-read-jumps, #st-read-more, #st-workspace, #st-detail, #st-timeline-modal, #st-read-hint, #st-read-sel-bar, #st-read-note-pop, #st-read-drawer, #st-import-modal, #st-update-modal, #st-tag-manager, #st-batch-tag-modal, #st-batch-del-modal, #st-batch-lore-modal, #st-wi-group-modal, #st-wi-transfer-modal, #st-wi-apply-order-modal, #st-wi-del-modal, #st-settings-confirm-modal, dialog[open], .popup, .actionButtonsModal, .drawer-content.openDrawer, [data-btu-float-managed="1"]`)||t.closest(`a, button, input, textarea, select, label, summary, [onclick], [role="button"], [contenteditable], audio, video, iframe, .mes_button, .mes_buttons, .swipe_left, .swipe_right, .extraMesButtons, .mes_edit, .mes_edit_buttons, .qr--button, .custom-swipe-arrow, .mes_reasoning_header, .mes_reasoning_arrow, .mes_reasoning_actions, .avatar, .mesAvatarWrapper, .note-btu-hl, .note-btu-badge`)){S1();return}let o=document.body.classList;o.contains(`st-ws-open`)||o.contains(`st-modal-open`)||(window.getSelection?.()?.toString?.().trim()||``).length>0?S1():(H.downX=e.clientX,H.downY=e.clientY,H.downTime=performance.now(),H.validDown=!0)}function w1(e){if(!H.validDown)return;if(H.validDown=!1,document.body.classList.contains(`st-shelf-open`)||dp||performance.now()<th){S1();return}let t=A(),n=z?t.readBlankTapMode||`single`:`off`,r=z&&n!==`off`,i=!z&&V&&Sm&&!!t.mobReadDoubleTap;if(!r&&!i){S1();return}let a=performance.now();if(Math.hypot(e.clientX-H.downX,e.clientY-H.downY)>12||a-H.downTime>340||(window.getSelection?.()?.toString?.().trim()||``).length>0){S1();return}if(z&&n===`single`){S1(),b1(!0),m1(!B);return}let o=Math.hypot(e.clientX-H.lastX,e.clientY-H.lastY);if(H.count===1&&a-H.lastUpTs<=290&&o<=28){S1();try{window.getSelection?.()?.removeAllRanges?.()}catch{}b1(!0),z?m1(!B):h1(!1)}else H.count=1,H.lastUpTs=a,H.lastX=e.clientX,H.lastY=e.clientY}function T1(e){z||!V||Sm||document.body.classList.contains(`st-shelf-open`)||e.target.closest(`#st-read-left, #st-read-right, #st-read-more, #st-workspace, #st-detail, #st-timeline-modal, #st-read-hint, #st-read-sel-bar, #st-read-note-pop, #st-read-drawer, .drawer-content.openDrawer, [data-btu-float-managed="1"]`)||(th=performance.now()+420,S1(),h1(!0))}function E1(e){document.body.classList.contains(`st-shelf-open`)||e.target?.closest?.(`[data-btu-float-managed="1"]`)&&(z&&!B?m1(!0):V&&!Sm&&h1(!0))}function e0(e){let t=e.target.closest(`#top-settings-holder > .drawer > .drawer-toggle`);if(!t){let t=e.target.closest(`#top-settings-holder > *`);t&&!xa.has(t.id)&&(Cl()&&xl(),wg(!1));return}let n=t.closest(`.drawer`);if(!n?.id||!xa.has(n.id)){Cl()&&xl(),wg(!1),!n?.querySelector(`:scope > .drawer-content`)&&V&&!document.body.classList.contains(`st-shelf-open`)&&h1(!0);return}d_(),a_(),wg(!1),Cg(),e.preventDefault(),e.stopImmediatePropagation(),e.stopPropagation();let r=n.id===`WI-SP-button`?`worldinfo`:n.id;!document.body.classList.contains(`st-shelf-open`)&&!z&&V&&h1(!0),bl(r)}function t0(e){let t=e===!0||!!e?.force;om&&cancelAnimationFrame(om),om=requestAnimationFrame(()=>{if(om=0,!F||!I||document.body.classList.contains(`st-shelf-open`))return;let e=document.getElementById(`sheld`);if(!e)return;let n=e.getBoundingClientRect();if(n.width<120)return;let r=A(),i=window.innerWidth,a=window.innerHeight,o=0,s=0;try{let e=getComputedStyle(F),t=Number.parseFloat(e.scrollMarginTop),n=Number.parseFloat(e.scrollMarginBottom);Number.isFinite(t)&&(o=Math.max(0,t)),Number.isFinite(n)&&(s=Math.max(0,n))}catch{}let c=w_(r,i),l=c.isSingle,u=!l&&(i<=768||n.left<64||i-n.right<64),d=Math.max(8,Math.round(n.left-46-12)),f=Math.min(i-46-8,Math.round(n.right+12)),p=document.getElementById(`form_sheld`)?.getBoundingClientRect(),m=p&&p.height>0&&p.top>120?Math.round(p.top):a-s,{sheldLeft:h,sheldRight:g,barLeft:_,barRight:v}=E_(n,i),y={width:Math.max(260,i),height:Math.max(320,a),topInset:o,bottomInset:s,formTop:m,sheldLeft:h,sheldRight:g,barLeft:_,barRight:v},b=Math.round(h),x=Math.round(g),S=Math.round(_),C=Math.round(v),ee=T_(r,{compact:u,isPcViewport:i>768}),w=z,T=V;z=l,c.pos,sm=c.autoHide,cm=c.scrollUpReveal,lm=c.idleHideSec,V=u,z?((!w||Cm)&&(B=!1,um=performance.now(),_m=gm=0),y1()):V&&(!T||w||Cm)&&(Sm=!0);let te=Cm;Cm=!1,i_(r);let ne=wm.leftX!==d||wm.rightX!==f||wm.compact!==u||wm.single!==z||wm.vw!==i||wm.vh!==a||wm.formTop!==m||wm.sheldL!==b||wm.sheldR!==x||wm.barL!==S||wm.barR!==C||wm.sig!==ee;(t||ne||te||w!==z||T!==V)&&(wm={leftX:d,rightX:f,compact:u,single:z,vw:i,vh:a,formTop:m,sheldL:b,sheldR:x,barL:S,barR:C,sig:ee},document.body.classList.toggle(`st-read-compact`,u),F.style.setProperty(`--st-read-left-x`,`${d}px`),I.style.setProperty(`--st-read-right-x`,`${f}px`),p1(y),(z?!B:!V||!Sm)&&wd(),x1())})}function n0(){t0(),dp&&o_(),ep&&Tg(ep),window.innerWidth>768&&N?.classList.contains(`is-mob-hub-open`)&&wg(!1)}function r0(){let e=document.getElementById(`chat`);if(!e)return;let t=e.getBoundingClientRect(),n=[...e.querySelectorAll(`:scope > .mes`)].filter(e=>e.offsetHeight>0);if(n.length===0){e.scrollTo({top:0,behavior:`smooth`});return}let r=-1;for(let e=0;e<n.length;e++)if(n[e].getBoundingClientRect().bottom>t.top+20){r=e;break}r<0&&(r=n.length-1);let i=n[r].getBoundingClientRect().top-t.top,a=n[r];i>=-18&&i<=24&&r>0&&(a=n[r-1]);let o=a.getBoundingClientRect(),s=Math.max(0,e.scrollTop+(o.top-t.top)-8);e.scrollTo({top:s,behavior:`smooth`})}function i0(){let e=document.getElementById(`chat`);e&&e.scrollTo({top:e.scrollHeight,behavior:`smooth`})}function a0({onShelfHome:e,onOpenShelf:t,onCharDetail:n,onOpenReaderNotes:r}={}){if(N||document.getElementById(`st-rail`))return;mp=t||null,hp=n||null,gp=r||null;let i=h();N=document.createElement(`nav`),N.id=`st-rail`,N.classList.add(`st-shell-root`),i&&N.classList.add(`is-tt`),N.dataset.mobHubLayout=A().mobHubLayout===`list`?`list`:`grid`,N.setAttribute(`aria-label`,`主导航`),N.innerHTML=`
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
        <div class="st-rail-tail${i?` is-tt`:``}">
            ${i?`<button type="button" class="st-rail-item is-tt-menu" data-act="tt-menu" title="TauriTavern 工具" aria-label="TT 工具">
                           <i class="fa-solid fa-bolt"></i>
                           <span class="st-rail-text">TT</span>
                       </button>`:``}
            <button type="button" class="st-rail-item is-ext-menu" data-act="community-menu" title="扩展快捷菜单" aria-label="扩展快捷菜单" hidden>
                <i class="fa-solid fa-wand-magic-sparkles"></i>
                <span class="st-rail-text">插件</span>
            </button>
            <button type="button" class="st-rail-item" data-act="settings" title="界面设置" aria-label="界面设置">
                <i class="fa-solid fa-gear"></i>
                <span class="st-rail-text">设置</span>
            </button>
        </div>`,document.body.appendChild(N),P=document.createElement(`div`),P.id=rf,P.className=`st-shell-root`,P.setAttribute(`role`,`menu`),P.setAttribute(`aria-hidden`,`true`),document.body.appendChild(P),F=document.createElement(`nav`),F.id=`st-read-left`,F.setAttribute(`aria-label`,`阅读导航`),F.innerHTML=`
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
        </div>`,document.body.appendChild(F),L=document.createElement(`div`),L.id=`st-read-jumps`,L.setAttribute(`aria-label`,`快速跳转`),L.innerHTML=`
        <button type="button" class="st-rbj-btn" data-act="scroll-top" title="回到本条顶部 / 上一条" aria-label="回到本条顶部 / 上一条">
            <i class="fa-solid fa-chevron-up" aria-hidden="true"></i>
        </button>
        <button type="button" class="st-rbj-btn" data-act="scroll-bottom" title="滚动到底部" aria-label="滚动到底部">
            <i class="fa-solid fa-chevron-down" aria-hidden="true"></i>
        </button>`,document.body.appendChild(L),I=document.createElement(`nav`),I.id=`st-read-right`,I.setAttribute(`aria-label`,`阅读设置与酒馆工具`),I.innerHTML=`
        <div class="st-rr-panel">
            <div class="st-rr-dock-row">
                <div class="st-rr-top-nav" aria-label="退出与角色详情">
                    <button type="button" class="st-rr-top-back" data-act="go-shelf" title="退出到角色卡书架" aria-label="退出">
                        <i class="fa-solid fa-chevron-left"></i>
                        <span class="st-rr-dock-lbl">退出</span>
                    </button>
                    <button type="button" class="st-rr-char-chip" data-act="char-detail" title="角色详情与存档" aria-label="角色详情">
                        <img class="st-rr-char-avatar" alt="" hidden>
                        <span class="st-rr-char-fallback" aria-hidden="true"><i class="fa-regular fa-id-card"></i></span>
                        <span class="st-rr-dock-lbl">详情</span>
                    </button>
                    <button type="button" class="st-rr-bookmark-btn" data-act="reader-notes" title="书签、笔记与全书搜索" aria-label="书签">
                        <i class="fa-regular fa-bookmark" aria-hidden="true"></i>
                        <span class="st-rr-dock-lbl">书签</span>
                    </button>
                </div>
                <div class="st-rr-drawers">
                    <button type="button" class="st-rr-btn st-rr-fav-btn" data-act="favorites" title="收藏的设置" aria-label="收藏的设置">
                        <i class="fa-solid fa-star"></i>
                        <span class="st-rr-dock-lbl">收藏</span>
                    </button>
                    <button type="button" class="st-rr-btn st-rr-settings-btn" data-act="settings" title="界面设置" aria-label="界面设置">
                        <i class="fa-solid fa-gear"></i>
                        <span class="st-rr-dock-lbl">设置</span>
                    </button>
                </div>
                <div class="st-rr-tail">
                    <button type="button" class="st-rr-btn st-rr-more-btn" data-act="toggle-more" title="更多设置与扩展" aria-label="更多设置" hidden>
                        <i class="fa-solid fa-ellipsis"></i>
                        <span class="st-rr-dock-lbl">更多</span>
                    </button>
                </div>
            </div>
        </div>`,document.body.appendChild(I),R=document.createElement(`div`),R.id=`st-read-more`,R.setAttribute(`role`,`menu`),R.setAttribute(`aria-hidden`,`true`),document.body.appendChild(R),pp=document.createElement(`div`),pp.id=`st-read-hint`,pp.setAttribute(`role`,`status`),pp.innerHTML=`
        <i class="fa-solid fa-sliders" aria-hidden="true"></i>
        <span class="st-read-hint-text">点击贴边按钮展开工具栏，点击空白处或「收起」隐藏</span>
        <div class="st-read-hint-acts">
            <button type="button" class="st-read-hint-btn" data-act="open-layout-settings">去调整</button>
            <button type="button" class="st-read-hint-btn st-read-hint-ok" data-act="dismiss-hint">知道了</button>
        </div>`,document.body.appendChild(pp),yf=N.querySelector(`.st-rail-drawers`),bf=N.querySelector(`[data-act="favorites"]`),xf=N.querySelector(`[data-act="home-shelf"]`),Sf=N.querySelector(`[data-act="toggle-mob-hub"]`),Cf=N.querySelector(`[data-act="tt-menu"]`),wf=N.querySelector(`[data-act="community-menu"]`),Tf=N.querySelector(`[data-act="settings"]`),ap=I.querySelector(`.st-rr-drawers`),op=I.querySelector(`.st-rr-char-avatar`),sp=I.querySelector(`.st-rr-char-fallback`),cp=I.querySelector(`[data-act="favorites"]`),lp=I.querySelector(`[data-act="settings"]`),up=I.querySelector(`[data-act="toggle-more"]`),op?.addEventListener(`error`,()=>{op&&(op.hidden=!0),sp&&(sp.hidden=!1)}),yf.addEventListener(`click`,e0,!0),ap.addEventListener(`click`,e0,!0),xf.addEventListener(`click`,()=>{let t=!!wl();wg(!1),Cg(),d_(),xl(),e?.({closedWorkspace:t})}),Sf?.addEventListener(`click`,()=>{wg(!N.classList.contains(`is-mob-hub-open`))}),Cf?.addEventListener(`click`,()=>Eg(`tt`)),wf?.addEventListener(`click`,()=>Eg(`community`)),P.addEventListener(`click`,e=>{let t=e.target.closest(`[data-rm-idx]`);if(!t)return;let n=Number(t.dataset.rmIdx),r=tp[n];Cg(),r&&(d(r.targetEl)&&r.targetEl.isConnected?r.targetEl.click():typeof r.fallback==`function`&&r.fallback().catch(e=>{nh(`执行快捷工具失败:`,r.label,e),globalThis.toastr?.error?.(`打开「${r.label}」失败：${e?.message??e}`)}))}),bf?.addEventListener(`click`,()=>{wg(!1),Cg(),d_(),bl(ba)}),l_(),Ef?.(),Ef=no(l_),Tf.addEventListener(`click`,()=>{wg(!1),Cg(),d_(),bl(`st-ui-settings`)}),cp?.addEventListener(`click`,()=>{d_(),a_(),!z&&V&&h1(!0),bl(ba)}),lp.addEventListener(`click`,()=>{d_(),a_(),!z&&V&&h1(!0),bl(`st-ui-settings`)}),up?.addEventListener(`click`,()=>{c_()}),I.addEventListener(`click`,e=>{let t=e.target.closest(`.st-rr-top-nav [data-act]`);if(!t)return;let n=t.dataset.act;n===`go-shelf`?(a_(),d_(),xl(),mp?.()):n===`char-detail`?(a_(),hp?.()):n===`reader-notes`&&(a_(),d_(),gp?.(`notes`))}),R.addEventListener(`click`,e=>{let t=e.target.closest(`[data-rmore-act]`);if(t){let e=t.dataset.rmoreAct;if(a_(),e===`close-more`)return;e===`scroll-top`?r0():e===`scroll-bottom`?i0():e===`open-layout-settings`&&(d_(),!z&&V&&h1(!0),bl(`st-ui-settings`).then(()=>{requestAnimationFrame(()=>{requestAnimationFrame(()=>{document.querySelector(`#st-workspace .st-set-reader-layout-card`)?.scrollIntoView?.({behavior:`smooth`,block:`center`})})})}));return}let n=e.target.closest(`[data-rmore-idx]`);if(!n)return;let r=fp[Number(n.dataset.rmoreIdx)];if(a_(),r){if(r.kind===`core`)d_(),!z&&V&&h1(!0),bl(r.id===`favorites`?ba:r.id===`WI-SP-button`?`worldinfo`:r.id);else if(r.kind===`3p`&&d(r.drawer)){Cl()&&xl();let e=r.drawer.querySelector(`:scope > .drawer-toggle > .drawer-icon`),t=r.drawer.querySelector(`:scope > .drawer-toggle`);!r.drawer.querySelector(`:scope > .drawer-content`)&&!z&&V&&h1(!0),(e||t)?.click?.()}}}),L.addEventListener(`click`,e=>{let t=e.target.closest(`[data-act]`)?.dataset.act;t===`scroll-top`?r0():t===`scroll-bottom`&&i0()}),F.addEventListener(`click`,e=>{let t=e.target.closest(`[data-act]`)?.dataset.act;t===`expand-all`?(b1(!0),h1(!1)):t===`collapse-all`?h1(!0):t===`collapse-single`?m1(!0):t===`micro-expand`?(b1(!0),m1(!1)):t===`micro-back`?(b1(!0),A().readExitTwoStep===!1?(a_(),d_(),xl(),mp?.()):m1(!1)):t===`go-shelf`?(a_(),d_(),xl(),mp?.()):t===`char-detail`?(a_(),V&&h1(!0),hp?.()):t===`reader-notes`?(a_(),d_(),V&&h1(!0),gp?.(`notes`)):t===`scroll-top`?r0():t===`scroll-bottom`&&i0()}),pp.addEventListener(`click`,e=>{e.target.closest(`[data-act="dismiss-hint"]`)?b1(!0):e.target.closest(`[data-act="open-layout-settings"]`)&&(b1(!0),d_(),V&&h1(!0),bl(`st-ui-settings`).then(()=>{requestAnimationFrame(()=>{requestAnimationFrame(()=>{document.querySelector(`#st-workspace .st-set-reader-layout-card`)?.scrollIntoView?.({behavior:`smooth`,block:`center`})})})}))}),document.addEventListener(`pointerdown`,T1,{passive:!0}),document.addEventListener(`pointerdown`,C1,{passive:!0}),document.addEventListener(`pointerup`,w1,{passive:!0}),document.addEventListener(`pointerdown`,f1,{passive:!0}),document.addEventListener(`keydown`,f1,{passive:!0}),document.addEventListener(`wheel`,f1,{passive:!0}),document.addEventListener(`touchstart`,f1,{passive:!0}),document.addEventListener(`click`,E1,!0),document.addEventListener(`pointerdown`,n_,{passive:!0});let a=()=>{fm=!0,u1()},o=()=>{fm=!1,d1()};I.addEventListener(`pointerenter`,a),I.addEventListener(`pointerleave`,o),L.addEventListener(`pointerenter`,a),L.addEventListener(`pointerleave`,o),Td({enabled:!!A().manageFloatingWidgets,getReadLeft:()=>F,getReadRight:()=>I,isEdgeMode:()=>V}),Th(A()),am=Sn(e=>{(function(e){ad=!!e,document.body.classList.toggle(`st-manage-floats`,ad),id&&(ad?wd():(cd&&(cancelAnimationFrame(cd),cd=0),yd()))})(!!e.manageFloatingWidgets),t_(e),l_(),Th(e),i_(e),U(),document.body.classList.contains(`st-shelf-open`)||t0(!0)});let s=document.getElementById(`top-settings-holder`);s?(_p=s.parentElement,vp=s.nextSibling,yf.append(s),e_(),typeof MutationObserver==`function`&&(Tp=new MutationObserver(()=>{e_(),i_(),U(),document.body.classList.contains(`st-shelf-open`)||t0(!0)})).observe(s,{childList:!0}),i_()):nh(`未找到 #top-settings-holder`),xg(),og(),ng(),U();let c=document.getElementById(`sheld`);c&&typeof ResizeObserver==`function`&&(yp=new ResizeObserver(()=>t0())).observe(c);let l=document.getElementById(`form_sheld`),u=document.getElementById(`send_form`);(l||u)&&typeof ResizeObserver==`function`&&(bp=new ResizeObserver(()=>{document.body.classList.contains(`st-shelf-open`)||t0()}),l&&bp.observe(l),u&&bp.observe(u)),window.addEventListener(`resize`,n0,{passive:!0})}function o0(e){wg(!1),Cg(),a_(),d_();let t=document.getElementById(`top-settings-holder`),n=e===`shelf`?yf:ap;t&&n&&t.parentElement!==n&&n.append(t),u_(),i_(),U(),e===`read`?(hr(),y1(),r1(),Cm=!0,wm={leftX:null,rightX:null,compact:null,single:null,vw:null,vh:null,formTop:null,sheldL:null,sheldR:null,barL:null,barR:null,sig:``},t0(!0),wd()):(Cm=!1,u1(),c1(),document.body.classList.remove(`st-read-top-pinned`,`st-read-top-overlay`),b1(!1),yg())}function s0(){mm?.removeEventListener(`scroll`,g1),mm?.removeEventListener(`touchstart`,_1),mm?.removeEventListener(`touchend`,v1),mm=null,a_(),document.body.classList.remove(`st-read-single-mode`,`st-read-single-collapsed`,`st-read-edge-mode`,`st-read-edge-collapsed`),yp?.disconnect(),yp=null,bp?.disconnect(),bp=null,xp?.disconnect(),xp=null,Sp.clear(),bg(),Tp?.disconnect(),Tp=null,sg(),wp&&(cancelAnimationFrame(wp),wp=0),window.removeEventListener(`resize`,n0),document.removeEventListener(`pointerdown`,T1),document.removeEventListener(`pointerdown`,C1),document.removeEventListener(`pointerup`,w1),document.removeEventListener(`pointerdown`,f1),document.removeEventListener(`keydown`,f1),document.removeEventListener(`wheel`,f1),document.removeEventListener(`touchstart`,f1),document.removeEventListener(`click`,E1,!0),document.removeEventListener(`pointerdown`,n_),u1(),fm=!1,S1(),am?.(),am=null,Ef?.(),Ef=null,Ed(),om&&cancelAnimationFrame(om),clearTimeout(Tm),clearTimeout(Em),c1(),rp&&(clearTimeout(rp),rp=0),np=!1,ip=``;let e=document.getElementById(`top-settings-holder`);if(e){delete e.dataset.btuSampling;for(let t of e.querySelectorAll(`:scope > .drawer`))d(t)&&(t.style.removeProperty(`--btu-read-order`),t.classList.remove(`st-btu-folded`,`st-btu-3p`,`is-visual-last`));for(let t of e.querySelectorAll(`:scope > .drawer > .drawer-toggle > .drawer-icon`))d(t)&&eg(t)}let t=document.getElementById(`top-bar`);t instanceof HTMLElement&&delete t.dataset.btuSampling,e&&_p&&(vp&&vp.parentElement===_p?_p.insertBefore(e,vp):_p.appendChild(e)),N?.remove(),P?.remove(),F?.remove(),I?.remove(),L?.remove(),R?.remove(),pp?.remove(),ep=P=Tf=wf=Cf=Sf=xf=bf=yf=N=null,tp=[],R=up=lp=cp=sp=op=ap=L=I=F=null,dp=!1,fp=[],gp=hp=mp=pp=null,Sm=V=B=z=!1,document.body.classList.remove(`st-read-compact`,`st-read-single-mode`,`st-read-single-collapsed`,`st-read-top-pinned`,`st-read-top-overlay`,`st-read-theme-plugin`,`st-read-edge-mode`,`st-read-edge-collapsed`,`st-chrome-lock-visual`)}var c0=`0.1227.1`,l0=`sjuasie`,u0=`better-tavern-ui`,d0=`master`,f0=`https://github.com/${l0}/${u0}`,p0=`st-update-modal`,m0=`better-tavern-ui:update-check:v1`,h0=216e5,g0=9e5,_0=15e3,v0=new Set,y0=null,b0=null,x0=0,S0=null,C0=!1,w0=!1,T0=!1,E0=null,ev=0,W={status:`idle`,localVersion:c0,remoteVersion:``,hasUpdate:!1,source:``,commitHash:``,branch:d0,remoteUrl:f0,notes:``,notesLoaded:!1,error:``,checkedAt:0};function tv(...e){console.log(`%c[BetterTavern UI / Updater]`,`color:#4f8cff`,...e)}function nv(){let e=av();for(let t of[...v0])try{t(e)}catch{}}function rv(){try{let e=localStorage.getItem(m0);if(!e)return null;let t=JSON.parse(e);if(!t||typeof t!=`object`)return null;let n=Number(t.checkedAt)||0;return n<=0?null:{status:String(t.status||`idle`),localVersion:String(t.localVersion||``),remoteVersion:String(t.remoteVersion||``),hasUpdate:!!t.hasUpdate,source:String(t.source||``),commitHash:String(t.commitHash||``),branch:String(t.branch||d0),remoteUrl:String(t.remoteUrl||f0),error:String(t.error||``),checkedAt:n}}catch{return null}}function iv(e){try{localStorage.setItem(m0,JSON.stringify({status:e.status,localVersion:e.localVersion,remoteVersion:e.remoteVersion,hasUpdate:e.hasUpdate,source:e.source,commitHash:e.commitHash,branch:e.branch,remoteUrl:e.remoteUrl,error:e.error,checkedAt:e.checkedAt}))}catch{}}function av(){return{...W,dismissed:T0}}function ov(e){return v0.add(e),()=>v0.delete(e)}function sv(e){let t=String(e??``).trim().replace(/^v/i,``);if(!t)return null;let[n,r=``]=t.split(`-`,2),i=n.split(`.`).map(e=>{let t=Number.parseInt(e,10);return Number.isFinite(t)?t:0});return i.length===0||i.every(e=>Number.isNaN(e))?null:{nums:i,pre:r.trim()}}function cv(e,t){let n=sv(e),r=sv(t);if(!n||!r)return 0;let i=Math.max(n.nums.length,r.nums.length);for(let e=0;e<i;e++){let t=n.nums[e]??0,i=r.nums[e]??0;if(t>i)return 1;if(t<i)return-1}return n.pre&&!r.pre?-1:!n.pre&&r.pre?1:n.pre===r.pre?0:n.pre.localeCompare(r.pre,void 0,{numeric:!0})}async function lv(){return y0||(y0=(async()=>{try{let e=import.meta.url,t=e.lastIndexOf(`/dist/`),n=new URL(t>=0?e.slice(0,t+1):`../`,e),r=new URL(`manifest.json`,n);r.searchParams.set(`t`,Date.now().toString(36));let i=await fetch(r.href,{cache:`no-store`});if(i.ok){let e=await i.json(),t=String(e?.version??``).trim()||c0;return W.localVersion=t,{version:t,displayName:String(e?.display_name??`BetterTavern UI`),homePage:String(e?.homePage??f0)||f0}}}catch{}return{version:c0,displayName:`BetterTavern UI`,homePage:f0}})())}function uv(){try{let e=decodeURIComponent(import.meta.url).match(/\/third-party\/([^/?#]+)\//);if(e?.[1])return e[1]}catch{}return`better-tavern-ui`}async function dv(){let e=uv(),t=``,n=`local`;try{let r=(await a(()=>import(`/scripts/extensions.js`),[],import.meta.url))?.extensionTypes;r&&typeof r==`object`&&(t=Object.keys(r).find(t=>t===`third-party/${e}`||t===e||t.startsWith(`third-party`)&&(t.endsWith(`/${e}`)||t.endsWith(`\\${e}`)))??``)&&(n=String(r[t]||`local`))}catch{}let r=t?t.replace(/^third-party/,``):e;return{folder:e,matchedId:t,externalId:r,extType:n,isGlobal:n===`global`}}function fv(){let e=m();return e?.currentUser&&typeof e.currentUser.admin==`boolean`?e.currentUser.admin:!0}async function pv(e,t=6e3){let n=typeof AbortController==`function`?new AbortController:null,r=n?window.setTimeout(()=>n.abort(),t):0;try{let t=await fetch(e,{cache:`no-store`,signal:n?.signal});if(!t.ok)throw Error(`HTTP ${t.status}`);return await t.json()}finally{clearTimeout(r)}}async function mv(e,t=4500){let n=typeof AbortController==`function`?new AbortController:null,r=n?window.setTimeout(()=>n.abort(),t):0;try{let t=await fetch(e,{cache:`no-store`,signal:n?.signal});if(!t.ok)throw Error(`HTTP ${t.status}`);return await t.text()}finally{clearTimeout(r)}}async function hv(e=6e3){let t=m();if(!t||typeof t.getRequestHeaders!=`function`)return null;let{externalId:n,isGlobal:r}=await dv(),i=typeof AbortController==`function`?new AbortController:null,a=i?window.setTimeout(()=>i.abort(),e):0;try{let e=await fetch(`/api/extensions/version`,{method:`POST`,headers:t.getRequestHeaders(),body:JSON.stringify({extensionName:n,global:r}),signal:i?.signal});if(!e.ok)return null;let a=await e.json();return{currentBranchName:String(a?.currentBranchName??``).trim(),currentCommitHash:String(a?.currentCommitHash??``).trim(),isUpToDate:!!a?.isUpToDate,remoteUrl:String(a?.remoteUrl??``).trim()}}finally{clearTimeout(a)}}async function gv({force:e=!1}={}){if(b0)return b0;let t=Date.now();if(e&&x0>0&&t-x0<_0)return{...av(),throttled:!0};if(e)x0=t;else{let e=(await lv()).version||c0,n=W.checkedAt>0?W:rv();if(n&&n.checkedAt>0){let r=t-n.checkedAt,i=n.status===`error`?g0:h0;if(r>=0&&r<i){let t=n.remoteVersion===`新提交`,r=n.status===`error`?!1:t?n.localVersion===e&&!!n.hasUpdate:!!n.remoteVersion&&cv(n.remoteVersion,e)>0,i=n.status===`error`?`error`:r?`available`:`latest`;return W={...W,status:i,localVersion:e,remoteVersion:r?n.remoteVersion:n.remoteVersion||e,hasUpdate:r,source:n.source||W.source,commitHash:n.commitHash||W.commitHash,branch:n.branch||d0,remoteUrl:n.remoteUrl||f0,error:i===`error`&&n.error||``,checkedAt:n.checkedAt},nv(),av()}}}return b0=(async()=>{let t=(await lv()).version||c0;W={...W,status:`checking`,localVersion:t,error:``},nv();let n=[{source:`github-raw`,url:`https://raw.githubusercontent.com/${l0}/${u0}/${d0}/manifest.json?t=${Date.now().toString(36)}`},{source:`jsdelivr`,url:`https://cdn.jsdelivr.net/gh/${l0}/${u0}@${d0}/manifest.json`}];for(let r of n)try{let n=await pv(r.url,6e3),i=String(n?.version??``).trim();if(!i)continue;let a=cv(i,t)>0;return e&&a&&(T0=!1),W={...W,status:a?`available`:`latest`,localVersion:t,remoteVersion:i,hasUpdate:a,source:r.source,error:``,checkedAt:Date.now()},iv(W),a&&tv(`发现新版本：v${t} → v${i} (${r.source})`),nv(),av()}catch{}try{let n=await hv(6e3);if(n){let r=!n.isUpToDate;return e&&r&&(T0=!1),W={...W,status:r?`available`:`latest`,localVersion:t,remoteVersion:r?`新提交`:t,hasUpdate:r,source:`native-git`,commitHash:n.currentCommitHash,branch:n.currentBranchName||d0,remoteUrl:n.remoteUrl||f0,error:``,checkedAt:Date.now()},iv(W),nv(),av()}}catch{}return W={...W,status:`error`,localVersion:t,hasUpdate:!1,error:`无法连接更新源，请检查网络或稍后再试`,checkedAt:Date.now()},iv(W),nv(),av()})().finally(()=>{b0=null})}function _v(e,t){if(!e)return``;let n=String(e).split(/\r?\n/),r=String(t??``).replace(/^v/i,``),i=/^#{1,3}\s+.*$/,a=-1,o=n.length;for(let e=0;e<n.length;e++)if(i.test(n[e])){if(a===-1)(!r||n[e].includes(r))&&(a=e);else{o=e;break}}if(a===-1){for(let e=0;e<n.length;e++)if(i.test(n[e])){if(a===-1)a=e;else{o=e;break}}}return a===-1?n.slice(0,12).join(`
`).trim():n.slice(a,o).join(`
`).trim()}async function vv(){return W.notesLoaded?W.notes:E0||(E0=(async()=>{let e=Date.now().toString(36);for(let t of[`https://raw.githubusercontent.com/${l0}/${u0}/${d0}/CHANGELOG.md?t=${e}`,`https://cdn.jsdelivr.net/gh/${l0}/${u0}@${d0}/CHANGELOG.md`])try{let e=_v(await mv(t,3800),W.remoteVersion);if(e)return W.notes=e,W.notesLoaded=!0,e}catch{}try{let e=await pv(`https://api.github.com/repos/${l0}/${u0}/commits?sha=${d0}&per_page=5`,4e3);if(Array.isArray(e)&&e.length>0){let t=e.map(e=>{let t=String(e?.sha??``).slice(0,7),n=String(e?.commit?.message??``).split(/\r?\n/)[0].trim();return n?`• [${t}] ${n}`:``}).filter(Boolean);if(t.length>0)return W.notes=t.join(`
`),W.notesLoaded=!0,W.notes}}catch{}return W.notes=``,W.notesLoaded=!0,``})().finally(()=>{E0=null}))}async function yv(e){try{return(await e.text()).trim()||e.statusText||`HTTP ${e.status}`}catch{return e.statusText||`HTTP ${e.status}`}}async function bv(){let e=m();if(!e||typeof e.getRequestHeaders!=`function`)throw Error(`未能连接酒馆服务，请刷新页面后重试`);let{externalId:t,isGlobal:n}=await dv();if(n&&!fv())throw Error(`当前账号无管理员权限，无法更新全局扩展`);let r=await fetch(`/api/extensions/update`,{method:`POST`,headers:e.getRequestHeaders(),body:JSON.stringify({extensionName:t,global:n})});if(!r.ok){let e=await yv(r);throw Error(e)}let i=await r.json();return i?.isUpToDate?(W={...W,status:`latest`,hasUpdate:!1,checkedAt:Date.now()},iv(W),nv(),{isUpToDate:!0,shortCommitHash:String(i?.shortCommitHash??``)}):(W={...W,status:`latest`,hasUpdate:!1,checkedAt:Date.now()},iv(W),{isUpToDate:!1,shortCommitHash:String(i?.shortCommitHash??``)})}async function xv(){let e=m();if(!e||typeof e.getRequestHeaders!=`function`)throw Error(`未能连接酒馆服务，请刷新页面后重试`);let{externalId:t,isGlobal:n}=await dv();if(n&&!fv())throw Error(`当前账号无管理员权限，无法重装全局扩展`);let r=W.remoteUrl||f0,i=W.branch||d0;try{let e=await hv();e?.remoteUrl&&(r=e.remoteUrl),e?.currentBranchName&&(i=e.currentBranchName)}catch{}let a=await fetch(`/api/extensions/delete`,{method:`POST`,headers:e.getRequestHeaders(),body:JSON.stringify({extensionName:t,global:n})});if(!a.ok)throw Error(`卸载旧版本失败：${await yv(a)}`);let o=await fetch(`/api/extensions/install`,{method:`POST`,headers:e.getRequestHeaders(),body:JSON.stringify({url:r,global:n,branch:i})});if(!o.ok)throw Error(`重新安装失败：${await yv(o)}`);return W={...W,status:`latest`,hasUpdate:!1,checkedAt:Date.now()},iv(W),{remoteUrl:r,branch:i}}function Sv(){return S0&&document.body.contains(S0)||(S0=document.createElement(`div`),S0.id=p0,S0.className=`st-shell-root`,S0.setAttribute(`aria-hidden`,`true`),S0.addEventListener(`click`,e=>{if(e.target===S0&&!w0){Ev();return}let t=e.target.closest(`[data-upd-act]`);if(!t)return;let n=t.dataset.updAct;n===`close`?w0||Ev():n===`dismiss`?w0||(T0=!0,nv(),Ev()):n===`confirm-update`?wv(!1):n===`reinstall`?wv(!0):n===`reload-now`&&(clearTimeout(ev),window.location.reload())}),document.body.appendChild(S0)),S0}function Cv({phase:e=`confirm`,message:t=``,errorDetail:n=``,showNotesLoading:r=!1}={}){let i=Sv(),a=W,o=a.localVersion?`v${a.localVersion.replace(/^v/i,``)}`:`v${c0}`,s=a.remoteVersion?a.remoteVersion===`新提交`?`最新版本`:`v${a.remoteVersion.replace(/^v/i,``)}`:`最新版本`,l=``;if(e===`confirm`){let e=r?`<div class="st-upd-notes is-loading"><i class="fa-solid fa-spinner fa-spin"></i> 正在获取更新说明…</div>`:a.notes?`<div class="st-upd-notes"><div class="st-upd-notes-h">最近更新内容</div><pre class="st-upd-notes-pre">${c(a.notes)}</pre></div>`:``;l=`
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
                <button type="button" class="st-icon-btn" data-upd-act="close" title="关闭"${w0?` disabled`:``}>
                    <i class="fa-solid fa-xmark"></i>
                </button>
            </header>
            <div class="st-upd-body">${l}</div>
            <footer class="st-upd-foot">${u}</footer>
        </div>
    `}async function wv(e){if(!w0){w0=!0,Cv({phase:`running`,message:e?`正在重新安装最新版本，请勿关闭页面…`:`正在下载并应用更新，请稍候…`});try{if(e){await xv(),w0=!1,Cv({phase:`done`,message:`已重新安装最新版本，3 秒后自动刷新页面…`}),globalThis.toastr?.success?.(`BetterTavern UI 已重装完成，即将刷新页面`),clearTimeout(ev),ev=window.setTimeout(()=>window.location.reload(),3e3);return}let t=await bv();if(w0=!1,t.isUpToDate){Cv({phase:`uptodate`,message:`当前已是最新版本；若版本号未刷新，重新加载页面即可。`}),globalThis.toastr?.info?.(`BetterTavern UI 已是最新版本`);return}let n=t.shortCommitHash?`（${t.shortCommitHash}）`:``;Cv({phase:`done`,message:`已成功更新至最新版本${n}，3 秒后自动刷新页面…`}),globalThis.toastr?.success?.(`BetterTavern UI 更新成功${n}，即将刷新页面`),clearTimeout(ev),ev=window.setTimeout(()=>window.location.reload(),3e3)}catch(e){w0=!1,tv(`更新失败:`,e),Cv({phase:`error`,errorDetail:e?.message||String(e)})}}}function Tv(){let e=Sv();C0=!0,e.classList.add(`is-open`),e.setAttribute(`aria-hidden`,`false`);let t=!W.notesLoaded;Cv({phase:`confirm`,showNotesLoading:t}),t&&vv().then(()=>{C0&&!w0&&Cv({phase:`confirm`,showNotesLoading:!1})})}function Ev(){S0&&!w0&&(C0=!1,S0.classList.remove(`is-open`),S0.setAttribute(`aria-hidden`,`true`))}function ey(){return C0?(w0||Ev(),!0):!1}var ty={id:`theme`,label:`跟随主题`,icon:`fa-solid fa-circle-half-stroke`,category:`native`,description:`跟随酒馆当前主题与自定义样式`,preview:{bg:`#232630`,card:`#f4f6fa`,accent:`#4e94ff`,style:`split`},capabilities:{shell:!1,reader:!1}};function ny(e,t,n){return Math.min(n,Math.max(t,e))}function ry(e,t=`#6ca8ff`){let n=String(e??``).trim().replace(/^#/,``);return/^[0-9a-f]{3}$/i.test(n)?`#${n[0]}${n[0]}${n[1]}${n[1]}${n[2]}${n[2]}`.toLowerCase():/^[0-9a-f]{6}$/i.test(n)?`#${n}`.toLowerCase():t}function iy(e){let t=ry(e,`#6ca8ff`).slice(1);return{r:Number.parseInt(t.slice(0,2),16),g:Number.parseInt(t.slice(2,4),16),b:Number.parseInt(t.slice(4,6),16)}}function ay({r:e,g:t,b:n}){let r=e=>ny(Math.round(e),0,255).toString(16).padStart(2,`0`);return`#${r(e)}${r(t)}${r(n)}`}function oy({r:e,g:t,b:n}){let r=ny(e,0,255)/255,i=ny(t,0,255)/255,a=ny(n,0,255)/255,o=Math.max(r,i,a),s=Math.min(r,i,a),c=(o+s)/2;if(o===s)return{h:0,s:0,l:c};let l=o-s,u=c>.5?l/(2-o-s):l/(o+s),d=0;return d=o===r?((i-a)/l+(i<a?6:0))*60:o===i?((a-r)/l+2)*60:((r-i)/l+4)*60,{h:(d+360)%360,s:u,l:c}}function sy({h:e,s:t,l:n}){let r=(e%360+360)%360,i=ny(t,0,1),a=ny(n,0,1);if(i===0){let e=Math.round(a*255);return{r:e,g:e,b:e}}let o=a<.5?a*(1+i):a+i-a*i,s=2*a-o,c=e=>{let t=e;return t<0&&(t+=1),t>1&&--t,t<1/6?s+(o-s)*6*t:t<.5?o:t<2/3?s+(o-s)*(2/3-t)*6:s},l=r/360;return{r:Math.round(c(l+1/3)*255),g:Math.round(c(l)*255),b:Math.round(c(l-1/3)*255)}}function cy(e,t,n){let r=ny(n,0,1);return{r:Math.round(e.r*(1-r)+t.r*r),g:Math.round(e.g*(1-r)+t.g*r),b:Math.round(e.b*(1-r)+t.b*r)}}function ly(e,t,n){return ay(cy(iy(e),iy(t),n))}function uy(e,t=1){let n=typeof e==`string`?iy(e):e,r=ny(Number(t),0,1),i=r>=1?`1`:Number(r.toFixed(3)).toString();return`rgba(${Math.round(n.r)}, ${Math.round(n.g)}, ${Math.round(n.b)}, ${i})`}function dy(e){let t=typeof e==`string`?iy(e):e,n=e=>{let t=ny(e,0,255)/255;return t<=.03928?t/12.92:((t+.055)/1.055)**2.4};return .2126*n(t.r)+.7152*n(t.g)+.0722*n(t.b)}function fy(e,t){let n=dy(e),r=dy(t),i=Math.max(n,r),a=Math.min(n,r);return(i+.05)/(a+.05)}function py(e,t,n=4.5,r=null){let i=iy(t),a=iy(e);if(fy(a,i)>=n)return ay(a);let o=oy(a),s=r===null?dy(i)>.42:r,c=s?-.025:.025,l=o.l;for(let e=0;e<40;e++){l=ny(l+c,.06,.96);let e=sy({h:o.h,s:o.s,l});if(fy(e,i)>=n)return ay(e);if(l<=.06||l>=.96)break}return s?`#141923`:`#f4f7fb`}function my(e,t=`#121722`,n=`#ffffff`){let r=iy(e);return fy(iy(t),r)>=fy(iy(n),r)?t:n}var hy=[{id:`snow`,label:`纯净雪白`,title:`清爽高对比浅灰白，经典极简默认配色`,tone:`light`,swatch:`linear-gradient(135deg, #ffffff 0%, #e9edf4 100%)`,accent:`#0066cc`,bgSolid:`#f7f8fa`,bgRail:`#eff1f5`,bgSide:`#f5f7fa`,bgMain:`#ffffff`,bgCard:`#ffffff`,bgCardHover:`#f7f9fc`,bgInput:`#f1f4f9`,fg:`#181c24`,fg2:`#525a68`,fg3:`#838c9c`,line:`#e3e7ef`,lineStrong:`#cdd3df`,hover:`#eceff5`,bootBg:`#f3f4f7`},{id:`ivory`,label:`暖米象牙`,title:`柔和低蓝光暖象牙白，长时间浏览更护眼`,tone:`light`,swatch:`linear-gradient(135deg, #fdfcf8 0%, #ede8dc 100%)`,accent:`#3b6998`,bgSolid:`#f6f3ec`,bgRail:`#ede9df`,bgSide:`#f3f0e8`,bgMain:`#fbf9f4`,bgCard:`#ffffff`,bgCardHover:`#f6f3ec`,bgInput:`#efece3`,fg:`#25231f`,fg2:`#5c584f`,fg3:`#8c867a`,line:`#e6e1d5`,lineStrong:`#d2cbbd`,hover:`#ebe6db`,bootBg:`#f5f2ea`},{id:`sage`,label:`清岚薄荷`,title:`淡雅薄荷雾青，静谧柔和不刺眼`,tone:`light`,swatch:`linear-gradient(135deg, #f6fbf8 0%, #d8eae2 100%)`,accent:`#237860`,bgSolid:`#eef4f1`,bgRail:`#e4ede8`,bgSide:`#ebf2ee`,bgMain:`#f6faf8`,bgCard:`#ffffff`,bgCardHover:`#eff6f2`,bgInput:`#e7f0eb`,fg:`#182420`,fg2:`#4a6058`,fg3:`#7a9087`,line:`#d8e5de`,lineStrong:`#bfd2c8`,hover:`#e3ede8`,bootBg:`#eef4f1`},{id:`mist`,label:`微薰雾蓝`,title:`淡冷灰蓝极简风，通透理性`,tone:`light`,swatch:`linear-gradient(135deg, #f6f8fd 0%, #dce4f4 100%)`,accent:`#3560c4`,bgSolid:`#eef2f8`,bgRail:`#e5ebf5`,bgSide:`#ecf0f7`,bgMain:`#f7f9fd`,bgCard:`#ffffff`,bgCardHover:`#f0f4fb`,bgInput:`#e8eef7`,fg:`#192030`,fg2:`#4d5870`,fg3:`#7e8aa3`,line:`#dce3f0`,lineStrong:`#c4cfe3`,hover:`#e4ebf6`,bootBg:`#eef2f8`},{id:`slate`,label:`深空石板`,title:`现代极简中性深灰，耐看百搭`,tone:`dark`,swatch:`linear-gradient(135deg, #2b303b 0%, #171920 100%)`,accent:`#5496ff`,bgSolid:`#181a20`,bgRail:`#13151a`,bgSide:`#171920`,bgMain:`#1c1f26`,bgCard:`#232730`,bgCardHover:`#2a2f3a`,bgInput:`#14161c`,fg:`#eceef3`,fg2:`rgba(236, 238, 243, 0.72)`,fg3:`rgba(236, 238, 243, 0.48)`,line:`rgba(255, 255, 255, 0.085)`,lineStrong:`rgba(255, 255, 255, 0.16)`,hover:`rgba(255, 255, 255, 0.065)`,bootBg:`#181a20`},{id:`carbon`,label:`纯黑曜碳`,title:`深邃高对比炭黑，适合 OLED 与夜间阅读`,tone:`dark`,swatch:`linear-gradient(135deg, #22252b 0%, #0d0e11 100%)`,accent:`#68a4ff`,bgSolid:`#0f1013`,bgRail:`#0a0b0d`,bgSide:`#101216`,bgMain:`#131519`,bgCard:`#1a1d23`,bgCardHover:`#22262e`,bgInput:`#0c0d10`,fg:`#f0f2f6`,fg2:`rgba(240, 242, 246, 0.72)`,fg3:`rgba(240, 242, 246, 0.46)`,line:`rgba(255, 255, 255, 0.09)`,lineStrong:`rgba(255, 255, 255, 0.17)`,hover:`rgba(255, 255, 255, 0.07)`,bootBg:`#0f1013`},{id:`nord`,label:`北欧极夜`,title:`冷调黛蓝灰极简配色，温润沉静`,tone:`dark`,swatch:`linear-gradient(135deg, #3b4456 0%, #232834 100%)`,accent:`#82bdd9`,bgSolid:`#232834`,bgRail:`#1d212b`,bgSide:`#212632`,bgMain:`#272d3a`,bgCard:`#2f3646`,bgCardHover:`#374052`,bgInput:`#1d222c`,fg:`#e6ecf5`,fg2:`rgba(230, 236, 245, 0.74)`,fg3:`rgba(230, 236, 245, 0.5)`,line:`rgba(216, 226, 244, 0.1)`,lineStrong:`rgba(216, 226, 244, 0.19)`,hover:`rgba(130, 189, 217, 0.1)`,bootBg:`#232834`},{id:`espresso`,label:`暖棕咖墨`,title:`低蓝光深褐暖墨，夜间舒适不冷冽`,tone:`dark`,swatch:`linear-gradient(135deg, #3c342d 0%, #1d1916 100%)`,accent:`#d2935e`,bgSolid:`#1d1a17`,bgRail:`#161411`,bgSide:`#1b1815`,bgMain:`#211e1a`,bgCard:`#2a2621`,bgCardHover:`#332e28`,bgInput:`#171412`,fg:`#ebe5dc`,fg2:`rgba(235, 229, 220, 0.74)`,fg3:`rgba(235, 229, 220, 0.48)`,line:`rgba(235, 225, 210, 0.1)`,lineStrong:`rgba(235, 225, 210, 0.19)`,hover:`rgba(210, 147, 94, 0.1)`,bootBg:`#1d1a17`}],gy=new Map(hy.map(e=>[e.id,e])),_y={preset:`snow`,accent:`#0066cc`};function vy(e){let t=gy.get(e?.preset)||hy[0],n=t.tone===`light`,r=ry(e?.accent,t.accent),i=py(r,t.bgMain,n?4.2:4.6,n),a=n?py(ly(i,`#000000`,.1),t.bgSide,4.8,!0):py(ly(i,`#ffffff`,.14),t.bgMain,5.2,!1),o=n?py(r,`#ffffff`,3.8,!0):i,s=ly(o,n?`#000000`:`#ffffff`,.12),c=my(o,`#12151c`,`#ffffff`),l={"--sh-bg-solid":t.bgSolid,"--sh-bg-rail":t.bgRail,"--sh-bg-side":t.bgSide,"--sh-bg-main":t.bgMain,"--sh-bg-card":t.bgCard,"--sh-bg-card-hover":t.bgCardHover,"--sh-bg-input":t.bgInput,"--sh-fg":t.fg,"--sh-fg2":t.fg2,"--sh-fg3":t.fg3,"--sh-line":t.line,"--sh-line-strong":t.lineStrong,"--sh-hover":t.hover,"--sh-inset-hi":n?`rgba(255, 255, 255, 0.94)`:`rgba(255, 255, 255, 0.05)`,"--sh-accent":i,"--sh-accent-fg":a,"--sh-ring":uy(i,n?.22:.3),"--sh-sel-bg":uy(i,n?.1:.16),"--sh-sel-line":uy(i,n?.42:.48),"--sh-sel-fg":t.fg,"--sh-primary":o,"--sh-primary-fg":c,"--sh-primary-hover":s,"--sh-danger":n?`#d9383a`:`#ef6668`,"--sh-danger-bg":n?`rgba(217, 56, 58, 0.09)`:`rgba(239, 102, 104, 0.15)`,"--sh-danger-line":n?`rgba(217, 56, 58, 0.3)`:`rgba(239, 102, 104, 0.38)`,"--sh-warn":n?`#b8640b`:`#e5a44c`,"--sh-shadow-xs":n?`0 1px 2px rgba(15, 23, 42, 0.06)`:`0 1px 2px rgba(0, 0, 0, 0.34)`,"--sh-shadow-sm":n?`0 2px 8px rgba(15, 23, 42, 0.07), inset 0 1px 0 rgba(255, 255, 255, 0.9)`:`0 2px 8px rgba(0, 0, 0, 0.38), inset 0 1px 0 rgba(255, 255, 255, 0.04)`,"--sh-shadow-md":n?`0 10px 28px rgba(15, 23, 42, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.95)`:`0 10px 28px rgba(0, 0, 0, 0.48), inset 0 1px 0 rgba(255, 255, 255, 0.05)`,"--sh-backdrop":n?`rgba(15, 23, 42, 0.28)`:`rgba(4, 6, 12, 0.6)`},u={"--SmartThemeBlurTintColor":t.bgCard,"--SmartThemeChatTintColor":t.bgSide,"--SmartThemeUserMesBlurTintColor":t.bgInput,"--SmartThemeBotMesBlurTintColor":t.bgCard,"--chat-tint-color":t.bgMain,"--blur-tint-color":t.bgSide};return{tone:t.tone,bootBg:t.bootBg,preview:{bg:t.bgRail,card:t.bgCard,accent:i,style:`flat`},vars:l,nativeOverrides:u,preset:t}}var yy={id:`light`,label:`极简`,icon:`fa-regular fa-sun`,category:`minimal`,surfaceStyle:`flat`,iconSet:`default`,description:`清爽克制的纯色书架与设置页，内置多套明暗配色，聊天页保持当前主题`,optionsTitle:`极简配色`,preview:{bg:`#eff1f5`,card:`#ffffff`,accent:`#0066cc`,style:`flat`},capabilities:{shell:!0,reader:!1},defaultOptions:_y,normalizeOptions(e){let t=gy.has(e?.preset)?e.preset:_y.preset,n=gy.get(t);return{preset:t,accent:ry(e?.accent,n.accent)}},controls:[{type:`swatches`,key:`preset`,label:`精选纯色`,desc:`选择浅色或深色极简基调`,items:hy.map(e=>({id:e.id,label:e.label,title:e.title,swatch:e.swatch,accent:e.accent,patch:{accent:e.accent}}))},{type:`color`,key:`accent`,label:`强调色`,desc:`自定义按钮、选中态与高亮强调色，自动校准可读对比度`}],getLabel(e){return`极简 · ${(gy.get(e?.preset)||hy[0]).label}`},getIcon(e){return(gy.get(e?.preset)||hy[0]).tone===`dark`?`fa-solid fa-moon`:`fa-regular fa-sun`},getPreview(e){return vy(e).preview},getBootBg(e){return vy(e).bootBg},resolveTokens(e){let t=vy(e);return{tone:t.tone,vars:t.vars,nativeOverrides:t.nativeOverrides}}};function by({name:e,commentTitle:t,colorScheme:n,rev:r=5,ril:i,rd:a,scrollbarColor:o,chatBg:s,avatarShadow:c,mesBlockShadow:l,dashFillHex:u,dashFillOpacity:d,blockquoteNestedBg:f,blockquoteNestedBorder:p,linkUnderlineColor:m,codeBg:h,codeBorder:g,preBg:_,preBorder:v,hljs:y,thBg:b,selectionBg:x,reasoningHeaderBg:S,reasoningBodyBg:C,sendFormBg:ee,sendFormShadow:w,textareaBg:T,textareaBorder:te,textareaPlaceholder:ne,qrBtnBg:E,nativeColors:D}){let re=encodeURIComponent(u),O=`/* BetterTavern Built-in Theme: ${t} [btu-rev:${r}] */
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
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='9' height='40' viewBox='0 0 9 40' preserveAspectRatio='none'%3E%3Crect x='0' y='33' width='4' height='1.5' fill='${re}' fill-opacity='${d}'/%3E%3C/svg%3E");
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
    background: ${ee} !important;
    border: 1px solid var(--ril-ink-faint) !important;
    border-radius: 0 !important;
    box-shadow: ${w} !important;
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
    background: ${T} !important;
    color: var(--ril-ink) !important;
    border: 1px solid ${te} !important;
    border-radius: 0 !important;
    text-shadow: none !important;
}

#send_textarea::placeholder {
    color: ${ne} !important;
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
    background: ${E} !important;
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
}`;return{name:e,blur_strength:0,main_text_color:D.mainText,italics_text_color:D.italicsText,underline_text_color:D.underlineText,quote_text_color:D.quoteText,blur_tint_color:D.blurTint,chat_tint_color:D.chatTint,user_mes_blur_tint_color:D.userMesBlurTint,bot_mes_blur_tint_color:D.botMesBlurTint,shadow_color:`rgba(0, 0, 0, 0)`,shadow_width:0,border_color:D.border,font_scale:1,fast_ui_mode:!1,waifuMode:!1,avatar_style:0,chat_display:0,noShadows:!0,chat_width:50,timer_enabled:!1,timestamps_enabled:!0,timestamp_model_icon:!1,mesIDDisplay_enabled:!0,hideChatAvatars_enabled:!1,message_token_count_enabled:!1,expand_message_actions:!1,custom_css:O}}var xy=`BetterTavern - 文库纸`,Sy=`BetterTavern - 暮色纸`,Cy=5;function wy(){return by({name:xy,commentTitle:`文库纸 (Paper)`,colorScheme:`light`,rev:Cy,ril:{paper:`#e4dfd5`,paperSoft:`rgba(236, 232, 224, 0.94)`,paperDeep:`rgba(220, 214, 202, 0.94)`,ink:`#2c3036`,inkSoft:`rgba(44, 48, 54, 0.58)`,inkFaint:`rgba(44, 48, 54, 0.16)`,navy:`#4a6984`,navyFaint:`rgba(74, 105, 132, 0.09)`,apricot:`#c68263`,apricotFaint:`rgba(198, 130, 99, 0.22)`,rule:`#4a6984`,noteBg:`rgba(255, 253, 248, 0.42)`,noteShadow:`0 1px 2px rgba(44, 48, 54, 0.1)`},rd:{surface:`rgba(245, 242, 235, 0.95)`,hover:`rgba(232, 227, 217, 0.98)`,fg:`#2c3036`,fgMuted:`rgba(44, 48, 54, 0.68)`,border:`rgba(44, 48, 54, 0.18)`,accent:`#4a6984`,accentBg:`rgba(74, 105, 132, 0.14)`,accentBorder:`rgba(74, 105, 132, 0.46)`,shadow:`0 4px 14px rgba(44, 48, 54, 0.1), inset 0 1px 0 rgba(255, 253, 248, 0.88)`},scrollbarColor:`#7d7e87`,chatBg:`rgba(228, 223, 213, 0.95)`,avatarShadow:`0 0 0 1px var(--ril-ink-faint), 0 1px 3px rgba(44, 48, 54, 0.16)`,mesBlockShadow:`0 1px 2px rgba(44, 48, 54, 0.04)`,dashFillHex:`#4A6984`,dashFillOpacity:`0.5`,blockquoteNestedBg:`rgba(74, 105, 132, 0.05)`,blockquoteNestedBorder:`rgba(74, 105, 132, 0.45)`,linkUnderlineColor:`rgba(74, 105, 132, 0.4)`,codeBg:`rgba(44, 48, 54, 0.06)`,codeBorder:`rgba(44, 48, 54, 0.1)`,preBg:`rgba(44, 48, 54, 0.05)`,preBorder:`rgba(44, 48, 54, 0.12)`,hljs:{comment:`#98938a`,keyword:`#4a6984`,string:`#5f7a57`,number:`#b4714f`,title:`#35566e`,type:`#7a5a8e`,variable:`#2c3036`,deletion:`#a85d5d`},thBg:`rgba(74, 105, 132, 0.09)`,selectionBg:`rgba(74, 105, 132, 0.25)`,reasoningHeaderBg:`rgba(74, 105, 132, 0.14)`,reasoningBodyBg:`rgba(74, 105, 132, 0.07)`,sendFormBg:`rgba(236, 232, 224, 0.97)`,sendFormShadow:`0 -1px 4px rgba(44, 48, 54, 0.05)`,textareaBg:`rgba(255, 255, 255, 0.55)`,textareaBorder:`rgba(44, 48, 54, 0.14)`,textareaPlaceholder:`rgba(44, 48, 54, 0.42)`,qrBtnBg:`rgba(255, 253, 248, 0.72)`,nativeColors:{mainText:`rgba(44, 48, 54, 1)`,italicsText:`rgba(74, 105, 132, 1)`,underlineText:`rgba(198, 130, 99, 1)`,quoteText:`rgba(74, 105, 132, 1)`,blurTint:`rgba(236, 232, 224, 0.97)`,chatTint:`rgba(228, 223, 213, 0.95)`,userMesBlurTint:`rgba(236, 232, 224, 0.94)`,botMesBlurTint:`rgba(220, 214, 202, 0.94)`,border:`rgba(44, 48, 54, 0.16)`}})}function Ty(){return by({name:Sy,commentTitle:`暮色纸 (Dusk)`,colorScheme:`dark`,rev:Cy,ril:{paper:`#1a1e24`,paperSoft:`rgba(38, 44, 52, 0.94)`,paperDeep:`rgba(29, 34, 41, 0.94)`,ink:`#c9c5be`,inkSoft:`rgba(201, 197, 190, 0.54)`,inkFaint:`rgba(201, 197, 190, 0.14)`,navy:`#7395b3`,navyFaint:`rgba(115, 149, 179, 0.1)`,apricot:`#c68263`,apricotFaint:`rgba(198, 130, 99, 0.26)`,rule:`#7395b3`,noteBg:`rgba(255, 255, 255, 0.04)`,noteShadow:`0 1px 3px rgba(0, 0, 0, 0.35)`},rd:{surface:`rgba(32, 37, 45, 0.95)`,hover:`rgba(44, 51, 61, 0.98)`,fg:`#d4d0c8`,fgMuted:`rgba(201, 197, 190, 0.72)`,border:`rgba(201, 197, 190, 0.16)`,accent:`#7395b3`,accentBg:`rgba(115, 149, 179, 0.18)`,accentBorder:`rgba(115, 149, 179, 0.48)`,shadow:`0 4px 16px rgba(0, 0, 0, 0.44), inset 0 1px 0 rgba(255, 255, 255, 0.05)`},scrollbarColor:`#7d7e87`,chatBg:`rgba(26, 30, 36, 0.95)`,avatarShadow:`0 0 0 1px var(--ril-ink-faint), 0 1px 3px rgba(0, 0, 0, 0.32)`,mesBlockShadow:`0 1px 2px rgba(0, 0, 0, 0.18)`,dashFillHex:`#7395B3`,dashFillOpacity:`0.55`,blockquoteNestedBg:`rgba(115, 149, 179, 0.06)`,blockquoteNestedBorder:`rgba(115, 149, 179, 0.5)`,linkUnderlineColor:`rgba(115, 149, 179, 0.45)`,codeBg:`rgba(201, 197, 190, 0.06)`,codeBorder:`rgba(201, 197, 190, 0.13)`,preBg:`rgba(201, 197, 190, 0.05)`,preBorder:`rgba(201, 197, 190, 0.13)`,hljs:{comment:`#837e76`,keyword:`#7395b3`,string:`#9dbe8e`,number:`#d9a184`,title:`#8fb0ce`,type:`#b39bc9`,variable:`#c9c5be`,deletion:`#c98a8a`},thBg:`rgba(115, 149, 179, 0.14)`,selectionBg:`rgba(115, 149, 179, 0.3)`,reasoningHeaderBg:`rgba(115, 149, 179, 0.14)`,reasoningBodyBg:`rgba(115, 149, 179, 0.08)`,sendFormBg:`rgba(28, 32, 39, 0.97)`,sendFormShadow:`0 -1px 6px rgba(0, 0, 0, 0.28)`,textareaBg:`rgba(201, 197, 190, 0.07)`,textareaBorder:`rgba(201, 197, 190, 0.14)`,textareaPlaceholder:`rgba(201, 197, 190, 0.38)`,qrBtnBg:`rgba(38, 44, 52, 0.9)`,nativeColors:{mainText:`rgba(201, 197, 190, 1)`,italicsText:`rgba(115, 149, 179, 1)`,underlineText:`rgba(198, 130, 99, 1)`,quoteText:`rgba(115, 149, 179, 1)`,blurTint:`rgba(28, 32, 39, 0.97)`,chatTint:`rgba(26, 30, 36, 0.95)`,userMesBlurTint:`rgba(38, 44, 52, 0.94)`,botMesBlurTint:`rgba(29, 34, 41, 0.94)`,border:`rgba(201, 197, 190, 0.14)`}})}var Ey={"--sh-bg-solid":`#e4dfd5`,"--sh-bg-rail":`#dcd6ca`,"--sh-bg-side":`#e7e2d8`,"--sh-bg-main":`#ece8e0`,"--sh-bg-card":`#f5f2eb`,"--sh-bg-card-hover":`#ebe6dc`,"--sh-bg-input":`#e2ddd2`,"--sh-fg":`#2c3036`,"--sh-fg2":`#555c66`,"--sh-fg3":`#7c828c`,"--sh-line":`rgba(44, 48, 54, 0.14)`,"--sh-line-strong":`rgba(44, 48, 54, 0.24)`,"--sh-hover":`rgba(74, 105, 132, 0.085)`,"--sh-inset-hi":`rgba(255, 253, 248, 0.85)`,"--sh-accent":`#4a6984`,"--sh-accent-fg":`#3b5870`,"--sh-ring":`rgba(74, 105, 132, 0.24)`,"--sh-sel-bg":`rgba(74, 105, 132, 0.12)`,"--sh-sel-line":`rgba(74, 105, 132, 0.44)`,"--sh-sel-fg":`#2c3036`,"--sh-primary":`#4a6984`,"--sh-primary-fg":`#fffdf8`,"--sh-primary-hover":`#3b5870`,"--sh-danger":`#b84440`,"--sh-danger-bg":`rgba(184, 68, 64, 0.1)`,"--sh-danger-line":`rgba(184, 68, 64, 0.34)`,"--sh-warn":`#b66c49`,"--sh-shadow-xs":`0 1px 2px rgba(44, 48, 54, 0.07)`,"--sh-shadow-sm":`0 2px 8px rgba(44, 48, 54, 0.09), inset 0 1px 0 rgba(255, 253, 248, 0.8)`,"--sh-shadow-md":`0 10px 28px rgba(44, 48, 54, 0.14), inset 0 1px 0 rgba(255, 253, 248, 0.88)`,"--sh-backdrop":`rgba(44, 48, 54, 0.32)`},e2={"--SmartThemeEmColor":`#4a6984`,"--SmartThemeUnderlineColor":`#c68263`,"--SmartThemeQuoteColor":`#4a6984`,"--SmartThemeBorderColor":`rgba(44, 48, 54, 0.2)`,"--SmartThemeBlurTintColor":`#f5f2eb`,"--SmartThemeChatTintColor":`#ece8e0`,"--SmartThemeUserMesBlurTintColor":`#e7e2d8`,"--SmartThemeBotMesBlurTintColor":`#f5f2eb`,"--black30a":`rgba(44, 48, 54, 0.05)`,"--black50a":`rgba(44, 48, 54, 0.085)`,"--black70a":`rgba(44, 48, 54, 0.13)`,"--black90a":`rgba(44, 48, 54, 0.19)`,"--grey10":`#e3ded4`,"--grey30":`#cdc7ba`,"--grey30a":`rgba(44, 48, 54, 0.085)`,"--grey50":`#9398a0`,"--grey70":`#606770`,"--grey7070a":`rgba(44, 48, 54, 0.15)`,"--white20a":`rgba(44, 48, 54, 0.055)`,"--white30a":`rgba(44, 48, 54, 0.095)`,"--white50a":`rgba(44, 48, 54, 0.48)`,"--white70a":`rgba(44, 48, 54, 0.72)`,"--italics-text-color":`#4a6984`,"--quote-text-color":`#4a6984`,"--chat-tint-color":`#ece8e0`,"--blur-tint-color":`#f5f2eb`,"--border-color":`rgba(44, 48, 54, 0.22)`,"--button-hover-bg":`#e2ddd2`},t2={"--sh-bg-solid":`#1a1e24`,"--sh-bg-rail":`#14181e`,"--sh-bg-side":`#191d23`,"--sh-bg-main":`#1d2229`,"--sh-bg-card":`#262c34`,"--sh-bg-card-hover":`#2e3540`,"--sh-bg-input":`#15191f`,"--sh-fg":`#d4d0c8`,"--sh-fg2":`rgba(201, 197, 190, 0.74)`,"--sh-fg3":`rgba(201, 197, 190, 0.5)`,"--sh-line":`rgba(201, 197, 190, 0.11)`,"--sh-line-strong":`rgba(201, 197, 190, 0.2)`,"--sh-hover":`rgba(115, 149, 179, 0.11)`,"--sh-inset-hi":`rgba(255, 255, 255, 0.045)`,"--sh-accent":`#7395b3`,"--sh-accent-fg":`#8fb0ce`,"--sh-ring":`rgba(115, 149, 179, 0.3)`,"--sh-sel-bg":`rgba(115, 149, 179, 0.16)`,"--sh-sel-line":`rgba(115, 149, 179, 0.45)`,"--sh-sel-fg":`#e2ded6`,"--sh-primary":`#6387a7`,"--sh-primary-fg":`#f6f4ef`,"--sh-primary-hover":`#7395b3`,"--sh-danger":`#d97875`,"--sh-danger-bg":`rgba(217, 120, 117, 0.14)`,"--sh-danger-line":`rgba(217, 120, 117, 0.36)`,"--sh-warn":`#c68263`,"--sh-shadow-xs":`0 1px 2px rgba(0, 0, 0, 0.36)`,"--sh-shadow-sm":`0 2px 8px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.04)`,"--sh-shadow-md":`0 10px 28px rgba(0, 0, 0, 0.48), inset 0 1px 0 rgba(255, 255, 255, 0.05)`,"--sh-backdrop":`rgba(8, 11, 16, 0.62)`},n2={"--SmartThemeEmColor":`#7395b3`,"--SmartThemeUnderlineColor":`#c68263`,"--SmartThemeQuoteColor":`#7395b3`,"--SmartThemeBorderColor":`rgba(201, 197, 190, 0.18)`,"--grey30a":`rgba(201, 197, 190, 0.1)`,"--grey7070a":`rgba(201, 197, 190, 0.16)`,"--white20a":`rgba(201, 197, 190, 0.08)`,"--white30a":`rgba(201, 197, 190, 0.14)`,"--white50a":`rgba(201, 197, 190, 0.5)`,"--white70a":`rgba(201, 197, 190, 0.74)`};function r2(e){return e?.variant===`dusk`}var i2={id:`paper`,label:`纸质`,icon:`fa-solid fa-book-open`,category:`editorial`,surfaceStyle:`matte`,iconSet:`editorial`,description:`温暖再生纸与深色暮色双配色，支持同步至聊天页`,optionsTitle:`纸质配色`,shelfLayout:{aspectRatio:`5 / 7`,radiusCard:`10px`},variants:[{id:`paper`,label:`文库纸`,icon:`fa-solid fa-book-open`,swatch:`#e4dfd5`,preview:{bg:`#e4dfd5`,card:`#f5f2eb`,accent:`#4a6984`,style:`flat`}},{id:`dusk`,label:`暮色纸`,icon:`fa-regular fa-moon`,swatch:`#1c2026`,preview:{bg:`#1a1e24`,card:`#262c34`,accent:`#7395b3`,style:`flat`}}],preview:{bg:`#e4dfd5`,card:`#f5f2eb`,accent:`#4a6984`,style:`flat`},capabilities:{shell:!0,reader:!0},shellCss:`themes/skins/paper/shell.css`,defaultOptions:{variant:`paper`},normalizeOptions(e){return{variant:e?.variant===`dusk`?`dusk`:`paper`}},controls:[],nativeThemeName:xy,nativeThemeNames:[xy,Sy],nativeThemeRev:Cy,getLabel(e){return r2(e)?`暮色纸`:`文库纸`},getIcon(e){return r2(e)?`fa-regular fa-moon`:`fa-solid fa-book-open`},getPreview(e){return r2(e)?{bg:`#1a1e24`,card:`#262c34`,accent:`#7395b3`,style:`flat`}:{bg:`#e4dfd5`,card:`#f5f2eb`,accent:`#4a6984`,style:`flat`}},getNativeThemeName(e){return r2(e)?Sy:xy},matchNativeThemeOptions(e){return e===`BetterTavern - 暮色纸`?{variant:`dusk`}:e===`BetterTavern - 文库纸`?{variant:`paper`}:null},getBootBg(e){return r2(e)?`#1a1e24`:`#ece8e0`},resolveTokens(e){return r2(e)?{tone:`dark`,vars:t2,nativeOverrides:n2}:{tone:`light`,vars:Ey,nativeOverrides:e2}},buildNativeTheme(e){return r2(e)?Ty():wy()}},a2=new URL(new URL(`wutong-rain.webp`,import.meta.url).href,``+import.meta.url).href,o2=new URL(new URL(`wutong-night.webp`,import.meta.url).href,``+import.meta.url).href,s2=[{id:`wutong-rain`,label:`梧桐雨`,type:`image`,srcUrl:a2,glassTint:[20,32,26],glassTintDeep:[13,22,18],highlightRoll:.22,topShade:.22,preview:{bg:`#6e7e7a`,card:`rgba(255, 255, 255, 0.20)`,accent:`#ffffff`}},{id:`wutong-night`,label:`梧桐夜雨`,type:`image`,srcUrl:o2,glassTint:[16,22,28],glassTintDeep:[10,15,20],highlightRoll:0,topShade:0,preview:{bg:`#252f3c`,card:`rgba(255, 255, 255, 0.16)`,accent:`#ffffff`}},{id:`wallpaper`,label:`酒馆壁纸`,type:`wallpaper`,openModule:`backgrounds-button`,glassTint:[14,18,20],glassTintDeep:[10,14,16],highlightRoll:0,topShade:0,preview:{bg:`#161a1e`,card:`rgba(255, 255, 255, 0.14)`,accent:`#ffffff`}}],c2=new Map(s2.map(e=>[e.id,e])),l2=`wutong-rain`;function u2(e){return c2.has(String(e??``))}function d2(e){return c2.get(String(e??``))||s2[0]}var f2=`BetterTavern - 玻璃`;function p2(){return{name:f2,blur_strength:0,main_text_color:`rgba(244, 247, 249, 1)`,italics_text_color:`rgba(255, 255, 255, 0.74)`,underline_text_color:`rgba(255, 255, 255, 0.86)`,quote_text_color:`rgba(255, 255, 255, 1)`,blur_tint_color:`rgba(13, 24, 22, 0.62)`,chat_tint_color:`rgba(10, 18, 16, 0.0)`,user_mes_blur_tint_color:`rgba(255, 255, 255, 0.16)`,bot_mes_blur_tint_color:`rgba(13, 28, 24, 0.52)`,shadow_color:`rgba(0, 0, 0, 0.34)`,shadow_width:1,border_color:`rgba(255, 255, 255, 0.22)`,font_scale:1,fast_ui_mode:!1,waifuMode:!1,avatar_style:2,chat_display:0,noShadows:!1,chat_width:52,timer_enabled:!1,timestamps_enabled:!0,timestamp_model_icon:!1,mesIDDisplay_enabled:!1,hideChatAvatars_enabled:!1,message_token_count_enabled:!1,expand_message_actions:!1,custom_css:`/* BetterTavern Built-in Theme: 玻璃 (Glass) [btu-rev:3] */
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

/* L3 阅读悬浮工具栏兜底令牌（与书架玻璃体系一致，压在滚动正文上绝不透字） */
body.st-modern :is(#st-read-left, #st-read-right, #st-read-hint, #st-read-jumps, #st-read-more) {
    --rd-surface: rgba(12, 16, 18, 0.84);
    --rd-blur: blur(18px) saturate(135%);
    --rd-hover: rgba(255, 255, 255, 0.14);
    --rd-fg: #ffffff;
    --rd-fg-muted: rgba(255, 255, 255, 0.78);
    --rd-border: rgba(255, 255, 255, 0.24);
    --rd-accent: #ffffff;
    --rd-accent-bg: rgba(255, 255, 255, 0.22);
    --rd-accent-border: rgba(255, 255, 255, 0.46);
    --rd-shadow: 0 10px 28px rgba(0, 0, 0, 0.34), inset 0 1px 0 rgba(255, 255, 255, 0.28);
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
}`}}var m2=new Set([`frosted`,`clear`]),h2=new Set([`off`,`drizzle`,`light`,`normal`,`heavy`]),g2={material:`clear`,rain:`drizzle`,wired:!1,artwork:l2};function _2(e,t){if(!t||typeof t!=`object`)return e;let n={...e};return!Object.hasOwn(t,`material`)&&Object.hasOwn(t,`frost`)?n.material=t.frost===`clear`||t.frost===`off`?`clear`:`frosted`:(t.material===`fine`||t.material===`coarse`)&&(n.material=`frosted`),!Object.hasOwn(t,`rain`)&&(Object.hasOwn(t,`weather`)||Object.hasOwn(t,`fx`)||Object.hasOwn(t,`fxIntensity`))&&(n.rain=t.weather===`none`||t.fx===`none`?`off`:t.fxIntensity===`low`?`drizzle`:t.fxIntensity===`high`?`heavy`:`drizzle`),!Object.hasOwn(t,`wired`)&&typeof t.pattern==`string`&&(n.wired=t.pattern===`wired`),!Object.hasOwn(t,`artwork`)&&t.backdrop===`wallpaper`&&(n.artwork=`wallpaper`),n}function v2(e){let t=e.material===`clear`,n=d2(e.artwork),r=t?`4px`:`18px`,i=t?`10px`:`26px`,a=t?`122%`:`138%`,o=`#121518`,s=t?`rgba(10, 14, 16, 0.22)`:`rgba(14, 18, 20, 0.44)`,c=t?`rgba(10, 14, 16, 0.20)`:`rgba(14, 18, 20, 0.42)`,l=t?`rgba(10, 14, 16, 0.16)`:`rgba(14, 18, 20, 0.36)`,u=t?`rgba(255, 255, 255, 0.08)`:`rgba(255, 255, 255, 0.10)`,d=t?`rgba(255, 255, 255, 0.14)`:`rgba(255, 255, 255, 0.16)`,f=t?`rgba(6, 10, 12, 0.26)`:`rgba(6, 10, 12, 0.34)`,p=t?`linear-gradient(158deg, rgba(16, 20, 22, 0.34), rgba(10, 14, 16, 0.46) 59%, rgba(12, 16, 18, 0.40))`:`linear-gradient(158deg, rgba(16, 20, 22, 0.46), rgba(10, 14, 16, 0.60) 59%, rgba(12, 16, 18, 0.52))`,m=t?`linear-gradient(158deg, rgba(14, 18, 20, 0.78), rgba(10, 14, 16, 0.86) 59%, rgba(12, 16, 18, 0.82))`:`linear-gradient(158deg, rgba(14, 18, 20, 0.82), rgba(10, 14, 16, 0.90) 59%, rgba(12, 16, 18, 0.86))`,h={"--sh-bg-solid":o,"--sh-bg-main":o,"--sh-bg-rail":s,"--sh-bg-side":c,"--sh-bg-card":u,"--sh-bg-card-hover":d,"--sh-bg-input":f,"--sh-bg-bar-float":`rgba(12, 16, 18, 0.84)`,"--sh-bg-drawer":`rgba(12, 15, 18, 0.91)`,"--sh-bar-blur":`blur(18px) saturate(135%)`,"--sh-bg-popover":`rgba(14, 17, 20, 0.93)`,"--sh-bg-modal":`rgba(14, 17, 20, 0.94)`,"--sh-scroll-track-main":`#121518`,"--sh-scroll-track-side":`#14181b`,"--sh-scroll-track-rail":`#121518`,"--sh-scroll-track-card":`#161a1e`,"--sh-scroll-track-input":`#101316`,"--sh-fg":`#ffffff`,"--sh-fg2":`rgba(255, 255, 255, 0.80)`,"--sh-fg3":`rgba(255, 255, 255, 0.54)`,"--sh-line":`rgba(255, 255, 255, 0.16)`,"--sh-line-strong":`rgba(255, 255, 255, 0.28)`,"--sh-hover":`rgba(255, 255, 255, 0.12)`,"--sh-inset-hi":`rgba(255, 255, 255, 0.28)`,"--sh-accent":`#ffffff`,"--sh-accent-fg":`#ffffff`,"--sh-ring":`rgba(255, 255, 255, 0.30)`,"--sh-sel-bg":`rgba(255, 255, 255, 0.20)`,"--sh-sel-line":`rgba(255, 255, 255, 0.46)`,"--sh-sel-fg":`#ffffff`,"--sh-primary":`rgba(255, 255, 255, 0.92)`,"--sh-primary-fg":`#121619`,"--sh-primary-hover":`#ffffff`,"--sh-danger":`#ff868c`,"--sh-danger-bg":`rgba(255, 110, 118, 0.18)`,"--sh-danger-line":`rgba(255, 134, 140, 0.44)`,"--sh-warn":`#ffd089`,"--sh-shadow-xs":`inset 0 0 0 1px rgba(255, 255, 255, 0.16), inset 0 1px 0 rgba(255, 255, 255, 0.24), 0 2px 8px rgba(0, 0, 0, 0.16)`,"--sh-shadow-sm":`inset 0 0 0 1px rgba(255, 255, 255, 0.18), inset 0 1px 0 rgba(255, 255, 255, 0.26), 0 8px 24px rgba(0, 0, 0, 0.24)`,"--sh-shadow-md":`0 18px 46px rgba(0, 0, 0, 0.34), 0 4px 12px rgba(0, 0, 0, 0.22)`,"--sh-backdrop":`rgba(4, 7, 9, 0.42)`,"--gl-ui-blur":r,"--gl-ui-blur-lg":i,"--gl-ui-sat":a,"--gl-spring":`cubic-bezier(0.2, 0.94, 0.32, 1.16)`,"--gl-settle":`cubic-bezier(0.22, 1, 0.36, 1)`,"--gl-text-shadow":`0 1px 3px rgba(0, 0, 0, 0.42)`,"--gl-surface-rail":s,"--gl-surface-side":c,"--gl-surface-head":l,"--gl-surface-ws-shell":p,"--gl-surface-ws-read":m,"--gl-surface-tile":`linear-gradient(145deg, rgba(255, 255, 255, 0.14), rgba(255, 255, 255, 0.05))`,"--gl-surface-tile-hover":`linear-gradient(145deg, rgba(255, 255, 255, 0.22), rgba(255, 255, 255, 0.09))`,"--gl-surface-pill":`linear-gradient(160deg, rgba(255, 255, 255, 0.15), rgba(255, 255, 255, 0.06))`,"--gl-surface-active":`rgba(255, 255, 255, 0.22)`,"--gl-surface-groove":`rgba(4, 10, 12, 0.28)`,"--gl-surface-pop-shelf":t?`linear-gradient(158deg, rgba(18, 22, 24, 0.36), rgba(10, 14, 16, 0.48) 59%, rgba(12, 16, 18, 0.42))`:`linear-gradient(158deg, rgba(18, 22, 24, 0.46), rgba(10, 14, 16, 0.60) 59%, rgba(12, 16, 18, 0.52))`,"--gl-surface-modal-shelf":t?`linear-gradient(158deg, rgba(16, 20, 22, 0.44), rgba(10, 14, 16, 0.58) 59%, rgba(12, 16, 18, 0.50))`:`linear-gradient(158deg, rgba(16, 20, 22, 0.54), rgba(10, 14, 16, 0.68) 59%, rgba(12, 16, 18, 0.60))`,"--gl-surface-pop":t?`rgba(14, 18, 20, 0.86)`:`rgba(14, 18, 20, 0.90)`,"--gl-surface-modal":m,"--gl-edge":`inset 0 0 0 1px rgba(255, 255, 255, 0.17), inset 0 1px 0 rgba(255, 255, 255, 0.28)`,"--gl-edge-strong":`inset 0 0 0 1px rgba(255, 255, 255, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.46), inset 0 -1px 0 rgba(255, 255, 255, 0.10)`,"--gl-rim-grad":`linear-gradient(145deg, rgba(255, 255, 255, 0.92), rgba(255, 255, 255, 0.34) 32%, rgba(255, 255, 255, 0.12) 51%, rgba(255, 255, 255, 0.54) 91%, rgba(255, 255, 255, 0.82))`,"--gl-bloom":`radial-gradient(ellipse at 4% -16%, rgba(255, 255, 255, 0.20), transparent 52%)`,"--gl-group-sep":`rgba(255, 255, 255, 0.22)`},g={"--gl-rd-tint":Array.isArray(n.glassTint)?n.glassTint.join(`, `):`14, 18, 20`,"--gl-rd-tint-deep":Array.isArray(n.glassTintDeep)?n.glassTintDeep.join(`, `):`10, 14, 16`,"--gl-rd-a1":t?`0.44`:`0.50`,"--gl-rd-a2":t?`0.56`:`0.62`,"--gl-rd-a3":t?`0.50`:`0.56`,"--gl-rd-user-base-a":t?`0.34`:`0.40`,"--gl-rd-input-a1":t?`0.50`:`0.54`,"--gl-rd-input-a2":t?`0.60`:`0.64`};return{tone:`dark`,bootBg:o,preview:{bg:n.preview?.bg||`#6b7d72`,card:n.preview?.card||`rgba(255, 255, 255, 0.20)`,accent:n.preview?.accent||`#ffffff`,style:`glass`},vars:h,readerVars:g,nativeOverrides:{"--SmartThemeBlurTintColor":t?`rgba(10, 16, 18, 0.28)`:`rgba(12, 18, 20, 0.36)`,"--SmartThemeChatTintColor":t?`rgba(10, 14, 16, 0.24)`:`rgba(12, 16, 18, 0.40)`,"--SmartThemeUserMesBlurTintColor":t?`rgba(255, 255, 255, 0.09)`:`rgba(255, 255, 255, 0.11)`,"--SmartThemeBotMesBlurTintColor":t?`rgba(10, 16, 18, 0.26)`:`rgba(12, 18, 20, 0.34)`,"--chat-tint-color":t?`rgba(10, 14, 16, 0.24)`:`rgba(12, 16, 18, 0.40)`,"--blur-tint-color":t?`rgba(10, 16, 18, 0.28)`:`rgba(12, 18, 20, 0.36)`,"--grey10":`rgba(255, 255, 255, 0.10)`,"--grey30":`rgba(255, 255, 255, 0.18)`,"--greyCAIbg":`rgba(10, 16, 18, 0.30)`,"--black30a":`rgba(8, 12, 14, 0.20)`,"--black50a":`rgba(8, 12, 14, 0.34)`,"--black70a":`rgba(8, 12, 14, 0.48)`,"--black90a":`rgba(8, 12, 14, 0.62)`}}}var y2={id:`glass`,label:`玻璃`,badge:`耗性能`,icon:`fa-solid fa-droplet`,category:`fx`,surfaceStyle:`glass`,iconSet:`rounded`,keepFxBehindWorkspace:!0,keepFxInReader:!0,description:`光学玻璃与雨窗氛围，支持书架与阅读页全站联动，视觉效果较消耗性能`,optionsTitle:`玻璃`,preview:{bg:`#6b7d72`,card:`rgba(255, 255, 255, 0.20)`,accent:`#ffffff`,style:`glass`},capabilities:{shell:!0,reader:!0},shellCss:`themes/skins/glass/shell.css`,nativeThemeName:f2,nativeThemeNames:[f2],nativeThemeRev:3,defaultOptions:g2,normalizeOptions(e,t=null){let n=_2(e||{},t);return{material:m2.has(n.material)?n.material:g2.material,rain:h2.has(n.rain)?n.rain:g2.rain,wired:typeof n.wired==`boolean`?n.wired:g2.wired,artwork:u2(n.artwork)?n.artwork:l2}},controls:[{type:`segment`,key:`material`,label:`玻璃质感`,desc:`同时切换背景玻璃与全部前景界面的磨砂与通透程度`,options:[{value:`frosted`,label:`磨砂`},{value:`clear`,label:`透明`}]},{type:`segment`,key:`rain`,label:`窗面雨滴`,desc:`调节落在玻璃表层的雨滴密度与滑落速度`,options:[{value:`off`,label:`关闭`},{value:`drizzle`,label:`细雨`},{value:`light`,label:`小雨`},{value:`normal`,label:`中雨`},{value:`heavy`,label:`大雨`}]},{type:`toggle`,key:`wired`,label:`夹丝网格`,desc:`在玻璃底板上叠加细密透明金属丝网`},{type:`segment`,key:`artwork`,label:`背景画面`,desc:`选择玻璃背后的背景画面，书架与阅读页同步生效`,options:s2.map(e=>({value:e.id,label:e.label,...e.openModule?{openModule:e.openModule}:null}))}],getBootBg(e){return v2(e).bootBg},getPreview(e){return v2(e).preview},getBodyAttrs(e){return{"data-glass-material":m2.has(e.material)?e.material:g2.material,"data-glass-rain":h2.has(e.rain)?e.rain:g2.rain,"data-glass-wired":e.wired?`1`:`0`,"data-glass-artwork":u2(e.artwork)?e.artwork:l2}},resolveTokens(e){let t=v2(e);return{tone:t.tone,vars:t.vars,readerVars:t.readerVars,nativeOverrides:t.nativeOverrides}},buildNativeTheme(){return p2()},async mountFx(e,t){let{mountGlassStage:n}=await a(async()=>{let{mountGlassStage:e}=await import(`./chunks/gl-stage.BMkMQ2wN.js`);return{mountGlassStage:e}},__vite__mapDeps([0,1]),import.meta.url),r=n(e,t.getState());return r.setPaused(t.isPaused()),r}},b2={"--sh-bg-solid":`#f6efe3`,"--sh-bg-rail":`#ede2cf`,"--sh-bg-side":`#f3eadb`,"--sh-bg-main":`#faf4ea`,"--sh-bg-card":`#fffbf3`,"--sh-bg-card-hover":`#f7eedf`,"--sh-bg-input":`#efe4d3`,"--sh-fg":`#3b2b20`,"--sh-fg2":`#6d5443`,"--sh-fg3":`#967c68`,"--sh-line":`rgba(116, 79, 51, 0.16)`,"--sh-line-strong":`rgba(116, 79, 51, 0.28)`,"--sh-hover":`rgba(201, 109, 59, 0.09)`,"--sh-inset-hi":`rgba(255, 252, 245, 0.9)`,"--sh-accent":`#c96d3b`,"--sh-accent-fg":`#a65326`,"--sh-ring":`rgba(201, 109, 59, 0.26)`,"--sh-sel-bg":`rgba(201, 109, 59, 0.14)`,"--sh-sel-line":`rgba(201, 109, 59, 0.48)`,"--sh-sel-fg":`#3b2b20`,"--sh-primary":`#c96d3b`,"--sh-primary-fg":`#fffaf2`,"--sh-primary-hover":`#b45a2a`,"--sh-danger":`#c24343`,"--sh-danger-bg":`rgba(194, 67, 67, 0.11)`,"--sh-danger-line":`rgba(194, 67, 67, 0.35)`,"--sh-warn":`#c97b32`,"--sh-shadow-xs":`0 1px 2px rgba(72, 46, 26, 0.08)`,"--sh-shadow-sm":`0 3px 10px rgba(72, 46, 26, 0.09), inset 0 1px 0 rgba(255, 252, 245, 0.85)`,"--sh-shadow-md":`0 12px 30px rgba(72, 46, 26, 0.14)`,"--sh-backdrop":`rgba(59, 43, 32, 0.32)`},x2={"--SmartThemeEmColor":`#c96d3b`,"--SmartThemeUnderlineColor":`#d88c52`,"--SmartThemeQuoteColor":`#b45a2a`,"--SmartThemeBorderColor":`rgba(116, 79, 51, 0.22)`,"--SmartThemeBlurTintColor":`#fffbf3`,"--SmartThemeChatTintColor":`#faf4ea`,"--SmartThemeUserMesBlurTintColor":`#f3eadb`,"--SmartThemeBotMesBlurTintColor":`#fffbf3`,"--black30a":`rgba(72, 46, 26, 0.05)`,"--black50a":`rgba(72, 46, 26, 0.09)`,"--black70a":`rgba(72, 46, 26, 0.14)`,"--black90a":`rgba(72, 46, 26, 0.2)`,"--grey10":`#efe5d6`,"--grey30":`#decbb3`,"--grey30a":`rgba(116, 79, 51, 0.1)`,"--grey50":`#9c8370`,"--grey70":`#6d5443`,"--grey7070a":`rgba(116, 79, 51, 0.16)`,"--white20a":`rgba(116, 79, 51, 0.06)`,"--white30a":`rgba(116, 79, 51, 0.1)`,"--white50a":`rgba(116, 79, 51, 0.45)`},S2={"--sh-bg-solid":`#192030`,"--sh-bg-rail":`#131926`,"--sh-bg-side":`#171d2c`,"--sh-bg-main":`#1b2232`,"--sh-bg-card":`#232c41`,"--sh-bg-card-hover":`#2a354e`,"--sh-bg-input":`#141a28`,"--sh-fg":`#e6eefb`,"--sh-fg2":`#a8bad8`,"--sh-fg3":`#7689ab`,"--sh-line":`rgba(130, 174, 240, 0.16)`,"--sh-line-strong":`rgba(130, 174, 240, 0.28)`,"--sh-hover":`rgba(109, 182, 255, 0.11)`,"--sh-inset-hi":`rgba(216, 232, 255, 0.07)`,"--sh-accent":`#6db6ff`,"--sh-accent-fg":`#8ac7ff`,"--sh-ring":`rgba(109, 182, 255, 0.28)`,"--sh-sel-bg":`rgba(109, 182, 255, 0.16)`,"--sh-sel-line":`rgba(109, 182, 255, 0.48)`,"--sh-sel-fg":`#e6eefb`,"--sh-primary":`#58a4f2`,"--sh-primary-fg":`#0b1422`,"--sh-primary-hover":`#72b4f8`,"--sh-danger":`#ec6f78`,"--sh-danger-bg":`rgba(236, 111, 120, 0.14)`,"--sh-danger-line":`rgba(236, 111, 120, 0.36)`,"--sh-warn":`#e5aa58`,"--sh-shadow-xs":`0 1px 3px rgba(6, 10, 18, 0.35)`,"--sh-shadow-sm":`0 4px 14px rgba(6, 10, 18, 0.4), inset 0 1px 0 rgba(216, 232, 255, 0.06)`,"--sh-shadow-md":`0 14px 32px rgba(6, 10, 18, 0.56)`,"--sh-backdrop":`rgba(6, 10, 18, 0.56)`},C2={"--SmartThemeEmColor":`#6db6ff`,"--SmartThemeUnderlineColor":`#f0a6ca`,"--SmartThemeQuoteColor":`#8ac7ff`,"--SmartThemeBorderColor":`rgba(130, 174, 240, 0.2)`,"--SmartThemeBlurTintColor":`#232c41`,"--SmartThemeChatTintColor":`#1b2232`,"--SmartThemeUserMesBlurTintColor":`#28334c`,"--SmartThemeBotMesBlurTintColor":`#20283b`,"--black30a":`rgba(6, 10, 18, 0.24)`,"--black50a":`rgba(6, 10, 18, 0.38)`,"--black70a":`rgba(6, 10, 18, 0.54)`,"--black90a":`rgba(6, 10, 18, 0.72)`,"--grey10":`#29334a`,"--grey30":`#3b4866`,"--grey30a":`rgba(130, 174, 240, 0.14)`,"--grey50":`#697c9e`,"--grey70":`#99add0`,"--grey7070a":`rgba(130, 174, 240, 0.22)`,"--white20a":`rgba(216, 232, 255, 0.08)`,"--white30a":`rgba(216, 232, 255, 0.14)`,"--white50a":`rgba(216, 232, 255, 0.48)`};function w2(e){return by(e===`bluecat`?{name:`BetterTavern - 蓝色猫`,commentTitle:`蓝色猫夜空物语`,colorScheme:`dark`,rev:`cat-blue-1`,ril:{paper:`#1b2232`,paperSoft:`#222b3e`,paperDeep:`#151b28`,ink:`#e4ecfa`,inkSoft:`#9fb3d4`,inkFaint:`rgba(130, 174, 240, 0.18)`,navy:`#6db6ff`,navyFaint:`rgba(109, 182, 255, 0.12)`,apricot:`#f0a6ca`,apricotFaint:`rgba(240, 166, 202, 0.12)`,rule:`rgba(130, 174, 240, 0.12)`,noteBg:`rgba(35, 44, 65, 0.94)`,noteShadow:`0 2px 6px rgba(6, 10, 18, 0.28)`},rd:{surface:`rgba(23, 29, 44, 0.94)`,hover:`rgba(109, 182, 255, 0.14)`,fg:`#e6eefb`,fgMuted:`#a8bad8`,border:`rgba(130, 174, 240, 0.22)`,accent:`#8ac7ff`,accentBg:`rgba(109, 182, 255, 0.18)`,accentBorder:`rgba(109, 182, 255, 0.48)`,shadow:`0 4px 16px rgba(6, 10, 18, 0.44)`},scrollbarColor:`#5c7094`,chatBg:`rgba(27, 34, 50, 0.96)`,avatarShadow:`0 0 0 2px rgba(109, 182, 255, 0.28), 0 2px 6px rgba(6, 10, 18, 0.36)`,mesBlockShadow:`0 1px 3px rgba(6, 10, 18, 0.22)`,dashFillHex:`#6db6ff`,dashFillOpacity:`0.55`,blockquoteNestedBg:`rgba(109, 182, 255, 0.08)`,blockquoteNestedBorder:`rgba(109, 182, 255, 0.5)`,linkUnderlineColor:`rgba(109, 182, 255, 0.45)`,codeBg:`rgba(216, 232, 255, 0.07)`,codeBorder:`rgba(130, 174, 240, 0.16)`,preBg:`rgba(19, 25, 38, 0.9)`,preBorder:`rgba(130, 174, 240, 0.18)`,hljs:{comment:`#7689ab`,keyword:`#6db6ff`,string:`#8fd9b6`,number:`#f0b889`,title:`#9bd0ff`,type:`#f0a6ca`,variable:`#e4ecfa`,deletion:`#ec6f78`},thBg:`rgba(109, 182, 255, 0.16)`,selectionBg:`rgba(109, 182, 255, 0.32)`,reasoningHeaderBg:`rgba(109, 182, 255, 0.16)`,reasoningBodyBg:`rgba(109, 182, 255, 0.08)`,sendFormBg:`rgba(23, 29, 44, 0.97)`,sendFormShadow:`0 -1px 8px rgba(6, 10, 18, 0.32)`,textareaBg:`rgba(216, 232, 255, 0.07)`,textareaBorder:`rgba(130, 174, 240, 0.18)`,textareaPlaceholder:`rgba(168, 186, 216, 0.42)`,qrBtnBg:`rgba(35, 44, 65, 0.92)`,nativeColors:{mainText:`rgba(228, 236, 250, 1)`,italicsText:`rgba(109, 182, 255, 1)`,underlineText:`rgba(240, 166, 202, 1)`,quoteText:`rgba(138, 199, 255, 1)`,blurTint:`rgba(23, 29, 44, 0.96)`,chatTint:`rgba(27, 34, 50, 0.96)`,userMesBlurTint:`rgba(40, 51, 76, 0.94)`,botMesBlurTint:`rgba(32, 40, 59, 0.94)`,border:`rgba(130, 174, 240, 0.18)`}}:{name:`BetterTavern - 艾露猫`,commentTitle:`艾露猫暖棕日记`,colorScheme:`light`,rev:`cat-palico-1`,ril:{paper:`#faf4ea`,paperSoft:`#f3eadb`,paperDeep:`#ebe0ce`,ink:`#3b2b20`,inkSoft:`#6d5443`,inkFaint:`rgba(116, 79, 51, 0.16)`,navy:`#c96d3b`,navyFaint:`rgba(201, 109, 59, 0.1)`,apricot:`#d88c52`,apricotFaint:`rgba(216, 140, 82, 0.12)`,rule:`rgba(116, 79, 51, 0.12)`,noteBg:`rgba(255, 251, 243, 0.94)`,noteShadow:`0 2px 6px rgba(72, 46, 26, 0.08)`},rd:{surface:`rgba(246, 239, 227, 0.95)`,hover:`rgba(201, 109, 59, 0.1)`,fg:`#3b2b20`,fgMuted:`#6d5443`,border:`rgba(116, 79, 51, 0.24)`,accent:`#a65326`,accentBg:`rgba(201, 109, 59, 0.14)`,accentBorder:`rgba(201, 109, 59, 0.44)`,shadow:`0 4px 16px rgba(72, 46, 26, 0.12)`},scrollbarColor:`#b79e89`,chatBg:`rgba(250, 244, 234, 0.96)`,avatarShadow:`0 0 0 2px rgba(201, 109, 59, 0.24), 0 2px 5px rgba(72, 46, 26, 0.12)`,mesBlockShadow:`0 1px 3px rgba(72, 46, 26, 0.06)`,dashFillHex:`#c96d3b`,dashFillOpacity:`0.5`,blockquoteNestedBg:`rgba(201, 109, 59, 0.06)`,blockquoteNestedBorder:`rgba(201, 109, 59, 0.46)`,linkUnderlineColor:`rgba(201, 109, 59, 0.42)`,codeBg:`rgba(116, 79, 51, 0.06)`,codeBorder:`rgba(116, 79, 51, 0.15)`,preBg:`rgba(243, 234, 219, 0.85)`,preBorder:`rgba(116, 79, 51, 0.16)`,hljs:{comment:`#967c68`,keyword:`#c96d3b`,string:`#5e8855`,number:`#b85c2e`,title:`#8a4c28`,type:`#9d627d`,variable:`#3b2b20`,deletion:`#c24343`},thBg:`rgba(201, 109, 59, 0.12)`,selectionBg:`rgba(201, 109, 59, 0.24)`,reasoningHeaderBg:`rgba(201, 109, 59, 0.12)`,reasoningBodyBg:`rgba(201, 109, 59, 0.06)`,sendFormBg:`rgba(246, 239, 227, 0.97)`,sendFormShadow:`0 -1px 6px rgba(72, 46, 26, 0.08)`,textareaBg:`rgba(255, 251, 243, 0.9)`,textareaBorder:`rgba(116, 79, 51, 0.18)`,textareaPlaceholder:`rgba(116, 79, 51, 0.4)`,qrBtnBg:`rgba(255, 251, 243, 0.92)`,nativeColors:{mainText:`rgba(59, 43, 32, 1)`,italicsText:`rgba(201, 109, 59, 1)`,underlineText:`rgba(216, 140, 82, 1)`,quoteText:`rgba(180, 90, 42, 1)`,blurTint:`rgba(246, 239, 227, 0.96)`,chatTint:`rgba(250, 244, 234, 0.96)`,userMesBlurTint:`rgba(243, 234, 219, 0.94)`,botMesBlurTint:`rgba(255, 251, 243, 0.94)`,border:`rgba(116, 79, 51, 0.2)`}})}var T2={id:`cat`,label:`猫猫物语`,locked:!0,lockedReason:`该主题尚未完成，敬请期待`,inTopbarCycle:!1,icon:`fa-solid fa-cat`,category:`themed`,surfaceStyle:`plush`,iconSet:`cat`,description:`艾露猫与蓝色猫双形态主题，含专属猫耳肉球图标与手账卡框，支持同步阅读页`,optionsTitle:`猫猫系列定制`,shelfLayout:{aspectRatio:`4 / 5`,radiusCard:`16px`,cardBorder:`1.5px solid var(--sh-line-strong)`},variants:[{id:`palico`,label:`艾露猫`,swatch:`#f6efe3`,defaultFx:`sparkles`,preview:{bg:`#f6efe3`,card:`#fffbf3`,accent:`#c96d3b`,style:`flat`}},{id:`bluecat`,label:`蓝色猫`,swatch:`#1b2232`,defaultFx:`sparkles`,preview:{bg:`#1b2232`,card:`#232c41`,accent:`#6db6ff`,style:`flat`}}],fxPresets:[{id:`sparkles`,label:`星光`},{id:`petals`,label:`樱瓣`},{id:`none`,label:`关闭`}],defaultFx:`sparkles`,preview:{bg:`#f6efe3`,card:`#fffbf3`,accent:`#c96d3b`,style:`flat`},capabilities:{shell:!0,reader:!0},shellCss:`themes/skins/cat/shell.css`,defaultOptions:{variant:`palico`,fx:`sparkles`},normalizeOptions(e){return{variant:e?.variant===`bluecat`?`bluecat`:`palico`,fx:e?.fx===`petals`||e?.fx===`none`?e.fx:`sparkles`}},controls:[],nativeThemeRev:`cat-2`,getLabel(e){return e?.variant===`bluecat`?`蓝色猫`:`艾露猫`},getPreview(e){return e?.variant===`bluecat`?{bg:`#1b2232`,card:`#232c41`,accent:`#6db6ff`,style:`flat`}:{bg:`#f6efe3`,card:`#fffbf3`,accent:`#c96d3b`,style:`flat`}},getBootBg(e){return e?.variant===`bluecat`?`#1b2232`:`#faf4ea`},resolveTokens(e){return e?.variant===`bluecat`?{tone:`dark`,vars:S2,nativeOverrides:C2}:{tone:`light`,vars:b2,nativeOverrides:x2}},buildNativeTheme(e){return w2(e?.variant===`bluecat`?`bluecat`:`palico`)}},E2={"--sh-bg-solid":`#f3f7fd`,"--sh-bg-rail":`#e7eef9`,"--sh-bg-side":`#edf3fc`,"--sh-bg-main":`#f6f9fe`,"--sh-bg-card":`#ffffff`,"--sh-bg-card-hover":`#eef5ff`,"--sh-bg-input":`#e9f0fb`,"--sh-fg":`#141c2e`,"--sh-fg2":`#3b4b6b`,"--sh-fg3":`#697a9c`,"--sh-line":`rgba(20, 28, 46, 0.18)`,"--sh-line-strong":`rgba(20, 28, 46, 0.34)`,"--sh-hover":`rgba(0, 136, 255, 0.1)`,"--sh-inset-hi":`rgba(255, 255, 255, 0.95)`,"--sh-accent":`#0088ff`,"--sh-accent-fg":`#006bd6`,"--sh-ring":`rgba(0, 136, 255, 0.28)`,"--sh-sel-bg":`rgba(0, 136, 255, 0.14)`,"--sh-sel-line":`#0088ff`,"--sh-sel-fg":`#141c2e`,"--sh-primary":`#0088ff`,"--sh-primary-fg":`#ffffff`,"--sh-primary-hover":`#0072db`,"--sh-danger":`#e62e6b`,"--sh-danger-bg":`rgba(230, 46, 107, 0.11)`,"--sh-danger-line":`rgba(230, 46, 107, 0.42)`,"--sh-warn":`#e58e00`,"--sh-shadow-xs":`2px 2px 0 rgba(20, 28, 46, 0.14)`,"--sh-shadow-sm":`3px 3px 0 rgba(20, 28, 46, 0.14)`,"--sh-shadow-md":`5px 5px 0 rgba(20, 28, 46, 0.18)`,"--sh-backdrop":`rgba(14, 20, 34, 0.36)`},e4={"--SmartThemeEmColor":`#0088ff`,"--SmartThemeUnderlineColor":`#ff3d7f`,"--SmartThemeQuoteColor":`#006bd6`,"--SmartThemeBorderColor":`rgba(20, 28, 46, 0.25)`,"--SmartThemeBlurTintColor":`#ffffff`,"--SmartThemeChatTintColor":`#f6f9fe`,"--SmartThemeUserMesBlurTintColor":`#edf3fc`,"--SmartThemeBotMesBlurTintColor":`#ffffff`,"--black30a":`rgba(20, 28, 46, 0.05)`,"--black50a":`rgba(20, 28, 46, 0.09)`,"--black70a":`rgba(20, 28, 46, 0.15)`,"--black90a":`rgba(20, 28, 46, 0.22)`,"--grey10":`#e8effa`,"--grey30":`#cfdaf0`,"--grey30a":`rgba(20, 28, 46, 0.1)`,"--grey50":`#7a8caf`,"--grey70":`#465778`,"--grey7070a":`rgba(20, 28, 46, 0.18)`,"--white20a":`rgba(20, 28, 46, 0.06)`,"--white30a":`rgba(20, 28, 46, 0.1)`,"--white50a":`rgba(20, 28, 46, 0.5)`},t4={"--sh-bg-solid":`#131420`,"--sh-bg-rail":`#0e0f18`,"--sh-bg-side":`#161827`,"--sh-bg-main":`#151725`,"--sh-bg-card":`#1e2034`,"--sh-bg-card-hover":`#262943`,"--sh-bg-input":`#10121e`,"--sh-fg":`#f4f6ff`,"--sh-fg2":`#b2b8d6`,"--sh-fg3":`#7c84ab`,"--sh-line":`rgba(255, 79, 154, 0.22)`,"--sh-line-strong":`rgba(56, 214, 255, 0.36)`,"--sh-hover":`rgba(255, 79, 154, 0.12)`,"--sh-inset-hi":`rgba(255, 255, 255, 0.08)`,"--sh-accent":`#ff4f9a`,"--sh-accent-fg":`#ff77b3`,"--sh-ring":`rgba(255, 79, 154, 0.34)`,"--sh-sel-bg":`rgba(255, 79, 154, 0.18)`,"--sh-sel-line":`#ff4f9a`,"--sh-sel-fg":`#ffffff`,"--sh-primary":`#ff4f9a`,"--sh-primary-fg":`#ffffff`,"--sh-primary-hover":`#ff68a8`,"--sh-danger":`#ff5b6e`,"--sh-danger-bg":`rgba(255, 91, 110, 0.16)`,"--sh-danger-line":`rgba(255, 91, 110, 0.42)`,"--sh-warn":`#ffd159`,"--sh-shadow-xs":`2px 2px 0 rgba(56, 214, 255, 0.22)`,"--sh-shadow-sm":`3px 3px 0 rgba(255, 79, 154, 0.28)`,"--sh-shadow-md":`5px 5px 0 rgba(255, 79, 154, 0.36)`,"--sh-backdrop":`rgba(6, 7, 14, 0.62)`},n4={"--SmartThemeEmColor":`#ff4f9a`,"--SmartThemeUnderlineColor":`#38d6ff`,"--SmartThemeQuoteColor":`#ff77b3`,"--SmartThemeBorderColor":`rgba(56, 214, 255, 0.28)`,"--SmartThemeBlurTintColor":`#1e2034`,"--SmartThemeChatTintColor":`#151725`,"--SmartThemeUserMesBlurTintColor":`#252742`,"--SmartThemeBotMesBlurTintColor":`#1b1d30`,"--black30a":`rgba(6, 7, 14, 0.26)`,"--black50a":`rgba(6, 7, 14, 0.42)`,"--black70a":`rgba(6, 7, 14, 0.58)`,"--black90a":`rgba(6, 7, 14, 0.76)`,"--grey10":`#252740`,"--grey30":`#35395a`,"--grey30a":`rgba(56, 214, 255, 0.16)`,"--grey50":`#6f77a0`,"--grey70":`#a8b0d4`,"--grey7070a":`rgba(56, 214, 255, 0.22)`,"--white20a":`rgba(244, 246, 255, 0.08)`,"--white30a":`rgba(244, 246, 255, 0.14)`,"--white50a":`rgba(244, 246, 255, 0.5)`};function r4(e){return by(e===`neon`?{name:`BetterTavern - 霓虹漫`,commentTitle:`霓虹夜街分镜`,colorScheme:`dark`,rev:`anime-neon-1`,ril:{paper:`#151725`,paperSoft:`#1b1d30`,paperDeep:`#10121d`,ink:`#f4f6ff`,inkSoft:`#b2b8d6`,inkFaint:`rgba(56, 214, 255, 0.2)`,navy:`#ff4f9a`,navyFaint:`rgba(255, 79, 154, 0.12)`,apricot:`#38d6ff`,apricotFaint:`rgba(56, 214, 255, 0.12)`,rule:`rgba(56, 214, 255, 0.16)`,noteBg:`rgba(30, 32, 52, 0.95)`,noteShadow:`3px 3px 0 rgba(255, 79, 154, 0.24)`},rd:{surface:`rgba(22, 24, 39, 0.95)`,hover:`rgba(255, 79, 154, 0.14)`,fg:`#f4f6ff`,fgMuted:`#b2b8d6`,border:`rgba(56, 214, 255, 0.3)`,accent:`#ff77b3`,accentBg:`rgba(255, 79, 154, 0.2)`,accentBorder:`#ff4f9a`,shadow:`3px 3px 0 rgba(255, 79, 154, 0.28)`},scrollbarColor:`#6972a0`,chatBg:`rgba(21, 23, 37, 0.96)`,avatarShadow:`2px 2px 0 #ff4f9a`,mesBlockShadow:`0 1px 3px rgba(6, 7, 14, 0.24)`,dashFillHex:`#ff4f9a`,dashFillOpacity:`0.6`,blockquoteNestedBg:`rgba(56, 214, 255, 0.08)`,blockquoteNestedBorder:`#38d6ff`,linkUnderlineColor:`rgba(56, 214, 255, 0.5)`,codeBg:`rgba(244, 246, 255, 0.07)`,codeBorder:`rgba(56, 214, 255, 0.2)`,preBg:`rgba(14, 15, 24, 0.92)`,preBorder:`rgba(56, 214, 255, 0.24)`,hljs:{comment:`#7c84ab`,keyword:`#ff4f9a`,string:`#7df5b8`,number:`#ffd159`,title:`#38d6ff`,type:`#b894ff`,variable:`#f4f6ff`,deletion:`#ff5b6e`},thBg:`rgba(255, 79, 154, 0.16)`,selectionBg:`rgba(255, 79, 154, 0.34)`,reasoningHeaderBg:`rgba(56, 214, 255, 0.14)`,reasoningBodyBg:`rgba(56, 214, 255, 0.07)`,sendFormBg:`rgba(16, 18, 30, 0.97)`,sendFormShadow:`0 -2px 0 rgba(56, 214, 255, 0.24)`,textareaBg:`rgba(244, 246, 255, 0.06)`,textareaBorder:`rgba(56, 214, 255, 0.26)`,textareaPlaceholder:`rgba(178, 184, 214, 0.42)`,qrBtnBg:`rgba(30, 32, 52, 0.94)`,nativeColors:{mainText:`rgba(244, 246, 255, 1)`,italicsText:`rgba(255, 79, 154, 1)`,underlineText:`rgba(56, 214, 255, 1)`,quoteText:`rgba(255, 119, 179, 1)`,blurTint:`rgba(22, 24, 39, 0.96)`,chatTint:`rgba(21, 23, 37, 0.96)`,userMesBlurTint:`rgba(37, 39, 66, 0.94)`,botMesBlurTint:`rgba(27, 29, 48, 0.94)`,border:`rgba(56, 214, 255, 0.26)`}}:{name:`BetterTavern - 青空漫`,commentTitle:`青空少年漫分镜`,colorScheme:`light`,rev:`anime-cyan-1`,ril:{paper:`#f6f9fe`,paperSoft:`#edf3fc`,paperDeep:`#e2ecfa`,ink:`#141c2e`,inkSoft:`#3b4b6b`,inkFaint:`rgba(20, 28, 46, 0.18)`,navy:`#0088ff`,navyFaint:`rgba(0, 136, 255, 0.1)`,apricot:`#ff3d7f`,apricotFaint:`rgba(255, 61, 127, 0.1)`,rule:`rgba(20, 28, 46, 0.14)`,noteBg:`rgba(255, 255, 255, 0.96)`,noteShadow:`3px 3px 0 rgba(20, 28, 46, 0.12)`},rd:{surface:`rgba(237, 243, 252, 0.96)`,hover:`rgba(0, 136, 255, 0.12)`,fg:`#141c2e`,fgMuted:`#3b4b6b`,border:`rgba(20, 28, 46, 0.28)`,accent:`#006bd6`,accentBg:`rgba(0, 136, 255, 0.14)`,accentBorder:`#0088ff`,shadow:`3px 3px 0 rgba(20, 28, 46, 0.14)`},scrollbarColor:`#7a90b8`,chatBg:`rgba(246, 249, 254, 0.97)`,avatarShadow:`2px 2px 0 #141c2e`,mesBlockShadow:`0 1px 2px rgba(20, 28, 46, 0.08)`,dashFillHex:`#0088ff`,dashFillOpacity:`0.55`,blockquoteNestedBg:`rgba(0, 136, 255, 0.06)`,blockquoteNestedBorder:`#0088ff`,linkUnderlineColor:`rgba(0, 136, 255, 0.45)`,codeBg:`rgba(20, 28, 46, 0.06)`,codeBorder:`rgba(20, 28, 46, 0.18)`,preBg:`rgba(237, 243, 252, 0.9)`,preBorder:`rgba(20, 28, 46, 0.2)`,hljs:{comment:`#697a9c`,keyword:`#0088ff`,string:`#0e8f65`,number:`#ff3d7f`,title:`#005bb5`,type:`#6f42c1`,variable:`#141c2e`,deletion:`#e62e6b`},thBg:`rgba(0, 136, 255, 0.12)`,selectionBg:`rgba(0, 136, 255, 0.22)`,reasoningHeaderBg:`rgba(0, 136, 255, 0.11)`,reasoningBodyBg:`rgba(0, 136, 255, 0.05)`,sendFormBg:`rgba(237, 243, 252, 0.98)`,sendFormShadow:`0 -2px 0 rgba(20, 28, 46, 0.14)`,textareaBg:`#ffffff`,textareaBorder:`rgba(20, 28, 46, 0.24)`,textareaPlaceholder:`rgba(59, 75, 107, 0.45)`,qrBtnBg:`#ffffff`,nativeColors:{mainText:`rgba(20, 28, 46, 1)`,italicsText:`rgba(0, 136, 255, 1)`,underlineText:`rgba(255, 61, 127, 1)`,quoteText:`rgba(0, 107, 214, 1)`,blurTint:`rgba(237, 243, 252, 0.96)`,chatTint:`rgba(246, 249, 254, 0.97)`,userMesBlurTint:`rgba(237, 243, 252, 0.95)`,botMesBlurTint:`rgba(255, 255, 255, 0.95)`,border:`rgba(20, 28, 46, 0.22)`}})}var i4={id:`anime`,label:`动漫 Pop`,locked:!0,lockedReason:`该主题尚未完成，敬请期待`,inTopbarCycle:!1,icon:`fa-solid fa-bolt`,category:`pop`,surfaceStyle:`comic`,iconSet:`pop`,description:`高对比漫感分镜框线与硬边阴影风格（青空漫 / 霓虹漫），支持全站同步阅读页`,optionsTitle:`动漫 Pop 定制`,shelfLayout:{aspectRatio:`5 / 7`,radiusCard:`9px`,cardBorder:`2px solid var(--sh-line-strong)`,cardShadow:`3px 3px 0 var(--sh-line)`},variants:[{id:`cyan`,label:`青空漫`,swatch:`#f3f7fd`,defaultFx:`sparkles`,preview:{bg:`#f3f7fd`,card:`#ffffff`,accent:`#0088ff`,style:`flat`}},{id:`neon`,label:`霓虹漫`,swatch:`#151725`,defaultFx:`sparkles`,preview:{bg:`#151725`,card:`#1e2034`,accent:`#ff4f9a`,style:`flat`}}],fxPresets:[{id:`sparkles`,label:`星闪`},{id:`snow`,label:`流光`},{id:`none`,label:`关闭`}],defaultFx:`sparkles`,preview:{bg:`#f3f7fd`,card:`#ffffff`,accent:`#0088ff`,style:`flat`},capabilities:{shell:!0,reader:!0},shellCss:`themes/skins/anime/shell.css`,defaultOptions:{variant:`cyan`,fx:`sparkles`},normalizeOptions(e){return{variant:e?.variant===`neon`?`neon`:`cyan`,fx:e?.fx===`snow`||e?.fx===`none`?e.fx:`sparkles`}},controls:[],nativeThemeRev:`anime-1`,getLabel(e){return e?.variant===`neon`?`霓虹漫`:`青空漫`},getPreview(e){return e?.variant===`neon`?{bg:`#151725`,card:`#1e2034`,accent:`#ff4f9a`,style:`flat`}:{bg:`#f3f7fd`,card:`#ffffff`,accent:`#0088ff`,style:`flat`}},getBootBg(e){return e?.variant===`neon`?`#151725`:`#f6f9fe`},resolveTokens(e){return e?.variant===`neon`?{tone:`dark`,vars:t4,nativeOverrides:n4}:{tone:`light`,vars:E2,nativeOverrides:e4}},buildNativeTheme(e){return r4(e?.variant===`neon`?`neon`:`cyan`)}},a4=new Map,o4=new Set;function s4(e){if(!Array.isArray(e))return[];let t=[],n=new Set;for(let r of e){if(!r||typeof r!=`object`)continue;let e=String(r.id??``).trim();e&&/^[a-z0-9_-]+$/i.test(e)&&!n.has(e)&&(n.add(e),t.push({...r,id:e,label:String(r.label??e).trim()||e}))}return t}function c4(e){if(!Array.isArray(e))return[];let t=[],n=new Set;for(let r of e){if(typeof r==`string`){let e=r.trim();if(!e||n.has(e))continue;n.add(e),t.push({id:e,label:e});continue}if(!r||typeof r!=`object`)continue;let e=String(r.id??``).trim();e&&/^[a-z0-9_-]+$/i.test(e)&&!n.has(e)&&(n.add(e),t.push({id:e,label:String(r.label??e).trim()||e,hint:r.hint?String(r.hint):``}))}return t}function l4(e){if(!e||typeof e!=`object`)return null;let t=String(e.id??``).trim();if(!t||!/^[a-z0-9_-]+$/i.test(t))return null;let n=String(e.label??t).trim()||t,r={shell:!!e.capabilities?.shell,reader:!!e.capabilities?.reader,nativeSync:!!(e.capabilities?.nativeSync??e.capabilities?.reader)},i=s4(e.variants),a=c4(e.fxPresets),o=e.defaultOptions&&typeof e.defaultOptions==`object`?{...e.defaultOptions}:{};i.length>0&&!o.variant&&(o.variant=i[0].id);let s=typeof e.defaultFx==`string`&&e.defaultFx.trim()?e.defaultFx.trim():`none`;return a.length>0&&o.fx===void 0&&(o.fx=s),{...e,id:t,label:n,badge:String(e.badge??``).trim(),locked:!!e.locked,lockedReason:String(e.lockedReason??`该主题尚未完成，敬请期待`).trim()||`该主题尚未完成，敬请期待`,icon:String(e.icon??`fa-solid fa-palette`),description:String(e.description??``),category:String(e.category??`custom`),inTopbarCycle:!e.locked&&e.inTopbarCycle!==!1,surfaceStyle:String(e.surfaceStyle??`default`),iconSet:String(e.iconSet??`default`),variants:i,fxPresets:a,defaultFx:s,shelfLayout:e.shelfLayout&&typeof e.shelfLayout==`object`?{...e.shelfLayout}:null,preview:e.preview&&typeof e.preview==`object`?{...e.preview}:null,capabilities:r,defaultOptions:o,controls:Array.isArray(e.controls)?e.controls:[]}}function u4(){for(let e of[...o4])try{e()}catch{}}function d4(e,{replace:t=!0}={}){let n=l4(e);return n?!t&&a4.has(n.id)?!1:(a4.set(n.id,n),u4(),!0):(console.warn(`[BetterTavern UI] 无效的皮肤描述符，已忽略:`,e),!1)}function f4(e){return!e||e===`theme`||!a4.has(e)?!1:(a4.delete(e),u4(),!0)}function p4(){return[...a4.values()]}function m4(e,{includeLocked:t=!1}={}){let n=String(e??``),r=a4.get(n);return r&&(t||!r.locked)?r:a4.get(`theme`)??[...a4.values()].find(e=>!e.locked)??[...a4.values()][0]??null}function h4(){let e=new Set([`BetterTavern UI`]);for(let t of a4.values())if(t.capabilities?.reader&&(t.nativeThemeName&&e.add(t.nativeThemeName),Array.isArray(t.nativeThemeNames)))for(let n of t.nativeThemeNames)n&&e.add(String(n));return e}function g4(e){let t=String(e??``).trim();if(!t)return null;for(let e of a4.values())if(e.capabilities?.reader){if(typeof e.matchNativeThemeOptions==`function`){let n=e.matchNativeThemeOptions(t);if(n)return{skin:e,optionsPatch:n}}if(e.nativeThemeName===t||Array.isArray(e.nativeThemeNames)&&e.nativeThemeNames.includes(t))return{skin:e,optionsPatch:null}}return null}function _4(e,t=null){let n=e?.defaultOptions??{},r={...n};if(t&&typeof t==`object`&&!Array.isArray(t)){for(let[e,i]of Object.entries(t))if(Object.hasOwn(n,e)){let t=n[e];if(typeof t==`boolean`)r[e]=!!i;else if(typeof t==`number`){let t=Number(i);Number.isFinite(t)&&(r[e]=t)}else typeof t==`string`&&typeof i==`string`&&i.length>0&&(r[e]=i)}}return typeof e?.normalizeOptions==`function`?e.normalizeOptions(r,t):r}function v4(e,t={}){let n=Array.isArray(e?.variants)?e.variants:[];if(!n.length)return null;let r=String(t?.variant??e?.defaultOptions?.variant??n[0]?.id??``).trim();return n.find(e=>e.id===r)||n[0]||null}function y4(e,t={},n=null){let r=Array.isArray(e?.fxPresets)?e.fxPresets:[];if(!r.length)return`none`;let i=new Set(r.map(e=>e.id)),a=String(t?.fx??``).trim();if(a&&i.has(a))return a;let o=String(n?.defaultFx??``).trim();if(o&&i.has(o))return o;let s=String(e?.defaultFx??``).trim();return s&&i.has(s)?s:`none`}function b4(e,t={}){if(!e)return{options:{},variant:null,fxPreset:`none`,label:`跟随主题`,icon:`fa-solid fa-palette`,surfaceStyle:`default`,iconSet:`default`,shelfLayout:{},preview:{}};let n=_4(e,t),r=v4(e,n);return{options:n,variant:r,fxPreset:y4(e,n,r),label:typeof e.getLabel==`function`?e.getLabel(n,r):r?.label?`${e.label} · ${r.label}`:e.label,icon:typeof e.getIcon==`function`?e.getIcon(n,r):r?.icon||e.icon||`fa-solid fa-palette`,surfaceStyle:String(n.surfaceStyle||r?.surfaceStyle||e.surfaceStyle||`default`),iconSet:String(n.iconSet||r?.iconSet||e.iconSet||`default`),shelfLayout:{...e.shelfLayout||{},...r?.shelfLayout||{}},preview:{...e.preview||{},...r?.preview||{}}}}d4(ty),d4(yy),d4(y2),d4(i2),d4(T2),d4(i4);var x4=`input, textarea, select, [contenteditable="true"], .neo-range-slider, .st-col-resizer, .st-pc-frame, .st-phone-frame, .st-mob-chips, .st-ws-mob-tabs, .st-ws-mrail, .st-wi-mob-chips, .st-wi-hub-tools, .st-cbar-left, .st-d-tabs, .st-wi-ed-banner`,S4=`input, textarea, select, [contenteditable="true"], .neo-range-slider`;function C4(e,t){let n=u(e)?e:null;for(;n&&n!==t&&n!==document.body;){if(n.scrollWidth>n.clientWidth+2){let e=getComputedStyle(n).overflowX;if(e===`auto`||e===`scroll`)return!0}n=n.parentElement}return!1}function w4(e,{maxWidth:t=768,isOpen:n,canOpen:r=()=>!0,canClose:i=()=>!0,onOpen:a,onClose:o,extraExcludeSelector:s=``}={}){if(!e||typeof n!=`function`)return()=>{};let c=!1,l=``,d=!1,f=!1,p=0,m=0,h=0,g=0,_=0,v=0,y=s?`${x4}, ${s}`:x4,b=()=>{c=!1,l=``,f=!1},x=(a,o,s,f)=>{if(b(),window.innerWidth>t)return!1;let v=!!n();if(v?!i():!r())return!1;let x=u(o)?o:null;if(x){if(v){if(x.closest(S4))return!1}else if(x.closest(y)||C4(x,e))return!1}return c=!0,l=a,d=v,p=s,m=f,h=s,g=f,_=performance.now(),!0},S=(e,t)=>{h=e,g=t;let n=h-p,r=g-m;if(!f){let e=Math.abs(n),t=Math.abs(r);if(e<14&&t<14)return;if(t*1.35>=e||!d&&n<0||d&&n>0){b();return}f=!0}},C=()=>{if(!c||!f){b();return}let e=h-p,s=g-m,l=Math.max(1,performance.now()-_),u=Math.abs(e),v=Math.abs(s),y=u/l,x=d;b(),window.innerWidth>t||l>700||(x?e<0&&(u>=48||u>=32&&y>=.32)&&u>=v*1.35&&v<=72&&n()&&i()&&o?.():e>0&&(u>=56||u>=36&&y>=.36)&&u>=v*1.5&&v<=64&&!n()&&r()&&a?.())},ee=e=>{if(v=performance.now(),!e.touches||e.touches.length!==1){b();return}let t=e.touches[0];x(`touch`,e.target,t.clientX,t.clientY)},w=e=>{if(!c||l!==`touch`)return;if(!e.touches||e.touches.length!==1){b();return}let t=e.touches[0];S(t.clientX,t.clientY)},T=()=>{l===`touch`&&C()},te=e=>{e.button===0&&(performance.now()-v<700||(document.documentElement?.classList.contains(`__tt-touch-active`)||(navigator.maxTouchPoints||0)>1||window.matchMedia?.(`(pointer: coarse)`)?.matches)&&x(`mouse`,e.target,e.clientX,e.clientY))},ne=e=>{c&&l===`mouse`&&(e.buttons&1?S(e.clientX,e.clientY):C())},E=()=>{l===`mouse`&&C()};return e.addEventListener(`touchstart`,ee,{passive:!0}),e.addEventListener(`touchmove`,w,{passive:!0}),e.addEventListener(`touchend`,T,{passive:!0}),e.addEventListener(`touchcancel`,b,{passive:!0}),e.addEventListener(`mousedown`,te,{passive:!0}),window.addEventListener(`mousemove`,ne,{passive:!0}),window.addEventListener(`mouseup`,E,{passive:!0}),window.addEventListener(`blur`,b),()=>{b(),e.removeEventListener(`touchstart`,ee),e.removeEventListener(`touchmove`,w),e.removeEventListener(`touchend`,T),e.removeEventListener(`touchcancel`,b),e.removeEventListener(`mousedown`,te),window.removeEventListener(`mousemove`,ne),window.removeEventListener(`mouseup`,E),window.removeEventListener(`blur`,b)}}var T4=`st-shelf`,E4=`st-tag-manager`,e3=`st-batch-tag-modal`,t3=`st-batch-del-modal`,n3=`st-batch-lore-modal`,r3=150,i3=48,a3=5,o3=8,s3=6500,c3=32,l3=36,u3=12,d3=4,f3=600,p3=420,m3=8,h3=768,g3=`better-tavern-ui:mob-shelf-folded:v1`,_3=`better-tavern-ui:mob-chips-collapsed:v1`,v3=20,y3=24,b3=220,x3=[`#4f8cff`,`#34c38f`,`#f5a623`,`#ef6461`,`#a855f7`,`#ec4899`,`#06b6d4`,`#84cc16`,`#f97316`,`#64748b`],S3=[{id:`recent`,label:`最近聊天`},{id:`name_asc`,label:`A - Z`},{id:`name_desc`,label:`Z - A`},{id:`newest`,label:`最新创建`},{id:`oldest`,label:`最旧创建`},{id:`fav`,label:`收藏夹优先`},{id:`most_chats`,label:`最多聊天`},{id:`least_chats`,label:`最少聊天`},{id:`most_tokens`,label:`最多词符`},{id:`least_tokens`,label:`最少词符`},{id:`random`,label:`随机排序`},{id:`play`,label:`游玩时长`},{id:`words`,label:`聊天字数`}],G={mounted:!1,els:null,tagMgrEl:null,batchTagEl:null,batchDelEl:null,batchLoreEl:null,filter:`all`,onlyFav:!1,selectedFilterTags:new Set,tagFilterMode:`and`,query:``,sort:A().shelfSort||`recent`,randomRanks:new Map,openMenu:null,enteringRead:!1,cachedSnap:null,lastVisibleRows:[],lastVisibleAvatars:[],hasVisibleWorldSlot:!1,searchFilterTimer:0,resizeRafId:0,unsubUpdater:null,onWindowResizeHandler:null,onCacheClearedHandler:null,unbindSwipe:null,draggingCharAvatars:[],draggingTagIds:[],charSelectMode:!1,selectedCharAvatars:new Set,lastSelectedCharAvatar:null,suppressCardClickUntil:0,tagSelectMode:!1,selectedTagIds:new Set,lastSelectedTagId:null,tagBatchColorOpen:!1,suppressTagClickUntil:0,tagMgrOpen:!1,tagMgrQuery:``,tagMgrSelected:new Set,tagMgrColorId:null,batchTagOpen:!1,batchTagQuery:``,batchTagChanges:new Map,batchDelOpen:!1,batchDelBusy:!1,batchDelAvatars:[],batchDelWorlds:[],batchLoreOpen:!1,batchLoreBusy:!1,batchLoreScanning:!1,batchLoreScanSeq:0,batchLoreCancel:!1,batchLoreScope:`all`,batchLoreQuery:``,batchLoreRenderLimit:120,batchLoreIncludeDangling:!0,batchLoreItems:[],batchLoreBookCache:new Map,batchLoreSelected:new Set,batchLoreSkippedBound:0,batchLoreDanglingCount:0,batchLoreTotalScanned:0,batchLoreSourceAvatars:null,onSkinCycle:null,onOpenWorldInfo:null,onOpenBatchImport:null,onOpenNativeChars:null};function K(e,t){try{globalThis.toastr?.[e]?.(t)}catch{}}function C3(...e){console.log(`%c[BetterTavern UI / 书架]`,`color:#4f8cff`,...e)}function w3(){let e=m()?.characters;return Array.isArray(e)?e:[]}function T3(){let e=m()?.characterId;if(e==null||e===``)return-1;let t=Number(e);return Number.isFinite(t)?t:-1}function E3(){let e=m();if(!e)return;let t=T3(),n=t>=0?e.characters?.[t]:null;n?.avatar&&(oa(),Ci(),ui({avatar:n.avatar,name:n.name,chat:String(e.chatId??n.chat??``).replace(/\.jsonl$/i,``)}))}var e6=null;function t6(e=m()){return e?T3()>=0||e.groupId||document.getElementById(`chat`)?.getAttribute(`data-tt-chat-surface`)===`bounded`?!0:!document.querySelector(`#chat > .welcomePanel`)&&Array.isArray(e.chat)&&e.chat.length>0:!1}async function n6({alreadyCaptured:e=!1}={}){if(e6)return e6;let t=m();if(!t||(e||E3(),!t6(t)))return!0;let n=(async()=>{document.body.classList.add(`st-shelf-exiting`);try{try{let e=await a(()=>import(`/script.js`),[],import.meta.url);if(typeof e.closeCurrentChat==`function`)return await e.closeCurrentChat()!==!1}catch(e){C3(`调用 closeCurrentChat 失败，尝试兜底按钮:`,e)}let e=document.getElementById(`option_close_chat`);return e instanceof HTMLElement&&e.click(),!0}finally{document.body.classList.remove(`st-shelf-exiting`)}})();e6=n;try{return await n}finally{e6===n&&(e6=null)}}function r6(e){return window.innerWidth<=768?e.cardWidthMobile:e.cardWidthDesktop}function i6(e){G.els?.shelf?.classList.toggle(`is-side-open`,!!e)}var a6=new WeakMap;function o6(e){let t=Number(e?.date_added);if(Number.isFinite(t)&&t>0)return t;let n=e?.create_date;if(typeof n==`number`&&Number.isFinite(n))return n;if(typeof n==`string`&&n.trim()){let e=n.match(/(\d{4})-(\d{1,2})-(\d{1,2})\s*@(\d{1,2})h\s*(\d{1,2})m\s*(\d{1,2})s/);if(e)return new Date(Number(e[1]),Number(e[2])-1,Number(e[3]),Number(e[4]),Number(e[5]),Number(e[6])).getTime();let t=Date.parse(n);if(Number.isFinite(t))return t}return 0}function s6(e){let t=String(e.name??``),n=String(e?.data?.creator??e?.creator??``),r=String(e?.data?.extensions?.world??``),i=e?.date_added,a=e?.create_date,o=a6.get(e);if(o&&o.nameStr===t&&o.creator===n&&o.world===r&&o.dateAdded===i&&o.createDate===a)return o;let s={nameStr:t,creator:n,world:r,dateAdded:i,createDate:a,createTs:o6(e),baseHay:[t,n,r].filter(Boolean).join(`
`).toLowerCase()};return a6.set(e,s),s}function c6(){G.cachedSnap=null}function l6(e=m()){let t=Array.isArray(e?.characters)?e.characters:[],n=Array.isArray(e?.tags)?e.tags:[],r=e?.tagMap&&typeof e.tagMap==`object`?e.tagMap:null,i=y(e),a=new Map;for(let e=0;e<n.length;e++){let t=n[e];if(!t?.name||a.has(t.name))continue;let r=t.sort_order,i=r==null||r===``?999999:Number.isFinite(Number(r))?Number(r):999999;a.set(t.name,{id:t.id,name:t.name,color:t.color||``,count:0,sortOrder:i})}let o=[],s=new Map,c=0,l=0;for(let e=0;e<t.length;e++){let n=t[e];if(!n)continue;let u=String(n.avatar??``),d=v(n),f=Number(n.date_last_chat)||0;d&&(c+=1),f>0&&(l+=1);let p=s6(n),m=[],h=u&&r?r[u]:null,g=``;if(Array.isArray(h)&&h.length>0){let e=h.length>1?new Set:null;for(let t=0;t<h.length;t++){let n=h[t];if(e){if(e.has(n))continue;e.add(n)}let r=i.get(n);if(!r?.name)continue;let o={id:r.id,name:r.name,color:r.color||``};m.push(o),g+=g?`
${r.name}`:r.name;let s=a.get(r.name);s?(s.count+=1,!s.color&&r.color&&(s.color=r.color)):a.set(r.name,{id:r.id,name:r.name,color:r.color||``,count:1,sortOrder:999999})}}let _=g?p.baseHay?`${p.baseHay}
${g.toLowerCase()}`:g.toLowerCase():p.baseHay,y={ch:n,idx:e,avatar:u,nameStr:p.nameStr,creator:p.creator,world:p.world,hasWorld:!!p.world,fav:d,lastChatTs:f,createTs:p.createTs,chatSize:Number(n.chat_size)||0,dataSize:Number(n.data_size)||0,tags:m,stats:ea(u),searchHaystack:_};o.push(y),u&&s.set(u,y)}let u=[...a.values()].sort((e,t)=>e.sortOrder-t.sortOrder||t.count-e.count||_.compare(e.name,t.name)),d={charsRef:t,charsLen:t.length,tagsRef:n,tagsLen:n.length,totalCount:t.length,favCount:c,recentCount:l,items:o,byAvatar:s,tagById:i,tagList:u};return G.cachedSnap=d,d}function q(){let e=m(),t=e?.characters,n=e?.tags;return G.cachedSnap&&G.cachedSnap.charsRef===t&&G.cachedSnap.charsLen===(Array.isArray(t)?t.length:0)&&G.cachedSnap.tagsRef===n&&G.cachedSnap.tagsLen===(Array.isArray(n)?n.length:0)?G.cachedSnap:l6(e)}function u6(e){let t=String(e??``);return G.randomRanks.has(t)||G.randomRanks.set(t,Math.random()),G.randomRanks.get(t)}function d6(e,t){if(e.length<t.length)return!1;for(let n=0;n<t.length;n++){let r=t[n],i=!1;for(let t=0;t<e.length;t++)if(e[t].name===r){i=!0;break}if(!i)return!1}return!0}function f6(e,t){for(let n=0;n<t.length;n++){let r=t[n];for(let t=0;t<e.length;t++)if(e[t].name===r)return!0}return!1}function p6(e=q()){let t=G.query.trim().toLowerCase(),n=G.selectedFilterTags.size>0?[...G.selectedFilterTags]:null,r=G.tagFilterMode===`or`,i=G.onlyFav,a=G.filter===`recent`,o=e.items,s=[];for(let e=0;e<o.length;e++){let c=o[e];(!i||c.fav)&&(!a||c.lastChatTs>0)&&(!n||c.tags.length!==0&&(r?f6(c.tags,n):d6(c.tags,n)))&&(!t||c.searchHaystack.includes(t))&&s.push(c)}let c=(e,t)=>_.compare(e.nameStr,t.nameStr),l=(e,t)=>_.compare(t.nameStr,e.nameStr),u=(e,t)=>t.lastChatTs-e.lastChatTs,d=(e,t)=>t.createTs-e.createTs,f=(e,t)=>e.createTs-t.createTs,p=(e,t)=>t.chatSize-e.chatSize,m=(e,t)=>e.chatSize-t.chatSize,h=(e,t)=>t.dataSize-e.dataSize,g=(e,t)=>e.dataSize-t.dataSize,v=(e,t)=>(t.stats?.playSeconds||0)-(e.stats?.playSeconds||0),y=(e,t)=>(t.stats?.totalChars||0)-(e.stats?.totalChars||0);switch(G.sort){case`name_asc`:case`name`:s.sort(c);break;case`name_desc`:s.sort(l);break;case`newest`:case`added`:s.sort((e,t)=>d(e,t)||c(e,t));break;case`oldest`:s.sort((e,t)=>f(e,t)||c(e,t));break;case`fav`:s.sort((e,t)=>Number(t.fav)-Number(e.fav)||u(e,t)||c(e,t));break;case`most_chats`:s.sort((e,t)=>p(e,t)||c(e,t));break;case`least_chats`:s.sort((e,t)=>m(e,t)||c(e,t));break;case`most_tokens`:s.sort((e,t)=>h(e,t)||c(e,t));break;case`least_tokens`:s.sort((e,t)=>g(e,t)||c(e,t));break;case`random`:s.sort((e,t)=>u6(e.avatar)-u6(t.avatar));break;case`play`:s.sort((e,t)=>v(e,t)||u(e,t)||c(e,t));break;case`words`:s.sort((e,t)=>y(e,t)||u(e,t)||c(e,t));break;default:s.sort((e,t)=>u(e,t)||c(e,t))}return s}function m6(){let e=w3(),t=T3();if(t>=0&&e[t])return{idx:t,ch:e[t],chat:null};let n=di();if(!n?.avatar)return null;let r=e.findIndex(e=>e?.avatar===n.avatar);return r<0?null:{idx:r,ch:e[r],chat:n.chat||null}}function h6(){let e=G.els;if(!e)return;let t=m6();t?(e.resumeBtn.hidden=!1,e.resumeBtn.dataset.resumeIdx=String(t.idx),e.resumeBtn.dataset.resumeChat=t.chat??``,e.resumeImg.src=g(t.ch),e.resumeName.textContent=t.ch.name??`上次阅读`):e.resumeBtn.hidden=!0;let{skin:n,skinScope:r,skinOptions:i}=A(),a=m4(n),o=_4(a,i?.[a?.id]),s=typeof a?.getLabel==`function`?a.getLabel(o):a?.label||`跟随主题`,c=typeof a?.getIcon==`function`?a.getIcon(o):a?.icon||`fa-solid fa-palette`,l=a?.capabilities?.reader?r===`shell`?` · 仅书架`:` · 全部界面`:``;e.skinBtn.title=`当前外观：${s}${l}（点击切换）`,e.skinBtn.innerHTML=`<i class="${c}"></i>`,e.searchClear.hidden=!G.query}function g6(e=q()){let t=[];for(let n of[...G.selectedCharAvatars]){let r=e.byAvatar.get(n);r?.ch?t.push(r.ch):G.selectedCharAvatars.delete(n)}return t}function _6(){let e=Array.isArray(m()?.tags)?m().tags:[],t=new Set,n=[];for(let r of e)r?.id&&(t.add(r.id),G.selectedTagIds.has(r.id)&&n.push(r));for(let e of[...G.selectedTagIds])t.has(e)||G.selectedTagIds.delete(e);return n}function v6(e=q()){let t=G.els;if(!t)return;let n=e.totalCount,r=e.favCount,i=e.recentCount,a=e.tagList;_6(),t.shelf.classList.toggle(`is-tag-selecting`,G.tagSelectMode);let o=G.draggingCharAvatars.length,s=o>1?`+ 收藏 ${o} 张`:`+ 收藏`,l=o>1?`+ 添加 ${o} 张`:`+ 添加`,u=G.filter===`all`&&!G.onlyFav&&G.selectedFilterTags.size===0,d=`
        <div class="st-col-group">
            <button type="button" class="st-shelf-item${u?` is-active`:``}" data-filter="all">
                <span class="st-shelf-item-name">角色卡</span>
                <span class="st-shelf-item-count">${n}</span>
            </button>
            <button type="button" class="st-shelf-item${G.onlyFav?` is-active`:``}" data-filter="fav" data-drop-fav="1" title="仅看收藏">
                <i class="fa-solid fa-star st-shelf-item-ico is-star"></i>
                <span class="st-shelf-item-name">我的收藏</span>
                <span class="st-shelf-drop-badge">${s}</span>
                <span class="st-shelf-item-count">${r}</span>
            </button>
            <button type="button" class="st-shelf-item${G.filter===`recent`?` is-active`:``}" data-filter="recent">
                <i class="fa-regular fa-clock st-shelf-item-ico"></i>
                <span class="st-shelf-item-name">最近阅读</span>
                <span class="st-shelf-item-count">${i}</span>
            </button>
        </div>`;if(d+=`
        <div class="st-col-tags-zone">
            <div class="st-col-label-row">
                <span class="st-col-label">${G.tagSelectMode?`已选 ${G.selectedTagIds.size}`:`标签`}</span>
                <div class="st-col-tag-ops">
                    <button type="button" class="st-col-add st-col-select-btn${G.tagSelectMode?` is-active`:``}" data-act="toggle-tag-select" title="${G.tagSelectMode?`退出标签多选`:`多选标签`}">
                        <i class="fa-regular fa-square-check"></i><span>${G.tagSelectMode?`退出`:`多选`}</span>
                    </button>
                    <button type="button" class="st-col-add" data-act="create-tag" data-drop-create-tag="1" title="新建标签">
                        <i class="fa-solid fa-plus"></i><span>新建</span>
                    </button>
                    <button type="button" class="st-col-add st-col-manage" data-act="manage-tags" title="管理标签">
                        <i class="fa-solid fa-sliders"></i><span>管理</span>
                    </button>
                </div>
            </div>
            <div class="st-drag-tag-tip"><i class="fa-solid fa-tags"></i> ${o>1?`拖到下方标签，为 ${o} 张角色卡添加标签`:`拖到下方标签或「新建」添加标签`}</div>`,a.length>0){d+=`<div class="st-col-group">`;for(let e of a){let t=G.selectedFilterTags.has(e.name),n=G.tagSelectMode&&G.selectedTagIds.has(e.id);d+=`
                <div class="st-shelf-item st-shelf-tag-item${t?` is-active`:``}${n?` is-tag-selected`:``}" role="button" tabindex="0" draggable="true" data-tag="${c(e.name)}" data-tag-id="${c(e.id)}" data-drop-tag="${c(e.name)}" data-drop-tag-order="${c(e.id)}" title="${c(e.name)}">
                    <span class="st-sel-chk st-tag-sel-chk${n?` is-checked`:``}" aria-hidden="true">${n?`<i class="fa-solid fa-check"></i>`:``}</span>
                    <span class="st-tag-dot"${e.color?` style="background:${c(e.color)}"`:``}></span>
                    <span class="st-shelf-item-name">${c(e.name)}</span>
                    <span class="st-shelf-drop-badge">${l}</span>
                    <span class="st-shelf-item-count">${e.count}</span>
                    <button type="button" class="st-tag-quick-del" data-quick-del-tag="${c(e.id)}" title="删除标签「${c(e.name)}」">
                        <i class="fa-solid fa-trash-can"></i>
                    </button>
                </div>`}d+=`</div>`}else d+=`
            <button type="button" class="st-col-drop-empty" data-act="create-tag" data-drop-create-tag="1">
                <i class="fa-solid fa-plus"></i>
                <span>还没有标签，点击新建或拖入角色卡创建</span>
            </button>`;if(d+=`</div>`,t.sideScroll.innerHTML=d,t.mobChips){let e=[`<button type="button" class="st-mchip${u?` is-active`:``}" data-filter="all">全部 (${n})</button>`,`<button type="button" class="st-mchip${G.onlyFav?` is-active`:``}" data-filter="fav"><i class="fa-solid fa-star"></i> 收藏 (${r})</button>`,`<button type="button" class="st-mchip${G.filter===`recent`?` is-active`:``}" data-filter="recent">最近 (${i})</button>`,...a.slice(0,12).map(e=>`<button type="button" class="st-mchip${G.selectedFilterTags.has(e.name)?` is-active`:``}" data-tag="${c(e.name)}">${e.color?`<span class="st-tag-dot" style="background:${c(e.color)}"></span>`:``}${c(e.name)}</button>`)];t.mobChips.innerHTML=e.join(``)}y6(a),eb({relayoutVirtual:!0})}function y6(e=q().tagList){let t=G.els?.tagBatchBar;if(!t)return;let n=G.tagSelectMode||G.draggingTagIds.length>0;if(t.hidden=!n,!n)return;let r=G.selectedTagIds.size,i=e.length>0&&e.every(e=>G.selectedTagIds.has(e.id)),a=G.charSelectMode?G.selectedCharAvatars.size:0,o=G.tagBatchColorOpen&&r>0?`<div class="st-tbar-palette">
               ${x3.map(e=>`<button type="button" class="st-tbar-swatch" data-tbar-color="${e}" style="background:${e}" title="选择颜色"></button>`).join(``)}
               <button type="button" class="st-tbar-clear-color" data-tbar-color="">清除颜色</button>
           </div>`:``;t.innerHTML=`
        ${G.draggingTagIds.length>0?`<div class="st-drop-trash is-tag-trash" data-drop-delete-tags="1">
               <i class="fa-solid fa-trash-can"></i>
               <span>拖到此处删除 ${G.draggingTagIds.length} 个标签</span>
           </div>`:``}
        ${o}
        ${G.tagSelectMode?`<div class="st-tbar-top">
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
                       <button type="button" class="st-tbar-btn${G.tagBatchColorOpen?` is-active`:``}" data-tbar="color"${r===0?` disabled`:``} title="批量设置颜色">
                           <i class="fa-solid fa-palette"></i><span>改色</span>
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
                   </div>`:``}`}var J={active:!1,renderSeq:0,lastRenderedSeq:-1,lastStartIdx:0,lastEndIdx:0,lastFocusIdx:0,visStartIdx:0,visEndIdx:0,scrollDir:1,rows:[],totalRows:0,cols:1,rowStride:0,basePadTop:0,basePadBot:0,view:`cover`,lastAvatar:``,hasWorldSlot:!1,prefsSnap:null,layoutKey:``,strideCache:new Map,baseStyleCache:new Map,fastScrollIdleTimer:0,scrollRafId:0,lastScrollTop:0,lastScrollAt:0,isFastScrolling:!1,resizeObs:null,tpl:null,warmedUrls:new Set,warmupQueue:[],warmupActive:0,warmupIdleId:0,warmupUseRic:!1},Y={mode:`scroll`,isMobile:!1,trayHeight:0,pinnedExtra:0,scrollCollapsed:!1,scrollFloating:!1,scrollVisualRaf:0,lastScrollTop:0,scrollDir:0,scrollAccum:0,suppressScrollUntil:0,chipsCollapsed:!1,buttonFolded:!1,buttonAnimTimer:0,buttonAnimRaf:0,trayResizeObs:null,pinnedResizeObs:null};function b6(){J.active&&!G.resizeRafId&&(G.resizeRafId=requestAnimationFrame(()=>{G.resizeRafId=0,G.els&&Z()&&J.active&&(J.prefsSnap={...A()},yb({forceFull:!1}))}))}function x6(){Y.scrollVisualRaf&&(cancelAnimationFrame(Y.scrollVisualRaf),Y.scrollVisualRaf=0)}function S6(){window.clearTimeout(Y.buttonAnimTimer),Y.buttonAnimTimer=0,Y.buttonAnimRaf&&(cancelAnimationFrame(Y.buttonAnimRaf),Y.buttonAnimRaf=0),G.els?.mobTray?.classList.remove(`is-mob-tray-animating`)}function C6(){let e=G.els?.mobFoldBtn;if(!e)return;let t=Y.mode===`button`&&Y.buttonFolded;e.classList.toggle(`is-folded`,t),e.setAttribute(`aria-expanded`,t?`false`:`true`),e.title=t?`展开工具栏`:`收起工具栏`}function w6(){let e=G.els;if(!e?.mobChipsBar)return;let t=!!Y.chipsCollapsed;e.mobChipsBar.classList.toggle(`is-chips-collapsed`,t),e.mobChipsToggle&&(e.mobChipsToggle.setAttribute(`aria-expanded`,t?`false`:`true`),e.mobChipsToggle.title=`收起标签栏`),e.mobChipsTab&&(e.mobChipsTab.hidden=!t,e.mobChipsTab.setAttribute(`aria-expanded`,`false`))}function T6(e,{persist:t=!0,relayoutVirtual:n=!0}={}){let r=!!e;Y.chipsCollapsed=r,t&&function(e){try{localStorage.setItem(_3,e?`1`:`0`)}catch{}}(r),w6(),Y.isMobile&&Y.mode===`scroll`?(Y.suppressScrollUntil=performance.now()+260,Y.scrollDir=0,Y.scrollAccum=0,r||(Y.scrollCollapsed=!1),Y.lastScrollTop=Math.max(0,G.els?.mainScroll?.scrollTop||0),eb({relayoutVirtual:n}),E6()):n&&J.active&&b6()}function E6(){let e=G.els;if(!e?.mobTray||!e?.shelf)return;if(!Y.isMobile||Y.mode!==`scroll`){e.mobTray.classList.remove(`is-mob-tray-collapsed`,`is-mob-tray-floating`),e.mainHeading?.classList.remove(`has-mob-tray-floating`),Y.isMobile&&Y.mode===`button`&&Y.buttonFolded||e.mainHeading?.classList.remove(`has-mob-tray-scrolled`);return}let t=Y.scrollCollapsed,n=!t&&Y.scrollFloating;e.mobTray.classList.toggle(`is-mob-tray-collapsed`,t),e.mobTray.classList.toggle(`is-mob-tray-floating`,n),e.mainHeading?.classList.toggle(`has-mob-tray-scrolled`,t),e.mainHeading?.classList.toggle(`has-mob-tray-floating`,n)}function eb({relayoutVirtual:e=!0}={}){let t=G.els;if(!t?.shelf||!t?.mobTray||!Z()||!Y.isMobile||Y.mode!==`scroll`)return;let n=Math.round(t.mobTrayInner?.offsetHeight||t.mobTray.offsetHeight||0),r=(t.mainHead?.offsetTop||0)+(t.mainHead?.offsetHeight||0),i=t.mainScroll?Math.max(0,Math.round(t.mainScroll.offsetTop-r)):0,a=!1;if(n>0&&Math.abs(n-Y.trayHeight)>=1&&(Y.trayHeight=n,t.shelf.style.setProperty(`--st-mob-tray-h`,`${n}px`),a=!0),Math.abs(i-Y.pinnedExtra)>=1&&(Y.pinnedExtra=i,t.shelf.style.setProperty(`--st-mob-pinned-extra`,`${i}px`)),a){let n=Math.max(0,t.mainScroll?.scrollTop||0);Y.suppressScrollUntil=Math.max(Y.suppressScrollUntil,performance.now()+260),Y.lastScrollTop=n,Y.scrollDir=0,Y.scrollAccum=0,n<=8&&(Y.scrollCollapsed=!1,Y.scrollFloating=!1),E6(),e&&J.active&&b6()}}function tb(){x6(),Y.scrollCollapsed=!1,Y.scrollFloating=!1,Y.scrollDir=0,Y.scrollAccum=0,Y.lastScrollTop=Math.max(0,G.els?.mainScroll?.scrollTop||0),Y.isMobile&&Y.mode===`scroll`&&E6()}function nb(){if(!Y.isMobile||Y.mode!==`scroll`)return;let e=Math.max(0,G.els?.mainScroll?.scrollTop||0);Y.lastScrollTop=e,Y.scrollAccum=0,e<=8&&(Y.scrollCollapsed=!1,Y.scrollFloating=!1,E6())}function rb(e,{animate:t=!0,persist:n=!0}={}){let r=G.els,i=!!e;i&&G.openMenu!==null&&s5(null),Y.buttonFolded=i,n&&function(e){try{localStorage.setItem(g3,e?`1`:`0`)}catch{}}(i),C6(),r?.mobTray&&(!Y.isMobile||Y.mode!==`button`?(S6(),r.mobTray.classList.remove(`is-mob-tray-folded`)):!t||window.matchMedia?.(`(prefers-reduced-motion: reduce)`)?.matches||!Z()?(S6(),r.mobTray.classList.toggle(`is-mob-tray-folded`,i),r.mainHeading?.classList.toggle(`has-mob-tray-scrolled`,i),J.active&&b6()):(S6(),r.mobTray.classList.add(`is-mob-tray-animating`),r.mobTray.offsetHeight,Y.buttonAnimRaf=requestAnimationFrame(()=>{Y.buttonAnimRaf=0,G.els?.mobTray&&(G.els.mobTray.classList.toggle(`is-mob-tray-folded`,i),G.els.mainHeading?.classList.toggle(`has-mob-tray-scrolled`,i))}),Y.buttonAnimTimer=window.setTimeout(()=>{Y.buttonAnimTimer=0,G.els?.mobTray?.classList.remove(`is-mob-tray-animating`),J.active&&b6()},b3)))}function ib({resetFold:e=!1,relayoutVirtual:t=!0}={}){var n;let r=G.els;if(!r?.shelf||!r?.mobTray)return;let i=window.innerWidth<=h3,a=(n=A().shelfMobToolbarMode,wt.has(n)?n:`scroll`),o=Y.mode!==a||Y.isMobile!==i;Y.isMobile=i,Y.mode=a,r.shelf.dataset.mobToolbarMode=a,w6(),(o||e)&&(x6(),S6()),!i||a===`fixed`?(Y.scrollCollapsed=!1,Y.scrollFloating=!1,Y.trayHeight=0,Y.pinnedExtra=0,Y.scrollDir=0,Y.scrollAccum=0,Y.lastScrollTop=Math.max(0,r.mainScroll?.scrollTop||0),r.mobTray.classList.remove(`is-mob-tray-collapsed`,`is-mob-tray-floating`,`is-mob-tray-folded`,`is-mob-tray-animating`),r.mainHeading?.classList.remove(`has-mob-tray-scrolled`,`has-mob-tray-floating`),r.shelf.style.removeProperty(`--st-mob-tray-h`),r.shelf.style.removeProperty(`--st-mob-pinned-extra`),C6(),t&&o&&J.active&&b6()):a===`button`?(Y.scrollCollapsed=!1,Y.scrollFloating=!1,Y.trayHeight=0,Y.pinnedExtra=0,Y.scrollDir=0,Y.scrollAccum=0,r.mobTray.classList.remove(`is-mob-tray-collapsed`,`is-mob-tray-floating`),r.shelf.style.removeProperty(`--st-mob-tray-h`),r.shelf.style.removeProperty(`--st-mob-pinned-extra`),rb(Y.buttonFolded,{animate:!1,persist:!1}),t&&o&&J.active&&b6()):(r.mobTray.classList.remove(`is-mob-tray-folded`,`is-mob-tray-animating`),C6(),(e||o)&&(Y.scrollCollapsed=!1,Y.scrollFloating=!1,Y.scrollDir=0,Y.scrollAccum=0),Y.lastScrollTop=Math.max(0,r.mainScroll?.scrollTop||0),eb({relayoutVirtual:t}),E6(),Z()&&Y.trayHeight<=0&&requestAnimationFrame(()=>{G.mounted&&Z()&&(eb({relayoutVirtual:!0}),E6())}))}function ab(e){let t=G.els?.mainScroll;if(!t||!Y.isMobile||Y.mode!==`scroll`)return;let n=Math.max(0,e);if(performance.now()<Y.suppressScrollUntil){Y.lastScrollTop=n,Y.scrollDir=0,Y.scrollAccum=0;return}let r=n-Y.lastScrollTop;if(Y.lastScrollTop=n,Math.abs(r)<.5||Y.trayHeight<=0&&(eb({relayoutVirtual:!1}),Y.trayHeight<=0))return;let i=Y.scrollCollapsed,a=Y.scrollFloating;if(n<=8)Y.scrollDir=0,Y.scrollAccum=0,a=i=!1;else{let e=r>0?1:-1;if(e!==Y.scrollDir&&(Y.scrollDir=e,Y.scrollAccum=0),Y.scrollAccum+=Math.abs(r),e>0){G.openMenu!==null&&s5(null);let e=Math.max(24,Y.trayHeight*.45);!i&&n>=e&&Y.scrollAccum>=v3&&(i=!0,a=!1,Y.scrollAccum=0)}else!(t.scrollHeight-t.clientHeight-n<=6)&&i&&Y.scrollAccum>=y3&&(i=!1,a=n>12,Y.scrollAccum=0);i||(a=n>12)}(i!==Y.scrollCollapsed||a!==Y.scrollFloating)&&(Y.scrollCollapsed=i,Y.scrollFloating=a,Y.scrollVisualRaf||(Y.scrollVisualRaf=requestAnimationFrame(()=>{Y.scrollVisualRaf=0,E6()})))}function ob(){let e=G.els?.grid;e&&(e.style.paddingTop=``,e.style.paddingBottom=``)}function sb(){J.warmupQueue.length=0,J.warmupIdleId&&(J.warmupUseRic&&typeof window.cancelIdleCallback==`function`?window.cancelIdleCallback(J.warmupIdleId):window.clearTimeout(J.warmupIdleId),J.warmupIdleId=0)}function cb(e){if(!e||J.warmedUrls.has(e))return!1;if(J.warmedUrls.size>=f3){let e=J.warmedUrls.values().next().value;e!==void 0&&J.warmedUrls.delete(e)}return J.warmedUrls.add(e),!0}function lb(){if(G.mounted&&Z()&&J.active&&!J.isFastScrolling)for(;J.warmupActive<d3&&J.warmupQueue.length>0;){let e=J.warmupQueue.shift();if(!e||e.seq!==J.renderSeq||Math.abs(e.idx-J.lastFocusIdx)>160||!cb(e.url))continue;J.warmupActive+=1;let t=new Image;t.decoding=`async`;let n=!1,r=()=>{n||(n=!0,window.clearTimeout(i),J.warmupActive=Math.max(0,J.warmupActive-1),J.warmupQueue.length>0&&G.mounted&&Z()&&!J.isFastScrolling&&lb())},i=window.setTimeout(r,8e3);t.onload=()=>{typeof t.decode==`function`?t.decode().catch(()=>{}).finally(r):r()},t.onerror=r,t.src=e.url}}function ub(e,t,n){if(sb(),!J.active||J.isFastScrolling||!Z()||e.length<=n-t)return;let r=J.scrollDir>=0?1:-1,i=J.renderSeq,a=l3,o=u3,s=[],c=t=>{let n=e[t],r=n?g(n.ch):``;r&&!J.warmedUrls.has(r)&&s.push({url:r,idx:t,seq:i})};if(r>=0){let r=Math.min(e.length,n+a);for(let e=n;e<r;e++)c(e);let i=Math.max(0,t-o);for(let e=t-1;e>=i;e--)c(e)}else{let r=Math.max(0,t-a);for(let e=t-1;e>=r;e--)c(e);let i=Math.min(e.length,n+o);for(let e=n;e<i;e++)c(e)}s.length!==0&&(J.warmupQueue=s,typeof window.requestIdleCallback==`function`?(J.warmupUseRic=!0,J.warmupIdleId=window.requestIdleCallback(()=>{J.warmupIdleId=0,lb()},{timeout:60})):(J.warmupUseRic=!1,J.warmupIdleId=window.setTimeout(()=>{J.warmupIdleId=0,lb()},12)))}function db(e,t=!1){let n=e.dataset.src;n&&(t&&`fetchPriority`in e&&(e.fetchPriority=`high`),e.src=n,e.removeAttribute(`data-src`),e.removeAttribute(`data-prio`),cb(n))}function fb(){window.clearTimeout(J.fastScrollIdleTimer),J.fastScrollIdleTimer=0,J.isFastScrolling=!1,document.body?.classList.remove(`st-vgrid-scrolling`);let e=G.els?.grid;if(!e)return;let t=e.querySelectorAll(`img.st-book-img[data-src][data-prio="high"]`);for(let e=0;e<t.length;e++)db(t[e],!0);let n=e.querySelectorAll(`img.st-book-img[data-src]`);for(let e=0;e<n.length;e++)db(n[e],!1);J.active&&J.rows.length>0&&ub(J.rows,J.lastStartIdx,J.lastEndIdx)}function pb(e,{deferImg:t=!1,highPriority:n=!1}={}){let r=c(e);return t?`<img class="st-book-img" data-src="${r}"${n?` data-prio="high"`:``} alt="" decoding="async" draggable="false">`:(e&&cb(e),`<img class="st-book-img" src="${r}"${n?` fetchpriority="high"`:``} alt="" decoding="async" draggable="false">`)}function mb(e,t,n,r,i,{deferImg:a=!1,hasWorldSlot:o=!1,highStart:s=-1,highEnd:c=-1}={}){let l=``;if(i.view===`list`)for(let i=t;i<n;i++){let t=i>=s&&i<c;l+=Cb(e[i],r,{deferImg:a,highPriority:t})}else if(i.view===`grid`)for(let i=t;i<n;i++){let t=i>=s&&i<c;l+=Sb(e[i],r,{deferImg:a,highPriority:t})}else for(let u=t;u<n;u++){let t=u>=s&&u<c;l+=xb(e[u],r,i,{deferImg:a,hasWorldSlot:o,highPriority:t})}return l}function hb(e){return J.tpl||(J.tpl=document.createElement(`template`)),J.tpl.innerHTML=e,J.tpl.content}function gb(e,t){let n=`${t}|${+(window.innerWidth<=768)}`;if(J.baseStyleCache.has(n))return J.baseStyleCache.get(n);let r=e.style.paddingTop,i=e.style.paddingBottom;e.style.paddingTop=``,e.style.paddingBottom=``;let a=getComputedStyle(e),o={basePadTop:Number.parseFloat(a.paddingTop)||0,basePadBot:Number.parseFloat(a.paddingBottom)||0,padLeft:Number.parseFloat(a.paddingLeft)||0,padRight:Number.parseFloat(a.paddingRight)||0,rowGap:Number.parseFloat(a.rowGap)||0,colGap:Number.parseFloat(a.columnGap)||0};return e.style.paddingTop=r,e.style.paddingBottom=i,J.baseStyleCache.set(n,o),o}function _b(e,t,n,r){let i=G.els,a=i.grid,o=i.mainScroll,s=gb(a,e),c=window.innerWidth<=768,l=a.clientWidth||o.clientWidth||Math.max(320,window.innerWidth-(c?0:280)),u=Math.max(160,l-s.padLeft-s.padRight),d=Math.max(240,o.clientHeight||window.innerHeight||640),f=1,p=u;if(e===`grid`)f=c?1:Math.max(1,Math.floor((u+s.colGap)/(300+s.colGap))),p=(u-s.colGap*(f-1))/f;else if(e===`cover`){let e=Math.max(64,r6(t));f=Math.max(1,Math.floor((u+s.colGap)/(e+s.colGap))),p=(u-s.colGap*(f-1))/f}else p=Math.min(1020,u);let m=Math.ceil(n.length/f),h=String(t.skinOptions?.[t.skin]?.variant||``),g=`${e}|${c?`m`:`d`}|${f}|${Math.round(p*2)}|${+!!r}|${+!!t.showTime}|${+!!t.showBadge}|${t.skin}|${h}|${t.skinScope}`,_=J.strideCache.get(g),v=_||0;return v||(v=e===`list`?78+s.rowGap:e===`grid`?118+s.rowGap:Math.round(p*7/5)+7+20+(r?26:0)+s.rowGap),{...s,viewportH:d,cols:f,colW:p,totalRows:m,layoutKey:g,rowStride:Math.max(40,v),hasMeasuredStride:!!_}}function vb(e,t,n){let r=e.children;if(!r||r.length===0)return 0;if(r.length>t){let e=r[t].offsetTop-r[0].offsetTop;if(Number.isFinite(e)&&e>20)return e}let i=r[0].getBoundingClientRect();return Number.isFinite(i.height)&&i.height>20?i.height+n:0}function yb({forceFull:e=!1}={}){if(!J.active||!G.els)return;let{grid:t,mainScroll:n}=G.els,r=J.rows;if(r.length===0)return;let i=J.prefsSnap||A(),a=_b(i.view,i,r,J.hasWorldSlot),o=J.cols,s=t.offsetTop||0,c=a.layoutKey!==J.layoutKey,l=!1;if(c&&!e&&J.lastRenderedSeq===J.renderSeq&&o!==a.cols&&n.scrollTop>0){let e=Math.min(r.length-1,J.lastStartIdx+o),t=Math.floor(e/a.cols);n.scrollTop=Math.max(0,s+a.basePadTop+t*a.rowStride),Y.lastScrollTop=Math.max(0,n.scrollTop),l=!0}J.cols=a.cols,J.totalRows=a.totalRows,J.basePadTop=a.basePadTop,J.basePadBot=a.basePadBot,J.rowStride=a.rowStride,J.layoutKey=a.layoutKey;let u=n.scrollTop,d=Math.max(0,u-s-a.basePadTop),f=Math.floor(d/a.rowStride),p=Math.max(1,Math.ceil(a.viewportH/a.rowStride)),m=Math.min(a.totalRows,f+p),h=J.scrollDir<0?o3:a3,g=J.scrollDir>=0?o3:a3,_=Math.max(0,Math.min(a.totalRows-1,f-h)),v=Math.max(_+1,Math.min(a.totalRows,m+g)),y=_*a.cols,b=Math.min(r.length,v*a.cols),x=Math.min(r.length,f*a.cols),S=Math.min(r.length,m*a.cols);J.visStartIdx=x,J.visEndIdx=S,J.lastFocusIdx=Math.floor((x+S)/2);let C=!e&&!c&&J.lastRenderedSeq===J.renderSeq&&y<J.lastEndIdx&&b>J.lastStartIdx;if(C&&y===J.lastStartIdx&&b===J.lastEndIdx)return;let ee=a.basePadTop+_*a.rowStride,w=a.basePadBot+Math.max(0,a.totalRows-v)*a.rowStride;if(C){let e=J.lastStartIdx,n=J.lastEndIdx,a=Math.max(e,y),o=Math.min(n,b);for(let n=e;n<a;n++)t.firstElementChild?.remove();for(let e=o;e<n;e++)t.lastElementChild?.remove();if(y<a){let e=mb(r,y,a,J.lastAvatar,i,{deferImg:J.isFastScrolling,hasWorldSlot:J.hasWorldSlot,highStart:x,highEnd:S});t.prepend(hb(e))}if(o<b){let e=mb(r,o,b,J.lastAvatar,i,{deferImg:J.isFastScrolling,hasWorldSlot:J.hasWorldSlot,highStart:x,highEnd:S});t.append(hb(e))}}else t.innerHTML=mb(r,y,b,J.lastAvatar,i,{deferImg:J.isFastScrolling,hasWorldSlot:J.hasWorldSlot,highStart:x,highEnd:S});if(t.style.paddingTop=`${ee}px`,t.style.paddingBottom=`${w}px`,J.lastRenderedSeq=J.renderSeq,J.lastStartIdx=y,J.lastEndIdx=b,!a.hasMeasuredStride&&t.children.length>0){let e=vb(t,a.cols,a.rowGap);e>20&&(J.strideCache.set(a.layoutKey,e),J.rowStride=e,Math.abs(e-a.rowStride)>=.5&&(t.style.paddingTop=`${a.basePadTop+_*e}px`,t.style.paddingBottom=`${a.basePadBot+Math.max(0,a.totalRows-v)*e}px`))}l&&nb(),ub(r,y,b)}function bb(){let e=G.els?.mainScroll;if(!e)return;let t=e.scrollTop;if(ab(t),!J.active)return;let n=performance.now(),r=t-J.lastScrollTop,i=Math.max(1,n-J.lastScrollAt),a=i<250?Math.abs(r)/i*1e3:0;Math.abs(r)>=2&&(J.scrollDir=r>0?1:-1),J.lastScrollTop=t,J.lastScrollAt=n,a>s3?(J.isFastScrolling=!0,A().fxLevel===`dynamic`&&document.body?.classList.add(`st-vgrid-scrolling`),sb(),window.clearTimeout(J.fastScrollIdleTimer),J.fastScrollIdleTimer=window.setTimeout(fb,c3)):J.isFastScrolling&&(a<=2400?fb():(window.clearTimeout(J.fastScrollIdleTimer),J.fastScrollIdleTimer=window.setTimeout(fb,c3))),yb({forceFull:!1})}function xb({ch:e,idx:t,tags:n,stats:r},i,a,{deferImg:o=!1,hasWorldSlot:s=!1,highPriority:l=!1}={}){let u=e.name??`未命名`,d=v(e),f=p(e.date_last_chat)||`未开始`,m=e?.data?.extensions?.world??``,h=e.avatar&&e.avatar===i,_=a.showBadge&&n.length>0?`<span class="st-book-tags">${n.slice(0,2).map(e=>`<span class="st-book-tag">${e.color?`<i class="st-book-tag-dot" style="background:${c(e.color)}"></i>`:``}${c(e.name)}</span>`).join(``)}</span>`:``,y=ta(r?.totalChars),b=na(r?.playSeconds),x=y||b,S=r?.totalChars>0?` · 角色 ${r.charPct}% / 用户 ${r.userPct}%`:``,C=G.charSelectMode&&!!e.avatar&&G.selectedCharAvatars.has(e.avatar);return`
        <article class="st-book-card${h?` is-last`:``}${C?` is-selected`:``}" data-idx="${t}" data-avatar="${c(e.avatar??``)}" draggable="true">
            <div class="st-book" role="button" tabindex="0" data-act="card" title="${c(u)}">
                <span class="st-sel-chk st-card-sel-chk${C?` is-checked`:``}" aria-hidden="true">${C?`<i class="fa-solid fa-check"></i>`:``}</span>
                <span class="st-book-fallback">${c(String(u).slice(0,1))}</span>
                ${pb(g(e),{deferImg:o,highPriority:l})}
                <span class="st-book-scrim" aria-hidden="true"></span>
                ${d?`<span class="st-book-fav" title="已收藏"><i class="fa-solid fa-star"></i></span>`:``}
                <div class="st-book-quick">
                    <button type="button" class="st-qbtn" data-act="detail" title="查看角色详情、存档与统计">
                        <i class="fa-solid fa-circle-info"></i>
                    </button>
                </div>
                <div class="st-book-overlay">
                    <div class="st-book-title">${c(u)}</div>
                    ${_}
                </div>
            </div>
            <div class="st-book-foot">
                <div class="st-book-foot-row">
                    ${a.showTime?`<span class="st-bf-time" title="最近聊天时间">${c(f)}</span>`:`<span></span>`}
                    ${x?`<button type="button" class="st-bf-stat" data-act="chats" title="查看统计与存档${c(S)}">${c(x)}</button>`:`<button type="button" class="st-bf-stat is-muted" data-act="chats" title="查看历史存档与分支">存档</button>`}
                </div>
                ${m?`<button type="button" class="st-bf-world" data-act="open-world" data-world="${c(m)}" title="点击打开绑定世界书：${c(m)}">
                               <i class="fa-solid fa-book-atlas"></i>
                               <span>${c(m)}</span>
                           </button>`:s?`<span class="st-bf-world is-placeholder" aria-hidden="true"><i class="fa-solid fa-book-atlas"></i><span>&nbsp;</span></span>`:``}
            </div>
        </article>`}function Sb({ch:e,idx:t,tags:n,stats:r},i,{deferImg:a=!1,highPriority:o=!1}={}){let s=e.name??`未命名`,l=e?.data?.creator??e?.creator??``,u=e?.data?.extensions?.world??``,d=[p(e.date_last_chat)||`未开始`,ta(r?.totalChars),na(r?.playSeconds)].filter(Boolean).join(` · `),f=n.slice(0,3).map(e=>`<span class="st-chip">${c(e.name)}</span>`).join(``),m=G.charSelectMode&&!!e.avatar&&G.selectedCharAvatars.has(e.avatar);return`
        <div class="st-gcard${e.avatar===i?` is-current`:``}${m?` is-selected`:``}" role="button" tabindex="0" data-idx="${t}" data-avatar="${c(e.avatar??``)}" data-act="card" draggable="true">
            <span class="st-sel-chk st-gcard-sel-chk${m?` is-checked`:``}" aria-hidden="true">${m?`<i class="fa-solid fa-check"></i>`:``}</span>
            <span class="st-gcard-thumb">
                <span class="st-book-fallback is-mini">${c(String(s).slice(0,1))}</span>
                ${pb(g(e),{deferImg:a,highPriority:o})}
            </span>
            <span class="st-gcard-body">
                <span class="st-gcard-head">
                    <span class="st-gcard-name">${c(s)}</span>
                    ${v(e)?`<i class="fa-solid fa-star st-inline-star" title="已收藏"></i>`:``}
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
        </div>`}function Cb({ch:e,idx:t,tags:n,stats:r},i,{deferImg:a=!1,highPriority:o=!1}={}){let s=e.name??`未命名`,l=e?.data?.creator??e?.creator??``,u=e?.data?.extensions?.world??``,d=p(e.date_last_chat)||`未开始`,f=ta(r?.totalChars),m=na(r?.playSeconds),h=n.slice(0,3).map(e=>`<span class="st-chip">${c(e.name)}</span>`).join(``),_=[l,d,f,m].filter(Boolean).join(` · `),y=G.charSelectMode&&!!e.avatar&&G.selectedCharAvatars.has(e.avatar);return`
        <div class="st-row${e.avatar===i?` is-current`:``}${y?` is-selected`:``}" data-idx="${t}" data-avatar="${c(e.avatar??``)}" data-act="card" draggable="true">
            <span class="st-sel-chk st-row-sel-chk${y?` is-checked`:``}" aria-hidden="true">${y?`<i class="fa-solid fa-check"></i>`:``}</span>
            <span class="st-row-cover">
                <span class="st-book-fallback is-mini">${c(String(s).slice(0,1))}</span>
                ${pb(g(e),{deferImg:a,highPriority:o})}
            </span>
            <span class="st-row-main">
                <span class="st-row-title">
                    <span class="st-row-name">${c(s)}</span>
                    ${v(e)?`<i class="fa-solid fa-star st-inline-star"></i>`:``}
                    ${h}
                    ${u?`<button type="button" class="st-row-world" data-act="open-world" data-world="${c(u)}" title="打开绑定世界书：${c(u)}">
                                   <i class="fa-solid fa-book-atlas"></i>
                                   <span>${c(u)}</span>
                               </button>`:``}
                </span>
                <span class="st-row-meta">${c(_)}</span>
            </span>
            <span class="st-row-actions">
                <button type="button" class="st-btn st-btn-ghost" data-act="chats">存档/统计</button>
                <button type="button" class="st-btn st-btn-primary" data-act="open">阅读</button>
            </span>
        </div>`}function wb(){let e=G.els?.activeTagsBar;if(!e)return;let t=[...G.selectedFilterTags],n=t.length>0;if(e.hidden=!n,!n){e.innerHTML=``,eb({relayoutVirtual:!1});return}let r=m(),i=new Map;for(let e of r?.tags??[])e?.name&&e.color&&i.set(e.name,e.color);let a=(G.onlyFav?`<span class="st-atag-pill is-fav">
               <i class="fa-solid fa-star" style="color:#f5b73b"></i>
               <span>仅收藏</span>
               <button type="button" class="st-atag-rm" data-atag-rm-fav="1" title="取消仅看收藏" aria-label="取消仅看收藏">
                   <i class="fa-solid fa-xmark"></i>
               </button>
           </span>`:``)+t.map(e=>{let t=i.get(e)||``;return`
                <span class="st-atag-pill">
                    ${t?`<span class="st-tag-dot" style="background:${c(t)}"></span>`:``}
                    <span>${c(e)}</span>
                    <button type="button" class="st-atag-rm" data-atag-rm="${c(e)}" title="移除标签筛选「${c(e)}」" aria-label="移除 ${c(e)}">
                        <i class="fa-solid fa-xmark"></i>
                    </button>
                </span>`}).join(``),o=t.length>=2?`<div class="st-atag-mode" role="group" aria-label="多标签匹配模式">
                   <button type="button" class="st-atag-mbtn${G.tagFilterMode===`or`?``:` is-active`}" data-atag-mode="and" title="须同时包含所有已选标签">全部匹配</button>
                   <button type="button" class="st-atag-mbtn${G.tagFilterMode===`or`?` is-active`:``}" data-atag-mode="or" title="包含任意一个已选标签即可">任一匹配</button>
               </div>`:``;e.innerHTML=`
        <span class="st-atag-lab"><i class="fa-solid fa-filter"></i> ${G.onlyFav?`组合筛选`:`已选标签`}</span>
        <div class="st-atag-pills">${a}</div>
        ${o}
        <button type="button" class="st-atag-clear" data-atag-clear="1">清空筛选</button>`,eb({relayoutVirtual:!1})}function Tb(e=q(),{resetScroll:t=!1}={}){let n=G.els;if(!n)return;let r=A(),i=p6(e);G.lastVisibleRows=i,G.lastVisibleAvatars=i.map(e=>e.avatar).filter(Boolean),G.hasVisibleWorldSlot=i.some(e=>e.hasWorld);let a=e.totalCount,o=m6()?.ch?.avatar??``,s=[...G.selectedFilterTags],c=s.length===0?``:s.length===1?s[0]:`多标签筛选 (${s.length})`;if(G.onlyFav&&c?n.title.textContent=`收藏 · ${c}`:G.onlyFav?n.title.textContent=G.filter===`recent`?`收藏 · 最近阅读`:`我的收藏`:c?n.title.textContent=G.filter===`recent`?`最近 · ${c}`:c:G.filter===`recent`?n.title.textContent=`最近阅读`:n.title.textContent=`角色卡`,n.count.textContent=`${i.length} 张`,wb(),n.grid.dataset.view=r.view,n.grid.classList.toggle(`has-world-slot`,G.hasVisibleWorldSlot),n.grid.style.setProperty(`--st-card-w`,`${r6(r)}px`),c5(),t&&n.mainScroll&&(n.mainScroll.scrollTop=0,tb()),i.length===0){J.active=!1,J.rows=[],J.renderSeq+=1,sb(),ob();let e=a===0?`还没有角色卡`:`没有找到匹配的角色卡`,t=a===0?`点击右上角「导入文件」或直接将文件拖入页面即可导入角色卡。`:`换个关键词试试，或点击左侧「角色卡」查看全部。`;n.grid.innerHTML=`
            <div class="st-empty">
                <i class="fa-regular fa-folder-open st-empty-ico"></i>
                <div class="st-empty-title">${e}</div>
                <div class="st-empty-desc">${t}</div>
            </div>`}else i.length<=i3?(J.active=!1,J.rows=i,J.renderSeq+=1,sb(),ob(),n.grid.innerHTML=mb(i,0,i.length,o,r,{deferImg:!1,hasWorldSlot:G.hasVisibleWorldSlot,highStart:0,highEnd:Math.min(i.length,18)})):(J.active=!0,J.rows=i,J.view=r.view,J.lastAvatar=o,J.hasWorldSlot=G.hasVisibleWorldSlot,J.prefsSnap={...r},J.renderSeq+=1,t&&(J.scrollDir=1),J.isFastScrolling=!1,document.body?.classList.remove(`st-vgrid-scrolling`),window.clearTimeout(J.fastScrollIdleTimer),J.fastScrollIdleTimer=0,yb({forceFull:!0}));for(let e of n.viewBtns)e.classList.toggle(`is-active`,e.dataset.view===r.view);let l=S3.find(e=>e.id===G.sort)??S3[0];n.sortLabel.textContent=l.label;for(let e of n.sortMenu.querySelectorAll(`[data-sort]`))e.classList.toggle(`is-active`,e.dataset.sort===G.sort);n.shelf.classList.toggle(`is-char-selecting`,G.charSelectMode),n.charSelectBtn&&(n.charSelectBtn.classList.toggle(`is-active`,G.charSelectMode),n.charSelectBtn.innerHTML=G.charSelectMode?`<i class="fa-solid fa-check-double"></i><span>退出多选</span>`:`<i class="fa-regular fa-square-check"></i><span>多选</span>`),e8(i,e),t||nb()}function Eb(e=q()){let t=G.els?.dragTrashDock;if(!t)return;let n=G.draggingCharAvatars.length;if(t.hidden=n===0,n===0){t.classList.remove(`is-drop-over`);return}let r=`松手删除已拖动的 ${n} 张角色卡（需确认）`;if(n===1){let t=e.byAvatar.get(G.draggingCharAvatars[0])?.ch;r=t?.name?`松手删除「${t.name}」（需确认）`:`松手删除此角色卡（需确认）`}t.innerHTML=`
        <span class="st-trash-dock-ico"><i class="fa-solid fa-trash-can"></i></span>
        <span class="st-trash-dock-txt">${c(r)}</span>`}function e8(e=G.lastVisibleRows,t=q()){Eb(t);let n=G.els?.charBatchBar;if(!n)return;let r=G.charSelectMode;if(n.hidden=!r,!r){eb({relayoutVirtual:!1});return}let i=g6(t),a=i.length,o=e===G.lastVisibleRows&&G.lastVisibleAvatars.length===e.length?G.lastVisibleAvatars:e.map(e=>e.ch?.avatar).filter(Boolean),s=o.length>0&&o.every(e=>G.selectedCharAvatars.has(e)),l=a>0&&i.every(v),u=G.selectedFilterTags.size===1?[...G.selectedFilterTags][0]:``,d=!!u;n.innerHTML=`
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
                <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-cbar="bind-embedded-worlds"${a===0?` disabled`:``} title="为已选中且未绑定世界书的角色卡一键导入并绑定内嵌世界书">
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
        </div>`,eb({relayoutVirtual:!1})}function X(){if(!G.els)return;ya(m()),c6();let e=q(),t=G.els.mainScroll.scrollTop;h6(),v6(e),Tb(e),G.els.mainScroll.scrollTop=t,nb(),J.active&&yb({forceFull:!1})}async function t8(e,t=null,{scrollToMesId:n=null}={}){let r=m(),i=w3()[e];if(!r||!i)return;G.enteringRead=!0;let a=u5();try{let i=t?String(t).replace(/\.jsonl$/i,``):null;T3()!==e&&await r.selectCharacterById(e,{switchMenu:!1}),i&&String(m()?.chatId??``).replace(/\.jsonl$/i,``)!==i&&typeof r.openCharacterChat==`function`&&await r.openCharacterChat(i),Ci(),requestAnimationFrame(()=>{S_({onlySnapshots:a}),Number.isInteger(n)&&n>=0&&window.setTimeout(()=>{let e=document.querySelector(`#chat .mes[mesid="${n}"]`);e instanceof HTMLElement&&(e.scrollIntoView({behavior:`smooth`,block:`center`}),e.classList.add(`st-tl-jump-flash`),window.setTimeout(()=>e.classList.remove(`st-tl-jump-flash`),1600))},140)})}catch(e){C3(`切换角色/存档失败:`,e),await l5({skipCloseChat:!0})}finally{G.enteringRead=!1}}async function n8(e){let t=m(),n=w3()[e];if(!t||!n)return;G.enteringRead=!0;let r=u5();try{T3()!==e&&await t.selectCharacterById(e,{switchMenu:!1});let n=await a(()=>import(`/script.js`),[],import.meta.url);typeof n.doNewChat==`function`?await n.doNewChat({deleteCurrentChat:!1}):document.getElementById(`option_start_new_chat`)?.click(),Ci(),requestAnimationFrame(()=>S_({onlySnapshots:r}))}catch(e){C3(`新建对话失败:`,e)}finally{G.enteringRead=!1}}async function r8(){G.enteringRead=!0;let e=u5();try{let t=await a(()=>import(`/script.js`),[],import.meta.url);typeof t.newAssistantChat==`function`?await t.newAssistantChat({temporary:!0}):document.getElementById(`temporary_chat_button`)?.click(),requestAnimationFrame(()=>S_({onlySnapshots:e})),window.innerWidth>768&&document.getElementById(`send_textarea`)?.focus()}catch(e){C3(`启动临时聊天失败:`,e),await l5({skipCloseChat:!0})}finally{G.enteringRead=!1}}function i8(e,t,n=null){if(t===`open-world`){let e=n?.dataset.world||``;G.onOpenWorldInfo?.(e)}else{if(t===`chats`||t===`detail`)return void Ec(e,{tab:`chats`});if(t===`open`)return void t8(e,null);if(A().clickAction===`detail`)return void Ec(e,{tab:`chats`});t8(e,null)}}function a8(e,t=m()){let n=String(e??``).trim();if(!n||!t||!Array.isArray(t.tags))return null;let r=t.tags.find(e=>e?.name?.toLowerCase()===n.toLowerCase());if(r)return{tag:r,created:!1};let i={id:typeof t.uuidv4==`function`?t.uuidv4():`tag-${Date.now()}-${Math.random().toString(36).slice(2,6)}`,name:n,folder_type:`NONE`,filter_state:`UNDEFINED`,sort_order:Math.max(0,...t.tags.map(e=>Number(e?.sort_order)||0))+1,is_hidden_on_character_card:!1,color:``,color2:``,create_date:Date.now()};return t.tags.push(i),t.saveSettingsDebounced?.(),{tag:i,created:!0}}async function o8({attachToChar:e=null,attachToChars:t=null}={}){let n=m();if(!n)return;let r=Array.isArray(t)?t.filter(Boolean):e?[e]:[],i=r.length>1?`为选中的 ${r.length} 张角色卡新建并添加标签：`:r.length===1?`为「${r[0].name}」新建并添加标签：`:`输入新标签名称：`,a=``;if(typeof n.callGenericPopup==`function`&&n.POPUP_TYPE){let e=await n.callGenericPopup(i,n.POPUP_TYPE.INPUT,``,{okButton:r.length>0?`创建并添加`:`创建`,cancelButton:`取消`});a=typeof e==`string`?e.trim():``}else a=String(window.prompt(i)??``).trim();if(!a)return;let o=a8(a,n);o?.tag&&(r.length>0?await b8([o.tag],r):(G.filter=`all`,G.selectedFilterTags.clear(),G.selectedFilterTags.add(o.tag.name),X()))}async function s8(e,t=`确认删除`){let n=m();return typeof n?.callGenericPopup==`function`&&n.POPUP_TYPE?!!await n.callGenericPopup(e,n.POPUP_TYPE.CONFIRM,``,{okButton:t,cancelButton:`取消`}):window.confirm(e)}function c8(e){let t=m();if(!t||!Array.isArray(t.tags))return 0;let n=new Set((e??[]).filter(Boolean));if(n.size===0)return 0;let r=new Set;for(let e of t.tags)e?.id&&n.has(e.id)&&e.name&&r.add(e.name);for(let e of Object.keys(t.tagMap??{}))Array.isArray(t.tagMap[e])&&(t.tagMap[e]=t.tagMap[e].filter(e=>!n.has(e)));let i=0;for(let e=t.tags.length-1;e>=0;e--)n.has(t.tags[e]?.id)&&(t.tags.splice(e,1),i+=1);for(let e of n){G.tagMgrSelected.delete(e),G.selectedTagIds.delete(e),G.tagMgrColorId===e&&(G.tagMgrColorId=null);try{document.querySelectorAll(`.tag[id="${CSS.escape(e)}"]`).forEach(e=>e.remove())}catch{}}if(G.selectedFilterTags.size>0)for(let e of r)G.selectedFilterTags.delete(e);return t.saveSettingsDebounced?.(),X(),G.tagMgrOpen&&i5(),i}function l8(e){let t=m();if(!t?.tagMap||!e)return 0;let n=0;for(let r of Object.keys(t.tagMap)){let i=t.tagMap[r];Array.isArray(i)&&i.includes(e)&&(t.tagMap[r]=i.filter(t=>t!==e),n+=1)}return t.saveSettingsDebounced?.(),X(),G.tagMgrOpen&&i5(),n}async function u8(e){let t=(m()?.tags??[]).find(t=>t?.id===e);t&&await s8(`确定删除标签「${t.name}」吗？
仅移除此标签及角色卡上的标记，不会删除任何角色卡。`,`删除标签`)&&c8([e])>0&&K(`success`,`已删除标签「${t.name}」`)}function d8(){let e=G.els;if(!e)return;e.shelf.classList.toggle(`is-char-selecting`,G.charSelectMode),e.charSelectBtn&&(e.charSelectBtn.classList.toggle(`is-active`,G.charSelectMode),e.charSelectBtn.innerHTML=G.charSelectMode?`<i class="fa-solid fa-check-double"></i><span>退出多选</span>`:`<i class="fa-regular fa-square-check"></i><span>多选</span>`);let t=e.grid.querySelectorAll(`[data-idx]`);for(let e of t){let t=e.dataset.avatar||``,n=G.charSelectMode&&!!t&&G.selectedCharAvatars.has(t);e.classList.toggle(`is-selected`,n);let r=e.querySelector(`.st-sel-chk`);r&&r.classList.contains(`is-checked`)!==n&&(r.classList.toggle(`is-checked`,n),r.innerHTML=n?`<i class="fa-solid fa-check"></i>`:``)}e8(),y6()}function f8(e=null){G.charSelectMode=!0,e&&(G.selectedCharAvatars.add(e),G.lastSelectedCharAvatar=e),d8()}function p8(){(G.charSelectMode||G.selectedCharAvatars.size!==0)&&(G.charSelectMode=!1,G.selectedCharAvatars.clear(),G.lastSelectedCharAvatar=null,rx(),lx(),xx(),d8())}function m8(e,{shiftKey:t=!1}={}){if(e){if(G.charSelectMode||(G.charSelectMode=!0),t&&G.lastSelectedCharAvatar&&G.lastSelectedCharAvatar!==e){let t=G.lastVisibleRows.length>0?G.lastVisibleRows:p6(),n=t.findIndex(e=>e.ch?.avatar===G.lastSelectedCharAvatar),r=t.findIndex(t=>t.ch?.avatar===e);if(n>=0&&r>=0){let[i,a]=n<r?[n,r]:[r,n],o=!G.selectedCharAvatars.has(e);for(let e=i;e<=a;e++){let n=t[e]?.ch?.avatar;n&&(o?G.selectedCharAvatars.add(n):G.selectedCharAvatars.delete(n))}G.lastSelectedCharAvatar=e,d8();return}}G.selectedCharAvatars.has(e)?G.selectedCharAvatars.delete(e):G.selectedCharAvatars.add(e),G.lastSelectedCharAvatar=e,d8()}}function h8(e=null){G.tagSelectMode=!0,G.tagBatchColorOpen=!1,e&&(G.selectedTagIds.add(e),G.lastSelectedTagId=e),v6()}function g8(){(G.tagSelectMode||G.selectedTagIds.size!==0)&&(G.tagSelectMode=!1,G.selectedTagIds.clear(),G.lastSelectedTagId=null,G.tagBatchColorOpen=!1,v6())}function _8(e,{shiftKey:t=!1}={}){if(e){if(G.tagSelectMode||(G.tagSelectMode=!0),t&&G.lastSelectedTagId&&G.lastSelectedTagId!==e){let t=q().tagList,n=t.findIndex(e=>e.id===G.lastSelectedTagId),r=t.findIndex(t=>t.id===e);if(n>=0&&r>=0){let[i,a]=n<r?[n,r]:[r,n],o=!G.selectedTagIds.has(e);for(let e=i;e<=a;e++)o?G.selectedTagIds.add(t[e].id):G.selectedTagIds.delete(t[e].id);G.lastSelectedTagId=e,v6();return}}G.selectedTagIds.has(e)?G.selectedTagIds.delete(e):G.selectedTagIds.add(e),G.lastSelectedTagId=e,v6()}}function v8(e,{selector:t,ignoreSelector:n=`button, input, a, label`,onTrigger:r}){let i=0,a=null,o=0,s=0,c=null,l=0,u=()=>{i&&(window.clearTimeout(i),i=0),a=null,c=null};e.addEventListener(`pointerdown`,e=>{if(e.pointerType===`mouse`&&e.button!==0||n&&e.target.closest(n))return;let d=e.target.closest(t);d&&(u(),a=e.pointerId,o=e.clientX,s=e.clientY,c=d,i=window.setTimeout(()=>{let e=c;if(u(),e&&e.isConnected){l=Date.now();try{navigator.vibrate?.(16)}catch{}r(e)}},p3))}),e.addEventListener(`pointermove`,e=>{i&&e.pointerId===a&&Math.hypot(e.clientX-o,e.clientY-s)>m3&&u()},{passive:!0}),e.addEventListener(`pointerup`,u),e.addEventListener(`pointercancel`,u),e.addEventListener(`dragstart`,u),e.addEventListener(`contextmenu`,e=>{Date.now()-l<700&&e.preventDefault()})}function y8(e){let t=document.createElement(`div`);return t.className=`st-drag-ghost`,t.textContent=e,document.body.appendChild(t),window.setTimeout(()=>t.remove(),0),t}async function b8(e,t){let n=m(),r=(e??[]).filter(e=>e?.id),i=(t??[]).filter(e=>e?.avatar);if(!n||r.length===0||i.length===0)return;n.tagMap=n.tagMap||{};let a=0,o=0;for(let e=0;e<i.length;e++){let t=i[e].avatar,s=Array.isArray(n.tagMap[t])?n.tagMap[t]:[],c=null;for(let e=0;e<r.length;e++){let t=r[e].id;(c??s).includes(t)||(c||(c=[...s]),c.push(t),a+=1)}c&&(n.tagMap[t]=c,o+=1)}a===0?K(`info`,i.length===1&&r.length===1?`「${i[0].name}」已有标签「${r[0].name}」`:`选中的角色卡均已拥有这些标签`):(n.saveSettingsDebounced?.(),i.length===1&&r.length===1?K(`success`,`已为「${i[0].name}」添加标签「${r[0].name}」`):r.length===1?K(`success`,`已为 ${o} 张角色卡添加标签「${r[0].name}」`):K(`success`,`已为 ${o} 张角色卡批量添加 ${r.length} 个标签`),X(),G.tagMgrOpen&&i5())}function x8(e,t){let n=m();if(!n?.tagMap||!e?.id)return 0;let r=(t??[]).filter(e=>e?.avatar),i=0;for(let t of r){let r=n.tagMap[t.avatar];Array.isArray(r)&&r.includes(e.id)&&(n.tagMap[t.avatar]=r.filter(t=>t!==e.id),i+=1)}return i>0?(n.saveSettingsDebounced?.(),K(`success`,`已将 ${i} 张角色卡移出标签「${e.name}」`),X(),G.tagMgrOpen&&i5()):K(`info`,`选中的角色卡均不在此标签中`),i}async function S8(e,t=!0){let n=m(),r=(e??[]).filter(e=>e?.avatar);if(!n||r.length===0)return;let i=r.filter(e=>v(e)!==!!t);if(i.length===0){K(`info`,t?`选中的角色卡均已在收藏夹中`:`选中的角色卡均未收藏`);return}let a=0,o=typeof n.getRequestHeaders==`function`?n.getRequestHeaders():{"Content-Type":`application/json`},s=0,c=Math.min(4,i.length);await Promise.all(Array.from({length:c},async()=>{for(;s<i.length;){let e=i[s++];try{if(!(await fetch(`/api/characters/merge-attributes`,{method:`POST`,headers:o,body:JSON.stringify({avatar:e.avatar,fav:!!t,data:{extensions:{fav:!!t}}})})).ok)continue;e.fav=!!t,e.data?.extensions&&(e.data.extensions.fav=!!t),a+=1}catch{}}})),a>0?(K(`success`,a===1&&r.length===1?t?`已将「${i[0].name}」加入收藏`:`已取消收藏「${i[0].name}」`:t?`已将 ${a} 张角色卡加入收藏`:`已取消收藏 ${a} 张角色卡`),X()):K(`error`,t?`批量加入收藏失败`:`批量取消收藏失败`)}function C8(e,t){let n=m();if(!n||!Array.isArray(n.tags))return 0;let r=new Set((e??[]).filter(Boolean)),i=0;for(let e of n.tags)e?.id&&r.has(e.id)&&(e.color=String(t??``).trim(),i+=1);return i>0&&(n.saveSettingsDebounced?.(),X(),G.tagMgrOpen&&i5()),i}function w8(e){let t=m();if(!t?.tagMap)return 0;let n=new Set((e??[]).filter(Boolean));if(n.size===0)return 0;let r=0;for(let e of Object.keys(t.tagMap)){let i=t.tagMap[e];if(!Array.isArray(i))continue;let a=i.filter(e=>!n.has(e));a.length!==i.length&&(t.tagMap[e]=a,r+=1)}return t.saveSettingsDebounced?.(),X(),G.tagMgrOpen&&i5(),r}async function T8(e){let t=m();if(!t||!Array.isArray(t.tags))return;let n=t.tags.filter(t=>t?.id&&e.includes(t.id));if(n.length<2)return;let r=n[0].name,i=``,a=`将选中的 ${n.length} 个标签合并为一个标签，请输入合并后的名称：`;if(typeof t.callGenericPopup==`function`&&t.POPUP_TYPE){let e=await t.callGenericPopup(a,t.POPUP_TYPE.INPUT,r,{okButton:`确认合并`,cancelButton:`取消`});i=typeof e==`string`?e.trim():``}else i=String(window.prompt(a,r)??``).trim();if(!i)return;let o=t.tags.find(e=>e?.name?.toLowerCase()===i.toLowerCase());o||(o=n[0],o.name=i);let s=new Set(n.map(e=>e.id).filter(e=>e!==o.id));t.tagMap=t.tagMap||{};for(let e of Object.keys(t.tagMap)){let n=t.tagMap[e];if(!Array.isArray(n)||!n.some(e=>s.has(e)))continue;let r=n.filter(e=>!s.has(e));r.includes(o.id)||r.push(o.id),t.tagMap[e]=r}for(let e=t.tags.length-1;e>=0;e--)s.has(t.tags[e]?.id)&&t.tags.splice(e,1);if(G.selectedTagIds.clear(),G.selectedTagIds.add(o.id),G.selectedFilterTags.size>0){let e=!1;for(let t of n)G.selectedFilterTags.delete(t.name)&&(e=!0);e&&G.selectedFilterTags.add(o.name)}t.saveSettingsDebounced?.(),K(`success`,`已将 ${n.length} 个标签合并为「${o.name}」`),X(),G.tagMgrOpen&&i5()}function E8(e,t,n=`before`){let r=m();if(!r||!Array.isArray(r.tags))return!1;let i=new Set((e??[]).filter(Boolean));if(i.size===0||!t||i.has(t))return!1;let a=C(w3(),r).map(e=>e.id),o=a.filter(e=>i.has(e));if(o.length===0)return!1;let s=a.filter(e=>!i.has(e)),c=s.indexOf(t);if(c<0)return!1;s.splice(n===`after`?c+1:c,0,...o);let l=new Map(s.map((e,t)=>[e,t+1]));for(let e of r.tags)e?.id&&l.has(e.id)&&(e.sort_order=l.get(e.id));return r.saveSettingsDebounced?.(),v6(),!0}function ex(){let e=G.draggingCharAvatars.length>0;G.draggingCharAvatars=[],document.body.classList.remove(`st-dragging-card`),G.els?.shelf?.querySelectorAll(`.is-dragging`).forEach(e=>e.classList.remove(`is-dragging`)),G.els?.shelf?.querySelectorAll(`.is-drop-over`).forEach(e=>e.classList.remove(`is-drop-over`)),e&&(v6(),e8())}function tx(){let e=G.draggingTagIds.length>0;G.draggingTagIds=[],document.body.classList.remove(`st-dragging-tag`),G.els?.shelf?.querySelectorAll(`.is-dragging, .is-drop-over, .is-drop-before, .is-drop-after, .is-tag-drop-target`).forEach(e=>e.classList.remove(`is-dragging`,`is-drop-over`,`is-drop-before`,`is-drop-after`,`is-tag-drop-target`)),e&&y6()}function nx(){if(g6().length===0)return;G.batchTagEl||ox(),G.batchTagOpen=!0,G.batchTagQuery=``,G.batchTagChanges.clear();let e=G.batchTagEl.querySelector(`.st-bt-search`);e&&(e.value=``),G.batchTagEl.classList.add(`is-open`),G.batchTagEl.setAttribute(`aria-hidden`,`false`),ax()}function rx(){G.batchTagEl&&(G.batchTagOpen=!1,G.batchTagChanges.clear(),G.batchTagEl.classList.remove(`is-open`),G.batchTagEl.setAttribute(`aria-hidden`,`true`))}function ix(e,t,n){let r=0;for(let i of t){let t=n?.tagMap?.[i.avatar];Array.isArray(t)&&t.includes(e)&&(r+=1)}return r===0?{state:`none`,count:r}:r===t.length?{state:`all`,count:r}:{state:`partial`,count:r}}function ax(){let e=G.batchTagEl;if(!e||!G.batchTagOpen)return;let t=m(),n=q(),r=g6(n),i=n.tagList,a=G.batchTagQuery.trim().toLowerCase(),o=a?i.filter(e=>e.name.toLowerCase().includes(a)):i,s=new Map,l=t?.tagMap;if(l&&typeof l==`object`)for(let e=0;e<r.length;e++){let t=l[r[e].avatar];if(Array.isArray(t))for(let e=0;e<t.length;e++){let n=t[e];s.set(n,(s.get(n)??0)+1)}}let u=e.querySelector(`.st-bt-sub`);u&&(u.textContent=`已选 ${r.length} 张角色卡`);let d=e.querySelector(`[data-bt="apply"]`);if(d){let e=G.batchTagChanges.size;d.disabled=e===0,d.textContent=e>0?`应用更改（${e} 项）`:`应用更改`}let f=e.querySelector(`.st-bt-list`);f&&(f.innerHTML=o.length===0?`<div class="st-tm-empty">${i.length===0?`还没有标签，在上方新建并自动勾选。`:`没有匹配的标签。`}</div>`:o.map(e=>{let t=s.get(e.id)??0,n=t===0?`none`:t===r.length?`all`:`partial`,i=G.batchTagChanges.get(e.id)||null,a=i===`add`?`all`:i===`remove`?`none`:n,o=i===`add`?`<span class="st-bt-diff is-add">+ 批量添加</span>`:i===`remove`?`<span class="st-bt-diff is-rm">- 批量移除</span>`:n===`partial`?`<span class="st-bt-diff is-mix">${t}/${r.length} 已有</span>`:n===`all`?`<span class="st-bt-diff is-done">全部已有</span>`:``;return`
                <button type="button" class="st-bt-row${a===`all`?` is-all`:a===`partial`?` is-partial`:``}" data-bt-tag="${c(e.id)}">
                    <span class="st-bt-box">
                        ${a===`all`?`<i class="fa-solid fa-check"></i>`:a===`partial`?`<i class="fa-solid fa-minus"></i>`:``}
                    </span>
                    <span class="st-tag-dot"${e.color?` style="background:${c(e.color)}"`:``}></span>
                    <span class="st-bt-name">${c(e.name)}</span>
                    ${o}
                </button>`}).join(``))}function ox(){document.getElementById(e3)?.remove();let e=document.createElement(`div`);e.id=e3,e.className=`st-shell-root`,e.setAttribute(`aria-hidden`,`true`),e.innerHTML=`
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
        </div>`,document.body.appendChild(e),G.batchTagEl=e;let t=e.querySelector(`.st-bt-new-in`),n=()=>{let e=String(t?.value??``).trim();if(!e)return;let n=a8(e);n?.tag&&(t.value=``,G.batchTagChanges.set(n.tag.id,`add`),v6(),ax())};t?.addEventListener(`keydown`,e=>{e.key===`Enter`&&(e.preventDefault(),n())});let r=e.querySelector(`.st-bt-search`);r?.addEventListener(`input`,()=>{G.batchTagQuery=r.value,ax()}),e.addEventListener(`click`,async t=>{if(t.target===e)return rx();let r=t.target.closest(`[data-bt]`)?.dataset.bt;if(r===`close`)return rx();if(r===`create`)return n();if(r===`apply`){let e=m(),t=g6();if(!e||t.length===0)return rx();e.tagMap=e.tagMap||{};let n=0,r=0;for(let[i,a]of G.batchTagChanges.entries())for(let o of t){let t=Array.isArray(e.tagMap[o.avatar])?e.tagMap[o.avatar]:[];a===`add`?t.includes(i)||(e.tagMap[o.avatar]=[...t,i],n+=1):a===`remove`&&t.includes(i)&&(e.tagMap[o.avatar]=t.filter(e=>e!==i),r+=1)}e.saveSettingsDebounced?.(),rx();let i=[];n>0&&i.push(`添加 ${n} 项`),r>0&&i.push(`移除 ${r} 项`),K(`success`,i.length>0?`标签已更新（${i.join(`，`)}）`:`标签无变更`),X(),G.tagMgrOpen&&i5();return}let i=t.target.closest(`[data-bt-tag]`);if(i){let e=i.dataset.btTag,t=ix(e,g6(),m()),n=G.batchTagChanges.get(e)||null;n===`add`?t.state===`none`?G.batchTagChanges.delete(e):G.batchTagChanges.set(e,`remove`):n===`remove`?t.state===`all`?G.batchTagChanges.delete(e):G.batchTagChanges.set(e,`add`):t.state===`all`?G.batchTagChanges.set(e,`remove`):G.batchTagChanges.set(e,`add`),ax()}})}function sx(e){return String(e?.avatar??``).replace(/\.[^.]+$/,``)}async function cx(e){let t=[...new Set((e??[]).filter(Boolean))];if(t.length===0)return;G.batchDelEl||fx(),G.batchDelAvatars=t,G.batchDelOpen=!0,G.batchDelBusy=!1,G.batchDelWorlds=[];let n=w3(),r=new Set(t),i=n.filter(e=>e?.avatar&&r.has(e.avatar));if(i.length===0)return;let o=null;try{o=await a(()=>import(`/scripts/world-info.js`),[],import.meta.url)}catch{o=null}let s=Array.isArray(o?.world_names)?o.world_names:[],c=s.length>0?new Set(s):null,l=Array.isArray(o?.world_info?.charLore)?o.world_info.charLore:[],u=new Map;for(let e of l)e?.name&&Array.isArray(e.extraBooks)&&e.extraBooks.length>0&&u.set(e.name,e.extraBooks);let d=new Set,f=[];for(let e of i){let t=String(e?.data?.extensions?.world??``).trim();t&&!d.has(t)&&(!c||c.has(t))&&(d.add(t),f.push(t));let n=sx(e),r=u.get(n);if(r)for(let e of r){let t=String(e??``).trim();t&&!d.has(t)&&(!c||c.has(t))&&(d.add(t),f.push(t))}}let p=new Map;if(d.size>0)for(let e=0;e<n.length;e++){let t=n[e];if(!t?.avatar||r.has(t.avatar))continue;let i=t.name||t.avatar,a=String(t?.data?.extensions?.world??``).trim();a&&d.has(a)&&(p.has(a)||p.set(a,[]),p.get(a).push(i));let o=sx(t),s=u.get(o);if(s)for(let e=0;e<s.length;e++){let t=String(s[e]??``).trim();t&&t!==a&&d.has(t)&&(p.has(t)||p.set(t,[]),p.get(t).push(i))}}G.batchDelWorlds=f.map(e=>({name:e,sharedWith:p.get(e)??[]})),G.batchDelEl.classList.add(`is-open`),G.batchDelEl.setAttribute(`aria-hidden`,`false`),ux()}function lx(){G.batchDelEl&&!G.batchDelBusy&&(G.batchDelOpen=!1,G.batchDelAvatars=[],G.batchDelWorlds=[],G.batchDelEl.classList.remove(`is-open`),G.batchDelEl.setAttribute(`aria-hidden`,`true`))}function ux(){let e=G.batchDelEl;if(!e||!G.batchDelOpen)return;let t=new Set(G.batchDelAvatars),n=w3().filter(e=>e?.avatar&&t.has(e.avatar)),r=n.slice(0,8).map(e=>e.name||e.avatar),i=Math.max(0,n.length-r.length),a=G.batchDelWorlds.filter(e=>e.sharedWith.length===0);e.innerHTML=`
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
                        <span><i class="fa-solid fa-book-atlas"></i> 关联世界书（${G.batchDelWorlds.length} 本）</span>
                        ${a.length>0?`<button type="button" class="st-bd-sel-exc" data-bd="select-exclusive">全选未共用 (${a.length})</button>`:G.batchDelWorlds.length>0?`<em>均与其他角色共用</em>`:`<em>无关联世界书</em>`}
                    </div>
                    ${G.batchDelWorlds.length>0?`<div class="st-bd-world-list">
                                   ${G.batchDelWorlds.map(e=>`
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
        </div>`}async function dx(){let e=G.batchDelEl;if(!e||G.batchDelBusy)return;let t=[...G.batchDelAvatars];if(t.length===0)return lx();let n=!!e.querySelector(`input[name="bdel-chats"]`)?.checked,r=[...e.querySelectorAll(`input[name="bdel-world"]:checked`)].map(e=>e.value).filter(Boolean);G.batchDelBusy=!0;let i=e.querySelector(`[data-bd="confirm"]`),a=e.querySelector(`[data-bd="cancel"]`),o=e.querySelector(`.st-bd-progress`);i&&(i.disabled=!0),a&&(a.disabled=!0);let s=0,c=0,l=[];try{let{deleted:e,failed:i}=await ee(t,{deleteChats:n,onProgress:(e,t)=>{o&&(o.textContent=`正在删除角色 ${e+1} / ${t}…`)}});s=e.length,c=i.length;for(let t of e)G.selectedCharAvatars.delete(t);if(i.length>0&&C3(`批量删除部分失败:`,i),r.length>0)try{let e=await ou(r,{onProgress:(e,t)=>{o&&(o.textContent=`正在清理世界书 ${e+1} / ${t}…`)}});l.push(...e.deleted),e.failed.length>0&&C3(`删除世界书部分失败:`,e.failed),e.syncError&&C3(`删除世界书后同步失败:`,e.syncError)}catch(e){C3(`删除世界书异常:`,e)}let a=[`已删除 ${s} 张角色卡`];n&&a.push(`已删聊天记录`),l.length>0&&a.push(`已删 ${l.length} 本世界书`),c>0&&a.push(`${c} 张失败`),K(c>0?`warning`:`success`,a.join(` · `))}catch(e){K(`error`,`批量删除失败：${e.message}`)}finally{G.batchDelBusy=!1,lx(),G.selectedCharAvatars.size===0&&(G.charSelectMode=!1),X()}}function fx(){document.getElementById(t3)?.remove();let e=document.createElement(`div`);e.id=t3,e.className=`st-shell-root`,e.setAttribute(`aria-hidden`,`true`),document.body.appendChild(e),G.batchDelEl=e,e.addEventListener(`click`,t=>{if(t.target===e)return lx();let n=t.target.closest(`[data-bd]`)?.dataset.bd;if(n===`cancel`)return lx();if(n===`confirm`)return void dx();if(n===`select-exclusive`){let t=[...e.querySelectorAll(`input[name="bdel-world"][data-exclusive="1"]`)],n=t.length>0&&t.every(e=>e.checked);for(let e of t)e.checked=!n}})}function px(e){let t=e?.data?.character_book??e?.character_book;if(!t||typeof t!=`object`||!t.entries)return null;let n=Array.isArray(t.entries)?t.entries.length:typeof t.entries==`object`?Object.keys(t.entries).length:0;return n<=0?null:{book:t,entryCount:n,rawName:String(t.name??``).trim()}}function mx(e,t=null){let n=new Set,r=e?.world_info?.charLore;if(!Array.isArray(r))return n;for(let e of r)e?.name&&Array.isArray(e.extraBooks)&&e.extraBooks.some(e=>{let n=String(e??``).trim();return n?!t||t.has(n):!1})&&n.add(String(e.name));return n}function hx(e,t,n){let r=String(e?.data?.extensions?.world??``).trim();if(r!==``)return!n||n.has(r)?{status:`bound`,primary:r}:{status:`dangling`,primary:r};let i=String(e?.avatar??``).replace(/\.[^.]+$/,``);return i&&t.has(i)?{status:`bound`,primary:``}:{status:`unbound`,primary:``}}async function gx(e,t){try{let n=await fetch(`/api/characters/get`,{method:`POST`,headers:t,body:JSON.stringify({avatar_url:e})});return n.ok?await n.json():null}catch{return null}}function _x(e,t){let n=String(e??``).trim()||`内嵌世界书`;if(!t.has(n.toLowerCase()))return t.add(n.toLowerCase()),{targetName:n,renamed:!1};let r=n.replace(/\s*\(\d+\)$/,``)||n;for(let e=1;e<1e5;e++){let n=`${r} (${e})`;if(!t.has(n.toLowerCase()))return t.add(n.toLowerCase()),{targetName:n,renamed:!0}}let i=`${r} (${Date.now()})`;return t.add(i.toLowerCase()),{targetName:i,renamed:!0}}function vx(e,t){let n=G.batchLoreEl;if(!n||!G.batchLoreOpen)return;let r=t>0?Math.min(100,Math.round(e/t*100)):0,i=n.querySelector(`.st-bl-scan-num`),a=n.querySelector(`.st-bl-prog-fill`);i&&a?(i.textContent=`${e} / ${t}`,a.style.width=`${r}%`):n.innerHTML=`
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
        </div>`}async function yx(e){let t=++G.batchLoreScanSeq;G.batchLoreScanning=!0,G.batchLoreBookCache.clear();let n=null,r=null;try{await(n=await a(()=>import(`/scripts/world-info.js`),[],import.meta.url)).updateWorldInfoList?.(),Array.isArray(n.world_names)&&(r=new Set(n.world_names.map(e=>String(e??``))))}catch{r=n=null}if(t!==G.batchLoreScanSeq||!G.batchLoreOpen)return;let i=new Set((Array.isArray(n?.world_names)?n.world_names:[]).map(e=>String(e??``).trim().toLowerCase()).filter(Boolean)),o=mx(n,r),s=w3(),c=s;if(e===`selected`&&G.batchLoreSourceAvatars instanceof Set)c=s.filter(e=>e?.avatar&&G.batchLoreSourceAvatars.has(e.avatar));else if(e===`visible`){let e=new Set(G.lastVisibleAvatars);c=s.filter(t=>t?.avatar&&e.has(t.avatar))}let l=[],u=0;for(let e=0;e<c.length;e++){let t=c[e];if(!t?.avatar)continue;let n=hx(t,o,r);n.status===`bound`?u+=1:l.push({ch:t,danglingWorld:n.status===`dangling`?n.primary:``})}let d=l.filter(e=>!!e.ch.shallow),f=new Map;if(d.length>0){let e=m(),n=typeof e?.getRequestHeaders==`function`?e.getRequestHeaders():{"Content-Type":`application/json`},r=0,i=0,a=0;if(vx(0,d.length),await Promise.all(Array.from({length:Math.min(6,d.length)},async()=>{for(;i<d.length;){if(t!==G.batchLoreScanSeq||!G.batchLoreOpen)return;let e=d[i++],o=await gx(e.ch.avatar,n);if(t!==G.batchLoreScanSeq||!G.batchLoreOpen)return;let s=o?px(o):null;f.set(e.ch.avatar,s),r+=1;let c=performance.now();(r===d.length||c-a>=80)&&(a=c,vx(r,d.length))}})),t!==G.batchLoreScanSeq||!G.batchLoreOpen)return}let p=[],h=0;for(let e=0;e<l.length;e++){let{ch:t,danglingWorld:n}=l[e],r=t.shallow?f.get(t.avatar):px(t);if(!r)continue;let{targetName:a,renamed:o}=_x(r.rawName||`${t.name||`角色`} 内嵌世界书`,i);n&&(h+=1),p.push({avatar:t.avatar,name:String(t.name||t.avatar),entryCount:r.entryCount,rawName:r.rawName,targetName:a,renamed:o,danglingWorld:n}),p.length<=80&&r.book&&G.batchLoreBookCache.set(t.avatar,r.book)}G.batchLoreScanning=!1,G.batchLoreScope=e,G.batchLoreIncludeDangling=!0,G.batchLoreItems=p,G.batchLoreSelected=new Set(p.map(e=>e.avatar)),G.batchLoreSkippedBound=u,G.batchLoreDanglingCount=h,G.batchLoreTotalScanned=c.length,G.batchLoreRenderLimit=120}async function bx({scope:e=`all`,avatars:t=null}={}){if(G.batchLoreBusy)return;G.batchLoreEl||t5(),G.batchLoreSourceAvatars=Array.isArray(t)&&t.length>0?new Set(t):null;let n=G.batchLoreSourceAvatars?`selected`:e;G.batchLoreQuery=``,G.batchLoreCancel=!1,G.batchLoreOpen=!0,G.batchLoreEl.classList.add(`is-open`),G.batchLoreEl.setAttribute(`aria-hidden`,`false`),G.batchLoreEl.innerHTML=`
        <div class="st-bl-card" role="dialog" aria-label="绑定内嵌世界书">
            <div class="st-bl-loading"><i class="fa-solid fa-spinner fa-spin"></i> 正在扫描角色卡内嵌世界书…</div>
        </div>`,await yx(n),G.batchLoreOpen&&!G.batchLoreScanning&&Ex()}function xx(){G.batchLoreEl&&!G.batchLoreBusy&&(G.batchLoreScanSeq+=1,G.batchLoreScanning=!1,G.batchLoreOpen=!1,G.batchLoreCancel=!1,G.batchLoreItems=[],G.batchLoreBookCache.clear(),G.batchLoreSelected.clear(),G.batchLoreSourceAvatars=null,G.batchLoreQuery=``,G.batchLoreEl.classList.remove(`is-open`),G.batchLoreEl.setAttribute(`aria-hidden`,`true`))}function Sx(){return G.batchLoreIncludeDangling?G.batchLoreItems:G.batchLoreItems.filter(e=>!e.danglingWorld)}function Cx(){let e=Sx(),t=G.batchLoreQuery.trim().toLowerCase();return t?e.filter(e=>e.name.toLowerCase().includes(t)||e.targetName.toLowerCase().includes(t)):e}function wx(){let e=G.batchLoreEl;if(!e||!G.batchLoreOpen)return;let t=Sx(),n=Cx(),r=t.filter(e=>G.batchLoreSelected.has(e.avatar)).length,i=n.length>0&&n.every(e=>G.batchLoreSelected.has(e.avatar)),a=e.querySelector(`[data-bl="toggle-all"]`);a instanceof HTMLInputElement&&(a.checked=i,a.disabled=n.length===0||G.batchLoreBusy);let o=e.querySelector(`.st-bl-sel-stat`);o&&(o.textContent=`已选 ${r} / ${t.length}`);let s=e.querySelector(`[data-bl="confirm"]`);s instanceof HTMLButtonElement&&!G.batchLoreBusy&&(s.disabled=r===0,s.innerHTML=`<i class="fa-solid fa-link"></i> ${r>0?`绑定选中（${r}）`:`开始绑定`}`)}function Tx(){let e=G.batchLoreEl?.querySelector(`.st-bl-list`);if(!e)return;let t=Sx(),n=Cx();if(n.length===0){e.innerHTML=`<div class="st-bl-empty">${c(t.length===0?G.batchLoreSkippedBound>0?`所有携带内嵌世界书的角色卡均已绑定，无需处理。`:G.batchLoreDanglingCount>0&&!G.batchLoreIncludeDangling?`没有完全未绑定的角色卡；勾选上方「含失效绑定」可为原世界书已删除的角色重新绑定。`:`没有需要绑定内嵌世界书的角色卡。`:`没有匹配的角色卡或世界书。`)}</div>`,wx();return}let r=G.batchLoreRenderLimit,i=n.slice(0,r),a=n.length-i.length,o=i.map(e=>{let t=G.batchLoreSelected.has(e.avatar),n=e.danglingWorld?`绑定已失效 · ${e.entryCount} 条`:`${e.entryCount} 条`,r=e.renamed?`已有同名世界书，将保存为「${e.targetName}」`:`将导入并绑定「${e.targetName}」`;return`
                <label class="st-bl-row${t?` is-checked`:``}">
                    <input type="checkbox" class="st-bl-chk" data-bl-avatar="${c(e.avatar)}"${t?` checked`:``}${G.batchLoreBusy?` disabled`:``}>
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
                </label>`}).join(``);a>0&&(o+=`<button type="button" class="st-btn st-btn-ghost st-btn-xs st-bl-more-btn" data-bl="show-more">展开更多（还有 ${a} 张）</button>`),e.innerHTML=o,wx()}function Ex(){let e=G.batchLoreEl;if(!e||!G.batchLoreOpen)return;let t=Sx(),n=G.batchLoreItems.length,r=t.filter(e=>G.batchLoreSelected.has(e.avatar)).length,i=!G.batchLoreSourceAvatars&&(G.filter!==`all`||G.onlyFav||G.selectedFilterTags.size>0||!!G.query.trim()),a=[`为未绑定的角色卡导入内置世界书，已有绑定保持不变`];G.batchLoreSkippedBound>0&&a.push(`已跳过 ${G.batchLoreSkippedBound} 张`),e.innerHTML=`
        <div class="st-bl-card" role="dialog" aria-label="绑定内嵌世界书">
            <header class="st-tm-head">
                <div class="st-tm-title-wrap">
                    <i class="fa-solid fa-book-bookmark"></i>
                    <h3>绑定内嵌世界书</h3>
                    <span class="st-tm-total">${t.length} 张</span>
                </div>
                <button type="button" class="st-icon-btn" data-bl="cancel" title="关闭"${G.batchLoreBusy?` disabled`:``}>
                    <i class="fa-solid fa-xmark"></i>
                </button>
            </header>

            <div class="st-bl-top">
                <div class="st-bl-meta-row">
                    <p class="st-bl-desc">${c(a.join(` · `))}</p>
                    ${i?`<div class="st-bl-scope-seg">
                                   <button type="button" class="${G.batchLoreScope===`all`?`is-active`:``}" data-bl-scope="all"${G.batchLoreBusy?` disabled`:``}>全部</button>
                                   <button type="button" class="${G.batchLoreScope===`visible`?`is-active`:``}" data-bl-scope="visible"${G.batchLoreBusy?` disabled`:``}>当前筛选</button>
                               </div>`:``}
                </div>
                ${n>8?`<input type="search" class="st-bl-search" placeholder="搜索角色卡或世界书…" value="${c(G.batchLoreQuery)}" autocomplete="off" spellcheck="false"${G.batchLoreBusy?` disabled`:``}>`:``}
                ${n>0?`<div class="st-bl-bar">
                               <div class="st-bl-bar-left">
                                   <label class="st-bl-all-chk">
                                       <input type="checkbox" class="st-bl-chk" data-bl="toggle-all">
                                       <span>全选</span>
                                   </label>
                                   <span class="st-bl-sel-stat">已选 ${r} / ${t.length}</span>
                               </div>
                               ${G.batchLoreDanglingCount>0?`<label class="st-bl-all-chk st-bl-dangling-chk" title="原绑定世界书已被删除的角色卡">
                                              <input type="checkbox" class="st-bl-chk" data-bl="toggle-dangling"${G.batchLoreIncludeDangling?` checked`:``}${G.batchLoreBusy?` disabled`:``}>
                                              <span>含失效绑定 (${G.batchLoreDanglingCount})</span>
                                          </label>`:``}
                           </div>`:``}
            </div>

            <div class="st-bl-list"></div>

            <div class="st-bl-progress" hidden></div>

            <footer class="st-tm-foot">
                <button type="button" class="st-btn st-btn-ghost" data-bl="cancel">${G.batchLoreBusy?`停止剩余`:`取消`}</button>
                <button type="button" class="st-btn st-btn-primary" data-bl="confirm"${r===0||G.batchLoreBusy?` disabled`:``}>
                    <i class="fa-solid fa-link"></i> ${r>0?`绑定选中（${r}）`:`开始绑定`}
                </button>
            </footer>
        </div>`;let o=e.querySelector(`.st-bl-search`);o?.addEventListener(`input`,()=>{G.batchLoreQuery=o.value,G.batchLoreRenderLimit=120,Tx()}),Tx()}async function e5(){if(G.batchLoreBusy||!G.batchLoreOpen)return;let e=Sx().filter(e=>G.batchLoreSelected.has(e.avatar));if(e.length===0)return;let t=m();if(!t)return;G.batchLoreBusy=!0,G.batchLoreCancel=!1;let n=G.batchLoreEl,r=n?.querySelector(`.st-bl-progress`),i=n?.querySelector(`[data-bl="confirm"]`),o=[...n?.querySelectorAll(`[data-bl="cancel"]`)??[]],s=n?.querySelector(`.st-tm-head [data-bl="cancel"]`),l=n?.querySelector(`.st-tm-foot [data-bl="cancel"]`);s instanceof HTMLButtonElement&&(s.disabled=!0),l instanceof HTMLButtonElement&&(l.textContent=`停止剩余`),i instanceof HTMLButtonElement&&(i.disabled=!0,i.innerHTML=`<i class="fa-solid fa-spinner fa-spin"></i> 正在绑定…`);for(let e of n?.querySelectorAll(`.st-bl-list input, .st-bl-bar input, [data-bl-scope]`)??[])(e instanceof HTMLInputElement||e instanceof HTMLButtonElement)&&(e.disabled=!0);let u=(e,t,n)=>{if(!r)return;let i=t>0?Math.min(100,Math.round(e/t*100)):0;r.hidden=!1,r.innerHTML=`
            <div class="st-bl-prog-row">
                <span class="st-bl-prog-txt"><i class="fa-solid fa-spinner fa-spin"></i> ${c(n)}</span>
                <span class="st-bl-prog-num">${e} / ${t}</span>
            </div>
            <div class="st-bl-prog-track"><span class="st-bl-prog-fill" style="width:${i}%"></span></div>`},d=0,f=0,p=[];try{let n=await a(()=>import(`/scripts/world-info.js`),[],import.meta.url),r=null;try{r=(await a(()=>import(`/scripts/util/AccountStorage.js`),[],import.meta.url))?.accountStorage??null}catch{r=null}let i=Array.isArray(n.world_names)?new Set(n.world_names.map(e=>String(e??``))):null,o=mx(n,i),s=new Map;for(let e of w3())e?.avatar&&s.set(e.avatar,e);let c=typeof t.getRequestHeaders==`function`?t.getRequestHeaders():{"Content-Type":`application/json`};for(let t=0;t<e.length&&!G.batchLoreCancel;t++){let a=e[t];u(t,e.length,`正在绑定「${a.name}」…`);let l=s.get(a.avatar);if(!l){p.push({name:a.name,error:`角色卡不存在`});continue}let m=hx(l,o,i);if(m.status===`bound`||m.status===`dangling`&&!G.batchLoreIncludeDangling){f+=1;continue}let h=G.batchLoreBookCache.get(l.avatar)??px(l)?.book??null;if(G.batchLoreBookCache.delete(l.avatar),!h&&l.shallow){let e=await gx(l.avatar,c);h=e?px(e)?.book??null:null}if(!h)f+=1;else try{let e=Array.isArray(h.entries)?h:{...h,entries:Object.values(h.entries)},t=typeof n.convertCharacterBook==`function`?n.convertCharacterBook(e):{entries:{}};if(typeof n.saveWorldInfo!=`function`)throw Error(`当前版本不支持保存世界书接口`);await n.saveWorldInfo(a.targetName,t,!0);let o=await fetch(`/api/characters/merge-attributes`,{method:`POST`,headers:c,body:JSON.stringify({avatar:l.avatar,data:{extensions:{world:a.targetName}}})});if(!o.ok)throw Error(`HTTP ${o.status}`);l.data=l.data||{},l.data.extensions=l.data.extensions||{},l.data.extensions.world=a.targetName,i?.add(a.targetName);try{r?.setItem?.(`AlertWI_${l.avatar}`,`true`)}catch{}d+=1}catch(e){console.warn(`[BetterTavern UI] 批量绑定内嵌世界书失败:`,a.name,e),p.push({name:a.name,error:e?.message||String(e)})}}u(e.length,e.length,`正在刷新世界书列表…`);try{await n.updateWorldInfoList?.()}catch(e){console.warn(`[BetterTavern UI] 批量绑定后刷新世界书列表失败:`,e)}let l=[];d>0&&l.push(`已绑定 ${d} 张`),f>0&&l.push(`跳过 ${f} 张`),G.batchLoreCancel&&l.push(`已停止剩余任务`),p.length>0&&l.push(`失败 ${p.length} 张`),p.length>0?K(`warning`,`内嵌世界书绑定完成：${l.join(`，`)}`):d>0?K(`success`,`已为 ${d} 张角色卡导入并绑定内嵌世界书${G.batchLoreCancel?`（已停止剩余）`:``}`):K(`info`,l.join(`，`)||`未发生绑定变更`)}catch(e){K(`error`,`批量绑定内嵌世界书失败：${e?.message||e}`)}finally{G.batchLoreBusy=!1,G.batchLoreCancel=!1;for(let e of o)e instanceof HTMLButtonElement&&(e.disabled=!1);xx(),c6(),X()}}function t5(){document.getElementById(n3)?.remove();let e=document.createElement(`div`);e.id=n3,e.className=`st-shell-root`,e.setAttribute(`aria-hidden`,`true`),document.body.appendChild(e),G.batchLoreEl=e,e.addEventListener(`change`,e=>{if(G.batchLoreBusy)return;let t=e.target;if(!(t instanceof HTMLInputElement))return;if(t.dataset.bl===`toggle-dangling`){G.batchLoreIncludeDangling=t.checked,G.batchLoreRenderLimit=120,Ex();return}if(t.dataset.bl===`toggle-all`){let e=Cx();if(t.checked)for(let t of e)G.batchLoreSelected.add(t.avatar);else for(let t of e)G.batchLoreSelected.delete(t.avatar);Tx();return}let n=t.dataset.blAvatar;n&&(t.checked?G.batchLoreSelected.add(n):G.batchLoreSelected.delete(n),t.closest(`.st-bl-row`)?.classList.toggle(`is-checked`,t.checked),wx())}),e.addEventListener(`click`,async t=>{if(t.target===e){G.batchLoreBusy||xx();return}let n=t.target.closest(`[data-bl-scope]`);if(n&&!G.batchLoreBusy){let e=n.dataset.blScope;e&&e!==G.batchLoreScope&&(await yx(e),G.batchLoreOpen&&!G.batchLoreScanning&&Ex());return}let r=t.target.closest(`[data-bl]`)?.dataset.bl;if(r===`cancel`){if(G.batchLoreBusy){G.batchLoreCancel=!0;let t=e.querySelector(`.st-tm-foot [data-bl="cancel"]`);t instanceof HTMLButtonElement&&(t.disabled=!0,t.textContent=`正在停止…`)}else xx()}else{if(r===`confirm`)return void e5();r===`show-more`&&(G.batchLoreRenderLimit+=120,Tx())}})}function n5(){G.tagMgrEl||a5(),G.tagMgrOpen=!0,G.tagMgrQuery=``,G.tagMgrSelected.clear(),G.tagMgrColorId=null,G.tagMgrEl.classList.add(`is-open`),G.tagMgrEl.setAttribute(`aria-hidden`,`false`),i5()}function r5(){G.tagMgrEl&&(G.tagMgrOpen=!1,G.tagMgrColorId=null,G.tagMgrSelected.clear(),G.tagMgrEl.classList.remove(`is-open`),G.tagMgrEl.setAttribute(`aria-hidden`,`true`))}function i5(){let e=G.tagMgrEl;if(!e||!G.tagMgrOpen)return;let t=m(),n=C(w3(),t),r=G.tagMgrQuery.trim().toLowerCase(),i=r?n.filter(e=>e.name.toLowerCase().includes(r)):n,a=n.filter(e=>e.count===0),o=i.length>0&&i.every(e=>G.tagMgrSelected.has(e.id)),s=e.querySelector(`.st-tm-total`);s&&(s.textContent=`${n.length} 个`);let l=e.querySelector(`.st-tm-search-wrap`);l&&(l.hidden=n.length<6);let u=e.querySelector(`[data-tm="toggle-all"]`);u&&(u.checked=o,u.disabled=i.length===0);let d=e.querySelector(`[data-tm="clean-unused"]`);d&&(d.disabled=a.length===0,d.innerHTML=`<i class="fa-solid fa-broom"></i> 清理空标签（${a.length}）`);let f=e.querySelector(`[data-tm="delete-selected"]`);f&&(f.disabled=G.tagMgrSelected.size===0,f.innerHTML=`<i class="fa-solid fa-trash-can"></i> 批量删除（${G.tagMgrSelected.size}）`);let p=e.querySelector(`.st-tm-list`);p&&(p.innerHTML=i.length===0?`<div class="st-tm-empty">${n.length===0?`还没有标签，在上方输入名称即可创建。`:`没有匹配的标签。`}</div>`:i.map(e=>{let t=G.tagMgrSelected.has(e.id),n=G.tagMgrColorId===e.id?`<div class="st-tm-palette">
                       ${x3.map(t=>`<button type="button" class="st-tm-swatch${e.color===t?` is-active`:``}" data-tm-set-color="${c(e.id)}" data-color="${t}" style="background:${t}" title="选择颜色"></button>`).join(``)}
                       <label class="st-tm-custom-color" title="自定义颜色">
                           <i class="fa-solid fa-eye-dropper"></i>
                           <input type="color" data-tm-color-pick="${c(e.id)}" value="${c(e.color||`#4f8cff`)}">
                       </label>
                       <button type="button" class="st-tm-clear-color" data-tm-set-color="${c(e.id)}" data-color="">清除颜色</button>
                   </div>`:``;return`
                <div class="st-tm-item${t?` is-selected`:``}" data-tm-id="${c(e.id)}">
                    <div class="st-tm-row">
                        <input type="checkbox" class="st-tm-chk" data-tm-chk="${c(e.id)}"${t?` checked`:``}>
                        <button type="button" class="st-tm-color-btn" data-tm-color-toggle="${c(e.id)}" title="点击修改标签颜色" style="${e.color?`background:${c(e.color)}`:``}"></button>
                        <input type="text" class="st-tm-name-in" data-tm-rename="${c(e.id)}" value="${c(e.name)}" aria-label="标签名称">
                        <button type="button" class="st-tm-count${e.count===0?` is-zero`:``}" data-tm-jump="${c(e.name)}" title="在书架中筛选此标签">
                            ${e.count} 张卡
                        </button>
                        ${e.count>0?`<button type="button" class="st-icon-btn st-tm-op" data-tm-unbind="${c(e.id)}" title="清空此标签下的角色绑定（保留标签）">
                                       <i class="fa-solid fa-link-slash"></i>
                                   </button>`:`<span class="st-tm-op-ph"></span>`}
                        <button type="button" class="st-icon-btn st-tm-op is-danger" data-tm-del="${c(e.id)}" title="删除标签「${c(e.name)}」">
                            <i class="fa-solid fa-trash-can"></i>
                        </button>
                    </div>
                    ${n}
                </div>`}).join(``))}function a5(){document.getElementById(E4)?.remove();let e=document.createElement(`div`);e.id=E4,e.className=`st-shell-root`,e.setAttribute(`aria-hidden`,`true`),e.innerHTML=`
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
        </div>`,document.body.appendChild(e),G.tagMgrEl=e;let t=e.querySelector(`.st-tm-new-in`),n=()=>{let e=String(t?.value??``).trim();if(!e)return;let n=a8(e);n?.tag&&(t.value=``,K(n.created?`success`:`info`,n.created?`已创建标签「${n.tag.name}」`:`标签「${n.tag.name}」已存在`),X(),i5())};t?.addEventListener(`keydown`,e=>{e.key===`Enter`&&(e.preventDefault(),n())});let r=e.querySelector(`.st-tm-search`);r?.addEventListener(`input`,()=>{G.tagMgrQuery=r.value,i5()}),e.addEventListener(`click`,async t=>{if(t.target===e){r5();return}let r=t.target.closest(`[data-tm]`)?.dataset.tm;if(r===`close`)return r5();if(r===`create`)return n();if(r===`clean-unused`){let e=C(w3(),m()).filter(e=>e.count===0);if(e.length===0||!await s8(`确定清理全部 ${e.length} 个空标签吗？`,`清理 ${e.length} 个空标签`))return;let t=c8(e.map(e=>e.id));t>0&&K(`success`,`已清理 ${t} 个空标签`);return}if(r===`delete-selected`){let e=[...G.tagMgrSelected];if(e.length===0||!await s8(`确定批量删除选中的 ${e.length} 个标签吗？
不会删除任何角色卡。`,`删除 ${e.length} 个标签`))return;let t=c8(e);t>0&&K(`success`,`已批量删除 ${t} 个标签`);return}let i=t.target.closest(`[data-tm-color-toggle]`);if(i){let e=i.dataset.tmColorToggle;G.tagMgrColorId=G.tagMgrColorId===e?null:e,i5();return}let a=t.target.closest(`[data-tm-set-color]`);if(a){let e=a.dataset.tmSetColor,t=a.dataset.color||``,n=m(),r=(n?.tags??[]).find(t=>t?.id===e);r&&(r.color=t,n.saveSettingsDebounced?.(),X(),i5());return}let o=t.target.closest(`[data-tm-jump]`);if(o){G.filter=`all`,G.selectedFilterTags.clear(),G.selectedFilterTags.add(o.dataset.tmJump),r5(),i6(!1),X();return}let s=t.target.closest(`[data-tm-unbind]`);if(s){let e=s.dataset.tmUnbind,t=(m()?.tags??[]).find(t=>t?.id===e);if(!t||!await s8(`确定移除所有角色卡上的「${t.name}」标签吗？（标签本身会保留）`,`清空关联`))return;K(`success`,`已从 ${l8(e)} 张角色卡移除标签「${t.name}」`);return}let c=t.target.closest(`[data-tm-del]`);c&&await u8(c.dataset.tmDel)}),e.addEventListener(`change`,e=>{if(e.target.matches(`[data-tm="toggle-all"]`)){let t=C(w3(),m()),n=G.tagMgrQuery.trim().toLowerCase(),r=n?t.filter(e=>e.name.toLowerCase().includes(n)):t;if(e.target.checked)for(let e of r)G.tagMgrSelected.add(e.id);else for(let e of r)G.tagMgrSelected.delete(e.id);i5();return}let t=e.target.closest(`[data-tm-chk]`);if(t){let e=t.dataset.tmChk;t.checked?G.tagMgrSelected.add(e):G.tagMgrSelected.delete(e),i5();return}let n=e.target.closest(`[data-tm-color-pick]`);if(n){let e=n.dataset.tmColorPick,t=m(),r=(t?.tags??[]).find(t=>t?.id===e);r&&(r.color=n.value,t.saveSettingsDebounced?.(),X(),i5());return}let r=e.target.closest(`[data-tm-rename]`);if(r){let e=r.dataset.tmRename,t=r.value.trim(),n=m(),i=(n?.tags??[]).find(t=>t?.id===e);if(!i)return;if(!t){r.value=i.name;return}if(t===i.name)return;if((n.tags??[]).find(n=>n?.id!==e&&n?.name?.toLowerCase()===t.toLowerCase())){K(`warning`,`已存在同名标签「${t}」`),r.value=i.name;return}let a=i.name;i.name=t,G.selectedFilterTags.has(a)&&(G.selectedFilterTags.delete(a),G.selectedFilterTags.add(t)),n.saveSettingsDebounced?.(),K(`success`,`标签已重命名为「${t}」`),X(),i5()}})}function o5(e){if(s5(null),e===`batch`)G.onOpenBatchImport?.({tab:`local`});else if(e===`url`)G.onOpenBatchImport?.({tab:`url`});else if(e===`file`){let e=document.getElementById(`character_import_file`);e instanceof HTMLElement&&e.click()}else e===`bind-embedded-worlds`?bx({scope:`all`}):e===`native-manage`&&G.onOpenNativeChars?.()}function s5(e){G.openMenu=e,G.els&&(G.els.sortMenu.classList.toggle(`is-open`,e===`sort`),G.els.importMenu.classList.toggle(`is-open`,e===`import`),G.els.widthMenu?.classList.toggle(`is-open`,e===`width`),G.els.mobTray?.classList.toggle(`has-open-menu`,!!e),e&&Y.isMobile&&(Y.mode===`scroll`?(x6(),Y.scrollCollapsed=!1,Y.scrollAccum=0,E6()):Y.mode===`button`&&!Y.buttonFolded&&(S6(),G.els.mobTray?.classList.remove(`is-mob-tray-folded`),G.els.mainHeading?.classList.remove(`has-mob-tray-scrolled`))),e===`width`&&c5())}function c5(){let e=G.els;if(!e?.widthMenu)return;let t=A(),n=window.innerWidth<=768,r=n?t.cardWidthMobile:t.cardWidthDesktop;e.widthBtnVal&&(e.widthBtnVal.textContent=`${r}px`),e.widthPcIn&&(e.widthPcIn.value=String(t.cardWidthDesktop)),e.widthPcVal&&(e.widthPcVal.textContent=`${t.cardWidthDesktop}px`),e.widthMobIn&&(e.widthMobIn.value=String(t.cardWidthMobile)),e.widthMobVal&&(e.widthMobVal.textContent=`${t.cardWidthMobile}px`),e.widthPcNow&&(e.widthPcNow.hidden=n),e.widthMobNow&&(e.widthMobNow.hidden=!n)}async function l5({resetFilter:e=!1,skipCloseChat:t=!1}={}){if(!G.mounted)return;f_(),tl(),i6(!1),e&&(window.clearTimeout(G.searchFilterTimer),G.searchFilterTimer=0,G.filter=`all`,G.onlyFav=!1,G.selectedFilterTags.clear(),G.query=``,G.els&&(G.els.search.value=``));let n=!t&&t6();n&&(E3(),document.body.classList.add(`st-shelf-exiting`));try{document.body.classList.add(`st-shelf-open`),dr(),g5(!0),o0(`shelf`),document.activeElement instanceof HTMLElement&&document.activeElement.blur(),G.dirty=!1,X(),ib({resetFold:!0,relayoutVirtual:!0}),n&&(await n6({alreadyCaptured:!0}),h6())}finally{n&&!e6&&document.body.classList.remove(`st-shelf-exiting`)}}function u5(){if(!G.mounted)return new Map;f_(),tl(),r5(),rx(),lx(),xx(),p8(),g8(),ex(),tx(),s5(null),x6(),S6(),sb();let e=S_()??new Map;return document.body.classList.remove(`st-shelf-open`),dr(),g5(!1),o0(`read`),e}function Z(){return document.body.classList.contains(`st-shelf-open`)}async function d5(){Z()&&!G.enteringRead&&(T3()>=0||m()?.groupId)&&(await n6(),h6())}function f5(){G.mounted&&(Z()?(G.dirty=!1,X()):G.dirty=!0)}function p5(){G.filter=`all`,G.onlyFav=!1,G.selectedFilterTags.clear(),G.els&&(G.els.mainScroll.scrollTop=0),tb(),X()}function m5(){return G.mounted?G.openMenu?(s5(null),!0):G.batchLoreOpen?(xx(),!0):G.batchDelOpen?(lx(),!0):G.batchTagOpen?(rx(),!0):G.tagMgrOpen?(r5(),!0):ol&&il?.handleBack?.()?!0:nl()?(tl(),!0):!1:!1}function h5(){return!G.mounted||!Z()?!1:G.els?.shelf?.classList.contains(`is-side-open`)?(i6(!1),!0):G.charSelectMode?(p8(),!0):G.tagSelectMode?(g8(),!0):G.query.trim()?(window.clearTimeout(G.searchFilterTimer),G.searchFilterTimer=0,G.query=``,G.els?.search&&(G.els.search.value=``),G.els?.searchClear&&(G.els.searchClear.hidden=!0),Tb(q(),{resetScroll:!0}),!0):G.filter!==`all`||G.onlyFav||G.selectedFilterTags.size>0?(p5(),!0):!1}function g5(e){let t=document.getElementById(`sheld`);t&&(t.inert=e,t.style.visibility=e?`hidden`:``)}function _5(e){let t=e=>{let t=Math.max(180,Math.min(360,Math.round(e)));return G.els?.shelf&&G.els.shelf.style.setProperty(`--st-col-w`,`${t}px`),t};t(A().sidebarWidth),e.addEventListener(`pointerdown`,n=>{n.preventDefault(),e.classList.add(`is-dragging`),e.setPointerCapture?.(n.pointerId);let r=parseInt(getComputedStyle(document.body).getPropertyValue(`--st-rail-w`),10)||64,i=A().sidebarWidth,a=e=>{i=t(e.clientX-r)},o=()=>{e.classList.remove(`is-dragging`),window.removeEventListener(`pointermove`,a),window.removeEventListener(`pointerup`,o),_n(`sidebarWidth`,i)};window.addEventListener(`pointermove`,a),window.addEventListener(`pointerup`,o)})}function v5(){let e=document.createElement(`div`);e.id=T4,e.className=`st-shell-root`,e.setAttribute(`role`,`main`),e.setAttribute(`aria-label`,`角色卡书架`),e.innerHTML=`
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
                        <button type="button" class="st-icon-btn st-mob-menu-btn" data-act="toggle-side" title="展开分类与标签">
                            <i class="fa-solid fa-bars"></i>
                        </button>
                        <h1 class="st-main-title">角色卡</h1>
                        <span class="st-main-count"></span>
                        <button type="button" class="st-update-pill" data-act="open-update" title="发现新版本，点击查看更新" hidden>
                            <span class="st-upd-dot" aria-hidden="true"></span>
                            <i class="fa-solid fa-cloud-arrow-down" aria-hidden="true"></i>
                            <span class="st-upd-pill-txt">发现新版本</span>
                        </button>
                        <button type="button" class="st-mob-fold-btn" data-act="toggle-mob-tray" aria-expanded="true" title="收起工具栏">
                            <i class="fa-solid fa-chevron-up" aria-hidden="true"></i>
                        </button>
                        <button type="button" class="st-char-select-btn" data-act="toggle-char-select" title="多选角色卡">
                            <i class="fa-regular fa-square-check"></i>
                            <span>多选</span>
                        </button>
                    </div>

                    <div class="st-mob-tray">
                        <div class="st-mob-tray-inner">
                            <div class="st-tools">
                        <div class="st-tool-group" data-group="shelf-view">
                        <button type="button" class="st-temp-chat-btn" data-act="temp-chat" title="开始临时聊天（不创建角色卡、不保存记录）">
                            <i class="fa-regular fa-comment-dots"></i>
                            <span>临时聊天</span>
                        </button>

                        <div class="st-view-seg" role="group" aria-label="视图模式">
                            <button type="button" data-view="cover" title="封面墙"><i class="fa-regular fa-image"></i></button>
                            <button type="button" data-view="grid" title="详情网格"><i class="fa-solid fa-table-cells-large"></i></button>
                            <button type="button" data-view="list" title="列表视图"><i class="fa-solid fa-bars-staggered"></i></button>
                        </div>

                        <div class="st-pop-wrap">
                            <button type="button" class="st-width-btn" title="调整卡片宽度">
                                <i class="fa-solid fa-sliders"></i>
                                <span class="st-width-btn-val">156px</span>
                            </button>
                            <div class="st-pop-menu st-width-menu">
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
                            <button type="button" class="st-sort-btn">
                                <span class="st-sort-label">最近聊天</span>
                                <i class="fa-solid fa-chevron-down"></i>
                            </button>
                            <div class="st-pop-menu st-sort-menu">
                                ${S3.map(e=>`<button type="button" data-sort="${e.id}">${e.label}</button>`).join(``)}
                            </div>
                        </div>
                        </div>

                        <div class="st-pop-wrap">
                            <div class="st-split-btn">
                                <button type="button" class="st-split-main" data-import="batch">导入文件</button>
                                <button type="button" class="st-split-caret" title="更多导入方式" aria-label="更多导入选项">
                                    <i class="fa-solid fa-chevron-down"></i>
                                </button>
                            </div>
                            <div class="st-pop-menu st-import-menu">
                                <button type="button" data-import="batch"><i class="fa-solid fa-file-arrow-up"></i>批量导入（角色卡、世界书、预设等）</button>
                                <button type="button" data-import="file"><i class="fa-solid fa-file-import"></i>直接导入角色卡</button>
                                <button type="button" data-import="url"><i class="fa-solid fa-link"></i>从外部链接导入</button>
                                <div class="st-pop-sep"></div>
                                <button type="button" data-import="bind-embedded-worlds"><i class="fa-solid fa-book-bookmark"></i>绑定内嵌世界书</button>
                                <button type="button" data-import="native-manage"><i class="fa-solid fa-address-card"></i>打开角色管理</button>
                            </div>
                        </div>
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
        </div>`,document.body.appendChild(e);let t={shelf:e,searchWrap:e.querySelector(`.st-top-search-wrap`),search:e.querySelector(`.st-top-search input`),searchClear:e.querySelector(`.st-search-clear`),searchPop:e.querySelector(`.st-search-pop`),resumeBtn:e.querySelector(`.st-resume-btn`),resumeImg:e.querySelector(`.st-resume-img`),resumeName:e.querySelector(`.st-resume-name`),skinBtn:e.querySelector(`.st-skin-cycle`),col:e.querySelector(`.st-col`),sideScroll:e.querySelector(`.st-col-scroll`),sideVeil:e.querySelector(`.st-col-veil`),tagBatchBar:e.querySelector(`.st-col-batch-bar`),updatePill:e.querySelector(`.st-update-pill`),updatePillTxt:e.querySelector(`.st-upd-pill-txt`),mainHead:e.querySelector(`.st-main-head`),mainHeading:e.querySelector(`.st-main-heading`),mobFoldBtn:e.querySelector(`.st-mob-fold-btn`),mobTray:e.querySelector(`.st-mob-tray`),mobTrayInner:e.querySelector(`.st-mob-tray-inner`),mobHeadSpacer:e.querySelector(`.st-mob-head-spacer`),charSelectBtn:e.querySelector(`.st-char-select-btn`),charBatchBar:e.querySelector(`.st-char-batch-bar`),dragTrashDock:e.querySelector(`.st-drag-trash-dock`),mobChipsBar:e.querySelector(`.st-mob-chips-bar`),mobChipsToggle:e.querySelector(`.st-mob-chips-toggle`),mobChipsTab:e.querySelector(`.st-mob-chips-tab`),mobChips:e.querySelector(`.st-mob-chips`),activeTagsBar:e.querySelector(`.st-active-tags-bar`),resizer:e.querySelector(`.st-col-resizer`),title:e.querySelector(`.st-main-title`),count:e.querySelector(`.st-main-count`),viewBtns:[...e.querySelectorAll(`.st-view-seg [data-view]`)],widthBtn:e.querySelector(`.st-width-btn`),widthBtnVal:e.querySelector(`.st-width-btn-val`),widthMenu:e.querySelector(`.st-width-menu`),widthPcIn:e.querySelector(`.st-wpop-pc-in`),widthPcVal:e.querySelector(`.st-wpop-pc-val`),widthPcNow:e.querySelector(`.st-wpop-pc-now`),widthMobIn:e.querySelector(`.st-wpop-mob-in`),widthMobVal:e.querySelector(`.st-wpop-mob-val`),widthMobNow:e.querySelector(`.st-wpop-mob-now`),sortBtn:e.querySelector(`.st-sort-btn`),sortLabel:e.querySelector(`.st-sort-label`),sortMenu:e.querySelector(`.st-sort-menu`),importCaret:e.querySelector(`.st-split-caret`),importMenu:e.querySelector(`.st-import-menu`),mainScroll:e.querySelector(`.st-main-scroll`),grid:e.querySelector(`.st-grid`)};G.els=t,_5(t.resizer);let n=[],r=-1,i=0,a={module:`模块`,outline:`分组`,"sub-outline":`子分组`,setting:`设置项`},o=(e,t)=>{let n=String(e??``),r=String(t??``).trim();if(!r)return c(n);let i=r.split(/\s+/).filter(Boolean).sort((e,t)=>t.length-e.length);if(i.length===0)return c(n);let a=RegExp(`(${i.map(e=>e.replace(/[.*+?^${}()|[\]\\]/g,`\\$&`)).join(`|`)})`,`ig`),o=``,s=0;for(let e of n.matchAll(a)){let t=e.index??0;t>s&&(o+=c(n.slice(s,t))),o+=`<mark>${c(e[0])}</mark>`,s=t+e[0].length}return s<n.length&&(o+=c(n.slice(s))),o},s=e=>{let t=[];e.moduleTitle&&t.push(e.moduleTitle),e.outlineTitle&&e.outlineTitle!==e.moduleTitle&&e.outlineTitle!==e.title&&t.push(e.outlineTitle),e.subOutlineTitle&&e.subOutlineTitle!==e.outlineTitle&&e.subOutlineTitle!==e.title&&t.push(e.subOutlineTitle);let n=t.join(` › `);return e.level===`setting`&&e.desc&&e.desc!==n?n?`${n} · ${e.desc}`:e.desc:n||e.desc||e.moduleTitle},l=()=>{clearTimeout(i),i=0,n=[],r=-1,t.searchPop&&(t.searchPop.hidden=!0,t.searchPop.innerHTML=``)},u=()=>{t.searchPop&&t.searchPop.querySelectorAll(`.st-search-hit`).forEach((e,t)=>{let n=t===r;e.classList.toggle(`is-active`,n),n&&e.scrollIntoView?.({block:`nearest`})})},d=()=>{let e=G.query.trim();if(!e||!t.searchPop||document.activeElement!==t.search){e||l();return}let i=hl?pl:null;i?(n=i.searchWorkspaceEntries(e,12),r=-1,n.length===0?l():(t.searchPop.innerHTML=`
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
            </div>`,t.searchPop.hidden=!1)):vl().then(n=>{n&&G.mounted&&document.activeElement===t.search&&G.query.trim()===e&&d()})},f=e=>{let r=n[e];r&&(l(),t.search.blur(),bl(r.moduleId,{forceOpen:!0,target:r}))},p=()=>{clearTimeout(i),G.query.trim()?i=window.setTimeout(()=>{i=0,d()},r3):l()},g=()=>{window.clearTimeout(G.searchFilterTimer),G.query.trim()?G.searchFilterTimer=window.setTimeout(()=>{G.searchFilterTimer=0,Tb(q(),{resetScroll:!0})},r3):(G.searchFilterTimer=0,Tb(q(),{resetScroll:!0}))};t.searchPop?.addEventListener(`mousedown`,e=>{e.preventDefault()}),t.searchPop?.addEventListener(`click`,e=>{let t=e.target.closest(`.st-search-hit`);t&&f(Number(t.dataset.hitIdx))}),t.search.addEventListener(`focus`,()=>{f_(),vl(),G.query.trim()&&d()}),t.search.addEventListener(`input`,()=>{f_(),G.query=t.search.value,t.searchClear.hidden=!G.query,g(),p()}),t.search.addEventListener(`keydown`,e=>{t.searchPop&&!t.searchPop.hidden&&n.length!==0&&(e.key===`ArrowDown`?(e.preventDefault(),r=(r+1)%n.length,u()):e.key===`ArrowUp`?(e.preventDefault(),r=r<=0?n.length-1:r-1,u()):e.key===`Enter`&&r>=0?(e.preventDefault(),f(r)):e.key===`Escape`&&(e.stopPropagation(),l()))}),t.searchClear.addEventListener(`click`,()=>{window.clearTimeout(G.searchFilterTimer),G.searchFilterTimer=0,G.query=``,t.search.value=``,t.searchClear.hidden=!0,l(),t.search.focus(),Tb(q(),{resetScroll:!0})}),document.addEventListener(`pointerdown`,e=>{t.searchPop&&!t.searchPop.hidden&&(t.searchWrap?.contains(e.target)||l())}),t.resumeBtn.addEventListener(`click`,()=>{let e=Number(t.resumeBtn.dataset.resumeIdx),n=t.resumeBtn.dataset.resumeChat||null;Number.isFinite(e)&&e>=0&&t8(e,n)}),t.skinBtn.addEventListener(`click`,()=>{_n(`skin`,function(e){let t=[...a4.values()].filter(e=>e.inTopbarCycle&&!e.locked);return t.length===0?`theme`:t[(t.findIndex(t=>t.id===e)+1+t.length)%t.length].id}(A().skin)),G.onSkinCycle?.(),h6()});let _=e=>{if(!t.updatePill)return;let n=!(!e?.hasUpdate||e?.dismissed);if(t.updatePill.hidden=!n,!n)return;let r=e.remoteVersion&&e.remoteVersion!==`新提交`?`v${e.remoteVersion.replace(/^v/i,``)}`:`新版本`;t.updatePillTxt&&(t.updatePillTxt.textContent=`有更新 ${r}`),t.updatePill.title=`发现 BetterTavern UI ${r}（当前 v${e.localVersion}），点击查看更新`};_(av()),G.unsubUpdater?.(),G.unsubUpdater=ov(_),t.updatePill?.addEventListener(`click`,()=>Tv()),t.mobFoldBtn?.addEventListener(`click`,()=>{Y.isMobile&&Y.mode===`button`&&rb(!Y.buttonFolded,{animate:!0,persist:!0})}),t.mobChipsToggle?.addEventListener(`click`,()=>{T6(!0,{persist:!0,relayoutVirtual:!0})}),t.mobChipsTab?.addEventListener(`click`,()=>{T6(!1,{persist:!0,relayoutVirtual:!0})}),t.charSelectBtn?.addEventListener(`click`,()=>{G.charSelectMode?p8():f8()}),e.querySelector(`[data-act="toggle-side"]`)?.addEventListener(`click`,()=>{i6(!e.classList.contains(`is-side-open`))}),e.querySelector(`[data-act="close-side"]`)?.addEventListener(`click`,()=>i6(!1)),t.sideVeil?.addEventListener(`click`,()=>i6(!1)),G.unbindSwipe?.(),G.unbindSwipe=w4(e,{maxWidth:h3,isOpen:()=>!!G.els?.shelf?.classList.contains(`is-side-open`),canOpen:()=>Z()&&!document.body.classList.contains(`st-ws-open`)&&!document.body.classList.contains(`st-modal-open`)&&!G.tagMgrOpen&&!G.batchTagOpen&&!G.batchDelOpen&&!G.batchLoreOpen&&G.draggingCharAvatars.length===0&&G.draggingTagIds.length===0&&G.openMenu===null,canClose:()=>Z()&&!G.tagMgrOpen&&!G.batchTagOpen&&!G.batchDelOpen&&!G.batchLoreOpen,onOpen:()=>i6(!0),onClose:()=>i6(!1)}),e.querySelector(`[data-act="temp-chat"]`)?.addEventListener(`click`,()=>void r8()),v8(t.grid,{selector:`[data-idx]`,ignoreSelector:`button, input, a, label`,onTrigger:e=>{let t=e.dataset.avatar||w3()[Number(e.dataset.idx)]?.avatar;t&&(G.suppressCardClickUntil=Date.now()+550,G.charSelectMode?m8(t):f8(t))}}),v8(t.sideScroll,{selector:`.st-shelf-tag-item`,ignoreSelector:`button, input`,onTrigger:e=>{let t=e.dataset.tagId;t&&(G.suppressTagClickUntil=Date.now()+550,G.tagSelectMode?_8(t):h8(t))}});let y=e=>{let n=e.target.closest(`[data-quick-del-tag]`);if(n){e.stopPropagation(),u8(n.dataset.quickDelTag);return}let r=e.target.closest(`[data-act]`);if(r){let e=r.dataset.act;if(e===`toggle-tag-select`){G.tagSelectMode?g8():h8();return}if(e===`create-tag`){o8();return}if(e===`manage-tags`){n5();return}}let i=e.target.closest(`[data-tag]`);if(i){if(e.currentTarget===t.sideScroll){if(Date.now()<G.suppressTagClickUntil)return;if(G.tagSelectMode){let t=i.dataset.tagId;t&&_8(t,{shiftKey:e.shiftKey});return}}let n=i.dataset.tag;if(!n)return;G.selectedFilterTags.has(n)?G.selectedFilterTags.delete(n):G.selectedFilterTags.add(n);let r=q();v6(r),Tb(r,{resetScroll:!0});return}let a=e.target.closest(`[data-filter]`);if(a){let e=a.dataset.filter;e===`fav`?G.onlyFav=!G.onlyFav:e===`recent`?G.filter=G.filter===`recent`?`all`:`recent`:(G.filter=`all`,G.onlyFav=!1,G.selectedFilterTags.clear()),i6(!1);let t=q();v6(t),Tb(t,{resetScroll:!0})}};t.sideScroll.addEventListener(`click`,y),t.sideScroll.addEventListener(`keydown`,e=>{if(e.key!==`Enter`&&e.key!==` `)return;let t=e.target.closest(`.st-shelf-tag-item`);t&&!e.target.closest(`button`)&&(e.preventDefault(),t.click())}),t.mobChips?.addEventListener(`click`,y),t.activeTagsBar?.addEventListener(`click`,e=>{if(e.target.closest(`[data-atag-rm-fav]`)){G.onlyFav=!1;let e=q();v6(e),Tb(e,{resetScroll:!0});return}let t=e.target.closest(`[data-atag-rm]`);if(t){G.selectedFilterTags.delete(t.dataset.atagRm);let e=q();v6(e),Tb(e,{resetScroll:!0});return}let n=e.target.closest(`[data-atag-mode]`);if(n)G.tagFilterMode=n.dataset.atagMode===`or`?`or`:`and`,Tb(q(),{resetScroll:!0});else if(e.target.closest(`[data-atag-clear]`)){G.selectedFilterTags.clear(),G.onlyFav=!1,G.filter=`all`;let e=q();v6(e),Tb(e,{resetScroll:!0})}}),t.tagBatchBar?.addEventListener(`click`,async e=>{let t=e.target.closest(`[data-tbar-color]`);if(t){let e=[...G.selectedTagIds];if(e.length===0)return;let n=C8(e,t.dataset.tbarColor||``);G.tagBatchColorOpen=!1,n>0&&K(`success`,`已更新 ${n} 个标签颜色`),v6();return}let n=e.target.closest(`[data-tbar]`)?.dataset.tbar;if(!n)return;if(n===`exit`)return g8();if(n===`toggle-all`){let e=q().tagList;if(e.length>0&&e.every(e=>G.selectedTagIds.has(e.id)))G.selectedTagIds.clear();else for(let t of e)G.selectedTagIds.add(t.id);v6();return}if(n===`color`){G.tagBatchColorOpen=!G.tagBatchColorOpen,y6();return}let r=[...G.selectedTagIds];if(r.length!==0){if(n===`apply-to-chars`)await b8(_6(),g6());else if(n===`merge`)await T8(r);else if(n===`unbind`){if(!await s8(`确定清空选中的 ${r.length} 个标签下的全部角色关联吗？（标签本身会保留）`,`清空关联`))return;K(`success`,`已移除 ${w8(r)} 张角色卡的所选标签`)}else if(n===`delete`){if(!await s8(`确定批量删除选中的 ${r.length} 个标签吗？
不会删除任何角色卡。`,`删除 ${r.length} 个标签`))return;let e=c8(r);e>0&&K(`success`,`已批量删除 ${e} 个标签`),G.selectedTagIds.size===0&&g8()}}}),t.charBatchBar?.addEventListener(`click`,async e=>{let t=e.target.closest(`[data-cbar]`)?.dataset.cbar;if(!t)return;if(t===`exit`)return p8();if(t===`clear`){G.selectedCharAvatars.clear(),d8();return}if(t===`select-all`){let e=G.lastVisibleAvatars;if(e.length>0&&e.every(e=>G.selectedCharAvatars.has(e)))for(let t of e)G.selectedCharAvatars.delete(t);else for(let t of e)G.selectedCharAvatars.add(t);d8();return}if(t===`invert`){let e=G.lastVisibleAvatars;for(let t of e)G.selectedCharAvatars.has(t)?G.selectedCharAvatars.delete(t):G.selectedCharAvatars.add(t);d8();return}let n=g6();if(n.length!==0){if(t===`tags`)return nx();if(t===`bind-embedded-worlds`)bx({scope:`selected`,avatars:n.map(e=>e.avatar).filter(Boolean)});else if(t===`remove-cur-tag`){if(G.selectedFilterTags.size!==1)return;let e=[...G.selectedFilterTags][0],t=(m()?.tags??[]).find(t=>t?.name===e);t&&x8(t,n)}else t===`fav`?await S8(n,!n.every(v)):t===`delete`&&await cx(n.map(e=>e.avatar))}}),t.grid.addEventListener(`dragstart`,e=>{let n=e.target.closest(`[data-idx]`);if(!n||e.target.closest(`button`)){e.preventDefault();return}let r=Number(n.dataset.idx),i=w3()[r];if(!Number.isFinite(r)||!i?.avatar){e.preventDefault();return}let a=G.charSelectMode&&G.selectedCharAvatars.has(i.avatar)?[...G.selectedCharAvatars]:[i.avatar];if(G.draggingCharAvatars=a,e.dataTransfer&&(e.dataTransfer.effectAllowed=`copyMove`,e.dataTransfer.setData(`application/x-st-char-idx`,String(r)),e.dataTransfer.setData(`application/x-st-char-avatars`,JSON.stringify(a)),a.length>1)){let t=y8(`正在拖动 ${a.length} 张角色卡`);try{e.dataTransfer.setDragImage(t,20,18)}catch{}}let o=new Set(a);t.grid.querySelectorAll(`[data-avatar]`).forEach(e=>{o.has(e.dataset.avatar)&&e.classList.add(`is-dragging`)}),document.body.classList.add(`st-dragging-card`),requestAnimationFrame(()=>{G.draggingCharAvatars.length!==0&&(v6(),e8())})}),t.sideScroll.addEventListener(`dragstart`,e=>{let n=e.target.closest(`.st-shelf-tag-item`);if(!n||e.target.closest(`button`)){e.preventDefault();return}let r=n.dataset.tagId;if(!r){e.preventDefault();return}let i=G.tagSelectMode&&G.selectedTagIds.has(r)?[...G.selectedTagIds]:[r];if(G.draggingTagIds=i,e.dataTransfer&&(e.dataTransfer.effectAllowed=`copyMove`,e.dataTransfer.setData(`application/x-st-tag-ids`,JSON.stringify(i)),i.length>1)){let t=y8(`正在拖动 ${i.length} 个标签`);try{e.dataTransfer.setDragImage(t,20,18)}catch{}}let a=new Set(i);t.sideScroll.querySelectorAll(`.st-shelf-tag-item`).forEach(e=>{a.has(e.dataset.tagId)&&e.classList.add(`is-dragging`)}),document.body.classList.add(`st-dragging-tag`),requestAnimationFrame(()=>{G.draggingTagIds.length!==0&&y6()})});let b=()=>{ex(),tx()};t.grid.addEventListener(`dragend`,b),t.sideScroll.addEventListener(`dragend`,b),window.addEventListener(`dragend`,b),window.addEventListener(`blur`,b);let x=e=>{let t=[...G.draggingCharAvatars];if(t.length===0)try{let n=JSON.parse(e.dataTransfer?.getData(`application/x-st-char-avatars`)||`[]`);Array.isArray(n)&&(t=n.filter(Boolean))}catch{}if(t.length===0){let n=Number(e.dataTransfer?.getData(`application/x-st-char-idx`)),r=Number.isFinite(n)?w3()[n]:null;r?.avatar&&(t=[r.avatar])}let n=new Set(t);return w3().filter(e=>e?.avatar&&n.has(e.avatar))},S=e=>{if(G.draggingTagIds.length>0)return[...G.draggingTagIds];try{let t=JSON.parse(e.dataTransfer?.getData(`application/x-st-tag-ids`)||`[]`);return Array.isArray(t)?t.filter(Boolean):[]}catch{return[]}},C=`[data-drop-tag], [data-drop-fav], [data-drop-create-tag]`;t.col.addEventListener(`dragover`,e=>{if(G.draggingCharAvatars.length>0||document.body.classList.contains(`st-dragging-card`)){let n=e.target.closest(C);if(t.col.querySelectorAll(`.is-drop-over`).forEach(e=>{e!==n&&e.classList.remove(`is-drop-over`)}),!n)return;e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect=`copy`),n.classList.add(`is-drop-over`)}else if(G.draggingTagIds.length>0||document.body.classList.contains(`st-dragging-tag`)){let n=e.target.closest(`[data-drop-delete-tags]`),r=e.target.closest(`[data-drop-tag-order]`);if(t.col.querySelectorAll(`.is-drop-over, .is-drop-before, .is-drop-after`).forEach(e=>e.classList.remove(`is-drop-over`,`is-drop-before`,`is-drop-after`)),n){e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect=`move`),n.classList.add(`is-drop-over`);return}if(r&&!G.draggingTagIds.includes(r.dataset.tagId)){e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect=`move`);let t=r.getBoundingClientRect(),n=e.clientY>t.top+t.height/2;r.classList.add(n?`is-drop-after`:`is-drop-before`)}}}),t.col.addEventListener(`dragleave`,e=>{let t=e.target.closest(`${C}, [data-drop-delete-tags], [data-drop-tag-order]`);t&&!t.contains(e.relatedTarget)&&t.classList.remove(`is-drop-over`,`is-drop-before`,`is-drop-after`)}),t.col.addEventListener(`drop`,async e=>{if(G.draggingTagIds.length>0||document.body.classList.contains(`st-dragging-tag`)){let t=S(e),n=e.target.closest(`[data-drop-delete-tags]`),r=e.target.closest(`[data-drop-tag-order]`);if(t.length===0||!n&&!r)return;e.preventDefault(),e.stopPropagation();let i=r?e.clientY>r.getBoundingClientRect().top+r.getBoundingClientRect().height/2:!1,a=r?.dataset.tagId;if(tx(),n){if(await s8(`确定删除拖入的 ${t.length} 个标签吗？
不会删除任何角色卡。`,`删除 ${t.length} 个标签`)){let e=c8(t);e>0&&K(`success`,`已删除 ${e} 个标签`)}return}a&&!t.includes(a)&&E8(t,a,i?`after`:`before`);return}let t=e.target.closest(C);if(!t)return;let n=x(e);if(n.length===0)return;if(e.preventDefault(),e.stopPropagation(),ex(),t.dataset.dropFav){S8(n,!0);return}if(t.dataset.dropCreateTag){o8({attachToChars:n});return}let r=t.dataset.tagId,i=t.dataset.dropTag,a=m(),o=(a?.tags??[]).find(e=>e?.id===r)??(a?.tags??[]).find(e=>e?.name===i);o&&b8([o],n)}),t.dragTrashDock?.addEventListener(`dragover`,e=>{(G.draggingCharAvatars.length!==0||document.body.classList.contains(`st-dragging-card`))&&(e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect=`move`),t.dragTrashDock.classList.add(`is-drop-over`))}),t.dragTrashDock?.addEventListener(`dragleave`,e=>{t.dragTrashDock.contains(e.relatedTarget)||t.dragTrashDock.classList.remove(`is-drop-over`)}),t.dragTrashDock?.addEventListener(`drop`,e=>{let t=x(e);t.length!==0&&(e.preventDefault(),e.stopPropagation(),ex(),cx(t.map(e=>e.avatar)))}),t.grid.addEventListener(`dragover`,e=>{if(G.draggingTagIds.length===0&&!document.body.classList.contains(`st-dragging-tag`))return;let n=e.target.closest(`[data-idx]`);t.grid.querySelectorAll(`.is-tag-drop-target`).forEach(e=>{e!==n&&e.classList.remove(`is-tag-drop-target`)}),n&&(e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect=`copy`),n.classList.add(`is-tag-drop-target`))}),t.grid.addEventListener(`dragleave`,e=>{let t=e.target.closest(`[data-idx]`);t&&!t.contains(e.relatedTarget)&&t.classList.remove(`is-tag-drop-target`)}),t.grid.addEventListener(`drop`,e=>{if(G.draggingTagIds.length===0&&!document.body.classList.contains(`st-dragging-tag`))return;let t=e.target.closest(`[data-idx]`);if(!t)return;let n=S(e);if(n.length===0)return;e.preventDefault(),e.stopPropagation(),tx();let r=Number(t.dataset.idx),i=w3()[r];if(!i?.avatar)return;let a=(m()?.tags??[]).filter(e=>e?.id&&n.includes(e.id));a.length!==0&&b8(a,G.charSelectMode&&G.selectedCharAvatars.has(i.avatar)?g6():[i])}),t.mainScroll.addEventListener(`scroll`,bb,{passive:!0}),Y.buttonFolded=function(){try{return localStorage.getItem(g3)===`1`}catch{return!1}}(),Y.chipsCollapsed=function(){try{return localStorage.getItem(_3)===`1`}catch{return!1}}(),ib({resetFold:!0,relayoutVirtual:!1}),typeof ResizeObserver==`function`&&(J.resizeObs?.disconnect(),J.resizeObs=new ResizeObserver(()=>{G.els&&Z()&&b6()}),J.resizeObs.observe(t.mainScroll),Y.trayResizeObs?.disconnect(),Y.trayResizeObs=new ResizeObserver(()=>{G.els&&Z()&&eb({relayoutVirtual:!0})}),t.mobTrayInner&&Y.trayResizeObs.observe(t.mobTrayInner),Y.pinnedResizeObs?.disconnect(),Y.pinnedResizeObs=new ResizeObserver(()=>{G.els&&Z()&&eb({relayoutVirtual:!1})}),t.mainHead&&Y.pinnedResizeObs.observe(t.mainHead),t.activeTagsBar&&Y.pinnedResizeObs.observe(t.activeTagsBar),t.charBatchBar&&Y.pinnedResizeObs.observe(t.charBatchBar)),G.onWindowResizeHandler=()=>{G.els&&Z()&&(G.els.grid.style.setProperty(`--st-card-w`,`${r6(A())}px`),c5(),ib({resetFold:window.innerWidth>h3,relayoutVirtual:!0}),b6())},window.addEventListener(`resize`,G.onWindowResizeHandler,{passive:!0}),G.onCacheClearedHandler=()=>{Y.buttonFolded=!1,rb(!1,{animate:!1,persist:!1}),T6(!1,{persist:!1,relayoutVirtual:!0})},window.addEventListener(`btu:local-cache-cleared`,G.onCacheClearedHandler);for(let e of t.viewBtns)e.addEventListener(`click`,()=>_n(`view`,e.dataset.view));t.widthBtn?.addEventListener(`click`,e=>{e.stopPropagation(),s5(G.openMenu===`width`?null:`width`)}),t.widthMenu?.addEventListener(`click`,e=>{if(e.stopPropagation(),e.target.closest(`[data-wpop-reset]`)){_n(`cardWidthDesktop`,156),_n(`cardWidthMobile`,108),c5();return}let t=e.target.closest(`[data-wpreset]`);if(t){let e=t.dataset.wpreset;window.innerWidth<=768?_n(`cardWidthMobile`,e===`compact`?92:e===`large`?148:108):_n(`cardWidthDesktop`,e===`compact`?132:e===`large`?204:156),c5()}}),t.widthPcIn?.addEventListener(`input`,()=>{_n(`cardWidthDesktop`,Number(t.widthPcIn.value)),c5()}),t.widthMobIn?.addEventListener(`input`,()=>{_n(`cardWidthMobile`,Number(t.widthMobIn.value)),c5()}),t.sortBtn.addEventListener(`click`,e=>{e.stopPropagation(),s5(G.openMenu===`sort`?null:`sort`)}),t.sortMenu.addEventListener(`click`,e=>{let t=e.target.closest(`[data-sort]`);if(!t)return;let n=t.dataset.sort,r=n===G.sort;n===`random`&&G.randomRanks.clear(),G.sort=n,_n(`shelfSort`,n),s5(null),r&&Tb(q(),{resetScroll:!0})}),e.querySelector(`.st-split-main`).addEventListener(`click`,()=>o5(`batch`)),t.importCaret.addEventListener(`click`,e=>{e.stopPropagation(),s5(G.openMenu===`import`?null:`import`)}),t.importMenu.addEventListener(`click`,e=>{let t=e.target.closest(`[data-import]`);t&&o5(t.dataset.import)}),document.addEventListener(`click`,()=>{G.openMenu&&s5(null)}),t.grid.addEventListener(`click`,e=>{if(Date.now()<G.suppressCardClickUntil){e.preventDefault();return}let t=e.target.closest(`[data-idx]`);if(!t)return;let n=Number(t.dataset.idx),r=t.dataset.avatar||w3()[n]?.avatar;if(G.charSelectMode){e.preventDefault(),e.stopPropagation(),r&&m8(r,{shiftKey:e.shiftKey});return}let i=e.target.closest(`[data-act]`),a=i?.dataset.act;a&&a!==`card`?(e.stopPropagation(),i8(n,a,i)):i8(n,null,null)}),t.grid.addEventListener(`keydown`,e=>{if(e.key!==`Enter`&&e.key!==` `)return;let t=e.target.closest(`[data-idx]`);if(!t||e.target.closest(`button`))return;e.preventDefault();let n=Number(t.dataset.idx);if(G.charSelectMode){let r=t.dataset.avatar||w3()[n]?.avatar;r&&m8(r,{shiftKey:e.shiftKey})}else i8(n,null,null)}),t.grid.addEventListener(`error`,e=>{let t=e.target;t instanceof HTMLImageElement&&t.classList.contains(`st-book-img`)&&t.classList.add(`is-broken`)},!0),document.addEventListener(`keydown`,e=>{e.key===`Escape`&&(G.openMenu?s5(null):G.batchLoreOpen?xx():G.batchDelOpen?lx():G.batchTagOpen?rx():G.tagMgrOpen?r5():nl()?tl():G.charSelectMode?p8():G.tagSelectMode&&g8())});let ee={...A()};Sn(e=>{let t=ee;ee={...e},G.sort=e.shelfSort||`recent`,Number.isFinite(e.sidebarWidth)&&G.els?.shelf&&e.sidebarWidth!==t.sidebarWidth&&G.els.shelf.style.setProperty(`--st-col-w`,`${e.sidebarWidth}px`),(e.cardWidthDesktop!==t.cardWidthDesktop||e.cardWidthMobile!==t.cardWidthMobile)&&G.els?.grid&&(G.els.grid.style.setProperty(`--st-card-w`,`${r6(e)}px`),c5(),Z()&&J.active&&!G.resizeRafId&&(G.resizeRafId=requestAnimationFrame(()=>{G.resizeRafId=0,G.els&&Z()&&J.active&&(J.prefsSnap={...A()},yb({forceFull:!1}))})));let n=e.shelfMobToolbarMode!==t.shelfMobToolbarMode;n&&ib({resetFold:!0,relayoutVirtual:Z()});let r=e.skin!==t.skin||e.skinScope!==t.skinScope||JSON.stringify(e.skinOptions?.[e.skin]||null)!==JSON.stringify(t.skinOptions?.[t.skin]||null),i=e.view!==t.view||e.shelfSort!==t.shelfSort,a=i||e.showBadge!==t.showBadge||e.showTime!==t.showTime;Z()?(r&&(J.strideCache.clear(),h6(),J.active&&(J.prefsSnap={...A()},yb({forceFull:!1}))),a&&Tb(q(),{resetScroll:i})):(a||r||n)&&(G.dirty=!0)}),function(e){return ni.add(e),()=>ni.delete(e)}(()=>{if(G.cachedSnap)for(let e of G.cachedSnap.items)e.stats=ea(e.avatar);Z()&&Tb()})}function y5({onSkinCycle:e,onOpenWorldInfo:t,onOpenBatchImport:n,onOpenNativeChars:r}={}){G.mounted||(G.mounted=!0,G.onSkinCycle=e??null,G.onOpenWorldInfo=t??null,G.onOpenBatchImport=n??null,G.onOpenNativeChars=r??null,document.getElementById(T4)?.remove(),v5(),Tc({onOpenChat:(e,t)=>void t8(e,t),onNewChat:e=>void n8(e),onOpenTimeline:e=>void dl(e),onOpenWorldInfo:e=>G.onOpenWorldInfo?.(e),onOpenNativeChars:()=>G.onOpenNativeChars?.(),onChanged:()=>X()}),ul({onOpenChat:(e,t,n)=>void t8(e,t,n),onChanged:()=>X()}),l5({skipCloseChat:!0}))}function b5(){G.mounted&&(window.clearTimeout(G.searchFilterTimer),G.searchFilterTimer=0,window.clearTimeout(J.fastScrollIdleTimer),J.fastScrollIdleTimer=0,sb(),J.warmedUrls.clear(),G.resizeRafId&&(cancelAnimationFrame(G.resizeRafId),G.resizeRafId=0),J.resizeObs?.disconnect(),J.resizeObs=null,x6(),S6(),Y.trayResizeObs?.disconnect(),Y.trayResizeObs=null,Y.pinnedResizeObs?.disconnect(),Y.pinnedResizeObs=null,Y.trayHeight=0,Y.pinnedExtra=0,Y.scrollCollapsed=!1,Y.scrollFloating=!1,Y.lastScrollTop=0,Y.scrollDir=0,Y.scrollAccum=0,Y.suppressScrollUntil=0,G.onWindowResizeHandler&&(window.removeEventListener(`resize`,G.onWindowResizeHandler),G.onWindowResizeHandler=null),G.onCacheClearedHandler&&(window.removeEventListener(`btu:local-cache-cleared`,G.onCacheClearedHandler),G.onCacheClearedHandler=null),G.unbindSwipe?.(),G.unbindSwipe=null,G.els?.shelf&&(G.els.shelf.style.removeProperty(`--st-mob-tray-h`),G.els.shelf.style.removeProperty(`--st-mob-pinned-extra`),delete G.els.shelf.dataset.mobToolbarMode),G.els?.mobTray?.classList.remove(`is-mob-tray-collapsed`,`is-mob-tray-floating`,`is-mob-tray-folded`,`is-mob-tray-animating`,`has-open-menu`),G.els?.mobChipsBar?.classList.remove(`is-chips-collapsed`),G.els?.mainHeading?.classList.remove(`has-mob-tray-scrolled`,`has-mob-tray-floating`),J.active=!1,J.rows=[],J.strideCache.clear(),J.baseStyleCache.clear(),G.cachedSnap=null,G.lastVisibleRows=[],G.lastVisibleAvatars=[],rl(),fl(),G.tagMgrEl?.remove(),G.tagMgrEl=null,G.tagMgrOpen=!1,G.batchTagEl?.remove(),G.batchTagEl=null,G.batchTagOpen=!1,G.batchDelEl?.remove(),G.batchDelEl=null,G.batchDelOpen=!1,G.batchLoreEl?.remove(),G.batchLoreEl=null,G.batchLoreOpen=!1,G.batchLoreBusy=!1,G.batchLoreScanning=!1,G.batchLoreScanSeq+=1,G.batchLoreItems=[],G.batchLoreBookCache.clear(),G.batchLoreSelected.clear(),G.charSelectMode=!1,G.selectedCharAvatars.clear(),G.tagSelectMode=!1,G.selectedTagIds.clear(),ex(),tx(),G.unsubUpdater?.(),G.unsubUpdater=null,G.els?.shelf.remove(),G.els=null,G.mounted=!1,document.body.classList.remove(`st-shelf-open`,`st-shelf-exiting`),dr(),g5(!1),o0(`read`))}var x5=[{id:`amber`,label:`荧光黄`},{id:`lime`,label:`荧光绿`},{id:`cyan`,label:`荧光青`},{id:`rose`,label:`荧光粉`},{id:`orange`,label:`明橙橘`},{id:`sky`,label:`亮天蓝`},{id:`mint`,label:`薄荷绿`},{id:`lavender`,label:`亮紫罗兰`}],S5=new Set(x5.map(e=>e.id)),C5=`pre, code, style, script, textarea, button, select, input, .mes_reasoning, .note-btu-badge`,w5=160,T5=60,E5=!1,e7=!1,t7=null,n7=null,r7=new Map,i7=[],a7=null;async function o7(){return t7||(t7=await a(()=>import(`/script.js`),[],import.meta.url).catch(()=>null)),t7}async function s7(){return n7||(n7=await a(()=>import(`/scripts/world-info.js`),[],import.meta.url).catch(()=>null)),n7}function c7(){return A().readSelectionToolbar!==!1}function l7(e){let t=0x811c9dc5,n=String(e||``);for(let e=0;e<n.length;e+=1)t^=n.charCodeAt(e),t=Math.imul(t,16777619);return(t>>>0).toString(36)}function u7(e){let t=String(e??``);return`${t.length}:${l7(t.slice(0,80))}:${l7(t.slice(-48))}`}function d7(e){let t=Number(e?.swipe_id);return Number.isInteger(t)&&t>=0?t:0}function f7(e=`m`){return`${e}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,7)}`}function p7({create:e=!1}={}){let t=m(),n=t?.chatMetadata;if(!n||typeof n!=`object`)return{ctx:t,meta:null,marks:[],bookmarks:[]};if(!Array.isArray(n.btu_marks)){if(!e)return{ctx:t,meta:n,marks:[],bookmarks:[]};n.btu_marks=[]}if(!Array.isArray(n.btu_bookmarks)){if(!e)return{ctx:t,meta:n,marks:n.btu_marks,bookmarks:[]};n.btu_bookmarks=[]}return{ctx:t,meta:n,marks:n.btu_marks,bookmarks:n.btu_bookmarks}}function m7(){let e=m();try{if(typeof e?.saveMetadataDebounced==`function`){e.saveMetadataDebounced();return}typeof e?.saveMetadata==`function`&&e.saveMetadata()}catch{}}function h7(){r7=new Map;let{marks:e}=p7({create:!1});for(let t of e){if(!t||typeof t!=`object`||!t.exact)continue;let e=Number(t.mesId);if(!Number.isInteger(e)||e<0)continue;let n=r7.get(e);n||(n=[],r7.set(e,n)),n.push(t)}}function g7(){let{ctx:e,marks:t,bookmarks:n}=p7({create:!1}),r=e?.chat;if(!Array.isArray(r)||r.length===0){r7=new Map;return}let i=!1,a=(e,t)=>{if(!e)return-1;if(Number.isInteger(t)&&t>=0&&t<r.length&&u7(r[t]?.mes)===e)return t;for(let t=0;t<r.length;t+=1)if(u7(r[t]?.mes)===e)return t;return-1};for(let e of t){if(!e||typeof e!=`object`||!e.mesSig)continue;let t=r[e.mesId];if(t&&u7(t.mes)===e.mesSig){e.orphaned&&(delete e.orphaned,i=!0);continue}let n=a(e.mesSig,e.mesId);n>=0&&n!==e.mesId&&(e.mesId=n,delete e.orphaned,i=!0)}for(let e of n){if(!e||typeof e!=`object`||!e.mesSig)continue;let t=r[e.mesId];if(t&&u7(t.mes)===e.mesSig)continue;let n=a(e.mesSig,e.mesId);n>=0&&n!==e.mesId&&(e.mesId=n,i=!0)}h7(),i&&(m7(),a7?.())}function _7(e){return e===`“`||e===`”`?`"`:e===`‘`||e===`’`?`'`:e}function v7(e){let t=[],n=[],r=String(e??``);for(let e=0;e<r.length;e+=1){let i=r[e];/[\s\u200B-\u200D\uFEFF]/.test(i)||(t.push(_7(i)),n.push(e))}return{norm:t.join(``),map:n}}function y7(e,t,n,r,i,a){let o=0;if(r){let n=e.slice(Math.max(0,t-r.length),t),i=0,a=Math.min(n.length,r.length);for(let e=1;e<=a&&n[n.length-e]===r[r.length-e];e+=1)i+=1;o+=i/Math.max(1,r.length)*50}if(i){let r=e.slice(t+n,t+n+i.length),a=0,s=Math.min(r.length,i.length);for(let e=0;e<s&&r[e]===i[e];e+=1)a+=1;o+=a/Math.max(1,i.length)*50}if(Number.isFinite(a)){let n=e.length>0?t/e.length:0;o+=Math.max(0,12-Math.abs(n-a)*18)}return o}function b7(e,t){let n=v7(t?.exact||``).norm;if(!n)return null;let{norm:r,map:i}=v7(e);if(!r)return null;let a=v7(t?.prefix||``).norm,o=v7(t?.suffix||``).norm,s=Number(t?.ratio),c=[],l=r.indexOf(n);for(;l>=0&&c.length<48;)c.push(l),l=r.indexOf(n,l+1);if(c.length===0)return null;let u=c[0];if(c.length>1){let e=-1;for(let t of c){let i=y7(r,t,n.length,a,o,s);i>e&&(e=i,u=t)}}return{start:i[u],end:i[u+n.length-1]+1}}function x7(e){let t=String(e??``),n=[],r=[],i=0,a=!0;for(;i<t.length;){let e=t[i];if(e===`
`||e===`\r`)n.push(e),r.push(i),i+=1,a=!0;else{if(a){let n=t.slice(i).match(/^[ \t]*(?:>+[ \t]*|#{1,6}[ \t]+|[-+*][ \t]+|\d+[.)][ \t]+)/);if(n){i+=n[0].length,a=!1;continue}e!==` `&&e!==`	`&&(a=!1)}if(e===`<`){if(t.startsWith(`<!--`,i)){let e=t.indexOf(`-->`,i+4);i=e>=0?e+3:t.length;continue}let e=t.slice(i).match(/^<\/?[a-zA-Z][^>]*>/);if(e){i+=e[0].length;continue}}e===`\\`&&i+1<t.length&&/[\\`*_{}[\]()#+\-.!~|>"']/.test(t[i+1])?(n.push(t[i+1]),r.push(i+1),i+=2):(e===`*`||e===`_`||e===`~`||e==="`"||(n.push(e),r.push(i)),i+=1)}}return{stripped:n.join(``),indexMap:r}}function S7(e,t){let n=String(e??``);if(!n||!t?.exact)return null;let{stripped:r,indexMap:i}=x7(n),a=b7(r,t);if(a){let e=i[a.start],t=i[a.end-1]+1;if(Number.isInteger(e)&&Number.isInteger(t)&&t>e)return{start:e,end:t}}return b7(n,t)}function C7(e,t){if(!e||!t||e.collapsed)return null;let n=document.createTreeWalker(t,NodeFilter.SHOW_TEXT,{acceptNode(e){let t=e.parentElement;return!t||t.closest(C5)?NodeFilter.FILTER_REJECT:e.nodeValue?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP}}),r=``,i=-1,a=-1,o=[],s;for(;s=n.nextNode();){let e=s.nodeValue.length,t=r.length;r+=s.nodeValue,o.push({node:s,start:t,end:t+e})}if(!r)return null;let c=(t,n,r)=>{if(t.nodeType===Node.TEXT_NODE){let e=o.find(e=>e.node===t);if(e)return e.start+Math.min(n,t.nodeValue.length)}for(let t=0;t<o.length;t+=1){let n=o[t];try{let t=e.comparePoint(n.node,0),i=e.comparePoint(n.node,n.node.nodeValue.length);if(!r&&i>=0)return n.start;r&&t<=0&&(a=n.end)}catch{}}return r?a:-1};if(i=c(e.startContainer,e.startOffset,!1),a=c(e.endContainer,e.endOffset,!0),i<0||a<=i){let t=String(e.toString()||``).trim();if(!t)return null;let n=r.indexOf(t);if(n<0)return{exact:t,prefix:``,suffix:``,ratio:.5};i=n,a=n+t.length}let l=r.slice(i,a).trim();if(!l)return null;let u=r.slice(i,a).search(/\S/),d=i+Math.max(0,u),f=d+l.length;return{exact:l,prefix:r.slice(Math.max(0,d-18),d),suffix:r.slice(f,Math.min(r.length,f+18)),ratio:r.length>0?d/r.length:0}}function w7(e,t,n,r){let i=document.createTreeWalker(e,NodeFilter.SHOW_TEXT,{acceptNode(e){let t=e.parentElement;return!t||t.closest(C5)?NodeFilter.FILTER_REJECT:e.nodeValue?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP}}),a=0,o=[],s;for(;s=i.nextNode();){let e=s.nodeValue.length,r=a,i=a+e;if(a=i,i<=t)continue;if(r>=n)break;let c=Math.max(0,t-r),l=Math.min(e,n-r);l>c&&o.push({node:s,localStart:c,localEnd:l})}if(o.length===0)return!1;let c=S5.has(r.color)?r.color:`amber`,l=!!(r.note&&String(r.note).trim()),u=null;for(let{node:e,localStart:t,localEnd:n}of o){let i=e.nodeValue,a=document.createDocumentFragment();t>0&&a.appendChild(document.createTextNode(i.slice(0,t)));let o=document.createElement(`mark`);o.className=`note-btu-hl note-btu-c-${c}${l?` note-btu-has-note`:``}`,o.setAttribute(`data-btu-mark-id`,r.id),o.setAttribute(`data-btu-color`,c),l&&o.setAttribute(`data-btu-has-note`,`1`),o.textContent=i.slice(t,n),a.appendChild(o),u=o,n<i.length&&a.appendChild(document.createTextNode(i.slice(n))),e.replaceWith(a)}if(l&&u?.parentNode){let e=document.createElement(`span`);e.className=`note-btu-badge`,e.setAttribute(`data-btu-note-id`,r.id),e.setAttribute(`title`,String(r.note).trim().slice(0,120));let t=document.createElement(`i`);t.className=`fa-regular fa-comment-dots`,t.setAttribute(`aria-hidden`,`true`),e.appendChild(t),u.after(e)}return!0}function T7(e){let t=document.createTreeWalker(e,NodeFilter.SHOW_TEXT,{acceptNode(e){let t=e.parentElement;return!t||t.closest(C5)?NodeFilter.FILTER_REJECT:e.nodeValue?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP}}),n=``,r;for(;r=t.nextNode();)n+=r.nodeValue;return n}function E7(e,t){if(!E5||!c7()||!e||t?.isSystem||t?.isReasoning)return e;let n=Number(t?.messageId);if(!Number.isInteger(n)||n<0)return e;let r=r7.get(n);if(!r||r.length===0)return e;let i=m()?.chat?.[n];if(!i)return e;let a=d7(i),o=r.filter(e=>Number(e.swipeId??0)===a);if(o.length===0)return e;try{let t=document.createElement(`template`);t.innerHTML=e;for(let e of o){let n=b7(T7(t.content),e);n&&w7(t.content,n.start,n.end,e)}return t.innerHTML}catch(t){return console.warn(`[BetterTavern UI] 渲染划词高亮失败:`,t),e}}async function e9(e){let t=Number(e);if(!Number.isInteger(t)||t<0)return;let n=m(),r=n?.chat?.[t];if(r)try{if(h()){let e=await o7();if(typeof e?.rerenderChatMessage==`function`&&e?.isBoundedChatSurfaceView?.()){e.rerenderChatMessage(t);return}}if(typeof n?.updateMessageBlock==`function`){n.updateMessageBlock(t,r,{rerenderMessage:!0});return}(await o7())?.updateMessageBlock?.(t,r,{rerenderMessage:!0})}catch(e){console.warn(`[BetterTavern UI] 重绘楼层失败:`,e)}}function t9(){let{marks:e}=p7({create:!1});return[...e]}function n9(e){let{marks:t}=p7({create:!1});return t.find(t=>t.id===e)||null}function r9(e,t){let n=m()?.chat?.[e];if(!n||!t?.exact)return null;let r=d7(n),i=(r7.get(Number(e))||[]).filter(e=>Number(e.swipeId??0)===r),a=v7(t.exact).norm;return a&&(i.find(e=>v7(e.exact).norm===a&&(!t.prefix||!e.prefix||e.prefix.slice(-8)===t.prefix.slice(-8)))||i.find(e=>{let t=v7(e.exact).norm;return t.includes(a)||a.includes(t)}))||null}async function i9({id:e=``,mesId:t,anchor:n,color:r=`amber`,note:i=``,type:a=``}){let{ctx:o,marks:s}=p7({create:!0}),c=o?.chat?.[t];if(!c||!n?.exact)return null;let l=S5.has(r)?r:`amber`,u=String(i??``).trim(),d=a||(u?`note`:`highlight`),f=d7(c),p=u7(c.mes),m=e?s.find(t=>t.id===e):null;return m?(m.color=l,m.note=u,m.type=u?`note`:d,m.updatedAt=Date.now()):(m={id:f7(`hl`),type:d,color:l,mesId:Number(t),swipeId:f,mesSig:p,exact:n.exact,prefix:n.prefix||``,suffix:n.suffix||``,ratio:Number.isFinite(n.ratio)?Number(n.ratio.toFixed(4)):0,note:u,createdAt:Date.now()},s.push(m)),h7(),m7(),a7?.(),await e9(t),m}async function a9(e){let{marks:t}=p7({create:!1}),n=t.findIndex(t=>t.id===e);if(n<0)return!1;let[r]=t.splice(n,1);return h7(),m7(),a7?.(),r&&await e9(r.mesId),!0}function o9(){let{bookmarks:e}=p7({create:!1});return[...e]}function s9(e,t=``){let{ctx:n,bookmarks:r}=p7({create:!0}),i=Number(e),a=n?.chat?.[i];if(!a)return null;let o=d7(a),s=u7(a.mes),c=String(a.mes||``).replace(/<[^>]+>/g,` `).replace(/[*_`~#>-]+/g,` `).replace(/\s+/g,` `).trim().slice(0,72),l=r.find(e=>e.mesId===i&&e.swipeId===o);if(l)return t.trim()&&(l.label=t.trim()),l.updatedAt=Date.now(),m7(),a7?.(),l;let u={id:f7(`bm`),mesId:i,swipeId:o,mesSig:s,label:t.trim()||`第 ${i+1} 楼`,preview:c,createdAt:Date.now()};return r.push(u),m7(),a7?.(),u}function c9(e){let{bookmarks:t}=p7({create:!1}),n=t.findIndex(t=>t.id===e);return n<0?!1:(t.splice(n,1),m7(),a7?.(),!0)}function l9(e){let t=m()?.chat?.[e?.mesId];if(!t)return{valid:!1,reason:`missing-floor`,swipeMismatch:!1};let n=d7(t);if(Number(e.swipeId??0)!==n)return{valid:!1,reason:`swipe-mismatch`,swipeMismatch:!0,curSwipe:n};let{stripped:r}=x7(t.mes),i=b7(r,e)||b7(t.mes,e);return{valid:!!i,reason:i?`ok`:`edited`,swipeMismatch:!1}}function u9(){return new Promise(e=>requestAnimationFrame(()=>e()))}function d9(e,t){let n=e.value||``,r=n.slice(0,t),i=Math.max(1,n.split(`
`).length),a=getComputedStyle(e),o=parseFloat(a.lineHeight)||(parseFloat(a.fontSize)||14)*1.45,s=parseFloat(a.paddingTop)||0,c=Math.max(160,e.clientWidth-(parseFloat(a.paddingLeft)||0)-(parseFloat(a.paddingRight)||0)),l=Math.max(7,(parseFloat(a.fontSize)||14)*.72),u=Math.max(12,Math.floor(c/l)),d=0;for(let e of r.split(`
`))d+=Math.max(1,Math.ceil((e.length+1)/u));let f=s+Math.max(0,d-1)*o,p=Math.max(0,e.scrollHeight-e.clientHeight);return i>1&&e.scrollHeight>o*2?Math.min(Math.max(0,e.scrollHeight-o),f):Math.min(p,f)}async function f9(e,t,n=null){let r=Number(e);if(!m()?.chat?.[r])return!1;let i=document.getElementById(`chat`),a=i?.querySelector(`.mes[mesid="${r}"]`),o=a?.querySelector(`.mes_edit`);if(!(o instanceof HTMLElement))return!1;let s=i?i.scrollTop:0,c=Number.isFinite(n)?n:(window.innerHeight||780)*.36;o.click();let l=null;for(let e=0;e<8;e+=1){await u9();let e=a.querySelector(`#curEditTextarea`);if(e instanceof HTMLTextAreaElement){l=e;break}}if(!l)return!1;let u=S7(l.value,t);try{l.focus({preventScroll:!0})}catch{l.focus()}u&&l.setSelectionRange(u.start,u.end);let d=()=>{if(!i||!l.isConnected)return;let e=u?d9(l,u.start):0;l.scrollHeight>l.clientHeight+8&&(l.scrollTop=Math.max(0,e-l.clientHeight*.35));let t=l.getBoundingClientRect().top+(e-l.scrollTop)-c;Math.abs(t)>14&&(i.scrollTop=Math.max(0,i.scrollTop+t))};i&&Math.abs(i.scrollTop-s)>40&&(i.scrollTop=s),d();let f=window.visualViewport;if(f){let e=!1,t=()=>{e=!0},n=()=>{e||d()};i?.addEventListener(`touchstart`,t,{once:!0,passive:!0}),f.addEventListener(`resize`,n,{passive:!0}),window.setTimeout(()=>{f.removeEventListener(`resize`,n),i?.removeEventListener(`touchstart`,t)},650)}return!0}function p9(e){return String(e??``).replace(/<[^>]+>/g,` `).replace(/[*_`~#>]+/g,``).replace(/\s+/g,` `).trim()}function m9(e,{maxResults:t=w5}={}){let n=String(e??``).trim();if(!n)return[];let r=n.toLowerCase(),i=m()?.chat;if(!Array.isArray(i)||i.length===0)return[];let a=[];for(let e=i.length-1;e>=0;--e){let o=i[e];if(!o||typeof o.mes!=`string`)continue;let s=p9(o.mes),c=s.toLowerCase().indexOf(r);if(c<0)continue;let l=Math.max(0,c-26),u=Math.min(s.length,c+n.length+52),d=`${l>0?`…`:``}${s.slice(l,u)}${u<s.length?`…`:``}`;if(a.push({mesId:e,isUser:!!o.is_user,name:o.name||(o.is_user?`我`:`角色`),snippet:d,matchStart:c-l+ +(l>0),matchLen:n.length,sendDate:o.send_date||``}),a.length>=t)break}return a}async function h9(){let e=m(),t=new Set,n=e?.characters?.[e?.characterId],r=n?.data?.extensions?.world;r&&t.add(r);let i=await s7(),a=String(n?.avatar||``).replace(/\.[^.]+$/,``);if(a&&Array.isArray(i?.world_info?.charLore)){let e=i.world_info.charLore.find(e=>e?.name===a);if(Array.isArray(e?.extraBooks))for(let n of e.extraBooks)n&&t.add(n)}let o=e?.chatMetadata?.world_info;if(o&&t.add(o),Array.isArray(i?.selected_world_info))for(let e of i.selected_world_info)e&&t.add(e);return[...t]}async function g9(e,{maxResults:t=T5}={}){let n=String(e??``).trim().toLowerCase();if(!n)return[];let r=await s7();if(typeof r?.loadWorldInfo!=`function`)return[];let i=await h9(),a=[];for(let e of i){let i=null;try{i=await r.loadWorldInfo(e)}catch{continue}let o=i?.entries;if(o&&typeof o==`object`)for(let r of Object.values(o)){if(!r||r.disable)continue;let i=Array.isArray(r.key)?r.key.join(`, `):String(r.key||``),o=String(r.comment||``),s=String(r.content||``);if((i.toLowerCase().includes(n)||o.toLowerCase().includes(n)||s.toLowerCase().includes(n))&&(a.push({bookName:e,uid:r.uid,title:o||i||`条目 #${r.uid}`,keys:i,content:s.slice(0,180)}),a.length>=t))return a}}return a}function _9(e,{markId:t=``,query:n=``}={}){if(!e)return;let r=e;if(t){let n=e.querySelector(`.note-btu-hl[data-btu-mark-id="${CSS.escape(t)}"]`);n&&(r=n)}r.scrollIntoView({behavior:`smooth`,block:`center`}),e.classList.remove(`st-btu-jump-flash`),e.offsetWidth,e.classList.add(`st-btu-jump-flash`),window.setTimeout(()=>e.classList.remove(`st-btu-jump-flash`),1700),t&&r!==e&&(r.classList.remove(`st-btu-mark-flash`),r.offsetWidth,r.classList.add(`st-btu-mark-flash`),window.setTimeout(()=>r.classList.remove(`st-btu-mark-flash`),1700)),n&&(e.dataset.btuJumpQuery=n,window.setTimeout(()=>delete e.dataset.btuJumpQuery,1800))}async function v9(e,{swipeId:t=null,markId:n=``,query:r=``}={}){let i=Number(e),a=m(),o=a?.chat;if(!Array.isArray(o)||!o[i])return!1;let s=document.getElementById(`chat`);if(!s)return!1;let c=s.querySelector(`.mes[mesid="${i}"]`);if(!c){let e=await o7();if(h()&&e?.isBoundedChatSurfaceView?.()&&typeof e?.jumpBoundedChatSurfaceToMessage==`function`)c=e.jumpBoundedChatSurfaceToMessage(i);else if(typeof e?.showMoreMessages==`function`){let t=s.querySelector(`.mes[mesid]`),n=t?Number(t.getAttribute(`mesid`)):o.length,r=Math.max(1,n-i+4);await e.showMoreMessages(r),c=s.querySelector(`.mes[mesid="${i}"]`)}}return c?(Number.isInteger(t)&&t>=0&&d7(o[i])!==t&&Array.isArray(o[i].swipes)&&t<o[i].swipes.length&&(typeof a?.swipe?.to==`function`&&await a.swipe.to(null,void 0,{forceMesId:i,forceSwipeId:t,source:`swipe_picker`}),c=s.querySelector(`.mes[mesid="${i}"]`)||c),_9(c,{markId:n,query:r}),!0):!1}function y9({onChange:e}={}){a7=typeof e==`function`?e:null,E5=!0;let t=m();if(!e7&&t?.messageFormatter?.addHook)try{let e=t.messageFormatter.order?.LATE??90,n=t.messageFormatter.stage?.AFTER_MARKDOWN??`afterMarkdown`;t.messageFormatter.addHook(E7,{stage:n,order:e}),e7=!0}catch(e){console.warn(`[BetterTavern UI] 注册 MessageFormatter 钩子失败:`,e)}h7(),x9();let n=t?.eventSource,r=t?.eventTypes;if(n&&r&&i7.length===0){let e=()=>{g7()},t=()=>{g7()},i=()=>{a7?.()};for(let[a,o]of[[`CHAT_CHANGED`,e],[`MESSAGE_DELETED`,t],[`MESSAGE_SWIPED`,i],[`MESSAGE_EDITED`,i]]){let e=r[a];e&&(n.on(e,o),i7.push([n,e,o]))}}}function b9(){E5=!1,a7=null;for(let[e,t,n]of i7)try{e.removeListener?.(t,n)}catch{}i7=[],r7=new Map}function x9(){if(!E5||!c7()||r7.size===0)return;let e=document.getElementById(`chat`);if(!e)return;let t=m();for(let n of e.querySelectorAll(`:scope > .mes[mesid]`)){let e=Number(n.getAttribute(`mesid`));if(!r7.has(e))continue;let r=t?.chat?.[e];if(!r)continue;let i=d7(r);r7.get(e).some(e=>Number(e.swipeId??0)===i)&&(n.querySelector(`.note-btu-hl`)||e9(e))}}var S9=`BetterTavern UI`,C9=`better-tavern-ui:native-theme-migrated:v2`,w9=`better-tavern-ui:native-theme-revs:v1`,T9=`/* BetterTavern Built-in Theme:`,E9=0,eS=null,tS=!1,nS=new Map;function rS(e){let t=0x811c9dc5,n=String(e??``);for(let e=0;e<n.length;e+=1)t^=n.charCodeAt(e),t=Math.imul(t,16777619);return(t>>>0).toString(36)}function iS(e,t=null){return e?.nativeThemeRev!==void 0&&e?.nativeThemeRev!==null?String(e.nativeThemeRev):rS(t?.custom_css??``)}function aS(e,t,n=null){let r=iS(e,n),i=String(t?.variant??e?.defaultOptions?.variant??``).trim();return`${e?.id||`skin`}:${i||`default`}:${r}`}function oS(e,t,{overrideName:n=``}={}){if(typeof e?.buildNativeTheme!=`function`)return null;let r=e.buildNativeTheme(t);if(!r||typeof r!=`object`)return null;let i={...r},a=String(r.name||`BetterTavern - ${e.label}`);i.name=n?String(n).trim():S9;let o=aS(e,t,i),s=String(i.custom_css??``);return s=s.includes(`[btu-rev:`)?s.replace(/\[btu-rev:[^\]]*\]/g,`[btu-rev:${o}]`):`${T9} ${i.name} [btu-rev:${o}] */
${s}`,i.custom_css=s,{themeObj:i,expectedRev:o,defaultExportName:a}}function sS(e,t,{managed:n=!0}={}){if(n&&typeof e?.buildNativeTheme==`function`)return S9;if(typeof e?.getNativeThemeName==`function`){let n=e.getNativeThemeName(t);if(n)return String(n)}return e?.nativeThemeName?String(e.nativeThemeName):typeof e?.buildNativeTheme==`function`?String(e.buildNativeTheme(t)?.name||``):``}function cS(e){let t=String(e??``).trim();return t?t===`BetterTavern UI`||function(e){return h4().has(String(e??``))}(t):!1}function lS(){try{let e=localStorage.getItem(w9);if(!e)return{};let t=JSON.parse(e);return t&&typeof t==`object`&&!Array.isArray(t)?t:{}}catch{return{}}}function uS(e,t){if(e&&t)try{let n=lS();if(n[e]===String(t))return;n[e]=String(t),localStorage.setItem(w9,JSON.stringify(n))}catch{}}async function dS(e){let t=globalThis.__TAURITAVERN_PANEL_RUNTIME__,n=document.getElementById(`user-settings-block`),r=n?.dataset?.ttRuntimeSlotId||`panel:user-settings-block`,i=!!(t&&n?.isConnected&&r&&typeof t.setVisible==`function`),a=!1;if(i&&(!document.getElementById(`themes`)||!document.getElementById(`customCSS`)))try{t.setVisible(r,!0),t.reconcile?.(),a=!0;let e=Date.now()+480;for(;!document.getElementById(`themes`)&&Date.now()<e;)await new Promise(e=>window.setTimeout(e,30))}catch{}try{return await e()}finally{if(a&&n?.isConnected&&!n.classList.contains(`openDrawer`)&&!n.classList.contains(`st-ws-hosted`))try{t.setVisible(r,!1),t.reconcile?.()}catch{}}}function fS(){let e=document.getElementById(`themes`);return e instanceof HTMLSelectElement?[...e.options].map(e=>String(e.value??``)).filter(Boolean):[]}function pS(e,t=document.getElementById(`themes`)){return String(e?.power_user?.theme||m()?.powerUserSettings?.theme||(t instanceof HTMLSelectElement?t.value:``)||``).trim()}async function mS(){try{return await a(()=>import(`/scripts/power-user.js`),[],import.meta.url)}catch{return null}}function hS(e,t,n){if(typeof n?.getThemeObject!=`function`)return t;let r=n.getThemeObject(e);for(let e of Object.keys(t))Object.hasOwn(r,e)&&(r[e]=t[e]);return r.name=e,r}async function gS(e,t,n){try{let r=m(),i=hS(e,t,n);return!!(await fetch(`/api/themes/save`,{method:`POST`,headers:r?.getRequestHeaders?r.getRequestHeaders():{"Content-Type":`application/json`},body:JSON.stringify(i)})).ok}catch(e){return console.warn(`[BetterTavern UI] 保存内置主题失败:`,e),!1}}var _S=[[`main_text_color`,`--SmartThemeBodyColor`],[`italics_text_color`,`--SmartThemeEmColor`],[`underline_text_color`,`--SmartThemeUnderlineColor`],[`quote_text_color`,`--SmartThemeQuoteColor`],[`blur_tint_color`,`--SmartThemeBlurTintColor`],[`chat_tint_color`,`--SmartThemeChatTintColor`],[`user_mes_blur_tint_color`,`--SmartThemeUserMesBlurTintColor`],[`bot_mes_blur_tint_color`,`--SmartThemeBotMesBlurTintColor`],[`shadow_color`,`--SmartThemeShadowColor`],[`border_color`,`--SmartThemeBorderColor`]];function vS(e,t){if(!e?.name||typeof e.custom_css!=`string`)return!1;let n=t?.power_user;if(n&&n.theme!==e.name)return!1;let r=String(n?.custom_css??``).trim();if(r&&!r.startsWith(T9))return!1;let i=!1,a=document.documentElement?.style;for(let[t,r]of _S){let o=e[t];if(typeof o==`string`&&o&&(n&&n[t]!==o&&(n[t]=o,i=!0),a)){if(a.setProperty(r,o),t===`main_text_color`){let e=o.match(/\(([^)]+)\)/)?.[1]?.split(`,`).map(e=>e.trim())||[];e.length>=3&&(a.setProperty(`--SmartThemeCheckboxBgColorR`,e[0]),a.setProperty(`--SmartThemeCheckboxBgColorG`,e[1]),a.setProperty(`--SmartThemeCheckboxBgColorB`,e[2]),e[3]!==void 0&&a.setProperty(`--SmartThemeCheckboxBgColorA`,e[3]))}else t===`blur_tint_color`&&document.querySelector(`meta[name=theme-color]`)?.setAttribute(`content`,o)}}if(r===e.custom_css.trim())return i;let o=document.getElementById(`customCSS`);o instanceof HTMLTextAreaElement&&(o.value=e.custom_css,o.dispatchEvent(new Event(`input`,{bubbles:!0}))),n&&n.custom_css!==e.custom_css&&(n.custom_css=e.custom_css);let s=document.getElementById(`custom-style`);return s&&s.textContent!==e.custom_css&&(s.textContent=e.custom_css),!0}async function yS(e,t,{currentNativeTheme:n=``,puMod:r=null,overrideName:i=``}={}){let a=oS(e,t,{overrideName:i});if(!a?.themeObj?.name)return{ok:!1,themeObj:null,expectedRev:``};let{themeObj:o,expectedRev:s}=a,c=o.name,l=r||await mS();if(fS().includes(c)){let e=lS()[c],t=n===c?String(l?.power_user?.custom_css??``):``,r=n===c&&t.trimStart().startsWith(T9)&&!t.includes(`[btu-rev:${s}]`);return(e!==s||r)&&await gS(c,o,l)&&(uS(c,s),nS.set(c,{themeObj:o,expectedRev:s}),n===c&&vS(o,l)),{ok:!0,themeObj:o,expectedRev:s}}let u=document.getElementById(`ui_preset_import_file`);if(u instanceof HTMLInputElement&&typeof DataTransfer==`function`)try{let e=new File([JSON.stringify(o,null,2)],`${c}.json`,{type:`application/json`}),t=new DataTransfer;t.items.add(e),u.files=t.files,E9+=1;try{u.dispatchEvent(new Event(`change`,{bubbles:!0}))}finally{E9=Math.max(0,E9-1)}let n=Date.now()+4e3;for(;Date.now()<n;){if(fS().includes(c))return uS(c,s),{ok:!0,themeObj:o,expectedRev:s};await new Promise(e=>window.setTimeout(e,60))}}catch(e){console.warn(`[BetterTavern UI] 通过原生导入管道安装内置主题失败，尝试直接保存:`,e)}if(!await gS(c,o,l))return{ok:!1,themeObj:o,expectedRev:s};let d=document.getElementById(`themes`);if(d instanceof HTMLSelectElement&&![...d.options].some(e=>e.value===c)){let e=document.createElement(`option`);e.value=c,e.textContent=c,d.appendChild(e)}return uS(c,s),nS.set(c,{themeObj:o,expectedRev:s}),{ok:!0,themeObj:o,expectedRev:s}}async function bS(e){if(!e)return!1;let t=document.getElementById(`themes`),n=await mS();E9+=1;try{if(t instanceof HTMLSelectElement&&[...t.options].some(t=>t.value===e))try{let r=globalThis.jQuery||globalThis.$;typeof r==`function`?r(t).val(e).trigger(`change`):(t.value=e,t.dispatchEvent(new Event(`change`,{bubbles:!0})));let i=pS(n,t);if(!i||i===e)return!0}catch(e){console.warn(`[BetterTavern UI] 触发 #themes 切换异常:`,e)}if(typeof n?.applyGlobalTheme==`function`)try{return n.applyGlobalTheme(e),!0}catch(e){console.warn(`[BetterTavern UI] applyGlobalTheme 失败:`,e)}return!1}finally{E9=Math.max(0,E9-1)}}var xS=Promise.resolve();function SS({skin:e,skinScope:t,userAction:n=!1,prevNativeTheme:r=``}={}){let i={switched:!1,targetName:``};return xS=xS.catch(()=>{}).then(async()=>{let a=A(),o=m4(e??a.skin),s=(t??a.skinScope)===`shell`?`shell`:`all`,c=!!(o?.capabilities?.reader&&typeof o.buildNativeTheme==`function`&&s===`all`);return await dS(async()=>{let e=await mS(),t=pS(e,document.getElementById(`themes`));if(c){let n=_4(o,vn(o.id)),r=sS(o,n);if(!r)return;t&&!cS(t)&&a.prevNativeTheme!==t&&_n(`prevNativeTheme`,t);let{ok:s,themeObj:c,expectedRev:l}=await yS(o,n,{currentNativeTheme:t,puMod:e});if(s&&t!==r&&await bS(r)&&(i={switched:!0,targetName:r}),s&&c){let t=String(e?.power_user?.custom_css??``);(nS.has(r)||t.trimStart().startsWith(T9)&&!t.includes(`[btu-rev:${l}]`))&&vS(c,e)}}else if(n&&cS(t)){let e=fS(),n=String(r||A().prevNativeTheme||``).trim(),a=n&&!cS(n)&&(e.length===0||e.includes(n))&&n||e.find(e=>/^Default\b/i.test(e)&&!cS(e))||e.find(e=>!cS(e))||``;a&&a!==t&&await bS(a)&&(i={switched:!0,targetName:a})}}),i})}async function CS(){let e=A(),t=m4(e.skin);if(!t?.capabilities?.reader||e.skinScope===`shell`||typeof t.buildNativeTheme!=`function`)return!1;let n=_4(t,vn(t.id)),r=S9,i=aS(t,n);if(i&&lS()[r]===i)return!1;let a=!1;return await(xS=xS.catch(()=>{}).then(async()=>{await dS(async()=>{if(fS().length===0)return;let e=await mS(),i=document.getElementById(`themes`),o=String(e?.power_user?.theme||(i instanceof HTMLSelectElement?i.value:``)||``).trim();if(o!==r)return;let{ok:s}=await yS(t,n,{currentNativeTheme:o,puMod:e});a=s})})),a}function wS(e){if(E9>0)return;let t=e.target;if(!(t instanceof HTMLSelectElement)||t.id!==`themes`)return;let n=String(t.value||``).trim();if(!n)return;let r=A(),i=m4(r.skin);if(!i?.capabilities?.reader||r.skinScope===`shell`||sS(i,_4(i,vn(i.id)))===n)return;let a=g4(n);a?(_n(`skin`,a.skin.id),a.optionsPatch&&yn(a.skin.id,a.optionsPatch)):(_n(`prevNativeTheme`,n),_n(`skinScope`,`shell`)),eS?.({selectedName:n,matchedSkinId:a?.skin?.id||``})}function TS({onExternalThemeChange:e}={}){eS=typeof e==`function`?e:null,tS||(tS=!0,document.addEventListener(`change`,wS,!1))}function ES(){tS&&(document.removeEventListener(`change`,wS,!1),tS=!1),eS=null}async function eC({skinId:e=A().skin,customName:t=``}={}){let n=m4(e);if(!n?.capabilities?.reader||typeof n.buildNativeTheme!=`function`)return{ok:!1,name:``,reason:`当前主题不包含酒馆阅读页独立包`};let r=_4(n,vn(n.id)),i=oS(n,r),a=String(t||i?.defaultExportName||`BetterTavern - ${n.label}`).trim(),o={ok:!1,name:a};return await(xS=xS.catch(()=>{}).then(async()=>{await dS(async()=>{let e=await mS(),{ok:t}=await yS(n,r,{currentNativeTheme:pS(e),puMod:e,overrideName:a});t&&(o={ok:!0,name:a})})})),o}async function tC(){try{if(localStorage.getItem(C9)===`1`)return!1}catch{}let e=A(),t=m4(e.skin);if(!(t?.capabilities?.reader&&e.skinScope!==`shell`)){try{localStorage.setItem(C9,`1`)}catch{}return!1}let n=!1;return await dS(async()=>{if(fS().length!==0){await SS({skin:t.id,skinScope:`all`,userAction:!1}),n=!0;try{localStorage.setItem(C9,`1`)}catch{}}}),n}var nC=import.meta.url,rC=nC.lastIndexOf(`/dist/`),iC=new URL(rC>=0?nC.slice(0,rC+1):`../`,nC),aC=rC>=0?new URL(`dist/`,iC):iC,oC=`st-modern-skin-vars`,sC=`.st-shell-root`,cC=`:is(dialog.popup, .popup, #dialogue_popup, #select_chat_popup, #character_popup, #completion_prompt_manager_popup, #movingDivs, #logprobsViewer, .select2-container--open, .select2-dropdown, #options, #extensionsMenu, #character_context_menu, #export_format_popup, .list-group, .actionButtonsModal)`,lC=0,uC=``,dC=``,fC=new Set,pC=new Set,Q={seq:0,skinId:``,keepBehindWorkspace:!1,keepInReader:!1,container:null,controller:null,payload:null,paused:!0,bodyObserver:null,visListener:null,motionMql:null,motionListener:null};function mC(){try{return!!window.matchMedia?.(`(prefers-reduced-motion: reduce)`)?.matches}catch{return!1}}function hC(){let e=document.body;return e?!e.classList.contains(`st-shelf-open`)&&Q.keepInReader&&!!Q.skinId&&e.dataset.rdSkin===Q.skinId:!1}function gC(){let e=document.body;if(!e||document.hidden)return!0;let t=e.classList.contains(`st-shelf-open`),n=hC();return!!(!t&&!n||e.classList.contains(`st-ws-open`)&&(!t||!Q.keepBehindWorkspace)||e.classList.contains(`st-modal-open`)||e.classList.contains(`st-vgrid-scrolling`))}function _C(){if(Q.bodyObserver?.disconnect(),Q.bodyObserver=null,Q.visListener&&(document.removeEventListener(`visibilitychange`,Q.visListener),Q.visListener=null),Q.motionMql&&Q.motionListener)try{Q.motionMql.removeEventListener?.(`change`,Q.motionListener)}catch{}Q.motionMql=null,Q.motionListener=null}function vC(){let e=Q.controller,t=gC(),n=mC(),r=hC(),i=!!Q.payload?.reducedMotion,a=!!Q.payload?.inReader;if(Q.payload&&(n!==i||r!==a)){Q.payload={...Q.payload,reducedMotion:n,inReader:r};try{e?.update?.(Q.payload)}catch{}}if(t!==Q.paused){Q.paused=t;try{e?.setPaused?.(t)}catch{}}}function yC(){_C(),document.body&&typeof MutationObserver==`function`&&(Q.bodyObserver=new MutationObserver(()=>vC()),Q.bodyObserver.observe(document.body,{attributes:!0,attributeFilter:[`class`,`data-rd-skin`]})),Q.visListener=()=>vC(),document.addEventListener(`visibilitychange`,Q.visListener);try{let e=window.matchMedia?.(`(prefers-reduced-motion: reduce)`)??null;e&&(Q.motionMql=e,Q.motionListener=()=>vC(),e.addEventListener?.(`change`,Q.motionListener))}catch{}}function bC(){Q.seq+=1;let e=Q.controller;if(Q.controller=null,Q.skinId=``,Q.keepBehindWorkspace=!1,Q.keepInReader=!1,Q.container=null,Q.payload=null,Q.paused=!0,_C(),e&&typeof e.destroy==`function`)try{e.destroy()}catch{}document.body&&`skinFxManaged`in document.body.dataset&&delete document.body.dataset.skinFxManaged}function xC(e=null,t=null){let n=A(),r=m4(e??n.skin),i=n.fxLevel===`static`||n.fxLevel===`off`?n.fxLevel:`dynamic`,a=document.querySelector(`#st-shelf > .st-shelf-fx`);if(!r||typeof r.mountFx!=`function`||i===`off`||!(a instanceof HTMLElement)){bC();return}let o=b4(r,t??vn(r.id)),s=!!r.keepFxBehindWorkspace,c=!!r.keepFxInReader,l=document.body,u=!!(l&&!l.classList.contains(`st-shelf-open`)&&c&&l.dataset.rdSkin===r.id),d={skinId:r.id,options:o.options,variant:o.variant,fxLevel:i,reducedMotion:mC(),inReader:u};if(l&&l.dataset.skinFxManaged!==`1`&&(l.dataset.skinFxManaged=`1`),Q.skinId===r.id&&Q.container===a){Q.keepBehindWorkspace=s,Q.keepInReader=c;let e=gC();if(Q.payload=d,Q.paused=e,Q.controller)try{Q.controller.update?.(d),Q.controller.setPaused?.(e)}catch{}return}bC();let f=++Q.seq;Q.skinId=r.id,Q.keepBehindWorkspace=s,Q.keepInReader=c,Q.container=a,Q.payload=d,Q.paused=gC(),document.body&&(document.body.dataset.skinFxManaged=`1`),yC();let p={getState:()=>Q.payload||d,isPaused:()=>gC()};Promise.resolve().then(()=>r.mountFx(a,p)).then(e=>{if(f!==Q.seq||!a.isConnected){try{e?.destroy?.()}catch{}return}Q.controller=e||null;let t=gC();if(Q.paused=t,e)try{e.update?.(Q.payload||d),e.setPaused?.(t)}catch{}}).catch(e=>{f===Q.seq&&(console.warn(`[BetterTavern UI] 皮肤特效挂载失败，已降级为静态外观:`,e),document.body&&`skinFxManaged`in document.body.dataset&&delete document.body.dataset.skinFxManaged)})}function SC(e){for(let t of[...pC])try{t(e)}catch{}}function CC(e){return typeof e==`function`?(pC.add(e),()=>pC.delete(e)):()=>{}}function wC(e,t,n={}){let r=e===`light`,i=t[`--sh-fg`]||(r?`#181c24`:`#ececf2`),a=t[`--sh-fg2`]||(r?`#525a68`:`rgba(236, 236, 242, 0.72)`),o=t[`--sh-accent`]||(r?`#0066cc`:`#4e94ff`),s=t[`--sh-accent-fg`]||o,c=t[`--sh-primary-fg`]||`#ffffff`,l=t[`--sh-line-strong`]||(r?`#cdd3df`:`rgba(255, 255, 255, 0.16)`),u=t[`--sh-bg-solid`]||(r?`#f7f8fa`:`#1f2027`),d=t[`--sh-bg-side`]||u,f=t[`--sh-bg-main`]||u,p=t[`--sh-bg-card`]||u,m=t[`--sh-bg-card-hover`]||p,h=t[`--sh-bg-input`]||d,g=t[`--sh-hover`]||(r?`rgba(15, 23, 42, 0.05)`:`rgba(255, 255, 255, 0.07)`);return{...r?{"--sh-scroll-thumb":`#7d7e87`,"--sh-scroll-thumb-hover":`#676872`,"--SmartThemeBodyColor":i,"--SmartThemeEmColor":a,"--SmartThemeUnderlineColor":o,"--SmartThemeQuoteColor":s,"--SmartThemeBorderColor":l,"--SmartThemeBlurTintColor":p,"--SmartThemeChatTintColor":d,"--SmartThemeUserMesBlurTintColor":h,"--SmartThemeBotMesBlurTintColor":p,"--SmartThemeShadowColor":`transparent`,"--SmartThemeCheckboxTickColor":c,"--active":o,"--black30a":`rgba(15, 23, 42, 0.045)`,"--black50a":`rgba(15, 23, 42, 0.075)`,"--black70a":`rgba(15, 23, 42, 0.12)`,"--black90a":`rgba(15, 23, 42, 0.18)`,"--grey10":`#e5e8ef`,"--grey30":`#d0d5e0`,"--grey30a":`rgba(15, 23, 42, 0.08)`,"--grey50":`#9aa3b2`,"--grey70":`#6b7280`,"--grey7070a":`rgba(15, 23, 42, 0.14)`,"--greyCAIbg":h,"--white20a":`rgba(15, 23, 42, 0.05)`,"--white30a":`rgba(15, 23, 42, 0.09)`,"--white50a":`rgba(15, 23, 42, 0.48)`,"--white70a":`rgba(15, 23, 42, 0.72)`,"--white100":i,"--main-text-color":i,"--italics-text-color":a,"--quote-text-color":s,"--code-bg-color":h,"--code-text-shadow":`transparent`,"--chat-tint-color":f,"--blur-tint-color":d,"--border-color":l,"--button-hover-bg":g,"--button-hover-border":o,"--extensions_settings-box-shadow":`transparent`}:{"--sh-scroll-thumb":`#7d7e87`,"--sh-scroll-thumb-hover":`#93949f`,"--SmartThemeBodyColor":i,"--SmartThemeEmColor":o,"--SmartThemeUnderlineColor":s,"--SmartThemeQuoteColor":o,"--SmartThemeBorderColor":l,"--SmartThemeBlurTintColor":p,"--SmartThemeChatTintColor":u,"--SmartThemeUserMesBlurTintColor":p,"--SmartThemeBotMesBlurTintColor":f,"--SmartThemeShadowColor":`transparent`,"--SmartThemeCheckboxTickColor":c,"--active":o,"--black30a":`rgba(0, 0, 0, 0.24)`,"--black50a":`rgba(0, 0, 0, 0.42)`,"--black70a":`rgba(0, 0, 0, 0.62)`,"--black90a":`rgba(0, 0, 0, 0.8)`,"--grey10":`#2b313a`,"--grey30":`#3d4551`,"--grey30a":`rgba(220, 226, 238, 0.1)`,"--grey50":`#6e7580`,"--grey70":`#9da3ac`,"--grey7070a":`rgba(220, 226, 238, 0.16)`,"--greyCAIbg":d,"--white20a":`rgba(220, 226, 238, 0.08)`,"--white30a":`rgba(220, 226, 238, 0.14)`,"--white50a":`rgba(220, 226, 238, 0.5)`,"--white70a":`rgba(220, 226, 238, 0.74)`,"--white100":i,"--main-text-color":i,"--italics-text-color":o,"--quote-text-color":o,"--code-bg-color":h,"--code-text-shadow":`transparent`,"--chat-tint-color":u,"--blur-tint-color":p,"--border-color":l,"--button-hover-bg":m,"--button-hover-border":o,"--extensions_settings-box-shadow":`transparent`},...n&&typeof n==`object`?n:null}}function TC(){let e=document.getElementById(oC);if(e instanceof HTMLStyleElement)return e;e=document.createElement(`style`),e.id=oC,e.dataset.stModernSkinVars=`1`;let t=document.head.querySelector(`link[data-st-modern-skin-css]`);return t?document.head.insertBefore(e,t):document.head.appendChild(e),e}function EC(e){if(!e||typeof e!=`object`)return{};let t={};return e.aspectRatio&&(t[`--st-card-aspect`]=String(e.aspectRatio)),e.radiusCard&&(t[`--st-r-card`]=String(e.radiusCard)),e.cardGap&&(t[`--st-card-gap`]=String(e.cardGap)),e.cardBorder&&(t[`--st-card-border`]=String(e.cardBorder)),e.cardShadow&&(t[`--st-card-shadow`]=String(e.cardShadow)),t}function ew(e,t,n=null){if(!e||!t?.vars){document.getElementById(oC)?.remove();return}let r=t.tone===`light`?`light`:`dark`,i={...t.vars||{},...n?.variant?.vars||{},...EC(n?.shelfLayout)},a={"--sh-bg-bar-float":i[`--sh-bg-rail`]||i[`--sh-bg-card`]||i[`--sh-bg-solid`],"--sh-bg-drawer":i[`--sh-bg-side`]||i[`--sh-bg-solid`],"--sh-bg-popover":i[`--sh-bg-card`]||i[`--sh-bg-solid`],"--sh-bg-modal":i[`--sh-bg-main`]||i[`--sh-bg-solid`],"--sh-bar-blur":`none`,...i,...wC(r,i,t.nativeOverrides)},o=[`    color-scheme: ${r};`];for(let[e,t]of Object.entries(a))e.startsWith(`--`)&&t!=null&&t!==``&&o.push(`    ${e}: ${t};`);let s=[[`body.st-modern[data-sh-skin='${e}'] ${sC},`,`body.st-modern[data-popup-skin='${e}'] ${cC} {`,...o,`}`].join(`
`)];if(t.readerVars&&typeof t.readerVars==`object`){let n=[];for(let[e,r]of Object.entries(t.readerVars))e.startsWith(`--`)&&r!=null&&r!==``&&n.push(`    ${e}: ${r};`);n.length>0&&s.push([`body.st-modern[data-rd-skin='${e}'] {`,...n,`}`].join(`
`))}let c=s.join(`

`),l=TC();l.textContent!==c&&(l.textContent=c)}function tw(){let e=document.body;if(e){for(let t of fC)e.removeAttribute(t);fC.clear()}}function nw(e,t,n=null){let r=document.body;if(!r)return;let i=n||b4(e,t),a=A().fxLevel||`dynamic`,o=new Map;i.variant?.id&&o.set(`data-skin-variant`,i.variant.id),i.surfaceStyle&&i.surfaceStyle!=="default"&&o.set(`data-skin-surface`,i.surfaceStyle),i.iconSet&&i.iconSet!=="default"&&o.set(`data-skin-icon-set`,i.iconSet),o.set(`data-fx-level`,a),a!==`off`&&i.fxPreset&&i.fxPreset!==`none`&&o.set(`data-skin-fx`,i.fxPreset);let s=[i.variant?.bodyAttrs,typeof e?.getBodyAttrs==`function`?e.getBodyAttrs(i.options,i.variant):null];for(let e of s)if(e&&typeof e==`object`)for(let[t,n]of Object.entries(e)){if(!t||n==null||n===``)continue;let e=t.startsWith(`data-`)?t:`data-skin-${t}`;o.set(e,String(n))}for(let e of[...fC])o.has(e)||(r.removeAttribute(e),fC.delete(e));for(let[e,t]of o)r.getAttribute(e)!==t&&r.setAttribute(e,t),fC.add(e)}function rw(e=null){for(let t of document.head.querySelectorAll(`link[data-st-modern-skin-css], link[data-st-modern-theme]`))t!==e&&t.remove()}function iw(e,{forceReload:t=!1,cacheBust:n=``}={}){let r=++lC,i=e?.capabilities?.shell&&e.shellCss?String(e.shellCss):``;if(!i)return dC=uC=``,rw(),Promise.resolve();let a=new URL(i,aC).href,o=document.head.querySelector(`link[data-st-modern-skin-css='${e.id}']`);if(!t&&o&&uC===e.id&&dC===a)return rw(o),Promise.resolve();let s=n||Date.now().toString(36),c=document.createElement(`link`);return c.rel=`stylesheet`,c.dataset.stModernSkinCss=e.id,c.href=`${a}?b=${encodeURIComponent(s)}`,new Promise(t=>{let n=n=>{r===lC?(n&&(uC=e.id,dC=a,rw(c)),t()):(c.remove(),t())};c.onload=()=>n(!0),c.onerror=()=>{console.warn(`[BetterTavern UI] 皮肤样式表加载失败:`,i),n(!1)},document.head.appendChild(c)})}function aw(e=A()){try{let t=m4(e?.skin);if(t?.capabilities?.shell&&typeof t.getBootBg==`function`){let n=b4(t,e?.skinOptions?.[t.id]),r=t.getBootBg(n.options,n.variant);if(r)return r}let n=getComputedStyle(document.body).backgroundColor;if(n&&n!==`rgba(0, 0, 0, 0)`&&n!==`transparent`)return n}catch{}return`#1e1f22`}function ow(){bC(),lC+=1,dC=uC=``,document.getElementById(oC)?.remove(),rw(),tw(),document.body&&(delete document.body.dataset.shSkin,delete document.body.dataset.rdSkin,delete document.body.dataset.popupSkin,document.body.classList.remove(`st-skin-popup`))}function sw(e=A().skin,t=null,{silent:n=!1}={}){let r=m4(e),i=b4(r,t??(r?vn(r.id):{}));if(!r?.capabilities?.shell){ew(null,null),nw(r,i.options,i);return}let a=typeof r.resolveTokens==`function`?r.resolveTokens(i.options,i.variant):null;if(ew(r.id,a,i),nw(r,i.options,i),xC(r.id,i.options),!n&&t===null){let e=A().skinScope===`shell`?`shell`:`all`;SC({phase:`tokens`,skinId:r.id,variantId:i.variant?.id||``,scope:e})}}function cw({onThemeReady:e,syncNative:t=!1,forceReloadCss:n=!1,cacheBust:r=``,prevNativeTheme:i=``}={}){let a=A(),o=m4(a.skin),s=a.skinScope===`shell`?`shell`:`all`,c=!!o?.capabilities?.shell,l=!!o?.capabilities?.reader,u=c?o.id:``,d=l&&s===`all`?o.id:``;document.body&&(u?document.body.dataset.shSkin!==u&&(document.body.dataset.shSkin=u):`shSkin`in document.body.dataset&&delete document.body.dataset.shSkin,d?document.body.dataset.rdSkin!==d&&(document.body.dataset.rdSkin=d):`rdSkin`in document.body.dataset&&delete document.body.dataset.rdSkin);let f=b4(o,vn(o.id));if(c){let e=typeof o.resolveTokens==`function`?o.resolveTokens(f.options,f.variant):null;ew(o.id,e,f),nw(o,f.options,f)}else ew(``,null),nw(o,f.options,f);dr(),xC(o.id,f.options),SC({phase:`sync`,skinId:o.id,variantId:f.variant?.id||``,scope:s,nativeSwitched:!1});let p=iw(o,{forceReload:n,cacheBust:r}),m=t?SS({skin:o.id,skinScope:s,userAction:!0,prevNativeTheme:i}).catch(()=>({switched:!1,targetName:``})):Promise.resolve({switched:!1,targetName:``});return Promise.all([p.catch(()=>{}),m]).then(([,t])=>{let n=!!t?.switched;SC({phase:`ready`,skinId:o.id,scope:s,nativeSwitched:n}),e?.()})}var lw=`__btuNav`,uw=`__btuBackGuard`,dw=2e3,fw=350,pw=50,mw=[`pointerdown`,`pointerup`,`touchend`,`click`,`keydown`],hw=[[`dialogue_popup`,`dialogue_popup_cancel`],[`dialogue_popup`,`dialogue_popup_ok`],[`select_chat_popup`,`select_chat_cross`],[`character_popup`,`character_cross`],[`dialogue_del_mes_cancel`,`dialogue_del_mes_cancel`],[`logprobsViewer`,`logprobsViewerClose`]],gw=[`dialogue_popup`,`select_chat_popup`,`character_popup`,`dialogue_del_mes_cancel`,`logprobsViewer`];function _w(e){return!!e&&typeof e==`object`&&!Array.isArray(e)}function vw(e,t=0){if(t>6||!e||typeof e!=`object`)return e;if(e instanceof Date)return new Date(e.getTime());if(Array.isArray(e))return e.map(e=>vw(e,t+1));let n={};for(let r of Object.keys(e))n[r]=vw(e[r],t+1);return n}function yw(e,t,n=0){if(Object.is(e,t))return!0;if(n>6||!e||!t||typeof e!=`object`||typeof t!=`object`)return!1;if(e instanceof Date||t instanceof Date)return e instanceof Date&&t instanceof Date&&Object.is(e.getTime(),t.getTime());if(Array.isArray(e)!==Array.isArray(t))return!1;if(Array.isArray(e)){if(e.length!==t.length)return!1;for(let r=0;r<e.length;r+=1)if(!yw(e[r],t[r],n+1))return!1;return!0}let r=Object.keys(e),i=Object.keys(t);if(r.length!==i.length)return!1;for(let i of r)if(!Object.prototype.hasOwnProperty.call(t,i)||!yw(e[i],t[i],n+1))return!1;return!0}function bw(e){if(!_w(e))return{};let t={};for(let n of Object.keys(e))n!==lw&&n!==uw&&(t[n]=vw(e[n]));return t}function xw(e,t){let n=Object.keys(t);if(e==null)return n.length===0;if(!_w(e))return!1;let r=0;for(let n of Object.keys(e))if(n!==lw&&n!==uw&&(r+=1,!Object.prototype.hasOwnProperty.call(t,n)||!yw(e[n],t[n])))return!1;return r===n.length}function Sw(e,t){return{...vw(e),[lw]:t}}function Cw(e,t){if(!_w(e))return null;let n=e[lw];return!_w(n)||n.sid!==t?null:n}function ww(e,t=globalThis){if(!e||typeof e.getClientRects!=`function`||e.getClientRects().length===0)return!1;try{return t.getComputedStyle(e).visibility!==`hidden`}catch{return!0}}function Tw(e=globalThis){let t=Number(e?.innerWidth??0),n=Number(e?.navigator?.maxTouchPoints??0);if(t>0&&t<=900||n>0)return!0;try{if(e?.matchMedia?.(`(pointer: coarse)`)?.matches||e?.matchMedia?.(`(any-pointer: coarse)`)?.matches)return!0}catch{}return!1}function Ew(e=globalThis){let t=e?.navigator?.userActivation;return!t||t.isActive!==!1}function eT(e={}){let t=e.win??globalThis,n=e.doc??globalThis.document,r=e.isBooted??(()=>!0),i=e.isTauriTavern??(()=>!1),a=e.isShelfOpen??(()=>!1),o=e.openShelf??(()=>{}),s=e.handleChromeBack??(()=>!1),c=e.handleReaderToolsBack??(()=>!1),l=e.handleOnboardingBack??(()=>!1),u=e.handleUpdaterModalBack??(()=>!1),d=e.isImporterOpen??(()=>!1),f=e.closeImporter??(()=>{}),p=e.handleShelfModalBack??(()=>!1),m=e.handleWorkspaceBack??(()=>!1),h=e.closeThirdPartyNativeDrawers??(()=>!1),g=e.handleShelfBack??(()=>!1),_=e.notifyExitHint??(e=>{try{t.toastr?.info?.(e,``,{timeOut:1800})}catch{}}),v={installed:!1,sid:``,initialForeignSnapshot:{},baseStamped:!1,baseForeignSnapshot:{},baseHistoryLength:0,guardArmed:!1,guardGen:0,guardHistoryLength:0,origTauriBack:null,hasTauriBackHook:!1,popstateHandler:null,interactionHandler:null,pendingTauriHistoryBack:!1,pendingTauriBackTimer:0,lastExitBackAt:0};function y(){try{return t.history?.state??null}catch{return null}}function b(){try{return Number(t.history?.length??0)}catch{return 0}}function x(e,t){let n=Cw(e,v.sid);return!n||n.role!==t?!1:xw(e,v.baseForeignSnapshot)}function S(){if(v.baseStamped)return!0;if(typeof t.history?.replaceState!=`function`)return!1;let e=bw(y());try{return t.history.replaceState(Sw(e,{sid:v.sid,role:`base`,gen:0}),``),v.baseStamped=!0,v.baseForeignSnapshot=e,v.baseHistoryLength=b(),!0}catch{return!1}}function C(){if(typeof t.history?.pushState!=`function`||!v.baseStamped&&!S()||!x(y(),`base`))return!1;try{let e=v.guardGen+1;return t.history.pushState(Sw(v.baseForeignSnapshot,{sid:v.sid,role:`guard`,gen:e}),``),v.guardGen=e,v.guardArmed=!0,v.guardHistoryLength=b(),!0}catch{return!1}}function ee(){v.pendingTauriBackTimer&&(t.clearTimeout?.(v.pendingTauriBackTimer),v.pendingTauriBackTimer=0),v.pendingTauriHistoryBack=!1}function w(){if(typeof t.history?.back!=`function`)return!1;let e=b();if(e<=1)return!1;let n=y();if(v.guardArmed)return!(x(n,`guard`)||x(n,`base`));if(v.baseStamped){if(x(n,`base`)||x(n,`guard`))return!1;if(e>v.baseHistoryLength||Cw(n,v.sid)?.role===`base`&&e>=pw)return!0}return!1}function T(){if(!n?.querySelectorAll)return[];let e=[];try{e=Array.from(n.querySelectorAll(`dialog[open]:modal:not([closing])`))}catch{e=Array.from(n.querySelectorAll(`dialog.popup[open]:not([closing])`))}return e.filter(e=>ww(e,t))}function te(){return n?.querySelectorAll?Array.from(n.querySelectorAll(`dialog[open]:not([closing])`)).filter(e=>ww(e,t)):[]}function ne(e){if(!e)return!1;let t=e.querySelector?.(`.popup-button-close`);return t&&typeof t.click==`function`?(t.click(),!0):typeof e.close==`function`&&(e.close(),!0)}function E(){if(!n?.getElementById)return!1;for(let[e,r]of hw){let i=n.getElementById(e),a=n.getElementById(r);if(ww(i,t)&&a&&typeof a.click==`function`)return a.click(),!0}return!1}function D(){if(!n?.querySelectorAll)return!1;let e=n.querySelectorAll(`#movingDivs .floating_panel_close`);for(let n of e)if(ww(n,t))return!0;let r=n.querySelectorAll(`.openDrawer:not(.pinnedOpen)`);for(let e of r)if(!e.closest?.(`#st-workspace`)&&ww(e,t))return!0;return ww(n.getElementById?.(`options`),t)||ww(n.getElementById?.(`extensionsMenu`),t)||n.querySelector?.(`.extraMesButtons.visible`)?!0:Array.from(n.querySelectorAll(`.actionButtonsModal`)).some(e=>ww(e,t))}function re(){if(!n)return!1;let e=Array.from(n.querySelectorAll?.(`#movingDivs .floating_panel_close`)??[]);for(let n=e.length-1;n>=0;--n)if(ww(e[n],t))return e[n].click(),!0;return n.documentElement&&typeof t.MouseEvent==`function`&&(n.documentElement.dispatchEvent(new t.MouseEvent(`mousedown`,{bubbles:!0})),n.documentElement.dispatchEvent(new t.MouseEvent(`click`,{bubbles:!0}))),!0}function O({fromTauriBridge:e=!1,skipForeignHistory:i=!1}={}){if(!r())return!1;let y=T();if(y.length>0){let t=y[y.length-1],n=te();return e&&typeof v.origTauriBack==`function`&&n.length>0&&n[n.length-1]===t?!!v.origTauriBack():ne(t)}if(n?.getElementById&&gw.some(e=>ww(n.getElementById(e),t)))return E();if(e&&!i&&w()){ee(),v.pendingTauriHistoryBack=!0,typeof t.setTimeout==`function`&&(v.pendingTauriBackTimer=t.setTimeout(()=>{v.pendingTauriBackTimer=0,v.pendingTauriHistoryBack=!1},fw));try{return t.history.back(),!0}catch{ee()}}if(c()||s()||l()||u())return!0;if(d())return f(),!0;if(p()||m()||h())return!0;let b=te();if(b.length>0)return ne(b[b.length-1]);if(!a())return D()?typeof v.origTauriBack==`function`?!!v.origTauriBack():re():(o(),!0);if(g())return!0;if(e){let e=Date.now();return e-v.lastExitBackAt<dw?(v.lastExitBackAt=0,!1):(v.lastExitBackAt=e,_(`再按一次返回退出应用`),!0)}return!1}function ie(e){v.installed&&r()&&e?.isTrusted&&(v.guardArmed||Tw(t)&&Ew(t)&&(v.baseStamped||xw(y(),v.initialForeignSnapshot)&&S())&&x(y(),`base`)&&(v.lastExitBackAt=0,C()))}function ae(){if(!v.installed||!r())return;let e=y(),n=v.pendingTauriHistoryBack?(ee(),!0):!1;if(x(e,`guard`))v.guardArmed=!0;else if(x(e,`base`)&&(v.guardArmed||n)){if(v.guardArmed=!1,n)O({fromTauriBridge:!0,skipForeignHistory:!0});else if(O({fromTauriBridge:!1}))Ew(t)&&C();else if(i())Ew(t)&&C();else if(Tw(t)){let e=Date.now();e-v.lastExitBackAt>=dw?(v.lastExitBackAt=e,_(`再滑动一次返回离开页面`)):v.lastExitBackAt=0}}}return{install:function(){if(!v.installed){v.installed=!0,v.sid=`btu-${typeof globalThis.crypto?.randomUUID==`function`?globalThis.crypto.randomUUID():`${Date.now().toString(36)}-${Math.random().toString(36).slice(2,10)}`}`,v.initialForeignSnapshot=bw(y()),v.baseStamped=!1,v.baseForeignSnapshot={},v.baseHistoryLength=0,v.guardArmed=!1,v.guardGen=0,v.guardHistoryLength=0,v.lastExitBackAt=0,ee(),(i()||typeof t.__TAURITAVERN_HANDLE_BACK__==`function`)&&(v.origTauriBack=typeof t.__TAURITAVERN_HANDLE_BACK__==`function`?t.__TAURITAVERN_HANDLE_BACK__:null,v.hasTauriBackHook=!0,t.__TAURITAVERN_HANDLE_BACK__=()=>O({fromTauriBridge:!0})),Tw(t)&&(S(),Ew(t)&&C()),v.interactionHandler=ie;for(let e of mw)t.addEventListener?.(e,v.interactionHandler,{capture:!0,passive:!0});v.popstateHandler=ae,t.addEventListener?.(`popstate`,v.popstateHandler)}},uninstall:function(){if(v.installed){if(v.installed=!1,ee(),v.hasTauriBackHook){if(typeof v.origTauriBack==`function`)t.__TAURITAVERN_HANDLE_BACK__=v.origTauriBack;else try{delete t.__TAURITAVERN_HANDLE_BACK__}catch{t.__TAURITAVERN_HANDLE_BACK__=void 0}v.origTauriBack=null,v.hasTauriBackHook=!1}if(v.interactionHandler){for(let e of mw)t.removeEventListener?.(e,v.interactionHandler,{capture:!0});v.interactionHandler=null}v.popstateHandler&&(t.removeEventListener?.(`popstate`,v.popstateHandler),v.popstateHandler=null),v.sid=``,v.initialForeignSnapshot={},v.baseStamped=!1,v.baseForeignSnapshot={},v.baseHistoryLength=0,v.guardArmed=!1,v.guardGen=0,v.guardHistoryLength=0,v.lastExitBackAt=0}},handleBackNavigation:O,hasForeignHistoryEntryOnTop:w,getStatus:()=>({installed:v.installed,sid:v.sid,baseStamped:v.baseStamped,guardArmed:v.guardArmed,guardGen:v.guardGen,guardHistoryLength:v.guardHistoryLength,baseHistoryLength:v.baseHistoryLength,pendingTauriHistoryBack:v.pendingTauriHistoryBack})}}var tT=`0.1227.1`,nT=`0.1227.1+my5zy9c1`,rT=import.meta.url,iT=rT.lastIndexOf(`/dist/`),aT=iT>=0,oT=new URL(aT?rT.slice(0,iT+1):`./`,rT);(function({distRootUrl:e,buildId:t,isDist:n}={}){e&&(os=e instanceof URL?e:new URL(String(e))),t!==void 0&&(ss=String(t||`0`)),typeof n==`boolean`&&(cs=n),ls=ss})({distRootUrl:aT?new URL(`dist/`,oT):oT,buildId:nT,isDist:aT});var $={booted:!1,bootVeilStyle:null,boundEvents:[],welcomeObserver:null,backNav:null,updateCheckTimer:0,onboardingTimer:0,skinSettleTimer:0,unsubSkinApplied:null,unsubFastBlurPrefs:null};function sT(...e){console.log(`%c[BetterTavern UI]`,`color:#4f8cff;font-weight:600`,...e)}function cT(){try{return globalThis.SillyTavern?.getContext?.()??null}catch{return null}}function lT(){if($.bootVeilStyle)return;let e=aw(A()),t=document.createElement(`style`);t.dataset.stModernUi=`boot-veil`,t.textContent=`
        html, body { background-color: ${e} !important; }
        #sheld, #top-settings-holder, #top-bar { visibility: hidden !important; opacity: 0 !important; }
    `,document.head.appendChild(t),$.bootVeilStyle=t}function uT(){$.bootVeilStyle?.remove(),$.bootVeilStyle=null}async function dT({forceBust:e=!1}={}){await hs({forceBust:e})}function fT({resetLazyCss:e=!0}={}){uT(),_s({resetLazyCss:e})}function pT(){$.backNav?.uninstall(),$.backNav=eT({isBooted:()=>$.booted,isTauriTavern:h,isShelfOpen:Z,openShelf:l5,handleChromeBack:C_,handleReaderToolsBack:vu,handleOnboardingBack:mu,handleUpdaterModalBack:ey,isImporterOpen:vc,closeImporter:_c,handleShelfModalBack:m5,handleWorkspaceBack:Sl,closeThirdPartyNativeDrawers:d_,handleShelfBack:h5}),$.backNav.install()}function mT(){$.backNav?.uninstall(),$.backNav=null}function hT(){if(!$.booted||Z()||G.enteringRead)return;let e=document.getElementById(`chat`);if(!e||!e.querySelector(`:scope > .welcomePanel`))return;let t=cT();t&&t.characterId===void 0&&!t.groupId&&l5({skipCloseChat:!0})}function gT(){$.welcomeObserver?.disconnect(),$.welcomeObserver=null;let e=document.getElementById(`chat`);if(!e||typeof MutationObserver!=`function`)return;let t=new MutationObserver(()=>{hT()});t.observe(e,{childList:!0}),$.welcomeObserver=t}function _T(){$.welcomeObserver?.disconnect(),$.welcomeObserver=null}var vT=[`CHARACTER_PAGE_LOADED`,`CHARACTER_EDITED`,`CHARACTER_RENAMED`,`CHARACTER_DELETED`,`GROUP_UPDATED`],yT=[`MESSAGE_SENT`,`MESSAGE_RECEIVED`,`MESSAGE_EDITED`,`MESSAGE_DELETED`,`MESSAGE_SWIPED`];function bT(e){let t=e?.eventSource,n=e?.eventTypes;if(!t||!n)return;let r=!1,i=()=>{r||(r=!0,queueMicrotask(()=>{r=!1,f5()}))};for(let e of vT){let r=n[e];r&&(t.on(r,i),$.boundEvents.push([t,r,i]))}let a=()=>{r1(),Z()||(Si(),gu(),window.setTimeout(hT,160)),ws(),i()};n.CHAT_CHANGED&&(t.on(n.CHAT_CHANGED,a),$.boundEvents.push([t,n.CHAT_CHANGED,a]));let o=()=>{hn(),ya(cT()),cw(),tC().then(e=>e?!0:CS()).then(e=>{e&&(hr(),t0())}),U({refreshPalette:!0}),i(),de(),ru(),window.setTimeout(()=>{U({refreshPalette:!0}),ws()},220),window.setTimeout(()=>void d5(),400)};n.APP_READY&&(t.on(n.APP_READY,o),$.boundEvents.push([t,n.APP_READY,o])),n.EXTENSION_SETTINGS_LOADED&&(t.on(n.EXTENSION_SETTINGS_LOADED,o),$.boundEvents.push([t,n.EXTENSION_SETTINGS_LOADED,o]));let s=()=>{Z()||Si()};for(let e of yT){let r=n[e];r&&(t.on(r,s),$.boundEvents.push([t,r,s]))}let c=()=>{hn(),ya(cT()),cw(),ws(),i(),de(),ru()};n.SETTINGS_UPDATED&&(t.on(n.SETTINGS_UPDATED,c),$.boundEvents.push([t,n.SETTINGS_UPDATED,c]));let l=()=>{ru()};n.WORLDINFO_SETTINGS_UPDATED&&(t.on(n.WORLDINFO_SETTINGS_UPDATED,l),$.boundEvents.push([t,n.WORLDINFO_SETTINGS_UPDATED,l]));let u=(e,t)=>{{let n=e,r=t;Tl?.handleExternalWorldInfoUpdated?.(n,r)}};n.WORLDINFO_UPDATED&&(t.on(n.WORLDINFO_UPDATED,u),$.boundEvents.push([t,n.WORLDINFO_UPDATED,u]))}function xT(){for(let[e,t,n]of $.boundEvents)try{e.removeListener?.(t,n)}catch{}$.boundEvents=[]}function ST(e=28){let t=cT();t?.characters?.length?(ya(t),hr(),f5()):e<=0?f5():window.setTimeout(()=>ST(e-1),250)}function CT(){let e=(t=20)=>{let n=document.getElementById(`extensions_settings`);if(!n){t>0&&window.setTimeout(()=>e(t-1),250);return}if(n.querySelector(`.st-modern-card`))return;let r=document.createElement(`div`);r.className=`st-modern-card`,r.innerHTML=`
            <div class="st-modern-card-head">
                <span class="st-modern-card-title">BetterTavern UI</span>
                <span class="st-modern-card-ver">v${tT}</span>
            </div>
            <p class="st-modern-card-desc">现代书架与沉浸式阅读界面：提供角色卡书架、存档与统计、批量导入、统一设置页与世界书编辑器。</p>
            <div class="st-modern-card-actions">
                <div class="menu_button st-modern-open">回到书架</div>
                <div class="menu_button st-modern-import">批量导入</div>
                <div class="menu_button st-modern-reload">重载样式</div>
            </div>`,r.querySelector(`.st-modern-open`)?.addEventListener(`click`,()=>{xl(),l5()}),r.querySelector(`.st-modern-import`)?.addEventListener(`click`,()=>void gc()),r.querySelector(`.st-modern-reload`)?.addEventListener(`click`,async()=>{uT(),ow(),await vs(),await cw({forceReloadCss:!0,cacheBust:Date.now().toString(36)}),sT(`样式已重载`)}),n.prepend(r),lv().then(e=>{let t=r.querySelector(`.st-modern-card-ver`);t&&e?.version&&(t.textContent=`v${e.version}`)})};e()}async function wT(){if(!$.booted&&($.booted=!0,M+=1,window.self===window.top))try{lT(),await dT(),document.documentElement.classList.add(`st-modern-root`),document.body.classList.add(`st-modern`,`st-shelf-open`),hn();let e=e=>{Cs({enabled:!!e?.experimentalFastBlur,radius:e?.fastBlurStrength});let t=e?.fxLevel||`dynamic`;document.body&&document.body.dataset.fxLevel!==t&&sw(e?.skin)};$.unsubFastBlurPrefs?.(),$.unsubFastBlurPrefs=Sn(e),e(A()),$.unsubSkinApplied?.(),$.unsubSkinApplied=CC(e=>{e?.phase===`ready`?(mr(),t0(),U({refreshPalette:!0}),ws(),(e.nativeSwitched||e.skinId===`theme`)&&(clearTimeout($.skinSettleTimer),$.skinSettleTimer=window.setTimeout(()=>{$.skinSettleTimer=0,mr(),t0(),U({refreshPalette:!0}),ws()},160))):(hr(),t0(),U(),ws())}),TS({onExternalThemeChange:()=>{cw({syncNative:!1})}}),await cw({cacheBust:nT}),tC().then(e=>e?!0:CS()).then(e=>{e&&(hr(),t0())}),mr();let t=cT();yl({onStateChange:e=>u_(e),onMountWorldInfo:(e,t)=>{tu(e,{...t,onOpenBatchImport:()=>void gc(),onOpenCharDetail:e=>void Ec(e,{tab:`chats`})})},onUnmountWorldInfo:()=>nu(),getQuickTools:()=>_g(),triggerQuickTool:(e,t,n)=>vg(e,t,n)}),a0({onShelfHome:({closedWorkspace:e})=>{e||p5()},onOpenShelf:()=>void l5(),onCharDetail:()=>void el({tab:`chats`}),onOpenReaderNotes:e=>void _u(e)}),y9({onChange:()=>yu()}),hc({onImported:()=>{f5(),ru()}}),y5({onSkinCycle:()=>{cw({syncNative:!0})},onOpenWorldInfo:e=>void bl(`worldinfo`,{forceOpen:!0,bookName:e}),onOpenBatchImport:e=>void gc(e),onOpenNativeChars:()=>void bl(`rightNavHolder`,{forceOpen:!0})}),xC(),uT(),U({refreshPalette:!0}),pT(),gT(),sa(),bT(t),CT(),ST(),Cu(),gu().then(()=>x9()),window.setTimeout(()=>void d5(),450),clearTimeout($.updateCheckTimer),$.updateCheckTimer=window.setTimeout(()=>void gv(),2400),clearTimeout($.onboardingTimer),A().onboardingDone||($.onboardingTimer=window.setTimeout(()=>{$.onboardingTimer=0,$.booted&&!A().onboardingDone&&pu()},900)),sT(`已挂载 ·`,nT,`· 角色数`,t?.characters?.length??0)}catch(e){console.error(`[BetterTavern UI] 挂载失败:`,e);try{wu()}catch{}try{b5()}catch{}try{b9()}catch{}try{s0()}catch{}fT(),uT(),clearTimeout($.skinSettleTimer),$.skinSettleTimer=0,$.unsubFastBlurPrefs?.(),$.unsubFastBlurPrefs=null,$.unsubSkinApplied?.(),$.unsubSkinApplied=null,ES(),ow(),mT(),_T(),document.documentElement.classList.remove(`st-modern-root`),document.body.classList.remove(`st-modern`,`st-shelf-open`,`st-shelf-exiting`,`st-ws-open`,`st-modal-open`,`st-skin-popup`,`st-vgrid-scrolling`),$.booted=!1}}function TT(){clearTimeout($.updateCheckTimer),$.updateCheckTimer=0,clearTimeout($.onboardingTimer),$.onboardingTimer=0,clearTimeout($.skinSettleTimer),$.skinSettleTimer=0,ca(),mT(),_T(),xT(),clearTimeout(ev),ev=0,w0=C0=!1,S0?.remove(),S0=null,b5(),b9(),wu(),s0(),document.documentElement.classList.remove(`st-modern-root`),document.body.classList.remove(`st-modern`,`st-shelf-open`,`st-shelf-exiting`,`st-ws-open`,`st-read-compact`,`st-modal-open`,`st-skin-popup`,`st-fast-blur`,`st-vgrid-scrolling`),$.unsubFastBlurPrefs?.(),$.unsubFastBlurPrefs=null,$.unsubSkinApplied?.(),$.unsubSkinApplied=null,ES(),ow(),pr(),delete document.body.dataset.stThemeTone,document.querySelector(`.st-modern-card`)?.remove(),fT(),$.booted=!1,sT(`已卸载`)}async function ET(){await wT()}async function eE(){await wT()}async function tE(){TT()}async function nE(){TT()}var rE={version:nT,isDevBuild:!1,ctx:cT,openShelf:l5,closeShelf:u5,openWorkspace:bl,closeWorkspace:xl,openImporter:gc,openReaderNotes:_u,syncReadingAnchors:t0,checkForUpdate:gv,openUpdateModal:Tv,registerSkin:d4,unregisterSkin:f4,themes:{registerSkin:d4,unregisterSkin:f4,getAllSkins:p4,getSkinById:m4,applySkin:cw},blur:{isEnabled:function(){return!!ys?.isFastBlurEnabled?.()},getRadius:()=>Ts(A().fastBlurStrength),setEnabled(e){_n(`experimentalFastBlur`,!!e)},setRadius(e){_n(`fastBlurStrength`,xs(e))},refresh:ws,getBlurredWallpaperUrl:function(){return ys?.getBlurredWallpaperUrl?.()??``},blurImage:async function(e,t={}){let n=await Ss();if(!n)throw Error(`快速模糊模块加载失败`);return n.blurImage(e,t)}},async reloadStyles(){uT(),ow(),await vs(),await cw({forceReloadCss:!0,cacheBust:Date.now().toString(36)}),sT(`样式已重载`)}};window.betterTavernUI=rE,window.stModernUI=rE,document.readyState===`loading`?document.addEventListener(`DOMContentLoaded`,()=>wT(),{once:!0}):wT();export{ia as $,p as $t,iu as A,be as At,io as B,Ce as Bt,l2 as C,ft as Ct,ov as D,xe as Dt,av as E,te as Et,xa as F,Ee as Ft,uo as G,b as Gt,oo as H,g as Ht,ba as I,Se as It,ho as J,l as Jt,_o as K,m as Kt,bo as L,Te as Lt,pu as M,me as Mt,Cs as N,pe as Nt,Tv as O,we as Ot,au as P,fe as Pt,li as Q,h as Qt,wo as R,ve as Rt,_4 as S,pt as St,gv as T,bt as Tt,no as U,ee as Ut,mo as V,ye as Vt,co as W,c as Wt,To as X,d as Xt,lo as Y,v as Yt,so as Z,f as Zt,m9 as _,ut as _t,s9 as a,ET as activate,Ei as at,p4 as b,lt as bt,r9 as c,en as ct,n9 as d,Sn as dt,_ as en,ra as et,l9 as f,yn as ft,g9 as g,dt as gt,a9 as h,_n as ht,x5 as i,Ti as it,xs as j,he as jt,ou as k,_e as kt,o9 as l,A as lt,c9 as m,bn as mt,sw as n,ta as nt,f9 as o,nE as onClean,tE as onDisable,eE as onEnable,fr as ot,v9 as p,xn as pt,go as q,x as qt,eC as r,ea as rt,C7 as s,dr as st,cw as t,a as tn,na as tt,t9 as u,vn as ut,i9 as v,ht as vt,d2 as w,xt as wt,m4 as x,gt as xt,w4 as y,mt as yt,ro as z,et as zt};