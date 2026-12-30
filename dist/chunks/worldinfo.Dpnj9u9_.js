import{$t as e,Cn as t,Dt as n,Gt as r,Ht as i,Jt as a,Kt as o,Qt as s,Sn as c,Tt as l,Ut as u,Wt as d,Xt as f,Yt as p,Zt as m,en as h,fn as g,in as _,jt as v,ln as y,nn as b,qt as x,rn as S,sn as C,tn as w,vn as ee,y as te}from"../index.js";var T=`st-wi-group-modal`,ne=`st-wi-transfer-modal`,re=`st-wi-apply-order-modal`,ie=`st-wi-del-modal`,ae=100,oe=420,se=8,ce=360,le=150,ue=768,de=[{value:0,short:`定义前`,label:`角色定义之前`},{value:1,short:`定义后`,label:`角色定义之后`},{value:5,short:`示例前`,label:`示例消息之前`},{value:6,short:`示例后`,label:`示例消息之后`},{value:2,short:`作者前`,label:`作者注释之前`},{value:3,short:`作者后`,label:`作者注释之后`},{value:4,short:`@D`,label:`@D 指定聊天深度`},{value:7,short:`Outlet`,label:`Outlet 出口`}],et=[{value:0,short:`系统`,label:`System (系统)`},{value:1,short:`用户`,label:`User (用户)`},{value:2,short:`角色`,label:`Assistant (角色)`}],tt=[{value:0,label:`与任意`},{value:1,label:`不含全部`},{value:2,label:`不含任意`},{value:3,label:`与全部`}],nt=[{value:`null`,label:`跟随全局`},{value:`true`,label:`是`},{value:`false`,label:`否`}],rt=[{id:`name_asc`,label:`名称 A → Z`},{id:`name_desc`,label:`名称 Z → A`},{id:`active`,label:`已开启优先`},{id:`bound`,label:`绑定角色优先`}],it=[{id:`priority`,label:`按优先级`},{id:`custom`,label:`自定义（拖拽）`},{id:`title_asc`,label:`标题 A → Z`},{id:`title_desc`,label:`标题 Z → A`},{id:`length_asc`,label:`Token ↗`},{id:`length_desc`,label:`Token ↘`},{id:`depth_asc`,label:`深度 ↗`},{id:`depth_desc`,label:`深度 ↘`},{id:`order_asc`,label:`顺序 ↗`},{id:`order_desc`,label:`顺序 ↘`},{id:`uid_asc`,label:`UID ↗`},{id:`uid_desc`,label:`UID ↘`},{id:`prob_asc`,label:`触发概率 ↗`},{id:`prob_desc`,label:`触发概率 ↘`}],at=[{id:`all`,label:`全部分类`},{id:`pos_0`,label:`角色定义前`},{id:`pos_1`,label:`角色定义后`},{id:`depth_0`,label:`深度 0 (@D0)`},{id:`pos_4`,label:`@D 全部深度`},{id:`an`,label:`作者注释前/后`},{id:`em`,label:`示例消息前/后`},{id:`pos_7`,label:`Outlet 出口`}],E=null;async function D(){return E||(E=await t(()=>import(`/scripts/world-info.js`),[],import.meta.url)),E}var O={host:null,els:null,layer:`hub`,mobEdPane:`entries`,unbindSwipe:null,books:[],globalActive:new Set,lastClosedGlobalBooks:[],hubFilter:`all`,hubGroupId:null,hubGroupColorOpen:!1,groupGuideDismissed:!1,bookQuery:``,bookView:l().wiBookView===`list`?`list`:`grid`,hideBound:!!l().wiHideBound,bookSort:l().wiBookSort||`name_asc`,bookSelectMode:!1,selectedBooks:new Set,lastSelectedBook:null,draggingBooks:[],suppressBookClickUntil:0,groupSelectMode:!1,selectedGroupIds:new Set,lastSelectedGroupId:null,groupBatchColorOpen:!1,draggingGroupIds:[],suppressGroupClickUntil:0,groupModalEl:null,groupModalOpen:!1,groupModalMode:`assign-groups`,groupModalBooks:[],groupModalTargetGroupId:null,groupModalPickSet:new Set,groupModalPickHideBound:!1,groupModalQuery:``,groupModalChanges:new Map,transferModalEl:null,transferModalOpen:!1,transferMode:`copy`,transferUids:[],transferQuery:``,transferTargetBook:``,transferBusy:!1,applyOrderModalEl:null,applyOrderModalOpen:!1,applyOrderStart:100,applyOrderStep:1,applyOrderAsc:!1,delModalEl:null,delModalOpen:!1,delModalBusy:!1,delModalBooks:[],selectedBook:``,bookData:null,loadingBook:!1,savingSelfBook:``,entryQuery:``,entryFilter:`all`,posFilter:`all`,collapsedGroups:new Set,selectedUid:null,contentExpanded:!1,tokenCalcSeq:0,tokenCalcTimer:0,saveStatus:`saved`,saveTimer:0,entrySelectMode:!1,selectedEntryUids:new Set,lastSelectedEntryUid:null,entryBatchPosOpen:!1,entryDragCleanup:null,suppressEntryClickUntil:0,entryMeasureRaf:0,entryMeasuredContentH:0,entryListKeyCleanup:null,editorResizeObserver:null,bookSearchTimer:0,entrySearchTimer:0,unsubSyncStore:null,unsubPrefs:null,escHandler:null,winDragEndHandler:null,onOpenLegacy:null,onClose:null,onOpenBatchImport:null,onOpenCharDetail:null};function k(...e){console.log(`%c[BetterTavern UI / 世界书]`,`color:#4f8cff`,...e)}function A(e,t){try{globalThis.toastr?.[e]?.(t)}catch{}}function ot(e){let t=document.createElement(`div`);return t.className=`st-drag-ghost`,t.textContent=e,document.body.appendChild(t),window.setTimeout(()=>t.remove(),0),t}function st(e,{selector:t,ignoreSelector:n=`button, input, a, label, select`,onTrigger:r}){let i=0,a=null,o=0,s=0,c=null,l=0,u=()=>{i&&(window.clearTimeout(i),i=0),a=null,c=null};e.addEventListener(`pointerdown`,e=>{if(e.pointerType===`mouse`&&e.button!==0||n&&e.target.closest(n))return;let d=e.target.closest(t);d&&(u(),a=e.pointerId,o=e.clientX,s=e.clientY,c=d,i=window.setTimeout(()=>{let e=c;if(u(),e&&e.isConnected){l=Date.now();try{navigator.vibrate?.(16)}catch{}r(e)}},oe))}),e.addEventListener(`pointermove`,e=>{i&&e.pointerId===a&&Math.hypot(e.clientX-o,e.clientY-s)>se&&u()},{passive:!0}),e.addEventListener(`pointerup`,u),e.addEventListener(`pointercancel`,u),e.addEventListener(`dragstart`,u),e.addEventListener(`contextmenu`,e=>{Date.now()-l<700&&e.preventDefault()})}async function ct(e,t=`确定`){let n=g();return typeof n?.callGenericPopup==`function`&&n.POPUP_TYPE?!!await n.callGenericPopup(y(e),n.POPUP_TYPE.CONFIRM,``,{okButton:t,cancelButton:`取消`}):window.confirm(e)}async function lt(e,t=``,n=`确定`){let r=g();if(typeof r?.callGenericPopup==`function`&&r.POPUP_TYPE){let i=await r.callGenericPopup(y(e),r.POPUP_TYPE.INPUT,t,{okButton:n,cancelButton:`取消`});return typeof i==`string`?i.trim():``}return String(window.prompt(e,t)??``).trim()}function ut(e){let t=String(e?.comment??``).trim();if(t)return t;let n=Array.isArray(e?.key)?e.key.filter(Boolean):[];return n.length?n.join(` / `):`条目 #${e?.uid??0}`}function dt(e){let t=Number(e?.position??0);if(t===4)return`@D${j(e?.depth,4)}·${function(e){return et.find(t=>t.value===Number(e??0))?.short??`系统`}(e?.role)}`;if(t===7){let t=String(e?.outletName??``).trim();return t?`Outlet·${t.slice(0,12)}`:`Outlet`}return de.find(e=>e.value===t)?.short??`定义前`}function j(e,t){if(e==null||e===``)return t;let n=Number(e);return Number.isFinite(n)?n:t}function en(e){return j(e?.displayIndex,j(e?.uid,0))}function tn(e){let t=-1;for(let n of Object.values(e??{})){if(!n||typeof n!=`object`)continue;let e=en(n);e>t&&(t=e)}return t}function nn(e){return e?.constant?`constant`:e?.vectorized?`vectorized`:`normal`}function rn(e){let t=nn(e);return t===`constant`?{id:`constant`,lampClass:`is-blue`,label:`蓝灯 · 常驻`}:t===`vectorized`?{id:`vectorized`,lampClass:`is-purple`,label:`紫灯 · 向量化`}:{id:`normal`,lampClass:`is-green`,label:`绿灯 · 关键词`}}function M(e,t,n,r){if(!e?.originalData||!Array.isArray(e.originalData.entries))return;let i=(n,r)=>{if(typeof E?.setWIOriginalDataValue==`function`){E.setWIOriginalDataValue(e,t,n,r);return}let i=e.originalData.entries.find(e=>e&&e.uid==t);if(!i)return;let a=String(n).split(`.`),o=i;for(let e=0;e<a.length-1;e++)o[a[e]]&&typeof o[a[e]]==`object`||(o[a[e]]={}),o=o[a[e]];o[a[a.length-1]]=r};if(n===`disable`){i(`enabled`,!r);return}if(n===`position`){i(`position`,Number(r)===0?`before_char`:`after_char`),i(`extensions.position`,Number(r));return}let a={displayIndex:`extensions.display_index`,order:`insertion_order`,comment:`comment`,content:`content`,constant:`constant`,vectorized:`extensions.vectorized`,role:`extensions.role`,depth:`extensions.depth`,probability:`extensions.probability`,key:`keys`,keysecondary:`secondary_keys`,selective:`selective`,selectiveLogic:`selectiveLogic`,group:`extensions.group`,groupOverride:`extensions.group_override`,groupWeight:`extensions.group_weight`,outletName:`extensions.outlet_name`,sticky:`extensions.sticky`,cooldown:`extensions.cooldown`,delay:`extensions.delay`,scanDepth:`extensions.scan_depth`,caseSensitive:`extensions.case_sensitive`,matchWholeWords:`extensions.match_whole_words`,useGroupScoring:`extensions.use_group_scoring`,excludeRecursion:`extensions.exclude_recursion`,preventRecursion:`extensions.prevent_recursion`,delayUntilRecursion:`extensions.delay_until_recursion`,ignoreBudget:`extensions.ignore_budget`}[n]??E?.originalWIDataKeyMap?.[n];a&&i(a,r)}function an(e,t){if(!e?.originalData||!Array.isArray(e.originalData.entries))return;if(typeof E?.deleteWIOriginalDataValue==`function`){E.deleteWIOriginalDataValue(e,t);return}let n=e.originalData.entries.findIndex(e=>e&&e.uid==t);n>=0&&e.originalData.entries.splice(n,1)}function on(e,t,n){t&&(n===`constant`?(t.constant=!0,t.vectorized=!1):n===`vectorized`?(t.constant=!1,t.vectorized=!0):(t.constant=!1,t.vectorized=!1),M(e,t.uid,`constant`,t.constant),M(e,t.uid,`vectorized`,t.vectorized))}function sn(e){let t=Number(e?.position??0);return t===0?{key:`pos_0`,label:`角色定义前`,rank:10}:t===1?{key:`pos_1`,label:`角色定义后`,rank:20}:t===5?{key:`pos_5`,label:`示例消息前`,rank:30}:t===6?{key:`pos_6`,label:`示例消息后`,rank:35}:t===2?{key:`pos_2`,label:`作者注释前`,rank:40}:t===3?{key:`pos_3`,label:`作者注释后`,rank:45}:t===4?{key:`pos_4`,label:`@D 指定深度`,rank:500}:t===7?{key:`pos_7`,label:`Outlet 出口`,rank:900}:{key:`pos_${t}`,label:`位置 ${t}`,rank:950}}function cn(e,t){if(!t||t===`all`)return!0;let n=Number(e?.position??0);return t===`pos_0`?n===0:t===`pos_1`?n===1:t===`pos_4`?n===4:t===`pos_7`?n===7:t===`depth_0`?n===4&&j(e?.depth,4)===0:t===`an`?n===2||n===3:t!==`em`||n===5||n===6}function N(e,t=`priority`){let n=[...e],r=(e,t)=>j(t.order,100)-j(e.order,100),i=(e,t)=>j(e.order,100)-j(t.order,100),a=(e,t)=>j(e.uid,0)-j(t.uid,0),o=(e,t)=>r(e,t)||a(e,t),s=(e,t)=>c.compare(String(e.comment??``),String(t.comment??``)),l=(e,t)=>String(e.content??``).length-String(t.content??``).length,u=(e,t)=>j(e.depth,4)-j(t.depth,4),d=(e,t)=>j(e.probability,100)-j(t.probability,100),f=(e,t)=>en(e)-en(t),p=e=>e.disable?2:+!e.constant;switch(t){case`custom`:n.sort((e,t)=>f(e,t)||o(e,t));break;case`title_asc`:n.sort((e,t)=>s(e,t)||o(e,t));break;case`title_desc`:n.sort((e,t)=>-s(e,t)||o(e,t));break;case`length_asc`:n.sort((e,t)=>l(e,t)||o(e,t));break;case`length_desc`:n.sort((e,t)=>-l(e,t)||o(e,t));break;case`depth_asc`:n.sort((e,t)=>u(e,t)||o(e,t));break;case`depth_desc`:n.sort((e,t)=>-u(e,t)||o(e,t));break;case`order_asc`:n.sort((e,t)=>i(e,t)||a(e,t));break;case`order_desc`:n.sort((e,t)=>-i(e,t)||a(e,t));break;case`uid_asc`:n.sort(a);break;case`uid_desc`:n.sort((e,t)=>-a(e,t));break;case`prob_asc`:n.sort((e,t)=>d(e,t)||o(e,t));break;case`prob_desc`:n.sort((e,t)=>-d(e,t)||o(e,t));break;default:n.sort((e,t)=>p(e)-p(t)||o(e,t))}return n}function ln(e=l().wiSort,t=!!l().wiGroupByPos){let n=N(P(),e);if(!t)return n;let r=new Map;for(let e of n){let t=sn(e);r.has(t.key)||r.set(t.key,{...t,items:[]}),r.get(t.key).items.push(e)}let i=[...r.values()].sort((e,t)=>e.rank-t.rank),a=[];for(let e of i)for(let t of e.items)a.push(t);return a}function P(){let e=O.bookData?.entries;return!e||typeof e!=`object`?[]:Object.values(e)}var F=null;function un(){F=null}function I(){let e=g()?.characters??[],t=Array.isArray(E?.world_info?.charLore)?E.world_info.charLore:[];if(F&&F.charsRef===e&&F.charsLen===e.length&&F.charLoreRef===t&&F.charLoreLen===t.length)return F.map;let n=new Map,r=new Map,i=new Map;for(let e=0;e<t.length;e++){let n=t[e];n?.name&&Array.isArray(n.extraBooks)&&n.extraBooks.length>0&&i.set(n.name,n.extraBooks)}let a=(e,t,i)=>{if(!e)return;let a=n.get(e),o=r.get(e);a||(a=[],o=new Map,n.set(e,a),r.set(e,o));let s=o.get(t.idx);if(s)!i&&s.isAux&&(s.isAux=!1);else{let e={idx:t.idx,ch:t.ch,name:t.name,isAux:i};o.set(t.idx,e),a.push(e)}};for(let t=0;t<e.length;t++){let n=e[t];if(!n)continue;let r={idx:t,ch:n,name:n.name??`未命名`},o=n?.data?.extensions?.world||n?.extensions?.world;if(o&&a(o,r,!1),i.size>0){let e=String(n.avatar??``),t=e.replace(/\.[^.]+$/,``),o=t&&i.get(t)||e&&i.get(e);if(o)for(let e=0;e<o.length;e++)a(o[e],r,!0)}}return F={charsRef:e,charsLen:e.length,charLoreRef:t,charLoreLen:t.length,map:n},n}function dn(e=p()){let t=new Map;for(let n=0;n<e.length;n++){let r=e[n],i=Array.isArray(r?.books)?r.books:[];for(let e=0;e<i.length;e++){let n=i[e],a=t.get(n);a||(a=[],t.set(n,a)),a.push(r)}}return t}var er=null;function tr(){return!!l().wiExpandContentByDefault}function nr(e){let t=String(e??``);if(!t)return 0;let n=0,r=0;for(let e of t){let t=e.charCodeAt(0);t>127?n+=1:t>32&&(r+=1)}return n===0&&r===0?0:Math.max(1,Math.round(2/3*n+r*.28))}async function rr(){let e=g();if(typeof e?.getTokenCountAsync==`function`)return e.getTokenCountAsync;er||(er=t(()=>import(`/scripts/tokenizers.js`),[],import.meta.url).catch(()=>null));let n=await er;return typeof n?.getTokenCountAsync==`function`?n.getTokenCountAsync:null}function ir(){O.tokenCalcTimer&&(window.clearTimeout(O.tokenCalcTimer),O.tokenCalcTimer=0),O.tokenCalcSeq+=1}function ar(e,t,{immediate:n=!1}={}){ir();let r=String(t??``);if(e==null||!r.trim()||r.length>18e4)return;let i=O.tokenCalcSeq,a=O.selectedBook,o=async()=>{if(i===O.tokenCalcSeq&&O.selectedUid===e&&O.selectedBook===a)try{let t=await rr();if(!t)return;let n=await Promise.race([Promise.resolve().then(()=>t(r)),new Promise(e=>window.setTimeout(()=>e(null),3500))]);if(i!==O.tokenCalcSeq||O.selectedUid!==e||O.selectedBook!==a)return;let o=O.bookData?.entries?.[e];if(!o||String(o.content??``)!==r)return;if(typeof n==`number`&&Number.isFinite(n)&&n>=0){let e=Math.round(n),t=O.els?.editor?.querySelector(`.st-wi-content-stat`);t&&(t.textContent=`${r.length} 字 · ${e} Tokens`);let i=O.els?.editor?.querySelector(`.st-wi-expand-pill span`);i&&(i.textContent=`展开全文（共 ${r.length} 字 · ${e} Tokens）`)}}catch{}};n?o():O.tokenCalcTimer=window.setTimeout(()=>{O.tokenCalcTimer=0,o()},600)}function or(e,t=new Set(O.books)){return e?e.books.filter(e=>t.has(e)):[]}function sr(e,t=new Set(O.books)){let n=or(e,t),r=0;for(let e of n)O.globalActive.has(e)&&(r+=1);let i=n.length;return{existing:n,activeCount:r,total:i,status:i===0?`empty`:r===0?`off`:r===i?`all`:`partial`}}function cr({ignoreHideBound:e=!1,boundMap:t=I(),groups:n=p(),bookGroupsMap:r=null}={}){let i=new Set;for(let e of n)for(let t of e.books)i.add(t);let o=r||dn(n),s=O.hubFilter===`group`?a(O.hubGroupId):null;O.hubFilter===`group`&&!s&&(O.hubFilter=`all`,O.hubGroupId=null);let l=s?new Set(s.books):null,u=!e&&O.hideBound&&O.hubFilter!==`bound`,d=O.bookQuery.trim().toLowerCase(),f=[],m=0;for(let e=0;e<O.books.length;e++){let n=O.books[e];if(O.hubFilter===`active`&&!O.globalActive.has(n))continue;let r=t.get(n),a=!!(r&&r.length>0);if((O.hubFilter!==`bound`||a)&&!(O.hubFilter===`ungrouped`&&i.has(n))&&(!l||l.has(n))){if(d){let e=(o.get(n)??[]).map(e=>e.name),t=(r??[]).map(e=>e.name);if(![n,...e,...t].join(`
`).toLowerCase().includes(d))continue}u&&a?m+=1:f.push(n)}}let h=(e,t)=>c.compare(e,t);switch(O.bookSort){case`active`:f.sort((e,t)=>Number(O.globalActive.has(t))-Number(O.globalActive.has(e))||h(e,t));break;case`name_desc`:f.sort((e,t)=>c.compare(t,e));break;case`bound`:f.sort((e,n)=>(t.get(n)?.length??0)-(t.get(e)?.length??0)||Number(O.globalActive.has(n))-Number(O.globalActive.has(e))||h(e,n));break;default:f.sort(h)}return f.hiddenBoundCount=m,f}function L(){let e=P(),t=O.entryQuery.trim().toLowerCase();return N(e.filter(e=>!(O.entryFilter===`enabled`&&e.disable||O.entryFilter===`disabled`&&!e.disable||O.entryFilter===`constant`&&(e.disable||nn(e)!==`constant`)||O.entryFilter===`keyword`&&(e.disable||nn(e)!==`normal`)||O.entryFilter===`vectorized`&&(e.disable||nn(e)!==`vectorized`)||!cn(e,O.posFilter)||t&&![e.comment,...e.key??[],...e.keysecondary??[],e.content,e.group,e.outletName,String(e.uid??``)].filter(Boolean).join(`
`).toLowerCase().includes(t))),l().wiSort)}async function lr(){un();try{let e=await D();O.books=Array.isArray(e.world_names)?[...e.world_names]:[],O.globalActive=new Set(Array.isArray(e.selected_world_info)?e.selected_world_info:[])}catch{O.books=[...g()?.getWorldInfoNames?.()??[]],O.globalActive=new Set}let e=new Set(O.books);for(let t of[...O.selectedBooks])e.has(t)||O.selectedBooks.delete(t)}async function ur(){try{let e=await D(),t=document.getElementById(`world_info`);if(!(t instanceof HTMLSelectElement))return;let n=Array.isArray(e.world_names)?e.world_names:[],r=new Set(Array.isArray(e.selected_world_info)?e.selected_world_info:[]),i=[];for(let e of t.options){if(e.value===``)continue;let t=Number(e.value),a=(Number.isInteger(t)&&t>=0&&t<n.length?n[t]:null)??e.text,o=r.has(a);e.selected=o,o&&i.push(e.value)}typeof window.jQuery==`function`&&window.jQuery(t).val(i).trigger(`change.select2`)}catch{}}async function R(e,t,{silentToast:n=!1}={}){let r=new Set(O.books),i=[...new Set((e??[]).filter(e=>r.has(e)))];if(i.length===0)return 0;let a=i.filter(e=>O.globalActive.has(e)!==!!t);if(a.length===0)return n||A(`info`,t?`所选世界书均已处于全局开启状态`:`所选世界书均已关闭`),0;let o=new Set(O.globalActive);for(let e of a)t?o.add(e):o.delete(e);let s=null;try{s=await D()}catch{s=null}let c=document.getElementById(`world_info`),l=!1,u=document.getElementById(`WorldInfo`),d=u?.dataset?.ttRuntimeSlotId||`panel:WorldInfo`,f=globalThis.__TAURITAVERN_PANEL_RUNTIME__;if(!(c instanceof HTMLSelectElement)&&f&&d)try{f.setVisible?.(d,!0),f.reconcile?.(),c=document.getElementById(`world_info`),l=!0}catch{}let p=[];if(c instanceof HTMLSelectElement){let e=Array.isArray(s?.world_names)?s.world_names:O.books,t=[...c.options].filter(e=>e.value!==``).length,n=new Set([...c.options].filter(e=>e.value!==``).map(t=>{let n=Number(t.value);return Number.isInteger(n)&&n>=0&&n<e.length?e[n]:t.text}));if(t===0||a.some(e=>!n.has(e)))try{await s?.updateWorldInfoList?.(),e=Array.isArray(s?.world_names)?s.world_names:O.books}catch{}p=[];for(let t of c.options){if(t.value===``)continue;let n=Number(t.value),r=(Number.isInteger(n)&&n>=0&&n<e.length?e[n]:null)??t.text,i=o.has(r);t.selected=i,i&&p.push(t.value)}typeof window.jQuery==`function`?window.jQuery(c).val(p).trigger(`change`):c.dispatchEvent(new Event(`change`,{bubbles:!0}))}try{let e=Array.isArray(s?.selected_world_info)?s.selected_world_info:null;!(e!==null&&e.length===o.size&&e.every(e=>o.has(e)))&&typeof s?.updateWorldInfoSettings==`function`&&(s.updateWorldInfoSettings({},[...o]),c instanceof HTMLSelectElement&&typeof window.jQuery==`function`&&window.jQuery(c).val(p).trigger(`change.select2`)),O.globalActive=Array.isArray(s?.selected_world_info)?new Set(s.selected_world_info):o}catch{O.globalActive=o}if(l&&f&&d&&!u?.classList.contains(`openDrawer`))try{f.setVisible?.(d,!1)}catch{}return t&&O.globalActive.size>0&&(O.lastClosedGlobalBooks=[]),$(),a.length}async function dr(e){let t=!O.globalActive.has(e);await R([e],t,{silentToast:!0})}async function ei(e,t=null){let n=a(e);if(!n)return;let r=sr(n);if(r.total===0){A(`info`,`分组「${n.name}」里还没有世界书`);return}let i=t===null?r.status!==`all`:!!t,o=await R(r.existing,i,{silentToast:!0});o>0?A(`success`,i?`已开启分组「${n.name}」（新开启 ${o} 本，共 ${r.total} 本）`:`已关闭分组「${n.name}」（关闭 ${o} 本）`):A(`info`,i?`分组「${n.name}」已全部开启`:`分组「${n.name}」已全部关闭`)}async function ti(){let e=[...O.globalActive].filter(e=>O.books.includes(e));e.length!==0&&(O.lastClosedGlobalBooks=[...e],await R(e,!1,{silentToast:!0}),A(`info`,`已关闭全部 ${e.length} 本全局世界书（可点击「撤销关闭」恢复）`),il())}async function ni(){let e=[...O.lastClosedGlobalBooks];e.length!==0&&(O.lastClosedGlobalBooks=[],A(`success`,`已恢复 ${await R(e,!0,{silentToast:!0})} 本全局世界书`))}function z(){let e=O.els?.studio;if(!e)return;e.dataset.layer=O.layer,e.dataset.mobEdPane=O.mobEdPane;for(let e of O.els.edMobTabs??[])e.classList.toggle(`is-active`,e.dataset.edMobPane===O.mobEdPane);let t=O.els?.edMobBack;if(t){let e=O.mobEdPane===`editor`;t.dataset.act=e?`back-entries`:`back-hub`,t.title=e?`返回世界书条目总览`:`返回世界书书库`,t.classList.toggle(`is-to-entries`,e),t.innerHTML=e?`<i class="fa-solid fa-arrow-left"></i><span>条目总览</span>`:`<i class="fa-solid fa-arrow-left"></i><span>书库</span>`}O.layer===`editor`&&O.mobEdPane===`editor`&&requestAnimationFrame(()=>tl())}function ri(e){O.mobEdPane=e===`editor`?`editor`:`entries`,z()}function B(e){O.els?.studio?.classList.toggle(`is-gside-open`,!!e)}async function ii(){ir(),dl(),G(),K(),H(),dc(),O.saveTimer&&await V(),os(!1),O.layer=`hub`,B(!1),z(),Y()}async function ai(e){if(e){ir(),dl(),G(),K(),H(),dc(),O.saveTimer&&await V(),O.layer=`editor`,O.mobEdPane=`entries`,B(!1),os(!1),O.selectedBook=e,O.bookData=null,O.selectedUid=null,O.contentExpanded=tr(),O.entryQuery=``,O.entryFilter=`all`,O.posFilter=`all`,O.saveStatus=`saved`,O.els?.entrySearch&&(O.els.entrySearch.value=``),O.els?.posSelect&&(O.els.posSelect.value=`all`),z(),X(),O.loadingBook=!0,Z({resetScroll:!0}),Q();try{let e=await(await D()).loadWorldInfo(O.selectedBook);O.bookData=e?structuredClone(e):{entries:{}},O.bookData.entries&&typeof O.bookData.entries==`object`||(O.bookData.entries={}),O.selectedUid=N(P(),l().wiSort)[0]?.uid??null}catch(e){k(`加载世界书失败:`,O.selectedBook,e),O.bookData={entries:{}}}finally{O.loadingBook=!1,X(),Z({resetScroll:!0}),Q()}}}function oi(){O.saveStatus=`dirty`,ci(),O.saveTimer&&window.clearTimeout(O.saveTimer),O.saveTimer=window.setTimeout(()=>{O.saveTimer=0,V()},550)}async function V(){if(O.saveTimer&&(window.clearTimeout(O.saveTimer),O.saveTimer=0),!O.selectedBook||!O.bookData)return;let e=O.selectedBook;O.saveStatus=`saving`,O.savingSelfBook=e,ci();try{let t=await D();await t.saveWorldInfo(e,structuredClone(O.bookData),!0);try{t.reloadEditor?.(e,!1)}catch{}O.saveStatus=`saved`}catch(e){k(`保存世界书失败:`,e),O.saveStatus=`error`}finally{O.savingSelfBook===e&&(O.savingSelfBook=``)}ci()}function si(e,t){O.els&&O.layer===`editor`&&e&&e===O.selectedBook&&O.savingSelfBook!==e&&(O.saveTimer||O.saveStatus===`dirty`||O.saveStatus===`saving`||t&&typeof t==`object`&&t.entries&&(O.bookData=structuredClone(t),O.selectedUid!==null&&!O.bookData.entries[O.selectedUid]&&(O.selectedUid=N(P(),l().wiSort)[0]?.uid??null),X(),Z(),Q(),O.applyOrderModalOpen&&cc()))}function ci(){let e=O.els?.editor?.querySelector(`.st-wi-save-status`);e&&(e.textContent=O.saveStatus===`saving`?`保存中…`:O.saveStatus===`dirty`?`未保存`:O.saveStatus===`error`?`保存失败`:`已保存`,e.dataset.state=O.saveStatus)}async function li(){let e=await lt(`输入新世界书名称：`,``,`创建`);if(e)try{let t=await D();await t.createNewWorldInfo(e,{interactive:!1})!==!1&&(await t.updateWorldInfoList?.(),await lr(),O.hubFilter===`group`&&O.hubGroupId&&u(O.hubGroupId,[e]),A(`success`,`已创建世界书「${e}」`),await ai(e))}catch(e){k(`新建世界书失败:`,e),A(`error`,`新建世界书失败：${e.message}`)}}async function ui(e){let t=[...new Set((e??[]).filter(Boolean))];if(t.length!==0)try{let e=await D(),n=0;for(let r of t){let i=r===O.selectedBook&&O.bookData?O.bookData:await e.loadWorldInfo(r);if(!i)continue;let a=new Blob([JSON.stringify(i,null,2)],{type:`application/json`}),o=URL.createObjectURL(a),s=document.createElement(`a`);s.href=o,s.download=`${r}.json`,s.click(),window.setTimeout(()=>URL.revokeObjectURL(o),1200),n+=1,t.length>1&&await new Promise(e=>window.setTimeout(e,140))}n>0&&A(`success`,n===1?`已导出「${t[0]}.json」`:`已导出 ${n} 本世界书`)}catch(e){A(`error`,`导出世界书失败：${e.message}`)}}function di(e){let t=[...new Set((e??[]).filter(e=>O.books.includes(e)))];t.length!==0&&(O.delModalBusy||(O.delModalEl||ta(),O.delModalBooks=t,O.delModalOpen=!0,O.delModalEl.classList.add(`is-open`),O.delModalEl.setAttribute(`aria-hidden`,`false`),ea()))}function ea(){let e=O.delModalEl;if(!e||!O.delModalOpen)return;let t=O.delModalBooks,n=I(),r=t.filter(e=>(n.get(e)?.length??0)>0),i=t.slice(0,8),a=Math.max(0,t.length-i.length),o=t.length===1?`删除世界书「${y(t[0])}」？`:`确认删除 ${t.length} 本世界书？`,s=r.slice(0,3).join(`、`);e.innerHTML=`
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
        </div>`}function H(){O.delModalEl&&!O.delModalBusy&&(O.delModalOpen=!1,O.delModalBooks=[],O.delModalEl.classList.remove(`is-open`),O.delModalEl.setAttribute(`aria-hidden`,`true`))}function ta(){document.getElementById(ie)?.remove();let e=document.createElement(`div`);e.id=ie,e.className=`st-shell-root`,e.setAttribute(`aria-hidden`,`true`),document.body.appendChild(e),O.delModalEl=e,e.addEventListener(`click`,t=>{if(t.target===e)return H();let n=t.target.closest(`[data-wid]`)?.dataset.wid;if(n===`cancel`)return H();if(n===`confirm`)return void oa()})}var na=null;async function ra(e,n){let r=await(ee()?(na||(na=t(()=>import(`/scripts/world-info-persistence.js`),[],import.meta.url).catch(()=>null)),na):Promise.resolve(null));if(typeof r?.deleteWorldInfoDocument==`function`){let t=await r.deleteWorldInfoDocument(e);return t&&n.worldInfoCache?.delete?.(e),t===!0}let i=g(),a=typeof i?.getRequestHeaders==`function`?i.getRequestHeaders():{"Content-Type":`application/json`};return(await fetch(`/api/worldinfo/delete`,{method:`POST`,headers:a,body:JSON.stringify({name:e})})).ok?(n.worldInfoCache?.delete?.(e),!0):!1}async function ia(e,n){let r=new Set(n),i=Array.isArray(e.selected_world_info)?[...e.selected_world_info]:[],a=i.filter(e=>!r.has(e));a.length!==i.length&&typeof e.updateWorldInfoSettings==`function`&&e.updateWorldInfoSettings({},a),await e.updateWorldInfoList?.(),await lr();let o=globalThis.jQuery;if(typeof o==`function`){try{o(`#world_editor_select`).trigger(`change`)}catch(e){k(`刷新世界书编辑器选择失败:`,e)}try{if(r.has(String(o(`#character_world`).val()??``))){o(`#character_world`).val(``).trigger(`change`),e.setWorldInfoButtonClass?.(void 0,!1);let n=await t(()=>import(`/script.js`),[],import.meta.url);n.menu_type!==`create`&&n.saveCharacterDebounced?.()}}catch(e){k(`清理已删世界书的角色绑定失败:`,e)}}try{let e=g(),t=e?.powerUserSettings;if(t){let n=!1;r.has(String(t.persona_description_lorebook??``))&&(t.persona_description_lorebook=``,n=!0,typeof o==`function`&&o(`#persona_lore_button`).toggleClass(`world_set`,!1));let i=t.persona_descriptions;if(i&&typeof i==`object`)for(let e of Object.values(i))e&&r.has(String(e.lorebook??``))&&(e.lorebook=``,n=!0);n&&e.saveSettingsDebounced?.()}}catch(e){k(`清理已删世界书的 Persona 绑定失败:`,e)}s(n)}async function aa(e,{onProgress:t}={}){let n=[...new Set((e??[]).filter(Boolean))];if(n.length===0)return{deleted:[],failed:[],syncError:null};let r=await D(),i=[],a=[];for(let e=0;e<n.length;e++){let o=n[e];t?.(e,n.length,o);try{await ra(o,r)?i.push(o):(a.push(o),k(`删除世界书失败:`,o))}catch(e){a.push(o),k(`删除世界书失败:`,o,e)}}let o=null;if(i.length>0)try{await ia(r,i)}catch(e){o=e,k(`批量删除世界书后同步失败:`,e)}return{deleted:i,failed:a,syncError:o}}async function oa(){let e=O.delModalEl;if(!e||O.delModalBusy)return;let t=[...O.delModalBooks];if(t.length===0)return H();O.delModalBusy=!0;let n=e.querySelector(`[data-wid="confirm"]`),r=e.querySelector(`[data-wid="cancel"]`),i=e.querySelector(`.st-bd-progress`);n&&(n.disabled=!0),r&&(r.disabled=!0);let a=[],o=[],s=``;try{let e=await aa(t,{onProgress:(e,t)=>{i&&(i.textContent=`正在删除世界书 ${e+1} / ${t}…`)}});a.push(...e.deleted),o.push(...e.failed);for(let t of e.deleted)O.selectedBooks.delete(t);e.syncError&&(s=e.syncError.message||String(e.syncError))}catch(e){s=e?.message||String(e),k(`批量删除世界书异常:`,e)}finally{O.delModalBusy=!1,H()}if(s)A(`error`,`批量删除世界书失败：${s}`);else if(a.length>0||o.length>0){let e=[];a.length>0&&e.push(a.length===1?`已删除世界书「${a[0]}」`:`已批量删除 ${a.length} 本世界书`),o.length>0&&e.push(`${o.length} 本删除失败`),A(o.length>0?`warning`:`success`,e.join(` · `))}a.length>0&&O.layer===`editor`&&a.includes(O.selectedBook)?(O.selectedBook=``,O.bookData=null,await ii()):(O.selectedBooks.size===0&&(O.bookSelectMode=!1),(a.length>0||o.length>0)&&$())}async function sa({attachBooks:e=[]}={}){let t=[...new Set((e??[]).filter(Boolean))],n=await lt(t.length>1?`为选中的 ${t.length} 本世界书新建分组并加入：`:t.length===1?`为「${t[0]}」新建分组并加入：`:`输入新世界书分组名称：`,``,t.length>0?`创建并加入`:`创建分组`);if(!n)return;let i=r(n,{books:t});i?.group&&(A(`success`,t.length>0?`已将 ${t.length} 本世界书加入分组「${i.group.name}」`:i.created?`已创建世界书分组「${i.group.name}」`:`分组「${i.group.name}」已存在`),O.hubFilter=`group`,O.hubGroupId=i.group.id,B(!1),Y(),t.length===0&&i.created&&O.books.length>0&&ls(i.group.id))}async function ca(e){let t=a(e);if(!t)return;if(f(t)){A(`info`,`自动备份分组不可重命名`);return}let n=await lt(`重命名分组「${t.name}」：`,t.name,`保存`);if(!n||n===t.name)return;let r=w(e,n);r.ok?(A(`success`,`分组已重命名为「${n}」`),$()):r.reason===`duplicate`&&A(`warning`,`已存在同名分组「${n}」`)}async function la(e){let t=[...new Set((e??[]).filter(Boolean))];if(t.length===0)return;let n=p().filter(e=>t.includes(e.id)),r=n.filter(e=>!f(e));if(r.length===0){n.length>0&&A(`info`,`自动备份分组不可删除`);return}if(!await ct(r.length===1?`确定删除分组「${r[0].name}」吗？
仅移除分组分类，不会删除其中的任何世界书。`:`确定批量删除选中的 ${r.length} 个分组吗？
仅移除分组分类，不会删除其中的任何世界书。`,`删除分组`))return;let i=o(t);for(let e of t)O.selectedGroupIds.delete(e);O.hubFilter===`group`&&t.includes(O.hubGroupId)&&(O.hubFilter=`all`,O.hubGroupId=null),O.selectedGroupIds.size===0&&(O.groupSelectMode=!1),i>0&&A(`success`,i===1?`已删除分组「${r[0].name}」`:`已批量删除 ${i} 个分组`),$()}async function ua(){let e=O.selectedBook;if(!e||!O.bookData)return;O.saveTimer&&await V();let t=await lt(`重命名世界书「${e}」：`,e,`重命名`);if(t&&t!==e){if(t.toLowerCase()===e.toLowerCase())A(`warning`,`新名称与原名称仅大小写不同，请换一个名称`);else if(O.books.includes(t))A(`warning`,`已存在同名世界书「${t}」`);else try{let n=await D(),r=g(),i=O.globalActive.has(e),a=structuredClone(O.bookData);await n.saveWorldInfo(t,a,!0),await n.deleteWorldInfo(e),await n.updateWorldInfoList?.(),await lr(),h(e,t);let o=!1,s=n.world_info?.charLore;if(Array.isArray(s))for(let n of s)Array.isArray(n?.extraBooks)&&n.extraBooks.includes(e)&&(n.extraBooks=[...new Set(n.extraBooks.map(n=>n===e?t:n))],o=!0);r?.powerUserSettings?.persona_description_lorebook===e&&(r.powerUserSettings.persona_description_lorebook=t,o=!0);let c=r?.powerUserSettings?.persona_descriptions;if(c&&typeof c==`object`)for(let n of Object.values(c))n&&n.lorebook===e&&(n.lorebook=t,o=!0);o&&r?.saveSettingsDebounced?.(),r?.chatMetadata?.world_info===e&&(r.chatMetadata.world_info=t,await r.saveMetadata?.()),i&&await R([t],!0,{silentToast:!0});let l=(r?.characters??[]).filter(t=>t?.data?.extensions?.world===e&&t?.avatar);if(l.length>0&&await ct(`世界书已重命名为「${t}」。
有 ${l.length} 张角色卡将原书作为主世界书绑定，是否同步更新这些角色卡的主世界书绑定？`,`同步更新绑定`)){let e=typeof r?.getRequestHeaders==`function`?r.getRequestHeaders():{"Content-Type":`application/json`},n=0;for(let r of l)try{(await fetch(`/api/characters/merge-attributes`,{method:`POST`,headers:e,body:JSON.stringify({avatar:r.avatar,data:{extensions:{world:t}}})})).ok&&(r.data?.extensions&&(r.data.extensions.world=t),n+=1)}catch(e){k(`更新角色主世界书绑定失败:`,r.name,e)}n>0&&(un(),A(`success`,`已同步更新 ${n} 张角色卡的主世界书绑定`))}O.selectedBook=t,un(),X(),Z(),A(`success`,`已重命名为「${t}」`)}catch(e){k(`重命名世界书失败:`,e),A(`error`,`重命名失败：${e.message}`)}}}async function da(){let e=O.selectedBook;if(!e||!O.bookData)return;O.saveTimer&&await V();let t=`${e} (副本)`;try{let n=await D();typeof n.getFreeWorldName==`function`&&(t=n.getFreeWorldName(e))}catch{}let n=await lt(`复制世界书「${e}」为新文件：`,t,`创建副本`);if(n){if(O.books.includes(n))A(`warning`,`已存在同名世界书「${n}」`);else try{let e=await D();await e.saveWorldInfo(n,structuredClone(O.bookData),!0),await e.updateWorldInfoList?.(),await lr(),A(`success`,`已复制世界书「${n}」`),await ai(n)}catch(e){k(`复制世界书失败:`,e),A(`error`,`复制世界书失败：${e.message}`)}}}async function eo(){let e=O.selectedBook;if(!e)return;O.saveTimer&&await V();let t=O.selectedUid,n=O.els?.entryList?.scrollTop??0;O.loadingBook=!0,Z();try{let n=await D();n.worldInfoCache?.delete?.(e);let r=await n.loadWorldInfo(e);O.bookData=r?structuredClone(r):{entries:{}},O.bookData.entries&&typeof O.bookData.entries==`object`||(O.bookData.entries={}),O.selectedUid=t!==null&&O.bookData.entries[t]?t:N(P(),l().wiSort)[0]?.uid??null,A(`info`,`已重新加载当前世界书`)}catch(e){k(`刷新世界书失败:`,e),A(`error`,`刷新失败：${e.message}`)}finally{if(O.loadingBook=!1,X(),Z(),O.els?.entryList&&n>0){let e=Math.max(0,O.els.entryList.scrollHeight-O.els.entryList.clientHeight);O.els.entryList.scrollTop=Math.min(n,e)}Q()}}async function to(){if(!O.selectedBook||!O.bookData?.entries)return;let e=0;for(let t of Object.values(O.bookData.entries)){if(!t||typeof t!=`object`)continue;let n=String(t.comment??``).trim().length>0,r=Array.isArray(t.key)?t.key.filter(Boolean):[];!n&&r.length>0&&(t.comment=r.join(`, `).slice(0,ae),M(O.bookData,t.uid,`comment`,t.comment),e+=1)}e===0?A(`info`,`所有含主关键词的条目均已有标题，无需补全`):(Z(),Q(),await V(),A(`success`,`已用主关键词补全 ${e} 个条目的标题`))}async function no(e,t,n=`before`){if(!O.selectedBook||!O.bookData?.entries)return;let r=new Set((e??[]).map(Number).filter(e=>Number.isFinite(e)&&!!O.bookData.entries[e])),i=Number(t);if(r.size===0||!Number.isFinite(i)||r.has(i))return;let a=l(),o=a.wiSort||`priority`,s=ln(o,!!a.wiGroupByPos),c=s.filter(e=>r.has(Number(e.uid))),u=s.filter(e=>!r.has(Number(e.uid))),d=u.findIndex(e=>Number(e.uid)===i);if(c.length===0||d<0)return;let f=n===`after`?d+1:d;u.splice(f,0,...c),u.forEach((e,t)=>{e.displayIndex=t,M(O.bookData,e.uid,`displayIndex`,t)});let p=o!==`custom`;p&&v(`wiSort`,`custom`),Z(),await V(),p&&A(`info`,`已切换为「自定义（拖拽）」排序并保存顺序`)}async function ro(){if(!O.selectedBook||!O.bookData)return;let e=await D(),t=tn(O.bookData.entries)+1,n=e.createWorldInfoEntry(O.selectedBook,O.bookData);n&&(n.comment=`新条目`,n.displayIndex=t,M(O.bookData,n.uid,`comment`,n.comment),M(O.bookData,n.uid,`displayIndex`,n.displayIndex),O.selectedUid=n.uid,O.contentExpanded=!0,X(),Z(),Q(),O.mobEdPane=`editor`,z(),ru(n.uid),await V(),O.els?.editor?.querySelector(`.st-wi-title-in`)?.focus())}async function io(){if(!O.selectedBook||!O.bookData||O.selectedUid===null)return;let e=await D(),t=tn(O.bookData.entries)+1,n=e.duplicateWorldInfoEntry(O.bookData,O.selectedUid);n&&(n.displayIndex=t,M(O.bookData,n.uid,`displayIndex`,n.displayIndex),O.selectedUid=n.uid,O.contentExpanded=tr(),X(),Z(),Q(),ru(n.uid),await V())}async function ao(){if(!O.selectedBook||!O.bookData||O.selectedUid===null)return;let e=O.bookData.entries?.[O.selectedUid];if(!await ct(`确定删除条目「${e?ut(e):`#${O.selectedUid}`}」？`,`删除条目`))return;let t=O.selectedUid;await(await D()).deleteWorldInfoEntry(O.bookData,t,{silent:!0}),an(O.bookData,t),O.selectedEntryUids.delete(t),O.selectedUid=N(P(),l().wiSort)[0]?.uid??null,O.contentExpanded=tr(),X(),Z(),Q(),await V()}async function oo(e){if(!O.bookData?.entries)return;let t=[...O.selectedEntryUids];if(t.length===0)return;let n=0;for(let r of t){let t=O.bookData.entries[r];t&&(e===`enable`?(t.disable=!1,M(O.bookData,t.uid,`disable`,!1)):e===`disable`?(t.disable=!0,M(O.bookData,t.uid,`disable`,!0)):e===`constant`?(t.disable=!1,M(O.bookData,t.uid,`disable`,!1),on(O.bookData,t,`constant`)):e===`keyword`?(t.disable=!1,M(O.bookData,t.uid,`disable`,!1),on(O.bookData,t,`normal`)):e===`vectorized`&&(t.disable=!1,M(O.bookData,t.uid,`disable`,!1),on(O.bookData,t,`vectorized`)),n+=1)}n>0&&(Z(),Q(),await V(),A(`success`,`已将 ${n} 个条目${{enable:`开启`,disable:`关闭`,constant:`设为蓝灯常驻`,keyword:`设为绿灯关键词`,vectorized:`设为紫灯向量化`}[e]||`更新`}`))}async function so({position:e,depth:t,role:n,order:r}){if(!O.bookData?.entries)return;let i=[...O.selectedEntryUids];if(i.length===0)return;let a=0;for(let o of i){let i=O.bookData.entries[o];i&&(e!==null&&(i.position=e,M(O.bookData,i.uid,`position`,e),e!==4&&(i.role=null,M(O.bookData,i.uid,`role`,null))),i.position===4&&(t!==null&&(i.depth=t,M(O.bookData,i.uid,`depth`,t)),n!==null&&(i.role=n,M(O.bookData,i.uid,`role`,n))),r!==null&&(i.order=r,M(O.bookData,i.uid,`order`,r)),a+=1)}a>0&&(O.entryBatchPosOpen=!1,Z(),Q(),await V(),A(`success`,`已更新 ${a} 个条目的注入位置与参数`))}async function co(){if(!O.bookData?.entries)return;let e=[...O.selectedEntryUids];if(e.length===0)return;let t=await D(),n=tn(O.bookData.entries)+1,r=0;for(let i of e){if(!O.bookData.entries[i])continue;let e=t.duplicateWorldInfoEntry(O.bookData,i);e&&(e.displayIndex=n++,M(O.bookData,e.uid,`displayIndex`,e.displayIndex),r+=1)}r>0&&(X(),Z(),await V(),A(`success`,`已复制 ${r} 个条目`))}async function lo(){if(!O.bookData?.entries)return;let e=[...O.selectedEntryUids].filter(e=>!!O.bookData.entries[e]);if(e.length===0||!await ct(`确定删除选中的 ${e.length} 个条目吗？此操作不可撤销。`,`删除 ${e.length} 条`))return;let t=await D();for(let n of e)await t.deleteWorldInfoEntry(O.bookData,n,{silent:!0}),an(O.bookData,n),O.selectedEntryUids.delete(n);O.selectedUid!==null&&!O.bookData.entries[O.selectedUid]&&(O.selectedUid=N(P(),l().wiSort)[0]?.uid??null,O.contentExpanded=tr()),O.selectedEntryUids.size===0&&(O.entrySelectMode=!1),X(),Z(),Q(),await V(),A(`success`,`已删除 ${e.length} 个条目`)}function uo(e=null){O.bookSelectMode=!0,e&&(O.selectedBooks.add(e),O.lastSelectedBook=e),J()}function es(){(O.bookSelectMode||O.selectedBooks.size!==0)&&(O.bookSelectMode=!1,O.selectedBooks.clear(),O.lastSelectedBook=null,J())}function ts(e,{shiftKey:t=!1}={}){if(e){if(O.bookSelectMode||(O.bookSelectMode=!0),t&&O.lastSelectedBook&&O.lastSelectedBook!==e){let t=cr(),n=t.indexOf(O.lastSelectedBook),r=t.indexOf(e);if(n>=0&&r>=0){let[i,a]=n<r?[n,r]:[r,n],o=!O.selectedBooks.has(e);for(let e=i;e<=a;e++)o?O.selectedBooks.add(t[e]):O.selectedBooks.delete(t[e]);O.lastSelectedBook=e,J();return}}O.selectedBooks.has(e)?O.selectedBooks.delete(e):O.selectedBooks.add(e),O.lastSelectedBook=e,J()}}function ns(e=null){O.groupSelectMode=!0,O.groupBatchColorOpen=!1,e&&(O.selectedGroupIds.add(e),O.lastSelectedGroupId=e),q()}function rs(){(O.groupSelectMode||O.selectedGroupIds.size!==0)&&(O.groupSelectMode=!1,O.selectedGroupIds.clear(),O.lastSelectedGroupId=null,O.groupBatchColorOpen=!1,q())}function is(e,{shiftKey:t=!1}={}){if(e){if(O.groupSelectMode||(O.groupSelectMode=!0),t&&O.lastSelectedGroupId&&O.lastSelectedGroupId!==e){let t=p(),n=t.findIndex(e=>e.id===O.lastSelectedGroupId),r=t.findIndex(t=>t.id===e);if(n>=0&&r>=0){let[i,a]=n<r?[n,r]:[r,n],o=!O.selectedGroupIds.has(e);for(let e=i;e<=a;e++)o?O.selectedGroupIds.add(t[e].id):O.selectedGroupIds.delete(t[e].id);O.lastSelectedGroupId=e,q();return}}O.selectedGroupIds.has(e)?O.selectedGroupIds.delete(e):O.selectedGroupIds.add(e),O.lastSelectedGroupId=e,q()}}function as(e=null){O.entrySelectMode=!0,O.entryBatchPosOpen=!1,e!=null&&(O.selectedEntryUids.add(Number(e)),O.lastSelectedEntryUid=Number(e)),au()}function os(e=!0){(O.entrySelectMode||O.selectedEntryUids.size!==0)&&(O.entrySelectMode=!1,O.selectedEntryUids.clear(),O.lastSelectedEntryUid=null,O.entryBatchPosOpen=!1,e&&au())}function ss(e,{shiftKey:t=!1}={}){let n=Number(e);if(Number.isFinite(n)){if(O.entrySelectMode||(O.entrySelectMode=!0),t&&O.lastSelectedEntryUid!==null&&O.lastSelectedEntryUid!==n){let e=L(),t=e.findIndex(e=>Number(e.uid)===O.lastSelectedEntryUid),r=e.findIndex(e=>Number(e.uid)===n);if(t>=0&&r>=0){let[i,a]=t<r?[t,r]:[r,t],o=!O.selectedEntryUids.has(n);for(let t=i;t<=a;t++){let n=Number(e[t].uid);o?O.selectedEntryUids.add(n):O.selectedEntryUids.delete(n)}O.lastSelectedEntryUid=n,au();return}}O.selectedEntryUids.has(n)?O.selectedEntryUids.delete(n):O.selectedEntryUids.add(n),O.lastSelectedEntryUid=n,au()}}function cs(e){let t=[...new Set((e??[]).filter(e=>O.books.includes(e)))];if(t.length===0)return;O.groupModalEl||ec(),O.groupModalOpen=!0,O.groupModalMode=`assign-groups`,O.groupModalBooks=t,O.groupModalTargetGroupId=null,O.groupModalPickSet.clear(),O.groupModalQuery=``,O.groupModalChanges.clear();let n=O.groupModalEl.querySelector(`.st-wigm-search`);n&&(n.value=``),O.groupModalEl.classList.add(`is-open`),O.groupModalEl.setAttribute(`aria-hidden`,`false`),W()}function ls(e){let t=a(e);if(!t)return;O.groupModalEl||ec(),O.groupModalOpen=!0,O.groupModalMode=`pick-books`,O.groupModalBooks=[],O.groupModalTargetGroupId=t.id,O.groupModalPickSet=new Set(or(t)),O.groupModalPickHideBound=!!O.hideBound,O.groupModalQuery=``,O.groupModalChanges.clear();let n=O.groupModalEl.querySelector(`.st-wigm-search`);n&&(n.value=``),O.groupModalEl.classList.add(`is-open`),O.groupModalEl.setAttribute(`aria-hidden`,`false`),W()}function U(){O.groupModalEl&&(O.groupModalOpen=!1,O.groupModalBooks=[],O.groupModalTargetGroupId=null,O.groupModalPickSet.clear(),O.groupModalChanges.clear(),O.groupModalEl.classList.remove(`is-open`),O.groupModalEl.setAttribute(`aria-hidden`,`true`))}function us(e,t){let n=0;for(let r of t)e.books.includes(r)&&(n+=1);return n===0?{state:`none`,count:n}:n===t.length?{state:`all`,count:n}:{state:`partial`,count:n}}function ds(){let e=I(),t=O.groupModalQuery.trim().toLowerCase();return O.books.filter(n=>!(O.groupModalPickHideBound&&!O.groupModalPickSet.has(n)&&(e.get(n)?.length??0)>0||t&&![n,...(e.get(n)??[]).map(e=>e.name)].join(`
`).toLowerCase().includes(t))).sort((e,t)=>Number(O.groupModalPickSet.has(t))-Number(O.groupModalPickSet.has(e))||Number(O.globalActive.has(t))-Number(O.globalActive.has(e))||c.compare(e,t))}function W(){let e=O.groupModalEl;if(!e||!O.groupModalOpen)return;let t=O.groupModalMode===`pick-books`;e.dataset.mode=O.groupModalMode;let n=e.querySelector(`.st-wigm-title`),r=e.querySelector(`.st-wigm-sub`),i=e.querySelector(`.st-wigm-create-row`),o=e.querySelector(`.st-wigm-pick-bar`),s=e.querySelector(`.st-wigm-search`),c=e.querySelector(`[data-wigm="apply"]`),l=e.querySelector(`.st-wigm-list`);if(!l)return;if(i&&(i.hidden=t),o&&(o.hidden=!t),t){let e=a(O.groupModalTargetGroupId);if(!e){U();return}let t=I(),i=ds(),u=i.length>0&&i.every(e=>O.groupModalPickSet.has(e)),d=O.books.filter(e=>(t.get(e)?.length??0)>0).length;if(n&&(n.textContent=`添加世界书到分组`),r&&(r.textContent=`「${e.name}」 · 已选 ${O.groupModalPickSet.size} 本`),s&&(s.placeholder=`搜索世界书名称或绑定角色…`),o&&(o.innerHTML=`
                <button type="button" class="st-wi-filter-pill${O.groupModalPickHideBound?` is-active`:``}" data-wigm="toggle-pick-hide-bound">
                    <i class="fa-solid fa-link-slash"></i>
                    <span>隐藏角色绑定${d>0?` (${d})`:``}</span>
                </button>
                <div class="st-wigm-pick-links">
                    <button type="button" class="st-wi-link-btn" data-wigm="pick-toggle-all">${u?`取消全选`:`全选(${i.length})`}</button>
                    <button type="button" class="st-wi-link-btn" data-wigm="pick-clear">清空</button>
                </div>`),c&&(c.disabled=!1,c.textContent=`保存分组（${O.groupModalPickSet.size} 本）`),i.length===0){l.innerHTML=`<div class="st-wi-empty-sm">${O.books.length===0?`当前还没有世界书。`:O.groupModalPickHideBound?`没有匹配的独立世界书，可关闭上方「隐藏角色绑定」查看全部。`:`没有匹配的世界书。`}</div>`;return}l.innerHTML=i.map(e=>{let n=O.groupModalPickSet.has(e),r=O.globalActive.has(e),i=t.get(e)??[],a=i.length>0?`<span class="st-wigm-diff is-mix" title="绑定角色：${y(i.map(e=>e.name).join(`、`))}"><i class="fa-solid fa-link"></i> ${y(i[0].name)}${i.length>1?` +${i.length-1}`:``}</span>`:`<span class="st-wigm-diff is-done">独立世界书</span>`;return`
                    <button type="button" class="st-wigm-row${n?` is-all`:``}" data-wigm-book="${y(e)}">
                        <span class="st-wigm-box">${n?`<i class="fa-solid fa-check"></i>`:``}</span>
                        <span class="st-wi-nav-lamp${r?` is-on`:``}" title="${r?`全局已开启`:`未全局开启`}"></span>
                        <span class="st-wigm-name">${y(e)}</span>
                        ${a}
                    </button>`}).join(``);return}let u=O.groupModalBooks,d=p(),f=O.groupModalQuery.trim().toLowerCase(),m=f?d.filter(e=>e.name.toLowerCase().includes(f)):d;if(n&&(n.textContent=`设置世界书分组`),r&&(r.textContent=u.length===1?`「${u[0]}」`:`已选 ${u.length} 本世界书`),s&&(s.placeholder=`搜索分组…`),c){let e=O.groupModalChanges.size;c.disabled=e===0,c.textContent=e>0?`应用更改（${e} 项）`:`应用更改`}l.innerHTML=m.length===0?`<div class="st-wi-empty-sm">${d.length===0?`还没有世界书分组，在上方输入名称回车即可新建并勾选。`:`没有匹配的分组。`}</div>`:m.map(e=>{let t=us(e,u),n=O.groupModalChanges.get(e.id)||null,r=n===`add`?`all`:n===`remove`?`none`:t.state,i=n===`add`?`<span class="st-wigm-diff is-add">+ 加入分组</span>`:n===`remove`?`<span class="st-wigm-diff is-rm">- 移出分组</span>`:t.state===`partial`?`<span class="st-wigm-diff is-mix">${t.count}/${u.length} 已在</span>`:t.state===`all`?`<span class="st-wigm-diff is-done">已在组内</span>`:``;return`
                <button type="button" class="st-wigm-row${r===`all`?` is-all`:r===`partial`?` is-partial`:``}" data-wigm-gid="${y(e.id)}">
                    <span class="st-wigm-box">
                        ${r===`all`?`<i class="fa-solid fa-check"></i>`:r===`partial`?`<i class="fa-solid fa-minus"></i>`:``}
                    </span>
                    <span class="st-wi-gdot-color"${e.color?` style="background:${y(e.color)}"`:``}></span>
                    <span class="st-wigm-name">${y(e.name)}</span>
                    ${i}
                </button>`}).join(``)}function ec(){document.getElementById(T)?.remove();let e=document.createElement(`div`);e.id=T,e.className=`st-shell-root`,e.setAttribute(`aria-hidden`,`true`),e.innerHTML=`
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
        </div>`,document.body.appendChild(e),O.groupModalEl=e;let t=e.querySelector(`.st-wigm-new-in`),n=()=>{let e=String(t?.value??``).trim();if(!e)return;let n=r(e);n?.group&&(t.value=``,O.groupModalChanges.set(n.group.id,`add`),W())};t?.addEventListener(`keydown`,e=>{e.key===`Enter`&&(e.preventDefault(),n())});let i=e.querySelector(`.st-wigm-search`);i?.addEventListener(`input`,()=>{O.groupModalQuery=i.value,W()}),e.addEventListener(`click`,t=>{if(t.target===e)return U();let r=t.target.closest(`[data-wigm]`)?.dataset.wigm;if(r===`close`)return U();if(r===`create`)return n();if(r===`toggle-pick-hide-bound`){O.groupModalPickHideBound=!O.groupModalPickHideBound,W();return}if(r===`pick-toggle-all`){let e=ds();if(e.length>0&&e.every(e=>O.groupModalPickSet.has(e)))for(let t of e)O.groupModalPickSet.delete(t);else for(let t of e)O.groupModalPickSet.add(t);W();return}if(r===`pick-clear`){O.groupModalPickSet.clear(),W();return}if(r===`apply`){if(O.groupModalMode===`pick-books`){let e=O.groupModalTargetGroupId,t=a(e),n=S(e,[...O.groupModalPickSet]);U(),n&&A(`success`,`已更新分组「${t?.name??``}」的书目`),$();return}let e=[],t=[];for(let[n,r]of O.groupModalChanges.entries())r===`add`?e.push(n):r===`remove`&&t.push(n);let n=d(O.groupModalBooks,{addGroupIds:e,removeGroupIds:t});U(),n&&A(`success`,`世界书分组已更新`),$();return}let i=t.target.closest(`[data-wigm-book]`);if(i&&O.groupModalMode===`pick-books`){let e=i.dataset.wigmBook;e&&(O.groupModalPickSet.has(e)?O.groupModalPickSet.delete(e):O.groupModalPickSet.add(e),W());return}let o=t.target.closest(`[data-wigm-gid]`);if(o){let e=o.dataset.wigmGid,t=a(e);if(!t)return;let n=us(t,O.groupModalBooks),r=O.groupModalChanges.get(e)||null;r===`add`?n.state===`none`?O.groupModalChanges.delete(e):O.groupModalChanges.set(e,`remove`):r===`remove`?n.state===`all`?O.groupModalChanges.delete(e):O.groupModalChanges.set(e,`add`):n.state===`all`?O.groupModalChanges.set(e,`remove`):O.groupModalChanges.set(e,`add`),W()}})}function tc(e){let t=e?.entries||{};for(let e=0;e<1e6;e++)if(!(e in t))return e;return Date.now()}function nc(e,t){if(!O.selectedBook||!O.bookData?.entries)return;let n=[...new Set((t??[]).map(Number).filter(e=>Number.isFinite(e)&&!!O.bookData.entries[e]))];if(n.length===0)return;if(O.books.filter(e=>e!==O.selectedBook).length===0){A(`info`,`当前没有其他世界书，请先新建一本再操作`);return}O.transferModalEl||oc(),O.transferModalOpen=!0,O.transferMode=e===`move`?`move`:`copy`,O.transferUids=n,O.transferQuery=``,O.transferTargetBook=``,O.transferBusy=!1;let r=O.transferModalEl.querySelector(`.st-witm-search`);r&&(r.value=``),O.transferModalEl.classList.add(`is-open`),O.transferModalEl.setAttribute(`aria-hidden`,`false`),ic(),r?.focus()}function G(){O.transferModalEl&&(O.transferModalOpen=!1,O.transferUids=[],O.transferTargetBook=``,O.transferBusy=!1,O.transferModalEl.classList.remove(`is-open`),O.transferModalEl.setAttribute(`aria-hidden`,`true`))}function rc(){let e=I(),t=O.transferQuery.trim().toLowerCase();return O.books.filter(n=>n===O.selectedBook?!1:!t||[n,...(e.get(n)??[]).map(e=>e.name)].join(`
`).toLowerCase().includes(t)).sort((e,t)=>Number(O.globalActive.has(t))-Number(O.globalActive.has(e))||c.compare(e,t))}function ic(){let e=O.transferModalEl;if(!e||!O.transferModalOpen)return;let t=O.transferMode===`move`,n=O.transferUids,r=e.querySelector(`.st-witm-ico`),i=e.querySelector(`.st-witm-title`),a=e.querySelector(`.st-witm-sub`),o=e.querySelector(`.st-witm-hint`),s=e.querySelector(`[data-witm="apply"]`),c=e.querySelector(`[data-witm="close-btn"]`),l=e.querySelector(`.st-witm-list`);if(!l)return;if(r&&(r.className=`fa-solid ${t?`fa-right-from-bracket`:`fa-file-export`} st-witm-ico`),i&&(i.textContent=t?`移动到其他世界书`:`复制到其他世界书`),a){if(n.length===1){let e=O.bookData?.entries?.[n[0]];a.textContent=e?`「${ut(e)}」`:`1 个条目`}else a.textContent=`已选 ${n.length} 个条目`}if(o&&(o.textContent=t?`移动后将从当前世界书移除原条目`:`复制后当前世界书中的原条目保持不变`),s){let e=O.transferTargetBook;s.disabled=O.transferBusy||!e,s.textContent=O.transferBusy?t?`正在移动…`:`正在复制…`:e?`${t?`移动到`:`复制到`}「${e}」`:`请选择目标世界书`}c&&(c.disabled=O.transferBusy);let u=I(),d=rc();l.innerHTML=d.length===0?`<div class="st-wi-empty-sm">${O.books.length<=1?`没有其他可选的世界书。`:`没有匹配的目标世界书。`}</div>`:d.map(e=>{let t=e===O.transferTargetBook,n=O.globalActive.has(e),r=u.get(e)??[],i=r.length>0?`<span class="st-wigm-diff is-mix" title="绑定角色：${y(r.map(e=>e.name).join(`、`))}"><i class="fa-solid fa-link"></i> ${y(r[0].name)}${r.length>1?` +${r.length-1}`:``}</span>`:`<span class="st-wigm-diff is-done">独立书</span>`;return`
                <button type="button" class="st-wigm-row st-witm-row${t?` is-all`:``}" data-witm-book="${y(e)}">
                    <span class="st-wigm-box st-witm-radio">${t?`<i class="fa-solid fa-check"></i>`:``}</span>
                    <span class="st-wi-nav-lamp${n?` is-on`:``}" title="${n?`全局已开启`:`未全局开启`}"></span>
                    <span class="st-wigm-name">${y(e)}</span>
                    ${i}
                </button>`}).join(``)}async function ac(){if(O.transferBusy)return;let e=O.transferTargetBook,t=O.transferMode,n=[...O.transferUids];if(e&&e!==O.selectedBook&&n.length!==0&&O.bookData?.entries){O.transferBusy=!0,ic();try{O.saveTimer&&await V();let r=n.map(e=>({uid:e,data:O.bookData?.entries?.[e]})).filter(e=>!!e.data);if(r.length===0){G();return}let i=await D(),a=await i.loadWorldInfo(e),o=a&&typeof a==`object`?structuredClone(a):{entries:{}};o.entries&&typeof o.entries==`object`||(o.entries={});let s=tn(o.entries)+1,c=0;for(let t of r){let n=structuredClone(t.data);delete n.uid,n.displayIndex=s++;let r=null;if(typeof i.createWorldInfoEntry==`function`&&(r=i.createWorldInfoEntry(e,o)),r&&typeof r==`object`)Object.assign(r,n);else{let e=tc(o);o.entries[e]={...n,uid:e}}c+=1}await i.saveWorldInfo(e,o,!0);try{i.reloadEditor?.(e,!1)}catch{}if(t===`move`){for(let e of r)typeof i.deleteWorldInfoEntry==`function`?await i.deleteWorldInfoEntry(O.bookData,e.uid,{silent:!0}):delete O.bookData.entries[e.uid],an(O.bookData,e.uid),O.selectedEntryUids.delete(e.uid);O.selectedUid!==null&&!O.bookData.entries[O.selectedUid]&&(O.selectedUid=N(P(),l().wiSort)[0]?.uid??null,O.contentExpanded=tr()),O.selectedEntryUids.size===0&&(O.entrySelectMode=!1),await V(),X(),Z(),Q()}G(),A(`success`,`${t===`move`?`已移动`:`已复制`} ${c} 个条目到「${e}」`)}catch(e){k(`跨书传输条目失败:`,e),O.transferBusy=!1,ic(),A(`error`,`${t===`move`?`移动`:`复制`}条目失败，源条目未被改动`)}}}function oc(){document.getElementById(ne)?.remove();let e=document.createElement(`div`);e.id=ne,e.className=`st-shell-root`,e.setAttribute(`aria-hidden`,`true`),e.innerHTML=`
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
        </div>`,document.body.appendChild(e),O.transferModalEl=e;let t=e.querySelector(`.st-witm-search`);t?.addEventListener(`input`,()=>{O.transferQuery=t.value,ic()}),e.addEventListener(`click`,t=>{if(O.transferBusy)return;if(t.target===e)return G();let n=t.target.closest(`[data-witm]`)?.dataset.witm;if(n===`close`||n===`close-btn`)return G();if(n===`apply`){ac();return}let r=t.target.closest(`[data-witm-book]`);if(r){let e=r.dataset.witmBook;e&&(O.transferTargetBook=e,ic())}})}function sc(){if(!O.selectedBook||!O.bookData?.entries)return;if(P().length===0){A(`info`,`当前世界书没有条目可设置顺序`);return}O.applyOrderModalEl||uc(),O.applyOrderModalOpen=!0,O.applyOrderStart=100,O.applyOrderStep=1,O.applyOrderAsc=!1;let e=O.applyOrderModalEl,t=e.querySelector(`.st-wiao-start`),n=e.querySelector(`.st-wiao-step`),r=e.querySelector(`.st-wiao-asc`);t&&(t.value=String(O.applyOrderStart)),n&&(n.value=String(O.applyOrderStep)),r&&(r.checked=O.applyOrderAsc),e.classList.add(`is-open`),e.setAttribute(`aria-hidden`,`false`),cc(),t?.focus(),t?.select?.()}function K(){O.applyOrderModalEl&&(O.applyOrderModalOpen=!1,O.applyOrderModalEl.classList.remove(`is-open`),O.applyOrderModalEl.setAttribute(`aria-hidden`,`true`))}function cc(){let e=O.applyOrderModalEl;if(!e||!O.applyOrderModalOpen)return;let t=l(),n=it.find(e=>e.id===t.wiSort)??it[0],r=!!t.wiGroupByPos,i=ln(t.wiSort,r),a=i.length,o=Number(O.applyOrderStart),s=Number(O.applyOrderStep),c=!!O.applyOrderAsc,u=Number.isFinite(o)&&o>=0&&Number.isFinite(s)&&s>=1,d=e.querySelector(`.st-wiao-sub`),f=e.querySelector(`.st-wiao-mode`),p=e.querySelector(`.st-wiao-warn`),m=e.querySelector(`.st-wiao-preview`),h=e.querySelector(`[data-wiao="apply"]`);if(d&&(d.textContent=`共 ${a} 条`),f&&(f.textContent=`当前排序：${n.label}${r?`（按位置分组顺序）`:``}`),h&&(h.disabled=!u||a===0),!u||a===0){p&&(p.hidden=!1,p.textContent=`请输入有效的起始值（≥ 0）与步长（≥ 1）。`),m&&(m.innerHTML=``);return}let g=c?o+(a-1)*s:o-(a-1)*s;if(p){if(!c&&g<0){let e=(a-1)*s;p.hidden=!1,p.innerHTML=`<i class="fa-solid fa-triangle-exclamation"></i><span>按当前设置，部分末尾条目的顺序值会降为 <strong>0</strong> 并产生重复。建议将起始值调至至少 <strong>${e}</strong>。</span>`}else p.hidden=!0,p.innerHTML=``}if(m){let e=e=>c?o+e*s:Math.max(o-e*s,0),t=[];if(a<=4)for(let e=0;e<a;e++)t.push(e);else t.push(0,1,-1,a-2,a-1);m.innerHTML=t.map(t=>{if(t===-1)return`<div class="st-wiao-prev-ellipsis">… 中间省略 ${a-4} 条 …</div>`;let n=i[t],r=j(n.order,100),o=e(t);return`
                    <div class="st-wiao-prev-row">
                        <span class="st-wiao-prev-idx">#${t+1}</span>
                        <span class="st-wiao-prev-name">${y(ut(n))}</span>
                        <span class="st-wiao-prev-val">${r} → <strong>${o}</strong></span>
                    </div>`}).join(``)}}async function lc(){if(!O.selectedBook||!O.bookData?.entries)return;let e=Number(O.applyOrderStart),t=Number(O.applyOrderStep),n=!!O.applyOrderAsc;if(!Number.isFinite(e)||e<0){A(`error`,`起始值必须是大于或等于 0 的数字`);return}if(!Number.isFinite(t)||t<1){A(`error`,`步长必须是大于或等于 1 的数字`);return}let r=l(),i=ln(r.wiSort,!!r.wiGroupByPos),a=0;i.forEach((r,i)=>{let o=n?e+i*t:Math.max(e-i*t,0);r.order!==o&&(r.order=o,M(O.bookData,r.uid,`order`,o),a+=1)}),K(),a>0?(Z(),Q(),await V(),A(`success`,`已更新 ${a} 个条目的顺序 (Order)`)):A(`info`,`所有条目的顺序 (Order) 已是最新，无需修改`)}function uc(){document.getElementById(re)?.remove();let e=document.createElement(`div`);e.id=re,e.className=`st-shell-root`,e.setAttribute(`aria-hidden`,`true`),e.innerHTML=`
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
        </div>`,document.body.appendChild(e),O.applyOrderModalEl=e;let t=e.querySelector(`.st-wiao-start`),n=e.querySelector(`.st-wiao-step`),r=e.querySelector(`.st-wiao-asc`);t?.addEventListener(`input`,()=>{O.applyOrderStart=t.value===``?NaN:Number(t.value),cc()}),n?.addEventListener(`input`,()=>{O.applyOrderStep=n.value===``?NaN:Number(n.value),cc()}),r?.addEventListener(`change`,()=>{O.applyOrderAsc=!!r.checked,cc()}),e.addEventListener(`click`,t=>{if(t.target===e)return K();let n=t.target.closest(`[data-wiao]`)?.dataset.wiao;if(n===`close`)return K();n===`apply`&&lc()})}function dc(){if(typeof O.entryDragCleanup==`function`){let e=O.entryDragCleanup;O.entryDragCleanup=null,e()}}function el(e){e&&e.addEventListener(`pointerdown`,t=>{if(t.pointerType===`mouse`&&t.button!==0)return;let n=t.target.closest(`.st-wi-edrag`);if(!n)return;let r=n.closest(`.st-wi-eitem`);if(!r)return;let i=Number(r.dataset.uid);if(!Number.isFinite(i)||!O.bookData?.entries?.[i])return;t.preventDefault(),dc();let a=O.entrySelectMode&&O.selectedEntryUids.has(i)?[...O.selectedEntryUids].filter(e=>!!O.bookData?.entries?.[e]):[i],o=new Set(a),s=!!l().wiGroupByPos,c=new Set(a.map(e=>sn(O.bookData.entries[e]).key));if(s&&c.size>1){A(`info`,`按位置分组时仅支持同组内拖拽排序，关闭分组后可自由排序`);return}let u=s?[...c][0]:null,d=t.pointerId,f=t.clientX,p=t.clientY,m=f,h=p,g=!1,_=null,v=null,b=null,x=null,S=!1,C=0,w=()=>{v&&(v.classList.remove(`is-drop-before`,`is-drop-after`),v=null),b=null,x=null},ee=(t,n)=>{let r=document.elementFromPoint(t,n)?.closest?.(`.st-wi-eitem`);if(!r||!e.contains(r)){w(),S=!1,_&&_.classList.remove(`is-blocked`);return}let i=Number(r.dataset.uid);if(!Number.isFinite(i)||o.has(i)){w(),S=!1,_&&_.classList.remove(`is-blocked`);return}if(s&&u){let e=O.bookData?.entries?.[i],t=e?sn(e).key:null;if(t&&t!==u){w(),S=!0,_&&_.classList.add(`is-blocked`);return}}S=!1,_&&_.classList.remove(`is-blocked`);let a=r.getBoundingClientRect(),c=n>a.top+a.height/2?`after`:`before`;(v!==r||x!==c)&&(w(),v=r,b=i,x=c,r.classList.add(c===`after`?`is-drop-after`:`is-drop-before`))},te=()=>{if(C=0,!g||!e.isConnected)return;let t=e.getBoundingClientRect(),n=0;h<t.top+44?n=-Math.max(4,Math.round((t.top+44-h)/44*14)):h>t.bottom-44&&(n=Math.max(4,Math.round((h-(t.bottom-44))/44*14))),n!==0&&(e.scrollTop+=n,ee(m,h),C=window.requestAnimationFrame(te))},T=()=>{C&&(window.cancelAnimationFrame(C),C=0),window.removeEventListener(`pointermove`,re,!0),window.removeEventListener(`pointerup`,ie,!0),window.removeEventListener(`pointercancel`,ae,!0),w(),_&&(_.remove(),_=null),document.body.classList.remove(`st-dragging-wi-entry`),e.querySelectorAll(`.st-wi-eitem.is-dragging`).forEach(e=>e.classList.remove(`is-dragging`)),O.entryDragCleanup===T&&(O.entryDragCleanup=null)},ne=()=>{g=!0,document.body.classList.add(`st-dragging-wi-entry`),e.querySelectorAll(`.st-wi-eitem`).forEach(e=>{o.has(Number(e.dataset.uid))&&e.classList.add(`is-dragging`)}),_=document.createElement(`div`),_.className=`st-wi-edrag-ghost`;let t=a.length>1?`拖动 ${a.length} 个条目`:ut(O.bookData.entries[i]);_.innerHTML=`<i class="fa-solid fa-grip-vertical"></i><span>${y(t)}</span>`,document.body.appendChild(_)},re=t=>{if(t.pointerId===d){if(m=t.clientX,h=t.clientY,!g){if(Math.hypot(m-f,h-p)<5)return;ne()}if(t.preventDefault(),_&&(_.style.transform=`translate3d(${Math.round(m+14)}px, ${Math.round(h-16)}px, 0)`),ee(m,h),!C){let t=e.getBoundingClientRect();(h<t.top+44||h>t.bottom-44)&&(C=window.requestAnimationFrame(te))}}},ie=e=>{if(e.pointerId!==d)return;let t=g,n=b,r=x,i=S;T(),t&&(O.suppressEntryClickUntil=Date.now()+260,i?A(`info`,`按位置分组时仅支持同组内拖拽排序，关闭分组后可自由排序`):n!==null&&r&&no(a,n,r))},ae=e=>{e.pointerId===d&&T()};O.entryDragCleanup=T,window.addEventListener(`pointermove`,re,{capture:!0,passive:!1}),window.addEventListener(`pointerup`,ie,!0),window.addEventListener(`pointercancel`,ae,!0)})}function tl(){let e=O.els?.editor?.querySelector(`.st-wi-ed-scroll`),t=O.els?.editor?.querySelector(`.st-wi-content-wrap`),n=O.els?.editor?.querySelector(`.st-wi-textarea`),r=O.els?.editor?.querySelector(`.st-wi-expand-bar`),i=O.els?.editor?.querySelector(`[data-act="toggle-expand"]`);if(!t||!n)return;let a=e?.scrollTop??0,o=typeof CSS<`u`&&typeof CSS.supports==`function`&&CSS.supports(`field-sizing`,`content`);t.classList.remove(`is-collapsed`);let s=getComputedStyle(n),c=(parseFloat(s.borderTopWidth)||0)+(parseFloat(s.borderBottomWidth)||0),l;o?(n.style.height=``,l=Math.max(180,Math.ceil(Math.max(n.offsetHeight,n.scrollHeight+c)))):(n.style.height=`0px`,l=Math.max(180,Math.ceil(n.scrollHeight+c+12)));let u=l>384,d=u&&!O.contentExpanded;if(t.classList.toggle(`is-long`,u),t.classList.toggle(`is-collapsed`,d),t.classList.toggle(`is-expanded`,u&&O.contentExpanded),d)n.style.height=`${ce}px`;else if(o)n.style.height=``,n.scrollHeight-n.clientHeight>2&&(n.style.height=`${Math.ceil(n.scrollHeight+c+16)}px`);else{n.style.height=`${l}px`;let e=Math.ceil(n.scrollHeight+c+16);e>l&&(n.style.height=`${e}px`)}r&&(r.hidden=!d),i&&(i.hidden=!u,i.innerHTML=O.contentExpanded?`<i class="fa-solid fa-compress"></i> 收起长文`:`<i class="fa-solid fa-expand"></i> 展开全文`),e&&(e.scrollTop=a)}function q(){let e=O.els;if(!e)return;let t=I(),n=p(),r=new Set(n.map(e=>e.id));for(let e of[...O.selectedGroupIds])r.has(e)||O.selectedGroupIds.delete(e);let i=new Set;for(let e of n)for(let t of e.books)i.add(t);let a=O.books.length,o=new Set(O.books),s=O.books.filter(e=>O.globalActive.has(e)).length,c=O.books.filter(e=>(t.get(e)?.length??0)>0).length,l=O.books.filter(e=>!i.has(e)).length;e.studio.classList.toggle(`is-wi-group-selecting`,O.groupSelectMode);let u=O.draggingBooks.length,d=u>1?`+ 入组 ${u} 本`:`+ 加入`,f=u>1?`开启 ${u} 本`:`全局开启`,m=`
        <div class="st-wi-glist-group">
            <button type="button" class="st-wi-nav-item${O.hubFilter===`all`?` is-active`:``}" data-hub-filter="all">
                <i class="fa-solid fa-book-atlas st-wi-nav-ico"></i>
                <span class="st-wi-nav-name">全部世界书</span>
                <span class="st-wi-nav-cnt">${a}</span>
            </button>
            <button type="button" class="st-wi-nav-item${O.hubFilter===`active`?` is-active`:``}" data-hub-filter="active" data-drop-wi-global="1">
                <span class="st-wi-nav-lamp${s>0?` is-on`:``}"></span>
                <span class="st-wi-nav-name">已全局开启</span>
                <span class="st-wi-drop-badge">${f}</span>
                <span class="st-wi-nav-cnt${s>0?` is-on`:``}">${s}</span>
            </button>
            <button type="button" class="st-wi-nav-item${O.hubFilter===`bound`?` is-active`:``}" data-hub-filter="bound">
                <i class="fa-solid fa-link st-wi-nav-ico"></i>
                <span class="st-wi-nav-name">角色已绑定</span>
                <span class="st-wi-nav-cnt">${c}</span>
            </button>
            <button type="button" class="st-wi-nav-item${O.hubFilter===`ungrouped`?` is-active`:``}" data-hub-filter="ungrouped">
                <i class="fa-regular fa-folder st-wi-nav-ico"></i>
                <span class="st-wi-nav-name">未分组</span>
                <span class="st-wi-nav-cnt">${l}</span>
            </button>
        </div>

        <div class="st-wi-groups-zone">
            <div class="st-wi-zone-head">
                <span class="st-wi-zone-label">${O.groupSelectMode?`已选 ${O.selectedGroupIds.size} 个`:`世界书分组`}</span>
                <div class="st-wi-zone-ops">
                    <button type="button" class="st-wi-head-pill st-wi-gselect-btn${O.groupSelectMode?` is-active`:``}" data-act="toggle-group-select" title="${O.groupSelectMode?`退出分组多选`:`多选分组`}">
                        <i class="fa-regular fa-square-check"></i><span>${O.groupSelectMode?`退出`:`多选`}</span>
                    </button>
                    <button type="button" class="st-wi-head-pill" data-act="new-group" data-drop-wi-create-group="1" title="新建分组">
                        <i class="fa-solid fa-plus"></i><span>新建</span>
                    </button>
                </div>
            </div>
            <div class="st-wi-drag-tip"><i class="fa-solid fa-folder-plus"></i> ${u>1?`拖到下方分组加入 ${u} 本世界书`:`拖到下方分组或「新建」入组`}</div>`;if(n.length>0){m+=`<div class="st-wi-glist-group">`;for(let e of n){let t=O.hubFilter===`group`&&O.hubGroupId===e.id,n=O.groupSelectMode&&O.selectedGroupIds.has(e.id),r=sr(e,o),i=r.status===`all`?`分组「${e.name}」已全部开启（${r.activeCount}/${r.total}），点击全部关闭`:`分组「${e.name}」已开启 ${r.activeCount}/${r.total}，点击全部开启`,a=r.total===0?`<span class="st-wi-gstat is-empty" title="此分组暂未添加世界书">空</span>
                       <button type="button" class="st-wi-gadd-btn" data-act="pick-group-books" data-group-id="${y(e.id)}" title="向分组「${y(e.name)}」添加世界书">
                           <i class="fa-solid fa-plus"></i>
                       </button>`:`<span class="st-wi-gstat${r.activeCount>0?` is-on`:``}" title="已开启 ${r.activeCount} / 共 ${r.total} 本">${r.activeCount}/${r.total}</span>
                       <button type="button" class="st-wi-gswitch is-${r.status}" data-act="toggle-group-global" data-group-id="${y(e.id)}" title="${y(i)}">
                           <span></span>
                       </button>`;m+=`
                <div class="st-wi-gitem${t?` is-active`:``}${n?` is-selected`:``}" role="button" tabindex="0" draggable="true" data-hub-group="${y(e.id)}" data-drop-wi-group="${y(e.id)}" data-drop-wi-group-order="${y(e.id)}" title="${y(e.name)}">
                    <span class="st-wi-chkbox st-wi-gchk${n?` is-checked`:``}" aria-hidden="true">${n?`<i class="fa-solid fa-check"></i>`:``}</span>
                    <span class="st-wi-gdot-color"${e.color?` style="background:${y(e.color)}"`:``}></span>
                    <span class="st-wi-nav-name">${y(e.name)}</span>
                    <span class="st-wi-drop-badge">${d}</span>
                    ${a}
                </div>`}m+=`</div>`}else m+=`
            <button type="button" class="st-wi-drop-empty" data-act="new-group" data-drop-wi-create-group="1">
                <i class="fa-solid fa-plus"></i>
                <span>还没有分组，点击新建或拖入世界书创建</span>
            </button>`;if(m+=`</div>`,e.groupScroll.innerHTML=m,e.mobGbtnCnt&&(e.mobGbtnCnt.hidden=n.length===0,e.mobGbtnCnt.textContent=String(n.length)),e.mobChips){let t=[`<button type="button" class="st-wi-mchip${O.hubFilter===`all`?` is-active`:``}" data-hub-filter="all">全部 (${a})</button>`,`<button type="button" class="st-wi-mchip${O.hubFilter===`active`?` is-active`:``}" data-hub-filter="active"><span class="st-wi-nav-lamp${s>0?` is-on`:``}"></span> 已开启 (${s})</button>`,`<button type="button" class="st-wi-mchip${O.hubFilter===`bound`?` is-active`:``}" data-hub-filter="bound">角色绑定 (${c})</button>`,`<button type="button" class="st-wi-mchip${O.hubFilter===`ungrouped`?` is-active`:``}" data-hub-filter="ungrouped">未分组 (${l})</button>`,`<button type="button" class="st-wi-mchip is-new-group" data-act="new-group"><i class="fa-solid fa-plus"></i> 新建分组</button>`];e.mobChips.innerHTML=t.join(``)}nl(n),rl(n)}function nl(e=p()){let t=O.els?.presetBar;if(t){if(e.length===0){if(O.groupGuideDismissed||O.books.length===0){t.hidden=!0,t.className=`st-wi-preset-bar`,t.innerHTML=``;return}t.hidden=!1,t.className=`st-wi-preset-bar is-guide`,t.innerHTML=`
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
            </div>`}else t.hidden=!0,t.className=`st-wi-preset-bar`,t.innerHTML=``}}function rl(e=p()){let t=O.els?.groupBatchBar;if(!t)return;let n=O.groupSelectMode||O.draggingGroupIds.length>0;if(t.hidden=!n,!n)return;let r=O.selectedGroupIds.size,a=e.length>0&&e.every(e=>O.selectedGroupIds.has(e.id)),o=O.groupBatchColorOpen&&r>0?`<div class="st-wi-gpalette">
                   ${i.map(e=>`<button type="button" class="st-wi-gswatch" data-gbar-color="${e}" style="background:${e}" title="选择颜色"></button>`).join(``)}
                   <button type="button" class="st-wi-gclear-color" data-gbar-color="">清除颜色</button>
               </div>`:``;t.innerHTML=`
        ${O.draggingGroupIds.length>0?`<div class="st-wi-drop-trash" data-drop-delete-wi="groups">
                   <i class="fa-solid fa-trash-can"></i>
                   <span>拖到此处删除 ${O.draggingGroupIds.length} 个分组</span>
               </div>`:``}
        ${o}
        ${O.groupSelectMode?`<div class="st-wi-gbar-top">
                       <span>已选 <strong>${r}</strong> 个分组</span>
                       <div class="st-wi-gbar-links">
                           <button type="button" class="st-wi-link-btn" data-gbar="toggle-all">${a?`取消全选`:`全选`}</button>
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
                       <button type="button" class="st-wi-mini-btn${O.groupBatchColorOpen?` is-active`:``}" data-gbar="color"${r===0?` disabled`:``}>
                           <i class="fa-solid fa-palette"></i><span>改色</span>
                       </button>
                       <button type="button" class="st-wi-mini-btn is-danger" data-gbar="delete"${r===0?` disabled`:``}>
                           <i class="fa-solid fa-trash-can"></i><span>删组</span>
                       </button>
                   </div>`:``}`}function il(){let e=O.els?.activeStrip;if(!e)return;let t=O.books.filter(e=>O.globalActive.has(e)),n=O.lastClosedGlobalBooks.filter(e=>O.books.includes(e)),r=p(),i=r.filter(e=>sr(e).activeCount>0),a=O.hubFilter===`active`&&!O.hubGroupId,o=`
        <button type="button" class="st-wi-preset-open-btn${i.length>0?` is-on`:``}" data-act="toggle-gside" title="打开分组列表，批量开启或管理分组">
            <i class="fa-solid fa-layer-group"></i>
            <span>批量开启${r.length>0?` (${i.length}/${r.length})`:``}</span>
        </button>`;t.length===0?(e.classList.add(`is-empty`),e.innerHTML=`
            ${o}
            <button type="button" class="st-wi-active-jump${a?` is-current`:``}" data-hub-filter="active" title="查看已全局开启的世界书">
                <span class="st-wi-nav-lamp"></span>
                <span class="st-wi-active-label">未开启全局世界书</span>
                <span class="st-wi-active-hint">点击查看</span>
                <i class="fa-solid fa-chevron-right st-wi-active-arrow" aria-hidden="true"></i>
            </button>
            ${n.length>0?`<button type="button" class="st-btn st-btn-ghost st-btn-xs st-wi-undo-btn" data-act="undo-close-global">
                           <i class="fa-solid fa-rotate-left"></i> 撤销关闭（${n.length} 本）
                       </button>`:``}`):(e.classList.remove(`is-empty`),e.innerHTML=`
        ${o}
        <button type="button" class="st-wi-active-jump is-on${a?` is-current`:``}" data-hub-filter="active" title="查看已全局开启的世界书">
            <span class="st-wi-nav-lamp is-on"></span>
            <span class="st-wi-active-label">已开启 <strong>${t.length}</strong> 本<span class="st-wi-active-sub">全局世界书</span></span>
            <span class="st-wi-active-hint">${i.length>0?`含 ${i.length} 个开启分组 · `:``}点击查看</span>
            <i class="fa-solid fa-chevron-right st-wi-active-arrow" aria-hidden="true"></i>
        </button>
        <button type="button" class="st-btn st-btn-ghost st-btn-xs st-wi-clear-global-btn" data-act="close-all-global" title="关闭全部全局世界书">
            <i class="fa-solid fa-power-off"></i><span>全关</span>
        </button>`)}function al(){let e=O.els?.groupBanner;if(!e)return;if(O.hubFilter!==`group`||!O.hubGroupId){e.hidden=!0,e.innerHTML=``;return}let t=a(O.hubGroupId);if(!t){e.hidden=!0,e.innerHTML=``;return}let n=sr(t),r=f(t);e.hidden=!1,e.innerHTML=`
        <div class="st-wi-gb-main">
            <div class="st-wi-gb-info">
                <span class="st-wi-gdot-color is-lg"${t.color?` style="background:${y(t.color)}"`:``}></span>
                <span class="st-wi-gb-name">${y(t.name)}</span>
                <span class="st-wi-gb-stat">已全局开启 <strong>${n.activeCount}</strong> / ${n.total} 本</span>
            </div>
            <div class="st-wi-gb-ops">
                <button type="button" class="st-btn st-btn-primary st-btn-xs" data-act="pick-group-books" data-group-id="${y(t.id)}" title="从书库勾选世界书加入或移出此分组">
                    <i class="fa-solid fa-plus"></i> 添加 / 管理书目
                </button>
                <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-act="group-open-all" data-group-id="${y(t.id)}"${n.total===0||n.status===`all`?` disabled`:``}>
                    <i class="fa-solid fa-toggle-on"></i> 本组全开
                </button>
                <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-act="group-close-all" data-group-id="${y(t.id)}"${n.activeCount===0?` disabled`:``}>
                    <i class="fa-solid fa-toggle-off"></i> 本组全关
                </button>
                ${r?``:`<button type="button" class="st-icon-btn" data-act="rename-group" data-group-id="${y(t.id)}" title="重命名此分组">
                               <i class="fa-solid fa-pen"></i>
                           </button>`}
                <button type="button" class="st-icon-btn${O.hubGroupColorOpen?` is-active`:``}" data-act="toggle-hub-group-color" title="更改分组颜色">
                    <i class="fa-solid fa-palette"></i>
                </button>
                ${r?`<span class="st-icon-btn" title="自动备份分组不可删除" aria-label="自动备份分组不可删除"><i class="fa-solid fa-lock"></i></span>`:`<button type="button" class="st-icon-btn st-wi-del-btn" data-act="delete-group" data-group-id="${y(t.id)}" title="删除此分组（不删世界书）">
                               <i class="fa-regular fa-trash-can"></i>
                           </button>`}
            </div>
        </div>
        ${O.hubGroupColorOpen?`<div class="st-wi-gb-palette">
                       ${i.map(e=>`<button type="button" class="st-wi-gswatch${t.color===e?` is-active`:``}" data-hub-group-color="${e}" style="background:${e}" title="选择颜色"></button>`).join(``)}
                       <button type="button" class="st-wi-gclear-color" data-hub-group-color="">清除颜色</button>
                   </div>`:``}`}function ol(e,t,n,{maxChars:r=3}={}){let i=[];for(let e of t.slice(0,r)){let t=e.thumb||(e.ch?C(e.ch):``),n=t?`<img class="st-wi-bchar-av" src="${y(t)}" alt="" loading="lazy" decoding="async" draggable="false">`:`<i class="fa-solid fa-link"></i>`;i.push(`<button type="button" class="st-wi-bcard-char" data-char-idx="${e.idx}" title="${e.isAux?`附加世界书 · `:`角色主世界书 · `}点击查看角色「${y(e.name)}」">
                ${n}
                <span>${y(e.name)}</span>
                ${e.isAux?`<em class="st-wi-bchar-aux">辅</em>`:``}
            </button>`)}return t.length>r&&i.push(`<span class="st-wi-bcard-more">+${t.length-r}</span>`),n.chatBook&&n.chatBook===e&&i.push(`<span class="st-wi-bspecial-tag" title="当前对话绑定世界书"><i class="fa-regular fa-comments"></i> 当前对话</span>`),n.personaBook&&n.personaBook===e&&i.push(`<span class="st-wi-bspecial-tag" title="当前用户设定绑定世界书"><i class="fa-regular fa-user"></i> 用户设定</span>`),i.length===0&&i.push(`<span class="st-wi-bcard-standalone" title="未绑定到特定角色卡的独立世界书">独立世界书</span>`),i.join(``)}function sl(e,t){return t.map(t=>`<span class="st-wi-bcard-grp-wrap">
                      <button type="button" class="st-wi-bcard-grp" data-hub-group="${y(t.id)}" title="筛选分组「${y(t.name)}」">
                          <span class="st-wi-gdot-color"${t.color?` style="background:${y(t.color)}"`:``}></span>
                          <span>${y(t.name)}</span>
                      </button>
                      <button type="button" class="st-wi-bcard-grp-rm" data-act="remove-book-group" data-book="${y(e)}" data-group-id="${y(t.id)}" title="将「${y(e)}」移出分组「${y(t.name)}」">
                          <i class="fa-solid fa-xmark"></i>
                      </button>
                  </span>`).join(``)}function cl(){let e=O.els?.bookTrashDock;if(!e)return;let t=O.draggingBooks.length;if(e.hidden=t===0,t===0){e.classList.remove(`is-drop-over`);return}let n=t===1?`松手删除世界书「${O.draggingBooks[0]}」（需确认）`:`松手删除已拖动的 ${t} 本世界书（需确认）`;e.innerHTML=`
        <span class="st-wi-trash-dock-ico"><i class="fa-solid fa-trash-can"></i></span>
        <span class="st-wi-trash-dock-txt">${y(n)}</span>`}function J(){let e=O.els;if(!e)return;let t=I(),n=function(){let e=g();return{chatBook:String(e?.chatMetadata?.world_info??``).trim(),personaBook:String(e?.powerUserSettings?.persona_description_lorebook??``).trim()}}(),r=p(),i=dn(r),o=cr({boundMap:t,groups:r,bookGroupsMap:i}),s=Number(o.hiddenBoundCount)||0,c=O.hubFilter===`group`?a(O.hubGroupId):null,l=O.bookView===`list`,u={all:`全部世界书`,active:`已全局开启`,bound:`角色已绑定`,ungrouped:`未分组世界书`,group:c?.name??`世界书分组`};if(e.hubTitle.textContent=u[O.hubFilter]??`世界书`,e.hubCount.textContent=s>0?`${o.length} 本（已隐藏 ${s} 本角色绑定）`:`${o.length} 本`,e.bookSortSelect&&(e.bookSortSelect.value=O.bookSort),e.hideBoundBtn){let t=O.hubFilter===`bound`;e.hideBoundBtn.classList.toggle(`is-active`,O.hideBound&&!t),e.hideBoundBtn.disabled=t,e.hideBoundBtn.title=t?`当前正在查看「角色已绑定」视图`:O.hideBound?`已隐藏绑定角色卡的世界书，点击显示全部`:`隐藏已绑定角色卡的世界书，仅显示独立世界书`;let n=O.hideBound&&!t&&s>0?`<em class="st-wi-hb-cnt">${s}</em>`:``;e.hideBoundBtn.innerHTML=`<i class="fa-solid fa-link-slash"></i><span>隐藏角色绑定</span>${n}`}for(let t of e.bookViewBtns??[])t.classList.toggle(`is-active`,t.dataset.wiView===O.bookView);if(e.studio.classList.toggle(`is-wi-book-selecting`,O.bookSelectMode),e.bookGrid.dataset.bookView=O.bookView,e.bookSelectBtn&&(e.bookSelectBtn.classList.toggle(`is-active`,O.bookSelectMode),e.bookSelectBtn.innerHTML=O.bookSelectMode?`<i class="fa-solid fa-check-double"></i><span>退出多选</span>`:`<i class="fa-regular fa-square-check"></i><span>多选</span>`),al(),il(),o.length===0){let t=O.hubFilter===`group`&&!!c&&!O.bookQuery.trim(),n=s>0&&O.hideBound&&O.hubFilter!==`bound`,r=O.books.length===0?`还没有世界书`:n?`当前视图的 ${s} 本世界书均已绑定角色卡`:O.hubFilter===`active`?`当前没有全局开启的世界书`:t?`分组「${c.name}」还没有世界书`:`没有匹配的世界书`,i=O.books.length===0?`点击右上角「新建」或「导入」添加世界书。`:n?`已开启「隐藏角色绑定」，关闭后即可查看全部世界书。`:t?`点击下方按钮从书库选择世界书加入此分组。`:`换个搜索词，或在左侧切换其他分组查看。`,a=t?`<button type="button" class="st-btn st-btn-primary st-wi-empty-cta" data-act="pick-group-books" data-group-id="${y(c.id)}">
                   <i class="fa-solid fa-plus"></i> 从书库选择世界书加入「${y(c.name)}」
               </button>`:n?`<button type="button" class="st-btn st-btn-ghost st-wi-empty-cta" data-act="toggle-hide-bound">
                     <i class="fa-solid fa-eye"></i> 显示已绑定角色的世界书
                 </button>`:``;e.bookGrid.innerHTML=`
            <div class="st-wi-hub-empty">
                <i class="fa-solid fa-book-atlas"></i>
                <div class="st-wi-hub-empty-t">${r}</div>
                <div class="st-wi-hub-empty-d">${i}</div>
                ${a}
            </div>`}else l?e.bookGrid.innerHTML=o.map(e=>{let r=O.globalActive.has(e),a=O.bookSelectMode&&O.selectedBooks.has(e),o=i.get(e)??[],s=t.get(e)??[],l=sl(e,o),u=ol(e,s,n,{maxChars:2}),d=O.hubFilter===`group`&&!!c;return`
                    <article class="st-wi-bcard is-list-row${r?` is-global-on`:``}${a?` is-selected`:``}" data-book="${y(e)}" draggable="true">
                        <span class="st-wi-chkbox st-wi-bchk${a?` is-checked`:``}" aria-hidden="true">${a?`<i class="fa-solid fa-check"></i>`:``}</span>
                        <span class="st-wi-bcard-lamp${r?` is-on`:``}" title="${r?`全局已开启`:`未全局开启`}"></span>
                        <div class="st-wi-brow-main">
                            <div class="st-wi-bcard-title" title="${y(e)}">${y(e)}</div>
                            <div class="st-wi-brow-meta">
                                ${u}
                                ${l}
                            </div>
                        </div>
                        <div class="st-wi-brow-right">
                            <button type="button" class="st-wi-bcard-addgrp" data-act="assign-book-groups" data-book="${y(e)}" title="管理本书所属分组">
                                <i class="fa-solid fa-folder-plus"></i><span>分组</span>
                            </button>
                            ${d?`<button type="button" class="st-icon-btn" data-act="remove-book-group" data-book="${y(e)}" data-group-id="${y(c.id)}" title="移出当前分组「${y(c.name)}」">
                                           <i class="fa-solid fa-folder-minus"></i>
                                       </button>`:``}
                            <label class="st-wi-switch st-wi-bcard-sw" title="${r?`已全局开启（点击关闭）`:`未全局开启（点击全局开启）`}">
                                <input type="checkbox" data-act="toggle-global-chk" data-book="${y(e)}"${r?` checked`:``}>
                                <span></span>
                            </label>
                            <button type="button" class="st-icon-btn" data-act="export-one-book" data-book="${y(e)}" title="导出 JSON">
                                <i class="fa-solid fa-download"></i>
                            </button>
                            <button type="button" class="st-icon-btn st-wi-del-btn" data-act="delete-one-book" data-book="${y(e)}" title="删除此世界书（需确认）">
                                <i class="fa-regular fa-trash-can"></i>
                            </button>
                        </div>
                    </article>`}).join(``):e.bookGrid.innerHTML=o.map(e=>{let r=O.globalActive.has(e),a=O.bookSelectMode&&O.selectedBooks.has(e),o=i.get(e)??[],s=t.get(e)??[],l=sl(e,o),u=ol(e,s,n,{maxChars:3}),d=O.hubFilter===`group`&&!!c;return`
                    <article class="st-wi-bcard${r?` is-global-on`:``}${a?` is-selected`:``}" data-book="${y(e)}" draggable="true">
                        <div class="st-wi-bcard-top">
                            <span class="st-wi-chkbox st-wi-bchk${a?` is-checked`:``}" aria-hidden="true">${a?`<i class="fa-solid fa-check"></i>`:``}</span>
                            <span class="st-wi-bcard-lamp${r?` is-on`:``}" title="${r?`全局已开启`:`未全局开启`}"></span>
                            <div class="st-wi-bcard-title" title="${y(e)}">${y(e)}</div>
                            <label class="st-wi-switch st-wi-bcard-sw" title="${r?`已全局开启（点击关闭）`:`未全局开启（点击全局开启）`}">
                                <input type="checkbox" data-act="toggle-global-chk" data-book="${y(e)}"${r?` checked`:``}>
                                <span></span>
                            </label>
                        </div>

                        <div class="st-wi-bcard-binds" aria-label="关联角色与来源">
                            ${u}
                        </div>

                        <div class="st-wi-bcard-tags">
                            ${l}
                            <button type="button" class="st-wi-bcard-addgrp" data-act="assign-book-groups" data-book="${y(e)}" title="管理本书所属分组">
                                <i class="fa-solid fa-plus"></i> 分组
                            </button>
                        </div>

                        <div class="st-wi-bcard-foot">
                            <span class="st-wi-bcard-hint">${r?`已全局开启 · `:``}点击编辑条目</span>
                            <div class="st-wi-bcard-ops">
                                ${d?`<button type="button" class="st-icon-btn" data-act="remove-book-group" data-book="${y(e)}" data-group-id="${y(c.id)}" title="移出当前分组「${y(c.name)}」">
                                               <i class="fa-solid fa-folder-minus"></i>
                                           </button>`:``}
                                <button type="button" class="st-icon-btn" data-act="export-one-book" data-book="${y(e)}" title="导出 JSON">
                                    <i class="fa-solid fa-download"></i>
                                </button>
                                <button type="button" class="st-icon-btn st-wi-del-btn" data-act="delete-one-book" data-book="${y(e)}" title="删除此世界书（需确认）">
                                    <i class="fa-regular fa-trash-can"></i>
                                </button>
                            </div>
                        </div>
                    </article>`}).join(``);ll(o)}function ll(e=cr()){cl();let t=O.els?.bookBatchBar;if(!t)return;let n=O.bookSelectMode;if(t.hidden=!n,!n)return;let r=[...O.selectedBooks].filter(e=>O.books.includes(e)).length,i=e.length>0&&e.every(e=>O.selectedBooks.has(e)),a=O.hubFilter===`group`&&!!O.hubGroupId;t.innerHTML=`
        <div class="st-wi-bbar-left">
            <span class="st-wi-bbar-badge">
                <i class="fa-solid fa-check-double"></i>
                已选 <strong>${r}</strong> 本
            </span>
            <button type="button" class="st-wi-link-btn" data-bbar="select-all">${i?`取消全选`:`全选(${e.length})`}</button>
            <button type="button" class="st-wi-link-btn" data-bbar="invert">反选</button>
            ${r>0?`<button type="button" class="st-wi-link-btn" data-bbar="clear">清空</button>`:``}
            <span class="st-wi-bbar-hint"><i class="fa-solid fa-up-down-left-right"></i> 可拖动世界书到左侧分组、已开启列表或上方删除区</span>
        </div>
        <div class="st-wi-bbar-ops">
            <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-bbar="global-on"${r===0?` disabled`:``}>
                <i class="fa-solid fa-toggle-on"></i><span>批量开启</span>
            </button>
            <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-bbar="global-off"${r===0?` disabled`:``}>
                <i class="fa-solid fa-toggle-off"></i><span>批量关闭</span>
            </button>
            <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-bbar="groups"${r===0?` disabled`:``}>
                <i class="fa-solid fa-folder-tree"></i><span>分组</span>
            </button>
            ${a?`<button type="button" class="st-btn st-btn-ghost st-btn-xs" data-bbar="remove-cur-group"${r===0?` disabled`:``}>
                           <i class="fa-solid fa-folder-minus"></i><span>移出本组</span>
                       </button>`:``}
            <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-bbar="export"${r===0?` disabled`:``}>
                <i class="fa-solid fa-download"></i><span>导出</span>
            </button>
            <button type="button" class="st-btn st-btn-danger st-btn-xs" data-bbar="delete"${r===0?` disabled`:``}>
                <i class="fa-solid fa-trash-can"></i><span>删除${r>0?`(${r})`:``}</span>
            </button>
            <button type="button" class="st-btn st-btn-primary st-btn-xs" data-bbar="exit">完成</button>
        </div>`}function Y(){q(),J()}function X(){let e=O.els?.edBanner;if(!e)return;let t=O.selectedBook,n=!!t&&O.globalActive.has(t),r=P().length,i=t?x(t):[],a=t?I().get(t)??[]:[];e.innerHTML=`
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
            <button type="button" class="st-btn st-btn-ghost st-wi-close-btn" data-act="close-studio" title="退出世界书">
                <i class="fa-solid fa-xmark"></i><span>关闭</span>
            </button>
        </div>`,O.els?.edMobTitle&&(O.els.edMobTitle.textContent=t||`世界书`)}function ul(e){let t=O.els?.entryList;if(!t||e==null)return null;let n=Number(e);return Number.isFinite(n)?t.querySelector(`.st-wi-eitem[data-uid="${n}"]`):null}function dl(){O.entryMeasureRaf&&(window.cancelAnimationFrame(O.entryMeasureRaf),O.entryMeasureRaf=0)}function eu(){let e=O.els;if(!e?.collapseGroupsBtn||!e.entryList)return;if(!l().wiGroupByPos){e.collapseGroupsBtn.hidden=!0;return}let t=[...e.entryList.querySelectorAll(`.st-wi-group`)];if(t.length<=1){e.collapseGroupsBtn.hidden=!0;return}let n=t.every(e=>e.classList.contains(`is-collapsed`));e.collapseGroupsBtn.hidden=!1,e.collapseGroupsBtn.title=n?`展开全部位置分组`:`折叠全部位置分组`,e.collapseGroupsBtn.innerHTML=n?`<i class="fa-solid fa-angles-down"></i>`:`<i class="fa-solid fa-angles-up"></i>`}function tu(){O.entryMeasureRaf=0;let e=O.els?.entryList;if(!e||!e.isConnected||e.clientHeight<=0)return;let t=e.getBoundingClientRect();if(t.height<=0||t.width<=0)return;let n=null;if(e.scrollTop<=4&&(n=e.querySelector(`.st-wi-group:not(.is-collapsed) .st-wi-eitem, :scope > .st-wi-eitem`)),!n)for(let r of e.querySelectorAll(`.st-wi-eitem`)){if(r.closest(`.st-wi-group.is-collapsed`))continue;let e=r.getBoundingClientRect();if(e.height>0&&e.bottom>t.top&&e.top<t.bottom){n=r;break}}if(!n)return;let r=getComputedStyle(n),i=(parseFloat(r.paddingTop)||0)+(parseFloat(r.paddingBottom)||0),a=(parseFloat(r.borderTopWidth)||0)+(parseFloat(r.borderBottomWidth)||0),o=n.getBoundingClientRect().height-i-a;if(Number.isFinite(o)&&o>=20&&o<=180){let t=Math.round(o*100)/100;Math.abs(t-O.entryMeasuredContentH)>=.5&&(O.entryMeasuredContentH=t,e.style.setProperty(`--st-wi-eitem-ch`,`${t}px`))}}function nu(e){let t=O.els?.entryList;if(!t)return null;let n=e==null?null:Number(e),r=n!==null&&Number.isFinite(n);for(let e of t.querySelectorAll(`.st-wi-eitem.is-active`))r&&Number(e.dataset.uid)===n||e.classList.remove(`is-active`);if(!r)return null;let i=ul(n);return i?(i.classList.add(`is-active`),i):(Z(),ul(n))}function ru(e){let t=ul(e);if(!t)return;let n=t.closest(`.st-wi-group.is-collapsed`);if(n){let e=n.dataset.wiGroup;e&&O.collapsedGroups.delete(e),n.classList.remove(`is-collapsed`),eu()}t.scrollIntoView?.({block:`nearest`,behavior:`auto`})}function iu(e){if(!e)return()=>{};let t=t=>{if(!(O.layer===`editor`&&window.innerWidth>ue&&O.els?.entryList?.isConnected)||O.entrySelectMode||O.entryDragCleanup||O.delModalOpen||O.groupModalOpen||O.transferModalOpen||O.applyOrderModalOpen||document.querySelector(`dialog[open], .popup[open]`))return;let n=t.target;if(n instanceof HTMLElement&&n.closest(`input, textarea, select, [contenteditable="true"]`)||t.altKey||t.ctrlKey||t.metaKey||t.shiftKey||t.key!==`ArrowDown`&&t.key!==`ArrowUp`)return;let r=[...e.querySelectorAll(`.st-wi-eitem`)].filter(e=>!e.closest(`.st-wi-group.is-collapsed`));if(r.length===0)return;t.preventDefault();let i=r.findIndex(e=>Number(e.dataset.uid)===O.selectedUid),a;a=i<0?t.key===`ArrowDown`?0:r.length-1:t.key===`ArrowDown`?Math.min(r.length-1,i+1):Math.max(0,i-1);let o=Number(r[a]?.dataset.uid);Number.isFinite(o)&&o!==O.selectedUid&&(O.selectedUid=o,O.contentExpanded=tr(),nu(o),ru(o),Q(),O.mobEdPane=`editor`,z())};return e.addEventListener(`keydown`,t),()=>{e.removeEventListener(`keydown`,t)}}function au(){let e=O.els;if(e){if(e.studio.classList.toggle(`is-wi-entry-selecting`,O.entrySelectMode),e.entrySelectBtn&&(e.entrySelectBtn.classList.toggle(`is-active`,O.entrySelectMode),e.entrySelectBtn.innerHTML=O.entrySelectMode?`<i class="fa-solid fa-check-double"></i><span>退出</span>`:`<i class="fa-regular fa-square-check"></i><span>多选</span>`),e.entryList)for(let t of e.entryList.querySelectorAll(`.st-wi-eitem`)){let e=Number(t.dataset.uid),n=O.entrySelectMode&&O.selectedEntryUids.has(e);if(n!==t.classList.contains(`is-selected`)){t.classList.toggle(`is-selected`,n);let e=t.querySelector(`.st-wi-echk`);e&&(e.classList.toggle(`is-checked`,n),e.innerHTML=n?`<i class="fa-solid fa-check"></i>`:``)}}uu(O.entrySelectMode?L():[])}}function ou(e,t){if(!t)return e.map(e=>Number(e.uid));let n=new Map;for(let t of e){let e=sn(t);n.has(e.key)||n.set(e.key,{...e,items:[]}),n.get(e.key).items.push(t)}let r=[...n.values()].sort((e,t)=>e.rank-t.rank),i=[];for(let e of r)for(let t of e.items)i.push(Number(t.uid));return i}function su(e,{sortId:t=`priority`}={}){let n=Number(e.uid),r=(e.key??[]).filter(Boolean).slice(0,3),i=String(e.content??``).length,a=j(e.probability,100),o=e.useProbability!==!1&&a<100||t===`prob_asc`||t===`prob_desc`,s=t===`uid_asc`||t===`uid_desc`;return`
                <span class="st-wi-epos">${y(dt(e))}</span>
                ${o?`<span class="st-wi-emeta" title="触发概率">${a}%</span>`:``}
                ${s?`<span class="st-wi-emeta" title="条目 UID">UID ${n}</span>`:``}
                <span class="st-wi-elen">${i}字</span>
                ${r.length>0?`<span class="st-wi-ekey-inline">${y(r.join(` · `))}</span>`:``}`}function cu(e){let t=O.els;if(!t?.entryList||!O.selectedBook||O.loadingBook)return!1;let n=Number(e),r=Number.isFinite(n)?O.bookData?.entries?.[n]:null;if(!r)return Z(),!1;let i=ul(n),a=l(),o=it.some(e=>e.id===a.wiSort)?a.wiSort:`priority`,s=!!a.wiGroupByPos,c=o===`custom`,u=P(),d=L(),f=ou(d,s),p=[...t.entryList.querySelectorAll(`.st-wi-eitem`)],m=f.indexOf(n);if(!i||m<0||p.length!==f.length||s&&(i.closest(`.st-wi-group`)?.dataset.wiGroup??``)!==sn(r).key)return Z(),!1;let h=p.indexOf(i);if(h!==m)return Z(),!1;let g=h>0?Number(p[h-1].dataset.uid):null,_=h<p.length-1?Number(p[h+1].dataset.uid):null,v=m>0?f[m-1]:null,y=m<f.length-1?f[m+1]:null;if(g!==v||_!==y)return Z(),!1;let b=n===O.selectedUid,x=O.entrySelectMode&&O.selectedEntryUids.has(n),S=rn(r),C=j(r.order,100),w=`${S.label}${r.disable?`（未开启）`:``} · 点击切换触发方式`,ee=c?`拖动调整顺序`:`拖动调整顺序（将切换为自定义排序）`;i.classList.toggle(`is-active`,b),i.classList.toggle(`is-selected`,x),i.classList.toggle(`is-disabled`,!!r.disable);let te=i.querySelector(`.st-wi-echk`);te&&(te.classList.toggle(`is-checked`,x),te.innerHTML=x?`<i class="fa-solid fa-check"></i>`:``);let T=i.querySelector(`.st-wi-edrag`);T&&(T.classList.toggle(`is-prominent`,c),T.title=ee);let ne=i.querySelector(`.st-wi-lamp-btn`);if(ne){ne.title=w;let e=ne.querySelector(`.st-wi-lamp`);e&&(e.className=`st-wi-lamp ${S.lampClass}`)}let re=i.querySelector(`.st-wi-ename`);re&&(re.textContent=ut(r));let ie=i.querySelector(`.st-wi-eorder`);ie&&(ie.title=`顺序 (Order) #${C}`,ie.textContent=`#${C}`);let ae=i.querySelector(`input[data-act="toggle-entry"]`);if(ae){let e=!r.disable;ae.checked!==e&&(ae.checked=e);let t=ae.closest(`.st-wi-switch`);t&&(t.title=r.disable?`点击开启`:`点击关闭`)}let oe=i.querySelector(`.st-wi-eitem-sub`);return oe&&(oe.innerHTML=su(r,{sortId:o})),t.entryCount&&(t.entryCount.textContent=`${d.length} / ${u.length}`),!0}function lu(e,{sortId:t=`priority`,isCustomSort:n=!1}={}){let r=Number(e.uid),i=r===O.selectedUid,a=O.entrySelectMode&&O.selectedEntryUids.has(r),o=rn(e),s=j(e.order,100),c=`${o.label}${e.disable?`（未开启）`:``} · 点击切换触发方式`,l=n?`拖动调整顺序`:`拖动调整顺序（将切换为自定义排序）`;return`
        <div class="st-wi-eitem${i?` is-active`:``}${a?` is-selected`:``}${e.disable?` is-disabled`:``}" data-uid="${r}">
            <div class="st-wi-eitem-top">
                <span class="st-wi-chkbox st-wi-echk${a?` is-checked`:``}" aria-hidden="true">${a?`<i class="fa-solid fa-check"></i>`:``}</span>
                <span class="st-wi-edrag${n?` is-prominent`:``}" title="${l}" aria-label="拖动排序"><i class="fa-solid fa-grip-vertical"></i></span>
                <button type="button" class="st-wi-lamp-btn" data-act="cycle-entry-strategy" data-uid="${r}" title="${c}">
                    <span class="st-wi-lamp ${o.lampClass}"></span>
                </button>
                <span class="st-wi-ename">${y(ut(e))}</span>
                <span class="st-wi-eorder" title="顺序 (Order) #${s}">#${s}</span>
                <label class="st-wi-switch" title="${e.disable?`点击开启`:`点击关闭`}">
                    <input type="checkbox" data-act="toggle-entry" data-uid="${r}"${e.disable?``:` checked`}>
                    <span></span>
                </label>
            </div>
            <div class="st-wi-eitem-sub">${su(e,{sortId:t})}
            </div>
        </div>`}function uu(e){let t=O.els?.entryBatchBar;if(!t||(t.hidden=!O.entrySelectMode,!O.entrySelectMode))return;let n=O.selectedEntryUids.size,r=e.map(e=>Number(e.uid)),i=r.length>0&&r.every(e=>O.selectedEntryUids.has(e));t.innerHTML=`
        ${O.entryBatchPosOpen&&n>0?`<div class="st-wi-ebpos-panel">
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
            <button type="button" class="st-wi-mini-btn${O.entryBatchPosOpen?` is-active`:``}" data-ebar="pos"${n===0?` disabled`:``}>位置/深度</button>
            <button type="button" class="st-wi-mini-btn" data-ebar="copy-to-book"${n===0?` disabled`:``} title="复制到其他世界书">复制到…</button>
            <button type="button" class="st-wi-mini-btn" data-ebar="move-to-book"${n===0?` disabled`:``} title="移动到其他世界书">移动到…</button>
            <button type="button" class="st-wi-mini-btn" data-ebar="duplicate"${n===0?` disabled`:``} title="在本书内复制">复制</button>
            <button type="button" class="st-wi-mini-btn is-danger" data-ebar="delete"${n===0?` disabled`:``}>删除</button>
        </div>`}function du(e){let t=O.els?.sortSelect;if(!t)return;let n=e?`组内 · `:``;for(let e of t.options){let t=it.find(t=>t.id===e.value);if(t){let r=`${n}${t.label}`;e.textContent!==r&&(e.textContent=r)}}t.title=e?`排序仅作用于各位置分组内部`:`条目排序方式`}function Z({resetScroll:e=!1}={}){let t=O.els;if(!t)return;let n=e?0:t.entryList.scrollTop,r=l(),i=it.some(e=>e.id===r.wiSort)?r.wiSort:`priority`,a=!!r.wiGroupByPos,o=i===`custom`;du(a),t.sortSelect.value=i,t.groupToggle.classList.toggle(`is-active`,a),t.groupToggle.title=a?`当前按注入位置分组，点击切换为列表显示`:`按注入位置分组显示`,t.studio.classList.toggle(`is-wi-entry-selecting`,O.entrySelectMode),t.studio.classList.toggle(`is-wi-custom-sort`,o),t.entrySelectBtn&&(t.entrySelectBtn.classList.toggle(`is-active`,O.entrySelectMode),t.entrySelectBtn.innerHTML=O.entrySelectMode?`<i class="fa-solid fa-check-double"></i><span>退出</span>`:`<i class="fa-regular fa-square-check"></i><span>多选</span>`);for(let e of t.filterBtns)e.classList.toggle(`is-active`,e.dataset.ef===O.entryFilter);if(!O.selectedBook){t.entryCount.textContent=``,t.collapseGroupsBtn&&(t.collapseGroupsBtn.hidden=!0),t.entryList.innerHTML=`<div class="st-wi-empty-sm">返回书库选择一本世界书</div>`,t.entryList.scrollTop=0,uu([]);return}if(O.loadingBook){t.entryCount.textContent=``,t.collapseGroupsBtn&&(t.collapseGroupsBtn.hidden=!0),t.entryList.innerHTML=`<div class="st-wi-empty-sm"><i class="fa-solid fa-spinner fa-spin"></i> 正在加载条目…</div>`,t.entryList.scrollTop=0,uu([]);return}let s=P(),c=L();if(t.entryCount.textContent=`${c.length} / ${s.length}`,c.length===0){t.collapseGroupsBtn&&(t.collapseGroupsBtn.hidden=!0),t.entryList.innerHTML=`<div class="st-wi-empty-sm">${s.length===0?`这本世界书还是空的，点上方「+ 新增」创建条目`:`没有符合当前筛选条件的条目`}</div>`,t.entryList.scrollTop=0,uu([]);return}let u={sortId:i,isCustomSort:o};if(!a)t.collapseGroupsBtn&&(t.collapseGroupsBtn.hidden=!0),t.entryList.innerHTML=c.map(e=>lu(e,u)).join(``);else{let e=new Map;for(let t of c){let n=sn(t);e.has(n.key)||e.set(n.key,{...n,items:[]}),e.get(n.key).items.push(t)}let n=[...e.values()].sort((e,t)=>e.rank-t.rank);t.entryList.innerHTML=n.map(e=>`
                    <div class="st-wi-group${O.collapsedGroups.has(e.key)?` is-collapsed`:``}" data-wi-group="${y(e.key)}">
                        <button type="button" class="st-wi-group-head" data-group-key="${y(e.key)}">
                            <i class="fa-solid fa-chevron-down"></i>
                            <span class="st-wi-group-name">${y(e.label)}</span>
                            <span class="st-wi-group-cnt">${e.items.length}</span>
                        </button>
                        <div class="st-wi-group-body">
                            ${e.items.map(e=>lu(e,u)).join(``)}
                        </div>
                    </div>`).join(``),eu()}if(e)t.entryList.scrollTop=0;else if(n>0){let e=Math.max(0,t.entryList.scrollHeight-t.entryList.clientHeight);t.entryList.scrollTop=Math.min(n,e)}O.entryMeasuredContentH>0||O.entryMeasureRaf||(O.entryMeasureRaf=window.requestAnimationFrame(tu)),uu(c)}function Q(){let e=O.els?.editor;if(!e)return;if(!O.selectedBook){e.innerHTML=`
            <div class="st-wi-placeholder"><i class="fa-solid fa-book-atlas"></i><p>请先选择一本世界书</p></div>`;return}let t=O.selectedUid===null?null:O.bookData?.entries?.[O.selectedUid];if(!t){e.innerHTML=`
            <div class="st-wi-placeholder"><i class="fa-regular fa-file-lines"></i><p>在左侧选择一条设定，或点击「+ 新增」创建条目</p></div>`;return}let n=nn(t),r=!t.disable,i=Number(t.position??0),a=String(t.content??``),o=e=>e==null?`null`:e?`true`:`false`,s=!!t.delayUntilRecursion;e.innerHTML=`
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
                <span class="st-wi-save-status" data-state="${O.saveStatus}">已保存</span>
                <button type="button" class="st-icon-btn" data-act="copy-entry-to-book" title="复制到其他世界书"><i class="fa-solid fa-file-export"></i></button>
                <button type="button" class="st-icon-btn" data-act="move-entry-to-book" title="移动到其他世界书"><i class="fa-solid fa-right-from-bracket"></i></button>
                <button type="button" class="st-icon-btn" data-act="dup-entry" title="在本书内复制条目"><i class="fa-regular fa-copy"></i></button>
                <button type="button" class="st-icon-btn st-wi-del-btn" data-act="del-entry" title="删除此条目（需确认）"><i class="fa-regular fa-trash-can"></i></button>
            </div>
        </div>

        <div class="st-wi-ed-scroll">
            <div class="st-wi-card st-wi-cfg-card">
                <div class="st-wi-grid-2">
                    <label class="st-wi-field">
                        <span>主关键词（逗号分隔）</span>
                        <input type="text" data-field="key" value="${y((t.key??[]).join(`, `))}" placeholder="例如：克鲁克森林, 艾尔哈特, 魔法">
                    </label>
                    <div class="st-wi-field">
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
                        <input type="number" data-field="order" value="${j(t.order,100)}">
                    </label>
                    ${i===7?`<label class="st-wi-field st-wi-outlet-field">
                                   <span>Outlet 出口名称（{{outlet::名称}}）</span>
                                   <input type="text" data-field="outletName" value="${y(t.outletName??``)}" placeholder="输入 Outlet 名称…">
                               </label>`:`<label class="st-wi-field${i===4?``:` is-dim`}">
                                   <span>深度 (@D)</span>
                                   <input type="number" min="0" data-field="depth" value="${j(t.depth,4)}"${i===4?``:` disabled`}>
                               </label>
                               <label class="st-wi-field${i===4?``:` is-dim`}">
                                   <span>注入角色</span>
                                   <select data-field="role"${i===4?``:` disabled`}>
                                       ${et.map(e=>`<option value="${e.value}"${Number(t.role??0)===e.value?` selected`:``}>${e.short}</option>`).join(``)}
                                   </select>
                               </label>`}
                    <label class="st-wi-field">
                        <span>概率 (%)</span>
                        <input type="number" min="0" max="100" data-field="probability" value="${j(t.probability,100)}">
                    </label>
                </div>

                <details class="st-wi-adv">
                    <summary><i class="fa-solid fa-sliders"></i> 高级触发设置</summary>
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
                    <span class="st-wi-content-title"><i class="fa-regular fa-file-lines"></i> 设定正文内容</span>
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
        </div>`,requestAnimationFrame(()=>tl()),a.trim()?ar(t.uid,a,{immediate:!0}):ir()}function $(){O.els&&(O.layer===`hub`?Y():(X(),Z()))}function ed(e,{cssVar:t,prefKey:n,min:r,max:i,getAnchorLeft:a}){if(!e)return;let o=e=>{let n=Math.max(r,Math.min(i,Math.round(e)));return O.els?.studio&&O.els.studio.style.setProperty(t,`${n}px`),n};o(l()[n]),e.addEventListener(`pointerdown`,t=>{t.preventDefault(),e.classList.add(`is-dragging`),e.setPointerCapture?.(t.pointerId);let r=a(),i=l()[n],s=e=>{i=o(e.clientX-r)},c=()=>{e.classList.remove(`is-dragging`),window.removeEventListener(`pointermove`,s),window.removeEventListener(`pointerup`,c),v(n,i)};window.addEventListener(`pointermove`,s),window.addEventListener(`pointerup`,c)})}function td(){let e=O.draggingBooks.length>0,t=O.draggingGroupIds.length>0;O.draggingBooks=[],O.draggingGroupIds=[],document.body.classList.remove(`st-dragging-wi-book`,`st-dragging-wi-group`),O.els?.studio?.querySelectorAll(`.is-dragging, .is-drop-over, .is-drop-before, .is-drop-after`).forEach(e=>e.classList.remove(`is-dragging`,`is-drop-over`,`is-drop-before`,`is-drop-after`)),e?(q(),ll()):t&&rl()}async function nd(){O.els&&(await lr(),$(),O.groupModalOpen&&W(),O.transferModalOpen&&ic())}async function rd(t,{bookName:r=``,onOpenLegacy:i,onClose:o,onOpenBatchImport:s,onOpenCharDetail:c}={}){ad(),O.host=t,O.onOpenLegacy=i??null,O.onClose=o??null,O.onOpenBatchImport=s??null,O.onOpenCharDetail=c??null;let d=l();O.bookSort=d.wiBookSort||`name_asc`,O.bookView=d.wiBookView===`list`?`list`:`grid`,O.hideBound=!!d.wiHideBound,O.layer=`hub`,O.mobEdPane=`entries`,t.innerHTML=`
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
                        <button type="button" class="st-btn st-btn-ghost st-wi-legacy-btn" data-act="legacy-wi">
                            <i class="fa-solid fa-sliders"></i> 全局扫描设置
                        </button>
                    </div>
                    <div class="st-col-resizer st-wi-resizer-books" title="拖动调整分组栏宽度" aria-hidden="true"><span></span></div>
                </aside>

                <section class="st-wi-hub-main">
                    <header class="st-wi-hub-head">
                        <div class="st-wi-hub-heading">
                            <button type="button" class="st-wi-mob-gbtn" data-act="toggle-gside" title="打开世界书分组与分类侧栏">
                                <i class="fa-solid fa-layer-group"></i>
                                <span>分组</span>
                                <em class="st-wi-mob-gcnt" hidden>0</em>
                            </button>
                            <h2 class="st-wi-hub-title">全部世界书</h2>
                            <span class="st-wi-hub-count"></span>
                            <button type="button" class="st-wi-select-btn" data-act="toggle-book-select" title="多选世界书">
                                <i class="fa-regular fa-square-check"></i><span>多选</span>
                            </button>
                        </div>

                        <div class="st-wi-hub-tools-wrap">
                            <input type="search" class="st-wi-book-search" placeholder="搜索世界书、分组或角色…" autocomplete="off" spellcheck="false">
                            <div class="st-wi-hub-tools">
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
                                <button type="button" class="st-btn st-btn-primary st-btn-xs st-wi-new-btn" data-act="new-book" title="新建世界书">
                                    <i class="fa-solid fa-plus"></i><span>新建</span>
                                </button>
                                <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-act="import-book" title="批量导入世界书">
                                    <i class="fa-solid fa-file-arrow-up"></i><span>导入</span>
                                </button>
                                <button type="button" class="st-btn st-btn-ghost st-wi-close-btn" data-act="close-studio" title="退出世界书">
                                    <i class="fa-solid fa-xmark"></i><span>关闭</span>
                                </button>
                            </div>
                        </div>
                    </header>

                    <div class="st-wi-mob-chips" aria-label="分类快捷切换"></div>
                    <div class="st-wi-preset-bar" hidden></div>
                    <div class="st-wi-group-banner" hidden></div>
                    <div class="st-wi-active-strip" aria-label="正在打开的全局世界书"></div>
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

                <nav class="st-wi-ed-mob-bar" aria-label="世界书导航">
                    <button type="button" class="st-btn st-btn-ghost st-wi-mob-back" data-act="back-hub">
                        <i class="fa-solid fa-arrow-left"></i> 书库
                    </button>
                    <div class="st-wi-mob-tabs">
                        <button type="button" class="st-wi-mob-tab is-active" data-ed-mob-pane="entries">条目</button>
                        <button type="button" class="st-wi-mob-tab" data-ed-mob-pane="editor">编辑</button>
                    </div>
                    <button type="button" class="st-btn st-btn-ghost st-wi-mob-close" data-act="close-studio">
                        <i class="fa-solid fa-xmark"></i>
                    </button>
                </nav>

                <div class="st-wi-ed-split">
                    <section class="st-wi-col-entries">
                        <div class="st-wi-col-head">
                            <div class="st-wi-cur-book">
                                <span class="st-wi-cur-book-title">条目总览</span>
                                <span class="st-wi-entry-count"></span>
                            </div>
                            <div class="st-wi-book-actions">
                                <button type="button" class="st-icon-btn st-wi-etool-btn" data-act="backfill-memos" title="用主关键词自动补全空标题">
                                    <i class="fa-solid fa-notes-medical"></i>
                                </button>
                                <button type="button" class="st-icon-btn st-wi-etool-btn" data-act="apply-order" title="应用当前排序为顺序 (Order)">
                                    <i class="fa-solid fa-arrow-down-9-1"></i>
                                </button>
                                <button type="button" class="st-wi-head-pill st-wi-eselect-btn" data-act="toggle-entry-select" title="多选条目">
                                    <i class="fa-regular fa-square-check"></i><span>多选</span>
                                </button>
                                <button type="button" class="st-btn st-btn-primary st-btn-xs" data-act="new-entry">
                                    <i class="fa-solid fa-plus"></i> 新增
                                </button>
                            </div>
                        </div>

                        <div class="st-wi-entry-tools">
                            <input type="search" class="st-wi-entry-search" placeholder="搜索标题、关键词、正文或 UID…" autocomplete="off" spellcheck="false">
                            <div class="st-wi-sort-row">
                                <select class="st-wi-pos-sel" title="按注入位置/深度筛选">
                                    ${at.map(e=>`<option value="${e.id}">${e.label}</option>`).join(``)}
                                </select>
                                <select class="st-wi-sort-sel" title="条目排序方式">
                                    ${it.map(e=>`<option value="${e.id}">${e.label}</option>`).join(``)}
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
        </div>`;let f=t.querySelector(`.st-wi-studio`),h=f.querySelector(`.st-wi-gcol`),g=f.querySelector(`.st-wi-col-entries`);O.unbindSwipe?.(),O.unbindSwipe=te(f,{maxWidth:768,isOpen:()=>!!O.els?.studio?.classList.contains(`is-gside-open`),canOpen:()=>O.layer===`hub`&&!document.querySelector(`#st-wi-group-modal.is-open, #st-wi-transfer-modal.is-open, #st-wi-apply-order-modal.is-open, #st-wi-del-modal.is-open`),canClose:()=>O.layer===`hub`,onOpen:()=>B(!0),onClose:()=>B(!1)}),O.els={studio:f,gcol:h,gveil:f.querySelector(`.st-wi-gveil`),groupScroll:f.querySelector(`.st-wi-gcol-scroll`),groupBatchBar:f.querySelector(`.st-wi-gcol-batch-bar`),hubTitle:f.querySelector(`.st-wi-hub-title`),hubCount:f.querySelector(`.st-wi-hub-count`),bookSelectBtn:f.querySelector(`.st-wi-select-btn`),bookSearch:f.querySelector(`.st-wi-book-search`),hideBoundBtn:f.querySelector(`.st-wi-hidebound-btn`),bookViewBtns:[...f.querySelectorAll(`[data-wi-view]`)],bookSortSelect:f.querySelector(`.st-wi-book-sort`),mobGbtnCnt:f.querySelector(`.st-wi-mob-gcnt`),mobChips:f.querySelector(`.st-wi-mob-chips`),presetBar:f.querySelector(`.st-wi-preset-bar`),groupBanner:f.querySelector(`.st-wi-group-banner`),activeStrip:f.querySelector(`.st-wi-active-strip`),bookGrid:f.querySelector(`.st-wi-book-grid`),bookBatchBar:f.querySelector(`.st-wi-book-batch-bar`),bookTrashDock:f.querySelector(`.st-wi-trash-dock`),edBanner:f.querySelector(`.st-wi-ed-banner`),edMobBack:f.querySelector(`.st-wi-mob-back`),edMobTabs:[...f.querySelectorAll(`[data-ed-mob-pane]`)],entrySelectBtn:f.querySelector(`.st-wi-eselect-btn`),entryCount:f.querySelector(`.st-wi-entry-count`),entrySearch:f.querySelector(`.st-wi-entry-search`),posSelect:f.querySelector(`.st-wi-pos-sel`),sortSelect:f.querySelector(`.st-wi-sort-sel`),groupToggle:f.querySelector(`.st-wi-grp-btn`),collapseGroupsBtn:f.querySelector(`.st-wi-grp-all-btn`),filterBtns:[...f.querySelectorAll(`[data-ef]`)],entryList:f.querySelector(`.st-wi-entry-list`),entryBatchBar:f.querySelector(`.st-wi-entry-batch-bar`),editor:f.querySelector(`.st-wi-ed-wrap`)},ed(f.querySelector(`.st-wi-resizer-books`),{cssVar:`--st-wi-books-w`,prefKey:`wiBooksWidth`,min:184,max:360,getAnchorLeft:()=>h.getBoundingClientRect().left}),ed(f.querySelector(`.st-wi-resizer-entries`),{cssVar:`--st-wi-entries-w`,prefKey:`wiEntriesWidth`,min:220,max:500,getAnchorLeft:()=>g.getBoundingClientRect().left});let y=f.querySelector(`.st-wi-col-editor`);if(y&&typeof ResizeObserver==`function`){let e=0;O.editorResizeObserver?.disconnect(),O.editorResizeObserver=new ResizeObserver(t=>{let n=Math.round(t[0]?.contentRect?.width??0);n>0&&n!==e&&(e=n,tl())}),O.editorResizeObserver.observe(y)}st(O.els.bookGrid,{selector:`.st-wi-bcard`,ignoreSelector:`button, input, label, a`,onTrigger:e=>{let t=e.dataset.book;t&&(O.suppressBookClickUntil=Date.now()+550,O.bookSelectMode?ts(t):uo(t))}}),st(O.els.groupScroll,{selector:`.st-wi-gitem`,ignoreSelector:`button, input, label`,onTrigger:e=>{let t=e.dataset.hubGroup;t&&(O.suppressGroupClickUntil=Date.now()+550,O.groupSelectMode?is(t):ns(t))}}),st(O.els.entryList,{selector:`.st-wi-eitem`,ignoreSelector:`button, input, label, .st-wi-edrag`,onTrigger:e=>{let t=Number(e.dataset.uid);Number.isFinite(t)&&(O.suppressEntryClickUntil=Date.now()+550,O.entrySelectMode?ss(t):as(t))}}),el(O.els.entryList),O.entryListKeyCleanup=iu(O.els.entryList),O.els.bookGrid.addEventListener(`error`,e=>{let t=e.target;t instanceof HTMLImageElement&&t.classList.contains(`st-wi-bchar-av`)&&(t.style.display=`none`)},!0),O.els.bookSearch.addEventListener(`input`,()=>{O.bookQuery=O.els.bookSearch.value,window.clearTimeout(O.bookSearchTimer),O.bookQuery.trim()?O.bookSearchTimer=window.setTimeout(()=>{O.bookSearchTimer=0,J()},le):(O.bookSearchTimer=0,J())}),O.els.bookSortSelect.addEventListener(`change`,()=>{O.bookSort=O.els.bookSortSelect.value,v(`wiBookSort`,O.bookSort),J()}),O.els.entrySearch.addEventListener(`input`,()=>{O.entryQuery=O.els.entrySearch.value,window.clearTimeout(O.entrySearchTimer),O.entryQuery.trim()?O.entrySearchTimer=window.setTimeout(()=>{O.entrySearchTimer=0,Z({resetScroll:!0})},le):(O.entrySearchTimer=0,Z({resetScroll:!0}))}),O.els.posSelect.addEventListener(`change`,()=>{O.posFilter=O.els.posSelect.value,Z({resetScroll:!0})}),O.els.sortSelect.addEventListener(`change`,()=>{v(`wiSort`,O.els.sortSelect.value),Z({resetScroll:!0})}),O.els.gveil?.addEventListener(`click`,()=>B(!1)),O.els.bookGrid.addEventListener(`dragstart`,e=>{let t=e.target.closest(`.st-wi-bcard`);if(!t||e.target.closest(`button, input, label`)){e.preventDefault();return}let n=t.dataset.book;if(!n){e.preventDefault();return}let r=O.bookSelectMode&&O.selectedBooks.has(n)?[...O.selectedBooks]:[n];if(O.draggingBooks=r,e.dataTransfer&&(e.dataTransfer.effectAllowed=`copyMove`,e.dataTransfer.setData(`application/x-st-wi-books`,JSON.stringify(r)),r.length>1)){let t=ot(`正在拖动 ${r.length} 本世界书`);try{e.dataTransfer.setDragImage(t,20,18)}catch{}}let i=new Set(r);O.els.bookGrid.querySelectorAll(`.st-wi-bcard`).forEach(e=>{i.has(e.dataset.book)&&e.classList.add(`is-dragging`)}),document.body.classList.add(`st-dragging-wi-book`),requestAnimationFrame(()=>{O.draggingBooks.length!==0&&(q(),ll())})}),O.els.groupScroll.addEventListener(`dragstart`,e=>{let t=e.target.closest(`.st-wi-gitem`);if(!t||e.target.closest(`button`)){e.preventDefault();return}let n=t.dataset.hubGroup;if(!n){e.preventDefault();return}let r=O.groupSelectMode&&O.selectedGroupIds.has(n)?[...O.selectedGroupIds]:[n];if(O.draggingGroupIds=r,e.dataTransfer&&(e.dataTransfer.effectAllowed=`move`,e.dataTransfer.setData(`application/x-st-wi-groups`,JSON.stringify(r)),r.length>1)){let t=ot(`正在拖动 ${r.length} 个分组`);try{e.dataTransfer.setDragImage(t,20,18)}catch{}}let i=new Set(r);O.els.groupScroll.querySelectorAll(`.st-wi-gitem`).forEach(e=>{i.has(e.dataset.hubGroup)&&e.classList.add(`is-dragging`)}),document.body.classList.add(`st-dragging-wi-group`),requestAnimationFrame(()=>{O.draggingGroupIds.length!==0&&rl()})}),O.winDragEndHandler=()=>td(),f.addEventListener(`dragend`,O.winDragEndHandler),window.addEventListener(`dragend`,O.winDragEndHandler);let x=e=>{if(O.draggingBooks.length>0)return[...O.draggingBooks];try{let t=JSON.parse(e.dataTransfer?.getData(`application/x-st-wi-books`)||`[]`);return Array.isArray(t)?t.filter(Boolean):[]}catch{return[]}},S=e=>{if(O.draggingGroupIds.length>0)return[...O.draggingGroupIds];try{let t=JSON.parse(e.dataTransfer?.getData(`application/x-st-wi-groups`)||`[]`);return Array.isArray(t)?t.filter(Boolean):[]}catch{return[]}},C=`[data-drop-wi-group], [data-drop-wi-create-group], [data-drop-wi-global]`;h.addEventListener(`dragover`,e=>{if(O.draggingBooks.length>0||document.body.classList.contains(`st-dragging-wi-book`)){let t=e.target.closest(C);if(h.querySelectorAll(`.is-drop-over`).forEach(e=>{e!==t&&e.classList.remove(`is-drop-over`)}),!t)return;e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect=`copy`),t.classList.add(`is-drop-over`)}else if(O.draggingGroupIds.length>0||document.body.classList.contains(`st-dragging-wi-group`)){let t=e.target.closest(`[data-drop-delete-wi="groups"]`),n=e.target.closest(`[data-drop-wi-group-order]`);if(h.querySelectorAll(`.is-drop-over, .is-drop-before, .is-drop-after`).forEach(e=>e.classList.remove(`is-drop-over`,`is-drop-before`,`is-drop-after`)),t){e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect=`move`),t.classList.add(`is-drop-over`);return}if(n&&!O.draggingGroupIds.includes(n.dataset.dropWiGroupOrder)){e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect=`move`);let t=n.getBoundingClientRect(),r=e.clientY>t.top+t.height/2;n.classList.add(r?`is-drop-after`:`is-drop-before`)}}}),h.addEventListener(`dragleave`,e=>{let t=e.target.closest(`${C}, [data-drop-delete-wi="groups"], [data-drop-wi-group-order]`);t&&!t.contains(e.relatedTarget)&&t.classList.remove(`is-drop-over`,`is-drop-before`,`is-drop-after`)}),h.addEventListener(`drop`,e=>{if(O.draggingGroupIds.length>0||document.body.classList.contains(`st-dragging-wi-group`)){let t=S(e),n=e.target.closest(`[data-drop-delete-wi="groups"]`),r=e.target.closest(`[data-drop-wi-group-order]`);if(t.length===0||!n&&!r)return;e.preventDefault(),e.stopPropagation();let i=r?e.clientY>r.getBoundingClientRect().top+r.getBoundingClientRect().height/2:!1,a=r?.dataset.dropWiGroupOrder;td(),n?la(t):a&&!t.includes(a)&&(b(t,a,i?`after`:`before`),q());return}let t=e.target.closest(C);if(!t)return;let n=x(e);if(n.length===0)return;if(e.preventDefault(),e.stopPropagation(),td(),t.dataset.dropWiGlobal){R(n,!0).then(e=>{e>0&&A(`success`,`已全局开启 ${e} 本世界书`)});return}if(t.dataset.dropWiCreateGroup){sa({attachBooks:n});return}let r=t.dataset.dropWiGroup;if(r){let e=a(r),t=u(r,n);t>0?A(`success`,`已将 ${t} 本世界书加入分组「${e?.name??``}」`):A(`info`,`所选世界书均已在分组「${e?.name??``}」中`),Y()}}),O.els.bookTrashDock?.addEventListener(`dragover`,e=>{(O.draggingBooks.length!==0||document.body.classList.contains(`st-dragging-wi-book`))&&(e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect=`move`),O.els.bookTrashDock.classList.add(`is-drop-over`))}),O.els.bookTrashDock?.addEventListener(`dragleave`,e=>{O.els.bookTrashDock.contains(e.relatedTarget)||O.els.bookTrashDock.classList.remove(`is-drop-over`)}),O.els.bookTrashDock?.addEventListener(`drop`,e=>{let t=x(e);t.length!==0&&(e.preventDefault(),e.stopPropagation(),td(),di(t))}),f.addEventListener(`click`,t=>{let n=t.target.closest(`[data-hub-group-color]`);if(n&&O.hubGroupId){_([O.hubGroupId],n.dataset.hubGroupColor||``),O.hubGroupColorOpen=!1,A(`success`,`分组颜色已更新`),Y();return}let r=t.target.closest(`[data-gbar-color]`);if(r){let e=[...O.selectedGroupIds];if(e.length>0){let t=_(e,r.dataset.gbarColor||``);O.groupBatchColorOpen=!1,t>0&&A(`success`,`已更新 ${t} 个分组颜色`),Y()}return}let i=t.target.closest(`[data-gbar]`)?.dataset.gbar;if(i){if(i===`exit`)return rs();if(i===`toggle-all`){let e=p();if(e.length>0&&e.every(e=>O.selectedGroupIds.has(e.id)))O.selectedGroupIds.clear();else for(let t of e)O.selectedGroupIds.add(t.id);q();return}if(i===`color`){O.groupBatchColorOpen=!O.groupBatchColorOpen,rl();return}let e=[...O.selectedGroupIds];if(e.length===0)return;if(i===`open-all`||i===`close-all`){let t=p().filter(t=>e.includes(t.id)).flatMap(e=>or(e)),n=i===`open-all`;R(t,n).then(e=>{e>0&&A(`success`,n?`已开启所选分组共 ${e} 本世界书`:`已关闭所选分组共 ${e} 本世界书`)});return}if(i===`delete`){la(e);return}}let o=t.target.closest(`[data-bbar]`)?.dataset.bbar;if(o){if(o===`exit`)return es();if(o===`clear`){O.selectedBooks.clear(),J();return}if(o===`select-all`){let e=cr();if(e.length>0&&e.every(e=>O.selectedBooks.has(e)))for(let t of e)O.selectedBooks.delete(t);else for(let t of e)O.selectedBooks.add(t);J();return}if(o===`invert`){for(let e of cr())O.selectedBooks.has(e)?O.selectedBooks.delete(e):O.selectedBooks.add(e);J();return}let t=[...O.selectedBooks].filter(e=>O.books.includes(e));if(t.length===0)return;if(o===`global-on`){R(t,!0).then(e=>{e>0&&A(`success`,`已批量开启 ${e} 本全局世界书`)});return}if(o===`global-off`){R(t,!1).then(e=>{e>0&&A(`success`,`已批量关闭 ${e} 本全局世界书`)});return}if(o===`groups`)return cs(t);if(o===`remove-cur-group`){if(O.hubFilter===`group`&&O.hubGroupId){let n=a(O.hubGroupId),r=e(O.hubGroupId,t);r>0&&A(`success`,`已将 ${r} 本世界书移出分组「${n?.name??``}」`),Y()}return}if(o===`export`)return void ui(t);if(o===`delete`)return void di(t)}let s=t.target.closest(`[data-ebar]`)?.dataset.ebar;if(s){if(s===`exit`)return os();if(s===`select-all`){let e=L().map(e=>Number(e.uid));if(e.length>0&&e.every(e=>O.selectedEntryUids.has(e)))for(let t of e)O.selectedEntryUids.delete(t);else for(let t of e)O.selectedEntryUids.add(t);au();return}if(s===`invert`){for(let e of L()){let t=Number(e.uid);O.selectedEntryUids.has(t)?O.selectedEntryUids.delete(t):O.selectedEntryUids.add(t)}au();return}if(s===`pos`){O.entryBatchPosOpen=!O.entryBatchPosOpen,uu(L());return}if(s===`close-pos`){O.entryBatchPosOpen=!1,uu(L());return}if(s===`apply-pos`){let e=O.els.entryBatchBar,t=e.querySelector(`.st-wi-ebpos-pos`)?.value??``,n=e.querySelector(`.st-wi-ebpos-depth`)?.value??``,r=e.querySelector(`.st-wi-ebpos-role`)?.value??``,i=e.querySelector(`.st-wi-ebpos-order`)?.value??``;so({position:t===``?null:Number(t),depth:n===``?null:Number(n),role:r===``?null:Number(r),order:i===``?null:Number(i)});return}if([`enable`,`disable`,`constant`,`keyword`,`vectorized`].includes(s)){oo(s);return}if(s===`copy-to-book`)return nc(`copy`,[...O.selectedEntryUids]);if(s===`move-to-book`)return nc(`move`,[...O.selectedEntryUids]);if(s===`duplicate`)return void co();if(s===`delete`)return void lo()}let c=t.target.closest(`[data-act]`);if(c){let n=c.dataset.act;if(n===`toggle-global-chk`||n===`toggle-entry`)return;if(n===`toggle-global`){t.stopPropagation(),dr(c.dataset.book);return}if(n===`toggle-group-global`){t.stopPropagation(),ei(c.dataset.groupId);return}if(n===`group-open-all`){t.stopPropagation(),ei(c.dataset.groupId,!0);return}if(n===`group-close-all`){t.stopPropagation(),ei(c.dataset.groupId,!1);return}if(n===`close-all-global`)return void ti();if(n===`undo-close-global`)return void ni();if(n===`open-book`)return void ai(c.dataset.book);if(n===`back-entries`)return ri(`entries`);if(n===`back-hub`)return void ii();if(n===`close-studio`)return void O.onClose?.();if(n===`toggle-gside`){B(!f.classList.contains(`is-gside-open`));return}if(n===`close-gside`)return B(!1);if(n===`toggle-book-select`){O.bookSelectMode?es():uo();return}if(n===`toggle-group-select`){O.groupSelectMode?rs():ns();return}if(n===`toggle-entry-select`){O.entrySelectMode?os():as();return}if(n===`new-group`)return void sa();if(n===`dismiss-group-guide`){O.groupGuideDismissed=!0,nl();return}if(n===`pick-group-books`){t.stopPropagation(),ls(c.dataset.groupId);return}if(n===`toggle-hide-bound`){O.hideBound=!O.hideBound,v(`wiHideBound`,O.hideBound),J();return}if(n===`remove-book-group`){t.stopPropagation();let n=c.dataset.book,r=c.dataset.groupId;if(n&&r){let t=a(r);e(r,[n])>0&&A(`success`,`已将「${n}」移出分组「${t?.name??``}」`),Y()}return}if(n===`rename-group`)return void ca(c.dataset.groupId);if(n===`delete-group`)return void la([c.dataset.groupId]);if(n===`toggle-hub-group-color`){O.hubGroupColorOpen=!O.hubGroupColorOpen,al();return}if(n===`assign-book-groups`){t.stopPropagation(),cs([c.dataset.book]);return}if(n===`export-one-book`){t.stopPropagation(),ui([c.dataset.book]);return}if(n===`delete-one-book`){t.stopPropagation(),di([c.dataset.book]);return}if(n===`toggle-group`){v(`wiGroupByPos`,!l().wiGroupByPos),Z();return}if(n===`toggle-all-groups`){let e=[...O.els?.entryList?.querySelectorAll(`.st-wi-group`)??[]];if(e.length===0)return;let t=e.map(e=>e.dataset.wiGroup).filter(Boolean),n=t.length>0&&t.every(e=>O.collapsedGroups.has(e));for(let t of e){let e=t.dataset.wiGroup;e&&(n?(O.collapsedGroups.delete(e),t.classList.remove(`is-collapsed`)):(O.collapsedGroups.add(e),t.classList.add(`is-collapsed`)))}eu();return}if(n===`backfill-memos`)return void to();if(n===`apply-order`)return sc();if(n===`refresh-book`)return void eo();if(n===`rename-book`)return void ua();if(n===`dup-book`)return void da();if(n===`cycle-entry-strategy`){t.stopPropagation();let e=Number(c.dataset.uid),n=O.bookData?.entries?.[e];if(!n)return;let r=[`normal`,`constant`,`vectorized`],i=nn(n),a=r[(r.indexOf(i)+1)%r.length];on(O.bookData,n,a),cu(e),e===O.selectedUid&&Q(),oi();return}if(n===`expand-content`){O.contentExpanded=!0,tl();return}if(n===`toggle-expand`){O.contentExpanded=!O.contentExpanded,tl();return}if(n===`new-book`)return void li();if(n===`import-book`)return void O.onOpenBatchImport?.();if(n===`legacy-wi`)return void O.onOpenLegacy?.();if(n===`new-entry`)return void ro();if(n===`export-book`)return void ui([O.selectedBook]);if(n===`del-book`)return void di([O.selectedBook]);if(n===`copy-entry-to-book`)return nc(`copy`,[O.selectedUid]);if(n===`move-entry-to-book`)return nc(`move`,[O.selectedUid]);if(n===`dup-entry`)return void io();if(n===`del-entry`)return void ao()}let u=t.target.closest(`[data-wi-view]`);if(u){let e=u.dataset.wiView===`list`?`list`:`grid`;O.bookView!==e&&(O.bookView=e,v(`wiBookView`,e),J());return}let d=t.target.closest(`[data-char-idx]`);if(d){t.stopPropagation(),O.bookSelectMode||O.onOpenCharDetail?.(Number(d.dataset.charIdx));return}let m=t.target.closest(`[data-hub-filter]`);if(m){O.hubFilter=m.dataset.hubFilter,O.hubGroupId=null,O.hubGroupColorOpen=!1,B(!1),Y();return}let h=t.target.closest(`[data-hub-group]`);if(h){let e=h.dataset.hubGroup;if(h.classList.contains(`st-wi-gitem`)){if(Date.now()<O.suppressGroupClickUntil)return;if(O.groupSelectMode){is(e,{shiftKey:t.shiftKey});return}}t.stopPropagation(),O.hubFilter=`group`,O.hubGroupId=e,O.hubGroupColorOpen=!1,B(!1),Y();return}let g=t.target.closest(`.st-wi-bcard`);if(g&&!t.target.closest(`.st-wi-bcard-sw, button`)){if(Date.now()<O.suppressBookClickUntil){t.preventDefault();return}let e=g.dataset.book;if(!e)return;if(O.bookSelectMode){ts(e,{shiftKey:t.shiftKey});return}ai(e);return}let y=t.target.closest(`[data-ed-mob-pane]`);if(y){O.mobEdPane=y.dataset.edMobPane,z();return}let b=t.target.closest(`[data-group-key]`);if(b){let e=b.dataset.groupKey,t=!O.collapsedGroups.has(e);t?O.collapsedGroups.add(e):O.collapsedGroups.delete(e);let n=b.closest(`.st-wi-group`);n?(n.classList.toggle(`is-collapsed`,t),eu()):Z();return}let x=t.target.closest(`[data-ef]`);if(x){O.entryFilter=x.dataset.ef,Z({resetScroll:!0});return}let S=t.target.closest(`.st-wi-eitem`);if(S&&!t.target.closest(`.st-wi-switch, .st-wi-edrag, .st-wi-lamp-btn`)){if(Date.now()<O.suppressEntryClickUntil){t.preventDefault();return}let e=Number(S.dataset.uid);if(!Number.isFinite(e))return;if(O.entrySelectMode){ss(e,{shiftKey:t.shiftKey});return}let n=window.innerWidth>ue;if(n&&O.els.entryList?.focus?.({preventScroll:!0}),e===O.selectedUid&&n){nu(e);return}O.selectedUid=e,O.contentExpanded=tr(),nu(e),Q(),O.mobEdPane=`editor`,z();return}let C=t.target.closest(`[data-strategy]`);if(C&&O.selectedUid!==null){let e=O.bookData?.entries?.[O.selectedUid];if(!e)return;on(O.bookData,e,C.dataset.strategy),cu(e.uid),Q(),oi()}}),f.addEventListener(`change`,e=>{let t=e.target;if(!(t instanceof HTMLElement))return;if(t.dataset.act===`toggle-global-chk`){e.stopPropagation();let n=t.dataset.book;n&&R([n],!!t.checked,{silentToast:!0});return}if(t.dataset.act===`toggle-entry`){let e=Number(t.dataset.uid),n=O.bookData?.entries?.[e];if(!n)return;n.disable=!t.checked,M(O.bookData,n.uid,`disable`,n.disable),cu(e),e===O.selectedUid&&Q(),oi();return}if(O.selectedUid===null)return;let n=O.bookData?.entries?.[O.selectedUid];if(!n)return;if(t.dataset.triflag){let e=t.dataset.triflag,r=t.value,i=r===`null`?null:r===`true`;n[e]=i,M(O.bookData,n.uid,e,i),oi();return}if(t.dataset.flag){let e=t.dataset.flag;if(e===`delayUntilRecursion`){let r=t.checked?n.delayUntilRecursion||!0:!1;n.delayUntilRecursion=r,M(O.bookData,n.uid,e,r)}else{let r=!!t.checked;n[e]=r,M(O.bookData,n.uid,e,r),e===`useProbability`&&cu(n.uid)}oi();return}let r=t.dataset.field;if(r&&(r===`position`||r===`role`||r===`selectiveLogic`)){let e=Number(t.value);n[r]=e,M(O.bookData,n.uid,r,e),r===`position`&&(e===4&&(n.role===null||n.role===void 0)?(n.role=0,M(O.bookData,n.uid,`role`,0)):e!==4&&(n.role=null,M(O.bookData,n.uid,`role`,null))),(r===`position`||r===`role`)&&(cu(n.uid),Q()),oi()}}),f.addEventListener(`input`,e=>{let t=e.target;if(!(t instanceof HTMLElement)||O.selectedUid===null)return;let n=t.dataset.field;if(!n)return;let r=O.bookData?.entries?.[O.selectedUid];if(r){if(n===`comment`||n===`content`||n===`group`||n===`outletName`){if(r[n]=t.value,M(O.bookData,r.uid,n,r[n]),n===`comment`){let e=O.els.entryList.querySelector(`.st-wi-eitem[data-uid="${O.selectedUid}"] .st-wi-ename`);e&&(e.textContent=ut(r))}if(n===`outletName`){let e=O.els.entryList.querySelector(`.st-wi-eitem[data-uid="${O.selectedUid}"] .st-wi-epos`);e&&(e.textContent=dt(r))}if(n===`content`){let e=O.els.editor.querySelector(`.st-wi-content-stat`);e&&(e.textContent=`${t.value.length} 字 · 约 ${nr(t.value)} Tokens`),ar(O.selectedUid,t.value,{immediate:!1}),O.contentExpanded||(O.contentExpanded=!0),tl()}}else if(n===`key`||n===`keysecondary`)r[n]=function(e){return String(e??``).split(/[,，\n]+/).map(e=>e.trim()).filter(Boolean)}(t.value),M(O.bookData,r.uid,n,r[n]),n===`keysecondary`&&(r.selective=r.keysecondary.length>0,M(O.bookData,r.uid,`selective`,r.selective));else if([`order`,`depth`,`probability`,`groupWeight`,`sticky`,`cooldown`,`delay`,`scanDepth`].includes(n)){let e=t.value.trim(),i=e===``?null:Number(e);n===`probability`&&i!==null&&Number.isFinite(i)&&(i=Math.min(100,Math.max(0,i))),r[n]=i,M(O.bookData,r.uid,n,i),(n===`order`||n===`depth`||n===`probability`)&&cu(r.uid)}oi()}}),f.addEventListener(`keydown`,e=>{(e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`s`&&(e.preventDefault(),V())}),O.escHandler=e=>{if(e.key===`Escape`){if(O.entryDragCleanup)e.stopPropagation(),dc();else if(O.delModalOpen)e.stopPropagation(),O.delModalBusy||H();else if(O.applyOrderModalOpen)e.stopPropagation(),K();else if(O.transferModalOpen)e.stopPropagation(),O.transferBusy||G();else if(O.groupModalOpen)e.stopPropagation(),U();else if(O.layer===`editor`){if(O.entrySelectMode){e.stopPropagation(),os();return}if(window.innerWidth<=768&&O.mobEdPane===`editor`){e.stopPropagation(),ri(`entries`);return}e.stopPropagation(),ii()}else O.bookSelectMode?(e.stopPropagation(),es()):O.groupSelectMode&&(e.stopPropagation(),rs())}},document.addEventListener(`keydown`,O.escHandler,!0),O.unsubSyncStore=m(()=>{O.els&&($(),O.groupModalOpen&&W())});let w=d.wiSort,ee=!!d.wiGroupByPos,T=!!d.wiExpandContentByDefault;O.unsubPrefs=n(e=>{if(!O.els)return;let t=e.wiBookView===`list`?`list`:`grid`,n=!!e.wiHideBound,r=e.wiBookSort||`name_asc`,i=e.wiSort,a=!!e.wiGroupByPos,o=!!e.wiExpandContentByDefault;Number.isFinite(e.wiBooksWidth)&&O.els.studio.style.setProperty(`--st-wi-books-w`,`${e.wiBooksWidth}px`),Number.isFinite(e.wiEntriesWidth)&&O.els.studio.style.setProperty(`--st-wi-entries-w`,`${e.wiEntriesWidth}px`);let s=t!==O.bookView||n!==O.hideBound||r!==O.bookSort||i!==w||a!==ee,c=o!==T;O.bookView=t,O.hideBound=n,O.bookSort=r,w=i,ee=a,T=o,s&&$(),c&&O.layer===`editor`&&O.selectedUid!==null&&(O.contentExpanded=o,tl())}),await lr(),r&&O.books.includes(r)?await ai(r):(O.layer=`hub`,z(),Y())}function id(){return O.els?O.delModalOpen?(O.delModalBusy||H(),!0):O.applyOrderModalOpen?(K(),!0):O.transferModalOpen?(O.transferBusy||G(),!0):O.groupModalOpen?(U(),!0):O.layer===`editor`?O.entrySelectMode?(os(),!0):window.innerWidth<=768&&O.mobEdPane===`editor`?(ri(`entries`),!0):(ii(),!0):O.els.studio?.classList.contains(`is-gside-open`)?(B(!1),!0):O.bookSelectMode?(es(),!0):O.groupSelectMode?(rs(),!0):O.hubFilter!==`all`&&(O.hubFilter=`all`,O.hubGroupId=null,O.hubGroupColorOpen=!1,Y(),!0):!1}function ad(){window.clearTimeout(O.bookSearchTimer),O.bookSearchTimer=0,window.clearTimeout(O.entrySearchTimer),O.entrySearchTimer=0,un(),ir(),dl(),O.entryListKeyCleanup?.(),O.entryListKeyCleanup=null,O.entryMeasuredContentH=0,dc(),O.saveTimer&&V(),O.escHandler&&(document.removeEventListener(`keydown`,O.escHandler,!0),O.escHandler=null),O.winDragEndHandler&&(window.removeEventListener(`dragend`,O.winDragEndHandler),O.winDragEndHandler=null),O.unsubSyncStore?.(),O.unsubSyncStore=null,O.unsubPrefs?.(),O.unsubPrefs=null,O.editorResizeObserver?.disconnect(),O.editorResizeObserver=null,O.unbindSwipe?.(),O.unbindSwipe=null,K(),O.applyOrderModalEl?.remove(),O.applyOrderModalEl=null,G(),O.transferModalEl?.remove(),O.transferModalEl=null,U(),O.groupModalEl?.remove(),O.groupModalEl=null,H(),O.delModalEl?.remove(),O.delModalEl=null,O.delModalOpen=!1,O.delModalBusy=!1,O.delModalBooks=[],td(),O.bookSelectMode=!1,O.selectedBooks.clear(),O.groupSelectMode=!1,O.selectedGroupIds.clear(),O.entrySelectMode=!1,O.selectedEntryUids.clear(),O.host=null,O.els=null}export{aa as deleteWorldBooksSilently,si as handleExternalWorldInfoUpdated,id as handleWorldInfoBack,rd as mountWorldInfoView,nd as refreshWorldInfoView,ur as syncNativeWorldInfoSelectUI,ad as unmountWorldInfoView};