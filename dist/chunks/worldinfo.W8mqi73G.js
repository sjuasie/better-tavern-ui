import{$t as e,At as t,Cn as n,Dn as r,It as i,Jt as a,Mt as o,On as s,Qt as c,Xt as l,Yt as u,Zt as d,_n as f,an as p,cn as m,en as h,fn as g,in as _,ln as v,mn as y,nn as ee,on as b,qt as x,rn as S,sn as te,tn as C,y as ne}from"../index.js";var w=`st-wi-group-modal`,re=`st-wi-transfer-modal`,T=`st-wi-apply-order-modal`,ie=`st-wi-del-modal`,ae=100,oe=420,se=8,ce=360,le=150,ue=768,de=[{value:0,short:`定义前`,label:`角色定义之前`},{value:1,short:`定义后`,label:`角色定义之后`},{value:5,short:`示例前`,label:`示例消息之前`},{value:6,short:`示例后`,label:`示例消息之后`},{value:2,short:`作者前`,label:`作者注释之前`},{value:3,short:`作者后`,label:`作者注释之后`},{value:4,short:`@D`,label:`@D 指定聊天深度`},{value:7,short:`Outlet`,label:`Outlet 出口`}],et=[{value:0,short:`系统`,label:`System (系统)`},{value:1,short:`用户`,label:`User (用户)`},{value:2,short:`角色`,label:`Assistant (角色)`}],tt=[{value:0,label:`与任意`},{value:1,label:`不含全部`},{value:2,label:`不含任意`},{value:3,label:`与全部`}],nt=[{value:`null`,label:`跟随全局`},{value:`true`,label:`是`},{value:`false`,label:`否`}],rt=[{id:`name_asc`,label:`名称 A → Z`},{id:`name_desc`,label:`名称 Z → A`},{id:`active`,label:`已开启优先`},{id:`bound`,label:`绑定角色优先`}],E=[{id:`priority`,label:`按优先级`},{id:`custom`,label:`自定义（拖拽）`},{id:`title_asc`,label:`标题 A → Z`},{id:`title_desc`,label:`标题 Z → A`},{id:`length_asc`,label:`Token ↗`},{id:`length_desc`,label:`Token ↘`},{id:`depth_asc`,label:`深度 ↗`},{id:`depth_desc`,label:`深度 ↘`},{id:`order_asc`,label:`顺序 ↗`},{id:`order_desc`,label:`顺序 ↘`},{id:`uid_asc`,label:`UID ↗`},{id:`uid_desc`,label:`UID ↘`},{id:`prob_asc`,label:`触发概率 ↗`},{id:`prob_desc`,label:`触发概率 ↘`}],it=[{id:`all`,label:`全部分类`},{id:`pos_0`,label:`角色定义前`},{id:`pos_1`,label:`角色定义后`},{id:`depth_0`,label:`深度 0 (@D0)`},{id:`pos_4`,label:`@D 全部深度`},{id:`an`,label:`作者注释前/后`},{id:`em`,label:`示例消息前/后`},{id:`pos_7`,label:`Outlet 出口`}],D=null;async function O(){return D||(D=await s(()=>import(`/scripts/world-info.js`),[],import.meta.url)),D}var k={host:null,els:null,layer:`hub`,mobEdPane:`entries`,unbindSwipe:null,books:[],globalActive:new Set,lastClosedGlobalBooks:[],hubFilter:`all`,hubGroupId:null,hubGroupColorOpen:!1,groupGuideDismissed:!1,bookQuery:``,bookView:t().wiBookView===`list`?`list`:`grid`,hideBound:!!t().wiHideBound,bookSort:t().wiBookSort||`name_asc`,bookSelectMode:!1,selectedBooks:new Set,lastSelectedBook:null,draggingBooks:[],suppressBookClickUntil:0,groupSelectMode:!1,selectedGroupIds:new Set,lastSelectedGroupId:null,groupBatchColorOpen:!1,draggingGroupIds:[],suppressGroupClickUntil:0,groupModalEl:null,groupModalOpen:!1,groupModalMode:`assign-groups`,groupModalBooks:[],groupModalTargetGroupId:null,groupModalPickSet:new Set,groupModalPickHideBound:!1,groupModalQuery:``,groupModalChanges:new Map,transferModalEl:null,transferModalOpen:!1,transferMode:`copy`,transferUids:[],transferQuery:``,transferTargetBook:``,transferBusy:!1,applyOrderModalEl:null,applyOrderModalOpen:!1,applyOrderStart:100,applyOrderStep:1,applyOrderAsc:!1,delModalEl:null,delModalOpen:!1,delModalBusy:!1,delModalBooks:[],selectedBook:``,bookData:null,loadingBook:!1,savingSelfBook:``,entryQuery:``,entryFilter:`all`,posFilter:`all`,collapsedGroups:new Set,selectedUid:null,contentExpanded:!1,tokenCalcSeq:0,tokenCalcTimer:0,saveStatus:`saved`,saveTimer:0,entrySelectMode:!1,selectedEntryUids:new Set,lastSelectedEntryUid:null,entryBatchPosOpen:!1,entryDragCleanup:null,suppressEntryClickUntil:0,entryMeasureRaf:0,entryMeasuredContentH:0,entryListKeyCleanup:null,popMenu:null,popOutsideHandler:null,editorResizeObserver:null,bookSearchTimer:0,entrySearchTimer:0,unsubSyncStore:null,unsubPrefs:null,escHandler:null,winDragEndHandler:null,onOpenLegacy:null,onClose:null,onOpenBatchImport:null,onBindEmbeddedWorlds:null,onOpenCharDetail:null};function A(...e){console.log(`%c[BetterTavern UI / 世界书]`,`color:#4f8cff`,...e)}function j(e,t){try{globalThis.toastr?.[e]?.(t)}catch{}}function at(e){let t=document.createElement(`div`);return t.className=`st-drag-ghost`,t.textContent=e,document.body.appendChild(t),window.setTimeout(()=>t.remove(),0),t}function ot(e,{selector:t,ignoreSelector:n=`button, input, a, label, select`,onTrigger:r}){let i=0,a=null,o=0,s=0,c=null,l=0,u=()=>{i&&(window.clearTimeout(i),i=0),a=null,c=null};e.addEventListener(`pointerdown`,e=>{if(e.pointerType===`mouse`&&e.button!==0||n&&e.target.closest(n))return;let d=e.target.closest(t);d&&(u(),a=e.pointerId,o=e.clientX,s=e.clientY,c=d,i=window.setTimeout(()=>{let e=c;if(u(),e&&e.isConnected){l=Date.now();try{navigator.vibrate?.(16)}catch{}r(e)}},oe))}),e.addEventListener(`pointermove`,e=>{i&&e.pointerId===a&&Math.hypot(e.clientX-o,e.clientY-s)>se&&u()},{passive:!0}),e.addEventListener(`pointerup`,u),e.addEventListener(`pointercancel`,u),e.addEventListener(`dragstart`,u),e.addEventListener(`contextmenu`,e=>{Date.now()-l<700&&e.preventDefault()})}async function st(e,t=`确定`){let n=f();return typeof n?.callGenericPopup==`function`&&n.POPUP_TYPE?!!await n.callGenericPopup(y(e),n.POPUP_TYPE.CONFIRM,``,{okButton:t,cancelButton:`取消`}):window.confirm(e)}async function ct(e,t=``,n=`确定`){let r=f();if(typeof r?.callGenericPopup==`function`&&r.POPUP_TYPE){let i=await r.callGenericPopup(y(e),r.POPUP_TYPE.INPUT,t,{okButton:n,cancelButton:`取消`});return typeof i==`string`?i.trim():``}return String(window.prompt(e,t)??``).trim()}function lt(e){let t=String(e?.comment??``).trim();if(t)return t;let n=Array.isArray(e?.key)?e.key.filter(Boolean):[];return n.length?n.join(` / `):`条目 #${e?.uid??0}`}function ut(e){let t=Number(e?.position??0);if(t===4)return`@D${M(e?.depth,4)}·${function(e){return et.find(t=>t.value===Number(e??0))?.short??`系统`}(e?.role)}`;if(t===7){let t=String(e?.outletName??``).trim();return t?`Outlet·${t.slice(0,12)}`:`Outlet`}return de.find(e=>e.value===t)?.short??`定义前`}function M(e,t){if(e==null||e===``)return t;let n=Number(e);return Number.isFinite(n)?n:t}function dt(e){return M(e?.displayIndex,M(e?.uid,0))}function en(e){let t=-1;for(let n of Object.values(e??{})){if(!n||typeof n!=`object`)continue;let e=dt(n);e>t&&(t=e)}return t}function tn(e){return e?.constant?`constant`:e?.vectorized?`vectorized`:`normal`}function nn(e){let t=tn(e);return t===`constant`?{id:`constant`,lampClass:`is-blue`,label:`蓝灯 · 常驻`}:t===`vectorized`?{id:`vectorized`,lampClass:`is-purple`,label:`紫灯 · 向量化`}:{id:`normal`,lampClass:`is-green`,label:`绿灯 · 关键词`}}function N(e,t,n,r){if(!e?.originalData||!Array.isArray(e.originalData.entries))return;let i=(n,r)=>{if(typeof D?.setWIOriginalDataValue==`function`){D.setWIOriginalDataValue(e,t,n,r);return}let i=e.originalData.entries.find(e=>e&&e.uid==t);if(!i)return;let a=String(n).split(`.`),o=i;for(let e=0;e<a.length-1;e++)o[a[e]]&&typeof o[a[e]]==`object`||(o[a[e]]={}),o=o[a[e]];o[a[a.length-1]]=r};if(n===`disable`){i(`enabled`,!r);return}if(n===`position`){i(`position`,Number(r)===0?`before_char`:`after_char`),i(`extensions.position`,Number(r));return}let a={displayIndex:`extensions.display_index`,order:`insertion_order`,comment:`comment`,content:`content`,constant:`constant`,vectorized:`extensions.vectorized`,role:`extensions.role`,depth:`extensions.depth`,probability:`extensions.probability`,key:`keys`,keysecondary:`secondary_keys`,selective:`selective`,selectiveLogic:`selectiveLogic`,group:`extensions.group`,groupOverride:`extensions.group_override`,groupWeight:`extensions.group_weight`,outletName:`extensions.outlet_name`,sticky:`extensions.sticky`,cooldown:`extensions.cooldown`,delay:`extensions.delay`,scanDepth:`extensions.scan_depth`,caseSensitive:`extensions.case_sensitive`,matchWholeWords:`extensions.match_whole_words`,useGroupScoring:`extensions.use_group_scoring`,excludeRecursion:`extensions.exclude_recursion`,preventRecursion:`extensions.prevent_recursion`,delayUntilRecursion:`extensions.delay_until_recursion`,ignoreBudget:`extensions.ignore_budget`}[n]??D?.originalWIDataKeyMap?.[n];a&&i(a,r)}function rn(e,t){if(!e?.originalData||!Array.isArray(e.originalData.entries))return;if(typeof D?.deleteWIOriginalDataValue==`function`){D.deleteWIOriginalDataValue(e,t);return}let n=e.originalData.entries.findIndex(e=>e&&e.uid==t);n>=0&&e.originalData.entries.splice(n,1)}function an(e,t,n){t&&(n===`constant`?(t.constant=!0,t.vectorized=!1):n===`vectorized`?(t.constant=!1,t.vectorized=!0):(t.constant=!1,t.vectorized=!1),N(e,t.uid,`constant`,t.constant),N(e,t.uid,`vectorized`,t.vectorized))}function on(e){let t=Number(e?.position??0);return t===0?{key:`pos_0`,label:`角色定义前`,rank:10}:t===1?{key:`pos_1`,label:`角色定义后`,rank:20}:t===5?{key:`pos_5`,label:`示例消息前`,rank:30}:t===6?{key:`pos_6`,label:`示例消息后`,rank:35}:t===2?{key:`pos_2`,label:`作者注释前`,rank:40}:t===3?{key:`pos_3`,label:`作者注释后`,rank:45}:t===4?{key:`pos_4`,label:`@D 指定深度`,rank:500}:t===7?{key:`pos_7`,label:`Outlet 出口`,rank:900}:{key:`pos_${t}`,label:`位置 ${t}`,rank:950}}function sn(e,t){if(!t||t===`all`)return!0;let n=Number(e?.position??0);return t===`pos_0`?n===0:t===`pos_1`?n===1:t===`pos_4`?n===4:t===`pos_7`?n===7:t===`depth_0`?n===4&&M(e?.depth,4)===0:t===`an`?n===2||n===3:t!==`em`||n===5||n===6}function P(e,t=`priority`){let n=[...e],i=(e,t)=>M(t.order,100)-M(e.order,100),a=(e,t)=>M(e.order,100)-M(t.order,100),o=(e,t)=>M(e.uid,0)-M(t.uid,0),s=(e,t)=>i(e,t)||o(e,t),c=(e,t)=>r.compare(String(e.comment??``),String(t.comment??``)),l=(e,t)=>String(e.content??``).length-String(t.content??``).length,u=(e,t)=>M(e.depth,4)-M(t.depth,4),d=(e,t)=>M(e.probability,100)-M(t.probability,100),f=(e,t)=>dt(e)-dt(t),p=e=>e.disable?2:+!e.constant;switch(t){case`custom`:n.sort((e,t)=>f(e,t)||s(e,t));break;case`title_asc`:n.sort((e,t)=>c(e,t)||s(e,t));break;case`title_desc`:n.sort((e,t)=>-c(e,t)||s(e,t));break;case`length_asc`:n.sort((e,t)=>l(e,t)||s(e,t));break;case`length_desc`:n.sort((e,t)=>-l(e,t)||s(e,t));break;case`depth_asc`:n.sort((e,t)=>u(e,t)||s(e,t));break;case`depth_desc`:n.sort((e,t)=>-u(e,t)||s(e,t));break;case`order_asc`:n.sort((e,t)=>a(e,t)||o(e,t));break;case`order_desc`:n.sort((e,t)=>-a(e,t)||o(e,t));break;case`uid_asc`:n.sort(o);break;case`uid_desc`:n.sort((e,t)=>-o(e,t));break;case`prob_asc`:n.sort((e,t)=>d(e,t)||s(e,t));break;case`prob_desc`:n.sort((e,t)=>-d(e,t)||s(e,t));break;default:n.sort((e,t)=>p(e)-p(t)||s(e,t))}return n}function cn(e=t().wiSort,n=!!t().wiGroupByPos){let r=P(F(),e);if(!n)return r;let i=new Map;for(let e of r){let t=on(e);i.has(t.key)||i.set(t.key,{...t,items:[]}),i.get(t.key).items.push(e)}let a=[...i.values()].sort((e,t)=>e.rank-t.rank),o=[];for(let e of a)for(let t of e.items)o.push(t);return o}function F(){let e=k.bookData?.entries;return!e||typeof e!=`object`?[]:Object.values(e)}var ln=null;function un(){ln=null}function I(){let e=f()?.characters??[],t=Array.isArray(D?.world_info?.charLore)?D.world_info.charLore:[];if(ln&&ln.charsRef===e&&ln.charsLen===e.length&&ln.charLoreRef===t&&ln.charLoreLen===t.length)return ln.map;let n=new Map,r=new Map,i=new Map;for(let e=0;e<t.length;e++){let n=t[e];n?.name&&Array.isArray(n.extraBooks)&&n.extraBooks.length>0&&i.set(n.name,n.extraBooks)}let a=(e,t,i)=>{if(!e)return;let a=n.get(e),o=r.get(e);a||(a=[],o=new Map,n.set(e,a),r.set(e,o));let s=o.get(t.idx);if(s)!i&&s.isAux&&(s.isAux=!1);else{let e={idx:t.idx,ch:t.ch,name:t.name,isAux:i};o.set(t.idx,e),a.push(e)}};for(let t=0;t<e.length;t++){let n=e[t];if(!n)continue;let r={idx:t,ch:n,name:n.name??`未命名`},o=n?.data?.extensions?.world||n?.extensions?.world;if(o&&a(o,r,!1),i.size>0){let e=String(n.avatar??``),t=e.replace(/\.[^.]+$/,``),o=t&&i.get(t)||e&&i.get(e);if(o)for(let e=0;e<o.length;e++)a(o[e],r,!0)}}return ln={charsRef:e,charsLen:e.length,charLoreRef:t,charLoreLen:t.length,map:n},n}function dn(e=h()){let t=new Map;for(let n=0;n<e.length;n++){let r=e[n],i=Array.isArray(r?.books)?r.books:[];for(let e=0;e<i.length;e++){let n=i[e],a=t.get(n);a||(a=[],t.set(n,a)),a.push(r)}}return t}var er=null;function tr(){return!!t().wiExpandContentByDefault}function nr(e){let t=String(e??``);if(!t)return 0;let n=0,r=0;for(let e of t){let t=e.charCodeAt(0);t>127?n+=1:t>32&&(r+=1)}return n===0&&r===0?0:Math.max(1,Math.round(2/3*n+r*.28))}async function rr(){let e=f();if(typeof e?.getTokenCountAsync==`function`)return e.getTokenCountAsync;er||(er=s(()=>import(`/scripts/tokenizers.js`),[],import.meta.url).catch(()=>null));let t=await er;return typeof t?.getTokenCountAsync==`function`?t.getTokenCountAsync:null}function ir(){k.tokenCalcTimer&&(window.clearTimeout(k.tokenCalcTimer),k.tokenCalcTimer=0),k.tokenCalcSeq+=1}function ar(e,t,{immediate:n=!1}={}){ir();let r=String(t??``);if(e==null||!r.trim()||r.length>18e4)return;let i=k.tokenCalcSeq,a=k.selectedBook,o=async()=>{if(i===k.tokenCalcSeq&&k.selectedUid===e&&k.selectedBook===a)try{let t=await rr();if(!t)return;let n=await Promise.race([Promise.resolve().then(()=>t(r)),new Promise(e=>window.setTimeout(()=>e(null),3500))]);if(i!==k.tokenCalcSeq||k.selectedUid!==e||k.selectedBook!==a)return;let o=k.bookData?.entries?.[e];if(!o||String(o.content??``)!==r)return;if(typeof n==`number`&&Number.isFinite(n)&&n>=0){let e=Math.round(n),t=k.els?.editor?.querySelector(`.st-wi-content-stat`);t&&(t.textContent=`${r.length} 字 · ${e} Tokens`);let i=k.els?.editor?.querySelector(`.st-wi-expand-pill span`);i&&(i.textContent=`展开全文（共 ${r.length} 字 · ${e} Tokens）`)}}catch{}};n?o():k.tokenCalcTimer=window.setTimeout(()=>{k.tokenCalcTimer=0,o()},600)}function or(e,t=new Set(k.books)){return e?e.books.filter(e=>t.has(e)):[]}function sr(e,t=new Set(k.books)){let n=or(e,t),r=0;for(let e of n)k.globalActive.has(e)&&(r+=1);let i=n.length;return{existing:n,activeCount:r,total:i,status:i===0?`empty`:r===0?`off`:r===i?`all`:`partial`}}function cr({ignoreHideBound:t=!1,boundMap:n=I(),groups:i=h(),bookGroupsMap:a=null}={}){let o=new Set;for(let e of i)for(let t of e.books)o.add(t);let s=a||dn(i),c=k.hubFilter===`group`?e(k.hubGroupId):null;k.hubFilter===`group`&&!c&&(k.hubFilter=`all`,k.hubGroupId=null);let l=c?new Set(c.books):null,u=!t&&k.hideBound&&k.hubFilter!==`bound`,d=k.bookQuery.trim().toLowerCase(),f=[],p=0;for(let e=0;e<k.books.length;e++){let t=k.books[e];if(k.hubFilter===`active`&&!k.globalActive.has(t))continue;let r=n.get(t),i=!!(r&&r.length>0);if((k.hubFilter!==`bound`||i)&&!(k.hubFilter===`ungrouped`&&o.has(t))&&(!l||l.has(t))){if(d){let e=(s.get(t)??[]).map(e=>e.name),n=(r??[]).map(e=>e.name);if(![t,...e,...n].join(`
`).toLowerCase().includes(d))continue}u&&i?p+=1:f.push(t)}}let m=(e,t)=>r.compare(e,t);switch(k.bookSort){case`active`:f.sort((e,t)=>Number(k.globalActive.has(t))-Number(k.globalActive.has(e))||m(e,t));break;case`name_desc`:f.sort((e,t)=>r.compare(t,e));break;case`bound`:f.sort((e,t)=>(n.get(t)?.length??0)-(n.get(e)?.length??0)||Number(k.globalActive.has(t))-Number(k.globalActive.has(e))||m(e,t));break;default:f.sort(m)}return f.hiddenBoundCount=p,f}function L(){let e=F(),n=k.entryQuery.trim().toLowerCase();return P(e.filter(e=>!(k.entryFilter===`enabled`&&e.disable||k.entryFilter===`disabled`&&!e.disable||k.entryFilter===`constant`&&(e.disable||tn(e)!==`constant`)||k.entryFilter===`keyword`&&(e.disable||tn(e)!==`normal`)||k.entryFilter===`vectorized`&&(e.disable||tn(e)!==`vectorized`)||!sn(e,k.posFilter)||n&&![e.comment,...e.key??[],...e.keysecondary??[],e.content,e.group,e.outletName,String(e.uid??``)].filter(Boolean).join(`
`).toLowerCase().includes(n))),t().wiSort)}async function lr(){un();try{let e=await O();k.books=Array.isArray(e.world_names)?[...e.world_names]:[],k.globalActive=new Set(Array.isArray(e.selected_world_info)?e.selected_world_info:[])}catch{k.books=[...f()?.getWorldInfoNames?.()??[]],k.globalActive=new Set}let e=new Set(k.books);for(let t of[...k.selectedBooks])e.has(t)||k.selectedBooks.delete(t)}async function ur(){try{let e=await O(),t=document.getElementById(`world_info`);if(!(t instanceof HTMLSelectElement))return;let n=Array.isArray(e.world_names)?e.world_names:[],r=new Set(Array.isArray(e.selected_world_info)?e.selected_world_info:[]),i=[];for(let e of t.options){if(e.value===``)continue;let t=Number(e.value),a=(Number.isInteger(t)&&t>=0&&t<n.length?n[t]:null)??e.text,o=r.has(a);e.selected=o,o&&i.push(e.value)}typeof window.jQuery==`function`&&window.jQuery(t).val(i).trigger(`change.select2`)}catch{}}async function R(e,t,{silentToast:n=!1}={}){let r=new Set(k.books),i=[...new Set((e??[]).filter(e=>r.has(e)))];if(i.length===0)return 0;let a=i.filter(e=>k.globalActive.has(e)!==!!t);if(a.length===0)return n||j(`info`,t?`所选世界书均已处于全局开启状态`:`所选世界书均已关闭`),0;let o=new Set(k.globalActive);for(let e of a)t?o.add(e):o.delete(e);let s=null;try{s=await O()}catch{s=null}let c=document.getElementById(`world_info`),l=!1,u=document.getElementById(`WorldInfo`),d=u?.dataset?.ttRuntimeSlotId||`panel:WorldInfo`,f=globalThis.__TAURITAVERN_PANEL_RUNTIME__;if(!(c instanceof HTMLSelectElement)&&f&&d)try{f.setVisible?.(d,!0),f.reconcile?.(),c=document.getElementById(`world_info`),l=!0}catch{}let p=[];if(c instanceof HTMLSelectElement){let e=Array.isArray(s?.world_names)?s.world_names:k.books,t=[...c.options].filter(e=>e.value!==``).length,n=new Set([...c.options].filter(e=>e.value!==``).map(t=>{let n=Number(t.value);return Number.isInteger(n)&&n>=0&&n<e.length?e[n]:t.text}));if(t===0||a.some(e=>!n.has(e)))try{await s?.updateWorldInfoList?.(),e=Array.isArray(s?.world_names)?s.world_names:k.books}catch{}p=[];for(let t of c.options){if(t.value===``)continue;let n=Number(t.value),r=(Number.isInteger(n)&&n>=0&&n<e.length?e[n]:null)??t.text,i=o.has(r);t.selected=i,i&&p.push(t.value)}typeof window.jQuery==`function`?window.jQuery(c).val(p).trigger(`change`):c.dispatchEvent(new Event(`change`,{bubbles:!0}))}try{let e=Array.isArray(s?.selected_world_info)?s.selected_world_info:null;!(e!==null&&e.length===o.size&&e.every(e=>o.has(e)))&&typeof s?.updateWorldInfoSettings==`function`&&(s.updateWorldInfoSettings({},[...o]),c instanceof HTMLSelectElement&&typeof window.jQuery==`function`&&window.jQuery(c).val(p).trigger(`change.select2`)),k.globalActive=Array.isArray(s?.selected_world_info)?new Set(s.selected_world_info):o}catch{k.globalActive=o}if(l&&f&&d&&!u?.classList.contains(`openDrawer`))try{f.setVisible?.(d,!1)}catch{}return t&&k.globalActive.size>0&&(k.lastClosedGlobalBooks=[]),$(),a.length}async function dr(e){let t=!k.globalActive.has(e);await R([e],t,{silentToast:!0})}async function ei(t,n=null){let r=e(t);if(!r)return;let i=sr(r);if(i.total===0){j(`info`,`分组「${r.name}」里还没有世界书`);return}let a=n===null?i.status!==`all`:!!n,o=await R(i.existing,a,{silentToast:!0});o>0?j(`success`,a?`已开启分组「${r.name}」（新开启 ${o} 本，共 ${i.total} 本）`:`已关闭分组「${r.name}」（关闭 ${o} 本）`):j(`info`,a?`分组「${r.name}」已全部开启`:`分组「${r.name}」已全部关闭`)}async function ti(){let e=[...k.globalActive].filter(e=>k.books.includes(e));e.length!==0&&(k.lastClosedGlobalBooks=[...e],await R(e,!1,{silentToast:!0}),j(`info`,`已关闭全部 ${e.length} 本全局世界书（可点击「撤销关闭」恢复）`),tu())}async function ni(){let e=[...k.lastClosedGlobalBooks];e.length!==0&&(k.lastClosedGlobalBooks=[],j(`success`,`已恢复 ${await R(e,!0,{silentToast:!0})} 本全局世界书`))}function z(){let e=k.els?.studio;e&&(e.dataset.layer=k.layer,e.dataset.mobEdPane=k.mobEdPane,cu(),k.layer===`editor`&&k.mobEdPane===`editor`&&requestAnimationFrame(()=>il()))}function ri(e){K(),k.mobEdPane=e===`editor`?`editor`:`entries`,z()}function B(e){e&&K(),k.els?.studio?.classList.toggle(`is-gside-open`,!!e)}async function ii(){K(),ir(),uu(),G(),uc(),H(),nl(),k.saveTimer&&await V(),cs(!1),k.layer=`hub`,B(!1),z(),Y()}async function ai(e){if(e){K(),ir(),uu(),G(),uc(),H(),nl(),k.saveTimer&&await V(),k.layer=`editor`,k.mobEdPane=`entries`,B(!1),cs(!1),k.selectedBook=e,k.bookData=null,k.selectedUid=null,k.contentExpanded=tr(),k.entryQuery=``,k.entryFilter=`all`,k.posFilter=`all`,k.saveStatus=`saved`,k.els?.entrySearch&&(k.els.entrySearch.value=``),k.els?.posSelect&&(k.els.posSelect.value=`all`),z(),X(),k.loadingBook=!0,Z({resetScroll:!0}),Q();try{let e=await(await O()).loadWorldInfo(k.selectedBook);k.bookData=e?structuredClone(e):{entries:{}},k.bookData.entries&&typeof k.bookData.entries==`object`||(k.bookData.entries={}),k.selectedUid=P(F(),t().wiSort)[0]?.uid??null}catch(e){A(`加载世界书失败:`,k.selectedBook,e),k.bookData={entries:{}}}finally{k.loadingBook=!1,X(),Z({resetScroll:!0}),Q()}}}function oi(){k.saveStatus=`dirty`,ci(),k.saveTimer&&window.clearTimeout(k.saveTimer),k.saveTimer=window.setTimeout(()=>{k.saveTimer=0,V()},550)}async function V(){if(k.saveTimer&&(window.clearTimeout(k.saveTimer),k.saveTimer=0),!k.selectedBook||!k.bookData)return;let e=k.selectedBook;k.saveStatus=`saving`,k.savingSelfBook=e,ci();try{let t=await O();await t.saveWorldInfo(e,structuredClone(k.bookData),!0);try{t.reloadEditor?.(e,!1)}catch{}k.saveStatus=`saved`}catch(e){A(`保存世界书失败:`,e),k.saveStatus=`error`}finally{k.savingSelfBook===e&&(k.savingSelfBook=``)}ci()}function si(e,n){k.els&&k.layer===`editor`&&e&&e===k.selectedBook&&k.savingSelfBook!==e&&(k.saveTimer||k.saveStatus===`dirty`||k.saveStatus===`saving`||n&&typeof n==`object`&&n.entries&&(k.bookData=structuredClone(n),k.selectedUid!==null&&!k.bookData.entries[k.selectedUid]&&(k.selectedUid=P(F(),t().wiSort)[0]?.uid??null),X(),Z(),Q(),k.applyOrderModalOpen&&dc()))}function ci(){let e=k.saveStatus===`saving`?`保存中…`:k.saveStatus===`dirty`?`未保存`:k.saveStatus===`error`?`保存失败`:`已保存`,t=[k.els?.editor?.querySelector(`.st-wi-save-status`),k.els?.edMobBar?.querySelector(`.st-wi-mob-save-status`)];for(let n of t)n&&(n.textContent=e,n.dataset.state=k.saveStatus)}async function li(){let e=await ct(`输入新世界书名称：`,``,`创建`);if(e)try{let t=await O();await t.createNewWorldInfo(e,{interactive:!1})!==!1&&(await t.updateWorldInfoList?.(),await lr(),k.hubFilter===`group`&&k.hubGroupId&&a(k.hubGroupId,[e]),j(`success`,`已创建世界书「${e}」`),await ai(e))}catch(e){A(`新建世界书失败:`,e),j(`error`,`新建世界书失败：${e.message}`)}}async function ui(e){let t=[...new Set((e??[]).filter(Boolean))];if(t.length!==0)try{let e=await O(),n=0;for(let r of t){let i=r===k.selectedBook&&k.bookData?k.bookData:await e.loadWorldInfo(r);if(!i)continue;let a=new Blob([JSON.stringify(i,null,2)],{type:`application/json`}),o=URL.createObjectURL(a),s=document.createElement(`a`);s.href=o,s.download=`${r}.json`,s.click(),window.setTimeout(()=>URL.revokeObjectURL(o),1200),n+=1,t.length>1&&await new Promise(e=>window.setTimeout(e,140))}n>0&&j(`success`,n===1?`已导出「${t[0]}.json」`:`已导出 ${n} 本世界书`)}catch(e){j(`error`,`导出世界书失败：${e.message}`)}}function di(e){let t=[...new Set((e??[]).filter(e=>k.books.includes(e)))];t.length!==0&&(k.delModalBusy||(k.delModalEl||ta(),k.delModalBooks=t,k.delModalOpen=!0,k.delModalEl.classList.add(`is-open`),k.delModalEl.setAttribute(`aria-hidden`,`false`),ea()))}function ea(){let e=k.delModalEl;if(!e||!k.delModalOpen)return;let t=k.delModalBooks,n=I(),r=t.filter(e=>(n.get(e)?.length??0)>0),i=t.slice(0,8),a=Math.max(0,t.length-i.length),o=t.length===1?`删除世界书「${y(t[0])}」？`:`确认删除 ${t.length} 本世界书？`,s=r.slice(0,3).join(`、`);e.innerHTML=`
        <div class="st-bd-card" role="alertdialog" aria-modal="true" aria-label="确认删除世界书">
            <div class="st-del-head">
                <span class="st-del-ico"><i class="fa-solid fa-triangle-exclamation"></i></span>
                <div class="st-del-head-txt">
                    <h4>${o}</h4>
                    <p>此操作不可撤销。</p>
                </div>
            </div>

            <div class="st-bd-preview">
                ${i.map(e=>`<span class="st-bd-pill">${y(e)}</span>`).join(``)}
                ${a>0?`<span class="st-bd-pill is-more">+ 其余 ${a} 本</span>`:``}
            </div>

            ${r.length>0?`<div class="st-wi-del-warn"><i class="fa-solid fa-circle-exclamation"></i><span>其中 ${r.length} 本已绑定到角色卡（${y(s)}${r.length>3?` 等`:``}）。</span></div>`:``}

            <div class="st-del-acts">
                <span class="st-bd-progress" role="status" aria-live="polite"></span>
                <button type="button" class="st-btn st-btn-ghost" data-wid="cancel">取消</button>
                <button type="button" class="st-btn st-btn-danger" data-wid="confirm">
                    <i class="fa-solid fa-trash-can"></i> 确认删除 ${t.length} 本
                </button>
            </div>
        </div>`}function H(){k.delModalEl&&!k.delModalBusy&&(k.delModalOpen=!1,k.delModalBooks=[],k.delModalEl.classList.remove(`is-open`),k.delModalEl.setAttribute(`aria-hidden`,`true`))}function ta(){document.getElementById(ie)?.remove();let e=document.createElement(`div`);e.id=ie,e.className=`st-shell-root`,e.setAttribute(`aria-hidden`,`true`),document.body.appendChild(e),k.delModalEl=e,e.addEventListener(`click`,t=>{if(t.target===e)return H();let n=t.target.closest(`[data-wid]`)?.dataset.wid;if(n===`cancel`)return H();if(n===`confirm`)return void oa()})}var na=null;async function ra(e,t){let r=await(n()?(na||(na=s(()=>import(`/scripts/world-info-persistence.js`),[],import.meta.url).catch(()=>null)),na):Promise.resolve(null));if(typeof r?.deleteWorldInfoDocument==`function`){let n=await r.deleteWorldInfoDocument(e);return n&&t.worldInfoCache?.delete?.(e),n===!0}let i=f(),a=typeof i?.getRequestHeaders==`function`?i.getRequestHeaders():{"Content-Type":`application/json`};return(await fetch(`/api/worldinfo/delete`,{method:`POST`,headers:a,body:JSON.stringify({name:e})})).ok?(t.worldInfoCache?.delete?.(e),!0):!1}async function ia(e,t){let n=new Set(t),r=Array.isArray(e.selected_world_info)?[...e.selected_world_info]:[],i=r.filter(e=>!n.has(e));i.length!==r.length&&typeof e.updateWorldInfoSettings==`function`&&e.updateWorldInfoSettings({},i),await e.updateWorldInfoList?.(),await lr();let a=globalThis.jQuery;if(typeof a==`function`){try{a(`#world_editor_select`).trigger(`change`)}catch(e){A(`刷新世界书编辑器选择失败:`,e)}try{if(n.has(String(a(`#character_world`).val()??``))){a(`#character_world`).val(``).trigger(`change`),e.setWorldInfoButtonClass?.(void 0,!1);let t=await s(()=>import(`/script.js`),[],import.meta.url);t.menu_type!==`create`&&t.saveCharacterDebounced?.()}}catch(e){A(`清理已删世界书的角色绑定失败:`,e)}}try{let e=f(),t=e?.powerUserSettings;if(t){let r=!1;n.has(String(t.persona_description_lorebook??``))&&(t.persona_description_lorebook=``,r=!0,typeof a==`function`&&a(`#persona_lore_button`).toggleClass(`world_set`,!1));let i=t.persona_descriptions;if(i&&typeof i==`object`)for(let e of Object.values(i))e&&n.has(String(e.lorebook??``))&&(e.lorebook=``,r=!0);r&&e.saveSettingsDebounced?.()}}catch(e){A(`清理已删世界书的 Persona 绑定失败:`,e)}S(t)}async function aa(e,{onProgress:t}={}){let n=[...new Set((e??[]).filter(Boolean))];if(n.length===0)return{deleted:[],failed:[],syncError:null};let r=await O(),i=[],a=[];for(let e=0;e<n.length;e++){let o=n[e];t?.(e,n.length,o);try{await ra(o,r)?i.push(o):(a.push(o),A(`删除世界书失败:`,o))}catch(e){a.push(o),A(`删除世界书失败:`,o,e)}}let o=null;if(i.length>0)try{await ia(r,i)}catch(e){o=e,A(`批量删除世界书后同步失败:`,e)}return{deleted:i,failed:a,syncError:o}}async function oa(){let e=k.delModalEl;if(!e||k.delModalBusy)return;let t=[...k.delModalBooks];if(t.length===0)return H();k.delModalBusy=!0;let n=e.querySelector(`[data-wid="confirm"]`),r=e.querySelector(`[data-wid="cancel"]`),i=e.querySelector(`.st-bd-progress`);n&&(n.disabled=!0),r&&(r.disabled=!0);let a=[],o=[],s=``;try{let e=await aa(t,{onProgress:(e,t)=>{i&&(i.textContent=`正在删除世界书 ${e+1} / ${t}…`)}});a.push(...e.deleted),o.push(...e.failed);for(let t of e.deleted)k.selectedBooks.delete(t);e.syncError&&(s=e.syncError.message||String(e.syncError))}catch(e){s=e?.message||String(e),A(`批量删除世界书异常:`,e)}finally{k.delModalBusy=!1,H()}if(s)j(`error`,`批量删除世界书失败：${s}`);else if(a.length>0||o.length>0){let e=[];a.length>0&&e.push(a.length===1?`已删除世界书「${a[0]}」`:`已批量删除 ${a.length} 本世界书`),o.length>0&&e.push(`${o.length} 本删除失败`),j(o.length>0?`warning`:`success`,e.join(` · `))}a.length>0&&k.layer===`editor`&&a.includes(k.selectedBook)?(k.selectedBook=``,k.bookData=null,await ii()):(k.selectedBooks.size===0&&(k.bookSelectMode=!1),(a.length>0||o.length>0)&&$())}async function sa({attachBooks:e=[]}={}){let t=[...new Set((e??[]).filter(Boolean))],n=await ct(t.length>1?`为选中的 ${t.length} 本世界书新建分组并加入：`:t.length===1?`为「${t[0]}」新建分组并加入：`:`输入新世界书分组名称：`,``,t.length>0?`创建并加入`:`创建分组`);if(!n)return;let r=l(n,{books:t});r?.group&&(j(`success`,t.length>0?`已将 ${t.length} 本世界书加入分组「${r.group.name}」`:r.created?`已创建世界书分组「${r.group.name}」`:`分组「${r.group.name}」已存在`),k.hubFilter=`group`,k.hubGroupId=r.group.id,B(!1),Y(),t.length===0&&r.created&&k.books.length>0&&ds(r.group.id))}async function ca(t){let n=e(t);if(!n)return;if(C(n)){j(`info`,`自动备份分组不可重命名`);return}let r=await ct(`重命名分组「${n.name}」：`,n.name,`保存`);if(!r||r===n.name)return;let i=b(t,r);i.ok?(j(`success`,`分组已重命名为「${r}」`),$()):i.reason===`duplicate`&&j(`warning`,`已存在同名分组「${r}」`)}async function la(e){let t=[...new Set((e??[]).filter(Boolean))];if(t.length===0)return;let n=h().filter(e=>t.includes(e.id)),r=n.filter(e=>!C(e));if(r.length===0){n.length>0&&j(`info`,`自动备份分组不可删除`);return}if(!await st(r.length===1?`确定删除分组「${r[0].name}」吗？
仅移除分组分类，不会删除其中的任何世界书。`:`确定批量删除选中的 ${r.length} 个分组吗？
仅移除分组分类，不会删除其中的任何世界书。`,`删除分组`))return;let i=d(t);for(let e of t)k.selectedGroupIds.delete(e);k.hubFilter===`group`&&t.includes(k.hubGroupId)&&(k.hubFilter=`all`,k.hubGroupId=null),k.selectedGroupIds.size===0&&(k.groupSelectMode=!1),i>0&&j(`success`,i===1?`已删除分组「${r[0].name}」`:`已批量删除 ${i} 个分组`),$()}async function ua(e){if(!e)return;let t=e===k.selectedBook&&!!k.bookData;t&&k.saveTimer&&await V();let n=await ct(`重命名世界书「${e}」：`,e,`重命名`);if(n&&n!==e){if(n.toLowerCase()===e.toLowerCase())j(`warning`,`新名称与原名称仅大小写不同，请换一个名称`);else if(k.books.includes(n))j(`warning`,`已存在同名世界书「${n}」`);else try{let r=await O(),i=f(),a=k.globalActive.has(e),o=t?k.bookData:await r.loadWorldInfo(e);if(!o){j(`error`,`无法读取世界书「${e}」`);return}let s=structuredClone(o);await r.saveWorldInfo(n,s,!0),await r.deleteWorldInfo(e),await r.updateWorldInfoList?.(),await lr(),p(e,n);let c=!1,l=r.world_info?.charLore;if(Array.isArray(l))for(let t of l)Array.isArray(t?.extraBooks)&&t.extraBooks.includes(e)&&(t.extraBooks=[...new Set(t.extraBooks.map(t=>t===e?n:t))],c=!0);i?.powerUserSettings?.persona_description_lorebook===e&&(i.powerUserSettings.persona_description_lorebook=n,c=!0);let u=i?.powerUserSettings?.persona_descriptions;if(u&&typeof u==`object`)for(let t of Object.values(u))t&&t.lorebook===e&&(t.lorebook=n,c=!0);c&&i?.saveSettingsDebounced?.(),i?.chatMetadata?.world_info===e&&(i.chatMetadata.world_info=n,await i.saveMetadata?.()),a&&await R([n],!0,{silentToast:!0});let d=(i?.characters??[]).filter(t=>t?.data?.extensions?.world===e&&t?.avatar);if(d.length>0&&await st(`世界书已重命名为「${n}」。
有 ${d.length} 张角色卡将原书作为主世界书绑定，是否同步更新这些角色卡的主世界书绑定？`,`同步更新绑定`)){let e=typeof i?.getRequestHeaders==`function`?i.getRequestHeaders():{"Content-Type":`application/json`},t=0;for(let r of d)try{(await fetch(`/api/characters/merge-attributes`,{method:`POST`,headers:e,body:JSON.stringify({avatar:r.avatar,data:{extensions:{world:n}}})})).ok&&(r.data?.extensions&&(r.data.extensions.world=n),t+=1)}catch(e){A(`更新角色主世界书绑定失败:`,r.name,e)}t>0&&(un(),j(`success`,`已同步更新 ${t} 张角色卡的主世界书绑定`))}k.selectedBook===e&&(k.selectedBook=n),un(),$(),j(`success`,`已重命名为「${n}」`)}catch(e){A(`重命名世界书失败:`,e),j(`error`,`重命名失败：${e.message}`)}}}async function da(){await ua(k.selectedBook)}async function eo(e,{openAfter:t=!1}={}){if(!e)return;let n=e===k.selectedBook&&!!k.bookData;n&&k.saveTimer&&await V();let r=`${e} (副本)`;try{let t=await O();typeof t.getFreeWorldName==`function`&&(r=t.getFreeWorldName(e))}catch{}let i=await ct(`复制世界书「${e}」为新文件：`,r,`创建副本`);if(i){if(k.books.includes(i))j(`warning`,`已存在同名世界书「${i}」`);else try{let r=await O(),a=n?k.bookData:await r.loadWorldInfo(e);if(!a){j(`error`,`无法读取世界书「${e}」`);return}await r.saveWorldInfo(i,structuredClone(a),!0),await r.updateWorldInfoList?.(),await lr(),j(`success`,`已复制世界书「${i}」`),t?await ai(i):Y()}catch(e){A(`复制世界书失败:`,e),j(`error`,`复制世界书失败：${e.message}`)}}}async function to(){await eo(k.selectedBook,{openAfter:!0})}async function no(){let e=k.selectedBook;if(!e)return;k.saveTimer&&await V();let n=k.selectedUid,r=k.els?.entryList?.scrollTop??0;k.loadingBook=!0,Z();try{let r=await O();r.worldInfoCache?.delete?.(e);let i=await r.loadWorldInfo(e);k.bookData=i?structuredClone(i):{entries:{}},k.bookData.entries&&typeof k.bookData.entries==`object`||(k.bookData.entries={}),k.selectedUid=n!==null&&k.bookData.entries[n]?n:P(F(),t().wiSort)[0]?.uid??null,j(`info`,`已重新加载当前世界书`)}catch(e){A(`刷新世界书失败:`,e),j(`error`,`刷新失败：${e.message}`)}finally{if(k.loadingBook=!1,X(),Z(),k.els?.entryList&&r>0){let e=Math.max(0,k.els.entryList.scrollHeight-k.els.entryList.clientHeight);k.els.entryList.scrollTop=Math.min(r,e)}Q()}}async function ro(){if(!k.selectedBook||!k.bookData?.entries)return;let e=0;for(let t of Object.values(k.bookData.entries)){if(!t||typeof t!=`object`)continue;let n=String(t.comment??``).trim().length>0,r=Array.isArray(t.key)?t.key.filter(Boolean):[];!n&&r.length>0&&(t.comment=r.join(`, `).slice(0,ae),N(k.bookData,t.uid,`comment`,t.comment),e+=1)}e===0?j(`info`,`所有含主关键词的条目均已有标题，无需补全`):(Z(),Q(),await V(),j(`success`,`已用主关键词补全 ${e} 个条目的标题`))}async function io(e,n,r=`before`){if(!k.selectedBook||!k.bookData?.entries)return;let a=new Set((e??[]).map(Number).filter(e=>Number.isFinite(e)&&!!k.bookData.entries[e])),o=Number(n);if(a.size===0||!Number.isFinite(o)||a.has(o))return;let s=t(),c=s.wiSort||`priority`,l=cn(c,!!s.wiGroupByPos),u=l.filter(e=>a.has(Number(e.uid))),d=l.filter(e=>!a.has(Number(e.uid))),f=d.findIndex(e=>Number(e.uid)===o);if(u.length===0||f<0)return;let p=r===`after`?f+1:f;d.splice(p,0,...u),d.forEach((e,t)=>{e.displayIndex=t,N(k.bookData,e.uid,`displayIndex`,t)});let m=c!==`custom`;m&&i(`wiSort`,`custom`),Z(),await V(),m&&j(`info`,`已切换为「自定义（拖拽）」排序并保存顺序`)}async function ao(){if(!k.selectedBook||!k.bookData)return;let e=await O(),t=en(k.bookData.entries)+1,n=e.createWorldInfoEntry(k.selectedBook,k.bookData);n&&(n.comment=`新条目`,n.displayIndex=t,N(k.bookData,n.uid,`comment`,n.comment),N(k.bookData,n.uid,`displayIndex`,n.displayIndex),k.selectedUid=n.uid,k.contentExpanded=!0,X(),Z(),Q(),k.mobEdPane=`editor`,z(),nd(n.uid),await V(),k.els?.editor?.querySelector(`.st-wi-title-in`)?.focus())}async function oo(){if(!k.selectedBook||!k.bookData||k.selectedUid===null)return;let e=await O(),t=en(k.bookData.entries)+1,n=e.duplicateWorldInfoEntry(k.bookData,k.selectedUid);n&&(n.displayIndex=t,N(k.bookData,n.uid,`displayIndex`,n.displayIndex),k.selectedUid=n.uid,k.contentExpanded=tr(),X(),Z(),Q(),nd(n.uid),await V())}async function so(){if(!k.selectedBook||!k.bookData||k.selectedUid===null)return;let e=k.bookData.entries?.[k.selectedUid];if(!await st(`确定删除条目「${e?lt(e):`#${k.selectedUid}`}」？`,`删除条目`))return;let n=k.selectedUid;await(await O()).deleteWorldInfoEntry(k.bookData,n,{silent:!0}),rn(k.bookData,n),k.selectedEntryUids.delete(n),k.selectedUid=P(F(),t().wiSort)[0]?.uid??null,k.contentExpanded=tr(),X(),Z(),Q(),await V()}async function co(e){if(!k.bookData?.entries)return;let t=[...k.selectedEntryUids];if(t.length===0)return;let n=0;for(let r of t){let t=k.bookData.entries[r];t&&(e===`enable`?(t.disable=!1,N(k.bookData,t.uid,`disable`,!1)):e===`disable`?(t.disable=!0,N(k.bookData,t.uid,`disable`,!0)):e===`constant`?(t.disable=!1,N(k.bookData,t.uid,`disable`,!1),an(k.bookData,t,`constant`)):e===`keyword`?(t.disable=!1,N(k.bookData,t.uid,`disable`,!1),an(k.bookData,t,`normal`)):e===`vectorized`&&(t.disable=!1,N(k.bookData,t.uid,`disable`,!1),an(k.bookData,t,`vectorized`)),n+=1)}n>0&&(Z(),Q(),await V(),j(`success`,`已将 ${n} 个条目${{enable:`开启`,disable:`关闭`,constant:`设为蓝灯常驻`,keyword:`设为绿灯关键词`,vectorized:`设为紫灯向量化`}[e]||`更新`}`))}async function lo({position:e,depth:t,role:n,order:r}){if(!k.bookData?.entries)return;let i=[...k.selectedEntryUids];if(i.length===0)return;let a=0;for(let o of i){let i=k.bookData.entries[o];i&&(e!==null&&(i.position=e,N(k.bookData,i.uid,`position`,e),e!==4&&(i.role=null,N(k.bookData,i.uid,`role`,null))),i.position===4&&(t!==null&&(i.depth=t,N(k.bookData,i.uid,`depth`,t)),n!==null&&(i.role=n,N(k.bookData,i.uid,`role`,n))),r!==null&&(i.order=r,N(k.bookData,i.uid,`order`,r)),a+=1)}a>0&&(k.entryBatchPosOpen=!1,Z(),Q(),await V(),j(`success`,`已更新 ${a} 个条目的注入位置与参数`))}async function uo(){if(!k.bookData?.entries)return;let e=[...k.selectedEntryUids];if(e.length===0)return;let t=await O(),n=en(k.bookData.entries)+1,r=0;for(let i of e){if(!k.bookData.entries[i])continue;let e=t.duplicateWorldInfoEntry(k.bookData,i);e&&(e.displayIndex=n++,N(k.bookData,e.uid,`displayIndex`,e.displayIndex),r+=1)}r>0&&(X(),Z(),await V(),j(`success`,`已复制 ${r} 个条目`))}async function es(){if(!k.bookData?.entries)return;let e=[...k.selectedEntryUids].filter(e=>!!k.bookData.entries[e]);if(e.length===0||!await st(`确定删除选中的 ${e.length} 个条目吗？此操作不可撤销。`,`删除 ${e.length} 条`))return;let n=await O();for(let t of e)await n.deleteWorldInfoEntry(k.bookData,t,{silent:!0}),rn(k.bookData,t),k.selectedEntryUids.delete(t);k.selectedUid!==null&&!k.bookData.entries[k.selectedUid]&&(k.selectedUid=P(F(),t().wiSort)[0]?.uid??null,k.contentExpanded=tr()),k.selectedEntryUids.size===0&&(k.entrySelectMode=!1),X(),Z(),Q(),await V(),j(`success`,`已删除 ${e.length} 个条目`)}function ts(e=null){k.bookSelectMode=!0,e&&(k.selectedBooks.add(e),k.lastSelectedBook=e),J()}function ns(){(k.bookSelectMode||k.selectedBooks.size!==0)&&(k.bookSelectMode=!1,k.selectedBooks.clear(),k.lastSelectedBook=null,J())}function rs(e,{shiftKey:t=!1}={}){if(e){if(k.bookSelectMode||(k.bookSelectMode=!0),t&&k.lastSelectedBook&&k.lastSelectedBook!==e){let t=cr(),n=t.indexOf(k.lastSelectedBook),r=t.indexOf(e);if(n>=0&&r>=0){let[i,a]=n<r?[n,r]:[r,n],o=!k.selectedBooks.has(e);for(let e=i;e<=a;e++)o?k.selectedBooks.add(t[e]):k.selectedBooks.delete(t[e]);k.lastSelectedBook=e,J();return}}k.selectedBooks.has(e)?k.selectedBooks.delete(e):k.selectedBooks.add(e),k.lastSelectedBook=e,J()}}function is(e=null){k.groupSelectMode=!0,k.groupBatchColorOpen=!1,e&&(k.selectedGroupIds.add(e),k.lastSelectedGroupId=e),q()}function as(){(k.groupSelectMode||k.selectedGroupIds.size!==0)&&(k.groupSelectMode=!1,k.selectedGroupIds.clear(),k.lastSelectedGroupId=null,k.groupBatchColorOpen=!1,q())}function os(e,{shiftKey:t=!1}={}){if(e){if(k.groupSelectMode||(k.groupSelectMode=!0),t&&k.lastSelectedGroupId&&k.lastSelectedGroupId!==e){let t=h(),n=t.findIndex(e=>e.id===k.lastSelectedGroupId),r=t.findIndex(t=>t.id===e);if(n>=0&&r>=0){let[i,a]=n<r?[n,r]:[r,n],o=!k.selectedGroupIds.has(e);for(let e=i;e<=a;e++)o?k.selectedGroupIds.add(t[e].id):k.selectedGroupIds.delete(t[e].id);k.lastSelectedGroupId=e,q();return}}k.selectedGroupIds.has(e)?k.selectedGroupIds.delete(e):k.selectedGroupIds.add(e),k.lastSelectedGroupId=e,q()}}function ss(e=null){k.entrySelectMode=!0,k.entryBatchPosOpen=!1,e!=null&&(k.selectedEntryUids.add(Number(e)),k.lastSelectedEntryUid=Number(e)),id()}function cs(e=!0){(k.entrySelectMode||k.selectedEntryUids.size!==0)&&(k.entrySelectMode=!1,k.selectedEntryUids.clear(),k.lastSelectedEntryUid=null,k.entryBatchPosOpen=!1,e&&id())}function ls(e,{shiftKey:t=!1}={}){let n=Number(e);if(Number.isFinite(n)){if(k.entrySelectMode||(k.entrySelectMode=!0),t&&k.lastSelectedEntryUid!==null&&k.lastSelectedEntryUid!==n){let e=L(),t=e.findIndex(e=>Number(e.uid)===k.lastSelectedEntryUid),r=e.findIndex(e=>Number(e.uid)===n);if(t>=0&&r>=0){let[i,a]=t<r?[t,r]:[r,t],o=!k.selectedEntryUids.has(n);for(let t=i;t<=a;t++){let n=Number(e[t].uid);o?k.selectedEntryUids.add(n):k.selectedEntryUids.delete(n)}k.lastSelectedEntryUid=n,id();return}}k.selectedEntryUids.has(n)?k.selectedEntryUids.delete(n):k.selectedEntryUids.add(n),k.lastSelectedEntryUid=n,id()}}function us(e){let t=[...new Set((e??[]).filter(e=>k.books.includes(e)))];if(t.length===0)return;k.groupModalEl||nc(),k.groupModalOpen=!0,k.groupModalMode=`assign-groups`,k.groupModalBooks=t,k.groupModalTargetGroupId=null,k.groupModalPickSet.clear(),k.groupModalQuery=``,k.groupModalChanges.clear();let n=k.groupModalEl.querySelector(`.st-wigm-search`);n&&(n.value=``),k.groupModalEl.classList.add(`is-open`),k.groupModalEl.setAttribute(`aria-hidden`,`false`),W()}function ds(t){let n=e(t);if(!n)return;k.groupModalEl||nc(),k.groupModalOpen=!0,k.groupModalMode=`pick-books`,k.groupModalBooks=[],k.groupModalTargetGroupId=n.id,k.groupModalPickSet=new Set(or(n)),k.groupModalPickHideBound=!!k.hideBound,k.groupModalQuery=``,k.groupModalChanges.clear();let r=k.groupModalEl.querySelector(`.st-wigm-search`);r&&(r.value=``),k.groupModalEl.classList.add(`is-open`),k.groupModalEl.setAttribute(`aria-hidden`,`false`),W()}function U(){k.groupModalEl&&(k.groupModalOpen=!1,k.groupModalBooks=[],k.groupModalTargetGroupId=null,k.groupModalPickSet.clear(),k.groupModalChanges.clear(),k.groupModalEl.classList.remove(`is-open`),k.groupModalEl.setAttribute(`aria-hidden`,`true`))}function ec(e,t){let n=0;for(let r of t)e.books.includes(r)&&(n+=1);return n===0?{state:`none`,count:n}:n===t.length?{state:`all`,count:n}:{state:`partial`,count:n}}function tc(){let e=I(),t=k.groupModalQuery.trim().toLowerCase();return k.books.filter(n=>!(k.groupModalPickHideBound&&!k.groupModalPickSet.has(n)&&(e.get(n)?.length??0)>0||t&&![n,...(e.get(n)??[]).map(e=>e.name)].join(`
`).toLowerCase().includes(t))).sort((e,t)=>Number(k.groupModalPickSet.has(t))-Number(k.groupModalPickSet.has(e))||Number(k.globalActive.has(t))-Number(k.globalActive.has(e))||r.compare(e,t))}function W(){let t=k.groupModalEl;if(!t||!k.groupModalOpen)return;let n=k.groupModalMode===`pick-books`;t.dataset.mode=k.groupModalMode;let r=t.querySelector(`.st-wigm-title`),i=t.querySelector(`.st-wigm-sub`),a=t.querySelector(`.st-wigm-create-row`),o=t.querySelector(`.st-wigm-pick-bar`),s=t.querySelector(`.st-wigm-search`),c=t.querySelector(`[data-wigm="apply"]`),l=t.querySelector(`.st-wigm-list`);if(!l)return;if(a&&(a.hidden=n),o&&(o.hidden=!n),n){let t=e(k.groupModalTargetGroupId);if(!t){U();return}let n=I(),a=tc(),u=a.length>0&&a.every(e=>k.groupModalPickSet.has(e)),d=k.books.filter(e=>(n.get(e)?.length??0)>0).length;if(r&&(r.textContent=`添加世界书到分组`),i&&(i.textContent=`「${t.name}」 · 已选 ${k.groupModalPickSet.size} 本`),s&&(s.placeholder=`搜索世界书名称或绑定角色…`),o&&(o.innerHTML=`
                <button type="button" class="st-wi-filter-pill${k.groupModalPickHideBound?` is-active`:``}" data-wigm="toggle-pick-hide-bound">
                    <i class="fa-solid fa-link-slash"></i>
                    <span>隐藏角色绑定${d>0?` (${d})`:``}</span>
                </button>
                <div class="st-wigm-pick-links">
                    <button type="button" class="st-wi-link-btn" data-wigm="pick-toggle-all">${u?`取消全选`:`全选(${a.length})`}</button>
                    <button type="button" class="st-wi-link-btn" data-wigm="pick-clear">清空</button>
                </div>`),c&&(c.disabled=!1,c.textContent=`保存分组（${k.groupModalPickSet.size} 本）`),a.length===0){l.innerHTML=`<div class="st-wi-empty-sm">${k.books.length===0?`当前还没有世界书。`:k.groupModalPickHideBound?`没有匹配的独立世界书，可关闭上方「隐藏角色绑定」查看全部。`:`没有匹配的世界书。`}</div>`;return}l.innerHTML=a.map(e=>{let t=k.groupModalPickSet.has(e),r=k.globalActive.has(e),i=n.get(e)??[],a=i.length>0?`<span class="st-wigm-diff is-mix" title="绑定角色：${y(i.map(e=>e.name).join(`、`))}"><i class="fa-solid fa-link"></i> ${y(i[0].name)}${i.length>1?` +${i.length-1}`:``}</span>`:`<span class="st-wigm-diff is-done">独立世界书</span>`;return`
                    <button type="button" class="st-wigm-row${t?` is-all`:``}" data-wigm-book="${y(e)}">
                        <span class="st-wigm-box">${t?`<i class="fa-solid fa-check"></i>`:``}</span>
                        <span class="st-wi-nav-lamp${r?` is-on`:``}" title="${r?`全局已开启`:`未全局开启`}"></span>
                        <span class="st-wigm-name">${y(e)}</span>
                        ${a}
                    </button>`}).join(``);return}let u=k.groupModalBooks,d=h(),f=k.groupModalQuery.trim().toLowerCase(),p=f?d.filter(e=>e.name.toLowerCase().includes(f)):d;if(r&&(r.textContent=`设置世界书分组`),i&&(i.textContent=u.length===1?`「${u[0]}」`:`已选 ${u.length} 本世界书`),s&&(s.placeholder=`搜索分组…`),c){let e=k.groupModalChanges.size;c.disabled=e===0,c.textContent=e>0?`应用更改（${e} 项）`:`应用更改`}l.innerHTML=p.length===0?`<div class="st-wi-empty-sm">${d.length===0?`还没有世界书分组，在上方输入名称回车即可新建并勾选。`:`没有匹配的分组。`}</div>`:p.map(e=>{let t=ec(e,u),n=k.groupModalChanges.get(e.id)||null,r=n===`add`?`all`:n===`remove`?`none`:t.state,i=n===`add`?`<span class="st-wigm-diff is-add">+ 加入分组</span>`:n===`remove`?`<span class="st-wigm-diff is-rm">- 移出分组</span>`:t.state===`partial`?`<span class="st-wigm-diff is-mix">${t.count}/${u.length} 已在</span>`:t.state===`all`?`<span class="st-wigm-diff is-done">已在组内</span>`:``;return`
                <button type="button" class="st-wigm-row${r===`all`?` is-all`:r===`partial`?` is-partial`:``}" data-wigm-gid="${y(e.id)}">
                    <span class="st-wigm-box">
                        ${r===`all`?`<i class="fa-solid fa-check"></i>`:r===`partial`?`<i class="fa-solid fa-minus"></i>`:``}
                    </span>
                    <span class="st-wi-gdot-color"${e.color?` style="background:${y(e.color)}"`:``}></span>
                    <span class="st-wigm-name">${y(e.name)}</span>
                    ${i}
                </button>`}).join(``)}function nc(){document.getElementById(w)?.remove();let t=document.createElement(`div`);t.id=w,t.className=`st-shell-root`,t.setAttribute(`aria-hidden`,`true`),t.innerHTML=`
        <div class="st-wigm-card" role="dialog" aria-label="管理世界书分组">
            <header class="st-wigm-head">
                <div class="st-wigm-title-wrap">
                    <i class="fa-solid fa-folder-tree"></i>
                    <h3 class="st-wigm-title">设置世界书分组</h3>
                    <span class="st-wigm-sub"></span>
                </div>
                <button type="button" class="st-icon-btn" data-wigm="close" title="关闭"><i class="fa-solid fa-xmark"></i></button>
            </header>
            <div class="st-wigm-toolbar">
                <div class="st-wigm-create-row">
                    <input type="text" class="st-wigm-new-in" placeholder="输入新分组名，按回车创建…" autocomplete="off" spellcheck="false">
                    <button type="button" class="st-btn st-btn-primary st-btn-xs" data-wigm="create">
                        <i class="fa-solid fa-plus"></i> 新建
                    </button>
                </div>
                <input type="search" class="st-wigm-search" placeholder="搜索分组…" autocomplete="off" spellcheck="false">
                <div class="st-wigm-pick-bar" hidden></div>
            </div>
            <div class="st-wigm-list"></div>
            <footer class="st-wigm-foot">
                <span class="st-wigm-hint">分组设置会自动跨设备同步</span>
                <div class="st-wigm-foot-ops">
                    <button type="button" class="st-btn st-btn-ghost" data-wigm="close">取消</button>
                    <button type="button" class="st-btn st-btn-primary" data-wigm="apply" disabled>应用更改</button>
                </div>
            </footer>
        </div>`,document.body.appendChild(t),k.groupModalEl=t;let n=t.querySelector(`.st-wigm-new-in`),r=()=>{let e=String(n?.value??``).trim();if(!e)return;let t=l(e);t?.group&&(n.value=``,k.groupModalChanges.set(t.group.id,`add`),W())};n?.addEventListener(`keydown`,e=>{e.key===`Enter`&&(e.preventDefault(),r())});let i=t.querySelector(`.st-wigm-search`);i?.addEventListener(`input`,()=>{k.groupModalQuery=i.value,W()}),t.addEventListener(`click`,n=>{if(n.target===t)return U();let i=n.target.closest(`[data-wigm]`)?.dataset.wigm;if(i===`close`)return U();if(i===`create`)return r();if(i===`toggle-pick-hide-bound`){k.groupModalPickHideBound=!k.groupModalPickHideBound,W();return}if(i===`pick-toggle-all`){let e=tc();if(e.length>0&&e.every(e=>k.groupModalPickSet.has(e)))for(let t of e)k.groupModalPickSet.delete(t);else for(let t of e)k.groupModalPickSet.add(t);W();return}if(i===`pick-clear`){k.groupModalPickSet.clear(),W();return}if(i===`apply`){if(k.groupModalMode===`pick-books`){let t=k.groupModalTargetGroupId,n=e(t),r=m(t,[...k.groupModalPickSet]);U(),r&&j(`success`,`已更新分组「${n?.name??``}」的书目`),$();return}let t=[],n=[];for(let[e,r]of k.groupModalChanges.entries())r===`add`?t.push(e):r===`remove`&&n.push(e);let r=u(k.groupModalBooks,{addGroupIds:t,removeGroupIds:n});U(),r&&j(`success`,`世界书分组已更新`),$();return}let a=n.target.closest(`[data-wigm-book]`);if(a&&k.groupModalMode===`pick-books`){let e=a.dataset.wigmBook;e&&(k.groupModalPickSet.has(e)?k.groupModalPickSet.delete(e):k.groupModalPickSet.add(e),W());return}let o=n.target.closest(`[data-wigm-gid]`);if(o){let t=o.dataset.wigmGid,n=e(t);if(!n)return;let r=ec(n,k.groupModalBooks),i=k.groupModalChanges.get(t)||null;i===`add`?r.state===`none`?k.groupModalChanges.delete(t):k.groupModalChanges.set(t,`remove`):i===`remove`?r.state===`all`?k.groupModalChanges.delete(t):k.groupModalChanges.set(t,`add`):r.state===`all`?k.groupModalChanges.set(t,`remove`):k.groupModalChanges.set(t,`add`),W()}})}function rc(e){let t=e?.entries||{};for(let e=0;e<1e6;e++)if(!(e in t))return e;return Date.now()}function ic(e,t){if(!k.selectedBook||!k.bookData?.entries)return;let n=[...new Set((t??[]).map(Number).filter(e=>Number.isFinite(e)&&!!k.bookData.entries[e]))];if(n.length===0)return;if(k.books.filter(e=>e!==k.selectedBook).length===0){j(`info`,`当前没有其他世界书，请先新建一本再操作`);return}k.transferModalEl||cc(),k.transferModalOpen=!0,k.transferMode=e===`move`?`move`:`copy`,k.transferUids=n,k.transferQuery=``,k.transferTargetBook=``,k.transferBusy=!1;let r=k.transferModalEl.querySelector(`.st-witm-search`);r&&(r.value=``),k.transferModalEl.classList.add(`is-open`),k.transferModalEl.setAttribute(`aria-hidden`,`false`),oc(),r?.focus()}function G(){k.transferModalEl&&(k.transferModalOpen=!1,k.transferUids=[],k.transferTargetBook=``,k.transferBusy=!1,k.transferModalEl.classList.remove(`is-open`),k.transferModalEl.setAttribute(`aria-hidden`,`true`))}function ac(){let e=I(),t=k.transferQuery.trim().toLowerCase();return k.books.filter(n=>n===k.selectedBook?!1:!t||[n,...(e.get(n)??[]).map(e=>e.name)].join(`
`).toLowerCase().includes(t)).sort((e,t)=>Number(k.globalActive.has(t))-Number(k.globalActive.has(e))||r.compare(e,t))}function oc(){let e=k.transferModalEl;if(!e||!k.transferModalOpen)return;let t=k.transferMode===`move`,n=k.transferUids,r=e.querySelector(`.st-witm-ico`),i=e.querySelector(`.st-witm-title`),a=e.querySelector(`.st-witm-sub`),o=e.querySelector(`.st-witm-hint`),s=e.querySelector(`[data-witm="apply"]`),c=e.querySelector(`[data-witm="close-btn"]`),l=e.querySelector(`.st-witm-list`);if(!l)return;if(r&&(r.className=`fa-solid ${t?`fa-right-from-bracket`:`fa-file-export`} st-witm-ico`),i&&(i.textContent=t?`移动到其他世界书`:`复制到其他世界书`),a){if(n.length===1){let e=k.bookData?.entries?.[n[0]];a.textContent=e?`「${lt(e)}」`:`1 个条目`}else a.textContent=`已选 ${n.length} 个条目`}if(o&&(o.textContent=t?`移动后将从当前世界书移除原条目`:`复制后当前世界书中的原条目保持不变`),s){let e=k.transferTargetBook;s.disabled=k.transferBusy||!e,s.textContent=k.transferBusy?t?`正在移动…`:`正在复制…`:e?`${t?`移动到`:`复制到`}「${e}」`:`请选择目标世界书`}c&&(c.disabled=k.transferBusy);let u=I(),d=ac();l.innerHTML=d.length===0?`<div class="st-wi-empty-sm">${k.books.length<=1?`没有其他可选的世界书。`:`没有匹配的目标世界书。`}</div>`:d.map(e=>{let t=e===k.transferTargetBook,n=k.globalActive.has(e),r=u.get(e)??[],i=r.length>0?`<span class="st-wigm-diff is-mix" title="绑定角色：${y(r.map(e=>e.name).join(`、`))}"><i class="fa-solid fa-link"></i> ${y(r[0].name)}${r.length>1?` +${r.length-1}`:``}</span>`:`<span class="st-wigm-diff is-done">独立书</span>`;return`
                <button type="button" class="st-wigm-row st-witm-row${t?` is-all`:``}" data-witm-book="${y(e)}">
                    <span class="st-wigm-box st-witm-radio">${t?`<i class="fa-solid fa-check"></i>`:``}</span>
                    <span class="st-wi-nav-lamp${n?` is-on`:``}" title="${n?`全局已开启`:`未全局开启`}"></span>
                    <span class="st-wigm-name">${y(e)}</span>
                    ${i}
                </button>`}).join(``)}async function sc(){if(k.transferBusy)return;let e=k.transferTargetBook,n=k.transferMode,r=[...k.transferUids];if(e&&e!==k.selectedBook&&r.length!==0&&k.bookData?.entries){k.transferBusy=!0,oc();try{k.saveTimer&&await V();let i=r.map(e=>({uid:e,data:k.bookData?.entries?.[e]})).filter(e=>!!e.data);if(i.length===0){G();return}let a=await O(),o=await a.loadWorldInfo(e),s=o&&typeof o==`object`?structuredClone(o):{entries:{}};s.entries&&typeof s.entries==`object`||(s.entries={});let c=en(s.entries)+1,l=0;for(let t of i){let n=structuredClone(t.data);delete n.uid,n.displayIndex=c++;let r=null;if(typeof a.createWorldInfoEntry==`function`&&(r=a.createWorldInfoEntry(e,s)),r&&typeof r==`object`)Object.assign(r,n);else{let e=rc(s);s.entries[e]={...n,uid:e}}l+=1}await a.saveWorldInfo(e,s,!0);try{a.reloadEditor?.(e,!1)}catch{}if(n===`move`){for(let e of i)typeof a.deleteWorldInfoEntry==`function`?await a.deleteWorldInfoEntry(k.bookData,e.uid,{silent:!0}):delete k.bookData.entries[e.uid],rn(k.bookData,e.uid),k.selectedEntryUids.delete(e.uid);k.selectedUid!==null&&!k.bookData.entries[k.selectedUid]&&(k.selectedUid=P(F(),t().wiSort)[0]?.uid??null,k.contentExpanded=tr()),k.selectedEntryUids.size===0&&(k.entrySelectMode=!1),await V(),X(),Z(),Q()}G(),j(`success`,`${n===`move`?`已移动`:`已复制`} ${l} 个条目到「${e}」`)}catch(e){A(`跨书传输条目失败:`,e),k.transferBusy=!1,oc(),j(`error`,`${n===`move`?`移动`:`复制`}条目失败，源条目未被改动`)}}}function cc(){document.getElementById(re)?.remove();let e=document.createElement(`div`);e.id=re,e.className=`st-shell-root`,e.setAttribute(`aria-hidden`,`true`),e.innerHTML=`
        <div class="st-wigm-card" role="dialog" aria-label="转移世界书条目">
            <header class="st-wigm-head">
                <div class="st-wigm-title-wrap">
                    <i class="fa-solid fa-file-export st-witm-ico"></i>
                    <h3 class="st-witm-title">复制到其他世界书</h3>
                    <span class="st-wigm-sub st-witm-sub"></span>
                </div>
                <button type="button" class="st-icon-btn" data-witm="close" title="关闭"><i class="fa-solid fa-xmark"></i></button>
            </header>
            <div class="st-wigm-toolbar">
                <input type="search" class="st-wigm-search st-witm-search" placeholder="搜索目标世界书或关联角色…" autocomplete="off" spellcheck="false">
            </div>
            <div class="st-wigm-list st-witm-list"></div>
            <footer class="st-wigm-foot">
                <span class="st-wigm-hint st-witm-hint"></span>
                <div class="st-wigm-foot-ops">
                    <button type="button" class="st-btn st-btn-ghost" data-witm="close-btn">取消</button>
                    <button type="button" class="st-btn st-btn-primary" data-witm="apply" disabled>请选择目标世界书</button>
                </div>
            </footer>
        </div>`,document.body.appendChild(e),k.transferModalEl=e;let t=e.querySelector(`.st-witm-search`);t?.addEventListener(`input`,()=>{k.transferQuery=t.value,oc()}),e.addEventListener(`click`,t=>{if(k.transferBusy)return;if(t.target===e)return G();let n=t.target.closest(`[data-witm]`)?.dataset.witm;if(n===`close`||n===`close-btn`)return G();if(n===`apply`){sc();return}let r=t.target.closest(`[data-witm-book]`);if(r){let e=r.dataset.witmBook;e&&(k.transferTargetBook=e,oc())}})}function lc(){if(!k.selectedBook||!k.bookData?.entries)return;if(F().length===0){j(`info`,`当前世界书没有条目可设置顺序`);return}k.applyOrderModalEl||tl(),k.applyOrderModalOpen=!0,k.applyOrderStart=100,k.applyOrderStep=1,k.applyOrderAsc=!1;let e=k.applyOrderModalEl,t=e.querySelector(`.st-wiao-start`),n=e.querySelector(`.st-wiao-step`),r=e.querySelector(`.st-wiao-asc`);t&&(t.value=String(k.applyOrderStart)),n&&(n.value=String(k.applyOrderStep)),r&&(r.checked=k.applyOrderAsc),e.classList.add(`is-open`),e.setAttribute(`aria-hidden`,`false`),dc(),t?.focus(),t?.select?.()}function uc(){k.applyOrderModalEl&&(k.applyOrderModalOpen=!1,k.applyOrderModalEl.classList.remove(`is-open`),k.applyOrderModalEl.setAttribute(`aria-hidden`,`true`))}function dc(){let e=k.applyOrderModalEl;if(!e||!k.applyOrderModalOpen)return;let n=t(),r=E.find(e=>e.id===n.wiSort)??E[0],i=!!n.wiGroupByPos,a=cn(n.wiSort,i),o=a.length,s=Number(k.applyOrderStart),c=Number(k.applyOrderStep),l=!!k.applyOrderAsc,u=Number.isFinite(s)&&s>=0&&Number.isFinite(c)&&c>=1,d=e.querySelector(`.st-wiao-sub`),f=e.querySelector(`.st-wiao-mode`),p=e.querySelector(`.st-wiao-warn`),m=e.querySelector(`.st-wiao-preview`),h=e.querySelector(`[data-wiao="apply"]`);if(d&&(d.textContent=`共 ${o} 条`),f&&(f.textContent=`当前排序：${r.label}${i?`（按位置分组顺序）`:``}`),h&&(h.disabled=!u||o===0),!u||o===0){p&&(p.hidden=!1,p.textContent=`请输入有效的起始值（≥ 0）与步长（≥ 1）。`),m&&(m.innerHTML=``);return}let g=l?s+(o-1)*c:s-(o-1)*c;if(p){if(!l&&g<0){let e=(o-1)*c;p.hidden=!1,p.innerHTML=`<i class="fa-solid fa-triangle-exclamation"></i><span>按当前设置，部分末尾条目的顺序值会降为 <strong>0</strong> 并产生重复。建议将起始值调至至少 <strong>${e}</strong>。</span>`}else p.hidden=!0,p.innerHTML=``}if(m){let e=e=>l?s+e*c:Math.max(s-e*c,0),t=[];if(o<=4)for(let e=0;e<o;e++)t.push(e);else t.push(0,1,-1,o-2,o-1);m.innerHTML=t.map(t=>{if(t===-1)return`<div class="st-wiao-prev-ellipsis">… 中间省略 ${o-4} 条 …</div>`;let n=a[t],r=M(n.order,100),i=e(t);return`
                    <div class="st-wiao-prev-row">
                        <span class="st-wiao-prev-idx">#${t+1}</span>
                        <span class="st-wiao-prev-name">${y(lt(n))}</span>
                        <span class="st-wiao-prev-val">${r} → <strong>${i}</strong></span>
                    </div>`}).join(``)}}async function el(){if(!k.selectedBook||!k.bookData?.entries)return;let e=Number(k.applyOrderStart),n=Number(k.applyOrderStep),r=!!k.applyOrderAsc;if(!Number.isFinite(e)||e<0){j(`error`,`起始值必须是大于或等于 0 的数字`);return}if(!Number.isFinite(n)||n<1){j(`error`,`步长必须是大于或等于 1 的数字`);return}let i=t(),a=cn(i.wiSort,!!i.wiGroupByPos),o=0;a.forEach((t,i)=>{let a=r?e+i*n:Math.max(e-i*n,0);t.order!==a&&(t.order=a,N(k.bookData,t.uid,`order`,a),o+=1)}),uc(),o>0?(Z(),Q(),await V(),j(`success`,`已更新 ${o} 个条目的顺序 (Order)`)):j(`info`,`所有条目的顺序 (Order) 已是最新，无需修改`)}function tl(){document.getElementById(T)?.remove();let e=document.createElement(`div`);e.id=T,e.className=`st-shell-root`,e.setAttribute(`aria-hidden`,`true`),e.innerHTML=`
        <div class="st-wigm-card st-wiao-card" role="dialog" aria-label="应用当前排序为顺序">
            <header class="st-wigm-head">
                <div class="st-wigm-title-wrap">
                    <i class="fa-solid fa-arrow-down-9-1"></i>
                    <h3>应用当前排序为顺序 (Order)</h3>
                    <span class="st-wigm-sub st-wiao-sub"></span>
                </div>
                <button type="button" class="st-icon-btn" data-wiao="close" title="关闭"><i class="fa-solid fa-xmark"></i></button>
            </header>
            <div class="st-wiao-body">
                <div class="st-wiao-danger-note">
                    <i class="fa-solid fa-circle-info"></i>
                    <div>
                        <strong>此操作会改写全部条目的 Order 值，影响提示词注入顺序与预算优先级。</strong>
                        <span>默认降序排列，排在前面的条目将获得更大的 Order 值。</span>
                    </div>
                </div>
                <div class="st-wiao-mode"></div>
                <div class="st-wiao-fields">
                    <label class="st-wi-field">
                        <span>起始值 (Starting value)</span>
                        <input type="number" class="st-wiao-start" min="0" step="1" value="100">
                    </label>
                    <label class="st-wi-field">
                        <span>步长 (Step)</span>
                        <input type="number" class="st-wiao-step" min="1" step="1" value="1">
                    </label>
                </div>
                <label class="st-wi-chk st-wiao-asc-row">
                    <input type="checkbox" class="st-wiao-asc">
                    <span>升序排列（首条最小，依次递增）</span>
                </label>
                <div class="st-wiao-warn" hidden></div>
                <div class="st-wiao-preview-box">
                    <div class="st-wiao-preview-title">首尾顺序预览</div>
                    <div class="st-wiao-preview"></div>
                </div>
            </div>
            <footer class="st-wigm-foot">
                <span class="st-wigm-hint">确认后才会应用修改</span>
                <div class="st-wigm-foot-ops">
                    <button type="button" class="st-btn st-btn-ghost" data-wiao="close">取消</button>
                    <button type="button" class="st-btn st-btn-primary" data-wiao="apply">确认写入 Order</button>
                </div>
            </footer>
        </div>`,document.body.appendChild(e),k.applyOrderModalEl=e;let t=e.querySelector(`.st-wiao-start`),n=e.querySelector(`.st-wiao-step`),r=e.querySelector(`.st-wiao-asc`);t?.addEventListener(`input`,()=>{k.applyOrderStart=t.value===``?NaN:Number(t.value),dc()}),n?.addEventListener(`input`,()=>{k.applyOrderStep=n.value===``?NaN:Number(n.value),dc()}),r?.addEventListener(`change`,()=>{k.applyOrderAsc=!!r.checked,dc()}),e.addEventListener(`click`,t=>{if(t.target===e)return uc();let n=t.target.closest(`[data-wiao]`)?.dataset.wiao;if(n===`close`)return uc();n===`apply`&&el()})}function nl(){if(typeof k.entryDragCleanup==`function`){let e=k.entryDragCleanup;k.entryDragCleanup=null,e()}}function rl(e){e&&e.addEventListener(`pointerdown`,n=>{if(n.pointerType===`mouse`&&n.button!==0)return;let r=n.target.closest(`.st-wi-edrag`);if(!r)return;let i=r.closest(`.st-wi-eitem`);if(!i)return;let a=Number(i.dataset.uid);if(!Number.isFinite(a)||!k.bookData?.entries?.[a])return;n.preventDefault(),nl();let o=k.entrySelectMode&&k.selectedEntryUids.has(a)?[...k.selectedEntryUids].filter(e=>!!k.bookData?.entries?.[e]):[a],s=new Set(o),c=!!t().wiGroupByPos,l=new Set(o.map(e=>on(k.bookData.entries[e]).key));if(c&&l.size>1){j(`info`,`按位置分组时仅支持同组内拖拽排序，关闭分组后可自由排序`);return}let u=c?[...l][0]:null,d=n.pointerId,f=n.clientX,p=n.clientY,m=f,h=p,g=!1,_=null,v=null,ee=null,b=null,x=!1,S=0,te=()=>{v&&(v.classList.remove(`is-drop-before`,`is-drop-after`),v=null),ee=null,b=null},C=(t,n)=>{let r=document.elementFromPoint(t,n)?.closest?.(`.st-wi-eitem`);if(!r||!e.contains(r)){te(),x=!1,_&&_.classList.remove(`is-blocked`);return}let i=Number(r.dataset.uid);if(!Number.isFinite(i)||s.has(i)){te(),x=!1,_&&_.classList.remove(`is-blocked`);return}if(c&&u){let e=k.bookData?.entries?.[i],t=e?on(e).key:null;if(t&&t!==u){te(),x=!0,_&&_.classList.add(`is-blocked`);return}}x=!1,_&&_.classList.remove(`is-blocked`);let a=r.getBoundingClientRect(),o=n>a.top+a.height/2?`after`:`before`;(v!==r||b!==o)&&(te(),v=r,ee=i,b=o,r.classList.add(o===`after`?`is-drop-after`:`is-drop-before`))},ne=()=>{if(S=0,!g||!e.isConnected)return;let t=e.getBoundingClientRect(),n=0;h<t.top+44?n=-Math.max(4,Math.round((t.top+44-h)/44*14)):h>t.bottom-44&&(n=Math.max(4,Math.round((h-(t.bottom-44))/44*14))),n!==0&&(e.scrollTop+=n,C(m,h),S=window.requestAnimationFrame(ne))},w=()=>{S&&(window.cancelAnimationFrame(S),S=0),window.removeEventListener(`pointermove`,T,!0),window.removeEventListener(`pointerup`,ie,!0),window.removeEventListener(`pointercancel`,ae,!0),te(),_&&(_.remove(),_=null),document.body.classList.remove(`st-dragging-wi-entry`),e.querySelectorAll(`.st-wi-eitem.is-dragging`).forEach(e=>e.classList.remove(`is-dragging`)),k.entryDragCleanup===w&&(k.entryDragCleanup=null)},re=()=>{g=!0,document.body.classList.add(`st-dragging-wi-entry`),e.querySelectorAll(`.st-wi-eitem`).forEach(e=>{s.has(Number(e.dataset.uid))&&e.classList.add(`is-dragging`)}),_=document.createElement(`div`),_.className=`st-wi-edrag-ghost`;let t=o.length>1?`拖动 ${o.length} 个条目`:lt(k.bookData.entries[a]);_.innerHTML=`<i class="fa-solid fa-grip-vertical"></i><span>${y(t)}</span>`,document.body.appendChild(_)},T=t=>{if(t.pointerId===d){if(m=t.clientX,h=t.clientY,!g){if(Math.hypot(m-f,h-p)<5)return;re()}if(t.preventDefault(),_&&(_.style.transform=`translate3d(${Math.round(m+14)}px, ${Math.round(h-16)}px, 0)`),C(m,h),!S){let t=e.getBoundingClientRect();(h<t.top+44||h>t.bottom-44)&&(S=window.requestAnimationFrame(ne))}}},ie=e=>{if(e.pointerId!==d)return;let t=g,n=ee,r=b,i=x;w(),t&&(k.suppressEntryClickUntil=Date.now()+260,i?j(`info`,`按位置分组时仅支持同组内拖拽排序，关闭分组后可自由排序`):n!==null&&r&&io(o,n,r))},ae=e=>{e.pointerId===d&&w()};k.entryDragCleanup=w,window.addEventListener(`pointermove`,T,{capture:!0,passive:!1}),window.addEventListener(`pointerup`,ie,!0),window.addEventListener(`pointercancel`,ae,!0)})}function il(){let e=k.els?.editor,t=e?.querySelector(`.st-wi-ed-scroll`),n=e?.querySelector(`.st-wi-content-wrap`),r=e?.querySelector(`.st-wi-textarea`),i=e?.querySelector(`.st-wi-expand-bar`),a=e?.querySelector(`[data-act="toggle-expand"]`);if(!n||!r)return;let o=t?.scrollTop??0,s=e?.scrollTop??0,c=typeof CSS<`u`&&typeof CSS.supports==`function`&&CSS.supports(`field-sizing`,`content`);n.classList.remove(`is-collapsed`);let l=getComputedStyle(r),u=(parseFloat(l.borderTopWidth)||0)+(parseFloat(l.borderBottomWidth)||0),d;c?(r.style.height=``,d=Math.max(180,Math.ceil(Math.max(r.offsetHeight,r.scrollHeight+u)))):(r.style.height=`0px`,d=Math.max(180,Math.ceil(r.scrollHeight+u+12)));let f=d>384,p=f&&!k.contentExpanded;if(n.classList.toggle(`is-long`,f),n.classList.toggle(`is-collapsed`,p),n.classList.toggle(`is-expanded`,f&&k.contentExpanded),p)r.style.height=`${ce}px`;else if(c)r.style.height=``,r.scrollHeight-r.clientHeight>2&&(r.style.height=`${Math.ceil(r.scrollHeight+u+16)}px`);else{r.style.height=`${d}px`;let e=Math.ceil(r.scrollHeight+u+16);e>d&&(r.style.height=`${e}px`)}i&&(i.hidden=!p),a&&(a.hidden=!f,a.innerHTML=k.contentExpanded?`<i class="fa-solid fa-compress"></i> 收起长文`:`<i class="fa-solid fa-expand"></i> 展开全文`),t&&(t.scrollTop=o),e&&(e.scrollTop=s)}function K(){k.popOutsideHandler&&(document.removeEventListener(`pointerdown`,k.popOutsideHandler,!0),k.popOutsideHandler=null),k.popMenu?.anchor&&(k.popMenu.anchor.classList.remove(`is-pop-open`),k.popMenu.anchor.setAttribute(`aria-expanded`,`false`)),k.popMenu?.el&&k.popMenu.el.remove(),k.popMenu=null}function al(e,t,{align:n=`end`}={}){if(!e||!t)return;let r=t.getBoundingClientRect(),i=window.innerWidth,a=window.innerHeight;e.style.left=`0px`,e.style.top=`0px`;let o=e.offsetWidth,s=e.offsetHeight,c=n===`start`?r.left:r.right-o;c=Math.max(8,Math.min(i-o-8,c));let l=r.bottom+6;if(l+s>a-8){let e=r.top-s-6;l=e>=8?e:Math.max(8,a-s-8)}e.style.left=`${Math.round(c)}px`,e.style.top=`${Math.round(l)}px`}function ol(){let e=t(),n=E.some(t=>t.id===e.wiSort)?e.wiSort:`priority`,r=!!e.wiGroupByPos,i=[...k.els?.entryList?.querySelectorAll(`.st-wi-group`)??[]],a=i.length>1&&i.every(e=>e.classList.contains(`is-collapsed`));return`
        <div class="st-wi-pop-head">
            <span>筛选与排序</span>
            ${k.entryFilter!==`all`||k.posFilter!==`all`?`<button type="button" class="st-wi-link-btn" data-wipop="reset-entry-filter">重置</button>`:``}
        </div>
        <div class="st-wi-pop-sec">
            <span class="st-wi-pop-label">条目状态</span>
            <div class="st-wi-pop-pills">
                ${[{id:`all`,label:`全部`},{id:`enabled`,label:`开启`},{id:`constant`,label:`蓝灯`},{id:`keyword`,label:`绿灯`},{id:`vectorized`,label:`紫灯`},{id:`disabled`,label:`未开`}].map(e=>`<button type="button" class="st-wi-pop-pill${k.entryFilter===e.id?` is-active`:``}" data-wipop="set-ef" data-val="${e.id}">${e.label}</button>`).join(``)}
            </div>
        </div>
        <div class="st-wi-pop-sec">
            <span class="st-wi-pop-label">注入位置</span>
            <select class="st-wi-pop-sel" data-wipop-change="pos">
                ${it.map(e=>`<option value="${e.id}"${k.posFilter===e.id?` selected`:``}>${e.label}</option>`).join(``)}
            </select>
        </div>
        <div class="st-wi-pop-sec">
            <span class="st-wi-pop-label">排序方式</span>
            <select class="st-wi-pop-sel" data-wipop-change="sort">
                ${E.map(e=>`<option value="${e.id}"${n===e.id?` selected`:``}>${r?`组内 · `:``}${e.label}</option>`).join(``)}
            </select>
        </div>
        <div class="st-wi-pop-sep"></div>
        <button type="button" class="st-wi-pop-item${r?` is-active`:``}" data-wipop="toggle-group">
            <i class="fa-solid fa-layer-group"></i>
            <span>按注入位置分组</span>
            ${r?`<i class="fa-solid fa-check st-wi-pop-chk"></i>`:``}
        </button>
        ${r&&i.length>1?`<button type="button" class="st-wi-pop-item" data-wipop="toggle-all-groups">
                       <i class="fa-solid ${a?`fa-angles-down`:`fa-angles-up`}"></i>
                       <span>${a?`展开全部位置分组`:`折叠全部位置分组`}</span>
                   </button>`:``}`}function sl(){let e=window.innerWidth<=ue,t=k.hubFilter===`bound`,n=typeof k.onBindEmbeddedWorlds==`function`;return e?`
        <button type="button" class="st-wi-pop-item${k.bookSelectMode?` is-active`:``}" data-wipop="toggle-book-select">
            <i class="fa-regular fa-square-check"></i>
            <span>${k.bookSelectMode?`退出多选`:`多选世界书`}</span>
        </button>
        <button type="button" class="st-wi-pop-item" data-wipop="import-book">
            <i class="fa-solid fa-file-arrow-up"></i>
            <span>导入世界书</span>
        </button>
        ${n?`<button type="button" class="st-wi-pop-item" data-wipop="bind-embedded-worlds">
                       <i class="fa-solid fa-book-bookmark"></i>
                       <span>绑定内嵌世界书</span>
                   </button>`:``}
        <div class="st-wi-pop-sep"></div>
        <button type="button" class="st-wi-pop-item${k.hideBound&&!t?` is-active`:``}" data-wipop="toggle-hide-bound"${t?` disabled`:``}>
            <i class="fa-solid fa-link-slash"></i>
            <span>隐藏角色绑定</span>
            ${k.hideBound&&!t?`<i class="fa-solid fa-check st-wi-pop-chk"></i>`:``}
        </button>
        <div class="st-wi-pop-sec">
            <span class="st-wi-pop-label">排序方式</span>
            <div class="st-wi-pop-pills">
                ${rt.map(e=>`<button type="button" class="st-wi-pop-pill${k.bookSort===e.id?` is-active`:``}" data-wipop="set-book-sort" data-val="${e.id}">${e.label}</button>`).join(``)}
            </div>
        </div>
        <div class="st-wi-pop-sec">
            <span class="st-wi-pop-label">展示方式</span>
            <div class="st-wi-pop-pills is-cols-2">
                <button type="button" class="st-wi-pop-pill${k.bookView===`grid`?` is-active`:``}" data-wipop="set-book-view" data-val="grid">
                    <i class="fa-solid fa-table-cells-large"></i> 卡片
                </button>
                <button type="button" class="st-wi-pop-pill${k.bookView===`list`?` is-active`:``}" data-wipop="set-book-view" data-val="list">
                    <i class="fa-solid fa-bars-staggered"></i> 列表
                </button>
            </div>
        </div>
        <div class="st-wi-pop-sep"></div>
        <button type="button" class="st-wi-pop-item" data-wipop="legacy-wi">
            <i class="fa-solid fa-sliders"></i>
            <span>全局扫描设置</span>
        </button>`:`
            ${n?`<button type="button" class="st-wi-pop-item" data-wipop="bind-embedded-worlds">
                           <i class="fa-solid fa-book-bookmark"></i>
                           <span>绑定内嵌世界书</span>
                       </button>`:``}
            <button type="button" class="st-wi-pop-item" data-wipop="legacy-wi">
                <i class="fa-solid fa-sliders"></i>
                <span>全局扫描设置</span>
            </button>`}function cl(e){let t=I().get(e)??[];return t.length===0?`<div class="st-wi-pop-empty">未绑定角色卡</div>`:`
        <div class="st-wi-pop-head">
            <span>关联角色 (${t.length})</span>
        </div>
        <div class="st-wi-pop-chars">
            ${t.map(e=>{let t=e.thumb||(e.ch?g(e.ch):``),n=t?`<img class="st-wi-bchar-av" src="${y(t)}" alt="" loading="lazy" decoding="async" draggable="false">`:`<i class="fa-solid fa-user"></i>`;return`<button type="button" class="st-wi-pop-item" data-wipop="open-char" data-char-idx="${e.idx}">
                                ${n}
                                <span>${y(e.name)}</span>
                                ${e.isAux?`<em class="st-wi-bchar-aux">辅</em>`:``}
                            </button>`}).join(``)}
        </div>`}function ll(t){let n=e(t);if(!n)return``;let r=sr(n),i=C(n);return`
        <button type="button" class="st-wi-pop-item" data-wipop="pick-group-books" data-group-id="${y(n.id)}">
            <i class="fa-solid fa-plus"></i>
            <span>添加 / 管理书目</span>
        </button>
        <button type="button" class="st-wi-pop-item" data-wipop="group-open-all" data-group-id="${y(n.id)}"${r.total===0||r.status===`all`?` disabled`:``}>
            <i class="fa-solid fa-toggle-on"></i>
            <span>本组全开</span>
        </button>
        <button type="button" class="st-wi-pop-item" data-wipop="group-close-all" data-group-id="${y(n.id)}"${r.activeCount===0?` disabled`:``}>
            <i class="fa-solid fa-toggle-off"></i>
            <span>本组全关</span>
        </button>
        <div class="st-wi-pop-sep"></div>
        ${i?``:`<button type="button" class="st-wi-pop-item" data-wipop="rename-group" data-group-id="${y(n.id)}">
                       <i class="fa-solid fa-pen"></i>
                       <span>重命名分组</span>
                   </button>`}
        <button type="button" class="st-wi-pop-item" data-wipop="toggle-hub-group-color">
            <i class="fa-solid fa-palette"></i>
            <span>更改颜色</span>
        </button>
        ${i?``:`<div class="st-wi-pop-sep"></div>
                   <button type="button" class="st-wi-pop-item is-danger" data-wipop="delete-group" data-group-id="${y(n.id)}">
                       <i class="fa-regular fa-trash-can"></i>
                       <span>删除分组</span>
                   </button>`}`}function ul(n,r,a=null,{align:o=`end`,wide:s=!1}={}){if(!k.els?.studio||!r)return;if(k.popMenu&&k.popMenu.type===n&&k.popMenu.anchor===r){K();return}K();let c=``;if(n===`hub-more`?c=sl():n===`book-more`?c=function(t){let n=k.hubFilter===`group`?e(k.hubGroupId):null,r=!!n;return`
        <button type="button" class="st-wi-pop-item" data-wipop="assign-book-groups" data-book="${y(t)}">
            <i class="fa-solid fa-folder-tree"></i>
            <span>管理分组</span>
        </button>
        ${r?`<button type="button" class="st-wi-pop-item" data-wipop="remove-book-group" data-book="${y(t)}" data-group-id="${y(n.id)}">
                       <i class="fa-solid fa-folder-minus"></i>
                       <span>移出当前分组</span>
                   </button>`:``}
        <div class="st-wi-pop-sep"></div>
        <button type="button" class="st-wi-pop-item" data-wipop="rename-one-book" data-book="${y(t)}">
            <i class="fa-solid fa-pen"></i>
            <span>重命名</span>
        </button>
        <button type="button" class="st-wi-pop-item" data-wipop="dup-one-book" data-book="${y(t)}">
            <i class="fa-regular fa-clone"></i>
            <span>复制整本</span>
        </button>
        <button type="button" class="st-wi-pop-item" data-wipop="export-one-book" data-book="${y(t)}">
            <i class="fa-solid fa-download"></i>
            <span>导出 JSON</span>
        </button>
        <div class="st-wi-pop-sep"></div>
        <button type="button" class="st-wi-pop-item is-danger" data-wipop="delete-one-book" data-book="${y(t)}">
            <i class="fa-regular fa-trash-can"></i>
            <span>删除世界书</span>
        </button>`}(a):n===`book-chars`?c=cl(a):n===`group-more`?c=ll(a):n===`entries-more`?c=function(){let e=window.innerWidth<=ue,t=k.selectedBook;return e?`
        <button type="button" class="st-wi-pop-item${k.entrySelectMode?` is-active`:``}" data-wipop="toggle-entry-select">
            <i class="fa-regular fa-square-check"></i>
            <span>${k.entrySelectMode?`退出多选`:`多选条目`}</span>
        </button>
        <button type="button" class="st-wi-pop-item" data-wipop="backfill-memos">
            <i class="fa-solid fa-notes-medical"></i>
            <span>补全空标题</span>
        </button>
        <button type="button" class="st-wi-pop-item" data-wipop="apply-order">
            <i class="fa-solid fa-arrow-down-9-1"></i>
            <span>应用排序为顺序</span>
        </button>
        ${t?`<div class="st-wi-pop-sep"></div>
                   <button type="button" class="st-wi-pop-item" data-wipop="assign-book-groups" data-book="${y(t)}">
                       <i class="fa-solid fa-folder-tree"></i>
                       <span>管理分组</span>
                   </button>
                   <button type="button" class="st-wi-pop-item" data-wipop="refresh-book">
                       <i class="fa-solid fa-arrows-rotate"></i>
                       <span>重新加载</span>
                   </button>
                   <button type="button" class="st-wi-pop-item" data-wipop="rename-book">
                       <i class="fa-solid fa-pen"></i>
                       <span>重命名世界书</span>
                   </button>
                   <button type="button" class="st-wi-pop-item" data-wipop="dup-book">
                       <i class="fa-regular fa-clone"></i>
                       <span>复制整本</span>
                   </button>
                   <button type="button" class="st-wi-pop-item" data-wipop="export-book">
                       <i class="fa-solid fa-download"></i>
                       <span>导出 JSON</span>
                   </button>
                   <div class="st-wi-pop-sep"></div>
                   <button type="button" class="st-wi-pop-item is-danger" data-wipop="del-book">
                       <i class="fa-regular fa-trash-can"></i>
                       <span>删除世界书</span>
                   </button>`:``}`:`
            <button type="button" class="st-wi-pop-item" data-wipop="backfill-memos">
                <i class="fa-solid fa-notes-medical"></i>
                <span>补全空标题</span>
            </button>
            <button type="button" class="st-wi-pop-item" data-wipop="apply-order">
                <i class="fa-solid fa-arrow-down-9-1"></i>
                <span>应用排序为顺序</span>
            </button>`}():n===`entries-filter`?c=ol():n===`editor-more`&&(c=`
        <button type="button" class="st-wi-pop-item" data-wipop="copy-entry-to-book">
            <i class="fa-solid fa-file-export"></i>
            <span>复制到其他世界书</span>
        </button>
        <button type="button" class="st-wi-pop-item" data-wipop="move-entry-to-book">
            <i class="fa-solid fa-right-from-bracket"></i>
            <span>移动到其他世界书</span>
        </button>
        <button type="button" class="st-wi-pop-item" data-wipop="dup-entry">
            <i class="fa-regular fa-copy"></i>
            <span>在本书内复制</span>
        </button>
        <div class="st-wi-pop-sep"></div>
        <button type="button" class="st-wi-pop-item is-danger" data-wipop="del-entry">
            <i class="fa-regular fa-trash-can"></i>
            <span>删除此条目</span>
        </button>`),!c)return;let l=document.createElement(`div`);l.className=`st-wi-pop-menu${s?` is-wide`:``}`,l.setAttribute(`role`,`menu`),l.dataset.popType=n,l.innerHTML=c,k.els.studio.appendChild(l),r.classList.add(`is-pop-open`),r.setAttribute(`aria-expanded`,`true`),al(l,r,{align:o});let u=()=>{k.popMenu&&k.popMenu.el===l&&(n===`entries-filter`?l.innerHTML=ol():n===`hub-more`&&(l.innerHTML=sl()),al(l,r,{align:o}))};l.addEventListener(`change`,e=>{let t=e.target;if(!(t instanceof HTMLSelectElement))return;let n=t.dataset.wipopChange;n===`pos`?(k.posFilter=t.value,k.els?.posSelect&&(k.els.posSelect.value=k.posFilter),Z({resetScroll:!0}),u()):n===`sort`&&(i(`wiSort`,t.value),Z({resetScroll:!0}),u())}),l.addEventListener(`click`,n=>{n.stopPropagation();let r=n.target.closest(`[data-wipop]`);if(!r||r.disabled)return;let a=r.dataset.wipop;if(a===`set-ef`)k.entryFilter=r.dataset.val||`all`,Z({resetScroll:!0}),u();else if(a===`reset-entry-filter`)k.entryFilter=`all`,k.posFilter=`all`,k.els?.posSelect&&(k.els.posSelect.value=`all`),Z({resetScroll:!0}),u();else if(a===`toggle-group`)i(`wiGroupByPos`,!t().wiGroupByPos),Z(),u();else if(a===`toggle-all-groups`){let e=[...k.els?.entryList?.querySelectorAll(`.st-wi-group`)??[]],t=e.map(e=>e.dataset.wiGroup).filter(Boolean),n=t.length>0&&t.every(e=>k.collapsedGroups.has(e));for(let t of e){let e=t.dataset.wiGroup;e&&(n?(k.collapsedGroups.delete(e),t.classList.remove(`is-collapsed`)):(k.collapsedGroups.add(e),t.classList.add(`is-collapsed`)))}du(),u()}else if(a===`toggle-hide-bound`)k.hideBound=!k.hideBound,i(`wiHideBound`,k.hideBound),J(),u();else if(a===`set-book-sort`){let e=r.dataset.val||`name_asc`;k.bookSort=e,i(`wiBookSort`,e),J(),u()}else if(a===`set-book-view`){let e=r.dataset.val===`list`?`list`:`grid`;k.bookView=e,i(`wiBookView`,e),J(),u()}else if(K(),a===`toggle-book-select`)k.bookSelectMode?ns():ts();else if(a===`import-book`)k.onOpenBatchImport?.();else if(a===`bind-embedded-worlds`)k.onBindEmbeddedWorlds?.();else if(a===`legacy-wi`)k.onOpenLegacy?.();else if(a===`assign-book-groups`)us([r.dataset.book]);else if(a===`remove-book-group`){let t=r.dataset.book,n=r.dataset.groupId;if(t&&n){let r=e(n);_(n,[t])>0&&j(`success`,`已将「${t}」移出分组「${r?.name??``}」`),Y()}}else a===`rename-one-book`?ua(r.dataset.book):a===`dup-one-book`?eo(r.dataset.book,{openAfter:!1}):a===`export-one-book`?ui([r.dataset.book]):a===`delete-one-book`?di([r.dataset.book]):a===`open-char`?k.onOpenCharDetail?.(Number(r.dataset.charIdx)):a===`pick-group-books`?ds(r.dataset.groupId):a===`group-open-all`?ei(r.dataset.groupId,!0):a===`group-close-all`?ei(r.dataset.groupId,!1):a===`rename-group`?ca(r.dataset.groupId):a===`toggle-hub-group-color`?(k.hubGroupColorOpen=!k.hubGroupColorOpen,nu()):a===`delete-group`?la([r.dataset.groupId]):a===`toggle-entry-select`?k.entrySelectMode?cs():ss():a===`backfill-memos`?ro():a===`apply-order`?lc():a===`refresh-book`?no():a===`rename-book`?da():a===`dup-book`?to():a===`export-book`?ui([k.selectedBook]):a===`del-book`?di([k.selectedBook]):a===`copy-entry-to-book`?ic(`copy`,[k.selectedUid]):a===`move-entry-to-book`?ic(`move`,[k.selectedUid]):a===`dup-entry`?oo():a===`del-entry`&&so()}),k.popMenu={type:n,el:l,anchor:r,payload:a},k.popOutsideHandler=e=>{l.contains(e.target)||r.contains(e.target)||K()},document.addEventListener(`pointerdown`,k.popOutsideHandler,!0)}function q(){let e=k.els;if(!e)return;let t=I(),n=h(),r=new Set(n.map(e=>e.id));for(let e of[...k.selectedGroupIds])r.has(e)||k.selectedGroupIds.delete(e);let i=new Set;for(let e of n)for(let t of e.books)i.add(t);let a=k.books.length,o=new Set(k.books),s=k.books.filter(e=>k.globalActive.has(e)).length,c=k.books.filter(e=>(t.get(e)?.length??0)>0).length,l=k.books.filter(e=>!i.has(e)).length;e.studio.classList.toggle(`is-wi-group-selecting`,k.groupSelectMode);let u=k.draggingBooks.length,d=u>1?`+ 入组 ${u} 本`:`+ 加入`,f=u>1?`开启 ${u} 本`:`全局开启`,p=`
        <div class="st-wi-glist-group">
            <button type="button" class="st-wi-nav-item${k.hubFilter===`all`?` is-active`:``}" data-hub-filter="all">
                <i class="fa-solid fa-book-atlas st-wi-nav-ico"></i>
                <span class="st-wi-nav-name">全部世界书</span>
                <span class="st-wi-nav-cnt">${a}</span>
            </button>
            <button type="button" class="st-wi-nav-item${k.hubFilter===`active`?` is-active`:``}" data-hub-filter="active" data-drop-wi-global="1">
                <span class="st-wi-nav-lamp${s>0?` is-on`:``}"></span>
                <span class="st-wi-nav-name">已全局开启</span>
                <span class="st-wi-drop-badge">${f}</span>
                <span class="st-wi-nav-cnt${s>0?` is-on`:``}">${s}</span>
            </button>
            <button type="button" class="st-wi-nav-item${k.hubFilter===`bound`?` is-active`:``}" data-hub-filter="bound">
                <i class="fa-solid fa-link st-wi-nav-ico"></i>
                <span class="st-wi-nav-name">角色已绑定</span>
                <span class="st-wi-nav-cnt">${c}</span>
            </button>
            <button type="button" class="st-wi-nav-item${k.hubFilter===`ungrouped`?` is-active`:``}" data-hub-filter="ungrouped">
                <i class="fa-regular fa-folder st-wi-nav-ico"></i>
                <span class="st-wi-nav-name">未分组</span>
                <span class="st-wi-nav-cnt">${l}</span>
            </button>
        </div>

        <div class="st-wi-groups-zone">
            <div class="st-wi-zone-head">
                <span class="st-wi-zone-label">${k.groupSelectMode?`已选 ${k.selectedGroupIds.size} 个`:`世界书分组`}</span>
                <div class="st-wi-zone-ops">
                    <button type="button" class="st-wi-head-pill st-wi-gselect-btn${k.groupSelectMode?` is-active`:``}" data-act="toggle-group-select" title="${k.groupSelectMode?`退出分组多选`:`多选分组`}">
                        <i class="fa-regular fa-square-check"></i><span>${k.groupSelectMode?`退出`:`多选`}</span>
                    </button>
                    <button type="button" class="st-wi-head-pill" data-act="new-group" data-drop-wi-create-group="1" title="新建分组">
                        <i class="fa-solid fa-plus"></i><span>新建</span>
                    </button>
                </div>
            </div>
            <div class="st-wi-drag-tip"><i class="fa-solid fa-folder-plus"></i> ${u>1?`拖到下方分组加入 ${u} 本世界书`:`拖到下方分组或「新建」入组`}</div>`;if(n.length>0){p+=`<div class="st-wi-glist-group">`;for(let e of n){let t=k.hubFilter===`group`&&k.hubGroupId===e.id,n=k.groupSelectMode&&k.selectedGroupIds.has(e.id),r=sr(e,o),i=r.status===`all`?`分组「${e.name}」已全部开启（${r.activeCount}/${r.total}），点击全部关闭`:`分组「${e.name}」已开启 ${r.activeCount}/${r.total}，点击全部开启`,a=r.total===0?`<span class="st-wi-gstat is-empty" title="此分组暂未添加世界书">空</span>
                       <button type="button" class="st-wi-gadd-btn" data-act="pick-group-books" data-group-id="${y(e.id)}" title="向分组「${y(e.name)}」添加世界书">
                           <i class="fa-solid fa-plus"></i>
                       </button>`:`<span class="st-wi-gstat${r.activeCount>0?` is-on`:``}" title="已开启 ${r.activeCount} / 共 ${r.total} 本">${r.activeCount}/${r.total}</span>
                       <button type="button" class="st-wi-gswitch is-${r.status}" data-act="toggle-group-global" data-group-id="${y(e.id)}" title="${y(i)}">
                           <span></span>
                       </button>`;p+=`
                <div class="st-wi-gitem${t?` is-active`:``}${n?` is-selected`:``}" role="button" tabindex="0" draggable="true" data-hub-group="${y(e.id)}" data-drop-wi-group="${y(e.id)}" data-drop-wi-group-order="${y(e.id)}" title="${y(e.name)}">
                    <span class="st-wi-chkbox st-wi-gchk${n?` is-checked`:``}" aria-hidden="true">${n?`<i class="fa-solid fa-check"></i>`:``}</span>
                    <span class="st-wi-gdot-color"${e.color?` style="background:${y(e.color)}"`:``}></span>
                    <span class="st-wi-nav-name">${y(e.name)}</span>
                    <span class="st-wi-drop-badge">${d}</span>
                    ${a}
                </div>`}p+=`</div>`}else p+=`
            <button type="button" class="st-wi-drop-empty" data-act="new-group" data-drop-wi-create-group="1">
                <i class="fa-solid fa-plus"></i>
                <span>还没有分组，点击新建或拖入世界书创建</span>
            </button>`;if(p+=`</div>`,e.groupScroll.innerHTML=p,e.mobGbtnDot){let t=n.some(e=>sr(e,o).activeCount>0);e.mobGbtnDot.hidden=!t}if(e.mobChips){let t=[`<button type="button" class="st-wi-mchip${k.hubFilter===`all`?` is-active`:``}" data-hub-filter="all">全部 (${a})</button>`,`<button type="button" class="st-wi-mchip${k.hubFilter===`active`?` is-active`:``}" data-hub-filter="active">${s>0?`<span class="st-wi-nav-lamp is-on"></span>`:``}已开启 (${s})</button>`,`<button type="button" class="st-wi-mchip${k.hubFilter===`ungrouped`?` is-active`:``}" data-hub-filter="ungrouped">未分组 (${l})</button>`,`<button type="button" class="st-wi-mchip${k.hubFilter===`bound`?` is-active`:``}" data-hub-filter="bound">角色绑定 (${c})</button>`];for(let e of n){let n=k.hubFilter===`group`&&k.hubGroupId===e.id,r=or(e,o).length;t.push(`<button type="button" class="st-wi-mchip${n?` is-active`:``}" data-hub-group="${y(e.id)}">
                    <span class="st-wi-gdot-color"${e.color?` style="background:${y(e.color)}"`:``}></span>
                    <span>${y(e.name)} (${r})</span>
                </button>`)}e.mobChips.innerHTML=t.join(``)}dl(n),eu(n)}function dl(e=h()){let t=k.els?.presetBar;if(t){if(e.length===0){if(k.groupGuideDismissed||k.books.length===0){t.hidden=!0,t.className=`st-wi-preset-bar`,t.innerHTML=``;return}t.hidden=!1,t.className=`st-wi-preset-bar is-guide`,t.innerHTML=`
            <div class="st-wi-guide-info">
                <span class="st-wi-guide-ico"><i class="fa-solid fa-layer-group"></i></span>
                <div class="st-wi-guide-copy">
                    <strong>使用分组管理世界书</strong>
                    <span>将常用的世界书归入同一分组，方便一键全部开启或关闭</span>
                </div>
            </div>
            <div class="st-wi-guide-acts">
                <button type="button" class="st-btn st-btn-primary st-btn-xs" data-act="new-group">
                    <i class="fa-solid fa-plus"></i> 新建分组并选书
                </button>
                <button type="button" class="st-icon-btn st-wi-guide-close" data-act="dismiss-group-guide" title="本次暂不提示">
                    <i class="fa-solid fa-xmark"></i>
                </button>
            </div>`}else t.hidden=!0,t.className=`st-wi-preset-bar`,t.innerHTML=``}}function eu(e=h()){let t=k.els?.groupBatchBar;if(!t)return;let n=k.groupSelectMode||k.draggingGroupIds.length>0;if(t.hidden=!n,!n)return;let r=k.selectedGroupIds.size,i=e.length>0&&e.every(e=>k.selectedGroupIds.has(e.id)),a=k.groupBatchColorOpen&&r>0?`<div class="st-wi-gpalette">
                   ${x.map(e=>`<button type="button" class="st-wi-gswatch" data-gbar-color="${e}" style="background:${e}" title="选择颜色"></button>`).join(``)}
                   <button type="button" class="st-wi-gclear-color" data-gbar-color="">清除颜色</button>
               </div>`:``;t.innerHTML=`
        ${k.draggingGroupIds.length>0?`<div class="st-wi-drop-trash" data-drop-delete-wi="groups">
                   <i class="fa-solid fa-trash-can"></i>
                   <span>拖到此处删除 ${k.draggingGroupIds.length} 个分组</span>
               </div>`:``}
        ${a}
        ${k.groupSelectMode?`<div class="st-wi-gbar-top">
                       <span>已选 <strong>${r}</strong> 个分组</span>
                       <div class="st-wi-gbar-links">
                           <button type="button" class="st-wi-link-btn" data-gbar="toggle-all">${i?`取消全选`:`全选`}</button>
                           <button type="button" class="st-wi-link-btn" data-gbar="exit">完成</button>
                       </div>
                   </div>
                   <div class="st-wi-gbar-ops">
                       <button type="button" class="st-wi-mini-btn is-on" data-gbar="open-all"${r===0?` disabled`:``} title="一键开启所选分组下的全部世界书">
                           <i class="fa-solid fa-toggle-on"></i><span>全开</span>
                       </button>
                       <button type="button" class="st-wi-mini-btn" data-gbar="close-all"${r===0?` disabled`:``} title="一键关闭所选分组下的全部世界书">
                           <i class="fa-solid fa-toggle-off"></i><span>全关</span>
                       </button>
                       <button type="button" class="st-wi-mini-btn${k.groupBatchColorOpen?` is-active`:``}" data-gbar="color"${r===0?` disabled`:``}>
                           <i class="fa-solid fa-palette"></i><span>改色</span>
                       </button>
                       <button type="button" class="st-wi-mini-btn is-danger" data-gbar="delete"${r===0?` disabled`:``}>
                           <i class="fa-solid fa-trash-can"></i><span>删组</span>
                       </button>
                   </div>`:``}`}function tu(){let e=k.els?.activeStrip;if(!e)return;let t=k.books.filter(e=>k.globalActive.has(e)),n=k.lastClosedGlobalBooks.filter(e=>k.books.includes(e)),r=h().filter(e=>sr(e).activeCount>0),i=k.hubFilter===`active`&&!k.hubGroupId;t.length===0&&n.length===0?(e.hidden=!0,e.innerHTML=``):(e.hidden=!1,t.length===0?(e.classList.add(`is-empty`),e.innerHTML=`
            <span class="st-wi-active-note">已关闭全部全局世界书</span>
            <button type="button" class="st-btn st-btn-ghost st-btn-xs st-wi-undo-btn" data-act="undo-close-global">
                <i class="fa-solid fa-rotate-left"></i> 撤销关闭（${n.length} 本）
            </button>`):(e.classList.remove(`is-empty`),e.innerHTML=`
        <button type="button" class="st-wi-active-jump is-on${i?` is-current`:``}" data-hub-filter="active" title="查看已全局开启的世界书">
            <span class="st-wi-nav-lamp is-on"></span>
            <span class="st-wi-active-label">已开启 <strong>${t.length}</strong> 本<span class="st-wi-active-sub">全局世界书</span></span>
            <span class="st-wi-active-hint">${r.length>0?`含 ${r.length} 个开启分组 · `:``}点击查看</span>
            <i class="fa-solid fa-chevron-right st-wi-active-arrow" aria-hidden="true"></i>
        </button>
        <button type="button" class="st-btn st-btn-ghost st-btn-xs st-wi-clear-global-btn" data-act="close-all-global" title="关闭全部全局世界书">
            <i class="fa-solid fa-power-off"></i><span>全关</span>
        </button>`))}function nu(){let t=k.els?.groupBanner;if(!t)return;if(k.hubFilter!==`group`||!k.hubGroupId){t.hidden=!0,t.innerHTML=``;return}let n=e(k.hubGroupId);if(!n){t.hidden=!0,t.innerHTML=``;return}let r=sr(n),i=C(n),a=r.status===`all`?`已全部开启（${r.activeCount}/${r.total}），点击全部关闭`:`已开启 ${r.activeCount}/${r.total}，点击全部开启`;t.hidden=!1,t.innerHTML=`
        <div class="st-wi-gb-main">
            <div class="st-wi-gb-info">
                <span class="st-wi-gdot-color is-lg"${n.color?` style="background:${y(n.color)}"`:``}></span>
                <span class="st-wi-gb-name">${y(n.name)}</span>
                <span class="st-wi-gb-stat"><strong>${r.activeCount}</strong>/${r.total} 已开</span>
            </div>
            <div class="st-wi-gb-mob-ops">
                ${r.total>0?`<button type="button" class="st-wi-gswitch is-${r.status}" data-act="toggle-group-global" data-group-id="${y(n.id)}" title="${y(a)}"><span></span></button>`:``}
                <button type="button" class="st-icon-btn st-wi-gb-more-btn" data-act="open-group-more" data-group-id="${y(n.id)}" title="分组操作" aria-expanded="false">
                    <i class="fa-solid fa-ellipsis"></i>
                </button>
            </div>
            <div class="st-wi-gb-ops">
                <button type="button" class="st-btn st-btn-primary st-btn-xs" data-act="pick-group-books" data-group-id="${y(n.id)}" title="从书库勾选世界书加入或移出此分组">
                    <i class="fa-solid fa-plus"></i> 添加 / 管理书目
                </button>
                <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-act="group-open-all" data-group-id="${y(n.id)}"${r.total===0||r.status===`all`?` disabled`:``}>
                    <i class="fa-solid fa-toggle-on"></i> 本组全开
                </button>
                <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-act="group-close-all" data-group-id="${y(n.id)}"${r.activeCount===0?` disabled`:``}>
                    <i class="fa-solid fa-toggle-off"></i> 本组全关
                </button>
                ${i?``:`<button type="button" class="st-icon-btn" data-act="rename-group" data-group-id="${y(n.id)}" title="重命名此分组">
                               <i class="fa-solid fa-pen"></i>
                           </button>`}
                <button type="button" class="st-icon-btn${k.hubGroupColorOpen?` is-active`:``}" data-act="toggle-hub-group-color" title="更改分组颜色">
                    <i class="fa-solid fa-palette"></i>
                </button>
                ${i?`<span class="st-icon-btn" title="自动备份分组不可删除" aria-label="自动备份分组不可删除"><i class="fa-solid fa-lock"></i></span>`:`<button type="button" class="st-icon-btn st-wi-del-btn" data-act="delete-group" data-group-id="${y(n.id)}" title="删除此分组（不删世界书）">
                               <i class="fa-regular fa-trash-can"></i>
                           </button>`}
            </div>
        </div>
        ${k.hubGroupColorOpen?`<div class="st-wi-gb-palette">
                       ${x.map(e=>`<button type="button" class="st-wi-gswatch${n.color===e?` is-active`:``}" data-hub-group-color="${e}" style="background:${e}" title="选择颜色"></button>`).join(``)}
                       <button type="button" class="st-wi-gclear-color" data-hub-group-color="">清除颜色</button>
                   </div>`:``}`}function ru(e,t,n){let r=[];if(t.length===1){let e=t[0],n=e.thumb||(e.ch?g(e.ch):``),i=n?`<img class="st-wi-bchar-av" src="${y(n)}" alt="" loading="lazy" decoding="async" draggable="false">`:`<i class="fa-solid fa-link"></i>`;r.push(`<button type="button" class="st-wi-bcard-char" data-char-idx="${e.idx}" title="${e.isAux?`附加世界书 · `:`角色主世界书 · `}点击查看角色「${y(e.name)}」">
                ${i}
                <span>${y(e.name)}</span>
                ${e.isAux?`<em class="st-wi-bchar-aux">辅</em>`:``}
            </button>`)}else if(t.length>1){let n=t[0],i=n.thumb||(n.ch?g(n.ch):``),a=i?`<img class="st-wi-bchar-av" src="${y(i)}" alt="" loading="lazy" decoding="async" draggable="false">`:`<i class="fa-solid fa-link"></i>`;r.push(`<button type="button" class="st-wi-bcard-char" data-act="open-book-chars" data-book="${y(e)}" title="共绑定 ${t.length} 个角色，点击查看列表" aria-expanded="false">
                ${a}
                <span>${y(n.name)}</span>
                <em class="st-wi-bchar-more">+${t.length-1}</em>
            </button>`)}return n.chatBook&&n.chatBook===e&&r.push(`<span class="st-wi-bspecial-tag" title="当前对话绑定世界书"><i class="fa-regular fa-comments"></i> 当前对话</span>`),n.personaBook&&n.personaBook===e&&r.push(`<span class="st-wi-bspecial-tag" title="当前用户设定绑定世界书"><i class="fa-regular fa-user"></i> 用户设定</span>`),r.length===0&&r.push(`<span class="st-wi-bcard-standalone" title="未绑定角色卡的独立世界书">独立</span>`),r.join(``)}function iu(e,{max:t=3}={}){if(!e||e.length===0)return``;let n=e.slice(0,t),r=e.length-n.length,i=n.map(e=>`<button type="button" class="st-wi-bcard-grp" data-hub-group="${y(e.id)}" title="筛选分组「${y(e.name)}」">
                      <span class="st-wi-gdot-color"${e.color?` style="background:${y(e.color)}"`:``}></span>
                      <span>${y(e.name)}</span>
                  </button>`).join(``);return r>0?`${i}<span class="st-wi-bcard-more">+${r}</span>`:i}function au(e,t,n,r){let i=[];if(t.length===1?i.push(`<span class="st-wi-brow-sub-item"><i class="fa-solid fa-link"></i> ${y(t[0].name)}</span>`):t.length>1?i.push(`<span class="st-wi-brow-sub-item"><i class="fa-solid fa-link"></i> ${t.length} 个角色</span>`):r.chatBook===e?i.push(`<span class="st-wi-brow-sub-item">当前对话</span>`):r.personaBook===e?i.push(`<span class="st-wi-brow-sub-item">用户设定</span>`):i.push(`<span class="st-wi-brow-sub-item">独立</span>`),n.length>0){let e=n[0];i.push(`<span class="st-wi-brow-sub-item"><span class="st-wi-gdot-color"${e.color?` style="background:${y(e.color)}"`:``}></span>${y(e.name)}${n.length>1?` +${n.length-1}`:``}</span>`)}return i.join(`<span class="st-wi-brow-sub-dot">·</span>`)}function ou(){let e=k.els?.bookTrashDock;if(!e)return;let t=k.draggingBooks.length;if(e.hidden=t===0,t===0){e.classList.remove(`is-drop-over`);return}let n=t===1?`松手删除世界书「${k.draggingBooks[0]}」（需确认）`:`松手删除已拖动的 ${t} 本世界书（需确认）`;e.innerHTML=`
        <span class="st-wi-trash-dock-ico"><i class="fa-solid fa-trash-can"></i></span>
        <span class="st-wi-trash-dock-txt">${y(n)}</span>`}function J(){let t=k.els;if(!t)return;let n=I(),r=function(){let e=f();return{chatBook:String(e?.chatMetadata?.world_info??``).trim(),personaBook:String(e?.powerUserSettings?.persona_description_lorebook??``).trim()}}(),i=h(),a=dn(i),o=cr({boundMap:n,groups:i,bookGroupsMap:a}),s=Number(o.hiddenBoundCount)||0,c=k.hubFilter===`group`?e(k.hubGroupId):null,l=k.bookView===`list`,u={all:`全部世界书`,active:`已全局开启`,bound:`角色已绑定`,ungrouped:`未分组世界书`,group:c?.name??`世界书分组`};if(t.hubTitle.textContent=u[k.hubFilter]??`世界书`,t.hubCount.textContent=s>0?`${o.length} 本（已隐藏 ${s} 本角色绑定）`:`${o.length} 本`,t.bookSortSelect&&(t.bookSortSelect.value=k.bookSort),t.hideBoundBtn){let e=k.hubFilter===`bound`;t.hideBoundBtn.classList.toggle(`is-active`,k.hideBound&&!e),t.hideBoundBtn.disabled=e,t.hideBoundBtn.title=e?`当前正在查看「角色已绑定」视图`:k.hideBound?`已隐藏绑定角色卡的世界书，点击显示全部`:`隐藏已绑定角色卡的世界书，仅显示独立世界书`;let n=k.hideBound&&!e&&s>0?`<em class="st-wi-hb-cnt">${s}</em>`:``;t.hideBoundBtn.innerHTML=`<i class="fa-solid fa-link-slash"></i><span>隐藏角色绑定</span>${n}`}for(let e of t.bookViewBtns??[])e.classList.toggle(`is-active`,e.dataset.wiView===k.bookView);if(t.studio.classList.toggle(`is-wi-book-selecting`,k.bookSelectMode),t.bookGrid.dataset.bookView=k.bookView,t.bookSelectBtn&&(t.bookSelectBtn.classList.toggle(`is-active`,k.bookSelectMode),t.bookSelectBtn.innerHTML=k.bookSelectMode?`<i class="fa-solid fa-check-double"></i><span>退出多选</span>`:`<i class="fa-regular fa-square-check"></i><span>多选</span>`),nu(),tu(),o.length===0){let e=k.hubFilter===`group`&&!!c&&!k.bookQuery.trim(),n=s>0&&k.hideBound&&k.hubFilter!==`bound`,r=k.books.length===0?`还没有世界书`:n?`当前视图的 ${s} 本世界书均已绑定角色卡`:k.hubFilter===`active`?`当前没有全局开启的世界书`:e?`分组「${c.name}」还没有世界书`:`没有匹配的世界书`,i=k.books.length===0?`点击右上角「新建」或「导入」添加世界书。`:n?`已开启「隐藏角色绑定」，关闭后即可查看全部世界书。`:e?`点击下方按钮从书库选择世界书加入此分组。`:`换个搜索词，或在左侧切换其他分组查看。`,a=e?`<button type="button" class="st-btn st-btn-primary st-wi-empty-cta" data-act="pick-group-books" data-group-id="${y(c.id)}">
                   <i class="fa-solid fa-plus"></i> 从书库选择世界书加入「${y(c.name)}」
               </button>`:n?`<button type="button" class="st-btn st-btn-ghost st-wi-empty-cta" data-act="toggle-hide-bound">
                     <i class="fa-solid fa-eye"></i> 显示已绑定角色的世界书
                 </button>`:``;t.bookGrid.innerHTML=`
            <div class="st-wi-hub-empty">
                <i class="fa-solid fa-book-atlas"></i>
                <div class="st-wi-hub-empty-t">${r}</div>
                <div class="st-wi-hub-empty-d">${i}</div>
                ${a}
            </div>`}else l?t.bookGrid.innerHTML=o.map(e=>{let t=k.globalActive.has(e),i=k.bookSelectMode&&k.selectedBooks.has(e),o=a.get(e)??[],s=n.get(e)??[],c=iu(o,{max:2}),l=ru(e,s,r),u=au(e,s,o,r);return`
                    <article class="st-wi-bcard is-list-row${t?` is-global-on`:``}${i?` is-selected`:``}" data-book="${y(e)}" draggable="true">
                        <span class="st-wi-chkbox st-wi-bchk${i?` is-checked`:``}" aria-hidden="true">${i?`<i class="fa-solid fa-check"></i>`:``}</span>
                        <div class="st-wi-brow-main">
                            <div class="st-wi-bcard-title" title="${y(e)}">${y(e)}</div>
                            <div class="st-wi-brow-meta">
                                ${l}
                                ${c}
                            </div>
                            <div class="st-wi-brow-mob-sub">${u}</div>
                        </div>
                        <div class="st-wi-brow-right">
                            <label class="st-wi-switch st-wi-bcard-sw" title="${t?`已全局开启（点击关闭）`:`未全局开启（点击全局开启）`}">
                                <input type="checkbox" data-act="toggle-global-chk" data-book="${y(e)}"${t?` checked`:``}>
                                <span></span>
                            </label>
                            <button type="button" class="st-icon-btn st-wi-bcard-more-btn" data-act="open-book-menu" data-book="${y(e)}" title="更多操作" aria-expanded="false">
                                <i class="fa-solid fa-ellipsis"></i>
                            </button>
                        </div>
                    </article>`}).join(``):t.bookGrid.innerHTML=o.map(e=>{let t=k.globalActive.has(e),i=k.bookSelectMode&&k.selectedBooks.has(e),o=a.get(e)??[],s=n.get(e)??[],c=iu(o,{max:3}),l=ru(e,s,r);return`
                    <article class="st-wi-bcard${t?` is-global-on`:``}${i?` is-selected`:``}" data-book="${y(e)}" draggable="true">
                        <div class="st-wi-bcard-top">
                            <span class="st-wi-chkbox st-wi-bchk${i?` is-checked`:``}" aria-hidden="true">${i?`<i class="fa-solid fa-check"></i>`:``}</span>
                            <div class="st-wi-bcard-title" title="${y(e)}">${y(e)}</div>
                            <label class="st-wi-switch st-wi-bcard-sw" title="${t?`已全局开启（点击关闭）`:`未全局开启（点击全局开启）`}">
                                <input type="checkbox" data-act="toggle-global-chk" data-book="${y(e)}"${t?` checked`:``}>
                                <span></span>
                            </label>
                            <button type="button" class="st-icon-btn st-wi-bcard-more-btn" data-act="open-book-menu" data-book="${y(e)}" title="更多操作" aria-expanded="false">
                                <i class="fa-solid fa-ellipsis"></i>
                            </button>
                        </div>

                        <div class="st-wi-bcard-meta">
                            ${l}
                            ${c}
                        </div>
                    </article>`}).join(``);su(o)}function su(e=cr()){ou();let t=k.els?.bookBatchBar,n=k.els?.mobSelHead;if(!t)return;let r=k.bookSelectMode;if(t.hidden=!r,n&&(n.hidden=!r),!r)return;let i=[...k.selectedBooks].filter(e=>k.books.includes(e)).length,a=e.length>0&&e.every(e=>k.selectedBooks.has(e)),o=k.hubFilter===`group`&&!!k.hubGroupId;n&&(n.innerHTML=`
            <div class="st-wi-msel-left">
                <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-bbar="exit">完成</button>
                <span class="st-wi-msel-cnt">已选 <strong>${i}</strong> 本</span>
            </div>
            <div class="st-wi-msel-right">
                <button type="button" class="st-wi-link-btn" data-bbar="select-all">${a?`取消全选`:`全选(${e.length})`}</button>
                <button type="button" class="st-wi-link-btn" data-bbar="invert">反选</button>
            </div>`),t.innerHTML=`
        <div class="st-wi-bbar-left">
            <span class="st-wi-bbar-badge">
                <i class="fa-solid fa-check-double"></i>
                已选 <strong>${i}</strong> 本
            </span>
            <button type="button" class="st-wi-link-btn" data-bbar="select-all">${a?`取消全选`:`全选(${e.length})`}</button>
            <button type="button" class="st-wi-link-btn" data-bbar="invert">反选</button>
            ${i>0?`<button type="button" class="st-wi-link-btn" data-bbar="clear">清空</button>`:``}
            <span class="st-wi-bbar-hint"><i class="fa-solid fa-up-down-left-right"></i> 可拖动世界书到左侧分组、已开启列表或上方删除区</span>
        </div>
        <div class="st-wi-bbar-ops">
            <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-bbar="global-on"${i===0?` disabled`:``}>
                <i class="fa-solid fa-toggle-on"></i><span>开启</span>
            </button>
            <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-bbar="global-off"${i===0?` disabled`:``}>
                <i class="fa-solid fa-toggle-off"></i><span>关闭</span>
            </button>
            <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-bbar="groups"${i===0?` disabled`:``}>
                <i class="fa-solid fa-folder-tree"></i><span>分组</span>
            </button>
            ${o?`<button type="button" class="st-btn st-btn-ghost st-btn-xs" data-bbar="remove-cur-group"${i===0?` disabled`:``}>
                           <i class="fa-solid fa-folder-minus"></i><span>移出</span>
                       </button>`:``}
            <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-bbar="export"${i===0?` disabled`:``}>
                <i class="fa-solid fa-download"></i><span>导出</span>
            </button>
            <button type="button" class="st-btn st-btn-danger st-btn-xs" data-bbar="delete"${i===0?` disabled`:``}>
                <i class="fa-solid fa-trash-can"></i><span>删除${i>0?`(${i})`:``}</span>
            </button>
            <button type="button" class="st-btn st-btn-primary st-btn-xs st-wi-bbar-done" data-bbar="exit">完成</button>
        </div>`}function Y(){q(),J()}function cu(){let e=k.els?.edMobBar;if(!e)return;let t=k.selectedBook,n=!!t&&k.globalActive.has(t),r=F().length;if(k.mobEdPane===`editor`){let t=k.selectedUid===null?null:k.bookData?.entries?.[k.selectedUid],n=t?!t.disable:!1,r=k.saveStatus===`saving`?`保存中…`:k.saveStatus===`dirty`?`未保存`:k.saveStatus===`error`?`保存失败`:`已保存`;e.innerHTML=`
            <div class="st-wi-mob-bar-left">
                <button type="button" class="st-icon-btn st-wi-mob-nav-back" data-act="back-entries" title="返回条目列表" aria-label="返回条目列表">
                    <i class="fa-solid fa-arrow-left"></i>
                </button>
                <span class="st-wi-mob-bar-title">编辑条目</span>
                <span class="st-wi-mob-save-status" data-state="${k.saveStatus}">${r}</span>
            </div>
            <div class="st-wi-mob-bar-acts">
                ${t?`<label class="st-wi-ed-enable st-wi-mob-en-pill${n?` is-on`:``}" title="${n?`已开启，点击关闭`:`未开启，点击开启`}">
                               <input type="checkbox" data-act="toggle-entry" data-uid="${t.uid}"${n?` checked`:``}>
                               <span class="st-wi-ed-edot"></span>
                               <span>${n?`已开`:`未开`}</span>
                           </label>
                           <button type="button" class="st-icon-btn st-wi-mob-more-btn" data-act="open-editor-more" title="更多操作" aria-expanded="false">
                               <i class="fa-solid fa-ellipsis-vertical"></i>
                           </button>`:``}
            </div>`}else if(k.entrySelectMode){let t=L().map(e=>Number(e.uid)),n=t.length>0&&t.every(e=>k.selectedEntryUids.has(e));e.innerHTML=`
            <div class="st-wi-mob-bar-left">
                <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-ebar="exit">完成</button>
                <span class="st-wi-msel-cnt">已选 <strong>${k.selectedEntryUids.size}</strong> 条</span>
            </div>
            <div class="st-wi-mob-bar-acts">
                <button type="button" class="st-wi-link-btn" data-ebar="select-all">${n?`取消全选`:`全选(${t.length})`}</button>
                <button type="button" class="st-wi-link-btn" data-ebar="invert">反选</button>
            </div>`}else e.innerHTML=`
        <div class="st-wi-mob-bar-left">
            <button type="button" class="st-icon-btn st-wi-mob-nav-back" data-act="back-hub" title="返回世界书书库" aria-label="返回世界书书库">
                <i class="fa-solid fa-arrow-left"></i>
            </button>
            <span class="st-wi-mob-bar-title" title="${y(t)}">${y(t||`世界书`)}</span>
            <span class="st-wi-mob-bar-cnt">${r}</span>
        </div>
        <div class="st-wi-mob-bar-acts">
            ${t?`<label class="st-wi-edb-global st-wi-mob-en-pill${n?` is-on`:``}" title="${n?`全局已开，点击关闭`:`未全局开启，点击开启`}">
                           <input type="checkbox" data-act="toggle-global-chk" data-book="${y(t)}"${n?` checked`:``}>
                           <span class="st-wi-edb-gdot"></span>
                           <span>${n?`全局`:`未开`}</span>
                       </label>`:``}
            <button type="button" class="st-btn st-btn-primary st-btn-xs st-wi-mob-add-btn" data-act="new-entry" title="新增条目">
                <i class="fa-solid fa-plus"></i>
            </button>
            <button type="button" class="st-icon-btn st-wi-mob-more-btn" data-act="open-entries-more" title="更多操作" aria-expanded="false">
                <i class="fa-solid fa-ellipsis-vertical"></i>
            </button>
        </div>`}function X(){let e=k.els?.edBanner;if(!e)return;let t=k.selectedBook,n=!!t&&k.globalActive.has(t),r=F().length,i=t?c(t):[],a=t?I().get(t)??[]:[];e.innerHTML=`
        <div class="st-wi-edb-left">
            <button type="button" class="st-btn st-btn-ghost st-wi-back-btn" data-act="back-hub" title="返回世界书书库与分组管理">
                <i class="fa-solid fa-arrow-left"></i>
                <span>世界书书库</span>
            </button>
            <span class="st-wi-edb-sep" aria-hidden="true"></span>
            <span class="st-wi-edb-title" title="${y(t)}">${y(t||`未选择世界书`)}</span>
            <span class="st-wi-edb-cnt">${r} 条</span>
            ${t?`<label class="st-wi-edb-global${n?` is-on`:``}" title="${n?`当前已全局开启，点击关闭`:`点击全局开启此世界书`}">
                           <input type="checkbox" data-act="toggle-global-chk" data-book="${y(t)}"${n?` checked`:``}>
                           <span class="st-wi-edb-gdot"></span>
                           <span>${n?`全局已开`:`未开启`}</span>
                       </label>`:``}
        </div>
        <div class="st-wi-edb-mid">
            ${i.map(e=>`<span class="st-wi-edb-grp">
                              <span class="st-wi-gdot-color"${e.color?` style="background:${y(e.color)}"`:``}></span>
                              <span>${y(e.name)}</span>
                          </span>`).join(``)}
            ${t?`<button type="button" class="st-wi-bcard-addgrp" data-act="assign-book-groups" data-book="${y(t)}" title="管理此世界书的分组">
                           <i class="fa-solid fa-folder-plus"></i> 分组
                       </button>`:``}
            ${a.slice(0,3).map(e=>`<button type="button" class="st-wi-bound-chip" data-char-idx="${e.idx}" title="查看关联角色">
                              <i class="fa-solid fa-link"></i> ${y(e.name)}
                          </button>`).join(``)}
        </div>
        <div class="st-wi-edb-ops">
            ${t?`<button type="button" class="st-icon-btn" data-act="refresh-book" title="重新加载当前世界书"><i class="fa-solid fa-arrows-rotate"></i></button>
                       <button type="button" class="st-icon-btn" data-act="rename-book" title="重命名此世界书"><i class="fa-solid fa-pen"></i></button>
                       <button type="button" class="st-icon-btn" data-act="dup-book" title="复制整本世界书"><i class="fa-regular fa-clone"></i></button>
                       <button type="button" class="st-icon-btn" data-act="export-book" title="导出 JSON"><i class="fa-solid fa-download"></i></button>
                       <button type="button" class="st-icon-btn st-wi-del-btn" data-act="del-book" title="删除此世界书（需确认）"><i class="fa-regular fa-trash-can"></i></button>
                       <span class="st-wi-ed-div" aria-hidden="true"></span>`:``}
            <button type="button" class="st-icon-btn st-wi-close-btn" data-act="close-studio" title="退出世界书" aria-label="退出世界书">
                <i class="fa-solid fa-xmark"></i>
            </button>
        </div>`,cu()}function lu(e){let t=k.els?.entryList;if(!t||e==null)return null;let n=Number(e);return Number.isFinite(n)?t.querySelector(`.st-wi-eitem[data-uid="${n}"]`):null}function uu(){k.entryMeasureRaf&&(window.cancelAnimationFrame(k.entryMeasureRaf),k.entryMeasureRaf=0)}function du(){let e=k.els;if(!e?.collapseGroupsBtn||!e.entryList)return;if(!t().wiGroupByPos){e.collapseGroupsBtn.hidden=!0;return}let n=[...e.entryList.querySelectorAll(`.st-wi-group`)];if(n.length<=1){e.collapseGroupsBtn.hidden=!0;return}let r=n.every(e=>e.classList.contains(`is-collapsed`));e.collapseGroupsBtn.hidden=!1,e.collapseGroupsBtn.title=r?`展开全部位置分组`:`折叠全部位置分组`,e.collapseGroupsBtn.innerHTML=r?`<i class="fa-solid fa-angles-down"></i>`:`<i class="fa-solid fa-angles-up"></i>`}function ed(){k.entryMeasureRaf=0;let e=k.els?.entryList;if(!e||!e.isConnected||e.clientHeight<=0)return;let t=e.getBoundingClientRect();if(t.height<=0||t.width<=0)return;let n=null;if(e.scrollTop<=4&&(n=e.querySelector(`.st-wi-group:not(.is-collapsed) .st-wi-eitem, :scope > .st-wi-eitem`)),!n)for(let r of e.querySelectorAll(`.st-wi-eitem`)){if(r.closest(`.st-wi-group.is-collapsed`))continue;let e=r.getBoundingClientRect();if(e.height>0&&e.bottom>t.top&&e.top<t.bottom){n=r;break}}if(!n)return;let r=getComputedStyle(n),i=(parseFloat(r.paddingTop)||0)+(parseFloat(r.paddingBottom)||0),a=(parseFloat(r.borderTopWidth)||0)+(parseFloat(r.borderBottomWidth)||0),o=n.getBoundingClientRect().height-i-a;if(Number.isFinite(o)&&o>=20&&o<=180){let t=Math.round(o*100)/100;Math.abs(t-k.entryMeasuredContentH)>=.5&&(k.entryMeasuredContentH=t,e.style.setProperty(`--st-wi-eitem-ch`,`${t}px`))}}function td(e){let t=k.els?.entryList;if(!t)return null;let n=e==null?null:Number(e),r=n!==null&&Number.isFinite(n);for(let e of t.querySelectorAll(`.st-wi-eitem.is-active`))r&&Number(e.dataset.uid)===n||e.classList.remove(`is-active`);if(!r)return null;let i=lu(n);return i?(i.classList.add(`is-active`),i):(Z(),lu(n))}function nd(e){let t=lu(e);if(!t)return;let n=t.closest(`.st-wi-group.is-collapsed`);if(n){let e=n.dataset.wiGroup;e&&k.collapsedGroups.delete(e),n.classList.remove(`is-collapsed`),du()}t.scrollIntoView?.({block:`nearest`,behavior:`auto`})}function rd(e){if(!e)return()=>{};let t=t=>{if(!(k.layer===`editor`&&window.innerWidth>ue&&k.els?.entryList?.isConnected)||k.entrySelectMode||k.entryDragCleanup||k.delModalOpen||k.groupModalOpen||k.transferModalOpen||k.applyOrderModalOpen||document.querySelector(`dialog[open], .popup[open]`))return;let n=t.target;if(n instanceof HTMLElement&&n.closest(`input, textarea, select, [contenteditable="true"]`)||t.altKey||t.ctrlKey||t.metaKey||t.shiftKey||t.key!==`ArrowDown`&&t.key!==`ArrowUp`)return;let r=[...e.querySelectorAll(`.st-wi-eitem`)].filter(e=>!e.closest(`.st-wi-group.is-collapsed`));if(r.length===0)return;t.preventDefault();let i=r.findIndex(e=>Number(e.dataset.uid)===k.selectedUid),a;a=i<0?t.key===`ArrowDown`?0:r.length-1:t.key===`ArrowDown`?Math.min(r.length-1,i+1):Math.max(0,i-1);let o=Number(r[a]?.dataset.uid);Number.isFinite(o)&&o!==k.selectedUid&&(k.selectedUid=o,k.contentExpanded=tr(),td(o),nd(o),Q(),k.mobEdPane=`editor`,z())};return e.addEventListener(`keydown`,t),()=>{e.removeEventListener(`keydown`,t)}}function id(){let e=k.els;if(e){if(e.studio.classList.toggle(`is-wi-entry-selecting`,k.entrySelectMode),e.entrySelectBtn&&(e.entrySelectBtn.classList.toggle(`is-active`,k.entrySelectMode),e.entrySelectBtn.innerHTML=k.entrySelectMode?`<i class="fa-solid fa-check-double"></i><span>退出</span>`:`<i class="fa-regular fa-square-check"></i><span>多选</span>`),e.entryList)for(let t of e.entryList.querySelectorAll(`.st-wi-eitem`)){let e=Number(t.dataset.uid),n=k.entrySelectMode&&k.selectedEntryUids.has(e);if(n!==t.classList.contains(`is-selected`)){t.classList.toggle(`is-selected`,n);let e=t.querySelector(`.st-wi-echk`);e&&(e.classList.toggle(`is-checked`,n),e.innerHTML=n?`<i class="fa-solid fa-check"></i>`:``)}}ld(k.entrySelectMode?L():[]),cu()}}function ad(e,t){if(!t)return e.map(e=>Number(e.uid));let n=new Map;for(let t of e){let e=on(t);n.has(e.key)||n.set(e.key,{...e,items:[]}),n.get(e.key).items.push(t)}let r=[...n.values()].sort((e,t)=>e.rank-t.rank),i=[];for(let e of r)for(let t of e.items)i.push(Number(t.uid));return i}function od(e,{sortId:t=`priority`}={}){let n=Number(e.uid),r=(e.key??[]).filter(Boolean).slice(0,3),i=String(e.content??``).length,a=M(e.probability,100),o=e.useProbability!==!1&&a<100||t===`prob_asc`||t===`prob_desc`,s=t===`uid_asc`||t===`uid_desc`;return`
                <span class="st-wi-epos">${y(ut(e))}</span>
                ${o?`<span class="st-wi-emeta" title="触发概率">${a}%</span>`:``}
                ${s?`<span class="st-wi-emeta" title="条目 UID">UID ${n}</span>`:``}
                <span class="st-wi-elen">${i}字</span>
                ${r.length>0?`<span class="st-wi-ekey-inline">${y(r.join(` · `))}</span>`:``}`}function sd(e){let n=k.els;if(!n?.entryList||!k.selectedBook||k.loadingBook)return!1;let r=Number(e),i=Number.isFinite(r)?k.bookData?.entries?.[r]:null;if(!i)return Z(),!1;let a=lu(r),o=t(),s=E.some(e=>e.id===o.wiSort)?o.wiSort:`priority`,c=!!o.wiGroupByPos,l=s===`custom`,u=F(),d=L(),f=ad(d,c),p=[...n.entryList.querySelectorAll(`.st-wi-eitem`)],m=f.indexOf(r);if(!a||m<0||p.length!==f.length||c&&(a.closest(`.st-wi-group`)?.dataset.wiGroup??``)!==on(i).key)return Z(),!1;let h=p.indexOf(a);if(h!==m)return Z(),!1;let g=h>0?Number(p[h-1].dataset.uid):null,_=h<p.length-1?Number(p[h+1].dataset.uid):null,v=m>0?f[m-1]:null,y=m<f.length-1?f[m+1]:null;if(g!==v||_!==y)return Z(),!1;let ee=r===k.selectedUid,b=k.entrySelectMode&&k.selectedEntryUids.has(r),x=nn(i),S=M(i.order,100),te=`${x.label}${i.disable?`（未开启）`:``} · 点击切换触发方式`,C=l?`拖动调整顺序`:`拖动调整顺序（将切换为自定义排序）`;a.classList.toggle(`is-active`,ee),a.classList.toggle(`is-selected`,b),a.classList.toggle(`is-disabled`,!!i.disable);let ne=a.querySelector(`.st-wi-echk`);ne&&(ne.classList.toggle(`is-checked`,b),ne.innerHTML=b?`<i class="fa-solid fa-check"></i>`:``);let w=a.querySelector(`.st-wi-edrag`);w&&(w.classList.toggle(`is-prominent`,l),w.title=C);let re=a.querySelector(`.st-wi-lamp-btn`);if(re){re.title=te;let e=re.querySelector(`.st-wi-lamp`);e&&(e.className=`st-wi-lamp ${x.lampClass}`)}let T=a.querySelector(`.st-wi-ename`);T&&(T.textContent=lt(i));let ie=a.querySelector(`.st-wi-eorder`);ie&&(ie.title=`顺序 (Order) #${S}`,ie.textContent=`#${S}`);let ae=a.querySelector(`input[data-act="toggle-entry"]`);if(ae){let e=!i.disable;ae.checked!==e&&(ae.checked=e);let t=ae.closest(`.st-wi-switch`);t&&(t.title=i.disable?`点击开启`:`点击关闭`)}let oe=a.querySelector(`.st-wi-eitem-sub`);return oe&&(oe.innerHTML=od(i,{sortId:s})),n.entryCount&&(n.entryCount.textContent=`${d.length} / ${u.length}`),!0}function cd(e,{sortId:t=`priority`,isCustomSort:n=!1}={}){let r=Number(e.uid),i=r===k.selectedUid,a=k.entrySelectMode&&k.selectedEntryUids.has(r),o=nn(e),s=M(e.order,100),c=`${o.label}${e.disable?`（未开启）`:``} · 点击切换触发方式`,l=n?`拖动调整顺序`:`拖动调整顺序（将切换为自定义排序）`;return`
        <div class="st-wi-eitem${i?` is-active`:``}${a?` is-selected`:``}${e.disable?` is-disabled`:``}" data-uid="${r}">
            <div class="st-wi-eitem-top">
                <span class="st-wi-chkbox st-wi-echk${a?` is-checked`:``}" aria-hidden="true">${a?`<i class="fa-solid fa-check"></i>`:``}</span>
                <span class="st-wi-edrag${n?` is-prominent`:``}" title="${l}" aria-label="拖动排序"><i class="fa-solid fa-grip-vertical"></i></span>
                <button type="button" class="st-wi-lamp-btn" data-act="cycle-entry-strategy" data-uid="${r}" title="${c}">
                    <span class="st-wi-lamp ${o.lampClass}"></span>
                </button>
                <span class="st-wi-ename">${y(lt(e))}</span>
                <span class="st-wi-eorder" title="顺序 (Order) #${s}">#${s}</span>
                <label class="st-wi-switch" title="${e.disable?`点击开启`:`点击关闭`}">
                    <input type="checkbox" data-act="toggle-entry" data-uid="${r}"${e.disable?``:` checked`}>
                    <span></span>
                </label>
            </div>
            <div class="st-wi-eitem-sub">${od(e,{sortId:t})}
            </div>
        </div>`}function ld(e){let t=k.els?.entryBatchBar;if(!t||(t.hidden=!k.entrySelectMode,!k.entrySelectMode))return;let n=k.selectedEntryUids.size,r=e.map(e=>Number(e.uid)),i=r.length>0&&r.every(e=>k.selectedEntryUids.has(e));t.innerHTML=`
        ${k.entryBatchPosOpen&&n>0?`<div class="st-wi-ebpos-panel">
                   <div class="st-wi-ebpos-grid">
                       <label>
                           <span>注入位置</span>
                           <select class="st-wi-ebpos-pos">
                               <option value="">不修改</option>
                               ${de.map(e=>`<option value="${e.value}">${e.label}</option>`).join(``)}
                           </select>
                       </label>
                       <label>
                           <span>深度 (@D)</span>
                           <input type="number" min="0" class="st-wi-ebpos-depth" placeholder="不修改">
                       </label>
                       <label>
                           <span>角色</span>
                           <select class="st-wi-ebpos-role">
                               <option value="">不修改</option>
                               ${et.map(e=>`<option value="${e.value}">${e.short}</option>`).join(``)}
                           </select>
                       </label>
                       <label>
                           <span>顺序</span>
                           <input type="number" class="st-wi-ebpos-order" placeholder="不修改">
                       </label>
                   </div>
                   <div class="st-wi-ebpos-acts">
                       <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-ebar="close-pos">取消</button>
                       <button type="button" class="st-btn st-btn-primary st-btn-xs" data-ebar="apply-pos">应用到 ${n} 条</button>
                   </div>
               </div>`:``}
        <div class="st-wi-ebar-top">
            <span>已选 <strong>${n}</strong> 条</span>
            <div class="st-wi-gbar-links">
                <button type="button" class="st-wi-link-btn" data-ebar="select-all">${i?`取消全选`:`全选(${r.length})`}</button>
                <button type="button" class="st-wi-link-btn" data-ebar="invert">反选</button>
                <button type="button" class="st-wi-link-btn" data-ebar="exit">完成</button>
            </div>
        </div>
        <div class="st-wi-ebar-ops">
            <button type="button" class="st-wi-mini-btn is-on" data-ebar="enable"${n===0?` disabled`:``}>开启</button>
            <button type="button" class="st-wi-mini-btn" data-ebar="disable"${n===0?` disabled`:``}>关闭</button>
            <button type="button" class="st-wi-mini-btn" data-ebar="constant"${n===0?` disabled`:``} title="设为蓝灯常驻"><i class="st-wi-lamp is-blue"></i>蓝灯</button>
            <button type="button" class="st-wi-mini-btn" data-ebar="keyword"${n===0?` disabled`:``} title="设为绿灯关键词"><i class="st-wi-lamp is-green"></i>绿灯</button>
            <button type="button" class="st-wi-mini-btn" data-ebar="vectorized"${n===0?` disabled`:``} title="设为紫灯向量化"><i class="st-wi-lamp is-purple"></i>紫灯</button>
            <button type="button" class="st-wi-mini-btn${k.entryBatchPosOpen?` is-active`:``}" data-ebar="pos"${n===0?` disabled`:``}>位置/深度</button>
            <button type="button" class="st-wi-mini-btn" data-ebar="copy-to-book"${n===0?` disabled`:``} title="复制到其他世界书">复制到…</button>
            <button type="button" class="st-wi-mini-btn" data-ebar="move-to-book"${n===0?` disabled`:``} title="移动到其他世界书">移动到…</button>
            <button type="button" class="st-wi-mini-btn" data-ebar="duplicate"${n===0?` disabled`:``} title="在本书内复制">复制</button>
            <button type="button" class="st-wi-mini-btn is-danger" data-ebar="delete"${n===0?` disabled`:``}>删除</button>
        </div>`}function ud(e){let t=k.els?.sortSelect;if(!t)return;let n=e?`组内 · `:``;for(let e of t.options){let t=E.find(t=>t.id===e.value);if(t){let r=`${n}${t.label}`;e.textContent!==r&&(e.textContent=r)}}t.title=e?`排序仅作用于各位置分组内部`:`条目排序方式`}function Z({resetScroll:e=!1}={}){let n=k.els;if(!n)return;let r=e?0:n.entryList.scrollTop,i=t(),a=E.some(e=>e.id===i.wiSort)?i.wiSort:`priority`,o=!!i.wiGroupByPos,s=a===`custom`;ud(o),n.sortSelect.value=a,n.groupToggle.classList.toggle(`is-active`,o),n.groupToggle.title=o?`当前按注入位置分组，点击切换为列表显示`:`按注入位置分组显示`,n.studio.classList.toggle(`is-wi-entry-selecting`,k.entrySelectMode),n.studio.classList.toggle(`is-wi-custom-sort`,s),n.entrySelectBtn&&(n.entrySelectBtn.classList.toggle(`is-active`,k.entrySelectMode),n.entrySelectBtn.innerHTML=k.entrySelectMode?`<i class="fa-solid fa-check-double"></i><span>退出</span>`:`<i class="fa-regular fa-square-check"></i><span>多选</span>`);for(let e of n.filterBtns)e.classList.toggle(`is-active`,e.dataset.ef===k.entryFilter);if(n.mobEntryFilterBtn){let e=(k.entryFilter===`all`?0:1)+(k.posFilter===`all`?0:1);n.mobEntryFilterBtn.classList.toggle(`is-active`,e>0),n.mobEntryFilterBtn.innerHTML=`<i class="fa-solid fa-filter"></i><span>筛选</span>${e>0?`<em class="st-wi-hb-cnt">${e}</em>`:``}`}if(!k.selectedBook){n.entryCount.textContent=``,n.collapseGroupsBtn&&(n.collapseGroupsBtn.hidden=!0),n.entryList.innerHTML=`<div class="st-wi-empty-sm">返回书库选择一本世界书</div>`,n.entryList.scrollTop=0,ld([]);return}if(k.loadingBook){n.entryCount.textContent=``,n.collapseGroupsBtn&&(n.collapseGroupsBtn.hidden=!0),n.entryList.innerHTML=`<div class="st-wi-empty-sm"><i class="fa-solid fa-spinner fa-spin"></i> 正在加载条目…</div>`,n.entryList.scrollTop=0,ld([]);return}let c=F(),l=L();if(n.entryCount.textContent=`${l.length} / ${c.length}`,l.length===0){n.collapseGroupsBtn&&(n.collapseGroupsBtn.hidden=!0),n.entryList.innerHTML=`<div class="st-wi-empty-sm">${c.length===0?`这本世界书还是空的，点上方「+ 新增」创建条目`:`没有符合当前筛选条件的条目`}</div>`,n.entryList.scrollTop=0,ld([]);return}let u={sortId:a,isCustomSort:s};if(!o)n.collapseGroupsBtn&&(n.collapseGroupsBtn.hidden=!0),n.entryList.innerHTML=l.map(e=>cd(e,u)).join(``);else{let e=new Map;for(let t of l){let n=on(t);e.has(n.key)||e.set(n.key,{...n,items:[]}),e.get(n.key).items.push(t)}let t=[...e.values()].sort((e,t)=>e.rank-t.rank);n.entryList.innerHTML=t.map(e=>`
                    <div class="st-wi-group${k.collapsedGroups.has(e.key)?` is-collapsed`:``}" data-wi-group="${y(e.key)}">
                        <button type="button" class="st-wi-group-head" data-group-key="${y(e.key)}">
                            <i class="fa-solid fa-chevron-down"></i>
                            <span class="st-wi-group-name">${y(e.label)}</span>
                            <span class="st-wi-group-cnt">${e.items.length}</span>
                        </button>
                        <div class="st-wi-group-body">
                            ${e.items.map(e=>cd(e,u)).join(``)}
                        </div>
                    </div>`).join(``),du()}if(e)n.entryList.scrollTop=0;else if(r>0){let e=Math.max(0,n.entryList.scrollHeight-n.entryList.clientHeight);n.entryList.scrollTop=Math.min(r,e)}k.entryMeasuredContentH>0||k.entryMeasureRaf||(k.entryMeasureRaf=window.requestAnimationFrame(ed)),ld(l),cu()}function Q(){let e=k.els?.editor;if(!e)return;if(!k.selectedBook){e.innerHTML=`
            <div class="st-wi-placeholder"><i class="fa-solid fa-book-atlas"></i><p>请先选择一本世界书</p></div>`,cu();return}let t=k.selectedUid===null?null:k.bookData?.entries?.[k.selectedUid];if(!t){e.innerHTML=`
            <div class="st-wi-placeholder"><i class="fa-regular fa-file-lines"></i><p>在左侧选择一条设定，或点击「+ 新增」创建条目</p></div>`,cu();return}let n=tn(t),r=!t.disable,i=Number(t.position??0),a=String(t.content??``),o=e=>e==null?`null`:e?`true`:`false`,s=!!t.delayUntilRecursion,c=Array.isArray(t.keysecondary)&&t.keysecondary.filter(Boolean).length>0,l=M(t.probability,100),u=[];c&&u.push(`次关键词`),l!==100&&u.push(`概率 ${l}%`),e.innerHTML=`
        <div class="st-wi-ed-top">
            <input type="text" class="st-wi-title-in" data-field="comment" value="${y(t.comment??``)}" placeholder="条目名称 / 备注…">
            <span class="st-wi-uid-pill" title="条目唯一编号 (UID)">UID #${t.uid}</span>
            <label class="st-wi-ed-enable${r?` is-on`:``}" title="${r?`当前已开启，点击关闭`:`当前未开启，点击开启`}">
                <input type="checkbox" data-act="toggle-entry" data-uid="${t.uid}"${r?` checked`:``}>
                <span class="st-wi-ed-edot"></span>
                <span>${r?`已开启`:`未开启`}</span>
            </label>
            <div class="st-seg st-wi-mode-seg" role="group" aria-label="触发策略">
                <button type="button" data-strategy="normal"${n===`normal`?` class="is-active"`:``} title="绿灯 · 关键词触发"><i class="st-wi-lamp is-green"></i>关键词</button>
                <button type="button" data-strategy="constant"${n===`constant`?` class="is-active"`:``} title="蓝灯 · 常驻激活"><i class="st-wi-lamp is-blue"></i>常驻</button>
                <button type="button" data-strategy="vectorized"${n===`vectorized`?` class="is-active"`:``} title="紫灯 · 向量检索触发"><i class="st-wi-lamp is-purple"></i>向量</button>
            </div>
            <div class="st-wi-ed-ops">
                <span class="st-wi-save-status" data-state="${k.saveStatus}">已保存</span>
                <button type="button" class="st-icon-btn" data-act="open-editor-more" title="更多操作" aria-expanded="false">
                    <i class="fa-solid fa-ellipsis"></i>
                </button>
            </div>
        </div>

        <div class="st-wi-ed-scroll">
            <div class="st-wi-card st-wi-cfg-card">
                <div class="st-wi-grid-2">
                    <label class="st-wi-field">
                        <span>主关键词（逗号分隔）</span>
                        <input type="text" data-field="key" value="${y((t.key??[]).join(`, `))}" placeholder="例如：克鲁克森林, 艾尔哈特, 魔法">
                    </label>
                    <div class="st-wi-field st-wi-mob-foldable">
                        <span>次关键词与匹配逻辑</span>
                        <div class="st-wi-key2-row">
                            <input type="text" data-field="keysecondary" value="${y((t.keysecondary??[]).join(`, `))}" placeholder="可选次关键词…">
                            <select data-field="selectiveLogic">
                                ${tt.map(e=>`<option value="${e.value}"${Number(t.selectiveLogic??0)===e.value?` selected`:``}>${e.label}</option>`).join(``)}
                            </select>
                        </div>
                    </div>
                </div>

                <div class="st-wi-props-grid">
                    <label class="st-wi-field">
                        <span>注入位置</span>
                        <select data-field="position">
                            ${de.map(e=>`<option value="${e.value}"${i===e.value?` selected`:``}>${e.label}</option>`).join(``)}
                        </select>
                    </label>
                    <label class="st-wi-field">
                        <span>顺序 (Order)</span>
                        <input type="number" data-field="order" value="${M(t.order,100)}">
                    </label>
                    ${i===7?`<label class="st-wi-field st-wi-outlet-field">
                                   <span>Outlet 出口名称（{{outlet::名称}}）</span>
                                   <input type="text" data-field="outletName" value="${y(t.outletName??``)}" placeholder="输入 Outlet 名称…">
                               </label>`:`<label class="st-wi-field${i===4?``:` is-dim st-wi-mob-hide-dim`}">
                                   <span>深度 (@D)</span>
                                   <input type="number" min="0" data-field="depth" value="${M(t.depth,4)}"${i===4?``:` disabled`}>
                               </label>
                               <label class="st-wi-field${i===4?``:` is-dim st-wi-mob-hide-dim`}">
                                   <span>注入角色</span>
                                   <select data-field="role"${i===4?``:` disabled`}>
                                       ${et.map(e=>`<option value="${e.value}"${Number(t.role??0)===e.value?` selected`:``}>${e.short}</option>`).join(``)}
                                   </select>
                               </label>`}
                    <label class="st-wi-field st-wi-mob-foldable">
                        <span>概率 (%)</span>
                        <input type="number" min="0" max="100" data-field="probability" value="${l}">
                    </label>
                </div>

                <details class="st-wi-adv">
                    <summary>
                        <i class="fa-solid fa-sliders"></i>
                        <span>更多触发设置</span>
                        ${u.length>0?`<em class="st-wi-adv-badge">${y(u.join(` · `))}</em>`:``}
                        <i class="fa-solid fa-chevron-down st-wi-adv-arrow" aria-hidden="true"></i>
                    </summary>
                    <div class="st-wi-adv-body">
                        <div class="st-wi-props-grid">
                            <label class="st-wi-field">
                                <span>互斥分组 (Group)</span>
                                <input type="text" data-field="group" value="${y(t.group??``)}" placeholder="互斥分组名">
                            </label>
                            <label class="st-wi-field">
                                <span>分组权重</span>
                                <input type="number" min="1" max="10000" data-field="groupWeight" value="${t.groupWeight??``}" placeholder="100">
                            </label>
                            <label class="st-wi-field">
                                <span>黏性 (Sticky)</span>
                                <input type="number" min="0" data-field="sticky" value="${t.sticky??``}" placeholder="0">
                            </label>
                            <label class="st-wi-field">
                                <span>冷却 (Cooldown)</span>
                                <input type="number" min="0" data-field="cooldown" value="${t.cooldown??``}" placeholder="0">
                            </label>
                            <label class="st-wi-field">
                                <span>延迟 (Delay)</span>
                                <input type="number" min="0" data-field="delay" value="${t.delay??``}" placeholder="0">
                            </label>
                        </div>
                        <div class="st-wi-props-grid st-wi-props-grid-4">
                            <label class="st-wi-field">
                                <span>扫描深度</span>
                                <input type="number" min="0" data-field="scanDepth" value="${t.scanDepth??``}" placeholder="跟随全局">
                            </label>
                            <label class="st-wi-field">
                                <span>区分大小写</span>
                                <select data-triflag="caseSensitive">
                                    ${nt.map(e=>`<option value="${e.value}"${o(t.caseSensitive)===e.value?` selected`:``}>${e.label}</option>`).join(``)}
                                </select>
                            </label>
                            <label class="st-wi-field">
                                <span>全词匹配</span>
                                <select data-triflag="matchWholeWords">
                                    ${nt.map(e=>`<option value="${e.value}"${o(t.matchWholeWords)===e.value?` selected`:``}>${e.label}</option>`).join(``)}
                                </select>
                            </label>
                            <label class="st-wi-field">
                                <span>分组评分</span>
                                <select data-triflag="useGroupScoring">
                                    ${nt.map(e=>`<option value="${e.value}"${o(t.useGroupScoring)===e.value?` selected`:``}>${e.label}</option>`).join(``)}
                                </select>
                            </label>
                        </div>
                        <div class="st-wi-flags">
                            <label class="st-wi-chk"><input type="checkbox" data-flag="useProbability"${t.useProbability===!1?``:` checked`}><span>启用概率</span></label>
                            <label class="st-wi-chk"><input type="checkbox" data-flag="ignoreBudget"${t.ignoreBudget?` checked`:``}><span>忽略 Token 预算</span></label>
                            <label class="st-wi-chk"><input type="checkbox" data-flag="groupOverride"${t.groupOverride?` checked`:``}><span>分组优先</span></label>
                            <label class="st-wi-chk"><input type="checkbox" data-flag="excludeRecursion"${t.excludeRecursion?` checked`:``}><span>不可被递归触发</span></label>
                            <label class="st-wi-chk"><input type="checkbox" data-flag="preventRecursion"${t.preventRecursion?` checked`:``}><span>禁止触发递归</span></label>
                            <label class="st-wi-chk"><input type="checkbox" data-flag="delayUntilRecursion"${s?` checked`:``}><span>延迟至递归触发</span></label>
                        </div>
                    </div>
                </details>
            </div>

            <div class="st-wi-card st-wi-content-card">
                <div class="st-wi-content-head">
                    <span class="st-wi-content-title"><i class="fa-regular fa-file-lines"></i> 正文内容</span>
                    <div class="st-wi-content-tools">
                        <span class="st-wi-content-stat">${a.length} 字 · 约 ${nr(a)} Tokens</span>
                        <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-act="toggle-expand" hidden></button>
                    </div>
                </div>
                <div class="st-wi-content-wrap">
                    <textarea class="st-wi-textarea" data-field="content" placeholder="在此编写该条目的世界观、人物设定或剧情规则…">${y(a)}</textarea>
                    <div class="st-wi-expand-bar" hidden>
                        <button type="button" class="st-btn st-btn-primary st-wi-expand-pill" data-act="expand-content">
                            <i class="fa-solid fa-angles-down"></i>
                            <span>展开全文（共 ${a.length} 字 · 约 ${nr(a)} Tokens）</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>`;let d=e.querySelector(`.st-wi-adv`),f=e.querySelector(`.st-wi-cfg-card`);d&&f&&d.addEventListener(`toggle`,()=>{f.classList.toggle(`is-adv-open`,d.open)}),cu(),requestAnimationFrame(()=>il()),a.trim()?ar(t.uid,a,{immediate:!0}):ir()}function $(){k.els&&(k.layer===`hub`?Y():(X(),Z()))}function dd(e,{cssVar:n,prefKey:r,min:a,max:o,getAnchorLeft:s}){if(!e)return;let c=e=>{let t=Math.max(a,Math.min(o,Math.round(e)));return k.els?.studio&&k.els.studio.style.setProperty(n,`${t}px`),t};c(t()[r]),e.addEventListener(`pointerdown`,n=>{n.preventDefault(),e.classList.add(`is-dragging`),e.setPointerCapture?.(n.pointerId);let a=s(),o=t()[r],l=e=>{o=c(e.clientX-a)},u=()=>{e.classList.remove(`is-dragging`),window.removeEventListener(`pointermove`,l),window.removeEventListener(`pointerup`,u),i(r,o)};window.addEventListener(`pointermove`,l),window.addEventListener(`pointerup`,u)})}function ef(){let e=k.draggingBooks.length>0,t=k.draggingGroupIds.length>0;k.draggingBooks=[],k.draggingGroupIds=[],document.body.classList.remove(`st-dragging-wi-book`,`st-dragging-wi-group`),k.els?.studio?.querySelectorAll(`.is-dragging, .is-drop-over, .is-drop-before, .is-drop-after`).forEach(e=>e.classList.remove(`is-dragging`,`is-drop-over`,`is-drop-before`,`is-drop-after`)),e?(q(),su()):t&&eu()}async function tf(){k.els&&(await lr(),$(),k.groupModalOpen&&W(),k.transferModalOpen&&oc())}async function nf(n,{bookName:r=``,onOpenLegacy:s,onClose:c,onOpenBatchImport:l,onBindEmbeddedWorlds:u,onOpenCharDetail:d}={}){af(),k.host=n,k.onOpenLegacy=s??null,k.onClose=c??null,k.onOpenBatchImport=l??null,k.onBindEmbeddedWorlds=u??null,k.onOpenCharDetail=d??null;let f=t();k.bookSort=f.wiBookSort||`name_asc`,k.bookView=f.wiBookView===`list`?`list`:`grid`,k.hideBound=!!f.wiHideBound,k.layer=`hub`,k.mobEdPane=`entries`,n.innerHTML=`
        <div class="st-wi-studio" data-layer="hub" data-mob-ed-pane="entries">
            <!-- ==================== 第一层：世界书书库与分组管理 ==================== -->
            <div class="st-wi-hub">
                <div class="st-wi-gveil" aria-hidden="true"></div>
                <aside class="st-wi-gcol" aria-label="世界书分组">
                    <div class="st-wi-col-head">
                        <span class="st-wi-col-title">世界书</span>
                        <button type="button" class="st-icon-btn st-wi-gcol-close" data-act="close-gside" title="收起分组栏">
                            <i class="fa-solid fa-xmark"></i>
                        </button>
                    </div>
                    <div class="st-wi-gcol-scroll"></div>
                    <div class="st-wi-gcol-batch-bar" hidden></div>
                    <div class="st-wi-col-foot">
                        <details class="st-wi-side-tools">
                            <summary>
                                <i class="fa-solid fa-toolbox"></i>
                                <span>更多工具</span>
                                <i class="fa-solid fa-chevron-down st-wi-side-tools-arrow" aria-hidden="true"></i>
                            </summary>
                            <div class="st-wi-side-tools-body">
                                ${k.onBindEmbeddedWorlds?`<button type="button" class="st-wi-side-tool-btn" data-act="bind-embedded-worlds" title="从角色卡导入并绑定内嵌世界书">
                                               <i class="fa-solid fa-book-bookmark"></i><span>绑定内嵌世界书</span>
                                           </button>`:``}
                                <button type="button" class="st-wi-side-tool-btn" data-act="legacy-wi" title="打开世界书全局扫描设置">
                                    <i class="fa-solid fa-sliders"></i><span>全局扫描设置</span>
                                </button>
                            </div>
                        </details>
                    </div>
                    <div class="st-col-resizer st-wi-resizer-books" title="拖动调整分组栏宽度" aria-hidden="true"><span></span></div>
                </aside>

                <section class="st-wi-hub-main">
                    <header class="st-wi-hub-head">
                        <div class="st-wi-hub-head-left">
                            <div class="st-wi-hub-heading">
                                <h2 class="st-wi-hub-title">全部世界书</h2>
                                <span class="st-wi-hub-count"></span>
                            </div>
                            <div class="st-wi-mob-search-wrap">
                                <input type="search" class="st-wi-mob-book-search" placeholder="搜索世界书、分组或角色…" autocomplete="off" spellcheck="false">
                            </div>
                        </div>

                        <div class="st-wi-hub-head-acts">
                            <div class="st-wi-hub-tools-wrap">
                                <input type="search" class="st-wi-book-search" placeholder="搜索世界书、分组或角色…" autocomplete="off" spellcheck="false">
                                <button type="button" class="st-wi-filter-pill st-wi-hidebound-btn" data-act="toggle-hide-bound" title="隐藏已绑定角色卡的世界书，仅显示独立世界书">
                                    <i class="fa-solid fa-link-slash"></i><span>隐藏角色绑定</span>
                                </button>
                                <div class="st-wi-view-seg" role="group" aria-label="世界书展示模式">
                                    <button type="button" data-wi-view="grid" title="卡片网格"><i class="fa-solid fa-table-cells-large"></i></button>
                                    <button type="button" data-wi-view="list" title="紧凑列表"><i class="fa-solid fa-bars-staggered"></i></button>
                                </div>
                                <select class="st-wi-book-sort" title="世界书排序">
                                    ${rt.map(e=>`<option value="${e.id}">${e.label}</option>`).join(``)}
                                </select>
                                <button type="button" class="st-wi-select-btn" data-act="toggle-book-select" title="多选世界书">
                                    <i class="fa-regular fa-square-check"></i><span>多选</span>
                                </button>
                                <button type="button" class="st-btn st-btn-primary st-btn-xs st-wi-new-btn" data-act="new-book" title="新建世界书">
                                    <i class="fa-solid fa-plus"></i><span>新建</span>
                                </button>
                                <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-act="import-book" title="批量导入世界书">
                                    <i class="fa-solid fa-file-arrow-up"></i><span>导入</span>
                                </button>
                            </div>
                            <button type="button" class="st-icon-btn st-wi-hub-more-btn" data-act="open-hub-more" title="选项与设置" aria-label="选项与设置" aria-expanded="false">
                                <i class="fa-solid fa-sliders"></i>
                            </button>
                            <button type="button" class="st-btn st-btn-primary st-btn-xs st-wi-mob-new-btn" data-act="new-book" title="新建世界书">
                                <i class="fa-solid fa-plus"></i><span>新建</span>
                            </button>
                            <button type="button" class="st-icon-btn st-wi-close-btn" data-act="close-studio" title="退出世界书" aria-label="退出世界书">
                                <i class="fa-solid fa-xmark"></i>
                            </button>
                        </div>
                    </header>

                    <div class="st-wi-mob-sel-head" hidden></div>

                    <div class="st-wi-mob-chips-wrap">
                        <div class="st-wi-mob-chips-bar">
                            <button type="button" class="st-wi-mob-gbtn" data-act="toggle-gside" title="打开分组目录" aria-label="打开分组目录">
                                <i class="fa-solid fa-bars" aria-hidden="true"></i>
                                <span class="st-wi-mob-gdot" hidden></span>
                            </button>
                            <div class="st-wi-mob-chips" aria-label="世界书分类与分组"></div>
                        </div>
                    </div>

                    <div class="st-wi-preset-bar" hidden></div>
                    <div class="st-wi-group-banner" hidden></div>
                    <div class="st-wi-active-strip" aria-label="正在打开的全局世界书" hidden></div>
                    <div class="st-wi-book-batch-bar" hidden></div>
                    <div class="st-wi-trash-dock" data-drop-delete-wi="books" hidden></div>

                    <div class="st-wi-hub-scroll">
                        <div class="st-wi-book-grid" data-book-view="grid"></div>
                    </div>
                </section>
            </div>

            <!-- ==================== 第二层：条目选择（左）+ 条目编辑（右） ==================== -->
            <div class="st-wi-editor-layer">
                <header class="st-wi-ed-banner"></header>

                <nav class="st-wi-ed-mob-bar" aria-label="世界书导航"></nav>

                <div class="st-wi-ed-split">
                    <section class="st-wi-col-entries">
                        <div class="st-wi-col-head">
                            <div class="st-wi-cur-book">
                                <span class="st-wi-cur-book-title">条目</span>
                                <span class="st-wi-entry-count"></span>
                            </div>
                            <div class="st-wi-book-actions">
                                <button type="button" class="st-wi-head-pill st-wi-eselect-btn" data-act="toggle-entry-select" title="多选条目">
                                    <i class="fa-regular fa-square-check"></i><span>多选</span>
                                </button>
                                <button type="button" class="st-btn st-btn-primary st-btn-xs" data-act="new-entry">
                                    <i class="fa-solid fa-plus"></i> 新增
                                </button>
                                <button type="button" class="st-icon-btn st-wi-etool-btn" data-act="open-entries-more" title="更多条目工具" aria-expanded="false">
                                    <i class="fa-solid fa-ellipsis"></i>
                                </button>
                            </div>
                        </div>

                        <div class="st-wi-entry-tools">
                            <div class="st-wi-entry-search-row">
                                <input type="search" class="st-wi-entry-search" placeholder="搜索标题、关键词或正文…" autocomplete="off" spellcheck="false">
                                <button type="button" class="st-wi-filter-pill st-wi-mob-efilter-btn" data-act="open-entries-filter" title="筛选与排序" aria-expanded="false">
                                    <i class="fa-solid fa-filter"></i><span>筛选</span>
                                </button>
                            </div>
                            <div class="st-wi-sort-row">
                                <select class="st-wi-pos-sel" title="按注入位置/深度筛选">
                                    ${it.map(e=>`<option value="${e.id}">${e.label}</option>`).join(``)}
                                </select>
                                <select class="st-wi-sort-sel" title="条目排序方式">
                                    ${E.map(e=>`<option value="${e.id}">${e.label}</option>`).join(``)}
                                </select>
                                <button type="button" class="st-icon-btn st-wi-grp-btn" data-act="toggle-group" title="按注入位置分组显示">
                                    <i class="fa-solid fa-layer-group"></i>
                                </button>
                                <button type="button" class="st-icon-btn st-wi-grp-all-btn" data-act="toggle-all-groups" title="折叠全部位置分组" hidden>
                                    <i class="fa-solid fa-angles-up"></i>
                                </button>
                            </div>
                            <div class="st-wi-filters">
                                <button type="button" data-ef="all" class="is-active">全部</button>
                                <button type="button" data-ef="enabled">开启</button>
                                <button type="button" data-ef="constant">蓝灯</button>
                                <button type="button" data-ef="keyword">绿灯</button>
                                <button type="button" data-ef="vectorized">紫灯</button>
                                <button type="button" data-ef="disabled">未开</button>
                            </div>
                        </div>

                        <div class="st-wi-entry-list" tabindex="-1"></div>
                        <div class="st-wi-entry-batch-bar" hidden></div>
                        <div class="st-col-resizer st-wi-resizer-entries" title="拖动调整条目列宽度" aria-hidden="true"><span></span></div>
                    </section>

                    <section class="st-wi-col-editor">
                        <div class="st-wi-ed-wrap"></div>
                    </section>
                </div>
            </div>
        </div>`;let p=n.querySelector(`.st-wi-studio`),m=p.querySelector(`.st-wi-gcol`),g=p.querySelector(`.st-wi-col-entries`);k.unbindSwipe?.(),k.unbindSwipe=ne(p,{maxWidth:768,isOpen:()=>!!k.els?.studio?.classList.contains(`is-gside-open`),canOpen:()=>k.layer===`hub`&&!document.querySelector(`#st-wi-group-modal.is-open, #st-wi-transfer-modal.is-open, #st-wi-apply-order-modal.is-open, #st-wi-del-modal.is-open`),canClose:()=>k.layer===`hub`,onOpen:()=>B(!0),onClose:()=>B(!1)}),k.els={studio:p,gcol:m,gveil:p.querySelector(`.st-wi-gveil`),groupScroll:p.querySelector(`.st-wi-gcol-scroll`),groupBatchBar:p.querySelector(`.st-wi-gcol-batch-bar`),hubTitle:p.querySelector(`.st-wi-hub-title`),hubCount:p.querySelector(`.st-wi-hub-count`),bookSelectBtn:p.querySelector(`.st-wi-select-btn`),bookSearch:p.querySelector(`.st-wi-book-search`),mobBookSearch:p.querySelector(`.st-wi-mob-book-search`),hideBoundBtn:p.querySelector(`.st-wi-hidebound-btn`),bookViewBtns:[...p.querySelectorAll(`[data-wi-view]`)],bookSortSelect:p.querySelector(`.st-wi-book-sort`),mobGbtnDot:p.querySelector(`.st-wi-mob-gdot`),mobChipsWrap:p.querySelector(`.st-wi-mob-chips-wrap`),mobChips:p.querySelector(`.st-wi-mob-chips`),mobSelHead:p.querySelector(`.st-wi-mob-sel-head`),presetBar:p.querySelector(`.st-wi-preset-bar`),groupBanner:p.querySelector(`.st-wi-group-banner`),activeStrip:p.querySelector(`.st-wi-active-strip`),bookGrid:p.querySelector(`.st-wi-book-grid`),bookBatchBar:p.querySelector(`.st-wi-book-batch-bar`),bookTrashDock:p.querySelector(`.st-wi-trash-dock`),edBanner:p.querySelector(`.st-wi-ed-banner`),edMobBar:p.querySelector(`.st-wi-ed-mob-bar`),entrySelectBtn:p.querySelector(`.st-wi-eselect-btn`),entryCount:p.querySelector(`.st-wi-entry-count`),entrySearch:p.querySelector(`.st-wi-entry-search`),mobEntryFilterBtn:p.querySelector(`.st-wi-mob-efilter-btn`),posSelect:p.querySelector(`.st-wi-pos-sel`),sortSelect:p.querySelector(`.st-wi-sort-sel`),groupToggle:p.querySelector(`.st-wi-grp-btn`),collapseGroupsBtn:p.querySelector(`.st-wi-grp-all-btn`),filterBtns:[...p.querySelectorAll(`[data-ef]`)],entryList:p.querySelector(`.st-wi-entry-list`),entryBatchBar:p.querySelector(`.st-wi-entry-batch-bar`),editor:p.querySelector(`.st-wi-ed-wrap`)},dd(p.querySelector(`.st-wi-resizer-books`),{cssVar:`--st-wi-books-w`,prefKey:`wiBooksWidth`,min:184,max:360,getAnchorLeft:()=>m.getBoundingClientRect().left}),dd(p.querySelector(`.st-wi-resizer-entries`),{cssVar:`--st-wi-entries-w`,prefKey:`wiEntriesWidth`,min:220,max:500,getAnchorLeft:()=>g.getBoundingClientRect().left});let y=p.querySelector(`.st-wi-col-editor`);if(y&&typeof ResizeObserver==`function`){let e=0;k.editorResizeObserver?.disconnect(),k.editorResizeObserver=new ResizeObserver(t=>{let n=Math.round(t[0]?.contentRect?.width??0);n>0&&n!==e&&(e=n,il())}),k.editorResizeObserver.observe(y)}ot(k.els.bookGrid,{selector:`.st-wi-bcard`,ignoreSelector:`button, input, label, a`,onTrigger:e=>{let t=e.dataset.book;t&&(k.suppressBookClickUntil=Date.now()+550,k.bookSelectMode?rs(t):ts(t))}}),ot(k.els.groupScroll,{selector:`.st-wi-gitem`,ignoreSelector:`button, input, label`,onTrigger:e=>{let t=e.dataset.hubGroup;t&&(k.suppressGroupClickUntil=Date.now()+550,k.groupSelectMode?os(t):is(t))}}),ot(k.els.entryList,{selector:`.st-wi-eitem`,ignoreSelector:`button, input, label, .st-wi-edrag`,onTrigger:e=>{let t=Number(e.dataset.uid);Number.isFinite(t)&&(k.suppressEntryClickUntil=Date.now()+550,k.entrySelectMode?ls(t):ss(t))}}),rl(k.els.entryList),k.entryListKeyCleanup=rd(k.els.entryList),k.els.bookGrid.addEventListener(`error`,e=>{let t=e.target;t instanceof HTMLImageElement&&t.classList.contains(`st-wi-bchar-av`)&&(t.style.display=`none`)},!0);let b=e=>{k.bookQuery=e.value,k.els.bookSearch&&k.els.bookSearch!==e&&(k.els.bookSearch.value=k.bookQuery),k.els.mobBookSearch&&k.els.mobBookSearch!==e&&(k.els.mobBookSearch.value=k.bookQuery),window.clearTimeout(k.bookSearchTimer),k.bookQuery.trim()?k.bookSearchTimer=window.setTimeout(()=>{k.bookSearchTimer=0,J()},le):(k.bookSearchTimer=0,J())};k.els.bookSearch.addEventListener(`input`,()=>b(k.els.bookSearch)),k.els.mobBookSearch?.addEventListener(`input`,()=>b(k.els.mobBookSearch)),k.els.bookSortSelect.addEventListener(`change`,()=>{k.bookSort=k.els.bookSortSelect.value,i(`wiBookSort`,k.bookSort),J()}),k.els.entrySearch.addEventListener(`input`,()=>{k.entryQuery=k.els.entrySearch.value,window.clearTimeout(k.entrySearchTimer),k.entryQuery.trim()?k.entrySearchTimer=window.setTimeout(()=>{k.entrySearchTimer=0,Z({resetScroll:!0})},le):(k.entrySearchTimer=0,Z({resetScroll:!0}))}),k.els.posSelect.addEventListener(`change`,()=>{k.posFilter=k.els.posSelect.value,Z({resetScroll:!0})}),k.els.sortSelect.addEventListener(`change`,()=>{i(`wiSort`,k.els.sortSelect.value),Z({resetScroll:!0})}),k.els.gveil?.addEventListener(`click`,()=>B(!1)),k.els.bookGrid.addEventListener(`dragstart`,e=>{let t=e.target.closest(`.st-wi-bcard`);if(!t||e.target.closest(`button, input, label`)){e.preventDefault();return}let n=t.dataset.book;if(!n){e.preventDefault();return}let r=k.bookSelectMode&&k.selectedBooks.has(n)?[...k.selectedBooks]:[n];if(k.draggingBooks=r,e.dataTransfer&&(e.dataTransfer.effectAllowed=`copyMove`,e.dataTransfer.setData(`application/x-st-wi-books`,JSON.stringify(r)),r.length>1)){let t=at(`正在拖动 ${r.length} 本世界书`);try{e.dataTransfer.setDragImage(t,20,18)}catch{}}let i=new Set(r);k.els.bookGrid.querySelectorAll(`.st-wi-bcard`).forEach(e=>{i.has(e.dataset.book)&&e.classList.add(`is-dragging`)}),document.body.classList.add(`st-dragging-wi-book`),requestAnimationFrame(()=>{k.draggingBooks.length!==0&&(q(),su())})}),k.els.groupScroll.addEventListener(`dragstart`,e=>{let t=e.target.closest(`.st-wi-gitem`);if(!t||e.target.closest(`button`)){e.preventDefault();return}let n=t.dataset.hubGroup;if(!n){e.preventDefault();return}let r=k.groupSelectMode&&k.selectedGroupIds.has(n)?[...k.selectedGroupIds]:[n];if(k.draggingGroupIds=r,e.dataTransfer&&(e.dataTransfer.effectAllowed=`move`,e.dataTransfer.setData(`application/x-st-wi-groups`,JSON.stringify(r)),r.length>1)){let t=at(`正在拖动 ${r.length} 个分组`);try{e.dataTransfer.setDragImage(t,20,18)}catch{}}let i=new Set(r);k.els.groupScroll.querySelectorAll(`.st-wi-gitem`).forEach(e=>{i.has(e.dataset.hubGroup)&&e.classList.add(`is-dragging`)}),document.body.classList.add(`st-dragging-wi-group`),requestAnimationFrame(()=>{k.draggingGroupIds.length!==0&&eu()})}),k.winDragEndHandler=()=>ef(),p.addEventListener(`dragend`,k.winDragEndHandler),window.addEventListener(`dragend`,k.winDragEndHandler);let x=e=>{if(k.draggingBooks.length>0)return[...k.draggingBooks];try{let t=JSON.parse(e.dataTransfer?.getData(`application/x-st-wi-books`)||`[]`);return Array.isArray(t)?t.filter(Boolean):[]}catch{return[]}},S=e=>{if(k.draggingGroupIds.length>0)return[...k.draggingGroupIds];try{let t=JSON.parse(e.dataTransfer?.getData(`application/x-st-wi-groups`)||`[]`);return Array.isArray(t)?t.filter(Boolean):[]}catch{return[]}},C=`[data-drop-wi-group], [data-drop-wi-create-group], [data-drop-wi-global]`;m.addEventListener(`dragover`,e=>{if(k.draggingBooks.length>0||document.body.classList.contains(`st-dragging-wi-book`)){let t=e.target.closest(C);if(m.querySelectorAll(`.is-drop-over`).forEach(e=>{e!==t&&e.classList.remove(`is-drop-over`)}),!t)return;e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect=`copy`),t.classList.add(`is-drop-over`)}else if(k.draggingGroupIds.length>0||document.body.classList.contains(`st-dragging-wi-group`)){let t=e.target.closest(`[data-drop-delete-wi="groups"]`),n=e.target.closest(`[data-drop-wi-group-order]`);if(m.querySelectorAll(`.is-drop-over, .is-drop-before, .is-drop-after`).forEach(e=>e.classList.remove(`is-drop-over`,`is-drop-before`,`is-drop-after`)),t){e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect=`move`),t.classList.add(`is-drop-over`);return}if(n&&!k.draggingGroupIds.includes(n.dataset.dropWiGroupOrder)){e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect=`move`);let t=n.getBoundingClientRect(),r=e.clientY>t.top+t.height/2;n.classList.add(r?`is-drop-after`:`is-drop-before`)}}}),m.addEventListener(`dragleave`,e=>{let t=e.target.closest(`${C}, [data-drop-delete-wi="groups"], [data-drop-wi-group-order]`);t&&!t.contains(e.relatedTarget)&&t.classList.remove(`is-drop-over`,`is-drop-before`,`is-drop-after`)}),m.addEventListener(`drop`,t=>{if(k.draggingGroupIds.length>0||document.body.classList.contains(`st-dragging-wi-group`)){let e=S(t),n=t.target.closest(`[data-drop-delete-wi="groups"]`),r=t.target.closest(`[data-drop-wi-group-order]`);if(e.length===0||!n&&!r)return;t.preventDefault(),t.stopPropagation();let i=r?t.clientY>r.getBoundingClientRect().top+r.getBoundingClientRect().height/2:!1,a=r?.dataset.dropWiGroupOrder;ef(),n?la(e):a&&!e.includes(a)&&(te(e,a,i?`after`:`before`),q());return}let n=t.target.closest(C);if(!n)return;let r=x(t);if(r.length===0)return;if(t.preventDefault(),t.stopPropagation(),ef(),n.dataset.dropWiGlobal){R(r,!0).then(e=>{e>0&&j(`success`,`已全局开启 ${e} 本世界书`)});return}if(n.dataset.dropWiCreateGroup){sa({attachBooks:r});return}let i=n.dataset.dropWiGroup;if(i){let t=e(i),n=a(i,r);n>0?j(`success`,`已将 ${n} 本世界书加入分组「${t?.name??``}」`):j(`info`,`所选世界书均已在分组「${t?.name??``}」中`),Y()}}),k.els.bookTrashDock?.addEventListener(`dragover`,e=>{(k.draggingBooks.length!==0||document.body.classList.contains(`st-dragging-wi-book`))&&(e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect=`move`),k.els.bookTrashDock.classList.add(`is-drop-over`))}),k.els.bookTrashDock?.addEventListener(`dragleave`,e=>{k.els.bookTrashDock.contains(e.relatedTarget)||k.els.bookTrashDock.classList.remove(`is-drop-over`)}),k.els.bookTrashDock?.addEventListener(`drop`,e=>{let t=x(e);t.length!==0&&(e.preventDefault(),e.stopPropagation(),ef(),di(t))}),p.addEventListener(`click`,n=>{let r=n.target.closest(`[data-hub-group-color]`);if(r&&k.hubGroupId){v([k.hubGroupId],r.dataset.hubGroupColor||``),k.hubGroupColorOpen=!1,j(`success`,`分组颜色已更新`),Y();return}let a=n.target.closest(`[data-gbar-color]`);if(a){let e=[...k.selectedGroupIds];if(e.length>0){let t=v(e,a.dataset.gbarColor||``);k.groupBatchColorOpen=!1,t>0&&j(`success`,`已更新 ${t} 个分组颜色`),Y()}return}let o=n.target.closest(`[data-gbar]`)?.dataset.gbar;if(o){if(o===`exit`)return as();if(o===`toggle-all`){let e=h();if(e.length>0&&e.every(e=>k.selectedGroupIds.has(e.id)))k.selectedGroupIds.clear();else for(let t of e)k.selectedGroupIds.add(t.id);q();return}if(o===`color`){k.groupBatchColorOpen=!k.groupBatchColorOpen,eu();return}let e=[...k.selectedGroupIds];if(e.length===0)return;if(o===`open-all`||o===`close-all`){let t=h().filter(t=>e.includes(t.id)).flatMap(e=>or(e)),n=o===`open-all`;R(t,n).then(e=>{e>0&&j(`success`,n?`已开启所选分组共 ${e} 本世界书`:`已关闭所选分组共 ${e} 本世界书`)});return}if(o===`delete`){la(e);return}}let s=n.target.closest(`[data-bbar]`)?.dataset.bbar;if(s){if(s===`exit`)return ns();if(s===`clear`){k.selectedBooks.clear(),J();return}if(s===`select-all`){let e=cr();if(e.length>0&&e.every(e=>k.selectedBooks.has(e)))for(let t of e)k.selectedBooks.delete(t);else for(let t of e)k.selectedBooks.add(t);J();return}if(s===`invert`){for(let e of cr())k.selectedBooks.has(e)?k.selectedBooks.delete(e):k.selectedBooks.add(e);J();return}let t=[...k.selectedBooks].filter(e=>k.books.includes(e));if(t.length===0)return;if(s===`global-on`){R(t,!0).then(e=>{e>0&&j(`success`,`已批量开启 ${e} 本全局世界书`)});return}if(s===`global-off`){R(t,!1).then(e=>{e>0&&j(`success`,`已批量关闭 ${e} 本全局世界书`)});return}if(s===`groups`)return us(t);if(s===`remove-cur-group`){if(k.hubFilter===`group`&&k.hubGroupId){let n=e(k.hubGroupId),r=_(k.hubGroupId,t);r>0&&j(`success`,`已将 ${r} 本世界书移出分组「${n?.name??``}」`),Y()}return}if(s===`export`)return void ui(t);if(s===`delete`)return void di(t)}let c=n.target.closest(`[data-ebar]`)?.dataset.ebar;if(c){if(c===`exit`)return cs();if(c===`select-all`){let e=L().map(e=>Number(e.uid));if(e.length>0&&e.every(e=>k.selectedEntryUids.has(e)))for(let t of e)k.selectedEntryUids.delete(t);else for(let t of e)k.selectedEntryUids.add(t);id();return}if(c===`invert`){for(let e of L()){let t=Number(e.uid);k.selectedEntryUids.has(t)?k.selectedEntryUids.delete(t):k.selectedEntryUids.add(t)}id();return}if(c===`pos`){k.entryBatchPosOpen=!k.entryBatchPosOpen,ld(L());return}if(c===`close-pos`){k.entryBatchPosOpen=!1,ld(L());return}if(c===`apply-pos`){let e=k.els.entryBatchBar,t=e.querySelector(`.st-wi-ebpos-pos`)?.value??``,n=e.querySelector(`.st-wi-ebpos-depth`)?.value??``,r=e.querySelector(`.st-wi-ebpos-role`)?.value??``,i=e.querySelector(`.st-wi-ebpos-order`)?.value??``;lo({position:t===``?null:Number(t),depth:n===``?null:Number(n),role:r===``?null:Number(r),order:i===``?null:Number(i)});return}if([`enable`,`disable`,`constant`,`keyword`,`vectorized`].includes(c)){co(c);return}if(c===`copy-to-book`)return ic(`copy`,[...k.selectedEntryUids]);if(c===`move-to-book`)return ic(`move`,[...k.selectedEntryUids]);if(c===`duplicate`)return void uo();if(c===`delete`)return void es()}let l=n.target.closest(`[data-act]`);if(l){let r=l.dataset.act;if(r===`toggle-global-chk`||r===`toggle-entry`)return;if(r===`toggle-global`){n.stopPropagation(),dr(l.dataset.book);return}if(r===`toggle-group-global`){n.stopPropagation(),ei(l.dataset.groupId);return}if(r===`group-open-all`){n.stopPropagation(),ei(l.dataset.groupId,!0);return}if(r===`group-close-all`){n.stopPropagation(),ei(l.dataset.groupId,!1);return}if(r===`close-all-global`)return void ti();if(r===`undo-close-global`)return void ni();if(r===`open-book`)return void ai(l.dataset.book);if(r===`back-entries`)return ri(`entries`);if(r===`back-hub`)return void ii();if(r===`close-studio`)return void k.onClose?.();if(r===`toggle-gside`){B(!p.classList.contains(`is-gside-open`));return}if(r===`close-gside`)return B(!1);if(r===`toggle-book-select`){k.bookSelectMode?ns():ts();return}if(r===`toggle-group-select`){k.groupSelectMode?as():is();return}if(r===`toggle-entry-select`){k.entrySelectMode?cs():ss();return}if(r===`new-group`)return void sa();if(r===`dismiss-group-guide`){k.groupGuideDismissed=!0,dl();return}if(r===`pick-group-books`){n.stopPropagation(),ds(l.dataset.groupId);return}if(r===`toggle-hide-bound`){k.hideBound=!k.hideBound,i(`wiHideBound`,k.hideBound),J();return}if(r===`remove-book-group`){n.stopPropagation();let t=l.dataset.book,r=l.dataset.groupId;if(t&&r){let n=e(r);_(r,[t])>0&&j(`success`,`已将「${t}」移出分组「${n?.name??``}」`),Y()}return}if(r===`rename-group`)return void ca(l.dataset.groupId);if(r===`delete-group`)return void la([l.dataset.groupId]);if(r===`toggle-hub-group-color`){k.hubGroupColorOpen=!k.hubGroupColorOpen,nu();return}if(r===`assign-book-groups`){n.stopPropagation(),us([l.dataset.book]);return}if(r===`export-one-book`){n.stopPropagation(),ui([l.dataset.book]);return}if(r===`delete-one-book`){n.stopPropagation(),di([l.dataset.book]);return}if(r===`toggle-group`){i(`wiGroupByPos`,!t().wiGroupByPos),Z();return}if(r===`toggle-all-groups`){let e=[...k.els?.entryList?.querySelectorAll(`.st-wi-group`)??[]];if(e.length===0)return;let t=e.map(e=>e.dataset.wiGroup).filter(Boolean),n=t.length>0&&t.every(e=>k.collapsedGroups.has(e));for(let t of e){let e=t.dataset.wiGroup;e&&(n?(k.collapsedGroups.delete(e),t.classList.remove(`is-collapsed`)):(k.collapsedGroups.add(e),t.classList.add(`is-collapsed`)))}du();return}if(r===`backfill-memos`)return void ro();if(r===`apply-order`)return lc();if(r===`refresh-book`)return void no();if(r===`rename-book`)return void da();if(r===`dup-book`)return void to();if(r===`cycle-entry-strategy`){n.stopPropagation();let e=Number(l.dataset.uid),t=k.bookData?.entries?.[e];if(!t)return;let r=[`normal`,`constant`,`vectorized`],i=tn(t),a=r[(r.indexOf(i)+1)%r.length];an(k.bookData,t,a),sd(e),e===k.selectedUid&&Q(),oi();return}if(r===`expand-content`){k.contentExpanded=!0,il();return}if(r===`toggle-expand`){k.contentExpanded=!k.contentExpanded,il();return}if(r===`open-hub-more`){n.stopPropagation(),ul(`hub-more`,l,null,{align:`end`,wide:window.innerWidth<=ue});return}if(r===`open-book-menu`){n.stopPropagation(),ul(`book-more`,l,l.dataset.book,{align:`end`});return}if(r===`open-book-chars`){n.stopPropagation(),k.bookSelectMode||ul(`book-chars`,l,l.dataset.book,{align:`start`,wide:!0});return}if(r===`open-group-more`){n.stopPropagation(),ul(`group-more`,l,l.dataset.groupId,{align:`end`});return}if(r===`open-entries-more`){n.stopPropagation(),ul(`entries-more`,l,null,{align:`end`});return}if(r===`open-entries-filter`){n.stopPropagation(),ul(`entries-filter`,l,null,{align:`end`,wide:!0});return}if(r===`open-editor-more`){n.stopPropagation(),ul(`editor-more`,l,null,{align:`end`});return}if(r===`new-book`)return void li();if(r===`import-book`)return void k.onOpenBatchImport?.();if(r===`bind-embedded-worlds`){B(!1),k.onBindEmbeddedWorlds?.();return}if(r===`legacy-wi`){B(!1),k.onOpenLegacy?.();return}if(r===`new-entry`)return void ao();if(r===`export-book`)return void ui([k.selectedBook]);if(r===`del-book`)return void di([k.selectedBook]);if(r===`copy-entry-to-book`)return ic(`copy`,[k.selectedUid]);if(r===`move-entry-to-book`)return ic(`move`,[k.selectedUid]);if(r===`dup-entry`)return void oo();if(r===`del-entry`)return void so()}let u=n.target.closest(`[data-wi-view]`);if(u){let e=u.dataset.wiView===`list`?`list`:`grid`;k.bookView!==e&&(k.bookView=e,i(`wiBookView`,e),J());return}let d=n.target.closest(`[data-char-idx]`);if(d){n.stopPropagation(),k.bookSelectMode||k.onOpenCharDetail?.(Number(d.dataset.charIdx));return}let f=n.target.closest(`[data-hub-filter]`);if(f){k.hubFilter=f.dataset.hubFilter,k.hubGroupId=null,k.hubGroupColorOpen=!1,B(!1),Y();return}let m=n.target.closest(`[data-hub-group]`);if(m){let e=m.dataset.hubGroup;if(m.classList.contains(`st-wi-gitem`)){if(Date.now()<k.suppressGroupClickUntil)return;if(k.groupSelectMode){os(e,{shiftKey:n.shiftKey});return}}n.stopPropagation(),k.hubFilter=`group`,k.hubGroupId=e,k.hubGroupColorOpen=!1,B(!1),Y();return}let g=n.target.closest(`.st-wi-bcard`);if(g&&!n.target.closest(`.st-wi-bcard-sw, button`)){if(Date.now()<k.suppressBookClickUntil){n.preventDefault();return}let e=g.dataset.book;if(!e)return;if(k.bookSelectMode){rs(e,{shiftKey:n.shiftKey});return}ai(e);return}let y=n.target.closest(`[data-ed-mob-pane]`);if(y){k.mobEdPane=y.dataset.edMobPane,z();return}let ee=n.target.closest(`[data-group-key]`);if(ee){let e=ee.dataset.groupKey,t=!k.collapsedGroups.has(e);t?k.collapsedGroups.add(e):k.collapsedGroups.delete(e);let n=ee.closest(`.st-wi-group`);n?(n.classList.toggle(`is-collapsed`,t),du()):Z();return}let b=n.target.closest(`[data-ef]`);if(b){k.entryFilter=b.dataset.ef,Z({resetScroll:!0});return}let x=n.target.closest(`.st-wi-eitem`);if(x&&!n.target.closest(`.st-wi-switch, .st-wi-edrag, .st-wi-lamp-btn`)){if(Date.now()<k.suppressEntryClickUntil){n.preventDefault();return}let e=Number(x.dataset.uid);if(!Number.isFinite(e))return;if(k.entrySelectMode){ls(e,{shiftKey:n.shiftKey});return}let t=window.innerWidth>ue;if(t&&k.els.entryList?.focus?.({preventScroll:!0}),e===k.selectedUid&&t){td(e);return}k.selectedUid=e,k.contentExpanded=tr(),td(e),Q(),k.mobEdPane=`editor`,z();return}let S=n.target.closest(`[data-strategy]`);if(S&&k.selectedUid!==null){let e=k.bookData?.entries?.[k.selectedUid];if(!e)return;an(k.bookData,e,S.dataset.strategy),sd(e.uid),Q(),oi()}}),p.addEventListener(`change`,e=>{let t=e.target;if(!(t instanceof HTMLElement))return;if(t.dataset.act===`toggle-global-chk`){e.stopPropagation();let n=t.dataset.book;n&&R([n],!!t.checked,{silentToast:!0});return}if(t.dataset.act===`toggle-entry`){let e=Number(t.dataset.uid),n=k.bookData?.entries?.[e];if(!n)return;n.disable=!t.checked,N(k.bookData,n.uid,`disable`,n.disable),sd(e),e===k.selectedUid&&Q(),oi();return}if(k.selectedUid===null)return;let n=k.bookData?.entries?.[k.selectedUid];if(!n)return;if(t.dataset.triflag){let e=t.dataset.triflag,r=t.value,i=r===`null`?null:r===`true`;n[e]=i,N(k.bookData,n.uid,e,i),oi();return}if(t.dataset.flag){let e=t.dataset.flag;if(e===`delayUntilRecursion`){let r=t.checked?n.delayUntilRecursion||!0:!1;n.delayUntilRecursion=r,N(k.bookData,n.uid,e,r)}else{let r=!!t.checked;n[e]=r,N(k.bookData,n.uid,e,r),e===`useProbability`&&sd(n.uid)}oi();return}let r=t.dataset.field;if(r&&(r===`position`||r===`role`||r===`selectiveLogic`)){let e=Number(t.value);n[r]=e,N(k.bookData,n.uid,r,e),r===`position`&&(e===4&&(n.role===null||n.role===void 0)?(n.role=0,N(k.bookData,n.uid,`role`,0)):e!==4&&(n.role=null,N(k.bookData,n.uid,`role`,null))),(r===`position`||r===`role`)&&(sd(n.uid),Q()),oi()}}),p.addEventListener(`input`,e=>{let t=e.target;if(!(t instanceof HTMLElement)||k.selectedUid===null)return;let n=t.dataset.field;if(!n)return;let r=k.bookData?.entries?.[k.selectedUid];if(r){if(n===`comment`||n===`content`||n===`group`||n===`outletName`){if(r[n]=t.value,N(k.bookData,r.uid,n,r[n]),n===`comment`){let e=k.els.entryList.querySelector(`.st-wi-eitem[data-uid="${k.selectedUid}"] .st-wi-ename`);e&&(e.textContent=lt(r))}if(n===`outletName`){let e=k.els.entryList.querySelector(`.st-wi-eitem[data-uid="${k.selectedUid}"] .st-wi-epos`);e&&(e.textContent=ut(r))}if(n===`content`){let e=k.els.editor.querySelector(`.st-wi-content-stat`);e&&(e.textContent=`${t.value.length} 字 · 约 ${nr(t.value)} Tokens`),ar(k.selectedUid,t.value,{immediate:!1}),k.contentExpanded||(k.contentExpanded=!0),il()}}else if(n===`key`||n===`keysecondary`)r[n]=function(e){return String(e??``).split(/[,，\n]+/).map(e=>e.trim()).filter(Boolean)}(t.value),N(k.bookData,r.uid,n,r[n]),n===`keysecondary`&&(r.selective=r.keysecondary.length>0,N(k.bookData,r.uid,`selective`,r.selective));else if([`order`,`depth`,`probability`,`groupWeight`,`sticky`,`cooldown`,`delay`,`scanDepth`].includes(n)){let e=t.value.trim(),i=e===``?null:Number(e);n===`probability`&&i!==null&&Number.isFinite(i)&&(i=Math.min(100,Math.max(0,i))),r[n]=i,N(k.bookData,r.uid,n,i),(n===`order`||n===`depth`||n===`probability`)&&sd(r.uid)}oi()}}),p.addEventListener(`keydown`,e=>{(e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`s`&&(e.preventDefault(),V())}),k.escHandler=e=>{if(e.key===`Escape`){if(k.popMenu)e.stopPropagation(),K();else if(k.entryDragCleanup)e.stopPropagation(),nl();else if(k.delModalOpen)e.stopPropagation(),k.delModalBusy||H();else if(k.applyOrderModalOpen)e.stopPropagation(),uc();else if(k.transferModalOpen)e.stopPropagation(),k.transferBusy||G();else if(k.groupModalOpen)e.stopPropagation(),U();else if(k.layer===`editor`){if(k.entrySelectMode){e.stopPropagation(),cs();return}if(window.innerWidth<=768&&k.mobEdPane===`editor`){e.stopPropagation(),ri(`entries`);return}e.stopPropagation(),ii()}else k.bookSelectMode?(e.stopPropagation(),ns()):k.groupSelectMode&&(e.stopPropagation(),as())}},document.addEventListener(`keydown`,k.escHandler,!0),k.unsubSyncStore=ee(()=>{k.els&&($(),k.groupModalOpen&&W())});let w=f.wiSort,re=!!f.wiGroupByPos,T=!!f.wiExpandContentByDefault;k.unsubPrefs=o(e=>{if(!k.els)return;let t=e.wiBookView===`list`?`list`:`grid`,n=!!e.wiHideBound,r=e.wiBookSort||`name_asc`,i=e.wiSort,a=!!e.wiGroupByPos,o=!!e.wiExpandContentByDefault;Number.isFinite(e.wiBooksWidth)&&k.els.studio.style.setProperty(`--st-wi-books-w`,`${e.wiBooksWidth}px`),Number.isFinite(e.wiEntriesWidth)&&k.els.studio.style.setProperty(`--st-wi-entries-w`,`${e.wiEntriesWidth}px`);let s=t!==k.bookView||n!==k.hideBound||r!==k.bookSort||i!==w||a!==re,c=o!==T;k.bookView=t,k.hideBound=n,k.bookSort=r,w=i,re=a,T=o,s&&$(),c&&k.layer===`editor`&&k.selectedUid!==null&&(k.contentExpanded=o,il())}),await lr(),r&&k.books.includes(r)?await ai(r):(k.layer=`hub`,z(),Y())}function rf(){return k.els?k.popMenu?(K(),!0):k.delModalOpen?(k.delModalBusy||H(),!0):k.applyOrderModalOpen?(uc(),!0):k.transferModalOpen?(k.transferBusy||G(),!0):k.groupModalOpen?(U(),!0):k.layer===`editor`?k.entrySelectMode?(cs(),!0):window.innerWidth<=768&&k.mobEdPane===`editor`?(ri(`entries`),!0):(ii(),!0):k.els.studio?.classList.contains(`is-gside-open`)?(B(!1),!0):k.bookSelectMode?(ns(),!0):k.groupSelectMode?(as(),!0):k.hubFilter!==`all`&&(k.hubFilter=`all`,k.hubGroupId=null,k.hubGroupColorOpen=!1,Y(),!0):!1}function af(){K(),window.clearTimeout(k.bookSearchTimer),k.bookSearchTimer=0,window.clearTimeout(k.entrySearchTimer),k.entrySearchTimer=0,un(),ir(),uu(),k.entryListKeyCleanup?.(),k.entryListKeyCleanup=null,k.entryMeasuredContentH=0,nl(),k.saveTimer&&V(),k.escHandler&&(document.removeEventListener(`keydown`,k.escHandler,!0),k.escHandler=null),k.winDragEndHandler&&(window.removeEventListener(`dragend`,k.winDragEndHandler),k.winDragEndHandler=null),k.unsubSyncStore?.(),k.unsubSyncStore=null,k.unsubPrefs?.(),k.unsubPrefs=null,k.editorResizeObserver?.disconnect(),k.editorResizeObserver=null,k.unbindSwipe?.(),k.unbindSwipe=null,uc(),k.applyOrderModalEl?.remove(),k.applyOrderModalEl=null,G(),k.transferModalEl?.remove(),k.transferModalEl=null,U(),k.groupModalEl?.remove(),k.groupModalEl=null,H(),k.delModalEl?.remove(),k.delModalEl=null,k.delModalOpen=!1,k.delModalBusy=!1,k.delModalBooks=[],ef(),k.bookSelectMode=!1,k.selectedBooks.clear(),k.groupSelectMode=!1,k.selectedGroupIds.clear(),k.entrySelectMode=!1,k.selectedEntryUids.clear(),k.host=null,k.els=null}export{aa as deleteWorldBooksSilently,si as handleExternalWorldInfoUpdated,rf as handleWorldInfoBack,nf as mountWorldInfoView,tf as refreshWorldInfoView,ur as syncNativeWorldInfoSelectUI,af as unmountWorldInfoView};